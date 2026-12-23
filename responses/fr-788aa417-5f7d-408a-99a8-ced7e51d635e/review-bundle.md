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
  "seconds": 12.1,
  "detail": "run by the remote factory executor at ebc2ed23b2432338af79a2d76ac81133a543a7ee"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 3.7,
  "detail": "run by the remote factory executor at ebc2ed23b2432338af79a2d76ac81133a543a7ee"
 }
]
```

## lk-6f5f8594-9a7a-4e16-a4cf-000000000007

- inputSha256: `1ece5e331b90e5777111c6b4d95fe79141157484d721d902618bbe6c0fc687e2`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-417b290c31b0b1ec98d3c608 (context), eu-clp-regulation-1272-2008/p-6cea57926a7940808d1a7a9e (cited), eu-clp-regulation-1272-2008/p-632c54df0ae16bd915835b4f (context)

```json
{"schemaVersion":"1.1.0","id":"lk-6f5f8594-9a7a-4e16-a4cf-000000000007","kind":"definition","title":"CLP Annex VI: Ethanol (603-002-00-5)","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-6cea57926a7940808d1a7a9e","quote":"603-002-00-5 | ethanol; ethylalcohol | 200-578-6 | 64-17-5 | Flam. Liq. 2 | H225 | GHS02 Dgr | H225"}],"actor":{"text":"Substance classifier","evidenceIds":["e1"]},"action":{"text":"Identify the exact Annex VI entry 603-002-00-5 for Ethanol and consider its archived classification column: Flam. Liq. 2. Match the entry description, identifiers and applicable notes before relying on the classification.","evidenceIds":["e1"]},"conditions":[{"text":"Only for the substance or group as defined by this particular entry; check any identity qualifiers, exclusions and notes in the quoted row.","evidenceIds":["e1"]}],"limitations":["Draft reading of archived CLP consolidated Dutch text of 1 July 2026; package rq-928b7e43351301354e4d1b815e109d95. Verify authentic publication, amendments, referenced annexes, table geometry and applicable notes.","Annex VI entries are not Article 62 despite inherited index labels. No automatic mixture classification, workplace exposure limit, permission to use a substance, or executable rule. Verify precise substance identity, product-specific safety data sheets, separate restrictions and role. Empty arrays do not establish absence of conditions or exceptions."]}
```

## lk-6f5f8594-9a7a-4e16-a4cf-000000000008

- inputSha256: `f538fdf8af78b0f44ac92aa34f64dfa14bcca33e9565f424518b65fa2ecb99fe`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-20035bb141b637cd61990ac6 (context), eu-clp-regulation-1272-2008/p-77075f83365a9dd160d3df4f (cited), eu-clp-regulation-1272-2008/p-e1c25c74e4780efc778b0b1f (context)

```json
{"schemaVersion":"1.1.0","id":"lk-6f5f8594-9a7a-4e16-a4cf-000000000008","kind":"definition","title":"CLP Annex VI: Acetic acid (607-002-00-6)","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-77075f83365a9dd160d3df4f","quote":"607-002-00-6 | azijnzuur … % | 200-580-7 | 64-19-7 | Flam. Liq. 3 Skin Corr. 1A | H226 H314 | GHS02 GHS05 Dgr | H226 H314 | | Skin Corr. 1A; H314: C ≥90 % Skin Corr. 1B; H314: 25 %≤ C <90 % Skin Irrit. 2; H315: 10 % ≤C <25 % Eye Irrit. 2; H319: 10 % ≤ C < 25 % | B"}],"actor":{"text":"Substance classifier","evidenceIds":["e1"]},"action":{"text":"Identify the exact Annex VI entry 607-002-00-6 for Acetic acid and consider its archived classification column: Flam. Liq. 3 Skin Corr. 1A. Match the entry description, identifiers and applicable notes before relying on the classification.","evidenceIds":["e1"]},"conditions":[{"text":"Only for the substance or group as defined by this particular entry; check any identity qualifiers, exclusions and notes in the quoted row.","evidenceIds":["e1"]}],"limitations":["Draft reading of archived CLP consolidated Dutch text of 1 July 2026; package rq-928b7e43351301354e4d1b815e109d95. Verify authentic publication, amendments, referenced annexes, table geometry and applicable notes.","Annex VI entries are not Article 62 despite inherited index labels. No automatic mixture classification, workplace exposure limit, permission to use a substance, or executable rule. Verify precise substance identity, product-specific safety data sheets, separate restrictions and role. Empty arrays do not establish absence of conditions or exceptions."]}
```

## lk-6f5f8594-9a7a-4e16-a4cf-000000000010

- inputSha256: `a02cf842e84a3da9fb3e9d09c38af7b32dc941028b95d6dd8be824455ca35525`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-a754d0696ddf18e32dc23463 (context), eu-clp-regulation-1272-2008/p-8f66e88a38b87ccfaa33a82d (cited), eu-clp-regulation-1272-2008/p-918344d1e1052b16c654f146 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-6f5f8594-9a7a-4e16-a4cf-000000000010","kind":"definition","title":"CLP Annex VI: 2-Hydroxyethyl methacrylate (607-124-00-X)","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-8f66e88a38b87ccfaa33a82d","quote":"607-124-00-X | 2-hydroxyethylmethacrylaat | 212-782-2 | 868-77-9 | Eye Irrit. 2 Skin Irrit. 2 Skin Sens. 1 | H319 H315 H317 | GHS07 Wng | H319 H315 H317 | | | D"}],"actor":{"text":"Substance classifier","evidenceIds":["e1"]},"action":{"text":"Identify the exact Annex VI entry 607-124-00-X for 2-Hydroxyethyl methacrylate and consider its archived classification column: Eye Irrit. 2 Skin Irrit. 2 Skin Sens. 1. Match the entry description, identifiers and applicable notes before relying on the classification.","evidenceIds":["e1"]},"conditions":[{"text":"Only for the substance or group as defined by this particular entry; check any identity qualifiers, exclusions and notes in the quoted row.","evidenceIds":["e1"]}],"limitations":["Draft reading of archived CLP consolidated Dutch text of 1 July 2026; package rq-928b7e43351301354e4d1b815e109d95. Verify authentic publication, amendments, referenced annexes, table geometry and applicable notes.","Annex VI entries are not Article 62 despite inherited index labels. No automatic mixture classification, workplace exposure limit, permission to use a substance, or executable rule. Verify precise substance identity, product-specific safety data sheets, separate restrictions and role. Empty arrays do not establish absence of conditions or exceptions."]}
```

## lk-6f5f8594-9a7a-4e16-a4cf-000000000013

- inputSha256: `f5d4cf743239dbd1e00426ff24781c09774c2f3f3d951f1d05c1498007487b83`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-21b9a78dc057f6eed997aa4b (context), eu-clp-regulation-1272-2008/p-d43856e082c146aca1a7faaa (cited), eu-clp-regulation-1272-2008/p-1779b34ccd27e8a13997e190 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-6f5f8594-9a7a-4e16-a4cf-000000000013","kind":"definition","title":"CLP Annex VI: 2-Ethylhexanoic acid and salts (607-230-00-6)","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-d43856e082c146aca1a7faaa","quote":"607-230-00-6 | 2-ethylhexaanzuur en zouten daarvan, tenzij elders in deze bijlage vermeld | — | — | Repr. 1B | H360D | GHS08 Dgr | H360D | | | A, X, 12"}],"actor":{"text":"Substance classifier","evidenceIds":["e1"]},"action":{"text":"Identify the exact Annex VI entry 607-230-00-6 for 2-Ethylhexanoic acid and salts and consider its archived classification column: Repr. 1B. Match the entry description, identifiers and applicable notes before relying on the classification.","evidenceIds":["e1"]},"conditions":[{"text":"Only for the substance or group as defined by this particular entry; check any identity qualifiers, exclusions and notes in the quoted row.","evidenceIds":["e1"]}],"limitations":["Draft reading of archived CLP consolidated Dutch text of 1 July 2026; package rq-928b7e43351301354e4d1b815e109d95. Verify authentic publication, amendments, referenced annexes, table geometry and applicable notes.","Annex VI entries are not Article 62 despite inherited index labels. No automatic mixture classification, workplace exposure limit, permission to use a substance, or executable rule. Verify precise substance identity, product-specific safety data sheets, separate restrictions and role. Empty arrays do not establish absence of conditions or exceptions."]}
```

## lk-6f5f8594-9a7a-4e16-a4cf-000000000032

- inputSha256: `111a0ae89b67f67171906d39adf1f81e8ed407dac41ce6bd6c2dc57b9ae10d5c`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-0eff35322a56eebebc2acec2 (context), eu-clp-regulation-1272-2008/p-bb6d3080d612132ba7f2b1a7 (cited), eu-clp-regulation-1272-2008/p-c8d5f6404208e8f6aadf0129 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-6f5f8594-9a7a-4e16-a4cf-000000000032","kind":"definition","title":"CLP Annex VI: Dimethylformamide (616-001-00-X)","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-bb6d3080d612132ba7f2b1a7","quote":"616-001-00-X | N,N-dimethylformamide; dimethylformamide | 200-679-5 | 68-12-2 | Repr. 1B Acute Tox. 4 * Acute Tox. 4 * Eye Irrit. 2 | H360D *** H332 H312 H319 | GHS08 GHS07 Dgr | H360D *** H332 H312 H319"}],"actor":{"text":"Substance classifier","evidenceIds":["e1"]},"action":{"text":"Identify the exact Annex VI entry 616-001-00-X for Dimethylformamide and consider its archived classification column: Repr. 1B Acute Tox. 4 * Acute Tox. 4 * Eye Irrit. 2. Match the entry description, identifiers and applicable notes before relying on the classification.","evidenceIds":["e1"]},"conditions":[{"text":"Only for the substance or group as defined by this particular entry; check any identity qualifiers, exclusions and notes in the quoted row.","evidenceIds":["e1"]}],"limitations":["Draft reading of archived CLP consolidated Dutch text of 1 July 2026; package rq-928b7e43351301354e4d1b815e109d95. Verify authentic publication, amendments, referenced annexes, table geometry and applicable notes.","Annex VI entries are not Article 62 despite inherited index labels. No automatic mixture classification, workplace exposure limit, permission to use a substance, or executable rule. Verify precise substance identity, product-specific safety data sheets, separate restrictions and role. Empty arrays do not establish absence of conditions or exceptions."]}
```

