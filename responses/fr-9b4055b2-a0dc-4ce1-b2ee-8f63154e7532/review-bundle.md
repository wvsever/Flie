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
  "seconds": 8.5,
  "detail": "run by the remote factory executor at 067f3f23d36323452820746a1f7c5063b7d03034"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 3.5,
  "detail": "run by the remote factory executor at 067f3f23d36323452820746a1f7c5063b7d03034"
 }
]
```

## lk-46c1ed85-1f24-4d86-bc77-8a3956b40002

- inputSha256: `8a7738c1831d30f2d7ba9c939635b4235cc05658046193846f2f7a6c3340b34e`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-fa4165b2efbf98f938330f16 (context), eu-regulation-2017-1151/p-a9efea54666956fb8c6b9209 (cited), eu-regulation-2017-1151/p-1f59aca1c21bd0362cb4be44 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-46c1ed85-1f24-4d86-bc77-8a3956b40002","kind":"obligation","title":"Replacement pollution-control device marking","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-a9efea54666956fb8c6b9209","quote":"Elke vervangingsvoorziening voor verontreinigingsbeheersing is duidelijk en onuitwisbaar voorzien van de naam of het handelsmerk van de fabrikant en gaat vergezeld van de volgende informatie:"}],"actor":{"text":"Replacement pollution-control device manufacturer","evidenceIds":["e1"]},"action":{"text":"Mark each replacement device clearly and indelibly with the manufacturer name or trademark and accompany it with the specified information.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidation of 13 August 2026. Technical approval, test and certificate provisions, not direct routine construction fleet-operator obligations. Verify authentic current law, applicability, referenced standards and transitional provisions.","Unreviewed research; no effective period established. Empty claim arrays are not proof of no conditions or exceptions."]}
```

## lk-46c1ed85-1f24-4d86-bc77-8a3956b40003

- inputSha256: `bd2cca2b7aa9a6aaea864f0090ba1b5ab53465a4f00d35942b6e78e32ea7816d`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-b0b211edf11ac3b553b17b7f (context), eu-regulation-2017-1151/p-12c1295802d9e16563f55d60 (cited), eu-regulation-2017-1151/p-fa4165b2efbf98f938330f16 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-46c1ed85-1f24-4d86-bc77-8a3956b40003","kind":"obligation","title":"Replacement pollution-control device approval mark","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-12c1295802d9e16563f55d60","quote":"Op elke vervangingsvoorziening voor verontreinigingsbeheersing die conform is met het type dat krachtens deze verordening als technische eenheid is goedgekeurd, wordt een EG-typegoedkeuringsmerk aangebracht."}],"actor":{"text":"Manufacturer of approved replacement pollution-control devices","evidenceIds":["e1"]},"action":{"text":"Apply an EC type-approval mark on each replacement pollution-control device conforming to a type approved as a technical unit under this regulation.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidation of 13 August 2026. Technical approval, test and certificate provisions, not direct routine construction fleet-operator obligations. Verify authentic current law, applicability, referenced standards and transitional provisions.","Unreviewed research; no effective period established. Empty claim arrays are not proof of no conditions or exceptions."]}
```

## lk-46c1ed85-1f24-4d86-bc77-8a3956b40005

- inputSha256: `18b2ea4e5e98d96a2a3aa4062af1229c7de0773eaea1bf94c6136ea8f898942e`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-12c1295802d9e16563f55d60 (context), eu-regulation-2017-1151/p-fa4165b2efbf98f938330f16 (cited), eu-regulation-2017-1151/p-a9efea54666956fb8c6b9209 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-46c1ed85-1f24-4d86-bc77-8a3956b40005","kind":"reference","title":"Replacement device test cycle alignment","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-fa4165b2efbf98f938330f16","quote":"De verwijzing naar de „testcyclus” in punt 5 van VN/ECE-Reglement nr. 103 moet worden gelezen als dezelfde test van type 1/type I en dezelfde testcyclus van type 1/type I als voor de oorspronkelijke typegoedkeuring van het voertuig."}],"actor":{"text":"Replacement pollution-control device test operator","evidenceIds":["e1"]},"action":{"text":"Interpret the UN/ECE Regulation 103 point 5 test-cycle reference as the same type 1/type I test and cycle used for the vehicle's original type approval.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidation of 13 August 2026. Technical approval, test and certificate provisions, not direct routine construction fleet-operator obligations. Verify authentic current law, applicability, referenced standards and transitional provisions.","Unreviewed research; no effective period established. Empty claim arrays are not proof of no conditions or exceptions."]}
```

## lk-51a3a63c-fd07-47e3-a86b-5fa0056b8342

- inputSha256: `e6c3475b8f3b16b87ef09fd0a35a3ef5cb0edd2b815db08bb8741abf9e7703d2`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-1ecacf187ba40b36a813c298 (context), eu-regulation-2017-1151/p-b0dfb30d597ed2def3fa9fbf (cited), eu-regulation-2017-1151/p-1cad9706eec7812a3f26a89c (context), eu-regulation-2017-1151/p-72b5efb23301471bd532f176 (context), eu-regulation-2017-1151/p-eeee30275c66b2ac3ba922a6 (cited), eu-regulation-2017-1151/p-72789ebf7f6d6b6af46eb522 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-51a3a63c-fd07-47e3-a86b-5fa0056b8342","kind":"obligation","title":"Regulation 2017/1151 Annex I: test report identification of tested option","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-b0dfb30d597ed2def3fa9fbf","quote":"Indien er meerdere opties (verwijzingen) zijn, moet in het testrapport de geteste optie worden beschreven."},{"id":"e2","sourceId":"eu-regulation-2017-1151","passageId":"p-eeee30275c66b2ac3ba922a6","quote":"Indien er meerdere opties (verwijzingen) zijn, moet in het testrapport de geteste optie worden beschreven."},{"id":"e3","sourceId":"eu-regulation-2017-1151","passageId":"p-eeee30275c66b2ac3ba922a6","quote":"Indien er niet meerdere opties zijn, is een verwijzing naar het inlichtingenformulier in het begin van het testrapport voldoende."}],"actor":{"text":"Technical service preparing the applicable type-approval test report.","evidenceIds":["e1"]},"action":{"text":"Describe the tested option when multiple options exist.","evidenceIds":["e1","e2"]},"exceptions":[{"text":"If there are no multiple options, a reference to the information document at the start of the report suffices.","evidenceIds":["e3"]}],"limitations":["Annex I test-report template general remarks, including ATCT report. Not an ordinary fleet service record obligation.","Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."]}
```

## lk-51a3a63c-fd07-47e3-a86b-5fa0056b8343

- inputSha256: `12846551bdc5028d676f7f3e3a4f938bd0a4954d1932c8638deb8fbf67d6d0db`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-cf423d76f2131efb04ad4cc3 (context), eu-regulation-2017-1151/p-3d51f593dd1b5a4102b9b4db (cited), eu-regulation-2017-1151/p-f944e0ea37a41004c05b92f0 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-51a3a63c-fd07-47e3-a86b-5fa0056b8343","kind":"obligation","title":"Regulation 2017/1151 Annex I: OVC-HEV discharge cycle emissions reporting","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-3d51f593dd1b5a4102b9b4db","quote":"Grenswaarden voor verontreinigende emissies moeten worden nageleefd en het volgende punt moet worden herhaald voor elke gereden testcyclus."}],"actor":{"text":"Actor conducting and documenting the applicable OVC-HEV type 1 charge-depleting test.","evidenceIds":["e1"]},"action":{"text":"Comply with pollutant emission limits and repeat the indicated report section for every driven test cycle.","evidenceIds":["e1"]},"limitations":["Annex I test-report template point 2.1.1.1.2. Consult the operative limits and test protocol; not a new emissions testing duty for an ordinary fleet operator.","Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."]}
```

## lk-51a3a63c-fd07-47e3-a86b-5fa0056b8345

- inputSha256: `0bf01a86eb58823c4ef5f6b22da138a6f239794810b02f46e334ddce2fe9eca9`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-20915e3f58815d8f3a3a59ff (context), eu-regulation-2017-1151/p-5d84b14018726974727056ea (cited), eu-regulation-2017-1151/p-d33a2d1577ab57a502b27b7d (context)

```json
{"schemaVersion":"1.1.0","id":"lk-51a3a63c-fd07-47e3-a86b-5fa0056b8345","kind":"reference","title":"Regulation 2017/1151 Annex I: driving trace index calculation reference","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-5d84b14018726974727056ea","quote":"de volgende indices moeten worden berekend overeenkomstig SAE J2951 (herziening Jan-2014):"}],"actor":{"text":"Actor calculating the specified driving trace indices for the applicable report.","evidenceIds":["e1"]},"action":{"text":"Use the cited SAE J2951 January 2014 revision for the indicated indices.","evidenceIds":["e1"]},"limitations":["Annex I technical reporting template. Retrieve the full referenced procedure and index list before implementation; this is not a fleet-driving requirement.","Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."]}
```

## lk-6e9a43c2-67f1-46f2-a4d8-918f65ad000d

