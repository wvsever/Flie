# Blind review bundle

Other reviewers' conclusions (`review`, `secondOpinions`) are removed. Do not open `docs/legal-knowledge/review/results/` or `docs/legal-knowledge/research-results/` for these IDs before your own assessment is written.

## Checks run by the orchestrator

The orchestrator ran these corpus checks at the base commit. Copy the entries unchanged into the result's `checks` array and do not run the two checks yourself.

```json
[
 {
  "command": "python3 scripts/legal-review.py check --blind",
  "result": "PASS",
  "kind": "EVIDENCE",
  "seconds": 26.5,
  "detail": "run by the remote factory executor at 39b51a047e99e7ee868ce9ef1e4a9b10374c2ca1"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 3.8,
  "detail": "run by the remote factory executor at 39b51a047e99e7ee868ce9ef1e4a9b10374c2ca1"
 }
]
```

## lk-23a37551-f4df-4ce2-9b2b-6e505d0bfa5d

- inputSha256: `e22fb2fb6868a6cf8253cfae54b0d8e5731bc6c06a4303930ff0e228e093318a`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-fe96d6f8ff8916afbb7bc01f (context), eu-clp-regulation-1272-2008/p-9293e0dff69ca68bbf12b1a6 (cited), eu-clp-regulation-1272-2008/p-f7cb615b726d8647631b3f87 (cited), eu-clp-regulation-1272-2008/p-11b9f418bcb893a143755623 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-23a37551-f4df-4ce2-9b2b-6e505d0bfa5d","kind":"obligation","title":"CLP Annex VI: label name and bracketed information","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-9293e0dff69ca68bbf12b1a6","quote":"Onverminderd artikel 17, lid 2, moet voor stoffen die in deel 3 voorkomen een van de daar gegeven benamingen als naam van de stof op het etiket worden gebruikt. Voor sommige stoffen is tussen vierkante haken aanvullende informatie vermeld om identificatie van de stof te vergemakkelijken. Deze aanvullende informatie hoeft niet op het etiket te worden vermeld."},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-f7cb615b726d8647631b3f87","quote":"Voor sommige stoffen worden gegevens over verontreinigingen vermeld; in dat geval wordt de naam van de stof gevolgd door de tekst: „(met ≥ xx % verontreiniging)”. In dat geval maakt de informatie tussen haakjes deel uit van de naam en moet ook deze op het etiket worden vermeld."}],"actor":{"text":"Supplier labelling a listed substance","evidenceIds":["e1","e2"]},"action":{"text":"Use a listed substance name on the label subject to Article 17(2); bracketed identification information need not appear, but the specified parenthesised impurity information forms part of the name and must appear.","evidenceIds":["e1","e2"]},"limitations":["Draft reading of archived CLP consolidated Dutch text of 1 July 2026; package rq-c5a7249c2798dea292e377bc81780f5d. Verify authentic publication, amendments, referenced annexes, table columns and applicable notes.","Annex IV and VI wording is not Article 62 despite inherited index labels. Label selection is not a standalone workplace instruction, site-specific risk assessment or automatic chemical classification. Check product-specific safety data sheets, Belgian requirements and supplier role. Empty arrays do not establish absence of conditions or exceptions."]}
```

## lk-249b7b28-a746-4a80-aa2d-52244403b1f5

- inputSha256: `87313535d956152e0f9295400d5ab1eb58d8bd2cafc1de408d955cc889f9dcaf`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-9293e0dff69ca68bbf12b1a6 (context), eu-clp-regulation-1272-2008/p-f7cb615b726d8647631b3f87 (cited), eu-clp-regulation-1272-2008/p-11b9f418bcb893a143755623 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-249b7b28-a746-4a80-aa2d-52244403b1f5","kind":"obligation","title":"CLP Annex VI: overlapping group entries","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-f7cb615b726d8647631b3f87","quote":"In sommige gevallen kunnen bepaalde stoffen onder meer dan een groepsvermelding vallen. In dat geval moet de etikettering van de stof voldoen aan de etiketteringsvoorschriften voor beide groepsvermeldingen. Wanneer verschillende indelingen voor hetzelfde gevaar worden gegeven, wordt voor de strengste indeling gekozen."}],"actor":{"text":"Classifier or supplier","evidenceIds":["e1"]},"action":{"text":"Apply both group entries' labelling requirements when a substance falls under multiple groups, and choose the stricter classification where classifications differ for the same hazard.","evidenceIds":["e1"]},"limitations":["Draft reading of archived CLP consolidated Dutch text of 1 July 2026; package rq-c5a7249c2798dea292e377bc81780f5d. Verify authentic publication, amendments, referenced annexes, table columns and applicable notes.","Annex IV and VI wording is not Article 62 despite inherited index labels. Label selection is not a standalone workplace instruction, site-specific risk assessment or automatic chemical classification. Check product-specific safety data sheets, Belgian requirements and supplier role. Empty arrays do not establish absence of conditions or exceptions."]}
```

## lk-280a8cc7-e2c4-4af6-8523-71cb66909b4a

- inputSha256: `a5636218975ea33ebeb25f4ffdaac92342fd86d2d339c1d6d999d8f63ec7a8a8`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-77d86b37b1773711142d2de0 (context), eu-clp-regulation-1272-2008/p-8cf547484cba78500315c546 (cited), eu-clp-regulation-1272-2008/p-04a29a1bf6732dbcfe1c7324 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-280a8cc7-e2c4-4af6-8523-71cb66909b4a","kind":"definition","title":"CLP Annex VI: carbon monoxide classification entry","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-8cf547484cba78500315c546","quote":"006-001-00-2 | koolstofmonoxide | 211-128-3 | 630-08-0 | Flam. Gas 1 Press. Gas Repr. 1A Acute Tox. 3 * STOT RE 1 | H220 H360D *** H331 H372 ** | GHS02 GHS04 GHS06 GHS08 Dgr | H220 H360D *** H331 H372 ** | | | U"}],"actor":{"text":"Classifier","evidenceIds":["e1"]},"action":{"text":"Recognise the exact carbon monoxide entry 006-001-00-2 (CAS 630-08-0), including the listed reproductive toxicity and repeated exposure target-organ classifications; verify all row fields and notes.","evidenceIds":["e1"]},"limitations":["Draft reading of archived CLP consolidated Dutch text of 1 July 2026; package rq-22841224c3fe06574c0d00e9255691e9. Verify authentic publication, amendments, referenced annexes, table columns and applicable notes.","Annex VI wording is not Article 62 despite inherited index labels. No automatic classification of mixtures, workplace exposure threshold, or executable rule. Verify precise substance identity, applicable entry notes, product-specific safety data sheets and role. Empty arrays do not establish absence of conditions or exceptions."]}
```

## lk-373c61f3-2771-4c8b-947b-8965687ab517

- inputSha256: `2e4506c68f99759bbd02ccb541d7a6b3709508d95ddf8b5096a6d27f3a651633`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-448cc3f543ca53a8d02bfbe8 (context), eu-clp-regulation-1272-2008/p-930f6f0e953276d4233783d4 (cited), eu-clp-regulation-1272-2008/p-bc725bdef10cab3ee3818411 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-373c61f3-2771-4c8b-947b-8965687ab517","kind":"exception","title":"CLP Annex VI Note L: DMSO extract evidence","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-930f6f0e953276d4233783d4","quote":"De geharmoniseerde indeling van de stof als kankerverwekkend is van toepassing, tenzij kan worden aangetoond dat zij minder dan 3 % dimethylsulfoxide-extract bevat, gemeten volgens IP 346 („Determination of polycyclic aromatics in unused lubricating base oils and asphaltene free petroleum fractions — Dimethyl sulphoxide extraction refractive index method”, Institute of Petroleum, Londen), in welk geval ook voor die gevarenklasse de stof overeenkomstig titel II van deze verordening wordt ingedeeld."}],"actor":{"text":"Classifier","evidenceIds":["e1"]},"action":{"text":"For an entry carrying Note L, classify carcinogenicity under Title II instead of the harmonised classification only if the specified DMSO-extract condition measured by IP 346 is demonstrated.","evidenceIds":["e1"]},"quantities":[{"text":"Strictly below 3% DMSO extract measured according to IP 346.","evidenceIds":["e1"]}],"limitations":["Draft reading of archived CLP consolidated Dutch text of 1 July 2026; package rq-22841224c3fe06574c0d00e9255691e9. Verify authentic publication, amendments, referenced annexes, table columns and applicable notes.","Annex VI wording is not Article 62 despite inherited index labels. No automatic classification of mixtures, workplace exposure threshold, or executable rule. Verify precise substance identity, applicable entry notes, product-specific safety data sheets and role. Empty arrays do not establish absence of conditions or exceptions."]}
```

## lk-3c2097a0-811d-4c95-8c64-3909a8b322a4

- inputSha256: `671f6cd3019d07ad13a9cead047d0013194daf268c7b9276099c8062da00be44`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-6a5e88047de7e6da52a8fab3 (context), eu-clp-regulation-1272-2008/p-20a09a9fee64c7c5c3456f6c (cited), eu-clp-regulation-1272-2008/p-d520f30170dc33374bf3e302 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-3c2097a0-811d-4c95-8c64-3909a8b322a4","kind":"threshold","title":"CLP Annex VI Notes 8 and 9: formaldehyde release","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-20a09a9fee64c7c5c3456f6c","quote":"De indeling van een mengsel als kankerverwekkend is van toepassing, tenzij kan worden aangetoond dat de theoretische maximumconcentratie van formaldehyde die kan vrijkomen uit het mengsel zoals het in de handel wordt gebracht, ongeacht de bron, lager is dan 0,1 %."},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-20a09a9fee64c7c5c3456f6c","quote":"De indeling van een mengsel als mutageen is van toepassing, tenzij kan worden aangetoond dat de theoretische maximumconcentratie van formaldehyde die kan vrijkomen uit het mengsel zoals het in de handel wordt gebracht, ongeacht de bron, lager is dan 1 %."}],"actor":{"text":"Classifier","evidenceIds":["e1","e2"]},"action":{"text":"For entries carrying the respective notes, carcinogenic or mutagenic mixture classification applies unless the specified theoretical maximum formaldehyde release concentration from the marketed mixture, irrespective of source, is shown to be below the relevant threshold.","evidenceIds":["e1","e2"]},"quantities":[{"text":"Note 8: strictly below 0.1%; Note 9: strictly below 1%. Not workplace air limits.","evidenceIds":["e1","e2"]}],"limitations":["Draft reading of archived CLP consolidated Dutch text of 1 July 2026; package rq-22841224c3fe06574c0d00e9255691e9. Verify authentic publication, amendments, referenced annexes, table columns and applicable notes.","Annex VI wording is not Article 62 despite inherited index labels. No automatic classification of mixtures, workplace exposure threshold, or executable rule. Verify precise substance identity, applicable entry notes, product-specific safety data sheets and role. Empty arrays do not establish absence of conditions or exceptions."]}
```

## lk-45b7f987-b301-4ee2-83d6-b66acc1c7248

- inputSha256: `f5d0c908d33f54fcee983a356fb1c06a4f5a7c59a17f3343d3002f69b4f7c4fb`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-77162c2f852fa4276dc7b85b (context), eu-clp-regulation-1272-2008/p-23fe088294906c4aaf26fd87 (cited), eu-clp-regulation-1272-2008/p-65414944c4c94f0f4ecccadb (context)

```json
{"schemaVersion":"1.1.0","id":"lk-45b7f987-b301-4ee2-83d6-b66acc1c7248","kind":"definition","title":"CLP Annex VI: lead powder and massive lead have distinct entries","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-23fe088294906c4aaf26fd87","quote":"082-013-00-1 | loodpoeder; [deeltjesdiameter < 1 mm] | 231-100-4 | 7439-92-1"},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-23fe088294906c4aaf26fd87","quote":"082-014-00-7 | massief lood: [deeltjesdiameter ≥ 1 mm] | 231-100-4 | 7439-92-1"}],"actor":{"text":"Classifier identifying a lead substance","evidenceIds":["e1","e2"]},"action":{"text":"Distinguish harmonised entries by physical form; CAS alone is insufficient.","evidenceIds":["e1","e2"]},"quantities":[{"text":"Particle diameter below 1 mm versus at least 1 mm.","evidenceIds":["e1","e2"]}],"limitations":["Draft reading of archived CLP consolidated Dutch text of 1 July 2026; package rq-928b7e43351301354e4d1b815e109d95. Verify authentic publication, surrounding provisions, referenced annexes, exceptions, amendments and actor-specific applicability. Empty exceptions does not establish that none exist.","Annex table and section wording is not Article 62 merely because the mechanical index carries that label. A construction company using a purchased product is not automatically a manufacturer, importer or notification submitter. No verified effective period or executable rule."]}
```

## lk-5404e341-e6a1-4f4d-b132-3229aee26453

- inputSha256: `723d979be38762fd3a88d97201985c521fe4826c9fd2ab3f564d9f4fc2d821cc`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-448cc3f543ca53a8d02bfbe8 (context), eu-clp-regulation-1272-2008/p-930f6f0e953276d4233783d4 (cited), eu-clp-regulation-1272-2008/p-bc725bdef10cab3ee3818411 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-5404e341-e6a1-4f4d-b132-3229aee26453","kind":"obligation","title":"CLP Annex VI Note C: isomer identity","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-930f6f0e953276d4233783d4","quote":"In dat geval moet de leverancier op het etiket vermelden of de stof een specifiek isomeer of een mengsel van isomeren is."}],"actor":{"text":"Supplier","evidenceIds":["e1"]},"action":{"text":"Where Note C applies, indicate on the label whether the substance is a specific isomer or a mixture of isomers.","evidenceIds":["e1"]},"limitations":["Draft reading of archived CLP consolidated Dutch text of 1 July 2026; package rq-22841224c3fe06574c0d00e9255691e9. Verify authentic publication, amendments, referenced annexes, table columns and applicable notes.","Annex VI wording is not Article 62 despite inherited index labels. No automatic classification of mixtures, workplace exposure threshold, or executable rule. Verify precise substance identity, applicable entry notes, product-specific safety data sheets and role. Empty arrays do not establish absence of conditions or exceptions."]}
```

## lk-6f5f8594-9a7a-4e16-a4cf-000000000012

- inputSha256: `8ee3611f8b3812fe197cec84a8b4f34de1b185a54d036ae70ac334663aeb8867`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-21b9a78dc057f6eed997aa4b (context), eu-clp-regulation-1272-2008/p-d43856e082c146aca1a7faaa (cited), eu-clp-regulation-1272-2008/p-1779b34ccd27e8a13997e190 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-6f5f8594-9a7a-4e16-a4cf-000000000012","kind":"definition","title":"CLP Annex VI: Bis(2-methoxyethyl) phthalate (607-228-00-5)","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-d43856e082c146aca1a7faaa","quote":"607-228-00-5 | bis(2-methoxyethyl)ftalaat | 204-212-6 | 117-82-8 | Repr. 1B | H360Df | GHS08 Dgr | H360Df"}],"actor":{"text":"Substance classifier","evidenceIds":["e1"]},"action":{"text":"Identify the exact Annex VI entry 607-228-00-5 for Bis(2-methoxyethyl) phthalate and consider its archived classification column: Repr. 1B. Match the entry description, identifiers and applicable notes before relying on the classification.","evidenceIds":["e1"]},"conditions":[{"text":"Only for the substance or group as defined by this particular entry; check any identity qualifiers, exclusions and notes in the quoted row.","evidenceIds":["e1"]}],"limitations":["Draft reading of archived CLP consolidated Dutch text of 1 July 2026; package rq-928b7e43351301354e4d1b815e109d95. Verify authentic publication, amendments, referenced annexes, table geometry and applicable notes.","Annex VI entries are not Article 62 despite inherited index labels. No automatic mixture classification, workplace exposure limit, permission to use a substance, or executable rule. Verify precise substance identity, product-specific safety data sheets, separate restrictions and role. Empty arrays do not establish absence of conditions or exceptions."]}
```

## lk-6f5f8594-9a7a-4e16-a4cf-000000000014

- inputSha256: `441d7bb355bd00a0b22f7adb74163a0983585adce4038d22b8fc4c35397fade9`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-f167ba668f1645e116c16470 (context), eu-clp-regulation-1272-2008/p-de7cf687af7767e8df24bd70 (cited), eu-clp-regulation-1272-2008/p-afa3d027cff389727e977e72 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-6f5f8594-9a7a-4e16-a4cf-000000000014","kind":"definition","title":"CLP Annex VI: 3,7-Dimethylocta-2,6-dienenitrile (608-067-00-3)","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-de7cf687af7767e8df24bd70","quote":"608-067-00-3 | 3,7-dimethylocta-2,6-dieennitril | 225-918-0 | 5146-66-7 | Muta. 1B | H340 | GHS08 Dgr | H340"}],"actor":{"text":"Substance classifier","evidenceIds":["e1"]},"action":{"text":"Identify the exact Annex VI entry 608-067-00-3 for 3,7-Dimethylocta-2,6-dienenitrile and consider its archived classification column: Muta. 1B. Match the entry description, identifiers and applicable notes before relying on the classification.","evidenceIds":["e1"]},"conditions":[{"text":"Only for the substance or group as defined by this particular entry; check any identity qualifiers, exclusions and notes in the quoted row.","evidenceIds":["e1"]}],"limitations":["Draft reading of archived CLP consolidated Dutch text of 1 July 2026; package rq-928b7e43351301354e4d1b815e109d95. Verify authentic publication, amendments, referenced annexes, table geometry and applicable notes.","Annex VI entries are not Article 62 despite inherited index labels. No automatic mixture classification, workplace exposure limit, permission to use a substance, or executable rule. Verify precise substance identity, product-specific safety data sheets, separate restrictions and role. Empty arrays do not establish absence of conditions or exceptions."]}
```

## lk-6f5f8594-9a7a-4e16-a4cf-000000000015

- inputSha256: `c152e3996aca87426aa24dd38f4c5889b27a69af1e2898a457d7404e6122a39d`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-afa3d027cff389727e977e72 (context), eu-clp-regulation-1272-2008/p-065f586744f2d8f09690999a (cited), eu-clp-regulation-1272-2008/p-ca4d3dd7768e235a5901915d (context)

```json
{"schemaVersion":"1.1.0","id":"lk-6f5f8594-9a7a-4e16-a4cf-000000000015","kind":"definition","title":"CLP Annex VI: 2-Nitronaphthalene (609-038-00-8)","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-065f586744f2d8f09690999a","quote":"609-038-00-8 | 2-nitronaftaleen | 209-474-5 | 581-89-5 | Carc. 1B Aquatic Chronic 2 | H350 H411 | GHS08 GHS09 Dgr | H350 H411"}],"actor":{"text":"Substance classifier","evidenceIds":["e1"]},"action":{"text":"Identify the exact Annex VI entry 609-038-00-8 for 2-Nitronaphthalene and consider its archived classification column: Carc. 1B Aquatic Chronic 2. Match the entry description, identifiers and applicable notes before relying on the classification.","evidenceIds":["e1"]},"conditions":[{"text":"Only for the substance or group as defined by this particular entry; check any identity qualifiers, exclusions and notes in the quoted row.","evidenceIds":["e1"]}],"limitations":["Draft reading of archived CLP consolidated Dutch text of 1 July 2026; package rq-928b7e43351301354e4d1b815e109d95. Verify authentic publication, amendments, referenced annexes, table geometry and applicable notes.","Annex VI entries are not Article 62 despite inherited index labels. No automatic mixture classification, workplace exposure limit, permission to use a substance, or executable rule. Verify precise substance identity, product-specific safety data sheets, separate restrictions and role. Empty arrays do not establish absence of conditions or exceptions."]}
```

## lk-6f5f8594-9a7a-4e16-a4cf-000000000016

- inputSha256: `8c5328955d0f4f248489e176597b0de6528fdd6941fe74734bb5ea4ec8de19af`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-c03506c19fc00ee3bad196fe (context), eu-clp-regulation-1272-2008/p-3f2212c619930bed38b4eb52 (cited), eu-clp-regulation-1272-2008/p-7b6a512b1084fda2979ac5dc (context)

```json
{"schemaVersion":"1.1.0","id":"lk-6f5f8594-9a7a-4e16-a4cf-000000000016","kind":"definition","title":"CLP Annex VI: 1-Chloro-4-nitrobenzene (610-005-00-5)","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-3f2212c619930bed38b4eb52","quote":"610-005-00-5 | 1-chloor-4-nitrobenzeen | 202-809-6 | 100-00-5 | Carc. 2 Muta. 2 Acute Tox. 3 * Acute Tox. 3 * Acute Tox. 3 * STOT RE 2 * Aquatic Chronic 2 | H351 H341 H331 H311 H301 H373 ** H411 | GHS06 GHS08 GHS09 Dgr | H351 H341 H331 H311 H301 H373 ** H411"}],"actor":{"text":"Substance classifier","evidenceIds":["e1"]},"action":{"text":"Identify the exact Annex VI entry 610-005-00-5 for 1-Chloro-4-nitrobenzene and consider its archived classification column: Carc. 2 Muta. 2 Acute Tox. 3 * Acute Tox. 3 * Acute Tox. 3 * STOT RE 2 * Aquatic Chronic 2. Match the entry description, identifiers and applicable notes before relying on the classification.","evidenceIds":["e1"]},"conditions":[{"text":"Only for the substance or group as defined by this particular entry; check any identity qualifiers, exclusions and notes in the quoted row.","evidenceIds":["e1"]}],"limitations":["Draft reading of archived CLP consolidated Dutch text of 1 July 2026; package rq-928b7e43351301354e4d1b815e109d95. Verify authentic publication, amendments, referenced annexes, table geometry and applicable notes.","Annex VI entries are not Article 62 despite inherited index labels. No automatic mixture classification, workplace exposure limit, permission to use a substance, or executable rule. Verify precise substance identity, product-specific safety data sheets, separate restrictions and role. Empty arrays do not establish absence of conditions or exceptions."]}
```

## lk-6f5f8594-9a7a-4e16-a4cf-000000000017

- inputSha256: `223fb550b3ed7cd5cfb8bcdebe739323a4a8d5c4020a737bbcb13e1aa2c3fabd`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-3f2212c619930bed38b4eb52 (context), eu-clp-regulation-1272-2008/p-7b6a512b1084fda2979ac5dc (cited), eu-clp-regulation-1272-2008/p-6fb380f47e8b13ed3ff00ed8 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-6f5f8594-9a7a-4e16-a4cf-000000000017","kind":"definition","title":"CLP Annex VI: Benzidine-based azo dyes (611-024-00-1)","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-7b6a512b1084fda2979ac5dc","quote":"611-024-00-1 | azokleurstoffen op basis van benzidine; 4,4'-diarylazobifenylkleurstoffen, tenzij elders in deze bijlage vermeld | — | — | Carc. 1B | H350 | GHS08 Dgr | H350 | | | A"}],"actor":{"text":"Substance classifier","evidenceIds":["e1"]},"action":{"text":"Identify the exact Annex VI entry 611-024-00-1 for Benzidine-based azo dyes and consider its archived classification column: Carc. 1B. Match the entry description, identifiers and applicable notes before relying on the classification.","evidenceIds":["e1"]},"conditions":[{"text":"Only for the substance or group as defined by this particular entry; check any identity qualifiers, exclusions and notes in the quoted row.","evidenceIds":["e1"]}],"limitations":["Draft reading of archived CLP consolidated Dutch text of 1 July 2026; package rq-928b7e43351301354e4d1b815e109d95. Verify authentic publication, amendments, referenced annexes, table geometry and applicable notes.","Annex VI entries are not Article 62 despite inherited index labels. No automatic mixture classification, workplace exposure limit, permission to use a substance, or executable rule. Verify precise substance identity, product-specific safety data sheets, separate restrictions and role. Empty arrays do not establish absence of conditions or exceptions."]}
```

## lk-6f5f8594-9a7a-4e16-a4cf-000000000019

- inputSha256: `da4dda40851d94eb34381adfecb0001a65cfcb4d923423a1305fed829a6f6bfd`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-fb987be49ca8c05e27a9e124 (context), eu-clp-regulation-1272-2008/p-330a43472ee619578e11ded9 (cited), eu-clp-regulation-1272-2008/p-79f7772af4076829865cf708 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-6f5f8594-9a7a-4e16-a4cf-000000000019","kind":"definition","title":"CLP Annex VI: Aniline (612-008-00-7)","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-330a43472ee619578e11ded9","quote":"612-008-00-7 | aniline | 200-539-3 | 62-53-3 | Carc. 2 Muta. 2 Acute Tox. 3 * Acute Tox. 3 * Acute Tox. 3 * STOT RE 1 Eye Dam. 1 Skin Sens. 1 Aquatic Acute 1 | H351 H341 H331 H311 H301 H372 ** H318 H317 H400 | GHS06 GHS08 GHS05 GHS09 Dgr | H351 H341 H331 H311 H301 H372 ** H318 H317 H400 | | * STOT RE 1; H372: C ≥ 1 % STOT RE 2; H373: 0,2 % ≤ C < 1 %"}],"actor":{"text":"Substance classifier","evidenceIds":["e1"]},"action":{"text":"Identify the exact Annex VI entry 612-008-00-7 for Aniline and consider its archived classification column: Carc. 2 Muta. 2 Acute Tox. 3 * Acute Tox. 3 * Acute Tox. 3 * STOT RE 1 Eye Dam. 1 Skin Sens. 1 Aquatic Acute 1. Match the entry description, identifiers and applicable notes before relying on the classification.","evidenceIds":["e1"]},"conditions":[{"text":"Only for the substance or group as defined by this particular entry; check any identity qualifiers, exclusions and notes in the quoted row.","evidenceIds":["e1"]}],"limitations":["Draft reading of archived CLP consolidated Dutch text of 1 July 2026; package rq-928b7e43351301354e4d1b815e109d95. Verify authentic publication, amendments, referenced annexes, table geometry and applicable notes.","Annex VI entries are not Article 62 despite inherited index labels. No automatic mixture classification, workplace exposure limit, permission to use a substance, or executable rule. Verify precise substance identity, product-specific safety data sheets, separate restrictions and role. Empty arrays do not establish absence of conditions or exceptions."]}
```

## lk-6f5f8594-9a7a-4e16-a4cf-000000000020

- inputSha256: `76ef9444c4b518a441cc2da012a77c85e3d885766245e020e55542949f531178`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-330a43472ee619578e11ded9 (context), eu-clp-regulation-1272-2008/p-79f7772af4076829865cf708 (cited), eu-clp-regulation-1272-2008/p-b148c6b7779ee0d9efefa74b (context)

```json
{"schemaVersion":"1.1.0","id":"lk-6f5f8594-9a7a-4e16-a4cf-000000000020","kind":"definition","title":"CLP Annex VI: p-Phenylenediamine (612-028-00-6)","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-79f7772af4076829865cf708","quote":"612-028-00-6 | p-fenyleendiamine | 203-404-7 | 106-50-3 | Acute Tox. 3 * Acute Tox. 3 * Acute Tox. 3 * Eye Irrit. 2 Skin Sens. 1 Aquatic Acute 1 Aquatic Chronic 1 | H331 H311 H301 H319 H317 H400 H410 | GHS06 GHS09 Dgr | H331 H311 H301 H319 H317 H410"}],"actor":{"text":"Substance classifier","evidenceIds":["e1"]},"action":{"text":"Identify the exact Annex VI entry 612-028-00-6 for p-Phenylenediamine and consider its archived classification column: Acute Tox. 3 * Acute Tox. 3 * Acute Tox. 3 * Eye Irrit. 2 Skin Sens. 1 Aquatic Acute 1 Aquatic Chronic 1. Match the entry description, identifiers and applicable notes before relying on the classification.","evidenceIds":["e1"]},"conditions":[{"text":"Only for the substance or group as defined by this particular entry; check any identity qualifiers, exclusions and notes in the quoted row.","evidenceIds":["e1"]}],"limitations":["Draft reading of archived CLP consolidated Dutch text of 1 July 2026; package rq-928b7e43351301354e4d1b815e109d95. Verify authentic publication, amendments, referenced annexes, table geometry and applicable notes.","Annex VI entries are not Article 62 despite inherited index labels. No automatic mixture classification, workplace exposure limit, permission to use a substance, or executable rule. Verify precise substance identity, product-specific safety data sheets, separate restrictions and role. Empty arrays do not establish absence of conditions or exceptions."]}
```

## lk-6f5f8594-9a7a-4e16-a4cf-000000000021

- inputSha256: `571370c73e88d46dc9b19b586fb9b5e346579a2b18bbf1cce096574e3513083e`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-330a43472ee619578e11ded9 (context), eu-clp-regulation-1272-2008/p-79f7772af4076829865cf708 (cited), eu-clp-regulation-1272-2008/p-b148c6b7779ee0d9efefa74b (context)

```json
{"schemaVersion":"1.1.0","id":"lk-6f5f8594-9a7a-4e16-a4cf-000000000021","kind":"definition","title":"CLP Annex VI: Benzidine (612-042-00-2)","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-79f7772af4076829865cf708","quote":"612-042-00-2 | benzidine; 1,1'-bifenyl-4,4'-diamine; 4,4'-diaminobifenyl; bifenyl-4,4'-yleendiamine | 202-199-1 | 92-87-5 | Carc. 1A Acute Tox. 4 * Aquatic Acute 1 Aquatic Chronic 1 | H350 H302 H400 H410 | GHS08 GHS07 GHS09 Dgr | H350 H302 H410 | | Carc. 1A; H350: C ≥ 0,01 %"}],"actor":{"text":"Substance classifier","evidenceIds":["e1"]},"action":{"text":"Identify the exact Annex VI entry 612-042-00-2 for Benzidine and consider its archived classification column: Carc. 1A Acute Tox. 4 * Aquatic Acute 1 Aquatic Chronic 1. Match the entry description, identifiers and applicable notes before relying on the classification.","evidenceIds":["e1"]},"conditions":[{"text":"Only for the substance or group as defined by this particular entry; check any identity qualifiers, exclusions and notes in the quoted row.","evidenceIds":["e1"]}],"limitations":["Draft reading of archived CLP consolidated Dutch text of 1 July 2026; package rq-928b7e43351301354e4d1b815e109d95. Verify authentic publication, amendments, referenced annexes, table geometry and applicable notes.","Annex VI entries are not Article 62 despite inherited index labels. No automatic mixture classification, workplace exposure limit, permission to use a substance, or executable rule. Verify precise substance identity, product-specific safety data sheets, separate restrictions and role. Empty arrays do not establish absence of conditions or exceptions."]}
```

## lk-a4c73e1b-05f0-4b6a-91d1-1b3cfa028d86

