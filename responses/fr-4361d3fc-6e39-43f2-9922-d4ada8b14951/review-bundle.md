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
  "seconds": 11.5,
  "detail": "run by the remote factory executor at 4bb247056439eb4027882cbb19ec8263be83c099"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 3.8,
  "detail": "run by the remote factory executor at 4bb247056439eb4027882cbb19ec8263be83c099"
 }
]
```

## lk-571bb802-4dd9-413c-8d81-614ae7b997bd

- inputSha256: `251809eef972e7ad6b2f5436ab1de75c787799e76caa29e5a663108aad14ab03`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-930f6f0e953276d4233783d4 (context), eu-clp-regulation-1272-2008/p-bc725bdef10cab3ee3818411 (cited), eu-clp-regulation-1272-2008/p-6a5e88047de7e6da52a8fab3 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-571bb802-4dd9-413c-8d81-614ae7b997bd","kind":"exception","title":"CLP Annex VI Note N: refining history","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-bc725bdef10cab3ee3818411","quote":"De geharmoniseerde indeling van de stof als kankerverwekkend is van toepassing, tenzij kan worden aangetoond dat volledig bekend is hoe de raffinage daarvan is verlopen en kan worden aangetoond dat zij is geproduceerd uit een stof die niet kankerverwekkend is, in welk geval ook voor die gevarenklasse de stof overeenkomstig titel II van deze verordening wordt ingedeeld."}],"actor":{"text":"Classifier","evidenceIds":["e1"]},"action":{"text":"For an entry carrying Note N, use Title II for carcinogenicity instead of the harmonised classification only if the entire refining history is known and production from a non-carcinogenic substance can be demonstrated.","evidenceIds":["e1"]},"limitations":["Draft reading of archived CLP consolidated Dutch text of 1 July 2026; package rq-22841224c3fe06574c0d00e9255691e9. Verify authentic publication, amendments, referenced annexes, table columns and applicable notes.","Annex VI wording is not Article 62 despite inherited index labels. No automatic classification of mixtures, workplace exposure threshold, or executable rule. Verify precise substance identity, applicable entry notes, product-specific safety data sheets and role. Empty arrays do not establish absence of conditions or exceptions."]}
```

## lk-5b62a318-bf1a-475c-8afb-7af71c49e1f4

- inputSha256: `338295f91a66551fe35b99902f2db9866f5e75433c25af5aa2302fed2368d5d2`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-20a09a9fee64c7c5c3456f6c (context), eu-clp-regulation-1272-2008/p-d520f30170dc33374bf3e302 (cited), eu-clp-regulation-1272-2008/p-1350f41e21f60fd637b41dbd (context)

```json
{"schemaVersion":"1.1.0","id":"lk-5b62a318-bf1a-475c-8afb-7af71c49e1f4","kind":"threshold","title":"CLP Annex VI Note 11: aggregate boron compounds","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-d520f30170dc33374bf3e302","quote":"Mengsels moeten als giftig voor de voortplanting worden ingedeeld als de som van de concentraties van afzonderlijke boorverbindingen die als giftig voor de voortplanting zijn ingedeeld in het in de handel gebrachte mengsel 0,3 % of meer bedraagt."}],"actor":{"text":"Classifier","evidenceIds":["e1"]},"action":{"text":"Where Note 11 applies, classify the mixture as toxic to reproduction if the summed concentrations of individually classified reprotoxic boron compounds in the marketed mixture meet or exceed the stated threshold.","evidenceIds":["e1"]},"quantities":[{"text":"At least 0.3%.","evidenceIds":["e1"]}],"limitations":["Draft reading of archived CLP consolidated Dutch text of 1 July 2026; package rq-22841224c3fe06574c0d00e9255691e9. Verify authentic publication, amendments, referenced annexes, table columns and applicable notes.","Annex VI wording is not Article 62 despite inherited index labels. No automatic classification of mixtures, workplace exposure threshold, or executable rule. Verify precise substance identity, applicable entry notes, product-specific safety data sheets and role. Empty arrays do not establish absence of conditions or exceptions."]}
```

