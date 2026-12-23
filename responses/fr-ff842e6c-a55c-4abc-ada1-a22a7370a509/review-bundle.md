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
  "seconds": 11.3,
  "detail": "run by the remote factory executor at 0fe81de033cae4fab7fdeaca4080ea97050c04c3"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.7,
  "detail": "run by the remote factory executor at 0fe81de033cae4fab7fdeaca4080ea97050c04c3"
 }
]
```

## lk-6f5f8594-9a7a-4e16-a4cf-000000000001

- inputSha256: `9f20134d267e47eb56b64c3a815ab4d9c3e44bb04f729e3942f17ed52502e02c`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-d7d0c19e82d84893d7ec086d (context), eu-clp-regulation-1272-2008/p-77162c2f852fa4276dc7b85b (cited), eu-clp-regulation-1272-2008/p-23fe088294906c4aaf26fd87 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-6f5f8594-9a7a-4e16-a4cf-000000000001","kind":"definition","title":"CLP Annex VI: Lead chromate (082-004-00-2)","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-77162c2f852fa4276dc7b85b","quote":"082-004-00-2 | loodchromaat | 231-846-0 | 7758-97-6 | Carc. 1B Repr. 1A STOT RE 2 Aquatic Acute 1 Aquatic Chronic 1 | H350 H360Df H373** H400 H410 | GHS08 GHS09 Dgr | H350 H360Df H373** H410 | | | 1"}],"actor":{"text":"Substance classifier","evidenceIds":["e1"]},"action":{"text":"Identify the exact Annex VI entry 082-004-00-2 for Lead chromate and consider its archived classification column: Carc. 1B Repr. 1A STOT RE 2 Aquatic Acute 1 Aquatic Chronic 1. Match the entry description, identifiers and applicable notes before relying on the classification.","evidenceIds":["e1"]},"conditions":[{"text":"Only for the substance or group as defined by this particular entry; check any identity qualifiers, exclusions and notes in the quoted row.","evidenceIds":["e1"]}],"limitations":["Draft reading of archived CLP consolidated Dutch text of 1 July 2026; package rq-928b7e43351301354e4d1b815e109d95. Verify authentic publication, amendments, referenced annexes, table geometry and applicable notes.","Annex VI entries are not Article 62 despite inherited index labels. No automatic mixture classification, workplace exposure limit, permission to use a substance, or executable rule. Verify precise substance identity, product-specific safety data sheets, separate restrictions and role. Empty arrays do not establish absence of conditions or exceptions."]}
```

## lk-6f5f8594-9a7a-4e16-a4cf-000000000002

- inputSha256: `8ac6636a302667c30e196589eb3bcf81bb3d6567acf181267b3f887975c2f00c`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-d7d0c19e82d84893d7ec086d (context), eu-clp-regulation-1272-2008/p-77162c2f852fa4276dc7b85b (cited), eu-clp-regulation-1272-2008/p-23fe088294906c4aaf26fd87 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-6f5f8594-9a7a-4e16-a4cf-000000000002","kind":"definition","title":"CLP Annex VI: Lead sulfochromate yellow pigment (082-009-00-X)","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-77162c2f852fa4276dc7b85b","quote":"082-009-00-X | loodsulfochromaat geel; C.I. Pigment Yellow 34; [Deze stof staat beschreven in de Colour Index onder het Colour Index Constitution Number, C.I. 77603.] | 215-693-7 | 1344-37-2 | Carc. 1B Repr. 1A STOT RE 2 Aquatic Acute 1 Aquatic Chronic 1 | H350 H360Df H373** H400 H410 | GHS08 GHS09 Dgr | H350 H360Df H373** H410 | | | 1"}],"actor":{"text":"Substance classifier","evidenceIds":["e1"]},"action":{"text":"Identify the exact Annex VI entry 082-009-00-X for Lead sulfochromate yellow pigment and consider its archived classification column: Carc. 1B Repr. 1A STOT RE 2 Aquatic Acute 1 Aquatic Chronic 1. Match the entry description, identifiers and applicable notes before relying on the classification.","evidenceIds":["e1"]},"conditions":[{"text":"Only for the substance or group as defined by this particular entry; check any identity qualifiers, exclusions and notes in the quoted row.","evidenceIds":["e1"]}],"limitations":["Draft reading of archived CLP consolidated Dutch text of 1 July 2026; package rq-928b7e43351301354e4d1b815e109d95. Verify authentic publication, amendments, referenced annexes, table geometry and applicable notes.","Annex VI entries are not Article 62 despite inherited index labels. No automatic mixture classification, workplace exposure limit, permission to use a substance, or executable rule. Verify precise substance identity, product-specific safety data sheets, separate restrictions and role. Empty arrays do not establish absence of conditions or exceptions."]}
```

## lk-6f5f8594-9a7a-4e16-a4cf-000000000005

- inputSha256: `96841aa7ff1fed5f3b2ee5c3c3650e18d2a3c2bc3085c25a6f7cbeb3373d867c`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-417b290c31b0b1ec98d3c608 (context), eu-clp-regulation-1272-2008/p-6cea57926a7940808d1a7a9e (cited), eu-clp-regulation-1272-2008/p-632c54df0ae16bd915835b4f (context)

```json
{"schemaVersion":"1.1.0","id":"lk-6f5f8594-9a7a-4e16-a4cf-000000000005","kind":"definition","title":"CLP Annex VI: Hexabromocyclododecane (602-109-00-4)","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-6cea57926a7940808d1a7a9e","quote":"602-109-00-4 | hexabroomcyclododecaan [1] 1,2,5,6,9,10-hexabroomcyclododecaan [2] | 247-148-4 [1] 221-695-9[2] | 25637-99-4[1] 3194-55-6[2] | Repr. 2 Lact. | H361 H362 | GHS08 Wng | H361 H362"}],"actor":{"text":"Substance classifier","evidenceIds":["e1"]},"action":{"text":"Identify the exact Annex VI entry 602-109-00-4 for Hexabromocyclododecane and consider its archived classification column: Repr. 2 Lact.. Match the entry description, identifiers and applicable notes before relying on the classification.","evidenceIds":["e1"]},"conditions":[{"text":"Only for the substance or group as defined by this particular entry; check any identity qualifiers, exclusions and notes in the quoted row.","evidenceIds":["e1"]}],"limitations":["Draft reading of archived CLP consolidated Dutch text of 1 July 2026; package rq-928b7e43351301354e4d1b815e109d95. Verify authentic publication, amendments, referenced annexes, table geometry and applicable notes.","Annex VI entries are not Article 62 despite inherited index labels. No automatic mixture classification, workplace exposure limit, permission to use a substance, or executable rule. Verify precise substance identity, product-specific safety data sheets, separate restrictions and role. Empty arrays do not establish absence of conditions or exceptions."]}
```

## lk-6f5f8594-9a7a-4e16-a4cf-000000000006

- inputSha256: `78f23d29849f46626ee04ae22806bca65e53564d0093c7b62ba66574911f7e28`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-417b290c31b0b1ec98d3c608 (context), eu-clp-regulation-1272-2008/p-6cea57926a7940808d1a7a9e (cited), eu-clp-regulation-1272-2008/p-632c54df0ae16bd915835b4f (context)

```json
{"schemaVersion":"1.1.0","id":"lk-6f5f8594-9a7a-4e16-a4cf-000000000006","kind":"definition","title":"CLP Annex VI: Methanol (603-001-00-X)","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-6cea57926a7940808d1a7a9e","quote":"603-001-00-X | methanol | 200-659-6 | 67-56-1 | Flam. Liq. 2 Acute Tox. 3 * Acute Tox. 3 * Acute Tox. 3 * STOT SE 1 | H225 H331 H311 H301 H370 ** | GHS02 GHS06 GHS08 Dgr | H225 H331 H311 H301 H370 ** | | * STOT SE 1; H370: C≥10 % STOT SE 2; H371: 3 % ≤ C<10 %"}],"actor":{"text":"Substance classifier","evidenceIds":["e1"]},"action":{"text":"Identify the exact Annex VI entry 603-001-00-X for Methanol and consider its archived classification column: Flam. Liq. 2 Acute Tox. 3 * Acute Tox. 3 * Acute Tox. 3 * STOT SE 1. Match the entry description, identifiers and applicable notes before relying on the classification.","evidenceIds":["e1"]},"conditions":[{"text":"Only for the substance or group as defined by this particular entry; check any identity qualifiers, exclusions and notes in the quoted row.","evidenceIds":["e1"]}],"limitations":["Draft reading of archived CLP consolidated Dutch text of 1 July 2026; package rq-928b7e43351301354e4d1b815e109d95. Verify authentic publication, amendments, referenced annexes, table geometry and applicable notes.","Annex VI entries are not Article 62 despite inherited index labels. No automatic mixture classification, workplace exposure limit, permission to use a substance, or executable rule. Verify precise substance identity, product-specific safety data sheets, separate restrictions and role. Empty arrays do not establish absence of conditions or exceptions."]}
```

## lk-6f5f8594-9a7a-4e16-a4cf-000000000011

- inputSha256: `3cf42533dfb958445d11750fbb6b374cf4c7c46a08731fa72f55e8526dcba6c3`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-a754d0696ddf18e32dc23463 (context), eu-clp-regulation-1272-2008/p-8f66e88a38b87ccfaa33a82d (cited), eu-clp-regulation-1272-2008/p-918344d1e1052b16c654f146 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-6f5f8594-9a7a-4e16-a4cf-000000000011","kind":"definition","title":"CLP Annex VI: Glycidyl methacrylate (607-123-00-4)","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-8f66e88a38b87ccfaa33a82d","quote":"607-123-00-4 | 2,3-epoxypropylmethacrylaat; glycidylmethacrylaat | 203-441-9 | 106-91-2 | Carc. 1B Muta. 2 Repr. 1B Acute Tox. 3 Acute Tox. 4 STOT SE 3 STOT RE 1 Eye Dam. 1 Skin Corr. 1C Skin Sens. 1 | H350 H341 H360F H311 H302 H335 H372 (luchtwegen) (inademing) H318 H314 H317 | GHS08 GHS06 GHS05 Dgr | H350 H341 H360F H311 H302 H335 H372 (luchtwegen) (inademing) H314 H317 | | | D"}],"actor":{"text":"Substance classifier","evidenceIds":["e1"]},"action":{"text":"Identify the exact Annex VI entry 607-123-00-4 for Glycidyl methacrylate and consider its archived classification column: Carc. 1B Muta. 2 Repr. 1B Acute Tox. 3 Acute Tox. 4 STOT SE 3 STOT RE 1 Eye Dam. 1 Skin Corr. 1C Skin Sens. 1. Match the entry description, identifiers and applicable notes before relying on the classification.","evidenceIds":["e1"]},"conditions":[{"text":"Only for the substance or group as defined by this particular entry; check any identity qualifiers, exclusions and notes in the quoted row.","evidenceIds":["e1"]}],"limitations":["Draft reading of archived CLP consolidated Dutch text of 1 July 2026; package rq-928b7e43351301354e4d1b815e109d95. Verify authentic publication, amendments, referenced annexes, table geometry and applicable notes.","Annex VI entries are not Article 62 despite inherited index labels. No automatic mixture classification, workplace exposure limit, permission to use a substance, or executable rule. Verify precise substance identity, product-specific safety data sheets, separate restrictions and role. Empty arrays do not establish absence of conditions or exceptions."]}
```

## lk-6f5f8594-9a7a-4e16-a4cf-000000000018

- inputSha256: `c4371b15ec2345f114728e9fa3e00ab0fa3de5956ed5027aa5ac1481cc00e56d`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-fb987be49ca8c05e27a9e124 (context), eu-clp-regulation-1272-2008/p-330a43472ee619578e11ded9 (cited), eu-clp-regulation-1272-2008/p-79f7772af4076829865cf708 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-6f5f8594-9a7a-4e16-a4cf-000000000018","kind":"definition","title":"CLP Annex VI: Ethylenediamine (612-006-00-6)","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-330a43472ee619578e11ded9","quote":"612-006-00-6 | ethyleendiamine; 1,2-diaminoëthaan | 203-468-6 | 107-15-3 | Flam. Liq. 3 Acute Tox. 4 * Acute Tox. 4 * Skin Corr. 1B Resp. Sens. 1 Skin Sens. 1 | H226 H312 H302 H314 H334 H317 | GHS02 GHS08 GHS05 GHS07 Dgr | H226 H312 H302 H314 H334 H317"}],"actor":{"text":"Substance classifier","evidenceIds":["e1"]},"action":{"text":"Identify the exact Annex VI entry 612-006-00-6 for Ethylenediamine and consider its archived classification column: Flam. Liq. 3 Acute Tox. 4 * Acute Tox. 4 * Skin Corr. 1B Resp. Sens. 1 Skin Sens. 1. Match the entry description, identifiers and applicable notes before relying on the classification.","evidenceIds":["e1"]},"conditions":[{"text":"Only for the substance or group as defined by this particular entry; check any identity qualifiers, exclusions and notes in the quoted row.","evidenceIds":["e1"]}],"limitations":["Draft reading of archived CLP consolidated Dutch text of 1 July 2026; package rq-928b7e43351301354e4d1b815e109d95. Verify authentic publication, amendments, referenced annexes, table geometry and applicable notes.","Annex VI entries are not Article 62 despite inherited index labels. No automatic mixture classification, workplace exposure limit, permission to use a substance, or executable rule. Verify precise substance identity, product-specific safety data sheets, separate restrictions and role. Empty arrays do not establish absence of conditions or exceptions."]}
```

## lk-6f5f8594-9a7a-4e16-a4cf-000000000023

- inputSha256: `48c27bb217bd51a552aa26ad432e4e45decc560e837bbbbd3591c63179a76073`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-b148c6b7779ee0d9efefa74b (context), eu-clp-regulation-1272-2008/p-ff5ec70f5fd825186d0da513 (cited), eu-clp-regulation-1272-2008/p-600ea3beb8af4effb58c8811 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-6f5f8594-9a7a-4e16-a4cf-000000000023","kind":"definition","title":"CLP Annex VI: Isophoronediamine (612-067-00-9)","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-ff5ec70f5fd825186d0da513","quote":"612-067-00-9 | 3-aminomethyl-3,5,5-trimethylcyclohexylamine | 220-666-8 | 2855-13-2 | Acute Tox. 4 Skin Corr. 1B Eye Dam. 1 Skin Sens. 1A | H302 H314 H318 H317 | GHS05 GHS07 Dgr | H302 H314 H317 | | oraal: ATE = 1 030 mg/kg lichaamsgewicht Skin Sens. 1A; H317: C ≥ 0,001 %"}],"actor":{"text":"Substance classifier","evidenceIds":["e1"]},"action":{"text":"Identify the exact Annex VI entry 612-067-00-9 for Isophoronediamine and consider its archived classification column: Acute Tox. 4 Skin Corr. 1B Eye Dam. 1 Skin Sens. 1A. Match the entry description, identifiers and applicable notes before relying on the classification.","evidenceIds":["e1"]},"conditions":[{"text":"Only for the substance or group as defined by this particular entry; check any identity qualifiers, exclusions and notes in the quoted row.","evidenceIds":["e1"]}],"limitations":["Draft reading of archived CLP consolidated Dutch text of 1 July 2026; package rq-928b7e43351301354e4d1b815e109d95. Verify authentic publication, amendments, referenced annexes, table geometry and applicable notes.","Annex VI entries are not Article 62 despite inherited index labels. No automatic mixture classification, workplace exposure limit, permission to use a substance, or executable rule. Verify precise substance identity, product-specific safety data sheets, separate restrictions and role. Empty arrays do not establish absence of conditions or exceptions."]}
```

