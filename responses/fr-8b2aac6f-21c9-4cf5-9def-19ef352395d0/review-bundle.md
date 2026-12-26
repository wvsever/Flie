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
  "seconds": 17.8,
  "detail": "run by the remote factory executor at 77b0ab4378470041498a21f4c180fc92651f155f"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 9.4,
  "detail": "run by the remote factory executor at 77b0ab4378470041498a21f4c180fc92651f155f"
 }
]
```

## lk-1990a6ce-16d6-4e22-bcf3-4efb01187343

- inputSha256: `faf6eb5f34b57470202bfc3e141a2d0ce6714f353979a503c1537265efbf4452`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-b3ad709470042de5f5b142d1 (context), eu-machinery-regulation-2023-1230/p-3e3e9852e8b16d78265f85ec (cited), eu-machinery-regulation-2023-1230/p-d4f513a48512a6b07adf031c (context)

```json
{"schemaVersion":"1.1.0","id":"lk-1990a6ce-16d6-4e22-bcf3-4efb01187343","kind":"obligation","title":"Static and dynamic tests of ready-to-use lifting machinery","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-3e3e9852e8b16d78265f85ec","quote":"De in punt 4.1.2.3 bedoelde statische en dynamische tests moeten worden uitgevoerd op alle bedrijfsklare hijs- of hefmachines of verwante producten."},{"id":"e2","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-3e3e9852e8b16d78265f85ec","quote":"De fabrikant moet op het tijdstip van het in de handel brengen of van de eerste inbedrijfstelling van hijs- of hefmachines of verwante producten, waaronder hijs- of hefgereedschappen alle passende maatregelen nemen of laten nemen teneinde te waarborgen dat de bedrijfsklare machines of verwante producten, waaronder bedrijfsklare hijs- of hefgereedschappen, ongeacht of deze met mankracht of machinaal werken, hun gespecificeerde functies veilig kunnen verrichten."},{"id":"e3","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-3e3e9852e8b16d78265f85ec","quote":"Wanneer de machines of verwante producten niet kunnen worden gemonteerd in de lokalen van de fabrikant, moeten de nodige maatregelen worden genomen op de plaats van gebruik door de fabrikant. In het tegengestelde geval kunnen zij worden genomen hetzij in de ruimten van de fabrikant hetzij op de plaats van gebruik."}],"actor":{"text":"Manufacturer of lifting machinery or related products, including lifting accessories","evidenceIds":["e1","e2"]},"action":{"text":"Take or have taken the appropriate measures of Annex III 4.1.3, including that the static and dynamic tests referred to in point 4.1.2.3 are carried out on all ready-to-use lifting machinery or related products.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Where the machinery or related products cannot be assembled at the manufacturer's premises, the manufacturer takes the necessary measures at the place of use; otherwise they may be taken either at the manufacturer's premises or at the place of use.","evidenceIds":["e3"]}],"timing":[{"text":"At the time of placing on the market or first putting into service.","evidenceIds":["e2"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","General application of Regulation (EU) 2023/1230 is 20 January 2027, subject to exceptions and transitional provisions. Manufacturer duties are not automatically site employer duties. No executable rule.","LR5 improvement 2026-12-26: added the timing (placing on the market or first putting into service) and the place-of-use rule of Annex III 4.1.3 (e2, e3); the action now follows the text, under which the manufacturer takes or has taken the measures and the tests 'must be carried out', rather than requiring the manufacturer to perform them itself."]}
```

## lk-21b62d3e-632a-4720-b77b-756b21a8f3a5

- inputSha256: `7a1708a6156d89c7cb0b2b1a8d8268760ba5ac83d8c0f399fa2f503cc622deac`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-470c156abe3e23768e77bd1b (context), eu-machinery-regulation-2023-1230/p-4023a7a952d2b92b682aefce (cited), eu-machinery-regulation-2023-1230/p-974808e79cb20f74b05ec169 (context), eu-machinery-regulation-2023-1230/p-ca75f58fe122a5869e3a4a0d (context), eu-machinery-regulation-2023-1230/p-9b20d7c1cae891f341f9b7f8 (cited), eu-machinery-regulation-2023-1230/p-204768b46726578da6f94b94 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-21b62d3e-632a-4720-b77b-756b21a8f3a5","kind":"obligation","title":"Regulation: internal production control CE marking","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-4023a7a952d2b92b682aefce","quote":"De fabrikant moet de CE-markering aanbrengen op elke afzonderlijke eenheid van de machine of het verwante product die aan de toepasselijke eisen van deze verordening voldoet."},{"id":"e2","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-9b20d7c1cae891f341f9b7f8","quote":"Indien dit door de aard van de machine of het verwante product niet mogelijk of niet gerechtvaardigd is, wordt de CE-markering aangebracht op de verpakking en in de documenten die de machine of het verwante product vergezellen."},{"id":"e3","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-9b20d7c1cae891f341f9b7f8","quote":"De CE-markering wordt aangebracht voordat de machine of het verwante product in de handel gebracht of in bedrijf gesteld wordt."},{"id":"e4","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-4023a7a952d2b92b682aefce","quote":"De in punt 4 vervatte verplichtingen van de fabrikant kunnen namens en onder de verantwoordelijkheid van de fabrikant worden vervuld door de gemachtigde van de fabrikant, op voorwaarde dat deze in het mandaat gespecificeerd zijn."}],"actor":{"text":"Manufacturer applying internal production control; under Annex VI point 5 the manufacturer's authorised representative may fulfil this on behalf and under the responsibility of the manufacturer where the mandate specifies it.","evidenceIds":["e1","e4"]},"action":{"text":"Affix CE marking to each individual unit of machinery or related product meeting applicable regulatory requirements.","evidenceIds":["e1"]},"exceptions":[{"text":"Where marking on the machinery or related product is not possible or not warranted because of its nature, the CE marking is affixed to the packaging and to the accompanying documents (art. 24(1)).","evidenceIds":["e2"]}],"timing":[{"text":"Before the machinery or related product is placed on the market or put into service (art. 24(2)).","evidenceIds":["e3"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","General application of Regulation (EU) 2023/1230 is 20 January 2027, subject to exceptions and transitional provisions. Manufacturer duties are not automatically site employer duties. No executable rule.","LR5 improvement 2026-12-26: added the packaging and accompanying-documents alternative of art. 24(1) (e2), the timing of art. 24(2) (e3) and Annex VI point 5 (e4): the manufacturer's authorised representative may fulfil this obligation on behalf and under the responsibility of the manufacturer where the mandate specifies it; the manufacturer remains responsible."]}
```

## lk-23b12f89-dc46-4603-8cee-d873e3af4329

- inputSha256: `29ef57c8b787a7949deeaec7c2098f38486e9724944693be5c6c006486917147`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-eb6494963134e48457d868aa (context), eu-machinery-regulation-2023-1230/p-49d3530850faec79943018a5 (cited), eu-machinery-regulation-2023-1230/p-b3ad709470042de5f5b142d1 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-23b12f89-dc46-4603-8cee-d873e3af4329","kind":"threshold","title":"Textile lifting rope sling and webbing working coefficient","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-49d3530850faec79943018a5","quote":"de gebruikscoëfficiënt van kabels, stroppen of banden van textielvezel hangt af van het materiaal, de wijze van vervaardiging, de afmetingen en het gebruik. De coëfficiënt moet zodanig worden gekozen dat een adequaat veiligheidsniveau is gewaarborgd; deze coëfficiënt bedraagt in de regel 7, op voorwaarde dat de gebruikte materialen van een zeer goede, gecontroleerde kwaliteit zijn en dat de wijze van vervaardiging geschikt is voor het beoogde gebruik. Indien zulks niet het geval is, heeft de coëfficiënt in het algemeen een hogere waarde om een gelijkwaardig veiligheidsniveau te bieden. Kabels, stroppen of banden van textielvezel mogen geen knopen, splitsen of verbindingen hebben, behalve aan het uiteinde van de strop of aan de verbinding van een gesloten strop/lus;"}],"actor":{"text":"Manufacturer of machinery or related product within the scope of the cited provision","evidenceIds":["e1"]},"action":{"text":"Select adequate coefficient based on material, manufacture, dimensions and use; normally seven with verified high-quality material and suitable manufacture, generally higher otherwise for equivalent safety. Restrict knots, splices and joins to stated end or closed sling joining locations.","evidenceIds":["e1"]},"conditions":[{"text":"Normal value applies with very good controlled material quality and manufacture suitable for intended use.","evidenceIds":["e1"]}],"exceptions":[{"text":"Otherwise generally use higher coefficient for equivalent safety.","evidenceIds":["e1"]}],"quantities":[{"text":"Normally 7 subject to stated conditions.","evidenceIds":["e1"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","General application of Regulation (EU) 2023/1230 is 20 January 2027, subject to exceptions and transitional provisions. Manufacturer duties are not automatically site employer duties. No executable rule.","LR5 improvement 2026-12-26: split into lk-72f1bc73-57ad-4dca-a50b-771368c78c4a, lk-e9761e55-0872-46e9-b120-7ebc4dc83e3d; the successors also limit the rule to lifting accessories and their components (Annex III 4.1.2.5) and state the person-lifting doubling of Annex III 6.1.1."],"lifecycle":{"state":"SPLIT","reason":"Annex III 4.1.2.5(c) holds two separately testable rules: the working coefficient of textile-fibre ropes, slings or webbing and the ban on knots, splices or joins except at the sling end or the joining of an endless sling. Successors: lk-72f1bc73-57ad-4dca-a50b-771368c78c4a (the working coefficient); lk-e9761e55-0872-46e9-b120-7ebc4dc83e3d (the knots, splices and joins rule).","successorIds":["lk-72f1bc73-57ad-4dca-a50b-771368c78c4a","lk-e9761e55-0872-46e9-b120-7ebc4dc83e3d"]}}
```

## lk-2fe4cd3b-ad5e-46f4-bdf7-d1da90d9d5bd

- inputSha256: `ed4cacb8b212b95a15413edbf6e9485b879febc8a2e42b7394c469ee01260cbe`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-eb6494963134e48457d868aa (context), eu-machinery-regulation-2023-1230/p-49d3530850faec79943018a5 (cited), eu-machinery-regulation-2023-1230/p-b3ad709470042de5f5b142d1 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2fe4cd3b-ad5e-46f4-bdf7-d1da90d9d5bd","kind":"threshold","title":"Metal lifting rope assembly working coefficient","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-49d3530850faec79943018a5","quote":"de gebruikscoëfficiënt van het geheel van metalen kabel en kabeluiteinden moet zodanig worden gekozen dat een adequaat veiligheidsniveau is gewaarborgd; deze coëfficiënt bedraagt in de regel 5. De kabels mogen alleen aan de uiteinden een splits of lus hebben;"}],"actor":{"text":"Manufacturer of machinery or related product within the scope of the cited provision","evidenceIds":["e1"]},"action":{"text":"Select a working coefficient ensuring adequate safety, normally five; permit splices or loops only at rope ends.","evidenceIds":["e1"]},"conditions":[{"text":"Metal rope and end assembly.","evidenceIds":["e1"]}],"quantities":[{"text":"Normally 5; not an unconditional minimum.","evidenceIds":["e1"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","General application of Regulation (EU) 2023/1230 is 20 January 2027, subject to exceptions and transitional provisions. Manufacturer duties are not automatically site employer duties. No executable rule.","LR5 improvement 2026-12-26: split into lk-4e7ed8fe-b340-4825-a568-2af5ab4f3aa4, lk-4a70ea7e-858b-45cc-8899-8d24cc9a410f; the successors also limit the rule to lifting accessories and their components (Annex III 4.1.2.5) and state the person-lifting doubling of Annex III 6.1.1."],"lifecycle":{"state":"SPLIT","reason":"Annex III 4.1.2.5(a) holds two separately testable rules: the working coefficient of the metal rope and termination assembly and the rule that ropes may have a splice or loop only at their ends. Successors: lk-4e7ed8fe-b340-4825-a568-2af5ab4f3aa4 (the working coefficient); lk-4a70ea7e-858b-45cc-8899-8d24cc9a410f (the splice and loop rule).","successorIds":["lk-4e7ed8fe-b340-4825-a568-2af5ab4f3aa4","lk-4a70ea7e-858b-45cc-8899-8d24cc9a410f"]}}
```

## lk-4a70ea7e-858b-45cc-8899-8d24cc9a410f

- inputSha256: `4b0a759e36a7e66744ee547b68b5a64da5e9ec3280d50e0d162b0cdfe4ca3c99`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-eb6494963134e48457d868aa (cited), eu-machinery-regulation-2023-1230/p-49d3530850faec79943018a5 (cited), eu-machinery-regulation-2023-1230/p-b3ad709470042de5f5b142d1 (context), eu-machinery-regulation-2023-1230/p-bca7cd1444230586cce761ad (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4a70ea7e-858b-45cc-8899-8d24cc9a410f","kind":"prohibition","title":"Regulation (EU) 2023/1230, Annex III 4.1.2.5(a): metal ropes of lifting accessories may have a splice or loop only at their ends","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-49d3530850faec79943018a5","quote":"De kabels mogen alleen aan de uiteinden een splits of lus hebben;"},{"id":"e2","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-eb6494963134e48457d868aa","quote":"4.1.2.5. Hijs- of hefgereedschappen en de componenten ervan"},{"id":"e3","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-eb6494963134e48457d868aa","quote":"De kabels die rechtstreeks lasten dragen of ondersteunen mogen alleen aan de uiteinden een splits hebben. Splitsen zijn echter wel toegelaten in installaties die door hun ontwerp bestemd zijn om regelmatig aan andere gebruiksdoeleinden te worden aangepast."}],"actor":{"text":"Manufacturer of lifting accessories or their components using metal rope (Annex III 4.1.2.5).","evidenceIds":["e1","e2"]},"action":{"text":"Provide splices or loops in the metal ropes of lifting accessories only at the rope ends.","evidenceIds":["e1"]},"conditions":[{"text":"Metal rope in a lifting accessory or its component; ropes of lifting machinery that directly carry or support loads fall under point 4.1.2.4 instead.","evidenceIds":["e1","e2","e3"]}],"limitations":["Split on 2026-12-26 from lk-2fe4cd3b-ad5e-46f4-bdf7-d1da90d9d5bd; this record states only the splice and loop rule of Annex III 4.1.2.5(a); the working coefficient of the same point is lk-4e7ed8fe-b340-4825-a568-2af5ab4f3aa4.","Point 4.1.2.5(a) states no exception. The exception for installations designed to be regularly adapted to other uses belongs to point 4.1.2.4 (ropes of lifting machinery that directly carry or support loads, e3, stated in lk-719298bb-6914-4ca5-a449-b68b27d4d714) and is not applied here.","Regulation (EU) 2023/1230 applies generally from 20 January 2027 (art. 54, second paragraph; earlier dates listed in art. 54 concern other provisions). Under art. 52(1) Member States do not impede the making available of products placed on the market before that date in accordance with Directive 2006/42/EC. Manufacturer duties are not automatically site employer duties.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-2fe4cd3b-ad5e-46f4-bdf7-d1da90d9d5bd","evidenceIds":["e1"],"note":"Atomic successor: splices or loops in metal ropes only at the ends (Annex III 4.1.2.5(a), second sentence)."}]}
```

## lk-4e7ed8fe-b340-4825-a568-2af5ab4f3aa4

- inputSha256: `a97dc43d0d295a4dbc125d1da405991d9bb52a6008a04e2f08fe788e24658e78`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-eb6494963134e48457d868aa (cited), eu-machinery-regulation-2023-1230/p-49d3530850faec79943018a5 (cited), eu-machinery-regulation-2023-1230/p-b3ad709470042de5f5b142d1 (context), eu-machinery-regulation-2023-1230/p-bca7cd1444230586cce761ad (cited), eu-machinery-regulation-2023-1230/p-66e9b21b2aecce1ee3e7ffb4 (context), eu-machinery-regulation-2023-1230/p-f35c1dd7ba5047ff85262872 (cited), eu-machinery-regulation-2023-1230/p-3d5eb110efd7488dd3ad4f43 (context), eu-machinery-regulation-2023-1230/p-f37b26ad2cd5044b3162bb03 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4e7ed8fe-b340-4825-a568-2af5ab4f3aa4","kind":"threshold","title":"Regulation (EU) 2023/1230, Annex III 4.1.2.5(a): working coefficient of the metal rope and termination assembly of lifting accessories, normally 5","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-49d3530850faec79943018a5","quote":"de gebruikscoëfficiënt van het geheel van metalen kabel en kabeluiteinden moet zodanig worden gekozen dat een adequaat veiligheidsniveau is gewaarborgd; deze coëfficiënt bedraagt in de regel 5."},{"id":"e2","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-eb6494963134e48457d868aa","quote":"4.1.2.5. Hijs- of hefgereedschappen en de componenten ervan"},{"id":"e3","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-f35c1dd7ba5047ff85262872","quote":"De in de punten 4.1.2.4 en 4.1.2.5 bepaalde gebruikscoëfficiënten voor componenten zijn niet voldoende voor machines of verwante producten die bestemd zijn voor het heffen of hijsen van personen, en moeten in de regel worden verdubbeld."},{"id":"e4","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-bca7cd1444230586cce761ad","quote":"“gebruikscoëfficiënt”: rekenkundige verhouding tussen de door de fabrikant gegarandeerde last die door een component kan worden gehouden, en de maximale werklast die op de component is aangegeven;"}],"actor":{"text":"Manufacturer of lifting accessories or their components using metal rope and terminations (Annex III 4.1.2.5).","evidenceIds":["e1","e2"]},"action":{"text":"Choose the working coefficient of the assembly of metal rope and terminations so that an adequate level of safety is ensured.","evidenceIds":["e1"]},"conditions":[{"text":"Assembly of metal rope and terminations in a lifting accessory or its component.","evidenceIds":["e1","e2"]}],"exceptions":[{"text":"For machinery or related products intended for lifting persons, the working coefficients of points 4.1.2.4 and 4.1.2.5 are not sufficient and must as a rule be doubled (Annex III 6.1.1).","evidenceIds":["e3"]}],"quantities":[{"text":"Working coefficient as a rule 5, not an unconditional minimum; the working coefficient is the ratio between the load guaranteed by the manufacturer that the component can hold and the maximum working load marked on it (Annex III 4.1.1(c)).","evidenceIds":["e1","e4"]}],"limitations":["Split on 2026-12-26 from lk-2fe4cd3b-ad5e-46f4-bdf7-d1da90d9d5bd; this record states only the working coefficient of Annex III 4.1.2.5(a); the splice and loop rule of the same point is lk-4a70ea7e-858b-45cc-8899-8d24cc9a410f.","Point 4.1.2.5 governs lifting accessories and their components; the assembly of rope and terminations of lifting machinery that directly carry the load has its own coefficient (as a rule 5) in point 4.1.2.4, not stated here. Point 4.1.2.5(f) separately requires the manufacturer to carry out or have carried out appropriate tests for each type of component in points a) to d); that duty is not stated here. The person-lifting doubling of Annex III 6.1.1 is also stated in lk-db6083d0-4362-4c6c-8afe-5574611e55eb.","Regulation (EU) 2023/1230 applies generally from 20 January 2027 (art. 54, second paragraph; earlier dates listed in art. 54 concern other provisions). Under art. 52(1) Member States do not impede the making available of products placed on the market before that date in accordance with Directive 2006/42/EC. Manufacturer duties are not automatically site employer duties.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-2fe4cd3b-ad5e-46f4-bdf7-d1da90d9d5bd","evidenceIds":["e1"],"note":"Atomic successor: working coefficient of metal rope and terminations (Annex III 4.1.2.5(a), first sentence)."}]}
```

## lk-594a9f13-c4b1-4473-89d4-154db9b3cad2

- inputSha256: `fe755fa69df96f11507598543e08eb7e7f3199fe51c32824f63b9bae17c30f58`
- dependencyDigests: `{}`
- passages: eu-tachograph-regulation-165-2014/p-8d39a9e7e6dbd788df7ba00c (context), eu-tachograph-regulation-165-2014/p-0af81d151156b3b8cc50725d (cited), eu-tachograph-regulation-165-2014/p-9f04403be525c3644a10137e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-594a9f13-c4b1-4473-89d4-154db9b3cad2","kind":"exception","title":"Limited driving without driver card (Regulation 165/2014 art. 29(5))","jurisdiction":"EU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-0af81d151156b3b8cc50725d","quote":"Onder de in lid 4 genoemde omstandigheden kan de bestuurder gedurende ten hoogste 15 kalenderdagen, of gedurende een langere termijn als dit noodzakelijk is om het voertuig naar het bedrijf terug te rijden, zonder kaart blijven rijden, mits de bestuurder kan aantonen dat hij binnen die termijn de kaart niet kan overleggen of gebruiken."},{"id":"e2","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-0af81d151156b3b8cc50725d","quote":"Bij beschadiging, defect, verlies of diefstal van de bestuurderskaart"}],"actor":{"text":"Driver whose driver card is damaged, defective, lost or stolen (Article 29(4) circumstances)","evidenceIds":["e1","e2"]},"action":{"text":"May continue without card for up to 15 calendar days, or longer where necessary to return vehicle to premises, provided inability to present or use the card can be demonstrated.","evidenceIds":["e1"]},"conditions":[{"text":"The driver card is damaged, defective, lost or stolen (Article 29(4) circumstances), and the driver can demonstrate that the card cannot be presented or used during that period.","evidenceIds":["e1","e2"]}],"exceptions":[{"text":"Longer than 15 calendar days only when necessary to return the vehicle to the undertaking.","evidenceIds":["e1"]}],"limitations":["Archived Dutch consolidation of 31 December 2024. Verify current law, Regulation 561/2006 scope, national procedures, derogations, amendments and cross-references; this proposition does not establish that a specific construction journey is in scope.","The printouts and entries the driver must make while the card is damaged, defective, lost or stolen are a separate obligation under Article 35(2), stated in lk-9e936f87-e2d8-4f17-8f16-854c31030895; this record states only the Article 29(5) permission and its own proviso.","LR5 improvement 2026-12-26: split by article from lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0009: Article 29(5) (driving without a card for up to 15 calendar days, or longer to return the vehicle to the undertaking, if the driver can demonstrate inability to present or use the card) and Article 35(2) (printouts while the card is damaged, defective, lost or stolen) are separate rules; the Article 29(4) circumstances are now quoted. Quotations re-checked against the archived text.","Research only; no effective period established. Empty claim arrays do not establish absence of conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0009","evidenceIds":["e1"],"note":"Atomic successor: Article 29(5) permission to drive without a card."}]}
```

## lk-72f1bc73-57ad-4dca-a50b-771368c78c4a

- inputSha256: `02851353c2109edd5925a6bc0e54f597199270a61ee27e0a3bbcd092eae16947`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-eb6494963134e48457d868aa (cited), eu-machinery-regulation-2023-1230/p-49d3530850faec79943018a5 (cited), eu-machinery-regulation-2023-1230/p-b3ad709470042de5f5b142d1 (context), eu-machinery-regulation-2023-1230/p-bca7cd1444230586cce761ad (cited), eu-machinery-regulation-2023-1230/p-66e9b21b2aecce1ee3e7ffb4 (context), eu-machinery-regulation-2023-1230/p-f35c1dd7ba5047ff85262872 (cited), eu-machinery-regulation-2023-1230/p-3d5eb110efd7488dd3ad4f43 (context), eu-machinery-regulation-2023-1230/p-f37b26ad2cd5044b3162bb03 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-72f1bc73-57ad-4dca-a50b-771368c78c4a","kind":"threshold","title":"Regulation (EU) 2023/1230, Annex III 4.1.2.5(c): working coefficient of textile-fibre ropes, slings or webbing of lifting accessories, normally 7","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-49d3530850faec79943018a5","quote":"de gebruikscoëfficiënt van kabels, stroppen of banden van textielvezel hangt af van het materiaal, de wijze van vervaardiging, de afmetingen en het gebruik. De coëfficiënt moet zodanig worden gekozen dat een adequaat veiligheidsniveau is gewaarborgd; deze coëfficiënt bedraagt in de regel 7, op voorwaarde dat de gebruikte materialen van een zeer goede, gecontroleerde kwaliteit zijn en dat de wijze van vervaardiging geschikt is voor het beoogde gebruik. Indien zulks niet het geval is, heeft de coëfficiënt in het algemeen een hogere waarde om een gelijkwaardig veiligheidsniveau te bieden."},{"id":"e2","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-eb6494963134e48457d868aa","quote":"4.1.2.5. Hijs- of hefgereedschappen en de componenten ervan"},{"id":"e3","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-f35c1dd7ba5047ff85262872","quote":"De in de punten 4.1.2.4 en 4.1.2.5 bepaalde gebruikscoëfficiënten voor componenten zijn niet voldoende voor machines of verwante producten die bestemd zijn voor het heffen of hijsen van personen, en moeten in de regel worden verdubbeld."},{"id":"e4","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-bca7cd1444230586cce761ad","quote":"“gebruikscoëfficiënt”: rekenkundige verhouding tussen de door de fabrikant gegarandeerde last die door een component kan worden gehouden, en de maximale werklast die op de component is aangegeven;"}],"actor":{"text":"Manufacturer of lifting accessories or their components made of textile-fibre ropes, slings or webbing (Annex III 4.1.2.5).","evidenceIds":["e1","e2"]},"action":{"text":"Choose the working coefficient of textile-fibre ropes, slings or webbing so that an adequate level of safety is ensured; it depends on the material, method of manufacture, dimensions and use.","evidenceIds":["e1"]},"conditions":[{"text":"The normal value of 7 assumes materials of very good, controlled quality and a method of manufacture suited to the intended use.","evidenceIds":["e1"]}],"exceptions":[{"text":"Where those quality and manufacture conditions are not met, the coefficient generally has a higher value to give an equivalent level of safety.","evidenceIds":["e1"]},{"text":"For machinery or related products intended for lifting persons, the working coefficients of points 4.1.2.4 and 4.1.2.5 are not sufficient and must as a rule be doubled (Annex III 6.1.1).","evidenceIds":["e3"]}],"quantities":[{"text":"Working coefficient as a rule 7, not an unconditional minimum; the working coefficient is the ratio between the load guaranteed by the manufacturer that the component can hold and the maximum working load marked on it (Annex III 4.1.1(c)).","evidenceIds":["e1","e4"]}],"limitations":["Split on 2026-12-26 from lk-23b12f89-dc46-4603-8cee-d873e3af4329; this record states only the working coefficient of Annex III 4.1.2.5(c); the knots, splices and joins rule of the same point is lk-e9761e55-0872-46e9-b120-7ebc4dc83e3d.","Point 4.1.2.5 governs lifting accessories and their components; ropes of lifting machinery that directly carry or support the load fall under point 4.1.2.4. Point 4.1.2.5(f) separately requires the manufacturer to carry out or have carried out appropriate tests for each type of component in points a) to d); that duty is not stated here. The person-lifting doubling of Annex III 6.1.1 is also stated in lk-db6083d0-4362-4c6c-8afe-5574611e55eb.","Regulation (EU) 2023/1230 applies generally from 20 January 2027 (art. 54, second paragraph; earlier dates listed in art. 54 concern other provisions). Under art. 52(1) Member States do not impede the making available of products placed on the market before that date in accordance with Directive 2006/42/EC. Manufacturer duties are not automatically site employer duties.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-23b12f89-dc46-4603-8cee-d873e3af4329","evidenceIds":["e1"],"note":"Atomic successor: working coefficient of textile-fibre ropes, slings or webbing (Annex III 4.1.2.5(c), first to third sentences)."}]}
```

## lk-9e936f87-e2d8-4f17-8f16-854c31030895

- inputSha256: `44cf920cd95d84386aa8fd815f6fb9a8a217de19058985004d0c3d90120a57da`
- dependencyDigests: `{}`
- passages: eu-tachograph-regulation-165-2014/p-df2db74d0b8b34e1e274e169 (context), eu-tachograph-regulation-165-2014/p-ec7c391134630582e6f1f026 (cited), eu-tachograph-regulation-165-2014/p-74dceaf0e2e68304a6702714 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9e936f87-e2d8-4f17-8f16-854c31030895","kind":"obligation","title":"Printouts when the driver card is damaged, defective, lost or stolen (Regulation 165/2014 art. 35(2))","jurisdiction":"EU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-ec7c391134630582e6f1f026","quote":"Indien de bestuurderskaart beschadigd, defect, verloren of gestolen is, maakt de bestuurder:"},{"id":"e2","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-ec7c391134630582e6f1f026","quote":"aan het begin van de rit een afdruk van de gegevens van het door hem bestuurde voertuig, waarop hij melding maakt van:"},{"id":"e3","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-ec7c391134630582e6f1f026","quote":"gegevens waarmee hij kan worden geïdentificeerd (naam, nummer van de bestuurderskaart of het rijbewijs), voorzien van zijn handtekening;"},{"id":"e4","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-ec7c391134630582e6f1f026","quote":"de in artikel 34, lid 5, onder b), punten ii), iii) en iv), bedoelde tijden;"},{"id":"e5","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-ec7c391134630582e6f1f026","quote":"aan het eind van de rit een afdruk van de gegevens betreffende de tijden die door de tachograaf zijn geregistreerd, tekent hij alle tijden op die aan andere werkzaamheden, beschikbaarheid en rust zijn besteed na de aan het begin van de rit gemaakte afdruk, indien deze niet door de tachograaf zijn geregistreerd, en vermeldt hij in dat document gegevens die zijn identificatie mogelijk maken (naam, nummer van de bestuurderskaart of het rijbewijs), voorzien van zijn handtekening."}],"actor":{"text":"Driver whose driver card is damaged, defective, lost or stolen","evidenceIds":["e1"]},"action":{"text":"Makes a printout of the data of the vehicle driven at the start of the journey and a printout of the times recorded by the tachograph at the end of the journey, with the entries listed in Article 35(2)(a) and (b).","evidenceIds":["e1","e2","e5"]},"conditions":[{"text":"Applies whenever the driver card is damaged, defective, lost or stolen.","evidenceIds":["e1"]},{"text":"On the start-of-journey printout the driver enters identification details (name, driver card or driving licence number) with signature, and the times referred to in Article 34(5)(b)(ii), (iii) and (iv).","evidenceIds":["e2","e3","e4"]},{"text":"At the end of the journey the driver makes a printout of the times recorded by the tachograph, records all times spent on other work, availability and rest since the start-of-journey printout that the tachograph did not record, and enters identification details (name, driver card or driving licence number) with signature.","evidenceIds":["e5"]}],"limitations":["Archived Dutch consolidation of 31 December 2024. Verify current law, Regulation 561/2006 scope, national procedures, derogations, amendments and cross-references; this proposition does not establish that a specific construction journey is in scope.","Article 34(5)(b)(ii) to (iv) (other work, availability, and breaks, rest, annual leave or sick leave; passage p-df90a8facb09d087c9dd5b32) were read for the times the start-of-journey printout refers to. Whether the driver may drive without a card at all is governed separately by Article 29(5), stated in lk-594a9f13-c4b1-4473-89d4-154db9b3cad2.","LR5 improvement 2026-12-26: split by article from lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0009: the Article 35(2) printout duty applies whenever the card is damaged, defective, lost or stolen and is a separate obligation from the Article 29(5) permission; Article 35(2)(a) and (b) are now stated in full. Quotations re-checked against the archived text.","Research only; no effective period established. Empty claim arrays do not establish absence of conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0009","evidenceIds":["e1"],"note":"Atomic successor: Article 35(2) printout obligation."}]}
```

## lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0009

- inputSha256: `2ea0ad45ac4afb226c57832804e62e6c294ad09fad4659904aea42e6c1a6b5c9`
- dependencyDigests: `{}`
- passages: eu-tachograph-regulation-165-2014/p-8d39a9e7e6dbd788df7ba00c (context), eu-tachograph-regulation-165-2014/p-0af81d151156b3b8cc50725d (cited), eu-tachograph-regulation-165-2014/p-9f04403be525c3644a10137e (context), eu-tachograph-regulation-165-2014/p-df2db74d0b8b34e1e274e169 (context), eu-tachograph-regulation-165-2014/p-ec7c391134630582e6f1f026 (cited), eu-tachograph-regulation-165-2014/p-74dceaf0e2e68304a6702714 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0009","kind":"exception","title":"Limited driving without driver card","jurisdiction":"EU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-0af81d151156b3b8cc50725d","quote":"Onder de in lid 4 genoemde omstandigheden kan de bestuurder gedurende ten hoogste 15 kalenderdagen, of gedurende een langere termijn als dit noodzakelijk is om het voertuig naar het bedrijf terug te rijden, zonder kaart blijven rijden, mits de bestuurder kan aantonen dat hij binnen die termijn de kaart niet kan overleggen of gebruiken."},{"id":"e2","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-ec7c391134630582e6f1f026","quote":"Indien de bestuurderskaart beschadigd, defect, verloren of gestolen is, maakt de bestuurder:"},{"id":"e3","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-ec7c391134630582e6f1f026","quote":"aan het begin van de rit een afdruk van de gegevens van het door hem bestuurde voertuig"},{"id":"e4","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-ec7c391134630582e6f1f026","quote":"aan het eind van de rit een afdruk van de gegevens betreffende de tijden die door de tachograaf zijn geregistreerd"}],"actor":{"text":"Driver in Article 29(4) circumstances","evidenceIds":["e1"]},"action":{"text":"May continue without card for up to 15 calendar days, or longer where necessary to return vehicle to premises, provided inability to present or use the card can be demonstrated.","evidenceIds":["e1"]},"conditions":[{"text":"Article 29(4) circumstances and demonstrable inability to present or use card.","evidenceIds":["e1"]},{"text":"While driving without the card, the driver makes a printout of the vehicle data at the start of the journey and another at the end, with identification and signature (Article 35(2)).","evidenceIds":["e2","e3","e4"]}],"exceptions":[{"text":"Longer than 15 calendar days only when necessary to return the vehicle to the undertaking.","evidenceIds":["e1"]}],"limitations":["Archived Dutch consolidation of 31 December 2024. Verify current law, Regulation 561/2006 scope, national procedures, derogations, amendments and cross-references; this proposition does not establish that a specific construction journey is in scope.","Research only; no effective period established. Empty claim arrays do not establish absence of conditions or exceptions.","LR5 improvement 2026-12-26: split by article into lk-594a9f13-c4b1-4473-89d4-154db9b3cad2 (Article 29(5), driving without a card) and lk-9e936f87-e2d8-4f17-8f16-854c31030895 (Article 35(2), printouts while the card is damaged, defective, lost or stolen); this record keeps its original meaning and history and is no longer the record to cite."],"lifecycle":{"state":"SPLIT","reason":"Compound record joining the Article 29(5) permission to drive without a card with the separate Article 35(2) printout obligation, stated as a condition. Split by article; original meaning and history are kept.","successorIds":["lk-594a9f13-c4b1-4473-89d4-154db9b3cad2","lk-9e936f87-e2d8-4f17-8f16-854c31030895"]}}
```