- inputSha256: `e7680cf5cdcfab6fa323096b1830adf8db839dbd1cff7c3c2e0fa65890d6039b`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-721c61f10f04061532be309f (context), eu-regulation-2017-1151/p-7a41e03bff20a09e3858bce4 (cited), eu-regulation-2017-1151/p-d67ce2801de01785698e3176 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-6e9a43c2-67f1-46f2-a4d8-918f65ad000d","kind":"obligation","title":"Type 6 test fuel sulfur reporting","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-7a41e03bff20a09e3858bce4","quote":"Het eigenlijke zwavelgehalte van de voor de test van type 6 gebruikte brandstof rapporteren."}],"actor":{"text":"Type 6 emission test operator","evidenceIds":["e1"]},"action":{"text":"Report the actual sulfur content of the fuel used in the Type 6 test.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidation of 13 August 2026. Technical approval, test, calibration or certificate provisions, not a direct routine duty for construction-company fleet operators. Verify authentic current law, applicable vehicle categories, precise annex, referenced standards and transitional provisions.","Unreviewed research; no effective period established. Empty claim arrays are not proof of no conditions or exceptions."]}
```

## lk-8b5a471d-6cf2-4e09-a2db-714e9fc3000b

- inputSha256: `c74ad5ab6c02af0484a6fa6b9ff0e5b08342f36f81076d93890fa60bac88a092`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-b5cc34b9e3b711f22560ab59 (context), eu-regulation-2017-1151/p-cdc7147672ded02131be51bd (cited), eu-regulation-2017-1151/p-20eca37a657d694a0a3b8983 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-8b5a471d-6cf2-4e09-a2db-714e9fc3000b","kind":"obligation","title":"Use negative instantaneous gaseous emissions when applicable","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-cdc7147672ded02131be51bd","quote":"Indien van toepassing moeten in alle verdere gegevensevaluaties negatieve momentane emissiewaarden worden gebruikt."}],"actor":{"text":"RDE data evaluation operator","evidenceIds":["e1"]},"action":{"text":"Use negative instantaneous emissions values in all subsequent data evaluations where applicable.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidation of 13 August 2026. Technical RDE measurement and data-evaluation requirements, not routine construction-company fleet operator obligations. Verify authentic current law, applicable equipment and test scope, referenced standards and transitional provisions.","Unreviewed research; no effective period established. Empty claim arrays are not proof of no conditions or exceptions."]}
```

## lk-b19c3a84-527e-4e31-bf65-1408eac20006

- inputSha256: `fa37385d289279f14653098b7d98f41fb58e2ef53e5e052e44a9bb054832fbd8`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-d77c078929f11a0a086645a5 (context), eu-regulation-2017-1151/p-6f739fd99cb977094a291c37 (cited), eu-regulation-2017-1151/p-0f13dbcb148a3ed0cd7b802f (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b19c3a84-527e-4e31-bf65-1408eac20006","kind":"obligation","title":"Two-step calculation of cumulative positive elevation gain","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-6f739fd99cb977094a291c37","quote":"Het aantal tijdens een RDE-rit overwonnen positieve hoogtemeters wordt berekend in een procedure met twee stappen, bestaande in i) de correctie van de gegevens over de momentane hoogtepositie van het voertuig en ii) de berekening van de overwonnen hoogtemeters."}],"actor":{"text":"RDE elevation data evaluator","evidenceIds":["e1"]},"action":{"text":"Determine cumulative positive elevation gain by correcting instantaneous altitude data and then calculating elevation gain.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidation of 13 August 2026. Technical RDE testing, data evaluation or type approval requirements, not routine construction-company fleet operator obligations. Verify authentic current law, applicability, referenced standards and transitional provisions.","Unreviewed research; no effective period established. Empty claim arrays are not proof of no conditions or exceptions."]}
```

## lk-c3a9c1b2-6d3e-4a81-91bb-6029c3cfba01

- inputSha256: `b2b471b637676b9f3f029564d11639cec44d3a18df7db2174010531372b49537`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-72f7d3a37f53e90162d34a75 (context), eu-regulation-2017-1151/p-277c3a2a972ad1e8480da581 (cited), eu-regulation-2017-1151/p-9f970190d49df625b4eed39b (context)

```json
{"schemaVersion":"1.1.0","id":"lk-c3a9c1b2-6d3e-4a81-91bb-6029c3cfba01","kind":"definition","title":"Warm-start PEMS trip","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-277c3a2a972ad1e8480da581","quote":"„PEMS-rit met warme start”: een rit waarbij het voertuig vóór de test niet wordt geconditioneerd zoals beschreven in punt 5.3.2., maar met een warme motor met een koelmiddeltemperatuur van meer dan 70 °C. Als de koelmiddeltemperatuur niet kan worden gemeten, mag op verzoek van de fabrikant en met goedkeuring van de goedkeuringsinstantie de motorolietemperatuur worden gebruikt in plaats van de koelmiddeltemperatuur;"}],"actor":{"text":"PEMS warm-start test procedure","evidenceIds":["e1"]},"action":{"text":"Conduct without point 5.3.2 preconditioning and with a warm engine, coolant above 70°C; approved oil temperature substitution if coolant temperature cannot be measured.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidation of 13 August 2026. Technical approval or laboratory procedure, not a routine construction fleet obligation. Verify precise annex, tables, vehicle category, cited instruments, exceptions, transitional measures and authentic publications before applying.","No final applicability or effective period established; not executable. Empty claim arrays are not proof that no conditions or exceptions exist."]}
```

## lk-c3a9c1b2-6d3e-4a81-91bb-6029c3cfba07

- inputSha256: `57f563f490f5d37cb1baabe9023ec0ba53a0867a364fd12e247abd7888e1fe9d`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-5d1ab803b3499661b95c90ec (context), eu-regulation-2017-1151/p-9881aa60b01e719ecb956658 (cited), eu-regulation-2017-1151/p-c8620a82e44c59377bcf7792 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-c3a9c1b2-6d3e-4a81-91bb-6029c3cfba07","kind":"reference","title":"Type 1 vehicle test general requirements","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-9881aa60b01e719ecb956658","quote":"2.1. De algemene voorschriften voor de uitvoering van de test van type 1 zijn die van VN-Reglement nr. 154."},{"id":"e2","sourceId":"eu-regulation-2017-1151","passageId":"p-9881aa60b01e719ecb956658","quote":"De technische voorschriften voor het uitvoeren van de test van type 1 zijn die van punt 6.3 en de bijlagen, deel B, van VN-Reglement nr. 154, met de in onderstaande punten beschreven uitzonderingen."}],"actor":{"text":"Type 1 testing procedure","evidenceIds":["e1","e2"]},"action":{"text":"Apply UN Regulation No 154 general test requirements, subject to the modifications in the EU annex.","evidenceIds":["e1","e2"]},"limitations":["Archived Dutch consolidation of 13 August 2026. Technical approval or laboratory procedure, not a routine construction fleet obligation. Verify precise annex, tables, vehicle category, cited instruments, exceptions, transitional measures and authentic publications before applying.","No final applicability or effective period established; not executable. Empty claim arrays are not proof that no conditions or exceptions exist."]}
```

## lk-f7e41d42-2891-4f4e-9fd0-392c25a6d945

- inputSha256: `d6ef0e3f19b3f949d02594049e3a8c4566393914d1bfbeeaba400c4413d79ebb`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-3f69d238df85eeb07a2f6540 (context), eu-regulation-2017-1151/p-6b0efce2b2228232c68d7320 (cited), eu-regulation-2017-1151/p-248da7b94271d7f4355d0590 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-f7e41d42-2891-4f4e-9fd0-392c25a6d945","kind":"obligation","title":"Regulation 2017/1151 article 11: samples for replacement pollution-control device approval","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-6b0efce2b2228232c68d7320","quote":"één monster van het type vervangingsvoorziening voor verontreinigingsbeheersing;"},{"id":"e2","sourceId":"eu-regulation-2017-1151","passageId":"p-6b0efce2b2228232c68d7320","quote":"in het geval van een vervangingsvoorziening voor verontreinigingsbeheersing die bestemd is voor montage op een voertuig met een OBD-systeem, een extra monster van dat type vervangingsvoorziening voor verontreinigingsbeheersing."}],"actor":{"text":"Manufacturer applying for approval of a replacement pollution-control device as a separate technical unit.","evidenceIds":["e1"]},"action":{"text":"Provide the technical service with one sample and an additional sample for a device intended for installation on an OBD-equipped vehicle.","evidenceIds":["e1","e2"]},"quantities":[{"text":"One sample generally.","evidenceIds":["e1"]},{"text":"One additional sample in the specified OBD case.","evidenceIds":["e2"]}],"limitations":["Article 11(2)(b)–(c). Test-vehicle evidence is separately required under point (a). Not a requirement for a workshop simply fitting an already-approved part.","Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### eu-regulation-2017-1151 p-fa4165b2efbf98f938330f16 (cited by lk-46c1ed85-1f24-4d86-bc77-8a3956b40002, lk-46c1ed85-1f24-4d86-bc77-8a3956b40003, lk-46c1ed85-1f24-4d86-bc77-8a3956b40005)

