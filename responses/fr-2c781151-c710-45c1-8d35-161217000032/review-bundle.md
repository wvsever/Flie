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
  "seconds": 8.9,
  "detail": "run by the remote factory executor at 84cf77dfe8ae100efb9d94d78d69e666cd0df68c"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 3.4,
  "detail": "run by the remote factory executor at 84cf77dfe8ae100efb9d94d78d69e666cd0df68c"
 }
]
```

## lk-46c1ed85-1f24-4d86-bc77-8a3956b40001

- inputSha256: `ca06220852a3f384ad7780295a7bd9cc34120f981a87aab59246c020db05a8c1`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-23e7bfb06d634ff95ab90446 (context), eu-regulation-2017-1151/p-27041a101d93c7125b40712c (cited), eu-regulation-2017-1151/p-b0b211edf11ac3b553b17b7f (context)

```json
{"schemaVersion":"1.1.0","id":"lk-46c1ed85-1f24-4d86-bc77-8a3956b40001","kind":"obligation","title":"Completed vehicle conformity certificate information","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-27041a101d93c7125b40712c","quote":"De fabrikant van het voltooide voertuig neemt de informatie van de voltooide voertuigen op in het conformiteitscertificaat en voegt de informatie van de basisvoertuigen daaraan toe overeenkomstig Uitvoeringsverordening (EU) 2020/683 van de Commissie."}],"actor":{"text":"Completed vehicle manufacturer","evidenceIds":["e1"]},"action":{"text":"Include information about the completed vehicle and add base vehicle information in the certificate of conformity under Implementing Regulation 2020/683.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidation of 13 August 2026. Technical approval, test and certificate provisions, not direct routine construction fleet-operator obligations. Verify authentic current law, applicability, referenced standards and transitional provisions.","Unreviewed research; no effective period established. Empty claim arrays are not proof of no conditions or exceptions."]}
```

## lk-46c1ed85-1f24-4d86-bc77-8a3956b40004

- inputSha256: `32e5f67109b0d262d4ef2f3d819c2e7031de2a3a428cc6959626bfe25f18c7b2`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-a9efea54666956fb8c6b9209 (context), eu-regulation-2017-1151/p-1f59aca1c21bd0362cb4be44 (cited), eu-regulation-2017-1151/p-a698c292dce0e1dfb65fb3ab (context)

```json
{"schemaVersion":"1.1.0","id":"lk-46c1ed85-1f24-4d86-bc77-8a3956b40004","kind":"obligation","title":"Electronic control performance data in approval information document","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-1f59aca1c21bd0362cb4be44","quote":"Indien de systemen, onderdelen of technische eenheden elektronisch gestuurde functies hebben, moeten gegevens over de prestaties worden verstrekt."}],"actor":{"text":"Applicant preparing the specified replacement-device approval information document","evidenceIds":["e1"]},"action":{"text":"Supply performance data if systems, components or technical units have electronically controlled functions.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidation of 13 August 2026. Technical approval, test and certificate provisions, not direct routine construction fleet-operator obligations. Verify authentic current law, applicability, referenced standards and transitional provisions.","Unreviewed research; no effective period established. Empty claim arrays are not proof of no conditions or exceptions."]}
```

## lk-46c1ed85-1f24-4d86-bc77-8a3956b40007

- inputSha256: `3bcbc3ff8869b6ceb40252c4b4b506120d6d3f193e85efa51ae68e7d036ea9e5`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-3c0a101cbb68d57e2ce81900 (context), eu-regulation-2017-1151/p-a76b9db94bcd5efaf4a486c4 (cited), eu-regulation-2017-1151/p-5c991b4582a4976424b6ace9 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-46c1ed85-1f24-4d86-bc77-8a3956b40007","kind":"amendment","title":"Historical type approval test-results presentation","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-a76b9db94bcd5efaf4a486c4","quote":"Voor elk geval moet worden aangegeven op welke variant of uitvoering de informatie van toepassing is. Er mag niet meer dan één resultaat per uitvoering zijn."}],"actor":{"text":"EU legislature","evidenceIds":["e1"]},"action":{"text":"The amended test-results form requires identification of the applicable variant or version and normally no more than one result per version; a combination showing the worst case is allowed with the specified explanatory note.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidation of 13 August 2026. Technical approval, test and certificate provisions, not direct routine construction fleet-operator obligations. Verify authentic current law, applicability, referenced standards and transitional provisions.","Historical amendment to Directive 2007/46/EC. The adjoining text provides a worst-case combination exception; consult full amended form and current successor framework.","Unreviewed research; no effective period established. Empty claim arrays are not proof of no conditions or exceptions."]}
```

## lk-46c1ed85-1f24-4d86-bc77-8a3956b40009

- inputSha256: `f3b1e3d344cbed06b6e0928610daf775a7e6465b5b73f4fbb3639f73eebf55ae`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-e0680f19dc10094f7d8c9cf3 (context), eu-regulation-2017-1151/p-b119c307de0ac11ac3055c02 (cited), eu-regulation-2017-1151/p-876d7881f27bcde268c9783f (context)

```json
{"schemaVersion":"1.1.0","id":"lk-46c1ed85-1f24-4d86-bc77-8a3956b40009","kind":"reference","title":"Historical modelled value for type 1 test certificate field","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-b119c307de0ac11ac3055c02","quote":"Indien in plaats van de testcyclus van type 1 een modelleringsmethode wordt toegepast, moet hier de waarde worden vermeld die met de modelleringsmethode wordt verkregen."}],"actor":{"text":"Issuer of the specified certificate form","evidenceIds":["e1"]},"action":{"text":"Where the identified modelling method replaces the type 1 test cycle, state the value obtained by that method in the corresponding form field.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidation of 13 August 2026. Technical approval, test and certificate provisions, not direct routine construction fleet-operator obligations. Verify authentic current law, applicability, referenced standards and transitional provisions.","Form footnote; confirm the field, model, method and current certificate requirements.","Unreviewed research; no effective period established. Empty claim arrays are not proof of no conditions or exceptions."]}
```

## lk-46c1ed85-1f24-4d86-bc77-8a3956b4000a

- inputSha256: `19f593f777789002d6d21f1dfc6ee9e079093ec69cefd13de0b019f950a74f5c`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-d3b98d7957fcf0c6a2c990c0 (context), eu-regulation-2017-1151/p-7dd11fb98199544ee31f53f5 (cited), eu-regulation-2017-1151/p-c412dff04d99490236d2a679 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-46c1ed85-1f24-4d86-bc77-8a3956b4000a","kind":"obligation","title":"Euro VI gaseous fuel test tables","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-7dd11fb98199544ee31f53f5","quote":"Indien voor Euro VI motoren op cng of lpg met verschillende referentiebrandstoffen worden getest, moet voor elke geteste referentiebrandstof een nieuwe tabel worden opgesteld."}],"actor":{"text":"Issuer of the specified Euro VI test results form","evidenceIds":["e1"]},"action":{"text":"Where CNG or LPG engines are tested with different reference fuels, prepare a new table for each tested reference fuel.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidation of 13 August 2026. Technical approval, test and certificate provisions, not direct routine construction fleet-operator obligations. Verify authentic current law, applicability, referenced standards and transitional provisions.","Form footnote; verify applicable form and approval regime.","Unreviewed research; no effective period established. Empty claim arrays are not proof of no conditions or exceptions."]}
```

## lk-46c1ed85-1f24-4d86-bc77-8a3956b4000b

- inputSha256: `f413da1084a61d106966f05346c88582c7c508a74010774ad706bbd367f8752b`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-4a062a7ba855ae8872b3b0f9 (context), eu-regulation-2017-1151/p-d3b98d7957fcf0c6a2c990c0 (cited), eu-regulation-2017-1151/p-7dd11fb98199544ee31f53f5 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-46c1ed85-1f24-4d86-bc77-8a3956b4000b","kind":"obligation","title":"Bifuel vehicle test results form repetition","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-d3b98d7957fcf0c6a2c990c0","quote":"In het geval van bifuelvoertuigen moet de tabel worden herhaald voor de tweede brandstof."}],"actor":{"text":"Issuer of the specified bifuel vehicle test results form","evidenceIds":["e1"]},"action":{"text":"Repeat the table for the second fuel.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidation of 13 August 2026. Technical approval, test and certificate provisions, not direct routine construction fleet-operator obligations. Verify authentic current law, applicability, referenced standards and transitional provisions.","Unreviewed research; no effective period established. Empty claim arrays are not proof of no conditions or exceptions."]}
```

## lk-46c1ed85-1f24-4d86-bc77-8a3956b4000c

