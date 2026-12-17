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
  "seconds": 14.2,
  "detail": "run by the remote factory executor at 53ed176683bd4a9ac3e83834e13741994228c9b4"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.3,
  "detail": "run by the remote factory executor at 53ed176683bd4a9ac3e83834e13741994228c9b4"
 }
]
```

## lk-2d3e61bf-926e-43b0-a6b8-cce3560a635f

- inputSha256: `1244335cff1940c92bd838a287646bb46dcce0c30e8088df585315f4d5d9eb1d`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-fbb004fdc46020524e617224 (context), eu-reach-regulation-1907-2006/p-b21c28c8e75ebf0f37dcfc9d (cited), eu-reach-regulation-1907-2006/p-d46b4cb1dd5127f2324400a5 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-2d3e61bf-926e-43b0-a6b8-cce3560a635f","kind":"obligation","title":"REACH Annex I 0.12 — alternative assessment methods","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-b21c28c8e75ebf0f37dcfc9d","quote":"Wanneer de in deze bijlage beschreven methoden niet geschikt zijn, worden in het chemischeveiligheidsrapport de gebruikte alternatieve methoden gedetailleerd beschreven en gemotiveerd."}],"actor":{"text":"Manufacturer or importer preparing an Annex I chemical safety report.","evidenceIds":["e1"]},"action":{"text":"Describe and justify alternative methods in detail in the chemical safety report where Annex I methods are unsuitable.","evidenceIds":["e1"]},"conditions":[{"text":"Annex I described methods are unsuitable.","evidenceIds":["e1"]}],"limitations":["Scientific adequacy of the alternative must be established separately.","Actual locator: Annex I, not the mechanical Art. 135 index label. Draft reading of archived Dutch consolidation of 22 June 2026; verify authentic text, amendments, scope, effective period and exceptions independently. No executable rule."]}
```

## lk-31f0c897-ff58-454a-a29a-9b26da1d0f73

- inputSha256: `654aa455dc9d64bc47ccb19dcd8dbb41a6f4a886e741432e0f183ad2a86ef3ef`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-0dcbd6b4cfd57498f8e06081 (context), eu-reach-regulation-1907-2006/p-14ad7ac1a1c34e22d10431d7 (cited), eu-reach-regulation-1907-2006/p-30dfeea3a813cb363dafde9a (context)

```json
{"schemaVersion":"1.1.0","id":"lk-31f0c897-ff58-454a-a29a-9b26da1d0f73","kind":"obligation","title":"REACH Annex I 5.1.1 — iterative exposure scenario refinement","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-14ad7ac1a1c34e22d10431d7","quote":"Indien de eerste veronderstellingen aanleiding geven tot een risicokarakterisering waaruit blijkt dat de gezondheid van de mens en het milieu onvoldoende beschermd zijn, dient een iteratief proces te worden uitgevoerd met een of meerdere gewijzigde factoren in de beoordeling van de gevaren of de blootstelling, opdat een voldoende beheersing kan worden aangetoond."},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-14ad7ac1a1c34e22d10431d7","quote":"Het uit de laatste herhaling voortgekomen blootstellingsscenario (een definitief blootstellingsscenario) wordt in het chemischeveiligheidsrapport opgenomen en overeenkomstig artikel 31 aan het veiligheidsinformatieblad gehecht."}],"actor":{"text":"Actor developing exposure scenarios under Annex I.","evidenceIds":["e1","e2"]},"action":{"text":"Iteratively refine hazard or exposure assessment where initial assumptions show inadequate protection until adequate control can be demonstrated; record final scenario in the report and attach to SDS in accordance with Article 31.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Initial risk characterisation indicates inadequate protection.","evidenceIds":["e1","e2"]}],"limitations":["Adequate control must be demonstrated scientifically; software cannot presume it from iteration or document presence alone.","Actual locator: Annex I, not the mechanical Art. 135 index label. Draft reading of archived Dutch consolidation of 22 June 2026; verify authentic text, amendments, scope, effective period and exceptions independently. No executable rule."]}
```

## lk-37c3a925-a4ce-4d85-8fd5-b868b4d60f42

- inputSha256: `63aa60e6910391521b0464bdc9b0e2c9cd30f5eb851ccaf02b64d398622211c9`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-e5706d0bfe348e5a5244b827 (context), eu-reach-regulation-1907-2006/p-c733dd35db34ed2709381612 (cited), eu-reach-regulation-1907-2006/p-8144c1f9b20fe2bbb09dc41a (context)

```json
{"schemaVersion":"1.1.0","id":"lk-37c3a925-a4ce-4d85-8fd5-b868b4d60f42","kind":"obligation","title":"REACH Annex VI 3.7 — discouraged uses and reasons","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-c733dd35db34ed2709381612","quote":"Indien van toepassing, een vermelding van het gebruik dat door de registrant wordt ontraden en de redenen waarom dit gebeurt (d.w.z. niet wettelijk verplichte aanbevelingen van de leverancier). Dit behoeft geen volledige lijst te zijn."}],"actor":{"text":"Registrant preparing manufacture and use information.","evidenceIds":["e1"]},"action":{"text":"State uses advised against and reasons where applicable.","evidenceIds":["e1"]},"conditions":[{"text":"Uses advised against by registrant.","evidenceIds":["e1"]}],"limitations":["Distinguish supplier recommendations from legally prohibited uses; the list need not be exhaustive.","Actual locator: annex identified in title, not mechanical Art. 135 index label. Draft reading of archived Dutch consolidation of 22 June 2026; verify authentic text, amendments, scope, effective period and exceptions independently. No executable rule."]}
```

## lk-3e0725ae-c076-4f4f-9f22-2e5e132e8ad9

- inputSha256: `afdbbe0423aec5bf554914ca20087175b1173a5ee4bee072486792b2911341d9`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-1f9ca6135d6a47338bcd7307 (context), eu-reach-regulation-1907-2006/p-700382226daea5470fd766e2 (cited), eu-reach-regulation-1907-2006/p-b43973f68b89029af8c49f7b (context)

```json
{"schemaVersion":"1.1.0","id":"lk-3e0725ae-c076-4f4f-9f22-2e5e132e8ad9","kind":"exception","title":"REACH Annex IX 8.4.5 — germ-cell genotoxicity study adaptation","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-700382226daea5470fd766e2","quote":"Het onderzoek hoeft niet te worden uitgevoerd als er duidelijk bewijs is dat noch de stof, noch de metabolieten ervan de geslachtscellen bereiken."}],"actor":{"text":"Registrant assessing Annex IX 8.4.5 germ-cell genotoxicity study requirements.","evidenceIds":["e1"]},"action":{"text":"May omit the study where clear evidence demonstrates neither the substance nor its metabolites reach germ cells.","evidenceIds":["e1"]},"conditions":[{"text":"Annex IX 8.4.5 applies; clear evidence of absence of germ-cell exposure to substance and metabolites.","evidenceIds":["e1"]}],"limitations":["Do not infer absence of exposure from missing data; the evidence requires specialist assessment.","Actual locator: annex identified in title, not mechanical Art. 135 index label. Draft reading of archived Dutch consolidation of 22 June 2026; verify authentic text, amendments, scope, effective period and exceptions independently. No executable rule."]}
```

## lk-42fef245-bc74-4d86-b9b0-24148f6e7831

- inputSha256: `2f25c2e04aa2ca7eb60330f0610ee8f1ff4f3572b564fbfce5b6b8026f075725`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-92fedb2b5be912396f13b1cd (context), eu-reach-regulation-1907-2006/p-3c336f76d9f425152dc4d20b (cited), eu-reach-regulation-1907-2006/p-fbb004fdc46020524e617224 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-42fef245-bc74-4d86-b9b0-24148f6e7831","kind":"obligation","title":"REACH Annex I 0.2 — competent chemical safety assessors","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-3c336f76d9f425152dc4d20b","quote":"De chemischeveiligheidsbeoordeling wordt opgesteld door een of meerdere bevoegde personen die over de nodige ervaring beschikken en de juiste opleiding, waaronder opfriscursussen, hebben genoten."}],"actor":{"text":"Manufacturer or importer required to prepare an Annex I chemical safety assessment.","evidenceIds":["e1"]},"action":{"text":"Ensure the assessment is prepared by one or more competent persons with necessary experience and appropriate training, including refresher courses.","evidenceIds":["e1"]},"conditions":[{"text":"Chemical safety assessment required.","evidenceIds":["e1"]}],"limitations":["No particular qualification or training frequency is specified in this passage.","Actual locator: Annex I, not the mechanical Art. 135 index label. Draft reading of archived Dutch consolidation of 22 June 2026; verify authentic text, amendments, scope, effective period and exceptions independently. No executable rule."]}
```

## lk-4ea5f6b3-2d12-4ca2-ac8c-82f142d2adf7

- inputSha256: `788f7dfb250db0e2c1846d4b7ab5c29a353742cb43bc293f8b1016ca09990aad`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-d71506be484c3e8124b2382f (context), eu-reach-regulation-1907-2006/p-e520974aedb1bdbbfd02197a (cited), eu-reach-regulation-1907-2006/p-4d14e1ce149b75435d1f1fdd (context)

```json
{"schemaVersion":"1.1.0","id":"lk-4ea5f6b3-2d12-4ca2-ac8c-82f142d2adf7","kind":"obligation","title":"REACH Annex VI — identifying registered nanoform information","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-e520974aedb1bdbbfd02197a","quote":"De informatie moet zodanig worden gerapporteerd dat duidelijk is welke informatie in de gezamenlijke registratie betrekking heeft op welke nanovorm van de stof."}],"actor":{"text":"Registrant reporting information for a jointly registered substance with nanoforms.","evidenceIds":["e1"]},"action":{"text":"Make clear which information relates to which nanoform.","evidenceIds":["e1"]},"conditions":[{"text":"Joint registration contains information relating to nanoforms.","evidenceIds":["e1"]}],"limitations":["Annex VI introductory provisions; check scientific justification, characterisation requirements and rules for grouping nanoforms.","Draft reading of the archived Dutch consolidation of 22 June 2026. Verify authentic publication, amendments, effective period, scope and exceptions independently. Empty arrays do not establish absence of conditions or exceptions. No executable rule."]}
```

## lk-5d14c9ec-04f7-4e16-904a-a7f5e2a53a01

- inputSha256: `9a91ec56d63cfba0ee1de0f25281aaf5808a8982ac31459a927f6ae16f53df8a`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-14ad7ac1a1c34e22d10431d7 (context), eu-reach-regulation-1907-2006/p-30dfeea3a813cb363dafde9a (cited), eu-reach-regulation-1907-2006/p-81ae187bbd7667c7a7834308 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-5d14c9ec-04f7-4e16-904a-a7f5e2a53a01","kind":"obligation","title":"REACH Annex I 5.2.2 — life-cycle emissions estimation","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-30dfeea3a813cb363dafde9a","quote":"Voor het ramen van de emissie worden alle emissies meegerekend die tijdens alle relevante onderdelen van de levenscyclus van de stof voortkomen uit de vervaardiging en alle vormen van geïdentificeerd gebruik."},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-30dfeea3a813cb363dafde9a","quote":"Bij de schatting van de emissie wordt ervan uitgegaan dat de in het blootstellingsscenario beschreven risicobeheersmaatregelen en operationele omstandigheden zijn toegepast."}],"actor":{"text":"Actor estimating emissions for an Annex I exposure assessment.","evidenceIds":["e1","e2"]},"action":{"text":"Include emissions from manufacture and identified uses over all relevant life-cycle stages, assuming the scenario's operational conditions and risk-management measures are applied.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Emission estimation as part of the relevant chemical safety assessment.","evidenceIds":["e1","e2"]}],"limitations":["Annex I 5.2.2; check specific waste, article-life and nanoform provisions. Not an independent company-wide emissions reporting obligation.","Draft reading of the archived Dutch consolidation of 22 June 2026. Verify authentic publication, amendments, effective period, scope and exceptions independently. Empty arrays do not establish absence of conditions or exceptions. No executable rule."]}
```

## lk-6373d90b-1e52-4597-8abe-31dd210da2b8

- inputSha256: `ddc1a8a51d1cce713d8603da981696af2f29e182405c6f3d85340cff9d9b84df`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-c733dd35db34ed2709381612 (context), eu-reach-regulation-1907-2006/p-8144c1f9b20fe2bbb09dc41a (cited), eu-reach-regulation-1907-2006/p-b68723e2c25864d4bc1e78f1 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-6373d90b-1e52-4597-8abe-31dd210da2b8","kind":"obligation","title":"REACH Annex VI section 5 — safe use guidance consistency","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-8144c1f9b20fe2bbb09dc41a","quote":"Deze informatie dient in overeenstemming te zijn met de informatie in het veiligheidsinformatieblad, wanneer een dergelijk veiligheidsinformatieblad krachtens artikel 31 verplicht is."}],"actor":{"text":"Registrant preparing Annex VI safe-use guidance.","evidenceIds":["e1"]},"action":{"text":"Ensure safe-use guidance is consistent with the safety data sheet where Article 31 requires one.","evidenceIds":["e1"]},"conditions":[{"text":"SDS required under Article 31.","evidenceIds":["e1"]}],"limitations":["Read section 5 in full; consistency does not establish the adequacy of the actual safety measures.","Actual locator: annex identified in title, not mechanical Art. 135 index label. Draft reading of archived Dutch consolidation of 22 June 2026; verify authentic text, amendments, scope, effective period and exceptions independently. No executable rule."]}
```

## lk-7e2a35bb-15ad-4765-b1fc-7e623d2b7982

- inputSha256: `846a188fb19edb69f78278b0c76105e71615981aef15202d9ab6acc2f7952363`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-f70ae24a028600ad653da807 (context), eu-reach-regulation-1907-2006/p-3ec749a88913f5e916cc4931 (cited), eu-reach-regulation-1907-2006/p-22effee79d7a8e7c373f698f (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7e2a35bb-15ad-4765-b1fc-7e623d2b7982","kind":"reference","title":"REACH Annex II safety data sheet requirements","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-3ec749a88913f5e916cc4931","quote":"VOORSCHRIFTEN VOOR DE SAMENSTELLING VAN VEILIGHEIDSINFORMATIEBLADEN"}],"actor":{"text":"Actor locating safety data sheet requirements","evidenceIds":["e1"]},"action":{"text":"Locate the requirements for compiling safety data sheets in the annex identified by this heading; the heading alone does not establish a substantive duty.","evidenceIds":["e1"]},"limitations":["Navigational or source-context reference only; not a standalone executable legal obligation. Check the operative text and applicable version.","Check the current consolidated REACH text and precise supply-chain role and exemptions. No executable rule."]}
```

## lk-841b613f-1821-4320-8aba-2a6f4f0e2a36

- inputSha256: `a891363dde9b7d67127a559660f7824527d85374d0adbbb51ebb9ebb4b944ce0`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-dede98c3056100e460ae1afa (context), eu-reach-regulation-1907-2006/p-939719c836acafbb0f91108a (cited), eu-reach-regulation-1907-2006/p-1f9ca6135d6a47338bcd7307 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-841b613f-1821-4320-8aba-2a6f4f0e2a36","kind":"obligation","title":"REACH Annex IX — justify proposed standard-information adaptations","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-939719c836acafbb0f91108a","quote":"Indien wordt voldaan aan de voorwaarden waaronder krachtens kolom 2 van deze bijlage aanpassing mag worden voorgesteld, dient de registrant in de desbetreffende rubrieken van het registratiedossier duidelijk te vermelden dat dit het geval is en welke de redenen voor elk voorstel tot aanpassing zijn."}],"actor":{"text":"Registrant proposing an Annex IX column 2 adaptation.","evidenceIds":["e1"]},"action":{"text":"Clearly record satisfaction of the applicable conditions and reasons for each proposed adaptation in the relevant dossier sections.","evidenceIds":["e1"]},"conditions":[{"text":"Annex IX column 2 adaptation proposed.","evidenceIds":["e1"]}],"limitations":["Distinguish a proposed adaptation from an accepted adaptation. Verify all endpoint-specific conditions.","Actual locator: annex identified in title, not mechanical Art. 135 index label. Draft reading of archived Dutch consolidation of 22 June 2026; verify authentic text, amendments, scope, effective period and exceptions independently. No executable rule."]}
```

## lk-930a5d87-4987-4e31-b467-3be4352cde96

- inputSha256: `ecdcb9c035da5742ca26639a547b47c7d41503f9efc7cf027329eaa900eee8ca`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-3fedf88ea9421417e85d8bb9 (context), eu-reach-regulation-1907-2006/p-296eff7ee8ef4f3eb03a5fcb (cited), eu-reach-regulation-1907-2006/p-4794b072f761890c8e3fc02b (context)

```json
{"schemaVersion":"1.1.0","id":"lk-930a5d87-4987-4e31-b467-3be4352cde96","kind":"obligation","title":"REACH Annex II 11.1.9 — disclosure of missing or substitute toxicological data","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-296eff7ee8ef4f3eb03a5fcb","quote":"Wanneer er geen gegevens over de specifieke stof of het specifieke mengsel beschikbaar zijn, mogen in voorkomend geval gegevens over soortgelijke stoffen of mengsels worden gebruikt, op voorwaarde dat de relevante soortgelijke stof of het relevante soortgelijke mengsel is vermeld."},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-296eff7ee8ef4f3eb03a5fcb","quote":"Wanneer specifieke gegevens niet worden gebruikt, of wanneer er geen gegevens beschikbaar zijn, moet dat duidelijk worden vermeld."}],"actor":{"text":"Supplier compiling a safety data sheet under REACH Annex II.","evidenceIds":["e1","e2"]},"action":{"text":"Identify any similar substance or mixture used as a substitute data source, and clearly disclose when specific data are not used or unavailable.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Relevant specific data unavailable or not used.","evidenceIds":["e1","e2"]}],"limitations":["The adequacy of the similar-substance or mixture data requires scientific assessment.","Actual locator: Annex II, not the mechanical Art. 135 index label. Draft reading of archived Dutch consolidation of 22 June 2026; verify authentic text, amendments, scope, effective period and exceptions independently. No executable rule."]}
```

## lk-989a166e-9b18-49b6-9a9d-b0749b9fe442

- inputSha256: `323d737de80d06031812cc70dd5d14b300c209de3ef34719c07c537dbf566972`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-fbb004fdc46020524e617224 (context), eu-reach-regulation-1907-2006/p-b21c28c8e75ebf0f37dcfc9d (cited), eu-reach-regulation-1907-2006/p-d46b4cb1dd5127f2324400a5 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-989a166e-9b18-49b6-9a9d-b0749b9fe442","kind":"obligation","title":"REACH Annex I 0.9 — disclosure of information not required under Annex XI","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-b21c28c8e75ebf0f37dcfc9d","quote":"Wanneer informatie overeenkomstig bijlage XI niet noodzakelijk is, wordt dit feit in de desbetreffende rubriek van het chemischeveiligheidsrapport vermeld en wordt daarbij verwezen naar de motivering in het technisch dossier."},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-b21c28c8e75ebf0f37dcfc9d","quote":"Het feit dat geen informatie vereist is, wordt ook in het veiligheidsinformatieblad vermeld."}],"actor":{"text":"Manufacturer or importer preparing chemical safety documentation.","evidenceIds":["e1","e2"]},"action":{"text":"Record information not required under Annex XI in the relevant chemical safety report section with a reference to the technical dossier justification; also disclose that fact in the SDS.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Information is not required under Annex XI.","evidenceIds":["e1","e2"]}],"limitations":["Verify the adaptation basis; missing information is not equivalent to legally unnecessary information.","Actual locator: Annex I, not the mechanical Art. 135 index label. Draft reading of archived Dutch consolidation of 22 June 2026; verify authentic text, amendments, scope, effective period and exceptions independently. No executable rule."]}
```

## lk-99eb75a8-c2e5-4b67-8fb4-c9bbfb8ec423

