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
  "seconds": 13.1,
  "detail": "run by the remote factory executor at 0fe81de033cae4fab7fdeaca4080ea97050c04c3"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.0,
  "detail": "run by the remote factory executor at 0fe81de033cae4fab7fdeaca4080ea97050c04c3"
 }
]
```

## lk-bc51185e-f36e-4e79-845f-7704a932bf01

- inputSha256: `f01da5a429b2ddc0ee0b4cd8c0baf72c6825b23ab3928c1cdd4e9f67860151ff`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-de39ea0b83fb4ff53d85752c (context), eu-reach-regulation-1907-2006/p-844b6dc5e3cf6223ca5e45b9 (cited), eu-reach-regulation-1907-2006/p-3798714e1290a6474354a1e9 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-bc51185e-f36e-4e79-845f-7704a932bf01","kind":"reference","title":"REACH Annex XVII substance identity: Clay-treated heavy paraffinic base oil","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-844b6dc5e3cf6223ca5e45b9","quote":"Destillaten (aardolie), met klei behandelde zware paraffinehoudende; basisolie — niet gespecificeerd"},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-844b6dc5e3cf6223ca5e45b9","quote":"649-460-00-X"},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-844b6dc5e3cf6223ca5e45b9","quote":"265-137-2"},{"id":"e4","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-844b6dc5e3cf6223ca5e45b9","quote":"64742-36-5"}],"actor":{"text":"Actor assessing chemical identity for procurement or classification.","evidenceIds":["e1"]},"action":{"text":"Match the archived substance entry by name and identifiers: index 649-460-00-X, EC 265-137-2, CAS 64742-36-5.","evidenceIds":["e1","e2","e3","e4"]},"limitations":["The sampled table row includes note L. Consult the full note, matching CLP entry and proof of the DMSO extract criterion. Identity alone does not demonstrate carcinogenic classification or qualification for an exemption.","An identity match does not establish that a specific product contains this substance, that public supply is prohibited, or that professional use is allowed. Check supplier safety data and relevant operative provisions.","Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. No executable rule."]}
```

## lk-bc51185e-f36e-4e79-845f-7704a932bf05

- inputSha256: `bfd43ab305035d244753478b607eea5c92a60a6c050ae59f8b5ec01b3b7f664d`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-4c87669bdd7732c307cb0b7e (context), eu-reach-regulation-1907-2006/p-895660e7a42e4a259637913f (cited), eu-reach-regulation-1907-2006/p-8266be2dc1a9216bfe4185f4 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-bc51185e-f36e-4e79-845f-7704a932bf05","kind":"reference","title":"REACH Annex XVII substance identity: Catalytically dewaxed heavy paraffinic base oil","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-895660e7a42e4a259637913f","quote":"Paraffinehoudende oliën (aardolie), katalytisch van was ontdane zware; basisolie — niet gespecificeerd"},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-895660e7a42e4a259637913f","quote":"649-477-00-2"},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-895660e7a42e4a259637913f","quote":"265-174-4"},{"id":"e4","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-895660e7a42e4a259637913f","quote":"64742-70-7"}],"actor":{"text":"Actor assessing chemical identity for procurement or classification.","evidenceIds":["e1"]},"action":{"text":"Match the archived substance entry by name and identifiers: index 649-477-00-2, EC 265-174-4, CAS 64742-70-7.","evidenceIds":["e1","e2","e3","e4"]},"limitations":["The sampled table row includes note L. Consult the full note, matching CLP entry and proof of the DMSO extract criterion. Identity alone does not demonstrate carcinogenic classification or qualification for an exemption.","An identity match does not establish that a specific product contains this substance, that public supply is prohibited, or that professional use is allowed. Check supplier safety data and relevant operative provisions.","Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. No executable rule."]}
```

## lk-bc51185e-f36e-4e79-845f-7704a932bf06

- inputSha256: `3b1f651e2124399dc54d44a2382372994f66c6799b20f765c55d85b03dcb50f2`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-895660e7a42e4a259637913f (context), eu-reach-regulation-1907-2006/p-8266be2dc1a9216bfe4185f4 (cited), eu-reach-regulation-1907-2006/p-7fb78afb58789c4b0efe869d (context)

```json
{"schemaVersion":"1.1.0","id":"lk-bc51185e-f36e-4e79-845f-7704a932bf06","kind":"reference","title":"REACH Annex XVII substance identity: Complex-dewaxed light naphthenic base oil","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-8266be2dc1a9216bfe4185f4","quote":"Nafteenoliën (aardolie), complexe van was ontdane lichte; basisolie — niet gespecificeerd"},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-8266be2dc1a9216bfe4185f4","quote":"649-480-00-9"},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-8266be2dc1a9216bfe4185f4","quote":"265-180-7"},{"id":"e4","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-8266be2dc1a9216bfe4185f4","quote":"64742-76-3"}],"actor":{"text":"Actor assessing chemical identity for procurement or classification.","evidenceIds":["e1"]},"action":{"text":"Match the archived substance entry by name and identifiers: index 649-480-00-9, EC 265-180-7, CAS 64742-76-3.","evidenceIds":["e1","e2","e3","e4"]},"limitations":["The sampled table row includes note L. Consult the full note, matching CLP entry and proof of the DMSO extract criterion. Identity alone does not demonstrate carcinogenic classification or qualification for an exemption.","An identity match does not establish that a specific product contains this substance, that public supply is prohibited, or that professional use is allowed. Check supplier safety data and relevant operative provisions.","Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. No executable rule."]}
```

## lk-f2b48a77-1bd6-4b01-88e7-5d4ba8227105

- inputSha256: `d54927b7994c99796e859c4c15b59178be397986ecb9e6c736339f71b39c0db9`
- dependencyDigests: `{"lk-32c087e1-4fa2-43e8-912d-ad5c696170e1": "3976f221e89159ba3d2bb527cc133da09cbf025aa0d8fda3bcf67b83962350fb"}`
- passages: eu-reach-regulation-1907-2006/p-f1ae219f6e8f5d7819f9ff20 (context), eu-reach-regulation-1907-2006/p-3283a1a37ed602e833085afa (cited), eu-reach-regulation-1907-2006/p-69f8d5c827be5c21503d2891 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f2b48a77-1bd6-4b01-88e7-5d4ba8227105","kind":"definition","title":"REACH Annex XVII entry 51: plasticised material for phthalate assessment","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-3283a1a37ed602e833085afa","quote":"een van de volgende homogene materialen:"},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-3283a1a37ed602e833085afa","quote":"polyvinylchloride (pvc), polyvinylideenfluoride (PVDC), polyvinylacetaat (PVA), polyurethanen;"},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-3283a1a37ed602e833085afa","quote":"alle andere polymeren (met inbegrip van onder meer polymeerschuim en rubber materialen) met uitzondering van siliconenrubber en natuurlijke latexcoatings;"},{"id":"e4","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-3283a1a37ed602e833085afa","quote":"oppervlaktecoatings, antislipcoatings, afwerkingen, decalcomanieën, bedrukkingen;"},{"id":"e5","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-3283a1a37ed602e833085afa","quote":"kleefstoffen, afdichtingsmiddelen, verf en inkt;"}],"actor":{"text":"Actor assessing entry 51.","evidenceIds":["e1"]},"action":{"text":"For entry 51 points 1, 2, 3 and 4(a), assess the homogeneous material using the listed polymer, surface coating, adhesive, sealant, paint and ink categories, including the stated silicone rubber and natural latex coating exclusions.","evidenceIds":["e1","e2","e3","e4","e5"]},"limitations":["Entry 51 point 5(a). The 0.1% restriction and scope are governed by the linked existing proposition, not the definition alone.","Multilingual source discrepancy: the Dutch Annex XVII entry 51 point 5(a) in Regulation (EU) 2018/2005 reads polyvinylideenfluoride (PVDC), whereas the Dutch recital 11 and English point 5(a) identify polyvinylidene chloride (PVDC). Preserve the archived quotation verbatim; do not infer polymer identity from the inconsistent wording. Verify any corrigendum and resolve the interpretation before relying on this definition for product-specific decisions (CELEX 32018R2005, NL and EN).","Archived wording only; verify current legal text, actual product composition and activity. Not an executable rule; independent review pending."],"authorityType":"LEGISLATION","applicability":{"status":"PARTIAL","jurisdiction":"EU","sectors":["Construction and renovation"],"activities":["Supplying covered articles to clients"],"actors":["Supplier of articles"],"limits":"Relevant to assessment of the existing entry 51 restriction; not a standalone prohibition. Product composition and all derogations must be checked."},"relationships":[{"type":"DEFINES","target":"lk-32c087e1-4fa2-43e8-912d-ad5c696170e1","evidenceIds":["e1","e2","e3","e4","e5"],"note":"Defines the plasticised-material denominator and material scope in the existing entry 51 restriction."}]}
```

