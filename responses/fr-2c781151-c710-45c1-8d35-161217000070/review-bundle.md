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
  "seconds": 11.6,
  "detail": "run by the remote factory executor at 44a5830c384a38e63331717cba7123fcd7f07254"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.6,
  "detail": "run by the remote factory executor at 44a5830c384a38e63331717cba7123fcd7f07254"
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

## lk-4ab61e92-3f84-4b2d-97fe-1c583a06bd49

- inputSha256: `7533a4b42e053cc211201866b9d45e56d408af27913be5f76a2f572f1482abcf`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-d283c5e1623d48fc31d621e1 (context), eu-regulation-2017-1151/p-5d1ab803b3499661b95c90ec (cited), eu-regulation-2017-1151/p-9881aa60b01e719ecb956658 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-4ab61e92-3f84-4b2d-97fe-1c583a06bd49","kind":"obligation","title":"Annex XX test fuel selection","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-5d1ab803b3499661b95c90ec","quote":"wordt de brandstof gebruikt die in de handel verkrijgbaar is. In geval van betwisting wordt gebruikgemaakt van de geschikte referentiebrandstof die is gespecificeerd in bijlage IX bij deze verordening."}],"actor":{"text":"Annex XX power measurement testing procedure","evidenceIds":["e1"]},"action":{"text":"Use commercially available fuel and the specified reference fuel in case of dispute.","evidenceIds":["e1"]},"exceptions":[{"text":"Use the appropriate Annex IX reference fuel in case of dispute.","evidenceIds":["e1"]}],"limitations":["Technical type-approval/test requirement, not a routine construction fleet operator obligation. Check the actual annex and referenced provisions, vehicle category, transitional dates and authentic amending texts. Mechanical article labels are not annex identifiers.","Unreviewed research; no effective period or final applicability decision asserted."]}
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

## lk-51a3a63c-fd07-47e3-a86b-5fa0056b8344

- inputSha256: `26e4de933d53a43dca6ca0fc8da6588fba1561c482e1c946d646179126891da2`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-0207dc2c42e231aae5b29786 (context), eu-regulation-2017-1151/p-f650ad588c19d791004175cc (cited), eu-regulation-2017-1151/p-18e58373b45689e8839d1189 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-51a3a63c-fd07-47e3-a86b-5fa0056b8344","kind":"obligation","title":"Regulation 2017/1151 Annex I Appendix 8b: road-load report worst-case vehicle","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-f650ad588c19d791004175cc","quote":"Indien geen interpolatie: ongunstigste voertuig (wat energievraag betreft) moet worden beschreven"}],"actor":{"text":"Actor preparing the applicable road-load test report.","evidenceIds":["e1"]},"action":{"text":"Describe the worst-case vehicle with respect to energy demand where interpolation is not used.","evidenceIds":["e1"]},"limitations":["Annex I Appendix 8b point 2. Test-report documentation criterion only, not a general procurement or vehicle-use restriction.","Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."]}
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

## lk-6e9a43c2-67f1-46f2-a4d8-918f65ad000e

- inputSha256: `f881eb67113fc38836e501894b4bbe2511acffb1c421b2b3a606908f133d1447`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-31d0a49136b86a12f18dd18b (context), eu-regulation-2017-1151/p-0f270d7a385fcfce0eed7259 (cited), eu-regulation-2017-1151/p-6192dfe80d87899647d750d8 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-6e9a43c2-67f1-46f2-a4d8-918f65ad000e","kind":"reference","title":"Reference fuel test dispute procedure","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-0f270d7a385fcfce0eed7259","quote":"Bij geschillen moeten de in EN ISO 4259 beschreven procedures voor het oplossen van geschillen en voor de interpretatie van de resultaten op basis van de precisie van de testmethode worden toegepast."}],"actor":{"text":"Parties to a reference fuel testing dispute","evidenceIds":["e1"]},"action":{"text":"Apply EN ISO 4259 procedures for resolving disputes and interpreting results based on the test method precision.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidation of 13 August 2026. Technical approval, test, calibration or certificate provisions, not a direct routine duty for construction-company fleet operators. Verify authentic current law, applicable vehicle categories, precise annex, referenced standards and transitional provisions.","Unreviewed research; no effective period established. Empty claim arrays are not proof of no conditions or exceptions."]}
```

## lk-91d405dc-19ac-4f2d-98a3-08bbd1bc0003

- inputSha256: `c7968dc6a06b11a112b46fbad294863048f2fa9ebe5cded88af2bebbf3bfdfc7`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-4921378d4d4d070203ba8974 (context), eu-regulation-2017-1151/p-75306e194111175ca4fd90df (cited), eu-regulation-2017-1151/p-12efbbf696f5a1e0ba8f7ccf (context)

```json
{"schemaVersion":"1.1.0","id":"lk-91d405dc-19ac-4f2d-98a3-08bbd1bc0003","kind":"obligation","title":"Regulation 2017/1151 Annex I Appendix 3: type-approval information document","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-75306e194111175ca4fd90df","quote":"De onderstaande gegevens moeten, voor zover van toepassing, in drievoud worden verstrekt en vergezeld gaan van een inhoudsopgave."},{"id":"e2","sourceId":"eu-regulation-2017-1151","passageId":"p-75306e194111175ca4fd90df","quote":"Indien de systemen, onderdelen of technische eenheden elektronisch gestuurde functies hebben, moeten gegevens over de prestaties worden verstrekt."}],"actor":{"text":"Applicant preparing the covered type-approval information document.","evidenceIds":["e1"]},"action":{"text":"Provide applicable data in triplicate with a table of contents, and performance data for electronically controlled functions.","evidenceIds":["e1","e2"]},"limitations":["Appendix 3 model information document; drawings and photographs also have specified presentation requirements. Not an ordinary construction company document retention duty.","Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."]}
```

## lk-91d405dc-19ac-4f2d-98a3-08bbd1bc0004

- inputSha256: `c762ff8e6d81999b31a182902d024ca0debbe03d35aabec67f01e1b6d4de579d`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-c42c1f7f9540763438b527ae (context), eu-regulation-2017-1151/p-e082469abc19d445beb59503 (cited), eu-regulation-2017-1151/p-ecfaad8dd33ef1b19a82a9f6 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-91d405dc-19ac-4f2d-98a3-08bbd1bc0004","kind":"obligation","title":"Regulation 2017/1151 Annex I Appendix 3: optional equipment affecting dimensions","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-e082469abc19d445beb59503","quote":"Optionele uitrusting die van invloed is op de afmetingen van het voertuig moet worden gespecificeerd."}],"actor":{"text":"Applicant preparing type-approval information.","evidenceIds":["e1"]},"action":{"text":"Specify optional equipment affecting vehicle dimensions.","evidenceIds":["e1"]},"limitations":["Appendix 3 explanatory note 7. Distinguish vehicle type-approval documentation from rules for vehicle modifications and road use.","Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."]}
```

