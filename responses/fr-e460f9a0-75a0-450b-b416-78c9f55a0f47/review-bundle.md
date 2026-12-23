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
  "seconds": 13.4,
  "detail": "run by the remote factory executor at a6e52ca9f271bd012e63cb070922e967ca7250ec"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.3,
  "detail": "run by the remote factory executor at a6e52ca9f271bd012e63cb070922e967ca7250ec"
 }
]
```

## lk-6f5f8594-9a7a-4e16-a4cf-000000000003

- inputSha256: `b775e81ee5b07ed22d1a8797be2c7b512525a6ad5d45439a75edeab571b2bc18`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-b12a69a7e90ec1c87569b211 (context), eu-clp-regulation-1272-2008/p-c9aa23b18bb6b0e10007113d (cited), eu-clp-regulation-1272-2008/p-e46efc0f414bc450c7b41642 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-6f5f8594-9a7a-4e16-a4cf-000000000003","kind":"definition","title":"CLP Annex VI: Trichloroethylene (602-027-00-9)","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-c9aa23b18bb6b0e10007113d","quote":"602-027-00-9 | trichloorethyleen; trichlooretheen | 201-167-4 | 79-01-6 | Carc. 1B Muta. 2 Eye Irrit. 2 Skin Irrit. 2 STOT SE 3 Aquatic Chronic 3 | H350 H341 H319 H315 H336 H412 | GHS08 GHS07 Dgr | H350 H341 H319 H315 H336 H412"}],"actor":{"text":"Substance classifier","evidenceIds":["e1"]},"action":{"text":"Identify the exact Annex VI entry 602-027-00-9 for Trichloroethylene and consider its archived classification column: Carc. 1B Muta. 2 Eye Irrit. 2 Skin Irrit. 2 STOT SE 3 Aquatic Chronic 3. Match the entry description, identifiers and applicable notes before relying on the classification.","evidenceIds":["e1"]},"conditions":[{"text":"Only for the substance or group as defined by this particular entry; check any identity qualifiers, exclusions and notes in the quoted row.","evidenceIds":["e1"]}],"limitations":["Draft reading of archived CLP consolidated Dutch text of 1 July 2026; package rq-928b7e43351301354e4d1b815e109d95. Verify authentic publication, amendments, referenced annexes, table geometry and applicable notes.","Annex VI entries are not Article 62 despite inherited index labels. No automatic mixture classification, workplace exposure limit, permission to use a substance, or executable rule. Verify precise substance identity, product-specific safety data sheets, separate restrictions and role. Empty arrays do not establish absence of conditions or exceptions."]}
```

## lk-6f5f8594-9a7a-4e16-a4cf-000000000004

- inputSha256: `65c9c6f93e08bdeb69ea6ffdba41859970749bb481e69119f2c94355d8536b41`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-b12a69a7e90ec1c87569b211 (context), eu-clp-regulation-1272-2008/p-c9aa23b18bb6b0e10007113d (cited), eu-clp-regulation-1272-2008/p-e46efc0f414bc450c7b41642 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-6f5f8594-9a7a-4e16-a4cf-000000000004","kind":"definition","title":"CLP Annex VI: Polychlorinated biphenyls (602-039-00-4)","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-c9aa23b18bb6b0e10007113d","quote":"602-039-00-4 | polychloorbifenylen; pcb | 215-648-1 | 1336-36-3 | STOT RE 2 * Aquatic Acute 1 Aquatic Chronic 1 | H373 ** H400 H410 | GHS08 GHS09 Wng | H373 ** H410 | | STOT RE 2; H373: C ≥ 0,005 % | C"}],"actor":{"text":"Substance classifier","evidenceIds":["e1"]},"action":{"text":"Identify the exact Annex VI entry 602-039-00-4 for Polychlorinated biphenyls and consider its archived classification column: STOT RE 2 * Aquatic Acute 1 Aquatic Chronic 1. Match the entry description, identifiers and applicable notes before relying on the classification.","evidenceIds":["e1"]},"conditions":[{"text":"Only for the substance or group as defined by this particular entry; check any identity qualifiers, exclusions and notes in the quoted row.","evidenceIds":["e1"]}],"limitations":["Draft reading of archived CLP consolidated Dutch text of 1 July 2026; package rq-928b7e43351301354e4d1b815e109d95. Verify authentic publication, amendments, referenced annexes, table geometry and applicable notes.","Annex VI entries are not Article 62 despite inherited index labels. No automatic mixture classification, workplace exposure limit, permission to use a substance, or executable rule. Verify precise substance identity, product-specific safety data sheets, separate restrictions and role. Empty arrays do not establish absence of conditions or exceptions."]}
```

## lk-6f5f8594-9a7a-4e16-a4cf-000000000009

- inputSha256: `4fa57a9e07b5f2a409912a689f524793e62f4aca39095766bce80f509d44685d`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-20035bb141b637cd61990ac6 (context), eu-clp-regulation-1272-2008/p-77075f83365a9dd160d3df4f (cited), eu-clp-regulation-1272-2008/p-e1c25c74e4780efc778b0b1f (context)

```json
{"schemaVersion":"1.1.0","id":"lk-6f5f8594-9a7a-4e16-a4cf-000000000009","kind":"definition","title":"CLP Annex VI: Oxalic acid (607-006-00-8)","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-77075f83365a9dd160d3df4f","quote":"607-006-00-8 | oxaalzuur | 205-634-3 | 144-62-7 | Acute Tox. 4 * Acute Tox. 4 * | H312 H302 | GHS07 Wng | H312 H302 | | *"}],"actor":{"text":"Substance classifier","evidenceIds":["e1"]},"action":{"text":"Identify the exact Annex VI entry 607-006-00-8 for Oxalic acid and consider its archived classification column: Acute Tox. 4 * Acute Tox. 4 *. Match the entry description, identifiers and applicable notes before relying on the classification.","evidenceIds":["e1"]},"conditions":[{"text":"Only for the substance or group as defined by this particular entry; check any identity qualifiers, exclusions and notes in the quoted row.","evidenceIds":["e1"]}],"limitations":["Draft reading of archived CLP consolidated Dutch text of 1 July 2026; package rq-928b7e43351301354e4d1b815e109d95. Verify authentic publication, amendments, referenced annexes, table geometry and applicable notes.","Annex VI entries are not Article 62 despite inherited index labels. No automatic mixture classification, workplace exposure limit, permission to use a substance, or executable rule. Verify precise substance identity, product-specific safety data sheets, separate restrictions and role. Empty arrays do not establish absence of conditions or exceptions."]}
```

## lk-6f5f8594-9a7a-4e16-a4cf-000000000022

- inputSha256: `4554e86723813d3639409698b771c2b8dc472ec65020177131a9f7365e402c34`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-b148c6b7779ee0d9efefa74b (context), eu-clp-regulation-1272-2008/p-ff5ec70f5fd825186d0da513 (cited), eu-clp-regulation-1272-2008/p-600ea3beb8af4effb58c8811 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-6f5f8594-9a7a-4e16-a4cf-000000000022","kind":"definition","title":"CLP Annex VI: Triethylenetetramine (612-059-00-5)","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-ff5ec70f5fd825186d0da513","quote":"612-059-00-5 | 3,6-diazaoctaanethyleendiamine; triëthyleentetramine | 203-950-6 | 112-24-3 | Acute Tox. 4 * Skin Corr. 1B Skin Sens. 1 Aquatic Chronic 3 | H312 H314 H317 H412 | GHS05 GHS07 Dgr | H312 H314 H317 H412"}],"actor":{"text":"Substance classifier","evidenceIds":["e1"]},"action":{"text":"Identify the exact Annex VI entry 612-059-00-5 for Triethylenetetramine and consider its archived classification column: Acute Tox. 4 * Skin Corr. 1B Skin Sens. 1 Aquatic Chronic 3. Match the entry description, identifiers and applicable notes before relying on the classification.","evidenceIds":["e1"]},"conditions":[{"text":"Only for the substance or group as defined by this particular entry; check any identity qualifiers, exclusions and notes in the quoted row.","evidenceIds":["e1"]}],"limitations":["Draft reading of archived CLP consolidated Dutch text of 1 July 2026; package rq-928b7e43351301354e4d1b815e109d95. Verify authentic publication, amendments, referenced annexes, table geometry and applicable notes.","Annex VI entries are not Article 62 despite inherited index labels. No automatic mixture classification, workplace exposure limit, permission to use a substance, or executable rule. Verify precise substance identity, product-specific safety data sheets, separate restrictions and role. Empty arrays do not establish absence of conditions or exceptions."]}
```

## lk-6f5f8594-9a7a-4e16-a4cf-000000000025

- inputSha256: `2821de7686ff288db744fc7f4cf1fc84a8e33a3974d350d6c477b723d8db2734`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-94ce94e870db7869295a5c0b (context), eu-clp-regulation-1272-2008/p-263771f7a993e4b22c7c20a6 (cited), eu-clp-regulation-1272-2008/p-771e4eb23667a61a8fc17685 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-6f5f8594-9a7a-4e16-a4cf-000000000025","kind":"definition","title":"CLP Annex VI: Sodium troclosene dihydrate (613-030-01-7)","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-263771f7a993e4b22c7c20a6","quote":"613-030-01-7 | trocloseennatrium, dihydraat | 220-767-7 | 51580-86-0 | Acute Tox. 4 * Eye Irrit. 2 STOT SE 3 Aquatic Acute 1 Aquatic Chronic 1 | H302 H319 H335 H400 H410 | GHS07 GHS09 Wng | H302 H319 H335 H410 | EUH031"}],"actor":{"text":"Substance classifier","evidenceIds":["e1"]},"action":{"text":"Identify the exact Annex VI entry 613-030-01-7 for Sodium troclosene dihydrate and consider its archived classification column: Acute Tox. 4 * Eye Irrit. 2 STOT SE 3 Aquatic Acute 1 Aquatic Chronic 1. Match the entry description, identifiers and applicable notes before relying on the classification.","evidenceIds":["e1"]},"conditions":[{"text":"Only for the substance or group as defined by this particular entry; check any identity qualifiers, exclusions and notes in the quoted row.","evidenceIds":["e1"]}],"limitations":["Draft reading of archived CLP consolidated Dutch text of 1 July 2026; package rq-928b7e43351301354e4d1b815e109d95. Verify authentic publication, amendments, referenced annexes, table geometry and applicable notes.","Annex VI entries are not Article 62 despite inherited index labels. No automatic mixture classification, workplace exposure limit, permission to use a substance, or executable rule. Verify precise substance identity, product-specific safety data sheets, separate restrictions and role. Empty arrays do not establish absence of conditions or exceptions."]}
```

## lk-6f5f8594-9a7a-4e16-a4cf-000000000026

- inputSha256: `bfcbf468460a31f491d4c8f90204278bbce253ab6e44861454ce11ac110e8d1f`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-8e363a90214e5a007f754d3f (context), eu-clp-regulation-1272-2008/p-7d2db2176635d600a3448be7 (cited), eu-clp-regulation-1272-2008/p-7bd48470f00cf28d706b12fe (context)

```json
{"schemaVersion":"1.1.0","id":"lk-6f5f8594-9a7a-4e16-a4cf-000000000026","kind":"definition","title":"CLP Annex VI: Octylisothiazolinone (613-112-00-5)","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-7d2db2176635d600a3448be7","quote":"613-112-00-5 | octhilinone (ISO); 2-octyl-2H-isothiazool-3-on; [OIT] | 247-761-7 | 26530-20-1 | Acute Tox. 2 Acute Tox. 3 Acute Tox. 3 Skin Corr. 1 Eye Dam. 1 Skin Sens. 1A Aquatic Acute 1 Aquatic Chronic 1 | H330 H311 H301 H314 H318 H317 H400 H410 | GHS06 GHS05 GHS09 Dgr | H330 H311 H301 H314 H317 H410 | EUH071 | inademing: ATE = 0,27 mg/l (stofdeeltjes of nevels) dermaal: ATE = 311 mg/kg lichaamsgewicht oraal: ATE = 125 mg/kg lichaamsgewicht Skin Sens. 1A; H317: C ≥ 0,0015 % M = 100 M = 100"}],"actor":{"text":"Substance classifier","evidenceIds":["e1"]},"action":{"text":"Identify the exact Annex VI entry 613-112-00-5 for Octylisothiazolinone and consider its archived classification column: Acute Tox. 2 Acute Tox. 3 Acute Tox. 3 Skin Corr. 1 Eye Dam. 1 Skin Sens. 1A Aquatic Acute 1 Aquatic Chronic 1. Match the entry description, identifiers and applicable notes before relying on the classification.","evidenceIds":["e1"]},"conditions":[{"text":"Only for the substance or group as defined by this particular entry; check any identity qualifiers, exclusions and notes in the quoted row.","evidenceIds":["e1"]}],"limitations":["Draft reading of archived CLP consolidated Dutch text of 1 July 2026; package rq-928b7e43351301354e4d1b815e109d95. Verify authentic publication, amendments, referenced annexes, table geometry and applicable notes.","Annex VI entries are not Article 62 despite inherited index labels. No automatic mixture classification, workplace exposure limit, permission to use a substance, or executable rule. Verify precise substance identity, product-specific safety data sheets, separate restrictions and role. Empty arrays do not establish absence of conditions or exceptions."]}
```

## lk-6f5f8594-9a7a-4e16-a4cf-000000000028

- inputSha256: `80aa6a47f53b6621200b85817ddeb843604be0065cc1c2ef6e964a02cb23b928`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-e8be4534fe6ce0b48be67c07 (context), eu-clp-regulation-1272-2008/p-989f0445580c5d2358f7be1b (cited), eu-clp-regulation-1272-2008/p-0eff35322a56eebebc2acec2 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-6f5f8594-9a7a-4e16-a4cf-000000000028","kind":"definition","title":"CLP Annex VI: Toluene diisocyanate entries (615-006-00-4)","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-989f0445580c5d2358f7be1b","quote":"615-006-00-4 | 2-methyl-m-fenyleendiisocyanaat; tolueen-2,4-diisocyanaat; [1] 4-methyl-m-fenyleendiisocyanaat; tolueen-2,6-diisocyanaat; [2] m-tolylideendiisocyanaat; tolueenediisocyanaat [3] | 202-039-0 [1] 209-544-5 [2] 247-722-4 [3] | 91-08-7 [1] 584-84-9 [2] 26471-62-5 [3] | Carc. 2 Acute Tox. 2 * Eye Irrit. 2 STOT SE 3 Skin Irrit. 2 Resp. Sens. 1 Skin Sens. 1 Aquatic Chronic 3 | H351 H330 H319 H335 H315 H334 H317 H412 | GHS06 GHS08 Dgr | H351 H330 H319 H335 H315 H334 H317 H412 | | Resp. Sens. 1; H334: C ≥ 0,1 % | C"}],"actor":{"text":"Substance classifier","evidenceIds":["e1"]},"action":{"text":"Identify the exact Annex VI entry 615-006-00-4 for Toluene diisocyanate entries and consider its archived classification column: Carc. 2 Acute Tox. 2 * Eye Irrit. 2 STOT SE 3 Skin Irrit. 2 Resp. Sens. 1 Skin Sens. 1 Aquatic Chronic 3. Match the entry description, identifiers and applicable notes before relying on the classification.","evidenceIds":["e1"]},"conditions":[{"text":"Only for the substance or group as defined by this particular entry; check any identity qualifiers, exclusions and notes in the quoted row.","evidenceIds":["e1"]}],"limitations":["Draft reading of archived CLP consolidated Dutch text of 1 July 2026; package rq-928b7e43351301354e4d1b815e109d95. Verify authentic publication, amendments, referenced annexes, table geometry and applicable notes.","Annex VI entries are not Article 62 despite inherited index labels. No automatic mixture classification, workplace exposure limit, permission to use a substance, or executable rule. Verify precise substance identity, product-specific safety data sheets, separate restrictions and role. Empty arrays do not establish absence of conditions or exceptions."]}
```

## lk-6f5f8594-9a7a-4e16-a4cf-000000000030

- inputSha256: `139a5d71ad0d5d11b16bb74cd4d8111d90f42ee8fdd2bd4b27718d64ae175645`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-989f0445580c5d2358f7be1b (context), eu-clp-regulation-1272-2008/p-0eff35322a56eebebc2acec2 (cited), eu-clp-regulation-1272-2008/p-bb6d3080d612132ba7f2b1a7 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-6f5f8594-9a7a-4e16-a4cf-000000000030","kind":"definition","title":"CLP Annex VI: TGIC (615-021-00-6)","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-0eff35322a56eebebc2acec2","quote":"615-021-00-6 | 1,3,5-tris(oxiranylmethyl)-1,3,5-triazine-2,4,6(1H,3H,5H)-trion; TGIC | 219-514-3 | 2451-62-9 | Muta. 1B Acute Tox. 3 * Acute Tox. 3 * STOT RE 2 * Eye Dam. 1 Skin Sens. 1 Aquatic Chronic 3 | H340 H331 H301 H373 ** H318 H317 H412 | GHS06 GHS08 GHS05 Dgr | H340 H331 H301 H373 ** H318 H317 H412"}],"actor":{"text":"Substance classifier","evidenceIds":["e1"]},"action":{"text":"Identify the exact Annex VI entry 615-021-00-6 for TGIC and consider its archived classification column: Muta. 1B Acute Tox. 3 * Acute Tox. 3 * STOT RE 2 * Eye Dam. 1 Skin Sens. 1 Aquatic Chronic 3. Match the entry description, identifiers and applicable notes before relying on the classification.","evidenceIds":["e1"]},"conditions":[{"text":"Only for the substance or group as defined by this particular entry; check any identity qualifiers, exclusions and notes in the quoted row.","evidenceIds":["e1"]}],"limitations":["Draft reading of archived CLP consolidated Dutch text of 1 July 2026; package rq-928b7e43351301354e4d1b815e109d95. Verify authentic publication, amendments, referenced annexes, table geometry and applicable notes.","Annex VI entries are not Article 62 despite inherited index labels. No automatic mixture classification, workplace exposure limit, permission to use a substance, or executable rule. Verify precise substance identity, product-specific safety data sheets, separate restrictions and role. Empty arrays do not establish absence of conditions or exceptions."]}
```

## lk-6f5f8594-9a7a-4e16-a4cf-000000000035

- inputSha256: `dbdc1d7ba75bb72085a81868d9f5ba9855997abe0301a27304404867c6ac9a73`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-3670a1a7646ceff0bb6ab110 (context), eu-clp-regulation-1272-2008/p-c3088bf5be07762514bd70cb (cited), eu-clp-regulation-1272-2008/p-616b430d7c030629e3190d18 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-6f5f8594-9a7a-4e16-a4cf-000000000035","kind":"definition","title":"CLP Annex VI: Protease group (647-014-00-9)","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-c3088bf5be07762514bd70cb","quote":"647-014-00-9 | proteasen, tenzij elders in deze bijlage vermeld | — | — | Eye Irrit. 2 STOT SE 3 Skin Irrit. 2 Resp. Sens. 1 | H319 H335 H315 H334 | GHS08 GHS07 Dgr | H319 H335 H315 H334"}],"actor":{"text":"Substance classifier","evidenceIds":["e1"]},"action":{"text":"Identify the exact Annex VI entry 647-014-00-9 for Protease group and consider its archived classification column: Eye Irrit. 2 STOT SE 3 Skin Irrit. 2 Resp. Sens. 1. Match the entry description, identifiers and applicable notes before relying on the classification.","evidenceIds":["e1"]},"conditions":[{"text":"Only for the substance or group as defined by this particular entry; check any identity qualifiers, exclusions and notes in the quoted row.","evidenceIds":["e1"]}],"limitations":["Draft reading of archived CLP consolidated Dutch text of 1 July 2026; package rq-928b7e43351301354e4d1b815e109d95. Verify authentic publication, amendments, referenced annexes, table geometry and applicable notes.","Annex VI entries are not Article 62 despite inherited index labels. No automatic mixture classification, workplace exposure limit, permission to use a substance, or executable rule. Verify precise substance identity, product-specific safety data sheets, separate restrictions and role. Empty arrays do not establish absence of conditions or exceptions."]}
```

## lk-e0a8c124-ce30-4015-962b-5564a07cb65d

- inputSha256: `3abc8c8b39429b726e3fdf0ded3f9ac106febf5faa9412d17a3d60882efd7ac1`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-1d26c6510913d677eaebb3c6 (context), eu-clp-regulation-1272-2008/p-0ad60925a15c7cbbb290abae (cited), eu-clp-regulation-1272-2008/p-56a9c60914e1af4826c31190 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-e0a8c124-ce30-4015-962b-5564a07cb65d","kind":"definition","title":"CLP Annex VI: antimony trioxide entry","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-0ad60925a15c7cbbb290abae","quote":"051-005-00-X | diantimoontrioxide | 215-175-0 | 1309-64-4 | Carc. 2 | H351 | GHS08 Wng | H351"}],"actor":{"text":"Classifier","evidenceIds":["e1"]},"action":{"text":"Identify diantimony trioxide entry 051-005-00-X (CAS 1309-64-4), listed Carc. 2.","evidenceIds":["e1"]},"limitations":["Draft reading of archived CLP consolidated Dutch text of 1 July 2026; package rq-22841224c3fe06574c0d00e9255691e9. Verify authentic publication, amendments, referenced annexes, table columns and applicable notes.","Annex VI wording is not Article 62 despite inherited index labels. No automatic classification of mixtures, workplace exposure threshold, or executable rule. Verify precise substance identity, applicable entry notes, product-specific safety data sheets and role. Empty arrays do not establish absence of conditions or exceptions."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### eu-clp-regulation-1272-2008 p-b12a69a7e90ec1c87569b211 (context by lk-6f5f8594-9a7a-4e16-a4cf-000000000003, lk-6f5f8594-9a7a-4e16-a4cf-000000000004)