- inputSha256: `1b84210e6bb6f07c9391c3e274a49abc9ed1840644b6da91799a5cbba76ee9e8`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-92fedb2b5be912396f13b1cd (context), eu-reach-regulation-1907-2006/p-3c336f76d9f425152dc4d20b (cited), eu-reach-regulation-1907-2006/p-fbb004fdc46020524e617224 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-99eb75a8-c2e5-4b67-8fb4-c9bbfb8ec423","kind":"obligation","title":"REACH Annex I 0.3 — scope of chemical safety assessment","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-3c336f76d9f425152dc4d20b","quote":"De chemischeveiligheidsbeoordeling van een fabrikant moet betrekking hebben op de vervaardiging van een stof en elk geïdentificeerd gebruik."},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-3c336f76d9f425152dc4d20b","quote":"De chemischeveiligheidsbeoordeling van een importeur moet betrekking hebben op elk geïdentificeerd gebruik."},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-3c336f76d9f425152dc4d20b","quote":"Bij de beoordeling moeten alle fasen van de levenscyclus van de stof die voortvloeien uit de vervaardiging en het geïdentificeerde gebruik, aan de orde komen."}],"actor":{"text":"Manufacturer or importer performing an Annex I chemical safety assessment.","evidenceIds":["e1","e2","e3"]},"action":{"text":"Cover manufacture and every identified use for manufacturers; every identified use for importers; address all lifecycle stages arising from manufacture and identified use.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Chemical safety assessment required.","evidenceIds":["e1","e2","e3"]}],"limitations":["Check Article 14 and Annex I exceptions and scope; not a universal obligation for all construction employers.","Actual locator: Annex I, not the mechanical Art. 135 index label. Draft reading of archived Dutch consolidation of 22 June 2026; verify authentic text, amendments, scope, effective period and exceptions independently. No executable rule."]}
```

## lk-a449d7dc-fb25-43f0-a74f-803a38326563

- inputSha256: `a40af485483d8312ca5bc21fc4a5718535485cf425b5651c8be345e94335cddd`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-f39ceeea96378d640f295354 (context), eu-reach-regulation-1907-2006/p-3fedf88ea9421417e85d8bb9 (cited), eu-reach-regulation-1907-2006/p-296eff7ee8ef4f3eb03a5fcb (context)

```json
{"schemaVersion":"1.1.0","id":"lk-a449d7dc-fb25-43f0-a74f-803a38326563","kind":"obligation","title":"REACH Annex II 11.1.5 — exposure routes and effects","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-3fedf88ea9421417e85d8bb9","quote":"Verstrek informatie over waarschijnlijke blootstellingsrouten en de effecten van de stof of het mengsel via elke mogelijke blootstellingsroute: inslikken, inademen of contact met de huid of de ogen. Indien de gezondheidseffecten niet bekend zijn, moet dat worden vermeld."}],"actor":{"text":"Supplier compiling a safety data sheet under REACH Annex II.","evidenceIds":["e1"]},"action":{"text":"Describe likely exposure routes and effects for ingestion, inhalation, skin and eye contact; explicitly state unknown health effects.","evidenceIds":["e1"]},"limitations":["Product-specific information is necessary. A declaration of unknown effects is not proof of safety.","Actual locator: Annex II, not the mechanical Art. 135 index label. Draft reading of archived Dutch consolidation of 22 June 2026; verify authentic text, amendments, scope, effective period and exceptions independently. No executable rule."]}
```

## lk-a7dc89ef-026d-48d0-8a53-11e318b41cb2

- inputSha256: `6273745ee0ea98de356da6d5e649e891492ab6eb5f95ec06d79cf4e06ebfd0c0`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-14ad7ac1a1c34e22d10431d7 (context), eu-reach-regulation-1907-2006/p-30dfeea3a813cb363dafde9a (cited), eu-reach-regulation-1907-2006/p-81ae187bbd7667c7a7834308 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-a7dc89ef-026d-48d0-8a53-11e318b41cb2","kind":"obligation","title":"REACH Annex I 5.2.1 — exposure estimation in chemical safety reports","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-30dfeea3a813cb363dafde9a","quote":"De blootstelling wordt voor elk ontwikkeld blootstellingsscenario geraamd en in de desbetreffende rubriek van het chemischeveiligheidsrapport vermeld, en wordt indien vereist in een bijlage bij het veiligheidsinformatieblad samengevat overeenkomstig artikel 31."}],"actor":{"text":"Actor preparing a chemical safety report and exposure scenarios under Annex I.","evidenceIds":["e1"]},"action":{"text":"Estimate exposure for each developed scenario and record it in the chemical safety report; summarise it in the safety data sheet annex when required.","evidenceIds":["e1"]},"conditions":[{"text":"A developed exposure scenario; safety data sheet annex only if required under Article 31.","evidenceIds":["e1"]}],"limitations":["Annex I, not Article 135 despite the navigation label. Check the report trigger and the rest of section 5.","Draft reading of the archived Dutch consolidation of 22 June 2026. Verify authentic publication, amendments, effective period, scope and exceptions independently. Empty arrays do not establish absence of conditions or exceptions. No executable rule."]}
```

## lk-a9d74e8c-c177-4566-aeaf-6b3530f52519

- inputSha256: `0a1890c1992e0fe4d245965e8c99cab6529fb5eaf002b28664a51d292c0a2a73`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-c1a584ed9b53ed62571869c0 (context), eu-reach-regulation-1907-2006/p-840b099488d048cd20f0b759 (cited), eu-reach-regulation-1907-2006/p-f023f1676a2ab41d870ea666 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-a9d74e8c-c177-4566-aeaf-6b3530f52519","kind":"obligation","title":"REACH Annex I 1.1.2 — unavailable quantitative dose-response relationship","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-840b099488d048cd20f0b759","quote":"Wanneer het niet mogelijk is de kwantitatieve relatie tussen dosis (concentratie) en respons (effect) te bepalen, moet dit worden gemotiveerd en moet een semi-kwantitatieve of kwalitatieve analyse worden opgenomen."}],"actor":{"text":"Actor assessing non-human information in an Annex I human-health hazard assessment.","evidenceIds":["e1"]},"action":{"text":"Justify inability to determine a quantitative dose-response relationship and provide a semi-quantitative or qualitative analysis.","evidenceIds":["e1"]},"conditions":[{"text":"Quantitative dose-response relationship cannot be determined.","evidenceIds":["e1"]}],"limitations":["Assess the scientific appropriateness of the alternative analysis; no numeric threshold is inferred.","Actual locator: Annex I, not the mechanical Art. 135 index label. Draft reading of archived Dutch consolidation of 22 June 2026; verify authentic text, amendments, scope, effective period and exceptions independently. No executable rule."]}
```

## lk-b65f4841-e07b-4e31-b68d-afc9867a4c31

- inputSha256: `5cd5c6d97d8c5681705667354dda97c253aa5e4004dc962e1bda53a091429d4f`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-e5706d0bfe348e5a5244b827 (context), eu-reach-regulation-1907-2006/p-c733dd35db34ed2709381612 (cited), eu-reach-regulation-1907-2006/p-8144c1f9b20fe2bbb09dc41a (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b65f4841-e07b-4e31-b68d-afc9867a4c31","kind":"obligation","title":"REACH Annex VI 4.1 — explanation of unclassified hazard classes","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-c733dd35db34ed2709381612","quote":"Voorts moeten voor elke vermelding de redenen worden vermeld waarom geen indeling voor een gevarenklasse of onderverdeling daarvan wordt gegeven (bijvoorbeeld als gegevens ontbreken, niet overtuigend zijn, of wel overtuigend zijn maar onvoldoende zijn om een indeling op te baseren)."}],"actor":{"text":"Registrant preparing classification and labelling information.","evidenceIds":["e1"]},"action":{"text":"Explain why no classification is given for a hazard class or subdivision in each relevant entry.","evidenceIds":["e1"]},"conditions":[{"text":"No classification provided for relevant hazard class or subdivision.","evidenceIds":["e1"]}],"limitations":["Distinguish lack of data, inconclusive data and data insufficient for classification. Do not equate absence of classification with absence of hazard.","Actual locator: annex identified in title, not mechanical Art. 135 index label. Draft reading of archived Dutch consolidation of 22 June 2026; verify authentic text, amendments, scope, effective period and exceptions independently. No executable rule."]}
```

## lk-b734973a-447d-4c54-8dcb-d521d528db89

- inputSha256: `7a2609989b67ca71ac103b17392bd656d655dc7af5e70d4fd2178b9701312946`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-dede98c3056100e460ae1afa (context), eu-reach-regulation-1907-2006/p-939719c836acafbb0f91108a (cited), eu-reach-regulation-1907-2006/p-1f9ca6135d6a47338bcd7307 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b734973a-447d-4c54-8dcb-d521d528db89","kind":"obligation","title":"REACH Annex IX — evaluate existing information before new testing","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-939719c836acafbb0f91108a","quote":"Voordat er nieuwe testen worden uitgevoerd om de in deze bijlage vermelde eigenschappen te bepalen, moeten alle beschikbare in-vitro gegevens, in-vivo gegevens, historische gegevens betreffende de mens, gegevens van geldige (Q)SAR's en gegevens van structureel verwante stoffen („read-across”-aanpak) worden beoordeeld."}],"actor":{"text":"Registrant planning new tests for Annex IX properties.","evidenceIds":["e1"]},"action":{"text":"Evaluate all available specified existing information before new testing.","evidenceIds":["e1"]},"conditions":[{"text":"New testing for Annex IX properties contemplated.","evidenceIds":["e1"]}],"limitations":["Check test-proposal approval obligations and Article 25; this is not a blanket exemption from testing.","Actual locator: annex identified in title, not mechanical Art. 135 index label. Draft reading of archived Dutch consolidation of 22 June 2026; verify authentic text, amendments, scope, effective period and exceptions independently. No executable rule."]}
```

## lk-bf901166-bfe3-48e5-9a30-694353c8a615

- inputSha256: `f061f806d68007cd695f8749c3ae825fcc6a7c9494184688c0faa6c8575c8587`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-68ffa760aeb7c1c0ef487b7f (context), eu-reach-regulation-1907-2006/p-0dcbd6b4cfd57498f8e06081 (cited), eu-reach-regulation-1907-2006/p-14ad7ac1a1c34e22d10431d7 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-bf901166-bfe3-48e5-9a30-694353c8a615","kind":"obligation","title":"REACH Annex I 4.0.2 — PBT and vPvB assessment reporting","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-0dcbd6b4cfd57498f8e06081","quote":"De PBT- en zPzB-beoordeling omvat de volgende twee stappen, die duidelijk als zodanig in deel B, punt 8, van het chemischeveiligheidsrapport worden vermeld."},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-0dcbd6b4cfd57498f8e06081","quote":"vergelijking met de criteria;"},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-0dcbd6b4cfd57498f8e06081","quote":"karakterisering van de emissie."},{"id":"e4","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-0dcbd6b4cfd57498f8e06081","quote":"De beoordeling wordt tevens samengevat in rubriek 12 van het veiligheidsinformatieblad."}],"actor":{"text":"Actor preparing an Annex I PBT/vPvB assessment.","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"Identify the criteria-comparison and emission-characterisation steps in Part B section 8 of the chemical safety report and summarise the assessment in SDS section 12.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"PBT/vPvB assessment under Annex I.","evidenceIds":["e1","e2","e3","e4"]}],"limitations":["Read section 4.2 for the condition triggering emission characterisation. This proposition does not classify any specific substance.","Actual locator: Annex I, not the mechanical Art. 135 index label. Draft reading of archived Dutch consolidation of 22 June 2026; verify authentic text, amendments, scope, effective period and exceptions independently. No executable rule."]}
```

## lk-c32aff15-706e-4435-97e2-85a03424a8bb

- inputSha256: `d9fee444649a6a4f22e8cb08f6e89031a94fb7270d1253bd82b63fc060307e92`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-ed4bf9216d9c5365b9f37521 (context), eu-reach-regulation-1907-2006/p-8703571373963c5e50a73403 (cited), eu-reach-regulation-1907-2006/p-847365c0b6b7cf4bcbbe2c88 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-c32aff15-706e-4435-97e2-85a03424a8bb","kind":"obligation","title":"REACH Annex II 0.2.3 — competent safety data sheet author","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-8703571373963c5e50a73403","quote":"Het veiligheidsinformatieblad moet worden opgesteld door een bevoegde persoon, die rekening houdt met de specifieke behoeften en kennis van het gebruikerspubliek, voor zover die bekend zijn."},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-8703571373963c5e50a73403","quote":"Leveranciers van stoffen en mengsels moeten ervoor zorgen dat die bevoegde personen de juiste opleiding, en ook bijscholing, krijgen."}],"actor":{"text":"Supplier and competent person compiling a safety data sheet.","evidenceIds":["e1","e2"]},"action":{"text":"Ensure the sheet is compiled by a competent person taking account of known audience needs and knowledge, and ensure appropriate initial and continuing training.","evidenceIds":["e1","e2"]},"limitations":["No specific qualification or training duration is prescribed by this passage.","Actual locator: Annex II, not the mechanical Art. 135 index label. Draft reading of archived Dutch consolidation of 22 June 2026; verify authentic text, amendments, scope, effective period and exceptions independently. No executable rule."]}
```

## lk-c32ed4b8-8be3-4f4e-9af0-069be37cf94a

- inputSha256: `f8413a5a295180da93a741794f514fd6b57397f17f76883f4c3fab9dbd13e8a3`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-4d14e1ce149b75435d1f1fdd (context), eu-reach-regulation-1907-2006/p-8f7973d9fab3b6112ac80e57 (cited), eu-reach-regulation-1907-2006/p-6543d5bc5933b914f2900337 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-c32ed4b8-8be3-4f4e-9af0-069be37cf94a","kind":"obligation","title":"REACH Annex VI note 2 — confidentiality justification","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-8f7973d9fab3b6112ac80e57","quote":"Het is mogelijk dat de registrant wil verklaren dat bepaalde in het registratiedossier ingediende informatie commercieel gevoelig is en dat de verspreiding ervan hem uit commercieel oogpunt schade zou kunnen berokkenen."},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-8f7973d9fab3b6112ac80e57","quote":"Indien dit het geval is, dient hij een lijst hiervan te verstrekken en een motivering in te dienen."}],"actor":{"text":"Registrant asserting commercial sensitivity of information in a registration dossier.","evidenceIds":["e1","e2"]},"action":{"text":"Provide a list of the relevant commercially sensitive information and submit justification.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Confidentiality assertion based on potential commercial harm.","evidenceIds":["e1","e2"]}],"limitations":["This is a documentation requirement, not an assurance of confidentiality; read Articles 118 and 119.","Actual locator: annex identified in title, not mechanical Art. 135 index label. Draft reading of archived Dutch consolidation of 22 June 2026; verify authentic text, amendments, scope, effective period and exceptions independently. No executable rule."]}
```

## lk-d62c79b0-24b6-445d-a5fc-c5dc29f37983

- inputSha256: `6b6272ac6999954e7d2b05898bc4fef82eafff618f4247615b4c77e8852d0576`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-d46b4cb1dd5127f2324400a5 (context), eu-reach-regulation-1907-2006/p-c1a584ed9b53ed62571869c0 (cited), eu-reach-regulation-1907-2006/p-840b099488d048cd20f0b759 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-d62c79b0-24b6-445d-a5fc-c5dc29f37983","kind":"obligation","title":"REACH Annex I 1.0.5 — missing human hazard information","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-c1a584ed9b53ed62571869c0","quote":"Voor effecten waarover geen relevante informatie beschikbaar is, wordt in de desbetreffende rubriek de zin „Deze informatie is niet beschikbaar.” vermeld."},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-c1a584ed9b53ed62571869c0","quote":"De motivering, met een verwijzing naar eventueel verricht literatuuronderzoek, wordt opgenomen in het technisch dossier."}],"actor":{"text":"Actor conducting an Annex I human-health hazard assessment.","evidenceIds":["e1","e2"]},"action":{"text":"Explicitly state that relevant information is unavailable for affected endpoints and include justification in the technical dossier, referencing any literature search performed.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Relevant information on an effect unavailable.","evidenceIds":["e1","e2"]}],"limitations":["Unavailable information is not evidence that an effect does not occur.","Actual locator: Annex I, not the mechanical Art. 135 index label. Draft reading of archived Dutch consolidation of 22 June 2026; verify authentic text, amendments, scope, effective period and exceptions independently. No executable rule."]}
```

## lk-e7a14c51-dfc6-41f2-b448-2107f4e018b2

- inputSha256: `16a788cabc68763542ade8aedc57d45c87296f6d24dfed54a2425346dffb8586`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-8f7973d9fab3b6112ac80e57 (context), eu-reach-regulation-1907-2006/p-6543d5bc5933b914f2900337 (cited), eu-reach-regulation-1907-2006/p-d13ec7d7480629f6cc4095b7 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-e7a14c51-dfc6-41f2-b448-2107f4e018b2","kind":"obligation","title":"REACH Annex VI section 2 — sufficient substance identification","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-6543d5bc5933b914f2900337","quote":"Voor elke stof moet de in deze rubriek vermelde informatie voldoende zijn om deze te kunnen identificeren en om de verschillende nanovormen te karakteriseren."},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-6543d5bc5933b914f2900337","quote":"Indien het technisch niet mogelijk is of uit wetenschappelijk oogpunt niet nodig lijkt informatie te verstrekken over een of meer onderdelen, dienen de redenen daarvoor duidelijk te worden vermeld."}],"actor":{"text":"Registrant preparing substance identification information.","evidenceIds":["e1","e2"]},"action":{"text":"Provide information sufficient to identify the substance and characterise its nanoforms; clearly state the reasons for any relevant technical impossibility or scientific lack of necessity.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Registration dossier under Annex VI.","evidenceIds":["e1","e2"]}],"limitations":["Identification and characterisation adequacy require scientific assessment; no blanket exemption from data provision.","Actual locator: annex identified in title, not mechanical Art. 135 index label. Draft reading of archived Dutch consolidation of 22 June 2026; verify authentic text, amendments, scope, effective period and exceptions independently. No executable rule."]}
```

## lk-f2aa3dc0-50f4-4a14-9ee5-332f1162bb48

- inputSha256: `c015a8bd959947986fc7061fcdf8d63d61d3685f50d702aa13147ee1c5e71347`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-09a73b5aed3876a33ebf00b5 (context), eu-reach-regulation-1907-2006/p-dede98c3056100e460ae1afa (cited), eu-reach-regulation-1907-2006/p-939719c836acafbb0f91108a (context)

```json
{"schemaVersion":"1.1.0","id":"lk-f2aa3dc0-50f4-4a14-9ee5-332f1162bb48","kind":"obligation","title":"REACH Annex IX — proposal and timetable for information requirements","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-dede98c3056100e460ae1afa","quote":"De registrant moet, overeenkomstig artikel 12, lid 1, onder d), een voorstel en een tijdschema indienen om te voldoen aan de informatievereisten van deze bijlage."}],"actor":{"text":"Registrant subject to Annex IX under Article 12(1)(d).","evidenceIds":["e1"]},"action":{"text":"Submit a proposal and timetable to satisfy Annex IX information requirements.","evidenceIds":["e1"]},"conditions":[{"text":"Annex IX applies under Article 12(1)(d).","evidenceIds":["e1"]}],"limitations":["Verify tonnage and applicability, Article 40 evaluation and any permitted adaptations; this is not authority to begin vertebrate tests without required approval.","Actual locator: annex identified in title, not mechanical Art. 135 index label. Draft reading of archived Dutch consolidation of 22 June 2026; verify authentic text, amendments, scope, effective period and exceptions independently. No executable rule."]}
```

## lk-f49d3d8e-6cc7-46c1-8d86-b1d098b8d321

- inputSha256: `d355cd463f4b4e15871c8d404ed1a45810718b0b47aad3eee09fb80bacdb8332`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-296eff7ee8ef4f3eb03a5fcb (context), eu-reach-regulation-1907-2006/p-4794b072f761890c8e3fc02b (cited), eu-reach-regulation-1907-2006/p-a4ae69ab529365ecac9676c7 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-f49d3d8e-6cc7-46c1-8d86-b1d098b8d321","kind":"obligation","title":"REACH Annex II section 12 — experimental ecological data priority","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-4794b072f761890c8e3fc02b","quote":"Wanneer betrouwbare en relevante experimentele gegevens beschikbaar zijn, moeten die worden vermeld en gaan zij voor op informatie uit modellen."}],"actor":{"text":"Supplier compiling a safety data sheet under REACH Annex II.","evidenceIds":["e1"]},"action":{"text":"State reliable relevant experimental ecological data when available, giving them precedence over model information.","evidenceIds":["e1"]},"conditions":[{"text":"Reliable and relevant experimental data available.","evidenceIds":["e1"]}],"limitations":["This priority is stated for SDS ecological information; do not generalise it to every evidentiary context.","Actual locator: Annex II, not the mechanical Art. 135 index label. Draft reading of archived Dutch consolidation of 22 June 2026; verify authentic text, amendments, scope, effective period and exceptions independently. No executable rule."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### eu-reach-regulation-1907-2006 p-fbb004fdc46020524e617224 (context by lk-2d3e61bf-926e-43b0-a6b8-cce3560a635f, lk-42fef245-bc74-4d86-b9b0-24148f6e7831, lk-989a166e-9b18-49b6-9a9d-b0749b9fe442, lk-99eb75a8-c2e5-4b67-8fb4-c9bbfb8ec423)