## lk-62b882e4-d7d6-423f-8681-46ae1b1b19b7

- inputSha256: `855077234fbe7370b62983ba605e6d7727868d709fdf507988cefbc9e020577c`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-930f6f0e953276d4233783d4 (context), eu-clp-regulation-1272-2008/p-bc725bdef10cab3ee3818411 (cited), eu-clp-regulation-1272-2008/p-6a5e88047de7e6da52a8fab3 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-62b882e4-d7d6-423f-8681-46ae1b1b19b7","kind":"exception","title":"CLP Annex VI Note Q: fibre biopersistence evidence","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-bc725bdef10cab3ee3818411","quote":"De geharmoniseerde indeling van de stof als kankerverwekkend is van toepassing, tenzij zij aan een van de volgende voorwaarden voldoet:"},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-bc725bdef10cab3ee3818411","quote":"— bij bepaling van de biologische persistentie in een kortdurende inhalatietest is gebleken dat de vezels met een lengte van meer dan 20 μm een gewogen halfwaardetijd van minder dan tien dagen hebben, of"},{"id":"e3","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-bc725bdef10cab3ee3818411","quote":"— bij bepaling van de biologische persistentie in een kortdurende intratracheale instillatietest is gebleken dat de vezels langer dan 20 μm een gewogen halfwaardetijd van minder dan 40"},{"id":"e4","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-bc725bdef10cab3ee3818411","quote":"dagen hebben, of"},{"id":"e5","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-bc725bdef10cab3ee3818411","quote":"— uit een adequate intraperitoneale test is geen bovenmatige kankerverwekkendheid gebleken, of"},{"id":"e6","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-bc725bdef10cab3ee3818411","quote":"— afwezigheid van substantiële pathogeniteit of neoplastische veranderingen in een geschikte inhalatietest op lange termijn."}],"actor":{"text":"Classifier","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"action":{"text":"For an entry carrying Note Q, the harmonised carcinogenic classification applies unless at least one of the specified test-based conditions is fulfilled. Do not infer this exemption from a trade name or fibre type.","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"quantities":[{"text":"For fibres longer than 20 μm: weighted half-life under 10 days in the specified inhalation test or under 40 days in the specified intratracheal instillation test; alternative qualifying evidence is described in the other two test conditions.","evidenceIds":["e1","e2","e3","e4","e5","e6"]}],"limitations":["Draft reading of archived CLP consolidated Dutch text of 1 July 2026; package rq-22841224c3fe06574c0d00e9255691e9. Verify authentic publication, amendments, referenced annexes, table columns and applicable notes.","Annex VI wording is not Article 62 despite inherited index labels. No automatic classification of mixtures, workplace exposure threshold, or executable rule. Verify precise substance identity, applicable entry notes, product-specific safety data sheets and role. Empty arrays do not establish absence of conditions or exceptions."]}
```

## lk-7d2615ac-f0d3-4ea6-96bd-0729268be76c

- inputSha256: `117260b0badb867385547ef44c04a8807677268a2bf13aa2b364c9cc2c2bc135`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-448cc3f543ca53a8d02bfbe8 (context), eu-clp-regulation-1272-2008/p-930f6f0e953276d4233783d4 (cited), eu-clp-regulation-1272-2008/p-bc725bdef10cab3ee3818411 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7d2615ac-f0d3-4ea6-96bd-0729268be76c","kind":"exception","title":"CLP Annex VI Note J: documented benzene content","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-930f6f0e953276d4233783d4","quote":"De geharmoniseerde indeling van de stof als kankerverwekkend of mutageen is van toepassing, tenzij kan worden aangetoond dat zij minder dan 0,1 % (g/g) benzeen (Einecs-nr. 200-753-7) bevat, in welk geval ook voor die gevarenklassen de stof overeenkomstig titel II van deze verordening wordt ingedeeld."}],"actor":{"text":"Classifier","evidenceIds":["e1"]},"action":{"text":"For a substance carrying Note J, retain the harmonised carcinogenic or mutagenic classification unless the specified low benzene content can be demonstrated; in that case classify those hazard classes under Title II.","evidenceIds":["e1"]},"quantities":[{"text":"Strictly below 0.1% by weight benzene (EC 200-753-7).","evidenceIds":["e1"]}],"limitations":["Draft reading of archived CLP consolidated Dutch text of 1 July 2026; package rq-22841224c3fe06574c0d00e9255691e9. Verify authentic publication, amendments, referenced annexes, table columns and applicable notes.","Annex VI wording is not Article 62 despite inherited index labels. No automatic classification of mixtures, workplace exposure threshold, or executable rule. Verify precise substance identity, applicable entry notes, product-specific safety data sheets and role. Empty arrays do not establish absence of conditions or exceptions."]}
```