```text
602-007-00-X | bromoform; tribroommethaan | 200-854-6 | 75-25-2 | Acute Tox. 3 * Acute Tox. 4 * Eye Irrit. 2 Skin Irrit. 2 Aquatic Chronic 2 | H331 H302 H319 H315 H411 | GHS06 GHS09 Dgr | H331 H302 H319 H315 H411
602-008-00-5 | koolstoftetrachloride; tetrachloormethaan | 200-262-8 | 56-23-5 | Carc. 2 Acute Tox. 3 * Acute Tox. 3 * Acute Tox. 3 * STOT RE 1 Aquatic Chronic 3 Ozone 1 | H351 H331 H311 H301 H372** H412 H420 | GHS06 GHS08 Dgr | H351 H331 H311 H301 H372 ** H412 H420 | | * STOT RE 1; H372:C≥1 % STOT RE 2; H373:0,2 % ≤C < 1 %
602-009-00-0 | chloorethaan | 200-830-5 | 75-00-3 | Flam. Gas 1 Press. Gas Carc. 2 Aquatic Chronic 3 | H220 H351 H412 | GHS02 GHS04 GHS08 Dgr | H220 H351 H412 | | | U
602-010-00-6 | 1,2-dibroomethaan | 203-444-5 | 106-93-4 | Carc. 1B Acute Tox. 3 * Acute Tox. 3 * Acute Tox. 3 * Eye Irrit. 2 STOT SE 3 Skin Irrit. 2 Aquatic Chronic 2 | H350 H331 H311 H301 H319 H335 H315 H411 | GHS06 GHS08 GHS09 Dgr | H350 H331 H311 H301 H319 H335 H315 H411 | | *
602-011-00-1 | 1,1-dichloorethaan | 200-863-5 | 75-34-3 | Flam. Liq. 2 Acute Tox. 4 * Eye Irrit. 2 STOT SE 3 Aquatic Chronic 3 | H225 H302 H319 H335 H412 | GHS02 GHS07 Dgr | H225 H302 H319 H335 H412 | | *
602-012-00-7 | 1,2-dichloorethaan; ethyleendichloride | 203-458-1 | 107-06-2 | Flam. Liq. 2 Carc. 1B Acute Tox. 4 * Eye Irrit. 2 STOT SE 3 Skin Irrit. 2 | H225 H350 H302 H319 H335 H315 | GHS02 GHS08 GHS07 Dgr | H225 H350 H302 H319 H335 H315
602-013-00-2 | 1,1,1-trichloorethaan; methylchloroform | 200-756-3 | 71-55-6 | Acute Tox. 4 * Ozone 1 | H332 H420 | GHS07 Wng | H332 H420 | | | F
602-014-00-8 | 1,1,2-trichloorethaan | 201-166-9 | 79-00-5 | Carc. 2 Acute Tox. 4 * Acute Tox. 4 * Acute Tox. 4 * | H351 H332 H312 H302 | GHS08 GHS07 Wng | H351 H332 H312 H302 | EUH066 | *
602-015-00-3 | 1,1,2,2-tetrachloorethaan | 201-197-8 | 79-34-5 | Acute Tox. 2 * Acute Tox. 1 Aquatic Chronic 2 | H330 H310 H411 | GHS06 GHS09 Dgr | H330 H310 H411
602-016-00-9 | 1,1,2,2-tetrabroomethaan | 201-191-5 | 79-27-6 | Acute Tox. 2 * Eye Irrit. 2 Aquatic Chronic 3 | H330 H319 H412 | GHS06 Dgr | H330 H319 H412
602-017-00-4 | pentachloorethaan | 200-925-1 | 76-01-7 | Carc. 2 STOT RE 1 Aquatic Chronic 2 | H351 H372 ** H411 | GHS08 GHS09 Dgr | H351 H372 ** H411 | | STOT RE 1; H372: C≥ 1 % STOT RE 2; H373: 0,2 % ≤ C < 1 %
602-018-00-X | 1-chloorpropaan; [1] 2-chloorpropaan [2] | 208-749-7 [1] 200-858-8 [2] | 540-54-5 [1] 75-29-6 [2] | Flam. Liq. 2 Acute Tox. 4 * Acute Tox. 4 * Acute Tox. 4 * | H225 H332 H312 H302 | GHS02 GHS07 Dgr | H225 H332 H312 H302 | | | C
602-019-00-5 | 1-broompropaan; n-propylbromide; | 203-445-0 | 106-94-5 | Flam. Liq. 2 Repr. 1B STOT RE 2 * Eye Irrit. 2 STOT SE 3 Skin Irrit. 2 STOT SE 3 | H225 H360FD H373 ** H319 H335 H315 H336 | GHS02 GHS08 GHS07 Dgr | H225 H360FD H373 ** H319 H335 H315 H336
▼M13
602-020-00-0 | 1,2-dichloorpropaan; propyleendichloride | 201-152-2 | 78-87-5 | Flam. Liq. 2 Carc. 1B Acute Tox. 4* Acute Tox. 4* | H225 H350 H332 H302 | GHS02 GHS08 GHS07 Dgr | H225 H350 H332 H302
▼M16
602-021-00-6 | 1,2-dibroom-3-chloorpropaan | 202-479-3 | 96-12-8 | Carc. 1B Muta. 1B Repr. 1A Acute Tox. 3 * STOT RE 2 * Aquatic Chronic 3 | H350 H340 H360F *** H301 H373 ** H412 | GHS06 GHS08 Dgr | H350 H340 H360F *** H301 H373 ** H412
602-022-00-1 | 1-chloorpentaan; [1] 2-chloorpentaan; [2] 3-chloorpentaan [3] | 208-846-4 [1] 210-885-7 [2] 210-467-4 [3] | 543-59-9 [1] 625-29-6 [2] 616-20-6 [3] | Flam. Liq. 2 Acute Tox. 4 * Acute Tox. 4 * Acute Tox. 4 * | H225 H332 H312 H302 | GHS02 GHS07 Dgr | H225 H332 H312 H302 | | | C
602-023-00-7 | vinylchloride; chloorethyleen | 200-831-0 | 75-01-4 | Press. Gas Flam. Gas 1 Carc. 1A | H220 H350 | GHS02 GHS08 Dgr | H220 H350 | | | D U
602-024-00-2 | broomethyleen | 209-800-6 | 593-60-2 | Press. Gas Flam. Gas 1 Carc. 1B | H220 H350 | GHS02 GHS08 Dgr | H220 H350 | | | U
```

### eu-clp-regulation-1272-2008 p-c9aa23b18bb6b0e10007113d (cited by lk-6f5f8594-9a7a-4e16-a4cf-000000000003, lk-6f5f8594-9a7a-4e16-a4cf-000000000004)

```text
602-025-00-8 | 1,1-dichloorethyleen; vinylideenchloride | 200-864-0 | 75-35-4 | Flam. Liq. 1 Carc. 2 Acute Tox. 4 * | H224 H351 H332 | GHS02 GHS08 GHS07 Dgr | H224 H351 H332 | | * | D
602-026-00-3 | 1,2-dichloorethyleen; [1] cis-dichloorethyleen; [2] trans-dichloorethyleen [3] | 208-750-2 [1] 205-859-7 [2] 205-860-2 [3] | 540-59-0 [1] 156-59-2 [2] 156-60-5 [3] | Flam. Liq. 2 Acute Tox. 4 * Aquatic Chronic 3 | H225 H332 H412 | GHS02 GHS07 Dgr | H225 H332 H412 | | * | C
602-027-00-9 | trichloorethyleen; trichlooretheen | 201-167-4 | 79-01-6 | Carc. 1B Muta. 2 Eye Irrit. 2 Skin Irrit. 2 STOT SE 3 Aquatic Chronic 3 | H350 H341 H319 H315 H336 H412 | GHS08 GHS07 Dgr | H350 H341 H319 H315 H336 H412
602-028-00-4 | tetrachloorethyleen | 204-825-9 | 127-18-4 | Carc. 2 Aquatic Chronic 2 | H351 H411 | GHS08 GHS09 Wng | H351 H411
602-029-00-X | 3-chloorpropeen; allylchloride | 203-457-6 | 107-05-1 | Flam. Liq. 2 Carc. 2 Muta. 2 Acute Tox. 4 * Acute Tox. 4 * Acute Tox. 4 * STOT RE 2 * Eye Irrit. 2 STOT SE 3 Skin Irrit. 2 Aquatic Acute 1 | H225 H351 H341 H332 H312 H302 H373 ** H319 H335 H315 H400 | GHS02 GHS08 GHS07 GHS09 Dgr | H225 H351 H341 H332 H312 H302 H373 ** H319 H335 H315 H400 | | | D
602-030-00-5 | 1,3-dichloorpropeen; [1] (Z)-1,3-dichloorpropeen [2] | 208-826-5 [1] 233-195-8 [2] | 542-75-6 [1] 10061-01-5 [2] | Flam. Liq. 3 Acute Tox. 3 * Acute Tox. 3 * Acute Tox. 4 * Asp. Tox. 1 Eye Irrit. 2 STOT SE 3 Skin Irrit. 2 Skin Sens. 1 Aquatic Acute 1 Aquatic Chronic 1 | H226 H311 H301 H332 H304 H319 H335 H315 H317 H400 H410 | GHS02 GHS06 GHS08 GHS09 Dgr | H226 H311 H301 H332 H304 H319 H335 H315 H317 H410 | | | C D
602-031-00-0 | 1,1-dichloorpropeen | 209-253-3 | 563-58-6 | Flam. Liq. 2 Acute Tox. 3 * Aquatic Chronic 3 | H225 H301 H412 | GHS02 GHS06 Dgr | H225 H301 H412
602-032-00-6 | 3-chloor-2-methylpropeen | 209-251-2 | 563-47-3 | Flam. Liq. 2 Acute Tox. 4 * Acute Tox. 4 * Skin Corr. 1B Skin Sens. 1 Aquatic Chronic 2 | H225 H332 H302 H314 H317 H411 | GHS02 GHS05 GHS07 GHS09 Dgr | H225 H332 H302 H314 H317 H411
▼M13
602-033-00-1 | chloorbenzeen | 203-628-5 | 108-90-7 | Flam. Liq. 3 Acute Tox. 4 Skin Irrit. 2 Aquatic Chronic 2 | H226 H332 H315 H411 | GHS02 GHS07 GHS09 Wng | H226 H332 H315 H411
▼M16
602-034-00-7 | 1,2-dichloorbenzeen; o-dichloorbenzeen | 202-425-9 | 95-50-1 | Acute Tox. 4 * Eye Irrit. 2 STOT SE 3 Skin Irrit. 2 Aquatic Acute 1 Aquatic Chronic 1 | H302 H319 H335 H315 H400 H410 | GHS07 GHS09 Wng | H302 H319 H335 H315 H410 | | *
602-035-00-2 | 1,4-dichloorbenzeen; p-dichloorbenzeen | 203-400-5 | 106-46-7 | Carc. 2 Eye Irrit. 2 Aquatic Acute 1 Aquatic Chronic 1 | H351 H319 H400 H410 | GHS08 GHS09 Wng | H351 H319 H410
602-036-00-8 | chloropreen (gestabiliseerd); 2-chloorbuta-1,3-dieen (gestabiliseerd) | 204-818-0 | 126-99-8 | Flam. Liq. 2 Carc. 1B Acute Tox. 4 * Acute Tox. 4 * STOT RE 2 * Eye Irrit. 2 STOT SE 3 Skin Irrit. 2 | H225 H350 H332 H302 H373 ** H319 H335 H315 | GHS02 GHS08 GHS07 Dgr | H225 H350 H332 H302 H373 ** H319 H335 H315 | | | D
602-037-00-3 | α-chloortolueen; benzylchloride | 202-853-6 | 100-44-7 | Carc. 1B Acute Tox. 3 * Acute Tox. 4 * STOT RE 2 * STOT SE 3 Skin Irrit. 2 Eye Dam. 1 | H350 H331 H302 H373 ** H335 H315 H318 | GHS06 GHS08 GHS05 Dgr | H350 H331 H302 H373 ** H335 H315 H318
602-038-00-9 | α, α,α-trichloortolueen; benzotrichloride | 202-634-5 | 98-07-7 | Carc. 1B Acute Tox. 3 * Acute Tox. 4 * STOT SE 3 Skin Irrit. 2 Eye Dam. 1 | H350 H331 H302 H335 H315 H318 | GHS06 GHS08 GHS05 Dgr | H350 H331 H302 H335 H315 H318
602-039-00-4 | polychloorbifenylen; pcb | 215-648-1 | 1336-36-3 | STOT RE 2 * Aquatic Acute 1 Aquatic Chronic 1 | H373 ** H400 H410 | GHS08 GHS09 Wng | H373 ** H410 | | STOT RE 2; H373: C ≥ 0,005 % | C
602-040-00-X | 2-chloortolueen; [1] 3-chloortolueen; [2] 4-chloortolueen; [3] chloortolueen [4] | 202-424-3 [1] 203-580-5 [2] 203-397-0 [3] 246-698-2 [4] | 95-49-8 [1] 108-41-8 [2] 106-43-4 [3] 25168-05-2 [4] | Acute Tox. 4 * Aquatic Chronic 2 | H332 H411 | GHS07 GHS09 Wng | H332 H411 | | | C
602-041-00-5 | pentachloornaftaleen | 215-320-8 | 1321-64-8 | Acute Tox. 4 * Acute Tox. 4 * Eye Irrit. 2 Skin Irrit. 2 Aquatic Acute 1 Aquatic Chronic 1 | H312 H302 H319 H315 H400 H410 | GHS07 GHS09 Wng | H312 H302 H319 H315 H410 | | | C
602-042-00-0 | 1,2,3,4,5,6-hexachloorcyclohexanen, tenzij elders in deze bijlage vermeld | — | — | Carc. 2 Acute Tox. 3 * Acute Tox. 4 * Aquatic Acute 1 Aquatic Chronic 1 | H351 H301 H312 H400 H410 | GHS06 GHS08 GHS09 Dgr | H351 H301 H312 H410 | | | A C
```

### eu-clp-regulation-1272-2008 p-e46efc0f414bc450c7b41642 (context by lk-6f5f8594-9a7a-4e16-a4cf-000000000003, lk-6f5f8594-9a7a-4e16-a4cf-000000000004)

```text
602-043-00-6 | lindaan (ISO); γ-HCH of γ-BHC; γ-1,2,3,4,5,6-hexachloorcyclohexaan | 200-401-2 | 58-89-9 | Acute Tox. 3 * Acute Tox. 4 * Acute Tox. 4 * STOT RE 2 * Lact. Aquatic Acute 1 Aquatic Chronic 1 | H301 H332 H312 H373 ** H362 H400 H410 | GHS06 GHS08 GHS09 Dgr | H301 H332 H312 H373 ** H362 H410 | | M=10
602-044-00-1 | camfechloor (ISO); toxafeen; | 232-283-3 | 8001-35-2 | Carc. 2 Acute Tox. 3 * Acute Tox. 4 * STOT SE 3 Skin Irrit. 2 Aquatic Acute 1 Aquatic Chronic 1 | H351 H301 H312 H335 H315 H400 H410 | GHS06 GHS08 GHS09 Dgr | H351 H301 H312 H335 H315 H410
602-045-00-7 | DDT (ISO); clofenotaan (INN); dicofaan; 1,1,1-trichloor-2,2-bis(4-chloorfenyl)ethaan; dichloordifenyltrichloorethaan | 200-024-3 | 50-29-3 | Carc. 2 Acute Tox. 3 * STOT RE 1 Aquatic Acute 1 Aquatic Chronic 1 | H351 H301 H372 ** H400 H410 | GHS06 GHS08 GHS09 Dgr | H351 H301 H372 ** H410
602-046-00-2 | heptachloor (ISO); 1,4,5,6,7,8,8-heptachloor-3a,4,7,7a-tetrahydro-4,7-methanoïndeen | 200-962-3 | 76-44-8 | Carc. 2 Acute Tox. 3 * Acute Tox. 3 * STOT RE 2 * Aquatic Acute 1 Aquatic Chronic 1 | H351 H311 H301 H373 ** H400 H410 | GHS06 GHS08 GHS09 Dgr | H351 H311 H301 H373 ** H410
602-047-00-8 | chloordaan (ISO); 1,2,4,5,6,7,8,8-octachloor-3a,4,7,7a-tetrahydro-4,7-methanoïndaan | 200-349-0 | 57-74-9 | Carc. 2 Acute Tox. 4 * Acute Tox. 4 * Aquatic Acute 1 Aquatic Chronic 1 | H351 H312 H302 H400 H410 | GHS08 GHS07 GHS09 Wng | H351 H312 H302 H410
602-048-00-3 | aldrin (ISO) | 206-215-8 | 309-00-2 | Carc. 2 Acute Tox. 3 * Acute Tox. 3 * STOT RE 1 Aquatic Acute 1 Aquatic Chronic 1 | H351 H311 H301 H372 ** H400 H410 | GHS06 GHS08 GHS09 Dgr | H351 H311 H301 H372 ** H410
602-049-00-9 | dieldrin (ISO) | 200-484-5 | 60-57-1 | Carc. 2 Acute Tox. 1 Acute Tox. 3 * STOT RE 1 Aquatic Acute 1 Aquatic Chronic 1 | H351 H310 H301 H372 ** H400 H410 | GHS06 GHS08 GHS09 Dgr | H351 H310 H301 H372 ** H410
602-050-00-4 | isodrin; (1α,4α,4aβ,5β,8β,8aβ)-1,2,3,4,10,10-hexachloor-1,4,4a,5,8,8a-hexahydro-1,4:5,8-dimethanonaftaleen | 207-366-2 | 465-73-6 | Acute Tox. 2 * Acute Tox. 1 Acute Tox. 2 * Aquatic Acute 1 Aquatic Chronic 1 | H330 H310 H300 H400 H410 | GHS06 GHS09 Dgr | H330 H310 H300 H410 | | M=100
602-051-00-X | endrin (ISO); 1,2,3,4,10,10-hexachloor-6,7-epoxy-1,4,4a,5,6,7,8,8a-octahydro-1,4:5,8-dimethanonaftaleen | 200-775-7 | 72-20-8 | Acute Tox. 2 * Acute Tox. 3 * Aquatic Acute 1 Aquatic Chronic 1 | H300 H311 H400 H410 | GHS06 GHS09 Dgr | H300 H311 H410
602-052-00-5 | endosulfan (ISO); 1,2,3,4,7,7-hexachloor-8,9,10-trinorborn-2-een-5,6-yleendimethylsulfiet; (1,4,5,6,7,7-hexachloor-8,9,10-trinorborn-5-een-2,3-yleendimethyleen)sulfiet | 204-079-4 | 115-29-7 | Acute Tox. 2 * Acute Tox. 2 * Acute Tox. 4 * Aquatic Acute 1 Aquatic Chronic 1 | H330 H300 H312 H400 H410 | GHS06 GHS09 Dgr | H330 H300 H312 H410
602-053-00-0 | isobenzan (ISO); 1,3,4,5,6,7,8,8-octachloor-1,3,3a,4,7,7a-hexahydro-4,7-methanoïsobenzofuran | 206-045-4 | 297-78-9 | Acute Tox. 1 Acute Tox. 2 * Aquatic Acute 1 | H310 H300 H400 | GHS06 GHS09 Dgr | H310 H300 H400
602-054-00-6 | 3-joodpropeen; allyljodide | 209-130-4 | 556-56-9 | Flam. Liq. 2 Skin Corr. 1B | H225 H314 | GHS02 GHS05 Dgr | H225 H314
602-055-00-1 | broomethaan; ethylbromide | 200-825-8 | 74-96-4 | Flam. Liq. 2 Carc. 2 Acute Tox. 4 * Acute Tox. 4 * | H225 H351 H332 H302 | GHS02 GHS08 GHS07 Dgr | H225 H351 H332 H302
602-056-00-7 | α, α,α-trifluortolueen; benzotrifluoride | 202-635-0 | 98-08-8 | Flam. Liq. 2 Aquatic Chronic 2 | H225 H411 | GHS02 GHS09 Dgr | H225 H411
602-057-00-2 | α-broomtolueen; benzylbromide | 202-847-3 | 100-39-0 | Eye Irrit. 2 STOT SE 3 Skin Irrit. 2 | H319 H335 H315 | GHS07 Wng | H319 H335 H315
602-058-00-8 | α, α-dichloortolueen; benzylideenchloride; benzalchloride | 202-709-2 | 98-87-3 | Carc. 2 Acute Tox. 3 * Acute Tox. 4 * STOT SE 3 Skin Irrit. 2 Eye Dam. 1 | H351 H331 H302 H335 H315 H318 | GHS06 GHS08 GHS05 Dgr | H351 H331 H302 H335 H315 H318
602-059-00-3 | 1-chloorbutaan; butylchloride | 203-696-6 | 109-69-3 | Flam. Liq. 2 | H225 | GHS02 Dgr | H225
602-060-00-9 | broombenzeen | 203-623-8 | 108-86-1 | Flam. Liq. 3 Skin Irrit. 2 Aquatic Chronic 2 | H226 H315 H411 | GHS02 GHS07 GHS09 Wng | H226 H315 H411
602-061-00-4 | perfluorpropeen; hexafluorpropeen | 204-127-4 | 116-15-4 | Press. Gas Acute Tox. 4 * STOT SE 3 | H332 H335 | GHS07 Wng | H332 H335 | | | U
602-062-00-X | 1,2,3-trichloorpropaan | 202-486-1 | 96-18-4 | Carc. 1B Repr. 1B Acute Tox. 4 * Acute Tox. 4 * Acute Tox. 4 * | H350 H360F *** H332 H312 H302 | GHS08 GHS07 Dgr | H350 H360F *** H332 H312 H302 | | | D
```

### eu-clp-regulation-1272-2008 p-20035bb141b637cd61990ac6 (context by lk-6f5f8594-9a7a-4e16-a4cf-000000000009)