## lk-91d405dc-19ac-4f2d-98a3-08bbd1bc0005

- inputSha256: `e039f30a628af205e8f36a85448fa0f81a9b9b22dcf0b6c4ba6b5908f6783ee5`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-e082469abc19d445beb59503 (context), eu-regulation-2017-1151/p-ecfaad8dd33ef1b19a82a9f6 (cited), eu-regulation-2017-1151/p-911a3bc8009fd29ed1b8b0d4 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-91d405dc-19ac-4f2d-98a3-08bbd1bc0005","kind":"reference","title":"Regulation 2017/1151 Annex I Appendix 3: driver mass and liquid fill assumptions","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-ecfaad8dd33ef1b19a82a9f6","quote":"De massa van de bestuurder wordt op 75 kg gesteld."},{"id":"e2","sourceId":"eu-regulation-2017-1151","passageId":"p-ecfaad8dd33ef1b19a82a9f6","quote":"De systemen waarin zich vloeistof bevindt (behalve dat voor afvalwater, dat leeg moet blijven), worden tot 100 % van de door de fabrikant gespecificeerde inhoud gevuld."}],"actor":{"text":"Actor preparing the specified vehicle mass information.","evidenceIds":["e1"]},"action":{"text":"Use the prescribed driver mass and liquid-fill assumptions, keeping waste-water systems empty.","evidenceIds":["e1","e2"]},"quantities":[{"text":"75 kg driver mass and 100% specified liquid capacity, subject to waste-water exception.","evidenceIds":["e1","e2"]}],"limitations":["Appendix 3 explanatory note h. Do not treat these as actual vehicle weight or permissible loading; separately check category-specific exclusions and definitions.","Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."]}
```

## lk-b19c3a84-527e-4e31-bf65-1408eac20008

- inputSha256: `3db52885e4eebd83c1ebac1470b103e7fa6f79f6272c0f450a1d0706c0cf014e`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-5433c4055fd4040f999746a0 (context), eu-regulation-2017-1151/p-77cbb56a262879d2f4c8f24b (cited), eu-regulation-2017-1151/p-28e183a692fbad0281cc5457 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b19c3a84-527e-4e31-bf65-1408eac20008","kind":"reference","title":"Low-temperature test emissions limit cross-reference","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-77cbb56a262879d2f4c8f24b","quote":"De in punt 5.3.5.2 van VN/ECE-Reglement nr. 83 bedoelde grenswaarden hebben betrekking op de grenswaarden in tabel 4 van bijlage I bij Verordening (EG) nr. 715/2007."}],"actor":{"text":"Type 6 emissions test evaluator","evidenceIds":["e1"]},"action":{"text":"Use the limits in Table 4 of Annex I to Regulation 715/2007 for the limits referenced in UN/ECE Regulation 83 point 5.3.5.2.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidation of 13 August 2026. Technical RDE testing, data evaluation or type approval requirements, not routine construction-company fleet operator obligations. Verify authentic current law, applicability, referenced standards and transitional provisions.","Unreviewed research; no effective period established. Empty claim arrays are not proof of no conditions or exceptions."]}
```

## lk-b19c3a84-527e-4e31-bf65-1408eac20009