- inputSha256: `f37e75dde54086271487a0bad1dd91e1777ec429e3fd42bb8c254658c91ed8b9`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-7dd11fb98199544ee31f53f5 (context), eu-regulation-2017-1151/p-c412dff04d99490236d2a679 (cited), eu-regulation-2017-1151/p-fb21b8b26f473fb0072155f2 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-46c1ed85-1f24-4d86-bc77-8a3956b4000c","kind":"obligation","title":"Vehicle certificate traffic-side suitability","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-c412dff04d99490236d2a679","quote":"Aangeven of het voertuig geschikt is voor links- of rechtsrijdend verkeer of voor zowel links- als rechtsrijdend verkeer."}],"actor":{"text":"Issuer of the specified vehicle certificate form","evidenceIds":["e1"]},"action":{"text":"Indicate whether the vehicle is suitable for left-hand traffic, right-hand traffic or both.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidation of 13 August 2026. Technical approval, test and certificate provisions, not direct routine construction fleet-operator obligations. Verify authentic current law, applicability, referenced standards and transitional provisions.","Unreviewed research; no effective period established. Empty claim arrays are not proof of no conditions or exceptions."]}
```

## lk-46c1ed85-1f24-4d86-bc77-8a3956b4000d

- inputSha256: `147ccea92ad1febbb6dc97f6b8925df635d17fd3a7e65575bb5a2d0c66d730cc`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-c412dff04d99490236d2a679 (context), eu-regulation-2017-1151/p-fb21b8b26f473fb0072155f2 (cited)

```json
{"schemaVersion":"1.1.0","id":"lk-46c1ed85-1f24-4d86-bc77-8a3956b4000d","kind":"prohibition","title":"Certificate emissions limited to assessed values","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-fb21b8b26f473fb0072155f2","quote":"Uitsluitend emissies vermelden die overeenkomstig de toepasselijke regelgevingshandeling(en) zijn beoordeeld."}],"actor":{"text":"Issuer of the specified vehicle certificate form","evidenceIds":["e1"]},"action":{"text":"Only report emissions assessed under the applicable regulatory acts.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidation of 13 August 2026. Technical approval, test and certificate provisions, not direct routine construction fleet-operator obligations. Verify authentic current law, applicability, referenced standards and transitional provisions.","Unreviewed research; no effective period established. Empty claim arrays are not proof of no conditions or exceptions."]}
```

## lk-51a3a63c-fd07-47e3-a86b-5fa0056b8341

- inputSha256: `e2c7c0ce7bc5a9b8ed805bfb78e72a879396d64c015a551366edd190a5ecab15`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-e46ed52ae0447175b2697c84 (context), eu-regulation-2017-1151/p-61e3d994755ee3b92f9dd70b (cited), eu-regulation-2017-1151/p-c4c2788919a013277a8b0b03 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-51a3a63c-fd07-47e3-a86b-5fa0056b8341","kind":"reference","title":"Regulation 2017/1151 Annex I: modelled eco-innovation test value","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-61e3d994755ee3b92f9dd70b","quote":"Indien in plaats van de type 1-testcyclus een modelleringsmethode wordt toegepast, moet hier de waarde worden vermeld die met de modelleringsmethode wordt verkregen."}],"actor":{"text":"Actor preparing the type-approval certificate addendum.","evidenceIds":["e1"]},"action":{"text":"Record the value obtained from the modelling method in the relevant field when that method is used instead of the type 1 test cycle.","evidenceIds":["e1"]},"limitations":["Certificate addendum footnote 23. This is a reporting instruction, not independent permission to substitute modelling or an entitlement to emission savings.","Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."]}
```

## lk-6a1eae84-117c-4aeb-a773-3d507bf5000a

- inputSha256: `0f59b6b82221c03718960932687899de078dc0b79bb851d6e5297670939fafa1`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-337eb5919cb35780761ad1fc (context), eu-regulation-2017-1151/p-b28ab522e1210a240267f63e (cited), eu-regulation-2017-1151/p-561686d49d008b8382b8a1b9 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-6a1eae84-117c-4aeb-a773-3d507bf5000a","kind":"definition","title":"Vehicle certificate of conformity purpose","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-b28ab522e1210a240267f63e","quote":"Het certificaat van overeenstemming is een door de voertuigfabrikant afgegeven verklaring voor de koper dat het gekochte voertuig op het ogenblik van de productie aan de geldende wetgeving in de Europese Unie voldoet."},{"id":"e2","sourceId":"eu-regulation-2017-1151","passageId":"p-b28ab522e1210a240267f63e","quote":"Het certificaat van overeenstemming dient ook om de bevoegde instanties van de lidstaten in staat te stellen voertuigen te registreren zonder van de aanvrager aanvullende technische documentatie te moeten verlangen."}],"actor":{"text":"Vehicle manufacturer and certificate of conformity","evidenceIds":["e1","e2"]},"action":{"text":"The certificate is a manufacturer declaration to the buyer that the vehicle complied with applicable EU legislation at production; it also facilitates registration without additional technical documentation from the applicant.","evidenceIds":["e1","e2"]},"limitations":["Archived Dutch consolidation of 13 August 2026. Manufacturer, approval or testing provision, not a direct routine duty for a construction company operating a vehicle. Verify exact annex, authentic amendments, scope, referenced tables, procedures and transitional provisions.","Research only; no effective period established. Empty claim arrays are not proof of no conditions or exceptions."]}
```

## lk-6d51f4e6-bed6-4388-9352-4cbb4e4a4daa

- inputSha256: `96f75ff2e6e773374220389e773b853e15b945ff8c90a7db466d5687d76e3332`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-7cbb747e4758ec4ad9529ab1 (context), eu-regulation-2017-1151/p-b8003932cdd1624ac1a24c17 (cited), eu-regulation-2017-1151/p-56e0ac7efd0efa9893fb5a23 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-6d51f4e6-bed6-4388-9352-4cbb4e4a4daa","kind":"reference","title":"EU 2017/1151 type-approval addendum: repair information availability field","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-b8003932cdd1624ac1a24c17","quote":"Datum vanaf wanneer deze beschikbaar is (uiterlijk 6 maanden na de datum van typegoedkeuring):"}],"actor":{"text":"Actors completing the type-approval certificate addendum.","evidenceIds":["e1"]},"action":{"text":"Record the date repair and maintenance information becomes available.","evidenceIds":["e1"]},"timing":[{"text":"Template states at latest six months after type approval.","evidenceIds":["e1"]}],"limitations":["The cited wording is a form field, not by itself a complete substantive duty. Resolve the controlling article and current 2018/858 repair-information regime before treating it as enforceable.","Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."]}
```

## lk-6e9a43c2-67f1-46f2-a4d8-918f65ad000f

- inputSha256: `0df52e9dc0f6043257c8cb504c1fef265d28acc8bc3f9dbb68b4e43f086276ce`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-b28ab522e1210a240267f63e (context), eu-regulation-2017-1151/p-561686d49d008b8382b8a1b9 (cited), eu-regulation-2017-1151/p-a7edc85a94782de6a0bd8808 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-6e9a43c2-67f1-46f2-a4d8-918f65ad000f","kind":"obligation","title":"Certificate conformity paper format","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-561686d49d008b8382b8a1b9","quote":"Het certificaat van overeenstemming heeft maximaal formaat A4 (210 × 297 mm) of wordt tot formaat A4 gevouwen."}],"actor":{"text":"Vehicle certificate of conformity issuer","evidenceIds":["e1"]},"action":{"text":"Use a document no larger than A4 or fold it to A4 size.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidation of 13 August 2026. Technical approval, test, calibration or certificate provisions, not a direct routine duty for construction-company fleet operators. Verify authentic current law, applicable vehicle categories, precise annex, referenced standards and transitional provisions.","Unreviewed research; no effective period established. Empty claim arrays are not proof of no conditions or exceptions."]}
```

## lk-6e9a43c2-67f1-46f2-a4d8-918f65ad0010

- inputSha256: `e06d7066dfdc3a8a0148f082dec08a49fd2725228f8b673972912d51851ae296`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-b28ab522e1210a240267f63e (context), eu-regulation-2017-1151/p-561686d49d008b8382b8a1b9 (cited), eu-regulation-2017-1151/p-a7edc85a94782de6a0bd8808 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-6e9a43c2-67f1-46f2-a4d8-918f65ad0010","kind":"definition","title":"Complete vehicle certificate model A","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-561686d49d008b8382b8a1b9","quote":"Model A van het certificaat van overeenstemming (compleet voertuig) dient voor voertuigen die op de weg mogen worden gebruikt zonder een aanvullende goedkeuringsfase te moeten doorlopen."}],"actor":{"text":"Vehicle certificate of conformity issuer","evidenceIds":["e1"]},"action":{"text":"Use Model A for complete vehicles which may be used on the road without another approval stage.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidation of 13 August 2026. Technical approval, test, calibration or certificate provisions, not a direct routine duty for construction-company fleet operators. Verify authentic current law, applicable vehicle categories, precise annex, referenced standards and transitional provisions.","Unreviewed research; no effective period established. Empty claim arrays are not proof of no conditions or exceptions."]}
```

## lk-6e9a43c2-67f1-46f2-a4d8-918f65ad0011

- inputSha256: `fccabd0212bf15ea73280215971682e2c4bd30d72640f5995bac5baff8e613de`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-b28ab522e1210a240267f63e (context), eu-regulation-2017-1151/p-561686d49d008b8382b8a1b9 (cited), eu-regulation-2017-1151/p-a7edc85a94782de6a0bd8808 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-6e9a43c2-67f1-46f2-a4d8-918f65ad0011","kind":"definition","title":"Completed vehicle certificate model B","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-561686d49d008b8382b8a1b9","quote":"Model B van het certificaat van overeenstemming (voltooide voertuigen) dient voor voertuigen die een aanvullende goedkeuringsfase hebben doorlopen."}],"actor":{"text":"Vehicle certificate of conformity issuer","evidenceIds":["e1"]},"action":{"text":"Use Model B for completed vehicles that have undergone an additional approval stage.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidation of 13 August 2026. Technical approval, test, calibration or certificate provisions, not a direct routine duty for construction-company fleet operators. Verify authentic current law, applicable vehicle categories, precise annex, referenced standards and transitional provisions.","Unreviewed research; no effective period established. Empty claim arrays are not proof of no conditions or exceptions."]}
```

## lk-91d405dc-19ac-4f2d-98a3-08bbd1bc0006

- inputSha256: `a7e8a19fe71dd3d8c7cfbb12c93d14425420aeef3a5a2701fc074877df5f30bc`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-31835b31c2d24372781639aa (context), eu-regulation-2017-1151/p-65a8e7a042711a3a8653d275 (cited), eu-regulation-2017-1151/p-94df148a264888382ffe5d09 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-91d405dc-19ac-4f2d-98a3-08bbd1bc0006","kind":"obligation","title":"Regulation 2017/1151 Annex I: type-approval certificate cross-references","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-65a8e7a042711a3a8653d275","quote":"Bij het invullen van het typegoedkeuringscertificaat moeten kruisverwijzingen naar informatie in het testrapport of inlichtingenformulier worden vermeden."}],"actor":{"text":"Actor completing the type-approval certificate.","evidenceIds":["e1"]},"action":{"text":"Avoid cross-references to information in the test report or information document when completing the certificate.","evidenceIds":["e1"]},"limitations":["Annex I certificate addendum instruction. Does not remove the need for supporting documents or create an owner-level record duty.","Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."]}
```