```text
606-147-00-2 | cycloxydim (ISO); 2-(N-ethoxybutanimidoyl)-3-hydroxy-5-(tetrahydro-2H-thiopyran-3-yl)cyclohex-2-een-1-on | 405-230-9 | 101205-02-1 | Repr. 2 | H361d | GHS08 Wng | H361d
▼M11
606-148-00-8 | carvon (ISO); 2-methyl-5-(prop-1-en-2-yl)cyclohex-2-en-1-on; [1] d-carvon; (5S)-2-methyl-5-(prop-1-en-2-yl)cyclohex-2-en-1-on; [2] l-carvon; (5R)-2-methyl-5-(prop-1-en-2-yl)cyclohex-2-en-1-on [3] | 202-759-5 [1] 218-827-2 [2] 229-352-5 [3] | 99-49-0 [1] 2244-16-8 [2] 6485-40-1 [3] | Huidgev. 1 | H317 | GHS07 Wng | H317
606-149-00-3 | tembotrion (ISO); 2-{2-chloor-4-(methylsulfonyl)-3-[(2,2,2-trifluoorethoxy)methyl]benzoyl}cyclohexaan-1,3-dion | — | 335104-84-2 | Repr. 2 STOT RE 2 Huidgev. 1 Aquatisch acuut 1 Aquatisch chronisch 1 | H361d H373 (ogen, nieren, lever) H317 H400 H410 | GHS08 GHS07 GHS09 Wng | H361d H373 (ogen, nieren, lever) H317 H410 | | M = 100 M = 10
▼M15
606-150-00-9 | clethodim (ISO); (5RS)-2-{(1EZ)-1-[(2E)-3-chloorallyloxyimino]propyl}-5-[(2RS)-2-(ethylthio)propyl]-3-hydroxycyclohex-2-en-1-on | — | 99129-21-2 | Acute Tox. 4 Skin Sens. 1 Aquatic Chronic 3 | H302 H317 H412 | GHS07 Wng | H302 H317 H412 | EUH066
606-151-00-4 | antrachinon | 201-549-0 | 84-65-1 | Carc. 1B | H350 | GHS08 Dgr | H350
▼M29
606-152-00-X | (5-chloor-2-methoxy-4-methyl-3-pyridyl)(4,5,6-trimethoxy-o-tolyl)methanone; pyriofenon | — | 688046-61-9 | Carc. 2 Aquatic Chronic 1 | H351 H410 | GHS08 GHS09 Wng | H351 H410 | | M = 1
▼M31
606-153-00-5 | benzofenon | 204-337-6 | 119-61-9 | Carc. 1B | H350 | GHS08 Dgr | H350
606-154-00-0 | quinoclamin (ISO); 2-amino-3-chloor-1,4-naftochinon | 220-529-2 | 2797-51-5 | Carc. 2 Repr. 2 Acute Tox. 4 STOT RE 2 Eye Irrit. 2 Skin Sens. 1A Aquatic Acute 1 Aquatic Chronic 1 | H351 H361d H302 H373 (bloedstelsel, nieren) H319 H317 H400 H410 | GHS08 GHS07 GHS09 Wng | H351 H361d H302 H373 (bloedstelsel, nieren) H319 H317 H410 | | oraal: ATE = 500 mg/kg lg M = 10 M = 10
▼M35
606-155-00-6 | kaneelaldehyde; 3-fenylprop-2-enal; kaneelaldehyde; cinnamal; [1] (2E)-3-fenylprop-2-enal [2] | 203-213-9 [1] — [2] | 104-55-2 [1] 14371-10-9 [2] | Skin Sens. 1A | H317 | GHS07 Wng | H317 | | ►C17 Skin Sens. 1A; H317: C ≥ 0,01 % ◄
▼M36
606-156-00-1 | acetonoxim | 204-820-1 | 127-06-0 | Carc. 1B Acute Tox. 4 STOT SE 3 STOT RE 2 Eye Dam. 1 Skin Sens. 1 | H350 H312 H336 H373 (bloed) H318 H317 | GHS08 GHS07 GHS05 Dgr | H350 H312 H336 H373 (bloed) H318 H317 | | dermaal: ATE = 1 100 mg/kg lg
606-157-00-7 | (3E)-dec-3-een-2-on | — | 18402-84-1 | Acute Tox. 4 Asp. Tox. 1 Skin Irrit. 2 Aquatic Chronic 2 | H332 H304 H315 H411 | GHS07 GHS08 GHS09 Dgr | H332 H304 H315 H411 | EUH071 | inademing: ATE = 1,5 mg/l (stofdeeltjes of nevels)
606-158-00-2 | 2-(dimethylamino)-2-[(4-methylfenyl)methyl]-1-[4-(morfoline-4-yl)fenyl]butaan-1-on | 438-340-0 | 119344-86-4 | Repr. 1B Aquatic Acute 1 Aquatic Chronic 1 | H360Df H400 H410 | GHS08 GHS09 Dgr | H360Df H410 | | M = 1 M = 1
▼M36
607-001-00-0 | mierenzuur … % | 200-579-1 | 64-18-6 | Flam. Liq. 3 Met. Corr. 1 Acute Tox. 3 Acute Tox. 4 Skin Corr. 1A Eye Dam. 1 | H226 H290 H331 H302 H314 H318 | GHS02 GHS05 GHS06 Dgr | H226 H290 H331 H302 H314 | EUH071 | inademing: ATE = 7,4 mg/l (dampen) oraal: ATE = 500 mg/kg lg Flam. Liq. 3; H226: C > 85 % Skin Corr. 1A; H314: C ≥ 90 % Skin Corr. 1B; 314: 10 % ≤ C < 90 % Skin Irrit. 2; H315: 2 % ≤ C < 10 % Eye Dam. 1; H318: C ≥ 10 % Eye Irrit. 2; H319: 2 % ≤ C < 10 % | B
```

### eu-clp-regulation-1272-2008 p-77075f83365a9dd160d3df4f (cited by lk-6f5f8594-9a7a-4e16-a4cf-000000000009)

```text
▼M16
607-002-00-6 | azijnzuur … % | 200-580-7 | 64-19-7 | Flam. Liq. 3 Skin Corr. 1A | H226 H314 | GHS02 GHS05 Dgr | H226 H314 | | Skin Corr. 1A; H314: C ≥90 % Skin Corr. 1B; H314: 25 %≤ C <90 % Skin Irrit. 2; H315: 10 % ≤C <25 % Eye Irrit. 2; H319: 10 % ≤ C < 25 % | B
607-003-00-1 | chloorazijnzuur | 201-178-4 | 79-11-8 | Acute Tox. 3 * Acute Tox. 3 * Acute Tox. 3 * Skin Corr. 1B Aquatic Acute 1 | H331 H311 H301 H314 H400 | GHS06 GHS05 GHS09 Dgr | H331 H311 H301 H314 H400 | | STOT SE 3; H335: C≥ 5 %
607-004-00-7 | TCA (ISO); trichloorazijnzuur | 200-927-2 | 76-03-9 | Skin Corr. 1A Aquatic Acute 1 Aquatic Chronic 1 | H314 H400 H410 | GHS05 GHS09 Dgr | H314 H410 | | STOT SE 3; H335: C ≥ 1 %
607-005-00-2 | TCA-natrium (ISO); natriumtrichlooracetaat | 211-479-2 | 650-51-1 | STOT SE 3 Aquatic Acute 1 Aquatic Chronic 1 | H335 H400 H410 | GHS07 GHS09 Wng | H335 H410
607-006-00-8 | oxaalzuur | 205-634-3 | 144-62-7 | Acute Tox. 4 * Acute Tox. 4 * | H312 H302 | GHS07 Wng | H312 H302 | | *
607-007-00-3 | zouten van oxaalzuur (tenzij elders in deze bijlage vermeld) | — | — | Acute Tox. 4 * Acute Tox. 4 * | H312 H302 | GHS07 Wng | H312 H302 | | * | A
607-008-00-9 | azijnzuuranhydride | 203-564-8 | 108-24-7 | Flam. Liq. 3 Acute Tox. 4 * Acute Tox. 4 * Skin Corr. 1B | H226 H332 H302 H314 | GHS02 GHS05 GHS07 Dgr | H226 H332 H302 H314 | | Skin Corr. 1B; H314: C ≥ 2 % Skin Irrit. 2; H315: 5 % ≤C < 25 % Eye Dam. 1; H318: 5 % ≤ C < 25 % Eye Irrit. 2; H319: 1 % ≤C < 5 % STOT SE 3; H335: C ≥ 5 %
607-009-00-4 | ftaalzuuranhydride | 201-607-5 | 85-44-9 | Acute Tox. 4 * STOT SE 3 Skin Irrit. 2 Eye Dam. 1 Resp. Sens. 1 Skin Sens. 1 | H302 H335 H315 H318 H334 H317 | GHS08 GHS05 GHS07 Dgr | H302 H335 H315 H318 H334 H317
607-010-00-X | propionzuuranhydride | 204-638-2 | 123-62-6 | Skin Corr. 1B | H314 | GHS05 Dgr | H314 | | Skin Corr. 1B; H314: C ≥ 25 % Skin Irrit. 2; H315: 10 % ≤ C < 25 % Eye Irrit. 2; H319: 10 % ≤ C < 25 %
607-011-00-5 | acetylchloride | 200-865-6 | 75-36-5 | Flam. Liq. 2 Skin Corr. 1B | H225 H314 | GHS02 GHS05 Dgr | H225 H314 | EUH014
607-012-00-0 | benzoylchloride | 202-710-8 | 98-88-4 | Acute Tox. 4 * Acute Tox. 4 * Acute Tox. 4 * Skin Corr. 1B Skin Sens. 1 | H332 H312 H302 H314 H317 | GHS05 GHS07 Dgr | H332 H312 H302 H314 H317
607-013-00-6 | dimethylcarbonaat | 210-478-4 | 616-38-6 | Flam. Liq. 2 | H225 | GHS02 Dgr | H225
607-014-00-1 | methylformiaat | 203-481-7 | 107-31-3 | Flam. Liq. 1 Acute Tox. 4 * Acute Tox. 4 * Eye Irrit. 2 STOT SE 3 | H224 H332 H302 H319 H335 | GHS02 GHS07 Dgr | H224 H332 H302 H319 H335
607-015-00-7 | ethylformiaat | 203-721-0 | 109-94-4 | Flam. Liq. 2 Acute Tox. 4 * Acute Tox. 4 * Eye Irrit. 2 STOT SE 3 | H225 H332 H302 H319 H335 | GHS02 GHS07 Dgr | H225 H332 H302 H319 H335
607-016-00-2 | propylformiaat; [1] isopropylformiaat [2] | 203-798-0 [1] 210-901-2 [2] | 110-74-7 [1] 625-55-8 [2] | Flam. Liq. 2 Eye Irrit. 2 STOT SE 3 STOT SE 3 | H225 H319 H335 H336 | GHS02 GHS07 Dgr | H225 H319 H335 H336 | | | C
607-017-00-8 | butylformiaat; [1] tert-butylformiaat; [2] isobutylformiaat [3] | 209-772-5 [1] 212-105-0 [2] 208-818-1 [3] | 592-84-7 [1] 762-75-4 [2] 542-55-2 [3] | Flam. Liq. 2 Eye Irrit. 2 STOT SE 3 | H225 H319 H335 | GHS02 GHS07 Dgr | H225 H319 H335 | | | C
607-018-00-3 | isopentylformiaat; [1] 2-methylbutylformiaat [2] | 203-769-2 [1] 252-343-2 [2] | 110-45-2 [1] 35073-27-9 [2] | Flam. Liq. 2 Eye Irrit. 2 STOT SE 3 | H225 H319 H335 | GHS02 GHS07 Dgr | H225 H319 H335 | | | C
607-019-00-9 | methylchloorformiaat | 201-187-3 | 79-22-1 | Flam. Liq. 2 Acute Tox. 2 * Acute Tox. 4 * Acute Tox. 4 * Skin Corr. 1B | H225 H330 H312 H302 H314 | GHS02 GHS06 GHS05 Dgr | H225 H330 H312 H302 H314
607-020-00-4 | ethylchloorformiaat | 208-778-5 | 541-41-3 | Flam. Liq. 2 Acute Tox. 2 * Acute Tox. 4 * Skin Corr. 1B | H225 H330 H302 H314 | GHS02 GHS06 GHS05 Dgr | H225 H330 H302 H314
```

### eu-clp-regulation-1272-2008 p-e1c25c74e4780efc778b0b1f (context by lk-6f5f8594-9a7a-4e16-a4cf-000000000009)

```text
607-021-00-X | methylacetaat | 201-185-2 | 79-20-9 | Flam. Liq. 2 Eye Irrit. 2 STOT SE 3 | H225 H319 H336 | GHS02 GHS07 Dgr | H225 H319 H336 | EUH066
607-022-00-5 | ethylacetaat | 205-500-4 | 141-78-6 | Flam. Liq. 2 Eye Irrit. 2 STOT SE 3 | H225 H319 H336 | GHS02 GHS07 Dgr | H225 H319 H336 | EUH066
607-023-00-0 | vinylacetaat | 203-545-4 | 108-05-4 | Flam. Liq. 2 Carc. 2 Acute Tox. 4 STOT SE 3 | H225 H351 H332 H335 | GHS02 GHS08 GHS07 Dgr | H225 H351 H332 H335 | | | D
607-024-00-6 | propylacetaat; [1] isopropylacetaat [2] | 203-686-1 [1] 203-561-1 [2] | 109-60-4 [1] 108-21-4 [2] | Flam. Liq. 2 Eye Irrit. 2 STOT SE 3 | H225 H319 H336 | GHS02 GHS07 Dgr | H225 H319 H336 | EUH066 | | C
607-025-00-1 | n-butylacetaat | 204-658-1 | 123-86-4 | Flam. Liq. 3 STOT SE 3 | H226 H336 | GHS02 GHS07 Wng | H226 H336 | EUH066
607-026-00-7 | sec-butylacetaat; [1] isobutylacetaat; [2] tert-butylacetaat [3] | 203-300-1 [1] 203-745-1 [2] 208-760-7 [3] | 105-46-4 [1] 110-19-0 [2] 540-88-5 [3] | Flam. Liq. 2 | H225 | GHS02 Dgr | H225 | EUH066 | | C
607-027-00-2 | methylpropionaat | 209-060-4 | 554-12-1 | Flam. Liq. 2 Acute Tox. 4 * | H225 H332 | GHS02 GHS07 Dgr | H225 H332
607-028-00-8 | ethylpropionaat | 203-291-4 | 105-37-3 | Flam. Liq. 2 | H225 | GHS02 Dgr | H225
607-029-00-3 | n-butylpropionaat; [1] sec-butylpropionaat; [2] isobutylpropionaat [3] | 209-669-5 [1] -[2] 208-746-0 [3] | 590-01-2 [1] 591-34-4 [2] 540-42-1 [3] | Flam. Liq. 3 | H226 | GHS02 Wng | H226 | | | C
607-030-00-9 | propylpropionaat | 203-389-7 | 106-36-5 | Flam. Liq. 3 Acute Tox. 4 * | H226 H332 | GHS02 GHS07 Wng | H226 H332
607-031-00-4 | butylbutyraat | 203-656-8 | 109-21-7 | Flam. Liq. 3 | H226 | GHS02 Wng | H226 | | | C
▼M35
607-032-00-X | ethylacrylaat | 205-438-8 | 140-88-5 | Flam. Liq. 2 Acute Tox. 3 Acute Tox. 4 Acute Tox. 4 STOT SE 3 Skin Irrit. 2 Eye Irrit. 2 Skin Sens. 1 | H225 H331 H312 H302 H335 H315 H319 H317 | GHS02 GHS06 Dgr | H225 H331 H312 H302 H335 H315 H319 H317 | | inademing: ATE = 9 mg/l (dampen) dermaal: ATE = 1 800 mg/kg lg oraal: ATE = 1 120 mg/kg lg STOT SE 3; H335: C ≥ 5 % Skin Irrit. 2; H315: C ≥ 5 % Eye Irrit. 2; H319: C ≥ 5 % | D
▼M16
607-033-00-5 | n-butylmethacrylaat | 202-615-1 | 97-88-1 | Flam. Liq. 3 Eye Irrit. 2 STOT SE 3 Skin Irrit. 2 Skin Sens. 1 | H226 H319 H335 H315 H317 | GHS02 GHS07 Wng | H226 H319 H335 H315 H317 | | | D
▼M35
607-034-00-0 | methylacrylaat; methylpropenoaat | 202-500-6 | 96-33-3 | Flam. Liq. 2 Acute Tox. 3 Acute Tox. 4 Acute Tox. 4 STOT SE 3 Skin Irrit. 2 Eye Irrit. 2 Skin Sens. 1 | H225 H331 H312 H302 H335 H315 H319 H317 | GHS02 GHS06 Dgr | H225 H331 H312 H302 H335 H315 H319 H317 | | inademing: ATE = 3 mg/l (dampen) dermaal: ATE = 1 100 mg/kg lg oraal: ATE = 500 mg/kg lg | D
▼M16
607-035-00-6 | methylmethacrylaat; methyl-2-methylprop-2-enoaat; methyl-2-methylpropenoaat | 201-297-1 | 80-62-6 | Flam. Liq. 2 STOT SE 3 Skin Irrit. 2 Skin Sens. 1 | H225 H335 H315 H317 | GHS02 GHS07 Dgr | H225 H335 H315 H317 | | | D
607-036-00-1 | 2-methoxyethylacetaat; methylglycolacetaat | 203-772-9 | 110-49-6 | Repr. 1B Acute Tox. 4 * Acute Tox. 4 * Acute Tox. 4 * | H360FD H332 H312 H302 | GHS08 GHS07 Dgr | H360FD H332 H312 H302
```

### eu-clp-regulation-1272-2008 p-b148c6b7779ee0d9efefa74b (context by lk-6f5f8594-9a7a-4e16-a4cf-000000000022)

```text
612-043-00-8 | N,N'-dimethylbenzidine | — | 2810-74-4 | Acute Tox. 4 * Acute Tox. 4 * Acute Tox. 4 * | H332 H312 H302 | GHS07 Wng | H332 H312 H302
612-044-00-3 | N,N'-diacetylbenzidine | 210-338-2 | 613-35-4 | Carc. 1B Muta. 2 Acute Tox. 4 * Acute Tox. 4 * Acute Tox. 4 * | H350 H341 H332 H312 H302 | GHS08 GHS07 Dgr | H350 H341 H332 H312 H302
612-046-00-4 | allylamine | 203-463-9 | 107-11-9 | Flam. Liq. 2 Acute Tox. 3 * Acute Tox. 3 * Acute Tox. 3 * Aquatic Chronic 2 | H225 H331 H311 H301 H411 | GHS02 GHS06 GHS09 Dgr | H225 H331 H311 H301 H411
612-047-00-X | benzylamine | 202-854-1 | 100-46-9 | Acute Tox. 4 * Acute Tox. 4 * Skin Corr. 1B | H312 H302 H314 | GHS05 GHS07 Dgr | H312 H302 H314
612-048-00-5 | dipropylamine | 205-565-9 | 142-84-7 | Flam. Liq. 2 Acute Tox. 4 * Acute Tox. 4 * Acute Tox. 4 * Skin Corr. 1A | H225 H332 H312 H302 H314 | GHS02 GHS05 GHS07 Dgr | H225 H332 H312 H302 H314 | | STOT SE 3; H335: C ≥ 1 %
▼M35
612-049-00-0 | di-n-butylamine | 203-921-8 | 111-92-2 | Flam. Liq. 3 Acute Tox. 2 Acute Tox. 3 Acute Tox. 3 Skin Corr. 1B Eye Dam. 1 | H226 H330 H311 H301 H314 H318 | GHS02 GHS06 GHS05 Dgr | H226 H330 H311 H301 H314 | EUH 071 | inademing: ATE = 1,2 mg/l (dampen) dermaal: ATE = 300 mg/kg lg oraal: ATE = 220 mg/kg lg
▼M16
612-050-00-6 | cyclohexylamine | 203-629-0 | 108-91-8 | Flam. Liq. 3 Repr. 2 Acute Tox. 4 * Acute Tox. 4 * Skin Corr. 1B | H226 H361f*** H312 H302 H314 | GHS02 GHS05 GHS08 GHS07 Dgr | H226 H361f*** H312 H302 H314
612-051-00-1 | 4,4'-diaminodifenylmethaan; 4,4'-methyleendianiline | 202-974-4 | 101-77-9 | Carc. 1B Muta. 2 STOT SE 1 STOT RE 2 * Skin Sens. 1 Aquatic Chronic 2 | H350 H341 H370 ** H373 ** H317 H411 | GHS08 GHS07 GHS09 Dgr | H350 H341 H370 ** H373 ** H317 H411
612-052-00-7 | (S)-sec-butylamine; (S)-2-aminobutaan; [1] (R)-sec-butylamine; (R)-2-aminobutaan; [2] sec-butylamine; 2-aminobutaan [3] | 208-164-7 [1] 236-232-6 [2] 237-732-7 [3] | 513-49-5 [1] 13250-12-9 [2] 13952-84-6 [3] | Flam. Liq. 2 Acute Tox. 4 * Acute Tox. 4 * Skin Corr. 1A Aquatic Acute 1 | H225 H332 H302 H314 H400 | GHS02 GHS05 GHS07 GHS09 Dgr | H225 H332 H302 H314 H400 | | | C
612-053-00-2 | N-ethylaniline | 203-135-5 | 103-69-5 | Acute Tox. 3 * Acute Tox. 3 * Acute Tox. 3 * STOT RE 2 * | H331 H311 H301 H373 ** | GHS06 GHS08 Dgr | H331 H311 H301 H373 **
612-054-00-8 | N,N-diëthylaniline | 202-088-8 | 91-66-7 | Acute Tox. 3 * Acute Tox. 3 * Acute Tox. 3 * STOT RE 2 * Aquatic Chronic 2 | H331 H311 H301 H373 ** H411 | GHS06 GHS08 GHS09 Dgr | H331 H311 H301 H373 ** H411 | | *
612-055-00-3 | N-methyl-o-toluïdine; [1] N-methyl-m-toluïdine; [2] N-methyl-p-toluïdine [3] | 210-260-9 [1] 211-795-0 [2] 210-769-6 [3] | 611-21-2 [1] 696-44-6 [2] 623-08-5 [3] | Acute Tox. 3 * Acute Tox. 3 * Acute Tox. 3 * STOT RE 2 * Aquatic Chronic 3 | H331 H311 H301 H373 ** H412 | GHS06 GHS08 Dgr | H331 H311 H301 H373 ** H412 | | | C
▼M35
612-056-00-9 | N,N-dimethyl-m-toluïdine; [1] N,N-dimethyl-o-toluïdine [2] | 204-495-6 [1] 210-199-8 [2] | 121-72-2 [1] 609-72-3 [2] | Acute Tox. 3 * Acute Tox. 3 * Acute Tox. 3 * STOT RE 2 * Aquatic Chronic 3 | H331 H311 H301 H373 ** H412 | GHS06 GHS08 Dgr | H331 H311 H301 H373 ** H412 | | * | C
▼M16
612-057-00-4 | piperazine; [vast] | 203-808-3 | 110-85-0 | Repr. 2 Skin Corr. 1B Resp. Sens. 1 Skin Sens. 1 | H361fd H314 H334 H317 | GHS05 GHS08 Dgr | H361fd H314 H334 H317
612-057-01-1 | piperazine; [vloeibaar] | 203-808-3 | 110-85-0 | Repr. 2 Skin Corr. 1B Resp. Sens. 1 Skin Sens. 1 | H361fd H314 H334 H317 | GHS05 GHS08 Dgr | H361fd H314 H334 H317
612-058-00-X | 2,2'-iminodiëthylamine; diëthyleentriamine | 203-865-4 | 111-40-0 | Acute Tox. 4 * Acute Tox. 4 * Skin Corr. 1B Skin Sens. 1 | H312 H302 H314 H317 | GHS05 GHS07 Dgr | H312 H302 H314 H317
```

### eu-clp-regulation-1272-2008 p-ff5ec70f5fd825186d0da513 (cited by lk-6f5f8594-9a7a-4e16-a4cf-000000000022)