- inputSha256: `099b715c34d0bd675ff05ab5ce4cef6ec7958bd3d53d70d05830b15355c3912a`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-0f270d7a385fcfce0eed7259 (context), eu-regulation-2017-1151/p-6192dfe80d87899647d750d8 (cited), eu-regulation-2017-1151/p-acc1197a59fabf9ac5d9600a (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b19c3a84-527e-4e31-bf65-1408eac20009","kind":"prohibition","title":"Reference fuel prohibited intentional metallic additives","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-6192dfe80d87899647d750d8","quote":"Fosfor-, ijzer-, mangaan- of loodhoudende verbindingen mogen niet opzettelijk aan deze referentiebrandstof worden toegevoegd."}],"actor":{"text":"Reference fuel supplier or test operator","evidenceIds":["e1"]},"action":{"text":"Do not intentionally add compounds containing phosphorus, iron, manganese or lead to the specified reference fuel.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidation of 13 August 2026. Technical RDE testing, data evaluation or type approval requirements, not routine construction-company fleet operator obligations. Verify authentic current law, applicability, referenced standards and transitional provisions.","Unreviewed research; no effective period established. Empty claim arrays are not proof of no conditions or exceptions."]}
```

## lk-c3a9c1b2-6d3e-4a81-91bb-6029c3cfba06

- inputSha256: `7d3a86482b4a9f32bbb719f94c90e0c2f1c8221b2f4bbe7dd460358db8e83a9a`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-34d2528ee7e90f7e4eaf6c74 (context), eu-regulation-2017-1151/p-ae808f1859dd69fc30cf91c9 (cited), eu-regulation-2017-1151/p-e48f2a53b22ae8e96fd43db2 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-c3a9c1b2-6d3e-4a81-91bb-6029c3cfba06","kind":"obligation","title":"Opacity correction coefficient marking","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-ae808f1859dd69fc30cf91c9","quote":"2.1. Op elk voertuig dat in conformiteit is met een voertuigtype waarop deze test van toepassing is, wordt een symbool van de gecorrigeerde absorptiecoëfficiënt aangebracht."},{"id":"e2","sourceId":"eu-regulation-2017-1151","passageId":"p-ae808f1859dd69fc30cf91c9","quote":"2.2. Het symbool moet goed leesbaar en onuitwisbaar zijn. Het moet op een opvallende en gemakkelijk toegankelijke plaats worden aangebracht, zoals gespecificeerd in het addendum bij het typegoedkeuringscertificaat in aanhangsel 4 van bijlage I."}],"actor":{"text":"Vehicles conforming to a type subject to the opacity test","evidenceIds":["e1","e2"]},"action":{"text":"Affix the corrected absorption coefficient symbol to each conforming vehicle where the test applies; ensure it is legible, indelible and conspicuous and accessible as specified in the approval certificate addendum.","evidenceIds":["e1","e2"]},"limitations":["Archived Dutch consolidation of 13 August 2026. Technical approval or laboratory procedure, not a routine construction fleet obligation. Verify precise annex, tables, vehicle category, cited instruments, exceptions, transitional measures and authentic publications before applying.","No final applicability or effective period established; not executable. Empty claim arrays are not proof that no conditions or exceptions exist."]}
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

### eu-regulation-2017-1151 p-d283c5e1623d48fc31d621e1 (context by lk-4ab61e92-3f84-4b2d-97fe-1c583a06bd49)

```text
52. Opmerkingen (82) : …
Toelichting bij bijlage IX
— —
(p) Eco-innovaties.
BIJLAGE XIX
WIJZIGING VAN VERORDENING (EU) Nr. 1230/2012
Verordening (EU) nr. 1230/2012 wordt als volgt gewijzigd:
1.
```

### eu-regulation-2017-1151 p-5d1ab803b3499661b95c90ec (cited by lk-4ab61e92-3f84-4b2d-97fe-1c583a06bd49, lk-c3a9c1b2-6d3e-4a81-91bb-6029c3cfba07)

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

### eu-regulation-2017-1151 p-9881aa60b01e719ecb956658 (cited by lk-4ab61e92-3f84-4b2d-97fe-1c583a06bd49, lk-c3a9c1b2-6d3e-4a81-91bb-6029c3cfba07)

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

### eu-regulation-2017-1151 p-0207dc2c42e231aae5b29786 (context by lk-51a3a63c-fd07-47e3-a86b-5fa0056b8344)

```text
ONDERWERP
Bepaling van de wegbelasting van het voertuig /...
Identificatienummer(s) van de wegbelastingfamilie
:
Geteste voertuig
Merk
:
Type
:
CONCLUSIE
Het geteste voertuig voldoet aan de in het onderwerp genoemde voorschriften.
PLAATS:
DD/MM/JJJJ
1. BETROKKEN VOERTUIG(EN)
Betrokken merk(en)
:
Betrokken type(n)
:
Handelsbenaming
:
```

### eu-regulation-2017-1151 p-f650ad588c19d791004175cc (cited by lk-51a3a63c-fd07-47e3-a86b-5fa0056b8344)

```text
Maximumsnelheid (km/h)
:
Aangedreven as(sen)
:
2. BESCHRIJVING VAN GETESTE VOERTUIG(EN)
Indien geen interpolatie: ongunstigste voertuig (wat energievraag betreft) moet worden beschreven
2.1. Windtunnelmethode
In combinatie met
:
dynamometer met platte riemen of rollenbank
2.1.1. Algemeen
Windtunnel
Rollenbank
HR
LR
HR
LR
Merk
Type
Versie
```

### eu-regulation-2017-1151 p-18e58373b45689e8839d1189 (context by lk-51a3a63c-fd07-47e3-a86b-5fa0056b8344)

```text
Energievraag tijdens een volledige WLTC-cyclus van klasse 3 (kJ)
Afwijking van productiereeks
—
—
Afstand (km)
—
—
Of (in geval van wegbelastingmatrixfamilie):
Merk
:
Type
:
Versie
:
Energievraag tijdens een volledige WLTC-cyclus (kJ)
:
Afwijking van productiereeks
:
Afstand (km)
:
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

### eu-regulation-2017-1151 p-31d0a49136b86a12f18dd18b (context by lk-6e9a43c2-67f1-46f2-a4d8-918f65ad000e)

```text
mg/l
0,30 (7)
EN 15487
ASTM D 3231
Watergehalte
vol. %
—
0,3
ASTM E 1064
EN 15489
Hoeveelheid anorganische chloriden
mg/l
—
1
ISO 6227 — EN 15492
pHe
6,50
9
ASTM D 6423
EN 15490
```

### eu-regulation-2017-1151 p-0f270d7a385fcfce0eed7259 (cited by lk-6e9a43c2-67f1-46f2-a4d8-918f65ad000e, lk-b19c3a84-527e-4e31-bf65-1408eac20009)

```text
Koperstripcorrosie (3 uur bij 50 °C)
classificatie
klasse 1
EN ISO 2160
Zuurgraad (als azijnzuur CH3COOH)
massa %
0,005
ASTM D 1613
EN 15491
mg/l
40
Koolstof-waterstofverhouding
rapport
Koolstof-zuurstofverhouding
rapport
(1)
De in de specificaties vermelde waarden zijn "reële waarden". De grenswaarden zijn vastgesteld aan de hand van ISO 4259, "Petroleum products - Determination and application of precision data in relation to methods of test", terwijl voor het vastleggen van een minimumwaarde rekening is gehouden met een minimumverschil van 2R boven nul. Bij het vaststellen van een maximum- en minimumwaarde was het gebruikte minimumverschil 4R (R = reproduceerbaarheid). Ondanks deze maatregel, die om technische redenen noodzakelijk is, moet de brandstoffabrikant streven naar een nulwaarde als de voorgestelde maximumwaarde 2R bedraagt, en naar de gemiddelde waarde als maximum- en minimumgrenswaarden worden vermeld. Indien moet worden nagegaan of een brandstof al dan niet aan de specificatievoorschriften voldoet, moet ISO 4259 worden toegepast.
(2)
Bij geschillen moeten de in EN ISO 4259 beschreven procedures voor het oplossen van geschillen en voor de interpretatie van de resultaten op basis van de precisie van de testmethode worden toegepast.
(3)
```

### eu-regulation-2017-1151 p-6192dfe80d87899647d750d8 (cited by lk-6e9a43c2-67f1-46f2-a4d8-918f65ad000e, lk-b19c3a84-527e-4e31-bf65-1408eac20009)

```text
Bij nationale geschillen over het zwavelgehalte moet een beroep worden gedaan op hetzij EN ISO 20846, hetzij EN ISO 20884 overeenkomstig de verwijzing in de nationale bijlage bij EN 228.
(4)
Het eigenlijke zwavelgehalte van de voor de test van type 6 gebruikte brandstof rapporteren.
(5)
Ethanol die aan de specificatie van EN 15376 voldoet, is de enige zuurstofhoudende verbinding die opzettelijk aan deze referentiebrandstof moet worden toegevoegd.
(6)
Het gehalte aan loodvrije benzine mag worden bepaald als 100 min de som van het percentage water en alcoholen.
(7)
Fosfor-, ijzer-, mangaan- of loodhoudende verbindingen mogen niet opzettelijk aan deze referentiebrandstof worden toegevoegd.
BIJLAGE X
Gereserveerd
▼M5
BIJLAGE XI
Boorddiagnosesystemen (obd-systemen) voor motorvoertuigen
1. INLEIDING
1.1. In deze bijlage worden de functionele aspecten van boorddiagnosesystemen (OBD-systemen) ter beheersing van de emissies van motorvoertuigen beschreven.
2. ALGEMENE EISEN
Voor deze bijlage gelden de voorschriften voor OBD-systemen in punt 6.8 van VN-Reglement nr. 154.
3. ADMINISTRATIEVE BEPALINGEN BETREFFENDE GEBREKEN VAN OBD-SYSTEMEN
3.1. De administratieve bepalingen voor gebreken van OBD-systemen zoals vermeld in artikel 6, lid 2, zijn die van punt 4 van bijlage C5 bij VN-Reglement nr. 154, met de volgende uitzonderingen:
```

### eu-regulation-2017-1151 p-4921378d4d4d070203ba8974 (context by lk-91d405dc-19ac-4f2d-98a3-08bbd1bc0003)

```text
Niet van toepassing
(1)
Alleen als er een verbrandingsmotor in werking is tijdens een geldige test van type 1 bij ontlading voor de controle van de conformiteit van de productie.
De berekening van de vereiste aanvullende waarden voor het controleren van de conformiteit van de productie van het elektriciteitsverbruik van PEV’s en OVC-HEV’s is beschreven in aanhangsel 8 van bijlage B8 bij VN-Reglement nr. 154.
4.1.8. In geval van non-conformiteit is artikel 51 van Verordening (EU) 2018/858 van toepassing.
4.2.6. Voertuigen uitgerust met eco-innovaties
4.2.6.1. In het geval van een voertuigtype dat uitgerust is met een of meer eco-innovaties in de zin van artikel 11 van Verordening (EU) 2019/631 ( 11 ) voor voertuigen van categorie M1 of N1 wordt de conformiteit van de productie wat de eco-innovaties betreft aangetoond door de aanwezigheid van de juiste, desbetreffende eco-innovatie(s) te controleren.
4.5. Controle van de conformiteit van het voertuig voor een test van type 3
4.5.1. Een eventuele controle van de test van type 3 moet worden uitgevoerd volgens de volgende voorschriften:
4.5.1.1. Wanneer de goedkeuringsinstantie constateert dat de productiekwaliteit onvoldoende lijkt, wordt een willekeurig voertuig uit de familie genomen en aan de in bijlage V beschreven tests onderworpen.
4.5.1.2. De productie wordt geacht in conformiteit te zijn indien dit voertuig voldoet aan de voorschriften van de in bijlage V beschreven tests.
4.5.1.3. Indien het geteste voertuig niet voldoet aan de voorschriften van punt 4.5.1.1 worden nog eens vier willekeurige voertuigen uit dezelfde familie genomen en onderworpen aan de in bijlage V beschreven tests. De tests kunnen worden uitgevoerd op voertuigen die niet meer dan 15 000 km zijn ingereden en waaraan geen aanpassingen zijn aangebracht.
4.5.1.4. De productie wordt geacht in conformiteit te zijn indien ten minste drie voertuigen voldoen aan de voorschriften van de in bijlage V beschreven tests.
▼M6 —————
▼M5 —————
▼M5
Aanhangsel 3
MODEL
INLICHTINGENFORMULIER Nr. …
BETREFFENDE EG-TYPEGOEDKEURING VAN EEN VOERTUIG WAT EMISSIES BETREFT
```

### eu-regulation-2017-1151 p-75306e194111175ca4fd90df (cited by lk-91d405dc-19ac-4f2d-98a3-08bbd1bc0003)

```text
De onderstaande gegevens moeten, voor zover van toepassing, in drievoud worden verstrekt en vergezeld gaan van een inhoudsopgave. Eventuele tekeningen worden op een passende schaal met voldoende details in A4-formaat of tot dat formaat gevouwen verstrekt. Op eventuele foto’s moeten voldoende details te zien zijn.
Indien de systemen, onderdelen of technische eenheden elektronisch gestuurde functies hebben, moeten gegevens over de prestaties worden verstrekt.
0
ALGEMEEN
0.1.
Merk (handelsnaam van de fabrikant): ……
0.2.
Type: ……
0.2.1.
Handelsbenaming(en) (indien beschikbaar): ……
0.2.2.1.
Toegestane parameterwaarden voor het gebruik van de emissie-, verbruik- en/of bereikwaarden van het basisvoertuig bij meerfasentypegoedkeuring (bereik vermelden, indien van toepassing):
Feitelijke massa van het uiteindelijke voertuig (in kg): ……
Technisch toelaatbare maximummassa van het uiteindelijke voertuig in beladen toestand (in kg): ……
Frontale oppervlak van het uiteindelijke voertuig (in cm2): ……
Rolweerstand (kg/t): ……
Dwarsdoorsnede van de luchtinlaat van de grille aan de voorkant (in cm2): ……….
0.2.3.
Identificatienummers van de familie:
0.2.3.1.
```

### eu-regulation-2017-1151 p-12efbbf696f5a1e0ba8f7ccf (context by lk-91d405dc-19ac-4f2d-98a3-08bbd1bc0003)

```text
Interpolatiefamilie: ……
0.2.3.2.
ATCT-familie(s): ……
0.2.3.3.
PEMS-familie. ……
0.2.3.4.
Wegbelastingfamilie
0.2.3.4.1.
Wegbelastingfamilie van VH: ……
0.2.3.4.2.
Wegbelastingfamilie van VL: ……
0.2.3.4.3.
In de interpolatiefamilie toepasselijke wegbelastingfamilies: ……
0.2.3.5.
Wegbelastingmatrixfamilie(s): ……
0.2.3.6.
Periodieke-regeneratiefamilie(s): ……
0.2.3.7.
Verdampingstestfamilie(s): ……
0.2.3.8.
```

### eu-regulation-2017-1151 p-c42c1f7f9540763438b527ae (context by lk-91d405dc-19ac-4f2d-98a3-08bbd1bc0004)

```text
DIVERSEN
12.10.
Voorzieningen of systemen met door de bestuurder selecteerbare modi die van invloed zijn op CO2-emissies, brandstofverbruik, elektriciteitsverbruik en/of gereguleerde emissies en die geen overheersende modus hebben: ja/nee (1)
12.10.1.
Test met ladingbehoud (indien van toepassing) (vermelden voor elk(e) voorziening of systeem)
12.10.1.0.
Overheersende modus met ladingbehoud: ja/nee (1)
12.10.1.0.1.
Overheersende modus met ladingbehoud: … (indien van toepassing)
12.10.1.1.
Gunstigste modus: … (indien van toepassing)
12.10.1.2.
Ongunstigste modus: … (indien van toepassing)
12.10.1.3.
Modus waarmee het voertuig de referentietestcyclus kan volgen: … (indien geen overheersende modus onder CS-omstandigheden en slechts één modus in staat is de referentietestcyclus te volgen)
12.10.2.
Test met ontlading (indien van toepassing) (vermelden voor elk(e) voorziening of systeem)
12.10.2.0.
Overheersende modus met ontlading: ja/nee (1)
12.10.2.0.1.
```

### eu-regulation-2017-1151 p-e082469abc19d445beb59503 (cited by lk-91d405dc-19ac-4f2d-98a3-08bbd1bc0004, lk-91d405dc-19ac-4f2d-98a3-08bbd1bc0005)

```text
Overheersende modus met ontlading: … (indien van toepassing)
12.10.2.1.
Modus met het hoogste energieverbruik: … (indien van toepassing)
12.10.2.2.
Modus waarmee het voertuig de referentietestcyclus kan volgen: (indien geen overheersende modus met ontlading en slechts één modus in staat is de referentietestcyclus te volgen)
12.10.3.
Test van type 1 (indien van toepassing)(vermelden voor elk(e) voorziening of systeem)
12.10.3.1.
Gunstigste modus: …
12.10.3.2.
Ongunstigste modus: …
Toelichtingen
(1) Doorhalen wat niet van toepassing is (soms hoeft niets te worden doorgehaald als meerdere antwoorden mogelijk zijn).
(2) Tolerantie aangeven.
(3) Vul de laagste en hoogste waarde voor elke variant in.
(6) —
(7) Optionele uitrusting die van invloed is op de afmetingen van het voertuig moet worden gespecificeerd.
(c) Ingedeeld volgens de definities van artikel 4 van Verordening (EU) 2018/858.
(f) Indien de ene uitvoering een normale cabine en de andere een slaapcabine heeft, moeten de massa’s en afmetingen van beide uitvoeringen worden vermeld.
(g) ISO-norm 612: 1978 — Road vehicles — Dimensions of motor vehicles and towed vehicles — Terms and definitions.
```

### eu-regulation-2017-1151 p-ecfaad8dd33ef1b19a82a9f6 (cited by lk-91d405dc-19ac-4f2d-98a3-08bbd1bc0004, lk-91d405dc-19ac-4f2d-98a3-08bbd1bc0005)

```text
(h) De massa van de bestuurder wordt op 75 kg gesteld.
De systemen waarin zich vloeistof bevindt (behalve dat voor afvalwater, dat leeg moet blijven), worden tot 100 % van de door de fabrikant gespecificeerde inhoud gevuld.
De in de punten 2.6, b), en 2.6.1, b), bedoelde gegevens hoeven niet te worden verstrekt voor voertuigen van de categorieën N2, N3, M2, M3, O3, en O4.
(i) Voor aanhangwagens of opleggers en voor voertuigen waaraan een aanhangwagen of oplegger gekoppeld is die een aanzienlijke verticale belasting uitoefent op de koppelinrichting of de koppelschotel, wordt deze belasting, gedeeld door de standaardversnelling van de zwaartekracht, bij de technisch toelaatbare maximummassa gerekend.
(k) Bij voertuigen die zowel op benzine, diesel enz. als in combinatie met een andere brandstof kunnen rijden, moeten deze rubrieken worden herhaald.
Bij niet-conventionele motoren en systemen moet de fabrikant gegevens verstrekken die gelijkwaardig zijn met de hier gevraagde gegevens.
(l) Dit cijfer moet worden afgerond op het naaste tiende gedeelte van een millimeter.
(m) De waarde wordt berekend met π = 3,1416 en afgerond op de naaste cm3.
(n) Vastgesteld volgens de voorschriften van Verordening (EG) nr. 715/2007 of Verordening (EG) nr. 595/2009, al naar gelang het geval.
(o) Vastgesteld overeenkomstig de voorschriften van Richtlijn 80/1268/EEG van de Raad (PB L 375 van 31.12.1980, blz. 36).
(p) Bij varianten moeten de gevraagde gegevens voor elk van deze varianten worden verstrekt.
(q) Bij aanhangwagens, de door de fabrikant toegestane maximumsnelheid.
(r) PB L 200 van 31.7.2009, blz. 1
(s) PB L 325 van 16.12.2019, blz. 1
(t) Geef voor nominaal volume van isolatiemateriaal en nominaal gewicht van isolatiemateriaal twee decimalen aan. Voor volume van isolatiemateriaal en gewicht van isolatiemateriaal wordt een tolerantie van +/– 10 % gehanteerd. Hoeft niet te worden gedocumenteerd in geval van „nee” in punt 3.2.20.2.5. of punt 3.2.20.2.7.
(w) Eco-innovaties.
(w1) Voeg indien nodig extra rijen toe (één rij per eco-innovatie).
(w2) Nummer van het besluit van de Commissie tot goedkeuring van de eco-innovatie.
(w3) Toegekend in het besluit van de Commissie tot goedkeuring van de eco-innovatie.
(w4) Indien met instemming van de typegoedkeuringsinstantie in plaats van de testcyclus van type 1 een modelleringsmethode wordt toegepast, moet hier de waarde worden vermeld die met de modelleringsmethode wordt verkregen.
```

### eu-regulation-2017-1151 p-911a3bc8009fd29ed1b8b0d4 (context by lk-91d405dc-19ac-4f2d-98a3-08bbd1bc0005)

```text
(w5) Som van de CO2-emissiebesparingen van alle afzonderlijke eco-innovaties.
Aanhangsel 3a
DOCUMENTATIEPAKKETTEN
Formeel documentatiepakket
De fabrikant kan een formeel documentatiepakket gebruiken voor meerdere emissietypegoedkeuringen. Het formele documentatiepakket bevat de volgende informatie:
Punt
Toelichting
1. Emissietypegoedkeuringsnummer(s)
Lijst van emissietypegoedkeuringsnummer(s) waarop deze BES-AES-verklaring betrekking heeft:
inclusief TG-referentie, software-referentie, kalibratienummer, controlesommen van elke versie en van elke relevante regeleenheid, bijvoorbeeld voor motor en/of nabehandeling.
Methode van lezing van software en kalibratieversie
Bv. uitleg van scaninstrument
2. Basisemissiestrategieën (BES)
BES x
Beschrijving van strategie x
BES y
Beschrijving van strategie y
3. Aanvullende emissiestrategieën (AES)
Beschrijving van AES
Hiërarchische verhoudingen tussen AES: welke AES voorrang heeft indien er meer dan één is
```

### eu-regulation-2017-1151 p-5433c4055fd4040f999746a0 (context by lk-b19c3a84-527e-4e31-bf65-1408eac20008)

```text
CONTROLE VAN DE DUURZAAMHEID VAN VOORZIENINGEN VOOR VERONTREINIGINGSBEHEERSING
(TEST VAN TYPE 5)
1. INLEIDING
▼M5
1.1. In deze bijlage worden de tests ter controle van de duurzaamheid van voorzieningen voor verontreinigingsbeheersing beschreven, zoals beschreven in bijlage C4 bij VN-Reglement nr. 154.
▼B
2. ALGEMENE VOORSCHRIFTEN
▼M5
2.1. De algemene voorschriften voor de uitvoering van de test van type 5 zijn die van punt 6.7 van VN-Reglement nr. 154.
▼M5 —————
▼M5
3.
De technische voorschriften voor de uitvoering van de test van type 5 zijn die van bijlage C4 bij VN-Reglement nr. 154.
▼B
BIJLAGE VIII
CONTROLE VAN DE GEMIDDELDE EMISSIES BIJ LAGE OMGEVINGSTEMPERATUREN
(TEST VAN TYPE 6)
1. INLEIDING
1.1. In deze bijlage worden de vereiste apparatuur en de procedure voor de test van type 6 ter controle van de emissies bij lage temperaturen beschreven.
2. ALGEMENE VOORSCHRIFTEN
```

### eu-regulation-2017-1151 p-77cbb56a262879d2f4c8f24b (cited by lk-b19c3a84-527e-4e31-bf65-1408eac20008)

```text
▼M5
2.1. De algemene voorschriften voor de test van type 6 zijn die van punt 5.3.5 van VN/ECE-Reglement nr. 83, met de in de punten 2.2 en 2.3 vermelde uitzondering.
▼B
2.2. De in punt 5.3.5.2 van VN/ECE-Reglement nr. 83 bedoelde grenswaarden hebben betrekking op de grenswaarden in tabel 4 van bijlage I bij Verordening (EG) nr. 715/2007.
▼M5
2.3. In VN/ECE-Reglement nr. 83 wordt punt 5.3.5.1 vervangen door: „5.3.5.1. Deze test wordt uitgevoerd op alle voertuigen die zijn vermeld in punt 1, met uitzondering van die met compressieontstekingsmotoren.”
▼B
3. TECHNISCHE VOORSCHRIFTEN
3.1. De technische voorschriften en specificaties zijn die van de punten 2 tot en met 6 van bijlage 8 bij VN/ECE-Reglement nr. 83, met de in punt 3.2 beschreven uitzondering.
3.2. De verwijzing naar punt 2 van bijlage 10 in punt 3.4.1 van bijlage 8 bij VN/ECE-Reglement nr. 83 wordt gelezen als een verwijzing naar deel B van bijlage IX bij deze verordening.
▼M5
3.3. De te gebruiken wegbelastingcoëfficiënten zijn die voor voertuig Low (VL). Indien VL niet bestaat, wordt de wegbelasting voertuig High (VH) gebruikt. In dat geval wordt VH gespecificeerd overeenkomstig punt 4.2.1.1.1 van bijlage B4 bij VN-Reglement nr. 154. Indien de interpolatiemethode wordt gebruikt, worden VL en VH gespecificeerd overeenkomstig punt 4.2.1.1.2 van bijlage B4 bij VN-Reglement nr. 154. De rollenbank wordt zo afgesteld dat het gedrag van het voertuig op de weg bij – 7 °C wordt gesimuleerd. Deze afstelling kan op een bepaling van het wegbelastingsprofiel bij – 7 °C worden gebaseerd. Als alternatief mag de bepaalde rijweerstand worden aangepast voor een afname van de uitroltijd met 10 %. De technische dienst mag toestaan dat andere methoden worden toegepast om de rijweerstand te meten.
▼B
BIJLAGE IX
SPECIFICATIES VAN REFERENTIEBRANDSTOFFEN
▼M5
A. REFERENTIEBRANDSTOFFEN
De specificatie voor de te gebruiken referentiebrandstoffen is die van bijlage B3 bij VN-Reglement nr. 154.
▼B
B. REFERENTIEBRANDSTOFFEN VOOR HET TESTEN VAN EMISSIES BIJ LAGE OMGEVINGSTEMPERATUREN — TEST VAN TYPE 6
```

### eu-regulation-2017-1151 p-28e183a692fbad0281cc5457 (context by lk-b19c3a84-527e-4e31-bf65-1408eac20008)

```text
Soort: benzine (E10)
Parameter
Eenheid
Grenswaarden (1)
Testmethode
Minimaal
Maximaal
Research-octaangetal, RON (2)
95,0
98,0
EN ISO 5164
Motoroctaangetal, MON (3)
85,0
89,0
EN ISO 5163
Dichtheid bij 15 °C
kg/m3
743,0
756,0
EN ISO 12185
```

### eu-regulation-2017-1151 p-acc1197a59fabf9ac5d9600a (context by lk-b19c3a84-527e-4e31-bf65-1408eac20009)

```text
3.2. De verwijzing naar de „OBD-grenswaarden” in punt 4.2.2 van bijlage C5 bij VN-Reglement nr. 154 wordt gelezen als een verwijzing naar de OBD-grenswaarden in tabel 4A van punt 6.8.2 van VN-Reglement nr. 154.
3.3. Punt 4.6, tweede alinea, van bijlage C5 bij VN-Reglement nr. 154 wordt als volgt gelezen:
„De typegoedkeuringsinstantie deelt haar beslissing mee om een verzoek in verband met een gebrek te accepteren overeenkomstig artikel 6, lid 2.”.
4. TECHNISCHE VEREISTEN
Voor deze bijlage gelden de definities, voorschriften en tests voor OBD-systemen in de punten 3.10, 4, 5.10, 6.8 en bijlage C5 bij VN-Reglement nr. 154. De prestatievoorschriften tijdens het gebruik zijn gespecificeerd in aanhangsel 1.
Aanhangsel 1
PRESTATIES TIJDENS HET GEBRUIK
1.1. Algemene voorschriften
De technische voorschriften en specificaties zijn die van aanhangsel 1 van bijlage 11 bij VN/ECE-Reglement nr. 83, met de in de punten 1.1.1 tot en met 1.1.6 beschreven uitzonderingen en extra voorschriften.
1.1.1. De voorschriften van bijlage 11, aanhangsel 1, punt 7.1.5, bij VN/ECE-Reglement nr. 83 worden als volgt gelezen:
Voor nieuwe typegoedkeuringen en nieuwe voertuigen geldt tot drie jaar na de in artikel 10, leden 4 en 5, van Verordening (EG) nr. 715/2007 genoemde data een IUPR van ten minste 0,1 voor de in punt 3.3.4.7 van bijlage 11 bij VN/ECE-Reglement nr. 83 voorgeschreven bewakingsfunctie.
1.1.2. De voorschriften van bijlage 11, aanhangsel 1, punt 7.1.7, bij VN/ECE-Reglement nr. 83 worden als volgt gelezen:
De fabrikant toont tegenover de goedkeuringsinstantie en, op verzoek, tegenover de Commissie aan dat alle bewakingsfuncties die overeenkomstig bijlage 11, aanhangsel 1, punt 7.6, bij VN/ECE-Reglement nr. 83 door het OBD-systeem moeten worden gemeld, aan deze statistische voorwaarden voldoen, zulks uiterlijk 18 maanden nadat het eerste voertuigtype met IUPR binnen een OBD-familie in de handel is gebracht en vervolgens om de 18 maanden. Daartoe moet voor OBD-families met meer dan 1 000 registraties in de Unie, die tijdens de bemonsteringsperiode worden bemonsterd, de in bijlage II beschreven procedure worden toegepast, onverminderd bijlage 11, aanhangsel 1, punt 7.1.9, bij VN/ECE-Reglement nr. 83.
Behalve de voorschriften van bijlage II en ongeacht het resultaat van de in punt 2 van bijlage II beschreven controle, past de instantie die de goedkeuring heeft verleend, de in aanhangsel 1 van bijlage II beschreven controle van de conformiteit tijdens het gebruik voor IUPR toe in een passend aantal willekeurig bepaalde gevallen. „In een passend aantal willekeurig bepaalde gevallen” wil zeggen dat deze maatregel een afschrikkingseffect heeft op niet-naleving van de voorschriften van punt 3 van deze bijlage of op het verstrekken van gemanipuleerde, valse of niet-representatieve gegevens voor de controle. Als geen bijzondere omstandigheden gelden en geen bijzondere omstandigheden door de typegoedkeuringsinstanties kunnen worden aangetoond, wordt de aselecte toepassing van de controle van de conformiteit tijdens het gebruik op 5 % van de OBD-families waarvoor typegoedkeuring is verleend, toereikend geacht voor de naleving van dit voorschrift. Daartoe kunnen de typegoedkeuringsinstanties regelingen treffen met de fabrikant om dubbele tests van een bepaalde OBD-familie te beperken, zolang deze regelingen geen afbreuk doen aan het afschrikkingseffect van de controle van de conformiteit tijdens het gebruik door de typegoedkeuringsinstantie zelf op niet-naleving van de voorschriften van punt 3 van deze bijlage. Gegevens die in het kader van monitoringtestprogramma’s door de lidstaten zijn verzameld, mogen voor de controles van de conformiteit tijdens het gebruik worden aangewend. Op verzoek verstrekken de typegoedkeuringsinstanties de Commissie en andere typegoedkeuringsinstanties gegevens over de uitgevoerde controles en aselecte controles van de conformiteit tijdens het gebruik, inclusief over de toegepaste methoden om te bepalen in welke gevallen de aselecte controle van de conformiteit tijdens het gebruik wordt uitgevoerd.
1.1.3. Niet-naleving van de voorschriften van bijlage 11, aanhangsel 1, punt 7.1.6, bij VN/ECE-Reglement nr. 83, vastgesteld door in punt 1.1.2 van dit aanhangsel of in bijlage 11, aanhangsel 1, punt 7.1.9, van VN/ECE-Reglement nr. 83 beschreven tests, wordt beschouwd als inbreuk waarvoor de in artikel 13 van Verordening (EG) nr. 715/2007 vermelde sancties worden opgelegd. Dit belet niet dat dergelijke sancties ook kunnen worden getroffen bij andere inbreuken op andere bepalingen van Verordening (EG) nr. 715/2007 of van deze verordening, waarin niet uitdrukkelijk naar artikel 13 van Verordening (EG) nr. 715/2007 wordt verwezen.
1.1.4. Bijlage 11, aanhangsel 1, punt 7.6.1, bij VN/ECE-Reglement nr. 83 wordt vervangen door:
„7.6.1.
Het OBD-systeem maakt overeenkomstig de in punt 6.5.3.2, onder a), van bijlage C5 bij VN-Reglement nr. 154 melding van het aantal ontstekingscycli en de algemene noemer, alsook van de afzonderlijke tellers en noemers voor de volgende bewakingsfuncties, als die overeenkomstig deze bijlage op het voertuig aanwezig moeten zijn:
a)
katalysatoren (afzonderlijke melding voor elke cilinderrij);
```

### eu-regulation-2017-1151 p-34d2528ee7e90f7e4eaf6c74 (context by lk-c3a9c1b2-6d3e-4a81-91bb-6029c3cfba06)

```text
Gedaan te [......................... (plaats)]
Op [........................ (datum)]
[…].........................................................[…]
..………………………………………
(Stempel en handtekening van de vertegenwoordiger van de fabrikant)
Bijlage:
—
Lijst van voertuigtypen waarop dit certificaat betrekking heeft.
—
Lijst van aangegeven maximale RDE-waarden voor elk voertuigtype uitgedrukt als mg/km of deeltjesaantallen/km, naargelang van het geval.
▼B
BIJLAGE IV
EMISSIEGEGEVENS DIE BIJ DE TYPEGOEDKEURING VEREIST ZIJN IN VERBAND MET DE TECHNISCHE KEURING VAN VOERTUIGEN
Aanhangsel 1
METEN VAN DE KOOLMONOXIDE-EMISSIE BIJ STATIONAIR DRAAIEN VAN DE MOTOR
(TEST VAN TYPE 2)
1. INLEIDING
1.1. Dit aanhangsel geeft een beschrijving van de procedure voor de test van type 2, waarbij de koolmonoxide-emissies bij (normaal en hoog) stationair draaien van de motor worden gemeten.
2. ALGEMENE VOORSCHRIFTEN
2.1. De algemene voorschriften zijn die van punt 5.3.2 en van de punten 5.3.7.1 tot en met 5.3.7.6 van VN/ECE-Reglement nr. 83, met de in punt 2.2 beschreven uitzondering.
```

### eu-regulation-2017-1151 p-ae808f1859dd69fc30cf91c9 (cited by lk-c3a9c1b2-6d3e-4a81-91bb-6029c3cfba06)

```text
2.2. De in punt 5.3.7.5 van VN/ECE-Reglement nr. 83 vermelde tabel wordt gelezen als de tabel voor de test van type 2 in bijlage I, aanhangsel 4, addendum, punt 2.1, bij deze verordening.
3. TECHNISCHE VOORSCHRIFTEN
3.1. De technische voorschriften zijn die van bijlage 5 bij VN/ECE-Reglement nr. 83, met de in de punten 3.2 en 3.3 beschreven uitzonderingen.
3.2. De in punt 2.1 van bijlage 5 bij VN/ECE-Reglement nr. 83 vermelde specificaties voor referentiebrandstoffen worden gelezen als een verwijzing naar de overeenkomstige referentiebrandstofspecificaties in bijlage IX bij deze verordening.
3.3. De verwijzing naar de test van type I in punt 2.2.1 van bijlage 5 bij VN/ECE-Reglement nr. 83 wordt gelezen als een verwijzing naar de test van type 1 in bijlage XXI bij deze verordening.
Aanhangsel 2
METING VAN DE ROOKOPACITEIT
1. INLEIDING
1.1. In dit aanhangsel worden de voorschriften voor het meten van de opaciteit van uitlaatemissies beschreven.
2. SYMBOOL VAN DE GECORRIGEERDE ABSORPTIECOËFFICIËNT
2.1. Op elk voertuig dat in conformiteit is met een voertuigtype waarop deze test van toepassing is, wordt een symbool van de gecorrigeerde absorptiecoëfficiënt aangebracht. Het symbool is een rechthoek met daarin de in m–1 uitgedrukte gecorrigeerde absorptiecoëfficiënt die ten tijde van de goedkeuring is verkregen bij de vrije acceleratietest. De testmethode is beschreven in punt 4.
2.2. Het symbool moet goed leesbaar en onuitwisbaar zijn. Het moet op een opvallende en gemakkelijk toegankelijke plaats worden aangebracht, zoals gespecificeerd in het addendum bij het typegoedkeuringscertificaat in aanhangsel 4 van bijlage I.
2.3. Figuur IV.2.1 geeft een voorbeeld van het symbool.
Figuur IV.2.1
Bovenstaand symbool geeft aan dat de gecorrigeerde absorptiecoëfficiënt 1,30 m-1 bedraagt.
3. SPECIFICATIES EN TESTS
3.1. De specificaties en tests zijn die van deel III, punt 24, van VN/ECE-Reglement nr. 24 ( 30 ), met de in punt 3.2 beschreven uitzondering.
3.2. De verwijzing naar bijlage 2 in punt 24.1 van VN/ECE-Reglement nr. 24 wordt gelezen als een verwijzing naar aanhangsel 4 van bijlage I bij deze verordening.
4. TECHNISCHE VOORSCHRIFTEN
4.1.
```

### eu-regulation-2017-1151 p-e48f2a53b22ae8e96fd43db2 (context by lk-c3a9c1b2-6d3e-4a81-91bb-6029c3cfba06)

```text
De technische voorschriften zijn die van de bijlagen 4, 5, 7, 8, 9 en 10 bij VN/ECE-Reglement nr. 24, met de in de punten 4.2, 4.3 en 4.4 beschreven uitzonderingen.
4.2.
Test bij constante motortoerentallen volgens de volle belastingcurve
4.2.1. De verwijzingen naar bijlage 1 in punt 3.1 van bijlage 4 bij VN/ECE-Reglement nr. 24 worden gelezen als verwijzingen naar aanhangsel 3 van bijlage I bij deze verordening.
4.2.2. De referentiebrandstof in punt 3.2 van bijlage 4 bij VN/ECE-Reglement nr. 24 wordt gelezen als een verwijzing naar de referentiebrandstof in bijlage IX bij deze verordening die geschikt is voor de emissiegrenswaarden op basis waarvan typegoedkeuring voor het voertuig wordt verleend.
4.3.
Test bij vrije acceleratie
4.3.1. De verwijzingen naar tabel 2 van bijlage 2 in punt 2.2 van bijlage 5 bij VN/ECE-Reglement nr. 24 worden gelezen als verwijzingen naar de tabel van bijlage I, aanhangsel 4, punt 2.4.2.1, bij deze verordening.
4.3.2. De verwijzingen naar punt 7.3 van bijlage 1 in punt 2.3 van bijlage 5 bij VN/ECE-Reglement nr. 24 worden gelezen als verwijzingen naar aanhangsel 3 van bijlage I bij deze verordening.
4.4.
„ECE”-methode om het nettovermogen van compressieontstekingsmotoren te bepalen
4.4.1. De verwijzingen in punt 7 van bijlage 10 bij VN/ECE-Reglement nr. 24 naar het „aanhangsel van deze bijlage” en in de punten 7 en 8 van bijlage 10 bij VN/ECE-Reglement nr. 24 naar „bijlage 1” worden gelezen als verwijzingen naar aanhangsel 3 van bijlage I bij deze verordening.
BIJLAGE V
CONTROLE VAN DE EMISSES VAN CARTERGASSEN
(TEST VAN TYPE 3)
1. INLEIDING
1.1. In deze bijlage wordt de procedure voor de test van type 3 ter controle van de cartergasemissies beschreven, zoals beschreven in punt 5.3.3 van VN/ECE-Reglement nr. 83.
2. ALGEMENE VOORSCHRIFTEN
2.1. De algemene voorschriften voor het uitvoeren van de test van type 3 zijn die van de punten 1 en 2 van bijlage 6 bij VN/ECE-Reglement nr. 83, met de in de punten 2.2 en 2.3 beschreven uitzonderingen.
2.2. De verwijzing naar de test van type I in punt 2.1 van bijlage 6 bij VN/ECE-Reglement nr. 83 wordt gelezen als een verwijzing naar de test van type 1 in bijlage XXI bij deze verordening.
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