## lk-e9761e55-0872-46e9-b120-7ebc4dc83e3d

- inputSha256: `d0da40ce0d70864553e73a80b3d15622e0f82de8211f1c2ac7eaf817681c38e8`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-eb6494963134e48457d868aa (cited), eu-machinery-regulation-2023-1230/p-49d3530850faec79943018a5 (cited), eu-machinery-regulation-2023-1230/p-b3ad709470042de5f5b142d1 (context), eu-machinery-regulation-2023-1230/p-bca7cd1444230586cce761ad (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e9761e55-0872-46e9-b120-7ebc4dc83e3d","kind":"prohibition","title":"Regulation (EU) 2023/1230, Annex III 4.1.2.5(c): no knots, splices or joins in textile-fibre ropes, slings or webbing of lifting accessories, except at the end of the sling or at the joining of an endless sling or loop","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-49d3530850faec79943018a5","quote":"Kabels, stroppen of banden van textielvezel mogen geen knopen, splitsen of verbindingen hebben, behalve aan het uiteinde van de strop of aan de verbinding van een gesloten strop/lus;"},{"id":"e2","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-eb6494963134e48457d868aa","quote":"4.1.2.5. Hijs- of hefgereedschappen en de componenten ervan"}],"actor":{"text":"Manufacturer of lifting accessories or their components made of textile-fibre ropes, slings or webbing (Annex III 4.1.2.5).","evidenceIds":["e1","e2"]},"action":{"text":"Do not provide knots, splices or joins in textile-fibre ropes, slings or webbing.","evidenceIds":["e1"]},"exceptions":[{"text":"Allowed at the end of the sling or at the joining of a closed (endless) sling or loop.","evidenceIds":["e1"]}],"limitations":["Split on 2026-12-26 from lk-23b12f89-dc46-4603-8cee-d873e3af4329; this record states only the knots, splices and joins rule of Annex III 4.1.2.5(c); the working coefficient of the same point is lk-72f1bc73-57ad-4dca-a50b-771368c78c4a.","Point 4.1.2.5 governs lifting accessories and their components; ropes of lifting machinery that directly carry or support the load fall under point 4.1.2.4.","Regulation (EU) 2023/1230 applies generally from 20 January 2027 (art. 54, second paragraph; earlier dates listed in art. 54 concern other provisions). Under art. 52(1) Member States do not impede the making available of products placed on the market before that date in accordance with Directive 2006/42/EC. Manufacturer duties are not automatically site employer duties.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-23b12f89-dc46-4603-8cee-d873e3af4329","evidenceIds":["e1"],"note":"Atomic successor: knots, splices and joins in textile-fibre ropes, slings or webbing (Annex III 4.1.2.5(c), last sentence)."}]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### eu-machinery-regulation-2023-1230 p-b3ad709470042de5f5b142d1 (context by lk-1990a6ce-16d6-4e22-bcf3-4efb01187343, lk-23b12f89-dc46-4603-8cee-d873e3af4329, lk-2fe4cd3b-ad5e-46f4-bdf7-d1da90d9d5bd, lk-4a70ea7e-858b-45cc-8899-8d24cc9a410f, lk-4e7ed8fe-b340-4825-a568-2af5ab4f3aa4, lk-72f1bc73-57ad-4dca-a50b-771368c78c4a, lk-e9761e55-0872-46e9-b120-7ebc4dc83e3d)

```text
Machines en verwante producten moeten zo zijn ontworpen en gebouwd dat de lasten niet op gevaarlijke wijze uit hun baan of onverwachts in een vrije val kunnen geraken, zelfs niet wanneer de krachtbron geheel of gedeeltelijk uitvalt of wanneer de bediener ophoudt de machine te bedienen.
d)
Het mag onder normale bedrijfsomstandigheden niet mogelijk zijn de last uitsluitend met gebruikmaking van de frictierem te laten zakken, behalve bij machines of verwante producten waarvan de functie een dergelijke toepassing vereist.
e)
De grijporganen moeten zo zijn ontworpen en geconstrueerd dat een ongewild vallen van de last wordt vermeden.
4.1.2.7. Bewegingen van lasten tijdens behandeling daarvan
De bedieningspost van de machines moet zich op een plaats bevinden waar het zicht op de baan van de bewegende delen optimaal is om mogelijke botsingen met personen, materieel of andere machines die tegelijkertijd kunnen bewegen en die een mogelijke bron van gevaar zijn, te voorkomen.
Machines met geleide last moeten zodanig zijn ontworpen en gebouwd dat wordt voorkomen dat personen verwond kunnen worden door bewegingen van de last, de drager of eventuele tegengewichten.
4.1.2.8. Machines die vaste stopplaatsen bedienen
4.1.2.8.1. Bewegingen van de drager
De bewegingen van de drager van machines die vaste stopplaatsen bedienen, moeten gebeuren langs starre geleiders voor de bewegingen naar en op de stopplaatsen. Schaarsystemen worden eveneens als starre geleiding beschouwd.
4.1.2.8.2. Toegang tot de drager
Wanneer personen toegang tot de drager hebben, moet de machine zodanig ontworpen en gebouwd zijn dat de drager stationair blijft gedurende de tijd dat personen toegang tot de drager hebben, in het bijzonder tijdens het laden en lossen.
De machine moet zodanig ontworpen en gebouwd zijn dat het niveauverschil tussen de drager en de stopplaats geen risico voor struikelen oplevert.
4.1.2.8.3. Risico’s in verband met contact met de bewegende drager
De doorlopen ruimte moet tijdens de normale werking ontoegankelijk worden gemaakt indien dat nodig is om te voldoen aan het vereiste van punt 4.1.2.7, tweede alinea.
Indien het risico bestaat dat personen die zich tijdens inspectie of onderhoud onder of boven de drager bevinden, bekneld kunnen raken tussen de drager en vaste gedeelten, moet voor voldoende vrije ruimte worden gezorgd door middel van veiligheidsruimten of door mechanische inrichtingen die de beweging van de drager blokkeren.
4.1.2.8.4. Risico in verband met een last die van de drager valt
Indien er een risico kan ontstaan doordat de last van de drager valt, moet de machine zodanig zijn ontworpen en gebouwd dat dit risico wordt voorkomen.
4.1.2.8.5. Stopplaatsen
```

### eu-machinery-regulation-2023-1230 p-3e3e9852e8b16d78265f85ec (cited by lk-1990a6ce-16d6-4e22-bcf3-4efb01187343)

```text
Risico’s in verband met contact van personen op stopplaatsen met de bewegende drager of andere bewegende delen moeten worden voorkomen.
Indien het risico bestaat dat personen in de door de drager doorlopen ruimte vallen wanneer de drager niet op de stopplaats aanwezig is, moeten afschermingen worden aangebracht om dit risico te voorkomen. Die afschermingen mogen niet in de richting van de doorlopen ruimte opengaan. Ze moeten voorzien zijn van een vergrendelingsinrichting met een door de positie van de drager gecontroleerde vergrendeling van de afscherming, ter voorkoming van:
a)
gevaarlijke bewegingen van de drager, voordat de afschermingen gesloten en vergrendeld zijn;
b)
de gevaarlijke opening van een afscherming, voordat de drager is gestopt op de overeenstemmende stopplaats.
4.1.3.
Geschiktheid voor het beoogde gebruik
De fabrikant moet op het tijdstip van het in de handel brengen of van de eerste inbedrijfstelling van hijs- of hefmachines of verwante producten, waaronder hijs- of hefgereedschappen alle passende maatregelen nemen of laten nemen teneinde te waarborgen dat de bedrijfsklare machines of verwante producten, waaronder bedrijfsklare hijs- of hefgereedschappen, ongeacht of deze met mankracht of machinaal werken, hun gespecificeerde functies veilig kunnen verrichten.
De in punt 4.1.2.3 bedoelde statische en dynamische tests moeten worden uitgevoerd op alle bedrijfsklare hijs- of hefmachines of verwante producten.
Wanneer de machines of verwante producten niet kunnen worden gemonteerd in de lokalen van de fabrikant, moeten de nodige maatregelen worden genomen op de plaats van gebruik door de fabrikant. In het tegengestelde geval kunnen zij worden genomen hetzij in de ruimten van de fabrikant hetzij op de plaats van gebruik.
4.2. Eisen voor andere dan met mankracht aangedreven machines of verwante producten
4.2.1. Besturing van de bewegingen
De besturingsorganen waarmee de bewegingen van de machine of het verwante product of de uitrusting ervan worden bestuurd, moeten van het “hold-to-run”-type (besturing waarbij het bedieningsorgaan moet worden aangehouden) zijn. Voor gedeeltelijk of geheel uitgevoerde bewegingen, waarbij geen gevaar bestaat voor het tegen elkaar botsen van last en machine of verwant product, mogen bovengenoemde organen echter worden vervangen door bedieningsorganen die bewegingen met automatische stilstand op van tevoren ingestelde posities mogelijk maken, zonder dat de bediener de bedieningsorganen ingeschakeld houdt.
4.2.2. Belastingsbegrenzing
Machines en verwante producten waarvan de maximale werklast ten minste 1 000 kg of het kantelmoment ten minste 40 000 Nm bedraagt, moeten zijn uitgerust met inrichtingen die de bestuurder waarschuwen en gevaarlijke bewegingen voorkomen in geval van:
a)
overbelasting door overschrijding van de maximale werklast of van het maximale kantelmoment door een te zware werklast, of
b)
overschrijding van het kantelmoment.
```

### eu-machinery-regulation-2023-1230 p-d4f513a48512a6b07adf031c (context by lk-1990a6ce-16d6-4e22-bcf3-4efb01187343)

```text
4.2.3. Door kabels geleide installaties
Draag-, trek- of draag-trekkabels moeten worden gespannen door een tegengewicht of door een inrichting waarmee permanent de spanning kan worden geregeld.
4.3. Informatie en merktekens
4.3.1. Kettingen, kabels en banden
Iedere ketting-, kabel- of bandlengte die geen deel uitmaakt van een samenstel moet een merkteken of, wanneer dat niet mogelijk is, een etiket of een niet verwijderbare ring dragen met de gegevens van de fabrikant, alsmede de identificatie van het desbetreffende certificaat.
Het hierboven genoemde certificaat moet de volgende minimumgegevens bevatten:
a)
naam en adres van de fabrikant;
b)
een beschrijving van de ketting of kabel met vermelding van:
i)
de nominale afmetingen;
ii)
de uitvoering;
iii)
het fabricagemateriaal;
iv)
elke speciale metallurgische behandeling van het materiaal;
c)
de toegepaste testmethode;
```

### eu-machinery-regulation-2023-1230 p-470c156abe3e23768e77bd1b (context by lk-21b62d3e-632a-4720-b77b-756b21a8f3a5)

```text
Een verbintenis om de relevante informatie over deze niet voltooide machine door te geven indien de nationale autoriteiten daar een met redenen omkleed verzoek toe doen. Deze verbintenis moet ook een vermelding bevatten van de wijze van doorgifte en moet de intellectuele-eigendomsrechten van de fabrikant van de niet voltooide machine onverlet laten.
8.
Een verklaring dat de niet voltooide machine niet in bedrijf mag worden gesteld totdat de afgewerkte machine waarin zij zal worden ingebouwd, in overeenstemming met deze verordening is verklaard.
9.
Aanvullende informatie:
Ondertekend voor en namens: …
(plaats en datum van afgifte):
(naam, functie) (handtekening):
BIJLAGE VI
INTERNE PRODUCTIECONTROLE
(Module A)
1.
Met “interne productiecontrole” wordt de conformiteitsbeoordelingsprocedure bedoeld waarbij de fabrikant de verplichtingen in de punten 2, 3 en 4 nakomt en op geheel eigen verantwoording garandeert en verklaart dat de machine of het verwante product in kwestie voldoet aan de toepasselijke eisen van deze verordening.
2.
Technische documentatie
De fabrikant moet de technische documentatie opstellen die is beschreven in bijlage IV, deel A.
3.
Fabricage
De fabrikant moet alle nodige maatregelen nemen om ervoor te zorgen dat het fabricage- en controleproces waarborgt dat de vervaardigde machine of het vervaardigde verwante product conform is met de in punt 2 bedoelde technische documentatie en met de toepasselijke eisen van deze verordening.
4.
```

### eu-machinery-regulation-2023-1230 p-4023a7a952d2b92b682aefce (cited by lk-21b62d3e-632a-4720-b77b-756b21a8f3a5)

```text
CE-markering en EU-conformiteitsverklaring
4.1. De fabrikant moet de CE-markering aanbrengen op elke afzonderlijke eenheid van de machine of het verwante product die aan de toepasselijke eisen van deze verordening voldoet.
4.2. De fabrikant moet overeenkomstig artikel 21 voor elk model van machine of verwant product een EU-conformiteitsverklaring opstellen en moet deze verklaring, samen met de technische documentatie, tot ten minste tien jaar na het in de handel brengen of in bedrijf stellen van de machine of het verwante product ter beschikking houden van de nationale autoriteiten. In de EU-conformiteitsverklaring moet worden aangegeven op welk model van machine of verwant product de verklaring betrekking heeft.
Een kopie van de EU-conformiteitsverklaring moet aan de bevoegde autoriteiten worden verstrekt indien zij daarom verzoeken.
5.
Gemachtigde
De in punt 4 vervatte verplichtingen van de fabrikant kunnen namens en onder de verantwoordelijkheid van de fabrikant worden vervuld door de gemachtigde van de fabrikant, op voorwaarde dat deze in het mandaat gespecificeerd zijn.
BIJLAGE VII
EU-TYPEONDERZOEK
(Module B)
1.
Met “EU-typeonderzoek” wordt dat gedeelte van een conformiteitsbeoordelingsprocedure bedoeld waarin de aangemelde instantie het technisch ontwerp van een machine of verwant product onderzoekt om te controleren of de machine of het verwante product aan de toepasselijke eisen van deze verordening voldoet, en zulks attesteert.
2.
Het EU-typeonderzoek moet worden verricht door middel van een beoordeling van de geschiktheid van het technisch ontwerp van de machine of het verwante product via een onderzoek van de technische documentatie, plus een onderzoek van een voor de betrokken productie representatief monster van de machine of het verwante product (productietype).
3.
Aanvraag voor het EU-typeonderzoek
De fabrikant moet een aanvraag voor het EU-typeonderzoek indienen bij een aangemelde instantie van zijn of haar keuze.
De aanvraag moet het volgende omvatten:
a)
naam en adres van de fabrikant en, indien de aanvraag door de gemachtigde van de fabrikant wordt ingediend, naam en adres van de gemachtigde;
```

### eu-machinery-regulation-2023-1230 p-974808e79cb20f74b05ec169 (context by lk-21b62d3e-632a-4720-b77b-756b21a8f3a5)

```text
b)
een schriftelijke verklaring dat dezelfde aanvraag niet is ingediend bij een andere aangemelde instantie;
c)
de technische documentatie zoals beschreven in bijlage IV, deel A;
d)
toegang tot de voor de geplande productie representatieve monsters van de machine of het verwante product. De aangemelde instantie kan meer exemplaren verlangen als dit voor het testprogramma nodig is. Voor machines en verwante producten die in serie zijn vervaardigd, waarbij elk exemplaar wordt aangepast aan een individuele gebruiker, moeten monsters worden verstrekt die representatief zijn voor het hele gamma van verschillende gebruikers, terwijl voor machines en verwante producten die individueel zijn vervaardigd om te voldoen aan de bijzondere behoeften van een individuele gebruiker, een basismodel moet worden verstrekt.
4.
EU-typeonderzoek
De aangemelde instantie moet de volgende handelingen verrichten:
a)
de technische documentatie onderzoeken om te beoordelen of het technisch ontwerp van de machine of het verwante product geschikt is. Bij dat onderzoek hoeft geen rekening te worden gehouden met bijlage IV, deel A, tweede alinea, punten h) en l);
b)
voor machines en verwante producten die in serie zijn vervaardigd, waarbij elk exemplaar wordt aangepast aan een individuele gebruiker, de beschrijving van de maatregelen onderzoeken om te beoordelen of zij toereikend zijn;
c)
controleren of de monsters in overeenstemming met de technische documentatie zijn vervaardigd en vaststellen welke elementen overeenkomstig de toepasselijke bepalingen van de relevante geharmoniseerde normen of de door de Commissie overeenkomstig artikel 20, lid 3, vastgestelde gemeenschappelijke specificaties zijn ontworpen, alsook welke elementen zijn ontworpen overeenkomstig andere technische specificaties;
d)
de nodige onderzoeken en tests verrichten of laten verrichten om, wanneer de fabrikant ervoor heeft gekozen de oplossingen uit de desbetreffende geharmoniseerde normen of de gemeenschappelijke specificaties die de Commissie overeenkomstig artikel 20, lid 3, heeft vastgesteld, toe te passen, te controleren of deze op de juiste wijze zijn toegepast;
e)
de nodige onderzoeken en tests verrichten of laten verrichten om, ingeval de oplossingen uit de relevante geharmoniseerde normen of de door de Commissie overeenkomstig artikel 20, lid 3, vastgestelde gemeenschappelijke specificaties niet zijn toegepast, te controleren of de door de fabrikant gekozen oplossingen, met inbegrip van oplossingen uit andere technische specificaties, aan de desbetreffende essentiële gezondheids- en veiligheidseisen voldoen en correct zijn toegepast.
5.
```

### eu-machinery-regulation-2023-1230 p-ca75f58fe122a5869e3a4a0d (context by lk-21b62d3e-632a-4720-b77b-756b21a8f3a5)

```text
Artikel 23
Algemene beginselen van de CE-markering
De CE-markering is onderworpen aan de algemene beginselen die zijn vastgesteld in artikel 30 van Verordening (EG) nr. 765/2008.
```

### eu-machinery-regulation-2023-1230 p-9b20d7c1cae891f341f9b7f8 (cited by lk-21b62d3e-632a-4720-b77b-756b21a8f3a5)

```text
Artikel 24
Voorschriften voor het aanbrengen van de CE-markering op machines en verwante producten
1.
De CE-markering wordt zichtbaar, leesbaar en onuitwisbaar op de machine of het verwante product aangebracht. Indien dit door de aard van de machine of het verwante product niet mogelijk of niet gerechtvaardigd is, wordt de CE-markering aangebracht op de verpakking en in de documenten die de machine of het verwante product vergezellen.
2.
De CE-markering wordt aangebracht voordat de machine of het verwante product in de handel gebracht of in bedrijf gesteld wordt.
3.
Wanneer de conformiteit van een machine of verwant product wordt beoordeeld volgens de conformiteitsbeoordelingsprocedure als bedoeld in artikel 25, lid 2, punten a), b) en c), en artikel 25, lid 3, punten b), c) en d), wordt de CE-markering gevolgd door het identificatienummer van de aangemelde instantie die bij die procedure betrokken is.
Het identificatienummer van die aangemelde instantie wordt aangebracht door die instantie zelf, dan wel door de fabrikant of diens gemachtigde overeenkomstig de instructies van de aangemelde instantie.
4.
Na de CE-markering en in voorkomend geval het identificatienummer van de aangemelde instantie, kan een pictogram of een ander teken dat een bijzonder risico of gebruik aanduidt, worden aangebracht.
5.
De lidstaten bouwen voort op bestaande mechanismen om te zorgen voor een juiste toepassing van de voorschriften inzake de CE-markering en nemen passende maatregelen tegen oneigenlijk gebruik van die markering.
HOOFDSTUK IV
CONFORMITEITSBEOORDELING
```

### eu-machinery-regulation-2023-1230 p-204768b46726578da6f94b94 (context by lk-21b62d3e-632a-4720-b77b-756b21a8f3a5)

```text
Artikel 25
Conformiteitsbeoordelingsprocedures voor machines en verwante producten
1.
Fabrikanten of de in artikel 18 bedoelde natuurlijke personen of rechtspersonen passen een van de in de leden 2, 3 en 4 genoemde conformiteitsbeoordelingsprocedures toe.
2.
Als de categorie machines of verwante producten in bijlage I, deel A, is opgenomen, passen fabrikanten of de in artikel 18 bedoelde natuurlijke personen of rechtspersonen een van de volgende procedures toe:
a)
EU-typeonderzoek (module B) als vastgesteld in bijlage VII, gevolgd door conformiteit met het type op basis van interne productiecontrole (module C) als vastgesteld in bijlage VIII;
b)
conformiteit op basis van volledige kwaliteitsborging (module H) als vastgesteld in bijlage IX;
c)
conformiteit op basis van eenheidskeuring (module G) als vastgesteld in bijlage X.
3.
Als de machine of het verwante product in bijlage I, deel B, is opgenomen, passen fabrikanten of de in artikel 18 bedoelde natuurlijke personen of rechtspersonen een van de volgende procedures toe:
a)
interne productiecontrole (module A) als vastgesteld in bijlage VI;
b)
EU-typeonderzoek (module B) als vastgesteld in bijlage VII, gevolgd door conformiteit met het type op basis van interne productiecontrole (module C) als vastgesteld in bijlage VIII;
c)
conformiteit op basis van volledige kwaliteitsborging (module H) als vastgesteld in bijlage IX;
```

### eu-machinery-regulation-2023-1230 p-eb6494963134e48457d868aa (cited by lk-23b12f89-dc46-4603-8cee-d873e3af4329, lk-2fe4cd3b-ad5e-46f4-bdf7-d1da90d9d5bd, lk-4a70ea7e-858b-45cc-8899-8d24cc9a410f, lk-4e7ed8fe-b340-4825-a568-2af5ab4f3aa4, lk-72f1bc73-57ad-4dca-a50b-771368c78c4a, lk-e9761e55-0872-46e9-b120-7ebc4dc83e3d)

```text
Indien er ondanks de aanwezigheid van dergelijke voorzieningen een risico op ontsporing of op een defect aan een geleiding of loopspoor blijft bestaan, moeten er voorzieningen zijn die verhinderen dat uitrustingen, componenten of lasten vallen of dat de machine kantelt.
4.1.2.3. Mechanische sterkte
Machines en verwante producten, waaronder hijs- of hefgereedschappen en de componenten ervan, moeten bestand zijn tegen de belastingen waaraan zij tijdens hun levensduur in en eventueel buiten bedrijf en in alle mogelijke desbetreffende configuraties worden onderworpen onder de aangegeven installatie- en bedrijfsomstandigheden, waarbij in voorkomend geval rekening wordt gehouden met de effecten van klimatologische omstandigheden en door personen uitgeoefende krachten. Aan deze eis moet ook gedurende het vervoer, het monteren en het demonteren worden voldaan.
Machines en verwante producten, waaronder hijs- of hefgereedschappen, moeten zodanig zijn ontworpen en gebouwd dat er, rekening houdend met het beoogde gebruik en redelijkerwijs voorzienbaar verkeerd gebruik, geen defecten ten gevolge van moeheid of slijtage optreden.
De keuze van de gebruikte materialen moet zijn afgestemd op de verwachte gebruiksomstandigheden, met name waar het gaat om corrosie, slijtage, schokken, extreme temperaturen, moeheid, broosheid, straling en veroudering.
Machines en verwante producten, waaronder hijs- of hefgereedschappen, moeten zodanig zijn ontworpen en gebouwd dat zij de overbelasting waaraan zij bij statische test worden blootgesteld, zonder blijvende vervorming of kennelijk defect kunnen doorstaan. Bij de berekeningen van de sterkte moet worden gebruikgemaakt van de waarden van de statische-testcoëfficiënt, die zodanig wordt gekozen dat een adequaat veiligheidsniveau is gewaarborgd. Die coëfficiënt heeft in de regel de volgende waarden:
a)
met fysieke kracht bediende machines of verwante producten, waaronder hijs- of hefgereedschappen: 1,5;
b)
andere machines of verwante producten: 1,25.
De machines of de verwante producten moet zodanig zijn ontworpen en gebouwd dat zij zonder defect de dynamische test, die wordt verricht met de maximale werklast vermenigvuldigd met de dynamische-testcoëfficiënt, kunnen doorstaan. Deze dynamische-testcoëfficiënt wordt zodanig gekozen dat een adequaat veiligheidsniveau is gewaarborgd; deze coëfficiënt bedraagt in de regel 1,1. Deze tests worden in de regel uitgevoerd met de aangegeven nominale snelheden. Wanneer de bedieningskring van de machine of het verwante product meerdere gelijktijdige bewegingen toelaat, moeten de tests worden uitgevoerd onder de ongunstigste omstandigheden, hetgeen over het algemeen het geval is wanneer de bewegingen worden gecombineerd.
4.1.2.4. Schijven, trommels, rollen, kabels en kettingen
De diameter van de schijven, trommels en rollen moet zijn afgestemd op de afmetingen van de kabels of kettingen waarmee zij kunnen worden uitgerust.
De trommels en schijven moeten zodanig zijn ontworpen, gebouwd en aangebracht dat de kabels of kettingen waarmee zij zijn uitgerust, kunnen oprollen zonder dat zij er zijdelings aflopen.
De kabels die rechtstreeks lasten dragen of ondersteunen mogen alleen aan de uiteinden een splits hebben. Splitsen zijn echter wel toegelaten in installaties die door hun ontwerp bestemd zijn om regelmatig aan andere gebruiksdoeleinden te worden aangepast.
De gebruikscoëfficiënt van het geheel van kabel en uiteinden wordt zodanig gekozen dat een adequaat veiligheidsniveau is gewaarborgd. Deze coëfficiënt bedraagt in de regel 5.
De gebruikscoëfficiënt van hijskettingen wordt zodanig gekozen dat een adequaat veiligheidsniveau is gewaarborgd. Deze coëfficiënt bedraagt in de regel 4.
Om te controleren of de adequate gebruikscoëfficiënt wordt bereikt, moet de fabrikant voor elk rechtstreeks voor het hijsen van de last gebruikt type ketting en kabel en voor elk type kabeluiteinde de passende tests verrichten of laten verrichten.
4.1.2.5. Hijs- of hefgereedschappen en de componenten ervan
Bij de bepaling van de afmetingen van de hijs- of hefgereedschappen en de componenten ervan moet rekening zijn gehouden met moeheids- en verouderingsverschijnselen over een met de beoogde levensduur overeenkomend aantal bedrijfscycli onder de voor de aangegeven toepassing gespecificeerde bedrijfsomstandigheden.
```

### eu-machinery-regulation-2023-1230 p-49d3530850faec79943018a5 (cited by lk-23b12f89-dc46-4603-8cee-d873e3af4329, lk-2fe4cd3b-ad5e-46f4-bdf7-d1da90d9d5bd, lk-4a70ea7e-858b-45cc-8899-8d24cc9a410f, lk-4e7ed8fe-b340-4825-a568-2af5ab4f3aa4, lk-72f1bc73-57ad-4dca-a50b-771368c78c4a, lk-e9761e55-0872-46e9-b120-7ebc4dc83e3d)

```text
Bovendien geldt het volgende:
a)
de gebruikscoëfficiënt van het geheel van metalen kabel en kabeluiteinden moet zodanig worden gekozen dat een adequaat veiligheidsniveau is gewaarborgd; deze coëfficiënt bedraagt in de regel 5. De kabels mogen alleen aan de uiteinden een splits of lus hebben;
b)
wanneer kettingen van gelaste schalmen worden gebruikt, moeten deze van het type met korte schalmen zijn. De gebruikscoëfficiënt van de kettingen wordt zodanig gekozen dat een adequaat veiligheidsniveau is gewaarborgd; deze coëfficiënt bedraagt in de regel 4;
c)
de gebruikscoëfficiënt van kabels, stroppen of banden van textielvezel hangt af van het materiaal, de wijze van vervaardiging, de afmetingen en het gebruik. De coëfficiënt moet zodanig worden gekozen dat een adequaat veiligheidsniveau is gewaarborgd; deze coëfficiënt bedraagt in de regel 7, op voorwaarde dat de gebruikte materialen van een zeer goede, gecontroleerde kwaliteit zijn en dat de wijze van vervaardiging geschikt is voor het beoogde gebruik. Indien zulks niet het geval is, heeft de coëfficiënt in het algemeen een hogere waarde om een gelijkwaardig veiligheidsniveau te bieden. Kabels, stroppen of banden van textielvezel mogen geen knopen, splitsen of verbindingen hebben, behalve aan het uiteinde van de strop of aan de verbinding van een gesloten strop/lus;
d)
de gebruikscoëfficiënt van alle metalen componenten van een strop, of de in combinatie met een strop gebruikte metalen delen, wordt zodanig gekozen dat een adequaat veiligheidsniveau is gewaarborgd; deze coëfficiënt bedraagt in de regel 4;
e)
de maximale werklast van een meerwegstrop wordt berekend op basis van de gebruikscoëfficiënt van het zwakste deel, het aantal delen en een verminderingsfactor die afhangt van de wijze waarop de last wordt aangeslagen;
f)
om te controleren of de adequate gebruikscoëfficiënt wordt bereikt, moet de fabrikant voor elk van de in de punten a) tot en met d) genoemde typen onderdelen de passende tests verrichten of laten verrichten.
4.1.2.6. Beheersing van de bewegingen
De inrichtingen voor het beheersen van de bewegingen moeten zodanig werken dat de machine of het verwante product waarop zij zijn aangebracht, veilig blijft.
a)
Machines of verwante producten moeten zodanig zijn ontworpen, gebouwd of uitgerust met inrichtingen dat de amplitude van de bewegingen van de componenten ervan binnen de daarvoor vastgestelde grenzen blijft. Een waarschuwingssignaal moet in voorkomend geval van tevoren aankondigen dat die inrichtingen in werking treden.
b)
Wanneer verscheidene vaste of op rails voortbewogen machines of verwante producten tegelijkertijd bewegingen kunnen uitvoeren waarbij kans op botsingen bestaat, moeten deze machines of verwante producten zodanig zijn ontworpen en gebouwd dat zij kunnen worden uitgerust met systemen waarmee dit risico kan worden vermeden.
c)
```

### eu-machinery-regulation-2023-1230 p-bca7cd1444230586cce761ad (cited by lk-4a70ea7e-858b-45cc-8899-8d24cc9a410f, lk-4e7ed8fe-b340-4825-a568-2af5ab4f3aa4, lk-72f1bc73-57ad-4dca-a50b-771368c78c4a, lk-e9761e55-0872-46e9-b120-7ebc4dc83e3d)

```text
a)
“hijs- of hefverrichting”: verplaatsing van ladingseenheden bestaande uit goederen en/of personen waarbij op een bepaald moment een verandering van niveau vereist is;
b)
“geleide last”: last waarvan de volledige verplaatsing gebeurt langs starre of soepele geleiders waarvan de plaats in de ruimte door vaste punten wordt bepaald;
c)
“gebruikscoëfficiënt”: rekenkundige verhouding tussen de door de fabrikant gegarandeerde last die door een component kan worden gehouden, en de maximale werklast die op de component is aangegeven;
d)
“testcoëfficiënt”: rekenkundige verhouding tussen de last die voor de statische of dynamische test van de machine of het verwante product of het hijs- of hefgereedschap wordt gebruikt, en de maximale werklast die respectievelijk op de machine of het verwante product of het hijs- of hefgereedschap is aangegeven;
e)
“statische test”: test waarbij de machine of het verwante product of het hijs- of hefgereedschap eerst wordt geïnspecteerd, waarbij daarop vervolgens een kracht wordt uitgeoefend overeenkomende met de maximale werklast vermenigvuldigd met de passende statische testcoëfficiënt, en waarbij de machine of het gereedschap nadat de uitoefening van de kracht is stopgezet, opnieuw wordt geïnspecteerd om te verifiëren of er geen schade is opgetreden;
f)
“dynamische test”: test waarbij de machine of het verwante product in alle mogelijke configuraties in werking wordt gesteld met de maximale werklast vermenigvuldigd met de juiste dynamische-testcoëfficiënt, waarbij rekening wordt gehouden met het dynamische gedrag van de hijs- of hefmachine teneinde de goede werking ervan te verifiëren;
g)
“drager”: gedeelte van de machine of het verwante product dat de personen en/of goederen draagt.
4.1.2.
Beveiliging tegen mechanische risico’s
4.1.2.1. Risico’s door onvoldoende stabiliteit
Machines en verwante producten moeten zodanig zijn ontworpen en gebouwd dat de overeenkomstig punt 1.3.1 vereiste stabiliteit in en buiten bedrijf gehandhaafd blijft, met inbegrip van alle stadia van het vervoer, het monteren en het ontmantelen, bij voorzienbare defecten van componenten en ook tijdens de tests die overeenkomstig de gebruiksaanwijzing worden verricht. De fabrikant gebruikt hiertoe de passende verificatiemethoden.
4.1.2.2. Machines en verwante producten die zich over geleide rails en loopsporen bewegen
De machine of het verwante product moet uitgerust zijn met voorzieningen die inwerken op de geleiding of loopsporen om ontsporing te voorkomen.
```

### eu-machinery-regulation-2023-1230 p-66e9b21b2aecce1ee3e7ffb4 (context by lk-4e7ed8fe-b340-4825-a568-2af5ab4f3aa4, lk-72f1bc73-57ad-4dca-a50b-771368c78c4a)

```text
indien nodig, een testverslag met details betreffende de statische en dynamische tests die door of voor de fabrikant zijn verricht;
e)
voor hijs- of hefmachines of verwante producten die niet in de lokalen van de fabrikant gebruiksklaar worden gemonteerd, de nodige instructies voor het nemen van de in punt 4.1.3 bedoelde maatregelen vóór de eerste inbedrijfstelling ervan.
5. AANVULLENDE ESSENTIËLE VEILIGHEIDS- EN GEZONDHEIDSEISEN VOOR MACHINES EN VERWANTE PRODUCTEN DIE BESTEMD ZIJN VOOR GEBRUIK BIJ ONDERGRONDSE WERKZAAMHEDEN
Machines en verwante producten bestemd om bij ondergrondse werkzaamheden te worden gebruikt, moeten aan alle in dit hoofdstuk opgenomen essentiële veiligheids- en gezondheidseisen voldoen (zie Algemene beginselen, punt 4).
5.1. Risico door onvoldoende stabiliteit
Wandelondersteuningen moeten zodanig zijn ontworpen en gebouwd dat bij verplaatsing ervan een goede oriëntatie mogelijk is en dat zij niet kantelen voor en tijdens het onder druk brengen en na het wegnemen van de druk. Zij moeten zijn voorzien van verankeringen voor de kopplaten van de afzonderlijke hydraulische steunbalken.
5.2. Doortocht
Wandelondersteuningen moeten personen een ongehinderde doortocht bieden.
5.3. Bedieningsorganen
De bedieningsorganen voor het versnellen en afremmen van op rails rijdende machines moeten met de hand worden bediend. Vrijgavevoorzieningen mogen echter met voetbediening zijn uitgevoerd.
De bedieningsorganen van wandelondersteuningen moeten zodanig zijn ontworpen en aangebracht dat de bedieners tijdens het schiften beschut zijn door een ter plaatse aanwezige stut. De bedieningsorganen moeten beschermd zijn tegen iedere ongewilde inschakeling.
5.4. Stoppen
Machines op rails met eigen aandrijving die bestemd zijn voor ondergrondse werkzaamheden, moeten zijn uitgerust met een vrijgavevoorziening die ingrijpt op het circuit dat de beweging van de machine bepaalt, zodat de verplaatsing wordt stopgezet wanneer de bediener de verplaatsing niet langer beheerst.
5.5. Brand
Het vereiste van punt 3.5.2, punt b), is verplicht voor machines en verwante producten die sterk ontvlambare delen bevatten.
Het remsysteem van machines en verwante producten die bestemd zijn om bij ondergrondse werkzaamheden te worden gebruikt, moet zodanig zijn ontworpen en geconstrueerd dat het geen vonken of brand kan veroorzaken.
Machines en verwante producten met een verbrandingsmotor die bestemd zijn om bij ondergrondse werkzaamheden te worden gebruikt, mogen uitsluitend zijn uitgerust met een motor waarbij een brandstof met lage dampspanning wordt gebruikt en waarbij elektrische vonken uitgesloten zijn.
5.6. Uitstoot van gassen
De uitstoot van uitlaatgassen van verbrandingsmotoren mag niet naar boven worden afgevoerd.
```

### eu-machinery-regulation-2023-1230 p-f35c1dd7ba5047ff85262872 (cited by lk-4e7ed8fe-b340-4825-a568-2af5ab4f3aa4, lk-72f1bc73-57ad-4dca-a50b-771368c78c4a)

```text
6. AANVULLENDE ESSENTIËLE VEILIGHEIDS- EN GEZONDHEIDSEISEN VOOR MACHINES EN VERWANTE PRODUCTEN WAARAAN SPECIFIEKE RISICO’S IN VERBAND MET HET HEFFEN VAN PERSONEN ZIJN VERBONDEN
Machines en verwante producten waaraan specifieke risico’s in verband met het heffen of hijsen van personen verbonden zijn, moeten aan alle in dit hoofdstuk opgenomen relevante essentiële veiligheids- en gezondheidseisen voldoen (zie Algemene beginselen, punt 4).
6.1. Algemeen
6.1.1. Mechanische sterkte
De drager en eventuele luiken moeten zodanig ontworpen en gebouwd zijn dat zij qua ruimte en sterkte berekend zijn op het maximale aantal personen dat is toegelaten op de drager en de maximale werklast.
De in de punten 4.1.2.4 en 4.1.2.5 bepaalde gebruikscoëfficiënten voor componenten zijn niet voldoende voor machines of verwante producten die bestemd zijn voor het heffen of hijsen van personen, en moeten in de regel worden verdubbeld. Machines en verwante producten die bestemd zijn voor het heffen van personen of personen en goederen, moeten voorzien zijn van een ophangings- of ondersteuningsinrichting voor de drager die zodanig is ontworpen en gebouwd dat een aanvaardbaar algemeen veiligheidsniveau wordt gegarandeerd en dat wordt voorkomen dat de drager valt.
Wanneer de drager aan kabels of kettingen is opgehangen, zijn in de regel ten minste twee onafhankelijke kabels of kettingen vereist, elk met een eigen verankering.
6.1.2. Controle van de belasting voor machines of verwante producten die worden aangedreven door een andere krachtbron dan menskracht
De eisen van punt 4.2.2 zijn van toepassing ongeacht de waarden van de maximale werklast en het maximale kantelmoment, tenzij de fabrikant kan aantonen dat er geen risico voor overbelasting of kantelen bestaat.
6.2. Bedieningsorganen
Wanneer de veiligheidseisen niet verplichten tot andere oplossingen, moet de drager in de regel zodanig zijn ontworpen en gebouwd dat de personen in de drager beschikken over bedieningsorganen om de drager te laten stijgen en dalen en in voorkomend geval andere verplaatsingen te laten uitvoeren.
Tijdens bedrijf moeten deze bedieningsorganen voorrang hebben op alle andere bedieningsorganen voor dezelfde bewegingen, behalve op de noodstopinrichtingen.
De bedieningsorganen voor de in de eerste alinea bedoelde bewegingen moeten van het “hold-to-run”-type (waarbij de bediening moet worden aangehouden) zijn, behalve indien de drager volledig omsloten is. Indien er geen risico bestaat dat personen of voorwerpen op de drager botsen of vallen en er geen andere risico’s verbonden zijn het laten stijgen en dalen van de drager, mogen bedieningsorganen die bewegingen met automatische stilstand op van tevoren ingestelde posities mogelijk maken, worden gebruikt in plaats van bedieningsorganen van het “hold-to-run”-type.
6.3. Risico’s voor personen in of op de drager
6.3.1. Risico’s in verband met bewegingen van de drager
Machines en verwante producten voor het heffen of hijsen van personen moeten zodanig zijn ontworpen, gebouwd of uitgerust dat versnelling of vertraging van de drager geen risico voor personen oplevert.
6.3.2. Risico van het uit of van de drager vallen
De drager mag niet zodanig hellen dat er risico voor vallen van de vervoerde personen ontstaat, ook niet tijdens de bewegingen van de machine of het verwante product en drager.
Indien de drager is ontworpen om als werkplek te worden gebruikt, moet de stabiliteit ervan worden gewaarborgd en moeten gevaarlijke bewegingen worden voorkomen.
Indien de in punt 1.5.15 bedoelde maatregelen niet voldoende zijn, moet de drager zijn uitgerust met voldoende passende verankeringspunten voor het aantal personen dat zich in de drager mag bevinden. De verankeringspunten moeten sterk genoeg zijn om de persoonlijke beschermingsmiddelen tegen vallen te bevestigen.
```

### eu-machinery-regulation-2023-1230 p-3d5eb110efd7488dd3ad4f43 (context by lk-4e7ed8fe-b340-4825-a568-2af5ab4f3aa4, lk-72f1bc73-57ad-4dca-a50b-771368c78c4a)

```text
Luiken in het grondvlak of het plafond of zijdeuren moeten zodanig zijn ontworpen en gebouwd dat zij niet onopzettelijk kunnen worden geopend, en dat de openingsrichting ervan het risico van vallen bij onverwacht opengaan ondervangt.
6.3.3. Risico in verband met voorwerpen die op de drager vallen
Indien het risico bestaat dat voorwerpen op de drager vallen en personen in gevaar brengen, moet de drager voorzien zijn van een beschermdak.
6.4. Machines en verwante producten die vaste stopplaatsen bedienen
6.4.1. Risico’s voor personen die zich in of op de drager bevinden
De drager moet zodanig zijn ontworpen en gebouwd dat risico’s in verband met contacten tussen personen en/of voorwerpen in of op de drager, en vaste of bewegende elementen worden voorkomen. Indien nodig moet de drager zelf daartoe volledig worden omsloten en worden uitgerust met deuren die voorzien zijn van een vergrendelingsmechanisme dat gevaarlijke bewegingen van de drager verhindert zolang de deuren niet gesloten zijn. De deuren moeten gesloten blijven wanneer de drager stopt tussen stopplaatsen en als er gevaar bestaat voor uit of van de drager vallen.
Machines en verwante producten moeten zodanig zijn ontworpen en gebouwd, en indien nodig uitgerust zijn met inrichtingen, dat onbeheerste bewegingen van de drager naar boven of naar beneden worden voorkomen. De inrichtingen moeten in staat zijn om een drager met de maximale werklast bij de voorzienbare maximumsnelheid te stoppen.
De remvertraging bij het stoppen mag geen gevaar opleveren voor de personen die zich in of op de drager bevinden, ongeacht de belasting van de drager.
6.4.2. Besturingssysteem bij de stopplaatsen
De bedieningsorganen bij stopplaatsen, met uitzondering van de noodinrichtingen, mogen geen bewegingen van de drager teweegbrengen wanneer:
a)
de bedieningsorganen in of op de drager worden bediend;
b)
de drager niet bij een stopplaats is.
6.4.3. Toegang tot de drager
De afschermingen bij de stopplaatsen en op de drager moeten zodanig zijn ontworpen en gebouwd dat een veilige overgang naar en van de drager wordt gewaarborgd, rekening houdend met het voorzienbare scala van goederen en personen die moeten worden gehesen of geheven.
6.5. Merktekens
Op de drager moet de noodzakelijke informatie met het oog de veiligheid zijn aangebracht, met inbegrip van:
a)
het maximumaantal personen dat in of op de drager is toegestaan;
```

### eu-machinery-regulation-2023-1230 p-f37b26ad2cd5044b3162bb03 (context by lk-4e7ed8fe-b340-4825-a568-2af5ab4f3aa4, lk-72f1bc73-57ad-4dca-a50b-771368c78c4a)

```text
a)
de totale waarde van de trillingen waaraan het hand-armstelsel wordt blootgesteld als gevolg van continue trillingen;
b)
de gemiddelde waarde van de piekamplitude van de versnelling ten gevolge van herhaalde schoktrillingen waaraan het hand-armstelsel wordt blootgesteld;
c)
de maximale kwadratische gemiddelde waarde van de frequentie van de gewogen versnelling waaraan het gehele lichaam wordt blootgesteld, wanneer deze meer dan 0,5 m/s2 bedraagt. Wanneer deze waarde niet meer dan 0,5 m/s2 bedraagt, moet dit worden vermeld;
d)
de onzekerheid van de metingen.
Deze waarden moeten voor de betrokken machine of het betrokken verwante product daadwerkelijk worden gemeten, dan wel vastgesteld uitgaande van metingen bij een technisch vergelijkbare machine die of een technisch vergelijkbaar verwant product dat representatief is voor de te vervaardigen machine of het te vervaardigen verwante product.
Wanneer de geharmoniseerde normen of de door de Commissie overeenkomstig artikel 20, lid 3, vastgestelde gemeenschappelijke specificaties niet kunnen worden toegepast, moeten de trillingen worden gemeten met de voor de betreffende machine of het betreffende verwante product meest geschikte meetnorm.
De bedrijfsomstandigheden van de machine tijdens de metingen en de voor de metingen gebruikte meetnorm moeten worden beschreven.
3.6.3.2. Multifunctioneel gebruik
De gebruiksaanwijzing van een machine die of verwant product dat afhankelijk van de gebruikte uitrusting voor verschillende gebruiksdoeleinden geschikt is, en de gebruiksaanwijzing van verwisselbare uitrustingsstukken moeten de noodzakelijke gegevens bevatten om de eigenlijke machine of het eigenlijke verwante product en de verwisselbare uitrustingsstukken die erop kunnen worden gemonteerd, zonder gevaar te kunnen monteren en gebruiken.
3.6.3.3. Autonome mobiele machines of verwante producten
In de gebruiksaanwijzing van autonome mobiele machines of verwante producten moeten de kenmerken van de voorziene bewegings- en werkgebieden en gevarenzones worden vermeld.
4. AANVULLENDE ESSENTIËLE VEILIGHEIDS- EN GEZONDHEIDSEISEN OM DE AAN HIJS- OF HEFVERRICHTINGEN VERBONDEN RISICO’S TE VERHELPEN
Machines of verwante producten waaraan risico’s in verband met hijs- of hefverrichtingen verbonden zijn, moeten aan alle in dit hoofdstuk opgenomen relevante essentiële veiligheids- en gezondheidseisen voldoen (zie Algemene beginselen, punt 4).
4.1. Algemeen
4.1.1.
Voor de toepassing van punt 4.1. wordt verstaan onder:
```

### eu-tachograph-regulation-165-2014 p-8d39a9e7e6dbd788df7ba00c (context by lk-594a9f13-c4b1-4473-89d4-154db9b3cad2, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0009)

```text
Artikel 28
Vernieuwing van de bestuurderskaart
1.
De bestuurder die zijn bestuurderskaart wenst te vernieuwen richt daartoe een verzoek aan de bevoegde autoriteiten van de lidstaat waar hij zijn gewone verblijfplaats heeft, uiterlijk 15 werkdagen vóór de datum waarop de kaart verstrijkt.
2.
Ingeval van vernieuwingen, de autoriteiten van de lidstaat waar de bestuurder zijn gewone verblijfplaats heeft, verschillen van de autoriteiten die de bestaande kaart hebben afgegeven, en wanneer de autoriteiten van de lidstaat wordt verzocht een door andere autoriteiten afgegeven kaart te vernieuwen, brengen zij de autoriteiten die de bestaande kaart hebben afgegeven op de hoogte van de redenen voor vernieuwing.
3.
Bij verzoek om vernieuwing van een bijna verlopen kaart verstrekt de bevoegde autoriteit vóór de vervaldatum een nieuwe kaart, op voorwaarde dat het verzoek haar binnen de in lid 1 gestelde termijn is toegezonden.
```

### eu-tachograph-regulation-165-2014 p-0af81d151156b3b8cc50725d (cited by lk-594a9f13-c4b1-4473-89d4-154db9b3cad2, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0009)

```text
Artikel 29
Gestolen, verloren of defecte bestuurderskaart
1.
De autoriteit die de kaart afgeeft, houdt een register bij waarin afgegeven, gestolen, verloren en defecte kaarten worden opgetekend, gedurende ten minste de geldigheidstermijn van de kaarten.
2.
Beschadigde of defecte bestuurderskaarten worden door de bestuurder teruggezonden naar de bevoegde autoriteit van de lidstaat waar hij zijn gewone verblijfplaats heeft. Van diefstal van de kaart wordt aangifte gedaan bij de bevoegde autoriteiten van het land waar de diefstal heeft plaatsgevonden.
3.
Van elk verlies van de bestuurderskaart wordt formeel aangifte gedaan bij de bevoegde autoriteiten van de lidstaat van afgifte, en bij die van de lidstaat waar de bestuurder zijn gewone verblijfplaats heeft, als het verschillende lidstaten betreft.
4.
Bij beschadiging, defect, verlies of diefstal van de bestuurderskaart verzoekt de bestuurder de bevoegde autoriteiten van de lidstaat van zijn gewone verblijfplaats binnen zeven kalenderdagen om vervanging van de kaart. Door die autoriteiten wordt binnen acht werkdagen na ontvangst van het gemotiveerde verzoek een vervangende kaart verstrekt.
5.
Onder de in lid 4 genoemde omstandigheden kan de bestuurder gedurende ten hoogste 15 kalenderdagen, of gedurende een langere termijn als dit noodzakelijk is om het voertuig naar het bedrijf terug te rijden, zonder kaart blijven rijden, mits de bestuurder kan aantonen dat hij binnen die termijn de kaart niet kan overleggen of gebruiken.
```

### eu-tachograph-regulation-165-2014 p-9f04403be525c3644a10137e (context by lk-594a9f13-c4b1-4473-89d4-154db9b3cad2, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0009)

```text
Artikel 30
Wederzijdse erkenning en omwisseling van bestuurderskaarten
1.
De door de lidstaten afgegeven bestuurderskaarten worden onderling erkend.
2.
Ingeval de houder van een door een lidstaat afgegeven geldige bestuurderskaart zijn gewone verblijfplaats in een andere lidstaat vestigt, kan hij verzoeken zijn kaart om te wisselen tegen een gelijkwaardige bestuurderskaart. De lidstaat die de kaart omwisselt, heeft tot taak na te gaan of de ter omwisseling aangeboden kaart nog geldig is.
3.
De lidstaat die de kaart omwisselt, zendt de oude kaart met opgave van redenen terug aan de autoriteiten van de lidstaat die de kaart hebben afgegeven.
4.
Wanneer een lidstaat de bestuurderskaart vervangt of omwisselt, wordt die vervanging of omwisseling, en elke latere vervanging of omwisseling geregistreerd in die lidstaat waar de bestuurderskaart voor het eerst is vervangen of omgewisseld.
```

### eu-tachograph-regulation-165-2014 p-df2db74d0b8b34e1e274e169 (context by lk-9e936f87-e2d8-4f17-8f16-854c31030895, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0009)

```text
De bestuurder vermeldt in de digitale tachograaf het symbool van het land waar de werkperiode van de dag respectievelijk is begonnen en geëindigd.
Met ingang van 2 februari 2022 vermeldt de bestuurder ook het symbool van het land dat hij binnenrijdt nadat hij een grens van een lidstaat heeft overschreden, bij het begin van zijn eerste stop in die lidstaat. Die eerste stop wordt gemaakt bij de dichtstbijzijnde stopplaats aan of voorbij de grens. Wanneer de overschrijding van de grens van een lidstaat plaatsvindt op een veerboot of een trein, vermeldt de bestuurder het landsymbool aan de haven of het station van aankomst.
Een lidstaat kan de bestuurder van voertuigen die op zijn grondgebied binnenlands vervoer verrichten echter verplichten bij het landsymbool nadere geografische gegevens te verstrekken, mits deze nadere geografische gegevens door de betrokken lidstaat vóór 1 april 1998 aan de Commissie zijn meegedeeld.
De bestuurder is niet verplicht de gegevens bedoeld in de eerste alinea in te voeren als de tachograaf overeenkomstig artikel 8 de locatiegegevens automatisch registreert.
▼B
```

### eu-tachograph-regulation-165-2014 p-ec7c391134630582e6f1f026 (cited by lk-9e936f87-e2d8-4f17-8f16-854c31030895, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0009)

```text
Artikel 35
Beschadigde bestuurderskaarten en registratiebladen
1.
In geval van beschadiging van een registratieblad waarop gegevens zijn geregistreerd of van een bestuurderskaart, wordt het registratieblad of de bestuurderskaart door de bestuurders bewaard, samen met elk reserveblad dat als vervanging wordt gebruikt.
2.
Indien de bestuurderskaart beschadigd, defect, verloren of gestolen is, maakt de bestuurder:
a)
aan het begin van de rit een afdruk van de gegevens van het door hem bestuurde voertuig, waarop hij melding maakt van:
i)
gegevens waarmee hij kan worden geïdentificeerd (naam, nummer van de bestuurderskaart of het rijbewijs), voorzien van zijn handtekening;
ii)
de in artikel 34, lid 5, onder b), punten ii), iii) en iv), bedoelde tijden;
b)
aan het eind van de rit een afdruk van de gegevens betreffende de tijden die door de tachograaf zijn geregistreerd, tekent hij alle tijden op die aan andere werkzaamheden, beschikbaarheid en rust zijn besteed na de aan het begin van de rit gemaakte afdruk, indien deze niet door de tachograaf zijn geregistreerd, en vermeldt hij in dat document gegevens die zijn identificatie mogelijk maken (naam, nummer van de bestuurderskaart of het rijbewijs), voorzien van zijn handtekening.
```

### eu-tachograph-regulation-165-2014 p-74dceaf0e2e68304a6702714 (context by lk-9e936f87-e2d8-4f17-8f16-854c31030895, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0009)

```text
Artikel 36
Documenten waarvan de bestuurder in het bezit moet zijn
1.
Een bestuurder die rijdt met een voertuig dat is uitgerust met een analoge tachograaf, moet op verzoek van de voor controle bevoegde ambtenaar het volgende kunnen overleggen:
▼M1
i)
de registratiebladen van de lopende dag en van de voorgaande 56 dagen;
▼B
ii)
de bestuurderskaart, indien hij houder is van een dergelijke kaart, en
▼M1
iii)
alle handmatig opgetekende gegevens en alle afdrukken van de lopende dag en van de voorgaande 56 dagen.
▼B
2.
De bestuurder die rijdt met een voertuig dat is uitgerust met een digitale tachograaf, legt op verzoek van de erkende controleambtenaar het volgende over:
i)
de bestuurderskaart;
▼M1
ii)
```