```text
4.1. De voorschriften voor de typegoedkeuring van vervangingsvoorzieningen voor verontreinigingsbeheersing zijn die van punt 5 van VN/ECE-Reglement nr. 1031, met de in de punten 4.1.1 tot en met 4.1.5 beschreven uitzonderingen.
4.1.1. De verwijzing naar de „testcyclus” in punt 5 van VN/ECE-Reglement nr. 103 moet worden gelezen als dezelfde test van type 1/type I en dezelfde testcyclus van type 1/type I als voor de oorspronkelijke typegoedkeuring van het voertuig.
4.1.2. De term „katalysator” in punt 5 van VN/ECE-Reglement nr. 103 wordt gelezen als „voorziening voor verontreinigingsbeheersing”.
4.1.3. De gereglementeerde verontreinigende stoffen waarnaar in heel punt 5.2.3 van VN/ECE-Reglement nr. 103 wordt verwezen, worden vervangen door alle in tabel 2 van bijlage I bij Verordening (EG) nr. 715/2007 gespecificeerde verontreinigende stoffen voor vervangingsvoorzieningen voor verontreinigingsbeheersing die bestemd zijn om te worden gemonteerd op voertuigen waarvoor typegoedkeuring is verleend krachtens Verordening (EG) nr. 715/2007.
4.1.4. Voor vervangingsvoorzieningen voor verontreinigingsbeheersing die bestemd zijn om te worden gemonteerd op voertuigen waarvoor typegoedkeuring is verleend krachtens Verordening (EG) nr. 715/2007, verwijzen de duurzaamheidsvoorschriften en de bijbehorende verslechteringsfactoren die in punt 5 van VN/ECE-Reglement nr. 103 worden gespecificeerd, naar die in bijlage VII bij deze verordening.
4.2. Voor voertuigen met elektrische-ontstekingsmotor geldt dat, als de NMHC-emissies die tijdens de demonstratietest van een nieuwe originele katalysator overeenkomstig punt 5.2.1 van VN/ECE-Reglement nr. 103 worden gemeten, hoger zijn dan de bij de typegoedkeuring van het voertuig gemeten waarden, het verschil wordt opgeteld bij de OBD-drempelwaarden. De OBD-drempelwaarden zijn gespecificeerd in tabel 4A van VN-Reglement nr. 154.
4.3. De herziene OBD-drempelwaarden zijn van toepassing bij de tests van de compatibiliteit van het OBD-systeem die zijn beschreven in de punten 5.5 tot en met 5.5.5 van VN/ECE-Reglement nr. 103. Dat geldt met name wanneer de in bijlage C5, aanhangsel 1, punt 1, bij VN-Reglement nr. 154 toegestane overschrijding wordt toegepast.
4.4. Voorschriften voor vervangende periodiek regenererende systemen
4.4.1. Voorschriften betreffende emissies
4.4.1.1 Het in artikel 11, lid 3, bedoelde voertuig, voorzien van een vervangend periodiek regenererend systeem van het type waarvoor goedkeuring wordt aangevraagd, wordt aan de in aanhangsel 1 van bijlage B6 bij VN-Reglement nr. 154 beschreven tests onderworpen om zijn prestaties te vergelijken met die van hetzelfde voertuig met een origineel periodiek regenererend systeem.
4.4.1.2 De verwijzing naar de „test van type I” en „testcyclus van type I” in aanhangsel 1 van bijlage B6 bij VN-Reglement nr. 154 en naar de „testcyclus” in punt 5 van VN/ECE-Reglement nr. 103 moet worden gelezen als dezelfde test van type 1/type I en dezelfde testcyclus van type 1/type I als voor de oorspronkelijke typegoedkeuring van het voertuig.
4.4.2. Bepaling van de vergelijkingsbasis
4.4.2.1 Het voertuig wordt uitgerust met een nieuw origineel periodiek regenererend systeem. De emissieprestaties van dit systeem worden bepaald volgens de in aanhangsel 1 van bijlage B6 bij VN-Reglement nr. 154 beschreven testprocedure.
4.4.2.1.1. De verwijzing naar de „test van type I” en „testcyclus van type I” in aanhangsel 1 van bijlage B6 bij VN-Reglement nr. 154 en naar de „testcyclus” in punt 5 van VN/ECE-Reglement nr. 103 moet worden gelezen als dezelfde test van type 1/type I en dezelfde testcyclus van type 1/type I als voor de oorspronkelijke typegoedkeuring van het voertuig.
4.4.2.2 Op verzoek van de aanvrager van de goedkeuring voor het vervangingsonderdeel stelt de goedkeuringsinstantie op niet-discriminerende wijze voor elk getest voertuig de informatie ter beschikking waarnaar wordt verwezen in punt 3.2.12.2.10.2. van het inlichtingenformulier in aanhangsel 3 van bijlage I bij deze verordening.
4.4.3. Uitlaatgastest met vervangend periodiek regenererend systeem
4.4.3.1 Het originele periodiek regenererende systeem van het testvoertuig (de testvoertuigen) wordt vervangen door het vervangende periodiek regenererende systeem. De emissieprestaties van dit systeem worden bepaald volgens de in aanhangsel 1 van bijlage B6 bij VN-Reglement nr. 154 beschreven testprocedure.
4.4.3.1.1. De verwijzing naar de „test van type I” en „testcyclus van type I” in aanhangsel 1 van bijlage B6 bij VN-Reglement nr. 154 en naar de „testcyclus” in punt 5 van VN/ECE-Reglement nr. 103 moet worden gelezen als dezelfde test van type 1/type I en dezelfde testcyclus van type 1/type I als voor de oorspronkelijke typegoedkeuring van het voertuig.
4.4.3.2 Om de D-factor van het vervangende periodiek regenererende systeem te bepalen, mag om het even welke van de in aanhangsel 1 van bijlage B6 bij VN-Reglement nr. 154 bedoelde methoden op een motortestbank worden gebruikt.
4.4.4. Andere voorschriften
```

### eu-regulation-2017-1151 p-a9efea54666956fb8c6b9209 (cited by lk-46c1ed85-1f24-4d86-bc77-8a3956b40002, lk-46c1ed85-1f24-4d86-bc77-8a3956b40005)

```text
De voorschriften van de punten 5.2.3, 5.3, 5.4 en 5.5 van VN/ECE-Reglement nr. 103 zijn van toepassing op vervangende periodiek regenererende systemen. De term „katalysator” wordt in deze punten gelezen als „periodiek regenererend systeem”. De in punt 4.1 van deze bijlage bedoelde uitzonderingen op deze punten zijn ook van toepassing op periodiek regenererende systemen.
▼B
5. DOCUMENTATIE
5.1. Elke vervangingsvoorziening voor verontreinigingsbeheersing is duidelijk en onuitwisbaar voorzien van de naam of het handelsmerk van de fabrikant en gaat vergezeld van de volgende informatie:
a)
de voertuigen (met vermelding van het bouwjaar) waarvoor de vervangingsvoorziening voor verontreinigingsbeheersing is goedgekeurd, eventueel met inbegrip van een merkteken dat aangeeft of de vervangingsvoorziening voor verontreinigingsbeheersing geschikt is voor montage op een voertuig dat met een OBD-systeem is uitgerust;
b)
installatievoorschriften, indien nodig.
Deze informatie is opgenomen in de productcatalogus die door de fabrikant van vervangingsvoorzieningen voor verontreinigingsbeheersing aan de verkooppunten wordt verstrekt.
6. CONFORMITEIT VAN DE PRODUCTIE
6.1.
De maatregelen die worden genomen om de conformiteit van de productie te garanderen, moeten voldoen aan het bepaalde in artikel 12 van Richtlijn 2007/46/EG.
6.2.
Bijzondere bepalingen
6.2.1. De controles zoals bedoeld in punt 2.2 van bijlage X bij Richtlijn 2007/46/EG omvatten de controle van de conformiteit met de in punt 8 van artikel 2 van deze verordening omschreven kenmerken.
6.2.2. Voor de toepassing van artikel 12, lid 2, van Richtlijn 2007/46/EG mogen de in punt 4.4.1 van deze bijlage en in punt 5.2 van VN/ECE-Reglement nr. 103 beschreven tests (voorschriften betreffende emissies) worden uitgevoerd. In dat geval mag de houder van de goedkeuring ook vragen niet de originele voorziening voor verontreinigingsbeheersing als vergelijkingsbasis te gebruiken, maar de vervangingsvoorziening voor verontreinigingsbeheersing die bij de typegoedkeuringstests is gebruikt (of een ander exemplaar waarvan is aangetoond dat het conform is met het goedgekeurde type). Emissiewaarden die met het aan verificatie onderworpen exemplaar zijn gemeten, mogen dan gemiddeld met niet meer dan 15 % de gemiddelde waarden overschrijden die met het als referentie gebruikte exemplaar zijn gemeten.
Aanhangsel 1
MODEL
Inlichtingenformulier nr. …
betreffende de EG-typegoedkeuring van vervangingsvoorzieningen voor verontreinigingsbeheersing
```

### eu-regulation-2017-1151 p-1f59aca1c21bd0362cb4be44 (context by lk-46c1ed85-1f24-4d86-bc77-8a3956b40002)