## lk-6f5f8594-9a7a-4e16-a4cf-000000000024

- inputSha256: `5e7c8a38df84fadeb9a1813b763bafa0314ab6f410659f9df7e7152600570ad5`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-94ce94e870db7869295a5c0b (context), eu-clp-regulation-1272-2008/p-263771f7a993e4b22c7c20a6 (cited), eu-clp-regulation-1272-2008/p-771e4eb23667a61a8fc17685 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-6f5f8594-9a7a-4e16-a4cf-000000000024","kind":"definition","title":"CLP Annex VI: Morpholine (613-028-00-9)","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-263771f7a993e4b22c7c20a6","quote":"613-028-00-9 | morfoline | 203-815-1 | 110-91-8 | Flam. Liq. 3 Acute Tox. 4 * Acute Tox. 4 * Acute Tox. 4 * Skin Corr. 1B | H226 H332 H312 H302 H314 | GHS02 GHS05 GHS07 Dg | H226 H332 H312 H302 H314"}],"actor":{"text":"Substance classifier","evidenceIds":["e1"]},"action":{"text":"Identify the exact Annex VI entry 613-028-00-9 for Morpholine and consider its archived classification column: Flam. Liq. 3 Acute Tox. 4 * Acute Tox. 4 * Acute Tox. 4 * Skin Corr. 1B. Match the entry description, identifiers and applicable notes before relying on the classification.","evidenceIds":["e1"]},"conditions":[{"text":"Only for the substance or group as defined by this particular entry; check any identity qualifiers, exclusions and notes in the quoted row.","evidenceIds":["e1"]}],"limitations":["Draft reading of archived CLP consolidated Dutch text of 1 July 2026; package rq-928b7e43351301354e4d1b815e109d95. Verify authentic publication, amendments, referenced annexes, table geometry and applicable notes.","Annex VI entries are not Article 62 despite inherited index labels. No automatic mixture classification, workplace exposure limit, permission to use a substance, or executable rule. Verify precise substance identity, product-specific safety data sheets, separate restrictions and role. Empty arrays do not establish absence of conditions or exceptions."]}
```

## lk-6f5f8594-9a7a-4e16-a4cf-000000000027

- inputSha256: `ac24514cc86d3d4fdbc2d7c3950ea8e74789d132f3953ce950100a0c80e9e5c0`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-e8be4534fe6ce0b48be67c07 (context), eu-clp-regulation-1272-2008/p-989f0445580c5d2358f7be1b (cited), eu-clp-regulation-1272-2008/p-0eff35322a56eebebc2acec2 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-6f5f8594-9a7a-4e16-a4cf-000000000027","kind":"definition","title":"CLP Annex VI: Methylenediphenyl diisocyanate entries (615-005-00-9)","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-989f0445580c5d2358f7be1b","quote":"615-005-00-9 | 4,4'-methyleendifenyldiisocyanaat; difenylmethaan-4,4'-diisocyanaat; [1] 2,2'-methyleendifenyldiisocyanaat; difenylmethaan-2,2'-diisocyanaat; [2] o-(p-isocyanatobenzyl)fenylisocyanaat; difenylmethaan-2,4'-diisocyanaat; [3] methyleendifenyldiisocyanaat [4] | 202-966-0 [1] 219-799-4 [2] 227-534-9 [3] 247-714-0 [4] | 101-68-8 [1] 2536-05-2 [2] 5873-54-1 [3] 26447-40-5 [4] | Carc. 2 Acute Tox. 4 * STOT RE 2 * Eye Irrit. 2 STOT SE 3 Skin Irrit. 2 Resp. Sens. 1 Skin Sens. 1 | H351 H332 H373** H319 H335 H315 H334 H317 | GHS08 GHS07 Dgr | H351 H332 H373** H319 H335 H315 H334 H317 | | Eye Irrit. 2; H319: C ≥ 5 % Skin Irrit. 2; H315: C ≥ 5 % Resp. Sens. 1; H334: C ≥ 0,1 % STOT SE 3; H335: C ≥ 5 % | C2"}],"actor":{"text":"Substance classifier","evidenceIds":["e1"]},"action":{"text":"Identify the exact Annex VI entry 615-005-00-9 for Methylenediphenyl diisocyanate entries and consider its archived classification column: Carc. 2 Acute Tox. 4 * STOT RE 2 * Eye Irrit. 2 STOT SE 3 Skin Irrit. 2 Resp. Sens. 1 Skin Sens. 1. Match the entry description, identifiers and applicable notes before relying on the classification.","evidenceIds":["e1"]},"conditions":[{"text":"Only for the substance or group as defined by this particular entry; check any identity qualifiers, exclusions and notes in the quoted row.","evidenceIds":["e1"]}],"limitations":["Draft reading of archived CLP consolidated Dutch text of 1 July 2026; package rq-928b7e43351301354e4d1b815e109d95. Verify authentic publication, amendments, referenced annexes, table geometry and applicable notes.","Annex VI entries are not Article 62 despite inherited index labels. No automatic mixture classification, workplace exposure limit, permission to use a substance, or executable rule. Verify precise substance identity, product-specific safety data sheets, separate restrictions and role. Empty arrays do not establish absence of conditions or exceptions."]}
```

## lk-6f5f8594-9a7a-4e16-a4cf-000000000029

- inputSha256: `efcf8b901a3431673d9d359291e42e5c954204557542f9883adeb927e5f37437`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-e8be4534fe6ce0b48be67c07 (context), eu-clp-regulation-1272-2008/p-989f0445580c5d2358f7be1b (cited), eu-clp-regulation-1272-2008/p-0eff35322a56eebebc2acec2 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-6f5f8594-9a7a-4e16-a4cf-000000000029","kind":"definition","title":"CLP Annex VI: Hexamethylene diisocyanate (615-011-00-1)","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-989f0445580c5d2358f7be1b","quote":"615-011-00-1 | hexamethyleen-diisocyanaat | 212-485-8 | 822-06-0 | Acute Tox. 3 * Eye Irrit. 2 STOT SE 3 Skin Irrit. 2 Resp. Sens. 1 Skin Sens. 1 | H331 H319 H335 H315 H334 H317 | GHS06 GHS08 Dgr | H331 H319 H335 H315 H334 H317 | | * Resp. Sens. 1; H334: C ≥ 0,5 % Skin Sens. 1; H317: C ≥0,5 % | 2"}],"actor":{"text":"Substance classifier","evidenceIds":["e1"]},"action":{"text":"Identify the exact Annex VI entry 615-011-00-1 for Hexamethylene diisocyanate and consider its archived classification column: Acute Tox. 3 * Eye Irrit. 2 STOT SE 3 Skin Irrit. 2 Resp. Sens. 1 Skin Sens. 1. Match the entry description, identifiers and applicable notes before relying on the classification.","evidenceIds":["e1"]},"conditions":[{"text":"Only for the substance or group as defined by this particular entry; check any identity qualifiers, exclusions and notes in the quoted row.","evidenceIds":["e1"]}],"limitations":["Draft reading of archived CLP consolidated Dutch text of 1 July 2026; package rq-928b7e43351301354e4d1b815e109d95. Verify authentic publication, amendments, referenced annexes, table geometry and applicable notes.","Annex VI entries are not Article 62 despite inherited index labels. No automatic mixture classification, workplace exposure limit, permission to use a substance, or executable rule. Verify precise substance identity, product-specific safety data sheets, separate restrictions and role. Empty arrays do not establish absence of conditions or exceptions."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### eu-clp-regulation-1272-2008 p-d7d0c19e82d84893d7ec086d (context by lk-6f5f8594-9a7a-4e16-a4cf-000000000001, lk-6f5f8594-9a7a-4e16-a4cf-000000000002)

```text
078-004-00-7 | dikaliumtetrachloroplatinaat | 233-050-9 | 10025-99-7 | Acute Tox. 3 * Skin Irrit. 2 Eye Dam. 1 Resp. Sens. 1 Skin Sens. 1 | H301 H315 H318 H334 H317 | GHS06 GHS05 GHS08 Dgr | H301 H315 H318 H334 H317
078-005-00-2 | hexachloroplatinaten, tenzij elders in deze bijlage vermeld | — | — | Acute Tox. 3 * Eye Dam. 1 Resp. Sens. 1 Skin Sens. 1 | H301 H318 H334 H317 | GHS06 GHS05 GHS08 Dgr | H301 H318 H334 H317 | | | A
078-006-00-8 | dinatriumhexachloroplatinaat | 240-983-5 | 16923-58-3 | Acute Tox. 3 * Eye Dam. 1 Resp. Sens. 1 Skin Sens. 1 | H301 H318 H334 H317 | GHS06 GHS05 GHS08 Dgr | H301 H318 H334 H317
078-007-00-3 | dikaliumhexachloroplatinaat | 240-979-3 | 16921-30-5 | Acute Tox. 3 * Eye Dam. 1 Resp. Sens. 1 Skin Sens. 1 | H301 H318 H334 H317 | GHS06 GHS05 GHS08 Dgr | H301 H318 H334 H317
078-008-00-9 | diammoniumhexachloroplatinaat | 240-973-0 | 16919-58-7 | Acute Tox. 3 * Eye Dam. 1 Resp. Sens. 1 Skin Sens. 1 | H301 H318 H334 H317 | GHS06 GHS05 GHS08 Dgr | H301 H318 H334 H317
078-009-00-4 | hexachloroplatinazuur | 241-010-7 | 16941-12-1 | Acute Tox. 3 * Skin Corr. 1B Resp. Sens. 1 Skin Sens. 1 | H301 H314 H334 H317 | GHS06 GHS05 GHS08 Dgr | H301 H314 H334 H317
078-010-00-X | tetraämmineplatina(II)- waterstofcarbonaat | 426-730-3 | 123439-82-7 | Acute Tox. 4 * Eye Dam. 1 Aquatic Chronic 3 | H302 H318 H412 | GHS05 GHS07 Dgr | H302 H318 H412
078-011-00-5 | hydroxydisulfitoplatina(II)zuur | 423-310-1 | 61420-92-6 | Acute Tox. 4 * STOT RE 2 * Skin Corr. 1A Resp. Sens. 1 Skin Sens. 1 Aquatic Chronic 3 | H302 H373 H314 H334 H317 H412 | GHS05 GHS08 GHS07 Dgr | H302 H373 H314 H334 H317 H412
078-012-00-0 | platina(IV)nitraat/salpeterzuuroplossing | 432-400-1 | — | Skin Corr. 1A Aquatic Acute 1 Aquatic Chronic 1 | H314 H400 H410 | GHS05 GHS09 Dgr | H314 H410
080-001-00-0 | kwik | 231-106-7 | 7439-97-6 | Repr. 1B Acute Tox. 2 * STOT RE 1 Aquatic Acute 1 Aquatic Chronic 1 | H360D*** H330 H372** H400 H410 | GHS06 GHS08 GHS09 Dgr | H360D*** H330 H372** H410
080-002-00-6 | anorganische kwikverbindingen met uitzondering van kwik(II)sulfide, tenzij elders in deze bijlage vermeld | — | — | Acute Tox. 2 * Acute Tox. 1 Acute Tox. 2 * STOT RE 2 * Aquatic Acute 1 Aquatic Chronic 1 | H330 H310 H300 H373 ** H400 H410 | GHS06 GHS08 GHS09 Dgr | H330 H310 H300 H373 ** H410 | | * STOT RE 2; H373: C ≥ 0,1 % | A1
080-003-00-1 | dikwikdichloride; kwik(I)chloride; calomel | 233-307-5 | 10112-91-1 | Acute Tox. 4 * Eye Irrit. 2 STOT SE 3 Skin Irrit. 2 Aquatic Acute 1 Aquatic Chronic 1 | H302 H319 H335 H315 H400 H410 | GHS07 GHS09 Wng | H302 H319 H335 H315 H410
080-004-00-7 | organische kwikverbindingen, tenzij elders in deze bijlage vermeld | — | — | Acute Tox. 2 * Acute Tox. 1 Acute Tox. 2 * STOT RE 2 * Aquatic Acute 1 Aquatic Chronic 1 | H330 H310 H300 H373 ** H400 H410 | GHS06 GHS08 GHS09 Dgr | H330 H310 H300 H373 ** H410 | | * STOT RE 2; H373: C ≥0,1 % | A1
080-005-00-2 | kwikdifulminaat; kwik(II)fulminaat; kwikfulminaat; knalkwik; slagkwik | 211-057-8 | 628-86-4 | Unst. Expl. Acute Tox. 3 * Acute Tox. 3 * Acute Tox. 3 * STOT RE 2 * Aquatic Acute 1 Aquatic Chronic 1 | H200 H331 H311 H301 H373 ** H400 H410 | GHS01 GHS06 GHS08 GHS09 Dgr | H200 H331 H311 H301 H373 ** H400 H410
080-005-01-X | kwikdifulminaat; kwik(II)fulminaat; kwikfulminaat; knalkwik; slagkwik [≥ 20 % flegmatisator] | 211-057-8 | 628-86-4 | Expl. 1.1 Acute Tox. 3 * Acute Tox. 3 * Acute Tox. 3 * STOT RE 2 * Aquatic Acute 1 Aquatic Chronic 1 | H201 H331 H311 H301 H373 ** H400 H410 | GHS01 GHS06 GHS08 GHS09 Dgr | H201 H331 H311 H301 H373 ** H400 H410
080-006-00-8 | dikwikdicyanideoxide; kwikoxycyanide | 215-629-8 | 1335-31-5 | Expl. 1.1 Acute Tox. 3 * Acute Tox. 3 * Acute Tox. 3 * STOT RE 2 Aquatic Acute 1 Aquatic Chronic 1 | H201 H331 H311 H301 H373** H400 H410 | GHS01 GHS06 GHS08 GHS09 Dgr | H201 H331 H311 H301 H373** H410
080-007-00-3 | dimethylkwik; [1] diëthylkwik [2] | 209-805-3 [1] 211-000-7 [2] | 593-74-8 [1] 627-44-1 [2] | Acute Tox. 2 * Acute Tox. 1 Acute Tox. 2 * STOT RE 2 * Aquatic Acute 1 Aquatic Chronic 1 | H330 H310 H300 H373 ** H400 H410 | GHS06 GHS08 GHS09 Dgr | H330 H310 H300 H373 ** H410 | | * STOT RE 2; H373: C ≥0,05 % | 1
080-008-00-9 | fenylkwiknitraat; [1] fenylkwikhydroxide; [2] basisch fenylkwiknitraat [3] | 200-242-9 [1] 202-866-7 [2] -[3] | 55-68-5 [1] 100-57-2 [2] 8003-05-2 [3] | Acute Tox. 3 * STOT RE 1 Skin Corr. 1B Aquatic Acute 1 Aquatic Chronic 1 | H301 H372 ** H314 H400 H410 | GHS06 GHS08 GHS05 GHS09 Dgr | H301 H372 ** H314 H410
080-009-00-4 | 2-methoxyethylkwikchloride | 204-659-7 | 123-88-6 | Acute Tox. 3 * STOT RE 1 Skin Corr. 1B Aquatic Acute 1 Aquatic Chronic 1 | H301 H372 ** H314 H400 H410 | GHS06 GHS08 GHS05 GHS09 Dgr | H301 H372 ** H314 H410
080-010-00-X | kwikdichloride; kwik(II)chloride | 231-299-8 | 7487-94-7 | Muta. 2 Repr. 2 Acute Tox. 2 * STOT RE 1 Skin Corr. 1B Aquatic Acute 1 Aquatic Chronic 1 | H341 H361f*** H300 H372** H314 H400 H410 | GHS06 GHS05 GHS08 GHS09 Dgr | H341 H361f*** H300 H372** H314 H410
```

