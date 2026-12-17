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
  "seconds": 10.7,
  "detail": "run by the remote factory executor at 771f128d62282284251e24809ad9a35ff4ff899a"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.2,
  "detail": "run by the remote factory executor at 771f128d62282284251e24809ad9a35ff4ff899a"
 }
]
```

## lk-118dc7c5-ec4a-41f9-8a43-3f23d4cda808

- inputSha256: `aa143b60bbe52891937389aceac17c44df5f3ebf7ddad7087e62dd089d30adfc`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-dc5fee5e8938c8fafc83f917 (context), eu-clp-regulation-1272-2008/p-4089a6334741fce21ab2c5bb (cited), eu-clp-regulation-1272-2008/p-8a7fa4be1a6abfaca509ad56 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-118dc7c5-ec4a-41f9-8a43-3f23d4cda808","kind":"exception","title":"CLP Annex IV: P406 omission","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-4089a6334741fce21ab2c5bb","quote":"P406 | In corrosiebestendige/… houder met corrosiebestendige binnenbekleding bewaren. | Bijtend voor metalen (afdeling 2.16) | 1 | — mag weggelaten worden als P234 op het etiket staat …Fabrikant/leverancier moet de andere stoffen aangeven waarmee contact vermeden dient te worden."}],"actor":{"text":"Manufacturer or supplier selecting precautionary statements","evidenceIds":["e1"]},"action":{"text":"May omit P406 for the listed corrosive-to-metals category when P234 appears on the label; specify other materials to avoid contact with as provided in the row.","evidenceIds":["e1"]},"limitations":["Draft reading of archived CLP consolidated Dutch text of 1 July 2026; package rq-c5a7249c2798dea292e377bc81780f5d. Verify authentic publication, amendments, referenced annexes, table columns and applicable notes.","Annex IV and VI wording is not Article 62 despite inherited index labels. Label selection is not a standalone workplace instruction, site-specific risk assessment or automatic chemical classification. Check product-specific safety data sheets, Belgian requirements and supplier role. Empty arrays do not establish absence of conditions or exceptions."]}
```

## lk-16bd87e0-7ac6-4e3e-a715-c550c7b3a265

- inputSha256: `85c246accf82437dbbf7ba98a52fe62a008c18651b697f6008d59547819be12d`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-ab48bd2ea9d138e753be331d (context), eu-clp-regulation-1272-2008/p-0ed5aebb58b9c497af03b6fc (cited), eu-clp-regulation-1272-2008/p-6bc7e291cf9ca9767e659e84 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-16bd87e0-7ac6-4e3e-a715-c550c7b3a265","kind":"definition","title":"CLP Annex I 3.9.2.9.8: repeated exposure guidance values","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-0ed5aebb58b9c497af03b6fc","quote":"De in de punten 3.9.2.9.6 en 3.9.2.9.7 vermelde richtwaarden zijn uitsluitend bedoeld als leidraad, dat wil zeggen om te worden gebruikt bij het bepalen van de bewijskracht en om het nemen van een beslissing over de indeling te vergemakkelijken. Zij zijn niet bedoeld als strikte grenswaarden."}],"actor":{"text":"Competent classifier applying repeated-exposure specific target organ toxicity criteria.","evidenceIds":["e1"]},"action":{"text":"Use guidance values as weight-of-evidence aids, not strict cutoffs.","evidenceIds":["e1"]},"limitations":["Do not interpret classification guidance values as occupational exposure limits.","Archived consolidated wording only; effective period, authentic publication, amendments, exceptions and company applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."]}
```

## lk-17b71e96-c16a-48b3-b01c-56bcad552a66

- inputSha256: `3e806aa1d140aeefcf57abc19034a1baf7201d577aac77a33ef3a221d202e082`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-b2b3ae4700b06d86d9453d8a (context), eu-clp-regulation-1272-2008/p-dc5fee5e8938c8fafc83f917 (cited), eu-clp-regulation-1272-2008/p-4089a6334741fce21ab2c5bb (context)

```json
{"schemaVersion":"1.1.0","id":"lk-17b71e96-c16a-48b3-b01c-56bcad552a66","kind":"definition","title":"CLP Annex IV: P403 storage ventilation conditions","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-dc5fee5e8938c8fafc83f917","quote":"P403 | Op een goed geventileerde plaats bewaren. | Ontvlambare gassen (afdeling 2.2) | 1A, 1B, 2"},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-dc5fee5e8938c8fafc83f917","quote":"Ontvlambare vloeistoffen (afdeling 2.6) | 1, 2, 3 | — voor ontvlambare vloeistoffen uit categorie 1 en andere ontvlambare vloeistoffen waarbij door de vluchtigheid van de vloeistof een explosieve omgeving kan ontstaan."}],"actor":{"text":"Manufacturer or supplier selecting precautionary statements","evidenceIds":["e1","e2"]},"action":{"text":"Recognise the ventilation precaution P403 and its conditional use for the specified flammable-liquid categories.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Category 1 flammable liquids and other flammable liquids whose volatility can create an explosive environment.","evidenceIds":["e1","e2"]}],"limitations":["Draft reading of archived CLP consolidated Dutch text of 1 July 2026; package rq-c5a7249c2798dea292e377bc81780f5d. Verify authentic publication, amendments, referenced annexes, table columns and applicable notes.","Annex IV and VI wording is not Article 62 despite inherited index labels. Label selection is not a standalone workplace instruction, site-specific risk assessment or automatic chemical classification. Check product-specific safety data sheets, Belgian requirements and supplier role. Empty arrays do not establish absence of conditions or exceptions."]}
```

## lk-20ad863f-3b73-4493-9c52-a9c2cceaf21a

- inputSha256: `b077f5976bd9efa062bc98da429e1e1d8cb6d03680cd4cdb0dacf9692e94f30a`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-8f547678badd7ce05d5b20e1 (context), eu-clp-regulation-1272-2008/p-448cc3f543ca53a8d02bfbe8 (cited), eu-clp-regulation-1272-2008/p-930f6f0e953276d4233783d4 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-20ad863f-3b73-4493-9c52-a9c2cceaf21a","kind":"obligation","title":"CLP Annex VI Note B: solution concentration on label","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-448cc3f543ca53a8d02bfbe8","quote":"Sommige stoffen (zoals zuren en basen) worden als waterige oplossingen met uiteenlopende concentraties op de markt gebracht en deze oplossingen moeten derhalve, al naar het aan iedere concentratie verbonden gevaar, anders worden ingedeeld en geëtiketteerd."},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-448cc3f543ca53a8d02bfbe8","quote":"In dat geval moet de leverancier op het etiket de concentratie in procenten vermelden. Tenzij dit anders wordt vermeld, wordt aangenomen dat de concentratie is berekend op basis van het gewichtspercentage."}],"actor":{"text":"Supplier","evidenceIds":["e1","e2"]},"action":{"text":"Where Note B applies to a substance marketed in aqueous solution, state the concentration on its label as a percentage; classify and label according to the hazards of the actual concentration.","evidenceIds":["e1","e2"]},"quantities":[{"text":"Weight percentage unless otherwise specified.","evidenceIds":["e1","e2"]}],"limitations":["Draft reading of archived CLP consolidated Dutch text of 1 July 2026; package rq-22841224c3fe06574c0d00e9255691e9. Verify authentic publication, amendments, referenced annexes, table columns and applicable notes.","Annex VI wording is not Article 62 despite inherited index labels. No automatic classification of mixtures, workplace exposure threshold, or executable rule. Verify precise substance identity, applicable entry notes, product-specific safety data sheets and role. Empty arrays do not establish absence of conditions or exceptions."]}
```

## lk-4a22d2bf-4e6b-421b-8c6c-048f36a7ecbe

- inputSha256: `93cd5da4b09903315d2ba9103d5e16f20baed5242958e43af6d842ac3ba019a0`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-417778be035ac2f740483f60 (context), eu-clp-regulation-1272-2008/p-d888a7efaf28becda4cd1329 (cited), eu-clp-regulation-1272-2008/p-1b918ac944b9370e7e20fa24 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-4a22d2bf-4e6b-421b-8c6c-048f36a7ecbe","kind":"exception","title":"CLP Annex IV: precautionary statement wording deviations","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-d888a7efaf28becda4cd1329","quote":"Niettegenstaande artikel 22 mag de tekst van veiligheidsaanbevelingen die voorkomen op etiketten en veiligheidsinformatiebladen, enigszins afwijken van de in deze bijlage uiteengezette tekst, mits dergelijke afwijkingen bevorderlijk zijn voor de communicatie van veiligheidsinformatie en het veiligheidsadvies niet wordt afgezwakt of in het gedrang komt."}],"actor":{"text":"Supplier selecting precautionary statements for labels and SDS.","evidenceIds":["e1"]},"action":{"text":"May slightly adapt wording only if safety communication improves and advice is not weakened or compromised.","evidenceIds":["e1"]},"conditions":[{"text":"Deviation benefits communication of safety information.","evidenceIds":["e1"]}],"limitations":["Do not let AI freely rewrite legal labels or SDS; verify full Annex IV and Articles 22 and 28.","Archived consolidated wording only; effective period, authentic publication, amendments, exceptions and company applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."]}
```

## lk-6d65d548-e9d1-4f4b-9949-52982d766cdf

- inputSha256: `44285e32552570f2c6f2b07bf55dd9fc7e13cf607f7ffe2ac9ce16de6e13fbda`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-4089a6334741fce21ab2c5bb (context), eu-clp-regulation-1272-2008/p-8a7fa4be1a6abfaca509ad56 (cited), eu-clp-regulation-1272-2008/p-12d41c9d7b0c551719a8df73 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-6d65d548-e9d1-4f4b-9949-52982d766cdf","kind":"obligation","title":"CLP Annex IV: P411 temperature specification","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-8a7fa4be1a6abfaca509ad56","quote":"P411 | Bij maximaal …°C/…°F bewaren. | Zelfontledende stoffen en mengsels (afdeling 2.8) | Typen A, B, C, D, E, F | — indien temperatuurregeling vereist is (overeenkomstig bijlage I, punt 2.8.2.4 of punt 2.15.2.3) of anderszins nodig wordt geacht. …Temperatuur door fabrikant/leverancier te specificeren, met gebruik van de juiste temperatuurschaal."}],"actor":{"text":"Manufacturer or supplier selecting precautionary statements","evidenceIds":["e1"]},"action":{"text":"Specify the appropriate maximum storage temperature and scale for applicable P411 labelling where temperature control is required or otherwise deemed necessary.","evidenceIds":["e1"]},"limitations":["Draft reading of archived CLP consolidated Dutch text of 1 July 2026; package rq-c5a7249c2798dea292e377bc81780f5d. Verify authentic publication, amendments, referenced annexes, table columns and applicable notes.","Annex IV and VI wording is not Article 62 despite inherited index labels. Label selection is not a standalone workplace instruction, site-specific risk assessment or automatic chemical classification. Check product-specific safety data sheets, Belgian requirements and supplier role. Empty arrays do not establish absence of conditions or exceptions."]}
```

## lk-9ea5e1e2-be7c-4cb0-8d81-15f66df2d53a

- inputSha256: `4cf77d089dc35509f74be8e7246a43a818b33ceeb3d960d29454b8ef1cf4384f`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-408b56968f0120fe50c6f5b2 (context), eu-clp-regulation-1272-2008/p-991f0a8887b48f54dadb0b59 (cited), eu-clp-regulation-1272-2008/p-258151f0bea1dd32bd5e8320 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-9ea5e1e2-be7c-4cb0-8d81-15f66df2d53a","kind":"exception","title":"CLP Annex IV: P332 plus P313 omission","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-991f0a8887b48f54dadb0b59","quote":"P332 + P313 | Bij huidirritatie: een arts raadplegen. | Huidirritatie (afdeling 3.2) | 2 | — mag weggelaten worden als P333 + P313 op het etiket staat."}],"actor":{"text":"Manufacturer or supplier selecting precautionary statements","evidenceIds":["e1"]},"action":{"text":"May omit P332+P313 for skin irritation category 2 when P333+P313 appears on the label.","evidenceIds":["e1"]},"limitations":["Draft reading of archived CLP consolidated Dutch text of 1 July 2026; package rq-c5a7249c2798dea292e377bc81780f5d. Verify authentic publication, amendments, referenced annexes, table columns and applicable notes.","Annex IV and VI wording is not Article 62 despite inherited index labels. Label selection is not a standalone workplace instruction, site-specific risk assessment or automatic chemical classification. Check product-specific safety data sheets, Belgian requirements and supplier role. Empty arrays do not establish absence of conditions or exceptions."]}
```

## lk-b264e19b-33b9-4eba-b1df-e99fc4a96276

- inputSha256: `a0b12ba3d194bd72c42f1daa9ce3ee3f76762a9adee78305f6ebe41c90d2194b`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-f0820b479ce8cfc03bd5bf42 (context), eu-clp-regulation-1272-2008/p-f7e8df47803097d7a4dbd92c (cited), eu-clp-regulation-1272-2008/p-408b56968f0120fe50c6f5b2 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b264e19b-33b9-4eba-b1df-e99fc4a96276","kind":"obligation","title":"CLP Annex IV: P301 plus P310 emergency advice source","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-f7e8df47803097d7a4dbd92c","quote":"P301 + P310 | NA INSLIKKEN: Onmiddellijk een ANTIGIFCENTRUM/arts/… raadplegen. | Acute orale toxiciteit (sectie 3.1) | 1, 2, 3 | … De fabrikant/leverancier moet een geschikte bron van spoedeisend medisch advies specificeren."}],"actor":{"text":"Manufacturer or supplier selecting precautionary statements","evidenceIds":["e1"]},"action":{"text":"Specify an appropriate source of emergency medical advice in the applicable combined P301+P310 label statement.","evidenceIds":["e1"]},"conditions":[{"text":"Check acute oral toxicity and aspiration hazard categories and relevant statement selection provisions.","evidenceIds":["e1"]}],"limitations":["Draft reading of archived CLP consolidated Dutch text of 1 July 2026; package rq-c5a7249c2798dea292e377bc81780f5d. Verify authentic publication, amendments, referenced annexes, table columns and applicable notes.","Annex IV and VI wording is not Article 62 despite inherited index labels. Label selection is not a standalone workplace instruction, site-specific risk assessment or automatic chemical classification. Check product-specific safety data sheets, Belgian requirements and supplier role. Empty arrays do not establish absence of conditions or exceptions."]}
```

## lk-d33fdc41-e535-4aeb-98c4-a136046b1908

- inputSha256: `c9f3621012e7ed162dc4f228db2889b23ec93ad8eaab82cc66f62c93bda13b9b`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-6a5e88047de7e6da52a8fab3 (context), eu-clp-regulation-1272-2008/p-20a09a9fee64c7c5c3456f6c (cited), eu-clp-regulation-1272-2008/p-d520f30170dc33374bf3e302 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-d33fdc41-e535-4aeb-98c4-a136046b1908","kind":"threshold","title":"CLP Annex VI Note 7: nickel alloy sensitisation","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-20a09a9fee64c7c5c3456f6c","quote":"Nikkelhoudende legeringen worden ingedeeld voor huidsensibilisering als de afgiftesnelheid, zoals gemeten met de referentie-testmethode van Europese norm EN 1811, hoger is dan de in deze norm vermelde grenswaarde van 0,5 μg Ni/cm2/week."}],"actor":{"text":"Classifier","evidenceIds":["e1"]},"action":{"text":"For the applicable Note 7 nickel-bearing alloys, classify for skin sensitisation when release exceeds the stated limit using EN 1811 reference testing.","evidenceIds":["e1"]},"quantities":[{"text":"Above 0.5 μg Ni/cm²/week. Not an occupational exposure limit.","evidenceIds":["e1"]}],"limitations":["Draft reading of archived CLP consolidated Dutch text of 1 July 2026; package rq-22841224c3fe06574c0d00e9255691e9. Verify authentic publication, amendments, referenced annexes, table columns and applicable notes.","Annex VI wording is not Article 62 despite inherited index labels. No automatic classification of mixtures, workplace exposure threshold, or executable rule. Verify precise substance identity, applicable entry notes, product-specific safety data sheets and role. Empty arrays do not establish absence of conditions or exceptions."]}
```

## lk-d58a4a10-6b93-4c85-a8d4-5ec852de4f0f

- inputSha256: `9247903c4c0fe81e5825c9cc3ffd84bdffc9f08170954abe0dd75342012770b5`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-cea07afca17f0c50500d3a31 (context), eu-clp-regulation-1272-2008/p-c1c902b8579efc06c042f9b6 (cited), eu-clp-regulation-1272-2008/p-ab5f781be78079bdecd9f9d5 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-d58a4a10-6b93-4c85-a8d4-5ec852de4f0f","kind":"reference","title":"CLP Annex I 3.9.2.3: repeated-exposure expert assessment","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-c1c902b8579efc06c042f9b6","quote":"De indeling vindt plaats op basis van de bewijskracht van alle beschikbare gegevens, waarbij gebruik wordt gemaakt van de mening van deskundigen (zie punt 1.1.1) en de onderstaande richtsnoeren."}],"actor":{"text":"Qualified classifier.","evidenceIds":["e1"]},"action":{"text":"Assess repeated-exposure target organ toxicity with available evidence and expert judgement.","evidenceIds":["e1"]},"limitations":["No automated toxicology or occupational exposure limits.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."]}
```

## lk-d58a4a11-6b93-4c85-a8d4-5ec852de4f10

- inputSha256: `33f9f463cb7073cfb29d08ec5632d67e18c7c14146101b7443df3a9fb3b88666`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-c1c902b8579efc06c042f9b6 (context), eu-clp-regulation-1272-2008/p-ab5f781be78079bdecd9f9d5 (cited), eu-clp-regulation-1272-2008/p-ab48bd2ea9d138e753be331d (context)

```json
{"schemaVersion":"1.1.0","id":"lk-d58a4a11-6b93-4c85-a8d4-5ec852de4f10","kind":"reference","title":"CLP Annex I 3.9.2.9.2: relevance of repeated-exposure effects","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-ab5f781be78079bdecd9f9d5","quote":"Daarom moet niet alleen worden gekeken naar de waargenomen effecten, maar ook naar de dosis/concentratie waarbij de effecten zijn waargenomen en naar de relevantie van de effecten voor mensen."}],"actor":{"text":"Qualified classifier.","evidenceIds":["e1"]},"action":{"text":"Consider observed effects, their exposure context and relevance to humans.","evidenceIds":["e1"]},"limitations":["Do not turn classification guidance into safe exposure thresholds.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."]}
```

## lk-d58a4a12-6b93-4c85-a8d4-5ec852de4f11

- inputSha256: `08fd227d02f6730b0d443c1260fd48d02fc67f1c5fbe78231fd931b404b0df29`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-ab5f781be78079bdecd9f9d5 (context), eu-clp-regulation-1272-2008/p-ab48bd2ea9d138e753be331d (cited), eu-clp-regulation-1272-2008/p-0ed5aebb58b9c497af03b6fc (context)

```json
{"schemaVersion":"1.1.0","id":"lk-d58a4a12-6b93-4c85-a8d4-5ec852de4f11","kind":"reference","title":"CLP Annex I 3.9.2.9.5: duration context of classification guidance","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-ab48bd2ea9d138e753be331d","quote":"De richtwaarden betreffen effecten die zijn waargenomen in een standaardtoxiciteitsstudie van 90 dagen bij ratten."}],"actor":{"text":"Qualified classifier or researcher interpreting guideline values.","evidenceIds":["e1"]},"action":{"text":"Recognise the study-duration context of the classification guidance values.","evidenceIds":["e1"]},"limitations":["Not a workplace exposure limit; no dose extrapolation or testing procedure derived.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."]}
```

## lk-e69b5b09-7c94-4d96-b9e5-4fd963ef5008

- inputSha256: `a65d008ce4be8f25151998bdce7419499a10939765724836ed08b5d54ba80a0d`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-278f2f9bc1ffc1fc8aeb3b1c (context), eu-clp-regulation-1272-2008/p-a5da1ef971fb17cf8841a5d9 (cited), eu-clp-regulation-1272-2008/p-862e6ed9177d66d9c0555b8c (context)

```json
{"schemaVersion":"1.1.0","id":"lk-e69b5b09-7c94-4d96-b9e5-4fd963ef5008","kind":"reference","title":"CLP Annex I 4.1.2.1: aquatic hazard time horizons","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-a5da1ef971fb17cf8841a5d9","quote":"Het indelingssysteem gaat ervan uit dat het intrinsieke gevaar voor aquatische organismen tot uiting komt in de acute en chronische toxiciteit van een stof."}],"actor":{"text":"Qualified classifier or safety professional.","evidenceIds":["e1"]},"action":{"text":"Distinguish acute and chronic aquatic hazard classification.","evidenceIds":["e1"]},"limitations":["Use authoritative classification; assess environmental permits and spill prevention separately.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."]}
```

## lk-e69b5b0a-7c94-4d96-b9e5-4fd963ef5009

- inputSha256: `9dc0273a96813110a611070ad7de2e1432d9f7d91d9b437472bd7473f9f725ba`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-a5da1ef971fb17cf8841a5d9 (context), eu-clp-regulation-1272-2008/p-862e6ed9177d66d9c0555b8c (cited), eu-clp-regulation-1272-2008/p-f041befdcb8b12069cfb8f0f (context)