```text
De onderstaande gegevens moeten, in voorkomend geval, in drievoud worden verstrekt en vergezeld gaan van een inhoudsopgave. Eventuele tekeningen worden op een passende schaal met voldoende details in A4-formaat of tot dat formaat gevouwen ingediend. Eventuele foto's moeten voldoende gedetailleerd zijn.
Indien de systemen, onderdelen of technische eenheden elektronisch gestuurde functies hebben, moeten gegevens over de prestaties worden verstrekt.
0. ALGEMEEN
0.1. Merk (handelsnaam van de fabrikant): …
0.2. Type: …
0.2.1. Handelsbenaming(en) (indien beschikbaar): …
0.5. Naam en adres van de fabrikant: …
Eventueel naam en adres van de gemachtigde vertegenwoordiger: …
0.7. In het geval van onderdelen en technische eenheden, plaats en wijze van aanbrenging van het EG-goedkeuringsmerk: …
0.8. Adres van de assemblagefabriek(en): …
1. BESCHRIJVING VAN DE VOORZIENING
1.1. Merk en type van de vervangingsvoorziening voor verontreinigingsbeheersing: …
1.2. Tekeningen van de vervangingsvoorziening voor verontreinigingsbeheersing, waarop met name alle in punt 8 van artikel 2 van deze verordening bedoelde kenmerken zijn aangegeven: …
1.3. Beschrijving van het voertuigtype of de voertuigtypen waarvoor de vervangingsvoorziening voor verontreinigingsbeheersing bestemd is: …
1.3.1. Nummer(s) en/of symbo(o)l(en) van het motor- en voertuigtype (de motor- en voertuigtypen): …
1.3.2. Wordt de vervangingsvoorziening voor verontreinigingsbeheersing geacht compatibel te zijn met de OBD-voorschriften? Ja/Nee ( 31 )
1.4. Een beschrijving en tekeningen waarop de plaats van de vervangingsvoorziening voor verontreinigingsbeheersing ten opzichte van het uitlaatspruitstuk (de uitlaatspruitstukken) van de motor is aangegeven: …
Aanhangsel 2
MODEL VAN HET EG-TYPEGOEDKEURINGSCERTIFICAAT
(maximumformaat: A4 (210 × 297 mm))
```

### eu-regulation-2017-1151 p-b0b211edf11ac3b553b17b7f (context by lk-46c1ed85-1f24-4d86-bc77-8a3956b40003)

```text
1.1. Deze bijlage bevat extra voorschriften voor de typegoedkeuring van voorzieningen voor verontreinigingsbeheersing als technische eenheid.
2. ALGEMENE VOORSCHRIFTEN
2.1. Markering
Originele vervangingsvoorzieningen voor verontreinigingsbeheersing zijn ten minste voorzien van de volgende identificatiemiddelen:
a)
naam of handelsmerk van de fabrikant van het voertuig;
b)
merk en identificatienummer van het originele vervangingssysteem voor verontreinigingsbeheersing, zoals aangegeven in de in punt 2.3 bedoelde informatie.
2.2. Documentatie
Originele vervangingsvoorzieningen voor verontreinigingsbeheersing gaan vergezeld van de volgende informatie:
a)
naam of handelsmerk van de fabrikant van het voertuig;
b)
merk en identificatienummer van het originele vervangingssysteem voor verontreinigingsbeheersing, zoals aangegeven in de in punt 2.3 bedoelde informatie;
c)
de voertuigen waarvoor het originele vervangingssysteem voor verontreinigingsbeheersing van een type is dat onder punt 2.3 van het addendum bij aanhangsel 4 van bijlage I valt, eventueel met inbegrip van een merkteken dat aangeeft of het originele vervangingssysteem voor verontreinigingsbeheersing geschikt is voor montage op een voertuig dat met een OBD-systeem is uitgerust;
d)
installatievoorschriften, indien nodig.
Deze informatie is opgenomen in de productcatalogus die door de voertuigfabrikant aan de verkooppunten wordt verstrekt.
2.3.
```

### eu-regulation-2017-1151 p-12c1295802d9e16563f55d60 (cited by lk-46c1ed85-1f24-4d86-bc77-8a3956b40003, lk-46c1ed85-1f24-4d86-bc77-8a3956b40005)

```text
De voertuigfabrikant verstrekt de technische dienst en/of de goedkeuringsinstantie de nodige informatie in elektronisch formaat om het verband te leggen tussen de desbetreffende onderdeelnummers en de typegoedkeuringsdocumentatie.
Deze informatie moet het volgende omvatten:
a)
merk(en) en type(n) van het voertuig;
b)
merk(en) en type(n) van de originele vervangingsvoorziening voor verontreinigingsbeheersing;
c)
onderdeelnummer(s) van de originele vervangingsvoorziening voor verontreinigingsbeheersing;
d)
typegoedkeuringsnummer van het (de) desbetreffende voertuigtype(n).
3. EG-TYPEGOEDKEURINGSMERK VOOR TECHNISCHE EENHEDEN
3.1. Op elke vervangingsvoorziening voor verontreinigingsbeheersing die conform is met het type dat krachtens deze verordening als technische eenheid is goedgekeurd, wordt een EG-typegoedkeuringsmerk aangebracht.
▼M5
3.2. Dit merk bestaat uit een rechthoek met daarin de kleine letter „e”, gevolgd door het nummer van de lidstaat die de EG-typegoedkeuring heeft verleend, overeenkomstig het nummeringssysteem van Uitvoeringsverordening (EU) 2020/683 van de Commissie.
In de nabijheid van de rechthoek wordt het „basisgoedkeuringsnummer” aangebracht, het vierde deel van het in bijlage IV bij Uitvoeringsverordening (EU) 2020/683 van de Commissie bedoelde typegoedkeuringsnummer, voorafgegaan door de twee cijfers die het volgnummer aangeven van de recentste belangrijke technische wijziging van Verordening (EG) nr. 715/2007 of van deze verordening op de datum van de EG-typegoedkeuring als technische eenheid. Voor deze verordening is het volgnummer 00.
▼B
3.3. Het EG-typegoedkeuringsmerk wordt goed leesbaar en onuitwisbaar op de vervangingsvoorzieningen voor verontreinigingsbeheersing aangebracht. Het moet zo mogelijk zichtbaar zijn wanneer de vervangingsvoorziening voor verontreinigingsbeheersing op het voertuig is geïnstalleerd.
3.4. Aanhangsel 3 van deze bijlage geeft een voorbeeld van het EG-typegoedkeuringsmerk.
▼M5
4. TECHNISCHE VOORSCHRIFTEN
```

### eu-regulation-2017-1151 p-1ecacf187ba40b36a813c298 (context by lk-51a3a63c-fd07-47e3-a86b-5fa0056b8342)

```text
►(1)(2) M6
▼M5
Aanhangsel 8a
TESTRAPPORTEN
Een testrapport is het rapport dat is opgesteld door de technische dienst die krachtens dit reglement verantwoordelijk is voor het uitvoeren van de tests.
DEEL I
Waar van toepassing bevat de volgende informatie de minimumgegevens die vereist zijn voor de test van type 1.
Rapportnummer
AANVRAGER
Fabrikant
ONDERWERP
…
Identificatienummer(s) van de wegbelastingfamilie
:
Identificatienummer(s) van de interpolatiefamilie
:
Geteste voertuig
Merk
:
IP-identificatienummer
```

### eu-regulation-2017-1151 p-b0dfb30d597ed2def3fa9fbf (cited by lk-51a3a63c-fd07-47e3-a86b-5fa0056b8342)

```text
:
CONCLUSIE
Het geteste voertuig voldoet aan de in het onderwerp genoemde voorschriften.
PLAATS:
DD/MM/JJJJ
Algemene opmerkingen:
Indien er meerdere opties (verwijzingen) zijn, moet in het testrapport de geteste optie worden beschreven.
Indien er niet meerdere opties zijn, is een verwijzing naar het inlichtingenformulier in het begin van het testrapport voldoende.
Het staat alle technische diensten vrij aanvullende informatie toe te voegen.
In de delen van het testrapport die betrekking hebben op specifieke voertuigtypen, worden de volgende tekens opgenomen:
„a)”
Specifiek voor voertuigen met elektrische-ontstekingsmotor.
„b)”
Specifiek voor voertuigen met compressieontstekingsmotor.
1. BESCHRIJVING VAN GETESTE VOERTUIG(EN): HIGH, LOW EN MEDIUM (INDIEN VAN TOEPASSING)
1.1. Algemeen
Voertuignummers
:
prototypenummer en VIN
Categorie
```

### eu-regulation-2017-1151 p-1cad9706eec7812a3f26a89c (context by lk-51a3a63c-fd07-47e3-a86b-5fa0056b8342)

```text
:
Carrosserie
:
Aangedreven wielen
:
1.1.1. Structuur van de aandrijflijn
Structuur van de aandrijflijn
:
puur-ICE, hybride, elektrisch of brandstofcel
1.1.2. VERBRANDINGSMOTOR (indien van toepassing)
Herhaal dit punt in geval van meerdere verbrandingsmotoren
Merk
:
Type
:
Werkingsprincipe
:
tweetakt/viertakt
Aantal en opstelling van de cilinders
:
```

### eu-regulation-2017-1151 p-72b5efb23301471bd532f176 (context by lk-51a3a63c-fd07-47e3-a86b-5fa0056b8342)

```text
Gemeten motortemperatuur
:
olie/koelmiddel
(1)
Indien „ja”, dan zijn de laatste zes regels niet van toepassing.
2.12. Uitlaatgasnabehandeling met gebruik van een reagens
Identificatienummer van de familie
:
Zie familierapport(en)
:
DEEL II
Waar van toepassing bevat de volgende informatie de minimumgegevens die vereist zijn voor de ATCT-test.
Rapportnummer
AANVRAGER
Fabrikant
ONDERWERP
…
Identificatienummer(s) van de wegbelastingfamilie
:
Identificatienummer(s) van de interpolatiefamilie
```

### eu-regulation-2017-1151 p-eeee30275c66b2ac3ba922a6 (cited by lk-51a3a63c-fd07-47e3-a86b-5fa0056b8342)