```text
2.
een beoordeling van de gevaren van fysisch-chemische eigenschappen voor de gezondheid van de mens;
3.
een beoordeling van de gevaren voor het milieu;
4.
een PBT- en zPzB-beoordeling.
0.6.2. Overeenkomstig de hoofdstukken 5 en 6 van deze bijlage omvat de chemischeveiligheidsbeoordeling in de in punt 0.6.3 bedoelde gevallen ook de volgende stappen 5 en 6:
5.
een beoordeling van de blootstelling
5.1.
de opstelling van blootstellingsscenario's (of de vaststelling van passende gebruiks- en blootstellingscategorieën, indien opportuun);
5.2.
het schatten van de blootstelling;
6.
een risicokarakterisering.
▼M51
0.6.3. Indien de fabrikant of importeur op grond van de stappen 1 tot en met 4 concludeert dat de stof of, in voorkomend geval, nanovormen daarvan voldoet of voldoen aan de criteria voor een van de volgende gevarenklassen of -categorieën van bijlage I bij Verordening (EG) nr. 1272/2008 of als PBT of zPzB moet of moeten worden beschouwd, moet de chemischeveiligheidsbeoordeling overeenkomstig de hoofdstukken 5 en 6 van deze bijlage ook de stappen 5 en 6 omvatten:
a)
de gevarenklassen 2.1 tot en met 2.4, 2.6 en 2.7, 2.8 typen A en B, 2.9, 2.10, 2.12, 2.13 categorieën 1 en 2, 2.14 categorieën 1 en 2, en 2.15 typen A tot en met F;
b)
```

### eu-reach-regulation-1907-2006 p-b21c28c8e75ebf0f37dcfc9d (cited by lk-2d3e61bf-926e-43b0-a6b8-cce3560a635f, lk-989a166e-9b18-49b6-9a9d-b0749b9fe442)

```text
de gevarenklassen 3.1 tot en met 3.6, 3.7 schadelijke effecten op de seksuele functie en de vruchtbaarheid of de ontwikkeling, 3.8 andere effecten dan een narcotische werking, 3.9 en 3.10;
c)
gevarenklasse 4.1;
d)
gevarenklasse 5.1.
▼M10
0.6.4. Een samenvatting van alle relevante informatie die bij de behandeling van de bovengenoemde punten is gebruikt, wordt opgenomen in de desbetreffende rubriek van het chemischeveiligheidsrapport (zie hoofdstuk 7).
▼C1
0.7. Het belangrijkste onderdeel van het gedeelte van het chemischeveiligheidsrapport over de blootstelling is de beschrijving van de blootstellingsscenario's die van toepassing zijn bij vervaardiging door de fabrikant, bij eigen gebruik door de fabrikant of de importeur alsmede van de blootstellingsscenario's die de fabrikant of importeur aanbevelen voor het geïdentificeerde gebruik.
Een blootstellingsscenario is de reeks voorwaarden waarin wordt beschreven hoe de stof wordt vervaardigd of gedurende de levenscyclus wordt gebruikt en hoe de fabrikant of importeur de blootstelling van mens en milieu beheerst of downstreamgebruikers aanbeveelt deze te beheersen. Deze reeksen voorwaarden bevatten een beschrijving van zowel de risicobeheersmaatregelen als de operationele omstandigheden die de fabrikant of importeur heeft toegepast en die hij downstreamgebruikers aanbeveelt toe te passen.
Indien de stof in de handel wordt gebracht, worden de toepasselijke blootstellingsscenario's, met inbegrip van de risicobeheersmaatregelen en operationele omstandigheden, overeenkomstig bijlage II in een bijlage bij het veiligheidsinformatieblad vermeld.
0.8. Hoe gedetailleerd een blootstellingsscenario moet worden beschreven, zal per geval sterk verschillen en is afhankelijk van het gebruik van een stof, de gevaarlijke eigenschappen ervan en de hoeveelheid informatie waarover de fabrikant of importeur beschikt. In blootstellingsscenario's kunnen de passende risicobeheersmaatregelen voor verschillende afzonderlijke processen of gebruiksvormen van een stof worden beschreven. Een blootstellingsscenario kan zodoende een breed scala van processen of gebruiksvormen bestrijken. Naar blootstellingsscenario's die een groot aantal verschillende processen of gebruiken omvatten, kan worden verwezen onder de benaming blootstellingscategorieën. In het vervolg van deze bijlage I en bijlage II omvat de term „blootstellingsscenario” tevens eventuele blootstellingscategorieën.
0.9. Wanneer informatie overeenkomstig bijlage XI niet noodzakelijk is, wordt dit feit in de desbetreffende rubriek van het chemischeveiligheidsrapport vermeld en wordt daarbij verwezen naar de motivering in het technisch dossier. Het feit dat geen informatie vereist is, wordt ook in het veiligheidsinformatieblad vermeld.
0.10. De risico's die samenhangen met specifieke effecten, zoals de aantasting van de ozonlaag, het vermogen tot vorming van fotochemische ozon, sterke geuren en bederf, waarvoor de procedures van de punten 1 tot en met 6 niet uitvoerbaar zijn, worden per geval beoordeeld en de fabrikant of importeur geeft in het chemischeveiligheidsrapport een volledige beschrijving en motivering van deze beoordelingen en een samenvatting in het veiligheidsinformatieblad.
0.11. Bij de beoordeling van het risico dat verbonden is aan het gebruik van een of meerdere stoffen in een specifiek ►M3 mengsel ◄ (bijvoorbeeld een legering) wordt rekening gehouden met de wijze waarop de samenstellende stoffen in de chemische matrix zijn gebonden.
▼M51
0.11 bis. Indien de chemischeveiligheidsbeoordeling betrekking heeft op nanovormen, moet een passende meeteenheid voor de beoordeling en presentatie van de resultaten van de stappen 1 tot en met 6 van de in de punten 0.6.1 en 0.6.2 beschreven chemischeveiligheidsbeoordeling worden overwogen, en moet de motivering daarvan in het chemischeveiligheidsrapport worden vermeld en in het veiligheidsinformatieblad worden samengevat. De voorkeur gaat daarbij uit naar een presentatie met behulp van meerdere meeteenheden, waaronder een meeteenheid naar massa. Indien mogelijk, wordt een methode voor de onderlinge omrekening aangegeven.
▼C1
0.12. Wanneer de in deze bijlage beschreven methoden niet geschikt zijn, worden in het chemischeveiligheidsrapport de gebruikte alternatieve methoden gedetailleerd beschreven en gemotiveerd.
0.13. In deel A van het chemischeveiligheidsrapport wordt een verklaring opgenomen dat de in de desbetreffende blootstellingsscenario's voor het eigen gebruik van de fabrikant of importeur geschetste risicobeheersmaatregelen door de fabrikant of importeur worden toegepast en dat de blootstellingsscenario's voor het geïdentificeerde gebruik worden meegedeeld aan de distributeurs en downstreamgebruikers in het veiligheidsinformatieblad.
```

### eu-reach-regulation-1907-2006 p-d46b4cb1dd5127f2324400a5 (context by lk-2d3e61bf-926e-43b0-a6b8-cce3560a635f, lk-989a166e-9b18-49b6-9a9d-b0749b9fe442, lk-d62c79b0-24b6-445d-a5fc-c5dc29f37983)

```text
1. BEOORDELING VAN DE GEVAREN VOOR DE GEZONDHEID VAN DE MENS
1.0. Inleiding
▼M10
1.0.1. De beoordeling van de gevaren voor de gezondheid van de mens is bedoeld om de indeling van een stof overeenkomstig Verordening (EG) nr. 1272/2008 te bepalen en om de blootstellingsniveaus te bepalen die bij de blootstelling van de mens aan de stof niet mogen worden overschreden. Dit blootstellingsniveau wordt de afgeleide dosis zonder effect (derived no-effect level — DNEL) genoemd.
1.0.2. Bij de beoordeling van de gevaren voor de menselijke gezondheid wordt gekeken naar het toxicokinetisch profiel (met name absorptie, metabolisme, distributie en eliminatie) van de stof en van de volgende groepen van effecten:
1)
acute effecten zoals acute toxiciteit, irritatie en corrosiviteit;
2)
sensibilisering;
3)
toxiciteit bij herhaalde toediening, en
4)
CMR-effecten (kankerverwekkendheid, mutageniteit voor kiemcellen en voortplantingstoxiciteit).
Op basis van alle beschikbare informatie wordt indien nodig ook naar andere effecten gekeken.
▼C1
1.0.3. De beoordeling van de gevaren omvat de volgende vier stappen:
stap 1
:
evaluatie van andere informatie dan over de mens;
stap 2
```

### eu-reach-regulation-1907-2006 p-0dcbd6b4cfd57498f8e06081 (cited by lk-31f0c897-ff58-454a-a29a-9b26da1d0f73, lk-bf901166-bfe3-48e5-9a30-694353c8a615)

```text
4.0.1. De PBT- en zPzB-beoordeling is bedoeld om te bepalen of de stof aan de criteria in bijlage XIII voldoet en, indien dat het geval is, te bepalen wat de potentiële emissie van de stof is. Een beoordeling van de gevaren overeenkomstig de punten 1 en 3 van deze bijlage waarin alle effecten op lange termijn worden beschreven, en waarin de blootstelling van de mens en het milieu op lange termijn, wordt geraamd overeenkomstig punt 5 (Beoordeling van de blootstelling), stap 2 (Schatting van de blootstelling), kan niet met voldoende betrouwbaarheid worden uitgevoerd voor stoffen die aan de PBT- en zPzB-criteria van bijlage XIII voldoen. Derhalve is een aparte PBT- en zPzB-beoordeling nodig.
▼M51
4.0.2. De PBT- en zPzB-beoordeling omvat de volgende twee stappen, die duidelijk als zodanig in deel B, punt 8, van het chemischeveiligheidsrapport worden vermeld. De beoordeling moet ook betrekking hebben op alle nanovormen die onder de registratie vallen:
Stap 1
:
vergelijking met de criteria;
Stap 2
:
karakterisering van de emissie.
De beoordeling wordt tevens samengevat in rubriek 12 van het veiligheidsinformatieblad.
▼M10
4.1. Stap 1: Vergelijking met de criteria
Dit deel van de PBT- en zPzB-beoordeling omvat een vergelijking van de beschikbare informatie met de in bijlage XIII, sectie 1, vermelde criteria en een verklaring of de stof al dan niet aan deze criteria voldoet. De beoordeling wordt verricht overeenkomstig de in het inleidende gedeelte van bijlage XIII en in de secties 2 en 3 van die bijlage opgenomen bepalingen.
▼M51
4.2. Stap 2: Karakterisering van de emissie
Indien de stof aan de criteria voldoet, of indien zij in het registratiedossier als PBT of zPzB wordt beschouwd, moet een karakterisering van de emissie worden uitgevoerd, die de relevante delen van de in hoofdstuk 5 beschreven beoordeling van de blootstelling omvat. In het bijzonder omvat deze een schatting van de hoeveelheden van de stof die bij alle door de fabrikant of importeur uitgevoerde activiteiten en elk geïdentificeerd gebruik in de verschillende milieucompartimenten vrijkomen, en een bepaling van de te verwachten routen via welke de mens en het milieu aan de stof worden blootgesteld. De schatting moet ook betrekking hebben op alle nanovormen die onder de registratie vallen.
▼C1
5. BEOORDELING VAN DE BLOOTSTELLING
5.0. Inleiding
▼M51
```

### eu-reach-regulation-1907-2006 p-14ad7ac1a1c34e22d10431d7 (cited by lk-31f0c897-ff58-454a-a29a-9b26da1d0f73, lk-5d14c9ec-04f7-4e16-904a-a7f5e2a53a01, lk-a7dc89ef-026d-48d0-8a53-11e318b41cb2, lk-bf901166-bfe3-48e5-9a30-694353c8a615)

```text
De beoordeling van de blootstelling is bedoeld om een kwantitatieve en kwalitatieve schatting te maken van de dosis/concentratie van de stof waaraan mens en milieu worden of kunnen worden blootgesteld. Bij de beoordeling moeten alle fasen van de levenscyclus van de stof die voortvloeien uit de vervaardiging en het geïdentificeerde gebruik, aan de orde komen en alle blootstellingen bestrijken die verband kunnen houden met de in de punten 1 tot en met 4 beschreven gevaren. De beoordeling moet ook betrekking hebben op alle nanovormen die onder de registratie vallen. De beoordeling van de blootstelling omvat de volgende twee stappen, die duidelijk als zodanig in het chemischeveiligheidsrapport worden vermeld:
▼C1
stap 1
:
opstelling van blootstellingsscenario's of bepaling van relevant gebruik en blootstellingscategorieën;
stap 2
:
schatting van de blootstelling.
Indien vereist wordt het blootstellingsscenario tevens overeenkomstig artikel 31 in een bijlage bij het veiligheidsinformatieblad opgenomen.
5.1.
Stap 1
:
Ontwikkeling van blootstellingsscenario's
5.1.1. De in de punten 0.6 en 0.7 beschreven blootstellingsscenario's zullen worden ontwikkeld. Blootstellingsscenario's vormen de kern van de chemischeveiligheidsbeoordeling. De chemischeveiligheidsbeoordeling kan een iteratief proces zijn. De eerste beoordeling zal gebaseerd zijn op het vereiste minimum, alle beschikbare gegevens over de gevaren en de schatting van de blootstelling op basis van de eerste veronderstellingen omtrent de operationele omstandigheden en de risicobeheersmaatregelen (een voorlopig blootstellingsscenario). Indien de eerste veronderstellingen aanleiding geven tot een risicokarakterisering waaruit blijkt dat de gezondheid van de mens en het milieu onvoldoende beschermd zijn, dient een iteratief proces te worden uitgevoerd met een of meerdere gewijzigde factoren in de beoordeling van de gevaren of de blootstelling, opdat een voldoende beheersing kan worden aangetoond. Het is mogelijk dat voor de verfijning van de beoordeling van de gevaren aanvullende informatie over de gevaren moet worden ingewonnen. De verfijning van de beoordeling van de blootstelling kan geschieden door een passende wijziging van de operationele omstandigheden of risicobeheersmaatregelen in het blootstellingsscenario of een nauwkeuriger schatting van de blootstelling. Het uit de laatste herhaling voortgekomen blootstellingsscenario (een definitief blootstellingsscenario) wordt in het chemischeveiligheidsrapport opgenomen en overeenkomstig artikel 31 aan het veiligheidsinformatieblad gehecht.
Het definitieve blootstellingsscenario wordt in de desbetreffende rubriek van het chemischeveiligheidsrapport opgenomen en wordt in een bijlage bij het veiligheidsinformatieblad opgenomen, met een relevante korte titel waarin een beknopte algemene beschrijving wordt gegeven van het gebruik, in overeenstemming met bijlage VI, punt 3.5. Blootstellingsscenario's bestrijken elke vervaardiging in de Gemeenschap en elk geïdentificeerd gebruik.
Een blootstellingsscenario omvat met name, indien van toepassing, een beschrijving van:
Operationele omstandigheden
—
de betrokken processen, met inbegrip van de fysische vorm waarin de stof wordt vervaardigd, verwerkt en/of gebruikt;
—
```

### eu-reach-regulation-1907-2006 p-30dfeea3a813cb363dafde9a (cited by lk-31f0c897-ff58-454a-a29a-9b26da1d0f73, lk-5d14c9ec-04f7-4e16-904a-a7f5e2a53a01, lk-a7dc89ef-026d-48d0-8a53-11e318b41cb2)

```text
de activiteiten van werknemers in verband met de processen en de duur en frequentie van hun blootstelling aan de stof;
—
de activiteiten van consumenten en de duur en frequentie van hun blootstelling aan de stof;
—
de duur en frequentie van de emissie van de stof naar de verschillende milieucompartimenten en rioolwaterzuiveringsinstallaties en de verdunning in de ontvangende milieucompartimenten.
Risicobeheersmaatregelen
—
de risicobeheersmaatregelen om rechtstreekse en onrechtstreekse blootstelling van de mens (met inbegrip van werknemers en consumenten) en het milieu aan de stof te beperken of te voorkomen, en de verschillende milieucompartimenten;
—
de afvalbeheersmaatregelen om blootstelling van de mens en het milieu aan de stof te beperken of te voorkomen, bij de verwijdering en/of hergebruik van afval.
5.1.2. Wanneer een fabrikant, importeur of downstreamgebruiker een autorisatie voor een specifiek gebruik aanvraagt, behoeven de blootstellingsscenario's alleen voor dat gebruik en de eropvolgende fasen van de levenscyclus te worden ontwikkeld.
5.2.
Stap 2
:
Schatting van de blootstelling
5.2.1. De blootstelling wordt voor elk ontwikkeld blootstellingsscenario geraamd en in de desbetreffende rubriek van het chemischeveiligheidsrapport vermeld, en wordt indien vereist in een bijlage bij het veiligheidsinformatieblad samengevat overeenkomstig artikel 31. De schatting van de blootstelling bestaat uit drie onderdelen: 1. schatting van de emissie; 2. de beoordeling van het uiteindelijke chemische lot en routen; en 3. de schatting van de blootstellingsniveaus.
5.2.2. Voor het ramen van de emissie worden alle emissies meegerekend die tijdens alle relevante onderdelen van de levenscyclus van de stof voortkomen uit de vervaardiging en alle vormen van geïdentificeerd gebruik. De fasen in de levenscyclus die voortvloeien uit de vervaardiging van de stof bestrijken, indien relevant, de afvalfase. De fasen in de levenscyclus die voortvloeien uit de soorten geïdentificeerd gebruik bestrijken, in voorkomend geval, de economische levensduur van de voorwerpen en de afvalfase. Bij de schatting van de emissie wordt ervan uitgegaan dat de in het blootstellingsscenario beschreven risicobeheersmaatregelen en operationele omstandigheden zijn toegepast. ►M51 Indien er nanovormen onder de registratie vallen, moet bij de schatting van de emissie voor die vormen, in voorkomend geval, rekening worden gehouden met situaties waarin aan de voorwaarden van bijlage XI, punt 3.2, onder c), wordt voldaan. ◄
▼M51
5.2.3. Er dient een karakterisering van mogelijke afbraak-, omzettings- of reactieprocessen en een schatting van de verspreiding en het lot in het milieu te worden gemaakt.
Indien er nanovormen onder de registratie vallen, moet een karakterisering van de oplossingssnelheid, de deeltjesaggregatie, de agglomeratie en de veranderingen in de oppervlaktechemie van deeltjes worden opgenomen.
```

### eu-reach-regulation-1907-2006 p-e5706d0bfe348e5a5244b827 (context by lk-37c3a925-a4ce-4d85-8fd5-b868b4d60f42, lk-b65f4841-e07b-4e31-b68d-afc9867a4c31)

```text
2.3.6. Alle benodigde kwantitatieve analytische gegevens die specifiek zijn voor de identificatie van de stof, zoals chromatografische en titrimetrische gegevens, gegevens van de elementaire analyse of diffractiegegevens
2.3.7. Beschrijving van de analysemethoden of passende bibliografische referenties die nodig zijn om de stof te kunnen identificeren (met inbegrip van de identificatie en kwantificering van de bestanddelen en, indien van toepassing, de verontreinigingen en additieven ervan). De beschrijving bestaat uit de gevolgde experimentele protocollen en de relevante interpretatie van de in de punten 2.3.1 tot en met 2.3.6 gerapporteerde resultaten. Deze informatie moet voldoende zijn om de methoden te kunnen reproduceren.
▼M51
2.4. Karakterisering van nanovormen van een stof: Voor elk van de karakteriseringsparameters kan de verstrekte informatie van toepassing zijn op ofwel een afzonderlijke nanovorm, ofwel een verzameling van vergelijkbare nanovormen, mits de randen van de verzameling duidelijk worden gespecificeerd.
De in de punten 2.4.2 tot en met 2.4.5 bedoelde informatie wordt duidelijk toegewezen aan de verschillende, in punt 2.4.1 geïdentificeerde nanovormen of verzamelingen van vergelijkbare nanovormen.
2.4.1. Namen of andere aanduidingen van de nanovormen of verzamelingen van vergelijkbare nanovormen van de stof
2.4.2. Deeltjesgrootteverdeling naar aantal met vermelding van het aandeel samenstellende deeltjes binnen het bereik van 1 tot 100 nm in het totale aantal deeltjes
2.4.3. Beschrijving van functionalisering of behandeling van oppervlakken, en identificatie van elk agens, met inbegrip van de IUPAC-benaming en het CAS- of EG-nummer
2.4.4. Vorm, dimensieverhouding en overige morfologische karakterisering: kristalliniteit, informatie over de samengestelde structuur, zoals bv. omhullende structuren of holle structuren, indien van toepassing
2.4.5. Oppervlakte (specifieke oppervlakte naar volume, specifieke oppervlakte naar massa, of beide)
▼M70
2.4.6. Beschrijving van de analysemethoden of relevante literatuurverwijzingen voor de in dit punt (2.4) bedoelde informatie-elementen. De beschrijving bestaat uit de gevolgde experimentele protocollen en de relevante interpretatie van de in de punten 2.4.2 tot en met 2.4.5 gerapporteerde resultaten. Deze informatie moet voldoende zijn om de methoden te kunnen reproduceren.
▼M70
2.5. Alle andere beschikbare informatie die voor de identificatie van de stof relevant is
▼C1
3. INFORMATIE OVER HET VERVAARDIGEN EN HET GEBRUIK VAN DE STOF(FEN)
▼M51
Indien de te registreren de stof in een of meer nanovormen wordt vervaardigd of ingevoerd, moet de informatie over de vervaardiging en het gebruik in de punten 3.1 tot en met 3.7 afzonderlijke informatie omvatten over de verschillende nanovormen of verzamelingen van vergelijkbare nanovormen, zoals gekarakteriseerd in punt 2.4.
▼C1
3.1. Totale hoeveelheid vervaardigde stof, hoeveelheden die gebruikt zijn voor het vervaardigen van een voorwerp dat geregistreerd moet worden en/of totale ingevoerde hoeveelheid in ton per registrant per jaar in:
```