## lk-f2b48a77-1bd6-4b01-88e7-5d4ba8227107

- inputSha256: `a7884eef1780edc0d5a89fc054ca9c5dcd4ee285d763271d0fb3a143d6027218`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-c64b487f6aa3e2dfa6dba707 (context), eu-reach-regulation-1907-2006/p-46c46a51c2c5640cdde3e617 (cited), eu-reach-regulation-1907-2006/p-e8d415cc09a077246f72cd17 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f2b48a77-1bd6-4b01-88e7-5d4ba8227107","kind":"prohibition","title":"REACH Annex XVII entry 62: supply of articles containing listed phenylmercury compounds","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-46c46a51c2c5640cdde3e617","quote":"Voorwerpen of onderdelen ervan die een of meer van deze stoffen bevatten, mogen niet in de handel worden gebracht na 10 oktober 2017 indien de kwikconcentratie in de voorwerpen of enig onderdeel ervan gelijk is aan of hoger is dan 0,01 gewichtsprocent."}],"actor":{"text":"Supplier of an article or component containing one or more substances listed in entry 62.","evidenceIds":["e1"]},"action":{"text":"Do not place covered articles on the market if the mercury concentration reaches the specified threshold in the article or any component.","evidenceIds":["e1"]},"conditions":[{"text":"Article or component contains one or more of the five compounds listed in entry 62.","evidenceIds":["e1"]}],"timing":[{"text":"After 10 October 2017.","evidenceIds":["e1"]}],"quantities":[{"text":"At least 0.01% mercury by weight in the article or any component.","evidenceIds":["e1"]}],"limitations":["Entry 62 point 2; read the five listed compounds in the original entry. Separate from a mixture-use restriction.","Archived wording only; verify current legal text, actual product composition and activity. Not an executable rule; independent review pending."],"authorityType":"LEGISLATION","applicability":{"status":"PARTIAL","jurisdiction":"EU","sectors":["Construction and renovation"],"activities":["Supply of articles containing listed phenylmercury compounds"],"actors":["Supplier of covered articles"],"limits":"Only if a contractor actually supplies a covered article or component; no inference that a particular construction product contains a listed compound."}}
```

## lk-f2b48a77-1bd6-4b01-88e7-5d4ba8227110

- inputSha256: `05bd5a91e5d2160d8e4356af3231b7b8f854e7db9def9d9362128038c176300b`
- dependencyDigests: `{"lk-32c087e1-4fa2-43e8-912d-ad5c696170e1": "3976f221e89159ba3d2bb527cc133da09cbf025aa0d8fda3bcf67b83962350fb"}`
- passages: eu-reach-regulation-1907-2006/p-f1ae219f6e8f5d7819f9ff20 (context), eu-reach-regulation-1907-2006/p-3283a1a37ed602e833085afa (cited), eu-reach-regulation-1907-2006/p-69f8d5c827be5c21503d2891 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f2b48a77-1bd6-4b01-88e7-5d4ba8227110","kind":"definition","title":"REACH Annex XVII entry 51: prolonged skin contact definition","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-3283a1a37ed602e833085afa","quote":"een voortdurend contact gedurende meer dan 10 minuten of intermitterend contact gedurende een periode van 30 minuten, per dag;"}],"actor":{"text":"Actor assessing the entry 51 prolonged skin contact criterion.","evidenceIds":["e1"]},"action":{"text":"Apply the stated continuous or intermittent contact definition when assessing the relevant derogation.","evidenceIds":["e1"]},"quantities":[{"text":"More than 10 minutes continuous contact OR intermittent contact for a period of 30 minutes per day.","evidenceIds":["e1"]}],"limitations":["Entry 51 point 5(b); the outdoor, agricultural and industrial derogation has other conditions, including mucous membrane contact.","Archived wording only; verify current legal text, actual product composition and activity. Not an executable rule; independent review pending."],"authorityType":"LEGISLATION","applicability":{"status":"PARTIAL","jurisdiction":"EU","sectors":["Construction and renovation"],"activities":["Supplying covered articles to clients"],"actors":["Supplier of articles"],"limits":"Relevant to assessment of the existing entry 51 restriction; not a standalone prohibition. Product composition and all derogations must be checked."},"relationships":[{"type":"DEFINES","target":"lk-32c087e1-4fa2-43e8-912d-ad5c696170e1","evidenceIds":["e1"],"note":"Defines prolonged skin contact used in the existing entry 51 derogation."}]}
```

## lk-f2b48a77-1bd6-4b01-88e7-5d4ba8227111

- inputSha256: `872b94d37461e68987aac0f2463c202f6d005e8c2b9206d7db1014a25410f579`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-c64b487f6aa3e2dfa6dba707 (context), eu-reach-regulation-1907-2006/p-46c46a51c2c5640cdde3e617 (cited), eu-reach-regulation-1907-2006/p-e8d415cc09a077246f72cd17 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f2b48a77-1bd6-4b01-88e7-5d4ba8227111","kind":"prohibition","title":"REACH Annex XVII entry 62: use of mixtures containing listed phenylmercury compounds","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-46c46a51c2c5640cdde3e617","quote":"Mag niet worden vervaardigd, in de handel worden gebracht of worden gebruikt als stof of in mengsels na 10 oktober 2017 indien de kwikconcentratie in de mengsels gelijk is aan of hoger is dan 0,01 gewichtsprocent."}],"actor":{"text":"Professional user of a mixture containing a substance listed in entry 62.","evidenceIds":["e1"]},"action":{"text":"Do not use the covered mixture at or above the specified mercury concentration.","evidenceIds":["e1"]},"conditions":[{"text":"Mixture contains a listed compound and meets the mercury concentration criterion.","evidenceIds":["e1"]}],"timing":[{"text":"After 10 October 2017.","evidenceIds":["e1"]}],"quantities":[{"text":"At least 0.01% mercury by weight in the mixture.","evidenceIds":["e1"]}],"limitations":["Entry 62 point 1. This proposition addresses mixture use only; manufacture, supply and substance-as-such cases are not independently evaluated.","Archived wording only; verify current legal text, actual product composition and activity. Not an executable rule; independent review pending."],"authorityType":"LEGISLATION","applicability":{"status":"PARTIAL","jurisdiction":"EU","sectors":["Construction and renovation"],"activities":["Professional use of a covered mixture"],"actors":["Professional user"],"limits":"Conditional on actual mixture composition. No claim that a particular coating, adhesive or other construction product contains a listed compound."}}
```

## lk-f52c9128-6e8d-4c45-8847-1da915c0bb08

- inputSha256: `677525797c84152915e625b2ef0cce66e6bfd646da306da2243d220f7ff071ce`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-32d749ff62005a73ad427020 (context), eu-reach-regulation-1907-2006/p-f29fffdd246ff3ce5bafc743 (cited), eu-reach-regulation-1907-2006/p-804d56b616c05a832817d66c (context)

```json
{"schemaVersion":"1.1.0","id":"lk-f52c9128-6e8d-4c45-8847-1da915c0bb08","kind":"reference","title":"REACH Annex XVII substance identity: Chemically neutralized heavy naphthenic base oil","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-f29fffdd246ff3ce5bafc743","quote":"Destillaten (aardolie), chemisch geneutraliseerde zware nafteenhoudende; niet of licht geraffineerde basisolie"},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-f29fffdd246ff3ce5bafc743","quote":"649-060-00-5"},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-f29fffdd246ff3ce5bafc743","quote":"265-135-1"},{"id":"e4","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-f29fffdd246ff3ce5bafc743","quote":"64742-34-3"}],"actor":{"text":"Actor assessing chemical identity for procurement or classification.","evidenceIds":["e1"]},"action":{"text":"Match the archived substance entry by name and identifiers: index 649-060-00-5, EC 265-135-1, CAS 64742-34-3.","evidenceIds":["e1","e2","e3","e4"]},"limitations":["Identity reference only. Confirm the governing appendix, classification, concentration limits, applicable notes and derogations before deriving a restriction. An identity match alone does not establish product composition, prohibition or permission for professional use.","Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."]}
```

## lk-f52c9128-6e8d-4c45-8847-1da915c0bb11

- inputSha256: `ddcb2c3b0dbd07feee8ac7a849cbabbc5b8e10b1d80ab2ca3ed92733d30b03dc`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-40e8e67ab3fd330ebcb22d32 (context), eu-reach-regulation-1907-2006/p-a07c9f138dfc7b36ad469023 (cited), eu-reach-regulation-1907-2006/p-1fb2240571361a22422f66f4 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-f52c9128-6e8d-4c45-8847-1da915c0bb11","kind":"reference","title":"REACH Annex XVII substance identity: Heavy anthracene oil coal tar distillate","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-a07c9f138dfc7b36ad469023","quote":"Destillaten (koolteer); zware antraceenolie"},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-a07c9f138dfc7b36ad469023","quote":"648-047-00-1"},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-a07c9f138dfc7b36ad469023","quote":"266-027-7"},{"id":"e4","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-a07c9f138dfc7b36ad469023","quote":"65996-92-1"}],"actor":{"text":"Actor assessing chemical identity for procurement or classification.","evidenceIds":["e1"]},"action":{"text":"Match the archived substance entry by name and identifiers: index 648-047-00-1, EC 266-027-7, CAS 65996-92-1.","evidenceIds":["e1","e2","e3","e4"]},"limitations":["Identity reference only. Confirm the governing appendix, classification, concentration limits, applicable notes and derogations before deriving a restriction. An identity match alone does not establish product composition, prohibition or permission for professional use.","Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."]}
```

