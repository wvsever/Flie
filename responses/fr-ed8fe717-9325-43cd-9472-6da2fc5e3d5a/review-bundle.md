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
  "seconds": 9.4,
  "detail": "run by the remote factory executor at 4bb247056439eb4027882cbb19ec8263be83c099"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.0,
  "detail": "run by the remote factory executor at 4bb247056439eb4027882cbb19ec8263be83c099"
 }
]
```

## lk-8e94a081-a3d8-4272-8a67-22b0f313962c

- inputSha256: `46c26cd12e7c2115337e61a8ee6bc60782ebb5f41557f526759f6a4e23eb22ee`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-b61c16bc80b24b5b2bcc4854 (context), eu-clp-regulation-1272-2008/p-32063df0c5d5f81a557f9b08 (cited), eu-clp-regulation-1272-2008/p-7f20964fac466c180cf8beac (context)

```json
{"schemaVersion":"1.1.0","id":"lk-8e94a081-a3d8-4272-8a67-22b0f313962c","kind":"exception","title":"CLP Annex IV: P352 cleaning medium","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-32063df0c5d5f81a557f9b08","quote":"P352 | Met veel water/… wassen. | Acute dermale toxiciteit (sectie 3.1) | 1, 2, 3, 4 | … De fabrikant/leverancier kan in voorkomend geval een reinigingsmiddel specificeren, of kan in uitzonderlijke gevallen een alternatief voorstellen wanneer water duidelijk ongeschikt is."}],"actor":{"text":"Manufacturer or supplier selecting precautionary statements","evidenceIds":["e1"]},"action":{"text":"When selecting P352 for the relevant hazard class, the manufacturer or supplier may, where appropriate, specify a cleaning agent, or in exceptional cases propose an alternative where water is clearly unsuitable.","evidenceIds":["e1"]},"limitations":["Draft reading of archived CLP consolidated Dutch text of 1 July 2026; package rq-c5a7249c2798dea292e377bc81780f5d. Verify authentic publication, amendments, referenced annexes, table columns and applicable notes.","Annex IV and VI wording is not Article 62 despite inherited index labels. Label selection is not a standalone workplace instruction, site-specific risk assessment or automatic chemical classification. Check product-specific safety data sheets, Belgian requirements and supplier role. Empty arrays do not establish absence of conditions or exceptions."]}
```

## lk-938b197c-c68d-42b8-822b-144ee1d31549

- inputSha256: `1b45cba1372d32743e14b6f388889a4385b14ddb63f153947033188b91cf4622`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-258151f0bea1dd32bd5e8320 (context), eu-clp-regulation-1272-2008/p-b2b3ae4700b06d86d9453d8a (cited), eu-clp-regulation-1272-2008/p-dc5fee5e8938c8fafc83f917 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-938b197c-c68d-42b8-822b-144ee1d31549","kind":"definition","title":"CLP Annex IV: P305 plus P351 plus P338 eye contact statement","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-b2b3ae4700b06d86d9453d8a","quote":"P305 + P351 + P338 | BIJ CONTACT MET DE OGEN: voorzichtig afspoelen met water gedurende een aantal minuten; contactlenzen verwijderen, indien mogelijk; blijven spoelen. | Huidcorrosie (afdeling 3.2) | 1, 1A, 1B, 1C"}],"actor":{"text":"Manufacturer or supplier selecting precautionary statements","evidenceIds":["e1"]},"action":{"text":"Identify the combined eye-contact response statement for label selection; consult the listed classes and categories and the product-specific safety data sheet.","evidenceIds":["e1"]},"limitations":["Draft reading of archived CLP consolidated Dutch text of 1 July 2026; package rq-c5a7249c2798dea292e377bc81780f5d. Verify authentic publication, amendments, referenced annexes, table columns and applicable notes.","Annex IV and VI wording is not Article 62 despite inherited index labels. Label selection is not a standalone workplace instruction, site-specific risk assessment or automatic chemical classification. Check product-specific safety data sheets, Belgian requirements and supplier role. Empty arrays do not establish absence of conditions or exceptions."]}
```

## lk-b9e71b19-a8c0-4715-81e5-2de36e0fdca8