```text
:
ATCT-identificatiecode(s)
:
Geteste voertuig
Merk
:
IP-identificatienummer
:
CONCLUSIE
Het geteste voertuig voldoet aan de in het onderwerp genoemde voorschriften.
PLAATS:
DD/MM/JJJJ
Algemene opmerkingen:
Indien er meerdere opties (verwijzingen) zijn, moet in het testrapport de geteste optie worden beschreven.
Indien er niet meerdere opties zijn, is een verwijzing naar het inlichtingenformulier in het begin van het testrapport voldoende.
Het staat alle technische diensten vrij aanvullende informatie toe te voegen.
In de delen van het testrapport die betrekking hebben op specifieke voertuigtypen, worden de volgende tekens opgenomen;
„(a)”
Specifiek voor voertuigen met elektrische-ontstekingsmotor.
„(b)”
```

### eu-regulation-2017-1151 p-72789ebf7f6d6b6af46eb522 (context by lk-51a3a63c-fd07-47e3-a86b-5fa0056b8342)

```text
Specifiek voor voertuigen met compressieontstekingsmotor.
1. BESCHRIJVING VAN GETESTE VOERTUIG
1.1. ALGEMEEN
Voertuignummers
:
prototypenummer en VIN
Categorie
:
Carrosserie
:
Aangedreven wielen
:
1.1.1. Structuur van de aandrijflijn
Structuur van de aandrijflijn
:
puur-ICE, hybride, elektrisch of brandstofcel
1.1.2. VERBRANDINGSMOTOR (indien van toepassing)
Herhaal dit punt in geval van meerdere verbrandingsmotoren
Merk
:
```

### eu-regulation-2017-1151 p-cf423d76f2131efb04ad4cc3 (context by lk-51a3a63c-fd07-47e3-a86b-5fa0056b8343)

```text
(mg/km)
(mg/km)
(#.1011/km)
Gemeten waarden
Regeneratiefactoren (Ki)(2)
Additief
Regeneratiefactoren (Ki)(2)
Multiplicatief
Verslechteringsfactoren (DF) additief
Verslechteringsfactoren (DF) multiplicatief
Eindwaarden
Grenswaarden
(2) Zie Ki-familierapport(en)
:
Type 1/I verricht voor bepaling Ki
:
in overeenstemming met bijlage B4 bij VN-Reglement nr. 154 of VN/ECE-Reglement nr. 83 (1)
Identificatienummer van de regeneratiefamilie
:
(1)
```

### eu-regulation-2017-1151 p-3d51f593dd1b5a4102b9b4db (cited by lk-51a3a63c-fd07-47e3-a86b-5fa0056b8343)

```text
Vermelden naargelang van het geval.
Test 2 (indien van toepassing): voor CO2 (dCO2 1)/voor verontreinigende stoffen (90 % van de grenswaarden)/voor beide
Testresultaten registreren volgens de tabel van test 1
Test 3 (indien van toepassing): voor CO2 (dCO2 2)
Testresultaten registreren volgens de tabel van test 1
2.1.1.1.2. Verontreinigende emissies van OVC-HEV’s in geval van een test van type 1 met ontlading
Test 1
Grenswaarden voor verontreinigende emissies moeten worden nageleefd en het volgende punt moet worden herhaald voor elke gereden testcyclus.
Verontreinigende stoffen
CO
THC (a)
NMHC (a)
NOx
THC + NOx (b)
Deeltjesmassa
Deeltjesaantal
(mg/km)
(mg/km)
(mg/km)
(mg/km)
```

### eu-regulation-2017-1151 p-f944e0ea37a41004c05b92f0 (context by lk-51a3a63c-fd07-47e3-a86b-5fa0056b8343)

```text
(mg/km)
(mg/km)
(#.1011/km)
Gemeten waarden enkele cyclus
Grenswaarden enkele cyclus
Test 2 (indien van toepassing): voor CO2 (dCO2 1)/voor verontreinigende stoffen (90 % van de grenswaarden)/voor beide
Testresultaten registreren volgens de tabel van test 1
Test 3 (indien van toepassing): voor CO2 (dCO2 2)
Testresultaten registreren volgens de tabel van test 1
2.1.1.1.3. UF-GEWOGEN VERONTREINIGENDE EMISSIES VAN OVC-HEV’S
Verontreinigende stoffen
CO
THC (a)
NMHC (a)
NOx
THC + NOx (b)
Deeltjesmassa
Deeltjesaantal
(mg/km)
(mg/km)
```

### eu-regulation-2017-1151 p-20915e3f58815d8f3a3a59ff (context by lk-51a3a63c-fd07-47e3-a86b-5fa0056b8345)

```text
30
20
Er kan extra gewicht in of op het voertuig worden geplaatst om het slippen van de banden te voorkomen
:
gewicht (kg)
op/in het voertuig
De uitroltijden na het verrichten van de uitrolprocedure van het voertuig
:
Referentiesnelheid (km/h)
Uitroltijd (s)
130
120
110
100
90
80
70
60
50
40
```

### eu-regulation-2017-1151 p-5d84b14018726974727056ea (cited by lk-51a3a63c-fd07-47e3-a86b-5fa0056b8345)

```text
30
20
Overeenkomstig bijlage B5 bij VN-Reglement nr. 154
Doelmatigheid van NOx-omzetter
Aangegeven concentraties a), b), c) en d), en de concentratie wanneer de NOx-analysator in de NO-stand staat, zodat het kalibratiegas niet door de omzetter stroomt
:
a) =
b) =
c) =
d) =
concentratie in NO-stand =
Overeenkomstig bijlage B6 bij VN-Reglement nr. 154
De daadwerkelijk door het voertuig gereden afstand
:
Voor het voertuig met handmatige transmissie, voertuig met HT dat de cycluscurve niet kan volgen
De afwijkingen van de rijcyclus
:
Rijcurve-indices:
de volgende indices moeten worden berekend overeenkomstig SAE J2951 (herziening Jan-2014):
:
```

### eu-regulation-2017-1151 p-d33a2d1577ab57a502b27b7d (context by lk-51a3a63c-fd07-47e3-a86b-5fa0056b8345)

```text
:
IWR: rating van de inertiearbeid
:
RMSSE: wortel van de gemiddelde gekwadrateerde snelheidsfout
:
:
:
Weging van het deeltjesbemonsteringsfilter
Filter voor de test
:
Filter na de test
:
Referentiefilter
:
Gehalte van elk van de gemeten verbindingen na stabilisering van het meetapparaat
:
Bepalen van regeneratiefactor
Het aantal cycli D tussen twee WLTC’s waarin regeneratie optreedt
:
Het aantal cycli waarbinnen emissies worden gemeten n
```

### eu-regulation-2017-1151 p-721c61f10f04061532be309f (context by lk-6e9a43c2-67f1-46f2-a4d8-918f65ad000d)

```text
EN ISO 20846
EN ISO 20884
Kopercorrosie 3 h bij 50 °C
—
klasse 1
EN ISO 2160
Loodgehalte
mg/l
—
5
EN 237
Fosforgehalte (7)
mg/l
—
1,3
ASTM D 3231
Ethanol (8)
vol. %
9,0
10,0
```

### eu-regulation-2017-1151 p-7a41e03bff20a09e3858bce4 (cited by lk-6e9a43c2-67f1-46f2-a4d8-918f65ad000d)

```text
EN 22854
(1)
De in de specificaties vermelde waarden zijn „reële waarden”. De grenswaarden zijn vastgesteld aan de hand van ISO 4259, "Petroleum products - Determination and application of precision data in relation to methods of test", terwijl voor het vastleggen van een minimumwaarde rekening is gehouden met een minimumverschil van 2R boven nul; bij het vaststellen van een maximum- en minimumwaarde bedraagt het minimumverschil 4R (R = reproduceerbaarheid). Ondanks deze maatregel, die om technische redenen noodzakelijk is, moet de brandstoffabrikant streven naar een nulwaarde als de voorgestelde maximumwaarde 2R bedraagt, en naar de gemiddelde waarde als maximum- en minimumgrenswaarden worden vermeld. Indien moet worden nagegaan of een brandstof al dan niet aan de specificatievoorschriften voldoet, moet ISO 4259 worden toegepast.
(2)
Voor de berekening van het eindresultaat moet overeenkomstig EN 228:2008 een correctiefactor van 0,2 voor MON en RON worden afgetrokken.
(3)
Voor de berekening van het eindresultaat moet overeenkomstig EN 228:2008 een correctiefactor van 0,2 voor MON en RON worden afgetrokken.
(4)
De brandstof mag stoffen bevatten die oxidatie tegengaan en metalen chemisch inactief maken en die gewoonlijk gebruikt worden om raffinaderijbenzine te stabiliseren, maar additieven met een reinigende/dispergerende werking of oplosolie mogen niet worden gebruikt.
(5)
Ethanol is de enige zuurstofhoudende verbinding die opzettelijk aan de referentiebrandstof moet worden toegevoegd. De gebruikte ethanol moet aan EN 15376 voldoen.
(6)
Het eigenlijke zwavelgehalte van de voor de test van type 6 gebruikte brandstof rapporteren.
(7)
Fosfor-, ijzer-, mangaan- of loodhoudende verbindingen mogen niet opzettelijk aan deze referentiebrandstof worden toegevoegd.
(8)
Ethanol is de enige zuurstofhoudende verbinding die opzettelijk aan de referentiebrandstof moet worden toegevoegd. De gebruikte ethanol moet aan EN 15376 voldoen.
(2) Voor bovenstaande eigenschappen zullen equivalente EN/ISO-methoden worden toegepast zodra deze zijn bekendgemaakt.
Soort: ethanol (E75)
Parameter
```