## lk-f52c9128-6e8d-4c45-8847-1da915c0bb12

- inputSha256: `01acae5d5341c62d025e6f776135340b077b74f02aa71fb956e6681b4851050f`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-83498585d16588c619b56914 (context), eu-reach-regulation-1907-2006/p-292e74b3e0471f0fbdf411e2 (cited), eu-reach-regulation-1907-2006/p-5e4f8f92c945eb4f7733f606 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-f52c9128-6e8d-4c45-8847-1da915c0bb12","kind":"reference","title":"REACH Annex XVII substance identity: Heavy paraffinic distillate solvent extract","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-292e74b3e0471f0fbdf411e2","quote":"Extracten (aardolie), zwaar paraffinehoudend destillaatsolvent"},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-292e74b3e0471f0fbdf411e2","quote":"649-002-00-9"},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-292e74b3e0471f0fbdf411e2","quote":"265-103-7"},{"id":"e4","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-292e74b3e0471f0fbdf411e2","quote":"64742-04-7"}],"actor":{"text":"Actor assessing chemical identity for procurement or classification.","evidenceIds":["e1"]},"action":{"text":"Match the archived substance entry by name and identifiers: index 649-002-00-9, EC 265-103-7, CAS 64742-04-7.","evidenceIds":["e1","e2","e3","e4"]},"limitations":["Identity reference only. Confirm the governing appendix, classification, concentration limits, applicable notes and derogations before deriving a restriction. An identity match alone does not establish product composition, prohibition or permission for professional use.","Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### eu-reach-regulation-1907-2006 p-de39ea0b83fb4ff53d85752c (context by lk-bc51185e-f36e-4e79-845f-7704a932bf01)

```text
L
Residuoliën (aardolie), solventgedeasfalteerd; basisolie — niet gespecificeerd
(Een complexe verzameling koolwaterstoffen, verkregen als de solventoplosbase fractie bij het C3-C4-solventdeasfalteren van een residu. Bestaat uit koolwaterstoffen, overwegend groter dan C25, en kookt boven ongeveer 400 °C.)
649-456-00-8
265-096-0
64741-95-3
L
Destillaten (aardolie), met solvent geraffineerde zware nafteenhoudende fractie; basisolie — niet gespecificeerd
(Een complexe verzameling koolwaterstoffen, verkregen als het raffinaat van een solventextractieproces. Bestaat uit koolwaterstoffen, overwegend C20 tot en met C50, en levert een voltooide olie met een viscositeit van minstens 19 10-6 m2.s-1 bij 40 °C. Bevat relatief weinig normale paraffinen.)
649-457-00-3
265-097-6
64741-96-4
L
Destillaten (aardolie), solventgeraffineerde lichte nafteenhoudende; basisolie — niet gespecificeerd
(Een complexe verzameling koolwaterstoffen die wordt verkregen als het raffinaat uit een solventextractieproces. Bestaat uit koolwaterstoffen, overwegend C15 tot en met C30, en vormt een voltooide olie met een viscositeit die kleiner is dan 19 10-6 m2.s-1 bij 40 °C. Bevat relatief weinig normale paraffinen.)
649-458-00-9
265-098-1
64741-97-5
L
Residuoliën (aardolie), solventgeraffineerd; basisolie — niet gespecificeerd
```

### eu-reach-regulation-1907-2006 p-844b6dc5e3cf6223ca5e45b9 (cited by lk-bc51185e-f36e-4e79-845f-7704a932bf01)

```text
(Een complexe verzameling koolwaterstoffen, verkregen als de in solvent onoplosbare fractie van solventraffinering van een residu met behulp van een polair organisch solvent zoals fenol of furfural. Bestaat uit koolwaterstoffen, overwegend groter dan C25, en kookt boven ongeveer 400 °C.)
649-459-00-4
265-101-6
64742-01-4
L
Destillaten (aardolie), met klei behandelde zware paraffinehoudende; basisolie — niet gespecificeerd
(Een complexe verzameling koolwaterstoffen die wordt verkregen door de behandeling van een aardoliefractie met natuurlijke of gemodificeerde klei in een contact- of een filtratieproces waarbij sporen van polaire verbindingen en aanwezige onzuiverheden worden verwijderd. Bestaat uit koolwaterstoffen, overwegend C20 tot en met C50, en vormt een voltooide olie met een viscositeit die minstens 19 10-6 m2.s-1 is bij 40 °C. Bevat een relatief grote hoeveelheid verzadigde koolwaterstoffen.)
649-460-00-X
265-137-2
64742-36-5
L
Destillaten (aardolie), met klei behandelde lichte paraffinehoudende; basisolie — niet gespecificeerd
(Een complexe verzameling koolwaterstoffen die wordt verkregen door de behandeling van een aardoliefractie met een natuurlijke of gemodificeerde klei in een contact- of een filtratieproces waarbij sporen van polaire verbindingen en aanwezige onzuiverheden worden verwijderd. Bestaat uit koolwaterstoffen, overwegend C15 tot en met C30, en vormt een voltooide olie met een viscositeit die kleiner is dan 19 10-6 m2.s-1 bij 40 °C. Bevat een relatief grote hoeveelheid verzadigde koolwaterstoffen.)
649-461-00-5
265-138-8
64742-37-6
L
Residuoliën (aardolie), met klei behandeld; basisolie — niet gespecificeerd
(Een complexe verzameling koolwaterstoffen, verkregen door behandeling van een residu-olie met een natuurlijke of gemodificeerde klei in een contact- of een filtratieproces om sporen van polaire verbindingen en aanwezige onzuiverheden te verwijderen. Bestaat uit koolwaterstoffen, overwegend groter dan C25, en kookt boven ongeveer 400 °C.)
649-462-00-0
```

### eu-reach-regulation-1907-2006 p-3798714e1290a6474354a1e9 (context by lk-bc51185e-f36e-4e79-845f-7704a932bf01)