```text
612-059-00-5 | 3,6-diazaoctaanethyleendiamine; triëthyleentetramine | 203-950-6 | 112-24-3 | Acute Tox. 4 * Skin Corr. 1B Skin Sens. 1 Aquatic Chronic 3 | H312 H314 H317 H412 | GHS05 GHS07 Dgr | H312 H314 H317 H412
612-060-00-0 | 1,11-diamino-3,6,9-triazaündecaan; tetraëthyleenpentamine | 203-986-2 | 112-57-2 | Acute Tox. 4 * Acute Tox. 4 * Skin Corr. 1B Skin Sens. 1 Aquatic Chronic 2 | H312 H302 H314 H317 H411 | GHS05 GHS07 GHS09 Dgr | H312 H302 H314 H317 H411
612-061-00-6 | 3-(dimethylamino)propylamine; N,N-dimethyl-1,3-diaminopropaan | 203-680-9 | 109-55-7 | Flam. Liq. 3 Acute Tox. 4 * Skin Corr. 1B Skin Sens. 1 | H226 H302 H314 H317 | GHS02 GHS05 GHS07 Dgr | H226 H302 H314 H317
612-062-00-1 | 3-(diëthylamino)propylamine; N,N-diëthyl-1,3-diaminopropaan; | 203-236-4 | 104-78-9 | Flam. Liq. 3 Acute Tox. 4 * Acute Tox. 4 * Skin Corr. 1B Skin Sens. 1 | H226 H312 H302 H314 H317 | GHS02 GHS05 GHS07 Dgr | H226 H312 H302 H314 H317
612-063-00-7 | 3,3'-iminodi(propylamine); dipropyleentriamine | 200-261-2 | 56-18-8 | Acute Tox. 2 * Acute Tox. 3 * Acute Tox. 4 * Skin Corr. 1A Skin Sens. 1 | H330 H311 H302 H314 H317 | GHS06 GHS05 Dgr | H330 H311 H302 H314 H317
612-064-00-2 | 1,14-diamine-3,6,9,12-tetraäzatetradecaan; pentaëthyleenhexamine | 223-775-9 | 4067-16-7 | Skin Corr. 1B Skin Sens. 1 Aquatic Acute 1 Aquatic Chronic 1 | H314 H317 H400 H410 | GHS05 GHS07 GHS09 Dgr | H314 H317 H410
612-065-00-8 | polyethyleenpolyamine, tenzij elders in deze bijlage vermeld | — | — | Acute Tox. 4 * Acute Tox. 4 * Skin Corr. 1B Skin Sens. 1 Aquatic Acute 1 Aquatic Chronic 1 | H312 H302 H314 H317 H400 H410 | GHS05 GHS07 GHS09 Dgr | H312 H302 H314 H317 H410
612-066-00-3 | dicyclohexylamine | 202-980-7 | 101-83-7 | Acute Tox. 4 * Skin Corr. 1B Aquatic Acute 1 Aquatic Chronic 1 | H302 H314 H400 H410 | GHS05 GHS07 GHS09 Dgr | H302 H314 H410
▼M29
612-067-00-9 | 3-aminomethyl-3,5,5-trimethylcyclohexylamine | 220-666-8 | 2855-13-2 | Acute Tox. 4 Skin Corr. 1B Eye Dam. 1 Skin Sens. 1A | H302 H314 H318 H317 | GHS05 GHS07 Dgr | H302 H314 H317 | | oraal: ATE = 1 030 mg/kg lichaamsgewicht Skin Sens. 1A; H317: C ≥ 0,001 %
▼M16
612-068-00-4 | 3,3'-dichloorbenzidine; 3,3'-dichloorbifenyl-4,4'-yleendiamine | 202-109-0 | 91-94-1 | Carc. 1B Acute Tox. 4 * Skin Sens. 1 Aquatic Acute 1 Aquatic Chronic 1 | H350 H312 H317 H400 H410 | GHS08 GHS07 GHS09 Dgr | H350 H312 H317 H410
612-069-00-X | zouten van 3,3'-dichloorbenzidine; zouten van 3,3'-dichloorbifenyl-4,4'-yleendiamine | — | — | Carc. 1B Acute Tox. 4 * Skin Sens. 1 Aquatic Acute 1 Aquatic Chronic 1 | H350 H312 H317 H400 H410 | GHS08 GHS07 GHS09 Dgr | H350 H312 H317 H410 | | | A
612-070-00-5 | zouten van benzidine | 208-519-6 208-520-1 244-236-4 252-984-8 | 531-85-1 531-86-2 21136-70-9 36341-27-2 | Carc. 1A Acute Tox. 4 * Aquatic Acute 1 Aquatic Chronic 1 | H350 H302 H400 H410 | GHS08 GHS07 GHS09 Dgr | H350 H302 H410 | | | A
612-071-00-0 | zouten van 2-naftylamine | 209-030-0 210-313-6 | 553-00-4 612-52-2 | Carc. 1A Acute Tox. 4 * Aquatic Chronic 2 | H350 H302 H411 | GHS08 GHS07 GHS09 Dgr | H350 H302 H411 | | | A
612-072-00-6 | bifenyl-4-ylamine; xenylamine; 4-aminobifenyl | 202-177-1 | 92-67-1 | Carc. 1A Acute Tox. 4 * | H350 H302 | GHS08 GHS07 Dgr | H350 H302
612-073-00-1 | zouten van bifenyl-4-ylamine; zouten van xenylamine; zouten van 4-aminobifenyl | — | — | Carc. 1A Acute Tox. 4 * | H350 H302 | GHS08 GHS07 Dgr | H350 H302 | | | A
612-074-00-7 | benzyldimethylamine | 203-149-1 | 103-83-3 | Flam. Liq. 3 Acute Tox. 4 * Acute Tox. 4 * Acute Tox. 4 * Skin Corr. 1B Aquatic Chronic 3 | H226 H332 H312 H302 H314 H412 | GHS02 GHS05 GHS07 Dgr | H226 H332 H312 H302 H314 H412
612-075-00-2 | 2-aminoëthyldimethylamine; 2-dimethylaminoëthylamine | 203-541-2 | 108-00-9 | Flam. Liq. 2 Acute Tox. 4 * Acute Tox. 4 * Skin Corr. 1A | H225 H312 H302 H314 | GHS02 GHS05 GHS07 Dgr | H225 H312 H302 H314
612-076-00-8 | ethyldimethylamine | 209-940-8 | 598-56-1 | Flam. Liq. 2 Acute Tox. 4 * Acute Tox. 4 * Skin Corr. 1B | H225 H332 H302 H314 | GHS02 GHS05 GHS07 Dgr | H225 H332 H302 H314
```

### eu-clp-regulation-1272-2008 p-600ea3beb8af4effb58c8811 (context by lk-6f5f8594-9a7a-4e16-a4cf-000000000022)

```text
612-077-00-3 | dimethylnitrosoamine; N-nitrosodimethylamine | 200-549-8 | 62-75-9 | Carc. 1B Acute Tox. 2 * Acute Tox. 3 * STOT RE 1 Aquatic Chronic 2 | H350 H330 H301 H372 ** H411 | GHS06 GHS08 GHS09 Dgr | H350 H330 H301 H372 ** H411 | | Carc. 1B; H350: C ≥ 0,001 %
612-078-00-9 | 2,2'-dichloor-4,4'-methyleendianiline; 4,4'-methyleenbis(2-chlooraniline) | 202-918-9 | 101-14-4 | Carc. 1B Acute Tox. 4 * Aquatic Acute 1 Aquatic Chronic 1 | H350 H302 H400 H410 | GHS08 GHS07 GHS09 Dgr | H350 H302 H410
612-079-00-4 | zouten van 2,2'-dichloor-4,4'-methyleendianiline; zouten van 4,4'-methyleenbis(2-chlooraniline) | — | — | Carc. 1B Acute Tox. 4 * Aquatic Acute 1 Aquatic Chronic 1 | H350 H302 H400 H410 | GHS08 GHS07 GHS09 Dgr | H350 H302 H410 | | | A
612-080-00-X | 4-amino-N,N-dëthylaniline; N,N-diëthyl-p-fenyleendiamine | 202-214-1 | 93-05-0 | Acute Tox. 3 * Skin Corr. 1B | H301 H314 | GHS06 GHS05 Dgr | H301 H314
612-081-00-5 | zouten van 4,4'-bi-o-toluïdine; zouten van 3,3'-dimethylbenzidine; zouten van o-tolidine | 210-322-5 265-294-7 277-985-0 | 612-82-8 64969-36-4 74753-18-7 | Carc. 1B Acute Tox. 4 * Aquatic Chronic 2 | H350 H302 H411 | GHS08 GHS07 GHS09 Dgr | H350 H302 H411 | | | A
612-082-00-0 | thioureum; thiocarbamide | 200-543-5 | 62-56-6 | Carc. 2 Repr. 2 Acute Tox. 4 * Aquatic Chronic 2 | H351 H361d *** H302 H411 | GHS08 GHS07 GHS09 Wng | H351 H361d *** H302 H411
612-083-00-6 | 1-methyl-3-nitro-1-nitrosoguanidine | 200-730-1 | 70-25-7 | Carc. 1B Acute Tox. 4 * Eye Irrit. 2 Skin Irrit. 2 Aquatic Chronic 2 | H350 H332 H319 H315 H411 | GHS08 GHS07 GHS09 Dgr | H350 H332 H319 H315 H411 | | Carc. 1B; H350: C ≥ 0,01 %
612-084-00-1 | dapsone; 4,4'-diaminodifenylsulfon | 201-248-4 | 80-08-0 | Acute Tox. 4 * | H302 | GHS07 Wng | H302
612-085-00-7 | 4,4'-methyleendi-o-toluïdine | 212-658-8 | 838-88-0 | Carc. 1B Acute Tox. 4 * Skin Sens. 1 Aquatic Acute 1 Aquatic Chronic 1 | H350 H302 H317 H400 H410 | GHS08 GHS07 GHS09 Dgr | H350 H302 H317 H410
612-086-00-2 | amitraz (ISO); N,N-bis(2,4-xylyliminomethyl)-methylamine | 251-375-4 | 33089-61-1 | Acute Tox. 4 * STOT RE 2 * Skin Sens. 1 Aquatic Acute 1 Aquatic Chronic 1 | H302 H373 ** H317 H400 H410 | GHS08 GHS07 GHS09 Wng | H302 H373 ** H317 H410 | | M = 10
612-087-00-8 | guazatine (ISO) | | 108173-90-6 | Acute Tox. 2 * Acute Tox. 4 * Acute Tox. 4 * STOT SE 3 Skin Irrit. 2 Eye Dam. 1 Aquatic Acute 1 Aquatic Chronic 1 | H330 H312 H302 H335 H315 H318 H400 H410 | GHS06 GHS05 GHS09 Dgr | H330 H312 H302 H335 H315 H318 H410
612-088-00-3 | simazine (ISO); 6-chloor-N,N'-diëthyl-1,3,5-triazine-2,4-diamine | 204-535-2 | 122-34-9 | Carc. 2 Aquatic Acute 1 Aquatic Chronic 1 | H351 H400 H410 | GHS08 GHS09 Wng | H351 H410
612-089-00-9 | 1,5-naftyleendiamine | 218-817-8 | 2243-62-1 | Carc. 2 Aquatic Acute 1 Aquatic Chronic 1 | H351 H400 H410 | GHS08 GHS09 Wng | H351 H410
612-090-00-4 | 2,2'-(nitrosoïmino)bisethanol | 214-237-4 | 1116-54-7 | Carc. 1B | H350 | GHS08 Dgr | H350
612-091-00-X | o-toluïdine; 2-aminotolueen | 202-429-0 | 95-53-4 | Carc. 1B Acute Tox. 3 * Acute Tox. 3 * Eye Irrit. 2 Aquatic Acute 1 | H350 H331 H301 H319 H400 | GHS06 GHS08 GHS09 Dgr | H350 H331 H301 H319 H400
612-092-00-5 | N, N'-(2,2-dimethylpropylideen)hexamethyleendiamine | 401-660-6 | 1000-78-8 | Skin Irrit. 2 Skin Sens. 1 | H315 H317 | GHS07 Wng | H315 H317
612-093-00-0 | 3,5-dichloor-4-(1,1,2,2-tetrafluorethoxy)aniline | 401-790-3 | 104147-32-2 | Acute Tox. 4 * Aquatic Acute 1 Aquatic Chronic 1 | H302 H400 H410 | GHS07 GHS09 Wng | H302 H410
612-094-00-6 | 4-(2-chloor-4-trifluormethyl)fenoxy-2-fluoranilinehydrochloride | 402-190-4 | 113674-95-6 | STOT RE 1 Acute Tox. 4 * STOT RE 2 * Eye Dam. 1 Skin Sens. 1 Aquatic Acute 1 Aquatic Chronic 1 | H372** H302 H373** H318 H317 H400 H410 | GHS05 GHS08 GHS07 GHS09 Dgr | H372** H302 H373** H318 H317 H410
612-095-00-1 | benzyl-2-hydroxydodecyldimethylammoniumbenzoaat | 402-610-6 | 113694-52-3 | Skin Corr. 1B Acute Tox. 4 * Aquatic Acute 1 Aquatic Chronic 1 | H314 H302 H400 H410 | GHS05 GHS07 GHS09 Dgr | H314 H302 H410
612-096-00-7 | 4,4'-carbonimidoylbis[N,N-dimethylaniline] | 207-762-5 | 492-80-8 | Carc. 2 Acute Tox. 4 * Eye Irrit. 2 Aquatic Chronic 2 | H351 H302 H319 H411 | GHS08 GHS07 GHS09 Wng | H351 H302 H319 H411
```

### eu-clp-regulation-1272-2008 p-94ce94e870db7869295a5c0b (context by lk-6f5f8594-9a7a-4e16-a4cf-000000000025)

```text
612-297-00-X | 1-fenylethaan-1-on (1-fenylethylideen)hydrazon | 211-979-0 | 729-43-1 | Skin Sens. 1 | H317 | GHS07 Wng | H317
612-298-00-5 | 1,4-benzeendiamine, N,N'-gemengde fenyl- en tolylderivaten | 273-227-8 | 68953-84-4 | Repr. 1B Skin Sens. 1 | H360FD H317 | GHS08 GHS07 Dgr | H360FD H317
▼M36
612-299-00-0 | fenpropidin (ISO); (R,S)-1-[3-(4-tert-butylfenyl)-2-methylpropyl]piperidine | — | 67306-00-7 | Repr. 2 Acute Tox. 4 Acute Tox. 4 STOT SE 3 STOT SE 3 STOT RE 2 Skin Irrit. 2 Eye Dam. 1 Skin Sens. 1 Aquatic Acute 1 Aquatic Chronic 1 | H361d H332 H302 H335 H336 H373 (zenuwstelsel, ogen, longen) H315 H318 H317 H400 H410 | GHS08 GHS07 GHS05 GHS09 Dgr | H361d H332 H302 H335 H336 H373 (zenuwstelsel, ogen, longen) H315 H318 H317 H410 | | Inademing: ATE = 1,2 mg/l (stofdeeltjes of nevels) oraal: ATE = 1 330 mg/kg lg M = 1 000 M = 10 000
▼M16
613-001-00-1 | ethyleenimine; aziridine | 205-793-9 | 151-56-4 | Flam. Liq. 2 Carc. 1B Muta. 1B Acute Tox. 2 * Acute Tox. 1 Acute Tox. 2 * Skin Corr. 1B Aquatic Chronic 2 | H225 H350 H340 H330 H310 H300 H314 H411 | GHS02 GHS06 GHS08 GHS05 GHS09 Dgr | H225 H350 H340 H330 H310 H300 H314 H411 | | | D
613-002-00-7 | pyridine | 203-809-9 | 110-86-1 | Flam. Liq. 2 Acute Tox. 4 * Acute Tox. 4 * Acute Tox. 4 * | H225 H332 H312 H302 | GHS02 GHS07 Dgr | H225 H332 H312 H302 | | *
613-003-00-2 | 1,2,3,4-tetranitrocarbazool | — | 6202-15-9 | Expl. 1.1 Acute Tox. 4 * Acute Tox. 4 * Acute Tox. 4 * | H201 H332 H312 H302 | GHS01 GHS07 Dgr | H201 H332 H312 H302
613-004-00-8 | crimidine (ISO); 2-chloor-6-methylpyrimidine-4- yldimethylamine | 208-622-6 | 535-89-7 | Acute Tox. 2 * | H300 | GHS06 Dgr | H300
613-007-00-4 | desmetryne (ISO); 6-isopropylamino-2-methylamino-4-methylthio-1,3,5- triazine | 213-800-1 | 1014-69-3 | Acute Tox. 4 * Acute Tox. 4 * Aquatic Acute 1 Aquatic Chronic 1 | H312 H302 H400 H410 | GHS07 GHS09 Wng | H312 H302 H410
613-008-00-X | dazomet (ISO); tetrahydro-3,5-dimethyl-1,3,5- thiadiazine-2-thion | 208-576-7 | 533-74-4 | Acute Tox. 4 * Eye Irrit. 2 Aquatic Acute 1 Aquatic Chronic 1 | H302 H319 H400 H410 | GHS07 GHS09 Wng | H302 H319 H410
613-009-00-5 | 2,4,6-trichloor-1,3,5-triazine; cyanuurchloride | 203-614-9 | 108-77-0 | Acute Tox. 2 * Acute Tox. 4 * Skin Corr. 1B Skin Sens. 1 | H330 H302 H314 H317 | GHS06 GHS05 Dgr | H330 H302 H314 H317 | EUH014 | STOT SE 3; H335: C ≥ 5 %
613-010-00-0 | ametryn (ISO); N-ethyl-N'-isopropyl-6-(methyl-thio)-1,3,5-triazine-2,4-diamine | 212-634-7 | 834-12-8 | Acute Tox. 4 * Aquatic Acute 1 Aquatic Chronic 1 | H302 H400 H410 | GHS07 GHS09 Wng | H302 H410 | | M = 100
613-011-00-6 | amitrool (ISO);1,2,4-triazool-3-ylamine | 200-521-5 | 61-82-5 | Repr. 2 STOT RE 2 * Aquatic Chronic 2 | H361d *** H373 ** H411 | GHS08 GHS09 Wng | H361d *** H373 ** H411
▼M31
613-012-00-1 | bentazon (ISO); 3-isopropyl-2,1,3-benzothiadiazine-4-on-2,2-dioxide | 246-585-8 | 25057-89-0 | Repr. 2 Acute Tox. 4 Eye Irrit. 2 Skin Sens. 1 | H361d H302 H319 H317 | GHS08 GHS07 Wng | H361d H302 H319 H317 | | oraal: ATE = 1 600 mg/kg lg
▼M16
613-013-00-7 | cyanazine (ISO); 2-(4-chloor-6-ethylamino-1,3,5- triazine-2-ylamino)-2-methylpropionitril | 244-544-9 | 21725-46-2 | Acute Tox. 4 * Aquatic Acute 1 Aquatic Chronic 1 | H302 H400 H410 | GHS07 GHS09 Wng | H302 H410
613-014-00-2 | ethoxyquine (ISO); 6-ethoxy-2,2,4-trimethyl-1,2-dihydrochinoline | 202-075-7 | 91-53-2 | Acute Tox. 4* | H302 | GHS07 Wng | H302
613-015-00-8 | fenazafloor (ISO); fenyl-5,6-dichloor-2-trifluormethylbenzimidazool-1-carboxylaat | 238-134-9 | 14255-88-0 | Acute Tox. 4* Acute Tox. 4* Aquatic Acute 1 Aquatic Chronic 1 | H312 H302 H400 H410 | GHS07 GHS09 Wng | H312 H302 H410
```

### eu-clp-regulation-1272-2008 p-263771f7a993e4b22c7c20a6 (cited by lk-6f5f8594-9a7a-4e16-a4cf-000000000025)

```text
613-016-00-3 | fuberidazool (ISO); 2-(2-furyl-)-1H-benzimidazool | 223-404-0 | 3878-19-1 | Carc. 2 Acute Tox. 4 STOT RE 2 Skin Sens. 1 Aquatic Acute 1 Aquatic Chronic 1 | H351 H302 H373 (hart) H317 H400 H410 | GHS07 GHS08 GHS09 Wng | H351 H302 H373 (hart) H317 H410 | | M = 1
613-017-00-9 | bis(8-hydroxychinolinium)sulfaat | 205-137-1 | 134-31-6 | Acute Tox. 4* | H302 | GHS07 Wng | H302
613-018-00-4 | morfamquat (ISO); 1,1'-bis(3,5-dimethylmorfolinocarbonylmethyl)-4,4'-dipyridilium-ion | | 7411-47-4 | Acute Tox. 4* Eye Irrit. 2 STOT SE 3 Skin Irrit. 2 Aquatic Chronic 3 | H302 H319 H335 H315 H412 | GHS07 Wng | H302 H319 H335 H315 H412
613-019-00-X | thioquinox (ISO); 2-thio-1,3-dithiolo(4,5,b)chinoxaline | 202-272-8 | 93-75-4 | Acute Tox. 4 * | H302 | GHS07 Wng | H302
613-020-00-5 | tridemorf (ISO); 2,6-dimethyl-4-tridecylmorfoline | 246-347-3 | 24602-86-6 | Repr. 1B Acute Tox. 4 * Acute Tox. 4 * Skin Irrit. 2 Aquatic Acute 1 Aquatic Chronic 1 | H360D *** H332 H302 H315 H400 H410 | GHS08 GHS07 GHS09 Dgr | H360D *** H332 H302 H315 H410
613-021-00-0 | dithianon (ISO); 5,10-dihydro-5,10-dioxonafto(2,3-b)(1,4)dithiazine-2,3- dicarbonitril | 222-098-6 | 3347-22-6 | Acute Tox. 4 * Aquatic Acute 1 Aquatic Chronic 1 | H302 H400 H410 | GHS07 GHS09 Wng | H302 H410
613-022-00-6 | pyrethrinen met inbegrip van cinerinen, tenzij elders in deze bijlage vermeld | — | — | Acute Tox. 4 * Acute Tox. 4 * Acute Tox. 4 * Aquatic Acute 1 Aquatic Chronic 1 | H332 H312 H302 H400 H410 | GHS07 GHS09 Wng | H332 H312 H302 H410 | | | A
613-023-00-1 | 2-methyl-4-oxo-3-(penta-2,4-diënyl)cyclopent-2-enyl[1R-[1α[S*(Z)],3β]]-chrysanthemaat; pyrethrine I | 204-455-8 | 121-21-1 | Acute Tox. 4 * Acute Tox. 4 * Acute Tox. 4 * Aquatic Acute 1 Aquatic Chronic 1 | H332 H312 H302 H400 H410 | GHS07 GHS09 Wng | H332 H312 H302 H410
613-024-00-7 | 2-methyl-4-oxo-3-(penta-2,4-diënyl)cyclopent-2-enyl[1R-[1α[S*(Z)](3β)]]-3-(3-methoxy-2-methyl-3-oxoprop-1-enyl)-2,2-dimethylcyclopropaancarboxylaat; pyrethrine II | 204-462-6 | 121-29-9 | Acute Tox. 4 * Acute Tox. 4 * Acute Tox. 4 * Aquatic Acute 1 Aquatic Chronic 1 | H332 H312 H302 H400 H410 | GHS07 GHS09 Wng | H332 H312 H302 H410
613-025-00-2 | cinerine I; 3-(but-2-enyl)-2-methyl-4-oxocyclopent-2-enyl-2,2-dimethyl-3-(2-methylprop-1-enyl)cyclopropaancarboxylaat | 246-948-0 | 25402-06-6 | Acute Tox. 4 * Aquatic Acute 1 Aquatic Chronic 1 | H302 H400 H410 | GHS07 GHS09 Wng | H302 H410
613-026-00-8 | cinerine II; 3-(but-2-enyl)-2-methyl-4-oxocyclopent-2-enyl-2,2-dimethyl-3-(3-methoxy-2-methyl-3-oxoprop-1-enyl)cyclopropaancarboxylaat | 204-454-2 | 121-20-0 | Acute Tox. 4 * Aquatic Acute 1 Aquatic Chronic 1 | H302 H400 H410 | GHS07 GHS09 Wng | H302 H410
613-027-00-3 | piperidine | 203-813-0 | 110-89-4 | Flam. Liq. 2 Acute Tox. 3 * Acute Tox. 3 * Skin Corr. 1B | H225 H331 H311 H314 | GHS02 GHS06 GHS05 Dgr | H225 H331 H311 H314 | | *
613-028-00-9 | morfoline | 203-815-1 | 110-91-8 | Flam. Liq. 3 Acute Tox. 4 * Acute Tox. 4 * Acute Tox. 4 * Skin Corr. 1B | H226 H332 H312 H302 H314 | GHS02 GHS05 GHS07 Dg | H226 H332 H312 H302 H314
613-029-00-4 | dichloor-1,3,5-triazinetrion; dichloorisocyanuurzuur | 220-487-5 | 2782-57-2 | Ox. Sol. 2 Acute Tox. 4 * Eye Irrit. 2 STOT SE 3 Aquatic Acute 1 Aquatic Chronic 1 | H272 H302 H319 H335 H400 H410 | GHS03 GHS07 GHS09 Dgr | H272 H302 H319 H335 H410 | EUH031 | | T
613-030-00-X | trocloseenkalium; [1] trocloseennatrium [2] | 218-828-8 [1] 220-767-7 [2] | 2244-21-5 [1] 2893-78-9 [2] | Ox. Sol. 2 Acute Tox. 4 * Eye Irrit. 2 STOT SE 3 Aquatic Acute 1 Aquatic Chronic 1 | H272 H302 H319 H335 H400 H410 | GHS03 GHS07 GHS09 Dgr | H272 H302 H319 H335 H410 | EUH031 | * STOT SE 3; H335: C ≥ 10 % EUH031: C ≥10 % | G
613-030-01-7 | trocloseennatrium, dihydraat | 220-767-7 | 51580-86-0 | Acute Tox. 4 * Eye Irrit. 2 STOT SE 3 Aquatic Acute 1 Aquatic Chronic 1 | H302 H319 H335 H400 H410 | GHS07 GHS09 Wng | H302 H319 H335 H410 | EUH031
613-031-00-5 | symcloseen; trichloorisocyanuurzuur; trichloor-1,3,5-triazinetrion | 201-782-8 | 87-90-1 | Ox. Sol. 2 Acute Tox. 4 * Eye Irrit. 2 STOT SE 3 Aquatic Acute 1 Aquatic Chronic 1 | H272 H302 H319 H335 H400 H410 | GHS03 GHS07 GHS09 Dgr | H272 H302 H319 H335 H410 | EUH031
613-032-00-0 | methyl-2,3,5,6-tetrachloor-4-pyridylsulfon; 2,3,5,6-tetrachloor-4-(methylsulfonyl)pyridine | 236-035-5 | 13108-52-6 | Acute Tox. 4 * Acute Tox. 4 * Eye Irrit. 2 Skin Sens. 1 | H312 H302 H319 H317 | GHS07 Wng | H312 H302 H319 H317
613-033-00-6 | 2-methylaziridine; propyleenimine | 200-878-7 | 75-55-8 | Flam. Liq. 2 Carc. 1B Acute Tox. 2 * Acute Tox. 1 Acute Tox. 2 * Eye Dam. 1 Aquatic Chronic 2 | H225 H350 H330 H310 H300 H318 H411 | GHS02 GHS06 GHS08 GHS05 GHS09 Dgr | H225 H350 H330 H310 H300 H318 H411 | | Carc. 1B; H350: C ≥ 0,01 %
613-034-00-1 | 1,2-dimethylimidazool | 217-101-2 | 1739-84-0 | Acute Tox. 4 * Skin Irrit. 2 Eye Dam. 1 | H302 H315 H318 | GHS05 GHS07 Dgr | H302 H315 H318
```