### eu-reach-regulation-1907-2006 p-c733dd35db34ed2709381612 (cited by lk-37c3a925-a4ce-4d85-8fd5-b868b4d60f42, lk-6373d90b-1e52-4597-8abe-31dd210da2b8, lk-b65f4841-e07b-4e31-b68d-afc9867a4c31)

```text
Het kalenderjaar van de registratie (geschatte hoeveelheid)
3.2. Voor fabrikanten of producenten van voorwerpen: beknopte beschrijving van het bij het vervaardigen of het produceren van voorwerpen gebruikte technologische procedé
Gedetailleerde gegevens over het procedé zijn, met name wanneer deze commercieel gevoelig van aard zijn, niet verplicht.
3.3. Een aanduiding van de hoeveelheid die wordt gebruikt voor eigen gebruik
3.4. Vorm (stof, ►M3 mengsel ◄ of voorwerp) en/of fysische toestand waarin de stof aan downstreamgebruikers ter beschikking wordt gesteld. Concentratie of spreiding van de concentratie van de stof in ►M3 mengsels ◄ die aan downstreamgebruikers ter beschikking worden gesteld en hoeveelheden van de stof in voorwerpen die aan downstreamgebruikers ter beschikking worden gesteld.
▼M70
3.5. Algemene beschrijving van het geïdentificeerde gebruik
▼C1
3.6. Hoeveelheid en samenstelling van het afval dat bij de het vervaardigen van de stof, het gebruik in voorwerpen en het geïdentificeerde gebruik ontstaat
3.7. Ontraden gebruik ►M7 (zie rubriek 1 van het veiligheidsinformatieblad) ◄
Indien van toepassing, een vermelding van het gebruik dat door de registrant wordt ontraden en de redenen waarom dit gebeurt (d.w.z. niet wettelijk verplichte aanbevelingen van de leverancier). Dit behoeft geen volledige lijst te zijn.
4. INDELING EN ETIKETTERING
▼M3
4.1 De gevarenindeling van de stof(fen) als gevolg van de toepassing van de titels I en II van Verordening (EG) nr. 1272/2008 voor alle gevarenklassen en gevarencategorieën van die verordening.
Voorts moeten voor elke vermelding de redenen worden vermeld waarom geen indeling voor een gevarenklasse of onderverdeling daarvan wordt gegeven (bijvoorbeeld als gegevens ontbreken, niet overtuigend zijn, of wel overtuigend zijn maar onvoldoende zijn om een indeling op te baseren).
4.2 De gevarenetiketten van de stof(fen) als gevolg van de toepassing van titel III van Verordening (EG) nr. 1272/2008.
4.3 In voorkomend geval, specifieke concentratiegrenzen als gevolg van de toepassing van artikel 10 van Verordening (EG) nr. 1272/2008.
▼C1
5. RICHTSNOEREN VOOR EEN VEILIG GEBRUIK TEN AANZIEN VAN:
▼M51
```

### eu-reach-regulation-1907-2006 p-8144c1f9b20fe2bbb09dc41a (cited by lk-37c3a925-a4ce-4d85-8fd5-b868b4d60f42, lk-6373d90b-1e52-4597-8abe-31dd210da2b8, lk-b65f4841-e07b-4e31-b68d-afc9867a4c31)

```text
Deze informatie dient in overeenstemming te zijn met de informatie in het veiligheidsinformatieblad, wanneer een dergelijk veiligheidsinformatieblad krachtens artikel 31 verplicht is.
Indien de te registreren stof ook in een of meer nanovormen wordt vervaardigd of ingevoerd, moet de overeenkomstig dit punt te verstrekken informatie in voorkomend geval ook betrekking hebben op de verschillende nanovormen of verzamelingen van vergelijkbare nanovormen, zoals gekarakteriseerd in punt 2.4.
▼C1
5.1. Eerstehulpmaatregelen (rubriek 4 van het veiligheidsinformatieblad)
5.2. Brandbestrijdingsmaatregelen (rubriek 5 van het veiligheidsinformatieblad)
5.3. Maatregelen bij accidenteel vrijkomen (rubriek 6 van het veiligheidsinformatieblad)
5.4. Hantering en opslag (rubriek 7 van het veiligheidsinformatieblad)
5.5. Informatie over het vervoer (rubriek 14 van het veiligheidsinformatieblad)
Indien geen chemischeveiligheidsrapport vereist is, moet de volgende aanvullende informatie worden verstrekt:
5.6. Maatregelen ter beheersing van de blootstelling/persoonlijke bescherming (rubriek 8 van het veiligheidsinformatieblad)
5.7. Stabiliteit en reactiviteit (rubriek 10 van het veiligheidsinformatieblad)
5.8. Instructies voor verwijdering
5.8.1. Instructies voor verwijdering (rubriek 13 van het veiligheidsinformatieblad)
5.8.2. Informatie over recycling en verwijderingsmethoden voor de industrie
5.8.3. Informatie over recycling en verwijderingsmethoden voor het publiek
6. INFORMATIE OVER BLOOTSTELLING BETREFFENDE STOFFEN DIE IN HOEVEELHEDEN TUSSEN 1 EN 10 TON PER JAAR EN PER FABRIKANT OF IMPORTEUR GEREGISTREERD ZIJN
▼M51
Indien de te registreren de stof in een of meer nanovormen wordt vervaardigd of ingevoerd, moet de overeenkomstig dit punt te verstrekken informatie ook afzonderlijk betrekking hebben op de verschillende nanovormen of verzamelingen van vergelijkbare nanovormen, zoals gekarakteriseerd in punt 2.4.
▼C1
6.1. Hoofdzakelijk gebruik
```

### eu-reach-regulation-1907-2006 p-1f9ca6135d6a47338bcd7307 (context by lk-3e0725ae-c076-4f4f-9f22-2e5e132e8ad9, lk-841b613f-1821-4320-8aba-2a6f4f0e2a36, lk-b734973a-447d-4c54-8dcb-d521d528db89)

```text
— indien de stof instabiel voor hydrolyse (halveringstijd minder dan 12 uur) of in water gemakkelijk oxideerbaar is; of
►M70
◄ ►M64
— of op basis van de structuur duidelijk is dat de stof geen chemische groep heeft die kan dissociëren.
◄
7.17. Viscositeit
►M64 Voor koolwaterstofverbindingen wordt de kinematische viscositeit bepaald bij 40 °C. ◄
8. TOXICOLOGISCHE INFORMATIE
KOLOM 1
VERPLICHTE STANDAARDINFORMATIE
KOLOM 2
SPECIFIEKE REGELS VOOR AANPASSING VAN DE VOORSCHRIFTEN VAN KOLOM 1
▼M70
8.4. Mutageniteit
“8.4. In de volgende gevallen hoeft het in de punten 8.4.4 en 8.4.5 bedoelde onderzoek niet te worden uitgevoerd:
— het is bekend dat de stof mutageen in geslachtscellen is en voldoet aan de criteria voor indeling in de gevarenklasse mutageniteit in geslachtscellen, categorie 1A of 1B, en passende risicobeheersmaatregelen worden toegepast;
— het is bekend dat de stof genotoxisch carcinogeen is, voldoet aan de criteria voor indeling in zowel de gevarenklasse mutageniteit in geslachtscellen, categorie 1A, 1B of 2, als in de gevarenklasse kankerverwekkendheid, categorie 1A of 1B, en passende risicobeheersmaatregelen worden toegepast.
▼M70
8.4.4. Een adequaat in-vivo-onderzoek naar genotoxiciteit voor somatische cellen bij zoogdieren, indien er een positief resultaat is van een van de in bijlage VII of VIII bedoelde in-vitro-genotoxiciteitsonderzoeken die aanleiding geven tot bezorgdheid. Het in-vivo-onderzoek naar genotoxiciteit voor somatische cellen bij zoogdieren moet gericht zijn op de bezorgdheid betreffende chromosoomafwijkingen en/of genmutatie, indien van toepassing.
8.4.4. Het in-vivo-onderzoek naar genotoxiciteit voor somatische cellen bij zoogdieren hoeft niet te worden uitgevoerd als er adequate resultaten beschikbaar zijn van een geschikt in-vivo-onderzoek naar genotoxiciteit voor somatische cellen bij zoogdieren.
```

### eu-reach-regulation-1907-2006 p-700382226daea5470fd766e2 (cited by lk-3e0725ae-c076-4f4f-9f22-2e5e132e8ad9)

```text
8.4.5. Een adequaat in-vivo-onderzoek naar genotoxiciteit voor geslachtscellen bij zoogdieren, indien er een positief resultaat is van een beschikbaar in-vivo-onderzoek naar genotoxiciteit voor somatische cellen bij zoogdieren dat aanleiding geeft tot bezorgdheid. Het in-vivo-onderzoek naar genotoxiciteit voor geslachtscellen bij zoogdieren moet gericht zijn op de bezorgdheid betreffende chromosoomafwijkingen en/of genmutatie, indien van toepassing.
8.4.5. Het onderzoek hoeft niet te worden uitgevoerd als er duidelijk bewijs is dat noch de stof, noch de metabolieten ervan de geslachtscellen bereiken.
▼C1
8.6. Toxiciteit bij herhaalde toediening
▼M64 —————
▼M51
8.6.2. Onderzoek naar subchronische toxiciteit (90 dagen), één soort, knaagdieren, mannetjes en vrouwtjes, meest relevante toedieningsweg, gelet op de te verwachten route voor blootstelling van de mens.
8.6.2. Het onderzoek naar subchronische toxiciteit (90 dagen) behoeft niet te worden uitgevoerd indien:
— er een betrouwbaar onderzoek naar toxiciteit op korte termijn (28 dagen) beschikbaar is waaruit ernstige toxische effecten blijken aan de hand waarvan is voldaan aan de criteria om de stof als STOT RE categorie 1 of 2 in te delen, waarvoor de waargenomen NOAEL bij 28 dagen, met toepassing van een geschikte onzekerheidsfactor, kan worden geëxtrapoleerd tot de NOAEL bij 90 dagen voor dezelfde blootstellingsroute, of
— er een betrouwbaar onderzoek naar chronische toxiciteit beschikbaar of door de registrant voorgesteld is, mits er gebruik wordt gemaakt van een geschikte species en toedieningsweg, of
◄
— indien een stof onmiddellijk uiteenvalt en er voldoende gegevens over de splitsingsproducten (zowel voor de systemische effecten als voor de effecten op de plaats van opname) beschikbaar zijn, of
— indien de stof niet reactief, onoplosbaar en niet inhaleerbaar is en er geen aanwijzingen voor absorptie en geen aanwijzingen voor toxiciteit bij een “limiettest” van 28 dagen zijn, met name als een dergelijk patroon gepaard gaat met een beperkte blootstelling van de mens.
De geschikte toedieningsweg dient op basis van de volgende overwegingen te worden gekozen:
een test met toediening via de huid is geschikt:
1) indien huidcontact tijdens de vervaardiging en/of het gebruik van de stof te verwachten is, en
2) indien de fysisch-chemische eigenschappen wijzen op een significante absorptie via de huid, en
3) indien aan een van de volgende voorwaarden wordt voldaan:
— bij de test op acute dermale toxiciteit wordt bij lagere doses toxiciteit waargenomen dan bij de test op acute orale toxiciteit, of
— bij een onderzoek naar huid- en/of oogirritatie worden systemische effecten of andere aanwijzingen voor absorptie waargenomen, of
```

### eu-reach-regulation-1907-2006 p-b43973f68b89029af8c49f7b (context by lk-3e0725ae-c076-4f4f-9f22-2e5e132e8ad9)

```text
— in-vitrotesten wijzen op een significante absorptie door de huid, of
— bij structureel verwante stoffen wordt significante dermale toxiciteit of penetratie door de huid waargenomen;
een test met inademing is geschikt:
— indien blootstelling van de mens via inademing te verwachten valt, rekening houdend met de dampspanning van de stof en/of de mogelijke blootstelling aan aerosolen, deeltjes of druppels met inhaleerbare afmetingen.
►M64 Voor nanovormen zonder hoge oplossingssnelheid in biologische media moet het onderzoek toxicokinetisch onderzoek omvatten naar onder meer de herstelperiode en, in voorkomend geval, de verwijdering uit de longen (“lung clearance”). Toxicokinetische onderzoeken hoeven niet te worden uitgevoerd indien reeds gelijkwaardige toxicokinetische informatie over de nanovorm beschikbaar is. ◄
Andere onderzoeken worden door de registrant voorgesteld of kunnen overeenkomstig artikel 40 of 41 door het Agentschap verplicht worden gesteld:
— indien er bij het onderzoek van 90 dagen geen NOAEL kan worden vastgesteld, tenzij de NOAEL niet kan worden vastgesteld omdat er geen sprake is van schadelijke toxische effecten, of
— indien er sprake is van toxiciteit die bijzonder zorgwekkend is (bijvoorbeeld ernstige/hevige effecten), of
— indien er aanwijzingen zijn voor een effect waarover onvoldoende gegevens beschikbaar zijn voor een toxicologische en/of risicokarakterisering. In dergelijke gevallen kan het ook raadzamer zijn specifiek toxicologisch onderzoek uit te voeren dat op de bestudering van deze effecten (bijvoorbeeld immunotoxiciteit, neurotoxiciteit en, met name voor nanovormen, indirecte gentoxiciteit) is afgestemd, of
— indien er specifieke zorg omtrent de blootstelling bestaat (bijvoorbeeld bij gebruik in consumentenproducten dat leidt tot blootstellingsniveaus die in de buurt liggen van de doses waarbij toxiciteit bij de mens te verwachten valt).
▼C1
8.7. Giftigheid voor de voortplanting
►M64
8.7. Het onderzoek behoeft niet te worden uitgevoerd indien:
— bekend is dat de stof genotoxisch carcinogeen is en zowel voldoet aan de criteria voor indeling in de gevarenklasse mutageniteit in geslachtscellen, categorie 1A of 1B of 2, als voor indeling als kankerverwekkendheid, categorie 1A of 1B, en passende risicobeheersmaatregelen worden toegepast, of
— bekend is dat de stof mutageen voor geslachtscellen is en voldoet aan de criteria voor indeling in de gevarenklasse mutageniteit in geslachtscellen, categorie 1A of 1B, en passende risicobeheersmaatregelen worden toegepast, of
— de toxicologische activiteit van de stof gering is (in een uitgebreide dataset bij geen van de beschikbare testen zijn aanwijzingen voor toxiciteit waargenomen), op grond van toxicokinetische gegevens kan worden aangetoond dat er via de relevante blootstellingsrouten geen systemische absorptie optreedt (bijvoorbeeld als de plasma/bloedconcentraties bij gebruik van een gevoelige methode beneden de detectielimiet liggen en de stof en metabolieten van de stof niet aanwezig zijn in urine, gal of uitademingslucht) en er geen significante blootstelling van de mens is.
Indien bekend is dat een stof een schadelijk effect heeft op de seksuele functie en de vruchtbaarheid en voldoet aan de criteria voor indeling in de gevarenklasse giftigheid voor de voortplanting (categorie 1A of 1B: kan de vruchtbaarheid schaden (H360F)), en de beschikbare gegevens geschikt zijn om een degelijk onderbouwde risicobeoordeling te ondersteunen, is geen verder onderzoek naar het effect op de seksuele functie en de vruchtbaarheid nodig.
Indien van de betrokken stof bekend is dat deze ontwikkelingstoxiciteit teweegbrengt en voldoet aan de criteria voor indeling in de gevarenklasse voortplantingstoxiciteit (categorie 1A of 1B: kan het ongeboren kind schaden (H360D)), en de beschikbare gegevens geschikt zijn om een degelijk onderbouwde risicobeoordeling te ondersteunen, is geen verder onderzoek naar de ontwikkelingstoxiciteit nodig. ◄
▼M70
```

### eu-reach-regulation-1907-2006 p-92fedb2b5be912396f13b1cd (context by lk-42fef245-bc74-4d86-b9b0-24148f6e7831, lk-99eb75a8-c2e5-4b67-8fb4-c9bbfb8ec423)

```text
VERPLICHTE STANDAARDINFORMATIE VOOR STOFFEN DIE IN HOEVEELHEDEN VAN 10 TON OF MEER WORDEN VERVAARDIGD OF INGEVOERD
BIJLAGE IX
VERPLICHTE STANDAARDINFORMATIE VOOR STOFFEN DIE IN HOEVEELHEDEN VAN 100 TON OF MEER WORDEN VERVAARDIGD OF INGEVOERD
BIJLAGE X
VERPLICHTE STANDAARDINFORMATIE VOOR STOFFEN DIE IN HOEVEELHEDEN VAN 1 000 TON OF MEER WORDEN VERVAARDIGD OF INGEVOERD
BIJLAGE XI
ALGEMENE REGELS VOOR DE AANPASSING VAN DE STANDAARDTESTREGELING VAN DE BIJLAGEN VII TOT EN MET X
BIJLAGE XII
ALGEMENE REGELS VOOR DE BEOORDELING VAN STOFFEN EN DE OPSTELLING VAN CHEMISCHEVEILIGHEIDSRAPPORTEN DOOR DOWNSTREAMGEBRUIKERS
BIJLAGE XIII
CRITERIA TER IDENTIFICATIE VAN PERSISTENTE, BIOACCUMULERENDE EN TOXISCHE STOFFEN EN ZEER PERSISTENTE EN ZEER BIOACCUMULERENDE STOFFEN
BIJLAGE XIV
LIJST VAN AUTORISATIEPLICHTIGE STOFFEN
BIJLAGE XV
DOSSIERS
BIJLAGE XVI
SOCIAALECONOMISCHE ANALYSE
BIJLAGE XVII
BEPERKINGEN OP DE VERVAARDIGING, HET IN DE HANDEL BRENGEN EN HET GEBRUIK VAN BEPAALDE GEVAARLIJKE STOFFEN, MENGSELS EN VOORWERPEN
BIJLAGE I
```

### eu-reach-regulation-1907-2006 p-3c336f76d9f425152dc4d20b (cited by lk-42fef245-bc74-4d86-b9b0-24148f6e7831, lk-99eb75a8-c2e5-4b67-8fb4-c9bbfb8ec423; excerpt; retrieve the complete passage with source.passages)