### eu-clp-regulation-1272-2008 p-77162c2f852fa4276dc7b85b (cited by lk-6f5f8594-9a7a-4e16-a4cf-000000000001, lk-6f5f8594-9a7a-4e16-a4cf-000000000002)

```text
080-011-00-5 | fenylkwikacetaat | 200-532-5 | 62-38-4 | Acute Tox. 3 * STOT RE 1 Skin Corr. 1B Aquatic Acute 1 Aquatic Chronic 1 | H301 H372 ** H314 H400 H410 | GHS06 GHS08 GHS05 GHS09 Dgr | H301 H372 ** H314 H410
▼M22
080-012-00-0 | methylkwikchloride | 204-064-2 | 115-09-3 | Carc. 2 Repr. 1A Lact. Acute Tox. 2 Acute Tox. 2 Acute Tox. 2 STOT RE 1 Aquatic Acute 1 Aquatic Chronic 1 | H351 H360Df H362 H330 H310 H300 H372 (zenuwstelsel, nieren) H400 H410 | GHS08 GHS06 GHS09 Dgr | H351 H360Df H362 H330 H310 H300 H372 (zenuwstelsel, nieren) H410 | | inademing: ATE = 0,05 mg/l (stofdeeltjes of nevel) via de huid: ATE = 50 mg/kg lichaamsgewicht oraal: ATE = 5 mg/kg lichaamsgewicht | 1
▼M16
081-001-00-3 | thallium | 231-138-1 | 7440-28-0 | Acute Tox. 2 * Acute Tox. 2 * STOT RE 2 * Aquatic Chronic 4 | H330 H300 H373 ** H413 | GHS06 GHS08 Dgr | H330 H300 H373 ** H413
081-002-00-9 | thalliumverbindingen, tenzij elders in deze bijlage vermeld | — | — | Acute Tox. 2 * Acute Tox. 2 * STOT RE 2 * Aquatic Chronic 2 | H330 H300 H373 ** H411 | GHS06 GHS08 GHS09 Dgr | H330 H300 H373 ** H411 | | | A
081-003-00-4 | dithalliumsulfaat; thalliumsulfaat | 231-201-3 | 7446-18-6 | Acute Tox. 2 * STOT RE 1 Skin Irrit. 2 Aquatic Chronic 2 | H300 H372 ** H315 H411 | GHS06 GHS08 GHS09 Dgr | H300 H372 ** H315 H411
082-001-00-6 | loodverbindingen, tenzij elders in deze bijlage vermeld | — | — | Repr. 1A Acute Tox. 4 * Acute Tox. 4 * STOT RE 2 * Aquatic Acute 1 Aquatic Chronic 1 | H360Df H332 H302 H373 ** H400 H410 | GHS08 GHS07 GHS09 Dgr | H360Df H332 H302 H373 ** H410 | | Repr.2 H361f: C ≥ 2,5 % * STOT RE 2; H373: C ≥0,5 % | A1
082-002-00-1 | loodalkylen | — | — | Repr. 1A Acute Tox. 2 * Acute Tox. 1 Acute Tox. 2 * STOT RE 2 * Aquatic Acute 1 Aquatic Chronic 1 | H360Df H330 H310 H300 H373 ** H400 H410 | GHS06 GHS08 GHS09 Dgr | H360Df H330 H310 H300 H373 ** H410 | | Repr.1A; H360D: C≥ 0,1 % * STOT RE 2; H373: C ≥0,05 % | A1
082-003-00-7 | looddiazide; loodazide | 236-542-1 | 13424-46-9 | Unst. Expl. Repr. 1A Acute Tox. 4 * Acute Tox. 4 * STOT RE 2 * Aquatic Acute 1 Aquatic Chronic 1 | H200 H360Df H332 H302 H373 ** H400 H410 | GHS01 GHS08 GHS07 GHS09 Dgr | H200 H360Df H332 H302 H373 ** H410 | | | 1
082-003-01-4 | looddiazide; loodazide [≥ 20 % flegmatisator] | 236-542-1 | 13424-46-9 | Expl. 1.1 Repr. 1A Acute Tox. 4 * Acute Tox. 4 * STOT RE 2 * Aquatic Acute 1 Aquatic Chronic 1 | H201 H360Df H332 H302 H373 ** H400 H410 | GHS01 GHS08 GHS07 GHS09 Dgr | H201 H360Df H332 H302 H373 ** H410 | | | 1
082-004-00-2 | loodchromaat | 231-846-0 | 7758-97-6 | Carc. 1B Repr. 1A STOT RE 2 Aquatic Acute 1 Aquatic Chronic 1 | H350 H360Df H373** H400 H410 | GHS08 GHS09 Dgr | H350 H360Df H373** H410 | | | 1
082-005-00-8 | looddi(acetaat) | 206-104-4 | 301-04-2 | Repr. 1A STOT RE 2 * Aquatic Acute 1 Aquatic Chronic 1 | H360Df H373 ** H400 H410 | GHS08 GHS09 Dgr | H360Df H373 ** H410 | | | 1
082-006-00-3 | triloodbis(orthofosfaat) | 231-205-5 | 7446-27-7 | Repr. 1A STOT RE 2 * Aquatic Acute 1 Aquatic Chronic 1 | H360Df H373 ** H400 H410 | GHS08 GHS09 Dgr | H360Df H373 ** H410 | | | 1
082-007-00-9 | loodacetaat, basisch | 215-630-3 | 1335-32-6 | Carc. 2 Repr. 1A STOT RE 2 * Aquatic Acute 1 Aquatic Chronic 1 | H351 H360Df H373 ** H400 H410 | GHS08 GHS09 Dgr | H351 H360Df H373 ** H410 | | | 1
082-008-00-4 | lood(II)methaansulfonaat | 401-750-5 | 17570-76-2 | Repr. 1A Acute Tox. 4 * Acute Tox. 4 * STOT RE 2 * Skin Irrit. 2 Eye Dam. 1 | H360Df H332 H302 H373 ** H315 H318 | GHS08 GHS05 GHS07 Dgr | H360Df H332 H302 H373 ** H315 H318 | | | 1
082-009-00-X | loodsulfochromaat geel; C.I. Pigment Yellow 34; [Deze stof staat beschreven in de Colour Index onder het Colour Index Constitution Number, C.I. 77603.] | 215-693-7 | 1344-37-2 | Carc. 1B Repr. 1A STOT RE 2 Aquatic Acute 1 Aquatic Chronic 1 | H350 H360Df H373** H400 H410 | GHS08 GHS09 Dgr | H350 H360Df H373** H410 | | | 1
082-010-00-5 | loodchromaatmolybdaatsulfaat rood; C.I. Pigment Red 104; [Deze stof staat beschreven in de Colour Index onder het Colour Index Constitution Number, C.I. 77605.] | 235-759-9 | 12656-85-8 | Carc. 1B Repr. 1A STOT RE 2 Aquatic Acute 1 Aquatic Chronic 1 | H350 H360Df H373** H400 H410 | GHS08 GHS09 Dgr | H350 H360Df H373** H410 | | | 1
082-011-00-0 | lood(II)waterstofarsenaat | 232-064-2 | 7784-40-9 | Carc. 1A Repr. 1A Acute Tox. 3 * Acute Tox. 3 * STOT RE 2 * Aquatic Acute 1 Aquatic Chronic 1 | H350 H360Df H331 H301 H373 ** H400 H410 | GHS06 GHS08 GHS09 Dgr | H350 H360Df H331 H301 H373 ** H410 | | | 1
082-012-00-6 | bromide/chloride/fluoride/jodide van barium/calcium/cesium/lood/samarium/strontium, europium-gedoteerd | 431-780-4 | 199876-46-5 | Acute Tox. 4 * STOT RE 2 * Aquatic Chronic 2 | H302 H373** H411 | GHS08 GHS07 GHS09 Wng | H302 H373** H411
```

### eu-clp-regulation-1272-2008 p-23fe088294906c4aaf26fd87 (context by lk-6f5f8594-9a7a-4e16-a4cf-000000000001, lk-6f5f8594-9a7a-4e16-a4cf-000000000002)

