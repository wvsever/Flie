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
  "seconds": 10.4,
  "detail": "run by the remote factory executor at 14b240e4c81919f5ef41bf28b9d3f241151c1ad0"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 6.3,
  "detail": "run by the remote factory executor at 14b240e4c81919f5ef41bf28b9d3f241151c1ad0"
 }
]
```

## lk-68597445-c612-47ae-8aba-ee85c3871606

- inputSha256: `fd1d5938acb3cf177a8e7ea307db21645587fb92ddf22a2ce478d0a614a6f4b6`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-d0f41771cba642cd320a7318 (context), eu-clp-regulation-1272-2008/p-42af2978fd14645258f6be37 (cited), eu-clp-regulation-1272-2008/p-8e8b133d626665d0406ae3b0 (context), eu-clp-regulation-1272-2008/p-61cd2a31e9b52b3136954791 (context), eu-clp-regulation-1272-2008/p-d96e06a8aeaa6bdf07a449d1 (cited), eu-clp-regulation-1272-2008/p-6cae4502e68066d33c1d5a58 (context), eu-clp-regulation-1272-2008/p-4be11a0cf21bf10898bda2e7 (context), eu-clp-regulation-1272-2008/p-a1902055f643e6dd7d03e298 (cited), eu-clp-regulation-1272-2008/p-47634e71efa6cfd6a482a210 (cited), eu-clp-regulation-1272-2008/p-c17a55f8f538bc9fa6b8677e (context), eu-clp-regulation-1272-2008/p-b6da3914aba2e8f2ef022249 (context), eu-clp-regulation-1272-2008/p-fe7d606871564549a6b095a3 (cited), eu-clp-regulation-1272-2008/p-be0633f716eaf9637aada202 (context), eu-clp-regulation-1272-2008/p-d888a7efaf28becda4cd1329 (cited), eu-clp-regulation-1272-2008/p-1b918ac944b9370e7e20fa24 (cited), eu-clp-regulation-1272-2008/p-7c946bf293af6800b68d8551 (context), eu-clp-regulation-1272-2008/p-245c0898b0b47fbb345ce186 (context), eu-clp-regulation-1272-2008/p-d146310f1f6688d219cf0aa9 (cited), eu-clp-regulation-1272-2008/p-9c820443c607e016e306e9c1 (context), eu-clp-regulation-1272-2008/p-417778be035ac2f740483f60 (context), eu-clp-regulation-1272-2008/p-f6d19ee175f54fe6a7e9e417 (cited), eu-clp-regulation-1272-2008/p-405a94abb1020db31e984abe (cited), eu-clp-regulation-1272-2008/p-a18ed797936fc5af00a04180 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-68597445-c612-47ae-8aba-ee85c3871606","kind":"reference","title":"CLP Annex IV Part 2: P102 wording in Dutch, English and French (keep out of reach of children), listed for consumer products","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-42af2978fd14645258f6be37","quote":"26. „leverancier”: een fabrikant, importeur, downstreamgebruiker of distributeur die een stof als zodanig, of in een mengsel, of een mengsel in de handel brengt;"},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-d96e06a8aeaa6bdf07a449d1","quote":"4. Indien een stof of mengsel als gevaarlijk is ingedeeld, zorgen de leveranciers ervoor dat die stof of dat mengsel geëtiketteerd en verpakt wordt overeenkomstig de titels III en IV voordat zij het in de handel brengen."},{"id":"e3","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-a1902055f643e6dd7d03e298","quote":"P102 | Taal"},{"id":"e4","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-47634e71efa6cfd6a482a210","quote":"| NL | Buiten het bereik van kinderen houden."},{"id":"e5","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-a1902055f643e6dd7d03e298","quote":"| EN | Keep out of reach of children."},{"id":"e6","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-a1902055f643e6dd7d03e298","quote":"| FR | Tenir hors de portée des enfants."},{"id":"e7","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-fe7d606871564549a6b095a3","quote":"4. De te gebruiken veiligheidsaanbevelingen staan vermeld in bijlage IV, deel 2."},{"id":"e8","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-1b918ac944b9370e7e20fa24","quote":"P102 | Buiten bereik van kinderen houden. | naar gelang van het geval | | Consumentenproducten"},{"id":"e9","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-fe7d606871564549a6b095a3","quote":"3. De veiligheidsaanbevelingen worden gekozen aan de hand van de criteria in bijlage IV, deel 1, met inachtneming van de gevarenaanduidingen en de beoogde of geïdentificeerde vormen van gebruik van de stof of het mengsel."},{"id":"e10","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-d146310f1f6688d219cf0aa9","quote":"1. Indien de keuze van de veiligheidsaanbevelingen ertoe leidt dat bepaalde veiligheidsaanbevelingen duidelijk overbodig dan wel voor de stof, het mengsel of de verpakking in kwestie duidelijk onnodig zijn, worden die veiligheidsaanbevelingen niet op het etiket vermeld."},{"id":"e11","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-d888a7efaf28becda4cd1329","quote":"Niettegenstaande artikel 22 mag de tekst van veiligheidsaanbevelingen die voorkomen op etiketten en veiligheidsinformatiebladen, enigszins afwijken van de in deze bijlage uiteengezette tekst, mits dergelijke afwijkingen bevorderlijk zijn voor de communicatie van veiligheidsinformatie en het veiligheidsadvies niet wordt afgezwakt of in het gedrang komt."},{"id":"e12","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-f6d19ee175f54fe6a7e9e417","quote":"02008R1272 — NL — 01.07.2026 — 031.001"},{"id":"e13","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-405a94abb1020db31e984abe","quote":"►M19 | VERORDENING (EU) 2019/521 VAN DE COMMISSIE van 27 maart 2019 | L 86 | 1 | 28.3.2019"}],"actor":{"text":"Supplier: the manufacturer, importer, downstream user or distributor that places the substance or mixture on the market (Art. 2(26)); it must have a hazardous product labelled before doing so (Art. 4(4)).","evidenceIds":["e1","e2"]},"action":{"text":"Annex IV part 2 gives the P102 text to be used on the label (Art. 22(4)): Dutch \"Buiten het bereik van kinderen houden.\", English \"Keep out of reach of children.\" and French \"Tenir hors de portée des enfants.\"","evidenceIds":["e3","e4","e5","e6","e7"]},"conditions":[{"text":"Annex IV part 1 lists P102 \"as appropriate\" instead of naming a hazard class, with consumer products as the condition for use.","evidenceIds":["e8"]},{"text":"The statement is chosen for the label with the Annex IV part 1 criteria, taking account of the hazard statements and the intended or identified uses (Art. 22(3)); a statement that is clearly redundant or clearly unnecessary for the product or packaging is left off the label (Art. 28(1)).","evidenceIds":["e9","e10"]}],"exceptions":[{"text":"The label text may differ slightly from the Annex IV text if this helps to communicate the safety information and does not weaken or compromise the safety advice.","evidenceIds":["e11"]}],"limitations":["Read in the archived Dutch consolidated text of 1 July 2026 (source eu-clp-regulation-1272-2008; research package rq-c5a7249c2798dea292e377bc81780f5d). That copy states that it is for information only and not legally binding. The authentic Official Journal texts of the Regulation and of the acts amending Annex IV are not archived and were not read.","Annex IV part 1 of the same copy words P102 differently in Dutch: \"Buiten bereik van kinderen houden.\". Art. 22(4) refers to part 2 for the statements to use.","The archive labels Annex IV passages \"Art. 62\" by inheritance; the actual place is Annex IV. Not an automatic chemical classification, workplace safety instruction, risk assessment or executable rule; the product-specific label and safety data sheet decide which statements apply to a product. Empty arrays do not establish absence of conditions or exceptions.","The other languages were not compared. Text for translation work only: it does not show that a product needs this statement.","LR5 improvement 2026-12-23 (Opus, session claude-20261223-b28-im1): created as the P102 successor of lk-bf284f5c-2b18-45f1-bf56-000000000005, which joined the Dutch text of P101 with the English and French texts of P102. Not yet independently reviewed."],"relationships":[{"type":"SPLIT_FROM","target":"lk-bf284f5c-2b18-45f1-bf56-000000000005","evidenceIds":["e3"],"note":"Successor for statement P102."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-07-01","evidenceIds":["e12","e13"],"note":"Date of the archived consolidated text of Regulation (EC) No 1272/2008, which holds this wording as it stood on 1 July 2026. The wording rests on Regulation (EU) 2019/521 (M19, published 28 March 2019). The start clause of this act is not archived, so the rule may have applied before 1 July 2026 in the same or an earlier wording."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-6f5f8594-9a7a-4e16-a4cf-000000000001

- inputSha256: `2da37034ea89322b031261bfab02d5b38d81683adeb4ac3771cd0f28b11ca7ce`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-d7d0c19e82d84893d7ec086d (context), eu-clp-regulation-1272-2008/p-77162c2f852fa4276dc7b85b (cited), eu-clp-regulation-1272-2008/p-23fe088294906c4aaf26fd87 (context), eu-clp-regulation-1272-2008/p-f6d19ee175f54fe6a7e9e417 (cited), eu-clp-regulation-1272-2008/p-405a94abb1020db31e984abe (cited), eu-clp-regulation-1272-2008/p-a18ed797936fc5af00a04180 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6f5f8594-9a7a-4e16-a4cf-000000000001","kind":"definition","title":"CLP Annex VI: Lead chromate (082-004-00-2)","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-77162c2f852fa4276dc7b85b","quote":"082-004-00-2 | loodchromaat | 231-846-0 | 7758-97-6 | Carc. 1B Repr. 1A STOT RE 2 Aquatic Acute 1 Aquatic Chronic 1 | H350 H360Df H373** H400 H410 | GHS08 GHS09 Dgr | H350 H360Df H373** H410 | | | 1"},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-f6d19ee175f54fe6a7e9e417","quote":"02008R1272 — NL — 01.07.2026 — 031.001"},{"id":"e3","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-405a94abb1020db31e984abe","quote":"►M16 | VERORDENING (EU) 2018/669 VAN DE COMMISSIE van 16 april 2018 | L 115 | 1 | 4.5.2018"}],"actor":{"text":"Substance classifier","evidenceIds":["e1"]},"action":{"text":"Identify the exact Annex VI entry 082-004-00-2 for Lead chromate and consider its archived classification column: Carc. 1B Repr. 1A STOT RE 2 Aquatic Acute 1 Aquatic Chronic 1. Match the entry description, identifiers and applicable notes before relying on the classification.","evidenceIds":["e1"]},"conditions":[{"text":"Only for the substance or group as defined by this particular entry; check any identity qualifiers, exclusions and notes in the quoted row.","evidenceIds":["e1"]}],"limitations":["Draft reading of archived CLP consolidated Dutch text of 1 July 2026; package rq-928b7e43351301354e4d1b815e109d95. Verify authentic publication, amendments, referenced annexes, table geometry and applicable notes.","Annex VI entries are not Article 62 despite inherited index labels. No automatic mixture classification, workplace exposure limit, permission to use a substance, or executable rule. Verify precise substance identity, product-specific safety data sheets, separate restrictions and role. Empty arrays do not establish absence of conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-07-01","evidenceIds":["e2","e3"],"note":"Date of the archived consolidated text of Regulation (EC) No 1272/2008, which holds this wording as it stood on 1 July 2026. The wording rests on Regulation (EU) 2018/669 (M16, published 4 May 2018). The start clause of this act is not archived, so the rule may have applied before 1 July 2026 in the same or an earlier wording."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-6f5f8594-9a7a-4e16-a4cf-000000000002

- inputSha256: `f86e2694108443c240b8484ce90df870248c49a9c862a13d6eebd305531fb3cc`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-d7d0c19e82d84893d7ec086d (context), eu-clp-regulation-1272-2008/p-77162c2f852fa4276dc7b85b (cited), eu-clp-regulation-1272-2008/p-23fe088294906c4aaf26fd87 (context), eu-clp-regulation-1272-2008/p-f6d19ee175f54fe6a7e9e417 (cited), eu-clp-regulation-1272-2008/p-405a94abb1020db31e984abe (cited), eu-clp-regulation-1272-2008/p-a18ed797936fc5af00a04180 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6f5f8594-9a7a-4e16-a4cf-000000000002","kind":"definition","title":"CLP Annex VI: Lead sulfochromate yellow pigment (082-009-00-X)","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-77162c2f852fa4276dc7b85b","quote":"082-009-00-X | loodsulfochromaat geel; C.I. Pigment Yellow 34; [Deze stof staat beschreven in de Colour Index onder het Colour Index Constitution Number, C.I. 77603.] | 215-693-7 | 1344-37-2 | Carc. 1B Repr. 1A STOT RE 2 Aquatic Acute 1 Aquatic Chronic 1 | H350 H360Df H373** H400 H410 | GHS08 GHS09 Dgr | H350 H360Df H373** H410 | | | 1"},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-f6d19ee175f54fe6a7e9e417","quote":"02008R1272 — NL — 01.07.2026 — 031.001"},{"id":"e3","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-405a94abb1020db31e984abe","quote":"►M16 | VERORDENING (EU) 2018/669 VAN DE COMMISSIE van 16 april 2018 | L 115 | 1 | 4.5.2018"}],"actor":{"text":"Substance classifier","evidenceIds":["e1"]},"action":{"text":"Identify the exact Annex VI entry 082-009-00-X for Lead sulfochromate yellow pigment and consider its archived classification column: Carc. 1B Repr. 1A STOT RE 2 Aquatic Acute 1 Aquatic Chronic 1. Match the entry description, identifiers and applicable notes before relying on the classification.","evidenceIds":["e1"]},"conditions":[{"text":"Only for the substance or group as defined by this particular entry; check any identity qualifiers, exclusions and notes in the quoted row.","evidenceIds":["e1"]}],"limitations":["Draft reading of archived CLP consolidated Dutch text of 1 July 2026; package rq-928b7e43351301354e4d1b815e109d95. Verify authentic publication, amendments, referenced annexes, table geometry and applicable notes.","Annex VI entries are not Article 62 despite inherited index labels. No automatic mixture classification, workplace exposure limit, permission to use a substance, or executable rule. Verify precise substance identity, product-specific safety data sheets, separate restrictions and role. Empty arrays do not establish absence of conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-07-01","evidenceIds":["e2","e3"],"note":"Date of the archived consolidated text of Regulation (EC) No 1272/2008, which holds this wording as it stood on 1 July 2026. The wording rests on Regulation (EU) 2018/669 (M16, published 4 May 2018). The start clause of this act is not archived, so the rule may have applied before 1 July 2026 in the same or an earlier wording."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-6f5f8594-9a7a-4e16-a4cf-000000000003

- inputSha256: `043a1dbb8f1a25beae5a0894d63d3b8db226d485ad7a137e245d30014c2b25ab`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-b12a69a7e90ec1c87569b211 (context), eu-clp-regulation-1272-2008/p-c9aa23b18bb6b0e10007113d (cited), eu-clp-regulation-1272-2008/p-e46efc0f414bc450c7b41642 (context), eu-clp-regulation-1272-2008/p-f6d19ee175f54fe6a7e9e417 (cited), eu-clp-regulation-1272-2008/p-405a94abb1020db31e984abe (cited), eu-clp-regulation-1272-2008/p-a18ed797936fc5af00a04180 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6f5f8594-9a7a-4e16-a4cf-000000000003","kind":"definition","title":"CLP Annex VI: Trichloroethylene (602-027-00-9)","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-c9aa23b18bb6b0e10007113d","quote":"602-027-00-9 | trichloorethyleen; trichlooretheen | 201-167-4 | 79-01-6 | Carc. 1B Muta. 2 Eye Irrit. 2 Skin Irrit. 2 STOT SE 3 Aquatic Chronic 3 | H350 H341 H319 H315 H336 H412 | GHS08 GHS07 Dgr | H350 H341 H319 H315 H336 H412"},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-f6d19ee175f54fe6a7e9e417","quote":"02008R1272 — NL — 01.07.2026 — 031.001"},{"id":"e3","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-405a94abb1020db31e984abe","quote":"►M16 | VERORDENING (EU) 2018/669 VAN DE COMMISSIE van 16 april 2018 | L 115 | 1 | 4.5.2018"}],"actor":{"text":"Substance classifier","evidenceIds":["e1"]},"action":{"text":"Identify the exact Annex VI entry 602-027-00-9 for Trichloroethylene and consider its archived classification column: Carc. 1B Muta. 2 Eye Irrit. 2 Skin Irrit. 2 STOT SE 3 Aquatic Chronic 3. Match the entry description, identifiers and applicable notes before relying on the classification.","evidenceIds":["e1"]},"conditions":[{"text":"Only for the substance or group as defined by this particular entry; check any identity qualifiers, exclusions and notes in the quoted row.","evidenceIds":["e1"]}],"limitations":["Draft reading of archived CLP consolidated Dutch text of 1 July 2026; package rq-928b7e43351301354e4d1b815e109d95. Verify authentic publication, amendments, referenced annexes, table geometry and applicable notes.","Annex VI entries are not Article 62 despite inherited index labels. No automatic mixture classification, workplace exposure limit, permission to use a substance, or executable rule. Verify precise substance identity, product-specific safety data sheets, separate restrictions and role. Empty arrays do not establish absence of conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-07-01","evidenceIds":["e2","e3"],"note":"Date of the archived consolidated text of Regulation (EC) No 1272/2008, which holds this wording as it stood on 1 July 2026. The wording rests on Regulation (EU) 2018/669 (M16, published 4 May 2018). The start clause of this act is not archived, so the rule may have applied before 1 July 2026 in the same or an earlier wording."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-6f5f8594-9a7a-4e16-a4cf-000000000004

- inputSha256: `dc6899ed60d793f382ff60ee8939a4604b1c890449afcbe18e08cb4eb9c121ba`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-b12a69a7e90ec1c87569b211 (context), eu-clp-regulation-1272-2008/p-c9aa23b18bb6b0e10007113d (cited), eu-clp-regulation-1272-2008/p-e46efc0f414bc450c7b41642 (context), eu-clp-regulation-1272-2008/p-61cd2a31e9b52b3136954791 (context), eu-clp-regulation-1272-2008/p-d96e06a8aeaa6bdf07a449d1 (cited), eu-clp-regulation-1272-2008/p-6cae4502e68066d33c1d5a58 (context), eu-clp-regulation-1272-2008/p-20a09a9fee64c7c5c3456f6c (context), eu-clp-regulation-1272-2008/p-d520f30170dc33374bf3e302 (cited), eu-clp-regulation-1272-2008/p-1350f41e21f60fd637b41dbd (context), eu-clp-regulation-1272-2008/p-8f547678badd7ce05d5b20e1 (context), eu-clp-regulation-1272-2008/p-448cc3f543ca53a8d02bfbe8 (cited), eu-clp-regulation-1272-2008/p-930f6f0e953276d4233783d4 (cited), eu-clp-regulation-1272-2008/p-bc725bdef10cab3ee3818411 (context), eu-clp-regulation-1272-2008/p-ad9b094dd66f4a6fe9656048 (context), eu-clp-regulation-1272-2008/p-3a9b38ee938a2e45c57ef8d8 (cited), eu-clp-regulation-1272-2008/p-c32a7b81f8af0b3a9ddb4bd4 (context), eu-clp-regulation-1272-2008/p-f6d19ee175f54fe6a7e9e417 (cited), eu-clp-regulation-1272-2008/p-405a94abb1020db31e984abe (cited), eu-clp-regulation-1272-2008/p-a18ed797936fc5af00a04180 (cited), eu-clp-regulation-1272-2008/p-769d9662a5b2c3624a051268 (context), eu-clp-application-dates-regulation-2025-2439/p-2e771df0230b297d19153f7a (context), eu-clp-application-dates-regulation-2025-2439/p-aa2edba3454e27b076a45e53 (cited), eu-clp-application-dates-regulation-2025-2439/p-ac9bd87bfff7f6e06f31ec77 (context), eu-clp-amending-regulation-2024-2865/p-31ddef16234172b5519a5897 (context), eu-clp-amending-regulation-2024-2865/p-ce8299b82baa61d84e993d68 (cited), eu-clp-amending-regulation-2024-2865/p-4a0dea3be6a74742c13b0d83 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6f5f8594-9a7a-4e16-a4cf-000000000004","kind":"obligation","title":"CLP Article 4(3) and Annex VI entry 602-039-00-4: polychlorinated biphenyls (PCB) must be classified at least as STOT RE 2, and as Aquatic Acute 1 and Aquatic Chronic 1; STOT RE 2 applies to mixtures from 0.005 %","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-c9aa23b18bb6b0e10007113d","quote":"602-039-00-4 | polychloorbifenylen; pcb | 215-648-1 | 1336-36-3 | STOT RE 2 * Aquatic Acute 1 Aquatic Chronic 1 | H373 ** H400 H410 | GHS08 GHS09 Wng | H373 ** H410 | | STOT RE 2; H373: C ≥ 0,005 % | C"},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-d96e06a8aeaa6bdf07a449d1","quote":"1. Fabrikanten, importeurs en downstreamgebruikers delen stoffen en mengsels in overeenkomstig titel II alvorens zij ze in de handel brengen."},{"id":"e3","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-d96e06a8aeaa6bdf07a449d1","quote":"3. Indien voor een stof een geharmoniseerde indeling en etikettering overeenkomstig titel V geldt op grond van een vermelding in deel 3 van bijlage VI wordt de stof overeenkomstig die vermelding ingedeeld en wordt de indeling van de stof overeenkomstig titel II voor de onder die vermelding vallende gevarenklassen, onderverdelingen, of vormen of fysische toestanden niet bepaald."},{"id":"e4","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-d520f30170dc33374bf3e302","quote":"maar met een algemene gevarenaanduiding waarin de blootstellingsroute niet wordt genoemd, aangezien de daarvoor benodigde informatie niet beschikbaar is.\nDie gevarenaanduidingen zijn in tabel 3 met ** aangegeven."},{"id":"e5","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-d96e06a8aeaa6bdf07a449d1","quote":"De geharmoniseerde indeling van die stof is van toepassing op alle vormen of fysische toestanden ervan, tenzij een vermelding in deel 3 van bijlage VI bepaalt dat een geharmoniseerde indeling van toepassing is op een specifieke vorm of fysische toestand van die stof."},{"id":"e6","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-d96e06a8aeaa6bdf07a449d1","quote":"Wanneer de stof echter ook binnen een of meer gevarenklassen of onderverdelingen daarvan valt of zich in een vorm of fysische toestand bevindt die niet onder een vermelding in bijlage VI, deel 3, valt, wordt voor die gevarenklassen, onderverdelingen en vormen of fysische toestanden de indeling van die stof bepaald overeenkomstig titel II."},{"id":"e7","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-448cc3f543ca53a8d02bfbe8","quote":"Noot C\nSommige organische stoffen kunnen in de vorm van een specifiek isomeer of als mengsel van verschillende isomeren op de markt worden gebracht."},{"id":"e8","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-930f6f0e953276d4233783d4","quote":"In dat geval moet de leverancier op het etiket vermelden of de stof een specifiek isomeer of een mengsel van isomeren is."},{"id":"e9","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-d520f30170dc33374bf3e302","quote":"In dat geval wordt de indeling in deze bijlage als minimumindeling beschouwd. Die indeling geldt als geen van de onderstaande voorwaarden van toepassing is:\n— de fabrikant of importeur heeft toegang tot gegevens of andere informatie als omschreven in bijlage I, deel 1, die leidt tot indeling in een ernstigere categorie dan de minimumindeling. In dat geval geldt de indeling in de ernstigste categorie;\n— de minimumindeling kan worden verfijnd met behulp van de omzettingstabel in bijlage VII als de fabrikant of importeur de fysische toestand van de stof die in de test betreffende acute toxiciteit bij inademing is gebruikt, kent. De indeling die resulteert uit bijlage VII komt dan in de plaats van de in deze bijlage vermelde minimumindeling, als die anders is.\nWanneer een minimumindeling voor een categorie geldt, is dat in de kolom „Indeling” in tabel 3 met * aangegeven."},{"id":"e10","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-d96e06a8aeaa6bdf07a449d1","quote":"6. Bij het vervullen van hun verantwoordelijkheden als bedoeld in de leden 1 en 4, kunnen downstreamgebruikers de indeling van een stof of mengsel gebruiken zoals die overeenkomstig titel II door een actor in de toeleveringsketen is bepaald, mits zij de samenstelling van de stof of het mengsel niet wijzigen."},{"id":"e11","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-448cc3f543ca53a8d02bfbe8","quote":"De specifieke concentratiegrenzen en geharmoniseerde ATE's moeten door de fabrikant, importeur of downstreamgebruiker worden gebruikt voor de indeling van een mengsel dat die stof bevat."},{"id":"e12","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-448cc3f543ca53a8d02bfbe8","quote":"Tenzij anders vermeld, worden de concentratiegrenzen uitgedrukt als gewichtspercentage van de stof, berekend ten opzichte van het totaalgewicht van het mengsel."},{"id":"e13","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-448cc3f543ca53a8d02bfbe8","quote":"Indien in deze bijlage geen specifieke concentratiegrenzen voor een bepaalde categorie zijn aangegeven, gelden de algemene concentratiegrenzen van bijlage I voor de indeling van stoffen die bepaalde verontreinigingen, additieven of afzonderlijke bestanddelen bevatten, of voor mengsels."},{"id":"e14","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-3a9b38ee938a2e45c57ef8d8","quote":"Indien in deel 3 van bijlage VI geen M-factor is opgenomen voor stoffen die ingedeeld zijn als gevaarlijk voor het aquatisch milieu, acuut categorie 1 of chronisch categorie 1, wijst de fabrikant, importeur of downstreamgebruiker evenwel een M-factor toe op basis van de beschikbare gegevens voor de stof."},{"id":"e15","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-448cc3f543ca53a8d02bfbe8","quote":"Is in tabel 3 geen M-factor aangegeven, dan bepaalt de fabrikant, importeur of downstreamgebruiker op basis van de voor de stof beschikbare gegevens een of meer M-factoren."},{"id":"e16","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-f6d19ee175f54fe6a7e9e417","quote":"02008R1272 — NL — 01.07.2026 — 031.001"},{"id":"e17","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-405a94abb1020db31e984abe","quote":"►M15 | VERORDENING (EU) 2017/776 VAN DE COMMISSIE van 4 mei 2017 | L 116 | 1 | 5.5.2017"},{"id":"e18","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-405a94abb1020db31e984abe","quote":"►M16 | VERORDENING (EU) 2018/669 VAN DE COMMISSIE van 16 april 2018 | L 115 | 1 | 4.5.2018"},{"id":"e19","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-a18ed797936fc5af00a04180","quote":"►M37 | VERORDENING (EU) 2024/2865 VAN HET EUROPEES PARLEMENT EN DE RAAD van 23 oktober 2024 | L 2865 | 1 | 20.11.2024"},{"id":"e20","sourceId":"eu-clp-application-dates-regulation-2025-2439","passageId":"p-aa2edba3454e27b076a45e53","quote":"“2. Artikel 1, punt 3, punt b), artikel 1, punten 4 tot en met 7, artikel 1, punt 12, punt a), artikel 1, punt 13, artikel 1, punt 15, punt a) en b), artikel 1, punten 17, 18, 22 en 23, bijlage I, punten 4, 8, 10 en 11, en bijlage II, punt 1, zijn van toepassing met ingang van 1 juli 2026.”"},{"id":"e21","sourceId":"eu-clp-amending-regulation-2024-2865","passageId":"p-ce8299b82baa61d84e993d68","quote":"artikel 10 wordt vervangen door:"}],"actor":{"text":"Manufacturers, importers and downstream users that place the substance on the market (Article 4(1)).","evidenceIds":["e2"]},"action":{"text":"Must classify the substance in accordance with Annex VI entry 602-039-00-4: STOT RE 2 * (H373 **), Aquatic Acute 1 (H400) and Aquatic Chronic 1 (H410). For the hazard classes covered by the entry, no separate classification under Title II is made (Article 4(3)). The entry marks H373 with **: the statement names no route of exposure because the information needed for that was not available (Annex VI, 1.2.2).","evidenceIds":["e1","e3","e4"]},"conditions":[{"text":"The substance is polychlorinated biphenyls, PCB (EC 215-648-1, CAS 1336-36-3). The harmonised classification applies to all forms and physical states of the substance; this entry names no specific form or state.","evidenceIds":["e1","e5"]},{"text":"Hazard classes, differentiations, forms or physical states that the entry does not cover are not settled by it: for those the substance is classified under Title II.","evidenceIds":["e6"]},{"text":"Note C applies: the supplier must state on the label whether the substance is a specific isomer or a mixture of isomers.","evidenceIds":["e1","e7","e8"]}],"exceptions":[{"text":"STOT RE 2 is marked * and therefore a minimum classification. It gives way in two cases. (a) The manufacturer or importer has access to data or other information, as described in Annex I part 1, that lead to a more severe category: the most severe category then applies. (b) The manufacturer or importer knows the physical state of the substance used in the test for acute inhalation toxicity, and the conversion table in Annex VII gives a different classification: that classification then replaces the minimum (Annex VI, 1.2.1).","evidenceIds":["e1","e9"]},{"text":"To meet its classification duty, a downstream user may take over the classification that an actor in the supply chain determined under Title II, provided that it does not change the composition of the substance or mixture (Article 4(6)).","evidenceIds":["e10"]}],"timing":[{"text":"Before the substance is placed on the market (Article 4(1)).","evidenceIds":["e2"]}],"quantities":[{"text":"Specific concentration limits (C = concentration) in the entry: STOT RE 2 (H373) at C ≥ 0.005 %. The manufacturer, importer or downstream user must use them to classify a mixture that contains the substance (Annex VI, 1.1.2.3). They are percentages by weight of the total weight of the mixture.","evidenceIds":["e1","e11","e12"]},{"text":"For categories without a specific limit in the entry, the general concentration limits of Annex I apply to mixtures (Annex VI, 1.1.2.3).","evidenceIds":["e1","e13"]},{"text":"The entry gives no M-factor although it includes Aquatic Acute 1 and Aquatic Chronic 1. The manufacturer, importer or downstream user must therefore assign one from the available data for the substance (Article 10(5); Annex VI, 1.1.2.3).","evidenceIds":["e1","e14","e15"]}],"limitations":["This record concerns classification only. Whether PCB may still be placed on the market, used or kept is governed by other legislation that was not read here.","Read in the archived Dutch consolidated text of 1 July 2026 (source eu-clp-regulation-1272-2008). That copy states that it is for information only and not legally binding. The authentic Official Journal texts of the Regulation and of the acts that inserted or amended this entry are not archived and were not read. UNKNOWN: whether an act not yet included in that copy changes this entry.","Article 4(2), on substances that are not placed on the market but must be registered or notified, and the labelling rules are not worked out here. The limits of Annex I were not read for this record.","Article 61(7) contains a transitional rule until 1 July 2028 for substances and mixtures placed on the market before 1 July 2026 and classified under, among others, the earlier text of Article 10. Its effect on the M-factor duty was not analysed.","The archive labels Annex VI passages \"Art. 62\" by inheritance; the actual place is Annex VI. Not a workplace exposure limit, a permission or ban to use a substance, or an executable rule. The record does not classify any product: the exact substance, its form and the product's safety data sheet decide. Empty arrays do not establish absence of conditions or exceptions.","LR5 improvement 2026-12-23 (Opus, session claude-20261223-b28-im3): the duty of Article 4(3), its actors, the meaning of * and **, the concentration limit, Note C and the missing M-factor were added. Not yet independently reviewed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-07-01","evidenceIds":["e16","e17","e18","e19","e20","e21"],"note":"Date of the archived consolidated text of Regulation (EC) No 1272/2008, which holds this wording as it stood on 1 July 2026. The wording rests on Regulation (EU) 2017/776 (M15, published 5 May 2017); Regulation (EU) 2018/669 (M16, published 4 May 2018). The start clause of these acts is not archived, so the rule may have applied before 1 July 2026 in the same or an earlier wording. The M-factor rule in Art. 10(5) starts on the same day: Art. 2(2) of Regulation (EU) 2024/2865, as amended, lets the new Art. 10 apply from 1 July 2026. Art. 61(7) has a transitional rule until 1 July 2028 for products placed on the market before that day."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-6f5f8594-9a7a-4e16-a4cf-000000000005

- inputSha256: `5ba0096a1462e56778cc8c72bed69ba3ae9e64891aaf9d4755979765691b983e`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-417b290c31b0b1ec98d3c608 (context), eu-clp-regulation-1272-2008/p-6cea57926a7940808d1a7a9e (cited), eu-clp-regulation-1272-2008/p-632c54df0ae16bd915835b4f (context), eu-clp-regulation-1272-2008/p-f6d19ee175f54fe6a7e9e417 (cited), eu-clp-regulation-1272-2008/p-405a94abb1020db31e984abe (cited), eu-clp-regulation-1272-2008/p-a18ed797936fc5af00a04180 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6f5f8594-9a7a-4e16-a4cf-000000000005","kind":"definition","title":"CLP Annex VI: Hexabromocyclododecane (602-109-00-4)","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-6cea57926a7940808d1a7a9e","quote":"602-109-00-4 | hexabroomcyclododecaan [1] 1,2,5,6,9,10-hexabroomcyclododecaan [2] | 247-148-4 [1] 221-695-9[2] | 25637-99-4[1] 3194-55-6[2] | Repr. 2 Lact. | H361 H362 | GHS08 Wng | H361 H362"},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-f6d19ee175f54fe6a7e9e417","quote":"02008R1272 — NL — 01.07.2026 — 031.001"},{"id":"e3","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-405a94abb1020db31e984abe","quote":"►M16 | VERORDENING (EU) 2018/669 VAN DE COMMISSIE van 16 april 2018 | L 115 | 1 | 4.5.2018"}],"actor":{"text":"Substance classifier","evidenceIds":["e1"]},"action":{"text":"Identify the exact Annex VI entry 602-109-00-4 for Hexabromocyclododecane and consider its archived classification column: Repr. 2 Lact.. Match the entry description, identifiers and applicable notes before relying on the classification.","evidenceIds":["e1"]},"conditions":[{"text":"Only for the substance or group as defined by this particular entry; check any identity qualifiers, exclusions and notes in the quoted row.","evidenceIds":["e1"]}],"limitations":["Draft reading of archived CLP consolidated Dutch text of 1 July 2026; package rq-928b7e43351301354e4d1b815e109d95. Verify authentic publication, amendments, referenced annexes, table geometry and applicable notes.","Annex VI entries are not Article 62 despite inherited index labels. No automatic mixture classification, workplace exposure limit, permission to use a substance, or executable rule. Verify precise substance identity, product-specific safety data sheets, separate restrictions and role. Empty arrays do not establish absence of conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-07-01","evidenceIds":["e2","e3"],"note":"Date of the archived consolidated text of Regulation (EC) No 1272/2008, which holds this wording as it stood on 1 July 2026. The wording rests on Regulation (EU) 2018/669 (M16, published 4 May 2018). The start clause of this act is not archived, so the rule may have applied before 1 July 2026 in the same or an earlier wording."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-6f5f8594-9a7a-4e16-a4cf-000000000006

- inputSha256: `6ad3ea408e17323a2bb716de8ac5d674b03bda51d07be9f9b72746c6f0e72f52`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-417b290c31b0b1ec98d3c608 (context), eu-clp-regulation-1272-2008/p-6cea57926a7940808d1a7a9e (cited), eu-clp-regulation-1272-2008/p-632c54df0ae16bd915835b4f (context), eu-clp-regulation-1272-2008/p-61cd2a31e9b52b3136954791 (context), eu-clp-regulation-1272-2008/p-d96e06a8aeaa6bdf07a449d1 (cited), eu-clp-regulation-1272-2008/p-6cae4502e68066d33c1d5a58 (context), eu-clp-regulation-1272-2008/p-20a09a9fee64c7c5c3456f6c (context), eu-clp-regulation-1272-2008/p-d520f30170dc33374bf3e302 (cited), eu-clp-regulation-1272-2008/p-1350f41e21f60fd637b41dbd (context), eu-clp-regulation-1272-2008/p-8f547678badd7ce05d5b20e1 (context), eu-clp-regulation-1272-2008/p-448cc3f543ca53a8d02bfbe8 (cited), eu-clp-regulation-1272-2008/p-930f6f0e953276d4233783d4 (context), eu-clp-regulation-1272-2008/p-f6d19ee175f54fe6a7e9e417 (cited), eu-clp-regulation-1272-2008/p-405a94abb1020db31e984abe (cited), eu-clp-regulation-1272-2008/p-a18ed797936fc5af00a04180 (cited), eu-clp-regulation-1272-2008/p-769d9662a5b2c3624a051268 (context), eu-clp-application-dates-regulation-2025-2439/p-2e771df0230b297d19153f7a (context), eu-clp-application-dates-regulation-2025-2439/p-aa2edba3454e27b076a45e53 (cited), eu-clp-application-dates-regulation-2025-2439/p-ac9bd87bfff7f6e06f31ec77 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6f5f8594-9a7a-4e16-a4cf-000000000006","kind":"obligation","title":"CLP Article 4(3) and Annex VI entry 603-001-00-X: methanol must be classified as Flam. Liq. 2, Acute Tox. 3 (minimum; H331, H311, H301) and STOT SE 1, with specific concentration limits for mixtures","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-6cea57926a7940808d1a7a9e","quote":"603-001-00-X | methanol | 200-659-6 | 67-56-1 | Flam. Liq. 2 Acute Tox. 3 * Acute Tox. 3 * Acute Tox. 3 * STOT SE 1 | H225 H331 H311 H301 H370 ** | GHS02 GHS06 GHS08 Dgr | H225 H331 H311 H301 H370 ** | | * STOT SE 1; H370: C≥10 % STOT SE 2; H371: 3 % ≤ C<10 %"},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-d96e06a8aeaa6bdf07a449d1","quote":"1. Fabrikanten, importeurs en downstreamgebruikers delen stoffen en mengsels in overeenkomstig titel II alvorens zij ze in de handel brengen."},{"id":"e3","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-d96e06a8aeaa6bdf07a449d1","quote":"3. Indien voor een stof een geharmoniseerde indeling en etikettering overeenkomstig titel V geldt op grond van een vermelding in deel 3 van bijlage VI wordt de stof overeenkomstig die vermelding ingedeeld en wordt de indeling van de stof overeenkomstig titel II voor de onder die vermelding vallende gevarenklassen, onderverdelingen, of vormen of fysische toestanden niet bepaald."},{"id":"e4","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-d520f30170dc33374bf3e302","quote":"maar met een algemene gevarenaanduiding waarin de blootstellingsroute niet wordt genoemd, aangezien de daarvoor benodigde informatie niet beschikbaar is.\nDie gevarenaanduidingen zijn in tabel 3 met ** aangegeven."},{"id":"e5","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-d96e06a8aeaa6bdf07a449d1","quote":"De geharmoniseerde indeling van die stof is van toepassing op alle vormen of fysische toestanden ervan, tenzij een vermelding in deel 3 van bijlage VI bepaalt dat een geharmoniseerde indeling van toepassing is op een specifieke vorm of fysische toestand van die stof."},{"id":"e6","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-d96e06a8aeaa6bdf07a449d1","quote":"Wanneer de stof echter ook binnen een of meer gevarenklassen of onderverdelingen daarvan valt of zich in een vorm of fysische toestand bevindt die niet onder een vermelding in bijlage VI, deel 3, valt, wordt voor die gevarenklassen, onderverdelingen en vormen of fysische toestanden de indeling van die stof bepaald overeenkomstig titel II."},{"id":"e7","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-d520f30170dc33374bf3e302","quote":"In dat geval wordt de indeling in deze bijlage als minimumindeling beschouwd. Die indeling geldt als geen van de onderstaande voorwaarden van toepassing is:\n— de fabrikant of importeur heeft toegang tot gegevens of andere informatie als omschreven in bijlage I, deel 1, die leidt tot indeling in een ernstigere categorie dan de minimumindeling. In dat geval geldt de indeling in de ernstigste categorie;\n— de minimumindeling kan worden verfijnd met behulp van de omzettingstabel in bijlage VII als de fabrikant of importeur de fysische toestand van de stof die in de test betreffende acute toxiciteit bij inademing is gebruikt, kent. De indeling die resulteert uit bijlage VII komt dan in de plaats van de in deze bijlage vermelde minimumindeling, als die anders is.\nWanneer een minimumindeling voor een categorie geldt, is dat in de kolom „Indeling” in tabel 3 met * aangegeven."},{"id":"e8","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-d96e06a8aeaa6bdf07a449d1","quote":"6. Bij het vervullen van hun verantwoordelijkheden als bedoeld in de leden 1 en 4, kunnen downstreamgebruikers de indeling van een stof of mengsel gebruiken zoals die overeenkomstig titel II door een actor in de toeleveringsketen is bepaald, mits zij de samenstelling van de stof of het mengsel niet wijzigen."},{"id":"e9","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-448cc3f543ca53a8d02bfbe8","quote":"De specifieke concentratiegrenzen en geharmoniseerde ATE's moeten door de fabrikant, importeur of downstreamgebruiker worden gebruikt voor de indeling van een mengsel dat die stof bevat."},{"id":"e10","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-448cc3f543ca53a8d02bfbe8","quote":"Tenzij anders vermeld, worden de concentratiegrenzen uitgedrukt als gewichtspercentage van de stof, berekend ten opzichte van het totaalgewicht van het mengsel."},{"id":"e11","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-448cc3f543ca53a8d02bfbe8","quote":"Indien in deze bijlage geen specifieke concentratiegrenzen voor een bepaalde categorie zijn aangegeven, gelden de algemene concentratiegrenzen van bijlage I voor de indeling van stoffen die bepaalde verontreinigingen, additieven of afzonderlijke bestanddelen bevatten, of voor mengsels."},{"id":"e12","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-d520f30170dc33374bf3e302","quote":"Het teken * is ook te vinden in de kolom „Specifieke concentratiegrenzen, M-factoren en ATE's”, waar het aangeeft dat de vermelding in kwestie specifieke concentratiegrenzen had overeenkomstig Richtlijn 67/548/EEG voor acute toxiciteit. Deze concentratiegrenzen kunnen niet worden omgezet in concentratiegrenzen overeenkomstig deze verordening, met name wanneer een minimumindeling is vermeld. Wanneer er een asterisk * staat, kan het nodig zijn voor deze vermelding bijzondere aandacht te besteden aan de indeling voor acute toxiciteit."},{"id":"e13","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-f6d19ee175f54fe6a7e9e417","quote":"02008R1272 — NL — 01.07.2026 — 031.001"},{"id":"e14","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-405a94abb1020db31e984abe","quote":"►M15 | VERORDENING (EU) 2017/776 VAN DE COMMISSIE van 4 mei 2017 | L 116 | 1 | 5.5.2017"},{"id":"e15","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-405a94abb1020db31e984abe","quote":"►M16 | VERORDENING (EU) 2018/669 VAN DE COMMISSIE van 16 april 2018 | L 115 | 1 | 4.5.2018"},{"id":"e16","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-a18ed797936fc5af00a04180","quote":"►M37 | VERORDENING (EU) 2024/2865 VAN HET EUROPEES PARLEMENT EN DE RAAD van 23 oktober 2024 | L 2865 | 1 | 20.11.2024"},{"id":"e17","sourceId":"eu-clp-application-dates-regulation-2025-2439","passageId":"p-aa2edba3454e27b076a45e53","quote":"“2. Artikel 1, punt 3, punt b), artikel 1, punten 4 tot en met 7, artikel 1, punt 12, punt a), artikel 1, punt 13, artikel 1, punt 15, punt a) en b), artikel 1, punten 17, 18, 22 en 23, bijlage I, punten 4, 8, 10 en 11, en bijlage II, punt 1, zijn van toepassing met ingang van 1 juli 2026.”"}],"actor":{"text":"Manufacturers, importers and downstream users that place the substance on the market (Article 4(1)).","evidenceIds":["e2"]},"action":{"text":"Must classify the substance in accordance with Annex VI entry 603-001-00-X: Flam. Liq. 2 (H225), Acute Tox. 3 * (H331), Acute Tox. 3 * (H311), Acute Tox. 3 * (H301) and STOT SE 1 (H370 **). For the hazard classes covered by the entry, no separate classification under Title II is made (Article 4(3)). The entry marks H370 with **: the statement names no route of exposure because the information needed for that was not available (Annex VI, 1.2.2).","evidenceIds":["e1","e3","e4"]},"conditions":[{"text":"The substance is methanol (EC 200-659-6, CAS 67-56-1). The harmonised classification applies to all forms and physical states of the substance; this entry names no specific form or state.","evidenceIds":["e1","e5"]},{"text":"Hazard classes, differentiations, forms or physical states that the entry does not cover are not settled by it: for those the substance is classified under Title II.","evidenceIds":["e6"]}],"exceptions":[{"text":"The three Acute Tox. 3 categories are marked * and therefore a minimum classification. It gives way in two cases. (a) The manufacturer or importer has access to data or other information, as described in Annex I part 1, that lead to a more severe category: the most severe category then applies. (b) The manufacturer or importer knows the physical state of the substance used in the test for acute inhalation toxicity, and the conversion table in Annex VII gives a different classification: that classification then replaces the minimum (Annex VI, 1.2.1).","evidenceIds":["e1","e7"]},{"text":"To meet its classification duty, a downstream user may take over the classification that an actor in the supply chain determined under Title II, provided that it does not change the composition of the substance or mixture (Article 4(6)).","evidenceIds":["e8"]}],"timing":[{"text":"Before the substance is placed on the market (Article 4(1)).","evidenceIds":["e2"]}],"quantities":[{"text":"Specific concentration limits (C = concentration) in the entry: STOT SE 1 (H370) at C ≥ 10 %; STOT SE 2 (H371) at 3 % ≤ C < 10 %. The manufacturer, importer or downstream user must use them to classify a mixture that contains the substance (Annex VI, 1.1.2.3). They are percentages by weight of the total weight of the mixture.","evidenceIds":["e1","e9","e10"]},{"text":"For categories without a specific limit in the entry, the general concentration limits of Annex I apply to mixtures (Annex VI, 1.1.2.3).","evidenceIds":["e1","e11"]},{"text":"The entry also has a * in the column for concentration limits: it once had acute toxicity limits under Directive 67/548/EEG that could not be converted, so the classification for acute toxicity may need particular attention (Annex VI, 1.2.1).","evidenceIds":["e1","e12"]}],"limitations":["Read in the archived Dutch consolidated text of 1 July 2026 (source eu-clp-regulation-1272-2008). That copy states that it is for information only and not legally binding. The authentic Official Journal texts of the Regulation and of the acts that inserted or amended this entry are not archived and were not read. UNKNOWN: whether an act not yet included in that copy changes this entry.","Article 4(2), on substances that are not placed on the market but must be registered or notified, and the labelling rules are not worked out here. The entry gives no acute toxicity estimate (ATE); the limits of Annex I were not read for this record.","The archive labels Annex VI passages \"Art. 62\" by inheritance; the actual place is Annex VI. Not a workplace exposure limit, a permission or ban to use a substance, or an executable rule. The record does not classify any product: the exact substance, its form and the product's safety data sheet decide. Empty arrays do not establish absence of conditions or exceptions.","LR5 improvement 2026-12-23 (Opus, session claude-20261223-b28-im3): the duty of Article 4(3), its actors, the meaning of * and ** and the concentration limits were added. Not yet independently reviewed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-07-01","evidenceIds":["e13","e14","e15","e16","e17"],"note":"Date of the archived consolidated text of Regulation (EC) No 1272/2008, which holds this wording as it stood on 1 July 2026. The wording rests on Regulation (EU) 2017/776 (M15, published 5 May 2017); Regulation (EU) 2018/669 (M16, published 4 May 2018). The start clause of these acts is not archived, so the rule may have applied before 1 July 2026 in the same or an earlier wording. Art. 4(3) in this wording comes from Regulation (EU) 2024/2865 (M37), point 3(a) of its Art. 1; the list in its Art. 2(2), as amended, names only point 3(b) for 1 July 2026 and does not defer point 3(a)."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-6f5f8594-9a7a-4e16-a4cf-000000000007

- inputSha256: `ca5c24fee429cb4c641544f3d4e164b5befed424a07577f237b99358746ff345`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-417b290c31b0b1ec98d3c608 (context), eu-clp-regulation-1272-2008/p-6cea57926a7940808d1a7a9e (cited), eu-clp-regulation-1272-2008/p-632c54df0ae16bd915835b4f (context), eu-clp-regulation-1272-2008/p-f6d19ee175f54fe6a7e9e417 (cited), eu-clp-regulation-1272-2008/p-405a94abb1020db31e984abe (cited), eu-clp-regulation-1272-2008/p-a18ed797936fc5af00a04180 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6f5f8594-9a7a-4e16-a4cf-000000000007","kind":"definition","title":"CLP Annex VI: Ethanol (603-002-00-5)","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-6cea57926a7940808d1a7a9e","quote":"603-002-00-5 | ethanol; ethylalcohol | 200-578-6 | 64-17-5 | Flam. Liq. 2 | H225 | GHS02 Dgr | H225"},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-f6d19ee175f54fe6a7e9e417","quote":"02008R1272 — NL — 01.07.2026 — 031.001"},{"id":"e3","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-405a94abb1020db31e984abe","quote":"►M16 | VERORDENING (EU) 2018/669 VAN DE COMMISSIE van 16 april 2018 | L 115 | 1 | 4.5.2018"}],"actor":{"text":"Substance classifier","evidenceIds":["e1"]},"action":{"text":"Identify the exact Annex VI entry 603-002-00-5 for Ethanol and consider its archived classification column: Flam. Liq. 2. Match the entry description, identifiers and applicable notes before relying on the classification.","evidenceIds":["e1"]},"conditions":[{"text":"Only for the substance or group as defined by this particular entry; check any identity qualifiers, exclusions and notes in the quoted row.","evidenceIds":["e1"]}],"limitations":["Draft reading of archived CLP consolidated Dutch text of 1 July 2026; package rq-928b7e43351301354e4d1b815e109d95. Verify authentic publication, amendments, referenced annexes, table geometry and applicable notes.","Annex VI entries are not Article 62 despite inherited index labels. No automatic mixture classification, workplace exposure limit, permission to use a substance, or executable rule. Verify precise substance identity, product-specific safety data sheets, separate restrictions and role. Empty arrays do not establish absence of conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-07-01","evidenceIds":["e2","e3"],"note":"Date of the archived consolidated text of Regulation (EC) No 1272/2008, which holds this wording as it stood on 1 July 2026. The wording rests on Regulation (EU) 2018/669 (M16, published 4 May 2018). The start clause of this act is not archived, so the rule may have applied before 1 July 2026 in the same or an earlier wording."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-6f5f8594-9a7a-4e16-a4cf-000000000008

- inputSha256: `08be4947fad8b7a0c344c3dfd5fd907cf0a9b59aaee84a76ca9960ef8170f007`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-20035bb141b637cd61990ac6 (context), eu-clp-regulation-1272-2008/p-77075f83365a9dd160d3df4f (cited), eu-clp-regulation-1272-2008/p-e1c25c74e4780efc778b0b1f (context), eu-clp-regulation-1272-2008/p-61cd2a31e9b52b3136954791 (context), eu-clp-regulation-1272-2008/p-d96e06a8aeaa6bdf07a449d1 (cited), eu-clp-regulation-1272-2008/p-6cae4502e68066d33c1d5a58 (context), eu-clp-regulation-1272-2008/p-8f547678badd7ce05d5b20e1 (context), eu-clp-regulation-1272-2008/p-448cc3f543ca53a8d02bfbe8 (cited), eu-clp-regulation-1272-2008/p-930f6f0e953276d4233783d4 (context), eu-clp-regulation-1272-2008/p-f6d19ee175f54fe6a7e9e417 (cited), eu-clp-regulation-1272-2008/p-405a94abb1020db31e984abe (cited), eu-clp-regulation-1272-2008/p-a18ed797936fc5af00a04180 (cited), eu-clp-regulation-1272-2008/p-769d9662a5b2c3624a051268 (context), eu-clp-application-dates-regulation-2025-2439/p-2e771df0230b297d19153f7a (context), eu-clp-application-dates-regulation-2025-2439/p-aa2edba3454e27b076a45e53 (cited), eu-clp-application-dates-regulation-2025-2439/p-ac9bd87bfff7f6e06f31ec77 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6f5f8594-9a7a-4e16-a4cf-000000000008","kind":"obligation","title":"CLP Article 4(3) and Annex VI entry 607-002-00-6: acetic acid … % must be classified as Flam. Liq. 3 and Skin Corr. 1A; Skin Corr. 1A applies from 90 %, and weaker solutions fall under Skin Corr. 1B or Skin Irrit. 2 and Eye Irrit. 2","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-77075f83365a9dd160d3df4f","quote":"607-002-00-6 | azijnzuur … % | 200-580-7 | 64-19-7 | Flam. Liq. 3 Skin Corr. 1A | H226 H314 | GHS02 GHS05 Dgr | H226 H314 | | Skin Corr. 1A; H314: C ≥90 % Skin Corr. 1B; H314: 25 %≤ C <90 % Skin Irrit. 2; H315: 10 % ≤C <25 % Eye Irrit. 2; H319: 10 % ≤ C < 25 % | B"},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-d96e06a8aeaa6bdf07a449d1","quote":"1. Fabrikanten, importeurs en downstreamgebruikers delen stoffen en mengsels in overeenkomstig titel II alvorens zij ze in de handel brengen."},{"id":"e3","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-d96e06a8aeaa6bdf07a449d1","quote":"3. Indien voor een stof een geharmoniseerde indeling en etikettering overeenkomstig titel V geldt op grond van een vermelding in deel 3 van bijlage VI wordt de stof overeenkomstig die vermelding ingedeeld en wordt de indeling van de stof overeenkomstig titel II voor de onder die vermelding vallende gevarenklassen, onderverdelingen, of vormen of fysische toestanden niet bepaald."},{"id":"e4","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-d96e06a8aeaa6bdf07a449d1","quote":"De geharmoniseerde indeling van die stof is van toepassing op alle vormen of fysische toestanden ervan, tenzij een vermelding in deel 3 van bijlage VI bepaalt dat een geharmoniseerde indeling van toepassing is op een specifieke vorm of fysische toestand van die stof."},{"id":"e5","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-d96e06a8aeaa6bdf07a449d1","quote":"Wanneer de stof echter ook binnen een of meer gevarenklassen of onderverdelingen daarvan valt of zich in een vorm of fysische toestand bevindt die niet onder een vermelding in bijlage VI, deel 3, valt, wordt voor die gevarenklassen, onderverdelingen en vormen of fysische toestanden de indeling van die stof bepaald overeenkomstig titel II."},{"id":"e6","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-448cc3f543ca53a8d02bfbe8","quote":"Noot B\nSommige stoffen (zoals zuren en basen) worden als waterige oplossingen met uiteenlopende concentraties op de markt gebracht en deze oplossingen moeten derhalve, al naar het aan iedere concentratie verbonden gevaar, anders worden ingedeeld en geëtiketteerd.\nWanneer in deel 3 noot B wordt vermeld, wordt een algemene benaming gebruikt zoals: „salpeterzuur … %”.\nIn dat geval moet de leverancier op het etiket de concentratie in procenten vermelden. Tenzij dit anders wordt vermeld, wordt aangenomen dat de concentratie is berekend op basis van het gewichtspercentage."},{"id":"e7","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-d96e06a8aeaa6bdf07a449d1","quote":"6. Bij het vervullen van hun verantwoordelijkheden als bedoeld in de leden 1 en 4, kunnen downstreamgebruikers de indeling van een stof of mengsel gebruiken zoals die overeenkomstig titel II door een actor in de toeleveringsketen is bepaald, mits zij de samenstelling van de stof of het mengsel niet wijzigen."},{"id":"e8","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-448cc3f543ca53a8d02bfbe8","quote":"De specifieke concentratiegrenzen en geharmoniseerde ATE's moeten door de fabrikant, importeur of downstreamgebruiker worden gebruikt voor de indeling van een mengsel dat die stof bevat."},{"id":"e9","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-448cc3f543ca53a8d02bfbe8","quote":"Tenzij anders vermeld, worden de concentratiegrenzen uitgedrukt als gewichtspercentage van de stof, berekend ten opzichte van het totaalgewicht van het mengsel."},{"id":"e10","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-448cc3f543ca53a8d02bfbe8","quote":"Indien in deze bijlage geen specifieke concentratiegrenzen voor een bepaalde categorie zijn aangegeven, gelden de algemene concentratiegrenzen van bijlage I voor de indeling van stoffen die bepaalde verontreinigingen, additieven of afzonderlijke bestanddelen bevatten, of voor mengsels."},{"id":"e11","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-f6d19ee175f54fe6a7e9e417","quote":"02008R1272 — NL — 01.07.2026 — 031.001"},{"id":"e12","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-405a94abb1020db31e984abe","quote":"►M15 | VERORDENING (EU) 2017/776 VAN DE COMMISSIE van 4 mei 2017 | L 116 | 1 | 5.5.2017"},{"id":"e13","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-405a94abb1020db31e984abe","quote":"►M16 | VERORDENING (EU) 2018/669 VAN DE COMMISSIE van 16 april 2018 | L 115 | 1 | 4.5.2018"},{"id":"e14","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-a18ed797936fc5af00a04180","quote":"►M37 | VERORDENING (EU) 2024/2865 VAN HET EUROPEES PARLEMENT EN DE RAAD van 23 oktober 2024 | L 2865 | 1 | 20.11.2024"},{"id":"e15","sourceId":"eu-clp-application-dates-regulation-2025-2439","passageId":"p-aa2edba3454e27b076a45e53","quote":"“2. Artikel 1, punt 3, punt b), artikel 1, punten 4 tot en met 7, artikel 1, punt 12, punt a), artikel 1, punt 13, artikel 1, punt 15, punt a) en b), artikel 1, punten 17, 18, 22 en 23, bijlage I, punten 4, 8, 10 en 11, en bijlage II, punt 1, zijn van toepassing met ingang van 1 juli 2026.”"}],"actor":{"text":"Manufacturers, importers and downstream users that place the substance on the market (Article 4(1)).","evidenceIds":["e2"]},"action":{"text":"Must classify the substance in accordance with Annex VI entry 607-002-00-6: Flam. Liq. 3 (H226) and Skin Corr. 1A (H314), read together with the specific concentration limits in the quantities. For the hazard classes covered by the entry, no separate classification under Title II is made (Article 4(3)).","evidenceIds":["e1","e3"]},"conditions":[{"text":"The substance is acetic acid … % (EC 200-580-7, CAS 64-19-7), a general name that covers solutions of different strengths. The harmonised classification applies to all forms and physical states of the substance; this entry names no specific form or state.","evidenceIds":["e1","e4"]},{"text":"Hazard classes, differentiations, forms or physical states that the entry does not cover are not settled by it: for those the substance is classified under Title II.","evidenceIds":["e5"]},{"text":"Note B applies to the entry: aqueous solutions of different concentrations must be classified and labelled differently, according to the hazard of each concentration. The supplier must state the concentration as a percentage on the label; unless stated otherwise it is taken to be a percentage by weight.","evidenceIds":["e1","e6"]}],"exceptions":[{"text":"To meet its classification duty, a downstream user may take over the classification that an actor in the supply chain determined under Title II, provided that it does not change the composition of the substance or mixture (Article 4(6)).","evidenceIds":["e7"]}],"timing":[{"text":"Before the substance is placed on the market (Article 4(1)).","evidenceIds":["e2"]}],"quantities":[{"text":"Specific concentration limits (C = concentration) in the entry: Skin Corr. 1A (H314) at C ≥ 90 %; Skin Corr. 1B (H314) at 25 % ≤ C < 90 %; Skin Irrit. 2 (H315) at 10 % ≤ C < 25 %; Eye Irrit. 2 (H319) at 10 % ≤ C < 25 %. The manufacturer, importer or downstream user must use them to classify a mixture that contains the substance (Annex VI, 1.1.2.3). They are percentages by weight of the total weight of the mixture.","evidenceIds":["e1","e8","e9"]},{"text":"For categories without a specific limit in the entry, the general concentration limits of Annex I apply to mixtures (Annex VI, 1.1.2.3).","evidenceIds":["e1","e10"]}],"limitations":["The entry gives no concentration range for Flam. Liq. 3. UNKNOWN from this record: whether and from which strength a solution is still a flammable liquid.","Read in the archived Dutch consolidated text of 1 July 2026 (source eu-clp-regulation-1272-2008). That copy states that it is for information only and not legally binding. The authentic Official Journal texts of the Regulation and of the acts that inserted or amended this entry are not archived and were not read. UNKNOWN: whether an act not yet included in that copy changes this entry.","Article 4(2), on substances that are not placed on the market but must be registered or notified, and the labelling rules are not worked out here. The limits of Annex I were not read for this record.","The archive labels Annex VI passages \"Art. 62\" by inheritance; the actual place is Annex VI. Not a workplace exposure limit, a permission or ban to use a substance, or an executable rule. The record does not classify any product: the exact substance, its form and the product's safety data sheet decide. Empty arrays do not establish absence of conditions or exceptions.","LR5 improvement 2026-12-23 (Opus, session claude-20261223-b28-im3): the concentration limits, Note B, the duty of Article 4(3) and its actors were added. Not yet independently reviewed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-07-01","evidenceIds":["e11","e12","e13","e14","e15"],"note":"Date of the archived consolidated text of Regulation (EC) No 1272/2008, which holds this wording as it stood on 1 July 2026. The wording rests on Regulation (EU) 2017/776 (M15, published 5 May 2017); Regulation (EU) 2018/669 (M16, published 4 May 2018). The start clause of these acts is not archived, so the rule may have applied before 1 July 2026 in the same or an earlier wording. Art. 4(3) in this wording comes from Regulation (EU) 2024/2865 (M37), point 3(a) of its Art. 1; the list in its Art. 2(2), as amended, names only point 3(b) for 1 July 2026 and does not defer point 3(a)."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-6f5f8594-9a7a-4e16-a4cf-000000000009

- inputSha256: `97113a7ef48ce45f6f06a92ddba6e04151ce01122b642620daa9b91ee2621386`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-20035bb141b637cd61990ac6 (context), eu-clp-regulation-1272-2008/p-77075f83365a9dd160d3df4f (cited), eu-clp-regulation-1272-2008/p-e1c25c74e4780efc778b0b1f (context), eu-clp-regulation-1272-2008/p-61cd2a31e9b52b3136954791 (context), eu-clp-regulation-1272-2008/p-d96e06a8aeaa6bdf07a449d1 (cited), eu-clp-regulation-1272-2008/p-6cae4502e68066d33c1d5a58 (context), eu-clp-regulation-1272-2008/p-20a09a9fee64c7c5c3456f6c (context), eu-clp-regulation-1272-2008/p-d520f30170dc33374bf3e302 (cited), eu-clp-regulation-1272-2008/p-1350f41e21f60fd637b41dbd (context), eu-clp-regulation-1272-2008/p-8f547678badd7ce05d5b20e1 (context), eu-clp-regulation-1272-2008/p-448cc3f543ca53a8d02bfbe8 (cited), eu-clp-regulation-1272-2008/p-930f6f0e953276d4233783d4 (context), eu-clp-regulation-1272-2008/p-f6d19ee175f54fe6a7e9e417 (cited), eu-clp-regulation-1272-2008/p-405a94abb1020db31e984abe (cited), eu-clp-regulation-1272-2008/p-a18ed797936fc5af00a04180 (cited), eu-clp-regulation-1272-2008/p-769d9662a5b2c3624a051268 (context), eu-clp-application-dates-regulation-2025-2439/p-2e771df0230b297d19153f7a (context), eu-clp-application-dates-regulation-2025-2439/p-aa2edba3454e27b076a45e53 (cited), eu-clp-application-dates-regulation-2025-2439/p-ac9bd87bfff7f6e06f31ec77 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6f5f8594-9a7a-4e16-a4cf-000000000009","kind":"obligation","title":"CLP Article 4(3) and Annex VI entry 607-006-00-8: oxalic acid must be classified at least as Acute Tox. 4 (H312, H302)","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-77075f83365a9dd160d3df4f","quote":"607-006-00-8 | oxaalzuur | 205-634-3 | 144-62-7 | Acute Tox. 4 * Acute Tox. 4 * | H312 H302 | GHS07 Wng | H312 H302 | | *"},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-d96e06a8aeaa6bdf07a449d1","quote":"1. Fabrikanten, importeurs en downstreamgebruikers delen stoffen en mengsels in overeenkomstig titel II alvorens zij ze in de handel brengen."},{"id":"e3","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-d96e06a8aeaa6bdf07a449d1","quote":"3. Indien voor een stof een geharmoniseerde indeling en etikettering overeenkomstig titel V geldt op grond van een vermelding in deel 3 van bijlage VI wordt de stof overeenkomstig die vermelding ingedeeld en wordt de indeling van de stof overeenkomstig titel II voor de onder die vermelding vallende gevarenklassen, onderverdelingen, of vormen of fysische toestanden niet bepaald."},{"id":"e4","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-d96e06a8aeaa6bdf07a449d1","quote":"De geharmoniseerde indeling van die stof is van toepassing op alle vormen of fysische toestanden ervan, tenzij een vermelding in deel 3 van bijlage VI bepaalt dat een geharmoniseerde indeling van toepassing is op een specifieke vorm of fysische toestand van die stof."},{"id":"e5","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-d96e06a8aeaa6bdf07a449d1","quote":"Wanneer de stof echter ook binnen een of meer gevarenklassen of onderverdelingen daarvan valt of zich in een vorm of fysische toestand bevindt die niet onder een vermelding in bijlage VI, deel 3, valt, wordt voor die gevarenklassen, onderverdelingen en vormen of fysische toestanden de indeling van die stof bepaald overeenkomstig titel II."},{"id":"e6","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-77075f83365a9dd160d3df4f","quote":"607-007-00-3 | zouten van oxaalzuur (tenzij elders in deze bijlage vermeld) | — | — | Acute Tox. 4 * Acute Tox. 4 * | H312 H302 | GHS07 Wng | H312 H302 | | * | A"},{"id":"e7","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-d520f30170dc33374bf3e302","quote":"In dat geval wordt de indeling in deze bijlage als minimumindeling beschouwd. Die indeling geldt als geen van de onderstaande voorwaarden van toepassing is:\n— de fabrikant of importeur heeft toegang tot gegevens of andere informatie als omschreven in bijlage I, deel 1, die leidt tot indeling in een ernstigere categorie dan de minimumindeling. In dat geval geldt de indeling in de ernstigste categorie;\n— de minimumindeling kan worden verfijnd met behulp van de omzettingstabel in bijlage VII als de fabrikant of importeur de fysische toestand van de stof die in de test betreffende acute toxiciteit bij inademing is gebruikt, kent. De indeling die resulteert uit bijlage VII komt dan in de plaats van de in deze bijlage vermelde minimumindeling, als die anders is.\nWanneer een minimumindeling voor een categorie geldt, is dat in de kolom „Indeling” in tabel 3 met * aangegeven."},{"id":"e8","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-d96e06a8aeaa6bdf07a449d1","quote":"6. Bij het vervullen van hun verantwoordelijkheden als bedoeld in de leden 1 en 4, kunnen downstreamgebruikers de indeling van een stof of mengsel gebruiken zoals die overeenkomstig titel II door een actor in de toeleveringsketen is bepaald, mits zij de samenstelling van de stof of het mengsel niet wijzigen."},{"id":"e9","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-448cc3f543ca53a8d02bfbe8","quote":"Indien in deze bijlage geen specifieke concentratiegrenzen voor een bepaalde categorie zijn aangegeven, gelden de algemene concentratiegrenzen van bijlage I voor de indeling van stoffen die bepaalde verontreinigingen, additieven of afzonderlijke bestanddelen bevatten, of voor mengsels."},{"id":"e10","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-d520f30170dc33374bf3e302","quote":"Het teken * is ook te vinden in de kolom „Specifieke concentratiegrenzen, M-factoren en ATE's”, waar het aangeeft dat de vermelding in kwestie specifieke concentratiegrenzen had overeenkomstig Richtlijn 67/548/EEG voor acute toxiciteit. Deze concentratiegrenzen kunnen niet worden omgezet in concentratiegrenzen overeenkomstig deze verordening, met name wanneer een minimumindeling is vermeld. Wanneer er een asterisk * staat, kan het nodig zijn voor deze vermelding bijzondere aandacht te besteden aan de indeling voor acute toxiciteit."},{"id":"e11","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-f6d19ee175f54fe6a7e9e417","quote":"02008R1272 — NL — 01.07.2026 — 031.001"},{"id":"e12","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-405a94abb1020db31e984abe","quote":"►M15 | VERORDENING (EU) 2017/776 VAN DE COMMISSIE van 4 mei 2017 | L 116 | 1 | 5.5.2017"},{"id":"e13","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-405a94abb1020db31e984abe","quote":"►M16 | VERORDENING (EU) 2018/669 VAN DE COMMISSIE van 16 april 2018 | L 115 | 1 | 4.5.2018"},{"id":"e14","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-a18ed797936fc5af00a04180","quote":"►M37 | VERORDENING (EU) 2024/2865 VAN HET EUROPEES PARLEMENT EN DE RAAD van 23 oktober 2024 | L 2865 | 1 | 20.11.2024"},{"id":"e15","sourceId":"eu-clp-application-dates-regulation-2025-2439","passageId":"p-aa2edba3454e27b076a45e53","quote":"“2. Artikel 1, punt 3, punt b), artikel 1, punten 4 tot en met 7, artikel 1, punt 12, punt a), artikel 1, punt 13, artikel 1, punt 15, punt a) en b), artikel 1, punten 17, 18, 22 en 23, bijlage I, punten 4, 8, 10 en 11, en bijlage II, punt 1, zijn van toepassing met ingang van 1 juli 2026.”"}],"actor":{"text":"Manufacturers, importers and downstream users that place the substance on the market (Article 4(1)).","evidenceIds":["e2"]},"action":{"text":"Must classify the substance in accordance with Annex VI entry 607-006-00-8: Acute Tox. 4 * (H312) and Acute Tox. 4 * (H302). For the hazard classes covered by the entry, no separate classification under Title II is made (Article 4(3)).","evidenceIds":["e1","e3"]},"conditions":[{"text":"The substance is oxalic acid (EC 205-634-3, CAS 144-62-7). The harmonised classification applies to all forms and physical states of the substance; this entry names no specific form or state.","evidenceIds":["e1","e4"]},{"text":"Hazard classes, differentiations, forms or physical states that the entry does not cover are not settled by it: for those the substance is classified under Title II.","evidenceIds":["e5"]}],"exceptions":[{"text":"This entry covers the acid. The salts of oxalic acid, unless specified elsewhere in Annex VI, are in the separate group entry 607-007-00-3.","evidenceIds":["e1","e6"]},{"text":"Both Acute Tox. 4 categories, the whole classification in this entry, are marked * and therefore a minimum classification. It gives way in two cases. (a) The manufacturer or importer has access to data or other information, as described in Annex I part 1, that lead to a more severe category: the most severe category then applies. (b) The manufacturer or importer knows the physical state of the substance used in the test for acute inhalation toxicity, and the conversion table in Annex VII gives a different classification: that classification then replaces the minimum (Annex VI, 1.2.1).","evidenceIds":["e1","e7"]},{"text":"To meet its classification duty, a downstream user may take over the classification that an actor in the supply chain determined under Title II, provided that it does not change the composition of the substance or mixture (Article 4(6)).","evidenceIds":["e8"]}],"timing":[{"text":"Before the substance is placed on the market (Article 4(1)).","evidenceIds":["e2"]}],"quantities":[{"text":"The entry gives no specific concentration limits: the general concentration limits of Annex I apply to mixtures (Annex VI, 1.1.2.3).","evidenceIds":["e1","e9"]},{"text":"The entry also has a * in the column for concentration limits: it once had acute toxicity limits under Directive 67/548/EEG that could not be converted, so the classification for acute toxicity may need particular attention (Annex VI, 1.2.1).","evidenceIds":["e1","e10"]}],"limitations":["Read in the archived Dutch consolidated text of 1 July 2026 (source eu-clp-regulation-1272-2008). That copy states that it is for information only and not legally binding. The authentic Official Journal texts of the Regulation and of the acts that inserted or amended this entry are not archived and were not read. UNKNOWN: whether an act not yet included in that copy changes this entry.","Article 4(2), on substances that are not placed on the market but must be registered or notified, and the labelling rules are not worked out here. The entry gives no acute toxicity estimate (ATE); the limits of Annex I were not read for this record.","The archive labels Annex VI passages \"Art. 62\" by inheritance; the actual place is Annex VI. Not a workplace exposure limit, a permission or ban to use a substance, or an executable rule. The record does not classify any product: the exact substance, its form and the product's safety data sheet decide. Empty arrays do not establish absence of conditions or exceptions.","LR5 improvement 2026-12-23 (Opus, session claude-20261223-b28-im3): the duty of Article 4(3), its actors, the meaning of both * marks and the separate entry for the salts were added. Not yet independently reviewed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-07-01","evidenceIds":["e11","e12","e13","e14","e15"],"note":"Date of the archived consolidated text of Regulation (EC) No 1272/2008, which holds this wording as it stood on 1 July 2026. The wording rests on Regulation (EU) 2017/776 (M15, published 5 May 2017); Regulation (EU) 2018/669 (M16, published 4 May 2018). The start clause of these acts is not archived, so the rule may have applied before 1 July 2026 in the same or an earlier wording. Art. 4(3) in this wording comes from Regulation (EU) 2024/2865 (M37), point 3(a) of its Art. 1; the list in its Art. 2(2), as amended, names only point 3(b) for 1 July 2026 and does not defer point 3(a)."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-6f5f8594-9a7a-4e16-a4cf-000000000010

- inputSha256: `61348a7de2268b3b981e5d961a1876318a3cfeddaefc003744e7904ce5362b67`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-a754d0696ddf18e32dc23463 (context), eu-clp-regulation-1272-2008/p-8f66e88a38b87ccfaa33a82d (cited), eu-clp-regulation-1272-2008/p-918344d1e1052b16c654f146 (context), eu-clp-regulation-1272-2008/p-f6d19ee175f54fe6a7e9e417 (cited), eu-clp-regulation-1272-2008/p-405a94abb1020db31e984abe (cited), eu-clp-regulation-1272-2008/p-a18ed797936fc5af00a04180 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6f5f8594-9a7a-4e16-a4cf-000000000010","kind":"definition","title":"CLP Annex VI: 2-Hydroxyethyl methacrylate (607-124-00-X)","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-8f66e88a38b87ccfaa33a82d","quote":"607-124-00-X | 2-hydroxyethylmethacrylaat | 212-782-2 | 868-77-9 | Eye Irrit. 2 Skin Irrit. 2 Skin Sens. 1 | H319 H315 H317 | GHS07 Wng | H319 H315 H317 | | | D"},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-f6d19ee175f54fe6a7e9e417","quote":"02008R1272 — NL — 01.07.2026 — 031.001"},{"id":"e3","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-405a94abb1020db31e984abe","quote":"►M16 | VERORDENING (EU) 2018/669 VAN DE COMMISSIE van 16 april 2018 | L 115 | 1 | 4.5.2018"}],"actor":{"text":"Substance classifier","evidenceIds":["e1"]},"action":{"text":"Identify the exact Annex VI entry 607-124-00-X for 2-Hydroxyethyl methacrylate and consider its archived classification column: Eye Irrit. 2 Skin Irrit. 2 Skin Sens. 1. Match the entry description, identifiers and applicable notes before relying on the classification.","evidenceIds":["e1"]},"conditions":[{"text":"Only for the substance or group as defined by this particular entry; check any identity qualifiers, exclusions and notes in the quoted row.","evidenceIds":["e1"]}],"limitations":["Draft reading of archived CLP consolidated Dutch text of 1 July 2026; package rq-928b7e43351301354e4d1b815e109d95. Verify authentic publication, amendments, referenced annexes, table geometry and applicable notes.","Annex VI entries are not Article 62 despite inherited index labels. No automatic mixture classification, workplace exposure limit, permission to use a substance, or executable rule. Verify precise substance identity, product-specific safety data sheets, separate restrictions and role. Empty arrays do not establish absence of conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-07-01","evidenceIds":["e2","e3"],"note":"Date of the archived consolidated text of Regulation (EC) No 1272/2008, which holds this wording as it stood on 1 July 2026. The wording rests on Regulation (EU) 2018/669 (M16, published 4 May 2018). The start clause of this act is not archived, so the rule may have applied before 1 July 2026 in the same or an earlier wording."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-6f5f8594-9a7a-4e16-a4cf-000000000011

- inputSha256: `1361eb3800c910c763a96fafa8e6698dcb11baba9ab6cec9314a6f9150858863`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-a754d0696ddf18e32dc23463 (context), eu-clp-regulation-1272-2008/p-8f66e88a38b87ccfaa33a82d (cited), eu-clp-regulation-1272-2008/p-918344d1e1052b16c654f146 (context), eu-clp-regulation-1272-2008/p-f6d19ee175f54fe6a7e9e417 (cited), eu-clp-regulation-1272-2008/p-405a94abb1020db31e984abe (cited), eu-clp-regulation-1272-2008/p-a18ed797936fc5af00a04180 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6f5f8594-9a7a-4e16-a4cf-000000000011","kind":"definition","title":"CLP Annex VI: Glycidyl methacrylate (607-123-00-4)","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-8f66e88a38b87ccfaa33a82d","quote":"607-123-00-4 | 2,3-epoxypropylmethacrylaat; glycidylmethacrylaat | 203-441-9 | 106-91-2 | Carc. 1B Muta. 2 Repr. 1B Acute Tox. 3 Acute Tox. 4 STOT SE 3 STOT RE 1 Eye Dam. 1 Skin Corr. 1C Skin Sens. 1 | H350 H341 H360F H311 H302 H335 H372 (luchtwegen) (inademing) H318 H314 H317 | GHS08 GHS06 GHS05 Dgr | H350 H341 H360F H311 H302 H335 H372 (luchtwegen) (inademing) H314 H317 | | | D"},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-f6d19ee175f54fe6a7e9e417","quote":"02008R1272 — NL — 01.07.2026 — 031.001"},{"id":"e3","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-405a94abb1020db31e984abe","quote":"►M15 | VERORDENING (EU) 2017/776 VAN DE COMMISSIE van 4 mei 2017 | L 116 | 1 | 5.5.2017"}],"actor":{"text":"Substance classifier","evidenceIds":["e1"]},"action":{"text":"Identify the exact Annex VI entry 607-123-00-4 for Glycidyl methacrylate and consider its archived classification column: Carc. 1B Muta. 2 Repr. 1B Acute Tox. 3 Acute Tox. 4 STOT SE 3 STOT RE 1 Eye Dam. 1 Skin Corr. 1C Skin Sens. 1. Match the entry description, identifiers and applicable notes before relying on the classification.","evidenceIds":["e1"]},"conditions":[{"text":"Only for the substance or group as defined by this particular entry; check any identity qualifiers, exclusions and notes in the quoted row.","evidenceIds":["e1"]}],"limitations":["Draft reading of archived CLP consolidated Dutch text of 1 July 2026; package rq-928b7e43351301354e4d1b815e109d95. Verify authentic publication, amendments, referenced annexes, table geometry and applicable notes.","Annex VI entries are not Article 62 despite inherited index labels. No automatic mixture classification, workplace exposure limit, permission to use a substance, or executable rule. Verify precise substance identity, product-specific safety data sheets, separate restrictions and role. Empty arrays do not establish absence of conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-07-01","evidenceIds":["e2","e3"],"note":"Date of the archived consolidated text of Regulation (EC) No 1272/2008, which holds this wording as it stood on 1 July 2026. The wording rests on Regulation (EU) 2017/776 (M15, published 5 May 2017). The start clause of this act is not archived, so the rule may have applied before 1 July 2026 in the same or an earlier wording."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-6f5f8594-9a7a-4e16-a4cf-000000000013

- inputSha256: `429d02e4590754910c8106ea0815eff8491d5cafbd9ffdb9c43638907a45a444`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-21b9a78dc057f6eed997aa4b (context), eu-clp-regulation-1272-2008/p-d43856e082c146aca1a7faaa (cited), eu-clp-regulation-1272-2008/p-1779b34ccd27e8a13997e190 (context), eu-clp-regulation-1272-2008/p-61cd2a31e9b52b3136954791 (context), eu-clp-regulation-1272-2008/p-d96e06a8aeaa6bdf07a449d1 (cited), eu-clp-regulation-1272-2008/p-6cae4502e68066d33c1d5a58 (context), eu-clp-regulation-1272-2008/p-bc725bdef10cab3ee3818411 (context), eu-clp-regulation-1272-2008/p-6a5e88047de7e6da52a8fab3 (cited), eu-clp-regulation-1272-2008/p-20a09a9fee64c7c5c3456f6c (context), eu-clp-regulation-1272-2008/p-8f547678badd7ce05d5b20e1 (context), eu-clp-regulation-1272-2008/p-448cc3f543ca53a8d02bfbe8 (cited), eu-clp-regulation-1272-2008/p-930f6f0e953276d4233783d4 (context), eu-clp-regulation-1272-2008/p-9293e0dff69ca68bbf12b1a6 (context), eu-clp-regulation-1272-2008/p-f7cb615b726d8647631b3f87 (cited), eu-clp-regulation-1272-2008/p-11b9f418bcb893a143755623 (context), eu-clp-regulation-1272-2008/p-3651f37e88f91b338b486290 (context), eu-clp-regulation-1272-2008/p-0c71ec5b2a656915ff0be4b1 (cited), eu-clp-regulation-1272-2008/p-56d764e4a4129ae2343c1c98 (context), eu-clp-regulation-1272-2008/p-d520f30170dc33374bf3e302 (cited), eu-clp-regulation-1272-2008/p-1350f41e21f60fd637b41dbd (context), eu-clp-regulation-1272-2008/p-f6d19ee175f54fe6a7e9e417 (cited), eu-clp-regulation-1272-2008/p-405a94abb1020db31e984abe (cited), eu-clp-regulation-1272-2008/p-a18ed797936fc5af00a04180 (cited), eu-clp-regulation-1272-2008/p-769d9662a5b2c3624a051268 (context), eu-clp-application-dates-regulation-2025-2439/p-2e771df0230b297d19153f7a (context), eu-clp-application-dates-regulation-2025-2439/p-aa2edba3454e27b076a45e53 (cited), eu-clp-application-dates-regulation-2025-2439/p-ac9bd87bfff7f6e06f31ec77 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6f5f8594-9a7a-4e16-a4cf-000000000013","kind":"obligation","title":"CLP Article 4(3) and Annex VI entry 607-230-00-6: 2-ethylhexanoic acid and its salts, except those specified elsewhere in Annex VI, must be classified at least as Repr. 1B (H360D)","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-d43856e082c146aca1a7faaa","quote":"607-230-00-6 | 2-ethylhexaanzuur en zouten daarvan, tenzij elders in deze bijlage vermeld | — | — | Repr. 1B | H360D | GHS08 Dgr | H360D | | | A, X, 12"},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-d96e06a8aeaa6bdf07a449d1","quote":"1. Fabrikanten, importeurs en downstreamgebruikers delen stoffen en mengsels in overeenkomstig titel II alvorens zij ze in de handel brengen."},{"id":"e3","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-d96e06a8aeaa6bdf07a449d1","quote":"3. Indien voor een stof een geharmoniseerde indeling en etikettering overeenkomstig titel V geldt op grond van een vermelding in deel 3 van bijlage VI wordt de stof overeenkomstig die vermelding ingedeeld en wordt de indeling van de stof overeenkomstig titel II voor de onder die vermelding vallende gevarenklassen, onderverdelingen, of vormen of fysische toestanden niet bepaald."},{"id":"e4","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-d96e06a8aeaa6bdf07a449d1","quote":"De geharmoniseerde indeling van die stof is van toepassing op alle vormen of fysische toestanden ervan, tenzij een vermelding in deel 3 van bijlage VI bepaalt dat een geharmoniseerde indeling van toepassing is op een specifieke vorm of fysische toestand van die stof."},{"id":"e5","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-d96e06a8aeaa6bdf07a449d1","quote":"Wanneer de stof echter ook binnen een of meer gevarenklassen of onderverdelingen daarvan valt of zich in een vorm of fysische toestand bevindt die niet onder een vermelding in bijlage VI, deel 3, valt, wordt voor die gevarenklassen, onderverdelingen en vormen of fysische toestanden de indeling van die stof bepaald overeenkomstig titel II."},{"id":"e6","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-6a5e88047de7e6da52a8fab3","quote":"Noot X\nDe indeling voor de gevarenklasse(n) in deze vermelding is uitsluitend gebaseerd op de gevaarlijke eigenschappen van het deel van de stof dat alle stoffen in de vermelding gemeen hebben. De gevaarlijke eigenschappen van stoffen in de vermelding hangen ook af van de eigenschappen van het deel van de stof dat niet in alle stoffen in de groep voorkomt. Dit laatste moet worden geëvalueerd om te beoordelen of voor de gevarenklasse(n) in de vermelding (een) strengere indeling(en) (d.w.z. een hogere categorie) of een bredere indeling (aanvullende onderverdeling, doelorganen en/of gevarenaanduidingen) gerechtvaardigd is."},{"id":"e7","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-448cc3f543ca53a8d02bfbe8","quote":"Noot A\nOnverminderd artikel 17, lid 2, moet op het etiket als naam van de stof een van de benamingen uit deel 3 worden gebruikt.\nIn deel 3 wordt soms een algemene benaming gebruikt, zoals „verbindingen” of „zouten”. In dat geval moet de leverancier op het etiket de juiste naam vermelden, met inachtneming van sectie 1.1.1.4."},{"id":"e8","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-f7cb615b726d8647631b3f87","quote":"In sommige gevallen zijn er indelings- en etiketteringsvoorschriften voor specifieke stoffen die onder de groepsvermelding zouden vallen. In dat geval wordt de stof apart in deel 3 vermeld en wordt aan de groepsvermelding de zin „tenzij elders in deze bijlage vermeld” toegevoegd."},{"id":"e9","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-0c71ec5b2a656915ff0be4b1","quote":"028-054-00-0 | nikkel(II)trifluoracetaat; [1]"},{"id":"e10","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-0c71ec5b2a656915ff0be4b1","quote":"[6] nikkelbis(2-ethylhexanoaat); [7] 2-ethylhexaanzuur, nikkelzout; [8]"},{"id":"e11","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-d96e06a8aeaa6bdf07a449d1","quote":"6. Bij het vervullen van hun verantwoordelijkheden als bedoeld in de leden 1 en 4, kunnen downstreamgebruikers de indeling van een stof of mengsel gebruiken zoals die overeenkomstig titel II door een actor in de toeleveringsketen is bepaald, mits zij de samenstelling van de stof of het mengsel niet wijzigen."},{"id":"e12","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-448cc3f543ca53a8d02bfbe8","quote":"Indien in deze bijlage geen specifieke concentratiegrenzen voor een bepaalde categorie zijn aangegeven, gelden de algemene concentratiegrenzen van bijlage I voor de indeling van stoffen die bepaalde verontreinigingen, additieven of afzonderlijke bestanddelen bevatten, of voor mengsels."},{"id":"e13","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-d520f30170dc33374bf3e302","quote":"Noot 12:\nMengsels moeten als giftig voor de voortplanting worden ingedeeld als de som van de concentraties van de afzonderlijke stoffen die onder deze vermelding vallen in het in de handel gebrachte mengsel gelijk is aan of hoger is dan de toepasselijke algemene concentratiegrens voor de toegewezen categorie of een in deze vermelding genoemde specifieke concentratiegrens."},{"id":"e14","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-f6d19ee175f54fe6a7e9e417","quote":"02008R1272 — NL — 01.07.2026 — 031.001"},{"id":"e15","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-405a94abb1020db31e984abe","quote":"►M15 | VERORDENING (EU) 2017/776 VAN DE COMMISSIE van 4 mei 2017 | L 116 | 1 | 5.5.2017"},{"id":"e16","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-405a94abb1020db31e984abe","quote":"►M16 | VERORDENING (EU) 2018/669 VAN DE COMMISSIE van 16 april 2018 | L 115 | 1 | 4.5.2018"},{"id":"e17","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-405a94abb1020db31e984abe","quote":"►M33 | GEDELEGEERDE VERORDENING (EU) 2023/1434 VAN DE COMMISSIE van 25 april 2023 | L 176 | 3 | 11.7.2023"},{"id":"e18","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-a18ed797936fc5af00a04180","quote":"►M34 | GEDELEGEERDE VERORDENING (EU) 2023/1435 VAN DE COMMISSIE van 2 mei 2023 | L 176 | 6 | 11.7.2023"},{"id":"e19","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-a18ed797936fc5af00a04180","quote":"►M37 | VERORDENING (EU) 2024/2865 VAN HET EUROPEES PARLEMENT EN DE RAAD van 23 oktober 2024 | L 2865 | 1 | 20.11.2024"},{"id":"e20","sourceId":"eu-clp-application-dates-regulation-2025-2439","passageId":"p-aa2edba3454e27b076a45e53","quote":"“2. Artikel 1, punt 3, punt b), artikel 1, punten 4 tot en met 7, artikel 1, punt 12, punt a), artikel 1, punt 13, artikel 1, punt 15, punt a) en b), artikel 1, punten 17, 18, 22 en 23, bijlage I, punten 4, 8, 10 en 11, en bijlage II, punt 1, zijn van toepassing met ingang van 1 juli 2026.”"}],"actor":{"text":"Manufacturers, importers and downstream users that place the substance on the market (Article 4(1)).","evidenceIds":["e2"]},"action":{"text":"Must classify the substance in accordance with Annex VI entry 607-230-00-6: Repr. 1B (H360D). Under Note X the part of the substance that is not common to the group must also be evaluated, which can lead to a more severe or broader classification. For the hazard classes covered by the entry, no separate classification under Title II is made (Article 4(3)).","evidenceIds":["e1","e3","e6"]},"conditions":[{"text":"The substance is 2-ethylhexanoic acid or one of its salts. The entry gives no EC or CAS number. The harmonised classification applies to all forms and physical states of the substance; this entry names no specific form or state.","evidenceIds":["e1","e4"]},{"text":"Hazard classes, differentiations, forms or physical states that the entry does not cover are not settled by it: for those the substance is classified under Title II.","evidenceIds":["e5"]},{"text":"Note X applies: the classification rests only on the hazardous properties of the part that all substances in the entry share. The part that differs must be evaluated to assess whether a higher category, or additional differentiations, target organs or hazard statements, are justified.","evidenceIds":["e1","e6"]},{"text":"Note A applies: the label must use one of the names in part 3 as the name of the substance; where part 3 uses a general name such as \"salts\", the supplier must state the correct name on the label.","evidenceIds":["e1","e7"]}],"exceptions":[{"text":"The entry does not cover a substance specified elsewhere in Annex VI; that substance has its own entry. Example: entry 028-054-00-0 lists nickel bis(2-ethylhexanoate) [7] and the nickel salt of 2-ethylhexanoic acid [8].","evidenceIds":["e1","e8","e9","e10"]},{"text":"To meet its classification duty, a downstream user may take over the classification that an actor in the supply chain determined under Title II, provided that it does not change the composition of the substance or mixture (Article 4(6)).","evidenceIds":["e11"]}],"timing":[{"text":"Before the substance is placed on the market (Article 4(1)).","evidenceIds":["e2"]}],"quantities":[{"text":"The entry gives no specific concentration limits: the general concentration limits of Annex I apply to mixtures (Annex VI, 1.1.2.3).","evidenceIds":["e1","e12"]},{"text":"Note 12: a mixture must be classified as toxic for reproduction if the sum of the concentrations of the individual substances covered by this entry is equal to or higher than the applicable general concentration limit for the assigned category, or a specific concentration limit in the entry. This entry gives no specific limit.","evidenceIds":["e1","e13"]}],"limitations":["Read in the archived Dutch consolidated text of 1 July 2026 (source eu-clp-regulation-1272-2008). That copy states that it is for information only and not legally binding. The authentic Official Journal texts of the Regulation and of the acts that inserted or amended this entry are not archived and were not read. UNKNOWN: whether an act not yet included in that copy changes this entry.","Article 4(2), on substances that are not placed on the market but must be registered or notified, and the labelling rules are not worked out here. The limits of Annex I were not read for this record.","The archive labels Annex VI passages \"Art. 62\" by inheritance; the actual place is Annex VI. Not a workplace exposure limit, a permission or ban to use a substance, or an executable rule. The record does not classify any product: the exact substance, its form and the product's safety data sheet decide. Empty arrays do not establish absence of conditions or exceptions.","LR5 improvement 2026-12-23 (Opus, session claude-20261223-b28-im3): the exclusion of separately listed substances, Notes A, X and 12, the duty of Article 4(3) and its actors were added. Not yet independently reviewed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-07-01","evidenceIds":["e14","e15","e16","e17","e18","e19","e20"],"note":"Date of the archived consolidated text of Regulation (EC) No 1272/2008, which holds this wording as it stood on 1 July 2026. The wording rests on Regulation (EU) 2017/776 (M15, published 5 May 2017); Regulation (EU) 2018/669 (M16, published 4 May 2018); Regulation (EU) 2023/1434 (M33, published 11 July 2023); Regulation (EU) 2023/1435 (M34, published 11 July 2023). The start clause of these acts is not archived, so the rule may have applied before 1 July 2026 in the same or an earlier wording. Art. 4(3) in this wording comes from Regulation (EU) 2024/2865 (M37), point 3(a) of its Art. 1; the list in its Art. 2(2), as amended, names only point 3(b) for 1 July 2026 and does not defer point 3(a)."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-6f5f8594-9a7a-4e16-a4cf-000000000018

- inputSha256: `646671873291d680896b579c42b675a7ba1975a019691a7ec5312a5f4e3b875d`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-fb987be49ca8c05e27a9e124 (context), eu-clp-regulation-1272-2008/p-330a43472ee619578e11ded9 (cited), eu-clp-regulation-1272-2008/p-79f7772af4076829865cf708 (context), eu-clp-regulation-1272-2008/p-61cd2a31e9b52b3136954791 (context), eu-clp-regulation-1272-2008/p-d96e06a8aeaa6bdf07a449d1 (cited), eu-clp-regulation-1272-2008/p-6cae4502e68066d33c1d5a58 (context), eu-clp-regulation-1272-2008/p-20a09a9fee64c7c5c3456f6c (context), eu-clp-regulation-1272-2008/p-d520f30170dc33374bf3e302 (cited), eu-clp-regulation-1272-2008/p-1350f41e21f60fd637b41dbd (context), eu-clp-regulation-1272-2008/p-8f547678badd7ce05d5b20e1 (context), eu-clp-regulation-1272-2008/p-448cc3f543ca53a8d02bfbe8 (cited), eu-clp-regulation-1272-2008/p-930f6f0e953276d4233783d4 (context), eu-clp-regulation-1272-2008/p-f6d19ee175f54fe6a7e9e417 (cited), eu-clp-regulation-1272-2008/p-405a94abb1020db31e984abe (cited), eu-clp-regulation-1272-2008/p-a18ed797936fc5af00a04180 (cited), eu-clp-regulation-1272-2008/p-769d9662a5b2c3624a051268 (context), eu-clp-application-dates-regulation-2025-2439/p-2e771df0230b297d19153f7a (context), eu-clp-application-dates-regulation-2025-2439/p-aa2edba3454e27b076a45e53 (cited), eu-clp-application-dates-regulation-2025-2439/p-ac9bd87bfff7f6e06f31ec77 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6f5f8594-9a7a-4e16-a4cf-000000000018","kind":"obligation","title":"CLP Article 4(3) and Annex VI entry 612-006-00-6: ethylenediamine must be classified as Flam. Liq. 3, Acute Tox. 4 (minimum; H312, H302), Skin Corr. 1B, Resp. Sens. 1 and Skin Sens. 1","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-330a43472ee619578e11ded9","quote":"612-006-00-6 | ethyleendiamine; 1,2-diaminoëthaan | 203-468-6 | 107-15-3 | Flam. Liq. 3 Acute Tox. 4 * Acute Tox. 4 * Skin Corr. 1B Resp. Sens. 1 Skin Sens. 1 | H226 H312 H302 H314 H334 H317 | GHS02 GHS08 GHS05 GHS07 Dgr | H226 H312 H302 H314 H334 H317"},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-d96e06a8aeaa6bdf07a449d1","quote":"1. Fabrikanten, importeurs en downstreamgebruikers delen stoffen en mengsels in overeenkomstig titel II alvorens zij ze in de handel brengen."},{"id":"e3","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-d96e06a8aeaa6bdf07a449d1","quote":"3. Indien voor een stof een geharmoniseerde indeling en etikettering overeenkomstig titel V geldt op grond van een vermelding in deel 3 van bijlage VI wordt de stof overeenkomstig die vermelding ingedeeld en wordt de indeling van de stof overeenkomstig titel II voor de onder die vermelding vallende gevarenklassen, onderverdelingen, of vormen of fysische toestanden niet bepaald."},{"id":"e4","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-d96e06a8aeaa6bdf07a449d1","quote":"De geharmoniseerde indeling van die stof is van toepassing op alle vormen of fysische toestanden ervan, tenzij een vermelding in deel 3 van bijlage VI bepaalt dat een geharmoniseerde indeling van toepassing is op een specifieke vorm of fysische toestand van die stof."},{"id":"e5","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-d96e06a8aeaa6bdf07a449d1","quote":"Wanneer de stof echter ook binnen een of meer gevarenklassen of onderverdelingen daarvan valt of zich in een vorm of fysische toestand bevindt die niet onder een vermelding in bijlage VI, deel 3, valt, wordt voor die gevarenklassen, onderverdelingen en vormen of fysische toestanden de indeling van die stof bepaald overeenkomstig titel II."},{"id":"e6","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-d520f30170dc33374bf3e302","quote":"In dat geval wordt de indeling in deze bijlage als minimumindeling beschouwd. Die indeling geldt als geen van de onderstaande voorwaarden van toepassing is:\n— de fabrikant of importeur heeft toegang tot gegevens of andere informatie als omschreven in bijlage I, deel 1, die leidt tot indeling in een ernstigere categorie dan de minimumindeling. In dat geval geldt de indeling in de ernstigste categorie;\n— de minimumindeling kan worden verfijnd met behulp van de omzettingstabel in bijlage VII als de fabrikant of importeur de fysische toestand van de stof die in de test betreffende acute toxiciteit bij inademing is gebruikt, kent. De indeling die resulteert uit bijlage VII komt dan in de plaats van de in deze bijlage vermelde minimumindeling, als die anders is.\nWanneer een minimumindeling voor een categorie geldt, is dat in de kolom „Indeling” in tabel 3 met * aangegeven."},{"id":"e7","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-d96e06a8aeaa6bdf07a449d1","quote":"6. Bij het vervullen van hun verantwoordelijkheden als bedoeld in de leden 1 en 4, kunnen downstreamgebruikers de indeling van een stof of mengsel gebruiken zoals die overeenkomstig titel II door een actor in de toeleveringsketen is bepaald, mits zij de samenstelling van de stof of het mengsel niet wijzigen."},{"id":"e8","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-448cc3f543ca53a8d02bfbe8","quote":"Indien in deze bijlage geen specifieke concentratiegrenzen voor een bepaalde categorie zijn aangegeven, gelden de algemene concentratiegrenzen van bijlage I voor de indeling van stoffen die bepaalde verontreinigingen, additieven of afzonderlijke bestanddelen bevatten, of voor mengsels."},{"id":"e9","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-f6d19ee175f54fe6a7e9e417","quote":"02008R1272 — NL — 01.07.2026 — 031.001"},{"id":"e10","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-405a94abb1020db31e984abe","quote":"►M15 | VERORDENING (EU) 2017/776 VAN DE COMMISSIE van 4 mei 2017 | L 116 | 1 | 5.5.2017"},{"id":"e11","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-405a94abb1020db31e984abe","quote":"►M16 | VERORDENING (EU) 2018/669 VAN DE COMMISSIE van 16 april 2018 | L 115 | 1 | 4.5.2018"},{"id":"e12","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-a18ed797936fc5af00a04180","quote":"►M37 | VERORDENING (EU) 2024/2865 VAN HET EUROPEES PARLEMENT EN DE RAAD van 23 oktober 2024 | L 2865 | 1 | 20.11.2024"},{"id":"e13","sourceId":"eu-clp-application-dates-regulation-2025-2439","passageId":"p-aa2edba3454e27b076a45e53","quote":"“2. Artikel 1, punt 3, punt b), artikel 1, punten 4 tot en met 7, artikel 1, punt 12, punt a), artikel 1, punt 13, artikel 1, punt 15, punt a) en b), artikel 1, punten 17, 18, 22 en 23, bijlage I, punten 4, 8, 10 en 11, en bijlage II, punt 1, zijn van toepassing met ingang van 1 juli 2026.”"}],"actor":{"text":"Manufacturers, importers and downstream users that place the substance on the market (Article 4(1)).","evidenceIds":["e2"]},"action":{"text":"Must classify the substance in accordance with Annex VI entry 612-006-00-6: Flam. Liq. 3 (H226), Acute Tox. 4 * (H312), Acute Tox. 4 * (H302), Skin Corr. 1B (H314), Resp. Sens. 1 (H334) and Skin Sens. 1 (H317). For the hazard classes covered by the entry, no separate classification under Title II is made (Article 4(3)).","evidenceIds":["e1","e3"]},"conditions":[{"text":"The substance is ethylenediamine (1,2-diaminoethane; EC 203-468-6, CAS 107-15-3). The harmonised classification applies to all forms and physical states of the substance; this entry names no specific form or state.","evidenceIds":["e1","e4"]},{"text":"Hazard classes, differentiations, forms or physical states that the entry does not cover are not settled by it: for those the substance is classified under Title II.","evidenceIds":["e5"]}],"exceptions":[{"text":"The two Acute Tox. 4 categories are marked * and therefore a minimum classification. It gives way in two cases. (a) The manufacturer or importer has access to data or other information, as described in Annex I part 1, that lead to a more severe category: the most severe category then applies. (b) The manufacturer or importer knows the physical state of the substance used in the test for acute inhalation toxicity, and the conversion table in Annex VII gives a different classification: that classification then replaces the minimum (Annex VI, 1.2.1).","evidenceIds":["e1","e6"]},{"text":"To meet its classification duty, a downstream user may take over the classification that an actor in the supply chain determined under Title II, provided that it does not change the composition of the substance or mixture (Article 4(6)).","evidenceIds":["e7"]}],"timing":[{"text":"Before the substance is placed on the market (Article 4(1)).","evidenceIds":["e2"]}],"quantities":[{"text":"The entry gives no specific concentration limits: the general concentration limits of Annex I apply to mixtures (Annex VI, 1.1.2.3).","evidenceIds":["e1","e8"]}],"limitations":["Read in the archived Dutch consolidated text of 1 July 2026 (source eu-clp-regulation-1272-2008). That copy states that it is for information only and not legally binding. The authentic Official Journal texts of the Regulation and of the acts that inserted or amended this entry are not archived and were not read. UNKNOWN: whether an act not yet included in that copy changes this entry.","Article 4(2), on substances that are not placed on the market but must be registered or notified, and the labelling rules are not worked out here. The entry gives no acute toxicity estimate (ATE); the limits of Annex I were not read for this record.","The archive labels Annex VI passages \"Art. 62\" by inheritance; the actual place is Annex VI. Not a workplace exposure limit, a permission or ban to use a substance, or an executable rule. The record does not classify any product: the exact substance, its form and the product's safety data sheet decide. Empty arrays do not establish absence of conditions or exceptions.","LR5 improvement 2026-12-23 (Opus, session claude-20261223-b28-im3): the duty of Article 4(3), its actors and the meaning of * were added. Not yet independently reviewed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-07-01","evidenceIds":["e9","e10","e11","e12","e13"],"note":"Date of the archived consolidated text of Regulation (EC) No 1272/2008, which holds this wording as it stood on 1 July 2026. The wording rests on Regulation (EU) 2017/776 (M15, published 5 May 2017); Regulation (EU) 2018/669 (M16, published 4 May 2018). The start clause of these acts is not archived, so the rule may have applied before 1 July 2026 in the same or an earlier wording. Art. 4(3) in this wording comes from Regulation (EU) 2024/2865 (M37), point 3(a) of its Art. 1; the list in its Art. 2(2), as amended, names only point 3(b) for 1 July 2026 and does not defer point 3(a)."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-6f5f8594-9a7a-4e16-a4cf-000000000022

- inputSha256: `30f66cb8b1dd4f9887845d47cfb89e6709c7925e2020960b556e4a2253023a46`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-b148c6b7779ee0d9efefa74b (context), eu-clp-regulation-1272-2008/p-ff5ec70f5fd825186d0da513 (cited), eu-clp-regulation-1272-2008/p-600ea3beb8af4effb58c8811 (context), eu-clp-regulation-1272-2008/p-61cd2a31e9b52b3136954791 (context), eu-clp-regulation-1272-2008/p-d96e06a8aeaa6bdf07a449d1 (cited), eu-clp-regulation-1272-2008/p-6cae4502e68066d33c1d5a58 (context), eu-clp-regulation-1272-2008/p-20a09a9fee64c7c5c3456f6c (context), eu-clp-regulation-1272-2008/p-d520f30170dc33374bf3e302 (cited), eu-clp-regulation-1272-2008/p-1350f41e21f60fd637b41dbd (context), eu-clp-regulation-1272-2008/p-8f547678badd7ce05d5b20e1 (context), eu-clp-regulation-1272-2008/p-448cc3f543ca53a8d02bfbe8 (cited), eu-clp-regulation-1272-2008/p-930f6f0e953276d4233783d4 (context), eu-clp-regulation-1272-2008/p-f6d19ee175f54fe6a7e9e417 (cited), eu-clp-regulation-1272-2008/p-405a94abb1020db31e984abe (cited), eu-clp-regulation-1272-2008/p-a18ed797936fc5af00a04180 (cited), eu-clp-regulation-1272-2008/p-769d9662a5b2c3624a051268 (context), eu-clp-application-dates-regulation-2025-2439/p-2e771df0230b297d19153f7a (context), eu-clp-application-dates-regulation-2025-2439/p-aa2edba3454e27b076a45e53 (cited), eu-clp-application-dates-regulation-2025-2439/p-ac9bd87bfff7f6e06f31ec77 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6f5f8594-9a7a-4e16-a4cf-000000000022","kind":"obligation","title":"CLP Article 4(3) and Annex VI entry 612-059-00-5: triethylenetetramine must be classified at least as Acute Tox. 4 (H312), and as Skin Corr. 1B, Skin Sens. 1 and Aquatic Chronic 3","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-ff5ec70f5fd825186d0da513","quote":"612-059-00-5 | 3,6-diazaoctaanethyleendiamine; triëthyleentetramine | 203-950-6 | 112-24-3 | Acute Tox. 4 * Skin Corr. 1B Skin Sens. 1 Aquatic Chronic 3 | H312 H314 H317 H412 | GHS05 GHS07 Dgr | H312 H314 H317 H412"},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-d96e06a8aeaa6bdf07a449d1","quote":"1. Fabrikanten, importeurs en downstreamgebruikers delen stoffen en mengsels in overeenkomstig titel II alvorens zij ze in de handel brengen."},{"id":"e3","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-d96e06a8aeaa6bdf07a449d1","quote":"3. Indien voor een stof een geharmoniseerde indeling en etikettering overeenkomstig titel V geldt op grond van een vermelding in deel 3 van bijlage VI wordt de stof overeenkomstig die vermelding ingedeeld en wordt de indeling van de stof overeenkomstig titel II voor de onder die vermelding vallende gevarenklassen, onderverdelingen, of vormen of fysische toestanden niet bepaald."},{"id":"e4","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-d96e06a8aeaa6bdf07a449d1","quote":"De geharmoniseerde indeling van die stof is van toepassing op alle vormen of fysische toestanden ervan, tenzij een vermelding in deel 3 van bijlage VI bepaalt dat een geharmoniseerde indeling van toepassing is op een specifieke vorm of fysische toestand van die stof."},{"id":"e5","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-d96e06a8aeaa6bdf07a449d1","quote":"Wanneer de stof echter ook binnen een of meer gevarenklassen of onderverdelingen daarvan valt of zich in een vorm of fysische toestand bevindt die niet onder een vermelding in bijlage VI, deel 3, valt, wordt voor die gevarenklassen, onderverdelingen en vormen of fysische toestanden de indeling van die stof bepaald overeenkomstig titel II."},{"id":"e6","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-d520f30170dc33374bf3e302","quote":"In dat geval wordt de indeling in deze bijlage als minimumindeling beschouwd. Die indeling geldt als geen van de onderstaande voorwaarden van toepassing is:\n— de fabrikant of importeur heeft toegang tot gegevens of andere informatie als omschreven in bijlage I, deel 1, die leidt tot indeling in een ernstigere categorie dan de minimumindeling. In dat geval geldt de indeling in de ernstigste categorie;\n— de minimumindeling kan worden verfijnd met behulp van de omzettingstabel in bijlage VII als de fabrikant of importeur de fysische toestand van de stof die in de test betreffende acute toxiciteit bij inademing is gebruikt, kent. De indeling die resulteert uit bijlage VII komt dan in de plaats van de in deze bijlage vermelde minimumindeling, als die anders is.\nWanneer een minimumindeling voor een categorie geldt, is dat in de kolom „Indeling” in tabel 3 met * aangegeven."},{"id":"e7","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-d96e06a8aeaa6bdf07a449d1","quote":"6. Bij het vervullen van hun verantwoordelijkheden als bedoeld in de leden 1 en 4, kunnen downstreamgebruikers de indeling van een stof of mengsel gebruiken zoals die overeenkomstig titel II door een actor in de toeleveringsketen is bepaald, mits zij de samenstelling van de stof of het mengsel niet wijzigen."},{"id":"e8","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-448cc3f543ca53a8d02bfbe8","quote":"Indien in deze bijlage geen specifieke concentratiegrenzen voor een bepaalde categorie zijn aangegeven, gelden de algemene concentratiegrenzen van bijlage I voor de indeling van stoffen die bepaalde verontreinigingen, additieven of afzonderlijke bestanddelen bevatten, of voor mengsels."},{"id":"e9","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-f6d19ee175f54fe6a7e9e417","quote":"02008R1272 — NL — 01.07.2026 — 031.001"},{"id":"e10","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-405a94abb1020db31e984abe","quote":"►M15 | VERORDENING (EU) 2017/776 VAN DE COMMISSIE van 4 mei 2017 | L 116 | 1 | 5.5.2017"},{"id":"e11","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-405a94abb1020db31e984abe","quote":"►M16 | VERORDENING (EU) 2018/669 VAN DE COMMISSIE van 16 april 2018 | L 115 | 1 | 4.5.2018"},{"id":"e12","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-a18ed797936fc5af00a04180","quote":"►M37 | VERORDENING (EU) 2024/2865 VAN HET EUROPEES PARLEMENT EN DE RAAD van 23 oktober 2024 | L 2865 | 1 | 20.11.2024"},{"id":"e13","sourceId":"eu-clp-application-dates-regulation-2025-2439","passageId":"p-aa2edba3454e27b076a45e53","quote":"“2. Artikel 1, punt 3, punt b), artikel 1, punten 4 tot en met 7, artikel 1, punt 12, punt a), artikel 1, punt 13, artikel 1, punt 15, punt a) en b), artikel 1, punten 17, 18, 22 en 23, bijlage I, punten 4, 8, 10 en 11, en bijlage II, punt 1, zijn van toepassing met ingang van 1 juli 2026.”"}],"actor":{"text":"Manufacturers, importers and downstream users that place the substance on the market (Article 4(1)).","evidenceIds":["e2"]},"action":{"text":"Must classify the substance in accordance with Annex VI entry 612-059-00-5: Acute Tox. 4 * (H312), Skin Corr. 1B (H314), Skin Sens. 1 (H317) and Aquatic Chronic 3 (H412). For the hazard classes covered by the entry, no separate classification under Title II is made (Article 4(3)).","evidenceIds":["e1","e3"]},"conditions":[{"text":"The substance is triethylenetetramine (3,6-diazaoctanethylenediamine; EC 203-950-6, CAS 112-24-3). The harmonised classification applies to all forms and physical states of the substance; this entry names no specific form or state.","evidenceIds":["e1","e4"]},{"text":"Hazard classes, differentiations, forms or physical states that the entry does not cover are not settled by it: for those the substance is classified under Title II.","evidenceIds":["e5"]}],"exceptions":[{"text":"Acute Tox. 4 is marked * and therefore a minimum classification. It gives way in two cases. (a) The manufacturer or importer has access to data or other information, as described in Annex I part 1, that lead to a more severe category: the most severe category then applies. (b) The manufacturer or importer knows the physical state of the substance used in the test for acute inhalation toxicity, and the conversion table in Annex VII gives a different classification: that classification then replaces the minimum (Annex VI, 1.2.1).","evidenceIds":["e1","e6"]},{"text":"To meet its classification duty, a downstream user may take over the classification that an actor in the supply chain determined under Title II, provided that it does not change the composition of the substance or mixture (Article 4(6)).","evidenceIds":["e7"]}],"timing":[{"text":"Before the substance is placed on the market (Article 4(1)).","evidenceIds":["e2"]}],"quantities":[{"text":"The entry gives no specific concentration limits: the general concentration limits of Annex I apply to mixtures (Annex VI, 1.1.2.3).","evidenceIds":["e1","e8"]}],"limitations":["Read in the archived Dutch consolidated text of 1 July 2026 (source eu-clp-regulation-1272-2008). That copy states that it is for information only and not legally binding. The authentic Official Journal texts of the Regulation and of the acts that inserted or amended this entry are not archived and were not read. UNKNOWN: whether an act not yet included in that copy changes this entry.","Article 4(2), on substances that are not placed on the market but must be registered or notified, and the labelling rules are not worked out here. The entry gives no acute toxicity estimate (ATE); the limits of Annex I were not read for this record.","The archive labels Annex VI passages \"Art. 62\" by inheritance; the actual place is Annex VI. Not a workplace exposure limit, a permission or ban to use a substance, or an executable rule. The record does not classify any product: the exact substance, its form and the product's safety data sheet decide. Empty arrays do not establish absence of conditions or exceptions.","LR5 improvement 2026-12-23 (Opus, session claude-20261223-b28-im3): the duty of Article 4(3), its actors and the meaning of * were added. Not yet independently reviewed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-07-01","evidenceIds":["e9","e10","e11","e12","e13"],"note":"Date of the archived consolidated text of Regulation (EC) No 1272/2008, which holds this wording as it stood on 1 July 2026. The wording rests on Regulation (EU) 2017/776 (M15, published 5 May 2017); Regulation (EU) 2018/669 (M16, published 4 May 2018). The start clause of these acts is not archived, so the rule may have applied before 1 July 2026 in the same or an earlier wording. Art. 4(3) in this wording comes from Regulation (EU) 2024/2865 (M37), point 3(a) of its Art. 1; the list in its Art. 2(2), as amended, names only point 3(b) for 1 July 2026 and does not defer point 3(a)."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### eu-clp-regulation-1272-2008 p-d0f41771cba642cd320a7318 (context by lk-68597445-c612-47ae-8aba-ee85c3871606)

```text
Artikel 2
Definities
Voor de toepassing van deze verordening gelden de volgende definities:
1. „gevarenklasse”: de aard van het fysische, gezondheids- of milieugevaar;
2. „gevarencategorie”: onderverdeling naar de ernst van het gevaar binnen elke gevarenklasse aan de hand van criteria;
3. „gevarenpictogram”: grafische voorstelling bestaande uit een symbool en andere grafische elementen zoals een kader, een achtergrondpatroon of -kleur, bedoeld om specifieke informatie over het betrokken gevaar te verstrekken;
4. „signaalwoord”: woord ter aanduiding van de relatieve ernst van het gevaar, teneinde de lezer voor een mogelijk gevaar te waarschuwen; de volgende twee niveaus worden onderscheiden:
a) „gevaar”: signaalwoord ter aanduiding van de ernstigere gevarencategorieën;
b) „waarschuwing”: signaalwoord ter aanduiding van de minder ernstige gevarencategorieën;
5. „gevarenaanduiding”: een woordcombinatie die geldt voor een gevarenklasse en -categorie, die de aard van de gevaren van een gevaarlijke stof of een gevaarlijk mengsel omschrijft en, in voorkomend geval, de ernst van het gevaar;
6. „veiligheidsaanbeveling”: een woordcombinatie die omschrijft welke de aanbevolen maatregelen zijn om de schadelijke gevolgen van blootstelling aan een gevaarlijke stof of een gevaarlijk mengsel bij gebruik of verwijdering daarvan zo klein mogelijk te maken of te voorkomen;
7. „stof”: een chemisch element en de verbindingen ervan, zoals zij voorkomen in natuurlijke toestand of bij de vervaardiging ontstaan, met inbegrip van alle additieven die nodig zijn voor het behoud van de stabiliteit ervan en alle onzuiverheden ten gevolge van het toegepaste procedé, doch met uitzondering van elk oplosmiddel dat kan worden afgescheiden zonder aantasting van de stabiliteit van de stof of wijziging van de samenstelling ervan;
8. „mengsel”: een mengsel of oplossing bestaande uit twee of meer stoffen;
9. „voorwerp”: een object waaraan tijdens de productie een speciale vorm, oppervlak of patroon wordt gegeven waardoor zijn functie in hogere mate wordt bepaald dan door zijn chemische samenstelling;
10. „producent van een voorwerp”: elke natuurlijke of rechtspersoon die een voorwerp in de Gemeenschap produceert of assembleert;
11. „polymeer”: een stof die bestaat uit moleculen welke worden gekenmerkt door een opeenvolging van een of meer soorten monomeereenheden. Die moleculen moeten over een reeks molecuulgewichten verdeeld zijn, waarbij de verschillen in molecuulgewicht in de eerste plaats het gevolg zijn van verschillen in het aantal monomeereenheden. Een polymeer bevat het volgende:
a) een gewichtsmeerderheid van moleculen die bestaan uit ten minste drie monomeereenheden die op covalente wijze aan ten minste een andere monomeereenheid of andere reactieve stof zijn gebonden;
b) minder dan een gewichtsmeerderheid aan moleculen van hetzelfde molecuulgewicht.
In deze definitie betekent „monomeereenheid” de gereageerde vorm van een monomeer in een polymeer;
12. „monomeer”: een stof die covalente bindingen kan vormen door herhaalde koppeling van soortgelijke of ongelijke moleculen onder de voorwaarden van de voor dat proces gebruikte polymerisatiereactie;
```

### eu-clp-regulation-1272-2008 p-42af2978fd14645258f6be37 (cited by lk-68597445-c612-47ae-8aba-ee85c3871606)

```text
13. „registrant”: de fabrikant, of importeur van een stof, dan wel de producent of importeur van een voorwerp, die een registratie voor een stof indient overeenkomstig Verordening (EG) nr. 1907/2006;
14. „vervaardiging”: productie of extractie van stoffen in natuurlijke toestand;
15. „fabrikant”: een in de Gemeenschap gevestigde natuurlijke persoon of rechtspersoon die in de Gemeenschap een stof vervaardigt;
16. „invoer”: het binnen het douanegebied van de Gemeenschap brengen;
17. „importeur”: een in de Gemeenschap gevestigde natuurlijke persoon of rechtspersoon die voor de invoer verantwoordelijk is;
18. „in de handel brengen”: het aan een derde leveren of beschikbaar stellen, ongeacht of dit tegen betaling dan wel om niet geschiedt. Invoer wordt beschouwd als in de handel brengen;
19. „downstreamgebruiker”: elke in de Gemeenschap gevestigde natuurlijke persoon of rechtspersoon, met uitzondering van de fabrikant en de importeur, die een stof als zodanig, of in een mengsel, gebruikt bij zijn industriële activiteiten of beroepsactiviteiten. Distributeurs en consumenten zijn geen downstreamgebruikers. Wederimporteurs die vrijgesteld zijn krachtens artikel 2, lid 7, onder c), van Verordening (EG) nr. 1907/2006, worden als downstreamgebruikers beschouwd;
20. „distributeur”: elke in de Gemeenschap gevestigde natuurlijke persoon of rechtspersoon, met inbegrip van detailhandelaren, die een stof, als zodanig of in een mengsel, uitsluitend bewaart en in de handel brengt ten behoeve van derden;
21. „tussenproduct”: een stof die vervaardigd wordt voor en verbruikt wordt in of gebruikt wordt voor een chemische reactie, om omgezet te worden in een andere stof (hierna „synthese” genoemd);
22. „niet-geïsoleerd tussenproduct”: een tussenproduct dat tijdens de synthese niet opzettelijk wordt verwijderd (behalve voor bemonstering) uit de apparatuur waarin de synthese plaatsvindt. Deze apparatuur omvat het reactievat, de bijbehorende apparatuur en alle apparatuur waar de stof of stoffen tijdens een continue stroming of een batchprocedé doorheen gaan alsook het buizenstelsel voor de overbrenging van het ene vat naar het andere ten behoeve van de volgende reactiestap, maar omvat niet de tanks of andere vaten waarin de stof of stoffen na de vervaardiging worden bewaard;
23. „Agentschap”: het Europees Agentschap voor chemische stoffen, opgericht bij Verordening (EG) nr. 1907/2006;
24. „bevoegde instantie”: de instantie, instanties of organen die de lidstaten hebben aangewezen om de uit deze verordening voortvloeiende verplichtingen uit te voeren;
25. „gebruik”: elke vorm van verwerking, formulering, consumptie, opslag, bewaring, behandeling, overbrenging in containers, overbrenging van de ene container naar de andere, vermenging, vervaardiging van een voorwerp of elke andere toepassing;
26. „leverancier”: een fabrikant, importeur, downstreamgebruiker of distributeur die een stof als zodanig, of in een mengsel, of een mengsel in de handel brengt;
27. „metaallegering”: een macroscopisch homogeen metaal dat bestaat uit twee of meer chemische elementen die dusdanig met elkaar zijn verbonden dat zij niet vlot via mechanische middelen kunnen worden gescheiden. Voor de toepassing van deze verordening worden metaallegeringen als mengsels beschouwd;
28. „UN RTDG”: aanbevelingen van de Verenigde Naties over het vervoer van gevaarlijke goederen;
29. „informatieverstrekker”: de fabrikant of importeur, dan wel de groep fabrikanten of importeurs die informatie verstrekt aan het Agentschap;
30. „wetenschappelijk onderzoek en wetenschappelijke ontwikkeling”: wetenschappelijke proefneming, analyse of chemisch onderzoek in gecontroleerde omstandigheden;
31. „ondergrens”: grenswaarde voor ingedeelde verontreinigingen, additieven of afzonderlijke bestanddelen van een stof of een mengsel, boven welke zij mede bepalen of de stof, respectievelijk het mengsel moet worden ingedeeld;
32. „concentratiegrens”: drempel voor verontreinigingen, additieven of afzonderlijke bestanddelen van een stof of een mengsel, die doorslaggevend kan zijn voor de indeling van de stof, respectievelijk het mengsel;
```

### eu-clp-regulation-1272-2008 p-8e8b133d626665d0406ae3b0 (context by lk-68597445-c612-47ae-8aba-ee85c3871606)

```text
33. „onderverdeling”: onderscheid binnen gevarenklassen op basis van de blootstellingsroute of de aard van de effecten;
34. „M-factor”: een vermenigvuldigingsfactor. Deze is van toepassing op de concentratie van een stof die ingedeeld is als gevaarlijk voor het aquatisch milieu, acuut categorie 1 of chronisch categorie 1, en die gebruikt wordt om middels de sommatiemethode de indeling te bepalen van een mengsel waarin de stof aanwezig is;
35. „pakket”: het volledige verpakkingsproduct, bestaande uit de verpakking en de inhoud;
36. „verpakking”: een of meer houders en andere onderdelen of materialen die nodig zijn om de inhoud te bevatten en andere veiligheidsfuncties te vervullen;
37. „tussenverpakking”: verpakkingsmiddel tussen de binnenverpakkingen of de voorwerpen en de buitenverpakking;
▼M37
38. “acutetoxiciteitsschattingen”: numerieke waarden die worden gebruikt om stoffen en mengsels in te delen in een van de vier acutetoxiciteitscategorieën op basis van de orale of dermale blootstellingsroute of blootstellingsroute via inademing;
39. “gegevensdrager”: een streepjescode die, een tweedimensionaal symbool dat of een ander medium voor het automatisch identificeren en lezen van gegevens dat met een apparaat kan worden gelezen;
40. “navulling”: handeling waarbij een consument of een professionele gebruiker een verpakking vult met een gevaarlijke stof die of een gevaarlijk mengsel dat door een leverancier wordt aangeboden in het kader van een handelsactiviteit, al dan niet tegen betaling;
41. “navulpunt”: een plaats waar een leverancier gevaarlijke stoffen of mengsels aanbiedt die consumenten of professionele gebruikers door middel van navulling kunnen kopen, ofwel handmatig ofwel door middel van automatische of semi-automatische apparatuur.
▼B
```

### eu-clp-regulation-1272-2008 p-61cd2a31e9b52b3136954791 (context by lk-68597445-c612-47ae-8aba-ee85c3871606, lk-6f5f8594-9a7a-4e16-a4cf-000000000004, lk-6f5f8594-9a7a-4e16-a4cf-000000000006, lk-6f5f8594-9a7a-4e16-a4cf-000000000008, lk-6f5f8594-9a7a-4e16-a4cf-000000000009, lk-6f5f8594-9a7a-4e16-a4cf-000000000013, lk-6f5f8594-9a7a-4e16-a4cf-000000000018, lk-6f5f8594-9a7a-4e16-a4cf-000000000022)

```text
Artikel 3
Gevaarlijke stoffen en mengsels en specificatie van de gevarenklassen
Een stof of mengsel waarvoor de criteria voor fysische gevaren, gezondheidsgevaren of milieugevaren van de delen 2 tot en met 5 van bijlage I vervuld zijn, is gevaarlijk en wordt ingedeeld in de toepasselijke gevarenklassen van die bijlage.
Indien in bijlage I de gevarenklassen onderverdeeld zijn op grond van de blootstellingsroute of de aard van de effecten, wordt de stof of het mengsel volgens die onderverdeling ingedeeld.
```

### eu-clp-regulation-1272-2008 p-d96e06a8aeaa6bdf07a449d1 (cited by lk-68597445-c612-47ae-8aba-ee85c3871606, lk-6f5f8594-9a7a-4e16-a4cf-000000000004, lk-6f5f8594-9a7a-4e16-a4cf-000000000006, lk-6f5f8594-9a7a-4e16-a4cf-000000000008, lk-6f5f8594-9a7a-4e16-a4cf-000000000009, lk-6f5f8594-9a7a-4e16-a4cf-000000000013, lk-6f5f8594-9a7a-4e16-a4cf-000000000018, lk-6f5f8594-9a7a-4e16-a4cf-000000000022)

```text
Artikel 4
Algemene indelings-, etiketterings- en verpakkingsverplichtingen
1. Fabrikanten, importeurs en downstreamgebruikers delen stoffen en mengsels in overeenkomstig titel II alvorens zij ze in de handel brengen.
2. Onverminderd de in lid 1 bedoelde verplichtingen, delen fabrikanten, producenten van voorwerpen en importeurs stoffen die niet op de markt verkrijgbaar zijn in overeenkomstig titel II:
a) indien een stof op grond van artikel 6, artikel 7, lid 1 of lid 5, artikel 17 of artikel 18 van Verordening (EG) nr. 1907/2006 moet worden geregistreerd;
b) indien een stof op grond van artikel 7, lid 2, of artikel 9 van Verordening (EG) nr. 1907/2006 moet worden aangemeld.
▼M37
3. Indien voor een stof een geharmoniseerde indeling en etikettering overeenkomstig titel V geldt op grond van een vermelding in deel 3 van bijlage VI wordt de stof overeenkomstig die vermelding ingedeeld en wordt de indeling van de stof overeenkomstig titel II voor de onder die vermelding vallende gevarenklassen, onderverdelingen, of vormen of fysische toestanden niet bepaald.
De geharmoniseerde indeling van die stof is van toepassing op alle vormen of fysische toestanden ervan, tenzij een vermelding in deel 3 van bijlage VI bepaalt dat een geharmoniseerde indeling van toepassing is op een specifieke vorm of fysische toestand van die stof.
Wanneer de stof echter ook binnen een of meer gevarenklassen of onderverdelingen daarvan valt of zich in een vorm of fysische toestand bevindt die niet onder een vermelding in bijlage VI, deel 3, valt, wordt voor die gevarenklassen, onderverdelingen en vormen of fysische toestanden de indeling van die stof bepaald overeenkomstig titel II.
▼B
4. Indien een stof of mengsel als gevaarlijk is ingedeeld, zorgen de leveranciers ervoor dat die stof of dat mengsel geëtiketteerd en verpakt wordt overeenkomstig de titels III en IV voordat zij het in de handel brengen.
5. Bij het vervullen van hun verantwoordelijkheden als bedoeld in lid 4, kunnen distributeurs de indeling van een stof of mengsel gebruiken zoals die overeenkomstig titel II door een actor in de toeleveringsketen is bepaald.
6. Bij het vervullen van hun verantwoordelijkheden als bedoeld in de leden 1 en 4, kunnen downstreamgebruikers de indeling van een stof of mengsel gebruiken zoals die overeenkomstig titel II door een actor in de toeleveringsketen is bepaald, mits zij de samenstelling van de stof of het mengsel niet wijzigen.
7. Een mengsel als bedoeld in bijlage II, deel 2, dat een stof bevat die als gevaarlijk is ingedeeld, mag niet in de handel worden gebracht, tenzij het overeenkomstig titel III is geëtiketteerd.
8. Voor de toepassing van deze verordening worden de in bijlage I, punt 2.1, bedoelde voorwerpen ingedeeld, geëtiketteerd en verpakt overeenkomstig de voorschriften voor stoffen en mengsels, voordat zij in de handel worden gebracht.
9. Leveranciers in een toeleveringsketen werken samen om aan de indelings-, etiketterings- en verpakkingsverplichtingen van deze verordening te voldoen.
10. Stoffen en mengsels worden uitsluitend in de handel gebracht indien zij voldoen aan deze verordening.
▼M37
11. Een stof of mengsel wordt alleen in de handel gebracht als een in de Unie gevestigde leverancier die op het etiket wordt vermeld, tijdens een industriële of beroepsactiviteit voldoet aan de voorschriften van deze verordening met betrekking tot de desbetreffende stoffen of het desbetreffende mengsel.
```

### eu-clp-regulation-1272-2008 p-6cae4502e68066d33c1d5a58 (context by lk-68597445-c612-47ae-8aba-ee85c3871606, lk-6f5f8594-9a7a-4e16-a4cf-000000000004, lk-6f5f8594-9a7a-4e16-a4cf-000000000006, lk-6f5f8594-9a7a-4e16-a4cf-000000000008, lk-6f5f8594-9a7a-4e16-a4cf-000000000009, lk-6f5f8594-9a7a-4e16-a4cf-000000000013, lk-6f5f8594-9a7a-4e16-a4cf-000000000018, lk-6f5f8594-9a7a-4e16-a4cf-000000000022)

```text
▼B
TITEL II
GEVARENINDELING
HOOFDSTUK 1
Inventarisatie en bestudering van informatie
```

### eu-clp-regulation-1272-2008 p-4be11a0cf21bf10898bda2e7 (context by lk-68597445-c612-47ae-8aba-ee85c3871606)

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

### eu-clp-regulation-1272-2008 p-a1902055f643e6dd7d03e298 (cited by lk-68597445-c612-47ae-8aba-ee85c3871606)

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

### eu-clp-regulation-1272-2008 p-47634e71efa6cfd6a482a210 (cited by lk-68597445-c612-47ae-8aba-ee85c3871606)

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

### eu-clp-regulation-1272-2008 p-c17a55f8f538bc9fa6b8677e (context by lk-68597445-c612-47ae-8aba-ee85c3871606)

```text
| DA | Læs etiketten før brug.
| DE | Vor Gebrauch Kennzeichnungsetikett lesen.
| ET | Enne kasutamist tutvuda etiketil oleva infoga.
| EL | Διαβάστε την ετικέτα πριν από τη χρήση.
| EN | Read label before use.
| FR | Lire l’étiquette avant utilisation.
| GA | Léigh an lipéad roimh úsáid.
▼M5
| HR | Prije uporabe pročitati naljepnicu.
▼B
| IT | Leggere l’etichetta prima dell’uso.
| LV | Pirms izmantošanas izlasīt etiķeti.
| LT | Prieš naudojimą perskaityti etiketę.
| HU | Használat előtt olvassa el a címkén közölt információkat.
| MT | Aqra t-tikketta qabel l-użu.
| NL | Alvorens te gebruiken, het etiket lezen.
| PL | Przed użyciem przeczytać etykietę.
| PT | Ler o rótulo antes da utilização.
| RO | Citiți eticheta înainte de utilizare.
| SK | Pred použitím si prečítajte etiketu.
```

### eu-clp-regulation-1272-2008 p-b6da3914aba2e8f2ef022249 (context by lk-68597445-c612-47ae-8aba-ee85c3871606)

```text
Artikel 21
Gevarenaanduidingen
1. Op het etiket worden de toepasselijke gevarenaanduidingen vermeld overeenkomstig de indeling van de gevaarlijke stof of het gevaarlijk mengsel.
2. Voor elke indeling zijn de toepasselijke gevarenaanduidingen aangegeven in de tabellen met de etiketteringselementen voor elke gevarenklasse in bijlage I, delen 2 tot en met 5.
3. Indien een stof in bijlage VI, deel 3, is opgenomen, wordt de gevarenaanduiding voor elke specifieke indeling onder de vermelding in dat deel op het etiket gebruikt, samen met de in lid 2 bedoelde gevarenaanduidingen voor elke andere indeling die niet onder de bedoelde vermelding valt.
4. De te gebruiken gevarenaanduidingen staan vermeld in bijlage III.
```

### eu-clp-regulation-1272-2008 p-fe7d606871564549a6b095a3 (cited by lk-68597445-c612-47ae-8aba-ee85c3871606)

```text
Artikel 22
Veiligheidsaanbevelingen
1. Op het etiket worden de toepasselijke veiligheidsaanbevelingen vermeld.
2. De veiligheidsaanbevelingen worden gekozen uit die welke zijn vermeld in de tabellen met de etiketteringselementen voor elke gevarenklasse in bijlage I, delen 2 tot en met 5.
3. De veiligheidsaanbevelingen worden gekozen aan de hand van de criteria in bijlage IV, deel 1, met inachtneming van de gevarenaanduidingen en de beoogde of geïdentificeerde vormen van gebruik van de stof of het mengsel.
4. De te gebruiken veiligheidsaanbevelingen staan vermeld in bijlage IV, deel 2.
```

### eu-clp-regulation-1272-2008 p-be0633f716eaf9637aada202 (context by lk-68597445-c612-47ae-8aba-ee85c3871606)

```text
Artikel 23
Afwijkingen van de van de etiketteringsvoorschriften in bijzondere gevallen
De specifieke etiketteringsvoorschriften van bijlage I, punt 1.3, gelden voor:
a) verplaatsbare gasflessen;
b) gasflessen bedoeld voor propaan, butaan of vloeibaar petroleumgas;
c) aërosolen en van een vaste verstuiver voorziene houders die stoffen of mengsels bevatten die als gevaarlijk bij aspiratie zijn ingedeeld;
d) metalen in massieve vorm, legeringen, mengsels die polymeren bevatten, mengsels die elastomeren bevatten;
e) ontplofbare stoffen als bedoeld in bijlage I, punt 2.1, die in de handel worden gebracht met het oog op hun explosieve of pyrotechnische eigenschappen;
▼M12
f) stoffen en mengsels die zijn ingedeeld als bijtend voor metalen, maar niet zijn ingedeeld voor huidcorrosie of ernstig oogletsel (categorie 1);
▼M37
g) munitie als gedefinieerd in artikel 1, lid 1, punt 3), van Richtlijn (EU) 2021/555 van het Europees Parlement en de Raad ( 3 ), tenzij het een voorwerp is dat binnen het toepassingsgebied van artikel 4, lid 8, van de onderhavige verordening valt.
▼B
```

### eu-clp-regulation-1272-2008 p-d888a7efaf28becda4cd1329 (cited by lk-68597445-c612-47ae-8aba-ee85c3871606)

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

### eu-clp-regulation-1272-2008 p-1b918ac944b9370e7e20fa24 (cited by lk-68597445-c612-47ae-8aba-ee85c3871606)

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

### eu-clp-regulation-1272-2008 p-7c946bf293af6800b68d8551 (context by lk-68597445-c612-47ae-8aba-ee85c3871606)

```text
Ontvlambare gassen (afdeling 2.2) | 1A, 1B, 2
Aerosolen (afdeling 2.3) | 1, 2, 3
Ontvlambare vloeistoffen (afdeling 2.6) | 1, 2, 3
Ontvlambare vaste stoffen (afdeling 2.7) | 1, 2
Zelfontledende stoffen en mengsels (afdeling 2.8) | Typen A, B, C, D, E, F
Pyrofore vloeistoffen (afdeling 2.9) | 1
Pyrofore vaste stoffen (afdeling 2.10) | 1
Oxiderende vloeistoffen (afdeling 2.13) | 1, 2, 3
Oxiderende vaste stoffen (afdeling 2.14) | 1, 2, 3
Organische peroxiden (afdeling 2.15) | Typen A, B, C, D, E, F
Ongevoelig gemaakte ontplofbare stoffen (afdeling 2.17) | 1, 2, 3, 4
▼M4
P211 | Niet in open vuur of op andere ontstekingsbronnen spuiten. | Aerosolen (sectie 2.3) | 1, 2
▼M19
P212 | Vermijd verwarming onder opsluiting of vermindering van de ongevoeligheidsagens. | Ongevoelig gemaakte ontplofbare stoffen (afdeling 2.17) | 1, 2, 3, 4
▼M12
P220 | Verwijderd houden van kleding en andere brandbare materialen. | Oxiderende gassen (afdeling 2.4) | 1
Oxiderende vloeistoffen (afdeling 2.13) | 1, 2, 3
Oxiderende vaste stoffen (afdeling 2.14) | 1, 2, 3
▼M12 —————
```

### eu-clp-regulation-1272-2008 p-245c0898b0b47fbb345ce186 (context by lk-68597445-c612-47ae-8aba-ee85c3871606)

```text
Artikel 27
Voorrangsbeginselen voor gevarenaanduidingen
Indien een stof of mengsel in verscheidene gevarenklassen of in verscheidene onderverdelingen van een gevarenklasse is ingedeeld, worden op het etiket alle uit de indeling voortvloeiende gevarenaanduidingen aangebracht, tenzij dat onmiskenbaar leidt tot dubbele of overbodige aanduidingen.
```

### eu-clp-regulation-1272-2008 p-d146310f1f6688d219cf0aa9 (cited by lk-68597445-c612-47ae-8aba-ee85c3871606)

```text
Artikel 28
Voorrangsbeginselen voor veiligheidsaanbevelingen
1. Indien de keuze van de veiligheidsaanbevelingen ertoe leidt dat bepaalde veiligheidsaanbevelingen duidelijk overbodig dan wel voor de stof, het mengsel of de verpakking in kwestie duidelijk onnodig zijn, worden die veiligheidsaanbevelingen niet op het etiket vermeld.
2. Indien de stof of het mengsel aan het publiek wordt aangeboden, wordt één veiligheidsaanbeveling betreffende de verwijdering van die stof of dat mengsel alsook betreffende de verwijdering van de verpakking, op het etiket vermeld, tenzij dit niet vereist is uit hoofde van artikel 22 van deze verordening.
In alle andere gevallen zijn veiligheidsaanbevelingen betreffende verwijdering niet vereist als duidelijk is dat de verwijdering van de stof of het mengsel of de verpakking geen gevaar voor de gezondheid van de mens of voor het milieu oplevert.
3. Op het etiket worden niet meer dan zes veiligheidsaanbevelingen vermeld, tenzij dat nodig is om de aard en de ernst van de gevaren aan te geven.
```

### eu-clp-regulation-1272-2008 p-9c820443c607e016e306e9c1 (context by lk-68597445-c612-47ae-8aba-ee85c3871606)

```text
Artikel 29
Vrijstelling van de voorschriften voor het etiketteren en verpakken
▼M37
1. Indien de vorm van de verpakking van die aard is, of de verpakking dermate klein is, dat onmogelijk kan worden voldaan aan de in artikel 31 vastgestelde voorschriften voor een etiket gesteld in de officiële talen van de lidstaat waar de stof of het mengsel in de handel wordt gebracht, worden de etiketteringselementen als bedoeld in artikel 17, lid 1, verstrekt overeenkomstig punt 1.5.1 van bijlage I.
▼B
2. Indien niet alle informatie op het etiket kan worden verstrekt zoals in lid 1 is vermeld, mag de informatie op het etiket worden beperkt overeenkomstig bijlage I, afdeling 1.5.2.
▼M37
3. Indien een gevaarlijke stof of gevaarlijk mengsel als bedoeld in deel 5 van bijlage II aan het publiek wordt aangeboden zonder verpakking, wordt de etiketteringsinformatie verstrekt overeenkomstig de bepaling die in dat deel naar die stof of dat mengsel verwijst.
▼B
4. Voor bepaalde als gevaarlijk voor het milieu ingedeelde mengsels kan in uitzonderingen op bepaalde voorschriften inzake milieuetikettering of in specifieke voorschriften met betrekking tot milieuetikettering worden voorzien overeenkomstig de in artikel 53 bedoelde procedure, indien een beperking van de milieueffecten kan worden aangetoond. Die uitzonderingen of specifieke voorschriften worden omschreven in bijlage II, deel 2.
▼M21
4 bis.
Wanneer de indiener krachtens bijlage VIII een unieke formule-identificatie creëert, kan de indiener ervoor kiezen deze niet op te nemen in de aanvullende informatie op het etiket, maar op een andere manier te vermelden die op grond van deel A, punt 5, van die bijlage is toegestaan.
▼M37
4 ter.
In afwijking van artikel 17, lid 1, is het etiketteringsvoorschrift van dat artikel niet van toepassing op de verpakking van munitie die is bestemd voor gebruik door de strijdkrachten, indien etikettering overeenkomstig dat voorschrift een onaanvaardbaar veiligheidsrisico voor de munitie, het militair personeel of het burgerpersoneel zou inhouden en er niet voor voldoende camouflage kan worden gezorgd.
In het in de eerste alinea van dit lid bedoelde geval verstrekken fabrikanten, importeurs en downstreamgebruikers aan de strijdkrachten het veiligheidsinformatieblad of, indien er geen veiligheidsinformatieblad vereist is, een kopie van de etiketteringselementen zoals bepaald in artikel 17.
▼B
5. De Commissie kan het Agentschap verzoeken nadere ontwerpen voor vrijstelling van de etiketterings- en verpakkingsvoorschriften op te stellen en die aan haar voor te leggen.
▼M37
```

### eu-clp-regulation-1272-2008 p-417778be035ac2f740483f60 (context by lk-68597445-c612-47ae-8aba-ee85c3871606)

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

### eu-clp-regulation-1272-2008 p-f6d19ee175f54fe6a7e9e417 (cited by lk-68597445-c612-47ae-8aba-ee85c3871606, lk-6f5f8594-9a7a-4e16-a4cf-000000000001, lk-6f5f8594-9a7a-4e16-a4cf-000000000002, lk-6f5f8594-9a7a-4e16-a4cf-000000000003, lk-6f5f8594-9a7a-4e16-a4cf-000000000004, lk-6f5f8594-9a7a-4e16-a4cf-000000000005, lk-6f5f8594-9a7a-4e16-a4cf-000000000006, lk-6f5f8594-9a7a-4e16-a4cf-000000000007, lk-6f5f8594-9a7a-4e16-a4cf-000000000008, lk-6f5f8594-9a7a-4e16-a4cf-000000000009, lk-6f5f8594-9a7a-4e16-a4cf-000000000010, lk-6f5f8594-9a7a-4e16-a4cf-000000000011, lk-6f5f8594-9a7a-4e16-a4cf-000000000013, lk-6f5f8594-9a7a-4e16-a4cf-000000000018, lk-6f5f8594-9a7a-4e16-a4cf-000000000022)

```text
<?xml version="1.0" encoding="UTF-8"?><!DOCTYPE html PUBLIC "-//W3C//DTD XHTML//EN" "xhtml-strict.dtd">
02008R1272 — NL — 01.07.2026 — 031.001
Onderstaande tekst dient louter ter informatie en is juridisch niet bindend. De EU-instellingen zijn niet aansprakelijk voor de inhoud. Alleen de besluiten die zijn gepubliceerd in het Publicatieblad van de Europese Unie (te raadplegen in EUR-Lex) zijn authentiek. Deze officiële versies zijn rechtstreeks toegankelijk via de links in dit document
►B | ►C8 VERORDENING (EG) Nr. 1272/2008 VAN HET EUROPEES PARLEMENT EN DE RAAD van 16 december 2008 betreffende de indeling, etikettering en verpakking van stoffen en mengsels, tot wijziging en intrekking van de Richtlijnen 67/548/EEG en 1999/45/EG en tot wijziging van Verordening (EG) nr. 1907/2006 ◄ (Voor de EER relevante tekst) (PB L 353 van 31.12.2008, blz. 1)
Gewijzigd bij:
| | Publicatieblad
nr. | blz. | datum
►M1 | VERORDENING (EG) Nr. 790/2009 VAN DE COMMISSIE van 10 augustus 2009 | L 235 | 1 | 5.9.2009
►M2 | VERORDENING (EU) nr. 286/2011 van de Commissie van 10 maart 2011 | L 83 | 1 | 30.3.2011
M3 | VERORDENING (EU) Nr. 618/2012 VAN DE COMMISSIE van 10 juli 2012 | L 179 | 3 | 11.7.2012
►M4 | VERORDENING (EU) Nr. 487/2013 VAN DE COMMISSIE van 8 mei 2013 | L 149 | 1 | 1.6.2013
►M5 | VERORDENING (EU) Nr. 517/2013 VAN DE RAAD van 13 mei 2013 | L 158 | 1 | 10.6.2013
M6 | VERORDENING (EU) Nr. 758/2013 VAN DE COMMISSIE van 7 augustus 2013 | L 216 | 1 | 10.8.2013
M7 | VERORDENING (EU) Nr. 944/2013 VAN DE COMMISSIE van 2 oktober 2013 | L 261 | 5 | 3.10.2013
►M8 | VERORDENING (EU) Nr. 605/2014 VAN DE COMMISSIE van 5 juni 2014 | L 167 | 36 | 6.6.2014
M9 | Gewijzigd bij: VERORDENING (EU) 2015/491 VAN DE COMMISSIE van 23 maart 2015 | L 78 | 12 | 24.3.2015
►M10 | VERORDENING (EU) Nr. 1297/2014 VAN DE COMMISSIE van 5 december 2014 | L 350 | 1 | 6.12.2014
►M11 | VERORDENING (EU) 2015/1221 VAN DE COMMISSIE van 24 juli 2015 | L 197 | 10 | 25.7.2015
►M12 | VERORDENING (EU) 2016/918 VAN DE COMMISSIE van 19 mei 2016 | L 156 | 1 | 14.6.2016
►M13 | VERORDENING (EU) 2016/1179 VAN DE COMMISSIE van 19 juli 2016 | L 195 | 11 | 20.7.2016
```

### eu-clp-regulation-1272-2008 p-405a94abb1020db31e984abe (cited by lk-68597445-c612-47ae-8aba-ee85c3871606, lk-6f5f8594-9a7a-4e16-a4cf-000000000001, lk-6f5f8594-9a7a-4e16-a4cf-000000000002, lk-6f5f8594-9a7a-4e16-a4cf-000000000003, lk-6f5f8594-9a7a-4e16-a4cf-000000000004, lk-6f5f8594-9a7a-4e16-a4cf-000000000005, lk-6f5f8594-9a7a-4e16-a4cf-000000000006, lk-6f5f8594-9a7a-4e16-a4cf-000000000007, lk-6f5f8594-9a7a-4e16-a4cf-000000000008, lk-6f5f8594-9a7a-4e16-a4cf-000000000009, lk-6f5f8594-9a7a-4e16-a4cf-000000000010, lk-6f5f8594-9a7a-4e16-a4cf-000000000011, lk-6f5f8594-9a7a-4e16-a4cf-000000000013, lk-6f5f8594-9a7a-4e16-a4cf-000000000018, lk-6f5f8594-9a7a-4e16-a4cf-000000000022)

```text
M14 | VERORDENING (EU) 2017/542 VAN DE COMMISSIE van 22 maart 2017 | L 78 | 1 | 23.3.2017
►M15 | VERORDENING (EU) 2017/776 VAN DE COMMISSIE van 4 mei 2017 | L 116 | 1 | 5.5.2017
►M16 | VERORDENING (EU) 2018/669 VAN DE COMMISSIE van 16 april 2018 | L 115 | 1 | 4.5.2018
M17 | Bericht betreffende de indeling van pek, koolteer, hoge temperatuur als Aquatic Acute 1 en Aquatic Chronic 1 overeenkomstig Verordening (EG) nr. 1272/2008 van het Europees Parlement en de Raad 2018/C 239/03 | C 239 | 3 | 9.7.2018
►M18 | VERORDENING (EU) 2018/1480 VAN DE COMMISSIE van 4 oktober 2018 | L 251 | 1 | 5.10.2018
►M19 | VERORDENING (EU) 2019/521 VAN DE COMMISSIE van 27 maart 2019 | L 86 | 1 | 28.3.2019
►M20 | VERORDENING (EU) 2019/1243 VAN HET EUROPEES PARLEMENT EN DE RAAD van 20 juni 2019 | L 198 | 241 | 25.7.2019
►M21 | GEDELEGEERDE VERORDENING (EU) 2020/11 VAN DE COMMISSIE van 29 oktober 2019 | L 6 | 8 | 10.1.2020
►M22 | GEDELEGEERDE VERORDENING (EU) 2020/217 van de Commissie van 4 oktober 2019 | L 44 | 1 | 18.2.2020
►M23 | GEDELEGEERDE VERORDENING (EU) 2020/1182 VAN DE COMMISSIE van 19 mei 2020 | L 261 | 2 | 11.8.2020
M24 | GEDELEGEERDE VERORDENING (EU) 2020/1413 VAN DE COMMISSIE van 29 juni 2020 | L 326 | 1 | 8.10.2020
►M25 | GEDELEGEERDE VERORDENING (EU) 2020/1676 VAN DE COMMISSIE van 31 augustus 2020 | L 379 | 1 | 13.11.2020
►M26 | GEDELEGEERDE VERORDENING (EU) 2020/1677 VAN DE COMMISSIE van 31 augustus 2020 | L 379 | 3 | 13.11.2020
►M27 | GEDELEGEERDE VERORDENING (EU) 2021/643 VAN DE COMMISSIE van 3 februari 2021 | L 133 | 5 | 20.4.2021
M28 | GEDELEGEERDE VERORDENING (EU) 2021/797 VAN DE COMMISSIE van 8 maart 2021 | L 176 | 1 | 19.5.2021
►M29 | GEDELEGEERDE VERORDENING (EU) 2021/849 VAN DE COMMISSIE van 11 maart 2021 | L 188 | 27 | 28.5.2021
M30 | GEDELEGEERDE VERORDENING (EU) 2021/1962 VAN DE COMMISSIE van 12 augustus 2021 | L 400 | 16 | 12.11.2021
►M31 | GEDELEGEERDE VERORDENING (EU) 2022/692 VAN DE COMMISSIE van 16 februari 2022 | L 129 | 1 | 3.5.2022
►M32 | GEDELEGEERDE VERORDENING (EU) 2023/707 VAN DE COMMISSIE van 19 december 2022 | L 93 | 7 | 31.3.2023
►M33 | GEDELEGEERDE VERORDENING (EU) 2023/1434 VAN DE COMMISSIE van 25 april 2023 | L 176 | 3 | 11.7.2023
```

### eu-clp-regulation-1272-2008 p-a18ed797936fc5af00a04180 (cited by lk-68597445-c612-47ae-8aba-ee85c3871606, lk-6f5f8594-9a7a-4e16-a4cf-000000000001, lk-6f5f8594-9a7a-4e16-a4cf-000000000002, lk-6f5f8594-9a7a-4e16-a4cf-000000000003, lk-6f5f8594-9a7a-4e16-a4cf-000000000004, lk-6f5f8594-9a7a-4e16-a4cf-000000000005, lk-6f5f8594-9a7a-4e16-a4cf-000000000006, lk-6f5f8594-9a7a-4e16-a4cf-000000000007, lk-6f5f8594-9a7a-4e16-a4cf-000000000008, lk-6f5f8594-9a7a-4e16-a4cf-000000000009, lk-6f5f8594-9a7a-4e16-a4cf-000000000010, lk-6f5f8594-9a7a-4e16-a4cf-000000000011, lk-6f5f8594-9a7a-4e16-a4cf-000000000013, lk-6f5f8594-9a7a-4e16-a4cf-000000000018, lk-6f5f8594-9a7a-4e16-a4cf-000000000022)

```text
►M34 | GEDELEGEERDE VERORDENING (EU) 2023/1435 VAN DE COMMISSIE van 2 mei 2023 | L 176 | 6 | 11.7.2023
►M35 | GEDELEGEERDE VERORDENING (EU) 2024/197 VAN DE COMMISSIE van 19 oktober 2023 | L 197 | 1 | 5.1.2024
►M36 | GEDELEGEERDE VERORDENING (EU) 2024/2564 VAN DE COMMISSIE van 19 juni 2024 | L 2564 | 1 | 30.9.2024
►M37 | VERORDENING (EU) 2024/2865 VAN HET EUROPEES PARLEMENT EN DE RAAD van 23 oktober 2024 | L 2865 | 1 | 20.11.2024
Gerectificeerd bij:
►C1 | Rectificatie, PB L 016, 20.1.2011, blz. 1 (1272/2008)
C2 | Rectificatie, PB L 138, 26.5.2011, blz. 66 (286/2011)
►C3 | Rectificatie, PB L 246, 23.9.2011, blz. 34 (286/2011)
►C4 | Rectificatie, PB L 106, 9.4.2014, blz. 50 (487/2013)
►C5 | Rectificatie, PB L 349, 21.12.2016, blz. 1 (1272/2008)
►C6 | Rectificatie, PB L 089, 1.4.2017, blz. 18 (2016/1179)
►C7 | Rectificatie, PB L 342, 21.12.2017, blz. 85 (2017/776)
►C8 | Rectificatie, PB L 249, 4.10.2018, blz. 19 (nr. 1272/2008)
►C9 | Rectificatie, PB L 117, 3.5.2019, blz. 8 (1272/2008)
C10 | Rectificatie, PB L 125, 14.5.2019, blz. 26 (nr. 487/2013)
C11 | Rectificatie, PB L 051, 25.2.2020, blz. 13 (2020/217)
►C12 | Rectificatie, PB L 214, 17.6.2021, blz. 72 (2020/217)
C13 | Rectificatie, PB L 146, 25.5.2022, blz. 150 (2022/692)
►C14 | Rectificatie, PB L 90120, 23.11.2023, blz. 1 ((EU) 2020/217)
►C15 | Rectificatie, PB L 90724, 18.11.2024, blz. 1 ((EU) 2023/707)
```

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

### eu-clp-regulation-1272-2008 p-20a09a9fee64c7c5c3456f6c (context by lk-6f5f8594-9a7a-4e16-a4cf-000000000004, lk-6f5f8594-9a7a-4e16-a4cf-000000000006, lk-6f5f8594-9a7a-4e16-a4cf-000000000009, lk-6f5f8594-9a7a-4e16-a4cf-000000000013, lk-6f5f8594-9a7a-4e16-a4cf-000000000018, lk-6f5f8594-9a7a-4e16-a4cf-000000000022)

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

### eu-clp-regulation-1272-2008 p-d520f30170dc33374bf3e302 (cited by lk-6f5f8594-9a7a-4e16-a4cf-000000000004, lk-6f5f8594-9a7a-4e16-a4cf-000000000006, lk-6f5f8594-9a7a-4e16-a4cf-000000000009, lk-6f5f8594-9a7a-4e16-a4cf-000000000013, lk-6f5f8594-9a7a-4e16-a4cf-000000000018, lk-6f5f8594-9a7a-4e16-a4cf-000000000022)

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

### eu-clp-regulation-1272-2008 p-1350f41e21f60fd637b41dbd (context by lk-6f5f8594-9a7a-4e16-a4cf-000000000004, lk-6f5f8594-9a7a-4e16-a4cf-000000000006, lk-6f5f8594-9a7a-4e16-a4cf-000000000009, lk-6f5f8594-9a7a-4e16-a4cf-000000000013, lk-6f5f8594-9a7a-4e16-a4cf-000000000018, lk-6f5f8594-9a7a-4e16-a4cf-000000000022)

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

### eu-clp-regulation-1272-2008 p-8f547678badd7ce05d5b20e1 (context by lk-6f5f8594-9a7a-4e16-a4cf-000000000004, lk-6f5f8594-9a7a-4e16-a4cf-000000000006, lk-6f5f8594-9a7a-4e16-a4cf-000000000008, lk-6f5f8594-9a7a-4e16-a4cf-000000000009, lk-6f5f8594-9a7a-4e16-a4cf-000000000013, lk-6f5f8594-9a7a-4e16-a4cf-000000000018, lk-6f5f8594-9a7a-4e16-a4cf-000000000022)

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

### eu-clp-regulation-1272-2008 p-448cc3f543ca53a8d02bfbe8 (cited by lk-6f5f8594-9a7a-4e16-a4cf-000000000004, lk-6f5f8594-9a7a-4e16-a4cf-000000000006, lk-6f5f8594-9a7a-4e16-a4cf-000000000008, lk-6f5f8594-9a7a-4e16-a4cf-000000000009, lk-6f5f8594-9a7a-4e16-a4cf-000000000013, lk-6f5f8594-9a7a-4e16-a4cf-000000000018, lk-6f5f8594-9a7a-4e16-a4cf-000000000022)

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

### eu-clp-regulation-1272-2008 p-930f6f0e953276d4233783d4 (cited by lk-6f5f8594-9a7a-4e16-a4cf-000000000004, lk-6f5f8594-9a7a-4e16-a4cf-000000000006, lk-6f5f8594-9a7a-4e16-a4cf-000000000008, lk-6f5f8594-9a7a-4e16-a4cf-000000000009, lk-6f5f8594-9a7a-4e16-a4cf-000000000013, lk-6f5f8594-9a7a-4e16-a4cf-000000000018, lk-6f5f8594-9a7a-4e16-a4cf-000000000022)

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

### eu-clp-regulation-1272-2008 p-bc725bdef10cab3ee3818411 (context by lk-6f5f8594-9a7a-4e16-a4cf-000000000004, lk-6f5f8594-9a7a-4e16-a4cf-000000000013)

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

### eu-clp-regulation-1272-2008 p-ad9b094dd66f4a6fe9656048 (context by lk-6f5f8594-9a7a-4e16-a4cf-000000000004)

```text
Artikel 9
Evaluatie van de informatie over de gevaren van stoffen en mengsels
1. Fabrikanten, importeurs en downstreamgebruikers van een stof of mengsel evalueren de overeenkomstig hoofdstuk 1 van deze titel geïnventariseerde informatie aan de hand van de indelingscriteria voor elke gevarenklasse of onderverdeling daarvan in bijlage I, delen 2 tot en met 5, om de aan de stof of het mengsel verbonden gevaren te identificeren.
2. Bij de evaluatie van over een stof of mengsel beschikbare testgegevens die zijn verkregen met andere dan de in artikel 8, lid 3, bedoelde testmethoden, vergelijken fabrikanten, importeurs en downstreamgebruikers de gebruikte testmethoden met de in dat artikel aangegeven methoden om na te gaan of de gebruikte methoden van invloed zijn op de in lid 1 van dit artikel bedoelde evaluatie.
▼M37
3. Indien de in lid 1 bedoelde criteria niet rechtstreeks op de beschikbare geïnventariseerde informatie kunnen worden toegepast, maken fabrikanten, importeurs en downstreamgebruikers een evaluatie door bepaling van de bewijskracht op basis van een beoordeling door deskundigen overeenkomstig punt 1.1.1 van bijlage I bij deze verordening, waarbij zij alle beschikbare informatie in aanmerking nemen die van invloed is op de bepaling van de gevaren van de stof of het mengsel, en overeenkomstig punt 1.2 van bijlage XI bij Verordening (EG) nr. 1907/2006.
4. Bij de evaluatie van informatie over de gevaren van mengsels maken fabrikanten, importeurs en downstreamgebruikers, indien voor het mengsel zelf geen of ontoereikende testgegevens beschikbaar zijn, gebruik van de in punt 1.1.3 van bijlage I en in elk punt van de delen 3 en 4 van die bijlage bedoelde extrapolatieprincipes.
Indien meer dan één soortgelijk mengsel beschikbaar is wanneer zij gebruikmaken van de extrapolatieprincipes, passen fabrikanten, importeurs en downstreamgebruikers een bepaling van de bewijskracht op basis van een beoordeling door deskundigen toe overeenkomstig punt 1.1.1 van bijlage I bij deze verordening, waarbij zij alle beschikbare informatie in aanmerking nemen die van invloed is op de bepaling van de gevaren van het mengsel, en overeenkomstig punt 1.2 van bijlage XI bij Verordening (EG) nr. 1907/2006 voor de selectie van de geschiktste soortgelijke mengsels overeenkomstig artikel 6, lid 5, van deze verordening voor hun besluit inzake indeling.
Bij de evaluatie van de informatie over de gevaren van mengsels evalueren fabrikanten, importeurs en downstreamgebruikers, indien toepassing van de extrapolatieprincipes overeenkomstig de eerste en de tweede alinea met die informatie niet mogelijk is, de informatie met behulp van de andere methode(n) zoals beschreven in de delen 3 en 4 van bijlage I.
▼B
5. Bij het beoordelen van de beschikbare informatie voor indeling, bezien de fabrikanten, importeurs en downstreamgebruikers de vorm(en) of de fysische toestand(en) waarin de stof of het mengsel in de handel wordt gebracht en die naar redelijke verwachting wordt gebruikt.
▼M37
```

### eu-clp-regulation-1272-2008 p-3a9b38ee938a2e45c57ef8d8 (cited by lk-6f5f8594-9a7a-4e16-a4cf-000000000004)

```text
Artikel 10
Concentratiegrenzen, M-factoren en acutetoxiciteitsschattingen voor de indeling van stoffen en mengsels
1. Specifieke concentratiegrenzen en algemene concentratiegrenzen zijn aan een stof toegewezen drempels waarop of waarboven de aanwezigheid van de betrokken stof als geïdentificeerde verontreiniging, additief of afzonderlijk bestanddeel in een andere stof of in een mengsel ertoe leidt dat de stof of het mengsel als gevaarlijk wordt ingedeeld.
Specifieke concentratiegrenzen worden vastgesteld door de fabrikant, importeur of downstreamgebruiker indien uit adequate en betrouwbare wetenschappelijke informatie blijkt dat het gevaar van een stof evident is wanneer die stof aanwezig is in een concentratie die kleiner is dan de in bijlage I, deel 2, voor de gevarenklassen vermelde concentraties of onder de in bijlage I, delen 3, 4 en 5, voor de gevarenklassen vermelde algemene concentratiegrenzen ligt.
In uitzonderlijke omstandigheden kunnen fabrikanten, importeurs en downstreamgebruikers een specifieke concentratiegrens voor een stof vaststellen indien uit adequate, betrouwbare en overtuigende wetenschappelijke informatie blijkt dat het gevaar van een als gevaarlijk ingedeelde stof niet evident is in een concentratie die hoger is dan de in bijlage I, deel 2, voor de toepasselijke gevarenklassen vermelde concentraties of hoger dan de in bijlage I, delen 3, 4 en 5, voor de toepasselijke gevarenklassen vermelde algemene concentratiegrenzen.
2. Fabrikanten, importeurs en downstreamgebruikers stellen M-factoren vast voor stoffen die ingedeeld zijn als gevaarlijk voor het aquatisch milieu, acuut categorie 1 of chronisch categorie 1.
3. Fabrikanten, importeurs en downstreamgebruikers stellen acutetoxiciteitsschattingen op voor stoffen die zijn ingedeeld als acuut toxisch voor de menselijke gezondheid.
4. In afwijking van lid 1, tweede en derde alinea, mogen voor geharmoniseerde gevarenklassen of onderverdelingen van stoffen opgenomen in deel 3 van bijlage VI geen specifieke concentratiegrenzen worden vastgesteld.
5. In afwijking van lid 2 mogen voor geharmoniseerde gevarenklassen of onderverdelingen van stoffen opgenomen in deel 3 van bijlage VI, waarvoor in dat deel een M-factor is opgenomen, geen M-factoren worden vastgesteld.
Indien in deel 3 van bijlage VI geen M-factor is opgenomen voor stoffen die ingedeeld zijn als gevaarlijk voor het aquatisch milieu, acuut categorie 1 of chronisch categorie 1, wijst de fabrikant, importeur of downstreamgebruiker evenwel een M-factor toe op basis van de beschikbare gegevens voor de stof. Wanneer een mengsel dat de stof bevat, door de fabrikant, importeur of downstreamgebruiker wordt ingedeeld met gebruikmaking van de optelmethode, wordt die M-factor gebruikt.
6. In afwijking van lid 3 mogen voor geharmoniseerde gevarenklassen of onderverdelingen van stoffen opgenomen in deel 3 van bijlage VI, waarvoor in dat deel een acutetoxiciteitsschatting is opgenomen, geen acutetoxiciteitsschattingen worden vastgesteld.
7. Bij de vaststelling van de specifieke concentratiegrens, M-factor of acutetoxiciteitsschatting houden fabrikanten, importeurs en downstreamgebruikers rekening met de eventuele specifieke concentratiegrenzen, M-factoren of acutetoxiciteitsschattingen voor die stof die in de inventaris van indelingen en etiketteringen zijn opgenomen.
8. Overeenkomstig lid 1, tweede en derde alinea, vastgestelde specifieke concentratiegrenzen hebben voorrang op de concentratiegrenzen die zijn vastgesteld in de toepasselijke punten van deel 2 van bijlage I of de algemene concentratiegrenzen voor indeling die zijn vastgesteld in de toepasselijke punten van de delen 3, 4 en 5 van die bijlage.
9. Het Agentschap verstrekt nadere richtsnoeren voor de toepassing van de leden 1, 2 en 3.
10. Wanneer een mengsel een stof bevat die uitsluitend wegens de aanwezigheid van een geïdentificeerde verontreiniging, additief of afzonderlijk bestanddeel als gevaarlijk is ingedeeld, zijn de in lid 1, tweede en derde alinea, bedoelde concentratiegrenzen van toepassing op de concentratie van die geïdentificeerde verontreiniging, dat additief of dat afzonderlijke bestanddeel in het mengsel.
11. Wanneer een mengsel een ander mengsel bevat, zijn de in lid 1, tweede en derde alinea, bedoelde concentratiegrenzen van toepassing op de concentratie van de geïdentificeerde verontreiniging, het additief of het afzonderlijk bestanddeel die of dat is bedoeld in lid 10 in het uiteindelijk gevormde mengsel.
▼B
```

### eu-clp-regulation-1272-2008 p-c32a7b81f8af0b3a9ddb4bd4 (context by lk-6f5f8594-9a7a-4e16-a4cf-000000000004)

```text
Artikel 11
Ondergrenzen
1. Indien een stof een andere, op zichzelf als gevaarlijk ingedeelde stof bevat, hetzij als geïdentificeerde verontreiniging, additief of afzonderlijk bestanddeel, wordt hiermee voor de indeling rekening gehouden als de concentratie van de geïdentificeerde verontreiniging, het additief of het afzonderlijke bestanddeel gelijk aan of groter is dan de toepasselijke ondergrens overeenkomstig lid 3.
2. Indien een mengsel als bestanddeel of als geïdentificeerde verontreiniging of additief een als gevaarlijk ingedeelde stof bevat, wordt voor de indeling met deze informatie rekening gehouden als de concentratie van die stof gelijk aan of groter is dan de toepasselijke ondergrens overeenkomstig lid 3.
3. De in de leden 1 en 2 bedoelde ondergrens wordt bepaald zoals aangegeven in punt 1.1.2.2 van bijlage I.
```

### eu-clp-regulation-1272-2008 p-769d9662a5b2c3624a051268 (context by lk-6f5f8594-9a7a-4e16-a4cf-000000000004, lk-6f5f8594-9a7a-4e16-a4cf-000000000006, lk-6f5f8594-9a7a-4e16-a4cf-000000000008, lk-6f5f8594-9a7a-4e16-a4cf-000000000009, lk-6f5f8594-9a7a-4e16-a4cf-000000000013, lk-6f5f8594-9a7a-4e16-a4cf-000000000018, lk-6f5f8594-9a7a-4e16-a4cf-000000000022)

```text
►C16 | Rectificatie, PB L 90529, 25.6.2025, blz. 1 (2024/2865)
►C17 | Rectificatie, PB L 90734, 22.9.2025, blz. 1 (2024/1972024/197)
▼B
▼C8
VERORDENING (EG) Nr. 1272/2008 VAN HET EUROPEES PARLEMENT EN DE RAAD
van 16 december 2008
betreffende de indeling, etikettering en verpakking van stoffen en mengsels, tot wijziging en intrekking van de Richtlijnen 67/548/EEG en 1999/45/EG en tot wijziging van Verordening (EG) nr. 1907/2006
▼B
(Voor de EER relevante tekst)
TITEL I
ALGEMENE ASPECTEN
```

### eu-clp-application-dates-regulation-2025-2439 p-2e771df0230b297d19153f7a (context by lk-6f5f8594-9a7a-4e16-a4cf-000000000004, lk-6f5f8594-9a7a-4e16-a4cf-000000000006, lk-6f5f8594-9a7a-4e16-a4cf-000000000008, lk-6f5f8594-9a7a-4e16-a4cf-000000000009, lk-6f5f8594-9a7a-4e16-a4cf-000000000013, lk-6f5f8594-9a7a-4e16-a4cf-000000000018, lk-6f5f8594-9a7a-4e16-a4cf-000000000022)

```text
Artikel 1
Wijziging van Verordening (EU) 2024/2865
```

### eu-clp-application-dates-regulation-2025-2439 p-aa2edba3454e27b076a45e53 (cited by lk-6f5f8594-9a7a-4e16-a4cf-000000000004, lk-6f5f8594-9a7a-4e16-a4cf-000000000006, lk-6f5f8594-9a7a-4e16-a4cf-000000000008, lk-6f5f8594-9a7a-4e16-a4cf-000000000009, lk-6f5f8594-9a7a-4e16-a4cf-000000000013, lk-6f5f8594-9a7a-4e16-a4cf-000000000018, lk-6f5f8594-9a7a-4e16-a4cf-000000000022)

```text
Artikel 2 van Verordening (EU) 2024/2865 wordt als volgt gewijzigd:
a)
lid 2 wordt vervangen door:
“2. Artikel 1, punt 3, punt b), artikel 1, punten 4 tot en met 7, artikel 1, punt 12, punt a), artikel 1, punt 13, artikel 1, punt 15, punt a) en b), artikel 1, punten 17, 18, 22 en 23, bijlage I, punten 4, 8, 10 en 11, en bijlage II, punt 1, zijn van toepassing met ingang van 1 juli 2026.”
;
b)
lid 3 wordt vervangen door:
“3. Artikel 1, punten 1 en 9, artikel 1, punten 24, punt b) en d), en bijlage IV zijn van toepassing met ingang van 1 januari 2027.”
;
c)
het volgende lid wordt ingevoegd:
“3 bis. Artikel 1, punten 14, 15, punt c), 26 en 27, bijlage I, punten 2 en 3, en bijlage II, punt 2, zijn van toepassing met ingang van 1 januari 2028.”
;
d)
lid 4 wordt vervangen door:
“4. In afwijking van artikel 5, artikel 6, leden 3 en 4, artikel 9, leden 3 en 4, artikel 10, artikel 25, lid 3, artikel 29, artikel 31, lid 1, artikel 35, artikel 40, leden 1 en 2, en artikel 42, lid 1, derde alinea, van Verordening (EG) nr. 1272/2008, en bijlage I, punten 1.2.1, 1.5.1.2, en 1.5.2.4.1, bijlage II, deel 3, bij Verordening (EG) nr. 1272/2008, zoals van toepassing op 9 december 2024, mogen stoffen en mengsels tot en met 30 juni 2026 worden ingedeeld, geëtiketteerd en verpakt overeenkomstig Verordening (EG) nr. 1272/2008, zoals gewijzigd bij artikel 1, punten 4 tot en met 7, artikel 1, punt 12, punt a), artikel 1, punt 13, artikel 1, punt 15, punt a) en b), artikel 1, punten 18 en 22, artikel 1, punt 23, punt a), van deze verordening, en bijlage I, punten 4, 8 en 10, en bijlage II, punt 1, bij deze verordening.”
;
e)
lid 5 wordt vervangen door:
“5. In afwijking van artikel 1, lid 1, artikel 18, lid 3, punt b), artikel 45, leden 1 en 3, van Verordening (EG) nr. 1272/2008 en bijlage VIII, deel A, punten 1 en 2.1 en punt 2.4, eerste alinea, deel B, punt 1, punt 3.1, derde alinea, punt 3.6, punt 3.7, tabel 3, eerste rij, punt 4.1, eerste alinea, deel C., punten 1.2 en 1.4, deel D, punten 1, 2 en 3, bij Verordening (EG) nr. 1272/2008 zoals van toepassing op 9 december 2024, mogen stoffen en mengsels tot en met 31 december 2026 worden ingedeeld, geëtiketteerd en verpakt overeenkomstig Verordening (EG) nr. 1272/2008, zoals gewijzigd bij artikel 1, punten 1 en 9, artikel 1, punten 24, b) en d), van deze verordening en bijlage IV bij deze verordening.”
```

### eu-clp-application-dates-regulation-2025-2439 p-ac9bd87bfff7f6e06f31ec77 (context by lk-6f5f8594-9a7a-4e16-a4cf-000000000004, lk-6f5f8594-9a7a-4e16-a4cf-000000000006, lk-6f5f8594-9a7a-4e16-a4cf-000000000008, lk-6f5f8594-9a7a-4e16-a4cf-000000000009, lk-6f5f8594-9a7a-4e16-a4cf-000000000013, lk-6f5f8594-9a7a-4e16-a4cf-000000000018, lk-6f5f8594-9a7a-4e16-a4cf-000000000022)

```text
;
f)
het volgende lid wordt toegevoegd:
“6. In afwijking van artikel 30, artikel 31, lid 3, artikel 48 van Verordening (EG) nr. 1272/2008, en bijlage I, punt 1.2.1, en bijlage II, deel 5, bij Verordening (EG) nr. 1272/2008 zoals van toepassing op 9 december 2024 mogen stoffen en mengsels tot en met 31 december 2027 worden ingedeeld, geëtiketteerd en verpakt overeenkomstig Verordening (EG) nr. 1272/2008, zoals gewijzigd bij artikel 1, punt 14, punt 15, c), en punt 26 van deze verordening en bijlage I, punten 2 en 3, en bijlage II, punt 2, bij deze verordening.”.
```

### eu-clp-amending-regulation-2024-2865 p-31ddef16234172b5519a5897 (context by lk-6f5f8594-9a7a-4e16-a4cf-000000000004)

```text
artikel 6 wordt als volgt gewijzigd:
a)
in lid 1 wordt het volgende punt ingevoegd:
“c bis)
gegevens die zijn verkregen met nieuwe benaderingsmethoden;”
;
b)
de leden 3 en 4 worden vervangen door:
“3. Voor de evaluatie van mengsels op grond van hoofdstuk 2 van deze titel ten aanzien van de gevarenklassen “mutageniteit in geslachtscellen”, “kankerverwekkendheid”, “voortplantingstoxiciteit”, “hormoonontregelende werking met gevolgen voor de menselijke gezondheid” en “hormoonontregelende werking met gevolgen voor het milieu” die zijn bedoeld in de punten 3.5.3.1, 3.6.3.1, 3.7.3.1, 3.11.3.1 en 4.2.3.1 van bijlage I, gebruikt de fabrikant, importeur en downstreamgebruiker alleen de in lid 1 bedoelde relevante beschikbare informatie voor de stoffen in het mengsel en niet voor het mengsel zelf.
Indien de beschikbare testgegevens over het mengsel zelf duiden op in geslachtscellen mutagene, kankerverwekkende of voor de voortplanting giftige eigenschappen, dan wel hormoonontregelende werking met gevolgen voor de menselijke gezondheid of het milieu die niet uit de in de eerste alinea bedoelde relevante beschikbare informatie van de afzonderlijke stoffen naar voren zijn gekomen, worden ook die gegevens in aanmerking genomen bij de evaluatie van het in de eerste alinea bedoelde mengsel.
4. Voor de evaluatie van mengsels op grond van hoofdstuk 2 van deze titel ten aanzien van de eigenschappen “biologische afbreekbaarheid, persistentie, mobiliteit en bioaccumulatie” binnen de gevarenklassen “gevaarlijk voor het aquatisch milieu”, “persistente, bioaccumulerende en toxische of zeer persistente, zeer bioaccumulerende eigenschappen”, en “persistente, mobiele en toxische, zeer persistente en zeer mobiele eigenschappen” die zijn bedoeld in de punten 4.1.2.8, 4.1.2.9, 4.3.2.3.1, 4.3.2.3.2, 4.4.2.3.1 en 4.4.2.3.2 van bijlage I, gebruikt de fabrikant, importeur en downstreamgebruiker alleen de in lid 1 bedoelde relevante beschikbare informatie voor de stoffen in het mengsel en niet voor het mengsel zelf.”
;
6)
in artikel 9 worden leden 3 en 4 vervangen door:
“3. Indien de in lid 1 bedoelde criteria niet rechtstreeks op de beschikbare geïnventariseerde informatie kunnen worden toegepast, maken fabrikanten, importeurs en downstreamgebruikers een evaluatie door bepaling van de bewijskracht op basis van een beoordeling door deskundigen overeenkomstig punt 1.1.1 van bijlage I bij deze verordening, waarbij zij alle beschikbare informatie in aanmerking nemen die van invloed is op de bepaling van de gevaren van de stof of het mengsel, en overeenkomstig punt 1.2 van bijlage XI bij Verordening (EG) nr. 1907/2006.
4. Bij de evaluatie van informatie over de gevaren van mengsels maken fabrikanten, importeurs en downstreamgebruikers, indien voor het mengsel zelf geen of ontoereikende testgegevens beschikbaar zijn, gebruik van de in punt 1.1.3 van bijlage I en in elk punt van de delen 3 en 4 van die bijlage bedoelde extrapolatieprincipes.
Indien meer dan één soortgelijk mengsel beschikbaar is wanneer zij gebruikmaken van de extrapolatieprincipes, passen fabrikanten, importeurs en downstreamgebruikers een bepaling van de bewijskracht op basis van een beoordeling door deskundigen toe overeenkomstig punt 1.1.1 van bijlage I bij deze verordening, waarbij zij alle beschikbare informatie in aanmerking nemen die van invloed is op de bepaling van de gevaren van het mengsel, en overeenkomstig punt 1.2 van bijlage XI bij Verordening (EG) nr. 1907/2006 voor de selectie van de geschiktste soortgelijke mengsels overeenkomstig artikel 6, lid 5, van deze verordening voor hun besluit inzake indeling.
Bij de evaluatie van de informatie over de gevaren van mengsels evalueren fabrikanten, importeurs en downstreamgebruikers, indien toepassing van de extrapolatieprincipes overeenkomstig de eerste en de tweede alinea met die informatie niet mogelijk is, de informatie met behulp van de andere methode(n) zoals beschreven in de delen 3 en 4 van bijlage I.”
;
7)
```

### eu-clp-amending-regulation-2024-2865 p-ce8299b82baa61d84e993d68 (cited by lk-6f5f8594-9a7a-4e16-a4cf-000000000004)

```text
artikel 10 wordt vervangen door:
“Artikel 10
Concentratiegrenzen, M-factoren en acutetoxiciteitsschattingen voor de indeling van stoffen en mengsels
1. Specifieke concentratiegrenzen en algemene concentratiegrenzen zijn aan een stof toegewezen drempels waarop of waarboven de aanwezigheid van de betrokken stof als geïdentificeerde verontreiniging, additief of afzonderlijk bestanddeel in een andere stof of in een mengsel ertoe leidt dat de stof of het mengsel als gevaarlijk wordt ingedeeld.
Specifieke concentratiegrenzen worden vastgesteld door de fabrikant, importeur of downstreamgebruiker indien uit adequate en betrouwbare wetenschappelijke informatie blijkt dat het gevaar van een stof evident is wanneer die stof aanwezig is in een concentratie die kleiner is dan de in bijlage I, deel 2, voor de gevarenklassen vermelde concentraties of onder de in bijlage I, delen 3, 4 en 5, voor de gevarenklassen vermelde algemene concentratiegrenzen ligt.
In uitzonderlijke omstandigheden kunnen fabrikanten, importeurs en downstreamgebruikers een specifieke concentratiegrens voor een stof vaststellen indien uit adequate, betrouwbare en overtuigende wetenschappelijke informatie blijkt dat het gevaar van een als gevaarlijk ingedeelde stof niet evident is in een concentratie die hoger is dan de in bijlage I, deel 2, voor de toepasselijke gevarenklassen vermelde concentraties of hoger dan de in bijlage I, delen 3, 4 en 5, voor de toepasselijke gevarenklassen vermelde algemene concentratiegrenzen.
2. Fabrikanten, importeurs en downstreamgebruikers stellen M-factoren vast voor stoffen die ingedeeld zijn als gevaarlijk voor het aquatisch milieu, acuut categorie 1 of chronisch categorie 1.
3. Fabrikanten, importeurs en downstreamgebruikers stellen acutetoxiciteitsschattingen op voor stoffen die zijn ingedeeld als acuut toxisch voor de menselijke gezondheid.
4. In afwijking van lid 1, tweede en derde alinea, mogen voor geharmoniseerde gevarenklassen of onderverdelingen van stoffen opgenomen in deel 3 van bijlage VI geen specifieke concentratiegrenzen worden vastgesteld.
5. In afwijking van lid 2 mogen voor geharmoniseerde gevarenklassen of onderverdelingen van stoffen opgenomen in deel 3 van bijlage VI, waarvoor in dat deel een M-factor is opgenomen, geen M-factoren worden vastgesteld.
Indien in deel 3 van bijlage VI geen M-factor is opgenomen voor stoffen die ingedeeld zijn als gevaarlijk voor het aquatisch milieu, acuut categorie 1 of chronisch categorie 1, wijst de fabrikant, importeur of downstreamgebruiker evenwel een M-factor toe op basis van de beschikbare gegevens voor de stof. Wanneer een mengsel dat de stof bevat, door de fabrikant, importeur of downstreamgebruiker wordt ingedeeld met gebruikmaking van de optelmethode, wordt die M-factor gebruikt.
6. In afwijking van lid 3 mogen voor geharmoniseerde gevarenklassen of onderverdelingen van stoffen opgenomen in deel 3 van bijlage VI, waarvoor in dat deel een acutetoxiciteitsschatting is opgenomen, geen acutetoxiciteitsschattingen worden vastgesteld.
7. Bij de vaststelling van de specifieke concentratiegrens, M-factor of acutetoxiciteitsschatting houden fabrikanten, importeurs en downstreamgebruikers rekening met de eventuele specifieke concentratiegrenzen, M-factoren of acutetoxiciteitsschattingen voor die stof die in de inventaris van indelingen en etiketteringen zijn opgenomen.
8. Overeenkomstig lid 1, tweede en derde alinea, vastgestelde specifieke concentratiegrenzen hebben voorrang op de concentratiegrenzen die zijn vastgesteld in de toepasselijke punten van deel 2 van bijlage I of de algemene concentratiegrenzen voor indeling die zijn vastgesteld in de toepasselijke punten van de delen 3, 4 en 5 van die bijlage.
9. Het Agentschap verstrekt nadere richtsnoeren voor de toepassing van de leden 1, 2 en 3.
10. Wanneer een mengsel een stof bevat die uitsluitend wegens de aanwezigheid van een geïdentificeerde verontreiniging, additief of afzonderlijk bestanddeel als gevaarlijk is ingedeeld, zijn de in lid 1, tweede en derde alinea, bedoelde concentratiegrenzen van toepassing op de concentratie van die geïdentificeerde verontreiniging, dat additief of dat afzonderlijke bestanddeel in het mengsel.
11. Wanneer een mengsel een ander mengsel bevat, zijn de in lid 1, tweede en derde alinea, bedoelde concentratiegrenzen van toepassing op de concentratie van de geïdentificeerde verontreiniging, het additief of het afzonderlijk bestanddeel die of dat is bedoeld in lid 10 in het uiteindelijk gevormde mengsel.”
;
8)
```

### eu-clp-amending-regulation-2024-2865 p-4a0dea3be6a74742c13b0d83 (context by lk-6f5f8594-9a7a-4e16-a4cf-000000000004)

```text
artikel 13 wordt vervangen door:
“Artikel 13
Besluit over de indeling van stoffen en mengsels
Indien uit de op grond van de artikelen 9 en 12 uitgevoerde evaluatie blijkt dat de aan de stof of het mengsel verbonden gevaren voldoen aan de criteria voor indeling in een of meer gevarenklassen of onderverdelingen in bijlage I, delen 2 tot en met 5, delen fabrikanten, importeurs en downstreamgebruikers de stof of het mengsel in of, indien wetenschappelijk gerechtvaardigd, specifieke vormen of fysische toestanden daarvan, ten aanzien van de toepasselijke gevarenklasse(n) of onderverdelingen door toekenning van:
a)
een of meer gevarencategorieën voor elke toepasselijke gevarenklasse of onderverdeling;
b)
met inachtneming van artikel 21, een of meer gevarenaanduidingen voor elke overeenkomstig punt a) toegekende gevarencategorie.”
;
9)
in artikel 18, lid 3, wordt punt b) vervangen door:
“b)
de identiteit van alle stoffen in het mengsel die bijdragen tot de indeling van het mengsel wat betreft acute toxiciteit, huidcorrosie of ernstig oogletsel, mutageniteit in geslachtscellen, kankerverwekkendheid, voortplantingstoxiciteit, sensibilisatie van de luchtwegen of de huid, specifieke doelorgaantoxiciteit, aspiratiegevaar, de eigenschappen persistent, bioaccumulerend en toxisch, zeer persistent en zeer bioaccumulerend, persistent, mobiel en toxisch, zeer persistent en zeer mobiel, of hormoonontregelende werking met gevolgen voor de menselijke gezondheid of het milieu.”
;
10)
aan artikel 23 wordt het volgende punt toegevoegd:
“g)
munitie als gedefinieerd in artikel 1, lid 1, punt 3), van Richtlijn (EU) 2021/555 van het Europees Parlement en de Raad (*1), tenzij het een voorwerp is dat binnen het toepassingsgebied van artikel 4, lid 8, van de onderhavige verordening valt.
(*1) Richtlijn (EU) 2021/555 van het Europees Parlement en de Raad van 24 maart 2021 inzake de controle op de verwerving en het voorhanden hebben van wapens (PB L 115 van 6.4.2021, blz. 1).”;"
11)
```

### eu-clp-regulation-1272-2008 p-417b290c31b0b1ec98d3c608 (context by lk-6f5f8594-9a7a-4e16-a4cf-000000000005, lk-6f5f8594-9a7a-4e16-a4cf-000000000006, lk-6f5f8594-9a7a-4e16-a4cf-000000000007)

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

### eu-clp-regulation-1272-2008 p-6cea57926a7940808d1a7a9e (cited by lk-6f5f8594-9a7a-4e16-a4cf-000000000005, lk-6f5f8594-9a7a-4e16-a4cf-000000000006, lk-6f5f8594-9a7a-4e16-a4cf-000000000007)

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

### eu-clp-regulation-1272-2008 p-632c54df0ae16bd915835b4f (context by lk-6f5f8594-9a7a-4e16-a4cf-000000000005, lk-6f5f8594-9a7a-4e16-a4cf-000000000006, lk-6f5f8594-9a7a-4e16-a4cf-000000000007)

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

### eu-clp-regulation-1272-2008 p-20035bb141b637cd61990ac6 (context by lk-6f5f8594-9a7a-4e16-a4cf-000000000008, lk-6f5f8594-9a7a-4e16-a4cf-000000000009)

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

### eu-clp-regulation-1272-2008 p-77075f83365a9dd160d3df4f (cited by lk-6f5f8594-9a7a-4e16-a4cf-000000000008, lk-6f5f8594-9a7a-4e16-a4cf-000000000009)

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

### eu-clp-regulation-1272-2008 p-e1c25c74e4780efc778b0b1f (context by lk-6f5f8594-9a7a-4e16-a4cf-000000000008, lk-6f5f8594-9a7a-4e16-a4cf-000000000009)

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

### eu-clp-regulation-1272-2008 p-a754d0696ddf18e32dc23463 (context by lk-6f5f8594-9a7a-4e16-a4cf-000000000010, lk-6f5f8594-9a7a-4e16-a4cf-000000000011)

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

### eu-clp-regulation-1272-2008 p-8f66e88a38b87ccfaa33a82d (cited by lk-6f5f8594-9a7a-4e16-a4cf-000000000010, lk-6f5f8594-9a7a-4e16-a4cf-000000000011)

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

### eu-clp-regulation-1272-2008 p-918344d1e1052b16c654f146 (context by lk-6f5f8594-9a7a-4e16-a4cf-000000000010, lk-6f5f8594-9a7a-4e16-a4cf-000000000011)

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

### eu-clp-regulation-1272-2008 p-6a5e88047de7e6da52a8fab3 (cited by lk-6f5f8594-9a7a-4e16-a4cf-000000000013)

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

### eu-clp-regulation-1272-2008 p-9293e0dff69ca68bbf12b1a6 (context by lk-6f5f8594-9a7a-4e16-a4cf-000000000013)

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

### eu-clp-regulation-1272-2008 p-f7cb615b726d8647631b3f87 (cited by lk-6f5f8594-9a7a-4e16-a4cf-000000000013)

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

### eu-clp-regulation-1272-2008 p-11b9f418bcb893a143755623 (context by lk-6f5f8594-9a7a-4e16-a4cf-000000000013)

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

### eu-clp-regulation-1272-2008 p-3651f37e88f91b338b486290 (context by lk-6f5f8594-9a7a-4e16-a4cf-000000000013; excerpt; retrieve the complete passage with source.passages)

```text
028-017-00-9 | dikaliumnikkelbis(sulfaat); [1] diammoniumnikkelbis(sulfaat) [2] | 237-563-9 [1] 239-793-2 [2] | 13842-46-1 [1] 15699-18-0 [2] | Carc. 1A Muta. 2 Repr. 1B STOT RE 1 Acute Tox. 4 * Acute Tox. 4 * Resp. Sens. 1 Skin Sens. 1 Aquatic Acute 1 Aquatic Chronic 1 | H350i H341 H360D*** H372** H332 H302 H334 H317 H400 H410 | GHS08 GHS07 GHS09 Dgr | H350i H341 H360D*** H372** H332 H302 H334 H317 H410 | | STOT RE 1; H372: C ≥ 1 % STOT RE 2; H373:0,1 % ≤ C < 1 % Skin Sens. 1; H317:C ≥ 0,01 % M=1
▼M22
028-018-00-4 | nikkelbis(sulfamidaat); nikkelsulfamaat | 237-396-1 | 13770-89-3 | Carc. 1A Muta. 2 Repr. 1B Acute Tox. 4 STOT RE 1 Resp. Sens. 1 Skin Sens. 1 Aquatic Acute 1 Aquatic Chronic 1 | H350i H341 H360D*** H302 H372** H334 H317 H400 H410 | GHS08 GHS07 GHS09 Dgr | H350i H341 H360D*** H302 H372** H334 H317 H410 | | oraal: ATE = 853 mg/kg lichaamsgewicht (anhydraat) oraal: ATE = 1 098 mg/kg lichaamsgewicht (tetrahydraat) STOT RE 1; H372: C ≥ 1 % STOT RE 2; H373: 0,1 % ≤ C < 1 % Skin Sens. 1; H317: C ≥ 0,01 % M = 1
▼M16
028-019-00-X | nikkelbis(tetrafluorboraat) | 238-753-4 | 14708-14-6 | Carc. 1A Muta. 2 Repr. 1B STOT RE 1 Resp. Sens. 1 Skin Sens. 1 Aquatic Acute 1 Aquatic Chronic 1 | H350i H341 H360D*** H372** H334 H317 H400 H410 | GHS08 GHS09 Dgr | H350i H341 H360D*** H372** H334 H317 H410 | | STOT RE 1; H372: C ≥ 1 % STOT RE 2; H373: 0,1 % ≤ C < 1 % Skin Sens. 1; H317: C ≥0,01 % M=1
028-021-00-0 | nikkeldiformiaat; [1] mierenzuur, nikkelzout; [2] mierenzuur, kopernikkelzout [3] | 222-101-0 [1] 239-946-6 [2] 268-755-0 [3] | 3349-06-2 [1] 15843-02-4 [2] 68134-59-8 [3] | Carc. 1A Muta. 2 Repr. 1B STOT RE 1 Resp. Sens. 1 Skin Sens. 1 Aquatic Acute 1 Aquatic Chronic 1 | H350i H341 H360D*** H372** H334 H317 H400 H410 | GHS08 GHS09 Dgr | H350i H341 H360D*** H372** H334 H317 H410 | | STOT RE 1; H372: C ≥ 1 % STOT RE 2; H373: 0,1 % ≤ C < 1 % Skin Sens. 1; H317:C ≥0,01 % M=1
028-022-00-6 | nikkeldi(acetaat); [1] nikkelacetaat [2] | 206-761-7 [1] 239-086-1 [2] | 373-02-4 [1] 14998-37-9 [2] | Carc. 1A Muta. 2 Repr. 1B STOT RE 1 Acute Tox. 4 * Acute Tox. 4 * Resp. Sens. 1 Skin Sens. 1 Aquatic Acute 1 Aquatic Chronic 1 | H350i H341 H360D*** H372** H332 H302 H334 H317 H400 H410 | GHS08 GHS07 GHS09 Dgr | H350i H341 H360D*** H372** H332 H302 H334 H317 H410 | | STOT RE 1; H372: C ≥ 1 % STOT RE 2; H373: 0,1 % ≤ C < 1 % Skin Sens. 1; H317:C≥ 0,01 % M = 1
028-024-00-7 | nikkeldibenzoaat | 209-046-8 | 553-71-9 | Carc. 1A Muta. 2 Repr. 1B STOT RE 1 Resp. Sens. 1 Skin Sens. 1 Aquatic Acute 1 Aquatic Chronic 1 | H350i H341 H360D*** H372** H334 H317 H400 H410 | GHS08 GHS09 Dgr | H350i H341 H360D*** H372** H334 H317 H410 | | STOT RE 1; H372: C ≥ 1 % STOT RE 2; H373: 0,1 % ≤ C < 1 % Skin Sens. 1; H317:C≥ 0,01 % M=1
028-025-00-2 | nikkelbis(4-cyclohexylbutyraat) | 223-463-2 | 3906-55-6 | Carc. 1A Muta. 2 Repr. 1B STOT RE 1 Resp. Sens. 1 Skin Sens. 1 Aquatic Acute 1 Aquatic Chronic 1 | H350i H341 H360D*** H372** H334 H317 H400 H410 | GHS08 GHS09 Dgr | H350i H341 H360D*** H372** H334 H317 H410 | | STOT RE 1; H372: C ≥ 1 % STOT RE 2; H373: 0,1 % ≤ C < 1 % Skin Sens. 1; H317:C ≥0,01 % M=1
028-026-00-8 | nikkel(II)stearaat; nikkel(II)octadecanoaat | 218-744-1 | 2223-95-2 | Carc. 1A Muta. 2 Repr. 1B STOT RE 1 Resp. Sens. 1 Skin Sens. 1 Aquatic Acute 1 Aquatic Chronic 1 | H350i H341 H360D*** H372** H334 H317 H400 H410 | GHS08 GHS09 Dgr | H350i H341 H360D*** H372** H334 H317 H410 | | STOT RE 1; H372: C ≥ 1 % STOT RE 2; H373:0,1 % ≤ C < 1 % Skin Sens. 1; H317:C;≥0,01 % M=1
028-027-00-3 | nikkeldilactaat | — | 16039-61-5 | Carc. 1A Muta. 2 Repr. 1B STOT RE 1 Resp. Sens. 1 Skin Sens. 1 Aquatic Acute 1 Aquatic Chronic 1 | H350i H341 H360D*** H372** H334 H317 H400 H410 | GHS08 GHS09 Dgr | H350i H341 H360D*** H372** H334 H317 H410 | | STOT RE 1; H372:C ≥ 1 % STOT RE 2; H373:0,1 % ≤ C < 1 % Skin Sens. 1; H317: C ≥ 0,01 % M=1
028-028-00-9 | nikkel(II)octanoaat | 225-656-7 | 4995-91-9 | Carc. 1A Muta. 2 Repr. 1B STOT RE 1 Skin Corr. 1A Resp. Sens. 1 Skin Sens. 1 Aquatic Acute 1 Aquatic Chronic 1 | H350i H341 H360D*** H372** H314 H334 H317 H400 H410 | GHS05 GHS08 GHS09 Dgr | H350i H341 H360D*** H372** H314 H334 H317 H410 | | STOT RE 1; H372: C ≥ 1 % STOT RE 2; H373: 0,1 % ≤ C < 1 % Skin Sens. 1; H317: C ≥ 0,01 % M=1
028-029-00-4 | nikkeldifluoride; [1] nikkeldibromide; [2] nikkeldijodide; [3] nikkelkaliumfluoride [4] | 233-071-3 [1] 236-665-0 [2] 236-666-6 [3] -[4] | 10028-18-9 [1] 13462-88-9 [2] 13462-90-3 [3] 11132-10-8 [4] | Carc. 1A Muta. 2 Repr. 1B STOT RE 1 Resp. Sens. 1 Skin Sens. 1 Aquatic Acute 1 Aquatic Chronic 1 | H350i H341 H360D*** H372** H334 H317 H400 H410 | GHS08 GHS09 Dgr | H350i H341 H360D*** H372** H334 H317 H410 | | STOT RE 1; H372: C ≥ 1 % STOT RE 2; H373: 0,1 % ≤ C < 1 % Skin Sens. 1; H317: C ≥0,01 % M=1
028-030-00-X | nikkelhexafluorosilicaat | 247-430-7 | 26043-11-8 | Carc. 1A Muta. 2 Repr. 1B STOT RE 1 Resp. Sens. 1 Skin Sens. 1 Aquatic Acute 1 Aquatic Chronic 1 | H350i H341 H360D*** H372** H334 H317 H400 H410 | GHS08 GHS09 Dgr | H350i H341 H360D*** H372** H334 H317 H410 | | STOT RE 1; H372: C ≥ 1 % STOT RE 2; H373: 0,1 % ≤ C < 1 % Skin Sens. 1; H317:C ≥ 0,01 % M=1
028-031-00-5 | nikkelselenaat | 239-125-2 | 15060-62-5 | Carc. 1A Muta. 2 Repr. 1B STOT RE 1 Resp. Sens. 1 Skin Sens. 1 Aquatic Acute 1 Aquatic Chronic 1 | H350i H341 H360D*** H372** H334 H317 H400 H410 | GHS08 GHS09 Dgr | H350i H341 H360D*** H372** H334 H317 H410 | | STOT RE 1; H372: C ≥ 1 % STOT RE 2; H373: 0,1 % ≤ C < 1 % Skin Sens. 1; H317:C≥0,01 % M=1
028-032-00-0 | nikkelwaterstoffosfaat; [1] nikkelbis(diwaterstoffosfaat); [2] trinikkelbis(orthofosfaat); [3] dinikkeldifosfaat; [4] nikkelbis(fosfinaat); [5] nikkelfosfinaat; [6] fosforzuur, calciumnikkelzout; [7] difosforzuur, nikkel(II)zout [8] | 238-278-2 [1] 242-522-3 [2] 233-844-5 [3] 238-426-6 [4] 238-511-8 [5] 252-840-4 [6] -[7] -[8] | 14332-34-4 [1] 18718-11-1 [2] 10381-36-9 [3] 14448-18-1 [4] 14507-36-9 [5] 36026-88-7 [6] 17169-61-8 [7] 19372-20-4 [8] | Carc. 1A STOT RE 1 Resp. Se
[... 1290 more characters]
```

### eu-clp-regulation-1272-2008 p-0c71ec5b2a656915ff0be4b1 (cited by lk-6f5f8594-9a7a-4e16-a4cf-000000000013; excerpt; retrieve the complete passage with source.passages)

```text
[... 2793 characters before]
1 Aquatic Chronic 1 | H350i H372** H334 H317 H400 H410 | GHS08 GHS09 Dgr | H350i H372** H334 H317 H410
028-049-00-3 | nikkelselenide | 215-216-2 | 1314-05-2 | Carc. 1A STOT RE 1 Skin Sens. 1 Aquatic Acute 1 Aquatic Chronic 1 | H350i H372** H317 H400 H410 | GHS08 GHS07 GHS09 Dgr | H350i H372** H317 H410
028-050-00-9 | kiezelzuur, loodnikkelzout | — | 68130-19-8 | Carc. 1A Repr. 1A STOT RE 1 Skin Sens. 1 Aquatic Acute 1 Aquatic Chronic 1 | H350i H360Df H372** H317 H400 H410 | GHS08 GHS07 GHS09 Dgr | H350i H360Df H372** H317 H410
028-051-00-4 | nikkeldiarsenide; [1] nikkelarsenide [2] | 235-103-1 [1] 248-169-1 [2] | 12068-61-0 [1] 27016-75-7 [2] | Carc. 1A STOT RE 1 Skin Sens. 1 Aquatic Acute 1 Aquatic Chronic 1 | H350i H372** H317 H400 H410 | GHS08 GHS07 GHS09 Dgr | H350i H372** H317 H410
028-052-00-X | nikkelbariumtitaan lichtgeel prideriet; C.I. Pigment Yellow 157; C.I. 77900 | 271-853-6 | 68610-24-2 | Carc. 1A STOT RE 1 Skin Sens. 1 | H350i H372** H317 | GHS08 GHS07 Dgr | H350i H372** H317
028-053-00-5 | nikkeldichloraat; [1] nikkeldibromaat; [2] ethylwaterstofsulfaat, nikkel(II)zout [3] | 267-897-0 [1] 238-596-1 [2] 275-897-7 [3] | 67952-43-6 [1] 14550-87-9 [2] 71720-48-4 [3] | Carc. 1A Muta. 2 Repr. 1B STOT RE 1 Resp. Sens. 1 Skin Sens. 1 Aquatic Acute 1 Aquatic Chronic 1 | H350i H341 H360D*** H372** H334 H317 H400 H410 | GHS08 GHS09 Dgr | H350i H341 H360D*** H372** H334 H317 H410 | | STOT RE 1; H372: C ≥ 1 % STOT RE 2; H373: 0,1 % ≤ C < % Skin Sens. 1; H317:C≥0,01 %1 M=1
028-054-00-0 | nikkel(II)trifluoracetaat; [1] nikkel(II)propionaat; [2] nikkelbis(benzeensulfonaat); [3] nikkel(II)hydrogeencitraat; [4] citroenzuur, ammoniumnikkelzout; [5] citroenzuur, nikkelzout; [6] nikkelbis(2-ethylhexanoaat); [7] 2-ethylhexaanzuur, nikkelzout; [8] dimethylhexaanzuur, nikkelzout; [9] nikkel(II)isoöctanoaat; [10] nikkelisoöctanoaat; [11] nikkelbis(isononanoaat); [12] nikkel(II)neononanoaat; [13] nikkel(II)isodecanoaat; [14] nikkel(II)neodecanoaat; [15] neodecaanzuur, nikkelzout; [16] nikkel(II)neoündecanoaat; [17] bis(D-gluconato-O 1,O 2)nikkel; [18] nikkel-3,5-bis(tert-butyl)-4-hydroxybenzoaat (1:2); [19] nikkel(II)palmitaat; [20] (2-ethylhexanoato-O)(isononanoato-O)nikkel; [21] (isononanoato-O)(isoöctanoato-O)nikkel; [22] (isoöctanoato-O)(neodecanoato-O)nikkel; [23] (2-ethylhexanoato-O)(isodecanoato-O)nikkel; [24] 2-ethylhexanoato-O)(neodecanoato-O)nikkel; [25] (isodecanoato-O)(isoöctanoato-O)nikkel; [26] (isodecanoato-O)(isononanoato-O)nikkel; [27] (isononanoato-O)(neodecanoato-O)nikkel; [28] vetzuren, C6-19-vertakte, nikkelzouten; [29] vetzuren, C8-18- en C18-onverzadigd, nikkelzouten; [30] 2,7-naftaleendisulfonzuur, nikkel(II)zout; [31] | 240-235-8 [1] 222-102-6 [2] 254-642-3 [3] 242-533-3 [4] 242-161-1 [5] 245-119-0 [6] 224-699-9 [7] 231-480-1 [8] 301-323-2 [9] 249-555-2 [10] 248-585-3 [11] 284-349-6 [12] 300-094-6 [13] 287-468-1 [14] 287-469-7 [15] 257-447-1 [16] 300-093-0 [17] 276-205-6 [18] 258-051-1 [19] 294-302-1 [29] 283-972-0 [30] -[31] 237-138-8 [20] 287-470-2 [21] 287-471-8 [22] 284-347-5 [23] 284-351-7 [24] 285-698-7 [25] 285-909-2 [26] 284-348-0 [27] 287-592-6 [28] | 16083-14-0 [1] 3349-08-4 [2] 39819-65-3 [3] 18721-51-2 [4] 18283-82-4 [5] 22605-92-1 [6] 4454-16-4 [7] 7580-31-6 [8] 93983-68-7 [9] 29317-
[... 1630 characters after]
```

### eu-clp-regulation-1272-2008 p-56d764e4a4129ae2343c1c98 (context by lk-6f5f8594-9a7a-4e16-a4cf-000000000013)

```text
028-057-00-7 | dialuminiumnikkeltetraoxide; [1] nikkeltitaantrioxide; [2] nikkeltitaanoxide; [3] nikkeldivanadiumhexaoxide; [4] kobaltdimolybdeennikkeloctaoxide; [5] nikkelzirkoniumtrioxide; [6] molybdeennikkeltetraoxide; [7] nikkelwolfraamtetraoxide; [8] olivijn, nikkelgroen; [9] lithiumnikkeldioxide; [10] molybdeennikkeloxide; [11] | 234-454-8 [1] 234-825-4 [2] 235-752-0 [3] 257-970-5 [4] 268-169-5 [5] 274-755-1 [6] 238-034-5 [7] 238-032-4 [8] 271-112-7 [9] -[10] -[11] | 12004-35-2 [1] 12035-39-1 [2] 12653-76-8 [3] 52502-12-2 [4] 68016-03-5 [5] 70692-93-2 [6] 14177-55-0 [7] 14177-51-6 [8] 68515-84-4 [9] 12031-65-1 [10] 12673-58-4 [11] | Carc. 1A STOT RE 1 Skin Sens. 1 | H350i H372** H317 | GHS08 GHS07 Dgr | H350i H372** H317
028-058-00-2 | kobaltlithiumnikkeloxide | 442-750-5 | — | Carc. 1A Acute Tox. 2 * STOT RE 1 Skin Sens. 1 Aquatic Acute 1 Aquatic Chronic 1 | H350i H330 H372** H317 H400 H410 | GHS06 GHS08 GHS09 Dgr | H350i H330 H372** H317 H410
029-001-00-4 | koperchloride; koper(I)chloride; kopermonochloride | 231-842-9 | 7758-89-6 | Acute Tox. 4 * Aquatic Acute 1 Aquatic Chronic 1 | H302 H400 H410 | GHS07 GHS09 Wng | H302 H400 H410
▼M29
029-002-00-X | dikoperoxide; koper(I)oxide | 215-270-7 | 1317-39-1 | Acute Tox. 4 Acute Tox. 4 Eye Dam. 1 Aquatic Acute 1 Aquatic Chronic 1 | H332 H302 H318 H400 H410 | GHS07 GHS05 GHS09 Dgr | H332 H302 H318 H410 | | inademing: ATE = 3,34 mg/l (stofdeeltjes of nevels) oraal: ATE = 500 mg/kg lichaamsgewicht M = 100 M = 10
▼M16
029-003-00-5 | nafteenzuur, koperzouten; kopernaftenaat | 215-657-0 | 1338-02-9 | Flam. Liq. 3 Acute Tox. 4 * Aquatic Acute 1 Aquatic Chronic 1 | H226 H302 H400 H410 | GHS02 GHS07 GHS09 Wng | H226 H302 H410
029-004-00-0 | kopersulfaat | 231-847-6 | 7758-98-7 | Acute Tox. 4 * Eye Irrit. 2 Skin Irrit. 2 Aquatic Acute 1 Aquatic Chronic 1 | H302 H319 H315 H400 H410 | GHS07 GHS09 Wng | H302 H319 H315 H410
029-005-00-6 | (tris(chloormetil)ftalocyaninato)koper(II), reactieprodukten met N-methylpiperazine en methoxyazijnzuur | 401-260-1 | — | Eye Irrit. 2 | H319 | GHS07 Wng | H319
029-006-00-1 | tris(octadec-9-enylammonium)-(trisulfonatoftalocyaninato)koper(II) | 403-210-4 | — | Eye Dam. 1 Aquatic Chronic 2 | H318 H411 | GHS05 GHS09 Dgr | H318 H411
029-007-00-7 | (trinatrium-(2-((3-(6-(2-chloor-5-sulfonato)anilino-4-(3-carboxypyridinio)-1,3,5-triazine-2-ylamino)-2-oxido-5-sulfonatofenylazo)fenylmethylazo)-4-sulfonatobenzoato)koper(3–))hydroxide | 404-670-9 | 89797-01-3 | Skin Sens. 1 | H317 | GHS07 Wng | H317 | | | G
029-008-00-2 | koper(II)methaansulfonaat | 405-400-2 | 54253-62-2 | Acute Tox. 4 * Eye Dam. 1 Aquatic Acute 1 Aquatic Chronic 1 | H302 H318 H400 H410 | GHS05 GHS07 GHS09 Dgr | H302 H318 H410
029-009-00-8 | ftalocyanine-N-[3-(diëthylamino)propyl]sulfonamide-kopercomplex | 413-650-9 | 93971-95-0 | Aquatic Chronic 3 | H412 | — | H412
029-010-00-3 | reactiemassa van verbindingen van (dodecakis(p-tolylthio)ftalocyaninato)koper(II) tot en met (hexadecakis(p-tolylthio)ftalocyaninato)koper(II) | 407-700-9 | 101408-30-4 | Skin Sens. 1 | H317 | GHS07 Wng | H317
029-011-00-9 | natrium[29H,31H-ftalocyaninato-(2–)-N 29,N 30,N 31,N 32]-((3-(N-methyl-N-(2-hydroxyethyl)amino)propyl)amino)sulfonyl-sulfonaat, kopercomplex | 412-730-0 | 150522-10-4 | Skin Corr. 1B | H314 | GHS05 Dgr | H314
029-012-00-4 | natrium-((N-(3-trimethylammoniopropyl)sulfamoyl)methylsulfonatoftalocyaninato)koper(II) | 407-340-2 | 124719-24-0 | Eye Dam. 1 | H318 | GHS05 Dgr | H318
029-013-00-X | trinatrium-(2-(α-(3-(4-chloor-6-(2-(2-(vinylsulfonyl)ethoxy)ethylamino)-1,3,5-triazine-2-ylamino)-2-oxido-5-sulfonatofenylazo)benzylideenhydrazino)-4-sulfonatobenzoato)koper(II) | 407-580-8 | 130201-51-3 | Eye Dam. 1 | H318 | GHS05 Dgr | H318
029-014-00-5 | reactiemassa van: 2,2'-[[cis-1,2-cyclohexaandiylbis(nitrilomethylideen)]bis[fenolaat]](2–)N,N',O,O'-kopercomplex; 2,2'-[[trans-1,2-cyclohexaandiylbis(nitrilomethylidyn)]bis[fenolaat]](2–)N,N',O,O'-kopercomplex | 419-610-7 | 171866-24-3 | STOT RE 2 * Aquatic Chronic 2 | H373** H411 | GHS08 GHS09 Wng | H373** H411
▼M29
029-015-00-0 | koperthiocyanaat | 214-183-1 | 1111-67-7 | Aquatic Acute 1 Aquatic Chronic 1 | H400 H410 | GHS09 Wng | H410 | EUH032 | M = 10 M = 10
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