```text
ALGEMENE BEPALINGEN VOOR DE BEOORDELING VAN STOFFEN EN DE OPSTELLING VAN CHEMISCHEVEILIGHEIDSRAPPORTEN
0. INLEIDING
▼M51
0.1. Deze bijlage beschrijft hoe fabrikanten en importeurs moeten beoordelen en documenteren dat de risico's die verbonden zijn aan de stof die ze vervaardigen of invoeren, tijdens de vervaardiging en hun eigen gebruik afdoende worden beheerst en dat anderen verderop in de toeleveringsketen de risico's afdoende kunnen beheersen. In het chemischeveiligheidsrapport moet ook worden beschreven of, en zo ja welke verschillende, nanovormen van stoffen, zoals gekarakteriseerd in bijlage VI, worden vervaardigd en ingevoerd, met inbegrip van een afdoende motivering voor elke informatievereiste waarin wordt beschreven wanneer en hoe informatie over één vorm wordt gebruikt om de veiligheid van andere vormen aan te tonen. De specifieke eisen in deze bijlage voor nanovormen van een stof gelden voor alle nanovormen die onder de registratie vallen, onverminderd de eisen die van toepassing zijn op andere vormen van die stof. De bijlage is, waar nodig met aanpassingen, ook van toepassing op fabrikanten en importeurs van voorwerpen die verplicht zijn een chemischeveiligheidsbeoordeling uit te voeren als onderdeel van een registratie.
▼C1
0.2. De chemischeveiligheidsbeoordeling wordt opgesteld door een of meerdere bevoegde personen die over de nodige ervaring beschikken en de juiste opleiding, waaronder opfriscursussen, hebben genoten.
▼M51
0.3. De chemischeveiligheidsbeoordeling van een fabrikant moet betrekking hebben op de vervaardiging van een stof en elk geïdentificeerd gebruik. De chemischeveiligheidsbeoordeling van een importeur moet betrekking hebben op elk geïdentificeerd gebruik. Bij de chemischeveiligheidsbeoordeling wordt aandacht besteed aan het gebruik van de stof als zodanig (met inbegrip van belangrijke verontreinigingen en additieven), in een mengsel en in een voorwerp, overeenkomstig elk geïdentificeerd gebruik. Bij de beoordeling moeten alle fasen van de levenscyclus van de stof die voortvloeien uit de vervaardiging en het geïdentificeerde gebruik, aan de orde komen. De beoordeling moet ook betrekking hebben op alle nanovormen die onder de registratie vallen. De motiveringen en conclusies uit de beoordeling moeten relevant zijn voor deze nanovormen. De chemischeveiligheidsbeoordeling wordt gebaseerd op een vergelijking van de mogelijke schadelijke effecten van een stof met de bekende of redelijkerwijs te verwachten blootstelling van de mens en/of het milieu aan die stof, rekening houdend met de uitgevoerde en aanbevolen risicobeheersmaatregelen en de operationele omstandigheden.
0.4. Stoffen waarvan te verwachten valt dat de fysisch-chemische, toxicologische en ecotoxicologische eigenschappen vergelijkbaar zijn of ten gevolge van een vergelijkbare structuur een regelmatig patroon volgen, kunnen als een groep of „categorie” stoffen worden beschouwd. Indien de fabrikant of importeur van mening is dat de voor een bepaalde stof uitgevoerde chemischeveiligheidsbeoordeling volstaat om te beoordelen en te documenteren dat de uit een andere stof of groep of „categorie” stoffen voortvloeiende risico's afdoende worden beheerst, kan hij die chemischeveiligheidsbeoordeling voor de andere stof of groep of „categorie” stoffen gebruiken. De fabrikant of importeur dient hiervoor een motivering te verstrekken. Indien van een of meer van deze stoffen een of meer nanovormen bestaan en gegevens van de ene vorm worden gebruikt om het veilige gebruik van andere vormen mee aan te tonen, overeenkomstig de algemene regels in bijlage XI, moet wetenschappelijk wor
[... 3465 characters after]
```

### eu-reach-regulation-1907-2006 p-d71506be484c3e8124b2382f (context by lk-4ea5f6b3-2d12-4ca2-ac8c-82f142d2adf7)

```text
Glyceriden, C10-18
85665-33-4
BIJLAGE V
VRIJSTELLINGEN VAN DE REGISTRATIEPLICHT OVEREENKOMSTIG ARTIKEL 2, LID 7, ONDER b)
1. Stoffen die ontstaan bij een chemische reactie die optreedt als gevolg van de blootstelling van een andere stof of een ander voorwerp aan omgevingsfactoren zoals lucht, vocht, micro-organismen of zonlicht.
2. Stoffen die ontstaan bij een chemische reactie die optreedt als gevolg van de opslag van een andere stof, een ander ►M3 mengsel ◄ of een ander voorwerp.
3. Stoffen die ontstaan bij een chemische reactie die optreedt bij het eindgebruik van andere stoffen, ►M3 mengsels ◄ of voorwerpen en die niet als zodanig worden vervaardigd, worden ingevoerd of in de handel worden gebracht.
4. Stoffen die niet als zodanig worden vervaardigd, worden ingevoerd of in de handel worden gebracht en ontstaan bij een chemische reactie die optreedt wanneer:
a)
een stabilisator, kleurstof, smaakstof, antioxidant, vulmiddel, oplosmiddel, draagstof, oppervlakteactieve stof, weekmaker, corrosieremmer, antischuimmiddel, dispergeermiddel, neerslagremmer, droogmiddel, bindmiddel, emulgator, de-emulgator, ontwateringsmiddel, klontermiddel, adhesiebevorderaar, stromingsmodificator, pH-neutralisator, complexvormer, stollingsmiddel, uitvlokkingsmiddel, brandvertrager, smeermiddel, chelaatvormer of reagens voor kwaliteitsbeheersing functioneert zoals de bedoeling is, of
b)
een stof die uitsluitend bedoeld is om een specifiek fysisch-chemisch kenmerk toe te voegen, functioneert zoals de bedoeling is.
5. Bijproducten, tenzij deze als zodanig worden ingevoerd of in de handel worden gebracht.
6. Hydraten van een stof of gehydrateerde ionen, gevormd door de combinatie van een stof met water, mits de stof is geregistreerd door de fabrikant of importeur die van deze vrijstelling gebruikmaakt.
7. De volgende in de natuur voorkomende stoffen, indien zij niet chemisch worden gewijzigd:
Mineralen, ertsen, ertsconcentraten, ruw en bewerkt aardgas, ruwe olie, steenkool.
8. Niet in punt 7 genoemde in de natuur voorkomende stoffen, indien zij niet chemisch worden gewijzigd, tenzij zij aan de criteria voor de indeling als gevaarlijk overeenkomstig ►M3 Verordening (EG) nr. 1272/2008 ◄ voldoen of tenzij zij persistent, bioaccumulerend en toxisch of zeer persistent en zeer bioaccumulerend zijn volgens de criteria van bijlage XIII of tenzij zij minstens twee jaar eerder geïdentificeerd zijn overeenkomstig artikel 59, lid 1, als stoffen die aanleiding geven tot een gelijk niveau van bezorgdheid als bedoeld in artikel 57, onder f).
9. De volgende uit natuurlijke bronnen gewonnen stoffen, indien zij niet chemisch worden gewijzigd, tenzij zij aan de criteria voor de indeling als gevaarlijk overeenkomstig Richtlijn 67/548/EEG voldoen, met uitzondering van degene die uitsluitend als ontvlambaar [R10], als irriterend voor de huid [R38] of irriterend voor de ogen [R36] worden ingedeeld voldoen of tenzij zij persistent, bioaccumulerend en toxisch of zeer persistent en zeer bioaccumulerend zijn volgens de criteria van bijlage XIII of tenzij zij minstens twee jaar eerder geïdentificeerd zijn overeenkomstig artikel 59, lid 1, als stoffen die aanleiding geven tot een gelijk niveau van bezorgdheid als bedoeld in artikel 57, onder f):
Plantaardige vetten, plantaardige oliën, plantaardige wassen; dierlijke vetten, dierlijke oliën, dierlijke wassen; vetzuren van C6 tot C24 en hun kalium-, natrium-, calcium- en magnesiumzouten; glycerol.
10. De volgende stoffen, indien zij niet chemisch worden gewijzigd:
```

### eu-reach-regulation-1907-2006 p-e520974aedb1bdbbfd02197a (cited by lk-4ea5f6b3-2d12-4ca2-ac8c-82f142d2adf7)

```text
Vloeibaar petroleumgas, aardgascondensaat, procesgassen en componenten daarvan, cokes, cementklinker, magnesia.
11. De volgende stoffen, tenzij zij aan de criteria voor de indeling als gevaarlijk overeenkomstig Richtlijn 67/548/EEG voldoen en mits zij geen bestanddelen bevatten die aan de criteria voor de indeling als gevaarlijk overeenkomstig Richtlijn 67/548/EEG voldoen en die aanwezig zijn in hogere concentraties dan de laagste van de toepasselijke concentratiegrenswaarden zoals vermeld in Richtlijn 1999/45/EG of concentratiegrenswaarde zoals vermeld in bijlage I bij Richtlijn 67/548/EEG, tenzij met afdoende wetenschappelijke experimentele gegevens is aangetoond dat deze bestanddelen gedurende de hele levenscyclus van de stof niet beschikbaar zijn en van deze gegevens is vastgesteld dat ze adequaat en betrouwbaar zijn:
Glas, keramiekfritten.
▼M55
12. Compost, biogas en digestaat.
▼M2
13. Waterstof en zuurstof.
▼C1
BIJLAGE VI
IN ARTIKEL 10 BEDOELDE IN TE DIENEN INFORMATIE
▼M51
TOELICHTING INZAKE HET VOLDOEN AAN DE VOORSCHRIFTEN VAN DE BIJLAGEN VI TOT EN MET XI
In de bijlagen VI tot en met XI wordt gespecificeerd welke informatie moet worden ingediend met het oog op registratie en beoordeling overeenkomstig de artikelen 10, 12 en 13, 40, 41 en 46. De standaardinformatie voor de laagste hoeveelheidsklasse wordt in bijlage VII vermeld en telkens wanneer een nieuwe hoeveelheidsklasse wordt bereikt, moeten de voorschriften van de desbetreffende bijlage worden toegevoegd. Afhankelijk van de hoeveelheidsklasse, het gebruik en de blootstelling zal voor elke registratie verschillen welke informatie precies moet worden ingediend. De bijlagen moeten derhalve als één geheel en in samenhang met de algehele verplichtingen inzake registratie, evaluatie en zorgvuldigheidsplicht worden beschouwd.
Een stof wordt overeenkomstig artikel 3, lid 1, gedefinieerd en overeenkomstig punt 2 van deze bijlage geïdentificeerd. Een stof wordt altijd in ten minste één vorm vervaardigd of ingevoerd. Een stof kan ook in meer dan een vorm voorkomen.
Voor alle nanovormen die onder de registratie vallen, moeten bepaalde specifieke informatie-elementen worden verstrekt. Nanovormen moeten overeenkomstig deze bijlage worden gekarakteriseerd. De registrant moet motiveren waarom de in de gezamenlijke registratie verstrekte informatie, die voldoet aan de informatie-eisen voor de geregistreerde stoffen met nanovormen, geschikt is om de nanovormen te beoordelen. Informatie die relevant is voor het voldoen aan de informatie-eisen voor een dergelijke stof kan ook afzonderlijk worden ingediend door individuele registranten, indien zulks gerechtvaardigd is overeenkomstig artikel 11, lid 3.
Voor een of meer informatie-eisen kan meer dan één gegevensverzameling vereist zijn in het geval er significante verschillen zijn met betrekking tot eigenschappen die relevant zijn voor beoordeling en beheersing van gevaren, blootstellingen en risico's van nanovormen. De informatie moet zodanig worden gerapporteerd dat duidelijk is welke informatie in de gezamenlijke registratie betrekking heeft op welke nanovorm van de stof.
De in bijlage XI, punt 1.5, bedoelde methodieken moeten, voor zover technisch en wetenschappelijk onderbouwd, binnen een registratiedossier worden gebruikt wanneer twee of meer vormen van een stof „gegroepeerd” worden ten behoeve van een of meer, of zelfs alle, informatie-eisen.
De specifieke eisen voor nanovormen gelden onverminderd de eisen die van toepassing zijn op andere vormen van een stof.
Definitie van een nanovorm en een verzameling van vergelijkbare nanovormen:
Op basis van de aanbeveling van de Commissie van 18 oktober 2011 inzake de definitie van nanomateriaal ( 58 ) is een nanovorm een vorm van een natuurlijke of geproduceerde stof die uit deeltjes bestaat, hetzij in ongebonden toestand of als een aggregaat of agglomeraat en waarvan minstens 50 % van de deeltjes in de gekwantificeerde grootteverdeling een of meer externe dimensies bezitten binnen het bereik van 1 tot 100 nm, bij afwijking ook met inbegrip van fullerenen, grafeenvlokken en enkelwandige koolstofnanobuizen met een of meer externe dimensies beneden 1 nm.
```

### eu-reach-regulation-1907-2006 p-4d14e1ce149b75435d1f1fdd (context by lk-4ea5f6b3-2d12-4ca2-ac8c-82f142d2adf7, lk-c32ed4b8-8be3-4f4e-9af0-069be37cf94a)

```text
In dit verband wordt onder „deeltje” een miniem stukje materiaal met afgebakende fysieke grenzen verstaan; onder „agglomeraat” wordt een verzameling los met elkaar verbonden deeltjes of aggregaten verstaan waarvan de totale externe oppervlakte overeenkomt met de som van de oppervlakten van de individuele componenten, en onder „aggregraat” een deeltje dat uit sterk verbonden of gefuseerde deeltjes bestaat.
Een nanovorm wordt gekarakteriseerd overeenkomstig punt 2.4 hieronder. Een stof kan een of meer verschillende nanovormen hebben, op basis van verschillen met betrekking tot de in de punten 2.4.2 tot en met 2.4.5 bedoelde parameters.
Een „verzameling van vergelijkbare nanovormen” is een overeenkomstig punt 2.4 gekarakteriseerde groep nanovormen, waarbij de duidelijk gedefinieerde grenswaarden voor de in de punten 2.4.2 tot en met 2.4.5 genoemde parameters van de afzonderlijke nanovormen binnen de verzameling het nog steeds mogelijk maken te concluderen dat de beoordeling van de gevaren, de blootstelling en de risico's van deze nanovormen gezamenlijk kan worden uitgevoerd. Er moet een motivering worden verstrekt die aantoont dat een variatie binnen deze grenzen geen gevolgen heeft voor de beoordeling van de gevaren, de blootstelling en de risico's van de vergelijkbare nanovormen binnen de verzameling. Een nanovorm kan slechts tot één verzameling van vergelijkbare nanovormen behoren.
Wanneer in de andere bijlagen naar de term „nanovorm” wordt verwezen, wordt daarmee een nanovorm of, indien gedefinieerd, een verzameling van vergelijkbare nanovormen bedoeld, zoals in deze bijlage gedefinieerd.
STAP 1 — VERZAMEL DE BESTAANDE INFORMATIE EN GEBRUIK DEZE GEZAMENLIJK
De registrant moet alle bestaande en beschikbare testgegevens over de te registreren stof verzamelen, hetgeen inhoudt dat in de literatuur naar relevante informatie over de stof wordt gezocht.
Wanneer dit mogelijk is, moeten registraties overeenkomstig artikel 11 of artikel 19 gezamenlijk worden ingediend. Daardoor kunnen testgegevens gezamenlijk worden gebruikt, zodat onnodige testen worden vermeden en de kosten worden beperkt. De registrant moet ook alle andere beschikbare en relevante informatie over de stof, met inbegrip van alle nanovormen van de stof die onder de registratie vallen, verzamelen, ongeacht of voor een specifieke hoeveelheidsklasse bepaalde eindpunten moeten worden getest. Hieronder valt informatie uit alternatieve bronnen (bv. van (Q)SAR's, interpolatiegegevens van andere stoffen, in-vivo- en in-vitrotesten, epidemiologische gegevens) die kunnen bijdragen tot het vaststellen van de aan- of afwezigheid van gevaarlijke eigenschappen van de stof en die in bepaalde gevallen de resultaten van dierproeven kunnen vervangen.
Vervolgens moet informatie over blootstelling, gebruik en risicobeheersmaatregelen overeenkomstig artikel 10 en deze bijlage worden verzameld. Uitgaande van al deze informatie samen zal de registrant kunnen bepalen of er nog meer informatie gegenereerd moet worden.
▼C1
STAP 2 — BEPAAL DE BENODIGDE INFORMATIE
De registrant moet nagaan welke informatie voor de registratie nodig is. Allereerst moet aan de hand van de hoeveelheid worden vastgesteld welke bijlage of bijlagen relevant zijn. In deze bijlagen worden de eisen voor de standaardinformatie vermeld, maar ze moeten worden beschouwd in samenhang met deze bijlage, die mogelijkheden biedt om van de standaardbenadering af te wijken indien dit kan worden gemotiveerd. Met name informatie over blootstelling, gebruik en risicobeheersmaatregelen moet in deze fase in de beschouwingen worden betrokken om te bepalen welke informatie voor de stof nodig is.
▼M51
STAP 3 — SIGNALEER DE LACUNES IN DE INFORMATIE
De registrant moet vervolgens de voor de stof benodigde informatie vergelijken met de reeds beschikbare informatie en vaststellen in hoeverre de thans beschikbare informatie kan worden toegepast op alle nanovormen die onder de registratie vallen, en nagaan waar er lacunes zijn.
Het is belangrijk in deze fase ervoor te zorgen dat de beschikbare gegevens relevant zijn en kwalitatief volstaan om aan de voorschriften te voldoen.
STAP 4 — GENEREER NIEUWE GEGEVENS/STEL EEN TESTSTRATEGIE VOOR
In sommige gevallen zal het niet nodig zijn nieuwe gegevens te genereren. Wanneer echter een lacune in de informatie moet worden opgevuld, moeten afhankelijk van de hoeveelheid nieuwe gegevens worden gegenereerd (bijlagen VII en VIII) of een teststrategie worden voorgesteld (bijlagen IX en X). Nieuwe proeven op gewervelde dieren mogen alleen als laatste redmiddel worden uitgevoerd of voorgesteld, wanneer alle andere gegevensbronnen zijn uitgeput.
De hierboven uiteengezette werkwijze is ook van toepassing indien er een lacune is in de beschikbare informatie voor een of meer nanovormen van de stof die in het gezamenlijk ingediende registratiedossier zijn opgenomen.
In sommige gevallen kunnen de in de bijlagen VII tot en met XI vermelde voorschriften vereisen dat bepaalde testen vóór of als aanvulling op de standaardvoorschriften worden uitgevoerd.
OPMERKINGEN
```

### eu-reach-regulation-1907-2006 p-81ae187bbd7667c7a7834308 (context by lk-5d14c9ec-04f7-4e16-904a-a7f5e2a53a01, lk-a7dc89ef-026d-48d0-8a53-11e318b41cb2)

```text
▼C1
5.2.4. Het blootstellingsniveau dient te worden geraamd voor alle menselijke populaties (werknemers, consumenten en mensen die indirect via het milieu kunnen worden blootgesteld) en milieucompartimenten waarvan bekend is of redelijkerwijs te verwachten valt dat ze aan de stof worden blootgesteld. Elke relevante route voor blootstelling van de mens (inademing, oraal, via de huid en een combinatie van alle relevante blootstellingsrouten en -bronnen) dient te worden behandeld. Bij deze schatting wordt rekening gehouden met variaties in het blootstellingspatroon in ruimte en tijd. Bij de schatting van de blootstelling wordt met name rekening gehouden met:
—
op de juiste wijze gemeten representatieve blootstellingsgegevens,
—
belangrijke verontreinigingen en additieven in de stof,
—
de hoeveelheid van de stof die wordt geproduceerd en/of ingevoerd,
—
de hoeveelheid voor elk geïdentificeerd gebruik,
—
de uitgevoerde of aanbevolen risicobeheersing, met inbegrip van de mate van insluiting,
—
de duur en frequentie van de blootstelling volgens de operationele omstandigheden,
—
de activiteiten van de bij het proces betrokken werknemers en de duur en frequentie van hun blootstelling aan de stof,
—
de activiteiten van de consumenten en de duur en frequentie van hun blootstelling aan de stof,
—
de duur en frequentie van de emissie van de stof naar de verschillende milieucompartimenten en de verdunning in de ontvangende milieucompartimenten.
```

### eu-reach-regulation-1907-2006 p-b68723e2c25864d4bc1e78f1 (context by lk-6373d90b-1e52-4597-8abe-31dd210da2b8)

```text
6.1.1.
a)
industrieel gebruik en/of
b)
beroepsmatig gebruik en/of
c)
consumptief gebruik
6.1.2. Specificaties voor industrieel en beroepsmatig gebruik
a)
gebruik in gesloten systeem en/of
b)
gebruik dat leidt tot opneming in matrix en/of
c)
niet-dispersief gebruik en/of
d)
dispersief gebruik
6.2. Significante blootstellingsrouten
6.2.1. Blootstelling van de mens
a)
oraal en/of
```

### eu-reach-regulation-1907-2006 p-f70ae24a028600ad653da807 (context by lk-7e2a35bb-15ad-4765-b1fc-7e623d2b7982)

```text
Hoofdstuk 1
Autorisatieplicht
Hoofdstuk 2
Verlening van autorisaties
Hoofdstuk 3
Autorisaties in de toeleveringsketen
TITEL VIII
BEPERKINGEN OP DE VERVAARDIGING, HET IN DE HANDEL BRENGEN EN HET GEBRUIK VAN BEPAALDE GEVAARLIJKE STOFFEN EN ►M3 MENGSELS ◄
Hoofdstuk 1
Algemene aspecten
Hoofdstuk 2
Procedure voor beperkingen
TITEL IX
VERGOEDINGEN
TITEL X
AGENTSCHAP
TITEL XII
INFORMATIE
TITEL XIII
BEVOEGDE INSTANTIES
```

### eu-reach-regulation-1907-2006 p-3ec749a88913f5e916cc4931 (cited by lk-7e2a35bb-15ad-4765-b1fc-7e623d2b7982)