## lk-91d405dc-19ac-4f2d-98a3-08bbd1bc0007

- inputSha256: `40084c7129c06f43a2580547b56a5b66e2e23d5f5def0aecb090c01f8b4eed46`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-0cf103fcb59cb95f38a38634 (context), eu-regulation-2017-1151/p-bfa6c2c3f1055c37348df174 (cited), eu-regulation-2017-1151/p-93f41c12e2d591683208fbba (context)

```json
{"schemaVersion":"1.1.0","id":"lk-91d405dc-19ac-4f2d-98a3-08bbd1bc0007","kind":"obligation","title":"Regulation 2017/1151 Annex I: bifuel type 1 certificate table","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-bfa6c2c3f1055c37348df174","quote":"Bij bifuelvoertuigen moet de tabel met betrekking tot de test van type 1 worden herhaald voor de tweede brandstof."}],"actor":{"text":"Actor completing the type-approval certificate addendum for a bifuel vehicle.","evidenceIds":["e1"]},"action":{"text":"Repeat the type 1 test table for the second fuel.","evidenceIds":["e1"]},"limitations":["Annex I certificate addendum point 2.1.1. Additional rules apply to flexfuel vehicles and gas reference fuels; check the operative test requirements separately.","Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."]}
```

## lk-91d405dc-19ac-4f2d-98a3-08bbd1bc0008

- inputSha256: `a167a18b3c5de33161bc36d53cfebd8aa95886a68320b524bcf825c146a3e34c`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-5d8cbe874b4721a84c3e2e1b (context), eu-regulation-2017-1151/p-7cbb747e4758ec4ad9529ab1 (cited), eu-regulation-2017-1151/p-b8003932cdd1624ac1a24c17 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-91d405dc-19ac-4f2d-98a3-08bbd1bc0008","kind":"reference","title":"Regulation 2017/1151 Annex I: consumption measuring instrument certificate field","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-7cbb747e4758ec4ad9529ab1","quote":"Instrument voor de meting van het brandstof- en/of elektriciteitsverbruik: ja/niet van toepassing"}],"actor":{"text":"Actor completing the relevant type-approval certificate addendum.","evidenceIds":["e1"]},"action":{"text":"Record the applicability or presence of the fuel or electricity consumption measuring instrument in the prescribed field.","evidenceIds":["e1"]},"limitations":["Annex I certificate addendum point 2.5.5. Field reference only; Article 4bis and other operative provisions determine required instrumentation. Not a fleet retrofit rule.","Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### eu-regulation-2017-1151 p-23e7bfb06d634ff95ab90446 (context by lk-46c1ed85-1f24-4d86-bc77-8a3956b40001)

```text
„Tellers en noemers voor specifieke bewakingsfuncties van onderdelen of systemen die voortdurend controleren op kortsluiting of open stroomkringen zijn vrijgesteld van rapportage.
In deze context betekent „voortdurend” dat de bewaking altijd is ingeschakeld en dat de bemonsteringsfrequentie van het voor de bewaking gebruikte signaal niet minder dan twee monsters per seconde mag bedragen, en dat de aan- of afwezigheid van de voor de bewaking relevante fout binnen 15 seconden moet zijn vastgesteld.
Indien de bemonstering van een computerinputonderdeel voor controledoeleinden minder frequent is, kan het signaal van het onderdeel in plaats daarvan bij elke bemonstering worden beoordeeld.
Een outputcomponent/-systeem hoeft niet te worden geactiveerd om enkel en alleen die outputcomponent of dat outputsysteem te bewaken.”.
▼B
BIJLAGE XII
▼M3
TYPEGOEDKEURING VAN VOERTUIGEN UITGERUST MET ECO-INNOVATIES EN BEPALING VAN DE CO2-EMISSIES EN HET BRANDSTOFVERBRUIK VAN VOERTUIGEN DIE VOOR MEERFASENTYPEGOEDKEURING OF INDIVIDUELE GOEDKEURING VAN EEN VOERTUIG TER BESCHIKKING WORDEN GESTELD
▼B
1. TYPEGOEDKEURING VAN VOERTUIGEN UITGERUST MET ECO-INNOVATIES
1.1. Een fabrikant die de CO2-emissiebesparingen die uit een of meer in een voertuig ingebouwde eco-innovaties voortvloeien, wenst te gebruiken om in aanmerking te komen voor een verlaging van zijn gemiddelde specifieke CO2-emissies, dient overeenkomstig artikel 11, lid 1, van Uitvoeringsverordening (EU) nr. 725/2011 voor voertuigen van categorie M1 of overeenkomstig artikel 11, lid 1, van Uitvoeringsverordening (EU) nr. 427/2014 voor voertuigen van categorie N1 bij een goedkeuringsinstantie een aanvraag voor een EG-typegoedkeuringscertificaat in voor het voertuig dat met de eco-innovatie is uitgerust.
1.2. De CO2-emissiebesparingen van het met een eco-innovatie uitgeruste voertuig worden met het oog op de typegoedkeuring bepaald aan de hand van de procedure en testmethode die overeenkomstig artikel 10 van Uitvoeringsverordening (EU) nr. 725/2011 voor voertuigen van categorie M1 of overeenkomstig artikel 10 van Uitvoeringsverordening (EU) nr. 427/2014 voor voertuigen van categorie N1 worden vermeld in het besluit van de Commissie tot goedkeuring van de eco-innovatie.
1.3. De uitvoering van de nodige tests voor het bepalen van de uit de eco-innovaties voortvloeiende CO2-emissiebesparingen laat onverlet dat moet worden aangetoond dat de eco-innovaties voldoen aan de technische voorschriften van Richtlijn 2007/46/EG, indien van toepassing.
▼M3 —————
▼M5
2. BEPALING VAN DE CO2-EMISSIES EN HET BRANDSTOFVERBRUIK VAN VOERTUIGEN DIE VOOR MEERFASENTYPEGOEDKEURING OF INDIVIDUELE GOEDKEURING VAN EEN VOERTUIG TER BESCHIKKING WORDEN GESTELD
2.1. Voor het bepalen van de CO2-emissies en het brandstofverbruik van een voertuig dat voor meerfasentypegoedkeuring zoals gedefinieerd in artikel 3, punt 8, van Verordening (EU) 2018/858 ter beschikking wordt gesteld, zijn de procedures van bijlage XXI van toepassing. Naar keuze van de fabrikant en ongeacht de technisch toelaatbare maximummassa in beladen toestand kan het alternatief van de punten 2.2 tot en met 2.6 evenwel worden gebruikt indien het basisvoertuig incompleet is.
2.2. Er wordt een wegbelastingmatrixfamilie, als gedefinieerd in punt 6.3.4. van VN-Reglement nr. 154, opgericht op basis van de parameters van een representatief meerfasenvoertuig overeenkomstig punt 4.2.1.4 van bijlage B4 bij VN-Reglement nr. 154.
2.3. De fabrikant van het basisvoertuig berekent de wegbelastingcoëfficiënten van voertuigen HM en LM van een wegbelastingmatrixfamilie zoals vastgesteld in punt 5 van bijlage B4 bij VN-Reglement nr. 154, en bepaalt de CO2-emissie en het brandstofverbruik van beide voertuigen in een test van type 1. De fabrikant van het basisvoertuig stelt een berekeningsinstrument ter beschikking om op basis van de parameters van voltooide voertuigen het definitieve brandstofverbruik en de CO2-waarden zoals vastgesteld in bijlage B7 bij VN-Reglement nr. 154 vast te stellen.
2.4. De berekening van de wegbelasting en rijweerstand voor een individueel meerfasenvoertuig wordt verricht overeenkomstig punt 5.1 van bijlage B4 bij VN-Reglement nr. 154.
```

### eu-regulation-2017-1151 p-27041a101d93c7125b40712c (cited by lk-46c1ed85-1f24-4d86-bc77-8a3956b40001)