### eu-clp-regulation-1272-2008 p-771e4eb23667a61a8fc17685 (context by lk-6f5f8594-9a7a-4e16-a4cf-000000000025)

```text
613-035-00-7 | 1-methylimidazool | 210-484-7 | 616-47-7 | Acute Tox. 4 * Acute Tox. 4 * Skin Corr. 1B | H312 H302 H314 | GHS05 GHS07 Dgr | H312 H302 H314
613-036-00-2 | 2-methylpyridine; 2-picoline | 203-643-7 | 109-06-8 | Flam. Liq. 3 Acute Tox. 4 * Acute Tox. 4 * Acute Tox. 4 * Eye Irrit. 2 STOT SE 3 | H226 H332 H312 H302 H319 H335 | GHS02 GHS07 Wng | H226 H332 H312 H302 H319 H335
613-037-00-8 | 4-methylpyridine; 4-picoline | 203-626-4 | 108-89-4 | Flam. Liq. 3 Acute Tox. 3 * Acute Tox. 4 * Acute Tox. 4 * Eye Irrit. 2 STOT SE 3 Skin Irrit. 2 | H226 H311 H332 H302 H319 H335 H315 | GHS02 GHS06 Dgr | H226 H311 H332 H302 H319 H335 H315
613-038-00-3 | 6-fenyl-1,3,5-triazine-2,4-diyldiamine; 6-fenyl-1,3,5-triazine-2,4-diamine; benzoguanamine | 202-095-6 | 91-76-9 | Acute Tox. 4 * Aquatic Chronic 3 | H302 H412 | GHS07 Wng | H302 H412
613-039-00-9 | ethyleenthioureum; imidazolidine-2-thion; 2-imidazoline-2-thiol | 202-506-9 | 96-45-7 | Repr. 1B Acute Tox. 4 * | H360D *** H302 | GHS08 GHS07 Dgr | H360D *** H302
613-040-00-4 | azaconazool (ISO); 1-{[2-(2,4-dichloorfenyl)-1,3-dioxolaan-2-yl]methyl}-1H-1,2.4-triazool | 262-102-3 | 60207-31-0 | Acute Tox. 4 * | H302 | GHS07 Wng | H302
613-041-00-X | morfoline-4-carbonylchloride | 239-213-0 | 15159-40-7 | Carc. 2 Eye Irrit. 2 Skin Irrit. 2 | H351 H319 H315 | GHS08 Wng | H351 H319 H315 | EUH014
▼M11
613-042-00-5 | imazalil (ISO); 1-[2-(allyloxy)-2-(2,4-dichloorfenyl)ethyl]-1H-imidazool | 252-615-0 | 35554-44-0 | Carc. 2 Acute tox. 3 Acute tox. 4 Ooglets. 1 Aquatisch chronisch 1 | H351 H301 H332 H318 H410 | GHS08 GHS06 GHS05 GHS09 Dgr | H351 H301 H332 H318 H410 | | M = 10
▼M16
613-043-00-0 | imazalil-sulfaat (ISO), poeder; 1-[2-(allyloxy)ethyl-2-(2,4- dichloorfenyl)]-1H-imidazolium-hydrogeen-sulfaat; [1](±)-1-[2-(allyloxy)ethyl-2-(2,4-dichloorfenyl)]-1H-imidazolium-hydrogeen-sulfaat [2] | 261-351-5 [1] 281-291-3 [2] | 58594-72-2 [1] 83918-57-4 [2] | Acute Tox. 4 * Skin Sens. 1 Aquatic Acute 1 Aquatic Chronic 1 | H302 H317 H400 H410 | GHS07 GHS09 Wng | H302 H317 H410
613-043-01-8 | imazalil-sulfaat (ISO), waterige oplossing; 1-[2-(allyloxy)ethyl-2-(2,4- dichloorfenyl)]-1H-imidazolium-hydrogeen-sulfaat; [1](±)-1-[2-(allyloxy)ethyl-2-(2,4-dichloorfenyl)]-1H-imidazolium-hydrogeen-sulfaat [2] | 261-351-5 [1] 281-291-3 [2] | 58594-72-2 [1] 83918-57-4 [2] | Acute Tox. 4 * Skin Corr. 1B Skin Sens. 1 Aquatic Acute 1 Aquatic Chronic 1 | H302 H314 H317 H400 H410 | GHS05 GHS07 GHS09 Wng | H302 H314 H317 H410 | | Skin Corr. 1B; H314: C ≥ 50 % Skin Irrit. 2; H315: 30 % ≤ C < 50 % Eye Dam. 1; H318: 15 % ≤ C < 50 % Eye Irrit. 2; H319: 5 % ≤ C < 15 %
613-044-00-6 | captan (ISO); 1,2,3,6-tetrahydro-N-(trichloormethylthio)ftaalimide | 205-087-0 | 133-06-2 | Carc. 2 Acute Tox. 3 * Eye Dam. 1 Skin Sens. 1 Aquatic Acute 1 | H351 H331 H318 H317 H400 | GHS06 GHS05 GHS08 GHS09 Dgr | H351 H331 H318 H317 H400 | | M=10
613-045-00-1 | folpet (ISO); N-(trichloormethylthio)ftaalimide | 205-088-6 | 133-07-3 | Carc. 2 Acute Tox. 4 * Eye Irrit. 2 Skin Sens. 1 Aquatic Acute 1 | H351 H332 H319 H317 H400 | GHS08 GHS07 GHS09 Wng | H351 H332 H319 H317 H400 | | M=10
613-046-00-7 | captafol (ISO); 1,2,3,6-tetrahydro-N-(1,1,2,2-tetrachloorethylthio)ftaalimide | 219-363-3 | 2425-06-1 | Carc. 1B Skin Sens. 1 Aquatic Acute 1 Aquatic Chronic 1 | H350 H317 H400 H410 | GHS08 GHS09 Dgr | H350 H317 H410
613-047-00-2 | 1-dimethylcarbamoyl-5-methylpyrazool-3-yldimethylcarbamaat; dimetilan (ISO) | 211-420-0 | 644-64-4 | Acute Tox. 3 * Acute Tox. 4 * Aquatic Acute 1 Aquatic Chronic 1 | H301 H312 H400 H410 | GHS06 GHS09 Dgr | H301 H312 H410
▼M29
613-048-00-8 | carbendazim (ISO); methylbenzimidazool-2-ylcarbamaat | 234-232-0 | 10605-21-7 | Muta. 1B Repr. 1B Skin Sens. 1 Aquatic Acute 1 Aquatic Chronic 1 | H340 H360FD H317 H400 H410 | GHS07 GHS08 GHS09 Dgr | H340 H360FD H317 H410 | | M = 10 M = 10
▼M16
613-049-00-3 | benomyl (ISO); methyl-1-(butylcarbamoyl)benzimidazool-2-ylcarbamaat | 241-775-7 | 17804-35-2 | Muta. 1B Repr. 1B STOT SE 3 Skin Irrit. 2 Skin Sens. 1 Aquatic Acute 1 Aquatic Chronic 1 | H340 H360FD H335 H315 H317 H400 H410 | GHS08 GHS07 GHS09 Dgr | H340 H360FD H335 H315 H317 H410 | | M = 10
```

### eu-clp-regulation-1272-2008 p-8e363a90214e5a007f754d3f (context by lk-6f5f8594-9a7a-4e16-a4cf-000000000026)

```text
613-087-00-0 | tetrahydrothiofeen | 203-728-9 | 110-01-0 | Flam. Liq. 2 Acute Tox. 4 * Acute Tox. 4 * Acute Tox. 4 * Eye Irrit. 2 Skin Irrit. 2 Aquatic Chronic 3 | H225 H332 H312 H302 H319 H315 H412 | GHS02 GHS07 Dgr | H225 H332 H312 H302 H319 H315 H412
▼M35
613-088-00-6 | 1,2-benzisothiazool-3(2H)-on; 1,2-benzisothiazoline-3-on | 220-120-9 | 2634-33-5 | Acute Tox. 2 Acute Tox. 4 Skin Irrit. 2 Eye Dam. 1 Skin Sens. 1A Aquatic Acute 1 Aquatic Chronic 1 | H330 H302 H315 H318 H317 H400 H410 | GHS06 GHS05 GHS09 Dgr | H330 H302 H315 H318 H317 H410 | | inademing: ATE = 0,21 mg/l (stofdeeltjes of nevels) oraal: ATE = 450 mg/kg lg Skin Sens. 1A; H317: C ≥ 0,036 % M = 1 M = 1
▼M16
613-089-00-1 | diquatdibromide; [1] diquatdichloride; [2]6,7-dihydrodipyrido[1,2-α:2',1'-c]pyrazinediyliumdihydroxide [3] | 201-579-4 [1] 223-714-6 [2] 301-467-6 [3] | 85-00-7 [1] 4032-26-2 [2] 94021-76-8 [3] | Acute Tox. 2 * STOT RE 1 Acute Tox. 4 * Eye Irrit. 2 STOT SE 3 Skin Irrit. 2 Skin Sens. 1 Aquatic Acute 1 Aquatic Chronic 1 | H330 H372 ** H302 H319 H335 H315 H317 H400 H410 | GHS06 GHS08 GHS09 Dgr | H330 H372 ** H302 H319 H335 H315 H317 H410
613-090-00-7 | paraquatdichloride; 1,1-dimethyl-4,4'-bipyridiniumdichloride; [1] paraquat-dimethylsulfaat; 1,1-dimethyl-4,4'-bipyridiniumdimethylsulfaat [2] | 217-615-7 [1] 218-196-3 [2] | 1910-42-5 [1] 2074-50-2 [2] | Acute Tox. 2 * Acute Tox. 3 * Acute Tox. 3 * STOT RE 1 Eye Irrit. 2 STOT SE 3 Skin Irrit. 2 Aquatic Acute 1 Aquatic Chronic 1 | H330 H311 H301 H372 ** H319 H335 H315 H400 H410 | GHS06 GHS08 GHS09 Dgr | H330 H311 H301 H372 ** H319 H335 H315 H410
613-091-00-2 | morfamquat-dichloride; [1] morfamquat-sulfaat [2] | 225-062-8 [1] [2] | 4636-83-3 [1] 29873-36-7 [2] | Acute Tox. 4 * Eye Irrit. 2 STOT SE 3 Skin Irrit. 2 Aquatic Chronic 3 | H302 H319 H335 H315 H412 | GHS07 Wng | H302 H319 H335 H315 H412
613-092-00-8 | 1,10-fenantroline | 200-629-2 | 66-71-7 | Acute Tox. 3 * Aquatic Acute 1 Aquatic Chronic 1 | H301 H400 H410 | GHS06 GHS09 Dgr | H301 H410
613-093-00-3 | hexanatrium-6,13-dichloor-3,10-bis((4-(2,5-disulfonatoanilino)-6-fluor-1,3,5-triazine-2-ylamino)prop-3-ylamino)-5,12-dioxa-7,14-diazapentaceen-4,11-disulfonaat | 400-050-7 | 85153-92-0 | Resp. Sens. 1 Skin Sens. 1 | H334 H317 | GHS08 Dgr | H334 H317
613-094-00-9 | 4-methoxy-N,6-dimethyl-1,3,5- triazine-2-ylamine | 401-360-5 | 5248-39-5 | Acute Tox. 4 * STOT RE 2 * | H302 H373 ** | GHS08 GHS07 Wng | H302 H373 **
613-095-00-4 | natrium-3-(2H-benzotriazool-2-yl)-5-sec-butyl-4-hydroxybenzeensulfonaat | 403-080-9 | 92484-48-5 | Eye Dam. 1 | H318 | GHS05 Dgr | H318
613-096-00-X | 2-amino-6-ethoxy-4-methylamino-1,3,5-triazine | 403-580-7 | 62096-63-3 | Acute Tox. 4 * | H302 | GHS07 Wng | H302
613-097-00-5 | 7-amino-3-((5-carboxymethyl-4-methyl-1,3-thiazool-2-ylthio)methyl)-8-oxo-5-thia-1-azabicyclo(4.2.0)oct-2-een-2-carbonzuur | 403-690-5 | 111298-82-9 | Resp. Sens. 1 Skin Sens. 1 Aquatic Chronic 3 | H334 H317 H412 | GHS08 Dgr | H334 H317 H412
613-098-00-0 | N-(n-octyl)-2-pyrrolidon | 403-700-8 | 2687-94-7 | Skin Corr. 1B Aquatic Chronic 2 | H314 H411 | GHS05 GHS09 Dgr | H314 H411
613-099-00-6 | 1-dodecyl-2-pyrrolidon | 403-730-1 | 2687-96-9 | Skin Corr. 1B Skin Sens. 1 Aquatic Acute 1 Aquatic Chronic 1 | H314 H317 H400 H410 | GHS05 GHS07 GHS09 Dgr | H314 H317 H410
613-100-00-X | 2,9-bis(3-(diëthylamino)propylsulfamoyl)chino(2,3-b)acridine-7,14-dion | 404-230-6 | — | Skin Sens. 1 Aquatic Chronic 4 | H317 H413 | GHS07 Wng | H317 H413
613-101-00-5 | N—tert-pentyl-2-benzothiazoolsulfeenamide | 404-380-2 | 110799-28-5 | Skin Sens. 1 Aquatic Chronic 3 | H317 H412 | GHS07 Wng | H317 H412
▼M29
613-102-00-0 | dimethomorf (ISO); (E,Z)-4-(3-(4-chloorfenyl)-3-(3,4-dimethoxyfenyl)acryloyl)morfoline | 404-200-2 | 110488-70-5 | Repr. 1B Aquatic Chronic 2 | H360F H411 | GHS08 GHS09 Dgr | H360F H411
▼M16
```

### eu-clp-regulation-1272-2008 p-7d2db2176635d600a3448be7 (cited by lk-6f5f8594-9a7a-4e16-a4cf-000000000026)

```text
613-103-00-6 | natrium-5-n-benzotriazool | 404-450-2 | 118685-34-0 | Acute Tox. 4 * Skin Corr. 1B Skin Sens. 1 Aquatic Chronic 2 | H302 H314 H317 H411 | GHS05 GHS07 GHS09 Dgr | H302 H314 H317 H411
613-104-00-1 | 5-tert-butyl-3-isoxazolylaminehydrochloride | 404-840-2 | — | Acute Tox. 4 * STOT RE 2 * Eye Dam. 1 Aquatic Chronic 3 | H302 H373 ** H318 H412 | GHS08 GHS05 GHS07 Dgr | H302 H373 ** H318 H412
613-105-00-7 | hexakis(tetramethylammonium)-4,4'-vinyleenbis((3-sulfonato-4,1-fenyleen)imino(6-morfolino-1,3,5-triazine-4,2-diyl)imino)bis(5-hydroxy-6-fenylazonaftaleen-2,7-disulfonaat) | 405-160-9 | 124537-30-0 | Acute Tox. 3 * Skin Sens. 1 Aquatic Chronic 3 | H301 H317 H412 | GHS06 Dgr | H301 H317 H412
613-106-00-2 | tetrakalium-2-(4-(5-(1-(2,5-disulfonatofenyl)-3-ethoxycarbonyl-5-hydroxypyrazool-4-yl)penta-2,4-diënylideen)-3-ethoxycarbonyl-5-oxo-2-pyrazoline-1-yl)benzeen-1,4-disulfonaat | 405-240-3 | — | Skin Sens. 1 | H317 | GHS07 Wng | H317
613-107-00-8 | hexanatrium-2,2'-vinyleenbis((3-sulfonato-4,1-fenyleen)imino(6-(N-cyaanethyl-N-(2-hydroxypropyl)amino)-1,3,5-triazine-4,2-diyl)imino)dibenzeen-1,4-disulfonaat | 405-280-1 | 76508-02-6 | Eye Irrit. 2 | H319 | GHS07 Wng | H319
613-108-00-3 | benzothiazool-2-thiol | 205-736-8 | 149-30-4 | Skin Sens. 1 Aquatic Acute 1 Aquatic Chronic 1 | H317 H400 H410 | GHS07 GHS09 Wng | H317 H410
613-109-00-9 | bis(piperidinothiocarbonyl)disulfide | 202-328-1 | 94-37-1 | Eye Irrit. 2 STOT SE 3 Skin Irrit. 2 Skin Sens. 1 | H319 H335 H315 H317 | GHS07 Wng | H319 H335 H315 H317
613-110-00-4 | dimepiperaat (ISO); S-(1-methyl-1-fenylethyl) piperidine-1-carbothioaat | 262-784-2 | 61432-55-1 | Acute Tox. 4 * Aquatic Chronic 2 | H302 H411 | GHS07 GHS09 Wng | H302 H411
▼M29
613-111-00-X | 1,2,4-triazool | 206-022-9 | 288-88-0 | Repr. 1B Acute Tox. 4 Eye Irrit. 2 | H360FD H302 H319 | GHS08 GHS07 Dgr | H360FD H302 H319 | | oraal: ATE = 1 320 mg/kg lichaamsgewicht
▼M23
613-112-00-5 | octhilinone (ISO); 2-octyl-2H-isothiazool-3-on; [OIT] | 247-761-7 | 26530-20-1 | Acute Tox. 2 Acute Tox. 3 Acute Tox. 3 Skin Corr. 1 Eye Dam. 1 Skin Sens. 1A Aquatic Acute 1 Aquatic Chronic 1 | H330 H311 H301 H314 H318 H317 H400 H410 | GHS06 GHS05 GHS09 Dgr | H330 H311 H301 H314 H317 H410 | EUH071 | inademing: ATE = 0,27 mg/l (stofdeeltjes of nevels) dermaal: ATE = 311 mg/kg lichaamsgewicht oraal: ATE = 125 mg/kg lichaamsgewicht Skin Sens. 1A; H317: C ≥ 0,0015 % M = 100 M = 100
▼M16
613-113-00-0 | 2-(morfolinothio)benzothiazool | 203-052-4 | 102-77-2 | Eye Irrit. 2 Skin Irrit. 2 Skin Sens. 1 Aquatic Chronic 2 | H319 H315 H317 H411 | GHS07 GHS09 Wng | H319 H315 H317 H411
613-114-00-6 | 2,2',2''-(hexahydro-1,3,5-triazine-1,3,5-triyl)triëthanol; 1,3,5-tris(2-hydroxyethyl)hexahydro-1,3,5-triazine | 225-208-0 | 4719-04-4 | Acute Tox. 4 * Skin Sens. 1 | H302 H317 | GHS07 Wng | H302 H317 | | Skin Sens. 1; H317: C ≥ 0,1 %
▼M23
613-115-00-1 | hymexazol (ISO); 3-hydroxy-5-methylisoxazool | 233-000-6 | 10004-44-1 | Repr. 2 Acute Tox. 4 Eye Dam. 1 Skin Sens. 1 Aquatic Chronic 2 | H361d H302 H318 H317 H411 | GHS08 GHS07 GHS05 GHS09 Dgr | H361d H302 H318 H317 H411 | | oraal: ATE = 1600 mg/kg lichaamsgewicht
▼M16
613-116-00-7 | tolylfluanide (ISO); dichloor-N-[(dimethylamino)sulfonyl]fluor-N-(p-tolyl)methaansulfenamide; [met ≥ 0,1 % (m/m) deeltjes met een aerodynamische diameter van minder dan 50 μm] | 211-986-9 | 731-27-1 | Acute Tox. 2 * STOT RE 1 Eye Irrit. 2 STOT SE 3 Skin Irrit. 2 Skin Sens. 1 Aquatic Acute 1 | H330 H372** H319 H335 H315 H317 H400 | GHS06 GHS08 GHS09 Dgr | H330 H372** H319 H335 H315 H317 H400 | | M=10
613-116-01-4 | tolylfluanide (ISO); dichloor-N-[(dimethylamino)sulfonyl]fluor-N-(p-tolyl)methaansulfenamide; [met < 0,1 % (m/m) deeltjes met een aerodynamische diameter van minder dan 50 μm] | 211-986-9 | 731-27-1 | Eye Irrit. 2 STOT SE 3 Skin Irrit. 2 Skin Sens. 1 Aquatic Acute 1 | H319 H335 H315 H317 H400 | GHS07 GHS09 Wng | H319 H335 H315 H317 H400 | | M=10
```