```json
{"schemaVersion":"1.1.0","id":"lk-e69b5b0a-7c94-4d96-b9e5-4fd963ef5009","kind":"reference","title":"CLP Annex I 4.1.2.6: aquatic classification table","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-862e6ed9177d66d9c0555b8c","quote":"De indelingscriteria voor de gevarenklasse „gevaar voor het aquatisch milieu” zijn samengevat in tabel 4.1.0."}],"actor":{"text":"Qualified classifier.","evidenceIds":["e1"]},"action":{"text":"Locate the applicable aquatic hazard classification table.","evidenceIds":["e1"]},"limitations":["No numerical classification or ecotoxicological calculations.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."]}
```

## lk-e69b5b0b-7c94-4d96-b9e5-4fd963ef500a

- inputSha256: `ab393e74f038de7aeb2e5d918be8a82a42f2ab000a796449e8bf96271f4dc865`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-862e6ed9177d66d9c0555b8c (context), eu-clp-regulation-1272-2008/p-f041befdcb8b12069cfb8f0f (cited), eu-clp-regulation-1272-2008/p-acb5bec2599a66349782b492 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-e69b5b0b-7c94-4d96-b9e5-4fd963ef500a","kind":"reference","title":"CLP Annex I 4.2.1.2.2: environmental endocrine disruption evidence","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-f041befdcb8b12069cfb8f0f","quote":"Gegevens die in aanmerking moeten worden genomen voor de indeling van stoffen overeenkomstig andere delen van deze bijlage, kunnen ook worden gebruikt voor de indeling van stoffen als hormoonontregelaar met gevolgen voor het milieu indien aan de criteria in dit deel is voldaan."}],"actor":{"text":"Qualified classifier.","evidenceIds":["e1"]},"action":{"text":"Consider relevant evidence from other Annex I hazard classes when environmental endocrine-disruption criteria are met.","evidenceIds":["e1"]},"limitations":["Do not automatically classify from other hazards.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."]}
```

## lk-e69b5b0c-7c94-4d96-b9e5-4fd963ef500b

- inputSha256: `80dcabacdbf918f35a6b2f6e9ddc74cbdad27b6c97969c258adc12cc1a89afae`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-acb5bec2599a66349782b492 (context), eu-clp-regulation-1272-2008/p-38ebcd2024b08b45db52df28 (cited), eu-clp-regulation-1272-2008/p-9c950b060ede42e4f8eccea9 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-e69b5b0c-7c94-4d96-b9e5-4fd963ef500b","kind":"obligation","title":"CLP Annex I 4.2.3.2: environmental endocrine disruption mixture documentation","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-38ebcd2024b08b45db52df28","quote":"Passende documentatie die de indeling onderbouwt, wordt bewaard en op verzoek ter beschikking gesteld om te worden bestudeerd."}],"actor":{"text":"Classifier relying on whole-mixture data in the specified circumstances.","evidenceIds":["e1"]},"action":{"text":"Retain supporting classification documentation and provide it for examination on request.","evidenceIds":["e1"]},"limitations":["Read full section and effective dates.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."]}
```

## lk-e69b5b0e-7c94-4d96-b9e5-4fd963ef500d

- inputSha256: `c945968ead8bd5d7879ea39606b58aaa5174f87463267cb2216ef2c81b693f6c`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-ac73333b91d61249bc65f767 (context), eu-clp-regulation-1272-2008/p-6a2c87f1cfec80310d85acbf (cited), eu-clp-regulation-1272-2008/p-e6c80efbabc198c2f7866e5e (context)

```json
{"schemaVersion":"1.1.0","id":"lk-e69b5b0e-7c94-4d96-b9e5-4fd963ef500d","kind":"reference","title":"CLP Annex I 4.3.2: PBT and vPvB specialist assessment","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-6a2c87f1cfec80310d85acbf","quote":"Voor de indeling van PBT-stoffen en zPzB-stoffen wordt de bewijskracht bepaald met behulp van de mening van deskundigen, door alle relevante en beschikbare informatie in punt 4.3.2.3 te vergelijken met de in de punten 4.3.2.1 en 4.3.2.2 bedoelde criteria."}],"actor":{"text":"Qualified classifier.","evidenceIds":["e1"]},"action":{"text":"Assess PBT and vPvB using relevant available evidence and expert judgement against the referenced criteria.","evidenceIds":["e1"]},"limitations":["No automatic environmental classification.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."]}
```

## lk-e69b5b0f-7c94-4d96-b9e5-4fd963ef500e

- inputSha256: `ef673a43edfd5acc488da76577c74fb2f93db552dea49bfd474305885f6b86a0`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-6a2c87f1cfec80310d85acbf (context), eu-clp-regulation-1272-2008/p-e6c80efbabc198c2f7866e5e (cited), eu-clp-regulation-1272-2008/p-2c73b5170e639d03bb43644d (context)

```json
{"schemaVersion":"1.1.0","id":"lk-e69b5b0f-7c94-4d96-b9e5-4fd963ef500e","kind":"reference","title":"CLP Annex I 4.3.2.3: PBT and vPvB evidence scope","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-e6c80efbabc198c2f7866e5e","quote":"De in de punten 4.3.2.3.1, 4.3.2.3.2 en 4.3.2.3.3 beschreven informatie wordt in aanmerking genomen voor de beoordeling van de P-, zP-, B-, zB- en T-eigenschappen."}],"actor":{"text":"Qualified classifier.","evidenceIds":["e1"]},"action":{"text":"Consider the referenced evidence for persistence, bioaccumulation and toxicity properties.","evidenceIds":["e1"]},"limitations":["Read complete subsections; no experimental procedures derived.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."]}
```

## lk-e69b5b10-7c94-4d96-b9e5-4fd963ef500f

- inputSha256: `dbfca8d5d58c4d655a70801733ad4c2b5fe3f7267c983a820ee4ff0f7b01c620`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-2c73b5170e639d03bb43644d (context), eu-clp-regulation-1272-2008/p-6897d85eed5ceb3f05afce46 (cited), eu-clp-regulation-1272-2008/p-c068a7f1465d4125135a13c5 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-e69b5b10-7c94-4d96-b9e5-4fd963ef500f","kind":"deadline","title":"CLP Annex I 4.3.3.2: PBT and vPvB mixture transition","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-6897d85eed5ceb3f05afce46","quote":"Uiterlijk vanaf 1 mei 2026 worden mengsels op grond van de criteria van punt 4.3.3.1 ingedeeld."},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-6897d85eed5ceb3f05afce46","quote":"Mengsels die vóór 1 mei 2026 in de handel zijn gebracht, hoeven echter tot 1 mei 2028 niet op grond van de criteria van punt 4.3.3.1 te worden ingedeeld."}],"actor":{"text":"Supplier responsible for mixture classification.","evidenceIds":["e1","e2"]},"action":{"text":"Apply the specified mixture criteria from 1 May 2026, subject to the transition until 1 May 2028 for mixtures marketed before 1 May 2026.","evidenceIds":["e1","e2"]},"limitations":["Verify current amendments, marketing date and full conditions; no blanket extension.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."]}
```

## lk-e69b5b12-7c94-4d96-b9e5-4fd963ef5011

- inputSha256: `e4eeafd66ea19ad92dff5b854d21bc3ee86395917226e1b72a0aad4150222b50`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-7e29e119da830b4f9823cda8 (context), eu-clp-regulation-1272-2008/p-eea41afa63e161e93c088b21 (cited), eu-clp-regulation-1272-2008/p-9a2093f126e25ee3f4e59ff0 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-e69b5b12-7c94-4d96-b9e5-4fd963ef5011","kind":"reference","title":"CLP Annex I 4.4.2.3: PMT and vPvM relevant components","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-eea41afa63e161e93c088b21","quote":"Bij de identificatie dient ook rekening te worden gehouden met de PMT/zPzM-eigenschappen van relevante bestanddelen, additieven of onzuiverheden en relevante omzettings- of afbraakproducten van een stof."}],"actor":{"text":"Qualified classifier.","evidenceIds":["e1"]},"action":{"text":"Consider relevant constituents, additives, impurities and transformation or degradation products in the specified assessment.","evidenceIds":["e1"]},"limitations":["No independent classification.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."]}
```

## lk-e69b5b13-7c94-4d96-b9e5-4fd963ef5012

- inputSha256: `f339332f552cad2572c1cc9f0d051fcc7fe28c234fc6c7deac53235be9bb2766`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-eea41afa63e161e93c088b21 (context), eu-clp-regulation-1272-2008/p-9a2093f126e25ee3f4e59ff0 (cited), eu-clp-regulation-1272-2008/p-7dad0d12521d48082e2d49d8 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-e69b5b13-7c94-4d96-b9e5-4fd963ef5012","kind":"reference","title":"CLP Annex I 4.4.2.3.2: mobility evidence","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-9a2093f126e25ee3f4e59ff0","quote":"andere informatie, zoals informatie uit onderzoek naar uitspoeling of modellerings- of monitoringonderzoek, mits de geschiktheid en betrouwbaarheid ervan redelijkerwijze kunnen worden aangetoond."}],"actor":{"text":"Qualified classifier assessing mobility properties.","evidenceIds":["e1"]},"action":{"text":"Consider suitable and demonstrably reliable additional leaching, modelling or monitoring evidence.","evidenceIds":["e1"]},"limitations":["Read full mobility evidence list; no predictive environmental model.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."]}
```

## lk-e69b5b1b-7c94-4d96-b9e5-4fd963ef501a

- inputSha256: `30bce51c23b1c50e4521b669a99525515b222566d6e577b7b981dff9ebc2bbda`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-b859f2b7816a2246894d8802 (context), eu-clp-regulation-1272-2008/p-422e63348700ece691271dbb (cited), eu-clp-regulation-1272-2008/p-6b8ea47cc88403690847a9d8 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-e69b5b1b-7c94-4d96-b9e5-4fd963ef501a","kind":"obligation","title":"CLP Annex II 3.1.1.1: consumer child-resistant closures","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-422e63348700ece691271dbb","quote":"Verpakkingen van welke inhoud ook die een stof of een mengsel bevatten die voor het grote publiek bestemd zijn en ingedeeld zijn voor acute toxiciteit van de categorieën 1 t/m 3, STOT bij eenmalige blootstelling van categorie 1, STOT bij herhaalde blootstelling van categorie 1 of huidcorrosie van categorie 1, worden van een kinderveilige sluiting voorzien."}],"actor":{"text":"Supplier of consumer substances or mixtures in listed hazard classes.","evidenceIds":["e1"]},"action":{"text":"Provide child-resistant closures for the specified consumer products regardless of package volume.","evidenceIds":["e1"]},"limitations":["Read other applicable requirements and exceptions; not a universal professional packaging duty.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."]}
```

## lk-e69b5b1c-7c94-4d96-b9e5-4fd963ef501b

- inputSha256: `5700bb37ee268b44117ae5701ca582fe32364ec27545bd51eead9ceb198bfd9a`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-422e63348700ece691271dbb (context), eu-clp-regulation-1272-2008/p-6b8ea47cc88403690847a9d8 (cited), eu-clp-regulation-1272-2008/p-4b8b7c00486c831863dcdf1e (context)

```json
{"schemaVersion":"1.1.0","id":"lk-e69b5b1c-7c94-4d96-b9e5-4fd963ef501b","kind":"obligation","title":"CLP Annex II 3.2.2: tactile hazard warning standard","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-6b8ea47cc88403690847a9d8","quote":"De technische specificaties voor tastbare gevarenaanduidingen moeten voldoen aan EN ISO-norm 11683, zoals gewijzigd, inzake „Verpakking — Tastbare gevaarsaanduidingen — Eisen”."}],"actor":{"text":"Supplier of products requiring tactile hazard warnings.","evidenceIds":["e1"]},"action":{"text":"Ensure applicable tactile warnings comply with the referenced standard.","evidenceIds":["e1"]},"limitations":["Check current standard version and applicability under point 3.2.1.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."]}
```

## lk-e69b5b1d-7c94-4d96-b9e5-4fd963ef501c