### eu-regulation-2017-1151 p-d67ce2801de01785698e3176 (context by lk-6e9a43c2-67f1-46f2-a4d8-918f65ad000d)

```text
Eenheid
Grenswaarden (1)
Testmethode (2)
Minimaal
Maximaal
Research-octaangetal, RON
95
—
EN ISO 5164
Motoroctaangetal, MON
85
—
EN ISO 5163
dichtheid bij 15 °C;
kg/m3
rapport
EN ISO 12185
Dampspanning
kPa
50
```

### eu-regulation-2017-1151 p-b5cc34b9e3b711f22560ab59 (context by lk-8b5a471d-6cf2-4e09-a2db-714e9fc3000b)

```text
E E
de ethaanomzettingsefficiëntie zoals bepaald in punt 4.3.4, b), van aanhangsel 5 is.
Indien de methaan-FID wordt gekalibreerd door de NMC (methode b), is de methaanomzettingsefficiëntie zoals bepaald in punt 4.3.4, a), van aanhangsel 5 gelijk aan nul. De gebruikte dichtheid voor NMHC-massaberekeningen is gelijk aan die van de totale koolwaterstoffen bij 273,15 K en 101,325 kPa en is afhankelijk van de brandstof.
7. BEPALING VAN HET UITLAATGASMASSADEBIET
7.1. Inleiding
Voor de berekening van de momentane massa-emissies overeenkomstig de punten 8 en 9 moet het uitlaatmassadebiet worden bepaald. Het uitlaatgasmassadebiet wordt bepaald aan de hand van een van de directe meetmethoden zoals vastgesteld in punt 7.2 van aanhangsel 5. Als alternatief is het toegestaan om het uitlaatgasmassadebiet te berekenen zoals beschreven in de punten 7.2 tot en met 7.4 van dit aanhangsel.
7.2. Berekeningsmethode op basis van het luchtmassadebiet en het brandstofmassadebiet
Het momentane uitlaatgasmassadebiet kan worden berekend aan de hand van het luchtmassadebiet en het brandstofmassadebiet, met de volgende formule:
waarbij
q mew,i
het momentane uitlaatgasmassadebiet is [kg/s];
q maw,i
het momentane inlaatluchtmassadebiet is [kg/s];
q mf,i
het momentane brandstofmassadebiet is [kg/s].
Indien het luchtmassadebiet en het brandstofmassadebiet of het uitlaatgasmassadebiet worden vastgesteld aan de hand van de ECU-registratie, moet het berekende momentane uitlaatgasmassadebiet voldoen aan de lineariteitsvoorschriften voor het uitlaatgasmassadebiet in punt 3 van aanhangsel 5 en de valideringsvoorschriften van punt 4.3 van aanhangsel 6.
▼M6
7.3. Berekeningsmethode op basis van het luchtmassadebiet en de lucht-brandstofverhouding
Het momentane massadebiet kan worden berekend overeenkomstig punt 7.3 van bijlage 7 bij VN-Reglement nr. 168.
▼M5
```

### eu-regulation-2017-1151 p-cdc7147672ded02131be51bd (cited by lk-8b5a471d-6cf2-4e09-a2db-714e9fc3000b)

```text
7.4. Berekeningsmethode op basis van het brandstofmassadebiet en de lucht-brandstofverhouding
Het momentane uitlaatgasmassadebiet kan rechtstreeks worden berekend aan de hand van het brandstofdebiet en de lucht-brandstofverhouding (berekend met A/Fst en λ i, overeenkomstig punt 7.3), met de volgende formule:
Het berekende momentane uitlaatgasmassadebiet moet voldoen aan de lineariteitsvoorschriften voor het uitlaatgasmassadebiet in punt 3 van aanhangsel 5 en de valideringsvoorschriften van punt 4.3 van aanhangsel 6.
8. BEREKENING VAN DE MOMENTANE MASSA-EMISSIES VAN GASVORMIGE COMPONENTEN
▼M6
De momentane massa-emissies [g/s] worden bepaald door het vermenigvuldigen van de momentane concentratie van de verontreinigende stof in kwestie [ppm] met het momentane uitlaatgasmassadebiet [kg/s], beide gecorrigeerd en gealigneerd voor de omzettingstijd, en de respectieve u-waarde van tabel A7/1. Indien op droge basis is gemeten, moet op de momentane concentraties van componenten een droog-natcorrectie overeenkomstig punt 5.2 worden toegepast voordat andere berekeningen worden uitgevoerd. Indien van toepassing moeten in alle verdere gegevensevaluaties negatieve momentane emissiewaarden worden gebruikt. Parameterwaarden moeten worden gebruikt voor de berekening van de momentane emissies [g/s] zoals gerapporteerd door de analysator, het debietmeetinstrument, de sensor of de ECU. Daarbij wordt de volgende formule gebruikt:
▼M5
waarbij
m gas,i
de massa van de uitlaatgascomponent „gas” is [g/s];
u gas
de verhouding tussen de dichtheid van de uitlaatgascomponent „gas” en de totale dichtheid van het uitlaatgas zoals vermeld in tabel A7/1 is;
c gas,i
de gemeten concentratie van de uitlaatgascomponent „gas” in het uitlaatgas is [ppm];
q mew,i
het gemeten uitlaatgasmassadebiet is [kg/s];
gas
de desbetreffende component is;
i
het metingnummer is.
```

### eu-regulation-2017-1151 p-20eca37a657d694a0a3b8983 (context by lk-8b5a471d-6cf2-4e09-a2db-714e9fc3000b)

```text
Tabel A7/1
u-Waarden van het ruwe uitlaatgas als weergave van de verhouding tussen de dichtheid van de uitlaatgascomponent of verontreinigende stof i [kg/m3] en de dichtheid van het uitlaatgas [kg/m3]
Brandstof
ρ e [kg/m3]
Component of verontreinigende stof i
NOX
CO
HC
CO2
O2
CH4
ρ gas [kg/m3]
2,052
1,249
(1)
1,9630
1,4276
0,715
u gas (2) (3)
Diesel (B0)
```

### eu-regulation-2017-1151 p-d77c078929f11a0a086645a5 (context by lk-b19c3a84-527e-4e31-bf65-1408eac20006)

```text
h int,sm,1 (d)
—
afgevlakte en geïnterpoleerde hoogtepositie, na de eerste afvlakkingsstap, op het afzonderlijke routepunt in kwestie d [m boven zeeniveau]
h map (t)
—
de met behulp van een topografische kaart bepaalde hoogtepositie van het voertuig op gegevenspunt t is [m boven zeeniveau].
roadgrade,1(d)
—
afgevlakte weghelling op het afzonderlijke routepunt in kwestie d na de eerste afvlakkingsstap [m/m]
roadgrade,2(d)
—
afgevlakte weghelling op het afzonderlijke routepunt in kwestie d na de tweede afvlakkingsstap [m/m]
sin
—
trigonometrische sinusfunctie
t
—
verstreken tijd sinds het begin van de test [s]
t0
—
```

### eu-regulation-2017-1151 p-6f739fd99cb977094a291c37 (cited by lk-b19c3a84-527e-4e31-bf65-1408eac20006)

```text
verstreken tijd bij de meting die zich direct vóór het desbetreffende routepunt d bevindt [s]
vi
—
momentane voertuigsnelheid [km/h]
v(t)
—
voertuigsnelheid op gegevenspunt t [km/h]
3. ALGEMENE VOORSCHRIFTEN
Het aantal tijdens een RDE-rit overwonnen positieve hoogtemeters wordt bepaald aan de hand van drie parameters: de momentane hoogtepositie van het voertuig hGNSS,i [m boven zeeniveau] zoals gemeten met behulp van de GNSS, de momentane voertuigsnelheid v i [km/h] die bij een frequentie van 1 Hz is geregistreerd, en de overeenkomstige tijd t [s] die is verstreken sinds het begin van de test.
4. BEREKENING VAN DE OVERWONNEN HOOGTEMETERS
4.1. Algemeen
Het aantal tijdens een RDE-rit overwonnen positieve hoogtemeters wordt berekend in een procedure met twee stappen, bestaande in i) de correctie van de gegevens over de momentane hoogtepositie van het voertuig en ii) de berekening van de overwonnen hoogtemeters.
4.2. Correctie van gegevens over de momentane hoogtepositie van het voertuig
De hoogtepositie h(0) aan het begin van een rit bij d(0) wordt met behulp van GNSS vastgesteld en de juistheid ervan wordt geverifieerd met behulp van een topografische kaart. De afwijking mag niet meer dan 40 m bedragen. Alle gegevens over de momentane hoogtepositie h(t) moeten worden gecorrigeerd indien de volgende voorwaarde van toepassing is:
De hoogtecorrectie wordt zodanig toegepast dat:
waarbij
h(t)
—
de hoogtepositie van het voertuig na screening en beginseltoetsing van de gegevenskwaliteit op gegevenspunt t is [m boven zeeniveau];
h(t-1)
```

### eu-regulation-2017-1151 p-0f13dbcb148a3ed0cd7b802f (context by lk-b19c3a84-527e-4e31-bf65-1408eac20006)