## lk-6f5f8594-9a7a-4e16-a4cf-000000000033

- inputSha256: `1ab7626ec2e12a16d26942541197fa872610a5b223df026193596a0f9f9fb559`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-0eff35322a56eebebc2acec2 (context), eu-clp-regulation-1272-2008/p-bb6d3080d612132ba7f2b1a7 (cited), eu-clp-regulation-1272-2008/p-c8d5f6404208e8f6aadf0129 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-6f5f8594-9a7a-4e16-a4cf-000000000033","kind":"definition","title":"CLP Annex VI: Acrylamide (616-003-00-0)","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-bb6d3080d612132ba7f2b1a7","quote":"616-003-00-0 | acrylamide; prop-2-eenamide | 201-173-7 | 79-06-1 | Carc. 1B Muta. 1B Repr. 2 Acute Tox. 3 * STOT RE 1 Acute Tox. 4 * Acute Tox. 4 * Eye Irrit. 2 Skin Irrit. 2 Skin Sens. 1 | H350 H340 H361f *** H301 H372 ** H332 H312 H319 H315 H317 | GHS06 GHS08 Dgr | H350 H340 H361f *** H301 H372 ** H332 H312 H319 H315 H317 | | | D"}],"actor":{"text":"Substance classifier","evidenceIds":["e1"]},"action":{"text":"Identify the exact Annex VI entry 616-003-00-0 for Acrylamide and consider its archived classification column: Carc. 1B Muta. 1B Repr. 2 Acute Tox. 3 * STOT RE 1 Acute Tox. 4 * Acute Tox. 4 * Eye Irrit. 2 Skin Irrit. 2 Skin Sens. 1. Match the entry description, identifiers and applicable notes before relying on the classification.","evidenceIds":["e1"]},"conditions":[{"text":"Only for the substance or group as defined by this particular entry; check any identity qualifiers, exclusions and notes in the quoted row.","evidenceIds":["e1"]}],"limitations":["Draft reading of archived CLP consolidated Dutch text of 1 July 2026; package rq-928b7e43351301354e4d1b815e109d95. Verify authentic publication, amendments, referenced annexes, table geometry and applicable notes.","Annex VI entries are not Article 62 despite inherited index labels. No automatic mixture classification, workplace exposure limit, permission to use a substance, or executable rule. Verify precise substance identity, product-specific safety data sheets, separate restrictions and role. Empty arrays do not establish absence of conditions or exceptions."]}
```

## lk-6f5f8594-9a7a-4e16-a4cf-000000000034

- inputSha256: `f98a65ea7335980044ba89d8d3f55167676b04a93166d9fd318c598389c4cb7a`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-3670a1a7646ceff0bb6ab110 (context), eu-clp-regulation-1272-2008/p-c3088bf5be07762514bd70cb (cited), eu-clp-regulation-1272-2008/p-616b430d7c030629e3190d18 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-6f5f8594-9a7a-4e16-a4cf-000000000034","kind":"definition","title":"CLP Annex VI: Cellulase group (647-004-00-4)","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-c3088bf5be07762514bd70cb","quote":"647-004-00-4 | cellulasen, tenzij elders in deze bijlage vermeld | — | — | Resp. Sens. 1 | H334 | GHS08 Dgr | H334 | | | A"}],"actor":{"text":"Substance classifier","evidenceIds":["e1"]},"action":{"text":"Identify the exact Annex VI entry 647-004-00-4 for Cellulase group and consider its archived classification column: Resp. Sens. 1. Match the entry description, identifiers and applicable notes before relying on the classification.","evidenceIds":["e1"]},"conditions":[{"text":"Only for the substance or group as defined by this particular entry; check any identity qualifiers, exclusions and notes in the quoted row.","evidenceIds":["e1"]}],"limitations":["Draft reading of archived CLP consolidated Dutch text of 1 July 2026; package rq-928b7e43351301354e4d1b815e109d95. Verify authentic publication, amendments, referenced annexes, table geometry and applicable notes.","Annex VI entries are not Article 62 despite inherited index labels. No automatic mixture classification, workplace exposure limit, permission to use a substance, or executable rule. Verify precise substance identity, product-specific safety data sheets, separate restrictions and role. Empty arrays do not establish absence of conditions or exceptions."]}
```

## lk-7b85511b-10bc-4b7f-9ea1-a7ff79d88b27