- inputSha256: `ac23083a31ffccbb9883d47bbb5e108698d72e25ea608b2ecb1159e9c72f37f8`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-6b8ea47cc88403690847a9d8 (context), eu-clp-regulation-1272-2008/p-4b8b7c00486c831863dcdf1e (cited), eu-clp-regulation-1272-2008/p-fe3675b2482262ca67eefc32 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-e69b5b1d-7c94-4d96-b9e5-4fd963ef501c","kind":"obligation","title":"CLP Annex II 3.4: refill point label requirements","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-4b8b7c00486c831863dcdf1e","quote":"het navulpunt is voorzien van etiketten die overeenstemmen met de etiketten voor elke gevaarlijke stof die of elk gevaarlijk mengsel dat aan het station wordt geleverd;"},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-4b8b7c00486c831863dcdf1e","quote":"de etiketten op het navulpunt zijn duurzaam en horizontaal bevestigd op een zichtbare plaats en voldoen mutatis mutandis aan de voorschriften van artikel 31, leden 2, 3 en 4;"}],"actor":{"text":"Supplier delivering through refill points under Article 35(2 bis).","evidenceIds":["e1","e2"]},"action":{"text":"Provide corresponding durable and visibly positioned refill-point labels.","evidenceIds":["e1","e2"]},"limitations":["Read full refill-point conditions, prohibited categories and application dates; not permission to refill any hazardous product.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."]}
```

## lk-e69b5b26-7c94-4d96-b9e5-4fd963ef5025

- inputSha256: `f23e47dde0a98849c980add1a2ada6aa48c709209c4cbc096b84e4437109ee52`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-4e0cb3aaa7e42c5d94519f43 (context), eu-clp-regulation-1272-2008/p-8059c4014a72371ac2c05d87 (cited), eu-clp-regulation-1272-2008/p-67f46975c306a76f96a25d43 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-e69b5b26-7c94-4d96-b9e5-4fd963ef5025","kind":"reference","title":"CLP Annex IV Table 6.3: response statement structure","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-8059c4014a72371ac2c05d87","quote":"Code | Voorzorgsmaatregelen i.v.m. reactie | Gevarenklasse | Gevarencategorie | Voorwaarden voor gebruik"}],"actor":{"text":"Safety professional maintaining precautionary statement references.","evidenceIds":["e1"]},"action":{"text":"Preserve code, wording, hazard class, category and selection conditions in reference data.","evidenceIds":["e1"]},"limitations":["Table heading only; do not interpret an isolated statement as a complete emergency procedure.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### eu-clp-regulation-1272-2008 p-dc5fee5e8938c8fafc83f917 (cited by lk-118dc7c5-ec4a-41f9-8a43-3f23d4cda808, lk-17b71e96-c16a-48b3-b01c-56bcad552a66)

```text
Code | Voorzorgsmaatregelen i.v.m. opslag | Gevarenklasse | Gevarencategorie | Voorwaarden voor gebruik
(1) | (2) | (3) | (4) | (5)
▼M19
P401 | Overeenkomstig … bewaren. | Ontplofbare stoffen (afdeling 2.1) | Instabiele ontplofbare stoffen en subklassen 1.1, 1.2, 1.3, 1.4, 1.5 | … De fabrikant/leverancier moet de toepasselijke plaatselijke/regionale/nationale/internationale voorschriften specificeren.
Ongevoelig gemaakte ontplofbare stoffen (afdeling 2.17) | 1, 2, 3, 4
▼B
P402 | Op een droge plaats bewaren. | Stoffen en mengsels die in contact met water ontvlambare gassen ontwikkelen (afdeling 2.12) | 1, 2, 3
▼M19
P403 | Op een goed geventileerde plaats bewaren. | Ontvlambare gassen (afdeling 2.2) | 1A, 1B, 2
Oxiderende gassen (afdeling 2.4) | 1
Gassen onder druk (afdeling 2.5) | Samengeperst gas
Vloeibaar gemaakt gas
Sterk gekoeld vloeibaar gas
Opgelost gas
Ontvlambare vloeistoffen (afdeling 2.6) | 1, 2, 3 | — voor ontvlambare vloeistoffen uit categorie 1 en andere ontvlambare vloeistoffen waarbij door de vluchtigheid van de vloeistof een explosieve omgeving kan ontstaan.
Zelfontledende stoffen en mengsels (afdeling 2.8) | Typen A, B, C, D, E, F | — met uitzondering van temperatuurgereguleerde zelfontledende stoffen en mengsels of organische peroxiden aangezien condensatie en daaropvolgend bevriezing kan optreden.
Organische peroxiden (afdeling 2.15)
Acute toxiciteit bij inademing (afdeling 3.1) | 1, 2, 3 | — indien de stof of het mengsel vluchtig is en er daardoor een gevaarlijke omgeving kan ontstaan.
Specifieke doelorgaantoxiciteit bij eenmalige blootstelling; irritatie van de luchtwegen (afdeling 3.8) | 3
Specifieke doelorgaantoxiciteit bij eenmalige blootstelling; narcotische werking (afdeling 3.8) | 3
```

### eu-clp-regulation-1272-2008 p-4089a6334741fce21ab2c5bb (cited by lk-118dc7c5-ec4a-41f9-8a43-3f23d4cda808, lk-17b71e96-c16a-48b3-b01c-56bcad552a66, lk-6d65d548-e9d1-4f4b-9949-52982d766cdf)

```text
▼B
P404 | In gesloten verpakking bewaren. | Stoffen en mengsels die in contact met water ontvlambare gassen ontwikkelen (afdeling 2.12) | 1, 2, 3
P405 | Achter slot bewaren. | Acute orale toxiciteit (afdeling 3.1) | 1, 2, 3
Acute dermale toxiciteit (afdeling 3.1) | 1, 2, 3
Acute toxiciteit bij inademing (afdeling 3.1) | 1, 2, 3
Huidcorrosie (afdeling 3.2) | 1A, 1B, 1C
Mutageniteit in geslachtscellen (afdeling 3.5) | 1A, 1B, 2
Kankerverwekkendheid (afdeling 3.6) | 1A, 1B, 2
Voortplantingstoxiciteit (afdeling 3.7) | 1A, 1B, 2
Specifieke doelorgaantoxiciteit bij eenmalige blootstelling (afdeling 3.8) | 1, 2
Specifieke doelorgaantoxiciteit bij eenmalige blootstelling; irritatie van de luchtwegen (afdeling 3.8) | 3
Specifieke doelorgaantoxiciteit bij eenmalige blootstelling; narcotische werking (afdeling 3.8) | 3
Aspiratiegevaar (afdeling 3.10) | 1
▼M12
P406 | In corrosiebestendige/… houder met corrosiebestendige binnenbekleding bewaren. | Bijtend voor metalen (afdeling 2.16) | 1 | — mag weggelaten worden als P234 op het etiket staat …Fabrikant/leverancier moet de andere stoffen aangeven waarmee contact vermeden dient te worden.
P407 | Ruimte laten tussen stapels of pallets. | Voor zelfverhitting vatbare stoffen en mengsels (afdeling 2.11) | 1, 2
▼M4
P410 | Tegen zonlicht beschermen. | Aerosolen (sectie 2.3) | 1, 2, 3
Gassen onder druk (sectie 2.5) | Samengeperst gas Vloeibaar gemaakt gas Opgelost gas | — Mag weggelaten worden bij gassen in verplaatsbare gasflessen overeenkomstig verpakkingsinstructie P200 van de UN RTDG, Model Regulations, tenzij deze gassen de neiging hebben (langzaam) te ontleden of polymeriseren
Voor zelfverhitting vatbare stoffen en mengsels (sectie 2.11) | 1, 2
```

### eu-clp-regulation-1272-2008 p-8a7fa4be1a6abfaca509ad56 (cited by lk-118dc7c5-ec4a-41f9-8a43-3f23d4cda808, lk-6d65d548-e9d1-4f4b-9949-52982d766cdf)

```text
Organische peroxiden (sectie 2.15) | Typen A, B, C, D, E, F
▼M12
P411 | Bij maximaal …°C/…°F bewaren. | Zelfontledende stoffen en mengsels (afdeling 2.8) | Typen A, B, C, D, E, F | — indien temperatuurregeling vereist is (overeenkomstig bijlage I, punt 2.8.2.4 of punt 2.15.2.3) of anderszins nodig wordt geacht. …Temperatuur door fabrikant/leverancier te specificeren, met gebruik van de juiste temperatuurschaal.
Organische peroxiden (afdeling 2.15) | Typen A, B, C, D, E, F
P412 | Niet blootstellen aan temperaturen boven 50 °C/122 °F. | Aerosolen (afdeling 2.3) | 1, 2, 3 | …De fabrikant/leverancier moet de juiste temperatuurschaal gebruiken.
P413 | Bulkmateriaal, indien meer dan … kg, bij temperaturen van maximaal …°C/…°F bewaren. | Voor zelfverhitting vatbare stoffen en mengsels (afdeling 2.11) | 1, 2 | … Gewicht en temperatuur door fabrikant/leverancier te specificeren, met gebruik van de juiste schaal.
P420 | Gescheiden bewaren. | Zelfontledende stoffen en mengsels (afdeling 2.8) | Typen A, B, C, D, E, F
Voor zelfverhitting vatbare stoffen en mengsels (afdeling 2.11) | 1, 2
Oxiderende vloeistoffen (afdeling 2.13) | 1
Oxiderende vaste stoffen (afdeling 2.14) | 1
Organische peroxiden (afdeling 2.15) | Typen A,B,C,D,E,F
▼M12 —————
▼B
P402 + P404 | Op een droge plaats bewaren. In gesloten verpakking bewaren. | Stoffen en mengsels die in contact met water ontvlambare gassen ontwikkelen (afdeling 2.12) | 1, 2, 3
▼M12
P403 + P233 | Op een goed geventileerde plaats bewaren. In goed gesloten verpakking bewaren. | Acute toxiciteit bij inademing (afdeling 3.1) | 1, 2, 3 | — indien door de vluchtigheid van de stof of het mengsel een gevaarlijke atmosfeer kan ontstaan.
Specifieke doelorgaantoxiciteit bij eenmalige blootstelling; irritatie van de luchtwegen (afdeling 3.8) | 3
Specifieke doelorgaantoxiciteit bij eenmalige blootstelling; narcotische werking (afdeling 3.8) | 3
P403 + P235 | Op een goed geventileerde plaats bewaren. Koel bewaren. | Ontvlambare vloeistoffen (afdeling 2.6) | 1, 2, 3 | — voor ontvlambare vloeistoffen uit categorie 1 en andere ontvlambare vloeistoffen waarbij door de vluchtigheid van de vloeistof een explosieve omgeving kan ontstaan.
P410 + P403 | Tegen zonlicht beschermen. Op een goed geventileerde plaats bewaren. | Gassen onder druk (afdeling 2.5) | Samengeperst gas | — P410 mag weggelaten worden bij gassen in verplaatsbare gasflessen overeenkomstig verpakkingsinstructie P200 van de UN RTDG, tenzij deze gassen de neiging hebben (langzaam) te ontleden of polymeriseren.
```

### eu-clp-regulation-1272-2008 p-ab48bd2ea9d138e753be331d (cited by lk-16bd87e0-7ac6-4e3e-a715-c550c7b3a265, lk-d58a4a11-6b93-4c85-a8d4-5ec852de4f10, lk-d58a4a12-6b93-4c85-a8d4-5ec852de4f11)

```text
3.9.2.9.4. De beslissing om een stof al dan niet in te delen kan worden beïnvloed door de richtwaarden voor de dosis/concentratie waarbij of waaronder een significant toxisch effect is waargenomen.
3.9.2.9.5. De richtwaarden betreffen effecten die zijn waargenomen in een standaardtoxiciteitsstudie van 90 dagen bij ratten. Zij kunnen als grondslag worden gebruikt om equivalente richtwaarden voor toxiciteitsstudies met een kortere of langere duur vast te stellen door middel van een dosis/blootstellingsduurextrapolatie overeenkomstig de Wet van Haber voor inademing, die erop neerkomt dat de effectieve dosis recht evenredig is met de blootstellingsconcentratie en de blootstellingsduur. Dit wordt per geval bekeken; onderstaande richtwaarden moeten voor een studie van 28 dagen met een factor drie worden verhoogd.
3.9.2.9.6. Wanneer in een dierproef met herhaalde blootstelling van 90 dagen significante toxische effecten worden waargenomen bij of onder de in tabel 3.9.2 vermelde richtwaarden (C), is indeling in categorie 1 van toepassing.
Tabel 3.9.2
Richtwaarden om indeling in categorie 1 te vergemakkelijken
Blootstellingsroute | Eenheden | Richtwaarden (dosis/concentratie)
Oraal (ratten) | mg/kg lichaamsgewicht/dag | C ≤ 10
Dermaal (ratten of konijnen) | mg/kg lichaamsgewicht/dag | C ≤ 20
Inademing gas (ratten) | ppmV/6 uur/dag | C ≤ 50
Inademing damp (ratten) | mg/liter/6 uur/dag | C ≤ 0,2
Inademing stofdeeltjes/nevel/rook (ratten) | mg/liter/6 uur/dag | C ≤ 0,02
3.9.2.9.7. Wanneer in een dierproef met herhaalde blootstelling van 90 dagen significante toxische effecten worden waargenomen binnen de in tabel 3.9.3 vermelde richtwaarden, is indeling in categorie 2 van toepassing.
Tabel 3.9.3
Richtwaarden om indeling in categorie 2 te vergemakkelijken
Blootstellingsroute | Eenheden | Richtwaarden (dosis/concentratie)
Oraal (ratten) | mg/kg lichaamsgewicht/dag | 10 < C ≤ 100
Dermaal (ratten of konijnen) | mg/kg lichaamsgewicht/dag | 20 < C ≤ 200
Inademing gas (ratten) | ppmV/6 uur/dag | 50 < C ≤ 250
Inademing damp (ratten) | mg/liter/6 uur/dag | 0,2 < C ≤ 1,0
Inademing stofdeeltjes/nevel/rook (ratten) | mg/liter/6 uur/dag | 0,02 < C ≤ 0,2
```

### eu-clp-regulation-1272-2008 p-0ed5aebb58b9c497af03b6fc (cited by lk-16bd87e0-7ac6-4e3e-a715-c550c7b3a265, lk-d58a4a12-6b93-4c85-a8d4-5ec852de4f11)

```text
3.9.2.9.8. De in de punten 3.9.2.9.6 en 3.9.2.9.7 vermelde richtwaarden zijn uitsluitend bedoeld als leidraad, dat wil zeggen om te worden gebruikt bij het bepalen van de bewijskracht en om het nemen van een beslissing over de indeling te vergemakkelijken. Zij zijn niet bedoeld als strikte grenswaarden.
▼M4
3.9.2.9.9. Het is bijgevolg denkbaar dat een specifiek toxiciteitsprofiel in dierproeven met herhaalde blootstelling zich voordoet bij een dosis/concentratie onder de richtwaarde, bijvoorbeeld < 100 mg/kg lichaamsgewicht/dag bij orale blootstelling, maar dat vanwege de aard van het effect, bijvoorbeeld nefrotoxiciteit die alleen bij mannetjesratten van een bepaalde, voor dit effect vatbare stam is waargenomen, toch besloten wordt de stof niet in te delen. Anderzijds kan een specifiek toxiciteitsprofiel bij dierproeven worden waargenomen bij of boven een richtwaarde, bijvoorbeeld ≥ 100 mg/kg lichaamsgewicht/dag bij orale blootstelling, terwijl aanvullende informatie uit andere bronnen, bijvoorbeeld andere studies met langdurige toediening of ervaringen bij mensen, de conclusie rechtvaardigt dat de stof in het licht van de bewijskracht voorzichtigheidshalve moet worden ingedeeld.
▼B
3.9.2.10. Andere overwegingen
3.9.2.10.1. Wanneer een stof uitsluitend op grond van gegevens over dieren wordt getypeerd (dit is de normale situatie voor nieuwe stoffen, maar het geldt ook voor veel bestaande stoffen), wordt bij de indeling verwezen naar richtwaarden voor doses/concentraties als een van de elementen die bijdragen tot de bepaling van de bewijskracht.
3.9.2.10.2. Wanneer goed onderbouwde gegevens over de mens beschikbaar zijn waaruit specifieke doelorgaantoxiciteit blijkt die met zekerheid kan worden toegeschreven aan een herhaalde of langdurige blootstelling aan een stof, wordt die stof normaliter ingedeeld. Positieve gegevens over de mens prevaleren, ongeacht de waarschijnlijke dosis, boven gegevens over dieren. Dit betekent dat wanneer een stof niet is ingedeeld omdat bij of onder de richtwaarde voor de dosis/concentratie voor dierproeven geen specifieke doelorgaantoxiciteit is waargenomen en later gegevens over incidenten bij mensen beschikbaar komen waaruit een specifieke doelorgaantoxiciteit blijkt, de stof wordt ingedeeld.
3.9.2.10.3. Een stof die niet op specifieke doelorgaantoxiciteit is getest, kan, wanneer dit passend is, ingedeeld worden op grond van gegevens van een gevalideerde structuur-activiteitsrelatie en extrapolatie, op basis van de mening van deskundigen, van een eerder ingedeelde stof met een verwante structuur, gecombineerd met substantiële ondersteuning op grond van de overweging van andere belangrijke factoren, zoals de vorming van gemeenschappelijke belangrijke metabolieten.
3.9.2.10.4. De verzadigde dampconcentratie wordt, wanneer dit passend is, als aanvullend element gebruikt om specifieke gezondheids- en veiligheidsmaatregelen te nemen.
3.9.3. Indelingscriteria voor mengsels
3.9.3.1. Voor de indeling van mengsels worden dezelfde criteria gebruikt als voor stoffen, of wordt onderstaande procedure gevolgd. Mengsels worden, net als stoffen, ingedeeld voor specifieke doelorgaantoxiciteit bij herhaalde blootstelling.
3.9.3.2. Indeling van mengsels wanneer gegevens over het mengsel als geheel beschikbaar zijn
3.9.3.2.1. Wanneer voor het mengsel betrouwbare, kwalitatief goede gegevens op basis van ervaringen van mensen of passende dierproeven beschikbaar zijn, zoals beschreven in de criteria voor stoffen (zie punt 1.1.1.4), dan wordt het ingedeeld op grond van de bepaling van de bewijskracht van deze gegevens. Bij de evaluatie van de gegevens over mengsels wordt erop gelet dat de dosis, duur, waarneming of analyse niet zodanig is dat de resultaten niet overtuigend zijn.
3.9.3.3. Indeling van mengsels wanneer geen gegevens over het mengsel als geheel beschikbaar zijn: extrapolatieprincipes
3.9.3.3.1. Wanneer het mengsel zelf niet op specifieke doelorgaantoxiciteit is getest, maar wel voldoende gegevens over de afzonderlijke bestanddelen en over soortgelijke geteste mengsels beschikbaar zijn om de gevaren van het mengsel adequaat te typeren, worden deze gegevens gebruikt overeenkomstig de extrapolatieprincipes in punt 1.1.3.
3.9.3.4. Indeling van mengsels wanneer gegevens over alle of sommige bestanddelen beschikbaar zijn
▼M19
3.9.3.4.1. Wanneer er geen betrouwbare bewijzen of testgegevens voor het specifieke mengsel zijn en de extrapolatieprincipes niet voor de indeling kunnen worden toegepast, wordt de indeling van het mengsel gebaseerd op de indeling van de samenstellende stoffen. In dat geval wordt het mengsel zelf als toxisch voor specifieke (met name genoemde) doelorganen bij herhaalde blootstelling ingedeeld als ten minste één bestanddeel als toxisch voor specifieke doelorganen, categorie 1 of 2 (herhaalde blootstelling), is ingedeeld en ten minste in een hoeveelheid van de toepasselijke in tabel 3.9.4 vermelde algemene concentratiegrens voor respectievelijk categorie 1 of 2 in het mengsel aanwezig is.
▼B
Tabel 3.9.4.
```

### eu-clp-regulation-1272-2008 p-6bc7e291cf9ca9767e659e84 (context by lk-16bd87e0-7ac6-4e3e-a715-c550c7b3a265)

```text
Algemene concentratiegrenzen voor als toxisch voor specifieke doelorganen ingedeelde bestanddelen van een mengsel waarbij het mengsel wordt ingedeeld
Bestanddeel ingedeeld in: | Algemene concentratiegrenzen die bepalen of het mengsel wordt ingedeeld bij:
Categorie 1 | Categorie 2
Categorie 1 toxisch voor specifieke doelorganen | Concentratie ≥ 10 % | 1,0 % ≤ Concentratie < 10 %
Categorie 2 toxisch voor specifieke doelorganen | | Concentratie ≥ 10 % [(Noot 1)]
Noot 1
Als een stof die toxisch is voor specifieke doelorganen van categorie 2 in een concentratie ≥ 1,0 % in het mengsel aanwezig is, dan moet op aanvraag een veiligheidsinformatieblad voor het mengsel beschikbaar zijn.
3.9.3.4.2. Deze algemene concentratiegrenzen en de daaruit voortvloeiende indeling zijn van toepassing op stoffen die bij herhaalde blootstelling toxisch zijn voor specifieke doelorganen.
3.9.3.4.3. Mengsels worden onafhankelijk ingedeeld voor eenmalige of herhaalde blootstelling, of voor beide.
3.9.3.4.4. Wanneer toxische stoffen worden gecombineerd die meer dan een orgaansysteem aantasten, wordt zorgvuldig rekening gehouden met versterkende en synergistische interacties, omdat bepaalde stoffen bij een concentratie van minder dan 1 % toxiciteit voor doelorganen kunnen veroorzaken wanneer andere bestanddelen van het mengsel de toxische effecten ervan versterken.
3.9.4. Voorlichting over de gevaren
3.9.4.1. Voor stoffen en mengsels die aan de criteria voor indeling in deze gevarenklasse voldoen, worden de in tabel 3.9.5 vermelde etiketteringselementen gebruikt.
Tabel 3.9.5
Etiketteringselementen voor specifieke doelorgaantoxiciteit bij herhaalde blootstelling
Indeling | Categorie 1 | Categorie 2
GHS-pictogrammen | [image: image] | [image: image]
Signaalwoord | Gevaarlijk | Waarschuwing
Gevarenaanduiding | H372: Veroorzaakt schade aan organen (of alle betrokken organen vermelden indien bekend) bij langdurige of herhaalde blootstelling (blootstellingsroute vermelden indien overtuigend bewezen is dat het gevaar bij andere blootstellingsroutes niet aanwezig is). | H373: Kan schade aan organen (of alle betrokken organen vermelden indien bekend) veroorzaken bij langdurige of herhaalde blootstelling (blootstellingsroute vermelden indien overtuigend bewezen is dat het gevaar bij andere blootstellingsroutes niet aanwezig is).
Voorzorgsmaatregelen i.v.m. reactie | P260 P264 P270 | P260
Voorzorgsmaatregelen i.v.m. reactie | P314 | P314
```

### eu-clp-regulation-1272-2008 p-b2b3ae4700b06d86d9453d8a (context by lk-17b71e96-c16a-48b3-b01c-56bcad552a66)

```text
P305 + P351 + P338 | BIJ CONTACT MET DE OGEN: voorzichtig afspoelen met water gedurende een aantal minuten; contactlenzen verwijderen, indien mogelijk; blijven spoelen. | Huidcorrosie (afdeling 3.2) | 1, 1A, 1B, 1C
Ernstig oogletsel/oogirritatie (afdeling 3.3) | 1
Oogirritatie (afdeling 3.3) | 2
▼M12 —————
▼M19
P370 + P380 + P375 | In geval van brand: evacueren. Op afstand blussen in verband met ontploffingsgevaar. | Ontplofbare stoffen (afdeling 2.1) | Subklasse 1.4 | — voor ontplofbare stoffen van subklasse 1.4 (compatibiliteitsgroep S) in transportverpakking
Ongevoelig gemaakte ontplofbare stoffen (afdeling 2.17) | 1, 2, 3
P371 + P380 + P375 | In geval van grote brand en grote hoeveelheden: evacueren. Op afstand blussen in verband met ontploffingsgevaar. | Oxiderende vloeistoffen (afdeling 2.13) | 1
Oxiderende vaste stoffen (afdeling 2.14) | 1
Ongevoelig gemaakte ontplofbare stoffen (afdeling 2.17) | 4
▼M12
P370 + P372 + P380 + P373 | In geval van brand: ontploffingsgevaar. Evacueren. NIET blussen wanneer het vuur de ontplofbare stoffen bereikt | Ontplofbare stoffen (afdeling 2.1) | Instabiele ontplofbare stoffen en subklassen 1.1, 1.2, 1.3 en 1.5
Subklasse 1.4 | — met uitzondering van ontplofbare stoffen van subklasse 1.4 (compatibiliteitsgroep S) in transportverpakking.
Zelfontledende stoffen en mengsels (afdeling 2.8) | Type A
Organische peroxiden (afdeling 2.15) | Type A
P370 + P380 + P375 + [P378] | In geval van brand: evacueren. Op afstand blussen in verband met ontploffingsgevaar. [Blussen met …]. | Zelfontledende stoffen en mengsels (afdeling 2.8) | Type B | — de tekst tussen vierkante haakjes moet gebruikt worden indien water het risico vergroot. …De fabrikant/leverancier moet geschikte middelen specificeren.
Organische peroxiden (afdeling 2.15) | Type B
▼B
Tabel 6.4
Voorzorgsmaatregelen i.v.m. opslag
```

### eu-clp-regulation-1272-2008 p-8f547678badd7ce05d5b20e1 (context by lk-20ad863f-3b73-4493-9c52-a9c2cceaf21a)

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

### eu-clp-regulation-1272-2008 p-448cc3f543ca53a8d02bfbe8 (cited by lk-20ad863f-3b73-4493-9c52-a9c2cceaf21a)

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

### eu-clp-regulation-1272-2008 p-930f6f0e953276d4233783d4 (context by lk-20ad863f-3b73-4493-9c52-a9c2cceaf21a)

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

### eu-clp-regulation-1272-2008 p-417778be035ac2f740483f60 (context by lk-4a22d2bf-4e6b-421b-8c6c-048f36a7ecbe)

```text
| EN | To avoid risks to human health and the environment, comply with the instructions for use.
| FR | Respectez les instructions d’utilisation pour éviter les risques pour la santé humaine et l’environnement.
| GA | Chun contúirtí do shláinte an duine agus don timpeallacht a sheachaint, clóigh leis na treoracha maidir le húsáid.
▼M5
| HR | Da bi se izbjegli rizici za zdravlje ljudi i okoliš, treba se pridržavati uputa za uporabu.
▼B
| IT | Per evitare rischi per la salute umana e per l'ambiente, seguire le istruzioni per l'uso.
| LT | Siekiant išvengti neigiamo poveikio žmonių sveikatai ir aplinkai, laikytis naudojimo instrukcijų.
| LV | Lai izvairītos no riska cilvēku veselībai un videi, ievērojiet lietošanas pamācību.
| HU | Az emberi egészség és a környezet veszélyeztetésének elkerülése érdekében be kell tartani a használati utasítás előírásait.
| MT | Biex jiġu evitati r-riskji għal saħħet il-bniedem u għall-ambjent, ħares l-istruzzjonijiet dwar l-użu.
| NL | Volg de gebruiksaanwijzing om gevaar voor de menselijke gezondheid en het milieu te voorkomen.
| PL | W celu uniknięcia zagrożeń dla zdrowia ludzi i środowiska, należy stosować się do instrukcji użycia.
| PT | Para evitar riscos para a saúde humana e para o ambiente, respeitar as instruções de utilização.
| RO | Pentru a evita riscurile pentru sănătatea umană și mediul înconjurător, respectați instrucțiunile de utilizare.
| SK | Dodržiavajte návod na používanie, aby ste zabránili vzniku rizík pre ľudské zdravie a životné prostredie.
| SL | Da bi se izognili tveganjem za ljudi in okolje, ravnajte v skladu z navodili za uporabo.
| FI | Noudata käyttöohjeita ihmisen terveydelle ja ympäristölle aiheutuvien vaarojen välttämiseksi.
| SV | För att undvika risker för människors hälsa och för miljön, följ bruksanvisningen.
BIJLAGE IV
```

### eu-clp-regulation-1272-2008 p-d888a7efaf28becda4cd1329 (cited by lk-4a22d2bf-4e6b-421b-8c6c-048f36a7ecbe)

```text
LIJST VAN VOORZORGSMAATREGELEN
▼M19
In deze bijlage wordt een matrix uiteengezet met daarin de aanbevolen veiligheidsaanbevelingen voor elke gevarenklasse en gevarencategorie per type veiligheidsaanbeveling. De matrix dient als leidraad om passende veiligheidsaanbevelingen te kiezen en bevat elementen voor alle categorieën veiligheidsaanbeveling. Alle specifieke elementen die verband houden met een bepaalde gevarenklasse, moeten worden gebruikt. Daarnaast worden zo nodig ook algemene, niet aan een specifieke gevarenklasse of -categorie verbonden veiligheidsaanbevelingen gebruikt.
Om bij de toepassing van veiligheidsaanbevelingen voor flexibiliteit te zorgen, wordt het combineren of consolideren van veiligheidsaanbevelingen aanbevolen om op het etiket ruimte te sparen en de leesbaarheid te verhogen. De matrix en de tabellen in deel 1 van deze bijlage bevatten een aantal gecombineerde veiligheidsaanbevelingen. Dit zijn echter slechts voorbeelden; leveranciers mogen de teksten van veiligheidsaanbevelingen verder combineren en consolideren daar waar dit de helderheid en begrijpelijkheid van informatie op etiketten verhoogt, overeenkomstig artikel 22 en artikel 28, lid 3.
Niettegenstaande artikel 22 mag de tekst van veiligheidsaanbevelingen die voorkomen op etiketten en veiligheidsinformatiebladen, enigszins afwijken van de in deze bijlage uiteengezette tekst, mits dergelijke afwijkingen bevorderlijk zijn voor de communicatie van veiligheidsinformatie en het veiligheidsadvies niet wordt afgezwakt of in het gedrang komt. Hierbij zijn inbegrepen spellingsvarianten, synoniemen en andere equivalente termen die passend zijn in de regio waar het product wordt geleverd en gebruikt.
▼M4
In de veiligheidsaanbevelingen worden vierkante haakjes […] gebruikt om aan te geven dat de tekst daartussen niet altijd van toepassing is, en alleen in bepaalde omstandigheden moet worden gebruikt. In zulke gevallen worden de voorwaarden voor gebruik van de tekst in kolom 5 uiteengezet.
▼M12
Een schuine streep [/] in de tekst van een veiligheidsaanbeveling in de kolom (2) geeft aan dat tussen de door die schuine streep gescheiden woorden of woordgroepen moet worden gekozen overeenkomstig de aanwijzingen van kolom (5).
▼M4
Drie punten […] in de tekst van een veiligheidsaanbeveling in kolom 2 worden gebruikt om aan te geven dat details over de te verstrekken gegevens te vinden zijn in kolom 5.
▼M12
Wanneer in de tekst in kolom 5 is aangegeven dat een veiligheidsaanbeveling kan worden weggelaten indien er een andere veiligheidsaanbeveling is vermeld op het etiket, kan deze informatie worden gebruikt voor de selectie van veiligheidsaanbeveling overeenkomstig de artikelen 22 en 28.
▼B
1. Deel 1: criteria voor de keuze van voorzorgsmaatregelen
Tabel 6.1
Algemene voorzorgsmaatregelen
Code | Algemene voorzorgsmaatregelen | Gevarenklasse | Gevarencategorie | Voorwaarden voor gebruik
(1) | (2) | (3) | (4) | (5)
P101 | Bij het inwinnen van medisch advies de verpakking of het etiket meenemen. | naar gelang van het geval | | Consumentenproducten
```

### eu-clp-regulation-1272-2008 p-1b918ac944b9370e7e20fa24 (context by lk-4a22d2bf-4e6b-421b-8c6c-048f36a7ecbe)

```text
P102 | Buiten bereik van kinderen houden. | naar gelang van het geval | | Consumentenproducten
▼M19
P103 | Lees aandachtig en volg alle instructies op | naargelang van het geval | | Consumentenproducten — weglaten waar P202 wordt gebruikt
▼B
Tabel 6.2
Voorzorgsmaatregelen i.v.m. preventie
Code | Voorzorgsmaatregelen i.v.m. preventie | Gevarenklasse | Gevarencategorie | Voorwaarden voor gebruik
(1) | (2) | (3) | (4) | (5)
▼M19
P201 | Vóór gebruik speciale aanwijzingen raadplegen. | Ontplofbare stoffen (afdeling 2.1) | Instabiele ontplofbare stoffen
Mutageniteit in geslachtscellen (afdeling 3.5) | 1A, 1B, 2 | Consumentenproducten — weglaten waar P202 wordt gebruikt
Kankerverwekkendheid (afdeling 3.6) | 1A, 1B, 2
Voortplantingstoxiciteit (afdeling 3.7) | 1A, 1B, 2
Voortplantingstoxiciteit — effecten op of via lactatie (afdeling 3.7) | Aanvullende categorie
P202 | Pas gebruiken nadat u alle veiligheidsvoorschriften gelezen en begrepen heeft. | Ontvlambare gassen (afdeling 2.2) | A, B (chemisch instabiele gassen)
Mutageniteit in geslachtscellen (afdeling 3.5) | 1A, 1B, 2
Kankerverwekkendheid (afdeling 3.6) | 1A, 1B, 2
Voortplantingstoxiciteit (afdeling 3.7) | 1A, 1B, 2
Voortplantingstoxiciteit — effecten op of via lactatie (afdeling 3.7) | Aanvullende categorie
P210 | Verwijderd houden van warmte, hete oppervlakken, vonken, open vuur en andere ontstekingsbronnen. Niet roken. | Ontplofbare stoffen (afdeling 2.1) | Subklassen 1.1, 1.2, 1.3, 1.4, 1.5
```

### eu-clp-regulation-1272-2008 p-12d41c9d7b0c551719a8df73 (context by lk-6d65d548-e9d1-4f4b-9949-52982d766cdf)

```text
Vloeibaar gemaakt gas
Opgelost gas
P410 + P412 | Tegen zonlicht beschermen. Niet blootstellen aan temperaturen boven 50 °C/122 °F. | Aerosolen (afdeling 2.3) | 1, 2, 3 | De fabrikant/leverancier moet de juiste temperatuur-schaal gebruiken.
▼M12 —————
▼M2
Tabel 6.5
Voorzorgsmaatregelen i.v.m. verwijdering
Code | Voorzorgsmaatregelen i.v.m. verwijdering | Gevarenklasse | Gevarencategorie | Voorwaarden voor gebruik
(1) | (2) | (3) | (4) | (5)
▼M19
P501 | Inhoud/verpakking afvoeren naar … | Ontvlambare vloeistoffen (afdeling 2.6) | 1, 2, 3 | … overeenkomstig de plaatselijke/regionale/nationale/internationale voorschriften (specificeren). De fabrikant/leverancier moet specificeren of verwijderingsverplichtingen van toepassing zijn op inhoud, container of beide.
Zelfontledende stoffen en mengsels (afdeling 2.8) | Typen A, B, C, D, E, F
Stoffen en mengsels die in contact met water ontvlambare gassen ontwikkelen (afdeling 2.12) | 1, 2, 3
Oxiderende vloeistoffen (afdeling 2.13) | 1, 2, 3
Oxiderende vaste stoffen (afdeling 2.14) | 1, 2, 3
Organische peroxiden (afdeling 2.15) | Typen A, B, C, D, E, F
Ongevoelig gemaakte ontplofbare stoffen (afdeling 2.17) | 1, 2, 3, 4
Acute orale toxiciteit (afdeling 3.1) | 1, 2, 3, 4
Acute dermale toxiciteit (afdeling 3.1) | 1, 2, 3, 4
Acute toxiciteit bij inademing (afdeling 3.1) | 1, 2, 3
```

### eu-clp-regulation-1272-2008 p-408b56968f0120fe50c6f5b2 (context by lk-9ea5e1e2-be7c-4cb0-8d81-15f66df2d53a, lk-b264e19b-33b9-4eba-b1df-e99fc4a96276)

```text
P302 + P334 | BIJ CONTACT MET DE HUID: In koud water onderdompelen of nat verband aanbrengen. | Pyrofore vloeistoffen (afdeling 2.9) | 1
▼M4 —————
▼M4
P302 + P352 | BIJ CONTACT MET DE HUID: Met veel water/… wassen | Acute dermale toxiciteit (sectie 3.1) | 1, 2, 3, 4 | … De fabrikant/leverancier kan in voorkomend geval een reinigingsmiddel specificeren, of kan in uitzonderlijke gevallen een alternatief voorstellen wanneer water duidelijk ongeschikt is.
Huidirritatie (sectie 3.2) | 2
Huidsensibilisatie (sectie 3.4) | 1, 1A, 1B
▼M12 —————
▼M4
P304 + P340 | NA INADEMING: de persoon in de frisse lucht brengen en ervoor zorgen dat deze gemakkelijk kan ademen. | Acute toxiciteit bij inademing (sectie 3.1) | 1, 2, 3, 4
Huidcorrosie (sectie 3.2) | 1A, 1B, 1C
Sensibilisatie van de luchtwegen (sectie 3.4) | 1, 1A, 1B
Specifieke doelorgaantoxiciteit bij eenmalige blootstelling; irritatie van de luchtwegen (sectie 3.8) | 3
Specifieke doelorgaantoxiciteit bij eenmalige blootstelling; narcotische werking (sectie 3.8) | 3
▼M4 —————
▼M12 —————
▼B
P306 + P360 | NA MORSEN OP KLEDING: verontreinigde kleding en huid onmiddellijk met veel water afspoelen en pas daarna kleding uittrekken. | Oxiderende vloeistoffen (afdeling 2.13) | 1
Oxiderende vaste stoffen (afdeling 2.14) | 1
▼M4
P308 + P311 | NA (mogelijke) blootstelling: Een ANTIGIFCENTRUM/arts/… raadplegen. | Specifieke doelorgaantoxiciteit bij eenmalige blootstelling (sectie 3.8) | 1, 2 | … De fabrikant/leverancier moet een geschikte bron van spoedeisend medisch advies specificeren.
```

### eu-clp-regulation-1272-2008 p-991f0a8887b48f54dadb0b59 (cited by lk-9ea5e1e2-be7c-4cb0-8d81-15f66df2d53a)

```text
▼B
P308 + P313 | NA (mogelijke) blootstelling: een arts raadplegen. | Mutageniteit in geslachtscellen (afdeling 3.5) | 1A, 1B, 2
Kankerverwekkendheid (afdeling 3.6) | 1A, 1B, 2
Voortplantingstoxiciteit (afdeling 3.7) | 1A, 1B, 2
Voortplantingstoxiciteit — effecten op of via lactatie (afdeling 3.7) | Aanvullende categorie
▼M4 —————
▼M12
P332 + P313 | Bij huidirritatie: een arts raadplegen. | Huidirritatie (afdeling 3.2) | 2 | — mag weggelaten worden als P333 + P313 op het etiket staat.
▼M2
P333 + P313 | Bij huidirritatie of uitslag: een arts raadplegen. | Huidsensibilisatie (afdeling 3.4) | 1, 1A, 1B
▼M12
P336 + P315 | Bevroren lichaamsdelen met lauw water ontdooien. Niet wrijven. Onmiddellijk een arts raadplegen. | Gassen onder druk (afdeling 2.5) | Sterk gekoeld vloeibaar gas
▼M12 —————
▼B
P337 + P313 | Bij aanhoudende oogirritatie: een arts raadplegen. | Oogirritatie (afdeling 3.3) | 2
▼M4
P342 + P311 | Bij ademhalingssymptomen: Een ANTIGIFCENTRUM/arts/… raadplegen. | Sensibilisatie van de luchtwegen (sectie 3.4) | 1, 1A, 1B | … De fabrikant/leverancier moet een geschikte bron van spoedeisend medisch advies specificeren.
▼M4
P361 + P364 | Verontreinigde kleding onmiddellijk uittrekken en wassen alvorens deze opnieuw te gebruiken. | Acute dermale toxiciteit (sectie 3.1) | 1, 2, 3
P362 + P364 | Verontreinigde kleding uittrekken en wassen alvorens deze opnieuw te gebruiken. | Acute dermale toxiciteit (sectie 3.1) | 4
```

### eu-clp-regulation-1272-2008 p-258151f0bea1dd32bd5e8320 (context by lk-9ea5e1e2-be7c-4cb0-8d81-15f66df2d53a)

```text
Huidirritatie (sectie 3.2) | 2
Huidsensibilisatie (sectie 3.4) | 1, 1A, 1B
▼B
P370 + P376 | In geval van brand: het lek dichten als dat veilig gedaan kan worden. | Oxiderende gassen (afdeling 2.4) | 1
▼M12
P370 + P378 | In geval van brand: blussen met … | Ontvlambare vloeistoffen (afdeling 2.6) | 1, 2, 3 | — indien water het risico vergroot. … De fabrikant/leverancier moet geschikte middelen specificeren.
Ontvlambare vaste stoffen (afdeling 2.7) | 1, 2
Zelfontledende stoffen en mengsels (afdeling 2.8) | Typen C, D, E, F
Pyrofore vloeistoffen (afdeling 2.9) | 1
Pyrofore vaste stoffen (afdeling 2.10) | 1
Stoffen en mengsels die in contact met water ontvlambare gassen ontwikkelen (afdeling 2.12) | 1, 2, 3
Oxiderende vloeistoffen (afdeling 2.13) | 1, 2, 3
Oxiderende vaste stoffen (afdeling 2.14) | 1, 2, 3
Organische peroxiden (afdeling 2.15) | Typen C, D, E, F
▼M12
P301 + P330 + P331 | NA INSLIKKEN: de mond spoelen. GEEN braken opwekken. | Huidcorrosie (afdeling 3.2) | 1, 1A, 1B, 1C
P302 + P335 + P334 | BIJ CONTACT MET DE HUID: losse deeltjes van de huid afvegen. In koud water onderdompelen [of nat verband aanbrengen]. | Pyrofore vaste stoffen (afdeling 2.10) | 1 | — de tekst tussen vierkante haakjes moet gebruikt worden voor pyrofore vaste stoffen
Stoffen en mengsels die in contact met water ontvlambare gassen ontwikkelen (afdeling 2.12) | 1, 2 | — alleen „In koud water onderdompelen” gebruiken. De tekst tussen vierkante haakjes moet niet worden gebruikt.
P303 + P361 + P353 | BIJ CONTACT MET DE HUID (of het haar): verontreinigde kleding onmiddellijk uittrekken. Huid met water afspoelen [of afdouchen]. | Ontvlambare vloeistoffen (afdeling 2.6) | 1, 2, 3 | — de tekst tussen vierkante haakjes moet worden opgenomen wanneer de fabrikant/leverancier dit van toepassing acht voor de specifieke chemische stof.
Huidcorrosie (afdeling 3.2) | 1, 1A, 1B, 1C
```

### eu-clp-regulation-1272-2008 p-f0820b479ce8cfc03bd5bf42 (context by lk-b264e19b-33b9-4eba-b1df-e99fc4a96276)

```text
▼M19
P375 | Op afstand blussen in verband met ontploffingsgevaar. | Ontplofbare stoffen (afdeling 2.1) | Subklasse 1.4 | — voor ontplofbare stoffen van subklasse 1.4 (compatibiliteitsgroep S) in transportverpakking.
Zelfontledende stoffen en mengsels (afdeling 2.8) | Type B
Oxiderende vloeistoffen (afdeling 2.13) | 1
Oxiderende vaste stoffen (afdeling 2.14) | 1
Organische peroxiden (afdeling 2.15) | Type B
Ongevoelig gemaakte ontplofbare stoffen (afdeling 2.17) | 1, 2, 3, 4
▼B
P376 | Het lek dichten als dat veilig gedaan kan worden. | Oxiderende gassen (afdeling 2.4) | 1
▼M19
P377 | Brand door lekkend gas: niet blussen, tenzij het lek veilig gedicht kan worden. | Ontvlambare gassen (afdeling 2.2) | 1A, 1B, 2
▼M12
P378 | Blussen met … | Ontvlambare vloeistoffen (afdeling 2.6) | 1, 2, 3 | — indien water het risico vergroot …De fabrikant/leverancier moet geschikte middelen specificeren
Ontvlambare vaste stoffen (afdeling 2.7) | 1, 2
Zelfontledende stoffen en mengsels (afdeling 2.8) | Typen B, C, D, E, F
Pyrofore vloeistoffen (afdeling 2.9) | 1
Pyrofore vaste stoffen (afdeling 2.10) | 1
Stoffen en mengsels die in contact met water ontvlambare gassen ontwikkelen (afdeling 2.12) | 1, 2, 3
Oxiderende vloeistoffen (afdeling 2.13) | 1, 2, 3
Oxiderende vaste stoffen (afdeling 2.14) | 1, 2, 3
```

### eu-clp-regulation-1272-2008 p-f7e8df47803097d7a4dbd92c (cited by lk-b264e19b-33b9-4eba-b1df-e99fc4a96276)

```text
Organische peroxiden (afdeling 2.15) | Typen B, C, D, E, F
▼M19
P380 | Evacueren. | Ontplofbare stoffen (afdeling 2.1) | Instabiele ontplofbare stoffen en subklassen 1.1, 1.2, 1.3, 1.4, 1.5
Zelfontledende stoffen en mengsels (afdeling 2.8) | Typen A, B
Oxiderende vloeistoffen (afdeling 2.13) | 1
Oxiderende vaste stoffen (afdeling 2.14) | 1
Organische peroxiden (afdeling 2.15) | Typen A, B
Ongevoelig gemaakte ontplofbare stoffen (afdeling 2.17) | 1, 2, 3, 4
P381 | In geval van lekkage alle ontstekingsbronnen wegnemen. | Ontvlambare gassen (afdeling 2.2) | 1A, 1B, 2
▼B
P390 | Gelekte/gemorste stof opnemen om materiële schade te vermijden. | Voor metalen bijtend (afdeling 2.16) | 1
P391 | Gelekte/gemorste stof opruimen. | Gevaar voor het aquatisch milieu — acuut aquatisch gevaar (afdeling 4.1) | 1
Gevaar voor het aquatisch milieu — ►M2 aquatisch gevaar op lange termijn (afdeling 4.1) ◄ | 1, 2
▼M4
P301 + P310 | NA INSLIKKEN: Onmiddellijk een ANTIGIFCENTRUM/arts/… raadplegen. | Acute orale toxiciteit (sectie 3.1) | 1, 2, 3 | … De fabrikant/leverancier moet een geschikte bron van spoedeisend medisch advies specificeren.
Aspiratiegevaar (sectie 3.10) | 1
▼M19
P301 + P312 | NA INSLIKKEN: bij onwel voelen een ANTIGIFCENTRUM/arts/…raadplegen. | Acute orale toxiciteit (afdeling 3.1) | 4 | De fabrikant/leverancier moet een geschikte bron van spoedeisend medisch advies specificeren
▼M12 —————
▼M12
```

### eu-clp-regulation-1272-2008 p-6a5e88047de7e6da52a8fab3 (context by lk-d33fdc41-e535-4aeb-98c4-a136046b1908)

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

### eu-clp-regulation-1272-2008 p-20a09a9fee64c7c5c3456f6c (cited by lk-d33fdc41-e535-4aeb-98c4-a136046b1908)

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

### eu-clp-regulation-1272-2008 p-d520f30170dc33374bf3e302 (context by lk-d33fdc41-e535-4aeb-98c4-a136046b1908)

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

### eu-clp-regulation-1272-2008 p-cea07afca17f0c50500d3a31 (context by lk-d58a4a10-6b93-4c85-a8d4-5ec852de4f0f)

```text
Tabel 3.8.4.
Etiketteringselementen voor specifieke doelorgaantoxiciteit na eenmalige blootstelling
Indeling | Categorie 1 | Categorie 2 | Categorie 3
GHS-pictogrammen | [image: image] | [image: image] | [image: image]
Signaalwoord | Gevaar | Waarschuwing | Waarschuwing
Gevarenaanduiding | H370: Veroorzaakt schade aan organen (of alle betrokken organen vermelden indien bekend) (blootstellingsroute vermelden indien overtuigend bewezen is dat het gevaar bij andere blootstellingsroutes niet aanwezig is) | H371: Kan schade aan organen (of alle betrokken organen vermelden indien bekend) veroorzaken (blootstellingsroute vermelden indien overtuigend bewezen is dat het gevaar bij andere blootstellingsroutes niet aanwezig is) | H335: Kan irritatie van de luchtwegen veroorzaken, of H336: Kan slaperigheid of duizeligheid veroorzaken
Veiligheidsaanbevelingen i.v.m. preventie | P260 P264 P270 | P260 P264 P270 | P261 P271
Veiligheidsaanbevelingen i.v.m. reactie | P308 + P311 P321 | P308 + P311 | P304 + P340 P312
Veiligheidsaanbevelingen i.v.m. opslag | P405 | P405 | P403 + P233 P405
Veiligheidsaanbevelingen i.v.m. verwijdering | P501 | P501 | P501
▼B
3.9. Specifieke doelorgaantoxiciteit bij herhaalde blootstelling
3.9.1. Definities en algemene bepalingen
▼M19
3.9.1.1. Onder „specifieke doelorgaantoxiciteit bij herhaalde blootstelling” wordt verstaan specifieke toxische effecten op doelorganen die zich voordoen na herhaalde blootstelling aan een stof of mengsel. Hieronder vallen alle significante gezondheidseffecten die lichaamsfuncties kunnen aantasten, ongeacht of zij al dan niet omkeerbaar zijn en onmiddellijk en/of vertraagd optreden. Andere specifieke toxische effecten die specifiek behandeld zijn in de afdelingen 3.1 tot en met 3.8 en afdeling 3.10, vallen hier echter niet onder.
▼B
3.9.1.2. Indeling voor doelorgaantoxiciteit bij herhaalde blootstelling betekent dat een stof ►M2 of mengsel ◄ toxisch is voor specifieke doelorganen en derhalve bij blootgestelde mensen schadelijke gezondheidseffecten kan veroorzaken.
3.9.1.3. Onder deze schadelijke gezondheidseffecten vallen consistente, identificeerbare toxische effecten bij mensen, of toxicologisch significante, voor de gezondheid van de mens relevante verandering bij proefdieren die de functie of de morfologie van een weefsel of orgaan hebben aangetast of ernstige biochemische of hematologische veranderingen bij het organisme hebben veroorzaakt.
3.9.1.4. Bij de beoordeling wordt niet alleen rekening gehouden met significante veranderingen in één orgaan of biologisch systeem, maar ook met minder specifieke veranderingen van minder ernstige aard in verscheidene organen.
3.9.1.5. Specifieke doelorgaantoxiciteit kan optreden bij elke voor mensen relevante route, dat wil zeggen met name orale of dermale blootstelling of inademing.
```

### eu-clp-regulation-1272-2008 p-c1c902b8579efc06c042f9b6 (cited by lk-d58a4a10-6b93-4c85-a8d4-5ec852de4f0f, lk-d58a4a11-6b93-4c85-a8d4-5ec852de4f10)

```text
3.9.1.6. Niet-letale toxische effecten die na eenmalige blootstelling zijn waargenomen, worden ingedeeld overeenkomstig punt 3.8 (Specifieke doelorgaantoxiciteit bij eenmalige blootstelling) en vallen niet onder punt 3.9.
3.9.2. Indelingscriteria voor stoffen
3.9.2.1. Stoffen worden voor specifieke doelorgaantoxiciteit bij herhaalde blootstelling ingedeeld op basis van de bewijskracht van alle beschikbare gegevens (zie punt 1.1.1), waarbij gebruik wordt gemaakt van de mening van deskundigen en van de aanbevolen richtwaarden, die rekening houden met de blootstellingsduur en de dosis/concentratie waarbij de effecten optreden (zie punt 3.9.2.9), en worden afhankelijk van de aard en de ernst van de waargenomen effecten in een van beide categorieën ondergebracht (zie tabel 3.9.1).
Tabel 3.9.1
Categorieën voor specifieke doelorgaantoxiciteit bij herhaalde blootstelling
Categorieën | Criteria
Categorie 1 | Stoffen die significante toxiciteit bij mensen hebben veroorzaakt of waarvan op grond van dierproefgegevens kan worden verondersteld dat zij significante toxiciteit bij mensen kunnen veroorzaken bij herhaalde blootstelling. Stoffen worden in categorie 1 voor doelorgaantoxiciteit bij herhaalde blootstelling ingedeeld op basis van: — betrouwbare gegevens van goede kwaliteit over gevallen bij mensen of afkomstig van epidemiologische studies; of — waarnemingen in passende dierproeven waaruit blijkt dat zich, over het algemeen bij lage blootstellingsconcentraties, significante en/of ernstige toxische effecten voordeden die voor de gezondheid van de mens van belang zijn. Hieronder worden richtwaarden voor doses/concentraties gegeven die bij het bepalen van de bewijskracht kunnen worden gebruikt (zie punt 3.9.2.9).
categorie 2 | Stoffen waarvan op grond van dierproefgegevens kan worden verondersteld dat zij schadelijk kunnen zijn voor de gezondheid van de mens bij herhaalde blootstelling. Stoffen worden in categorie 2 voor doelorgaantoxiciteit bij herhaalde blootstelling ingedeeld op basis van waarnemingen in passende dierproeven waaruit blijkt dat zich, over het algemeen bij matige blootstellingsconcentraties, significante toxische effecten voordeden die voor de gezondheid van de mens van belang zijn. Hieronder worden richtwaarden voor doses/concentraties gegeven om de indeling te vergemakkelijken (zie punt 3.9.2.9). In uitzonderlijke gevallen kunnen ook gegevens bij de mens worden gebruikt om een stof in categorie 2 in te delen (zie punt 3.9.2.6).
Noot:
Geprobeerd wordt te bepalen welk doelorgaan primair wordt aangetast en de stof dienovereenkomstig in te delen, bijvoorbeeld als levertoxische of neurotoxische stof. De gegevens worden nauwgezet geëvalueerd en zo mogelijk worden neveneffecten buitengesloten (zo kan een levertoxische stof neveneffecten in het zenuwstelsel of het maagdarmstelsel veroorzaken).
3.9.2.2. Vastgesteld wordt langs welke blootstellingsroute(s) de ingedeelde stof schade veroorzaakt.
3.9.2.3. De indeling vindt plaats op basis van de bewijskracht van alle beschikbare gegevens, waarbij gebruik wordt gemaakt van de mening van deskundigen (zie punt 1.1.1) en de onderstaande richtsnoeren.
3.9.2.4. Van alle gegevens, waaronder gegevens over incidenten bij mensen, epidemiologische studies en dierproeven, wordt de bewijskracht bepaald (zie punt 1.1.1) om toxische effecten op specifieke doelorganen te onderbouwen die indeling noodzakelijk maken. Deze gegevens worden ontleend aan het aanzienlijke toxicologische gegevensbestand dat de industrie in de loop der jaren heeft opgebouwd. De evaluatie wordt gebaseerd op alle bestaande gegevens, met inbegrip van collegiaal getoetste gepubliceerde studies en aanvullende aanvaardbare gegevens.
3.9.2.5. De informatie die voor de evaluatie van de specifieke doelorgaantoxiciteit nodig is, betreft herhaalde blootstelling van mensen (bv. thuis, op het werk of via het milieu) of is afkomstig van dierproeven. De standaarddierproeven bij ratten of muizen die deze informatie opleveren, zijn studies met een duur van 28 dagen, 90 dagen of de volledige levensduur (maximaal 2 jaar), die hematologisch, klinisch-chemisch en gedetailleerd macro- en microscopisch onderzoek omvatten, waarmee de toxische effecten op de doelweefsels/-organen kunnen worden vastgesteld. Indien gegevens van op andere diersoorten uitgevoerde studies met herhaalde toediening beschikbaar zijn, worden die eveneens gebruikt. Andere studies met langdurige blootstelling, bijvoorbeeld in verband met kankerverwekkendheid, neurotoxiciteit of voortplantingstoxiciteit, kunnen ook bewijzen van specifieke doelorgaantoxiciteit opleveren die bij de beoordeling van de indeling kunnen worden gebruikt.
3.9.2.6. In uitzonderlijke gevallen is het passend bepaalde stoffen waarvoor specifieke doelorgaantoxiciteit blijkt uit gegevens bij de mens, op basis van de mening van deskundigen in categorie 2 in te delen:
a) wanneer de bewijskracht van de gegevens bij de mens onvoldoende is voor indeling in categorie 1; en/of
b) op grond van de aard en ernst van de effecten.
Bij de indeling wordt geen rekening gehouden met de doses/concentraties bij mensen en de eventueel beschikbare dierproefgegevens moeten consistent zijn met de indeling in categorie 2. Met andere woorden, als tevens dierproefgegevens over de stof beschikbaar zijn die indeling in categorie 1 rechtvaardigen, wordt de stof in categorie 1 ingedeeld.
3.9.2.7. Effecten die de indeling voor specifieke doelorgaantoxiciteit bij herhaalde blootstelling kunnen ondersteunen
3.9.2.7.1. De indeling wordt ondersteund door betrouwbare bewijzen die aantonen dat herhaalde blootstelling aan de stof een consistent en identificeerbaar toxisch effect veroorzaakt.
```

### eu-clp-regulation-1272-2008 p-ab5f781be78079bdecd9f9d5 (cited by lk-d58a4a10-6b93-4c85-a8d4-5ec852de4f0f, lk-d58a4a11-6b93-4c85-a8d4-5ec852de4f10, lk-d58a4a12-6b93-4c85-a8d4-5ec852de4f11)

```text
3.9.2.7.2. De gegevens over ervaringen/incidenten bij mensen betreffen gewoonlijk uitsluitend meldingen van gezondheidsschade, die veelal geen uitsluitsel geven over de blootstellingsomstandigheden en minder gedetailleerde wetenschappelijke informatie opleveren dan correct uitgevoerde dierproeven.
3.9.2.7.3. Gegevens op basis van passende dierproeven kunnen veel meer details verschaffen op grond van klinische waarnemingen, hematologisch, klinisch-chemisch en macro- en microscopisch pathologisch onderzoek, waardoor veelal gevaren aan het licht kunnen komen die weliswaar niet levensbedreigend zijn, maar wel functieschade kunnen inhouden. Daarom moet bij de indeling rekening worden gehouden met alle beschikbare gegevens, alsmede met de relevantie voor de gezondheid vande mens, onder meer met de volgende toxische effecten bij mensen en/of dieren:
a) morbiditeit of sterfte als gevolg van herhaalde of langdurige blootstelling. Bij herhaalde blootstelling kan, ook bij relatief lage doses/concentraties, morbiditeit of sterfte optreden door bioaccumulatie van de stof of metabolieten ervan en/of doordat de maximale detoxificatiecapaciteit als gevolg van de herhaalde blootstelling aan de stof of metabolieten ervan wordt overschreden;
b) significante functieveranderingen in het centrale of perifere zenuwstelsel of andere orgaansystemen, waaronder verschijnselen van depressie van het centrale zenuwstelsel en effecten op de zintuigen (bv. gezichtsvermogen, gehoor en reukvermogen);
c) consistente en significante verslechteringen in de klinische biochemische, hematologische of urineparameters;
d) significante orgaanschade die wordt waargenomen bij autopsie en/of bij het daarop volgende microscopisch onderzoek;
e) multifocale of diffuse necrose, fibrose of granuloomvorming in vitale organen met regeneratief vermogen;
f) morfologische veranderingen die mogelijk omkeerbaar zijn maar duidelijk op een uitgesproken orgaanstoornis wijzen (bv. ernstige vervetting van de lever);
g) bewijzen voor aanzienlijke celdood (met inbegrip van celdegeneratie en vermindering van het aantal cellen) in vitale organen zonder regeneratief vermogen.
3.9.2.8. Effecten die de indeling voor specifieke doelorgaantoxiciteit bij herhaalde blootstelling niet kunnen ondersteunen
3.9.2.8.1. Erkend wordt dat effecten bij mensen en/of dieren kunnen worden waargenomen die geen indeling rechtvaardigen. Dergelijke effecten zijn onder meer:
a) klinische waarnemingen of kleine veranderingen in lichaamsgewichtstoename of voedsel- of waterverbruik, die toxicologische betekenis hebben maar op zichzelf niet wijzen op „significante” toxiciteit;
b) kleine veranderingen in de klinische biochemische, hematologische of urineparameters en/of tijdelijke effecten, wanneer de toxicologische betekenis van deze veranderingen of effecten twijfelachtig of minimaal is;
c) veranderingen in orgaangewicht zonder bewijzen voor orgaanstoornissen;
d) adaptieve responsen die niet toxicologisch relevant worden geacht;
e) door de stof veroorzaakte soortspecifieke toxiciteitsmechanismen, waarvan met redelijke zekerheid is aangetoond dat zij niet relevant zijn voor de gezondheid van de mens, kunnen indeling niet rechtvaardigen.
3.9.2.9. Richtwaarden om indeling op basis van dierproefgegevens te vergemakkelijken
3.9.2.9.1. Wanneer bij dierproeven uitsluitend wordt gekeken naar de waargenomen effecten, zonder rekening te houden met de duur van de experimentele blootstelling en de dosis/concentratie, wordt voorbijgegaan aan een toxicologisch basisbeginsel, namelijk dat alle stoffen in potentie toxisch zijn, en dat de toxiciteit een functie is van de dosis/concentratie en de blootstellingsduur. Bij de meeste dierproeven wordt gebruikgemaakt van een in de testrichtsnoeren vermelde bovengrens voor de dosis.
3.9.2.9.2. Om de beslissing over de indeling van een stof te vergemakkelijken, worden richtwaarden voor doses/concentraties gegeven die kunnen worden gebruikt bij de beoordeling van een dosis/concentratie waarbij significante gezondheidseffecten zijn waargenomen. De belangrijkste reden om dergelijke richtwaarden voor te stellen, is dat alle stoffen in potentie toxisch zijn, en dat er een redelijke dosis/concentratie moet zijn waarboven een zeker toxisch effect wordt erkend. Bovendien worden dierproeven met herhaalde blootstelling, om de testdoelstelling te optimaliseren, zodanig opgezet dat bij de hoogste dosis toxiciteit wordt waargenomen; de meeste studies zullen dus ten minste bij de hoogste dosis enige toxische effecten opleveren. Daarom moet niet alleen worden gekeken naar de waargenomen effecten, maar ook naar de dosis/concentratie waarbij de effecten zijn waargenomen en naar de relevantie van de effecten voor mensen.
3.9.2.9.3. Wanneer bij dierproeven significante toxische effecten zijn waargenomen die tot indeling van de stof kunnen leiden, kan een vergelijking van de duur van de experimentele blootstelling en de dosis/concentratie waarbij deze effecten zijn opgetreden met de voorgestelde richtwaarden nuttige informatie opleveren die de beslissing over de vraag of de stof moet worden ingedeeld kan vergemakkelijken (omdat de toxische effecten een gevolg zijn van de gevaarlijke eigenschap(pen) en tevens van blootstellingsduur en de dosis/concentratie).
```

### eu-clp-regulation-1272-2008 p-278f2f9bc1ffc1fc8aeb3b1c (context by lk-e69b5b09-7c94-4d96-b9e5-4fd963ef5008)

```text
Signaalwoord | Gevaar | Waarschuwing
Gevarenaanduiding | EUH380: Kan hormoonontregeling bij de mens veroorzaken | EUH381: Wordt ervan verdacht hormoonontregeling bij de mens te veroorzaken
Veiligheidsaanbevelingen i.v.m. preventie | P201 P202 P263 P280 | P201 P202 P263 P280
Veiligheidsaanbevelingen i.v.m. reactie | P308 + P313 | P308 + P313
Veiligheidsaanbeveling i.v.m. opslag | P405 | P405
Veiligheidsaanbeveling i.v.m. verwijdering | P501 | P501
3.11.4.2. Toepassing in de tijd voor stoffen
Uiterlijk vanaf 1 mei 2025 worden stoffen overeenkomstig punt 3.11.4.1 geëtiketteerd.
Stoffen die vóór 1 mei 2025 in de handel zijn gebracht, hoeven echter tot 1 november 2026 niet te worden geëtiketteerd overeenkomstig punt 3.11.4.1.
3.11.4.3. Toepassing in de tijd voor mengsels
Uiterlijk vanaf 1 mei 2026 worden mengsels overeenkomstig punt 3.11.4.1 geëtiketteerd.
Mengsels die vóór 1 mei 2026 in de handel zijn gebracht, hoeven echter tot 1 mei 2028 niet te worden geëtiketteerd overeenkomstig punt 3.11.4.1.
▼M2
4. DEEL 4: MILIEUGEVAREN
4.1. Gevaar voor het aquatisch milieu
4.1.1. Definities en algemene overwegingen
4.1.1.1. Definities
a) Onder „acute aquatische toxiciteit” wordt verstaan de intrinsieke eigenschap van een stof om bij korte aquatische blootstelling schade aan een waterorganisme te berokkenen.
b) Onder „ ►M12 (acuut) gevaar op korte termijn ◄ ” wordt met het oog op de indeling verstaan het gevaar van een stof of mengsel als gevolg van de acute toxiciteit daarvan voor een organisme bij korte aquatische blootstelling aan die stof of dat mengsel.
c) Onder de „beschikbaarheid” van een stof wordt verstaan de mate waarin de stof een oplosbare of afsplitsbare vorm krijgt. Voor metalen is dit de mate waarin het metaalion van de metaalverbinding (M°) zich van de rest van de verbinding (het molecuul) kan losmaken.
```

### eu-clp-regulation-1272-2008 p-a5da1ef971fb17cf8841a5d9 (cited by lk-e69b5b09-7c94-4d96-b9e5-4fd963ef5008, lk-e69b5b0a-7c94-4d96-b9e5-4fd963ef5009; excerpt; retrieve the complete passage with source.passages)

```text
[... 2613 characters before]
gelijkwaardig worden geacht. Bij de indeling wordt rekening gehouden met de beschikbare valide gegevens die met niet-standaardmethoden of zonder testmethoden zijn verkregen, mits deze aan de voorschriften van punt 1 van bijlage XI bij Verordening (EG) nr. 1907/2006 voldoen. In het algemeen worden toxiciteitsgegevens voor zowel zoetwaterdieren als zeedieren beschouwd als geschikt voor gebruik bij de indeling, op voorwaarde dat de gebruikte testmethoden gelijkwaardig zijn. Wanneer dergelijke gegevens niet beschikbaar zijn, wordt de indeling gebaseerd op de beste beschikbare gegevens. Zie ook deel 1 van deze bijlage.
4.1.1.3. Andere overwegingen
4.1.1.3.1. | Voor de milieugevaarindeling van stoffen en mengsels moet worden vastgesteld welke gevaren zij vormen voor het aquatisch milieu. ►M12 Het aquatisch milieu wordt beschouwd aan de hand van de in het water levende organismen en het aquatische ecosysteem waarvan zij deel uitmaken. Het (acute) gevaar op korte termijn en het (chronische) gevaar op lange termijn worden derhalve bepaald aan de hand van de aquatische toxiciteit van de stof of het mengsel, hoewel in voorkomend geval ook rekening wordt gehouden met nadere informatie over de afbraak en de bioaccumulatie. ◄
4.1.1.3.2. | Het indelingssysteem is van toepassing op alle stoffen en mengsels, maar het Europees Agentschap voor chemische stoffen heeft richtsnoeren gepubliceerd voor bijzondere gevallen (bijvoorbeeld metalen).
4.1.2. Indelingscriteria voor stoffen
4.1.2.1. | ►M12 Het indelingssysteem gaat ervan uit dat het intrinsieke gevaar voor aquatische organismen tot uiting komt in de acute en chronische toxiciteit van een stof. Voor het (chronisch) gevaar op lange termijn zijn aparte gevarencategorieën gedefinieerd die de ernst van het geconstateerde gevaar weergeven. ◄ Normaliter wordt bij de bepaling van de geschikte gevarencategorie(ën) de laagste van de beschikbare toxiciteitswaarden tussen en binnen de verschillende trofische niveaus (vissen, schaaldieren, algen/waterplanten) gebruikt. In bepaalde omstandigheden is het echter passend de bewijskracht van de beschikbare gegevens te bepalen.
4.1.2.2. | ►M12 Het basisindelingssysteem voor stoffen omvat één categorie voor (acuut) gevaar op korte termijn en drie categorieën voor (chronisch) gevaar op lange termijn. De categorieën voor (acuut) gevaar op korte termijn en (chronisch) gevaar op lange termijn worden onafhankelijk van elkaar toegepast. ◄
4.1.2.3. | ►M12 De indelingscriteria voor categorie 1 voor acute toxiciteit berusten uitsluitend op gegevens over de acute aquatische toxiciteit (EC50 of LC50). De criteria voor de indeling van een stof in de categorieën 1 tot en met 3 voor chronische toxiciteit behelzen een gefaseerde aanpak, waarbij in eerste instantie wordt nagegaan of de beschikbare informatie over de chronische toxiciteit een indeling voor (chronisch) gevaar op lange termijn rechtvaardigt. Bij ontbreken van adequate gegevens over de chronische toxiciteit worden twee soorten informatie in aanmerking genomen: gegevens over de acute aquatische toxiciteit en gegevens over de lotgevallen in het milieu (afbraak- en bioaccumulatiegegevens) 
[... 1300 characters after]
```

### eu-clp-regulation-1272-2008 p-862e6ed9177d66d9c0555b8c (cited by lk-e69b5b09-7c94-4d96-b9e5-4fd963ef5008, lk-e69b5b0a-7c94-4d96-b9e5-4fd963ef5009, lk-e69b5b0b-7c94-4d96-b9e5-4fd963ef500a; excerpt; retrieve the complete passage with source.passages)

```text
4.1.2.5. | Stoffen met acute toxiciteit lager dan 1 mg/l of met chronische toxiciteit lager dan 0,1 mg/l (als zij niet snel afbreekbaar zijn) of 0,01 mg/l (als zij snel afbreekbaar zijn) dragen als bestanddelen van een mengsel zelfs bij een lage concentratie bij tot de toxiciteit van het mengsel en bij de toepassing van de optelmethode wordt hieraan normaliter een groter gewicht toegekend (zie noot 1 bij tabel 4.1.0 en punt 4.1.3.5.5).
4.1.2.6. | De indelingscriteria voor de gevarenklasse „gevaar voor het aquatisch milieu” zijn samengevat in tabel 4.1.0. ▼M12 Tabel 4.1.0 Categorieën voor stoffen met gevaar voor het aquatisch milieu a) (Acuut) Aquatisch gevaar op korte termijn Categorie 1 voor acute toxiciteit: | (Noot 1) 96 uur-LC50 (voor vissen) | ≤ 1 mg/l en/of 48 uur-EC50 (voor schaaldieren) | ≤ 1 mg/l en/of 72 of 96 uur-ErC50 (voor algen of andere waterplanten) | ≤ 1 mg/l. | (Noot 2) b) (Chronisch) Aquatisch gevaar op lange termijn i) Niet snel afbreekbare stoffen (noot 3) waarvoor adequate gegevens over de chronische toxiciteit beschikbaar zijn Categorie 1 voor chronische toxiciteit: | (Noot 1) Chronische NOEC of ECx (voor schaaldieren) | ≤ 0,1 mg/l en/of Chronische NOEC of ECx (voor schaaldieren) | ≤ 0,1 mg/l en/of Chronische NOEC of ECx (voor algen of andere waterplanten) | ≤ 0,1 mg/l. Categorie 2 voor chronische toxiciteit: Chronische NOEC of ECx (voor vissen) | ≤ 1 mg/l en/of Chronische NOEC of ECx (voor schaaldieren) | ≤ 1 mg/l en/of Chronische NOEC of ECx (voor algen of andere waterplanten) | ≤ 1 mg/l. ii) Snel afbreekbare stoffen (noot 3) waarvoor adequate gegevens over de chronische toxiciteit beschikbaar zijn Categorie 1 voor chronische toxiciteit: | (Noot 1) Chronische NOEC of ECx (voor vissen) | ≤ 0,01 mg/l en/of Chronische NOEC of ECx (voor schaaldieren) | ≤ 0,01 mg/l en/of Chronische NOEC of ECx (voor algen of andere waterplanten) | ≤ 0,01 mg/l. Categorie 2 voor chronische toxiciteit: Chronische NOEC of ECx (voor vissen) | ≤ 0,1 mg/l en/of Chronische NOEC of ECx (voor schaaldieren) | ≤ 0,1 mg/l en/of Chroni
[... 33342 characters after]
```

### eu-clp-regulation-1272-2008 p-f041befdcb8b12069cfb8f0f (cited by lk-e69b5b0a-7c94-4d96-b9e5-4fd963ef5009, lk-e69b5b0b-7c94-4d96-b9e5-4fd963ef500a)

```text
a) „hormoonontregelaar”: een stof die of mengsel dat een of meer functies van het endocrien systeem wijzigt en bijgevolg in een intact organisme, zijn nageslacht, populaties of subpopulaties schadelijke effecten veroorzaakt;
b) „hormoonontregeling”: de wijziging van een of meer functies van het endocrien systeem als gevolg van een hormoonontregelaar;
c) „endocriene activiteit”: een interactie met het endocrien systeem die kan leiden tot een reactie van dat systeem, van doelorganen of doelweefsels, en die een stof of mengsel de mogelijkheid geeft een of meer functies van het endocrien systeem te wijzigen;
d) „schadelijk effect”: een verandering in de morfologie, fysiologie, groei, ontwikkeling, voortplanting of levensduur van een organisme, systeem, populatie of deelpopulatie die leidt tot een functiebeperking, een beperking van het vermogen om bijkomende belasting te compenseren of een grotere gevoeligheid voor andere factoren;
e) „biologisch plausibel verband”: de correlatie tussen een endocriene activiteit en een schadelijk effect, op basis van biologische processen, waarbij het bestaan van deze correlatie aannemelijk is op grond van de bestaande wetenschappelijke kennis.
4.2.1.2. Algemene overwegingen
▼C15
4.2.1.2.1. Stoffen en mengsels die voldoen aan de criteria voor hormoonontregelaars met gevolgen voor het milieu op basis van de in tabel 4.2.1 bedoelde gegevens worden beschouwd als bekende of veronderstelde hormoonontregelaars met gevolgen voor het milieu of als stoffen en mengsels die ervan verdacht worden hormoonontregeling met gevolgen voor het milieu te veroorzaken, tenzij er overtuigend bewijs is dat de vastgestelde schadelijke effecten niet relevant zijn op het niveau van de populatie of deelpopulatie.
▼M32
4.2.1.2.2. Gegevens die in aanmerking moeten worden genomen voor de indeling van stoffen overeenkomstig andere delen van deze bijlage, kunnen ook worden gebruikt voor de indeling van stoffen als hormoonontregelaar met gevolgen voor het milieu indien aan de criteria in dit deel is voldaan.
4.2.2. Indelingscriteria voor stoffen
4.2.2.1. Gevarencategorieën
Stoffen worden in een van de twee categorieën voor hormoonontregeling met gevolgen voor het milieu ingedeeld.
Tabel 4.2.1
Gevarencategorieën voor hormoonontregelaars met gevolgen voor het milieu
Categorieën | Criteria
CATEGORIE 1 | Bekende of veronderstelde hormoonontregelaars met gevolgen voor het milieu De indeling in categorie 1 moet grotendeels gestaafd zijn met ten minste een van de volgende soorten gegevens: a) gegevens met betrekking tot dieren; b) niet op dieren betrekking hebbende gegevens met een voorspellend vermogen dat gelijkwaardig is aan dat van de in punt a) bedoelde gegevens. Uit deze gegevens moet blijken dat de stof aan alle volgende criteria voldoet: a) endocriene activiteit; b) een schadelijk effect op een intact organisme of zijn nakomelingen of toekomstige generaties; c) een biologisch plausibel verband tussen de endocriene activiteit en het schadelijke effect. Wanneer er echter informatie is die twijfel doet rijzen omtrent de relevantie van de op het niveau van de populatie of deelpopulatie vastgestelde schadelijke effecten, kan indeling in categorie 2 passender zijn.
CATEGORIE 2 | ►C15 Stoffen die ervan verdacht worden hormoonontregeling met gevolgen voor het milieu te veroorzaken ◄ Een stof wordt in categorie 2 ingedeeld indien aan alle volgende criteria wordt voldaan: a) er zijn aanwijzingen voor: i. een endocriene activiteit, en ii. een schadelijk effect op een intact organisme of zijn nakomelingen of toekomstige generaties; b) de in punt a) bedoelde aanwijzingen zijn onvoldoende overtuigend om de stof in categorie 1 in te delen; c) er zijn aanwijzingen voor een biologisch plausibel verband tussen de endocriene activiteit en het schadelijke effect.
▼C15
Wanneer er overtuigend bewijs is dat de vastgestelde schadelijke effecten niet relevant zijn op het niveau van de populatie of deelpopulatie, wordt de stof niet als hormoonontregelaar met gevolgen voor het milieu beschouwd.
```

### eu-clp-regulation-1272-2008 p-acb5bec2599a66349782b492 (context by lk-e69b5b0b-7c94-4d96-b9e5-4fd963ef500a, lk-e69b5b0c-7c94-4d96-b9e5-4fd963ef500b)

```text
▼M32
4.2.2.2. Indelingsgrondslag
4.2.2.2.1. De indeling vindt plaats aan de hand van de hierboven vermelde toepasselijke criteria en een bepaling van de bewijskracht van elk van de criteria (zie punt 4.2.2.3) en van de bewijskracht van de totale hoeveelheid informatie (zie punt 1.1.1). De indeling als hormoonontregelaar met gevolgen voor het milieu is bedoeld om te worden gebruikt voor stoffen die een met hormonen samenhangend schadelijk effect op het niveau van de populatie of deelpopulatie veroorzaken of kunnen veroorzaken.
4.2.2.2.2. Schadelijke effecten die uitsluitend niet-specifieke gevolgen zijn van andere toxische effecten komen niet in aanmerking voor de identificatie van een stof als hormoonontregelaar met gevolgen voor het milieu.
4.2.2.3. Bewijskracht en de mening van deskundigen
4.2.2.3.1. De indeling als hormoonontregelaar met gevolgen voor het milieu vindt plaats op basis van een bepaling van de totale bewijskracht met behulp van de mening van deskundigen (zie punt 1.1.1). Dit betekent dat alle beschikbare informatie die relevant is voor de vaststelling van hormoonontregeling met gevolgen voor het milieu, naast elkaar wordt gelegd, bijvoorbeeld:
a) in-vivostudies of andere studies (bv. in vitro, in silico) die schadelijke effecten, endocriene activiteit of een biologisch plausibel verband bij dieren voorspellen;
b) gegevens over analoge stoffen waarop structuur-activiteitsrelaties (SAR) worden toegepast;
c) een mogelijk daarnaast op te nemen beoordeling van stoffen die chemisch verwant zijn aan de onderzochte stof (groepering, „read-across”), met name wanneer de hoeveelheid informatie over de stof beperkt is;
d) alle aanvullende relevante en aanvaardbare wetenschappelijke gegevens.
4.2.2.3.2. Bij de toepassing van de bepaling van de bewijskracht en de mening van deskundigen worden bij de in punt 4.2.2.3.1 bedoelde beoordeling van de wetenschappelijke gegevens met name alle volgende factoren in aanmerking genomen:
a) zowel positieve als negatieve resultaten;
b) de relevantie van de onderzoeksopzet voor de beoordeling van schadelijke effecten — ook op het niveau van de populatie of deelpopulatie — en voor de beoordeling van de endocriene activiteit;
c) de schadelijke effecten op de voortplanting en de groei of ontwikkeling alsook andere relevante schadelijke effecten die waarschijnlijk een impact op populaties of deelpopulaties hebben.
d) de kwaliteit en de consistentie van de gegevens, rekening houdend met het patroon en de samenhang van de resultaten binnen en tussen onderzoeken met een soortgelijke opzet, alsook met betrekking tot verschillende soorten;
e) het onderzoek naar de blootstellingsroute, de toxicokinetiek en het metabolisme;
f) het concept van de limietdosis (limietconcentratie) en de internationale richtsnoeren inzake aanbevolen maximale doses (concentraties) en betreffende de beoordeling van verstorende effecten van excessieve toxiciteit;
g) indien beschikbaar, adequate, betrouwbare en representatieve praktijk- of monitoringgegevens of resultaten van populatiemodellen.
4.2.2.3.3. Aan de hand van een bepaling van de bewijskracht wordt het verband tussen de endocriene activiteit en de schadelijke effecten vastgesteld op basis van de biologische plausibiliteit, die wordt bepaald in het licht van de beschikbare wetenschappelijke kennis. Het biologisch plausibele verband hoeft niet te worden aangetoond met stofspecifieke gegevens.
4.2.2.3.4. Met gebruikmaking van een bepaling van de bewijskracht wordt bij de beoordeling van de indeling van de stof als hormoonontregelaar met gevolgen voor het milieu overeenkomstig punt 4.2 rekening gehouden met gegevens die in aanmerking worden genomen voor de indeling van een stof als een hormoonontregelaar met gevolgen voor de menselijke gezondheid zoals bedoeld in punt 3.11.
```

### eu-clp-regulation-1272-2008 p-38ebcd2024b08b45db52df28 (cited by lk-e69b5b0c-7c94-4d96-b9e5-4fd963ef500b)

```text
4.2.2.4. Toepassing in de tijd
Uiterlijk vanaf 1 mei 2025 worden stoffen op grond van de criteria van de punten 4.2.2.1 tot en met 4.2.2.3 ingedeeld.
Stoffen die vóór 1 mei 2025 in de handel zijn gebracht, hoeven echter tot 1 november 2026 niet op grond van de criteria van de punten 4.2.2.1 tot en met 4.2.2.3 te worden ingedeeld.
4.2.3. Indelingscriteria voor mengsels
4.2.3.1. Indeling van mengsels wanneer gegevens over alle of sommige bestanddelen beschikbaar zijn
4.2.3.1.1. Een mengsel wordt als hormoonontregelaar met gevolgen voor het milieu ingedeeld als ten minste één bestanddeel als hormoonontregelaar met gevolgen voor het milieu, categorie 1 of 2, is ingedeeld en ten minste in een hoeveelheid van de toepasselijke in tabel 4.2.2 vermelde algemene concentratiegrens voor respectievelijk categorie 1 of categorie 2 in het mengsel aanwezig is.
Tabel 4.2.2.
Algemene concentratiegrenzen voor als hormoonontregelaar met gevolgen voor het milieu ingedeelde bestanddelen van een mengsel waarbij het mengsel wordt ingedeeld
Bestanddeel ingedeeld als: | Algemene concentratiegrenzen waarbij het mengsel wordt ingedeeld als:
Hormoonontregelaar met gevolgen voor het milieu, categorie 1 | Hormoonontregelaar met gevolgen voor het milieu, categorie 2
Hormoonontregelaar met gevolgen voor het milieu, categorie 1 | ≥ 0,1 %
Hormoonontregelaar met gevolgen voor het milieu, categorie 2 | | ≥ 1 % [Noot 1 ]
Noot: de concentratiegrenzen in deze tabel zijn van toepassing op vaste stoffen en vloeistoffen (gewichtspercent) alsmede op gassen (volumepercent).
Noot 1: Als een hormoonontregelaar met gevolgen voor het milieu van categorie 2 in een concentratie ≥ 0,1 % in het mengsel aanwezig is, dan moet op aanvraag een veiligheidsinformatieblad voor het mengsel beschikbaar zijn.
4.2.3.2. Indeling van mengsels wanneer gegevens over het mengsel als geheel beschikbaar zijn
4.2.3.2.1.
De indeling van mengsels wordt gebaseerd op de beschikbare testgegevens over de afzonderlijke bestanddelen van het mengsel, met gebruikmaking van de concentratiegrenzen voor de bestanddelen die als hormoonontregelaar met gevolgen voor het milieu zijn ingedeeld. Per geval kan worden overwogen testgegevens over het mengsel als geheel voor de indeling te gebruiken wanneer die een hormoonontregeling met gevolgen voor het milieu aantonen die niet uit de beoordeling op basis van de afzonderlijke bestanddelen blijkt. In dergelijke gevallen moet aangetoond zijn dat uit de testresultaten voor het mengsel als geheel een conclusie kan worden getrokken, rekening houdend met de dosis (concentratie) en andere factoren zoals duur, waarnemingen, gevoeligheid en statistische analyses van de testsystemen. Passende documentatie die de indeling onderbouwt, wordt bewaard en op verzoek ter beschikking gesteld om te worden bestudeerd.
4.2.3.3. Indeling van mengsels wanneer geen gegevens over het mengsel als geheel beschikbaar zijn: extrapolatieprincipes
4.2.3.3.1. Wanneer het mengsel zelf niet op hormoonontregeling met gevolgen voor het milieu is getest, maar wel voldoende gegevens over de afzonderlijke bestanddelen en over soortgelijke geteste mengsels beschikbaar zijn (waarvoor punt 4.2.3.2.1 geldt) om de gevaren van het mengsel adequaat te typeren, worden die gegevens gebruikt overeenkomstig de extrapolatiebeginselen in punt 1.1.3.
4.2.3.4. Toepassing in de tijd
```

### eu-clp-regulation-1272-2008 p-9c950b060ede42e4f8eccea9 (context by lk-e69b5b0c-7c94-4d96-b9e5-4fd963ef500b)

```text
Uiterlijk vanaf 1 mei 2026 worden mengsels op grond van de criteria van de punten 4.2.3.1 tot en met 4.2.3.3 ingedeeld.
Mengsels die vóór 1 mei 2026 in de handel zijn gebracht, hoeven echter tot 1 mei 2028 niet op grond van de criteria van de punten 4.2.3.1, 4.2.3.2 en 4.2.3.3 te worden ingedeeld.
4.2.4. Voorlichting over de gevaren
4.2.4.1. Voor stoffen en mengsels die aan de criteria voor indeling in deze gevarenklasse (Hormoonontregeling met gevolgen voor het milieu) voldoen, worden de in tabel 4.2.3 vermelde etiketteringselementen gebruikt.
Tabel 4.2.3
Etiketteringselementen voor hormoonontregeling met gevolgen voor het milieu
Indeling | Categorie 1 | Categorie 2
Symbool/pictogram
Signaalwoord | Gevaar | Waarschuwing
Gevarenaanduiding | EUH430: Kan hormoonontregeling in het milieu veroorzaken | EUH431: Wordt ervan verdacht hormoonontregeling in het milieu te veroorzaken
Veiligheidsaanbevelingen i.v.m. preventie | P201 P202 P273 | P201 P202 P273
Veiligheidsaanbevelingen i.v.m. reactie | P391 | P391
Veiligheidsaanbeveling i.v.m. opslag | P405 | P405
Veiligheidsaanbeveling i.v.m. verwijdering | P501 | P501
4.2.4.2. Toepassing in de tijd voor stoffen
Uiterlijk vanaf 1 mei 2025 worden stoffen overeenkomstig punt 4.2.4.1 geëtiketteerd.
Stoffen die vóór 1 mei 2025 in de handel zijn gebracht, hoeven echter tot 1 november 2026 niet te worden geëtiketteerd overeenkomstig punt 4.2.4.1.
4.2.4.3. Toepassing in de tijd voor mengsels
Uiterlijk vanaf 1 mei 2026 worden mengsels overeenkomstig punt 4.2.4.1 geëtiketteerd.
Mengsels die vóór 1 mei 2026 in de handel zijn gebracht, hoeven echter tot 1 mei 2028 niet te worden geëtiketteerd overeenkomstig punt 4.2.4.1.
```

### eu-clp-regulation-1272-2008 p-ac73333b91d61249bc65f767 (context by lk-e69b5b0e-7c94-4d96-b9e5-4fd963ef500d)

```text
4.3. Persistente, bioaccumulerende en toxische of zeer persistente, zeer bioaccumulerende eigenschappen
4.3.1. Definities en algemene overwegingen
4.3.1.1. Voor de toepassing van punt 4.3 wordt verstaan onder:
„PBT”: een persistente, bioaccumulerende en toxische stof die of een persistent, bioaccumulerend en toxisch mengsel dat voldoet aan de indelingscriteria van punt 4.3.2.1;
„zPzB”: een zeer persistente en zeer bioaccumulerende stof die of een zeer persistent en zeer bioaccumulerend mengsel dat voldoet aan de indelingscriteria van punt 4.3.2.2.
4.3.1.2. De gevarenklasse „persistente, bioaccumulerende en toxische of zeer persistente, zeer bioaccumulerende eigenschappen” wordt onderverdeeld in:
— PBT-eigenschappen en
— zPzB-eigenschappen.
4.3.2. Indelingscriteria voor stoffen
4.3.2.1. Indelingscriteria voor PBT
Een stof wordt als PBT-stof beschouwd wanneer zij aan de persistentie-, bioaccumulatie- en toxiciteitscriteria van de punten 4.3.2.1.1 tot en met 4.3.2.1.3 voldoet, en overeenkomstig punt 4.3.2.3 is beoordeeld.
4.3.2.1.1. Persistentie
Een stof wordt geacht te voldoen aan het persistentiecriterium (P) wanneer aan een van de volgende voorwaarden is voldaan:
a) de halfwaardetijd in zeewater is langer dan 60 dagen;
b) de halfwaardetijd in zoet of estuarien water is langer dan 40 dagen;
c) de halfwaardetijd in marien sediment is langer dan 180 dagen;
d) de halfwaardetijd in zoetwatersediment of sediment van estuaria is langer dan 120 dagen;
e) de halfwaardetijd in de bodem is langer dan 120 dagen.
4.3.2.1.2. Bioaccumulatie
Een stof wordt geacht te voldoen aan het bioaccumulatiecriterium (B) wanneer de bioconcentratiefactor bij aquatische soorten groter is dan 2 000 .
```

### eu-clp-regulation-1272-2008 p-6a2c87f1cfec80310d85acbf (cited by lk-e69b5b0e-7c94-4d96-b9e5-4fd963ef500d, lk-e69b5b0f-7c94-4d96-b9e5-4fd963ef500e)

```text
4.3.2.1.3. Toxiciteit
Een stof wordt geacht te voldoen aan het toxiciteitscriterium (T) in een van de volgende situaties:
a) de langetermijn-NOEC (no-observed-effect concentration, concentratie waarbij geen effect meer wordt waargenomen) of ECx (bv. EC10) voor mariene of zoetwaterorganismen is lager dan 0,01 mg/l;
b) de stof voldoet aan de criteria voor indeling als kankerverwekkend (categorie 1A of 1B), mutageen in geslachtscellen (categorie 1A of 1B) of giftig voor de voortplanting (categorie 1A, 1B of 2) overeenkomstig punt 3.5, 3.6 of 3.7;
c) er zijn andere aanwijzingen voor chronische toxiciteit, doordat de stof voldoet aan de criteria voor de indeling „specifieke doelorgaantoxiciteit bij herhaalde blootstelling” (STOT RE, categorie 1 of 2) overeenkomstig punt 3.9;
d) de stof voldoet aan de criteria voor indeling als hormoonontregelaar (categorie 1) met gevolgen voor de mens of het milieu overeenkomstig punt 3.11 of 4.2.
4.3.2.2. Indelingscriteria voor zPzB
Een stof wordt als zPzB-stof beschouwd wanneer zij aan de persistentie- en bioaccumulatiecriteria van de punten 4.3.2.2.1 en 4.3.2.2.2 voldoet, en overeenkomstig punt 4.3.2.3 is beoordeeld.
4.3.2.2.1. Persistentie
Een stof wordt geacht te voldoen aan het criterium „zeer persistent” (P) wanneer aan een van de volgende voorwaarden is voldaan:
a) de halfwaardetijd in zeewater, zoet water of estuarien water is langer dan 60 dagen;
b) de halfwaardetijd in marien sediment, zoetwatersediment of sediment van estuaria is langer dan 180 dagen;
c) de halfwaardetijd in de bodem is langer dan 180 dagen.
4.3.2.2.2. Bioaccumulatie
Een stof wordt geacht te voldoen aan het criterium „zeer bioaccumulerend” (zB) wanneer de bioconcentratiefactor bij aquatische soorten groter is dan 5 000 .
4.3.2.3. Indelingsgrondslag
Voor de indeling van PBT-stoffen en zPzB-stoffen wordt de bewijskracht bepaald met behulp van de mening van deskundigen, door alle relevante en beschikbare informatie in punt 4.3.2.3 te vergelijken met de in de punten 4.3.2.1 en 4.3.2.2 bedoelde criteria. Die bewijskracht wordt in het bijzonder bepaald indien de in de punten 4.3.2.1 en 4.3.2.2 bedoelde criteria niet rechtstreeks op de beschikbare informatie kunnen worden toegepast.
De informatie die gebruikt wordt bij de beoordeling van de PBT/zPzB-eigenschappen moet gebaseerd zijn op onder relevante omstandigheden verkregen gegevens.
Bij de identificatie dient ook rekening te worden gehouden met de PBT/zPzB-eigenschappen van relevante bestanddelen, additieven of onzuiverheden en relevante omzettings- of afbraakproducten van een stof.
Deze gevarenklasse (Persistente, bioaccumulerende en toxische (PBT) of zeer persistente, zeer bioaccumulerende (zPzB) eigenschappen) is van toepassing op alle organische stoffen, met inbegrip van organometalen.
```

### eu-clp-regulation-1272-2008 p-e6c80efbabc198c2f7866e5e (cited by lk-e69b5b0e-7c94-4d96-b9e5-4fd963ef500d, lk-e69b5b0f-7c94-4d96-b9e5-4fd963ef500e)

```text
De in de punten 4.3.2.3.1, 4.3.2.3.2 en 4.3.2.3.3 beschreven informatie wordt in aanmerking genomen voor de beoordeling van de P-, zP-, B-, zB- en T-eigenschappen.
4.3.2.3.1. Beoordeling van P- of zP-eigenschappen:
Voor de beoordeling van P- of zP-eigenschappen moet de volgende informatie in aanmerking worden genomen:
a) resultaten van simulatietesten voor de afbraak in oppervlaktewater;
b) resultaten van simulatietesten voor de afbraak in de bodem;
c) resultaten van simulatietesten voor de afbraak in sediment;
d) andere informatie, zoals informatie uit veldonderzoek of monitoringonderzoek, mits de geschiktheid en betrouwbaarheid ervan redelijkerwijze kunnen worden aangetoond.
4.3.2.3.2. Beoordeling van B- of zB-eigenschappen:
Voor de beoordeling van B- of zB-eigenschappen moet de volgende informatie in aanmerking worden genomen:
a) resultaten van een bioconcentratie- of bioaccumulatieonderzoek aan aquatische soorten;
b) andere informatie over het bioaccumulatiepotentieel, mits de geschiktheid en betrouwbaarheid ervan redelijkerwijze kunnen worden aangetoond, zoals:
i) resultaten van een bioaccumulatieonderzoek aan terrestrische soorten;
ii) gegevens uit wetenschappelijke analyses van menselijke lichaamsvochten of weefsels, zoals bloed, melk of vet;
iii) detectie van een verhoogd niveau in biota, met name in bedreigde diersoorten of in kwetsbare populaties of deelpopulaties, vergeleken met het niveau in het omringende milieu;
iv) resultaten van een onderzoek naar de chronische toxiciteit bij dieren;
v) beoordeling van het toxicokinetisch gedrag van de stof;
c) informatie over het vermogen van de stof tot biomagnificatie in de voedselketen, voor zover mogelijk uitgedrukt door biomagnificatiefactoren of trofische magnificatiefactoren.
4.3.2.3.3. Beoordeling van T-eigenschappen:
Voor de beoordeling van T-eigenschappen moet de volgende informatie in aanmerking worden genomen:
a) resultaten van onderzoek naar toxiciteit op lange termijn bij ongewervelde waterdieren;
```

### eu-clp-regulation-1272-2008 p-2c73b5170e639d03bb43644d (context by lk-e69b5b0f-7c94-4d96-b9e5-4fd963ef500e, lk-e69b5b10-7c94-4d96-b9e5-4fd963ef500f)

```text
b) resultaten van onderzoek naar toxiciteit op lange termijn bij vissen;
c) resultaten van groeiremmingsonderzoek bij algen of waterplanten;
d) of de stof al dan niet voldoet aan de criteria voor indeling als kankerverwekkend, categorie 1A of 1B (toegekende gevarenaanduidingen: H350 of H350i), mutageen in geslachtscellen, categorie 1A of 1B (toegekende gevarenaanduiding: H340), giftig voor de voortplanting, categorie 1A, 1B of 2 (toegekende gevarenaanduidingen: H360, H360F, H360D, H360FD, H360Fd, H360fD, H361, H361f, H361d of H361fd), of specifieke doelorgaantoxiciteit bij herhaalde blootstelling, categorie 1 of 2 (toegekende gevarenaanduidingen: H372 of H373);
e) of de stof al dan niet voldoet aan de criteria voor indeling als hormoonontregelaar (categorie 1) met gevolgen voor de menselijke gezondheid of het milieu (toegekende gevarenaanduidingen: EUH380 of EUH430);
f) resultaten van onderzoek naar toxiciteit op lange termijn bij terrestrische organismen; ongewervelde dieren en planten;
g) resultaten van onderzoek naar toxiciteit op lange termijn bij organismen in het sediment;
h) resultaten van onderzoek naar toxiciteit op lange termijn of giftigheid voor de voortplanting bij vogels;
i) andere informatie, mits de geschiktheid en betrouwbaarheid ervan redelijkerwijze kunnen worden aangetoond.
4.3.2.4. Bewijskracht en de mening van deskundigen
4.3.2.4.1. Bij de toepassing van de bepaling van de bewijskracht met behulp van de mening van deskundigen, zoals bedoeld in punt 1.1.1, worden alle beschikbare relevante wetenschappelijke gegevens tezamen genomen, zoals:
a) in-vivostudies of andere studies (bv. in vitro, in silico);
b) informatie afkomstig uit de categoriebenadering (groepering, „read-across”);
c) gegevens van analoge stoffen waarop structuur-activiteitsrelaties (SAR) worden toegepast, en die informatie verschaffen over P-, zP-, B-, zB- en T-eigenschappen;
d) resultaten van monitoring en modellering;
e) ervaringen bij mensen, zoals beroepsgegevens en gegevens uit ongevallendatabanken;
f) epidemiologische en klinische studies;
g) goed gedocumenteerde casusverslagen, collegiaal getoetste gepubliceerde studies en waarnemingen;
h) alle aanvullende aanvaardbare gegevens.
Aan de kwaliteit en de consistentie van de gegevens wordt een passend gewicht toegekend. Bij de bepaling van de bewijskracht worden alle beschikbare resultaten, ongeacht de conclusies waartoe deze afzonderlijk kunnen leiden, meegenomen.
4.3.2.4.2. Bij de toepassing van de bepaling van de bewijskracht wordt, naast de in de punten 4.3.2.3.1, 4.3.2.3.2 en 4.3.2.3.3 bedoelde informatie, de volgende informatie in aanmerking genomen als onderdeel van de wetenschappelijke beoordeling van de informatie die relevant is voor de P-, zP-, B-, zB- en T-eigenschappen:
```

### eu-clp-regulation-1272-2008 p-6897d85eed5ceb3f05afce46 (cited by lk-e69b5b10-7c94-4d96-b9e5-4fd963ef500f)

```text
a) indicatie van P- of zP-eigenschappen:
i) resultaten van testen op gemakkelijke biologische afbreekbaarheid;
ii) resultaten van andere screeningtesten voor afbraak (bv. de „enhanced ready test”, testen voor intrinsieke biologische afbreekbaarheid);
iii) resultaten van goed ontwikkelde en betrouwbare (Q)SAR-modellen voor biodegradatie;
iv) andere informatie, mits de geschiktheid en betrouwbaarheid ervan redelijkerwijze kunnen worden aangetoond;
b) indicatie van B- of zB-eigenschappen:
i) de verdelingscoëfficiënt octanol/water, proefondervindelijk bepaald of geraamd aan de hand van goed ontwikkelde en betrouwbare (Q)SAR-modellen;
ii) andere informatie, mits de geschiktheid en betrouwbaarheid ervan redelijkerwijze kunnen worden aangetoond;
c) indicatie van T-eigenschappen:
i) aquatische toxiciteit op korte termijn (bv. resultaten van onderzoek naar acute toxiciteit bij ongewervelde dieren, algen of waterplanten of vissen, in-vitro-onderzoek naar acute toxiciteit met viscellijn);
ii) andere informatie, mits de geschiktheid en betrouwbaarheid ervan redelijkerwijze kunnen worden aangetoond;
4.3.2.5. Toepassing in de tijd
Uiterlijk vanaf 1 mei 2025 worden stoffen op grond van de criteria van de punten 4.3.2.1 tot en met 4.3.2.4 ingedeeld.
Stoffen die vóór 1 mei 2025 in de handel zijn gebracht, hoeven echter tot 1 november 2026 niet op grond van de criteria van de punten 4.3.2.1 tot en met 4.3.2.4 te worden ingedeeld.
4.3.3. Indelingscriteria voor mengsels
4.3.3.1. Een mengsel wordt respectievelijk als PBT of zPzB ingedeeld als ten minste één bestanddeel in het mengsel is ingedeeld als respectievelijk PBT of zPzB en ten minste in een hoeveelheid aanwezig is die overeenstemt met 0,1 gewichtsprocent.
4.3.3.2. Toepassing in de tijd
Uiterlijk vanaf 1 mei 2026 worden mengsels op grond van de criteria van punt 4.3.3.1 ingedeeld.
Mengsels die vóór 1 mei 2026 in de handel zijn gebracht, hoeven echter tot 1 mei 2028 niet op grond van de criteria van punt 4.3.3.1 te worden ingedeeld.
4.3.4. Voorlichting over de gevaren
```

### eu-clp-regulation-1272-2008 p-c068a7f1465d4125135a13c5 (context by lk-e69b5b10-7c94-4d96-b9e5-4fd963ef500f)

```text
4.3.4.1. Voor stoffen en mengsels die aan de criteria voor indeling in deze gevarenklasse voldoen, worden de in tabel 4.3.1 vermelde etiketteringselementen gebruikt.
Tabel 4.3.1
Etiketteringselementen voor PBT- en zPzB-eigenschappen
| PBT | zPzB
Symbool/pictogram
Signaalwoord | Gevaar | Gevaar
Gevarenaanduiding | ►C15 EUH440: Accumulatie in het milieu en levende organismen, met inbegrip van mensen ◄ | ►C15 EUH441: Sterke accumulatie in het milieu en levende organismen, met inbegrip van mensen ◄
Veiligheidsaanbevelingen i.v.m. preventie | P201 P202 P273 | P201 P202 P273
Veiligheidsaanbevelingen i.v.m. reactie | P391 | P391
Veiligheidsaanbeveling i.v.m. verwijdering | P501 | P501
4.3.4.2. Toepassing in de tijd voor stoffen
Uiterlijk vanaf 1 mei 2025 worden stoffen overeenkomstig punt 4.3.4.1 geëtiketteerd.
Stoffen die vóór 1 mei 2025 in de handel zijn gebracht, hoeven echter tot 1 november 2026 niet te worden geëtiketteerd overeenkomstig punt 4.3.4.1.
4.3.4.3. Toepassing in de tijd voor mengsels
Uiterlijk vanaf 1 mei 2026 worden mengsels overeenkomstig punt 4.3.4.1 geëtiketteerd.
Mengsels die vóór 1 mei 2026 in de handel zijn gebracht, hoeven echter tot 1 mei 2028 niet te worden geëtiketteerd overeenkomstig punt 4.3.4.1.
4.4. Persistente, mobiele en toxische of zeer persistente, zeer mobiele eigenschappen
4.4.1. Definities en algemene overwegingen
4.4.1.1. Voor de toepassing van punt 4.4 wordt verstaan onder:
„PMT”: een persistente, mobiele en toxische stof die of een persistent, mobiel en toxisch mengsel dat voldoet aan de indelingscriteria van punt 4.4.2.1;
```

### eu-clp-regulation-1272-2008 p-7e29e119da830b4f9823cda8 (context by lk-e69b5b12-7c94-4d96-b9e5-4fd963ef5011)

```text
„zPzM”: een zeer persistente en zeer mobiele stof die of een zeer persistent en zeer mobiel mengsel dat voldoet aan de indelingscriteria van punt 4.4.2.2;
„log Koc ”: de briggse logaritme van de verdelingscoëfficiënt organische koolstof/water (d.w.z. Koc).
4.4.1.2. De gevarenklasse „persistente, mobiele en toxische of zeer persistente, zeer mobiele eigenschappen” wordt onderverdeeld in:
— PMT-eigenschappen en
— zPzM-eigenschappen.
4.4.2. Indelingscriteria voor stoffen
4.4.2.1. Indelingscriteria voor PMT
Een stof wordt als PMT-stof beschouwd wanneer zij aan de persistentie-, mobiliteits- en toxiciteitscriteria van de punten 4.4.2.1.1, 4.4.2.1.2 en 4.4.2.1.3 voldoet, en overeenkomstig punt 4.4.2.3 is beoordeeld.
4.4.2.1.1. Persistentie
Een stof wordt geacht te voldoen aan het persistentiecriterium (P) in een van de volgende situaties:
a) de halfwaardetijd in zeewater is langer dan 60 dagen;
b) de halfwaardetijd in zoet of estuarien water is langer dan 40 dagen;
c) de halfwaardetijd in marien sediment is langer dan 180 dagen;
d) de halfwaardetijd in zoetwatersediment of sediment van estuaria is langer dan 120 dagen;
e) de halfwaardetijd in de bodem is langer dan 120 dagen.
4.4.2.1.2. Mobiliteit
Een stof wordt geacht te voldoen aan het mobiliteitscriterium (M) wanneer log Koc lager is dan 3. Voor een ioniseerbare stof wordt geacht aan het mobiliteitscriterium te zijn voldaan wanneer de laagste log Koc-waarde bij een pH-waarde tussen 4 en 9 lager is dan 3.
4.4.2.1.3. Toxiciteit
Een stof wordt geacht te voldoen aan het toxiciteitscriterium (T) in een van de volgende situaties:
a) de langetermijn-NOEC (no-observed-effect concentration, concentratie waarbij geen effect meer wordt waargenomen) of ECx (bv. EC10) voor mariene of zoetwaterorganismen is lager dan 0,01 mg/l;
```

### eu-clp-regulation-1272-2008 p-eea41afa63e161e93c088b21 (cited by lk-e69b5b12-7c94-4d96-b9e5-4fd963ef5011, lk-e69b5b13-7c94-4d96-b9e5-4fd963ef5012)

```text
b) de stof voldoet aan de criteria voor indeling als kankerverwekkend (categorie 1A of 1B), mutageen in geslachtscellen (categorie 1A of 1B) of giftig voor de voortplanting (categorie 1A, 1B of 2) overeenkomstig punt 3.5, 3.6 of 3.7;
c) er zijn andere aanwijzingen van chronische toxiciteit, doordat de stof voldoet aan de criteria voor de indeling „specifieke doelorgaantoxiciteit bij herhaalde blootstelling” (STOT RE, categorie 1 of 2) overeenkomstig punt 3.9;
d) de stof voldoet aan de criteria voor indeling als hormoonontregelaar (categorie 1) met gevolgen voor de menselijke gezondheid of het milieu overeenkomstig punt 3.11 of 4.2.
4.4.2.2. Indelingscriteria voor zPzM
Een stof wordt als zPzM-stof beschouwd wanneer zij aan de persistentie- en mobiliteitscriteria van de punten 4.4.2.2.1 en 4.4.2.2.2 voldoet, en overeenkomstig punt 4.4.2.3 is beoordeeld.
4.4.2.2.1. Persistentie
Een stof wordt geacht te voldoen aan het criterium „zeer persistent” (zP) in een van de volgende situaties:
a) de halfwaardetijd in zeewater, zoet water of estuarien water is langer dan 60 dagen;
b) de halfwaardetijd in marien sediment, zoetwatersediment of sediment van estuaria is langer dan 180 dagen;
c) de halfwaardetijd in de bodem is langer dan 180 dagen.
4.4.2.2.2. Mobiliteit
Een stof wordt geacht te voldoen aan het criterium „zeer mobiel” (zM) wanneer log Koc lager is dan 2. Voor een ioniseerbare stof wordt geacht aan het mobiliteitscriterium te zijn voldaan wanneer de laagste log Koc-waarde bij een pH-waarde tussen 4 en 9 lager is dan 2.
4.4.2.3. Indelingsgrondslag
Voor de indeling van PMT-stoffen en zPzM-stoffen wordt de bewijskracht bepaald met behulp van de mening van deskundigen, door alle relevante en beschikbare informatie in punt 4.4.2.3 te vergelijken met de in de punten 4.4.2.1 en 4.4.2.2 bedoelde criteria. Die bewijskracht wordt in het bijzonder bepaald indien de in de punten 4.4.2.1 en 4.4.2.2 bedoelde criteria niet rechtstreeks op de beschikbare informatie kunnen worden toegepast.
De informatie die gebruikt wordt bij de beoordeling van de PMT/zPzM-eigenschappen moet gebaseerd zijn op onder relevante omstandigheden verkregen gegevens.
Bij de identificatie dient ook rekening te worden gehouden met de PMT/zPzM-eigenschappen van relevante bestanddelen, additieven of onzuiverheden en relevante omzettings- of afbraakproducten van een stof.
Deze gevarenklasse (PMT- en zPzM-eigenschappen) is van toepassing op alle organische stoffen, met inbegrip van organometalen.
De in de punten 4.4.2.3.1, 4.4.2.3.2 en 4.4.2.3.3 beschreven informatie wordt in aanmerking genomen voor de beoordeling van de P-, zP-, M-, zM- en T-eigenschappen.
4.4.2.3.1. Beoordeling van P- of zP-eigenschappen:
Voor de beoordeling van P- of zP-eigenschappen moet de volgende informatie in aanmerking worden genomen:
```

### eu-clp-regulation-1272-2008 p-9a2093f126e25ee3f4e59ff0 (cited by lk-e69b5b12-7c94-4d96-b9e5-4fd963ef5011, lk-e69b5b13-7c94-4d96-b9e5-4fd963ef5012)

```text
a) resultaten van simulatietesten voor de afbraak in oppervlaktewater;
b) resultaten van simulatietesten voor de afbraak in de bodem;
c) resultaten van simulatietesten voor de afbraak in sediment;
d) andere informatie, zoals informatie uit veldonderzoek of monitoringonderzoek, mits de geschiktheid en betrouwbaarheid ervan redelijkerwijze kunnen worden aangetoond.
4.4.2.3.2. Beoordeling van M- of zM-eigenschappen:
Voor de beoordeling van M- of zM-eigenschappen moet de volgende informatie in aanmerking worden genomen:
a) resultaten van adsorptie-/desorptietesten;
b) andere informatie, zoals informatie uit onderzoek naar uitspoeling of modellerings- of monitoringonderzoek, mits de geschiktheid en betrouwbaarheid ervan redelijkerwijze kunnen worden aangetoond.
4.4.2.3.3. Beoordeling van T-eigenschappen:
Voor de beoordeling van T-eigenschappen moet de volgende informatie in aanmerking worden genomen:
a) resultaten van onderzoek naar toxiciteit op lange termijn bij ongewervelde waterdieren;
b) resultaten van onderzoek naar toxiciteit op lange termijn bij vissen;
c) resultaten van groeiremmingsonderzoek bij algen of waterplanten;
d) of de stof al dan niet voldoet aan de criteria voor indeling als kankerverwekkend, categorie 1A of 1B (toegekende gevarenaanduidingen: H350 of H350i), mutageen in geslachtscellen, categorie 1A of 1B (toegekende gevarenaanduiding: H340), giftig voor de voortplanting, categorie 1A, 1B of 2 (toegekende gevarenaanduidingen: H360, H360F, H360D, H360FD, H360Fd, H360fD, H361, H361f, H361d of H361fd), of specifieke doelorgaantoxiciteit bij herhaalde blootstelling, categorie 1 of 2 (toegekende gevarenaanduidingen: H372 of H373);
e) of de stof al dan niet voldoet aan de criteria voor indeling als hormoonontregelaar (categorie 1) met gevolgen voor de menselijke gezondheid of het milieu (toegekende gevarenaanduidingen: EUH380 of EUH430);
f) resultaten van onderzoek naar toxiciteit op lange termijn bij terrestrische organismen; ongewervelde dieren en planten;
g) resultaten van onderzoek naar toxiciteit op lange termijn bij organismen in het sediment;
h) resultaten van onderzoek naar toxiciteit op lange termijn of giftigheid voor de voortplanting bij vogels;
i) andere informatie, mits de geschiktheid en betrouwbaarheid ervan redelijkerwijze kunnen worden aangetoond.
4.4.2.4. Bewijskracht en de mening van deskundigen
```

### eu-clp-regulation-1272-2008 p-7dad0d12521d48082e2d49d8 (context by lk-e69b5b13-7c94-4d96-b9e5-4fd963ef5012)

```text
4.4.2.4.1. Bij de toepassing van de bepaling van de bewijskracht met behulp van de mening van deskundigen, zoals bedoeld in punt 1.1.1, worden alle beschikbare relevante wetenschappelijke gegevens tezamen genomen, zoals:
a) in-vivostudies of andere studies (bv. in vitro, in silico);
b) informatie afkomstig uit de categoriebenadering (groepering, „read-across”);
c) gegevens van analoge stoffen waarop structuur-activiteitsrelaties (SAR) worden toegepast, en die informatie verschaffen over P-, zP-, M-, zM- en T-eigenschappen;
d) resultaten van monitoring en modellering;
e) ervaringen bij mensen, zoals beroepsgegevens en gegevens uit ongevallendatabanken;
f) epidemiologische en klinische studies;
g) goed gedocumenteerde casusverslagen, collegiaal getoetste gepubliceerde studies en waarnemingen;
h) alle aanvullende aanvaardbare gegevens.
Aan de kwaliteit en de consistentie van de gegevens wordt een passend gewicht toegekend. Bij de bepaling van de bewijskracht worden alle beschikbare resultaten, ongeacht de conclusies waartoe deze afzonderlijk kunnen leiden, meegenomen.
4.4.2.4.2. Bij de toepassing van de bepaling van de bewijskracht wordt, naast de in de punten 4.4.2.3.1, 4.4.2.3.2 en 4.4.2.3.3 bedoelde informatie, de volgende informatie in aanmerking genomen als onderdeel van de wetenschappelijke beoordeling van de informatie die relevant is voor de P-, zP-, M-, zM- en T-eigenschappen:
a) indicatie van P- of zP-eigenschappen:
i) resultaten van testen op gemakkelijke biologische afbreekbaarheid;
ii) resultaten van andere screeningtesten voor afbraak (bv. de „enhanced ready test”, testen voor intrinsieke biologische afbreekbaarheid);
iii) resultaten van goed ontwikkelde en betrouwbare (Q)SAR-modellen voor biodegradatie;
iv) andere informatie, mits de geschiktheid en betrouwbaarheid ervan redelijkerwijze kunnen worden aangetoond;
b) informatie die relevant is voor de M- of zM-eigenschappen:
i) de verdelingscoëfficiënt organische koolstof/water (Koc), geraamd aan de hand van goed ontwikkelde en betrouwbare (Q)SAR-modellen;
ii) andere informatie, mits de geschiktheid en betrouwbaarheid ervan redelijkerwijze kunnen worden aangetoond;
c) informatie die relevant is voor de T-eigenschappen:
```

### eu-clp-regulation-1272-2008 p-b859f2b7816a2246894d8802 (context by lk-e69b5b1b-7c94-4d96-b9e5-4fd963ef501a)

```text
Op het etiket van mengsels die niet als gevaarlijk zijn ingedeeld maar die de volgende stoffen bevatten:
▼M2
— ≥ 0,1 % of meer van een stof die is ingedeeld als huidallergeen van categorie 1 of 1B, inhalatieallergeen van categorie 1 of 1B of kankerverwekkende stof van categorie 2, of
— ≥ 0,01 % of meer van een stof die is ingedeeld als huidallergeen van categorie 1A of inhalatieallergeen van categorie 1A, of
▼M19
— ≥ een tiende van de specifieke concentratiegrens voor een stof die is ingedeeld als huidallergeen of inhalatieallergeen met een specifieke concentratiegrens, of
▼B
— 0,1 % of meer van een stof die is ingedeeld als giftig voor de voortplanting van categorie 1A, 1B of 2, of voor effecten op of via lactatie; of
— een of meer stoffen in een afzonderlijke concentratie van ≥ 1 gewichtsprocent voor niet-gasvormige mengsels en van ≥ 0,2 volumeprocent voor gasvormige mengsels die
— zijn ingedeeld wegens andere gevaren voor de gezondheid of het milieu; of
— waarvoor in de Gemeenschap grenswaarden voor beroepsmatige blootstelling zijn vastgesteld.
▼M32
— ≥ 0,1 % of meer van een stof die is ingedeeld als hormoonontregelaar met gevolgen voor de menselijke gezondheid van categorie 2; of
— ≥ 0,1 % of meer van een stof die is ingedeeld als hormoonontregelaar met gevolgen voor het milieu van categorie 2.
▼B
wordt de volgende vermelding aangebracht:
EUH210 — „Veiligheidsinformatieblad op verzoek verkrijgbaar”.
2.11. Aerosolen
Opgemerkt zij dat aerosolen ook onderworpen zijn aan de bepalingen voor het kenmerken overeenkomstig punt 2.2 en punt 2.3 van de bijlage bij Richtlijn 75/324/EEG.
▼M22
```

### eu-clp-regulation-1272-2008 p-422e63348700ece691271dbb (cited by lk-e69b5b1b-7c94-4d96-b9e5-4fd963ef501a, lk-e69b5b1c-7c94-4d96-b9e5-4fd963ef501b)

```text
2.12. Mengsels die titaandioxide bevatten
Op het etiket van de verpakking van vloeibare mengsels die 1 % of meer titaandioxidedeeltjes met een aerodynamische diameter van 10 μm of minder bevatten, wordt de volgende vermelding aangebracht:
EUH211: “Let op! Bij verneveling kunnen gevaarlijke inhaleerbare druppels worden gevormd. Spuitnevel niet inademen.”
Op het etiket van de verpakking van vaste mengsels die 1 % of meer titaandioxide bevatten, wordt de volgende vermelding aangebracht:
EUH212: “Let op! Bij gebruik kunnen gevaarlijke inhaleerbare stofdeeltjes worden gevormd. Stof niet inademen.”
Bovendien moet op het etiket van de verpakking van vloeibare en vaste mengsels die niet voor het grote publiek bestemd zijn en die niet als gevaarlijk zijn ingedeeld en geëtiketteerd zijn met EUH211 of EUH212 de vermelding EUH210 worden aangebracht.
▼B
3. DEEL 3: SPECIALE VERPAKKINGSVOORSCHRIFTEN
3.1. Voorschriften voor kinderveilige sluitingen
3.1.1. Verpakkingen die van een kinderveilige sluiting voorzien moeten zijn
3.1.1.1. Verpakkingen van welke inhoud ook die een stof of een mengsel bevatten die voor het grote publiek bestemd zijn en ingedeeld zijn voor acute toxiciteit van de categorieën 1 t/m 3, STOT bij eenmalige blootstelling van categorie 1, STOT bij herhaalde blootstelling van categorie 1 of huidcorrosie van categorie 1, worden van een kinderveilige sluiting voorzien.
3.1.1.2. Verpakkingen van welke inhoud ook die een stof of een mengsel bevatten die voor het grote publiek bestemd zijn en die aspiratiegevaar opleveren en zijn ingedeeld overeenkomstig bijlage I, punt 3.10.2 en 3.10.3, en geëtiketteerd overeenkomstig bijlage I, deel 3, punt 3.10.4.1, met uitzondering van stoffen en mengsels die in een spuitbus of in een houder met een vaste verstuiver in de handel worden gebracht, worden voorzien van een kinderveilige sluiting.
3.1.1.3. Als in een stof of een mengsel een of meer van de hieronder genoemde stoffen voorkomen in een concentratie gelijk aan of groter dan de voor elke stof vermelde maximumconcentratie, en deze stof of dit mengsel voor het grote publiek bestemd is, wordt de verpakking, van welke inhoud ook, van een kinderveilige sluiting voorzien.
Nr. | Identificatie van de stof | Maximumconcentratie
CAS-nr. | Naam | EG-nr.
1 | 67-56-1 | methanol | 200-659-6 | ≥ 3 %
2 | 75-09-2 | dichloormethaan | 200-838-9 | ≥ 1 %
3.1.2. Hersluitbare verpakkingen
Kinderveilige sluitingen van hersluitbare verpakkingen moeten voldoen aan EN ISO-norm 8317, zoals gewijzigd, inzake „Kinderveilige verpakkingen — Eisen en beproevingsmethoden ten aanzien van hersluitbare verpakkingen”, vastgesteld door het Europees Comité voor Normalisatie (CEN) en de Internationale Organisatie voor Normalisatie (ISO).
3.1.3. Niet-hersluitbare verpakkingen
```

### eu-clp-regulation-1272-2008 p-6b8ea47cc88403690847a9d8 (cited by lk-e69b5b1b-7c94-4d96-b9e5-4fd963ef501a, lk-e69b5b1c-7c94-4d96-b9e5-4fd963ef501b, lk-e69b5b1d-7c94-4d96-b9e5-4fd963ef501c)

```text
Kinderveilige sluitingen van niet-hersluitbare verpakkingen moeten voldoen aan CEN-norm EN-862, zoals gewijzigd, inzake „Verpakkingen — Kinderveilige verpakkingen — Eisen en beproevingsmethoden ten aanzien van niet-hersluitbare verpakkingen voor niet-farmaceutische producten”, vastgesteld door het Europees Comité voor Normalisatie (CEN).
3.1.4. Opmerkingen
3.1.4.1. Alleen laboratoria die aan de norm EN ISO/IEC 17025, met wijzigingen, voldoen, zijn bevoegd na te gaan of aan bovenstaande normen is voldaan.
3.1.4.2. Specifieke gevallen
Indien het duidelijk is dat een verpakking in voldoende mate veilig is voor kinderen omdat kinderen niet bij de inhoud ervan kunnen komen zonder de hulp van een stuk gereedschap, hoeft de test als bedoeld in onder punt 3.1.2 of 3.1.3 niet te worden uitgevoerd.
In alle andere gevallen en indien er voldoende redenen zijn om aan de doeltreffendheid van de kinderveilige sluiting te twijfelen, kan de nationale instantie van degene die verantwoordelijk is voor het in de handel brengen, een certificaat eisen dat is afgegeven door een laboratorium als bedoeld onder punt 3.1.4.1, waarin wordt verklaard dat:
— het toegepaste type sluiting zodanig is dat het niet noodzakelijk is om de onder punt 3.1.2 of 3.1.3 bedoelde test uit te voeren, of
— de sluiting beproefd en in overeenstemming met bovengenoemde normen bevonden is.
▼M4
3.2. Tastbare gevaarsaanduidingen
3.2.1. Verpakkingen die van een tastbare gevarenaanduiding voorzien moeten zijn
3.2.1.1. Als stoffen of mengsels voor het grote publiek bestemd zijn en ingedeeld zijn voor acute toxiciteit, huidcorrosie, mutageniteit in geslachtscellen van categorie 2, kankerverwekkendheid van categorie 2, voortplantingstoxiciteit van categorie 2, sensibilisatie van luchtwegen, STOT van categorie 1 of 2, aspiratiegevaar of omdat het ontvlambare gassen, ontvlambare vloeistoffen van categorie 1 of 2 of ontvlambare vaste stoffen zijn, wordt de verpakking, van welke inhoud ook, van een tastbare gevarenaanduiding voorzien.
3.2.1.2. Punt 3.2.1.1 is niet van toepassing op verplaatsbare gashouders. Aerosolen en houders voorzien van een vaste verstuiver die stoffen of mengsels bevatten die als gevaarlijk bij aspiratie zijn ingedeeld hoeven niet van een tastbare gevarenaanduiding te worden voorzien tenzij zij zijn ingedeeld wegens een of meer van de andere gevaren van punt 3.2.1.1.
3.2.2. Bepalingen betreffende tastbare gevaarsaanduidingen
De technische specificaties voor tastbare gevarenaanduidingen moeten voldoen aan EN ISO-norm 11683, zoals gewijzigd, inzake „Verpakking — Tastbare gevaarsaanduidingen — Eisen”.
▼M10
3.3. Vloeibare consumentenwasmiddelen in oplosbare verpakkingen voor eenmalig gebruik
Een vloeibaar consumentenwasmiddel in doses voor eenmalig gebruik in een oplosbare verpakking moet voldoen aan de volgende aanvullende bepalingen:
3.3.1.
Vloeibare consumentenwasmiddelen in oplosbare verpakkingen voor eenmalig gebruik moeten zijn verpakt in een buitenverpakking. De buitenverpakkingen moeten voldoen aan de voorschriften van punt 3.3.2 en de oplosbare verpakking moet voldoen aan de voorschriften van punt 3.3.3.
```

### eu-clp-regulation-1272-2008 p-4b8b7c00486c831863dcdf1e (cited by lk-e69b5b1c-7c94-4d96-b9e5-4fd963ef501b, lk-e69b5b1d-7c94-4d96-b9e5-4fd963ef501c)

```text
3.3.2.
De buitenverpakking moet:
i) ondoorzichtig of donker zijn, zodat het product of de individuele doses niet zichtbaar zijn;
ii) onverminderd artikel 32, lid 3, op een zichtbare plaats en in een formaat dat de aandacht trekt de veiligheidsaanbeveling P102 „Buiten bereik van kinderen houden” vermelden;
iii) een op zichzelf staande, gemakkelijk hersluitbare verpakking zijn;
iv) onverminderd de voorschriften van punt 3.1, voorzien zijn van een sluiting die:
a) bemoeilijkt dat jonge kinderen de verpakking openen, doordat zij een gecoördineerde actie van beide handen vereist met een kracht die het voor jonge kinderen moeilijk maakt om haar te openen;
b) bij herhaaldelijk openen en sluiten gedurende de gehele levensduur van de buitenverpakking blijft functioneren.
3.3.3.
De oplosbare verpakking moet:
i) een aversie opwekkende stof bevatten in een concentratie die veilig is en in geval van accidentele orale blootstelling binnen maximaal 6 seconden oraal afwerend gedrag opwekt;
ii) de vloeibare inhoud ervan ten minste 30 seconden vasthouden wanneer de oplosbare verpakking terechtkomt in water van 20 °C;
iii) bestand zijn tegen mechanische compressiekrachten van ten minste 300 N onder standaardtestomstandigheden.
▼M37
3.4. Levering via navulpunten
Bij de levering van gevaarlijke stoffen of mengsels overeenkomstig artikel 35, lid 2 bis, zorgt de leverancier ervoor dat aan de volgende voorwaarden wordt voldaan:
a) het navulpunt is voorzien van etiketten die overeenstemmen met de etiketten voor elke gevaarlijke stof die of elk gevaarlijk mengsel dat aan het station wordt geleverd;
b) de etiketten op het navulpunt zijn duurzaam en horizontaal bevestigd op een zichtbare plaats en voldoen mutatis mutandis aan de voorschriften van artikel 31, leden 2, 3 en 4;
c) er worden risicobeperkende maatregelen toegepast om de blootstelling van mensen, met name kinderen, en van het milieu tot een minimum te beperken;
d) er worden maatregelen genomen om ongecontroleerd gebruik van het navulpunt door kinderen te voorkomen;
```

### eu-clp-regulation-1272-2008 p-fe3675b2482262ca67eefc32 (context by lk-e69b5b1d-7c94-4d96-b9e5-4fd963ef501c)

```text
e) op het moment van navullen is de leverancier ter plaatse beschikbaar voor onderhoud en onmiddellijke bijstand, inclusief noodhulp;
f) de navulpunten kunnen alleen buitenshuis en buiten de kantooruren worden uitgebaat als er onmiddellijke hulp kan worden geboden;
g) de via een navulpunt verstrekte stoffen of mengsels reageren niet met elkaar op een wijze die de klanten of het personeel in gevaar kan brengen;
h) het personeel van de leverancier krijgt een passende opleiding om de veiligheidsrisico’s voor consumenten, professionele gebruikers en zichzelf tot een minimum te beperken;
i) voor elke navulverpakking wordt er voldaan aan de in titel III van deze verordening vastgestelde voorschriften inzake de voorlichting over gevaren in de vorm van etikettering;
j) voor elke navulverpakking wordt er voldaan aan de in titel IV van deze verordening vastgestelde voorschriften inzake verpakking;
k) gevaarlijke stoffen of mengsels worden niet verstrekt via een navulpunt indien is voldaan aan de criteria voor indeling in een van de volgende gevarenklassen of onderverdelingen:
i) acute toxiciteit, alle categorieën;
ii) specifieke doelorgaantoxiciteit bij eenmalige blootstelling, alle categorieën;
iii) specifieke doelorgaantoxiciteit bij herhaalde blootstelling, alle categorieën;
iv) huidcorrosie, categorie 1, alle subcategorieën;
v) ernstig oogletsel, categorie 1;
vi) sensibilisatie van de luchtwegen, alle categorieën;
vii) sensibilisatie van de huid, alle categorieën;
viii) aspiratiegevaar;
ix) mutageniteit in geslachtscellen, alle categorieën;
x) kankerverwekkendheid, alle categorieën;
xi) voortplantingstoxiciteit, alle categorieën;
xii) ontvlambare gassen, alle categorieën;
xiii) ontvlambare vloeistoffen, categorieën 1 en 2;
```

### eu-clp-regulation-1272-2008 p-4e0cb3aaa7e42c5d94519f43 (context by lk-e69b5b26-7c94-4d96-b9e5-4fd963ef5025)

```text
Acute dermale toxiciteit (afdeling 3.1) | 1, 2, 3, 4 | — beschermende handschoenen/kleding specificeren. De fabrikant/leverancier kan in voorkomend geval het soort bescherming nader specificeren.
Huidcorrosie (afdeling 3.2) | 1A, 1B, 1C | — beschermende handschoenen/kleding en oog-/gelaatsbescherming specificeren. De fabrikant/leverancier kan in voorkomend geval het soort bescherming nader specificeren.
Huidirritatie (afdeling 3.2) | 2 | — beschermende handschoenen specificeren. De fabrikant/leverancier kan in voorkomend geval het soort bescherming nader specificeren.
Huidsensibilisatie (afdeling 3.4) | 1, 1A, 1B
Ernstig oogletsel (afdeling 3.3) | 1 | — oog-/gelaatsbescherming specificeren. De fabrikant/leverancier kan in voorkomend geval het soort bescherming nader specificeren.
Oogirritatie (afdeling 3.3) | 2
Mutageniteit in geslachtscellen (afdeling 3.5) | 1A, 1B, 2 | Juiste soort bescherming door fabrikant/leverancier te specificeren.
Kankerverwekkendheid (afdeling 3.6) | 1A, 1B, 2
Voortplantingstoxiciteit (afdeling 3.7) | 1A, 1B, 2
▼M4 —————
▼M12
P282 | Koude-isolerende handschoenen en hetzij gelaatsbescherming hetzij oogbescherming dragen. | Gassen onder druk (afdeling 2.5) | Sterk gekoeld vloeibaar gas
P283 | Vuurbestendige of vlamvertragende kleding dragen. | Oxiderende vloeistoffen (afdeling 2.13) | 1
Oxiderende vaste stoffen (afdeling 2.14) | 1
P284 | [Bij ontoereikende ventilatie] adembescherming dragen. | Acute toxiciteit bij inademing (afdeling 3.1) | 1, 2 | — de tekst tussen vierkante haakjes mag worden gebruikt als er op het punt van gebruik aanvullende informatie met de stof wordt verstrekt die aangeeft welke soort ventilatie toereikend zou zijn voor veilig gebruik. Bescherming door fabrikant/leverancier te specificeren.
Sensibilisatie van de luchtwegen (afdeling 3.4) | 1, 1A, 1B
▼M4 —————
▼M12
P231 + P232 | Inhoud onder inert gas/… gebruiken en bewaren. Tegen vocht beschermen. | Pyrofore vloeistoffen (afdeling 2.9) | 1 | …Geschikt(e) vloeistof of gas door fabrikant/leverancier te specificeren, indien „inert gas” niet van toepassing is.
Pyrofore vaste stoffen (afdeling 2.10) | 1
```

### eu-clp-regulation-1272-2008 p-8059c4014a72371ac2c05d87 (cited by lk-e69b5b26-7c94-4d96-b9e5-4fd963ef5025)

```text
Stoffen en mengsels die in contact met water ontvlambare gassen ontwikkelen (afdeling 2.12) | 1, 2, 3 | — indien de stof of het mengsel gemakkelijk reageert met het vocht in de lucht. … Geschikt(e) vloeistof of gas door fabrikant/leverancier te specificeren, indien „inert gas” niet van toepassing is.
▼M12 —————
▼B
Tabel 6.3
Voorzorgsmaatregelen i.v.m. reactie
Code | Voorzorgsmaatregelen i.v.m. reactie | Gevarenklasse | Gevarencategorie | Voorwaarden voor gebruik
(1) | (2) | (3) | (4) | (5)
▼M19
P301 | NA INSLIKKEN: | Acute orale toxiciteit (afdeling 3.1) | 1, 2, 3, 4
Huidcorrosie (afdeling 3.2) | 1, 1A, 1B, 1C
Aspiratiegevaar (afdeling 3.10) | 1
P302 | BIJ CONTACT MET DE HUID: | Pyrofore vloeistoffen (afdeling 2.9) | 1
Pyrofore vaste stoffen (afdeling 2.10) | 1
Stoffen en mengsels die in contact met water ontvlambare gassen ontwikkelen (afdeling 2.12) | 1, 2
Acute dermale toxiciteit (afdeling 3.1) | 1, 2, 3, 4
Huidirritatie (afdeling 3.2) | 2
Huidsensibilisatie (afdeling 3.4) | 1, 1A, 1B
▼B
P303 | BIJ CONTACT MET DE HUID (of het haar): | Ontvlambare vloeistoffen (afdeling 2.6) | 1, 2, 3
Huidcorrosie (afdeling 3.2) | 1A, 1B, 1C
```

### eu-clp-regulation-1272-2008 p-67f46975c306a76f96a25d43 (context by lk-e69b5b26-7c94-4d96-b9e5-4fd963ef5025)

```text
▼M2
P304 | NA INADEMING: | Acute toxiciteit bij inademing (afdeling 3.1) | 1, 2, 3, 4
Huidcorrosie (afdeling 3.2) | 1A, 1B, 1C
Sensibilisatie van de luchtwegen (afdeling 3.4) | 1, 1A, 1B
Specifieke doelorgaantoxiciteit bij eenmalige blootstelling; irritatie van de luchtwegen (afdeling 3.8) | 3
Specifieke doelorgaantoxiciteit bij eenmalige blootstelling; narcotische werking (afdeling 3.8) | 3
▼B
P305 | BIJ CONTACT MET DE OGEN: | Huidcorrosie (afdeling 3.2) | 1A, 1B, 1C
Ernstig oogletsel/oogirritatie (afdeling 3.3) | 1
Oogirritatie (afdeling 3.3) | 2
P306 | NA MORSEN OP KLEDING: | Oxiderende vloeistoffen (afdeling 2.13) | 1
Oxiderende vaste stoffen (afdeling 2.14) | 1
▼M4 —————
▼M4
P308 | NA (mogelijke) blootstelling: | Mutageniteit in geslachtscellen (sectie 3.5) | 1A, 1B, 2
Kankerverwekkendheid (sectie 3.6) | 1A, 1B, 2
Voortplantingstoxiciteit (sectie 3.7) | 1A, 1B, 2
Voortplantingstoxiciteit — effecten op of via lactatie (sectie 3.7) | Aanvullende categorie
Specifieke doelorgaantoxiciteit bij eenmalige blootstelling (sectie 3.8) | 1, 2
▼M4 —————
```