```text
TITEL XIV
HANDHAVING
TITEL XV
OVERGANGS- EN SLOTBEPALINGEN
BIJLAGE I
ALGEMENE BEPALINGEN VOOR DE BEOORDELING VAN STOFFEN EN DE OPSTELLING VAN CHEMISCHEVEILIGHEIDSRAPPORTEN
BIJLAGE II
VOORSCHRIFTEN VOOR DE SAMENSTELLING VAN VEILIGHEIDSINFORMATIEBLADEN
BIJLAGE III
CRITERIA VOOR STOFFEN DIE IN HOEVEELHEDEN TUSSEN 1 EN 10 TON ZIJN GEREGISTREERD
BIJLAGE IV
VRIJSTELLINGEN VAN DE REGISTRATIEPLICHT OVEREENKOMSTIG ARTIKEL 2, LID 7, ONDER a)
BIJLAGE V
VRIJSTELLINGEN VAN DE REGISTRATIEPLICHT OVEREENKOMSTIG ARTIKEL 2, LID 7, ONDER b)
BIJLAGE VI
IN ARTIKEL 10 BEDOELDE IN TE DIENEN INFORMATIE
BIJLAGE VII
VERPLICHTE STANDAARDINFORMATIE VOOR STOFFEN DIE IN HOEVEELHEDEN VAN 1 TON OF MEER WORDEN VERVAARDIGD OF INGEVOERD
BIJLAGE VIII
VERPLICHTE STANDAARDINFORMATIE VOOR STOFFEN DIE IN HOEVEELHEDEN VAN 10 TON OF MEER WORDEN VERVAARDIGD OF INGEVOERD
```

### eu-reach-regulation-1907-2006 p-22effee79d7a8e7c373f698f (context by lk-7e2a35bb-15ad-4765-b1fc-7e623d2b7982)

```text
BIJLAGE IX
VERPLICHTE STANDAARDINFORMATIE VOOR STOFFEN DIE IN HOEVEELHEDEN VAN 100 TON OF MEER WORDEN VERVAARDIGD OF INGEVOERD
BIJLAGE X
VERPLICHTE STANDAARDINFORMATIE VOOR STOFFEN DIE IN HOEVEELHEDEN VAN 1 000 TON OF MEER WORDEN VERVAARDIGD OF INGEVOERD
BIJLAGE XI
ALGEMENE REGELS VOOR DE AANPASSING VAN DE STANDAARDTESTREGELING VAN DE BIJLAGEN VII TOT EN MET X
BIJLAGE XII
ALGEMENE REGELS VOOR DE BEOORDELING VAN STOFFEN EN DE OPSTELLING VAN CHEMISCHEVEILIGHEIDSRAPPORTEN DOOR DOWNSTREAMGEBRUIKERS
BIJLAGE XIII
CRITERIA TER IDENTIFICATIE VAN PERSISTENTE, BIOACCUMULERENDE EN TOXISCHE STOFFEN EN ZEER PERSISTENTE EN ZEER BIOACCUMULERENDE STOFFEN
BIJLAGE XIV
LIJST VAN AUTORISATIEPLICHTIGE STOFFEN
BIJLAGE XV
DOSSIERS
BIJLAGE XVI
SOCIAALECONOMISCHE ANALYSE
BIJLAGE XVII
BEPERKINGEN OP DE VERVAARDIGING, HET IN DE HANDEL BRENGEN EN HET GEBRUIK VAN BEPAALDE GEVAARLIJKE STOFFEN, MENGSELS EN VOORWERPEN
TITEL I
ALGEMENE ASPECTEN
```

### eu-reach-regulation-1907-2006 p-dede98c3056100e460ae1afa (cited by lk-841b613f-1821-4320-8aba-2a6f4f0e2a36, lk-b734973a-447d-4c54-8dcb-d521d528db89, lk-f2aa3dc0-50f4-4a14-9ee5-332f1162bb48)

```text
— indien de stof gemakkelijk biologisch afbreekbaar is;
— indien de stof zeer slecht oplosbaar in water is;
— indien de stof op basis van de structuur geen chemische groepen heeft die kunnen hydrolyseren.
Voor nanovormen mag niet van het onderzoek worden afgezien uitsluitend op grond van een zeer slechte oplosbaarheid in water. ◄
▼C1
9.3. Uiteindelijk lot en gedrag in het milieu
►M70
9.3. Er moet nadere informatie over bioaccumulatie worden gegenereerd indien aanvullende informatie over bioaccumulatie als bedoeld in punt 3.2.2 van bijlage XIII, nodig is om overeenkomstig punt 2.1 van die bijlage de PBT- of zPzB-eigenschappen van de stof te beoordelen.
Indien voor het genereren van aanvullende informatie verdere tests overeenkomstig bijlage IX of X noodzakelijk zijn, stelt de registrant dergelijke tests voor of kan het Agentschap deze verplicht stellen. ◄
▼M51
9.3.1. Screening op adsorptie/desorptie
9.3.1. Het onderzoek behoeft niet te worden uitgevoerd:
— indien op basis van de fysisch-chemische eigenschappen van de stof kan worden verwacht dat deze een gering adsorptievermogen heeft (bijvoorbeeld indien de stof een lage verdelingscoëfficiënt octanol/water heeft), of
— indien de stof en de relevante afbraakproducten ervan snel uiteenvallen.
►M64 Er mag niet uitsluitend op basis van een lage octanol/waterverdelingscoëfficiënt van het onderzoek worden afgezien, tenzij de adsorptieve eigenschappen van de stof uitsluitend het gevolg zijn van lipofiliciteit. Zo mag er bijvoorbeeld niet uitsluitend op basis van een lage octanol/waterverdelingscoëfficiënt van het onderzoek worden afgezien indien de stof bij een omgevings-pH (pH 4-9) oppervlakteactief of ioniseerbaar is. ◄
Voor nanovormen moet bij gebruik van een fysisch-chemische eigenschap (bv. verdelingscoëfficiënt octanol/water) als reden om van het onderzoek af te zien, een passende onderbouwing worden gegeven van de relevantie van die eigenschap voor het geringe adsorptievermogen.
▼C1
BIJLAGE IX
VERPLICHTE STANDAARDINFORMATIE VOOR STOFFEN DIE IN HOEVEELHEDEN VAN 100 TON OF MEER WORDEN VERVAARDIGD OF INGEVOERD ( 63 )
De registrant moet, overeenkomstig artikel 12, lid 1, onder d), een voorstel en een tijdschema indienen om te voldoen aan de informatievereisten van deze bijlage.
```

### eu-reach-regulation-1907-2006 p-939719c836acafbb0f91108a (cited by lk-841b613f-1821-4320-8aba-2a6f4f0e2a36, lk-b734973a-447d-4c54-8dcb-d521d528db89, lk-f2aa3dc0-50f4-4a14-9ee5-332f1162bb48)

```text
In kolom 1 van deze bijlage wordt de standaardinformatie vermeld die overeenkomstig artikel 12, lid 1, onder d), verplicht is voor alle stoffen die in hoeveelheden van 100 ton of meer worden vervaardigd of ingevoerd. De krachtens kolom 1 van deze bijlage verplichte informatie vormt derhalve een aanvulling op de krachtens kolom 1 van de bijlagen VII en VIII verplichte informatie. Eventuele andere beschikbare relevante fysisch-chemische, toxicologische en ecotoxicologische informatie moet worden vermeld. In kolom 2 van deze bijlage worden specifieke regels vermeld voor de gevallen waarin de registrant mag voorstellen de verplichte standaardinformatie weg te laten, door andere informatie te vervangen, in een latere fase in te dienen of anderszins aan te passen. Indien wordt voldaan aan de voorwaarden waaronder krachtens kolom 2 van deze bijlage aanpassing mag worden voorgesteld, dient de registrant in de desbetreffende rubrieken van het registratiedossier duidelijk te vermelden dat dit het geval is en welke de redenen voor elk voorstel tot aanpassing zijn.
▼M51
Onverminderd de voor andere vormen ingediende informatie, moet alle relevante fysisch-chemische, toxicologische en ecotoxicologische informatie een karakterisering van de geteste nanovorm en de testomstandigheden omvatten. Wanneer QSAR's worden gebruikt of bewijs op een andere wijze dan door testen is verkregen, moet een motivering worden verstrekt, evenals een beschrijving van het bereik aan kenmerken/eigenschappen van de nanovormen waarop het bewijs kan worden toegepast.
▼C1
Naast deze specifieke regels mag een registrant ook voorstellen de in kolom 1 van deze bijlage vermelde verplichte standaardinformatie aan te passen aan de hand van de in bijlage XI vermelde algemene regels. Ook in dat geval dient hij in de desbetreffende rubrieken van het registratiedossier duidelijk te vermelden welke de redenen zijn voor een eventueel besluit om aanpassingen van de standaardinformatie voor te stellen, waarbij hij naar de desbetreffende specifieke regel(s) van kolom 2 of van bijlage XI verwijst ( 64 ).
Voordat er nieuwe testen worden uitgevoerd om de in deze bijlage vermelde eigenschappen te bepalen, moeten alle beschikbare in-vitro gegevens, in-vivo gegevens, historische gegevens betreffende de mens, gegevens van geldige (Q)SAR's en gegevens van structureel verwante stoffen („read-across”-aanpak) worden beoordeeld. In-vivo onderzoek met corrosieve stoffen in concentraties/dosisniveaus die corrosie veroorzaken, dienen te worden vermeden. Vóór het onderzoek dienen naast deze bijlage de nadere richtsnoeren inzake teststrategieën te worden geraadpleegd.
▼M64
Wanneer de onderzoeksopzet van een testmethode enige flexibiliteit biedt, bijvoorbeeld met betrekking tot de keuze van de dosisniveaus, moet de gekozen onderzoeksopzet waarborgen dat de verkregen gegevens toereikend zijn voor gevarenidentificatie en risicobeoordeling. Daartoe worden tests uitgevoerd bij voldoende hoge dosisniveaus. Indien de keuze van de dosis (concentratie) wordt beperkt door de fysisch-chemische eigenschappen of de biologische effecten van de teststof, moet dit worden gemotiveerd.
▼C1
Wanneer voor bepaalde eindpunten wordt voorgesteld informatie niet te verstrekken om andere dan de in kolom 2 van deze bijlage of in bijlage XI vermelde redenen, moet ook duidelijk worden vermeld dat dit het geval is en welke de redenen zijn.
7. INFORMATIE OVER DE FYSISCH-CHEMISCHE EIGENSCHAPPEN VAN DE STOF
KOLOM 1
VERPLICHTE STANDAARDINFORMATIE
KOLOM 2
SPECIFIEKE REGELS VOOR AANPASSING VAN DE VOORSCHRIFTEN VAN KOLOM 1
7.15. Stabiliteit in organische oplosmiddelen en identiteit van relevante afbraakproducten
Alleen vereist indien de stabiliteit van de stof van cruciaal belang wordt geacht.
7.15. Het onderzoek behoeft niet te worden uitgevoerd indien de stof anorganisch is.
7.16. Dissociatieconstante
7.16. Het onderzoek behoeft niet te worden uitgevoerd:
```

### eu-reach-regulation-1907-2006 p-3fedf88ea9421417e85d8bb9 (cited by lk-930a5d87-4987-4e31-b467-3be4352cde96, lk-a449d7dc-fb25-43f0-a74f-803a38326563)

```text
h)
STOT bij eenmalige blootstelling;
i)
STOT bij herhaalde blootstelling;
j)
gevaar bij inademing.
Deze gevaren moeten op het veiligheidsinformatieblad altijd worden vermeld.
Voor registratieplichtige stoffen worden korte samenvattingen van de informatie die is afgeleid van de toepassing van de bijlagen VII tot en met XI opgenomen, en waar nodig eveneens een verwijzing naar de gebruikte testmethoden. Voor registratieplichtige stoffen omvat de informatie tevens het resultaat van de vergelijking van de beschikbare gegevens met de criteria in Verordening (EG) nr. 1272/2008 voor CMR, categorieën 1A en 1B, overeenkomstig punt 1.3.1 van bijlage I bij deze verordening.
11.1.1.
Voor elke gevarenklasse of onderverdeling daarvan moet informatie worden verstrekt. Wanneer wordt vermeld dat de stof of het mengsel niet is ingedeeld voor een specifieke gevarenklasse of onderverdeling daarvan, moet op het veiligheidsinformatieblad duidelijk worden vermeld of dat toe te schrijven is aan een gebrek aan gegevens, de technische onmogelijkheid om de gegevens te verkrijgen, geen afdoende gegevens of afdoende gegevens die niet volstaan voor indeling; in het laatste geval moet op het veiligheidsinformatieblad worden gespecificeerd: “gebaseerd op beschikbare gegevens; aan de indelingscriteria is niet voldaan.”.
11.1.2.
De gegevens die in dit punt worden vermeld moeten betrekking hebben op de stof of het mengsel zoals die in de handel worden gebracht. Voor een mengsel moeten de gegevens de toxicologische eigenschappen van het mengsel als geheel beschrijven, behalve wanneer artikel 6, lid 3, van Verordening (EG) nr. 1272/2008 van toepassing is. Indien beschikbaar moeten eveneens de relevante toxicologische eigenschappen van de gevaarlijke stoffen in een mengsel worden verstrekt, zoals de LD50, acute toxiciteitsschattingen of LC50.
11.1.3.
Wanneer er over de stof of het mengsel een groot aantal testgegevens bestaan, kan het nodig zijn de resultaten van de gebruikte kritische studies samen te vatten, bijvoorbeeld per blootstellingsroute.
11.1.4.
Wanneer niet is voldaan aan de indelingscriteria voor een specifieke gevarenklasse, moet informatie voor onderbouwing van die conclusie worden verstrekt.
11.1.5.
Informatie over waarschijnlijke blootstellingsrouten
Verstrek informatie over waarschijnlijke blootstellingsrouten en de effecten van de stof of het mengsel via elke mogelijke blootstellingsroute: inslikken, inademen of contact met de huid of de ogen. Indien de gezondheidseffecten niet bekend zijn, moet dat worden vermeld.
11.1.6.
```

### eu-reach-regulation-1907-2006 p-296eff7ee8ef4f3eb03a5fcb (cited by lk-930a5d87-4987-4e31-b467-3be4352cde96, lk-a449d7dc-fb25-43f0-a74f-803a38326563, lk-f49d3d8e-6cc7-46c1-8d86-b1d098b8d321)

```text
Symptomen die verband houden met de fysische, chemische en toxicologische eigenschappen
Beschrijf mogelijke schadelijke effecten voor de gezondheid en de symptomen die verband houden met blootstelling aan de stof of het mengsel en de ingrediënten of bekende bijproducten daarvan. Verstrek de beschikbare informatie over de symptomen die verband houden met de fysische, chemische en toxicologische eigenschappen van de stof of het mengsel na blootstelling. Beschrijf de eerste symptomen bij lage blootstelling tot de gevolgen van ernstige blootstelling, zoals “kan hoofdpijn en duizeligheid veroorzaken, gevolgd door flauwvallen of bewusteloosheid; grote dosissen kunnen tot coma en de dood leiden”.
11.1.7.
Uitgestelde en onmiddellijke effecten alsook chronische effecten van kortstondige en langdurige blootstelling
Verstrek informatie over de eventuele uitgestelde of onmiddellijke effecten die mogen worden verwacht na kortstondige of langdurige blootstelling. Verstrek eveneens informatie over acute en chronische gezondheidseffecten in verband met blootstelling van de mens aan de stof of het mengsel. Wanneer gegevens over gezondheidseffecten bij de mens niet beschikbaar zijn, moet de informatie over de experimentele gegevens worden samengevat, waarbij ofwel de gegevens over gezondheidseffecten bij dieren en de diersoorten dan wel de in-vitrotests en de celtypes duidelijk worden geïdentificeerd. Vermeld of de toxicologische gegevens op gegevens over gezondheidseffecten bij mensen of dieren dan wel op in-vitrotests zijn gebaseerd.
11.1.8.
Interactieve effecten
Vermeld informatie over interacties wanneer die relevant en beschikbaar is.
11.1.9.
Gebrek aan specifieke gegevens
Het is niet altijd mogelijk informatie over de gevaren van een stof of een mengsel te verkrijgen. Wanneer er geen gegevens over de specifieke stof of het specifieke mengsel beschikbaar zijn, mogen in voorkomend geval gegevens over soortgelijke stoffen of mengsels worden gebruikt, op voorwaarde dat de relevante soortgelijke stof of het relevante soortgelijke mengsel is vermeld. Wanneer specifieke gegevens niet worden gebruikt, of wanneer er geen gegevens beschikbaar zijn, moet dat duidelijk worden vermeld.
11.1.10.
Mengsels
Wanneer een mengsel niet op zijn gezondheidseffecten als geheel is getest, moet voor een bepaald gezondheidseffect relevante informatie over in rubriek 3 opgenomen relevante stoffen worden verstrekt.
11.1.11.
Informatie over het mengsel versus informatie over de stof
11.1.11.1. De stoffen in een mengsel kunnen in het lichaam op elkaar inwerken, wat resulteert in verschillende graden van absorptie, metabolisme en excretie. Bijgevolg kan de toxische werking veranderen en kan de totale toxiciteit van het mengsel verschillen van die van de stoffen die het bevat. Daarmee moet rekening worden gehouden bij de verstrekking van toxicologische informatie in dit punt van het veiligheidsinformatieblad.
11.1.11.2. Er moet worden overwogen of de concentratie van elke stof voldoende is om bij te dragen tot de algemene gezondheidseffecten van het mengsel. De informatie over toxische effecten moet voor elke stof worden verstrekt, behalve in de volgende gevallen:
a)
wanneer dezelfde informatie vaker voorkomt moet die voor het hele mengsel slechts één keer worden vermeld (bijvoorbeeld wanneer twee stoffen allebei braken en diarree veroorzaken);
```

### eu-reach-regulation-1907-2006 p-4794b072f761890c8e3fc02b (cited by lk-930a5d87-4987-4e31-b467-3be4352cde96, lk-f49d3d8e-6cc7-46c1-8d86-b1d098b8d321)

```text
b)
wanneer het onwaarschijnlijk is dat deze effecten zich zullen voordoen bij de aanwezige concentraties, zoals wanneer een licht irriterende stof tot onder een bepaalde concentratie in een niet-irriterende oplossing wordt verdund;
c)
wanneer er geen informatie over interacties tussen stoffen in een mengsel beschikbaar is, mogen geen veronderstellingen mogen gemaakt, maar moeten de gezondheidseffecten van elke stof afzonderlijk worden vermeld.
11.2 Informatie over andere gevaren
11.2.1. Hormoonontregelende eigenschappen
Vermeld voor de stoffen waarvan in punt 2.3 is vastgesteld dat zij hormoonontregelende eigenschappen hebben, informatie over schadelijke effecten van die hormoonontregelende eigenschappen voor de gezondheid, voor zover beschikbaar. Die informatie moet bestaan uit korte samenvattingen van de informatie die voortvloeit uit de toepassing van de beoordelingscriteria in de desbetreffende verordeningen (Verordeningen (EG) nr. 1907/2006, (EU) 2017/2100 en (EU) 2018/605) en die relevant is voor de beoordeling van hormoonontregelende eigenschappen voor de menselijke gezondheid.
11.2.2. Overige informatie
Andere relevante informatie over schadelijke gezondheidseffecten moet worden vermeld, ook al is die krachtens de indelingscriteria niet vereist.
12. RUBRIEK 12: Ecologische informatie
In deze rubriek van het veiligheidsinformatieblad wordt informatie verstrekt om het milieueffect van de stof of het mengsel te kunnen evalueren wanneer deze vrijkomen in het milieu. In de punten 12.1 tot en met 12.7 van het veiligheidsinformatieblad wordt een korte samenvatting van de gegevens verstrekt, alsook, wanneer die beschikbaar zijn, relevante testgegevens waarbij soort, middel, eenheden en duur en omstandigheden van de test duidelijk worden vermeld. Deze informatie kan nuttig zijn bij het reageren op lozingen en bij het evalueren van afvalverwerkingspraktijken, de beheersing van het vrijkomen van de stof of het mengsel, maatregelen bij het accidenteel vrijkomen van de stof of het mengsel, en het vervoer. Wanneer wordt vermeld dat een specifieke eigenschap niet van toepassing is (omdat uit de beschikbare gegevens blijkt dat de stof of het mengsel niet aan de indelingscriteria voldoet) of er over een specifieke eigenschap geen informatie beschikbaar is, moeten de redenen daarvoor worden aangegeven. Indien een stof of een mengsel niet is ingedeeld om een andere reden (bijvoorbeeld vanwege de technische onmogelijkheid om de gegevens te verkrijgen of omdat de gegevens geen uitsluitsel geven), moet dit ook duidelijk worden vermeld op het veiligheidsinformatieblad.
Sommige eigenschappen, zoals bioaccumulatie, persistentie en afbreekbaarheid, zijn specifiek voor een bepaalde stof, en voor zover beschikbaar en relevant moet die informatie worden verstrekt voor elke desbetreffende stof in het mengsel (d.w.z. die welke moeten worden vermeld in rubriek 3 van het veiligheidsinformatieblad en gevaarlijk zijn voor het milieu of PBT/zPzB-stoffen zijn). Er moet ook informatie worden verstrekt over gevaarlijke omzettingsproducten die ontstaan bij de afbraak van stoffen of mengsels.
De informatie in deze rubriek moet overeenkomen met de informatie die is verstrekt in de/het eventueel vereiste registratie en/of chemischeveiligheidsrapport en met de indeling van de stof of het mengsel.
Wanneer betrouwbare en relevante experimentele gegevens beschikbaar zijn, moeten die worden vermeld en gaan zij voor op informatie uit modellen.
12.1. Toxiciteit
Verstrek indien beschikbaar informatie over toxiciteit die gebaseerd is op gegevens van tests op waterorganismen en/of terrestrische organismen. Hieronder vallen relevante beschikbare gegevens over aquatische toxiciteit, zowel acuut als chronisch, voor vis, schaaldieren, algen en andere waterplanten. Vermeld voorts toxiciteitsgegevens over micro- en macro-organismen in de bodem en andere voor het milieu relevante organismen, zoals vogels, bijen en planten, voor zover deze beschikbaar zijn. Indien de stof of het mengsel remmende effecten op de activiteit van micro-organismen heeft, moet het mogelijke effect op rioolwaterzuiveringsinstallaties worden vermeld.
Wanneer geen experimentele gegevens beschikbaar zijn, moet de leverancier nagaan of betrouwbare en relevante informatie uit modellen kan worden verstrekt.
Voor registratieplichtige stoffen worden samenvattingen van de informatie die is afgeleid van de toepassing van de bijlagen VII tot en met XI bij deze verordening opgenomen.
12.2. Persistentie en afbreekbaarheid
Afbreekbaarheid is het vermogen van de stof of de relevante stoffen in een mengsel om in het milieu te worden afgebroken, hetzij langs biologische weg, hetzij via andere processen, zoals oxidatie of hydrolyse. Persistentie is het ontbreken van aangetoonde afbraak in de situaties die zijn omschreven in de punten 1.1.1 en 1.2.1 van bijlage XIII. Indien er testresultaten beschikbaar zijn die relevant zijn voor het beoordelen van de persistentie en de afbreekbaarheid, moeten die worden vermeld. Wanneer halveringstijden worden vermeld, moet worden verduidelijkt of deze betrekking hebben op mineralisatie of op primaire afbraak. Het vermogen van de stof of bepaalde stoffen in een mengsel om in rioolwaterzuiveringsinstallaties te worden afgebroken, moet eveneens worden vermeld.
```