```text
▼M35
082-013-00-1 | loodpoeder; [deeltjesdiameter < 1 mm] | 231-100-4 | 7439-92-1 | Repr. 1A Lact. Aquatic Acute 1 Aquatic Chronic 1 | H360FD H362 H400 H410 | GHS08 GHS09 Dgr | H360FD H362 H410 | | Repr. 1A; H360D: C ≥ 0,03 % M = 10 M = 100
082-014-00-7 | massief lood: [deeltjesdiameter ≥ 1 mm] | 231-100-4 | 7439-92-1 | Repr. 1A Lact. Aquatic Chronic 1 | H360FD H362 H410 | GHS08 GHS09 Dgr | H360FD H362 H410 | | M = 10
▼M16
092-001-00-8 | uraan | 231-170-6 | 7440-61-1 | Acute Tox. 2 * Acute Tox. 2 * STOT RE 2 * Aquatic Chronic 4 | H330 H300 H373 ** H413 | GHS06 GHS08 Dgr | H330 H300 H373 ** H413
092-002-00-3 | uraanverbindingen, tenzij elders in deze bijlage vermeld | — | — | Acute Tox. 2 * Acute Tox. 2 * STOT RE 2 Aquatic Chronic 2 | H330 H300 H373** H411 | GHS06 GHS08 GHS09 Dgr | H330 H300 H373** H411 | | | A
601-001-00-4 | methaan | 200-812-7 | 74-82-8 | Flam. Gas 1 Press. Gas | H220 | GHS02 GHS04 Dgr | H220 | | | U
601-002-00-X | ethaan | 200-814-8 | 74-84-0 | Flam. Gas 1 Press. Gas | H220 | GHS02 GHS04 Dgr | H220 | | | U
601-003-00-5 | propaan | 200-827-9 | 74-98-6 | Flam. Gas 1 Press. Gas | H220 | GHS02 GHS04 Dgr | H220 | | | U
601-004-00-0 | butaan; [1] en isobutaan [2] | 203-448-7 [1] 200-857-2 [2] | 106-97-8 [1] 75-28-5 [2] | Flam. Gas 1 Press. Gas | H220 | GHS02 GHS04 Dgr | H220 | | | C U
601-004-01-8 | butaan (met ≥ 0,1 % butadieen (203-450-8)); [1] isobutaan (met ≥ 0,1 % butadieen (203-450-8)) [2] | 203-448-7 [1] 200-857-2 [2] | 106-97-8 [1] 75-28-5 [2] | Flam. Gas 1 Press. Gas Carc. 1A Muta. 1B | H220 H350 H340 | GHS02 GHS04 GHS08 Dgr | H220 H350 H340 | | | C S U
601-005-00-6 | 2,2-dimethylpropaan; neopentaan | 207-343-7 | 463-82-1 | Flam. Gas 1 Press. Gas Aquatic Chronic 2 | H220 H411 | GHS02 GHS04 GHS09 Dgr | H220 H411 | | | U
601-006-00-1 | pentaan | 203-692-4 | 109-66-0 | Flam. Liq. 2 Asp. Tox. 1 STOT SE 3 Aquatic Chronic 2 | H225 H304 H336 H411 | GHS02 GHS08 GHS07 GHS09 Dgr | H225 H304 H336 H411 | EUH066 | | C
601-007-00-7 | hexaan (met < 5 % n-hexaan (203-777-6)); 2-methylpentaan; [1] 3-methylpentaan; [2] 2,2-dimethylbutaan; [3] 2,3-dimethylbutaan [4] | 203-523-4 [1] 202-481-4 [2] 200-906-8 [3] 201-193-6 [4] | 107-83-5 [1] 96-14-0 [2] 75-83-2 [3] 79-29-8 [4] | Flam. Liq. 2 Asp. Tox. 1 Skin Irrit. 2 STOT SE 3 Aquatic Chronic 2 | H225 H304 H315 H336 H411 | GHS02 GHS08 GHS07 GHS09 Dgr | H225 H304 H315 H336 H411 | | | C
601-008-00-2 | heptaan; n-heptaan; [1] 2,4-dimethylpentaan; [2] 2,2,3-trimethylbutaan; [3] 3,3-dimethylpentaan; [4] 2,3-dimethylpentaan; [5] 3-methylhexaan; [6] 2,2-dimethylpentaan; [7] 2-methylhexaan; [8] 3-ethylpentaan; [9] isoheptaan; [10] | 205-563-8 [1] 203-548-0 [2] 207-346-3 [3] 209-230-8 [4] 209-280-0 [5] 209-643-3 [6] 209-680-5 [7] 209-730-6 [8] 210-529-0 [9] 250-610-8 [10] | 142-82-5 [1] 108-08-7 [2] 464-06-2 [3] 562-49-2 [4] 565-59-3 [5] 589-34-4 [6] 590-35-2 [7] 591-76-4 [8] 617-78-7 [9] 31394-54-4 [10] | Flam. Liq. 2 Asp. Tox. 1 Skin Irrit. 2 STOT SE 3 Aquatic Acute 1 Aquatic Chronic 1 | H225 H304 H315 H336 H400 H410 | GHS02 GHS08 GHS07 GHS09 Dgr | H225 H304 H315 H336 H410 | | | C
601-009-00-8 | octaan; n-octaan; [1] 2,2,4-trimethylpentaan; [2] 2,3,3-trimethylpentaan; [3] 3,3-dimethylhexaan; [4] 2,2,3-trimethylpentaan; [5] 2,3,4-trimethylpentaan; [6] 3,4-dimethylhexaan; [7] 2,3-dimethylhexaan; [8] 2,4-dimethylhexaan; [9] 4-methylheptaan; [10] 3-methylheptaan; [11] 2,2-dimethylhexaan; [12] 2,5-dimethylhexaan; [13] 2-methylheptaan; [14] 2,2,3,3-tetramethylbutaan; [15] 3-ethyl-2-methylpentaan; [16] 3-ethylhexaan; [17] 3-ethyl-3-methylpentaan; [18] isoöctaan; [19] | 203-892-1 [1] 208-759-1 [2] 209-207-2 [3] 209-243-9 [4] 209-266-4 [5] 209-292-6 [6] 209-504-7 [7] 209-547-1 [8] 209-649-6 [9] 209-650-1 [10] 209-660-6 [11] 209-689-4 [12] 209-745-8 [13] 209-747-9 [14] 209-855-6 [15] 210-187-2 [16] 210-621-0 [17] 213-923-0 [18] 247-861-0 [19] | 111-65-9 [1] 540-84-1 [2] 560-21-4 [3] 563-16-6 [4] 564-02-3 [5] 565-75-3 [6] 583-48-2 [7] 584-94-1 [8] 589-43-5 [9] 589-53-7 [10] 589-81-1 [11] 590-73-8 [12] 592-13-2 [13] 592-27-8 [14] 594-82-1 [15] 609-26-7 [16] 619-99-8 [17] 1067-08-9 [18] 26635-64-3 [19] | Flam. Liq. 2 Asp. Tox. 1 Skin Irrit. 2 STOT SE 3 Aquatic Acute 1 Aquatic Chronic 1 | H225 H304 H315 H336 H400 H410 | GHS02 GHS08 GHS07 GHS09 Dgr | H225 H304 H315 H336 H410 | | | C
601-010-00-3 | etheen | 200-815-3 | 74-85-1 | Flam. Gas 1 Press. Gas STOT SE 3 | H220 H336 | GHS02 GHS04 GHS07 Dgr | H220 H336 | | | U
601-011-00-9 | propeen; propyleen | 204-062-1 | 115-07-1 | Flam. Gas 1 Press. Gas | H220 | GHS02 GHS04 Dgr | H220 | | | U
601-012-00-4 | but-1-een; [1] buteen, mengsel van 1- en 2-isomeren; [2] 2-methylpropeen; [3] (Z)-but-2-een; [4] (E)-but-2-een [5] | 203-449-2 [1] 203-452-9 [2] 204-066-3 [3] 209-673-7 [4] 210-855-3 [5] | 106-98-9 [1] 107-01-7 [2] 115-11-7 [3] 590-18-1 [4] 624-64-6 [5] | Flam. Gas 1 Press. Gas | H220 | GHS02 GHS04 Dgr | H220 | | | C U
601-013-00-X | 1,3-butadieen; buta-1,3-dieen | 203-450-8 | 106-99-0 | Flam. Gas 1 Press. Gas Carc. 1A Muta. 1B | H220 H350 H340 | GHS02 GHS04 GHS08 Dgr | H220 H350 H340 | | | D U
```

### eu-clp-regulation-1272-2008 p-417b290c31b0b1ec98d3c608 (context by lk-6f5f8594-9a7a-4e16-a4cf-000000000005, lk-6f5f8594-9a7a-4e16-a4cf-000000000006)

```text
602-083-00-4 | difenylether, pentabroomderivaat; pentabroomdifenylether | 251-084-2 | 32534-81-9 | STOT RE 2 * Lact. Aquatic Acute 1 Aquatic Chronic 1 | H373 ** H362 H400 H410 | GHS08 GHS09 Wng | H373 ** H362 H410
602-084-00-X | 1,1-dichloor-1-fluorethaan | 404-080-1 | 1717-00-6 | Aquatic Chronic 3 Ozone 1 | H412 H420 | GHS07 Wng | H412 H420
602-085-00-5 | 2-broompropaan | 200-855-1 | 75-26-3 | Flam. Liq. 2 Repr. 1a STOT RE 2 * | H225 H360F *** H373 ** | GHS02 GHS08 Dgr | H225 H360F *** H373 ** | EUH066
602-086-00-0 | trifluorjoodmethaan; trifluormethyljodide | 219-014-5 | 2314-97-8 | Muta. 2 | H341 | GHS08 Wng | H341
602-087-00-6 | 1,2,4-trichloorbenzeen | 204-428-0 | 120-82-1 | Acute Tox. 4 * Skin Irrit. 2 Aquatic Acute 1 Aquatic Chronic 1 | H302 H315 H400 H410 | GHS07 GHS09 Wng | H302 H315 H410
602-088-00-1 | 2,3-dibroompropaan-1-ol; 2,3-dibroom-1-propanol | 202-480-9 | 96-13-9 | Carc. 1B Repr. 2 Acute Tox. 3 * Acute Tox. 4 * Acute Tox. 4 * Aquatic Chronic 3 | H350 H361f *** H311 H332 H302 H412 | GHS08 GHS07 Dgr | H350 H361f *** H311 H332 H302 H412
602-089-00-7 | 4-broom-2-chloorfluorbenzeen | 405-580-2 | 60811-21-4 | Acute Tox. 4 * Skin Irrit. 2 Aquatic Acute 1 Aquatic Chronic 1 | H302 H315 H400 H410 | GHS07 GHS09 Wng | H302 H315 H410
602-090-00-2 | 1-allyl-3-chloor-4-fluorbenzeen | 406-630-6 | 121626-73-1 | Skin Irrit. 2 Aquatic Chronic 2 | H315 H411 | GHS07 GHS09 Wng | H315 H411
602-091-00-8 | 1,3-dichloor-4-fluorbenzeen | 406-160-1 | 1435-48-9 | Acute Tox. 4 * STOT RE 2 * Skin Irrit. 2 | H302 H373 ** H315 H411 | GHS08 GHS07 Wng | H302 H373 ** H315 H411
602-092-00-3 | 1-broom-3,4,5-trifluorbenzeen | 418-480-9 | 138526-69-9 | Flam. Liq. 3 Carc. 2 Skin Irrit. 2 Eye Dam. 1 Aquatic Chronic 2 | H226 H351 H315 H318 H411 | GHS02 GHS08 GHS05 GHS09 Dgr | H226 H351 H315 H318 H411
602-093-00-9 | α, α,α,4-tetrachloortolueen; p-chloorbenzotrichloride | 226-009-1 | 5216-25-1 | Carc. 1B Repr. 2 STOT RE 1 Acute Tox. 4 * Acute Tox. 4 * STOT SE 3 Skin Irrit. 2 | H350 H361f *** H372 ** H312 H302 H335 H315 | GHS08 GHS07 Dgr | H350 H361f *** H372 ** H312 H302 H335 H315
602-094-00-4 | difenylether, octabroomderivaat | 251-087-9 | 32536-52-0 | Repr. 1B | H360Df | GHS08 Dgr | H360Df
602-095-00-X | alkanen, C14-17, chloor; chloorparaffines, C14-17 | 287-477-0 | 85535-85-9 | Lact. Aquatic Acute 1 Aquatic Chronic 1 | H362 H400 H410 | GHS09 Wng | H362 H410 | EUH066
602-096-00-5 | malachietgroen, hydrochloride [1]; malachietgroen, oxalaat [2] | 209-322-8 [1] 219-441-7 [2] | 569-64-2 [1] 2437-29-8 [2] | Repr. 2 Acute Tox. 4 * Eye Dam. 1 Aquatic Acute 1 Aquatic Chronic 1 | H361d *** H302 H318 H400 H410 | GHS08 GHS05 GHS07 GHS09 Dgr | H361d *** H302 H318 H410
602-097-00-0 | 1-broom-9-(4,4,5,5,5-pentafluorpentylthio)nonaan | 422-850-5 | 148757-89-5 | Skin Sens. 1 Aquatic Acute 1 Aquatic Chronic 1 | H317 H400 H410 | GHS07 GHS09 Wng | H317 H410
602-098-00-6 | 2-(3-broomfenoxy)tetrahydro-2H-pyran | 429-030-6 | 57999-49-2 | Skin Sens. 1 Aquatic Chronic 2 | H317 H411 | GHS07 GHS09 Wng | H317 H411
602-099-00-1 | 3-(4-fluorfenyl)-2-methylpropionylchloride | 426-370-7 | — | Skin Corr. 1A Acute Tox. 4 * Aquatic Chronic 3 | H314 H302 H412 | GHS05 GHS07 Dgr | H314 H302 H412 | EUH014 EUH029
602-100-00-5 | reactiemassa van: (R,R)-1,1,1,2,2,3,4,5,5,5-decafluorpentaan; (S,S)-1,1,1,2,2,3,4,5,5,5-decafluorpentaan | 420-640-8 | — | Aquatic Chronic 3 | H412 | — | H412
602-101-00-0 | 2-chloor-4-fluor-5-nitrofenyl(isobutyl)carbonaat | 427-020-6 | 141772-37-4 | STOT RE 2 * Skin Sens. 1 Aquatic Acute 1 Aquatic Chronic 1 | H373** H317 H400 H410 | GHS08 GHS07 GHS09 Wng | H373** H317 H410
602-102-00-6 | 1,1,1,3,3-pentafluorbutaan | 430-250-1 | 406-58-6 | Flam. Liq. 2 | H225 | GHS02 Dgr | H225
```

### eu-clp-regulation-1272-2008 p-6cea57926a7940808d1a7a9e (cited by lk-6f5f8594-9a7a-4e16-a4cf-000000000005, lk-6f5f8594-9a7a-4e16-a4cf-000000000006)

