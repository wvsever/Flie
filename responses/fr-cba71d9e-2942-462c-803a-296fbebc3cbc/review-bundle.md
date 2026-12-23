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
  "seconds": 11.0,
  "detail": "run by the remote factory executor at ebc2ed23b2432338af79a2d76ac81133a543a7ee"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 3.8,
  "detail": "run by the remote factory executor at ebc2ed23b2432338af79a2d76ac81133a543a7ee"
 }
]
```

## lk-0759ebc5-0d68-498e-bcb7-0221d7de1144

- inputSha256: `c3c15ecdd03f2ca543e7f73bf12076828253dfcbb23db523d87302ada36beca0`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-2024-3110/p-4a5f43c6d8d146dc04d6abe7 (context), eu-construction-products-regulation-2024-3110/p-7b6fac3248b1310607b1d59e (cited), eu-construction-products-regulation-2024-3110/p-1124c7816862a4b1c03d93b1 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-0759ebc5-0d68-498e-bcb7-0221d7de1144","kind":"deadline","title":"CPR Article 22(7): digital product passport trigger","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-7b6fac3248b1310607b1d59e","quote":"7. Uiterlijk 18 maanden na de datum van inwerkingtreding van de in artikel 75, lid 1, bedoelde gedelegeerde handeling stelt de fabrikant een in artikel 76 bedoeld digitaal productpaspoort beschikbaar via het in artikel 75 bedoelde systeem voor een digitaal productpaspoort voor de bouw, verbonden met een gegevensdrager zoals bedoeld in artikel 18, lid 2, punt g)."}],"actor":{"text":"Manufacturer","evidenceIds":["e1"]},"action":{"text":"Make a digital product passport available via the construction passport system and linked data carrier.","evidenceIds":["e1"]},"conditions":[{"text":"Verify the actual entry into force of the Article 75(1) delegated act, applicable scope and exemptions.","evidenceIds":["e1"]}],"timing":[{"text":"No later than 18 months after entry into force of the Article 75(1) delegated act.","evidenceIds":["e1"]}],"limitations":["Draft reading of archived CPR Dutch text as published; package rq-fe90abdb231098dfe13292eeb1992892. Verify authentic publication, amendments, referenced annexes and role-specific applicability.","Article 20 scope, Article 95 product-family transition and implementing acts, and Article 96 dates require separate verification. No verified product-specific effective period or executable rule. Empty arrays do not establish absence of conditions or exceptions."]}
```

## lk-13bb9a03-628c-4571-96ae-7a29c3788bd8

- inputSha256: `df2ea8edfa09ac8df9c9bacc2995d884be0bf5ff5458d6535767908bb8c11764`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-2024-3110/p-4a5f43c6d8d146dc04d6abe7 (context), eu-construction-products-regulation-2024-3110/p-7b6fac3248b1310607b1d59e (cited), eu-construction-products-regulation-2024-3110/p-1124c7816862a4b1c03d93b1 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-13bb9a03-628c-4571-96ae-7a29c3788bd8","kind":"obligation","title":"CPR Article 22(6): accompanying product information","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-7b6fac3248b1310607b1d59e","quote":"6. Bij het op de markt aanbieden van een product zorgt de fabrikant ervoor dat het vergezeld gaat van algemene productinformatie, gebruiksaanwijzingen en veiligheidsinformatie zoals bedoeld in bijlage IV in een door de betrokken lidstaat te bepalen taal of, bij ontstentenis daarvan, in een taal die de gebruikers gemakkelijk kunnen begrijpen."}],"actor":{"text":"Manufacturer","evidenceIds":["e1"]},"action":{"text":"Ensure products made available on the market are accompanied by Annex IV general product information, instructions and safety information.","evidenceIds":["e1"]},"conditions":[{"text":"Use the language determined by the relevant Member State or, absent such a determination, a language users can easily understand.","evidenceIds":["e1"]}],"limitations":["Draft reading of archived CPR Dutch text as published; package rq-fe90abdb231098dfe13292eeb1992892. Verify authentic publication, amendments, referenced annexes and role-specific applicability.","Article 20 scope, Article 95 product-family transition and implementing acts, and Article 96 dates require separate verification. No verified product-specific effective period or executable rule. Empty arrays do not establish absence of conditions or exceptions."]}
```

## lk-3386ab91-d2ae-4a2a-a9db-5183ee4b6c66

- inputSha256: `83dd825df6790467207b6c649a4828d4a325a69744f4727792e9ba12532e44c1`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-2024-3110/p-4a5f43c6d8d146dc04d6abe7 (context), eu-construction-products-regulation-2024-3110/p-7b6fac3248b1310607b1d59e (cited), eu-construction-products-regulation-2024-3110/p-1124c7816862a4b1c03d93b1 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-3386ab91-d2ae-4a2a-a9db-5183ee4b6c66","kind":"obligation","title":"CPR Article 22(8): conditional spare-part availability","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-7b6fac3248b1310607b1d59e","quote":"8. Om voor de beschikbaarheid te zorgen van reserveonderdelen die niet algemeen op de markt verkrijgbaar zijn, is de Commissie bevoegd overeenkomstig artikel 89 gedelegeerde handelingen vast te stellen teneinde deze verordening aan te vullen door voor bepaalde productfamilies en -categorieën fabrikanten de verplichting op te leggen specifieke reserveonderdelen die niet algemeen beschikbaar zijn voor de producten die zij in de handel brengen, op de markt aan te bieden."},{"id":"e2","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-7b6fac3248b1310607b1d59e","quote":"De verplichting die is vastgelegd in de in de eerste alinea van dit lid bedoelde gedelegeerde handelingen geldt voor een periode van tien jaar nadat het laatste product van het type in kwestie in de handel is gebracht, tenzij in de gedelegeerde handeling een andere periode is vastgesteld."},{"id":"e3","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-7b6fac3248b1310607b1d59e","quote":"Fabrikanten op wie de in de eerste alinea vastgestelde verplichting van toepassing is, bieden de reserveonderdelen aan met een redelijk korte leveringsperiode, tegen een redelijke en niet-discriminerende prijs, en stellen het publiek daarvan in kennis."}],"actor":{"text":"Manufacturer","evidenceIds":["e1","e2","e3"]},"action":{"text":"Offer specified unavailable spare parts where a delegated act imposes this requirement; provide reasonably short delivery, reasonable non-discriminatory pricing and public information.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Only product families and categories covered by a relevant delegated act.","evidenceIds":["e1","e2","e3"]}],"timing":[{"text":"Ten years after the last product of that type is placed on the market, unless the delegated act specifies a different period.","evidenceIds":["e1","e2","e3"]}],"limitations":["Draft reading of archived CPR Dutch text as published; package rq-fe90abdb231098dfe13292eeb1992892. Verify authentic publication, amendments, referenced annexes and role-specific applicability.","Article 20 scope, Article 95 product-family transition and implementing acts, and Article 96 dates require separate verification. No verified product-specific effective period or executable rule. Empty arrays do not establish absence of conditions or exceptions."]}
```