## lk-81f55eb6-e44e-4e42-9cab-b0683eb9766b

- inputSha256: `4d11f92107b884ba4f8330e07e897ef16c463fe7ea92dd32b01a9edb293a498b`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-4089a6334741fce21ab2c5bb (context), eu-clp-regulation-1272-2008/p-8a7fa4be1a6abfaca509ad56 (cited), eu-clp-regulation-1272-2008/p-12d41c9d7b0c551719a8df73 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-81f55eb6-e44e-4e42-9cab-b0683eb9766b","kind":"threshold","title":"CLP Annex IV: P412 aerosol temperature statement","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-8a7fa4be1a6abfaca509ad56","quote":"P412 | Niet blootstellen aan temperaturen boven 50 °C/122 °F. | Aerosolen (afdeling 2.3) | 1, 2, 3 | …De fabrikant/leverancier moet de juiste temperatuurschaal gebruiken."}],"actor":{"text":"Manufacturer or supplier selecting precautionary statements","evidenceIds":["e1"]},"action":{"text":"Identify the P412 maximum-temperature precaution for aerosol categories 1, 2 and 3 and use the correct temperature scale.","evidenceIds":["e1"]},"quantities":[{"text":"50 °C / 122 °F.","evidenceIds":["e1"]}],"limitations":["Draft reading of archived CLP consolidated Dutch text of 1 July 2026; package rq-c5a7249c2798dea292e377bc81780f5d. Verify authentic publication, amendments, referenced annexes, table columns and applicable notes.","Annex IV and VI wording is not Article 62 despite inherited index labels. Label selection is not a standalone workplace instruction, site-specific risk assessment or automatic chemical classification. Check product-specific safety data sheets, Belgian requirements and supplier role. Empty arrays do not establish absence of conditions or exceptions."]}
```

## lk-95bdd858-f8cf-4fc6-9cd4-dfc29534df40

- inputSha256: `9ae68d9fe0801d7239aaf22eb534752da60a49de49e61f094759f3b29c38b9ec`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-4858eb448e92a5557dd8b977 (context), eu-clp-regulation-1272-2008/p-f0820b479ce8cfc03bd5bf42 (cited), eu-clp-regulation-1272-2008/p-f7e8df47803097d7a4dbd92c (context)

```json
{"schemaVersion":"1.1.0","id":"lk-95bdd858-f8cf-4fc6-9cd4-dfc29534df40","kind":"obligation","title":"CLP Annex IV: P378 suitable extinguishing media","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-f0820b479ce8cfc03bd5bf42","quote":"P378 | Blussen met … | Ontvlambare vloeistoffen (afdeling 2.6) | 1, 2, 3 | — indien water het risico vergroot …De fabrikant/leverancier moet geschikte middelen specificeren"}],"actor":{"text":"Manufacturer or supplier selecting precautionary statements","evidenceIds":["e1"]},"action":{"text":"For applicable P378 labelling, specify suitable extinguishing media; the flammable-liquid row conditions use on water increasing the risk.","evidenceIds":["e1"]},"limitations":["Draft reading of archived CLP consolidated Dutch text of 1 July 2026; package rq-c5a7249c2798dea292e377bc81780f5d. Verify authentic publication, amendments, referenced annexes, table columns and applicable notes.","Annex IV and VI wording is not Article 62 despite inherited index labels. Label selection is not a standalone workplace instruction, site-specific risk assessment or automatic chemical classification. Check product-specific safety data sheets, Belgian requirements and supplier role. Empty arrays do not establish absence of conditions or exceptions."]}
```

## lk-bf284f5c-2b18-45f1-bf56-000000000004

- inputSha256: `6abc8b0c375debd21280131f0447b8b36cd06b11900d04ef570e9371b973ae2f`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-12d41c9d7b0c551719a8df73 (context), eu-clp-regulation-1272-2008/p-fdde5280676a246e50af76aa (cited), eu-clp-regulation-1272-2008/p-4be11a0cf21bf10898bda2e7 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-bf284f5c-2b18-45f1-bf56-000000000004","kind":"reference","title":"CLP Annex IV: P502 recovery and recycling information","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-fdde5280676a246e50af76aa","quote":"P502 | Raadpleeg fabrikant of leverancier voor informatie over terugwinning of recycling | Gevaar voor de ozonlaag (afdeling 5.1) | 1"}],"actor":{"text":"Supplier selecting precautionary statements","evidenceIds":["e1"]},"action":{"text":"Identify P502 as the recovery or recycling information label reference for ozone-layer hazard category 1.","evidenceIds":["e1"]},"limitations":["Draft reading of archived CLP consolidated Dutch text of 1 July 2026; package rq-c5a7249c2798dea292e377bc81780f5d. Verify authentic publication, amendments, referenced provisions and actor-specific applicability.","Annex and footnote content is not Article 62 despite inherited index labels. No automatic chemical classification, workplace safety instruction, or executable rule. Verify precise identity, complete table and parent provision, and product-specific safety data sheets."]}
```