### eu-clp-regulation-1272-2008 p-7bd48470f00cf28d706b12fe (context by lk-6f5f8594-9a7a-4e16-a4cf-000000000026)

```text
613-117-00-2 | diniconazool (ISO); (E)-β-[(2,4-dichloorfenyl)methyleen]-α-(1,1-dimethylethyl)-1H—1,2,4-triazool-1-ethanol; (E)-(RS)-1-(2,4-dichloorfenyl)-4,4-dimethyl-2-(1H—1,2,4- triazool-1-yl)pent-1-een-3-ol | — | 76714-88-0 | Acute Tox. 4 * Aquatic Acute 1 Aquatic Chronic 1 | H302 H400 H410 | GHS07 GHS09 Wng | H302 H410
613-118-00-8 | flubenzimine (ISO); N-[3-fenyl-4,5-bis[(trifluormethyl)imino]thiazolidine-2-ylideen]aniline | 253-703-1 | 37893-02-0 | Eye Irrit. 2 Aquatic Acute 1 Aquatic Chronic 1 | H319 H400 H410 | GHS07 GHS09 Wng | H319 H410
613-119-00-3 | (benzothiazool-2-ylthio)methylthiocyanaat; TCMTB | 244-445-0 | 21564-17-0 | Acute Tox. 2 * Acute Tox. 4 * Eye Irrit. 2 Skin Irrit. 2 Skin Sens. 1 Aquatic Acute 1 Aquatic Chronic 1 | H330 H302 H319 H315 H317 H400 H410 | GHS06 GHS09 Dgr | H330 H302 H319 H315 H317 H410
613-120-00-9 | bioresmethrin (ISO); (5-benzyl-3-furyl)methyl/(1R)-2,2-dimethyl-3-(2-methylprop-1- een-1-yl)cyclopropaancarboxylaat | 249-014-0 | 28434-01-7 | Aquatic Acute 1 Aquatic Chronic 1 | H400 H410 | GHS09 Wng | H410 | | M = 1000
▼M13
613-121-00-4 | chloorsulfuron (ISO); 2-chloor-N-[[(4-methoxy-6-methyl-1,3,5-triazine-2- yl)amino]carbonyl]benzeensulfonamide | 265-268-5 | 64902-72-3 | Aquatic Acute 1 Aquatic Chronic 1 | H400 H410 | GHS09 Wng | H410 | | M = 1 000 M = 100
▼M16
613-122-00-X | diclobutrazool (ISO); (R*, R*)-(±)-β-[(2,4-dichloorfenyl)methyl]-α-(1,1-dimethylethyl)-1H-1,2,4-triazool-1-ethanol; (2RS, 3RS)-1-(2,4-dichloorfenyl)-4,4-dimethyl-2-(1H—1,2,4-triazool-1yl)pentaan-3-ol | — | 75736-33-3 | Eye Irrit. 2 Aquatic Chronic 2 | H319 H411 | GHS07 GHS09 Wng | H319 H411
613-123-00-5 | 5,6-dihydro-3H-imidazo[2,1-c]-1,2,4-dithiazool-3-thion; etem | 251-684-4 | 33813-20-6 | Acute Tox. 4 * Aquatic Acute 1 Aquatic Chronic 1 | H302 H400 H410 | GHS07 GHS09 Wng | H302 H410
613-124-00-0 | fenpropimorf (ISO); cis-4-[3-(p-tert-butylfenyl)-2-methylpropyl]-2,6-dimethylmorfoline | 266-719-9 | 67564-91-4 | Repr. 2 Acute Tox. 4 * Skin Irrit. 2 Aquatic Chronic 2 | H361d *** H302 H315 H411 | GHS08 GHS07 GHS09 Wng | H361d *** H302 H315 H411
▼M23
613-125-00-6 | hexythiazox (ISO); trans-5-(4-chloorfenyl)-N-cyclohexyl-4-methyl-2-oxo-3-thiazolidine-carboxamide | — | 78587-05-0 | Aquatic Acute 1 Aquatic Chronic 1 | H400 H410 | GHS09 Wng | H410 | | M = 1 M = 1
▼M16
613-126-00-1 | imazapyr (ISO); 2-[4,5-dihydro-4-methyl-4-(1-methylethyl)-5-oxo-1H-imidazool-2-yl]-3-pyridinecarboxylaat | — | 81334-34-1 | Eye Irrit. 2 Aquatic Chronic 3 | H319 H412 | GHS07 Wng | H319 H412
▼M35
613-127-00-7 | mepiquatchloride (ISO); 1,1-dimethylpiperidiniumchloride | 246-147-6 | 24307-26-4 | Acute Tox. 4 Acute Tox. 3 Aquatic Chronic 3 | H332 H301 H412 | GHS06 Dgr | H332 H301 H412 | | inademing: ATE = 2,8 mg/l (stofdeeltjes of nevels) oraal: ATE = 270 mg/kg lg
▼M16
613-128-00-2 | prochloraz (ISO); N-propyl-N-[2-(2,4,6-trichloorfenoxy)ethyl]-1H-imidazoole-1-carboxamide | 266-994-5 | 67747-09-5 | Acute Tox. 4 * Aquatic Acute 1 Aquatic Chronic 1 | H302 H400 H410 | GHS07 GHS09 Wng | H302 H410
613-129-00-8 | metamitron (ISO); 4-amino-3-methyl-6-fenyl-1,2,4-triazine-5-on | 255-349-3 | 41394-05-2 | Acute Tox. 4 * Aquatic Acute 1 | H302 H400 | GHS07 GHS09 Wng | H302 H400
613-131-00-9 | pyroquilon (ISO); 1,2,5,6-tetrahydropyrrolo[3,2,1-ij]chinoline-4-on | — | 57369-32-1 | Acute Tox. 4 * Aquatic Chronic 3 | H302 H412 | GHS07 Wng | H302 H412
```

### eu-clp-regulation-1272-2008 p-e8be4534fe6ce0b48be67c07 (context by lk-6f5f8594-9a7a-4e16-a4cf-000000000028)

```text
614-010-00-3 | atropine | 200-104-8 | 51-55-8 | Acute Tox. 2 * Acute Tox. 2 * | H330 H300 | GHS06 Dgr | H330 H300
614-011-00-9 | atropinezouten | — | — | Acute Tox. 2 * Acute Tox. 2 * | H330 H300 | GHS06 Dgr | H330 H300 | | | A
614-012-00-4 | hyoscyamine | 202-933-0 | 101-31-5 | Acute Tox. 2 * Acute Tox. 2 * | H330 H300 | GHS06 Dgr | H330 H300
614-013-00-X | hyoscyaminezouten | — | — | Acute Tox. 2 * Acute Tox. 2 * | H330 H300 | GHS06 Dgr | H330 H300 | | | A
614-014-00-5 | scopolamine | 200-090-3 | 51-34-3 | Acute Tox. 2 * Acute Tox. 1 Acute Tox. 2 * | H330 H310 H300 | GHS06 Dgr | H330 H310 H300
614-015-00-0 | scopolaminezouten | — | — | Acute Tox. 2 * Acute Tox. 1 Acute Tox. 2 * | H330 H310 H300 | GHS06 Dgr | H330 H310 H300 | | | A
614-016-00-6 | pilocarpine | 202-128-4 | 92-13-7 | Acute Tox. 2 * Acute Tox. 2 * | H330 H300 | GHS06 Dgr | H330 H300
614-017-00-1 | pilocarpinezouten | — | — | Acute Tox. 2 * Acute Tox. 2 * | H330 H300 | GHS06 Dgr | H330 H300 | | | A
614-018-00-7 | papaverine | 200-397-2 | 58-74-2 | Acute Tox. 4 * | H302 | GHS07 Wng | H302
614-019-00-2 | zouten van papaverine | — | — | Acute Tox. 4 * | H302 | GHS07 Wng | H302 | | | A
614-020-00-8 | physostigmine | 200-332-8 | 57-47-6 | Acute Tox. 2 * Acute Tox. 2 * | H330 H300 | GHS06 Dgr | H330 H300
614-021-00-3 | physostigminezouten | — | — | Acute Tox. 2 * Acute Tox. 2 * | H330 H300 | GHS06 Dgr | H330 H300 | | | A
614-022-00-9 | digitaline | 200-760-5 | 71-63-6 | Acute Tox. 3 * Acute Tox. 3 * STOT RE 2 * | H331 H301 H373 ** | GHS06 GHS08 Dgr | H331 H301 H373 **
614-023-00-4 | efedrine | 206-080-5 | 299-42-3 | Acute Tox. 4 * | H302 | GHS07 Wng | H302
614-024-00-X | zouten van efedrine | — | — | Acute Tox. 4 * | H302 | GHS07 Wng | H302 | | | A
614-025-00-5 | ouabaïne | 211-139-3 | 630-60-4 | Acute Tox. 3 * Acute Tox. 3 * STOT RE 2 * | H331 H301 H373 ** | GHS06 GHS08 Dgr | H331 H301 H373 **
614-026-00-0 | k-strofantine | 234-239-9 | 11005-63-3 | Acute Tox. 3 * Acute Tox. 3 * STOT RE 2 * | H331 H301 H373 ** | GHS06 GHS08 Dgr | H331 H301 H373 **
614-027-00-6 | 6β-acetoxy-3β-(β-D-glucopyranosyloxy)-8,14-dihydroxybufa-4,20,22-triënolide; rode squille (zeeajuin); scilliroside | 208-077-4 | 507-60-8 | Acute Tox. 2 * | H300 | GHS06 Dgr | H300
614-028-00-1 | reactiemassa van: 2-ethylhexyl-mono-D-glucopyranoside; 2-ethylhexyl-di-D-glucopyranoside | 414-420-0 | — | Eye Dam. 1 | H318 | GHS05 Dgr | H318
614-029-00-7 | constitutionele isomeren van penta-O-allyl-β-D-fructofuranosyl-α-D-glucopyranoside; constitutionele isomeren van hexa-O-allyl-β-D-fructofuranosyl-α-D-glucopyranoside; constitutionele isomeren van hepta-O-allyl-β-D-fructofuranosyl-α-D-glucopyranoside | 419-640-0 | 68784-14-5 | Acute Tox. 4 * | H302 | GHS07 Wng | H302
```

### eu-clp-regulation-1272-2008 p-989f0445580c5d2358f7be1b (cited by lk-6f5f8594-9a7a-4e16-a4cf-000000000028, lk-6f5f8594-9a7a-4e16-a4cf-000000000030)

```text
▼M29
614-030-00-2 | emamectinebenzoaat (ISO); (4”R)-4”-deoxy-4”-(methylamino)avermectine B1 benzoaat | — | 155569-91-8 | Acute Tox. 3 Acute Tox. 3 Acute Tox. 3 STOT SE 1 STOT RE 1 Eye Dam. 1 Aquatic Acute 1 Aquatic Chronic 1 | H331 H311 H301 H370 (zenuwstelsel) H372 (zenuwstelsel) H318 H400 H410 | GHS06 GHS05 GHS08 GHS09 Dgr | H331 H311 H301 H370 (zenuwstelsel) H372 (zenuwstelsel) H318 H410 | | inademing: ATE = 0,663 mg/l (stofdeeltjes of nevels) dermaal: ATE = 300 mg/kg lichaamsgewicht oraal: ATE =60 mg/kg lichaamsgewicht STOT RE 1; H372: C ≥ 5 %; STOT RE 2; H373: 0,5 % ≤ C < 5 % M = 10 000 M = 10 000
▼M16
615-001-00-7 | methylisocyanaat | 210-866-3 | 624-83-9 | Flam. Liq. 2 Repr. 2 Acute Tox. 2 * Acute Tox. 3 * Acute Tox. 3 * Resp. Sens. 1 Skin Sens. 1 STOT SE 3 Skin Irrit. 2 Eye Dam. 1 | H225 H361d*** H330 H311 H301 H334 H317 H335 H315 H318 | GHS02 GHS06 GHS05 GHS08 Dgr | H225 H361d*** H330 H311 H301 H334 H317 H335 H315 H318
615-002-00-2 | methylisothiocyanaat | 209-132-5 | 556-61-6 | Acute Tox. 3 * Acute Tox. 3 * Skin Corr. 1B Skin Sens. 1 Aquatic Acute 1 Aquatic Chronic 1 | H331 H301 H314 H317 H400 H410 | GHS06 GHS05 GHS09 Dgr | H331 H301 H314 H317 H410
615-003-00-8 | thiocyaanzuur | 207-337-4 | 463-56-9 | Acute Tox. 4 * Acute Tox. 4 * Acute Tox. 4 * Aquatic Chronic 3 | H332 H312 H302 H412 | GHS07 Wng | H332 H312 H302 H412 | EUH032
615-004-00-3 | zouten van thiocyaanzuur, tenzij elders in deze bijlage vermeld | — | — | Acute Tox. 4 * Acute Tox. 4 * Acute Tox. 4 * Aquatic Chronic 3 | H332 H312 H302 H412 | GHS07 Wng | H332 H312 H302 H412 | EUH032 | | A
615-005-00-9 | 4,4'-methyleendifenyldiisocyanaat; difenylmethaan-4,4'-diisocyanaat; [1] 2,2'-methyleendifenyldiisocyanaat; difenylmethaan-2,2'-diisocyanaat; [2] o-(p-isocyanatobenzyl)fenylisocyanaat; difenylmethaan-2,4'-diisocyanaat; [3] methyleendifenyldiisocyanaat [4] | 202-966-0 [1] 219-799-4 [2] 227-534-9 [3] 247-714-0 [4] | 101-68-8 [1] 2536-05-2 [2] 5873-54-1 [3] 26447-40-5 [4] | Carc. 2 Acute Tox. 4 * STOT RE 2 * Eye Irrit. 2 STOT SE 3 Skin Irrit. 2 Resp. Sens. 1 Skin Sens. 1 | H351 H332 H373** H319 H335 H315 H334 H317 | GHS08 GHS07 Dgr | H351 H332 H373** H319 H335 H315 H334 H317 | | Eye Irrit. 2; H319: C ≥ 5 % Skin Irrit. 2; H315: C ≥ 5 % Resp. Sens. 1; H334: C ≥ 0,1 % STOT SE 3; H335: C ≥ 5 % | C2
615-006-00-4 | 2-methyl-m-fenyleendiisocyanaat; tolueen-2,4-diisocyanaat; [1] 4-methyl-m-fenyleendiisocyanaat; tolueen-2,6-diisocyanaat; [2] m-tolylideendiisocyanaat; tolueenediisocyanaat [3] | 202-039-0 [1] 209-544-5 [2] 247-722-4 [3] | 91-08-7 [1] 584-84-9 [2] 26471-62-5 [3] | Carc. 2 Acute Tox. 2 * Eye Irrit. 2 STOT SE 3 Skin Irrit. 2 Resp. Sens. 1 Skin Sens. 1 Aquatic Chronic 3 | H351 H330 H319 H335 H315 H334 H317 H412 | GHS06 GHS08 Dgr | H351 H330 H319 H335 H315 H334 H317 H412 | | Resp. Sens. 1; H334: C ≥ 0,1 % | C
▼M31 —————
▼M16
615-008-00-5 | 3-isocyanatomethyl-3,5,5-trimethylcyclohexylisocyanaat; isoforondiisocyanaat | 223-861-6 | 4098-71-9 | Acute Tox. 3 * Eye Irrit. 2 STOT SE 3 Skin Irrit. 2 Resp. Sens. 1 Skin Sens. 1 Aquatic Chronic 2 | H331 H319 H335 H315 H334 H317 H411 | GHS06 GHS08 GHS09 Dgr | H331 H319 H335 H315 H334 H317 H411 | | * Resp. Sens. 1; H334: C ≥0,5 % Skin Sens.1; H317: C ≥0,5 % | 2
615-009-00-0 | 4,4'-methyleendi(cyclohexylisocyanaat); dicyclohexylmethane-4,4'-diisocyanaat | 225-863-2 | 5124-30-1 | Acute Tox. 3 * Eye Irrit. 2 STOT SE 3 Skin Irrit. 2 Resp. Sens. 1 Skin Sens. 1 | H331 H319 H335 H315 H334 H317 | GHS06 GHS08 Dgr | H331 H319 H335 H315 H334 H317 | | * Resp. Sens. 1; H334: C ≥0,5 % Skin Sens. 1; H317: C ≥0,5 % | 2
615-010-00-6 | 2,2,4-trimethylhexamethyleen-1,6-diisocyanaat; [1] 2,4,4-trimethylhexamethyleen-1,6-diisocyanaat [2]; | 241-001-8 [1] 239-714-4 [2] | 16938-22-0 [1] 15646-96-5 [2] | Acute Tox. 3 * Eye Irrit. 2 STOT SE 3 Skin Irrit. 2 Resp. Sens. 1 | H331 H319 H335 H315 H334 | GHS06 GHS08 Dgr | H331 H319 H335 H315 H334 | | * Resp. Sens. 1; H334: C ≥0,5 % Skin Sens. 1; H317: C ≥0,5 % | C2
615-011-00-1 | hexamethyleen-diisocyanaat | 212-485-8 | 822-06-0 | Acute Tox. 3 * Eye Irrit. 2 STOT SE 3 Skin Irrit. 2 Resp. Sens. 1 Skin Sens. 1 | H331 H319 H335 H315 H334 H317 | GHS06 GHS08 Dgr | H331 H319 H335 H315 H334 H317 | | * Resp. Sens. 1; H334: C ≥ 0,5 % Skin Sens. 1; H317: C ≥0,5 % | 2
615-012-00-7 | 4-isocyanatosulfonyl-tolueen; tosylisocyanaat | 223-810-8 | 4083-64-1 | Eye Irrit. 2 STOT SE 3 Skin Irrit. 2 Resp. Sens. 1 | H319 H335 H315 H334 | GHS08 GHS07 Dgr | H319 H335 H315 H334 | EUH014 | Eye Irrit.; H319: C ≥ 5 % STOT SE 3; H335: C ≥ 5 % Skin Irrit. 2; H315: C ≥ 5 %
▼M15
615-013-00-2 | cyaanamide; carbanonitril | 206-992-3 | 420-04-2 | Carc. 2 Repr. 2 Acute Tox. 3 Acute Tox. 3 STOT RE 2 Skin Corr. 1 Skin Sens. 1 Eye Dam. 1 Aquatic Chronic 3 | H351 H361fd H311 H301 H373 (schildklier) H314 H317 H318 H412 | GHS08 GHS06 GHS05 Dgr | H351 H361fd H311 H301 H373 (schildklier) H314 H317 H412
▼M16
615-014-00-8 | tris(1-dodecyl-2-fenyl-3-methylbenzimidazolium)hexacyaanferraat | — | 7276-58-6 | Acute Tox. 4 * | H302 | GHS07 Wng | H302
```

### eu-clp-regulation-1272-2008 p-0eff35322a56eebebc2acec2 (cited by lk-6f5f8594-9a7a-4e16-a4cf-000000000028, lk-6f5f8594-9a7a-4e16-a4cf-000000000030)