- inputSha256: `06e1ad57b62e3cb920291f26298dcb4f060c6d6ffcb0f00164a2b914ed77ea68`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-8f547678badd7ce05d5b20e1 (context), eu-clp-regulation-1272-2008/p-448cc3f543ca53a8d02bfbe8 (cited), eu-clp-regulation-1272-2008/p-930f6f0e953276d4233783d4 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-a4c73e1b-05f0-4b6a-91d1-1b3cfa028d86","kind":"obligation","title":"CLP Annex VI: harmonised aquatic M-factors","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-448cc3f543ca53a8d02bfbe8","quote":"Indien voor stoffen die als gevaarlijk voor het aquatisch milieu zijn ingedeeld in de categorieën Aquatic Acute 1 of Aquatic Chronic 1 een M-factor geharmoniseerd is, is die M-factor in tabel 3 aangegeven in dezelfde kolom als de specifieke concentratiegrenzen. Indien zowel voor Aquatic Acute 1 als voor Aquatic Chronic 1 een M-factor geharmoniseerd is, wordt elke M-factor op dezelfde regel vermeld als de bijbehorende onderverdeling. Indien in tabel 3 slechts één M-factor staat en de stof als Aquatic Acute 1 en Aquatic Chronic 1 is ingedeeld, gebruikt de fabrikant, importeur of downstreamgebruiker die M-factor voor de indeling van een mengsel dat deze stof bevat voor acuut aquatisch gevaar en aquatisch gevaar op lange termijn met de optelmethode. Is in tabel 3 geen M-factor aangegeven, dan bepaalt de fabrikant, importeur of downstreamgebruiker op basis van de voor de stof beschikbare gegevens een of meer M-factoren. Voor de bepaling en het gebruik van M-factoren, zie punt 4.1.3.5.5.5 van bijlage I."}],"actor":{"text":"Manufacturer, importer or downstream user","evidenceIds":["e1"]},"action":{"text":"Use the harmonised M-factor for the applicable aquatic hazard subdivision when classifying mixtures by the summation method; if both Acute 1 and Chronic 1 are assigned and only one M-factor is listed, use it for both. Determine M-factors from available data if none are listed.","evidenceIds":["e1"]},"limitations":["Draft reading of archived CLP consolidated Dutch text of 1 July 2026; package rq-22841224c3fe06574c0d00e9255691e9. Verify authentic publication, amendments, referenced annexes, table columns and applicable notes.","Annex VI wording is not Article 62 despite inherited index labels. No automatic classification of mixtures, workplace exposure threshold, or executable rule. Verify precise substance identity, applicable entry notes, product-specific safety data sheets and role. Empty arrays do not establish absence of conditions or exceptions."]}
```

## lk-ac4b431e-aa23-421e-87b0-7e6339544448

- inputSha256: `addd08268dc9670468c7f03970b9100ef4e0ef06db956864ebd56398413159d8`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-448cc3f543ca53a8d02bfbe8 (context), eu-clp-regulation-1272-2008/p-930f6f0e953276d4233783d4 (cited), eu-clp-regulation-1272-2008/p-bc725bdef10cab3ee3818411 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-ac4b431e-aa23-421e-87b0-7e6339544448","kind":"exception","title":"CLP Annex VI Note M: benzo(a)pyrene evidence","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-930f6f0e953276d4233783d4","quote":"De geharmoniseerde indeling van de stof als kankerverwekkend is van toepassing, tenzij kan worden aangetoond dat zij minder dan 0,005 % (g/g) benzo(a)pyreen (Einecs-nr. 200-028-5) bevat, in welk geval ook voor die gevarenklasse de stof overeenkomstig titel II van deze verordening wordt ingedeeld."}],"actor":{"text":"Classifier","evidenceIds":["e1"]},"action":{"text":"For an entry carrying Note M, classify carcinogenicity under Title II instead of the harmonised classification only if the specified low benzo(a)pyrene content is demonstrated.","evidenceIds":["e1"]},"quantities":[{"text":"Strictly below 0.005% by weight benzo(a)pyrene (EC 200-028-5).","evidenceIds":["e1"]}],"limitations":["Draft reading of archived CLP consolidated Dutch text of 1 July 2026; package rq-22841224c3fe06574c0d00e9255691e9. Verify authentic publication, amendments, referenced annexes, table columns and applicable notes.","Annex VI wording is not Article 62 despite inherited index labels. No automatic classification of mixtures, workplace exposure threshold, or executable rule. Verify precise substance identity, applicable entry notes, product-specific safety data sheets and role. Empty arrays do not establish absence of conditions or exceptions."]}
```

## lk-b7d14694-c15f-47a2-9220-d71d01ff2d10

- inputSha256: `921f941fcf716e3665403f83b5e1ed7991b06035d84afb68f586589c43caf68d`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-448cc3f543ca53a8d02bfbe8 (context), eu-clp-regulation-1272-2008/p-930f6f0e953276d4233783d4 (cited), eu-clp-regulation-1272-2008/p-bc725bdef10cab3ee3818411 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b7d14694-c15f-47a2-9220-d71d01ff2d10","kind":"exception","title":"CLP Annex VI Note K: documented butadiene content","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-930f6f0e953276d4233783d4","quote":"De geharmoniseerde indeling van de stof als kankerverwekkend of mutageen is van toepassing, tenzij kan worden aangetoond dat zij minder dan 0,1 % (g/g) 1,3-butadieen (Einecs-nr. 203-450-8) bevat, in welk geval ook voor die gevarenklassen de stof overeenkomstig titel II van deze verordening wordt ingedeeld. Als de stof niet als kankerverwekkend of mutageen wordt ingedeeld, gelden hiervoor minimaal de voorzorgsmaatregelen (P102-)P210-P403."}],"actor":{"text":"Classifier","evidenceIds":["e1"]},"action":{"text":"For an entry carrying Note K, use Title II for carcinogenicity and mutagenicity instead of the harmonised classification only if the stated low butadiene content can be demonstrated; apply the minimum precautionary statements in the note where the substance is not classified for those hazards.","evidenceIds":["e1"]},"quantities":[{"text":"Strictly below 0.1% by weight 1,3-butadiene (EC 203-450-8).","evidenceIds":["e1"]}],"limitations":["Draft reading of archived CLP consolidated Dutch text of 1 July 2026; package rq-22841224c3fe06574c0d00e9255691e9. Verify authentic publication, amendments, referenced annexes, table columns and applicable notes.","Annex VI wording is not Article 62 despite inherited index labels. No automatic classification of mixtures, workplace exposure threshold, or executable rule. Verify precise substance identity, applicable entry notes, product-specific safety data sheets and role. Empty arrays do not establish absence of conditions or exceptions."]}
```

## lk-be42bf4a-48a5-4cab-9e74-7d8447ec345a

- inputSha256: `1d14f67ae30300cf71a5d28492421ee9d9299b816683ce40180a926978893b72`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-28fe0b25061c460bb1f0c89f (context), eu-clp-regulation-1272-2008/p-07af55f9c637ee2429014c91 (cited), eu-clp-regulation-1272-2008/p-1d26c6510913d677eaebb3c6 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-be42bf4a-48a5-4cab-9e74-7d8447ec345a","kind":"definition","title":"CLP Annex VI: cadmium carbonate entry","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-07af55f9c637ee2429014c91","quote":"048-012-00-5 | cadmiumcarbonaat | 208-168-9 | 513-78-0 | Carc. 1B Muta. 1B Acute Tox. 4 * Acute Tox. 4 * Acute Tox. 4 * STOT RE 1 Aquatic Acute 1 Aquatic Chronic 1 | H350 H340 H332 H312 H302 H372 (nier, bot) H400 H410 | GHS08 GHS07 GHS09 Dgr | H350 H340 H332 H312 H302 H372 (nier, bot) H410 | | | A1"}],"actor":{"text":"Classifier","evidenceIds":["e1"]},"action":{"text":"Identify cadmium carbonate entry 048-012-00-5 (CAS 513-78-0), including listed Carc. 1B and Muta. 1B classifications.","evidenceIds":["e1"]},"limitations":["Draft reading of archived CLP consolidated Dutch text of 1 July 2026; package rq-22841224c3fe06574c0d00e9255691e9. Verify authentic publication, amendments, referenced annexes, table columns and applicable notes.","Annex VI wording is not Article 62 despite inherited index labels. No automatic classification of mixtures, workplace exposure threshold, or executable rule. Verify precise substance identity, applicable entry notes, product-specific safety data sheets and role. Empty arrays do not establish absence of conditions or exceptions."]}
```

## lk-bf284f5c-2b18-45f1-bf56-000000000009

- inputSha256: `1eb1d31084ec3be8245d3c38c818db8657c57ddee9d0ab598ee5a1020babb4d3`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-1350f41e21f60fd637b41dbd (context), eu-clp-regulation-1272-2008/p-4b2b735174f813c9e7bef335 (cited), eu-clp-regulation-1272-2008/p-77d86b37b1773711142d2de0 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-bf284f5c-2b18-45f1-bf56-000000000009","kind":"definition","title":"CLP Annex VI: beryllium classification","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-4b2b735174f813c9e7bef335","quote":"004-001-00-7 | beryllium | 231-150-7 | 7440-41-7 | Carc. 1B Acute Tox. 2 * Acute Tox. 3 * STOT RE 1 Eye Irrit. 2 STOT SE 3 Skin Irrit. 2 Skin Sens. 1 | H350i H330 H301 H372 ** H319 H335 H315 H317 | GHS06 GHS08 Dgr | H350i H330 H301 H372 ** H319 H335 H315 H317"}],"actor":{"text":"Substance classifier","evidenceIds":["e1"]},"action":{"text":"Identify beryllium entry 004-001-00-7, CAS 7440-41-7, including Carc. 1B and the listed acute toxicity, target organ and sensitisation categories; verify starred notes.","evidenceIds":["e1"]},"limitations":["Draft reading of archived CLP consolidated Dutch text of 1 July 2026; package rq-22841224c3fe06574c0d00e9255691e9. Verify authentic publication, amendments, referenced provisions and actor-specific applicability.","Annex and footnote content is not Article 62 despite inherited index labels. No automatic chemical classification, workplace safety instruction, or executable rule. Verify precise identity, complete table and parent provision, and product-specific safety data sheets."]}
```

## lk-bf284f5c-2b18-45f1-bf56-000000000010

- inputSha256: `885c895cfc8187eea685c08f738262b2a1400947c863a0acaf7f2e253e74ef87`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-bd4bf9e251dd8e49c0ddb0a3 (context), eu-clp-regulation-1272-2008/p-25e41387f936a1dc5fac7f72 (cited), eu-clp-regulation-1272-2008/p-bcaca9efc3f6eaa7ce96791f (context)

```json
{"schemaVersion":"1.1.0","id":"lk-bf284f5c-2b18-45f1-bf56-000000000010","kind":"definition","title":"CLP Annex VI: phenylbis(2,4,6-trimethylbenzoyl)phosphine oxide","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-25e41387f936a1dc5fac7f72","quote":"015-189-00-5 | fenylbis(2,4,6-trimethylbenzoyl)-fosfineoxide | 423-340-5 | 162881-26-7 | Skin Sens. 1A Aquatic Chronic 4 | H317 H413 | GHS07 Wng | H317 H413"}],"actor":{"text":"Substance classifier","evidenceIds":["e1"]},"action":{"text":"Identify entry 015-189-00-5, CAS 162881-26-7, including Skin Sens. 1A and Aquatic Chronic 4 in the archived entry.","evidenceIds":["e1"]},"limitations":["Draft reading of archived CLP consolidated Dutch text of 1 July 2026; package rq-22841224c3fe06574c0d00e9255691e9. Verify authentic publication, amendments, referenced provisions and actor-specific applicability.","Annex and footnote content is not Article 62 despite inherited index labels. No automatic chemical classification, workplace safety instruction, or executable rule. Verify precise identity, complete table and parent provision, and product-specific safety data sheets."]}
```

## lk-bf284f5c-2b18-45f1-bf56-000000000011

- inputSha256: `18d16483e708c390e5b5524dbfbf1ad5b6656ecb2bdf88d58bf6438f9f8479c2`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-3cfbae85cb124af0f53ee6e4 (context), eu-clp-regulation-1272-2008/p-5c6ec5c92d1ef05d9bc90557 (cited), eu-clp-regulation-1272-2008/p-1820b60e4ca2ebac5cc5175e (context)

```json
{"schemaVersion":"1.1.0","id":"lk-bf284f5c-2b18-45f1-bf56-000000000011","kind":"definition","title":"CLP Annex VI: hydrocracked heavy petroleum distillates","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-5c6ec5c92d1ef05d9bc90557","quote":"649-453-00-1 | destillaten (aardolie), zware waterstofgekraakte; basisolie — niet gespecifieerd; [een complexe verzameling koolwaterstoffen, verkregen door destillatie van de producten van een waterstofkraakproces. Bestaat voornamelijk uit verzadigde koolwaterstoffen, C15 tot en met C39, met een kooktraject van ongeveer 260 oC tot 600 oC (500 oF tot 1 112 oF).] | 265-077-7 | 64741-76-0 | Carc. 1B | H350 | GHS08 Dgr | H350 | | | L"}],"actor":{"text":"Substance classifier","evidenceIds":["e1"]},"action":{"text":"Identify entry 649-453-00-1, CAS 64741-76-0, with Carc. 1B and Note L. Check the note and identity before applying the classification.","evidenceIds":["e1"]},"limitations":["Draft reading of archived CLP consolidated Dutch text of 1 July 2026; package rq-beea1d156676c6d7d0ad6fcd1800856e. Verify authentic publication, amendments, referenced provisions and actor-specific applicability.","Annex and footnote content is not Article 62 despite inherited index labels. No automatic chemical classification, workplace safety instruction, or executable rule. Verify precise identity, complete table and parent provision, and product-specific safety data sheets."]}
```

## lk-c34ea3a0-cff3-4f4f-86e7-9c57172aa75b

- inputSha256: `12592c0e4d17396ad293a17973ebdf2e8488b7934766074a72770a01917ef918`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-ebc2117df62022950611f073 (context), eu-clp-regulation-1272-2008/p-25adef588aa34076e1015a1c (cited), eu-clp-regulation-1272-2008/p-05e4019d6107d24c43f4cea8 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-c34ea3a0-cff3-4f4f-86e7-9c57172aa75b","kind":"definition","title":"CLP Annex VI: anthracene oil carbazole fraction entry","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-25adef588aa34076e1015a1c","quote":"648-107-00-7 | antraceenolie, antraceenpasta, carbazoolfractie; antraceenolie, fractie; [een complexe verzameling koolwaterstoffen uit de destillatie van antraceen die wordt verkregen door kristallisatie van antraceenolie uit uit bitumineuze kool afkomstige hogetemperatuurteer, met een kooktraject van ongeveer 350 oC tot 360 oC (662 oF tot 680 oF). Bevat hoofdzakelijk antraceen, carbazool en fenantreen.] | 295-276-4 | 91995-16-3 | Carc. 1B Muta. 1B | H350 H340 | GHS08 Dgr | H350 H340 | | | JM"}],"actor":{"text":"Classifier","evidenceIds":["e1"]},"action":{"text":"Identify entry 648-107-00-7 (CAS 91995-16-3) and its listed Carc. 1B and Muta. 1B classifications; verify applicable notes J and M.","evidenceIds":["e1"]},"limitations":["Draft reading of archived CLP consolidated Dutch text of 1 July 2026; package rq-beea1d156676c6d7d0ad6fcd1800856e. Verify authentic publication, amendments, referenced annexes, table columns and applicable notes.","Annex VI entries and Annex VIII wording are not Article 62 despite inherited index labels. No automatic classification of mixtures, workplace exposure threshold, or executable rule. Construction use of a purchased product does not itself establish importer or downstream-user placing-on-market status. Empty arrays do not establish absence of conditions or exceptions."]}
```

## lk-f2e894aa-60c6-40c9-9758-04df8e793d01