```text
2.5. De definitieve waarden voor brandstofverbruik en CO2 moeten worden berekend door de fabrikant van de laatste fase, op basis van de parameters van het voltooide voertuig zoals vastgesteld in punt 3.2.4 van bijlage B7 bij VN-Reglement nr. 154 en met gebruikmaking van het door de fabrikant van het basisvoertuig geleverde instrument.
2.6. De fabrikant van het voltooide voertuig neemt de informatie van de voltooide voertuigen op in het conformiteitscertificaat en voegt de informatie van de basisvoertuigen daaraan toe overeenkomstig Uitvoeringsverordening (EU) 2020/683 van de Commissie.
2.7. Bij meerfasenvoertuigen die voor individuele goedkeuring ter beschikking worden gesteld, bevat het individuele goedkeuringscertificaat de volgende informatie:
a)
de CO2-emissies, gemeten volgens de in de punten 2.1 tot en met 2.6 beschreven methode;
b)
de massa van het voltooide voertuig in rijklare toestand;
c)
de identificatiecode volgens het type, de variant en de uitvoering van het basisvoertuig;
d)
het typegoedkeuringsnummer van het basisvoertuig, inclusief het uitbreidingsnummer;
e)
de naam en het adres van de fabrikant van het basisvoertuig;
f)
de massa van het basisvoertuig in rijklare toestand.
2.8. Bij meerfasentypegoedkeuringen of individuele goedkeuringen van een voertuig waarbij het basisvoertuig een compleet voertuig is met een geldig conformiteitscertificaat, raadpleegt de fabrikant van de laatste fase de fabrikant van het basisvoertuig voor het vaststellen van de nieuwe CO2-waarde overeenkomstig de CO2-interpolatie door middel van de juiste gegevens van het voltooide voertuig, of berekent hij de nieuwe CO2-waarde op basis van de parameters van het voltooide voertuig zoals aangegeven in punt 3.2.4 van bijlage B7 bij VN-Reglement nr. 154, en met het in punt 2.3 gemelde instrument dat de fabrikant van het basisvoertuig heeft verstrekt. Indien het instrument niet beschikbaar is of de CO2-interpolatie niet mogelijk is, wordt de CO2-waarde van voertuig High van het basisvoertuig gebruikt, met instemming van de typegoedkeuringsinstantie.
▼B
BIJLAGE XIII
EG-TYPEGOEDKEURING VAN VERVANGINGSVOORZIENINGEN VOOR VERONTREINIGINGSBEHEERSING ALS TECHNISCHE EENHEID
1. INLEIDING
```

### eu-regulation-2017-1151 p-b0b211edf11ac3b553b17b7f (context by lk-46c1ed85-1f24-4d86-bc77-8a3956b40001)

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

### eu-regulation-2017-1151 p-a9efea54666956fb8c6b9209 (context by lk-46c1ed85-1f24-4d86-bc77-8a3956b40004)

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

### eu-regulation-2017-1151 p-1f59aca1c21bd0362cb4be44 (cited by lk-46c1ed85-1f24-4d86-bc77-8a3956b40004)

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

### eu-regulation-2017-1151 p-a698c292dce0e1dfb65fb3ab (context by lk-46c1ed85-1f24-4d86-bc77-8a3956b40004)

```text
EG-TYPEGOEDKEURINGSCERTIFICAAT
Stempel van de instantie
Mededeling betreffende de:
—
EG-typegoedkeuring ( 32 ), …,
—
uitbreiding van de EG-typegoedkeuring ( 33 ), …,
—
weigering van de EG-typegoedkeuring ( 34 ), …
—
intrekking van de EG-typegoedkeuring ( 35 ), …,
van een type onderdeel/technische eenheid ( 36 )
krachtens Verordening (EG) nr. 715/2007, zoals uitgevoerd bij Verordening (EU) 2017/1151.
Verordening (EG) nr. 715/2007 of Verordening (EU) 2017/1151, laatstelijk gewijzigd bij …
EG-typegoedkeuringsnummer: …
Reden voor de uitbreiding: …
DEEL I
0.1. Merk (handelsnaam van de fabrikant): …
0.2. Soort: …
0.3. Middel tot identificatie van het type, indien aangegeven op het onderdeel/de technische eenheid ( 37 ): …
```

### eu-regulation-2017-1151 p-3c0a101cbb68d57e2ce81900 (context by lk-46c1ed85-1f24-4d86-bc77-8a3956b40007)

```text
m)
punt 3.4 wordt vervangen door:
„3.4. Combinaties van aandrijvingsenergieomzetters”;
n)
de punten 3.5.4 tot en met 3.5.5.6 worden geschrapt;
o)
punt 4.6 wordt vervangen door:
„4.6. Overbrengingsverhoudingen
Versnelling
Verhoudingen in de versnellingsbak (verhoudingen tussen omwentelingen van de motor en omwentelingen van de uitgaande as van de versnellingsbak)
Eindoverbrengingsverhouding(en) (verhouding tussen omwentelingen van de uitgaande as van de versnellingsbak en omwentelingen van de aangedreven wielen)
Totale verhouding
Maximum voor CVT
1
2
3
…
Minimum voor CVT
Achteruit”;
p)
```

### eu-regulation-2017-1151 p-a76b9db94bcd5efaf4a486c4 (cited by lk-46c1ed85-1f24-4d86-bc77-8a3956b40007)

```text
punt 6.6.1 wordt vervangen door:
„6.6.1. Band/wielcombinatie(s)”;
q)
punt 9.1 wordt vervangen door:
„9.1. Type carrosserie met gebruikmaking van de in deel C van bijlage II bij Richtlijn 2007/46/EG gedefinieerde codes: …”;
Wijzigingen van bijlage VIII bij Richtlijn 2007/46/EG
4) Bijlage VIII bij Richtlijn 2007/46/EG wordt als volgt gewijzigd:
„BIJLAGE VIII
TESTRESULTATEN
(Dit blad moet door de typegoedkeuringsinstantie worden ingevuld en bij het EG-typegoedkeuringscertificaat van het voertuig worden gevoegd.)
Voor elk geval moet worden aangegeven op welke variant of uitvoering de informatie van toepassing is. Er mag niet meer dan één resultaat per uitvoering zijn. Een combinatie van verschillende resultaten per uitvoering waarbij het ongunstigste geval wordt aangegeven, is echter toegestaan. In het laatste geval komt in een opmerking te staan dat voor punten met een sterretje (*) alleen resultaten voor het ongunstigste geval worden vermeld.
1. Resultaten van de geluidsniveautests
Nummer van de basisregelgevingshandeling en de recentste wijzigingsregelgeving die op de goedkeuring van toepassing zijn. Indien een regelgeving twee of meer uitvoeringsfasen heeft, ook de desbetreffende fase vermelden: …
Variant/uitvoering:
…
…
…
Rijdend (dB(A)/E):
…
…
```

### eu-regulation-2017-1151 p-5c991b4582a4976424b6ace9 (context by lk-46c1ed85-1f24-4d86-bc77-8a3956b40007)

```text
…
Stationair draaiend (dB(A)/E):
…
…
…
bij (min—1):
…
…
…
2. Resultaten van de uitlaatemissietests
2.1. Emissies van motorvoertuigen getest volgens de procedure voor lichte bedrijfsvoertuigen
Nummer van de recentste wijzigingsregelgeving die op de goedkeuring van toepassing is. Indien de regelgeving twee of meer uitvoeringsfasen heeft, ook de desbetreffende fase vermelden: …
Brandstof(fen) ( 39 ): … (diesel, benzine, lpg, aardgas, bifuel: benzine/aardgas, lpg, aardgas/biomethaan, flexfuel: bezine/ethanol, …)
2.1.1. Test van type 1 ( 40 ), ( 41 ) (voertuigemissies in de testcyclus na een koude start)
Gemiddelde waarden NEDC, hoogste waarden WLTP
Variant/uitvoering:
…
…
…
CO (mg/km)
```

### eu-regulation-2017-1151 p-e0680f19dc10094f7d8c9cf3 (context by lk-46c1ed85-1f24-4d86-bc77-8a3956b40009)

```text
…
…
…
…
…
…
…
…
…
…
…
…
…
…
…
…
…
…
…
…
```

### eu-regulation-2017-1151 p-b119c307de0ac11ac3055c02 (cited by lk-46c1ed85-1f24-4d86-bc77-8a3956b40009)

```text
…
…
…
…
…
Totale CO2-emissiebesparing tijdens de NEDC (g/km) (4)
…
(1)
(h4) Nummer van het besluit van de Commissie tot goedkeuring van de eco-innovatie.
(2)
(h5) Toegekend in het besluit van de Commissie tot goedkeuring van de eco-innovatie.
(3)
(h6) Indien in plaats van de testcyclus van type 1 een modelleringsmethode wordt toegepast, moet hier de waarde worden vermeld die met de modelleringsmethode wordt verkregen.
(4)
(h7) Totaal van de CO2-emissiebesparingen van elke afzonderlijke eco-innovatie op type I overeenkomstig VN/ECE-Reglement nr. 83.
Krachtens bijlage XXI bij Verordening (EU) 2017/AAA (indien1151 van toepassing)
Variant/uitvoering: …
Besluit tot goedkeuring van de eco-innovatie (1)
Code van de eco-innovatie (2)
Cyclus van type 1/I (NEDC/WLTP)
```

### eu-regulation-2017-1151 p-876d7881f27bcde268c9783f (context by lk-46c1ed85-1f24-4d86-bc77-8a3956b40009)

```text
1. CO2-emissies van het basisvoertuig (g/km)
2. CO2-emissies van het eco-innovatievoertuig (g/km)
3. CO2-emissies van het basisvoertuig in een testcyclus van type 1 (3)
4. CO2-emissies van het eco-innovatievoertuig in een testcyclus van type 1
5. Gebruiksfactor (UF), d.w.z. het tijdsaandeel van het gebruik van de technologie onder normale omstandigheden
CO2-emissiebesparing ((1 – 2) – (3 – 4)) * 5
xxx/201x
…
…
…
…
…
…
…
…
…
…
…
…
…
```

### eu-regulation-2017-1151 p-d3b98d7957fcf0c6a2c990c0 (cited by lk-46c1ed85-1f24-4d86-bc77-8a3956b4000a, lk-46c1ed85-1f24-4d86-bc77-8a3956b4000b)