- inputSha256: `3215a248147230e0213635fc3be05844b10ac6cd897bc9d3633e49c06c1bad74`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-408b56968f0120fe50c6f5b2 (context), eu-clp-regulation-1272-2008/p-991f0a8887b48f54dadb0b59 (cited), eu-clp-regulation-1272-2008/p-258151f0bea1dd32bd5e8320 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b9e71b19-a8c0-4715-81e5-2de36e0fdca8","kind":"obligation","title":"CLP Annex IV: P342 plus P311 medical advice source","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-991f0a8887b48f54dadb0b59","quote":"P342 + P311 | Bij ademhalingssymptomen: Een ANTIGIFCENTRUM/arts/… raadplegen. | Sensibilisatie van de luchtwegen (sectie 3.4) | 1, 1A, 1B | … De fabrikant/leverancier moet een geschikte bron van spoedeisend medisch advies specificeren."}],"actor":{"text":"Manufacturer or supplier selecting precautionary statements","evidenceIds":["e1"]},"action":{"text":"Specify an appropriate emergency medical advice source for the respiratory sensitisation combined statement P342+P311.","evidenceIds":["e1"]},"conditions":[{"text":"Respiratory sensitisation categories 1, 1A, 1B.","evidenceIds":["e1"]}],"limitations":["Draft reading of archived CLP consolidated Dutch text of 1 July 2026; package rq-c5a7249c2798dea292e377bc81780f5d. Verify authentic publication, amendments, referenced annexes, table columns and applicable notes.","Annex IV and VI wording is not Article 62 despite inherited index labels. Label selection is not a standalone workplace instruction, site-specific risk assessment or automatic chemical classification. Check product-specific safety data sheets, Belgian requirements and supplier role. Empty arrays do not establish absence of conditions or exceptions."]}
```

## lk-bf284f5c-2b18-45f1-bf56-000000000001

- inputSha256: `c2dd408f04f717d1253a37e69c733b253fddc64536d55f56c520bb7df57048db`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-7f20964fac466c180cf8beac (context), eu-clp-regulation-1272-2008/p-4858eb448e92a5557dd8b977 (cited), eu-clp-regulation-1272-2008/p-f0820b479ce8cfc03bd5bf42 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-bf284f5c-2b18-45f1-bf56-000000000001","kind":"reference","title":"CLP Annex IV: P371 label selection","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-4858eb448e92a5557dd8b977","quote":"P371 | In geval van grote brand en grote hoeveelheden: | Oxiderende vloeistoffen (afdeling 2.13) | 1"}],"actor":{"text":"Supplier selecting precautionary statements","evidenceIds":["e1"]},"action":{"text":"Identify the P371 label statement and its listed hazard categories. Select it only according to the applicable table row and product-specific requirements.","evidenceIds":["e1"]},"limitations":["Draft reading of archived CLP consolidated Dutch text of 1 July 2026; package rq-c5a7249c2798dea292e377bc81780f5d. Verify authentic publication, amendments, referenced provisions and actor-specific applicability.","Annex and footnote content is not Article 62 despite inherited index labels. No automatic chemical classification, workplace safety instruction, or executable rule. Verify precise identity, complete table and parent provision, and product-specific safety data sheets."]}
```

## lk-bf284f5c-2b18-45f1-bf56-000000000002

- inputSha256: `b6f1a3ce2148ea4d3b2b0fc3e21fc4c1610ef2ccdbfb39676a2ae143fbd0dbc8`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-f7e8df47803097d7a4dbd92c (context), eu-clp-regulation-1272-2008/p-408b56968f0120fe50c6f5b2 (cited), eu-clp-regulation-1272-2008/p-991f0a8887b48f54dadb0b59 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-bf284f5c-2b18-45f1-bf56-000000000002","kind":"obligation","title":"CLP Annex IV: P308 plus P311 advice source","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-408b56968f0120fe50c6f5b2","quote":"P308 + P311 | NA (mogelijke) blootstelling: Een ANTIGIFCENTRUM/arts/… raadplegen. | Specifieke doelorgaantoxiciteit bij eenmalige blootstelling (sectie 3.8) | 1, 2 | … De fabrikant/leverancier moet een geschikte bron van spoedeisend medisch advies specificeren."}],"actor":{"text":"Supplier selecting precautionary statements","evidenceIds":["e1"]},"action":{"text":"Specify the appropriate emergency medical advice source for the applicable combined P308+P311 statement.","evidenceIds":["e1"]},"limitations":["Draft reading of archived CLP consolidated Dutch text of 1 July 2026; package rq-c5a7249c2798dea292e377bc81780f5d. Verify authentic publication, amendments, referenced provisions and actor-specific applicability.","Annex and footnote content is not Article 62 despite inherited index labels. No automatic chemical classification, workplace safety instruction, or executable rule. Verify precise identity, complete table and parent provision, and product-specific safety data sheets."]}
```

## lk-bf284f5c-2b18-45f1-bf56-000000000003

- inputSha256: `149e36fb711761ab89ca521cff47082e670be7a80921987846709125fba352b1`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-991f0a8887b48f54dadb0b59 (context), eu-clp-regulation-1272-2008/p-258151f0bea1dd32bd5e8320 (cited), eu-clp-regulation-1272-2008/p-b2b3ae4700b06d86d9453d8a (context)

```json
{"schemaVersion":"1.1.0","id":"lk-bf284f5c-2b18-45f1-bf56-000000000003","kind":"obligation","title":"CLP Annex IV: P370 plus P378 label selection","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-258151f0bea1dd32bd5e8320","quote":"P370 + P378 | In geval van brand: blussen met … | Ontvlambare vloeistoffen (afdeling 2.6) | 1, 2, 3 | — indien water het risico vergroot. … De fabrikant/leverancier moet geschikte middelen specificeren."}],"actor":{"text":"Supplier selecting precautionary statements","evidenceIds":["e1"]},"action":{"text":"Specify suitable extinguishing media for the applicable combined statement; the flammable-liquid row conditions its use on water increasing the risk.","evidenceIds":["e1"]},"limitations":["Draft reading of archived CLP consolidated Dutch text of 1 July 2026; package rq-c5a7249c2798dea292e377bc81780f5d. Verify authentic publication, amendments, referenced provisions and actor-specific applicability.","Annex and footnote content is not Article 62 despite inherited index labels. No automatic chemical classification, workplace safety instruction, or executable rule. Verify precise identity, complete table and parent provision, and product-specific safety data sheets."]}
```

## lk-bf284f5c-2b18-45f1-bf56-000000000005

- inputSha256: `d02d17ff45e3b2174b8f655cfc2a610367d7b194e64f295db9b3fa74ae70b0ae`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-4be11a0cf21bf10898bda2e7 (context), eu-clp-regulation-1272-2008/p-a1902055f643e6dd7d03e298 (cited), eu-clp-regulation-1272-2008/p-47634e71efa6cfd6a482a210 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-bf284f5c-2b18-45f1-bf56-000000000005","kind":"reference","title":"CLP Annex IV Part 2: multilingual precautionary text","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-a1902055f643e6dd7d03e298","quote":"| NL | Bij het inwinnen van medisch advies, de verpakking of het etiket ter beschikking houden."},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-a1902055f643e6dd7d03e298","quote":"P102 | Taal"},{"id":"e3","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-a1902055f643e6dd7d03e298","quote":"| EN | Keep out of reach of children."},{"id":"e4","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-a1902055f643e6dd7d03e298","quote":"| FR | Tenir hors de portée des enfants."}],"actor":{"text":"Label localisation implementer","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"Preserve the archived Dutch wording for the medical-advice packaging/label statement and the English and French P102 translations. Translation records do not determine applicability.","evidenceIds":["e1","e2","e3","e4"]},"limitations":["Draft reading of archived CLP consolidated Dutch text of 1 July 2026; package rq-c5a7249c2798dea292e377bc81780f5d. Verify authentic publication, amendments, referenced provisions and actor-specific applicability.","Annex and footnote content is not Article 62 despite inherited index labels. No automatic chemical classification, workplace safety instruction, or executable rule. Verify precise identity, complete table and parent provision, and product-specific safety data sheets."]}
```