### eu-reach-regulation-1907-2006 p-f39ceeea96378d640f295354 (context by lk-a449d7dc-fb25-43f0-a74f-803a38326563)

```text
10.6. Gevaarlijke ontledingsproducten
Vermeld bekende en redelijkerwijs te verwachten gevaarlijke ontledingsproducten die bij gebruik, opslag, lozing en verhitting worden geproduceerd. Gevaarlijke verbrandingsproducten moeten worden opgenomen in rubriek 5 van het veiligheidsinformatieblad.
11. RUBRIEK 11: Toxicologische informatie
Deze rubriek van het veiligheidsinformatieblad is hoofdzakelijk bedoeld voor gebruik door medici, professionals inzake veiligheid en gezondheid op het werk en toxicologen. Verstrek een beknopte maar volledige en begrijpelijke beschrijving van de verschillende toxicologische (gezondheids)effecten, alsook de beschikbare gegevens die voor de vaststelling van die effecten werden gebruikt, en in voorkomend geval eveneens informatie over toxicokinetiek, metabolisme en verspreiding. De informatie in deze rubriek moet overeenkomen met de informatie die is verstrekt in de/het eventueel vereiste registratie en/of chemischeveiligheidsrapport en met de indeling van de stof of het mengsel.
11.1. Informatie over gevarenklassen als omschreven in Verordening (EG) nr. 1272/2008
Verstrek informatie over de volgende relevante gevarenklassen:
a)
acute toxiciteit;
b)
huidcorrosie/-irritatie;
c)
ernstig oogletsel/oogirritatie;
d)
sensibilisatie van de luchtwegen/de huid;
e)
mutageniteit in geslachtscellen;
f)
carcinogeniteit;
g)
giftigheid voor de voortplanting;
```

### eu-reach-regulation-1907-2006 p-c1a584ed9b53ed62571869c0 (cited by lk-a9d74e8c-c177-4566-aeaf-6b3530f52519, lk-d62c79b0-24b6-445d-a5fc-c5dc29f37983)

```text
:
evaluatie van informatie over de mens;
stap 3
:
indeling en etikettering;
stap 4
:
bepaling van de DNEL's.
▼M51
De beoordeling moet ook betrekking hebben op alle nanovormen die onder de registratie vallen.
▼C1
1.0.4. De eerste drie stappen worden uitgevoerd voor elk effect waarover informatie beschikbaar is en worden in de desbetreffende rubriek van het chemischeveiligheidsrapport geregistreerd en indien vereist in de rubrieken 2 en 11 van het veiligheidsinformatieblad en overeenkomstig artikel 31 samengevat.
1.0.5. Voor effecten waarover geen relevante informatie beschikbaar is, wordt in de desbetreffende rubriek de zin „Deze informatie is niet beschikbaar.” vermeld. De motivering, met een verwijzing naar eventueel verricht literatuuronderzoek, wordt opgenomen in het technisch dossier.
1.0.6. Stap 4 van de beoordeling van de gevaren voor de gezondheid van de mens wordt uitgevoerd door de resultaten van de eerste drie stappen te integreren en wordt in de desbetreffende rubriek van het chemischeveiligheidsrapport opgenomen en in rubriek 8.1 van het veiligheidsinformatieblad samengevat.
1.1.
Stap 1
:
Evaluatie van andere informatie dan over de mens
1.1.1. De evaluatie van andere informatie dan over de mens omvat:
—
```

### eu-reach-regulation-1907-2006 p-840b099488d048cd20f0b759 (cited by lk-a9d74e8c-c177-4566-aeaf-6b3530f52519, lk-d62c79b0-24b6-445d-a5fc-c5dc29f37983)

```text
de identificatie van de gevaren voor het effect op basis van alle beschikbare andere informatie dan over de mens;
—
de bepaling van de kwantitatieve relatie tussen dosis (concentratie) en respons (effect).
1.1.2. Wanneer het niet mogelijk is de kwantitatieve relatie tussen dosis (concentratie) en respons (effect) te bepalen, moet dit worden gemotiveerd en moet een semi-kwantitatieve of kwalitatieve analyse worden opgenomen. Voor acute effecten bijvoorbeeld, is het meestal niet mogelijk de kwantitatieve relatie tussen dosis (concentratie) en respons (effect) te bepalen op basis van de resultaten van een test overeenkomstig de testmethoden van een verordening van de Commissie als bedoeld in artikel 13, lid 3. In die gevallen volstaat het te bepalen of en in welke mate de stof een inherent vermogen heeft om het effect te veroorzaken.
▼M10
1.1.3. Alle andere informatie dan over de mens die wordt gebruikt om een bepaald effect bij de mens te beoordelen en de relatie tussen dosis (concentratie) en respons (effect) te bepalen, dient kort te worden beschreven, indien mogelijk in de vorm van een of meer tabellen, waarbij onderscheid wordt gemaakt tussen in-vitro-informatie, in-vivo-informatie en andere informatie. De relevante testresultaten (zoals ATE, LD50, NO(A)EL of LO(A)EL) en testomstandigheden (zoals de duur van de test en de toedieningsweg) en andere relevante informatie dienen in internationaal erkende meeteenheden voor dat effect te worden vermeld.
▼C1
1.1.4. Indien er één onderzoek beschikbaar is, dient daarvan een uitgebreide onderzoekssamenvatting te worden gemaakt. Indien er verschillende onderzoeken over hetzelfde effect zijn, moeten normaal gesproken, rekening houdend met mogelijke variabelen (bijvoorbeeld testverloop, geschiktheid, relevantie van de testsoorten, kwaliteit van de resultaten) de onderzoeken die aanleiding geven tot de grootste zorg, worden gebruikt voor de bepaling van de DNEL's en moet een uitgebreide onderzoekssamenvatting worden gemaakt, die als onderdeel van het technisch dossier wordt opgenomen. Van alle sleutelgegevens die in de gevaarsbeoordeling worden gebruikt, dienen uitgebreide onderzoekssamenvattingen te worden gemaakt. Indien de onderzoeken die aanleiding geven tot de grootste zorg, niet worden gebruikt, moet hiervoor een volledige motivering worden gegeven, zulks niet alleen voor het gebruikte onderzoek maar ook voor alle onderzoeken die aanleiding tot meer zorg geven dan het gebruikte onderzoek, en deze motiveringen moeten in het technisch dossier worden opgenomen. Ongeacht of er al dan niet gevaren zijn vastgesteld, is het van belang rekening te houden met de geldigheid van het onderzoek.
1.2.
Stap 2
:
Evaluatie van informatie over de mens
Indien er geen informatie over de mens beschikbaar is, wordt in dit deel de verklaring „Er is geen informatie over de mens beschikbaar.”, opgenomen. Indien er echter wel informatie over de mens beschikbaar is, wordt die vermeld, indien mogelijk in de vorm van een tabel.
1.3.
Stap 3
:
Indeling en etikettering
▼M10
1.3.1. De juiste indeling, ontwikkeld overeenkomstig de criteria in Verordening (EG) nr. 1272/2008, dient te worden vermeld en gemotiveerd. Indien van toepassing worden specifieke concentratiegrenswaarden als gevolg van de toepassing van artikel 10 van Verordening (EG) nr. 1272/2008 en de artikelen 4 tot en met 7 van Richtlijn 1999/45/EG opgegeven en indien deze niet in bijlage VI, deel 3, bij Verordening (EG) nr. 1272/2008 zijn opgenomen, worden zij gemotiveerd.
▼M51
```

### eu-reach-regulation-1907-2006 p-f023f1676a2ab41d870ea666 (context by lk-a9d74e8c-c177-4566-aeaf-6b3530f52519)

```text
De beoordeling moet altijd een verklaring bevatten of de stof of, in voorkomend geval, nanovormen daarvan al dan niet voldoet of voldoen aan de criteria van Verordening (EG) nr. 1272/2008 voor indeling in de gevarenklasse „kankerverwekkendheid”, categorie 1A of 1B, in de gevarenklasse „mutageniteit in geslachtscellen”, categorie 1A of 1B, of in de gevarenklasse „voortplantingstoxiciteit”, categorie 1A of 1B.
1.3.2. Indien de informatie niet volstaat om te beslissen of een stof, of in voorkomend geval nanovormen daarvan, in een specifieke gevarenklasse of -categorie moet worden ingedeeld, dient de registrant te vermelden en te motiveren wat hij naar aanleiding daarvan heeft gedaan of besloten.
▼C1
1.4.
Stap 4
:
Bepaling van de DNEL(s)
1.4.1. Op basis van de resultaten van de stappen 1 en 2, onder a), worden voor de stof, gebaseerd op de te verwachten blootstellingsroute(n), -duur en -frequentie, een of meer DNEL(s) bepaald. ►M10 Het is mogelijk dat voor sommige gevarenklassen, in het bijzonder mutageniteit voor kiemcellen en kankerverwekkendheid, er op basis van de beschikbare informatie geen toxicologische drempelwaarde, en dus ook geen DNEL kan worden bepaald. ◄ Als dit op grond van de blootstellingsscenario's verantwoord is, kan met één DNEL worden volstaan. Rekening houdend met de beschikbare informatie en de blootstellingsscenario's in rubriek 9 van het chemischeveiligheidsrapport kan het echter nodig zijn voor elke relevante menselijke populatie (bijvoorbeeld werknemers, consumenten en mensen die indirect via het milieu kunnen worden blootgesteld) en mogelijkerwijs voor bepaalde kwetsbare deelpopulaties (zoals kinderen of zwangere vrouwen) en voor verschillende blootstellingsrouten een aparte DNEL te bepalen. Er dient een volledige motivering te worden gegeven, waarin onder andere de keuze van de gebruikte informatie, de blootstellingsroute (oraal, via de huid, inademing) en de duur en frequentie van de blootstelling aan de stof waarvoor de DNEL geldig is, worden vermeld. Als er waarschijnlijk sprake is van meer dan een blootstellingsroute, moet voor elke blootstellingsroute en voor de gecombineerde blootstelling via alle routen een DNEL worden bepaald. Bij de bepaling van de DNEL moet onder andere rekening worden gehouden met de volgende factoren:
a)
de onzekerheid die onder andere voortvloeit uit de variabiliteit in de experimentele informatie en de variatie binnen en tussen species;
b)
de aard en de ernst van het effect;
c)
de gevoeligheid van de menselijke deelpopulatie waarop de kwantitatieve en/of kwalitatieve informatie over de blootstelling betrekking heeft.
1.4.2. Als het niet mogelijk is een DNEL te bepalen, moet dit duidelijk worden vermeld en volledig worden gemotiveerd.
2. FYSISCH-CHEMISCHE GEVARENBEOORDELING
▼M10
2.1. De beoordeling van de gevaren van fysisch-chemische eigenschappen is bedoeld om de indeling van een stof overeenkomstig Verordening (EG) nr. 1272/2008 te bepalen.
2.2. De potentiële effecten op de gezondheid van de mens worden voor ten minste de volgende fysisch-chemische eigenschappen beoordeeld:
—
```

### eu-reach-regulation-1907-2006 p-68ffa760aeb7c1c0ef487b7f (context by lk-bf901166-bfe3-48e5-9a30-694353c8a615)

```text
3.1.3. Alle informatie die wordt gebruikt om de effecten op een specifiek milieucompartiment te beoordelen, dient kort te worden beschreven, indien mogelijk in de vorm van een of meer tabellen. De relevante testresultaten (zoals een LC50 of NOEC) en testomstandigheden (zoals de duur van de test en de toedieningsweg) en andere relevante informatie dienen in internationaal erkende meeteenheden voor dat effect te worden vermeld.
3.1.4. Alle informatie die wordt gebruikt om het uiteindelijke lot van de stof in het milieu te beoordelen, dient kort te worden beschreven, indien mogelijk in de vorm van een of meer tabellen. De relevante testresultaten en testomstandigheden en andere relevante informatie dienen in internationaal erkende meeteenheden voor dat effect te worden vermeld.
3.1.5. Indien er één onderzoek beschikbaar is, dient daarvan een uitgebreide onderzoekssamenvatting te worden gemaakt. Indien er verschillende onderzoeken naar hetzelfde effect zijn, moeten de onderzoeken die aanleiding geven tot de grootste zorg, worden gebruikt voor het trekken van een conclusie en moet een uitgebreide onderzoekssamenvatting van die onderzoeken worden gemaakt en als onderdeel van het technisch dossier worden opgenomen. Van alle sleutelgegevens die in de gevaarsbeoordeling worden gebruikt, dienen uitgebreide onderzoekssamenvattingen te worden gemaakt. Indien de onderzoeken die aanleiding geven tot de grootste zorg, niet worden gebruikt, moet hiervoor een volledige motivering worden gegeven, zulks niet alleen voor het gebruikte onderzoek maar ook voor alle onderzoeken die aanleiding tot meer zorg geven dan het gebruikte onderzoek, en deze motiveringen moeten in het technisch dossier worden opgenomen. Wanneer alle beschikbare onderzoeken erop wijzen dat er aan een stof geen gevaren verbonden zijn, dient er een algehele beoordeling van de geldigheid van alle onderzoeken te worden uitgevoerd.
3.2.
Stap 2
:
Indeling en etikettering
▼M51
3.2.1. De juiste indeling, ontwikkeld overeenkomstig de criteria in Verordening (EG) nr. 1272/2008, dient te worden vermeld en gemotiveerd. Elke M-factor die volgt uit de toepassing van artikel 10 van Verordening (EG) nr. 1272/2008, wordt vermeld en indien hij niet in bijlage VI, deel 3, bij Verordening (EG) nr. 1272/2008 is opgenomen, wordt hij gemotiveerd.
Deze vermelding en motivering worden ook toegepast op alle nanovormen die onder de registratie vallen.
3.2.2. Indien de informatie niet volstaat om te beslissen of een stof, of in voorkomend geval nanovormen daarvan, in een specifieke gevarenklasse of -categorie moet worden ingedeeld, dient de registrant te vermelden en te motiveren wat hij naar aanleiding daarvan heeft gedaan of besloten.
▼C1
3.3.
Stap 3
:
Bepaling van de PNEC
3.3.1. Op basis van de beschikbare informatie wordt voor elk milieucompartiment de PNEC bepaald. De PNEC kan worden berekend door een geschikte beoordelingsfactor toe te passen op de effectwaarden (zoals LC50 of NOEC). Een beoordelingsfactor geeft het verschil aan tussen de effectwaarden die voor een beperkt aantal soorten uit laboratoriumtesten zijn afgeleid, en de PNEC voor het milieucompartiment ( 32 ).
3.3.2. Als het niet mogelijk is de PNEC te bepalen, moet dit duidelijk worden vermeld en volledig worden gemotiveerd.
4. PBT- EN ZPZB-BEOORDELING
4.0. Inleiding
```

### eu-reach-regulation-1907-2006 p-ed4bf9216d9c5365b9f37521 (context by lk-c32aff15-706e-4435-97e2-85a03424a8bb)

```text
10.2.1.1. Werknemers
10.2.1.2. Consumenten
10.2.1.3. Indirecte blootstelling van mensen via het milieu
10.2.2. Milieu
10.2.2.1. Aquatisch compartiment (inclusief sediment)
10.2.2.2. Terrestrisch compartiment
10.2.2.3. Luchtcompartiment
10.2.2.4. Microbiologische activiteit in rioolwaterzuiveringsinstallaties
enz.
10.x. Algehele blootstelling (gecombineerd voor alle relevante bronnen waar de stof wordt uitgestoten/vrijkomt)
10.x.1 Gezondheid van de mens (gecombineerd voor alle blootstellingsrouten)
10.x.1.1.
10.x.2 Milieu (gecombineerd voor alle emissiebronnen)
10.x.2.1.
▼M58
BIJLAGE II
VOORSCHRIFTEN VOOR DE SAMENSTELLING VAN VEILIGHEIDSINFORMATIEBLADEN
DEEL A
0.1. Inleiding
0.1.1. Deze bijlage bevat de voorschriften die de leverancier moet naleven bij de samenstelling van een veiligheidsinformatieblad dat overeenkomstig artikel 31 voor een stof of een mengsel wordt verstrekt.
```

### eu-reach-regulation-1907-2006 p-8703571373963c5e50a73403 (cited by lk-c32aff15-706e-4435-97e2-85a03424a8bb; excerpt; retrieve the complete passage with source.passages)

```text
[... 276 characters before]
effende blootstellingsscenario(’s) als bijlage bij het veiligheidsinformatieblad gevoegd.
0.1.3. Het veiligheidsinformatieblad vermeldt in elk relevant onderdeel of het nanovormen bestrijkt en welke dat zijn, en koppelt de relevante veiligheidsinformatie aan elk van deze nanovormen. Zoals bepaald in bijlage VI wordt de term “nanovorm” in deze bijlage gebruikt voor een nanovorm of een verzameling van vergelijkbare nanovormen.
0.2. Algemene voorschriften voor de samenstelling van een veiligheidsinformatieblad
0.2.1. Het veiligheidsinformatieblad moet het gebruikers mogelijk maken de nodige maatregelen te nemen voor de bescherming van de gezondheid en de veiligheid op het werk en de bescherming van het milieu. De opsteller van het veiligheidsinformatieblad moet er rekening mee houden dat een veiligheidsinformatieblad zijn publiek moet voorlichten over de gevaren van een stof of mengsel en informatie moet verstrekken over hoe de stof of het mengsel veilig kan worden opgeslagen, gehanteerd en verwijderd.
0.2.2. De informatie die in veiligheidsinformatiebladen wordt verstrekt, moet ook voldoen aan de voorschriften van Richtlijn 98/24/EG. Het veiligheidsinformatieblad moet met name werkgevers in staat stellen na te gaan of er gevaarlijke chemische agentia op de werkplek aanwezig zijn en de eventuele risico’s van het gebruik ervan voor de veiligheid en de gezondheid van de werknemers te beoordelen.
0.2.3. De informatie in het veiligheidsinformatieblad moet duidelijk en beknopt zijn. Het veiligheidsinformatieblad moet worden opgesteld door een bevoegde persoon, die rekening houdt met de specifieke behoeften en kennis van het gebruikerspubliek, voor zover die bekend zijn. Leveranciers van stoffen en mengsels moeten ervoor zorgen dat die bevoegde personen de juiste opleiding, en ook bijscholing, krijgen.
0.2.4. In het veiligheidsinformatieblad moet eenvoudige, duidelijke en precieze taal worden gebruikt en moeten jargon, acroniemen en afkortingen worden vermeden. Vermeldingen zoals “kan gevaarlijk zijn”, “geen gevolgen voor de gezondheid”, “veilig in de meeste gebruiksomstandigheden”, “ongevaarlijk” of andere vermeldingen die erop wijzen dat de stof of het mengsel ongevaarlijk is of andere vermeldingen die niet in overeenstemming zijn met de indeling van die stof of dat mengsel, mogen niet worden gebruikt.
0.2.5. Op de eerste bladzijde moet de datum worden vermeld waarop het veiligheidsinformatieblad werd samengesteld. Wanneer een veiligheidsinformatieblad werd herzien en een nieuwe herziene versie aan de afnemers wordt verstrekt, moeten in rubriek 16 van het veiligheidsinformatieblad de wijzigingen onder de aandacht van de afnemers worden gebracht, tenzij de wijzigingen ergens anders zijn aangegeven. Voor de herziene veiligheidsinformatiebladen wordt op de eerste bladzijde de datum van de samenstelling (“Herziening: (datum)”) vermeld, alsook een of meer indicaties van welke versie vervangen is, zoals een versienummer, herzieningsnummer of datum van vervanging.
0.3. Vorm van het veiligheidsinformatieblad
0.3.1. Een veiligheidsinformatieblad heeft geen vaste lengte. De lengte van een veiligheidsinformatieblad staat in verhouding tot het gevaar dat de stof of het mengsel inhoudt, alsook tot de beschikbare informatie.
0.3.2. Alle bladzijden van een veiligheidsinformatieblad, me
[... 2507 characters after]
```