- inputSha256: `cde422f746f4de3122e4ccbe6e90af612025e26bf439ae22c007c9526538c84f`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-6a5e88047de7e6da52a8fab3 (context), eu-clp-regulation-1272-2008/p-20a09a9fee64c7c5c3456f6c (cited), eu-clp-regulation-1272-2008/p-d520f30170dc33374bf3e302 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7b85511b-10bc-4b7f-9ea1-a7ff79d88b27","kind":"definition","title":"CLP Annex VI Notes 1, 2, 3 and 5: concentration bases","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-20a09a9fee64c7c5c3456f6c","quote":"de vermelde concentratie, of bij ontbreken daarvan de algemene concentratiegrenzen in deze verordening, is het gewichtspercentage van het metallische element, berekend ten opzichte van het totaalgewicht van het mengsel."},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-20a09a9fee64c7c5c3456f6c","quote":"De vermelde isocyanaatconcentratie is het gewichtspercentage van het vrije monomeer, berekend ten opzichte van het totaalgewicht van het mengsel."},{"id":"e3","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-20a09a9fee64c7c5c3456f6c","quote":"De vermelde concentratie is het gewichtspercentage van de in water opgeloste chromaationen, berekend ten opzichte van het totaalgewicht van het mengsel."},{"id":"e4","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-20a09a9fee64c7c5c3456f6c","quote":"De concentratiegrenzen voor gasvormige mengsels worden uitgedrukt in volumeprocent."}],"actor":{"text":"Classifier","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"Apply the concentration basis of the relevant entry note: elemental metal, free isocyanate monomer, water-dissolved chromate ions, or volume percent for gaseous mixtures respectively.","evidenceIds":["e1","e2","e3","e4"]},"limitations":["Draft reading of archived CLP consolidated Dutch text of 1 July 2026; package rq-22841224c3fe06574c0d00e9255691e9. Verify authentic publication, amendments, referenced annexes, table columns and applicable notes.","Annex VI wording is not Article 62 despite inherited index labels. No automatic classification of mixtures, workplace exposure threshold, or executable rule. Verify precise substance identity, applicable entry notes, product-specific safety data sheets and role. Empty arrays do not establish absence of conditions or exceptions."]}
```

## lk-7bd5eb9d-22c8-44b0-b68c-8af82277838e

- inputSha256: `efa33e7d0117bdfdb59c83fd7373e185522743a1d1a49deab2abfb8adf457fc6`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-bc725bdef10cab3ee3818411 (context), eu-clp-regulation-1272-2008/p-6a5e88047de7e6da52a8fab3 (cited), eu-clp-regulation-1272-2008/p-20a09a9fee64c7c5c3456f6c (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7bd5eb9d-22c8-44b0-b68c-8af82277838e","kind":"obligation","title":"CLP Annex VI Note U: gas physical state","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-6a5e88047de7e6da52a8fab3","quote":"Als zij in de handel worden gebracht, moeten gassen worden ingedeeld als „gassen onder druk”, in een van de groepen samengeperst gas, vloeibaar gas, sterk gekoeld vloeibaar gas of opgelost gas. De groep hangt af van de fysische toestand waarin het gas is verpakt en moet daarom per geval worden toegewezen. De volgende codes worden toegekend:"},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-6a5e88047de7e6da52a8fab3","quote":"Aerosolen worden niet als gassen onder druk ingedeeld (zie bijlage I, deel 2, punt 2.3.2.1, noot 2)."}],"actor":{"text":"Classifier","evidenceIds":["e1","e2"]},"action":{"text":"For gases to which Note U applies, determine the gases-under-pressure group according to the packaged physical state; aerosols are not classified as gases under pressure.","evidenceIds":["e1","e2"]},"limitations":["Draft reading of archived CLP consolidated Dutch text of 1 July 2026; package rq-22841224c3fe06574c0d00e9255691e9. Verify authentic publication, amendments, referenced annexes, table columns and applicable notes.","Annex VI wording is not Article 62 despite inherited index labels. No automatic classification of mixtures, workplace exposure threshold, or executable rule. Verify precise substance identity, applicable entry notes, product-specific safety data sheets and role. Empty arrays do not establish absence of conditions or exceptions."]}
```

## lk-b913e246-4af3-4ba1-ac2e-60c50230f975

- inputSha256: `b84a690b6a7bbfdc49c4f7035371ed99920f52ae75b0add55bbf1ca41b0df0e7`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-fe96d6f8ff8916afbb7bc01f (context), eu-clp-regulation-1272-2008/p-9293e0dff69ca68bbf12b1a6 (cited), eu-clp-regulation-1272-2008/p-f7cb615b726d8647631b3f87 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b913e246-4af3-4ba1-ac2e-60c50230f975","kind":"definition","title":"CLP Annex VI: CAS versus EC identity","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-9293e0dff69ca68bbf12b1a6","quote":"Tevens wordt het CAS-nummer (het nummer van de Chemical Abstracts Service) vermeld om identificatie van de stof te vergemakkelijken. Er dient te worden opgemerkt dat voor de watervrije en gehydrateerde vormen van een stof hetzelfde EINECS-nummer wordt gebruikt, terwijl de CAS-nummers voor de watervrije en gehydrateerde vormen vaak verschillen. Het vermelde CAS-nummer is uitsluitend het nummer van de watervrije vorm en vormt derhalve niet altijd een even exacte beschrijving van de stof als het EINECS-nummer. Het staat vermeld in de kolom „CAS-nummer”."}],"actor":{"text":"Substance identity assessor","evidenceIds":["e1"]},"action":{"text":"Account for differing CAS numbers for anhydrous and hydrated forms despite a common EINECS number; the listed CAS number refers to the anhydrous form.","evidenceIds":["e1"]},"limitations":["Draft reading of archived CLP consolidated Dutch text of 1 July 2026; package rq-c5a7249c2798dea292e377bc81780f5d. Verify authentic publication, amendments, referenced annexes, table columns and applicable notes.","Annex IV and VI wording is not Article 62 despite inherited index labels. Label selection is not a standalone workplace instruction, site-specific risk assessment or automatic chemical classification. Check product-specific safety data sheets, Belgian requirements and supplier role. Empty arrays do not establish absence of conditions or exceptions."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### eu-clp-regulation-1272-2008 p-417b290c31b0b1ec98d3c608 (context by lk-6f5f8594-9a7a-4e16-a4cf-000000000007)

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

### eu-clp-regulation-1272-2008 p-6cea57926a7940808d1a7a9e (cited by lk-6f5f8594-9a7a-4e16-a4cf-000000000007)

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

### eu-clp-regulation-1272-2008 p-632c54df0ae16bd915835b4f (context by lk-6f5f8594-9a7a-4e16-a4cf-000000000007)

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

### eu-clp-regulation-1272-2008 p-20035bb141b637cd61990ac6 (context by lk-6f5f8594-9a7a-4e16-a4cf-000000000008)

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

### eu-clp-regulation-1272-2008 p-77075f83365a9dd160d3df4f (cited by lk-6f5f8594-9a7a-4e16-a4cf-000000000008)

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

### eu-clp-regulation-1272-2008 p-e1c25c74e4780efc778b0b1f (context by lk-6f5f8594-9a7a-4e16-a4cf-000000000008)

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

### eu-clp-regulation-1272-2008 p-a754d0696ddf18e32dc23463 (context by lk-6f5f8594-9a7a-4e16-a4cf-000000000010)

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

### eu-clp-regulation-1272-2008 p-8f66e88a38b87ccfaa33a82d (cited by lk-6f5f8594-9a7a-4e16-a4cf-000000000010)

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

### eu-clp-regulation-1272-2008 p-918344d1e1052b16c654f146 (context by lk-6f5f8594-9a7a-4e16-a4cf-000000000010)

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

### eu-clp-regulation-1272-2008 p-21b9a78dc057f6eed997aa4b (context by lk-6f5f8594-9a7a-4e16-a4cf-000000000013)

```text
607-196-00-2 | heptaanzuur | 203-838-7 | 111-14-8 | Skin Corr. 1B | H314 | GHS05 Dgr | H314
▼M11
607-197-00-8 | nonaanzuur | 203-931-2 | 112-05-0 | Huidirrit. 2 Oogirrit. 2 Aquatisch chronisch 3 | H315 H319 H412 | GHS07 Wng | H315 H319 H412
▼M36
607-198-00-3 | propyl-3,4,5-trihydroxybenzoaat | 204-498-2 | 121-79-9 | Acute Tox. 4 Skin Sens. 1 Aquatic Acute 1 Aquatic Chronic 1 | H302 H317 H400 H410 | GHS07 GHS09 Wng | H302 H317 H410 | | oraal: ATE = 1 700 mg/kg lg M = 1 M = 1
▼M16
607-199-00-9 | octyl-3,4,5-trihydroxybenzoaat | 213-853-0 | 1034-01-1 | Acute Tox. 4 * Skin Sens. 1 | H302 H317 | GHS07 Wng | H302 H317
607-200-00-2 | dodecyl-3,4,5-trihydroxybenzoaat | 214-620-6 | 1166-52-5 | Skin Sens. 1 | H317 | GHS07 Wng | H317
607-201-00-8 | thiocarbonylchloride | 207-341-6 | 463-71-8 | Acute Tox. 3 * Acute Tox. 4 * Eye Irrit. 2 STOT SE 3 Skin Irrit. 2 | H331 H302 H319 H335 H315 | GHS06 Dgr | H331 H302 H319 H335 H315
607-203-00-9 | 2-ethylhexyl-[[[3,5-bis(1,1-dimethylethyl)-4-hydroxyfenyl]methyl]thio]acetaat | 279-452-8 | 80387-97-9 | Repr. 1B Skin Sens. 1 Aquatic Chronic 3 | H360D *** H317 H412 | GHS08 GHS07 Dgr | H360D *** H317 H412
607-204-00-4 | (chloorfenyl)(chloortolyl)methaan, mengsel van isomeren | 400-140-6 | — | Aquatic Acute 1 Aquatic Chronic 1 | H400 H410 | GHS09 Wng | H410
607-205-00-X | methylchlooracetaat | 202-501-1 | 96-34-4 | Flam. Liq. 3 Acute Tox. 3 * Acute Tox. 3 * STOT SE 3 Skin Irrit. 2 Eye Dam. 1 | H226 H331 H301 H335 H315 H318 | GHS02 GHS06 GHS05 Dgr | H226 H331 H301 H335 H315 H318
607-206-00-5 | isopropylchlooracetaat | 203-301-7 | 105-48-6 | Flam. Liq. 3 Acute Tox. 3 * Eye Irrit. 2 STOT SE 3 Skin Irrit. 2 | H226 H301 H319 H335 H315 | GHS02 GHS06 Dgr | H226 H301 H319 H335 H315
607-207-00-0 | haloxyfop-etotyl (ISO); 2-ethoxyethyl-2-(4-(3-chloor-5-trifluormethyl-2-pyridyloxy)fenoxy)propionaat; haloxyfop-(2-ethoxyethyl) | 402-560-5 | 87237-48-7 | Acute Tox. 4 * Aquatic Acute 1 Aquatic Chronic 1 | H302 H400 H410 | GHS07 GHS09 Wng | H302 H410
607-208-00-6 | 4,8,12-trimethyltrideca-3,7,11-trieenzuur, mengsel van isomeren | 403-000-2 | 91853-67-7 | Skin Irrit. 2 Aquatic Acute 1 Aquatic Chronic 1 | H315 H400 H410 | GHS07 GHS09 Wng | H315 H410
607-209-00-1 | reactiemassa van O,O'-diisopropyl-(pentathio)dithioformiaat en O,O'-diisopropyl-(trithio)dithioformiaat en O,O'-diisopropyl-(tetrathio)dithioformiaat | 403-030-6 | — | Acute Tox. 4 * Skin Sens. 1 Aquatic Acute 1 Aquatic Chronic 1 | H302 H317 H400 H410 | GHS07 GHS09 Wng | H302 H317 H410
607-210-00-7 | methylacrylamidoglycolaat (met ≥ 0,1 % acrylamide) | 403-230-3 | 77402-05-2 | Carc. 1B Muta. 1B Skin Corr. 1B Skin Sens. 1 | H350 H340 H314 H317 | GHS08 GHS05 GHS07 Dgr | H350 H340 H314 H317
607-211-00-2 | methyl-3-(3-tert-butyl-4-hydroxy-5-methylfenyl)propionaat | 403-270-1 | 6386-39-6 | Acute Tox. 4 * Aquatic Chronic 2 | H302 H411 | GHS07 GHS09 Wng | H302 H411
607-212-00-8 | poly(oxypropyleencarbonyl-co-oxy(ethylethyleen)carbonyl), met 27 % hydroxyvaleraat | 403-300-3 | — | Skin Sens. 1 | H317 | GHS07 Wng | H317
607-213-00-3 | ethyl-3,3-bis(tert-pentylperoxy)butyraat | 403-320-2 | 67567-23-1 | Org. Perox. D**** Flam. Liq. 3 Aquatic Chronic 2 | H242 H226 H411 | GHS02 GHS09 Dgr | H242 H226 H411
```

### eu-clp-regulation-1272-2008 p-d43856e082c146aca1a7faaa (cited by lk-6f5f8594-9a7a-4e16-a4cf-000000000013)

```text
607-214-00-9 | N,N-hydrazinodiazijnzuur | 403-510-5 | 19247-05-3 | Acute Tox. 3 * STOT RE 2 * Skin Sens. 1 Aquatic Chronic 3 | H301 H373 ** H317 H412 | GHS06 GHS08 Dgr | H301 H373 ** H317 H412
607-215-00-4 | 3-(3-tert-butyl-4-hydroxyfenyl)propionzuur | 403-920-4 | 107551-67-7 | Acute Tox. 4 * Eye Irrit. 2 | H302 H319 | GHS07 Wng | H302 H319
607-216-00-X | glutaminezuur, reactieproducten met N-(C12-14-alkyl)propyleendiamine | 403-950-8 | — | Acute Tox. 2 * Acute Tox. 4 * Skin Corr. 1B Aquatic Acute 1 | H330 H302 H314 H400 | GHS06 GHS05 GHS09 Dgr | H330 H302 H314 H400
607-217-00-5 | 2-ethoxyethyl-2-(4-(7-fenyl-2,6-dihydro-2,6-dioxo-1,5-dioxaïndaceen-3-yl)fenoxy)acetaat | 403-960-2 | — | Skin Sens. 1 Aquatic Chronic 4 | H317 H413 | GHS07 Wng | H317 H413
607-218-00-0 | dichloorprop-P (ISO); (+)-R-2-(2,4-dichloorfenoxy)propionzuur | 403-980-1 | 15165-67-0 | Acute Tox. 4 * Skin Irrit. 2 Eye Dam. 1 Skin Sens. 1 | H302 H315 H318 H317 | GHS05 GHS07 Dgr | H302 H315 H318 H317
607-219-00-6 | bis(2-ethylhexyl)dithioacetaat | 404-510-8 | 62268-47-7 | Acute Tox. 4 * Skin Sens. 1 Aquatic Chronic 2 | H302 H317 H411 | GHS07 GHS09 Wng | H302 H317 H411
607-221-00-7 | 2-docosyloxy-1-hydroxy-4-(1-(4-hydroxy-3-methylfenantreen-1-yl)-3-oxo-2-oxafenaleen-1-yl)naftaleen-2-carbonzuur | 404-550-6 | — | Skin Sens. 1 Aquatic Chronic 4 | H317 H413 | GHS07 Wng | H317 H413
607-222-00-2 | 6-(2,3-dimethylmaleïmido)hexylmethacrylaat | 404-870-6 | 63740-41-0 | Skin Sens. 1 Aquatic Chronic 2 | H317 H411 | GHS07 GHS09 Wng | H317 H411
▼M35
607-223-00-8 | transfluthrin (ISO); 2,3,5,6-tetrafluorbenzyl-(1R,3S)-3-(2,2-dichloorvinyl)-2,2-dimethylcyclopropaancarboxylaat | 405-060-5 | 118712-89-3 | Carc. 2 Acute Tox. 4 STOT SE 1 Aquatic Acute 1 Aquatic Chronic 1 | H351 H302 H370 (zenuwstelsel) H400 H410 | GHS08 GHS07 GHS09 Wng | H351 H302 H370 (zenuwstelsel) H410 | EUH066 | oraal: ATE = 580 mg/kg lg M = 1 000 M = 1 000
▼M16
607-224-00-3 | methyl-2-(3-nitrobenzylideen)acetoacetaat | 405-270-7 | 39562-17-9 | Skin Sens. 1 Aquatic Acute 1 Aquatic Chronic 1 | H317 H400 H410 | GHS07 GHS09 Wng | H317 H410
607-225-00-9 | 3-azidosulfonylbenzoëzuur | 405-310-3 | 15980-11-7 | Self-React. C **** STOT RE 2 * Eye Dam. 1 Skin Sens. 1 | H241 H373 ** H318 H317 | GHS02 GHS08 GHS05 GHS07 Dgr | H241 H373 ** H318 H317
607-226-00-4 | reactiemassa van 2-acryloyloxyethyl-hydrogeen-cyclohexaan-1,2-dicarboxylaat en 2-methacryloyloxyethyl-hydrogeen-cyclohexaan-1,2-dicarboxylaat | 405-360-6 | — | Skin Irrit. 2 Eye Dam. 1 Skin Sens. 1 Aquatic Chronic 3 | H315 H318 H317 H412 | GHS05 GHS07 Dgr | H315 H318 H317 H412
607-227-00-X | kalium-2-amino-2-methylpropionaat-octahydraat | 405-560-3 | 120447-91-8 | Acute Tox. 4 * Skin Corr. 1A | H302 H314 | GHS05 GHS07 Dgr | H302 H314
607-228-00-5 | bis(2-methoxyethyl)ftalaat | 204-212-6 | 117-82-8 | Repr. 1B | H360Df | GHS08 Dgr | H360Df
607-229-00-0 | diëthylcarbamoylchloride | 201-798-5 | 88-10-8 | Carc. 2 Acute Tox. 4 * Acute Tox. 4 * Eye Irrit. 2 STOT SE 3 Skin Irrit. 2 | H351 H332 H302 H319 H335 H315 | GHS08 GHS07 Wng | H351 H332 H302 H319 H335 H315
▼M34
607-230-00-6 | 2-ethylhexaanzuur en zouten daarvan, tenzij elders in deze bijlage vermeld | — | — | Repr. 1B | H360D | GHS08 Dgr | H360D | | | A, X, 12
▼M16
```

### eu-clp-regulation-1272-2008 p-1779b34ccd27e8a13997e190 (context by lk-6f5f8594-9a7a-4e16-a4cf-000000000013)

```text
607-231-00-1 | clopyralid (ISO); 3,6-dichloorpyridine-2-carbonzuur | 216-935-4 | 1702-17-6 | Eye Dam. 1 | H318 | GHS05 Dgr | H318
▼M22
607-232-00-7 | pyridaat (ISO); O-(6-chloor-3-fenylpyridazine-4-yl) S-octylthiocarbonaat | 259-686-7 | 55512-33-9 | Acute Tox. 4 Skin Irrit. 2 Skin Sens. 1 Aquatic Acute 1 Aquatic Chronic 1 | H302 H315 H317 H400 H410 | GHS07 GHS09 Wng | H302 H315 H317 H410 | | oraal: ATE = 500 mg/kg lichaamsgewicht M = 1 M = 10
▼M16
607-233-00-2 | hexylacrylaat | 219-698-5 | 2499-95-8 | Eye Irrit. 2 STOT SE 3 Skin Irrit. 2 Skin Sens. 1 Aquatic Chronic 2 | H319 H335 H315 H317 H411 | GHS07 GHS09 Wng | H319 H335 H315 H317 H411
607-234-00-8 | flurenol (ISO); 9-hydroxy-9H-fluoreen-9-carbonzuur | 207-397-1 | 467-69-6 | Aquatic Chronic 2 | H411 | GHS09 | H411
607-235-00-3 | mecrilaat; methyl-2-cyaanacrylaat | 205-275-2 | 137-05-3 | Eye Irrit. 2 STOT SE 3 Skin Irrit. 2 | H319 H335 H315 | GHS07 Wng | H319 H335 H315 | | STOT SE 3; H335: C ≥ 10 %
607-236-00-9 | ethyl-2-cyaanacrylaat | 230-391-5 | 7085-85-0 | Eye Irrit. 2 STOT SE 3 Skin Irrit. 2 | H319 H335 H315 | GHS07 Wng | H319 H335 H315 | | STOT SE 3; H335: C ≥ 10 %
607-237-00-4 | benzyl-2-chloor-4-(trifluormethyl)thiazool-5-carboxylaat; flurazool | 276-942-3 | 72850-64-7 | Aquatic Chronic 2 | H411 | GHS09 | H411
607-238-00-X | tau-fluvalinaat (ISO); cyaan-(3-fenoxyfenyl)methyl N-[2-chloor-4-(trifluormethyl)fenyl]-D-valinaat | — | 102851-06-9 | Acute Tox. 4 * Skin Irrit. 2 Aquatic Acute 1 Aquatic Chronic 1 | H302 H315 H400 H410 | GHS07 GHS09 Wng | H302 H315 H410
607-239-00-5 | fenpropathrin (ISO); α-cyaan-3-fenoxybenzyl-2,2,3,3-tetramethylcyclopropaancarboxylaat; | 254-485-0 | 39515-41-8 | Acute Tox. 2 * Acute Tox. 3 * Acute Tox. 4 * Aquatic Acute 1 Aquatic Chronic 1 | H330 H301 H312 H400 H410 | GHS06 GHS09 Dgr | H330 H301 H312 H410
607-240-00-0 | cis-1,2,3,6-tetrahydro-4-methylftaalzuuranhydride; [1] 1,2,3,6-tetrahydro-4-methylftaalzuuranhydride; [2] 1,2,3,6-tetrahydro-3-methylftaalzuuranhydride; [3] tetrahydromethylftaalzuuranhydride; [4] 1,2,3,6-tetrahydromethylftaalzuuranhydride; [5] tetrahydro-4-methylftaalzuuranhydride; [6] 2,3,5,6-tetrahydro-2-methylftaalzuuranhydride [7] | 216-906-6 [1] 222-323-8 [2] 226-247-6 [3] 234-290-7 [4] 247-830-1 [5] 251-823-9 [6] 255-853-3 [7] | 1694-82-2 [1] 3425-89-6 [2] 5333-84-6 [3] 11070-44-3 [4] 26590-20-5 [5] 34090-76-1 [6] 42498-58-8 [7] | Eye Dam. 1 Resp. Sens. 1 Skin Sens. 1 | H318 H334 H317 | GHS08 GHS05 Dgr | H318 H334 H317 | | | C
607-241-00-6 | hexahydro-4-methylftaalzuuranhydride; [1] hexahydromethylftaalzuuranhydride; [2] hexahydro-1-methylftaalzuuranhydride; [3] hexahydro-3-methylftaalzuuranhydride [4] | 243-072-0 [1] 247-094-1 [2] 256-356-4 [3] 260-566-1 [4] | 19438-60-9 [1] 25550-51-0 [2] 48122-14-1 [3] 57110-29-9 [4] | Eye Dam. 1 Resp. Sens. 1 Skin Sens. 1 | H318 H334 H317 | GHS08 GHS05 Dgr | H318 H334 H317 | | | C
607-242-00-1 | tetrachloorftaalzuuranhydride | 204-171-4 | 117-08-8 | Eye Dam. 1 Resp. Sens. 1 Skin Sens. 1 Aquatic Acute 1 Aquatic Chronic 1 | H318 H334 H317 H400 H410 | GHS08 GHS05 GHS09 Dgr | H318 H334 H317 H410
607-243-00-7 | natrium-3,6-dichloor-o-anisaat; [1] 3,6-dichloor-o-anijszuur, verbinding met 2,2'-iminodiëthanol (1:1); [2] 3,6-dichloor-o-anijszuur, verbinding met 2-aminoëthanol (1:1) [3] | 217-846-3 [1] 246-590-5 [2] 258-527-9 [3] | 1982-69-0 [1] 25059-78-3 [2] 53404-28-7 [3] | Aquatic Chronic 3 | H412 | — | H412
607-244-00-2 | isoöctylacrylaat | 249-707-8 | 29590-42-9 | Eye Irrit. 2 STOT SE 3 Skin Irrit. 2 Aquatic Acute 1 Aquatic Chronic 1 | H319 H335 H315 H400 H410 | GHS07 GHS09 Wng | H319 H335 H315 H410 | | STOT SE 3; H335: C ≥ 10 %
607-245-00-8 | tert-butylacrylaat | 216-768-7 | 1663-39-4 | Flam. Liq. 2 Acute Tox. 4 * Acute Tox. 4 * Acute Tox. 4 * STOT SE 3 Skin Irrit. 2 Skin Sens. 1 Aquatic Chronic 2 | H225 H332 H312 H302 H335 H315 H317 H411 | GHS02 GHS07 GHS09 Dgr | H225 H332 H312 H302 H335 H315 H317 H411 | | | D
▼M35
607-246-00-3 | allylmethacrylaat; 2-methyl-2-propeenzuur, 2-propenylester | 202-473-0 | 96-05-9 | Flam. Liq. 3 Acute Tox. 2 Acute Tox. 3 Acute Tox. 4 Aquatic Acute 1 | H226 H330 H311 H302 H400 | GHS02 GHS06 GHS09 Dgr | H226 H330 H311 H302 H400 | | inademing: ATE = 1,5 mg/l (dampen) dermaal: ATE = 300 mg/kg lg oraal: ATE = 400 mg/kg lg
▼M22
```

### eu-clp-regulation-1272-2008 p-0eff35322a56eebebc2acec2 (context by lk-6f5f8594-9a7a-4e16-a4cf-000000000032, lk-6f5f8594-9a7a-4e16-a4cf-000000000033)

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

### eu-clp-regulation-1272-2008 p-bb6d3080d612132ba7f2b1a7 (cited by lk-6f5f8594-9a7a-4e16-a4cf-000000000032, lk-6f5f8594-9a7a-4e16-a4cf-000000000033)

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

### eu-clp-regulation-1272-2008 p-c8d5f6404208e8f6aadf0129 (context by lk-6f5f8594-9a7a-4e16-a4cf-000000000032, lk-6f5f8594-9a7a-4e16-a4cf-000000000033)

```text
▼M15
616-006-00-7 | dichlofluanide (ISO); N-[(dichloorfluormethyl)thio]-N′,N′-dimethyl-N-fenylsulfamide | 214-118-7 | 1085-98-9 | Acute Tox. 4 Eye Irrit. 2 Skin Sens. 1 Aquatic Acute 1 | H332 H319 H317 H400 | GHS07 GHS09 Wng | H332 H319 H317 H400 | | M = 10
▼M16
616-007-00-2 | difenamide (ISO); 2,2-difenyl-N,N-dimethylaceetamide | 213-482-4 | 957-51-7 | Acute Tox. 4 * Aquatic Chronic 3 | H302 H412 | GHS07 Wng | H302 H412
616-008-00-8 | propachloor (ISO); 2-chloor-N-fenyl-N-isopropylaceetamide; α-chloor-N-isopropylaceetanilide | 217-638-2 | 1918-16-7 | Acute Tox. 4 * Eye Irrit. 2 Skin Sens. 1 Aquatic Acute 1 Aquatic Chronic 1 | H302 H319 H317 H400 H410 | GHS07 GHS09 Wng | H302 H319 H317 H410
616-009-00-3 | propanil (ISO); 3',4'-dichloorpropionanilide | 211-914-6 | 709-98-8 | Acute Tox. 4 * Aquatic Acute 1 | H302 H400 | GHS07 GHS09 Wng | H302 H400 | | M=10
616-010-00-9 | tosylchloramidenatrium | 204-854-7 | 127-65-1 | Acute Tox. 4 * Skin Corr. 1B Resp. Sens. 1 | H302 H314 H334 | GHS08 GHS05 GHS07 Dg | H302 H314 H334 | EUH031
▼M13
616-011-00-4 | N,N-dimethylacetamide | 204-826-4 | 127-19-5 | Repr. 1B Acute Tox. 4* Acute Tox. 4* | H360D*** H332 H312 | GHS08 GHS07 Dgr | H360D*** H332 H312
▼M16
616-012-00-X | N-(dichloorfluormethylthio)-ftaalimide; N-(fluordichloormethylthio)ftaalimide | 211-952-3 | 719-96-0 | Skin Irrit. 2 | H315 | GHS07 Wng | H315
616-013-00-5 | butyraldehydoxim | 203-792-8 | 110-69-0 | Acute Tox. 3 * Acute Tox. 4 * Eye Irrit. 2 | H311 H302 H319 | GHS06 Dgr | H311 H302 H319
▼M23
616-014-00-0 | butanonoxim; ethylmethylketoxim; ethylmethylketonoxim | 202-496-6 | 96-29-7 | Carc. 1B Acute Tox. 4 Acute Tox. 3 STOT SE 3 STOT SE 1 STOT RE 2 Skin Irrit. 2 Eye Dam. 1 Skin Sens. 1 | H350 H312 H301 H336 H370 (bovenste luchtwegen) H373 (bloed) H315 H318 H317 | GHS08 GHS06 GHS05 Dgr | H350 H312 H301 H336 H370 (bovenste luchtwegen) H373 (bloed) H315 H318 H317 | | dermaal: ATE = 1100 mg/kg lichaamsgewicht oraal: ATE = 100 mg/kg lichaamsgewicht
▼M16
616-015-00-6 | alachloor (ISO); 2-chloor-2',6'-diëthyl-N-(methoxymethyl)aceetanilide | 240-110-8 | 15972-60-8 | Carc. 2 Acute Tox. 4 * Skin Sens. 1 Aquatic Acute 1 Aquatic Chronic 1 | H351 H302 H317 H400 H410 | GHS08 GHS07 GHS09 Wng | H351 H302 H317 H410 | | M=10
616-016-00-1 | 1-(3,4-dichloorfenylimino) thiosemicarbazide | — | 5836-73-7 | Acute Tox. 2 * | H300 | GHS06 Dgr | H300
616-017-00-7 | cartaphydrochloride | 239-309-2 | 15263-52-2 | Acute Tox. 4 * Acute Tox. 4 * Aquatic Acute 1 Aquatic Chronic 1 | H312 H302 H400 H410 | GHS07 GHS09 Wng | H312 H302 H410
▼M22
616-018-00-2 | diëthyltoluamide (ISO): N,N-diëthyl-m-toluamide; [deet] | 205-149-7 | 134-62-3 | Acute Tox. 4 Skin Irrit. 2 Eye Irrit. 2 | H302 H315 H319 | GHS07 Wng | H302 H315 H319 | | oraal: ATE = 1892 mg/kg lichaamsgewicht
```

### eu-clp-regulation-1272-2008 p-3670a1a7646ceff0bb6ab110 (context by lk-6f5f8594-9a7a-4e16-a4cf-000000000034)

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

### eu-clp-regulation-1272-2008 p-c3088bf5be07762514bd70cb (cited by lk-6f5f8594-9a7a-4e16-a4cf-000000000034)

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

### eu-clp-regulation-1272-2008 p-616b430d7c030629e3190d18 (context by lk-6f5f8594-9a7a-4e16-a4cf-000000000034; excerpt; retrieve the complete passage with source.passages)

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

### eu-clp-regulation-1272-2008 p-6a5e88047de7e6da52a8fab3 (cited by lk-7b85511b-10bc-4b7f-9ea1-a7ff79d88b27, lk-7bd5eb9d-22c8-44b0-b68c-8af82277838e)

```text
▼M15
Noot U (tabel 3)
▼M12
Als zij in de handel worden gebracht, moeten gassen worden ingedeeld als „gassen onder druk”, in een van de groepen samengeperst gas, vloeibaar gas, sterk gekoeld vloeibaar gas of opgelost gas. De groep hangt af van de fysische toestand waarin het gas is verpakt en moet daarom per geval worden toegewezen. De volgende codes worden toegekend:
Press. Gas (Comp.)
Press. Gas (Liq.)
Press. Gas (Ref. Liq.)
Press. Gas (Diss.)
Aerosolen worden niet als gassen onder druk ingedeeld (zie bijlage I, deel 2, punt 2.3.2.1, noot 2).
▼M22
Noot V
Als de stof in de handel wordt gebracht in de vorm van vezels (met diameter < 3 μm, lengte > 5 μm en dimensieverhouding ≥ 3:1), in de vorm van deeltjes van de stof die aan de vezelcriteria van de WHO voldoen, in de vorm van deeltjes met gemodificeerde oppervlaktechemie, moeten hun gevaarlijke eigenschappen worden geëvalueerd overeenkomstig titel II van deze verordening om te beoordelen of een hogere categorie (kankerverwekkendheid categorie 1B of 1A) en/of aanvullende blootstellingsroutes (oraal of via de huid) moeten worden toegepast.
Noot W
Er is vastgesteld dat de kankerverwekkendheid van deze stof ontstaat wanneer inhaleerbaar stof wordt ingeademd in hoeveelheden die leiden tot een aanzienlijke aantasting van de mechanismen in de longen die verantwoordelijk zijn voor het verwijderen van deeltjes.
Deze noot is bedoeld om de specifieke toxiciteit van de stof te beschrijven en vormt geen criterium voor indeling in de zin van deze verordening.
▼M33
Noot X
De indeling voor de gevarenklasse(n) in deze vermelding is uitsluitend gebaseerd op de gevaarlijke eigenschappen van het deel van de stof dat alle stoffen in de vermelding gemeen hebben. De gevaarlijke eigenschappen van stoffen in de vermelding hangen ook af van de eigenschappen van het deel van de stof dat niet in alle stoffen in de groep voorkomt. Dit laatste moet worden geëvalueerd om te beoordelen of voor de gevarenklasse(n) in de vermelding (een) strengere indeling(en) (d.w.z. een hogere categorie) of een bredere indeling (aanvullende onderverdeling, doelorganen en/of gevarenaanduidingen) gerechtvaardigd is.
▼B
1.1.3.2. Noten betreffende de indeling en etikettering van mengsels
```

### eu-clp-regulation-1272-2008 p-20a09a9fee64c7c5c3456f6c (cited by lk-7b85511b-10bc-4b7f-9ea1-a7ff79d88b27, lk-7bd5eb9d-22c8-44b0-b68c-8af82277838e)

```text
▼M15
Noot 1:
de vermelde concentratie, of bij ontbreken daarvan de algemene concentratiegrenzen in deze verordening, is het gewichtspercentage van het metallische element, berekend ten opzichte van het totaalgewicht van het mengsel.
▼B
Noot 2:
De vermelde isocyanaatconcentratie is het gewichtspercentage van het vrije monomeer, berekend ten opzichte van het totaalgewicht van het mengsel.
Noot 3:
De vermelde concentratie is het gewichtspercentage van de in water opgeloste chromaationen, berekend ten opzichte van het totaalgewicht van het mengsel.
Noot 5:
De concentratiegrenzen voor gasvormige mengsels worden uitgedrukt in volumeprocent.
Noot 7:
Nikkelhoudende legeringen worden ingedeeld voor huidsensibilisering als de afgiftesnelheid, zoals gemeten met de referentie-testmethode van Europese norm EN 1811, hoger is dan de in deze norm vermelde grenswaarde van 0,5 μg Ni/cm2/week.
▼M27
Noot 8:
De indeling van een mengsel als kankerverwekkend is van toepassing, tenzij kan worden aangetoond dat de theoretische maximumconcentratie van formaldehyde die kan vrijkomen uit het mengsel zoals het in de handel wordt gebracht, ongeacht de bron, lager is dan 0,1 %.
Noot 9:
De indeling van een mengsel als mutageen is van toepassing, tenzij kan worden aangetoond dat de theoretische maximumconcentratie van formaldehyde die kan vrijkomen uit het mengsel zoals het in de handel wordt gebracht, ongeacht de bron, lager is dan 1 %.
▼M22
Noot 10:
De indeling als kankerverwekkende stof bij inademing is alleen van toepassing op mengsels in de vorm van poeder dat 1 % of meer titaandioxidedeeltjes in de vorm van of ingekapseld in deeltjes met een aerodynamische diameter ≤ 10 μm bevat.
```

### eu-clp-regulation-1272-2008 p-d520f30170dc33374bf3e302 (context by lk-7b85511b-10bc-4b7f-9ea1-a7ff79d88b27)

```text
▼M33
Noot 11:
Mengsels moeten als giftig voor de voortplanting worden ingedeeld als de som van de concentraties van afzonderlijke boorverbindingen die als giftig voor de voortplanting zijn ingedeeld in het in de handel gebrachte mengsel 0,3 % of meer bedraagt.
Noot 12:
Mengsels moeten als giftig voor de voortplanting worden ingedeeld als de som van de concentraties van de afzonderlijke stoffen die onder deze vermelding vallen in het in de handel gebrachte mengsel gelijk is aan of hoger is dan de toepasselijke algemene concentratiegrens voor de toegewezen categorie of een in deze vermelding genoemde specifieke concentratiegrens.
▼M15
1.2. Indelingen en gevarenaanduidingen in tabel 3 die voortvloeien uit de omzetting van indelingen van bijlage I bij Richtlijn 67/548/EEG
1.2.1. Minimumindeling
Voor bepaalde gevarenklassen, o.a. acute toxiciteit en STOT (herhaalde blootstelling), komt de indeling overeenkomstig de criteria van Richtlijn 67/548/EEG niet rechtstreeks overeen met de indeling in een gevarenklasse en -categorie overeenkomstig deze verordening. In dat geval wordt de indeling in deze bijlage als minimumindeling beschouwd. Die indeling geldt als geen van de onderstaande voorwaarden van toepassing is:
— de fabrikant of importeur heeft toegang tot gegevens of andere informatie als omschreven in bijlage I, deel 1, die leidt tot indeling in een ernstigere categorie dan de minimumindeling. In dat geval geldt de indeling in de ernstigste categorie;
— de minimumindeling kan worden verfijnd met behulp van de omzettingstabel in bijlage VII als de fabrikant of importeur de fysische toestand van de stof die in de test betreffende acute toxiciteit bij inademing is gebruikt, kent. De indeling die resulteert uit bijlage VII komt dan in de plaats van de in deze bijlage vermelde minimumindeling, als die anders is.
Wanneer een minimumindeling voor een categorie geldt, is dat in de kolom „Indeling” in tabel 3 met * aangegeven.
Het teken * is ook te vinden in de kolom „Specifieke concentratiegrenzen, M-factoren en ATE's”, waar het aangeeft dat de vermelding in kwestie specifieke concentratiegrenzen had overeenkomstig Richtlijn 67/548/EEG voor acute toxiciteit. Deze concentratiegrenzen kunnen niet worden omgezet in concentratiegrenzen overeenkomstig deze verordening, met name wanneer een minimumindeling is vermeld. Wanneer er een asterisk * staat, kan het nodig zijn voor deze vermelding bijzondere aandacht te besteden aan de indeling voor acute toxiciteit.
1.2.2. Blootstellingsroute kan niet worden uitgesloten
Voor bepaalde gevarenklassen, bijv. STOT, hoeft de blootstellingsroute alleen in de gevarenaanduiding te worden vermeld als afdoende bewezen is dat het gevaar overeenkomstig de criteria van bijlage I bij andere blootstellingsroutes niet aanwezig is. Krachtens Richtlijn 67/548/EEG werd de blootstellingsroute voor indelingen met R48 aangegeven als er gegevens beschikbaar waren die de indeling voor deze blootstellingsroute rechtvaardigden. De indeling overeenkomstig Richtlijn 67/548/EEG met vermelding van de blootstellingsroute is omgezet in de overeenkomstige klasse en categorie uit hoofde van deze verordening, maar met een algemene gevarenaanduiding waarin de blootstellingsroute niet wordt genoemd, aangezien de daarvoor benodigde informatie niet beschikbaar is.
Die gevarenaanduidingen zijn in tabel 3 met ** aangegeven.
1.2.3. Gevarenaanduidingen voor voortplantingstoxiciteit
De gevarenaanduidingen H360 en H361 duiden op een algemeen risico voor de vruchtbaarheid en/of ontwikkeling: „Kan de vruchtbaarheid of het ongeboren kind schaden” en „Wordt ervan verdacht de vruchtbaarheid of het ongeboren kind te schaden”. In voorkomend geval kan de algemene gevarenaanduiding worden vervangen door een specifiekere gevarenaanduiding overeenkomstig punt 1.1.2.1.2, waarin wordt aangeven om welk gevaar het gaat. Wanneer de andere onderverdeling niet wordt genoemd, is dit ofwel omdat er bewijs is dat dat gevaar niet bestaat, ofwel omdat de gegevens geen uitsluitsel geven, ofwel omdat er geen gegevens zijn. In dat geval zijn de verplichtingen van artikel 4, lid 3, van toepassing op die onderverdeling.
Om informatie betreffende geharmoniseerde indelingen voor effecten op de vruchtbaarheid en/of ontwikkelingsstoornissen overeenkomstig Richtlijn 67/548/EEG niet verloren te laten gaan, zijn de indelingen uitsluitend voor de effecten met een indeling overeenkomstig die richtlijn omgezet.
Die gevarenaanduidingen zijn in tabel 3 met *** aangegeven.
```

### eu-clp-regulation-1272-2008 p-bc725bdef10cab3ee3818411 (context by lk-7bd5eb9d-22c8-44b0-b68c-8af82277838e)

```text
Noot N
De geharmoniseerde indeling van de stof als kankerverwekkend is van toepassing, tenzij kan worden aangetoond dat volledig bekend is hoe de raffinage daarvan is verlopen en kan worden aangetoond dat zij is geproduceerd uit een stof die niet kankerverwekkend is, in welk geval ook voor die gevarenklasse de stof overeenkomstig titel II van deze verordening wordt ingedeeld.
Noot P
De geharmoniseerde indeling van de stof als kankerverwekkend of mutageen is van toepassing, tenzij kan worden aangetoond dat zij minder dan 0,1 % (g/g) benzeen (Einecs-nr. 200-753-7) bevat, in welk geval ook voor die gevarenklassen de stof overeenkomstig titel II van deze verordening wordt ingedeeld.
Als de stof niet als kankerverwekkend of mutageen wordt ingedeeld, gelden hiervoor minimaal de voorzorgsmaatregelen (P102-)P260-P262-P301 + P310-P331.
Noot Q
De geharmoniseerde indeling van de stof als kankerverwekkend is van toepassing, tenzij zij aan een van de volgende voorwaarden voldoet:
— bij bepaling van de biologische persistentie in een kortdurende inhalatietest is gebleken dat de vezels met een lengte van meer dan 20 μm een gewogen halfwaardetijd van minder dan tien dagen hebben, of
— bij bepaling van de biologische persistentie in een kortdurende intratracheale instillatietest is gebleken dat de vezels langer dan 20 μm een gewogen halfwaardetijd van minder dan 40
dagen hebben, of
— uit een adequate intraperitoneale test is geen bovenmatige kankerverwekkendheid gebleken, of
— afwezigheid van substantiële pathogeniteit of neoplastische veranderingen in een geschikte inhalatietest op lange termijn.
Noot R
De geharmoniseerde indeling van een stof als kankerverwekkend is van toepassing, behalve in het geval van vezels waarvan het naar lengte gewogen meetkundig gemiddelde van de diameter (Length Weighted Geometric Mean Diameter — LWGMD), minus twee keer de meetkundige standaardfout, groter is dan 6 μm, zoals gemeten overeenkomstig testmethode A.22 in de bijlage bij Verordening (EG) nr. 440/2008 van de Commissie ( *4 ).
▼M15
Noot S
Voor deze stof is eventueel geen etiket overeenkomstig artikel 17 vereist (zie punt 1.3 van bijlage I) (tabel 3).
▼B
Noot T
Deze stof mag in de handel worden gebracht in een vorm die niet de fysische gevaren heeft die overeenkomen met de indeling in deel 3. Als uit de resultaten van de desbetreffende methode(n) overeenkomstig deel 2 van Bijlage I bij deze verordening blijkt dat de specifieke vorm waarin de stof in de handel gebracht wordt, deze fysische eigenschap of dit fysisch gevaar niet vertoont, wordt de stof ingedeeld aan de hand van de uitkomst van deze test(s). In het veiligheidsinformatieblad worden hierover gegevens verstrekt, waaronder een verwijzing naar de testmethode(n).
```

### eu-clp-regulation-1272-2008 p-fe96d6f8ff8916afbb7bc01f (context by lk-b913e246-4af3-4ba1-ac2e-60c50230f975)

```text
Pictogram (1) | Gevarenklasse en gevarencategorie (2)
GHS08 [image: image] | Sectie 3.4 ►M2 Sensibilisatie van de luchtwegen, gevarencategorieën 1, 1A en 1B ◄ Sectie 3.5 Mutageen in geslachtscellen, gevarencategorieën 1A, 1B en 2 Sectie 3.6 Kankerverwekkend, gevarencategorieën 1A, 1B, 2 Sectie 3.7 Voortplantingstoxiciteit, gevarencategorieën 1A, 1B, 2 Sectie 3.8 Specifieke doelorgaantoxiciteit (eenmalige blootstelling), gevarencategorieën 1 en 2 Sectie 3.9 Specifieke doelorgaantoxiciteit (herhaalde blootstelling), gevarencategorieën 1 en 2 Sectie 3.10 Aspiratiegevaar, gevarencategorie 1
2.5. Voor de volgende gezondheidsgevarencategorieën is geen pictogram vereist:
Sectie 3.7: voortplantingstoxiciteit, effecten op en via lactatie, aanvullende gevarencategorie.
3. DEEL 3: MILIEUGEVAREN
▼M4
3.1. Symbool: milieu
Pictogram (1) | Gevarenklasse en gevarencategorie (2)
GHS09 [image: image] | Sectie 4.1 Gevaar voor het aquatisch milieu Categorie acute gevaren: Acuut 1 — Categorieën voor gevaar op lange termijn: chronisch 1, chronisch 2
Voor de volgende klassen en categorieën milieugevaren is geen pictogram vereist:
Sectie 4.1: Gevaar voor het aquatisch milieu, Categorieën voor gevaar op lange termijn: chronisch 3, chronisch 4.
▼M2
4. DEEL 4: VERDERE GEVAREN
4.1. Symbool: uitroepteken
Pictogram | Gevarenklasse en gevarencategorie
(1) | (2)
GHS07 [image: image] | Sectie 5.1 Gevaar voor de ozonlaag, gevarencategorie 1
▼B
BIJLAGE VI
Geharmoniseerde indeling en etikettering voor bepaalde gevaarlijke stoffen
```

### eu-clp-regulation-1272-2008 p-9293e0dff69ca68bbf12b1a6 (cited by lk-b913e246-4af3-4ba1-ac2e-60c50230f975)

```text
▼M15
Deel 1 van deze bijlage is een inleiding tot de lijst van geharmoniseerde indelingen en etiketteringen, inclusief de bij elke vermelding opgenomen gegevens en bijbehorende indelingen en gevarenaanduidingen in tabel 3.
In deel 2 van deze bijlage worden algemene beginselen vastgesteld voor de voorbereiding van dossiers om geharmoniseerde indelingen en etiketteringen van stoffen op het niveau van de Unie voor te stellen en te verantwoorden.
Deel 3 van deze bijlage bevat een lijst van gevaarlijke stoffen waarvoor een geharmoniseerde indeling en etikettering op het niveau van de Unie zijn vastgelegd. In tabel 3 zijn de indeling en etikettering gebaseerd op de criteria in bijlage I bij deze verordening.
▼B
1. DEEL 1: INLEIDING TOT DE LIJST VAN GEHARMONISEERDE INDELINGEN EN ETIKETTERINGEN
1.1. Bij elke vermelding opgenomen gegevens
1.1.1. Nummering van de vermeldingen en identificatie van stoffen
1.1.1.1. Catalogusnummers
De vermeldingen in deel 3 zijn gerangschikt aan de hand van het atoomnummer van het element dat het meest kenmerkend is voor de eigenschappen van deze stoffen. Organische stoffen zijn vanwege hun verscheidenheid in klassen onderverdeeld. Het catalogusnummer van elke stof bestaat uit een reeks cijfers in het formaat ABC-RST-VW-Y. ABC komt overeen met het atoomnummer van het meest kenmerkende element of de meest kenmerkende organische groep in het molecuul. RST is het volgnummer van de stof binnen de reeks stoffen met dezelfde code ABC. VW is een code voor de vorm waarin de stof wordt geproduceerd of op de markt gebracht. Y is het controlecijfer dat volgens de methode voor de tiencijferige ISBN-methode wordt berekend. Het staat vermeld in de kolom „indexnummer”.
1.1.1.2. EC-nummer
Het EC-nummer, d.w.z. EINECS, ELINCS of NLP, is het officiële nummer van de stof binnen de Europese Unie. Het EINECS-nummer kan worden verkregen van de Europese inventaris van bestaande chemische handelsstoffen (EINECS) ( 20 ). Het ELINCS-nummer kan worden verkregen van de Europese lijst van stoffen waarvan kennisgeving is gedaan (European List of Notified Chemical Substances) (met wijzigingen) (EUR 22543 EN, Bureau voor officiële publicaties der Europese Gemeenschappen, 2006, ISSN 1018-5593). Het NLP-nummer kan worden verkregen van de lijst „No-longer-polymers” (met wijzigingen) (Document, Bureau voor officiële publicaties der Europese Gemeenschappen, 1997, ISBN 92-827-8995-0). Het EC-nummer bestaat uit zeven cijfers in het formaat XXX-XXX-X, met als eerste nummer 200-001-8 (EINECS), 400-010-9 (ELINCS) en 500-001-0 (NLP). Het staat vermeld in de kolom „EC-nummer”.
1.1.1.3. CAS-nummer
Tevens wordt het CAS-nummer (het nummer van de Chemical Abstracts Service) vermeld om identificatie van de stof te vergemakkelijken. Er dient te worden opgemerkt dat voor de watervrije en gehydrateerde vormen van een stof hetzelfde EINECS-nummer wordt gebruikt, terwijl de CAS-nummers voor de watervrije en gehydrateerde vormen vaak verschillen. Het vermelde CAS-nummer is uitsluitend het nummer van de watervrije vorm en vormt derhalve niet altijd een even exacte beschrijving van de stof als het EINECS-nummer. Het staat vermeld in de kolom „CAS-nummer”.
1.1.1.4. ►M18 Chemische naam ◄
Gevaarlijke stoffen zijn zo veel mogelijk onder hun Iupac-naam opgenomen. Stoffen die in de EINECS-, ELINCS- of „No-longer-polymers”-lijst staan, zijn onder de in de desbetreffende lijst vermelde naam opgenomen. Andere namen, zoals gewone of gebruikelijke namen, zijn in sommige gevallen opgenomen. Gewasbeschermingsmiddelen en biociden zijn zo veel mogelijk onder hun ISO-naam opgenomen.
Verontreinigingen, additieven en bestanddelen met een lage concentratie worden meestal niet vermeld, tenzij zij belangrijk zijn voor de indeling van de stof.
Bij sommige stoffen wordt voor de zuiverheidsgraad een specifiek percentage vermeld. Stoffen met een hoger gehalte aan actief materiaal (bv. een organisch peroxide) dan dat percentage vallen niet onder de in deel 3 vermelde stof en kunnen andere gevaarlijke eigenschappen hebben (bv. ontploffingsgevaar), aan de hand waarvan zij moeten worden ingedeeld en geëtiketteerd.
Wanneer specifieke concentratiegrenzen worden opgegeven, gelden deze voor de vermelde stof of stoffen. Vooral wanneer het gaat om mengsels van stoffen of stoffen waarbij voor de zuiverheidsgraad een specifiek percentage is vermeld, gelden de grenswaarden voor de stof zoals in deel 3 beschreven, en niet voor de zuivere stof.
Onverminderd artikel 17, lid 2, moet voor stoffen die in deel 3 voorkomen een van de daar gegeven benamingen als naam van de stof op het etiket worden gebruikt. Voor sommige stoffen is tussen vierkante haken aanvullende informatie vermeld om identificatie van de stof te vergemakkelijken. Deze aanvullende informatie hoeft niet op het etiket te worden vermeld.
```

### eu-clp-regulation-1272-2008 p-f7cb615b726d8647631b3f87 (context by lk-b913e246-4af3-4ba1-ac2e-60c50230f975)

```text
Voor sommige stoffen worden gegevens over verontreinigingen vermeld; in dat geval wordt de naam van de stof gevolgd door de tekst: „(met ≥ xx % verontreiniging)”. In dat geval maakt de informatie tussen haakjes deel uit van de naam en moet ook deze op het etiket worden vermeld.
1.1.1.5. Groepen stoffen
In een aantal gevallen zijn stoffen als groep in deel 3 opgenomen. In die gevallen gelden de indelings- en etiketteringsvoorschriften voor alle onder de beschrijving vallende stoffen.
In sommige gevallen zijn er indelings- en etiketteringsvoorschriften voor specifieke stoffen die onder de groepsvermelding zouden vallen. In dat geval wordt de stof apart in deel 3 vermeld en wordt aan de groepsvermelding de zin „tenzij elders in deze bijlage vermeld” toegevoegd.
In sommige gevallen kunnen bepaalde stoffen onder meer dan een groepsvermelding vallen. In dat geval moet de etikettering van de stof voldoen aan de etiketteringsvoorschriften voor beide groepsvermeldingen. Wanneer verschillende indelingen voor hetzelfde gevaar worden gegeven, wordt voor de strengste indeling gekozen.
Wanneer in deel 3 zouten zijn opgenomen (onder welke benaming dan ook), vallen zowel de watervrije als de gehydrateerde vormen hieronder, tenzij anders is vermeld.
EC- of CAS-nummers worden meestal niet vermeld voor mengsels van meer dan vier verschillende stoffen.
▼M15
1.1.2. Gegevens over de indeling en etikettering van elke stof in tabel 3
▼B
1.1.2.1. Codes voor de indeling
1.1.2.1.1. Gevarenklasse en categoriecode
De indeling van elke stof is gebaseerd op de criteria van bijlage I, overeenkomstig artikel 13, onder a), en aangegeven met een code voor de gevarenklasse en de categorie of categorieën/subklassen/soorten binnen die gevarenklasse.
De gevarenklasse en de categoriecodes voor elke gevarencategorie/subklasse/soort binnen een klasse staan vermeld in tabel 1.1.
▼C1
Tabel 1.1
Gevarenklasse | Gevarenklasse en categoriecode
Ontplofbaar | Unst. Expl. Expl. 1.1 Expl. 1.2 Expl. 1.3 Expl. 1.4 Expl. 1.5 Expl. 1.6
▼M19
Ontvlambare gassen | Flam. Gas 1A Flam. Gas 1B Flam. Gas 2 Pyr. Gas Chem. Unst. Gas A Chem. Unst. Gas B
```