```text
265-143-5
64742-41-2
L
Destillaten (aardolie), met klei behandeld zware nafteenhoudende fractie; basisolie — niet gespecificeerd
(Een complexe verzameling koolwaterstoffen, verkregen uit de behandeling van een aardoliefractie met een natuurlijke of gemodificeerde klei in een contact- of een filtratieproces waarbij sporen van polaire verbindingen en aanwezige onzuiverheden worden verwijderd. Bestaat uit koolwaterstoffen, overwegend C20 tot en met C50, en vormt een voltooide olie met een viscositeit van minstens 19 10-6 m2.s-1 bij 40 °C. Bevat relatief weinig normale paraffinen.)
649-463-00-6
265-146-1
64742-44-5
L
Destillaten (aardolie), met klei behandelde lichte nafteenhoudende; basisolie — niet gespecificeerd
(Een complexe verzameling koolwaterstoffen die wordt verkregen door behandeling van een aardoliefractie met een natuurlijke of gemodificeerde klei in een contact- of een filtratieproces waarbij sporen van polaire verbindingen en aanwezige onzuiverheden worden verwijderd. Bestaat uit koolwaterstoffen, overwegend C15 tot en met C30, en vormt een voltooide olie met een viscositeit die kleiner is dan 19 10-6 m2.s-1 bij 40 °C. Bevat relatief weinig normale paraffinen.)
649-464-00-1
265-147-7
64742-45-6
L
Destillaten (aardolie), met waterstof behandelde zware nafteenhoudende; basisolie — niet gespecificeerd
(Een complexe verzameling koolwaterstoffen die wordt verkregen door de behandeling van een aardoliefractie met waterstof in de aanwezigheid van een katalysator. Bestaat uit koolwaterstoffen, overwegend C20 tot en met C50, en vormt een voltooide olie met een viscositeit die minstens 19 10-6 m2.s-1 is bij 40 °C. Bevat relatief weinig normale paraffinen.)
649-465-00-7
265-155-0
64742-52-5
```

### eu-reach-regulation-1907-2006 p-4c87669bdd7732c307cb0b7e (context by lk-bc51185e-f36e-4e79-845f-7704a932bf05)

```text
265-167-6
64742-63-8
L
Destillaten (aardolie), met solvent van was ontdane lichte nafteenhoudende; basisolie — niet gespecificeerd
(Een complexe verzameling koolwaterstoffen die wordt verkregen door verwijdering van normale paraffinen uit een aardoliefractie door solventkristallisatie. Bestaat uit koolwaterstoffen, overwegend C15 tot en met C30, en vormt een voltooide olie met een viscositeit die kleiner is dan 19 10-6 m2.s-1 bij 40 °C. Bevat relatief weinig normale paraffinen.)
649-473-00-0
265-168-1
64742-64-9
L
Destillaten (aardolie), met solvent van was ontdane paraffinehoudende; basisolie — niet gespecificeerd
(Een complexe verzameling koolwaterstoffen die wordt verkregen door verwijdering van normale paraffinen uit een aardoliefractie door solventkristallisatie. Bestaat voornamelijk uit koolwaterstoffen, overwegend C20 tot en met C50, en vormt een voltooide olie met een viscositeit die niet minder is dan 19 10-6 m2.s-1 bij 40 °C.)
649-474-00-6
265-169-7
64742-65-0
L
Nafteenhoudende oliën (aardolie), katalytisch van was ontdane zware; basisolie — niet gespecificeerd
(Een complexe verzameling koolwaterstoffen die wordt verkregen uit een katalytisch wasverwijderend proces. Bestaat voornamelijk uit koolwaterstoffen, overwegend C20 tot en met C50, en vormt een voltooide olie met een viscositeit die minstens 19 10-6 m2.s-1 is bij 40 °C. Bevat relatief weinig normale paraffinen.)
649-475-00-1
265-172-3
64742-68-3
```

### eu-reach-regulation-1907-2006 p-895660e7a42e4a259637913f (cited by lk-bc51185e-f36e-4e79-845f-7704a932bf05, lk-bc51185e-f36e-4e79-845f-7704a932bf06)

```text
L
Nafteenhoudende oliën (aardolie), katalytisch van was ontdane lichte; basisolie — niet gespecificeerd
(Een complexe verzameling koolwaterstoffen die wordt verkregen uit een katalytisch wasverwijderend proces. Bestaat uit koolwaterstoffen, overwegend C15 tot en met C30, en vormt een voltooide olie met een viscositeit die kleiner is dan 19 10-6 m2.s-1 bij 40 °C. Bevat relatief weinig normale paraffinen.)
649-476-00-7
265-173-9
64742-69-4
L
Paraffinehoudende oliën (aardolie), katalytisch van was ontdane zware; basisolie — niet gespecificeerd
(Een complexe verzameling koolwaterstoffen die wordt verkregen uit een katalytisch wasverwijderend proces. Bestaat uit koolwaterstoffen, overwegend C20 tot en met C50, en vormt een voltooide olie met een viscositeit die minstens 19 10-6 m2.s-1 is bij 40 °C.)
649-477-00-2
265-174-4
64742-70-7
L
Paraffineoliën (aardolie), katalytisch van was ontdane lichte; basisolie — niet gespecificeerd
(Een complexe verzameling koolwaterstoffen die wordt verkregen uit een katalytisch wasverwijderend proces. Bestaat voornamelijk uit koolwaterstoffen, overwegend C15 tot en met C30, en vormt een voltooide olie met een viscositeit die kleiner is dan 19 10-6 m2.s-1 bij 40 °C.)
649-478-00-8
265-176-5
64742-71-8
L
Nafteenhoudende oliën (aardolie), complexe van was ontdane zware; basisolie — niet gespecificeerd
```

### eu-reach-regulation-1907-2006 p-8266be2dc1a9216bfe4185f4 (cited by lk-bc51185e-f36e-4e79-845f-7704a932bf05, lk-bc51185e-f36e-4e79-845f-7704a932bf06)

```text
(Een complexe verzameling koolwaterstoffen die wordt verkregen door verwijdering van niet-vertakte paraffinekoolwaterstoffen als vaste stof door behandeling met een agens zoals ureum. Bestaat uit koolwaterstoffen, overwegend C20 tot en met C50, en vormt een voltooide olie met een viscositeit die minstens 19 10-6 m2.s-1 is bij 40 °C. Bevat relatief weinig normale paraffinen.)
649-479-00-3
265-179-1
64742-75-2
L
Nafteenoliën (aardolie), complexe van was ontdane lichte; basisolie — niet gespecificeerd
(Een complexe verzameling koolwaterstoffen die wordt verkregen uit een katalytisch wasverwijderingsproces. Bestaat uit koolwaterstoffen, overwegend C15 tot en met C30, en vormt een voltooide olie met een viscositeit lager dan 19 10-6 m2.s-1 bij 40 °C. Bevat naar verhouding weinig gewone paraffinen.)
649-480-00-9
265-180-7
64742-76-3
L
Smeeroliën (aardolie), C20-50-, met waterstof behandelde uit neutrale olie verkregen, hoge viscositeit; basisolie — niet gespecificeerd
(Een complexe verzameling koolwaterstoffen, verkregen door de behandeling van lichte vacuümgasolie, zware vacuümgasolie en solventgedeasfalteerde residuolie met waterstof in de aanwezigheid van een katalysator in een proces met twee fasen met tussen de fasen in verwijdering van was. Bestaat voornamelijk uit koolwaterstoffen, overwegend C20 tot en met C50, en vormt een voltooide olie met een viscositeit van ongeveer 112 10-6 m2.s-1 bij 40 °C. Bevat een relatief grote hoeveelheid verzadigde koolwaterstoffen.)
649-481-00-4
276-736-3
72623-85-9
L
Smeeroliën (aardolie), C15-30-, met waterstof behandelde uit neutrale olie verkregen; basisolie — niet gespecificeerd
(Een complexe verzameling koolwaterstoffen, verkregen door de behandeling van lichte vacuümgasolie en zware vacuümgasolie met waterstof in de aanwezigheid van een katalysator in een proces met twee fasen met tussen de fasen in verwijdering van was. Bestaat voornamelijk uit koolwaterstoffen, overwegend C15 tot en met C30, en vormt een voltooide olie met een viscositeit van ongeveer 15 10-6 m2.s-1 bij 40 °C. Bevat een relatief grote hoeveelheid verzadigde koolwaterstoffen.)
649-482-00-X
```

### eu-reach-regulation-1907-2006 p-7fb78afb58789c4b0efe869d (context by lk-bc51185e-f36e-4e79-845f-7704a932bf06)

