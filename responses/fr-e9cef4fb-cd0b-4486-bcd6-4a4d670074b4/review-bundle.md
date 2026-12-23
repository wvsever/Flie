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
  "seconds": 9.3,
  "detail": "run by the remote factory executor at 90fa90b41db8d55a91e36da3f8accff13f53785b"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 3.7,
  "detail": "run by the remote factory executor at 90fa90b41db8d55a91e36da3f8accff13f53785b"
 }
]
```

## lk-414d134f-dbb2-4d9c-b85c-73f1041cdbfa

- inputSha256: `559dc0f13fa4b31193fa6fb1b53042f845d7e2b75c8711add7d70952627b7d09`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-d0f41771cba642cd320a7318 (context), eu-clp-regulation-1272-2008/p-42af2978fd14645258f6be37 (cited), eu-clp-regulation-1272-2008/p-8e8b133d626665d0406ae3b0 (context), eu-clp-regulation-1272-2008/p-61cd2a31e9b52b3136954791 (context), eu-clp-regulation-1272-2008/p-d96e06a8aeaa6bdf07a449d1 (cited), eu-clp-regulation-1272-2008/p-6cae4502e68066d33c1d5a58 (context), eu-clp-regulation-1272-2008/p-fdde5280676a246e50af76aa (context), eu-clp-regulation-1272-2008/p-4be11a0cf21bf10898bda2e7 (cited), eu-clp-regulation-1272-2008/p-a1902055f643e6dd7d03e298 (cited), eu-clp-regulation-1272-2008/p-47634e71efa6cfd6a482a210 (context), eu-clp-regulation-1272-2008/p-b6da3914aba2e8f2ef022249 (context), eu-clp-regulation-1272-2008/p-fe7d606871564549a6b095a3 (cited), eu-clp-regulation-1272-2008/p-be0633f716eaf9637aada202 (context), eu-clp-regulation-1272-2008/p-417778be035ac2f740483f60 (context), eu-clp-regulation-1272-2008/p-d888a7efaf28becda4cd1329 (cited), eu-clp-regulation-1272-2008/p-1b918ac944b9370e7e20fa24 (context), eu-clp-regulation-1272-2008/p-245c0898b0b47fbb345ce186 (context), eu-clp-regulation-1272-2008/p-d146310f1f6688d219cf0aa9 (cited), eu-clp-regulation-1272-2008/p-9c820443c607e016e306e9c1 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-414d134f-dbb2-4d9c-b85c-73f1041cdbfa","kind":"reference","title":"CLP Annex IV Part 2: P101 wording in Dutch, English and French (keep the container or label at hand when medical advice is needed), listed for consumer products","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-42af2978fd14645258f6be37","quote":"26. „leverancier”: een fabrikant, importeur, downstreamgebruiker of distributeur die een stof als zodanig, of in een mengsel, of een mengsel in de handel brengt;"},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-d96e06a8aeaa6bdf07a449d1","quote":"4. Indien een stof of mengsel als gevaarlijk is ingedeeld, zorgen de leveranciers ervoor dat die stof of dat mengsel geëtiketteerd en verpakt wordt overeenkomstig de titels III en IV voordat zij het in de handel brengen."},{"id":"e3","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-4be11a0cf21bf10898bda2e7","quote":"P101 | Taal"},{"id":"e4","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-a1902055f643e6dd7d03e298","quote":"| NL | Bij het inwinnen van medisch advies, de verpakking of het etiket ter beschikking houden."},{"id":"e5","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-4be11a0cf21bf10898bda2e7","quote":"| EN | If medical advice is needed, have product container or label at hand."},{"id":"e6","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-4be11a0cf21bf10898bda2e7","quote":"| FR | En cas de consultation d’un médecin, garder à disposition le récipient ou l’étiquette."},{"id":"e7","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-fe7d606871564549a6b095a3","quote":"4. De te gebruiken veiligheidsaanbevelingen staan vermeld in bijlage IV, deel 2."},{"id":"e8","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-d888a7efaf28becda4cd1329","quote":"P101 | Bij het inwinnen van medisch advies de verpakking of het etiket meenemen. | naar gelang van het geval | | Consumentenproducten"},{"id":"e9","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-fe7d606871564549a6b095a3","quote":"3. De veiligheidsaanbevelingen worden gekozen aan de hand van de criteria in bijlage IV, deel 1, met inachtneming van de gevarenaanduidingen en de beoogde of geïdentificeerde vormen van gebruik van de stof of het mengsel."},{"id":"e10","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-d146310f1f6688d219cf0aa9","quote":"1. Indien de keuze van de veiligheidsaanbevelingen ertoe leidt dat bepaalde veiligheidsaanbevelingen duidelijk overbodig dan wel voor de stof, het mengsel of de verpakking in kwestie duidelijk onnodig zijn, worden die veiligheidsaanbevelingen niet op het etiket vermeld."},{"id":"e11","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-d888a7efaf28becda4cd1329","quote":"Niettegenstaande artikel 22 mag de tekst van veiligheidsaanbevelingen die voorkomen op etiketten en veiligheidsinformatiebladen, enigszins afwijken van de in deze bijlage uiteengezette tekst, mits dergelijke afwijkingen bevorderlijk zijn voor de communicatie van veiligheidsinformatie en het veiligheidsadvies niet wordt afgezwakt of in het gedrang komt."}],"actor":{"text":"Supplier: the manufacturer, importer, downstream user or distributor that places the substance or mixture on the market (Art. 2(26)); it must have a hazardous product labelled before doing so (Art. 4(4)).","evidenceIds":["e1","e2"]},"action":{"text":"Annex IV part 2 gives the P101 text to be used on the label (Art. 22(4)): Dutch \"Bij het inwinnen van medisch advies, de verpakking of het etiket ter beschikking houden.\", English \"If medical advice is needed, have product container or label at hand.\" and French \"En cas de consultation d’un médecin, garder à disposition le récipient ou l’étiquette.\"","evidenceIds":["e3","e4","e5","e6","e7"]},"conditions":[{"text":"Annex IV part 1 lists P101 \"as appropriate\" instead of naming a hazard class, with consumer products as the condition for use.","evidenceIds":["e8"]},{"text":"The statement is chosen for the label with the Annex IV part 1 criteria, taking account of the hazard statements and the intended or identified uses (Art. 22(3)); a statement that is clearly redundant or clearly unnecessary for the product or packaging is left off the label (Art. 28(1)).","evidenceIds":["e9","e10"]}],"exceptions":[{"text":"The label text may differ slightly from the Annex IV text if this helps to communicate the safety information and does not weaken or compromise the safety advice.","evidenceIds":["e11"]}],"limitations":["Read in the archived Dutch consolidated text of 1 July 2026 (source eu-clp-regulation-1272-2008; research package rq-c5a7249c2798dea292e377bc81780f5d). That copy states that it is for information only and not legally binding. The authentic Official Journal texts of the Regulation and of the acts amending Annex IV are not archived and were not read.","Annex IV part 1 of the same copy words P101 differently in Dutch: \"Bij het inwinnen van medisch advies de verpakking of het etiket meenemen.\". Art. 22(4) refers to part 2 for the statements to use.","The archive labels Annex IV passages \"Art. 62\" by inheritance; the actual place is Annex IV. Not an automatic chemical classification, workplace safety instruction, risk assessment or executable rule; the product-specific label and safety data sheet decide which statements apply to a product. Empty arrays do not establish absence of conditions or exceptions.","The other languages were not compared. Text for translation work only: it does not show that a product needs this statement.","LR5 improvement 2026-12-23 (Opus, session claude-20261223-b28-im1): created as the P101 successor of lk-bf284f5c-2b18-45f1-bf56-000000000005, which joined the Dutch text of P101 with the English and French texts of P102. Not yet independently reviewed."],"relationships":[{"type":"SPLIT_FROM","target":"lk-bf284f5c-2b18-45f1-bf56-000000000005","evidenceIds":["e3"],"note":"Successor for statement P101."}]}
```

## lk-68597445-c612-47ae-8aba-ee85c3871606