```text
( 27 ) Te vinden op CIRCABC-link: https://circabc.europa.eu/ui/group/f4243c55-615c-4b70-a4c8-1254b5eebf61/library/a0be83ba-89bd-4499-8189-2696362d2f72?p=1
( 28 ) VN-Reglement nr. 168 — Uniforme bepalingen betreffende de goedkeuring van lichte personen- en bedrijfsvoertuigen wat de emissies onder reële rijomstandigheden betreft [2024/211] (PB L, 2024/211 van 12.1.2024, ELI: http://data.europa.eu/eli/reg/2024/211/oj).
( 29 ) Zoals te vinden in bijlage VIII bij Verordening (EU) 2020/638.
( 30 ) PB L 326 van 24.11.2006.
( 31 ) Doorhalen wat niet van toepassing is.
( 32 ) Doorhalen wat niet van toepassing is.
( 33 ) Doorhalen wat niet van toepassing is.
( 34 ) Doorhalen wat niet van toepassing is.
( 35 ) Doorhalen wat niet van toepassing is.
( 36 ) Doorhalen wat niet van toepassing is.
( 37 ) Indien het middel tot identificatie van het type tekens bevat die niet relevant zijn voor de typebeschrijving van het voertuig, het onderdeel of de technische eenheid waarop dit typegoedkeuringscertificaat betrekking heeft, worden deze tekens in het document weergegeven door het symbool „?” (bv. ABC??123??).
( 38 ) Doorhalen wat niet van toepassing is.
( *3 ) PB L 145 van 31.5.2011, blz. 1.”
( 39 ) Indien er voor de brandstof beperkingen gelden, aangeven welke (bv. voor aardgas de L-groep of de H-groep).
( 40 ) In het geval van bifuelvoertuigen moet de tabel worden herhaald voor de tweede brandstof.
( 41 ) In het geval van flexfuelvoertuigen, wanneer de test volgens figuur I.2.4 van bijlage I bij Verordening (EU) 2017/1151 op beide brandstoffen moet worden uitgevoerd, alsook in het geval van voertuigen op lpg of aardgas/biomethaan, hetzij als bifuel, hetzij als monofuel, moet de tabel worden herhaald voor de verschillende referentiegassen die in de test worden gebruikt en moeten in een extra tabel de ongunstigste resultaten worden vermeld. Indien van toepassing moet overeenkomstig punt 3.1.4 van bijlage 12 bij VN/ECE-Reglement nr. 83 worden aangegeven of de resultaten zijn gemeten of berekend.
( 42 ) In het geval van bifuelvoertuigen moet de tabel worden herhaald voor de tweede brandstof.
( 43 ) In het geval van flexfuelvoertuigen, wanneer de test volgens figuur I.2.4 van bijlage I bij Verordening (EU) 2017/1151 op beide brandstoffen moet worden uitgevoerd, alsook in het geval van voertuigen op lpg of aardgas/biomethaan, hetzij als bifuel, hetzij als monofuel, moet de tabel worden herhaald voor de verschillende referentiegassen die in de test worden gebruikt en moeten in een extra tabel de ongunstigste resultaten worden vermeld. Indien van toepassing moet overeenkomstig punt 3.1.4 van bijlage 12 bij VN/ECE-Reglement nr. 83 worden aangegeven of de resultaten zijn gemeten of berekend.
( 44 ) Doorhalen wat niet van toepassing is.
( 45 ) Doorhalen wat niet van toepassing is.
```

### eu-regulation-2017-1151 p-7dd11fb98199544ee31f53f5 (cited by lk-46c1ed85-1f24-4d86-bc77-8a3956b4000a, lk-46c1ed85-1f24-4d86-bc77-8a3956b4000b, lk-46c1ed85-1f24-4d86-bc77-8a3956b4000c)

```text
( 46 ) Indien er voor de brandstof beperkingen gelden, aangeven welke (bv. voor aardgas de L-groep of de H-groep).
( 47 ) Indien van toepassing.
( 48 ) Voor Euro VI moet ESC worden gelezen als WHSC en ETC als WHTC.
( 49 ) Indien voor Euro VI motoren op cng of lpg met verschillende referentiebrandstoffen worden getest, moet voor elke geteste referentiebrandstof een nieuwe tabel worden opgesteld.
( 50 ) Indien van toepassing.
( 51 ) Voor Euro VI moet ESC worden gelezen als WHSC en ETC als WHTC.
( 52 ) Indien voor Euro VI motoren op cng of lpg met verschillende referentiebrandstoffen worden getest, moet voor elke geteste referentiebrandstof een nieuwe tabel worden opgesteld.
( 53 ) Indien van toepassing.
( 54 ) Indien van toepassing.
( 55 ) Tabel voor elke geteste referentiebrandstof herhalen.
( 56 ) Indien van toepassing.
( 57 ) Indien van toepassing.
( 58 ) Indien van toepassing.
( 59 ) (h1)
Tabel voor elke variant/uitvoering herhalen.
( 60 ) (h2)
Tabel voor elke geteste referentiebrandstof herhalen.
( 61 ) (h3)
Voeg indien nodig extra rijen toe (één rij per eco-innovatie).
( 62 ) (h8)
```

### eu-regulation-2017-1151 p-c412dff04d99490236d2a679 (cited by lk-46c1ed85-1f24-4d86-bc77-8a3956b4000a, lk-46c1ed85-1f24-4d86-bc77-8a3956b4000c, lk-46c1ed85-1f24-4d86-bc77-8a3956b4000d)

```text
De algemene code van de eco-innovatie(s) moet bestaan uit de volgende elementen, telkens gescheiden door een spatie:
—
de code van de goedkeuringsinstantie zoals omschreven in bijlage VII;
—
de individuele code van elke eco-innovatie waarmee het voertuig is uitgerust, in chronologische volgorde van de goedkeuringsbesluiten van de Commissie.
(Bv. de algemene code van drie eco-innovaties die chronologisch als 10, 15 en 16 zijn goedgekeurd en zijn ingebouwd in een voertuig dat door de Duitse typegoedkeuringsinstantie is gecertificeerd, luidt als volgt: „e1 10 15 16”).”.
( 63 ) Identificatiecode vermelden.
( 64 ) Aangeven of het voertuig geschikt is voor links- of rechtsrijdend verkeer of voor zowel links- als rechtsrijdend verkeer.
( 65 ) Aangeven of de snelheidsmeter en/of de kilometerteller metrische of zowel metrische als Engelse „imperiale” eenheden heeft.
( 66 ) Deze verklaring doet geen afbreuk aan het recht van de lidstaten om technische aanpassingen te verlangen wanneer men een voertuig wil registreren in een andere lidstaat dan die waarvoor het bedoeld was en een van die lidstaten linksrijdend verkeer heeft en de andere rechtsrijdend verkeer.
( 67 ) Doorhalen wat niet van toepassing is.
( 68 ) De punten 4 en 4.1. worden ingevuld in overeenstemming met respectievelijk definitie 25 (wielbasis) en definitie 26 (afstand tussen de assen) van Verordening (EU) nr. 1230/2012.
( 69 ) Voor hybride elektrische voertuigen beide waarden vermelden.
( 70 ) In geval van meer dan een elektrische motor het geconsolideerde effect van alle motoren vermelden.”
( 71 ) Optionele uitrusting kan bij „Opmerkingen” worden vermeld.
( 72 ) Codes van bijlage II, deel C, gebruiken.
( 73 ) Alleen de basiskleur(en) als volgt aangeven: wit, geel, oranje, rood, paars, blauw, groen, grijs, bruin of zwart.
( 74 ) Met uitzondering van zitplaatsen die uitsluitend zijn bedoeld om te worden gebruikt wanneer het voertuig stilstaat en plaatsen voor rolstoelgebruikers.
Voor bussen van voertuigcategorie M3 moeten de bijrijders bij het aantal passagiers worden geteld.
( 75 ) Euronummer en de code van de voor de typegoedkeuring toegepaste bepalingen vermelden.
```

### eu-regulation-2017-1151 p-4a062a7ba855ae8872b3b0f9 (context by lk-46c1ed85-1f24-4d86-bc77-8a3956b4000b)