```text
602-103-00-1 | 1-(chloorfenylmethyl)-2-methylbenzeen | 431-450-1 | 41870-52-4 | Skin Irrit. 2 Aquatic Acute 1 Aquatic Chronic 1 | H315 H400 H410 | GHS07 GHS09 Wng | H315 H410
602-104-00-7 | 1,1,2,2,3,3,4-heptafluorcyclopentaan | 430-710-1 | 15290-77-4 | Aquatic Chronic 3 | H412 | — | H412
602-105-00-2 | natrium-1,1,2,2,3,3,4,4,4-nonafluor-1-butaansulfinaat | 422-100-7 | 102061-82-5 | Eye Dam. 1 Skin Sens. 1 | H318 H317 | GHS05 GHS07 Dgr | H318 H317
602-106-00-8 | 2-broom-4,6-difluoraniline | 429-430-0 | 444-14-4 | Acute Tox. 4 * Aquatic Chronic 2 | H302 H411 | GHS07 GHS09 Wng | H302 H411
602-107-00-3 | 3,3,4,4-tetrafluor-4-joodbut-1-een | 439-500-2 | 33831-83-3 | Acute Tox. 4 * Skin Irrit. 2 Aquatic Chronic 2 | H302 H315 H411 | GHS07 GHS09 Wng | H302 H315 H411
602-108-00-9 | (2,3,5,6-tetrafluorfenyl)methanol | 443-840-7 | 4084-38-2 | Acute Tox. 4 * Eye Irrit. 2 Skin Sens. 1 | H302 H319 H317 | GHS07 Wng | H302 H319 H317
602-109-00-4 | hexabroomcyclododecaan [1] 1,2,5,6,9,10-hexabroomcyclododecaan [2] | 247-148-4 [1] 221-695-9[2] | 25637-99-4[1] 3194-55-6[2] | Repr. 2 Lact. | H361 H362 | GHS08 Wng | H361 H362
▼M29
602-110-00-X | tetrafluorethyleen | 204-126-9 | 116-14-3 | Carc. 1B | H350 | GHS08 Dgr | H350
▼M16
603-001-00-X | methanol | 200-659-6 | 67-56-1 | Flam. Liq. 2 Acute Tox. 3 * Acute Tox. 3 * Acute Tox. 3 * STOT SE 1 | H225 H331 H311 H301 H370 ** | GHS02 GHS06 GHS08 Dgr | H225 H331 H311 H301 H370 ** | | * STOT SE 1; H370: C≥10 % STOT SE 2; H371: 3 % ≤ C<10 %
603-002-00-5 | ethanol; ethylalcohol | 200-578-6 | 64-17-5 | Flam. Liq. 2 | H225 | GHS02 Dgr | H225
603-003-00-0 | propaan-1-ol; n-propanol | 200-746-9 | 71-23-8 | Flam. Liq. 2 Eye Dam. 1 STOT SE 3 | H225 H318 H336 | GHS02 GHS05 GHS07 Dgr | H225 H318 H336
603-004-00-6 | butaan-1-ol; n-butanol | 200-751-6 | 71-36-3 | Flam. Liq. 3 Acute Tox. 4 * STOT SE 3 Skin Irrit. 2 Eye Dam. 1 STOT SE 3 | H226 H302 H335 H315 H318 H336 | GHS02 GHS05 GHS07 Dgr | H226 H302 H335 H315 H318 H336
603-005-00-1 | 2-methylpropaan-2-ol; tert-butylalcohol | 200-889-7 | 75-65-0 | Flam. Liq. 2 Acute Tox. 4 * Eye Irrit. 2 STOT SE 3 | H225 H332 H319 H335 | GHS02 GHS07 Dgr | H225 H332 H319 H335
603-006-00-7 | pentanolisomeren, tenzij elders in deze bijlage vermeld | 250-378-8 | | Flam. Liq. 3 Acute Tox. 4 * STOT SE 3 | H226 H332 H335 | GHS02 GHS07 Wng | H226 H332 H335 | EUH066 | | C
603-007-00-2 | 2-methylbutaan-2-ol; tert-pentanol | 200-908-9 | 75-85-4 | Flam. Liq. 2 Acute Tox. 4 * STOT SE 3 Skin Irrit. 2 | H225 H332 H335 H315 | GHS02 GHS07 Dgr | H225 H332 H335 H315
603-008-00-8 | 4-methylpentaan-2-ol; methylisobutylcarbinol | 203-551-7 | 108-11-2 | Flam. Liq. 3 STOT SE 3 | H226 H335 | GHS02 GHS07 Wng | H226 H335 | | STOT SE 3; H335: C ≥ 25 %
603-009-00-3 | cyclohexanol | 203-630-6 | 108-93-0 | Acute Tox. 4 * Acute Tox. 4 * STOT SE 3 Skin Irrit. 2 | H332 H302 H335 H315 | GHS07 Wng | H332 H302 H335 H315
603-010-00-9 | 2-methylcyclohexanol, mengsel van isomeren; [1] cis-2-methylcyclohexanol; [2] trans-2-methylcyclohexanol [3] | 209-512-0 [1] 231-187-9 [2] 231-186-3 [3] | 583-59-5 [1] 7443-70-1 [2] 7443-52-9 [3] | Acute Tox. 4 * | H332 | GHS07 Wng | H332 | | | C
```

### eu-clp-regulation-1272-2008 p-632c54df0ae16bd915835b4f (context by lk-6f5f8594-9a7a-4e16-a4cf-000000000005, lk-6f5f8594-9a7a-4e16-a4cf-000000000006)

```text
603-011-00-4 | 2-methoxyethanol; ethyleenglycolmonomethylether | 203-713-7 | 109-86-4 | Flam. Liq. 3 Repr. 1B Acute Tox. 4 * Acute Tox. 4 * Acute Tox. 4 * | H226 H360FD H332 H312 H302 | GHS02 GHS08 GHS07 Dgr | H226 H360FD H332 H312 H302
603-012-00-X | 2-ethoxyethanol; ethyleenglycolmonoëthylether | 203-804-1 | 110-80-5 | Flam. Liq. 3 Repr. 1B Acute Tox. 3 Acute Tox. 4 | H226 H360FD H331 H302 | GHS02 GHS08 GHS06 Dgr | H226 H360FD H331 H302
603-013-00-5 | 2-isopropoxyethanol; ethyleenglycolmonoïsopropylether | 203-685-6 | 109-59-1 | Acute Tox. 4 * Acute Tox. 4 * Eye Irrit. 2 | H332 H312 H319 | GHS07 Wng | H332 H312 H319
▼M31
603-014-00-0 | 2-butoxyethanol; ethyleenglycolmonobutylether | 203-905-0 | 111-76-2 | Acute Tox. 3 Acute Tox. 4 Skin Irrit. 2 Eye Irrit. 2 | H331 H302 H315 H319 | GHS06 Dgr | H331 H302 H315 H319 | | inademing: ATE = 3 mg/l (dampen) oraal: ATE = 1 200 mg/kg lg
▼M16
603-015-00-6 | allylalcohol | 203-470-7 | 107-18-6 | Flam. Liq. 2 Acute Tox. 3 * Acute Tox. 3 * Acute Tox. 3 * Eye Irrit. 2 STOT SE 3 Skin Irrit. 2 Aquatic Acute 1 | H225 H331 H311 H301 H319 H335 H315 H400 | GHS02 GHS06 GHS09 Dgr | H225 H331 H311 H301 H319 H335 H315 H400
603-016-00-1 | 4-hydroxy-4-methylpentaan-2-on; diacetonalcohol | 204-626-7 | 123-42-2 | Eye Irrit. 2 | H319 | GHS07 Wng | H319 | | Eye Irrit. 2; H319: C≥ 10 %
603-018-00-2 | furfurylalcohol | 202-626-1 | 98-00-0 | Carc. 2 Acute Tox. 3 * Acute Tox. 4 * Acute Tox. 4 * STOT RE 2 * Eye Irrit. 2 STOT SE 3 | H351 H331 H312 H302 H373** H319 H335 | GHS06 GHS08 Dgr | H351 H331 H312 H302 H373** H319 H335
603-019-00-8 | dimethylether | 204-065-8 | 115-10-6 | Flam. Gas 1 Press. Gas | H220 | GHS02 GHS04 Dgr | H220 | | | U
603-020-00-3 | ethylmethylether | — | 540-67-0 | Flam. Gas 1 Press. Gas | H220 | GHS02 GHS04 Dgr | H220 | | | U
603-021-00-9 | methylvinylether | 203-475-4 | 107-25-5 | Flam. Gas 1 Press. Gas | H220 | GHS02 GHS04 Dgr | H220 | | | D U
603-022-00-4 | diëthylether; ether | 200-467-2 | 60-29-7 | Flam. Liq. 1 Acute Tox. 4 * STOT SE 3 | H224 H302 H336 | GHS02 GHS07 Dgr | H224 H302 H336 | EUH019 EUH066
▼M22
603-023-00-X | ethyleenoxide; oxiraan | 200-849-9 | 75-21-8 | Flam. Gas 1 Press. Gas Carc. 1B Muta. 1B Repr. 1B Acute Tox. 3 Acute Tox. 3 STOT SE 3 STOT SE 3 STOT RE 1 Skin Corr. 1 Eye Dam. 1 | H220 H350 H340 H360Fd H331 H301 H335 H336 H372 (zenuwstelsel) H314 H318 | GHS02 GHS08 GHS06 GHS05 Dgr | H220 H350 H340 H360Fd H331 H301 H335 H336 H372 (zenuwstelsel) H314 | | inademing: ATE = 700ppm (gassen) oraal: ATE = 100 mg/kg lichaamsgewicht | U
▼M29
603-024-00-5 | 1,4-dioxaan | 204-661-8 | 123-91-1 | Flam. Liq. 2 Carc. 1B STOT SE 3 Eye Irrit. 2 | H225 H350 H335 H319 | GHS02 GHS08 GHS07 Dgr | H225 H350 H335 H319 | EUH019 EUH066 | | D
▼M16
603-025-00-0 | tetrahydrofuran | 203-726-8 | 109-99-9 | Flam. Liq. 2 Carc. 2 Eye Irrit. 2 STOT SE 3 | H225 H351 H319 H335 | GHS02 GHS07 GHS08 Dgr | H225 H351 H319 H335 | EUH019 | STOT SE 3; H335: C≥25 % Eye Irrit.2; H319: C ≥ 25 %
603-026-00-6 | 1-chloor-2,3-epoxypropaan; epichloorhydrine | 203-439-8 | 106-89-8 | Flam. Liq. 3 Carc. 1B Acute Tox. 3 * Acute Tox. 3 * Acute Tox. 3 * Skin Corr. 1B Skin Sens. 1 | H226 H350 H331 H311 H301 H314 H317 | GHS02 GHS06 GHS08 GHS05 Dgr | H226 H350 H331 H311 H301 H314 H317 | | *
```

### eu-clp-regulation-1272-2008 p-a754d0696ddf18e32dc23463 (context by lk-6f5f8594-9a7a-4e16-a4cf-000000000011)

```text
607-106-00-1 | 8,9-dinorborn-5-een-2,3-dicarbonzuuranhydride | — | 123748-85-6 | Acute Tox. 4 * Eye Irrit. 2 STOT SE 3 Skin Irrit. 2 Resp. Sens. 1 | H302 H319 H335 H315 H334 | GHS08 GHS07 Dgr | H302 H319 H335 H315 H334 | | STOT SE 3; H335: C ≥ 10 % | C
607-107-00-7 | 2-ethylhexylacrylaat | 203-080-7 | 103-11-7 | STOT SE 3 Skin Irrit. 2 Skin Sens. 1 | H335 H315 H317 | GHS07 Wng | H335 H315 H317 | | | D
607-108-00-2 | 2-hydroxy-1-methylethylacrylaat; [1] 2-hydroxypropylacrylaat; [2] acrylzuur, monoester met propaan-1,2-diol [3] | 220-852-9 [1] 213-663-8 [2] 247-118-0 [3] | 2918-23-2 [1] 999-61-1 [2] 25584-83-2 [3] | Acute Tox. 3 * Acute Tox. 3 * Acute Tox. 3 * Skin Corr. 1B Skin Sens. 1 | H331 H311 H301 H314 H317 | GHS06 GHS05 Dgr | H331 H311 H301 H314 H317 | | * Skin Sens. 1; H317:C ≥0,2 % | C D
607-109-00-8 | hexamethyleendiacrylaat; hexaan-1,6-dioldiacrylaat | 235-921-9 | 13048-33-4 | Eye Irrit. 2 Skin Irrit. 2 Skin Sens. 1 | H319 H315 H317 | GHS07 Wng | H319 H315 H317 | | | D
607-110-00-3 | pentaërytritoltriacrylaat | 222-540-8 | 3524-68-3 | Eye Irrit. 2 Skin Irrit. 2 Skin Sens. 1 | H319 H315 H317 | GHS07 Wng | H319 H315 H317 | | | D
▼M31
607-111-00-9 | 2-ethyl-2-[[(1-oxoallyl)oxy]methyl]-1,3-propaandiyldiacrylaat; 2,2-bis(acryloyloxymethyl)butylacrylaat; trimethylolpropaantriacrylaat | 239-701-3 | 15625-89-5 | Carc. 2 Skin Irrit. 2 Eye Irrit. 2 Skin Sens. 1 Aquatic Acute 1 Aquatic Chronic 1 | H351 H315 H319 H317 H400 H410 | GHS08 GHS07 GHS09 Wng | H351 H315 H319 H317 H410 | | M = 1 M = 1 | D
▼M16
607-112-00-4 | 2,2-dimethyltrimethyleendiacrylaat; neopentylglycoldiacrylaat | 218-741-5 | 2223-82-7 | Acute Tox. 3 * Eye Irrit. 2 Skin Irrit. 2 Skin Sens. 1 | H311 H319 H315 H317 | GHS06 Dgr | H311 H319 H315 H317 | | * | D
▼M18
607-113-00-X | isobutylmethacrylaat | 202-613-0 | 97-86-9 | Flam. Liq. 3 STOT SE 3 Skin Irrit. 2 Skin Sens. 1B | H226 H335 H315 H317 | GHS02 GHS07 Wng | H226 H335 H315 H317 | | | D
▼M16
607-114-00-5 | ethyleendimethacrylaat | 202-617-2 | 97-90-5 | STOT SE 3 Skin Sens. 1 | H335 H317 | GHS07 Wng | H335 H317 | | STOT SE 3; H335: C ≥ 10 % | D
607-115-00-0 | isobutylacrylaat | 203-417-8 | 106-63-8 | Flam. Liq. 3 Acute Tox. 4 * Acute Tox. 4 * Skin Irrit. 2 Skin Sens. 1 | H226 H332 H312 H315 H317 | GHS02 GHS07 Wng | H226 H332 H312 H315 H317 | | | D
607-116-00-6 | cyclohexylacrylaat | 221-319-3 | 3066-71-5 | STOT SE 3 Skin Irrit. 2 Aquatic Chronic 2 | H335 H315 H411 | GHS07 GHS09 Wng | H335 H315 H411 | | STOT SE 3; H335: C ≥ 10 % | D
607-117-00-1 | 2,3-epoxypropylacrylaat; glycidylacrylaat | 203-440-3 | 106-90-1 | Acute Tox. 3 * Acute Tox. 3 * Acute Tox. 3 * Skin Corr. 1B Skin Sens. 1 | H331 H311 H301 H314 H317 | GHS06 GHS05 Dgr | H331 H311 H301 H314 H317 | | * Skin Sens. 1; H317:C ≥0,2 % | D
607-118-00-7 | 1-methyltrimethyleendiacrylaat; 1,3-butyleenglycoldiacrylaat | 243-105-9 | 19485-03-1 | Acute Tox. 4 * Skin Corr. 1B Skin Sens. 1 | H312 H314 H317 | GHS05 GHS07 Dgr | H312 H314 H317 | | | D
607-119-00-2 | tetramethyleendiacrylaat; 1,4-butyleenglycoldiacrylaat | 213-979-6 | 1070-70-8 | Acute Tox. 4 * Skin Corr. 1B Skin Sens. 1 | H312 H314 H317 | GHS05 GHS07 Dgr | H312 H314 H317 | | | D
607-120-00-8 | 2,2'-oxydiëthyldiacrylaat; diëthyleenglycoldiacrylaat | 223-791-6 | 4074-88-8 | Acute Tox. 3 * Eye Irrit. 2 Skin Irrit. 2 Skin Sens. 1 | H311 H319 H315 H317 | GHS06 Dgr | H311 H319 H315 H317 | | * Skin Sens. 1; H317:C≥0,2 % | D
607-121-00-3 | 8,9,10-trinorborn-2-ylacrylaat | — | 10027-06-2 | Acute Tox. 4 * Skin Irrit. 2 Skin Sens. 1 | H312 H315 H317 | GHS07 Wng | H312 H315 H317 | | | D
```