```text
276-737-9
72623-86-0
L
Smeeroliën (aardolie), C20-50-, uit met waterstof behandelde neutrale olie verkregen; basisolie — niet gespecificeerd
(Een complexe verzameling koolwaterstoffen, verkregen door de behandeling van lichte vacuümgasolie, zware vacuümgasolie en solventgedeasfalteerde residuolie met waterstof in de aanwezigheid van een katalysator in twee fasen met tussen de fasen in verwijdering van was. Bestaat voornamelijk uit koolwaterstoffen, overwegend C20 tot en met C50, en vormt een voltooide olie met een viscositeit van ongeveer 32 10-6 m2.s-1 bij 40 °C. Bevat een relatief grote hoeveelheid verzadigde koolwaterstoffen.)
649-483-00-5
276-738-4
72623-87-1
L
Smeeroliën; basisolie — niet gespecificeerd
(Een complexe verzameling koolwaterstoffen die wordt verkregen uit solventextractie- en wasverwijderingsprocessen. Bestaat voornamelijk uit verzadigde C15-50-koolwaterstoffen.)
649-484-00-0
278-012-2
74869-22-0
L
Destillaten (aardolie), complexe van was ontdane zware paraffinehoudende; basisolie — niet gespecificeerd
(Een complexe verzameling koolwaterstoffen die wordt verkregen door het verwijderen van was uit een zwaar paraffinehoudend destillaat. Bestaat voornamelijk uit koolwaterstoffen, overwegend C20 tot en met C50, en vormt een voltooide olie met een viscositeit groter dan of gelijk aan 19 10-6 m2.s-1 bij 40 °C. Bevat relatief weinig normale paraffinen.)
649-485-00-6
292-613-7
90640-91-8
```

### eu-reach-regulation-1907-2006 p-f1ae219f6e8f5d7819f9ff20 (context by lk-f2b48a77-1bd6-4b01-88e7-5d4ba8227105, lk-f2b48a77-1bd6-4b01-88e7-5d4ba8227110)

```text
Diisobutylftalaat (DIBP)
CAS-nr. 84-69-5
EG-nr. 201-553-2
1. Mogen niet worden gebruikt als stof of in mengsels, afzonderlijk of in een combinatie van de in kolom 1 van deze vermelding genoemde ftalaten, in een concentratie die gelijk is aan of groter is dan 0,1 gewichtsprocent van het weekgemaakte materiaal in speelgoed en kinderverzorgingsartikelen.
2. Mogen niet in de handel worden gebracht in speelgoed of kinderverzorgingsartikelen, afzonderlijk of in een combinatie van de eerste drie in kolom 1 van deze vermelding genoemde ftalaten, in een concentratie die gelijk is aan of groter is dan 0,1 gewichtsprocent van het weekgemaakte materiaal.
Daarnaast mag DIBP ook niet in de handel worden gebracht na 7 juli 2020 in speelgoed of kinderverzorgingsartikelen, afzonderlijk of in combinatie met de eerste drie in kolom 1 van deze vermelding genoemde ftalaten, in een concentratie die gelijk is aan of groter is dan 0,1 gewichtsprocent van het weekgemaakte materiaal.
3. Mogen niet in de handel worden gebracht na 7 juli 2020 in voorwerpen, afzonderlijk of in een combinatie van de in kolom 1 van deze vermelding genoemde ftalaten, in een concentratie die gelijk is aan of groter is dan 0,1 gewichtsprocent van het weekgemaakte materiaal in het voorwerp.
4. Punt 3 is niet van toepassing op:
a) voorwerpen die uitsluitend voor industrieel of landbouwgebruik zijn bestemd, of uitsluitend voor gebruik in de openlucht, op voorwaarde dat geen weekgemaakt materiaal in contact met de menselijke slijmvliezen of in langdurig contact met de menselijke huid komt;
b) luchtvaartuigen die vóór 7 januari 2024 in de handel zijn gebracht, of voorwerpen, ongeacht wanneer deze in de handel zijn gebracht, die uitsluitend zijn bestemd voor gebruik voor het onderhoud of de reparatie van die luchtvaartuigen, voor zover die voorwerpen van essentieel belang zijn voor de veiligheid en luchtwaardigheid van de luchtvaartuigen;
c) motorvoertuigen binnen het toepassingsgebied van Richtlijn 2007/46/EG die vóór 7 januari 2024 in de handel zijn gebracht, of voorwerpen, ongeacht wanneer deze in de handel zijn gebracht, die uitsluitend zijn bestemd voor gebruik voor het onderhoud of de reparatie van die voertuigen, voor zover die voertuigen zonder die voorwerpen niet kunnen functioneren zoals bedoeld;
d) voorwerpen die vóór 7 juli 2020 in de handel zijn gebracht;
e) meetinstrumenten voor gebruik in het laboratorium, of onderdelen daarvan;
f) materialen en voorwerpen bestemd om met levensmiddelen in contact te komen binnen het toepassingsgebied van Verordening (EG) nr. 1935/2004 of Verordening (EU) nr. 10/2011 van de Commissie (*21);
g) medische hulpmiddelen binnen het toepassingsgebied van de Richtlijnen 90/385/EEG, 93/42/EEG of 98/79/EG, of onderdelen daarvan;
h) elektrische en elektronische apparatuur binnen het toepassingsgebied van Richtlijn 2011/65/EU;
i) de primaire verpakking van geneesmiddelen binnen het toepassingsgebied van Verordening (EG) nr. 726/2004, Richtlijn 2001/82/EG of Richtlijn 2001/83/EG;
j) speelgoed en kinderverzorgingsartikelen zoals bedoeld in punt 1 of punt 2.
5. Voor de toepassing van de punten 1, 2, 3 en 4, onder a), wordt verstaan onder:
a)„weekgemaakt materiaal”:
```

### eu-reach-regulation-1907-2006 p-3283a1a37ed602e833085afa (cited by lk-f2b48a77-1bd6-4b01-88e7-5d4ba8227105, lk-f2b48a77-1bd6-4b01-88e7-5d4ba8227110)

```text
een van de volgende homogene materialen:
— polyvinylchloride (pvc), polyvinylideenfluoride (PVDC), polyvinylacetaat (PVA), polyurethanen;
— alle andere polymeren (met inbegrip van onder meer polymeerschuim en rubber materialen) met uitzondering van siliconenrubber en natuurlijke latexcoatings;
— oppervlaktecoatings, antislipcoatings, afwerkingen, decalcomanieën, bedrukkingen;
— kleefstoffen, afdichtingsmiddelen, verf en inkt;
b)„langdurig contact met de menselijke huid”: een voortdurend contact gedurende meer dan 10 minuten of intermitterend contact gedurende een periode van 30 minuten, per dag;
c)„kinderverzorgingsartikel”: artikelen voor het in slaap brengen van kinderen, ontspanning, hygiëne, het voeden van kinderen of het zuigen door kinderen.
6. Voor de toepassing van punt 4, onder b), wordt onder „luchtvaartuig” verstaan:
a) een burgerluchtvaartuig dat is geproduceerd overeenkomstig een typecertificaat afgegeven krachtens Verordening (EG) nr. 216/2008, of overeenkomstig de goedkeuring van een ontwerp die is afgegeven krachtens de nationale regelgeving van een verdragsluitende staat van de Internationale Burgerluchtvaartorganisatie (ICAO), of waarvoor een bewijs van luchtwaardigheid is afgegeven door een verdragsluitende staat van de ICAO krachtens bijlage 8 bij het op 7 december 1944 in Chicago ondertekende Verdrag inzake de internationale burgerluchtvaart, of
b) een militair luchtvaartuig.
▼M5
52. De volgende ftalaten (of andere CAS- en EG-nummers die betrekking hebben op de stof):
a) di-„isononyl”-ftalaat (DINP)
CAS-nr. 28553-12-0 en 68515-48-0
EG-nr. 249-079-5 en 271-090-9
b) di-„isodecyl”-ftalaat (DIDP)
CAS-nr. 26761-40-0 en 68515-49-1
EG-nr. 247-977-1 en 271-091-4
c) di-n-octylftalaat (DNOP)
CAS-nr. 117-84-0
```