```text
( 12 ) Document ECE/TRANS/WP.19/1121, beschikbaar op de website: https://ec.europa.eu/docsroom/documents/31821
( 13 ) Doorhalen wat niet van toepassing is (soms hoeft niets te worden doorgehaald als meerdere antwoorden mogelijk zijn).
( 14 ) Bandtype overeenkomstig VN/ECE-Reglement nr. 117.
( 15 ) Voor voertuigen met elektrische-ontstekingsmotor.
( 16 ) Voor voertuigen met compressieontstekingsmotor.
( 17 ) Gemeten gedurende de gecombineerde cyclus.
( 18 ) Tabel herhalen voor elke geteste referentiebrandstof.
( 19 ) Voeg indien nodig extra rijen toe (één rij per eco-innovatie).
( 20 ) De algemene code van de eco-innovatie(s) moet bestaan uit de volgende elementen, telkens gescheiden door een spatie:
—
de code van de typegoedkeuringsinstantie zoals omschreven in bijlage VII bij Richtlijn 2007/46/EG;
—
de individuele code van elke eco-innovatie waarmee het voertuig is uitgerust, in chronologische volgorde van de goedkeuringsbesluiten van de Commissie.
(Bijvoorbeeld, de algemene code van drie eco-innovaties die chronologisch zijn goedgekeurd als 10, 15 en 16 en ingebouwd zijn in een voertuig dat gecertificeerd is door de Duitse typegoedkeuringsinstantie, luidt als volgt: „e1 10 15 16”)
( 21 ) Richtlijn 98/70/EG van het Europees Parlement en de Raad van 13 oktober 1998 betreffende de kwaliteit van benzine en van dieselbrandstof en tot wijziging van Richtlijn 93/12/EEG van de Raad (PB L 350 van 28.12.1998, blz. 58).
( 22 ) Reglement nr. 85 van de Economische Commissie voor Europa van de Verenigde Naties (VN/ECE) — Uniforme voorschriften voor de goedkeuring van verbrandingsmotoren of elektrische aandrijvingen bestemd voor het aandrijven van motorvoertuigen van de categorieën M en N, met betrekking tot de meting van het nettovermogen en het maximumvermogen van elektrische aandrijvingen gedurende 30 minuten (PB L 323 van 7.11.2014, blz. 52).
( 23 ) In het Engels wordt de term „ particle ” doorgaans gebruikt voor het te kenmerken (te meten) materiaal in de zwevende fase (zwevende deeltjes) en de term „ particulate ” voor het gedeponeerde materiaal (afgezette deeltjes).
( 24 ) 1 voor Duitsland; 2 voor Frankrijk; 3 voor Italië; 4 voor Nederland; 5 voor Zweden; 6 voor België; 7 voor Hongarije; 8 voor Tsjechië; 9 voor Spanje; 12 voor Oostenrijk; 13 voor Luxemburg; 17 voor Finland; 18 voor Denemarken; 19 voor Roemenië; 20 voor Polen; 21 voor Portugal; 23 voor Griekenland; 24 voor Ierland; 25 voor Kroatië; 26 voor Slovenië; 27 voor Slowakije; 29 voor Estland; 32 voor Letland; 34 voor Bulgarije; 36 voor Litouwen; 49 voor Cyprus; 50 voor Malta.
( 25 ) VN-Reglement nr. 154 — Uniforme voorschriften voor de goedkeuring van lichte personen- en bedrijfsvoertuigen wat de gereguleerde emissies, kooldioxide-emissies en het brandstofverbruik en/of het meten van het elektriciteitsverbruik en de elektrische actieradius betreft (WLPT) [2022/2124] (PB L 290 van 10.11.2022, blz. 1).
( 26 ) Zie Richtlijn 2009/30/EG van het Europees Parlement en de Raad van 23 april 2009 tot wijziging van Richtlijn 98/70/EG met betrekking tot de specificatie van benzine, dieselbrandstof en gasolie en tot invoering van een mechanisme om de emissies van broeikasgassen te monitoren en te verminderen, tot wijziging van Richtlijn 1999/32/EG van de Raad met betrekking tot de specificatie van door binnenschepen gebruikte brandstoffen en tot intrekking van Richtlijn 93/12/EEG (PB L 140 van 5.6.2009, blz. 88).
```

### eu-regulation-2017-1151 p-fb21b8b26f473fb0072155f2 (cited by lk-46c1ed85-1f24-4d86-bc77-8a3956b4000c, lk-46c1ed85-1f24-4d86-bc77-8a3956b4000d)

```text
( 76 ) Herhalen voor alle brandstoffen die kunnen worden gebruikt. Voertuigen die zowel op benzine als op gasvormige brandstof kunnen rijden, maar waarbij het benzinesysteem alleen is aangebracht voor noodsituaties of voor het starten en waarvan de benzinetank niet meer dan 15 l benzine kan bevatten, worden beschouwd als voertuigen die alleen op gasvormige brandstof kunnen rijden.
( 77 ) Voor dualfuelmotoren en -voertuigen van Euro VI zo nodig herhalen.
( 78 ) Uitsluitend emissies vermelden die overeenkomstig de toepasselijke regelgevingshandeling(en) zijn beoordeeld.
( 79 ) Alleen van toepassing indien het voertuig is goedgekeurd krachtens Verordening (EG) nr. 715/2007.
( 80 ) De algemene code van de eco-innovatie(s) moet bestaan uit de volgende elementen, telkens gescheiden door een spatie:
—
de code van de goedkeuringsinstantie zoals omschreven in bijlage VII;
—
de individuele code van elke eco-innovatie waarmee het voertuig is uitgerust, in chronologische volgorde van de goedkeuringsbesluiten van de Commissie.
(Bv. de algemene code van drie eco-innovaties die chronologisch als 10, 15 en 16 zijn goedgekeurd en zijn ingebouwd in een voertuig dat door de Duitse typegoedkeuringsinstantie is gecertificeerd, luidt als volgt: „e1 10 15 16”.)
( 81 ) Som van de CO2-emissiebesparingen van alle afzonderlijke eco-innovaties.
( 82 ) Indien het voertuig is uitgerust met 24 GHz-kortbereikradarapparatuur overeenkomstig Beschikking 2005/50/EG van de Commissie (PB L 21 van 25.1.2005, blz. 15), moet de fabrikant hier vermelden: „Voertuig uitgerust met 24 GHz-kortbereikradarapparatuur”;
( 83 ) De fabrikant kan deze onderdelen voor internationaal verkeer, voor nationaal verkeer of voor beide invullen.
In het geval van nationaal verkeer moet de code worden vermeld van het land waar het voertuig zal worden geregistreerd. Hiervoor moeten de codes overeenkomstig ISO-norm 3166-1: 2006 worden gebruikt.
In het geval van internationaal verkeer moet het nummer van de richtlijn worden vermeld (bv. „96/53/EG” voor Richtlijn 96/53/EG van de Raad).
( 84 ) Voor voltooide voertuigen van categorie N1 binnen het toepassingsgebied van Verordening (EG) nr. 715/2007.
( 85 ) ►M5 PB L 323 van 7.11.2014, blz. 52. ◄
```

### eu-regulation-2017-1151 p-e46ed52ae0447175b2697c84 (context by lk-51a3a63c-fd07-47e3-a86b-5fa0056b8341)

```text
Werkingsprincipe: …
4.2.9.
Koelsysteem:
4.2.10.
Motor: vloeistof/lucht (14)
4.2.11.
Variator: vloeistof/lucht (14)
5. OPMERKINGEN: …
Toelichting
(2) PB L 171 van 29.6.2007, blz. 1.
(3) PB L 175 van 7.7.2017, blz. 1.
(4) Indien de middelen tot identificatie van het type tekens bevatten die niet relevant zijn voor de beschrijving van het type voertuig, onderdeel of technische eenheid waarop dit inlichtingenformulier betrekking heeft, worden deze tekens op het formulier weergegeven door het symbool "?". (bv. ABC??123??).
(5) Zoals gedefinieerd in bijlage II, deel A.
▼M3
(5a) Zoals gedefinieerd in artikel 3, punt 18, van Richtlijn 2007/46/EG.
▼B
(6) Zoals gedefinieerd in artikel 3, punt 39, van Richtlijn 2007/46/EG.
(8) Indien van toepassing.
(9) Afgerond op 2 decimalen.
(10) Afgerond op 4 decimalen.
```

### eu-regulation-2017-1151 p-61e3d994755ee3b92f9dd70b (cited by lk-51a3a63c-fd07-47e3-a86b-5fa0056b8341)

```text
(11) Niet van toepassing.
(12) Gemiddelde waarde, berekend door de gemiddelde waarden (M.Ki) berekend voor THC en NOx op te tellen.
(13) Afgerond op 1 decimaal meer dan de grenswaarde.
(14) Toepasselijke procedure vermelden.
(20) Nummer van het besluit van de Commissie tot goedkeuring van de eco-innovatie.
(21) Toegekend in het besluit van de Commissie tot goedkeuring van de eco-innovatie.
(22) Toepasselijke cyclus van type 1: bijlage XXI, subbijlage 4, of VN/ECE-Reglement nr. 83.
(23) Indien in plaats van de type 1-testcyclus een modelleringsmethode wordt toegepast, moet hier de waarde worden vermeld die met de modelleringsmethode wordt verkregen.
(24) Totaal van de emissiebesparingen van elke afzonderlijke eco-innovatie op type I overeenkomstig VN/ECE-Reglement nr. 83.
(25) Totaal van de emissiebesparingen van elke afzonderlijke eco-innovatie op type I overeenkomstig bijlage XXI, subbijlage 4, bij deze verordening.
Aanhangsel van het addendum van het typegoedkeuringscertificaat
Overgangsperiode (correlatie output)
(Overgangsbepaling):
▼M3
1. CO2-emissies zoals bepaald volgens punt 3.2.8 van bijlage I bij de Uitvoeringsverordeningen (EU) 2017/1152 en (EU) 2017/1153)
▼B
1.1. Versie Co2mpas
1.2. Voertuig High
1.2.1. CO2-massa-emissies (elke geteste referentiebrandstof)
CO2-emissie (g/km)
```

### eu-regulation-2017-1151 p-c4c2788919a013277a8b0b03 (context by lk-51a3a63c-fd07-47e3-a86b-5fa0056b8341)

```text
Stad
Buiten de stad
Gecombineerd
MCO2,NEDC_H,co2mpas
1.3. Voertuig Low (indien van toepassing)
1.3.1. CO2-massa-emissies (elke geteste referentiebrandstof)
CO2-emissie (g/km)
Stad
Buiten de stad
Gecombineerd
MCO2,NEDC_L,co2mpas
2. CO2-emissietestresultaten (indien van toepassing)
2.1. Voertuig High
▼M3
2.1.1. CO2-massa-emissies (voor elke geteste referentiebrandstof), voor puur-ICE-voertuigen en NOVC-HEV's
CO2-emissie (g/km)
Stedelijk
Buiten de stad
Gecombineerd
MCO2,NEDC_H,test
```

### eu-regulation-2017-1151 p-337eb5919cb35780761ad1fc (context by lk-6a1eae84-117c-4aeb-a773-3d507bf5000a)

```text
…
…
…
…
…
…
…
…
…
…
…
…
…
Totale CO2-emissiebesparing tijdens de WLTP (g/km) (4)
(1)
(h4) Nummer van het besluit van de Commissie tot goedkeuring van de eco-innovatie.
(2)
(h5) Toegekend in het besluit van de Commissie tot goedkeuring van de eco-innovatie.
(3)
(h6) Indien in plaats van de testcyclus van type 1 een modelleringsmethode wordt toegepast, moet hier de waarde worden vermeld die met de modelleringsmethode wordt verkregen.
```

