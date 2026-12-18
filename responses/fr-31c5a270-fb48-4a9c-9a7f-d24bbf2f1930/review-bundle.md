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
  "seconds": 10.9,
  "detail": "run by the remote factory executor at 6ec97da7694056dd28a1ae96dbdefae960e4ce58"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 3.5,
  "detail": "run by the remote factory executor at 6ec97da7694056dd28a1ae96dbdefae960e4ce58"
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

## lk-42fef245-bc74-4d86-b9b0-24148f6e7831

- inputSha256: `2f25c2e04aa2ca7eb60330f0610ee8f1ff4f3572b564fbfce5b6b8026f075725`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-92fedb2b5be912396f13b1cd (context), eu-reach-regulation-1907-2006/p-3c336f76d9f425152dc4d20b (cited), eu-reach-regulation-1907-2006/p-fbb004fdc46020524e617224 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-42fef245-bc74-4d86-b9b0-24148f6e7831","kind":"obligation","title":"REACH Annex I 0.2 — competent chemical safety assessors","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-3c336f76d9f425152dc4d20b","quote":"De chemischeveiligheidsbeoordeling wordt opgesteld door een of meerdere bevoegde personen die over de nodige ervaring beschikken en de juiste opleiding, waaronder opfriscursussen, hebben genoten."}],"actor":{"text":"Manufacturer or importer required to prepare an Annex I chemical safety assessment.","evidenceIds":["e1"]},"action":{"text":"Ensure the assessment is prepared by one or more competent persons with necessary experience and appropriate training, including refresher courses.","evidenceIds":["e1"]},"conditions":[{"text":"Chemical safety assessment required.","evidenceIds":["e1"]}],"limitations":["No particular qualification or training frequency is specified in this passage.","Actual locator: Annex I, not the mechanical Art. 135 index label. Draft reading of archived Dutch consolidation of 22 June 2026; verify authentic text, amendments, scope, effective period and exceptions independently. No executable rule."]}
```

## lk-5d14c9ec-04f7-4e16-904a-a7f5e2a53a01

- inputSha256: `9a91ec56d63cfba0ee1de0f25281aaf5808a8982ac31459a927f6ae16f53df8a`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-14ad7ac1a1c34e22d10431d7 (context), eu-reach-regulation-1907-2006/p-30dfeea3a813cb363dafde9a (cited), eu-reach-regulation-1907-2006/p-81ae187bbd7667c7a7834308 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-5d14c9ec-04f7-4e16-904a-a7f5e2a53a01","kind":"obligation","title":"REACH Annex I 5.2.2 — life-cycle emissions estimation","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-30dfeea3a813cb363dafde9a","quote":"Voor het ramen van de emissie worden alle emissies meegerekend die tijdens alle relevante onderdelen van de levenscyclus van de stof voortkomen uit de vervaardiging en alle vormen van geïdentificeerd gebruik."},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-30dfeea3a813cb363dafde9a","quote":"Bij de schatting van de emissie wordt ervan uitgegaan dat de in het blootstellingsscenario beschreven risicobeheersmaatregelen en operationele omstandigheden zijn toegepast."}],"actor":{"text":"Actor estimating emissions for an Annex I exposure assessment.","evidenceIds":["e1","e2"]},"action":{"text":"Include emissions from manufacture and identified uses over all relevant life-cycle stages, assuming the scenario's operational conditions and risk-management measures are applied.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Emission estimation as part of the relevant chemical safety assessment.","evidenceIds":["e1","e2"]}],"limitations":["Annex I 5.2.2; check specific waste, article-life and nanoform provisions. Not an independent company-wide emissions reporting obligation.","Draft reading of the archived Dutch consolidation of 22 June 2026. Verify authentic publication, amendments, effective period, scope and exceptions independently. Empty arrays do not establish absence of conditions or exceptions. No executable rule."]}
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

## lk-bf901166-bfe3-48e5-9a30-694353c8a615

- inputSha256: `f061f806d68007cd695f8749c3ae825fcc6a7c9494184688c0faa6c8575c8587`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-68ffa760aeb7c1c0ef487b7f (context), eu-reach-regulation-1907-2006/p-0dcbd6b4cfd57498f8e06081 (cited), eu-reach-regulation-1907-2006/p-14ad7ac1a1c34e22d10431d7 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-bf901166-bfe3-48e5-9a30-694353c8a615","kind":"obligation","title":"REACH Annex I 4.0.2 — PBT and vPvB assessment reporting","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-0dcbd6b4cfd57498f8e06081","quote":"De PBT- en zPzB-beoordeling omvat de volgende twee stappen, die duidelijk als zodanig in deel B, punt 8, van het chemischeveiligheidsrapport worden vermeld."},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-0dcbd6b4cfd57498f8e06081","quote":"vergelijking met de criteria;"},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-0dcbd6b4cfd57498f8e06081","quote":"karakterisering van de emissie."},{"id":"e4","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-0dcbd6b4cfd57498f8e06081","quote":"De beoordeling wordt tevens samengevat in rubriek 12 van het veiligheidsinformatieblad."}],"actor":{"text":"Actor preparing an Annex I PBT/vPvB assessment.","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"Identify the criteria-comparison and emission-characterisation steps in Part B section 8 of the chemical safety report and summarise the assessment in SDS section 12.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"PBT/vPvB assessment under Annex I.","evidenceIds":["e1","e2","e3","e4"]}],"limitations":["Read section 4.2 for the condition triggering emission characterisation. This proposition does not classify any specific substance.","Actual locator: Annex I, not the mechanical Art. 135 index label. Draft reading of archived Dutch consolidation of 22 June 2026; verify authentic text, amendments, scope, effective period and exceptions independently. No executable rule."]}
```

## lk-d62c79b0-24b6-445d-a5fc-c5dc29f37983

- inputSha256: `6b6272ac6999954e7d2b05898bc4fef82eafff618f4247615b4c77e8852d0576`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-d46b4cb1dd5127f2324400a5 (context), eu-reach-regulation-1907-2006/p-c1a584ed9b53ed62571869c0 (cited), eu-reach-regulation-1907-2006/p-840b099488d048cd20f0b759 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-d62c79b0-24b6-445d-a5fc-c5dc29f37983","kind":"obligation","title":"REACH Annex I 1.0.5 — missing human hazard information","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-c1a584ed9b53ed62571869c0","quote":"Voor effecten waarover geen relevante informatie beschikbaar is, wordt in de desbetreffende rubriek de zin „Deze informatie is niet beschikbaar.” vermeld."},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-c1a584ed9b53ed62571869c0","quote":"De motivering, met een verwijzing naar eventueel verricht literatuuronderzoek, wordt opgenomen in het technisch dossier."}],"actor":{"text":"Actor conducting an Annex I human-health hazard assessment.","evidenceIds":["e1","e2"]},"action":{"text":"Explicitly state that relevant information is unavailable for affected endpoints and include justification in the technical dossier, referencing any literature search performed.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Relevant information on an effect unavailable.","evidenceIds":["e1","e2"]}],"limitations":["Unavailable information is not evidence that an effect does not occur.","Actual locator: Annex I, not the mechanical Art. 135 index label. Draft reading of archived Dutch consolidation of 22 June 2026; verify authentic text, amendments, scope, effective period and exceptions independently. No executable rule."]}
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