### eu-reach-regulation-1907-2006 p-69f8d5c827be5c21503d2891 (context by lk-f2b48a77-1bd6-4b01-88e7-5d4ba8227105, lk-f2b48a77-1bd6-4b01-88e7-5d4ba8227110)

```text
EG-nr. 204-214-7
1. Mogen niet worden gebruikt als stof of in mengsels in een concentratie van meer dan 0,1 gewichtsprocent van het weekgemaakte materiaal in speelgoed- en kinderverzorgingsartikelen die door kinderen in de mond kunnen worden gestopt. ►C6
2. Dergelijk speelgoed en dergelijke kinderverzorgingsartikelen die deze ftalaten bevatten in een concentratie van meer dan 0,1 gewichtsprocent van het weekgemaakte materiaal, mogen niet in de handel gebracht worden. ◄ ►M30 ◄
4. Voor de toepassing van deze vermelding wordt onder „kinderverzorgingsartikel” verstaan: artikelen voor het in slaap brengen van kinderen, ontspanning, hygiëne, het voeden van kinderen of het zuigen door kinderen.
▼M9 —————
▼M5
54. 2-(2-Methoxyethoxy)ethanol (DEGME)
CAS-nr. 111-77-3
EG-nr. 203-906-6
Mag na 27 juni 2010 niet in de handel worden gebracht als bestanddeel, in een concentratie van 0,1 gewichtsprocent of meer, van verven, verfafbijtmiddelen, reinigingsmiddelen, zelfglanzende emulsies en vloerkitten die bestemd zijn voor levering aan het grote publiek.
55. 2-(2-Butoxyethoxy)ethanol (DEGBE)
CAS-nr. 112-34-5
EG-nr. 203-961-6
1. Mag na 27 juni 2010 niet voor het eerst in de handel worden gebracht als bestanddeel, in een concentratie van 3 gewichtsprocent of meer, van spuitverven of spuitreinigingsmiddelen in aerosolen die bestemd zijn voor het grote publiek.
2. Spuitverven en spuitreinigingsmiddelen in aerosolen die DEGBE bevatten en niet aan punt 1 voldoen, mogen na 27 december 2010 niet in de handel worden gebracht voor levering aan het grote publiek.
3. Onverminderd andere communautaire wetgeving betreffende de indeling, verpakking en etikettering van stoffen en mengsels zorgen de leveranciers er vóór het in de handel brengen voor dat op andere verven dan spuitverven, die DEGBE bevatten in een concentratie van 3 gewichtsprocent of meer en in de handel worden gebracht voor levering aan het grote publiek, uiterlijk op 27 december 2010 zichtbaar, leesbaar en onuitwisbaar het volgende wordt vermeld:
„Niet gebruiken in verfspuitapparatuur”.
►M21
56. Methyleendifenyldiisocyanaat (MDI)
CAS-nr. 26447-40-5
```

### eu-reach-regulation-1907-2006 p-c64b487f6aa3e2dfa6dba707 (context by lk-f2b48a77-1bd6-4b01-88e7-5d4ba8227107, lk-f2b48a77-1bd6-4b01-88e7-5d4ba8227111)

```text
60. Acrylamide
CAS-nr. 79-06-1
Mag na 5 november 2012 niet in de handel worden gebracht of worden gebruikt als stof of bestanddeel van mengsels in een concentratie van 0,1 gewichtsprocent of meer voor voegwerk.
▼M16
61. Dimethylfumaraat (DMF)
CAS-nr. 624-49-7
EG-nr. 210-849-0
Mag niet in voorwerpen of delen ervan worden gebruikt in concentraties van meer dan 0,1 mg/kg.
Voorwerpen of delen ervan die DMF bevatten in concentraties van meer dan 0,1 mg/kg, mogen niet in de handel worden gebracht.
▼M20
62.
a) Fenylkwikacetaat
EG-nr. 200-532-5
CAS-nr. 62-38-4
b) Fenylkwikpropionaat
EG-nr. 203-094-3
CAS-nr. 103-27-5
c) Fenylkwik-2-ethylhexanoaat
EG-nr. 236-326-7
CAS-nr. 13302-00-6
```

### eu-reach-regulation-1907-2006 p-46c46a51c2c5640cdde3e617 (cited by lk-f2b48a77-1bd6-4b01-88e7-5d4ba8227107, lk-f2b48a77-1bd6-4b01-88e7-5d4ba8227111)

```text
d) Fenylkwikoctanoaat
EG-nr. -
CAS-nr. 13864-38-5
e) Fenylkwikneodecanoaat
EG-nr. 247-783-7
CAS-nr. 26545-49-3
1. Mag niet worden vervaardigd, in de handel worden gebracht of worden gebruikt als stof of in mengsels na 10 oktober 2017 indien de kwikconcentratie in de mengsels gelijk is aan of hoger is dan 0,01 gewichtsprocent.
2. Voorwerpen of onderdelen ervan die een of meer van deze stoffen bevatten, mogen niet in de handel worden gebracht na 10 oktober 2017 indien de kwikconcentratie in de voorwerpen of enig onderdeel ervan gelijk is aan of hoger is dan 0,01 gewichtsprocent.
▼M18
63. Lood
CAS-nr. 7439-92-1
EG-nr. 231-100-4
en de verbindingen daarvan
1. Mogen niet in de handel gebracht of gebruikt worden in enig afzonderlijk deel van juwelen als de loodconcentratie (uitgedrukt als metaal) in dat deel gelijk aan of groter dan 0,05 gewichtsprocent is.
2. Voor de toepassing van punt 1:
i) wordt onder „juwelen” verstaan juwelen, namaakjuwelen en haaraccessoires, met inbegrip van:
a) armbanden, kettingen en ringen,
b) piercingsieraden,
c) polshorloges en polssieraden,
d) broches en manchetknopen;
```

### eu-reach-regulation-1907-2006 p-e8d415cc09a077246f72cd17 (context by lk-f2b48a77-1bd6-4b01-88e7-5d4ba8227107, lk-f2b48a77-1bd6-4b01-88e7-5d4ba8227111)

```text
ii) omvat „enig afzonderlijk deel” zowel de materialen waarvan de juwelen zijn vervaardigd als de afzonderlijke bestanddelen van de juwelen.
3. Punt 1 is ook van toepassing op afzonderlijke delen wanneer zij in de handel gebracht of gebruikt worden voor het maken van juwelen.
4. Punt 1 is niet van toepassing op:
a) kristalglas zoals omschreven in bijlage I (categorieën 1, 2, 3 en 4) bij Richtlijn 69/493/EEG van de Raad (*14);
b) inwendige onderdelen van horloges, waar de consument niet bij kan komen;
c) natuurlijke edelstenen en halfedelstenen (GN-code 7103 volgens Verordening (EEG) nr. 2658/87), tenzij zij zijn behandeld met lood, loodverbindingen of mengsels die deze stoffen bevatten;
d) email, gedefinieerd als verglaasbare mengsels die voortkomen uit het smelten, verglazen of sinteren van mineralen die bij een temperatuur van minimaal 500 °C worden gesmolten.
5. Punt 1 is niet van toepassing op juwelen die vóór 9 oktober 2013 voor het eerst in de handel gebracht zijn of die vóór 10 december 1961 vervaardigd zijn. ►M31
6. Uiterlijk op 9 oktober 2017 evalueert de Commissie de punten 1 tot en met 5 van deze vermelding in het licht van nieuwe wetenschappelijke informatie, waaronder de beschikbaarheid van alternatieven en de migratie van lood uit de in punt 1 bedoelde voorwerpen, en wijzigt zij deze vermelding indien en voor zover nodig. ◄ ►M31
7. Mogen niet in de handel worden gebracht of worden gebruikt in artikelen die voor het grote publiek bestemd zijn, indien de loodconcentratie (uitgedrukt als metaal) in die voorwerpen of toegankelijke delen ervan gelijk is aan of hoger is dan 0,05 gewichtspercent, en kinderen deze artikelen of delen daarvan bij normale of redelijkerwijs te verwachten omstandigheden van gebruik in de mond kunnen nemen.
Deze limiet is niet van toepassing indien kan worden aangetoond dat de afgifte van lood uit dergelijke voorwerpen of toegankelijke delen daarvan, al dan niet gecoat, niet groter is dan 0,05 μg/cm2 per uur (wat overeenkomt met 0,05 μg/g/h), en voor gecoate voorwerpen, dat de coating afdoende is om ervoor te zorgen dat deze afgifte per tijdseenheid niet wordt overschreden gedurende een periode van ten minste twee jaar van normaal of redelijkerwijze te voorzien gebruik van het voorwerp.
Voor de toepassing van dit punt is de Commissie van oordeel dat een voorwerp of een toegankelijk deel van een voorwerp door kinderen in de mond kan worden gestopt als het kleiner is dan 5 cm in één dimensie of een afneembaar of uitstekend deel van die omvang heeft.
8. Punt 7 is bij wijze van uitzondering niet van toepassing op:
a. sieraden die onder punt 1 vallen;
b. kristalglas zoals omschreven in bijlage I (categorieën 1, 2, 3 en 4) bij Richtlijn 69/493/EEG;
c. natuurlijke edelstenen en halfedelstenen (GN-code 7103 volgens Verordening (EEG) nr. 2658/87), tenzij die zijn behandeld met lood, loodverbindingen of mengsels die deze stoffen bevatten;
d. email, gedefinieerd als verglaasbare mengsels die voortkomen uit het smelten, verglazen of sinteren van mineralen die bij een temperatuur van minimaal 500 °C worden gesmolten;
e. sleutels en sloten, met inbegrip van hangsloten;
f. muziekinstrumenten;
g. artikelen en delen van artikelen bestaande uit messing legeringen, als de loodconcentratie (uitgedrukt als metaal) in de legering niet meer bedraagt dan 0,5 % van het totale gewicht;
```