### eu-clp-regulation-1272-2008 p-8f66e88a38b87ccfaa33a82d (cited by lk-6f5f8594-9a7a-4e16-a4cf-000000000011)

```text
607-122-00-9 | pentaërytritoltetraäcrylaat | 225-644-1 | 4986-89-4 | Eye Irrit. 2 Skin Irrit. 2 Skin Sens. 1 | H319 H315 H317 | GHS07 Wng | H319 H315 H317 | | | D
▼M15
607-123-00-4 | 2,3-epoxypropylmethacrylaat; glycidylmethacrylaat | 203-441-9 | 106-91-2 | Carc. 1B Muta. 2 Repr. 1B Acute Tox. 3 Acute Tox. 4 STOT SE 3 STOT RE 1 Eye Dam. 1 Skin Corr. 1C Skin Sens. 1 | H350 H341 H360F H311 H302 H335 H372 (luchtwegen) (inademing) H318 H314 H317 | GHS08 GHS06 GHS05 Dgr | H350 H341 H360F H311 H302 H335 H372 (luchtwegen) (inademing) H314 H317 | | | D
▼M16
607-124-00-X | 2-hydroxyethylmethacrylaat | 212-782-2 | 868-77-9 | Eye Irrit. 2 Skin Irrit. 2 Skin Sens. 1 | H319 H315 H317 | GHS07 Wng | H319 H315 H317 | | | D
607-125-00-5 | 2-hydroxypropylmethacrylaat; [1] 3-hydroxypropylmethacrylaat [2] | 213-090-3 [1] 220-426-2 [2] | 923-26-2 [1] 2761-09-3 [2] | Eye Irrit. 2 Skin Sens. 1 | H319 H317 | GHS07 Wng | H319 H317 | | | C D
607-126-00-0 | 2,2'-(ethyleendioxy)diëthyldiacrylaat; triëthyleenglycoldiacrylaat | 216-853-9 | 1680-21-3 | Eye Irrit. 2 Skin Irrit. 2 Skin Sens. 1 | H319 H315 H317 | GHS07 Wng | H319 H315 H317 | | | D
607-127-00-6 | 2-diëthylaminoëthylmethacrylaat | 203-275-7 | 105-16-8 | Acute Tox. 4 * Eye Irrit. 2 Skin Irrit. 2 Skin Sens. 1 | H332 H319 H315 H317 | GHS07 Wng | H332 H319 H315 H317 | | | D
607-128-00-1 | 2-tert-butylaminoëthylmethacrylaat | 223-228-4 | 3775-90-4 | Eye Irrit. 2 Skin Irrit. 2 Skin Sens. 1 | H319 H315 H317 | GHS07 Wng | H319 H315 H317 | | | D
607-129-00-7 | ethyllactaat; ethyl-DL-lactaat; [1] ethyl-(S)-2-hydroxypropionaat; ethyl-L-lactaat; ethyl-(S)-lactaat [2] | 202-598-0 [1] 211-694-1 [2] | 97-64-3 [1] 687-47-8 [2] | Flam. Liq. 3 STOT SE 3 Eye Dam. 1 | H226 H335 H318 | GHS02 GHS05 GHS07 Dgr | H226 H335 H318 | | | C
607-130-00-2 | pentylacetaat; [1] isopentylacetaat; [2] 1-methylbutylacetaat; [3] 2-methylbutylacetaat; [4] 2(of 3)-methylbutylacetaat [5] | 211-047-3 [1] 204-662-3 [2] 210-946-8 [3] 210-843-8 [4] 282-263-3 [5] | 628-63-7 [1] 123-92-2 [2] 626-38-0 [3] 624-41-9 [4] 84145-37-9 [5] | Flam. Liq. 3 | H226 | GHS02 Wng | H226 | EUH066 | | C
607-131-00-8 | isopentylpropionaat; [1] pentylpropionaat; [2] 2-methylbutylpropionaat [3] | 203-322-1 [1] 210-852-7 [2] 219-449-0 [3] | 105-68-0 [1] 624-54-4 [2] 2438-20-2 [3] | Flam. Liq. 3 | H226 | GHS02 Wng | H226 | | | C
607-132-00-3 | 2-dimethylaminoëthylmethacrylaat | 220-688-8 | 2867-47-2 | Acute Tox. 4 * Acute Tox. 4 * Eye Irrit. 2 Skin Irrit. 2 Skin Sens. 1 | H312 H302 H319 H315 H317 | GHS07 Wng | H312 H302 H319 H315 H317 | | | D
607-133-00-9 | monoalkyl- of monoaryl- of monoalkylarylesters van acrylzuur, tenzij elders in deze bijlage vermeld | — | — | Eye Irrit. 2 STOT SE 3 Skin Irrit. 2 Aquatic Chronic 2 | H319 H335 H315 H411 | GHS07 GHS09 Wng | H319 H335 H315 H411 | | STOT SE 3; H335: C ≥ 10 % | A
607-134-00-4 | monoalkyl- of monoaryl- of monoalkylarylesters van methacrylzuur, tenzij elders in deze bijlage vermeld | — | — | Eye Irrit. 2 STOT SE 3 Skin Irrit. 2 | H319 H335 H315 | GHS07 Wng | H319 H335 H315 | | STOTSE 3; H335: C ≥ 10 % | A
607-135-00-X | boterzuur | 203-532-3 | 107-92-6 | Skin Corr. 1B | H314 | GHS05 Dgr | H314
607-136-00-5 | butyrylchloride | 205-498-5 | 141-75-3 | Flam. Liq. 2 Skin Corr. 1B | H225 H314 | GHS02 GHS05 Dgr | H225 H314
607-137-00-0 | methylacetoacetaat | 203-299-8 | 105-45-3 | Eye Irrit. 2 | H319 | GHS07 Wng | H319
607-138-00-6 | butylchloorformiaat; chloormierenzuur, butylester | 209-750-5 | 592-34-7 | Flam. Liq. 3 Acute Tox. 3 * Skin Corr. 1B | H226 H331 H314 | GHS02 GHS06 GHS05 Dgr | H226 H331 H314
607-139-00-1 | 2-chloorpropionzuur | 209-952-3 | 598-78-7 | Acute Tox. 4 * Skin Corr. 1A | H302 H314 | GHS05 GHS07 Dgr | H302 H314
```

### eu-clp-regulation-1272-2008 p-918344d1e1052b16c654f146 (context by lk-6f5f8594-9a7a-4e16-a4cf-000000000011)

```text
607-140-00-7 | isobutyrylchloride | 201-194-1 | 79-30-1 | Flam. Liq. 2 Skin Corr. 1A | H225 H314 | GHS02 GHS05 Dgr | H225 H314
607-141-00-2 | oxydiëthyleenbis(chloorformiaat) | 203-430-9 | 106-75-2 | Acute Tox. 4 * Skin Irrit. 2 Eye Dam. 1 Aquatic Chronic 2 | H302 H315 H318 H411 | GHS05 GHS07 GHS09 Dgr | H302 H315 H318 H411
607-142-00-8 | propylchloorformiaat; chloormierenzuur, propylester; n-propylchloorformiaat | 203-687-7 | 109-61-5 | Flam. Liq. 2 Acute Tox. 3 * Skin Corr. 1B | H225 H331 H314 | GHS02 GHS06 GHS05 Dgr | H225 H331 H314
607-143-00-3 | valeriaanzuur | 203-677-2 | 109-52-4 | Skin Corr. 1B Aquatic Chronic 3 | H314 H412 | GHS05 Dgr | H314 H412
607-144-00-9 | adipinezuur | 204-673-3 | 124-04-9 | Eye Irrit. 2 | H319 | GHS07 Wng | H319
607-145-00-4 | methaansulfonzuur | 200-898-6 | 75-75-2 | Skin Corr. 1B | H314 | GHS05 Dgr | H314
607-146-00-X | fumaarzuur | 203-743-0 | 110-17-8 | Eye Irrit. 2 | H319 | GHS07 Wng | H319
607-147-00-5 | oxaalzuur, diëthylester diëthyloxalaat | 202-464-1 | 95-92-1 | Acute Tox. 4 * Eye Irrit. 2 | H302 H319 | GHS07 Wng | H302 H319
607-148-00-0 | guanidiniumchloride; guanadinehydrochloride | 200-002-3 | 50-01-1 | Acute Tox. 4 * Eye Irrit. 2 Skin Irrit. 2 | H302 H319 H315 | GHS07 Wng | H302 H319 H315
607-149-00-6 | urethaan (INN); ethylcarbamaat | 200-123-1 | 51-79-6 | Carc. 1B | H350 | GHS08 Dgr | H350
607-150-00-1 | endothal (ISO); 7-oxabicyclo(2,2,1)heptaan-2,3-dicarbonzuur | 205-660-5 | 145-73-3 | Acute Tox. 3 * Acute Tox. 4 * Eye Irrit. 2 STOT SE 3 Skin Irrit. 2 | H301 H312 H319 H335 H315 | GHS06 Dgr | H301 H312 H319 H335 H315
607-151-00-7 | propargiet (ISO); 2-(4-tert-butylfenoxy)cyclohexyl-prop-2-ynyl-sulfiet | 219-006-1 | 2312-35-8 | Carc. 2 Acute Tox. 3 * Skin Irrit. 2 Eye Dam. 1 Aquatic Acute 1 Aquatic Chronic 1 | H351 H331 H315 H318 H400 H410 | GHS06 GHS08 GHS05 GHS09 Dgr | H351 H331 H315 H318 H410 | | M = 10
607-152-00-2 | 2,3,6-TBA (ISO); 2,3,6-trichloorbenzoëzuur | 200-026-4 | 50-31-7 | Acute Tox. 4 * Aquatic Chronic 2 | H302 H411 | GHS07 GHS09 Wng | H302 H411
607-153-00-8 | benazoline (ISO); 4-chloor-2,3-dihydro-2-oxo-1,3-benzothiazool-3-ylazijnzuur | 223-297-0 | 3813-05-6 | Eye Irrit. 2 Skin Irrit. 2 Aquatic Chronic 3 | H319 H315 H412 | GHS07 Wng | H319 H315 H412
607-154-00-3 | ethyl-N-benzoyl-N-(3,4-dichloorfenyl)-DL-alaninaat; benzoylprop-ethyl (ISO) | 244-845-5 | 22212-55-1 | Acute Tox. 4 * Aquatic Acute 1 Aquatic Chronic 1 | H302 H400 H410 | GHS07 GHS09 Wng | H302 H410
607-155-00-9 | 3-(3-amino-5-(1-methylguanidino)-1-oxopentylamino-6-(4-amino-2-oxo-2,3-dihydro-pyrimidine-1-yl)-2,3-dihydro-(6H)-pyran-2-carbonzuur; blasticidin-s | — | 2079-00-7 | Acute Tox. 2 * | H300 | GHS06 Dgr | H300
607-156-00-4 | chloorfenson (ISO); 4-chloorfenyl-4-chloorbenzeensulfonaat | 201-270-4 | 80-33-1 | Acute Tox. 4 * Skin Irrit. 2 Aquatic Acute 1 Aquatic Chronic 1 | H302 H315 H400 H410 | GHS07 GHS09 Wng | H302 H315 H410
▼M13
607-157-00-X | difenacum (ISO); 3-(3-bifenyl-4-yl-1,2,3,4-tetrahydro-1-naftyl)-4-hydroxycumarine | 259-978-4 | 56073-07-5 | Repr. 1B Acute Tox. 1 Acute Tox. 1 Acute Tox. 1 STOT RE 1 Aquatic Acute 1 Aquatic Chronic 1 | H360D H330 H310 H300 H372 (bloed) H400 H410 | GHS08 GHS06 GHS09 Dgr | H360D H330 H310 H300 H372 (bloed) H410 | | Repr. 1B; H360D: C ≥ 0,003 % STOT RE 1; H372 (bloed): C ≥ 0,02 % STOT RE 2; H373 (bloed): 0,002 % ≤ C < 0,02 % M = 10 M = 10
▼M16
```