### eu-regulation-2017-1151 p-b28ab522e1210a240267f63e (cited by lk-6a1eae84-117c-4aeb-a773-3d507bf5000a, lk-6e9a43c2-67f1-46f2-a4d8-918f65ad000f, lk-6e9a43c2-67f1-46f2-a4d8-918f65ad0010, lk-6e9a43c2-67f1-46f2-a4d8-918f65ad0011)

```text
(4)
(h7) Totaal van de CO2-emissiebesparingen van elke afzonderlijke eco-innovatie op type I overeenkomstig bijlage XXI, subbijlage 4, bij Verordening (EU) 2016/xxx.1151
4.1. Algemene code van de eco-innovatie(s) ( 62 ): …
Toelichting
(h7) Eco-innovaties.
Wijzigingen van bijlage IX bij Richtlijn 2007/46/EG
5) Bijlage IX van Richtlijn 2007/46/EG wordt vervangen door:
„BIJLAGE IX
EG-CERTIFICAAT VAN OVEREENSTEMMING
0. DOELSTELLINGEN
Het certificaat van overeenstemming is een door de voertuigfabrikant afgegeven verklaring voor de koper dat het gekochte voertuig op het ogenblik van de productie aan de geldende wetgeving in de Europese Unie voldoet.
Het certificaat van overeenstemming dient ook om de bevoegde instanties van de lidstaten in staat te stellen voertuigen te registreren zonder van de aanvrager aanvullende technische documentatie te moeten verlangen.
Hiertoe dienen in het certificaat van overeenstemming de volgende gegevens te worden vermeld:
a)
het voertuigidentificatienummer;
b)
de precieze technische kenmerken van het voertuig (vermelding van een reeks waarden is niet toegestaan).
1. ALGEMENE BESCHRIJVING
1.1. Het certificaat van overeenstemming bestaat uit twee delen:
a)
```

### eu-regulation-2017-1151 p-561686d49d008b8382b8a1b9 (cited by lk-6a1eae84-117c-4aeb-a773-3d507bf5000a, lk-6e9a43c2-67f1-46f2-a4d8-918f65ad000f, lk-6e9a43c2-67f1-46f2-a4d8-918f65ad0010, lk-6e9a43c2-67f1-46f2-a4d8-918f65ad0011)

```text
BLADZIJDE 1, bestaande uit een nalevingsverklaring van de fabrikant. Voor alle voertuigcategorieën wordt hetzelfde model gebruikt;
b)
BLADZIJDE 2, waar de belangrijkste technische kenmerken van het voertuig worden beschreven. Het model van bladzijde 2 verschilt per voertuigcategorie.
1.2. Het certificaat van overeenstemming heeft maximaal formaat A4 (210 × 297 mm) of wordt tot formaat A4 gevouwen.
1.3. Onverminderd punt 0, onder b), worden in het tweede deel de waarden en eenheden vermeld die zijn opgenomen in de typegoedkeuringsdocumentatie van de desbetreffende regelgeving. Bij controles van de overeenstemming van de productie worden de waarden geverifieerd aan de hand van de in de desbetreffende regelgeving vastgestelde methoden. Daarbij wordt rekening gehouden met de in die regelgevingshandelingen vermelde toleranties.
2. BIJZONDERE BEPALINGEN
2.1. Model A van het certificaat van overeenstemming (compleet voertuig) dient voor voertuigen die op de weg mogen worden gebruikt zonder een aanvullende goedkeuringsfase te moeten doorlopen.
2.2. Model B van het certificaat van overeenstemming (voltooide voertuigen) dient voor voertuigen die een aanvullende goedkeuringsfase hebben doorlopen.
Dit is een normaal gevolg van de meerfasengoedkeuringsprocedure (waarbij bijvoorbeeld een fabrikant in de tweede fase een bus bouwt op het chassis van een voertuigfabrikant).
De elementen die tijdens de meerfasenprocedure worden toegevoegd, moeten beknopt worden beschreven.
2.3. Model C van het certificaat van overeenstemming (incomplete voertuigen) dient voor voertuigen die een aanvullende goedkeuringsfase moeten doorlopen (bv. vrachtwagenchassis).
Afgezien van trekkers van opleggers, moet voor certificaten van overeenstemming van chassis-cabinecombinaties van categorie N model C worden gebruikt.
DEEL I
COMPLETE EN VOLTOOIDE VOERTUIGEN
MODEL A1 — BLADZIJDE 1
COMPLETE VOERTUIGEN
EG-CERTIFICAAT VAN OVEREENSTEMMING
Bladzijde 1
Ondergetekende [… (volledige naam en functie)] verklaart dat het voertuig:
0.1. Merk (handelsnaam van de fabrikant): …
```

### eu-regulation-2017-1151 p-7cbb747e4758ec4ad9529ab1 (cited by lk-6d51f4e6-bed6-4388-9352-4cbb4e4a4daa, lk-91d405dc-19ac-4f2d-98a3-08bbd1bc0008)

```text
Brandstofverbruik (kg/100 km)
Gecombineerd
Eindwaarden FCc
Herhaal 2.5.4 bij basisvoertuig.
2.5.5.
Instrument voor de meting van het brandstof- en/of elektriciteitsverbruik: ja/niet van toepassing …
▼B
2.6. Testresultaten van eco-innovaties ( 18 ) ( 19 )
Besluit tot goedkeuring van de eco-innovatie (20)
Code van de eco-innovatie (21)
Cyclus van type 1/I (22)
1. CO2-emissies van het basisvoer tuig (g/km)
2. CO2-emissies van het eco-innovatievoertuig (g/km)
3. CO2-emissies van het basisvoer tuig in type 1-testcyclus (23)
4. CO2-emissies van het eco-innovatievoertuig in type 1-testcyclus
5. Gebruiksfactor (UF), d.w.z. het tijdsaandeel van het gebruik van de technologie onder normale omstandigheden
CO2-emissiebesparing
((1 - 2) - (3 - 4)) * 5
xxx/201x
Totale CO2-emissiebesparing tijdens de NEDC (g/km) (24)
```

### eu-regulation-2017-1151 p-b8003932cdd1624ac1a24c17 (cited by lk-6d51f4e6-bed6-4388-9352-4cbb4e4a4daa, lk-91d405dc-19ac-4f2d-98a3-08bbd1bc0008)

```text
Totale CO2-emissiebesparing tijdens de WLTP (g/km) (25)
2.6.1.
Algemene code van de eco-innovatie(s) ( 20 ): …
3. REPARATIE-INFORMATIE VAN HET VOERTUIG
3.1. Adres van de website voor toegang tot reparatie- en onderhoudsinformatie: …
3.1.1. Datum vanaf wanneer deze beschikbaar is (uiterlijk 6 maanden na de datum van typegoedkeuring): …
3.2. Voorwaarden voor toegang (d.w.z. toegangsduur, prijs van de toegang per uur, dag, maand, jaar en transactie) tot de in punt 3.1 bedoelde websites: …
3.3. Formaat van de via de in punt 3.1 bedoelde website toegankelijke reparatie- en onderhoudsinformatie: …
3.4. Certificaat van de fabrikant met betrekking tot de toegang tot reparatie- en onderhoudsinformatie: …
4. METING VAN HET VERMOGEN
Nettomaximumvermogen van verbrandingsmotor en nettovermogen en maximumvermogen gedurende 30 minuten van elektrische aandrijving
4.1. Nettovermogen van verbrandingsmotor
4.1.1. Motortoerental (min–1) …
4.1.2. Gemeten brandstofstroom (g/h) ...
4.1.3. Gemeten koppel (Nm) ...
4.1.4. Gemeten vermogen (kW) ...
4.1.5. Barometerdruk (kPa) ...
4.1.6. Waterdampdruk (kPa) ...
4.1.7. Temperatuur van de inlaatlucht (K) ...
4.1.8. Vermogenscorrectiefactor, indien toegepast …
```

### eu-regulation-2017-1151 p-56e0ac7efd0efa9893fb5a23 (context by lk-6d51f4e6-bed6-4388-9352-4cbb4e4a4daa)

```text
4.1.9. Gecorrigeerd vermogen (kW) ...
4.1.10. Vermogen van hulpapparatuur (kW) ...
4.1.11. Nettovermogen (kW) ...
4.1.12. Nettokoppel (Nm) ...
4.1.13. Gecorrigeerd specifiek brandstofverbruik (g/kWh) …
4.2. Elektrische aandrijving(en):
4.2.1. Opgegeven cijfers
4.2.2.
Nettomaximumvermogen: ... kW bij … min–1
4.2.3.
Nettomaximumkoppel: … Nm bij … min–1
4.2.4.
Nettomaximumkoppel bij nulsnelheid: … Nm
4.2.5.
Maximumvermogen gedurende 30 minuten: … kW
4.2.6.
Essentiële kenmerken van de elektrische aandrijving
4.2.7.
Testspanning (gelijkstroom): … V
4.2.8.
```

### eu-regulation-2017-1151 p-a7edc85a94782de6a0bd8808 (context by lk-6e9a43c2-67f1-46f2-a4d8-918f65ad000f, lk-6e9a43c2-67f1-46f2-a4d8-918f65ad0010, lk-6e9a43c2-67f1-46f2-a4d8-918f65ad0011)