### eu-reach-regulation-1907-2006 p-32d749ff62005a73ad427020 (context by lk-f52c9128-6e8d-4c45-8847-1da915c0bb08)

```text
649-054-00-2
265-117-3
64742-18-3
Destillaten (aardolie), zuurbehandelde lichte nafteenhoudende; niet of licht geraffineerde basisolie
(Een complexe verzameling koolwaterstoffen die wordt verkregen als het raffinaat uit een zwavelzuurbehandelingsproces. Bestaat uit koolwaterstoffen, overwegend C15 tot en met C30, en vormt een voltooide olie met een viscositeit die kleiner is dan 19 10-6 m2.s-1 bij 40 °C. Bevat relatief weinig normale paraffinen.)
649-055-00-8
265-118-9
64742-19-4
Destillaten (aardolie), zuurbehandelde zware paraffinehoudende; niet of licht geraffineerde basisolie
(Een complexe verzameling koolwaterstoffen die wordt verkregen als het raffinaat uit een zwavelzuurbehandelingsproces. Bestaat voornamelijk uit verzadigde koolwaterstoffen, overwegend C20 tot en met C50, en vormt een voltooide olie met een viscositeit die minstens 19 10-6 m2.s-1 is bij 40 °C.)
649-056-00-3
265-119-4
64742-20-7
Destillaten (aardolie), zuurbehandelde lichte paraffinehoudende; niet of licht geraffineerde basisolie
(Een complexe verzameling koolwaterstoffen die wordt verkregen als het raffinaat uit een zwavelzuurbehandelingsproces. Bestaat voornamelijk uit verzadigde koolwaterstoffen, overwegend C15 tot en met C30, en vormt een voltooide olie met een viscositeit die kleiner is dan 19 10-6 m2.s-1 bij 40 °C.)
649-057-00-9
265-121-5
64742-21-8
Destillaten (aardolie), chemisch geneutraliseerde zware paraffinehoudende; niet of licht geraffineerde basisolie
(Een complexe verzameling koolwaterstoffen die wordt verkregen uit een behandelingsproces waarbij zure materialen worden verwijderd. Bestaat voornamelijk uit koolwaterstoffen, overwegend C20 tot en met C50, en vormt een voltooide olie met een viscositeit die minstens 19 10-6 m2.s-1 is bij 40 °C. Bevat een relatief grote hoeveelheid alifatische koolwaterstoffen.)
```

### eu-reach-regulation-1907-2006 p-f29fffdd246ff3ce5bafc743 (cited by lk-f52c9128-6e8d-4c45-8847-1da915c0bb08)

```text
649-058-00-4
265-127-8
64742-27-4
Destillaten (aardolie), chemisch geneutraliseerde lichte paraffinehoudende; niet of licht geraffineerde basisolie
(Een complexe verzameling koolwaterstoffen die wordt verkregen uit een behandelingsproces waarbij zure materialen worden verwijderd. Bestaat uit koolwaterstoffen, overwegend C15 tot en met C30, en vormt een voltooide olie met een viscositeit die kleiner is dan 19 10-6 m2.s-1 bij 40 °C.)
649-059-00-X
265-128-3
64742-28-5
Destillaten (aardolie), chemisch geneutraliseerde zware nafteenhoudende; niet of licht geraffineerde basisolie
(Een complexe verzameling koolwaterstoffen die wordt verkregen uit een behandelingsproces waarbij zure materialen worden verwijderd. Bestaat uit koolwaterstoffen, overwegend C20 tot en met C50, en vormt een voltooide olie met een viscositeit die minstens 19 10-6 m2.s-1 is bij 40 °C. Bevat relatief weinig normale paraffinen.)
649-060-00-5
265-135-1
64742-34-3
Destillaten (aardolie), chemisch geneutraliseerde lichte nafteenhoudende; niet of licht geraffineerde basisolie
(Een complexe verzameling koolwaterstoffen die wordt verkregen uit een behandelingsproces waarbij zure materialen worden verwijderd. Bestaat uit koolwaterstoffen, overwegend C15 tot en met C30, en vormt een voltooide olie met een viscositeit die kleiner is dan 19 10-6 m2.s-1 bij 40 °C. Bevat relatief weinig normale paraffinen.)
649-061-00-0
265-136-7
64742-35-4
Gassen (aardolie), katalytisch gekraakte nafta depropanisator-topproducten, C3-rijke zuurvrije; Petroleumgas
(Een complexe verzameling koolwaterstoffen, verkregen door fractionering van katalytisch gekraakte koolwaterstoffen en behandeld om zure onzuiverheden te verwijderen. Bestaat uit koolwaterstoffen, met carbonaatnummers tussen C2 tot en met C4, overwegend C3.)
```

### eu-reach-regulation-1907-2006 p-804d56b616c05a832817d66c (context by lk-f52c9128-6e8d-4c45-8847-1da915c0bb08)

```text
649-062-00-6
270-755-0
68477-73-6
►M5 — ◄ K
Gassen (aardolie), katalytische kraker; Petroleumgas
(Een complexe verzameling koolwaterstoffen, verkregen door de destillatie van de producten van een katalytisch kraakproces. Bestaat voornamelijk uit alifatische koolwaterstoffen, met carbonaatnummers overwegend tussen C1 tot en met C6.)
649-063-00-1
270-756-6
68477-74-7
►M5 — ◄ K
Gassen (aardolie), katalytische kraker, C1-5-rijk; Petroleumgas
(Een complexe verzameling koolwaterstoffen, verkregen door de destillatie van de producten van een katalytisch kraakproces. Bevat alifatische koolwaterstoffen, met carbonaatnummers tussen C1 tot en met C6, overwegend C1 tot en met C5.)
649-064-00-7
270-757-1
68477-75-8
►M5 — ◄ K
Gassen (aardolie), katalytisch gepolymeriseerde nafta-stabilisator topfractie, C2-4-rijk; Petroleumgas
(Een complexe verzameling koolwaterstoffen, verkregen door de fractioneringsstabilisatie van katalytisch gepolymeriseerde nafta. Bevat alifatische koolwaterstoffen, met carbonaatnummers C2 tot en met C6, overwegend C2 tot en met C4.)
649-065-00-2
270-758-7
```

### eu-reach-regulation-1907-2006 p-40e8e67ab3fd330ebcb22d32 (context by lk-f52c9128-6e8d-4c45-8847-1da915c0bb11)