- inputSha256: `a7a4702232ea71e552082f92e3756c7face44bde8aab4d485c0eaecd067e4c73`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-83d91a3992b0b16e771b5351 (context), eu-clp-regulation-1272-2008/p-6b345d7f106ce33e37a5aee6 (cited), eu-clp-regulation-1272-2008/p-20b61ceece569a2a5a2b9e10 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-f2e894aa-60c6-40c9-9758-04df8e793d01","kind":"definition","title":"CLP Annex VI: petroleum deethaniser overhead gases entry","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-6b345d7f106ce33e37a5aee6","quote":"649-069-00-4 | gassen (aardolie), deëthanisator-topproducten; petroleumgas; [een complexe verzameling koolwaterstoffen, verkregen door de destillatie van de gas- en benzinefracties uit een katalytisch kraakproces. Bevat voornamelijk ethaan en ethyleen.] | 270-768-1 | 68477-86-1 | Press. Gas Flam. Gas 1 Carc. 1A Muta. 1B | H220 H350 H340 | GHS04 GHS02 GHS08 Dgr | H220 H350 H340 | | | K U"}],"actor":{"text":"Classifier","evidenceIds":["e1"]},"action":{"text":"Identify entry 649-069-00-4 (CAS 68477-86-1), with the listed pressurised gas, flammability, carcinogenicity and mutagenicity classifications; verify notes K and U.","evidenceIds":["e1"]},"limitations":["Draft reading of archived CLP consolidated Dutch text of 1 July 2026; package rq-beea1d156676c6d7d0ad6fcd1800856e. Verify authentic publication, amendments, referenced annexes, table columns and applicable notes.","Annex VI entries and Annex VIII wording are not Article 62 despite inherited index labels. No automatic classification of mixtures, workplace exposure threshold, or executable rule. Construction use of a purchased product does not itself establish importer or downstream-user placing-on-market status. Empty arrays do not establish absence of conditions or exceptions."]}
```

## lk-fc9a9080-922e-4197-9e80-5a3fda4bcb4e

- inputSha256: `590fb8454b2deac827d0adb399a90ec377d8621c73b34ec9c414d0d39409854e`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-d520f30170dc33374bf3e302 (context), eu-clp-regulation-1272-2008/p-1350f41e21f60fd637b41dbd (cited), eu-clp-regulation-1272-2008/p-4b2b735174f813c9e7bef335 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-fc9a9080-922e-4197-9e80-5a3fda4bcb4e","kind":"obligation","title":"CLP Annex VI: physical hazard confirmation","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-1350f41e21f60fd637b41dbd","quote":"Voor sommige vermeldingen kon geen juiste indeling voor fysische gevaren worden vastgesteld, omdat niet voldoende gegevens beschikbaar zijn om de indelingscriteria in deze verordening toe te passen. De vermelding kan worden geplaatst in een andere (ook hogere) categorie of zelfs een andere gevarenklasse dan aangegeven. De juiste indeling wordt bevestigd door tests."},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-1350f41e21f60fd637b41dbd","quote":"De vermeldingen met fysische gevaren die door tests moeten worden bevestigd, worden aangegeven met **** in tabel 3."}],"actor":{"text":"Classifier","evidenceIds":["e1","e2"]},"action":{"text":"Recognise the four-asterisk notation as indicating physical hazard classification requiring confirmation by tests; the correct classification may differ in category or class.","evidenceIds":["e1","e2"]},"limitations":["Draft reading of archived CLP consolidated Dutch text of 1 July 2026; package rq-22841224c3fe06574c0d00e9255691e9. Verify authentic publication, amendments, referenced annexes, table columns and applicable notes.","Annex VI wording is not Article 62 despite inherited index labels. No automatic classification of mixtures, workplace exposure threshold, or executable rule. Verify precise substance identity, applicable entry notes, product-specific safety data sheets and role. Empty arrays do not establish absence of conditions or exceptions."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### eu-clp-regulation-1272-2008 p-fe96d6f8ff8916afbb7bc01f (context by lk-23a37551-f4df-4ce2-9b2b-6e505d0bfa5d)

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

### eu-clp-regulation-1272-2008 p-9293e0dff69ca68bbf12b1a6 (cited by lk-23a37551-f4df-4ce2-9b2b-6e505d0bfa5d, lk-249b7b28-a746-4a80-aa2d-52244403b1f5)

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

### eu-clp-regulation-1272-2008 p-f7cb615b726d8647631b3f87 (cited by lk-23a37551-f4df-4ce2-9b2b-6e505d0bfa5d, lk-249b7b28-a746-4a80-aa2d-52244403b1f5)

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

### eu-clp-regulation-1272-2008 p-11b9f418bcb893a143755623 (context by lk-23a37551-f4df-4ce2-9b2b-6e505d0bfa5d, lk-249b7b28-a746-4a80-aa2d-52244403b1f5)

```text
▼M4
Aerosol | Aerosol 1 Aerosol 2 Aerosol 3
▼C1
Oxiderend gas | Ox. Gas 1
Gassen onder druk | Press. Gas (*1)
Ontvlambare vloeistof | Flam. Liq. 1 Flam. Liq. 2 Flam. Liq. 3
Ontvlambare vaste stof | Flam. Sol. 1 Flam. Sol. 2
Zelfontledende stof of mengsel | Self-react. A Self-react. B Self-react. CD Self-react. EF Self-react. G
Pyrofore vloeistof | Pyr. Liq. 1
Pyrofore vaste stof | Pyr. Sol. 1
Voor zelfverhitting vatbare stof of mengsel | Self-heat. 1 Self-heat. 2
Stof die of mengsel dat in contact met water ontvlambare gassen ontwikkelt | Water-react. 1 Water-react. 2 Water-react. 3
Oxiderende vloeistof | Ox. Liq. 1 Ox. Liq. 2 Ox. Liq. 3
Oxiderende vaste stof | Ox. Sol. 1 Ox. Sol. 2 Ox. Sol. 3
Organisch peroxide | Org. Perox. A Org. Perox. B Org. Perox. CD Org. Perox. EF Org. Perox. G
Voor metalen bijtend(e) stof of mengsel | Met. Corr. 1
▼M19
Ongevoelig gemaakte ontplofbare stoffen | Desen. Expl. 1 Desen. Expl. 2 Desen. Expl. 3 Desen. Expl. 4
▼C1
Acute toxiciteit | Acute Tox. 1 Acute Tox. 2 Acute Tox. 3 Acute Tox. 4
```

### eu-clp-regulation-1272-2008 p-77d86b37b1773711142d2de0 (context by lk-280a8cc7-e2c4-4af6-8523-71cb66909b4a, lk-bf284f5c-2b18-45f1-bf56-000000000009)

```text
005-004-01-3 | trialkylboranen, vloeibaar | — | — | Pyr. Liq. 1 Skin Corr. 1B | H250 H314 | GHS02 GHS05 Dgr | H250 H314 | | | A
▼M36
005-005-00-1 | trimethylboraat | 204-468-9 | 121-43-7 | Flam. Liq. 3 Repr. 1B Acute Tox. 4* | H226 H360FD H312 | GHS02 GHS08 GHS07 Dgr | H226 H360FD H312 | | | 11
▼M16
005-006-00-7 | dibutyltinwaterstofboraat | 401-040-5 | 75113-37-0 | Repr. 1B Muta. 2 STOT RE 1 Acute Tox. 4 * Acute Tox. 4 * Eye Dam. 1 Skin Sens. 1 Aquatic Acute 1 Aquatic Chronic 1 | H360FD H341 H372** H312 H302 H318 H317 H400 H410 | GHS05 GHS08 GHS07 GHS09 Dgr | H360FD H341 H372** H312 H302 H318 H317 H410
▼M34
005-007-00-2 | boorzuur; [1] boorzuur [2] | 233-139-2 [1] 234-343-4 [2] | 10043-35-3 [1] 11113-50-1 [2] | Repr. 1B | H360FD | GHS08 Dgr | H360FD | | | 11
005-008-00-8 | diboortrioxide | 215-125-8 | 1303-86-2 | Repr. 1B | H360FD | GHS08 Dgr | H360FD | | | 11
▼M16
005-009-00-3 | tetrabutylammonium-butyltrifenylboraat | 418-080-4 | 120307-06-4 | Skin Sens. 1 Aquatic Acute 1 Aquatic Chronic 1 | H317 H400 H410 | GHS07 GHS09 Wng | H317 H410
005-010-00-9 | N, N-dimethylaniliniumtetrakis(pentafluorfenyl)boraat | 422-050-6 | 118612-00-3 | Carc. 2 Acute Tox. 4 * Skin Irrit. 2 Eye Dam. 1 | H351 H302 H315 H318 | GHS08 GHS05 GHS07 Dgr | H351 H302 H315 H318
▼M34
005-011-00-4 | tetraboordinatriumheptaoxide, hydraat; [1] dinatriumtetraboraat, watervrij; [2] orthoboorzuur, natriumzout; [3] dinatriumtetraboraat-decahydraat; [4] dinatriumtetraboraat-pentahydraat [5] | 235-541-3 [1] 215-540-4 [2] 237-560-2 [3] 215-540-4 [4] 215-540-4 [5] | 12267-73-1 [1] 1330-43-4 [2] 13840-56-7 [3] 1303-96-4 [4] 12179-04-3 [5] | Repr. 1B | H360FD | GHS08 Dgr | H360FD | | | 11
▼M16
005-012-00-X | diëthyl{4-[1,5,5-tris(4-diëthylaminofenyl)penta-2,4-diënylideen]cyclohexa-2,5-diënylideen}ammonium-butyltrifenylboraat | 418-070-1 | 141714-54-7 | Skin Sens. 1 Aquatic Acute 1 Aquatic Chronic 1 | H317 H400 H410 | GHS07 GHS09 Wng | H317 H410
005-013-00-5 | diëthylmethoxyboraan | 425-380-9 | 7397-46-8 | Pyr. Liq. 1 Acute Tox. 4 * Acute Tox. 4 * Acute Tox. 4 * STOT RE 2 * Skin Corr. 1B Skin Sens. 1 Aquatic Chronic 4 | H250 H332 H312 H302 H373** H314 H317 H413 | GHS02 GHS05 GHS08 GHS07 Dgr | H250 H332 H312 H302 H373** H314 H317 H413
005-014-00-0 | 4-formylfenylboronzuur | 438-670-5 | 87199-17-5 | Skin Sens. 1 | H317 | GHS07 Wng | H317
005-015-00-6 | 1-chloormethyl-4-fluor-1,4-diazoniabicyclo[2.2.2]octaanbis(tetrafluorboraat) | 414-380-4 | 140681-55-6 | Acute Tox. 4 * Eye Dam. 1 Skin Sens. 1 Aquatic Chronic 3 | H302 H318 H317 H412 | GHS05 GHS07 Dgr | H302 H318 H317 H412
005-016-00-1 | tetrabutylammonium-butyl-tris-(4-tert-butylfenyl)boraat | 431-370-5 | — | Aquatic Chronic 4 | H413 | — | H413
▼M36 —————
```

### eu-clp-regulation-1272-2008 p-8cf547484cba78500315c546 (cited by lk-280a8cc7-e2c4-4af6-8523-71cb66909b4a)

```text
▼M13
005-020-00-3 | dinatriumoctaboraat watervrij; [1] dinatriumoctaboraat tetrahydraat [2] | 234-541-0 [1] 234-541-0 [2] | 12008-41-2 [1] 12280-03-4 [2] | Repr. 1B | H360FD | GHS08 Dgr | H360FD
▼M36
005-022-00-4 | perboorzuur, natriumzout [1] perboorzuur, natriumzout, monohydraat [2], perboorzuur (HBO(O2)), natriumzout, monohydraat [3] natriumperoxoboraat [4], natriumperboraat [5] | 234-390-0 [1] 234-390-0 [2] — [3] — [4] 239-172-9 [5] | 11138-47-9 [1] 12040-72-1 [2] 10332-33-9 [3] — [4] 15120-21-5 [5] | Ox. Sol. 3 Repr. 1B Acute Tox. 3 Acute Tox. 4 STOT SE 3 Eye Dam. 1 | H272 H360FD H331 H302 H335 H318 | GHS03 GHS08 GHS06 GHS05 Dgr | H272 H360FD H331 H302 H335 H318 | | inademing: ATE = 0,75 mg/l (stofdeeltjes of nevels) oraal: ATE = 890 mg/kg lg Eye Dam. 1; H318: C ≥ 22 % Eye Irrit. 2; H319: 14 % ≤ C < 22 % | 11
005-023-00-X | perboorzuur (H3BO2(O2)), mononatriumzout, trihydraat [1] perboorzuur, natriumzout, tetrahydraat [2] perboorzuur (HBO(O2)), natriumzout, tetrahydraat [3] natriumperoxoboraat, hexahydraat [4] | 239-172-9 [1] 234-390-0 [2] — [3] — [4] | 13517-20-9 [1] 37244-98-7 [2] 10486-00-7 [3] — [4] | Repr. 1B Acute Tox. 4 STOT SE 3 Eye Dam. 1 | H360FD H332 H335 H318 | GHS08 GHS05 GHS07 Dgr | H360FD H332 H335 H318 | | inademing: ATE = 1,2 mg/l (stofdeeltjes of nevels) Eye Dam. 1; H318: C ≥ 36 % Eye Irrit. 2; H319: 22 % ≤ C < 36 % | 11
005-024-00-5 | natriumperoxometaboraat | 231-556-4 | 7632-04-4 | Ox. Sol. 2 Repr. 1B Acute Tox. 3 Acute Tox. 4 STOT SE 3 Eye Dam. 1 | H272 H360FD H331 H302 H335 H318 | GHS03 GHS08 GHS06 GHS05 Dgr | H272 H360FD H331 H302 H335 H318 | | inademing: ATE = 0,62 mg/l (stofdeeltjes of nevels) oraal: ATE = 730 mg/kg lg Eye Dam. 1; H318: C ≥ 22 % Eye Irrit. 2; H319: 14 % ≤ C < 22 % | 11
▼M16
006-001-00-2 | koolstofmonoxide | 211-128-3 | 630-08-0 | Flam. Gas 1 Press. Gas Repr. 1A Acute Tox. 3 * STOT RE 1 | H220 H360D *** H331 H372 ** | GHS02 GHS04 GHS06 GHS08 Dgr | H220 H360D *** H331 H372 ** | | | U
006-002-00-8 | fosgeen; carbonylchloride | 200-870-3 | 75-44-5 | Press. Gas Acute Tox. 2 * Skin Corr. 1B | H330 H314 | GHS04 GHS06 GHS05 Dgr | H330 H314 | | | U
006-003-00-3 | koolstofdisulfide | 200-843-6 | 75-15-0 | Flam. Liq. 2 Repr. 2 STOT RE 1 Eye Irrit. 2 Skin Irrit. 2 | H225 H361fd H372 ** H319 H315 | GHS02 GHS08 GHS07 Dgr | H225 H361fd H372 ** H319 H315 | | Repr. 2; H361fd: C ≥ 1 % STOT RE 1; H372: C ≥ 1 % STOT RE 2; H373: 0,2 % ≤ C < 1 %
006-004-00-9 | calciumcarbide | 200-848-3 | 75-20-7 | Water-react. 1 | H260 | GHS02 Dgr | H260 | | | T
006-005-00-4 | thiram (ISO); tetramethylthiuramdisulfide | 205-286-2 | 137-26-8 | Acute Tox. 4 * Acute Tox. 4 * STOT RE 2 * Eye Irrit. 2 Skin Irrit. 2 Skin Sens. 1 Aquatic Acute 1 Aquatic Chronic 1 | H332 H302 H373 ** H319 H315 H317 H400 H410 | GHS08 GHS07 GHS09 Wng | H332 H302 H373 ** H319 H315 H317 H410 | | M = 10
006-006-00-X | waterstofcyanide; cyaanwaterstof; blauwzuur | 200-821-6 | 74-90-8 | Flam. Liq. 1 Acute Tox. 2 * Aquatic Acute 1 Aquatic Chronic 1 | H224 H330 H400 H410 | GHS02 GHS06 GHS09 Dgr | H224 H330 H410
006-006-01-7 | waterstofcyanide … %; cyaanwaterstof … %; blauwzuur … % | 200-821-6 | 74-90-8 | Acute Tox. 2 * Acute Tox. 1 Acute Tox. 2 * Aquatic Acute 1 Aquatic Chronic 1 | H330 H310 H300 H400 H410 | GHS06 GHS09 Dgr | H330 H310 H300 H410 | | | B
006-007-00-5 | zouten van waterstofcyanide met uitzondering van complexe cyaniden zoals hexacyanoferraten(II), hexacyanoferraten(III) en kwikoxycyanide, tenzij elders in deze bijlage vermeld | — | — | Acute Tox. 2 * Acute Tox. 1 Acute Tox. 2 * Aquatic Acute 1 Aquatic Chronic 1 | H330 H310 H300 H400 H410 | GHS06 GHS09 Dgr | H330 H310 H300 H410 | EUH032 | | A
006-008-00-0 | antu (ISO); 1-(1-naftyl)-2-thio-ureum | 201-706-3 | 86-88-4 | Acute Tox. 2 * Carc. 2 | H300 H351 | GHS06 GHS08 Dgr | H300 H351
006-009-00-6 | 1-isopropyl-3-methylpyrazool-5-yldimethylcarbamaat; isolan | 204-318-2 | 119-38-0 | Acute Tox. 1 Acute Tox. 2 * | H310 H300 | GHS06 Dgr | H310 H300
006-010-00-1 | 5,5-dimethyl-3-oxocyclohex-1-enyldimethylcarbamaat; 5,5-dimethyldihydroresorcinoldimethylcarbamaat; dimetan | 204-525-8 | 122-15-6 | Acute Tox. 3 * | H301 | GHS06 Dgr | H301
006-011-00-7 | carbaryl (ISO); 1-naftylmethylcarbamaat | 200-555-0 | 63-25-2 | Carc. 2 Acute Tox. 4 * Acute Tox. 4 * Aquatic Acute 1 | H351 H332 H302 H400 | GHS08 GHS07 GHS09 Wng | H351 H332 H302 H400 | | M=100
006-012-00-2 | ziram (ISO); zink-bis(N,N-dimethyldithiocarbamaat) | 205-288-3 | 137-30-4 | Acute Tox. 2 * Acute Tox. 4 * STOT RE 2 * STOT SE 3 Eye Dam. 1 Skin Sens. 1 Aquatic Acute 1 Aquatic Chronic 1 | H330 H302 H373 ** H335 H318 H317 H400 H410 | GHS06 GHS08 GHS05 GHS09 Dgr | H330 H302 H373 ** H335 H318 H317 H410 | | M = 100
```

### eu-clp-regulation-1272-2008 p-04a29a1bf6732dbcfe1c7324 (context by lk-280a8cc7-e2c4-4af6-8523-71cb66909b4a)

```text
006-013-00-8 | metam-natrium (ISO); natrium-N-methyldithiocarbamaat | 205-293-0 | 137-42-8 | Acute Tox. 4 * Skin Corr. 1B Skin Sens. 1 Aquatic Acute 1 Aquatic Chronic 1 | H302 H314 H317 H400 H410 | GHS05 GHS07 GHS09 Dgr | H302 H314 H317 H410 | EUH031
006-014-00-3 | nabam (ISO); dinatriumethyleenbisdithiocarbamaat | 205-547-0 | 142-59-6 | Acute Tox. 4 * STOT SE 3 Skin Sens. 1 Aquatic Acute 1 Aquatic Chronic 1 | H302 H335 H317 H410 | GHS07 GHS09 Wng | H302 H335 H317 H410
▼M35
006-015-00-9 | diuron (ISO); 3-(3,4-dichloorfenyl)-1,1-dimethylureum | 206-354-4 | 330-54-1 | Carc. 1B STOT RE 2 Aquatic Acute 1 Aquatic Chronic 1 | H350 H373 (bloed) H400 H410 | GHS08 GHS09 Dgr | H350 H373 (bloed) H410 | | M = 100 M = 100
▼M16
006-016-00-4 | propoxur (ISO); 2-isopropyloxyfenyl-N-methylcarbamaat; 2-isopropoxyfenylmethylcarbamaat | 204-043-8 | 114-26-1 | Acute Tox. 3 * Aquatic Acute 1 Aquatic Chronic 1 | H301 H400 H410 | GHS06 GHS09 Dgr | H301 H410
006-017-00-X | aldicarb (ISO); 2-methyl-2-(methylthio)propanal-O-(N-methylcarbamoyl)oxim | 204-123-2 | 116-06-3 | Acute Tox. 2 * Acute Tox. 2 * Acute Tox. 3 * Aquatic Acute 1 Aquatic Chronic 1 | H330 H300 H311 H400 H410 | GHS06 GHS09 Dgr | H330 H300 H311 H410
006-018-00-5 | aminocarb (ISO); 4-dimethylamino-3-tolylmethylcarbamaat | 217-990-7 | 2032-59-9 | Acute Tox. 3 * Acute Tox. 3 * Aquatic Acute 1 Aquatic Chronic 1 | H311 H301 H400 H410 | GHS06 GHS09 Dgr | H311 H301 H410
006-019-00-0 | diallaat (ISO); S-(2,3-dichloorallyl)-N,N-diisopropylthiocarbamaat | 218-961-1 | 2303-16-4 | Carc. 2 Acute Tox. 4 * Aquatic Acute 1 Aquatic Chronic 1 | H351 H302 H400 H410 | GHS08 GHS07 GHS09 Wng | H351 H302 H410
006-020-00-6 | barban (ISO); 4-chloorbut-2-ynyl-N-(3-chloorfenyl)carbamaat | 202-930-4 | 101-27-9 | Acute Tox. 4 * Skin Sens. 1 Aquatic Acute 1 Aquatic Chronic 1 | H302 H317 H400 H410 | GHS07 GHS09 Wng | H302 H317 H410
006-021-00-1 | linuron (ISO); 3-(3,4-dichloorfenyl)-1-methoxy-1-methylureum | 206-356-5 | 330-55-2 | Repr. 1B Carc. 2 Acute Tox. 4 * STOT RE 2 * Aquatic Acute 1 Aquatic Chronic 1 | H360Df H351 H302 H373 ** H400 H410 | GHS08 GHS07 GHS09 Dgr | H360Df H351 H302 H373 ** H410
006-022-00-7 | decarbofuran (ISO); 2,3-dihydro-2-methylbenzofuran-7-yl-methylcarbamaat | — | 1563-67-3 | Acute Tox. 3 * Acute Tox. 3 * Acute Tox. 3 * | H331 H311 H301 | GHS06 Dgr | H331 H311 H301
006-023-00-2 | mercaptodimethur (ISO); methiocarb (ISO); 3,5-dimethyl-4-methylthiofenyl-N-methylcarbamaat | 217-991-2 | 2032-65-7 | Acute Tox. 3 * Aquatic Acute 1 Aquatic Chronic 1 | H301 H400 H410 | GHS06 GHS09 Dgr | H301 H410
006-024-00-8 | proxan-natrium (ISO); natrium-O-isopropyldithiocarbonaat | 205-443-5 | 140-93-2 | Acute Tox. 4 * Skin Irrit. 2 Aquatic Chronic 2 | H302 H315 H411 | GHS07 GHS09 Wng | H302 H315 H411
006-025-00-3 | allethrin; (RS)-3-allyl-2-methyl-4-oxocyclopent-2-enyl-(1RS,3RS;1RS,3SR)-2,2-dimethyl-3-(2-methylprop-1-enyl)cyclopropaancarboxylaat; bioallethrin; (RS)-3-allyl-2-methyl-4-oxocyclopent-2-enyl-(1R,3R)-2,2-dimethyl-3-(2-methylprop-1-enyl)cyclopropaancarboxylaat; [1] S-bioallethrin; [3] (S)-3-allyl-2-methyl-4-oxocyclopent-2-enyl-(1R,3R)-2,2-dimethyl-3-(2-methylprop-1-enyl)cyclopropaancarboxylaat; [2] esbiothrin; (RS)-3-allyl-2-methyl-4-oxocyclopent-2-enyl-(1R,3R)-2,2-dimethyl-3-(2-methylprop-1-enyl)cyclopropaancarboxylaat [3] | 209-542-4 [1] 249-013-5 [2]-[3] | 584-79-2 [1] 28434-00-6 [2] 84030-86-4 [3] | Acute Tox. 4 * Acute Tox. 4 * Aquatic Acute 1 Aquatic Chronic 1 | H332 H302 H400 H410 | GHS07 GHS09 Wng | H332 H302 H410 | | | C
006-026-00-9 | carbofuran (ISO); 2,3-dihydro-2,2-dimethylbenzofuran-7-yl-N-methylcarbamaat | 216-353-0 | 1563-66-2 | Acute Tox. 2 * Acute Tox. 2 * Aquatic Acute 1 Aquatic Chronic 1 | H330 H300 H400 H410 | GHS06 GHS09 Dgr | H330 H300 H410
006-028-00-X | dinobuton (ISO); 2-(1-methylpropyl)-4,6-dinitrofenylisopropylcarbonaat | 213-546-1 | 973-21-7 | Acute Tox. 3 * Aquatic Acute 1 Aquatic Chronic 1 | H301 H400 H410 | GHS06 GHS09 Dgr | H301 H410
006-029-00-5 | dioxacarb (ISO); 2-(1,3-dioxolaan-2-yl)fenyl-N-methylcarbamaat | 230-253-4 | 6988-21-2 | Acute Tox. 3 * Aquatic Chronic 2 | H301 H411 | GHS06 GHS09 Dgr | H301 H411
006-030-00-0 | EPTC (ISO); S-ethyldipropylthiocarbamaat | 212-073-8 | 759-94-4 | Acute Tox. 4 * | H302 | GHS07 Wng | H302
006-031-00-6 | formetanaat (ISO); 3-[(EZ)-dimethylaminomethyleenamino]fenylmethylcarbamaat | 244-879-0 | 22259-30-9 | Acute Tox. 2 * Acute Tox. 2 * Skin Sens. 1 Aquatic Acute 1 Aquatic Chronic 1 | H330 H300 H317 H400 H410 | GHS06 GHS09 Dgr | H330 H300 H317 H410
```

### eu-clp-regulation-1272-2008 p-448cc3f543ca53a8d02bfbe8 (cited by lk-373c61f3-2771-4c8b-947b-8965687ab517, lk-5404e341-e6a1-4f4d-b132-3229aee26453, lk-a4c73e1b-05f0-4b6a-91d1-1b3cfa028d86, lk-ac4b431e-aa23-421e-87b0-7e6339544448, lk-b7d14694-c15f-47a2-9220-d71d01ff2d10)

```text
iii) de gevarenaanduidingscodes zoals beschreven in bijlage III, overeenkomstig de indeling;
iv) de codes voor de bijkomende aanduidingen die zijn toegewezen overeenkomstig artikel 25, lid 1, en de regels beschreven in bijlage II, deel 1.
▼M15
1.1.2.3. Specifieke concentratiegrenzen, M-factoren en acute toxiciteitsschattingen (ATE's)
Indien er voor een bepaalde categorie specifieke concentratiegrenzen zijn die verschillen van de algemene concentratiegrenzen in bijlage I, zijn deze in een aparte kolom aangegeven, met de bijbehorende indeling; hiervoor zijn dezelfde codes gebruikt als in sectie 1.1.2.1.1. In diezelfde kolom van tabel 3 worden ook geharmoniseerde ATE's weergegeven. De specifieke concentratiegrenzen en geharmoniseerde ATE's moeten door de fabrikant, importeur of downstreamgebruiker worden gebruikt voor de indeling van een mengsel dat die stof bevat. Wanneer een ATE wordt gebruikt, moet de in punt 3.1.3.6 van bijlage I omschreven somformule worden toegepast. Indien in deze bijlage geen specifieke concentratiegrenzen voor een bepaalde categorie zijn aangegeven, gelden de algemene concentratiegrenzen van bijlage I voor de indeling van stoffen die bepaalde verontreinigingen, additieven of afzonderlijke bestanddelen bevatten, of voor mengsels. Wanneer geen geharmoniseerde ATE's beschikbaar zijn, wordt de correcte waarde vastgesteld aan de hand van de beschikbare gegevens.
Tenzij anders vermeld, worden de concentratiegrenzen uitgedrukt als gewichtspercentage van de stof, berekend ten opzichte van het totaalgewicht van het mengsel.
Indien voor stoffen die als gevaarlijk voor het aquatisch milieu zijn ingedeeld in de categorieën Aquatic Acute 1 of Aquatic Chronic 1 een M-factor geharmoniseerd is, is die M-factor in tabel 3 aangegeven in dezelfde kolom als de specifieke concentratiegrenzen. Indien zowel voor Aquatic Acute 1 als voor Aquatic Chronic 1 een M-factor geharmoniseerd is, wordt elke M-factor op dezelfde regel vermeld als de bijbehorende onderverdeling. Indien in tabel 3 slechts één M-factor staat en de stof als Aquatic Acute 1 en Aquatic Chronic 1 is ingedeeld, gebruikt de fabrikant, importeur of downstreamgebruiker die M-factor voor de indeling van een mengsel dat deze stof bevat voor acuut aquatisch gevaar en aquatisch gevaar op lange termijn met de optelmethode. Is in tabel 3 geen M-factor aangegeven, dan bepaalt de fabrikant, importeur of downstreamgebruiker op basis van de voor de stof beschikbare gegevens een of meer M-factoren. Voor de bepaling en het gebruik van M-factoren, zie punt 4.1.3.5.5.5 van bijlage I.
▼B
1.1.3. Noten
De bij een stof behorende noten zijn opgenomen in de kolom „Noten”. Deze noten worden hieronder toegelicht.
1.1.3.1. Noten betreffende de identificatie, indeling en etikettering van stoffen
Noot A
Onverminderd artikel 17, lid 2, moet op het etiket als naam van de stof een van de benamingen uit deel 3 worden gebruikt.
In deel 3 wordt soms een algemene benaming gebruikt, zoals „verbindingen” of „zouten”. In dat geval moet de leverancier op het etiket de juiste naam vermelden, met inachtneming van sectie 1.1.1.4.
Noot B
Sommige stoffen (zoals zuren en basen) worden als waterige oplossingen met uiteenlopende concentraties op de markt gebracht en deze oplossingen moeten derhalve, al naar het aan iedere concentratie verbonden gevaar, anders worden ingedeeld en geëtiketteerd.
Wanneer in deel 3 noot B wordt vermeld, wordt een algemene benaming gebruikt zoals: „salpeterzuur … %”.
In dat geval moet de leverancier op het etiket de concentratie in procenten vermelden. Tenzij dit anders wordt vermeld, wordt aangenomen dat de concentratie is berekend op basis van het gewichtspercentage.
Noot C
Sommige organische stoffen kunnen in de vorm van een specifiek isomeer of als mengsel van verschillende isomeren op de markt worden gebracht.
```

### eu-clp-regulation-1272-2008 p-930f6f0e953276d4233783d4 (cited by lk-373c61f3-2771-4c8b-947b-8965687ab517, lk-5404e341-e6a1-4f4d-b132-3229aee26453, lk-a4c73e1b-05f0-4b6a-91d1-1b3cfa028d86, lk-ac4b431e-aa23-421e-87b0-7e6339544448, lk-b7d14694-c15f-47a2-9220-d71d01ff2d10)

```text
In dat geval moet de leverancier op het etiket vermelden of de stof een specifiek isomeer of een mengsel van isomeren is.
Noot D
Sommige stoffen die spontaan kunnen polymeriseren of ontleden, worden meestal in een gestabiliseerde vorm op de markt gebracht. In deel 3 zijn die stoffen in gestabiliseerde vorm opgenomen.
Dergelijke stoffen worden echter soms in een niet-gestabiliseerde vorm in de handel gebracht. In dat geval moet de leverancier op het etiket de naam van de stof met daaraan toegevoegd de vermelding „niet-gestabiliseerd” aangeven.
▼M15 —————
▼B
Noot F
Deze stof kan een stabilisator bevatten. Indien de gevaarlijke eigenschappen van de stof, zoals vermeld bij de indeling in deel 3, door de toevoeging van deze stabilisator veranderen, moeten voor de indeling en etikettering de voorschriften voor de indeling en etikettering van gevaarlijke mengsels worden gevolgd.
Noot G
Deze stof kan in een ontplofbare vorm op de markt worden gebracht, in welk geval zij met behulp van de onderzoekmethoden daarvoor moet worden beoordeeld. Uit de indeling blijkt het ontploffingsgevaar en op het etiket wordt dit gevaar vermeld.
▼M2 —————
▼M27
Noot J
De geharmoniseerde indeling van de stof als kankerverwekkend of mutageen is van toepassing, tenzij kan worden aangetoond dat zij minder dan 0,1 % (g/g) benzeen (Einecs-nr. 200-753-7) bevat, in welk geval ook voor die gevarenklassen de stof overeenkomstig titel II van deze verordening wordt ingedeeld.
Noot K
De geharmoniseerde indeling van de stof als kankerverwekkend of mutageen is van toepassing, tenzij kan worden aangetoond dat zij minder dan 0,1 % (g/g) 1,3-butadieen (Einecs-nr. 203-450-8) bevat, in welk geval ook voor die gevarenklassen de stof overeenkomstig titel II van deze verordening wordt ingedeeld. Als de stof niet als kankerverwekkend of mutageen wordt ingedeeld, gelden hiervoor minimaal de voorzorgsmaatregelen (P102-)P210-P403.
Noot L
De geharmoniseerde indeling van de stof als kankerverwekkend is van toepassing, tenzij kan worden aangetoond dat zij minder dan 3 % dimethylsulfoxide-extract bevat, gemeten volgens IP 346 („Determination of polycyclic aromatics in unused lubricating base oils and asphaltene free petroleum fractions — Dimethyl sulphoxide extraction refractive index method”, Institute of Petroleum, Londen), in welk geval ook voor die gevarenklasse de stof overeenkomstig titel II van deze verordening wordt ingedeeld.
Noot M
De geharmoniseerde indeling van de stof als kankerverwekkend is van toepassing, tenzij kan worden aangetoond dat zij minder dan 0,005 % (g/g) benzo(a)pyreen (Einecs-nr. 200-028-5) bevat, in welk geval ook voor die gevarenklasse de stof overeenkomstig titel II van deze verordening wordt ingedeeld.
```

### eu-clp-regulation-1272-2008 p-bc725bdef10cab3ee3818411 (context by lk-373c61f3-2771-4c8b-947b-8965687ab517, lk-5404e341-e6a1-4f4d-b132-3229aee26453, lk-ac4b431e-aa23-421e-87b0-7e6339544448, lk-b7d14694-c15f-47a2-9220-d71d01ff2d10)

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

### eu-clp-regulation-1272-2008 p-6a5e88047de7e6da52a8fab3 (context by lk-3c2097a0-811d-4c95-8c64-3909a8b322a4)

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

### eu-clp-regulation-1272-2008 p-20a09a9fee64c7c5c3456f6c (cited by lk-3c2097a0-811d-4c95-8c64-3909a8b322a4)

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

### eu-clp-regulation-1272-2008 p-d520f30170dc33374bf3e302 (context by lk-3c2097a0-811d-4c95-8c64-3909a8b322a4, lk-fc9a9080-922e-4197-9e80-5a3fda4bcb4e)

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

### eu-clp-regulation-1272-2008 p-77162c2f852fa4276dc7b85b (context by lk-45b7f987-b301-4ee2-83d6-b66acc1c7248)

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

### eu-clp-regulation-1272-2008 p-23fe088294906c4aaf26fd87 (cited by lk-45b7f987-b301-4ee2-83d6-b66acc1c7248)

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

### eu-clp-regulation-1272-2008 p-65414944c4c94f0f4ecccadb (context by lk-45b7f987-b301-4ee2-83d6-b66acc1c7248)

```text
601-014-00-5 | isopreen (gestabiliseerd) 2-methyl-1,3-butadieen | 201-143-3 | 78-79-5 | Flam. Liq. 1 Carc. 1B Muta. 2 Aquatic Chronic 3 | H224 H350 H341 H412 | GHS02 GHS08 Dgr | H224 H350 H341 H412 | | | D
▼B
601-015-00-0 | acetylene; ethyne | 200-816-9 | 74-86-2 | Flam. Gas 1 Press. Gas | H220 | GHS02 GHS04 Dgr | H220 | ►M4 — ◄ | | U
▼M16
601-016-00-6 | cyclopropaan | 200-847-8 | 75-19-4 | Flam. Gas 1 Press. Gas | H220 | GHS02 GHS04 Dgr | H220 | | | U
601-017-00-1 | cyclohexaan | 203-806-2 | 110-82-7 | Flam. Liq. 2 Asp. Tox. 1 Skin Irrit. 2 STOT SE 3 Aquatic Acute 1 Aquatic Chronic 1 | H225 H304 H315 H336 H400 H410 | GHS02 GHS08 GHS07 GHS09 Dgr | H225 H304 H315 H336 H410
601-018-00-7 | methylcyclohexaan | 203-624-3 | 108-87-2 | Flam. Liq. 2 Asp. Tox. 1 Skin Irrit. 2 STOT SE 3 Aquatic Chronic 2 | H225 H304 H315 H336 H411 | GHS02 GHS08 GHS07 GHS09 Dgr | H225 H304 H315 H336 H411
601-019-00-2 | 1,4-dimethylcyclohexaan | 209-663-2 | 589-90-2 | Flam. Liq. 2 Asp. Tox. 1 Skin Irrit. 2 STOT SE 3 Aquatic Chronic 2 | H225 H304 H315 H336 H411 | GHS02 GHS08 GHS07 GHS09 Dgr | H225 H304 H315 H336 H411
601-020-00-8 | benzeen | 200-753-7 | 71-43-2 | Flam. Liq. 2 Carc. 1a Muta. 1B STOT RE 1 Asp. Tox. 1 Eye Irrit. 2 Skin Irrit. 2 | H225 H350 H340 H372 ** H304 H319 H315 | GHS02 GHS08 GHS07 Dgr | H225 H350 H340 H372 ** H304 H319 H315 | | | E
601-021-00-3 | tolueen | 203-625-9 | 108-88-3 | Flam. Liq. 2 Repr. 2 Asp. Tox. 1 STOT RE 2 * Skin Irrit. 2 STOT SE 3 | H225 H361d *** H304 H373 ** H315 H336 | GHS02 GHS08 GHS07 Dgr | H225 H361d *** H304 H373 ** H315 H336
601-022-00-9 | o-xyleen; [1] p-xyleen; [2] m-xyleen; [3] xyleen [4] | 202-422-2 [1] 203-396-5 [2] 203-576-3 [3] 215-535-7 [4] | 95-47-6 [1] 106-42-3 [2] 108-38-3 [3] 1330-20-7 [4] | Flam. Liq. 3 Acute Tox. 4 * Acute Tox. 4 * Skin Irrit. 2 | H226 H332 H312 H315 | GHS02 GHS07 Wng | H226 H332 H312 H315 | | * | C
601-023-00-4 | ethylbenzeen | 202-849-4 | 100-41-4 | Flam. Liq. 2 Acute Tox. 4* STOT RE 2 Asp. Tox. 1 | H225 H332 H373 (gehoororganen) H304 | GHS02 GHS07 GHS08 Dgr | H225 H332 H373 (gehoororganen) H304
▼M31
601-024-00-X | cumeen | 202-704-5 | 98-82-8 | Flam. Liq. 3 Carc. 1B Asp. Tox. 1 STOT SE 3 Aquatic Chronic 2 | H226 H350 H304 H335 H411 | GHS02 GHS08 GHS07 GHS09 Dgr | H226 H350 H304 H335 H411
▼M16
601-025-00-5 | mesityleen; 1,3,5-trimethylbenzeen | 203-604-4 | 108-67-8 | Flam. Liq. 3 STOT SE 3 Aquatic Chronic 2 | H226 H335 H411 | GHS02 GHS07 GHS09 Wng | H226 H335 H411 | | STOT SE 3; H335: C ≥ 25 %
601-026-00-0 | styreen | 202-851-5 | 100-42-5 | Flam. Liq. 3 Repr. 2 Acute Tox. 4* STOT RE 1 Skin Irrit. 2 Eye Irrit. 2 | H226 H361d H332 H372 (gehoororganen) H315 H319 | GHS02 GHS08 GHS07 Dgr | H226 H361d H332 H372 (gehoororganen) H315 H319 | | * | D
601-027-00-6 | 2-fenylpropeen; α-methylstyreen | 202-705-0 | 98-83-9 | Flam. Liq. 3 Eye Irrit. 2 STOT SE 3 Aquatic Chronic 2 | H226 H319 H335 H411 | GHS02 GHS07 GHS09 Wng | H226 H319 H335 H411 | | STOT SE 3; H335: C ≥ 25 %
601-028-00-1 | 2-methylstyreen; 2-vinyltolueen | 210-256-7 | 611-15-4 | Acute Tox. 4 * Aquatic Chronic 2 | H332 H411 | GHS07 GHS09 Wng | H332 H411
▼M29
```

### eu-clp-regulation-1272-2008 p-21b9a78dc057f6eed997aa4b (context by lk-6f5f8594-9a7a-4e16-a4cf-000000000012)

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

### eu-clp-regulation-1272-2008 p-d43856e082c146aca1a7faaa (cited by lk-6f5f8594-9a7a-4e16-a4cf-000000000012)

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

### eu-clp-regulation-1272-2008 p-1779b34ccd27e8a13997e190 (context by lk-6f5f8594-9a7a-4e16-a4cf-000000000012)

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

### eu-clp-regulation-1272-2008 p-f167ba668f1645e116c16470 (context by lk-6f5f8594-9a7a-4e16-a4cf-000000000014)

```text
▼M22
608-039-00-0 | 2-fenylhexaannitril | 423-460-8 | 3508-98-3 | Acute Tox. 4 Aquatic Chronic 2 | H302 H411 | GHS07 GHS09 Wng | H302 H411 | | oraal: ATE = 500 mg/kg lichaamsgewicht
▼M16
608-040-00-6 | 4,4'-dithiobis(5-amino-1-(2,6-dichloor-4-(trifluormethyl)fenyl)-1H-pyrazool-3-carbonitril) | 423-490-1 | 130755-46-3 | Aquatic Acute 1 Aquatic Chronic 1 | H400 H410 | GHS09 Wng | H410
608-041-00-1 | 4'-((2-butyl-4-oxo-1,3-diazaspiro[4.4]non-1-een-3-yl)methyl)(1,1'-bifenyl)-2-carbonitril | 423-500-4 | 138401-24-8 | Aquatic Acute 1 Aquatic Chronic 1 | H400 H410 | GHS09 Wng | H410
608-042-00-7 | (S)-2,2-difenyl-2-(3-pyrrolidinyl)acetonitrilhydrobromide | 421-810-4 | 194602-27-2 | Acute Tox. 4 * Eye Dam. 1 Skin Sens. 1 Aquatic Chronic 2 | H302 H318 H317 H411 | GHS05 GHS07 GHS09 Dgr | H302 H318 H317 H411
608-043-00-2 | 3-(cis-3-hexenyloxy)propaannitril | 415-220-6 | 142653-61-0 | Acute Tox. 3 * Acute Tox. 4 * Aquatic Acute 1 Aquatic Chronic 1 | H331 H302 H400 H410 | GHS06 GHS09 Dgr | H331 H302 H410
608-044-00-8 | 2-cyclohexylideen-2-fenyl-acetonitril | 423-740-1 | 10461-98-0 | Acute Tox. 4 * Aquatic Chronic 2 | H302 H411 | GHS07 GHS09 Wng | H302 H411
608-046-00-9 | 5-(4-chloor-2-nitrofenylazo)-1,2-dihydro-6-hydroxy-1,4-dimethyl-2-oxopyridine-3-carbonitril | 425-310-7 | 77889-90-8 | Aquatic Chronic 4 | H413 | — | H413
608-047-00-4 | 2-piperidine-1-yl-benzonitril | 427-330-1 | 72752-52-4 | Aquatic Chronic 2 | H411 | GHS09 | H411
608-048-00-X | 1-(3-cyclopentyloxy-4-methoxyfenyl)-4-oxocyclohexaancarbonitril | 427-450-4 | 152630-47-2 | Acute Tox. 4 * STOT RE 2 * Skin Sens. 1 Aquatic Chronic 2 | H302 H373** H317 H411 | GHS08 GHS07 GHS09 Wng | H302 H373** H317 H411
608-049-00-5 | 2-(4-(4-(butyl-(1-methylhexyl)amino)fenyl)-3-cyaan-5-oxo-1,5-dihydropyrrool-2-ylideen)-propaandinitril | 429-180-2 | 157362-53-3 | Skin Sens. 1 Aquatic Acute 1 Aquatic Chronic 1 | H317 H400 H410 | GHS07 GHS09 Wng | H317 H410
608-050-00-0 | reactiemassa van: 5-(2-cyaan-4-nitrofenylazo)-2-(2-(2-hydroxyethoxy)ethylamino)-4-methyl-6-fenylamino-nicotinonitril; 5-(2-cyaan-4-nitrofenylazo)-6-(2-(2-hydroxyethoxy)-ethylamino)-4-methyl-2-fenylaminonicotinonitril | 429-760-5 | — | Aquatic Chronic 4 | H413 | — | H413
608-051-00-6 | (R)-4-(4-dimethylamino-1-(4-fluorfenyl)-1-hydroxybutyl)-3-(hydroxymethyl)benzonitril | 430-760-2 | 219861-18-4 | Acute Tox. 4 * Skin Sens. 1 Aquatic Chronic 2 | H302 H317 H411 | GHS07 GHS09 Wng | H302 H317 H411
608-052-00-1 | (S)-4-(4-dimethylamino-1-(4-fluorfenyl)-1-hydroxybutyl)-3-(hydroxymethyl)benzonitril | 430-770-7 | 128173-52-4 | Acute Tox. 4 * Skin Sens. 1 Aquatic Chronic 2 | H302 H317 H411 | GHS07 GHS09 Wng | H302 H317 H411
608-053-00-7 | (R,S)-4-(4-dimethylamino-1-(4-fluorfenyl)-1-hydroxybutyl)-3-(hydroxymethyl)benzonitril | 430-780-1 | 103146-25-4 | Acute Tox. 4 * Skin Sens. 1 Aquatic Chronic 2 | H302 H317 H411 | GHS07 GHS09 Wng | H302 H317 H411
608-054-00-2 | (R,S)-4-(4-dimethylamino-1-(4-fluorfenyl)-1-hydroxybutyl)3-(hydroxymethyl)benzonitril-hemisulfaat | 430-790-6 | — | Acute Tox. 4 * Eye Dam. 1 Skin Sens. 1 Aquatic Chronic 2 | H302 H318 H317 H411 | GHS05 GHS07 GHS09 Dgr | H302 H318 H317 H411
▼M15
608-055-00-8 | fipronil (ISO); (±)-5-amino-1-(2,6-dichloor-α,α,α-trifluor-para-tolyl)-4-trifluormethylsulfinyl-pyrazool-3-carbonitril | 424-610-5 | 120068-37-3 | Acute Tox. 3 * Acute Tox. 3 * Acute Tox. 3 * STOT RE 1 Aquatic Acute 1 Aquatic Chronic 1 | H301 H311 H331 H372 * H400 H410 | GHS06 GHS08 GHS09 Dgr | H301 H311 H331 H372 * H410 | | M = 1 000 M = 10 000
▼M16
```

### eu-clp-regulation-1272-2008 p-de7cf687af7767e8df24bd70 (cited by lk-6f5f8594-9a7a-4e16-a4cf-000000000014)

```text
608-056-00-3 | N-methyl-N-cyaanmethylmorfoliniummethylsulfaat | 429-340-1 | — | Acute Tox. 4 * Eye Dam. 1 | H302 H318 | GHS05 GHS07 Dgr | H302 H318
608-057-00-9 | 4-(cyaanmethyl)-4-methylmorfoline-4-ium-hydrogeen-sulfaat | 431-200-1 | 208538-34-5 | Acute Tox. 4 * Eye Dam. 1 Skin Sens. 1 | H302 H318 H317 | GHS05 GHS07 Dgr | H302 H318 H317
▼M29
608-058-00-4 | esfenvaleraat (ISO); (S)-α-cyaan-3-fenoxybenzyl-(S)-2-(4-chloorfenyl)-3-methylbutyraat | — | 66230-04-4 | Acute Tox. 3 Acute Tox. 3 STOT SE 1 STOT RE 2 Skin Sens. 1 Aquatic Acute 1 Aquatic Chronic 1 | H331 H301 H370 (zenuwstelsel) H373 H317 H400 H410 | GHS06 GHS08 GHS09 Dgr | H331 H301 H370 (zenuwstelsel) H373 H317 H410 | | oraal; ATE = 88,5 mg/kg lichaamsgewicht inademing; ATE = 0,53 mg/l (stofdeeltjes of nevels) M = 10 000 M = 10 000
▼M16
608-059-00-X | 5-amino-1-(2,6-dichloor-4-(trifluormethyl)fenyl)-1H-pyrazool-3-carbonitril | 421-240-6 | 120068-79-3 | Aquatic Chronic 2 | H411 | GHS09 | H411
608-060-00-5 | 5-methyl-2-[(2-nitrofenyl)amino]-3-thiofeencarbonitril | 421-300-1 | 138564-59-7 | Aquatic Acute 1 Aquatic Chronic 1 | H400 H410 | GHS09 Wng | H410
608-062-00-6 | 2-fluor-4-hydroxybenzonitril | 422-810-7 | 82380-18-5 | Acute Tox. 4 * Eye Dam. 1 Aquatic Chronic 2 | H302 H318 H411 | GHS05 GHS07 GHS09 Dgr | H302 H318 H411
608-063-00-1 | (S)-α-hydroxy-3-fenoxybenzeenacetonitril | 441-070-6 | 61826-76-4 | Acute Tox. 3 * Eye Dam. 1 Skin Sens. 1 Aquatic Acute 1 Aquatic Chronic 1 | H301 H318 H317 H400 H410 | GHS06 GHS05 GHS09 Dgr | H301 H318 H317 H410
608-064-00-7 | cyaanmethyltrimethylammoniummethylsulfaat | 433-720-2 | — | Aquatic Chronic 3 | H412 | — | H412
608-065-00-2 | zouten van bromoxynil, tenzij elders in deze bijlage vermeld | — | — | Repr. 2 Acute Tox. 2 * Acute Tox. 3 * Skin Sens. 1 Aquatic Acute 1 Aquatic Chronic 1 | H361d *** H330 H301 H317 H400 H410 | GHS06 GHS08 GHS09 Dgr | H361d *** H330 H301 H317 H410 | | M = 10 | A
608-066-00-8 | zouten van ioxynil, tenzij elders in deze bijlage vermeld | — | — | Repr. 2 Acute Tox. 3 * Acute Tox. 3 * Acute Tox. 4 * STOT RE 2 * Eye Irrit. 2 Aquatic Acute 1 Aquatic Chronic 1 | H361d *** H331 H301 H312 H373 ** H319 H400 H410 | GHS06 GHS08 GHS09 Dgr | H361d *** H331 H301 H312 H373 ** H319 H410 | | M = 10 | A
▼M13
608-067-00-3 | 3,7-dimethylocta-2,6-dieennitril | 225-918-0 | 5146-66-7 | Muta. 1B | H340 | GHS08 Dgr | H340
▼M18
608-068-00-9 | flutianil (ISO); (2Z)-{[2-fluor-5-(trifluormethyl)fenyl]thio}[3-(2-methoxyfenyl)-1,3-thiazolidine-2-ylideen]acetonitril | — | 958647-10-4 | Aquatic Chronic 1 | H410 | GHS09 Wng | H410 | | M = 100
▼M22
608-069-00-4 | fludioxonil (ISO); 4-(2,2-difluor-1,3-benzodioxool-4-yl)-1H-pyrrool-3-carbonitril | — | 131341-86-1 | Aquatic Acute 1 Aquatic Chronic 1 | H400 H410 | GHS09 Wng | H410 | | M = 1 M = 10
▼M16
609-001-00-6 | 1-nitropropaan | 203-544-9 | 108-03-2 | Flam. Liq. 3 Acute Tox. 4 * Acute Tox. 4 * Acute Tox. 4 * | H226 H332 H312 H302 | GHS02 GHS07 Wng | H 226 H332 H312 H302 | | *
```

### eu-clp-regulation-1272-2008 p-afa3d027cff389727e977e72 (context by lk-6f5f8594-9a7a-4e16-a4cf-000000000014, lk-6f5f8594-9a7a-4e16-a4cf-000000000015)

```text
609-002-00-1 | 2-nitropropaan | 201-209-1 | 79-46-9 | Flam. Liq. 3 Carc. 1B Acute Tox. 4 * Acute Tox. 4 * | H226 H350 H332 H302 | GHS02 GHS08 GHS07 Dgr | H226 H350 H332 H302
609-003-00-7 | nitrobenzeen | 202-716-0 | 98-95-3 | Carc. 2. Repr. 1B Acute Tox. 3 Acute Tox. 3 Acute Tox. 3 STOT RE 1 Aquatic Chronic 3 | H351 H360F H301 H331 H311 H372 (bloed) H412 | GHS06 GHS08 Dgr | H351 H360F H301 H331 H311 H372 (bloed) H412
609-004-00-2 | dinitrobenzeen; [1] 1,4-dinitrobenzeen; [2] 1,3-dinitrobenzeen; [3] 1,2-dinitrobenzeen [4] | 246-673-6 [1] 202-833-7 [2] 202-776-8 [3] 208-431-8 [4] | 25154-54-5 [1] 100-25-4 [2] 99-65-0 [3] 528-29-0 [4] | Acute Tox. 2 * Acute Tox. 1 Acute Tox. 2 * STOT RE 2 * Aquatic Acute 1 Aquatic Chronic 1 | H330 H310 H300 H373 ** H400 H410 | GHS06 GHS08 GHS09 Dgr | H330 H310 H300 H373 ** H410
609-005-00-8 | 1,3,5-trinitrobenzeen | 202-752-7 | 99-35-4 | Expl. 1.1 Acute Tox. 2 * Acute Tox. 1 Acute Tox. 2 * STOT RE 2 Aquatic Acute 1 Aquatic Chronic 1 | H201 H330 H310 H300 H373** H400 H410 | GHS01 GHS06 GHS08 GHS09 Dgr | H201 H330 H310 H300 H373** H410
609-006-00-3 | 4-nitrotolueen | 202-808-0 | 99-99-0 | Acute Tox. 3 * Acute Tox. 3 * Acute Tox. 3 * STOT RE 2 * Aquatic Chronic 2 | H331 H311 H301 H373 ** H411 | GHS06 GHS08 GHS09 Dgr | H331 H311 H301 H373 ** H411
609-007-00-9 | 2,4-dinitrotolueen; [1] dinitrotolueen [2] | 204-450-0 [1] 246-836-1 [2] | 121-14-2 [1] 25321-14-6 [2] | Carc. 1B Muta. 2 Repr. 2 Acute Tox. 3 * Acute Tox. 3 * Acute Tox. 3 * STOT RE 2 * Aquatic Acute 1 Aquatic Chronic 1 | H350 H341 H361f*** H331 H311 H301 H373** H400 H410 | GHS06 GHS08 GHS09 Dgr | H350 H341 H361f*** H331 H311 H301 H373** H410
609-008-00-4 | 2,4,6-trinitrotolueen; TNT | 204-289-6 | 118-96-7 | Expl. 1.1 Acute Tox. 3 * Acute Tox. 3 * Acute Tox. 3 * STOT RE 2 * Aquatic Chronic 2 | H201 H331 H311 H301 H373 ** H411 | GHS01 GHS06 GHS08 GHS09 Dgr | H201 H331 H311 H301 H373 ** H411
609-009-00-X | 2,4,6-trinitrofenol; picrinezuur | 201-865-9 | 88-89-1 | Expl. 1.1 Acute Tox. 3 * Acute Tox. 3 * Acute Tox. 3 * | H201 H331 H311 H301 | GHS01 GHS06 Dgr | H201 H331 H311 H301
609-010-00-5 | zouten van picrinezuur | — | — | Unst. Expl Acute Tox. 3 * Acute Tox. 3 * Acute Tox. 3 * | H201 H331 H311 H301 | GHS01 GHS06 Dgr | H201 H331 H311 H301 | | | T
609-011-00-0 | 2,4,6-trinitroanisool | — | 606-35-9 | Expl. 1.1 Acute Tox. 4 * Acute Tox. 4 * Acute Tox. 4 * Aquatic Chronic 2 | H201 H332 H312 H302 H411 | GHS01 GHS07 GHS09 Wng | H201 H332 H312 H302 H411
609-012-00-6 | 2,4,6-trinitro-m-kresol | 210-027-1 | 602-99-3 | Expl. 1.1 Acute Tox. 4 * Acute Tox. 4 * Acute Tox. 4 * | H201 H332 H312 H302 | GHS01 GHS07 Wng | H201 H332 H312 H302
609-013-00-1 | 2,4,6-trinitro-m-xyleen | 211-187-5 | 632-92-8 | Expl. 1.1 Acute Tox. 4 * Acute Tox. 4 * Acute Tox. 4 * STOT RE 2 * | H201 H332 H312 H302 H373 ** | GHS01 GHS08 GHS07 Wng | H201 H332 H312 H302 H373 **
609-015-00-2 | 4-nitrofenol; p-nitrofenol | 202-811-7 | 100-02-7 | Acute Tox. 4 * Acute Tox. 4 * Acute Tox. 4 * STOT RE 2 * | H332 H312 H302 H373 ** | GHS08 GHS07 Wng | H332 H312 H302 H373 **
609-016-00-8 | dinitrofenol (reactiemassa van isomeren); [1] 2,4(of 2,6)-dinitrofenol [2] | 247-096-2 [1] 275-732-9 [2] | 25550-58-7 [1] 71629-74-8 [2] | Acute Tox. 3 * Acute Tox. 3 * Acute Tox. 3 * STOT RE 2 * Aquatic Acute 1 Aquatic Chronic 1 | H331 H311 H301 H373 ** H400 H410 | GHS06 GHS08 GHS09 Dgr | H331 H311 H301 H373 ** H410
609-018-00-9 | 2,4,6-trinitroresorcinol; styfninezuur | 201-436-6 | 82-71-3 | Expl. 1.1 Acute Tox. 4 * Acute Tox. 4 * Acute Tox. 4 * | H201 H332 H312 H302 | GHS01 GHS07 Dgr | H201 H332 H312 H302
609-019-00-4 | lood-2,4,6-trinitro-m-fenyleendioxide; lood-2,4,6-trinitroresorcinoxide; loodstyfnaat | 239-290-0 | 15245-44-0 | Unst. Expl Repr. 1A Acute Tox. 4 * Acute Tox. 4 * STOT RE 2 * Aquatic Acute 1 Aquatic Chronic 1 | H200 H360Df H332 H302 H373 ** H400 H410 | GHS01 GHS08 GHS07 GHS09 Dgr | H200 H360Df H332 H302 H373 ** H410 | | | 1
609-019-01-1 | lood-2,4,6-trinitro-m-fenyleendioxide; lood-2,4,6-trinitroresorcinoxide; loodstyfnaat (≥ 20 % flegmatisator) | 239-290-0 | 15245-44-0 | Expl. 1.1 Repr. 1A Acute Tox. 4 * Acute Tox. 4 * STOT RE 2 * Aquatic Acute 1 Aquatic Chronic 1 | H201 H360Df H332 H302 H373 ** H400 H410 | GHS01 GHS08 GHS07 GHS09 Dgr | H201 H360Df H332 H302 H373 ** H410 | | | 1
609-020-00-X | DNOC (ISO); 4,6-dinitro-o-cresol | 208-601-1 | 534-52-1 | Muta. 2 Acute Tox. 2 * Acute Tox. 1 Acute Tox. 2 * Skin Irrit. 2 Eye Dam. 1 Skin Sens. 1 Aquatic Acute 1 Aquatic Chronic 1 | H341 H330 H310 H300 H315 H318 H317 H400 H410 | GHS06 GHS08 GHS05 GHS07 GHS09 Dgr | H341 H330 H310 H300 H315 H318 H317 H410 | EUH044
609-021-00-5 | natriumzout van DNOC; natrium-4,6-dinitro-o-cresolaat; [1] kaliumzout van DNOC; kalium 4,6-dinitro-o-cresolaat [2] | 219-007-7 [1] -[2] | 2312-76-7 [1] 5787-96-2 [2] | Acute Tox. 3 * Acute Tox. 3 * Acute Tox. 3 * STOT RE 2 * Aquatic Acute 1 Aquatic Chronic 1 | H331 H311 H301 H373 ** H400 H410 | GHS06 GHS08 GHS09 Dgr | H331 H311 H301 H373 ** H410
609-022-00-0 | ammoniumzout van DNOC; ammonium-4,6-dinitro-o-tolyloxide | 221-037-0 | 2980-64-5 | Acute Tox. 2 * Acute Tox. 1 Acute Tox. 2 * STOT RE 2 * Aquatic Acute 1 Aquatic Chronic 1 | H330 H310 H300 H373 ** H400 H410 | GHS06 GHS08 GHS09 Dgr | H330 H310 H300 H373 ** H410
```

### eu-clp-regulation-1272-2008 p-065f586744f2d8f09690999a (cited by lk-6f5f8594-9a7a-4e16-a4cf-000000000015)

```text
609-023-00-6 | dinocap (ISO); (RS)-2,6-dinitro-4-octylfenylcrotonaten en (RS)-2,4-dinitro-6-octylfenylcrotonaten, waarbij „octyl” een reactiemassa van 1-methylheptyl-, 1-ethylhexyl- en 1-propylpentylgroepen is | 254-408-0 | 39300-45-3 | Repr. 1B Acute Tox. 4 * Acute Tox. 4 * STOT RE 2 * Skin Irrit. 2 Skin Sens. 1 Aquatic Acute 1 Aquatic Chronic 1 | H360D*** H332 H302 H373** H315 H317 H400 H410 | GHS08 GHS07 GHS09 Dgr | H360D*** H332 H302 H373** H315 H317 H410 | | M=100
609-024-00-1 | binapacryl (ISO); 2-sec-butyl-4,6-dinitrofenyl-3-methylcrotonaat | 207-612-9 | 485-31-4 | Repr. 1B Acute Tox. 4 * Acute Tox. 4 * Aquatic Acute 1 Aquatic Chronic 1 | H360D *** H312 H302 H400 H410 | GHS08 GHS07 GHS09 Dgr | H360D *** H312 H302 H410
609-025-00-7 | dinoseb (ISO); 6-sec-butyl-2,4-dinitrofenol | 201-861-7 | 88-85-7 | Repr. 1B Acute Tox. 3 * Acute Tox. 3 * Eye Irrit. 2 Aquatic Acute 1 Aquatic Chronic 1 | H360Df H311 H301 H319 H400 H410 | GHS06 GHS08 GHS09 Dgr | H360Df H311 H301 H319 H410 | EUH044
609-026-00-2 | zouten en esters van dinoseb, tenzij elders in deze bijlage vermeld | — | — | Repr. 1B Acute Tox. 3 * Acute Tox. 3 * Eye Irrit. 2 Aquatic Acute 1 Aquatic Chronic 1 | H360Df H311 H301 H319 H400 H410 | GHS06 GHS08 GHS09 Dgr | H360Df H311 H301 H319 H410 | EUH044 | | A
609-027-00-8 | dinocton; reactiemassa van isomeren: methyl-2-octyl-4,6-dinitrofenylcarbonaat, methyl-4-octyl-2,6-dinitrofenylcarbonaat | — | 63919-26-6 | Acute Tox. 4 * Aquatic Acute 1 Aquatic Chronic 1 | H302 H400 H410 | GHS07 GHS09 Wng | H302 H410
609-028-00-3 | dinex (ISO); 2-cyclohexyl-4,6-dinitrofenol | 205-042-5 | 131-89-5 | Acute Tox. 3 * Acute Tox. 3 * Acute Tox. 3 * Aquatic Acute 1 Aquatic Chronic 1 | H331 H311 H301 H400 H410 | GHS06 GHS09 Dgr | H331 H311 H301 H410
609-029-00-9 | zouten en esters van dinex | — | — | Acute Tox. 3 * Acute Tox. 3 * Acute Tox. 3 * Aquatic Acute 1 Aquatic Chronic 1 | H331 H311 H301 H400 H410 | GHS06 GHS09 Dgr | H331 H311 H301 H410 | | | A
609-030-00-4 | dinoterb (ISO); 2-tert-butyl-4,6-dinitrofenol | 215-813-8 | 1420-07-1 | Repr. 1B Acute Tox. 2 * Acute Tox. 3 * Aquatic Acute 1 Aquatic Chronic 1 | H360D *** H300 H311 H400 H410 | GHS06 GHS08 GHS09 Dgr | H360D *** H300 H311 H410 | EUH044
609-031-00-X | zouten en esters van dinoterb | — | — | Repr. 1B Acute Tox. 2 * Acute Tox. 3 * Aquatic Acute 1 Aquatic Chronic 1 | H360D *** H300 H311 H400 H410 | GHS06 GHS08 GHS09 Dgr | H360D *** H300 H311 H410 | | | A
609-032-00-5 | bromofenoxim (ISO); 3,5-dibroom-4-hydroxybenzaldehyde-O-(2,4-dinitrofenyl)oxim | 236-129-6 | 13181-17-4 | Acute Tox. 4 * Aquatic Acute 1 Aquatic Chronic 1 | H302 H400 H410 | GHS07 GHS09 Wng | H302 H410
609-033-00-0 | dinosam (ISO); 2-(1-methylbutyl)-4,6-dinitrofenol | — | 4097-36-3 | Acute Tox. 3 * Acute Tox. 3 * Acute Tox. 3 * Aquatic Acute 1 Aquatic Chronic 1 | H331 H311 H301 H400 H410 | GHS06 GHS09 Dgr | H331 H311 H301 H410
609-034-00-6 | zouten en esters van dinosam | — | — | Acute Tox. 3 * Acute Tox. 3 * Acute Tox. 3 * Aquatic Acute 1 Aquatic Chronic 1 | H331 H311 H301 H400 H410 | GHS06 GHS09 Dgr | H331 H311 H301 H410 | | | A
609-035-00-1 | nitroëthaan | 201-188-9 | 79-24-3 | Flam. Liq. 3 Acute Tox. 4 * Acute Tox. 4 * | H226 H332 H302 | GHS02 GHS07 Wng | H226 H332 H302 | | *
609-036-00-7 | nitromethaan | 200-876-6 | 75-52-5 | Flam. Liq. 3 Acute Tox. 4 * | H226 H302 | GHS02 GHS07 Wng | H226 H302 | | *
609-037-00-2 | 5-nitroacenafteen | 210-025-0 | 602-87-9 | Carc. 1B | H350 | GHS08 Dgr | H350
609-038-00-8 | 2-nitronaftaleen | 209-474-5 | 581-89-5 | Carc. 1B Aquatic Chronic 2 | H350 H411 | GHS08 GHS09 Dgr | H350 H411
609-039-00-3 | 4-nitrobifenyl | 202-204-7 | 92-93-3 | Carc. 1B Aquatic Chronic 2 | H350 H411 | GHS08 GHS09 Dgr | H350 H411
609-040-00-9 | nitrofen (ISO); 2,4-dichloorfenyl-4-nitrofenylether | 217-406-0 | 1836-75-5 | Carc. 1B Repr. 1B Acute Tox. 4 * Aquatic Acute 1 Aquatic Chronic 1 | H350 H360D *** H302 H400 H410 | GHS08 GHS07 GHS09 Dgr | H350 H360D *** H302 H410
▼M23
609-041-00-4 | 2,4-dinitrofenol | 200-087-7 | 51-28-5 | Acute Tox. 3 * Acute Tox. 3 Acute Tox. 2 STOT RE 1 Aquatic Acute 1 | H331 H311 H300 H372 H400 | GHS06 GHS08 GHS09 Dgr | H331 H311 H300 H372 H400 | | dermaal: ATE = 300 mg/kg lichaamsgewicht oraal: ATE = 30 mg/kg lichaamsgewicht
```

### eu-clp-regulation-1272-2008 p-ca4d3dd7768e235a5901915d (context by lk-6f5f8594-9a7a-4e16-a4cf-000000000015)

```text
▼M31
609-042-00-X | pendimethaline (ISO); N-(1-ethylpropyl)-2,6-dinitro-3,4-xylideen | 254-938-2 | 40487-42-1 | Repr. 2 Aquatic Acute 1 Aquatic Chronic 1 | H361d H400 H410 | GHS08 GSH09 Wng | H361d H410 | | M = 100 M = 10
▼M16
609-043-00-5 | quintozeen (ISO); pentachloornitrobenzeen | 201-435-0 | 82-68-8 | Skin Sens. 1 Aquatic Acute 1 Aquatic Chronic 1 | H317 H400 H410 | GHS07 GHS09 Wng | H317 H410
609-044-00-0 | tecnazeen (ISO); 1,2,4,5-tetrachloor-3-nitrobenzeen | 204-178-2 | 117-18-0 | Acute Tox. 4 * Skin Sens. 1 Aquatic Acute 1 Aquatic Chronic 1 | H302 H317 H400 H410 | GHS07 GHS09 Wng | H302 H317 H410
609-045-00-6 | reactiemassa van: 4,6-dinitro-2-(3-octyl)fenylmethylcarbonaat en 4,6-dinitro-2-(4-octyl)fenylmethylcarbonaat; dinocton-6 | — | 8069-76-9 | Acute Tox. 4 * Aquatic Acute 1 Aquatic Chronic 1 | H302 H400 H410 | GHS07 GHS09 Wng | H302 H410
609-046-00-1 | trifluralin (ISO) (met < 0,5 ppm NPDA); α, α,α-trifluor-2,6-dinitro-N,N-dipropyl-p-toluïdine (met < 0,5 ppm NPDA); 2,6-dinitro-N,N-dipropyl-4-trifluormethylaniline (met < 0,5 ppm NPDA); N,N-dipropyl-2,6-dinitro-4-trifluormethylaniline (met < 0,5 ppm NPDA) | 216-428-8 | 1582-09-8 | Carc. 2 Skin Sens. 1 Aquatic Acute 1 Aquatic Chronic 1 | H351 H317 H400 H410 | GHS08 GHS07 GHS09 Wng | H351 H317 H410 | | M=10
609-047-00-7 | 2-nitroanisool | 202-052-1 | 91-23-6 | Carc. 1B Acute Tox. 4 * | H350 H302 | GHS08 GHS07 Dgr | H350 H302
609-048-00-2 | natrium-3-nitrobenzeensulfonaat | 204-857-3 | 127-68-4 | Eye Irrit. 2 Skin Sens. 1 | H319 H317 | GHS07 Wng | H319 H317
609-049-00-8 | 2,6-dinitrotolueen | 210-106-0 | 606-20-2 | Carc. 1B Muta. 2 Repr. 2 Acute Tox. 3 * Acute Tox. 3 * Acute Tox. 3 * STOT RE 2 * Aquatic Chronic 3 | H350 H341 H361f *** H331 H311 H301 H373 ** H412 | GHS06 GHS08 Dgr | H350 H341 H361f *** H331 H311 H301 H373 ** H412
609-050-00-3 | 2,3-dinitrotolueen | 210-013-5 | 602-01-7 | Carc. 1B Muta. 2 Repr. 2 Acute Tox. 3 * Acute Tox. 3 * Acute Tox. 3 * STOT RE 2 * Aquatic Acute 1 Aquatic Chronic 1 | H350 H341 H361f *** H331 H311 H301 H373 ** H400 H410 | GHS06 GHS08 GHS09 Dgr | H350 H341 H361f *** H331 H311 H301 H373 ** H410
609-051-00-9 | 3,4-dinitrotolueen | 210-222-1 | 610-39-9 | Carc. 1B Muta. 2 Repr. 2 Acute Tox. 3 * Acute Tox. 3 * Acute Tox. 3 * STOT RE 2 * Aquatic Chronic 2 | H350 H341 H361f *** H331 H311 H301 H373 ** H411 | GHS06 GHS08 GHS09 Dgr | H350 H341 H361f *** H331 H311 H301 H373 ** H411
609-052-00-4 | 3,5-dinitrotolueen | 210-566-2 | 618-85-9 | Carc. 1B Muta. 2 Repr. 2 Acute Tox. 3 * Acute Tox. 3 * Acute Tox. 3 * STOT RE 2 * Aquatic Chronic 3 | H350 H341 H361f *** H331 H311 H301 H373 ** H412 | GHS06 GHS08 Dgr | H350 H341 H361f *** H331 H311 H301 H373 ** H412
609-053-00-X | hydrazine-trinitromethaan | 414-850-9 | — | Expl. 1.1 **** Self-react. A Carc. 1B Acute Tox. 3 * Acute Tox. 3 * Skin Sens. 1 | H201 H240 H350 H331 H301 H317 | GHS01 GHS06 GHS08 Dgr | H201 H240 H350 H331 H301 H317
609-054-00-5 | 2,3-dinitrofenol; [1] 2,5-dinitrofenol; [2] 2,6-dinitrofenol; [3] 3,4-dinitrofenol; [4] zouten van dinitrofenol [5] | 200-628-7 [1] 206-348-1 [2] 209-357-9 [3] 209-415-3 [4]-[5] | 66-56-8 [1] 329-71-5 [2] 573-56-8 [3] 577-71-9 [4]-[5] | Acute Tox. 3 * Acute Tox. 3 * Acute Tox. 3 * STOT RE 2 * Aquatic Chronic 2 | H331 H311 H301 H373 ** H411 | GHS06 GHS08 GHS09 Dgr | H331 H311 H301 H373 ** H411
609-055-00-0 | 2,5-dinitrotolueen | 210-581-4 | 619-15-8 | Carc. 1B Muta. 2 Repr. 2 Acute Tox. 3 * Acute Tox. 3 * Acute Tox. 3 * STOT RE 2 * Aquatic Chronic 2 | H350 H341 H361f *** H331 H311 H301 H373 ** H411 | GHS06 GHS08 GHS09 Dgr | H350 H341 H361f *** H331 H311 H301 H373 ** H411
609-056-00-6 | 2,2-dibroom-2-nitroëthanol | 412-380-9 | 69094-18-4 | Expl. 1.1 Carc. 2 Acute Tox. 4 * STOT RE 2 * Skin Corr. 1A Skin Sens. 1 Aquatic Acute 1 Aquatic Chronic 1 | H201 H351 H302 H373 ** H314 H317 H400 H410 | GHS01 GHS08 GHS05 GHS07 GHS09 Dgr | H201 H351 H302 H373 ** H314 H317 H410 | | * STOT SE 3; H335: C ≥ 1 % | T
609-057-00-1 | 3-chloor-2,4-difluornitrobenzeen | 411-980-8 | 3847-58-3 | Acute Tox. 4 * Skin Corr. 1B Skin Sens. 1 Aquatic Acute 1 Aquatic Chronic 1 | H302 H314 H317 H400 H410 | GHS05 GHS07 GHS09 Dgr | H302 H314 H317 H410
609-058-00-7 | 2-nitro-2-fenyl-1,3-propaandiol | 410-360-4 | 5428-02-4 | STOT RE 1 Acute Tox. 4 * Acute Tox. 4 * Skin Sens. 1 Aquatic Chronic 2 | H372 ** H312 H302 H317 H411 | GHS08 GHS07 GHS09 Dgr | H372 ** H312 H302 H317 H411 | EUH070
609-059-00-2 | 2-chloor-6-(ethylamino)-4-nitrofenol | 411-440-1 | 131657-78-8 | Acute Tox. 4 * Skin Sens. 1 Aquatic Chronic 2 | H302 H317 H411 | GHS07 GHS09 Wng | H302 H317 H411
```

### eu-clp-regulation-1272-2008 p-c03506c19fc00ee3bad196fe (context by lk-6f5f8594-9a7a-4e16-a4cf-000000000016)

```text
609-060-00-8 | 4-[(3-hydroxypropyl)amino]-3-nitrofenol | 406-305-9 | 92952-81-3 | Skin Irrit. 2 Aquatic Chronic 2 | H315 H411 | GHS07 GHS09 Wng | H315 H411
609-061-00-3 | (E,Z)-4-chloorfenyl(cyclopropyl)keton-O-(4-nitrofenylmethyl)oxim | 406-100-4 | 94097-88-8 | Skin Sens. 1 Aquatic Acute 1 Aquatic Chronic 1 | H317 H400 H410 | GHS07 GHS09 Wng | H317 H410
609-062-00-9 | 2-broom-2-nitropropanol | 407-030-7 | 24403-04-1 | Acute Tox. 3 * Acute Tox. 4 * STOT RE 2 * Skin Corr. 1B Skin Sens. 1 Aquatic Acute 1 Aquatic Chronic 1 | H311 H302 H373 ** H314 H317 H400 H410 | GHS06 GHS08 GHS05 GHS09 Dgr | H311 H302 H373 ** H314 H317 H410
609-063-00-4 | 2-[(4-chloor-2-nitrofenyl)amino]ethanol | 413-280-8 | 59320-13-7 | Acute Tox. 4 * Aquatic Chronic 2 | H302 H411 | GHS07 GHS09 Wng | H302 H411
▼M23
609-064-00-X | mesotrione (ISO); 2-[4-(methylsulfonyl)-2-nitrobenzoyl]-1,3-cyclohexaandion | — | 104206-82-8 | Repr. 2 STOT RE 2 Aquatic Acute 1 Aquatic Chronic 1 | H361d H373 (ogen, zenuwstelsel) H400 H410 | GHS08 GHS09 Wng | H361d H373 (ogen, zenuwstelsel) H410 | | M = 10 M = 10
▼M16
609-065-00-5 | 2-nitrotolueen | 201-853-3 | 88-72-2 | Carc. 1B Muta. 1B Repr. 2 Acute Tox. 4 * Aquatic Chronic 2 | H350 H340 H361f *** H302 H411 | GHS08 GHS07 GHS09 Dgr | H350 H340 H361f *** H302 H411
609-066-00-0 | llithiumnatrium-3-amino-10-{4-(10-amino-6,13-dichloor-4,11-disulfonatobenzo[5,6][1,4]oxazino[2,3-b]fenoxazine-3-ylamino)-6-[methyl(2-sulfonatoëthyl)amino]-1,3,5-triazine-2-ylamino}-6,13-dichloorbenzo[5,6][1,4]oxazino[2,3-b]fenoxazine-4,11-disulfonaat | 418-870-9 | 154212-58-5 | Acute Tox. 4 * Acute Tox. 4 * Acute Tox. 4 * STOT SE 2 ** | H332 H312 H302 H371 ** | GHS08 GHS07 Dgr | H332 H312 H302 H371 **
609-067-00-6 | natrium- en kalium-4-(3-aminopropylamino)-2,6-bis[3-(4-methoxy-2-sulfofenylazo)-4-hydroxy-2-sulfo-7-naftylamino]-1,3,5-triazine | 416-280-6 | 156769-97-0 | Skin Sens. 1 | H317 | GHS07 Wng | H317
609-068-00-1 | muskusxyleen; 5-tert-butyl-2,4,6-trinitro-m-xyleen | 201-329-4 | 81-15-2 | Expl. 1.1 Carc. 2 Aquatic Acute 1 Aquatic Chronic 1 | H201 H351 H400 H410 | GHS01 GHS08 GHS09 Wng | H201 H351 H410 | | | T
609-069-00-7 | muskusketon; 3,5-dinitro-2,6-dimethyl-4-tert-butylacetofenon; 4'-tert-butyl-2', 6'-dimethyl-3',5'-dinitroacetofenon | 201-328-9 | 81-14-1 | Carc. 2 Aquatic Acute 1 Aquatic Chronic 1 | H351 H400 H410 | GHS08 GHS09 Wng | H351 H410
609-070-00-2 | 1,4-dichloor-2-(1,1,2,3,3,3-hexafluorpropoxy)-5-nitrobenzeen | 415-580-4 | 130841-23-5 | Acute Tox. 4 * Skin Sens. 1 Aquatic Acute 1 Aquatic Chronic 1 | H302 H317 H400 H410 | GHS07 GHS09 Wng | H302 H317 H410
609-071-00-8 | reactiemassa van: 2-methylsulfanyl-4,6-bis-(2-hydroxy-4-methoxyfenyl)-1,3,5-triazine; 2-(4,6-bis-methylsulfanyl-1,3,5-triazine-2-yl)-5-methoxyfenol | 423-520-3 | 156137-33-6 | Skin Sens. 1 | H317 | GHS07 Wng | H317
609-072-00-3 | 4-mesyl-2-nitrotolueen | 430-550-0 | 1671-49-4 | Repr. 2 Acute Tox. 4 * Skin Sens. 1 Aquatic Chronic 3 | H361f*** H302 H317 H412 | GHS08 GHS07 Wng | H361f*** H302 H317 H412
609-073-00-9 | kaliumlithiumnatrium-N,N''-bis{6-[7-[4-(4-chloor-1,3,5-triazine-2-yl)amino-4-(2-ureïdofenylazo)]naftaleen-1,3,6-trisulfonato]}-N'-(2-aminoëthyl)piperazine | 427-850-9 | — | Skin Sens. 1 | H317 | GHS07 Wng | H317
▼M36
609-074-00-4 | 1,4-dichloor-2-nitrobenzeen | 201-923-3 | 89-61-2 | Carc. 1B | H350 | GHS08 Dgr | H350
▼M16
610-001-00-3 | trichloornitromethaan; chloorpicrine | 200-930-9 | 76-06-2 | Acute Tox. 2 * Acute Tox. 4 * Eye Irrit. 2 STOT SE 3 Skin Irrit. 2 | H330 H302 H319 H335 H315 | GHS06 Dgr | H330 H302 H319 H335 H315
```

### eu-clp-regulation-1272-2008 p-3f2212c619930bed38b4eb52 (cited by lk-6f5f8594-9a7a-4e16-a4cf-000000000016, lk-6f5f8594-9a7a-4e16-a4cf-000000000017)

```text
610-002-00-9 | 1,1-dichloor-1-nitroëthaan | 209-854-0 | 594-72-9 | Acute Tox. 3 * Acute Tox. 3 * Acute Tox. 3 * | H331 H311 H301 | GHS06 Dgr | H331 H311 H301
610-003-00-4 | dinitrochloorbenzeen | — | — | Acute Tox. 3 * Acute Tox. 3 * Acute Tox. 3 * STOT RE 2 * Aquatic Acute 1 Aquatic Chronic 1 | H331 H311 H301 H373 ** H400 H410 | GHS06 GHS08 GHS09 Dgr | H331 H311 H301 H373 ** H410 | | | C
610-004-00-X | 2-chloor-1,3,5-trinitrobenzeen | 201-864-3 | 88-88-0 | Expl. 1.1 Acute Tox. 2 * Acute Tox. 1 Acute Tox. 2 * Aquatic Acute 1 Aquatic Chronic 1 | H201 H330 H310 H300 H400 H410 | GHS01 GHS06 GHS09 Dgr | H201 H330 H310 H300 H410
610-005-00-5 | 1-chloor-4-nitrobenzeen | 202-809-6 | 100-00-5 | Carc. 2 Muta. 2 Acute Tox. 3 * Acute Tox. 3 * Acute Tox. 3 * STOT RE 2 * Aquatic Chronic 2 | H351 H341 H331 H311 H301 H373 ** H411 | GHS06 GHS08 GHS09 Dgr | H351 H341 H331 H311 H301 H373 ** H411
610-006-00-0 | chloornitroanilinen, tenzij elders in deze bijlage vermeld | — | — | Acute Tox. 2 * Acute Tox. 1 Acute Tox. 2 * STOT RE 2 * Aquatic Chronic 2 | H330 H310 H300 H373 ** H411 | GHS06 GHS08 GHS09 Dgr | H330 H310 H300 H373 ** H411 | | | A C
610-007-00-6 | 1-chloor-1-nitropropaan | 209-990-0 | 600-25-9 | Acute Tox. 4 * Acute Tox. 4 * | H332 H302 | GHS07 Wng | H332 H302 | | *
610-008-00-1 | 2,6-dichloor-4-nitroanisool | 403-350-6 | 17742-69-7 | Acute Tox. 3 * Aquatic Chronic 2 | H301 H411 | GHS06 GHS09 Dgr | H301 H411
610-009-00-7 | 2-chloor-4-nitroaniline | 204-502-2 | 121-87-9 | Acute Tox. 4 * Aquatic Chronic 2 | H302 H411 | GHS07 GHS09 Wng | H302 H411
610-010-00-2 | 2-broom-1-(2-furyl)-2-nitroëthyleen | 406-110-9 | 35950-52-8 | Acute Tox. 4 * STOT RE 2 * Skin Corr. 1B Skin Sens. 1 Aquatic Acute 1 Aquatic Chronic 1 | H302 H373 ** H314 H317 H400 H410 | GHS08 GHS05 GHS07 GHS09 Dgr | H302 H373 ** H314 H317 H410
611-001-00-6 | azobenzeen | 203-102-5 | 103-33-3 | Carc. 1B Muta. 2 Acute Tox. 4 * Acute Tox. 4 * STOT RE 2 * Aquatic Acute 1 Aquatic Chronic 1 | H350 H341 H332 H302 H373 ** H400 H410 | GHS08 GHS07 GHS09 Dgr | H350 H341 H332 H302 H373 ** H410
611-002-00-1 | azoxybenzeen | 207-802-1 | 495-48-7 | Acute Tox. 4 * Acute Tox. 4 * | H332 H302 | GHS07 Wng | H332 H302
611-003-00-7 | fenaminosulf (ISO); natrium-4-dimethylaminobenzeendiazosulfonaat | 205-419-4 | 140-56-7 | Acute Tox. 3 * Acute Tox. 4 * Aquatic Chronic 3 | H301 H312 H412 | GHS06 Dgr | H301 H312 H412
611-004-00-2 | methyl-O,N,N-azoxymethylacetaat; methylazoxymethylacetaat | 209-765-7 | 592-62-1 | Carc. 1B Repr. 1B | H350 H360D *** | GHS08 Dgr | H350 H360D ***
611-005-00-8 | dinatrium-{5-[(4'-((2,6-hydroxy-3-((2-hydroxy-5-sulfofenyl)azo)fenyl)azo)(1,1'-bifenyl)-4-yl)azo]salicylato-(4–)}cupraat(2–); CI Direct Brown 95 | 240-221-1 | 16071-86-6 | Carc. 1B | H350 | GHS08 Dgr | H350
611-006-00-3 | 4-o-tolylazo-o-toluïdine; 4-amino-2',3-dimethylazobenzeen; fast garnet GBC base; AAT; o-aminoazotolueen | 202-591-2 | 97-56-3 | Carc. 1B Skin Sens. 1 | H350 H317 | GHS08 Dgr | H350 H317
611-007-00-9 | tricyclazool (ISO); 5-methyl-1,2,4-triazolo(3,4-b)benzo-1,3-thiazool; | 255-559-5 | 41814-78-2 | Acute Tox. 4 * | H302 | GHS07 Wng | H302
611-008-00-4 | 4-aminoazobenzeen; 4-fenylazoaniline | 200-453-6 | 60-09-3 | Carc. 1B Aquatic Acute 1 Aquatic Chronic 1 | H350 H400 H410 | GHS08 GHS09 Dgr | H350 H410
611-009-00-X | natrium-(1-(5-(4-(4-anilino-3-sulfofenylazo)-2-methyl-5-methylsulfonamidofenylazo)4-hydroxy-2-oxido-3-(fenylazo)fenylazo)-5-nitro-4-sulfonato-2-naftolato)ijzer(II) | 401-220-3 | — | Acute Tox. 4 * Aquatic Chronic 3 | H332 H412 | GHS07 Wng | H332 H412
611-010-00-5 | 2'-(2-cyaan-4,6-dinitrofenylazo)-5'-(N,N-dipropylamino)propionanilide | 403-010-7 | 106359-94-8 | Skin Sens. 1 Aquatic Chronic 3 | H317 H412 | GHS07 Wng | H317 H412
611-011-00-0 | N,N,N',N'-tetramethyl-3,3'-(propyleenbis(iminocarbonyl-4,1-fenyleenazo(1,6-dihydro-2-hydroxy-4-methyl-6-oxopyridine-3,1-diyl)))di(propylammonium)dilactaat | 403-340-1 | — | Eye Dam. 1 Aquatic Chronic 2 | H318 H411 | GHS05 GHS09 Dg | H318 H411
```

### eu-clp-regulation-1272-2008 p-7b6a512b1084fda2979ac5dc (cited by lk-6f5f8594-9a7a-4e16-a4cf-000000000016, lk-6f5f8594-9a7a-4e16-a4cf-000000000017)

```text
611-012-00-6 | reactiemassa van 2,2-iminodiëthanol-6-methyl-2-(4-(2,4,6-triaminopyrimidine-5-ylazo)fenyl)benzothiazool-7-sulfonaat en 2-methylaminoëthanol-6-methyl-2-(4-(2,4,6-triaminopyrimidine-5-ylazo)fenyl)benzothiazool-7-sulfonaat en N,N-diëthylpropaan-1,3-diamine-6-methyl-2-(4-(2,4,6-triaminopyrimidine-5-ylazo)fenyl)benzothiazool-7-sulfonaat | 403-410-1 | 114565-65-0 | Skin Sens. 1 | H317 | GHS07 Wng | H317
611-013-00-1 | trilithium-1-hydroxy-7-(3-sulfonatoanilino)-2-(3-methyl-4-(2-methoxy-4-(3-sulfonatofenylazo)fenylazo)fenylazo)naftaleen-3-sulfonaat | 403-650-7 | 117409-78-6 | Expl. 1.3 **** Aquatic Chronic 2 | H203 H411 | GHS01 GHS09 Dgr | H203 H411
611-014-00-7 | (tetranatrium-1-(4-(3-aceetamido-4-(4'-nitro-2,2'-disulfonatostilbeen-4-ylazo)anilino)-6-(2,5-disulfonatoanilino)-1,3,5-triazine-2-yl)-3-carboxypyridinium)hydroxide | 404-250-5 | 115099-55-3 | Skin Sens. 1 | H317 | GHS07 Wng | H317
611-015-00-2 | tetranatrium-4-amino-5-hydroxy-6-(4-(2-(2-(sulfonatoöxy)ethylsulfonyl)ethylcarbamoyl)fenylazo)-3-(4-(2-(sulfonatoöxy)ethylsulfonyl)fenylazo)naftaleen-2,7-disulfonaat | 404-320-5 | 116889-78-2 | Skin Sens. 1 | H317 | GHS07 Wng | H317
611-016-00-8 | reactiemassa van 1,1'-((dihydroxyfenyleen)bis(azo-3,1-fenileenazo(1-(3-(dimethylamino)propyl)-1,2-dihydro-6-hydroxy-4-methyl-2-oxopyridine-5,3-diyl)))dipyridiniumdichloridedihydrochloride, mengsel van isomeren en 1-(1-(3-dimethylaminopropyl)-5-(3-((4-(1-(3-dimethylaminopropyl)-1,6-dihydro-2-hydroxy-4-methyl-6-oxo-5-pyridinio-3-pyridylazo)fenylazo)-2,4(of 2,6 of 3,5)-dihydroxyfenylazo)fenylazo)-1,2-dihydro-6-hydroxy-4-methyl-2-oxo-3-pyridyl)pyridiniumdichloride | 404-540-1 | — | Skin Sens. 1 | H317 | GHS07 Wng | H317
611-017-00-3 | 2-(4-(diëthylaminopropylcarbamoyl)fenylazo)-3-oxo-N-(2,3-dihydro-2-oxobenzimidazool-5-yl)butyramide | 404-910-2 | — | Skin Sens. 1 Aquatic Chronic 2 | H317 H411 | GHS07 GHS09 Wng | H317 H411
611-018-00-9 | tetraämmonium-5-(4-(7-amino-1-hydroxy-3-sulfonato-2-naftylazo)-6-sulfonato-1-naftylazo)isoftalaat | 405-130-5 | — | Skin Sens. 1 | H317 | GHS07 Wng | H317
611-019-00-4 | tetralithium-6-amino-4-hydroxy-3-(7-sulfonato-4-(4-sulfonatofenylazo)-1-naftylazo)naftaleen-2,7-disulfonaat | 405-150-4 | 106028-58-4 | Skin Sens. 1 | H317 | GHS07 Wng | H317
611-020-00-X | tetrakis(tetramethylammonium)- 6-amino-4-hydroxy-3-(7-sulfonato-4-(4-sulfonatofenylazo)-1-naftylazo)naftaleen-2,7-disulfonaat | 405-170-3 | 116340-05-7 | Acute Tox. 3 * Skin Sens. 1 Aquatic Chronic 3 | H301 H317 H412 | GHS06 Dgr | H301 H317 H412
611-021-00-5 | 2-(4-(4-cyaan-3-methylisothiazool-5-ylazo)-N-ethyl-3-methylanilino)ethylacetaat | 405-480-9 | — | Acute Tox. 4 * STOT RE 2 * Skin Irrit. 2 Aquatic Chronic 4 | H302 H373 ** H315 H413 | GHS08 GHS07 Wng | H302 H373 ** H315 H413
611-022-00-0 | 4-dimethylaminobenzeendiazonium-3-carboxy-4-hydroxybenzeendisulfonaat | 404-980-4 | — | Self-react. C Acute Tox. 3 * Acute Tox. 3 * Acute Tox. 4 * STOT RE 2 * Eye Dam. 1 Skin Sens. 1 Aquatic Acute 1 Aquatic Chronic 1 | H242 H331 H301 H312 H373 ** H318 H317 H400 H410 | GHS02 GHS06 GHS08 GHS05 GHS09 Dgr | H242 H331 H301 H312 H373 ** H318 H317 H410 | | | T
611-023-00-6 | dinatrium-7-(4,6-dichloor-1,3,5-triazine-2-ylamino)-4-hydroxy-3-(4-(2-(sulfonatoöxy)ethylsulfonyl)fenylazo)naftaleen-2-sulfonaat | 404-600-7 | — | Skin Sens. 1 | H317 | GHS07 Wng | H317
611-024-00-1 | azokleurstoffen op basis van benzidine; 4,4'-diarylazobifenylkleurstoffen, tenzij elders in deze bijlage vermeld | — | — | Carc. 1B | H350 | GHS08 Dgr | H350 | | | A
611-025-00-7 | dinatrium-4-amino-3-[[4'-[(2,4-diaminofenyl)azo][1,1'-bifenyl]-4-yl]azo]-6-(fenylazo)-5-hydroxynaftaleen-2,7-disulfonaat; C.I. Direct Black 38 | 217-710-3 | 1937-37-7 | Carc. 1B Repr. 2 | H350 H361d *** | GHS08 Dgr | H350 H361d ***
611-026-00-2 | tetranatrium-3,3'-[[1,1'-bifenyl]-4,4'diylbis(azo)]bis[5-amino-4-hydroxynaftaleen-2,7-disulfonaat]; C.I. Direct Blue 6 | 220-012-1 | 2602-46-2 | Carc. 1B Repr. 2 | H350 H361d *** | GHS08 Dgr | H350 H361d ***
611-027-00-8 | dinatrium-3,3'-[[1,1'-bifenyl]-4,4'-diylbis(azo)]bis(4-aminonaftaleen-1-sulfonaat); C.I. Direct Red 28 | 209-358-4 | 573-58-0 | Carc. 1B Repr. 2 | H350 H361d *** | GHS08 Dgr | H350 H361d ***
611-028-00-3 | C,C'-azodi(formamide) | 204-650-8 | 123-77-3 | Resp. Sens. 1 | H334 | GHS08 Dgr | H334 | | | G
611-029-00-9 | azokleurstoffen op basis van o-dianisidine, tenzij elders in deze bijlage vermeld; 4,4'-diarylazo-3,3'-dimethoxybifenylkleurstoffen, tenzij elders in deze bijlage vermeld | — | — | Carc. 1B | H350 | GHS08 Dgr | H350 | | | A
611-030-00-4 | kleurstoffen op basis van o-tolidine; 4,4'-diarylazo-3,3'-dimethylbifenylkleurstoffen, tenzij elders in deze bijlage vermeld | — | — | Carc. 1B | H350 | GHS08 Dgr | H350 | | | A
611-031-00-X | 4,4'-(4-iminocyclohexa-2,5-diënylideenmethyleen)dianilinehydrochloride; C.I. Basic Red 9 | 209-321-2 | 569-61-9 | Carc. 1B | H350 | GHS08 Dgr | H350
```

### eu-clp-regulation-1272-2008 p-6fb380f47e8b13ed3ff00ed8 (context by lk-6f5f8594-9a7a-4e16-a4cf-000000000017; excerpt; retrieve the complete passage with source.passages)

```text
611-032-00-5 | 1,4,5,8-tetraäminoantrachinon; C.I. Disperse Blue 1 | 219-603-7 | 2475-45-8 | Carc. 1B Skin Irrit. 2 Eye Dam. 1 Skin Sens. 1 | H350 H315 H318 H317 | GHS08 GHS05 GHS07 Dgr | H350 H315 H318 H317
611-033-00-0 | hexanatrium-[4,4''-azoxybis(2,2'-disulfonatostilbeen-4,4'diylazo)]-bis[5'-sulfonatobenzeen-2,2'-diolato-O(2), O(2),N(1)]-koper(II) | 400-020-3 | 82027-60-9 | Aquatic Chronic 2 | H411 | GHS09 | H411
611-034-00-6 | N-(5-(bis(2-methoxyethyl)amino)-2-((5-nitro-2,1-benzisothiazool-3-yl)azo)fenylacetamide | 402-430-8 | 105076-77-5 | Aquatic Chronic 4 | H413 | — | H413
611-035-00-1 | tetralithium-6-amino-4-hydroxy-3-[7-sulfonato-4-(5-sulfonato-2-naftylazo)-1-naftylazo]naftaleen-2,7-disulfonaat | 403-660-1 | 107246-80-0 | Aquatic Chronic 2 | H411 | GHS09 | H411
611-036-00-7 | 2-(4-(5,6(of 6,7)-dichloor-1,3-benzothiazool-2-ylazo)-N-methyl-m-toluïdino)ethylacetaat | 405-440-0 | — | Skin Sens. 1 | H317 | GHS07 Wng | H317
611-037-00-2 | 3(of 5)-(4-(N-benzyl-N-ethylamino)-2-methylfenylazo)-1,4-dimethyl-1,2,4-triazoliummethylsulfaat | 406-055-0 | 124584-00-5 | Acute Tox. 4 * Eye Dam. 1 Skin Sens. 1 Aquatic Chronic 2 | H302 H318 H317 H411 | GHS05 GHS07 GHS09 Dgr | H302 H318 H317 H411
611-038-00-8 | trinatrium-1-hydroxynaftaleen-2-azo-4'(5',5''-dimethylbifenyl)-4''-azo(4''-fenylsulfonyloxybenzeen)-2',2'',4-trisulfonaat | 406-820-9 | — | Eye Irrit. 2 | H319 | GHS07 Wng | H319
611-039-00-3 | 7-[((4,6-dichloor-1,3,5-triazine-2-yl)amino)-4-hydroxy-3-(4-((2-sulfoxy)ethyl)sulfonyl)fenylazo]naftaleen-2-sulfonzuur | 407-050-6 | 117715-57-8 | Skin Sens. 1 | H317 | GHS07 Wng | H317
611-040-00-9 | 3-(5-aceetamido-4-(4-[4,6-bis(3-diëthylaminopropylamino)-1,3,5-triazine-2-ylamino]fenylazo)-2-(2-methoxyethoxy)fenylazo)-6-amino-4-hydroxy-2-naftaleensulfonzuur | 407-670-7 | 115099-58-6 | Aquatic Acute 1 Aquatic Chronic 1 | H400 H410 | GHS09 Wng | H410
611-041-00-4 | 2-[[4[[4,6-bis[[3-(diëthylamino)propyl]amino]-1,3,5-triazine-2-yl]amino]fenyl]azo]-N-(2,3-dihydro-2-oxo-1H-benzimidazool-5-yl)-3-oxobutaanamide | 407-680-1 | 98809-11-1 | Eye Dam. 1 Skin Sens. 1 Aquatic Chronic 2 | H318 H317 H411 | GHS05 GHS07 GHS09 Dgr | H318 H317 H411
611-042-00-X | trinatrium-5-amino-3-[5-(2-bromacryloylamino)-2-sulfonatofenylazo]-4-hydroxy-6-(4-vinylsulfonylfenylazo)naftaleen-2,7-disulfonaat | 411-770-6 | 136213-71-3 | Aquatic Chronic 3 | H412 | — | H412
611-043-00-5 | reactiemassa (2:1:1) van: trinatriumN(1')-N(2):N(1''')-N(2'')-η-6-[2-amino-4-(of 6)-hydroxy-(of 4-amino-2-hydroxy)fenylazo]-6''-(1-carbaniloyl-2-hydroxyprop-1-enylazo)-5',5'''-disulfamoyl-3,3''-disulfonatobis(naftaleen-2,1'-azobenzeen-1,2'-diolato-O(1), O(2'))-chromaat; trinatrium-N(1')-N(2):N(1''')N(2'')-η-6,6''-bis(1-carbaniloyl-2-hydroxyprop-1-enylazo)-5',5'''disulfamoyl-3,3''-disulfonato-bis(naftaleen-2,1'azobenzeen-1,2'-diolato-O(1),O(2'))-chromaat; trinatrium-N(1')-N(2):N(1''')N(2'')-η-6,6''-bis[2-amino-4-(of 6)-hydroxy-(of 4-amino-2-hydroxy)fenylazo]5',5'''disulfamoyl-3,3''-disulfonatobis(naftaleen-2,1'azobenzeen-1,2'-diolato-O(1),O(2'))-chromaat | 402-850-1 | — | Eye Dam. 1 Aquatic Chronic 3 | H318 H412 | GHS05 Dgr | H318 H412
611-044-00-0 | reactiemassa van: tert-alkyl(C12-C14)ammonium-bis[1-[(2-hydroxy-5-nitrofenyl)azo]-2-naftalenolato(2–)]-chromaat(1–); tert-alkyl(C12-C14)ammonium-bis[1-[(2-hydroxy-4-nitrofenyl)azo]-2-naftalenolato(2–)]-chromaat(1–); tert-alkyl(C12-C14)ammonium-bis[1-[[5-(1,1-dimethylpropyl)-2-hydroxy-3-nitrofenyl]azo]-2-naftalenolato(2–)]-chromaat(1–); tert-alkyl(C12-C14)ammonium-[[1-[(2-hydroxy-5-nitrofenyl)azo]-2-naftalenolato(2–)]-[1-[(2-hydroxy-5-nitrofenyl)azo]-2-naftalenolato(2–)]]-chromaat(1–); tert-alkyl(C12-C14)ammonium-[[1-[[5-(1,1-dimethylpropyl)-2-hydroxy-3-nitrofenyl]azo]-2-naftalenolato(2–)]-[1-[(2-hydroxy-5-nitrofenyl)azo]-2-naftalenolato(2–)]]-chromaat(1–); tert-alkyl(C12-C14)ammonium- ((1-(4(of 5)-nitro-2-oxidofenylazo)-2-naftolato)(1-(3-nitro-2-oxido-5-pentylfenylazo)-2-naftolato))chromaat(1–) | 403-720-7 | 117527-94-3 | Aquatic Chronic 2 | H411 | GHS09 | H411
611-045-00-6 | 2-[4-[N-(4-acetoxybutyl)-N-ethyl]amino-2-methylfenylazo]-3-acetyl-5-nitrothiofeen | 404-830-8 | — | Aquatic Chronic 4 | H413 | — | H413
611-046-00-1 | 4,4'-diamino-2-methylazobenzeen | 407-590-2 | 43151-99-1 | Acute Tox. 3 * STOT RE 2 * Skin Sens. 1 Aquatic Acute 1 Aquatic Chronic 1 | H301 H373 ** H317 H400 H410 | GHS06 GHS08 GHS09 Dgr | H301 H373 ** H317 H410
611-047-00-7 | reactiemassa (1:1) van: 2-[[4-[N-ethyl-N-(2-acetoxyethyl)amino]fenyl]azo]-5,6-dichloorbenzothiazool; 2-[[4-[N-ethyl-N-(2-acetoxyethyl)amino]fenyl]azo]-6,7-dichloorbenzothiazool | 407-890-3 | 111381-11-4 | Aquatic Chronic 4 | H413 | — | H413
611-048-00-2 | reactiemassa (1:1) van: 2-[[4-[bis(2-acetoxyethyl)amino]fenyl]azo]-5,6-dichloorbenzothiazool; 2-[[4-[bis(2-acetoxyethyl)amino]fenyl]azo]-6,7-dichloorbenzothiazool | 407-900-6 | 111381-12-5 | Aquatic Chronic 4 | H413 | — | H413
611-049-00-8 | reactiemassa (2:1:1) van 7-[4-(3-diëthylaminopropylamino)-6-(3-diëthylammoniopropylamino)-1,3,5-triazine-2-ylamino]-4-hydroxy-3-(4-fenylazofenylazo)-naftaleen-2-sulfonaat, azijnzuur, melkzuur | 408-000-6 | 118658-98-3 | STOT RE 2 * Skin Sens. 1 Aquatic Chronic 3 | H373 ** H317 H412 | GHS08 Wng | H373 ** H317 H412
611-050-00-3 | reactiemassa van: pentanatrium-7-amino-3-[[4-[[4-[[4-[[4-[(6-amino-1-hydroxy-3-sulfonato-2-naftyl]azo]-7-sulfonato-1-naftyl]azo]fenyl]amino]-3-sulfonatofenyl]azo]-6-sulfonato-1-naftyl]azo]-4-hydroxynaftaleen-2-sulfonaat; pentanatrium-7-amino-8-[4-[4-[4-[4-(2-amino-5-hydroxy-7-sulfonatonaftaleen-1-ylazo)-7-sulfonatonaftaleen-1-ylazo]-fenylamino]-3-sulfonato-fenylazo]-6-sulfonatonaftaleen-1-ylazo]-4-hydroxynaftaleen-2-sulfonaat; pentanatrium-3-amino-8-[4-[4-[4-[4-(6-amino-1-hydroxy-3-sulfonatonaftaleen-1-ylazo)-7-sulfonatonaftaleen-1-ylazo]-fenylamino]-3-sulfonato-fenylazo]-6-sulfonatonaftaleen-1-ylazo]-4-hydroxynaftaleen-2-sulfonaat; tetranatrium-7-amino-4-hydroxy-3-[4-[4-[4-(4-hydroxy-7-sulfonatonaftaleen-1-ylazo)-2-sulfonatofenylamino]fenylazo]-6-sulfon
[... 498 more characters]
```

### eu-clp-regulation-1272-2008 p-fb987be49ca8c05e27a9e124 (context by lk-6f5f8594-9a7a-4e16-a4cf-000000000019; excerpt; retrieve the complete passage with source.passages)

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

### eu-clp-regulation-1272-2008 p-330a43472ee619578e11ded9 (cited by lk-6f5f8594-9a7a-4e16-a4cf-000000000019, lk-6f5f8594-9a7a-4e16-a4cf-000000000020, lk-6f5f8594-9a7a-4e16-a4cf-000000000021)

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

### eu-clp-regulation-1272-2008 p-79f7772af4076829865cf708 (cited by lk-6f5f8594-9a7a-4e16-a4cf-000000000019, lk-6f5f8594-9a7a-4e16-a4cf-000000000020, lk-6f5f8594-9a7a-4e16-a4cf-000000000021)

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

### eu-clp-regulation-1272-2008 p-b148c6b7779ee0d9efefa74b (context by lk-6f5f8594-9a7a-4e16-a4cf-000000000020, lk-6f5f8594-9a7a-4e16-a4cf-000000000021)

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

### eu-clp-regulation-1272-2008 p-8f547678badd7ce05d5b20e1 (context by lk-a4c73e1b-05f0-4b6a-91d1-1b3cfa028d86)

```text
Gevaarlijk voor de ozonlaag | ►M2 ►C3 Ozone 1 ◄ ◄
(*1) Zie noot U in 1.1.3.
▼B
1.1.2.1.2. Codes voor gevarenaanduidingen
▼M4
De gevarenaanduidingen die overeenkomstig artikel 13, onder b), zijn toegekend, zijn aangegeven overeenkomstig bijlage III. Voor bepaalde gevarenaanduidingen zijn bovendien aan de driecijferige gevarenaanduidingcodes letters toegevoegd. De volgende aanvullende codes worden gebruikt:
▼B
H350i | Kan kanker veroorzaken bij inademing.
H360F | Kan de vruchtbaarheid schaden.
H360D | Kan het ongeboren kind schaden.
H361f | Wordt ervan verdacht de vruchtbaarheid te schaden.
H361d | Wordt ervan verdacht het ongeboren kind te schaden.
H360FD | Kan de vruchtbaarheid schaden. Kan het ongeboren kind schaden.
H361fd | Wordt ervan verdacht de vruchtbaarheid te schaden. Wordt ervan verdacht het ongeboren kind te schaden.
H360Fd | Kan de vruchtbaarheid schaden. Wordt ervan verdacht het ongeboren kind te schaden.
H360Df | Kan het ongeboren kind schaden. Wordt ervan verdacht de vruchtbaarheid te schaden.
1.1.2.2. Etiketteringscodes
In de kolom voor de etikettering zijn de volgende elementen aangegeven:
i) de gevarenpictogramcodes zoals beschreven in bijlage V, overeenkomstig de voorrangsregels in artikel 26;
ii) de signaalwoordcode „Gvr” voor „Gevaar” of „Wrschwng” voor „Waarschuwing”, overeenkomstig de voorrangsregel in artikel 20, lid 3;
```

### eu-clp-regulation-1272-2008 p-28fe0b25061c460bb1f0c89f (context by lk-be42bf4a-48a5-4cab-9e74-7d8447ec345a)

```text
047-001-00-2 | zilvernitraat | 231-853-9 | 7761-88-8 | Ox. Sol. 2 Skin Corr. 1B Aquatic Acute 1 Aquatic Chronic 1 | H272 H314 H400 H410 | GHS03 GHS05 GHS09 Dgr | H272 H314 H410
047-002-00-8 | polyfosforzuur, koper-, natrium-, magnesium-, calcium-, zilver- en zinkzout | 416-850-4 | — | Aquatic Acute 1 Aquatic Chronic 1 | H400 H410 | GHS09 Wng | H410
▼M15
047-003-00-3 | zilverzinkzeoliet (zeoliet, type LTA, oppervlakte gewijzigd met zilver- en zinkionen) [Deze rubriek betreft zeoliet van het type LTA (Linde-type A) waarvan de oppervlakte is gewijzigd met zowel zilver- als zinkionen met de gehalten Ag+ 0,5 % — 6 %, Zn2 + 5 % — 16 %, en eventueel met fosfor, NH4+, mg2+ en/of Ca2+, telkens < 3 %] | — | 130328-20-0 | Repr. 2 Skin Irrit. 2 Eye Dam. 1 Aquatic Acute 1 Aquatic Chronic 1 | H361d H315 H318 H400 H410 | GHS08 GHS05 GHS09 Dgr | H361d H315 H318 H410 | | M = 100 M = 100
▼M36
047-004-00-9 | massief zilver: [deeltjesdiameter ≥ 1 mm] | 231-131-3 | 7440-22-4 | Repr. 2 STOT RE 2 | H361f H373 (zenuwstelsel) | GHS08 Wng | H361f H373 (zenuwstelsel)
047-005-00-4 | zilverpoeder: [deeltjesdiameter > 100 nm < 1 mm] | 231-131-3 | 7440-22-4 | Repr. 2 STOT RE 2 Aquatic Acute 1 Aquatic Chronic 1 | H361f H373 (zenuwstelsel) H400 H410 | GHS08 GHS09 Wng | H361f H373 (zenuwstelsel) H410 | | M = 10 M = 10
047-006-00-X | nanozilver: [deeltjesdiameter > 1 nm ≤ 100 nm] | 231-131-3 | 7440-22-4 | Repr. 2 STOT RE 2 Aquatic Acute 1 Aquatic Chronic 1 | H361f H373 (zenuwstelsel) H400 H410 | GHS08 GHS09 Wng | H361f H373 (zenuwstelsel) H410 | | M = 1 000 M = 1 000
▼M16
048-001-00-5 | cadmiumverbindingen met uitzondering van cadmiumsulfoselenide (xCdS.yCdSe), van reactiemassa van cadmiumsulfide met zinksulfide (xCdS.yZnS) en van reactiemassa van cadmiumsulfide met kwiksulfide (xCdS.yHgS), tenzij elders in deze bijlage vermeld | — | — | Acute Tox. 4 * Acute Tox. 4 * Acute Tox. 4 * Aquatic Acute 1 Aquatic Chronic 1 | H332 H312 H302 H400 H410 | GHS07 GHS09 Wng | H332 H312 H302 H410 | | * | A1
048-002-00-0 | cadmium (niet-pyrofoor); [1] cadmiumoxide (niet-pyrofoor) [2] | 231-152-8 [1] 215-146-2 [2] | 7440-43-9 [1] 1306-19-0 [2] | Carc. 1B Muta. 2 Repr. 2 Acute Tox. 2 * STOT RE 1 Aquatic Acute 1 Aquatic Chronic 1 | H350 H341 H361fd H330 H372 ** H400 H410 | GHS06 GHS08 GHS09 Dgr | H350 H341 H361fd H330 H372 ** H410
048-003-00-6 | cadmiumdiformiaat; cadmiumformiaat | 224-729-0 | 4464-23-7 | Acute Tox. 3 * Acute Tox. 3 * Carc. 2 STOT RE 2 * Aquatic Acute 1 Aquatic Chronic 1 | H331 H301 H351 H373 ** H400 H410 | GHS06 GHS08 GHS09 Dgr | H331 H301 H351 H373 ** H410 | | * STOT RE 2; H373: C ≥0,25 %
048-004-00-1 | cadmiumcyanide | 208-829-1 | 542-83-6 | Acute Tox. 2 * Acute Tox. 1 Acute Tox. 2 * Carc. 2 STOT RE 2 * Aquatic Acute 1 Aquatic Chronic 1 | H330 H310 H300 H351 H373 ** H400 H410 | GHS06 GHS08 GHS09 Dgr | H330 H310 H300 H351 H373 ** H410 | EUH032 | STOT RE 2; H373: C ≥0,1 % EUH032:C≥1 %
048-005-00-7 | cadmiumhexafluorosilicaat(2–); cadmiumfluorosilica | 241-084-0 | 17010-21-8 | Acute Tox. 3 * Acute Tox. 3 * Carc. 2 STOT RE 2 * Aquatic Acute 1 Aquatic Chronic 1 | H331 H301 H351 H373 ** H400 H410 | GHS06 GHS08 GHS09 Dgr | H331 H301 H351 H373 ** H410 | | * STOT RE 2; H373: C ≥0,1 %
048-006-00-2 | cadmiumfluoride | 232-222-0 | 7790-79-6 | Carc. 1B Muta. 1B Repr. 1B Acute Tox. 2 * Acute Tox. 3 * STOT RE 1 Aquatic Acute 1 Aquatic Chronic 1 | H350 H340 H360FD H330 H301 H372 ** H400 H410 | GHS06 GHS08 GHS09 Dgr | H350 H340 H360FD H330 H301 H372 ** H410 | | Carc. 1B; H350: C ≥ 0,01 % * oral STOT RE 1; H372: C ≥ 7 % STOT RE 2: 0,1 % ≤ C <7 %
048-007-00-8 | cadmiumjodide | 232-223-6 | 7790-80-9 | Acute Tox. 3 * Acute Tox. 3 * Carc. 2 STOT RE 2 * Aquatic Acute 1 Aquatic Chronic 1 | H331 H301 H351 H373 ** H400 H410 | GHS06 GHS08 GHS09 Dgr | H331 H301 H351 H373 ** H410 | | * STOT RE 2; H373: C ≥ 0,1 %
048-008-00-3 | cadmiumchloride | 233-296-7 | 10108-64-2 | Carc. 1B Muta. 1B Repr. 1B Acute Tox. 2 * Acute Tox. 3 * STOT RE 1 Aquatic Acute 1 Aquatic Chronic 1 | H350 H340 H360FD H330 H301 H372 ** H400 H410 | GHS06 GHS08 GHS09 Dgr | H350 H340 H360FD H330 H301 H372 ** H410 | | Carc. 1B; H350: C ≥ 0,01 % * oral STOT RE 1; H372: C ≥ 7 % STOT RE 2; H373: 0,1 % ≤ C < 7 %
048-009-00-9 | cadmiumsulfaat | 233-331-6 | 10124-36-4 | Carc. 1B Muta. 1B Repr. 1B Acute Tox. 2 * Acute Tox. 3 * STOT RE 1 Aquatic Acute 1 Aquatic Chronic 1 | H350 H340 H360FD H330 H301 H372 ** H400 H410 | GHS06 GHS08 GHS09 Dgr | H350 H340 H360FD H330 H301 H372 ** H410 | | Carc. 1B; H350: C ≥ 0,01 % * oral STOT RE 1; H372: C ≥ 7 % STOT RE 2; H373 0,1 % ≤ C < 7 %
048-010-00-4 | cadmiumsulfide | 215-147-8 | 1306-23-6 | Carc. 1B Muta. 2 Repr. 2 STOT RE 1 Acute Tox. 4 * Aquatic Chronic 4 | H350 H341 H361fd H372 ** H302 H413 | GHS08 GHS07 Dgr | H350 H341 H361fd H372 ** H302 H413 | | * STOT RE 1; H372: C ≥ 10 % STOT RE 2; H373: 0,1 % ≤ C < 10 % | 1
048-011-00-X | cadmium (pyrofoor) | 231-152-8 | 7440-43-9 | Pyr. Sol. 1 Carc. 1B Muta. 2 Repr. 2 Acute Tox. 2 * STOT RE 1 Aquatic Acute 1 Aquatic Chronic 1 | H250 H350 H341 H361fd H330 H372 ** H400 H410 | GHS02 GHS06 GHS08 GHS09 Dgr | H250 H350 H341 H361fd H330 H372 ** H410
```

### eu-clp-regulation-1272-2008 p-07af55f9c637ee2429014c91 (cited by lk-be42bf4a-48a5-4cab-9e74-7d8447ec345a)

```text
▼M15
048-012-00-5 | cadmiumcarbonaat | 208-168-9 | 513-78-0 | Carc. 1B Muta. 1B Acute Tox. 4 * Acute Tox. 4 * Acute Tox. 4 * STOT RE 1 Aquatic Acute 1 Aquatic Chronic 1 | H350 H340 H332 H312 H302 H372 (nier, bot) H400 H410 | GHS08 GHS07 GHS09 Dgr | H350 H340 H332 H312 H302 H372 (nier, bot) H410 | | | A1
048-013-00-0 | cadmiumhydroxide; cadmiumdihydroxide | 244-168-5 | 21041-95-2 | Carc. 1B Muta. 1B Acute Tox. 4 * Acute Tox. 4 * Acute Tox. 4 * STOT RE 1 Aquatic Acute 1 Aquatic Chronic 1 | H350 H340 H332 H312 H302 H372 (nier, bot) H400 H410 | GHS08 GHS07 GHS09 Dgr | H350 H340 H332 H312 H302 H372 (nier, bot) H410 | | | A1
048-014-00-6 | cadmiumnitraat; cadmiumdinitraat | 233-710-6 | 10325-94-7 | Carc. 1B Muta. 1B Acute Tox. 4 * Acute Tox. 4 * Acute Tox. 4 * STOT RE 1 Aquatic Acute 1 Aquatic Chronic 1 | H350 H340 H332 H312 H302 H372 (nier, bot) H400 H410 | GHS08 GHS07 GHS09 Dgr | H350 H340 H332 H312 H302 H372 (nier, bot) H410 | | Carc. 1B; H350: C ≥ 0,01 % | A1
▼M16
050-001-00-5 | tintetrachloride; tin(IV)chloride | 231-588-9 | 7646-78-8 | Skin Corr. 1B Aquatic Chronic 3 | H314 H412 | GHS05 Dgr | H314 H412 | | STOT SE 3; H335:C≥5 %
050-002-00-0 | cyhexatin (ISO); hydroxytricyclohexylstannaan; tri(cyclohexyl)tinhydroxide | 236-049-1 | 13121-70-5 | Acute Tox. 4 * Acute Tox. 4 * Acute Tox. 4 * Aquatic Acute 1 Aquatic Chronic 1 | H332 H312 H302 H400 H410 | GHS07 GHS09 Wng | H332 H312 H302 H410 | | M=1000
050-003-00-6 | fentin-acetaat (ISO); trifenyltinacetaat | 212-984-0 | 900-95-8 | Carc. 2 Repr. 2 Acute Tox. 2 * Acute Tox. 3 * Acute Tox. 3 * STOT RE 1 STOT SE 3 Skin Irrit. 2 Eye Dam. 1 Aquatic Acute 1 Aquatic Chronic 1 | H351 H361d*** H330 H311 H301 H372** H335 H315 H318 H400 H410 | GHS06 GHS05 GHS08 GHS09 Dgr | H351 H361d*** H330 H311 H301 H372** H335 H315 H318 H410 | | M=10
050-004-00-1 | fentin-hydroxide (ISO); trifenyltinhydroxide | 200-990-6 | 76-87-9 | Carc. 2 Repr. 2 Acute Tox. 2 * Acute Tox. 3 * Acute Tox. 3 * STOT RE 1 STOT SE 3 Skin Irrit. 2 Eye Dam. 1 Aquatic Acute 1 Aquatic Chronic 1 | H351 H361d*** H330 H311 H301 H372** H335 H315 H318 H400 H410 | GHS06 GHS05 GHS08 GHS09 Dgr | H351 H361d*** H330 H311 H301 H372** H335 H315 H318 H410 | | M=10
050-005-00-7 | trimethyltinverbindingen, tenzij elders in deze bijlage vermeld | — | — | Acute Tox. 2 * Acute Tox. 1 Acute Tox. 2 * Aquatic Acute 1 Aquatic Chronic 1 | H330 H310 H300 H400 H410 | GHS06 GHS09 Dgr | H330 H310 H300 H410 | | * | A1
050-006-00-2 | triëthyltinverbindingen, tenzij elders in deze bijlage vermeld | — | — | Acute Tox. 2 * Acute Tox. 1 Acute Tox. 2 * Aquatic Acute 1 Aquatic Chronic 1 | H330 H310 H300 H400 H410 | GHS06 GHS09 Dgr | H330 H310 H300 H410 | | * | A1
050-007-00-8 | tripropyltinverbindingen, tenzij elders in deze bijlage vermeld | — | — | Acute Tox. 3 * Acute Tox. 3 * Acute Tox. 3 * Aquatic Acute 1 Aquatic Chronic 1 | H331 H311 H301 H400 H410 | GHS06 GHS09 Dgr | H331 H311 H301 H410 | | * | A1
▼M11
050-008-00-3 | tributyltinverbindingen, met uitzondering van de elders in deze bijlage met name genoemde | — | — | Repr. 1B Acute tox. 3 Acute tox. 4* STOT RE 1 Huidirrit. 2 Oogirrit. 2 Aquatisch acuut 1 Aquatisch chronisch 1 | H360FD H301 H312 H372** H315 H319 H400 H410 | GHS08 GHS06 GHS09 Dgr | H360FD H301 H312 H372** H315 H319 H410 | | * STOT RE 1; H372: C ≥ 1 % STOT RE 2; H373: 0,25 % ≤ C < 1 % Huidirrit. 2; H315: C ≥ 1 % Oogirrit. 2; H319: C ≥ 1 % M = 10 | A 1
▼M16
050-009-00-9 | fluortripentylstannaan; [1] hexapentyldistannoxaan [2] | 243-546-7 [1] 247-143-7 [2] | 20153-49-5 [1] 25637-27-8 [2] | Acute Tox. 4 * Acute Tox. 4 * Acute Tox. 4 * Aquatic Acute 1 Aquatic Chronic 1 | H332 H312 H302 H400 H410 | GHS07 GHS09 Wng | H332 H312 H302 H410 | | * | 1
050-010-00-4 | fluortrihexylstannaan | 243-547-2 | 20153-50-8 | Acute Tox. 4 * Acute Tox. 4 * Acute Tox. 4 * Aquatic Acute 1 Aquatic Chronic 1 | H332 H312 H302 H400 H410 | GHS07 GHS09 Wng | H332 H312 H302 H410 | | * | 1
050-011-00-X | trifenyltinverbindingen, tenzij elders in deze bijlage vermeld | — | — | Acute Tox. 3 * Acute Tox. 3 * Acute Tox. 3 * Aquatic Acute 1 Aquatic Chronic 1 | H331 H311 H301 H400 H410 | GHS06 GHS09 Dgr | H331 H311 H301 H410 | | * M=100 | A1
050-012-00-5 | tetracyclohexylstannaan; [1] chloortricyclohexylstannaan; [2] butyltricyclohexylstannaan [3] | 215-910-5 [1] 221-437-5 [2] 230-358-5 [3] | 1449-55-4 [1] 3091-32-5 [2] 7067-44-9 [3] | Acute Tox. 4 * Acute Tox. 4 * Acute Tox. 4 * Aquatic Acute 1 Aquatic Chronic 1 | H332 H312 H302 H400 H410 | GHS07 GHS09 Wng | H332 H312 H302 H410 | | * | A1
050-013-00-0 | trioctyltinverbindingen, tenzij elders in deze bijlage vermeld | — | — | Eye Irrit. 2 STOT SE 3 Skin Irrit. 2 Aquatic Chronic 4 | H319 H335 H315 H413 | GHS07 Wng | H319 H335 H315 H413 | | Skin Irrit. 2; H315: C ≥ 1 % Eye Irrit.2; H319: C ≥ 1 % STOT SE 3; H335: C ≥ 1 % | A1
```

### eu-clp-regulation-1272-2008 p-1d26c6510913d677eaebb3c6 (context by lk-be42bf4a-48a5-4cab-9e74-7d8447ec345a)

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

### eu-clp-regulation-1272-2008 p-1350f41e21f60fd637b41dbd (cited by lk-bf284f5c-2b18-45f1-bf56-000000000009, lk-fc9a9080-922e-4197-9e80-5a3fda4bcb4e)

```text
1.2.4. Er kon geen juiste indeling voor fysische gevaren worden vastgesteld
Voor sommige vermeldingen kon geen juiste indeling voor fysische gevaren worden vastgesteld, omdat niet voldoende gegevens beschikbaar zijn om de indelingscriteria in deze verordening toe te passen. De vermelding kan worden geplaatst in een andere (ook hogere) categorie of zelfs een andere gevarenklasse dan aangegeven. De juiste indeling wordt bevestigd door tests.
De vermeldingen met fysische gevaren die door tests moeten worden bevestigd, worden aangegeven met **** in tabel 3.
▼M37
2. DEEL 2: DOSSIERS VOOR GEHARMONISEERDE INDELINGEN EN ETIKETTERINGEN
Dit deel bevat de algemene beginselen voor het opstellen van dossiers waarin een geharmoniseerde indeling en etikettering worden voorgesteld en gemotiveerd.
Voor de opzet en het formaat van dossiers worden de desbetreffende gedeelten van de hoofdstukken 1, 2 en 3 van bijlage I bij Verordening (EG) nr. 1907/2006 gevolgd.
Voor alle dossiers wordt eventuele relevante informatie uit de registratiedossiers in aanmerking genomen en kan alle verdere beschikbare informatie worden gebruikt. Bij gebruik van informatie over de gevaren die niet eerder aan het Agentschap is voorgelegd, wordt een deugdelijke onderzoekssamenvatting in het dossier opgenomen.
Een dossier voor geharmoniseerde indeling en etikettering bevat het volgende:
— Voorstel
Het voorstel bevat de identiteit van de desbetreffende stof(fen) en de voorgestelde geharmoniseerde indeling en etikettering.
— Motivering van de voorgestelde geharmoniseerde indeling en etikettering
Rekening houdend met de algemene beginselen in deel 1 van bijlage I bij deze verordening wordt een vergelijking van de beschikbare informatie met de criteria van de delen 2 tot en met 5 opgesteld en gedocumenteerd volgens het in deel B van het chemisch veiligheidsrapport in bijlage I bij Verordening (EG) nr. 1907/2006 vastgestelde formaat.
— Motivering van de voorgestelde groepering van stoffen met het oog op een geharmoniseerde indeling en etikettering
Wanneer voor een groep stoffen een voorstel voor een geharmoniseerde indeling en etikettering wordt gedaan, bevat het dossier een wetenschappelijke onderbouwing.
— Motivering in geval van stoffen met andere effecten op Gemeenschapsniveau.
In het geval van stoffen met andere effecten dan kankerverwekkendheid, mutageniteit, voortplantingstoxiciteit, hormoonontregelende werking voor de menselijke gezondheid of het milieu, persistent, bioaccumulerend en toxisch, zeer persistent en zeer bioaccumulerend, persistent, mobiel en toxisch, zeer persistent en zeer mobiel, en sensibilisatie van de luchtwegen wordt onderbouwd dat er een aantoonbare behoefte is aan optreden op het niveau van de Unie. Dit geldt niet voor een werkzame stof in de zin van Verordening (EG) nr. 1107/2009 of Verordening (EU) nr. 528/2012.
▼M15
3. DEEL 3: GEHARMONISEERDE INDELING EN ETIKETTERING
Tabel 3
```

### eu-clp-regulation-1272-2008 p-4b2b735174f813c9e7bef335 (cited by lk-bf284f5c-2b18-45f1-bf56-000000000009, lk-fc9a9080-922e-4197-9e80-5a3fda4bcb4e)

```text
Lijst van geharmoniseerde indeling en etikettering van gevaarlijke stoffen
▼M18
▼B
Catalogusnummer | ►M18 Chemische naam ◄ | EG-nr. | CAS-nr. | Indeling | Etikettering | ►M18 Specifieke concentratiegrenzen, M-factoren en ATE's (*1) ◄ | Opmerkingen
Gevarenklasse en -categorie | Gevarenaanduiding | Pictogram, signaalwoord | Gevarenaanduiding | Aanvullende gevarenaanduiding
▼M16
001-001-00-9 | waterstof | 215-605-7 | 1333-74-0 | Flam. Gas 1 Press. Gas | H220 | GHS02 GHS04 Dgr | H220 | | | U
001-002-00-4 | lithiumaluminiumhydride | 240-877-9 | 16853-85-3 | Water-react. 1 Skin Corr. 1A | H260 H314 | GHS02 GHS05 Dgr | H260 H314
001-003-00-X | natriumhydride | 231-587-3 | 7646-69-7 | Water-react. 1 | H260 | GHS02 Dgr | H260
001-004-00-5 | calciumhydride | 232-189-2 | 7789-78-8 | Water-react. 1 | H260 | GHS02 Dgr | H260
003-001-00-4 | lithium | 231-102-5 | 7439-93-2 | Water-react. 1 Skin Corr. 1B | H260 H314 | GHS02 GHS05 Dgr | H260 H314 | EUH014
003-002-00-X | n-hexyllithium | 404-950-0 | 21369-64-2 | Water-react. 1 Pyr. Sol. 1 Skin Corr. 1A | H260 H250 H314 | GHS02 GHS05 Dgr | H260 H250 H314 | EUH014
003-003-00-5 | (2-methylpropyl)lithium; isobutyllithium | 440-620-2 | 920-36-5 | Water-react. 1 Pyr. Liq. 1 Skin Corr. 1A STOT SE 3 Aquatic Acute 1 Aquatic Chronic 1 | H260 H250 H314 H336 H400 H410 | GHS02 GHS05 GHS07 GHS09 Dgr | H260 H250 H314 H336 H410 | EUH014
004-001-00-7 | beryllium | 231-150-7 | 7440-41-7 | Carc. 1B Acute Tox. 2 * Acute Tox. 3 * STOT RE 1 Eye Irrit. 2 STOT SE 3 Skin Irrit. 2 Skin Sens. 1 | H350i H330 H301 H372 ** H319 H335 H315 H317 | GHS06 GHS08 Dgr | H350i H330 H301 H372 ** H319 H335 H315 H317
004-002-00-2 | berylliumverbindingen met uitzondering van berylliumaluminiumsilicaat, tenzij elders in deze bijlage vermeld | — | — | Carc. 1B Acute Tox. 2 * Acute Tox. 3 * STOT RE 1 Eye Irrit. 2 STOT SE 3 Skin Irrit. 2 Skin Sens. 1 Aquatic Chronic 2 | H350i H330 H301 H372 ** H319 H335 H315 H317 H411 | GHS06 GHS08 GHS09 Dgr | H350i H330 H301 H372 ** H319 H335 H315 H317 H411 | | | A
004-003-00-8 | berylliumoxide | 215-133-1 | 1304-56-9 | Carc. 1B Acute Tox. 2 * Acute Tox. 3 * STOT RE 1 Eye Irrit. 2 STOT SE 3 Skin Irrit. 2 Skin Sens. 1 | H350i H330 H301 H372 ** H319 H335 H315 H317 | GHS06 GHS08 Dgr | H350i H330 H301 H372 ** H319 H335 H315 H317
005-001-00-X | boortrifluoride | 231-569-5 | 7637-07-2 | Press. Gas Acute Tox. 2 * Skin Corr. 1A | H330 H314 | GHS04 GHS06 GHS05 Dgr | H330 H314 | EUH014 | | U
005-002-00-5 | boortrichloride | 233-658-4 | 10294-34-5 | Press. Gas Acute Tox. 2 * Acute Tox. 2 * Skin Corr. 1B | H330 H300 H314 | GHS04 GHS06 GHS05 Dgr | H330 H300 H314 | EUH014 | | U
005-003-00-0 | boortribromide | 233-657-9 | 10294-33-4 | Acute Tox. 2 * Acute Tox. 2 * Skin Corr. 1A | H330 H300 H314 | GHS06 GHS05 Dgr | H330 H300 H314 | EUH014
005-004-00-6 | trialkylboranen, vast | — | — | Pyr. Sol. 1 Skin Corr. 1B | H250 H314 | GHS02 GHS05 Dgr | H250 H314 | | | A
```

### eu-clp-regulation-1272-2008 p-bd4bf9e251dd8e49c0ddb0a3 (context by lk-bf284f5c-2b18-45f1-bf56-000000000010)

```text
015-158-00-6 | (η-cyclopentadiënyl)(η-cumenyl)ijzer(1+)hexafluorofosfaat(1–) | 402-340-9 | 32760-80-8 | Aquatic Chronic 3 | H412 | — | H412
015-159-00-1 | hydroxyfosfonoazijnzuur | 405-710-8 | 23783-26-8 | Acute Tox. 4 * STOT RE 2 * Skin Corr. 1B Skin Sens. 1 | H302 H373 ** H314 H317 | GHS08 GHS05 GHS07 Dgr | H302 H373 ** H314 H317
015-160-00-7 | vanadylpyrofosfaat | 406-260-5 | 58834-75-6 | Eye Irrit. 2 Skin Sens. 1 Aquatic Chronic 3 | H319 H317 H412 | GHS07 Wng | H319 H317 H412
015-161-00-2 | divanadylpyrofosfaat | 407-130-0 | 65232-89-5 | Acute Tox. 4 * Eye Dam. 1 Skin Sens. 1 Aquatic Chronic 2 | H302 H318 H317 H411 | GHS05 GHS07 GHS09 Dgr | H302 H318 H317 H411
015-162-00-8 | vanadium(IV)oxidewaterstoffosfaat-hemihydraat, gedoopt met lithium, zink, molybdeen, ijzer en chloor | 407-350-7 | — | Acute Tox. 4 * STOT RE 2 * Eye Dam. 1 Aquatic Chronic 2 | H332 H373 ** H318 H411 | GHS08 GHS05 GHS07 GHS09 Dgr | H332 H373 ** H318 H411
015-163-00-3 | bis(2,6-dimethoxybenzoyl)-2,4,4-trimethylpentylfosfinoxide | 412-010-6 | 145052-34-2 | Skin Sens. 1 Aquatic Acute 1 Aquatic Chronic 1 | H317 H400 H410 | GHS07 GHS09 Wng | H317 H410
015-164-00-9 | calcium-P,P'-(1-hydroxyethyleen)bis(waterstoffosfonaat)-dihydraat | 400-480-5 | 36669-85-9 | Aquatic Chronic 3 | H412 | — | H412
015-165-00-4 | reactiemassa van: thiobis(4,1-fenyleen)-S,S,S',S'-tetrafenyldisulfoniumbishexafluorofosfaat; difenyl-(4-fenylthiofenyl)sulfoniumhexafluorofosfaat | 404-986-7 | — | Eye Dam. 1 Aquatic Acute 1 Aquatic Chronic 1 | H318 H400 H410 | GHS05 GHS09 Dgr | H318 H410
015-166-00-X | 3,9-bis(2,6-di-tert-butyl-4-methylfenoxy)-2,4,8,10-tetraoxa-3,9-difosfaspiro[5.5]undecaan | 410-290-4 | 80693-00-1 | Aquatic Chronic 4 | H413 | — | H413
015-167-00-5 | 3-(hydroxyfenylfosfinyl)propaanzuur | 411-200-6 | 14657-64-8 | Eye Dam. 1 | H318 | GHS05 Dgr | H318
015-168-00-0 | fosthiazaat (ISO); (RS)-S-sec-butyl-O-ethyl-2-oxo-1,3-thiazolidine-3-ylthiofosfonaat | — | 98886-44-3 | Acute Tox. 3 * Acute Tox. 3 * Acute Tox. 4 * Skin Sens. 1 Aquatic Acute 1 Aquatic Chronic 1 | H331 H301 H312 H317 H400 H410 | GHS06 GHS09 Dgr | H331 H301 H312 H317 H410 | EUH070
015-169-00-6 | tributyltetradecylfosfonium-tetrafluorboraat | 413-520-1 | — | Acute Tox. 4 * STOT RE 2 * Skin Corr. 1B Skin Sens. 1 Aquatic Acute 1 Aquatic Chronic 1 | H302 H373 ** H314 H317 H400 H410 | GHS08 GHS05 GHS07 GHS09 Dgr | H302 H373 ** H314 H317 H410
015-170-00-1 | reactiemassa van: di-(1-octaan-N,N,N-trimethylammonium)-octylfosfaat; 1-octaan-N,N,N-trimethylammonium-dioctylfosfaat; 1-octaan-N,N,N-trimethylammonium-octylphosphaat | 407-490-9 | — | Acute Tox. 4 * Acute Tox. 4 * Skin Corr. 1B | H312 H302 H314 | GHS05 GHS07 Dgr | H312 H302 H314
015-171-00-7 | O, O,O-tris(2(of 4)-C9-10-isoalkylfenyl)-thiofosfaat | 406-940-1 | — | Aquatic Chronic 2 | H411 | GHS09 | H411
015-172-00-2 | reactiemassa van: bis(isotridecylammonium)mono(di-(4-methylpent-2-yloxy)thiofosforothionylisopropyl)fosfaat; isotridecylammonium-bis(di-(4-methylpent-2-yloxy)thiofosforothionylisopropyl)fosfaat | 406-240-6 | — | Flam. Liq. 3 Skin Corr. 1B Aquatic Chronic 2 | H226 H314 H411 | GHS02 GHS05 GHS09 Dgr | H226 H314 H411
015-173-00-8 | methyl-[2-(1,1-dimethylethyl)-6-methoxypirimidine-4-yl]ethylthiofosfonaat | 414-080-3 | 117291-73-3 | Acute Tox. 4 * Aquatic Acute 1 Aquatic Chronic 1 | H302 H400 H410 | GHS07 GHS09 Wng | H302 H410
015-174-00-3 | 1-chloor-N,N-diëthyl-1,1-difenyl-1-(fenylmethyl)fosforamine | 411-370-1 | 82857-68-9 | Acute Tox. 3 * Eye Dam. 1 Aquatic Chronic 2 | H301 H318 H411 | GHS06 GHS05 GHS09 Dgr | H301 H318 H411
015-175-00-9 | tert-butyl-(trifenylfosforanylideen)acetaat | 412-880-7 | 35000-38-5 | Acute Tox. 3 * STOT RE 2 * Eye Irrit. 2 Skin Sens. 1 Aquatic Chronic 2 | H301 H373 ** H319 H317 H411 | GHS06 GHS08 GHS09 Dgr | H301 H373 ** H319 H317 H411
015-176-00-4 | P,P,P',P'-tetrakis-(o-methoxyfenyl)propaan-1,3-difosfine | 413-430-2 | 116163-96-3 | Aquatic Acute 1 Aquatic Chronic 1 | H400 H410 | GHS09 Wng | H410
015-177-00-X | ((4-fenylbutyl)hydroxyfosforyl)azijnzuur | 412-170-7 | 83623-61-4 | STOT RE 2 * Eye Dam. 1 Skin Sens. 1 | H373 ** H318 H317 | GHS08 GHS05 Dgr | H373 ** H318 H317
```

### eu-clp-regulation-1272-2008 p-25e41387f936a1dc5fac7f72 (cited by lk-bf284f5c-2b18-45f1-bf56-000000000010)

```text
015-178-00-5 | (R)-α-fenylethylammonium(–)-(1R, 2S)-(1,2-epoxypropyl)fosfonaat-monohydraat | 418-570-8 | 25383-07-7 | Repr. 2 Aquatic Chronic 2 | H361f *** H411 | GHS08 GHS09 Wng | H361f *** H411
015-179-00-0 | UVCB-condensatieproduct van: tetrakis-hydroxymethylfosfoniumchloride, ureum en gedestilleerde gehydrogeneerde C16-18-talk-alkylamine | 422-720-8 | 166242-53-1 | Carc. 2 Acute Tox. 4 * STOT RE 2 * Skin Corr. 1B Skin Sens. 1 Aquatic Acute 1 Aquatic Chronic 1 | H351 H302 H373 ** H314 H317 H400 H410 | GHS08 GHS05 GHS07 GHS09 Dgr | H351 H302 H373 ** H314 H317 H410
015-180-00-6 | [R-(R*,S*)]-[[2-methyl-1-(1-oxopropoxy)propoxy]-(4-fenylbutyl)fosfinyl]-azijnzuur, (–)-cinchonidinezout (1:1) | 415-820-8 | 137590-32-0 | Eye Dam. 1 Skin Sens. 1 Aquatic Chronic 3 | H318 H317 H412 | GHS05 GHS07 Dgr | H318 H317 H412
▼M23
015-181-00-1 | fosfine | 232-260-8 | 7803-51-2 | Flam. Gas 1 Press. Gas Acute Tox. 1 Skin Corr. 1B Aquatic Acute 1 | H220 H330 H314 H400 | GHS02 GHS04 GHS06 GHS05 GHS09 Dgr | H220 H330 H314 H400 | | inademing: ATE = 10 ppmV (gassen) | U
▼M16
015-182-00-7 | tetrapropaan-2-yl-(dichloormethaandiyl)bis(fosfonaat) | 430-630-5 | 10596-22-2 | Acute Tox. 4 * Eye Irrit. 2 Skin Sens. 1 | H302 H319 H317 | GHS07 Wng | H302 H319 H317
015-183-00-2 | (1-hydroxydodecylideen)difosfonzuur | 425-230-2 | 16610-63-2 | Skin Corr. 1B Aquatic Acute 1 Aquatic Chronic 1 | H314 H400 H410 | GHS05 GHS09 Dgr | H314 H410
015-184-00-8 | zouten van glyfosaat, tenzij elders in deze bijlage vermeld | — | — | Aquatic Chronic 2 | H411 | GHS09 | H411 | | | A
015-186-00-9 | chloorpyrifos-methyl (ISO); O, O-dimethyl-O-3,5,6-trichloor-2-pyridylthiofosfaat | 227-011-5 | 5598-13-0 | Skin Sens. 1 Aquatic Acute 1 Aquatic Chronic 1 | H317 H400 H410 | GHS07 GHS09 Wng | H317 H410 | | M = 10000
015-187-00-4 | reactiemassa van: tetranatrium(((2-hydroxyethyl)imino)bis(methyleen))bisfosfonaat, N-oxide; trinatrium ((tetrahydro-2-hydroxy-4H-1,4,2-oxazafosforine-4-yl)-methyl)fosfonaat, N-oxide, P-oxide | 417-540-1 | — | Eye Dam. 1 Aquatic Chronic 2 | H318 H411 | GHS05 GHS09 Dgr | H318 H411
▼M8 —————
▼M22
015-189-00-5 | fenylbis(2,4,6-trimethylbenzoyl)-fosfineoxide | 423-340-5 | 162881-26-7 | Skin Sens. 1A Aquatic Chronic 4 | H317 H413 | GHS07 Wng | H317 H413
▼M16
015-190-00-0 | bis(2,4-dicumylfenyl)neopentyldifosfiet; 3,9-bis[2,4-bis(1-fenyl-1-methylethyl)fenoxy]-2,4,8,10-tetraoxa-3,9-difosfaspiro[5.5]undecaan | 421-920-2 | 154862-43-8 | Aquatic Chronic 4 | H413 | — | H413
015-191-00-6 | dodecyldifenylfosfaat | 431-760-5 | 27460-02-2 | Skin Irrit. 2 Aquatic Chronic 3 | H315 H412 | GHS07 Wng | H315 H412
▼M29 —————
▼M16
015-193-00-7 | trifenyl(fenylmethyl)fosfonium-1,1,2,2,3,3,4,4,4-nonafluor-N-methyl-1-butaansulfonamide (1:1) | 442-960-7 | 332350-93-3 | Acute Tox. 3 * Eye Dam. 1 Aquatic Acute 1 Aquatic Chronic 1 | H301 H318 H400 H410 | GHS05 GHS06 GHS09 Dgr | H301 H318 H410
```

### eu-clp-regulation-1272-2008 p-bcaca9efc3f6eaa7ce96791f (context by lk-bf284f5c-2b18-45f1-bf56-000000000010)

```text
015-194-00-2 | tetrabutylfosfoniumnonafluor-1-butaansulfonaat | 444-440-5 | 220689-12-3 | Acute Tox. 4 * Aquatic Chronic 3 | H302 H412 | GHS07 Wng | H302 H412
015-195-00-8 | reactiemassa van: kalium-o-tolueenfosfonaat; kalium-m-tolueenfosfonaat; kalium-p-tolueenfosfonaat | 433-860-4 | — | Eye Irrit. 2 Skin Sens. 1 Aquatic Chronic 3 | H319 H317 H412 | GHS07 Wng | H319 H317 H412
015-196-00-3 | reactiemassa van: dimethyl(2-(hydroxymethylcarbamoyl)ethyl)fosfonaat; diëthyl(2-(hydroxymethylcarbamoyl)ethyl)fosfonaat; methylethyl(2-(hydroxymethylcarbamoyl)ethyl)fosfonaat | 435-960-3 | — | Carc. 1B Muta. 1B Skin Sens. 1 | H350 H340 H317 | GHS08 GHS07 Dgr | H350 H340 H317
015-197-00-9 | bis(2,4,4-trimethylpentyl)dithiofosfonzuur | 420-160-9 | 107667-02-7 | Flam. Liq. 3 Acute Tox. 3 * Acute Tox. 4 * Skin Corr. 1B Aquatic Chronic 2 | H226 H331 H302 H314 H411 | GHS02 GHS06 GHS05 GHS09 Dgr | H226 H331 H302 H314 H411
015-198-00-4 | (4-fenylbutyl)fosfinezuur | 420-450-5 | 86552-32-1 | Carc. 2 Eye Dam. 1 | H351 H318 | GHS05 GHS08 Dgr | H351 H318
015-199-00-X | tris[2-chloor-1-(chloormethyl)ethyl]fosfaat | 237-159-2 | 13674-87-8 | Carc. 2 | H351 | GSH08 Wng | H351
015-200-00-3 | indiumfosfide | 244-959-5 | 22398-80-7 | Carc. 1B Repr. 2 STOT RE 1 | H350 H361f H372 (longen) | GHS08 Dgr | H350 H361f H372 (longen) | | STOT RE 1; H372: C ≥0,1 % Carc 1B; H350: C ≥0,01 % STOT RE 2; H373: 0,01 % ≤ C < 0,1 %
015-201-00-9 | trixylylfosfaat | 246-677-8 | 25155-23-1 | Repr. 1B | H360F | GHS08 Dgr | H360F
015-202-00-4 | tris(nonylfenyl)fosfiet | 247-759-6 | 26523-78-4 | Skin Sens. 1 Aquatic Acute 1 Aquatic Chronic 1 | H317 H400 H410 | GHS07 GHS09 Wng | H317 H410
▼M35
015-203-00-X | difenyl(2,4,6-trimethylbenzoyl)fosfineoxide | 278-355-8 | 75980-60-8 | Repr. 1B Skin Sens. 1B | H360Fd H317 | GHS08 GHS07 Dgr | H360Fd H317
▼M35
015-204-00-5 | benzyl(diëthylamino)difenylfosfonium 4-[1,1,1,3,3,3-hexafluor-2-(4-hydroxyfenyl)propaan-2-yl]fenolaat | 479-100-5 | 577705-90-9 | Repr. 1B | H360F | GHS08 Dgr | H360F
015-205-00-0 | benzyltrifenylfosfonium, zout met 4,4'-[2,2,2-trifluor-1-(trifluormethyl)ethylideen]bis[fenol] (1:1) | 278-305-5 | 75768-65-9 | Repr. 1B | H360F | GHS08 Dgr | H360F
015-206-00-6 | reactiemassa van 4,4'-[2,2,2-trifluor-1-(trifluormethyl)ethylideen]difenol en benzyl(diëthylamino)difenylfosfonium 4-[1,1,1,3,3,3-hexafluor-2-(4-hydroxyfenyl)propaan-2-yl]fenolaat (1:1) | — | — | Repr. 1B | H360F | GHS08 Dgr | H360F
015-207-00-1 | reactiemassa van 4,4'-[2,2,2-trifluor-1-(trifluormethyl)ethylideen]difenol en benzyltrifenylfosfonium, zout met 4,4'-[2,2,2-trifluor-1-(trifluormethyl)ethylideen]difenol (1:1) | — | — | Repr. 1B | H360F | GHS08 Dgr | H360F
015-208-00-7 | dimethylpropylfosfonaat | 242-555-3 | 18755-43-6 | Muta. 1B Repr. 1B | H340 H360Df | GHS08 Dgr | H340 H360Df
▼M35
016-001-00-4 | waterstofsulfide | 231-977-3 | 7783-06-4 | Flam. Gas 1A Press. Gas Acute Tox. 2 Aquatic Acute 1 | H220 H330 H400 | GHS02 GHS06 GHS09 Dgr | H220 H330 H400 | | inademing: ATE = 440 ppmV (gassen) | U
▼M16
```

### eu-clp-regulation-1272-2008 p-3cfbae85cb124af0f53ee6e4 (context by lk-bf284f5c-2b18-45f1-bf56-000000000011; excerpt; retrieve the complete passage with source.passages)

```text
649-432-00-7 | oplosmiddelnafta (aardolie), met waterstof ontzwavelde zware aromatische; kerosine — niet gespecifieerd; [een complexe verzameling koolwaterstoffen, verkregen door de katalytische waterstofontzwaveling van een aardoliefractie. Bestaat voornamelijk uit koolwaterstoffen, overwegend C10 tot en met C13, met een kooktraject van ongeveer 180 oC tot 240 oC (356 oF tot 464 oF).] | 309-882-4 | 101316-81-8 | Asp. Tox. 1 | H304 | GHS08 Dgr | H304
649-433-00-2 | oplosmiddelnafta (aardolie), met waterstof ontzwavelde tussenfractie; kerosine — niet gespecifieerd; [een complexe verzameling koolwaterstoffen, verkregen door de katalytische waterstofontzwaveling van een aardoliefractie. Bestaat voornamelijk uit koolwaterstoffen, overwegend C10 tot en met C13, met een kooktraject van ongeveer 175 oC tot 220 oC (347 oF tot 428 oF).] | 309-884-5 | 101316-82-9 | Asp. Tox. 1 | H304 | GHS08 Dgr | H304
649-434-00-8 | kerosine (aardolie), met waterstof behandeld; kerosine — niet gespecifieerd; [een complexe verzameling koolwaterstoffen, verkregen door destillatie van aardolie gevolgd door waterstofbehandeling. Bestaat voornamelijk uit alkanen, cycloalkanen en alkylbenzenen, overwegend C12 tot en met C16, met een kooktraject van ongeveer 230 oC tot 270 oC (446 oF tot 518 oF). | 309-944-0 | 101631-19-0 | Asp. Tox. 1 | H304 | GHS08 Dgr | H304
649-435-00-3 | destillaten (aardolie), licht katalytisch gekraakte; gekraakte gasolie; [een complexe verzameling koolwaterstoffen, verkregen door destillatie van producten van een katalytisch kraakproces. Bestaat uit koolwaterstoffen, overwegend C9 tot en met C25, met een kooktraject van ongeveer 150 oC tot 400 oC (302 oF tot 752 oF).] Bevat een relatief grote hoeveelheid bicyclische aromatische koolwaterstoffen.] | 265-060-4 | 64741-59-9 | Carc. 1B | H350 | GHS08 Dgr | H350
649-436-00-9 | destillaten (aardolie), middenfractie katalytisch gekraakt; gekraakte gasolie; [een complexe verzameling koolwaterstoffen, verkregen door destillatie van producten van een katalytisch kraakproces. Bestaat uit koolwaterstoffen, overwegend C11 tot en met C30, met een kooktraject van ongeveer 205 oC tot 450 oC (401 oF tot 842 oF).] Bevat een relatief grote hoeveelheid tricyclische aromatische koolwaterstoffen.] | 265-062-5 | 64741-60-2 | Carc. 1B | H350 | GHS08 Dgr | H350
649-437-00-4 | destillaten (aardolie), lichte waterstofgekraakte; gekraakte gasolie; [een complexe verzameling koolwaterstoffen, verkregen door destillatie van de producten van een waterstofkraakproces. Bestaat voornamelijk uit verzadigde koolwaterstoffen, overwegend C10 tot en met C18, met een kooktraject van ongeveer 160 oC tot 320 oC (320 oF tot 608 oF).] | 265-078-2 | 64741-77-1 | Carc. 2 | H351 | GHS08 Wng | H351
649-438-00-X | destillaten (aardolie), licht thermisch gekraakt; gekraakte gasolie; [een complexe verzameling koolwaterstoffen, verkregen door destillatie van de producten van een thermisch kraakproces. Bestaat voornamelijk uit onverzadigde koolwaterstoffen, overwegend C10 tot en met C22, met een kooktraject van ongeveer 160 oC tot 370 oC (320 oF tot 698 oF). | 265-084-5 | 64741-82-8 | Carc. 1B | H350 | GHS08 Dgr | H350
649-439-00-5 | destillaten (aardolie), met waterstof ontzwavelde katalytisch gekraakte lichte fracties; gekraakte gasolie; [een complexe verzameling koolwaterstoffen die wordt verkregen door de behandeling van de katalytisch gekraakte lichte destillaatfracties met waterstof om organisch zwavel om te zetten in waterstofsulfide dat verwijderd wordt. Bestaat uit koolwaterstoffen, overwegend C9 tot en met C25, met een kooktraject van ongeveer 150 oC tot 400 oC (302 oF tot 752 oF).] Bevat een relatief grote hoeveelheid bicyclische aromatische koolwaterstoffen.] | 269-781-5 | 68333-25-5 | Carc. 1B | H350 | GHS08 Dgr | H350
649-440-00-0 | destillaten (aardolie), lichte stoomgekraakte nafta; gekraakte gasolie; [een complexe verzameling koolwaterstoffen, verkregen uit de meervoudige destillatie van producten uit een stoomkraakproces. Bestaat uit koolwaterstoffen, overwegend C10 tot en met C18.] | 270-662-5 | 68475-80-9 | Carc. 1B | H350 | GHS08 Dgr | H350
649-441-00-6 | destillaten (aardolie), gekraakte stoomgekraakte aardoliedestillaten; gekraakte gasolie; [een complexe verzameling koolwaterstoffen, verkregen door het destilleren van gekraakt stoomgekraakt destillaat en/of fractioneringsproducten daarvan. Bestaat uit koolwaterstoffen, overwegend C10 tot polymeren met klein molecuulgewicht.] | 270-727-8 | 68477-38-3 | Carc. 1B | H350 | GHS08 Dgr | H350
649-442-00-1 | gasoliën (aardolie), stoomgekraakt; gekraakte gasolie; [een complexe verzameling koolwaterstoffen, verkregen uit de destillatie van producten van een stroomkraakproces. Bestaat uit koolwaterstoffen, overwegend groter dan C9, met een kooktraject van ongeveer 205 oC tot 400 oC (400 oF tot 752 oF).] | 271-260-2 | 68527-18-4 | Carc. 1B | H350 | GHS08 Dgr | H350
649-443-00-7 | destillaten (aardolie), met waterstof ontzwavelde thermisch gekraakte middenfractie; gekraakte gasolie; [een complexe verzameling koolwaterstoffen, verkregen door fractionering van met waterstof ontzwavelde thermische krakerdestillaatgrondstoffen. Bestaat voornamelijk uit koolwaterstoffen, overwegend C11 tot C25, met een kooktraject van ongeveer 205 oC tot 400 oC (401 oF tot 752 oF).] | 285-505-6 | 85116-53-6 | Carc. 1B | H350 | GHS08 Dgr | H350
649-444-00-2 | gasoliën (aardolie), thermisch gekraakt, met water ontzwaveld; gekraakte gasolie | 295-411-7 | 92045-29-9 | Carc. 1B | H350 | GHS08 Dgr | H350
649-445-00-8 | residuen (aardolie), gehydrogeneerde met stoom gekraakte nafta-; gekraakte gasolie; [een complexe verzameling koolwaterstoffen die wordt verkregen als een residufractie uit de destillatie van met waterstof behandelde met stoom gekraakte nafta. Bestaat voornamelijk uit koolwaterstoffen met een kooktraject van ongeveer 200 oC tot 350 oC (392 oC tot 662 oC). | 295-514-7 | 92062-00-5 | Carc. 1B | H350 | GHS08 Dgr | H350
649-446-00-3 | residuen (aardolie),
[... 2879 more characters]
```

### eu-clp-regulation-1272-2008 p-5c6ec5c92d1ef05d9bc90557 (cited by lk-bf284f5c-2b18-45f1-bf56-000000000011; excerpt; retrieve the complete passage with source.passages)

```text
649-452-00-6 | destillaten (aardolie), zware stoomgekraakte; gekraakte gasolie; [een complexe verzameling koolwaterstoffen die wordt verkregen door destillatie van stoomgekraakte zware residuen. Bestaat voornamelijk uit in hoge mate gealkyleerde zware aromatische koolwaterstoffen met een kooktraject van ongeveer 250 oC tot 400 oC (482 oF tot 752 oF).] | 309-939-3 | 101631-14-5 | Carc. 1B | H350 | GHS08 Dgr | H350
649-453-00-1 | destillaten (aardolie), zware waterstofgekraakte; basisolie — niet gespecifieerd; [een complexe verzameling koolwaterstoffen, verkregen door destillatie van de producten van een waterstofkraakproces. Bestaat voornamelijk uit verzadigde koolwaterstoffen, C15 tot en met C39, met een kooktraject van ongeveer 260 oC tot 600 oC (500 oF tot 1 112 oF).] | 265-077-7 | 64741-76-0 | Carc. 1B | H350 | GHS08 Dgr | H350 | | | L
649-454-00-7 | destillaten (aardolie), oplosmiddelgeraffineerde zware paraffinische; basisolie — niet gespecifieerd; [een complexe verzameling koolwaterstoffen, verkregen als raffinaat van een oplosmiddelextractieproces. Bestaat voornamelijk uit verzadigde koolwaterstoffen, overwegend C20 tot en met C50, en vormt een voltooide olie met een viscositeit die ten minste 100 SUS bij 100 oF (19 cSt bij 40 oC) bedraagt. | 265-090-8 | 64741-88-4 | Carc. 1B | H350 | GHS08 Dgr | H350 | | | L
649-455-00-2 | destillaten (aardolie), oplosmiddelgeraffineerde lichte paraffinische; basisolie — niet gespecifieerd; [een complexe verzameling koolwaterstoffen, verkregen als raffinaat van een oplosmiddelextractieproces. Bestaat voornamelijk uit verzadigde koolwaterstoffen, overwegend C15 tot en met C30, en vormt een voltooide olie met een viscositeit die kleiner is dan 100 SUS bij 100 oF (19 cSt bij 40 oC). | 265-091-3 | 64741-89-5 | Carc. 1B | H350 | GHS08 Dgr | H350 | | | L
649-456-00-8 | residuoliën (aardolie), met oplosmiddel gedeasfalteerd; basisolie — niet gespecifieerd; [een complexe verzameling koolwaterstoffen, verkregen als de in oplosmiddel oplosbase fractie bij het met C3-C4-oplosmiddel deasfalteren van een residu. Bestaat uit koolwaterstoffen, overwegend groter dan C25, kokend boven ongeveer 400 oC (752 oF).] | 265-096-0 | 64741-95-3 | Carc. 1B | H350 | GHS08 Dgr | H350 | | | L
649-457-00-3 | destillaten (aardolie), met oplosmiddel geraffineerde zware naftenische; basisolie — niet g
[... 8194 characters after]
```

### eu-clp-regulation-1272-2008 p-1820b60e4ca2ebac5cc5175e (context by lk-bf284f5c-2b18-45f1-bf56-000000000011; excerpt; retrieve the complete passage with source.passages)

```text
649-472-00-5 | destillaten (aardolie), met oplosmiddel van was ontdane zware naftenische; basisolie — niet gespecifieerd; [een complexe verzameling koolwaterstoffen die wordt verkregen door verwijdering van normale paraffinen uit een aardoliefractie door oplosmiddelkristallisatie. Bestaat uit koolwaterstoffen, overwegend C20 tot en met C50, en vormt een voltooide olie van niet minder dan 100 SUS bij 100 oF (19 cSt bij 40 oC). Bevat relatief weinig normale paraffinen.] | 265-167-6 | 64742-63-8 | Carc. 1B | H350 | GHS08 Dgr | H350 | | | L
649-473-00-0 | destillaten (aardolie), met oplosmiddel van was ontdane lichte naftenische; basisolie — niet gespecifieerd; [een complexe verzameling koolwaterstoffen die wordt verkregen door verwijdering van normale paraffinen uit een aardoliefractie door oplosmiddelkristallisatie. Bestaat uit koolwaterstoffen, overwegend C15 tot en met C30, en vormt een voltooide olie met een viscositeit die kleiner is dan 100 SUS bij 100 oF (19 cSt bij 40 oC). Bevat relatief weinig normale paraffinen.] | 265-168-1 | 64742-64-9 | Carc. 1B | H350 | GHS08 Dgr | H350 | | | L
649-474-00-6 | destillaten (aardolie), met oplosmiddel van was ontdane paraffinische; basisolie — niet gespecifieerd; [een complexe verzameling koolwaterstoffen die wordt verkregen door verwijdering van normale paraffinen uit een aardoliefractie door oplosmiddelkristallisatie. Bestaat voornamelijk uit koolwaterstoffen, overwegend C20 tot en met C50, en vormt een voltooide olie met een viscositeit die niet minder is dan 100 SUS bij 100 oF (19 cSt bij 40 oC). | 265-169-7 | 64742-65-0 | Carc. 1B | H350 | GHS08 Dgr | H350 | | | L
649-475-00-1 | naftenische oliën (aardolie), katalytisch van was ontdane zware; basisolie — niet gespecifieerd; [een complexe verzameling koolwaterstoffen die wordt verkregen uit een katalytisch wasverwijderingsproces. Bestaat voornamelijk uit koolwaterstoffen, overwegend C20 tot en met C50, en vormt een voltooide olie met een viscositeit die ten minste 100 SUS bij 100 oF (19 cSt bij 40 oC) bedraagt. Bevat relatief weinig normale paraffinen.] | 265-172-3 | 64742-68-3 | Carc. 1B | H350 | GHS08 Dgr | H350 | | | L
649-476-00-7 | naftenische oliën (aardolie), katalytisch van was ontdane lichte; basisolie — niet gespecifieerd; [een complexe verzameling koolwaterstoffen die wordt verkregen uit een katalytisch wasverwijderingsproces. Bestaat uit koolwaterstoffen, overwegend C15 tot en met C30, en vormt een voltooide olie met een viscositeit die kleiner is dan 100 SUS bij 100 oF (19 cSt bij 40 oC). Bevat relatief weinig normale paraffinen.] | 265-173-9 | 64742-69-4 | Carc. 1B | H350 | GHS08 Dgr | H350 | | | L
649-477-00-2 | paraffinehoudende oliën (aardolie), katalytisch van was ontdane zware; basisolie — niet gespecifieerd; [een complexe verzameling koolwaterstoffen die wordt verkregen uit een katalytisch wasverwijderingsproces. Bestaat voornamelijk uit koolwaterstoffen, overwegend C20 tot en met C50, en vormt een voltooide olie met een viscositeit die ten minste 100 SUS bij 100 oF (19 cSt bij 40 oC) bedraagt.] | 265-174-4 | 64742-70-7 | Carc. 1B | H350 | GHS08 Dgr | H350 | | | L
649-478-00-8 | paraffineoliën (aardolie), katalytisch van was ontdane lichte; basisolie — niet gespecifieerd; [een complexe verzameling koolwaterstoffen die wordt verkregen uit een katalytisch wasverwijderingsproces. Bestaat voornamelijk uit koolwaterstoffen, overwegend C15 tot en met C30, en vormt een voltooide olie met een viscositeit die kleiner is dan 100 SUS bij 100 oF (19 cSt bij 40 oC). | 265-176-5 | 64742-71-8 | Carc. 1B | H350 | GHS08 Dgr | H350 | | | L
649-479-00-3 | naftenische oliën (aardolie), complexe van was ontdane zware; basisolie — niet gespecifieerd; [een complexe verzameling koolwaterstoffen die wordt verkregen door verwijdering van niet-vertakte paraffinekoolwaterstoffen als vaste stof door behandeling met een agens zoals ureum. Bestaat uit koolwaterstoffen, overwegend C20 tot en met C50, en vormt een voltooide olie met een viscositeit die ten minste 100 SUS bij 100 oF (19 cSt bij 40 oC) bedraagt. Bevat relatief weinig normale paraffinen.] | 265-179-1 | 64742-75-2 | Carc. 1B | H350 | GHS08 Dgr | H350 | | | L
649-480-00-9 | naftenische oliën (aardolie), complexe van was ontdane lichte; basisolie — niet gespecifieerd; [een complexe verzameling koolwaterstoffen die wordt verkregen uit een katalytisch wasverwijderingsproces. Bestaat uit koolwaterstoffen, overwegend C15 tot en met C30, en vormt een voltooide olie met een viscositeit die kleiner is dan 100 SUS bij 100 oF (19 cSt bij 40 oC). Bevat relatief weinig normale paraffinen.] | 265-180-7 | 64742-76-3 | Carc. 1B | H350 | GHS08 Dgr | H350 | | | L
649-481-00-4 | smeeroliën (aardolie), C20-50-, met waterstof behandelde uit neutrale olie verkregen, hoge viscositeit; basisolie — niet gespecifieerd; [een complexe verzameling koolwaterstoffen, verkregen door de behandeling van lichte vacuümgasolie, zware vacuümgasolie en met oplosmiddel gedeasfalteerde residuolie met waterstof in de aanwezigheid van een katalysator in een proces met twee fasen met wasverwijdering tussen de fasen in. Bestaat voornamelijk uit koolwaterstoffen, overwegend C20 tot en met C50, en vormt een voltooide olie met een viscositeit van ongeveer 112 cSt bij 40 oC. Bevat een relatief grote hoeveelheid verzadigde koolwaterstoffen.] | 276-736-3 | 72623-85-9 | Carc. 1B | H350 | GHS08 Dgr | H350 | | | L
649-482-00-X | smeeroliën (aardolie), C15-30-, met waterstof behandelde uit neutrale olie verkregen; basisolie — niet gespecifieerd; [een complexe verzameling koolwaterstoffen, verkregen door de behandeling van lichte vacuümgasolie en zware vacuümgasolie met waterstof in de aanwezigheid van een katalysator in een proces met twee fasen met wasverwijdering tussen de fasen in. Bestaat voornamelijk uit koolwaterstoffen, overwegend C15 tot en met C30, en vormt een voltooide olie met een viscositeit van ongeveer 15 cSt bij 40 oC. Bevat een relatief grote hoeveelheid verzadigde koolwaterstoff
[... 4354 more characters]
```

### eu-clp-regulation-1272-2008 p-ebc2117df62022950611f073 (context by lk-c34ea3a0-cff3-4f4f-86e7-9c57172aa75b; excerpt; retrieve the complete passage with source.passages)

```text
648-087-00-X | destillaten (koolteer), moederloog uit naftaleenoliekristallisatie; naftaleenolie, herdestillaat; [een complexe verzameling organische verbindingen die wordt verkregen als een filtraat uit de kristallisatie van de naftaleenfractie uit koolteer, met een kooktraject van ongeveer 200 oC tot 230 oC (392 oF tot 446 oF). Bevat voornamelijk naftaleen, thionafteen en alkylnaftalenen.] | 295-310-8 | 91995-49-2 | Carc. 1B Muta. 1B | H350 H340 | GHS08 Dgr | H350 H340 | | | JM
648-088-00-5 | extractieresiduen (kool), naftaleenolie, alkalisch; naftaleenolie, extractieresidu; [een complexe verzameling koolwaterstoffen die wordt verkregen bij het alkalisch wassen van naftaleenolie om fenolverbindingen (teerzuren) te verwijderen. Bestaat uit naftaleen en alkylnaftalenen.] | 310-166-9 | 121620-47-1 | Carc. 1B Muta. 1B | H350 H340 | GHS08 Dgr | H350 H340 | | | JM
648-089-00-0 | extractieresiduen (kool), naftaleenolie, alkalisch, naftaleenarm; naftaleenolie, extractieresidu; [een complexe verzameling koolwaterstoffen die resteert na de verwijdering van naftaleen, door middel van een kristallisatieproces, uit met alkali gewassen naftaleenolie. Bestaat voornamelijk uit naftaleen en alkylnaftalenen.] | 310-167-4 | 121620-48-2 | Carc. 1B Muta. 1B | H350 H340 | GHS08 Dgr | H350 H340 | | | JM
648-090-00-6 | destillaten (koolteer), naftaleenoliën, naftaleenvrij, alkalische extracten; naftaleenolie, extractieresidu; [de olie die resteert na de verwijdering van fenolverbindingen (teerzuren) uit afgegoten naftaleenolie door met alkali te wassen. Bestaat voornamelijk uit naftaleen en alkylnaftalenen.] | 292-612-1 | 90640-90-7 | Carc. 1B Muta. 1B | H350 H340 | GHS08 Dgr | H350 H340 | | | JM
648-091-00-1 | extractieresiduen (kool), naftaleenolie, alkalisch, destillatietopproducten; naftaleenolie, extractieresidu; [het destillaat van hogetemperatuurkoolteer, met een destillatietraject van ongeveer 130 oC tot 250 oC (356 oF tot 428 oF). Bestaat voornamelijk uit naftaleen, alkylbenzenen, indeen en indaan.] | 292-627-3 | 90641-04-6 | Carc. 1B Muta. 1B | H350 H340 | GHS08 Dgr | H350 H340 | | | JM
648-092-00-7 | destillaten (koolteer), naftaleenoliën, methylnaftaleenfractie; methylnaftaleenolie; [een destillaat dat afkomstig is uit de fractionele destillatie van hogetemperatuurkoolteer. Bestaat voornamelijk uit gesubstitueerde bicyclische aromatische koolwaterstoffen en aromatische stikstofbasen en heeft een kooktraject van ongeveer 225 oC tot 255 oC (437 oF tot 491 oF).] | 309-985-4 | 101896-27-9 | Carc. 1B Muta. 1B | H350 H340 | GHS08 Dgr | H350 H340 | | | JM
648-093-00-2 | destillaten (koolteer), naftaleenoliën, indool-methylnaftaleenfractie; methylnaftaleenolie; [een destillaat dat afkomstig is uit de fractionele destillatie van hogetemperatuurkoolteer. Bestaat voornamelijk uit indool en methylnaftaleen en heeft een kooktraject van ongeveer 235 oC tot 255 oC (455 oF tot 491 oF).] | 309-972-3 | 101794-91-6 | Carc. 1B Muta. 1B | H350 H340 | GHS08 Dgr | H350 H340 | | | JM
648-094-00-8 | destillaten (koolteer), naftaleenoliën, zuurextracten; methylnaftaleenolie, extractieresidu; [een complexe verzameling koolwaterstoffen die wordt verkregen door het van basen ontdoen van de methylnaftaleenfractie die wordt verkregen uit de destillatie van koolteer en die een kooktraject heeft van ongeveer 230 oC tot 255 oC (446 oF tot 491 oF). Bevat voornamelijk 1(2)-methylnaftaleen, naftaleen, dimethylnaftaleen en bifenyl.] | 295-309-2 | 91995-48-1 | Carc. 1B Muta. 1B | H350 H340 | GHS08 Dgr | H350 H340 | | | JM
648-095-00-3 | extractieresiduen (kool), naftaleenolie, alkalisch, destillatieresiduen; methylnaftaleenolie, extractieresidu; [het residu dat afkomstig is uit de destillatie van met alkali gewassen naftaleenolie, met een destillatietraject van ongeveer 220 oC tot 300 oC (428 oF tot 572 oF). Bestaat voornamelijk uit naftaleen, alkylnaftalenen en aromatische stikstofbasen.] | 292-628-9 | 90641-05-7 | Carc. 1B Muta. 1B | H350 H340 | GHS08 Dgr | H350 H340 | | | JM
648-096-00-9 | extractieoliën (kool), zuur, vrij van teerbasen; methylnaftaleenolie, extractieresidu; [de extractieolie met een kooktraject van ongeveer 220 oC tot 265 oC (428 oF tot 509 oF) uit alkalisch koolteerextractieresidu, verkregen door na destillatie te wassen met zuur, zoals verdund zwavelzuur, om teerbasen te verwijderen. Bestaat voornamelijk uit alkylnaftalenen.] | 284-901-6 | 84989-12-8 | Carc. 1B Muta. 1B | H350 H340 | GHS08 Dgr | H350 H340 | | | JM
648-097-00-4 | destillaten (koolteer), benzolfractie, destillatieresiduen; wasolie; [een complexe verzameling koolwaterstoffen die wordt verkregen door de destillatie van ruwe benzol (hogetemperatuurkoolteer). Kan een vloeistof zijn, met een destillatietraject van ongeveer 150 oC tot 300 oC (302 oF tot 572o F), of een vaste of halfvaste stof met een smeltpunt tot 70 oC (158 oF). Bestaat voornamelijk uit naftaleen en alkylnaftalenen.] | 310-165-3 | 121620-46-0 | Carc. 1B Muta. 1B | H350 H340 | GHS08 Dgr | H350 H340 | | | JM
648-098-00-X | creosootolie, acenafteenfractie; wasolie; [een complexe verzameling koolwaterstoffen, verkregen door de destillatie van koolteer, met een kooktraject van ongeveer 240 oC tot 280 oC (464 oF tot 536 oF). Bestaat voornamelijk uit acenafteen, naftaleen en alkylnaftaleen.] | 292-605-3 | 90640-84-9 | Carc. 1B | H350 | GHS08 Dgr | H350 | | | M
648-099-00-5 | creosootolie; [een complexe verzameling koolwaterstoffen verkregen door de destillatie van koolteer. Bestaat voornamelijk uit aromatische koolwaterstoffen en kan aanzienlijke hoeveelheden teerzuren en teerbasen bevatten. Het destillatietraject ligt ongeveer tussen 200 oC en 325 oC (392 oF tot 617 oF).] | 263-047-8 | 61789-28-4 | Carc. 1B | H350 | GHS08 Dgr | H350 | | | M
648-100-00-9 | creosootolie, hoogkokend destillaat; wasolie; [de hoogkokende destillatiefractie die wordt verkregen door bitumineuze kool bij hoge temperatuur te fenoliseren, en die verder wordt gezuiverd om een overmaat kristallijne zouten te verwijderen.
[... 2545 more characters]
```

### eu-clp-regulation-1272-2008 p-25adef588aa34076e1015a1c (cited by lk-c34ea3a0-cff3-4f4f-86e7-9c57172aa75b; excerpt; retrieve the complete passage with source.passages)

```text
648-107-00-7 | antraceenolie, antraceenpasta, carbazoolfractie; antraceenolie, fractie; [een complexe verzameling koolwaterstoffen uit de destillatie van antraceen die wordt verkregen door kristallisatie van antraceenolie uit uit bitumineuze kool afkomstige hogetemperatuurteer, met een kooktraject van ongeveer 350 oC tot 360 oC (662 oF tot 680 oF). Bevat hoofdzakelijk antraceen, carbazool en fenantreen.] | 295-276-4 | 91995-16-3 | Carc. 1B Muta. 1B | H350 H340 | GHS08 Dgr | H350 H340 | | | JM
648-108-00-2 | antraceenolie, antraceenpasta, lichte destillatiefracties; antraceenolie, fractie; [een complexe verzameling koolwaterstoffen uit de destillatie van antraceen die wordt verkregen door kristallisatie van antraceenolie uit bitumineuze hogetemperatuurteer, met een kooktraject van ongeveer 290 oC tot 340 oC (554 oF tot 644 oF). Bevat hoofdzakelijk tricyclische aromaten en dihydroderivaten daarvan.] | 295-278-5 | 91995-17-4 | Carc. 1B Muta. 1B | H350 H340 | GHS08 Dgr | H350 H340 | | | JM
648-109-00-8 | teeroliën, kool, lage temperatuur; teerolie, hoogkokend; [een destillaat uit lagetemperatuurkoolteer. Bestaat voornamelijk uit koolwaterstoffen, fenolverbindingen en aromatische stikstofbasen, met een kooktraject van ongeveer 160 oC tot 340 oC (320 oF tot 644 oF).] | 309-889-2 | 101316-87-4 | Carc. 1B Muta. 1B | H350 H340 | GHS08 Dgr | H350 H340 | | | JM
648-110-00-3 | extractieresiduen (kool), lagetemperatuurkoolteer-alkalische; [het residu van lagetemperatuurkoolteeroliën na wassen met alkali, bijvoorbeeld met verdund natriumhydroxide, om ruwe koolteerzuren te verwijderen. Bestaat voornamelijk uit koolwaterstoffen en aromatische stikstofbasen.] | 310-191-5 | 122384-78-5 | Carc. 1B Muta. 1B | H350 H340 | GHS08 Dgr | H350 H340 | | | JM
648-111-00-9 | fenolen, ammoniakprocesvochtextract; alkalisch extract; [de verzameling fenolen die met isobutylacetaat worden geëxtraheerd uit het ammoniakprocesvocht dat wordt gecondenseerd uit het gas dat ontstaat bij de destructieve
[... 5458 characters after]
```

### eu-clp-regulation-1272-2008 p-05e4019d6107d24c43f4cea8 (context by lk-c34ea3a0-cff3-4f4f-86e7-9c57172aa75b; excerpt; retrieve the complete passage with source.passages)

```text
648-127-00-6 | fenolen, C9-11-; gedestilleerde fenolen | 293-435-2 | 91079-47-9 | Carc. 1B Muta. 1B | H350 H340 | GHS08 Dgr | H350 H340 | | | JM
648-128-00-1 | teerzuren, kresylhoudend; gedestilleerde fenolen; [een complexe verzameling organische verbindingen die wordt verkregen uit bruinkool, met een kooktraject van ongeveer 200 oC tot 230 oC (392 oF tot 446 oF). Bestaat voornamelijk uit fenolen en pyridinebasen.] | 295-540-9 | 92062-26-5 | Carc. 1B Muta. 1B | H350 H340 | GHS08 Dgr | H350 H340 | | | JM
648-129-00-7 | teerzuren, bruinkool, C2-alkylfenolfractie; gedestilleerde fenolen; [het destillaat van de verzuring van alkalisch gewassen bruinkoolteerdestillaat, met een kooktraject van ongeveer 200 oC tot 230 oC (392 oF tot 446 oF). Bestaat voornamelijk uit m- en p-ethylfenol, alsmede kresolen en xylenolen.] | 302-662-9 | 94114-29-1 | Carc. 1B Muta. 1B | H350 H340 | GHS08 Dgr | H350 H340 | | | JM
648-130-00-2 | extractieoliën (kool), naftaleenoliën; zuurextract; [het waterige extract dat wordt verkregen door wassen met zuur van alkalisch gewassen naftaleenolie. Bestaat voornamelijk uit zure zouten van uiteenlopende aromatische stikstofbasen, met inbegrip van pyridine, chinoline en alkylderivaten daarvan.] | 292-623-1 | 90641-00-2 | Carc. 1B Muta. 1B | H350 H340 | GHS08 Dgr | H350 H340 | | | JM
648-131-00-8 | teerbasen, chinolinederivaten; gedestilleerde teerbasen | 271-020-7 | 68513-87-1 | Carc. 1B Muta. 1B | H350 H340 | GHS08 Dgr | H350 H340 | | | JM
648-132-00-3 | teerbasen, kool, fractie van chinolinederivaten; gedestilleerde teerbasen | 274-560-1 | 70321-67-4 | Carc. 1B Muta. 1B | H350 H340 | GHS08 Dgr | H350 H340 | | | JM
648-133-00-9 | teerbasen, kool, destillatieresiduen; gedestilleerde teerbasen; [het destillatieresidu dat achterblijft na de destillatie van de geneutraliseerde met zuur geëxtraheerde basehoudende teerfracties die worden verkregen door de destillatie van koolteer. Bevat voornamelijk aniline, collidinen, chinoline, chinolinederivaten en toluïdinen.] | 295-544-0 | 92062-29-8 | Carc. 1B Muta. 1B | H350 H340 | GHS08 Dgr | H350 H340 | | | JM
648-134-00-4 | koolwaterstofoliën, aromatisch, gemengd met polyethyleen en polypropyleen, gepyrolyseerd, lichte oliefractie; thermisch behandelde producten; [de olie die wordt verkregen uit de thermische behandeling van een reactiemassa van polyethyleen en polypropyleen met koolteerpek of aromatische oliën. Bestaat voornamelijk uit benzeen en homologen daarvan en heeft een kooktraject van ongeveer 70 oC tot 120 oC (158 oF tot 248 oF).] | 309-745-9 | 100801-63-6 | Carc. 1B Muta. 1B | H350 H340 | GHS08 Dgr | H350 H340 | | | JM
648-135-00-X | koolwaterstofoliën, aromatisch, gemengd met polyethyleen, gepyrolyseerd, lichte oliefractie; thermisch behandelde producten; [de olie die wordt verkregen uit de thermische behandeling van polyethyleen met koolteerpek of aromatische oliën. Bestaat voornamelijk uit benzeen en homologen daarvan en heeft een kooktraject van ongeveer 70 oC tot 120 oC (158 oF tot 248 oF).] | 309-748-5 | 100801-65-8 | Carc. 1B Muta. 1B | H350 H340 | GHS08 Dgr | H350 H340 | | | JM
648-136-00-5 | koolwaterstofoliën, aromatisch, gemengd met polystyreen, gepyrolyseerd, lichte oliefractie; thermisch behandelde producten; [de olie die wordt verkregen uit de thermische behandeling van polystyreen met koolteerpek of aromatische oliën. Bestaat voornamelijk uit benzeen en homologen daarvan en heeft een kooktraject van ongeveer 70 oC tot 210 oC (158 oF tot 410 oF).] | 309-749-0 | 100801-66-9 | Carc. 1B Muta. 1B | H350 H340 | GHS08 Dgr | H350 H340 | | | JM
648-137-00-0 | extractieresiduen (kool), teerolie, alkalische, naftaleendestillatieresiduen; naftaleenolie, extractieresidu; [het residu dat wordt verkregen uit chemische olie die is geëxtraheerd na verwijdering van naftaleen door destillatie. Bestaat voornamelijk uit aromatische koolwaterstoffen met twee tot vier gecondenseerde ringen en aromatische stikstofbasen.] | 277-567-8 | 73665-18-6 | Carc. 1B Muta. 1B | H350 H340 | GHS08 Dgr | H350 H340 | | | JM
648-138-00-6 | creosootolie, bij lage temperaturen kokend destillaat; wasolie; [de bij lage temperaturen kokende destillatiefractie die wordt verkregen door bitumineuze kool bij hoge temperatuur te verkooksen, en die verder wordt gezuiverd om een overmaat kristallijne zouten te verwijderen. Bestaat voornamelijk uit creosootolie waaruit enkele normale polycyclische aromatische zouten, bestanddelen van koolteerdestillaten, zijn verwijderd. Kristalvrij bij ongeveer 38 oC (100 oF).] | 274-566-4 | 70321-80-1 | Carc. 1B | H350 | GHS08 Dgr | H350 | | | M
648-139-00-1 | teerzuren, kresyl-, natriumzouten, loogoplossingen; alkalisch extract | 272-361-4 | 68815-21-4 | Carc. 1B Muta. 1B | H350 H340 | GHS08 Dgr | H350 H340 | | | JM
648-140-00-7 | extractieoliën (kool), teerbasen; zuurextract; [het extract uit het alkalisch extractieresidu van koolteerolie dat wordt verkregen door te wassen met zuur, zoals verdund zwavelzuur, na destillatie om naftaleen te verwijderen. Bestaat voornamelijk uit de zure zouten van verschillende aromatische stikstofbasen zoals pyridine en chinoline en alkylderivaten daarvan.] | 266-020-9 | 65996-86-3 | Carc. 1B Muta. 1B | H350 H340 | GHS08 Dgr | H350 H340 | | | JM
648-141-00-2 | teerbasen, kool, ruw; ruwe teerbasen; [het reactieproduct dat wordt verkregen door extractieolie uit koolteerbase met een alkalische oplossing, zoals verdund natriumhydroxide, te neutraliseren om de vrije basen te verkrijgen. Bestaat voornamelijk uit organische basen zoals acridine, fenantridine, pyridine, chinoline en hun alkylderivaten.] | 266-018-8 | 65996-84-1 | Carc. 1B Muta. 1B | H350 H340 | GHS08 Dgr | H350 H340 | | | JM
648-142-00-8 | residuen (kool), vloeibaar-oplosmiddelextractie; [een coherent poeder, samengesteld uit minerale stoffen uit kool en onopgeloste kool overblijvend na extractie van kool met een vloeibaar oplosmiddel.] | 302-681-2 | 94114-46-2 | Carc. 1B | H350 | GHS08 Dgr | H350 | | | M
648-143-00-3 | koolvloeistoff
[... 2002 more characters]
```

### eu-clp-regulation-1272-2008 p-83d91a3992b0b16e771b5351 (context by lk-f2e894aa-60c6-40c9-9758-04df8e793d01; excerpt; retrieve the complete passage with source.passages)

```text
649-031-00-7 | residuen (aardolie), aftopinrichting, laag zwavelgehalte; stookolie; [een complexe verzameling koolwaterstoffen met laag zwavelgehalte, gevormd als de residufractie uit de destillatie in de aftopinrichting van ruwe olie. Dit residu wordt gevormd na verwijdering van de aftap van direct door fractionering verkregen benzine, kerosine en gasolie.] | 271-763-7 | 68607-30-7 | Carc. 1B | H350 | GHS08 Dgr | H350
649-032-00-2 | gasoliën (aardolie), zware atmosferische destillatiefractie; stookolie; [een complexe verzameling koolwaterstoffen, verkregen uit de destillatie van ruwe olie. Bestaat uit koolwaterstoffen, overwegend C7 tot en met C35, met een kooktraject van ongeveer 121 oC tot 510 oC (250 oF tot 950 oF).] | 272-184-2 | 68783-08-4 | Carc. 1B | H350 | GHS08 Dgr | H350
649-033-00-8 | residuen (aardolie), verkookser-gasreiniger, bevat aromaten met gecondenseerde ringen; stookolie; [een zeer complexe verzameling koolwaterstoffen die wordt gevormd als de residufractie uit de destillatie van vacuümresidu en de producten uit een thermisch kraakproces. Bestaat voornamelijk uit koolwaterstoffen, overwegend groter dan C20, kokend boven ongeveer 350 oC (662 oF). Deze stroom bevat waarschijnlijk 5 of meer gewichtsprocenten aromatische koolwaterstoffen met vier- tot zesvoudig gecondenseerde ringen.] | 272-187-9 | 68783-13-1 | Carc. 1B | H350 | GHS08 Dgr | H350
649-034-00-3 | destillaten (aardolie), aardolieresiduen vacuüm-; stookolie; [een complexe verzameling koolwaterstoffen die wordt gevormd door de vacuümdestillatie van het residu dat afkomstig is van de atmosferische destillatie van ruwe olie.] | 273-263-4 | 68955-27-1 | Carc. 1B | H350 | GHS08 Dgr | H350
649-035-00-9 | residuen (aardolie), stoomgekraakt, harsachtig; stookolie; [een complex residu dat wordt verkregen door de destillatie van stoomgekraakte aardolieresiduen.] | 273-272-3 | 68955-36-2 | Carc. 1B | H350 | GHS08 Dgr | H350
649-036-00-4 | destillaten (aardolie), middelste vacuüm-; stookolie; [een complexe verzameling koolwaterstoffen, verkregen door de vacuümdestillatie van het residu van de atmosferische destillatie van ruwe olie. Bestaat uit koolwaterstoffen, overwegend C14 tot en met C42, met een kooktraject van ongeveer 250 oC tot 545 oC (482 oF tot 1 013 oF). Deze stroom bevat waarschijnlijk 5 of meer gewichtsprocenten aromatische koolwaterstoffen met vier- tot zesvoudig gecondenseerde ringen.] | 274-683-0 | 70592-76-6 | Carc. 1B | H350 | GHS08 Dgr | H350
649-037-00-X | destillaten (aardolie), lichte vacuüm-; stookolie; [een complexe verzameling koolwaterstoffen, verkregen door de vacuümdestillatie van het residu van de atmosferische destillatie van ruwe olie. Bestaat uit koolwaterstoffen, overwegend C11 tot en met C35, met een kooktraject van ongeveer 250 oC tot 545 oC (482 oF tot 1 013 oF).] | 274-684-6 | 70592-77-7 | Carc. 1B | H350 | GHS08 Dgr | H350
649-038-00-5 | destillaten (aardolie), vacuüm-; stookolie; [een complexe verzameling koolwaterstoffen, verkregen door de vacuümdestillatie van het residu van de atmosferische destillatie van ruwe olie. Bestaat uit koolwaterstoffen, overwegend C15 tot en met C50, met een kooktraject van ongeveer 270 oC tot 600 oC (518 oF tot 1 112 oF). Deze stroom bevat waarschijnlijk 5 of meer gewichtsprocenten aromatische koolwaterstoffen met vier- tot zesvoudig gecondenseerde ringen.] | 274-685-1 | 70592-78-8 | Carc. 1B | H350 | GHS08 Dgr | H350
649-039-00-0 | gasoliën (aardolie), met waterstof ontzwavelde verkookser zware vacuümdestillatiefractie; stookolie; [een complexe verzameling koolwaterstoffen verkregen door ontzwaveling met waterstof van zware destillaatgrondstoffen uit de verkookser. Bestaat uit koolwaterstoffen, overwegend C18 tot en met C44, met een kooktraject van ongeveer 304 oC tot 548 oC (579 oF tot 1 018 oF). Bevat waarschijnlijk 5 % of meer aromatische koolwaterstoffen met vier- tot zesvoudige gecondenseerde ringen.] | 285-555-9 | 85117-03-9 | Carc. 1B | H350 | GHS08 Dgr | H350
649-040-00-6 | residuen (aardolie), stoomgekraakt, destillaten; stookolie; [een complexe verzameling koolwaterstoffen die wordt verkregen tijdens de productie van gezuiverde aardolieteer door de destillatie van stoomgekraakte teer. Bestaat voornamelijk uit aromatische en andere koolwaterstoffen en organische zwavelverbindingen.] | 292-657-7 | 90669-75-3 | Carc. 1B | H350 | GHS08 Dgr | H350
649-041-00-1 | residuen (aardolie), vacuüm-, lichte; stookolie; [een complex residu dat afkomstig is uit de vacuümdestillatie van het residu uit de atmosferische destillatie van ruwe olie. Bestaat voornamelijk uit koolwaterstoffen, overwegend groter dan C24, kokend boven ongeveer 390 oC (734 oF). | 292-658-2 | 90669-76-4 | Carc. 1B | H350 | GHS08 Dgr | H350
649-042-00-7 | stookolie, zware, hoog zwavelgehalte; stookolie; [een complexe verzameling koolwaterstoffen die wordt verkregen door de destillatie van ruwe aardolie. Bestaat voornamelijk uit alifatische, aromatische en cycloalifatische koolwaterstoffen, overwegend groter dan C25, kokend boven ongeveer 400 oC (752 oF). | 295-396-7 | 92045-14-2 | Carc. 1B | H350 | GHS08 Dgr | H350
649-043-00-2 | residuen (aardolie), katalytische kraak-; stookolie; [een complexe verzameling koolwaterstoffen die wordt verkregen als de residufractie uit de destillatie van de producten van een katalytisch kraakproces. Bestaat voornamelijk uit koolwaterstoffen, overwegend groter dan C11, kokend boven ongeveer 200 oC (392 oF). | 295-511-0 | 92061-97-7 | Carc. 1B | H350 | GHS08 Dgr | H350
649-044-00-8 | destillaten (aardolie), katalytisch gekraakte middenfracties, thermisch gedesintegreerd; stookolie; [een complexe verzameling koolwaterstoffen die wordt gevormd door de destillatie van producten uit een katalytisch kraakproces en die is gebruikt als een warmteoverdrachtsvloeistof. Bestaat voornamelijk uit koolwaterstoffen met een kooktraject van ongeveer 220 oC tot 450 oC (428 oF tot 842 oF). Deze stroom bevat waarschijnlijk organische zwavelverbindingen.] | 295-990-6 | 92201-
[... 3063 more characters]
```

### eu-clp-regulation-1272-2008 p-6b345d7f106ce33e37a5aee6 (cited by lk-f2e894aa-60c6-40c9-9758-04df8e793d01; excerpt; retrieve the complete passage with source.passages)

```text
[... 7166 characters before]
Bestaat uit alifatische koolwaterstoffen, C2 tot en met C6, overwegend C2 tot en met C4.] | 270-758-7 | 68477-76-9 | Press. Gas Flam. Gas 1 Carc. 1A Muta. 1B | H220 H350 H340 | GHS04 GHS02 GHS08 Dgr | H220 H350 H340 | | | K U
649-066-00-8 | gassen (aardolie), katalytische reformator, C1-4-rijk; petroleumgas; [een complexe verzameling koolwaterstoffen, gevormd door destillatie van producten uit een katalytisch reformingsproces. Bestaat uit koolwaterstoffen, C1 tot en met C6, overwegend C1 tot en met C4.] | 270-760-8 | 68477-79-2 | Press. Gas Flam. Gas 1 Carc. 1A Muta. 1B | H220 H350 H340 | GHS04 GHS02 GHS08 Dgr | H220 H350 H340 | | | K U
649-067-00-3 | gassen (aardolie), C3-5 olefine-paraffine-alkyleringsinvoer; petroleumgas; [een complexe verzameling van olefine- en paraffinekoolwaterstoffen, overwegend C3 tot en met C5, die worden gebruikt als alkyleringsinvoer. Omgevingstemperaturen overtreffen gewoonlijk de kritische temperaturen van deze combinaties.] | 270-765-5 | 68477-83-8 | Press. Gas Flam. Gas 1 Carc. 1A Muta. 1B | H220 H350 H340 | GHS04 GHS02 GHS08 Dgr | H220 H350 H340 | | | K U
649-068-00-9 | gassen (aardolie), C4-rijk; petroleumgas; [een complexe verzameling koolwaterstoffen, gevormd door destillatie van producten uit een katalytisch fractioneringsproces. Bestaat uit alifatische koolwaterstoffen, C3 tot en met C5, overwegend C4.] | 270-767-6 | 68477-85-0 | Press. Gas Flam. Gas 1 Carc. 1A Muta. 1B | H220 H350 H340 | GHS04 GHS02 GHS08 Dgr | H220 H350 H340 | | | K U
649-069-00-4 | gassen (aardolie), deëthanisator-topproducten; petroleumgas; [een complexe verzameling koolwaterstoffen, verkregen door de destillatie van de gas- en benzinefracties uit een katalytisch kraakproces. Bevat voornamelijk ethaan en ethyleen.] | 270-768-1 | 68477-86-1 | Press. Gas Flam. Gas 1 Carc. 1A Muta. 1B | H220 H350 H340 | GHS04 GHS02 GHS08 Dgr | H220 H350 H340 | | | K U
649-070-00-X | gassen (aardolie), deïsobutanisatortoren-topproducten; petroleumgas; [een complexe verzameling koolwaterstoffen, gevormd door de atmosferische destillatie van een butaan-butyleenstroom. Bestaat uit alifatische koolwaterstoffen, overwegend C3 tot en met C4.] | 270-769-7 | 68477-87-2 | Press. Gas Flam. Gas 1 Carc. 1A Muta. 1B | H220 H350 H340 | GHS04 GHS02 GHS08 Dgr | H220 H350 H340 | | | K U
```

### eu-clp-regulation-1272-2008 p-20b61ceece569a2a5a2b9e10 (context by lk-f2e894aa-60c6-40c9-9758-04df8e793d01; excerpt; retrieve the complete passage with source.passages)

```text
649-071-00-5 | Gassen (aardolie), depropanisator droog, propeenrijk; petroleumgas; [een complexe verzameling koolwaterstoffen, gevormd door de destillatie van producten uit de gas- en benzinefracties van een katalytisch kraakproces. Bestaat voornamelijk uit propyleen met wat ethaan en propaan.] | 270-772-3 | 68477-90-7 | Press. Gas Flam. Gas 1 Carc. 1A Muta. 1B | H220 H350 H340 | GHS04 GHS02 GHS08 Dgr | H220 H350 H340 | | | K U
649-072-00-0 | gassen (aardolie), topproducten van propaanverwijdering; petroleumgas; [een complexe verzameling koolwaterstoffen, gevormd door destillatie van producten van de gas- en benzinefracties van een katalytisch kraakproces. Bestaat uit alifatische koolwaterstoffen, overwegend C2 tot en met C4.] | 270-773-9 | 68477-91-8 | Press. Gas Flam. Gas 1 Carc. 1A Muta. 1B | H220 H350 H340 | GHS04 GHS02 GHS08 Dgr | H220 H350 H340 | | | K U
649-073-00-6 | gassen (aardolie), gasterugwinningsinstallatie depropanisator-topproducten; petroleumgas; [een complexe verzameling koolwaterstoffen, verkregen door de fractionering van verscheidene koolwaterstofstromen. Bestaat voornamelijk uit koolwaterstoffen, C1 tot en met C4, overwegend propaan.] | 270-777-0 | 68477-94-1 | Press. Gas Flam. Gas 1 Carc. 1A Muta. 1B | H220 H350 H340 | GHS04 GHS02 GHS08 Dgr | H220 H350 H340 | | | K U
649-074-00-1 | gassen (aardolie), Girbatol-installatiegrondstof; petroleumgas; [een complexe verzameling koolwaterstoffen die wordt gebruikt als grondstof in een Girbatol-installatie om waterstofsulfide te verwijderen. Bestaat uit alifatische koolwaterstoffen, overwegend C2 tot en met C4.] | 270-778-6 | 68477-95-2 | Press. Gas Flam. Gas 1 Carc. 1A Muta. 1B | H220 H350 H340 | GHS04 GHS02 GHS08 Dgr | H220 H350 H340 | | | K U
649-075-00-7 | gassen (aardolie), geïsomeriseerde naftafractionator, rijk aan C4, vrij van waterstofsulfide; petroleumgas | 270-782-8 | 68477-99-6 | Press. Gas Flam. Gas 1 Carc. 1A Muta. 1B | H220 H350 H340 | GHS04 GHS02 GHS08 Dgr | H220 H350 H340 | | | K U
649-076-00-2 | restgas (aardolie), katalytisch gekraakte geklaarde olie en thermisch gekraakt vacuümresidu, fractioneringsterugloopvat; petroleumgas; [een complexe verzameling koolwaterstoffen, verkregen door fractionering van katalytisch gekraakte geklaarde olie en thermisch gekraakt vacuümresidu. Bestaat voornamelijk uit koolwaterstoffen, overwegend C1 tot en met C6.] | 270-802-5 | 68478-21-7 | Press. Gas Flam. Gas 1 Carc. 1A Muta. 1B | H220 H350 H340 | GHS04 GHS02 GHS08 Dgr | H220 H350 H340 | | | K U
649-077-00-8 | restgas (aardolie), katalytisch gekraakte nafta-stabiliseringsabsorbator; petroleumgas; [een complexe verzameling koolwaterstoffen, verkregen door de stabilisatie van katalytisch gekraakte nafta. Bestaat voornamelijk uit koolwaterstoffen, overwegend C1 tot en met C6.] | 270-803-0 | 68478-22-8 | Press. Gas Flam. Gas 1 Carc. 1A Muta. 1B | H220 H350 H340 | GHS04 GHS02 GHS08 Dgr | H220 H350 H340 | | | K U
649-078-00-3 | restgas (aardolie), fractionator van gecombineerde producten uit katalytische kraker, katalytische reformator en waterstofontzwavelaar; petroleumgas; [een complexe verzameling koolwaterstoffen, verkregen door de fractionering van producten uit katalytische kraak-, katalytische reformings- en waterstofontzwavelingsprocessen en behandeld om zure onzuiverheden te verwijderen. Bestaat voornamelijk uit koolwaterstoffen, overwegend C1 tot en met C5.] | 270-804-6 | 68478-24-0 | Press. Gas Flam. Gas 1 Carc. 1A Muta. 1B | H220 H350 H340 | GHS04 GHS02 GHS08 Dgr | H220 H350 H340 | | | K U
649-079-00-9 | restgas (aardolie), katalytisch gereformde nafta-fractioneringsstabilisator; petroleumgas; [een complexe verzameling koolwaterstoffen, verkregen uit de fractoneringsstabilisatie van katalytisch gereformde nafta. Bestaat voornamelijk uit koolwaterstoffen, overwegend C1 tot en met C4.] | 270-806-7 | 68478-26-2 | Press. Gas Flam. Gas 1 Carc. 1A Muta. 1B | H220 H350 H340 | GHS04 GHS02 GHS08 Dgr | H220 H350 H340 | | | K U
649-080-00-4 | restgas (aardolie), verzadigd gas-installatie gemengde stroom, rijk aan C4; petroleumgas; [een complexe verzameling koolwaterstoffen die wordt verkregen uit de fractioneringsstabilisatie van restgas van de destillatie van nafta verkregen door directe fractionering en katalytisch gereformeerd nafta-stabilisator-restgas. Bestaat uit koolwaterstoffen, C3 tot en met C6, overwegend butaan en isobutaan.) | 270-813-5 | 68478-32-0 | Press. Gas Flam. Gas 1 Carc. 1A Muta. 1B | H220 H350 H340 | GHS04 GHS02 GHS08 Dgr | H220 H350 H340 | | | K U
649-081-00-X | restgas (aardolie), verzadigd gasterugwinningsinstallatie, rijk aan C1-2; petroleumgas; [een complexe verzameling koolwaterstoffen die wordt verkregen uit de fractionering van destillatie-restgas, door directe fractionering verkregen nafta, katalytisch gereformeerd nafta-stabilisator-restgas. Bestaat voornamelijk uit koolwaterstoffen, C1 tot en met C5, overwegend methaan en ethaan.] | 270-814-0 | 68478-33-1 | Press. Gas Flam. Gas 1 Carc. 1A Muta. 1B | H220 H350 H340 | GHS04 GHS02 GHS08 Dgr | H220 H350 H340 | | | K U
649-082-00-5 | restgas (aardolie), thermische vacuümresiduenkraker; petroleumgas; [een complexe verzameling koolwaterstoffen, verkregen uit het thermische kraken van vacuümresiduen. Bestaat uit koolwaterstoffen, overwegend C1 tot en met C5.] | 270-815-6 | 68478-34-2 | Press. Gas Flam. Gas 1 Carc. 1A Muta. 1B | H220 H350 H340 | GHS04 GHS02 GHS08 Dgr | H220 H350 H340 | | | K U
649-083-00-0 | koolwaterstoffen, C3-4-rijk, aardoliedestillaat; petroleumgas; [een complexe verzameling koolwaterstoffen, gevormd door destillatie en condensatie van ruwe olie. Bestaat uit koolwaterstoffen, C3 tot en met C5, overwegend C3 tot en met C4.] | 270-990-9 | 68512-91-4 | Press. Gas Flam. Gas 1 Carc. 1A Muta. 1B | H220 H350 H340 | GHS04 GHS02 GHS08 Dgr | H220 H350 H340 | | | K U
649-084-00-6 | gassen (aardolie), totaal bereik door directe fractionering verkregen nafta dehexanisatoruitstoot-; petroleumgas; [een complexe verzameling koolwaterstoffen, verkreg
[... 3070 more characters]
```