```text
—
de hoogtepositie van het voertuig na screening en beginseltoetsing van de gegevenskwaliteit op gegevenspunt t-1 is [m boven zeeniveau];
v(t)
—
de voertuigsnelheid op gegevenspunt t is [km/h];
hcorr(t)
—
gecorrigeerde momentane hoogtepositie van het voertuig op gegevenspunt t [m boven zeeniveau];
hcorr(t-1)
—
gecorrigeerde momentane hoogtepositie van het voertuig op gegevenspunt t-1 [m boven zeeniveau].
Na afronding van de correctieprocedure wordt een geldige gegevensreeks over de hoogtepositie vastgesteld. Deze gegevensreeks wordt gebruikt voor de berekening van de overwonnen hoogtemeters zoals hierna beschreven.
4.3. Definitieve berekening van de overwonnen hoogtemeters
4.3.1. Vaststellen van een homogene ruimtelijke resolutie
De overwonnen hoogtemeters worden berekend op basis van gegevens met een constante ruimtelijke resolutie van 1 m, beginnend met de eerste meting aan het begin van een rit d(0). De afzonderlijke gegevenspunten bij een resolutie van 1 m worden aangeduid als routepunten, die worden gekenmerkt door een specifieke afstandswaarde d (bv. 0, 1, 2, 3 m…) en hun overeenkomstige hoogtepositie h(d) [m boven zeeniveau].
De hoogtepositie van elk afzonderlijk routepunt d wordt als volgt berekend door middel van interpolatie van de momentane hoogtepositie hcorr(t):
Waarbij:
hint(d)
—
de geïnterpoleerde hoogtepositie van het voertuig op het afzonderlijke routepunt in kwestie d is [m boven zeeniveau];
```

### eu-regulation-2017-1151 p-72f7d3a37f53e90162d34a75 (context by lk-c3a9c1b2-6d3e-4a81-91bb-6029c3cfba01)

```text
de werkelijke waarde van de te controleren parameter is;
n
het aantal waarden is.
2.5.
Voor de toepassing van deze bijlage wordt met betrekking tot andere items verstaan onder:
2.5.1.
„koudestartperiode”: de periode vanaf het begin van de test zoals gedefinieerd in punt 2.6.5 tot het moment dat het voertuig gedurende vijf minuten heeft gedraaid. Indien de temperatuur van de koelvloeistof is vastgesteld, eindigt de koudestartperiode zodra de koelvloeistof voor de eerste keer is opgelopen tot ten minste 70 °C, maar niet later dan vijf minuten na het starten van de motor. Als de koelmiddeltemperatuur niet kan worden gemeten, mag op verzoek van de fabrikant en met goedkeuring van de goedkeuringsinstantie de motorolietemperatuur worden gebruikt in plaats van de koelmiddeltemperatuur;
2.5.2.
„uitgeschakelde verbrandingsmotor”: een verbrandingsmotor waarvoor een van de volgende criteria gelden:
—
het gemeten motortoerental is < 50 omw./min;
—
of wanneer het motortoerental niet worden gemeten, het gemeten uitlaatgasmassadebiet is < 3 kg/h;
2.5.3.
„motorregeleenheid”: de elektronische eenheid die verschillende actuatoren controleert met het oog op een optimale prestatie van de aandrijflijn;
2.5.4.
„uitgebreide factor”: een factor die rekening houdt met het effect van uitgebreide temperatuur- en hoogteomstandigheden op verontreinigende emissies;
2.5.5.
„deeltjesaantalemissies” (PN, „Particle number”): het totale aantal door de uitlaat van het voertuig uitgestoten vaste deeltjes ( 23 ), gekwantificeerd volgens de verdunnings-, bemonsterings- en meetmethoden zoals beschreven in deze bijlage.
2.6.
```

### eu-regulation-2017-1151 p-277c3a2a972ad1e8480da581 (cited by lk-c3a9c1b2-6d3e-4a81-91bb-6029c3cfba01)

```text
Voor de toepassing van deze bijlage wordt met betrekking tot de testprocedure verstaan onder:
2.6.1.
„PEMS-rit met koude start”: een rit waarbij het voertuig vóór de test wordt geconditioneerd zoals beschreven in punt 5.3.2;
2.6.2.
„PEMS-rit met warme start”: een rit waarbij het voertuig vóór de test niet wordt geconditioneerd zoals beschreven in punt 5.3.2., maar met een warme motor met een koelmiddeltemperatuur van meer dan 70 °C. Als de koelmiddeltemperatuur niet kan worden gemeten, mag op verzoek van de fabrikant en met goedkeuring van de goedkeuringsinstantie de motorolietemperatuur worden gebruikt in plaats van de koelmiddeltemperatuur;
2.6.3.
„periodiek regenererend systeem”: een voorziening voor verontreinigende-emissiebeheersing (bv. katalysator, deeltjesvanger) die een periodieke regeneratie vergt;
2.6.4.
„reagens”: elk ander product dan brandstof dat aan boord van het voertuig is opgeslagen en op vraag van het systeem voor emissiebeheersing aan het uitlaatgasnabehandelingssysteem wordt verstrekt;
2.6.5.
„begin test”: (figuur 4) wat zich het eerste voordoet van de volgende situaties:
—
hetzij wanneer de verbrandingsmotor voor het eerst wordt gestart;
—
hetzij wanneer het voertuig voor het eerst in beweging komt met een snelheid van meer dan 1 km/h voor OVC-HEV’s en NOVC-HEV’s;
Figuur 4
Definitie begin test
2.6.6.
„einde test”: (figuur 5) het voertuig heeft de rit voltooid, en wat zich het laatste voordoet van de volgende situaties:
—
```

### eu-regulation-2017-1151 p-9f970190d49df625b4eed39b (context by lk-c3a9c1b2-6d3e-4a81-91bb-6029c3cfba01)

```text
hetzij wanneer de verbrandingsmotor voor het laatst wordt gestopt;
—
het voertuig stopt en de snelheid is lager dan of gelijk aan 1 km/h voor OVC-HEV’s en NOVC-HEV’s die de test beëindigen met een uitgeschakelde verbrandingsmotor;
Figuur 5
Definitie einde test
2.6.7.
„validering van het PEMS”: het proces ter beoordeling op een rollenbank van de correcte installatie en werking binnen de opgegeven nauwkeurigheidsgrenzen van een draagbaar emissiemeetsysteem en de juistheid van de uitlaatgasmassadebietmetingen die zijn verkregen met een of meer niet-traceerbare uitlaatgasmassadebietmeters of berekend aan de hand van sensoren of ECU-signalen.
3. ALGEMENE VOORSCHRIFTEN
3.1. Nalevingsvoorschriften
Voor voertuigtypen waarvoor typegoedkeuring is verleend overeenkomstig deze bijlage mogen de volgens deze bijlage berekende definitieve RDE-emissieresultaten in eender welke in overeenstemming met de voorschriften van deze bijlage verrichte RDE-test niet hoger zijn dan eender welke van de relevante Euro 6-emissiegrenswaarden in tabel 2 van bijlage I bij Verordening (EG) nr. 715/2007. De fabrikant bevestigt de naleving van deze verordening door het invullen van het in aanhangsel 12 vermelde RDE-certificaat.
De fabrikant kan verklaren dat aan lagere emissiegrenswaarden wordt voldaan door hetzij voor NOX, hetzij voor PN, hetzij voor beide lagere waarden, de zogeheten „aangegeven maximale RDE-waarden”, aan te geven in het RDE-certificaat van de fabrikant in aanhangsel 12 en in het certificaat van overeenstemming van elk voertuig. Deze aangegeven maximale RDE-waarden worden gebruikt om te controleren of auto’s de voorschriften naleven waar van toepassing, bijvoorbeeld voor tests die worden verricht tijdens controles van de conformiteit tijdens het gebruik en het markttoezicht.
De RDE-prestaties worden aangetoond door de PEMS-testfamilie op de weg aan de nodige tests te onderwerpen met haar normale rijpatronen, onder normale omstandigheden en met een normale lading. De nodige tests moet representatief zijn voor voertuigen die worden gebruikt op hun echte routes en met hun normale lading. Aan de voorschriften inzake emissiegrenswaarden moet worden voldaan voor de stadscyclus en de volledige PEMS-rit.
De bij deze bijlage voorgeschreven RDE-tests vestigen een vermoeden van conformiteit. Het vermoeden van conformiteit kan opnieuw worden beoordeeld door aanvullende RDE-tests. De nalevingscontrole wordt verricht overeenkomstig de voorschriften voor de conformiteit tijdens het gebruik.
3.2. Facilitering van PEMS-tests
De lidstaten zorgen ervoor dat voertuigen met een PEMS kunnen worden getest op de openbare weg, met inachtneming van de procedures van hun eigen nationale recht en van de plaatselijke verkeerswetgeving en veiligheidsvoorschriften.
De fabrikanten zorgen ervoor dat voertuigen door met een PEMS kunnen worden getest Dit betekent onder meer:
a)
de uitlaatpijp zo bouwen dat bemonstering van de uitlaat wordt vergemakkelijkt, of geschikte adapters voor uitlaatpijpen beschikbaar stellen voor tests door de instanties;
b)
indien de bouw van de uitlaatpijp de bemonstering van de uitlaat niet vergemakkelijkt, bieden fabrikanten onafhankelijke partijen ook de mogelijkheid om adapters te kopen of te huren via hun netwerk voor reserveonderdelen of onderhoudsapparaten (bv. RMI-portaal), via erkende dealers of via een contactpunt op de vermelde openbaar toegankelijke website;
```

### eu-regulation-2017-1151 p-5d1ab803b3499661b95c90ec (context by lk-c3a9c1b2-6d3e-4a81-91bb-6029c3cfba07)