## lk-bf284f5c-2b18-45f1-bf56-000000000006

- inputSha256: `93f412f5620efd65c62838091ef7c2567966be5e2f67fc5f708b47ad299f64ba`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-6fff5263bc2b08756e7764de (context), eu-clp-regulation-1272-2008/p-32096663bd6cb37ff2541aa3 (cited), eu-clp-regulation-1272-2008/p-39562b6c55788ce061ce5393 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-bf284f5c-2b18-45f1-bf56-000000000006","kind":"reference","title":"CLP Annex IV Part 2: multilingual precautionary text range","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-32096663bd6cb37ff2541aa3","quote":"| EN | Avoid heating under confinement or reduction of the desensitising agent."},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-32096663bd6cb37ff2541aa3","quote":"| FR | Éviter d'échauffer en milieu confiné ou en cas de diminution de la quantité d'agent désensibilisateur."},{"id":"e3","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-32096663bd6cb37ff2541aa3","quote":"| NL | Vermijd verwarming onder opsluiting of vermindering van de ongevoeligheidsagens."}],"actor":{"text":"Label localisation implementer","evidenceIds":["e1","e2","e3"]},"action":{"text":"Preserve the archived Dutch, English and French wording of this precautionary text range for localisation; verify the statement identifier against its preceding heading before mapping.","evidenceIds":["e1","e2","e3"]},"limitations":["Draft reading of archived CLP consolidated Dutch text of 1 July 2026; package rq-c5a7249c2798dea292e377bc81780f5d. Verify authentic publication, amendments, referenced provisions and actor-specific applicability.","Annex and footnote content is not Article 62 despite inherited index labels. No automatic chemical classification, workplace safety instruction, or executable rule. Verify precise identity, complete table and parent provision, and product-specific safety data sheets."]}
```

## lk-bf284f5c-2b18-45f1-bf56-000000000007

- inputSha256: `578f4314b670f377753908196b32cbad35c088951c880d431061bfc652501175`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-3a6d5e031295d00f09a6ddc4 (context), eu-clp-regulation-1272-2008/p-031de7e92e38c98ccdaa4db1 (cited), eu-clp-regulation-1272-2008/p-c80f6d410add0d2bf97c736c (context)

```json
{"schemaVersion":"1.1.0","id":"lk-bf284f5c-2b18-45f1-bf56-000000000007","kind":"reference","title":"CLP Annex IV Part 2: P377 English and French translations","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-031de7e92e38c98ccdaa4db1","quote":"P377 | Taal"},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-031de7e92e38c98ccdaa4db1","quote":"| EN | Leaking gas fire: Do not extinguish, unless leak can be stopped safely."},{"id":"e3","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-031de7e92e38c98ccdaa4db1","quote":"| FR | Fuite de gaz enflammé: Ne pas éteindre si la fuite ne peut pas être arrêtée sans danger."}],"actor":{"text":"Label localisation implementer","evidenceIds":["e1","e2","e3"]},"action":{"text":"Identify the archived English and French P377 wording for label localisation; the translation is not an independent applicability rule or emergency response plan.","evidenceIds":["e1","e2","e3"]},"limitations":["Draft reading of archived CLP consolidated Dutch text of 1 July 2026; package rq-c5a7249c2798dea292e377bc81780f5d. Verify authentic publication, amendments, referenced provisions and actor-specific applicability.","Annex and footnote content is not Article 62 despite inherited index labels. No automatic chemical classification, workplace safety instruction, or executable rule. Verify precise identity, complete table and parent provision, and product-specific safety data sheets."]}
```

## lk-bf284f5c-2b18-45f1-bf56-000000000008

- inputSha256: `2d2c83837ae54b6b9c4665451c282e9f27d7b3bfd50b232660be75e04d1d17d1`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-031de7e92e38c98ccdaa4db1 (context), eu-clp-regulation-1272-2008/p-c80f6d410add0d2bf97c736c (cited), eu-clp-regulation-1272-2008/p-9cc20957eedf3667c063d726 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-bf284f5c-2b18-45f1-bf56-000000000008","kind":"reference","title":"CLP Annex IV Part 2: P377 Dutch translation","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-c80f6d410add0d2bf97c736c","quote":"| NL | Brand door lekkend gas: niet blussen, tenzij het lek veilig gedicht kan worden."}],"actor":{"text":"Label localisation implementer","evidenceIds":["e1"]},"action":{"text":"Identify the Dutch wording of the continuing P377 translation block for label localisation; consult the preceding passage for the identifier and Part 1 for selection.","evidenceIds":["e1"]},"limitations":["Draft reading of archived CLP consolidated Dutch text of 1 July 2026; package rq-c5a7249c2798dea292e377bc81780f5d. Verify authentic publication, amendments, referenced provisions and actor-specific applicability.","Annex and footnote content is not Article 62 despite inherited index labels. No automatic chemical classification, workplace safety instruction, or executable rule. Verify precise identity, complete table and parent provision, and product-specific safety data sheets."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### eu-clp-regulation-1272-2008 p-b61c16bc80b24b5b2bcc4854 (context by lk-8e94a081-a3d8-4272-8a67-22b0f313962c)

```text
P331 | GEEN braken opwekken. | Huidcorrosie (afdeling 3.2) | 1A, 1B, 1C
Aspiratiegevaar (afdeling 3.10) | 1
▼M19
P332 | Bij huidirritatie: | Huidirritatie (afdeling 3.2) | 2 | mag weggelaten worden als P333 op het etiket staat.
▼M2
P333 | Bij huidirritatie of uitslag: | Huidsensibilisatie (afdeling 3.4) | 1, 1A, 1B
▼M12
P334 | In koud water onderdompelen [of nat verband aanbrengen]. | Pyrofore vloeistoffen (afdeling 2.9) | 1 | — de tekst tussen vierkante haakjes moet gebruikt worden voor pyrofore vloeistoffen en pyrofore vaste stoffen
Pyrofore vaste stoffen (afdeling 2.10) | 1
Stoffen en mengsels die in contact met water ontvlambare gassen ontwikkelen (afdeling 2.12) | 1, 2 | Alleen „in koud water onderdompelen” gebruiken. De tekst tussen vierkante haakjes moet niet worden gebruikt.
▼B
P335 | Losse deeltjes van de huid afvegen. | Pyrofore vaste stoffen (afdeling 2.10) | 1
Stoffen en mengsels die in contact met water ontvlambare gassen ontwikkelen (afdeling 2.12) | 1, 2
P336 | Bevroren lichaamsdelen met lauw water ontdooien. Niet wrijven. | Gassen onder druk (afdeling 2.5) | Sterk gekoeld vloeibaar gas
P337 | Bij aanhoudende oogirritatie: | Oogirritatie (afdeling 3.3) | 2
P338 | Contactlenzen verwijderen, indien mogelijk; blijven spoelen. | Huidcorrosie (afdeling 3.2) | 1A, 1B, 1C
Ernstig oogletsel/oogirritatie (afdeling 3.3) | 1
Oogirritatie (afdeling 3.3) | 2
▼M4
P340 | De persoon in de frisse lucht brengen en ervoor zorgen dat deze gemakkelijk kan ademen. | Acute toxiciteit bij inademing (sectie 3.1) | 1, 2, 3, 4
```

### eu-clp-regulation-1272-2008 p-32063df0c5d5f81a557f9b08 (cited by lk-8e94a081-a3d8-4272-8a67-22b0f313962c)

```text
Huidcorrosie (sectie 3.2) | 1A, 1B, 1C
Sensibilisatie van de luchtwegen (sectie 3.4) | 1, 1A, 1B
Specifieke doelorgaantoxiciteit bij eenmalige blootstelling; irritatie van de luchtwegen (sectie 3.8) | 3
Specifieke doelorgaantoxiciteit bij eenmalige blootstelling; narcotische werking (sectie 3.8) | 3
▼M4 —————
▼M2
P342 | Bij ademhalingssymptomen: | Sensibilisatie van de luchtwegen (afdeling 3.4) | 1, 1A, 1B
▼M4 —————
▼B
P351 | Voorzichtig afspoelen met water gedurende een aantal minuten. | Huidcorrosie (afdeling 3.2) | 1A, 1B, 1C
Ernstig oogletsel/oogirritatie (afdeling 3.3) | 1
Oogirritatie (afdeling 3.3) | 2
▼M4
P352 | Met veel water/… wassen. | Acute dermale toxiciteit (sectie 3.1) | 1, 2, 3, 4 | … De fabrikant/leverancier kan in voorkomend geval een reinigingsmiddel specificeren, of kan in uitzonderlijke gevallen een alternatief voorstellen wanneer water duidelijk ongeschikt is.
Huidirritatie (sectie 3.2) | 2
Huidsensibilisatie (sectie 3.4) | 1, 1A, 1B
▼M12
P353 | Huid met water afspoelen [of afdouchen]. | Ontvlambare vloeistoffen (afdeling 2.6) | 1, 2, 3 | — de tekst tussen vierkante haakjes moet worden opgenomen wanneer de fabrikant/leverancier dit van toepassing acht voor de specifieke chemische stof.
Huidcorrosie (afdeling 3.2) | 1, 1A, 1B, 1C
▼B
```

### eu-clp-regulation-1272-2008 p-7f20964fac466c180cf8beac (context by lk-8e94a081-a3d8-4272-8a67-22b0f313962c, lk-bf284f5c-2b18-45f1-bf56-000000000001)

```text
P360 | Verontreinigde kleding en huid onmiddellijk met veel water afspoelen en pas daarna kleding uittrekken. | Oxiderende vloeistoffen (afdeling 2.13) | 1
Oxiderende vaste stoffen (afdeling 2.14) | 1
▼M4
P361 | Verontreinigde kleding onmiddellijk uittrekken. | Ontvlambare vloeistoffen (sectie 2.6) | 1, 2, 3
Acute dermale toxiciteit (sectie 3.1) | 1, 2, 3
Huidcorrosie (sectie 3.2) | 1A, 1B, 1C
P362 | Verontreinigde kleding uittrekken. | Acute dermale toxiciteit (sectie 3.1) | 4
Huidirritatie (sectie 3.2) | 2
Huidsensibilisatie (sectie 3.4) | 1, 1A, 1B
P363 | Verontreinigde kleding wassen alvorens deze opnieuw te gebruiken. | Huidcorrosie (sectie 3.2) | 1A, 1B, 1C
▼M4
P364 | En wassen alvorens deze opnieuw te gebruiken. | Acute dermale toxiciteit (sectie 3.1) | 1, 2, 3, 4
Huidirritatie (sectie 3.2) | 2
Huidsensibilisatie (sectie 3.4) | 1, 1A, 1B
▼M19
P370 | In geval van brand: | Ontplofbare stoffen (afdeling 2.1) | Instabiele ontplofbare stoffen en subklassen 1.1, 1.2, 1.3, 1.4, 1.5
Oxiderende gassen (afdeling 2.4) | 1
Ontvlambare vloeistoffen (afdeling 2.6) | 1, 2, 3
Ontvlambare vaste stoffen (afdeling 2.7) | 1, 2
Zelfontledende stoffen en mengsels (afdeling 2.8) | Typen A, B, C, D, E, F
```

### eu-clp-regulation-1272-2008 p-258151f0bea1dd32bd5e8320 (cited by lk-938b197c-c68d-42b8-822b-144ee1d31549, lk-b9e71b19-a8c0-4715-81e5-2de36e0fdca8, lk-bf284f5c-2b18-45f1-bf56-000000000003)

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

### eu-clp-regulation-1272-2008 p-b2b3ae4700b06d86d9453d8a (cited by lk-938b197c-c68d-42b8-822b-144ee1d31549, lk-bf284f5c-2b18-45f1-bf56-000000000003)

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

### eu-clp-regulation-1272-2008 p-dc5fee5e8938c8fafc83f917 (context by lk-938b197c-c68d-42b8-822b-144ee1d31549)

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

### eu-clp-regulation-1272-2008 p-408b56968f0120fe50c6f5b2 (cited by lk-b9e71b19-a8c0-4715-81e5-2de36e0fdca8, lk-bf284f5c-2b18-45f1-bf56-000000000002)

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

### eu-clp-regulation-1272-2008 p-991f0a8887b48f54dadb0b59 (cited by lk-b9e71b19-a8c0-4715-81e5-2de36e0fdca8, lk-bf284f5c-2b18-45f1-bf56-000000000002, lk-bf284f5c-2b18-45f1-bf56-000000000003)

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

### eu-clp-regulation-1272-2008 p-4858eb448e92a5557dd8b977 (cited by lk-bf284f5c-2b18-45f1-bf56-000000000001)

```text
Pyrofore vloeistoffen (afdeling 2.9) | 1
Pyrofore vaste stoffen (afdeling 2.10) | 1
Stoffen en mengsels die in contact met water ontvlambare gassen ontwikkelen (afdeling 2.12) | 1, 2, 3
Oxiderende vloeistoffen (afdeling 2.13) | 1, 2, 3
Oxiderende vaste stoffen (afdeling 2.14) | 1, 2, 3
Organische peroxiden (afdeling 2.15) | Typen A, B, C, D, E, F
Ongevoelig gemaakte ontplofbare stoffen (afdeling 2.17) | 1, 2, 3
P371 | In geval van grote brand en grote hoeveelheden: | Oxiderende vloeistoffen (afdeling 2.13) | 1
Oxiderende vaste stoffen (afdeling 2.14) | 1
Ongevoelig gemaakte ontplofbare stoffen (afdeling 2.17) | 4
▼M12
P372 | Ontploffingsgevaar. | Ontplofbare stoffen (afdeling 2.1) | Instabiele ontplofbare stoffen en subklassen 1.1, 1.2, 1.3 en 1.5
Subklasse 1.4 | — met uitzondering van ontplofbare stoffen van subklasse 1.4 (compatibiliteitsgroep S) in transportverpakking.
Zelfontledende stoffen en mengsels (afdeling 2.8) | Type A
Organische peroxiden (afdeling 2.15) | Type A
P373 | NIET blussen wanneer het vuur de ontplofbare stoffen bereikt. | Ontplofbare stoffen (afdeling 2.1) | Instabiele ontplofbare stoffen en subklassen 1.1, 1.2, 1.3, 1.5
Subklasse 1.4 | — met uitzondering van ontplofbare stoffen van subklasse 1.4 (compatibiliteitsgroep S) in transportverpakking.
Zelfontledende stoffen en mengsels (afdeling 2.8) | Type A
Organische peroxiden (afdeling 2.15) | Type A
▼M12 —————
```

### eu-clp-regulation-1272-2008 p-f0820b479ce8cfc03bd5bf42 (context by lk-bf284f5c-2b18-45f1-bf56-000000000001)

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

### eu-clp-regulation-1272-2008 p-f7e8df47803097d7a4dbd92c (context by lk-bf284f5c-2b18-45f1-bf56-000000000002)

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

### eu-clp-regulation-1272-2008 p-4be11a0cf21bf10898bda2e7 (context by lk-bf284f5c-2b18-45f1-bf56-000000000005)

```text
Tabel 1.1
Voorzorgsmaatregelen — Algemeen
P101 | Taal
| BG | При необходимост от медицинска помощ, носете опаковката или етикета на продукта.
| ES | Si se necesita consejo médico, tener a mano el envase o la etiqueta.
| CS | Je-li nutná lékařská pomoc, mějte po ruce obal nebo štítek výrobku.
| DA | Hvis der er brug for lægehjælp, medbring da beholderen eller etiketten.
| DE | Ist ärztlicher Rat erforderlich, Verpackung oder Kennzeichnungsetikett bereithalten.
| ET | Arsti poole pöördudes võtta kaasa toote pakend või etikett.
| EL | Εάν ζητήσετε ιατρική συμβουλή, να έχετε μαζί σας τον περιέκτη του προϊόντος ή την ετικέτα.
| EN | If medical advice is needed, have product container or label at hand.
| FR | En cas de consultation d’un médecin, garder à disposition le récipient ou l’étiquette.
| GA | Más gá comhairle liachta, bíodh coimeádán nó lipéad an táirge ina aice láimhe.
▼M5
| HR | Ako je potrebna liječnička pomoć pokazati spremnik ili naljepnicu.
▼B
| IT | In caso di consultazione di un medico, tenere a disposizione il contenitore o l'etichetta del prodotto.
| LV | Medicīniska padoma nepieciešamības gadījumā attiecīgā informācija ir norādīta uz iepakojuma vai etiķetes.
| LT | Jei reikalinga gydytojo konsultacija, su savimi turėkite produkto talpyklą ar jo etiketę.
| HU | Orvosi tanácsadás esetén tartsa kéznél a termék edényét vagy címkéjét.
```

### eu-clp-regulation-1272-2008 p-a1902055f643e6dd7d03e298 (cited by lk-bf284f5c-2b18-45f1-bf56-000000000005)

```text
| MT | Jekk ikun meħtieġ parir mediku, ara li jkollok il-kontenitur jew it-tikketta tal-prodott fil-qrib.
| NL | Bij het inwinnen van medisch advies, de verpakking of het etiket ter beschikking houden.
| PL | W razie konieczności zasięgnięcia porady lekarza należy pokazać pojemnik lub etykietę.
| PT | Se for necessário consultar um médico, mostre-lhe a embalagem ou o rótulo.
| RO | Dacă este necesară consultarea medicului, țineți la îndemână recipientul sau eticheta produsului.
| SK | Ak je potrebná lekárska pomoc, majte k dispozícii obal alebo etiketu výrobku.
| SL | Če je potreben zdravniški nasvet, mora biti na voljo posoda ali etiketa proizvoda.
| FI | Jos tarvitaan lääkinnällistä apua, näytä pakkaus tai varoitusetiketti.
| SV | Ha förpackningen eller etiketten till hands om du måste söka läkarvård.
P102 | Taal
| BG | Да се съхранява извън обсега на деца.
| ES | Mantener fuera del alcance de los niños.
| CS | Uchovávejte mimo dosah dětí.
| DA | Opbevares utilgængeligt for børn.
| DE | Darf nicht in die Hände von Kindern gelangen.
| ET | Hoida lastele kättesaamatus kohas.
| EL | Μακριά από παιδιά.
| EN | Keep out of reach of children.
| FR | Tenir hors de portée des enfants.
| GA | Coimeád as aimsiú leanaí.
```

### eu-clp-regulation-1272-2008 p-47634e71efa6cfd6a482a210 (context by lk-bf284f5c-2b18-45f1-bf56-000000000005)

```text
▼M5
| HR | Čuvati izvan dohvata djece.
▼B
| IT | Tenere fuori dalla portata dei bambini.
| LV | Sargāt no bērniem.
| LT | Laikyti vaikams neprieinamoje vietoje.
| HU | Gyermekektől elzárva tartandó.
| MT | Żommu ‘l bogħod minn fejn jistgħu jilħquh it-tfal.
| NL | Buiten het bereik van kinderen houden.
| PL | Chronić przed dziećmi.
| PT | Manter fora do alcance das crianças.
| RO | A nu se lăsa la îndemâna copiilor.
| SK | Uchovávajte mimo dosahu detí.
| SL | Hraniti zunaj dosega otrok.
| FI | Säilytä lasten ulottumattomissa.
| SV | Förvaras oåtkomligt för barn.
P103 | Taal
| BG | Преди употреба прочетете етикета.
| ES | Leer la etiqueta antes del uso.
| CS | Před použitím si přečtěte údaje na štítku.
```

### eu-clp-regulation-1272-2008 p-6fff5263bc2b08756e7764de (context by lk-bf284f5c-2b18-45f1-bf56-000000000006)

```text
| HR | Ne prskati u otvoreni plamen ili drugi izvor paljenja.
▼B
| IT | Non vaporizzare su una fiamma libera o altra fonte di accensione.
| LV | Neizsmidzināt uz atklātas uguns vai citiem aizdegšanās avotiem.
| LT | Nepurkšti į atvirą liepsną arba kitus degimo šaltinius.
| HU | Tilos nyílt lángra vagy más gyújtóforrásra permetezni.
| MT | Tisprejjax fuq fjamma mikxufa jew sors ieħor li jaqbad.
| NL | Niet in een open vuur of op andere ontstekingsbronnen spuiten.
| PL | Nie rozpylać nad otwartym ogniem lub innym źródłem zapłonu.
| PT | Não pulverizar sobre chama aberta ou outra fonte de ignição.
| RO | Nu pulverizați deasupra unei flăcări deschise sau unei alte surse de aprindere.
| SK | Nestriekajte na otvorený oheň ani iný zdroj zapálenia.
| SL | Ne pršiti proti odprtemu ognju ali drugemu viru vžiga.
| FI | Ei saa suihkuttaa avotuleen tai muuhun sytytyslähteeseen.
| SV | Spreja inte över öppen låga eller andra antändningskällor.
▼M19
P212 | Language
| BG | Да се избягва нагряване в затворено пространство или понижаване на съдържанието на десенсибилизиращия агент.
| ES | Evitar el calentamiento en condiciones de aislamiento o la reducción del agente insensibilizante.
| CS | Zamezte zahřívání v uzavřeném obalu nebo snížení objemu znecitlivujícího prostředku.
```

### eu-clp-regulation-1272-2008 p-32096663bd6cb37ff2541aa3 (cited by lk-bf284f5c-2b18-45f1-bf56-000000000006)

```text
| DA | Undgå opvarmning under indeslutning eller reduktion af det desensibiliserende middel.
| DE | Erhitzen unter Einschluss und Reduzierung des Desensibilisierungsmittels vermeiden.
| ET | Vältida suletuna kuumutamist ja desensibilisaatori vähenemist.
| EL | Να αποφεύγεται η θέρμανση σε περιορισμένο χώρο και η μείωση του παράγοντα απευαισθητοποίησης.
| EN | Avoid heating under confinement or reduction of the desensitising agent.
| FR | Éviter d'échauffer en milieu confiné ou en cas de diminution de la quantité d'agent désensibilisateur.
| GA | Seachain an téamh i limistéar iata nó i gcás laghdú ar an dí-íogróir.
| HR | Izbjegavati zagrijavanje u zatvorenom prostoru ili smanjenje udjela desenzitirajućeg agensa.
| IT | Evitare di riscaldare sotto confinamento o di ridurre l'agente desensibilizzante.
| LV | Nepieļaut karsēšanu slēgtā vidē vai desensibilizējošā aģenta daudzuma samazināšanos.
| LT | Vengti kaitimo uždaroje talpykloje arba desensibilizacijos veiksnio poveikio sumažėjimo.
| HU | Kerülje a hevítést zárt térben vagy a deszenzibilizáló szer mennyiségének csökkenése esetén.
| MT | Evita t-tisħin fil-magħluq jew it-tnaqqis tal-aġenti disensitizzanti.
| NL | Vermijd verwarming onder opsluiting of vermindering van de ongevoeligheidsagens.
| PL | Unikać ogrzewania pod zamknięciem lub w sytuacji zmniejszonej zawartości środka odczulającego.
| PT | Evitar o aquecimento em ambiente fechado ou a redução do agente dessensibilizado.
| RO | A se evita încălzirea în mediu confinat sau în caz de scădere a agentului de desensibilizare.
| SK | Zabráňte zahrievaniu v ohraničenom priestore alebo zníženiu obsahu desenzibilizačného činidla.
| SL | Izogibati se segrevanju v zaprtem prostoru ali zmanjšanju vsebnosti desenzibilizatorja.
| FI | Vältettävä kuumentamista suljetussa astiassa tai flegmatointiaineen vähentämistä.
```

### eu-clp-regulation-1272-2008 p-39562b6c55788ce061ce5393 (context by lk-bf284f5c-2b18-45f1-bf56-000000000006)

```text
| SV | Undvik uppvärmning i sluten behållare eller reducering av det okänsliggörande ämnet.
▼M12
P220 | Taal
| BG | Да се държи далеч от облекло и други горими материали.
| ES | Mantener alejado de la ropa y otros materiales combustibles.
| CS | Uchovávejte odděleně od oděvů a jiných hořlavých materiálů.
| DA | Holdes væk fra beklædningsgenstande og andre brændbare materialer.
| DE | Von Kleidung und anderen brennbaren Materialien fernhalten.
| ET | Hoida eemal rõivastest ja muust süttivast materjalist.
| EL | Να φυλάσσεται μακριά από ενδύματα και άλλα καύσιμα υλικά.
| EN | Keep away from clothing and other combustible materials.
| FR | Tenir à l'écart des vêtements et d'autres matières combustibles.
| GA | Coimeád glan ar éadaí agus ar ábhair indóite eile.
| HR | Čuvati odvojeno od odjeće i drugih zapaljivih materijala.
| IT | Tenere lontano da indumenti e altri materiali combustibili.
| LV | Nepieļaut saskari ar apģērbu un citiem uzliesmojošiem materiāliem.
| LT | Laikyti atokiau nuo drabužių bei kitų degiųjų medžiagų.
| HU | Ruhától és más éghető anyagoktól távol tartandó.
| MT | Żomm 'il bogħod mill-ħwejjeġ u materjali oħra li jaqbdu.
| NL | Verwijderd houden van kleding en andere brandbare materialen.
```

### eu-clp-regulation-1272-2008 p-3a6d5e031295d00f09a6ddc4 (context by lk-bf284f5c-2b18-45f1-bf56-000000000007)

```text
| SL | Gasiti z večje razdalje zaradi nevarnosti eksplozije.
| FI | Sammuta palo etäältä räjähdysvaaran takia.
| SV | Bekämpa branden på avstånd på grund av explosionsrisken.
P376 | Taal
| BG | Спрете теча, ако е безопасно.
| ES | Detener la fuga, si no hay peligro en hacerlo.
| CS | Zastavte únik, můžete-li tak učinit bez rizika.
| DA | Stands lækagen, hvis dette er sikkert.
| DE | Undichtigkeit beseitigen, wenn gefahrlos möglich.
| ET | Leke peatada, kui seda on võimalik teha ohutult.
| EL | Σταματήστε τη διαρροή, εφόσον δεν υπάρχει κίνδυνος.
| EN | Stop leak if safe to do so.
| FR | Obturer la fuite si cela peut se faire sans danger.
| GA | Cuir stop leis an sceitheadh má tá sé sábháilte é sin a dhéanamh.
▼M5
| HR | Ako je sigurno, zaustaviti istjecanje.
▼B
| IT | Bloccare la perdita se non c’è pericolo.
| LV | Apstādināt noplūdi, ja to var izdarīt drošā veidā.
| LT | Sustabdyti nuotėkį, jeigu galima saugiai tai padaryti.
```

### eu-clp-regulation-1272-2008 p-031de7e92e38c98ccdaa4db1 (cited by lk-bf284f5c-2b18-45f1-bf56-000000000007, lk-bf284f5c-2b18-45f1-bf56-000000000008)

```text
| HU | Meg kell szüntetni a szivárgást, ha ez biztonságosan megtehető.
| MT | Waqqaf it-tnixxija jekk ma jkunx hemm periklu.
| NL | Het lek dichten als dat veilig gedaan kan worden.
| PL | Jeżeli jest to bezpieczne zahamować wyciek.
| PT | Deter a fuga se tal puder ser feito em segurança.
| RO | Opriți scurgerea, dacă acest lucru se poate face în siguranță.
| SK | Zastavte únik, ak je to bezpečné.
| SL | Zaustaviti puščanje, če je varno.
| FI | Sulje vuoto, jos sen voi tehdä turvallisesti.
| SV | Stoppa läckan om det kan göras på ett säkert sätt.
P377 | Taal
| BG | Пожар от изтекъл газ: Не гасете освен при възможност за безопасно отстраняване на теча.
| ES | Fuga de gas en llamas: No apagar, salvo si la fuga puede detenerse sin peligro.
| CS | Požár unikajícího plynu: Nehaste, nelze-li únik bezpečně zastavit.
| DA | Brand fra udsivende gas: Sluk ikke, medmindre det er sikkert at stoppe lækagen.
| DE | Brand von ausströmendem Gas: Nicht löschen, bis Undichtigkeit gefahrlos beseitigt werden kann.
| ET | Lekkiva gaasi põlemise korral mitte kustutada, välja arvatud juhul, kui leket on võimalik ohutult peatada.
| EL | Διαρροή φλεγόμενου αερίου: Μην την σβήσετε, εκτός εάν μπορείτε να σταματήσετε τη διαρροή χωρίς κίνδυνο.
| EN | Leaking gas fire: Do not extinguish, unless leak can be stopped safely.
| FR | Fuite de gaz enflammé: Ne pas éteindre si la fuite ne peut pas être arrêtée sans danger.
```

### eu-clp-regulation-1272-2008 p-c80f6d410add0d2bf97c736c (cited by lk-bf284f5c-2b18-45f1-bf56-000000000007, lk-bf284f5c-2b18-45f1-bf56-000000000008)

```text
| GA | Tine gháis ag sceitheadh: Ná múch, mura i ndán agus gur féidir stop a chur leis an sceitheadh go sábháilte.
▼M5
| HR | Požar zbog istjecanja plina: ne gasiti ako nije moguće sa sigurnošću zaustaviti istjecanje.
▼B
| IT | In caso d’incendio dovuto a perdita di gas, non estinguere a meno che non sia possibile bloccare la perdita senza pericolo.
| LV | Degšanas gāzes noplūde: Nedzēst, ja vien noplūdi var apstādināt drošā veidā.
| LT | Dujų nuotėkio sukeltas gaisras: Negesinti, nebent nuotėkį būtų galima saugiai sustabdyti.
| HU | Égő szivárgó gáz: Csak akkor szabad a tüzet oltani, ha a szivárgás biztonságosan megszüntethető.
| MT | Tnixxija ta' gass tan-nar: Tippruvax titfiha, sakemm it-tnixxija ma tkunx tista' titwaqqaf bla periklu.
| NL | Brand door lekkend gas: niet blussen, tenzij het lek veilig gedicht kan worden.
| PL | W przypadku płonięcia wyciekającego gazu: Nie gasić, jeżeli nie można bezpiecznie zahamować wycieku.
| PT | Incêndio por fuga de gás: não apagar, a menos que se possa deter a fuga em segurança.
| RO | Incendiu cauzat de o scurgere de gaz: nu încercați să stingeți, decât dacă scurgerea poate fi oprită în siguranță.
| SK | Požiar unikajúceho plynu: Nehaste, pokiaľ únik nemožno bezpečne zastaviť.
| SL | Požar zaradi uhajanja plina: Ne gasiti, če puščanja ni mogoče varno zaustaviti.
| FI | Vuotavasta kaasusta johtuva palo: Ei saa sammuttaa, jollei vuotoa voida pysäyttää turvallisesti.
| SV | Läckande gas som brinner: Försök inte släcka branden om inte läckan kan stoppas på ett säkert sätt.
▼M4
P378 | Taal
| BG | Използвайте…, за да загасите.
```

### eu-clp-regulation-1272-2008 p-9cc20957eedf3667c063d726 (context by lk-bf284f5c-2b18-45f1-bf56-000000000008)

```text
| ES | Utilizar… para la extinción.
| CS | K uhašení použijte…
| DA | Anvend…til brandslukning.
| DE | … zum Löschen verwenden.
| ET | Kustutamiseks kasutada…
| EL | Χρησιμοποιείστε… για να κατασβήσετε.
| EN | Use… to extinguish.
| FR | Utiliser… pour l’extinction.
| GA | Úsáid … le haghaidh múchta.
▼M8
| HR | Za gašenje rabiti …
▼M4
| IT | Utilizzare….per estinguere.
| LV | Dzēšanai izmantojiet ….
| LT | Gesinimui naudoti …
| HU | Oltásra …használandó.
| MT | Uża… biex titfi.
| NL | Blussen met …
| PL | Użyć… do gaszenia.
| PT | Para extinguir utilizar….
```