### eu-reach-regulation-1907-2006 p-847365c0b6b7cf4bcbbe2c88 (context by lk-c32aff15-706e-4435-97e2-85a03424a8bb)

```text
1. RUBRIEK 1: Identificatie van de stof of het mengsel en van de vennootschap/onderneming
In deze rubriek van het veiligheidsinformatieblad wordt voorgeschreven hoe de stof of het mengsel moet worden geïdentificeerd en hoe de geïdentificeerde vormen van gebruik, de naam van de leverancier van de stof of het mengsel en de contactgegevens van de leverancier van de stof of het mengsel, inclusief contactgegevens voor noodgevallen, in het veiligheidsinformatieblad moeten worden verstrekt.
1.1. Productidentificatie
Verstrek de productidentificatie overeenkomstig artikel 18, lid 2, van Verordening (EG) nr. 1272/2008 wanneer het een stof betreft, en overeenkomstig artikel 18, lid 3, onder a), van Verordening (EG) nr. 1272/2008 wanneer het een mengsel betreft, en zoals vermeld op het etiket in de officiële taal/talen van de lidstaat/lidstaten wanneer de stof of het mengsel in de handel is gebracht, tenzij de betrokken lidstaat/lidstaten anders bepaalt/bepalen.
Voor registratieplichtige stoffen moet de productidentificatie overeenkomen met de in de registratie opgegeven productidentificatie en moet het krachtens artikel 20, lid 3, van deze verordening toegekende registratienummer eveneens worden vermeld. Er mogen aanvullende identificaties worden verstrekt, ook als ze niet zijn gebruikt in de registratie.
Zonder afbreuk te doen aan de in artikel 39 van deze verordening vastgestelde verplichtingen voor downstreamgebruikers kan het deel van het registratienummer dat naar de individuele registrant van een gezamenlijke indiening verwijst worden weggelaten door een leverancier die een distributeur of een downstreamgebruiker is, op voorwaarde:
a)
dat de leverancier de verantwoordelijkheid op zich neemt om op verzoek het volledige registratienummer voor handhavingsdoeleinden te verstrekken of, wanneer hij niet over het volledige registratienummer beschikt, om het verzoek overeenkomstig punt b) door te sturen naar zijn leverancier, en
b)
dat de leverancier het volledige registratienummer aan de handhavingsautoriteit van de lidstaat (“de handhavingsautoriteit”) verstrekt binnen zeven dagen na ontvangst van een verzoek, dat ofwel direct uitgaat van de handhavingsautoriteit, ofwel is doorgestuurd door zijn afnemer, of dat de leverancier, wanneer hij niet over het volledige registratienummer beschikt, het verzoek binnen zeven dagen na het verzoek doorstuurt naar zijn leverancier en de handhavingsautoriteit daarvan tegelijkertijd op de hoogte stelt.
Er mag één veiligheidsinformatieblad worden verstrekt voor meer dan één stof of mengsel wanneer de informatie in dat veiligheidsinformatieblad voldoet aan de voorschriften van deze bijlage voor elk van die stoffen of mengsels.
Wanneer verschillende vormen van een stof worden behandeld in één veiligheidsinformatieblad, wordt de desbetreffende informatie voor elke vorm opgenomen, waarbij duidelijk wordt aangegeven welke informatie verband houdt met welke vorm. Als alternatief kan per vorm of per groep vormen een afzonderlijk veiligheidsinformatieblad worden opgesteld.
Als het veiligheidsinformatieblad betrekking heeft op een of meer nanovormen of stoffen die nanovormen omvatten, wordt dit aangegeven met het woord “nanovorm”.
Andere identificatiemiddelen
Eventueel mogen ook andere namen of synoniemen waarmee de stof of het mengsel is geëtiketteerd of waaronder het algemeen bekend is, worden verstrekt.
Wanneer het mengsel een unieke formule-identificatie (UFI) heeft overeenkomstig deel A, punt 5, van bijlage VIII bij Verordening (EG) nr. 1272/2008 en die UFI in het veiligheidsinformatieblad wordt vermeld, wordt de UFI in dit punt vermeld.
1.2. Relevant geïdentificeerd gebruik van de stof of het mengsel en ontraden gebruik
Geef ten minste een korte beschrijving van het voor de afnemer(s) van de stof of het mengsel relevant geïdentificeerd gebruik (bijvoorbeeld reiniging van de vloer, industrieel gebruik bij de productie van polymeren, professioneel gebruik in reinigingsmiddelen).
Vermeld in voorkomend geval het door de leverancier ontraden gebruik, en de redenen daarvoor. Dit hoeft geen volledige lijst te zijn.
Indien een chemischeveiligheidsrapport vereist is, moet de informatie in dit punt van het veiligheidsinformatieblad overeenstemmen met het geïdentificeerde gebruik in het chemischeveiligheidsrapport en de blootstellingsscenario’s van het chemischeveiligheidsrapport als beschreven in de bijlage bij het veiligheidsinformatieblad.
```

### eu-reach-regulation-1907-2006 p-8f7973d9fab3b6112ac80e57 (cited by lk-c32ed4b8-8be3-4f4e-9af0-069be37cf94a, lk-e7a14c51-dfc6-41f2-b448-2107f4e018b2)

```text
Opmerking 1: Indien het technisch niet mogelijk is of uit wetenschappelijk oogpunt niet noodzakelijk lijkt bepaalde informatie te verstrekken, dienen de redenen daarvoor overeenkomstig de desbetreffende bepalingen duidelijk te worden vermeld.
Opmerking 2: Het is mogelijk dat de registrant wil verklaren dat bepaalde in het registratiedossier ingediende informatie commercieel gevoelig is en dat de verspreiding ervan hem uit commercieel oogpunt schade zou kunnen berokkenen. Indien dit het geval is, dient hij een lijst hiervan te verstrekken en een motivering in te dienen.
▼C1
IN ARTIKEL 10, ONDER a), i) TOT EN MET v), BEDOELDE INFORMATIE
1. ALGEMENE INFORMATIE OVER DE REGISTRANT
1.1. Registrant
▼M70
1.1.1. Naam, adres, telefoonnummer en e-mailadres
▼C1
1.1.2. Contactpersoon
1.1.3. Ligging van de locatie(s) waar de productie en het eigen gebruik van de registrant plaatsvinden, voor zover van toepassing
▼M70
1.1.4. Indien overeenkomstig artikel 8, lid 1, een enige vertegenwoordiger is aangewezen, de volgende informatie over de buiten de Unie gevestigde natuurlijke of rechtspersoon die de enige vertegenwoordiger heeft aangewezen: naam, adres, telefoonnummer, e-mailadres, contactpersoon, ligging van de productielocatie(s) of formuleringslocatie(s), indien van toepassing, website van de onderneming, indien van toepassing, en het (de) nationale identificatienummer(s) van de onderneming, indien van toepassing.
▼M70
1.2. Gezamenlijke indiening van de gegevens
De artikelen 11 en 19 voorzien in de mogelijkheid dat een hoofdregistrant delen van de registratieinformatie namens andere registranten indient.
Wanneer de hoofdregistrant overeenkomstig artikel 11, lid 1, de in artikel 10, punt a), iv), vi), vii) en ix), bedoelde informatie indient, beschrijft de hoofdregistrant overeenkomstig de punten 2.3.1 tot en met 2.3.4 en punt 2.4 van deze bijlage de samenstelling(en), nanovorm of reeks soortgelijke nanovormen waarop deze informatie betrekking heeft. Elke registrant die gebruikmaakt van door de hoofdregistrant ingediende informatie, geeft aan op welke samenstelling, nanovorm of reeks vergelijkbare nanovormen van de stof die hij overeenkomstig artikel 10, punt a), ii), en artikel 11, lid 1, identificeert, de aldus ingediende informatie betrekking heeft.
Wanneer een registrant overeenkomstig artikel 11, lid 3, afzonderlijk de in artikel 10, punt a), iv), vi), vii) of ix), bedoelde informatie indient, beschrijft hij overeenkomstig de punten 2.3.1 tot en met 2.3.4 en punt 2.4 van deze bijlage de samenstelling(en), nanovorm of reeks soortgelijke nanovormen van de stof waarop deze informatie betrekking heeft.
▼C1
1.3. Overeenkomstig artikel 4 aangewezen derden
```

### eu-reach-regulation-1907-2006 p-6543d5bc5933b914f2900337 (cited by lk-c32ed4b8-8be3-4f4e-9af0-069be37cf94a, lk-e7a14c51-dfc6-41f2-b448-2107f4e018b2)

```text
▼M70
1.3.1. Naam, adres, telefoonnummer en e-mailadres
▼C1
1.3.2. Contactpersoon
2. IDENTIFICATIE VAN DE STOF
▼M51
Voor elke stof moet de in deze rubriek vermelde informatie voldoende zijn om deze te kunnen identificeren en om de verschillende nanovormen te karakteriseren. Indien het technisch niet mogelijk is of uit wetenschappelijk oogpunt niet nodig lijkt informatie te verstrekken over een of meer onderdelen, dienen de redenen daarvoor duidelijk te worden vermeld.
▼M70
2.1. Naam en andere aanduiding(en) van elke stof
2.1.1. Naam of namen volgens de IUPAC-nomenclatuur. Indien niet beschikbaar, andere internationale chemische naam of namen
▼C1
2.1.2. Andere namen (triviale naam, handelsnaam, afkorting)
▼M70
2.1.3. EG-nummer, d.w.z. Einecs-, Elincs- of NLP-nummer, of het door het Agentschap toegekende nummer (indien beschikbaar en van toepassing)
▼C1
2.1.4. CAS-naam en CAS-nummer (indien beschikbaar)
▼M70
2.1.5. Andere identificatiecode, zoals douanenummer (indien beschikbaar)
2.2. Informatie over de molecuulformule en structuurformule of kristalstructuur van elke stof
2.2.1. Molecuul- en structuurformule (met Smiles-notatie en een andere weergave indien beschikbaar) en beschrijving van kristalstructuur/-structuren
```

### eu-reach-regulation-1907-2006 p-d13ec7d7480629f6cc4095b7 (context by lk-e7a14c51-dfc6-41f2-b448-2107f4e018b2)

```text
▼C1
2.2.2 Informatie over de optische activiteit en de typische verhouding van de (stereo-)isomeren (indien beschikbaar en van toepassing)
2.2.3. Molecuulgewicht of spreiding van het molecuulgewicht
▼M51
2.3. Samenstelling van elke stof. Indien een registratie betrekking heeft op een of meer nanovormen, moeten deze nanovormen overeenkomstig punt 2.4 van deze bijlage worden gekarakteriseerd.
▼M70
2.3.1. Zuiverheidsgraad (%), indien van toepassing
2.3.2. Namen van bestanddelen en verontreinigingen
In geval van een stof met een onbekende of variabele samenstelling, complexe reactieproducten of biologische materialen (UVCB):
—
namen van bestanddelen die aanwezig zijn in een concentratie van ≥ 10 %;
—
namen van bekende bestanddelen die aanwezig zijn in een concentratie van < 10 %;
—
voor bestanddelen die niet afzonderlijk kunnen worden geïdentificeerd, een beschrijving van groepen bestanddelen op basis van de chemische aard ervan;
—
beschrijving van de oorsprong of herkomst en het fabricageprocédé.
2.3.3. Typische concentratie en concentratiebereik (in procenten) van bestanddelen, groepen bestanddelen die niet afzonderlijk kunnen worden geïdentificeerd en verontreinigingen als gespecificeerd in punt 2.3.2
2.3.4. Benaming en typische concentratie en concentratiebereik (in procenten) van additieven
2.3.5. Alle noodzakelijke kwalitatieve analytische gegevens die specifiek zijn voor de identificatie van de stof, zoals ultraviolet, infrarood, nucleaire magnetische resonantie, massaspectrum of diffractie
```

### eu-reach-regulation-1907-2006 p-09a73b5aed3876a33ebf00b5 (context by lk-f2aa3dc0-50f4-4a14-9ee5-332f1162bb48)

```text
— indien de stof slecht oplosbaar is in water (minder dan 1 mg/l), of
— voor nanovormen met een lage oplossingssnelheid in de relevante testmedia.
▼M51
9.1.4. Onderzoek naar ademhalingsremming met actief slib
9.1.4. Het onderzoek behoeft niet te worden uitgevoerd:
— indien er geen emissies zijn naar de rioolzuiveringsinstallatie, of
— indien mitigerende factoren erop wijzen dat microbiële toxiciteit onwaarschijnlijk is, bijvoorbeeld indien de stof zeer slecht in water oplosbaar is, of
— indien gebleken is dat de stof gemakkelijk biologisch afbreekbaar is en de gebruikte testconcentraties binnen het concentratiebereik liggen dat kan worden verwacht in het water dat in een rioolwaterzuiveringsinstallatie terechtkomt.
Voor nanovormen mag niet van het onderzoek worden afgezien uitsluitend op grond van een zeer slechte oplosbaarheid in water.
Het onderzoek kan worden vervangen door een test op remming van de nitrificatie als uit de beschikbare gegevens blijkt dat de stof naar verwachting de groei of functie van micro-organismen, in het bijzonder in nitrificerende bacteriën, zal remmen.
9.2. Afbraak
►M70
9.2. Nadere informatie over de afbraak wordt verkregen of nadere tests op afbreekbaarheid als beschreven in bijlage IX, worden voorgesteld indien uit de overeenkomstig bijlage I uitgevoerde chemischeveiligheidsbeoordeling blijkt dat de afbraak van de stof nader moet worden onderzocht. Dat zou bijvoorbeeld het geval kunnen zijn indien aanvullende informatie over afbraak als bedoeld in punt 3.2.1 van bijlage XIII, nodig is om overeenkomstig punt 2.1 van die bijlage de PBT- of zPzB-eigenschappen van de stof te beoordelen.
Voor nanovormen die niet oplosbaar zijn en geen hoge oplossingssnelheid hebben, moet bij deze test(s) de morfologische transformatie (bv. onomkeerbare veranderingen in de grootte, vorm en oppervlakte-eigenschappen van deeltjes, coatingverlies), chemische transformatie (bv. oxidatie, reductie) en overige abiotische afbraak (bv. fotolyse) in aanmerking worden genomen.
De keuze van de geschikte test(s) wordt bepaald op basis van de resultaten van de chemischeveiligheidsbeoordeling.
Indien voor het genereren van aanvullende informatie verdere tests overeenkomstig bijlage IX noodzakelijk zijn, stelt de registrant dergelijke tests voor of kan het Agentschap deze verplicht stellen. ◄
9.2.2. Abiotisch
9.2.2.1. Hydrolyse als functie van de pH
►M70
9.2.2.1. In de volgende gevallen hoeft het onderzoek niet te worden uitgevoerd:
```

### eu-reach-regulation-1907-2006 p-a4ae69ab529365ecac9676c7 (context by lk-f49d3d8e-6cc7-46c1-8d86-b1d098b8d321)

```text
Wanneer geen experimentele gegevens beschikbaar zijn, moet de leverancier nagaan of betrouwbare en relevante informatie uit modellen kan worden verstrekt.
Voor zover beschikbaar en relevant moet de informatie worden verstrekt voor elke individuele stof in het mengsel die overeenkomstig de voorschriften in rubriek 3 van het veiligheidsinformatieblad moet worden vermeld.
12.3. Bioaccumulatie
Bioaccumulatie is het vermogen van de stof of van bepaalde stoffen in een mengsel om zich in biota te accumuleren en uiteindelijk in de voedselketen te worden opgenomen. Testresultaten die relevant zijn voor het beoordelen van de bioaccumulatie moeten worden verstrekt, met vermelding van de verdelingscoëfficiënt octanol/water (Kow) en de bioconcentratiefactor (BCF), of van andere relevante parameters in verband met bioaccumulatie, indien beschikbaar.
Wanneer geen experimentele gegevens beschikbaar zijn, moet worden nagegaan of modelvoorspellingen kunnen worden verstrekt.
Voor zover beschikbaar en relevant moet de informatie worden verstrekt voor elke individuele stof in het mengsel die overeenkomstig de voorschriften in rubriek 3 van het veiligheidsinformatieblad moet worden vermeld.
12.4. Mobiliteit in de bodem
Mobiliteit in de bodem is het vermogen van de stof of de bestanddelen van een mengsel om, indien zij in het milieu terechtkomen, door natuurkrachten te worden getransporteerd naar het grondwater of tot op een afstand van de plaats waar zij zijn vrijgekomen. Vermeld indien beschikbaar de mogelijke mobiliteit in de bodem. Informatie over mobiliteit in de bodem kan worden verzameld uit relevante mobiliteitsgegevens zoals studies over adsorptie of uitspoeling, bekende of voorspelde verspreiding over milieucompartimenten, of oppervlaktespanning. Zo kan bijvoorbeeld de adsorptiecoëfficiënt van de bodem (Koc) worden voorspeld aan de hand van de Kow. Uitspoeling en mobiliteit kunnen met modellen worden voorspeld.
Voor zover beschikbaar en relevant moet de informatie worden verstrekt voor elke individuele stof in het mengsel die overeenkomstig de voorschriften in rubriek 3 van het veiligheidsinformatieblad moet worden vermeld.
12.5. Resultaten van PBT- en zPzB-beoordeling
Indien een chemischeveiligheidsrapport vereist is, moeten de resultaten van de PBT- en zPzB-beoordeling als vermeld in het chemischeveiligheidsrapport worden verstrekt.
12.6. Hormoonontregelende eigenschappen
Vermeld voor de stoffen waarvan in punt 2.3 is vastgesteld dat zij hormoonontregelende eigenschappen hebben, informatie over schadelijke milieueffecten van die hormoonontregelende eigenschappen, voor zover beschikbaar. Die informatie moet bestaan uit korte samenvattingen van de informatie die voortvloeit uit de toepassing van de beoordelingscriteria in de desbetreffende verordeningen (Verordeningen ((EG) nr. 1907/2006, (EU) 2017/2100 en (EU) 2018/605) en die relevant is voor de beoordeling van hormoonontregelende eigenschappen voor het milieu.
12.7. Andere schadelijke effecten
Vermeld indien beschikbaar informatie over andere schadelijke milieueffecten, bijvoorbeeld het milieutraject (blootstelling), vermogen tot vorming van fotochemische ozon, ozonafbrekend vermogen of aardopwarmingspotentieel.
13. RUBRIEK 13: Instructies voor verwijdering
Deze rubriek van het veiligheidsinformatieblad bevat informatie over een passend afvalbeheer voor de stof of het mengsel en/of de recipiënt om de lidstaat waar het veiligheidsinformatieblad wordt verstrekt te helpen om veilige en milieuvriendelijke afvalbeheersopties vast te stellen die in overeenstemming zijn met de vereisten van Richtlijn 2008/98/EG van het Europees Parlement en de Raad ( 40 ). De informatie in rubriek 8 moet worden aangevuld met relevante informatie voor de veiligheid van personen die het afval verwijderen of verwerken.
Indien een chemischeveiligheidsrapport vereist is en een analyse van de afvalfase is uitgevoerd, moet de informatie over afvalbeheermaatregelen overeenstemmen met het geïdentificeerde gebruik in het chemischeveiligheidsrapport en de blootstellingsscenario’s van het chemischeveiligheidsrapport als beschreven in de bijlage bij het veiligheidsinformatieblad.
13.1. Afvalverwerkingsmethoden
Dit punt van het veiligheidsinformatieblad:
```