```text
Artikel 2, punt 5, wordt vervangen door:
„„massa van de optionele uitrusting”: de maximummassa van de combinaties van optionele uitrustingen die op het voertuig kunnen worden aangebracht als aanvulling op de standaarduitrusting, volgens de specificaties van de fabrikant;”.
BIJLAGE XX
METING VAN HET NETTOVERMOGEN EN HET MAXIMUMVERMOGEN GEDURENDE 30 MINUTEN VAN ELEKTRISCHE AANDRIJVINGEN
▼M6
1. INLEIDING
Deze bijlage bevat de voorschriften voor het meten van:
a)
het nettomotorvermogen;
b)
het nettovermogen en het maximumvermogen gedurende 30 minuten van elektrische aandrijvingen.
Voor elektrische aandrijvingen die bestaan uit besturingseenheden en motoren die een gedeelte van de tijd als enige aandrijvingstype worden gebruikt, zijn de voorschriften voor het meten van het nettovermogen en het maximumvermogen gedurende 30 minuten van elektrische aandrijvingen ook van toepassing naast de voorschriften voor het meten van het nettomotorvermogen.
▼B
2. ALGEMENE SPECIFICATIES
2.1.
De algemene specificaties voor het uitvoeren van de tests en het interpreteren van de resultaten zijn vastgesteld in punt 5 van VN/ECE-Reglement nr. 85 ( 85 ), behoudens de in deze bijlage gespecificeerde uitzonderingen.
2.2.
Testbrandstof
De punten 5.2.3.1, 5.2.3.2.1, 5.2.3.3.1 en 5.2.3.4 van VN/ECE-Reglement nr. 85 worden als volgt gelezen:
wordt de brandstof gebruikt die in de handel verkrijgbaar is. In geval van betwisting wordt gebruikgemaakt van de geschikte referentiebrandstof die is gespecificeerd in bijlage IX bij deze verordening.
```

### eu-regulation-2017-1151 p-9881aa60b01e719ecb956658 (cited by lk-c3a9c1b2-6d3e-4a81-91bb-6029c3cfba07)

```text
2.3.
Vermogenscorrectiefactoren
In afwijking van punt 5.1 van bijlage 5 bij VN/ECE-Reglement nr. 85 kunnen de correctiefactoren αa of αd op verzoek van de fabrikant de waarde 1 aannemen wanneer een turbomotor is uitgerust met een systeem waarbij compensatie voor de omgevingsomstandigheden temperatuur en hoogte mogelijk is.
▼M5
BIJLAGE XXI
Procedure voor emissietests van type 1
1. INLEIDING
In deze bijlage wordt de procedure beschreven om de emissieniveaus van gasvormige verbindingen, de deeltjesmassa, het deeltjesaantal, de CO2-emissies, het brandstofverbruik, het elektriciteitsverbruik en de elektrische actieradius van lichte voertuigen te bepalen.
2. ALGEMENE VOORSCHRIFTEN
2.1. De algemene voorschriften voor de uitvoering van de test van type 1 zijn die van VN-Reglement nr. 154.
2.2. De in tabel 1A van punt 6.3.10 van VN-Reglement nr. 154 bedoelde grenswaarden worden vervangen door de grenswaarden in tabel 2 van bijlage I bij Verordening (EG) nr. 715/2007.
3. TECHNISCHE VOORSCHRIFTEN
De technische voorschriften voor het uitvoeren van de test van type 1 zijn die van punt 6.3 en de bijlagen, deel B, van VN-Reglement nr. 154, met de in onderstaande punten beschreven uitzonderingen.
3.1. Tabel A4/2 in punt 4.2.2.1. van bijlage B4 bij VN-Reglement nr. 154 wordt vervangen door:
Energie-efficiëntieklasse
RRC-bereik voor C1-banden
RRC-bereik voor C2-banden
RRC-bereik voor C3-banden
A
RRC ≤ 6,5
```

### eu-regulation-2017-1151 p-c8620a82e44c59377bcf7792 (context by lk-c3a9c1b2-6d3e-4a81-91bb-6029c3cfba07)

```text
RRC ≤ 5,5
RRC ≤ 4,0
B
6,6 ≤ RRC ≤ 7,7
5,6 ≤ RRC ≤ 6,7
4,1 ≤ RRC ≤ 5,0
C
7,8 ≤ RRC ≤ 9,0
6,8 ≤ RRC ≤ 8,0
5,1 ≤ RRC ≤ 6,0
D
9,1 ≤ RRC ≤ 10,5
8,1 ≤ RRC ≤ 9,0
6,1 ≤ RRC ≤ 7,0
E
RRC ≥ 10,6
RRC ≥ 9,1
RRC ≥ 7,1
Energie-efficiëntieklasse
Voor interpolatie te gebruiken RRC-waarde voor C1-banden
```

### eu-regulation-2017-1151 p-3f69d238df85eeb07a2f6540 (context by lk-f7e41d42-2891-4f4e-9fd0-392c25a6d945)

```text
Artikel 10
Voorzieningen voor verontreinigingsbeheersing
▼M5
1.
De fabrikant ziet erop toe dat voor vervangingsvoorzieningen voor verontreinigingsbeheersing die bestemd zijn om te worden gemonteerd op voertuigen met EG-typegoedkeuring die binnen het toepassingsgebied van Verordening (EG) nr. 715/2007 vallen, EG-typegoedkeuring wordt verleend als technische eenheid in de zin van artikel 10, lid 2, van Richtlijn 2007/46/EG, overeenkomstig de artikelen 12 en 13 van en bijlage XIII bij deze verordening.
Katalysatoren en deeltjesfilters worden voor de toepassing van deze verordening als voorzieningen voor verontreinigingsbeheersing beschouwd.
Aan de relevante voorschriften wordt geacht te zijn voldaan indien de vervangingsvoorzieningen voor verontreinigingsbeheersing zijn goedgekeurd krachtens VN/ECE-Reglement nr. 103 ( 7 ).
▼B
2.
Originele vervangingsvoorzieningen voor verontreinigingsbeheersing van het type dat onder punt 2.3 van het addendum bij aanhangsel 4 van bijlage I valt die bestemd zijn voor montage op een voertuig waarnaar in het desbetreffende typegoedkeuringsdocument wordt verwezen, hoeven niet in overeenstemming te zijn met bijlage XIII, op voorwaarde dat zij aan de voorschriften van de punten 2.1 en 2.2 van die bijlage voldoen.
3.
De fabrikant zorgt ervoor dat op de originele voorzieningen voor verontreinigingsbeheersing identificatiemerktekens zijn aangebracht.
4.
De in lid 3 bedoelde identificatiemerktekens omvatten het volgende:
a)
de naam of het handelsmerk van de voertuig- of motorfabrikant;
b)
het merk en het identificatienummer van het originele systeem voor verontreinigingsbeheersing, zoals aangegeven in de in bijlage I, aanhangsel 3, punt 3.2.12.2 bedoelde informatie.
```

### eu-regulation-2017-1151 p-6b0efce2b2228232c68d7320 (cited by lk-f7e41d42-2891-4f4e-9fd0-392c25a6d945)

```text
Artikel 11
Aanvraag om EG-typegoedkeuring van een type vervangingsvoorziening voor verontreinigingsbeheersing als technische eenheid
1.
De fabrikant dient bij de goedkeuringsinstantie een aanvraag in om EG-typegoedkeuring van een type vervangingsvoorziening voor verontreinigingsbeheersing als technische eenheid.
De aanvraag wordt opgesteld volgens het model van het inlichtingenformulier in aanhangsel 1 van bijlage XIII.
2.
Naast de voorschriften in lid 1 stelt de fabrikant het volgende ter beschikking van de technische dienst die verantwoordelijk is voor de typegoedkeuringstest:
a)
een of meer voertuigen van een type dat overeenkomstig deze verordening is goedgekeurd en met een nieuwe originele voorziening voor verontreinigingsbeheersing is uitgerust;
b)
één monster van het type vervangingsvoorziening voor verontreinigingsbeheersing;
c)
in het geval van een vervangingsvoorziening voor verontreinigingsbeheersing die bestemd is voor montage op een voertuig met een OBD-systeem, een extra monster van dat type vervangingsvoorziening voor verontreinigingsbeheersing.
3.
Voor de toepassing van lid 2, onder a), worden de testvoertuigen door de aanvrager geselecteerd met instemming van de technische dienst.
▼M5
De testvoertuigen voldoen aan de voorschriften van punt 2.3 van bijlage B6 bij VN-Reglement nr. 154.
▼B
De testvoertuigen voldoen aan de volgende voorschriften:
a)
```

### eu-regulation-2017-1151 p-248da7b94271d7f4355d0590 (context by lk-f7e41d42-2891-4f4e-9fd0-392c25a6d945)

```text
hun systeem voor emissiebeheersing mag geen defecten vertonen;
b)
elk emissiegerelateerd origineel onderdeel dat te versleten is of slecht functioneert, wordt hersteld of vervangen;
c)
zij worden vóór de emissietests volgens de specificaties van de fabrikant naar behoren afgesteld.
4.
Voor de toepassing van lid 2, onder b) en c), worden de handelsnaam of het handelsmerk van de aanvrager en de handelsbenaming goed leesbaar en onuitwisbaar op het monster aangebracht.
5.
Voor de toepassing van lid 2, onder c), is het monster verslechterd zoals beschreven in punt 25 van artikel 2.
```