### eu-clp-regulation-1272-2008 p-fb987be49ca8c05e27a9e124 (context by lk-6f5f8594-9a7a-4e16-a4cf-000000000018; excerpt; retrieve the complete passage with source.passages)

```text
611-171-00-1 | reactiemassa van trinatrium-3-(5-(2,6-difluorpyrimidine-4-ylamino)-2-sulfonatofenylazo)-5-(4-fluor-6-morfoline-4-yl-1,3,5-triazine-2-ylamino)-4-hydroxy-2,7-naftaleendisulfonaat; trinatrium-3-(5-(4,6-difluorpyrimidine-2-ylamino)-2-sulfonatofenylazo)-5-(4-fluor-6-morfoline-4-yl-1,3,5-triazine-2-ylamino)-4-hydroxy-2,7-naftaleendisulfonaat | 436-890-6 | — | Eye Dam. 1 Aquatic Chronic 3 | H318 H412 | GHS05 Dgr | H318 H412
611-172-00-7 | reactiemassa van: triammonium-6-amino-3-((2,5-diëthoxy-4-(3-fosfonofenyl)azo)fenyl)azo-4-hydroxy-2-naftaleensulfonaat; diammonium-3-((4-((7-amino-1-hydroxy-3-sulfonaftaleen-2-yl)azo)-2,5-diëthoxyfenyl)azo)benzoaat | 438-310-7 | — | Self-react. C**** Repr. 2 Acute Tox. 4 * STOT RE 2 * Aquatic Chronic 3 | H242 H361f*** H302 H373** H412 | GHS02 GHS08 GHS07 Dgr | H242 H361f*** H302 H373** H412
611-173-00-2 | reactiemassa van: 3-[3-carbamoyl-5-(5-{4-chloor-6[4-(2-sulfonatoöxyethylsulfonyl)anilino]-1,3,5-triazine-2-ylamino}-2-sulfonatofenylazo)-1,2-dihydro-6-hydroxy-4-methyl-2-oxo-1-pyridyl]propaanzuur, trinatriumzout; 3-[3-carbamoyl-5-(5-{4-chloor-6-[4-(vinylsulfonyl)anilino]-1,3,5-triazine-2-ylamino}-2-sulfonatofenylazo)-1,2-dihydro-6-hydroxy-4-methyl-2-oxo-1-pyridyl]propaanzuur, dinatriumzout | 440-510-4 | — | Eye Dam. 1 Skin Sens. 1 | H318 H317 | GHS05 GHS07 Dgr | H318 H317
611-174-00-8 | reactiemassa van: 3-[5-(4-etheensulfonylbutyrylamino)-2-sulfofenylazo]-5-4-chloor-[6-(4-(3-amino-5-hydroxy-2,7-disulfonaftaleen-4-ylazo)-3-sulfofenylamino]-1,3,5-triazine-2-ylamino-4-hydroxynaftaleen-2,7-disulfonzuur, natriumzout; 3-[5-(4-(2-chloorethaansulfonyl)butyrylamino)-2-sulfofenylazo]-5-4-chloor-[6-(4-(3-amino-5-hydroxy-2,7-disulfonaftaleen-4-ylazo)-3-sulfofenylamino]-1,3,5-triazine-2-ylamino}-4-hydroxynaftaleen-2,7-disulfonzuur, natriumzout | 442-290-5 | 457624-86-1 | Eye Dam. 1 | H318 | GHS05 Dgr | H318
611-175-00-3 | reactiemassa van: trinatrium-5-{4-chloor-6-[N-ethyl-(3-(2-sulfonatoöxy)ethylsulfonyl)aniline]-1,3,5-triazine-2-ylamino}-4-hydroxy-3-[4-(vinylsulfonyl)fenylazo{naftaleen-2,7-disulfonaat; trinatrium-5-4-chloor-6-[N-ethyl-3-(vinylsulfonyl)anilino]-1,3,5-triazine-2-ylamino}-4-hydroxy-3-[4-(2-(sulfonatoöxy)ethylsulfonyl)fenylazo]naftaleen-2,7-disulfonaat; dinatrium-5-4-chloor-6-[N-ethyl-3-(vinylsulfonyl)anilino]-1,3,5-triazine-2-ylamino}-4-hydroxy-3-[(4-vinylsulfonyl)fenylazo]naftaleen-2,7-disulfonaat; tetranatrium-5-4-chloor-6-[N-ethyl-3-(2-(sulfonatoöxy)ethylsulfonyl)anilino]-1,3,5-triazine-2-ylamino}-3-[4(2-(sulfonatoöxy)ethylsulfonyl)fenylazo]-4-hydroxynaftaleen-2,7-disulfonaat | 444-050-5 | — | Eye Dam. 1 Aquatic Chronic 3 | H318 H412 | GHS05 Dgr | H318 H412
611-176-00-9 | 2,6-bis(2,3,4-trihydroxybenzyl)-p-cresol, ester met 6-diazo-5,6-dihydro-5-oxo-1-naftaleensulfonaat | 444-250-2 | — | Self-react. C**** Aquatic Chronic 2 | H242 H411 | GHS02 GHS09 Dgr | H242 H411
611-177-00-4 | reactiemassa van: pentanatriumbis[6-anilino-3,5'-disulfonatonaftaleen-2-azobenzeen-1,2'-diolato]kobaltaat(III); tetranatrium-[6-anilino-3,5'-disulfonatonaftaleen-2-azobenzeen-1,2'-diolato][6-anilino-5'-sulfamoyl-3-sulfonatonaftaleen-2-azobenzeen-1,2'-diolato]kobaltaat(III); trinatriumbis[6-anilino-5'-sulfamoyl-3-sulfonatonaftaleen-2-azobenzeen-1,2'-diolato]kobaltaat(III) | 444-290-0 | 508202-43-5 | Eye Dam. 1 Skin Sens. 1 Aquatic Chronic 3 | H318 H317 H412 | GHS05 GHS07 Dgr | H318 H317 H412
611-178-00-X | reactiemassa van: pentanatrium-4-amino-5-hydroxy-3-{(E)-4-[2-(sulfonatoöxy)ethylsulfonyl]fenylazo}-6-{(E)-2-sulfonato-4-[2-(sulfonatoöxy)ethylsulfonyl]fenylazo}naftaleen-2,7-disulfonaat; tetranatrium-4-amino-5-hydroxy-3-{(E)-4-[2-(sulfonatoöxy)ethylsulfonyl]fenylazo}-6-[(E)-2-sulfonato-4-(vinylsulfonyl)fenylazo]naftaleen-2,7-disulfonaat; tetranatrium-4-amino-5-hydroxy-6-{(E)-2-sulfonato-4-[2-(sulfonatoöxy)ethylsulfonyl]fenylazo}-3-[(E)-4-(vinylsulfonyl)fenylazo]naftaleen-2,7-disulfonaat; trinatrium-4-amino-5-hydroxy-3-[(E)-4-(vinylsulfonyl)fenylazo]-6-[(E)-2-sulfonato-4-(vinylsulfonyl)fenylazo]naftaleen-2,7-disulfonaat; trinatrium-4-amino-5-hydroxy-3-[(2-hydroxyethylsulfonyl)fenylazo]-6-[(E)-2-sulfonato-4-(vinylsulfonyl)fenylazo]naftaleen-2,7-disulfonaat; trinatrium-4-amino-5-hydroxy-3-[(E)-4-(vinylsulfonyl)fenylazo]-6-[2-sulfonato-4-(2-hydroxyethylsulfonyl)fenylazo]naftaleen-2,7-disulfonaat | 445-280-9 | — | Eye Dam. 1 Skin Sens. 1 Aquatic Chronic 3 | H318 H317 H412 | GHS05 GHS07 Dgr | H318 H317 H412
611-179-00-5 | reactiemassa van: pentanatrium-2-[[8-[[4-chloor-6-[[4-(2-sulfonatethylsulfonyl)]fenyl]amino]-1,3,5-triazine-2-yl]amino-1-hydroxy-3,6-disulfonato-2-naftaleenyl]azo]naftaleen-1,5-disulfonaat; 2-[[8-[[4-chloor-6-[[4-[[2-ethenyl]sulfonyl]fenyl]amino]1,3,5-triazine-2-yl]amino]-1-hydroxy-3,6-disulfonato-2-naftalenyl]azo]naftaleen-1,5-disulfonaat | 450-010-8 | — | Eye Dam. 1 Skin Sens. 1 | H318 H317 | GHS05 GHS07 Dgr | H318 H317
611-180-00-0 | ijzer, complexen met gediazoteerd 4-aminobenzeensulfonamide, gediazoteerd 3-aminobenzeensulfonzuur, gediazoteerd 3-amino-4-hydroxybenzeensulfonamide, gediazoteerd 3-amino-4-hydroxy-N-fenylbenzeensulfonamide, gediazoteerd 5-amino-2-(fenylamino)benzeensulfonzuur en resorcinol, natriumzouten | 417-850-7 | — | Aquatic Chronic 2 | H411 | GHS09 | H411
▼M23
611-181-00-6 | kalium(oxido-NNO-azoxy)cyclohexaan; cyclohexylhydroxydiazeen-1-oxide, kaliumzout; [K‐HDO] | — | 66603-10-9 | Flam. Sol. 1 Acute Tox. 3 STOT RE 2 Skin Irrit. 2 Eye Dam. 1 Aquatic Chronic 2 | H228 H301 H373 (lever) H315 H318 H411 | GHS02 GHS06 GHS08 GHS05 GHS09 Dgr | H228 H301 H373 (lever) H315 H318 H411 | | oraal: ATE = 136 mg/kg lichaamsgewicht
▼M36
611-182-00-1 | 2-[ethyl[3-methyl-4-[(5-nitrothiazool-2-yl)azo]fenyl]amino]ethanol | 271-183-4 | 68516-81-4 | Skin Sens. 1A | H317 | GHS07 Wng | H317 | | Skin Sens. 1A; H317: C ≥ 0,001 %
▼M16
612-001-00-9 | mono-methylamine; [1] di-methylamine; [2] tri-methylamine [3] | 200-820-0 [1] 204-697-4 [2] 200-875-0 [3] | 74-89-5 [1] 124-40-3 [2] 75-50-3 [3] | Flam. Gas 1 Press. Gas Acute Tox. 4 * STOT SE 3 Skin Irrit. 2 Ey
[... 950 more characters]
```

### eu-clp-regulation-1272-2008 p-330a43472ee619578e11ded9 (cited by lk-6f5f8594-9a7a-4e16-a4cf-000000000018)

