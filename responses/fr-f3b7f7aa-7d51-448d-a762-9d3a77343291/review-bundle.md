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
  "seconds": 12.0,
  "detail": "run by the remote factory executor at a75bc59f2ff86d3aeb183d68965fa13c4b55dbb7"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 6.7,
  "detail": "run by the remote factory executor at a75bc59f2ff86d3aeb183d68965fa13c4b55dbb7"
 }
]
```

## lk-0149e3cd-1bcb-4103-b00b-7ddd83bbf387

- inputSha256: `35431c0d4d80ff53417c42f180f7b9115697a12ea53a0ebf94050f72ff802655`
- dependencyDigests: `{}`
- passages: pc124-worker-categories-cao-binding-2015-04-10/p-bcf32a6264ab20ddcd18d31a (cited), pc124-worker-categories-cao-binding-2015-04-10/p-7947a0d752725f55200be318 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-b9e32635c48d9dbfaa44adcd (cited), pc124-worker-categories-cao-binding-2015-04-10/p-7f1d17a2c7c0ae515dcf59c8 (cited), pc124-worker-categories-amendment-cao-binding-2022-10-14/p-1422bea9150c247e10453058 (context), pc124-worker-categories-amendment-cao-binding-2022-10-14/p-d5274df2ba7ffa17e903f607 (cited), pc124-worker-categories-amendment-cao-binding-2022-10-14/p-aa3f24ea4fc3ae1b631f8777 (context), pc124-worker-categories-cao-binding-2015-04-10/p-84506925f001df52996d2eb0 (context), pc124-worker-categories-cao-binding-2015-04-10/p-24e406a644ff851ff24c1896 (cited), pc124-worker-categories-amendment-cao-binding-2022-10-14/p-7ed1494b280638212ee21ad5 (cited), pc124-worker-categories-amendment-cao-binding-2022-10-14/p-4f2e07555a145042635f2497 (cited), pc124-worker-categories-amendment-cao-binding-2022-10-14/p-edac956af605e33e22b2572b (context), pc124-worker-categories-amendment-cao-binding-2022-10-14/p-db02e47b4ea6e71e7522cf8d (cited), pc124-worker-categories-amendment-cao-binding-2022-10-14/p-e179d7d73ca70c0243586f34 (context), pc124-worker-categories-amendment-cao-binding-2022-10-14/p-6ea26f519e1685aa3a5966e0 (context), pc124-worker-categories-amendment-cao-binding-2022-10-14/p-24216094460bde8cffb9b40e (cited), pc124-worker-categories-amendment-cao-binding-2022-10-14/p-f55e6a8b622e2d2ada6db90b (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), pc124-worker-categories-cao-binding-2015-04-10/p-f0d4151a0fc2f7ae704f606d (context), pc124-worker-categories-cao-binding-2015-04-10/p-58984f4370748d1aac169c9d (context), pc124-worker-categories-cao-binding-2015-04-10/p-3dfae0d117c38193d269bd3f (cited), pc124-worker-categories-amendment-cao-binding-2020-06-22/p-b80b0175dcfeb138466ecbfc (context), pc124-worker-categories-amendment-cao-binding-2020-06-22/p-7f56deffafe90406ae35edb6 (cited), pc124-worker-categories-amendment-cao-binding-2020-06-22/p-f966896ab3450af27f52254d (context), pc124-worker-categories-cao-binding-2015-04-10/p-3026227a0bdd2e02567efd58 (context), pc124-worker-categories-cao-binding-2015-04-10/p-940480ddfdeba0f123422c75 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-b99871078c21f47b7dc24b1d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0149e3cd-1bcb-4103-b00b-7ddd83bbf387","kind":"definition","title":"PC 124 category II (agreement 123570, art. 6): workers not fully familiar with a trade of arts. 8 and 9, and workers who show some skill in their usual work, subject to the exceptions of arts. 4, 5, 7 and 11, with a list of example functions","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-7947a0d752725f55200be318","quote":"Tot de categorie II behoren de arbeiders die niet volledig vertrouwd"},{"id":"e2","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-7947a0d752725f55200be318","quote":"Behoren verder tot deze categorie : de arbeiders die bij de uitvoering"},{"id":"e3","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-7947a0d752725f55200be318","quote":"zijn met één der in de artikelen 8 en 9 opgesomde beroepen."},{"id":"e4","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-7947a0d752725f55200be318","quote":"van hun gewoon werk enige vaardigheid aan de dag leggen."},{"id":"e5","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-7947a0d752725f55200be318","quote":"Onder meer worden volgende taken door de arbeiders van"},{"id":"e6","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-7947a0d752725f55200be318","quote":"gewone betonwerkers; gewone polijsters van beton; grondwerkers;"},{"id":"e7","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-b9e32635c48d9dbfaa44adcd","quote":"Allerlei : bedieners van eenvoudige hijstoestellen; stokers van vaste"},{"id":"e8","sourceId":"pc124-worker-categories-amendment-cao-binding-2022-10-14","passageId":"p-d5274df2ba7ffa17e903f607","quote":"materialen : arbeiders die specifieke beschermingsmiddelen gebruiken"},{"id":"e9","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-24e406a644ff851ff24c1896","quote":"1 juli 2014 en vervangt de hoofdstukken III, IV en IX van de collectieve"},{"id":"e10","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-24e406a644ff851ff24c1896","quote":"Zij wordt gesloten voor een onbepaalde tijd met dien verstande dat"},{"id":"e11","sourceId":"pc124-worker-categories-amendment-cao-binding-2022-10-14","passageId":"p-4f2e07555a145042635f2497","quote":"Art. 5. Deze collectieve arbeidsovereenkomst treedt in werking op Art. 5. Cette convention collective de travail entre en vigueur le 1er\n1 december 2021."},{"id":"e12","sourceId":"pc124-worker-categories-amendment-cao-binding-2022-10-14","passageId":"p-7ed1494b280638212ee21ad5","quote":"″Art. 11bis. De bepalingen over de indeling in categorieën wat betreft"},{"id":"e13","sourceId":"pc124-worker-categories-amendment-cao-binding-2022-10-14","passageId":"p-7ed1494b280638212ee21ad5","quote":"asbest of van asbesthoudende materialen, zijn eveneens van toepassing"},{"id":"e14","sourceId":"pc124-worker-categories-amendment-cao-binding-2022-10-14","passageId":"p-7ed1494b280638212ee21ad5","quote":"op de arbeiders actief in de verwerking en het afvoeren van zwak"},{"id":"e15","sourceId":"pc124-worker-categories-amendment-cao-binding-2022-10-14","passageId":"p-7ed1494b280638212ee21ad5","quote":"gebonden asbestafval."},{"id":"e16","sourceId":"pc124-worker-categories-amendment-cao-binding-2022-10-14","passageId":"p-db02e47b4ea6e71e7522cf8d","quote":"14 OKTOBER 2022. — Koninklijk besluit waarbij algemeen verbin-"},{"id":"e17","sourceId":"pc124-worker-categories-amendment-cao-binding-2022-10-14","passageId":"p-db02e47b4ea6e71e7522cf8d","quote":"BELGISCH STAATSBLAD — 22.12.2022 — MONITEUR BELGE"},{"id":"e18","sourceId":"pc124-worker-categories-amendment-cao-binding-2022-10-14","passageId":"p-24216094460bde8cffb9b40e","quote":"9 mei 2022 onder het nummer 172483/CO/124)"},{"id":"e19","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e20","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e21","sourceId":"pc124-worker-categories-amendment-cao-binding-2022-10-14","passageId":"p-d5274df2ba7ffa17e903f607","quote":"en die blootgesteld zijn aan het asbestrisico. Hun loon wordt verhoogd"},{"id":"e22","sourceId":"pc124-worker-categories-amendment-cao-binding-2022-10-14","passageId":"p-d5274df2ba7ffa17e903f607","quote":"tot minimaal dat van categorie II A voor zover zij het persoonscertifi-"},{"id":"e23","sourceId":"pc124-worker-categories-amendment-cao-binding-2022-10-14","passageId":"p-d5274df2ba7ffa17e903f607","quote":"halen, gaan na 1 jaar automatisch over naar categorie II A."},{"id":"e24","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-7f1d17a2c7c0ae515dcf59c8","quote":"In de ondernemingen van marmerbewerking en in de ondernemin-"},{"id":"e25","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-7f1d17a2c7c0ae515dcf59c8","quote":"gen waar witte en blauwe steen wordt gehouwen, worden de arbeiders"},{"id":"e26","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-7f1d17a2c7c0ae515dcf59c8","quote":"zoals bedoeld in artikel 6 beschouwd als arbeiders van de catego-"},{"id":"e27","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-7947a0d752725f55200be318","quote":"plafonneerders; marmerpolijsters;"},{"id":"e28","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-7f1d17a2c7c0ae515dcf59c8","quote":"Tot de categorie II A behoren de arbeiders bedoeld in artikel 6 die"},{"id":"e29","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-7f1d17a2c7c0ae515dcf59c8","quote":"naar het oordeel van de werkgever blijk geven van een meer dan"},{"id":"e30","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-3dfae0d117c38193d269bd3f","quote":"de arbeiders die hun beroepsloopbaan beginnen en die geen"},{"id":"e31","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-3dfae0d117c38193d269bd3f","quote":"deze arbeiders evalueert de werkgever uiterlijk na 9 maanden de graad"},{"id":"e32","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-bcf32a6264ab20ddcd18d31a","quote":"de arbeiders die hun beroepsloopbaan beginnen en die een"},{"id":"e33","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-bcf32a6264ab20ddcd18d31a","quote":"bouwdiploma na voltijds onderwijs hebben behaald. Na 6 maanden"},{"id":"e34","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-bcf32a6264ab20ddcd18d31a","quote":"bedraagt hun loon minimaal dat van categorie II. Binnen een periode"},{"id":"e35","sourceId":"pc124-worker-categories-amendment-cao-binding-2020-06-22","passageId":"p-7f56deffafe90406ae35edb6","quote":"de arbeiders die aangeworven worden na het voltooien van een"},{"id":"e36","sourceId":"pc124-worker-categories-amendment-cao-binding-2020-06-22","passageId":"p-7f56deffafe90406ae35edb6","quote":"van maximum 24 maanden vanaf de aanwerving, gaan zij over naar"},{"id":"e37","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-940480ddfdeba0f123422c75","quote":"De taken en functies van de arbeiders die zich bezig houden met de"},{"id":"e38","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-940480ddfdeba0f123422c75","quote":"worden beloond aan het niveau dat tegenover hun kwalificatie staat :"},{"id":"e39","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-940480ddfdeba0f123422c75","quote":"categorie II : laders, lossers;"},{"id":"e40","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-940480ddfdeba0f123422c75","quote":"categorie III : hulp bij de productie, hulp bij de pomp, hulplaborant,"}],"actor":{"text":"Blue-collar workers under joint committee 124.","evidenceIds":["e1","e2"]},"action":{"text":"Category II covers workers who are not fully familiar with one of the trades listed in arts. 8 and 9, and also workers who show some skill in carrying out their usual work, subject to the exceptions below.","evidenceIds":["e1","e3","e2","e4"]},"conditions":[{"text":"The list of functions is given 'among others' ('onder meer'): for example ordinary concrete workers, navvies, mason's and plasterer's assistants, demolishers and rail layers, certain work in compressed air, asbestos demolition or removal workers who use specific protective equipment and are exposed to asbestos (also the workers of art. 11bis, see the next condition), and operators of simple lifting equipment.","evidenceIds":["e5","e6","e7","e8","e12","e13","e14","e15"]},{"text":"Since 1 December 2021 the category provisions for asbestos demolition and removal workers also apply to workers engaged in processing and removing weakly bound asbestos waste (art. 11bis, inserted by art. 4 of agreement 172483/CO/124; see lk-e9100432-4505-45e0-8f68-dbe1270807b8).","evidenceIds":["e12","e13","e14","e15","e11"]},{"text":"For both asbestos groups category II is only the starting category: art. 6, as replaced from 1 December 2021, raises their wage to at least that of category II A, or moves them to II A or III, in the cases it lists (certificate and evaluations, or no enrolment in the training within a year of hiring); see lk-3bbabe7a-08ea-4b73-8829-5e0525d80a25.","evidenceIds":["e8","e21","e22","e23","e12","e13","e14","e15"]}],"exceptions":[{"text":"Marble and stone (art. 7, second paragraph): in undertakings that work marble and in undertakings where white and blue stone is cut, the workers referred to in art. 6 are treated as category II A, not category II, without any assessment of their skill (see lk-e6c17041-c675-454d-a202-c4d5122f36b8). This also covers the marble polishers that art. 6 names among its example functions when they work in such an undertaking.","evidenceIds":["e24","e25","e26","e27"]},{"text":"In other undertakings a worker referred to in art. 6 who, in the employer's judgement, shows above-average ability belongs to category II A (art. 7, first paragraph).","evidenceIds":["e28","e29"]},{"text":"Workers who start their career have their own rules: without a construction diploma from full-time education, or after successful training in the industrial apprenticeship or alternating construction training scheme, they start in category I, and the employer assesses them after 9 months at the latest (art. 4); with such a diploma, or when hired after an individual vocational training in an undertaking (IBO, FPIe, PFI or IBU), they start in category I A, earn at least the category II wage after 6 months and move to category II A within at most 24 months of being hired, with the same employer (art. 5, as last amended by the agreement made generally binding by the royal decree of 22 June 2020).","evidenceIds":["e30","e31","e32","e33","e34","e35","e36"]},{"text":"Workers who make or transport ready-mixed concrete, or do the related maintenance, are paid at the level art. 11 sets for each task: loaders and unloaders are category II, but helpers in production, at the pump or in the laboratory are category III (see lk-123d339b-82fa-437d-aedb-84ce656e4e37).","evidenceIds":["e37","e38","e39","e40"]}],"timing":[{"text":"In force from 1 July 2014 for an indefinite period (agreement 123570, art. 15), made generally binding by the royal decree of 10 April 2015 (Belgian Official Gazette of 29 April 2015). The asbestos item was replaced, and art. 11bis inserted, from 1 December 2021 by agreement 172483/CO/124, made generally binding by the royal decree of 14 October 2022 (Gazette of 22 December 2022). Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication, so the replaced item and art. 11bis are generally binding from 22 December 2021.","evidenceIds":["e9","e10","e11","e12","e16","e17","e18","e19","e20"]}],"limitations":["Category II A (art. 7) and categories III and IV (arts. 8 and 9) are separate rules; this record states only where art. 7 takes art. 6 workers out of category II, not the rule for drivers. Art. 3 leaves certain working conditions of workers on dredging equipment and in ready-mixed-concrete plants to supplementary agreements, which were not compared here. Amendments after 2022 were not searched for.","Split on 23 December 2026 from lk-69851fdc-ced9-456e-86f0-5c1685dc143d; this record states only the definition of category II.","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"CAO","relationships":[{"type":"SPLIT_FROM","target":"lk-69851fdc-ced9-456e-86f0-5c1685dc143d","evidenceIds":["e1"],"note":"Atomic successor: the definition of category II."}]}
```

## lk-25e0b00a-01a3-4001-b60d-e2f51e5399d4

- inputSha256: `a10ec900551e3036163238cd1cacbc61ec59f70bf10aaa1de0c63a4592c4f156`
- dependencyDigests: `{}`
- passages: pc200-cao-2026-10-08-construction-white-collar-pension/p-d14b29893114de825791bf1c (context), pc200-cao-2026-10-08-construction-white-collar-pension/p-20e05e9cb495fc4d3db1dc71 (cited), pc200-cao-2026-10-08-construction-white-collar-pension/p-cba0f2e6063c52bce540eb86 (context), pc200-cao-2026-10-08-construction-white-collar-pension/p-8f3919dd0a8e22e4fa039d3a (cited), pc200-cao-2026-10-08-construction-white-collar-pension/p-ab0b838a214a797928c31556 (cited), pc200-cao-2026-10-08-construction-white-collar-pension/p-47bbd3a7c17c287176b6a4df (cited), pc200-cao-2026-10-08-construction-white-collar-pension/p-1f8a014c2760647168a0b9fe (cited), pc200-cao-2026-10-08-construction-white-collar-pension/p-a24bb84b648cc0942eee5680 (cited), pc200-cao-2026-10-08-construction-white-collar-pension/p-3647d7327c7525892c4163f3 (context), pc200-cao-2026-10-08-construction-white-collar-pension/p-063297d32076a83f64240b35 (cited), pc200-cao-2026-10-08-construction-white-collar-pension/p-edca98aa201a71aacd95fb29 (context), pc200-cao-2026-10-08-construction-white-collar-pension/p-294b97c21be2e9dfba9738c7 (context), pc200-cao-2026-10-08-construction-white-collar-pension/p-56c6a4dc6f2e490119210b0b (cited), pc200-cao-2026-10-08-construction-white-collar-pension/p-cec5043b1dace2500185e9de (context), pc200-cao-2026-10-08-construction-white-collar-pension/p-77d789586b49dca879abe93e (context), pc200-cao-2026-10-08-construction-white-collar-pension/p-212644ae86c257db1a758f26 (cited), pc200-cao-2026-10-08-construction-white-collar-pension/p-d39e9c653779cc2fff0a7bfd (cited), pc200-cao-2026-10-08-construction-white-collar-pension/p-047a6285a04879ef815737bd (cited), pc200-cao-2026-10-08-construction-white-collar-pension/p-e53c27ad57d4a82fd7794064 (context), pc200-cao-2026-10-08-construction-white-collar-pension/p-555d7bad06ba0b993abbab95 (context), pc200-cao-2026-10-08-construction-white-collar-pension/p-b23f22a64757d705221c3f0e (cited), pc200-cao-2026-10-08-construction-white-collar-pension/p-b2f3aba0e4c280fbb706c47a (cited), pc200-cao-2026-10-08-construction-white-collar-pension/p-db508fe915b8d15a1d889412 (cited), pc200-cao-2026-10-08-construction-white-collar-pension/p-358107861f2df3b01858c6e7 (context), pc200-pension-binding-royal-decree-2025-08-29/p-c65b2a08fd4d86685d7a3de6 (context), pc200-pension-binding-royal-decree-2025-08-29/p-53df2c7a5c3642992b1c948f (cited), pc200-pension-binding-royal-decree-2025-08-29/p-35a283af671aea619a1675b6 (context), pc200-cao-2026-10-08-construction-white-collar-pension/p-e889901ee4ad9db77bd74f92 (cited), pc200-cao-2026-10-08-construction-white-collar-pension/p-a669585a5e9f571a842fd73e (cited), pc200-cao-2026-10-08-construction-white-collar-pension/p-4b8adb3a81eb57f3d1810f29 (context), pc200-cao-2026-10-08-construction-white-collar-pension/p-0bef9524b6c170a8af0c5ea1 (cited), pc200-cao-2026-10-08-construction-white-collar-pension/p-62ab2042dfe3d3da7bd415ef (cited), pc200-cao-2026-10-08-construction-white-collar-pension/p-cf5f51c4ce5d4262bd1f9d27 (cited), pc200-cao-2026-10-08-construction-white-collar-pension/p-a8c4bb1607adeaea6efb0285 (context), pc200-cao-2026-10-08-construction-white-collar-pension/p-a38172373ca3ebed19c52cd7 (cited), pc200-cao-2026-10-08-construction-white-collar-pension/p-9337d89e3d93aa061183faf0 (context), pc200-cao-2026-10-08-construction-white-collar-pension/p-4a4a916576a43037bec0af48 (context), pc200-cao-2026-10-08-construction-white-collar-pension/p-250a0f1c8211629ea5f626e8 (cited), pc200-cao-2026-10-08-construction-white-collar-pension/p-9c98af5a9ebec5a6a72b540e (cited), pc200-cao-2026-10-08-construction-white-collar-pension/p-f58c76e1917d07297e74801d (context), pc200-cao-2026-10-08-construction-white-collar-pension/p-b6dfea6f8e8cf791e4d7071b (context), pc200-cao-2026-10-08-construction-white-collar-pension/p-eefaf5dffe36716782f5ac8f (cited), pc200-cao-2026-10-08-construction-white-collar-pension/p-671068625ca0e5aecba7370e (context), pc200-cao-2026-10-08-construction-white-collar-pension/p-f32c1a66d0edaadc0a6bc5de (context), pc200-cao-2026-10-08-construction-white-collar-pension/p-5bf217861ff6c319cdc5c581 (cited), pc200-cao-2026-10-08-construction-white-collar-pension/p-86221c310e2c0b28f74ef348 (cited), pc200-cao-2026-10-08-construction-white-collar-pension/p-e57483a16828f75e13908c17 (context), pc200-cao-2026-10-08-construction-white-collar-pension/p-3a546bffe5d66704b3b9faeb (context), pc200-cao-2026-10-08-construction-white-collar-pension/p-8149afe93b56b3e1586bb292 (cited), pc200-cao-2026-10-08-construction-white-collar-pension/p-0198ac9adb1eb5f3d5b4b274 (context), pc200-cao-2026-10-08-construction-white-collar-pension/p-65e0358fb916c5177d95d412 (cited), pc200-cao-2026-10-08-construction-white-collar-pension/p-9221864127ca7a4f748319b0 (cited), pc200-cao-2026-10-08-construction-white-collar-pension/p-09b7f5ad96af42a767fdc97e (context)

```json
{"schemaVersion":"1.1.0","id":"lk-25e0b00a-01a3-4001-b60d-e2f51e5399d4","kind":"amendment","title":"PC 200 construction white-collar sector pension: the CAO of 8 October 2026 (202739) enters into force on 1 January 2027 for an indefinite period and replaces 192922 (art. 12 § 1); the global employer contribution stays 2.23% and rises to 3.264% of the reference salary only from 1 January 2030; no binding royal decree in the archive","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-20e05e9cb495fc4d3db1dc71","quote":"§1 Deze collectieve arbeidsovereenkomst treedt"},{"id":"e2","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-20e05e9cb495fc4d3db1dc71","quote":"in werking op 1 januari 2027 en wordt gesloten"},{"id":"e3","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-20e05e9cb495fc4d3db1dc71","quote":"voor onbepaalde duur, met dien verstande dat"},{"id":"e4","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-20e05e9cb495fc4d3db1dc71","quote":"het SAP Bedienden Ondernemingsactiviteit"},{"id":"e5","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-20e05e9cb495fc4d3db1dc71","quote":"de globale patronale bijdrage pas met ingang van"},{"id":"e6","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-20e05e9cb495fc4d3db1dc71","quote":"1 januari 2030 zal worden opgetrokken van"},{"id":"e7","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-20e05e9cb495fc4d3db1dc71","quote":"2,23% naar 3,264% van het referteloon."},{"id":"e8","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-20e05e9cb495fc4d3db1dc71","quote":"Deze collectieve arbeidsovereenkomst vervangt"},{"id":"e9","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-20e05e9cb495fc4d3db1dc71","quote":"maart 2025 betreffende het sectoraal aanvullend"},{"id":"e10","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-20e05e9cb495fc4d3db1dc71","quote":"192922/CO/200) die de collectieve"},{"id":"e11","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-ab0b838a214a797928c31556","quote":"2,23 % van het referteloon."},{"id":"e12","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-1f8a014c2760647168a0b9fe","quote":"§3 Met ingang van 1 januari 2030 wordt de"},{"id":"e13","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-1f8a014c2760647168a0b9fe","quote":"3,264% van het referteloon."},{"id":"e14","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-1f8a014c2760647168a0b9fe","quote":"gelijk aan 3,099% van het referteloon;"},{"id":"e15","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-063297d32076a83f64240b35","quote":"bezoldigingscode 14, en vanaf 1 januari 2026"},{"id":"e16","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-8f3919dd0a8e22e4fa039d3a","quote":"met DmfA bezoldigingscode 15, zoals dit"},{"id":"e17","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-8f3919dd0a8e22e4fa039d3a","quote":"voor de RSZ/DmfA-aangifte, maal 1,0368."},{"id":"e18","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-47bbd3a7c17c287176b6a4df","quote":"De vermenigvuldiging met de factor 1,0368"},{"id":"e19","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-47bbd3a7c17c287176b6a4df","quote":"percentages overeenkomstig te verhogen."},{"id":"e20","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-a24bb84b648cc0942eee5680","quote":"De vermenigvuldiging met de factor 1,0368"},{"id":"e21","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-56c6a4dc6f2e490119210b0b","quote":"op voorwaarde dat:"},{"id":"e22","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-56c6a4dc6f2e490119210b0b","quote":"bevoegdheid van PC 124;"},{"id":"e23","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-56c6a4dc6f2e490119210b0b","quote":"Ondernemingsactiviteit Bouw; en"},{"id":"e24","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-56c6a4dc6f2e490119210b0b","quote":"Technische Bedrijfseenheid waarin deze"},{"id":"e25","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-212644ae86c257db1a758f26","quote":"worden uitgesloten uit het toepassingsgebied van"},{"id":"e26","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-212644ae86c257db1a758f26","quote":"2023 in de betrokken Technische Bedrijfseenheid"},{"id":"e27","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-d39e9c653779cc2fff0a7bfd","quote":"op ondernemingsniveau die minstens"},{"id":"e28","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-d39e9c653779cc2fff0a7bfd","quote":"zij aantonen dat zij op dat moment voor al hun"},{"id":"e29","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-047a6285a04879ef815737bd","quote":"het SAP Bedienden Ondernemingsactiviteit"},{"id":"e30","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-047a6285a04879ef815737bd","quote":"Werkgevers te allen tijde gelijkwaardig zijn aan"},{"id":"e31","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-b23f22a64757d705221c3f0e","quote":"Bouw te vallen, moest ten laatste op 15"},{"id":"e32","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-b23f22a64757d705221c3f0e","quote":"september 2025 per aangetekend schrijven de"},{"id":"e33","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-b2f3aba0e4c280fbb706c47a","quote":"15 september 2025 geen (geldig) verzoek tot"},{"id":"e34","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-b2f3aba0e4c280fbb706c47a","quote":"2026 niet langer uitgesloten uit het"},{"id":"e35","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-db508fe915b8d15a1d889412","quote":"De betrokken Werkgevers vallen vanaf 1 januari"},{"id":"e36","sourceId":"pc200-pension-binding-royal-decree-2025-08-29","passageId":"p-53df2c7a5c3642992b1c948f","quote":"moet ten laatste op 15 september 2025 per aangetekend schrijven de verklaring van de Werkgever en het actuarieel attest"},{"id":"e37","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-e889901ee4ad9db77bd74f92","quote":"Bouw te vallen, moet ten laatste op 14"},{"id":"e38","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-e889901ee4ad9db77bd74f92","quote":"september 2029 per aangetekend schrijven de"},{"id":"e39","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-a669585a5e9f571a842fd73e","quote":"14 september 2029 geen (geldig) verzoek tot"},{"id":"e40","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-a669585a5e9f571a842fd73e","quote":"2030 niet langer uitgesloten uit het"},{"id":"e41","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-62ab2042dfe3d3da7bd415ef","quote":"uiterlijk 6 maanden na de oprichting of juridische"},{"id":"e42","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-a38172373ca3ebed19c52cd7","quote":"niet meer minstens gelijkwaardig is aan het SAP"},{"id":"e43","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-a38172373ca3ebed19c52cd7","quote":"het eerste kwartaal volgend op het kwartaal dat"},{"id":"e44","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-a24bb84b648cc0942eee5680","quote":"0,125% van het referteloon;"},{"id":"e45","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-a24bb84b648cc0942eee5680","quote":"beheerskosten, gelijk aan 0,040% van"},{"id":"e46","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-250a0f1c8211629ea5f626e8","quote":"hetzij zo snel mogelijk na de oprichting of de"},{"id":"e47","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-0bef9524b6c170a8af0c5ea1","quote":"de Inrichter al de bovenvermelde documenten"},{"id":"e48","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-62ab2042dfe3d3da7bd415ef","quote":"stavingstukken) hebben ontvangen tegen hetzij"},{"id":"e49","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-62ab2042dfe3d3da7bd415ef","quote":"wijziging, hetzij 6 maanden na de datum waarop"},{"id":"e50","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-62ab2042dfe3d3da7bd415ef","quote":"De datum op de poststempel geldt als bewijs van"},{"id":"e51","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-cf5f51c4ce5d4262bd1f9d27","quote":"eenmalig en verklaringen en attesten die na de"},{"id":"e52","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-9c98af5a9ebec5a6a72b540e","quote":"ingediend zullen niet meer in aanmerking worden"},{"id":"e53","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-eefaf5dffe36716782f5ac8f","quote":"uitsluiting van de studenten, leerlingen"},{"id":"e54","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-eefaf5dffe36716782f5ac8f","quote":"en personen tewerkgesteld met een flexi-"},{"id":"e55","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-5bf217861ff6c319cdc5c581","quote":"gepreciseerd dat personen tewerkgesteld als"},{"id":"e56","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-5bf217861ff6c319cdc5c581","quote":"uitzendkracht, via uitzendarbeid of"},{"id":"e57","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-86221c310e2c0b28f74ef348","quote":"leerverbintenis, niet beschouwd worden als"},{"id":"e58","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-8149afe93b56b3e1586bb292","quote":"(vervroegd) pensioen hebben opgenomen, maar"},{"id":"e59","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-8149afe93b56b3e1586bb292","quote":"verder of opnieuw tewerkgesteld worden met een"},{"id":"e60","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-8149afe93b56b3e1586bb292","quote":"kader van 'toegelaten arbeid voor"},{"id":"e61","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-8149afe93b56b3e1586bb292","quote":"gepensioneerden', blijven of worden niet"},{"id":"e62","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-ab0b838a214a797928c31556","quote":"globale patronale bijdrage voor elke actieve"},{"id":"e63","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-65e0358fb916c5177d95d412","quote":"die na een initiële uitsluiting uit het"},{"id":"e64","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-65e0358fb916c5177d95d412","quote":"wettelijk weigeringsrecht"},{"id":"e65","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-65e0358fb916c5177d95d412","quote":"niet aangesloten bij het SAP Bedienden"},{"id":"e66","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-9221864127ca7a4f748319b0","quote":"weigeringsrecht verder uitwerking heeft."}],"actor":{"text":"Employers and white-collar employees in construction business activity within the PC 200 sector pension scheme (SAP Bedienden Ondernemingsactiviteit Bouw).","evidenceIds":["e4"]},"action":{"text":"The agreement of 8 October 2026 replaces, from 1 January 2027, the sector pension agreement of 13 March 2025 (192922/CO/200), which had itself replaced the agreement of 8 December 2022 (177842/CO/200) as amended on 14 September 2023 (182603/CO/200).","evidenceIds":["e1","e2","e8","e9","e10"]},"conditions":[{"text":"Scope (art. 2 § 1): the agreement applies to PC 200 employers and the PC 200 white-collar employees they employ only if, cumulatively, (i) the employer falls under PC 124 for all or part of its manual workers, (ii) the PC 200 employees work wholly or partly in the construction business activity, and (iii) they are employed in a technical business unit in which the employer also employs manual workers under PC 124. Students, apprentices and persons employed under a flexi-job contract are not covered (art. 1, definition of the white-collar employees concerned), and the pension rules do not count temporary agency workers as white-collar employees of the scheme (annex 1, art. 4.5). Working pensioners are not members either (see the exceptions).","evidenceIds":["e21","e22","e23","e24","e53","e54","e55","e56","e57"]}],"exceptions":[{"text":"Exclusion (art. 10 § 1): employers that, by 1 January 2023 at the latest, already provided for all their construction-activity white-collar employees in the technical business unit concerned one or more company-level supplementary pension schemes at least equivalent to the sector scheme are excluded from its scope, under the rules of annex 2; employers founded, or first falling within the scheme because of changed circumstances, on or after 1 January 2023 may also be excluded if they prove such an equivalent scheme at that time. The exclusion lasts only as long as the company scheme stays equivalent and the annex 2 conditions are met.","evidenceIds":["e25","e26","e27","e28","e29","e30"]},{"text":"An earlier exclusion did not continue by itself in 2026 (annex 2, art. 4 § 1, which restates the rule already in annex 2 of 192922): the employer had to send the organiser of the scheme its declaration and an actuarial certificate by registered letter by 15 September 2025; excluded employers without a valid request by that date are no longer excluded and have fallen under the sector scheme since 1 January 2026.","evidenceIds":["e31","e32","e33","e34","e35","e36"]},{"text":"To stay outside the scheme from 1 January 2030, the employer must send a new declaration and actuarial certificate by registered letter by 14 September 2029 at the latest; excluded employers without a valid request by that date fall under the sector scheme from 1 January 2030 (annex 2, art. 4 § 2).","evidenceIds":["e37","e38","e39","e40"]},{"text":"Employers founded or first falling within the scheme on or after 1 January 2023 must send the organiser the declaration, the actuarial certificate and the supporting documents by registered letter as soon as possible after the founding or legal change, or after they first fall under PC 200 for these white-collar employees, first employ them or first fall under PC 124 for part of their manual workers. For an exemption that starts at once, the organiser must have received all these documents at the latest 6 months after that founding, change or date; the postmark date counts as proof of sending. The request can be made only once, and declarations and certificates submitted after those 6 months are not taken into account (annex 2, art. 4 § 3). An employer whose company scheme is no longer equivalent, or who does not supply the requested certificates and declarations in time, falls under the sector scheme from the first quarter after the quarter in which this happens (annex 2, art. 6 § 1).","evidenceIds":["e41","e42","e43","e46","e47","e48","e49","e50","e51","e52"]},{"text":"Working pensioners (art. 4 § 2): white-collar employees who have taken their statutory (early) pension and continue or resume work under an employment contract as permitted work for pensioners do not remain or become members of the scheme. The contribution is due for each active member, so it is not due for them. The same rule applies in 2026 under 192922 (lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89).","evidenceIds":["e58","e59","e60","e61","e62"]},{"text":"Refusal (art. 4 § 3): where an initially excluded employer later chooses to join the sector scheme, employees who used their statutory right to refuse the change are not members for as long as that refusal has effect.","evidenceIds":["e63","e64","e65","e66"]}],"timing":[{"text":"In force 1 January 2027 for an indefinite period; the scheme itself applies since 1 January 2023.","evidenceIds":["e2","e3"]},{"text":"The global employer contribution is raised from 2.23% to 3.264% of the reference salary only from 1 January 2030.","evidenceIds":["e5","e6","e7","e12"]}],"quantities":[{"text":"Global employer contribution: 2.23% of the reference salary from 1 January 2026 (art. 11 § 2); 3.264% from 1 January 2030 (art. 11 § 3), of which 3.099% for the pension commitment including the 8.86% special RSZ contribution, 0.125% for the solidarity commitment and 0.040% for management costs.","evidenceIds":["e7","e11","e12","e13","e14","e44","e45"]},{"text":"Reference salary (art. 11 § 1): the gross wage subject to social security contributions declared under DmfA remuneration codes 1, 3 and 4, code 14 from 1 January 2024 and code 15 from 1 January 2026, as shown in the quarterly RSZ/DmfA declaration, multiplied by 1.0368 ('maal 1,0368'). Under §§ 2 and 3 the multiplication by the factor 1.0368 is applied by raising the listed percentages accordingly, so each percentage applied to the declared gross wage is that percentage times 1.0368 (the agreement does not state the raised percentages).","evidenceIds":["e15","e16","e17","e18","e19","e20"]}],"limitations":["Source: deposited PC 200 agreement of 8 October 2026 (202739/CO/200, pc200-cao-2026-10-08-construction-white-collar-pension), registry status FUTURE_EFFECTIVE; a collective agreement, not legislation. Art. 13 asks for a royal decree declaring it generally binding; no such decree is in the archive, and FOD WASO's agreement search, read 8 December 2026 (not archived), showed none, so the agreement is not shown to be generally binding.","Not stated in this record: the equivalence test for company schemes (annex 2, art. 3, with different minimum contributions from 1 January 2026 and from 1 January 2030), the pension rules (annex 1) and a full comparison of this agreement with 192922.","The 2026 rule is recorded in lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89 (192922 as amended by 195635), which this agreement replaces from 1 January 2027 (art. 12 § 1, e8-e10). The relationship is stated here in text only: schema 1.1.0 has no typed relationships.","For Flie: concerns PC 200 white-collar staff of construction companies, not PC 124 manual workers. Flie computes no pension and must not treat the 2030 rate as applying before 1 January 2030.","The archived PDF is a two-column Dutch/French text extracted line by line; evidence quotes are short fragments on one extracted line and keep extraction errors exactly as extracted. Check the original PDF visually before relying on numbers.","Research proposition read against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-11: added the factor 1.0368 to the reference salary (art. 11 § 1, 'maal 1,0368', p-8f3919dd0a8e22e4fa039d3a) and its application by raising the percentages (§§ 2 and 3), the cumulative scope conditions of art. 2 § 1 (p-56c6a4dc6f2e490119210b0b) and the art. 10 § 1 exclusion of employers with an equivalent company scheme (p-212644ae86c257db1a758f26, p-d39e9c653779cc2fff0a7bfd).","Annex 2, art. 4 § 3: the text sets the limit on the date by which the organiser must have received the documents, and adds that the postmark date counts as proof of sending; it does not say whether a letter posted within the 6 months but received later is in time."]}
```

## lk-6c92090c-6c28-48df-b379-c858c73b7630

- inputSha256: `aabbbb6331358cf663d92b56d6026e111fdbf68e90adf73a80b133fc908b0128`
- dependencyDigests: `{}`
- passages: presence-registration-act-2013-12-08/p-4f62e14a21f716067c3ed15c (context), presence-registration-act-2013-12-08/p-91d278f8b0e1fb6715456796 (cited), presence-registration-act-2013-12-08/p-7d8f1e7afa149161d40947d5 (context), presence-registration-act-2013-12-08/p-684e757d7515ff91cb3daf66 (context), presence-registration-act-2013-12-08/p-dad4c71f48f81b06a2585811 (cited), presence-registration-act-2013-12-08/p-b1a5018998a2debb80b4a6d2 (context), programme-act-2026/p-641cebde95f9dd3aa4ddd8f1 (context), programme-act-2026/p-28c919c227d4b4a905e3c395 (cited), programme-act-2026/p-6f45c7903d3e138bf58d2fab (context), royal-decree-2026-09-16/p-4617b88c54dead12f42851db (context), royal-decree-2026-09-16/p-234af3c95525b1b18e73b4d0 (cited), royal-decree-2026-09-16/p-6175793e8ece9fa4d3e1ed76 (context), programme-act-2026/p-25f371e1113041ed758bc460 (context), programme-act-2026/p-217a232c81a3b94c5be967dc (cited), programme-act-2026/p-6393a50b6bff817441c78085 (context), welfare-act-1996/p-339778fe3192c901481f11f3 (context), welfare-act-1996/p-d03fc06e3dd6188a0260f476 (cited), welfare-act-1996/p-fee3bfac3d569f2235fc79c7 (context), programme-act-2022-12-26/p-63bfc0831ceebbe3c3c790cf (context), programme-act-2022-12-26/p-ecb70b6f1b047791a186efbb (cited), programme-act-2022-12-26/p-9e2f13afb8ba9725839187ef (cited), programme-act-2022-12-26/p-a7d96bbf0b5867d464604d0e (context), programme-act-2022-12-26/p-c5fc14d2c5c093cce4712085 (cited), programme-act-2022-12-26/p-b4dba33c250c01ca9294a416 (context), programme-act-2022-12-26/p-27cb870173d7974c2e43d2a2 (context), welfare-act-1996/p-fd58771d2eff8f8c5d5849a5 (context), welfare-act-1996/p-47634b600e5998c07f35c260 (cited), welfare-act-1996/p-759e811ed8ffedaf490a8bdf (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6c92090c-6c28-48df-b379-c858c73b7630","kind":"obligation","title":"Act of 8 December 2013, art. 31sexies as inserted (applicable 1 April 2014 to 31 December 2026): each person must register presence on site immediately and daily; employer supplies compatible registration means (for agency workers and workers made available: the user undertaking); off-site registration exception (repealed from 1 January 2027)","actor":{"text":"Each person listed in art. 31bis § 1 presenting on a covered site; employers (for temporary agency workers and workers made available: the user undertaking); execution directorate, contractors or subcontractors engaging self-employed persons.","evidenceIds":["e1","e2","e3","e21"]},"action":{"text":"Register own presence on the site; employers deliver a registration means compatible with the on-site device to their workers (for temporary agency workers and workers made available to a user, the user undertaking does so, see the exceptions); whoever engages a self-employed person delivers the means to that person.","evidenceIds":["e1","e2","e3","e21"]},"conditions":[{"text":"Covered site: a temporary or mobile site within art. 31bis, § 2, where the total amount of works excluding VAT is at least €500,000 since 1 March 2016 (€800,000 before; lk-6df412f6-e660-42d0-a5d9-636afcb042d9, current text lk-35dba91e-200a-4627-ae4d-00bff61477f4).","evidenceIds":["e14","e15"]}],"exceptions":[{"text":"Temporary agency workers and workers made available to a user: the presence-registration obligations that this section places on the employer, including delivery of a compatible registration means and the measures for off-site registration, rest on the user undertaking and not on the agency or lending employer (art. 31octies, in accordance with art. 19 of the Act of 24 July 1987, in force 1 April 2014). A contractor that uses agency workers on the site therefore supplies the means itself. The worker's own duty to register remains.","evidenceIds":["e21","e22","e1","e2"]},{"text":"If registration takes place elsewhere than on the site, the personal on-site duty in § 1 does not apply; the responsible persons must ensure registration actually happens with equivalent guarantees, checked by the Minister of Work. This applies until 31 December 2026: § 3 is repealed from 1 January 2027 (Programme Act of 30 May 2026, art. 127, 4°).","evidenceIds":["e4","e5","e6","e9"]},{"text":"Since 1 January 2024 (at the latest; art. 48) this section of the Wellbeing Act does not apply to the natural persons and activities of art. 23 of the Programme Act of 26 December 2022 (art. 47 of that Act), that is cleaning and/or maintenance activities as defined in its art. 22, 2°, which must also be work in immovable property for VAT and be subject to a declaration under art. 30bis § 7 of the Act of 27 June 1969. Those fall under the separate registration regime of that Act, with registration of start, end and rest breaks (lk-32d255b2-eb78-4493-9f1a-b141ecd3166d, scope lk-f51f8e8a-73ad-4f7a-b927-6874824e42c8, exclusion lk-9cd6ce49-c7f5-488e-93e3-43f50b5b8531). Building maintenance and repair outside that definition stay under this record.","evidenceIds":["e16","e17","e18","e19","e20"]}],"timing":[{"text":"Immediately and daily on presenting at the site.","evidenceIds":["e1"]},{"text":"The 'daily' wording and the off-site exception apply until 31 December 2026. From 1 January 2027 the Programme Act of 30 May 2026, art. 127 (chapter 1 of title 6, in force on that date under royal decree of 16 September 2026, art. 8) deletes 'en dagelijks' and repeals § 3; the 2027 text (registration at each arrival and departure, own registration means when the social security online application is used) is stated in lk-47f4364c-db3f-4846-b262-8988321a843c.","evidenceIds":["e8","e9","e10","e11","e12","e13"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Archived Justel text of the Act of 8 December 2013 (NUMAC 2013012282, Belgian Official Gazette 20 December 2013, erratum 4 April 2014). Art. 16: arts. 2 to 5 in force 1 January 2014, arts. 6 to 14 on 1 April 2014, arts. 1, 15 and 16 on publication. This is the original amending act; the provisions it inserted have since been amended (notably by the Programme Acts of 26 December 2022 and 30 May 2026); the current consolidated Welfare Act and Act of 27 June 1969 must be checked.","The King's determinations are not in this source. Cross-check 2026-12-08: royal-decree-2014-02-11 arts. 15 and 16 (passages p-f912da2f754f71af75f9143b, p-2e8ae3f48a88e0b23afd6aae) make the notifying contractor ensure that the client, the public-procurement representative, the design and control directorates and the safety coordinator hold a compatible means, or register them by another automatic method, and require the on-site device to accept the eID, the electronic residence card, the L1 receipt and other RSZ-accepted documents. Current force not certified.","Contradiction (from 1 January 2027): the archived consolidated welfare-act-1996 art. 31sexies § 1 (passage p-8e9bd7ac6be1801242e271d9, Justel text updated to 1 June 2026) shows 'en dagelijks' deleted by the Programme Act of 30 May 2026, art. 127, annotated in force 1 January 2027; programme-act-2026 art. 127 also adds 'bij elke aankomst en vertrek' (registration at each arrival and departure), which the archived Justel consolidation does not display, while the future version of social-penal-code-2010 art. 132/1 (passage p-d8fab7e6a3a2eb27b5c68cf8) does. royal-decree-2026-09-16 art. 8 (passage p-234af3c95525b1b18e73b4d0) puts that chapter in force on 1 January 2027. 'Daily' registration is therefore not the wording of the archived consolidated text from that date. Current force not certified.","Cross-check 2026-12-08: the erratum of 19 June 2026 (programme-act-2026-erratum-gazette-2026-06-19, passage p-43d2cc7ea641ddd3ef34418a, Belgian Official Gazette p. 32763) does not correct any article of the Programme Act of 30 May 2026, so the later amendments mentioned above are not affected by it; its only correction concerns the French text of Annex 1, chapter 3, section 35 of the Programme Act (Gazette of 1 June 2026, p. 29.761): item VII.3.1.3 reads 'Demande d'autorisation de fermeture temporaire d'une officine pharmaceutique' instead of '... fermeture temporaire ou définitive ...'.","Cross-check 2026-12-08: two further guidance texts (not law) are now archived. liantis-checkinatwork-postponement-2026-09-11 (passages p-11c7b10b1ca25d1f0689c960 and p-7f9e5914699349f4138ce20a, Liantis article dated 11 September 2026) says the RSZ confirmed that the extended IN and OUT registration for works in immovable property moves from 1 January 2027 to 1 April 2027, and that the current registration system stays in place up to and including 31 March 2027. rsz-dmfa-check-in-at-work (RSZ administrative instructions 2026/4, passage p-04e791e223909a40d165830a) still describes only the current system (registration every day and before the activities, by employers and contractors for their own workers, subcontractors and self-employed subcontractors) and states no date for the IN and OUT rules. Contradiction: like rsz-checkinatwork-portal, the Liantis guidance gives 1 April 2027, while royal-decree-2026-09-16 art. 8 (passage p-234af3c95525b1b18e73b4d0), published after the Liantis article (Belgian Official Gazette of 25 September 2026), sets 1 January 2027; guidance does not move a commencement set by law and no archived legal text sets 1 April 2027. The gap stays unresolved. Current force not certified. The Liantis article (passage p-21f732a0a8e2cc773b8ef4da) also describes the Programme Act of 30 May 2026 regime as registration at arrival and at departure on temporary or mobile sites with works of at least EUR 500,000 excluding VAT, excluding cleaning activities, with no prior registration, for workers, self-employed persons and subcontractors; this matches the archived law texts cited above.","Cross-check 2026-12-08 (round I; guidance and advisory opinions, not law): beswic-check-out-at-work-2026-10-09 (Beswic news item of FPS Employment, dated 9 October 2026, passages p-2930d3634d838e7ad836b8fe and p-b278fda4a3de262f73aafe01) says registration on leaving the site becomes mandatory from 1 April 2027 and names the royal decree of 16 September 2026 as the implementing decree that adapts royal-decree-2014-02-11 and operationalises the OUT registration; the RSZ leaflet rsz-ciao-leaflet-construction (undated, passages p-4edcc0eb2095a8d3b70bae2e and p-adb995d376d6050a86c68b41) also gives 1 April 2027. The National Labour Council opinion nar-advice-2465-attendance-registration (advice 2.465 of 21 October 2025 on the draft law and draft royal decree, passages p-1f4a58d40d77313b6530b667 and p-9a3725d80fd54c835bfa2c88) records entry into force at the latest on 1 January 2027 for both drafts, and the High Council opinion hrpbw-advice-281-check-out-construction (advice 281 of 2 June 2026, passage p-23fbd5817c4c90410a355e2d) asks for a sufficiently long transition period. Contradiction: unlike the Liantis article, the Beswic item post-dates the publication of royal-decree-2026-09-16 (Belgian Official Gazette of 25 September 2026), so its 1 April 2027 date cannot be explained as pre-publication guidance; it still differs from the 1 January 2027 commencement in royal-decree-2026-09-16 art. 8 (passage p-234af3c95525b1b18e73b4d0) and Programme Act 2026 arts. 129 and 131. No archived legal text sets 1 April 2027 and guidance does not move a commencement set by law; the gap stays unresolved. Current force not certified.","Cross-check 2026-12-08 (round I; guidance and advisory opinions, not law): beswic-check-out-at-work-2026-10-09 (passage p-b278fda4a3de262f73aafe01) and hrpbw-advice-281-check-out-construction (passage p-3b680f377d402f932ce39af3) describe the Programme Act of 30 May 2026, arts. 124 to 131, and the royal decree of 16 September 2026 as requiring IN and OUT registration in real time by the person himself at the workplace, at the start and end of the activity, with anticipatory registration by the employer abolished; Beswic adds that the (sub)contractor must ensure that check-out is possible in practice. news-construction-check-out-2026-02-14 (press release on the Council of Ministers of 13 February 2026, passage p-86fb15875223b8fe6e2ff18a) says the departure registration must be made immediately and on site. The RSZ leaflet rsz-ciao-leaflet-construction (passage p-adb995d376d6050a86c68b41) tells workers to register on arrival (IN) and on leaving (OUT), immediately and on site. This matches the archived law texts (Programme Act 2026 arts. 126 and 127; royal-decree-2026-09-16 arts. 2 to 7) and settles nothing beyond them. Current force not certified.","Cross-check 2026-12-08 (round I; guidance, not law): the RSZ leaflet rsz-ciao-leaflet-construction (passages p-4edcc0eb2095a8d3b70bae2e and p-adb995d376d6050a86c68b41) lists two ways to register: by smartphone, through the employer's own app, through a QR code or web link from the employer leading to the 'Check in and out at work' online service, or directly in that service (sign-in with itsme or the MyGov app, for non-Belgians eIDAS or e-mail TOTP, with geolocation switched on); or automatically with a badge or another means chosen by the employer. hrpbw-advice-281-check-out-construction (passage p-d84646e9001b33a9e79f8fb3; opinion, not law) notes that, without advance registration, foreign workers may be unable to register when no registration device is on site because the mobile app was then technically not usable for them, and asks for formally fixed solutions. Whether each listed means meets the legal 'own means' and equivalent-method rules is not settled by these texts.","Cross-check 2026-12-08 (round J; guidance, not law): rsz-ciao-employer-page (passages p-0641e6d451465f0caf204963 and p-1bf8629313e90e92cfb2937d) and rsz-ciao-who (passage p-1a5c618601d342f94901b74c) say that under 'Check in and out at work' workers, self-employed persons, agency workers, job students and trainees register their own presence immediately and on site, that registration cannot be made in advance, and that for works in immovable property an IN is registered on arrival and an OUT on leaving the workplace, without registering rest breaks, from 1 April 2027. Apart from the date this matches Programme Act 2026 art. 127 and royal-decree-2026-09-16 as summarised above. Contradiction: royal-decree-2026-09-16 art. 8 (passage p-234af3c95525b1b18e73b4d0) and Programme Act 2026 arts. 129 and 131 give 1 January 2027; guidance does not move a commencement set by law, no archived legal text sets 1 April 2027, and the gap stays unresolved. Current force not certified.","Cross-check 2026-12-08 (round J; guidance, not law): rsz-ciao-who (passage p-f4204a25ab33f47b40264dd8) tells employers, contractors and undertakings with a contract with a client to make a registration system available to the subcontractors they engage, or agree by mutual consent that the contractor and any subcontractors apply an alternative registration method; to ensure that the data for their undertaking are actually and correctly registered and sent to the database; to give their workers a registration means compatible with the registration device at the workplace; and to inform their staff of the procedure. Passage p-1a5c618601d342f94901b74c adds that self-employed persons who engage subcontractors are bound by the same rules as employers. This restates the chain, transmission and compatible-means duties of welfare-act-1996 arts. 31quater to 31sexies and settles nothing beyond them. Current force not certified.","Contradiction (from the commencement of Programme Act 2026 art. 127): programme-act-2026 art. 127, 4° (passage p-28c919c227d4b4a905e3c395) reads 'paragraaf 3 wordt opgeheven', repealing art. 31sexies § 3; the archived consolidated welfare-act-1996 art. 31sexies (passage p-8e9bd7ac6be1801242e271d9, Justel text updated to 1 June 2026) shows § 3 as '[3 ...]3', annotated W 2026-05-30/01, art. 127, in force 1 January 2027. The off-site registration exception stated here (and in the title) is therefore not in the archived consolidated text from that date; the line above on 'daily' does not cover it. social-penal-code-2010 art. 132, first paragraph, 9° to 11° (passage p-b1d77c0e52bdc7abce03cc72) still refers to art. 31sexies § 3. Current force not certified.","Cross-check 2026-12-09 (bill memorandum, not law; chamber-doc-56-1378-001-programme-act-bill passages p-cc1ac5656cb7c8a297212a25 and p-976cc57040869f2d6e6edf55): the memorandum says the repealed § 3 of art. 31sexies is the possibility to register from a place other than the site, which answers the exception line as to intent. On 'own means' it says the worker registers himself with means supplied by the employer 'such as a QR code or another method', that an employer who met his duties is not answerable for a worker's forgetting, error or refusal, and that no smartphone need be supplied. Unsettled: this is intent; no archived legal text decides whether an employer's own automated system satisfies the last paragraph of § 2.","LR5 improvement 2026-12-10: the claims stated the 2013 text of art. 31sexies without an end. Title, exception and timing are now bounded to 1 April 2014 to 31 December 2026, legalValidity is set with the amending and commencement texts, a covered-site condition (art. 31bis, § 2) is added, and the 2027 text is linked (lk-47f4364c-db3f-4846-b262-8988321a843c) rather than restated. Default under D-047877e9-2593-41f5-8123-bc55b8264a28: 1 January 2027, the date royal decree of 16 September 2026, art. 8 sets for chapter 1 of title 6 of the Programme Act of 30 May 2026. RSZ and other guidance give 1 April 2027 (Q-e694eb3e-46b8-4934-af39-ec38bd4aeb8d, conflict 1; D-e2e3ebc9-92b2-4b85-a6f2-cc1fa0a29bdc); the company's administrator sets the date it applies. The amendments of 25 February 2023 (Act of 26 December 2022, art. 9) only add data-protection advice to the King's powers in § 2."],"jurisdiction":"BE","regulatoryIds":["REG-2c4bad74-a7af-4510-89b3-81d0c6065a48"],"evidence":[{"id":"e1","sourceId":"presence-registration-act-2013-12-08","passageId":"p-91d278f8b0e1fb6715456796","quote":"die zich aanbiedt op een tijdelijke of mobiele bouwplaats, is ertoe gehouden onmiddellijk en dagelijks zijn aanwezigheid op de bouwplaats te registreren."},{"id":"e2","sourceId":"presence-registration-act-2013-12-08","passageId":"p-91d278f8b0e1fb6715456796","quote":"De werkgever is verantwoordelijk voor de aflevering van het registratiemiddel aan zijn werknemers, dat compatibel is met het op de bouwplaats gebruikte registratieapparaat."},{"id":"e3","sourceId":"presence-registration-act-2013-12-08","passageId":"p-91d278f8b0e1fb6715456796","quote":"De bouwdirectie belast met de uitvoering, de aannemer of de onderaannemer die een beroep doet op een zelfstandige is verantwoordelijk voor de aflevering aan deze zelfstandige van het registratiemiddel"},{"id":"e4","sourceId":"presence-registration-act-2013-12-08","passageId":"p-91d278f8b0e1fb6715456796","quote":"Indien de registratie gebeurt op een andere plaats dan de bouwplaats, is"},{"id":"e5","sourceId":"presence-registration-act-2013-12-08","passageId":"p-91d278f8b0e1fb6715456796","quote":"In dat geval treffen de in"},{"id":"e6","sourceId":"presence-registration-act-2013-12-08","passageId":"p-91d278f8b0e1fb6715456796","quote":"bedoelde personen de nodige maatregelen opdat deze registratie daadwerkelijk gebeurt en dezelfde waarborgen biedt als de registratie die gebeurt op de bouwplaats."},{"id":"e7","sourceId":"presence-registration-act-2013-12-08","passageId":"p-dad4c71f48f81b06a2585811","quote":"de artikelen 6 tot 14 treden in werking op 1 april 2014;"},{"id":"e8","sourceId":"programme-act-2026","passageId":"p-28c919c227d4b4a905e3c395","quote":"in paragraaf 1, worden de woorden \"en dagelijks\" opgeheven;"},{"id":"e9","sourceId":"programme-act-2026","passageId":"p-28c919c227d4b4a905e3c395","quote":"paragraaf 3 wordt opgeheven."},{"id":"e10","sourceId":"royal-decree-2026-09-16","passageId":"p-234af3c95525b1b18e73b4d0","quote":"Treden in werking op 1 januari 2027:"},{"id":"e11","sourceId":"royal-decree-2026-09-16","passageId":"p-234af3c95525b1b18e73b4d0","quote":"Hoofdstuk 1 van Titel 6 van de programmawet van 30 mei 2026;"},{"id":"e12","sourceId":"programme-act-2026","passageId":"p-217a232c81a3b94c5be967dc","quote":"TITEL 6. - Strijd tegen sociale fraude"},{"id":"e13","sourceId":"programme-act-2026","passageId":"p-217a232c81a3b94c5be967dc","quote":"HOOFDSTUK 1. - Wijzigingen betreffende de verplichte registratie op tijdelijke of mobiele bouwplaatsen"},{"id":"e14","sourceId":"welfare-act-1996","passageId":"p-d03fc06e3dd6188a0260f476","quote":"waarvan het totale bedrag exclusief btw gelijk is aan of hoger is dan [2 500.000]2 euro."},{"id":"e15","sourceId":"welfare-act-1996","passageId":"p-d03fc06e3dd6188a0260f476","quote":"<KB 2016-02-15/04, art. 1, 033; Inwerkingtreding : 01-03-2016>"},{"id":"e16","sourceId":"programme-act-2022-12-26","passageId":"p-ecb70b6f1b047791a186efbb","quote":"Afdeling 4 van Hoofdstuk V van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk is niet van toepassing op de natuurlijke personen en activiteiten, bedoeld in artikel 23."},{"id":"e17","sourceId":"programme-act-2022-12-26","passageId":"p-c5fc14d2c5c093cce4712085","quote":"\"activiteit van reiniging en/of onderhoud\": elke activiteit van reiniging en/of onderhoud in de zin van artikel 1"},{"id":"e18","sourceId":"programme-act-2022-12-26","passageId":"p-c5fc14d2c5c093cce4712085","quote":"die ook werk in onroerende staat is in de zin van artikel 19"},{"id":"e19","sourceId":"programme-act-2022-12-26","passageId":"p-c5fc14d2c5c093cce4712085","quote":"die onderworpen is aan een verklaring met toepassing van artikel 30bis"},{"id":"e20","sourceId":"programme-act-2022-12-26","passageId":"p-9e2f13afb8ba9725839187ef","quote":"Dit hoofdstuk treedt in werking op de door de Koning bepaalde datum, en uiterlijk op 1 januari 2024"},{"id":"e21","sourceId":"welfare-act-1996","passageId":"p-47634b600e5998c07f35c260","quote":"De verplichtingen in verband met de aanwezigheidsregistratie, die met toepassing van deze afdeling berusten bij de werkgever zijn, overeenkomstig artikel 19 van de wet van 24 juli 1987 betreffende de tijdelijke arbeid, de uitzendarbeid en het ter beschikking stellen van werknemers ten behoeve van gebruikers, ten laste van de gebruiker."},{"id":"e22","sourceId":"welfare-act-1996","passageId":"p-47634b600e5998c07f35c260","quote":"Ingevoegd bij W 2013-12-08/07, art. 13, 026; Inwerkingtreding : 01-04-2014"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-04-01","evidenceIds":["e7"],"note":"Art. 16, 2° of the Act: arts. 6 to 14, including art. 11 that inserts art. 31sexies, in force on 1 April 2014."},"applicationUntil":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e8","e9","e10","e11","e12","e13"],"note":"Exclusive, for the 'daily' wording and the off-site exception of § 3; the duty to supply a compatible registration means in § 2 continues, with an own-means paragraph added. Default under D-047877e9-2593-41f5-8123-bc55b8264a28: 1 January 2027, the date royal decree of 16 September 2026, art. 8 sets for chapter 1 of title 6 of the Programme Act of 30 May 2026. RSZ and other guidance give 1 April 2027 (Q-e694eb3e-46b8-4934-af39-ec38bd4aeb8d, conflict 1; D-e2e3ebc9-92b2-4b85-a6f2-cc1fa0a29bdc); the company's administrator sets the date it applies."},"verifiedOn":"2026-12-10"}}
```

## lk-97bd6450-8ae7-420f-bd35-e9bff2754e74

- inputSha256: `c7439c5f69c8d59bd53e7c6eb0ec80e1ced82f634e64d26b1dde73fa00ec1c7a`
- dependencyDigests: `{}`
- passages: pc124-cao-2014-06-12-worker-categories/p-4450e199c96195c8fbfb7918 (context), pc124-cao-2014-06-12-worker-categories/p-217e707b42c30b48cca0c5cc (cited), pc124-cao-2014-06-12-worker-categories/p-1b64a89200ca7adeb71294a9 (context), pc124-cao-2014-06-12-worker-categories/p-29428bb129ef0b7681e39688 (cited), pc124-cao-2014-06-12-worker-categories/p-d88f10bd1a5b74549c3e4950 (context), pc124-cao-2014-06-12-worker-categories/p-7207cce3b408a1f752c3ca3c (cited), pc124-cao-2014-06-12-worker-categories/p-329bf2281c057d8c08e6b249 (cited), pc124-cao-2014-06-12-worker-categories/p-2141938c9f7229aa9628aa59 (cited), pc124-cao-2014-06-12-worker-categories/p-f7c24ccf32523a0794b6c081 (context), pc124-cao-2014-06-12-worker-categories/p-0b3f3f55c4cf977d0fece055 (cited), pc124-cao-2014-06-12-worker-categories/p-eb71579dab24306c596eab3f (context), pc124-worker-categories-cao-binding-2015-04-10/p-56365ba80b77603adfd856eb (context), pc124-worker-categories-cao-binding-2015-04-10/p-643781e84eff6d4a22698310 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-11b8609f9cb61900f1cfb7d0 (context), pc124-worker-categories-cao-binding-2015-04-10/p-f027bc07e4321f64ce4aee15 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-d2909e4e07183525c5114f89 (context), pc124-worker-categories-cao-binding-2015-04-10/p-efaeb3e59ae2406a53feeb19 (context), pc124-worker-categories-cao-binding-2015-04-10/p-e0e0d220b057ce1e1d426af6 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-d5a322884fb004722f7e3360 (context), pc124-worker-categories-cao-binding-2015-04-10/p-84506925f001df52996d2eb0 (context), pc124-worker-categories-cao-binding-2015-04-10/p-24e406a644ff851ff24c1896 (cited), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), pc124-cao-2014-06-12-worker-categories/p-3acc66e2a51a845db13ece8e (context), pc124-cao-2014-06-12-worker-categories/p-816e27f930a336af4d77439a (cited), pc124-worker-categories-cao-binding-2015-04-10/p-b256d3d1dc83811d2733949d (context), pc124-worker-categories-cao-binding-2015-04-10/p-e66567acab60cdc8a8565a3b (cited), pc124-worker-categories-cao-binding-2015-04-10/p-ae9af0b546140dc8994fe9d5 (cited), pc124-cao-2014-06-12-worker-categories/p-4e370e14ed6106bd58227574 (context), pc124-worker-categories-cao-binding-2015-04-10/p-66cde40cb009c8bfec8c7e1c (context), programme-act-2026/p-f213934d6810efc081cd4681 (cited), programme-act-2026/p-4706fdcae1579d7590d21e03 (cited), programme-act-2026/p-d42c6588c92330adc657a591 (context), programme-act-2026/p-92c633ae72c8adfefd68aa51 (context), programme-act-2026/p-7112f73158e086df0f18ea08 (context), programme-act-2026/p-da9119f4a57261d0a5799a49 (cited), programme-act-2026/p-385220488e8a6cbcf6a31f8f (context), programme-act-2026/p-b6ccf84820ed6d103e96b3a9 (cited), programme-act-2026/p-385d25ca99d1d9232e71ebd3 (context), pc124-worker-categories-cao-binding-2015-04-10/p-0fc211e347dba439be36ab2a (context), pc124-worker-categories-cao-binding-2015-04-10/p-4962b864d41cbe12267d8ccc (cited), pc124-worker-categories-cao-binding-2015-04-10/p-3026227a0bdd2e02567efd58 (context), pc124-worker-categories-cao-binding-2015-04-10/p-940480ddfdeba0f123422c75 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-b99871078c21f47b7dc24b1d (cited), pc124-worker-categories-cao-binding-2015-04-10/p-0f1e3e103e7956f293c9072e (cited), pc124-worker-categories-cao-binding-2015-04-10/p-6707a7a4d48794e1501d1322 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-a8bfbbfc7c06081c7f3e16f7 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-97bd6450-8ae7-420f-bd35-e9bff2754e74","kind":"amendment","title":"PC 124 worker-categories CAO of 12 June 2014 replaced chapters 3, 4 and 9 of the 2011 agreement from 1 July 2014, restating category II A, IV and foreman rules","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-217e707b42c30b48cca0c5cc","quote":"Artikel 15. Deze CAO treedt in werking op 1 juli 2014 Article 15 La présente CCT entre en vigueur le"},{"id":"e2","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-217e707b42c30b48cca0c5cc","quote":"en vervangt de hoofdstukken 3, 4 en 9 van de CAO l er juillet 2014 et remplace les chapitres 3, 4 et 9 de"},{"id":"e3","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-29428bb129ef0b7681e39688","quote":"ais arbeiders van de categorie II A. comme des ouvriers de la catégorie II A."},{"id":"e4","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-29428bb129ef0b7681e39688","quote":"De chauffeurs van bedrijfsvoertuigen met een laad- Les chauffeurs de véhicules automobiles utilitaires de"},{"id":"e5","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-329bf2281c057d8c08e6b249","quote":"vermogen ontwikkelen van minstens 50 PK, het loon veloppent une puissance de 50 CV au moins, ont à"},{"id":"e6","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-329bf2281c057d8c08e6b249","quote":"minstens twee jaar praktijk hebben (de praktijk- ont une expérience pratique de deux années au"},{"id":"e7","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-0b3f3f55c4cf977d0fece055","quote":"op een uurloon dat ten minste 20% hoger ligt dan het horaire dépassant d'au moins 20% le salaire de l'ou-"},{"id":"e8","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-643781e84eff6d4a22698310","quote":"10 APRIL 2015. — Koninklijk besluit waarbij algemeen verbindend"},{"id":"e9","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-643781e84eff6d4a22698310","quote":"wordt verklaard de collectieve arbeidsovereenkomst van 12 juni 2014,"},{"id":"e10","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-f027bc07e4321f64ce4aee15","quote":"MONITEUR BELGE — 29.04.2015 — BELGISCH STAATSBLAD"},{"id":"e11","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-e0e0d220b057ce1e1d426af6","quote":"onder het nummer 123570/CO/124)"},{"id":"e12","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-24e406a644ff851ff24c1896","quote":"1 juli 2014 en vervangt de hoofdstukken III, IV en IX van de collectieve"},{"id":"e13","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e14","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e15","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-816e27f930a336af4d77439a","quote":"De bestuurders van motorvoertuigen met een nuttig"},{"id":"e16","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-816e27f930a336af4d77439a","quote":"draagvermogen van 18 ton en meer worden gelijk-"},{"id":"e17","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-7207cce3b408a1f752c3ca3c","quote":"stuurders van de andere vrachtwagens worden even-"},{"id":"e18","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-7207cce3b408a1f752c3ca3c","quote":"als zij ten minste 3 jaren ervaring hebben."},{"id":"e19","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-e66567acab60cdc8a8565a3b","quote":"De bestuurders van de andere vrachtwagens worden"},{"id":"e20","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-e66567acab60cdc8a8565a3b","quote":"minste 3 jaar ervaring hebben."},{"id":"e21","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-329bf2281c057d8c08e6b249","quote":"periode wordt tot één jaar teruggebracht voor arbei- moins (cette période de pratique est réduite à un an\nders die in centra voor bestuurders van machines pour les ouvriers ayant terminé avec succès les\nvan burgerlijke bouwkunde erkend door het Fonds cours d'un cycle de formation ou de formation accé-"},{"id":"e22","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-2141938c9f7229aa9628aa59","quote":"voor Vakopleiding voor het Bouwbedrijf, met succes lérée dans les centres pour conducteurs d'engins de\nvakcursussen of cursussen voor versnelde beroeps- génie civil agréés par le Fonds de Formation profes-\nopleiding hebben gevolgd): sionnelle de la Construction):"},{"id":"e23","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-ae9af0b546140dc8994fe9d5","quote":"expérience pratique de deux années au moins (cette période de pratique minstens twee jaar praktijk hebben (de praktijkperiode wordt tot één\nest réduite à un an pour les ouvriers ayant terminé avec succès les cours jaar teruggebracht voor arbeiders die in centra voor bestuurders van"},{"id":"e24","sourceId":"programme-act-2026","passageId":"p-4706fdcae1579d7590d21e03","quote":"Vanaf 1 juni 2026 hebben de wettelijke, reglementaire en statutaire bepalingen evenals de bedingen van de individuele en collectieve arbeidsovereenkomsten en eenzijdige beslissingen, die voorzien in de koppeling van de baremieke en reële basislonen aan een indexeringsmechanisme, slechts uitwerking ten belope van 2 procent van het referteloon begrensd tot een bedrag van 4000 euro."},{"id":"e25","sourceId":"programme-act-2026","passageId":"p-f213934d6810efc081cd4681","quote":"Art. 58. De bepalingen van dit hoofdstuk zijn van toepassing op de personen bedoeld in artikel 57 wiens referteloon het bedrag van 4000 euro overschrijdt.\nOm de in het eerste lid bedoelde overschrijding te bepalen, wordt het referteloon beoordeeld op het moment waarop het indexeringsmechanisme wordt toegepast."},{"id":"e26","sourceId":"programme-act-2026","passageId":"p-f213934d6810efc081cd4681","quote":"Dit hoofdstuk is eveneens van toepassing op de loonschalen, bedragen en barema's vastgesteld op sectoraal of ondernemingsniveau"},{"id":"e27","sourceId":"programme-act-2026","passageId":"p-da9119f4a57261d0a5799a49","quote":"bepaald door het uurloon te vermenigvuldigen met de voltijdse wekelijkse arbeidsduur voor de functie, vermenigvuldigd met dertien en gedeeld door drie."},{"id":"e28","sourceId":"programme-act-2026","passageId":"p-b6ccf84820ed6d103e96b3a9","quote":"toe te passen overeenkomstig de bepalingen van deze wet. Elk tegenstrijdig beding wordt als niet-bestaande beschouwd."},{"id":"e29","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-4962b864d41cbe12267d8ccc","quote":"20 pct. hoger ligt dan het loon van de arbeider van de categorie IV."},{"id":"e30","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-940480ddfdeba0f123422c75","quote":"Les tâches et fonctions des ouvriers qui s’occupent de la fabrication De taken en functies van de arbeiders die zich bezig houden met de\net/ou du transport du béton préparé ainsi que de l’entretien sont bereiding of het vervoer van stortklaar beton en met het onderhoud\nrémunérées au niveau de la qualification figurant en regard de chacune worden beloond aan het niveau dat tegenover hun kwalificatie staat :\nd’elles :"},{"id":"e31","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-940480ddfdeba0f123422c75","quote":"- catégorie III : aide à la production, aide aux pompes, aide - categorie III : hulp bij de productie, hulp bij de pomp, hulplaborant,\nlaborantin, nouveaux entrants dans le métier de chauffeur camion- nieuwkomers in het beroep van betonmixerchauffeur en pomp-\nmixer et de préposé aux pompes; bedienaar;\n- catégorie IV : chauffeur camions-mixer et préposé aux pompes, - categorie IV : betonmixerchauffeur en pompbedienaar, na 1 jaar\naprès 1 an d’expérience dans ce métier, à condition d’avoir obtenu ervaring in dit beroep op voorwaarde dat het attest van betonmixer-\nl’attestation de chauffeur camion-mixer et/ou préposé aux pompes. chauffeur en/of pompbedienaar werd behaald. De nieuwkomers die\nLes nouveaux entrants qui, au cours de leur première année d’expé- gedurende hun eerste jaar ervaring in deze functie niet werden\nrience dans cette fonction, n’ont pas été inscrits à cette formation afin ingeschreven in de opleiding om het bedoelde attest te halen, gaan"},{"id":"e32","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-b99871078c21f47b7dc24b1d","quote":"d’obtenir l’attestation visée, passent automatiquement dans la catégo- automatisch over naar categorie IV;"},{"id":"e33","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-ae9af0b546140dc8994fe9d5","quote":"Toutefois, les ouvriers qui conduisent les engins mentionnés ci-après, De arbeiders die de onderstaande machines besturen, dienen even-\ndès lors que ces engins développent une puissance de 50 CV au moins, wel, wanneer deze machines een vermogen ontwikkelen van minstens\nont à recevoir le salaire de l’ouvrier de la catégorie IV s’ils ont une 50 PK, het loon van de arbeider van categorie IV te krijgen, als zij\nexpérience pratique de deux années au moins (cette période de pratique minstens twee jaar praktijk hebben (de praktijkperiode wordt tot één\nest réduite à un an pour les ouvriers ayant terminé avec succès les cours jaar teruggebracht voor arbeiders die in centra voor bestuurders van\nd’un cycle de formation ou de formation accélérée dans les centres pour machines van burgerlijke bouwkunde erkend door het ″Fonds voor\nconducteurs d’engins de génie civil agréés par le ″Fonds de formation vakopleiding voor het bouwbedrijf″, met succes vakcursussen of\nprofessionnelle de la construction″) : cursussen voor versnelde beroepsopleiding hebben gevolgd) :"},{"id":"e34","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-ae9af0b546140dc8994fe9d5","quote":"- dumpers diesel; - dieseldumpers;"},{"id":"e35","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-0f1e3e103e7956f293c9072e","quote":"Sont également considérés comme des ouvriers de la catégorie IV : Worden eveneens beschouwd als arbeiders van de categorie IV :"},{"id":"e36","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-6707a7a4d48794e1501d1322","quote":"- les opérateurs de goudronneuse sur camion avec rampe de - de bedienaars van teersproeimachines op vrachtwagen voor\nrépartition pour enduisage; bestrijking;"}],"actor":{"text":"Chapters 3, 4 and 9 of the PC 124 CAO of 13 October 2011 on working conditions (worker categories, classification and foremen).","evidenceIds":["e2"]},"action":{"text":"Were replaced from 1 July 2014 by the CAO of 12 June 2014 on worker categories, which restates among others that drivers of commercial vehicles under 18 tonnes payload are category II A (subject to the 3-year experience rule for lorry drivers in art. 8 and to the separate grading of ready-mixed concrete drivers in art. 11, see exceptions), that operators of listed machines of at least 50 hp with at least two years' practice (one year after successful training in a recognised centre, see exceptions) receive the category IV wage, and that a qualified foreman is entitled to at least 20% above the category IV wage.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e21","e22","e31"]},"exceptions":[{"text":"The category II A rule for drivers under 18 tonnes (art. 7, third paragraph) is limited by art. 8 (category III), last paragraph, of the same agreement, repeated in the generally binding annex of the royal decree of 10 April 2015: drivers of motor vehicles of 18 tonnes or more payload are assimilated to category III, and drivers of the other lorries ('andere vrachtwagens', that is lorries under 18 tonnes payload) are also assimilated to category III when they have at least 3 years' experience. Outside ready-mixed concrete work, a lorry driver under 18 tonnes is therefore category II A only until reaching 3 years' experience. The same rule is recorded in lk-ef249b10-115b-424c-9502-a48d47669865 and, for the 2011 wording, in lk-e6c17041-c675-454d-a202-c4d5122f36b8. Whether every commercial vehicle ('bedrijfsvoertuig') under 18 tonnes, such as a van, is a lorry ('vrachtwagen') in this sense is not settled by the text.","evidenceIds":["e15","e16","e17","e18","e19","e20"]},{"text":"For workers who make or transport ready-mixed concrete, art. 11 of the same agreement sets its own grading: newcomers to the trade of concrete-mixer driver are category III from the start, whatever the payload; they are category IV after one year's experience in that trade if they have obtained the certificate of concrete-mixer driver and/or pump operator; newcomers who were not enrolled in the training for that certificate during their first year move to category IV automatically (see lk-aecd3f33-5ae2-4ca4-b8d3-e4cec9fd2f44). Certain machines on wheels have their own rule in art. 9 (category IV): the operator of a listed machine of at least 50 hp, among them a diesel dumper, must (under point a, on structural-work undertakings) receive the category IV wage with at least two years' practice (one year after successful recognised training; see lk-d8834d9f-1065-4251-bc28-88b037e5f2a0), and operators of a tar sprayer mounted on a lorry for surface dressing count as category IV.","evidenceIds":["e30","e31","e32","e33","e34","e35","e36"]},{"text":"The two years' practice for operators of the listed machines of at least 50 hp is reduced to one year for workers who successfully followed vocational courses or accelerated vocational training courses in centres for operators of civil-engineering machines recognised by the construction vocational training fund (Fonds voor Vakopleiding voor het Bouwbedrijf) (art. 9, a), second paragraph, repeated in the generally binding annex of the royal decree of 10 April 2015).","evidenceIds":["e21","e22","e23"]},{"text":"Since 1 June 2026 the index adjustment of basic wages is limited for workers whose reference wage exceeds EUR 4,000 a month at the moment the index is applied; for hourly wages that is the hourly wage multiplied by the full-time weekly working time for the function, multiplied by thirteen and divided by three (at 40 hours a week, about EUR 23.08 an hour). The limit also applies to wage scales and amounts set at sector level, and contrary clauses are treated as non-existent (Programme Act of 30 May 2026, arts. 56 to 61; see lk-9c245777-4bd8-40a0-b16b-6098eb3df50e). How it affects the foreman's floor of 20% above the category IV wage (art. 13) is not settled by an archived text (see limitations).","evidenceIds":["e7","e24","e25","e26","e27","e28","e29"]}],"timing":[{"text":"From 1 July 2014.","evidenceIds":["e1","e2"]},{"text":"Agreement 123570/CO/124 of 12 June 2014 was made generally binding by the royal decree of 10 April 2015 (Belgian Official Gazette of 29 April 2015), which reproduces the agreement as its annex. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; the agreement starts on 1 July 2014, less than a year before 29 April 2015, so it binds all PC 124 employers and workers from 1 July 2014.","evidenceIds":["e8","e9","e10","e11","e12","e13","e14"]}],"quantities":[{"text":"18 tonnes; 50 hp; two years' practice, or one year after successful training in a recognised centre (machine operators); at least +20%; 3 years' experience (lorry drivers under 18 tonnes assimilated to category III); 1 year's experience with the certificate (concrete-mixer drivers in ready-mixed concrete work, category IV).","evidenceIds":["e4","e5","e6","e7","e18","e20","e21","e31"]}],"limitations":["Research package rq-38520710fc24fdff4a0e9ef4b9fa5cf3. The source is a PC 124 sectoral collective labour agreement (CAO/CCT), not legislation. PC 124 CAO of 12 June 2014 on worker categories (123570/CO/124), in force 1 July 2014 for an indefinite period, replacing chapters 3, 4 and 9 of the CAO of 13 October 2011. The archived amendment of 30 September 2019 only adds a category I A case (Art. 5). The royal decree of 10 April 2015 making the 2014 worker-categories agreement generally binding is archived since 9 December 2026 (pc124-worker-categories-cao-binding-2015-04-10); later replacement was not verified.","The restated rules match existing propositions lk-e6c17041-c675-454d-a202-c4d5122f36b8, lk-d8834d9f-1065-4251-bc28-88b037e5f2a0 and lk-27d24a82-b8a7-42bf-b30d-ad16d5dae8c0 (2011 decree text), which should be read with this replacement; they are not duplicated. Recognition of training centres: the fund named in art. 9 (Fonds voor Vakopleiding) has been absorbed by Constructiv; art. 3, § 1, of the 2016 Constructiv statutes (constructiv-statutes-cao-2016, p-76b3c22be7aa27aa9a3d613d) has references to it in PC 124 agreements read as references to Constructiv. Which centres are recognised is not archived. Passage p-217e707b42c30b48cca0c5cc is outside the assigned passages and cited as context.","Research proposition only: not legal advice and no executable rule. Empty arrays do not establish that no conditions, exceptions, timing or quantities exist.","Foreman's floor and wage moderation: art. 13 sets a floor of 20% above the category IV wage and contains no index clause of its own, while the Programme Act of 30 May 2026 limits the effect of index links on wages above EUR 4,000 a month. The amount that FOD WASO lists for a foreman from 1 October 2026 (EUR 27.003) is lower than 1.20 x its category IV amount (22.561 x 1.20 = 27.0732) and corresponds, by calculation, to the 20% amount of 1 April 2026 after this moderation (calculation in lk-9cf39851-dd75-45ad-a20b-92193a11f351 and lk-510c865b-c1e9-480f-b076-0cf8d9f5900f). FOD WASO does not state this. Have the social secretariat confirm the amount.","Update 2026-12-09: the royal decree of 10 April 2015 is now archived as pc124-worker-categories-cao-binding-2015-04-10 (Gazette of 29 April 2015, pages 23728 to 23733, Dutch and French in two columns) and was read. It settles the open point on binding force: the first limitation was corrected and a timing entry with quotes from the decree and from art. 32 of the Act of 5 December 1968 was added. The start of general binding force (1 July 2014) follows from applying art. 32 to the dates in the decree and the agreement. The claims were not re-compared word for word with the Gazette annex; the articles cited here appear in it under the same numbers. The binding decrees for the amendments of 9 January 2020 (157427: royal decree of 22 June 2020, Gazette of 3 August 2020, pc124-worker-categories-amendment-cao-binding-2020-06-22) and of 20 January 2022 (172483: royal decree of 14 October 2022, Gazette of 22 December 2022, pc124-worker-categories-amendment-cao-binding-2022-10-14) are archived too. The amendment of 30 September 2019 (155214/CO/124, in force 1 September 2019) was made generally binding by the royal decree of 6 March 2020 (Gazette of 13 May 2020), archived as pc124-cao-binding-2020-03-06-worker-categories-155214 (passages p-ba8afcf862e55dadc8dc80f5, p-97e942f67aa2d19acfc56197 and p-0fea81d1ee1ffa7ef86d4108); under art. 32 of the Act of 5 December 1968 it is generally binding from 1 September 2019. Amendments after 2022 were not searched for.","LR5 improvement 2026-12-11: the amendment of 30 September 2019 (155214/CO/124) only adds an indent to art. 5 (category I A, art. 3 of the amendment); like the amendments of 9 January 2020 and 20 January 2022 (art. 5, and art. 6 and new art. 11bis), it leaves arts. 7, 9, 13 and 15 recorded here unchanged. Amendments after 2022 were not searched for.","LR5 improvement 2026-12-11: the restated category II A rule for drivers under 18 tonnes is limited by the counter-rule in art. 8, last paragraph, of the same agreement (drivers of 18 tonnes or more payload, and drivers of other lorries with at least 3 years' experience, are assimilated to category III). An exception quoting the deposited text (p-816e27f930a336af4d77439a, p-7207cce3b408a1f752c3ca3c) and the binding annex of the royal decree of 10 April 2015 (p-e66567acab60cdc8a8565a3b) was added, the action now points to it and the 3-year figure is in the quantities, consistent with the 2011 counterpart lk-e6c17041-c675-454d-a202-c4d5122f36b8. The amendments of 2019, 2020 and 2022 leave art. 8 unchanged.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from collective-agreements-act-1968 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## lk-accad90c-c18d-4d1d-b9e5-b9cfd1d8ab5a

- inputSha256: `defd7c5f5475582ef25a808efdde400c4519f082e275f1829b52ee630d8faa83`
- dependencyDigests: `{}`
- passages: pc124-cao-2014-06-12-working-time-organisation/p-3ba6f49fd6a07bba27b9ac7d (context), pc124-cao-2014-06-12-working-time-organisation/p-d447cf6b7daa9813f1402742 (cited), pc124-cao-2014-06-12-working-time-organisation/p-806bca6eb584aedca571d9e1 (cited), pc124-cao-2014-06-12-working-time-organisation/p-45152e490aad215039e3c6a2 (context), labour-act-1971/p-e680b244339027f674172ea0 (cited), labour-act-1971/p-121770d601780853e9c32a7a (cited), labour-act-1971/p-b1b2620b0375fa0dd3c87764 (context), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-591fc85f3c2105a6185b3e34 (cited), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-cf7e33d11324c9a35fd44088 (cited), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-5149cec3fcd17412981dd2ce (cited), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-3550dab3ca1ccd0acbd60be7 (cited), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-f193eaf0f2bf28465df842aa (cited), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-78c6857f57648896d8929002 (context), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-7608da496ba98b97c7b804da (cited), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-901c244c7e09e0ba09998904 (context), collective-agreements-act-1968/p-a7ce1092ff0d21bb87c13459 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (cited), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-c67069f03f4c64ca2eed270d (context), pc124-overtime-art-26bis-cao-2019-09-30-binding-2020-03-06/p-34a058fb3bd2964a419154f7 (context), pc124-overtime-art-26bis-cao-2019-09-30-binding-2020-03-06/p-ba5e042e084085cb3b25d937 (cited), pc124-overtime-art-26bis-cao-2019-09-30-binding-2020-03-06/p-bb4a46d57ffa38260883c5c8 (context), labour-act-1971/p-ad623f544f59068205dde56b (context), labour-act-1971/p-3187d811727ce7eb439c21fa (cited), labour-act-1971/p-66070b577cdd04f21eae9bf8 (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-331e98202154f4e01629c650 (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-e0ddf197ba9800c0ac6be6ce (cited), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-fc12b9c569aa799b85f42eb4 (context), royal-decree-213-1983/p-14076ff1293f4eedae72d238 (context), royal-decree-213-1983/p-20dca576856104e5d0c74265 (cited), royal-decree-213-1983/p-e9fbc1d0454f447ff2b0bcef (context), labour-act-1971/p-51ce779de9f4a93954cf8def (context), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-abe90738442a7e1dcdafcbee (context), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-fdecc95ae80dc6e03d970048 (cited), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-ad8134cffde1053909ca2b1b (context), labour-act-1971/p-e91eee8a8c761096426c99ac (context), labour-act-1971/p-d0b525ae0915dfbbda2ec0e4 (cited), labour-act-1971/p-a4d828ee38eeebc38b66f114 (context), labour-act-1971/p-267d9e455235e379c9137f5f (context), labour-act-1971/p-d4ab5a3e7943bd6840216d67 (cited), labour-act-1971/p-eb6a6fa9842a591b0eed81f4 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-accad90c-c18d-4d1d-b9e5-b9cfd1d8ab5a","kind":"deadline","title":"PC 124: one-year recovery period for overtime runs 1 April-31 March, or 1 July-30 June for heating, ventilation, air-conditioning and sanitary installers; other periods for flexible schedules (Labour Act art. 20bis), hours under royal decree no. 213 and young workers","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-d447cf6b7daa9813f1402742","quote":"riode voor de overschrijdingen van de arbeidsduur récupération des dépassements de la durée du"},{"id":"e2","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-d447cf6b7daa9813f1402742","quote":"van 1 april tot 31 maart. 1 er avril au 31 mars."},{"id":"e3","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-806bca6eb584aedca571d9e1","quote":"inhaalperiode van één jaar vastgesteld van 1 juli tot annuelle de récupération est fixée du 1er juillet au"},{"id":"e4","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-806bca6eb584aedca571d9e1","quote":"• het aanleggen van installaties voor verwar- • de travaux d'installation de chauffage, de"},{"id":"e5","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-806bca6eb584aedca571d9e1","quote":"• het aanleggen van sanitaire installaties • de travaux d'installations sanitaires."},{"id":"e6","sourceId":"labour-act-1971","passageId":"p-121770d601780853e9c32a7a","quote":"Ze kan echter enkel worden verlengd door de Koning of door een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst indien ze toepasselijk is op nachtarbeiders."},{"id":"e7","sourceId":"pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10","passageId":"p-591fc85f3c2105a6185b3e34","quote":"Inhoudstafel van 6 mei 2015"},{"id":"e8","sourceId":"pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10","passageId":"p-cf7e33d11324c9a35fd44088","quote":"10 APRIL 2015. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 12 juni 2014"},{"id":"e9","sourceId":"pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10","passageId":"p-5149cec3fcd17412981dd2ce","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 12 juni 2014, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de modernisering van het arbeidsrecht en wijziging van verschillende collectieve arbeidsovereenkomsten over arbeidstijdorganisatie"},{"id":"e10","sourceId":"pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10","passageId":"p-3550dab3ca1ccd0acbd60be7","quote":"(Overeenkomst geregistreerd op 19 augustus 2014 onder het nummer 123050/CO/124)"},{"id":"e11","sourceId":"pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10","passageId":"p-7608da496ba98b97c7b804da","quote":"Ze treedt in werking op 1 januari 2014."},{"id":"e12","sourceId":"collective-agreements-act-1968","passageId":"p-577d811dd337a771f8867700","quote":"De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald."},{"id":"e13","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e14","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e15","sourceId":"pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10","passageId":"p-f193eaf0f2bf28465df842aa","quote":"Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing op werkgevers van de ondernemingen die ressorteren onder het Paritair Comité voor het bouwbedrijf en op de arbeiders die zij tewerkstellen."},{"id":"e16","sourceId":"labour-act-1971","passageId":"p-121770d601780853e9c32a7a","quote":"In de loop van de in paragraaf 1 bedoelde referteperiode mag op geen enkel ogenblik de totale duur van de verrichte arbeid de toegelaten gemiddelde arbeidsduur over dezelfde referteperiode, vermenigvuldigd met het aantal weken of delen van een week die reeds in deze referteperiode verlopen zijn, overschrijden met meer dan 143 uren."},{"id":"e17","sourceId":"pc124-overtime-art-26bis-cao-2019-09-30-binding-2020-03-06","passageId":"p-ba5e042e084085cb3b25d937","quote":"In uitvoering van artikel 26bis, § 1bis van de arbeidswet van 16 maart 1971 wordt de interne grens opgetrokken tot 280 uren tijdens de referteperiode voor arbeiders tewerkgesteld aan de in artikel 1 geviseerde werken."},{"id":"e18","sourceId":"labour-act-1971","passageId":"p-121770d601780853e9c32a7a","quote":"In geval van toepassing van de door artikel 20bis bepaalde afwijking, is de periode bedoeld in het eerste lid, voor de toepassing van de artikelen 25 en 26, dezelfde als de periode vastgesteld door de collectieve arbeidsovereenkomst of het arbeidsreglement."},{"id":"e19","sourceId":"labour-act-1971","passageId":"p-3187d811727ce7eb439c21fa","quote":"over de referteperiode waarvan de duur een kalenderjaar bedraagt, tenzij een andere periode van twaalf opeenvolgende maanden wordt vastgesteld."},{"id":"e20","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-e0ddf197ba9800c0ac6be6ce","quote":"De werkgever bepaalt begin en einde van deze periode in zijn L’employeur détermine le début et la fin de cette période dans son\ntoepassingsakte; indien hij dit nalaat, wordt de periode vastgesteld van acte d’application; à défaut, la période est fixée du 1er avril au\n1 april tot 31 maart van het volgende jaar. 31 mars de l’année suivante."},{"id":"e21","sourceId":"royal-decree-213-1983","passageId":"p-20dca576856104e5d0c74265","quote":"Naar keuze van de arbeider voor het einde van de betaalperiode waarin deze uren worden gepresteerd, kunnen inhaalrustdagen toegekend worden of kan een loontoeslag van 20 % per bijkomend uur toegekend worden."},{"id":"e22","sourceId":"royal-decree-213-1983","passageId":"p-20dca576856104e5d0c74265","quote":"De toekenning van inhaalrustdagen gebeurt in onderling overleg [3 binnen de twaalf maanden]3 volgend op de periode waarin deze grenzen werden overschreden, naar rato van één rustdag per acht bijkomend gepresteerde uren."},{"id":"e23","sourceId":"labour-act-1971","passageId":"p-121770d601780853e9c32a7a","quote":"§ 2. De bij artikel 22, 3°, bedoelde overschrijdingen zijn enkel toegelaten op voorwaarde dat de inhaalrust die overeenstemt met de overschrijdingen van de bij artikel 19 vastgestelde grens van de wekelijkse arbeidsduur, toegekend worden binnen dertien weken die volgen op die overschrijdingen."},{"id":"e24","sourceId":"labour-act-1971","passageId":"p-121770d601780853e9c32a7a","quote":"§ 3. (In geval van toepassing van de artikelen 25 en 26, § 2, en voor zover er niet gelijktijdig gebruik wordt gemaakt van de afwijking bedoeld bij artikel 20bis, mag het gemiddelde over de bij paragraaf 1 bepaalde periode overschreden worden ten belope van 65 uren of met een bij de Koning vastgesteld hoger aantal uren, op voorwaarde dat de inhaalrust toegekend wordt binnen drie maanden of binnen een door de Koning vastgestelde langere periode, volgend op de bij § 1 bedoelde periode waarin de overschrijding is gebeurd)."},{"id":"e25","sourceId":"labour-act-1971","passageId":"p-121770d601780853e9c32a7a","quote":"Om dit gemiddelde te berekenen, wordt geen rekening gehouden met de overschrijdingen van de in de artikelen 19 en 20 vastgestelde grenzen die voortvloeien uit de toepassing [2 van de artikelen 25bis en]2 26, § 1, 1° en 2°."},{"id":"e26","sourceId":"labour-act-1971","passageId":"p-121770d601780853e9c32a7a","quote":"Op vraag van de werknemer worden 91 uren per kalenderjaar, gepresteerd overeenkomstig artikel 25 of artikel 26, § 1, 3°, niet aangerekend bij de berekening van het gemiddelde bedoeld in paragraaf 1 en niet in aanmerking genomen voor de naleving van de grens bedoeld bij paragraaf 1bis.\nDe werknemer moet deze vraag gesteld hebben nog voor de betaalperiode gedurende welke de prestaties werden verricht, verlopen is."},{"id":"e27","sourceId":"labour-act-1971","passageId":"p-e680b244339027f674172ea0","quote":"1° arbeid om het hoofd te bieden aan een voorgekomen of dreigend ongeval;\n2° dringende arbeid aan machines of materieel voor zover de uitvoering ervan buiten de arbeidsuren onontbeerlijk is om een ernstige belemmering van de normale werking van het bedrijf te voorkomen;"},{"id":"e28","sourceId":"pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10","passageId":"p-fdecc95ae80dc6e03d970048","quote":"Art. 5. § 1. Zijn de overuren gebaseerd op artikel 25 (buitengewone vermeerdering van werk) of artikel 26, § 1, 3° (arbeid die door een onvoorziene noodzakelijkheid wordt vereist) van de arbeidswet van 16 maart 1971, dan moet de procedure van de toetredingsakte of van de toetredingsovereenkomsten die door de artikelen 7 en volgende van deze collectieve arbeidsovereenkomst wordt bepaald nageleefd worden om de interne grens en/of het aantal uren waarvoor de arbeider kan kiezen om niet te recupereren bij toepassing van artikel 26bis, § 2bis van dezelfde wet van 91 uur tot 143 uur maximum per jaar te verhogen."},{"id":"e29","sourceId":"labour-act-1971","passageId":"p-d0b525ae0915dfbbda2ec0e4","quote":"minderjarige werknemers die 15 jaar of ouder zijn en die niet meer onderworpen zijn aan de voltijdse leerplicht."},{"id":"e30","sourceId":"labour-act-1971","passageId":"p-d4ab5a3e7943bd6840216d67","quote":"Behoudens afwijking toegestaan door de in artikel 32, § 1, tweede lid, bedoelde ambtenaar wordt de inhaalrust ineens genomen vóór het einde van de week welke volgt op die waarin het overwerk is verricht."}],"actor":{"text":"PC 124 employers applying Art. 26bis of the Labour Act to overtime of their manual workers.","evidenceIds":["e1","e15"]},"action":{"text":"The recovery period for exceeding working time is one year, from 1 April to 31 March, subject to the exceptions below.","evidenceIds":["e1","e2"]},"conditions":[{"text":"For night workers (workers usually employed in a regime of Labour Act art. 38 § 4) the reference period can be extended to one year only by the King or by a collective agreement declared generally binding by the King. The PC 124 agreement of 12 June 2014 was made generally binding by the royal decree of 10 April 2015, so this condition is met from 6 May 2014 (see timing).","evidenceIds":["e6","e7","e8","e9","e10","e11","e12","e13","e14"]},{"text":"The rest cannot always wait until the end of the year: at no moment in the reference period may the total working time exceed the permitted average for the weeks already elapsed by more than 143 hours, save a higher limit in a generally binding agreement (art. 26bis, § 1bis, of the Labour Act; see lk-55db2d4e-9368-4791-8cbd-e0f22d61e444; 280 hours for certain road works imposed at night, at weekends or on public holidays, see lk-2b2dca7a-afa3-4341-a868-e4bc8458612b).","evidenceIds":["e16","e17"]}],"exceptions":[{"text":"For companies whose activity is installing heating, ventilation and air-conditioning, or sanitary installations, the one-year recovery period runs from 1 July to 30 June.","evidenceIds":["e3","e4","e5"]},{"text":"Where the employer applies flexible schedules under art. 20bis of the Labour Act, the period for overtime under arts. 25 and 26 is the one set for those schedules by the collective agreement or the work rules (art. 26bis, § 1): a calendar year, unless another period of twelve consecutive months has been fixed (art. 20bis, § 1).","evidenceIds":["e18","e19"]},{"text":"In the sector regimes of 9 or 10 hours a day (agreement 78810/CO/124), the additional hours are recovered within the uninterrupted period of 12 months of art. 48, whose start and end the employer fixes in its accession document; only if it does not is the period 1 April to 31 March. See lk-d8f3e868-04ee-4855-a3bc-87dcdbce0232.","evidenceIds":["e20"]},{"text":"Additional hours worked under art. 7, § 1, of royal decree no. 213 of 26 September 1983 (up to 180 a year): the rest days are granted by mutual agreement within the twelve months that follow the period in which the limits were exceeded, unless the worker chose the 20% supplement instead of rest. See lk-23560af8-4e3f-4cb3-9bfb-c9de7e21f77e.","evidenceIds":["e21","e22"]},{"text":"Other statutory periods in art. 26bis of the Labour Act (see lk-6540f0df-2a16-4299-956e-722ddb0b395c): for inventories and balance sheets (art. 22, 3°) the rest is given within thirteen weeks after the overrun (§ 2); for overtime under arts. 25 and 26, § 2, without flexible schedules under art. 20bis, up to 65 hours above the average may still be recovered within three months after the reference period, or a higher number or longer period set by the King (§ 3).","evidenceIds":["e23","e24"]},{"text":"No recovery under this period: voluntary overtime (art. 25bis) and work under art. 26, § 1, 1° and 2° (accidents, urgent work on machines) are left out of the average (art. 26bis, § 1), and so are, at the worker's request made before the end of the pay period, 91 hours a year under art. 25 or art. 26, § 1, 3° (art. 26bis, § 2bis), which a PC 124 company can raise to at most 143 hours by the accession procedure of the agreement of 12 June 2014 (art. 5, § 1).","evidenceIds":["e25","e26","e27","e28"]},{"text":"Young workers (minors aged 15 or over who are no longer in full-time compulsory schooling, art. 2 of the Labour Act) take the catch-up rest at once, before the end of the week that follows the week of the overtime, unless the official designated by the King allows a deviation (art. 33, § 1; see lk-9159858f-fae9-474e-9543-e38d9e618a83).","evidenceIds":["e29","e30"]}],"timing":[{"text":"1 April-31 March; 1 July-30 June for HVAC and sanitary installers; other periods in the cases listed under the exceptions.","evidenceIds":["e2","e3"]},{"text":"General binding force: the agreement (123050/CO/124) was made generally binding by the royal decree of 10 April 2015 (Belgian Official Gazette of 6 May 2015), which reproduces it as its annex. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; the agreement entered into force on 1 January 2014, more than a year before 6 May 2015, so it is generally binding on all PC 124 employers and workers within its scope (art. 31 of that Act) only from 6 May 2014.","evidenceIds":["e7","e8","e9","e10","e11","e12","e13","e14"]}],"limitations":["Research package rq-ff0462c9bc79f542c754f2e974ac3b60. The source is a PC 124 sectoral collective labour agreement (CAO/CCT), not legislation. PC 124 CAO of 12 June 2014 on modernisation of labour law and working-time organisation, in force 1 January 2014 for an indefinite period (Art. 14 § 1); it was made generally binding by the royal decree of 10 April 2015 (Belgian Official Gazette of 6 May 2015), archived as pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 (see timing); later amendment of the articles cited (other than Art. 53bis, replaced in 2023) was not verified. The underlying statutory limits are in Art. 26bis of the Labour Act of 16 March 1971 (see existing proposition lk-55db2d4e-9368-4791-8cbd-e0f22d61e444 on art. 26bis §§ 1bis and 2bis).","LR5 improvement 2026-12-11: added the night-worker condition of Labour Act art. 26bis § 1 (sentence added by the Act of 4 December 1998, p-121770d601780853e9c32a7a). The agreement is generally binding from 6 May 2014 (royal decree of 10 April 2015, archived as pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10; see timing), so from that date the one-year period also applies to night workers.","Art. 6 § 1 (p-d447cf6b7daa9813f1402742) is outside the assigned passages and cited as context. How 'activity consists of' is determined for mixed companies was not analysed.","Research proposition only: not legal advice and no executable rule. Empty arrays do not establish that no conditions, exceptions, timing or quantities exist."]}
```

## lk-d1a54e9d-2830-4d28-8511-f8f2046ec70d

- inputSha256: `f7a57ede99cd39d12ac5afb592695942596757f1546c88a863f46e27ac43375e`
- dependencyDigests: `{}`
- passages: pc124-cao-2005-12-22-working-time/p-849202d769a2bd0bd21c1405 (cited), pc124-cao-2005-12-22-working-time/p-5e30c0204028d7a496562ce2 (cited), pc124-cao-2005-12-22-working-time/p-5b4bec81a6f29b54a9e07fb5 (context), pc124-cao-2005-12-22-working-time/p-fae96c201b46df57eaa899fc (context), pc124-cao-2005-12-22-working-time/p-54991d22ac6b49efed965e34 (context), pc124-cao-2005-12-22-working-time/p-85e1ff983ebe350eaf48ef56 (cited), pc124-cao-2005-12-22-working-time/p-bd1c4091ef3c8f16ee1e6d27 (context), pc124-cao-2005-12-22-working-time/p-f1b48c3367ead4ddac11371f (context), pc124-cao-2005-12-22-working-time/p-58aaff95c440fed03e42dc72 (cited), pc124-cao-2005-12-22-working-time/p-a0583a6602a169e2ac122523 (context), pc124-cao-2005-12-22-working-time/p-f434cf5c2271793cda31e142 (context), pc124-cao-2005-12-22-working-time/p-4cbccd595557cf3aa1728443 (cited), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-cfa653571ac8d1b9138c018e (cited), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-b705527a45529e9b8f0c366d (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-9d7b8f1f72cfec6d4f68f80c (cited), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-87feb53f60354fd0b4c92e82 (cited), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-74f189313191ff89daab2d55 (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-66a1e38918ef52bef0ce542a (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-5c09db3f4534820de13fceff (cited), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-3edf293105fda25cbf24b70d (context), collective-agreements-act-1968/p-a7ce1092ff0d21bb87c13459 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (cited), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), work-rules-act-1965/p-0397a79e945492870dc25f2a (context), work-rules-act-1965/p-83fbcc521b5b16f817cf2bb6 (cited), work-rules-act-1965/p-7fd53ed5abc9ae7491e10405 (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-b0665986d6383a1879dfd4a3 (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-badb52f22fad658b3165838c (cited), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-061adcc0428125625676735f (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-bbca4ea927b4351ad55967ff (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-95efa71ecbf6996162f5d611 (cited), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-331e98202154f4e01629c650 (context), work-rules-act-1965/p-32bab221b13f5525e0fd6f06 (context), work-rules-act-1965/p-14934ed1853f7af5150a274c (cited), work-rules-act-1965/p-6351960701595729fabbfa77 (context), work-rules-act-1965/p-a063ae74e768efe03f789929 (cited), work-rules-act-1965/p-10d5d216c57db84506d3ed7b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d1a54e9d-2830-4d28-8511-f8f2046ec70d","kind":"obligation","title":"PC 124 working-time CAO 2005 art. 7 § 2: at least 24 hours' notice of a change of work schedule, stated in the work rules (at least seven days for a switch to an alternative schedule under Labour Act art. 20bis)","actor":{"text":"Employer of a PC 124 undertaking changing the work schedules applied in the undertaking to full-time manual workers (CAO art. 5); part-time workers are outside this CAO rule.","evidenceIds":["e8","e7","e10"]},"action":{"text":"Must include the notice period for a change of work schedule in the work rules (arbeidsreglement); the notice period is at least 24 hours in advance, subject to the exceptions below.","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"conditions":[{"text":"Schedule changes otherwise follow the Work Rules Act of 8 April 1965, subject to the CAO's specific provisions (art. 7 § 1, context). The 24 hours concern the notice of a change; they do not replace the procedure for amending the work rules where a schedule must first be added to them (arts. 11 to 13 of that Act; without a works council the draft is posted and, without remarks, takes effect on the fifteenth day after the posting, art. 12; see lk-5d513030-cd9f-43d8-b5c0-69ab269a5ff0).","evidenceIds":["e7","e26","e27"]}],"exceptions":[{"text":"Exceptional situations (uitzonderlijke situaties), not defined in the passage. This exception of the CAO does not shorten the notices that the Work Rules Act itself prescribes: the seven days of art. 14bis (next entry) and, for a temporary change of the start and end of the working day or of the breaks under a derogation from the general working-time rules, a dated and signed notice posted at least twenty-four hours in advance (art. 14, 1°; see lk-a0505f3f-0a2a-4e21-9e85-c0d41919ebbb).","evidenceIds":["e4","e25"]},{"text":"General flexible week of art. 20bis of the Labour Act, which art. 12 of the CAO leaves open to the undertaking: replacing the normal schedule by an alternative schedule from the work rules must be notified to the workers concerned at least seven days in advance, by a dated and signed notice posted on the premises (Work Rules Act, art. 14bis; see lk-f5ff5f6a-ae1c-4d32-b66b-272c8d9f0fde). Twenty-four hours are not enough in that case.","evidenceIds":["e23","e21","e22"]},{"text":"Sector regimes of 9 or 10 hours a day (chapter IV, section 2, and chapter V of the CAO): art. 47 § 2 also requires that the workers are informed beforehand, by posting on the premises or the sites, of the weekly schedule that results from the use of the extra hours. It names no period of its own. Whether the seven days of art. 14bis of the Work Rules Act also apply to these regimes, which art. 14 of the CAO calls an alternative to art. 20bis, is not settled by the archived texts.","evidenceIds":["e24"]}],"timing":[{"text":"Notice at least 24 hours before the change (at least seven days for a switch to an alternative schedule under art. 20bis of the Labour Act); CAO in force 1 January 2006.","evidenceIds":["e5","e6","e9","e21"]},{"text":"General binding force: the agreement (78810/CO/124) was made generally binding by the royal decree of 24 September 2006 (Belgian Official Gazette of 15 December 2006, Ed. 2), which reproduces it as its annex. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; the agreement entered into force on 1 January 2006, less than a year before 15 December 2006, so it binds all PC 124 employers and workers within its scope (art. 31 of that Act) from 1 January 2006.","evidenceIds":["e12","e13","e14","e15","e16","e17","e18","e19","e20"]}],"quantities":[{"text":"24 hours; seven days for a switch to an alternative schedule under art. 20bis of the Labour Act.","evidenceIds":["e5","e6","e21"]}],"limitations":["Research package rq-9e1edc5299b4526ed466fff784e030a6. Deposited bilingual PC 124 CAO of 22 December 2005 on the organisation of working time (78810/CO/124; FOD WASO copy, authority CAO). It was made generally binding by the royal decree of 24 September 2006 (Belgian Official Gazette of 15 December 2006, Ed. 2), archived as pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 (see timing). In force 1 January 2006 for an indefinite period (art. 58). The PDF interleaves Dutch and French columns line by line; quotes are exact Dutch line fragments including OCR errors (e.g. \"ondememingen\", \"tôt\", \"période\").","Later PC 124 agreements amend this CAO. Of those archived, the CAO of 1 July 2011 (104948/CO/124, source pc124-cao-2011-07-01-working-time-organisation, in force 1 January 2011; made generally binding by the royal decree of 10 October 2012, Gazette of 13 November 2012, so under art. 32 of the Act of 5 December 1968 from 13 November 2011) adds a paragraph to art. 10 § 2 on the introduction of the art. 7 RD no. 213 regime and amends the CAO of 29 September 2005; the CAO of 12 June 2014 (source pc124-cao-2014-06-12-working-time-organisation) only inserts an art. 53bis on Saturday work by students and repeals the CAO of 29 September 2005 implementing art. 26bis of the Labour Act, and the CAO of 26 June 2023 (source pc124-cao-2023-06-26-working-time-organisation) replaces art. 53bis and supplements art. 54; none of them changes the article(s) read here. The 2023 CAO also shows that a CAO of 8 October 2009 (96322/CO/124, amending the CAO of 22 December 2005) replaced art. 54; that 2009 CAO is now archived (source pc124-cao-2009-10-08-working-time-amendment): it replaces only art. 54 (Saturday work in the building-materials trade), with effect from 1 October 2009, and changes nothing else in the CAO of 22 December 2005, so it does not affect the article(s) read here. The royal decree of 13 June 2010 (source pc124-working-time-cao-binding-2010-06-13, Belgian Official Gazette 20 August 2010) makes only that amending CAO of 8 October 2009 generally binding, with effect from 1 October 2009 (art. 32 of the Act of 5 December 1968, source collective-agreements-act-1968); the CAO of 22 December 2005 itself was made generally binding by the royal decree of 24 September 2006 (see timing). Whether the sector regimes are still used in this form was not verified. Flie records hours and schedules only; it computes no pay and approves no regime. No executable rule; empty collections do not imply absence.","Art. 7 § 1 (e7) is a context passage. For a worker screen this supports, at most, an office-side warning when a published schedule is changed less than 24 hours ahead (less than seven days ahead for an alternative schedule under art. 20bis of the Labour Act); the company decides what is exceptional.","LR5 improvement 2026-12-11: scope. Art. 5 of the CAO (e10) makes its provisions apply only to the art. 1 workers employed full time (\"werknemers die voltijds zijn tewerkgesteld\"); part-time workers fall outside this CAO rule.","LR5 improvement 2026-12-11: the archived FOD WASO posting sheet for PC 124 (source fps-employment-posting-sheet-pc124-nl, guidance only, last changed 13 October 2026, section 4.4, passage p-1f1f4f0674cc2537d0a4b3e0) lists the CAO of 22 December 2005 (78810) with a royal decree of 24 September 2006 (Belgian Official Gazette 15 December 2006) and the amending CAO of 26 June 2023 (181723) with a royal decree of 25 December 2023 (Gazette 23 January 2024). Both royal decrees are archived (pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 and pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25) and confirm these dates; the general binding force of the CAO of 22 December 2005 rests on the first (see timing), not on the posting sheet, which is guidance."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-5e30c0204028d7a496562ce2","quote":"§ 2 De termijn voor de bekendmaking in geval van"},{"id":"e2","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-5e30c0204028d7a496562ce2","quote":"wijziging van uurregeling moet ook in het arbeids-"},{"id":"e3","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-5e30c0204028d7a496562ce2","quote":"reglement van de onderneming worden opgeno-"},{"id":"e4","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-5e30c0204028d7a496562ce2","quote":"men. Behoudens uitzonderlijke situaties bedraagt"},{"id":"e5","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-5e30c0204028d7a496562ce2","quote":"de termijn voor de bekendmaking ten minste 24"},{"id":"e6","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-5e30c0204028d7a496562ce2","quote":"uren vooraf."},{"id":"e7","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-849202d769a2bd0bd21c1405","quote":"gelingen van de onderneming doorgevoerd over-"},{"id":"e8","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-85e1ff983ebe350eaf48ef56","quote":"van toepassing op de werkgevers en de arbeiders"},{"id":"e9","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-58aaff95c440fed03e42dc72","quote":"treedt in werking op 1 januari 2006. Zij wordt"},{"id":"e10","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-4cbccd595557cf3aa1728443","quote":"werknemers die voltijds zijn tewerkgesteld."},{"id":"e11","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-58aaff95c440fed03e42dc72","quote":"treedt in werking op 1 januari 2006. Zij wordt travail entre en vigueur le 1 e ' janvier 2006. Elle est"},{"id":"e12","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-cfa653571ac8d1b9138c018e","quote":"BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE"},{"id":"e13","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-cfa653571ac8d1b9138c018e","quote":"24 SEPTEMBER 2006. — Koninklijk besluit waarbij algemeen"},{"id":"e14","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-9d7b8f1f72cfec6d4f68f80c","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bijlage"},{"id":"e15","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-9d7b8f1f72cfec6d4f68f80c","quote":"overgenomen collectieve arbeidsovereenkomst van 22 december 2005,"},{"id":"e16","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-87feb53f60354fd0b4c92e82","quote":"op 23 februari 2006 onder het nummer 78810/CO/124)"},{"id":"e17","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-5c09db3f4534820de13fceff","quote":"1 januari 2006. Zij wordt gesloten voor een onbepaalde tijd."},{"id":"e18","sourceId":"collective-agreements-act-1968","passageId":"p-577d811dd337a771f8867700","quote":"De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald."},{"id":"e19","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e20","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e21","sourceId":"work-rules-act-1965","passageId":"p-83fbcc521b5b16f817cf2bb6","quote":"Wanneer de werkgever met toepassing van artikel 20bis van de arbeidswet van 16 maart 1971 de normale uurregeling wil vervangen door een van de andere uurregelingen opgenomen in het arbeidsreglement overeenkomstig artikel 6, 1°, vierde lid, c), moet hij deze vervanging ten minste zeven dagen vooraf ter kennis brengen van de betrokken werknemers door een in de lokalen van de inrichting aangeplakt bericht."},{"id":"e22","sourceId":"work-rules-act-1965","passageId":"p-83fbcc521b5b16f817cf2bb6","quote":"Het bericht wordt gedagtekend en ondertekend; het vermeldt de datum van inwerkingtreding van de aangeduide uurregeling alsmede de periode tijdens welke ze van toepassing is."},{"id":"e23","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-badb52f22fad658b3165838c","quote":"Art. 12. Deze overeenkomst raakt niet aan het recht van de bij arti- Art. 12. Cette convention ne porte pas préjudice au droit qu’ont les\nkel 1 van deze overeenkomst bedoelde ondernemingen te kiezen voor entreprises visées à l’article 1er d’opter pour une application du régime\nde toepassing van de algemene regeling van de flexibele arbeidsweek, général de la semaine de travail flexible, tel qu’il est organisé par les\nzoals georganiseerd door de bepalingen van artikel 20bis van de dispositions de l’article 20bis de la loi sur le travail du 16 mars 1971.\narbeidswet van 16 maart 1971."},{"id":"e24","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-95efa71ecbf6996162f5d611","quote":"§ 2. De arbeiders worden voorafgaandelijk, via aanplakking in de § 2. Les ouvriers sont préalablement informés, par la voie d’affichage\ngebouwen van de onderneming of op de bouwplaatsen, ingelicht over dans les locaux de l’entreprise ou sur les chantiers, de l’horaire\nhet wekelijkse uurrooster dat voortvloeit uit het gebruik van het bij hebdomadaire de travail résultant de l’utilisation du crédit visé à"},{"id":"e25","sourceId":"work-rules-act-1965","passageId":"p-14934ed1853f7af5150a274c","quote":"De werkgever die gebruik maakt van de bij 1° hierboven bedoelde afwijking, moet ten minste vierentwintig uur vooraf bij een in de lokalen van de inrichting aangeplakt bericht de betrokken werknemers in kennis stellen van de wijziging der regeling."},{"id":"e26","sourceId":"work-rules-act-1965","passageId":"p-a063ae74e768efe03f789929","quote":"Wanneer er geen ondernemingsraad bestaat, wordt elk ontwerp van reglement of van wijziging in een bestaand reglement opgesteld door de werkgever, die het door aanplakking ter kennis van de werknemers moet brengen."},{"id":"e27","sourceId":"work-rules-act-1965","passageId":"p-a063ae74e768efe03f789929","quote":"Indien hem geen enkele opmerking is medegedeeld en indien in het register geen enkele opmerking voorkomt, treedt het nieuwe reglement of de wijziging in het bestaande reglement de vijftiende dag na die van de aanplakking in werking."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2006-01-01","evidenceIds":["e11"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 7, Art. 1, Art. 58, Art. 5."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89

- inputSha256: `7e7016027c43159c4f64c919b07c1ffd9ebea0b512673b0b17398df37cb7ce7f`
- dependencyDigests: `{}`
- passages: pc200-cao-2025-09-11-construction-white-collar-pension/p-16d61760480ab78232eb2d10 (cited), pc200-cao-2025-09-11-construction-white-collar-pension/p-6c98c6803c77f1ee4bf27f3a (cited), pc200-cao-2025-03-13-construction-white-collar-pension/p-29d75c374689b84e997fab85 (context), pc200-cao-2025-03-13-construction-white-collar-pension/p-7b08dfbd335b036a065fe454 (cited), pc200-cao-2025-03-13-construction-white-collar-pension/p-366a1694db94c97fb1b8748e (cited), pc200-cao-2025-03-13-construction-white-collar-pension/p-d7a2c70040adb821ce24129c (cited), pc200-cao-2025-03-13-construction-white-collar-pension/p-7f6c4f25e168c46852076071 (context), pc200-cao-2025-09-11-construction-white-collar-pension/p-af80d2df0f31afdf17895d20 (cited), pc200-cao-2025-09-11-construction-white-collar-pension/p-35915c67895f55555d7a2b00 (cited), pc200-cao-2025-09-11-construction-white-collar-pension/p-02453ef9d839eced1f9d39e0 (context), pc200-cao-2025-03-13-construction-white-collar-pension/p-e46c43c7b632a676560af09f (context), pc200-cao-2025-03-13-construction-white-collar-pension/p-fa208103d8c486fc8f3b4d54 (cited), pc200-cao-2025-03-13-construction-white-collar-pension/p-e6bb0c60b2fadfdcd2489558 (context), pc200-cao-2025-03-13-construction-white-collar-pension/p-ec0d2f64432b495c0dfbd91f (context), pc200-cao-2025-03-13-construction-white-collar-pension/p-7803a5beb92e6770f9abadff (cited), pc200-cao-2025-03-13-construction-white-collar-pension/p-17a532824c3ecaee7cbd8350 (context), pc200-cao-2026-10-08-construction-white-collar-pension/p-d14b29893114de825791bf1c (context), pc200-cao-2026-10-08-construction-white-collar-pension/p-20e05e9cb495fc4d3db1dc71 (cited), pc200-cao-2026-10-08-construction-white-collar-pension/p-cba0f2e6063c52bce540eb86 (context), pc200-pension-binding-royal-decree-2025-08-29/p-f9741516433e976c13896263 (cited), pc200-pension-binding-royal-decree-2025-08-29/p-ef21cba3e604c6fff2f2dad2 (context), pc200-pension-binding-royal-decree-2025-08-29/p-6e2f8d09255341a390ff601f (cited), pc200-pension-binding-royal-decree-2025-08-29/p-442eec56a905a90168046243 (cited), pc200-pension-binding-royal-decree-2025-08-29/p-fecacf755ae153bc67d6f950 (cited), pc200-pension-binding-royal-decree-2025-08-29/p-e2fba0b44943d9d6875a157b (context), pc200-pension-binding-royal-decree-2025-08-29/p-92660ca9d1390e4355ac2640 (cited), pc200-pension-binding-royal-decree-2025-08-29/p-52d95bf356eb0e5a354abf4d (context), pc200-pension-binding-royal-decree-2026-03-01/p-3c6e9e9b9ffd2d3e2eb77446 (cited), pc200-pension-binding-royal-decree-2026-03-01/p-c1a5f77a0e869f3d63ac406c (context), pc200-pension-binding-royal-decree-2026-03-01/p-6789bf04c4eb374275870312 (cited), pc200-pension-binding-royal-decree-2026-03-01/p-e144dbb45576abdbb13e0588 (cited), pc200-pension-binding-royal-decree-2026-03-01/p-0e56a54fd3ebd06863cbe1fd (context), pc200-pension-binding-royal-decree-2026-03-01/p-c36516ca13e7520d9f8a9d03 (cited), pc200-pension-binding-royal-decree-2026-03-01/p-eae6eee0c290259a98aedabd (context), pc200-pension-binding-royal-decree-2025-08-29/p-3df1f5fab22c1387e0182833 (cited), pc200-pension-binding-royal-decree-2025-08-29/p-f20deb30ba712eb6ca2d55e8 (cited), pc200-pension-binding-royal-decree-2025-08-29/p-4e4410fa8efecd357e316d32 (context), pc200-pension-binding-royal-decree-2025-08-29/p-fb35debc8dcff33105da45b0 (context), pc200-pension-binding-royal-decree-2025-08-29/p-fa19c87496731ddf5a20fa86 (cited), pc200-pension-binding-royal-decree-2025-08-29/p-d407d2f03b77bf31ad0d399d (context), pc200-pension-binding-royal-decree-2025-08-29/p-c65b2a08fd4d86685d7a3de6 (context), pc200-pension-binding-royal-decree-2025-08-29/p-53df2c7a5c3642992b1c948f (cited), pc200-pension-binding-royal-decree-2025-08-29/p-35a283af671aea619a1675b6 (cited), pc200-pension-binding-royal-decree-2025-08-29/p-949f951921da063c949e0111 (context), pc200-pension-binding-royal-decree-2025-08-29/p-a4b0dbefbd0e551024a51d3b (context), pc200-pension-binding-royal-decree-2025-08-29/p-daa7aaef9c7e0b55ea9d9245 (cited), pc200-pension-binding-royal-decree-2025-08-29/p-c00a7bfbe0221a223030fcbb (context), pc200-pension-binding-royal-decree-2025-08-29/p-7942b847ba04e8fbceff9045 (context), pc200-pension-binding-royal-decree-2025-08-29/p-ae31450c948c9df8d8008ed7 (context), pc200-pension-binding-royal-decree-2025-08-29/p-e6271c54b721f154fdee079c (context), pc200-pension-binding-royal-decree-2025-08-29/p-9f402fe4a31fe3ad2e4e918a (cited), pc200-pension-binding-royal-decree-2025-08-29/p-87ca3f31ffbd37ee40c0b0e9 (context), pc200-pension-binding-royal-decree-2025-08-29/p-5702cf43fd3e0c0197996237 (context), pc200-pension-binding-royal-decree-2025-08-29/p-c5cb3ebb101484d6dbc7295e (cited), pc200-pension-binding-royal-decree-2025-08-29/p-bef70ba90898fa1fc32f5f6c (cited), pc200-pension-binding-royal-decree-2025-08-29/p-c666011bca7d3032f1b51a6d (cited), pc200-pension-binding-royal-decree-2025-08-29/p-aaccf3c6cf3fc76605f8bce1 (context), pc200-pension-binding-royal-decree-2025-08-29/p-fe5f3d4ea1deb35ae45971be (context)

```json
{"schemaVersion":"1.1.0","id":"lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89","kind":"financial","title":"PC 200 construction white-collar sector pension in 2026 (CAO 13 March 2025, 192922, art. 11, as amended by CAO 11 September 2025, 195635, art. 2): global employer contribution 2.23% of the reference salary, collected by RSZ; reference salary = gross salary under DmfA codes 1, 3, 4, 14 and 15 x 1.0368","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc200-cao-2025-09-11-construction-white-collar-pension","passageId":"p-16d61760480ab78232eb2d10","quote":"passing op de Werkgevers en de Bedienden Onder-"},{"id":"e2","sourceId":"pc200-cao-2025-09-11-construction-white-collar-pension","passageId":"p-16d61760480ab78232eb2d10","quote":"nemingsactiviteit Bouw die ressorteren onder het"},{"id":"e3","sourceId":"pc200-cao-2025-03-13-construction-white-collar-pension","passageId":"p-7b08dfbd335b036a065fe454","quote":"§2 Met ingang van 1 januari 2026 wordt de"},{"id":"e4","sourceId":"pc200-cao-2025-03-13-construction-white-collar-pension","passageId":"p-7b08dfbd335b036a065fe454","quote":"2,23 % van het referteloon."},{"id":"e5","sourceId":"pc200-cao-2025-03-13-construction-white-collar-pension","passageId":"p-7b08dfbd335b036a065fe454","quote":"bijdrage van 8,86%, is gelijk aan 2,105%"},{"id":"e6","sourceId":"pc200-cao-2025-03-13-construction-white-collar-pension","passageId":"p-366a1694db94c97fb1b8748e","quote":"0,085% van het referteloon;"},{"id":"e7","sourceId":"pc200-cao-2025-03-13-construction-white-collar-pension","passageId":"p-366a1694db94c97fb1b8748e","quote":"beheerskosten, gelijk aan 0,04% van het"},{"id":"e8","sourceId":"pc200-cao-2025-03-13-construction-white-collar-pension","passageId":"p-366a1694db94c97fb1b8748e","quote":"De vermenigvuldiging met de factor 1,0368"},{"id":"e9","sourceId":"pc200-cao-2025-03-13-construction-white-collar-pension","passageId":"p-d7a2c70040adb821ce24129c","quote":"§3 De globale patronale bijdrage, zal door de"},{"id":"e10","sourceId":"pc200-cao-2025-03-13-construction-white-collar-pension","passageId":"p-d7a2c70040adb821ce24129c","quote":"Rijksdienst voor Sociale Zekerheid (RSZ),"},{"id":"e11","sourceId":"pc200-cao-2025-09-11-construction-white-collar-pension","passageId":"p-6c98c6803c77f1ee4bf27f3a","quote":"DmfA bezoldigingscode 15."},{"id":"e12","sourceId":"pc200-cao-2025-09-11-construction-white-collar-pension","passageId":"p-6c98c6803c77f1ee4bf27f3a","quote":"Bijgevolg is het referteloon, zoals vermeld in artikel"},{"id":"e13","sourceId":"pc200-cao-2025-09-11-construction-white-collar-pension","passageId":"p-af80d2df0f31afdf17895d20","quote":"aangegeven met DmfA bezoldigingscodes 1,3,4, 14"},{"id":"e14","sourceId":"pc200-cao-2025-09-11-construction-white-collar-pension","passageId":"p-af80d2df0f31afdf17895d20","quote":"en 15, zoals dit uitdrukkelijk blijkt uit de betrokken"},{"id":"e15","sourceId":"pc200-cao-2025-09-11-construction-white-collar-pension","passageId":"p-af80d2df0f31afdf17895d20","quote":"1,0368."},{"id":"e16","sourceId":"pc200-cao-2025-09-11-construction-white-collar-pension","passageId":"p-35915c67895f55555d7a2b00","quote":"werking op 1 januari 2026 en wordt gesloten voor on-"},{"id":"e17","sourceId":"pc200-cao-2025-03-13-construction-white-collar-pension","passageId":"p-fa208103d8c486fc8f3b4d54","quote":"in werking op 1 januari 2026 en wordt gesloten"},{"id":"e18","sourceId":"pc200-cao-2025-03-13-construction-white-collar-pension","passageId":"p-fa208103d8c486fc8f3b4d54","quote":"Deze collectieve arbeidsovereenkomst vervangt"},{"id":"e19","sourceId":"pc200-cao-2025-03-13-construction-white-collar-pension","passageId":"p-7803a5beb92e6770f9abadff","quote":"1,80% van het referteloon voor een"},{"id":"e20","sourceId":"pc200-cao-2025-03-13-construction-white-collar-pension","passageId":"p-7803a5beb92e6770f9abadff","quote":"kwartaal, vanaf 1 januari 2026;"},{"id":"e21","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-20e05e9cb495fc4d3db1dc71","quote":"in werking op 1 januari 2027 en wordt gesloten"},{"id":"e22","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-20e05e9cb495fc4d3db1dc71","quote":"Deze collectieve arbeidsovereenkomst vervangt"},{"id":"e23","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-20e05e9cb495fc4d3db1dc71","quote":"192922/CO/200) die de collectieve"},{"id":"e24","sourceId":"pc200-pension-binding-royal-decree-2025-08-29","passageId":"p-f9741516433e976c13896263","quote":"Inhoudstafel van 2 oktober 2025"},{"id":"e25","sourceId":"pc200-pension-binding-royal-decree-2025-08-29","passageId":"p-6e2f8d09255341a390ff601f","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 13 maart 2025"},{"id":"e26","sourceId":"pc200-pension-binding-royal-decree-2025-08-29","passageId":"p-442eec56a905a90168046243","quote":"(Overeenkomst geregistreerd op 7 april 2025 onder het nummer 192922/CO/200)"},{"id":"e27","sourceId":"pc200-pension-binding-royal-decree-2025-08-29","passageId":"p-92660ca9d1390e4355ac2640","quote":"opgetrokken naar 2,23 pct. van het referteloon."},{"id":"e28","sourceId":"pc200-pension-binding-royal-decree-2026-03-01","passageId":"p-3c6e9e9b9ffd2d3e2eb77446","quote":"Inhoudstafel van 13 maart 2026"},{"id":"e29","sourceId":"pc200-pension-binding-royal-decree-2026-03-01","passageId":"p-6789bf04c4eb374275870312","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 11 september 2025"},{"id":"e30","sourceId":"pc200-pension-binding-royal-decree-2026-03-01","passageId":"p-e144dbb45576abdbb13e0588","quote":"(Overeenkomst geregistreerd op 6 oktober 2025 onder het nummer 195635/CO/200)"},{"id":"e31","sourceId":"pc200-pension-binding-royal-decree-2026-03-01","passageId":"p-c36516ca13e7520d9f8a9d03","quote":"brutoloon aangegeven met DmfA-bezoldigingscodes 1, 3, 4, 14 en 15, zoals dit uitdrukkelijk blijkt uit de betrokken kwartaalstaat voor de RSZ/DmfA-aangifte, maal 1,0368."},{"id":"e32","sourceId":"pc200-pension-binding-royal-decree-2026-03-01","passageId":"p-c36516ca13e7520d9f8a9d03","quote":"zoals vermeld in artikel 4.28 van het Pensioenreglement"},{"id":"e33","sourceId":"pc200-pension-binding-royal-decree-2025-08-29","passageId":"p-f20deb30ba712eb6ca2d55e8","quote":"alsook vanaf 1 januari 2024 met DmfA bezoldigingscode 14, zoals dit uitdrukkelijk blijkt uit de betrokken kwartaalstaat voor de RSZ/DmfA-aangifte, maal 1,0368."},{"id":"e34","sourceId":"pc200-pension-binding-royal-decree-2025-08-29","passageId":"p-fa19c87496731ddf5a20fa86","quote":"De Werkgevers, die voor al hun Bedienden Ondernemingsactiviteit Bouw uiterlijk op 1 januari 2023 in de betrokken Technische Bedrijfseenheid reeds voorzien in één of meerdere aanvullende pensioenstelsels op ondernemingsniveau die minstens gelijkwaardig zijn aan het SAP Bedienden Ondernemingsactiviteit Bouw, worden uitgesloten uit het toepassingsgebied van het SAP Bedienden Ondernemingsactiviteit Bouw"},{"id":"e35","sourceId":"pc200-pension-binding-royal-decree-2025-08-29","passageId":"p-fa19c87496731ddf5a20fa86","quote":"op voorwaarde dat zij aantonen dat zij op dat moment voor al hun Bedienden Ondernemingsactiviteit Bouw in de betrokken Technische Bedrijfseenheid voorzien in één of meerdere aanvullende pensioenstelsels op ondernemingsniveau die minstens gelijkwaardig zijn"},{"id":"e36","sourceId":"pc200-pension-binding-royal-decree-2025-08-29","passageId":"p-fa19c87496731ddf5a20fa86","quote":"in zoverre en voor zolang de ondernemingspensioenstelsels van de betrokken Werkgevers te allen tijde gelijkwaardig zijn"},{"id":"e37","sourceId":"pc200-pension-binding-royal-decree-2025-08-29","passageId":"p-53df2c7a5c3642992b1c948f","quote":"moet ten laatste op 15 september 2025 per aangetekend schrijven de verklaring van de Werkgever en het actuarieel attest"},{"id":"e38","sourceId":"pc200-pension-binding-royal-decree-2025-08-29","passageId":"p-53df2c7a5c3642992b1c948f","quote":"maar uiterlijk op 15 september 2025 geen (geldig) verzoek tot verdere uitsluiting (met verklaring van de Werkgever en actuarieel attest) hebben ingediend bij de Inrichter, zijn vanaf 1 januari 2026 niet langer uitgesloten uit het toepassingsgebied van het SAP Bedienden Ondernemingsactiviteit Bouw."},{"id":"e39","sourceId":"pc200-pension-binding-royal-decree-2025-08-29","passageId":"p-35a283af671aea619a1675b6","quote":"hetzij uiterlijk 6 maanden na de oprichting of juridische wijziging"},{"id":"e40","sourceId":"pc200-pension-binding-royal-decree-2025-08-29","passageId":"p-35a283af671aea619a1675b6","quote":"moet hetzij zo snel mogelijk na de oprichting of de juridische wijziging, hetzij zo snel mogelijk na het moment waarop de Werkgever (i) voor het eerst ressorteert onder PC 200"},{"id":"e41","sourceId":"pc200-pension-binding-royal-decree-2025-08-29","passageId":"p-35a283af671aea619a1675b6","quote":"moet de Inrichter al de bovenvermelde documenten (aangetekend schrijven met de verklaring van de Werkgever, het actuarieel attest en de stavingstukken) hebben ontvangen tegen hetzij uiterlijk 6 maanden na de oprichting of juridische wijziging"},{"id":"e42","sourceId":"pc200-pension-binding-royal-decree-2025-08-29","passageId":"p-35a283af671aea619a1675b6","quote":"De datum op de poststempel geldt als bewijs van verzending."},{"id":"e43","sourceId":"pc200-pension-binding-royal-decree-2025-08-29","passageId":"p-35a283af671aea619a1675b6","quote":"Dit verzoek van de Werkgever tot uitsluiting is eenmalig en verklaringen en attesten die na de voormelde periode van 6 maanden werden ingediend zullen niet meer in aanmerking worden genomen."},{"id":"e44","sourceId":"pc200-pension-binding-royal-decree-2025-08-29","passageId":"p-daa7aaef9c7e0b55ea9d9245","quote":"- de betrokken Werkgever voor alle arbeiders of een deel van de arbeiders die hij tewerkstelt valt onder de bevoegdheid van PC 124;"},{"id":"e45","sourceId":"pc200-pension-binding-royal-decree-2025-08-29","passageId":"p-daa7aaef9c7e0b55ea9d9245","quote":"- de PC 200 Bedienden volledig of deels tewerkgesteld zijn in de Ondernemingsactiviteit Bouw, en;"},{"id":"e46","sourceId":"pc200-pension-binding-royal-decree-2025-08-29","passageId":"p-daa7aaef9c7e0b55ea9d9245","quote":"- de PC 200 Bedienden door de betrokken Werkgever tewerkgesteld worden in een Technische Bedrijfseenheid waarin deze Werkgever ook arbeiders tewerkstelt waarvoor hij valt onder de bevoegdheid van PC 124."},{"id":"e47","sourceId":"pc200-pension-binding-royal-decree-2025-08-29","passageId":"p-fecacf755ae153bc67d6f950","quote":"die werkzaam zijn in de Ondernemingsactiviteit Bouw (met uitsluiting van de studenten en leerlingen)"},{"id":"e48","sourceId":"pc200-pension-binding-royal-decree-2025-08-29","passageId":"p-3df1f5fab22c1387e0182833","quote":"personen tewerkgesteld als uitzendkracht, via uitzendarbeid of terbeschikkingstelling, alsook deze tewerkgesteld krachtens een overeenkomst voor studentenarbeid, leerovereenkomst of leerverbintenis, niet beschouwd worden als Bediende."},{"id":"e49","sourceId":"pc200-pension-binding-royal-decree-2025-08-29","passageId":"p-9f402fe4a31fe3ad2e4e918a","quote":"beschouwd als Bedienden Ondernemingsactiviteit Bouw indien het hoogste aantal arbeiders van de Werkgever ressorteert onder PC 124;"},{"id":"e50","sourceId":"pc200-pension-binding-royal-decree-2025-08-29","passageId":"p-92660ca9d1390e4355ac2640","quote":"wordt de globale patronale bijdrage voor elke actieve aangeslotene bij het SAP Bedienden Ondernemingsactiviteit Bouw opgetrokken naar 2,23 pct. van het referteloon."},{"id":"e51","sourceId":"pc200-pension-binding-royal-decree-2025-08-29","passageId":"p-c5cb3ebb101484d6dbc7295e","quote":"Bedienden Ondernemingsactiviteit Bouw, die hun wettelijk (vervroegd) pensioen hebben opgenomen, maar verder of opnieuw tewerkgesteld worden met een arbeidsovereenkomst gesloten met een Werkgever"},{"id":"e52","sourceId":"pc200-pension-binding-royal-decree-2025-08-29","passageId":"p-c5cb3ebb101484d6dbc7295e","quote":"in het kader van \"toegelaten arbeid voor gepensioneerden\", blijven of worden niet aangesloten bij het SAP Bedienden Ondernemingsactiviteit Bouw"},{"id":"e53","sourceId":"pc200-pension-binding-royal-decree-2025-08-29","passageId":"p-c5cb3ebb101484d6dbc7295e","quote":"blijven aangesloten aan het SAP Bedienden Ondernemingsactiviteit Bouw tot aan hun uittreding, pensionering of overlijden."},{"id":"e54","sourceId":"pc200-pension-binding-royal-decree-2025-08-29","passageId":"p-c666011bca7d3032f1b51a6d","quote":"5.4. De aansluiting houdt op voor alle Aangeslotenen die Pensioneren, ook al zijn ze vervolgens opnieuw of blijven ze verbonden met een arbeidsovereenkomst."},{"id":"e55","sourceId":"pc200-pension-binding-royal-decree-2025-08-29","passageId":"p-bef70ba90898fa1fc32f5f6c","quote":"die na een initiële uitsluiting uit het toepassingsgebied van het SAP Bedienden Ondernemingsactiviteit Bouw heeft geopteerd voor deelname"},{"id":"e56","sourceId":"pc200-pension-binding-royal-decree-2025-08-29","passageId":"p-bef70ba90898fa1fc32f5f6c","quote":"die gebruik hebben gemaakt van hun wettelijk weigeringsrecht"},{"id":"e57","sourceId":"pc200-pension-binding-royal-decree-2025-08-29","passageId":"p-bef70ba90898fa1fc32f5f6c","quote":"niet aangesloten bij het SAP Bedienden Ondernemingsactiviteit Bouw en dit tot zolang dit weigeringsrecht verder uitwerking heeft."}],"actor":{"text":"Employers and white-collar employees in construction business activity ('Bedienden Ondernemingsactiviteit Bouw') under the auxiliary joint committee for white-collar workers (PC 200) within the scope of the sector pension agreement of 13 March 2025 (192922/CO/200); a PC 200 employer without manual workers under PC 124 is not covered (see the scope condition).","evidenceIds":["e1","e2","e44","e46"]},"action":{"text":"From 1 January 2026 the employer owes, for each active member of the sector pension scheme, a global employer contribution of 2.23% of the reference salary, collected by RSZ under art. 7 of the Act of 7 January 1958 on subsistence funds. White-collar employees who are not members, and excluded employers, are named in the exceptions below.","evidenceIds":["e3","e4","e9","e10","e27","e50"]},"conditions":[{"text":"Reference salary (art. 11 of 192922 and art. 4.28 of the pension rules, as amended by art. 2 of 195635): the gross salary subject to social security contributions declared under DmfA remuneration codes 1, 3, 4, 14 and 15, as shown in the quarterly RSZ/DmfA declaration, multiplied by 1.0368. Code 15 is the new DmfA code created after the change in the law on annual holidays for workers who fall ill during their holiday and on holiday pay for carried-over days.","evidenceIds":["e11","e12","e13","e14","e15","e31","e32","e33"]},{"text":"Scope (art. 2 § 1 of 192922): the agreement applies to PC 200 employers and the PC 200 white-collar employees they employ only if, cumulatively, (i) the employer falls under PC 124 for all or part of its manual workers, (ii) the PC 200 employees work wholly or partly in the construction business activity, and (iii) they are employed in a technical business unit in which the employer also employs manual workers under PC 124. Students and apprentices are not covered (art. 1), and the pension rules do not count temporary agency workers as white-collar employees of the scheme (art. 4.5). Where the manual workers of the business unit fall under PC 124 and other joint committees, PC 200 employees with supporting tasks, or tasks in several activities, belong to the scheme if the largest number of the employer's manual workers (in full-time equivalents) falls under PC 124; art. 2 § 4 sets the reference dates and the rule for equal numbers.","evidenceIds":["e44","e45","e46","e47","e48","e49"]}],"exceptions":[{"text":"Exclusion (art. 10 § 1 of 192922): employers that, by 1 January 2023 at the latest, already provided for all their construction-activity white-collar employees in the technical business unit concerned one or more company-level supplementary pension schemes at least equivalent to the sector scheme are excluded from its scope, under the rules of annex 2; employers founded, or first falling within the scheme because of changed circumstances, on or after 1 January 2023 may also be excluded if they prove such an equivalent scheme at that time. The exclusion lasts only as long as the company scheme stays equivalent and the annex 2 conditions are met.","evidenceIds":["e34","e35","e36"]},{"text":"An earlier exclusion does not continue by itself in 2026 (annex 2, art. 4 § 1): the employer had to send the organiser of the scheme its declaration and an actuarial certificate by registered letter by 15 September 2025; excluded employers without a valid request by that date have fallen under the sector scheme since 1 January 2026. Employers founded or first falling within the scheme on or after 1 January 2023 must send the organiser the declaration, the actuarial certificate and the supporting documents by registered letter as soon as possible after the founding or legal change, or after they first fall under PC 200 for these white-collar employees, first employ them or first fall under PC 124 for part of their manual workers. For an exemption that starts at once, the organiser must have received all these documents at the latest 6 months after that founding, change or date; the postmark date counts as proof of sending. The request can be made only once, and declarations and certificates submitted after those 6 months are not taken into account (annex 2, art. 4 § 2).","evidenceIds":["e37","e38","e39","e40","e41","e42","e43"]},{"text":"Working pensioners (art. 4 § 2 of 192922; art. 5.4 of the pension rules): white-collar employees who have taken their statutory (early) pension and continue or resume work under an employment contract as permitted work for pensioners do not remain or become members of the scheme. The contribution is due for each active member, so it is not due for them.","evidenceIds":["e51","e52","e53","e54","e50"]},{"text":"Refusal (art. 4 § 3 of 192922): where an initially excluded employer later chooses to join the sector scheme, employees who used their statutory right to refuse the change are not members for as long as that refusal has effect.","evidenceIds":["e55","e56","e57"]}],"timing":[{"text":"Agreement 192922 in force 1 January 2026 for an indefinite period (art. 12 § 1); it replaces the agreements of 8 December 2022 (177842/CO/200) and 14 September 2023 (182603/CO/200). Amending agreement 195635 in force 1 January 2026 for an indefinite period (art. 3 § 1).","evidenceIds":["e16","e17","e18"]},{"text":"From 1 January 2027 the agreement of 8 October 2026 (202739/CO/200) replaces 192922 (its art. 12 § 1).","evidenceIds":["e21","e22","e23"]},{"text":"Agreement 192922 generally binding by royal decree of 29 August 2025 (Official Gazette 2 October 2025), whose annex reproduces it (registered 7 April 2025) with its annexed pension rules; amending agreement 195635 generally binding by royal decree of 1 March 2026 (Official Gazette 13 March 2026), whose annex reproduces it (registered 6 October 2025).","evidenceIds":["e24","e25","e26","e28","e29","e30"]}],"quantities":[{"text":"2.23% in total, split into 2.105% for the pension commitment (pension contribution, buffer and the 8.86% special RSZ contribution), 0.085% for the solidarity commitment and 0.04% for management costs; the multiplication by 1.0368 is implemented by raising those percentages accordingly.","evidenceIds":["e4","e5","e6","e7","e8"]},{"text":"Pension contribution credited to the members' individual accounts: 1.80% of the reference salary per quarter from 1 January 2026 (art. 11 § 4).","evidenceIds":["e19","e20"]}],"limitations":["Sources: deposited PC 200 agreements of 13 March 2025 (192922/CO/200, pc200-cao-2025-03-13-construction-white-collar-pension) and 11 September 2025 (195635/CO/200, pc200-cao-2025-09-11-construction-white-collar-pension); collective agreements, not legislation. Binding royal decrees, now archived and confirming FOD WASO's agreement search read 8 December 2026: 29 August 2025 (Official Gazette 2 October 2025, numac 2025005287, pc200-pension-binding-royal-decree-2025-08-29) for 192922 and 1 March 2026 (Official Gazette 13 March 2026, numac 2025203576, pc200-pension-binding-royal-decree-2026-03-01) for 195635. The Gazette annexes match the deposited texts quoted here (compared 9 December 2026; the Gazette writes 'pct.' for '%').","Art. 11 § 1 of 192922 describes the 2023-2025 financing (1.28% plus 0.02% for management costs) and the reference salary with codes 1, 3, 4 and 14; art. 2 of 195635 restates the reference salary with code 15. 192922 does not name the agreement of 20 February 2024 (186314/CO/200, see lk-54f4d192), whose code-14 rule it restates. Which payments DmfA code 15 covers is not stated beyond the reason given in art. 2 of 195635.","Applies only to 2026: the agreement of 8 October 2026 (202739/CO/200) replaces 192922 from 1 January 2027 and keeps the 2.23% until 1 January 2030 (see lk-25e0b00a-01a3-4001-b60d-e2f51e5399d4); its binding royal decree had not been issued on 8 December 2026.","For Flie: concerns PC 200 white-collar staff of construction companies, not PC 124 manual workers. RSZ collects the contribution through the DmfA, which Flie does not produce; Flie computes no pension and at most shows these values as reference with their source.","The archived PDF is a two-column Dutch/French text extracted line by line; evidence quotes are short fragments on one extracted line and keep extraction errors exactly as extracted. Check the original PDF visually before relying on numbers.","What the amending agreements change: the agreement of 20 February 2024 (186314, lk-54f4d192) added DmfA code 14 to the reference salary from 1 January 2024 (after the royal decree of 28 September 2023 on the offsetting of white-collar departure holiday pay); the agreement of 11 September 2025 (195635) adds code 15 from 1 January 2026 to both art. 11 of 192922 and art. 4.28 of the pension rules. Art. 4.28 (i) of the pension rules as annexed to 192922 in the Gazette (evidence e33) still lists codes 1, 3, 4 and 14 only; 195635 amends it from the same date, so the 2026 reference salary includes code 15. The multiplier 1.0368 is unchanged throughout.","The equivalence test for company schemes (annex 2 of 192922, art. 3, passages p-cccdca6b0766c20fca88d735 to p-4de35b16a1217acba2b8fd3a of pc200-pension-binding-royal-decree-2025-08-29) is not stated in this record.","Research proposition read against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Annex 2, art. 4 § 2, of 192922: the text sets the limit on the date by which the organiser must have received the documents, and adds that the postmark date counts as proof of sending; it does not say whether a letter posted within the 6 months but received later is in time."]}
```

## lk-ef249b10-115b-424c-9502-a48d47669865

- inputSha256: `cc0ae1a36dccff6c92d412a24e9f09c89eacc5cda02722db353ba92ced404540`
- dependencyDigests: `{}`
- passages: pc124-cao-2011-10-13-conditions/p-e5fcf6d48d2a7c74efde7579 (context), pc124-cao-2011-10-13-conditions/p-d3936c8a1bdd2e370c1b1b37 (cited), pc124-cao-2011-10-13-conditions/p-f1e6c10349f3f1f41e70674e (cited), pc124-cao-2011-10-13-conditions/p-87499f1d8f7595fc555fdee2 (context), pc124-cao-2014-06-12-worker-categories/p-3acc66e2a51a845db13ece8e (context), pc124-cao-2014-06-12-worker-categories/p-816e27f930a336af4d77439a (cited), pc124-cao-2014-06-12-worker-categories/p-7207cce3b408a1f752c3ca3c (cited), pc124-cao-2014-06-12-worker-categories/p-329bf2281c057d8c08e6b249 (context), pc124-worker-categories-cao-binding-2015-04-10/p-56365ba80b77603adfd856eb (context), pc124-worker-categories-cao-binding-2015-04-10/p-643781e84eff6d4a22698310 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-11b8609f9cb61900f1cfb7d0 (context), pc124-worker-categories-cao-binding-2015-04-10/p-f027bc07e4321f64ce4aee15 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-d2909e4e07183525c5114f89 (context), pc124-worker-categories-cao-binding-2015-04-10/p-efaeb3e59ae2406a53feeb19 (context), pc124-worker-categories-cao-binding-2015-04-10/p-e0e0d220b057ce1e1d426af6 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-d5a322884fb004722f7e3360 (context), pc124-worker-categories-cao-binding-2015-04-10/p-84506925f001df52996d2eb0 (context), pc124-worker-categories-cao-binding-2015-04-10/p-24e406a644ff851ff24c1896 (cited), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), pc124-cao-binding-2020-03-06-worker-categories-155214/p-96e003066a128ab2a4de4261 (context), pc124-cao-binding-2020-03-06-worker-categories-155214/p-627ec4fcdbb885d3c86f02c3 (cited), pc124-cao-binding-2020-03-06-worker-categories-155214/p-9a63ae6a49cbc3c1df1ce297 (context), pc124-cao-binding-2020-03-06-worker-categories-155214/p-17104f53c206fbaf2713a53e (cited), pc124-cao-binding-2020-03-06-worker-categories-155214/p-22999a4469bac289f2390aff (context), pc124-cao-binding-2020-03-06-worker-categories-155214/p-ba8afcf862e55dadc8dc80f5 (context), pc124-cao-binding-2020-03-06-worker-categories-155214/p-13d771029f473ad6c454af37 (cited), pc124-cao-binding-2020-03-06-worker-categories-155214/p-ad5c41d5de691f84b0cb7a60 (context), pc124-cao-binding-2020-03-06-worker-categories-155214/p-a76bfce169f3edcfbba54941 (context), pc124-cao-binding-2020-03-06-worker-categories-155214/p-97e942f67aa2d19acfc56197 (cited), pc124-cao-binding-2020-03-06-worker-categories-155214/p-0fea81d1ee1ffa7ef86d4108 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-b256d3d1dc83811d2733949d (context), pc124-worker-categories-cao-binding-2015-04-10/p-e66567acab60cdc8a8565a3b (cited), pc124-worker-categories-cao-binding-2015-04-10/p-ae9af0b546140dc8994fe9d5 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-3026227a0bdd2e02567efd58 (context), pc124-worker-categories-cao-binding-2015-04-10/p-940480ddfdeba0f123422c75 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-b99871078c21f47b7dc24b1d (cited), pc124-worker-categories-cao-binding-2015-04-10/p-0fc211e347dba439be36ab2a (context), pc124-worker-categories-cao-binding-2015-04-10/p-66cde40cb009c8bfec8c7e1c (context), pc124-worker-categories-cao-binding-2015-04-10/p-0f1e3e103e7956f293c9072e (cited), pc124-worker-categories-cao-binding-2015-04-10/p-6707a7a4d48794e1501d1322 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-a8bfbbfc7c06081c7f3e16f7 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-ef249b10-115b-424c-9502-a48d47669865","kind":"definition","title":"PC 124 lorry drivers: 18 tonnes or more payload, or 3 years' experience, assimilated to category III; ready-mixed concrete drivers category III from the start and IV after 1 year with the certificate (art. 11)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-d3936c8a1bdd2e370c1b1b37","quote":"Les chauffeurs de véhicules automobiles de 18 ton-"},{"id":"e2","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-d3936c8a1bdd2e370c1b1b37","quote":"nes et plus de charge utile sont assimilés à des ou-"},{"id":"e3","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-f1e6c10349f3f1f41e70674e","quote":"camions sont également assimilés à des ouvriers de"},{"id":"e4","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-f1e6c10349f3f1f41e70674e","quote":"ais zij ten minste 3 jaren ervaring hebben."},{"id":"e5","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-816e27f930a336af4d77439a","quote":"Les chauffeurs de véhicules automobiles de 18 ton-"},{"id":"e6","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-7207cce3b408a1f752c3ca3c","quote":"camions sont également assimilés à des ouvriers de"},{"id":"e7","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-7207cce3b408a1f752c3ca3c","quote":"als zij ten minste 3 jaren ervaring hebben."},{"id":"e8","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-643781e84eff6d4a22698310","quote":"10 APRIL 2015. — Koninklijk besluit waarbij algemeen verbindend"},{"id":"e9","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-643781e84eff6d4a22698310","quote":"wordt verklaard de collectieve arbeidsovereenkomst van 12 juni 2014,"},{"id":"e10","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-f027bc07e4321f64ce4aee15","quote":"MONITEUR BELGE — 29.04.2015 — BELGISCH STAATSBLAD"},{"id":"e11","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-e0e0d220b057ce1e1d426af6","quote":"onder het nummer 123570/CO/124)"},{"id":"e12","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-24e406a644ff851ff24c1896","quote":"1 juli 2014 en vervangt de hoofdstukken III, IV en IX van de collectieve"},{"id":"e13","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e14","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e15","sourceId":"pc124-cao-binding-2020-03-06-worker-categories-155214","passageId":"p-627ec4fcdbb885d3c86f02c3","quote":"6 MAART 2020. — Koninklijk besluit waarbij algemeen verbindend"},{"id":"e16","sourceId":"pc124-cao-binding-2020-03-06-worker-categories-155214","passageId":"p-17104f53c206fbaf2713a53e","quote":"BELGISCH STAATSBLAD — 13.05.2020 — MONITEUR BELGE 33849"},{"id":"e17","sourceId":"pc124-cao-binding-2020-03-06-worker-categories-155214","passageId":"p-13d771029f473ad6c454af37","quote":"onder het nummer 155214/CO/124)"},{"id":"e18","sourceId":"pc124-cao-binding-2020-03-06-worker-categories-155214","passageId":"p-97e942f67aa2d19acfc56197","quote":"Art. 3. Artikel 5 (categorie I A) van de voormelde collectieve"},{"id":"e19","sourceId":"pc124-cao-binding-2020-03-06-worker-categories-155214","passageId":"p-0fea81d1ee1ffa7ef86d4108","quote":"1 september 2019."},{"id":"e20","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-e66567acab60cdc8a8565a3b","quote":"Les chauffeurs de véhicules automobiles de 18 tonnes et plus de"},{"id":"e21","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-e66567acab60cdc8a8565a3b","quote":"minste 3 jaar ervaring hebben."},{"id":"e22","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-940480ddfdeba0f123422c75","quote":"Les tâches et fonctions des ouvriers qui s’occupent de la fabrication De taken en functies van de arbeiders die zich bezig houden met de\net/ou du transport du béton préparé ainsi que de l’entretien sont bereiding of het vervoer van stortklaar beton en met het onderhoud\nrémunérées au niveau de la qualification figurant en regard de chacune worden beloond aan het niveau dat tegenover hun kwalificatie staat :\nd’elles :"},{"id":"e23","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-940480ddfdeba0f123422c75","quote":"- catégorie III : aide à la production, aide aux pompes, aide - categorie III : hulp bij de productie, hulp bij de pomp, hulplaborant,\nlaborantin, nouveaux entrants dans le métier de chauffeur camion- nieuwkomers in het beroep van betonmixerchauffeur en pomp-\nmixer et de préposé aux pompes; bedienaar;\n- catégorie IV : chauffeur camions-mixer et préposé aux pompes, - categorie IV : betonmixerchauffeur en pompbedienaar, na 1 jaar\naprès 1 an d’expérience dans ce métier, à condition d’avoir obtenu ervaring in dit beroep op voorwaarde dat het attest van betonmixer-\nl’attestation de chauffeur camion-mixer et/ou préposé aux pompes. chauffeur en/of pompbedienaar werd behaald. De nieuwkomers die\nLes nouveaux entrants qui, au cours de leur première année d’expé- gedurende hun eerste jaar ervaring in deze functie niet werden\nrience dans cette fonction, n’ont pas été inscrits à cette formation afin ingeschreven in de opleiding om het bedoelde attest te halen, gaan"},{"id":"e24","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-b99871078c21f47b7dc24b1d","quote":"d’obtenir l’attestation visée, passent automatiquement dans la catégo- automatisch over naar categorie IV;"},{"id":"e25","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-ae9af0b546140dc8994fe9d5","quote":"Toutefois, les ouvriers qui conduisent les engins mentionnés ci-après, De arbeiders die de onderstaande machines besturen, dienen even-\ndès lors que ces engins développent une puissance de 50 CV au moins, wel, wanneer deze machines een vermogen ontwikkelen van minstens\nont à recevoir le salaire de l’ouvrier de la catégorie IV s’ils ont une 50 PK, het loon van de arbeider van categorie IV te krijgen, als zij\nexpérience pratique de deux années au moins (cette période de pratique minstens twee jaar praktijk hebben (de praktijkperiode wordt tot één\nest réduite à un an pour les ouvriers ayant terminé avec succès les cours jaar teruggebracht voor arbeiders die in centra voor bestuurders van\nd’un cycle de formation ou de formation accélérée dans les centres pour machines van burgerlijke bouwkunde erkend door het ″Fonds voor\nconducteurs d’engins de génie civil agréés par le ″Fonds de formation vakopleiding voor het bouwbedrijf″, met succes vakcursussen of\nprofessionnelle de la construction″) : cursussen voor versnelde beroepsopleiding hebben gevolgd) :"},{"id":"e26","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-ae9af0b546140dc8994fe9d5","quote":"- dumpers diesel; - dieseldumpers;"},{"id":"e27","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-0f1e3e103e7956f293c9072e","quote":"Sont également considérés comme des ouvriers de la catégorie IV : Worden eveneens beschouwd als arbeiders van de categorie IV :"},{"id":"e28","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-6707a7a4d48794e1501d1322","quote":"- les opérateurs de goudronneuse sur camion avec rampe de - de bedienaars van teersproeimachines op vrachtwagen voor\nrépartition pour enduisage; bestrijking;"}],"actor":{"text":"Blue-collar drivers of motor vehicles employed by PC 124 employers.","evidenceIds":["e1","e5"]},"action":{"text":"Drivers of motor vehicles with a payload of 18 tonnes or more are assimilated to category III; drivers of other lorries are also assimilated to category III if they have at least 3 years' experience. Both rules are subject to the exceptions below.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e20","e21"]},"conditions":[{"text":"For drivers of other lorries: at least 3 years' experience (not required of concrete-mixer drivers in ready-mixed concrete work, see exceptions).","evidenceIds":["e4","e7","e23"]}],"exceptions":[{"text":"For workers who make or transport ready-mixed concrete, art. 11 of the same agreement sets its own grading: newcomers to the trade of concrete-mixer driver are category III from the start, whatever the payload; they are category IV after one year's experience in that trade if they have obtained the certificate of concrete-mixer driver and/or pump operator; newcomers who were not enrolled in the training for that certificate during their first year move to category IV automatically (see lk-aecd3f33-5ae2-4ca4-b8d3-e4cec9fd2f44).","evidenceIds":["e22","e23","e24"]},{"text":"Certain machines on wheels have their own rule in art. 9 (category IV): the operator of a listed machine of at least 50 hp, among them a diesel dumper, must (under point a, on structural-work undertakings) receive the category IV wage with at least two years' practice (one year after successful recognised training; see lk-d8834d9f-1065-4251-bc28-88b037e5f2a0), and operators of a tar sprayer mounted on a lorry for surface dressing count as category IV.","evidenceIds":["e25","e26","e27","e28"]}],"timing":[{"text":"Agreement 123570/CO/124 of 12 June 2014 was made generally binding by the royal decree of 10 April 2015 (Belgian Official Gazette of 29 April 2015), which reproduces the agreement as its annex. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; the agreement starts on 1 July 2014, less than a year before 29 April 2015, so it binds all PC 124 employers and workers from 1 July 2014.","evidenceIds":["e8","e9","e10","e11","e12","e13","e14"]},{"text":"The amendment of 30 September 2019 to the worker-categories agreement (155214/CO/124), in force 1 September 2019, was made generally binding by the royal decree of 6 March 2020 (Belgian Official Gazette of 13 May 2020); its only amending article (art. 3) adds an indent to art. 5 (category I A), so it leaves the drivers' rule (art. 8, category III, of the 2014 agreement) unchanged.","evidenceIds":["e15","e16","e17","e18","e19"]}],"quantities":[{"text":"Payload threshold 18 tonnes; experience threshold 3 years. Ready-mixed concrete drivers: category IV after 1 year (art. 11).","evidenceIds":["e2","e4","e7","e23"]}],"limitations":["Research package rq-9fe44f07af77be7f15c3159ce389f9f4 and rq-38520710fc24fdff4a0e9ef4b9fa5cf3. The source is a PC 124 sectoral collective labour agreement (CAO/CCT), not legislation. PC 124 CAO of 13 October 2011 on working conditions (106851/CO/124), in force 1 January 2011 for an indefinite period (Art. 35); made generally binding by the royal decree of 20 September 2012 archived as pc124-conditions-cao-2011-binding-2012-09-20-a (Belgian Official Gazette of 11 October 2012; Art. 1 names the agreement registered as 106851/CO/124). The copy pc124-conditions-cao-2011-binding-2012-09-20-b binds a different agreement (106850/CO/124, for 2009-2010) and is not relevant here. From 1 July 2014 its chapters 2, 5-8 were replaced by the 12 June 2014 wage-scales agreement, chapters 3, 4 and 9 by the 12 June 2014 worker-categories agreement and chapter 15 by the 12 June 2014 travel-cost agreement (all archived). PC 124 CAO of 12 June 2014 on worker categories (123570/CO/124), in force 1 July 2014 for an indefinite period; it replaced chapters 3, 4 and 9 of the 2011 agreement. The archived amendment of 30 September 2019 only adds a category I A case (Art. 5). The royal decree of 10 April 2015 making the 2014 worker-categories agreement generally binding is archived since 9 December 2026 (pc124-worker-categories-cao-binding-2015-04-10); later replacement was not verified.","Drivers of commercial vehicles under 18 tonnes payload are category II A, save for the 3-year rule and the exceptions above (existing proposition lk-e6c17041-c675-454d-a202-c4d5122f36b8, from the 2011 royal decree text). Whether 'lorry' (vrachtwagen/camion) has a narrower meaning than 'commercial vehicle' was not analysed. The minimum hourly wages for each category are set by the wage-scale agreements and are not part of this proposition.","The 18-tonne sentence is in passages outside the assigned packages (2011 p-d3936c8a1bdd2e370c1b1b37, 2014 p-816e27f930a336af4d77439a) and is cited as context.","Research proposition only: not legal advice and no executable rule. Empty arrays do not establish that no conditions, exceptions, timing or quantities exist.","Update 2026-12-09: the royal decree of 10 April 2015 is now archived as pc124-worker-categories-cao-binding-2015-04-10 (Gazette of 29 April 2015, pages 23728 to 23733, Dutch and French in two columns) and was read. It settles the open point on binding force: the first limitation was corrected and a timing entry with quotes from the decree and from art. 32 of the Act of 5 December 1968 was added. The effective date (1 July 2014) follows from applying art. 32 to the dates in the decree and the agreement. The claims were not re-compared word for word with the Gazette annex; the articles cited here appear in it under the same numbers. The binding decrees for the amendments of 9 January 2020 (157427: royal decree of 22 June 2020, Gazette of 3 August 2020, pc124-worker-categories-amendment-cao-binding-2020-06-22) and of 20 January 2022 (172483: royal decree of 14 October 2022, Gazette of 22 December 2022, pc124-worker-categories-amendment-cao-binding-2022-10-14) are archived too. [Corrected 2026-12-11: the royal decree binding the amendment of 30 September 2019 is now archived; see the LR5 improvement line.] Amendments after 2022 were not searched for.","LR5 improvement 2026-12-11: the royal decree of 6 March 2020 (Gazette of 13 May 2020) making the amendment of 30 September 2019 (155214/CO/124) generally binding is archived as pc124-cao-binding-2020-03-06-worker-categories-155214 and was read; its art. 3 only amends art. 5 (category I A), so it does not touch the drivers' rule, and a timing entry quoting it was added. The action now also cites the generally binding wording in the annex to the royal decree of 10 April 2015 (p-e66567acab60cdc8a8565a3b, French and Dutch in two columns, so only contiguous fragments are quoted). The stale 'Still open' sentence was replaced.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from collective-agreements-act-1968 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","Art. 8 also lists mixer-truck drivers ('bestuurders van mixer-wagen') among the category III trades. Art. 11 is read here as the specific rule for work with ready-mixed concrete; the agreement does not say when a mixer-truck driver would fall under art. 8 instead."]}
```

## lk-fa755712-94ea-4aa6-a70c-e3400a200bcf

- inputSha256: `427451dcf87cc4661d2f73ddd85578df644bb84a23ff4840f0bfb888040ccd13`
- dependencyDigests: `{}`
- passages: pc124-cao-2023-06-26-working-time-organisation/p-c5a96c0153c34f6189fde5f2 (context), pc124-cao-2023-06-26-working-time-organisation/p-85244ef82725765788e7f837 (cited), pc124-cao-2023-06-26-working-time-organisation/p-05855a55006c11c994b3134c (context), pc124-cao-2023-06-26-working-time-organisation/p-e7ddbc5d0e4d0221750d8750 (cited), pc124-cao-2023-06-26-working-time-organisation/p-d7e5b08b518595318aebcd1b (cited), pc124-cao-2014-09-11-student-saturday-work/p-59bd38a22bc02cf974aaf1cd (context), pc124-cao-2014-09-11-student-saturday-work/p-3cb87b3b8dbfc86ed9efded3 (cited), pc124-cao-2014-09-11-student-saturday-work/p-c04d81409493c53a50f6ece7 (context), pc124-cao-2014-09-11-student-saturday-work/p-7501ccc4566278d7b99bb676 (cited), pc124-cao-2014-09-11-student-saturday-work/p-140dbe4cb05ef28e3466cd5e (cited), pc124-cao-2014-09-11-student-saturday-work/p-cf18eb95d7fe5f774b8531f3 (cited), pc124-cao-2014-09-11-student-saturday-work/p-189c3f2443bd948b13928702 (cited), pc124-cao-2014-09-11-student-saturday-work/p-737caa05983cc18140f14dab (cited), pc124-cao-2023-06-26-working-time-organisation/p-2a3a71b513e730ef08f43759 (cited), pc124-cao-2023-06-26-working-time-organisation/p-149e2b740d8f833b8d880bba (context), construction-works-act-1960/p-0c102377645fc933f9e8f671 (context), construction-works-act-1960/p-986609faabbe7913c762783c (cited), construction-works-act-1960/p-971950b6d9bd33b7075df9f9 (context), labour-act-2026-05-18/p-0e2672651bd0c1030ac0dcd7 (context), labour-act-2026-05-18/p-f3bbac31fd30bbde2ace9ece (cited), labour-act-2026-05-18/p-85e756603e1922d816b60b99 (context), pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25/p-2508c7e43975513fcf6270e4 (context), pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25/p-9afaa515fc4c689bd0e3cc7a (cited), pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25/p-4ff111a395ef8108b12423c4 (context), pc124-saturday-student-work-cao-2014-09-11-binding-2015-04-10/p-1f72a6da27d5c68e8eb46933 (context), pc124-saturday-student-work-cao-2014-09-11-binding-2015-04-10/p-e2d5154369938452177b1a6f (cited), pc124-saturday-student-work-cao-2014-09-11-binding-2015-04-10/p-e948fc1dd49f57e764ab5dbd (context), labour-act-1971/p-e91eee8a8c761096426c99ac (context), labour-act-1971/p-d0b525ae0915dfbbda2ec0e4 (cited), labour-act-1971/p-a4d828ee38eeebc38b66f114 (context), labour-act-1971/p-5159e3ed5a47f964ed97d39d (context), labour-act-1971/p-267d9e455235e379c9137f5f (cited), labour-act-1971/p-d4ab5a3e7943bd6840216d67 (context), labour-act-1971/p-c7f7c64dcd1660ca97aed747 (context), labour-act-1971/p-cb2041321b97f068b281ac6e (cited), labour-act-1971/p-a78e32927b256e29166ba5f4 (context), pc124-basic-safety-cao-binding-2023-02-17/p-c97fa6069e0c752861bd8cb8 (context), pc124-basic-safety-cao-binding-2023-02-17/p-abb01d0f12b8298090ad777c (cited), pc124-basic-safety-cao-binding-2023-02-17/p-54e9b07bb94761a21a63fa0b (context)

```json
{"schemaVersion":"1.1.0","id":"lk-fa755712-94ea-4aa6-a70c-e3400a200bcf","kind":"exception","title":"PC 124 employers may employ students on Saturday by derogation from the Saturday construction-work ban (art. 53bis CAO 22 December 2005, replaced 2023); for minors subject to the extra rest day next to Sunday","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2023-06-26-working-time-organisation","passageId":"p-85244ef82725765788e7f837","quote":"Artikel 4. Artikel 53bis van de cao van 22"},{"id":"e2","sourceId":"pc124-cao-2023-06-26-working-time-organisation","passageId":"p-85244ef82725765788e7f837","quote":"\"Artikel 53bis. Bij afwijking van artikel4,2° van de"},{"id":"e3","sourceId":"pc124-cao-2023-06-26-working-time-organisation","passageId":"p-85244ef82725765788e7f837","quote":"wet van 6 april 1960 betreffende de uitvoering"},{"id":"e4","sourceId":"pc124-cao-2023-06-26-working-time-organisation","passageId":"p-85244ef82725765788e7f837","quote":"van bouwwerken, is het toegestaan om in de"},{"id":"e5","sourceId":"pc124-cao-2023-06-26-working-time-organisation","passageId":"p-85244ef82725765788e7f837","quote":"zaterdag studenten te werk te stellen. Deze"},{"id":"e6","sourceId":"pc124-cao-2023-06-26-working-time-organisation","passageId":"p-85244ef82725765788e7f837","quote":"regels betreffende de tewerkstelling van"},{"id":"e7","sourceId":"pc124-cao-2023-06-26-working-time-organisation","passageId":"p-85244ef82725765788e7f837","quote":"studenten, meer bepaald met betrekking tot de"},{"id":"e8","sourceId":"pc124-cao-2023-06-26-working-time-organisation","passageId":"p-85244ef82725765788e7f837","quote":"veiligheidsreglementering. Een afzonderlijke CAO"},{"id":"e9","sourceId":"pc124-cao-2023-06-26-working-time-organisation","passageId":"p-85244ef82725765788e7f837","quote":"regelt de procedureregels en de bijzondere"},{"id":"e10","sourceId":"pc124-cao-2023-06-26-working-time-organisation","passageId":"p-d7e5b08b518595318aebcd1b","quote":"Artikel 8. Deze CAO is gesloten voor een"},{"id":"e11","sourceId":"pc124-cao-2023-06-26-working-time-organisation","passageId":"p-d7e5b08b518595318aebcd1b","quote":"onbepaalde duur. Ze treedt in werking op 1 juli"},{"id":"e12","sourceId":"pc124-cao-2014-09-11-student-saturday-work","passageId":"p-3cb87b3b8dbfc86ed9efded3","quote":"Artikel 2. Deze CAO heeft tot doel artikel 53bis Article 2. Cette CCT a pour objet de mettre en\nvan de CAO van 22 december 2005 oeuvre l'article 53bis de la CCT du 22 décembre\n(arbeidstijdorganisatie) uit te voeren. Dit artikel 2005 (organisation du temps de travail). Cet"},{"id":"e13","sourceId":"pc124-cao-2014-09-11-student-saturday-work","passageId":"p-7501ccc4566278d7b99bb676","quote":"Artikel 4. De in artikel 1 van deze Article 4. L'employeur visé à l'article 1 er de\novereenkomst bedoelde werkgever die cette convention qui souhaite occuper des\nstudenten op zaterdag wenst tewerk te stellen étudiants le samedi conformément à l'article\novereenkomstig artikel 53bis van de CAO van 53bis de la CCT du 22 décembre 2005 est tenu\n22 december 2005 is ertoe gehouden de d'en informer par écrit le Président de la\nVoorzitter van het Paritair Comité voor het Commission paritaire de la construction. Une\nBouwbedrijf schriftelijk hiervan op de hoogte te copie de ce courrier est également\nbrengen. Een kopie van deze brief wordt ook communiquée à la délégation syndicale lorsque\nbezorgd aan de syndicale afvaardiging wanneer celle-ci existe dans l'entreprise.\ndie bestaat in het bedrijf."},{"id":"e14","sourceId":"pc124-cao-2014-09-11-student-saturday-work","passageId":"p-140dbe4cb05ef28e3466cd5e","quote":"Artikel 5. Volgens de geldende veiligheidsre- Article 5. Conformément aux réglementations\nglementering mogen studenten niet worden en vigueur en matière de sécurité, les étudiants\ntewerkgesteld aan niet-toegestane activiteiten ne peuvent pas être occupé à des activités non\nop basis van de Codex Welzijn (koninklijk autorisées sur la base du code du bien-être\nbesluit van 3 mei 1999 betreffende de (arrêté royal du 3 mai 1999 relatif à la protection\nbescherming van jongeren op het werk). des jeunes au travail)."},{"id":"e15","sourceId":"pc124-cao-2014-09-11-student-saturday-work","passageId":"p-cf18eb95d7fe5f774b8531f3","quote":"Artikel 6. V66r de eerste tewerkstelling wordt Article 6. Avant la première occupation, une\neen risicoanalyse uitgevoerd op basis van de analyse des risques basée sur la description de\nfunctiebeschrijving (toolboxmeeting). Het la fonction (toolbox meeting) est effectuée.\nuitvoeren van deze risicoanalyse wordt L'accomplissement de cette analyse des\nbewezen door een document ondertekend door risques est attesté par un document signé par\nde student. l'étudiant."},{"id":"e16","sourceId":"pc124-cao-2014-09-11-student-saturday-work","passageId":"p-189c3f2443bd948b13928702","quote":"Artikel 7. Studenten mogen niet worden Article 7. Les étudiants ne peuvent pas être\ntewerkgesteld op zaterdag wanneer er occupés le samedi lorsqu'il y a du chômage\neffectieve tijdelijke werkloosheid wegens temporaire effectif pour cause économique\neconomische reden is in de week van en durant la semaine et celle qui suit ce samedi.\nvolgend op die zaterdag."},{"id":"e17","sourceId":"pc124-cao-2014-09-11-student-saturday-work","passageId":"p-737caa05983cc18140f14dab","quote":"Artikel 8. Deze CAO is gesloten voor een Article 8. Cette CCT est conclue pour une\nonbepaalde duur. Ze treedt in werking op 1 durée indéterminée. Elle entre en vigueur le\nseptember 2014. Zij kan door één der partijen 1 er septembre 2014. Elle peut être dénoncée"},{"id":"e18","sourceId":"pc124-cao-2023-06-26-working-time-organisation","passageId":"p-e7ddbc5d0e4d0221750d8750","quote":"\"Artikel 8bis. Voor de studenten die op zaterdag \"Article 8bis. Pour les étudiants qui sont occupés\nworden tewerkgesteld conform de regels bepaald le samedi conformément aux règles fixées par\ndoor artikel 53bis van de CAO van 22 december l'article 53bis de la CCT du 22 décembre 2005 -\n2005 Arbeidstijdorganisatie, moet de Organisation du temps de travail, la formation à la\nbasisveiligheidsopleiding gevolgd worden binnen sécurité de base doit être suivie par l'étudiant\nde 5 werkdagen zoals door bepaald door het de dans les 5 jours de travail tels que déterminés par\narbeidsregime van deze student, onverminderd le régime de travail de cet étudiant, sans préjudice\nde bepalingen van het 1<8 van 7 april 2023 des dispositions de l' AR du 7 avril 2023 (formation"},{"id":"e19","sourceId":"pc124-cao-2023-06-26-working-time-organisation","passageId":"p-2a3a71b513e730ef08f43759","quote":"Dit artikelluidt als volgt: article est libellé comme suit:\n\"Artikel 8bis. De bepalingen van dit hoofdstuk \"Article 8bis. Les dispositions de ce chapitre ne\ndoen geen afbreuk aan de bepalingen over de portent pas préjudice aux règles relatives aux\nbasisveiligheidsopleidingen bepaald door de CAO formations à la sécurité de base qui sont fixées par\nvan 12 mei 2022 en door het KB van 7 april 2023 la CCT du 12 mai 2022 et par l' AR du 7 avril 2023\n(opleiding basisveiligheid tijdelijke en mobiele (formation de base à la sécurité concernant les\nbouwplaatsen).\" chantiers temporaires et mobiles).\""},{"id":"e20","sourceId":"construction-works-act-1960","passageId":"p-986609faabbe7913c762783c","quote":"Art. 4.De werken waarop deze wet van toepassing is mogen niet uitgevoerd worden :"},{"id":"e21","sourceId":"construction-works-act-1960","passageId":"p-986609faabbe7913c762783c","quote":"'s zaterdags of gedurende het gedeelte van de zaterdag tijdens hetwelk, door of krachtens de wet of bij toepassing van een bij koninklijk besluit algemeen verbindend verklaarde (in het paritair comit"},{"id":"e22","sourceId":"construction-works-act-1960","passageId":"p-986609faabbe7913c762783c","quote":"gesloten collectieve arbeidsovereenkomst) aan de werknemers van de bouwnijverheid of van een tak ervan rust is toegestaan;"},{"id":"e23","sourceId":"labour-act-2026-05-18","passageId":"p-f3bbac31fd30bbde2ace9ece","quote":"Art. 19. In artikel 4 van de wet van 6 april 1960 betreffende de uitvoering van bouwwerken wordt de bepaling onder 1"},{"id":"e24","sourceId":"pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25","passageId":"p-9afaa515fc4c689bd0e3cc7a","quote":"Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 26 juni 2023"},{"id":"e25","sourceId":"pc124-saturday-student-work-cao-2014-09-11-binding-2015-04-10","passageId":"p-e2d5154369938452177b1a6f","quote":"Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 11 september 2014"},{"id":"e26","sourceId":"labour-act-1971","passageId":"p-d0b525ae0915dfbbda2ec0e4","quote":"minderjarige werknemers die 15 jaar of ouder zijn en die niet meer onderworpen zijn aan de voltijdse leerplicht."},{"id":"e27","sourceId":"labour-act-1971","passageId":"p-267d9e455235e379c9137f5f","quote":"Buiten de zondagsrust moet aan jeugdige werknemers een bijkomende rustdag worden toegekend, onmiddellijk volgend op of voorafgaand aan de zondag."},{"id":"e28","sourceId":"labour-act-1971","passageId":"p-267d9e455235e379c9137f5f","quote":"Jeugdige werknemers mogen alleen arbeid op zondagen, bijkomende rustdagen en feestdagen en overwerk verrichten in de gevallen respectievelijk bedoeld in de artikelen 12, 3° en 4°, en 26.)"},{"id":"e29","sourceId":"labour-act-1971","passageId":"p-267d9e455235e379c9137f5f","quote":"De werkgever die arbeid met toepassing van deze paragraaf doet verrichten, brengt dit binnen drie dagen schriftelijk ter kennis van de door de Koning aangewezen ambtenaar."},{"id":"e30","sourceId":"labour-act-1971","passageId":"p-cb2041321b97f068b281ac6e","quote":"3° arbeid verricht om het hoofd te bieden aan een voorgekomen of dreigend ongeval;\n4° dringende arbeid aan machines of materieel en arbeid die door een onvoorziene noodzakelijkheid wordt vereist;"},{"id":"e31","sourceId":"pc124-basic-safety-cao-binding-2023-02-17","passageId":"p-abb01d0f12b8298090ad777c","quote":"voldoen aan de verplichting een basisveiligheidsopleiding te hebben gevolgd indien ze het bewijs leveren dat :\n- ze reeds in het bezit zijn van een geldig VCAcertificaat; of\n- dat ze reeds in het bezit zijn van een door Constructiv afgegeven of gevalideerd getuigschrift waaruit blijkt dat de gevolgde basisveiligheidsopleiding voldoet aan de voorwaarden bepaald door artikel 3 van deze overeenkomst; of"}],"actor":{"text":"PC 124 employer (undertakings referred to in art. 1 of the working-time CAO of 22 December 2005).","evidenceIds":["e1","e4"]},"action":{"text":"May employ students on Saturday, by derogation from art. 4, 2° of the Act of 6 April 1960 on the execution of construction works, under the conditions below and, for young workers, subject to the extra rest day (see exceptions). Art. 4, 2° bans construction works on Saturday or the part of Saturday on which rest is granted to construction workers by or under the law or under a joint-committee agreement made generally binding by royal decree; the Act of 18 May 2026 (art. 19) repealed only art. 4, 1°, so 2° stands in the consolidated text updated to 1 June 2026.","evidenceIds":["e2","e3","e4","e5","e20","e21","e22","e23"]},"conditions":[{"text":"The employment follows the rules on student employment, in particular safety regulations.","evidenceIds":["e6","e7","e8"]},{"text":"A separate CAO sets the procedure and special conditions for this Saturday student work: the agreement of 11 September 2014 on Saturday work by students (123592/CO/124), which states that it executes art. 53bis. Its conditions below are cumulative.","evidenceIds":["e8","e9","e12"]},{"text":"Before employing students on Saturday, the employer informs the chair of Joint Committee 124 in writing; a copy of the letter goes to the union delegation where the undertaking has one (art. 4 of the 2014 agreement).","evidenceIds":["e13"]},{"text":"Students may not be employed in activities not allowed under the well-being code (royal decree of 3 May 1999 on the protection of young people at work) (art. 5 of the 2014 agreement).","evidenceIds":["e14"]},{"text":"Before the first employment, a risk analysis based on the job description (toolbox meeting) is carried out, proven by a document signed by the student (art. 6 of the 2014 agreement).","evidenceIds":["e15"]},{"text":"Students may not be employed on a Saturday when there is effective temporary unemployment for economic reasons 'in de week van en volgend op die zaterdag' (French: 'durant la semaine et celle qui suit ce samedi'), that is, in the week of that Saturday and the week following it (art. 7 of the 2014 agreement).","evidenceIds":["e16"]},{"text":"A student employed on Saturday under art. 53bis must follow the basic safety training within 5 working days as determined by the student's work schedule, without prejudice to the royal decree of 7 April 2023 (art. 8bis of the agreement of 12 May 2022 on basic safety training, inserted by art. 7 of the 2023 agreement); the safety chapter of the 2014 agreement does not affect the basic-safety-training rules (art. 8bis of the 2014 agreement, inserted by art. 6 of the 2023 agreement).","evidenceIds":["e18","e19"]}],"exceptions":[{"text":"Students who are young workers (minors aged 15 or over who are no longer in full-time compulsory schooling, art. 2 of the Labour Act of 16 March 1971): art. 32, § 1, of that Act gives them, besides the Sunday rest, an extra rest day immediately before or after the Sunday, so Saturday or Monday. They may work on that extra day only in the cases of art. 12, 3° and 4° (accidents, urgent work on machines or equipment, unforeseen necessity), with written notice to the designated official within three days. Art. 53bis derogates only from art. 4, 2°, of the Act of 6 April 1960, not from art. 32. A minor student can therefore normally work on Saturday only if the following Monday is the extra rest day. See lk-06622683-8fe8-435f-9497-52d3f0bf22d9.","evidenceIds":["e26","e27","e28","e29","e30","e2","e3"]},{"text":"The basic safety training need not be followed again by a student who already proves it, for example with a valid VCA certificate or a certificate issued or validated by Constructiv (art. 6 of the agreement of 12 May 2022, which lists the accepted proofs).","evidenceIds":["e31"]}],"timing":[{"text":"Amending CAO concluded for an indefinite period, in force from 1 July 2023; made generally binding by royal decree of 25 December 2023 (Gazette 23 January 2024), whose annex reproduces the new art. 53bis.","evidenceIds":["e10","e11","e24"]},{"text":"The 2014 agreement on Saturday student work is concluded for an indefinite period and in force from 1 September 2014; made generally binding by royal decree of 10 April 2015 (Gazette 8 May 2015).","evidenceIds":["e17","e25"]}],"limitations":["Research package rq-e445a9cac33070f2020ea38e635f6253 (p-85244ef82725765788e7f837). The separate CAO is the CAO of 11 September 2014 on Saturday student work (123592/CO/124, archived as pc124-cao-2014-09-11-student-saturday-work); its arts. 2 and 4 to 8 were read for the LR5 improvement of 2026-12-11.","Art. 4, 2° of the Act of 6 April 1960 is read in the archived consolidated text (construction-works-act-1960, p-986609faabbe7913c762783c; Act of 18 May 2026, art. 19, labour-act-2026-05-18, p-f3bbac31fd30bbde2ace9ece, repealed only 1°). The ban is tied to Saturday rest granted by or under the law or by a generally binding joint-committee agreement, so whether art. 53bis lifts it for an employer not bound by the agreement depends on the agreement being generally binding. The 2023 amending agreement (181723) was made generally binding by royal decree of 25 December 2023 (Gazette 23 January 2024; pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25, p-9afaa515fc4c689bd0e3cc7a) and the 2014 agreement (123592) by royal decree of 10 April 2015 (Gazette 8 May 2015; pc124-saturday-student-work-cao-2014-09-11-binding-2015-04-10, p-e2d5154369938452177b1a6f); the dates from which those decrees take effect were not separately verified. The previous wording of art. 53bis (art. 12 of the agreement of 12 June 2014, pc124-cao-2014-06-12-working-time-organisation, p-119962e3159f3a08032b7d52) allowed Saturday work only for students following construction education; the 2023 wording drops that restriction.","Sectoral collective agreement (CAO) of Joint Committee 124 as deposited and registered; it is not legislation. The deposited copy contains no royal decree; the binding royal decrees are archived separately (see above).","The archived PDF is a two-column Dutch/French text extracted line by line; evidence quotes are short fragments of the Dutch column on one extracted line and keep OCR errors exactly as extracted (for example 'Artil<el', 'l' for '1', 'S' for '5'). Check the original PDF visually before relying on numbers.","Art. 7 of the 2014 agreement reads 'in de week van en volgend op die zaterdag' / 'durant la semaine et celle qui suit ce samedi'; the text does not spell out whether economic temporary unemployment in only one of the two weeks already bars Saturday student work. The 2014 quotations are whole extracted lines mixing the Dutch and French columns and keep OCR errors (for example 'V66r' for 'Vóór'; '1<8' for 'KB' in the 2023 text).","LR5 improvement 2026-12-11: added the cumulative conditions of arts. 4 to 7 of the 2014 agreement, its term (art. 8), the 5-working-day basic safety training of art. 8bis of the 2022 agreement and art. 8bis of the 2014 agreement (arts. 6 and 7 of the 2023 agreement), and the archived wording of art. 4, 2° of the Act of 6 April 1960 as left by the Act of 18 May 2026; replaced the notes that the 2014 agreement and the Act were not read.","LR5 improvement 2026-12-12: replaced the stale notes that the binding royal decrees of 25 December 2023 (181723) and 10 April 2015 (123592) were not archived and that binding status was unknown; cited both archived decrees (e24, e25) in the timing and noted the previous construction-education restriction of art. 53bis.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Art. 5 of the agreement of 22 December 2005 applies its provisions to workers employed full-time ('die voltijds zijn tewerkgesteld'; binding text of 24 September 2006, p-f4ba973c8d0872ff68229ba0). Neither art. 53bis nor the 2014 agreement says how this limit works for students who work only on Saturdays; that point is open. The Labour Act lets the King extend the rules for young workers to workers aged 18 to 21 (art. 2); no such decree for students was looked for."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### pc124-worker-categories-cao-binding-2015-04-10 p-bcf32a6264ab20ddcd18d31a (cited by lk-0149e3cd-1bcb-4103-b00b-7ddd83bbf387)

```text
Art. 5. Catégorie I A. Art. 5. Categorie I A.
Appartiennent à la catégorie I A : Tot de categorie I A behoren :
- les ouvriers visés à l’article 4 qui selon l’appréciation de l’employeur - de arbeiders bedoeld in artikel 4 die naar het oordeel van de
ont une aptitude supérieure à la moyenne; werkgever blijk geven van een meer dan gemiddelde bekwaamheid;
- les ouvriers qui entament leur carrière professionnelle et qui ont - de arbeiders die hun beroepsloopbaan beginnen en die een
décroché un diplôme construction après avoir suivi l’enseignement à bouwdiploma na voltijds onderwijs hebben behaald. Na 6 maanden
temps plein. Après 6 mois, leur salaire s’élève à au moins celui de la bedraagt hun loon minimaal dat van categorie II. Binnen een periode
catégorie II. Dans une période de maximum 24 mois à compter de van maximum 24 maanden vanaf de aanwerving, gaan zij over naar
l’embauche, ils passent à la catégorie II A (même employeur). Cette categorie II A (zelfde werkgever). Naar het oordeel van de werkgever
période de 24 mois peut être réduite à l’appréciation de l’employeur. kan de periode van 24 maanden verminderd worden.
```

### pc124-worker-categories-cao-binding-2015-04-10 p-7947a0d752725f55200be318 (cited by lk-0149e3cd-1bcb-4103-b00b-7ddd83bbf387)

```text
Art. 6. Catégorie II. Art. 6. Categorie II.
Appartiennent à la catégorie II, les ouvriers qui ne possèdent pas la Tot de categorie II behoren de arbeiders die niet volledig vertrouwd
connaissance complète d’un des métiers énumérés aux articles 8 et 9. zijn met één der in de artikelen 8 en 9 opgesomde beroepen.
Appartiennent également à la présente catégorie : les ouvriers qui, Behoren verder tot deze categorie : de arbeiders die bij de uitvoering
dans l’exécution de leur travail coutumier, font preuve d’une certaine van hun gewoon werk enige vaardigheid aan de dag leggen.
habileté.
23730 MONITEUR BELGE — 29.04.2015 — BELGISCH STAATSBLAD
Sont notamment exercées par des ouvriers de la catégorie II les Onder meer worden volgende taken door de arbeiders van
fonctions suivantes : categorie II uitgeoefend :
- Travaux généraux de construction : aide-fumistes; aide-maçons; - Algemene bouwwerken : aanstampers van kasseiwerken; bestuur-
aide-mineurs; aide-plafonneurs; bétonneurs ordinaires; dameurs de ders van betonmengmachines; dekapeerders met zandstraal; gasfitters;
pavage; décapeurs au jet de sable; démolisseurs; dresseurs de joints gewone betonwerkers; gewone polijsters van beton; grondwerkers;
derrière la dameuse (travaux routiers); gaziers; goudronneurs; nive- helpermetselaars; helpers-mijnleggers; helpers-ovenmetsers; helpers-
leurs et préparateurs du coffre (travaux routiers); polisseurs de béton plafonneerders; marmerpolijsters; nivelleerders-voorbereiders der bekis-
ordinaires; préparateurs d’asphalte coulé; préposés à la conduite de la ting (wegenwerken); slopers; spoorleggers; teerders; voegleggers bij
bétonnière; polisseurs de marbre; poseurs de rails; terrassiers; stampmachines (wegenwerken); voorbereiders van gegoten asfalt;
- Travaux dans l’air comprimé : fixeurs de boulons; mateurs de - Werken in samengeperste lucht : boutenklinkers; cementspuiters;
plomb; projecteurs de ciment; loodmateerders;
- Démolition et/ou retrait d’asbeste ou de matériaux contenant de - Afbraak en/of verwijdering van asbest of van asbesthoudende
l’asbeste : les ouvriers qui utilisent des moyens de protection spécifi- materialen : arbeiders die specifieke beschermingsmiddelen gebruiken
```

### pc124-worker-categories-cao-binding-2015-04-10 p-b9e32635c48d9dbfaa44adcd (cited by lk-0149e3cd-1bcb-4103-b00b-7ddd83bbf387)

```text
ques et qui sont exposés à l’asbeste; en die blootgesteld zijn aan het asbestrisico;
- Divers : charretiers; chauffeurs de machines à va- peur fixes ou - Allerlei : bedieners van eenvoudige hijstoestellen; stokers van vaste
mobiles; préposés aux appareils simples de levage. of beweegbare stoommachines; voerlui.
```

### pc124-worker-categories-cao-binding-2015-04-10 p-7f1d17a2c7c0ae515dcf59c8 (cited by lk-0149e3cd-1bcb-4103-b00b-7ddd83bbf387)

```text
Art. 7. Catégorie II A. Art. 7. Categorie II A.
Appartiennent à la catégorie II A, les ouvriers visés à l’article 6 qui Tot de categorie II A behoren de arbeiders bedoeld in artikel 6 die
selon l’appréciation de l’employeur ont une aptitude supérieure à la naar het oordeel van de werkgever blijk geven van een meer dan
moyenne. gemiddelde bekwaamheid.
Dans les entreprises de marbrerie et de taille de pierre bleue et In de ondernemingen van marmerbewerking en in de ondernemin-
blanche, les ouvriers tels que visés à l’article 6 sont considérés comme gen waar witte en blauwe steen wordt gehouwen, worden de arbeiders
des ouvriers de la catégorie Il A. zoals bedoeld in artikel 6 beschouwd als arbeiders van de catego-
rie II A.
Les chauffeurs de véhicules automobiles utilitaires de moins de De chauffeurs van bedrijfsvoertuigen met een laad- vermogen van
18 tonnes de charge utile sont considérés comme des ouvriers de la minder dan 18 ton worden beschouwd als arbeiders van de catego-
catégorie II A. rie II A.
```

### pc124-worker-categories-amendment-cao-binding-2022-10-14 p-1422bea9150c247e10453058 (context by lk-0149e3cd-1bcb-4103-b00b-7ddd83bbf387)

```text
Art. 2. Deze collectieve arbeidsovereenkomst heeft tot doel de Art. 2. Cette convention collective de travail a pour but de modifier
collectieve arbeidsovereenkomst van 12 juni 2014 betreffende de la convention collective de travail du 12 juin 2014 relative aux
arbeiderscategorieën (registratienummer : 123570/CO/124) te wijzi- catégories d’ouvriers (numéro d’enregistrement : 123570/CO/124).
gen.
BELGISCH STAATSBLAD — 22.12.2022 — MONITEUR BELGE 98919
HOOFDSTUK II. — Wijzigende bepalingen CHAPITRE II. — Dispositions modificatives
```

### pc124-worker-categories-amendment-cao-binding-2022-10-14 p-d5274df2ba7ffa17e903f607 (cited by lk-0149e3cd-1bcb-4103-b00b-7ddd83bbf387)

```text
Art. 3. In artikel 6 (categorie II) van de voormelde collectieve Art. 3. Dans l’article 6 (catégorie II) de la convention collective de
arbeidsovereenkomst van 12 juni 2014, wordt de bepalingen van het travail précitée du 12 juin 2014, les dispositions de l’alinéa 3, 3ème tiret,
3de lid, 3de streepje, vervangen door de volgende bepaling : sont remplacées par la disposition suivante :
″- Afbraak en/of verwijdering van asbest of van asbesthoudende ″- Démolition et/ou retrait d’amiante ou de matériaux contenant de
materialen : arbeiders die specifieke beschermingsmiddelen gebruiken l’amiante : les ouvriers qui utilisent des moyens de protection spécifi-
en die blootgesteld zijn aan het asbestrisico. Hun loon wordt verhoogd ques et qui sont exposés à l’amiante. Leur salaire est augmenté jusqu’au
tot minimaal dat van categorie II A voor zover zij het persoonscertifi- moins celui de la catégorie II A pour autant qu’ils ont obtenu le certificat
caat hebben behaald na 32 uur basisopleiding en na twee positieve de personne après une formation de base de 32 heures et après deux
evaluaties bij dezelfde werkgever (een eerste evaluatie 6 maanden na évaluations positives auprès du même employeur (une première
de opleiding, een tweede evaluatie 1 jaar na de opleiding). Na positieve évaluation 6 mois après la formation, une deuxième 1 an après la
evaluatie gaan ze na 2 jaar over naar categorie III. De evaluatie dient te formation). Après une évaluation positive ils passent après 2 ans en
gebeuren aan de hand van de criteria om tot een positieve evaluatie te catégorie III. L’évaluation doit se faire selon les critères pour arriver à
komen opgenomen in het standaard evaluatieformulier opgemaakt une évaluation positive définis dans le formulaire standard d’évalua-
door Constructiv, het fonds voor bestaanszekerheid opgericht voor de tion élaboré par Constructiv, le fonds de sécurité d’existence institué
sector van het bouwbedrijf. pour le secteur de la construction.
De nieuwkomers die binnen het jaar na aanwerving niet werden Les nouveaux entrants qui dans l’année suivant l’engagement n’ont
ingeschreven in een opleiding om het bedoelde persoonscertificaat te pas été inscrits à une formation afin d’obtenir le certificat de personne
halen, gaan na 1 jaar automatisch over naar categorie II A.″. visé, passent automatiquement après 1 an dans la catégorie II A.″.
Commentaar : Commentaire :
In uitvoering van het sectoraal akkoord 2021-2022 geven de onder- En exécution de l’accord sectoriel 2021-2022, les partenaires sociaux
```

### pc124-worker-categories-amendment-cao-binding-2022-10-14 p-aa3f24ea4fc3ae1b631f8777 (context by lk-0149e3cd-1bcb-4103-b00b-7ddd83bbf387)

```text
tekende sociale partners de opdracht aan Constructiv een standaard signataires chargent Constructiv de l’élaboration d’un formulaire
evaluatieformulier op te maken, te bekrachtigen door de werkgroep standard d’évaluation, à valider par le groupe de travail amiante pour
asbest tegen uiterlijk 31 maart 2022. le 31 mars 2022 au plus tard.
```

### pc124-worker-categories-cao-binding-2015-04-10 p-84506925f001df52996d2eb0 (context by lk-0149e3cd-1bcb-4103-b00b-7ddd83bbf387, lk-97bd6450-8ae7-420f-bd35-e9bff2754e74, lk-ef249b10-115b-424c-9502-a48d47669865)

```text
Art. 14. Les chefs d’équipe. Art. 14. De ploegbazen.
Le chef d’équipe est celui qui est aidé de plusieurs ouvriers et qui Onder ″ploegbaas″ wordt verstaan : de arbeider die geholpen wordt
surveille un travail requérant sa participation manuelle. door verschillende arbeiders en die toezicht houdt op de uit te voeren
werken waarbij hij handenarbeid pleegt te verrichten.
Le chef d’équipe a droit à un salaire horaire dépassant d’au moins De ploegbaas heeft recht op een uurloon dat ten minste 10 pct. hoger
10 p.c. celui correspondant à sa propre qualification professionnelle. ligt dan datgene wat overeenkomt met zijn eigen beroepsbekwaam-
heid.
Dans le cas du chef d’une équipe composée d’ouvriers de qualifica- Wanneer het een ploegbaas betreft die aan het hoofd staat van een
tions professionnelles différentes, le salaire dû à ce chef d’équipe ne ploeg bestaande uit arbeiders met verschillende beroepsbekwaamhe-
peut être inférieur au salaire conventionnel de l’ouvrier de la qualifi- den dan mag het aan deze ploegbaas verschuldigde loon niet lager
cation professionnelle la plus élevée, majoré de 10 p.c. liggen dan het regelingsloon van de arbeider met de hoogste beroeps-
bekwaamheid, verhoogd met 10 pct.
CHAPITRE V. — Durée de validité HOOFDSTUK V. — Geldigheidsduur
```

### pc124-worker-categories-cao-binding-2015-04-10 p-24e406a644ff851ff24c1896 (cited by lk-0149e3cd-1bcb-4103-b00b-7ddd83bbf387, lk-97bd6450-8ae7-420f-bd35-e9bff2754e74, lk-ef249b10-115b-424c-9502-a48d47669865)

```text
Art. 15. La présente convention collective de travail entre en vigueur Art. 15. Deze collectieve arbeidsovereenkomst treedt in werking op
le 1er juillet 2014 et remplace les chapitres III, IV et IX de la convention 1 juli 2014 en vervangt de hoofdstukken III, IV en IX van de collectieve
collective de travail du 13 octobre 2011 relative aux conditions de travail arbeidsovereenkomst van 13 oktober 2011 betreffende de arbeidsvoor-
(numéro d’enregistrement : 106851/CO/124). waarden (registratienummer : 106851/CO/124).
Elle est conclue pour une durée indéterminée, étant entendu qu’elle Zij wordt gesloten voor een onbepaalde tijd met dien verstande dat
peut, en tout temps, être mise en concordance avec les dispositions ze te allen tijde kan worden aangepast aan bepalingen van andere in het
d’autres conventions collectives de travail conclues au sein de la Paritair Comité voor het bouwbedrijf gesloten collectieve arbeidsover-
Commission paritaire de la construction. eenkomsten.
Elle peut être dénoncée par une des parties, moyennant un préavis de Zij kan door één der partijen worden opgezegd met in achtneming
six mois. La dénonciation est signifiée par lettre recommandée, adressée van een opzeggingstermijn van zes maanden. De opzegging wordt
au président de la Commission paritaire de la construction. betekend bij aangetekend schrijven, gericht aan de voorzitter van het
van het Paritair Comité voor het bouwbedrijf.
Vu pour être annexé à l’arrêté royal du 10 avril 2015. Gezien om te worden gevoegd bij het koninklijk besluit van
10 april 2015.
Le Ministre de l’Emploi, De Minister van Werk,
K. PEETERS K. PEETERS
```

### pc124-worker-categories-amendment-cao-binding-2022-10-14 p-7ed1494b280638212ee21ad5 (cited by lk-0149e3cd-1bcb-4103-b00b-7ddd83bbf387)

```text
Art. 4. Hoofdstuk II van de voormelde collectieve arbeidsovereen- Art. 4. Le chapitre II de la convention collective de travail du
komst van 12 juni 2014 wordt aangevuld met een artikel 11bis luidende 12 juin 2014 précitée est complété avec un article 11bis rédigé comme
als volgt : suit :
″Art. 11bis. De bepalingen over de indeling in categorieën wat betreft ″Art. 11bis. Les dispositions concernant la répartition en catégories en
de arbeiders tewerkgesteld aan de afbraak en/of verwijdering van ce qui concerne les ouvriers occupés à la démolition et/ou retrait
asbest of van asbesthoudende materialen, zijn eveneens van toepassing d’amiante ou de matériaux contenant de l’amiante, sont également
op de arbeiders actief in de verwerking en het afvoeren van zwak d’application aux ouvriers actifs dans le traitement et le retrait des
gebonden asbestafval.″. déchets d’amiante faiblement lié.″.
HOOFDSTUK III. — Geldigheidsduur CHAPITRE III. — Durée de validité
```

### pc124-worker-categories-amendment-cao-binding-2022-10-14 p-4f2e07555a145042635f2497 (cited by lk-0149e3cd-1bcb-4103-b00b-7ddd83bbf387)

```text
Art. 5. Deze collectieve arbeidsovereenkomst treedt in werking op Art. 5. Cette convention collective de travail entre en vigueur le 1er
1 december 2021. décembre 2021.
Zij heeft dezelfde geldigheidsduur en opzegmodaliteiten als de Sa durée de validité et ses modalités de dénonciation sont identiques
voormelde collectieve arbeidsovereenkomst van 12 juni 2014 betref- à celles de la convention collective de travail précitée du 12 juin 2014
fende de arbeiderscategorieën die zij wijzigt. relative aux catégories d’ouvriers qu’elle modifie.
```

### pc124-worker-categories-amendment-cao-binding-2022-10-14 p-edac956af605e33e22b2572b (context by lk-0149e3cd-1bcb-4103-b00b-7ddd83bbf387)

```text
Art. 6. De arbeiders bedoeld in artikel 3 van deze collectieve Art. 6. Les ouvriers visés à l’article 3 de la présente convention
arbeidsovereenkomst die in dienst zijn op de datum van inwerkingtre- collective de travail qui sont en service à la date de l’entrée en vigueur
ding van deze collectieve arbeidsovereenkomst, en die het bedoelde de cette convention collective de travail, et qui n’ont pas encore obtenu
persoonscertificaat nog niet behaald hebben, dienen vóór 1 april 2023 le certificat de personne visé, doivent être inscrits avant le 1er avril 2023
ingeschreven te worden in een opleiding om dit persoonscertificaat te dans une formation afin d’obtenir ce certificat de personne, sinon ils
halen, zo niet gaan zij op dat ogenblik automatisch over naar passent automatiquement à ce moment à la catégorie II A.
categorie II A.
Gezien om te worden gevoegd bij het koninklijk besluit van Vu pour être annexé à l’arrêté royal du 14 octobre 2022.
14 oktober 2022.
De Minister van Werk, Le Ministre du Travail,
P.-Y. DERMAGNE P.-Y. DERMAGNE
*
FEDERALE OVERHEIDSDIENST WERKGELEGENHEID, SERVICE PUBLIC FEDERAL EMPLOI,
ARBEID EN SOCIAAL OVERLEG TRAVAIL ET CONCERTATION SOCIALE
[2022/205865] [2022/205865]
14 OKTOBER 2022. — Koninklijk besluit waarbij algemeen verbin- 14 OCTOBRE 2022. — Arrêté royal rendant obligatoire la convention
dend wordt verklaard de collectieve arbeidsovereenkomst van collective de travail du 26 janvier 2022, conclue au sein de la
26 januari 2022, gesloten in het Paritair Comité voor het bont en Commission paritaire de la fourrure et de la peau en poil, relative
kleinvel, betreffende het stelsel van werkloosheid met bedrijfstoe- au régime de chômage avec complément d’entreprise pour les
slag voor de werknemers met een lange loopbaan (1) travailleurs ayant une carrière longue (1)
```

### pc124-worker-categories-amendment-cao-binding-2022-10-14 p-db02e47b4ea6e71e7522cf8d (cited by lk-0149e3cd-1bcb-4103-b00b-7ddd83bbf387)

```text
98918 BELGISCH STAATSBLAD — 22.12.2022 — MONITEUR BELGE
FEDERALE OVERHEIDSDIENST WERKGELEGENHEID, SERVICE PUBLIC FEDERAL EMPLOI,
ARBEID EN SOCIAAL OVERLEG TRAVAIL ET CONCERTATION SOCIALE
[2022/205886] [2022/205886]
14 OKTOBER 2022. — Koninklijk besluit waarbij algemeen verbin- 14 OCTOBRE 2022. — Arrêté royal rendant obligatoire la convention
dend wordt verklaard de collectieve arbeidsovereenkomst van collective de travail du 20 janvier 2022, conclue au sein de la
20 januari 2022, gesloten in het Paritair Comité voor het bouwbe- Commission paritaire de la construction, modifiant la convention
drijf, tot wijziging van de collectieve arbeidsovereenkomst van collective de travail du 12 juin 2014 relative aux catégories
12 juni 2014 betreffende de arbeiderscategorieën (1) d’ouvriers (1)
FILIP, Koning der Belgen, PHILIPPE, Roi des Belges,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet. A tous, présents et à venir, Salut.
Gelet op de wet van 5 december 1968 betreffende de collectieve Vu la loi du 5 décembre 1968 sur les conventions collectives de travail
arbeidsovereenkomsten en de paritaire comités, inzonderheid op et les commissions paritaires, notamment l’article 28;
```

### pc124-worker-categories-amendment-cao-binding-2022-10-14 p-e179d7d73ca70c0243586f34 (context by lk-0149e3cd-1bcb-4103-b00b-7ddd83bbf387)

```text
artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf; Vu la demande de la Commission paritaire de la construction;
Op de voordracht van de Minister van Werk, Sur la proposition du Ministre du Travail,
Hebben Wij besloten en besluiten Wij : Nous avons arrêté et arrêtons :
```

### pc124-worker-categories-amendment-cao-binding-2022-10-14 p-6ea26f519e1685aa3a5966e0 (context by lk-0149e3cd-1bcb-4103-b00b-7ddd83bbf387)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage Article 1er. Est rendue obligatoire la convention collective de travail
overgenomen collectieve arbeidsovereenkomst van 20 januari 2022, du 20 janvier 2022, reprise en annexe, conclue au sein de la Commission
gesloten in het Paritair Comité voor het bouwbedrijf, tot wijziging van paritaire de la construction, modifiant la convention collective de
de collectieve arbeidsovereenkomst van 12 juni 2014 betreffende de travail du 12 juin 2014 relative aux catégories d’ouvriers.
arbeiderscategorieën.
```

### pc124-worker-categories-amendment-cao-binding-2022-10-14 p-24216094460bde8cffb9b40e (cited by lk-0149e3cd-1bcb-4103-b00b-7ddd83bbf387)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering Art. 2. Le ministre qui a le Travail dans ses attributions est chargé
van dit besluit. de l’exécution du présent arrêté.
Gegeven te Brussel, 14 oktober 2022. Donné à Bruxelles, le 14 octobre 2022.
FILIP PHILIPPE
Van Koningswege : Par le Roi :
De Minister van Werk, Le Ministre du Travail,
P.-Y. DERMAGNE P.-Y. DERMAGNE
Nota Note
(1) Verwijzing naar het Belgisch Staatsblad : (1) Référence au Moniteur belge
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969. Loi du 5 décembre 1968, Moniteur belge du 15 janvier 1969.
Bijlage Annexe
Paritair Comité voor het bouwbedrijf Commission paritaire de la construction
Collectieve arbeidsovereenkomst van 20 januari 2022 Convention collective de travail du 20 janvier 2022
Wijziging van de collectieve arbeidsovereenkomst van 12 juni 2014 Modification de la convention collective de travail du 12 juin 2014
betreffende de arbeiderscategorieën (Overeenkomst geregistreerd op relative aux catégories d’ouvriers (Convention enregistrée le 9 mai 2022
9 mei 2022 onder het nummer 172483/CO/124) sous le numéro 172483/CO/124)
HOOFDSTUK I. — Toepassingsgebied CHAPITRE Ier. — Champ d’application
```

### pc124-worker-categories-amendment-cao-binding-2022-10-14 p-f55e6a8b622e2d2ada6db90b (context by lk-0149e3cd-1bcb-4103-b00b-7ddd83bbf387)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing Article 1er. Cette convention collective de travail s’applique aux
op de werkgevers van de ondernemingen die ressorteren onder het employeurs des entreprises ressortissant à la Commission paritaire de
Paritair Comité voor het bouwbedrijf en op de arbeiders die zij la construction et aux ouvriers qu’ils occupent.
tewerkstellen.
Onder ″arbeiders″ verstaat men : de arbeiders en arbeidsters tewerk- On entend par ″ouvriers″ : les ouvriers et les ouvrières occupés en
gesteld krachtens een arbeidsovereenkomst voor werklieden, bedoeld vertu d’un contrat de travail d’ouvrier, visé à l’article 2 de la loi du
in artikel 2 van de wet van 3 juli 1978 betreffende de arbeidsovereen- 3 juillet 1978 relative aux contrats de travail.
komsten.
```

### collective-agreements-act-1968 p-577d811dd337a771f8867700 (cited by lk-0149e3cd-1bcb-4103-b00b-7ddd83bbf387, lk-97bd6450-8ae7-420f-bd35-e9bff2754e74, lk-accad90c-c18d-4d1d-b9e5-b9cfd1d8ab5a, lk-d1a54e9d-2830-4d28-8511-f8f2046ec70d, lk-ef249b10-115b-424c-9502-a48d47669865)

```text
Art. 31. De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald.
```

### collective-agreements-act-1968 p-0bdd4ed71d11f396d4bbc92d (cited by lk-0149e3cd-1bcb-4103-b00b-7ddd83bbf387, lk-97bd6450-8ae7-420f-bd35-e9bff2754e74, lk-accad90c-c18d-4d1d-b9e5-b9cfd1d8ab5a, lk-d1a54e9d-2830-4d28-8511-f8f2046ec70d, lk-ef249b10-115b-424c-9502-a48d47669865)

```text
Art. 32. Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt. Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken.
```

### collective-agreements-act-1968 p-6f9801d9ef90a1d85a94b6e4 (context by lk-0149e3cd-1bcb-4103-b00b-7ddd83bbf387, lk-97bd6450-8ae7-420f-bd35-e9bff2754e74, lk-accad90c-c18d-4d1d-b9e5-b9cfd1d8ab5a, lk-d1a54e9d-2830-4d28-8511-f8f2046ec70d, lk-ef249b10-115b-424c-9502-a48d47669865)

```text
Art. 33. Het koninklijk besluit tot algemeen verbindend verklaring van een overeenkomst voor bepaalde tijd houdt op uitwerking te hebben bij het verstrijken van die tijd.
Wanneer een overeenkomst voor onbepaalde tijd of voor bepaalde tijd met verlengingsbeding regelmatig wordt opgezegd, heft de Koning het besluit tot algemeen verbindend verklaring op met ingang van de datum waarop de overeenkomst een einde neemt.
```

### pc124-worker-categories-cao-binding-2015-04-10 p-f0d4151a0fc2f7ae704f606d (context by lk-0149e3cd-1bcb-4103-b00b-7ddd83bbf387)

```text
Art. 8. Catégorie III. Art. 8. Categorie III.
Appartiennent à la catégorie III, les ouvriers qui possèdent la Tot de categorie III behoren de arbeiders die hun vak grondig
connaissance approfondie d’un métier qui ne s’acquiert qu’à la faveur kennen, welke kennis slechts verworven wordt dankzij een ernstige
d’un apprentissage sérieux, soit à l’atelier ou sur un chantier, soit dans leertijd in de werkplaats, op de bouwplaats of in een vakschool, en dit
une école professionnelle et exercent celui-ci depuis trois ans au moins vak sedert ten minste drie jaar met een normale vaardigheid en een
avec une habileté et un rendement normal. normaal rendement uitoefenen.
Cette période de trois ans peut être réduite, selon l’appréciation de Dit driejarig tijdvak kan naar het oordeel van de werkgever worden
l’employeur : verminderd :
- pour les ouvriers porteurs d’un diplôme de fin d’études d’une école - voor de arbeiders die in het bezit zijn van een einddiploma,
professionnelle; uitgereikt door een vakschool;
- pour les ouvriers affectés à la démolition et au retrait de l’asbeste ou - voor de afbrekers en verwijderaars van asbest of van asbest-
de matériaux contenant de l’asbeste. houdende materialen.
Sont notamment exercés par des ouvriers de la catégorie III, Voor zover aan bovenvermelde eisen is voldaan, worden onder meer
pour autant que soient remplies les conditions formulées ci-dessus, volgende taken en beroepen door arbeiders van de categorie III
les fonctions et métiers suivants : uitgeoefend :
- Travaux généraux de construction : asphalteurs; bétonneurs- - Algemene bouwwerken : asfaltwerkers; asfalthakkers en asfalt-
spécialistes; boiseurs de galeries; boute-feux; carreleurs; charpentiers; profielmeters van koolwaterstofbeton; bestuurders van mixer-wagen;
charpentierscoffreurs; conducteurs de camion-mixer; conducteurs de bestuurders van een voertuig met grindzuiger; betonpolijstersspecialis-
véhicule avec aspirateur de grenailles; couvreurs en ardoises ou en ten; betonwerkerspecialisten; bevloerders; bouwslopers-specialisten;
tuiles; cimentiers; débiteurs-appareilleurs de pierres opérant de manière bestuurders van stamp- en trilmachines voor wegenwerken; bouw-
```

### pc124-worker-categories-cao-binding-2015-04-10 p-58984f4370748d1aac169c9d (context by lk-0149e3cd-1bcb-4103-b00b-7ddd83bbf387)

```text
Art. 3. Une convention complémentaire régit certaines des condi- Art. 3. Een aanvullende overeenkomst regelt bepaalde arbeidsvoor-
tions de travail des ouvriers occupés à bord du matériel de dragage, waarden van de aan boord van het baggermaterieel tewerkgestelde
ainsi que des ouvriers occupés à la déverse après confection des digues, arbeiders, alsmede van de arbeiders die na het aanleggen van de dijken
à l’exclusion de ceux occupés à la préparation de la déverse et au op het stort zijn tewerkgesteld, met uitzondering van diegenen die
surhaussement des digues. tewerkgesteld zijn aan de voorbereiding van het stort en aan het
ophogen van de dijken.
Une autre convention complémentaire régit certaines des conditions Een andere aanvullende overeenkomst regelt bepaalde arbeidsvoor-
de travail des ouvriers occupés dans les centrales à béton qui waarden van de arbeiders tewerkgesteld in de betoncentrales die
produisent et fournissent du béton préparé à des tiers. stortklaar beton produceren en leveren aan derden.
Les cas non visés par ces conventions complémentaires tombent sous Voor de bij deze aanvullende overeenkomsten niet beoogde gevallen,
l’application de la présente convention collective de travail. geldt de huidige collectieve arbeidsovereenkomst.
CHAPITRE II. — Catégories d’ouvriers : définitions HOOFDSTUK II. — Categorieën van arbeiders : definities
```

### pc124-worker-categories-cao-binding-2015-04-10 p-3dfae0d117c38193d269bd3f (cited by lk-0149e3cd-1bcb-4103-b00b-7ddd83bbf387)

```text
Art. 4. Catégorie I. Art. 4. Categorie I.
Appartiennent à la catégorie I : Tot de categorie I behoren :
- les ouvriers qui sont chargés de l’exécution de travaux très simples, - de arbeiders die instaan voor de uitvoering van zeer eenvoudige
tels que le déblai du chantier, le nettoyage des bâtiments et des werken, zoals de opruiming van de bouwplaats, het reinigen van de
baraques, ainsi que de l’exécution de travaux ne nécessitant aucune gebouwen en van de keet, alsmede de uitvoering van werken waarvoor
spécialisation, tels que la manutention du matériel et des matériaux; geen enkele specialisatie vereist is, zoals voor het verplaatsen van
materieel en materialen;
- les ouvriers qui entament leur carrière professionnelle et qui ne - de arbeiders die hun beroepsloopbaan beginnen en die geen
disposent pas d’un diplôme construction après avoir suivi l’enseigne- bouwdiploma na voltijds onderwijs hebben behaald, alsook diegenen
ment à temps plein, ainsi que ceux qui ont suivi avec fruit une die een opleiding gevolgd hebben met vrucht in het kader van het
formation dans le cadre de l’apprentissage industriel et l’apprentissage industrieel leerlingenwezen en de alternerende bouwopleiding. Voor
construction. Après 9 mois tout au plus, l’employeur évalue le degré de deze arbeiders evalueert de werkgever uiterlijk na 9 maanden de graad
compétence professionnelle qu’ont atteint ces ouvriers et augmente leur van beroepsbekwaamheid en verhoogt, in geval van gunstige evaluatie,
salaire dans le cas d’une évaluation positive, jusqu’au moins celui de la het loon tot minimaal dat van categorie I A.
catégorie I A.
```

### pc124-worker-categories-amendment-cao-binding-2020-06-22 p-b80b0175dcfeb138466ecbfc (context by lk-0149e3cd-1bcb-4103-b00b-7ddd83bbf387)

```text
Art. 2. Deze collectieve arbeidsovereenkomst heeft tot doel de Art. 2. Cette convention collective de travail a pour but de modifier
collectieve arbeidsovereenkomst van 12 juni 2014 betreffende de la convention collective de travail du 12 juin 2014 relative aux
arbeiderscategorieën (registratienummer : 123570/CO/124) te wijzi- catégories d’ouvriers (numéro d’enregistrement : 123570/CO/124). Elle
gen. Zij vult de wijzigende bepaling aan, ingevoegd bij de collectieve complète la disposition modificative, insérée par la convention collec-
arbeidsovereenkomst van 30 september 2019 (registratienum- tive de travail du 30 septembre 2019 (numéro d’enregistre-
mer : 155214/CO/124), met de regeling van individuele beroepsoplei- ment : 155214/CO/124), par le régime de formation professionnelle
ding van toepassing voor de Duitstalige Gemeenschap. individuelle applicable pour la Communauté germanophone.
HOOFDSTUK II. — Wijzigende bepaling CHAPITRE II. — Disposition modificative
```

### pc124-worker-categories-amendment-cao-binding-2020-06-22 p-7f56deffafe90406ae35edb6 (cited by lk-0149e3cd-1bcb-4103-b00b-7ddd83bbf387)

```text
Art. 3. In artikel 5 (categorie IA) van de voormelde collectieve Art. 3. Dans l’article 5 (catégorie IA) de la convention collective de
arbeidsovereenkomst van 12 juni 2014, zoals aangevuld door de travail précitée du 12 juin 2014, complétée par la convention collective
voormelde collectieve arbeidsovereenkomst van 30 september 2019, de travail précitée du 30 septembre 2019, le dernier tiret est remplacé
wordt het laatste streepje vervangen door de volgende bepaling : par la disposition suivante :
″- de arbeiders die aangeworven worden na het voltooien van een ″- les ouvriers engagés après avoir terminé un ″individuele beroep-
″individuele beroepsopleiding″ (IBO via VDAB), een ″formation pro- sopleiding″ (IBO via VDAB), une ″formation professionnelle indivi-
fessionnelle individuelle en entreprise″ (FPIe via Bruxelles Formation), duelle en entreprise″ (FPIe via Bruxelles Formation), un ″Plan Formation-
een ″Plan Formation-Insertion″ (PFI via FOREM) en een ″Individuelle Insertion″ (PFI via le FOREM) et un ″Individuelle Berufsausbilding im
Berufsausbilding im Unternehmen″ (IBU via ADG). Na 6 maanden Unternehmen″ (IBU via le ADG). Après 6 mois, leur salaire s’élève à au
bedraagt hun loon minimaal dat van categorie II. Binnen een periode moins celui de la catégorie II. Dans une période de maximum 24 mois
van maximum 24 maanden vanaf de aanwerving, gaan zij over naar à compter de l’embauche, ils passent à la catégorie IIA (même
categorie IIA (zelfde werkgever). Naar het oordeel van de werkgever employeur). Cette période de 24 mois peut être réduite à l’appréciation
kan de periode van 24 maanden verminderd worden.″. de l’employeur.″.
HOOFDSTUK III. — Geldigheidsduur CHAPITRE III. — Durée de validité
```

### pc124-worker-categories-amendment-cao-binding-2020-06-22 p-f966896ab3450af27f52254d (context by lk-0149e3cd-1bcb-4103-b00b-7ddd83bbf387)

```text
Art. 4. Deze collectieve arbeidsovereenkomst treedt in werking op Art. 4. Cette convention collective de travail entre en vigueur le
1 september 2019. 1er septembre 2019.
Zij heeft dezelfde geldigheidsduur en opzegmodaliteiten als de Sa durée de validité et ses modalités de dénonciation sont identiques
voormelde collectieve arbeidsovereenkomst van 12 juni 2014 betref- à celles de la convention collective de travail précitée du 12 juin 2014
fende de arbeiderscategorieën die zij wijzigt. relative aux catégories d’ouvriers qu’elle modifie.
Gezien om te worden gevoegd bij het koninklijk besluit van Vu pour être annexé à l’arrêté royal du 22 juin 2020.
22 juni 2020.
De Minister van Werk, La Ministre de l’Emploi,
N. MUYLLE N. MUYLLE
*
FEDERALE OVERHEIDSDIENST WERKGELEGENHEID, SERVICE PUBLIC FEDERAL EMPLOI,
ARBEID EN SOCIAAL OVERLEG TRAVAIL ET CONCERTATION SOCIALE
[2020/202322] [2020/202322]
22 JUNI 2020. — Koninklijk besluit waarbij algemeen verbindend 22 JUIN 2020. — Arrêté royal rendant obligatoire la convention
wordt verklaard de collectieve arbeidsovereenkomst van 12 decem- collective de travail du 12 décembre 2019, conclue au sein de la
ber 2019, gesloten in het Paritair Comité voor de zeevisserij, Commission paritaire de la pêche maritime, relative à la concréti-
betreffende de invulling van de loonnorm 2019-2020 voor de sation de la norme salariale 2019-2020 pour les marins pêcheurs (1)
zeevissers (1)
FILIP, Koning der Belgen, PHILIPPE, Roi des Belges,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet. A tous, présents et à venir, Salut.
```

### pc124-worker-categories-cao-binding-2015-04-10 p-3026227a0bdd2e02567efd58 (context by lk-0149e3cd-1bcb-4103-b00b-7ddd83bbf387, lk-97bd6450-8ae7-420f-bd35-e9bff2754e74, lk-ef249b10-115b-424c-9502-a48d47669865)

```text
deze loonbijslag.
```

### pc124-worker-categories-cao-binding-2015-04-10 p-940480ddfdeba0f123422c75 (cited by lk-0149e3cd-1bcb-4103-b00b-7ddd83bbf387, lk-97bd6450-8ae7-420f-bd35-e9bff2754e74, lk-ef249b10-115b-424c-9502-a48d47669865)

```text
Art. 11. Degré de qualification professionnelle pour les ouvriers Art. 11. Graad van beroepsbekwaamheid van de arbeiders die
exerçant certaines tâches ou fonctions inhérentes au travail du béton zekere taken of functies eigen aan het werk van stortklaar beton
préparé uitvoeren
Les tâches et fonctions des ouvriers qui s’occupent de la fabrication De taken en functies van de arbeiders die zich bezig houden met de
et/ou du transport du béton préparé ainsi que de l’entretien sont bereiding of het vervoer van stortklaar beton en met het onderhoud
rémunérées au niveau de la qualification figurant en regard de chacune worden beloond aan het niveau dat tegenover hun kwalificatie staat :
d’elles :
a) ouvriers occupés à la fabrication et/ou au transport du béton a) arbeiders die zich bezighouden met de bereiding en/of vervoer
préparé : van stortklaar beton :
- catégorie I : préposés au nettoyage des cours, locaux, réfectoires, - categorie I : werklui belast met het schoonmaken van binnenplaat-
sanitaires, passerelles et garages; sen, lokalen, eetzalen, sanitair, transportbanden en garages;
- catégorie II : chargeurs, déchargeurs; - categorie II : laders, lossers;
- catégorie III : aide à la production, aide aux pompes, aide - categorie III : hulp bij de productie, hulp bij de pomp, hulplaborant,
laborantin, nouveaux entrants dans le métier de chauffeur camion- nieuwkomers in het beroep van betonmixerchauffeur en pomp-
mixer et de préposé aux pompes; bedienaar;
- catégorie IV : chauffeur camions-mixer et préposé aux pompes, - categorie IV : betonmixerchauffeur en pompbedienaar, na 1 jaar
après 1 an d’expérience dans ce métier, à condition d’avoir obtenu ervaring in dit beroep op voorwaarde dat het attest van betonmixer-
l’attestation de chauffeur camion-mixer et/ou préposé aux pompes. chauffeur en/of pompbedienaar werd behaald. De nieuwkomers die
Les nouveaux entrants qui, au cours de leur première année d’expé- gedurende hun eerste jaar ervaring in deze functie niet werden
rience dans cette fonction, n’ont pas été inscrits à cette formation afin ingeschreven in de opleiding om het bedoelde attest te halen, gaan
```

### pc124-worker-categories-cao-binding-2015-04-10 p-b99871078c21f47b7dc24b1d (cited by lk-0149e3cd-1bcb-4103-b00b-7ddd83bbf387, lk-97bd6450-8ae7-420f-bd35-e9bff2754e74, lk-ef249b10-115b-424c-9502-a48d47669865)

```text
d’obtenir l’attestation visée, passent automatiquement dans la catégo- automatisch over naar categorie IV;
rie IV;
- catégorie IV : chauffeur de bulldozer, grutier, doseur, dispatcher, - categorie IV : chauffeur bulldozer, kraanmachinist, doseerder,
laborantin qualifié avec un certificat reconnu en connaissance de base dispatcher, geschoolde laborant met een erkend certificaat in de
de la technologie du béton; basiskennis in de betontechnologie;
- personnel de maîtrise : voir l’article 13; - leidinggevend personeel: zie artikel 13;
MONITEUR BELGE — 29.04.2015 — BELGISCH STAATSBLAD 23733
b) ouvriers occupés à l’entretien : b) arbeiders voor het onderhoud :
- catégorie III au moins (à déterminer par l’entreprise, selon les - minstens categorie III (te bepalen door de onderneming naar gelang
capacités) : mécanicien débutant, graisseur; de bekwaamheid) : beginnend mecanicien, invetter;
- catégorie IV : mécanicien, mécanicien général; - categorie IV : mecanicien, algemeen mecanicien;
- catégorie IV au moins (à déterminer par l’entreprise, selon les - minstens categorie IV (te bepalen door de onderneming naar gelang
capacités) : mécanicien bivalent, mécanicien électricien, mécanicien de bekwaamheid) : bivalent mecanicien, mecanicien elektricien, meca-
diéséliste; nicien dieselist;
- personnel de maîtrise : voir article 13; - leidinggevend personeel: zie artikel 13;
c) motoristes bateliers : catégorie IV (cf. avenant dragage). c) schippermotoristen : categorie IV (cf. aanvullende overeenkomst
baggerwerken).
CHAPITRE III. — Appréciation du degré de qualification HOOFDSTUK III. — Beoordeling van de beroepsbekwaamheid
```

### pc200-cao-2026-10-08-construction-white-collar-pension p-d14b29893114de825791bf1c (context by lk-25e0b00a-01a3-4001-b60d-e2f51e5399d4, lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89)

```text
Artikel 12 — Duur van de overeenkomst — Article 12 — Durée de la convention —
opzeggings- en opheffingsprocedure procédure de dénonciation et d'abrogation
```

### pc200-cao-2026-10-08-construction-white-collar-pension p-20e05e9cb495fc4d3db1dc71 (cited by lk-25e0b00a-01a3-4001-b60d-e2f51e5399d4, lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89)

```text
§1 Deze collectieve arbeidsovereenkomst treedt § 1 La présente convention collective de travail
in werking op 1 januari 2027 en wordt gesloten entre en vigueur le 1er janvier 2027 et est conclue
voor onbepaalde duur, met dien verstande dat pour une durée indéterminée, étant entendu que
het SAP Bedienden Ondernemingsactiviteit la PCS Employés Activité d'entreprise
Bouw van toepassing is sinds 1 januari 2023 en Construction s'applique depuis le 1er janvier 2023
de globale patronale bijdrage pas met ingang van et la cotisation patronale globale ne sera
1 januari 2030 zal worden opgetrokken van augmentée qu'à compter du 1er janvier 2030, de
2,23% naar 3,264% van het referteloon. 2,23 % à 3,264% du salaire de référence.
Deze collectieve arbeidsovereenkomst vervangt La présente convention collective de travail
de collectieve arbeidsovereenkomst van 13 remplace la convention collective de travail du 13
maart 2025 betreffende het sectoraal aanvullend mars 2025 relative au régime de pension
pensioenstelsel voor de bedienden complémentaire sectoriel pour les Employés
ondernemingsactiviteit bouw (registratienummer Activité d'entreprise Construction (numéro
192922/CO/200) die de collectieve d'enregistrement 192922/CO/200), laquelle a
arbeidsovereenkomst van 8 december 2022 tot remplacé la convention collective de travail du
invoering van een sectoraal aanvullend 8 décembre 2022 instaurant un régime de
pensioenstelsel voor de bedienden pension complémentaire sectoriel pour les
ondernemingsactiviteit bouw (registratienummer Employés Activité d'entreprise Construction
177842/CO/200), zoals gewijzigd door de (numéro d'enregistrement 177842/CO/200) telle
collectieve arbeidsovereenkomst van 14 que modifiée par la convention collective de
```

### pc200-cao-2026-10-08-construction-white-collar-pension p-cba0f2e6063c52bce540eb86 (context by lk-25e0b00a-01a3-4001-b60d-e2f51e5399d4, lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89)

```text
september 2023 (registratienummer travail du 14 septembre 2023 (numéro
182603/CO/200), heeft vervangen. d'enregistrement 182603/CO/200).
```

### pc200-cao-2026-10-08-construction-white-collar-pension p-8f3919dd0a8e22e4fa039d3a (cited by lk-25e0b00a-01a3-4001-b60d-e2f51e5399d4)

```text
met DmfA bezoldigingscode 15, zoals dit du 1er janvier 2026, le code de rémunération
uitdrukkelijk blijkt uit de betrokken kwartaalstaat DmfA 15, tel qu'il ressort explicitement du compte
voor de RSZ/DmfA-aangifte, maal 1,0368. trimestriel correspondant de la déclaration
ONSS/DmfA, multiplié par 1,0368.
```

### pc200-cao-2026-10-08-construction-white-collar-pension p-ab0b838a214a797928c31556 (cited by lk-25e0b00a-01a3-4001-b60d-e2f51e5399d4)

```text
§2 Met ingang van 1 januari 2026 wordt de § 2 À compter du 1er janvier 2026, la cotisation
globale patronale bijdrage voor elke actieve patronale globale pour chaque affilié actif à la
aangeslotene bij het SAP Bedienden PCS Employés Activité d'entreprise Construction
Ondernemingsactiviteit Bouw opgetrokken naar sera portée à 2,23 % du salaire de référence.
2,23 % van het referteloon.
Deze globale patronale bijdrage wordt opgedeeld Cette cotisation patronale globale est répartie
(i) de patronale bijdrage voor de (i) une cotisation patronale en vue du
financiering van de pensioentoezegging financement de l'engagement de
ter dekking van de pensioenbijdrage, de pension pour couvrir la cotisation
bijdrage voor de aanleg van een buffer pension, la cotisation pour la
binnen het Afzonderlijk Vermogen création d'un buffer au sein du
Pensioen Bedienden Patrimoine distinct Pension
Ondernemingsactiviteit Bouw van Employés Activité d'entreprise
Pensio B OFP en de bijzondere RSZ- Construction de Pensio B OFP et la
bijdrage van 8,86%,is gelijk aan 2,105% cotisation spéciale de l'ONSS de
van het referteloon; 8,86 %, qui correspond à 2,105 % du
(ii) de patronale bijdrage voor de salaire de référence.
financiering van de (ii) une cotisation patronale en vue du
solidariteitstoezegging ter dekking van financement de l'engagement de
de solidariteitsbijdrage is gelijk aan solidarité pour couvrir la contribution
```

### pc200-cao-2026-10-08-construction-white-collar-pension p-47bbd3a7c17c287176b6a4df (cited by lk-25e0b00a-01a3-4001-b60d-e2f51e5399d4)

```text
0,085% van het referteloon; de solidarité égale à 0,085 % du
(iii) de bijdrage ter dekking van de salaire de référence ;
beheerskosten, gelijk aan 0,04% van het (iii) la cotisation visant à couvrir les frais
referteloon. de gestion qui équivaut à 0,04 % du
salaire de référence.
De vermenigvuldiging met de factor 1,0368 La multiplication par le facteur 1,0368 sera
krijgt uitvoering door de bovenstaande mise en œuvre en augmentant les
percentages overeenkomstig te verhogen. pourcentages susmentionnés en
conséquence.
```

### pc200-cao-2026-10-08-construction-white-collar-pension p-1f8a014c2760647168a0b9fe (cited by lk-25e0b00a-01a3-4001-b60d-e2f51e5399d4)

```text
§3 Met ingang van 1 januari 2030 wordt de §3 A compter du 1er janvier 2030, la cotisation
globale patronale bijdrage voor elke actieve patronale globale pour chaque Affilié actif à la
aangeslotene bij het SAP Bedienden PCS Employés Activité d'entreprise Construction
Ondernemingsactiviteit Bouw opgetrokken naar est portée à 3,264% du salaire de référence.
3,264% van het referteloon.
Cette cotisation patronale globale est composée
Deze globale patronale bijdrage wordt opgedeeld de :
(i) de patronale bijdrage voor de (i) la contribution patronale destinée
financiering van de pensioentoezegging au financement de l'engagement
ter dekking van de pensioenbijdrage, de de pension, couvrant la cotisation
bijdrage voor de aanleg van een buffer de pension, la cotisation pour la
binnen het Afzonderlijk Vermogen constitution d'un buffer au sein du
Pensioen Bedienden Ondernemings­ Patrimoine Distinct Pension
activiteit Bouw van Pensio B OFP en de Employés Activité d'entreprise
bijzondere RSZ-bijdrage van 8,86%, Construction de Pensio B OFP,
gelijk aan 3,099% van het referteloon; ainsi que la cotisation spéciale
(ii) de patronale bijdrage voor de ONSS de 8,86 %, égale à 3,099%
financiering van de du salaire de référence ;
solidariteitstoezegging ter dekking van (ii) la cotisation patronale destinée au
de solidariteitsbijdrage, gelijk aan financement de l'engagement de
```

### pc200-cao-2026-10-08-construction-white-collar-pension p-a24bb84b648cc0942eee5680 (cited by lk-25e0b00a-01a3-4001-b60d-e2f51e5399d4)

```text
0,125% van het referteloon; solidarité, couvrant la cotisation |
(iii) de bijdrage ter dekking van de de solidarité, égale à 0,125% du
beheerskosten, gelijk aan 0,040% van salaire de référence ;
het referteloon. (iii) la cotisation couvrant les frais de
gestion, égale à 0,040% du
De vermenigvuldiging met de factor 1,0368 salaire de référence.
krijgt uitvoering door de bovenstaande
percentages overeenkomstig te verhogen. La multiplication par le facteur de
1,0368 intervient en augmentant
les pourcentages susmentionnés
en conséquence.
```

### pc200-cao-2026-10-08-construction-white-collar-pension p-3647d7327c7525892c4163f3 (context by lk-25e0b00a-01a3-4001-b60d-e2f51e5399d4)

```text
Artikel 11 — Financiering, bijdragen en Article 11 — Financement, contributions et
inningsmodaliteiten modalités de perception
```

### pc200-cao-2026-10-08-construction-white-collar-pension p-063297d32076a83f64240b35 (cited by lk-25e0b00a-01a3-4001-b60d-e2f51e5399d4)

```text
§1 Met ingang van 1 januari 2023 tot 1 januari § 1 Du 1er janvier 2023 au 1er janvier 2026, la
2026 gebeurde de financiering van het SAP PCS Employés Activité d'entreprise Construction
Bedienden Ondernemingsactiviteit Bouw via een était financée au moyen d'une cotisation
globale patronale bijdrage die voor elke actieve patronale globale égale, pour chaque affilié actif
aangeslotene bij het SAP Bedienden à la PCS Employés Activité d'entreprise
Ondernemingsactiviteit Bouw gelijk is aan 1,28 % Construction, à 1,28 % du salaire de référence
van het referteloon (ter dekking van de (visant à couvrir la cotisation pension, la
pensioenbijdrage, de bijdrage voor de aanleg van cotisation pour la création d'un buffer au sein du
een buffer binnen het Afzonderlijk Vermogen Patrimoine distinct Pension Employés Activité
Pensioen Bedienden Ondernemingsactiviteit d'entreprise Construction de Pensio B OFP pour
Bouw van Pensio B OFP om toekomstige éviter les déficits de financement futurs, et la
financieringstekorten te vermijden en de cotisation spéciale de l'ONSS de 8,86 %), auquel
bijzondere RSZ-bijdrage van 8,86%), s'ajoute 0,02 % du salaire de référence afin de
vermeerderd met 0,02% van het referteloon ter couvrir les frais de gestion.
dekking van de beheerskosten.
Het referteloon is gelijk aan het aan de sociale Le salaire de référence correspond au salaire
zekerheidsbijdragen onderworpen brutoloon brut soumis aux cotisations de sécurité sociale
aangegeven met DmfA bezoldigingscodes 1, 3 déclaré sous les codes de rémunération DmfA 1,
en 4, alsook vanaf 1 januari 2024 met DmfA 3 et 4, ainsi que, à compter du 1er janvier 2024,
bezoldigingscode 14, en vanaf 1 januari 2026 du code de rémunération DmfA 14, et à compter
```

### pc200-cao-2026-10-08-construction-white-collar-pension p-edca98aa201a71aacd95fb29 (context by lk-25e0b00a-01a3-4001-b60d-e2f51e5399d4)

```text
§4 De globale patronale bijdrage zal door de
Rijksdienst voor Sociale Zekerheid (RSZ),
overeenkomstig artikel 7 van de wet van 7januari § 4 La cotisation patronale globale sera perçue
1958 betreffende de Fondsen voor par l'Office national de la sécurité sociale (ONSS)
bestaanszekerheid, worden geïnd bij alle conformément à l'article 7 de la loi du
Werkgevers die onder het toepassingsgebied 7 janvier 1958 concernant les Fonds de Sécurité
vallen van het SAP Bedienden d'Existence, auprès de tous les Employeurs
Ondernemingsactiviteit Bouw. Hiertoe wordt door couverts par le champ d'application de la PCS
de Inrichter een beheersovereenkomst gesloten Employés Activité d'entreprise Construction. Une
met de Rijksdienst voor Sociale Zekerheid. convention de gestion est conclue entre
l'Organisateur et l'Office national de la sécurité
Voor de inning van de voormelde patronale sociale à cette fin.
bijdrage wordt gebruik gemaakt van de
gedifferentieerde RSZ-inningstechniek waarbij Pour la perception de la contribution patronale
de bijdrage voor het SAP Bedienden susmentionnée, la technique de perception
Ondernemingsactiviteit Bouw wordt différenciée de l'ONSS est appliquée, qui
afgescheiden van de andere trimestriële distingue la contribution pour la PCS Employés
bijdragen bestemd voor het fonds voor Activité d'entreprise Construction des autres
bestaanszekerheid Sociaal Fonds PC 200. contributions trimestrielles destinées au fonds de
sécurité d'existence Fonds social CP 200.
```

### pc200-cao-2026-10-08-construction-white-collar-pension p-294b97c21be2e9dfba9738c7 (context by lk-25e0b00a-01a3-4001-b60d-e2f51e5399d4)

```text
Artikel 2 — Toepassingsgebied Article 2 — Champ d'application
```

### pc200-cao-2026-10-08-construction-white-collar-pension p-56c6a4dc6f2e490119210b0b (cited by lk-25e0b00a-01a3-4001-b60d-e2f51e5399d4)

```text
§1 Deze collectieve arbeidsovereenkomst is van § 1 La présente convention collective de travail
toepassing op de Werkgevers die vallen onder de s'applique aux Employeurs relevant de la
bevoegdheid van PC 200 en de PC 200 compétence de la CP 200 et aux Employés
Bedienden die deze Werkgevers tewerkstellen, CP 200 occupés par ces Employeurs, à condition
op voorwaarde dat: que :
— de betrokken Werkgever voor alle — l'Employeur concerné, pour l'ensemble
arbeiders of een deel van de arbeiders ou une partie des ouvriers qu'il occupe,
die hij tewerkstelt valt onder de relève de la compétence de la CP 124 ;
bevoegdheid van PC 124; — les Employés CP 200 soient entièrement
— de PC 200 Bedienden volledig of deels ou partiellement occupés au sein de
tewerkgesteld zijn in de l'Activité d'entreprise Construction ; et
Ondernemingsactiviteit Bouw; en — les Employés CP 200 soient occupés par
— de PC 200 Bedienden door de betrokken l'Employeur concerné au sein d'une
Werkgever tewerkgesteld worden in een Unité technique d'exploitation dans
Technische Bedrijfseenheid waarin deze laquelle cet Employeur occupe
Werkgever ook arbeiders tewerkstelt également des ouvriers relevant de la
waarvoor hij valt onder de bevoegdheid compétence de la CP 124.
van PC 124.
```

### pc200-cao-2026-10-08-construction-white-collar-pension p-cec5043b1dace2500185e9de (context by lk-25e0b00a-01a3-4001-b60d-e2f51e5399d4)

```text
§2 De vaststelling of, en welk deel van, de PC § 2 La constatation que les Employés CP 200
200 Bedienden moeten beschouwd worden als doivent être considérés comme des Employés
Bedienden Ondernemingsactiviteit Bouw gebeurt Activité d'entreprise Construction ainsi que la
op basis van de regels bepaald in artikel 2 § 3 en détermination de la proportion d'entre eux
```

### pc200-cao-2026-10-08-construction-white-collar-pension p-77d789586b49dca879abe93e (context by lk-25e0b00a-01a3-4001-b60d-e2f51e5399d4)

```text
Artikel 10 — Uitsluiting uit het Article 10 — Exclusion du champ d'application
toepassingsgebied van het SAP Bedienden de la PCS Employés Activité d'entreprise
Ondernemingsactiviteit Bouw ('buiten Construction (« hors champ d'application ») -
toepassing') — geen mogelijkheid tot opting- pas de possibilité d'opting-out
out
```

### pc200-cao-2026-10-08-construction-white-collar-pension p-212644ae86c257db1a758f26 (cited by lk-25e0b00a-01a3-4001-b60d-e2f51e5399d4)

```text
§1 De Werkgevers, die voor al hun Bedienden § 1 Les Employeurs qui, au 1er janvier 2023 au
Ondernemingsactiviteit Bouw uiterlijk op 1 januari plus tard, prévoient déjà pour leurs Employés
2023 in de betrokken Technische Bedrijfseenheid Activité d'entreprise Construction de l'Unité
reeds voorzien in een of meerdere aanvullende technique d'exploitation concernée un ou
pensioenstelsels op ondernemingsniveau die plusieurs régimes de pension complémentaire au
minstens gelijkwaardig zijn aan het SAP niveau de l'entreprise au moins équivalent à la
Bedienden Ondernemingsactiviteit Bouw, PCS Employés Activité d'entreprise
worden uitgesloten uit het toepassingsgebied van Construction, sont exclus du champ d'application
het SAP Bedienden Ondernemingsactiviteit de la PCS Employés Activité d'entreprise
Bouw, overeenkomstig de regels zoals Construction conformément aux règles énoncées
vastgelegd in Bijlage 2 bij deze collectieve à l'Annexe 2 de la présente convention collective
arbeidsovereenkomst. de travail.
Daarnaast kunnen Werkgevers, die op of na 1 En outre, les Employeurs, qui sont établis le
januari 2023 worden opgericht of pas vanaf of na 1er janvier 2023 ou après cette date, ou qui,
1 januari 2023 ten gevolge van gewijzigde seulement à partir du 1er janvier 2023 ou après
omstandigheden (zoals o.m. een fusie, een cette date, en raison d'un changement de
splitsing, een overname of een andere transactie, circonstances (par ex. une fusion, une scission,
een wijziging van paritair comité, een wijziging une acquisition ou autre opération, un
van activiteiten, ...) hetzij (i) voor het eerst changement de commission paritaire, un
ressorteren onder PC 200 voor hun Bedienden changement d'activité, etc.), soit (i) relèvent pour
```

### pc200-cao-2026-10-08-construction-white-collar-pension p-d39e9c653779cc2fff0a7bfd (cited by lk-25e0b00a-01a3-4001-b60d-e2f51e5399d4)

```text
Ondernemingsactiviteit Bouw, hetzij (ii) voor het la première fois de la CP 200 pour leurs
eerst Bedienden Ondernemingsactiviteit Bouw Employés Activité d'entreprise Construction, soit
tewerkstellen, hetzij (iii) voor het eerst (ii) occupent pour la première fois des Employés
ressorteren onder PC 124 voor een deel van hun Activité d'entreprise Construction, ou (iii) relèvent
arbeiders, ook worden uitgesloten uit het pour la première fois de la CP 124 pour une partie
toepassingsgebied van het SAP Bedienden de leurs ouvriers, peuvent également être exclus
Ondernemingsactiviteit Bouw, op voorwaarde dat du champ d'application de la PCS Employés
zij aantonen dat zij op dat moment voor al hun Activité d'entreprise Construction, à condition
Bedienden Ondernemingsactiviteit Bouw in de qu'ils prouvent qu'ils prévoient, à ce moment-là,
betrokken Technische Bedrijfseenheid voorzien à tous leurs Employés Activité d'entreprise
in een of meerdere aanvullende pensioenstelsels Construction de l'Unité technique d'exploitation
op ondernemingsniveau die minstens concernée un ou plusieurs régimes de pension
gelijkwaardig zijn aan het SAP Bedienden complémentaire au niveau de l'entreprise au
Ondernemingsactiviteit Bouw. moins équivalents à la PCS Employés Activité
d'entreprise Construction.
De voorwaarden en modaliteiten om uitgesloten Les conditions et modalités permettant de sortir
te worden en te blijven uit het toepassingsgebied et de rester en dehors du champ d'application de
van het SAP Bedienden Ondernemingsactiviteit la PCS Employés Activité d'entreprise
Bouw ('buiten toepassing') worden verder Construction (« hors champ d'application ») sont
vastgelegd in Bijlage 2 bij deze collectieve décrites plus en détail à l'Annexe 2 de la présente
```

### pc200-cao-2026-10-08-construction-white-collar-pension p-047a6285a04879ef815737bd (cited by lk-25e0b00a-01a3-4001-b60d-e2f51e5399d4)

```text
arbeidsovereenkomst, die integraal deel uitmaakt convention collective de travail, qui fait partie
van deze collectieve arbeidsovereenkomst. intégrante de la présente convention collective de
travail.
Deze Werkgevers en de Bedienden En conséquence, ces Employeurs et les
Ondernemingsactiviteit Bouw die zij Employés Activité d'entreprise Construction qu'ils
tewerkstellen in de betrokken Technische occupent dans l'Unité technique d'exploitation
Bedrijfseenheid nemen bijgevolg niet deel aan concernée ne participeront pas à la PCS
het SAP Bedienden Ondernemingsactiviteit Employés Activité d'entreprise Construction,
Bouw, in zoverre en voor zolang de dans la mesure où et pour autant que les régimes
ondernemingspensioenstelsels van de betrokken de pension d'entreprise des Employeurs
Werkgevers te allen tijde gelijkwaardig zijn aan concernés soient à tout moment équivalents à la
het SAP Bedienden Ondernemingsactiviteit PCS Employés Activité d'entreprise Construction
Bouw en de betrokken Werkgevers (blijven) et que les Employeurs concernés
voldoen aan de voorwaarden van 'buiten remplissent/continuent à remplir les conditions
toepassing', zoals vastgelegd in Bijlage 2 bij deze relatives au « hors champ d'application », telles
collectieve arbeidsovereenkomst. que définies à l'Annexe 2 de la présente
convention collective de travail.
```

### pc200-cao-2026-10-08-construction-white-collar-pension p-e53c27ad57d4a82fd7794064 (context by lk-25e0b00a-01a3-4001-b60d-e2f51e5399d4)

```text
§2 De Werkgevers die op basis van artikel 10,§1 §2 Les Employeurs qui, sur la base de
worden vrijgesteld van deelname aan het SAP l'article 10, § 1er, sont exemptés de participer à la
Bedienden Ondernemingsactiviteit Bouw, PCS Employés Activité d'entreprise
kunnen nadien op eender welk moment beslissen Construction, peuvent décider à tout moment de
om voor de toekomst voor hun Bedienden rejoindre la PCS Employés Activité d'entreprise
Ondernemingsactiviteit Bouw in de betrokken Construction pour leurs Employés Activité
Technische Bedrijfseenheid toch deel te nemen d'entreprise Construction de l'Unité technique
aan het SAP Bedienden Ondernemingsactiviteit d'exploitation concernée.
Bouw.
Zij dienen in dat geval hun wens tot deelname Dans ce cas, ils doivent informer l'Organisateur
aan het SAP Bedienden Ondernemingsactiviteit de leur souhait de participer à la PCS Employés
Bouw te melden aan de Inrichter, volgens de Activité d'entreprise Construction, selon les
modaliteiten die worden vastgelegd in Bijlage 2 modalités prévues à l'Annexe 2 de la présente
bij deze collectieve arbeidsovereenkomst. De convention collective de travail. La participation à
deelname aan het SAP Bedienden la PCS Employés Activité d'entreprise
Ondernemingsactiviteit Bouw zal ingaan vanaf Construction prendra effet à partir du premier
het eerstvolgend kwartaal na de bevestiging van trimestre suivant la confirmation de la
deelname door de Inrichter aan de betrokken participation par l'Organisateur à l'Employeur
Werkgever. concerné.
```

### pc200-cao-2026-10-08-construction-white-collar-pension p-555d7bad06ba0b993abbab95 (context by lk-25e0b00a-01a3-4001-b60d-e2f51e5399d4)

```text
§1 Elke Werkgever, die overeenkomstig artikel 2 §1 Tout Employeur qui, conformément à
```

### pc200-cao-2026-10-08-construction-white-collar-pension p-b23f22a64757d705221c3f0e (cited by lk-25e0b00a-01a3-4001-b60d-e2f51e5399d4)

```text
§ 1 van deze Bijlage, gebruik wil blijven maken l'article 2, § 1er, de la présente Annexe, souhaite
van de mogelijkheid om vanaf 1 januari 2026 continuer à faire usage de la possibilité de rester
verder buiten het toepassingsgebied van het en dehors du champ d'application de la PCS
SAP Bedienden Ondernemingsactiviteit Employés Activité d'entreprise Construction
Bouw te vallen, moest ten laatste op 15 à compter du 1er janvier 2026 devait envoyer la
september 2025 per aangetekend schrijven de déclaration de l'Employeur et l'attestation
verklaring van de Werkgever en het actuarieel actuarielle - établies selon les modèles joints à la
attest — opgesteld volgens de modellen présente Annexe - par courrier recommandé à
bijgevoegd aan deze Bijlage - opsturen naar de l'Organisateur (Fonds de Sécurité d'Existence
Inrichter (Fonds voor Bestaanszekerheid voor de pour les Pensions complémentaires de la
Aanvullende Pensioenen Bouwbedrijf - fbzp-fsep construction - fbzp-fsep Constructiv, rue Royale
Constructiv, Koningsstraat 132, bus 3, 1000 132, bte 3, 1000 Bruxelles), au plus tard le 15
Brussel). De datum op de poststempel geldt als septembre 2025. La date du cachet de la poste
bewijs van verzending. tient lieu de preuve d'envoi.
Dit verzoek tot uitsluiting was eenmalig en Cette demande d'exclusion était unique et les
verklaringen en attesten die na 15 september déclarations et les attestations soumises après le
2025 werden ingediend zullen niet meer in 15 septembre 2025 ne seront pas prises en
aanmerking worden genomen. considération.
Aan de hand van de verklaringen en attesten en Sur la base des déclarations et des attestations
eventuele stavingstukken en na eventueel et des éventuelles pièces justificatives, et après
```

### pc200-cao-2026-10-08-construction-white-collar-pension p-b2f3aba0e4c280fbb706c47a (cited by lk-25e0b00a-01a3-4001-b60d-e2f51e5399d4)

```text
onderzoek beslist de Inrichter over het buiten enquête éventuelle, l'Organisateur décide du
toepassingsgebied gedekt door deze « hors champ d'application » couvert par ces
documenten en zal de Inrichter dit officieel aan de documents et confirme officiellement sa décision
betrokken Werkgever bevestigen binnen de 2 auprès de l'Employeur concerné dans les deux
maanden na ontvangst van de verklaring van de mois suivant la réception de la déclaration de
Werkgever en het actuarieel attest. l'Employeur et de l'attestation actuarielle.
De Werkgevers die naar aanleiding van de Les Employeurs qui, à la suite de l'introduction de
invoering van het SAP Bedienden la PCS Employés Activité d'entreprise
Ondernemingsactiviteit Bouw per 1 januari 2023, Construction au 1er janvier 2023 ou par la suite,
of nadien, officieel uitgesloten werden uit het ont été officiellement exclus du champ
toepassingsgebied van het SAP Bedienden d'application de la PCS Employés Activité
Ondernemingsactiviteit Bouw, maar uiterlijk op d'entreprise Construction, mais qui n'ont pas
15 september 2025 geen (geldig) verzoek tot introduit de demande de prolongation de
verdere uitsluiting (met verklaring van de l'exclusion (valable) (accompagnée d'une
Werkgever en actuarieel attest) hebben déclaration de l'employeur et d'une attestation
ingediend bij de Inrichter, zijn vanaf 1 januari actuarielle) auprès de l'Organisateur au 15
2026 niet langer uitgesloten uit het septembre 2025 au plus tard, ne seront plus
toepassingsgebied van het SAP Bedienden exclus du champ d'application de la PCS
Ondernemingsactiviteit Bouw. Employés Activité d'entreprise Construction à
compter du 1er janvier 2026. À compter du
```

### pc200-cao-2026-10-08-construction-white-collar-pension p-db508fe915b8d15a1d889412 (cited by lk-25e0b00a-01a3-4001-b60d-e2f51e5399d4)

```text
De betrokken Werkgevers vallen vanaf 1 januari 1erjanvier 2026, les Employeurs concernés
2026 onder het toepassingsgebied van het SAP tomberont alors sous le champ d'application de la
Bedienden Ondernemingsactiviteit Bouw en hun PCS Employés Activité d'entreprise Construction
Bedienden Ondernemingsactiviteit Bouw zullen et leurs Employés Activité d'entreprise
aangesloten worden aan het SAP Bedienden Construction seront affiliés à la PCS Employés
Ondernemingsactiviteit Bouw vanaf het eerste Activité d'entreprise Construction à partir du
kwartaal van 2026. premier trimestre de 2026. Ces Employeurs
Deze Werkgevers blijven er wel toe gehouden restent tenus de constituer une pension
om tot en met 2025 te zorgen voor verdere complémentaire jusqu'en 2025 inclus pour les
aanvullende pensioenopbouw voor de betrokken Employés Activité d'entreprise Construction
Bedienden Ondernemingsactiviteit Bouw in het concernés par le plan d'entreprise (PE) existant.
bestaande (BT) ondernemingsstelsel.
```

### pc200-cao-2026-10-08-construction-white-collar-pension p-358107861f2df3b01858c6e7 (context by lk-25e0b00a-01a3-4001-b60d-e2f51e5399d4)

```text
§2 Elke Werkgever, die overeenkomstig artikel 2 § 2 Chaque Employeur qui, conformément à
```

### pc200-pension-binding-royal-decree-2025-08-29 p-c65b2a08fd4d86685d7a3de6 (context by lk-25e0b00a-01a3-4001-b60d-e2f51e5399d4, lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89)

```text
Art. 4. Procedure om vrijgesteld te worden van deelname aan het SAP Bedienden Ondernemingsactiviteit Bouw ("buiten toepassing")
```

### pc200-pension-binding-royal-decree-2025-08-29 p-53df2c7a5c3642992b1c948f (cited by lk-25e0b00a-01a3-4001-b60d-e2f51e5399d4, lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89)

```text
§ 1. Elke Werkgever, die overeenkomstig artikel 2, § 1 van deze Bijlage, gebruik wil blijven maken van de mogelijkheid om vanaf 1 januari 2026 verder buiten het toepassingsgebied van het SAP Bedienden Ondernemingsactiviteit Bouw te vallen, moet ten laatste op 15 september 2025 per aangetekend schrijven de verklaring van de Werkgever en het actuarieel attest - opgesteld volgens de modellen bijgevoegd aan deze Bijlage - opsturen naar de Inrichter ("Fonds voor Bestaanszekerheid voor de Aanvullende Pensioenen Bouwbedrijf - fbzp-fsep Constructiv", Koningsstraat 132, bus 3, 1000 Brussel). De datum op de poststempel geldt als bewijs van verzending.
Dit verzoek tot uitsluiting is eenmalig en verklaringen en attesten die na 15 september 2025 werden ingediend zullen niet meer in aanmerking worden genomen.
Aan de hand van de verklaringen en attesten en eventuele stavingstukken en na eventueel onderzoek beslist de Inrichter over het "buiten toepassingsgebied" gedekt door deze documenten en zal de Inrichter dit officieel aan de betrokken Werkgever bevestigen binnen de 2 maanden na ontvangst van de verklaring van de Werkgever en het actuarieel attest.
De Werkgevers die naar aanleiding van de invoering van het SAP Bedienden Ondernemingsactiviteit Bouw per 1 januari 2023, of nadien, officieel uitgesloten werden uit het toepassingsgebied van het SAP Bedienden Ondernemingsactiviteit Bouw, maar uiterlijk op 15 september 2025 geen (geldig) verzoek tot verdere uitsluiting (met verklaring van de Werkgever en actuarieel attest) hebben ingediend bij de Inrichter, zijn vanaf 1 januari 2026 niet langer uitgesloten uit het toepassingsgebied van het SAP Bedienden Ondernemingsactiviteit Bouw. De betrokken Werkgevers vallen vanaf 1 januari 2026 onder het toepassingsgebied van het SAP Bedienden Ondernemingsactiviteit Bouw en hun Bedienden Ondernemingsactiviteit Bouw zullen aangesloten worden aan het SAP Bedienden Ondernemingsactiviteit Bouw vanaf het eerste kwartaal van 2026. Deze Werkgevers blijven er wel toe gehouden om tot en met 2025 te zorgen voor verdere aanvullende pensioenopbouw voor de betrokken Bedienden Ondernemingsactiviteit Bouw in het bestaande (BT) ondernemingsstelsel.
```

### pc200-pension-binding-royal-decree-2025-08-29 p-35a283af671aea619a1675b6 (cited by lk-25e0b00a-01a3-4001-b60d-e2f51e5399d4, lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89)

```text
§ 2. De Werkgever, die nadien overeenkomstig artikel 2, § 2 van deze Bijlage toepassing wil maken van de mogelijkheid om buiten het toepassingsgebied van het SAP Bedienden Ondernemingsactiviteit Bouw te vallen, moet hetzij zo snel mogelijk na de oprichting of de juridische wijziging, hetzij zo snel mogelijk na het moment waarop de Werkgever (i) voor het eerst ressorteert onder PC 200 voor zijn Bedienden Ondernemingsactiviteit Bouw, of (ii) voor het eerst Bedienden Ondernemingsactiviteit Bouw tewerkstelt, of (iii) voor het eerst ressorteert onder PC 124 voor een deel van zijn arbeiders, per aangetekend schrijven de verklaring van de Werkgever en het actuarieel attest - opgesteld volgens de modellen bijgevoegd bij deze Bijlage - opsturen naar de Inrichter ("Fonds voor Bestaanszekerheid voor de Aanvullende Pensioenen Bouwbedrijf - fbzp-fsep Constructiv", Koningsstraat 132, bus 3, 1000 Brussel).
De betrokken Werkgever moet in dit aangetekend schrijven ook toelichten en aantonen dat hij aan de voorwaarden voldoet die zijn opgenomen in artikel 2, § 2 van deze Bijlage (zoals onder meer naargelang van toepassing de details omtrent de oprichting, de betrokken juridische wijziging of gewijzigde omstandigheden,...) en de nodige stavingstukken toevoegen (zoals onder andere een kopie van de publicatie van de oprichting of de juridische wijziging in de bijlagen van het Belgisch Staatsblad).
Teneinde onmiddellijk na de oprichting of de juridische wijziging, hetzij na de eerste tewerkstelling van Bedienden Ondernemingsactiviteit Bouw die vallen onder het toepassingsgebied van CAO SAP Bedienden Ondernemingsactiviteit Bouw, vrijgesteld te kunnen worden van deelname aan het SAP Bedienden Ondernemingsactiviteit Bouw, moet de Inrichter al de bovenvermelde documenten (aangetekend schrijven met de verklaring van de Werkgever, het actuarieel attest en de stavingstukken) hebben ontvangen tegen hetzij uiterlijk 6 maanden na de oprichting of juridische wijziging, hetzij 6 maanden na de datum waarop de Werkgever voor het eerst (i) voor het eerst ressorteert onder PC 200 voor hun Bedienden Ondernemingsactiviteit Bouw, of (ii) voor het eerst Bedienden Ondernemingsactiviteit Bouw tewerkstelt, of (iii) voor het eerst ressorteert onder PC 124 voor een deel van zijn arbeiders. De datum op de poststempel geldt als bewijs van verzending.
Aan de hand van de verklaringen en attesten en eventuele stavingstukken en na eventueel onderzoek beslist de Inrichter over de ingangsdatum van "buiten toepassingsgebied" gedekt door deze documenten en zal de Inrichter dit officieel aan de betrokken Werkgever bevestigen binnen de 2 maanden na de ontvangst van de verklaring van de Werkgever en het actuarieel attest.
Indien de RSZ, overeenkomstig artikel 11, § 3 van de CAO SAP Bedienden Ondernemingsactiviteit Bouw in de tussentijd reeds de patronale bijdragen ter financiering van het CAO SAP Bedienden Ondernemingsactiviteit Bouw zou geïnd hebben bij deze Werkgever (die vervolgens op basis van dit artikel vrijgesteld is van deelname aan het SAP Bedienden Ondernemingsactiviteit Bouw), dan zal de Inrichter de RSZ op de hoogte brengen dat de betrokken Werkgever is vrijgesteld van deelname aan het SAP Bedienden Ondernemingsactiviteit Bouw en zal dit rechtgezet worden via een annulatie in de DmfA op basis van de informatie die door de Inrichter aan de RSZ werd verstrekt.
Dit verzoek van de Werkgever tot uitsluiting is eenmalig en verklaringen en attesten die na de voormelde periode van 6 maanden werden ingediend zullen niet meer in aanmerking worden genomen.
```

### pc200-cao-2026-10-08-construction-white-collar-pension p-e889901ee4ad9db77bd74f92 (cited by lk-25e0b00a-01a3-4001-b60d-e2f51e5399d4)

```text
§ 1 van deze Bijlage, gebruik wil blijven maken l'article 2 § 1 de la présente Annexe, souhaite
van de mogelijkheid om vanaf 1 januari 2030 continuer à faire usage de la possibilité de rester
verder buiten het toepassingsgebied van het en-dehors du champ d'application de la PCS
SAP Bedienden Ondernemingsactiviteit Employés Activité d'entreprise Construction
Bouw te vallen, moet ten laatste op 14 à compter du 1er janvier 2030, doit envoyer, au
september 2029 per aangetekend schrijven de plus tard le 14 septembre 2029, par courrier
verklaring van de Werkgever en het actuarieel recommandé, la déclaration de l'Employeur, ainsi
attest — opgesteld volgens de modellen que l'attestation actuarielle — établies selon les
bijgevoegd aan deze Bijlage - opsturen naar de modèles annexés à la présente Annexe — à
Inrichter (Fonds voor Bestaanszekerheid voor de l'Organisateur (Fonds de sécurité d'existence
Aanvullende Pensioenen Bouwbedrijf - fbzp-fsep pour les pensions complémentaires de la
Constructiv, Koningsstraat 132, bus 3, 1000 construction — fbzp-fsep Constructiv, Rue Royale
Brussel). De datum op de poststempel geldt als 132, boîte 3, 1000 Bruxelles). La date du cachet
bewijs van verzending. de la poste faisant foi de la date d'envoi.
Dit verzoek tot uitsluiting is eenmalig en Cette demande d'exclusion est unique et les
verklaringen en attesten die na 14 september déclarations et attestations introduites après le
2029 worden ingediend zullen niet meer in 14 septembre 2029 ne seront plus prises en
aanmerking worden genomen. considération.
Aan de hand van de verklaringen en attesten en Sur la base des déclarations et attestations, ainsi
eventuele stavingstukken en na eventueel que des éventuelles pièces justificatives et après
```

### pc200-cao-2026-10-08-construction-white-collar-pension p-a669585a5e9f571a842fd73e (cited by lk-25e0b00a-01a3-4001-b60d-e2f51e5399d4)

```text
onderzoek beslist de Inrichter over het buiten un éventuel examen, l'Organisateur statue sur
toepassingsgebied gedekt door deze l'exclusion du champ d'application couverte par
documenten en zal de Inrichter dit officieel aan de ces documents et la confirmera officiellement à
betrokken Werkgever bevestigen binnen de 2 l'Employeur concerné dans les 2 mois suivant la
maanden na ontvangst van de verklaring van de réception de la déclaration de l'Employeur et de
Werkgever en het actuarieel attest. l'attestation actuarielle.
De Werkgevers die naar aanleiding van de Les Employeurs qui, à l'occasion de l'instauration
invoering van het SAP Bedienden de la PCS Employés Activité d'entreprise
Ondernemingsactiviteit Bouw per 1 januari 2023, Construction au 1er janvier 2023 ou
of nadien, officieel uitgesloten werden uit het postérieurement, ont été officiellement exclus du
toepassingsgebied van het SAP Bedienden champ d'application de la PCS Employés Activité
Ondernemingsactiviteit Bouw, maar uiterlijk op d'entreprise Construction mais qui n'ont introduit,
14 september 2029 geen (geldig) verzoek tot au plus tard le 14 septembre 2029, aucune
verdere uitsluiting (met verklaring van de demande (valable) de maintien de l'exclusion
Werkgever en actuarieel attest) hebben (accompagnée de la déclaration de l'Employeur
ingediend bij de Inrichter, zijn vanaf 1 januari et de l'attestation actuarielle) auprès de
2030 niet langer uitgesloten uit het l'Organisateur, ne seront plus exclus du champ
toepassingsgebied van het SAP Bedienden d'application de la PCS Employés Activité
Ondernemingsactiviteit Bouw. De betrokken d'entreprise Construction à compter du 1er janvier
Werkgevers vallen in dat geval vanaf 1 januari 2030. Les Employeurs concernés relèveront,
```

### pc200-cao-2026-10-08-construction-white-collar-pension p-4b8adb3a81eb57f3d1810f29 (context by lk-25e0b00a-01a3-4001-b60d-e2f51e5399d4)

```text
2030 onder het toepassingsgebied van het SAP dans ce cas, du champ d'application de la PCS
Bedienden Ondernemingsactiviteit Bouw en hun Employés Activité d'entreprise Construction à
Bedienden Ondernemingsactiviteit Bouw zullen compter du 1er janvier 2030 et leurs Employés
aangesloten worden aan het SAP Bedienden Activité d'entreprise Construction seront affiliés à
Ondernemingsactiviteit Bouw vanaf het eerste la PCS Employés Activité d'entreprise
kwartaal van 2030. Construction à partir du premier trimestre 2030.
Deze Werkgevers blijven er wel toe gehouden Ces Employeurs restent toutefois tenus
om tot en met 2029 te zorgen voor verdere d'assurer, jusqu'à 2029 inclus, la poursuite de la
aanvullende pensioenopbouw voor de betrokken constitution de pension complémentaire pour les
Bedienden Ondernemingsactiviteit Bouw in het Employés Activité d'entreprise Construction
bestaande (BT) ondernemingsstelsel. concernés dans le régime d'entreprise existant
(HCA).
```

### pc200-cao-2026-10-08-construction-white-collar-pension p-0bef9524b6c170a8af0c5ea1 (cited by lk-25e0b00a-01a3-4001-b60d-e2f51e5399d4)

```text
aangetekend schrijven ook toelichten en concerné doit également expliquer et démontrer
aantonen dat hij aan de voorwaarden voldoet die qu'il remplit les conditions prévues à l'article 2,
zijn opgenomen in artikel 2 §2 van deze Bijlage § 2, de la présente Annexe (telles que, entre
(zoals o.m. naargelang van toepassing de details autres, selon le cas, les détails concernant la
omtrent de oprichting, de betrokken juridische constitution, la modification juridique ou le
wijziging of gewijzigde omstandigheden, ...) en changement de circonstances concernés, etc.) et
de nodige stavingstukken toevoegen (zoals o.a. joindre les pièces justificatives nécessaires
een kopie van de publicatie van de oprichting of (telles que, notamment, une copie de la
de juridische wijziging in de bijlagen van het publication de la constitution ou de la modification
Belgisch Staatsblad). juridique dans les Annexes du Moniteur belge).
Teneinde onmiddellijk na de oprichting of de Afin d'être immédiatement exempté de la
juridische wijziging, hetzij na de eerste participation à la PCS Employés Activité
tewerkstelling van Bedienden d'entreprise Construction soit après la
Ondernemingsactiviteit Bouw die vallen onder constitution ou la modification juridique, soit
het toepassingsgebied van CAO SAP Bedienden après la première occupation d'Employés Activité
Ondernemingsactiviteit Bouw, vrijgesteld te d'entreprise Construction qui relèvent de la PCS
kunnen worden van deelname aan het SAP Employés Activité d'entreprise Construction,
Bedienden Ondernemingsactiviteit Bouw, moet l'Organisateur doit avoir reçu tous les documents
de Inrichter al de bovenvermelde documenten susmentionnés (courrier recommandé avec la
(aangetekend schrijven met de verklaring van de déclaration de l'Employeur, attestation actuarielle
```

### pc200-cao-2026-10-08-construction-white-collar-pension p-62ab2042dfe3d3da7bd415ef (cited by lk-25e0b00a-01a3-4001-b60d-e2f51e5399d4)

```text
Werkgever, het actuarieel attest en de et pièces justificatives) au plus tard six mois
stavingstukken) hebben ontvangen tegen hetzij après la constitution ou la modification juridique,
uiterlijk 6 maanden na de oprichting of juridische ou six mois après la date à laquelle l'Employeur
wijziging, hetzij 6 maanden na de datum waarop relève pour la première fois (i) de la CP 200 pour
de Werkgever (i) voor het eerst ressorteert onder ses Employés Activité d'entreprise Construction,
PC 200 voor hun Bedienden ou (ii) emploie pour la première fois des
Ondernemingsactiviteit Bouw, of (ii) voor het Employés Activité d'entreprise Construction, ou
eerst Bedienden Ondernemingsactiviteit Bouw (iii) relève pour la première fois de la CP 124 pour
tewerkstelt, of (iii) voor het eerst ressorteert une partie de ses ouvriers. La date du cachet de
onder PC 124 voor een deel van zijn arbeiders. la poste tient lieu de preuve d'envoi.
De datum op de poststempel geldt als bewijs van
verzending.
Aan de hand van de verklaringen en attesten en Sur la base des déclarations et des attestations
eventuele stavingstukken en na eventueel et des éventuelles pièces justificatives, et après
onderzoek beslist de Inrichter over de enquête éventuelle, l'Organisateur décide de la
ingangsdatum van buiten toepassingsgebied date d'entrée en vigueur du « hors champ
gedekt door deze documenten en zal de Inrichter d'application » couvert par ces documents et
dit officieel aan de betrokken Werkgever confirme officiellement sa décision auprès de
bevestigen binnen de 2 maanden na de l'Employeur concerné dans les 2 mois suivant la
ontvangst van de verklaring van de Werkgever en réception de la déclaration de l'Employeur et de
```

### pc200-cao-2026-10-08-construction-white-collar-pension p-cf5f51c4ce5d4262bd1f9d27 (cited by lk-25e0b00a-01a3-4001-b60d-e2f51e5399d4)

```text
het actuarieel attest. l'attestation actuarielle.
Indien de RSZ, overeenkomstig artikel 11 §3 van Si, conformément à l'article 11, § 3, de la CCT
de CAO SAP Bedienden Ondernemingsactiviteit PCS Employés Activité d'entreprise
Bouw in de tussentijd reeds de patronale Construction, l'ONSS a déjà perçu les cotisations
bijdragen ter financiering van het CAO SAP patronales de financement de la CCT PCS
Bedienden Ondernemingsactiviteit Bouw zou Employés Activité d'entreprise Construction
geïnd hebben bij deze Werkgever (die auprès de cet employeur (qui est alors exempté
vervolgens op basis van dit artikel vrijgesteld is de participation à la PCS Employés Activité
van deelname aan het SAP Bedienden d'entreprise Construction sur la base de cet
Ondernemingsactiviteit Bouw), dan zal de article), alors l'Organisateur informera l'ONSS
Inrichter de RSZ op de hoogte brengen dat de que l'Employeur concerné est exempté de
betrokken Werkgever is vrijgesteld van participer à la PCS Employés Activité
deelname aan het SAP Bedienden d'entreprise Construction et ce point sera rectifié
Ondernemingsactiviteit Bouw en zal dit par une annulation dans la DmfA sur la base des
rechtgezet worden via een annulatie in de DmfA informations fournies par l'Organisateur à
op basis van de informatie die door de Inrichter l'ONSS.
aan de RSZ werd verstrekt.
Dit verzoek van de Werkgever tot uitsluiting is Cette demande d'exclusion formulée par
eenmalig en verklaringen en attesten die na de l'Employeur est unique et les déclarations et les
voormelde periode van 6 maanden werden attestations soumises ultérieurement à la période
```

### pc200-cao-2026-10-08-construction-white-collar-pension p-a8c4bb1607adeaea6efb0285 (context by lk-25e0b00a-01a3-4001-b60d-e2f51e5399d4)

```text
Artikel 6 — Einde vrijstelling van deelname aan Article 6 — Fin de l'exemption de participation
het SAP Bedienden Ondernemingsactiviteit à la PCS Employés Activité d'entreprise
Bouw Construction
```

### pc200-cao-2026-10-08-construction-white-collar-pension p-a38172373ca3ebed19c52cd7 (cited by lk-25e0b00a-01a3-4001-b60d-e2f51e5399d4)

```text
§1 Wanneer het ondernemingspensioenstelsel § 1 Si le régime de pension d'entreprise n'est plus
niet meer minstens gelijkwaardig is aan het SAP au moins équivalent à la PCS Employés Activité
Bedienden Ondernemingsactiviteit Bouw in de d'entreprise Construction au sens de l'article 3 de
zin zoals bepaald in artikel 3 van deze Bijlage of la présente Annexe ou si l'Employeur ne
de Werkgever nalaat de gevraagde attesten en présente pas les attestations et déclarations
verklaringen over te maken binnen de bepaalde demandées dans le délai imparti, l'Employeur
termijn, valt de betrokken Werkgever vooralsnog concerné relèvera alors du champ d'application
onder het toepassingsgebied van het SAP de la PCS Employés Activité d'entreprise
Bedienden Ondernemingsactiviteit Bouw en Construction et ses Employés Activité
zullen zijn Bedienden Ondernemingsactiviteit d'entreprise Construction seront affiliés à la PCS
Bouw aangesloten worden aan het SAP Employés Activité d'entreprise Construction à
Bedienden Ondernemingsactiviteit Bouw vanaf partir du premier trimestre suivant le trimestre au
het eerste kwartaal volgend op het kwartaal dat cours duquel l'Employeur concerné ne propose
de betrokken Werkgever niet meer beschikt over plus de régime de pension d'entreprise
een gelijkwaardig ondernemingspensioenstelsel équivalent ou n'a pas fourni les attestations et
of heeft nagelaten de nodige attesten en déclarations demandées à l'Organisateur.
verklaringen te bezorgen aan de Inrichter.
```

### pc200-cao-2026-10-08-construction-white-collar-pension p-9337d89e3d93aa061183faf0 (context by lk-25e0b00a-01a3-4001-b60d-e2f51e5399d4)

```text
§2 De Werkgevers, die conform de voorwaarden §2 Les Employeurs qui, conformément aux
en modaliteiten van deze Bijlage buiten het conditions de la présente Annexe, ne relèvent
toepassingsgebied vallen van het SAP pas du champ d'application de la PCS Employés
Bedienden Ondernemingsactiviteit Bouw, Activité d'entreprise Construction, peuvent à tout
kunnen nadien op eender welk moment beslissen moment décider, pour l'avenir, de rejoindre la
om voor hun Bedienden Ondernemingsactiviteit PCS Employés Activité d'entreprise Construction
Bouw voor de toekomst toch deel te nemen aan pour leurs Employés Activité d'entreprise
het SAP Bedienden Ondernemingsactiviteit Construction. Pour ce faire, ils doivent informer
Bouw. Zij dienen hiertoe hun wens tot deelname par écrit l'Organisateur de leur souhait de
aan het SAP Bedienden Ondernemingsactiviteit rejoindre la PCS Employés Activité d'entreprise
Bouw schriftelijk te melden aan de Inrichter. De Construction. L'Organisateur confirmera cette
Inrichter zal deze aanvraag schriftelijk bevestigen demande par écrit à l'Employeur demandeur. La
aan de aanvragende Werkgever. De deelname participation à la PCS Employés Activité
aan het SAP Bedienden Ondernemingsactiviteit d'entreprise Construction prendra effet à partir du
Bouw zal ingaan vanaf het eerstvolgend kwartaal premier trimestre suivant la confirmation de
volgend op de bevestiging van de Inrichter aan l'Organisateur à l'Employeur concerné.
de betrokken Werkgever.
indien op het moment van de overstap naar het Si, au moment de la transition vers la PCS
SAP Bedienden Ondernemingsactiviteit Bouw Employés Activité d'entreprise Construction,
sommige Bedienden Ondernemingsactiviteit certains Employés Activité d'entreprise
```

### pc200-cao-2026-10-08-construction-white-collar-pension p-4a4a916576a43037bec0af48 (context by lk-25e0b00a-01a3-4001-b60d-e2f51e5399d4)

```text
§3 De Werkgever, die na 1 januari 2023 §3 Un Employeur qui souhaite, après le 1er
overeenkomstig en in de gevallen bedoeld in janvier 2023, faire usage de la possibilité de sortir
```

### pc200-cao-2026-10-08-construction-white-collar-pension p-250a0f1c8211629ea5f626e8 (cited by lk-25e0b00a-01a3-4001-b60d-e2f51e5399d4)

```text
artikel 2 §2 van deze Bijlage toepassing wil du champ d'application de la PCS Employés
maken van de mogelijkheid om buiten het Activité d'entreprise Construction, conformément
toepassingsgebied van het SAP Bedienden et dans les cas visés à l'article 2, § 2, de la
Ondernemingsactiviteit Bouw te vallen, moet présente Annexe, doit envoyer la déclaration de
hetzij zo snel mogelijk na de oprichting of de l'Employeur ainsi que l'attestation actuarielle -
juridische wijziging, hetzij zo snel mogelijk na het établies selon les modèles joints à la présente
moment waarop de Werkgever (i) voor het eerst Annexe - par courrier recommandé à
ressorteert onder PC 200 voor zijn Bedienden l'Organisateur (Fonds de Sécurité d'Existence
Ondernemingsactiviteit Bouw, of (ii) voor het pour les Pensions complémentaires de la
eerst Bedienden Ondernemingsactiviteit Bouw construction - fbzp-fsep Constructiv, rue Royale
tewerkstelt, of (iii) voor het eerst ressorteert 132, bte 3, 1000 Bruxelles) dans les plus brefs
onder PC 124 voor een deel van zijn arbeiders, délais après sa constitution ou sa modification
per aangetekend schrijven de verklaring van de juridique, ou dès que possible après le moment
Werkgever en het actuarieel attest - opgesteld où l'Employeur (i) relève pour la première fois de
volgens de modellen bijgevoegd bij deze Bijlage la CP 200 pour ses Employés Activité
- opsturen naar de Inrichter (Fonds voor d'entreprise Construction ou (ii) emploie pour la
Bestaanszekerheid voor de Aanvullende première fois des Employés Activité d'entreprise
Pensioenen Bouwbedrijf - fbzp-fsep Constructiv, Construction, ou (iii) relève pour la première fois
Koningsstraat 132, bus 3, 1000 Brussel). de la CP 124 pour certains de ses ouvriers.
De betrokken Werkgever moet in dit Dans ce courrier recommandé, l'Employeur
```

### pc200-cao-2026-10-08-construction-white-collar-pension p-9c98af5a9ebec5a6a72b540e (cited by lk-25e0b00a-01a3-4001-b60d-e2f51e5399d4)

```text
ingediend zullen niet meer in aanmerking worden de six mois susmentionnée ne seront pas prises
genomen. en considération.
```

### pc200-cao-2026-10-08-construction-white-collar-pension p-f58c76e1917d07297e74801d (context by lk-25e0b00a-01a3-4001-b60d-e2f51e5399d4)

```text
§4 De verklaring van de Werkgever en het § 4 La déclaration de l'Employeur et l'attestation
actuarieel attest zullen slechts geldig zijn indien actuarielle ne sont valables que si elles sont
deze zijn opgesteld volgens de modellen, zoals établies selon les modèles figurant dans la
opgenomen in deze Bijlage 2. Tevens moeten présente Annexe 2. Tous les documents doivent
alle documenten correct en volledig ingevuld, également être correctement et entièrement
gedateerd en ondertekend zijn door de complétés, datés et signés par l'Employeur ou
Werkgever respectievelijk de verantwoordelijke par la personne responsable de la fonction
voor de actuariële functie van de actuarielle de l'organisme de pension ou des
pensioeninstelling(en) die de organismes de pension qui exécute(nt) le(s)
ondernemingspensioenstelsels régime(s) de pension d'entreprise et être soumis
uitvoert/uitvoeren en tijdig worden ingediend. dans les délais.
```

### pc200-cao-2026-10-08-construction-white-collar-pension p-b6dfea6f8e8cf791e4d7071b (context by lk-25e0b00a-01a3-4001-b60d-e2f51e5399d4)

```text
betrekking hebben op de d'entreprise Construction ;
pensioentoezegging van het SAP
Bedienden Ondernemingsactiviteit
Bouw;
— Patrimoine distinct Solidarité
— Afzonderlijk Vermogen Solidariteit
Employés Activité d'entreprise
Bedienden Ondernemingsactiviteit
Construction : le patrimoine distinct au
Bouw: het afzonderlijk vermogen in de
zin van de wet van 27 oktober 2006 sens de la loi du 27 octobre 2006 relative
betreffende het toezicht op de au contrôle des institutions de retraite
instellingen voor professionnelle (« LIRP »), créé au sein
bedrijfspensioenvoorziening ("WIBP"), de Pensio B OFP (institution de retraite
ingericht in Pensio B OFP (instelling voor professionnelle agréée le
bedrijfspensioenvoorziening, vergund op 18 décembre 2007, ayant pour numéro
18 december 2007, met d'identification attribué par la FSMA :
identificatienummer toegekend door de 50.584 et pour numéro d'entreprise :
FSMA: 50.584 en met ondernemings- 0888.025.595, dont le siège social est
nummer: 0888.025.595, met maat­ établi rue Royale 132, bte 3 à
```

### pc200-cao-2026-10-08-construction-white-collar-pension p-eefaf5dffe36716782f5ac8f (cited by lk-25e0b00a-01a3-4001-b60d-e2f51e5399d4)

```text
schappelijke zetel te 1000 Brussel, 1000 Bruxelles), constitué des actifs et
Koningsstraat 132-bus 3), dat bestaat uit des obligations relatifs à l'engagement
de activa en de verplichtingen die de solidarité de la PCS Employés Activité
betrekking hebben op de
d'entreprise Construction ;
solidariteitstoezegging van het SAP
Bedienden Ondernemingsactiviteit
Bouw;
— Employés Activité d'entreprise
— Bedienden Ondernemingsactiviteit
Construction : les employés de la
Bouw: de PC 200 Bedienden, die
CP 200 occupés dans l'Activité
werkzaam zijn in de
d'entreprise Construction (à l'exception
Ondernemingsactiviteit Bouw (met
des étudiants, des apprentis et des
uitsluiting van de studenten, leerlingen
personnes occupés sous contrat flexi-
en personen tewerkgesteld met een flexi-
```

### pc200-cao-2026-10-08-construction-white-collar-pension p-671068625ca0e5aecba7370e (context by lk-25e0b00a-01a3-4001-b60d-e2f51e5399d4)

```text
job) et se trouvant dans une situation
job overeenkomst) en zich in een
comparable à celle des ouvriers occupés
vergelijkbare situatie bevinden als de
dans l'Activité d'entreprise Construction
arbeiders die werkzaam zijn in de
(c'est-à-dire les ouvriers qui relèvent de
Ondernemingsactiviteit Bouw (d.i. de
la CP 124) avec lesquels ils « reflètent »
arbeiders die onder PC 124 ressorteren)
aux fins de la pension complémentaire
met wie zij voor doeleinden van het
au sens de l'article 14 de la LPC, et qui
aanvullend pensioen 'spiegelen' in de zin
sont affectés à cette sous-catégorie
van artikel 14 WAP, en die
spécifique conformément aux règles de
overeenkomstig de regels van deze
la présente convention collective de
collectieve arbeidsovereenkomst worden
```

### pc200-cao-2026-10-08-construction-white-collar-pension p-f32c1a66d0edaadc0a6bc5de (context by lk-25e0b00a-01a3-4001-b60d-e2f51e5399d4)

```text
Artikel 4 - Definities
Voor de toepassing van het Pensioenreglement, Pour l'application du Règlement de pension, les
hebben de begrippen met een hoofdletter de termes avec une majuscule ont la signification qui
betekenis eraan gegeven in dit artikel. leur est donnée dans cet article.
4.1 Aangeslotene: de definitie van 4.1 Affilié : la définition de l'Affilié englobe les
Aangeslotene omvat volgende drie categorieën: trois catégories suivantes :
Actieve Aangeslotene: de Bediende Affilié actif : l'Employé Activité d'entreprise
Ondernemingsactiviteit Bouw die de Construction qui remplit et continue à remplir les
aansluitingsvoorwaarden van artikel 5 van het conditions d'affiliation de l'article 5 du Règlement
Pensioenreglement vervult en blijft vervullen. de pension.
Passieve Aangeslotene: de Actieve Affilié passif : l'Affilié actif qui, lors de sa Sortie, a
Aangeslotene die, bij zijn Uittreding, Verworven obtenu des Réserves acquises et a décidé de
Reserves verkregen heeft en die beslist heeft om laisser ses Réserves acquises dans le Fonds de
zijn Verworven Reserves in het Pensioenfonds te pension.
laten.
Gepensioneerde Aangeslotene: de gewezen Affilié pensionné : l'ancien Affilié actif et l'ancien
Actieve en de gewezen Passieve Aangeslotene Affilié passif qui reçoivent une allocation
die een trimestriële rente-uitkering ontvangen in trimestrielle sous forme de rente en exécution du
uitvoering van het Pensioenreglement. Règlement de pension.
4.2 Aanvullend Pensioenkapitaal: het 4.2 Capital-pension complémentaire
```

### pc200-cao-2026-10-08-construction-white-collar-pension p-5bf217861ff6c319cdc5c581 (cited by lk-25e0b00a-01a3-4001-b60d-e2f51e5399d4)

```text
voordeel bepaald in artikel 8.1 van het l'avantage défini à l'article 8.1 du Règlement de
Pensioenreglement. pension.
4.3 Actuaris: de actuariële functie van het 4.3 Actuaire : la fonction actuarielle du Fonds
Pensioenfonds. de pension.
4.4 Afzonderlijk Vermogen Pensioen 4.4 Patrimoine distinct Pension Employés
Bedienden Ondernemingsactiviteit Bouw: het Activité d'entreprise Construction : le patrimoine
afzonderlijk vermogen in de zin van de wet van distinct au sens de la loi du 27 octobre 2006
27 oktober 2006 betreffende het toezicht op de relative au contrôle des institutions de retraite
instellingen voor bedrijfspensioenvoorziening, professionnelle, composé des actifs et des
dat bestaat uit de activa en de verplichtingen die obligations relatives à l'engagement de pension
betrekking hebben op de pensioentoezegging de la Pension Complémentaire Sectorielle
van het Sectoraal Aanvullend Pensioenstelsel instaurée en faveur des Employés Activité
ingericht ten gunste van de Bedienden d'entreprise Construction.
Ondernemingsactiviteit Bouw.
4.5 Bediende: een werknemer verbonden 4.5 Employé : un travailleur engagé dans le
krachtens een arbeidsovereenkomst voor cadre d'un contrat de travail pour employés, tel
bedienden, zoals bepaald in de toepasselijke que déterminé dans la législation applicable.
wetgeving ter zake. Voor alle duidelijkheid wordt Dans un souci de clarté, il est précisé que les
gepreciseerd dat personen tewerkgesteld als personnes occupées en tant que travailleurs
uitzendkracht, via uitzendarbeid of intérimaires, par le biais du travail intérimaire ou
```

### pc200-cao-2026-10-08-construction-white-collar-pension p-86221c310e2c0b28f74ef348 (cited by lk-25e0b00a-01a3-4001-b60d-e2f51e5399d4)

```text
terbeschikkingstelling, alsook deze de la mise à disposition, ainsi que celles
tewerkgesteld krachtens een overeenkomst voor occupées en vertu d'un contrat de travail
studentenarbeid, leerovereenkomst of étudiant, d'un contrat d'apprentissage ou d'un
leerverbintenis, niet beschouwd worden als engagement d'apprentissage, ne sont pas
Bediende. considérées comme un Employé.
4.6 Bediende Ondernemingsactiviteit Bouw: 4.6 Employés Activité d'entreprise Construction :
de Bedienden, die vallen onder de bevoegdheid les Employés relevant de la compétence de la
van het Aanvullend Paritair Comité voor de Commission paritaire auxiliaire pour employés
Bedienden (PC 200) en die werkzaam zijn in de (CP 200) occupés dans l'Activité d'entreprise
Ondernemingsactiviteit Bouw en zich in een Construction et se trouvant dans une situation
vergelijkbare situatie bevinden als de arbeiders comparable à celle des ouvriers occupés dans
die werkzaam zijn in de Ondernemingsactiviteit l'Activité d'entreprise Construction avec lesquels
Bouw met wie zij voor doeleinden van het ils « reflètent » aux fins de la pension
aanvullend pensioen 'spiegelen' in de zin van complémentaire au sens de l'article 14 de la LPC,
```

### pc200-cao-2026-10-08-construction-white-collar-pension p-e57483a16828f75e13908c17 (context by lk-25e0b00a-01a3-4001-b60d-e2f51e5399d4)

```text
artikel 14 WAP, en die vallen onder de CAO SAP relevant de la CCT PCS Employés Activité
Bedienden Ondernemingsactiviteit Bouw en die d'entreprise Construction et qui sont affectés à
overeenkomstig de regels van de CAO SAP cette sous-catégorie spécifique conformément
Bedienden Ondernemingsactiviteit Bouw worden aux règles de la CCT PCS Employés Activité
toegewezen aan deze specifieke subcategorie. d'entreprise Construction.
4.7 Begunstigde: de perso(o)n(en) die 4.7 Bénéficiaire : la (les) personne(s) qui,
overeenkomstig artikel 10.2 van het conformément à l'article 10.2 du Règlement de
Pensioenreglement aanspraak kan/kunnen pension, peut (peuvent) prétendre à un Capital-
maken op een Kapitaal-Overlijden in geval van décès en cas de décès d'un Affilié actif ou passif.
overlijden van een Actieve of Passieve
Aangeslotene.
4.8 Buffer: het positief verschil tussen het 4.8 Buffer : la différence positive entre, d'une
vermogen van het Afzonderlijk Vermogen part, les avoirs du Patrimoine distinct Pension
Pensioen Bedienden Ondernemingsactiviteit Employés Activité d'entreprise Construction du
Bouw in het Pensioenfonds enerzijds en Fonds de pension et, d'autre part, (i) les montants
anderzijds (i) de bedragen ingeschreven op de inscrits sur les Comptes individuels des Affiliés et
Individuele Rekeningen van de Aangeslotenen (ii) les Capitaux constitutifs des Bénéficiaires de
en (ii) de Vestigingskapitalen van de la rente.
Rentegenieters.
4.9 Date du paiement : les dates définies aux
```

### pc200-cao-2026-10-08-construction-white-collar-pension p-3a546bffe5d66704b3b9faeb (context by lk-25e0b00a-01a3-4001-b60d-e2f51e5399d4)

```text
artikel 10, worden aangesloten bij het SAP conformément à l'article 10, sont affiliés à la PCS
Bedienden Ondernemingsactiviteit Bouw. Employés Activité d'entreprise Construction.
```

### pc200-cao-2026-10-08-construction-white-collar-pension p-8149afe93b56b3e1586bb292 (cited by lk-25e0b00a-01a3-4001-b60d-e2f51e5399d4)

```text
§2 De hiervoor vermelde Bedienden §2 Les Employés Activité d'entreprise
Ondernemingsactiviteit Bouw blijven Construction susmentionnés restent affiliés à la
aangesloten aan het SAP Bedienden PCS Employés Activité d'entreprise Construction
Ondernemingsactiviteit Bouw tot aan hun jusqu'à leur sortie, leur départ à la pension ou leur
uittreding, pensionering of overlijden. Bedienden décès. Les Employés Activité d'entreprise
Ondernemingsactiviteit Bouw, die hun wettelijk Construction qui ont pris leur pension légale
(vervroegd) pensioen hebben opgenomen, maar (anticipée), mais qui continuent à être (ou sont à
verder of opnieuw tewerkgesteld worden met een nouveau) occupés en vertu d'un contrat de travail
arbeidsovereenkomst gesloten met een conclu avec un Employeur, tel que visé à
Werkgever, zoals bedoeld in artikel 4 § 1 in het l'article 4, § 1er dans le cadre du « travail autorisé
kader van 'toegelaten arbeid voor pour les pensionnés », ne restent pas ou ne
gepensioneerden', blijven of worden niet deviennent pas affiliés à la PCS Employés
aangesloten bij het SAP Bedienden Activité d'entreprise Construction, conformément
Ondernemingsactiviteit Bouw, overeenkomstig à l'article 13 de la LPC.
```

### pc200-cao-2026-10-08-construction-white-collar-pension p-0198ac9adb1eb5f3d5b4b274 (context by lk-25e0b00a-01a3-4001-b60d-e2f51e5399d4)

```text
artikel 13 WAP.
```

### pc200-cao-2026-10-08-construction-white-collar-pension p-65e0358fb916c5177d95d412 (cited by lk-25e0b00a-01a3-4001-b60d-e2f51e5399d4)

```text
§3 In afwijking van §1, worden de Bedienden §3 Par dérogation au § 1er, les Employés Activité
Ondernemingsactiviteit Bouw die: d'entreprise construction qui :
verbonden zijn via een - sont liés par un contrat de travail à un
arbeidsovereenkomst met een Employeur tel que visé à l'article 1er, qui,
Werkgever, zoals bedoeld in artikel 1, à la suite d'une exclusion initiale du champ
die na een initiële uitsluiting uit het d'application de la PCS Employés Activité
toepassingsgebied van het SAP d'entreprise Construction, ont choisi de
Bedienden Ondernemingsactiviteit Bouw participer à la PCS Employés Activité
heeft geopteerd voor deelname aan het d'entreprise Construction, conformément
SAP Bedienden Ondernemingsactiviteit à l'article 6, §2, de l'Annexe 2 de la
Bouw, overeenkomstig artikel 6 §2 van présente convention collective de travail ;
de Bijlage 2 bij deze collectieve
arbeidsovereenkomst;
die gebruik hebben gemaakt van hun - ont exercé leur droit de refus légal
wettelijk weigeringsrecht conformément à l'article 16, § 3, de la
overeenkomstig artikel 16 §3WAP, zoals LPC, comme prévu à l'article 6, § 2, de
voorzien in artikel 6 §2 van de Bijlage 2 l'Annexe 2 de la présente convention
bij deze collectieve arbeids­ collective;
overeenkomst;
niet aangesloten bij het SAP Bedienden ne sont pas affiliés à la PCS Employés Activité
```

### pc200-cao-2026-10-08-construction-white-collar-pension p-9221864127ca7a4f748319b0 (cited by lk-25e0b00a-01a3-4001-b60d-e2f51e5399d4)

```text
Ondernemingsactiviteit Bouw en dit tot zolang dit d'entreprise Construction, tant que ce droit de
weigeringsrecht verder uitwerking heeft. refus s'applique.
```

### pc200-cao-2026-10-08-construction-white-collar-pension p-09b7f5ad96af42a767fdc97e (context by lk-25e0b00a-01a3-4001-b60d-e2f51e5399d4)

```text
Artikel 5 — Aanduiding van de Inrichter Article 5 — Désignation de l'Organisateur
```

### presence-registration-act-2013-12-08 p-4f62e14a21f716067c3ed15c (context by lk-6c92090c-6c28-48df-b379-c858c73b7630)

```text
Art. 10. In dezelfde afdeling 4, wordt een artikel 31quinquies ingevoegd, luidende :
"Art. 31quinquies. Elke aannemer en elke onderaannemer zorgt er voor dat de in artikel 31ter, § 2, eerste lid, bedoelde gegevens die betrekking hebben op zijn onderneming, daadwerkelijk en correct worden geregistreerd en doorgestuurd naar de gegevensbank.
Elke aannemer of onderaannemer die een beroep doet op een onderaannemer, neemt maatregelen opdat zijn medecontractant alle gegevens daadwerkelijk en correct registreert en doorstuurt naar de gegevensbank.
Elke aannemer en elke onderaannemer zorgt er voor dat elke persoon die in zijn opdracht de tijdelijke of mobiele bouwplaats betreedt, wordt geregistreerd, vooraleer deze bouwplaats te betreden.
De Koning kan, na advies van de Commissie voor de bescherming van de persoonlijke levenssfeer en bij een besluit vastgesteld na overleg in de Ministerraad, de maatregelen bedoeld in het tweede lid nader bepalen.".
```

### presence-registration-act-2013-12-08 p-91d278f8b0e1fb6715456796 (cited by lk-6c92090c-6c28-48df-b379-c858c73b7630)

```text
Art. 11. In dezelfde afdeling 4 wordt een artikel 31sexies ingevoegd, luidende :
"Art. 31sexies. § 1. Elke persoon bedoeld in artikel 31bis, § 1, eerste lid, die zich aanbiedt op een tijdelijke of mobiele bouwplaats, is ertoe gehouden onmiddellijk en dagelijks zijn aanwezigheid op de bouwplaats te registreren.
§ 2. De werkgever is verantwoordelijk voor de aflevering van het registratiemiddel aan zijn werknemers, dat compatibel is met het op de bouwplaats gebruikte registratieapparaat.
De bouwdirectie belast met de uitvoering, de aannemer of de onderaannemer die een beroep doet op een zelfstandige is verantwoordelijk voor de aflevering aan deze zelfstandige van het registratiemiddel, dat compatibel is met het op de bouwplaats gebruikte registratieapparaat.
De Koning bepaalt, na advies van de Commissie voor de bescherming van de persoonlijke levenssfeer en bij een besluit vastgesteld na overleg in de Ministerraad, wie verantwoordelijk is voor de aflevering van het registratiemiddel voor de andere personen.
De Koning bepaalt ook, na advies van de Commissie voor de bescherming van de persoonlijke levenssfeer en bij een besluit vastgesteld na overleg in de Ministerraad, wat er onder deze compatibiliteit wordt verstaan.
§ 3. Indien de registratie gebeurt op een andere plaats dan de bouwplaats, is § 1 niet van toepassing.
In dat geval treffen de in § 2, eerste tot derde lid bedoelde personen de nodige maatregelen opdat deze registratie daadwerkelijk gebeurt en dezelfde waarborgen biedt als de registratie die gebeurt op de bouwplaats.
De minister van Werk controleert of de registratie dezelfde waarborgen biedt als de registratie die gebeurt op de bouwplaats."
```

### presence-registration-act-2013-12-08 p-7d8f1e7afa149161d40947d5 (context by lk-6c92090c-6c28-48df-b379-c858c73b7630)

```text
Art. 12. In dezelfde afdeling 4 wordt een artikel 31septies ingevoegd, luidende :
"Art. 31septies. Onverminderd de toepassing van artikel 14 van de wet van 15 januari 1990 houdende oprichting en organisatie van een Kruispuntbank van de sociale zekerheid mogen de sociale inspecteurs en de instellingen van sociale zekerheid, op voorwaarde van een voorafgaande machtiging vanwege de afdeling sociale zekerheid van het sectoraal comité van de sociale zekerheid en van de gezondheid bedoeld in artikel 37 van voormelde wet, de gegevens die opgenomen zijn in het registratiesysteem raadplegen, onderling uitwisselen en gebruiken in het kader van de uitoefening van de hun krachtens de wet toegewezen opdrachten.
De sociale inspecteurs mogen, op eigen initiatief of op verzoek, de in het eerste lid bedoelde gegevens meedelen aan buitenlandse inspectiediensten.
De Koning bepaalt, na advies van de Commissie voor de bescherming van de persoonlijke levenssfeer en bij een besluit vastgesteld na overleg in de Ministeraad, de voorwaarden en de nadere regels waaronder de gegevens in de gegevensbank kunnen geraadpleegd worden, door :
1° elke persoon bedoeld in artikel 31bis, § 1,eerste lid : voor zijn eigen prestaties;
2° de opdrachtgever : voor zijn bouwplaats;
3° het openbaar bestuur : bij een overheidsopdracht;
4° de bouwdirectie belast met de uitvoering : voor het uitvoeren van zijn opdrachten met betrekking tot de bouwplaats;
5° de bouwdirectie belast met de controle op de uitvoering : voor het uitvoeren van zijn opdrachten met betrekking tot de bouwplaats;
6° de coördinator inzake veiligheid en gezondheid tijdens de verwezenlijking van het bouwwerk : voor het uitvoeren van zijn opdrachten met betrekking tot de bouwplaats.".
```

### presence-registration-act-2013-12-08 p-684e757d7515ff91cb3daf66 (context by lk-6c92090c-6c28-48df-b379-c858c73b7630)

```text
Art. 15. De artikelen 2 tot 10 van de wet van 27 december 2012 tot invoering van de elektronische registratie van aanwezigheden op tijdelijke of mobiele bouwplaatsen worden ingetrokken.
```

### presence-registration-act-2013-12-08 p-dad4c71f48f81b06a2585811 (cited by lk-6c92090c-6c28-48df-b379-c858c73b7630)

```text
Art. 16. De bepalingen van deze wet treden in werking als volgt :
1° de artikelen 2 tot 5 treden in werking op 1 januari 2014;
2° de artikelen 6 tot 14 treden in werking op 1 april 2014;
3° de artikelen 1, 15 en 16 treden in werking op de dag waarop deze wet in het Belgisch Staatsblad wordt bekendgemaakt.
Kondigen deze wet af, bevelen dat zij met 's Lands zegel zal worden bekleed en door het Belgisch Staatsblad zal worden bekendgemaakt.
Gegeven te Brussel, 8 december 2013.
FILIP
Van Koningswege :
De Minister van Sociale Zaken,
Mevr. L. ONKELINX
De Minister van Werk,
Mevr. M. DE CONINCK
Met 's Lands zegel gezegeld :
De Minister van Justitie,
Mevr. A. TURTELBOOM
```

### presence-registration-act-2013-12-08 p-b1a5018998a2debb80b4a6d2 (context by lk-6c92090c-6c28-48df-b379-c858c73b7630)

```text
Parlementaire werkzaamheden
Zitting 2013-2014. Kamer van volksvertegenwoordigers Stuk. - Wetsontwerp, 53-3053/1. - Amendement, 53-3053/2. - Tekst aangenomen door de commissie, 53-3053/3. - Verslag namens de Commissie, 53-3053/4. - Tekst aangenomen in plenaire vergadering en overgezonden aan de Senaat, 53-3053/5 Integraal verslag. - 7 november 2013. Senaat Ontwerp niet geëvoceerd door de Senaat [5-2329/1]. Tekst aan de Koning ter bekrachtiging voorgelegd op 28 november 2013. <Erratum,M.B. 04-04-2014,Ed. 2,p. 29282>
```

### programme-act-2026 p-641cebde95f9dd3aa4ddd8f1 (context by lk-6c92090c-6c28-48df-b379-c858c73b7630)

```text
Art. 126. In artikel 31quinquies, van dezelfde wet, ingevoegd bij de wet van 8 december 2013, worden de volgende wijzigingen aangebracht:
1° in het eerste lid worden de woorden "onmiddellijk worden" ingevoegd tussen de woorden "geregistreerd en" en de woorden "doorgestuurd naar";
2° het derde lid wordt vervangen als volgt:
"Elke aannemer en elke onderaannemer neemt de nodige maatregelen opdat elke persoon die in zijn opdracht de tijdelijke of mobiele bouwplaats betreedt, zich kan registreren, vooraleer deze bouwplaats te betreden of te verlaten.".
```

### programme-act-2026 p-28c919c227d4b4a905e3c395 (cited by lk-6c92090c-6c28-48df-b379-c858c73b7630)

```text
Art. 127. In artikel 31sexies van dezelfde wet, ingevoegd bij de wet van 8 december 2013, en gewijzigd bij de wet van 26 december 2022, worden de volgende wijzigingen aangebracht:
1° in paragraaf 1, worden de woorden "en dagelijks" opgeheven;
2° paragraaf 1 wordt aangevuld met de woorden "bij elke aankomst en vertrek";
3° paragraaf 2 wordt aangevuld met een lid, luidende als volgt:
"Wanneer het registratiemiddel dat op de bouwplaats wordt gebruikt de onlineapplicatie van de sociale zekerheid is, moet, in afwijking van de voorgaande leden, elke persoon die zich op een tijdelijke of mobiele bouwplaats aanbiedt, zelf over een registratiemiddel beschikken.";
4° paragraaf 3 wordt opgeheven.
```

### programme-act-2026 p-6f45c7903d3e138bf58d2fab (context by lk-6c92090c-6c28-48df-b379-c858c73b7630)

```text
Art. 128. In artikel 31septies, eerste lid, van dezelfde wet, ingevoegd bij de wet van 8 december 2013, worden de woorden "een voorafgaande machtiging vanwege de afdeling sociale zekerheid van het sectoraal comité van de sociale zekerheid en van de gezondheid bedoeld in artikel 37 van voormelde wet" vervangen door de woorden "een voorafgaande beraadslaging vanwege de kamer sociale zekerheid en gezondheid van het informatieveiligheidscomité bedoeld in artikel 41 van voormelde wet".
```

### royal-decree-2026-09-16 p-4617b88c54dead12f42851db (context by lk-6c92090c-6c28-48df-b379-c858c73b7630)

```text
Art. 7. In artikel 11 van hetzelfde besluit wordt de bepaling onder 5 Art. 7. Dans l’article 11 du même arrêté, le 5o est abrogé.
opgeheven.
```

### royal-decree-2026-09-16 p-234af3c95525b1b18e73b4d0 (cited by lk-6c92090c-6c28-48df-b379-c858c73b7630)

```text
Art. 8. Treden in werking op 1 januari 2027: Art. 8. Entrent en vigueur le 1er janvier 2027 :
1o Hoofdstuk 1 van Titel 6 van de programmawet van 30 mei 2026; 1o le Chapitre 1er du Titre 6 de la loi-programme du 30 mai 2026;
o
2 dit besluit. 2o le présent arrêté.
```

### royal-decree-2026-09-16 p-6175793e8ece9fa4d3e1ed76 (context by lk-6c92090c-6c28-48df-b379-c858c73b7630)

```text
Art. 9. De minister bevoegd voor Werk, de minister bevoegd voor Art. 9. Le ministre qui a l’Emploi dans ses attributions, le ministre
Sociale Zaken en de minister bevoegd voor Sociale Fraudebestrijding qui a les Affaires sociales dans ses attributions et le ministre qui a la
zijn, ieder wat hem betreft, belast met de uitvoering van dit besluit. Lutte contre la Fraude sociale dans ses attributions sont chargés, chacun
en ce qui le concerne, de l’exécution du présent arrêté.
Gegeven te Brussel, 16 september 2026. Donné à Bruxelles, le 16 septembre 2026.
FILIP PHILIPPE
Van Koningswege: Par le Roi :
De Minister van Werk, Le Ministre de l’Emploi,
D. CLARINVAL D. CLARINVAL
De Minister van Sociale Zaken, Le Ministre des Affaires sociales,
F. VANDENBROUCKE F. VANDENBROUCKE
De Minister van Sociale Fraudebestrijding, Le Ministre de la Lutte contre la Fraude sociale,
R. BEENDERS R. BEENDERS
*
FEDERALE OVERHEIDSDIENST ECONOMIE, SERVICE PUBLIC FEDERAL ECONOMIE,
K.M.O., MIDDENSTAND EN ENERGIE P.M.E., CLASSES MOYENNES ET ENERGIE
[C − 2026/006891] [C − 2026/006891]
7 SEPTEMBER 2026. — Koninklijk besluit tot wijziging van het 7 SEPTEMBRE 2026. — Arrêté royal modifiant l’arrêté royal du
koninklijk besluit van 12 maart 2002 betreffende de nadere regels 12 mars 2002 relatif aux modalités de pose de câbles qui pénètrent
voor het leggen van kabels die in de territoriale zee of het nationaal dans la mer territoriale ou dans le territoire national ou qui sont
```

### programme-act-2026 p-25f371e1113041ed758bc460 (context by lk-6c92090c-6c28-48df-b379-c858c73b7630)

```text
Art. 122. In het koninklijk besluit van 1 juli 2011 tot uitvoering van de artikelen 16, 13°, 17, 20, 63, 70 en 88 van het Sociaal Strafwetboek en tot bepaling van de datum van inwerkingtreding van de wet van 2 juni 2010 houdende bepalingen van het sociaal strafrecht, wordt het artikel 6/5, ingevoegd bij het koninklijk besluit van 12 mei 2019, opgeheven.
```

### programme-act-2026 p-217a232c81a3b94c5be967dc (cited by lk-6c92090c-6c28-48df-b379-c858c73b7630)

```text
Art. 123. Dit hoofdstuk treedt in werking op 1 juli 2026.
Wat echter artikel 6/5 van het koninklijk besluit van 1 juli 2011 tot uitvoering van de artikelen 16, 13°, 17, 20, 63, 70 en 88 van het Sociaal Strafwetboek en tot bepaling van de datum van inwerkingtreding van de wet van 2 juni 2010 houdende bepalingen van sociaal strafrecht betreft, blijft dit van toepassing op overtredingen die vóór die datum zijn begaan, zelfs als ze worden vastgesteld vanaf 1 juli 2026.
TITEL 6. - Strijd tegen sociale fraude
HOOFDSTUK 1. - Wijzigingen betreffende de verplichte registratie op tijdelijke of mobiele bouwplaatsen
Afdeling 1. - Wijziging van hoofdstuk 5 van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk
```

### programme-act-2026 p-6393a50b6bff817441c78085 (context by lk-6c92090c-6c28-48df-b379-c858c73b7630)

```text
Art. 124. In artikel 31ter, § 2, eerste lid, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk, ingevoegd bij de wet van 8 december 2013, worden de volgende wijzigingen aangebracht:
a) de bepaling onder 5° wordt vervangen als volgt:
"5° wanneer de natuurlijke persoon een zelfstandige of een helper is, het ondernemingsnummer van diens onderneming of van de onderneming die hij helpt;";
b) de bepaling onder 6° wordt vervangen als volgt:
"6° het tijdstip van de registratie van elke aankomst op de tijdelijke of mobiele bouwplaats en dat van elk vertrek van de tijdelijke of mobiele bouwplaats;";
c) het lid wordt aangevuld met de bepaling onder 7°, luidende:
"7° het identificatienummer van de melding van werken bedoeld in artikel 30 van het koninklijk besluit van 27 december 2007 tot uitvoering van het artikel 53 van het Wetboek van de minnelijke en gedwongen invordering van fiscale en niet-fiscale schuldvorderingen en van de artikelen 12, 30bis en 30ter van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders en van artikel 6ter van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk.".
```

### welfare-act-1996 p-339778fe3192c901481f11f3 (context by lk-6c92090c-6c28-48df-b379-c858c73b7630)

```text
Art. 31. De werkgever is er toe gehouden alle maatregelen vastgesteld ter uitvoering van de artikelen 23,5° en 24 na te leven en te doen naleven door zijn werknemers.
Afdeling 4. [1 - Aanwezigheidsregistratiesysteem]1
----------
(1)<Ingevoegd bij W 2013-12-08/07, art. 6, 026; Inwerkingtreding : 01-01-2014
```

### welfare-act-1996 p-d03fc06e3dd6188a0260f476 (cited by lk-6c92090c-6c28-48df-b379-c858c73b7630)

```text
Art. 31bis.[1 § 1. Deze afdeling is van toepassing op :
1° de werkgevers bedoeld in artikel 2, § 1, en de daarmee gelijkgestelde personen die in de hoedanigheid van aannemer of onderaannemer activiteiten verrichten tijdens de uitvoering van de verwezenlijking van het bouwwerk;
2° de werknemers en de daarmee gelijkgestelde personen bedoeld in artikel 2, § 1, tweede lid, die opdrachten uitvoeren voor de in 1° bedoelde werkgevers;
3° de zelfstandigen die in de hoedanigheid van aannemer of onderaannemer activiteiten verrichten tijdens de uitvoering van de verwezenlijking van het bouwwerk;
4° de bouwdirectie belast met het ontwerp, zoals gedefinieerd in artikel 3, § 1, 8° ;
5° de bouwdirectie belast met de uitvoering, zoals gedefinieerd in artikel 3, § 1, 9° ;
6° de bouwdirectie belast met de controle op de uitvoering, zoals gedefinieerd in artikel 3, § 1, 10° ;
7° de coördinator inzake veiligheid en gezondheid tijdens de uitwerkingsfase van het ontwerp van het bouwwerk, zoals gedefinieerd in artikel 3, § 1, 12° ;
8° de coördinator inzake veiligheid en gezondheid tijdens de verwezenlijking van het bouwwerk, zoals gedefinieerd in artikel 3, § 1, 13°.
De aannemer die de aangifte moet doen met toepassing van artikel 30bis van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, wordt, voor de toepassing van deze afdeling, gelijkgesteld met de bouwdirectie belast met de uitvoering.
§ 2. Deze afdeling is van toepassing op de tijdelijke of mobiele bouwplaatsen waar werken worden uitgevoerd waarvan het totale bedrag exclusief btw gelijk is aan of hoger is dan [2 500.000]2 euro.
Voor de toepassing van deze afdeling wordt onder tijdelijke of mobiele bouwplaats verstaan : elke plaats waar de werken bedoeld in artikel 30bis, § 1, 1°, a) van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders worden uitgevoerd.
De Koning kan het bedrag bedoeld in het eerste lid wijzigen.]1
----------
(1)<Ingevoegd bij W 2013-12-08/07, art. 7, 026; Inwerkingtreding : 01-04-2014>
(2)<KB 2016-02-15/04, art. 1, 033; Inwerkingtreding : 01-03-2016>
```

### welfare-act-1996 p-fee3bfac3d569f2235fc79c7 (context by lk-6c92090c-6c28-48df-b379-c858c73b7630)

```text
Art. 31ter.[1 § 1. Voor elke tijdelijke of mobiele bouwplaats wordt de aanwezigheid van elke natuurlijke persoon, zoals bepaald in artikel 31bis, § 1, eerste lid, geregistreerd :
1° door middel van een elektronisch aanwezigheidsregistratiesysteem, hierna het registratiesysteem genoemd, of;
2° door een andere automatische registratiewijze te gebruiken of ter beschikking te stellen van hun onderaannemers, indien dit apparaat gelijkwaardige waarborgen biedt als het registratiesysteem bedoeld in 1° en het bewijs geleverd wordt dat de personen die zich aanbieden op de tijdelijke of mobiele bouwplaats daadwerkelijk worden geregistreerd.
De Koning bepaalt, bij een besluit vastgesteld na overleg in de Ministerraad, de gelijkwaardige waarborgen waaraan de in het eerste lid, 2° bedoelde registratie ten minste moet beantwoorden.
Het registratiesysteem, bedoeld in het eerste lid, 1°, omvat :
1° een gegevensbank : de gegevensbank beheerd door de overheid die bepaalde gegevens verzamelt met het oog op de controle en de exploitatie van deze gegevens;
2° een registratieapparaat : het apparaat waarin de gegevens kunnen geregistreerd worden en dat toelaat om deze gegevens door te zenden naar de gegevensbank of een systeem dat toelaat om de voormelde gegevens te registreren en door te zenden naar de gegevensbank;
3° een registratiemiddel : het middel dat elke natuurlijke persoon moet gebruiken om zijn identiteit te bewijzen bij de registratie.
§ 2. Het registratiesysteem bedoeld in § 1, eerste lid, 1°, en de registratiewijze, bedoeld in § 1, eerste lid, 2°, geeft de volgende gegevens weer :
1° de identificatiegegevens van de natuurlijke persoon;
2° al naargelang het geval, het adres of de geografische omschrijving van de ligging van de tijdelijke of mobiele bouwplaats;
3° de hoedanigheid waarin een natuurlijke persoon prestaties verricht op de tijdelijke of mobiele bouwplaats;
4° de identificatiegegevens van de werkgever, wanneer de natuurlijke persoon een werknemer is;
5° [4 wanneer de natuurlijke persoon een zelfstandige of een helper is, het ondernemingsnummer van diens onderneming of van de onderneming die hij helpt;]4
6° [4 het tijdstip van de registratie van elke aankomst op de tijdelijke of mobiele bouwplaats en dat van elk vertrek van de tijdelijke of mobiele bouwplaats;]4
[4 7° het identificatienummer van de melding van werken bedoeld in artikel 30 van het koninklijk besluit van 27 december 2007 tot uitvoering van het artikel 53 van het Wetboek van de minnelijke en gedwongen invordering van fiscale en niet-fiscale schuldvorderingen en van de artikelen 12, 30bis en 30ter van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders en van artikel 6ter van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk.]4
De gegevens bedoeld in dit artikel zijn sociale gegevens van persoonlijke aard als bedoeld in artikel 2, eerste lid, 6°, van de wet van 15 januari 1990 houdende oprichting en organisatie van een Kruispuntbank van de sociale zekerheid.
De gegevens worden doorgestuurd naar een gegevensbank die bijgehouden wordt door de door de Koning aangeduide overheid.
De Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg is de [2 verwerkingsverantwoordelijke zoals bedoeld in artikel 4, 7), van de verordening 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van richtlijn 95/46/EG (algemene verordening gegevensbescherming)]2.
Het registratiesysteem waarborgt dat de gegevens niet meer onmerkbaar gewijzigd kunnen worden na het doorsturen ervan en dat hun integriteit gehandhaafd wordt.
```

### programme-act-2022-12-26 p-63bfc0831ceebbe3c3c790cf (context by lk-6c92090c-6c28-48df-b379-c858c73b7630)

```text
Art. 46. Artikel 169 � 1, van dezelfde wet, laatstelijk gewijzigd bij de wet van 5 maart 2017, wordt vervangen als volgt:
" � 1. De documenten, controlemiddelen, systemen van tijdsopvolging, registers, bedoeld bij de artikelen 162 tot 165, en de gegevensbank bedoeld in artikel 24, � 2, van de programmawet van 26 december 2022, worden voor de toepassing van deze afdeling, gelijkgesteld met het document, bedoeld in artikel 160.".
Afdeling 7. - Slotbepaling en inwerkingtreding
```

### programme-act-2022-12-26 p-ecb70b6f1b047791a186efbb (cited by lk-6c92090c-6c28-48df-b379-c858c73b7630)

```text
Art. 47. Afdeling 4 van Hoofdstuk V van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk is niet van toepassing op de natuurlijke personen en activiteiten, bedoeld in artikel 23.
```

### programme-act-2022-12-26 p-9e2f13afb8ba9725839187ef (cited by lk-6c92090c-6c28-48df-b379-c858c73b7630)

```text
Art. 48. Dit hoofdstuk treedt in werking op de door de Koning bepaalde datum, en uiterlijk op 1 januari 2024.
HOOFDSTUK 2. - Wijzigingen van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders
Afdeling 1. - Aangifte van activiteiten in de Sector van onderhoud
```

### programme-act-2022-12-26 p-a7d96bbf0b5867d464604d0e (context by lk-6c92090c-6c28-48df-b379-c858c73b7630)

```text
Art. 21. Dit hoofdstuk treedt in werking de dag waarop deze wet in het Belgisch Staatsblad wordt bekendgemaakt.
TITEL 4. - Werk
HOOFDSTUK 1. - Aanwezigheidsregistratie voor onderhouds- en/of reinigingsactiviteiten
Afdeling 1. - Definities
```

### programme-act-2022-12-26 p-c5fc14d2c5c093cce4712085 (cited by lk-6c92090c-6c28-48df-b379-c858c73b7630)

```text
Art. 22.Voor de toepassing van dit hoofdstuk, wordt verstaan onder:
1� "natuurlijke persoon": elke natuurlijke persoon bedoeld in artikel 23 van dit hoofdstuk;
2� [1 "activiteit van reiniging en/of onderhoud": elke activiteit van reiniging en/of onderhoud in de zin van artikel 1, � 1, vijfde lid, van het koninklijk besluit van 9 februari 1971 tot oprichting van sommige paritaire comit�s en tot vaststelling van hun benaming en bevoegdheid die ook werk in onroerende staat is in de zin van artikel 19, � 2, 2�, derde lid, van het Wetboek van de belasting over de toegevoegde waarde, die onderworpen is aan een verklaring met toepassing van artikel 30bis, � 7, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, en dit ongeacht het paritair comit� waartoe de onderneming die deze activiteit uitvoert, behoort;]1
3� "arbeidsplaats": elk onroerend goed waar onderhouds- en/of reinigingsactiviteiten worden verricht;
4� "registratiesysteem": elektronisch aanwezigheids- registratiesysteem;
5� "aannemer":
- eenieder die zich ertoe verbindt om tegen een prijs voor een opdrachtgever onderhouds- en/of reinigingsactiviteiten uit te voeren of te laten uitvoeren;
- de aannemer, bedoeld in artikel 30bis, � 7, vijfde lid, a) en b), van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders;
- iedere onderaannemer ten overstaan van de na hem komende onderaannemers;
6� "onderaannemer": eenieder die zich ertoe verbindt, hetzij rechtstreeks, hetzij onrechtstreeks, in welke fase ook, tegen een prijs de aan de aannemer toevertrouwde onderhouds- en/of reinigingsactiviteit of een onderdeel ervan uit te voeren of te laten uitvoeren of daartoe werknemers ter beschikking te stellen.
----------
(1)<W 2023-11-05/04, art. 17, 005; Inwerkingtreding : 03-12-2023>
Afdeling 2. - Toepassingsgebied
```

### programme-act-2022-12-26 p-b4dba33c250c01ca9294a416 (context by lk-6c92090c-6c28-48df-b379-c858c73b7630)

```text
Art. 23. Dit hoofdstuk is van toepassing op:
1� de werknemers die opdrachten uitvoeren voor de in 2� bedoelde werkgevers;
Voor de toepassing van dit hoofdstuk worden gelijkgesteld met de werknemers:
a) de personen die, anders dan krachtens een arbeidsovereenkomst, arbeid verrichten onder het gezag van een ander persoon, behoudens de personen die prestaties leveren tot het verkrijgen van de vergoeding overeenkomstig artikel 90, eerste lid, 1� bis, van het Wetboek van de inkomstenbelastingen 1992;
b) de gedetacheerde werknemers en de gedetacheerde zelfstandigen, bedoeld in artikel 137 en volgende van de programmawet van 27 december 2006;
c) de personen die een beroepsopleiding volgen waarvan het studieprogramma voorziet in een vorm van arbeid die al dan niet in de opleidingsinstelling wordt verricht;
d) de personen verbonden door een leerovereenkomst;
e) de stagiairs;
f) de leerlingen en studenten die een studierichting volgen waarvan het opleidingsprogramma voorziet in een vorm van arbeid die in de onderwijsinstelling wordt verricht;
g) de zelfstandigen en hun helpers bedoeld in het koninklijk besluit nr. 38 van 27 juli 1967 houdende inrichting van het sociaal statuut der zelfstandigen;
2� de werkgevers en de daarmee gelijkgestelde personen die in de hoedanigheid van aannemer of onderaannemer onderhouds- en/of reinigingsactiviteiten verrichten;
3� de aannemers en onderaannemers.
Dit hoofdstuk is van toepassing op de arbeidsplaatsen waar onderhouds- en/of reinigingsactiviteit worden verricht.
Afdeling 3. - Elektronisch aanwezigheidsregistratiesysteem
```

### programme-act-2022-12-26 p-27cb870173d7974c2e43d2a2 (context by lk-6c92090c-6c28-48df-b379-c858c73b7630)

```text
Art. 49.In artikel 30bis, � 9, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, vervangen door de wet van 8 december 2013 en gewijzigd door de wet van 20 juli 2015, worden de volgende wijzigingen aangebracht:
1� [1 het eerste lid wordt aangevuld als volgt:
"De mogelijke beperking van toepassing van � 7, geldt niet voor activiteiten van reiniging en/of onderhoud, zoals gedefinieerd in artikel 22, eerste lid, 2�, van de programmawet van 26 december 2022.";]1
2� [1 het tweede lid wordt aangevuld als volgt:
"De mogelijke beperking van toepassing van � 7, geldt niet voor activiteiten van reiniging en/of onderhoud, zoals gedefinieerd in artikel 22, eerste lid, 2�, van de programmawet van 26 december 2022.".]1
----------
(1)<W 2023-11-05/04, art. 18, 005; Inwerkingtreding : 03-12-2023>
Afdeling 2. - Gelegenheidswerk in de begrafenissector
```

### welfare-act-1996 p-fd58771d2eff8f8c5d5849a5 (context by lk-6c92090c-6c28-48df-b379-c858c73b7630)

```text
Art. 31septies.[1 Onverminderd de toepassing van artikel 14 van de wet van 15 januari 1990 houdende oprichting en organisatie van een Kruispuntbank van de sociale zekerheid mogen de sociale inspecteurs en de instellingen van sociale zekerheid, op voorwaarde van [3 een voorafgaande beraadslaging vanwege de kamer sociale zekerheid en gezondheid van het informatieveiligheidscomit&#1097; bedoeld in artikel 41 van voormelde wet]3, de gegevens die opgenomen zijn in het registratiesysteem raadplegen, onderling uitwisselen en gebruiken in het kader van de uitoefening van de hun krachtens de wet toegewezen opdrachten.
De sociale inspecteurs mogen, op eigen initiatief of op verzoek, de in het eerste lid bedoelde gegevens meedelen aan buitenlandse inspectiediensten.
De Koning bepaalt, [2 na advies van de Gegevensbeschermingsautoriteit, overeenkomstig artikel 36, lid 4, van de Verordening (EU) 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van Richtlijn 95/46/EG en de wet van 30 juli 2018 betreffende de bescherming van natuurlijke personen met betrekking tot de verwerking van persoonsgegevens]2 en bij een besluit vastgesteld na overleg in de Ministeraad, de voorwaarden en de nadere regels waaronder de gegevens in de gegevensbank kunnen geraadpleegd worden, door :
1° elke persoon bedoeld in artikel 31bis, § 1,eerste lid : voor zijn eigen prestaties;
2° de opdrachtgever : voor zijn bouwplaats;
3° het openbaar bestuur : bij een overheidsopdracht;
4° de bouwdirectie belast met de uitvoering : voor het uitvoeren van zijn opdrachten met betrekking tot de bouwplaats;
5° de bouwdirectie belast met de controle op de uitvoering : voor het uitvoeren van zijn opdrachten met betrekking tot de bouwplaats;
6° de coördinator inzake veiligheid en gezondheid tijdens de verwezenlijking van het bouwwerk : voor het uitvoeren van zijn opdrachten met betrekking tot de bouwplaats.]1
----------
(1)<Ingevoegd bij W 2013-12-08/07, art. 12, 026; Inwerkingtreding : 01-04-2014>
(2)<W 2022-12-26/33, art. 10, 044; Inwerkingtreding : 25-02-2023>
(3)<W 2026-05-30/01, art. 128, 051; Inwerkingtreding : 01-01-2027>
```

### welfare-act-1996 p-47634b600e5998c07f35c260 (cited by lk-6c92090c-6c28-48df-b379-c858c73b7630)

```text
Art. 31octies. [1 De verplichtingen in verband met de aanwezigheidsregistratie, die met toepassing van deze afdeling berusten bij de werkgever zijn, overeenkomstig artikel 19 van de wet van 24 juli 1987 betreffende de tijdelijke arbeid, de uitzendarbeid en het ter beschikking stellen van werknemers ten behoeve van gebruikers, ten laste van de gebruiker.]1
----------
(1)<Ingevoegd bij W 2013-12-08/07, art. 13, 026; Inwerkingtreding : 01-04-2014>
Afdeling 5. [1 - Coördinatiestructuur]1
----------
(1)<Ingevoegd bij W 2013-12-08/07, art. 14, 026; Inwerkingtreding : 01-04-2014>
```

### welfare-act-1996 p-759e811ed8ffedaf490a8bdf (context by lk-6c92090c-6c28-48df-b379-c858c73b7630)

```text
Art. 32. De Koning bepaalt vanaf welke omvang van de bouwplaats, een coördinatiestructuur op de bouwplaats wordt opgericht.
Hij bepaalt eveneens, rekening houdend met de omvang van de bouwplaats en de risicograad, de voorwaarden en de nadere regelen betreffende de instelling van deze coördinatiestructuur op de bouwplaats.
HOOFDSTUK Vbis.[1 - Bijzondere bepalingen betreffende de preventie van psychosociale risico's op het werk, waaronder stress, geweld, pesterijen en ongewenst seksueel gedrag op het werk.]1
----------
(1)<W 2014-02-28/21, art. 4, 029; Inwerkingtreding : 01-09-2014>
Afdeling 1. [1 - Algemeenheden.]1
----------
(1)<W 2014-02-28/21, art. 5, 029; Inwerkingtreding : 01-09-2014>
Onderafdeling 1. [1 - Definitie van psychosociale risico's op het werk.]1
----------
(1)<Ingevoegd bij W 2014-02-28/21, art. 6, 029; Inwerkingtreding : 01-09-2014>
```

### pc124-cao-2014-06-12-worker-categories p-4450e199c96195c8fbfb7918 (context by lk-97bd6450-8ae7-420f-bd35-e9bff2754e74)

```text
Artikel 14. De ploegbazen Article 14. Les chefs d'équipe
Onder ploegbaas wordt verstaan de arbeider die ge- Le chef d'équipe est celui qui est aidé de plusieurs
holpen wordt door verschillende arbeiders en die toe- ouvriers et qui surveille un travail requérant sa parti-
zicht houdt op de uit te voeren werken waarbij hij cipation manuelle.
handenarbeid pleegt te verrichten.
De ploegbaas heeft recht op een uurloon dat ten Le chef d'équipe a droit à un salaire horaire dépas-
minste 10% hoger Iigt dan datgene wat overeenkomt sant d'au moins 10% celui correspondant à sa propre
met zijn eigen beroepsbekwaamheid. qualification professionnelle.
Wanneer het een ploegbaas betreft die aan het hoofd Dans le cas du chef d'une équipe composée d'ou-
staat van een ploeg bestaande uit arbeiders met ver- vriers de qualifications professionnelles différentes, le
schillende beroepsbekwaamheden dan mag het aan salaire dû à ce chef d'équipe ne peut être inférieur au
deze ploegbaas verschuldigde bon niet lager liggen salaire conventionnel de l'ouvrier de la qualification
dan het regelingsloon van de arbeider met de hoog- professionnelle la plus élevée, majoré de 10%.
ste beroepsbekwaamheid, verhoogd met 10%.
Hoofdstuk 5 - Geldigheidsduur Chapitre 5 — Durée de validité
```

### pc124-cao-2014-06-12-worker-categories p-217e707b42c30b48cca0c5cc (cited by lk-97bd6450-8ae7-420f-bd35-e9bff2754e74)

```text
Artikel 15. Deze CAO treedt in werking op 1 juli 2014 Article 15 La présente CCT entre en vigueur le
.
en vervangt de hoofdstukken 3, 4 en 9 van de CAO l er juillet 2014 et remplace les chapitres 3, 4 et 9 de
van 13 oktober 2011 betreffende de la CCT du 13 octobre 2011 relative aux conditions de
arbeidsvoorwaarden (registratienummer: 106851/C0/ travail (numéro d'enregistrement :
1240000). 106851/C0/1240000).
Zij wordt gesloten voor een onbepaalde tijd met dien Elle est conclue pour une durée indéterminée, étant
verstande dat ze te allen tijde kan worden aangepast entendu qu'elle peut, en tout temps, être mise en
aan bepalingen van andere in het Paritair Comité concordance avec les dispositions d'autres CCT
voor het Bouwbedrijf gesloten CAO's. conclues au sein de la Commission Paritaire de la
Construction.
Zij kan door één der partijen worden opgezegd met in Elle peut être dénoncée par une des parties, moyen-
achtneming van een opzeggingstermijn van zes nant un préavis de six mois. La dénonciation est si-
maanden. De opzegging wordt betekend bij gnifiée par lettre recommandée, adressée au Prési-
aarigetekend schrijven, gericht aan de Voorzitter van dent de la Commission Paritaire de la Construction.
het Pàritair Comité voor het Bouwbedrijf.
Arbeiderscategorien - CAO - 12/06/2014 - CCT - Catégories d'ouvriers -10
```

### pc124-cao-2014-06-12-worker-categories p-1b64a89200ca7adeb71294a9 (context by lk-97bd6450-8ae7-420f-bd35-e9bff2754e74)

```text
Artikel 7. Categorie II A Article 7. Catégorie II A
Tot de categorie II A behoren de arbeiders bedoeld in Appartiennent à la catégorie II A, les ouvriers visés à
```

### pc124-cao-2014-06-12-worker-categories p-29428bb129ef0b7681e39688 (cited by lk-97bd6450-8ae7-420f-bd35-e9bff2754e74)

```text
artikel 6 die naar het oordeel van de werkgever blijk l'article 6 qui selon l'appréciation de l'employeur ont
geven van een meer dan gemiddelde bekwaamheid. une aptitude supérieure à la moyenne.
In de ondernemingen van marmerbewerking en in de Dans les entreprises de marbrerie et de taille de pier-
ondernemingen waar witte en blauwe steen wordt re bleue et blanche, les ouvriers tels que visés à l'ar-
gehouwen, worden de arbeiders zoals bedoeld in ar- ticle 6 sont considérés comme des ouvriers de la ca-
tikel 6 beschouwd ais arbeiders van de categorie II A. tégorie Il A.
De chauffeurs van bedrijfsvoertuigen met een laad- Les chauffeurs de véhicules automobiles utilitaires de
Vermogen van minder dan 18 ton worden beschouwd moins de 18 tonnes de charge utile sont considérés
ais arbeiders van de categorie II A. comme des ouvriers de la catégorie II A.
```

### pc124-cao-2014-06-12-worker-categories p-d88f10bd1a5b74549c3e4950 (context by lk-97bd6450-8ae7-420f-bd35-e9bff2754e74)

```text
Artikel 8. Categorie III Article 8. Catégorie III
Tot de categorie III behoren de arbeiders die hun vak Appartiennent à la catégorie III, les ouvriers qui pos-
grondig kennen, welke kennis slechts verworven sèdent la connaissance approfondie d'un métier qui
wordt dankzij een ernstige leertijd in de werkplaats, ne s'acquiert qu'à la faveur d'un apprentissage sé-
op de bouwplaats of in een vakschool, en dit vak se- rieux, soit à l'atelier ou sur un chantier, soit dans une
dert ten minste drie jaar met een normale vaardig- école professionnelle et exercent celui-ci depuis trois
heid en een normaal rendement uitoefenen. ans au moins avec une habileté et un rendement nor-
mal.
Dit driejarig tijdvak kan naar het oordeel van de Cette période de trois ans peut être réduite, selon
werkgever worden verminderd: l'appréciation de l'employeur:
- voor de arbeiders die in het bezit zijn van een - pour les ouvriers porteurs d'un diplôme de fin
einddiploma, uitgereikt door een vakschool; d'études d'une école professionnelle;
Arbeiderscategorien — CAO — 12/06/2014— CCT — Catégories d'ouvriers —3
- voor de afbrekers en verwijderaars van asbest of - pour les ouvriers affectés à la démolition et au re-
van asbesthoudende materialen. trait de l'asbeste ou de matériaux contenant de
l'asbeste.
Voor zover aan bovenvermelde eisen is voldaan, Sont notamment exercés par des ouvriers de la caté-
worden onder meer volgende taken en beroepen gorie III, pour autant que soient remplies les condi-
door arbeiders van de categorie Hl uitgeoefend: tions formulées ci-dessus, les fonctions et métiers
suivants:
```

### pc124-cao-2014-06-12-worker-categories p-7207cce3b408a1f752c3ca3c (cited by lk-97bd6450-8ae7-420f-bd35-e9bff2754e74, lk-ef249b10-115b-424c-9502-a48d47669865)

```text
stuurders van de andere vrachtwagens worden even- camions sont également assimilés à des ouvriers de
eens gelijkgesteld met arbeiders van de categorie III la catégorie III s'ils possèdent une expérience de 3
als zij ten minste 3 jaren ervaring hebben. ans au moins.
Arbeiderscategorieën — CAO — 12/06/2014 — CCT — Catégories d'ouvriers — 4
```

### pc124-cao-2014-06-12-worker-categories p-329bf2281c057d8c08e6b249 (cited by lk-97bd6450-8ae7-420f-bd35-e9bff2754e74, lk-ef249b10-115b-424c-9502-a48d47669865)

```text
Artikel 9. Categorie IV Article 9. Catégorie IV
Tot de categorie IV behoren de arbeiders wier be- Appartiennent à la catégorie IV, les ouvriers possé-
roepsbekwaamheid kennelijk hoger ligt dan die van dant des aptitudes nettement supérieures à celles
de arbeiders van categorie III. des ouvriers de la catégorie III.
Hun aantal ten opzichte van het totaal der arbeiders Leur nombre par rapport à l'effectif total peut varier
kan varièren naar gelang van de beschouwde beroe- suivant les' métiers en cause, entre autres:
pen, onder meer:
a) in de ruwbouwondernemingen kan het aantal ar- a) dans les entreprises de gros oeuvre, le nombre
beiders van de categorie IV de verhouding van één d'ouvriers de la catégorie IV peut excéder la pro-
op vijf tewerkgestelde arbeiders overtreffen, onge- portion d'un ouvrier par tranche de cinq ouvriers oc-
acht de beroepsbekwaamheid van deze laatsten. cupés, quelle que soit la qualification professionnelle
de ceux-ci.
De arbeiders die de onderstaande machines bestu- Toutefois, les ouvriers qui conduisent les engins
ren, dienen evenwel, wanneer deze machines een mentionnés ci-après, dès lors que ces engins dé-
vermogen ontwikkelen van minstens 50 PK, het loon veloppent une puissance de 50 CV au moins, ont à
van de arbeider van categorie IV te krijgen, als zij recevoir le salaire de l'ouvrier de la catégorie IV s'ils
minstens twee jaar praktijk hebben (de praktijk- ont une expérience pratique de deux années au
periode wordt tot één jaar teruggebracht voor arbei- moins (cette période de pratique est réduite à un an
ders die in centra voor bestuurders van machines pour les ouvriers ayant terminé avec succès les
van burgerlijke bouwkunde erkend door het Fonds cours d'un cycle de formation ou de formation accé-
```

### pc124-cao-2014-06-12-worker-categories p-2141938c9f7229aa9628aa59 (cited by lk-97bd6450-8ae7-420f-bd35-e9bff2754e74)

```text
voor Vakopleiding voor het Bouwbedrijf, met succes lérée dans les centres pour conducteurs d'engins de
vakcursussen of cursussen voor versnelde beroeps- génie civil agréés par le Fonds de Formation profes-
opleiding hebben gevolgd): sionnelle de la Construction):
- asfaltgietmachines met doseerinrichting en silos; - asphalt-plants avec prédoseur et silos;
- drukwalsen op ballast banden, motorisch aange- - compacteurs sur pneus à ballaster, automoteurs
dreven of gesleept; ou à tracter;
- dieseldumpers; - dumpers diesel;
- emmergraafmachines op rupsbanden, diesel of - excavateurs à godets sur chenilles, diesel ou
elektrisch; électriques;
- portaalkranen; - grues-portique;
- torenkranen met een minimumcapaciteit van - grues-tour d'une capacité minimum de 50 ton-
50 ton/m; nes/mètre;
- wegenschaafmachines voor koolwaterstofverhar- - machines racleuses pour revêtement hydrocarbo-
dingen; né;
- dieselmotorscrapers met 2 of 3 assen, zelfladers, - motor-scrapers diesel à 2 ou 3 essieux, autochar-
diesel of elektrisch; geurs, diesel-électriques;
- nivelleermachines met dieselmotor; - niveleuses automotrices diesel;
- lepelexcavatoren, grijpers of draglines, op rups- - pelles mécaniques, excavateurs à grappin ou
banden, elektrisch, diesel of dieselelektrisch; draglines, sur chenilles, électriques, diesel ou die-
sel-électrique;
```

### pc124-cao-2014-06-12-worker-categories p-f7c24ccf32523a0794b6c081 (context by lk-97bd6450-8ae7-420f-bd35-e9bff2754e74)

```text
Artikel 12. Alleen de werkgever oordeelt de graad Article 12. Il appartient au seul employeur d'appré-
van beroepsbekwaamheid van ieder bij hem in dienst cier le degré de qualification professionnelle de cha-
zijnde arbeider. De werkgever bepaalt ook het hier- que ouvrier qu'il occupe. C'est également l'employeur
mee overeenstemmende loon op grond van de qui fixe la rémunération correspondante d'après les
schaal der regelingslonen. taux du barème conventionnel.
Hoofdstuk 4- Lager leidinggevend Chapitre 4- Personnel subalterne de
personeel maîtrise
```

### pc124-cao-2014-06-12-worker-categories p-0b3f3f55c4cf977d0fece055 (cited by lk-97bd6450-8ae7-420f-bd35-e9bff2754e74)

```text
Artikel 13. De meestergasten Article 13. Les contremaîtres
De arbeider die blijk geeft van zijn vakbekwaamheid L'ouvrier qui justifie de sa capacité professionnelle et
en de functie van meestergast uitoefent, heeft recht exerce la fonction de contremaître a droit à un salaire
op een uurloon dat ten minste 20% hoger ligt dan het horaire dépassant d'au moins 20% le salaire de l'ou-
loon van de arbeider van de categorie IV. vrier de la catégorie IV.
Deze vakbekwaamheid wordt beoordeeld in het licht Cette capacité professionnelle est appréciée par ré-
van de kwaliteiten die normaliter van een ais "mees- férence aux qualités pouvant être normalement at-
tergast" aangeduide arbeider mogen yen/vacht wor- tendues de l'ouvrier dénommé "contremaître", et no-
den, inzonderheid: tamment:
- technische en praktische kennis nodig voor het - connaissances techniques et pratiques nécessai-
organiseren, het leiden en coôrdineren van het res pour organiser, diriger et coordonner le travail
werk van verschillende arbeidersploegen; de plusieurs équipes d'ouvriers;
rekening houdend met de vanwege zijn chef ont- compte tenu des directives reçues de son supé-
vangen richtlijnen in staat zijn om persoonlijk de rieur, être en mesure de résoudre personnelle-
daaruit voortvloeiende uitvoeringsmoeilijkheden ment les difficultés d'exécution qui en résultent;
op te lossen;
de verantwoordelijkheid op zich nemen voor de assumer la responsabilité de la bonne exécution
goede uitvoering van de werken die door het on- des ouvrages réalisés par le personnel placé sous
der zijn gezag gestelde personeel worden ver- son autorité.
richt.
```

### pc124-cao-2014-06-12-worker-categories p-eb71579dab24306c596eab3f (context by lk-97bd6450-8ae7-420f-bd35-e9bff2754e74)

```text
Arbeiderscategorieên — CAO — 12/06/2014 — CCT — Catégories d'ouvriers —9
...feede/e" ..efeilier.e.e.OEMffeeffffeeleMeNgWeee,
SY ./.4.ffeeffle Me:Z.7 /Are
```

### pc124-worker-categories-cao-binding-2015-04-10 p-56365ba80b77603adfd856eb (context by lk-97bd6450-8ae7-420f-bd35-e9bff2754e74, lk-ef249b10-115b-424c-9502-a48d47669865)

```text
Art. 8. La présente convention collective de travail entre en vigueur Art. 8. Deze collectieve arbeidsovereenkomst treedt in werking op
le 1er juillet 2014 et remplace les chapitres XI, XIV, XVI et XVII de la 1 juli 2014 en vervangt de hoofdstukken XI, XIV, XVI en XVII van de
convention collective de travail du 13 octobre 2011 relative aux collectieve arbeidsovereenkomst van 13 oktober 2011 betreffende de
conditions de travail (numéro d’enregistrement : 106851/CO/124). arbeidsvoorwaarden (registratienummer : 106851/CO/124).
Elle est conclue pour une durée indéterminée, étant entendu qu’elle Zij wordt gesloten voor een onbepaalde tijd met dien verstande dat
peut, en tout temps, être mise en concordance avec les dispositions ze te allen tijde kan worden aangepast aan bepalingen van andere in het
d’autres conventions collectives de travail conclues au sein de la Paritair Comité voor het bouwbedrijf gesloten collectieve arbeids-
Commission paritaire de la construction. overeenkomsten.
Elle peut être dénoncée par une des parties, moyennant un préavis de Zij kan door één der partijen worden opgezegd met in achtneming
six mois. La dénonciation est signifiée par lettre recommandée, adressée van een opzeggingstermijn van zes maanden. De opzegging wordt
au président de la Commission paritaire de la construction. betekend bij aangetekend schrijven, gericht aan de voorzitter van het
Paritair Comité voor het bouwbedrijf.
Vu pour être annexé à l’arrêté royal du 10 avril 2015. Gezien om te worden gevoegd bij het koninklijk besluit van
10 april 2015.
Le Ministre de l’Emploi, De Minister van Werk,
K. PEETERS K. PEETERS
*
SERVICE PUBLIC FEDERAL EMPLOI, FEDERALE OVERHEIDSDIENST WERKGELEGENHEID,
TRAVAIL ET CONCERTATION SOCIALE ARBEID EN SOCIAAL OVERLEG
[2015/201228] [2015/201228]
```

### pc124-worker-categories-cao-binding-2015-04-10 p-643781e84eff6d4a22698310 (cited by lk-97bd6450-8ae7-420f-bd35-e9bff2754e74, lk-ef249b10-115b-424c-9502-a48d47669865)

```text
10 AVRIL 2015. — Arrêté royal rendant obligatoire la convention 10 APRIL 2015. — Koninklijk besluit waarbij algemeen verbindend
collective de travail du 12 juin 2014, conclue au sein de la wordt verklaard de collectieve arbeidsovereenkomst van 12 juni 2014,
Commission paritaire de la construction, relative aux catégories gesloten in het Paritair Comité voor het bouwbedrijf, betreffende
d’ouvriers (1) de arbeiderscategorieën (1)
PHILIPPE, Roi des Belges, FILIP, Koning der Belgen,
A tous, présents et à venir, Salut. Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Vu la loi du 5 décembre 1968 sur les conventions collectives de travail Gelet op de wet van 5 december 1968 betreffende de collectieve
et les commissions paritaires, notamment l’article 28; arbeidsovereenkomsten en de paritaire comités, inzonderheid op
```

### pc124-worker-categories-cao-binding-2015-04-10 p-11b8609f9cb61900f1cfb7d0 (context by lk-97bd6450-8ae7-420f-bd35-e9bff2754e74, lk-ef249b10-115b-424c-9502-a48d47669865)

```text
artikel 28;
Vu la demande de la Commission paritaire de la construction; Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Sur la proposition du Ministre de l’Emploi, Op de voordracht van de Minister van Werk,
Nous avons arrêté et arrêtons : Hebben Wij besloten en besluiten Wij :
```

### pc124-worker-categories-cao-binding-2015-04-10 p-f027bc07e4321f64ce4aee15 (cited by lk-97bd6450-8ae7-420f-bd35-e9bff2754e74, lk-ef249b10-115b-424c-9502-a48d47669865)

```text
23728 MONITEUR BELGE — 29.04.2015 — BELGISCH STAATSBLAD
```

### pc124-worker-categories-cao-binding-2015-04-10 p-d2909e4e07183525c5114f89 (context by lk-97bd6450-8ae7-420f-bd35-e9bff2754e74, lk-ef249b10-115b-424c-9502-a48d47669865)

```text
Art. 7. L’employeur prend à sa charge les frais liés à la carte Art. 7. De werkgever neemt de kosten op zich die verbonden zijn
personnelle pour l’utilisation du tachygraphe. Si l’ouvrier concerné aan de persoonlijke kaart voor het gebruik van de tachograaf. Indien de
quitte volontairement l’entreprise ou est licencié pour motif grave dans betrokken arbeider binnen de 5 jaar de onderneming verlaat of
les 5 ans, il doit alors rembourser une partie de ces frais à l’employeur ontslagen wordt om dringende redenen, dan dient hij een deel van deze
(proportionnellement au temps écoulé). kost (pro rata temporis) terug te betalen.
CHAPITRE VI. — Durée de validité HOOFDSTUK VI. — Geldigheidsduur
```

### pc124-worker-categories-cao-binding-2015-04-10 p-efaeb3e59ae2406a53feeb19 (context by lk-97bd6450-8ae7-420f-bd35-e9bff2754e74, lk-ef249b10-115b-424c-9502-a48d47669865)

```text
Article 1er. Est rendue obligatoire la convention collective de travail Artikel 1. Algemeen verbindend wordt verklaard de als bijlage
du 12 juin 2014, reprise en annexe, conclue au sein de la Commission overgenomen collectieve arbeidsovereenkomst van 12 juni 2014, geslo-
paritaire de la construction, relative aux catégories d’ouvriers. ten in het Paritair Comité voor het bouwbedrijf, betreffende de
arbeiderscategorieën.
```

### pc124-worker-categories-cao-binding-2015-04-10 p-e0e0d220b057ce1e1d426af6 (cited by lk-97bd6450-8ae7-420f-bd35-e9bff2754e74, lk-ef249b10-115b-424c-9502-a48d47669865)

```text
Art. 2. Le ministre qui a l’Emploi dans ses attributions est chargé de Art. 2. De minister bevoegd voor Werk is belast met de uitvoering
l’exécution du présent arrêté. van dit besluit.
Donné à Bruxelles, le 10 avril 2015. Gegeven te Brussel, 10 april 2015.
PHILIPPE FILIP
Par le Roi : Van Koningswege :
Le Ministre de l’Emploi, De Minister van Werk,
K. PEETERS K. PEETERS
Note Nota
(1) Référence au Moniteur belge : (1) Verwijzing naar het Belgisch Staatsblad :
Loi du 5 décembre 1968, Moniteur belge du 15 janvier 1969. Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
MONITEUR BELGE — 29.04.2015 — BELGISCH STAATSBLAD 23729
Annexe Bijlage
Commission paritaire de la construction Paritair Comité voor het bouwbedrijf
Convention collective de travail du 12 juin 2014 Collectieve arbeidsovereenkomst van 12 juni 2014
Catégories d’ouvriers Arbeiderscategorieën
(Convention enregistrée le 25 septembre 2014 (Overeenkomst geregistreerd op 25 september 2014
sous le numéro 123570/CO/124) onder het nummer 123570/CO/124)
CHAPITRE Ier. — Champ d’application HOOFDSTUK I. — Toepassingsgebied
```

### pc124-worker-categories-cao-binding-2015-04-10 p-d5a322884fb004722f7e3360 (context by lk-97bd6450-8ae7-420f-bd35-e9bff2754e74, lk-ef249b10-115b-424c-9502-a48d47669865)

```text
Article 1er. La présente convention collective de travail s’applique Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing
aux employeurs des entreprises ressortissant à la Commission paritaire op de werkgevers van de ondernemingen die ressorteren onder het
de la construction et aux ouvriers qu’ils occupent. Paritair Comité voor het bouwbedrijf en op de arbeiders die zij
tewerkstellen.
On entend par ″ouvriers″ : les ouvriers et les ouvrières occupés en Onder ″arbeiders″ verstaat men : de arbeiders en arbeidsters tewerk-
vertu d’un contrat de travail d’ouvrier, visé à l’article 2 de la loi du gesteld krachtens een arbeidsovereenkomst voor werklieden, bedoeld
3 juillet 1978 relative aux contrats de travail. in artikel 2 van de wet van 3 juli 1978 betreffende de arbeidsovereen-
komsten.
```

### pc124-cao-2014-06-12-worker-categories p-3acc66e2a51a845db13ece8e (context by lk-97bd6450-8ae7-420f-bd35-e9bff2754e74, lk-ef249b10-115b-424c-9502-a48d47669865)

```text
- Algemene bouwwerken: asfaltwerkers; asfalthak- - Travaux généraux de construction: asphalteurs;
kers en asfalt-profielmeters van koolwaterstof- bétonneurs-spécialistes; boiseurs de galeries;
beton; bestuurders van mixer-wagen; bestuurders boute-feux; carreleurs; charpentiers; charpentiers-
van een voertuig met grindzuiger; betonpolijsters- coffreurs; conducteurs de camion-mixer; conduc-
special isten; betonwerkerspecialisten; bevloer- teurs de véhicule avec aspirateur de grenailles;
ders; bouwslopers-specialisten; bestuurders van couvreurs en ardoises ou en tuiles; cimentiers;
stamp- en trilmachines voor wegenwerken; bouw- débiteurs-appareilleurs de pierres opérant de m-
beeldhouwers; behangers; cementeerders; gidsen anière autonome selon plan; démolisseurs-spé-
van de bedienaar van grondwerkmachines; gips- cialistes; enrocheurs; ferrailleurs; forgerons, gui-
vormers en kartonneerders; glazenmakers voor des de l'opérateur d'engin de travaux de terrasse-
gewoon of kunstglas en spiegelplaatsers; heiers; ment; maçons; marbriers; menuisiers; menuisiers
ijzervlechters; kasseiers; lei- of pannendekkers; d'escaliers; menuisiers de volets mécaniques; mi-
leggers-nivelleerders van waterleidingen; loodgie- neurs; monteurs d'échafaudages; monteurs d'ins-
ters-zinkbewerkers; marmerhouwers, marmer- tallation d'aération; monteurs d'isolation thermi-
moeleerders en -plaatsers; metselaars; mijnleg- que; mosaïstes; mouleurs-cartonniers; mouleurs
gers; mijnontstekers; monteerders van verluch- de marbre; niveleurs-poseurs de rails; niveleurs-
tingsinstallaties; monteerders van thermische iso- poseurs de bordures pour les travaux routiers;
latie; mozaïekbewerkers; nivelleerders-spoorleg- niveleurs-poseurs de tuyaux d'égouts et d'ava-
gers; nivelleerders en leggers van kantstenen loirs; niveleurs-poseurs de conduites d'eau; pa-
voor wegenwerken; paklaagzetters; parketleg- veurs; peintres; piloteurs; placeurs de marbre;
```

### pc124-cao-2014-06-12-worker-categories p-816e27f930a336af4d77439a (cited by lk-97bd6450-8ae7-420f-bd35-e9bff2754e74, lk-ef249b10-115b-424c-9502-a48d47669865)

```text
gers; plafonneerders; putgravers-beschoeiers; plafonneurs; plombiers-zingueurs; polisseurs de
rioolkolkleggers-nivelleerders; rioolleggers-nivel- béton spécialisés; poseurs de dalles; poseurs de
leerders; rolluikmakers; smeden; schrijnwerkers; miroiterie; poseurs de parquets; préposés à la
steigermakers; schilders; steenhouwers van witte conduite de la dameuse ou vibreuse pour les tra-
of blauwe steen; tegelleggers; timmerlieden; tim- vaux routiers; puisatiers-blindeurs; ratisseurs et
merlieden-bekisters; timmerlieden voor galerijen; latteurs de béton hydrocarboné; rejointoyeurs;
trapmakers; voegers; wittesteenzagers; zelfstan- scieurs de pierre blanche; sculpteurs du bâtiment;
dig werkende zager-bereider van stenen volgens tailleurs de pierre blanche ou bleue; tapissiers; vi-
plan; triers; vitriers d'art;
- Werken in samengeperste lucht: sasmeester - Travaux dans l'air comprimé: chefs de sas (pour
(voor het versassen van personnel); aangestelden l'éclusage du personnel); opérateurs de l'érecteur;
voor de erektor; ringplaatsers; duikers; placeurs d'anneaux; scaphandriers;
- Allerlei: boorders (putten); kraanmannen; machi- - Divers: foreurs (puits); grutiers; machinistes d'en-
nisten van mechanische werktuigen; machinisten gins mécaniques; machinistes de locomotives;
van locomotieven; mecaniciens voor het onder- mécaniciens d'entretien, monteurs de paratonner-
houd; monteerders van pylonen; peilers; plaatsers res; monteurs de pylônes; sondeurs.
van bliksemafleiders.
De bestuurders van motorvoertuigen met een nuttig Les chauffeurs de véhicules automobiles de 18 ton-
draagvermogen van 18 ton en meer worden gelijk- nes et plus de charge utile sont assimilés à des ou-
gesteld met arbeiders van de categorie III. De be- vriers de la catégorie III. Les chauffeurs des autres
```

### pc124-worker-categories-cao-binding-2015-04-10 p-b256d3d1dc83811d2733949d (context by lk-97bd6450-8ae7-420f-bd35-e9bff2754e74, lk-ef249b10-115b-424c-9502-a48d47669865)

```text
autonome selon plan; démolisseurs-spécialistes; enrocheurs; fer- beeldhouwers; behangers; cementeerders; gidsen van de bedienaar van
railleurs; forgerons, guides de l’opérateur d’engin de travaux de grondwerkmachines; gipsvormers en kartonneerders; glazenmakers
terrassement; maçons; marbriers; menuisiers; menuisiers d’escaliers; voor gewoon of kunstglas en spiegelplaatsers; heiers; ijzervlechters;
menuisiers de volets mécaniques; mineurs; monteurs d’échafaudages; kasseiers; lei- of pannendekkers; leggers-nivelleerders van waterleidin-
monteurs d’installation d’aération; monteurs d’isolation thermique; gen; loodgieters-zinkbewerkers; marmerhouwers, marmermoeleerders
mosaïstes; mouleurs-cartonniers; mouleurs de marbre; niveleurs- en -plaatsers; metselaars; mijnleggers; mijnontstekers; monteerders van
poseurs de rails; niveleurs-poseurs de bordures pour les travaux verluchtingsinstallaties; monteerders van thermische isolatie; mozaïek-
routiers; niveleurs-poseurs de tuyaux d’égouts et d’avaloirs; niveleurs- bewerkers; nivelleerders-spoorleggers; nivelleerders en leggers van
poseurs de conduites d’eau; paveurs; peintres; piloteurs; placeurs de kantstenen voor wegenwerken; paklaagzetters; parketleggers; plafon-
marbre; plafonneurs; plombiers-zingueurs; polisseurs de béton spécia- neerders; putgravers-beschoeiers; rioolkolkleggers-nivelleerders;
lisés; poseurs de dalles; poseurs de miroiterie; poseurs de parquets; rioolleggers-nivelleerders; rolluikmakers; smeden; schrijnwerkers; stei-
préposés à la conduite de la dameuse ou vibreuse pour les travaux germakers; schilders; steenhouwers van witte of blauwe steen; tegel-
routiers; puisatiers-blindeurs; ratisseurs et latteurs de béton hydrocar- leggers; timmerlieden; timmerlieden-bekisters; timmerlieden voor gale-
boné; rejointoyeurs; scieurs de pierre blanche; sculpteurs du bâtiment; rijen; trapmakers; voegers; wittesteenzagers; zelfstandig werkende
tailleurs de pierre blanche ou bleue; tapissiers; vitriers; vitriers d’art; zager-bereider van stenen volgens plan;
- Travaux dans l’air comprimé : chefs de sas (pour l’éclusage du - Werken in samengeperste lucht : sasmeester (voor het versassen van
personnel); opérateurs de l’érecteur; placeurs d’anneaux; scaphan- personnel); aangestelden voor de erektor; ringplaatsers; duikers;
driers;
- Divers : foreurs (puits); grutiers; machinistes d’engins mécaniques; - Allerlei : boorders (putten); kraanmannen; machinisten van mecha-
machinistes de locomotives; mécaniciens d’entretien; monteurs de nische werktuigen; machinisten van locomotieven; mecaniciens voor
```

### pc124-worker-categories-cao-binding-2015-04-10 p-e66567acab60cdc8a8565a3b (cited by lk-97bd6450-8ae7-420f-bd35-e9bff2754e74, lk-ef249b10-115b-424c-9502-a48d47669865)

```text
paratonnerres; monteurs de pylônes; sondeurs. het onderhoud; monteerders van pylonen; peilers; plaatsers van
bliksemafleiders.
Les chauffeurs de véhicules automobiles de 18 tonnes et plus de De bestuurders van motorvoertuigen met een nuttig draagvermogen
charge utile sont assimilés à des ouvriers de la catégorie III. Les chauf- van 18 ton en meer worden gelijkgesteld met arbeiders van de
feurs des autres camions sont également assimilés à des ouvriers de la categorie III. De bestuurders van de andere vrachtwagens worden
catégorie III s’ils possèdent une expérience de 3 ans au moins. eveneens gelijkgesteld met arbeiders van de categorie III als zij ten
minste 3 jaar ervaring hebben.
MONITEUR BELGE — 29.04.2015 — BELGISCH STAATSBLAD 23731
```

### pc124-worker-categories-cao-binding-2015-04-10 p-ae9af0b546140dc8994fe9d5 (cited by lk-97bd6450-8ae7-420f-bd35-e9bff2754e74, lk-ef249b10-115b-424c-9502-a48d47669865)

```text
Art. 9. Catégorie IV. Art. 9. Categorie IV.
Appartiennent à la catégorie IV, les ouvriers possé- dant des Tot de categorie IV behoren de arbeiders wier beroepsbekwaamheid
aptitudes nettement supérieures à celles des ouvriers de la catégorie III. kennelijk hoger ligt dan die van de arbeiders van categorie III.
Leur nombre par rapport à l’effectif total peut varier suivant les Hun aantal ten opzichte van het totaal der arbeiders kan variëren
métiers en cause, entre autres : naar gelang van de beschouwde beroepen, onder meer :
a) dans les entreprises de gros œuvre, le nombre d’ouvriers de la a) in de ruwbouwondernemingen kan het aantal arbeiders van de
catégorie IV peut excéder la pro- portion d’un ouvrier par tranche de categorie IV de verhouding van één op vijf tewerkgestelde arbeiders
cinq ouvriers occupés, quelle que soit la qualification professionnelle de overtreffen, ongeacht de beroepsbekwaamheid van deze laatsten.
ceux-ci.
Toutefois, les ouvriers qui conduisent les engins mentionnés ci-après, De arbeiders die de onderstaande machines besturen, dienen even-
dès lors que ces engins développent une puissance de 50 CV au moins, wel, wanneer deze machines een vermogen ontwikkelen van minstens
ont à recevoir le salaire de l’ouvrier de la catégorie IV s’ils ont une 50 PK, het loon van de arbeider van categorie IV te krijgen, als zij
expérience pratique de deux années au moins (cette période de pratique minstens twee jaar praktijk hebben (de praktijkperiode wordt tot één
est réduite à un an pour les ouvriers ayant terminé avec succès les cours jaar teruggebracht voor arbeiders die in centra voor bestuurders van
d’un cycle de formation ou de formation accélérée dans les centres pour machines van burgerlijke bouwkunde erkend door het ″Fonds voor
conducteurs d’engins de génie civil agréés par le ″Fonds de formation vakopleiding voor het bouwbedrijf″, met succes vakcursussen of
professionnelle de la construction″) : cursussen voor versnelde beroepsopleiding hebben gevolgd) :
- asphalt-plants avec prédoseur et silos; - asfaltgietmachines met doseerinrichting en silo’s;
- compacteurs sur pneus à ballaster, automoteurs ou à tracter; - drukwalsen op ballast banden, motorisch aangedreven of gesleept;
- dumpers diesel; - dieseldumpers;
```

### pc124-cao-2014-06-12-worker-categories p-4e370e14ed6106bd58227574 (context by lk-97bd6450-8ae7-420f-bd35-e9bff2754e74)

```text
- lepelexcavatoren, grijpers of draglines op vracht- - pelles mécaniques, excavateurs à grappin ou
Arbeiderscategorien — CAO — 12/06/2014— CCT — Catégories d'ouvriers —5
Y
wagen gemonteerd; clraglines sur châssis-camion;
- hydraulische bediende lepelexcavatoren en graaf- - pelles mécaniques et excavateurs à commande
machines, op rupsbanden of op vrachtwagen ge- hydraulique sur chenilles ou sur châssis-camion;
monteerd;
- grondverplaatsers en dieselladers, op rupsbanden - pelleteuses et chargeurs diesel, sur chenilles ou
of luchtbanden; sur pneus;
- duwtractoren op luchtbanden; - pushers dozers sur pneus;
- dieselwalsrollen (type "driewieler" of "tandem") - rouleaux compresseurs diesel tricycles ou tandem
met gladde loopvlakken, motorisch aangedreven à bandages lisses, vibrants à bandages lisses au-
trilwalsen met gladde loopvlakken; tomoteurs;
- trekkers op rupsbanden uitgerust met hydraulisch - tracteurs sur chenilles équipés avec angledozer
bediende angledozer of bulldozer, diesel, met ou bulldozer à commande hydraulique, diesel, à
handbediende of automatische overbrenging; transmission mécanique ou power shift;
- trilafwerkmachines met effenaar voor beton- - vibro-finisseuses avec correcteur pour routes en
wegen; béton;
- trilafwerkmachines voor koolwaterstofverhardin- vibro-finisseuses pour revêtements hydrocarbo-
gen, met of zonder toevoerband, met of zonder nés, avec et sans tapis d'alimentation, avec et
```

### pc124-worker-categories-cao-binding-2015-04-10 p-66cde40cb009c8bfec8c7e1c (context by lk-97bd6450-8ae7-420f-bd35-e9bff2754e74, lk-ef249b10-115b-424c-9502-a48d47669865)

```text
- excavateurs à godets sur chenilles, diesel ou électriques; - emmergraafmachines op rupsbanden, diesel of elektrisch;
- grues-portique; - portaalkranen;
- grues-tour d’une capacité minimum de 50 tonnes/mètre; - torenkranen met een minimumcapaciteit van 50 ton/meter;
- machines racleuses pour revêtement hydrocarboné; - wegenschaafmachines voor koolwaterstofverhardingen;
- motor-scrapers diesel à 2 ou 3 essieux, autochargeurs, diesel- - dieselmotorscrapers met 2 of 3 assen, zelfladers, diesel of elektrisch;
électriques;
- niveleuses automotrices diesel; - nivelleermachines met dieselmotor;
- pelles mécaniques, excavateurs à grappin ou draglines, sur - lepelexcavatoren, grijpers of draglines, op rupsbanden, elektrisch,
chenilles, électriques, diesel ou die- sel-électrique; diesel of dieselelektrisch;
- pelles mécaniques, excavateurs à grappin ou draglines sur châssis- - lepelexcavatoren, grijpers of draglines op vrachtwagen gemonteerd;
camion;
- pelles mécaniques et excavateurs à commande hydraulique sur - hydraulische bediende lepelexcavatoren en graaf- machines, op
chenilles ou sur châssis-camion; rupsbanden of op vrachtwagen ge- monteerd;
- pelleteuses et chargeurs diesel, sur chenilles ou sur pneus; - grondverplaatsers en dieselladers, op rupsbanden of luchtbanden;
- pushers dozers sur pneus; - duwtractoren op luchtbanden;
- rouleaux compresseurs diesel tricycles ou tandem à bandages lisses, - dieselwalsrollen (type ″driewieler″ of ″tandem″) met gladde
vibrants à bandages lisses automoteurs; loopvlakken, motorisch aangedreven trilwalsen met gladde loop-
vlakken;
- tracteurs sur chenilles équipés avec angledozer ou bulldozer à - trekkers op rupsbanden uitgerust met hydraulisch bediende
commande hydraulique, diesel, à transmission mécanique ou power angledozer of bulldozer, diesel, met handbediende of automatische
```

### programme-act-2026 p-f213934d6810efc081cd4681 (cited by lk-97bd6450-8ae7-420f-bd35-e9bff2754e74)

```text
Art. 58. De bepalingen van dit hoofdstuk zijn van toepassing op de personen bedoeld in artikel 57 wiens referteloon het bedrag van 4000 euro overschrijdt.
Om de in het eerste lid bedoelde overschrijding te bepalen, wordt het referteloon beoordeeld op het moment waarop het indexeringsmechanisme wordt toegepast.
Dit hoofdstuk is eveneens van toepassing op de loonschalen, bedragen en barema's vastgesteld op sectoraal of ondernemingsniveau Binnen sectoren en ondernemingen die onder het toepassingsgebied van de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités vallen.
```

### programme-act-2026 p-4706fdcae1579d7590d21e03 (cited by lk-97bd6450-8ae7-420f-bd35-e9bff2754e74)

```text
Art. 59. § 1. Vanaf 1 juni 2026 hebben de wettelijke, reglementaire en statutaire bepalingen evenals de bedingen van de individuele en collectieve arbeidsovereenkomsten en eenzijdige beslissingen, die voorzien in de koppeling van de baremieke en reële basislonen aan een indexeringsmechanisme, slechts uitwerking ten belope van 2 procent van het referteloon begrensd tot een bedrag van 4000 euro.
Het in het eerste lid vastgestelde grensbedrag van 4000 euro is een vast bedrag dat gedurende de eerste matigingsperiode niet wordt geïndexeerd.
§ 2. Het effect van de loonmatiging bestaat, per werknemer, in het verschil tussen:
1° het loon dat de werknemer zou hebben ontvangen indien geen loonmatiging was toegepast verhoogd met de daarop verschuldigde globale werkgeversbijdrage; en
2° het overeenkomstig paragraaf 1 gematigde loon verschuldigd aan de werknemer, verhoogd met de daarop verschuldigde globale werkgeversbijdrage.
§ 3. Het in paragraaf 2 bedoelde effect van de loonmatiging wordt geacht te zijn bereikt op het ogenblik waarop het referteloon van de betrokken werknemer, zonder toepassing van de loonmatiging, door de optelling van de indexpercentages die sinds de aanvang van de matigingsperiode van toepassing zijn, zou zijn geïndexeerd tot een totaal van 2 procent.
§ 4. Indien op het in paragraaf 3 bedoelde ogenblik het reële cumulatieve indexpercentage, hoger is dan 2 procent, wordt het volledige referteloon geïndexeerd ten belope van het verschil tussen dit reële indexeringspercentage en 2 procent.
§ 5. Vanaf het ogenblik waarop het effect van de loonmatiging overeenkomstig paragrafen 2 en 3 is bereikt, hebben de in paragraaf 1 bedoelde indexeringsmechanismen opnieuw volledige uitwerking.
De volgende indexaanpassingen geschieden op basis van de lonen, geïndexeerd overeenkomstig de bepalingen van dit hoofdstuk.
§ 6. Het referteloon van de personen bedoeld in artikel 57 die in dienst zijn getreden na de aanvangsdatum van de eerste matigingsperiode, wordt geacht de indexaanpassingen te hebben ondergaan vanaf de aanvangsdatum van de eerste matigingsperiode.
```

### programme-act-2026 p-d42c6588c92330adc657a591 (context by lk-97bd6450-8ae7-420f-bd35-e9bff2754e74)

```text
Art. 60. § 1. Vanaf 1 januari 2028 hebben de wettelijke, reglementaire en statutaire bepalingen evenals de bedingen van de individuele en collectieve arbeidsovereenkomsten en eenzijdige beslissingen, die voorzien in een koppeling van de baremieke en reële basislonen aan een indexeringsmechanisme, slechts uitwerking ten belope van 2 procent van het referteloon begrensd tot een bedrag van 4000 euro.
Op de eerste dag van de tweede matigingsperiode wordt het in het eerste lid en het in artikel 58, eerste lid, bedoelde grensbedrag van 4000 euro, gekoppeld aan de spilindex die van kracht is op 1 juni 2026 en wordt het geïndexeerd overeenkomstig de bepalingen van de wet van 2 augustus 1971 houdende inrichting van een stelsel waarbij de wedden, lonen, pensioenen, toelagen en tegemoetkomingen ten laste van de openbare schatkist, sommige sociale uitkeringen, de bezoldigingsgrenzen waarmee rekening dient gehouden bij de berekening van sommige bijdragen van de sociale zekerheid der arbeiders, alsmede de verplichtingen op sociaal gebied opgelegd aan de zelfstandigen, aan het indexcijfer van de consumptieprijzen worden gekoppeld.
Het overeenkomstig het eerste en tweede lid vastgestelde grensbedrag betreft een vast bedrag dat gedurende de tweede matigingsperiode niet wordt geïndexeerd.
§ 2. Het effect van de loonmatiging bestaat, per werknemer in het verschil tussen:
1° het loon dat de werknemer zou hebben ontvangen indien geen loonmatiging was toegepast verhoogd met de daarop verschuldigde globale werkgeversbijdrage; en
2° het overeenkomstig paragraaf 1 gematigd loon verschuldigd aan de werknemer, verhoogd met de daarop verschuldigde globale werkgeversbijdrage.
§ 3. Het in paragraaf 2 bedoelde effect van de loonmatiging wordt geacht te zijn bereikt op het ogenblik waarop het referteloon van de betrokken werknemer, zonder toepassing van de loonmatiging, door de optelling van de indexpercentages die sinds de aanvang van de matigingsperiode van toepassing zijn, zou zijn geïndexeerd tot een totaal van 2 procent.
§ 4. Indien op het in paragraaf 3 bedoelde ogenblik het reële cumulatieve indexpercentage hoger is dan 2 procent, wordt het volledige referteloon geïndexeerd ten belope van het verschil tussen dit reële indexpercentage en 2 procent.
§ 5. Vanaf het ogenblik waarop het effect van de loonmatiging overeenkomstig paragrafen 2 en 3 is bereikt, hebben de in paragraaf 1 bedoelde indexeringsmechanismen opnieuw volledige uitwerking.
De volgende indexaanpassingen geschieden op basis van de lonen, geïndexeerd overeenkomstig de bepalingen van dit hoofdstuk.
§ 6. Het referteloon van de in artikel 57 bedoelde personen die na 1 januari 2028 in dienst zijn getreden bij betreffende werkgever, wordt geacht de indexaanpassingen te hebben ondergaan vanaf de aanvang van de tweede matigingsperiode op 1 januari 2028.
§ 7. Wanneer het in artikel 59 beoogde matigingseffect nog niet op 1 januari 2028 werd bereikt voor alle lonen waarop een indexmechanisme van toepassing is, dan wordt de in dit artikel vermelde datum van 1 januari 2028, bij een besluit vastgesteld na overleg in de Ministerraad, telkens vervangen door de datum vastgesteld door de Koning.
```

### programme-act-2026 p-92c633ae72c8adfefd68aa51 (context by lk-97bd6450-8ae7-420f-bd35-e9bff2754e74)

```text
§ 4. De Koning kan het toepassingsgebied van deze bepaling nader bepalen bij een besluit vastgesteld na overleg in de Ministerraad.
```

### programme-act-2026 p-7112f73158e086df0f18ea08 (context by lk-97bd6450-8ae7-420f-bd35-e9bff2754e74)

```text
Art. 55. In dezelfde wet wordt een artikel 28/1 ingevoegd, luidende:
"Art. 28/1. In afwijking van artikel 22 worden de in bewaring gegeven goederen waarvan de in artikel 22, eerste lid, 1° en 2° bedoelde verjaringstermijnen op het moment van de inwerkingtreding van dit artikel zijn verstreken, onmiddellijk aan de Schatkist toegewezen.".
TITEL 3. - Maatregelen met betrekking tot de index
HOOFDSTUK 1. - Loonmatiging door tijdelijke beperking van de aanpassing van de lonen overeenkomstig een indexeringsmechanisme
```

### programme-act-2026 p-da9119f4a57261d0a5799a49 (cited by lk-97bd6450-8ae7-420f-bd35-e9bff2754e74)

```text
Art. 56. Voor de toepassing van dit hoofdstuk wordt verstaan onder:
1° referteloon: het geïndexeerd vast baremiek maandelijks basisloon of, in voorkomend geval, het geïndexeerd contractueel maandelijks basisloon uitgedrukt op voltijdse basis.
Het in het eerste lid, 1°, bedoelde referteloon wordt bepaald op basis van het geïndexeerd contractueel basisloon wanneer geen baremiek basisloon werd vastgesteld of wanneer het contractueel loon hoger is dan het baremiek basisloon.
Het in het eerste lid, 1°, bedoelde referteloon wordt voor deeltijdse werknemers bepaald door het deeltijds loon overeenkomstig de tewerkstellingsbreuk om te rekenen naar voltijdse basis.
Het in het eerste lid, 1°, bedoelde referteloon wordt voor werknemers voor wie het basisloon wordt uitgedrukt als uurloon, bepaald door het uurloon te vermenigvuldigen met de voltijdse wekelijkse arbeidsduur voor de functie, vermenigvuldigd met dertien en gedeeld door drie.
Voor werknemers van wie het basisloon wordt uitgedrukt als dagloon wordt het maandloon in een vijfdagenweek bepaald door het dagloon te vermenigvuldigen met vijfenzestig en te delen door drie.
2° tewerkstellingsbreuk: de verhouding tussen het gemiddeld aantal uren per week gedurende dewelke de werknemer geacht wordt arbeid te verrichten en het gemiddeld aantal uren per week gedurende dewelke de maatpersoon geacht wordt deze arbeid te verrichten;
3° globale werkgeversbijdrage: de som van de basiswerkgeversbijdrage bedoeld in artikel 38, § 3, eerste lid, 1°, 2° of 3°, van de wet van 29 juni 1981 houdende de algemene beginselen van de sociale zekerheid voor werknemers, en de loonmatigingsbijdrage bedoeld in artikel 38, § 3bis, van dezelfde wet;
4° eerste matigingsperiode: periode die aanvangt op 1 juni 2026 en eindigt op de dag waarop het in artikel 59 beoogde matigingseffect werd bereikt voor alle lonen waarop een indexeringsmechanisme van toepassing is, zoals vastgesteld door de Koning bij een besluit vastgesteld na overleg in de Ministerraad;
5° tweede matigingsperiode: periode die aanvangt op 1 januari 2028 of op de dag vastgesteld door de Koning in toepassing van artikel 60, § 7, en die eindigt op de dag waarop het in artikel 60 beoogde matigingseffect werd bereikt voor alle lonen waarop een indexeringsmechanisme van toepassing is, zoals vastgesteld door de Koning bij een besluit vastgesteld na overleg in de Ministerraad.
```

### programme-act-2026 p-385220488e8a6cbcf6a31f8f (context by lk-97bd6450-8ae7-420f-bd35-e9bff2754e74)

```text
Art. 57. § 1. De bepalingen van dit hoofdstuk zijn van toepassing op de werknemers en de werkgevers verbonden door een arbeidsovereenkomst en op de hiermee gelijkgestelde personen als bedoeld in de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders en diens uitvoeringsbesluiten.
§ 2. De bepalingen van dit hoofdstuk zijn eveneens van toepassing op de in vast verband benoemde, stagedoende, contractuele en hulppersoneelsleden van de werkgevers van de publieke sector, met name:
1° de administraties en andere diensten van de federale overheid, met inbegrip van het Ministerie van Defensie, de federale politie, de rechterlijke macht, de Raad van State en het Grondwettelijk Hof;
2° de instellingen van openbaar nut en de openbare instellingen onderworpen aan het toezicht van de federale overheid;
3° de autonome overheidsbedrijven die vallen onder het toepassingsgebied van de wet van 21 maart 1991 betreffende de hervorming van sommige economische overheidsbedrijven en HR Rail;
4° de administraties en andere diensten van de Gemeenschappen en de Gewesten;
5° de instellingen van openbaar nut en de openbare instellingen onderworpen aan het toezicht van de gemeenschappen en de gewesten, de Gemeenschappelijke Gemeenschapscommissie, de Vlaamse Gemeenschapscommissie en de Franse Gemeenschapscommissie;
6° de administraties en diensten van de provincies en gemeenten, evenals de instellingen van openbaar nut en publiekrechtelijke verenigingen onderworpen aan hun toezicht of voogdij, de agglomeraties en federaties van gemeenten en van elke publiekrechtelijke rechtspersoon opgericht en ingericht door of krachtens een wet, een decreet of een ordonnantie;
7° de door de gemeenschappen of de federale overheid gesubsidieerde officiële en vrije onderwijsinrichtingen, met daarin begrepen het universitair onderwijs en de door de gemeenschappen gesubsidieerde officiële en vrije psycho-medico-sociale centra;
8° de verenigingen van openbare besturen of gemengde economie, de verenigingen zonder winstoogmerk en de instellingen van openbaar nut in wiens oprichting of beheer een overwicht van de openbare overheid aanwezig is;
9° de lokale politie;
10° de administratieve rechtscolleges ingesteld krachtens artikel 161 van de Grondwet;
11° de wetgevende vergaderingen en de diensten die ervan afhangen behoudens andersluidende wettelijke, reglementaire of statutaire bepalingen die voorzien in een meer verregaande beperking van de indexering.
§ 3. De bepalingen van dit hoofdstuk zijn eveneens van toepassing op:
1° de ministers en Staatssecretarissen behoudens andersluidende wettelijke, reglementaire of statutaire bepalingen die voorzien in een meer verregaande beperking van de indexering, de magistraten van de hoven en rechtbanken en van de Raad van State, de leden van het Rekenhof en het Grondwettelijk Hof en van de Vaste Comités van toezicht op de politie- en inlichtingendiensten;
2° de Gemeenschaps- en Gewestministers, de gewestelijke Staatssecretarissen behoudens andersluidende wettelijke, reglementaire of statutaire bepalingen die voorzien in een meer verregaande beperking van de indexering;
3° de bedienaars van erkende erediensten en de lekenraadgevers die op de begroting van een ministerieel departement zijn ingeschreven;
4° de provinciegouverneurs, de vice-gouverneur van Brabant, de leden van de bestendige deputaties, de arrondissementscommissarissen, en adjunct-arrondissementscommissarissen, de provinciale griffiers, de gewestelijke ontvangers, de burgemeesters en de schepenen, de voorzitters van de Raden voor maatschappelijk welzijn en op het geheel der mandatarissen die genieten van een wedde ten laste van de in paragraaf 2, 2°, 3°, 4° en 6° bedoelde rechtspersonen;
5° de leden van de raad van bestuur, het beheerscomité en andere beheersorganen van de in paragraaf 2, 2°, 3°, 5°, 6° en 8° bedoelde rechtspersonen;
6° de werknemers, werkgevers en hiermee gelijkgestelde personen die onder het toepassingsgebied vallen van de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, voor zover zij niet reeds door de paragrafen 1 tot 3, 1° tot 5°, zijn omvat.
```

### programme-act-2026 p-b6ccf84820ed6d103e96b3a9 (cited by lk-97bd6450-8ae7-420f-bd35-e9bff2754e74)

```text
Art. 61. De in artikel 57 bedoelde werkgevers worden voor de toepassing van dit hoofdstuk geacht de wettelijke en reglementaire bepalingen, evenals de bedingen van de individuele en collectieve arbeidsovereenkomsten, waardoor baremieke en reële basislonen gekoppeld worden aan een indexmechanisme, toe te passen overeenkomstig de bepalingen van deze wet. Elk tegenstrijdig beding wordt als niet-bestaande beschouwd.
```

### programme-act-2026 p-385d25ca99d1d9232e71ebd3 (context by lk-97bd6450-8ae7-420f-bd35-e9bff2754e74)

```text
Art. 62. De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, de nadere regels en voorwaarden voor de loonmatiging bepalen.
```

### pc124-worker-categories-cao-binding-2015-04-10 p-0fc211e347dba439be36ab2a (context by lk-97bd6450-8ae7-420f-bd35-e9bff2754e74, lk-ef249b10-115b-424c-9502-a48d47669865)

```text
Art. 12. Il appartient au seul employeur d’apprécier le degré de Art. 12. Alleen de werkgever oordeelt de graad van beroepsbekwaam-
qualification professionnelle de chaque ouvrier qu’il occupe. C’est éga- heid van ieder bij hem in dienst zijnde arbeider. De werkgever bepaalt
lement l’employeur qui fixe la rémunération correspondante d’après les ook het hier- mee overeenstemmende loon op grond van de schaal der
taux du barème conventionnel. regelingslonen.
CHAPITRE IV. — Personnel subalterne de maîtrise HOOFDSTUK IV. — Lager leidinggevend personeel
```

### pc124-worker-categories-cao-binding-2015-04-10 p-4962b864d41cbe12267d8ccc (cited by lk-97bd6450-8ae7-420f-bd35-e9bff2754e74)

```text
Art. 13. Les contremaîtres. Art. 13. De meestergasten.
L’ouvrier qui justifie de sa capacité professionnelle et exerce la De arbeider die blijk geeft van zijn vakbekwaamheid en de functie
fonction de contremaître a droit à un salaire horaire dépassant d’au van meestergast uitoefent, heeft recht op een uurloon dat ten minste
moins 20 p.c. le salaire de l’ouvrier de la catégorie IV. 20 pct. hoger ligt dan het loon van de arbeider van de categorie IV.
Cette capacité professionnelle est appréciée par référence aux Deze vakbekwaamheid wordt beoordeeld in het licht van de
qualités pouvant être normalement attendues de l’ouvrier dénommé kwaliteiten die normaliter van een als ″meestergast″ aangeduide
″contremaître″, et notamment : arbeider mogen verwacht worden, inzonderheid :
- connaissances techniques et pratiques nécessaires pour organiser, - technische en praktische kennis nodig voor het organiseren, het
diriger et coordonner le travail de plusieurs équipes d’ouvriers; leiden en coördineren van het werk van verschillende arbeiders-
ploegen;
- compte tenu des directives reçues de son supérieur, être en mesure - rekening houdend met de vanwege zijn chef ontvangen richtlijnen
de résoudre personnellement les difficultés d’exécution qui en résultent; in staat zijn om persoonlijk de daaruit voortvloeiende uitvoeringsmoei-
lijkheden op te lossen;
- assumer la responsabilité de la bonne exécution des ouvrages - de verantwoordelijkheid op zich nemen voor de goede uitvoering
réalisés par le personnel placé sous son autorité. van de werken die door het onder zijn gezag gestelde personeel worden
verricht.
```

### pc124-worker-categories-cao-binding-2015-04-10 p-0f1e3e103e7956f293c9072e (cited by lk-97bd6450-8ae7-420f-bd35-e9bff2754e74, lk-ef249b10-115b-424c-9502-a48d47669865)

```text
shift; overbrenging;
- vibro-finisseuses avec correcteur pour routes en béton; - trilafwerkmachines met effenaar voor betonwegen;
- vibro-finisseuses pour revêtements hydrocarbonés, avec et sans - trilafwerkmachines voor koolwatersofverhardingen, met of zonder
tapis d’alimentation, avec et sans trémie; toevoerband, met of zonder laadtrechter;
- vibro-finisseuses pour routes en béton de ciment. - trilafwerkmachines voor cementbetonwegen.
Sont également considérés comme des ouvriers de la catégorie IV : Worden eveneens beschouwd als arbeiders van de categorie IV :
- ouvriers polyvalents; - polyvalente arbeiders;
- fumistes; - ovenmetsers;
- les conducteurs de grue sur pneus dont les pneus sont indispen- - de bestuurders van kranen op luchtbanden waarvan de lucht-
sables pour l’exécution de travaux sur chantier; banden noodzakelijk zijn voor de uitvoering van de werken op de
bouwplaats;
- les mécaniciens d’atelier travaillant soit en atelier, soit au dépannage - de werkhuismecaniciens werkzaam in het werkhuis of die herstel-
sur chantier; lingen uitvoeren op de bouwplaats;
- les mécaniciens capables d’entretenir et de réparer les véhicules, les - de mecaniciens die voertuigen kunnen onderhouden en herstellen,
soudeurs, les électriciens occupés dans les ateliers de réparation et de lassers, de elektriciens die tewerkgesteld zijn in de reparatie- en
d’entretien des entreprises ainsi que les électriciens-installateurs occu- onderhoudswerkplaatsen van de ondernemingen evenals de elektriciens-
pés par les entreprises du gros œuvre, qui participent à l’installation des installateurs die tewerkgesteld worden door de ruwbouwondernemin-
chantiers et à leur entretien, pour autant qu’ils répondent aux gen die meewerken aan de inrichting en het onderhoud van bouw-
conditions prescrites aux articles 9 et 10; plaatsen, voorzover zij voldoen aan de in de artikelen 9 en 10 gestelde
voorwaarden;
```

### pc124-worker-categories-cao-binding-2015-04-10 p-6707a7a4d48794e1501d1322 (cited by lk-97bd6450-8ae7-420f-bd35-e9bff2754e74, lk-ef249b10-115b-424c-9502-a48d47669865)

```text
- les opérateurs de goudronneuse sur camion avec rampe de - de bedienaars van teersproeimachines op vrachtwagen voor
répartition pour enduisage; bestrijking;
23732 MONITEUR BELGE — 29.04.2015 — BELGISCH STAATSBLAD
b) dans les entreprises s’occupant de la couverture des constructions, b) in de dakbedekkingsondernemingen kan het aantal arbeiders van
le nombre d’ouvriers de la catégorie IV peut excéder la proportion d’un de categorie IV de verhouding van één op drie tewerkgestelde
ouvrier par tranche de trois ouvriers occupés, quelle que soit la arbeiders overtreffen, ongeacht de beroepsbekwaamheid van deze
qualification professionnelle de ceux-ci; laatsten;
c) dans les entreprises s’occupant d’installations sanitaires, d’instal- c) in de ondernemingen voor het plaatsen van sanitaire installaties,
lations de chauffage au gaz, de plomberie et de zinguerie, le nombre gasverwarmingsinstallaties, de ondernemingen van lood- en zink-
d’ouvriers de la catégorie IV peut excéder la proportion d’un ouvrier bewerking, kan het aantal arbeiders van de categorie IV de verhouding
par tranche de quatre ouvriers occupés, quelle que soit la qualification van één op vier tewerkgestelde arbeiders overschrijden, ongeacht de
professionnelle de ceux-ci; beroepsbekwaamheid van deze laatsten;
d) dans les entreprises de carrelage : tous les ouvriers dénommés d) in de tegelzettersondernemingen, al de zogenaamde ″tegelplaatsers-
″carreleurs-poseurs de faïence″; plaatsers van gleiswerk″;
e) dans les entreprises s’occupant d’installations de chauffage central, e) in de ondernemingen voor het plaatsen van centrale verwarmingsin-
ventilation et tuyauterie industrielles : tous les monteurs-soudeurs; stallaties, nijverheidsventilatie en -leidingen : al de monteerders-lassers;
f) dans les entreprises s’occupant de plafonnage, cimentage, rejoin- f) in de ondernemingen voor stukadoors-, cement- en voegwerk en in
toyage et dans celles occupant des ornemanistes et staffeurs : les die waar ornemanisten en stafwerkers tewerkgesteld zijn : de geschoolde
ouvriers qualifiés dénommés ″plafonneurs-traceurs de moulures″ et arbeiders ″stukadoorsafschrijvers van lijstwerk″ en ″similistukadoors″
″plafonneurs de simili″. genaamd.
```

### pc124-worker-categories-cao-binding-2015-04-10 p-a8bfbbfc7c06081c7f3e16f7 (context by lk-97bd6450-8ae7-420f-bd35-e9bff2754e74, lk-ef249b10-115b-424c-9502-a48d47669865)

```text
Par ″traceur de moulures″ on entend : l’ouvrier capable de prendre Onder ″afschrijver van lijstwerk″ wordt verstaan : de arbeider die de
toutes les dispositions nécessaires pour tracer et exécuter lui-même des nodige bekwaamheid bezit om zelf het lijstwerk af te schrijven en uit te
moulures; voeren en hiertoe al het nodige te doen;
g) dans les entreprises de démolition et/ou de retrait d’asbeste ou de g) in de ondernemingen voor afbraak en/of verwijdering van asbest
matériaux contenant de l’asbeste : les ouvriers qui peuvent préparer le of van asbesthoudende materialen : de arbeiders die zelfstandig de
chantier d’une manière indépendante. werkplaats kunnen klaarmaken.
```

### pc124-cao-2014-06-12-working-time-organisation p-3ba6f49fd6a07bba27b9ac7d (context by lk-accad90c-c18d-4d1d-b9e5-b9cfd1d8ab5a)

```text
wanneer de vrije keuze van de arbeider niet wordt d'intervenir auprès de l'employeur si la liberté de
gerespecteerd, bij de werkgever tussen te komen. choix de l'ouvrier n'est pas respectée.
```

### pc124-cao-2014-06-12-working-time-organisation p-d447cf6b7daa9813f1402742 (cited by lk-accad90c-c18d-4d1d-b9e5-b9cfd1d8ab5a)

```text
Artikel 6 § 1. In uitvoering van artikel 26bis van de Article 6 § ler. En exécution de l'article 26bis de la
arbeidswet van 16 maart 1971, wordt de inhaalpe- loi du 16 mars 1971 sur le travail, la période de
riode voor de overschrijdingen van de arbeidsduur récupération des dépassements de la durée du
op één jaar gebracht. travail est portée à une année.
De inhaalperiode van één jaar wordt vastgesteld La période annuelle de récupération est fixée du
van 1 april tot 31 maart. 1 er avril au 31 mars.
```

### pc124-cao-2014-06-12-working-time-organisation p-806bca6eb584aedca571d9e1 (cited by lk-accad90c-c18d-4d1d-b9e5-b9cfd1d8ab5a)

```text
§ 2. In afwijking van paragraaf 1, wordt de § 2. Par dérogation au paragraphe 1 er, la période
inhaalperiode van één jaar vastgesteld van 1 juli tot annuelle de récupération est fixée du 1er juillet au
30 juni vbor de ondernemingen waarvan de 30 juin pour l'es entreprises dont l'activité consiste
activiteit bestaat uit het uitvoeren van: en l'exécution:
• het aanleggen van installaties voor verwar- • de travaux d'installation de chauffage, de
ming, luchtverversing en klimaatregeling; ventilation et de conditionnement d'air;
• het aanleggen van sanitaire installaties • de travaux d'installations sanitaires.
Afdelinq 1. Toetredinqsmodaliteiten Section 1. Modalités d'adhésion
```

### pc124-cao-2014-06-12-working-time-organisation p-45152e490aad215039e3c6a2 (context by lk-accad90c-c18d-4d1d-b9e5-b9cfd1d8ab5a)

```text
Artikel 7. § 1. De werkgever gebruikt, afhankelijk Article 7. § 1'. L'employeur utilise, selon le cas, le
van het geval, het toetredingsformulier met ais formulaire d'adhésion intitulé "acte d'adhésion" ou
opschrift "toetredingsakte" of "collectieve "convention collective d'adhésion", dont les
toetredingsovereenkomst" waarvan de modellen bij modèles sont joints en annexe à cette CCT.
deze overeenkomst zijn gevoegd
```

### labour-act-1971 p-e680b244339027f674172ea0 (cited by lk-accad90c-c18d-4d1d-b9e5-b9cfd1d8ab5a)

```text
Art. 26. <KBN225 07-12-1983,art. 5> § 1. De grenzen vastgesteld bij of krachtens de bepalingen van deze afdeling mogen door de werknemers van de onderneming overschreden worden voor het verrichten van :
1° arbeid om het hoofd te bieden aan een voorgekomen of dreigend ongeval;
2° dringende arbeid aan machines of materieel voor zover de uitvoering ervan buiten de arbeidsuren onontbeerlijk is om een ernstige belemmering van de normale werking van het bedrijf te voorkomen;
3° arbeid die door een onvoorziene noodzakelijkheid wordt vereist mits het voorafgaande akkoord van de vakbondsafvaardiging van de onderneming of indien men in de onmogelijkheid is om het akkoord te vragen, mits mededeling achteraf; de door de Koning aangewezen ambtenaar wordt in beide gevallen op de hoogte gebracht.
§ 2. De grenzen vastgesteld bij of krachtens de bepalingen van deze afdeling mogen worden overschreden voor de uitvoering voor rekening van een derde van :
1° arbeid om het hoofd te bieden aan een voorgekomen of dreigend ongeval;
2° dringende arbeid aan machines of materieel.
§ 3. De bepalingen van dit artikel doen geen afbreuk aan die van de artikelen 76 en 77 van de wetten op de mijnen, groeven en graverijen, gecoördineerd bij koninklijk besluit van 15 september 1919.
```

### labour-act-1971 p-121770d601780853e9c32a7a (cited by lk-accad90c-c18d-4d1d-b9e5-b9cfd1d8ab5a)

```text
Art. 26bis.<KBN 07-12-1983, art. 6> (§ 1. De overschrijdingen bedoeld in de artikelen 22, 1° en 2°, 23, 24, 25, en 26, § 1, 3°, en § 2, zijn enkel toegelaten op voorwaarde dat gedurende een periode van een trimester, gemiddeld niet langer dan 40 uren per week wordt gewerkt.
Die bepaling is eveneens van toepassing op de overschrijdingen begaan in strijd met de bepalingen van deze wet of van andere wetsbepalingen.
De referteperiode van een trimester kan worden verlengd tot ten hoogste een jaar :
- door de Koning;
- door een collectieve arbeidsovereenkomst gesloten overeenkomstig de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités;
- of bij ontstentenis, door het arbeidsreglement (....) <W 1996-07-26/32, art. 38, 015; Inwerkingtreding : onbepaald >
(Ze kan echter enkel worden verlengd door de Koning of door een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst indien ze toepasselijk is op nachtarbeiders. Voor de toepassing van dit lid dient onder nachtarbeider te worden verstaan, diegene die gewoonlijk tewerkgesteld wordt in een arbeidsregeling bedoeld in artikel 38, § 4.) <W 1998-12-04/31, art. 5, 1°, 019; Inwerkingtreding : 27-12-1998>
In geval van toepassing van de door artikel 20bis bepaalde afwijking, is de periode bedoeld in het eerste lid, voor de toepassing van de artikelen 25 en 26, dezelfde als de periode vastgesteld door de collectieve arbeidsovereenkomst of het arbeidsreglement.
Om dit gemiddelde te berekenen, wordt geen rekening gehouden met de overschrijdingen van de in de artikelen 19 en 20 vastgestelde grenzen die voortvloeien uit de toepassing [2 van de artikelen 25bis en]2 26, § 1, 1° en 2°.
De rustdagen bepaald bij de wet van 4 januari 1974 betreffende de feestdagen, alsmede door of krachtens een collectieve arbeidsovereenkomst, de periodes van schorsing van de uitvoering van de arbeidsovereenkomst bepaald in de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten en de rustdagen toegekend met toepassing van artikel 29, § 4, van deze wet, gelden als arbeidsduur voor de berekening van de gemiddelde arbeidsduur, bedoeld in het eerste lid.
[1 Achtste lid opgeheven.]1
Onder trimester in de zin van dit artikel wordt verstaan de periode gedekt door de uitbetalingen waarvan de sluitingsdag in eenzelfde kalenderkwartaal is gelegen.) <W 1994-12-21/31, art. 79, 011; Inwerkingtreding : 02-01-1995>
[1 § 1bis. [2 In de loop van de in paragraaf 1 bedoelde referteperiode mag op geen enkel ogenblik de totale duur van de verrichte arbeid de toegelaten gemiddelde arbeidsduur over dezelfde referteperiode, vermenigvuldigd met het aantal weken of delen van een week die reeds in deze referteperiode verlopen zijn, overschrijden met meer dan 143 uren.
Een collectieve arbeidsovereenkomst die door de Koning algemeen verbindend verklaard is, kan die grens van 143 uren verhogen.
[3 ...]3.]2]1
§ 2. De bij artikel 22, 3°, bedoelde overschrijdingen zijn enkel toegelaten op voorwaarde dat de inhaalrust die overeenstemt met de overschrijdingen van de bij artikel 19 vastgestelde grens van de wekelijkse arbeidsduur, toegekend worden binnen dertien weken die volgen op die overschrijdingen.
§ 2bis. [1 Op vraag van de werknemer worden 91 uren per kalenderjaar, gepresteerd overeenkomstig artikel 25 of artikel 26, § 1, 3°, niet aangerekend bij de berekening van het gemiddelde bedoeld in paragraaf 1 en niet in aanmerking genomen voor de naleving van de grens bedoeld bij paragraaf 1bis.
De werknemer moet deze vraag gesteld hebben nog voor de betaalperiode gedurende welke de prestaties werden verricht, verlopen is.
Deze 91 uren kunnen worden verhoogd tot 130 uren of tot 143 uren volgens de procedures vastgesteld door de Koning. In het kader van deze procedures kan de Koning toelaten om af te wijken van de artikelen 11 en 12 van de wet van 8 april 1965 tot instelling van de arbeidsreglementen. Bij de toepassing van deze procedures, zal bijzondere aandacht besteed worden aan de werkgelegenheid, de gezondheid en veiligheid van de werknemers en de kwaliteit van de arbeid.]1
§ 3. (In geval van toepassing van de artikelen 25 en 26, § 2, en voor zover er niet gelijktijdig gebruik wordt gemaakt van de afwijking bedoeld bij artikel 20bis, mag het gemiddelde over de bij paragraaf 1 bepaalde periode overschreden worden ten belope van 65 uren of met een bij de Koning vastgesteld hoger aantal uren, op voorwaarde dat de inhaalrust toegekend wordt binnen drie maanden of binnen een door de Koning vastgestelde langere periode, volgend op de bij § 1 bedoelde periode waarin de overschrijding is gebeurd). <W 1985-01-22/30, art. 80, 002>
```

### labour-act-1971 p-b1b2620b0375fa0dd3c87764 (context by lk-accad90c-c18d-4d1d-b9e5-b9cfd1d8ab5a)

```text
[1 Ingeval een hoger maximum dan 65 uren werd vastgesteld op grond van het vorige lid, kan de Koning de grens vastgesteld in paragraaf 1bis verhogen.]1
De inhaalrust moet worden toegekend naar rata van een volledige rustdag per overschrijding die de bij artikel 19 vastgestelde dagelijkse arbeidsduur bereikt. Zij moet samenvallen met een dag waarop de werknemer normaal zou hebben gewerkt indien hij in toepassing van dit artikel geen inhaalrust had genoten en telt als arbeidstijd voor de berekening van het bij § 1 bedoelde gemiddelde.
In de gevallen waarin zij niet binnen de bij het eerste lid bedoelde periode kan worden toegekend (wegens het bepaalde in het derde lid), wordt de inhaalrust toegekend binnen drie maanden die volgen op het einde van de periode waarin de inhaalrust niet kon worden toegekend. Indien de duur van deze laatste periode evenwel zes maanden overschrijdt, wordt de inhaalrust niet meer toegekend. <W 2005-07-03/46, art. 16, 024; Inwerkingtreding : 19-07-2005>
----------
(1)<W 2013-08-17/26, art. 3, 035; Inwerkingtreding : 01-10-2013 (zie KB 2013-09-11/02, art. 8). Overgangsbepalingen: art. 4>
(2)<W 2017-03-05/03, art. 5, 038; Inwerkingtreding : 01-02-2017>
(3)<W 2026-05-18/09, art. 3, 051; Inwerkingtreding : 01-04-2026>
```

### pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 p-591fc85f3c2105a6185b3e34 (cited by lk-accad90c-c18d-4d1d-b9e5-b9cfd1d8ab5a)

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
Belgisch Staatsblad
Inhoudstafel van 6 mei 2015
Numac : 2015012066
2015012066
```

### pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 p-cf7e33d11324c9a35fd44088 (cited by lk-accad90c-c18d-4d1d-b9e5-b9cfd1d8ab5a)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
10 APRIL 2015. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 12 juni 2014, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de modernisering van het arbeidsrecht en wijziging van verschillende collectieve arbeidsovereenkomsten over arbeidstijdorganisatie in de ondernemingen die ressorteren onder het Paritair Comité voor het bouwbedrijf (1)
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 p-5149cec3fcd17412981dd2ce (cited by lk-accad90c-c18d-4d1d-b9e5-b9cfd1d8ab5a)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 12 juni 2014, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de modernisering van het arbeidsrecht en wijziging van verschillende collectieve arbeidsovereenkomsten over arbeidstijdorganisatie in de ondernemingen die ressorteren onder het Paritair Comité voor het bouwbedrijf.
```

### pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 p-3550dab3ca1ccd0acbd60be7 (cited by lk-accad90c-c18d-4d1d-b9e5-b9cfd1d8ab5a)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 10 april 2015.
FILIP
Van Koningswege :
De Minister van Werk,
K. PEETERS
_______
Nota
(1) Verwijzing naar het Belgisch Staatsblad :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
Bijlage
Paritair Comité voor het bouwbedrijf
Collectieve arbeidsovereenkomst van 12 juni 2014
Modernisering van het arbeidsrecht en wijziging van verschillende collectieve arbeidsovereenkomsten over arbeidstijdorganisatie in de ondernemingen die ressorteren onder het Paritair Comité voor het bouwbedrijf
(Overeenkomst geregistreerd op 19 augustus 2014 onder het nummer 123050/CO/124)
HOOFDSTUK I. - Toepassingsgebied
```

### pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 p-f193eaf0f2bf28465df842aa (cited by lk-accad90c-c18d-4d1d-b9e5-b9cfd1d8ab5a)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing op werkgevers van de ondernemingen die ressorteren onder het Paritair Comité voor het bouwbedrijf en op de arbeiders die zij tewerkstellen.
Onder "arbeiders" wordt verstaan : de arbeiders en de arbeidsters.
HOOFDSTUK II. - Doel van de collectieve arbeidsovereenkomst
```

### pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 p-78c6857f57648896d8929002 (context by lk-accad90c-c18d-4d1d-b9e5-b9cfd1d8ab5a)

```text
Art. 13. In het 2de lid van artikel 4 van de collectieve arbeidsovereenkomst van 27 november 2008 worden de termen "koninklijk besluit van 12 augustus 2008" vervangen door "koninklijk besluit van 12 juli 2009". Deze wijziging treedt in werking op de datum waarop het koninklijk besluit van 12 juli 2009 van kracht wordt.
HOOFDSTUK VI. - Geldigheidsduur
```

### pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 p-7608da496ba98b97c7b804da (cited by lk-accad90c-c18d-4d1d-b9e5-b9cfd1d8ab5a)

```text
Art. 14. § 1. Deze collectieve arbeidsovereenkomst is gesloten voor een onbepaalde duur. Ze treedt in werking op 1 januari 2014. Zij kan door één der partijen worden opgezegd met in achtneming van een opzeggingstermijn van zes maanden. De opzegging wordt betekend bij aangetekend schrijven, gericht aan de voorzitter van het Paritair Comité voor het bouwbedrijf.
```

### pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 p-901c244c7e09e0ba09998904 (context by lk-accad90c-c18d-4d1d-b9e5-b9cfd1d8ab5a)

```text
§ 2. Artikel 12 van deze collectieve arbeidsovereenkomst treedt in werking op hetzelfde ogenblik als de collectieve arbeidsovereenkomst over de procedureregels en de bijzondere voorwaarden voor de tewerkstelling op zaterdag van studenten die bouwonderwijs volgen.
```

### collective-agreements-act-1968 p-a7ce1092ff0d21bb87c13459 (context by lk-accad90c-c18d-4d1d-b9e5-b9cfd1d8ab5a, lk-d1a54e9d-2830-4d28-8511-f8f2046ec70d)

```text
Art. 30. Het beschikkend gedeelte van de algemeen verbindend verklaarde overeenkomst wordt als bijlage bij het koninklijk besluit tot algemeen verbindend verklaring in het Belgisch Staatsblad bekendgemaakt.
Wanneer de overeenkomst in een taal is gesteld, geschiedt de bekendmaking ervan evenwel in het Nederlands en in het Frans.
```

### pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 p-c67069f03f4c64ca2eed270d (context by lk-accad90c-c18d-4d1d-b9e5-b9cfd1d8ab5a)

```text
Art. 2. Deze collectieve arbeidsovereenkomst heeft tot doel de wet van 17 augustus 2013 over de modernisering van het arbeidsrecht uit te voeren en de volgende collectieve arbeidsovereenkomsten te wijzigen :
- collectieve arbeidsovereenkomst van 22 december 2005 betreffende de arbeidstijdorganisatie (registratienummer 78810/CO/124);
- collectieve arbeidsovereenkomst van 27 november 2008 tot vaststelling van nadere regels inzake de toepassing van de voorziene beschikbaarheidstijd voor bepaalde ondernemingen die ressorteren onder het Paritair Comité voor het bouwbedrijf (registratienummer 91407/CO/124).
```

### pc124-overtime-art-26bis-cao-2019-09-30-binding-2020-03-06 p-34a058fb3bd2964a419154f7 (context by lk-accad90c-c18d-4d1d-b9e5-b9cfd1d8ab5a)

```text
Art. 2. Deze collectieve arbeidsovereenkomst heeft tot doel artikel 26bis van de arbeidswet van 16 maart 1971 uit te voeren in de ondernemingen bedoeld in artikel 1.
HOOFDSTUK II. - Uitvoering van artikel 26bis van de arbeidswet van 16 maart 1971
```

### pc124-overtime-art-26bis-cao-2019-09-30-binding-2020-03-06 p-ba5e042e084085cb3b25d937 (cited by lk-accad90c-c18d-4d1d-b9e5-b9cfd1d8ab5a)

```text
Art. 3. In uitvoering van artikel 26bis, § 1bis van de arbeidswet van 16 maart 1971 wordt de interne grens opgetrokken tot 280 uren tijdens de referteperiode voor arbeiders tewerkgesteld aan de in artikel 1 geviseerde werken.
De referteperiode wordt bepaald conform artikel 5 van de collectieve arbeidsovereenkomst van 29 september 2005 - uitvoering van artikel 26bis van de arbeidswet van 16 maart 1971 (registratienummer 77062/CO/124).
HOOFDSTUK III. - Slotbepalingen
```

### pc124-overtime-art-26bis-cao-2019-09-30-binding-2020-03-06 p-bb4a46d57ffa38260883c5c8 (context by lk-accad90c-c18d-4d1d-b9e5-b9cfd1d8ab5a)

```text
Art. 4. Deze collectieve arbeidsovereenkomst wordt gesloten voor een onbepaalde tijd. Zij treedt in werking op 1 juli 2019. Zij kan worden opgezegd door één der partijen met een opzegtermijn van zes maanden betekend bij een ter post aangetekende brief gericht aan de voorzitter van het Paritair Comité voor het bouwbedrijf.
Gezien om te worden gevoegd bij het koninklijk besluit van 6 maart 2020.
De Minister van Werk,
N. MUYLLE
```

### labour-act-1971 p-ad623f544f59068205dde56b (context by lk-accad90c-c18d-4d1d-b9e5-b9cfd1d8ab5a)

```text
Art. 20. § 1. De dagelijkse grens van de arbeidsduur kan op negen uren worden gebracht wanneer de arbeidstijdregeling per week een halve, een hele of meer dan een rustdag behalve de zondag, omvat.
§ 2. Ze kan op tien uren worden gebracht voor de werknemers die wegens de afstand van de werkplaats niet elke dag naar hun woon- of verblijfplaats kunnen terugkeren.
Onder werknemers die niet elke dag naar hun woon- of verblijfplaats kunnen terugkeren, wordt verstaan degenen die gedurende meer dan veertien uren moeten van huis zijn.
De berekening van de uren afwezigheid geschiedt vanaf de woon- of verblijfplaats op basis van de dienstregelingen der gemeenschappelijke vervoermiddelen die de werknemer ter beschikking staan.
De Koning kan de dagelijkse grens waarvan sprake in het eerste lid van deze paragraaf wijzigen. Hij kan eveneens de erin bepaalde regeling uitbreiden tot alle werknemers van een werf of van een werkplaats wanneer de meerderheid van de aldaar tewerkgestelde werknemers niet elke dag naar hun woon- of verblijfplaats kunnen terugkeren.
```

### labour-act-1971 p-3187d811727ce7eb439c21fa (cited by lk-accad90c-c18d-4d1d-b9e5-b9cfd1d8ab5a; excerpt; retrieve the complete passage with source.passages)

```text
Art. 20bis.<W 1985-01-22/30, art. 76, 002> (§ 1. [1 De grenzen vastgesteld bij artikel 19 kunnen worden overschreden door middel van het arbeidsreglement of een collectieve arbeidsovereenkomst gesloten overeenkomstig de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités.]1
Het arbeidsreglement en, in voorkomend geval, de collectieve arbeidsovereenkomst vermelden ten minste :
1° [1 De gemiddelde wekelijkse arbeidsduur alsmede het aantal arbeidsuren dat moet worden gepresteerd over de referteperiode waarvan de duur een kalenderjaar bedraagt, tenzij een andere periode van twaalf opeenvolgende maanden wordt vastgesteld. Van deze referteperiode van een kalenderjaar of van een andere vastgestelde periode van twaalf opeenvolgende maanden, kan niet worden afgeweken, noch bij arbeidsreglement, noch bij collectieve arbeidsovereenkomst;]1
2° het aantal uren dat beneden of boven de dagelijkse grens van de arbeid, zoals vastgesteld in het uurrooster vermeld in het arbeidsreglement, mag worden gepresteerd, zonder dat de uren die meer of minder worden gepresteerd twee uren mogen overschrijden en zonder dat de dagelijkse arbeidsduur negen uren mag overschrijden;
3° het aantal uren dat beneden of boven de wekelijkse grens van de arbeid, zoals vastgesteld in het uurrooster vermeld in het arbeidsreglement, mag worden gepresteerd, zonder dat de uren die meer of minder worden gepresteerd vijf uren mogen overschrijden en zonder dat de wekelijkse arbeidsduur vijfenveertig uren mag overschrijden.
De nieuwe uurroosters die voortvloeien uit de toepassing van het eerste lid moeten het voorwerp uitmaken van een aanpassing van het arbeidsreglement overeenkomstig de beginselen van het tweede lid volgens de bepalingen van artikel 6, 1°, van de wet van 8 april 1965 tot instelling van de arbeidsreglementen.) <W 1994-12-21/31, art. 78, 011; Inwerkingtreding : 02-01-1995>
§ 2. De rustdagen bepaald bij de wet van 4 januari 1974 betreffende de feestdagen en de periodes van schorsing van de uitvoering van de arbeidsovereenkomsten voorzien in de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten komen als arbeidsduur i
[... 4163 characters after]
```

### labour-act-1971 p-66070b577cdd04f21eae9bf8 (context by lk-accad90c-c18d-4d1d-b9e5-b9cfd1d8ab5a)

```text
De werkgever stelt geen handelingen die ertoe strekken eenzijdig een einde te maken aan de dienstbetrekking van de werknemer die een verzoek verricht bedoeld in § 1, tweede lid, behalve om redenen die vreemd zijn aan het verzoek.
§ 3. De werknemer die in toepassing van dit artikel zijn normale voltijdse prestaties verricht gedurende vier dagen per week kan geen vrijwillige overuren presteren overeenkomstig artikel 25bis van deze wet op de andere dagen van de week.
§ 4. In afwijking van de artikelen 11 en 12 van voormelde wet van 8 april 1965, worden de bepalingen van de collectieve arbeidsovereenkomst, gesloten ter invoering van een arbeidsregeling bedoeld in dit artikel, die het arbeidsreglement wijzigen, in het arbeids-reglement ingevoegd vanaf de registratie van deze collectieve arbeidsovereenkomst op de griffie van de Algemene Directie Collectieve Arbeidsbetrekkingen van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg.]1
----------
(1)<Ingevoegd bij W 2022-10-03/06, art. 5, 047; Inwerkingtreding : 20-11-2022>
```

### pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 p-331e98202154f4e01629c650 (context by lk-accad90c-c18d-4d1d-b9e5-b9cfd1d8ab5a, lk-d1a54e9d-2830-4d28-8511-f8f2046ec70d)

```text
artikel 16 of 30 bedoelde krediet. l’article 16 ou à l’article 30.
Afdeling 3. — Naleving van de gemiddelde arbeidsduur Section 3. — Respect de la durée moyenne de travail
```

### pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 p-e0ddf197ba9800c0ac6be6ce (cited by lk-accad90c-c18d-4d1d-b9e5-b9cfd1d8ab5a)

```text
Art. 48. De gemiddelde wekelijkse arbeidsduur van 40 uur moet Art. 48. La durée hebdomadaire moyenne de travail de 40 heures doit
worden nageleefd over een ononderbroken periode van 12 maanden. être respectée sur une période ininterrompue de 12 mois.
De werkgever bepaalt begin en einde van deze periode in zijn L’employeur détermine le début et la fin de cette période dans son
toepassingsakte; indien hij dit nalaat, wordt de periode vastgesteld van acte d’application; à défaut, la période est fixée du 1er avril au
1 april tot 31 maart van het volgende jaar. 31 mars de l’année suivante.
```

### pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 p-fc12b9c569aa799b85f42eb4 (context by lk-accad90c-c18d-4d1d-b9e5-b9cfd1d8ab5a)

```text
Art. 49. De bijkomende uren van het bij artikel 16 of bij artikel 30 Art. 49. Les heures complémentaires du crédit hebdomadaire visé
bedoelde weekkrediet worden betaald aan het normale tarief van het aux articles 16 ou 30 sont rémunérées au taux normal du salaire horaire
uurloon van de betrokken arbeider. de l’ouvrier concerné.
Het loon voor deze bijkomende uren wordt betaald op het ogenblik La rémunération de ces heures complémentaires est payée au
dat de in artikel 17 of 32, §§ 2 en 3 bedoelde volledige rustdagen moment de l’octroi des jours complets de repos visés aux articles 17
worden toegekend. ou 32, § 2 et 3.
```

### royal-decree-213-1983 p-14076ff1293f4eedae72d238 (context by lk-accad90c-c18d-4d1d-b9e5-b9cfd1d8ab5a; excerpt; retrieve the complete passage with source.passages)

```text
Art. 6. Het loon van de inhaalverlofdagen wordt gefinancierd door een bijdrage aan het Fonds voor bestaanszekerheid van de werklieden uit het bouwbedrijf, waarvan de inning en invordering geschieden door de Rijksdienst voor sociale zekerheid.
Voor het jaar 1983 is de bijdrage gelijk aan 2,5 pct. van het op 108 pct. gebrachte bedrag van alle lonen over het jaar 1982, zoals dat bedrag blijkt uit de aangiften welke met betrekking tot de in artikel 1 bedoelde werklieden aan de Rijksdienst zijn gedaan door de werkgevers die gedurende één van de eerste drie kwartalen van 1983 werklieden in dienst zullen hebben gehad.
Het bedrag van de bijdrage maakt het voorwerp uit van een debetbericht, verzonden aan de werkgevers door de Rijksdienst in de loop van de maand september 1983 en opgesteld door voornoemde Dienst op basis van de loongegevens in zijn bezit op dat ogenblik. De bijdrage is verschuldigd op 30 september 1983 en dient te worden betaald aan de Rijksdienst ten laatste op 31 oktober 1983.
Voor het jaar 1984 is de bijdrage gelijk aan 2,6 pct. van het op 108 pct. gebracht bedrag van alle lonen die bij de Rijksdienst zijn aangegeven met betrekking tot de in artikel 1 bedoelde werklieden respectievelijk voor het vierde kwartaal van 1983, het eerste, het tweede en het derde kwartaal van 1984. De bijdrage wordt per kwartaal, samen met de sociale zekerheidsbijdragen geind.
(Voor het jaar 1985 is de bijdrage gelijk aan 2,6 pct. van het op 108 pct. gebrachte bedrag van alle lonen die bij de Rijksdienst zijn aangegeven met betrekking tot de in artikel 1 bedoelde werklieden en dit respectievelijk voor het vierde kwartaal van 1984, en voor het eerste, tweede en derde kwartaal van 1985. Deze bijdrage wordt per kwartaal, samen met de sociale-zekerheidsbijdragen, geind.
Voor het jaar 1986 is de bijdrage gelijk aan 2,6 pct. van het op 108 pct. gebrachte bedrag van alle lonen die bij de Rijksdienst zijn aangegeven met betrekking tot de in artikel 1 bedoelde werklieden, en dit respectievelijk voor het vierde kwartaal van 1985, en voor het eerste, tweede en derde kwartaal van 1986. Deze bijdrage wordt per kwartaal, samen met de sociale-zekerheidsbijdragen, geind.
Deze bepalingen zullen niet van toepassing zijn indien het paritair comité voor het bouwbedrijf de overeenkomst sluit, bedoeld in artikel 23, § 3.) <W 1985-01-22/30, art. 40, 002>
(Voor het jaar 1987 is de bijdrage gelijk aan 2,6 pct. van het op 108 pct, gebrachte bedrag van alle lonen die bij de Rijksdienst zijn aangegeven met betrekking tot de in artikel 1 bedoelde werklieden, en dit respectievelijk voor het vierde kwartaal van 1987. Deze bijdrage wordt per kwartaal, samen met de sociale-zekerheidsbijdragen, geïnd.
Voor het jaar 1988 is de bijdrage gelijk aan 2,6 pct. van het op 108 pct. gebrachte bedrag van alle lonen die bij de Rijksdienst zijn aangegeven met betrekking tot de in artikel 1 bedoelde werklieden, en dit respectievelijk voor het vierde kwartaal van 1987 en voor het eerste, tweede en derde kwartaal van 1988. Deze bijdrage wordt per kwartaal, samen met de sociale-zekerheidsbijdragen, geïnd.) <KB492 1986-12-31/39, art. 2, § 1, 003>
(Voor het jaar 1989 is de bijdrage gelijk aan 2,6 pct. van het op 108 pct. gebrachte bedrag van alle lonen die bij de Rijksdienst zijn aangegeven met betrekking tot de in artikel 1 bedoelde werklieden en dit respectievelijk voor het vierde kwartaal van 1988 en voor het eerste, tweede en derde kwartaal van 1989. Deze bijdrage wordt per kwartaal, samen met de sociale zekerheidsbijdragen, geïnd.
Voor het jaar 1990 is de bijdrage gelijk aan 2,6 pct. van het op 108 pct. gebrachte bedrag van alle lonen die bij de Rijksdienst zijn aangegeven met betrekking tot de in artikel 1 bedoelde werklieden, en dit respectievelijk voor het vierde kwartaal van 1989, en voor het eerste, tweede en derde kwartaal van 1990. Deze bijdrage wordt per kwartaal, samen met de sociale zekerheidsbijdragen, geïnd.) <W 1988-12-30/31, art. 107, 004; Inwerkingtreding : 1989-01-01>
(Voor het jaar 1991 is de bijdrage gelijk aan 2,6 pct. van het op 108 pct. gebrachte bedrag van alle lonen die bij de Rijksdienst zijn aangegeven met betrekking tot de in artikel 1 bedoelde werklieden en dit respectievelijk voor het vierde kwartaal van 1990 en voor het eerste, tweede en derde kwartaal van 1991. Deze bijdrage wordt per kwartaal, samen met de sociale-zekerheidsbijdragen, geïnd.
Voor het jaar 1992 is de bijdrage gelijk aan 2,6 pct. van het op 108 pct. gebrachte bedrag van alle lonen die bij de Rijksdienst zijn aangegeven met betrekking tot de in artikel 1 bedoelde werklieden en dit respectievelijk voor het vierde kwartaal van 1991 en voor het eerste, tweede en derde kwartaal van 1992. Deze bijdrage wordt per kwartaal, samen met de sociale-zekerheidsbijdragen, geïnd.) <W 1991-07-20/31, art. 97, 007; Inwerkingtreding : 1991-08-11>
(Wanneer de Koning, op grond van artikel 2, derde lid, het recht op een aantal rustdagen vaststelt voor de jaren na 1992, (tot 2000) bepaalt Hij eveneens, bij in een Ministerraad overlegd besluit, de bijdrage alsmede de berekeningsbasis ervan. De bijdrage wordt per kwartaal samen met de sociale-zekerheidsbijdragen geïnd.) <W 1990-12-29/30, art. 167, 006; Inwerkingtreding : 1991-01-01> <W 2000-08-12/62, art. 170, 1°, 008; Inwerkingtreding : 10-09-2000>
(Voor de jaren na 2000 is de bijdrage gelijk aan 2,6 % van het op 108 % gebrachte bedrag van alle lonen die bij de Rijksdienst zijn aangegeven met betrekking tot de in artikel 1 bedoelde werklieden en respectievelijk voor het vierde kwartaal van het voorafgaande jaar, en voor het eerste, tweede en derde kwartaal van het betrokken jaar. Deze bijdrage wordt per kwartaal, samen met de sociale zekerheidsbijdragen, geïnd.) <W 2000-08-12/62, art. 170, 2°, 008; Inwerkingtreding : 10-09-2000>
De opbrengst van de bij dit besluit vastgestelde bijdrage, verminderd met de inningskosten, wordt door de Rijksdienst aan het Fonds voor bestaanszekerheid voor de arbeiders van de bouwnijverheid overge
[... 412 more characters]
```

### royal-decree-213-1983 p-20dca576856104e5d0c74265 (cited by lk-accad90c-c18d-4d1d-b9e5-b9cfd1d8ab5a)

```text
Art. 7.<W 2008-06-08/31, art. 63, 011; Inwerkingtreding : 26-06-2008> § 1. In de ondernemingen bedoeld in artikel 1, kunnen de grenzen van de arbeidsduur, vastgesteld bij artikel 19 van de arbeidswet van 16 maart 1971, overschreden worden [1 met 180 uren]1 per kalenderjaar gedurende de zomerperiode of een periode van intense activiteit, [3 naar rato van maximum één uur en dertig minuten per dag]3, bezoldigd tegen het normale loon.
Naar keuze van de arbeider voor het einde van de betaalperiode waarin deze uren worden gepresteerd, kunnen inhaalrustdagen toegekend worden of kan een loontoeslag van 20 % per bijkomend uur toegekend worden.
Bij ontstentenis van de in het vorige lid bedoelde keuze vóór het einde van de betaalperiode, worden inhaalrustdagen toegekend.
De toekenning van inhaalrustdagen gebeurt in onderling overleg [3 binnen de twaalf maanden]3 volgend op de periode waarin deze grenzen werden overschreden, naar rato van één rustdag per acht bijkomend gepresteerde uren. In geval er inhaalrustdagen worden toegekend, worden de bijkomend gepresteerde uren, in afwijking van de bepalingen van artikel 9 van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers, betaald op het ogenblik dat de inhaalrust wordt toegekend.
[1 Voor de eerste 130 uren van de in het eerste lid bedoelde overschrijding van de grenzen van de arbeidsduur dient de werkgever vooraf het akkoord van de meerderheid van de vakbondsafvaardiging te verkrijgen. Bij ontstentenis van een vakbondsafvaardiging wordt de voorzitter van het paritair comité geïnformeerd.]1
[1 Voor de 50 uren die bovenop de eerste 130 uren bedoeld in het vorig lid gepresteerd worden, dienen de bepalingen van paragraaf 2, vierde tot zesde lid, te worden nageleefd.]1
§ 2. In afwijking van het verbod op zaterdagwerk bedoeld in artikel 4, 2°, van de wet van 6 april 1960 betreffende de uitvoering van bouwwerken en onverminderd andere bepalingen genomen krachtens een wet, die zaterdagwerk mogelijk maken, kan er in de ondernemingen bedoeld in artikel 1, op zaterdag gewerkt worden [2 gedurende 96 uren]2 per kalenderjaar per arbeider.
Naar keuze van de arbeider voor het einde van de betaalperiode waarin deze uren op zaterdag werden gepresteerd, kunnen inhaalrustdagen toegekend worden. Er wordt een loontoeslag van 50 % toegekend per uur gepresteerd op zaterdag, ongeacht of er gekozen wordt voor de toekenning van inhaalrustdagen of niet. Indien de arbeider voor de toekenning van inhaalrustdagen kiest wordt deze loontoeslag betaald op het ogenblik van het verrichten der prestaties en het normale loon, in afwijking van de bepalingen van artikel 9 van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers, op het ogenblik van het nemen van de inhaalrust. Het aantal uren gepresteerd op zaterdag komt in mindering van het aantal uren bepaald in § 1, eerste lid.
De gevallen waarin op zaterdag kan gewerkt worden, zijn :
1° de werken die op geen enkel ander ogenblik kunnen uitgevoerd worden;
2° de werken waarbij de gelijktijdige uitvoering van bouwactiviteiten en andere activiteiten op dezelfde plaats risico's inhoudt voor de veiligheid en/of gezondheid van de werknemers of derden;
3° de werken die om technische redenen niet combineerbaar zijn met andere activiteiten.
Voor het werken op zaterdag is het akkoord vereist van de meerderheid van de vakbondsafvaardiging. Bij ontstentenis van een vakbondsafvaardiging, kan er op zaterdag gewerkt worden mits de werkgever een protocol van toetreding tot de regeling ondertekent samen met minstens één arbeider. Dit protocol moet medeondertekend worden door de gewestelijke vakbondssecretarissen indien aanwezig in het gewest, van wie de handtekening rechtstreeks of na tussenkomst van de lokale beroepsorganisatie wordt bekomen. De gewestelijke vakbondssecretarissen beschikken over een termijn van veertien dagen om het protocol te ondertekenen dan wel hun weigering kenbaar te maken.
In geval van weigering wordt via plaatselijk overleg getracht een verzoening te bereiken. Bij het uitblijven van een oplossing na uitputting van het plaatselijk overleg, maakt de meest gerede partij het geschil aanhangig bij het verzoeningsbureau van het paritair comité.
Het protocol van toetreding tot de regeling is geldig voor de duur van één jaar en wordt behoudens protest stilzwijgend hernieuwd.
Het werken op zaterdag gebeurt steeds op vrijwillige basis. De vrijwilligheid van de arbeider moet vastgesteld worden in een schriftelijk akkoord uiterlijk op het tijdstip van de aanvang der werkzaamheden, ondertekend door de arbeider en de werkgever. Dit schriftelijk akkoord wordt bewaard op de bouwplaats.
----------
(1)<W 2010-04-28/01, art. 113, 012; Inwerkingtreding : 20-05-2010>
(2)<W 2015-04-23/01, art. 18, 014; Inwerkingtreding : 27-04-2015>
(3)<W 2021-12-12/11, art. 2, 015; Inwerkingtreding : 20-01-2022>
```

### royal-decree-213-1983 p-e9fbc1d0454f447ff2b0bcef (context by lk-accad90c-c18d-4d1d-b9e5-b9cfd1d8ab5a)

```text
Art. 8.
<Opgeheven bij W 2010-04-28/01, art. 114, 012; Inwerkingtreding : 20-05-2010>
HOOFDSTUK 5. _ Bijzondere bepalingen.
```

### labour-act-1971 p-51ce779de9f4a93954cf8def (context by lk-accad90c-c18d-4d1d-b9e5-b9cfd1d8ab5a)

```text
Art. 25bis.[1 § 1. Op initiatief van de werknemer en met zijn akkoord kunnen de grenzen vastgesteld door of krachtens deze afdeling worden overschreden met maximum [2 360 uren]2 per kalenderjaar. Deze overschrijding is slechts mogelijk in de mate dat de werkgever deze uren wenst te laten presteren.
[2 ...]2.
§ 2. [2 Het akkoord van de werknemer wordt uitdrukkelijk, voorafgaand, schriftelijk en voor een bepaalde duur van een jaar vastgesteld. Het akkoord wordt telkens stilzwijgend verlengd voor een nieuwe periode van een jaar. Het akkoord kan te allen tijde door elke partij schriftelijk worden opgezegd mits naleving van een opzeggingstermijn van een maand die ingaat de dag na de opzegging.
De werkgever kan de werknemer niet verplichten dergelijk akkoord te aanvaarden noch hem onderwerpen aan een nadelige behandeling omwille van zijn weigering om dergelijk akkoord te aanvaarden]2.]1
[2 § 3. Het overloon bepaald bij artikel 29, § 1, is niet van toepassing op 240 uren van de 360 uren bedoeld in paragraaf 1.
§ 4. Dit artikel is niet van toepassing op de werknemers die hun arbeidsprestaties verminderen in het kader van hoofdstuk IV, afdeling 5, van de herstelwet van 22 januari 1985 houdende sociale bepalingen.
Een deeltijdse werknemer, buiten het kader van hoofdstuk IV, afdeling 5, van de voormelde herstelwet van 22 januari 1985, kan slechts toepassing maken van dit artikel wanneer zich een tijdelijke vermeerdering van werk voordoet en op voorwaarde dat hij al minstens drie jaar werkt op basis van een deeltijdse arbeidsovereenkomst als bedoeld in artikel 11bis van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten.
Het tweede lid geldt niet voor deeltijdse werknemers die op de datum van bekendmaking in het Belgisch Staatsblad van de wet van 18 mei 2026 houdende wijzigingen met betrekking tot de regeling van de vrijwillige overuren en van het Sociaal Strafwetboek verbonden waren door een akkoord als bedoeld in dit artikel met de desbetreffende werkgever.]2
----------
(1)<Ingevoegd bij W 2017-03-05/03, art. 4, 038; Inwerkingtreding : 01-02-2017>
(2)<W 2026-05-18/09, art. 2, 051; Inwerkingtreding : 01-04-2026>
```

### pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 p-abe90738442a7e1dcdafcbee (context by lk-accad90c-c18d-4d1d-b9e5-b9cfd1d8ab5a)

```text
Art. 4. De procedure van de toetredingsakte of van de toetredingsovereenkomsten die door artikelen 7 en volgende van deze collectieve arbeidsovereenkomst wordt bepaald, moet nageleefd worden om de interne grens in toepassing van artikel 26bis, § 1bis van de arbeidswet van 16 maart 1971 van 91 uur tot 143 uur maximum per jaar te verhogen.
```

### pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 p-fdecc95ae80dc6e03d970048 (cited by lk-accad90c-c18d-4d1d-b9e5-b9cfd1d8ab5a)

```text
Art. 5. § 1. Zijn de overuren gebaseerd op artikel 25 (buitengewone vermeerdering van werk) of artikel 26, § 1, 3° (arbeid die door een onvoorziene noodzakelijkheid wordt vereist) van de arbeidswet van 16 maart 1971, dan moet de procedure van de toetredingsakte of van de toetredingsovereenkomsten die door de artikelen 7 en volgende van deze collectieve arbeidsovereenkomst wordt bepaald nageleefd worden om de interne grens en/of het aantal uren waarvoor de arbeider kan kiezen om niet te recupereren bij toepassing van artikel 26bis, § 2bis van dezelfde wet van 91 uur tot 143 uur maximum per jaar te verhogen.
```

### pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 p-ad8134cffde1053909ca2b1b (context by lk-accad90c-c18d-4d1d-b9e5-b9cfd1d8ab5a)

```text
§ 2. Zijn niet begrepen in dit maximum van 91 uur (143 uur in geval van toetreding) per jaar waarvoor de arbeider kan kiezen om af te zien van inhaalrust, de uren gebaseerd op artikel 7 van het koninklijk besluit nr. 213 van 26 september 1983.
Niettemin, wanneer de onderneming gebruik maakt van artikel 7 van het voormelde koninklijk besluit nr. 213, en de arbeider, naast de toepassing van deze arbeidsregeling, ook overschrijdingen kent van de normale arbeidsduurgrenzen in toepassing van de artikelen 25 en/of 26, § 1, 3° van de Arbeidswet van 16 maart 1971, bedraagt het aantal uren waarvoor de arbeider kan kiezen om af te zien van inhaalrust maximaal 180 uur per jaar.
Het blijft de vrije keuze van de arbeider om al dan niet af te zien van inhaalrust voor deze uren.
De syndicale delegatie heeft de bevoegdheid om wanneer de vrije keuze van de arbeider niet wordt gerespecteerd, bij de werkgever tussen te komen.
```

### labour-act-1971 p-e91eee8a8c761096426c99ac (context by lk-accad90c-c18d-4d1d-b9e5-b9cfd1d8ab5a, lk-fa755712-94ea-4aa6-a70c-e3400a200bcf)

```text
Artikel 1.Deze wet is van toepassing op de werknemers en op de werkgevers.
Voor de toepassing van deze wet worden gelijkgesteld met:
1° werknemers: de personen die, anders dan krachtens een arbeidsovereenkomst, arbeid verrichten onder het gezag van een ander persoon [1 , behoudens de personen die prestaties verrichten in de zin van hoofdstuk 1 en 2 van titel 2 van de wet van 18 juli 2018 betreffende de economische relance en de versterking van de sociale cohesie, voor zover is voldaan aan de voorwaarden van artikel 26 van voormelde wet of de personen die prestaties leveren tot het verkrijgen van de vergoeding overeenkomstig artikel 90, eerste lid, 1° bis, van het Wetboek van de inkomstenbelastingen 1992]1 [2 , behoudens de personen die prestaties verrichten in de zin van de wet van 24 december 2020 betreffende het verenigingswerk, voor zover is voldaan aan de voorwaarden van artikel 42 van voormelde wet]2;
2° werkgevers: de personen die de onder 1°, genoemde personen tewerkstellen;
3° een bedrijfstak: de groepen van werkgevers en met werkgevers gelijkgestelde personen, die buiten het bedrijfsleven een gelijke of verwante activiteit uitoefenen;
4° een bedrijf: de inrichtingen van de werkgevers en met werkgevers gelijkgestelde personen, die een activiteit buiten het bedrijfsleven uitoefenen.
----------
(1)<W 2018-07-18/03, art. 33, 040; Inwerkingtreding : 20-02-2018>
(2)<W 2020-12-24/08, art. 49, 044; Inwerkingtreding : 01-01-2021>
```

### labour-act-1971 p-d0b525ae0915dfbbda2ec0e4 (cited by lk-accad90c-c18d-4d1d-b9e5-b9cfd1d8ab5a, lk-fa755712-94ea-4aa6-a70c-e3400a200bcf)

```text
Art. 2. <W 1992-08-05/42, art. 6, 008; Inwerkingtreding : 01-02-1993> Voor de toepassing van deze wet wordt verstaan onder " jeugdige werknemers " : minderjarige werknemers die 15 jaar of ouder zijn en die niet meer onderworpen zijn aan de voltijdse leerplicht.
De Koning kan nochtans de bepalingen van deze wet die de jeugdige werknemers betreffen, zo nodig onder door Hem te stellen voorwaarden, toepasselijk maken op de werknemers tussen 18 en 21 jaar.
```

### labour-act-1971 p-a4d828ee38eeebc38b66f114 (context by lk-accad90c-c18d-4d1d-b9e5-b9cfd1d8ab5a, lk-fa755712-94ea-4aa6-a70c-e3400a200bcf)

```text
Art. 3. § 1. De bepalingen van hoofdstuk III, (afdelingen 1 en 2 en 4 tot7), zijn niet van toepassing op: <W 1998-12-04/31, art. 2, 1°, 019; Inwerkingtreding : 27-12-1998>
1° de personen tewerkgesteld door het Rijk, de provinciën, de gemeenten, de openbare instellingen die er onder ressorteren en de instellingen van openbaar nut, behoudens indien zij tewerkgesteld zijn door instellingen die een industriële of commerciële activiteit uitoefenen of door instellingen die geneeskundige, profylactische of hygiënische verzorging verlenen;
2° (Opgeheven) <W 1996-12-06/30, art. 5, 016; Inwerkingtreding : 03-01-1997>;
3° de personen die werkzaam zijn in een familieonderneming waar gewoonlijk alleen bloedverwanten, aanverwanten of pleegkinderen arbeid verrichten onder het uitsluitend gezag van de vader, de moeder of de voogd;
4° (...); <W 2005-07-20/41, art. 93, 025; Inwerkingtreding : 01-10-2005>
5° het varend personeel van de visserijbedrijven (...); <W 2006-07-20/39, art. 249, 026; Inwerkingtreding : 07-08-2006>
6° (...) <W 2002-08-02/45, art. 92, 022 Inwerkingtreding : 29-08-2002>
§ 2. De bepalingen van hoofdstuk III, afdeling 1, die de zondagsrust betreffen, zijn bovendien niet van toepassing op:
1° het varend personeel tewerkgesteld aan werken van vervoer te water, met uitzondering van de werknemers die verbonden zijn door een arbeidsovereenkomst voor binnenschippers;
2° de werknemers tewerkgesteld in onderwijsinstellingen.
§ 3. De bepalingen van hoofdstuk III, (afdelingen 2 en 4 tot 7), zijn bovendien niet van toepassing op: <W 1998-12-04/31, art. 2, 2°, 019; Inwerkingtreding : 27-12-1998>
1° de door de Koning aangewezen werknemers die een leidende functie uitoefenen of een vertrouwenspost bekleden;
2° de werknemers verbonden door een arbeidsovereenkomst voor dienstboden;
3° de handelsvertegenwoordigers.
```

### labour-act-1971 p-267d9e455235e379c9137f5f (cited by lk-accad90c-c18d-4d1d-b9e5-b9cfd1d8ab5a, lk-fa755712-94ea-4aa6-a70c-e3400a200bcf)

```text
Art. 32. § 1. (Buiten de zondagsrust moet aan jeugdige werknemers een bijkomende rustdag worden toegekend, onmiddellijk volgend op of voorafgaand aan de zondag.
Jeugdige werknemers mogen alleen arbeid op zondagen, bijkomende rustdagen en feestdagen en overwerk verrichten in de gevallen respectievelijk bedoeld in de artikelen 12, 3° en 4°, en 26.) <W 1995-03-21/32, art. 8, 012; Inwerkingtreding : 01-05-1995>
De werkgever die arbeid met toepassing van deze paragraaf doet verrichten, brengt dit binnen drie dagen schriftelijk ter kennis van de door de Koning aangewezen ambtenaar.
§ 2. Bovendien kan de Koning, binnen de grenzen bepaald door of krachtens afdeling I en de wetgeving op de betaalde feestdagen, toestaan dat arbeid op zon- en feestdag, zo nodig onder door Hem te stellen voorwaarden, wordt verricht in bepaalde bedrijfstakken, bedrijven of beroepen, voor het uitvoeren van bepaalde werken of voor bepaalde categorieën van jeugdige werknemers.
§ 3. In geen geval mogen jeugdige werknemers meer dan één zondag op twee arbeid verrichten, behalve met voorafgaande toelating van de in § 1, tweede lid, bedoelde ambtenaar.
```

### labour-act-1971 p-d4ab5a3e7943bd6840216d67 (cited by lk-accad90c-c18d-4d1d-b9e5-b9cfd1d8ab5a, lk-fa755712-94ea-4aa6-a70c-e3400a200bcf)

```text
Art. 33. § 1. Jeugdige werknemers die overwerk verrichten, hebben recht op inhaalrust, waarvan de duur gelijk is aan die van het verrichte overwerk. De inhaalrust wordt op de arbeidsduur aangerekend.
Behoudens afwijking toegestaan door de in artikel 32, § 1, tweede lid, bedoelde ambtenaar wordt de inhaalrust ineens genomen vóór het einde van de week welke volgt op die waarin het overwerk is verricht.
§ 2. (Wanneer jeugdige werknemers op zondagen of op bijkomende rustdagen tewerkgesteld worden, mag de inhaalrust niet minder bedragen dan zesendertig opeenvolgende uren.
Jeugdige werknemers die arbeid op zondagen, bijkomende rustdagen of feestdagen verrichten, hebben recht op inhaalrust overeenkomstig het bepaalde respectievelijk in artikel 16 van deze wet wat betreft de zondagsrust en in de artikelen 11 en 12 van de wet van 4 januari 1974 betreffende de feestdagen.) <W 1995-03-21/32, art. 9, 012; Inwerkingtreding : 01-05-1995>
```

### labour-act-1971 p-eb6a6fa9842a591b0eed81f4 (context by lk-accad90c-c18d-4d1d-b9e5-b9cfd1d8ab5a)

```text
Art. 34. Jeugdige werknemers mogen niet meer dan vier en een half uur ononderbroken arbeid verrichten.
Wanneer de arbeidstijd op een dag meer dan vier en een half uur bedraagt, wordt een half uur rust gegeven. Bedraagt hij meer dan zes uur, dan duurt de rusttijd een uur, waarvan een half uur ineens moet worden genomen.
De Koning kan bijzondere regelingen ten aanzien van de voorgeschreven rust treffen, zonder de duur ervan te verminderen. Hij kan niettemin, met instemming van het bevoegde paritair comité, de rusttijd van een uur tot een half uur verminderen, wanneer zulks om technische redenen noodzakelijk is, inzonderheid wanneer ploegenarbeid wordt verricht.
```

### pc124-cao-2005-12-22-working-time p-849202d769a2bd0bd21c1405 (cited by lk-d1a54e9d-2830-4d28-8511-f8f2046ec70d)

```text
Artikel 7. § 1. Onder voorbehoud van de bijzonde- Article 7. § 1 e r . Sous réserve des dispositions
re bepalingen van deze collectieve arbeids- particulières prévues dans cette convention
overeenkomst worden de wijzigingen in de uurre- collective de travail, les modifications aux horaires
gelingen van de onderneming doorgevoerd over- de travail applicables dans l'entreprise s'effectuent
eenkomstig de wet van 8 april 1965 tôt instelling conformément aux dispositions de la loi du 8 avril
van de arbeidsreglementen. 1965 sur le règlement de travail.
```

### pc124-cao-2005-12-22-working-time p-5e30c0204028d7a496562ce2 (cited by lk-d1a54e9d-2830-4d28-8511-f8f2046ec70d)

```text
§ 2 De termijn voor de bekendmaking in geval van § 2. Le délai d'avertissement en cas de
wijziging van uurregeling moet ook in het arbeids- changement d'horaire de travail doit également
reglement van de onderneming worden opgeno- être repris dans le règlement de travail de
men. Behoudens uitzonderlijke situaties bedraagt l'entreprise. Sauf situations exceptionnelles, le
de termijn voor de bekendmaking ten minste 24 délai d'avertissement est d'au moins 24 heures à
uren vooraf. l'avance.
Hoofdstuk 2 - Gewoon arbeidsregime Chapitre 2 - Régime normal de travail
8 uren perdag 8 heures par jour
```

### pc124-cao-2005-12-22-working-time p-5b4bec81a6f29b54a9e07fb5 (context by lk-d1a54e9d-2830-4d28-8511-f8f2046ec70d)

```text
Artikel 8. De normale wekelijkse arbeidsduur is Article 8. La durée hebdomadaire normale du
vastgesteld op 40 uren en is verdeeld over de travail est fixée à 40 heures et est répartie sur les
eerste vijf dagen van de week met verplichte rust cinq premiers jours de la semaine avec repos
op zaterdag en op zondag. obligatoire le samedi et le dimanche.
CAO 22/12/2005 CCT 22/12/2005
Arbeidstijdorganisatie Organisation temps de travail
Hoofdstuk 3 - 9 uren per dag Chapitre 3 - 9 heures par jour.
Uitvoering van artikel 7 van KB nr 213 Mise en œuvre de l'article 7 de l'arrêté
royal n° 213
```

### pc124-cao-2005-12-22-working-time p-fae96c201b46df57eaa899fc (context by lk-d1a54e9d-2830-4d28-8511-f8f2046ec70d)

```text
Artikel 6. Mits naleving van de toepasselijke pro- Article 6. Dans le respect des procédures
cédures kan de werkgever de productietijd, de applicables, l'employeur peut adapter le temps de
werktijd en de in de onderneming toegepaste uur- production, la durée du travail et les horaires de
regelingen aanpassen aan de schommelingen in travail appliqués dans l'entreprise en fonction des
de activiteit van de onderneming. variations dans l'activité de l'entreprise.
```

### pc124-cao-2005-12-22-working-time p-54991d22ac6b49efed965e34 (context by lk-d1a54e9d-2830-4d28-8511-f8f2046ec70d)

```text
PARITAIR COMITE VOOR HET COMMISSION PARITAIRE DE LA
BOUWBEDRIJF CONSTRUCTION
CAO van 22 december 2005 CCT du 22 décembre 2005
Arbeidstijdorganisatie Organisation du temps de travail
Hoofdstuk 1 - Algemene beginselen Chapitre 1 - Principes généraux
```

### pc124-cao-2005-12-22-working-time p-85e1ff983ebe350eaf48ef56 (cited by lk-d1a54e9d-2830-4d28-8511-f8f2046ec70d)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst is Article 1 e r . La présente convention collective de
van toepassing op de werkgevers en de arbeiders travail s'applique aux employeurs et aux ouvriers
van de ondememingen die onder de bevoegdheid des entreprises qui ressortissent à la Commission
van het Paritair Comité voor het Bouwbedrijf paritaire de la construction. Par "ouvriers", on
ressorteren. Onder "arbeiders" wordt verstaan, de entend les ouvriers et les ouvrières.
arbeiders en de arbeidsters.
```

### pc124-cao-2005-12-22-working-time p-bd1c4091ef3c8f16ee1e6d27 (context by lk-d1a54e9d-2830-4d28-8511-f8f2046ec70d)

```text
Artikel 2. Deze collectieve arbeidsovereenkomst Article 2. Cette convention collective de travail a
heeft tôt doel de bepalingen van de arbeidswet van pour objet de compléter les dispositions de la loi du
16 maart 1971 aan te vullen door de voomaamste 16 mars 1971 sur le travail en coordonnant,
bepalingen over de arbeidstijdorganisatie die in het actualisant et en modifiant les principales
Paritair Comité voor het Bouwbedrijf zijn overeen- dispositions relatives à l'organisation du temps de
gekomen, te coôrdineren, te actualiseren en te travail convenues au sein de la Commission
wijzigen. paritaire de la construction.
```

### pc124-cao-2005-12-22-working-time p-f1b48c3367ead4ddac11371f (context by lk-d1a54e9d-2830-4d28-8511-f8f2046ec70d)

```text
Artikel 57. De collectieve arbeidsovereenkomst Article 57. La convention collective de travail du 5
van 5 juli 2001 betreffende de organisatie van de juillet 2001 portant organisation du régime sectoriel
sectorale regeling van de flexibele arbeidsweek, de la semaine flexible, prolongée pour une durée
verlengd voor een jaar van 1 juli 2005 tôt 30 juni d'un an du 1 e r juillet 2005 au 30 juin 2006, par la
2006 door de collectieve arbeidsovereenkomst van convention collective de travail du 24 juin 2005 est
24 juni 2005, wordt opgeheven op de datum van abrogée à la date d'entrée en vigueur de la cette
inwerkingtreding van deze collectieve arbeidsover- convention collective de travail.
eenkomst.
Zij blijft evenwel van toepassing tijdens de geldig- Elle reste toutefois d'application pendant la durée
heidsduur tôt 31 december 2007 voor aile goedge- de validité jusqu'au 31 décembre 2007 pour toutes
keurde toetredingen die vôôr 2 december 2005 les adhésions approuvées qui ont été introduites
werden ingediend. avant le 2 décembre 2005.
Het verlengen van een toetredingsakte of collectie- La prolongation d'un acte ou d'une convention
ve toetredingsovereenkomst gebeurt overeenkom- collective d'adhésion s'effectue conformément aux
stig de bepalingen van deze collectieve arbeids- dispositions de cette convention collective de
overeenkomst. travail.
```

### pc124-cao-2005-12-22-working-time p-58aaff95c440fed03e42dc72 (cited by lk-d1a54e9d-2830-4d28-8511-f8f2046ec70d)

```text
Artikel 58. Deze collectieve arbeidsovereenkomst Article 58. La présente convention collective de
treedt in werking op 1 januari 2006. Zij wordt travail entre en vigueur le 1 e ' janvier 2006. Elle est
gesloten voor een onbepaalde tijd. conclue pour une durée indéterminée.
Zij kan worden opgezegd door één der partijen met Elle peut être dénoncée par chacune des parties
een opzegtermijn van zes maanden betekend bij moyennant un préavis de six mois notifié par lettre
een ter post aangetekende brief gericht aan de recommandée adressée au Président de la
Voorzitter van het Paritair Comité voor het Commission paritaire de la construction.
Bouwbedrijf.
CAO 22/12/2005 17 CCT 22/12/2005
Arbeidstijdorganisatie Organisation temps de travail
PARITAIR COMITÉ VOOR HET BOUWBEDRIJF
COLLECTIEVE TOETREDINGSOVEREENKOMST TOT DE
SECTORALE REGELING VAN DE 10 UREN PER DAG1
2
Collectieve toetredingsovereenkomst van van
de onderneming
Deze toetredingsovereenkomst moet behoorlijk ingevuld, gedateerd en ondertekend, in
dubbel exemplaar (origineel en een door de werkgever voor eensluidend verkiaarde kopie),
voor goedkeuring door het Beperkt Comité van het Paritair Comité voor het Bouwbedrijf
worden verstuurd naar:
```

### pc124-cao-2005-12-22-working-time p-a0583a6602a169e2ac122523 (context by lk-d1a54e9d-2830-4d28-8511-f8f2046ec70d)

```text
De Voorzitter van het Paritair Comité voor het Bouwbedrijf
Fonds voor Bestaanszekerheid van de Werklieden uit het Bouwbedrijf
Koningstraat 132 bus 1
1000 Brussel
```

### pc124-cao-2005-12-22-working-time p-f434cf5c2271793cda31e142 (context by lk-d1a54e9d-2830-4d28-8511-f8f2046ec70d)

```text
Artikel 4. De bepalingen van deze collectieve Article 4. Les dispositions de cette convention
overeenkomst doen geen afbreuk aan de beschik- collective ne portent pas préjudice au temps de
baarheidstijd zoals vastgesteld door het koninklijk disponibilité tel que défini par l'arrêté royal du 10
besluit van 10 augustus 2005. août 2005.
```

### pc124-cao-2005-12-22-working-time p-4cbccd595557cf3aa1728443 (cited by lk-d1a54e9d-2830-4d28-8511-f8f2046ec70d)

```text
Artikel 5. De bepalingen van deze overeenkomst Article 5. Les dispositions de cette convention
zijn van toepassing op de in artikel 1 bedoelde s'appliquent aux travailleurs visés à l'article 1 e r qui
werknemers die voltijds zijn tewerkgesteld. sont occupés dans un régime de travail à temps
plein.
```

### pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 p-cfa653571ac8d1b9138c018e (cited by lk-d1a54e9d-2830-4d28-8511-f8f2046ec70d)

```text
72200 BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE
FEDERALE OVERHEIDSDIENST WERKGELEGENHEID, SERVICE PUBLIC FEDERAL EMPLOI,
ARBEID EN SOCIAAL OVERLEG TRAVAIL ET CONCERTATION SOCIALE
N. 2006 — 5091 [C − 2006/12428] F. 2006 — 5091 [C − 2006/12428]
24 SEPTEMBER 2006. — Koninklijk besluit waarbij algemeen 24 SEPTEMBRE 2006. — Arrêté royal rendant obligatoire la conven-
verbindend wordt verklaard de collectieve arbeidsovereenkomst tion collective de travail du 22 décembre 2005, conclue au sein de la
van 22 december 2005, gesloten in het Paritair Comité voor het Commission paritaire de la construction, relative à l’organisation
bouwbedrijf, betreffende de arbeidstijdorganisatie (1) du temps de travail (1)
ALBERT II, Koning der Belgen, ALBERT II, Roi des Belges,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet. A tous, présents et à venir, Salut.
Gelet op de wet van 5 december 1968 betreffende de collectieve Vu la loi du 5 décembre 1968 sur les conventions collectives de travail
arbeidsovereenkomsten en de paritaire comités, inzonderheid op et les commissions paritaires, notamment l’article 28;
```

### pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 p-b705527a45529e9b8f0c366d (context by lk-d1a54e9d-2830-4d28-8511-f8f2046ec70d)

```text
artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf; Vu la demande de la Commission paritaire de la construction;
Op de voordracht van Onze Minister van Werk, Sur la proposition de Notre Ministre de l’Emploi,
Hebben Wij besloten en besluiten Wij : Nous avons arrêté et arrêtons :
```

### pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 p-9d7b8f1f72cfec6d4f68f80c (cited by lk-d1a54e9d-2830-4d28-8511-f8f2046ec70d)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage Article 1er. Est rendue obligatoire la convention collective de travail
overgenomen collectieve arbeidsovereenkomst van 22 december 2005, du 22 décembre 2005, reprise en annexe, conclue au sein de la
gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de Commission paritaire de la construction, relative à l’organisation du
arbeidstijdorganisatie. temps de travail.
```

### pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 p-87feb53f60354fd0b4c92e82 (cited by lk-d1a54e9d-2830-4d28-8511-f8f2046ec70d)

```text
Art. 2. Onze Minister van Werk is belast met de uitvoering van dit Art. 2. Notre Ministre de l’Emploi est chargé de l’exécution du
besluit. présent arrêté.
Gegeven te Brussel, 24 september 2006. Donné à Bruxelles, le 24 septembre 2006.
ALBERT ALBERT
Van Koningswege : Par le Roi :
De Minister van Werk, Le Ministre de l’Emploi,
P. VANVELTHOVEN P. VANVELTHOVEN
Nota’s Notes
(1) Verwijzing naar het Belgisch Staatsblad : (1) Référence au Moniteur belge :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969. Loi du 5 décembre 1968, Moniteur belge du 15 janvier 1969.
Bijlage Annexe
Paritair Comité voor het bouwbedrijf Commission paritaire de la construction
Collectieve arbeidsovereenkomst van 22 december 2005 Convention collective de travail du 22 décembre 2005
Arbeidstijdorganisatie (Overeenkomst geregistreerd Organisation du temps de travail (Convention enregistrée
op 23 februari 2006 onder het nummer 78810/CO/124) le 23 février 2006 sous le numéro 78810/CO/124)
HOOFDSTUK I. — Algemene beginselen CHAPITRE Ier. — Principes généraux
er
```

### pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 p-74f189313191ff89daab2d55 (context by lk-d1a54e9d-2830-4d28-8511-f8f2046ec70d)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing op Article 1 . La présente convention collective de travail s’applique
de werkgevers en de arbeiders van de ondernemingen die onder de aux employeurs et aux ouvriers des entreprises qui ressortissent à la
bevoegdheid van het Paritair Comité voor het bouwbedrijf ressorteren. Commission paritaire de la construction.
Onder ″arbeiders″ wordt verstaan : de arbeiders en de arbeidsters. Par ″ouvriers″, on entend : les ouvriers et les ouvrières.
```

### pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 p-66a1e38918ef52bef0ce542a (context by lk-d1a54e9d-2830-4d28-8511-f8f2046ec70d)

```text
Art. 57. De collectieve arbeidsovereenkomst van 5 juli 2001 betref- Art. 57. La convention collective de travail du 5 juillet 2001 portant
fende de organisatie van de sectorale regeling van de flexibele organisation du régime sectoriel de la semaine flexible, prolongée pour
arbeidsweek, verlengd voor een jaar van 1 juli 2005 tot 30 juni 2006 door une durée d’un an du 1er juillet 2005 au 30 juin 2006, par la convention
de collectieve arbeidsovereenkomst van 24 juni 2005, wordt opgeheven collective de travail du 24 juin 2005 est abrogée à la date d’entrée en
op de datum van inwerkingtreding van deze collectieve arbeidsover- vigueur de la présente convention collective de travail.
eenkomst.
Zij blijft evenwel van toepassing tijdens de geldigheidsduur tot Elle reste toutefois d’application pendant la durée de validité
31 december 2007 voor alle goedgekeurde toetredingen die vóór jusqu’au 31 décembre 2007 pour toutes les adhésions approuvées qui
2 december 2005 werden ingediend. ont été introduites avant le 2 décembre 2005.
Het verlengen van een toetredingsakte of collectieve toetredingsover- La prolongation d’un acte ou d’une convention collective d’adhésion
eenkomst gebeurt overeenkomstig de bepalingen van deze collectieve s’effectue conformément aux dispositions de cette convention collective
arbeidsovereenkomst. de travail.
```

### pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 p-5c09db3f4534820de13fceff (cited by lk-d1a54e9d-2830-4d28-8511-f8f2046ec70d)

```text
Art. 58. Deze collectieve arbeidsovereenkomst treedt in werking op Art. 58. La présente convention collective de travail entre en vigueur
1 januari 2006. Zij wordt gesloten voor een onbepaalde tijd. le 1er janvier 2006. Elle est conclue pour une durée indéterminée.
Zij kan worden opgezegd door één van de partijen met een Elle peut être dénoncée par chacune des parties moyennant un
opzegtermijn van zes maanden betekend bij een ter post aangetekende préavis de six mois notifié par lettre recommandée adressée au
brief gericht aan de voorzitter van het Paritair Comité voor het président de la Commission paritaire de la construction.
bouwbedrijf.
Gezien om te worden gevoegd bij het koninklijk besluit van Vu pour être annexé à l’arrêté royal du 24 septembre 2006.
24 september 2006.
De Minister van Werk, Le Ministre de l’Emploi,
P. VANVELTHOVEN P. VANVELTHOVEN
72208 BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE
BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE 72209
72210 BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE
BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE 72211
Gezien om te worden gevoegd bij het koninklijk besluit van 24 september 2006.
De Minister van Werk,
P. VANVELTHOVEN
72212 BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE
BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE 72213
72214 BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE
```

### pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 p-3edf293105fda25cbf24b70d (context by lk-d1a54e9d-2830-4d28-8511-f8f2046ec70d)

```text
BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE 72215
Gezien om te worden gevoegd bij het koninklijk besluit van 24 september 2006.
De Minister van Werk,
P. VANVELTHOVEN
72216 BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE
BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE 72217
72218 BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE
BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE 72219
Gezien om te worden gevoegd bij het koninklijk besluit van 24 september 2006.
De Minister van Werk,
P. VANVELTHOVEN
72220 BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE
BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE 72221
72222 BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE
BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE 72223
Gezien om te worden gevoegd bij het koninklijk besluit van 24 september 2006.
De Minister van Werk,
P. VANVELTHOVEN
72224 BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE
BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE 72225
```

### work-rules-act-1965 p-0397a79e945492870dc25f2a (context by lk-d1a54e9d-2830-4d28-8511-f8f2046ec70d)

```text
p) (de duur van de jaarlijkse vakantie alsook de nadere regelen voor toekenning van deze vakantie of de verwijzing naar de wettelijke bepalingen terzake en de data van de jaarlijkse collectieve vakantie.) <W 2000-08-12/62, art. 200, 013; Inwerkingtreding : 10-09-2000>
(q) [3 de procedure, met inbegrip van de formele vereisten en de opzegtermijnen, die de werkgever en de werknemer in acht moeten nemen indien de arbeidsrelatie wordt beëindigd alsook de termijnen waarbinnen tegen ontslag in beroep kan worden gegaan of de verwijzing naar de wettelijke of reglementaire bepalingen die deze punten regelen;]3
r) [4 de vermelding van de collectieve arbeidsovereenkomsten en/of collectieve akkoorden gesloten in de onderneming en die van toepassing zijn op de werkomstandigheden en, wat betreft de collectieve arbeidsovereenkomsten die buiten de onderneming zijn gesloten, de vermelding van het bevoegde paritair orgaan waarin deze zijn gesloten;]4
[2 s) de elementen bedoeld in artikel 32noniesdecies van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk.]2
(t) de informatie rond het bestaan van een uitgangscontrole in het kader van de collectieve arbeidsovereenkomst gesloten in de Nationale Arbeidsraad betreffende de diefstalpreventie en de uitgangscontroles van werknemers bij het verlaten van de onderneming of de werkplaats, en de aanwijzing van de bewakingsonderneming(en) of de interne bewakingsdienst(en) die met die controle belast zijn.) <W 2006-12-27/32, art. 203, 017; Inwerkingtreding : 07-01-2007>
(u) de identiteit van de verlener van een elektronische archiveringsdienst verantwoordelijk, bij toepassing van Titel III van de wet van 3 juni 2007 houdende diverse arbeidsbepalingen, voor de opslag van door middel van een elektronische handtekening aangegane arbeidsovereenkomsten en de elektronisch verstuurde en opgeslagen documenten in het kader van de individuele arbeidsrelatie tussen werkgever en werknemer evenals de wijze waarop de toegang van de werknemer tot deze elektronisch bij de dienstverlener opgeslagen documenten wordt gewaarborgd, ook na de beëindiging van de arbeidsrelatie.) <W 2007-06-03/81, art. 25, 020; Inwerkingtreding : 02-08-2007>
[1 v) de door de werkgever, in het kader van de collectieve arbeidsovereenkomst gesloten in de Nationale Arbeidsraad betreffende het voeren van een preventief alcohol en drugbeleid in de onderneming, vastgestelde uitgangspunten en doelstellingen van het alcohol- en drugbeleid in de onderneming en de beleids- of intentieverklaring voor het beleid;]1
[5 3° in geval van invoeging of wijziging van de in artikel 6, § 1, 10°, c) bedoelde vermelding in het arbeidsreglement.]5
----------
(1)<W 2009-05-06/03, art. 59, 021; Inwerkingtreding : 29-05-2009>
(2)<W 2014-02-28/21, art. 33, 024; Inwerkingtreding : 01-09-2014>
(3)<W 2022-10-07/09, art. 16, 028; Inwerkingtreding : 10-11-2022>
(4)<W 2022-10-07/09, art. 17, 028; Inwerkingtreding : 10-11-2022>
(5)<W 2023-07-17/08, art. 4, 030; Inwerkingtreding : 01-01-2024>
```

### work-rules-act-1965 p-83fbcc521b5b16f817cf2bb6 (cited by lk-d1a54e9d-2830-4d28-8511-f8f2046ec70d)

```text
Art. 14bis. <W 1985-01-22/30, art. 87, 003> Wanneer de werkgever met toepassing van artikel 20bis van de arbeidswet van 16 maart 1971 de normale uurregeling wil vervangen door een van de andere uurregelingen opgenomen in het arbeidsreglement overeenkomstig artikel 6, 1°, vierde lid, c), moet hij deze vervanging ten minste zeven dagen vooraf ter kennis brengen van de betrokken werknemers door een in de lokalen van de inrichting aangeplakt bericht.
Dit bericht moet aangeplakt blijven zolang de alternatieve uurregeling van toepassing blijft.
Het bericht wordt gedagtekend en ondertekend; het vermeldt de datum van inwerkingtreding van de aangeduide uurregeling alsmede de periode tijdens welke ze van toepassing is.
Dit bericht moet bewaard worden tot zes maanden na het einde van de periode gedurende welke de wekelijkse arbeidsduur gemiddeld moet worden nageleefd.
HOOFDSTUK III. _ Bekendmaking van het arbeidsreglement.
```

### work-rules-act-1965 p-7fd53ed5abc9ae7491e10405 (context by lk-d1a54e9d-2830-4d28-8511-f8f2046ec70d)

```text
Art. 15. Een bericht met opgave van de plaats waar het arbeidsreglement kan worden geraadpleegd, moet worden aangeplakt op een zichtbare en toegankelijke plaats.
(Het bericht met opgave van de plaats waar de teksten waar het arbeidsreglement op basis van artikel 6, § 2 desgevallend naar verwijst kunnen worden geraadpleegd, moet worden aangeplakt op een zichtbare en toegankelijke plaats.) <W 2002-12-18/55, art. 5, 015; Inwerkingtreding : 01-07-2003>
De bij de artikelen 11 tot en met (14bis) voorgeschreven berichten en ontwerpen van reglementen of van wijziging in een bestaand reglement, moeten op dezelfde plaats worden aangeplakt. <W 1985-01-22/30, art. 88, 003>
Iedere werknemer moet, op elk ogenblik en zonder tussenpersoon, inzage kunnen nemen van het definitieve reglement en de wijzigingen er aan, in een gemakkelijk toegankelijke plaats. De werkgever geeft hem bovendien een afschrift ervan (en, indien de werknemer een student is in de zin van artikel 120 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, laat de werkgever hem een ontvangstbewijs ondertekenen.). <W 1995-03-21/32, art. 5, 009; Inwerkingtreding : 01-05-1995>
(De werknemers tewerkgesteld in een overheidsdienst moeten op een gemakkelijk toegankelijke plaats inzage kunnen hebben van de teksten waar het arbeidsreglement op basis van artikel 6, § 2 desgevallend naar verwijst.) <W 2002-12-18/55, art. 5, 015; Inwerkingtreding : 01-07-2003>
(De werkgever houdt eveneens op iedere plaats waar hij werknemers tewerkstelt een afschrift van het arbeidsreglement bij. De Koning kan de nadere regelen voor het naleven van deze verplichting bepalen.
Bovendien zendt de werkgever binnen acht dagen na de inwerkingtreding van het reglement en de wijzigingen ervan, een afschrift daarvan aan de ambtenaar door de Koning aangewezen krachtens artikel 21.) (Binnen dezelfde termijn wordt eveneens een afschrift gezonden aan de voorzitter van het bevoegde paritair comité, wanneer toepassing wordt gemaakt van artikel 20bis van de Arbeidswet van 16 maart 1971 of van de mogelijkheid om de referentieperiode zoals bepaald bij artikel 26bis, § 1, van de Arbeidswet van 16 maart 1971 of bij artikel 11bis van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten door het arbeidsreglement te verlengen.) <W 1992-06-26/30, art. 109, 006; Inwerkingtreding : 10-07-1992> <W 1996-07-26/32, art. 41, 010; Inwerkingtreding : onbepaald >
HOOFDSTUK IIIbis. - (Bijzondere regeling voor de overheidsdiensten waarop de wet van 19 december 1974 tot regeling van de betrekkingen tussen de overheid en de vakbonden van haar personeel van toepassing is.) <W 2002-12-18/55, art. 6, 015; Inwerkingtreding : 01-07-2003>
```

### pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 p-b0665986d6383a1879dfd4a3 (context by lk-d1a54e9d-2830-4d28-8511-f8f2046ec70d)

```text
Art. 11. De in toepassing van artikel 7 van het koninklijk besluit Art. 11. Les heures prestées conformément à l’article 7 de l’arrêté
nr. 213 van 26 september 1983 gepresteerde uren moeten afzonderlijk royal n° 213 du 26 septembre 1983 doivent figurer séparément sur le
worden ingeschreven op de loonafrekening van de betaalperiode décompte de paie afférant à la période de paie pendant laquelle elles
tijdens de welke zij werden gepresteerd. ont été prestées.
HOOFDSTUK IV. — 9 uren per dag - flexibele arbeidsweek CHAPITRE IV. — 9 heures par jour - semaine de travail flexible
Afdeling 1. — Algemene regeling Section 1re. — Régime général
```

### pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 p-badb52f22fad658b3165838c (cited by lk-d1a54e9d-2830-4d28-8511-f8f2046ec70d)

```text
Art. 12. Deze overeenkomst raakt niet aan het recht van de bij arti- Art. 12. Cette convention ne porte pas préjudice au droit qu’ont les
kel 1 van deze overeenkomst bedoelde ondernemingen te kiezen voor entreprises visées à l’article 1er d’opter pour une application du régime
de toepassing van de algemene regeling van de flexibele arbeidsweek, général de la semaine de travail flexible, tel qu’il est organisé par les
zoals georganiseerd door de bepalingen van artikel 20bis van de dispositions de l’article 20bis de la loi sur le travail du 16 mars 1971.
arbeidswet van 16 maart 1971.
Afdeling 2. — Sectorale regeling Section 2. — Régime sectoriel
Onderafdeling 1. — Principe Sous-section 1re. — Principe
```

### pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 p-061adcc0428125625676735f (context by lk-d1a54e9d-2830-4d28-8511-f8f2046ec70d)

```text
Art. 13. De sectorale regeling van de flexibele arbeidsweek die door Art. 13. Le régime sectoriel de la semaine de travail flexible a pour
deze collectieve arbeidsovereenkomst wordt geregeld, beoogt de objectifs de réduire le nombre de journées de chômage temporaire et de
vermindering van het aantal dagen tijdelijke werkloosheid en de limiter le recours aux heures supplémentaires, en aménageant les
beperking van de overuren, door een flexibele aanpassing van de horaires de travail sur une base flexible.
uurregelingen.
```

### pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 p-bbca4ea927b4351ad55967ff (context by lk-d1a54e9d-2830-4d28-8511-f8f2046ec70d)

```text
Art. 47. § 1. De werkgever voegt de uurroosters bij zijn arbeidsregle- Art. 47. § 1 . L’employeur joint les horaires de travail à son règlement
ment. Die toevoeging brengt, tijdens de toepassingsduur, van rechts- de travail. Cet ajout entraîne de plein droit modification du règlement
wege de wijziging van het arbeidsreglement mee. de travail pendant la période d’application.
```

### pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 p-95efa71ecbf6996162f5d611 (cited by lk-d1a54e9d-2830-4d28-8511-f8f2046ec70d)

```text
§ 2. De arbeiders worden voorafgaandelijk, via aanplakking in de § 2. Les ouvriers sont préalablement informés, par la voie d’affichage
gebouwen van de onderneming of op de bouwplaatsen, ingelicht over dans les locaux de l’entreprise ou sur les chantiers, de l’horaire
het wekelijkse uurrooster dat voortvloeit uit het gebruik van het bij hebdomadaire de travail résultant de l’utilisation du crédit visé à
```

### work-rules-act-1965 p-32bab221b13f5525e0fd6f06 (context by lk-d1a54e9d-2830-4d28-8511-f8f2046ec70d)

```text
Art. 13. Het reglement en de wijzigingen in het bestaande reglement worden gedagtekend en ondertekend door de werkgever.
Ingeval artikel 11 wordt toegepast, draagt het reglement of de wijziging in het bestaande reglement ook de handtekening van ten minste twee leden van de ondernemingsraad, die de werknemers vertegenwoordigen.
Het reglement of de wijziging in het bestaande reglement moet het attest bevatten van de regelmatige raadpleging der werknemers.
```

### work-rules-act-1965 p-14934ed1853f7af5150a274c (cited by lk-d1a54e9d-2830-4d28-8511-f8f2046ec70d)

```text
Art. 14.De in de artikelen 11, 12 en 13 voorgeschreven regels zijn niet verbindend:
1° wanneer het gaat om een tijdelijke wijziging van de reglementsbepalingen betreffende de aanvang en het einde van de gewone arbeidsdag, alsmede de rusttijden en zulks ingevolge een afwijking van de bij de wetgeving op de arbeidsduur vastgelegde algemene arbeidsregeling.
De werkgever die gebruik maakt van de bij 1° hierboven bedoelde afwijking, moet ten minste vierentwintig uur vooraf bij een in de lokalen van de inrichting aangeplakt bericht de betrokken werknemers in kennis stellen van de wijziging der regeling.
Het bericht wordt gedagtekend en ondertekend; het vermeldt de datum van inwerkingtreding van de wijziging der regeling waarop het betrekking heeft.
2° in geval van wijziging in de reglementsbepalingen betreffende:
a) de organisatie van de geneeskundige, farmaceutische en verplegingsdienst waar de door een arbeidsongeval getroffene zich moet laten verzorgen;
b) de naam en het adres van de kas voor gezinsbijslag waarbij de werkgever is aangesloten;
c) de naam en het adres van de verlofkas waarbij de werkgever is aangesloten;
d) de naam en het adres van de verzekeringsmaatschappij of van de gemeenschappelijke kas waarbij de werkgever is aangesloten voor de schadeloosstelling van arbeidsongevallen;
e) het adres van de inspectiediensten waar kunnen worden bereikt de ambtenaren en beambten, belast met het toezicht op de toepassing van de wettelijke en reglementaire bepalingen in verband met de bescherming van de werknemers;
f) de naam van het hoofd van de dienst voor veiligheid, gezondheid en verfraaiing van de werkplaatsen;
g) de namen van de leden van het comité voor veiligheid, gezondheid en verfraaiing van de werkplaatsen;
h) de namen van de leden van de ondernemingsraad;
i) de namen van de leden van de syndicale afvaardiging;
j) de naam van de geneesheer (geneesheren), belast met de geneeskundige, farmaceutische en verplegingsdienst, waar de door een arbeidsongeval getroffene zich moet laten verzorgen;
k) de naam en het adres van de met de farmaceutische dienst belaste apothekers en van het ziekenhuis of van de kliniek waar de door een arbeidsongeval getroffene zich zal moeten laten verzorgen wanneer zijn toestand het vereist;
l) de plaats waar de persoon te bereiken is, die overeenkomstig het Algemeen Reglement voor de arbeidsbescherming is aangewezen om de eerste hulp te verlenen;
m) de plaats waar de volgens hetzelfde reglement vereiste verbandkist zich bevindt;
n) de organisatie van de bij datzelfde reglement voorgeschreven medische diensten en vaccinaties;
o) de dagen ter vervanging van de feestdagen;
```

### work-rules-act-1965 p-6351960701595729fabbfa77 (context by lk-d1a54e9d-2830-4d28-8511-f8f2046ec70d)

```text
Art. 11.Ingeval er een ondernemingsraad bestaat, stelt deze het reglement op en brengt de wijzigingen in een bestaand reglement aan.
De leden van de ondernemingsraad hebben het recht, aan de ondernemingsraad ontwerpen van reglement of van wijziging in een bestaand reglement voor te stellen.
Deze ontwerpen worden door de werkgever aan elk lid van de ondernemingsraad medegedeeld.
Zij worden bovendien tegelijk ter kennis van de werknemers gebracht door aanplakking op een zichtbare en toegankelijke plaats binnen de onderneming.
Deze ontwerpen worden door toedoen van de voorzitter op de agenda geplaatst van de ondernemingsraad, die ten vroegste vijftien dagen en uiterlijk dertig dagen na de dag van de aanplakking wordt bijeengeroepen.
Bij gebreke van overeenstemming in de ondernemingsraad over bepalingen van het reglement, wordt het desbetreffende geschil uiterlijk vijftien dagen na de dag van de vergadering van de ondernemingsraad, waarop het gebrek aan overeenstemming definitief is vastgesteld, door de voorzitter ter kennis gebracht van de ambtenaar door de Koning aangewezen krachtens artikel 21. Deze tracht binnen een termijn van dertig dagen de uiteenlopende standpunten te verzoenen.
Indien hij daarin niet slaagt, wordt het geschil binnen vijftien dagen na het proces-verbaal van niet-verzoening, door de voorzitter van de ondernemingsraad bij het bevoegde paritair comité aanhangig gemaakt.
Tijdens een eerstvolgende vergadering doet het paritair comité een laatste verzoeningspoging.
Indien het daarin niet slaagt, wordt het geschil door het paritair comité beslecht. Zijn beslissing is enkel geldig wanneer zij ten minste 75 pct. der stemmen door ieder der partijen uitgebracht, heeft bekomen. [1 Wanneer het ontwerp van wijziging van het bestaand arbeidsreglement betrekking heeft op een uitbreiding van het vastgestelde kader van de gewone arbeidstijd, als bedoeld in artikel 6, § 1, 1°, eerste lid, of op de invoering van een uurrooster dat zich buiten dit kader situeert, is zijn beslissing evenwel geldig wanneer zij de stemmen van minstens alle aanwezige vertegenwoordigers van één representatieve werkgeversorganisatie en van minstens alle aanwezige vertegenwoordigers van één representatieve werknemersorganisatie heeft bekomen. Als in het bestaand arbeidsreglement geen kader van de gewone arbeidstijd, als bedoeld in artikel 6, § 1, 1°, eerste lid, is vastgesteld en het ontwerp van wijziging van dit arbeidsreglement betrekking heeft op de invoering van een uurrooster, is zijn beslissing eveneens geldig wanneer zij de stemmen van minstens alle aanwezige vertegenwoordigers van één representatieve werkgeversorganisatie en van minstens alle aanwezige vertegenwoordigers van één representatieve werknemersorganisatie heeft bekomen.]1
Indien er voor een bedrijfstak geen paritair comité bestaat, maakt de Minister, tot wiens bevoegdheid de arbeid behoort en die door de voorzitter van de ondernemingsraad van het geschil in kennis is gesteld, de zaak aanhangig bij de Nationale Arbeidsraad.
Deze wijst, ten einde uitspraak te doen over het geschil, het paritair comité aan, waaronder de ondernemingen ressorteren die een soortgelijke activiteit hebben.
Binnen acht dagen na de uitspraak wordt de beslissing van het paritair comité door de secretaris ter kennis gebracht van de werkgever en van ieder lid van de ondernemingsraad.
Het arbeidsreglement dat berust op een akkoord of dat eventueel ingevolge een beslissing van het paritair comité gewijzigd is, treedt vijftien dagen na de datum van het akkoord of van de beslissing in werking, tenzij een andere datum voor de inwerkingtreding is vastgesteld.
----------
(1)<W 2026-05-18/10, art. 3, 032; Inwerkingtreding : 01-06-2026>
```

### work-rules-act-1965 p-a063ae74e768efe03f789929 (cited by lk-d1a54e9d-2830-4d28-8511-f8f2046ec70d)

```text
Art. 12.Wanneer er geen ondernemingsraad bestaat, wordt elk ontwerp van reglement of van wijziging in een bestaand reglement opgesteld door de werkgever, die het door aanplakking ter kennis van de werknemers moet brengen.
Elke werknemer kan bovendien een afschrift van de tekst van dat ontwerp ontvangen.
(Gedurende een termijn van vijftien dagen te rekenen van de dag van de aanplakking, houdt de werkgever een register ter beschikking van de werknemers waarin zij, individueel of door toedoen van een personeelsafvaardiging of door toedoen van de vakbondsafvaardiging, hun opmerkingen kunnen optekenen.
Gedurende dezelfde termijn van vijftien dagen kunnen de werknemers of hun afgevaardigden bedoeld in het vorige lid, hun opmerkingen ook bij een behoorlijk ondertekend schrijven toezenden aan de ambtenaar door de Koning aangewezen krachtens artikel 21. Hun naam mag niet medegedeeld of ruchtbaar gemaakt worden.) <W 1994-12-21/31, art. 82, 1°, 008; Inwerkingtreding : 02-01-1995>
Zodra die termijn is verstreken, zendt de werkgever het register ter inzage aan de voornoemde ambtenaar.
Indien hem geen enkele opmerking is medegedeeld en indien in het register geen enkele opmerking voorkomt, treedt het nieuwe reglement of de wijziging in het bestaande reglement de vijftiende dag na die van de aanplakking in werking.
Indien hem opmerkingen zijn medegedeeld of indien in het register opmerkingen van de werknemers voorkomen doet hij deze binnen vier dagen kennen aan de werkgever, die ze door aanplakking ter kennis van de werknemers brengt. Deze ambtenaar tracht binnen een termijn van dertig dagen de uiteenlopende standpunten te verzoenen.
Indien hij daarin slaagt, treedt het nieuwe reglement of de wijziging in het bestaande reglement de achtste dag na die van de verzoening in werking.
(Indien hij daarin niet slaagt, zendt de door de Koning aangewezen ambtenaar onmiddellijk een afschrift van het proces-verbaal van niet-verzoening over aan de Voorzitter van het bevoegd paritair comité. Voor de ondernemingen die gewoonlijk gemiddeld minder dan 50 werknemers tewerkstellen en die geen vakbondsafvaardiging hebben opgericht, moet deze ambtenaar in het proces-verbaal van niet-verzoening, indien het geschil betrekking heeft op de toepassing van de afwijking bedoeld in artikel 20bis of op de verlenging van de referentieperiode van een trimester, bedoeld in artikel 26bis van de arbeidswet van 16 maart 1971, melding maken enerzijds van de door de werkgever aangevoerde motieven die de invoering van deze afwijking of van deze verlenging rechtvaardigen en van de door de werkgever vermelde positieve gevolgen voor de werkgelegenheid of voor de vermindering van de periodes van volledige schorsing van de uitvoering van de arbeidsovereenkomst en van de regeling van gedeeltelijke arbeid geregeld door of krachtens artikel 51 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomst, en anderzijds van de opmerkingen van de werknemers die hetzij opgetekend zijn in dat register van de opmerkingen, hetzij hem rechtstreeks toegezonden zijn, hetzij gemaakt zijn tijdens de verzoeningspogingen betreffende deze afwijkingen of deze verlenging.) <W 1994-12-21/31, art. 82, 2°, 008; Inwerkingtreding : 02-01-1995>
Tijdens een eerstvolgende vergadering doet het paritair comité een laatste verzoeningspoging.
Indien het daarin niet slaagt, wordt het geschil door het paritair comité beslecht. Zijn beslissing is enkel geldig wanneer zij tenminste 75 pct. der stemmen door ieder der partijen uitgebracht, heeft bekomen. [1 Wanneer het ontwerp van wijziging van het bestaand arbeidsreglement betrekking heeft op een uitbreiding van het vastgestelde kader van de gewone arbeidstijd, als bedoeld in artikel 6, § 1, 1°, eerste lid, of op de invoering van een uurrooster dat zich buiten dit kader situeert, is zijn beslissing evenwel geldig wanneer zij de stemmen van minstens alle aanwezige vertegenwoordigers van één representatieve werkgeversorganisatie en van minstens alle aanwezige vertegenwoordigers van één representatieve werknemersorganisatie heeft bekomen. Als in het bestaand arbeidsreglement geen kader van de gewone arbeidstijd, als bedoeld in artikel 6, § 1, 1°, eerste lid, is vastgesteld en het ontwerp van wijziging van dit arbeidsreglement betrekking heeft op de invoering van een uurrooster, is zijn beslissing eveneens geldig wanneer zij de stemmen van minstens alle aanwezige vertegenwoordigers van één representatieve werkgeversorganisatie en van minstens alle aanwezige vertegenwoordigers van één representatieve werknemersorganisatie heeft bekomen.]1
(Indien voor een bedrijfstak geen paritair comité bestaat, maakt de door de Koning aangewezen ambtenaar de zaak aanhangig bij de Nationale Arbeidsraad.) <W 1994-12-21/31, art. 82, 3°, 008; Inwerkingtreding : 02-01-1995>
Deze wijst, ten einde uitspraak te doen over het geschil, het paritair comité aan waaronder de ondernemingen ressorteren die een soortgelijke activiteit hebben.
Binnen acht dagen na de uitspraak wordt de beslissing van het paritair comité door de secretaris ter kennis gebracht van de werkgever.
Het arbeidsreglement dat eventueel is gewijzigd ingevolge een beslissing van het paritair comité, treedt vijftien dagen na de datum van de beslissing in werking, tenzij een andere datum voor de inwerkingtreding is vastgesteld.
----------
(1)<W 2026-05-18/10, art. 4, 032; Inwerkingtreding : 01-06-2026>
```

### work-rules-act-1965 p-10d5d216c57db84506d3ed7b (context by lk-d1a54e9d-2830-4d28-8511-f8f2046ec70d)

```text
Art. 12bis. <ingevoegd bij W 1990-12-29/30, art. 136, 005; Inwerkingtreding : 1991-01-19> In afwijking van de artikelen 11 en 12, worden de bepalingen van de collectieve arbeidsovereenkomst, gesloten ter invoering van een arbeidsregeling overeenkomstig de bepalingen van de collectieve arbeidsovereenkomst nr. 46 van 23 maart 1990 gesloten in de Nationale Arbeidsraad, betreffende de begeleidingsmaatregelen voor ploegenarbeid met nachtprestaties, alsook voor andere vormen van arbeid met nachtprestaties, die het arbeidsreglement wijzigen, in het arbeidsreglement ingevoegd vanaf de neerlegging van deze collectieve arbeidsovereenkomst op de griffie van de Dienst van de collectieve arbeidsbetrekkingen van het Ministerie van Tewerkstelling en Arbeid.
```

### pc200-cao-2025-09-11-construction-white-collar-pension p-16d61760480ab78232eb2d10 (cited by lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89)

```text
Neerlegging-Dépôt: 11/09/2025
Regist.-Enregistr.: 06/10/2025 1.
W: 195635/CO/200
AANVULLEND PARITAIR COMITÉ VOOR DE BE- COMMISSION PARITAIRE AUXILIAIRE POUR EM-
DIEN DEN PLOYÉS
Collectieve arbeidsovereenkomst Convention collective de travail
van 11 september 2025 du 11 septembre 2025
WIJZIGING VAN DE MODIFICATION DE LA CONVENTION COLLEC-
COLLECTIEVE ARBEIDSOVEREENKOMST VAN TIVE DU 13 MARS 2025 RELATIVE AU PLAN DE
13 MAART 2025 BETREFFENDE HET PENSION COMPLÉMENTAIRE SECTORIEL POUR
SECTORAALAANVULLEND LES EMPLOYÉS ACTIVITÉ D'ENTREPRISE
PENSIOENSTELSEL VOOR DE BEDIENDEN ON- CONSTRUCTION
DERNEMINGSACTVITEIT BOUW
Artikel1 Article 1er
Deze collectieve arbeidsovereenkomst is van tee- La présente convention collective de travail s'applique
passing op de Werkgevers en de Bedienden Onder- aux Employeurs et aux Employés Activité d'entreprise
nemingsactiviteit Bouw die ressorteren onder het Construction relevant de la Commission paritaire auxi-
Aanvullend Paritair Comité voor de bedienden en liaire pour employés et tombant sous le champ d'ap-
vallen onder het toepassingsgebied van de collee- plication de la convention collective de travail du
tieve arbeidsovereenkomst van 13 maart 2025 be- 13 mars 2025 relative au régime de pension complé-
```

### pc200-cao-2025-09-11-construction-white-collar-pension p-6c98c6803c77f1ee4bf27f3a (cited by lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89)

```text
treffende het sectoraal aanvullend pensioenstelsel mentaire sectoriel pour les Employés Activité d'entre-
voor de Bedienden Ondernemingsactiviteit Bouw prise Construction (numéro d'enregistrement
(met registratienummer 192922/CO/200). 192922/CO/200).
Artikel2 Article 2
Ingevolge de gewijzigde wet- en regelgeving over de À la suite de la modification de la législation et de la
jaarlijkse vakantie voor werknemers die ziek worden réglementation relatives aux congés annuels des tra-
tijdens hun jaarlijkse vakantie en het vakantiegeld vailleurs qui tombent malades pendant leurs congés
voor de overgedragen vakantiedagen, werd een annuels et au pécule de vacances pour les jours de
nieuwe DmfA bezoldigingscode gecreëerd, zijnde congé reportés, un nouveau code de rémunération
DmfA bezoldigingscode 15. DmfA a été créé, à savoir le code de rémunération
DmfA 15.
Bijgevolg is het referteloon, zoals vermeld in artikel Par conséquent, le salaire de référence, tel que visé à
11 van de collectieve arbeidsovereenkomst van 13 l'article 11 de la convention collective de travail du 13
maart 2025 betreffende het sectoraal aanvullend mars 2025 relative au régime de pension complémen-
pensioenstelsel voor de Bedienden Ondernemings- taire sectoriel pour les Employés Activité d'entreprise
activiteit Bouw (met registratienummer Construction (numéro d'enregistre-
192922/CO/200) en het referteloon voor een effec- ment 192922/CO/200) et le salaire de référence pour
tieve dienstperiode, zoals vermeld in artikel 4.28 van une période de travail effective, tel que visé à l'ar-
het Pensioenreglement van het SAP Bedienden On- ticle 4.28 du Règlement de pension de la PCS Em-
dernemingsactiviteit Bouw, gelijk aan het aan de so- ployés Activité d'entreprise Construction, correspon-
```

### pc200-cao-2025-03-13-construction-white-collar-pension p-29d75c374689b84e997fab85 (context by lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89)

```text
uit de betrokken kwartaalstaat voor de ressort explicitement du compte trimestriel
RSZlDmfA-aangifte, maal1 ,0368. correspondant de la déclaration ONSS/DmfA,
multiplié par 1,0368.
```

### pc200-cao-2025-03-13-construction-white-collar-pension p-7b08dfbd335b036a065fe454 (cited by lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89)

```text
§2 Met ingang van 1 januari 2026 wordt de § 2 A compter du 1er janvier 2026, la cotisation
globale patronale bijdrage voor elke actieve patronale globale pour chaque affilié actif à la
aangeslotene bij het SAP Bedienden PCS Employés Activité d'entreprise Construction
Ondernemingsactiviteit Bouw opgetrokken naar sera portée à 2,23 % du salaire de référence.
2,23 % van het referteloon.
Deze globale patronale bijdrage wordt opgedeeld Cette cotisation patronale globale est répartie en
in
(i) de patronale bijdrage voor de (i) une cotisation patronale en vue du
financiering van de pensioentoezegging financement de l'engagement de
ter dekking van de pensioenbijdrage, de pension pour couvrir la cotisation
bijdrage voor de aanleg van een buffer pension, la cotisation pour la
binnen het Afzonderlijk Vermogen création d'un buffer au sein du
Pensioen Bedienden Patrimoine distinct Pension
Ondernemingsactiviteit Bouw van Employés Activité d'entreprise
Pensio B OFP en de bijzondere RSZ- Construction de Pensio B OFP et la
bijdrage van 8,86%, is gelijk aan 2,105% cotisation spéciale de l'ONSS de
van het referteloon. ; 8,86 %, qui correspond à 2,105 % du
(ii) de patronale bijdrage voor de salaire de référence.
financiering van de (ii) une cotisation patronale en vue du
solidariteitstoezegging ter dekking van financement de l'engagement de
```

### pc200-cao-2025-03-13-construction-white-collar-pension p-366a1694db94c97fb1b8748e (cited by lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89)

```text
de solidariteitsbijdrage is gelijk aan solidarité pour couvrir la contribution
0,085% van het referteloon; de solidarité égale à 0,085 % du
(iii) de bijdrage ter dekking van de salaire de référence;
beheerskosten, gelijk aan 0,04% van het (iii) la cotisation visant à couvrir les frais
referteloon. de gestion qui équivaut à 0,04 % du
salaire de référence.
De vermenigvuldiging met de factor 1,0368 La multiplication par le facteur 1,0368 sera
krijgt uitvoering door de bovenstaande mise en œuvre en augmentant les
percentages overeenkomstig te verhogen. pourcentages susmentionnés en
conséquence.
```

### pc200-cao-2025-03-13-construction-white-collar-pension p-d7a2c70040adb821ce24129c (cited by lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89)

```text
§3 De globale patronale bijdrage, zal door de § 3 La cotisation patronale sera perçue par
Rijksdienst voor Sociale Zekerheid (RSZ), l'Office national de la sécurité sociale (ONSS)
overeenkomstig artikel 7 van de wet van 7 januari conformément à l'article 7 de la loi du
1958 betreffende de Fondsen voor 7 janvier 1958 concernant les Fonds de Sécurité
bestaanszekerheid, worden geïnd bij aile d'Existence, auprès de tous les Employeurs
Werkgevers die onder het toepassingsgebied couverts par le champ d'application de la PCS
vallen van het SAP Bedienden Employés Activité d'entreprise Construction. Une
Ondernemingsactiviteit Bouw. Hiertoe wordt door convention de gestion est conclue entre
de Inrichter een beheersovereenkomst gesloten l'Organisateur et l'Office national de la sécurité
met de Rijksdienst voor Sociale Zekerheid. sociale à cette fin.
Voor de inning van de voormelde patronale Pour la perception de la contribution patronale
bijdrage wordt gebruik gemaakt van de susmentionnée, la technique de perception
gedifferentieerde RSZ-inningstechniek waarbij différenciée de l'ONSS est appliquée, qui
de bijdrage voor het SAP Bedienden distingue la contribution pour la PCS Employés
Ondernemingsactiviteit Bouw wordt Activité d'entreprise Construction des autres
afgescheiden van de andere trimestriële contributions trimestrielles destinées au fonds de
bijdragen bestemd voor het fonds voor sécurité d'existence Fonds social CP 200.
bestaanszekerheid Sociaal Fonds PC 200.
De bijzondere RSZ-bijdrage van 8,86 % op de La cotisation spéciale à l'ONSS de 8,86 % sur la
patronale bijdrage ter dekking van de cotisation patronale visant à couvrir la cotisation
```

### pc200-cao-2025-03-13-construction-white-collar-pension p-7f6c4f25e168c46852076071 (context by lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89)

```text
pensioenbijdrage en de bijdrage voor de aanleg de pension ainsi que la cotisation visant à
van een buffer binnen het Afzonderlijk Vermogen constituer un buffer dans le Patrimoine distinct
Pensioen Bedienden Ondernemingsactiviteit Pension Employés Activité d'entreprise
Bouw van Pensio B OFP wordt voldaan ten Construction de Pensio B OFP, est versée à
aanzien van de Rijksdienst voor de Sociale l'Office national de la sécurité sociale et est
Zekerheid en wordt door de RSZ zelf afgehouden retenue à la source par l'ONSS même. Par
aan de bron. Bijgevolg moeten de Werkgevers, conséquent, les Employeurs entrant dans le
die onder het toepassingsgebied vallen van het champ d'application de la PCS Employés Activité
SAP Bedienden Ondernemingsactiviteit Bouw, d'entreprise Construction ne doivent pas calculer
de bijzondere RSZ-bijdrage van 8,86 % niet apart ni déclarer séparément la cotisation spéciale à
berekenen en aangeven. l'ONSS de 8,86 %.
```

### pc200-cao-2025-09-11-construction-white-collar-pension p-af80d2df0f31afdf17895d20 (cited by lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89)

```text
ciale zekerheidsbijdragen onderworpen brutoloon dent aux salaires bruts soumis aux cotisations de sé-
aangegeven met DmfA bezoldigingscodes 1,3,4, 14 curité sociale déclarés sous les codes de rémunéra-
en 15, zoals dit uitdrukkelijk blijkt uit de betrokken tion DmfA 1, 3, 4, 14 et 15, comme il ressort explicite-
kwartaalstaat voor de RSZ/DmfA-aangifte, maal ment du compte trimestriel correspondant de la décla-
1,0368. ration ONSS/DmfA, multiplié par 1,0368.
Artikel3 Article 3
```

### pc200-cao-2025-09-11-construction-white-collar-pension p-35915c67895f55555d7a2b00 (cited by lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89)

```text
§1 Deze collectieve arbeidsovereenkomst treedt in § 1er La présente convention collective de travail entre
werking op 1 januari 2026 en wordt gesloten voor on- en vigueur le 1er janvier 2026 et est conclue pour une
bepaalde duur. durée indéterminée.
1
2.
```

### pc200-cao-2025-09-11-construction-white-collar-pension p-02453ef9d839eced1f9d39e0 (context by lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89)

```text
§2 Deze collectieve arbeidsovereenkomst kan enkel § 2 La présente convention collective ne peut être dé-
bij eenparig akkoord van de partijen met inachtne- noncée qu'avec l'accord unanime des parties moyen-
ming van een opzeggingstermijn van 6 maanden nant un préavis de six mois. La dénonciation est noti-
worden opgezegd. De opzegging wordt betekend bij fiée par lettre recommandée au président de CP 200
aangetekend schrijven aan de voorzitter van PC 200 et à chacune des autres parties signataires.
en aan elk van de andere ondertekenende partijen.
Artikel4 Article 4
Deze collectieve arbeidsovereenkomst wordt neer- La présente convention collective de travail est dépo-
gelegd ter griffie van de Aigemene Directie Collee- sée au greffe de la Direction générale Relations col-
tieve Arbeidsbetrekkingen van de Federale Over- lectives de travail du Service public fédéral Emploi,
heidsdienst Werkgelegenheid, Arbeid en Sociaal Travail et Concertation sociale et il est demandé
Overleg en de algemeen verbindende kracht bij Ko- qu'elle soit rendue obligatoire par Arrêté royal.
ninklijk Besluit wordt gevraagd.
2
```

### pc200-cao-2025-03-13-construction-white-collar-pension p-e46c43c7b632a676560af09f (context by lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89)

```text
Artikel 12 - Duur van de overeenkomst - Article 12 - Durée de la convention -
opzeggings- en opheffingsprocedure procédure de dénonciation et d'abrogation
```

### pc200-cao-2025-03-13-construction-white-collar-pension p-fa208103d8c486fc8f3b4d54 (cited by lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89)

```text
§1 Deze collectieve arbeidsovereenkomst treedt § 1 La présente convention collective de travail
in werking op 1 januari 2026 en wordt gesloten entre en vigueur le 1er janvier 2026 et est conclue
voor onbepaalde duur, met dien verstande dat pour une durée indéterminée, étant entendu que
het SAP Bedienden Ondernemingsactiviteit la PCS Employés Activité d'entreprise
Bouw van toepassing is sinds 1 januari 2023. Construction s'applique depuis le
Deze collectieve arbeidsovereenkomst vervangt 1 janvier 2023.
er La présente convention
de collectieve arbeidsovereenkomst van 8 collective de travail remplace la convention
december 2022 tot invoering van een sectoraal collective de travail du 8 décembre 2022
aanvullend pensioenstelsel voor de bedienden instaurant un régime de pension complémentaire
ondernemingsactiviteit bouw (registratienummer sectoriel pour les Employés Activité d'entreprise
177842/CO/200) en de collectieve Construction (numéro d'enregistrement
arbeidsovereenkomst van 14 september 2023 tot 177842/CO/200) et la convention collective de
wijziging van de collectieve arbeidsovereenkomst travail du 14 septembre 2023 modifiant la
van 8 december 2022 tot invoering van een convention collective de travail du 8
sectoraal aanvullend pensioenstelsel voor de décembre 2022 instaurant un régime de pension
bedienden ondernemingsactiviteit bouw complémentaire sectoriel pour les Employés
(registratienummer 182603/CO/200). Activité d'entreprise Construction (numéro
d'enregistrement 182603/CO/200).
```

### pc200-cao-2025-03-13-construction-white-collar-pension p-e6bb0c60b2fadfdcd2489558 (context by lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89)

```text
§2 Deze collectieve arbeidsovereenkomst kan § 2 La présente convention collective ne peut être
enkel bij eenparig akkoord van de partijen met dénoncée qu'avec l'accord unanime des parties
inachtneming van een opzeggingstermijn van 6 et moyennant un délai de préavis de six mois. La
maanden worden opgezegd. De opzegging wordt dénonciation est notifiée par lettre recommandée
betekend bij aangetekend schrijven aan de au président de CP 200 et à chacune des autres
voorzitter van PC 200 en aan elk van de andere parties signataires.
ondertekenende partijen.
```

### pc200-cao-2025-03-13-construction-white-collar-pension p-ec0d2f64432b495c0dfbd91f (context by lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89)

```text
§4 De Inrichter zal de ontvangen patronale §4 L'Organisateur transfère ensuite les
bijdragen vervolgens doorstorten naar de cotisations patronales reçues à l'organisme de
pensioeninstelling, waar: pension, où :
de patronale bijdragen voor de les cotisations patronales visant à
financiering van de pensioentoezegging financer l'engagement de pension sont
worden ondergebracht in het placées dans le Patrimoine distinct
Afzonderlijk Vermogen Pensioen Pension Employés Activité d'entreprise
Bedienden Ondernemingsactiviteit Construction;
Bouw; les cotisations patronales visant à
de patronale bijdragen voor de financer l'engagement de solidarité sont
financlering van de placées dans le Patrimoine distinct
solidariteitstoezegging worden Solidarité Employés Activité d'entreprise
ondergebracht in het Afzonderlijk Construction.
Vermogen Solidariteit Bedienden
Ondernemingsactiviteit Bouw.
De pensioenbijdrage ("Dotatie" genoemd in het La cotisation pension (appelée « Dotation» dans
pensioenreglement), die gelijk is aan: le règl/leitension) égale:
1,10% van het referteloon voor een à 1,10 % du salaire de référence d'un
kwartaal, voor de periode van 1 januari trimestre pour la période s'étendant du
2023 t.e.m. 31 december 2025; 1er janvier 2023 au 31 décembre 2025
```

### pc200-cao-2025-03-13-construction-white-collar-pension p-7803a5beb92e6770f9abadff (cited by lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89)

```text
inclus;
1,80% van het referteloon voor een
1,80 % du salaire de référence d'un
kwartaal, vanaf 1 januari 2026;
trimestre à compter du 1er janvier 2026.
wordt op de eerste dag van het kwartaal waarin est inscrite sur les comptes individuels des affiliés
de effectieve dienstperiode is gesitueerd le premier jour du trimestre qui couvre la période
ingeschreven op de individuele rekeningen van de service effective.
de aangeslotenen.
De praktische aspecten van de doorstorting van Les modalités pratiques du versement de la
patronale bijdrage naar de pensioeninstelling en cotisation patronale à l'organisme de pension et
de verdere toebedeling ervan in het Afzonderlijk de l'affectation ultérieure de cette cotisation au
Vermogen Pensioen Bedienden Patrimoine distinct Pension Employés Activité
Ondernemingsactiviteit Bouw en het Afzonderlijk d'entreprise Construction et au Patrimoine
Vermogen Solidariteit Bedienden distinct Solidarité Pension Employés Activité
Ondernemingsactiviteit Bouw worden vastgelegd d'entreprise Construction sont fixées dans une
in een beheersovereenkomst tussen de Inrichter convention de gestion conclue entre
en de pensioeninstelling. l'Organisateur et l'organisme de pension.
```

### pc200-cao-2025-03-13-construction-white-collar-pension p-17a532824c3ecaee7cbd8350 (context by lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89)

```text
§5 De Inrichter is verantwoordelijk voor de § 5 L'Organisateur est tenu de combler tout
aanzuivering van de tekorten van de wettelijke déficit de la garantie de rendement minimale
minimum rendementsgarantie voorzien in artikel légale prévue à l'article 24, § 2, de la LPC (ci-
24 §2 van de WAP (hierna 'WAP- après « garantie de rendement LPC»). La
rendementsgarantie'). De WAP- garantie de rendement LPC doit être assurée au
rendementsgarantie moet worden gegarandeerd moment du transfert individuel des réserves
op het moment van de individuele overdracht van acquises par les affiliés après la sortie, au
de verworven reserves door de aangeslotenen moment de la pension ou lorsque les prestations
na uittreding, op het moment van pensionering of sont exigibles, ou au moment de l'abrogation de
wanneer de prestaties verschuldigd zijn, of op het
moment van opheffing van het SAP Bedienden la PCS Employés Activité d'entreprise
Ondernemingsactiviteit Bouw. Construction.
Onder meer in het kader van de WAP- Dans le cadre de la garantie de rendement LPC
rendementsgarantie zal in het Afzonderlijk notamment, un buffer sera constitué dans le
Vermogen Pensioen Bedienden Patrimoine distinct Pension Employés Activité
Ondernemingsactiviteit Bouw een buffer d'entreprise Construction pour couvrir toute
aangelegd worden ter dekking van het eventuele différence entre les montants inscrits sur les
verschil tussen de bedragen inschreven op de comptes individuels des affiliés à la PCS
individuele rekeningen van de aangeslotenen bij Employés Activité d'entreprise Construction et
het SAP Bedienden Ondernemingsactiviteit ces montants complétés par la garantie de
```

### pc200-pension-binding-royal-decree-2025-08-29 p-f9741516433e976c13896263 (cited by lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89)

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
Belgisch Staatsblad
Inhoudstafel van 2 oktober 2025
Numac : 2025005287
2025005287
```

### pc200-pension-binding-royal-decree-2025-08-29 p-ef21cba3e604c6fff2f2dad2 (context by lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
29 AUGUSTUS 2025. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 13 maart 2025, gesloten in het Aanvullend Paritair Comité voor de bedienden, betreffende het sectoraal aanvullend pensioenstelsel voor de Bedienden Ondernemingsactiviteit Bouw (1)
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van het Aanvullend Paritair Comité voor de bedienden;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### pc200-pension-binding-royal-decree-2025-08-29 p-6e2f8d09255341a390ff601f (cited by lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 13 maart 2025, gesloten in het Aanvullend Paritair Comité voor de bedienden, betreffende het sectoraal aanvullend pensioenstelsel voor de Bedienden Ondernemingsactiviteit Bouw.
```

### pc200-pension-binding-royal-decree-2025-08-29 p-442eec56a905a90168046243 (cited by lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 29 augustus 2025.
FILIP
Van Koningswege :
De Minister van Werk,
D. CLARINVAL
_______
Nota
(1) Verwijzing naar het Belgisch Staatsblad :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
Bijlage
Aanvullend Paritair Comité voor de bedienden
Collectieve arbeidsovereenkomst van 13 maart 2025
Sectoraal aanvullend pensioenstelsel voor de Bedienden Ondernemingsactiviteit Bouw (Overeenkomst geregistreerd op 7 april 2025 onder het nummer 192922/CO/200)
```

### pc200-pension-binding-royal-decree-2025-08-29 p-fecacf755ae153bc67d6f950 (cited by lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89; excerpt; retrieve the complete passage with source.passages)

```text
[... 8 characters before]
1. Begripsomschrijvingen
Voor de toepassing van deze collectieve arbeidsovereenkomst moeten de hierna vermelde begrippen als volgt worden begrepen :
- Afzonderlijk Vermogen Pensioen Bedienden Ondernemingsactiviteit Bouw : het afzonderlijk vermogen in de zin van de wet van 27 oktober 2006 betreffende het toezicht op de instellingen voor bedrijfspensioenvoorziening ("WIBP"), ingericht in Pensio B OFP (instelling voor bedrijfspensioenvoorziening, vergund op 18 december 2007, met identificatienummer toegekend door de FSMA 50.584 en met ondernemingsnummer : 0888.025.595, met maatschappelijke zetel te 1000 Brussel, Koningsstraat 132, bus 3, dat bestaat uit de activa en de verplichtingen die betrekking hebben op de pensioentoezegging van het SAP Bedienden Ondernemingsactiviteit Bouw;
- Afzonderlijk Vermogen Solidariteit Bedienden Ondernemingsactiviteit Bouw : het afzonderlijk vermogen in de zin van de wet van 27 oktober 2006 betreffende het toezicht op de instellingen voor bedrijfspensioenvoorziening ("WIBP"), ingericht in Pensio B OFP (instelling voor bedrijfspensioenvoorziening, vergund op 18 december 2007, met identificatienummer toegekend door de FSMA 50.584 en met ondernemingsnummer : 0888.025.595, met maatschappelijke zetel te 1000 Brussel, Koningsstraat 132, bus 3), dat bestaat uit de activa en de verplichtingen die betrekking hebben op de solidariteitstoezegging van het SAP Bedienden Ondernemingsactiviteit Bouw;
- Bedienden Ondernemingsactiviteit Bouw : de PC 200 bedienden, die werkzaam zijn in de Ondernemingsactiviteit Bouw (met uitsluiting van de studenten en leerlingen) en zich in een vergelijkbare situatie bevinden als de arbeiders die werkzaam zijn in de Ondernemingsactiviteit Bouw (dit is de arbeiders die onder PC 124 ressorteren) met wie zij voor doeleinden van het aanvullend pensioen "spiegelen" in de zin van artikel 14 van de WAP, en die overeenkomstig de regels van deze collectieve arbeidsovereenkomst worden toegewezen aan deze specifieke subcategorie;
- CAO van 1 juli 2019 : de collectieve arbeidsovereenkomst van 1 juli 2019 gesloten in het PC 200 betreffende de koopkracht in het kader van het koninklijk besluit van 19 april 2019 tot uitvoering van artikel 7, § 1 van de wet van 26 juli 1996 tot bevordering van de werkgelegenheid en tot preventieve vrijwaring van het concurrentievermogen met registratienummer 152849/CO/200, zoals gewijzigd inzake de termijnen door de collectieve arbeidsovereenkomst van 18 november 2021 gesloten in het PC 200 met registratienummer 168827/CO/200;
- Harmonisatieverplichting : de wettelijke verplichting tot harmonisering van de aanvullende pensioenen voor arbeiders en bedienden in de zin van de WAP;
- Hoofdzakelijkheidscriterium : in situaties waar Werkgevers ressorteren onder meerdere paritaire (sub)comités voor hun arbeiders houdt het hoofdzakelijkheidscriterium in dat de PC 200 Bedienden moeten vergeleken worden met hun collega arbeiders die werken in de hoofdactiviteit van hun Werkgever. De hoofdactiviteit wordt voor doeleinden van artikel 14 van de WAP bepaald als de Ondernemingsactiviteit waar de W
[... 4246 characters after]
```

### pc200-pension-binding-royal-decree-2025-08-29 p-e2fba0b44943d9d6875a157b (context by lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89)

```text
§ 1. Met ingang van 1 januari 2023 tot 1 januari 2026 gebeurde de financiering van het SAP Bedienden Ondernemingsactiviteit Bouw via een globale patronale bijdrage die voor elke actieve aangeslotene bij het SAP Bedienden Ondernemingsactiviteit Bouw gelijk is aan 1,28 pct. van het referteloon (ter dekking van de pensioenbijdrage, de bijdrage voor de aanleg van een buffer binnen het Afzonderlijk Vermogen Pensioen Bedienden Ondernemingsactiviteit Bouw van Pensio B OFP om toekomstige financieringstekorten te vermijden en de bijzondere RSZ-bijdrage van 8,86 pct.), vermeerderd met 0,02 pct. van het referteloon ter dekking van de beheerskosten.
Het referteloon is gelijk aan het aan de socialezekerheidsbijdragen onderworpen brutoloon aangegeven met DmfA bezoldigingscodes 1, 3 en 4, alsook vanaf 1 januari 2024 met DmfA-bezoldigingscode 14, zoals dit uitdrukkelijk blijkt uit de betrokken kwartaalstaat voor de RSZ/DmfA-aangifte, maal 1,0368.
```

### pc200-pension-binding-royal-decree-2025-08-29 p-92660ca9d1390e4355ac2640 (cited by lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89)

```text
§ 2. Met ingang van 1 januari 2026 wordt de globale patronale bijdrage voor elke actieve aangeslotene bij het SAP Bedienden Ondernemingsactiviteit Bouw opgetrokken naar 2,23 pct. van het referteloon.
Deze globale patronale bijdrage wordt opgedeeld in :
(i) de patronale bijdrage voor de financiering van de pensioentoezegging ter dekking van de pensioenbijdrage, de bijdrage voor de aanleg van een buffer binnen het Afzonderlijk Vermogen Pensioen Bedienden Ondernemingsactiviteit Bouw van Pensio B OFP en de bijzondere RSZ bijdrage van 8,86 pct., is gelijk aan 2,105 pct. van het referteloon;
(ii) de patronale bijdrage voor de financiering van de solidariteitstoezegging ter dekking van de solidariteitsbijdrage is gelijk aan 0,085 pct. van het referteloon;
(iii) de bijdrage ter dekking van de beheerskosten, gelijk aan 0,04 pct. van het referteloon.
De vermenigvuldiging met de factor 1,0368 krijgt uitvoering door de bovenstaande percentages overeenkomstig te verhogen.
```

### pc200-pension-binding-royal-decree-2025-08-29 p-52d95bf356eb0e5a354abf4d (context by lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89)

```text
§ 3. De globale patronale bijdrage, zal door de Rijksdienst voor Sociale Zekerheid (RSZ), overeenkomstig artikel 7 van de wet van 7 januari 1958 betreffende de fondsen voor bestaanszekerheid, worden geïnd bij alle Werkgevers die onder het toepassingsgebied vallen van het SAP Bedienden Ondernemingsactiviteit Bouw. Hiertoe wordt door de Inrichter een beheersovereenkomst gesloten met de Rijksdienst voor Sociale Zekerheid.
Voor de inning van de voormelde patronale bijdrage wordt gebruik gemaakt van de gedifferentieerde RSZ-inningstechniek waarbij de bijdrage voor het SAP Bedienden Ondernemingsactiviteit Bouw wordt afgescheiden van de andere trimestriële bijdragen bestemd voor het fonds voor bestaanszekerheid Sociaal Fonds PC 200.
De bijzondere RSZ-bijdrage van 8,86 pct. op de patronale bijdrage ter dekking van de pensioenbijdrage en de bijdrage voor de aanleg van een buffer binnen het Afzonderlijk Vermogen Pensioen Bedienden Ondernemingsactiviteit Bouw van Pensio B OFP wordt voldaan ten aanzien van de Rijksdienst voor de Sociale Zekerheid en wordt door de RSZ zelf afgehouden aan de bron. Bijgevolg moeten de Werkgevers, die onder het toepassingsgebied vallen van het SAP Bedienden Ondernemingsactiviteit Bouw, de bijzondere RSZ-bijdrage van 8,86 pct. niet apart berekenen en aangeven.
```

### pc200-pension-binding-royal-decree-2026-03-01 p-3c6e9e9b9ffd2d3e2eb77446 (cited by lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89)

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
Belgisch Staatsblad
Inhoudstafel van 13 maart 2026
Numac : 2025203576
2025203576
```

### pc200-pension-binding-royal-decree-2026-03-01 p-c1a5f77a0e869f3d63ac406c (context by lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
1 MAART 2026. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 11 september 2025, gesloten in het Aanvullend Paritair Comité voor de bedienden, tot wijziging van de collectieve arbeidsovereenkomst van 13 maart 2025 betreffende het sectoraal aanvullend pensioenstelsel voor de Bedienden Ondernemingsactiviteit Bouw (1)
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van het Aanvullend Paritair Comité voor de bedienden;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### pc200-pension-binding-royal-decree-2026-03-01 p-6789bf04c4eb374275870312 (cited by lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 11 september 2025, gesloten in het Aanvullend Paritair Comité voor de bedienden, tot wijziging van de collectieve arbeidsovereenkomst van 13 maart 2025 betreffende het sectoraal aanvullend pensioenstelsel voor de Bedienden Ondernemingsactiviteit Bouw.
```

### pc200-pension-binding-royal-decree-2026-03-01 p-e144dbb45576abdbb13e0588 (cited by lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 1 maart 2026.
FILIP
Van Koningswege :
De Minister van Werk,
D. CLARINVAL
_______
Nota
(1) Verwijzing naar het Belgisch Staatsblad :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
Bijlage
Aanvullend Paritair Comité voor de bedienden
Collectieve arbeidsovereenkomst van 11 september 2025
Wijziging van de collectieve arbeidsovereenkomst van 13 maart 2025 betreffende het sectoraal aanvullend pensioenstelsel voor de Bedienden Ondernemingsactiviteit Bouw (Overeenkomst geregistreerd op 6 oktober 2025 onder het nummer 195635/CO/200)
```

### pc200-pension-binding-royal-decree-2026-03-01 p-0e56a54fd3ebd06863cbe1fd (context by lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing op de werkgevers en de Bedienden Ondernemingsactiviteit Bouw die ressorteren onder het Aanvullend Paritair Comité voor de bedienden en vallen onder het toepassingsgebied van de collectieve arbeidsovereenkomst van 13 maart 2025 betreffende het sectoraal aanvullend pensioenstelsel voor de Bedienden Ondernemingsactiviteit Bouw (met registratienummer 192922/CO/200).
```

### pc200-pension-binding-royal-decree-2026-03-01 p-c36516ca13e7520d9f8a9d03 (cited by lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89)

```text
Art. 2. Ingevolge de gewijzigde wet- en regelgeving over de jaarlijkse vakantie voor werknemers die ziek worden tijdens hun jaarlijkse vakantie en het vakantiegeld voor de overgedragen vakantiedagen, werd een nieuwe DmfA-bezoldigingscode gecreëerd, zijnde DmfA-bezoldigingscode 15.
Bijgevolg is het referteloon, zoals vermeld in artikel 11 van de collectieve arbeidsovereenkomst van 13 maart 2025 betreffende het sectoraal aanvullend pensioenstelsel voor de Bedienden Ondernemingsactiviteit Bouw (met registratienummer 192922/CO/200) en het referteloon voor een effectieve dienstperiode, zoals vermeld in artikel 4.28 van het Pensioenreglement van het SAP Bedienden Ondernemingsactiviteit Bouw, gelijk aan het aan de socialezekerheidsbijdragen onderworpen brutoloon aangegeven met DmfA-bezoldigingscodes 1, 3, 4, 14 en 15, zoals dit uitdrukkelijk blijkt uit de betrokken kwartaalstaat voor de RSZ/DmfA-aangifte, maal 1,0368.
```

### pc200-pension-binding-royal-decree-2026-03-01 p-eae6eee0c290259a98aedabd (context by lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89)

```text
Art. 3. § 1. Deze collectieve arbeidsovereenkomst treedt in werking op 1 januari 2026 en wordt gesloten voor onbepaalde duur.
```

### pc200-pension-binding-royal-decree-2025-08-29 p-3df1f5fab22c1387e0182833 (cited by lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89)

```text
Art. 4. Definities
Voor de toepassing van het Pensioenreglement, hebben de begrippen met een hoofdletter de betekenis eraan gegeven in dit artikel.
4.1. Aangeslotene : de definitie van Aangeslotene omvat volgende drie categorieën :
- Actieve Aangeslotene : de Bediende Ondernemingsactiviteit Bouw die de aansluitingsvoorwaarden van artikel 5 van het Pensioenreglement vervult en blijft vervullen;
- Passieve Aangeslotene : de Actieve Aangeslotene die, bij zijn Uittreding, Verworven Reserves verkregen heeft en die beslist heeft om zijn Verworven Reserves in het Pensioenfonds te laten;
- Gepensioneerde Aangeslotene : de gewezen Actieve en de gewezen Passieve Aangeslotene die een trimestriële rente-uitkering ontvangen in uitvoering van het Pensioenreglement.
4.2. Aanvullend Pensioenkapitaal : het voordeel bepaald in artikel 8.1. van het Pensioenreglement.
4.3. Actuaris : de actuariële functie van het Pensioenfonds.
4.4. Afzonderlijk Vermogen Pensioen Bedienden Ondernemingsactiviteit Bouw : het afzonderlijk vermogen in de zin van de wet van 27 oktober 2006 betreffende het toezicht op de instellingen voor bedrijfspensioenvoorziening, dat bestaat uit de activa en de verplichtingen die betrekking hebben op de pensioentoezegging van het Sectoraal Aanvullend Pensioenstelsel ingericht ten gunste van de Bedienden Ondernemingsactiviteit Bouw.
4.5. Bediende : een werknemer verbonden krachtens een arbeidsovereenkomst voor bedienden, zoals bepaald in de toepasselijke wetgeving ter zake. Voor alle duidelijkheid wordt gepreciseerd dat personen tewerkgesteld als uitzendkracht, via uitzendarbeid of terbeschikkingstelling, alsook deze tewerkgesteld krachtens een overeenkomst voor studentenarbeid, leerovereenkomst of leerverbintenis, niet beschouwd worden als Bediende.
4.6. Bedienden Ondernemingsactiviteit Bouw : de Bedienden, die vallen onder de bevoegdheid van het Aanvullend Paritair Comité voor de Bedienden (PC 200) en die werkzaam zijn in de Ondernemingsactiviteit Bouw en zich in een vergelijkbare situatie bevinden als de arbeiders die werkzaam zijn in de Ondernemingsactiviteit Bouw met wie zij voor doeleinden van het aanvullend pensioen "spiegelen" in de zin van artikel 14 van de WAP, en die vallen onder de CAO SAP Bedienden Ondernemingsactiviteit Bouw en die overeenkomstig de regels van de CAO SAP Bedienden Ondernemingsactiviteit Bouw worden toegewezen aan deze specifieke subcategorie.
4.7. Begunstigde : de perso(o)n(en) die overeenkomstig artikel 10.2. van het Pensioenreglement aanspraak kan/kunnen maken op een Kapitaal-Overlijden in geval van overlijden van een Actieve of Passieve Aangeslotene.
4.8. Buffer : het positief verschil tussen het vermogen van het Afzonderlijk Vermogen Pensioen Bedienden Ondernemingsactiviteit Bouw in het Pensioenfonds enerzijds en anderzijds (i) de bedragen ingeschreven op de Individuele Rekeningen van de Aangeslotenen en (ii) de Vestigingskapitalen van de Rentegenieters.
4.9. Datum van Betaling : de datums bepaald in artikels 16 en 17 van het Pensioenreglement.
4.10. Derde Werkgever : de natuurlijke of rechtspersoon die geen Werkgever is omdat hij hetzij (i) niet ressorteert onder het Aanvullend Paritair Comité voor de bedienden (PC 200), hetzij (ii) niet actief is in de Ondernemingsactiviteit Bouw, hetzij (iii) niet valt onder het toepassingsgebied van het Sectoraal Aanvullend Pensioenstelsel.
4.11. Dotatie(s) : de patronale bijdrage(n) bepaald in artikel 6 van het Pensioenreglement, die door de RSZ geïnd wordt bij de Werkgever conform de modaliteiten bepaald in de CAO SAP Bedienden Ondernemingsactiviteit Bouw.
4.12. Effectieve Dienstperiode : de periode waarvoor een Dotatie betaald wordt op basis van het "Referteloon van een Effectieve Dienstperiode".
4.13. Gelijkgestelde Periode : de periode bepaald in het Solidariteitsreglement waarvoor een Dotatie betaald wordt op basis van het "Referteloon van een Gelijkgestelde Periode".
4.14. Individuele Rekening : de binnen het Afzonderlijk Vermogen Pensioen Bedienden Ondernemingsactiviteit Bouw in het Pensioenfonds geopende individuele rekeningen, voor en op naam van elke Actieve Aangeslotene, die gecrediteerd worden met de Dotatie en het Toegewezen Rendement, alsook de binnen het Afzonderlijk Vermogen Pensioen Bedienden Ondernemingsactiviteit Bouw in het Pensioenfonds geopende individuele rekeningen, voor en op naam van elke Passieve Aangeslotene, die gecrediteerd worden met het Toegewezen Rendement.
4.15. Inrichter : het "Fonds voor Bestaanszekerheid voor de Sectorale Aanvullende Pensioenen Bouwbedrijf - fbzp-fsep Constructiv", opgericht bij CAO van 16 november 2006 (met registratienummer 81548/CO/124) en omgevormd tot en aangeduid als multi-sectorale inrichter van zowel het sociaal sectoraal pensioenstelsel van de arbeiders van het Paritair Comité voor het bouwbedrijf (PC 124), het Construo Plan genoemd, als van het Sectoraal Aanvullend Pensioenstelsel voor de Bedienden Ondernemingsactiviteit Bouw van het Aanvullend Paritair Comité voor de bedienden (PC 200) door de representatieve organisaties van het Paritair Comité voor het bouwbedrijf (PC 124) enerzijds en de representatieve organisaties van het Aanvullend Paritair Comité voor de bedienden (PC 200), anderzijds via de CAO hiertoe gesloten in het Paritair Comité voor het Bouwbedrijf (PC 124), respectievelijk de collectieve arbeidsovereenkomst het Aanvullend Paritair Comité voor de bedienden (PC 200) van 8 december 2022.
```

### pc200-pension-binding-royal-decree-2025-08-29 p-f20deb30ba712eb6ca2d55e8 (cited by lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89)

```text
4.16. Kind : elk wettig, geadopteerd, gewettigd, erkend of natuurlijk kind van de Aangeslotene.
4.17. Normale Pensioenleeftijd : de toepasselijke wettelijke pensioenleeftijd, dit is 65 jaar tot 31 januari 2025, 66 jaar vanaf 1 februari 2025 en 67 jaar vanaf 1 februari 2030.
4.18. Onthaalstructuur : de verzekering gesloten door de Inrichter voor het beheer van de verworven reserves van de Actieve Aangeslotenen die gekozen hebben om de reserves opgebouwd in de pensioentoezegging van een derde Werkgever of een inrichter, andere dan de Inrichter, te transfereren naar de pensioeninstelling van hun Werkgever, waarvan het (onthaalstructuur)reglement is toegevoegd als Bijlage 2 bij dit Pensioenreglement.
4.19. Kapitaal-Overlijden : het voordeel bepaald in artikel 10 van dit Pensioenreglement.
4.20. Partner : is de echtgeno(o)t(e) van de Aangeslotene die niet uit de echt gescheiden is, noch wettelijk van tafel en bed gescheiden is,
of
de persoon van het andere of van hetzelfde geslacht, niet verwant met de Aangeslotene in de eerste, tweede of derde graad met wie de Aangeslotene samenleeft onder de vorm van de wettelijke samenwoning, zoals bedoeld in het Burgerlijk Wetboek (verklaring van wettelijke samenwoning afgelegd voor de ambtenaar van de burgerlijke stand van de gemeente waar zich de gemeenschappelijke woonplaats bevindt).
De Partner van de Actieve of Passieve Aangeslotene moet voldoen aan de hiervoor vermelde voorwaarden op het ogenblik van het overlijden van de betrokken Aangeslotene. De Partner van de Gepensioneerde Aangeslotene moet voldoen aan de hierboven vermelde voorwaarden op de datum van de omzetting van het Aanvullend Pensioenkapitaal door de Aangeslotene in een overdraagbare trimestriële rente en moet nog steeds aan die voorwaarden voldoen op het ogenblik van het overlijden van de Gepensioneerde Aangeslotene.
4.21. Pensioendatum : een onderscheid wordt gemaakt tussen Normale, Vervroegde en Uitgestelde Pensioendatum.
Normale Pensioendatum : de eerste dag van de maand die volgt op de maand waarin de Aangeslotene de Normale Pensioenleeftijd heeft bereikt.
Vervroegde Pensioendatum : de eerste dag van de maand die volgt op de maand waarin de Aangeslotene de Vervroegde Pensioenleeftijd bereikt heeft.
Uitgestelde Pensioendatum : voor de Actieve Aangeslotene die bij een Werkgever tewerkgesteld is na zijn Normale Pensioendatum, de eerste dag van de maand die volgt op de aanvraag tot opname van het Aanvullend Pensioenkapitaal door de betrokken Aangeslotene die reeds de Normale Pensioenleeftijd bereikt heeft, in zoverre zijn arbeidsovereenkomst met een Werkgever beëindigd werd. Voor de Passieve Aangeslotene, de eerste dag van de maand die volgt op de aanvraag tot opname van het Aanvullend Pensioenkapitaal door de betrokken Aangeslotene die reeds de Normale Pensioenleeftijd bereikt heeft.
4.22. Pensioenfonds : de Instelling voor Bedrijfspensioenvoorziening genaamd Pensio B, vergund op 18 december 2007, met identificatienummer toegekend door de FSMA : 50.584 en met ondernemingsnummer : 0888.025.595 dat het Sectoraal Aanvullend Pensioenstelsel beheert (pensioen- en solidariteitsinstelling) en dat opgericht werd onder de vorm van een OFP, organisme voor de financiering van de pensioenen.
4.23. Pensioenreglement : onderhavige tekst met inbegrip van eventuele bijlagen waarin de rechten en verplichtingen van de Inrichter, de Werkgevers, de Aangeslotenen, hun Begunstigden en Rechthebbenden bepaald worden, alsook de aansluitingsvoorwaarden en regels inzake de uitvoering van de Pensioentoezegging van het Sectoraal Aanvullend Pensioenstelsel opgenomen zijn.
4.24. Pensionering ("Pensioneert"/"Pensioneren") : met wettelijk pensioen gaan van de Aangeslotene in het wettelijk stelsel van werknemerspensioen.
4.25. Pensioentoezegging : de huidige pensioentoezegging van het type "cash balance" die door de Inrichter is ingevoerd bij sectorale collectieve arbeidsovereenkomst SAP Bedienden Ondernemingsactiviteit Bouw.
4.26. Prestaties : de sommen die betaald worden aan de Rechthebbenden op basis van het huidige Pensioenreglement.
4.27. Rechthebbende : een persoon die wettig aanspraak maakt en op basis van een wettelijke of gerechtelijke grondslag of oorzaak een aanspraak kan laten gelden op een voordeel krachtens het Pensioenreglement.
4.28. Referteloon : een onderscheid wordt gemaakt tussen (i) het Referentieloon voor een Effectieve Dienstperiode, dit wil zeggen het Referentieloon gerelateerd aan een Effectieve Dienstperiode, en (ii) het Referentieloon voor een Gelijkgestelde Periode, dit wil zeggen het Referentieloon gerelateerd aan een Gelijkgestelde Periode.
(i) Referteloon voor een Effectieve Dienstperiode : het loon op basis waarvan de Dotatie vermeld in artikel 6 van het Pensioenreglement wordt bepaald en dat gelijk is aan het aan socialezekerheidsbijdragen onderworpen brutoloon aangegeven met DmfA bezoldigingscodes 1, 3 en 4, alsook vanaf 1 januari 2024 met DmfA bezoldigingscode 14, zoals dit uitdrukkelijk blijkt uit de betrokken kwartaalstaat voor de RSZ/DmfA-aangifte, maal 1,0368. Voor alle duidelijkheid wordt gepreciseerd dat alle loonelementen die volgens de gedane DmfA-aangifte van de betrokken kwartaalstaat (van het betrokken kwartaal) op dat ogenblik aangegeven werden als onderhevig aan socialezekerheidsbijdrage n met DmfA-bezoldigingscodes 1, 3 en 4, alsook vanaf 1 januari 2024 met DmfA-bezoldigingscode 14, in aanmerking genomen worden als het bedoelde Referteloon. Dit betekent dat latere vrijstellingen, heffingen of invorderingen van socialezekerheidsbijdragen zonder enig gevolg blijven voor het voorheen in aanmerking genomen Referteloon, tenzij de regularisaties het gevolg zijn van laattijdige aangiftes of correcties doorgevoerd door of ten aanzien van de RSZ, voor redenen andere dan loon(her)kwalificaties, doch gerelateerd aan individuele of collectieve correcties, gerechtelijke beslissingen en dergelijke meer.
```

### pc200-pension-binding-royal-decree-2025-08-29 p-4e4410fa8efecd357e316d32 (context by lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89)

```text
(ii) Referteloon voor een Gelijkgestelde Periode : het fictief loon berekend volgens de bepalingen van het Solidariteitsreglement.
4.29. Rentegenieter : een persoon die een rente-uitkering ontvangt, overeenkomstig artikel 17 van het Pensioenreglement.
4.30. Ondernemingsactiviteit Bouw : de ondernemingsactiviteiten waarvoor het Paritair Comité voor het Bouwbedrijf (PC 124) bevoegd is, zoals vastgesteld in het koninklijk besluit van 4 maart 1975 tot oprichting en tot vaststelling van e benaming en van de bevoegdheid van het Paritair Comité voor het bouwbedrijf en tot vaststelling van het aantal leden ervan, zoals laatst gewijzigd door het koninklijk besluit van 4 augustus 2014. Ondernemingsactiviteiten moet hier begrepen worden in de zin van artikel 14/4, § 1, 1ste lid van de WAP.
4.31. Solidariteitsreglement : het reglement dat betrekking heeft op de solidariteitstoezegging van het sociaal sectoraal pensioenstelsel ingevoerd bij CAO SAP Bedienden Ondernemingsactiviteit Bouw dat is toegevoegd als Bijlage 3 bij de CAO SAP Bedienden Ondernemingsactiviteit Bouw.
4.32. Toegewezen Rendement : het rendement dat wordt toegekend aan de Individuele Rekeningen van de Actieve en Passieve Aangeslotenen. Het percentage van het Toegewezen Rendement is gelijk aan het percentage van de wettelijke minimum rendementsgarantie dat bepaald is in de wetgeving en reglementering inzake "vaste bijdragen" pensioentoezeggingen en "cash balance" pensioentoezeggingen en dat toegepast wordt op werkgeversbijdragen verschuldigd in dergelijke plannen vanaf vijf jaar aansluiting.
Het percentage van het Toegewezen Rendement zal automatisch aangepast worden wanneer de wetgeving en reglementering het percentage waarnaar hiervoor verwezen werd, zou wijzigen.
Voor de toepassing van het Toegewezen Rendement en de wettelijke minimum rendementsgarantie wordt de verticale methode toegepast.
4.33. Uitgesteld Aanvullend Pensioenkapitaal : het voordeel bepaald in en overeenkomstig artikel 8.3. van dit Pensioenreglement.
4.34. Uittreding : het begrip uittreding omvat de volgende situaties :
1) hetzij de beëindiging van de arbeidsovereenkomst van de Actieve Aangeslotene, anders dan door overlijden en Pensionering, bij een Werkgever, voor zover de betrokkene binnen de twee opeenvolgende kwartalen geen nieuwe arbeidsovereenkomst als Bediende Ondernemingsactiviteit Bouw heeft gesloten met een Werkgever, die aangesloten is bij het Sectoraal Aanvullend Pensioenstelsel;
2) hetzij het einde van de aansluiting vanwege het feit dat de Bediende niet langer voldoet aan de aansluitingsvoorwaarden van het Sectoraal Aanvullend Pensioenstelsel, zonder dat dit samenvalt met de beëindiging van de arbeidersovereenkomst, anders dan door overlijden of Pensionering;
3) hetzij het einde van de aansluiting vanwege het feit dat de werkgever, of in geval van de overgang van de arbeidsovereenkomst, de nieuwe werkgever niet (langer) valt onder het toepassingsgebied van de collectieve arbeidsovereenkomst die het Sectoraal Aanvullend Pensioenstelsel heeft ingevoerd en dus niet (langer) kwalificeert als een Werkgever in de zin van artikel 4.38. van dit Pensioenreglement.
4.35. Vervroegde Pensioenleeftijd : elke leeftijd gelegen tussen 60 en de Normale Pensioenleeftijd.
4.36. Verworven Reserves : de verworven reserves bij Uittreding berekend conform de wettelijke bepalingen ter zake.
4.37. Vestigingskapitalen : de vestigingskapitalen bepaald en berekend overeenkomstig de technische bijlage bij het Pensioenreglement.
4.38. Werkgever : een werkgever die ressorteert onder het Aanvullend Paritair Comité voor de bedienden (PC 200), die actief is in de Ondernemingsactiviteit Bouw en die valt onder het toepassingsgebied van het Sectoraal Pensioenstelsel. De Werkgever draagt één of meer van de volgende RSZ Kengetallen : 024, 026, 044 en 054.
4.39. WAP : de wet van 28 april 2003 betreffende de aanvullende pensioenen en het belastingstelsel van die pensioenen en van sommige aanvullende voordelen inzake sociale zekerheid.
HOOFDSTUK II. - Aansluitingsvoorwaarden
```

### pc200-pension-binding-royal-decree-2025-08-29 p-fb35debc8dcff33105da45b0 (context by lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89)

```text
Art. 10. Uitsluiting uit het toepassingsgebied van het SAP Bedienden Ondernemingsactiviteit Bouw ("buiten toepassing") - geen mogelijkheid tot opting-out
```

### pc200-pension-binding-royal-decree-2025-08-29 p-fa19c87496731ddf5a20fa86 (cited by lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89)

```text
§ 1. De Werkgevers, die voor al hun Bedienden Ondernemingsactiviteit Bouw uiterlijk op 1 januari 2023 in de betrokken Technische Bedrijfseenheid reeds voorzien in één of meerdere aanvullende pensioenstelsels op ondernemingsniveau die minstens gelijkwaardig zijn aan het SAP Bedienden Ondernemingsactiviteit Bouw, worden uitgesloten uit het toepassingsgebied van het SAP Bedienden Ondernemingsactiviteit Bouw, overeenkomstig de regels zoals vastgelegd in Bijlage 2 bij deze collectieve arbeidsovereenkomst.
Daarnaast kunnen Werkgevers, die op of na 1 januari 2023 worden opgericht of pas vanaf of na 1 januari 2023 ten gevolge van gewijzigde omstandigheden (zoals onder meer een fusie, een splitsing, een overname of een andere transactie, een wijziging van paritair comité, een wijziging van activiteiten,...) hetzij (i) voor het eerst ressorteren onder PC 200 voor hun Bedienden Ondernemingsactiviteit Bouw, hetzij (ii) voor het eerst Bedienden Ondernemingsactiviteit Bouw tewerkstellen, hetzij (iii) voor het eerst ressorteren onder PC 124 voor een deel van hun arbeiders, ook worden uitgesloten uit het toepassingsgebied van het SAP Bedienden Ondernemingsactiviteit Bouw, op voorwaarde dat zij aantonen dat zij op dat moment voor al hun Bedienden Ondernemingsactiviteit Bouw in de betrokken Technische Bedrijfseenheid voorzien in één of meerdere aanvullende pensioenstelsels op ondernemingsniveau die minstens gelijkwaardig zijn aan het SAP Bedienden Ondernemingsactiviteit Bouw.
De voorwaarden en modaliteiten om uitgesloten te worden en te blijven uit het toepassingsgebied van het SAP Bedienden Ondernemingsactiviteit Bouw (buiten toepassing) worden verder vastgelegd in Bijlage 2 bij deze collectieve arbeidsovereenkomst, die integraal deel uitmaakt van deze collectieve arbeidsovereenkomst.
Deze Werkgevers en de Bedienden Ondernemingsactiviteit Bouw die zij tewerkstellen in de betrokken Technische Bedrijfseenheid nemen bijgevolg niet deel aan het SAP Bedienden Ondernemingsactiviteit Bouw, in zoverre en voor zolang de ondernemingspensioenstelsels van de betrokken Werkgevers te allen tijde gelijkwaardig zijn aan het SAP Bedienden Ondernemingsactiviteit Bouw en de betrokken Werkgevers (blijven) voldoen aan de voorwaarden van "buiten toepassing", zoals vastgelegd in Bijlage 2 bij deze collectieve arbeidsovereenkomst.
```

### pc200-pension-binding-royal-decree-2025-08-29 p-d407d2f03b77bf31ad0d399d (context by lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89)

```text
§ 2. De Werkgevers die op basis van artikel 10, § 1 worden vrijgesteld van deelname aan het SAP Bedienden Ondernemingsactiviteit Bouw, kunnen nadien op eender welk moment beslissen om voor de toekomst voor hun Bedienden Ondernemingsactiviteit Bouw in de betrokken Technische Bedrijfseenheid toch deel te nemen aan het SAP Bedienden Ondernemingsactiviteit Bouw.
Zij dienen in dat geval hun wens tot deelname aan het SAP Bedienden Ondernemingsactiviteit Bouw te melden aan de Inrichter, volgens de modaliteiten die worden vastgelegd in Bijlage 2 bij deze collectieve arbeidsovereenkomst. De deelname aan het SAP Bedienden Ondernemingsactiviteit Bouw zal ingaan vanaf het eerstvolgend kwartaal na de bevestiging van deelname door de Inrichter aan de betrokken Werkgever.
```

### pc200-pension-binding-royal-decree-2025-08-29 p-949f951921da063c949e0111 (context by lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89)

```text
§ 3. De verklaring van de Werkgever en het actuarieel attest zullen slechts geldig zijn indien deze zijn opgesteld volgens de modellen, zoals opgenomen in deze Bijlage 2. Tevens moeten alle documenten correct en volledig ingevuld, gedateerd en ondertekend zijn door de Werkgever respectievelijk de verantwoordelijke voor de actuariële functie van de pensioeninstelling(en) die de ondernemingspensioenstelsels uitvoert/uitvoeren en tijdig worden ingediend.
```

### pc200-pension-binding-royal-decree-2025-08-29 p-a4b0dbefbd0e551024a51d3b (context by lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89)

```text
Art. 2. Toepassingsgebied
```

### pc200-pension-binding-royal-decree-2025-08-29 p-daa7aaef9c7e0b55ea9d9245 (cited by lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89)

```text
§ 1. Deze collectieve arbeidsovereenkomst is van toepassing op de Werkgevers die vallen onder de bevoegdheid van PC 200 en de PC 200 Bedienden die deze Werkgevers tewerkstellen, op voorwaarde dat :
- de betrokken Werkgever voor alle arbeiders of een deel van de arbeiders die hij tewerkstelt valt onder de bevoegdheid van PC 124;
- de PC 200 Bedienden volledig of deels tewerkgesteld zijn in de Ondernemingsactiviteit Bouw, en;
- de PC 200 Bedienden door de betrokken Werkgever tewerkgesteld worden in een Technische Bedrijfseenheid waarin deze Werkgever ook arbeiders tewerkstelt waarvoor hij valt onder de bevoegdheid van PC 124.
```

### pc200-pension-binding-royal-decree-2025-08-29 p-c00a7bfbe0221a223030fcbb (context by lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89)

```text
§ 2. De vaststelling of, en welk deel van, de PC 200 Bedienden moeten beschouwd worden als Bedienden Ondernemingsactiviteit Bouw gebeurt op basis van de regels bepaald in artikel 2, §§ 3 en 4 van deze collectieve arbeidsovereenkomst.
De Bedienden Ondernemingsactiviteit Bouw moeten door de betrokken Werkgever of zijn sociaal secretariaat onder de volgende RSZ kengetallen 024, 026, 044 en 054 worden aangegeven in de DmfA.
```

### pc200-pension-binding-royal-decree-2025-08-29 p-7942b847ba04e8fbceff9045 (context by lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89)

```text
- Werkgever : de juridische entiteit (op basis van het ondernemingsnummer), of desgevallend de Vestigingseenheden (op basis van het vestigingseenheidsnummer) indien de juridische entiteit over meerdere Vestigingseenheden beschikt.
```

### pc200-pension-binding-royal-decree-2025-08-29 p-ae31450c948c9df8d8008ed7 (context by lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89)

```text
Art. 3. Inwerkingtreding
Dit Pensioenreglement treedt in werking op 1 januari 2023, met dien verstande dat de verhoging van de Dotatie van 1,10 pct. naar 1,65 pct. vermeld in artikel 6.4. van het Pensioenreglement pas in werking treedt op 1 januari 2026.
HOOFDSTUK I. - Definities
```

### pc200-pension-binding-royal-decree-2025-08-29 p-e6271c54b721f154fdee079c (context by lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89)

```text
§ 3. Indien de Werkgever voor al zijn arbeiders ressorteert onder de bevoegdheid van het PC 124, dan worden de PC 200 Bedienden die de Werkgever tewerkstelt in de Ondernemingsactiviteit Bouw beschouwd als Bedienden Ondernemingsactiviteit Bouw.
```

### pc200-pension-binding-royal-decree-2025-08-29 p-9f402fe4a31fe3ad2e4e918a (cited by lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89; excerpt; retrieve the complete passage with source.passages)

```text
[... 2045 characters before]
zijn arbeiders), hetzij (iii) nadien op het moment dat de Werkgever voor een deel van zijn arbeiders naast PC 124 ook ressorteert onder een ander paritair (sub)comité dan PC 124 (op basis van de DmfA gegevens op het einde van het eerste kwartaal dat de Werkgever ook onder een ander paritair (sub)comité dan PC 124 ressorteert voor een deel van zijn arbeiders), en wijzigt niet meer nadien behoudens in de uitzonderlijke situatie zoals vastgelegd hierna in (c);
(b) Deze vaststelling gebeurt op basis van het Hoofdzakelijkheidscriterium, in dit kader uitgedrukt op basis van het aantal arbeiders in voltijdsequivalent of FTE, dat de Werkgever tewerkstelt in de betrokken Technische Bedrijfseenheid ("foto" vastgesteld op basis van de DmfA gegevens van het eerste kwartaal van 2022, zoals beschikbaar op 30 juni 2022, op het einde van het eerste kwartaal dat de Werkgever ook onder PC 124 ressorteert voor een deel van zijn arbeiders of op het einde van het eerste kwartaal dat de Werkgever ook onder een ander paritair (sub)comité dan PC 124 ressorteert voor een deel van zijn arbeiders) :
- indien de Werkgever arbeiders tewerkstelt die ressorteren onder sousmeerdere paritaire (sub)comités voor arbeiders, dan worden de PC 200 Bedienden in de betrokken Technische Bedrijfseenheid, die ondersteunende of overkoepelende taken uitvoeren ten aanzien van meerdere Ondernemingsactiviteiten en/of niet-occasioneel en niet-uitzonderlijk werkzaam zijn in meerdere Ondernemingsactiviteiten van de Werkgever, beschouwd als Bedienden Ondernemingsactiviteit Bouw indien het hoogste aantal arbeiders van de Werkgever ressorteert onder PC 124;
- indien de Werkgever op de in punt (a) en (b) vastgestelde datum een gelijk aantal arbeiders tewerkstelt in de verschillende paritaire (sub)comités voor arbeiders waaronder hij ressorteert en het Hoofdzakelijkheidscriterium geen antwoord biedt, dan worden de PC 200 Bedienden in de betrokken Technische Bedrijfseenheid die ondersteunende of overkoepelende taken uitvoeren ten aanzien van meerdere Ondernemingsactiviteiten en/of niet-occasioneel en niet-uitzonderlijk werkzaam zijn in meerdere Ondernemingsactiviteiten van de Werkgever, beschouwd als Bedienden Ondernemingsactiviteit Bouw wanneer gemiddeld gedurende acht RSZ kwartalen (dit is gedurende het eerste kwartaal van 2022 en de zeven daaraan voorafgaande RSZ kwartalen) (= de referentieperiode of "film") het hoogste aantal arbeiders (uitgedrukt in voltijdsequivalent of FTE) van de Werkgever ressorteert onder PC 124. Indien er geen acht RSZ kwartalen zijn, wordt het lager aantal beschikbare RSZ kwartalen (dit is het eerste kwartaal van 2022 en het lager aantal daaraan voorafgaande RSZ kwartalen) als referentieperiode of film genomen.
Indien de Werkgever ook gedurende deze voormelde referentieperiode of film een gelijk aantal arbeiders tewerkstelt in de verschillende paritaire (sub)comités voor arbeiders waaronder hij ressorteert, dan worden de PC 200 Bedienden in de betrokken Technische Bedrijfseenheid die ondersteunende of overkoepelende taken uitvoeren ten aanzien van meerdere Ondernemingsactiviteiten en/of niet occasionee
[... 2877 characters after]
```

### pc200-pension-binding-royal-decree-2025-08-29 p-87ca3f31ffbd37ee40c0b0e9 (context by lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89)

```text
Art. 3. Voorwerp - invoering van het SAP Bedienden Ondernemingsactiviteit Bouw
De representatieve organisaties in het PC 200 hebben deze collectieve arbeidsovereenkomst gesloten ter uitvoering van de Harmonisatieverplichting en artikel 7, 1°, (i) van de CAO van 1 juli 2019.
Deze collectieve arbeidsovereenkomst voert met ingang van 1 januari 2026 volgende wijzigingen door :
- omvorming van het SAP van een gewoon sectoraal aanvullend pensioenstelsel naar een sociaal sectoraal aanvullend pensioenstelsel in de zin van artikel 10 van de WAP, door de invoering van een solidariteitstoezegging die verbonden is aan de pensioentoezegging, bestaande uit solidariteitsprestaties in lijn met artikel 43 van de WAP en het KB Solidariteit, waarvan de regels zijn vastgelegd in het solidariteitsreglement dat is opgenomen in Bijlage 3 bij deze collectieve arbeidsovereenkomst en integraal deel uitmaakt van deze collectieve arbeidsovereenkomst;
- optrekken van het percentage van de globale patronale bijdrage tot financiering van de pensioentoezegging en de solidariteitstoezegging van het SAP Bedienden Ondernemingsactiviteit Bouw.
Vanaf de datum van invoering van het SAP Bedienden Ondernemingsactiviteit Bouw (dit is vanaf 1 januari 2023) is de betaling van de tijdelijke jaarpremie bepaald in artikel 5 van de CAO van 1 juli 2019 gestopt, aangezien het volledig budget van de tijdelijke jaarpremie wordt aangewend voor het SAP Bedienden Ondernemingsactiviteit Bouw.
```

### pc200-pension-binding-royal-decree-2025-08-29 p-5702cf43fd3e0c0197996237 (context by lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89)

```text
§ 1. Alle Bedienden Ondernemingsactiviteit Bouw, die op of na 1 januari 2023 verbonden zijn via een arbeidsovereenkomst met een Werkgever, zoals bedoeld in artikel 1 en die niet uitgesloten is uit het toepassingsgebied van het SAP Bedienden Ondernemingsactiviteit Bouw overeenkomstig artikel 10, worden aangesloten bij het SAP Bedienden Ondernemingsactiviteit Bouw.
```

### pc200-pension-binding-royal-decree-2025-08-29 p-c5cb3ebb101484d6dbc7295e (cited by lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89)

```text
§ 2. De hiervoor vermelde Bedienden Ondernemingsactiviteit Bouw blijven aangesloten aan het SAP Bedienden Ondernemingsactiviteit Bouw tot aan hun uittreding, pensionering of overlijden. Bedienden Ondernemingsactiviteit Bouw, die hun wettelijk (vervroegd) pensioen hebben opgenomen, maar verder of opnieuw tewerkgesteld worden met een arbeidsovereenkomst gesloten met een Werkgever, zoals bedoeld in artikel 4, § 1 in het kader van "toegelaten arbeid voor gepensioneerden", blijven of worden niet aangesloten bij het SAP Bedienden Ondernemingsactiviteit Bouw, overeenkomstig artikel 13 van de WAP.
```

### pc200-pension-binding-royal-decree-2025-08-29 p-bef70ba90898fa1fc32f5f6c (cited by lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89)

```text
§ 3. In afwijking van § 1, worden de Bedienden Ondernemingsactiviteit Bouw die :
- verbonden zijn via een arbeidsovereenkomst met een Werkgever, zoals bedoeld in artikel 1, die na een initiële uitsluiting uit het toepassingsgebied van het SAP Bedienden Ondernemingsactiviteit Bouw heeft geopteerd voor deelname aan het SAP Bedienden Ondernemingsactiviteit Bouw, overeenkomstig artikel 6, § 2 van de Bijlage 2 bij deze collectieve arbeidsovereenkomst;
- die gebruik hebben gemaakt van hun wettelijk weigeringsrecht overeenkomstig artikel 16, § 3 van de WAP, zoals voorzien in artikel 6, § 2 van de Bijlage 2 bij deze collectieve arbeidsovereenkomst,
niet aangesloten bij het SAP Bedienden Ondernemingsactiviteit Bouw en dit tot zolang dit weigeringsrecht verder uitwerking heeft.
```

### pc200-pension-binding-royal-decree-2025-08-29 p-c666011bca7d3032f1b51a6d (cited by lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89)

```text
Art. 5. Aansluitingsvoorwaarden
5.1. Alle Bedienden Ondernemingsactiviteit Bouw die op 1 januari 2023 verbonden zijn krachtens een arbeidsovereenkomst met één (of meerdere) Werkgever(s) op de datum van de inwerkingtreding van de Pensioentoezegging (1 januari 2023) die geen gebruik heeft (hebben) gemaakt van de mogelijkheid tot uitsluiting uit het toepassingsgebied van het Sectoraal Aanvullend Pensioenstelsel ("buiten toepassing"), worden verplicht aangesloten bij deze Pensioentoezegging vanaf 1 januari 2023 overeenkomstig de sectorale CAO SAP Bedienden Ondernemingsactiviteit Bouw.
In afwijking hiervan worden de Bedienden Ondernemingsactiviteit Bouw die gebruik hebben gemaakt van hun wettelijk weigeringsrecht overeenkomstig artikel 16, § 3 van de WAP, zoals voorzien in artikel 6, § 2 van de Bijlage 2 bij de sectorale CAO SAP Bedienden Ondernemingsactiviteit Bouw, nadat de Werkgever na een initiële buiten toepassing is overgestapt naar het SAP Bedienden Ondernemingsactiviteit Bouw, niet aangesloten bij het SAP Bedienden Ondernemingsactiviteit Bouw en dit tot zolang dit weigeringsrecht verder uitwerking heeft.
5.2. Alle Bedienden Ondernemingsactiviteit Bouw die vanaf 1 januari 2023 verbonden worden krachtens een arbeidsovereenkomst met een (of meerdere) Werkgever(s) die geen gebruik heeft (hebben) gemaakt van de mogelijkheid tot uitsluiting uit het toepassingsgebied van het Sectoraal Aanvullend Pensioenstelsel ("buiten toepassing"), zullen verplicht aangesloten worden bij deze Pensioentoezegging vanaf de dag van de aanvang van hun arbeidsovereenkomst.
5.3. De aansluiting wordt vastgesteld op basis van de DmfA-aangifte die door de Werkgever wordt ingediend onder een van volgende RSZ kengetallen : 024, 026, 044 en 054.
5.4. De aansluiting houdt op voor alle Aangeslotenen die Pensioneren, ook al zijn ze vervolgens opnieuw of blijven ze verbonden met een arbeidsovereenkomst.
HOOFDSTUK III. - De individuele rekening
```

### pc200-pension-binding-royal-decree-2025-08-29 p-aaccf3c6cf3fc76605f8bce1 (context by lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89)

```text
Art. 6. Prestaties
6.1. De Prestaties toegekend in het kader van de Pensioentoezegging bij Pensionering stemmen overeen met een Aanvullend Pensioenkapitaal.
Dit Aanvullend Pensioenkapitaal bestaat uit Dotaties die op welbepaalde vervaldata gekapitaliseerd worden volgens een toegewezen rendement ("cash balance" systeem).
6.2. Dotaties worden toegekend voor alle Effectieve Dienstperiodes en Gelijkgestelde Periodes op basis van het respectievelijk van toepassing zijnde aangegeven en in aanmerking genomen Referteloon (hetzij, naargelang het geval, het Referteloon van de Effectieve Dienstperiode, hetzij het Referteloon van de Gelijkgestelde Periode, hetzij een combinatie van beide).
6.3. De Bediende Ondernemingsactiviteit Bouw die aangesloten is bij de Pensioentoezegging kan onmiddellijk aanspraak maken op verworven reserves en prestaties overeenkomstig het Pensioenreglement.
6.4. De Dotatie is op 1 januari 2023 voor elke Actieve Aangeslotene vastgesteld op 1,10 pct. van het Referteloon. Met ingang van 1 januari 2026 wordt de Dotatie voor elke Actieve Aangeslotene vastgesteld op 1,80 pct. van het Referteloon.
6.5. De Dotatie met betrekking tot elke Effectieve Dienstperiode en Gelijkgestelde Periode is verschuldigd en wordt toegevoegd op de Individuele Rekening, op de eerste dag van het kwartaal waarin de Effectieve Dienstperiode of de Gelijkgestelde Periode gesitueerd is.
```

### pc200-pension-binding-royal-decree-2025-08-29 p-fe5f3d4ea1deb35ae45971be (context by lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89)

```text
Art. 5. Aanduiding van de Inrichter
```

### pc124-cao-2011-10-13-conditions p-e5fcf6d48d2a7c74efde7579 (context by lk-ef249b10-115b-424c-9502-a48d47669865)

```text
kers en asfalt-profielmeters van koolwaterstof- bétonneurs-spécialistes; boiseurs de galeries;
beton; bestuurders van mixer-wagen; bestuurders boute-feux; carreleurs; charpentiers; charpentiers-
van een voertuig met grindzuiger; betonpolijsters- coffreurs; conducteurs de camion-mixer; conduc-
specialisten; betonwerkerspecialisten; bevloer- teurs de véhicule avec aspirateur de grenailles;
ders; bouwslopers-specialisten; bestuurders van couvreurs en ardoises ou en tuiles; cimentiers;
stamp- en trilmachines voor wegenwerken; bouw- débiteurs-appareilleurs de pierres opérant de m-
beeldhouwers; behangers; cementeerders; gidsen anière autonome selon plan; démolisseurs-spé-
van de bedienaar van grondwerkmachines; gips- cialistes; enrocheurs; ferrailleurs; forgerons, gui-
vormers en kartonneerders; glazenmakers voor des de l'opérateur d'engin de travaux de terrasse-
gewoon of kunstglas en spiegelplaatsers; heiers; ment; maçons; marbriers; menuisiers; menuisiers
ijzervlechters; kasseiers; lei- of pannendekkers; d'escaliers; menuisiers de volets mécaniques; mi-
Arbeidsvoorwaarden — CAO — 13/10/2011 — CCT — Conditions de travail — 4
leggers-nivelleerders van waterleidingen; loodgie- neurs; monteurs d'échafaudages; monteurs d'ins-
ters-zinkbewerkers; marmerhouwers, marmer- tallation d'aération; monteurs d'isolation thermi-
moeleerders en -plaatsers; metselaars; mijnleg- que; mosaïstes; mouleurs-cartonniers; mouleurs
gers; mijnontstekers; monteerders van verluch- de marbre; niveleurs-poseurs de rails; niveleurs-
tingsinstallaties; monteerders van thermische iso- poseurs de bordures pour les travaux routiers;
latie; mozaïekbewerkers; nivelleerders-spoorleg- niveleurs-poseurs de tuyaux d'égouts et d'ava-
gers; nivelleerders en leggers van kantstenen loirs; niveleurs-poseurs de conduites d'eau; pa-
voor wegenwerken; paklaagzetters; parketleg- veurs; peintres; piloteurs; placeurs de marbre;
```

### pc124-cao-2011-10-13-conditions p-d3936c8a1bdd2e370c1b1b37 (cited by lk-ef249b10-115b-424c-9502-a48d47669865)

```text
gers; plafonneerders; putgravers-beschoeiers; plafonneurs; plombiers-zingueurs; polisseurs de
rioolkolkleggers-nivelleerders; rioolleggers-nivel- béton spécialisés; poseurs de dalles; poseurs de
leerders; rolluikmakers; smeden; schrijnwerkers; miroiterie; poseurs de parquets; préposés à la
steigermakers; schilders; steenhouwers van witte conduite de la dameuse ou vibreuse pour les tra-
of blauwe steen; tegelleggers; timmerlieden; tim- vaux routiers; puisatiers-blindeurs; ratisseurs et
merlieden-bekisters; timmerlieden voor galerijen; latteurs de béton hydrocarboné; rejointoyeurs;
trapmakers; voegers; wittesteenzagers; zelfstan- scieurs de pierre blanche; sculpteurs du bâtiment;
dig werkende zager-bereider van stenen volgens tailleurs de pierre blanche ou bleue; tapissiers; vi-
plan; triers; vitriers d'art;
- Werken in samengeperste lucht: sasmeester Travaux dans l'air comprimé: chefs de sas (pour
(voor het versassen van personeel); aangestelden l'éclusage du personnel); opérateurs de l'érecteur;
voor de erektor; ringplaatsers; duikers; placeurs d'anneaux; scaphandriers;
Allerlei: boorders (putten); kraanmannen; machi- Divers: foreurs (puits); grutiers; machinistes d'en-
nisten van mechanische werktuigen; machinisten gins mécaniques; machinistes de locomotives;
van locomotieven; mecaniciens voor het onder- mécaniciens d'entretien, monteurs de paratonner-
houd; monteerders van pylonen; peilers; plaatsers res; monteurs de pylônes; sondeurs.
van bliksemafleiders.
De bestuurders van motorvoertuigen met een nuttig Les chauffeurs de véhicules automobiles de 18 ton-
draagvermogen van 18 ton en méer worden gelijk- nes et plus de charge utile sont assimilés à des ou-
gesteld met arbeiders van de categorie III. De be- vriers de la catégorie III. Les chauffeurs des autres
```

### pc124-cao-2011-10-13-conditions p-f1e6c10349f3f1f41e70674e (cited by lk-ef249b10-115b-424c-9502-a48d47669865)

```text
stuurders van de andere vrachtwagens worden even- camions sont également assimilés à des ouvriers de
eens gelijkgesteld met arbeiders van de categorie III la catégorie Ill s'ils possèdent une expérience de 3
ais zij ten minste 3 jaren ervaring hebben. ans au moins.
```

### pc124-cao-2011-10-13-conditions p-87499f1d8f7595fc555fdee2 (context by lk-ef249b10-115b-424c-9502-a48d47669865)

```text
Artikel 10. Categorie IV Article 10. Catégorie IV
Tot de categorie IV behoren de arbeiders wier be- Appartiennent à la catégorie IV, les ouvriers possé-
roepsbekwaamheid kennelijk hoger ligt dan die van dant des aptitudes nettement supérieures à celles
de arbeiders van categorie III. des ouvriers de la catégorie III.
Hun aantal ten opzichte van het totaal der arbeiders Leur nombre par rapport à l'effectif total peut varier
kan vareen naar gelang van de beschouwde beroe- suivant les métiers en cause, entre autres:
pen, onder meer:
a) in de ruwbouwondernemingen kan het aantal ar- a) dans les entreprises de gros oeuvre, le nombre
beiders van de categorie IV de verhouding van één d'ouvriers de la catégorie IV peut excéder la pro-
op vijf tewerkgestelde arbeiders overtreffen, onge- portion d'un ouvrier par tranche de cinq ouvriers oc-
acht de beroepsbekwaamheid van deze laatsten. cupés, quelle que soit la qualification professionnelle
de ceux-ci.
De arbeiders die de onderstaande machines bestu- Toutefois, les ouvriers qui conduisent les engins
ren, dienen evenwel, wanneer deze machines een mentionnés ci-après, dès lors que ces engins dé-
vermogen ontwikkelen van minstens 50 PK, het loon veloppent une puissance de 50 CV au moins, ont à
van de arbeider van categorie IV te krijgen, ais zij recevoir le salaire de l'ouvrier de la catégorie IV s'ils
minstens twee jaar praktijk hebben (de praktijk- ont une expérience pratique de deux années au
Arbeidsvoorwaarden — CAO — 13/10/2011 — CCT — Conditions de travail —5
a
periode wordt tot één jaar teruggebracht voor arbei- moins (cette période de pratique est réduite à un an
```

### pc124-cao-binding-2020-03-06-worker-categories-155214 p-96e003066a128ab2a4de4261 (context by lk-ef249b10-115b-424c-9502-a48d47669865)

```text
Art. 7bis. De opleidingskosten, verplaatsingskosten, examenkosten Art. 7bis. Les coûts de formation, de déplacement, d’examen et
en administratieve kosten van de opleidingen en de bijkomende administratifs des formations et des formations complémentaires
opleidingen van vakbekwaamheid chauffeurs (code 95), moeten gedra- d’aptitude professionnelle des chauffeurs (code 95), doivent être
gen worden door de werkgever.″. supportés par l’employeur.″.
HOOFDSTUK III. — Geldigheidsduur CHAPITRE III. — Durée de validité
```

### pc124-cao-binding-2020-03-06-worker-categories-155214 p-627ec4fcdbb885d3c86f02c3 (cited by lk-ef249b10-115b-424c-9502-a48d47669865)

```text
Art. 4. Deze collectieve arbeidsovereenkomst treedt in werking op Art. 4. La présente convention collective de travail entre en vigueur
1 september 2019. Degene die deze opleiding in 2019 heeft gevolgd, kan le 1er septembre 2019. Celui qui a suivi cette formation en 2019 peut
een aanvraag tot terugbetaling vanaf 1 oktober indienen. introduire une demande de remboursement du coût à partir du
1er octobre.
Zij heeft dezelfde geldigheidsduur en opzegmodaliteiten als de Sa durée de validité et ses modalités de dénonciation sont identiques
voormelde collectieve arbeidsovereenkomst van 12 juni 2014 betref- à celles de la convention collective de travail précitée du 12 juin 2014
fende diverse arbeidsvoorwaarden die zij wijzigt. relative aux conditions de travail diverses qu’elle modifie.
Gezien om te worden gevoegd bij het koninklijk besluit van Vu pour être annexé à l’arrêté royal du 6 mars 2020.
6 maart 2020.
De Minister van Werk, La Ministre de l’Emploi,
N. MUYLLE N. MUYLLE
*
FEDERALE OVERHEIDSDIENST WERKGELEGENHEID, SERVICE PUBLIC FEDERAL EMPLOI,
ARBEID EN SOCIAAL OVERLEG TRAVAIL ET CONCERTATION SOCIALE
[2020/201008] [2020/201008]
6 MAART 2020. — Koninklijk besluit waarbij algemeen verbindend 6 MARS 2020. — Arrêté royal rendant obligatoire la convention
wordt verklaard de collectieve arbeidsovereenkomst van 30 sep- collective de travail du 30 septembre 2019, conclue au sein de la
tember 2019, gesloten in het Paritair Comité voor het bouwbedrijf, Commission paritaire de la construction, modifiant la convention
tot wijziging van de collectieve arbeidsovereenkomst van collective de travail du 12 juin 2014 relative aux catégories
12 juni 2014 betreffende de arbeiderscategorieën (1) d’ouvriers (1)
```

### pc124-cao-binding-2020-03-06-worker-categories-155214 p-9a63ae6a49cbc3c1df1ce297 (context by lk-ef249b10-115b-424c-9502-a48d47669865)

```text
FILIP, Koning der Belgen, PHILIPPE, Roi des Belges,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet. A tous, présents et à venir, Salut.
Gelet op de wet van 5 december 1968 betreffende de collectieve Vu la loi du 5 décembre 1968 sur les conventions collectives de travail
arbeidsovereenkomsten en de paritaire comités, inzonderheid op et les commissions paritaires, notamment l’article 28;
```

### pc124-cao-binding-2020-03-06-worker-categories-155214 p-17104f53c206fbaf2713a53e (cited by lk-ef249b10-115b-424c-9502-a48d47669865)

```text
BELGISCH STAATSBLAD — 13.05.2020 — MONITEUR BELGE 33849
Bijlage Annexe
Paritair Comité voor het bouwbedrijf Commission paritaire de la construction
Collectieve arbeidsovereenkomst van 30 september 2019 Convention collective de travail du 30 septembre 2019
Wijziging van de collectieve arbeidsovereenkomst van 12 juni 2014 Modification de la convention collective de travail du 12 juin 2014
betreffende diverse arbeidsvoorwaarden (Overeenkomst geregis- relative aux conditions de travail diverses (Convention enregistrée le
treerd op 14 november 2019 onder het nummer 155211/CO/124) 14 novembre 2019 sous le numéro 155211/CO/124)
HOOFDSTUK I. — Toepassingsgebied CHAPITRE Ier. — Champ d’application
```

### pc124-cao-binding-2020-03-06-worker-categories-155214 p-22999a4469bac289f2390aff (context by lk-ef249b10-115b-424c-9502-a48d47669865)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing Article 1er. Cette convention collective de travail s’applique aux
op de werkgevers van de ondernemingen die ressorteren onder het employeurs des entreprises ressortissant à la Commission paritaire de
Paritair Comité voor het bouwbedrijf en op de arbeiders die zij la construction et aux ouvriers qu’ils occupent.
tewerkstellen.
Onder ″arbeiders″ verstaat men : de arbeiders en arbeidsters tewerk- On entend par ″ouvriers″ : les ouvriers et les ouvrières occupés en
gesteld krachtens een arbeidsovereenkomst voor werklieden, bedoeld vertu d’un contrat de travail d’ouvrier, visé à l’article 2 de la loi du
in artikel 2 van de wet van 3 juli 1978 betreffende de arbeidsovereen- 3 juillet 1978 relative aux contrats de travail.
komsten.
```

### pc124-cao-binding-2020-03-06-worker-categories-155214 p-ba8afcf862e55dadc8dc80f5 (context by lk-ef249b10-115b-424c-9502-a48d47669865)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage Article 1er. Est rendue obligatoire la convention collective de travail
overgenomen collectieve arbeidsovereenkomst van 30 september 2019, du 30 septembre 2019, reprise en annexe, conclue au sein de la
gesloten in het Paritair Comité voor het bouwbedrijf, tot wijziging van Commission paritaire de la construction, modifiant la convention
de collectieve arbeidsovereenkomst van 12 juni 2014 betreffende de collective de travail du 12 juin 2014 relative aux catégories d’ouvriers.
arbeiderscategorieën.
33850 BELGISCH STAATSBLAD — 13.05.2020 — MONITEUR BELGE
```

### pc124-cao-binding-2020-03-06-worker-categories-155214 p-13d771029f473ad6c454af37 (cited by lk-ef249b10-115b-424c-9502-a48d47669865)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering Art. 2. Le ministre qui a l’Emploi dans ses attributions est chargé de
van dit besluit. l’exécution du présent arrêté.
Gegeven te Brussel, 6 maart 2020. Donné à Bruxelles, le 6 mars 2020.
FILIP PHILIPPE
Van Koningswege : Par le Roi :
De Minister van Werk, La Ministre de l’Emploi,
N. MUYLLE N. MUYLLE
Nota Note
(1) Verwijzing naar het Belgisch Staatsblad : (1) Référence au Moniteur belge :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969. Loi du 5 décembre 1968, Moniteur belge du 15 janvier 1969.
Bijlage Annexe
Paritair Comité voor het bouwbedrijf Commission paritaire de la construction
Collectieve arbeidsovereenkomst van 30 september 2019 Convention collective de travail du 30 septembre 2019
Wijziging van de collectieve arbeidsovereenkomst van 12 juni 2014 Modification de la convention collective de travail du 12 juin 2014
betreffende de arbeiderscatego-rieën (Overeenkomst geregistreerd op relative aux catégories d’ouvriers (Convention enregistrée le 14 novem-
14 november 2019 onder het nummer 155214/CO/124) bre 2019 sous le numéro 155214/CO/124)
HOOFDSTUK I. — Toepassingsgebied CHAPITRE Ier. — Champ d’application
```

### pc124-cao-binding-2020-03-06-worker-categories-155214 p-ad5c41d5de691f84b0cb7a60 (context by lk-ef249b10-115b-424c-9502-a48d47669865)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing Article 1er. Cette convention collective de travail s’applique aux
op de werkgevers van de ondernemingen die ressorteren onder het employeurs des entreprises ressortissant à la Commission paritaire de
Paritair Comité voor het bouwbedrijf en op de arbeiders die zij la construction et aux ouvriers qu’ils occupent.
tewerkstellen.
Onder ″arbeiders″ verstaat men : de arbeiders en arbeidsters tewerk- On entend par ″ouvriers″ : les ouvriers et les ouvrières occupés en
gesteld krachtens een arbeidsovereenkomst voor werklieden, bedoeld vertu d’un contrat de travail d’ouvrier, visé à l’article 2 de la loi du
in artikel 2 van de wet van 3 juli 1978 betreffende de arbeidsovereen- 3 juillet 1978 relative aux contrats de travail.
komsten.
```

### pc124-cao-binding-2020-03-06-worker-categories-155214 p-a76bfce169f3edcfbba54941 (context by lk-ef249b10-115b-424c-9502-a48d47669865)

```text
Art. 2. Deze collectieve arbeidsovereenkomst heeft tot doel de Art. 2. Elle a pour but de modifier la convention collective de travail
collectieve arbeidsovereenkomst van 12 juni 2014 betreffende de du 12 juin 2014 relative aux catégories d’ouvriers (numéro d’enregis-
arbeiderscategorieën (registratienummer : 123570/CO/124) te wijzi- trement : 123570/CO/124).
gen.
HOOFDSTUK II. — Wijzigende bepaling CHAPITRE II. — Disposition modificative
```

### pc124-cao-binding-2020-03-06-worker-categories-155214 p-97e942f67aa2d19acfc56197 (cited by lk-ef249b10-115b-424c-9502-a48d47669865)

```text
Art. 3. Artikel 5 (categorie I A) van de voormelde collectieve Art. 3. L’article 5 (catégorie I A) de la convention collective de travail
arbeidsovereenkomst van 12 juni 2014 betreffende de arbeiderscatego- précitée du 12 juin 2014 relative aux catégories d’ouvriers, est complété
rieën wordt aangevuld met het volgende streepje : par le tiret suivant :
″- de arbeiders die aangeworven worden na het voltooien van een ″- les ouvriers engagés après avoir terminé une ″individuele beroep-
″individuele beroepsopleiding″ (IBO via VDAB), een ″formation pro- sopleiding″ (IBO via VDAB), une ″formation professionnelle indivi-
fessionnelle individuelle en entreprise″ (FPIe via Bruxelles Formation) duelle en entreprise″ (FPIe via Bruxelles Formation) et un ″Plan
en een ″Plan Formation-Insertion″ (PFI via FOREM). Na 6 maanden Formation-Insertion″ (PFI via le FOREM). Après 6 mois, leur salaire
bedraagt hun loon minimaal dat van categorie II. Binnen een periode s’élève à au moins celui de la catégorie II. Dans une période de
van maximum 24 maanden vanaf de aanwerving, gaan zij over naar maximum 24 mois à compter de l’embauche, ils passent à la catégorie
categorie II A (zelfde werkgever). Naar het oordeel van de werkgever II A (même employeur). Cette période de 24 mois peut être réduite à
kan de periode van 24 maanden verminderd worden.″. l’appréciation de l’employeur.″.
HOOFDSTUK III. — Geldigheidsduur CHAPITRE III. — Durée de validité
```

### pc124-cao-binding-2020-03-06-worker-categories-155214 p-0fea81d1ee1ffa7ef86d4108 (cited by lk-ef249b10-115b-424c-9502-a48d47669865)

```text
Art. 4. Deze collectieve arbeidsovereenkomst treedt in werking op Art. 4. La présente convention collective de travail entre en vigueur
1 september 2019. le 1er septembre 2019.
Zij heeft dezelfde geldigheidsduur en opzegmodaliteiten als de Sa durée de validité et ses modalités de dénonciation sont identiques
voormelde collectieve arbeidsovereenkomst van 12 juni 2014 betref- à celles de la convention collective de travail précitée du 12 juin 2014
fende de arbeiderscategorieën die zij wijzigt. relative aux catégories d’ouvriers qu’elle modifie.
Gezien om te worden gevoegd bij het koninklijk besluit van Vu pour être annexé à l’arrêté royal du 6 mars 2020.
6 maart 2020.
De Minister van Werk, La Ministre de l’Emploi,
N. MUYLLE N. MUYLLE
```

### pc124-cao-2023-06-26-working-time-organisation p-c5a96c0153c34f6189fde5f2 (context by lk-fa755712-94ea-4aa6-a70c-e3400a200bcf)

```text
Artikel 3. Deze CAO is gesloten onder meer in Article 3. Cette CCT est notamment conclue en
toepassing van de bepalingen van: exécution des dispositions:
II het sectoraal akkoord van 26 juni 2023, Il de l'accord sectoriel du 26 juin 2023,
II de arbeidswet van 16 maart 1971, Il de la loi du 16 mars 1971 sur le travail,
Arbeidstijdorganisatie - CAO - 26/06/20234 - CCT - Organisation du temps de travail - 1
41 de wet van 17 maart 1987 en de collectieve 41 de la loi du 17 mars 1987 et de la convention
arbeidsovereenkomst nr. 42 van 2 juni 1987 collective de travail n° 42 du 2 juin 1987
betreffende de invoering van nieuwe arbeids- relatives à l'instauration de nouveaux régimes
regelingen in de ondernemingen. de travail dans les entreprises.
Hoofdstuk 3 - Wijzigingen van de cao van Chapitre 3 - Modifications à la CCTdu 22
22 december 2005 décembre 2005
```

### pc124-cao-2023-06-26-working-time-organisation p-85244ef82725765788e7f837 (cited by lk-fa755712-94ea-4aa6-a70c-e3400a200bcf)

```text
Artikel 4. Artikel 53bis van de cao van 22 Article 4. L'article 53bis de la CCT du 22 décembre
december 2005 (Arbeidstijdorganisatie), 2005 (Organisation du temps de travail), inséré
ingevoegd bij de cao van 12 juni 2014 par la CCTdu 12 juin 2014 (Modernisation du droit
(Modernisering van het arbeidsrecht en wijziging du travail et modification de différentes CCT
van verschillende CAO's over arbeidstijd- relatives à l'organisation du temps de travail dans
organisatie in de ondernemingen die ressorteren les entreprises qui ressortissent à la Commission
onder het Paritair Comité voor het Bouwbedrijf) paritaire de la construction), est remplacé par la
wordt vervangen door de volgende bepaling: disposition suivante:
"Artikel 53bis. Bij afwijking van artikel4,2° van de "Article 53bis. Par dérogation à l'article 4, 2° de la
wet van 6 april 1960 betreffende de uitvoering loi du 6 avril 1960 concernant l'exécution de
van bouwwerken, is het toegestaan om in de travaux de construction, il est permis dans les
ondernemingen zoals bedoeld in artikel 1 op entreprises visées à l'article I'" d'occuper des
zaterdag studenten te werk te stellen. Deze étudiants le samedi. Cette occupation s'effectue
tewerkstelling heeft plaats overeenkomstig de conformément aux règles relatives à l'occupation
regels betreffende de tewerkstelling van des étudiants, notamment en ce qui concerne la
studenten, meer bepaald met betrekking tot de réglementation de la sécurité. Une CCT distincte
veiligheidsreglementering. Een afzonderlijke CAO détermine les règles de procédure et les
regelt de procedureregels en de bijzondere modalités particulières relatives à cette
voorwaarden voor deze tewerkstelling." occupation."
ArtikelS. Artikel 54 van de cao van 22 december Article 5. L'article 54 de la CCT du 22 décembre
```

### pc124-cao-2023-06-26-working-time-organisation p-05855a55006c11c994b3134c (context by lk-fa755712-94ea-4aa6-a70c-e3400a200bcf)

```text
2005 (Arbeidstijdorganisatie), vervangen bij de 2005 (Organisation du temps de travail), remplacé
cao van 8 oktober 2009 (Wijziging van de cao van par la CCT du 8 octobre 2009 (Modification de la
22 december 2005 betreffende de CCTdu 22 décembre 2005 relative à l'organisation
arbeidstijdorganisatie registratienummer du temps de travail - n° d'enregistrement
96322/CO/124) wordt aangevuld met het 96322/CO/124), est complété par l'alinéa
volgende lid: suivant:
"Via een specifieke machtiging kan ook "Moyennant une autorisation spécifique, il peut
afgeweken worden van de verplichte rust op aussi être dérogé au repos obligatoire du samedi
zaterdag voor levering van bouwmaterialen pour la livraison de matériaux de construction (à
(levering stortklaar beton uitgezonderd). De l'exception de la livraison de béton prêt à
specifieke machtiging wordt verleend via dezelfde l'emploi). L'autorisation spécifique est accordée
procedure en onder dezelfde voorwaarden als via la même procédure et aux mêmes conditions
voor de arbeiders die op zaterdag ten dienste que pour les ouvriers qui sont au service de la
staan van het cliënteel, zoals bepaald in het 2e en clientèle le samedi, comme le prévoit les alinéas 2
3e lid van dit artikel. De arbeiders die ten dienste et 3 de cet article. Les ouvriers qui sont au service
staan van het cliënteel op zaterdag en de la clientèle le samedi et qui sont occupés dans
tewerkgesteld in bedrijven, bedoeld in artikel l, des entreprises, visées à l'article l, qui livrent
die effectief op zaterdag leveren, moeten effectivement le samedi, doivent recevoir au
minimaal het loon van categorie II ontvangen." moins le salaire de la catégorie Il.''
Arbeidstijdorganisatie - CAO - 26/06/20234 - CCT - Organisation du temps de travail - 2
```

### pc124-cao-2023-06-26-working-time-organisation p-e7ddbc5d0e4d0221750d8750 (cited by lk-fa755712-94ea-4aa6-a70c-e3400a200bcf)

```text
Artikel 7. Een artikel 8bis wordt in Hoofdstuk 3 Article 7. Un article 8bis est ajouté dans le
(Specifieke bepalingen voor sectorintreders) van Chapitre 3 (Dispositions spécifiques pour les
de CAO van 12 mei 2022 entrants dans le secteur) de la CCTdu 12 mai 2022
Basisveiligheidsopleidingen toegevoegd. Dit - Formations à la sécurité de base. Cet article est
artikelluidt als volgt: libellé comme suit:
"Artikel 8bis. Voor de studenten die op zaterdag "Article 8bis. Pour les étudiants qui sont occupés
worden tewerkgesteld conform de regels bepaald le samedi conformément aux règles fixées par
door artikel 53bis van de CAO van 22 december l'article 53bis de la CCT du 22 décembre 2005 -
2005 Arbeidstijdorganisatie, moet de Organisation du temps de travail, la formation à la
basisveiligheidsopleiding gevolgd worden binnen sécurité de base doit être suivie par l'étudiant
de 5 werkdagen zoals door bepaald door het de dans les 5 jours de travail tels que déterminés par
arbeidsregime van deze student, onverminderd le régime de travail de cet étudiant, sans préjudice
de bepalingen van het 1<8 van 7 april 2023 des dispositions de l' AR du 7 avril 2023 (formation
(opleiding basisveiligheid tijdelijke en mobiele de base à la sécurité concernant les chantiers
bouwplaatsen)." temporaires et mobiles)."
Hoofdstuk 6 - Geldigheidsduur Chapitre 6 - Dispositions finales
```

### pc124-cao-2023-06-26-working-time-organisation p-d7e5b08b518595318aebcd1b (cited by lk-fa755712-94ea-4aa6-a70c-e3400a200bcf)

```text
Artikel 8. Deze CAO is gesloten voor een Article 8. Cette CCT est conclue pour une durée
onbepaalde duur. Ze treedt in werking op 1 juli indéterminée. Elle entre en vigueur le 1er juillet
2023. Zij kan door één der partijen worden 2023. Elle peut être dénoncée par l'une des
opgezegd met in achtneming van een parties, moyennant un préavis de six mois. La
opzeggingstermijn van zes maanden. De dénonciation est signifiée par lettre
opzegging wordt betekend bij aangetekend recommandée au Président de la Commission
schrijven, gericht aan de Voorzitter van het paritaire de la construction.
Paritair Comité voor het Bouwbedrijf.
Arbeidstijdorganisatie - CAO - 26/06/20234 - CCT - Organisation du temps de travail - 3
```

### pc124-cao-2014-09-11-student-saturday-work p-59bd38a22bc02cf974aaf1cd (context by lk-fa755712-94ea-4aa6-a70c-e3400a200bcf)

```text
Artikel 1. Deze CAO is van toepassing op Article 1 er . Cette CCT s'applique aux
werkgevers van de ondernemingen die employeurs des entreprises ressortissant à la
ressorteren onder het Paritair Comité voor het Commission paritaire de la Construction et aux
Bouwbedrijf en op de arbeiders die zij ouvriers qu'ils occupent.
tewerkstellen.
Onder "arbeiders" wordt verstaan de arbeiders Par "ouvriers", on entend les ouvriers et les
en de arbeidsters. ouvrières.
Hoofdstuk 2 — Doel van de CAO Chapitre 2 — Objet de la CCT
```

### pc124-cao-2014-09-11-student-saturday-work p-3cb87b3b8dbfc86ed9efded3 (cited by lk-fa755712-94ea-4aa6-a70c-e3400a200bcf)

```text
Artikel 2. Deze CAO heeft tot doel artikel 53bis Article 2. Cette CCT a pour objet de mettre en
van de CAO van 22 december 2005 oeuvre l'article 53bis de la CCT du 22 décembre
(arbeidstijdorganisatie) uit te voeren. Dit artikel 2005 (organisation du temps de travail). Cet
wordt in Hoofdstuk 7 van deze CAO door artikel article a été ajouté dans le Chapitre 7 de cette
12 van de CAO van 12 juni 2014 CCT par l'article 12 de la CCT du 12 juin 2014
(modernisering van het arbeidsrecht) (modernisation du droit du travail).
toegevoegd.
```

### pc124-cao-2014-09-11-student-saturday-work p-c04d81409493c53a50f6ece7 (context by lk-fa755712-94ea-4aa6-a70c-e3400a200bcf)

```text
Artikel 3. Deze CAO is gesloten onder meer in Article 3. Cette CCT est notamment conclue en
toepassing van de bepalingen van: exécution des dispositions:
• het sectoraal akkoord van 10 april 2014, • de l'accord sectoriel du 10 avril 2014,
• de arbeidswet van 16 maart 1971, • de la loi du 16 mars 1971 sur le travail,
• de wet van 17 maart 1987 en de collectieve • de la loi du 17 mars 1987 et de la
arbeidsovereenkomst nr. 42 van 2 juni 1987 convention collective de travail n° 42 du 2
betreffende de invoering van nieuwe juin 1987 relatives à l'instauration de
arbeidsregelingen in de ondernemingen, nouveaux régimes de travail dans les
entreprises,
• het koninklijk besluit van 3 mei 1999 • de l'arrêté royal du 3 mai 1999 relatif à la
betreffende de bescherming van de protection des jeunes au travail,
jongeren op het werk,
• de CAO van 22 december 2005 betreffende • de la CCT du 22 décembre 2005 relative à
de arbeidstijdorganisatie (registratienummer l'organisation du temps de travail (n°
78810/C0/124); d'enregistrement 78810/C0/124);
• de CAO van 12 juni 2014 — modernisering • de la CCT du 12 juin 2014 — modernisation
van het arbeidsrecht (registratienummer du droit du travail (n° d'enregistrement
Studentenarbeid op zaterdag — CAO — 11/09/2014 — CCT — Travail des étudiants le samedi - 1
/C0/124). /C0/124).
Hoofdstuk 3. Voorafgaande formaliteiten Chapitre 3. Formalités préalables
```

### pc124-cao-2014-09-11-student-saturday-work p-7501ccc4566278d7b99bb676 (cited by lk-fa755712-94ea-4aa6-a70c-e3400a200bcf)

```text
Artikel 4. De in artikel 1 van deze Article 4. L'employeur visé à l'article 1 er de
overeenkomst bedoelde werkgever die cette convention qui souhaite occuper des
studenten op zaterdag wenst tewerk te stellen étudiants le samedi conformément à l'article
overeenkomstig artikel 53bis van de CAO van 53bis de la CCT du 22 décembre 2005 est tenu
22 december 2005 is ertoe gehouden de d'en informer par écrit le Président de la
Voorzitter van het Paritair Comité voor het Commission paritaire de la construction. Une
Bouwbedrijf schriftelijk hiervan op de hoogte te copie de ce courrier est également
brengen. Een kopie van deze brief wordt ook communiquée à la délégation syndicale lorsque
bezorgd aan de syndicale afvaardiging wanneer celle-ci existe dans l'entreprise.
die bestaat in het bedrijf.
Hoofdstuk 4. Veiligheidsregels Chapitre 4. Règles en matière de
sécurité
```

### pc124-cao-2014-09-11-student-saturday-work p-140dbe4cb05ef28e3466cd5e (cited by lk-fa755712-94ea-4aa6-a70c-e3400a200bcf)

```text
Artikel 5. Volgens de geldende veiligheidsre- Article 5. Conformément aux réglementations
glementering mogen studenten niet worden en vigueur en matière de sécurité, les étudiants
tewerkgesteld aan niet-toegestane activiteiten ne peuvent pas être occupé à des activités non
op basis van de Codex Welzijn (koninklijk autorisées sur la base du code du bien-être
besluit van 3 mei 1999 betreffende de (arrêté royal du 3 mai 1999 relatif à la protection
bescherming van jongeren op het werk). des jeunes au travail).
```

### pc124-cao-2014-09-11-student-saturday-work p-cf18eb95d7fe5f774b8531f3 (cited by lk-fa755712-94ea-4aa6-a70c-e3400a200bcf)

```text
Artikel 6. V66r de eerste tewerkstelling wordt Article 6. Avant la première occupation, une
een risicoanalyse uitgevoerd op basis van de analyse des risques basée sur la description de
functiebeschrijving (toolboxmeeting). Het la fonction (toolbox meeting) est effectuée.
uitvoeren van deze risicoanalyse wordt L'accomplissement de cette analyse des
bewezen door een document ondertekend door risques est attesté par un document signé par
de student. l'étudiant.
```

### pc124-cao-2014-09-11-student-saturday-work p-189c3f2443bd948b13928702 (cited by lk-fa755712-94ea-4aa6-a70c-e3400a200bcf)

```text
Artikel 7. Studenten mogen niet worden Article 7. Les étudiants ne peuvent pas être
tewerkgesteld op zaterdag wanneer er occupés le samedi lorsqu'il y a du chômage
effectieve tijdelijke werkloosheid wegens temporaire effectif pour cause économique
economische reden is in de week van en durant la semaine et celle qui suit ce samedi.
volgend op die zaterdag.
Hoofdstuk 5 — Geldigheidsduur Chapitre 5 — Durée de validité
```

### pc124-cao-2014-09-11-student-saturday-work p-737caa05983cc18140f14dab (cited by lk-fa755712-94ea-4aa6-a70c-e3400a200bcf)

```text
Artikel 8. Deze CAO is gesloten voor een Article 8. Cette CCT est conclue pour une
onbepaalde duur. Ze treedt in werking op 1 durée indéterminée. Elle entre en vigueur le
september 2014. Zij kan door één der partijen 1 er septembre 2014. Elle peut être dénoncée
worden opgezegd met inachtneming van een par l'une des parties, moyennant un préavis de
opzeggingstermijn van zes maanden. De six mois, signifié par lettre recommandée au
opzegging wordt betekend bij aangetekend Président de la Commission paritaire de la
schrijven, gericht aan de Voorzitter van het construction.
Paritair Comité voor het Bouwbedrijf.
Studentenarbeid op zaterdag — CAO — 11/09/2014 — CCT — Travail des étudiants le samedi - 2
```

### pc124-cao-2023-06-26-working-time-organisation p-2a3a71b513e730ef08f43759 (cited by lk-fa755712-94ea-4aa6-a70c-e3400a200bcf)

```text
Artikel 6. Een artikel 8bis wordt op het einde van Article 6. Un article 8bis est ajouté à la fin du
Hoofdstuk 4 (Veiligheidsregels) van de cao van 11 Chapitre 4 (Règles en matière de sécurité) de la
september 2014 - Studentenarbeid op zaterdag in CCT du 11 septembre 2014 - Travail des étudiants
de ondernemingen die ressorteren onder het le samedi dans les entreprises qui ressortissent à
Paritair Comité voor het Bouwbedrijf ingevoegd. la Commission paritaire de la construction. Cet
Dit artikelluidt als volgt: article est libellé comme suit:
"Artikel 8bis. De bepalingen van dit hoofdstuk "Article 8bis. Les dispositions de ce chapitre ne
doen geen afbreuk aan de bepalingen over de portent pas préjudice aux règles relatives aux
basisveiligheidsopleidingen bepaald door de CAO formations à la sécurité de base qui sont fixées par
van 12 mei 2022 en door het KB van 7 april 2023 la CCT du 12 mai 2022 et par l' AR du 7 avril 2023
(opleiding basisveiligheid tijdelijke en mobiele (formation de base à la sécurité concernant les
bouwplaatsen)." chantiers temporaires et mobiles)."
Hoofdstuk 5 - Wijzigingen aan de cao van Chapitre 5 - Modification à la CCT du 12 mai
12 mei 2022 2022
```

### pc124-cao-2023-06-26-working-time-organisation p-149e2b740d8f833b8d880bba (context by lk-fa755712-94ea-4aa6-a70c-e3400a200bcf)

```text
Hoofdstuk 4 - Wijziging van de cao van 11 Chapitre 4 - Modification à la CCTdu 11
september 2014 septembre 2014
```

### construction-works-act-1960 p-0c102377645fc933f9e8f671 (context by lk-fa755712-94ea-4aa6-a70c-e3400a200bcf)

```text
Art. 3. Deze wet is niet van toepassing op :
1° De werken uitgevoerd door de meester van het werk zelf, alleen of slechts bijgestaan door zijn echtgenote of bloed- of aanverwanten tot en met de 4° graad;
2° De gelegenheidswerken die uitgevoerd worden met een medewerking welke verleend wordt om niet hetzij als onderlinge hulp bij het bouwen, het verbeteren of het onderhoud van de eigen woning, hetzij uit sociaal dienstbetoon;
3° De gelegenheidswerken van huishoudelijke aard, waarvan de waarde, duur en herhaling de door de Koning vast te stellen maxima niet overschrijden;
4° De werken die als bijkomende bedrijvigheid worden uitgevoerd in een onderneming waarvan de hoofdzakelijke bedrijvigheid niet bestaat in de onder het eerste artikel van deze wet genoemde werken, voor zover zij door het personeel van die onderneming worden uitgevoerd (en het geen werken betreft voor rekening van derden;) <KBN5 23-10-1978, art. 21.>5° de prestaties die door de zelfstandige arbeider alleen of bijgestaan door gezinsleden-helpers verricht worden, zo hij ingeschreven is in het handels- of ambachtsregister als aannemer of zich als zodanig aan het publiek voorstelt door middel van een uithangbord, van publiciteit of op een andere wijze.
```

### construction-works-act-1960 p-986609faabbe7913c762783c (cited by lk-fa755712-94ea-4aa6-a70c-e3400a200bcf)

```text
Art. 4.De werken waarop deze wet van toepassing is mogen niet uitgevoerd worden :
1°[1 ...]1
2° 's zaterdags of gedurende het gedeelte van de zaterdag tijdens hetwelk, door of krachtens de wet of bij toepassing van een bij koninklijk besluit algemeen verbindend verklaarde (in het paritair comité gesloten collectieve arbeidsovereenkomst) aan de werknemers van de bouwnijverheid of van een tak ervan rust is toegestaan; <KB 01-03-1971, art. 11>
3° 's zondags;
4° op een feestdag of een dag ter vervanging voor de welke belanghebbende zijn loon ontvangt bij toepassing of krachtens (de wet van 4 januari 1974 betreffende de feestdagen.) <KBN5 23-10-1978, art. 22.>
----------
(1)<W 2026-05-18/10, art. 19, 005; Inwerkingtreding : 01-06-2026>
```

### construction-works-act-1960 p-971950b6d9bd33b7075df9f9 (context by lk-fa755712-94ea-4aa6-a70c-e3400a200bcf)

```text
Art. 4bis.
<Opgeheven bij W 2026-05-18/10, art. 20, 005; Inwerkingtreding : 01-06-2026>
```

### labour-act-2026-05-18 p-0e2672651bd0c1030ac0dcd7 (context by lk-fa755712-94ea-4aa6-a70c-e3400a200bcf)

```text
Art. 18. Hoofdstuk 7 van de wet van 3 oktober 2022 houdende diverse arbeidsbepalingen, dat de artikelen 27 en 28 bevat, wordt opgeheven.
Onderafdeling 4. - Wijziging van de wet van 6 april 1960 betreffende de uitvoering van bouwwerken
```

### labour-act-2026-05-18 p-f3bbac31fd30bbde2ace9ece (cited by lk-fa755712-94ea-4aa6-a70c-e3400a200bcf)

```text
Art. 19. In artikel 4 van de wet van 6 april 1960 betreffende de uitvoering van bouwwerken wordt de bepaling onder 1° opgeheven.
```

### labour-act-2026-05-18 p-85e756603e1922d816b60b99 (context by lk-fa755712-94ea-4aa6-a70c-e3400a200bcf)

```text
Art. 20. Artikel 4bis van dezelfde wet, ingevoegd bij koninklijk besluit van 23 oktober 1978, wordt opgeheven.
Onderafdeling 5. - Wijziging van het koninklijk besluit van 30 mei 1960 getroffen in uitvoering van de wet van 6 april 1960 betreffende de uitvoering van bouwwerken
```

### pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25 p-2508c7e43975513fcf6270e4 (context by lk-fa755712-94ea-4aa6-a70c-e3400a200bcf)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
25 DECEMBER 2023. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 26 juni 2023, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de wijziging van verschillende collectieve arbeidsovereenkomsten over arbeidstijdorganisatie in de ondernemingen die ressorteren onder het Paritair Comité voor het bouwbedrijf (1)
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25 p-9afaa515fc4c689bd0e3cc7a (cited by lk-fa755712-94ea-4aa6-a70c-e3400a200bcf)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 26 juni 2023, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de wijziging van verschillende collectieve arbeidsovereenkomsten over arbeidstijdorganisatie in de ondernemingen die ressorteren onder het Paritair Comité voor het bouwbedrijf.
```

### pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25 p-4ff111a395ef8108b12423c4 (context by lk-fa755712-94ea-4aa6-a70c-e3400a200bcf)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 25 december 2023.
FILIP
Van Koningswege :
De Minister van Werk,
P.-Y. DERMAGNE
_______
Nota
(1) Verwijzing naar het Belgisch Staatsblad :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
Bijlage
Paritair Comité voor het bouwbedrijf
Collectieve arbeidsovereenkomst van 26 juni 2023
Wijziging van verschillende collectieve arbeidsovereenkomsten over arbeidstijdorganisatie in de ondernemingen die ressorteren onder het Paritair Comité voor het bouwbedrijf (Overeenkomst geregistreerd op 21 augustus 2023 onder het nummer 181723/CO/124)
HOOFDSTUK I. - Toepassingsgebied
```

### pc124-saturday-student-work-cao-2014-09-11-binding-2015-04-10 p-1f72a6da27d5c68e8eb46933 (context by lk-fa755712-94ea-4aa6-a70c-e3400a200bcf)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
10 APRIL 2015. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 11 september 2014, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de studentenarbeid op zaterdag in de ondernemingen die ressorteren onder het Paritair Comité voor het bouwbedrijf (1)
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### pc124-saturday-student-work-cao-2014-09-11-binding-2015-04-10 p-e2d5154369938452177b1a6f (cited by lk-fa755712-94ea-4aa6-a70c-e3400a200bcf)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 11 september 2014, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de studentenarbeid op zaterdag in de ondernemingen die ressorteren onder het Paritair Comité voor het bouwbedrijf.
```

### pc124-saturday-student-work-cao-2014-09-11-binding-2015-04-10 p-e948fc1dd49f57e764ab5dbd (context by lk-fa755712-94ea-4aa6-a70c-e3400a200bcf)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 10 april 2015.
FILIP
Van Koningswege :
De Minister van Werk,
K. PEETERS
_______
Nota
(1) Verwijzing naar het Belgisch Staatsblad :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
Bijlage
Paritair Comité voor het bouwbedrijf
Collectieve arbeidsovereenkomst van 11 september 2014
Studentenarbeid op zaterdag in de ondernemingen die ressorteren onder het Paritair Comité voor het bouwbedrijf (Overeenkomst geregistreerd op 25 september 2014 onder het nummer 123592/CO/124)
HOOFDSTUK I. - Toepassingsgebied
```

### labour-act-1971 p-5159e3ed5a47f964ed97d39d (context by lk-fa755712-94ea-4aa6-a70c-e3400a200bcf)

```text
Art. 31. <W 1995-03-21/32, art. 7, 012; Inwerkingtreding : 01-05-1995> De arbeidsduur voor jeugdige werknemers mag niet meer bedragen dan acht uren per dag en veertig uren per week. De Koning kan op eensluidend advies van het paritair orgaan bedoeld in artikel 47, een hogere dagelijkse en wekelijkse grens vaststellen tot een maximum van tien uren per dag en vijftig uren per week bij toepassing van artikel 26.
```

### labour-act-1971 p-c7f7c64dcd1660ca97aed747 (context by lk-fa755712-94ea-4aa6-a70c-e3400a200bcf)

```text
Art. 11. Het is verboden werknemers 's zondags tewerk te stellen.
```

### labour-act-1971 p-cb2041321b97f068b281ac6e (cited by lk-fa755712-94ea-4aa6-a70c-e3400a200bcf)

```text
Art. 12. Volgende werkzaamheden mogen 's zondags worden uitgevoerd in zoverre de normale exploitatie van het bedrijf het niet mogelijk maakt ze op een andere dag van de week uit te voeren :
1° toezicht op de bedrijfsruimte;
2° schoonmaken, herstellen en onderhouden, in zover deze werkzaamheden voor de regelmatige voortzetting van het bedrijf nodig zijn, alsmede de werkzaamheden buiten de produktie, die nodig zijn voor de regelmatige hervatting van het bedrijf de volgende dag;
3° arbeid verricht om het hoofd te bieden aan een voorgekomen of dreigend ongeval;
4° dringende arbeid aan machines of materieel en arbeid die door een onvoorziene noodzakelijkheid wordt vereist;
5° arbeid om beschadiging van grondstoffen of voortbrengselen te voorkomen.
De werkzaamheden bedoeld in het eerste lid mogen zowel door de werknemers van het bedrijf als door andere werknemers worden uitgevoerd.
De bepalingen van dit artikel doen geen afbreuk aan die van de artikelen 76 en 77 van de wetten op de mijnen, groeven en graverijen, gecoördineerd bij koninklijk besluit van 15 september 1919.
```

### labour-act-1971 p-a78e32927b256e29166ba5f4 (context by lk-fa755712-94ea-4aa6-a70c-e3400a200bcf)

```text
Art. 13. De werknemers mogen 's zondags tewerkgesteld worden in de bedrijven of voor het uitvoeren van werken aangewezen door de Koning.
```

### pc124-basic-safety-cao-binding-2023-02-17 p-c97fa6069e0c752861bd8cb8 (context by lk-fa755712-94ea-4aa6-a70c-e3400a200bcf)

```text
Art. 5. Voor de overige bouwplaatsen ontwikkelt Constructiv een opleidingsprogramma voor de in artikel 1 bedoelde bedrijven om een bevoegde interne persoon in staat te stellen een basisveiligheidsopleiding te geven die voldoet aan de voorwaarden gesteld bij artikelen 3 en/of 9 van deze overeenkomst.
Om de kwaliteit van deze interne basisveiligheidsopleiding te vrijwaren is de interne preventieadviseur, daar waar mogelijk en van toepassing, één van de mogelijke bevoegde personen om deze opleiding te geven. In elk geval zal de kwaliteit van de basisveiligheidsopleiding door Constructiv worden gevrijwaard.
Deze interne basisveiligheidsopleiding, die wordt verzorgd door een bevoegde interne persoon, met behulp van het opleidingsprogramma zoals bedoeld in het eerste lid, moet een totale duur van ten minste 8 uur hebben.
Een onderneming bedoeld bij artikel 1 die deze basisveiligheidsopleidingen niet intern wil of kan organiseren, richt zich tot een opleidingscentrum erkend door het beheerscomité bedoeld bij artikel 23 van de statuten van Constructiv.
Afdeling 4. - Vrijstellingen - gelijkstellingen en assimilaties
```

### pc124-basic-safety-cao-binding-2023-02-17 p-abb01d0f12b8298090ad777c (cited by lk-fa755712-94ea-4aa6-a70c-e3400a200bcf)

```text
Art. 6. De bij artikel 1 van deze overeenkomst bedoelde arbeiders voldoen aan de verplichting een basisveiligheidsopleiding te hebben gevolgd indien ze het bewijs leveren dat :
- ze reeds in het bezit zijn van een geldig VCAcertificaat; of
- dat ze reeds in het bezit zijn van een door Constructiv afgegeven of gevalideerd getuigschrift waaruit blijkt dat de gevolgde basisveiligheidsopleiding voldoet aan de voorwaarden bepaald door artikel 3 van deze overeenkomst; of
- ze in de afgelopen 15 jaar ten minste 5 jaar ervaring in de bouwsector hebben opgedaan; of
- ze reeds een door Constructiv gevalideerde veiligheidsopleiding voor de bouw hebben gevolgd; of
- ze voldoen aan de voorwaarden van artikel 3 van de collectieve arbeidsovereenkomst van 4 december 2014 tot vaststelling van de voorwaarden en modaliteiten van de uitzendarbeid in het bouwbedrijf (registratienr. 125614/CO/124).
```

### pc124-basic-safety-cao-binding-2023-02-17 p-54e9b07bb94761a21a63fa0b (context by lk-fa755712-94ea-4aa6-a70c-e3400a200bcf)

```text
Art. 7. § 1. Wanneer de basisveiligheidsopleiding in een ander Europese Unie-land is gevolgd, wordt deze gelijkgesteld met de in het kader van deze overeenkomst georganiseerde opleiding indien deze heeft geleid tot een geldig VCA-certificaat en daarvan een bewijs wordt voorgelegd.
```