```text
615-015-00-3 | 1,7,7-trimethylbicyclo(2.2.1)hept-2-ylthiocyanatoacetaat; isobornylthiocyaanacetaat | 204-081-5 | 115-31-1 | Acute Tox. 4 * Aquatic Acute 1 Aquatic Chronic 1 | H302 H400 H410 | GHS07 GHS09 Wng | H302 H410
615-016-00-9 | kaliumcyanaat | 209-676-3 | 590-28-3 | Acute Tox. 4 * | H302 | GHS07 Wng | H302
615-017-00-4 | calciumcyaanamide | 205-861-8 | 156-62-7 | Acute Tox. 4 * STOT SE 3 Eye Dam. 1 | H302 H335 H318 | GHS05 GHS07 Dgr | H302 H335 H318
615-018-00-X | 2-(2-butoxyethoxy)ethylthiocyanaat | 203-985-7 | 112-56-1 | Flam. Liq. 3 Acute Tox. 3 * Acute Tox. 3 * | H226 H311 H301 | GHS02 GHS06 Dgr | H226 H311 H301
615-019-00-5 | dicyclohexylcarbodiimide | 208-704-1 | 538-75-0 | Acute Tox. 3 * Acute Tox. 4 * Eye Dam. 1 Skin Sens. 1 | H311 H302 H318 H317 | GHS06 GHS05 Dgr | H311 H302 H38 H317
615-020-00-0 | methyleendithiocyanaat | 228-652-3 | 6317-18-6 | Acute Tox. 2 * Acute Tox. 3 * Skin Corr. 1B Skin Sens. 1 Aquatic Acute 1 | H330 H301 H314 H317 H400 | GHS06 GHS05 GHS09 Dgr | H330 H301 H314 H317 H400
615-021-00-6 | 1,3,5-tris(oxiranylmethyl)-1,3,5-triazine-2,4,6(1H,3H,5H)-trion; TGIC | 219-514-3 | 2451-62-9 | Muta. 1B Acute Tox. 3 * Acute Tox. 3 * STOT RE 2 * Eye Dam. 1 Skin Sens. 1 Aquatic Chronic 3 | H340 H331 H301 H373 ** H318 H317 H412 | GHS06 GHS08 GHS05 Dgr | H340 H331 H301 H373 ** H318 H317 H412
615-022-00-1 | methyl-3-isocyanatosulfonyl-2-thiofeencarboxylaat | 410-550-7 | 79277-18-2 | STOT RE 2 * Resp. Sens. 1 Skin Sens. 1 | H373** H334 H317 | GHS08 Dgr | H373** H334 H317 | EUH014
615-023-00-7 | 2-(isocyanatosulfonylmethyl)benzoëzuur-methylester; (alt.): methyl-2-(isocyanatosulfonylmethyl)benzoaat | 410-900-9 | 83056-32-0 | Flam. Liq. 3 Muta. 2 Acute Tox. 4 * STOT RE 2 * Eye Dam. 1 Resp. Sens. 1 | H226 H341 H332 H373 ** H318 H334 | GHS02 GHS08 GHS05 GHS07 Dgr | H226 H341 H332 H373 ** H318 H334 | EUH014
615-024-00-2 | 2-fenylethylisocyanaat | 413-080-0 | 1943-82-4 | Acute Tox. 3 * Acute Tox. 4 * Skin Corr. 1A Resp. Sens. 1 Skin Sens. 1 Aquatic Chronic 2 | H331 H302 H314 H334 H317 H411 | GHS06 GHS08 GHS05 GHS09 Dgr | H331 H302 H314 H334 H317 H411
615-025-00-8 | 4,4'-ethylideendifenyldicyanaat | 405-740-1 | 47073-92-7 | Acute Tox. 4 * Acute Tox. 4 * STOT RE 2 * Eye Dam. 1 Aquatic Acute 1 Aquatic Chronic 1 | H332 H302 H373 ** H318 H400 H410 | GHS08 GHS05 GHS07 GHS09 Dgr | H332 H302 H373 ** H318 H410
615-026-00-3 | 4,4'-methyleenbis(2,6-dimethylfenylcyanaat) | 405-790-4 | 101657-77-6 | Skin Sens. 1 Aquatic Chronic 3 | H317 H412 | GHS07 Wng | H317 H412
615-028-00-4 | ethyl-2-(isocyanatosulfonyl)benzoaat | 410-220-2 | 77375-79-2 | Acute Tox. 4 * STOT RE 2 * Eye Dam. 1 Resp. Sens. 1 Skin Sens. 1 | H302 H373** H318 H334 H317 | GHS05 GHS08 GHS07 Dgr | H302 H373** H318 H334 H317 | EUH014
615-029-00-X | 2,5-bis-isocyanatomethyl-bicyclo[2.2.1]heptaan | 411-280-2 | — | Acute Tox. 2 * Acute Tox. 4 * Skin Corr. 1B Resp. Sens. 1 Skin Sens. 1 Aquatic Chronic 3 | H330 H302 H314 H334 H317 H412 | GHS06 GHS08 GHS05 Dgr | H330 H302 H314 H334 H317 H412
615-030-00-5 | alkalizouten en aardalkalizouten van thiocyaanzuur, tenzij elders in deze bijlage vermeld | — | — | Acute Tox. 4 * Acute Tox. 4 * Acute Tox. 4 * Aquatic Chronic 3 | H332 H312 H302 H412 | GHS07 Wng | H332 H312 H302 H412 | | | A
615-031-00-0 | thalliumthiocyanaat | 222-571-7 | 3535-84-0 | Acute Tox. 2 * Acute Tox. 2 * Acute Tox. 4 * STOT RE 2 Aquatic Chronic 2 | H330 H300 H312 H373** H411 | GHS06 GHS08 GHS09 Dgr | H330 H300 H312 H373** H411
615-032-00-6 | metaalzouten van thiocyaanzuur, tenzij elders in deze bijlage vermeld | — | — | Acute Tox. 4 * Acute Tox. 4 * Acute Tox. 4 * Aquatic Acute 1 Aquatic Chronic 1 | H332 H312 H302 H400 H410 | GHS07 GHS09 Wng | H332 H312 H302 H410 | | | A
615-033-00-1 | reactieproduct van difenylmethaandiisocyanaat, octylamine, oleylamine en cyclohexylamine (1:1,58:0,32:0,097) | 430-980-9 | — | Aquatic Chronic 4 | H413 | — | H413
615-034-00-7 | reactieproduct van difenylmethaandiisocyanaat, octylamine, 4-ethoxyaniline en ethyleendiamine (1:0,37:1,53:0,05) | 430-750-8 | — | Aquatic Chronic 4 | H413 | — | H413
615-035-00-2 | reactieproduct van difenylmethaandiisocyanaat, octylamine en oleylamine (molverhouding 1:1,86:0,14) | 430-930-6 | 122886-55-9 | Aquatic Chronic 4 | H413 | — | H413
```

### eu-clp-regulation-1272-2008 p-bb6d3080d612132ba7f2b1a7 (context by lk-6f5f8594-9a7a-4e16-a4cf-000000000030)

```text
615-036-00-8 | reactieproduct van difenylmethaandiisocyanaat, tolueendiisocyanaat (reactie van isomeren: 65 % 2,4- en 35 % 2,6-diisocyanaat), octylamine, oleylamine en 4-ethoxyaniline (molverhouding 4:1:7:1:2) | 430-940-0 | — | Aquatic Chronic 4 | H413 | — | H413
615-037-00-3 | reactieproduct van difenylmethaandiisocyanaat, tolueendiisocyanaat (reactiemassa van isomeren: 65 % 2,4- en 35 % 2,6-diisocyanaat), octylamine en oleylamine (molverhouding 4:1:9:1) | 430-950-5 | — | Aquatic Chronic 4 | H413 | — | H413
615-038-00-9 | reactieproduct van tolueendiisocyanaat (reactiemassa van isomeren: 65 % 2,4- en 35 % 2,6-diisocyanaat) en aniline (molverhouding 1:2) | 430-960-1 | — | Aquatic Chronic 4 | H413 | — | H413
615-039-00-4 | reactieproduct van difenylmethaandiisocyanaat, tolueendiisocyanaat (reactiemassa van isomeren: 65 % 2,4- en 35 % 2,6-diisocyanaat), octylamine, oleylamine en 4-ethoxyaniline (molverhouding 3,88:1:6,38:0,47:2,91) | 430-970-4 | — | Aquatic Chronic 4 | H413 | — | H413
615-044-00-1 | 4-chloorfenylisocyanaat | 203-176-9 | 104-12-1 | Acute Tox. 2 * Acute Tox. 4 * STOT SE 3 Skin Irrit. 2 Eye Dam. 1 Resp. Sens. 1 Aquatic Acute 1 Aquatic Chronic 1 | H330 H302 H335 H315 H318 H334 H400 H410 | GHS06 GHS05 GHS08 GHS09 Dgr | H330 H302 H335 H315 H318 H334 H410
615-045-00-7 | 4,4'-methyleenbis(3-chloor-2,6-diëthylfenylisocyanaat) | 420-530-1 | — | Resp. Sens. 1 Skin Sens. 1 Aquatic Chronic 4 | H334 H317 H413 | GHS08 Dgr | H334 H317 H413
▼M31
615-046-00-2 | 1,3-bis(1-isocyanato-1-methylethyl)benzeen; [m-TMXDI] | 220-474-4 | 2778-42-9 | Resp. Sens. 1 Skin Sens. 1A | H334 H317 | GHS08 Dgr | H334 H317
615-047-00-8 | 1,3-bis(isocyanatomethyl)benzeen; [m-XDI] | 222-852-4 | 3634-83-1 | Resp. Sens. 1 Skin Sens. 1A | H334 H317 | GHS08 Dgr | H334 H317 | | Skin Sens. 1A; H317: C ≥ 0,001 %
615-048-00-3 | 2,4,6-triisopropyl-m-fenyleendiisocyanaat | 218-485-4 | 2162-73-4 | Resp. Sens. 1 Skin Sens. 1 | H334 H317 | GHS08 Dgr | H334 H317
615-049-00-9 | 1,5-naftyleendiisocyanaat [met < 0,1 % (m/m) deeltjes met een aerodynamische diameter van minder dan 50 μm] | 221-641-4 | 3173-72-6 | STOT SE 3 Skin Irrit. 2 Eye Irrit. 2 Resp. Sens. 1 Skin Sens. 1A Aquatic Chronic 3 | H335 H315 H319 H334 H317 H412 | GHS07 GHS08 Dgr | H335 H315 H319 H334 H317 H412
615-050-00-4 | 1,5-naftyleendiisocyanaat [met ≥ 0,1 % (m/m) deeltjes met een aerodynamische diameter van minder dan 50 μm] | 221-641-4 | 3173-72-6 | Acute Tox. 2 STOT SE 3 Skin Irrit. 2 Eye Irrit. 2 Resp. Sens. 1 Skin Sens. 1A Aquatic Chronic 3 | H330 H335 H315 H319 H334 H317 H412 | GHS06 GHS08 Dgr | H330 H335 H315 H319 H334 H317 H412 | | inademing: ATE = 0,27 mg/L (stofdeeltjes of nevels)
▼M35
615-051-00-X | 3,3'-dimethylbifenyl-4,4'-diyldiisocyanaat | 202-112-7 | 91-97-4 | Carc. 2 Resp. Sens. 1 Skin Sens. 1A | H351 H334 H317 | GHS08 Dgr | H351 H334 H317 | | Skin Sens. 1A; H317: C ≥ 0,001 %
▼M16
616-001-00-X | N,N-dimethylformamide; dimethylformamide | 200-679-5 | 68-12-2 | Repr. 1B Acute Tox. 4 * Acute Tox. 4 * Eye Irrit. 2 | H360D *** H332 H312 H319 | GHS08 GHS07 Dgr | H360D *** H332 H312 H319
616-002-00-5 | 2-fluoraceetamide | 211-363-1 | 640-19-7 | Acute Tox. 2 * Acute Tox. 3 * | H300 H311 | GHS06 Dgr | H300 H311
616-003-00-0 | acrylamide; prop-2-eenamide | 201-173-7 | 79-06-1 | Carc. 1B Muta. 1B Repr. 2 Acute Tox. 3 * STOT RE 1 Acute Tox. 4 * Acute Tox. 4 * Eye Irrit. 2 Skin Irrit. 2 Skin Sens. 1 | H350 H340 H361f *** H301 H372 ** H332 H312 H319 H315 H317 | GHS06 GHS08 Dgr | H350 H340 H361f *** H301 H372 ** H332 H312 H319 H315 H317 | | | D
616-004-00-6 | allidochloor (ISO); N,N-diallylchlooraceetamide | 202-270-7 | 93-71-0 | Acute Tox. 4 * Acute Tox. 4 * Eye Irrit. 2 Skin Irrit. 2 Aquatic Chronic 2 | H312 H302 H319 H315 H411 | GHS07 GHS09 Wng | H312 H302 H319 H315 H411
616-005-00-1 | chloorthiamide (ISO); 2,6-dichloor (thiobenzamide) | 217-637-7 | 1918-13-4 | Acute Tox. 4 * | H302 | GHS07 Wng | H302
```

### eu-clp-regulation-1272-2008 p-3670a1a7646ceff0bb6ab110 (context by lk-6f5f8594-9a7a-4e16-a4cf-000000000035)

```text
617-010-01-9 | 1-hydroperoxycyclohexyl-1-hydroxycyclohexylperoxide; [1] 1,1'-dioxybiscyclohexaan-1-ol; [2] cyclohexylideenhydroperoxide; [3] cyclohexanon, peroxide [4] [≤ 91 % oplossing] | 201-091-1 [1] 219-306-2 [2] 220-279-4 [3] 235-527-7 [4] | 78-18-2 [1] 2407-94-5 [2] 2699-11-8 [3] 12262-58-7 [4] | Org. Perox. C Acute Tox. 4 * Skin Corr. 1B | H242 H302 H314 | GHS02 GHS05 GHS07 Dgr | H242 H302 H314 | | STOT SE 3; H335: C ≥ 5 % | C T
617-012-00-2 | 8-p-menthanylhydroperoxide; p-menthaanhydroperoxide | 201-281-4 | 80-47-7 | Org. Perox. D Skin Corr. 1B Acute Tox. 4 * | H242 H314 H332 | GHS02 GHS05 GHS07 Dgr | H242 H314 H332 | | STOT SE 3; H335: C ≥ 5 %
617-013-00-8 | O,O-tert-butyl-O-docosylmonoperoxyoxalaat | 404-300-6 | 116753-76-5 | Org. Perox. C **** Aquatic Acute 1 Aquatic Chronic 1 | H242 H400 H410 | GHS02 GHS09 Dgr | H242 H410
617-014-00-3 | 6-(nonylamino)-6-oxo-peroxyhexaanzuur | 406-680-9 | 104788-63-8 | Org. Perox. C **** Eye Dam. 1 Skin Sens. 1 Aquatic Acute 1 | H242 H318 H317 H400 | GHS02 GHS05 GHS07 GHS09 Dgr | H242 H318 H317 H400
617-015-00-9 | bis(4-methylbenzoyl)peroxide | 407-950-9 | 895-85-2 | Org. Perox. B **** Aquatic Acute 1 Aquatic Chronic 1 | H241 H400 H410 | GHS01 GHS02 GHS09 Dgr | H241 H410
617-016-00-4 | 3-hydroxy-1,1-dimethylbutyl-2-ethyl-2-methylheptaanperoxoaat | 413-910-1 | — | Org. Perox. C **** Flam. Liq. 3 Skin Irrit. 2 Aquatic Acute 1 Aquatic Chronic 1 | H242 H226 H315 H400 H410 | GHS02 GHS07 GHS09 Dgr | H242 H226 H315 H410
617-017-00-X | reactiemassa van: 2,2'-bis(tert-pentylperoxy)-p-diisopropylbenzeen; 2,2'-bis(tert-pentylperoxy)-m-diisopropylbenzeen | 412-140-3 | 32144-25-5 | Org. Perox. D Aquatic Chronic 4 | H242 H413 | GHS02 Dgr | H242 H413 | | | T
617-018-00-5 | reactiemassa van: 1-methyl-1-(3-(1-methylethyl)fenyl)ethyl-1-methyl-1-fenylethylperoxide, 63 gewichtsprocent; 1-methyl-1-(4-(1-methylethyl)fenyl)ethyl-1-methyl-1-fenylethylperoxide, 31 % gewichtsprocent | 410-840-3 | 71566-50-2 | Org. Perox. C **** Aquatic Chronic 2 | H242 H411 | GHS02 GHS09 Dgr | H242 H411 | | | T
617-019-00-0 | 6-(ftalimido)peroxyhexaanzuur | 410-850-8 | 128275-31-0 | Org. Perox. D Eye Dam. 1 Aquatic Acute 1 | H242 H318 H400 | GHS02 GHS05 GHS09 DgDgr | H242 H318 H400 | | | T
617-020-00-6 | 1,3-di(prop-2,2-diyl)benzeenbis(neodecanoylperoxide) | 420-060-5 | 117663-11-3 | Flam. Liq. 3 Org. Perox. D **** Aquatic Chronic 2 | H226 H242 H411 | GHS02 GHS09 Dgr | H226 H242 H411
617-021-00-1 | methylethylketonperoxide, trimeer | 429-320-2 | — | Org. Perox. B**** Asp. Tox. 1 Skin Irrit. 2 Skin Sens. 1 | H241 H304 H315 H317 | GHS01 GHS02 GHS08 GHS07 Dgr | H241 H304 H315 H317
617-022-00-7 | reactiemassa van: 1,2-dimethylpropylideendihydroperoxide; dimethyl-1,2-benzeendicarboxylaat | 442-480-8 | — | Org. Perox. C Acute Tox. 4 * Skin Corr. 1B Skin Sens. 1 Aquatic Chronic 2 | H242 H302 H314 H317 H411 | GHS02 GHS05 GHS07 GHS09 Dgr | H242 H302 H314 H317 H411
▼M13
617-023-00-2 | tert-butylhydroperoxide | 200-915-7 | 75-91-2 | Muta. 2 | H341 | GHS08 Wng | H341
▼M36
617-024-00-8 | tert-butyl-2-ethylperoxyhexanoaat | 221-110-7 | 3006-82-4 | Repr. 1B Skin Sens. 1 | H360FD H317 | GHS08 GHS07 Dgr | H360FD H317
▼M16
647-001-00-8 | glucosidase, β- | 232-589-7 | 9001-22-3 | Resp. Sens. 1 | H334 | GHS08 Dgr | H334
647-002-00-3 | cellulase | 232-734-4 | 9012-54-8 | Resp. Sens. 1 | H334 | GHS08 Dgr | H334
647-003-00-9 | cellobiohydrolase, exo- | 253-465-9 | 37329-65-0 | Resp. Sens. 1 | H334 | GHS08 Dgr | H334
```

### eu-clp-regulation-1272-2008 p-c3088bf5be07762514bd70cb (cited by lk-6f5f8594-9a7a-4e16-a4cf-000000000035)

```text
647-004-00-4 | cellulasen, tenzij elders in deze bijlage vermeld | — | — | Resp. Sens. 1 | H334 | GHS08 Dgr | H334 | | | A
647-005-00-X | bromelia, sap | 232-572-4 | 9001-00-7 | Eye Irrit. 2 STOT SE 3 Skin Irrit. 2 Resp. Sens. 1 | H319 H335 H315 H334 | GHS08 GHS07 Dgr | H319 H335 H315 H334
647-006-00-5 | ficine | 232-599-1 | 9001-33-6 | Eye Irrit. 2 STOT SE 3 Skin Irrit. 2 Resp. Sens. 1 | H319 H335 H315 H334 | GHS08 GHS07 Dgr | H319 H335 H315 H334
647-007-00-0 | papaïne | 232-627-2 | 9001-73-4 | Eye Irrit. 2 STOT SE 3 Skin Irrit. 2 Resp. Sens. 1 | H319 H335 H315 H334 | GHS08 GHS07 Dgr | H319 H335 H315 H334
647-008-00-6 | pepsine A | 232-629-3 | 9001-75-6 | Eye Irrit. 2 STOT SE 3 Skin Irrit. 2 Resp. Sens. 1 | H319 H335 H315 H334 | GHS08 GHS07 Dgr | H319 H335 H315 H334
647-009-00-1 | rennine | 232-645-0 | 9001-98-3 | Eye Irrit. 2 STOT SE 3 Skin Irrit. 2 Resp. Sens. 1 | H319 H335 H315 H334 | GHS08 GHS07 Dgr | H319 H335 H315 H334
647-010-00-7 | trypsine | 232-650-8 | 9002-07-7 | Eye Irrit. 2 STOT SE 3 Skin Irrit. 2 Resp. Sens. 1 | H319 H335 H315 H334 | GHS08 GHS07 Dgr | H319 H335 H315 H334
647-011-00-2 | chymotrypsine | 232-671-2 | 9004-07-3 | Eye Irrit. 2 STOT SE 3 Skin Irrit. 2 Resp. Sens. 1 | H319 H335 H315 H334 | GHS08 GHS07 Dgr | H319 H335 H315 H334
647-012-00-8 | subtilisine | 232-752-2 | 9014-01-1 | STOT SE 3 Skin Irrit. 2 Eye Dam. 1 Resp. Sens. 1 | H335 H315 H318 H334 | GHS08 GHS05 GHS07 Dgr | H335 H315 H318 H334
647-013-00-3 | proteïnase, microbieel neutraal | 232-966-6 | 9068-59-1 | Eye Irrit. 2 STOT SE 3 Skin Irrit. 2 Resp. Sens. 1 | H319 H335 H315 H334 | GHS08 GHS07 Dgr | H319 H335 H315 H334
647-014-00-9 | proteasen, tenzij elders in deze bijlage vermeld | — | — | Eye Irrit. 2 STOT SE 3 Skin Irrit. 2 Resp. Sens. 1 | H319 H335 H315 H334 | GHS08 GHS07 Dgr | H319 H335 H315 H334
647-015-00-4 | amylase, α- | 232-565-6 | 9000-90-2 | Resp. Sens. 1 | H334 | GHS08 Dgr | H334
647-016-00-X | amylasen, tenzij elders in deze bijlage vermeld | — | — | Resp. Sens. 1 | H334 | GHS08 Dgr | H334
647-017-00-5 | laccase | 420-150-4 | 80498-15-3 | Resp. Sens. 1 | H334 | GHS08 Dgr | H334
648-001-00-0 | destillaten (koolteer), benzolfractie; lichte olie; [een complexe verzameling koolwaterstoffen die wordt verkregen door de destillatie van koolteer. Bestaat uit koolwaterstoffen, overwegend C4 tot en met C10, met een destillatietraject van ongeveer 80 oC tot 160 oC (175 oF tot 320 oF).] | 283-482-7 | 84650-02-2 | Carc. 1B | H350 | GHS08 Dgr | H350
648-002-00-6 | teeroliën, bruinkool; lichte olie; [het destillaat van bruinkoolteer, met een kooktraject van ongeveer 80 oC tot 250 oC (176 oF tot 482 oF). Bestaat voornamelijk uit alifatische en aromatische koolwaterstoffen en monobasische fenolen.] | 302-674-4 | 94114-40-6 | Carc. 1B Muta. 1B | H350 H340 | GHS08 Dgr | H350 H340 | | | J
648-003-00-1 | benzolvoorloop (kool); lichte olie, herdestillaat, laagkokende fractie; [het destillaat van lichte olie uit de cokesoven, met een destillatietraject beneden ongeveer 100 oC (212 oF). Bestaat voornamelijk uit C4 tot C6 alifatische koolwaterstoffen.] | 266-023-5 | 65996-88-5 | Carc. 1B Muta. 1B | H350 H340 | GHS08 Dgr | H350 H340 | | | J
648-004-00-7 | destillaten (koolteer), benzolfractie, rijk aan benzeen, tolueen en xyleen; lichte olie, herdestillaat, laagkokende fractie; [een residu dat afkomstig is uit de destillatie van ruwe benzol om benzolvoorfracties te verwijderen. Bestaat voornamelijk uit benzeen, tolueen en xylenen, met een kooktraject van ongeveer 75 oC tot 200 oC (167 oF tot 392 oF).] | 309-984-9 | 101896-26-8 | Carc. 1B Muta. 1B | H350 H340 | GHS08 Dgr | H350 H340 | | | J
648-005-00-2 | aromatische koolwaterstoffen, C6-10, rijk aan C8; lichte olie, herdestillaat, laagkokende fractie | 292-697-5 | 90989-41-6 | Carc. 1B Muta. 1B | H350 H340 | GHS08 Dgr | H350 H340 | | | J
648-006-00-8 | oplosmiddelnafta (kool), licht; lichte olie, herdestillaat, laagkokende fractie | 287-498-5 | 85536-17-0 | Carc. 1B Muta. 1B | H350 H340 | GHS08 Dgr | H350 H340 | | | J
```

### eu-clp-regulation-1272-2008 p-616b430d7c030629e3190d18 (context by lk-6f5f8594-9a7a-4e16-a4cf-000000000035; excerpt; retrieve the complete passage with source.passages)

