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
  "seconds": 12.7,
  "detail": "run by the remote factory executor at 3b7e8085dc1fc615ad708b37df197672408a19b6"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 7.4,
  "detail": "run by the remote factory executor at 3b7e8085dc1fc615ad708b37df197672408a19b6"
 }
]
```

## lk-e69b5b02-7c94-4d96-b9e5-4fd963ef5001

- inputSha256: `030321849793de1c3b6da6d7f41006800ffcd869e9f964ff31170d2f2e28d765`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-6bc7e291cf9ca9767e659e84 (context), eu-clp-regulation-1272-2008/p-6ddde2d322ae7d5e9a70d0ff (cited), eu-clp-regulation-1272-2008/p-d1cad31b3385f64c2201e3f4 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-e69b5b02-7c94-4d96-b9e5-4fd963ef5001","kind":"definition","title":"CLP Annex I 3.10.1.3: aspiration hazard","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-6ddde2d322ae7d5e9a70d0ff","quote":"Onder „aspiratiegevaar” wordt verstaan ernstige acute effecten, zoals chemische longontsteking, longschade of dood na aspiratie van een stof of mengsel."}],"actor":{"text":"Safety professional recording supplier hazards.","evidenceIds":["e1"]},"action":{"text":"Read 'aspiration hazard' as severe acute effects, such as chemical pneumonia, lung injury or death, following aspiration of a substance or mixture.","evidenceIds":["e1"]},"limitations":["Not medical diagnosis or independent hazard classification.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."]}
```

## lk-e69b5b07-7c94-4d96-b9e5-4fd963ef5006

- inputSha256: `67072a13dce333172d1710ce3d746971e34288ba816bcfa54e63fc2bd4f46938`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-24414755f55fe4fb69110694 (context), eu-clp-regulation-1272-2008/p-78eabc3c9c249102542f8d2e (cited), eu-clp-regulation-1272-2008/p-278f2f9bc1ffc1fc8aeb3b1c (context)

```json
{"schemaVersion":"1.1.0","id":"lk-e69b5b07-7c94-4d96-b9e5-4fd963ef5006","kind":"obligation","title":"CLP Annex I 3.11 mixture table note: SDS on request","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-78eabc3c9c249102542f8d2e","quote":"Als een hormoonontregelaar met gevolgen voor de menselijke gezondheid van categorie 2 in een concentratie ≥ 0,1 % in het mengsel aanwezig is, dan moet op aanvraag een veiligheidsinformatieblad voor het mengsel beschikbaar zijn."}],"actor":{"text":"Supplier of a qualifying mixture.","evidenceIds":["e1"]},"action":{"text":"Make SDS available on request when the mixture contains a category 2 human-health endocrine disruptor at the stated concentration.","evidenceIds":["e1"]},"limitations":["Verify applicable transition dates and current REACH obligations; no independent classification.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."]}
```

## lk-e69b5b08-7c94-4d96-b9e5-4fd963ef5007

- inputSha256: `5f5da1c8747501942bf81f43276aed40524144fa855e62a21168a963cfe6edaa`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-78eabc3c9c249102542f8d2e (context), eu-clp-regulation-1272-2008/p-278f2f9bc1ffc1fc8aeb3b1c (cited), eu-clp-regulation-1272-2008/p-a5da1ef971fb17cf8841a5d9 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-e69b5b08-7c94-4d96-b9e5-4fd963ef5007","kind":"definition","title":"CLP Annex I 4.1.1.1: acute aquatic toxicity","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-278f2f9bc1ffc1fc8aeb3b1c","quote":"Onder „acute aquatische toxiciteit” wordt verstaan de intrinsieke eigenschap van een stof om bij korte aquatische blootstelling schade aan een waterorganisme te berokkenen."}],"actor":{"text":"Safety professional recording environmental hazards.","evidenceIds":["e1"]},"action":{"text":"Recognise acute aquatic toxicity as intrinsic short-exposure harm to aquatic organisms.","evidenceIds":["e1"]},"limitations":["Not a discharge limit or permission to release a substance.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."]}
```

## lk-e69b5b0d-7c94-4d96-b9e5-4fd963ef500c

- inputSha256: `375d3b4a0cbffe5e77083d726593025d9b0db7e850401b7097a82356c28e8aa8`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-38ebcd2024b08b45db52df28 (context), eu-clp-regulation-1272-2008/p-9c950b060ede42e4f8eccea9 (cited), eu-clp-regulation-1272-2008/p-ac73333b91d61249bc65f767 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-e69b5b0d-7c94-4d96-b9e5-4fd963ef500c","kind":"obligation","title":"CLP Annex I 4.2.4.1: environmental endocrine disruption labels","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-9c950b060ede42e4f8eccea9","quote":"Voor stoffen en mengsels die aan de criteria voor indeling in deze gevarenklasse (Hormoonontregeling met gevolgen voor het milieu) voldoen, worden de in tabel 4.2.3 vermelde etiketteringselementen gebruikt."},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-9c950b060ede42e4f8eccea9","quote":"Uiterlijk vanaf 1 mei 2025 worden stoffen overeenkomstig punt 4.2.4.1 geëtiketteerd."},{"id":"e3","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-9c950b060ede42e4f8eccea9","quote":"Stoffen die vóór 1 mei 2025 in de handel zijn gebracht, hoeven echter tot 1 november 2026 niet te worden geëtiketteerd overeenkomstig punt 4.2.4.1."},{"id":"e4","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-9c950b060ede42e4f8eccea9","quote":"Uiterlijk vanaf 1 mei 2026 worden mengsels overeenkomstig punt 4.2.4.1 geëtiketteerd."},{"id":"e5","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-9c950b060ede42e4f8eccea9","quote":"Mengsels die vóór 1 mei 2026 in de handel zijn gebracht, hoeven echter tot 1 mei 2028 niet te worden geëtiketteerd overeenkomstig punt 4.2.4.1."}],"actor":{"text":"Supplier responsible for hazard communication.","evidenceIds":["e1"]},"action":{"text":"Use applicable table 4.2.3 label elements for classified substances and mixtures.","evidenceIds":["e1"]},"timing":[{"text":"Substances: labelled this way from 1 May 2025 at the latest; substances placed on the market before 1 May 2025 need not be labelled this way until 1 November 2026.","evidenceIds":["e2","e3"]},{"text":"Mixtures: labelled this way from 1 May 2026 at the latest; mixtures placed on the market before 1 May 2026 need not be labelled this way until 1 May 2028.","evidenceIds":["e4","e5"]}],"limitations":["Verify transition dates and supplier evidence.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."]}
```

## lk-e69b5b11-7c94-4d96-b9e5-4fd963ef5010