```text
0.2. Type: …
—
Variant ( 63 ): …
—
Uitvoering (63) : …
0.2.1. Handelsbenaming: …
0.4. Voertuigcategorie: …
0.5. Bedrijfsnaam en adres van de fabrikant: …
0.6. Plaats en wijze van bevestiging van de voorgeschreven platen: …
Plaats van het voertuigidentificatienummer: …
0.9. Naam en adres van de eventuele vertegenwoordiger van de fabrikant: …
0.10. Voertuigidentificatienummer: …
in alle opzichten in overeenstemming is met het type als beschreven in goedkeuring (…typegoedkeuringsnummer inclusief uitbreidingsnummer), die is verleend op (… afgiftedatum), en
permanent mag worden geregistreerd in lidstaten met linksrijdend/rechtsrijdend ( 64 ) verkeer die metrische/Engelse „imperiale” ( 65 ) eenheden voor de snelheidsmeter en metrische/Engelse „imperiale” (65) eenheden voor de kilometerteller gebruiken (indien van toepassing) ( 66 ).
(Plaats) (Datum): …
(Handtekening): …
MODEL A2 — BLADZIJDE 1
COMPLETE VOERTUIGEN WAARVOOR IN KLEINE SERIES TYPEGOEDKEURING IS VERLEEND
(Jaar)
(Volgnummer)
```

### eu-regulation-2017-1151 p-31835b31c2d24372781639aa (context by lk-91d405dc-19ac-4f2d-98a3-08bbd1bc0006)

```text
—
EG-typegoedkeuring (1),
—
uitbreiding van de EG-typegoedkeuring (1),
—
weigering van de EG-typegoedkeuring (1),
—
intrekking van de EG-typegoedkeuring (1),
—
van een type systeem/type voertuig met betrekking tot een systeem (1), krachtens Verordening (EG) nr. 715/2007 (2) en Verordening (EU) 2017/1151 (3)
EG-typegoedkeuringsnummer: …
Reden van de uitbreiding: …
DEEL I
0.1. Merk (handelsnaam van de fabrikant): …
0.2. Type: …
0.2.1. Handelsbenaming(en) (indien beschikbaar): …
0.3. Middel tot identificatie van het type, indien op het voertuig aangebracht (4)
0.3.1. Plaats van dat merkteken: …
0.4. Voertuigcategorie (5):
0.4.2. Basisvoertuig (5a) (1): ja/nee (1)
```

### eu-regulation-2017-1151 p-65a8e7a042711a3a8653d275 (cited by lk-91d405dc-19ac-4f2d-98a3-08bbd1bc0006)

```text
0.5. Naam en adres van de fabrikant: …
0.8. Naam en adres van de assemblagefabriek(en): …
0.9. Eventueel naam en adres van de vertegenwoordiger van de fabrikant: …
DEEL II
0. Identificatiekenmerk van de interpolatiefamilie zoals gedefinieerd in punt 6.2.6. van VN-Reglement nr. 154
1. Aanvullende informatie (indien van toepassing): (zie addendum)
2. Technische dienst die verantwoordelijk is voor de uitvoering van de tests: …
3. Datum van het testrapport van de test van type 1: …
4. Nummer van het testrapport van de test van type 1: …
5. Eventuele opmerkingen: (zie deel 3 van het addendum)
6. Plaats: …
7. Datum: …
8. Handtekening: …
Bijlagen:
Informatiepakket (6)
Testrapport(en)
▼B
Addendum bij EG-typegoedkeuringscertificaat nr. …
betreffende de typegoedkeuring van een voertuig wat emissies en de toegang tot reparatie- en onderhoudsinformatie betreft krachtens Verordening (EG) nr. 715/2007
Bij het invullen van het typegoedkeuringscertificaat moeten kruisverwijzingen naar informatie in het testrapport of inlichtingenformulier worden vermeden.
```

### eu-regulation-2017-1151 p-94df148a264888382ffe5d09 (context by lk-91d405dc-19ac-4f2d-98a3-08bbd1bc0006)

```text
▼M3
0. IDENTIFICATIEKENMERK VAN DE INTERPOLATIEFAMILIE ZOALS GEDEFINIEERD IN BIJLAGE XXI, PUNT 5.0, BIJ VERORDENING (EU) 2017/1151
0.1.
Identificatiekenmerk: …
0.2.
Identificatiekenmerk basisvoertuig (5a) (1):…
▼B
1. AANVULLENDE INFORMATIE
▼M3
1.1. Massa van het voertuig in rijklare toestand:
VL (1): …
VH: …
1.2. Maximummassa:
VL (1): …
VH: …
1.3. Referentiemassa:
VL (1): …
VH: …
▼B
1.4. Aantal zitplaatsen: …
```

### eu-regulation-2017-1151 p-0cf103fcb59cb95f38a38634 (context by lk-91d405dc-19ac-4f2d-98a3-08bbd1bc0007)

```text
Test laag stationair
n.v.t.
Test hoog stationair
Type 3: …
Type 4: … g/test;
testprocedure overeenkomstig: Bijlage 6 bij VN/ECE-Reglement nr. 83 [NEDC, 1 dag] / de bijlage bij Verordening (EU) 2017/1221 [NEDC, 2 dagen] / bijlage VI bij Verordening (EU) 2017/1151 [WLTP, 2 dagen] (1).
Type 5:
—
Duurzaamheidstest: test van het complete voertuig/verouderingstest op de bank/geen (1)
—
Verslechteringsfactor (DF): berekend/toegewezen (1)
—
Waarden specificeren: …
—
Toepasselijke cyclus van type 1(bijlage XXI, subbijlage 4, bij Verordening (EU) 2017/1151 of VN/ECE-Reglement nr. 83) (14): …
Type 6
CO (g/km)
THC (g/km)
Gemeten waarde
Grenswaarde
```

### eu-regulation-2017-1151 p-bfa6c2c3f1055c37348df174 (cited by lk-91d405dc-19ac-4f2d-98a3-08bbd1bc0007)

```text
▼B
2.1.1. Bij bifuelvoertuigen moet de tabel met betrekking tot de test van type 1 worden herhaald voor de tweede brandstof. Bij flexfuelvoertuigen, wanneer de test volgens figuur I.2.4 van bijlage I op beide brandstoffen moet worden uitgevoerd, en bij voertuigen op lpg of aardgas/biomethaan, hetzij als bifuel, hetzij als monofuel, moet de tabel worden herhaald voor de verschillende referentiegassen die in de test worden gebruikt en moeten in een extra tabel de ongunstigste resultaten worden vermeld. Indien van toepassing moet overeenkomstig punt 3.1.4 van bijlage 12 bij VN/ECE-Reglement nr. 83 worden aangegeven of de resultaten zijn gemeten of berekend.
2.1.2. Beschrijving in woorden en/of tekening van de storingsindicator (MI): …
2.1.3. Lijst en functie van alle onderdelen die door het OBD-systeem worden bewaakt: …
2.1.4. Beschrijving in woorden (algemene werkingsprincipes) voor: …
2.1.4.1. Detectie van ontstekingsfouten ( 15 ): …
2.1.4.2. Bewaking van de katalysator (15) : …
2.1.4.3. Bewaking van de zuurstofsensor (15) : …
2.1.4.4. Andere door het OBD-systeem bewaakte onderdelen (15) : …
2.1.4.5. Bewaking van de katalysator ( 16 ): …
2.1.4.6. Bewaking van de deeltjesvanger (16) : …
2.1.4.7. Bewaking van de actuator van het elektronische brandstofsysteem (16) : …
2.1.4.8. Andere door het OBD-systeem bewaakte onderdelen: …
2.1.5. Criteria voor activering van de storingsindicator (MI) (vast aantal rijcycli of statistische methode): …
2.1.6. Lijst van alle gebruikte OBD-uitvoercodes en -formaten (met telkens een verklaring): …
2.2. Gereserveerd
2.3. Katalysatoren: ja/nee (13)
2.3.1. Originele katalysator die op alle relevante voorschriften van deze verordening is getest: ja/nee (13)
2.4. Testresultaten rookopaciteit (13)
2.4.1.
```

### eu-regulation-2017-1151 p-93f41c12e2d591683208fbba (context by lk-91d405dc-19ac-4f2d-98a3-08bbd1bc0007)

```text
Bij constante motortoerentallen: zie testrapport nr. … …
2.4.2.
Tests bij vrije acceleratie
2.4.2.1. Gemeten waarde van de absorptiecoëfficiënt: … m–1
2.4.2.2. Gecorrigeerde waarde van de absorptiecoëfficiënt: … m–1
2.4.2.3. Plaats van het absorptiecoëfficiëntsymbool op het voertuig: …
2.5. Testresultaten CO2-emissies en brandstofverbruik
▼M3
2.5.1. Puur-ICE-voertuig en NOVC-HEV
▼M3
2.5.1.0.
Minimale en maximale CO2-waarden binnen de interpolatiefamilie
▼B
2.5.1.1
Voertuig High
2.5.1.1.1.
Energievraag cyclus: … J
2.5.1.1.2.
Wegbelastingcoëfficiënten op de weg
2.5.1.1.2.1. f0, N: …
```

### eu-regulation-2017-1151 p-5d8cbe874b4721a84c3e2e1b (context by lk-91d405dc-19ac-4f2d-98a3-08bbd1bc0008)

```text
ECAC,CD-waarden
1
2
3
Gemiddeld
Eindwaarden ECAC,CD
2.5.3.8.3. UF-gewogen elektriciteitsverbruik ECAC, weighted (gecombineerd)
ECAC,weighted (Wh/km)
Test
Gecombineerd
ECAC,weighted-waarden
1
2
3
Gemiddeld
Eindwaarden ECAC,weighted
Herhaal 2.5.3 bij basisvoertuig.
▼M3
2.5.4.
Brandstofcelvoertuigen (FCV)
```