- inputSha256: `48c91a58d30c5062c98a4ce0635846ecf90538882a0773181217ba1dd8280d83`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-d0f41771cba642cd320a7318 (context), eu-clp-regulation-1272-2008/p-42af2978fd14645258f6be37 (cited), eu-clp-regulation-1272-2008/p-8e8b133d626665d0406ae3b0 (context), eu-clp-regulation-1272-2008/p-61cd2a31e9b52b3136954791 (context), eu-clp-regulation-1272-2008/p-d96e06a8aeaa6bdf07a449d1 (cited), eu-clp-regulation-1272-2008/p-6cae4502e68066d33c1d5a58 (context), eu-clp-regulation-1272-2008/p-4be11a0cf21bf10898bda2e7 (context), eu-clp-regulation-1272-2008/p-a1902055f643e6dd7d03e298 (cited), eu-clp-regulation-1272-2008/p-47634e71efa6cfd6a482a210 (cited), eu-clp-regulation-1272-2008/p-c17a55f8f538bc9fa6b8677e (context), eu-clp-regulation-1272-2008/p-b6da3914aba2e8f2ef022249 (context), eu-clp-regulation-1272-2008/p-fe7d606871564549a6b095a3 (cited), eu-clp-regulation-1272-2008/p-be0633f716eaf9637aada202 (context), eu-clp-regulation-1272-2008/p-d888a7efaf28becda4cd1329 (cited), eu-clp-regulation-1272-2008/p-1b918ac944b9370e7e20fa24 (cited), eu-clp-regulation-1272-2008/p-7c946bf293af6800b68d8551 (context), eu-clp-regulation-1272-2008/p-245c0898b0b47fbb345ce186 (context), eu-clp-regulation-1272-2008/p-d146310f1f6688d219cf0aa9 (cited), eu-clp-regulation-1272-2008/p-9c820443c607e016e306e9c1 (context), eu-clp-regulation-1272-2008/p-417778be035ac2f740483f60 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-68597445-c612-47ae-8aba-ee85c3871606","kind":"reference","title":"CLP Annex IV Part 2: P102 wording in Dutch, English and French (keep out of reach of children), listed for consumer products","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-42af2978fd14645258f6be37","quote":"26. „leverancier”: een fabrikant, importeur, downstreamgebruiker of distributeur die een stof als zodanig, of in een mengsel, of een mengsel in de handel brengt;"},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-d96e06a8aeaa6bdf07a449d1","quote":"4. Indien een stof of mengsel als gevaarlijk is ingedeeld, zorgen de leveranciers ervoor dat die stof of dat mengsel geëtiketteerd en verpakt wordt overeenkomstig de titels III en IV voordat zij het in de handel brengen."},{"id":"e3","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-a1902055f643e6dd7d03e298","quote":"P102 | Taal"},{"id":"e4","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-47634e71efa6cfd6a482a210","quote":"| NL | Buiten het bereik van kinderen houden."},{"id":"e5","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-a1902055f643e6dd7d03e298","quote":"| EN | Keep out of reach of children."},{"id":"e6","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-a1902055f643e6dd7d03e298","quote":"| FR | Tenir hors de portée des enfants."},{"id":"e7","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-fe7d606871564549a6b095a3","quote":"4. De te gebruiken veiligheidsaanbevelingen staan vermeld in bijlage IV, deel 2."},{"id":"e8","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-1b918ac944b9370e7e20fa24","quote":"P102 | Buiten bereik van kinderen houden. | naar gelang van het geval | | Consumentenproducten"},{"id":"e9","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-fe7d606871564549a6b095a3","quote":"3. De veiligheidsaanbevelingen worden gekozen aan de hand van de criteria in bijlage IV, deel 1, met inachtneming van de gevarenaanduidingen en de beoogde of geïdentificeerde vormen van gebruik van de stof of het mengsel."},{"id":"e10","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-d146310f1f6688d219cf0aa9","quote":"1. Indien de keuze van de veiligheidsaanbevelingen ertoe leidt dat bepaalde veiligheidsaanbevelingen duidelijk overbodig dan wel voor de stof, het mengsel of de verpakking in kwestie duidelijk onnodig zijn, worden die veiligheidsaanbevelingen niet op het etiket vermeld."},{"id":"e11","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-d888a7efaf28becda4cd1329","quote":"Niettegenstaande artikel 22 mag de tekst van veiligheidsaanbevelingen die voorkomen op etiketten en veiligheidsinformatiebladen, enigszins afwijken van de in deze bijlage uiteengezette tekst, mits dergelijke afwijkingen bevorderlijk zijn voor de communicatie van veiligheidsinformatie en het veiligheidsadvies niet wordt afgezwakt of in het gedrang komt."}],"actor":{"text":"Supplier: the manufacturer, importer, downstream user or distributor that places the substance or mixture on the market (Art. 2(26)); it must have a hazardous product labelled before doing so (Art. 4(4)).","evidenceIds":["e1","e2"]},"action":{"text":"Annex IV part 2 gives the P102 text to be used on the label (Art. 22(4)): Dutch \"Buiten het bereik van kinderen houden.\", English \"Keep out of reach of children.\" and French \"Tenir hors de portée des enfants.\"","evidenceIds":["e3","e4","e5","e6","e7"]},"conditions":[{"text":"Annex IV part 1 lists P102 \"as appropriate\" instead of naming a hazard class, with consumer products as the condition for use.","evidenceIds":["e8"]},{"text":"The statement is chosen for the label with the Annex IV part 1 criteria, taking account of the hazard statements and the intended or identified uses (Art. 22(3)); a statement that is clearly redundant or clearly unnecessary for the product or packaging is left off the label (Art. 28(1)).","evidenceIds":["e9","e10"]}],"exceptions":[{"text":"The label text may differ slightly from the Annex IV text if this helps to communicate the safety information and does not weaken or compromise the safety advice.","evidenceIds":["e11"]}],"limitations":["Read in the archived Dutch consolidated text of 1 July 2026 (source eu-clp-regulation-1272-2008; research package rq-c5a7249c2798dea292e377bc81780f5d). That copy states that it is for information only and not legally binding. The authentic Official Journal texts of the Regulation and of the acts amending Annex IV are not archived and were not read.","Annex IV part 1 of the same copy words P102 differently in Dutch: \"Buiten bereik van kinderen houden.\". Art. 22(4) refers to part 2 for the statements to use.","The archive labels Annex IV passages \"Art. 62\" by inheritance; the actual place is Annex IV. Not an automatic chemical classification, workplace safety instruction, risk assessment or executable rule; the product-specific label and safety data sheet decide which statements apply to a product. Empty arrays do not establish absence of conditions or exceptions.","The other languages were not compared. Text for translation work only: it does not show that a product needs this statement.","LR5 improvement 2026-12-23 (Opus, session claude-20261223-b28-im1): created as the P102 successor of lk-bf284f5c-2b18-45f1-bf56-000000000005, which joined the Dutch text of P101 with the English and French texts of P102. Not yet independently reviewed."],"relationships":[{"type":"SPLIT_FROM","target":"lk-bf284f5c-2b18-45f1-bf56-000000000005","evidenceIds":["e3"],"note":"Successor for statement P102."}]}
```

## lk-bc7a8418-d815-43d9-a866-c7b5ca1bce2a

- inputSha256: `39235a7b1154ee6f92891f14f2d09897f7fce339963d18c4dde7da10b10f9903`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-f39ceeea96378d640f295354 (cited), eu-reach-regulation-1907-2006/p-3fedf88ea9421417e85d8bb9 (cited), eu-reach-regulation-1907-2006/p-296eff7ee8ef4f3eb03a5fcb (context), eu-reach-regulation-1907-2006/p-7bcb613fb53ea509d4aa879b (context)

```json
{"schemaVersion":"1.1.0","id":"lk-bc7a8418-d815-43d9-a866-c7b5ca1bce2a","kind":"obligation","title":"REACH Annex II 11.1.1 and 11.1.4: section 11 of a safety data sheet must give information for every hazard class or differentiation, state the reason when it says the product is not classified, and substantiate that the classification criteria are not met","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-3fedf88ea9421417e85d8bb9","quote":"Voor elke gevarenklasse of onderverdeling daarvan moet informatie worden verstrekt."},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-3fedf88ea9421417e85d8bb9","quote":"Wanneer niet is voldaan aan de indelingscriteria voor een specifieke gevarenklasse, moet informatie voor onderbouwing van die conclusie worden verstrekt."},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-3fedf88ea9421417e85d8bb9","quote":"Wanneer wordt vermeld dat de stof of het mengsel niet is ingedeeld voor een specifieke gevarenklasse of onderverdeling daarvan, moet op het veiligheidsinformatieblad duidelijk worden vermeld of dat toe te schrijven is aan een gebrek aan gegevens, de technische onmogelijkheid om de gegevens te verkrijgen, geen afdoende gegevens of afdoende gegevens die niet volstaan voor indeling; in het laatste geval moet op het veiligheidsinformatieblad worden gespecificeerd: “gebaseerd op beschikbare gegevens; aan de indelingscriteria is niet voldaan.”."},{"id":"e4","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-f39ceeea96378d640f295354","quote":"11.1. Informatie over gevarenklassen als omschreven in Verordening (EG) nr. 1272/2008\nVerstrek informatie over de volgende relevante gevarenklassen:"}],"actor":{"text":"Supplier compiling a safety data sheet under REACH Annex II.","evidenceIds":["e1","e2"]},"action":{"text":"Must give information for every hazard class or differentiation (11.1.1). When the sheet states that the substance or mixture is not classified for a hazard class or differentiation, it must clearly state whether this is due to a lack of data, the technical impossibility of obtaining the data, inconclusive data, or conclusive data that are not sufficient for classification; in the last case it must carry the statement \"gebaseerd op beschikbare gegevens; aan de indelingscriteria is niet voldaan\" (based on available data, the classification criteria are not met) (11.1.1). When the classification criteria for a hazard class are not met, it must give information that substantiates that conclusion (11.1.4).","evidenceIds":["e1","e3","e2"]},"conditions":[{"text":"Subsection 11.1 concerns the health hazard classes it lists, as defined in Regulation (EC) No 1272/2008.","evidenceIds":["e4"]},{"text":"The duty to state a reason applies when the sheet states that the substance or mixture is not classified for a specific hazard class or differentiation; the prescribed statement applies only when the reason is conclusive data that are not sufficient for classification.","evidenceIds":["e3"]},{"text":"The duty to substantiate applies when the classification criteria for a specific hazard class are not met.","evidenceIds":["e2"]}],"limitations":["The four reasons are alternatives. Lack of data or inconclusive data is not the same as criteria not met, and the prescribed statement must not be used for it. No classification decision can be derived solely from this proposition.","Kept as one record on purpose: points 11.1.1 and 11.1.4 are content rules for the same subsection of the same document, with the same actor, and together answer one question (how section 11.1 deals with a hazard class for which the product is not classified). Each trigger is a separate condition.","Actual place: Annex II, not the mechanical Art. 135 index label. When a safety data sheet must be supplied (Art. 31) and the rest of Annex II are outside this record. The English wording is a translation of the archived Dutch text; use the official text of the language of the sheet.","Read in the archived Dutch consolidated text of 22 June 2026 (source eu-reach-regulation-1907-2006). The authentic Official Journal texts of the Regulation and its amending acts are not archived and were not read; later changes are not excluded.","No executable rule. Empty arrays do not establish absence of conditions or exceptions.","LR5 improvement 2026-12-23 (Opus, session claude-20261223-b28-im1): the second sentence of 11.1.1 with its four reasons and prescribed statement was added, and the triggers were recorded as conditions. Not yet independently reviewed."]}
```

## lk-bf284f5c-2b18-45f1-bf56-000000000006

- inputSha256: `8214ddf820d87affd6619ff685628215725e9ddb519087ca5af1fa39f987deb6`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-6fff5263bc2b08756e7764de (cited), eu-clp-regulation-1272-2008/p-32096663bd6cb37ff2541aa3 (cited), eu-clp-regulation-1272-2008/p-39562b6c55788ce061ce5393 (context), eu-clp-regulation-1272-2008/p-d0f41771cba642cd320a7318 (context), eu-clp-regulation-1272-2008/p-42af2978fd14645258f6be37 (cited), eu-clp-regulation-1272-2008/p-8e8b133d626665d0406ae3b0 (context), eu-clp-regulation-1272-2008/p-61cd2a31e9b52b3136954791 (context), eu-clp-regulation-1272-2008/p-d96e06a8aeaa6bdf07a449d1 (cited), eu-clp-regulation-1272-2008/p-6cae4502e68066d33c1d5a58 (context), eu-clp-regulation-1272-2008/p-36376c8a58ced8d274f3ebda (context), eu-clp-regulation-1272-2008/p-b6da3914aba2e8f2ef022249 (context), eu-clp-regulation-1272-2008/p-fe7d606871564549a6b095a3 (cited), eu-clp-regulation-1272-2008/p-be0633f716eaf9637aada202 (context), eu-clp-regulation-1272-2008/p-1b918ac944b9370e7e20fa24 (context), eu-clp-regulation-1272-2008/p-7c946bf293af6800b68d8551 (cited), eu-clp-regulation-1272-2008/p-ca1832bf6e0daeaaa5becd1f (context), eu-clp-regulation-1272-2008/p-245c0898b0b47fbb345ce186 (context), eu-clp-regulation-1272-2008/p-d146310f1f6688d219cf0aa9 (cited), eu-clp-regulation-1272-2008/p-9c820443c607e016e306e9c1 (context), eu-clp-regulation-1272-2008/p-417778be035ac2f740483f60 (context), eu-clp-regulation-1272-2008/p-d888a7efaf28becda4cd1329 (cited)

```json
{"schemaVersion":"1.1.0","id":"lk-bf284f5c-2b18-45f1-bf56-000000000006","kind":"reference","title":"CLP Annex IV Part 2: P212 wording in Dutch, English and French (avoid heating under confinement or reduction of the desensitising agent), listed for desensitised explosives categories 1 to 4","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-32096663bd6cb37ff2541aa3","quote":"| EN | Avoid heating under confinement or reduction of the desensitising agent."},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-32096663bd6cb37ff2541aa3","quote":"| FR | Éviter d'échauffer en milieu confiné ou en cas de diminution de la quantité d'agent désensibilisateur."},{"id":"e3","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-32096663bd6cb37ff2541aa3","quote":"| NL | Vermijd verwarming onder opsluiting of vermindering van de ongevoeligheidsagens."},{"id":"e4","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-42af2978fd14645258f6be37","quote":"26. „leverancier”: een fabrikant, importeur, downstreamgebruiker of distributeur die een stof als zodanig, of in een mengsel, of een mengsel in de handel brengt;"},{"id":"e5","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-d96e06a8aeaa6bdf07a449d1","quote":"4. Indien een stof of mengsel als gevaarlijk is ingedeeld, zorgen de leveranciers ervoor dat die stof of dat mengsel geëtiketteerd en verpakt wordt overeenkomstig de titels III en IV voordat zij het in de handel brengen."},{"id":"e6","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-6fff5263bc2b08756e7764de","quote":"P212 | Language"},{"id":"e7","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-fe7d606871564549a6b095a3","quote":"4. De te gebruiken veiligheidsaanbevelingen staan vermeld in bijlage IV, deel 2."},{"id":"e8","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-7c946bf293af6800b68d8551","quote":"P212 | Vermijd verwarming onder opsluiting of vermindering van de ongevoeligheidsagens. | Ongevoelig gemaakte ontplofbare stoffen (afdeling 2.17) | 1, 2, 3, 4"},{"id":"e9","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-fe7d606871564549a6b095a3","quote":"3. De veiligheidsaanbevelingen worden gekozen aan de hand van de criteria in bijlage IV, deel 1, met inachtneming van de gevarenaanduidingen en de beoogde of geïdentificeerde vormen van gebruik van de stof of het mengsel."},{"id":"e10","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-d146310f1f6688d219cf0aa9","quote":"1. Indien de keuze van de veiligheidsaanbevelingen ertoe leidt dat bepaalde veiligheidsaanbevelingen duidelijk overbodig dan wel voor de stof, het mengsel of de verpakking in kwestie duidelijk onnodig zijn, worden die veiligheidsaanbevelingen niet op het etiket vermeld."},{"id":"e11","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-d888a7efaf28becda4cd1329","quote":"Niettegenstaande artikel 22 mag de tekst van veiligheidsaanbevelingen die voorkomen op etiketten en veiligheidsinformatiebladen, enigszins afwijken van de in deze bijlage uiteengezette tekst, mits dergelijke afwijkingen bevorderlijk zijn voor de communicatie van veiligheidsinformatie en het veiligheidsadvies niet wordt afgezwakt of in het gedrang komt."}],"actor":{"text":"Supplier: the manufacturer, importer, downstream user or distributor that places the substance or mixture on the market (Art. 2(26)); it must have a hazardous product labelled before doing so (Art. 4(4)).","evidenceIds":["e4","e5"]},"action":{"text":"Annex IV part 2 gives the P212 text to be used on the label (Art. 22(4)): Dutch \"Vermijd verwarming onder opsluiting of vermindering van de ongevoeligheidsagens.\", English \"Avoid heating under confinement or reduction of the desensitising agent.\" and French \"Éviter d'échauffer en milieu confiné ou en cas de diminution de la quantité d'agent désensibilisateur.\"","evidenceIds":["e6","e3","e1","e2","e7"]},"conditions":[{"text":"Annex IV part 1 lists P212 for desensitised explosives (section 2.17) categories 1, 2, 3 and 4, with the same Dutch sentence.","evidenceIds":["e8"]},{"text":"The statement is chosen for the label with the Annex IV part 1 criteria, taking account of the hazard statements and the intended or identified uses (Art. 22(3)); a statement that is clearly redundant or clearly unnecessary for the product or packaging is left off the label (Art. 28(1)).","evidenceIds":["e9","e10"]}],"exceptions":[{"text":"The label text may differ slightly from the Annex IV text if this helps to communicate the safety information and does not weaken or compromise the safety advice.","evidenceIds":["e11"]}],"limitations":["Read in the archived Dutch consolidated text of 1 July 2026 (source eu-clp-regulation-1272-2008; research package rq-c5a7249c2798dea292e377bc81780f5d). That copy states that it is for information only and not legally binding. The authentic Official Journal texts of the Regulation and of the acts amending Annex IV are not archived and were not read.","The archive labels Annex IV passages \"Art. 62\" by inheritance; the actual place is Annex IV. Not an automatic chemical classification, workplace safety instruction, risk assessment or executable rule; the product-specific label and safety data sheet decide which statements apply to a product. Empty arrays do not establish absence of conditions or exceptions.","The heading \"P212 | Language\" stands in the passage before the Dutch, English and French lines; the archived text runs on without another heading. The other languages were not compared. Text for translation work only: it does not show that a product needs P212.","LR5 improvement 2026-12-23 (Opus, session claude-20261223-b28-im1): the statement was identified as P212 from its heading and from part 1; the supplier replaces \"label localisation implementer\", which is not a role in the Regulation. Not yet independently reviewed."]}
```

## lk-e63a1027-ef58-41d1-b7b3-41c23cd90fd8

- inputSha256: `6ea2b35a9dc8388463d66ebd330438dee026276ba24589ec145009f84912eb12`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-81bb997819a7f96ab48ebc8f (context), eu-reach-regulation-1907-2006/p-34dc636b313514263b5e8708 (cited), eu-reach-regulation-1907-2006/p-ccac7937966882ee11c6cfd9 (context), eu-reach-regulation-1907-2006/p-65f2623ec3dc20d2a28e8910 (context), eu-reach-regulation-1907-2006/p-4b433aad6f1dd344db8bc976 (cited), eu-reach-regulation-1907-2006/p-c36173b0c84fdfb4754a2c3a (context)

```json
{"schemaVersion":"1.1.0","id":"lk-e63a1027-ef58-41d1-b7b3-41c23cd90fd8","kind":"prohibition","title":"REACH Annex XVII entry 1: polychlorinated terphenyls (PCTs) must not be placed on the market or used as a substance, or in mixtures (including waste oils) or equipment in a concentration above 50 mg/kg (0.005% by weight)","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-34dc636b313514263b5e8708","quote":"Polychloorterfenylen (pct’s)"},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-34dc636b313514263b5e8708","quote":"Mogen niet in de handel worden gebracht of worden gebruikt:"},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-34dc636b313514263b5e8708","quote":"in mengsels, met inbegrip van afgewerkte oliën, of in apparaten, in een concentratie van meer dan 50 mg/kg (0,005 gewichtsprocent)."},{"id":"e4","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-34dc636b313514263b5e8708","quote":"Mogen niet in de handel worden gebracht of worden gebruikt:\n— als stof,"},{"id":"e5","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-4b433aad6f1dd344db8bc976","quote":"mag niet worden vervaardigd, in de handel worden gebracht of worden gebruikt tenzij aan de voorwaarden van die beperking wordt voldaan."},{"id":"e6","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-34dc636b313514263b5e8708","quote":"Voor stoffen die in deze bijlage zijn opgenomen omdat hiervoor beperkingen waren vastgesteld in Richtlijn 76/769/EEG (de vermeldingen 1 tot en met 58) gelden de beperkingen niet voor de opslag, bewaring, behandeling, overbrenging in recipiënten of overbrenging van de ene recipiënt naar de andere van die stoffen met het oog op uitvoer, tenzij de vervaardiging van die stoffen verboden is."},{"id":"e7","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-4b433aad6f1dd344db8bc976","quote":"Dit geldt niet voor de vervaardiging, het in de handel brengen en het gebruik van een stof bij wetenschappelijk onderzoek en wetenschappelijke ontwikkeling."}],"actor":{"text":"Anyone who places polychlorinated terphenyls on the market or uses them, as a substance, in mixtures or in equipment.","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"Must not place polychlorinated terphenyls on the market or use them (1) as a substance, without any concentration threshold, or (2) in mixtures, including waste oils, or in equipment, in a concentration above 50 mg/kg.","evidenceIds":["e1","e2","e4","e3","e5"]},"conditions":[{"text":"The substance is a polychlorinated terphenyl, on its own or in a mixture (including waste oils) or equipment.","evidenceIds":["e1","e2","e4","e3"]}],"exceptions":[{"text":"The restrictions of entries 1 to 58 do not apply to storage, keeping, treatment, filling into containers or transfer from one container to another with a view to export, unless the manufacture of the substance is prohibited (Annex XVII, introduction).","evidenceIds":["e6"]},{"text":"The restriction does not apply to manufacture, placing on the market or use of a substance in scientific research and development (Art. 67(1)).","evidenceIds":["e7"]}],"quantities":[{"text":"Mixtures and equipment only: more than 50 mg/kg (0.005% by weight). The entry gives no threshold for the substance itself.","evidenceIds":["e3","e4"]}],"limitations":["UNKNOWN: whether the manufacture of PCTs is prohibited by another rule, which would remove the export exception. Entry 1 itself names only placing on the market and use. Other exemptions in the Regulation, including its general scope exclusions, were not analysed here.","Do not confuse PCT with PCB.","Actual place: Annex XVII, not the mechanical Art. 135 index label.","Read in the archived Dutch consolidated text of 22 June 2026 (source eu-reach-regulation-1907-2006). The authentic Official Journal texts of the Regulation and its amending acts are not archived and were not read; later changes are not excluded.","No executable rule. Empty arrays do not establish absence of conditions or exceptions.","LR5 improvement 2026-12-23 (Opus, session claude-20261223-b28-im1): the first indent (PCTs as a substance, without a threshold) and the two exceptions were added with evidence. Not yet independently reviewed."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### eu-clp-regulation-1272-2008 p-d0f41771cba642cd320a7318 (context by lk-414d134f-dbb2-4d9c-b85c-73f1041cdbfa, lk-68597445-c612-47ae-8aba-ee85c3871606, lk-bf284f5c-2b18-45f1-bf56-000000000006)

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

### eu-clp-regulation-1272-2008 p-42af2978fd14645258f6be37 (cited by lk-414d134f-dbb2-4d9c-b85c-73f1041cdbfa, lk-68597445-c612-47ae-8aba-ee85c3871606, lk-bf284f5c-2b18-45f1-bf56-000000000006)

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

### eu-clp-regulation-1272-2008 p-8e8b133d626665d0406ae3b0 (context by lk-414d134f-dbb2-4d9c-b85c-73f1041cdbfa, lk-68597445-c612-47ae-8aba-ee85c3871606, lk-bf284f5c-2b18-45f1-bf56-000000000006)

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

### eu-clp-regulation-1272-2008 p-61cd2a31e9b52b3136954791 (context by lk-414d134f-dbb2-4d9c-b85c-73f1041cdbfa, lk-68597445-c612-47ae-8aba-ee85c3871606, lk-bf284f5c-2b18-45f1-bf56-000000000006)

```text
Artikel 3
Gevaarlijke stoffen en mengsels en specificatie van de gevarenklassen
Een stof of mengsel waarvoor de criteria voor fysische gevaren, gezondheidsgevaren of milieugevaren van de delen 2 tot en met 5 van bijlage I vervuld zijn, is gevaarlijk en wordt ingedeeld in de toepasselijke gevarenklassen van die bijlage.
Indien in bijlage I de gevarenklassen onderverdeeld zijn op grond van de blootstellingsroute of de aard van de effecten, wordt de stof of het mengsel volgens die onderverdeling ingedeeld.
```

### eu-clp-regulation-1272-2008 p-d96e06a8aeaa6bdf07a449d1 (cited by lk-414d134f-dbb2-4d9c-b85c-73f1041cdbfa, lk-68597445-c612-47ae-8aba-ee85c3871606, lk-bf284f5c-2b18-45f1-bf56-000000000006)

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

### eu-clp-regulation-1272-2008 p-6cae4502e68066d33c1d5a58 (context by lk-414d134f-dbb2-4d9c-b85c-73f1041cdbfa, lk-68597445-c612-47ae-8aba-ee85c3871606, lk-bf284f5c-2b18-45f1-bf56-000000000006)

```text
▼B
TITEL II
GEVARENINDELING
HOOFDSTUK 1
Inventarisatie en bestudering van informatie
```

### eu-clp-regulation-1272-2008 p-fdde5280676a246e50af76aa (context by lk-414d134f-dbb2-4d9c-b85c-73f1041cdbfa)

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

### eu-clp-regulation-1272-2008 p-4be11a0cf21bf10898bda2e7 (cited by lk-414d134f-dbb2-4d9c-b85c-73f1041cdbfa, lk-68597445-c612-47ae-8aba-ee85c3871606)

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

### eu-clp-regulation-1272-2008 p-a1902055f643e6dd7d03e298 (cited by lk-414d134f-dbb2-4d9c-b85c-73f1041cdbfa, lk-68597445-c612-47ae-8aba-ee85c3871606)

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

### eu-clp-regulation-1272-2008 p-47634e71efa6cfd6a482a210 (cited by lk-414d134f-dbb2-4d9c-b85c-73f1041cdbfa, lk-68597445-c612-47ae-8aba-ee85c3871606)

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

### eu-clp-regulation-1272-2008 p-b6da3914aba2e8f2ef022249 (context by lk-414d134f-dbb2-4d9c-b85c-73f1041cdbfa, lk-68597445-c612-47ae-8aba-ee85c3871606, lk-bf284f5c-2b18-45f1-bf56-000000000006)

```text
Artikel 21
Gevarenaanduidingen
1. Op het etiket worden de toepasselijke gevarenaanduidingen vermeld overeenkomstig de indeling van de gevaarlijke stof of het gevaarlijk mengsel.
2. Voor elke indeling zijn de toepasselijke gevarenaanduidingen aangegeven in de tabellen met de etiketteringselementen voor elke gevarenklasse in bijlage I, delen 2 tot en met 5.
3. Indien een stof in bijlage VI, deel 3, is opgenomen, wordt de gevarenaanduiding voor elke specifieke indeling onder de vermelding in dat deel op het etiket gebruikt, samen met de in lid 2 bedoelde gevarenaanduidingen voor elke andere indeling die niet onder de bedoelde vermelding valt.
4. De te gebruiken gevarenaanduidingen staan vermeld in bijlage III.
```

### eu-clp-regulation-1272-2008 p-fe7d606871564549a6b095a3 (cited by lk-414d134f-dbb2-4d9c-b85c-73f1041cdbfa, lk-68597445-c612-47ae-8aba-ee85c3871606, lk-bf284f5c-2b18-45f1-bf56-000000000006)

```text
Artikel 22
Veiligheidsaanbevelingen
1. Op het etiket worden de toepasselijke veiligheidsaanbevelingen vermeld.
2. De veiligheidsaanbevelingen worden gekozen uit die welke zijn vermeld in de tabellen met de etiketteringselementen voor elke gevarenklasse in bijlage I, delen 2 tot en met 5.
3. De veiligheidsaanbevelingen worden gekozen aan de hand van de criteria in bijlage IV, deel 1, met inachtneming van de gevarenaanduidingen en de beoogde of geïdentificeerde vormen van gebruik van de stof of het mengsel.
4. De te gebruiken veiligheidsaanbevelingen staan vermeld in bijlage IV, deel 2.
```

### eu-clp-regulation-1272-2008 p-be0633f716eaf9637aada202 (context by lk-414d134f-dbb2-4d9c-b85c-73f1041cdbfa, lk-68597445-c612-47ae-8aba-ee85c3871606, lk-bf284f5c-2b18-45f1-bf56-000000000006)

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

### eu-clp-regulation-1272-2008 p-417778be035ac2f740483f60 (context by lk-414d134f-dbb2-4d9c-b85c-73f1041cdbfa, lk-68597445-c612-47ae-8aba-ee85c3871606, lk-bf284f5c-2b18-45f1-bf56-000000000006)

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

### eu-clp-regulation-1272-2008 p-d888a7efaf28becda4cd1329 (cited by lk-414d134f-dbb2-4d9c-b85c-73f1041cdbfa, lk-68597445-c612-47ae-8aba-ee85c3871606, lk-bf284f5c-2b18-45f1-bf56-000000000006)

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

### eu-clp-regulation-1272-2008 p-1b918ac944b9370e7e20fa24 (cited by lk-414d134f-dbb2-4d9c-b85c-73f1041cdbfa, lk-68597445-c612-47ae-8aba-ee85c3871606, lk-bf284f5c-2b18-45f1-bf56-000000000006)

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

### eu-clp-regulation-1272-2008 p-245c0898b0b47fbb345ce186 (context by lk-414d134f-dbb2-4d9c-b85c-73f1041cdbfa, lk-68597445-c612-47ae-8aba-ee85c3871606, lk-bf284f5c-2b18-45f1-bf56-000000000006)

```text
Artikel 27
Voorrangsbeginselen voor gevarenaanduidingen
Indien een stof of mengsel in verscheidene gevarenklassen of in verscheidene onderverdelingen van een gevarenklasse is ingedeeld, worden op het etiket alle uit de indeling voortvloeiende gevarenaanduidingen aangebracht, tenzij dat onmiskenbaar leidt tot dubbele of overbodige aanduidingen.
```

### eu-clp-regulation-1272-2008 p-d146310f1f6688d219cf0aa9 (cited by lk-414d134f-dbb2-4d9c-b85c-73f1041cdbfa, lk-68597445-c612-47ae-8aba-ee85c3871606, lk-bf284f5c-2b18-45f1-bf56-000000000006)

```text
Artikel 28
Voorrangsbeginselen voor veiligheidsaanbevelingen
1. Indien de keuze van de veiligheidsaanbevelingen ertoe leidt dat bepaalde veiligheidsaanbevelingen duidelijk overbodig dan wel voor de stof, het mengsel of de verpakking in kwestie duidelijk onnodig zijn, worden die veiligheidsaanbevelingen niet op het etiket vermeld.
2. Indien de stof of het mengsel aan het publiek wordt aangeboden, wordt één veiligheidsaanbeveling betreffende de verwijdering van die stof of dat mengsel alsook betreffende de verwijdering van de verpakking, op het etiket vermeld, tenzij dit niet vereist is uit hoofde van artikel 22 van deze verordening.
In alle andere gevallen zijn veiligheidsaanbevelingen betreffende verwijdering niet vereist als duidelijk is dat de verwijdering van de stof of het mengsel of de verpakking geen gevaar voor de gezondheid van de mens of voor het milieu oplevert.
3. Op het etiket worden niet meer dan zes veiligheidsaanbevelingen vermeld, tenzij dat nodig is om de aard en de ernst van de gevaren aan te geven.
```

### eu-clp-regulation-1272-2008 p-9c820443c607e016e306e9c1 (context by lk-414d134f-dbb2-4d9c-b85c-73f1041cdbfa, lk-68597445-c612-47ae-8aba-ee85c3871606, lk-bf284f5c-2b18-45f1-bf56-000000000006)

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

### eu-clp-regulation-1272-2008 p-7c946bf293af6800b68d8551 (cited by lk-68597445-c612-47ae-8aba-ee85c3871606, lk-bf284f5c-2b18-45f1-bf56-000000000006)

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

### eu-reach-regulation-1907-2006 p-f39ceeea96378d640f295354 (cited by lk-bc7a8418-d815-43d9-a866-c7b5ca1bce2a)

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

### eu-reach-regulation-1907-2006 p-3fedf88ea9421417e85d8bb9 (cited by lk-bc7a8418-d815-43d9-a866-c7b5ca1bce2a)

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

### eu-reach-regulation-1907-2006 p-296eff7ee8ef4f3eb03a5fcb (context by lk-bc7a8418-d815-43d9-a866-c7b5ca1bce2a)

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

### eu-reach-regulation-1907-2006 p-7bcb613fb53ea509d4aa879b (context by lk-bc7a8418-d815-43d9-a866-c7b5ca1bce2a)

```text
j)
redoxpotentiaal;
k)
mogelijkheid tot radicaalvorming;
l)
fotokatalytische eigenschappen.
Vermeld andere fysische en chemische parameters indien dat relevant is voor het veilige gebruik van de stof of het mengsel.
10. RUBRIEK 10: Stabiliteit en reactiviteit
In deze rubriek van het veiligheidsinformatieblad moet de stabiliteit van de stof of het mengsel worden beschreven, alsook de mogelijkheid van gevaarlijke reacties die zich onder bepaalde gebruiksomstandigheden en ook bij het vrijkomen in het milieu kunnen voordoen; in voorkomend geval moet naar de gebruikte testmethoden worden verwezen. Wanneer wordt vermeld dat een specifieke eigenschap niet van toepassing is of er over een specifieke eigenschap geen informatie beschikbaar is, moeten de redenen daarvoor worden aangegeven.
10.1. Reactiviteit
10.1.1. Beschrijf de reactiviteitsgevaren van de stof of het mengsel. Verstrek specifieke testgegevens voor de stof of het hele mengsel wanneer die beschikbaar zijn. De informatie kan echter ook op algemene gegevens voor de categorie of soort stof of mengsel zijn gebaseerd wanneer dergelijke gegevens het verwachte gevaar van de stof of het mengsel correct weergeven.
10.1.2. Wanneer voor mengsels geen gegevens beschikbaar zijn, moeten gegevens over de stoffen in het mengsel worden verstrekt. Bij de vaststelling van incompatibele producten moet rekening worden gehouden met de stoffen, recipiënten en verontreinigingen waaraan de stof of het mengsel tijdens het vervoer, de opslag of het gebruik kan worden blootgesteld.
10.2. Chemische stabiliteit
Vermeld of de stof of het mengsel bij normale atmosferische omstandigheden en verwachte temperatuur en druk bij opslag en hantering stabiel of onstabiel is. Beschrijf stabilisatoren die worden of misschien moeten worden gebruikt om de stof of het mengsel chemisch stabiel te houden. Vermeld de mogelijke implicatie voor de veiligheid van een verandering in fysisch voorkomen van de stof of het mengsel. Geef voor ongevoelig gemaakte ontplofbare stoffen informatie over de houdbaarheid en instructies over de wijze waarop de desensibilisatie moet worden gecontroleerd, en vermeld dat het verwijderen van het ongevoeligheidsagens het product tot een ontplofbare stof maakt.
10.3. Mogelijke gevaarlijke reacties
Vermeld in voorkomend geval of de stof of het mengsel kan reageren of polymeriseren, waarbij overdruk of overtollige hitte vrijkomt of andere gevaarlijke omstandigheden worden gecreëerd. Beschrijf de omstandigheden waarin zich gevaarlijke reacties kunnen voordoen.
10.4. Te vermijden omstandigheden
Vermeld omstandigheden zoals temperatuur, druk, licht, schokken, ontladingen van statische elektriciteit, trillingen of andere vormen van fysische belasting die tot een gevaarlijke situatie kunnen leiden (“te vermijden omstandigheden”), in voorkomend geval met een korte beschrijving van de maatregelen die moeten worden genomen om de met dergelijke gevaren verbonden risico’s te beheren. Geef voor ongevoelig gemaakte ontplofbare stoffen informatie over de maatregelen die moeten worden genomen om de onbedoelde verwijdering van het ongevoeligheidsagens te voorkomen, en vermeld de te vermijden omstandigheden indien de stof of het mengsel onvoldoende ongevoelig is gemaakt.
10.5. Chemisch op elkaar inwerkende materialen
Vermeld groepen van stoffen of mengsels of specifieke stoffen, zoals water, lucht, zuren, basen of oxiderende stoffen, waarmee de stof of het mengsel kan reageren waardoor een gevaarlijke situatie ontstaat (zoals een ontploffing, het vrijkomen van giftige of ontvlambare materialen, of het vrijkomen van zeer grote hitte), in voorkomend geval met een korte beschrijving van de maatregelen die moeten worden genomen om de met dergelijke gevaren verbonden risico’s te beheren.
```

### eu-clp-regulation-1272-2008 p-6fff5263bc2b08756e7764de (cited by lk-bf284f5c-2b18-45f1-bf56-000000000006)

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

### eu-clp-regulation-1272-2008 p-36376c8a58ced8d274f3ebda (context by lk-bf284f5c-2b18-45f1-bf56-000000000006)

```text
| PL | Przechowywać z dala od źródeł ciepła, gorących powierzchni, źródeł iskrzenia, otwartego ognia i innych źródeł zapłonu. Nie palić.
| PT | Manter afastado do calor, superfícies quentes, faísca, chama aberta e outras fontes de ignição. Não fumar.
| RO | A se păstra departe de surse de căldură, suprafețe fierbinți, scântei, flăcări și alte surse de aprindere. Fumatul interzis.
| SK | Uchovávajte mimo dosahu tepla, horúcich povrchov, iskier, otvoreného ohňa a iných zdrojov zapálenia. Nefajčite.
| SL | Hraniti ločeno od vročine, vročih površin, isker, odprtega ognja in drugih virov vžiga. Kajenje prepovedano.
| FI | Suojaa lämmöltä, kuumilta pinnoilta, kipinöiltä, avotulelta ja muilta sytytyslähteiltä. Tupakointi kielletty.
| SV | Får inte utsättas för värme, heta ytor, gnistor, öppen låga eller andra antändningskällor. Rökning förbjuden.
▼B
P211 | Taal
| BG | Да не се пръска към открит пламък или друг източник на запалване.
| ES | No pulverizar sobre una llama abierta u otra fuente de ignición.
| CS | Nestříkejte do otevřeného ohně nebo jiných zdrojů zapálení.
| DA | Spray ikke mod åben ild eller andre antændelseskilder.
| DE | Nicht gegen offene Flamme oder andere Zündquelle sprühen.
| ET | Mitte pihustada leekidesse või muusse süüteallikasse.
| EL | Μην ψεκάζετε κοντά σε γυμνή φλόγα ή άλλη πηγή ανάφλεξης.
| EN | Do not spray on an open flame or other ignition source.
| FR | Ne pas vaporiser sur une flamme nue ou sur toute autre source d’ignition.
| GA | Ná spraeáil ar lasair gan chosaint ná ar fhoinse eile adhainte.
▼M5
```

### eu-clp-regulation-1272-2008 p-ca1832bf6e0daeaaa5becd1f (context by lk-bf284f5c-2b18-45f1-bf56-000000000006)

```text
▼M19
P222 | Blootstelling aan lucht vermijden. | Ontvlambare gassen (afdeling 2.2) | Pyrofore gassen | — als het benadrukken van de gevarenaanduiding nodig wordt geacht.
Pyrofore vloeistoffen (afdeling 2.9) | 1
Pyrofore vaste stoffen (afdeling 2.10) | 1
▼M12
P223 | Contact met water vermijden. | Stoffen en mengsels die in contact met water ontvlambare gassen ontwikkelen (afdeling 2.12) | 1, 2 | — als het benadrukken van de gevarenaanduiding nodig wordt geacht
▼M19
P230 | Vochtig houden met ... | Ontplofbare stoffen (afdeling 2.1) | Subklassen 1.1, 1.2, 1.3 en 1.5 | De fabrikant/leverancier moet geschikt materiaal specificeren — voor stoffen en mengsels die zijn bevochtigd, verdund, opgelost of gesuspendeerd met een flegmatisator om hun explosieve eigenschappen te onderdrukken
Ongevoelig gemaakte ontplofbare stoffen (afdeling 2.17) | 1, 2, 3, 4 | De fabrikant/leverancier moet geschikt materiaal specificeren
▼M12
P231 | Inhoud onder inert gas/… gebruiken en bewaren. | Pyrofore vloeistoffen (afdeling 2.9) | 1 | …Geschikt(e) vloeistof of gas door fabrikant/leverancier te specificeren, indien „inert gas” niet van toepassing is.
Pyrofore vaste stoffen (afdeling 2.10) | 1
Stoffen en mengsels die in contact met water ontvlambare gassen ontwikkelen (afdeling 2.12) | 1, 2, 3 | — indien de stof of het mengsel gemakkelijk reageert met het vocht in de lucht. …Geschikt(e) vloeistof of gas door fabrikant/leverancier te specificeren, indien „inert gas” niet van toepassing is.
▼B
P232 | Tegen vocht beschermen. | Stoffen en mengsels die in contact met water ontvlambare gassen ontwikkelen (afdeling 2.12) | 1, 2, 3
▼M19
P233 | In goed gesloten verpakking bewaren. | Ontvlambare vloeistoffen (afdeling 2.6) | 1, 2, 3 | — als de vloeistof vluchtig is en er daardoor een ontplofbare omgeving kan ontstaan
Pyrofore vloeistoffen (afdeling 2.9) | 1
Pyrofore vaste stoffen (afdeling 2.10) | 1
Ongevoelig gemaakte ontplofbare stoffen (afdeling 2.17) | 1, 2, 3, 4
```

### eu-reach-regulation-1907-2006 p-81bb997819a7f96ab48ebc8f (context by lk-e63a1027-ef58-41d1-b7b3-41c23cd90fd8)

```text
Deze bijlage beschrijft de informatie die aan bod kan komen in een sociaaleconomische analyse (SEA) als bedoeld in artikel 62, lid 5, onder a), die ingediend wordt samen met een aanvraag voor autorisatie of in verband met een voorgestelde beperking als bedoeld in artikel 68, lid 6, onder b).
Het Agentschap stelt richtsnoeren op voor de opstelling van SEA's. SEA's, of bijdragen daartoe, worden ingediend in de overeenkomstig artikel 111 door het Agentschap gespecificeerde indeling.
De mate waarin de SEA ingaat op details en het toepassingsgebied van de SEA, of van de bijdragen daartoe, is een verantwoordelijkheid van de aanvrager voor autorisatie of, in het geval van een voorgestelde beperking, van de belanghebbende partij. In de verstrekte informatie kunnen de sociaaleconomisch gevolgen op elk niveau aan bod komen.
Een SEA kan betrekking hebben op:
—
de gevolgen van het toekennen of het weigeren van een autorisatie voor de aanvragers, of, in het geval van een voorgestelde beperking, voor het bedrijfsleven (bijvoorbeeld fabrikanten en importeurs). De gevolgen voor alle andere actoren in de toeleveringsketen, de downstreamgebruikers en de gelieerde bedrijven, de commerciële gevolgen voor investeringen, onderzoek en ontwikkeling, innovatie, eenmalige en exploitatiekosten (naleving, overgangsregelingen, wijzigingen in bestaande processen, rapportage- en toezichtsystemen, installatie van nieuwe technologie, enz.), rekening houdend met algemene trends op de markt en in de technologie;
—
de gevolgen van het toekennen of het weigeren van een autorisatie, of van een voorgestelde beperking, voor de consument. Voorbeelden zijn: productprijzen, wijzigingen van de samenstelling, kwaliteit of prestaties van een product, productaanbod, keuze voor de consument en gevolgen voor de gezondheid en het milieu, voor zover die voor de consument relevant zijn;
—
de sociale gevolgen van het toekennen of het weigeren van een autorisatie, of van een voorgestelde beperking. Bijvoorbeeld: werkzekerheid en werkgelegenheid;
—
beschikbaarheid, geschiktheid en technische haalbaarheid van alternatieve stoffen en/of technieken, en de economische gevolgen daarvan, informatie over het tempo van en de kans op technologische veranderingen in de betrokken sectoren. Voor een aanvraag voor autorisatie: de sociale en/of economische gevolgen van het gebruik van beschikbare alternatieven;
—
ruimere gevolgen voor de handel, het concurrentievermogen en de economische ontwikkeling (met name voor kleine en middelgrote ondernemingen en voor derde landen) door het toekennen of het weigeren van een autorisatie, of van een voorgestelde beperking. Hierbij kunnen plaatselijke, regionale, nationale of internationale aspecten worden bekeken;
—
voor een voorgestelde beperking, de voorstellen voor andere al dan niet regelgevende maatregelen waarmee het doel van de voorgestelde beperking zou kunnen worden bereikt (rekening houdend met de bestaande wetgeving). Dit houdt een beoordeling in van de doeltreffendheid en van de kosten van alternatieve risicobeheersmaatregelen;
—
voor een voorgestelde beperking of geweigerde autorisatie, de voordelen voor de gezondheid en het milieu en de sociale en economische baten van de voorgestelde beperking. Bijvoorbeeld: gezondheid van de werknemers, milieuprestaties en spreiding van deze voordelen, vanuit bijvoorbeeld geografisch oogpunt of per bevolkingsgroep;
—
in een SEA kunnen ook andere kwesties aan bod komen die aanvragers of belanghebbende partijen relevant vinden.
```

### eu-reach-regulation-1907-2006 p-34dc636b313514263b5e8708 (cited by lk-e63a1027-ef58-41d1-b7b3-41c23cd90fd8)

```text
BIJLAGE XVII
▼M5
BEPERKINGEN OP DE VERVAARDIGING, HET IN DE HANDEL BRENGEN EN HET GEBRUIK VAN BEPAALDE GEVAARLIJKE STOFFEN, MENGSELS EN VOORWERPEN
Voor stoffen die in deze bijlage zijn opgenomen omdat hiervoor beperkingen waren vastgesteld in Richtlijn 76/769/EEG (de vermeldingen 1 tot en met 58) gelden de beperkingen niet voor de opslag, bewaring, behandeling, overbrenging in recipiënten of overbrenging van de ene recipiënt naar de andere van die stoffen met het oog op uitvoer, tenzij de vervaardiging van die stoffen verboden is.
Kolom 1
Benaming van de stof of groep van stoffen of van het mengsel
Kolom 2
Beperkingsvoorwaarden
1. Polychloorterfenylen (pct’s)
Mogen niet in de handel worden gebracht of worden gebruikt:
— als stof,
— in mengsels, met inbegrip van afgewerkte oliën, of in apparaten, in een concentratie van meer dan 50 mg/kg (0,005 gewichtsprocent).
2. Chlooretheen (vinylchloride)
CAS-nr. 75-01-4
EG-nr. 200-831-0
Mag niet worden gebruikt als drijfgas in spuitbussen voor welk gebruik dan ook.
Spuitbussen die de stof als drijfgas bevatten, mogen niet in de handel worden gebracht.
▼M6
►M3
3. Vloeibare stoffen of mengsels ►M3 — ◄ of waarvoor de criteria van een of meer van de volgende gevarenklassen of categorieën van bijlage I bij Verordening (EG) nr. 1272/2008 vervuld zijn:
```

### eu-reach-regulation-1907-2006 p-ccac7937966882ee11c6cfd9 (context by lk-e63a1027-ef58-41d1-b7b3-41c23cd90fd8)

```text
a) de gevarenklassen 2.1 tot en met 2.4, 2.6 en 2.7, 2.8 typen A en B, 2.9, 2.10, 2.12, 2.13 categorieën 1 en 2, 2.14 categorieën 1 en 2, en 2.15 typen A tot en met F;
b) de gevarenklassen 3.1 tot en met 3.6, 3.7 schadelijke effecten op de seksuele functie en de vruchtbaarheid of de ontwikkeling, 3.8 andere effecten dan een narcotische werking, 3.9 en 3.10;
c) gevarenklasse 4.1;
d) gevarenklasse 5.1. ◄
1. Mogen niet worden gebruikt:
— in siervoorwerpen bestemd om licht- of kleureffecten te verkrijgen door verschillende fasen, bijvoorbeeld in sfeerlampen en asbakken,
— in scherts- en fopartikelen,
— in spelen voor een of meer personen of in alle voorwerpen die bestemd zijn om als zodanig te worden gebruikt, zelfs als deze fungeren als siervoorwerp.
2. Voorwerpen die niet met punt 1 in overeenstemming zijn, mogen niet in de handel worden gebracht. ►M61
3. Mogen niet in de handel worden gebracht als zij een kleurstof bevatten, tenzij dat om fiscale redenen vereist is, of een geurstof of beide, en als zij:
— als brandstof kunnen worden gebruikt in decoratieve olielampen die bestemd zijn voor het grote publiek, en
— gevaarlijk zijn bij inademing en met H304 worden gekenmerkt.
◄
4. Decoratieve olielampen die voor het grote publiek bestemd zijn mogen slechts in de handel worden gebracht indien zij voldoen aan de door het Europees Comité voor Normalisatie (CEN) vastgestelde Europese norm inzake decoratieve olielampen (EN 14059). ►M61
5. Onverminderd de toepassing van andere bepalingen van de Unie inzake de indeling, etikettering en verpakking van stoffen en mengsels moeten de leveranciers ervoor zorgen dat de producten, voordat zij in de handel worden gebracht, aan de volgende voorschriften voldoen:
a) lampoliën die met H304 worden gekenmerkt en voor het grote publiek bestemd zijn, moeten zichtbaar, leesbaar en onuitwisbaar de volgende vermeldingen dragen: “Lampen die met deze vloeistof gevuld zijn buiten het bereik van kinderen houden”; en, uiterlijk op 1 december 2010, “Een klein slokje lampolie — of nog maar zuigen aan de pit van lampen — kan levensbedreigende longschade tot gevolg hebben”;
b) aanmaakvloeistoffen voor barbecues die met H304 worden gekenmerkt en voor het grote publiek bestemd zijn, moeten uiterlijk op 1 december 2010 leesbaar en onuitwisbaar de volgende vermelding dragen: “Een klein slokje aanmaakvloeistof kan levensbedreigende longschade tot gevolg hebben”;
c) lampoliën en aanmaakvloeistoffen voor barbecues die met H304 worden gekenmerkt en voor het grote publiek bestemd zijn, worden uiterlijk op 1 december 2010 verpakt in zwarte ondoorzichtige recipiënten van maximaal 1 liter. ◄ ►M61 ◄ ►M61 ◄
▼M5
4. Tris(2,3-dibroompropyl)fosfaat
```

### eu-reach-regulation-1907-2006 p-65f2623ec3dc20d2a28e8910 (context by lk-e63a1027-ef58-41d1-b7b3-41c23cd90fd8)

```text
Artikel 66
Downstreamgebruikers
1.
Downstreamgebruikers die een stof overeenkomstig artikel 56, lid 2, gebruiken, stellen het Agentschap daarvan binnen drie maanden na de eerste levering van de stof op de hoogte.
2.
Het Agentschap stelt een register op van de downstreamgebruikers die overeenkomstig lid 1 een mededeling hebben gedaan en houdt dit bij. Het Agentschap verleent de bevoegde instanties van de lidstaten toegang tot dit register.
TITEL VIII
BEPERKINGEN OP DE VERVAARDIGING, HET IN DE HANDEL BRENGEN EN HET GEBRUIK VAN BEPAALDE GEVAARLIJKE STOFFEN EN ►M3 MENGSELS ◄
HOOFDSTUK 1
Algemene aspecten
```

### eu-reach-regulation-1907-2006 p-4b433aad6f1dd344db8bc976 (cited by lk-e63a1027-ef58-41d1-b7b3-41c23cd90fd8)

```text
Artikel 67
Algemene bepalingen
1.
Een stof als zodanig of in een ►M3 mengsel ◄ of voorwerp waarvoor in bijlage XVII een beperking is opgenomen, mag niet worden vervaardigd, in de handel worden gebracht of worden gebruikt tenzij aan de voorwaarden van die beperking wordt voldaan. Dit geldt niet voor de vervaardiging, het in de handel brengen en het gebruik van een stof bij wetenschappelijk onderzoek en wetenschappelijke ontwikkeling. In bijlage XVII wordt bepaald wanneer de beperking niet van toepassing is op onderzoek en ontwikkeling gericht op producten en procedés en wordt de vrijgestelde maximumhoeveelheid gespecificeerd.
2.
Lid 1 is niet van toepassing op het gebruik van stoffen in cosmetische producten, als gedefinieerd in Richtlijn 76/768/EEG, wat betreft beperkingen die betrekking hebben op de risico's voor de gezondheid van de mens binnen het toepassingsgebied van die richtlijn.
3.
Tot 1 juni 2013 kan een lidstaat bestaande en strengere met bijlage XVII verband houdende beperkingen van de vervaardiging, het in de handel brengen en het gebruik van een stof handhaven, mits van die beperkingen kennis is gegeven overeenkomstig het Verdrag. De Commissie stelt een overzicht van deze beperkingen op publiceert dit uiterlijk op 1 juni 2009.
HOOFDSTUK 2
Procedure voor beperkingen
```

### eu-reach-regulation-1907-2006 p-c36173b0c84fdfb4754a2c3a (context by lk-e63a1027-ef58-41d1-b7b3-41c23cd90fd8)

```text
Artikel 68
Invoering van nieuwe beperkingen en wijziging van bestaande beperkingen
1.
Wanneer aan de vervaardiging, het gebruik of het in de handel brengen van stoffen een onaanvaardbaar risico voor de gezondheid van de mens of voor het milieu is verbonden dat een aanpak op Gemeenschapsniveau vereist, wordt bijlage XVII volgens de in artikel 133, lid 4, bedoelde procedure zodanig gewijzigd dat aan de vervaardiging, het gebruik of het in de handel brengen van de stoffen, als zodanig of in ►M3 mengsels ◄ of voorwerpen, nieuwe beperkingen worden gesteld of bestaande beperkingen van die bijlage worden gewijzigd volgens de procedure van de artikelen 69 tot en met 73. Voor een dergelijk besluit wordt rekening gehouden met het sociaaleconomische effect van de beperking, met inbegrip van de beschikbaarheid van alternatieven.
De eerste alinea is niet van toepassing op het gebruik van een stof als locatiegebonden geïsoleerd tussenproduct.
▼M3
2.
Voor een stof als zodanig, in een mengsel of in een voorwerp, die aan de criteria voor indeling in de gevarenklassen kankerverwekkendheid, mutageniteit in geslachtscellen of giftig voor de voortplanting, categorie 1A of 1B, voldoet en die door consumenten zou kunnen worden gebruikt, en waarvoor de Commissie beperkingen op het gebruik door consumenten voorstelt, wordt bijlage XVII volgens de in artikel 133, lid 4, bedoelde procedure gewijzigd. De artikelen 69 tot en met 73 zijn niet van toepassing.
▼C1
```