## lk-e19307e4-c795-49e3-9436-524d9eb01b78

- inputSha256: `8e54d04cd0b8870f5b5d6ee9bd810d153c87a315363a46dc4c3ec1d0451d0b5c`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-8a7fa4be1a6abfaca509ad56 (context), eu-clp-regulation-1272-2008/p-12d41c9d7b0c551719a8df73 (cited), eu-clp-regulation-1272-2008/p-fdde5280676a246e50af76aa (context)

```json
{"schemaVersion":"1.1.0","id":"lk-e19307e4-c795-49e3-9436-524d9eb01b78","kind":"obligation","title":"CLP Annex IV: P501 disposal specification","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-12d41c9d7b0c551719a8df73","quote":"P501 | Inhoud/verpakking afvoeren naar … | Ontvlambare vloeistoffen (afdeling 2.6) | 1, 2, 3 | … overeenkomstig de plaatselijke/regionale/nationale/internationale voorschriften (specificeren). De fabrikant/leverancier moet specificeren of verwijderingsverplichtingen van toepassing zijn op inhoud, container of beide."}],"actor":{"text":"Manufacturer or supplier selecting precautionary statements","evidenceIds":["e1"]},"action":{"text":"Specify applicable disposal requirements for P501, including whether they apply to the contents, container or both.","evidenceIds":["e1"]},"conditions":[{"text":"Applicable local, regional, national or international requirements must be resolved separately.","evidenceIds":["e1"]}],"limitations":["Draft reading of archived CLP consolidated Dutch text of 1 July 2026; package rq-c5a7249c2798dea292e377bc81780f5d. Verify authentic publication, amendments, referenced annexes, table columns and applicable notes.","Annex IV and VI wording is not Article 62 despite inherited index labels. Label selection is not a standalone workplace instruction, site-specific risk assessment or automatic chemical classification. Check product-specific safety data sheets, Belgian requirements and supplier role. Empty arrays do not establish absence of conditions or exceptions."]}
```

## lk-f2740921-8c61-42c7-a1ab-7e524ac8372b