- inputSha256: `37e7354debf009354c137b6d97cdde7852d1997033b9e805f64d6890a2a59574`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-6897d85eed5ceb3f05afce46 (context), eu-clp-regulation-1272-2008/p-c068a7f1465d4125135a13c5 (cited), eu-clp-regulation-1272-2008/p-7e29e119da830b4f9823cda8 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-e69b5b11-7c94-4d96-b9e5-4fd963ef5010","kind":"obligation","title":"CLP Annex I 4.3.4.1: PBT and vPvB label elements","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-c068a7f1465d4125135a13c5","quote":"Voor stoffen en mengsels die aan de criteria voor indeling in deze gevarenklasse voldoen, worden de in tabel 4.3.1 vermelde etiketteringselementen gebruikt."},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-c068a7f1465d4125135a13c5","quote":"Uiterlijk vanaf 1 mei 2025 worden stoffen overeenkomstig punt 4.3.4.1 geëtiketteerd."},{"id":"e3","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-c068a7f1465d4125135a13c5","quote":"Stoffen die vóór 1 mei 2025 in de handel zijn gebracht, hoeven echter tot 1 november 2026 niet te worden geëtiketteerd overeenkomstig punt 4.3.4.1."},{"id":"e4","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-c068a7f1465d4125135a13c5","quote":"Uiterlijk vanaf 1 mei 2026 worden mengsels overeenkomstig punt 4.3.4.1 geëtiketteerd."},{"id":"e5","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-c068a7f1465d4125135a13c5","quote":"Mengsels die vóór 1 mei 2026 in de handel zijn gebracht, hoeven echter tot 1 mei 2028 niet te worden geëtiketteerd overeenkomstig punt 4.3.4.1."}],"actor":{"text":"Supplier responsible for hazard communication.","evidenceIds":["e1"]},"action":{"text":"Use applicable table 4.3.1 label elements.","evidenceIds":["e1"]},"timing":[{"text":"Substances: labelled this way from 1 May 2025 at the latest; substances placed on the market before 1 May 2025 need not be labelled this way until 1 November 2026.","evidenceIds":["e2","e3"]},{"text":"Mixtures: labelled this way from 1 May 2026 at the latest; mixtures placed on the market before 1 May 2026 need not be labelled this way until 1 May 2028.","evidenceIds":["e4","e5"]}],"limitations":["Check effective dates and current classification.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."]}
```

## lk-e69b5b14-7c94-4d96-b9e5-4fd963ef5013

- inputSha256: `4050bae4af5fbbe75e72f7b692a71442a4cff24cc3096d9ff5d727a67f26c5b1`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-7dad0d12521d48082e2d49d8 (context), eu-clp-regulation-1272-2008/p-1ab5be143e9220eee8f5cdea (cited), eu-clp-regulation-1272-2008/p-7b78ec5238529ccc199054db (cited), eu-clp-regulation-1272-2008/p-bb86ebb53a2fbf949d5983c7 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-e69b5b14-7c94-4d96-b9e5-4fd963ef5013","kind":"obligation","title":"CLP Annex I 4.4.4.1: PMT and vPvM label elements","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-1ab5be143e9220eee8f5cdea","quote":"Voor stoffen en mengsels die aan de criteria voor indeling in deze gevarenklasse (PMT- en zPzM-eigenschappen) voldoen, worden de in tabel 4.4.1 vermelde etiketteringselementen gebruikt."},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-7b78ec5238529ccc199054db","quote":"Uiterlijk vanaf 1 mei 2025 worden stoffen overeenkomstig punt 4.4.4.1 geëtiketteerd."},{"id":"e3","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-7b78ec5238529ccc199054db","quote":"Stoffen die vóór 1 mei 2025 in de handel zijn gebracht, hoeven echter tot 1 november 2026 niet te worden geëtiketteerd overeenkomstig punt 4.4.4.1."},{"id":"e4","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-7b78ec5238529ccc199054db","quote":"Uiterlijk vanaf 1 mei 2026 worden mengsels overeenkomstig punt 4.4.4.1 geëtiketteerd."},{"id":"e5","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-7b78ec5238529ccc199054db","quote":"Mengsels die vóór 1 mei 2026 in de handel zijn gebracht, hoeven echter tot 1 mei 2028 niet te worden geëtiketteerd overeenkomstig punt 4.4.4.1."}],"actor":{"text":"Supplier responsible for hazard communication.","evidenceIds":["e1"]},"action":{"text":"Use applicable table 4.4.1 label elements.","evidenceIds":["e1"]},"timing":[{"text":"Substances: labelled this way from 1 May 2025 at the latest; substances placed on the market before 1 May 2025 need not be labelled this way until 1 November 2026.","evidenceIds":["e2","e3"]},{"text":"Mixtures: labelled this way from 1 May 2026 at the latest; mixtures placed on the market before 1 May 2026 need not be labelled this way until 1 May 2028.","evidenceIds":["e4","e5"]}],"limitations":["Verify transition dates and supplier classification.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."]}
```

## lk-e69b5b15-7c94-4d96-b9e5-4fd963ef5014

- inputSha256: `e3e246c2b58350e0fb904ae538af61de6a978e55d117d7c1d5159e35953dfb09`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-7b78ec5238529ccc199054db (context), eu-clp-regulation-1272-2008/p-bb86ebb53a2fbf949d5983c7 (cited), eu-clp-regulation-1272-2008/p-106f9f5a605d16125a55633d (context)

```json
{"schemaVersion":"1.1.0","id":"lk-e69b5b15-7c94-4d96-b9e5-4fd963ef5014","kind":"reference","title":"CLP Annex II Part 1: supplementary hazard statement scope","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-bb86ebb53a2fbf949d5983c7","quote":"De aanduidingen in de punten 1.1 en 1.2 worden overeenkomstig artikel 25, lid 1, toegekend aan stoffen en mengsels die vanwege materiële, gezondheids- of milieugevaren worden ingedeeld."}],"actor":{"text":"Supplier responsible for labels.","evidenceIds":["e1"]},"action":{"text":"Consult the specified supplementary hazard information under Article 25(1).","evidenceIds":["e1"]},"limitations":["Read complete Annex II and current application dates; no independent classification.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."]}
```

## lk-e69b5b16-7c94-4d96-b9e5-4fd963ef5015

- inputSha256: `e18c0d4459bca31e85eefe58272a2cfaebaae85cd07b3fcf8f252c7b39fa3fe5`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-bb86ebb53a2fbf949d5983c7 (context), eu-clp-regulation-1272-2008/p-106f9f5a605d16125a55633d (cited), eu-clp-regulation-1272-2008/p-ffc0f3590158c7e51d0f438d (context)

```json
{"schemaVersion":"1.1.0","id":"lk-e69b5b16-7c94-4d96-b9e5-4fd963ef5015","kind":"reference","title":"CLP Annex II 1.2.4: EUH066 skin warning","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-106f9f5a605d16125a55633d","quote":"Herhaalde blootstelling kan een droge of een gebarsten huid veroorzaken"}],"actor":{"text":"Safety professional recording supplier label warnings.","evidenceIds":["e1"]},"action":{"text":"Preserve EUH066 supplementary skin warning where assigned by supplier.","evidenceIds":["e1"]},"limitations":["Consult full applicability criteria and SDS.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."]}
```

## lk-e69b5b17-7c94-4d96-b9e5-4fd963ef5016