```text
284-900-00-0
84989-11-7
M
▼M14
Creosootolie, acenafteenfractie, acenafteenvrij;
Wasolie, herdestillaat;
[De olie die resteert na verwijdering door een kristallisatieproces van acenafteen uit acenafteenolie afkomstig uit koolteer. Bestaat voornamelijk uit naftaleen en alkylnaftalenen.]
648-043-00-X
292-606-9
90640-85-0
M
▼C1
Destillaten (koolteer), zware oliën; zware antraceenolie
(Destillaten die worden verkregen uit de gefractioneerde destillatie van koolteer uit bitumineuze kool, met een kooktraject van ongeveer 240 °C tot 400 °C. Voornamelijk samengesteld uit tri- en polynucleaire koolwaterstoffen en heterocyclische verbindingen.)
648-044-00-5
292-607-4
90640-86-1
Antraceenolie, zuurextract; antraceenolie, extractieresidu
(Een complexe verzameling koolwaterstoffen uit de van base ontdane fractie verkregen door de destillatie van koolteer, met een kooktraject van ongeveer 325 °C tot 365 °C. Bevat voornamelijk antraceen, fenantreen en alkylderivaten daarvan.)
648-046-00-6
```

### eu-reach-regulation-1907-2006 p-a07c9f138dfc7b36ad469023 (cited by lk-f52c9128-6e8d-4c45-8847-1da915c0bb11)

```text
295-274-3
91995-14-1
M
Destillaten (koolteer); zware antraceenolie
(Het destillaat van koolteer met een destillatietraject van ongeveer 100 °C tot 450 °C. Voornamelijk samengesteld uit aromatische koolwaterstoffen met twee- tot viervoudig gecondenseerde ringen, fenolhoudende verbindingen en aromatische stikstofbasen.)
648-047-00-1
266-027-7
65996-92-1
M
Destillaten (koolteer), pek, zware oliën; zware antraceenolie
(Het destillaat dat afkomstig is uit de destillatie van de pek die wordt verkregen uit bitumineuze hogetemperatuurteer. Voornamelijk samengesteld uit tri- en polynucleaire aromatische koolwaterstoffen, met een kooktraject van ongeveer 300 °C tot 470 °C. Het product kan tevens heteroatomen bevatten.)
648-048-00-7
295-312-9
91995-51-6
M
Destillaten (koolteer), pek; zware antraceenolie
(De olie die wordt verkregen uit de condensatie van de dampen uit de warmtebehandeling van pek. Voornamelijk samengesteld uit aromatische verbindingen met twee tot vier ringen en met een kooktraject van ongeveer 200 °C tot meer dan 400 °C.)
648-049-00-2
309-855-7
101316-49-8
```

### eu-reach-regulation-1907-2006 p-1fb2240571361a22422f66f4 (context by lk-f52c9128-6e8d-4c45-8847-1da915c0bb11)

```text
M
Destillaten (koolteer), zware oliën, pyreenfractie; zware antraceenolie, destillaat
(Het herdestillaat dat wordt verkregen uit de gefractioneerde destillatie van pekdestillaat met een kooktraject van ongeveer 350 °C tot 400 °C. Bestaat voornamelijk uit tri- en polynucleaire aromaten en heterocyclische koolwaterstoffen.)
648-050-00-8
295-304-5
91995-42-5
M
Destillaten (koolteer), pek, pyreenfractie; zware antraceenolie, destillaat
(Het herdestillaat dat wordt verkregen uit de gefractioneerde destillatie van pekdestillaat en een kooktraject heeft van ongeveer 380 °C tot 410 °C. Voornamelijk samengesteld uit tri- en polynucleaire aromatische koolwaterstoffen en heterocyclische verbindingen.)
648-051-00-3
295-313-4
91995-52-7
M
Paraffinewassen (kool), bruinkool-hogetemperatuurteer, behandeld met kool; steenkoolteerextract
(Een complexe verzameling koolwaterstoffen die wordt verkregen door de behandeling van lignietcarbonisatieteer met geactiveerde kool om sporenbestanddelen en onzuiverheden te verwijderen. Bestaat voornamelijk uit verzadigde vertakte en niet-vertakte koolwaterstoffen, overwegend groter dan C12.)
648-052-00-9
308-296-6
97926-76-6
M
Paraffinewassen (kool), bruinkool-hogetemperatuurteer, behandeld met kool; steenkoolteerextract
```

### eu-reach-regulation-1907-2006 p-83498585d16588c619b56914 (context by lk-f52c9128-6e8d-4c45-8847-1da915c0bb12)

```text
94114-54-2
J
Gasolie (kool), solventextractie, met waterstof gekraakte nafta
(Motorbrandstof, geproduceerd door het omvormen van de gezuiverde naftafractie van de producten van het met waterstof kraken van koolextract of de oplossing geproduceerd door het vloeibaarsolventextractie- of het superkritisch gas-extractieproces, met een kooktraject van ongeveer 30 °C tot 180 °C. Bestaat voornamelijk uit aromatische en naftenische verbindingen en alkylderivaten daarvan en alkylkoolwaterstoffen, overwegend C4 tot en met C9.)
648-151-00-7
302-691-7
94114-55-3
J
Destillaten (kool), solventextractie met waterstof gekraakte middenfractie
(Destillaat, verkregen door het met waterstof kraken van koolextract of de oplossing geproduceerd door het vloeibaarsolventextractie- of het superkritisch gas-extractieproces, met een kooktraject van ongeveer 180 °C tot 300 °C. Bestaat voornamelijk uit aromatische verbindingen met twee ringen, gehydrogeneerde aromatische en naftenische verbindingen en alkylderivaten daarvan en alkanen, overwegend C9 tot en met C14. Stikstof, zwavel en zuurstof bevattende verbindingen zijn eveneens aanwezig.)
648-152-00-2
302-692-2
94114-56-4
J
Destillaten (kool), solventextractie met waterstof gekraakte gehydrogeneerde middenfractie
(Destillaat, verkregen door de hydrogenering van de met waterstof gekraakte middenfractie van koolextract of de oplossing geproduceerd door het vloeibaarsolventextractie- of het superkritisch gas-extractieproces, met een kooktraject van ongeveer 180 °C tot 280 °C. Bestaat voornamelijk uit gehydrogeneerde aromatische verbindingen met twee ringen en alkylderivaten daarvan en alkanen, overwegend C9 tot en met C14.)
648-153-00-8
302-693-8
94114-57-5
J
```

### eu-reach-regulation-1907-2006 p-292e74b3e0471f0fbdf411e2 (cited by lk-f52c9128-6e8d-4c45-8847-1da915c0bb12)

```text
Lichte olie (kool), semi-verkooksingsproces; lichte olie
(De vluchtige organische vloeistof die wordt gecondenseerd uit het gas dat vrijkomt bij de destructieve destillatie van kool bij lage temperatuur (minder dan 700 °C). Voornamelijk samengesteld uit C6-10-koolwaterstoffen.)
648-156-00-4
292-635-7
90641-11-5
J
Extracten (aardolie), licht nafteenhoudend destillaatsolvent
649-001-00-3
265-102-1
64742-03-6
►M5 — ◄
Extracten (aardolie), zwaar paraffinehoudend destillaatsolvent
649-002-00-9
265-103-7
64742-04-7
►M5 — ◄
Extracten (aardolie), licht paraffinehoudend destillaatsolvent
649-003-00-4
265-104-2
64742-05-8
```

### eu-reach-regulation-1907-2006 p-5e4f8f92c945eb4f7733f606 (context by lk-f52c9128-6e8d-4c45-8847-1da915c0bb12)

```text
►M5 — ◄
Extracten (aardolie), zwaar nafteenhoudend destillaatsolvent
649-004-00-X
265-111-0
64742-11-6
►M5 — ◄
Extracten (aardolie), licht vacuümgasoliesolvent
649-005-00-5
295-341-7
91995-78-7
►M5 — ◄
Koolwaterstoffen, C26-55-, rijk aan aromaten
649-006-00-0
307-753-7
97722-04-8
►M5 — ◄
Residuen (aardolie), atmosferische destillatietoren; stookolie
(Een complex residu, verkregen door atmosferische destillatie van ruwe olie. Bestaat uit koolwaterstoffen, overwegend groter dan C20 en kokend boven ongeveer 350 °C. Deze stroom bevat waarschijnlijk 5 of meer gewichtsprocenten aromatische koolwaterstoffen met vier- tot zesvoudig gecondenseerde ringen.)
649-008-00-1
265-045-2
```