- inputSha256: `8002325bed2d749d780c635c7131373fda19834e583c62070aa61fef74ff33f7`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-a0b3355eee7dfeec6b5a7846 (context), eu-clp-regulation-1272-2008/p-b61c16bc80b24b5b2bcc4854 (cited), eu-clp-regulation-1272-2008/p-32063df0c5d5f81a557f9b08 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-f2740921-8c61-42c7-a1ab-7e524ac8372b","kind":"exception","title":"CLP Annex IV: conditional omission of P332","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-b61c16bc80b24b5b2bcc4854","quote":"P332 | Bij huidirritatie: | Huidirritatie (afdeling 3.2) | 2 | mag weggelaten worden als P333 op het etiket staat."}],"actor":{"text":"Supplier preparing a CLP label","evidenceIds":["e1"]},"action":{"text":"May omit P332 when P333 is on the label.","evidenceIds":["e1"]},"conditions":[{"text":"Skin irritation category 2.","evidenceIds":["e1"]}],"limitations":["Draft reading of archived CLP consolidated Dutch text of 1 July 2026; package rq-c5a7249c2798dea292e377bc81780f5d. Verify authentic publication, surrounding provisions, referenced annexes, exceptions, amendments and actor-specific applicability. Empty exceptions does not establish that none exist.","Annex table and section wording is not Article 62 merely because the mechanical index carries that label. A construction company using a purchased product is not automatically a manufacturer, importer or notification submitter. No verified effective period or executable rule."]}
```

## lk-fe4662a1-ec75-4af4-912b-0914fbc51f0f

- inputSha256: `8f4d8dce93a6584a981779ab4d77462ba74ecb5eeb892495a7a103e71b8cb5d5`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-930f6f0e953276d4233783d4 (context), eu-clp-regulation-1272-2008/p-bc725bdef10cab3ee3818411 (cited), eu-clp-regulation-1272-2008/p-6a5e88047de7e6da52a8fab3 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-fe4662a1-ec75-4af4-912b-0914fbc51f0f","kind":"exception","title":"CLP Annex VI Note R: fibre diameter evidence","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-bc725bdef10cab3ee3818411","quote":"De geharmoniseerde indeling van een stof als kankerverwekkend is van toepassing, behalve in het geval van vezels waarvan het naar lengte gewogen meetkundig gemiddelde van de diameter (Length Weighted Geometric Mean Diameter — LWGMD), minus twee keer de meetkundige standaardfout, groter is dan 6 μm, zoals gemeten overeenkomstig testmethode A.22 in de bijlage bij Verordening (EG) nr. 440/2008 van de Commissie ( *4 )."}],"actor":{"text":"Classifier","evidenceIds":["e1"]},"action":{"text":"Apply the harmonised carcinogenic classification for an entry carrying Note R unless the stated fibre-diameter criterion measured by method A.22 is met.","evidenceIds":["e1"]},"quantities":[{"text":"Length-weighted geometric mean diameter minus twice the geometric standard error greater than 6 μm.","evidenceIds":["e1"]}],"limitations":["Draft reading of archived CLP consolidated Dutch text of 1 July 2026; package rq-22841224c3fe06574c0d00e9255691e9. Verify authentic publication, amendments, referenced annexes, table columns and applicable notes.","Annex VI wording is not Article 62 despite inherited index labels. No automatic classification of mixtures, workplace exposure threshold, or executable rule. Verify precise substance identity, applicable entry notes, product-specific safety data sheets and role. Empty arrays do not establish absence of conditions or exceptions."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### eu-clp-regulation-1272-2008 p-930f6f0e953276d4233783d4 (cited by lk-571bb802-4dd9-413c-8d81-614ae7b997bd, lk-62b882e4-d7d6-423f-8681-46ae1b1b19b7, lk-7d2615ac-f0d3-4ea6-96bd-0729268be76c, lk-fe4662a1-ec75-4af4-912b-0914fbc51f0f)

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

### eu-clp-regulation-1272-2008 p-bc725bdef10cab3ee3818411 (cited by lk-571bb802-4dd9-413c-8d81-614ae7b997bd, lk-62b882e4-d7d6-423f-8681-46ae1b1b19b7, lk-7d2615ac-f0d3-4ea6-96bd-0729268be76c, lk-fe4662a1-ec75-4af4-912b-0914fbc51f0f)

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

### eu-clp-regulation-1272-2008 p-6a5e88047de7e6da52a8fab3 (context by lk-571bb802-4dd9-413c-8d81-614ae7b997bd, lk-62b882e4-d7d6-423f-8681-46ae1b1b19b7, lk-fe4662a1-ec75-4af4-912b-0914fbc51f0f)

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

### eu-clp-regulation-1272-2008 p-20a09a9fee64c7c5c3456f6c (context by lk-5b62a318-bf1a-475c-8afb-7af71c49e1f4)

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

### eu-clp-regulation-1272-2008 p-d520f30170dc33374bf3e302 (cited by lk-5b62a318-bf1a-475c-8afb-7af71c49e1f4)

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

### eu-clp-regulation-1272-2008 p-1350f41e21f60fd637b41dbd (context by lk-5b62a318-bf1a-475c-8afb-7af71c49e1f4)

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

### eu-clp-regulation-1272-2008 p-448cc3f543ca53a8d02bfbe8 (context by lk-7d2615ac-f0d3-4ea6-96bd-0729268be76c)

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

### eu-clp-regulation-1272-2008 p-4089a6334741fce21ab2c5bb (context by lk-81f55eb6-e44e-4e42-9cab-b0683eb9766b)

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

### eu-clp-regulation-1272-2008 p-8a7fa4be1a6abfaca509ad56 (cited by lk-81f55eb6-e44e-4e42-9cab-b0683eb9766b, lk-e19307e4-c795-49e3-9436-524d9eb01b78)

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

### eu-clp-regulation-1272-2008 p-12d41c9d7b0c551719a8df73 (cited by lk-81f55eb6-e44e-4e42-9cab-b0683eb9766b, lk-bf284f5c-2b18-45f1-bf56-000000000004, lk-e19307e4-c795-49e3-9436-524d9eb01b78)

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

### eu-clp-regulation-1272-2008 p-4858eb448e92a5557dd8b977 (context by lk-95bdd858-f8cf-4fc6-9cd4-dfc29534df40)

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

### eu-clp-regulation-1272-2008 p-f0820b479ce8cfc03bd5bf42 (cited by lk-95bdd858-f8cf-4fc6-9cd4-dfc29534df40)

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

### eu-clp-regulation-1272-2008 p-f7e8df47803097d7a4dbd92c (context by lk-95bdd858-f8cf-4fc6-9cd4-dfc29534df40)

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

### eu-clp-regulation-1272-2008 p-fdde5280676a246e50af76aa (cited by lk-bf284f5c-2b18-45f1-bf56-000000000004, lk-e19307e4-c795-49e3-9436-524d9eb01b78)

```text
Huidcorrosie (afdeling 3.2) | 1, 1A, 1B, 1C
Sensibilisatie van de luchtwegen (afdeling 3.4) | 1, 1A, 1B
Huidsensibilisatie (afdeling 3.4) | 1, 1A, 1B
Mutageniteit in geslachtscellen (afdeling 3.5) | 1A, 1B, 2
Kankerverwekkendheid (afdeling 3.6) | 1A, 1B, 2
Voortplantingstoxiciteit (afdeling 3.7) | 1A, 1B, 2
Specifieke doelorgaantoxiciteit bij eenmalige blootstelling (afdeling 3.8) | 1, 2
Specifieke doelorgaantoxiciteit bij eenmalige blootstelling; irritatie van de luchtwegen (afdeling 3.8) | 3
Specifieke doelorgaantoxiciteit bij eenmalige blootstelling; narcotische werking (afdeling 3.8) | 3
Specifieke doelorgaantoxiciteit bij herhaalde blootstelling (afdeling 3.9) | 1, 2
Aspiratiegevaar (afdeling 3.10) | 1
Gevaar voor het aquatisch milieu, acuut aquatisch gevaar (afdeling 4.1) | 1
Gevaar voor het aquatisch milieu, chronisch aquatisch gevaar (afdeling 4.1) | 1, 2, 3, 4
▼M12
P502 | Raadpleeg fabrikant of leverancier voor informatie over terugwinning of recycling | Gevaar voor de ozonlaag (afdeling 5.1) | 1
▼M19
P503 | Raadpleeg fabrikant/leverancier voor informatie over verwijdering/terugwinning/recycling. | Ontplofbare stoffen (afdeling 2.1) | Instabiele ontplofbare stoffen en subklassen 1.1, 1.2, 1.3, 1.4, 1.5 | … De fabrikant/leverancier moet de passende informatiebron specificeren, in overeenstemming met de toepasselijke plaatselijke/nationale/internationale voorschriften.
▼B
2. Deel 2: voorzorgsmaatregelen
De hierna vermelde voorzorgsmaatregelen worden overeenkomstig deel 1 gekozen.
```

### eu-clp-regulation-1272-2008 p-4be11a0cf21bf10898bda2e7 (context by lk-bf284f5c-2b18-45f1-bf56-000000000004)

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

### eu-clp-regulation-1272-2008 p-a0b3355eee7dfeec6b5a7846 (context by lk-f2740921-8c61-42c7-a1ab-7e524ac8372b)

```text
Mutageniteit in geslachtscellen (afdeling 3.5) | 1A, 1B, 2
Kankerverwekkendheid (afdeling 3.6) | 1A, 1B, 2
Voortplantingstoxiciteit (afdeling 3.7) | 1A, 1B, 2
Voortplantingstoxiciteit — effecten op of via lactatie (afdeling 3.7) | Aanvullende categorie
▼B
P314 | Bij onwel voelen een arts raadplegen. | Specifieke doelorgaantoxiciteit bij herhaalde blootstelling (afdeling 3.9) | 1, 2
P315 | Onmiddellijk een arts raadplegen. | Gassen onder druk (afdeling 2.5) | Sterk gekoeld vloeibaar gas
▼M12
P320 | Specifieke behandeling dringend vereist (zie … op dit etiket). | Acute toxiciteit bij inademing (afdeling 3.1) | 1, 2 | — indien onmiddellijk een antidotum moet worden toegediend. … Verwijzen naar aanvullende eerstehulpmaatregel.
P321 | Specifieke behandeling vereist (zie … op dit etiket). | Acute toxiciteit bij orale blootstelling (afdeling 3.1) | 1, 2, 3 | — indien onmiddellijk een antidotum moet worden toegediend. … Verwijzen naar aanvullende eerstehulpmaatregel.
Acute dermale toxiciteit (afdeling 3.1) | 1, 2, 3, 4 | — indien aangeraden wordt onmiddellijk maatregelen te nemen, bijvoorbeeld een specifiek reinigingsmiddel te gebruiken. … Verwijzen naar aanvullende eerstehulpmaatregel.
Acute toxiciteit bij inademing (afdeling 3.1) | 3 | — indien onmiddellijk specifieke maatregelen moeten worden genomen. … Verwijzen naar aanvullende eerstehulpmaatregel.
Huidcorrosie (afdeling 3.2) | 1, 1A, 1B, 1C | … Verwijzen naar aanvullende eerstehulpmaatregel. De fabrikant/leverancier kan in voorkomend geval een reinigingsmiddel specificeren.
Huidirritatie (afdeling 3.2) | 2
Huidsensibilisatie (afdeling 3.4) | 1, 1A, 1B
Specifieke doelorgaantoxiciteit bij eenmalige blootstelling (afdeling 3.8) | 1 | — indien onmiddellijk maatregelen moeten worden genomen. … Verwijzen naar aanvullende eerstehulpmaatregel.
▼M4 —————
▼B
P330 | De mond spoelen. | Acute orale toxiciteit (afdeling 3.1) | 1, 2, 3, 4
Huidcorrosie (afdeling 3.2) | 1A, 1B, 1C
```

### eu-clp-regulation-1272-2008 p-b61c16bc80b24b5b2bcc4854 (cited by lk-f2740921-8c61-42c7-a1ab-7e524ac8372b)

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

### eu-clp-regulation-1272-2008 p-32063df0c5d5f81a557f9b08 (context by lk-f2740921-8c61-42c7-a1ab-7e524ac8372b)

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