- inputSha256: `edad89aa56b76d2d5e134a8941a541d177e59d6a1c5069af741e0ae8793666fe`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-106f9f5a605d16125a55633d (context), eu-clp-regulation-1272-2008/p-ffc0f3590158c7e51d0f438d (cited), eu-clp-regulation-1272-2008/p-899ba0dd3f34f17e0d10ad56 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-e69b5b17-7c94-4d96-b9e5-4fd963ef5016","kind":"obligation","title":"CLP Annex II 2.3: cement chromium-reduction packaging information","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-ffc0f3590158c7e51d0f438d","quote":"Indien reductiemiddelen worden gebruikt, wordt op de verpakking van het cement of de cementmengsels de verpakkingsdatum vermeld en informatie gegeven over de juiste opslagomstandigheden en opslagduur om de activiteit van het reductiemiddel in stand te houden en het gehalte aan oplosbaar zeswaardig chroom onder de 0,0002 % te houden."}],"actor":{"text":"Supplier of cement or cement mixtures using reducing agents.","evidenceIds":["e1"]},"action":{"text":"Include packaging date and appropriate storage conditions and duration on packaging when reducing agents are used.","evidenceIds":["e1"]},"limitations":["Do not calculate a shelf life from the threshold; use supplier information and verify REACH Annex XVII entry 47 separately.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."]}
```

## lk-e69b5b18-7c94-4d96-b9e5-4fd963ef5017

- inputSha256: `6e7d6f1a2e89b9855b15f112cda920d443fea158c2197bc95565aaf95496f0f5`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-106f9f5a605d16125a55633d (context), eu-clp-regulation-1272-2008/p-ffc0f3590158c7e51d0f438d (cited), eu-clp-regulation-1272-2008/p-899ba0dd3f34f17e0d10ad56 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-e69b5b18-7c94-4d96-b9e5-4fd963ef5017","kind":"obligation","title":"CLP Annex II 2.3: supplementary cement allergy warning","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-ffc0f3590158c7e51d0f438d","quote":"Tenzij cement of cementmengsels al zijn ingedeeld en geëtiketteerd als sensibiliserende stof met de gevarenaanduiding H317, „Kan een allergische huidreactie veroorzaken”, wordt op het etiket van de verpakking van cement en cementmengsels met een hoeveelheid oplosbaar zeswaardig chroom van meer dan 0,0002 % van het totale drooggewicht van het cement de volgende vermelding aangebracht:"},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-ffc0f3590158c7e51d0f438d","quote":"Bevat zeswaardig chroom. Kan een allergische reactie veroorzaken."}],"actor":{"text":"Supplier of cement or cement mixtures.","evidenceIds":["e1","e2"]},"action":{"text":"Include EUH203 where the stated soluble chromium threshold is exceeded unless already classified and labelled H317 as specified.","evidenceIds":["e1","e2"]},"limitations":["Label provision is not permission to market or use cement above REACH restriction limits.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### eu-clp-regulation-1272-2008 p-6bc7e291cf9ca9767e659e84 (context by lk-e69b5b02-7c94-4d96-b9e5-4fd963ef5001)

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

### eu-clp-regulation-1272-2008 p-6ddde2d322ae7d5e9a70d0ff (cited by lk-e69b5b02-7c94-4d96-b9e5-4fd963ef5001)

```text
Voorzorgsmaatregelen i.v.m. opslag
Voorzorgsmaatregelen i.v.m. reactie | P501 | P501
3.10. Aspiratiegevaar
3.10.1. Definities en algemene bepalingen
3.10.1.1. Aan de hand van deze criteria kunnen stoffen of mengsels worden ingedeeld die wegens aspiratietoxiciteit mogelijk een gevaar voor mensen vormen.
3.10.1.2. Onder „aspiratie” wordt verstaan het in de luchtpijp en de onderste luchtwegen binnendringen van vloeibare of vaste stoffen of mengsels, hetzij rechtstreeks via de mond- of neusholte, hetzij indirect door braken.
▼M19
3.10.1.3. Onder „aspiratiegevaar” wordt verstaan ernstige acute effecten, zoals chemische longontsteking, longschade of dood na aspiratie van een stof of mengsel.
▼B
3.10.1.4. De aspiratie begint op het moment van inademing, in de tijd die nodig is om één keer adem te halen, wanneer het veroorzakende materiaal zich in de laryngofaryngale zone bevindt ter hoogte van het punt waar de bovenste luchtwegen op het spijsverteringskanaal aansluiten.
3.10.1.5. Een stof of mengsel kan worden geaspireerd bij braken na opname door de mond. Dit heeft gevolgen voor de etikettering, in het bijzonder wanneer in verband met acute toxiciteit wordt overwogen aan te bevelen na opname door de mond braken op te wekken. Als de stof of het mengsel echter tevens wegens aspiratietoxiciteit een gevaar vormt, wordt de aanbeveling om braken op te wekken gewijzigd.
3.10.1.6. Specifieke overwegingen
3.10.1.6.1. Uit de medische literatuur over chemische aspiratie blijkt dat sommige koolwaterstoffen (aardoliedestillaten) en bepaalde chloorkoolwaterstoffen een aspiratiegevaar voor mensen vormen.
3.10.1.6.2. In de indelingscriteria wordt verwezen naar kinematische viscositeit. Met de volgende formule kan dynamische viscositeit worden omgerekend naar kinematische viscositeit:
[image: image]
▼M2
3.10.1.6.2 bis. Hoewel het binnendringen van vaste stoffen in de luchtwegen onder de definitie van aspiratie in punt 3.10.1.2 valt, geldt de indeling overeenkomstig punt b) in tabel 3.10.1 voor categorie 1 alleen voor vloeibare stoffen en mengsels.
▼B
3.10.1.6.3. Indeling van producten in aerosol- of nevelvorm
Aerosol- en nevelvormen van stoffen of mengsels (producten) worden gewoonlijk gedistribueerd in houders zoals houders onder constante druk en trekker- en pompspuitbussen. Het belangrijkste indelingscriterium voor deze producten vormt de vraag of zich in de mond een vloeibare productmassa kan vormen, die vervolgens kan worden geaspireerd. Als de nevel of de aerosol uit een houder onder druk fijn is, kan zich geen vloeibare massa vormen. Als de houder onder druk het product echter in een stroom vrijgeeft, kan zich wel een vloeibare massa vormen, die vervolgens kan worden geaspireerd. Trekker- en pompspuitbussen produceren gewoonlijk een grove nevel, waardoor zich een vloeibare massa kan vormen, die vervolgens kan worden geaspireerd. Wanneer het pompmechanisme kan worden verwijderd en de inhoud door de mond kan worden opgenomen, dan moet worden overwogen de stof of het mengsel in te delen.
```

### eu-clp-regulation-1272-2008 p-d1cad31b3385f64c2201e3f4 (context by lk-e69b5b02-7c94-4d96-b9e5-4fd963ef5001)

```text
3.10.2. Indelingscriteria voor stoffen
Tabel 3.10.1
Gevarencategorie voor aspiratietoxiciteit
Categorie | Criteria
Categorie 1 | Stoffen waarvan bekend is dat zij wegens aspiratietoxiciteit een gevaar voor mensen vormen of die als dergelijke stoffen moeten worden beschouwd Een stof wordt ingedeeld in categorie 1: a) op basis van betrouwbare, kwalitatief goede gegevens over mensen; of b) wanneer het een koolwaterstof betreft die bij 40 oC een kinematische viscositeit van 20,5 mm2/s of minder heeft.
Noot:
Stoffen die in categorie 1 worden ingedeeld, zijn onder meer bepaalde koolwaterstoffen, terpentijnolie en pijnolie.
3.10.3. Indelingscriteria voor mengsels
3.10.3.1. Indeling wanneer gegevens over het mengsel als geheel beschikbaar zijn
Een mengsel wordt op basis van betrouwbare gegevens van goede kwaliteit over mensen in categorie 1 ingedeeld.
3.10.3.2. Indeling wanneer geen gegevens over het mengsel als geheel beschikbaar zijn: extrapolatieprincipes
3.10.3.2.1. Wanneer het mengsel zelf niet op aspiratietoxiciteit is getest, maar wel voldoende gegevens over de afzonderlijke bestanddelen en over soortgelijke geteste mengsels beschikbaar zijn om de gevaren van het mengsel adequaat te typeren, worden deze gegevens gebruikt overeenkomstig de extrapolatieprincipes in punt 1.1.3. Wanneer het extrapolatieprincipe voor verdunning wordt toegepast, moet de concentratie van de stof(fen) met aspiratietoxiciteit 10 % of meer zijn.
3.10.3.3. Indeling wanneer gegevens over alle of sommige bestanddelen beschikbaar zijn
3.10.3.3.1. Categorie 1
▼M19
3.10.3.3.1.1. De „relevante bestanddelen” van een mengsel zijn de bestanddelen die in concentraties ≥ 1 % aanwezig zijn.
▼M19
3.10.3.3.1.2. Een mengsel wordt ingedeeld in categorie 1 indien de som van de concentraties van ingrediënten van categorie 1 ≥ 10 % en het mengsel een kinematische viscositeit heeft ≤ 20,5 mm2/s, gemeten bij 40 °C.
3.10.3.3.1.3. Mengsels die uiteenvallen in twee of meer afzonderlijke lagen worden in categorie 1 ingedeeld als de som van de concentraties aan stoffen die in categorie 1 zijn ingedeeld in een van die afzonderlijke lagen ≥ 10 %, en die laag bij 40 °C een kinematische viscositeit heeft ≤ 20,5 mm2/s.
▼B
```

### eu-clp-regulation-1272-2008 p-24414755f55fe4fb69110694 (context by lk-e69b5b07-7c94-4d96-b9e5-4fd963ef5006)

```text
3.11.2.3.1. De indeling als hormoonontregelaar met gevolgen voor de menselijke gezondheid vindt plaats op basis van een bepaling van de totale bewijskracht met behulp van de mening van deskundigen (zie punt 1.1.1). Dit betekent dat alle beschikbare informatie die relevant is voor de vaststelling van hormoonontregeling met gevolgen voor de menselijke gezondheid, naast elkaar wordt gelegd, bijvoorbeeld:
a) in-vivostudies of andere studies (bv. in vitro, in silico) die schadelijke effecten, endocriene activiteit of een biologisch plausibel verband bij mens of dier voorspellen;
b) gegevens over analoge stoffen waarop structuur-activiteitsrelaties (SAR) worden toegepast;
c) een mogelijk daarnaast op te nemen beoordeling van stoffen die chemisch verwant zijn aan de onderzochte stof (groepering, „read-across”), met name wanneer de hoeveelheid informatie over de stof beperkt is;
d) alle aanvullende relevante en aanvaardbare wetenschappelijke gegevens.
3.11.2.3.2. Bij de toepassing van de bepaling van de bewijskracht en de mening van deskundigen worden bij de in punt 3.11.2.3.1 bedoelde beoordeling van de wetenschappelijke gegevens met name alle volgende factoren in aanmerking genomen:
a) zowel positieve als negatieve resultaten;
b) de relevantie van de onderzoeksopzetten voor de beoordeling van de schadelijke effecten en van de endocriene activiteit;
c) de kwaliteit en de consistentie van de gegevens, rekening houdend met het patroon en de samenhang van de resultaten binnen en tussen onderzoeken met een soortgelijke opzet, alsook met betrekking tot verschillende soorten;
d) het onderzoek naar de blootstellingsroute, de toxicokinetiek en het metabolisme;
e) het concept van de limietdosis (limietconcentratie) en de internationale richtsnoeren inzake aanbevolen maximale doses (concentraties) en betreffende de beoordeling van verstorende effecten van excessieve toxiciteit.
3.11.2.3.3. Aan de hand van een bepaling van de bewijskracht wordt het verband tussen de endocriene activiteit en de schadelijke effecten vastgesteld op basis van de biologische plausibiliteit, die wordt bepaald in het licht van de beschikbare wetenschappelijke kennis. Het biologisch plausibele verband hoeft niet te worden aangetoond met stofspecifieke gegevens.
3.11.2.3.4. Met gebruikmaking van een bepaling van de bewijskracht wordt bij de beoordeling van de indeling van de stof als hormoonontregelaar met gevolgen voor de menselijke gezondheid overeenkomstig punt 3.11 rekening gehouden met gegevens die in aanmerking worden genomen voor de indeling van een stof als hormoonontregelaar met gevolgen voor het milieu zoals bedoeld in punt 4.2.
3.11.2.4. Toepassing in de tijd
Uiterlijk vanaf 1 mei 2025 worden stoffen op grond van de criteria van de punten 3.11.2.1 tot en met 3.11.2.3 ingedeeld.
Stoffen die vóór 1 mei 2025 in de handel zijn gebracht, hoeven echter tot 1 november 2026 niet op grond van de criteria van de punten 3.11.2.1 tot en met 3.11.2.3 te worden ingedeeld.
3.11.3. Indelingscriteria voor mengsels
3.11.3.1. Indeling van mengsels wanneer gegevens over alle of sommige bestanddelen beschikbaar zijn
3.11.3.1.1. Een mengsel wordt als hormoonontregelaar met gevolgen voor de menselijke gezondheid ingedeeld als ten minste één bestanddeel als hormoonontregelaar met gevolgen voor de menselijke gezondheid, categorie 1 of 2, is ingedeeld en ten minste in een hoeveelheid van de toepasselijke in tabel 3.11.2 vermelde algemene concentratiegrens voor respectievelijk categorie 1 of categorie 2 in het mengsel aanwezig is.
Tabel 3.11.2.
```

### eu-clp-regulation-1272-2008 p-78eabc3c9c249102542f8d2e (cited by lk-e69b5b07-7c94-4d96-b9e5-4fd963ef5006, lk-e69b5b08-7c94-4d96-b9e5-4fd963ef5007)

```text
Algemene concentratiegrenzen voor als hormoonontregelaar met gevolgen voor de menselijke gezondheid ingedeelde bestanddelen van een mengsel waarbij het mengsel wordt ingedeeld
Bestanddeel ingedeeld als: | Algemene concentratiegrenzen waarbij het mengsel wordt ingedeeld als:
Hormoonontregelaar met gevolgen voor de menselijke gezondheid, categorie 1 | Hormoonontregelaar met gevolgen voor de menselijke gezondheid, categorie 2
Hormoonontregelaar met gevolgen voor de menselijke gezondheid, categorie 1 | ≥ 0,1 %
Hormoonontregelaar met gevolgen voor de menselijke gezondheid, categorie 2 | | ≥ 1 % [Noot 1]
Noot: de concentratiegrenzen in deze tabel zijn van toepassing op vaste stoffen en vloeistoffen (gewichtspercent) alsmede op gassen (volumepercent).
Noot 1: Als een hormoonontregelaar met gevolgen voor de menselijke gezondheid van categorie 2 in een concentratie ≥ 0,1 % in het mengsel aanwezig is, dan moet op aanvraag een veiligheidsinformatieblad voor het mengsel beschikbaar zijn.
3.11.3.2. Indeling van mengsels wanneer gegevens over het mengsel als geheel beschikbaar zijn
3.11.3.2.1. De indeling van mengsels wordt gebaseerd op de beschikbare testgegevens over de afzonderlijke bestanddelen van het mengsel, met gebruikmaking van de concentratiegrenzen voor de bestanddelen die als hormoonontregelaar met gevolgen voor de menselijke gezondheid zijn ingedeeld. Per geval kan worden overwogen testgegevens over het mengsel als geheel voor de indeling te gebruiken wanneer die een hormoonontregeling met gevolgen voor de menselijke gezondheid aantonen die niet uit de beoordeling op basis van de afzonderlijke bestanddelen blijkt. In dergelijke gevallen moet aangetoond zijn dat uit de testresultaten voor het mengsel als geheel een conclusie kan worden getrokken, rekening houdend met de dosis (concentratie) en andere factoren zoals duur, waarnemingen, gevoeligheid en statistische analyses van de testsystemen. Passende documentatie die de indeling onderbouwt, wordt bewaard en op verzoek ter beschikking gesteld om te worden bestudeerd.
3.11.3.3. Indeling van mengsels wanneer geen gegevens over het mengsel als geheel beschikbaar zijn: extrapolatieprincipes
3.11.3.3.1. Wanneer het mengsel zelf niet op hormoonontregeling met gevolgen voor de menselijke gezondheid is getest, maar wel voldoende gegevens over de afzonderlijke bestanddelen en over soortgelijke geteste mengsels beschikbaar zijn (waarvoor punt 3.11.3.2.1 geldt) om de gevaren van het mengsel adequaat te typeren, worden die gegevens gebruikt overeenkomstig de extrapolatiebeginselen in punt 1.1.3.
3.11.3.4. Toepassing in de tijd
Uiterlijk vanaf 1 mei 2026 worden mengsels op grond van de criteria van de punten 3.11.3.1, 3.11.3.2 en 3.11.3.3 ingedeeld.
Mengsels die vóór 1 mei 2026 in de handel zijn gebracht, hoeven echter tot 1 mei 2028 niet op grond van de criteria van de punten 3.11.3.1, 3.11.3.2 en 3.11.3.3 te worden ingedeeld.
3.11.4. Voorlichting over de gevaren
3.11.4.1. Voor stoffen en mengsels die aan de criteria voor indeling in deze gevarenklasse (Hormoonontregeling met gevolgen voor de menselijke gezondheid) voldoen, worden de in tabel 3.11.3 vermelde etiketteringselementen gebruikt.
Tabel 3.11.3
Etiketteringselementen voor hormoonontregeling met gevolgen voor de menselijke gezondheid
Indeling | Categorie 1 | Categorie 2
Symbool/pictogram
```

### eu-clp-regulation-1272-2008 p-278f2f9bc1ffc1fc8aeb3b1c (cited by lk-e69b5b07-7c94-4d96-b9e5-4fd963ef5006, lk-e69b5b08-7c94-4d96-b9e5-4fd963ef5007)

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

### eu-clp-regulation-1272-2008 p-a5da1ef971fb17cf8841a5d9 (context by lk-e69b5b08-7c94-4d96-b9e5-4fd963ef5007; excerpt; retrieve the complete passage with source.passages)

```text
d) Onder „biobeschikbaarheid” (of „biologische beschikbaarheid”) wordt verstaan de mate waarin een stof door een organisme wordt opgenomen en zich in een deel van het organisme verspreidt. Dit is afhankelijk van de fysisch-chemische eigenschappen van de stof, de anatomie en fysiologie van het organisme, de farmacokinetiek en de blootstellingsroute. Beschikbaarheid is geen voorwaarde voor biobeschikbaarheid.
e) Onder „bioaccumulatie” wordt verstaan het nettoresultaat van de opname, transformatie en eliminatie van een stof in een organisme als gevolg van alle blootstellingsroutes (d.w.z. lucht, water, sediment/bodem en voedsel).
f) Onder „bioconcentratie” wordt verstaan het nettoresultaat van de opname, transformatie en eliminatie van een stof in een organisme als gevolg van blootstelling via water.
g) Onder „chronische aquatische toxiciteit” word verstaan de intrinsieke schadelijke eigenschap van een stof voor aquatische organismen bij aquatische blootstelling, vastgesteld in relatie tot de levenscyclus van het organisme.
h) Onder „afbraak” wordt verstaan de ontleding van organische moleculen in kleinere moleculen en uiteindelijk in koolstofdioxide, water en zouten.
i) Onder „ECx” wordt verstaan de effectconcentratie waarbij een respons van x % optreedt.
j) Onder „ ►M12 (chronisch) gevaar op lange termijn ◄ ” wordt met het oog op de indeling verstaan het gevaar van een stof of mengsel als gevolg van de chronische toxiciteit daarvan na langdurige blootstelling in het aquatisch milieu.
k) Onder „concentratie zonder waargenomen effecten” (NOEC = No Observed Effect Concentration) wordt verstaan de testconcentratie die direct onder de laagste geteste concentratie ligt waarbij een statistisch significant schadelijk effect optreedt. Bij de NOEC treedt geen statistisch significant schadelijk effect op in vergelijking met de controle.
4.1.1.2. Basiselementen
4.1.1.2.0. | ►M12 De gevarenklasse gevaar voor het aquatisch milieu is onderverdeeld in: — (acuut) aquatisch gevaar op korte termijn; — (chronisch) aquatisch gevaar op lange termijn. ◄
4.1.1.2.1. | De basiselementen voor de indeling voor aquatisch milieugevaar zijn: — acute aquatische toxiciteit; — chronische aquatische toxiciteit; — potentiële of feitelijke bioaccumulatie, en — (biotische of abiotische) afbraak van organische chemische stoffen.
4.1.1.2.2. | De gegevens worden bij voorkeur verkregen volgens de in artikel 8, lid 3, bedoelde gestandaardiseerde testmethoden. In de praktijk moeten ook met andere gestandaardiseerde testmethoden, zoals nationale methoden, verkregen gegevens worden gebruikt wanneer deze methoden gelijkwaardig worden geacht. Bij de indeling wordt rekening gehouden met de beschikbare valide gegevens die met niet-standaardmethoden of zonder testmethoden zijn verkregen, mits deze aan de voorschriften van punt 1 van bijlage XI bij Verordening (EG) nr. 1907/2006 voldoen. In het algemeen worden toxiciteitsgegevens voor zowel zoetwaterdieren als zeedieren beschouwd als geschikt voor gebruik bij de indeling, op voorwaarde dat de gebruikte testmethoden gelijkwaardig zijn. Wanneer dergelijke gegevens niet beschikbaar zijn, wordt de indeling gebaseerd op de beste beschikbare gegevens. Zie ook deel 1 van deze bijlage.
4.1.1.3. Andere overwegingen
4.1.1.3.1. | Voor de milieugevaarindeling van stoffen en mengsels moet worden vastgesteld welke gevaren zij vormen voor het aquatisch milieu. ►M12 Het aquatisch milieu wordt beschouwd aan de hand van de in het water levende organismen en het aquatische ecosysteem waarvan zij deel uitmaken. Het (acute) gevaar op korte termijn en het (chronische) gevaar op lange termijn worden derhalve bepaald aan de hand van de aquatische toxiciteit van de stof of het mengsel, hoewel in voorkomend geval ook rekening wordt gehouden met nadere informatie over de afbraak en de bioaccumulatie. ◄
4.1.1.3.2. | Het indelingssysteem is van toepassing op alle stoffen en mengsels, maar het Europees Agentschap voor chemische stoffen heeft richtsnoeren gepubliceerd voor bijzondere gevallen (bijvoorbeeld metalen).
4.1.2. Indelingscriteria voor stoffen
4.1.2.1. | ►M12 Het indelingssysteem gaat ervan uit dat het intrinsieke gevaar voor aquatische organismen tot uiting komt in de acute en chronische toxiciteit van een stof. Voor het (chronisch) gevaar op lange termijn zijn aparte gevarencategorieën gedefinieerd die de ernst van het geconstateerde gevaar weergeven. ◄ Normaliter wordt bij de bepaling van de geschikte gevarencategorie(ën) de laagste van de beschikbare toxiciteitswaarden tussen en binnen de verschillende trofische niveaus (vissen, schaaldieren, algen/waterplanten) gebruikt. In bepaalde omstandigheden is het echter passend de bewijskracht van de beschikbare gegevens te bepalen.
4.1.2.2. | ►M12 Het basisindelingssysteem voor stoffen omvat één categorie voor (acuut) gevaar op korte termijn en drie categorieën voor (chronisch) gevaar op lange termijn. De categorieën voor (acuut) gevaar op korte termijn en (chronisch) gevaar op lange termijn worden onafhankelijk van elkaar toegepast. ◄
4.1.2.3. | ►M12 De indelingscriteria voor categorie 1 voor acute toxiciteit berusten uitsluitend op gegevens over de acute aquatische toxiciteit (EC50 of LC50). De criteria voor de indeling van een stof in de categorieën 1 tot en met 3 voor chronische toxiciteit behelzen een gefaseerde aanpak, waarbij in eerste instantie wordt nagegaan of de beschikbare informatie over de chronische toxiciteit een indeling voor (chronisch) gevaar op lange termijn rechtvaardigt. Bij ontbreken van adequate gegevens over de chronische toxiciteit worden twee soorten informatie in aanmerking genomen: gegevens over de acute aquatische toxiciteit en gegevens over de lotgevallen in het milieu (afbraak- en bioaccumulatiegegevens) (zie figuur 4.1.1). ◄ Figuur 4.1.1 ▼M12 Categorieën voor stoffen met (chronisch) gevaar op lange termijn voor het aquatisch milieu ▼M2 [image: image] Tekst van het beeld Zijn er adequate chronische toxiciteitsgegevens beschikbaar v
[... 1069 more characters]
```

### eu-clp-regulation-1272-2008 p-38ebcd2024b08b45db52df28 (context by lk-e69b5b0d-7c94-4d96-b9e5-4fd963ef500c)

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

### eu-clp-regulation-1272-2008 p-9c950b060ede42e4f8eccea9 (cited by lk-e69b5b0d-7c94-4d96-b9e5-4fd963ef500c)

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

### eu-clp-regulation-1272-2008 p-ac73333b91d61249bc65f767 (context by lk-e69b5b0d-7c94-4d96-b9e5-4fd963ef500c)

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

### eu-clp-regulation-1272-2008 p-6897d85eed5ceb3f05afce46 (context by lk-e69b5b11-7c94-4d96-b9e5-4fd963ef5010)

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

### eu-clp-regulation-1272-2008 p-c068a7f1465d4125135a13c5 (cited by lk-e69b5b11-7c94-4d96-b9e5-4fd963ef5010)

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

### eu-clp-regulation-1272-2008 p-7e29e119da830b4f9823cda8 (context by lk-e69b5b11-7c94-4d96-b9e5-4fd963ef5010)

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

### eu-clp-regulation-1272-2008 p-7dad0d12521d48082e2d49d8 (context by lk-e69b5b14-7c94-4d96-b9e5-4fd963ef5013)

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

### eu-clp-regulation-1272-2008 p-1ab5be143e9220eee8f5cdea (cited by lk-e69b5b14-7c94-4d96-b9e5-4fd963ef5013)

```text
i) aquatische toxiciteit op korte termijn (bv. resultaten van onderzoek naar acute toxiciteit bij ongewervelde dieren, algen of waterplanten of vissen, in-vitro-onderzoek naar acute toxiciteit met viscellijn);
ii) andere informatie, mits de geschiktheid en betrouwbaarheid ervan redelijkerwijze kunnen worden aangetoond;
4.4.2.5. Toepassing in de tijd
Uiterlijk vanaf 1 mei 2025 worden stoffen op grond van de criteria van de punten 4.4.2.1 tot en met 4.4.2.4 ingedeeld.
Stoffen die vóór 1 mei 2025 in de handel zijn gebracht, hoeven echter tot 1 november 2026 niet op grond van de criteria van de punten 4.4.2.1 tot en met 4.4.2.4 te worden ingedeeld.
4.4.3. Indelingscriteria voor mengsels
4.4.3.1. Een mengsel wordt als PMT of zPzM ingedeeld als ten minste één bestanddeel ervan is ingedeeld als PMT of zPzM en ten minste in een hoeveelheid aanwezig is die overeenstemt met 0,1 gewichtsprocent.
4.4.3.2. Toepassing in de tijd
Uiterlijk vanaf 1 mei 2026 worden mengsels op grond van de criteria van punt 4.4.3.1 ingedeeld.
Mengsels die vóór 1 mei 2026 in de handel zijn gebracht, hoeven echter tot 1 mei 2028 niet op grond van de criteria van punt 4.4.3.1 te worden ingedeeld.
4.4.4. Voorlichting over de gevaren
4.4.4.1. Voor stoffen en mengsels die aan de criteria voor indeling in deze gevarenklasse (PMT- en zPzM-eigenschappen) voldoen, worden de in tabel 4.4.1 vermelde etiketteringselementen gebruikt.
Tabel 4.4.1
Etiketteringselementen voor PMT- en zPzM-eigenschappen
| PMT | zPzM
Symbool/pictogram
Signaalwoord | Gevaar | Gevaar
Gevarenaanduiding | ►C15 EUH450: Kan langdurige en diffuse verontreiniging van watervoorraden veroorzaken ◄ | ►C15 EUH451: Kan zeer langdurige en diffuse verontreiniging van watervoorraden veroorzaken ◄
Veiligheidsaanbevelingen i.v.m. preventie | P201 P202 P273 | P201 P202 P273
Veiligheidsaanbevelingen i.v.m. reactie | P391 | P391
```

### eu-clp-regulation-1272-2008 p-7b78ec5238529ccc199054db (cited by lk-e69b5b14-7c94-4d96-b9e5-4fd963ef5013, lk-e69b5b15-7c94-4d96-b9e5-4fd963ef5014)

```text
Veiligheidsaanbevelingen i.v.m. verwijdering | P501 | P501
4.4.4.2. Toepassing in de tijd voor stoffen
Uiterlijk vanaf 1 mei 2025 worden stoffen overeenkomstig punt 4.4.4.1 geëtiketteerd.
Stoffen die vóór 1 mei 2025 in de handel zijn gebracht, hoeven echter tot 1 november 2026 niet te worden geëtiketteerd overeenkomstig punt 4.4.4.1.
4.4.4.3. Toepassing in de tijd voor mengsels
Uiterlijk vanaf 1 mei 2026 worden mengsels overeenkomstig punt 4.4.4.1 geëtiketteerd.
Mengsels die vóór 1 mei 2026 in de handel zijn gebracht, hoeven echter tot 1 mei 2028 niet te worden geëtiketteerd overeenkomstig punt 4.4.4.1.
▼M2
5. DEEL 5: VERDERE GEVAREN
5.1. Gevaar voor de ozonlaag
5.1.1. Definities en algemene overwegingen
5.1.1.1. | Het ozonafbrekend vermogen (ODP, ozone depleting potential) is een geïntegreerde grootheid die voor elke gehalogeneerde koolwaterstof verschilt en de mate van ozonafbraak in de stratosfeer aangeeft die de gehalogeneerde koolwaterstof naar verwachting op massabasis in vergelijking met CFC-11 zal veroorzaken. De formele definitie van de ODP is de verhouding tussen de geïntegreerde verstoringen en de totale hoeveelheid ozon, voor een differentiële massa-emissie van een bepaalde verbinding ten opzichte van een even grote emissie van CFC-11. Onder „stoffen die gevaarlijk zijn voor de ozonlaag” worden verstaan stoffen die op basis van de beschikbare gegevens over hun eigenschappen en hun voorspelde of waargenomen gedrag en uiteindelijke plaats en vorm in het milieu een gevaar kunnen vormen voor de structuur en/of werking van de ozonlaag. Hieronder vallen de stoffen die zijn opgenomen in bijlage I bij Verordening (EG) nr. 1005/2009 van het Europees Parlement en de Raad van 16 september 2009 betreffende de ozonlaag afbrekende stoffen ( 19 ).
5.1.2. Indelingscriteria voor stoffen
5.1.2.1. | Stoffen worden ingedeeld als gevaarlijk voor de ozonlaag (categorie 1) wanneer de beschikbare gegevens over hun eigenschappen en hun voorspelde of waargenomen gedrag en uiteindelijke plaats en vorm in het milieu uitwijzen dat zij een gevaar kunnen vormen voor de structuur en/of werking van de ozonlaag.
5.1.3. Indelingscriteria voor mengsels
5.1.3.1. | Mengsels worden overeenkomstig tabel 5.1 ingedeeld als gevaarlijk voor de ozonlaag (categorie 1) op basis van de afzonderlijke concentratie van de als gevaarlijk voor de ozonlaag (categorie 1) ingedeeld stoffen die zij bevatten. Tabel 5.1 Algemene concentratiegrenzen voor als gevaarlijk voor de ozonlaag (categorie 1) ingedeelde stoffen (in een mengsel) waarbij het mengsel als gevaarlijk voor de ozonlaag (categorie 1) wordt ingedeeld Indeling van de stof | Indeling van het mengsel Gevaar voor de ozonlaag (categorie 1) | C ≥ 0,1 %
5.1.4. Voorlichting over de gevaren
5.1.4.1. | Voor stoffen en mengsels die aan de criteria voor indeling in deze gevarenklasse voldoen, worden de in tabel 5.2 vermelde etiketteringselementen gebruikt. Tabel 5.2 Etiketteringselementen voor gevaar voor de ozonlaag Symbool/pictogram | [image: image] Signaalwoord | Waarschuwing Gevarenaanduiding | H420: Schadelijk voor de volksgezondheid en het milieu door afbraak van ozon in de bovenste lagen van de atmosfeer Voorzorgsmaatregelen | P502
▼B
BIJLAGE II
```

### eu-clp-regulation-1272-2008 p-bb86ebb53a2fbf949d5983c7 (cited by lk-e69b5b14-7c94-4d96-b9e5-4fd963ef5013, lk-e69b5b15-7c94-4d96-b9e5-4fd963ef5014, lk-e69b5b16-7c94-4d96-b9e5-4fd963ef5015)

```text
SPECIALE VOORSCHRIFTEN VOOR DE ETIKETTERING EN VERPAKKING VAN BEPAALDE STOFFEN EN MENGSELS
De bijlage bestaat uit vijf delen.
— deel 1 bevat speciale voorschriften voor de etikettering van bepaalde ingedeelde stoffen en mengsels;
— deel 2 bevat de voorschriften voor nadere gevarenaanduidingen die op het etiket van bepaalde mengsels moeten worden aangebracht
— deel 3 bevat speciale voorschriften voor de verpakking;
— deel 4 bevat een speciaal voorschrift voor de etikettering van gewasbeschermingsmiddelen.
— deel 5 bevat een lijst van gevaarlijke stoffen en mengsels waarop artikel 29, lid 3, van toepassing is.
1. DEEL 1: AANVULLENDE GEVARENINFORMATIE
De aanduidingen in de punten 1.1 en 1.2 worden overeenkomstig artikel 25, lid 1, toegekend aan stoffen en mengsels die vanwege materiële, gezondheids- of milieugevaren worden ingedeeld.
1.1. Materiële eigenschappen
▼M19 —————
▼M4 —————
▼B
►M19 1.1.1. ◄ EUH014 — „Reageert heftig met water”
Stoffen en mengsels die heftig met water reageren, bijvoorbeeld acetylchloride, alkalimetalen, titaantetrachloride.
►M19 1.1.2. ◄ EUH018 — „Kan bij gebruik een ontvlambaar/ontplofbaar damp-luchtmengsel vormen”
Stoffen en mengsels die zelf niet als ontvlambaar zijn ingedeeld maar die ontvlambare/ontplofbare damp-luchtmengsels kunnen vormen. Voor stoffen kan dit het geval zijn bij gehalogeneerde koolwaterstoffen en voor mengsels kan dit het geval zijn als gevolg van een vluchtig ontvlambaar bestanddeel of als gevolg van het ontsnappen van een vluchtig niet-ontvlambaar bestanddeel.
►M19 1.1.3. ◄ EUH019 — „Kan ontplofbare peroxiden vormen”
Stoffen en mengsels die tijdens opslag peroxiden kunnen vormen, bijvoorbeeld diethylether, 1,4-dioxaan.
►M19 1.1.4. ◄ EUH044 — „Ontploffingsgevaar bij verwarming in afgesloten toestand”
```

### eu-clp-regulation-1272-2008 p-106f9f5a605d16125a55633d (cited by lk-e69b5b15-7c94-4d96-b9e5-4fd963ef5014, lk-e69b5b16-7c94-4d96-b9e5-4fd963ef5015, lk-e69b5b17-7c94-4d96-b9e5-4fd963ef5016, lk-e69b5b18-7c94-4d96-b9e5-4fd963ef5017)

```text
Stoffen en mengsels, als zodanig volgens punt 2.1 van bijlage I niet als ontplofbaar ingedeeld, die echter in de praktijk bij verhitting in voldoende afgesloten toestand explosief gedrag kunnen vertonen. Zo zullen met name bepaalde stoffen die bij verhitting in een stalen vat explosief ontleden, dit in een minder stevige verpakking niet doen.
1.2. Gezondheidseigenschappen
1.2.1. EUH029 — „Vormt giftig gas in contact met water”
Stoffen en mengsels die in contact met water of vochtige lucht een mogelijkerwijs gevaarlijke hoeveelheid gas dat voor acute toxiciteit is ingedeeld in categorie 1, 2 of 3 ontwikkelen, bijvoorbeeld aluminiumfosfide, fosforpentasulfide.
1.2.2. EUH031 — „Vormt giftig gas in contact met zuren”
Stoffen en mengsels die met zuren reageren en daarbij een gevaarlijke hoeveelheid gas dat voor acute toxiciteit is ingedeeld in categorie 3 ontwikkelen, bijvoorbeeld natriumhypochloriet, bariumpolysulfide.
1.2.3. EUH032 — „Vormt zeer giftig gas in contact met zuren”
Stoffen en mengsels die met zuren reageren en daarbij een gevaarlijke hoeveelheid gas dat voor acute toxiciteit is ingedeeld in categorie 1 of 2 ontwikkelen, bijvoorbeeld cyaniden, natriumazide.
1.2.4. EUH066 — „Herhaalde blootstelling kan een droge of een gebarsten huid veroorzaken”
Stoffen en preparaten die reden kunnen geven tot bezorgdheid als gevolg van droge huid, schilferen of kloven maar niet voldoen aan de criteria voor huidirritatie in bijlage I, punt 3.2, op basis van:
— waarnemingen, of
— relevante aanwijzingen betreffende hun voorspelde effecten op de huid.
1.2.5. EUH070 — „Giftig bij oogcontact”
Stoffen of mengsels waarbij een oogirritatietest duidelijk wijst op systemische toxiciteit of leidt tot sterfte bij de proefdieren en dit waarschijnlijk wordt veroorzaakt door opname van de stof of het mengsel via de slijmvliezen van de ogen. De vermelding wordt ook gebruikt als er aanwijzingen zijn voor het optreden van systemische toxiciteit na oogcontact bij mensen.
De vermelding wordt ook gebruikt als een stof of mengsel een andere stof bevat die hiervoor is geëtiketteerd, als de concentratie van deze stof gelijk is aan of groter dan 0,1 %, tenzij anders aangegeven in deel 3 van bijlage VI.
1.2.6. EUH071 — „Bijtend voor de luchtwegen”
Stoffen en mengsels waarvoor gegevens beschikbaar zijn waaruit blijkt dat de toxiciteit, naast de indeling voor toxiciteit bij inademing, berust op een bijtende werking, overeenkomstig bijlage I, punt 3.1.2.3.3 en noot 1 van tabel 3.1.3.
Stoffen en mengsels waarvoor, naast de indeling voor huidcorrosie, geen testgegevens over acute toxiciteit bij inademing beschikbaar zijn en die kunnen worden ingeademd.
2. DEEL 2: SPECIALE VOORSCHRIFTEN VOOR AANVULLENDE ETIKETTERINGSELEMENTEN VOOR BEPAALDE MENGSELS
▼M22
```

### eu-clp-regulation-1272-2008 p-ffc0f3590158c7e51d0f438d (cited by lk-e69b5b16-7c94-4d96-b9e5-4fd963ef5015, lk-e69b5b17-7c94-4d96-b9e5-4fd963ef5016, lk-e69b5b18-7c94-4d96-b9e5-4fd963ef5017)

```text
De vermeldingen in de punten 2.1 tot en met 2.10 en 2.12 worden toegekend aan mengsels overeenkomstig artikel 25, lid 6.
▼B
2.1. Loodhoudende mengsels
Op het etiket van de verpakking van verven en vernissen met een volgens ISO-norm 6503/1984 vastgesteld totaal loodgehalte van meer dan 0,15 % (uitgedrukt in gewicht van het metaal) van het totale gewicht van het mengsel, wordt de volgende vermelding aangebracht:
EUH201 — „Bevat lood. Mag niet worden gebruikt voor voorwerpen waarin kinderen kunnen bijten of waaraan kinderen kunnen zuigen.”
Bij verpakkingen met een inhoud van minder dan 125 ml luidt de vermelding als volgt:
EUH201A — „Let op! Bevat lood.”.
2.2. Mengsels die cyanoacrylaat bevatten
Op het etiket van de verpakking die lijm op basis van cyanoacrylaat direct omsluit, wordt de volgende vermelding aangebracht:
EUH202 — „Cyanoacrylaat. Gevaarlijk. Kleeft binnen enkele seconden huid en oogleden aan elkaar. Buiten het bereik van kinderen houden.”.
Bij de verpakking dienen passende veiligheidsaanbevelingen te worden gevoegd.
2.3. Cement en cementmengsels
Tenzij cement of cementmengsels al zijn ingedeeld en geëtiketteerd als sensibiliserende stof met de gevarenaanduiding H317, „Kan een allergische huidreactie veroorzaken”, wordt op het etiket van de verpakking van cement en cementmengsels met een hoeveelheid oplosbaar zeswaardig chroom van meer dan 0,0002 % van het totale drooggewicht van het cement de volgende vermelding aangebracht:
EUH203 — „Bevat zeswaardig chroom. Kan een allergische reactie veroorzaken.”
Indien reductiemiddelen worden gebruikt, wordt op de verpakking van het cement of de cementmengsels de verpakkingsdatum vermeld en informatie gegeven over de juiste opslagomstandigheden en opslagduur om de activiteit van het reductiemiddel in stand te houden en het gehalte aan oplosbaar zeswaardig chroom onder de 0,0002 % te houden.
2.4. Mengsels die isocyanaten bevatten
Tenzij dit al op het etiket van de verpakking van mengsels die isocyanaten (monomeer, oligomeer, prepolymeer enz., als zodanig of in een mengsel) bevatten, is aangegeven, wordt de volgende vermelding aangebracht:
EUH204 — „Bevat isocyanaten. Kan een allergische reactie veroorzaken.”
2.5. Mengsels die epoxyverbindingen met een gemiddeld molecuulgewicht van ten hoogste 700 bevatten
Tenzij dit al op het etiket van de verpakking van mengsels die epoxyverbindingen met een gemiddeld molecuulgewicht van 700 of lager bevatten, is aangegeven, wordt de volgende vermelding aangebracht:
```

### eu-clp-regulation-1272-2008 p-899ba0dd3f34f17e0d10ad56 (context by lk-e69b5b17-7c94-4d96-b9e5-4fd963ef5016, lk-e69b5b18-7c94-4d96-b9e5-4fd963ef5017)

```text
EUH205 — „Bevat epoxyverbindingen. Kan een allergische reactie veroorzaken.”
2.6. Aan het grote publiek verkochte mengsels die actief chloor bevatten
Op het etiket van de verpakking van preparaten die meer dan 1 % actief chloor bevatten, wordt de volgende vermelding aangebracht:
EUH206 — „Let op! Niet in combinatie met andere producten gebruiken; er kunnen gevaarlijke gassen (chloor) vrijkomen.”
2.7. Mengsels die cadmium(legeringen) bevatten en die bestemd zijn om te worden gebruikt voor het lassen en solderen
Op het etiket van de verpakking van dergelijke mengsels wordt de volgende vermelding aangebracht:
EUH207 — „Let op! Bevat cadmium. Bij het gebruik ontwikkelen zich gevaarlijke dampen. Zie de aanwijzingen van de fabrikant. Neem de veiligheidsvoorschriften in acht.”
▼M2
2.8 Mengsels die ten minste één als sensibiliserend ingedeelde stof bevatten
Op het etiket van de verpakking van niet als sensibiliserend ingedeelde mengsels die ten minste één als sensibiliserend ingedeelde stof bevatten in een concentratie gelijk aan of groter dan de in tabel 3.4.6 van bijlage I aangegeven concentratie, wordt de volgende vermelding aangebracht:
EUH208 — „Bevat (naam van de sensibiliserende stof). Kan een allergische reactie veroorzaken.”
Op het etiket van als sensibiliserend ingedeelde mengsels die naast de stof op grond waarvan het mengsel is ingedeeld, een of meer andere als sensibiliserend ingedeelde stoffen bevatten in een concentratie gelijk aan of groter dan de in tabel 3.4.6 van bijlage I aangegeven concentratie, wordt de naam van die stof(fen) vermeld.
▼M12
Wanneer een mengsel is geëtiketteerd overeenkomstig punt 2.4 of punt 2.5 kan de aanduiding EUH208 worden weggelaten van het etiket voor de desbetreffende stof.
▼B
2.9. Vloeibare mengsels die gehalogeneerde koolwaterstoffen bevatten
Op het etiket van de verpakking van vloeibare mengsels die geen vlampunt of een vlampunt tussen 60 en 93 oC hebben en die een gehalogeneerde koolwaterstof en meer dan 5 % licht ontvlambare of ontvlambare stoffen bevatten, wordt een van de volgende vermeldingen aangebracht, al naar gelang het om licht ontvlambare of ontvlambare stoffen gaat:
EUH209 — „Kan bij gebruik licht ontvlambaar worden” of
EUH209A — „Kan bij gebruik ontvlambaar worden”
2.10. Niet voor het grote publiek bestemde mengsels
```