## lk-7745a3f9-2388-42fb-9c31-fbbd745b99db

- inputSha256: `3f2610c6d44dabd14fd4e88a5dfde748027349b35a7fcbbe3467c4d8c0cc3e48`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-2024-3110/p-7a3354b6acd775a90c590c84 (context), eu-construction-products-regulation-2024-3110/p-fc15bd1e9519519555fa95ef (cited), eu-construction-products-regulation-2024-3110/p-3eda4c6eea7433151e5a475c (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7745a3f9-2388-42fb-9c31-fbbd745b99db","kind":"prohibition","title":"CPR Article 24: importer non-compliance","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-fc15bd1e9519519555fa95ef","quote":"Importeurs mogen alleen producten in de handel brengen die aan de voorschriften van deze verordening voldoen."}],"actor":{"text":"Importer","evidenceIds":["e1"]},"action":{"text":"Place only products that comply with this regulation on the market.","evidenceIds":["e1"]},"limitations":["Draft reading of archived CPR Dutch text as published; package rq-fe90abdb231098dfe13292eeb1992892. Verify authentic publication, surrounding provisions, referenced annexes, exceptions, amendments and actor-specific applicability. Empty exceptions does not establish that none exist.","Verify Article 20 scope, Article 95 product-family transition and implementing acts, and Article 96 dates before applying requirements. A contractor is not automatically an economic operator subject to every manufacturer duty. No verified product-specific effective period or executable rule."]}
```

## lk-a04364a2-b974-4cea-bb55-3d9d1128e961

- inputSha256: `4e2080fc2933166bf5d3917cbf23655a98d5f7d90dfb1609d58a5f585e315620`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-2024-3110/p-b7b42960d84f0e265c4c0031 (context), eu-construction-products-regulation-2024-3110/p-d280928a2a8c580ab0ff56da (cited), eu-construction-products-regulation-2024-3110/p-6c6e992fbe69df93d9286223 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-a04364a2-b974-4cea-bb55-3d9d1128e961","kind":"definition","title":"CPR Article 3(1): construction product","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-d280928a2a8c580ab0ff56da","quote":"“bouwproduct”: elk gevormd of vormloos fysiek item — met inbegrip van 3D-geprinte producten — dat of een kit die in de handel wordt gebracht, onder meer door levering op de bouwplaats, om blijvend te worden verwerkt in bouwwerken of delen daarvan, met uitzondering van items die eerst in een kit of ander bouwproduct moeten worden geïntegreerd voordat zij blijvend in bouwwerken worden verwerkt;"}],"actor":{"text":"Regulatory applicability assessor","evidenceIds":["e1"]},"action":{"text":"Identify construction products as formed or unformed physical items or kits placed on the market, including by supply to a construction site, for permanent incorporation in construction works. Include 3D-printed products.","evidenceIds":["e1"]},"exceptions":[{"text":"Items that first have to be integrated into a kit or other construction product before permanent incorporation are excluded from this definition; assess Article 2 separately.","evidenceIds":["e1"]}],"limitations":["Draft reading of archived CPR Dutch text as published; package rq-b9cbda1ceed651839f59458d4f602379. Verify authentic publication, amendments, referenced annexes and role-specific applicability.","Article 20 scope, Article 95 product-family transition and implementing acts, and Article 96 dates require separate verification. No verified product-specific effective period or executable rule. Empty arrays do not establish absence of conditions or exceptions."]}
```

## lk-a51811ca-af35-4f11-8be3-53421237e655

- inputSha256: `3eab9e6694c83ad7e99488f75f0dacb210cc7f90ac3977f05933595e22a88d5d`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-2024-3110/p-9e020d608720c08c66aa47db (context), eu-construction-products-regulation-2024-3110/p-6408277dac016b3d4a0500f1 (cited), eu-construction-products-regulation-2024-3110/p-68917095a03f269d5fddb656 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-a51811ca-af35-4f11-8be3-53421237e655","kind":"definition","title":"CPR Article 3(44): non-series production process","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-6408277dac016b3d4a0500f1","quote":"“niet-seriematig productieproces”: een proces dat noch hoofdzakelijk is geautomatiseerd noch hoofdzakelijk wordt uitgevoerd met behulp van assemblagelijntechnieken, noch heel vaak wordt herhaald in vergelijking met het productievolume door de betrokken marktdeelnemer of de marktdeelnemers die deel uitmaken van dezelfde groep ondernemingen, onder de gezamenlijke zeggenschap van een natuurlijke of rechtspersoon, of onder dezelfde organisatiestructuur;"}],"actor":{"text":"Manufacturer or applicability assessor","evidenceIds":["e1"]},"action":{"text":"Assess whether the process is neither predominantly automated nor predominantly assembly-line based, nor very frequently repeated relative to production volume of the relevant operator or operators under common control or organisational structure.","evidenceIds":["e1"]},"conditions":[{"text":"Do not infer Article 14 eligibility from non-series status alone.","evidenceIds":["e1"]}],"limitations":["Draft reading of archived CPR Dutch text as published; package rq-b9cbda1ceed651839f59458d4f602379. Verify authentic publication, amendments, referenced annexes and role-specific applicability.","Article 20 scope, Article 95 product-family transition and implementing acts, and Article 96 dates require separate verification. No verified product-specific effective period or executable rule. Empty arrays do not establish absence of conditions or exceptions."]}
```

## lk-bb354aa1-b5b0-4b8a-8f40-4f69c4e8fb38

- inputSha256: `5d8ed66e999a6a51e65bbd3c5d3842b524c5e5d02fca2f7be11f34a8b81eeef5`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-2024-3110/p-9e020d608720c08c66aa47db (context), eu-construction-products-regulation-2024-3110/p-6408277dac016b3d4a0500f1 (cited), eu-construction-products-regulation-2024-3110/p-68917095a03f269d5fddb656 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-bb354aa1-b5b0-4b8a-8f40-4f69c4e8fb38","kind":"definition","title":"CPR Article 3(41): data carrier","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-6408277dac016b3d4a0500f1","quote":"“gegevensdrager”: een streepjescode, een tweedimensionaal symbool of een ander medium voor automatische vergaring van identificatiegegevens dat met een apparaat kan worden gelezen;"}],"actor":{"text":"Digital product passport system participant","evidenceIds":["e1"]},"action":{"text":"Recognise a barcode, two-dimensional symbol or other device-readable automatic identification-data capture medium as a data carrier.","evidenceIds":["e1"]},"limitations":["Draft reading of archived CPR Dutch text as published; package rq-b9cbda1ceed651839f59458d4f602379. Verify authentic publication, amendments, referenced annexes and role-specific applicability.","Article 20 scope, Article 95 product-family transition and implementing acts, and Article 96 dates require separate verification. No verified product-specific effective period or executable rule. Empty arrays do not establish absence of conditions or exceptions."]}
```

## lk-c1199f17-3760-4e31-bd8e-80f8403dc965

- inputSha256: `abca580e0304baa71f9a0cda579b5e1b4440f0cada79457604c0a90029d1c793`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-2024-3110/p-9e020d608720c08c66aa47db (context), eu-construction-products-regulation-2024-3110/p-6408277dac016b3d4a0500f1 (cited), eu-construction-products-regulation-2024-3110/p-68917095a03f269d5fddb656 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-c1199f17-3760-4e31-bd8e-80f8403dc965","kind":"definition","title":"CPR Article 3(42): harmonised technical specifications","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-6408277dac016b3d4a0500f1","quote":"“geharmoniseerde technische specificaties”: de geharmoniseerde prestatienormen die verplicht zijn gesteld voor de toepassing van deze verordening overeenkomstig artikel 5, lid 8, de in artikel 6, lid 1, bedoelde uitvoeringshandelingen en de in artikel 7, lid 1, artikel 9, lid 3, en artikel 10, lid 2, bedoelde gedelegeerde handelingen;"}],"actor":{"text":"Regulatory applicability assessor","evidenceIds":["e1"]},"action":{"text":"Identify mandatory harmonised performance standards under Article 5(8), Article 6(1) implementing acts and delegated acts under the listed provisions as harmonised technical specifications.","evidenceIds":["e1"]},"limitations":["Draft reading of archived CPR Dutch text as published; package rq-b9cbda1ceed651839f59458d4f602379. Verify authentic publication, amendments, referenced annexes and role-specific applicability.","Article 20 scope, Article 95 product-family transition and implementing acts, and Article 96 dates require separate verification. No verified product-specific effective period or executable rule. Empty arrays do not establish absence of conditions or exceptions."]}
```

## lk-c7bd5101-97ad-4b13-990e-46c633696aba

- inputSha256: `4ac6372672cc5e6002ba776e30231c98a3ea7bbba29a6033871695e2ae4de8e9`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-2024-3110/p-9e020d608720c08c66aa47db (context), eu-construction-products-regulation-2024-3110/p-6408277dac016b3d4a0500f1 (cited), eu-construction-products-regulation-2024-3110/p-68917095a03f269d5fddb656 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-c7bd5101-97ad-4b13-990e-46c633696aba","kind":"definition","title":"CPR Article 3(37,39): individually manufactured and custom-made products","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-6408277dac016b3d4a0500f1","quote":"“afzonderlijk vervaardigd”: het feit dat, vanwege de specificaties van de klant, het productieproces moet worden aangepast ten opzichte van alle andere producten die door de betrokken marktdeelnemer voor andere klanten worden vervaardigd;"},{"id":"e2","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-6408277dac016b3d4a0500f1","quote":"“als maatwerk vervaardigd”: het feit dat er, vanwege de specificaties van de klant, sprake is van een verschil in afmetingen of materiaal ten opzichte van alle andere producten die door de betrokken marktdeelnemer voor andere klanten worden vervaardigd;"}],"actor":{"text":"Manufacturer or applicability assessor","evidenceIds":["e1","e2"]},"action":{"text":"Distinguish customer specifications requiring adaptation of the production process from customer specifications causing a difference in dimensions or material compared with all other products manufactured by that operator for other customers.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Definitions alone do not confer an Article 14 exemption or Article 61 assessment alternative.","evidenceIds":["e1","e2"]}],"limitations":["Draft reading of archived CPR Dutch text as published; package rq-b9cbda1ceed651839f59458d4f602379. Verify authentic publication, amendments, referenced annexes and role-specific applicability.","Article 20 scope, Article 95 product-family transition and implementing acts, and Article 96 dates require separate verification. No verified product-specific effective period or executable rule. Empty arrays do not establish absence of conditions or exceptions."]}
```

## lk-d0937c1c-9f4f-4d86-b1a5-391a5ef4a38c

- inputSha256: `c44cba00e31c64e59966f07d33a82e1628f12495f99214138f6cfe39e257e763`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-2024-3110/p-b7b42960d84f0e265c4c0031 (context), eu-construction-products-regulation-2024-3110/p-d280928a2a8c580ab0ff56da (cited), eu-construction-products-regulation-2024-3110/p-6c6e992fbe69df93d9286223 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-d0937c1c-9f4f-4d86-b1a5-391a5ef4a38c","kind":"definition","title":"CPR Article 3(3): permanent incorporation","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-d280928a2a8c580ab0ff56da","quote":"“blijvend”: bedoeld om na voltooiing van het bouw- of renovatieproces deel te blijven uitmaken van het bouwwerk of delen daarvan;"}],"actor":{"text":"Regulatory applicability assessor","evidenceIds":["e1"]},"action":{"text":"Identify permanent incorporation by the intention that an item remains part of the works after completion of construction or renovation.","evidenceIds":["e1"]},"limitations":["Draft reading of archived CPR Dutch text as published; package rq-b9cbda1ceed651839f59458d4f602379. Verify authentic publication, amendments, referenced annexes and role-specific applicability.","Article 20 scope, Article 95 product-family transition and implementing acts, and Article 96 dates require separate verification. No verified product-specific effective period or executable rule. Empty arrays do not establish absence of conditions or exceptions."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### eu-construction-products-regulation-2024-3110 p-4a5f43c6d8d146dc04d6abe7 (context by lk-0759ebc5-0d68-498e-bcb7-0221d7de1144, lk-13bb9a03-628c-4571-96ae-7a29c3788bd8, lk-3386ab91-d2ae-4a2a-a9db-5183ee4b6c66)

```text
Artikel 22
Verplichtingen van fabrikanten
1. Wanneer de fabrikant een product in de handel brengt, bepaalt hij het producttype, met inachtneming van de grenzen die daarvoor door de definitie in artikel 3, punt 27, zijn vastgesteld. De fabrikant zorgt ervoor dat de prestaties van het product worden beoordeeld, zowel met betrekking tot de verplichte essentiële kenmerken als met betrekking tot de essentiële kenmerken die moeten worden aangegeven. Indien het product onder productvereisten valt die zijn vastgesteld in gedelegeerde handelingen zoals bedoeld in artikel 7, lid 1, zorgt de fabrikant ervoor dat het product ook overeenkomstig die vereisten is ontworpen en vervaardigd.
Een natuurlijke of rechtspersoon die een product vervaardigt met gebruikmaking van 3D-printen, moet, wanneer hij het in de handel brengt, voldoen aan de verplichtingen die rusten op fabrikanten. De verplichtingen omvatten, maar zijn niet beperkt tot, het gebruik van passende 3D-datasets, het gebruik van materialen die in overeenstemming zijn met de toepasselijke procedures uit hoofde van deze verordening, en de verificatie van de compatibiliteit van de 3D-datasets, het printmateriaal en de printtechnologie die worden gebruikt.
2. Wanneer de conformiteit van een product met de toepasselijke eisen en de prestaties ervan met betrekking tot de in lid 1 van dit artikel bedoelde essentiële kenmerken zijn aangetoond overeenkomstig het toepasselijke beoordelings- en verificatiesysteem of de toepasselijke beoordelings- en verificatiesystemen van bijlage IX, stelt de fabrikant een prestatie- en conformiteitsverklaring op overeenkomstig de artikelen 13 tot en met 15, brengt hij de CE-markering aan overeenkomstig de artikelen 17 en 18 en, indien van toepassing, zorgt hij voor de beschikbaarheid van reserveonderdelen die niet algemeen op de markt verkrijgbaar zijn, zoals bedoeld in lid 8 van dit artikel, en brengt hij de etikettering aan op grond van lid 9 van dit artikel.
3. De fabrikant stelt, als basis voor de prestatie- en conformiteitsverklaring, technische documentatie op waarin hij het volgende vermeldt:
a)
het aangegeven gebruik, dat binnen de reikwijdte van het toepasselijke beoogde gebruik valt;
b)
alle relevante elementen die nodig zijn om de prestaties en conformiteit aan te tonen;
c)
informatie over de procedures die ingesteld zijn zoals bedoeld in lid 4 van dit artikel;
d)
informatie over het toepasselijke systeem of de toepasselijke systemen zoals vermeld in bijlage IX;
e)
indien relevant, informatie over de toepassing van vereenvoudigde procedures die worden toegepast overeenkomstig de artikelen 59 tot en met 61, en
f)
de berekening van de prestaties inzake ecologische duurzaamheid met betrekking tot essentiële kenmerken zoals bedoeld in artikel 15, lid 2.
4. De fabrikant zorgt ervoor dat er procedures worden ingesteld om ervoor te zorgen dat producten hun aangegeven prestaties leveren en blijven voldoen aan deze verordening. Het productontwerp, met inbegrip van 3D-datasets, de productieprocessen en de gebruikte materialen moeten passend zijn. Wanneer het product wordt vervaardigd in een seriematig productieproces, zorgt de fabrikant ervoor dat er procedures zijn ingesteld om ervoor te zorgen dat het zijn aangegeven prestaties behoudt en dat het blijft voldoen aan deze verordening. Wijzigingen in het productontwerp, met inbegrip van 3D-datasets, het productieproces en het gebruikte materiaal moeten passend zijn. Er wordt terdege rekening gehouden met wijzigingen in de toepasselijke geharmoniseerde technische specificaties en, indien die de prestaties of conformiteit van het product beïnvloeden, geven zij aanleiding tot een nieuwe beoordeling overeenkomstig de desbetreffende beoordelingsprocedure.
Indien dat voor de nauwkeurigheid, betrouwbaarheid en bestendigheid van de aangegeven prestaties en van de conformiteit van een product passend wordt geacht, voert de fabrikant steekproeven uit op in de handel gebrachte of op de markt aangeboden producten en voert hij een onderzoek naar en houdt hij zo nodig een register bij van klachten, non-conforme producten en teruggeroepen producten, waarbij hij de importeurs en distributeurs daarvan op de hoogte houdt.
```

### eu-construction-products-regulation-2024-3110 p-7b6fac3248b1310607b1d59e (cited by lk-0759ebc5-0d68-498e-bcb7-0221d7de1144, lk-13bb9a03-628c-4571-96ae-7a29c3788bd8, lk-3386ab91-d2ae-4a2a-a9db-5183ee4b6c66)

```text
5. De fabrikant zorgt ervoor dat op zijn producten een fabrieksspecifieke unieke identificatiecode van het producttype en, indien beschikbaar, een partij- of serienummer worden aangebracht dat gemakkelijk zichtbaar en leesbaar is voor de gebruikers. Indien dat wegens de aard van het product onmogelijk is, wordt de vereiste informatie op een aangebracht etiket, op de verpakking of, indien ook dat niet mogelijk is, in een bij het product gevoegd document vermeld.
De fabrikant vermeldt op dezelfde wijze als beschreven in de eerste alinea op het product “Alleen voor professioneel gebruik” indien het gebruik ervan deskundigheid vereist, en toont het etiket aan klanten voordat zij door een verkoopovereenkomst gebonden zijn, ook in het geval van verkoop op afstand. Producten die niet zijn voorzien van de vermelding “Alleen voor professioneel gebruik” worden geacht ook bestemd te zijn voor niet-professionele gebruikers en consumenten in de zin van deze verordening en Verordening (EU) 2023/988.
De fabrikant toont klanten, voordat zij door een verkoopovereenkomst gebonden zijn, op zichtbare wijze de informatie die op grond van deze verordening moet worden vermeld, ook in het geval van verkoop op afstand.
6. Bij het op de markt aanbieden van een product zorgt de fabrikant ervoor dat het vergezeld gaat van algemene productinformatie, gebruiksaanwijzingen en veiligheidsinformatie zoals bedoeld in bijlage IV in een door de betrokken lidstaat te bepalen taal of, bij ontstentenis daarvan, in een taal die de gebruikers gemakkelijk kunnen begrijpen.
7. Uiterlijk 18 maanden na de datum van inwerkingtreding van de in artikel 75, lid 1, bedoelde gedelegeerde handeling stelt de fabrikant een in artikel 76 bedoeld digitaal productpaspoort beschikbaar via het in artikel 75 bedoelde systeem voor een digitaal productpaspoort voor de bouw, verbonden met een gegevensdrager zoals bedoeld in artikel 18, lid 2, punt g).
8. Om voor de beschikbaarheid te zorgen van reserveonderdelen die niet algemeen op de markt verkrijgbaar zijn, is de Commissie bevoegd overeenkomstig artikel 89 gedelegeerde handelingen vast te stellen teneinde deze verordening aan te vullen door voor bepaalde productfamilies en -categorieën fabrikanten de verplichting op te leggen specifieke reserveonderdelen die niet algemeen beschikbaar zijn voor de producten die zij in de handel brengen, op de markt aan te bieden.
De verplichting die is vastgelegd in de in de eerste alinea van dit lid bedoelde gedelegeerde handelingen geldt voor een periode van tien jaar nadat het laatste product van het type in kwestie in de handel is gebracht, tenzij in de gedelegeerde handeling een andere periode is vastgesteld.
Fabrikanten op wie de in de eerste alinea vastgestelde verplichting van toepassing is, bieden de reserveonderdelen aan met een redelijk korte leveringsperiode, tegen een redelijke en niet-discriminerende prijs, en stellen het publiek daarvan in kennis.
9. Om transparantie voor gebruikers te waarborgen en duurzame producten te bevorderen, is de Commissie bevoegd overeenkomstig artikel 89 gedelegeerde handelingen vast te stellen om deze verordening aan te vullen door specifieke etiketteringsvoorschriften inzake ecologische duurzaamheid vast te stellen voor bepaalde productfamilies en -categorieën wanneer aan de volgende voorwaarden is voldaan:
a)
het product wordt doorgaans door consumenten gekozen of gekocht, en
b)
het product heeft over zijn gehele levenscyclus geen significant verschillende algemene milieuprestaties afhankelijk van de installatie ervan.
De etikettering is gebaseerd op de prestaties van het product, zoals beoordeeld overeenkomstig artikel 5, lid 1, of artikel 6, lid 1, en bevat consumentvriendelijke informatie die voor niet-deskundigen begrijpelijk is.
10. In de in lid 9 bedoelde gedelegeerde handelingen wordt bepaald hoe de fabrikant het etiket moet aanbrengen, door het volgende te specificeren:
a)
de inhoud van het etiket;
b)
de opmaak van het etiket, rekening houdend met de zichtbaarheid en leesbaarheid ervan;
c)
```

### eu-construction-products-regulation-2024-3110 p-1124c7816862a4b1c03d93b1 (context by lk-0759ebc5-0d68-498e-bcb7-0221d7de1144, lk-13bb9a03-628c-4571-96ae-7a29c3788bd8, lk-3386ab91-d2ae-4a2a-a9db-5183ee4b6c66)

```text
de wijze waarop het etiket moet worden getoond aan klanten, ook in het geval van verkoop op afstand;
d)
indien passend, de elektronische middelen die moeten worden gebruikt om etiketten te genereren.
11. Een fabrikant die van mening is of redenen heeft om aan te nemen dat een door hem in de handel gebracht product niet conform zijn aangegeven prestaties is of niet aan de eisen van deze verordening voldoet, neemt onmiddellijk de nodige corrigerende maatregelen om ervoor te zorgen dat dat wel het geval is of het product zo nodig uit de handel te nemen of terug te roepen. Wanneer het probleem verband houdt met een geleverde component of een extern verleende dienst, stelt de fabrikant de leverancier of dienstverlener en de bevoegde nationale autoriteit van de fabrikant daarvan in kennis.
12. Indien het product een risico vormt, stelt de fabrikant alle gemachtigden, importeurs, distributeurs, fulfilmentdienstverleners en onlinemarktplaatsen die bij de distributie betrokken zijn, alsook de bevoegde nationale autoriteiten van de lidstaten waar de fabrikant of — voor zover hem bekend — andere marktdeelnemers het product op de markt hebben aangeboden zonder onnodige vertraging en ten laatste binnen drie werkdagen daarvan in kennis. De fabrikant verstrekt daartoe alle nuttige details en specificeert met name het type non-conformiteit, de frequentie van de ongevallen of incidenten en de genomen of aanbevolen corrigerende maatregelen. In geval van risico’s die worden veroorzaakt door producten die al in handen zijn van een eindgebruiker of consument die niet rechtstreeks kan worden geïdentificeerd of benaderd, verspreidt de fabrikant informatie over passende maatregelen om de risico’s weg te nemen of, indien dat niet mogelijk is, te beperken, via de media en andere passende kanalen, waarbij een zo breed mogelijk bereik wordt gewaarborgd. In geval van een ernstig risico moet de fabrikant het product op eigen kosten uit de handel nemen en terugroepen.
```

### eu-construction-products-regulation-2024-3110 p-7a3354b6acd775a90c590c84 (context by lk-7745a3f9-2388-42fb-9c31-fbbd745b99db)

```text
c)
de fabrikant aan de eisen van artikel 22, leden 5, 6 en 7, heeft voldaan.
4. Wanneer een gemachtigde vaststelt dat er sprake is van een in lid 3 van dit artikel bedoelde non-conformiteit, verzoekt hij de fabrikant te handelen overeenkomstig artikel 22, leden 11 en 12.
```

### eu-construction-products-regulation-2024-3110 p-fc15bd1e9519519555fa95ef (cited by lk-7745a3f9-2388-42fb-9c31-fbbd745b99db)

```text
Artikel 24
Verplichtingen van importeurs
1. Importeurs mogen alleen producten in de handel brengen die aan de voorschriften van deze verordening voldoen.
2. Alvorens een product in de handel te brengen, zorgt de importeur ervoor dat de naleving van de toepasselijke voorschriften door het product en de prestaties van het product met betrekking tot de relevante essentiële kenmerken overeenkomstig artikel 22, leden 1 en 2, door de fabrikant werden aangetoond.
De importeur zorgt ervoor dat:
a)
de fabrikant de in artikel 22, lid 3, bedoelde technische documentatie heeft opgesteld;
b)
het product voorzien is van de CE-markering en van de etikettering overeenkomstig artikel 22, lid 9;
c)
het product vergezeld gaat van de prestatie- en conformiteitsverklaring dan wel dat de verklaring beschikbaar is overeenkomstig artikel 16, lid 1 of 2, en
d)
de fabrikant aan de eisen van artikel 22, leden 5, 6 en 7, heeft voldaan.
3. De importeur controleert of het gebruik van het product door de fabrikant is aangegeven, en zorgt ervoor dat het product vergezeld gaat van de algemene productinformatie, een gebruiksaanwijzing en veiligheidsinformatie zoals vermeld in bijlage IV, in een door de betrokken lidstaat bepaalde taal of, bij ontstentenis daarvan, in een taal die de gebruikers gemakkelijk kunnen begrijpen. De importeur toont de klanten, voordat zij door een verkoopovereenkomst gebonden zijn, op zichtbare wijze de informatie die op grond van deze verordening of geharmoniseerde technische specificaties moet worden verstrekt, ook in het geval van verkoop op afstand.
4. Gedurende de periode dat een product onder zijn verantwoordelijkheid valt, zorgt de importeur ervoor dat de opslag- en vervoersomstandigheden de conformiteit met de prestatie- en conformiteitsverklaring of de naleving van andere voorschriften van deze verordening niet in het gedrang brengen.
5. Indien een importeur van mening is of redenen heeft om aan te nemen dat een product niet conform de prestatie- en conformiteitsverklaring is of niet voldoet aan andere toepasselijke voorschriften van deze verordening, brengt de importeur het product niet in de handel zolang het niet in overeenstemming is met de bijgevoegde prestatie- en conformiteitsverklaring en aan de andere toepasselijke voorschriften van deze verordening voldoet, of zolang de prestatie- en conformiteitsverklaring niet is gecorrigeerd. Wanneer het product een risico vertoont, brengt de importeur bovendien de fabrikant en de verantwoordelijke bevoegde nationale autoriteit daarvan op de hoogte.
6. De importeur vermeldt zijn naam, geregistreerde handelsnaam of geregistreerde merknaam, vestigingsplaats, contactadres en, indien beschikbaar, elektronische communicatiemiddelen hetzij op het product, of wanneer dat niet mogelijk is, op de verpakking of in een bij het product gevoegd document.
7. De importeur onderzoekt klachten en houdt zo nodig een register bij van klachten, non-conforme producten en uit de handel genomen of teruggeroepen producten, en houdt de fabrikanten en distributeurs op de hoogte van dat toezicht.
8. Importeurs die van mening zijn of redenen hebben om aan te nemen dat een door hen in de handel gebracht product niet conform zijn aangegeven prestaties is of niet aan andere toepasselijke voorschriften van deze verordening voldoet, nemen onmiddellijk de nodige corrigerende maatregelen om dat product conform te maken of zo nodig uit de handel te nemen of terug te roepen. Wanneer het product een risico inhoudt, brengen importeurs bovendien de bevoegde nationale autoriteiten van de lidstaten waar zij het product op de markt hebben aangeboden daarvan onmiddellijk op de hoogte, waarbij zij in het bijzonder de niet-conformiteit en alle genomen corrigerende maatregelen uitvoerig beschrijven.
9. Importeurs die aan eindgebruikers verkopen, voldoen ook aan de verplichtingen die op distributeurs rusten.
```

### eu-construction-products-regulation-2024-3110 p-3eda4c6eea7433151e5a475c (context by lk-7745a3f9-2388-42fb-9c31-fbbd745b99db)

```text
Artikel 25
Verplichtingen van distributeurs
1. Distributeurs die producten op de markt aanbieden, betrachten de nodige zorgvuldigheid in verband met de voorschriften van deze verordening.
2. Alvorens een product op de markt aan te bieden, controleren distributeurs of:
a)
het product indien vereist voorzien is van de CE-markering en van de etikettering overeenkomstig artikel 22, lid 9;
b)
het product indien vereist vergezeld gaat van een prestatie- en conformiteitsverklaring, dan wel of de verklaring beschikbaar is overeenkomstig artikel 16, lid 2;
c)
het product vergezeld gaat van de algemene productinformatie, een gebruiksaanwijzing en veiligheidsinformatie overeenkomstig artikel 22, lid 6, in een taal die de eindgebruikers in de lidstaat waar het product op de markt zal worden aangeboden, gemakkelijk kunnen begrijpen;
d)
de fabrikant en de importeur aan de eisen van artikel 22, leden 5 en 7, respectievelijk artikel 24, lid 6, hebben voldaan.
3. De distributeur toont de klanten voordat zij door een verkoopovereenkomst gebonden zijn, op zichtbare wijze de informatie die op grond van deze verordening moet worden verstrekt, ook in het geval van verkoop op afstand.
4. Indien een distributeur van mening is of redenen heeft om aan te nemen dat een product niet conform zijn aangegeven prestaties is of niet aan andere toepasselijke voorschriften van deze verordening voldoet, biedt de distributeur het product niet op de markt aan zolang het niet conform de bijgevoegde prestatie- en conformiteitsverklaring is en niet aan de andere toepasselijke voorschriften van deze verordening voldoet. Wanneer het product een risico vertoont, brengt de distributeur bovendien de fabrikant en de verantwoordelijke bevoegde nationale autoriteiten daarvan op de hoogte.
5. Gedurende de periode dat een product onder zijn verantwoordelijkheid valt, zorgt de distributeur ervoor dat de opslag- en vervoersomstandigheden de conformiteit van het product met zijn aangegeven prestaties en de naleving van andere toepasselijke voorschriften van deze verordening niet in het gedrang brengen.
6. Een distributeur die van mening is of redenen heeft om aan te nemen dat een door hem op de markt aangeboden product niet conform zijn aangegeven prestaties is of niet aan andere toepasselijke voorschriften van deze verordening voldoet, zorgt ervoor dat de nodige corrigerende maatregelen worden genomen om dat product conform te maken of zo nodig uit de handel te nemen of terug te roepen. Wanneer het product een risico inhoudt, brengt de distributeur bovendien de bevoegde nationale autoriteiten van de lidstaten waar hij het product op de markt heeft aangeboden daarvan onmiddellijk op de hoogte, waarbij hij in het bijzonder de niet-conformiteit en alle genomen corrigerende maatregelen gedetailleerd beschrijft.
```

### eu-construction-products-regulation-2024-3110 p-b7b42960d84f0e265c4c0031 (context by lk-a04364a2-b974-4cea-bb55-3d9d1128e961, lk-d0937c1c-9f4f-4d86-b1a5-391a5ef4a38c)

```text
Artikel 2
Toepassingsgebied
1. Deze verordening is van toepassing op bouwproducten, met inbegrip van gebruikte producten, en op:
a)
belangrijke onderdelen van producten; alsook
b)
onderdelen of materialen die bestemd zijn om te worden gebruikt voor onder deze verordening vallende producten, indien de fabrikant van die onderdelen of materialen daarom verzoekt.
2. Deze verordening is niet van toepassing op:
a)
liften die het voorwerp zijn van Richtlijn 2014/33/EU van het Europees Parlement en de Raad (21), roltrappen of componenten daarvan;
b)
vereisten of prestatiebeoordeling die onder Richtlijn (EU) 2020/2184 van het Europees Parlement en de Raad (22) vallen en die onder de in artikel 11, lid 8, van die richtlijn bedoelde gedelegeerde handelingen van de Commissie vallen.
3. De lidstaten kunnen binnen het toepassingsgebied van deze verordening vallende producten die in de handel worden gebracht in de ultraperifere gebieden van de Unie in de zin van artikel 349 VWEU, vrijstellen van de toepassing van deze verordening. De lidstaten stellen de Commissie en de andere lidstaten in kennis van de nationale wettelijke en bestuursrechtelijke bepalingen waarbij dergelijke vrijstellingen worden verleend. Zij zorgen ervoor dat vrijgestelde producten niet voorzien zijn van de in artikel 17 bedoelde CE-markering. Producten die op basis van die vrijstelling in de handel worden gebracht, worden niet geacht in de Unie in de handel te zijn gebracht in de zin van deze verordening.
```

### eu-construction-products-regulation-2024-3110 p-d280928a2a8c580ab0ff56da (cited by lk-a04364a2-b974-4cea-bb55-3d9d1128e961, lk-d0937c1c-9f4f-4d86-b1a5-391a5ef4a38c)

```text
Artikel 3
Definities
Voor de toepassing van deze verordening wordt verstaan onder:
1)
“bouwproduct”: elk gevormd of vormloos fysiek item — met inbegrip van 3D-geprinte producten — dat of een kit die in de handel wordt gebracht, onder meer door levering op de bouwplaats, om blijvend te worden verwerkt in bouwwerken of delen daarvan, met uitzondering van items die eerst in een kit of ander bouwproduct moeten worden geïntegreerd voordat zij blijvend in bouwwerken worden verwerkt;
2)
“product”: een bouwproduct of ander item dat binnen het toepassingsgebied van deze verordening valt, zoals bepaald in artikel 2;
3)
“blijvend”: bedoeld om na voltooiing van het bouw- of renovatieproces deel te blijven uitmaken van het bouwwerk of delen daarvan;
4)
“op de markt aanbieden”: het in het kader van een handelsactiviteit, al dan niet tegen betaling, verstrekken van een product met het oog op distributie of gebruik op de markt van de Unie, ongeacht of dat in het kader van het verlenen van een dienst plaatsvindt;
5)
“in de handel brengen”: het voor het eerst in de Unie op de markt aanbieden van een product of het voor het eerst op de Uniemarkt aanbieden van een gebruikt product na de de-installatie ervan;
6)
“prestaties”: de mate waarin een product bepaalde schaalbare essentiële kenmerken heeft;
7)
“essentiële kenmerken”: de kenmerken van het product die betrekking hebben op de in bijlage I vermelde fundamentele eisen voor bouwwerken, en de kenmerken die zijn opgenomen in de lijst van vooraf bepaalde essentiële milieukenmerken in bijlage II;
8)
“productvereiste”: een kenmerk zoals opgenomen in bijlage III dat een product moet hebben voordat het in de handel kan worden gebracht;
9)
```

### eu-construction-products-regulation-2024-3110 p-6c6e992fbe69df93d9286223 (context by lk-a04364a2-b974-4cea-bb55-3d9d1128e961, lk-d0937c1c-9f4f-4d86-b1a5-391a5ef4a38c)

```text
“marktdeelnemer”: de fabrikant, de gemachtigde, de importeur, de distributeur, de fulfilmentdienstverlener of een andere natuurlijke of rechtspersoon die onder deze verordening valt met betrekking tot de vervaardiging of herproductie van producten, met inbegrip van te hergebruiken producten, of het op de markt aanbieden van die producten, overeenkomstig deze verordening;
10)
“fabrikant”: een fabrikant zoals gedefinieerd in artikel 3, punt 8, van Verordening (EU) 2019/1020;
11)
“3D-dataset”: een reeks numerieke gegevens die de vorm van een object beschrijven aan de hand van de buitenafmetingen en de holten ervan;
12)
“bouwwerken”: gebouwen en civieltechnische werken die zich boven of in de grond of het water kunnen bevinden, met inbegrip van, maar niet beperkt tot, wegen, bruggen, tunnels, masten en andere voorzieningen voor het transport van elektriciteit, communicatiekabels, pijpleidingen, aquaducten, dammen, luchthavens, havens, waterwegen en installaties die de basis vormen voor spoorwegrails;
13)
“niveau”: het resultaat van de prestatiebeoordeling van een product, met betrekking tot de essentiële kenmerken daarvan, uitgedrukt in een numerieke waarde;
14)
“klasse”: een reeks niveaus voor de prestaties van een product, die wordt begrensd door een minimum- en een maximumprestatiewaarde;
15)
“drempelniveau”: een minimum- of maximumprestatieniveau van een product met betrekking tot een bepaald essentieel kenmerk;
16)
“belangrijk onderdeel”: een onderdeel dat wordt gebruikt als component of reserveonderdeel van een product en dat in een geharmoniseerde technische specificatie is gespecificeerd als essentieel voor de karakterisering, veiligheid of prestaties van een product;
17)
“kit”: een product dat door één marktdeelnemer in de handel wordt gebracht als een set van ten minste twee afzonderlijke items, die op zichzelf geen product hoeven te zijn, en die bedoeld zijn om samen in het bouwwerk te worden verwerkt;
18)
“Europees beoordelingsdocument” of “EBD”: een document dat door de organisatie van technischebeoordelingsinstanties is vastgesteld met het oog op afgifte van Europese technische beoordelingen;
19)
```

### eu-construction-products-regulation-2024-3110 p-9e020d608720c08c66aa47db (context by lk-a51811ca-af35-4f11-8be3-53421237e655, lk-bb354aa1-b5b0-4b8a-8f40-4f69c4e8fb38, lk-c1199f17-3760-4e31-bd8e-80f8403dc965, lk-c7bd5101-97ad-4b13-990e-46c633696aba)

```text
“producttype”: het abstracte model van afzonderlijke producten, dat wordt bepaald door het beoogde gebruik en een reeks kenmerken die elke wijziging met betrekking tot de prestaties of de naleving van de in of in overeenstemming met deze verordening vastgestelde productvereisten uitsluiten, waarbij identieke producten van verschillende fabrikanten tot verschillende producttypen behoren;
28)
“stand van de techniek”: een manier om een bepaald doel te bereiken die ofwel de meest doeltreffende en geavanceerde is, ofwel die benadert, of een manier die momenteel mogelijk is door toepassing van gangbare technologieën, ongeacht of dat de technologisch meest geavanceerde oplossing is;
29)
“recycling”: recycling zoals gedefinieerd in artikel 3, punt 17, van Richtlijn 2008/98/EG;
30)
“fulfilmentdienstverlener”: een fulfilmentdienstverlener zoals gedefinieerd in artikel 3, punt 11, van Verordening (EU) 2019/1020;
31)
“productfamilie”: alle producttypen die behoren tot een van de in bijlage VII vermelde families;
32)
“productcategorie”: een subgroep van de producttypen van een bepaalde productfamilie die de producttypen omvat die een bepaald beoogd gebruik gemeen hebben, zoals gespecificeerd in geharmoniseerde technische specificaties of Europese beoordelingsdocumenten;
33)
“productiecontrole in de fabriek”: de gedocumenteerde, voortdurende en interne productiecontrole in een productie-installatie met betrekking tot bepaalde parameters of kwaliteitsaspecten, die de specifieke kenmerken van een respectieve productfamilie of -categorie en productieprocessen weerspiegelen, en die gericht is op de bestendigheid van de prestaties of op de voortdurende conformiteit met de productvereisten, uitgevoerd overeenkomstig bijlage IX;
34)
“importeur”: een importeur zoals gedefinieerd in artikel 3, punt 9, van Verordening (EU) 2019/1020;
35)
“distributeur”: een natuurlijke of rechtspersoon in de toeleveringsketen, anders dan de fabrikant of de importeur, die een product op de markt aanbiedt, onder meer door producten in het kader van een handelsactiviteit, al dan niet tegen betaling, aan klanten of installateurs te koop, te huur of in huurkoop aan te bieden of producten uit te stallen, onder meer via verkoop op afstand;
36)
“gemachtigde”: een in de Unie gevestigde natuurlijke persoon of rechtspersoon die bij schriftelijk mandaat door een fabrikant is gemachtigd om namens die fabrikant nader omschreven taken te vervullen in verband met de verplichtingen van de fabrikant uit hoofde van deze verordening;
37)
```

### eu-construction-products-regulation-2024-3110 p-6408277dac016b3d4a0500f1 (cited by lk-a51811ca-af35-4f11-8be3-53421237e655, lk-bb354aa1-b5b0-4b8a-8f40-4f69c4e8fb38, lk-c1199f17-3760-4e31-bd8e-80f8403dc965, lk-c7bd5101-97ad-4b13-990e-46c633696aba)

```text
“afzonderlijk vervaardigd”: het feit dat, vanwege de specificaties van de klant, het productieproces moet worden aangepast ten opzichte van alle andere producten die door de betrokken marktdeelnemer voor andere klanten worden vervaardigd;
38)
“micro-onderneming”: een micro-onderneming zoals gedefinieerd in artikel 2, lid 3, van de bijlage bij Aanbeveling 2003/361/EG van de Commissie (23);
39)
“als maatwerk vervaardigd”: het feit dat er, vanwege de specificaties van de klant, sprake is van een verschil in afmetingen of materiaal ten opzichte van alle andere producten die door de betrokken marktdeelnemer voor andere klanten worden vervaardigd;
40)
“permalink”: een internetlink naar een website die zowel wat inhoud als adres betreft stabiel is (“URL”);
41)
“gegevensdrager”: een streepjescode, een tweedimensionaal symbool of een ander medium voor automatische vergaring van identificatiegegevens dat met een apparaat kan worden gelezen;
42)
“geharmoniseerde technische specificaties”: de geharmoniseerde prestatienormen die verplicht zijn gesteld voor de toepassing van deze verordening overeenkomstig artikel 5, lid 8, de in artikel 6, lid 1, bedoelde uitvoeringshandelingen en de in artikel 7, lid 1, artikel 9, lid 3, en artikel 10, lid 2, bedoelde gedelegeerde handelingen;
43)
“Europese normalisatieorganisatie”: een Europese normalisatieorganisatie zoals gedefinieerd in artikel 2, punt 8, van Verordening (EU) nr. 1025/2012;
44)
“niet-seriematig productieproces”: een proces dat noch hoofdzakelijk is geautomatiseerd noch hoofdzakelijk wordt uitgevoerd met behulp van assemblagelijntechnieken, noch heel vaak wordt herhaald in vergelijking met het productievolume door de betrokken marktdeelnemer of de marktdeelnemers die deel uitmaken van dezelfde groep ondernemingen, onder de gezamenlijke zeggenschap van een natuurlijke of rechtspersoon, of onder dezelfde organisatiestructuur;
45)
“uit de handel nemen”: het uit de handel nemen zoals gedefinieerd in artikel 3, punt 23, van Verordening (EU) 2019/1020;
46)
“terugroepen”: het terugroepen zoals gedefinieerd in artikel 3, punt 22, van Verordening (EU) 2019/1020;
47)
```

### eu-construction-products-regulation-2024-3110 p-68917095a03f269d5fddb656 (context by lk-a51811ca-af35-4f11-8be3-53421237e655, lk-bb354aa1-b5b0-4b8a-8f40-4f69c4e8fb38, lk-c1199f17-3760-4e31-bd8e-80f8403dc965, lk-c7bd5101-97ad-4b13-990e-46c633696aba)

```text
“onlinemarktplaats”: een aanbieder van een tussenhandelsdienst die gebruikmaakt van een online interface waarmee klanten overeenkomsten op afstand met marktdeelnemers kunnen sluiten voor de verkoop van producten;
48)
“online interface”: een online interface zoals gedefinieerd in artikel 3, punt 15, van Verordening (EU) 2019/1020;
49)
“leverancier”: een natuurlijke of rechtspersoon die grondstoffen, intermediaire producten of gebruikte producten levert aan fabrikanten of aan andere personen die grondstoffen, intermediaire producten of gebruikte producten aan fabrikanten leveren;
50)
“dienstverlener”: een natuurlijke of rechtspersoon die een dienst verleent aan een fabrikant of een leverancier van een belangrijk onderdeel, op voorwaarde dat de dienst relevant is voor de vervaardiging van producten, met inbegrip van het ontwerp ervan of, in het geval van gebruikte producten, de de-installatie ervan;
51)
“accreditatie”: accreditatie zoals gedefinieerd in artikel 2, punt 10, van Verordening (EG) nr. 765/2008;
52)
“markttoezichtautoriteit”: een markttoezichtautoriteit zoals gedefinieerd in artikel 3, punt 4, van Verordening (EU) 2019/1020;
53)
“levenscyclus”: de opeenvolgende en onderling gerelateerde fasen van de levensduur van een product, vanaf de aanschaf van de grondstof of de opwekking uit natuurlijke hulpbronnen, of, in het geval van producten die eerder in bouwwerken zijn verwerkt, vanaf de laatste de-installatie uit het bouwwerk, tot de definitieve verwijdering;
54)
“centraal contactpunt”: de instantie die is aangewezen als aanspreekpunt voor contacten met de Commissie en andere lidstaten over kwesties in verband met bouwproducten;
55)
“aangemelde instantie”: een conformiteitsbeoordelingsinstantie die gemachtigd is taken van derden bij het beoordelings- en verificatieproces uit hoofde van deze verordening te verrichten en die naar behoren is aangemeld;
56)
“aanmeldende autoriteit”: de enige overheidsinstantie die belast is met de aanmelding van en het toezicht op aangemelde instanties, die wordt aangewezen overeenkomstig deze verordening;
57)
```