```text
612-004-00-5 | triëthylamine | 204-469-4 | 121-44-8 | Flam. Liq. 2 Acute Tox. 3 Acute Tox. 3 Acute Tox. 3 Skin Corr. 1A Eye Dam. 1 | H225 H331 H311 H301 H314 H318 | GHS02 GHS06 GHS05 Dgr | H225 H331 H311 H301 H314 | | inademing: ATE = 7,2 mg/l (dampen) dermaal: ATE = 300 mg/kg lg oraal: ATE = 100 mg/kg lg STOT SE 3; H335: C ≥ 1 %
▼M16
612-005-00-0 | butylamine | 203-699-2 | 109-73-9 | Flam. Liq. 2 Acute Tox. 4 * Acute Tox. 4 * Acute Tox. 4 * Skin Corr. 1A | H225 H332 H312 H302 H314 | GHS02 GHS05 GHS07 Dgr | H225 H332 H312 H302 H314 | | STOT SE 3; H335: C ≥ 1 %
612-006-00-6 | ethyleendiamine; 1,2-diaminoëthaan | 203-468-6 | 107-15-3 | Flam. Liq. 3 Acute Tox. 4 * Acute Tox. 4 * Skin Corr. 1B Resp. Sens. 1 Skin Sens. 1 | H226 H312 H302 H314 H334 H317 | GHS02 GHS08 GHS05 GHS07 Dgr | H226 H312 H302 H314 H334 H317
612-007-00-1 | 2-aminopropaan; isopropylamine | 200-860-9 | 75-31-0 | Flam. Liq. 1 Eye Irrit. 2 STOT SE 3 Skin Irrit. 2 | H224 H319 H335 H315 | GHS02 GHS07 Dgr | H224 H319 H335 H315
612-008-00-7 | aniline | 200-539-3 | 62-53-3 | Carc. 2 Muta. 2 Acute Tox. 3 * Acute Tox. 3 * Acute Tox. 3 * STOT RE 1 Eye Dam. 1 Skin Sens. 1 Aquatic Acute 1 | H351 H341 H331 H311 H301 H372 ** H318 H317 H400 | GHS06 GHS08 GHS05 GHS09 Dgr | H351 H341 H331 H311 H301 H372 ** H318 H317 H400 | | * STOT RE 1; H372: C ≥ 1 % STOT RE 2; H373: 0,2 % ≤ C < 1 %
612-009-00-2 | zouten van aniline | — | — | Carc. 2 Muta. 2 Acute Tox. 3 * Acute Tox. 3 * Acute Tox. 3 * STOT RE 1 Eye Dam. 1 Skin Sens. 1 Aquatic Acute 1 | H351 H341 H331 H311 H301 H372 ** H318 H317 H400 | GHS06 GHS08 GHS05 GHS09 Dgr | H351 H341 H331 H311 H301 H372 ** H318 H317 H400 | | * STOT RE 1; H372: C ≥ 1 % STOT RE 2; H373: 0,2 % ≤ C < 1 % | A
612-010-00-8 | chlooranilinen, tenzij elders in deze bijlage vermeld | — | — | Acute Tox. 3 * Acute Tox. 3 * Acute Tox. 3 * STOT RE 2 * Aquatic Acute 1 Aquatic Chronic 1 | H331 H311 H301 H373 ** H400 H410 | GHS06 GHS08 GHS09 Dgr | H331 H311 H301 H373 ** H410 | | | C
612-011-00-3 | 4-nitrosoaniline | 211-535-6 | 659-49-4 | Acute Tox. 4 * Acute Tox. 4 * Acute Tox. 4 * | H332 H312 H302 | GHS07 Wng | H332 H312 H302
612-012-00-9 | o-nitroaniline; [1] m-nitroaniline; [2] p-nitroaniline [3] | 201-855-4 [1] 202-729-1 [2] 202-810-1 [3] | 88-74-4 [1] 99-09-2 [2] 100-01-6 [3] | Acute Tox. 3 * Acute Tox. 3 * Acute Tox. 3 * STOT RE 2 * Aquatic Chronic 3 | H331 H311 H301 H373 ** H412 | GHS06 GHS08 Dgr | H331 H311 H301 H373 ** H412 | | | C
612-013-00-4 | 3-aminobenzeensulfonzuur; metanilzuur | 204-473-6 | 121-47-1 | Acute Tox. 4 * Acute Tox. 4 * Acute Tox. 4 * | H332 H312 H302 | GHS07 Wng | H332 H312 H302
612-014-00-X | sulfanilzuur; 4-aminobenzeensulfonzuur | 204-482-5 | 121-57-3 | Eye Irrit. 2 Skin Irrit. 2 Skin Sens. 1 | H319 H315 H317 | GHS07 Wng | H319 H315 H317
612-015-00-5 | N-methylaniline | 202-870-9 | 100-61-8 | Acute Tox. 3 * Acute Tox. 3 * Acute Tox. 3 * STOT RE 2 * Aquatic Acute 1 Aquatic Chronic 1 | H331 H311 H301 H373 ** H400 H410 | GHS06 GHS08 GHS09 Dgr | H331 H311 H301 H373 ** H410
612-016-00-0 | N,N-dimethylaniline | 204-493-5 | 121-69-7 | Carc. 2 Acute Tox. 3 * Acute Tox. 3 * Acute Tox. 3 * Aquatic Chronic 2 | H351 H331 H311 H301 H411 | GHS06 GHS08 GHS09 Dgr | H351 H331 H311 H301 H411
612-017-00-6 | N-methyl-N-2,4,6-tetranitroaniline; tetryl | 207-531-9 | 479-45-8 | Expl. 1.1 Acute Tox. 3 * Acute Tox. 3 * Acute Tox. 3 * STOT RE 2 | H201 H331 H311 H301 H373** | GHS01 GHS06 GHS08 Dgr | H201 H331 H311 H301 H373**
612-018-00-1 | bis(2,4,6-trinitrofenyl)amine; hexyl | 205-037-8 | 131-73-7 | Expl. 1.1 Acute Tox. 2 * Acute Tox. 1 Acute Tox. 2 * STOT RE 2 Aquatic Chronic 2 | H201 H330 H310 H300 H373** H411 | GHS01 GHS06 GHS08 GHS09 Dgr | H201 H330 H310 H300 H373** H411
612-019-00-7 | dipicrylamine, ammoniumzout | 220-639-0 | 2844-92-0 | Expl. 1.1 Acute Tox. 2 * Acute Tox. 1 Acute Tox. 2 * STOT RE 2 Aquatic Chronic 2 | H201 H330 H310 H300 H373** H411 | GHS01 GHS06 GHS08 GHS09 Dgr | H201 H330 H310 H300 H373** H411
612-020-00-2 | 1-naftylamine | 205-138-7 | 134-32-7 | Acute Tox. 4 * Aquatic Chronic 2 | H302 H411 | GHS07 GHS09 Wng | H302 H411
612-022-00-3 | 2-naftylamine | 202-080-4 | 91-59-8 | Carc. 1A Acute Tox. 4 * Aquatic Chronic 2 | H350 H302 H411 | GHS08 GHS07 GHS09 Dgr | H350 H302 H411 | | Carc. 1A; H350: C ≥ 0,01 %
612-023-00-9 | fenylhydrazine; [1] fenylhydraziniumchloride; [2] fenylhydrazinehydrochloride; [3] fenylhydraziniumsulfaat (2:1) [4] | 202-873-5 [1] 200-444-7 [2] 248-259-0 [3] 257-622-2 [4] | 100-63-0 [1] 59-88-1 [2] 27140-08-5 [3] 52033-74-6 [4] | Carc. 1B Muta. 2 Acute Tox. 3 * Acute Tox. 3 * Acute Tox. 3 * STOT RE 1 Eye Irrit. 2 Skin Irrit. 2 Skin Sens. 1 Aquatic Acute 1 | H350 H341 H331 H311 H301 H372 ** H319 H315 H317 H400 | GHS06 GHS08 GHS09 Dgr | H350 H341 H331 H311 H301 H372 ** H319 H315 H317 H400
```

### eu-clp-regulation-1272-2008 p-79f7772af4076829865cf708 (context by lk-6f5f8594-9a7a-4e16-a4cf-000000000018)

```text
612-024-00-4 | m-toluïdine; 3-aminotolueen | 203-583-1 | 108-44-1 | Acute Tox. 3 * Acute Tox. 3 * Acute Tox. 3 * STOT RE 2 * Aquatic Acute 1 | H331 H311 H301 H373 ** H400 | GHS06 GHS08 GHS09 Dgr | H331 H311 H301 H373 ** H400
612-025-00-X | nitrotoluïdine | — | — | Acute Tox. 3 * Acute Tox. 3 * Acute Tox. 3 * STOT RE 2 * Aquatic Chronic 2 | H331 H311 H301 H373 ** H411 | GHS06 GHS08 GHS09 Dgr | H331 H311 H301 H373 ** H411 | | | C
612-026-00-5 | difenylamine | 204-539-4 | 122-39-4 | Acute Tox. 3 * Acute Tox. 3 * Acute Tox. 3 * STOT RE 2 * Aquatic Acute 1 Aquatic Chronic 1 | H331 H311 H301 H373 ** H400 H410 | GHS06 GHS08 GHS09 Dgr | H331 H311 H301 H373 ** H410
612-027-00-0 | xylidinen, tenzij elders in deze bijlage vermeld; dimethylanilinen, tenzij elders in deze bijlage vermeld | — | — | Acute Tox. 3 * Acute Tox. 3 * Acute Tox. 3 * STOT RE 2 * Aquatic Chronic 2 | H331 H311 H301 H373 ** H411 | GHS06 GHS08 GHS09 Dgr | H331 H311 H301 H373 ** H411 | | | C
612-028-00-6 | p-fenyleendiamine | 203-404-7 | 106-50-3 | Acute Tox. 3 * Acute Tox. 3 * Acute Tox. 3 * Eye Irrit. 2 Skin Sens. 1 Aquatic Acute 1 Aquatic Chronic 1 | H331 H311 H301 H319 H317 H400 H410 | GHS06 GHS09 Dgr | H331 H311 H301 H319 H317 H410
612-029-00-1 | benzeen-1,4-diaminedihydrochloride; p-fenyleendiaminedihydrochloride | 210-834-9 | 624-18-0 | Acute Tox. 3 * Acute Tox. 3 * Acute Tox. 3 * Eye Irrit. 2 Skin Sens. 1 Aquatic Acute 1 Aquatic Chronic 1 | H331 H311 H301 H319 H317 H400 H410 | GHS06 GHS09 Dgr | H331 H311 H301 H319 H317 H410
612-030-00-7 | 2-methyl-p-fenyleendiaminesulfaat [1] | 210-431-8 [1] 228-871-4 [2] | 615-50-9 [1] 6369-59-1 [2] | Acute Tox. 3 * Acute Tox. 4 * Acute Tox. 4 * Skin Sens. 1 Aquatic Chronic 2 | H301 H332 H312 H317 H411 | GHS06 GHS09 Dgr | H301 H332 H312 H317 H411
612-031-00-2 | N,N-dimethylbenzeen-1,3-diamine; [1] 4-amino-N,N-dimethylaniline; 3-amino-N,N-dimethylaniline [2] | 220-623-3 [1] 202-807-5 [2] | 2836-04-6 [1] 99-98-9 [2] | Acute Tox. 3 * Acute Tox. 3 * Acute Tox. 3 * | H331 H311 H301 | GHS06 Dgr | H331 H311 H301 | | | C
612-032-00-8 | N, N,N',N'-tetramethyl-p-fenyleendiamine | 202-831-6 | 100-22-1 | Acute Tox. 4 * Acute Tox. 4 * Acute Tox. 4 * | H332 H312 H302 | GHS07 Wng | H332 H312 H302
612-033-00-3 | 2-aminofenol | 202-431-1 | 95-55-6 | Muta. 2 Acute Tox. 4 * Acute Tox. 4 * | H341 H332 H302 | GHS08 GHS07 Wng | H341 H332 H302
612-034-00-9 | 2-amino-4,6-dinitrofenol; picraminezuur | 202-544-6 | 96-91-3 | Expl. 1.1 Acute Tox. 4 * Acute Tox. 4 * Acute Tox. 4 * Aquatic Chronic 3 | H201 H332 H312 H302 H412 | GHS01 GHS07 Dgr | H201 H332 H312 H302 H412
612-034-01-6 | 2-amino-4,6-dinitrofenol; picraminezuur; [≥ 20 % water] | 202-544-6 | 96-91-3 | Acute Tox. 4 * Acute Tox. 4 * Acute Tox. 4 * Aquatic Chronic 3 | H332 H312 H302 H412 | GHS07 Wng | H332 H312 H302 H412 | | | G
612-035-00-4 | 2-methoxyaniline; o-anisidine | 201-963-1 | 90-04-0 | Carc. 1B Muta. 2 Acute Tox. 3 * Acute Tox. 3 * Acute Tox. 3 * | H350 H341 H331 H311 H301 | GHS06 GHS08 Dgr | H350 H341 H331 H311 H301
612-036-00-X | 3,3'-dimethoxybenzidine; o-dianisidine | 204-355-4 | 119-90-4 | Carc. 1B Acute Tox. 4 * | H350 H302 | GHS08 GHS07 Dgr | H350 H302
612-037-00-5 | zouten van 3,3'-dimethoxybenzidine; zouten van o-dianisidine | — | — | Carc. 1B Acute Tox. 4 * | H350 H302 | GHS08 GHS07 Dgr | H350 H302 | | | A
612-038-00-0 | 2-nitro-p-anisidine; 4-methoxy-2-nitroaniline | 202-547-2 | 96-96-8 | Acute Tox. 2 * Acute Tox. 1 Acute Tox. 2 * STOT RE 2 * Aquatic Chronic 3 | H330 H310 H300 H373 ** H412 | GHS06 GHS08 Dgr | H330 H310 H300 H373 ** H412
612-039-00-6 | 2-ethoxyaniline; o-fenetidine | 202-356-4 | 94-70-2 | Acute Tox. 3 * Acute Tox. 3 * Acute Tox. 3 * STOT RE 2 * | H331 H311 H301 H373 ** | GHS06 GHS08 Dgr | H331 H311 H301 H373 **
612-040-00-1 | 2,4-dinitroaniline | 202-553-5 | 97-02-9 | Acute Tox. 2 * Acute Tox. 1 Acute Tox. 2 * STOT RE 2 * Aquatic Chronic 2 | H330 H310 H300 H373 ** H411 | GHS06 GHS08 GHS09 Dgr | H330 H310 H300 H373 ** H411
612-041-00-7 | 4,4'-bi-o-toluïdine | 204-358-0 | 119-93-7 | Carc. 1B Acute Tox. 4 * Aquatic Chronic 2 | H350 H302 H411 | GHS08 GHS07 GHS09 Dgr | H350 H302 H411
612-042-00-2 | benzidine; 1,1'-bifenyl-4,4'-diamine; 4,4'-diaminobifenyl; bifenyl-4,4'-yleendiamine | 202-199-1 | 92-87-5 | Carc. 1A Acute Tox. 4 * Aquatic Acute 1 Aquatic Chronic 1 | H350 H302 H400 H410 | GHS08 GHS07 GHS09 Dgr | H350 H302 H410 | | Carc. 1A; H350: C ≥ 0,01 %
```

### eu-clp-regulation-1272-2008 p-b148c6b7779ee0d9efefa74b (context by lk-6f5f8594-9a7a-4e16-a4cf-000000000023)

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

### eu-clp-regulation-1272-2008 p-ff5ec70f5fd825186d0da513 (cited by lk-6f5f8594-9a7a-4e16-a4cf-000000000023)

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

### eu-clp-regulation-1272-2008 p-600ea3beb8af4effb58c8811 (context by lk-6f5f8594-9a7a-4e16-a4cf-000000000023)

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

### eu-clp-regulation-1272-2008 p-94ce94e870db7869295a5c0b (context by lk-6f5f8594-9a7a-4e16-a4cf-000000000024)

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

### eu-clp-regulation-1272-2008 p-263771f7a993e4b22c7c20a6 (cited by lk-6f5f8594-9a7a-4e16-a4cf-000000000024)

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

### eu-clp-regulation-1272-2008 p-771e4eb23667a61a8fc17685 (context by lk-6f5f8594-9a7a-4e16-a4cf-000000000024)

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

### eu-clp-regulation-1272-2008 p-e8be4534fe6ce0b48be67c07 (context by lk-6f5f8594-9a7a-4e16-a4cf-000000000027, lk-6f5f8594-9a7a-4e16-a4cf-000000000029)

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

### eu-clp-regulation-1272-2008 p-989f0445580c5d2358f7be1b (cited by lk-6f5f8594-9a7a-4e16-a4cf-000000000027, lk-6f5f8594-9a7a-4e16-a4cf-000000000029)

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

### eu-clp-regulation-1272-2008 p-0eff35322a56eebebc2acec2 (context by lk-6f5f8594-9a7a-4e16-a4cf-000000000027, lk-6f5f8594-9a7a-4e16-a4cf-000000000029)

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