```text
648-007-00-3 | oplosmiddelnafta (kool), xyleen-styreenfractie; lichte olie, herdestillaat, bij middentemperaturen kokend | 287-502-5 | 85536-20-5 | Carc. 1B Muta. 1B | H350 H340 | GHS08 Dgr | H350 H340 | | | J
648-008-00-9 | oplosmiddelnafta (kool), cumaron-styreen bevattend; lichte olie, herdestillaat, bij middentemperaturen kokend | 287-500-4 | 85536-19-2 | Carc. 1B Muta. 1B | H350 H340 | GHS08 Dgr | H350 H340 | | | J
648-009-00-4 | nafta (kool), destillatieresiduen; lichte olie, herdestillaat, hoogkokende fractie; [het residu dat resteert uit de destillatie van herwonnen nafta. Bestaat voornamelijk uit naftaleen en condensatieproducten van indeen en styreen.] | 292-636-2 | 90641-12-6 | Carc. 1B Muta. 1B | H350 H340 | GHS08 Dgr | H350 H340 | | | J
648-010-00-X | aromatische koolwaterstoffen, C8; lichte olie, herdestillaat, hoogkokende fractie | 292-694-9 | 90989-38-1 | Carc. 1B Muta. 1B | H350 H340 | GHS08 Dgr | H350 H340 | | | J
648-012-00-0 | aromatische koolwaterstoffen, C8-9, bijproduct koolwaterstofhars-polymerisatie; lichte olie, herdestillaat, hoogkokende fractie; [een complexe verzameling koolwaterstoffen die wordt verkregen door de verdamping onder vacuüm van oplosmiddel uit gepolymeriseerde koolwaterstofhars. Bestaat voornamelijk uit aromatische koolwaterstoffen, overwegend C8 en C9, met een kooktraject van ongeveer 120 oC tot 215 oC (248 oF tot 419 oF).] | 295-281-1 | 91995-20-9 | Carc. 1B Muta. 1B | H350 H340 | GHS08 Dgr | H350 H340 | | | J
648-013-00-6 | aromatische koolwaterstoffen, C9-12, benzeendestillatie; lichte olie, herdestillaat, hoogkokende fractie | 295-551-9 | 92062-36-7 | Carc. 1B Muta. 1B | H350 H340 | GHS08 Dgr | H350 H340 | | | J
648-014-00-1 | extractieresiduen (kool), benzolfractie alkalisch, zuurextract; lichte olie, extractieresidu, laagkokende fractie; [het herdestillaat dat afkomstig is uit het destillaat, ontdaan van teerzuren en teerbasen, uit bitumineuze hogetemperatuurkoolteer en dat een kooktraject heeft van ongeveer 90 oC tot 160 oC (194 oF tot 320 oF). Bestaat voornamelijk uit benzeen, tolueen en xylenen.] | 295-323-9 | 91995-61-8 | Carc. 1B Muta. 1B | H350 H340 | GHS08 Dgr | H350 H340 | | | J
648-015-00-7 | extractieresiduen (koolteer), benzolfractie alkalisch, zuurextract; lichte olie, extractieresidu, laagkokende fractie; [een complexe verzameling koolwaterstoffen die wordt verkregen door de herdestillatie van het destillaat van hogetemperatuurkoolteer (teerzuur- en teerbasevrij). Bestaat voornamelijk uit ongesubstitueerde en gesubstitueerde monocyclische aromatische koolwaterstoffen met een kooktraject van 85 oC tot 195 oC (185 oF tot 383 oF).] | 309-868-8 | 101316-63-6 | Carc. 1B Muta. 1B | H350 H340 | GHS08 Dgr | H350 H340 | | | J
648-016-00-2 | extractieresiduen (kool), benzolfractie zuur; lichte olie, extractieresidu, laagkokende fractie; [een zuur bezinksel dat als bijproduct gevormd wordt bij de zuivering met zwavelzuur van ruwe hogetemperatuurkool. Bestaat voornamelijk uit zwavelzuur en organische verbindingen.] | 298-725-2 | 93821-38-6 | Carc. 1B Muta. 1B | H350 H340 | GHS08 Dgr | H350 H340 | | | J
648-017-00-8 | extractieresiduen (kool), lichte olie alkalisch, destillatietopproducten; lichte olie, extractieresidu, laagkokende fractie; [de eerste fractie uit de destillatie van voorfractioneringsbodemfracties, rijk aan aromatische koolwaterstoffen, cumaron, naftaleen en indeen, of gewassen fenololie. Kookt grotendeels beneden 145 oC (293 oF). Bestaat voornamelijk uit alifatische en aromatische C7- en C8-koolwaterstoffen.] | 292-625-2 | 90641-02-4 | Carc. 1B Muta. 1B | H350 H340 | GHS08 Dgr | H350 H340 | | | J
648-018-00-3 | extractieresiduen (kool), lichte olie alkalisch, zuurextract, indeenfractie; lichte olie, extractieresidu, bij middentemperaturen kokend | 309-867-2 | 101316-62-5 | Carc. 1B Muta. 1B | H350 H340 | GHS08 Dgr | H350 H340 | | | J
648-019-00-9 | extractieresiduen (kool), lichte olie alkalisch, indeen-naftafractie; lichte olie, extractieresidu, hoogkokende fractie; [het destillaat van voorfractioneringsbodemfracties, rijk aan aromatische koolwaterstoffen, cumaron, naftaleen en indeen, of gewassen fenololiën met een kooktraject van ongeveer 155 oC tot 180 oC (311 oF tot 356 oF). Bestaat voornamelijk uit indeen, indaan en trimethylbenzenen.] | 292-626-8 | 90641-03-5 | Carc. 1B Muta. 1B | H350 H340 | GHS08 Dgr | H350 H340 | | | J
648-020-00-4 | oplosmiddelnafta (kool); lichte olie, extractieresidu, hoogkokende fractie; [het destillaat dat wordt verkregen uit het alkalische extractieresidu van hogetemperatuurkoolteer, lichte olie uit de cokesoven of koolteerolie, met een destillatietraject van ongeveer 130 oC tot 210 oC (266 oF tot 410 oF). Bestaat voornamelijk uit indeen en andere polycyclische ringsystemen die één aromatische ring bevatten. Kan fenolverbindingen en aromatische stikstofbasen bevatten.] | 266-013-0 | 65996-79-4 | Carc. 1B Muta. 1B | H350 H340 | GHS08 Dgr | H350 H340 | | | J
648-021-00-X | destillaten (koolteer), lichte oliën, neutrale fractie; lichte olie, extractieresidu, hoogkokende fractie; [een destillaat dat afkomstig is uit de fractionele destillatie van hogetemperatuurkoolteer. Bestaat voornamelijk uit alkylgesubstitueerde monocyclische aromatische koolwaterstoffen met een kooktraject van ongeveer 135 oC tot 210 oC (275 oF tot 410 oF). Kan bovendien onverzadigde koolwaterstoffen zoals indeen en cumaron bevatten.] | 309-971-8 | 101794-90-5 | Carc. 1B Muta. 1B | H350 H340 | GHS08 Dgr | H350 H340 | | | J
648-022-00-5 | destillaten (koolteer), lichte oliën, zuurextracten; lichte olie, extractieresidu, hoogkokende fractie; [deze olie is een complex mengsel van aromatische koolwaterstoffen, voornamelijk indeen, naftaleen, cumaron, fenol en o-, m- en p-kresol, met een kooktraject van 140 oC tot 215 oC (284 oF tot 419 oF).] | 292-609-5 | 90640-87-2 | Carc. 1B Muta. 1B | H350 H340 | GHS08 Dgr | H350 H340 | | | J
648-023-00-0 | destillaten (koolteer), lichte oliën; fenololie; [een complexe verzameling koolwate
[... 1901 more characters]
```

### eu-clp-regulation-1272-2008 p-1d26c6510913d677eaebb3c6 (context by lk-e0a8c124-ce30-4015-962b-5564a07cb65d)

```text
050-017-00-2 | fenbutatin-oxide (ISO); bis(tris(2-fenyl-2-methylpropyl)tin)oxide | 236-407-7 | 13356-08-6 | Acute Tox. 2 * Eye Irrit. 2 Skin Irrit. 2 Aquatic Acute 1 Aquatic Chronic 1 | H330 H319 H315 H400 H410 | GHS06 GHS09 Dgr | H330 H319 H315 H410
050-018-00-8 | tin(II)methaansulfonaat | 401-640-7 | 53408-94-9 | Skin Corr. 1B Acute Tox. 4 * Skin Sens. 1 Aquatic Chronic 2 | H314 H302 H317 H411 | GHS05 GHS07 GHS09 Dgr | H314 H302 H317 H411
050-019-00-3 | azocyclotin (ISO); 1-(tricyclohexylstannyl)-1H-1,2,4-triazool; | 255-209-1 | 41083-11-8 | Acute Tox. 2 * Acute Tox. 3 * STOT SE 3 Skin Irrit. 2 Eye Dam. 1 Aquatic Acute 1 Aquatic Chronic 1 | H330 H301 H335 H315 H318 H400 H410 | GHS06 GHS05 GHS09 Dgr | H330 H301 H335 H315 H318 H410
050-020-00-9 | trioctylstannaan | 413-320-4 | 869-59-0 | STOT RE 1 Skin Irrit. 2 Aquatic Chronic 4 | H372 ** H315 H413 | GHS08 GHS07 Dgr | H372 ** H315 H413
▼M23
050-021-00-4 | dichloordioctylstannaan | 222-583-2 | 3542-36-7 | Repr. 1B Acute Tox. 2 STOT RE 1 Aquatic Chronic 3 | H360D H330 H372 ** H412 | GHS08 GHS06 Dgr | H360D H330 H372 ** H412 | | Repr. 1B; H360 D: C ≥ 0,03 % inademing: ATE = 0,098 mg/l (stofdeeltjes of nevels)
▼M16
050-022-00-X | dibutyltindichloride; (DBTC) | 211-670-0 | 683-18-1 | Muta. 2 Repr. 1B Acute Tox. 2 * Acute Tox. 3 * Acute Tox. 4 * STOT RE 1 Skin Corr. 1B Aquatic Acute 1 Aquatic Chronic 1 | H341 H360FD H330 H301 H312 H372** H314 H400 H410 | GHS06 GHS05 GHS08 GHS09 Dgr | H341 H360FD H330 H301 H312 H372** H314 H410 | | Skin Corr. 1B; H314: C ≥ 5 % Skin Irrit. 2; H315: 0,01 % ≤ C < 5 % Eye Dam.1; H318: 3 % ≤ C < 5 % Eye Irrit. 2; H319: 0,01 % ≤ C < 3 % M=10
050-023-00-5 | reactiemassa van: bis[(2-ethyl-1-oxohexyl)oxy]dioctylstannaan; bis[((2-ethyl-1-oxohexyl)oxy)dioctylstannyl]oxide; bis(1-fenyl-1,3-decaandionyl)dioctylstannaan; ((2-ethyl-1-oxohexyl)oxy)-(1-fenyl-1,3-decaandionyl)dioctylstannaan | 422-920-5 | — | STOT RE 2 * Aquatic Acute 1 Aquatic Chronic 1 | H373** H400 H410 | GHS08 GHS09 Wng | H373** H410 | | M=10
050-024-00-0 | reactiemassa van: tri-p-tolyltinhydroxide; hexa-p-tolyldistannoxaan | 432-230-6 | — | STOT RE 1 Acute Tox. 4 * Skin Irrit. 2 Eye Dam. 1 Skin Sens. 1 Aquatic Acute 1 Aquatic Chronic 1 | H372** H302 H315 H318 H317 H400 H410 | GHS05 GHS08 GHS07 GHS09 Dgr | H372** H302 H315 H318 H317 H410
050-025-00-6 | trichloormethylstannaan | 213-608-8 | 993-16-8 | Repr. 2 | H361d | GHS08 Wng | H361d
050-026-00-1 | 2-ethylhexyl-10-ethyl-4-[[2-[(2-ethylhexyl)oxy]-2-oxoethyl]thio]-4-methyl-7-oxo-8-oxa-3,5-dithia-4-stannatetradecanoaat | 260-828-5 | 57583-34-3 | Repr. 2 | H361d | GHS08 Wng | H361d
▼M23
050-027-00-7 | 2-ethylhexyl-10-ethyl-4,4-dioctyl-7-oxo-8-oxa-3,5-dithia-4-stannatetradecanoaat; [DOTE] | 239-622-4 | 15571-58-1 | Repr. 1B STOT RE 1 Aquatic Acute 1 Aquatic Chronic 1 | H360D H372 (immuunsysteem) H400 H410 | GHS08 GHS09 Dgr | H360D H372 (immuunsysteem) H410
▼M16
050-028-00-2 | 2-ethylhexyl-10-ethyl-4,4-dimethyl-7-oxo-8-oxa-3,5-dithia-4-stannatetradecanoaat | 260-829-0 | 57583-35-4 | Repr. 2 Acute Tox. 4 STOT RE 1 Skin Sens. 1A | H361d H302 H372 (zenuwstelsel, immuunsysteem) H317 | GHS08 GHS07 Dgr | H361d H302 H372 (zenuwstelsel, immuunsysteem) H317
050-029-00-8 | dimethyltindichloride | 212-039-2 | 753-73-1 | Repr. 2 Acute Tox. 2 Acute Tox. 3 Acute Tox. 3 STOT RE 1 Skin Corr. 1B | H361d H330 H301 H311 H372 (zenuwstelsel, immuunsysteem) H314 | GHS08 GHS06 GHS05 Dgr | H361d H330 H301 H311 H372 (zenuwstelsel, immuunsysteem) H314 | EUH071
▼M15
050-030-00-3 | dibutyltindilauraat; dibutyl[bis(dodecanoyloxy)]stannaan | 201-039-8 | 77-58-7 | Muta. 2 Repr. 1B STOT RE 1 | H341 H360FD H372 (immuunsysteem) | GHS08 Dgr | H341 H360FD H372 (immuunsysteem)
▼M23
```

### eu-clp-regulation-1272-2008 p-0ad60925a15c7cbbb290abae (cited by lk-e0a8c124-ce30-4015-962b-5564a07cb65d)

```text
050-031-00-9 | dioctyltindilauraat; [1] stannaan, dioctyl-, bis(kokos-acyloxy)derivaten [2] | 222-883-3 [1] 293-901-5 [2] | 3648-18-8 [1] 91648-39-4 [2] | Repr. 1B STOT RE 1 | H360D H372 (immuunsysteem) | GHS08 Dgr | H360D H372 (immuunsysteem)
▼M31
050-032-00-4 | dibutyltinbis(2-ethylhexanoaat) | 220-481-2 | 2781-10-4 | Muta. 2 Repr. 1B STOT RE 1 | H341 H360FD H372 (immuunsysteem) | GHS08 Dgr | H341 H360FD H372 (immuunsysteem)
050-033-00-X | dibutyltindi(acetaat) | 213-928-8 | 1067-33-0 | Muta. 2 Repr. 1B STOT RE 1 | H341 H360FD H372 (immuunsysteem) | GHS08 Dgr | H341 H360FD H372 (immuunsysteem)
▼M35
050-034-00-5 | dibutyltinmaleaat | 201-077-5 | 78-04-6 | Muta. 2 Repr. 1B Acute Tox. 2 Acute Tox. 4 STOT RE 1 Skin Corr. 1 Eye Dam. 1 | H341 H360FD H330 H302 H372 (immuunsysteem) H314 H318 | GHS08 GHS06 GHS05 Dgr | H341 H360FD H330 H302 H372 (immuunsysteem) H314 | | inademing: ATE = 0,317 mg/l (stofdeeltjes of nevels) oraal: ATE = 510 mg/kg lg
050-035-00-0 | dibutyltinoxide | 212-449-1 | 818-08-6 | Muta. 2 Repr. 1B Acute Tox. 3 STOT RE 1 Skin Irrit. 2 Eye Dam. 1 | H341 H360FD H301 H372 (immuunsysteem) H315 H318 | GHS08 GHS06 GHS05 Dgr | H341 H360FD H301 H372 (immuunsysteem) H315 H318 | | oraal: ATE = 170 mg/kg lg
▼M16
051-001-00-8 | antimoontrichloride | 233-047-2 | 10025-91-9 | Skin Corr. 1B Aquatic Chronic 2 | H314 H411 | GHS05 GHS09 Dgr | H314 H411 | | STOT SE3; H335: C ≥ 5 %
051-002-00-3 | antimoonpentachloride | 231-601-8 | 7647-18-9 | Skin Corr. 1B Aquatic Chronic 2 | H314 H411 | GHS05 GHS09 Dgr | H314 H411 | | STOT SE 3; H335: C ≥ 5 %
051-003-00-9 | antimoonverbindingen met uitzondering van het tetroxide (Sb2O4), van het pentoxide (Sb2O5), van het trisulfide (Sb2S3) en van het pentasulfide (Sb2S5), tenzij elders in deze bijlage vermeld | — | — | Acute Tox. 4 * Acute Tox. 4 * Aquatic Chronic 2 | H332 H302 H411 | GHS07 GHS09 Wng | H332 H302 H411 | | * | A1
051-004-00-4 | antimoontrifluoride | 232-009-2 | 7783-56-4 | Acute Tox. 3 * Acute Tox. 3 * Acute Tox. 3 * Aquatic Chronic 2 | H331 H311 H301 H411 | GHS06 GHS09 Dgr | H331 H311 H301 H411
051-005-00-X | diantimoontrioxide | 215-175-0 | 1309-64-4 | Carc. 2 | H351 | GHS08 Wng | H351
051-006-00-5 | difenyl(4-fenylthiofenyl)sulfoniumhexafluoroantimonaat | 403-500-0 | — | Skin Sens. 1 Aquatic Acute 1 Aquatic Chronic 1 | H317 H400 H410 | GHS07 GHS09 Wng | H317 H410
051-007-00-0 | bis(4-dodecylfenyl)jodoniumhexafluoroantimonaat | 404-420-9 | 71786-70-4 | Skin Sens. 1 Aquatic Chronic 3 | H317 H412 | GHS07 Wng | H317 H412
▼M31
052-001-00-0 | telluur | 236-813-4 | 13494-80-9 | Repr. 1B Lact. | H360Df H362 | GHS08 Dgr | H360Df H362
052-002-00-6 | telluurdioxide | 231-193-1 | 7446-07-3 | Repr. 1B Lact. | H360Df H362 | GHS08 Dgr | H360Df H362
▼M16
053-001-00-3 | jood | 231-442-4 | 7553-56-2 | Acute Tox. 4 * Acute Tox. 4 * Aquatic Acute 1 | H332 H312 H400 | GHS07 GHS09 Wng | H332 H312 H400
```

### eu-clp-regulation-1272-2008 p-56a9c60914e1af4826c31190 (context by lk-e0a8c124-ce30-4015-962b-5564a07cb65d)

```text
053-002-00-9 | waterstofjodide | 233-109-9 | 10034-85-2 | Press. Gas Skin Corr. 1A | H314 | GHS04 GHS05 Dgr | H314 | | Skin Corr. 1A; H314: C ≥ 10 % Skin Corr. 1B; H314: 0,2 % ≤ C < 10 % Skin Irrit. 2; H315: 0,02 % ≤ C < 0,2 % Eye Irrit. 2; H319: 0,02 % ≤ C < 0,2 % STOT SE 3; H335: C ≥0,02 % | U5
053-002-01-6 | waterstofjodideoplossing … % | — | — | Skin Corr. 1B | H314 | GHS05 Dgr | | | Skin Corr. 1B; H314: C ≥ 25 % Skin Irrit. 2; H315: 10 % ≤ C < 25 % Eye Irrit. 2; H319: 10 % ≤ C < 25 % | B
053-003-00-4 | jodylbenzeen | — | 696-33-3 | Expl. **** | **** | **** | ****
053-004-00-X | calciumjodylbenzoaat | — | — | Expl. **** | **** | **** | **** | | | C
053-005-00-5 | (4-(1-methylethyl)fenyl)-(4-methylfenyl)jodonium-tetrakis(pentafluorfenyl)boraat(1–) | 422-960-3 | 178233-72-2 | Acute Tox. 4 * Acute Tox. 4 * STOT RE 2 * Aquatic Acute 1 Aquatic Chronic 1 | H312 H302 H373 ** H400 H410 | GHS08 GHS07 GHS09 Wng | H312 H302 H373 ** H410
056-001-00-1 | bariumperoxide | 215-128-4 | 1304-29-6 | Ox. Sol. 2 Acute Tox. 4 * Acute Tox. 4 * | H272 H332 H302 | GHS03 GHS07 Dgr | H272 H332 H302
056-002-00-7 | bariumzouten met uitzondering van bariumsulfaat, van zouten van 1-azo-2-hydroxynaftalenyl-arylsulfonzuur en van elders in deze bijlage vermelde zouten | — | — | Acute Tox. 4 * Acute Tox. 4 * | H332 H302 | GHS07 Wng | H332 H302 | | * | A1
056-003-00-2 | bariumcarbonaat | 208-167-3 | 513-77-9 | Acute Tox. 4 * | H302 | GHS07 Wng | H302
056-004-00-8 | bariumchloride | 233-788-1 | 10361-37-2 | Acute Tox. 3 * Acute Tox. 4 * | H301 H332 | GHS06 Dgr | H301 H332
▼M31
056-005-00-3 | bariumdiboortetraoxide | 237-222-4 | 13701-59-2 | Repr. 1B Acute Tox. 4 Acute Tox. 3 | H360FD H332 H301 | GHS08 GHS06 Dgr | H360FD H332 H301 | | inademing: ATE = 1,5 mg/L (stofdeeltjes of nevels) oraal: ATE = 100 mg/kg lg
▼M16
064-001-00-8 | gadolinium(III)sulfiet-trihydraat | 456-900-2 | 51285-81-5 | Aquatic Chronic 2 | H411 | GHS09 | H411
072-001-00-4 | hafnium-tetra-n-butoxide | 411-740-2 | 22411-22-9 | Eye Dam. 1 Skin Sens. 1 | H318 H317 | GHS05 GHS07 Dgr | H318 H317
074-001-00-X | hexanatrium-diwaterstof-dodecawolframaat | 412-770-9 | 12141-67-2 | Acute Tox. 4 * Eye Dam. 1 Aquatic Chronic 3 | H302 H318 H412 | GHS05 GHS07 Dgr | H302 H318 H412
074-002-00-5 | reactieproducten van wolfraamhexachloride met 2-methylpropaan-2-ol, nonylfenol en pentaan-2,4-dion | 408-250-6 | — | Flam. Liq. 2 Acute Tox. 4 * Skin Corr. 1B Skin Sens. 1 Aquatic Acute 1 Aquatic Chronic 1 | H225 H332 H314 H317 H400 H410 | GHS02 GHS05 GHS07 GHS09 Dgr | H225 H332 H314 H317 H410
076-001-00-5 | osmiumtetraoxide; osmiumzuur | 244-058-7 | 20816-12-0 | Acute Tox. 2 * Acute Tox. 1 Acute Tox. 2 * Skin Corr. 1B | H330 H310 H300 H314 | GHS06 GHS05 Dgr | H330 H310 H300 H314
078-001-00-0 | tetrachloroplatinaten, tenzij elders in deze bijlage vermeld | — | — | Acute Tox. 3 * Eye Dam. 1 Resp. Sens. 1 Skin Sens. 1 | H301 H318 H334 H317 | GHS06 GHS05 GHS08 Dgr | H301 H318 H334 H317 | | | A
078-002-00-6 | diammoniumtetrachloroplatinaat | 237-499-1 | 13820-41-2 | Acute Tox. 3 * Skin Irrit. 2 Eye Dam. 1 Resp. Sens. 1 Skin Sens. 1 | H301 H315 H318 H334 H317 | GHS06 GHS05 GHS08 Dgr | H301 H315 H318 H334 H317
078-003-00-1 | dinatriumtetrachloroplatinaat | 233-051-4 | 10026-00-3 | Acute Tox. 3 * Skin Irrit. 2 Eye Dam. 1 Resp. Sens. 1 Skin Sens. 1 | H301 H315 H318 H334 H317 | GHS06 GHS05 GHS08 Dgr | H301 H315 H318 H334 H317
```

