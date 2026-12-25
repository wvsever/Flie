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
  "seconds": 10.5,
  "detail": "run by the remote factory executor at 684b9cb4c91efdb5796a8a50e1e8b9128d15709d"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 6.6,
  "detail": "run by the remote factory executor at 684b9cb4c91efdb5796a8a50e1e8b9128d15709d"
 }
]
```

## lk-d9a1f00d-8424-4aa6-a6f4-6ad82b24ba5c

- inputSha256: `3ee8a9230969623f997f2828d96ca5f68499448918f790646f519f28144c0e5c`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-cf7e10c38af4cbed54665323 (context), eu-machinery-directive-2006-42/p-a0b6022b364b868c51102e32 (cited), eu-machinery-directive-2006-42/p-438178ace560d7657e1cf38e (context), eu-machinery-directive-2006-42/p-cea84b88bd5c12f44172a338 (context), eu-machinery-directive-2006-42/p-ce9350e7bf822f5194d77b1c (cited), eu-machinery-directive-2006-42/p-cb5f751fd6e265fcc1b69882 (context), eu-machinery-directive-2006-42/p-0fdce880c5fcfa0a7dfd9682 (context), eu-machinery-directive-2006-42/p-bcaa06f19095a013db244e84 (cited), eu-machinery-directive-2006-42/p-62d69c2fe0bee7b26a22ae0a (context), eu-machinery-directive-2006-42/p-b8f648b0edf8a653a62b4d25 (cited), eu-machinery-directive-2006-42/p-3b7f77a2ad009a379beb969b (context), eu-machinery-regulation-2023-1230/p-58f086783b2cfe1429105f78 (context), eu-machinery-regulation-2023-1230/p-26ead602469a1923ba8f064a (cited), eu-machinery-regulation-2023-1230/p-bd60525390b43d8906f5cfe8 (cited), eu-machinery-regulation-2023-1230/p-ab77056e3d31317fb839b4f1 (context), eu-machinery-regulation-2023-1230/p-a06daab11490f2b92f419673 (cited), eu-machinery-regulation-2023-1230/p-675aef8eeba53e2d08597e00 (context), eu-machinery-regulation-2023-1230/p-db41a88cfdc049dcde96a703 (context), eu-machinery-regulation-2023-1230/p-134b4650c569fd5d76d35979 (cited), eu-machinery-regulation-2023-1230/p-909fa74a6da28427fa26b1fa (context), eu-machinery-regulation-2023-1230/p-68775b255ea1d217be81a82a (context), eu-machinery-regulation-2023-1230/p-a4104fadc3a499dfbb656716 (cited), eu-machinery-regulation-2023-1230/p-ba72fc77938e68cf91a9bcc3 (context), eu-machinery-regulation-2023-1230/p-d6e27feaf97c585fc3c516e5 (context), eu-machinery-regulation-2023-1230/p-d5072c7a6acb91fca4925def (cited), eu-machinery-regulation-2023-1230/p-f970889395a0d42e68706bbe (context), eu-machinery-directive-2006-42/p-c5d9aa3c950b8ca397067b2a (context), eu-machinery-directive-2006-42/p-1cca5de0d8dd87bf6fa9d5bb (cited), eu-machinery-directive-2006-42/p-bb8064710bb3c640aaf123ed (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d9a1f00d-8424-4aa6-a6f4-6ad82b24ba5c","kind":"obligation","title":"Until 19 January 2027: Machinery manufacturer ensures compliance with the applicable essential health and safety requirements before placing machinery on the market or putting it into service (Directive 2006/42/EC, Article 5(1)(a))","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-a0b6022b364b868c51102e32","quote":"De fabrikant of diens gemachtigde moet, alvorens een machine in de handel te brengen en/of in bedrijf te stellen:"},{"id":"e2","sourceId":"eu-machinery-directive-2006-42","passageId":"p-a0b6022b364b868c51102e32","quote":"zich ervan vergewissen dat deze machine in overeenstemming is met de toepasselijke, in bijlage I vermelde essentiële gezondheids- en veiligheidseisen;"},{"id":"e3","sourceId":"eu-machinery-directive-2006-42","passageId":"p-ce9350e7bf822f5194d77b1c","quote":"„fabrikant”: elke natuurlijke persoon of rechtspersoon die een onder deze richtlijn vallende machine of niet voltooide machine ontwerpt en/of produceert, en die verantwoordelijk is voor de overeenstemming van deze machine of niet voltooide machine met deze richtlijn teneinde haar onder zijn eigen naam of merk of voor eigen gebruik in de handel te brengen of voor eigen gebruik. Bij gebreke van een fabrikant die aan deze definitie voldoet, wordt elke natuurlijke of rechtspersoon die een onder deze richtlijn vallende machine of niet voltooide machine in de handel brengt of in bedrijf stelt, als fabrikant beschouwd;"},{"id":"e4","sourceId":"eu-machinery-directive-2006-42","passageId":"p-bcaa06f19095a013db244e84","quote":"In deze richtlijn worden onder „machines” verstaan, de producten bedoeld in artikel 1, lid 1, punten a) tot en met f)."},{"id":"e5","sourceId":"eu-machinery-directive-2006-42","passageId":"p-a0b6022b364b868c51102e32","quote":"De fabrikant of diens gemachtigde moet, alvorens een niet voltooide machine in de handel te brengen, zich ervan vergewissen dat de in artikel 13 bedoelde procedures zijn afgewikkeld."},{"id":"e6","sourceId":"eu-machinery-directive-2006-42","passageId":"p-b8f648b0edf8a653a62b4d25","quote":"De verplichtingen die zijn vervat in de essentiële veiligheids- en gezondheidseisen zijn alleen van toepassing indien het gevaar in kwestie bij de betrokken machine aanwezig is wanneer deze op de door de fabrikant of diens gemachtigde bedoelde wijze, dan wel in voorzienbare abnormale omstandigheden wordt gebruikt. De beginselen van geïntegreerde veiligheid van punt 1.1.2 en de voorschriften inzake markering en gebruiksaanwijzing van de punten 1.7.3 en 1.7.4 gelden in ieder geval."},{"id":"e7","sourceId":"eu-machinery-directive-2006-42","passageId":"p-b8f648b0edf8a653a62b4d25","quote":"De in deze bijlage vermelde essentiële veiligheids- en gezondheidseisen zijn dwingend. Gezien de stand van de techniek is het evenwel mogelijk dat de daarin gestelde doelen niet kunnen worden bereikt. In dat geval moeten die doelstellingen bij het ontwerp en de bouw van de machine zoveel mogelijk worden nagestreefd."},{"id":"e8","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-26ead602469a1923ba8f064a","quote":"Richtlijn 2006/42/EG wordt met ingang van ►C1 20 januari 2027 ◄ ingetrokken."},{"id":"e9","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-bd60525390b43d8906f5cfe8","quote":"De lidstaten belemmeren niet dat producten die vóór ►C1 20 januari 2027 ◄ overeenkomstig Richtlijn 2006/42/EG in de handel zijn gebracht, op de markt worden aangeboden."},{"id":"e10","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a06daab11490f2b92f419673","quote":"Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ ."},{"id":"e11","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-134b4650c569fd5d76d35979","quote":"Rectificatie, PB L 169, 4.7.2023, blz. 35 ((EU) 2023/1230)"},{"id":"e12","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a4104fadc3a499dfbb656716","quote":"Wanneer fabrikanten een machine of verwant product in de handel brengen of in bedrijf stellen, waarborgen zij dat deze machine of dit verwante product overeenkomstig de essentiële gezondheids- en veiligheidseisen van bijlage III is ontworpen en gebouwd."},{"id":"e13","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-d5072c7a6acb91fca4925def","quote":"Artikel 5\nArtikelen 10 en 11"},{"id":"e14","sourceId":"eu-machinery-directive-2006-42","passageId":"p-1cca5de0d8dd87bf6fa9d5bb","quote":"Zij passen die bepalingen toe met ingang van 29 december 2009."}],"actor":{"text":"Manufacturer of the machinery or its authorised representative; failing a manufacturer within Article 2(i), whoever places the machinery on the market or puts it into service. The definition also covers machinery made for own use.","evidenceIds":["e1","e3"]},"action":{"text":"Until 19 January 2027, before placing machinery on the market and/or putting it into service, the manufacturer or authorised representative must ensure that it satisfies the applicable essential health and safety requirements of Annex I.","evidenceIds":["e1","e2","e8"]},"conditions":[{"text":"'Machinery' means the products in Article 1(1)(a) to (f). Partly completed machinery follows Articles 5(2) and 13 instead.","evidenceIds":["e4","e5"]},{"text":"An essential requirement of Annex I applies only if the hazard in question exists for the machinery when used as intended by the manufacturer or authorised representative, or in foreseeable abnormal situations; the principles of safety integration (1.1.2) and the marking and instruction requirements (1.7.3 and 1.7.4) apply in any case (Annex I, General principles, point 2).","evidenceIds":["e6"]},{"text":"The essential requirements are mandatory, but where the state of the art does not allow their objectives to be reached, the machinery must be designed and constructed to approach them as far as possible (Annex I, General principles, point 3).","evidenceIds":["e7"]}],"timing":[{"text":"Before the machinery is placed on the market and/or put into service.","evidenceIds":["e1"]},{"text":"Last day: 19 January 2027. Regulation (EU) 2023/1230 repeals the Directive with effect from 20 January 2027 (Article 51(2); date as corrected by corrigendum C1, OJ L 169, 4.7.2023, p. 35).","evidenceIds":["e8","e11"]},{"text":"From 20 January 2027, the general application date of the Regulation (Article 54), the successor rule is Article 10(1) of the Regulation: manufacturers ensure that machinery is designed and built in accordance with the essential health and safety requirements of Annex III (concordance table, Annex XII: Article 5 becomes Articles 10 and 11).","evidenceIds":["e10","e12","e13"]},{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e9"]}],"limitations":["Emergency derogations for crisis-relevant machinery (Articles 21b to 21f; numbered 21 ter to 21 septies in Dutch) apply only when activated under Regulation (EU) 2024/2747; whether any activation exists is unknown here. They concern the notified-body procedures and the CE marking (Article 21d(1) and (7)) and are stated in the records on points (d) and (f).","One of the six duties of Article 5(1); the others are in lk-b667c243-da9f-400b-806b-92787bd0c5db, lk-ee9f29a5-20e5-4c1d-b48f-a6203a57c9bf, lk-265b2972-c840-4904-8b19-20c4f3e15792, lk-58454ee9-6088-44fb-be9a-3a2ee249375a, lk-6ad58e63-c959-46b1-b29d-82b11158daa9.","The Directive is addressed to the Member States; the Belgian transposition is not archived and was not read, so the Belgian wording and applicability stay unknown. Product-design duties are not automatically employer inspection duties.","Source: archived Dutch consolidated text of Directive 2006/42/EC and archived Dutch text of Regulation (EU) 2023/1230 with corrigendum marker C1; amendments not in the archived copies stay unknown. Research proposition, not an executable compliance rule.","Split on 2026-12-23 from lk-b4fe0d29-a39d-4c72-9b56-8e21d4f9a014.","Article 52(1) of the Regulation covers products placed on the market before 20 January 2027. It does not mention machinery that is first put into service from that day without having been placed on the market, such as machinery made for own use."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-b4fe0d29-a39d-4c72-9b56-8e21d4f9a014","evidenceIds":["e1","e2"],"note":"Atomic successor: Article 5(1)(a)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-12-29","evidenceIds":["e14"],"note":"Article 26(1) of the Directive: the Member States apply the national provisions that transpose it from 29 December 2009. The archived consolidation shows the quoted rule as original text (▼B), not as a later amendment. The Belgian transposition is not archived, so its own start date is unverified. Directive 2009/127/EC (marker M2) later added requirements for pesticide machinery to Annex I (section 2.4); their start date is not archived."},"applicationUntil":{"status":"KNOWN","value":"2027-01-20","evidenceIds":["e8","e11"],"note":"Exclusive; the last day is 19 January 2027. Regulation (EU) 2023/1230, Article 51(2), repeals the Directive with effect from 20 January 2027, the date as corrected by corrigendum C1."},"transitional":[{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e9"]}],"verifiedOn":"2026-12-25"}}
```

## lk-dfe819c2-73d2-48b6-9fa1-fc7ab2e1000c

- inputSha256: `d8edc8d0df3c4b0e0d87089b82ccccc3a69b23526a025c5d22f34dacefe81db6`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-4fea486ad3a55f0cdc6cd8c8 (context), eu-machinery-directive-2006-42/p-20520b6d24ae42a35cadf1e0 (cited), eu-machinery-directive-2006-42/p-16a28afd3f696c8d86e21d8f (context), eu-machinery-directive-2006-42/p-cf7e10c38af4cbed54665323 (context), eu-machinery-directive-2006-42/p-a0b6022b364b868c51102e32 (cited), eu-machinery-directive-2006-42/p-438178ace560d7657e1cf38e (context), eu-machinery-directive-2006-42/p-62d69c2fe0bee7b26a22ae0a (context), eu-machinery-directive-2006-42/p-b8f648b0edf8a653a62b4d25 (cited), eu-machinery-directive-2006-42/p-3b7f77a2ad009a379beb969b (context), eu-machinery-regulation-2023-1230/p-58f086783b2cfe1429105f78 (context), eu-machinery-regulation-2023-1230/p-26ead602469a1923ba8f064a (cited), eu-machinery-regulation-2023-1230/p-bd60525390b43d8906f5cfe8 (cited), eu-machinery-regulation-2023-1230/p-ab77056e3d31317fb839b4f1 (context), eu-machinery-regulation-2023-1230/p-a06daab11490f2b92f419673 (cited), eu-machinery-regulation-2023-1230/p-675aef8eeba53e2d08597e00 (context), eu-machinery-regulation-2023-1230/p-c94b12455d63895e3c5dcb9d (context), eu-machinery-regulation-2023-1230/p-dc53fb9d1039870063b36657 (cited), eu-machinery-regulation-2023-1230/p-568d707fac43f00eb3ea2fca (context), eu-machinery-regulation-2023-1230/p-68775b255ea1d217be81a82a (context), eu-machinery-regulation-2023-1230/p-a4104fadc3a499dfbb656716 (cited), eu-machinery-regulation-2023-1230/p-ba72fc77938e68cf91a9bcc3 (context), eu-machinery-regulation-2023-1230/p-db41a88cfdc049dcde96a703 (context), eu-machinery-regulation-2023-1230/p-134b4650c569fd5d76d35979 (cited), eu-machinery-regulation-2023-1230/p-909fa74a6da28427fa26b1fa (context), eu-machinery-directive-2006-42/p-c5d9aa3c950b8ca397067b2a (context), eu-machinery-directive-2006-42/p-1cca5de0d8dd87bf6fa9d5bb (cited), eu-machinery-directive-2006-42/p-bb8064710bb3c640aaf123ed (context)

```json
{"schemaVersion":"1.2.0","id":"lk-dfe819c2-73d2-48b6-9fa1-fc7ab2e1000c","kind":"obligation","title":"Machinery Directive 2006/42 Annex I point 1.3.2: the instructions must state the type and frequency of safety inspections and maintenance (applies until 19 January 2027)","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-20520b6d24ae42a35cadf1e0","quote":"In de gebruiksaanwijzing moeten de aard en de frequentie worden vermeld van het onderhoud en de inspecties die om veiligheidsredenen noodzakelijk zijn."},{"id":"e2","sourceId":"eu-machinery-directive-2006-42","passageId":"p-20520b6d24ae42a35cadf1e0","quote":"Zo nodig dient te worden aangegeven welke onderdelen aan slijtage onderhevig zijn, en welke de criteria voor vervanging zijn."},{"id":"e3","sourceId":"eu-machinery-directive-2006-42","passageId":"p-a0b6022b364b868c51102e32","quote":"De fabrikant of diens gemachtigde moet, alvorens een machine in de handel te brengen en/of in bedrijf te stellen:\na)\nzich ervan vergewissen dat deze machine in overeenstemming is met de toepasselijke, in bijlage I vermelde essentiële gezondheids- en veiligheidseisen;"},{"id":"e4","sourceId":"eu-machinery-directive-2006-42","passageId":"p-b8f648b0edf8a653a62b4d25","quote":"De verplichtingen die zijn vervat in de essentiële veiligheids- en gezondheidseisen zijn alleen van toepassing indien het gevaar in kwestie bij de betrokken machine aanwezig is wanneer deze op de door de fabrikant of diens gemachtigde bedoelde wijze, dan wel in voorzienbare abnormale omstandigheden wordt gebruikt."},{"id":"e5","sourceId":"eu-machinery-directive-2006-42","passageId":"p-b8f648b0edf8a653a62b4d25","quote":"Gezien de stand van de techniek is het evenwel mogelijk dat de daarin gestelde doelen niet kunnen worden bereikt. In dat geval moeten die doelstellingen bij het ontwerp en de bouw van de machine zoveel mogelijk worden nagestreefd."},{"id":"e6","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-26ead602469a1923ba8f064a","quote":"Richtlijn 2006/42/EG wordt met ingang van ►C1 20 januari 2027 ◄ ingetrokken."},{"id":"e7","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a06daab11490f2b92f419673","quote":"Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ ."},{"id":"e8","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-bd60525390b43d8906f5cfe8","quote":"De lidstaten belemmeren niet dat producten die vóór ►C1 20 januari 2027 ◄ overeenkomstig Richtlijn 2006/42/EG in de handel zijn gebracht, op de markt worden aangeboden."},{"id":"e9","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-dc53fb9d1039870063b36657","quote":"In de gebruiksaanwijzing moeten de aard en frequentie worden vermeld van het onderhoud en de inspecties die om veiligheidsredenen vereist zijn. In voorkomend geval moet worden aangegeven welke onderdelen aan slijtage onderhevig zijn en welke criteria gehanteerd worden voor vervanging."},{"id":"e10","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a4104fadc3a499dfbb656716","quote":"Wanneer fabrikanten een machine of verwant product in de handel brengen of in bedrijf stellen, waarborgen zij dat deze machine of dit verwante product overeenkomstig de essentiële gezondheids- en veiligheidseisen van bijlage III is ontworpen en gebouwd."},{"id":"e11","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-134b4650c569fd5d76d35979","quote":"Rectificatie, PB L 169, 4.7.2023, blz. 35 ((EU) 2023/1230)"},{"id":"e12","sourceId":"eu-machinery-directive-2006-42","passageId":"p-1cca5de0d8dd87bf6fa9d5bb","quote":"Zij passen die bepalingen toe met ingang van 29 december 2009."}],"actor":{"text":"Manufacturer or authorised representative of the machinery","evidenceIds":["e3"]},"action":{"text":"Must state in the instructions the type and frequency of the inspections and maintenance that are necessary for safety reasons. Where necessary, the instructions must indicate which parts are subject to wear and the criteria for replacement.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The hazard concerned exists for the machinery when it is used as intended by the manufacturer or authorised representative, or in foreseeable abnormal situations (Annex I, general principle 2).","evidenceIds":["e4"]},{"text":"If the state of the art does not allow the objective to be reached, the machinery must be designed and built to approach it as far as possible (Annex I, general principle 3).","evidenceIds":["e5"]}],"timing":[{"text":"The Directive applies up to and including 19 January 2027. Regulation (EU) 2023/1230 repeals it with effect from 20 January 2027 (Article 51(2)) and applies in general from that day; some of its articles apply on other dates (Article 54).","evidenceIds":["e6","e7"]},{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e8"]},{"text":"From 20 January 2027 the corresponding requirement is point 1.3.2 of Annex III to Regulation (EU) 2023/1230, which the manufacturer must meet under Article 10(1). Its text on these instructions is the same in substance.","evidenceIds":["e9","e10"]}],"limitations":["Read in the archived Dutch consolidations of Directive 2006/42/EC and Regulation (EU) 2023/1230. Missing source: the Belgian transposition of the Directive is not archived and was not read, so the Belgian rule itself is UNKNOWN. The Directive is addressed to the Member States (Art. 29).","The archive labels Annex I passages \"Art. 29\" by inheritance; the actual place is Annex I.","A product-design duty; it is not by itself an employer inspection duty. Research proposition, not validated; empty arrays do not establish absence of other conditions or exceptions.","The general content of the instructions (point 1.7.4.2) and the other requirements of point 1.3.2 are not stated here.","The correlation table in Annex XII to Regulation (EU) 2023/1230 names only points 1.1.2 to 1.1.8 of chapter 1 of Annex I. The successor point given here therefore rests on a comparison of the two archived texts, which use the same point number."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-12-29","evidenceIds":["e12"],"note":"Article 26(1): Member States apply the provisions that transpose the Directive from 29 December 2009. The quoted passages of the Directive are original text in the archived consolidation, not marked as amended. The Belgian transposition is not archived, so its own start date is not verified."},"applicationUntil":{"status":"KNOWN","value":"2027-01-20","evidenceIds":["e6","e7","e11"],"note":"Exclusive: the last day is 19 January 2027. The date is the corrected one: the archived consolidation marks it C1, for the corrigendum in OJ L 169 of 4 July 2023, p. 35."},"verifiedOn":"2026-12-25"}}
```

## lk-e9a1f2c8-e16a-4db8-9ac3-d0a3b7c10008

- inputSha256: `5cb267885ba7b05a0bd40819ec22531655b8b74cf8cc04f8f0f800bfbe42f9db`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-20520b6d24ae42a35cadf1e0 (context), eu-machinery-directive-2006-42/p-16a28afd3f696c8d86e21d8f (cited), eu-machinery-directive-2006-42/p-4c0a365b109f5faf60889055 (context), eu-machinery-regulation-2023-1230/p-58f086783b2cfe1429105f78 (context), eu-machinery-regulation-2023-1230/p-26ead602469a1923ba8f064a (cited), eu-machinery-regulation-2023-1230/p-bd60525390b43d8906f5cfe8 (cited), eu-machinery-directive-2006-42/p-cf7e10c38af4cbed54665323 (context), eu-machinery-directive-2006-42/p-a0b6022b364b868c51102e32 (cited), eu-machinery-directive-2006-42/p-438178ace560d7657e1cf38e (context), eu-machinery-directive-2006-42/p-cea84b88bd5c12f44172a338 (context), eu-machinery-directive-2006-42/p-ce9350e7bf822f5194d77b1c (cited), eu-machinery-directive-2006-42/p-cb5f751fd6e265fcc1b69882 (context), eu-machinery-directive-2006-42/p-62d69c2fe0bee7b26a22ae0a (context), eu-machinery-directive-2006-42/p-b8f648b0edf8a653a62b4d25 (cited), eu-machinery-directive-2006-42/p-3b7f77a2ad009a379beb969b (context), eu-machinery-regulation-2023-1230/p-db41a88cfdc049dcde96a703 (context), eu-machinery-regulation-2023-1230/p-134b4650c569fd5d76d35979 (cited), eu-machinery-regulation-2023-1230/p-909fa74a6da28427fa26b1fa (context), eu-machinery-regulation-2023-1230/p-ab77056e3d31317fb839b4f1 (context), eu-machinery-regulation-2023-1230/p-a06daab11490f2b92f419673 (cited), eu-machinery-regulation-2023-1230/p-675aef8eeba53e2d08597e00 (context), eu-machinery-regulation-2023-1230/p-68775b255ea1d217be81a82a (context), eu-machinery-regulation-2023-1230/p-a4104fadc3a499dfbb656716 (cited), eu-machinery-regulation-2023-1230/p-ba72fc77938e68cf91a9bcc3 (context), eu-machinery-regulation-2023-1230/p-c94b12455d63895e3c5dcb9d (context), eu-machinery-regulation-2023-1230/p-dc53fb9d1039870063b36657 (cited), eu-machinery-regulation-2023-1230/p-568d707fac43f00eb3ea2fca (context), eu-machinery-directive-2006-42/p-c5d9aa3c950b8ca397067b2a (context), eu-machinery-directive-2006-42/p-1cca5de0d8dd87bf6fa9d5bb (cited), eu-machinery-directive-2006-42/p-bb8064710bb3c640aaf123ed (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e9a1f2c8-e16a-4db8-9ac3-d0a3b7c10008","kind":"obligation","title":"Until 19 January 2027: Machinery Directive 2006/42/EC, Annex I, point 1.3.3: precautions must be taken to prevent risks from falling or ejected objects","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-16a28afd3f696c8d86e21d8f","quote":"Er moeten voorzorgsmaatregelen worden genomen om risico's in verband met vallende of uitgeworpen voorwerpen te voorkomen."},{"id":"e2","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-26ead602469a1923ba8f064a","quote":"Richtlijn 2006/42/EG wordt met ingang van ►C1 20 januari 2027 ◄ ingetrokken."},{"id":"e3","sourceId":"eu-machinery-directive-2006-42","passageId":"p-a0b6022b364b868c51102e32","quote":"De fabrikant of diens gemachtigde moet, alvorens een machine in de handel te brengen en/of in bedrijf te stellen:"},{"id":"e4","sourceId":"eu-machinery-directive-2006-42","passageId":"p-a0b6022b364b868c51102e32","quote":"zich ervan vergewissen dat deze machine in overeenstemming is met de toepasselijke, in bijlage I vermelde essentiële gezondheids- en veiligheidseisen;"},{"id":"e5","sourceId":"eu-machinery-directive-2006-42","passageId":"p-ce9350e7bf822f5194d77b1c","quote":"„fabrikant”: elke natuurlijke persoon of rechtspersoon die een onder deze richtlijn vallende machine of niet voltooide machine ontwerpt en/of produceert, en die verantwoordelijk is voor de overeenstemming van deze machine of niet voltooide machine met deze richtlijn teneinde haar onder zijn eigen naam of merk of voor eigen gebruik in de handel te brengen of voor eigen gebruik. Bij gebreke van een fabrikant die aan deze definitie voldoet, wordt elke natuurlijke of rechtspersoon die een onder deze richtlijn vallende machine of niet voltooide machine in de handel brengt of in bedrijf stelt, als fabrikant beschouwd;"},{"id":"e6","sourceId":"eu-machinery-directive-2006-42","passageId":"p-b8f648b0edf8a653a62b4d25","quote":"De verplichtingen die zijn vervat in de essentiële veiligheids- en gezondheidseisen zijn alleen van toepassing indien het gevaar in kwestie bij de betrokken machine aanwezig is wanneer deze op de door de fabrikant of diens gemachtigde bedoelde wijze, dan wel in voorzienbare abnormale omstandigheden wordt gebruikt."},{"id":"e7","sourceId":"eu-machinery-directive-2006-42","passageId":"p-b8f648b0edf8a653a62b4d25","quote":"Gezien de stand van de techniek is het evenwel mogelijk dat de daarin gestelde doelen niet kunnen worden bereikt. In dat geval moeten die doelstellingen bij het ontwerp en de bouw van de machine zoveel mogelijk worden nagestreefd."},{"id":"e8","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-134b4650c569fd5d76d35979","quote":"Rectificatie, PB L 169, 4.7.2023, blz. 35 ((EU) 2023/1230)"},{"id":"e9","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a06daab11490f2b92f419673","quote":"Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ ."},{"id":"e10","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a4104fadc3a499dfbb656716","quote":"Wanneer fabrikanten een machine of verwant product in de handel brengen of in bedrijf stellen, waarborgen zij dat deze machine of dit verwante product overeenkomstig de essentiële gezondheids- en veiligheidseisen van bijlage III is ontworpen en gebouwd."},{"id":"e11","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-dc53fb9d1039870063b36657","quote":"Er moeten voorzorgsmaatregelen worden getroffen om risico’s in verband met vallende of uitgeworpen voorwerpen te voorkomen."},{"id":"e12","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-bd60525390b43d8906f5cfe8","quote":"De lidstaten belemmeren niet dat producten die vóór ►C1 20 januari 2027 ◄ overeenkomstig Richtlijn 2006/42/EG in de handel zijn gebracht, op de markt worden aangeboden."},{"id":"e13","sourceId":"eu-machinery-directive-2006-42","passageId":"p-1cca5de0d8dd87bf6fa9d5bb","quote":"Zij passen die bepalingen toe met ingang van 29 december 2009."}],"actor":{"text":"Manufacturer of the machinery or its authorised representative (Article 5(1)(a)); failing a manufacturer within Article 2(i), whoever places the machinery on the market or puts it into service.","evidenceIds":["e3","e4","e5"]},"action":{"text":"Until 19 January 2027, precautions must be taken to prevent risks from falling or ejected objects.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The hazard concerned exists for the machinery when it is used as intended by the manufacturer or authorised representative, or in foreseeable abnormal situations (Annex I, general principle 2).","evidenceIds":["e6"]},{"text":"If the state of the art does not allow the objective to be reached, the machinery must be designed and built to approach it as far as possible (Annex I, general principle 3).","evidenceIds":["e7"]}],"timing":[{"text":"Last day: 19 January 2027. Regulation (EU) 2023/1230 repeals the Directive with effect from 20 January 2027 (Article 51(2); date as corrected by corrigendum C1, OJ L 169, 4.7.2023, p. 35).","evidenceIds":["e2","e8"]},{"text":"From 20 January 2027, the general application date of the Regulation (Article 54), the successor rule is Article 10(1) with Annex III, point 1.3.3, of the Regulation: the same requirement.","evidenceIds":["e9","e10","e11"]},{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e12"]}],"limitations":["The Directive is addressed to the Member States (Article 29); the Belgian transposition is not archived and was not read, so the Belgian wording is unknown. A duty of the manufacturer is not by itself an inspection duty of an employer.","Source: archived Dutch consolidated texts of Directive 2006/42/EC (30 May 2026) and Regulation (EU) 2023/1230 (27 July 2026); later amendments are unknown. The archive labels Annex I passages \"Art. 29\" and Annex III passages \"Art. 6\" by inheritance; the actual place is the annex. Research proposition, not an executable compliance rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-12-29","evidenceIds":["e13"],"note":"Article 26(1) of the Directive: the Member States apply the national provisions that transpose it from 29 December 2009. The archived consolidation shows the quoted rule as original text (▼B), not as a later amendment. The Belgian transposition is not archived, so its own start date is unverified."},"applicationUntil":{"status":"KNOWN","value":"2027-01-20","evidenceIds":["e2","e8"],"note":"Exclusive; the last day is 19 January 2027. Regulation (EU) 2023/1230, Article 51(2), repeals the Directive with effect from 20 January 2027, the date as corrected by corrigendum C1."},"transitional":[{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e12"]}],"verifiedOn":"2026-12-25"}}
```

## lk-ed8b2a1c-e5a1-4bd7-9c32-a9c7d1b2000b

- inputSha256: `3a34a05baaac045c1b6d7534e96daa41cce1fbd6e401e72d856a01432633c4c5`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-3b7f77a2ad009a379beb969b (context), eu-machinery-directive-2006-42/p-518fcac5968479a321e51743 (cited), eu-machinery-directive-2006-42/p-f384700e682c268c8e1cce4b (context), eu-machinery-directive-2006-42/p-62d69c2fe0bee7b26a22ae0a (context), eu-machinery-directive-2006-42/p-b8f648b0edf8a653a62b4d25 (cited), eu-machinery-regulation-2023-1230/p-58f086783b2cfe1429105f78 (context), eu-machinery-regulation-2023-1230/p-26ead602469a1923ba8f064a (cited), eu-machinery-regulation-2023-1230/p-bd60525390b43d8906f5cfe8 (cited), eu-machinery-regulation-2023-1230/p-ab77056e3d31317fb839b4f1 (context), eu-machinery-regulation-2023-1230/p-a06daab11490f2b92f419673 (cited), eu-machinery-regulation-2023-1230/p-675aef8eeba53e2d08597e00 (context), eu-machinery-regulation-2023-1230/p-881ea47ad6e5f0df438c12d7 (context), eu-machinery-regulation-2023-1230/p-d6a1a4ba6c326a940f10c3fb (cited), eu-machinery-regulation-2023-1230/p-472c57b10992a9fb2c851595 (context), eu-machinery-regulation-2023-1230/p-68775b255ea1d217be81a82a (context), eu-machinery-regulation-2023-1230/p-a4104fadc3a499dfbb656716 (cited), eu-machinery-regulation-2023-1230/p-ba72fc77938e68cf91a9bcc3 (context), eu-machinery-regulation-2023-1230/p-9e61f23d94219650c0ef201f (context), eu-machinery-regulation-2023-1230/p-a366e3d1a9eae9d15beb8f15 (cited), eu-machinery-regulation-2023-1230/p-2b8d29e68217d2f91f7c9563 (context), eu-machinery-regulation-2023-1230/p-db41a88cfdc049dcde96a703 (context), eu-machinery-regulation-2023-1230/p-134b4650c569fd5d76d35979 (cited), eu-machinery-regulation-2023-1230/p-909fa74a6da28427fa26b1fa (context), eu-machinery-directive-2006-42/p-c5d9aa3c950b8ca397067b2a (context), eu-machinery-directive-2006-42/p-1cca5de0d8dd87bf6fa9d5bb (cited), eu-machinery-directive-2006-42/p-bb8064710bb3c640aaf123ed (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ed8b2a1c-e5a1-4bd7-9c32-a9c7d1b2000b","kind":"obligation","title":"Machinery Directive 2006/42 Annex I point 1.1.2(b): risks must be reduced in a fixed order: safe design, then protective measures, then information for users (applies until 19 January 2027)","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-518fcac5968479a321e51743","quote":"Bij het kiezen van de meest geschikte oplossingen moet de fabrikant of diens gemachtigde de volgende beginselen toepassen, in de aangeduide volgorde:"},{"id":"e2","sourceId":"eu-machinery-directive-2006-42","passageId":"p-518fcac5968479a321e51743","quote":"de risico's uitsluiten of zoveel mogelijk verminderen (veiligheid in het ontwerp en de bouw van de machine integreren),"},{"id":"e3","sourceId":"eu-machinery-directive-2006-42","passageId":"p-518fcac5968479a321e51743","quote":"de noodzakelijke beveiligingsmaatregelen treffen voor risico's die niet kunnen worden uitgesloten,"},{"id":"e4","sourceId":"eu-machinery-directive-2006-42","passageId":"p-518fcac5968479a321e51743","quote":"de gebruikers informeren over de restrisico's ten gevolge van een tekortkoming van de getroffen beveiligingsmaatregelen, aangeven of een bijzondere opleiding vereist is en vermelden dat persoonlijke beschermingsmiddelen vereist zijn."},{"id":"e5","sourceId":"eu-machinery-directive-2006-42","passageId":"p-b8f648b0edf8a653a62b4d25","quote":"De beginselen van geïntegreerde veiligheid van punt 1.1.2 en de voorschriften inzake markering en gebruiksaanwijzing van de punten 1.7.3 en 1.7.4 gelden in ieder geval."},{"id":"e6","sourceId":"eu-machinery-directive-2006-42","passageId":"p-b8f648b0edf8a653a62b4d25","quote":"Gezien de stand van de techniek is het evenwel mogelijk dat de daarin gestelde doelen niet kunnen worden bereikt. In dat geval moeten die doelstellingen bij het ontwerp en de bouw van de machine zoveel mogelijk worden nagestreefd."},{"id":"e7","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-26ead602469a1923ba8f064a","quote":"Richtlijn 2006/42/EG wordt met ingang van ►C1 20 januari 2027 ◄ ingetrokken."},{"id":"e8","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a06daab11490f2b92f419673","quote":"Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ ."},{"id":"e9","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-bd60525390b43d8906f5cfe8","quote":"De lidstaten belemmeren niet dat producten die vóór ►C1 20 januari 2027 ◄ overeenkomstig Richtlijn 2006/42/EG in de handel zijn gebracht, op de markt worden aangeboden."},{"id":"e10","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-d6a1a4ba6c326a940f10c3fb","quote":"Bij het kiezen van de meest geschikte oplossingen moet de fabrikant de volgende beginselen toepassen, in de aangeduide volgorde:"},{"id":"e11","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-d6a1a4ba6c326a940f10c3fb","quote":"de gevaren wegnemen, of, indien dat niet mogelijk is, de risico’s tot een minimum beperken (veiligheid in het ontwerp en de bouw van de machine of het verwante product integreren);"},{"id":"e12","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-d6a1a4ba6c326a940f10c3fb","quote":"aangeven of een bijzondere opleiding vereist is en aangeven of en wanneer het nodig is om persoonlijke beschermingsmiddelen te verstrekken."},{"id":"e13","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a4104fadc3a499dfbb656716","quote":"Wanneer fabrikanten een machine of verwant product in de handel brengen of in bedrijf stellen, waarborgen zij dat deze machine of dit verwante product overeenkomstig de essentiële gezondheids- en veiligheidseisen van bijlage III is ontworpen en gebouwd."},{"id":"e14","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a366e3d1a9eae9d15beb8f15","quote":"Bijlage I, punten 1.1.2 - 1.1.8\nBijlage III, hoofdstuk 1"},{"id":"e15","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-26ead602469a1923ba8f064a","quote":"Verwijzingen naar de ingetrokken Richtlijn 2006/42/EG gelden als verwijzingen naar deze verordening en worden gelezen volgens de concordantietabel in bijlage XII."},{"id":"e16","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-134b4650c569fd5d76d35979","quote":"Rectificatie, PB L 169, 4.7.2023, blz. 35 ((EU) 2023/1230)"},{"id":"e17","sourceId":"eu-machinery-directive-2006-42","passageId":"p-1cca5de0d8dd87bf6fa9d5bb","quote":"Zij passen die bepalingen toe met ingang van 29 december 2009."}],"actor":{"text":"Manufacturer or authorised representative","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"In selecting the most appropriate solutions, must apply these principles in this order: (1) eliminate or reduce risks as far as possible by building safety into the design and construction; (2) take the necessary protective measures for risks that cannot be eliminated; (3) inform users of the residual risks due to shortcomings of the protective measures, indicate whether particular training is required and state that personal protective equipment is needed.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"This requirement belongs to the principles of safety integration of point 1.1.2, which apply in every case, whatever hazard the machinery presents (Annex I, general principle 2).","evidenceIds":["e5"]},{"text":"If the state of the art does not allow the objective to be reached, the machinery must be designed and built to approach it as far as possible (Annex I, general principle 3).","evidenceIds":["e6"]}],"timing":[{"text":"The Directive applies up to and including 19 January 2027. Regulation (EU) 2023/1230 repeals it with effect from 20 January 2027 (Article 51(2)) and applies in general from that day; some of its articles apply on other dates (Article 54).","evidenceIds":["e7","e8"]},{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e9"]},{"text":"From 20 January 2027 the corresponding requirement is point 1.1.2(b) of Annex III to Regulation (EU) 2023/1230, which the manufacturer must meet under Article 10(1). It keeps the same order; the first step is to eliminate the hazards or, where that is not possible, to minimise the risks, and users must also be told when personal protective equipment has to be provided.","evidenceIds":["e10","e11","e12","e13","e14","e15"]}],"limitations":["Read in the archived Dutch consolidations of Directive 2006/42/EC and Regulation (EU) 2023/1230. Missing source: the Belgian transposition of the Directive is not archived and was not read, so the Belgian rule itself is UNKNOWN. The Directive is addressed to the Member States (Art. 29).","The archive labels Annex I passages \"Art. 29\" by inheritance; the actual place is Annex I.","A product-design duty; it is not by itself an employer inspection duty. Research proposition, not validated; empty arrays do not establish absence of other conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-12-29","evidenceIds":["e17"],"note":"Article 26(1): Member States apply the provisions that transpose the Directive from 29 December 2009. The quoted passages of the Directive are original text in the archived consolidation, not marked as amended. The Belgian transposition is not archived, so its own start date is not verified."},"applicationUntil":{"status":"KNOWN","value":"2027-01-20","evidenceIds":["e7","e8","e16"],"note":"Exclusive: the last day is 19 January 2027. The date is the corrected one: the archived consolidation marks it C1, for the corrigendum in OJ L 169 of 4 July 2023, p. 35."},"verifiedOn":"2026-12-25"}}
```

## lk-ee9f29a5-20e5-4c1d-b48f-a6203a57c9bf

- inputSha256: `b86061abfb77d765fb841bac2c1a08f108075650649fe940893453dc5a9daace`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-cf7e10c38af4cbed54665323 (context), eu-machinery-directive-2006-42/p-a0b6022b364b868c51102e32 (cited), eu-machinery-directive-2006-42/p-438178ace560d7657e1cf38e (context), eu-machinery-directive-2006-42/p-cea84b88bd5c12f44172a338 (context), eu-machinery-directive-2006-42/p-ce9350e7bf822f5194d77b1c (cited), eu-machinery-directive-2006-42/p-cb5f751fd6e265fcc1b69882 (context), eu-machinery-directive-2006-42/p-0fdce880c5fcfa0a7dfd9682 (context), eu-machinery-directive-2006-42/p-bcaa06f19095a013db244e84 (cited), eu-machinery-regulation-2023-1230/p-58f086783b2cfe1429105f78 (context), eu-machinery-regulation-2023-1230/p-26ead602469a1923ba8f064a (cited), eu-machinery-regulation-2023-1230/p-bd60525390b43d8906f5cfe8 (cited), eu-machinery-regulation-2023-1230/p-ab77056e3d31317fb839b4f1 (context), eu-machinery-regulation-2023-1230/p-a06daab11490f2b92f419673 (cited), eu-machinery-regulation-2023-1230/p-675aef8eeba53e2d08597e00 (context), eu-machinery-regulation-2023-1230/p-db41a88cfdc049dcde96a703 (context), eu-machinery-regulation-2023-1230/p-134b4650c569fd5d76d35979 (cited), eu-machinery-regulation-2023-1230/p-909fa74a6da28427fa26b1fa (context), eu-machinery-regulation-2023-1230/p-68775b255ea1d217be81a82a (context), eu-machinery-regulation-2023-1230/p-a4104fadc3a499dfbb656716 (cited), eu-machinery-regulation-2023-1230/p-ba72fc77938e68cf91a9bcc3 (context), eu-machinery-regulation-2023-1230/p-d6e27feaf97c585fc3c516e5 (context), eu-machinery-regulation-2023-1230/p-d5072c7a6acb91fca4925def (cited), eu-machinery-regulation-2023-1230/p-f970889395a0d42e68706bbe (context), eu-machinery-directive-2006-42/p-c5d9aa3c950b8ca397067b2a (context), eu-machinery-directive-2006-42/p-1cca5de0d8dd87bf6fa9d5bb (cited), eu-machinery-directive-2006-42/p-bb8064710bb3c640aaf123ed (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ee9f29a5-20e5-4c1d-b48f-a6203a57c9bf","kind":"obligation","title":"Until 19 January 2027: Machinery manufacturer provides the necessary information, such as the instructions, before placing machinery on the market or putting it into service (Directive 2006/42/EC, Article 5(1)(c))","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-a0b6022b364b868c51102e32","quote":"De fabrikant of diens gemachtigde moet, alvorens een machine in de handel te brengen en/of in bedrijf te stellen:"},{"id":"e2","sourceId":"eu-machinery-directive-2006-42","passageId":"p-a0b6022b364b868c51102e32","quote":"inzonderheid de noodzakelijke informatie verstrekken, zoals de gebruiksaanwijzing;"},{"id":"e3","sourceId":"eu-machinery-directive-2006-42","passageId":"p-ce9350e7bf822f5194d77b1c","quote":"„fabrikant”: elke natuurlijke persoon of rechtspersoon die een onder deze richtlijn vallende machine of niet voltooide machine ontwerpt en/of produceert, en die verantwoordelijk is voor de overeenstemming van deze machine of niet voltooide machine met deze richtlijn teneinde haar onder zijn eigen naam of merk of voor eigen gebruik in de handel te brengen of voor eigen gebruik. Bij gebreke van een fabrikant die aan deze definitie voldoet, wordt elke natuurlijke of rechtspersoon die een onder deze richtlijn vallende machine of niet voltooide machine in de handel brengt of in bedrijf stelt, als fabrikant beschouwd;"},{"id":"e4","sourceId":"eu-machinery-directive-2006-42","passageId":"p-bcaa06f19095a013db244e84","quote":"In deze richtlijn worden onder „machines” verstaan, de producten bedoeld in artikel 1, lid 1, punten a) tot en met f)."},{"id":"e5","sourceId":"eu-machinery-directive-2006-42","passageId":"p-a0b6022b364b868c51102e32","quote":"De fabrikant of diens gemachtigde moet, alvorens een niet voltooide machine in de handel te brengen, zich ervan vergewissen dat de in artikel 13 bedoelde procedures zijn afgewikkeld."},{"id":"e6","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-26ead602469a1923ba8f064a","quote":"Richtlijn 2006/42/EG wordt met ingang van ►C1 20 januari 2027 ◄ ingetrokken."},{"id":"e7","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-bd60525390b43d8906f5cfe8","quote":"De lidstaten belemmeren niet dat producten die vóór ►C1 20 januari 2027 ◄ overeenkomstig Richtlijn 2006/42/EG in de handel zijn gebracht, op de markt worden aangeboden."},{"id":"e8","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a06daab11490f2b92f419673","quote":"Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ ."},{"id":"e9","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-134b4650c569fd5d76d35979","quote":"Rectificatie, PB L 169, 4.7.2023, blz. 35 ((EU) 2023/1230)"},{"id":"e10","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a4104fadc3a499dfbb656716","quote":"De fabrikanten zien erop toe dat machines of verwante producten vergezeld gaan van de gebruiksaanwijzing en informatie die zijn vermeld in bijlage III. De gebruiksaanwijzing mag worden verstrekt in digitaal formaat."},{"id":"e11","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-d5072c7a6acb91fca4925def","quote":"Artikel 5\nArtikelen 10 en 11"},{"id":"e12","sourceId":"eu-machinery-directive-2006-42","passageId":"p-1cca5de0d8dd87bf6fa9d5bb","quote":"Zij passen die bepalingen toe met ingang van 29 december 2009."}],"actor":{"text":"Manufacturer of the machinery or its authorised representative; failing a manufacturer within Article 2(i), whoever places the machinery on the market or puts it into service. The definition also covers machinery made for own use.","evidenceIds":["e1","e3"]},"action":{"text":"Until 19 January 2027, before placing machinery on the market and/or putting it into service, the manufacturer or authorised representative must provide, in particular, the necessary information, such as the instructions.","evidenceIds":["e1","e2","e6"]},"conditions":[{"text":"'Machinery' means the products in Article 1(1)(a) to (f). Partly completed machinery follows Articles 5(2) and 13 instead.","evidenceIds":["e4","e5"]}],"timing":[{"text":"Before the machinery is placed on the market and/or put into service.","evidenceIds":["e1"]},{"text":"Last day: 19 January 2027. Regulation (EU) 2023/1230 repeals the Directive with effect from 20 January 2027 (Article 51(2); date as corrected by corrigendum C1, OJ L 169, 4.7.2023, p. 35).","evidenceIds":["e6","e9"]},{"text":"From 20 January 2027, the general application date of the Regulation (Article 54), the successor rule is Article 10(7) of the Regulation: manufacturers ensure that machinery is accompanied by the instructions and information of Annex III; the instructions may be in digital form (concordance table, Annex XII: Article 5 becomes Articles 10 and 11).","evidenceIds":["e8","e10","e11"]},{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e7"]}],"limitations":["The Directive names the instructions as an example of the necessary information, not as the only item. Their content and language are governed by Annex I, point 1.7.4, and are not stated here.","Emergency derogations for crisis-relevant machinery (Articles 21b to 21f; numbered 21 ter to 21 septies in Dutch) apply only when activated under Regulation (EU) 2024/2747; whether any activation exists is unknown here. They concern the notified-body procedures and the CE marking (Article 21d(1) and (7)) and are stated in the records on points (d) and (f).","One of the six duties of Article 5(1); the others are in lk-d9a1f00d-8424-4aa6-a6f4-6ad82b24ba5c, lk-b667c243-da9f-400b-806b-92787bd0c5db, lk-265b2972-c840-4904-8b19-20c4f3e15792, lk-58454ee9-6088-44fb-be9a-3a2ee249375a, lk-6ad58e63-c959-46b1-b29d-82b11158daa9.","The Directive is addressed to the Member States; the Belgian transposition is not archived and was not read, so the Belgian wording and applicability stay unknown. Product-design duties are not automatically employer inspection duties.","Source: archived Dutch consolidated text of Directive 2006/42/EC and archived Dutch text of Regulation (EU) 2023/1230 with corrigendum marker C1; amendments not in the archived copies stay unknown. Research proposition, not an executable compliance rule.","Split on 2026-12-23 from lk-b4fe0d29-a39d-4c72-9b56-8e21d4f9a014.","Article 52(1) of the Regulation covers products placed on the market before 20 January 2027. It does not mention machinery that is first put into service from that day without having been placed on the market, such as machinery made for own use.","Related record on the Regulation: lk-18ae5e93-3887-42d7-a356-7dfb2c2eb21b."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-b4fe0d29-a39d-4c72-9b56-8e21d4f9a014","evidenceIds":["e1","e2"],"note":"Atomic successor: Article 5(1)(c)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-12-29","evidenceIds":["e12"],"note":"Article 26(1) of the Directive: the Member States apply the national provisions that transpose it from 29 December 2009. The archived consolidation shows the quoted rule as original text (▼B), not as a later amendment. The Belgian transposition is not archived, so its own start date is unverified."},"applicationUntil":{"status":"KNOWN","value":"2027-01-20","evidenceIds":["e6","e9"],"note":"Exclusive; the last day is 19 January 2027. Regulation (EU) 2023/1230, Article 51(2), repeals the Directive with effect from 20 January 2027, the date as corrected by corrigendum C1."},"transitional":[{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e7"]}],"verifiedOn":"2026-12-25"}}
```

## lk-f03b241a-e25a-4b13-8c40-8df9b31c0010

- inputSha256: `23197f3bede6a30701c73cd0a77856d8f606fcc1652dbf05ae416acd5c16bfd1`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-cc9062a57d4296dfcdbbcbec (context), eu-machinery-directive-2006-42/p-375855448035a9765232865d (cited), eu-machinery-directive-2006-42/p-7fe620f9391f7db728309a22 (context), eu-machinery-regulation-2023-1230/p-58f086783b2cfe1429105f78 (context), eu-machinery-regulation-2023-1230/p-26ead602469a1923ba8f064a (cited), eu-machinery-regulation-2023-1230/p-bd60525390b43d8906f5cfe8 (cited), eu-machinery-regulation-2023-1230/p-ab77056e3d31317fb839b4f1 (context), eu-machinery-regulation-2023-1230/p-a06daab11490f2b92f419673 (cited), eu-machinery-regulation-2023-1230/p-675aef8eeba53e2d08597e00 (context), eu-machinery-regulation-2023-1230/p-6fdaa67522963d989daa52d6 (context), eu-machinery-regulation-2023-1230/p-fbbc015e0d06366fa4049bf4 (cited), eu-machinery-regulation-2023-1230/p-dcd57fda0ce99ede2c6a67cb (context), eu-machinery-regulation-2023-1230/p-c5b5724094fffadab9d172e2 (context), eu-machinery-regulation-2023-1230/p-90a03020e0cae2d720518f54 (cited), eu-machinery-regulation-2023-1230/p-49d355b8954d53e9adcf0165 (cited), eu-machinery-regulation-2023-1230/p-f8fd90e1f877ca4733d79c86 (context), eu-machinery-regulation-2023-1230/p-db41a88cfdc049dcde96a703 (context), eu-machinery-regulation-2023-1230/p-134b4650c569fd5d76d35979 (cited), eu-machinery-regulation-2023-1230/p-909fa74a6da28427fa26b1fa (context), eu-machinery-directive-2006-42/p-c5d9aa3c950b8ca397067b2a (context), eu-machinery-directive-2006-42/p-1cca5de0d8dd87bf6fa9d5bb (cited), eu-machinery-directive-2006-42/p-bb8064710bb3c640aaf123ed (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f03b241a-e25a-4b13-8c40-8df9b31c0010","kind":"obligation","title":"Machinery Directive 2006/42 Article 17(2): when a Member State finds non-conforming marking, the manufacturer must bring the product into conformity and end the infringement (applies until 19 January 2027)","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-375855448035a9765232865d","quote":"Wanneer een lidstaat een niet-conforme markering vaststelt, is de fabrikant of diens gemachtigde verplicht het product weer met de betreffende bepalingen van deze richtlijn in overeenstemming te brengen en de inbreuk overeenkomstig de door de lidstaat vastgestelde voorwaarden te doen beëindigen."},{"id":"e2","sourceId":"eu-machinery-directive-2006-42","passageId":"p-375855448035a9765232865d","quote":"het aanbrengen van de CE-markering uit hoofde van deze richtlijn op producten waarop deze richtlijn geen betrekking heeft,"},{"id":"e3","sourceId":"eu-machinery-directive-2006-42","passageId":"p-375855448035a9765232865d","quote":"het ontbreken van de CE-markering en/of het ontbreken van de EG-verklaring van overeenstemming bij een machine,"},{"id":"e4","sourceId":"eu-machinery-directive-2006-42","passageId":"p-375855448035a9765232865d","quote":"het aanbrengen op een machine van een ander merkteken dan de CE-markering dat krachtens artikel 16, lid 3, verboden is."},{"id":"e5","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-26ead602469a1923ba8f064a","quote":"Richtlijn 2006/42/EG wordt met ingang van ►C1 20 januari 2027 ◄ ingetrokken."},{"id":"e6","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a06daab11490f2b92f419673","quote":"Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ ."},{"id":"e7","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-bd60525390b43d8906f5cfe8","quote":"De lidstaten belemmeren niet dat producten die vóór ►C1 20 januari 2027 ◄ overeenkomstig Richtlijn 2006/42/EG in de handel zijn gebracht, op de markt worden aangeboden."},{"id":"e8","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-bd60525390b43d8906f5cfe8","quote":"Hoofdstuk VI van deze verordening is echter met ingang van ►C1 19 juli 2023 ◄ in plaats van artikel 11 van Richtlijn 2006/42/EG van overeenkomstige toepassing op dergelijke producten"},{"id":"e9","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-fbbc015e0d06366fa4049bf4","quote":"verlangt een lidstaat, indien hij met betrekking tot een machine of een verwant product een van de volgende feiten vaststelt, van de betrokken marktdeelnemer dat deze een einde maakt aan de niet-conformiteit:"},{"id":"e10","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-fbbc015e0d06366fa4049bf4","quote":"de CE-markering is niet aangebracht;"},{"id":"e11","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-90a03020e0cae2d720518f54","quote":"Artikel 17"},{"id":"e12","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-49d355b8954d53e9adcf0165","quote":"Artikel 46"},{"id":"e13","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-26ead602469a1923ba8f064a","quote":"Verwijzingen naar de ingetrokken Richtlijn 2006/42/EG gelden als verwijzingen naar deze verordening en worden gelezen volgens de concordantietabel in bijlage XII."},{"id":"e14","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-134b4650c569fd5d76d35979","quote":"Rectificatie, PB L 169, 4.7.2023, blz. 35 ((EU) 2023/1230)"},{"id":"e15","sourceId":"eu-machinery-directive-2006-42","passageId":"p-1cca5de0d8dd87bf6fa9d5bb","quote":"Zij passen die bepalingen toe met ingang van 29 december 2009."}],"actor":{"text":"Manufacturer or authorised representative","evidenceIds":["e1"]},"action":{"text":"Must bring the product back into conformity with the relevant provisions of the Directive and end the infringement under the conditions set by the Member State.","evidenceIds":["e1"]},"conditions":[{"text":"A Member State has found non-conforming marking. That is: (a) CE marking under the Directive on a product that the Directive does not cover; (b) machinery without the CE marking and/or without the EC declaration of conformity; (c) a marking on machinery, other than the CE marking, that Article 16(3) prohibits (Article 17(1)).","evidenceIds":["e1","e2","e3","e4"]}],"timing":[{"text":"The Directive applies up to and including 19 January 2027. Regulation (EU) 2023/1230 repeals it with effect from 20 January 2027 (Article 51(2)) and applies in general from that day; some of its articles apply on other dates (Article 54).","evidenceIds":["e5","e6"]},{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e7"]},{"text":"For such products, Chapter VI of the Regulation, which contains Article 46, has applied by analogy since 19 July 2023 in place of Article 11 of the Directive (Article 52(1)). The text does not say that it also replaces Article 17 before 20 January 2027.","evidenceIds":["e8"]},{"text":"From 20 January 2027 the corresponding rule is Article 46 of Regulation (EU) 2023/1230 on formal non-conformity: the Member State requires the economic operator concerned to end the non-conformity, among others where the CE marking is missing or wrongly affixed.","evidenceIds":["e9","e10","e11","e12","e13"]}],"limitations":["Read in the archived Dutch consolidations of Directive 2006/42/EC and Regulation (EU) 2023/1230. Missing source: the Belgian transposition of the Directive is not archived and was not read, so the Belgian rule itself is UNKNOWN. The Directive is addressed to the Member States (Art. 29).","A duty of the manufacturer or authorised representative; it is not by itself an employer duty. Research proposition, not validated; empty arrays do not establish absence of other conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-12-29","evidenceIds":["e15"],"note":"Article 26(1): Member States apply the provisions that transpose the Directive from 29 December 2009. The quoted passages of the Directive are original text in the archived consolidation, not marked as amended. The Belgian transposition is not archived, so its own start date is not verified."},"applicationUntil":{"status":"KNOWN","value":"2027-01-20","evidenceIds":["e5","e6","e14"],"note":"Exclusive: the last day is 19 January 2027. The date is the corrected one: the archived consolidation marks it C1, for the corrigendum in OJ L 169 of 4 July 2023, p. 35."},"verifiedOn":"2026-12-25"}}
```

## lk-f187c2e6-0c9d-4ad2-91b5-ade8b4e1000d

- inputSha256: `ed74073fec7d82deced3117106daa60a7a2c8b8bf43cd2daa572a3700e8c834a`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-1a7a32eed2e834f69fb9d999 (context), eu-machinery-directive-2006-42/p-0fa5409a5c27eec422a932dc (cited), eu-machinery-directive-2006-42/p-4fea486ad3a55f0cdc6cd8c8 (context), eu-machinery-directive-2006-42/p-cf7e10c38af4cbed54665323 (context), eu-machinery-directive-2006-42/p-a0b6022b364b868c51102e32 (cited), eu-machinery-directive-2006-42/p-438178ace560d7657e1cf38e (context), eu-machinery-directive-2006-42/p-cea84b88bd5c12f44172a338 (context), eu-machinery-directive-2006-42/p-ce9350e7bf822f5194d77b1c (cited), eu-machinery-directive-2006-42/p-cb5f751fd6e265fcc1b69882 (context), eu-machinery-directive-2006-42/p-62d69c2fe0bee7b26a22ae0a (context), eu-machinery-directive-2006-42/p-b8f648b0edf8a653a62b4d25 (cited), eu-machinery-directive-2006-42/p-3b7f77a2ad009a379beb969b (context), eu-machinery-regulation-2023-1230/p-58f086783b2cfe1429105f78 (context), eu-machinery-regulation-2023-1230/p-26ead602469a1923ba8f064a (cited), eu-machinery-regulation-2023-1230/p-bd60525390b43d8906f5cfe8 (cited), eu-machinery-regulation-2023-1230/p-ab77056e3d31317fb839b4f1 (context), eu-machinery-regulation-2023-1230/p-a06daab11490f2b92f419673 (cited), eu-machinery-regulation-2023-1230/p-675aef8eeba53e2d08597e00 (context), eu-machinery-regulation-2023-1230/p-db41a88cfdc049dcde96a703 (context), eu-machinery-regulation-2023-1230/p-134b4650c569fd5d76d35979 (cited), eu-machinery-regulation-2023-1230/p-909fa74a6da28427fa26b1fa (context), eu-machinery-regulation-2023-1230/p-68775b255ea1d217be81a82a (context), eu-machinery-regulation-2023-1230/p-a4104fadc3a499dfbb656716 (cited), eu-machinery-regulation-2023-1230/p-ba72fc77938e68cf91a9bcc3 (context), eu-machinery-regulation-2023-1230/p-f1cf743e40b136bc2d0e9af5 (context), eu-machinery-regulation-2023-1230/p-fc53959bd4cf97f1a57c02f1 (cited), eu-machinery-regulation-2023-1230/p-8c2baed394c540d0c3698fd5 (cited), eu-machinery-regulation-2023-1230/p-c94b12455d63895e3c5dcb9d (context), eu-machinery-directive-2006-42/p-c5d9aa3c950b8ca397067b2a (context), eu-machinery-directive-2006-42/p-1cca5de0d8dd87bf6fa9d5bb (cited), eu-machinery-directive-2006-42/p-bb8064710bb3c640aaf123ed (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f187c2e6-0c9d-4ad2-91b5-ade8b4e1000d","kind":"obligation","title":"Until 19 January 2027: Machinery is fitted with one or more emergency-stop devices, with two exclusions (Directive 2006/42/EC, Annex I, 1.2.4.3)","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-0fa5409a5c27eec422a932dc","quote":"Een machine moet zijn voorzien van één of meer noodstopinrichtingen waarmee reële of dreigende gevaarlijke situaties kunnen worden afgewend."},{"id":"e2","sourceId":"eu-machinery-directive-2006-42","passageId":"p-0fa5409a5c27eec422a932dc","quote":"machines waarbij het risico niet verminderd zou worden door de noodstopinrichting, hetzij omdat deze de normale tijd waarbinnen de machine stopt niet vermindert, hetzij omdat deze het niet mogelijk maakt de in verband met het risico vereiste bijzondere maatregelen te nemen,"},{"id":"e3","sourceId":"eu-machinery-directive-2006-42","passageId":"p-0fa5409a5c27eec422a932dc","quote":"met de hand vastgehouden en/of met de hand geleide draagbare machines."},{"id":"e4","sourceId":"eu-machinery-directive-2006-42","passageId":"p-a0b6022b364b868c51102e32","quote":"De fabrikant of diens gemachtigde moet, alvorens een machine in de handel te brengen en/of in bedrijf te stellen:"},{"id":"e5","sourceId":"eu-machinery-directive-2006-42","passageId":"p-a0b6022b364b868c51102e32","quote":"zich ervan vergewissen dat deze machine in overeenstemming is met de toepasselijke, in bijlage I vermelde essentiële gezondheids- en veiligheidseisen;"},{"id":"e6","sourceId":"eu-machinery-directive-2006-42","passageId":"p-ce9350e7bf822f5194d77b1c","quote":"„fabrikant”: elke natuurlijke persoon of rechtspersoon die een onder deze richtlijn vallende machine of niet voltooide machine ontwerpt en/of produceert, en die verantwoordelijk is voor de overeenstemming van deze machine of niet voltooide machine met deze richtlijn teneinde haar onder zijn eigen naam of merk of voor eigen gebruik in de handel te brengen of voor eigen gebruik. Bij gebreke van een fabrikant die aan deze definitie voldoet, wordt elke natuurlijke of rechtspersoon die een onder deze richtlijn vallende machine of niet voltooide machine in de handel brengt of in bedrijf stelt, als fabrikant beschouwd;"},{"id":"e7","sourceId":"eu-machinery-directive-2006-42","passageId":"p-0fa5409a5c27eec422a932dc","quote":"De noodstopfunctie moet te allen tijde beschikbaar en operationeel zijn, ongeacht de bedrijfsmodus."},{"id":"e8","sourceId":"eu-machinery-directive-2006-42","passageId":"p-0fa5409a5c27eec422a932dc","quote":"Noodstopinrichtingen dienen ter ondersteuning van andere veiligheidsmaatregelen, niet ter vervanging ervan."},{"id":"e9","sourceId":"eu-machinery-directive-2006-42","passageId":"p-0fa5409a5c27eec422a932dc","quote":"Dit geldt niet voor:"},{"id":"e10","sourceId":"eu-machinery-directive-2006-42","passageId":"p-b8f648b0edf8a653a62b4d25","quote":"De verplichtingen die zijn vervat in de essentiële veiligheids- en gezondheidseisen zijn alleen van toepassing indien het gevaar in kwestie bij de betrokken machine aanwezig is wanneer deze op de door de fabrikant of diens gemachtigde bedoelde wijze, dan wel in voorzienbare abnormale omstandigheden wordt gebruikt. De beginselen van geïntegreerde veiligheid van punt 1.1.2 en de voorschriften inzake markering en gebruiksaanwijzing van de punten 1.7.3 en 1.7.4 gelden in ieder geval."},{"id":"e11","sourceId":"eu-machinery-directive-2006-42","passageId":"p-b8f648b0edf8a653a62b4d25","quote":"De in deze bijlage vermelde essentiële veiligheids- en gezondheidseisen zijn dwingend. Gezien de stand van de techniek is het evenwel mogelijk dat de daarin gestelde doelen niet kunnen worden bereikt. In dat geval moeten die doelstellingen bij het ontwerp en de bouw van de machine zoveel mogelijk worden nagestreefd."},{"id":"e12","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-26ead602469a1923ba8f064a","quote":"Richtlijn 2006/42/EG wordt met ingang van ►C1 20 januari 2027 ◄ ingetrokken."},{"id":"e13","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-bd60525390b43d8906f5cfe8","quote":"De lidstaten belemmeren niet dat producten die vóór ►C1 20 januari 2027 ◄ overeenkomstig Richtlijn 2006/42/EG in de handel zijn gebracht, op de markt worden aangeboden."},{"id":"e14","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a06daab11490f2b92f419673","quote":"Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ ."},{"id":"e15","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-134b4650c569fd5d76d35979","quote":"Rectificatie, PB L 169, 4.7.2023, blz. 35 ((EU) 2023/1230)"},{"id":"e16","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a4104fadc3a499dfbb656716","quote":"Wanneer fabrikanten een machine of verwant product in de handel brengen of in bedrijf stellen, waarborgen zij dat deze machine of dit verwante product overeenkomstig de essentiële gezondheids- en veiligheidseisen van bijlage III is ontworpen en gebouwd."},{"id":"e17","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-fc53959bd4cf97f1a57c02f1","quote":"Machines en verwante producten moeten voorzien zijn van een of meer noodstopvoorzieningen waarmee reële of dreigende gevaarlijke situaties kunnen worden afgewend."},{"id":"e18","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-fc53959bd4cf97f1a57c02f1","quote":"machines en verwante producten waarbij het risico niet verminderd zou worden door de noodstopvoorziening, hetzij omdat deze de normale tijd waarbinnen het machineproduct stopt, niet vermindert, hetzij omdat deze het niet mogelijk maakt de bijzondere maatregelen te nemen die het risico vereist;"},{"id":"e19","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-8c2baed394c540d0c3698fd5","quote":"draagbare machines en verwante producten die met de hand worden vastgehouden of met de hand worden geleid."},{"id":"e20","sourceId":"eu-machinery-directive-2006-42","passageId":"p-1cca5de0d8dd87bf6fa9d5bb","quote":"Zij passen die bepalingen toe met ingang van 29 december 2009."}],"actor":{"text":"Manufacturer of the machinery or its authorised representative (Article 5(1)(a)). The manufacturer is whoever designs and/or manufactures the machinery and is responsible for its conformity, including for own use; failing such a person, whoever places it on the market or puts it into service (Article 2(i)).","evidenceIds":["e4","e5","e6"]},"action":{"text":"Until 19 January 2027, machinery must be fitted with one or more emergency-stop devices with which actual or impending dangerous situations can be averted. The emergency-stop function must be available and operational at all times, whatever the operating mode.","evidenceIds":["e1","e7","e12"]},"conditions":[{"text":"The requirement applies only if the hazard in question exists for the machinery when used as intended by the manufacturer or authorised representative, or in foreseeable abnormal situations (Annex I, General principles, point 2).","evidenceIds":["e10"]},{"text":"The essential requirements are mandatory, but where the state of the art does not allow their objectives to be reached, the machinery must be designed and constructed to approach them as far as possible (Annex I, General principles, point 3).","evidenceIds":["e11"]},{"text":"Emergency-stop devices support other safety measures and do not replace them.","evidenceIds":["e8"]}],"exceptions":[{"text":"Machinery for which an emergency-stop device would not reduce the risk, either because it would not shorten the normal stopping time or because it would not allow the special measures required by the risk to be taken.","evidenceIds":["e9","e2"]},{"text":"Hand-held and/or hand-guided portable machinery.","evidenceIds":["e9","e3"]}],"timing":[{"text":"Last day: 19 January 2027. Regulation (EU) 2023/1230 repeals the Directive with effect from 20 January 2027 (Article 51(2); date as corrected by corrigendum C1, OJ L 169, 4.7.2023, p. 35).","evidenceIds":["e12","e15"]},{"text":"From 20 January 2027, the general application date of the Regulation (Article 54), the successor rule is Article 10(1) with Annex III, point 1.2.4.3, of the Regulation: the same requirement with the same two exclusions.","evidenceIds":["e14","e16","e17","e18","e19"]},{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e13"]}],"limitations":["The Directive is addressed to the Member States; the Belgian transposition is not archived and was not read, so the Belgian wording and applicability stay unknown. Product-design duties are not automatically employer inspection duties.","Not stated here: the design requirements of point 1.2.4.3 for the device itself (recognisable and quickly accessible controls, stopping as quickly as possible without extra risk, holding the stop command, release and restart) and point 1.2.4.4 on assemblies of machinery.","Source: archived Dutch consolidated text of Directive 2006/42/EC and archived Dutch text of Regulation (EU) 2023/1230 with corrigendum marker C1; amendments not in the archived copies stay unknown. Research proposition, not an executable compliance rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-12-29","evidenceIds":["e20"],"note":"Article 26(1) of the Directive: the Member States apply the national provisions that transpose it from 29 December 2009. The archived consolidation shows the quoted rule as original text (▼B), not as a later amendment. The Belgian transposition is not archived, so its own start date is unverified."},"applicationUntil":{"status":"KNOWN","value":"2027-01-20","evidenceIds":["e12","e15"],"note":"Exclusive; the last day is 19 January 2027. Regulation (EU) 2023/1230, Article 51(2), repeals the Directive with effect from 20 January 2027, the date as corrected by corrigendum C1."},"transitional":[{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e13"]}],"verifiedOn":"2026-12-25"}}
```

## lk-f8e23c19-a6c2-48f1-9bd3-d1e7a3b20009

- inputSha256: `ad03afb4e03f32a037c13f69d9e0cdabdf3a70156b793c45603081e9f857968b`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-aaf5961641093c7dc6fe1966 (context), eu-machinery-directive-2006-42/p-5da66a28f104979cea5df6aa (cited), eu-machinery-directive-2006-42/p-9b34c4e51d6670b2128d3835 (cited), eu-machinery-directive-2006-42/p-cf7e10c38af4cbed54665323 (context), eu-machinery-directive-2006-42/p-a0b6022b364b868c51102e32 (cited), eu-machinery-directive-2006-42/p-438178ace560d7657e1cf38e (context), eu-machinery-directive-2006-42/p-0e7ae0c0332a0d8cab440d8a (context), eu-machinery-directive-2006-42/p-62d69c2fe0bee7b26a22ae0a (context), eu-machinery-directive-2006-42/p-b8f648b0edf8a653a62b4d25 (cited), eu-machinery-directive-2006-42/p-3b7f77a2ad009a379beb969b (context), eu-machinery-regulation-2023-1230/p-58f086783b2cfe1429105f78 (context), eu-machinery-regulation-2023-1230/p-26ead602469a1923ba8f064a (cited), eu-machinery-regulation-2023-1230/p-bd60525390b43d8906f5cfe8 (cited), eu-machinery-regulation-2023-1230/p-ab77056e3d31317fb839b4f1 (context), eu-machinery-regulation-2023-1230/p-a06daab11490f2b92f419673 (cited), eu-machinery-regulation-2023-1230/p-675aef8eeba53e2d08597e00 (context), eu-machinery-regulation-2023-1230/p-39e0b7597e182e4ff0923847 (context), eu-machinery-regulation-2023-1230/p-9e139bcc71681255357b6a11 (cited), eu-machinery-regulation-2023-1230/p-408fbc5a955f22c12f08ff08 (context), eu-machinery-regulation-2023-1230/p-68775b255ea1d217be81a82a (context), eu-machinery-regulation-2023-1230/p-a4104fadc3a499dfbb656716 (cited), eu-machinery-regulation-2023-1230/p-ba72fc77938e68cf91a9bcc3 (context), eu-machinery-regulation-2023-1230/p-db41a88cfdc049dcde96a703 (context), eu-machinery-regulation-2023-1230/p-134b4650c569fd5d76d35979 (cited), eu-machinery-regulation-2023-1230/p-909fa74a6da28427fa26b1fa (context), eu-machinery-directive-2006-42/p-c5d9aa3c950b8ca397067b2a (context), eu-machinery-directive-2006-42/p-1cca5de0d8dd87bf6fa9d5bb (cited), eu-machinery-directive-2006-42/p-bb8064710bb3c640aaf123ed (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f8e23c19-a6c2-48f1-9bd3-d1e7a3b20009","kind":"obligation","title":"Machinery Directive 2006/42 Annex I point 1.2.1: control systems must be designed and built so that loads, external influences, hardware, software or logic faults and foreseeable human error do not lead to hazardous situations (applies until 19 January 2027)","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-5da66a28f104979cea5df6aa","quote":"De besturingssystemen moeten zodanig ontworpen en gebouwd zijn dat er geen gevaarlijke situaties ontstaan."},{"id":"e2","sourceId":"eu-machinery-directive-2006-42","passageId":"p-5da66a28f104979cea5df6aa","quote":"zij bestand zijn tegen de normale bedrijfsbelasting en tegen invloeden van buitenaf,"},{"id":"e3","sourceId":"eu-machinery-directive-2006-42","passageId":"p-5da66a28f104979cea5df6aa","quote":"een storing in de apparatuur of de programmatuur van het besturingssysteem niet tot een gevaarlijke situatie leidt,"},{"id":"e4","sourceId":"eu-machinery-directive-2006-42","passageId":"p-5da66a28f104979cea5df6aa","quote":"fouten in de besturingslogica niet tot een gevaarlijke situatie leiden,"},{"id":"e5","sourceId":"eu-machinery-directive-2006-42","passageId":"p-a0b6022b364b868c51102e32","quote":"De fabrikant of diens gemachtigde moet, alvorens een machine in de handel te brengen en/of in bedrijf te stellen:\na)\nzich ervan vergewissen dat deze machine in overeenstemming is met de toepasselijke, in bijlage I vermelde essentiële gezondheids- en veiligheidseisen;"},{"id":"e6","sourceId":"eu-machinery-directive-2006-42","passageId":"p-9b34c4e51d6670b2128d3835","quote":"redelijkerwijs voorzienbare menselijke fouten gedurende de werking niet tot een gevaarlijke situatie leiden."},{"id":"e7","sourceId":"eu-machinery-directive-2006-42","passageId":"p-b8f648b0edf8a653a62b4d25","quote":"De verplichtingen die zijn vervat in de essentiële veiligheids- en gezondheidseisen zijn alleen van toepassing indien het gevaar in kwestie bij de betrokken machine aanwezig is wanneer deze op de door de fabrikant of diens gemachtigde bedoelde wijze, dan wel in voorzienbare abnormale omstandigheden wordt gebruikt."},{"id":"e8","sourceId":"eu-machinery-directive-2006-42","passageId":"p-b8f648b0edf8a653a62b4d25","quote":"Gezien de stand van de techniek is het evenwel mogelijk dat de daarin gestelde doelen niet kunnen worden bereikt. In dat geval moeten die doelstellingen bij het ontwerp en de bouw van de machine zoveel mogelijk worden nagestreefd."},{"id":"e9","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-26ead602469a1923ba8f064a","quote":"Richtlijn 2006/42/EG wordt met ingang van ►C1 20 januari 2027 ◄ ingetrokken."},{"id":"e10","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a06daab11490f2b92f419673","quote":"Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ ."},{"id":"e11","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-bd60525390b43d8906f5cfe8","quote":"De lidstaten belemmeren niet dat producten die vóór ►C1 20 januari 2027 ◄ overeenkomstig Richtlijn 2006/42/EG in de handel zijn gebracht, op de markt worden aangeboden."},{"id":"e12","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-9e139bcc71681255357b6a11","quote":"De besturingssystemen moeten zodanig ontworpen en gebouwd zijn dat er geen gevaarlijke situaties ontstaan."},{"id":"e13","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-9e139bcc71681255357b6a11","quote":"bestand zijn tegen de voorziene bedrijfsbelasting en tegen al dan niet voorziene invloeden van buitenaf, met inbegrip van redelijkerwijs voorzienbare kwaadwillige pogingen van derden die tot een gevaarlijke situatie leiden;"},{"id":"e14","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a4104fadc3a499dfbb656716","quote":"Wanneer fabrikanten een machine of verwant product in de handel brengen of in bedrijf stellen, waarborgen zij dat deze machine of dit verwante product overeenkomstig de essentiële gezondheids- en veiligheidseisen van bijlage III is ontworpen en gebouwd."},{"id":"e15","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-134b4650c569fd5d76d35979","quote":"Rectificatie, PB L 169, 4.7.2023, blz. 35 ((EU) 2023/1230)"},{"id":"e16","sourceId":"eu-machinery-directive-2006-42","passageId":"p-1cca5de0d8dd87bf6fa9d5bb","quote":"Zij passen die bepalingen toe met ingang van 29 december 2009."}],"actor":{"text":"Manufacturer or authorised representative of the machinery","evidenceIds":["e5"]},"action":{"text":"Must design and build control systems so that no hazardous situations arise. In particular, they must be designed and built so that all four of the following are met: (a) they withstand normal operating loads and external influences; (b) a fault in the hardware or software of the control system does not lead to a hazardous situation; (c) errors in the control system logic do not lead to hazardous situations; (d) reasonably foreseeable human error during operation does not lead to a hazardous situation.","evidenceIds":["e1","e2","e3","e4","e6"]},"conditions":[{"text":"The hazard concerned exists for the machinery when it is used as intended by the manufacturer or authorised representative, or in foreseeable abnormal situations (Annex I, general principle 2).","evidenceIds":["e7"]}],"exceptions":[{"text":"If the state of the art does not allow the objective to be reached, the machinery must be designed and built to approach it as far as possible (Annex I, general principle 3).","evidenceIds":["e8"]}],"timing":[{"text":"The Directive applies up to and including 19 January 2027. Regulation (EU) 2023/1230 repeals it with effect from 20 January 2027 (Article 51(2)) and applies in general from that day; some of its articles apply on other dates (Article 54).","evidenceIds":["e9","e10"]},{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e11"]},{"text":"From 20 January 2027 the corresponding requirement is point 1.2.1 of Annex III to Regulation (EU) 2023/1230, which the manufacturer must meet under Article 10(1). It is wider: control systems must withstand foreseen and unforeseen external influences, including reasonably foreseeable malicious attempts by third parties that lead to a hazardous situation.","evidenceIds":["e12","e13","e14"]}],"limitations":["Read in the archived Dutch consolidations of Directive 2006/42/EC and Regulation (EU) 2023/1230. Missing source: the Belgian transposition of the Directive is not archived and was not read, so the Belgian rule itself is UNKNOWN. The Directive is addressed to the Member States (Art. 29).","The archive labels Annex I passages \"Art. 29\" by inheritance; the actual place is Annex I.","A product-design duty; it is not by itself an employer inspection duty. Research proposition, not validated; empty arrays do not establish absence of other conditions or exceptions.","Point 1.2.1 continues with points that need particular attention (such as unexpected start-up and stopping that must not be prevented); they are not part of this record. The rule for wireless control is recorded in lk-527d8a1b-a39d-4c72-9b56-8e21d4f9a017.","The correlation table in Annex XII to Regulation (EU) 2023/1230 names only points 1.1.2 to 1.1.8 of chapter 1 of Annex I. The successor point given here therefore rests on a comparison of the two archived texts, which use the same point number."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-12-29","evidenceIds":["e16"],"note":"Article 26(1): Member States apply the provisions that transpose the Directive from 29 December 2009. The quoted passages of the Directive are original text in the archived consolidation, not marked as amended. The Belgian transposition is not archived, so its own start date is not verified."},"applicationUntil":{"status":"KNOWN","value":"2027-01-20","evidenceIds":["e9","e10","e15"],"note":"Exclusive: the last day is 19 January 2027. The date is the corrected one: the archived consolidation marks it C1, for the corrigendum in OJ L 169 of 4 July 2023, p. 35."},"verifiedOn":"2026-12-25"}}
```

## lk-f8e71a9c-e5a1-4bd7-9c32-a9c7d1b20001

- inputSha256: `2c7ebb15448fb3397cae0fae499b15234b678381652d3f1f0b42eb3cb375505e`
- dependencyDigests: `{"lk-d3a9c8b1-e5a1-4bd7-9c32-a9c7d1b20000": "31cc9d0aed8dc362c2a0b2276c601cbc450e826ada5c5fc63a549eaa5d925a3d"}`
- passages: eu-machinery-directive-2006-42/p-3a09de13039dee41d7ffe552 (cited), eu-machinery-directive-2006-42/p-d5f0a35611b6aad363fac146 (cited), eu-machinery-directive-2006-42/p-03a902515415f41c171e2c06 (context), eu-machinery-directive-2006-42/p-dfc80625046962c41dee26b0 (context), eu-machinery-regulation-2023-1230/p-58f086783b2cfe1429105f78 (context), eu-machinery-regulation-2023-1230/p-26ead602469a1923ba8f064a (cited), eu-machinery-regulation-2023-1230/p-bd60525390b43d8906f5cfe8 (cited), eu-machinery-regulation-2023-1230/p-ab77056e3d31317fb839b4f1 (context), eu-machinery-regulation-2023-1230/p-a06daab11490f2b92f419673 (cited), eu-machinery-regulation-2023-1230/p-675aef8eeba53e2d08597e00 (context), eu-machinery-regulation-2023-1230/p-db41a88cfdc049dcde96a703 (context), eu-machinery-regulation-2023-1230/p-134b4650c569fd5d76d35979 (cited), eu-machinery-regulation-2023-1230/p-909fa74a6da28427fa26b1fa (context), eu-machinery-regulation-2023-1230/p-d0ec898dd83f2c6b195b09ca (cited), eu-machinery-regulation-2023-1230/p-4d07a6a8c47cda6892dbfd0c (context), eu-machinery-directive-2006-42/p-c5d9aa3c950b8ca397067b2a (context), eu-machinery-directive-2006-42/p-1cca5de0d8dd87bf6fa9d5bb (cited), eu-machinery-directive-2006-42/p-bb8064710bb3c640aaf123ed (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f8e71a9c-e5a1-4bd7-9c32-a9c7d1b20001","kind":"exception","title":"Until 19 January 2027: Directive 2006/42/EC does not apply to safety components replacing identical components and supplied by the manufacturer of the original machinery (Article 1(2)(a))","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-d5f0a35611b6aad363fac146","quote":"veiligheidscomponenten die bestemd zijn om identieke componenten te vervangen en die geleverd zijn door de fabrikant van de oorspronkelijke machine;"},{"id":"e2","sourceId":"eu-machinery-directive-2006-42","passageId":"p-3a09de13039dee41d7ffe552","quote":"Deze richtlijn is niet van toepassing op:"},{"id":"e3","sourceId":"eu-machinery-directive-2006-42","passageId":"p-3a09de13039dee41d7ffe552","quote":"Deze richtlijn is van toepassing op de volgende producten:"},{"id":"e4","sourceId":"eu-machinery-directive-2006-42","passageId":"p-3a09de13039dee41d7ffe552","quote":"veiligheidscomponenten;"},{"id":"e5","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-26ead602469a1923ba8f064a","quote":"Richtlijn 2006/42/EG wordt met ingang van ►C1 20 januari 2027 ◄ ingetrokken."},{"id":"e6","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-bd60525390b43d8906f5cfe8","quote":"De lidstaten belemmeren niet dat producten die vóór ►C1 20 januari 2027 ◄ overeenkomstig Richtlijn 2006/42/EG in de handel zijn gebracht, op de markt worden aangeboden."},{"id":"e7","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a06daab11490f2b92f419673","quote":"Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ ."},{"id":"e8","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-134b4650c569fd5d76d35979","quote":"Rectificatie, PB L 169, 4.7.2023, blz. 35 ((EU) 2023/1230)"},{"id":"e9","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-d0ec898dd83f2c6b195b09ca","quote":"Deze verordening is niet van toepassing op:"},{"id":"e10","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-d0ec898dd83f2c6b195b09ca","quote":"veiligheidscomponenten die bestemd zijn om identieke componenten te vervangen en die geleverd zijn door de fabrikant van de oorspronkelijke machine, het oorspronkelijke verwante product of de oorspronkelijke niet voltooide machine;"},{"id":"e11","sourceId":"eu-machinery-directive-2006-42","passageId":"p-1cca5de0d8dd87bf6fa9d5bb","quote":"Zij passen die bepalingen toe met ingang van 29 december 2009."}],"actor":{"text":"No addressee: Article 1(2)(a) excludes products from the scope of the Directive.","evidenceIds":["e2","e1"]},"action":{"text":"Until 19 January 2027, the Directive does not apply to safety components intended to replace identical components and supplied by the manufacturer of the original machinery.","evidenceIds":["e2","e1","e5"]},"conditions":[{"text":"The component is intended to replace an identical component.","evidenceIds":["e1"]},{"text":"The component is supplied by the manufacturer of the original machinery. Both conditions must be met; a component from another supplier, or a non-identical one, is not covered by this exclusion.","evidenceIds":["e1"]}],"timing":[{"text":"Last day: 19 January 2027. Regulation (EU) 2023/1230 repeals the Directive with effect from 20 January 2027 (Article 51(2); date as corrected by corrigendum C1, OJ L 169, 4.7.2023, p. 35).","evidenceIds":["e5","e8"]},{"text":"From 20 January 2027, the general application date of the Regulation (Article 54), the successor rule is Article 2(2)(a) of the Regulation: the same exclusion, extended to components supplied by the manufacturer of the original related product or partly completed machinery.","evidenceIds":["e7","e9","e10"]},{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e6"]}],"limitations":["The Directive is addressed to the Member States; the Belgian transposition is not archived and was not read, so the Belgian wording and applicability stay unknown. Product-design duties are not automatically employer inspection duties.","Source: archived Dutch consolidated text of Directive 2006/42/EC and archived Dutch text of Regulation (EU) 2023/1230 with corrigendum marker C1; amendments not in the archived copies stay unknown. Research proposition, not an executable compliance rule."],"relationships":[{"type":"EXCEPTION_TO","target":"lk-d3a9c8b1-e5a1-4bd7-9c32-a9c7d1b20000","evidenceIds":["e2","e3","e4","e1"],"note":"Article 1(2)(a) removes these safety components from the scope that Article 1(1)(c) gives the Directive."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-12-29","evidenceIds":["e11"],"note":"Article 26(1) of the Directive: the Member States apply the national provisions that transpose it from 29 December 2009. The archived consolidation shows the quoted rule as original text (▼B), not as a later amendment. The Belgian transposition is not archived, so its own start date is unverified."},"applicationUntil":{"status":"KNOWN","value":"2027-01-20","evidenceIds":["e5","e8"],"note":"Exclusive; the last day is 19 January 2027. Regulation (EU) 2023/1230, Article 51(2), repeals the Directive with effect from 20 January 2027, the date as corrected by corrigendum C1."},"transitional":[{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e6"]}],"verifiedOn":"2026-12-25"}}
```

## lk-39007810-0ec8-49e0-8d74-79bdc1754754

- inputSha256: `99b3c77329bace0e40115783727c8c15b76f44f1d770018cc8043c1c5010f3d8`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-6de48dc9d3b098cf20105cfc (cited), eu-reach-regulation-1907-2006/p-e7fea338050d01d6074f7c96 (cited), eu-reach-regulation-1907-2006/p-1caf7eecb6d46ad9688eff62 (context), eu-reach-regulation-1907-2006/p-035474a0febb7af305d3ab48 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-39007810-0ec8-49e0-8d74-79bdc1754754","kind":"obligation","title":"REACH Annex XVII entry 63(18): suppliers must mark PVC articles containing recovered rigid PVC with 0.1% lead or more before placing them on the market (part of the derogation that runs until 28 May 2033)","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-e7fea338050d01d6074f7c96","quote":"Leveranciers van pvc-voorwerpen die teruggewonnen hard pvc bevatten met een loodgehalte gelijk aan of groter dan 0,1 gewichtsprocent van het pvc-materiaal, zorgen ervoor dat deze voorwerpen, voordat ze in de handel worden gebracht, zichtbaar, leesbaar en onuitwisbaar zijn voorzien van de volgende vermelding:"},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-e7fea338050d01d6074f7c96","quote":"Indien de markering wegens de aard van het voorwerp niet op het voorwerp kan worden aangebracht, moet zij op de verpakking van het voorwerp worden aangebracht."},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-e7fea338050d01d6074f7c96","quote":"van de volgende vermelding: “Bevat ≥ 0,1 gewichtsprocent aan lood”."},{"id":"e4","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-6de48dc9d3b098cf20105cfc","quote":"Punt 15 is van toepassing met ingang van 29 november 2024."},{"id":"e5","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-6de48dc9d3b098cf20105cfc","quote":"Bij wijze van afwijking is punt 15 tot en met 28 mei 2033 niet van toepassing op de volgende pvc-voorwerpen die teruggewonnen hard pvc bevatten"}],"actor":{"text":"Suppliers of PVC articles containing recovered rigid PVC.","evidenceIds":["e1"]},"action":{"text":"Must ensure that the articles are visibly, legibly and indelibly marked with the text 'Bevat ≥ 0,1 gewichtsprocent aan lood' (contains 0.1% or more lead by weight).","evidenceIds":["e1","e3"]},"conditions":[{"text":"The lead content is 0.1% or more by weight of the PVC material of the article, not of the recovered part only.","evidenceIds":["e1"]}],"exceptions":[{"text":"Where the marking cannot be put on the article because of its nature, it must be put on the packaging of the article.","evidenceIds":["e2"]}],"timing":[{"text":"Before the articles are placed on the market.","evidenceIds":["e1"]},{"text":"The duty is part of point 18, the derogation from the lead limit of point 15 for certain articles with recovered rigid PVC. Point 15 applies from 29 November 2024; the derogation runs up to and including 28 May 2033. The text does not say whether the marking duty continues after that.","evidenceIds":["e4","e5"]}],"quantities":[{"text":"Marking threshold: lead content of 0.1% or more by weight of the PVC material.","evidenceIds":["e1"]}],"limitations":["Entry 63 point 18, marking paragraph. The marking does not show that the article qualifies for the point 18 derogation; its categories, the limit of less than 1.5% lead in the recovered rigid PVC and its other conditions are in record lk-93cd9fdc-3c88-4194-94a9-49968c8e5098. The marking text is quoted from the Dutch version; which language Belgium requires was not verified.","Article 67(1) separately exempts scientific research and development (record lk-8c75521e-6cd8-4ae0-9d0d-cd1016f51840).","Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule.","Correction of 23 December 2026: read in the archived Dutch consolidation of 22 June 2026 (version 069.002), which states that it has no legal force. The authentic Official Journal texts of the regulation and its amendments were not read."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-11-29","evidenceIds":["e4","e5"],"note":"Point 16 of entry 63: point 15, the lead limit for PVC, applies from 29 November 2024. The marking duty stands in point 18, which derogates from that limit, and has no start date of its own. It may have bound suppliers earlier: the start clause of Regulation (EU) 2023/923, which inserted it, is not archived."},"applicationUntil":{"status":"UNKNOWN","note":"The marking duty has no end date of its own, but the derogation of point 18 in which it stands ends on 28 May 2033. Whether the duty ends then is not stated."},"verifiedOn":"2026-12-25"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### eu-machinery-directive-2006-42 p-cf7e10c38af4cbed54665323 (context by lk-d9a1f00d-8424-4aa6-a6f4-6ad82b24ba5c, lk-dfe819c2-73d2-48b6-9fa1-fc7ab2e1000c, lk-e9a1f2c8-e16a-4db8-9ac3-d0a3b7c10008, lk-ee9f29a5-20e5-4c1d-b48f-a6203a57c9bf, lk-f187c2e6-0c9d-4ad2-91b5-ade8b4e1000d, lk-f8e23c19-a6c2-48f1-9bd3-d1e7a3b20009)

```text
Artikel 4
Markttoezicht
▼M2
1.
De lidstaten treffen alle dienstige maatregelen om te waarborgen dat machines uitsluitend in de handel gebracht en/of in bedrijf gesteld kunnen worden indien zij voldoen aan de erop van toepassing zijnde bepalingen van de richtlijn en geen gevaar opleveren voor de veiligheid en de gezondheid van personen en, in voorkomend geval, huisdieren en goederen en, indien van toepassing, het milieu, wanneer zij op passende wijze worden geïnstalleerd en onderhouden en overeenkomstig hun bestemming of in redelijkerwijze voorzienbare omstandigheden worden gebruikt.
▼B
2.
De lidstaten treffen alle dienstige maatregelen om ervoor te zorgen dat niet voltooide machines uitsluitend in de handel kunnen worden gebracht indien zij voldoen aan de erop van toepassing zijnde bepalingen van deze richtlijn.
3.
Door de lidstaten worden autoriteiten gecreëerd of aangewezen die bevoegd zijn om te controleren of machines en niet voltooide machines met de leden 1 en 2 in overeenstemming zijn.
4.
De lidstaten stellen de taken, organisatie en bevoegdheden van de in lid 3 bedoelde bevoegde autoriteiten vast en stellen de Commissie en de andere lidstaten hiervan en van eventuele latere wijzigingen in kennis.
```

### eu-machinery-directive-2006-42 p-a0b6022b364b868c51102e32 (cited by lk-d9a1f00d-8424-4aa6-a6f4-6ad82b24ba5c, lk-dfe819c2-73d2-48b6-9fa1-fc7ab2e1000c, lk-e9a1f2c8-e16a-4db8-9ac3-d0a3b7c10008, lk-ee9f29a5-20e5-4c1d-b48f-a6203a57c9bf, lk-f187c2e6-0c9d-4ad2-91b5-ade8b4e1000d, lk-f8e23c19-a6c2-48f1-9bd3-d1e7a3b20009)

```text
Artikel 5
In de handel brengen en in bedrijf stellen
1.
De fabrikant of diens gemachtigde moet, alvorens een machine in de handel te brengen en/of in bedrijf te stellen:
a)
zich ervan vergewissen dat deze machine in overeenstemming is met de toepasselijke, in bijlage I vermelde essentiële gezondheids- en veiligheidseisen;
b)
zich ervan vergewissen dat het in bijlage VII, afdeling A, bedoelde technisch dossier beschikbaar is;
c)
inzonderheid de noodzakelijke informatie verstrekken, zoals de gebruiksaanwijzing;
d)
de procedures ter beoordeling van de overeenstemming uitvoeren, overeenkomstig artikel 12;
e)
de EG-verklaring van overeenstemming opstellen overeenkomstig bijlage II, deel 1, onder A, en zeker stellen dat deze de machine vergezelt;
f)
overeenkomstig artikel 16 de CE-markering aanbrengen.
2.
De fabrikant of diens gemachtigde moet, alvorens een niet voltooide machine in de handel te brengen, zich ervan vergewissen dat de in artikel 13 bedoelde procedures zijn afgewikkeld.
3.
De fabrikant of diens gemachtigde moet, ten behoeve van de in artikel 12 bedoelde procedure, beschikken over of toegang hebben tot de middelen die nodig zijn om zich ervan te vergewissen dat de machine voldoet aan de essentiële gezondheids- en veiligheidseisen van bijlage I.
```

### eu-machinery-directive-2006-42 p-438178ace560d7657e1cf38e (context by lk-d9a1f00d-8424-4aa6-a6f4-6ad82b24ba5c, lk-dfe819c2-73d2-48b6-9fa1-fc7ab2e1000c, lk-e9a1f2c8-e16a-4db8-9ac3-d0a3b7c10008, lk-ee9f29a5-20e5-4c1d-b48f-a6203a57c9bf, lk-f187c2e6-0c9d-4ad2-91b5-ade8b4e1000d, lk-f8e23c19-a6c2-48f1-9bd3-d1e7a3b20009)

```text
4.
Wanneer de machines ook vallen onder andere richtlijnen, die betrekking hebben op andere aspecten en voorzien in het aanbrengen van de CE-markering, wordt door deze markering aangegeven dat de machines ook aan die andere richtlijnen voldoen.
Wanneer de fabrikant of diens gemachtigde op grond van een of meer van die richtlijnen echter gedurende een overgangsperiode de toe te passen regeling kan kiezen, wordt door de CE-markering uitsluitend aangegeven dat de machine in overeenstemming is met de bepalingen van de door de fabrikant of diens gemachtigde toegepaste richtlijnen. De verwijzingen naar de toegepaste richtlijnen, zoals in het Publicatieblad van de Europese Unie bekendgemaakt, moeten in de EG-verklaring van overeenstemming worden vermeld.
```

### eu-machinery-directive-2006-42 p-cea84b88bd5c12f44172a338 (context by lk-d9a1f00d-8424-4aa6-a6f4-6ad82b24ba5c, lk-e9a1f2c8-e16a-4db8-9ac3-d0a3b7c10008, lk-ee9f29a5-20e5-4c1d-b48f-a6203a57c9bf, lk-f187c2e6-0c9d-4ad2-91b5-ade8b4e1000d)

```text
—
die een veiligheidsfunctie vervult,
—
die afzonderlijk in de handel wordt gebracht,
—
waarvan het niet en/of verkeerd functioneren de veiligheid van personen in gevaar brengt, en
—
die niet nodig is voor de werking van de machine of die door gewone componenten kan worden vervangen om de machine te doen werken.
▼M5
In bijlage V is een indicatieve lijst opgenomen van veiligheidscomponenten;
▼B
d)
„hijs- of hefgereedschap”: niet vast met de hijs- of hefmachine verbonden onderdeel of uitrustingsstuk voor het hijsen of heffen van een last, dat tussen de machine en de last, of op de last zelf, wordt aangebracht dan wel bestemd is om een integrerend deel van de last uit te maken, en dat afzonderlijk in de handel wordt gebracht. Stroppen en hun onderdelen worden eveneens als hijs- of hefgereedschappen beschouwd;
e)
„kettingen, kabels en banden”: kettingen, kabels en banden die zijn ontworpen en geproduceerd voor hijs- en hefdoeleinden als onderdeel van hijs- of hefmachines of van hijs- of hefgereedschap;
f)
„verwijderbare mechanische overbrengingsinrichting”: verwijderbaar onderdeel dat is bestemd voor krachtoverbrenging van een aandrijfmachine of trekker naar de eerste vaste aslager van de aangedreven machine. Wanneer de inrichting mét de afscherming in de handel wordt gebracht, moet het als één product worden beschouwd;
g)
„niet voltooide machine”: een samenstel dat bijna een machine vormt maar dat niet zelfstandig een bepaalde toepassing kan realiseren. Een aandrijfsysteem is een niet voltooide machine. Een niet voltooide machine is slechts bedoeld om te worden ingebouwd in of te worden samengebouwd met een of meer andere machines of andere niet voltooide machine(s) of uitrusting, tot een machine waarop deze richtlijn van toepassing is;
h)
```

### eu-machinery-directive-2006-42 p-ce9350e7bf822f5194d77b1c (cited by lk-d9a1f00d-8424-4aa6-a6f4-6ad82b24ba5c, lk-e9a1f2c8-e16a-4db8-9ac3-d0a3b7c10008, lk-ee9f29a5-20e5-4c1d-b48f-a6203a57c9bf, lk-f187c2e6-0c9d-4ad2-91b5-ade8b4e1000d)

```text
„in de handel brengen”: het voor het eerst tegen vergoeding of gratis in de Gemeenschap ter beschikking stellen van een machine of niet voltooide machine met het oog op de distributie of het gebruik ervan;
i)
„fabrikant”: elke natuurlijke persoon of rechtspersoon die een onder deze richtlijn vallende machine of niet voltooide machine ontwerpt en/of produceert, en die verantwoordelijk is voor de overeenstemming van deze machine of niet voltooide machine met deze richtlijn teneinde haar onder zijn eigen naam of merk of voor eigen gebruik in de handel te brengen of voor eigen gebruik. Bij gebreke van een fabrikant die aan deze definitie voldoet, wordt elke natuurlijke of rechtspersoon die een onder deze richtlijn vallende machine of niet voltooide machine in de handel brengt of in bedrijf stelt, als fabrikant beschouwd;
j)
„gemachtigde”: elke in de Gemeenschap gevestigde natuurlijke persoon of rechtspersoon die schriftelijk door de fabrikant is gemachtigd om namens hem alle of een deel van de in deze richtlijn bedoelde verplichtingen en formaliteiten te vervullen;
k)
„inbedrijfstelling”: eerste gebruik in de Gemeenschap van een onder deze richtlijn vallende machine overeenkomstig het gebruiksdoel;
l)
„geharmoniseerde norm”: niet-bindende technische specificatie die op grond van een door de Commissie volgens de procedures van Richtlijn 98/34/EG van het Europees Parlement en de Raad van 22 juni 1998 betreffende een informatieprocedure op het gebied van normen en technische voorschriften ( 4 ) verstrekte opdracht is vastgesteld door een normalisatie-instelling, namelijk de Europese Commissie voor Normalisatie (CEN), het Europees Comité voor Elektrotechnische Normalisatie (CENELEC) of het Europees Instituut voor Telecommunicatienormen (ETSI);
▼M2
m)
„essentiële gezondheids- en veiligheidseisen”: bindende bepalingen betreffende het ontwerp en de bouw van de producten die onder deze richtlijn vallen, om te zorgen voor een hoog beschermingsniveau van de gezondheid en de veiligheid van personen en, in voorkomend geval, huisdieren en goederen en, indien van toepassing, van het milieu.
De essentiële gezondheids- en veiligheidseisen worden vermeld in bijlage I. Essentiële gezondheids- en veiligheidseisen voor de bescherming van het milieu zijn enkel van toepassing op de machines als bedoeld in afdeling 2.4 van die bijlage;
▼M6
n)
„crisisrelevante goederen”: crisisrelevante goederen zoals gedefinieerd in artikel 3, punt 6, van Verordening (EU) 2024/2747 van het Europees Parlement en de Raad ( 5 );
o)
„noodfase voor de interne markt”: noodfase voor de interne markt zoals gedefinieerd in artikel 3, punt 3, van Verordening (EU) 2024/2747.
▼B
```

### eu-machinery-directive-2006-42 p-cb5f751fd6e265fcc1b69882 (context by lk-d9a1f00d-8424-4aa6-a6f4-6ad82b24ba5c, lk-e9a1f2c8-e16a-4db8-9ac3-d0a3b7c10008, lk-ee9f29a5-20e5-4c1d-b48f-a6203a57c9bf, lk-f187c2e6-0c9d-4ad2-91b5-ade8b4e1000d)

```text
Artikel 3
Bijzondere richtlijnen
Wanneer voor machines de in bijlage I bedoelde gevaren al geheel of gedeeltelijk en meer specifiek door andere communautaire richtlijnen worden bestreken, is de onderhavige richtlijn, wat betreft bovengenoemde gevaren, vanaf de toepassingsdatum van die andere richtlijnen niet of niet langer van toepassing op die machines.
```

### eu-machinery-directive-2006-42 p-0fdce880c5fcfa0a7dfd9682 (context by lk-d9a1f00d-8424-4aa6-a6f4-6ad82b24ba5c, lk-ee9f29a5-20e5-4c1d-b48f-a6203a57c9bf)

```text
—
gewone kantoormachines,
—
schakelmaterieel en besturingsapparatuur voor laagspanning,
—
elektromotoren;
l)
de volgende hoogspanningsinstallaties:
—
schakelmaterieel en besturingsapparatuur,
—
transformators.
```

### eu-machinery-directive-2006-42 p-bcaa06f19095a013db244e84 (cited by lk-d9a1f00d-8424-4aa6-a6f4-6ad82b24ba5c, lk-ee9f29a5-20e5-4c1d-b48f-a6203a57c9bf)

```text
Artikel 2
Definities
In deze richtlijn worden onder „machines” verstaan, de producten bedoeld in artikel 1, lid 1, punten a) tot en met f).
De volgende definities zijn van toepassing:
a)
„machine”:
—
een samenstel, voorzien van of bestemd om te worden voorzien van een aandrijfsysteem — maar niet op basis van rechtstreeks gebruikte menselijke of dierlijke spierkracht —, van onderling verbonden onderdelen of componenten waarvan er ten minste één kan bewegen, en die samengevoegd worden voor een bepaalde toepassing;
—
een samenstel als bedoeld onder het eerste streepje waaraan slechts de componenten voor de montage op de plaats van gebruik of voor de aansluiting op kracht- of aandrijfbronnen ontbreken;
—
een samenstel als bedoeld onder de eerste twee streepjes dat gereed is voor montage en dat alleen in deze staat kan functioneren na montage op een vervoermiddel of montage in een gebouw of bouwwerk;
—
samenstellen van machines als bedoeld onder het eerste, tweede en derde streepje, en/of niet voltooide machines als bedoeld onder g) die, teneinde tot hetzelfde resultaat te komen, zodanig zijn opgesteld en worden bestuurd dat zij als één geheel functioneren;
—
een samenstel van onderling verbonden onderdelen of componenten waarvan er ten minste één kan bewegen, en die in hun samenhang bestemd zijn voor het heffen van lasten en die uitsluitend rechtstreeks aangedreven worden door menselijke spierkracht;
b)
„verwisselbaar uitrustingsstuk”: een inrichting die na inbedrijfstelling van een machine of trekker door de bediener zelf hieraan wordt gekoppeld om deze een andere of bijkomende functie te geven, voorzover dit uitrustingsstuk geen gereedschap is;
c)
„veiligheidscomponent”: een component:
```

### eu-machinery-directive-2006-42 p-62d69c2fe0bee7b26a22ae0a (context by lk-d9a1f00d-8424-4aa6-a6f4-6ad82b24ba5c, lk-dfe819c2-73d2-48b6-9fa1-fc7ab2e1000c, lk-e9a1f2c8-e16a-4db8-9ac3-d0a3b7c10008, lk-ed8b2a1c-e5a1-4bd7-9c32-a9c7d1b2000b, lk-f187c2e6-0c9d-4ad2-91b5-ade8b4e1000d, lk-f8e23c19-a6c2-48f1-9bd3-d1e7a3b20009)

```text
Artikel 28
Inwerkingtreding
Deze richtlijn treedt in werking op de twintigste dag volgende op die van haar bekendmaking in het Publicatieblad van de Europese Unie.
```

### eu-machinery-directive-2006-42 p-b8f648b0edf8a653a62b4d25 (cited by lk-d9a1f00d-8424-4aa6-a6f4-6ad82b24ba5c, lk-dfe819c2-73d2-48b6-9fa1-fc7ab2e1000c, lk-e9a1f2c8-e16a-4db8-9ac3-d0a3b7c10008, lk-ed8b2a1c-e5a1-4bd7-9c32-a9c7d1b2000b, lk-f187c2e6-0c9d-4ad2-91b5-ade8b4e1000d, lk-f8e23c19-a6c2-48f1-9bd3-d1e7a3b20009)

```text
Artikel 29
Adressaten
Deze richtlijn is gericht tot de lidstaten.
BIJLAGE I
Essentiële veiligheids- en gezondheidseisen betreffende het ontwerp en de bouw van machines
ALGEMENE BEGINSELEN
1. De fabrikant van een machine of diens gemachtigde garandeert dat een risicobeoordeling wordt uitgevoerd om na te gaan welke veiligheids- en gezondheidseisen op die machine van toepassing zijn; bij ontwerp en bouw van de machine moet vervolgens rekening worden gehouden met de resultaten van deze risicobeoordeling.
Via het herhalen van bovenbedoelde risicobeoordeling en -beperking dient de fabrikant of diens gemachtigde:
—
de grenzen van de machines te bepalen, zowel uitgaande van het beoogde gebruik als van elk redelijkerwijs voorzienbare verkeerde gebruik daarvan,
—
na te gaan welke gevaren door de machines kunnen worden veroorzaakt en welke gevaarlijke situaties daaraan verbonden zijn,
—
de risico's in te schatten met inachtneming van de ernst van het mogelijke letsel of de aantasting van de gezondheid en de waarschijnlijkheid dat deze zich voordoet,
—
de risico's te beoordelen teneinde, overeenkomstig de doelstelling van deze richtlijn, te bepalen of risicoreductie vereist is,
—
de gevaren weg te nemen of de aan deze gevaren verbonden risico's te verminderen door de toepassing van beschermende maatregelen in de in punt 1.1.2, onder b) vastgestelde volgorde.
2. De verplichtingen die zijn vervat in de essentiële veiligheids- en gezondheidseisen zijn alleen van toepassing indien het gevaar in kwestie bij de betrokken machine aanwezig is wanneer deze op de door de fabrikant of diens gemachtigde bedoelde wijze, dan wel in voorzienbare abnormale omstandigheden wordt gebruikt. De beginselen van geïntegreerde veiligheid van punt 1.1.2 en de voorschriften inzake markering en gebruiksaanwijzing van de punten 1.7.3 en 1.7.4 gelden in ieder geval.
3. De in deze bijlage vermelde essentiële veiligheids- en gezondheidseisen zijn dwingend. Gezien de stand van de techniek is het evenwel mogelijk dat de daarin gestelde doelen niet kunnen worden bereikt. In dat geval moeten die doelstellingen bij het ontwerp en de bouw van de machine zoveel mogelijk worden nagestreefd.
```

### eu-machinery-directive-2006-42 p-3b7f77a2ad009a379beb969b (context by lk-d9a1f00d-8424-4aa6-a6f4-6ad82b24ba5c, lk-dfe819c2-73d2-48b6-9fa1-fc7ab2e1000c, lk-e9a1f2c8-e16a-4db8-9ac3-d0a3b7c10008, lk-ed8b2a1c-e5a1-4bd7-9c32-a9c7d1b2000b, lk-f187c2e6-0c9d-4ad2-91b5-ade8b4e1000d, lk-f8e23c19-a6c2-48f1-9bd3-d1e7a3b20009)

```text
▼M2
4. Deze bijlage bestaat uit verschillende delen. Het eerste deel heeft een algemene werkingssfeer en is van toepassing op alle soorten machines. In de andere delen wordt verwezen naar bepaalde soorten meer specifieke gevaren. De gehele bijlage moet evenwel worden bekeken om zeker te zijn dat aan alle toepasselijke essentiële eisen is voldaan. Bij het ontwerpen van machines worden de eisen van het algemene deel en de eisen van een of meer andere delen in aanmerking genomen, naargelang van de resultaten van de risicobeoordeling, uitgevoerd overeenkomstig punt 1 van deze algemene beginselen. Essentiële gezondheids- en veiligheidseisen voor de bescherming van het milieu zijn enkel van toepassing op de machines als bedoeld in afdeling 2.4.
▼B
1. ESSENTIËLE VEILIGHEIDS- EN GEZONDHEIDSEISEN
1.1. ALGEMEEN
1.1.1. Definities
In deze bijlage wordt verstaan onder:
a)
„gevaar”: een mogelijke bron van verwonding of aantasting van de gezondheid;
b)
„gevarenzone”: zone in en/of rondom een machine waar een persoon blootstaat aan gevaar voor zijn veiligheid of gezondheid;
c)
„blootgestelde persoon”: persoon die zich geheel of gedeeltelijk in een gevarenzone bevindt;
d)
„bediener”: persoon die een machine installeert, laat werken, afstelt, onderhoudt, reinigt, herstelt of verplaatst;
e)
„risico”: combinatie van de waarschijnlijkheid en de ernst van een letsel of aantasting van de gezondheid die zich kan voordoen in een gevaarlijke situatie;
f)
„afscherming”: een machineonderdeel dat specifiek wordt gebruikt om te beschermen door middel van een materiële barrière;
g)
```

### eu-machinery-regulation-2023-1230 p-58f086783b2cfe1429105f78 (context by lk-d9a1f00d-8424-4aa6-a6f4-6ad82b24ba5c, lk-dfe819c2-73d2-48b6-9fa1-fc7ab2e1000c, lk-e9a1f2c8-e16a-4db8-9ac3-d0a3b7c10008, lk-ed8b2a1c-e5a1-4bd7-9c32-a9c7d1b2000b, lk-ee9f29a5-20e5-4c1d-b48f-a6203a57c9bf, lk-f03b241a-e25a-4b13-8c40-8df9b31c0010, lk-f187c2e6-0c9d-4ad2-91b5-ade8b4e1000d, lk-f8e23c19-a6c2-48f1-9bd3-d1e7a3b20009, lk-f8e71a9c-e5a1-4bd7-9c32-a9c7d1b20001)

```text
Artikel 50
Sancties
1.
De lidstaten stellen voorschriften vast ten aanzien van de sancties die van toepassing zijn op overtredingen van deze verordening door marktdeelnemers, en nemen alle nodige maatregelen om ervoor te zorgen dat deze sancties worden toegepast. De sancties moeten doeltreffend, evenredig en afschrikkend zijn, en kunnen in het geval van ernstige overtredingen strafrechtelijke sancties omvatten.
2.
De lidstaten stellen de Commissie uiterlijk op ►C1 20 oktober 2026 ◄ van die voorschriften en maatregelen in kennis en delen haar onverwijld alle latere wijzigingen daarvan mee.
HOOFDSTUK IX
OVERGANGS- EN SLOTBEPALINGEN
```

### eu-machinery-regulation-2023-1230 p-26ead602469a1923ba8f064a (cited by lk-d9a1f00d-8424-4aa6-a6f4-6ad82b24ba5c, lk-dfe819c2-73d2-48b6-9fa1-fc7ab2e1000c, lk-e9a1f2c8-e16a-4db8-9ac3-d0a3b7c10008, lk-ed8b2a1c-e5a1-4bd7-9c32-a9c7d1b2000b, lk-ee9f29a5-20e5-4c1d-b48f-a6203a57c9bf, lk-f03b241a-e25a-4b13-8c40-8df9b31c0010, lk-f187c2e6-0c9d-4ad2-91b5-ade8b4e1000d, lk-f8e23c19-a6c2-48f1-9bd3-d1e7a3b20009, lk-f8e71a9c-e5a1-4bd7-9c32-a9c7d1b20001)

```text
Artikel 51
Intrekkingen
1.
Richtlijn 73/361/EEG wordt ingetrokken.
Verwijzingen naar de ingetrokken Richtlijn 73/361/EEG gelden als verwijzingen naar deze verordening.
2.
Richtlijn 2006/42/EG wordt met ingang van ►C1 20 januari 2027 ◄ ingetrokken.
Verwijzingen naar de ingetrokken Richtlijn 2006/42/EG gelden als verwijzingen naar deze verordening en worden gelezen volgens de concordantietabel in bijlage XII.
```

### eu-machinery-regulation-2023-1230 p-bd60525390b43d8906f5cfe8 (cited by lk-d9a1f00d-8424-4aa6-a6f4-6ad82b24ba5c, lk-dfe819c2-73d2-48b6-9fa1-fc7ab2e1000c, lk-e9a1f2c8-e16a-4db8-9ac3-d0a3b7c10008, lk-ed8b2a1c-e5a1-4bd7-9c32-a9c7d1b2000b, lk-ee9f29a5-20e5-4c1d-b48f-a6203a57c9bf, lk-f03b241a-e25a-4b13-8c40-8df9b31c0010, lk-f187c2e6-0c9d-4ad2-91b5-ade8b4e1000d, lk-f8e23c19-a6c2-48f1-9bd3-d1e7a3b20009, lk-f8e71a9c-e5a1-4bd7-9c32-a9c7d1b20001)

```text
Artikel 52
Overgangsbepalingen
1.
De lidstaten belemmeren niet dat producten die vóór ►C1 20 januari 2027 ◄ overeenkomstig Richtlijn 2006/42/EG in de handel zijn gebracht, op de markt worden aangeboden. Hoofdstuk VI van deze verordening is echter met ingang van ►C1 19 juli 2023 ◄ in plaats van artikel 11 van Richtlijn 2006/42/EG van overeenkomstige toepassing op dergelijke producten, met inbegrip van producten waarvoor al een procedure overeenkomstig dat artikel is ingeleid.
2.
Certificaten van EG-typeonderzoek en goedkeuringsbesluiten die overeenkomstig artikel 12 van Richtlijn 2006/42/EG zijn afgegeven, blijven geldig totdat zij verstrijken.
```

### eu-machinery-regulation-2023-1230 p-ab77056e3d31317fb839b4f1 (context by lk-d9a1f00d-8424-4aa6-a6f4-6ad82b24ba5c, lk-dfe819c2-73d2-48b6-9fa1-fc7ab2e1000c, lk-e9a1f2c8-e16a-4db8-9ac3-d0a3b7c10008, lk-ed8b2a1c-e5a1-4bd7-9c32-a9c7d1b2000b, lk-ee9f29a5-20e5-4c1d-b48f-a6203a57c9bf, lk-f03b241a-e25a-4b13-8c40-8df9b31c0010, lk-f187c2e6-0c9d-4ad2-91b5-ade8b4e1000d, lk-f8e23c19-a6c2-48f1-9bd3-d1e7a3b20009, lk-f8e71a9c-e5a1-4bd7-9c32-a9c7d1b20001)

```text
Artikel 53
Evaluatie en herziening
1.
Uiterlijk op ►C1 20 juli 2028 ◄ en daarna om de vier jaar, dient de Commissie bij het Europees Parlement en de Raad een verslag in over de evaluatie en herziening van deze verordening. De verslagen worden openbaar gemaakt.
2.
Met inachtneming van de technische vooruitgang en de in de lidstaten opgedane ervaring als bedoeld in artikel 6, neemt de Commissie in haar verslag een evaluatie op van de volgende aspecten van deze verordening:
a)
de essentiële gezondheids- en veiligheidseisen van bijlage III;
b)
de conformiteitsbeoordelingsprocedure voor in bijlage I opgenomen machines en verwante producten.
Indien nodig gaat het verslag vergezeld van een wetgevingsvoorstel tot wijziging van de desbetreffende bepalingen van deze verordening.
3.
Uiterlijk op ►C1 20 juli 2026 ◄ en daarna om de vijf jaar dient de Commissie bij het Europees Parlement en de Raad een verslag in dat specifiek de beoordeling van artikel 6, leden 4 en 5, van deze verordening betreft. De verslagen worden openbaar gemaakt.
De Commissie neemt in haar verslagen de volgende elementen op:
a)
een samenvatting van de gegevens en informatie die de lidstaten overeenkomstig artikel 6, lid 5, tijdens de verslagperiode hebben verstrekt;
b)
een beoordeling van de lijst van categorieën van machines en verwante producten in bijlage I, in het licht van de criteria van artikel 6, lid 4.
In de verslagen gaat de Commissie na of de door de lidstaten verstrekte gegevens en informatie beschikbaar en adequaat zijn, onder andere wat betreft de toereikendheid en geschiktheid ervan voor het maken van vergelijkingen, en stelt zij de eventuele tekortkomingen vast die een doeltreffende werking en handhaving van artikel 6 in de weg staan.
```

### eu-machinery-regulation-2023-1230 p-a06daab11490f2b92f419673 (cited by lk-d9a1f00d-8424-4aa6-a6f4-6ad82b24ba5c, lk-dfe819c2-73d2-48b6-9fa1-fc7ab2e1000c, lk-e9a1f2c8-e16a-4db8-9ac3-d0a3b7c10008, lk-ed8b2a1c-e5a1-4bd7-9c32-a9c7d1b2000b, lk-ee9f29a5-20e5-4c1d-b48f-a6203a57c9bf, lk-f03b241a-e25a-4b13-8c40-8df9b31c0010, lk-f187c2e6-0c9d-4ad2-91b5-ade8b4e1000d, lk-f8e23c19-a6c2-48f1-9bd3-d1e7a3b20009, lk-f8e71a9c-e5a1-4bd7-9c32-a9c7d1b20001)

```text
Artikel 54
Inwerkingtreding en toepassing
Deze verordening treedt in werking op de twintigste dag na die van de bekendmaking ervan in het Publicatieblad van de Europese Unie.
Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ .
De volgende artikelen zijn evenwel van toepassing met ingang van de volgende data:
a)
de artikelen 26 tot en met 42 met ingang van ►C1 20 januari 2024 ◄ ;
b)
```

### eu-machinery-regulation-2023-1230 p-675aef8eeba53e2d08597e00 (context by lk-d9a1f00d-8424-4aa6-a6f4-6ad82b24ba5c, lk-dfe819c2-73d2-48b6-9fa1-fc7ab2e1000c, lk-e9a1f2c8-e16a-4db8-9ac3-d0a3b7c10008, lk-ed8b2a1c-e5a1-4bd7-9c32-a9c7d1b2000b, lk-ee9f29a5-20e5-4c1d-b48f-a6203a57c9bf, lk-f03b241a-e25a-4b13-8c40-8df9b31c0010, lk-f187c2e6-0c9d-4ad2-91b5-ade8b4e1000d, lk-f8e23c19-a6c2-48f1-9bd3-d1e7a3b20009, lk-f8e71a9c-e5a1-4bd7-9c32-a9c7d1b20001)

```text
artikel 50, lid 1, met ingang van ►C1 20 oktober 2026 ◄ ;
c)
```

### eu-machinery-regulation-2023-1230 p-db41a88cfdc049dcde96a703 (context by lk-d9a1f00d-8424-4aa6-a6f4-6ad82b24ba5c, lk-dfe819c2-73d2-48b6-9fa1-fc7ab2e1000c, lk-e9a1f2c8-e16a-4db8-9ac3-d0a3b7c10008, lk-ed8b2a1c-e5a1-4bd7-9c32-a9c7d1b2000b, lk-ee9f29a5-20e5-4c1d-b48f-a6203a57c9bf, lk-f03b241a-e25a-4b13-8c40-8df9b31c0010, lk-f187c2e6-0c9d-4ad2-91b5-ade8b4e1000d, lk-f8e23c19-a6c2-48f1-9bd3-d1e7a3b20009, lk-f8e71a9c-e5a1-4bd7-9c32-a9c7d1b20001)

```text
02023R1230 — NL — 27.07.2026 — 002.001
Onderstaande tekst dient louter ter informatie en is juridisch niet bindend. De EU-instellingen zijn niet aansprakelijk voor de inhoud. Alleen de besluiten die zijn gepubliceerd in het Publicatieblad van de Europese Unie (te raadplegen in EUR-Lex) zijn authentiek. Deze officiële versies zijn rechtstreeks toegankelijk via de links in dit document
►B
VERORDENING (EU) 2023/1230 VAN HET EUROPEES PARLEMENT EN DE RAAD
van 14 juni 2023
betreffende machines en tot intrekking van Richtlijn 2006/42/EG van het Europees Parlement en de Raad en Richtlijn 73/361/EEG van de Raad
(Voor de EER relevante tekst)
(PB L 165 van 29.6.2023, blz. 1)
Gewijzigd bij:
Publicatieblad
nr.
blz.
datum
►M1
VERORDENING (EU) 2024/2748 VAN HET EUROPEES PARLEMENT EN DE RAAD van 9 oktober 2024
L 2748
1
8.11.2024
►M2
VERORDENING (EU) 2026/1744 VAN HET EUROPEES PARLEMENT EN DE RAAD van 8 juli 2026
```

### eu-machinery-regulation-2023-1230 p-134b4650c569fd5d76d35979 (cited by lk-d9a1f00d-8424-4aa6-a6f4-6ad82b24ba5c, lk-dfe819c2-73d2-48b6-9fa1-fc7ab2e1000c, lk-e9a1f2c8-e16a-4db8-9ac3-d0a3b7c10008, lk-ed8b2a1c-e5a1-4bd7-9c32-a9c7d1b2000b, lk-ee9f29a5-20e5-4c1d-b48f-a6203a57c9bf, lk-f03b241a-e25a-4b13-8c40-8df9b31c0010, lk-f187c2e6-0c9d-4ad2-91b5-ade8b4e1000d, lk-f8e23c19-a6c2-48f1-9bd3-d1e7a3b20009, lk-f8e71a9c-e5a1-4bd7-9c32-a9c7d1b20001)

```text
L 1744
1
24.7.2026
Gerectificeerd bij:
►C1
Rectificatie, PB L 169, 4.7.2023, blz. 35 ((EU) 2023/1230)
►C2
Rectificatie, PB L 90277, 25.3.2025, blz. 1 (2023/1230)
▼B
VERORDENING (EU) 2023/1230 VAN HET EUROPEES PARLEMENT EN DE RAAD
van 14 juni 2023
betreffende machines en tot intrekking van Richtlijn 2006/42/EG van het Europees Parlement en de Raad en Richtlijn 73/361/EEG van de Raad
(Voor de EER relevante tekst)
HOOFDSTUK I
ALGEMENE BEPALINGEN
```

### eu-machinery-regulation-2023-1230 p-909fa74a6da28427fa26b1fa (context by lk-d9a1f00d-8424-4aa6-a6f4-6ad82b24ba5c, lk-dfe819c2-73d2-48b6-9fa1-fc7ab2e1000c, lk-e9a1f2c8-e16a-4db8-9ac3-d0a3b7c10008, lk-ed8b2a1c-e5a1-4bd7-9c32-a9c7d1b2000b, lk-ee9f29a5-20e5-4c1d-b48f-a6203a57c9bf, lk-f03b241a-e25a-4b13-8c40-8df9b31c0010, lk-f187c2e6-0c9d-4ad2-91b5-ade8b4e1000d, lk-f8e23c19-a6c2-48f1-9bd3-d1e7a3b20009, lk-f8e71a9c-e5a1-4bd7-9c32-a9c7d1b20001)

```text
Artikel 1
Onderwerp
In deze verordening worden gezondheids- en veiligheidseisen vastgesteld voor het ontwerp en de bouw van machines, verwante producten en niet voltooide machines opdat deze op de markt kunnen worden aangeboden en in bedrijf kunnen worden gesteld, terwijl tegelijkertijd een hoog niveau van bescherming van de gezondheid en veiligheid van personen, met name consumenten en professionele gebruikers, en indien passend huisdieren en eigendommen, alsook in voorkomend geval van het milieu wordt gewaarborgd. In deze verordening worden ook voorschriften vastgesteld voor het vrije verkeer van producten die binnen het toepassingsgebied van deze verordening vallen, in de Unie.
```

### eu-machinery-regulation-2023-1230 p-68775b255ea1d217be81a82a (context by lk-d9a1f00d-8424-4aa6-a6f4-6ad82b24ba5c, lk-dfe819c2-73d2-48b6-9fa1-fc7ab2e1000c, lk-e9a1f2c8-e16a-4db8-9ac3-d0a3b7c10008, lk-ed8b2a1c-e5a1-4bd7-9c32-a9c7d1b2000b, lk-ee9f29a5-20e5-4c1d-b48f-a6203a57c9bf, lk-f187c2e6-0c9d-4ad2-91b5-ade8b4e1000d, lk-f8e23c19-a6c2-48f1-9bd3-d1e7a3b20009)

```text
Artikel 9
Specifieke harmonisatiewetgeving van de Unie
Indien voor bepaalde producten die binnen het toepassingsgebied van deze verordening vallen, de risico’s die met de essentiële gezondheids- en veiligheidseisen van bijlage III worden aangepakt volledig of gedeeltelijk vallen onder harmonisatiewetgeving van de Unie die specifieker is dan deze verordening, is deze verordening niet van toepassing op dat product voor zover dergelijke risico’s onder die specifieke Uniewetgeving vallen.
HOOFDSTUK II
VERPLICHTINGEN VAN MARKTDEELNEMERS
```

### eu-machinery-regulation-2023-1230 p-a4104fadc3a499dfbb656716 (cited by lk-d9a1f00d-8424-4aa6-a6f4-6ad82b24ba5c, lk-dfe819c2-73d2-48b6-9fa1-fc7ab2e1000c, lk-e9a1f2c8-e16a-4db8-9ac3-d0a3b7c10008, lk-ed8b2a1c-e5a1-4bd7-9c32-a9c7d1b2000b, lk-ee9f29a5-20e5-4c1d-b48f-a6203a57c9bf, lk-f187c2e6-0c9d-4ad2-91b5-ade8b4e1000d, lk-f8e23c19-a6c2-48f1-9bd3-d1e7a3b20009)

```text
Artikel 10
Verplichtingen van fabrikanten van machines en verwante producten
1.
Wanneer fabrikanten een machine of verwant product in de handel brengen of in bedrijf stellen, waarborgen zij dat deze machine of dit verwante product overeenkomstig de essentiële gezondheids- en veiligheidseisen van bijlage III is ontworpen en gebouwd.
2.
Voordat zij een machine of verwant product in de handel brengen of in bedrijf stellen, stellen fabrikanten de in bijlage IV, deel A, beschreven technische documentatie op en voeren zij de in artikel 25 bedoelde relevante conformiteitsbeoordelingsprocedure uit of laten deze uitvoeren.
Wanneer door middel van die conformiteitsbeoordelingsprocedure is aangetoond dat de machine of het verwante product voldoet aan de essentiële gezondheids- en veiligheidseisen van bijlage III, stellen de fabrikanten overeenkomstig artikel 21 de EU-conformiteitsverklaring op en brengen zij overeenkomstig artikel 24 de CE-markering aan.
3.
De fabrikanten houden de technische documentatie en de EU-conformiteitsverklaring gedurende ten minste tien jaar nadat de machine of het verwante product in de handel is gebracht of in bedrijf is gesteld ter beschikking van de markttoezichtautoriteiten. In voorkomend geval wordt de in de technische documentatie opgenomen broncode of programmeerlogica op een met redenen omkleed verzoek ter beschikking gesteld van de bevoegde nationale autoriteiten, mits zij die broncode of programmeerlogica nodig hebben om de overeenstemming met de relevante gezondheids- en veiligheidseisen van bijlage III te controleren.
4.
De fabrikanten zorgen ervoor dat zij beschikken over procedures om de conformiteit van machines of verwante producten die in serie worden geproduceerd met deze verordening te blijven waarborgen. Er wordt terdege rekening gehouden met veranderingen in het productieproces, het ontwerp of de kenmerken van de machine of het verwante product en veranderingen in de geharmoniseerde normen, in andere technische specificaties of in de gemeenschappelijke specificaties als bedoeld in artikel 20, die als referentie dienen om een machine of verwant product conform te verklaren.
Indien dit rekening houdend met de risico’s van machines of verwante producten passend wordt geacht, voeren fabrikanten ter bescherming van de gezondheid en veiligheid van de gebruikers steekproeven uit op machines of verwante producten die op de markt worden aangeboden en onderzoeken zij de resultaten hiervan. Zo nodig houden fabrikanten een register bij van klachten, niet-conforme machines of verwante producten en teruggeroepen machines of verwante producten en houden zij de distributeurs op de hoogte van de controle hiervan.
5.
De fabrikanten zorgen ervoor dat op de machines of verwante producten die zij in de handel brengen of in bedrijf stellen, minstens een aanduiding van de machine of het model van het verwante product, de serie of het type, het bouwjaar, dat wil zeggen het jaar waarin het productieproces werd afgerond, en elk bestaand partij- of serienummer, dan wel ander bestaand identificatiemiddel, is aangebracht, of wanneer dit door de omvang of aard van de machine of het verwante product niet mogelijk is, dat de vereiste informatie op de verpakking of in een bij de machine of het verwante product gevoegd document is vermeld.
6.
De fabrikanten vermelden hun naam, geregistreerde handelsnaam of geregistreerd handelsmerk en hun postadres en website, e-mailadres of andere digitale contactgegevens waarop zij bereikbaar zijn op de machine of het verwante product, of wanneer dit niet mogelijk is, op de verpakking of in een bij de machine of het verwante product gevoegd document. Het adres vermeldt één plaats waar contact kan worden opgenomen met de fabrikant. De contactgegevens worden gesteld in een taal die de gebruikers en markttoezichtautoriteiten gemakkelijk kunnen begrijpen.
7.
De fabrikanten zien erop toe dat machines of verwante producten vergezeld gaan van de gebruiksaanwijzing en informatie die zijn vermeld in bijlage III. De gebruiksaanwijzing mag worden verstrekt in digitaal formaat. De gebruiksaanwijzing en informatie geven een duidelijke beschrijving van het productmodel waarop zij betrekking hebben.
Wanneer de gebruiksaanwijzing wordt verstrekt in digitaal formaat, doet de fabrikant het volgende:
a)
```

### eu-machinery-regulation-2023-1230 p-ba72fc77938e68cf91a9bcc3 (context by lk-d9a1f00d-8424-4aa6-a6f4-6ad82b24ba5c, lk-dfe819c2-73d2-48b6-9fa1-fc7ab2e1000c, lk-e9a1f2c8-e16a-4db8-9ac3-d0a3b7c10008, lk-ed8b2a1c-e5a1-4bd7-9c32-a9c7d1b2000b, lk-ee9f29a5-20e5-4c1d-b48f-a6203a57c9bf, lk-f187c2e6-0c9d-4ad2-91b5-ade8b4e1000d, lk-f8e23c19-a6c2-48f1-9bd3-d1e7a3b20009)

```text
op de machine of het verwante product of, wanneer dit niet mogelijk is, op de verpakking ervan of in een begeleidend document aangeven hoe de digitale gebruiksaanwijzing kan worden geraadpleegd;
b)
de gebruiksaanwijzing ter beschikking stellen in een formaat dat de gebruiker in staat stelt de gebruiksaanwijzing af te drukken, te downloaden en op een elektronisch apparaat op te slaan zodat hij of zij deze te allen tijde kan raadplegen, met name bij een storing van de machine of het verwante product; dit vereiste geldt ook wanneer de gebruiksaanwijzing is geïntegreerd in de software van de machine of het verwante product;
c)
de gebruiksaanwijzing online toegankelijk maken gedurende de verwachte levensduur van de machine of het verwante product en gedurende ten minste tien jaar nadat de machine of het verwante product in de handel is gebracht.
Indien de gebruiker hier bij de aankoop om vraagt, verstrekt de fabrikant de gebruiksaanwijzing echter binnen een maand kosteloos op papier.
In het geval van machines of verwante producten die bestemd zijn voor niet-professionele gebruikers of die onder redelijkerwijs voorzienbare omstandigheden door niet-professionele gebruikers kunnen worden gebruikt, ook al zijn zij niet voor hen bestemd, verstrekt de fabrikant op papier de veiligheidsinformatie die essentieel is om de machine of het verwante product in bedrijf te stellen en op een veilige manier te gebruiken.
De gebruiksaanwijzing, de veiligheidsinformatie en de in bijlage III vervatte informatie worden opgesteld in een voor gebruikers gemakkelijk te begrijpen taal, zoals bepaald door de betrokken lidstaat, en zijn duidelijk, begrijpelijk en leesbaar.
8.
De fabrikanten zorgen ervoor dat de machine of het verwante product vergezeld gaat van de in bijlage V, deel A, beschreven EU-conformiteitsverklaring of zij vermelden, als alternatief, het internetadres waarop of de machineleesbare code waarmee die EU-conformiteitsverklaring kan worden geraadpleegd in de gebruiksaanwijzing en de informatie als bepaald in bijlage III.
De digitale EU-conformiteitsverklaring wordt online toegankelijk gemaakt gedurende de verwachte levensduur van de machine of het verwante product en in elk geval gedurende ten minste tien jaar nadat de machine of het verwante product in de handel is gebracht of in bedrijf is gesteld.
9.
Fabrikanten die van mening zijn of redenen hebben om aan te nemen dat een door hen in de handel gebrachte of in bedrijf gestelde machine of een door hen in de handel gebracht of in bedrijf gesteld verwant product niet in overeenstemming is met deze verordening, nemen onmiddellijk de nodige corrigerende maatregelen om die machine of dat verwante product in overeenstemming te brengen, uit de handel te nemen of terug te roepen, zoals van toepassing. Indien de machine of het verwante product een risico oplevert voor de gezondheid of veiligheid van personen en indien passend huisdieren of eigendommen, alsook in voorkomend geval voor het milieu, brengen de fabrikanten bovendien onmiddellijk de bevoegde nationale autoriteiten van de lidstaten waar zij de machine of het verwante product op de markt hebben aangeboden of in bedrijf hebben gesteld hiervan op de hoogte, waarbij zij in het bijzonder de niet-conformiteit en alle getroffen corrigerende maatregelen in detail beschrijven.
10.
Indien een bevoegde nationale autoriteit daar een met redenen omkleed verzoek toe doet, verstrekken de fabrikanten haar op papier of in digitale vorm alle informatie en documentatie die nodig is om de overeenstemming van de machine of het verwante product met deze verordening aan te tonen, in een taal die die autoriteit gemakkelijk kan begrijpen. Op verzoek van die autoriteit verlenen zij medewerking aan alle maatregelen die worden genomen om de risico’s van de machine die of het verwante product dat zij in de handel hebben gebracht of in bedrijf hebben gesteld, weg te nemen.
```

### eu-machinery-regulation-2023-1230 p-d6e27feaf97c585fc3c516e5 (context by lk-d9a1f00d-8424-4aa6-a6f4-6ad82b24ba5c, lk-ee9f29a5-20e5-4c1d-b48f-a6203a57c9bf)

```text
Artikel 4, leden 3 en 4
—
```

### eu-machinery-regulation-2023-1230 p-d5072c7a6acb91fca4925def (cited by lk-d9a1f00d-8424-4aa6-a6f4-6ad82b24ba5c, lk-ee9f29a5-20e5-4c1d-b48f-a6203a57c9bf)

```text
Artikel 5
Artikelen 10 en 11
```

### eu-machinery-regulation-2023-1230 p-f970889395a0d42e68706bbe (context by lk-d9a1f00d-8424-4aa6-a6f4-6ad82b24ba5c, lk-ee9f29a5-20e5-4c1d-b48f-a6203a57c9bf)

```text
Artikel 6
```

### eu-machinery-directive-2006-42 p-c5d9aa3c950b8ca397067b2a (context by lk-d9a1f00d-8424-4aa6-a6f4-6ad82b24ba5c, lk-dfe819c2-73d2-48b6-9fa1-fc7ab2e1000c, lk-e9a1f2c8-e16a-4db8-9ac3-d0a3b7c10008, lk-ed8b2a1c-e5a1-4bd7-9c32-a9c7d1b2000b, lk-ee9f29a5-20e5-4c1d-b48f-a6203a57c9bf, lk-f03b241a-e25a-4b13-8c40-8df9b31c0010, lk-f187c2e6-0c9d-4ad2-91b5-ade8b4e1000d, lk-f8e23c19-a6c2-48f1-9bd3-d1e7a3b20009, lk-f8e71a9c-e5a1-4bd7-9c32-a9c7d1b20001)

```text
Artikel 25
Intrekking
▼C1
Richtlijn 98/37/EG wordt ingetrokken met ingang van 29 december 2009.
▼B
Verwijzingen naar de ingetrokken richtlijn gelden als verwijzingen naar deze richtlijn en worden gelezen volgens de concordantietabel in bijlage XII.
```

### eu-machinery-directive-2006-42 p-1cca5de0d8dd87bf6fa9d5bb (cited by lk-d9a1f00d-8424-4aa6-a6f4-6ad82b24ba5c, lk-dfe819c2-73d2-48b6-9fa1-fc7ab2e1000c, lk-e9a1f2c8-e16a-4db8-9ac3-d0a3b7c10008, lk-ed8b2a1c-e5a1-4bd7-9c32-a9c7d1b2000b, lk-ee9f29a5-20e5-4c1d-b48f-a6203a57c9bf, lk-f03b241a-e25a-4b13-8c40-8df9b31c0010, lk-f187c2e6-0c9d-4ad2-91b5-ade8b4e1000d, lk-f8e23c19-a6c2-48f1-9bd3-d1e7a3b20009, lk-f8e71a9c-e5a1-4bd7-9c32-a9c7d1b20001)

```text
Artikel 26
Uitvoering
1.
De lidstaten stellen uiterlijk op 29 juni 2008 de bepalingen vast, die nodig zijn om aan deze richtlijn te voldoen, en maken deze bekend. Zij stellen de Commissie onverwijld in kennis van de tekst van deze bepalingen.
Zij passen die bepalingen toe met ingang van 29 december 2009.
Wanneer de lidstaten deze bepalingen aannemen, wordt in die bepalingen zelf of bij de officiële bekendmaking daarvan naar deze richtlijn verwezen. De regels voor deze verwijzing worden vastgesteld door de lidstaten.
2.
De lidstaten delen de Commissie de tekst van de bepalingen van intern recht mee die zij op het onder deze richtlijn vallende gebied vaststellen, alsmede een transponeringstabel waarin wordt aangegeven in welke nationale bepalingen de bepalingen van deze richtlijn zijn verwerkt.
```

### eu-machinery-directive-2006-42 p-bb8064710bb3c640aaf123ed (context by lk-d9a1f00d-8424-4aa6-a6f4-6ad82b24ba5c, lk-dfe819c2-73d2-48b6-9fa1-fc7ab2e1000c, lk-e9a1f2c8-e16a-4db8-9ac3-d0a3b7c10008, lk-ed8b2a1c-e5a1-4bd7-9c32-a9c7d1b2000b, lk-ee9f29a5-20e5-4c1d-b48f-a6203a57c9bf, lk-f03b241a-e25a-4b13-8c40-8df9b31c0010, lk-f187c2e6-0c9d-4ad2-91b5-ade8b4e1000d, lk-f8e23c19-a6c2-48f1-9bd3-d1e7a3b20009, lk-f8e71a9c-e5a1-4bd7-9c32-a9c7d1b20001)

```text
Artikel 27
Uitzondering
De lidstaten kunnen tot 29 juni 2011 het op de markt brengen en in bedrijf stellen toestaan van draagbare bevestigingswerktuigen met explosieve lading en andere slagwerktuigen die in overeenstemming zijn met de op de datum van aanneming van deze richtlijn vigerende nationale voorschriften.
```

### eu-machinery-directive-2006-42 p-4fea486ad3a55f0cdc6cd8c8 (context by lk-dfe819c2-73d2-48b6-9fa1-fc7ab2e1000c, lk-f187c2e6-0c9d-4ad2-91b5-ade8b4e1000d)

```text
De gekozen bedienings- of bedrijfsmodus moet voorrang hebben op alle andere bedienings- of bedrijfsmodi, met uitzondering van de noodstopinrichting.
Als de machine is ontworpen en gebouwd om gebruikt te worden volgens verschillende bedienings- of bedrijfsmodi, waarbij verschillende beschermingsmaatregelen en/of werkwijzen vereist zijn, moet de machine voorzien zijn van een in elke stand vergrendelbare functiekeuzeschakelaar. Elke positie van de functiekeuzeschakelaar moet duidelijk herkenbaar zijn en mag slechts met één bedienings- of bedrijfsmodus verbonden zijn.
Om het gebruik van bepaalde functies van de machine tot bepaalde categorieën bedieners te beperken, mag de keuzeschakelaar door andere middelen worden vervangen.
Als de machine voor bepaalde handelingen moet kunnen functioneren met een verplaatste of verwijderde afscherming en/of een uitgeschakelde beveiligingsinrichting, moet de functiekeuzeschakelaar voor de bedienings- of bedrijfsmodus tegelijkertijd:
—
alle andere bedienings- of bedrijfsmodi uitschakelen;
—
de werking van gevaarlijke functies uitsluitend mogelijk maken door middel van bedieningsorganen die onafgebroken moeten worden bediend;
—
de werking van gevaarlijke functies alleen mogelijk maken in omstandigheden met een verminderd risico en daarbij elk gevaar ingevolge aan elkaar geschakelde regelingen voorkomen;
—
de werking van gevaarlijke functies door gewilde of ongewilde invloed op de sensoren van de machine, onmogelijk maken.
Indien aan deze vier voorwaarden niet gelijktijdig kan worden voldaan, moet de functiekeuzeschakelaar andere beschermingsvoorzieningen in werking stellen, die zijn ontworpen en gebouwd om een veilige werkruimte te garanderen.
Verder moet de bediener vanaf de bedieningspost het functioneren van de onderdelen waarop hij invloed uitoefent, kunnen beheersen.
1.2.6. Defecten in de energievoorziening
Een onderbreking, het herstel na een onderbreking of een schommeling van welke aard ook in de energievoorziening van de machine, mag niet tot gevaarlijke situaties leiden.
Bijzondere aandacht moet worden besteed aan de volgende punten:
—
de machine mag zich niet onverwacht in werking stellen,
—
```

### eu-machinery-directive-2006-42 p-20520b6d24ae42a35cadf1e0 (cited by lk-dfe819c2-73d2-48b6-9fa1-fc7ab2e1000c, lk-e9a1f2c8-e16a-4db8-9ac3-d0a3b7c10008)

```text
de parameters van de machine mogen niet op een ongecontroleerde wijze veranderen wanneer dit gevaarlijke situaties kan doen ontstaan;
—
het stopzetten van de machine mag niet worden verhinderd indien de opdracht tot stopzetten reeds is gegeven;
—
geen enkel bewegend deel van de machine of geen enkel door de machine vastgehouden stuk mag vallen of worden uitgeworpen;
—
het automatisch of manueel stopzetten van enig bewegend deel mag niet worden gehinderd;
—
de beschermende inrichtingen moeten volkomen functioneel blijven dan wel een opdracht tot stopzetting geven.
1.3. MAATREGELEN TER BEVEILIGING TEGEN MECHANISCHE GEVAREN
1.3.1. Risico van verlies van stabiliteit
De machine, haar onderdelen en toebehoren moeten voldoende stabiliteit bezitten opdat kantelen, omvallen of onbeheerste verplaatsingen worden vermeden tijdens het vervoeren, monteren, demonteren en elke andere handeling waarbij de machine betrokken is.
Als de vorm van de machine zelf of de bedoelde installatie, onvoldoende stabiliteit bieden, moeten passende verankeringsmiddelen worden ingebouwd, die in de gebruiksaanwijzing moeten zijn aangegeven.
1.3.2. Risico van breuken tijdens het gebruik
De verschillende delen van de machine en hun verbindingen moeten bestand zijn tegen de belastingen waaraan zij tijdens het gebruik worden blootgesteld.
De duurzaamheid van de gebruikte materialen moet toereikend zijn voor het soort gebruiksomgeving, dat verwacht wordt door de fabrikant of diens gemachtigde, inzonderheid wat betreft de verschijnselen moeheid, veroudering, corrosie en (af)slijting.
In de gebruiksaanwijzing moeten de aard en de frequentie worden vermeld van het onderhoud en de inspecties die om veiligheidsredenen noodzakelijk zijn. Zo nodig dient te worden aangegeven welke onderdelen aan slijtage onderhevig zijn, en welke de criteria voor vervanging zijn.
Indien ondanks de getroffen voorzorgsmaatregelen gevaar voor scheuring of verwering van betreffende onderdelen blijft bestaan, moeten de betreffende delen zodanig worden aangebracht, gepositioneerd en/of beschermd dat brokstukken worden ingekapseld en gevaarlijke situaties worden vermeden.
Zowel stijve als flexibele leidingen voor fluïda, in het bijzonder hogedrukleidingen, moeten bestand zijn tegen de bedoelde interne en externe spanningen waaraan zij normaal worden blootgesteld; zij moeten stevig zijn bevestigd en/of afgeschermd om er zeker van te zijn dat geen risico door het scheuren wordt gevormd.
Bij automatische toevoer van het te bewerken materiaal naar het gereedschap moet aan de volgende voorwaarden worden voldaan om risico's voor personen te vermijden:
```

### eu-machinery-directive-2006-42 p-16a28afd3f696c8d86e21d8f (cited by lk-dfe819c2-73d2-48b6-9fa1-fc7ab2e1000c, lk-e9a1f2c8-e16a-4db8-9ac3-d0a3b7c10008)

```text
—
wanneer het werktuig in contact raakt met het gereedschap moet het laatstgenoemde zijn normale gebruiksomstandigheden hebben bereikt;
—
wanneer het gereedschap (al dan niet opzettelijk) in werking wordt gesteld en/of stopgezet, moet de aanvoerbeweging en de beweging van het gereedschap gecoördineerd zijn.
1.3.3. Risico's in verband met vallende of uitgeworpen voorwerpen
Er moeten voorzorgsmaatregelen worden genomen om risico's in verband met vallende of uitgeworpen voorwerpen te voorkomen.
1.3.4. Risico's in verband met oppervlakken, scherpe kanten, hoeken
Bereikbare machineonderdelen mogen, voorzover dat in verband met hun functie toegelaten is, geen scherpe kanten en hoeken of ruwe oppervlakken vertonen die gemakkelijk verwondingen kunnen veroorzaken.
1.3.5. Risico's in verband met gecombineerde machines
Wanneer een machine is bedoeld om een aantal verschillende bewerkingen te verrichten, waarbij het werkstuk na iedere bewerking met de hand wordt verwijderd (gecombineerde machine), moet zij zodanig zijn ontworpen en gebouwd dat het mogelijk is ieder deel afzonderlijk te gebruiken zonder dat de overige machinedelen voor de blootgestelde persoon een risico inhouden.
Met het oog hierop moet ieder deel, dat niet volledig is afgeschermd, afzonderlijk in werking gesteld of gestopt kunnen worden.
1.3.6. Risico's in verband met de verschillende bedrijfsomstandigheden
Bij bewerkingen in verschillende gebruiksomstandigheden, moet de machine zodanig zijn ontworpen en gebouwd dat deze gebruiksomstandigheden veilig en betrouwbaar kunnen worden gekozen en ingesteld.
1.3.7. Risico's in verband met de bewegende delen
De bewegende delen van de machine moeten zodanig zijn ontworpen en gebouwd dat wat betreft risico voor aanraking waardoor zich ongelukken zouden kunnen voordoen, wordt voorkomen, of, wanneer risico's blijven bestaan, voorzien zijn van afschermingen of beveiligingsinrichtingen.
Alle nodige maatregelen moeten worden genomen om het onverwacht blokkeren van bewegende delen die bij het werk zijn betrokken, te verhinderen. Wanneer ondanks deze voorzorgsmaatregelen het waarschijnlijk is dat een blokkering kan optreden, moet waar nodig worden gezorgd dat deze blokkering met de nodige specifieke beschermingsmiddelen en gereedschappen zonder gevaar kan worden verholpen.
Deze specifieke beschermingsmiddelen moeten in de gebruiksaanwijzing en, indien mogelijk, op de machine zelf worden vermeld, met een beschrijving van het gebruik ervan.
1.3.8. Keuze van de beveiliging tegen risico's in verband met bewegende delen
Afschermingen of beveiligingsinrichtingen ontworpen om te beschermen tegen risico's veroorzaakt door bewegende delen, moeten worden gekozen op grond van de aard van het risico. De volgende richtsnoeren moeten als hulp worden gehanteerd om de keuze te maken.
1.3.8.1. Bewegende overbrengingsorganen
```

### eu-machinery-regulation-2023-1230 p-c94b12455d63895e3c5dcb9d (context by lk-dfe819c2-73d2-48b6-9fa1-fc7ab2e1000c, lk-e9a1f2c8-e16a-4db8-9ac3-d0a3b7c10008, lk-f187c2e6-0c9d-4ad2-91b5-ade8b4e1000d)

```text
b)
de werking van gevaarlijke functies alleen mogelijk maken door middel van bedieningsorganen die onafgebroken moeten worden bediend;
c)
de werking van gevaarlijke functies alleen mogelijk maken in omstandigheden met een verlaagd risico en daarbij gevaren in verband met aan elkaar geschakelde regelingen voorkomen;
d)
de werking van gevaarlijke functies door gewilde of ongewilde invloed op de sensoren van de machines of de verwante producten onmogelijk maken.
Indien niet gelijktijdig aan deze vier voorwaarden kan worden voldaan, moet de functiekeuzeschakelaar andere beschermingsmaatregelen in werking stellen die ontworpen en gebouwd zijn om een veilige werkruimte te waarborgen.
Voorts moeten bedieners vanaf de bedieningspost de werking van de onderdelen waarop zij invloed uitoefenen, kunnen beheersen.
1.2.6. Defecten in de energievoorziening of de verbinding met het communicatienetwerk
Een onderbreking, het herstel na een onderbreking of een schommeling van welke aard ook in de energievoorziening van een machine of verwant product of de verbinding ervan met het communicatienetwerk, mag niet tot gevaarlijke situaties leiden.
Hierbij moet in het bijzonder op de volgende punten worden gelet:
a)
de machine of het verwante product mag niet onverwacht in werking worden gesteld;
b)
de parameters van de machine of het verwante product mogen niet op ongecontroleerde wijze veranderen indien hierdoor gevaarlijke situaties kunnen ontstaan;
c)
de stopzetting van de machine of het verwante product mag niet worden verhinderd indien de stopopdracht reeds is gegeven;
d)
geen enkel bewegend deel van de machine of het verwante product en geen enkel stuk dat door de machine of het verwante product wordt vastgehouden mag vallen of worden uitgeworpen;
e)
```

### eu-machinery-regulation-2023-1230 p-dc53fb9d1039870063b36657 (cited by lk-dfe819c2-73d2-48b6-9fa1-fc7ab2e1000c, lk-e9a1f2c8-e16a-4db8-9ac3-d0a3b7c10008)

```text
de automatische of handmatige stopzetting van bewegende delen mag niet worden belemmerd;
f)
de beveiligingsinrichtingen moeten volkomen functioneel blijven of een stopopdracht geven.
1.3. Maatregelen ter beveiliging tegen mechanische risico’s
1.3.1. Risico op verlies van stabiliteit
Machines en verwante producten en onderdelen en toebehoren ervan moeten voldoende stabiel zijn opdat kantelen, omvallen of niet-gecontroleerde bewegingen worden vermeden tijdens het vervoer, de montage, de ontmanteling en elke andere handeling waarbij de machines of verwante producten betrokken zijn.
Als de vorm van de machines of verwante producten zelf of de beoogde installatie daarvan onvoldoende stabiliteit biedt, moeten passende verankeringsmiddelen worden ingebouwd, die in de gebruiksaanwijzing moeten worden vermeld.
1.3.2. Risico op breuken tijdens het gebruik
De verschillende onderdelen van machines en verwante producten en hun verbindingen moeten bestand zijn tegen de belasting waaraan zij tijdens het gebruik worden blootgesteld.
De duurzaamheid van de gebruikte materialen moet toereikend zijn voor de gebruiksomgeving waarvoor de fabrikant de machine of het verwante product heeft bestemd, met name wat betreft moeheids-, verouderings-, corrosie- en slijtageverschijnselen.
In de gebruiksaanwijzing moeten de aard en frequentie worden vermeld van het onderhoud en de inspecties die om veiligheidsredenen vereist zijn. In voorkomend geval moet worden aangegeven welke onderdelen aan slijtage onderhevig zijn en welke criteria gehanteerd worden voor vervanging.
Indien ondanks de getroffen maatregelen een risico op scheuring of afbrokkeling blijft bestaan, moeten de betreffende onderdelen zodanig worden aangebracht, gepositioneerd of beschermd dat brokstukken worden ingekapseld en gevaarlijke situaties worden voorkomen.
Zowel stijve als flexibele leidingen voor fluïda, en met name hogedrukleidingen, moeten bestand zijn tegen de beoogde interne en externe druk; zij moeten stevig zijn bevestigd of afgeschermd om ervoor te zorgen dat scheuring geen risico’s met zich meebrengt.
Bij automatische toevoer van het te bewerken materiaal naar het gereedschap moet aan de volgende voorwaarden worden voldaan om risico’s voor personen uit de weg te gaan:
a)
wanneer het stuk met het gereedschap in aanraking komt, moet het gereedschap zijn normale bedrijfsomstandigheden hebben bereikt;
b)
wanneer het gereedschap (al dan niet opzettelijk) in werking wordt gesteld en/of wordt stopgezet, moeten de toevoerbeweging en de beweging van het gereedschap gelijklopen.
1.3.3. Risico’s in verband met vallende of uitgeworpen voorwerpen
Er moeten voorzorgsmaatregelen worden getroffen om risico’s in verband met vallende of uitgeworpen voorwerpen te voorkomen.
```

### eu-machinery-regulation-2023-1230 p-568d707fac43f00eb3ea2fca (context by lk-dfe819c2-73d2-48b6-9fa1-fc7ab2e1000c, lk-e9a1f2c8-e16a-4db8-9ac3-d0a3b7c10008)

```text
1.3.4. Risico’s in verband met oppervlakken, randen en hoeken
Bereikbare onderdelen van machines of verwante producten mogen, voor zover hun functie dit toelaat, geen scherpe randen of hoeken of ruwe oppervlakken hebben die gemakkelijk verwondingen kunnen veroorzaken.
1.3.5. Risico’s in verband met gecombineerde machines en verwante producten
Indien machines of verwante producten bedoeld zijn om verschillende bewerkingen te verrichten waarbij het stuk na iedere bewerking handmatig wordt verwijderd (gecombineerde machine of gecombineerd verwant product), moeten de machines of verwante producten zodanig zijn ontworpen en gebouwd dat het mogelijk is ieder element afzonderlijk te gebruiken zonder dat de overige elementen voor de blootgestelde persoon een risico met zich mee brengen.
Hiertoe moet ieder element dat niet volledig is afgeschermd, afzonderlijk in werking gesteld of gestopt kunnen worden.
1.3.6. Risico’s in verband met verschillende bedrijfsomstandigheden
Machines en verwante producten die bedoeld zijn om in verschillende omstandigheden te worden gebruikt, moeten zodanig zijn ontworpen en gebouwd dat deze gebruiksomstandigheden op veilige en betrouwbare wijze kunnen worden gekozen en ingesteld.
1.3.7. Risico’s in verband met bewegende delen
De bewegende delen van machines en verwante producten moeten zijn ontworpen en gebouwd om een risico op aanraking waardoor zich ongelukken zouden kunnen voordoen, te voorkomen, of moeten, wanneer risico’s blijven bestaan, voorzien zijn van afschermingen of beveiligingsinrichtingen.
Alle nodige maatregelen moeten worden genomen om onverwachte blokkering van bewegende delen te voorkomen. Wanneer ondanks deze voorzorgsmaatregelen een grote kans bestaat dat een blokkering optreedt, moet er waar nodig voor worden gezorgd dat deze blokkering zonder gevaar kan worden verholpen met behulp van de nodige specifieke beveiligingsinrichtingen en gereedschappen.
Deze specifieke beveiligingsinrichtingen moeten in de gebruiksaanwijzing en, indien mogelijk, op de machine of het verwante product zelf worden vermeld, met een beschrijving van de manier waarop ze moeten worden gebruikt.
De voorkoming van een risico op aanraking die tot gevaarlijke situaties kan leiden en de psychische belasting die door het gebruik van de machine of het verwante product kan ontstaan, moet worden afgestemd op:
a)
het naast elkaar bestaan van mens en machine in een gedeelde ruimte zonder rechtstreekse samenwerking;
b)
de interactie tussen mens en machine.
1.3.8. Keuze van beveiliging tegen risico’s in verband met bewegende delen
Afschermingen of beveiligingsinrichtingen die dienen ter bescherming tegen risico’s in verband met bewegende delen, moeten op basis van het soort risico worden gekozen. De volgende richtsnoeren moeten helpen bij het maken van deze keuze.
1.3.8.1. Risico’s in verband met bewegende overbrengingsorganen
Afschermingen die dienen ter bescherming van personen tegen gevaren in verband met bewegende overbrengingsorganen, moeten:
```

### eu-machinery-directive-2006-42 p-4c0a365b109f5faf60889055 (context by lk-e9a1f2c8-e16a-4db8-9ac3-d0a3b7c10008)

```text
Afschermingen ontworpen ter beveiliging van personen tegen de gevaren die worden veroorzaakt door bewegende overbrengingsorganen, moeten:
—
hetzij vaste afschermingen zijn als bedoeld in punt 1.4.2.1,
—
hetzij beweegbare afschermingen met blokkeervoorziening als bedoeld in punt 1.4.2.2.
Als frequente toegang te verwachten is, zouden beweegbare afschermingen met blokkeervoorziening moeten worden gebruikt.
1.3.8.2. Bewegende delen die voor de bewerking dienen
Afschermingen of beveiligingsinrichtingen ter beveiliging van personen tegen gevaren veroorzaakt door bewegende delen die voor de bewerking dienen, moeten:
—
hetzij vaste afschermingen zijn als bedoeld in punt 1.4.2.1,
—
hetzij beweegbare afschermingen met blokkeervoorziening zijn als bedoeld in punt 1.4.2.2,
—
hetzij beveiligingsinrichtingen zijn als bedoeld in punt 1.4.3,
—
hetzij een combinatie zijn van bovenstaande elementen.
Wanneer echter bepaalde bewegende delen die dienen voor de uitvoering van de werkzaamheden, niet volledig onbereikbaar kunnen worden gemaakt wanneer zij in werking zijn, wegens handelingen die het ingrijpen van de bediener noodzakelijk maken, moeten deze delen worden voorzien van:
—
vaste schermen of beweegbare afschermingen met blokkeervoorziening, waardoor de toegang tot de niet bij het werk gebruikte delen onmogelijk wordt, en
—
```

### eu-machinery-directive-2006-42 p-518fcac5968479a321e51743 (cited by lk-ed8b2a1c-e5a1-4bd7-9c32-a9c7d1b2000b)

```text
„beveiligingsinrichting”: inrichting (anders dan een afscherming) die, alleen of in combinatie met een afscherming, een risico vermindert;
h)
„beoogd gebruik”: gebruik van een machine overeenkomstig de informatie in de gebruiksaanwijzing;
i)
„redelijkerwijs voorzienbaar verkeerd gebruik”: gebruik van een machine op een manier die niet in de gebruiksaanwijzing staat maar het resultaat kan zijn van gemakkelijk voorspelbaar menselijk gedrag.
1.1.2. Beginselen van geïntegreerde veiligheid
a)
De machine moet zodanig ontworpen en gebouwd zijn dat zij bediend, afgesteld en onderhouden kan worden zonder dat personen aan een risico worden blootgesteld, wanneer deze handelingen onder de vastgestelde omstandigheden worden verricht, tevens rekening houdend met redelijkerwijs voorzienbaar verkeerd gebruik.
De genomen maatregelen moeten erop gericht zijn elk risico gedurende de te verwachten levensduur van de machine, met inbegrip van de fasen van het vervoer, het monteren, het demonteren, de buitenbedrijfstelling en de sloop, uit te sluiten.
b)
Bij het kiezen van de meest geschikte oplossingen moet de fabrikant of diens gemachtigde de volgende beginselen toepassen, in de aangeduide volgorde:
—
de risico's uitsluiten of zoveel mogelijk verminderen (veiligheid in het ontwerp en de bouw van de machine integreren),
—
de noodzakelijke beveiligingsmaatregelen treffen voor risico's die niet kunnen worden uitgesloten,
—
de gebruikers informeren over de restrisico's ten gevolge van een tekortkoming van de getroffen beveiligingsmaatregelen, aangeven of een bijzondere opleiding vereist is en vermelden dat persoonlijke beschermingsmiddelen vereist zijn.
c)
Bij ontwerp en bouw van de machine en bij het opstellen van de gebruiksaanwijzing moet de fabrikant of diens gemachtigde niet alleen het beoogde gebruik van de machine maar ook elk redelijkerwijs voorzienbare verkeerd gebruik voor ogen houden.
De machine moet zo zijn ontworpen en gebouwd om abnormaal gebruik, indien dat een risico zou inhouden, te voorkomen. In voorkomend geval moet de gebruiksaanwijzing de aandacht van de gebruiker vestigen op te ontraden gebruik dat, zoals de ervaring heeft uitgewezen, van de machine kan worden gemaakt.
```

### eu-machinery-directive-2006-42 p-f384700e682c268c8e1cce4b (context by lk-ed8b2a1c-e5a1-4bd7-9c32-a9c7d1b2000b)

```text
d)
Bij ontwerp en bouw van de machine moet rekening worden gehouden met de belemmeringen die de bediener ondervindt door een noodzakelijk of te voorzien gebruik van persoonlijke beschermingsmiddelen.
e)
De machine moet worden geleverd met alle speciale uitrusting en accessoires die essentieel zijn om deze veilig te kunnen afstellen, onderhouden en gebruiken.
1.1.3. Materialen en producten
De materialen gebruikt om de machine te bouwen of producten gebruikt of ontstaan gedurende het gebruik ervan mogen geen gevaar voor de veiligheid of de gezondheid van personen opleveren. Met name bij het gebruik van fluïda moet de machine zijn ontworpen en gebouwd om risico's als gevolg van vullen, gebruiken, opvangen en afvoeren te voorkomen.
1.1.4. Verlichting
De machine moet worden geleverd met een ingebouwde, aan de werkzaamheden aangepaste verlichting indien afwezigheid van die ingebouwde verlichting ondanks een normale ruimteverlichting een risico kan inhouden.
De machine moet zodanig zijn ontworpen en gebouwd dat de verlichting geen hinderlijke schaduwzones, verblinding of gevaarlijke stroboscopische effecten op de bewegende delen veroorzaakt.
Indien bepaalde organen aan de binnenzijde dikwijls moeten worden geïnspecteerd en afgeregeld, moeten zij van een passende verlichting zijn voorzien; dit geldt tevens voor de zones waar afstelling en onderhoud plaatsvinden.
1.1.5. Ontwerp van de machine om het hanteren ervan gemakkelijker te maken
De machine of elk van de componenten moet:
—
veilig kunnen worden gehanteerd en vervoerd,
—
verpakt of ontworpen zijn om veilig en zonder beschadigingen te kunnen worden opgeslagen.
Bij vervoer van de machine en/of onderdelen daarvan mogen zich geen plotselinge verplaatsingen kunnen voordoen of mag geen gevaar ontstaan door gebrek aan stabiliteit, indien de machine en/of onderdelen daarvan volgens de gebruiksaanwijzing worden gehanteerd.
Wanneer het gewicht, de omvang of de vorm van de machine of de verschillende componenten ervan handmatige verplaatsing onmogelijk maakt, moet de machine of elk samenstellend deel:
—
voorzien zijn van bevestigingspunten voor een hefinrichting, of
```

### eu-machinery-regulation-2023-1230 p-881ea47ad6e5f0df438c12d7 (context by lk-ed8b2a1c-e5a1-4bd7-9c32-a9c7d1b2000b)

```text
nagaan welke gevaren door de machine of het verwante product kunnen worden veroorzaakt en welke gevaarlijke situaties daaraan verbonden zijn;
c)
de risico’s inschatten met inachtneming van de ernst van het mogelijke letsel of de aantasting van de gezondheid en de waarschijnlijkheid dat het letsel of de aantasting zich voordoet;
d)
de risico’s beoordelen teneinde, overeenkomstig de doelstelling van deze verordening, te bepalen of risicoreductie vereist is;
e)
de gevaren wegnemen of de aan deze gevaren verbonden risico’s verminderen door de toepassing van beschermingsmaatregelen in de in punt 1.1.2, b), vastgestelde volgorde.
De risicobeoordeling en de risicoreductie omvatten de gevaren die tijdens de levenscyclus van de machine of het verwante product zouden kunnen optreden en die, op het moment dat de machine of het verwante product in de handel wordt gebracht, voorzienbaar zijn, omdat het de beoogde ontwikkeling betreft van het volledig of gedeeltelijk zelfontwikkelende gedrag of de volledig of gedeeltelijk zelfontwikkelende logica van de machine of het verwante product dat ontworpen is om met variërende niveaus van autonomie te functioneren. De risicobeoordeling en de risicoreductie omvatten de risico’s die voortvloeien uit de interacties tussen machines die, teneinde tot hetzelfde resultaat te komen, zodanig zijn opgesteld en worden bestuurd dat zij als één geheel functioneren en dus een machine vormen als omschreven in artikel 3, punt 1), d).
2. De verplichtingen die zijn vervat in de essentiële veiligheids- en gezondheidseisen zijn alleen van toepassing indien het gevaar in kwestie bij de betrokken machine of het betrokken verwante product aanwezig is wanneer die machine of dat product op de door de fabrikant bedoelde wijze, dan wel in voorzienbare abnormale omstandigheden wordt gebruikt. De beginselen van geïntegreerde veiligheid die zijn vastgesteld in punt 1.1.2 en de voorschriften inzake markering van machines en verwante producten als bedoeld in punt 1.7.3 en inzake de gebruiksaanwijzing als bedoeld in punt 1.7.4 gelden echter in alle gevallen.
3. De in deze bijlage vermelde essentiële veiligheids- en gezondheidseisen zijn dwingend; gezien de stand van de techniek is het evenwel mogelijk dat de daarin gestelde doelen niet kunnen worden bereikt. In dat geval moeten die doelstellingen bij het ontwerp en de bouw van de machine of het verwante product zoveel mogelijk worden nagestreefd.
4. Deze bijlage bestaat uit zes hoofdstukken. Het eerste hoofdstuk heeft een algemene werkingssfeer en is van toepassing op alle machines en verwante producten. De andere hoofdstukken betreffen bepaalde soorten meer specifieke gevaren. De gehele bijlage moet evenwel worden bekeken om zeker te zijn dat aan alle relevante essentiële veiligheids- en gezondheidseisen is voldaan. Bij het ontwerpen van een machine of een verwant product worden de eisen van het eerste hoofdstuk en de eisen van één of meer andere hoofdstukken in aanmerking genomen, naargelang van de resultaten van de risicobeoordeling uitgevoerd overeenkomstig punt 1 van deze algemene beginselen. Essentiële gezondheids- en veiligheidseisen voor de bescherming van het milieu zijn enkel van toepassing op de machines of verwante producten als bedoeld in punt 2.4.
5. Deze algemene beginselen zijn van toepassing op de risicobeoordeling die door de fabrikant van niet voltooide machines wordt verricht.
1. ESSENTIËLE GEZONDHEIDS- EN VEILIGHEIDSEISEN
1.1. Algemeen
1.1.1. Toepasbaarheid
De verplichtingen uit hoofde van de essentiële veiligheids- en gezondheidseisen zijn van toepassing op niet voltooide machines, voor zover die eisen relevant zijn.
De relevante eisen met betrekking tot niet voltooide machines hebben geen betrekking op de eisen waaraan alleen kan worden voldaan op het moment dat de niet voltooide machine wordt ingebouwd. De in punt 1.1.2 vastgestelde beginselen van geïntegreerde veiligheid zijn echter in alle gevallen van toepassing.
1.1.2. Beginselen van geïntegreerde veiligheid
a)
Machines en verwante producten moeten zodanig ontworpen en gebouwd zijn dat zij geschikt zijn voor hun functie, en bediend, afgesteld en onderhouden kunnen worden zonder dat personen aan een risico worden blootgesteld, waarbij niet alleen rekening wordt gehouden met de omstandigheden tijdens het beoogde gebruik, maar ook met redelijkerwijs voorzienbaar verkeerd gebruik. De beschermingsmaatregelen zijn erop gericht elk risico gedurende de te verwachten levensduur van de machine of het verwante product, met inbegrip van de fasen van het vervoer, het monteren, het ontmantelen, de buitenbedrijfstelling en de sloop, uit te sluiten.
```

### eu-machinery-regulation-2023-1230 p-d6a1a4ba6c326a940f10c3fb (cited by lk-ed8b2a1c-e5a1-4bd7-9c32-a9c7d1b2000b)

```text
b)
Bij het kiezen van de meest geschikte oplossingen moet de fabrikant de volgende beginselen toepassen, in de aangeduide volgorde:
i)
de gevaren wegnemen, of, indien dat niet mogelijk is, de risico’s tot een minimum beperken (veiligheid in het ontwerp en de bouw van de machine of het verwante product integreren);
ii)
de noodzakelijke beschermingsmaatregelen treffen voor risico’s die niet kunnen worden uitgesloten;
iii)
de gebruikers informeren over de restrisico’s ten gevolge van een tekortkoming van de getroffen beschermingsmaatregelen, aangeven of een bijzondere opleiding vereist is en aangeven of en wanneer het nodig is om persoonlijke beschermingsmiddelen te verstrekken.
c)
Bij ontwerp en bouw van een machine of een verwant product en bij het opstellen van de gebruiksaanwijzing moet de fabrikant niet alleen het beoogde gebruik van de machine of het verwante product maar ook elk redelijkerwijs voorzienbare verkeerd gebruik voor ogen houden. De machine of het verwante product moet zodanig ontworpen en gebouwd zijn dat abnormaal gebruik, indien dat een risico zou inhouden, wordt voorkomen. In voorkomend geval moet de gebruiksaanwijzing de aandacht van de gebruiker vestigen op manieren waarop de machine of het verwante product niet mag worden gebruikt, maar waarvan de praktijk heeft uitgewezen dat dit wel gebeurt.
d)
Bij ontwerp en bouw van machines of verwante producten moet rekening worden gehouden met de belemmeringen die de bediener ondervindt door een noodzakelijk of voorzienbaar gebruik van persoonlijke beschermingsmiddelen.
e)
Machines en verwante producten moeten zodanig ontworpen en gebouwd zijn dat de gebruiker de veiligheidsfuncties in voorkomend geval kan testen. De machine of het verwante product moet worden geleverd met alle speciale uitrusting en toebehoren en, in voorkomend geval, met een beschrijving van specifieke functionele testprocedures die essentieel zijn om die machine of dat product veilig te kunnen testen, afstellen, onderhouden en gebruiken.
1.1.3. Materialen en producten
De materialen die zijn gebruikt om een machine of een verwant product te bouwen of producten die zijn gebruikt of ontstaan gedurende het gebruik ervan mogen geen gevaar voor de gezondheid of de veiligheid van personen opleveren. Met name bij het gebruik van fluïda moeten machines en verwante producten ontworpen en gebouwd zijn om risico’s als gevolg van vullen, gebruiken, opvangen en afvoeren te voorkomen.
1.1.4. Verlichting
Machines en verwante producten moeten worden geleverd met een ingebouwde, aan de werkzaamheden aangepaste verlichting indien afwezigheid van die ingebouwde verlichting ondanks een normale ruimteverlichting een risico kan inhouden.
Een machine of een verwant product moet zodanig ontworpen en gebouwd zijn dat de verlichting geen hinderlijke schaduwzones, verblinding of gevaarlijke stroboscopische effecten op de bewegende delen veroorzaakt.
Indien bepaalde onderdelen aan de binnenzijde dikwijls moeten worden geïnspecteerd en afgeregeld, moeten zij van een passende verlichting voorzien zijn; dit geldt tevens voor de zones waar afstelling en onderhoud plaatsvinden.
```

### eu-machinery-regulation-2023-1230 p-472c57b10992a9fb2c851595 (context by lk-ed8b2a1c-e5a1-4bd7-9c32-a9c7d1b2000b)

```text
1.1.5. Ontwerp van een machine of een verwant product om het hanteren ervan gemakkelijker te maken
Een machine of een verwant product of elk van de componenten daarvan moet:
a)
veilig kunnen worden gehanteerd en vervoerd;
b)
verpakt of ontworpen zijn om veilig en zonder beschadigingen te kunnen worden opgeslagen.
Bij vervoer van de machine of het verwante product of onderdelen daarvan mogen zich geen plotselinge verplaatsingen kunnen voordoen en mag er geen gevaar ontstaan door gebrek aan stabiliteit, indien de machine of het verwante product of onderdelen daarvan volgens de gebruiksaanwijzing worden gehanteerd.
Wanneer het gewicht, de omvang of de vorm van een machine of een verwant product of de verschillende componenten ervan handmatige verplaatsing onmogelijk maakt, moet ervoor worden gezorgd dat de machine of het verwante product of elk samenstellend deel:
a)
voorzien is van bevestigingspunten voor een hefinrichting, of
b)
zodanig is ontworpen dat dergelijke bevestigingspunten kunnen worden aangebracht, of
c)
een vorm heeft die gemakkelijke bevestiging van standaard hijs- en hefgereedschap mogelijk maakt.
Wanneer een machine of een verwant product of een van de samenstellende delen daarvan met de hand wordt verplaatst, moet deze/dit:
a)
gemakkelijk verplaatsbaar zijn, of
b)
uitgerust zijn om veilig te kunnen worden opgepakt en verplaatst.
Bijzondere voorzieningen moeten worden getroffen voor het hanteren van gereedschappen en/of onderdelen van machines of verwante producten die gevaarlijk zouden kunnen zijn, zelfs als deze een gering gewicht hebben.
```

### eu-machinery-regulation-2023-1230 p-9e61f23d94219650c0ef201f (context by lk-ed8b2a1c-e5a1-4bd7-9c32-a9c7d1b2000b)

```text
Artikel 29
```

### eu-machinery-regulation-2023-1230 p-a366e3d1a9eae9d15beb8f15 (cited by lk-ed8b2a1c-e5a1-4bd7-9c32-a9c7d1b2000b)

```text
Artikel 54, tweede en derde alinea
Bijlage I — Algemene beginselen en punt 1.1.1 (definities)
Bijlage III — deel A (definities) en deel B (algemene beginselen)
Bijlage I, punten 1.1.2 - 1.1.8
Bijlage III, hoofdstuk 1
Bijlage I, afdeling 2
Bijlage III, hoofdstuk 2
Bijlage I, afdeling 3
Bijlage III, hoofdstuk 3
Bijlage I, afdeling 4
Bijlage III, hoofdstuk 4
Bijlage I, afdeling 5
Bijlage III, hoofdstuk 5
Bijlage I, afdeling 6
Bijlage III, hoofdstuk 6
Bijlage II, delen A en B
Bijlage V, delen A en B
Bijlage III
—
Bijlage IV
```

### eu-machinery-regulation-2023-1230 p-2b8d29e68217d2f91f7c9563 (context by lk-ed8b2a1c-e5a1-4bd7-9c32-a9c7d1b2000b)

```text
Bijlage I
Bijlage V
Bijlage II
Bijlage VI
Bijlage XI
Bijlage VII, delen A en B
Bijlage IV, delen A en B
Bijlage VIII, gelezen in samenhang met artikel 12, lid 3, punt a)
Bijlage VI
Bijlage VIII (punt 3), gelezen in samenhang met artikel 12, lid 3, punt b)
Bijlage VIII
Bijlage IX
Bijlage VII
Bijlage X
Bijlage IX
Bijlage XI
```

### eu-machinery-directive-2006-42 p-cc9062a57d4296dfcdbbcbec (context by lk-f03b241a-e25a-4b13-8c40-8df9b31c0010)

```text
Artikel 16
CE-markering
1.
De CE-markering van overeenstemming bestaat uit de letters „CE” overeenkomstig het in bijlage III opgenomen model.
2.
De CE-markering wordt zichtbaar, leesbaar en onuitwisbaar op de machine aangebracht overeenkomstig bijlage III.
3.
Op machines mogen geen merktekens, tekens of opschriften worden aangebracht die derden kunnen misleiden omtrent de betekenis of de grafische vorm, of beide, van de CE-markering. Op de machines mogen wel andere merktekens worden aangebracht, mits dit niet ten koste gaat van de zichtbaarheid, de leesbaarheid en de betekenis van de CE-markering.
```

### eu-machinery-directive-2006-42 p-375855448035a9765232865d (cited by lk-f03b241a-e25a-4b13-8c40-8df9b31c0010)

```text
Artikel 17
Niet-conforme markering
1.
De lidstaten beschouwen als een niet-conforme markering:
a)
het aanbrengen van de CE-markering uit hoofde van deze richtlijn op producten waarop deze richtlijn geen betrekking heeft,
b)
het ontbreken van de CE-markering en/of het ontbreken van de EG-verklaring van overeenstemming bij een machine,
c)
het aanbrengen op een machine van een ander merkteken dan de CE-markering dat krachtens artikel 16, lid 3, verboden is.
2.
Wanneer een lidstaat een niet-conforme markering vaststelt, is de fabrikant of diens gemachtigde verplicht het product weer met de betreffende bepalingen van deze richtlijn in overeenstemming te brengen en de inbreuk overeenkomstig de door de lidstaat vastgestelde voorwaarden te doen beëindigen.
3.
Indien het gebrek aan overeenstemming blijft bestaan, treft de lidstaat de nodige maatregelen om het in de handel brengen van het betrokken product te beperken of te verbieden dan wel zeker te stellen dat dit uit de handel wordt genomen, volgens de procedure van artikel 11.
```

### eu-machinery-directive-2006-42 p-7fe620f9391f7db728309a22 (context by lk-f03b241a-e25a-4b13-8c40-8df9b31c0010)

```text
Artikel 18
Vertrouwelijkheid
1.
Onverminderd de bestaande nationale bepalingen en gebruiken op het gebied van geheimhouding, waarborgen de lidstaten dat alle bij de toepassing van deze richtlijn betrokken partijen en personen verplicht worden het vertrouwelijke karakter in acht te nemen van de bij de uitvoering van hun taak verkregen informatie. Met name industriële, beroeps- en bedrijfsgeheimen worden vertrouwelijk behandeld, behalve indien de bekendmaking ervan noodzakelijk is om de veiligheid en gezondheid van personen te beschermen.
2.
Het in de eerste alinea bepaalde laat de verplichtingen van de lidstaten en de aangemelde instanties ten aanzien van de onderlinge uitwisseling van informatie en de verspreiding van waarschuwingen onverlet.
3.
De beslissingen die de lidstaten en de Commissie overeenkomstig de artikelen 9 en 11 nemen, moeten openbaar worden gemaakt.
```

### eu-machinery-regulation-2023-1230 p-6fdaa67522963d989daa52d6 (context by lk-f03b241a-e25a-4b13-8c40-8df9b31c0010)

```text
Artikel 45
Conforme binnen het toepassingsgebied van deze verordening vallende producten die een risico opleveren
1.
Wanneer een lidstaat na uitvoering van een evaluatie overeenkomstig artikel 43, lid 1, vaststelt dat een binnen het toepassingsgebied van deze verordening vallend product voldoet aan de essentiële gezondheids- en veiligheidseisen van bijlage III, maar toch een risico oplevert voor de gezondheid en veiligheid van personen en indien passend huisdieren of eigendommen, alsook in voorkomend geval voor het milieu, verlangt die lidstaat van de desbetreffende marktdeelnemer dat deze alle passende maatregelen neemt om ervoor te zorgen dat het product dat risico niet meer oplevert wanneer het in de handel wordt gebracht of dat dat product binnen een redelijke termijn die evenredig is met de aard van het risico uit de handel wordt genomen of wordt teruggeroepen.
2.
De marktdeelnemer zorgt ervoor dat in de hele Unie alle passende corrigerende maatregelen worden getroffen met betrekking tot alle binnen het toepassingsgebied van deze verordening vallende betrokken producten die deze marktdeelnemer op de markt heeft aangeboden.
3.
De lidstaat stelt de Commissie en de andere lidstaten onmiddellijk in kennis van het product dat een risico oplevert, als bedoeld in lid 1. Die informatie omvat alle bekende bijzonderheden, met name de gegevens die nodig zijn om het betrokken product te identificeren en om de oorsprong en de toeleveringsketen van dat product, de aard van het risico en de aard en de duur van de genomen nationale maatregelen vast te stellen.
4.
De Commissie treedt onverwijld in overleg met de lidstaten en de betrokken marktdeelnemer of marktdeelnemers, en beoordeelt de genomen nationale maatregelen.
Op grond van de resultaten van die evaluatie stelt de Commissie een uitvoeringshandeling vast in de vorm van een besluit waarin wordt bepaald of de nationale maatregel al dan niet gerechtvaardigd is en waarin zo nodig passende maatregelen worden gelast.
Die uitvoeringshandeling wordt volgens de in artikel 48, lid 3, bedoelde onderzoeksprocedure vastgesteld.
Om naar behoren gemotiveerde dwingende redenen van urgentie die verband houden met de bescherming van de gezondheid en veiligheid van personen stelt de Commissie volgens de in artikel 48, lid 4, bedoelde procedure een onmiddellijk toepasselijke uitvoeringshandeling vast.
5.
De Commissie richt haar beschikking tot alle lidstaten en brengt de lidstaten en de betrokken marktdeelnemer of marktdeelnemers er onmiddellijk van op de hoogte.
```

### eu-machinery-regulation-2023-1230 p-fbbc015e0d06366fa4049bf4 (cited by lk-f03b241a-e25a-4b13-8c40-8df9b31c0010)

```text
Artikel 46
Formele niet-conformiteit
1.
Onverminderd artikel 43 verlangt een lidstaat, indien hij met betrekking tot een machine of een verwant product een van de volgende feiten vaststelt, van de betrokken marktdeelnemer dat deze een einde maakt aan de niet-conformiteit:
a)
de CE-markering is in strijd met artikel 30 van Verordening (EG) nr. 765/2008 of met artikel 24 van de onderhavige verordening aangebracht;
b)
de CE-markering is niet aangebracht;
c)
het identificatienummer van de aangemelde instantie die is betrokken bij de productiecontrolefase is niet volgens de voorschriften van artikel 24, lid 3, aangebracht of is niet aangebracht;
d)
de EU-conformiteitsverklaring is niet of niet correct opgesteld;
e)
de technische documentatie is niet beschikbaar of is onvolledig;
f)
de gegevens als bedoeld in artikel 10, lid 6, of artikel 13, lid 3, ontbreken, zijn onjuist of zijn onvolledig;
g)
er wordt niet voldaan aan een ander administratief voorschrift van artikel 10 of artikel 13.
2.
Onverminderd artikel 43 verlangt een lidstaat, indien hij met betrekking tot een niet voltooide machine een van de volgende feiten vaststelt, van de betrokken marktdeelnemer dat deze een einde maakt aan de niet-conformiteit:
```

### eu-machinery-regulation-2023-1230 p-dcd57fda0ce99ede2c6a67cb (context by lk-f03b241a-e25a-4b13-8c40-8df9b31c0010)

```text
a)
de EU-inbouwverklaring is niet of niet correct opgesteld;
b)
de technische documentatie is niet beschikbaar of is onvolledig;
c)
de gegevens als bedoeld in artikel 11, lid 5, of artikel 14, lid 3, ontbreken, zijn onjuist of zijn onvolledig;
d)
er wordt niet voldaan aan een ander administratief voorschrift van artikel 11 of artikel 14.
3.
Wanneer de in de leden 1 en 2 bedoelde niet-conformiteit voortduurt, neemt de betrokken lidstaat alle passende maatregelen om het op de markt aanbieden van het betrokken binnen het toepassingsgebied van deze verordening vallende product te beperken of te verbieden, of het product terug te roepen of uit de handel te nemen.
HOOFDSTUK VII
GEDELEGEERDE BEVOEGDHEDEN EN COMITÉPROCEDURE
```

### eu-machinery-regulation-2023-1230 p-c5b5724094fffadab9d172e2 (context by lk-f03b241a-e25a-4b13-8c40-8df9b31c0010)

```text
Artikel 16
Artikelen 23 en 24
```

### eu-machinery-regulation-2023-1230 p-90a03020e0cae2d720518f54 (cited by lk-f03b241a-e25a-4b13-8c40-8df9b31c0010)

```text
Artikel 17
```

### eu-machinery-regulation-2023-1230 p-49d355b8954d53e9adcf0165 (cited by lk-f03b241a-e25a-4b13-8c40-8df9b31c0010)

```text
Artikel 46
```

### eu-machinery-regulation-2023-1230 p-f8fd90e1f877ca4733d79c86 (context by lk-f03b241a-e25a-4b13-8c40-8df9b31c0010)

```text
Artikel 18
```

### eu-machinery-directive-2006-42 p-1a7a32eed2e834f69fb9d999 (context by lk-f187c2e6-0c9d-4ad2-91b5-ade8b4e1000d)

```text
Wanneer er meer dan één bedieningspost is, moet het besturingssysteem zodanig zijn ontworpen dat bij gebruik van één van de posten het gebruik van de overige posten onmogelijk wordt, met uitzondering van stopinrichtingen en noodstops.
Wanneer een machine twee of meer bedienersposten heeft, moet iedere post voorzien zijn van alle noodzakelijke bedieningsorganen, zonder dat de bedieners elkaar hinderen of in een gevaarlijke situatie brengen.
1.2.3. In werking stellen
Het in werking stellen van een machine mag alleen kunnen geschieden door een opzettelijk verrichte handeling met een hiervoor bestemd bedieningsorgaan.
Dezelfde eis geldt wanneer:
—
de machine opnieuw in werking wordt gesteld na een stilstand, ongeacht de oorzaak daarvan;
—
een belangrijke wijziging in de bedrijfsomstandigheden wordt bewerkstelligd.
Voorzover dit niet tot een gevaarlijke situatie leidt, mag het opnieuw in werking stellen of het wijzigen van de bedrijfsomstandigheden geschieden door een opzettelijk verrichte handeling met een ander orgaan dan het hiervoor bestemde bedieningsorgaan.
Bij machines die werken in automatische modus mag het in werking stellen, het opnieuw in werking stellen na een stilstand of het wijzigen van de bedrijfsomstandigheden, zonder ingreep kunnen plaatsvinden als dit geen gevaarlijke situatie oplevert.
Wanneer een machine door meer dan één bedieningsorgaan in werking kan worden gesteld, en de bedieners elkaar daardoor in gevaar kunnen brengen, moeten aanvullende inrichtingen worden aangebracht om dit risico uit te sluiten. Wanneer het om veiligheidsredenen nodig is de machine volgens een specifieke volgorde in werking te stellen en/of stop te zetten, moeten er inrichtingen zijn die waarborgen dat deze handelingen in de correcte volgorde worden uitgevoerd.
1.2.4. Stopzetting
1.2.4.1. Normale stopzetting
Een machine moet zijn voorzien van een bedieningsorgaan waarmee zij op veilige wijze volledig kan worden stopgezet.
Elke bedienerspost moet zijn voorzien van een bedieningsorgaan waarmee, naar gelang van de bestaande gevaren, hetzij alle functies van de machine, hetzij een aantal daarvan kunnen worden stilgelegd, zodat de machine in veilige toestand wordt gebracht.
De stopopdracht aan de machine moet voorrang hebben op opdrachten voor het in werking stellen.
Wanneer de machine of de gevaarlijke functies ervan tot stilstand zijn gekomen, moet de energievoorziening van de betrokken aandrijvingen worden onderbroken.
1.2.4.2. Operationele stop
Wanneer om operationele redenen een stopopdracht de energievoorziening van de aandrijvingen niet onderbreekt, dient de stoptoestand bewaakt en gehandhaafd te worden.
```

### eu-machinery-directive-2006-42 p-0fa5409a5c27eec422a932dc (cited by lk-f187c2e6-0c9d-4ad2-91b5-ade8b4e1000d)

```text
1.2.4.3. Noodstop
Een machine moet zijn voorzien van één of meer noodstopinrichtingen waarmee reële of dreigende gevaarlijke situaties kunnen worden afgewend.
Dit geldt niet voor:
—
machines waarbij het risico niet verminderd zou worden door de noodstopinrichting, hetzij omdat deze de normale tijd waarbinnen de machine stopt niet vermindert, hetzij omdat deze het niet mogelijk maakt de in verband met het risico vereiste bijzondere maatregelen te nemen,
—
met de hand vastgehouden en/of met de hand geleide draagbare machines.
De inrichting moet:
—
duidelijk herkenbare, goed zichtbare en snel bereikbare bedieningsorganen hebben,
—
stopzetting van een gevaarlijk proces binnen de kortst mogelijke tijd bewerkstelligen zonder extra risico's te scheppen,
—
indien nodig, bepaalde veiligheidsbewegingen in gang zetten of mogelijk maken dat deze in gang worden gezet.
Wanneer de werking van de noodstopinrichting wordt beëindigd nadat een stopbevel is gegeven, moet het stopbevel door inschakeling van de noodstopinrichting gehandhaafd blijven totdat deze wordt opgeheven; inschakeling van de inrichting zonder dat deze een stopbevel genereert, mag niet mogelijk zijn. Het uitschakelen van de inrichting mag alleen door een passende handeling kunnen geschieden en mag de machine niet in werking stellen, maar mag alleen het opnieuw in werking stellen mogelijk maken.
De noodstopfunctie moet te allen tijde beschikbaar en operationeel zijn, ongeacht de bedrijfsmodus.
Noodstopinrichtingen dienen ter ondersteuning van andere veiligheidsmaatregelen, niet ter vervanging ervan.
1.2.4.4. Complexe machines
Machines of machinedelen die zijn ontworpen om in combinatie te functioneren, moeten zodanig zijn ontworpen en gebouwd dat de stopinrichtingen — met inbegrip van de noodstopinrichtingen — niet alleen de machine, maar tevens alle daarmee verbonden installaties kunnen stopzetten, indien het blijven functioneren daarvan gevaar kan opleveren.
1.2.5. Keuze van de bedienings- of bedrijfsmodus
```

### eu-machinery-regulation-2023-1230 p-f1cf743e40b136bc2d0e9af5 (context by lk-f187c2e6-0c9d-4ad2-91b5-ade8b4e1000d)

```text
d)
buiten de gevarenzones geplaatst zijn, behalve wanneer dit voor bepaalde bedieningsorganen, zoals noodstoporganen of hangende bedieningsstations, nodig is;
e)
zodanig geplaatst zijn dat hun bediening geen extra risico met zich meebrengt:
f)
zodanig zijn ontworpen of beveiligd dat het beoogde effect, indien dat gevaar kan opleveren, uitsluitend door een opzettelijke handeling kan plaatsvinden;
g)
zodanig zijn vervaardigd dat zij de voorzienbare krachten kunnen weerstaan, waarbij bijzondere aandacht wordt geschonken aan de noodstopvoorzieningen, die sterk belast kunnen worden.
Als een bedieningsorgaan zodanig is ontworpen en gebouwd dat er verschillende handelingen mee kunnen worden verricht, dat wil zeggen dat de werking ervan niet eenduidig is, moet duidelijk worden aangegeven welke handeling is gekozen en moet deze keuze zo nodig worden bevestigd.
De bedieningsorganen moeten zodanig zijn uitgevoerd dat, rekening houdend met de ergonomische beginselen, de opstelling, het bereik en de bedieningsweerstand verenigbaar zijn met de te verrichten handeling.
De machines of verwante producten moeten zijn voorzien van signalerings- en aanwijsinrichtingen die noodzakelijk zijn voor een veilige werking. De bediener moet deze signalen en aanwijzingen vanaf de bedieningspost kunnen lezen.
De bediener moet zich er vanaf iedere bedieningspost van kunnen vergewissen dat er zich geen personen in de gevarenzones bevinden of het bedieningssysteem moet zodanig zijn ontworpen en uitgevoerd dat het inschakelen van de machine wordt verhinderd zolang er zich iemand in de gevarenzone bevindt.
Wanneer geen van deze mogelijkheden kan worden toegepast, moet vóór het inschakelen van de machine of het verwante product een geluids- en/of lichtsignaal worden gegeven. Blootgestelde personen moeten voldoende tijd hebben om de gevarenzone te verlaten of het inschakelen van de machine te verhinderen.
Zo nodig moeten voorzieningen worden getroffen om zeker te stellen dat de machine of het verwante product uitsluitend vanaf bedieningsposten in een of meer vooraf bepaalde zones of plaatsen kan worden bediend.
Wanneer er meer dan één bedieningspost is, moet het besturingssysteem zodanig zijn ontworpen dat bij gebruik van één van de posten het gebruik van de overige posten onmogelijk wordt, met uitzondering van stopinrichtingen en noodstops.
Wanneer de machine of het verwante product twee of meer bedienersposten heeft, moet iedere post voorzien zijn van alle noodzakelijke bedieningsorganen, zonder dat de bedieners elkaar hinderen of in een gevaarlijke situatie brengen.
1.2.3. In werking stellen
Het in werking stellen van de machine of het verwante product mag alleen geschieden door een opzettelijk verrichte handeling met een hiervoor bestemd bedieningsorgaan.
Dezelfde eis geldt wanneer:
a)
```

### eu-machinery-regulation-2023-1230 p-fc53959bd4cf97f1a57c02f1 (cited by lk-f187c2e6-0c9d-4ad2-91b5-ade8b4e1000d)

```text
de machine of het verwante product opnieuw in werking wordt gesteld na een stilstand, ongeacht de oorzaak daarvan;
b)
een belangrijke wijziging in de bedrijfsomstandigheden wordt bewerkstelligd.
Voor zover dit niet tot een gevaarlijke situatie leidt, mag het opnieuw in werking stellen van de machine of het verwante product of het wijzigen van de bedrijfsomstandigheden geschieden door een opzettelijk verrichte handeling met een ander orgaan dan het hiervoor bestemde bedieningsorgaan.
Bij machines of verwante producten die werken in automatische modus mag het in werking stellen, het opnieuw in werking stellen na een stilstand of het wijzigen van de bedrijfsomstandigheden, zonder interventie kunnen plaatsvinden als dit geen gevaarlijke situatie oplevert.
Wanneer de machine of het verwante product door meer dan één bedieningsorgaan in werking kan worden gesteld en de bedieners elkaar daardoor in gevaar kunnen brengen, moeten aanvullende inrichtingen worden aangebracht om dit risico uit te sluiten. Wanneer het om veiligheidsredenen nodig is de machine of het verwante product volgens een specifieke volgorde in werking te stellen en/of stop te zetten, moeten er inrichtingen zijn die waarborgen dat deze handelingen in de correcte volgorde worden uitgevoerd.
1.2.4. Stopzetting
1.2.4.1. Normale stopzetting
Machines en verwante producten moeten voorzien zijn van een bedieningsorgaan waarmee zij op veilige wijze volledig kunnen worden stopgezet.
Elke werkplek moet voorzien zijn van een bedieningsorgaan waarmee, naargelang van de bestaande gevaren, hetzij alle functies van de machine of het verwante product, hetzij een aantal daarvan kunnen worden stilgelegd, zodat de machine of het verwante product in veilige toestand wordt gebracht.
De stopopdracht aan de machine of het verwante product moet voorrang hebben op startopdrachten.
Wanneer de machine of het verwante product of de gevaarlijke functies ervan tot stilstand zijn gekomen, moet de energievoorziening van de betrokken aandrijvingen worden onderbroken.
1.2.4.2. Operationele stopzetting
Indien om operationele redenen een stopopdracht moet worden gegeven die de energievoorziening van de aandrijvingen niet onderbreekt, moet de stoptoestand worden bewaakt en gehandhaafd.
1.2.4.3. Noodstop
Machines en verwante producten moeten voorzien zijn van een of meer noodstopvoorzieningen waarmee reële of dreigende gevaarlijke situaties kunnen worden afgewend.
Dit geldt niet voor:
a)
machines en verwante producten waarbij het risico niet verminderd zou worden door de noodstopvoorziening, hetzij omdat deze de normale tijd waarbinnen het machineproduct stopt, niet vermindert, hetzij omdat deze het niet mogelijk maakt de bijzondere maatregelen te nemen die het risico vereist;
b)
```

### eu-machinery-regulation-2023-1230 p-8c2baed394c540d0c3698fd5 (cited by lk-f187c2e6-0c9d-4ad2-91b5-ade8b4e1000d)

```text
draagbare machines en verwante producten die met de hand worden vastgehouden of met de hand worden geleid.
De voorziening moet:
a)
duidelijk herkenbare, goed zichtbare en snel bereikbare bedieningsorganen hebben;
b)
stopzetting van een gevaarlijk proces binnen de kortst mogelijke tijd bewerkstelligen zonder aanvullende risico’s te scheppen;
c)
indien nodig, bepaalde veiligheidsbewegingen in gang zetten of ervoor zorgen dat deze in gang kunnen worden gezet.
Wanneer de werking van de noodstopvoorziening wordt beëindigd nadat een stopopdracht is gegeven, moet de opdracht door inschakeling van de noodstopvoorziening gehandhaafd blijven totdat deze specifiek wordt opgeheven; de voorziening mag niet kunnen worden ingeschakeld zonder een stopopdracht te genereren; de voorziening mag alleen met een passende handeling kunnen worden uitgeschakeld en het uitschakelen mag de machine of het verwante product niet herstarten, maar mag het herstarten ervan alleen mogelijk maken.
De noodstopfunctie moet te allen tijde beschikbaar zijn en operationeel zijn, ongeacht de bedrijfsmodus.
Noodstopvoorzieningen dienen ter ondersteuning van andere veiligheidsmaatregelen, niet ter vervanging ervan.
1.2.4.4. Samenstel van machines en verwante producten
In het geval van machines of verwante producten of onderdelen van machines of verwante producten die ontworpen zijn om samen te functioneren, moeten de machines zodanig zijn ontworpen en gebouwd dat de stopvoorzieningen, met inbegrip van de noodstopvoorzieningen, niet alleen de machines en verwante producten, maar tevens alle daarmee verbonden installaties kunnen stopzetten, indien het blijven werken daarvan een gevaar kan vormen.
1.2.5. Keuze van de bedienings- of bedrijfsmodus
De gekozen bedienings- of bedrijfsmodus moet voorrang hebben op alle andere bedienings- of bedrijfsmodi, met uitzondering van de noodstopvoorziening.
Indien machines of verwante producten zijn ontworpen en gebouwd om gebruikt te worden volgens verschillende bedienings- of bedrijfsmodi die verschillende beschermingsmaatregelen en/of werkwijzen vereisen, moeten zij zijn voorzien van een functiekeuzeschakelaar die in elke stand kan worden vergrendeld. Elke positie van de functiekeuzeschakelaar moet duidelijk herkenbaar zijn en mag slechts met één bedienings- of bedrijfsmodus verbonden zijn.
Om het gebruik van bepaalde functies van machines of verwante producten tot bepaalde categorieën bedieners te beperken, mag de keuzeschakelaar door andere keuzemethoden worden vervangen.
Indien machines of verwante producten voor bepaalde handelingen moeten kunnen functioneren met een verplaatste of verwijderde afscherming en/of een uitgeschakelde beveiligingsinrichting, moet de functiekeuzeschakelaar voor de bedienings- of bedrijfsmodus tegelijkertijd:
a)
alle andere bedienings- en bedrijfsmodi uitschakelen;
```

### eu-machinery-directive-2006-42 p-aaf5961641093c7dc6fe1966 (context by lk-f8e23c19-a6c2-48f1-9bd3-d1e7a3b20009)

```text
—
zodanig zijn ontworpen dat dergelijke bevestigingspunten kunnen worden aangebracht, of
—
een vorm hebben die gemakkelijke bevestiging van standaard hijs- en hefgereedschap mogelijk maakt.
Wanneer de machine of een van de samenstellende delen daarvan met de hand wordt verplaatst, moeten deze:
—
hetzij gemakkelijk verplaatsbaar zijn,
—
hetzij uitgerust om veilig te kunnen worden opgepakt en verplaatst.
Bijzondere voorzieningen moeten worden getroffen voor het hanteren van gereedschappen en/of onderdelen van machines die gevaarlijk zouden kunnen zijn, zelfs als deze een gering gewicht hebben.
1.1.6. Ergonomie
Onder de beoogde gebruiksomstandigheden moeten hinder, vermoeidheid en fysieke en psychische belasting waarmee de bediener wordt geconfronteerd tot het minimum beperkt blijven, met inachtneming van ergonomische beginselen zoals:
—
het rekening houden met de verscheidenheid aan fysieke afmetingen, kracht en uithoudingsvermogen van de bedieners,
—
het voorhanden zijn van voldoende ruimte opdat de bediener zijn lichaamsdelen vrijelijk kan bewegen,
—
het vermijden dat de machine het werktempo bepaalt,
—
het vermijden dat langdurige concentratie is vereist,
```

### eu-machinery-directive-2006-42 p-5da66a28f104979cea5df6aa (cited by lk-f8e23c19-a6c2-48f1-9bd3-d1e7a3b20009)

```text
—
het aanpassen van het raakvlak tussen mens en machine op de te voorziene eigenschappen van de bedieners.
1.1.7. Bedienerspost
De bedienerspost moet zo zijn ontworpen en gebouwd dat ieder risico door uitlaatgassen en/of zuurstofgebrek wordt vermeden.
Indien de machine bedoeld is om te worden gebruikt in een gevaarlijke omgeving die risico's voor de gezondheid of de veiligheid van de bediener vertoont, dan wel indien de machine zelf een gevaarlijke omgeving creëert, moet er met passende middelen voor worden gezorgd dat de bediener in goede arbeidsomstandigheden werkt en beschermd is tegen alle voorzienbare gevaren.
In voorkomend geval, moet de werkplek van een deugdelijke cabine zijn voorzien, die zo moet zijn ontworpen, gebouwd en/of uitgerust dat aan de bovengenoemde eisen wordt voldaan. De uitgang moet een snelle ontruiming mogelijk maken. Bovendien moet, in voorkomend geval, een nooduitgang worden voorzien in een andere richting dan de gewone uitgang.
1.1.8. Zitplaats
In voorkomend geval en wanneer de arbeidsomstandigheden dit toelaten, moeten de bedieningsposten die een integrerend deel van de machine uitmaken, zo ontworpen zijn dat zitplaatsen kunnen worden geïnstalleerd.
Indien het de bedoeling is dat de bediener tijdens het werk zit en indien de bedieningspost een integrerend deel van de machine uitmaakt, moet op de machine een zitplaats zijn aangebracht.
De zitplaats voor de bediener moet hem de mogelijkheid bieden een stabiele positie te behouden. Bovendien moeten de zitplaats en de afstand tussen de zitplaats en de bedieningsorganen kunnen worden aangepast aan de bediener.
Als de machine aan trillingen onderhevig is, moet de zitplaats zodanig zijn ontworpen en gebouwd dat het doorgeven van trillingen aan de bediener zoveel als redelijkerwijs mogelijk is, wordt beperkt. De verankering van de zitplaats moet tegen alle mogelijke belastingen bestand zijn. Indien zich onder de voeten van de bediener geen vloer bevindt, moet deze kunnen gebruikmaken van voetsteunen met een stroeve bekleding.
1.2. BESTURINGSSYSTEMEN
1.2.1. Veiligheid en betrouwbaarheid van de besturingssystemen
De besturingssystemen moeten zodanig ontworpen en gebouwd zijn dat er geen gevaarlijke situaties ontstaan. Meer bepaald moeten zij zodanig ontworpen en gebouwd zijn dat:
—
zij bestand zijn tegen de normale bedrijfsbelasting en tegen invloeden van buitenaf,
—
een storing in de apparatuur of de programmatuur van het besturingssysteem niet tot een gevaarlijke situatie leidt,
—
fouten in de besturingslogica niet tot een gevaarlijke situatie leiden,
```

### eu-machinery-directive-2006-42 p-9b34c4e51d6670b2128d3835 (cited by lk-f8e23c19-a6c2-48f1-9bd3-d1e7a3b20009)

```text
—
redelijkerwijs voorzienbare menselijke fouten gedurende de werking niet tot een gevaarlijke situatie leiden.
Bijzondere aandacht moet worden besteed aan de volgende punten:
—
de machine mag zich niet onverwacht in werking stellen,
—
de parameters van de machine mogen niet op een ongecontroleerde wijze veranderen wanneer dit tot gevaarlijke situaties kan leiden,
—
het stopzetten van de machine mag niet worden verhinderd indien de opdracht tot stopzetten reeds is gegeven,
—
geen enkel bewegend deel van de machine of geen enkel door de machine vastgehouden stuk mag vallen of worden uitgeworpen,
—
het automatisch of manueel stopzetten van enig bewegend deel mag niet worden gehinderd,
—
de beschermingsinrichtingen moeten volkomen functioneel blijven dan wel een opdracht tot stopzetten geven,
—
de veiligheidsgerelateerde elementen van het besturingssysteem moeten op een coherente wijze gelden voor een samenstel van machines en/of niet voltooide machines.
Bij draadloze bediening wordt de machine automatisch stopgezet wanneer er geen correcte besturingssignalen worden ontvangen; dit is ook het geval wanneer de communicatie is weggevallen.
1.2.2. Bedieningsorganen
De bedieningsorganen moeten:
```

### eu-machinery-directive-2006-42 p-0e7ae0c0332a0d8cab440d8a (context by lk-f8e23c19-a6c2-48f1-9bd3-d1e7a3b20009)

```text
—
duidelijk zichtbaar en herkenbaar zijn en, waar nodig, voorzien zijn van pictogrammen,
—
zodanig zijn geplaatst dat de bediening veilig, zonder aarzeling of tijdverlies en zonder misverstand kan geschieden,
—
zodanig zijn ontworpen dat er een logisch verband bestaat tussen de beweging van het bedieningsorgaan en het bewerkstelligde effect,
—
buiten de gevarenzones geplaatst zijn, behalve wanneer dit voor bepaalde bedieningsorganen, zoals noodstoporganen of hangende bedieningsstations, nodig is,
—
zodanig geplaatst zijn dat hun bediening geen extra risico met zich meebrengt,
—
zodanig zijn ontworpen of beveiligd dat het beoogde effect, indien dat gevaar kan opleveren, uitsluitend door een opzettelijke handeling kan plaatsvinden,
—
zodanig zijn vervaardigd dat zij aan de voorzienbare krachten kunnen weerstaan. Bijzondere aandacht moet worden geschonken aan de noodstopvoorzieningen, die sterk belast kunnen worden.
Als een bedieningsorgaan zodanig is ontworpen en gebouwd dat er verschillende handelingen mee kunnen worden verricht, dat wil zeggen dat de werking ervan niet eenduidig is, moet duidelijk worden aangegeven welke handeling is gekozen en moet deze keuze zo nodig worden bevestigd.
De bedieningsorganen moeten zodanig zijn uitgevoerd dat, rekening houdend met de ergonomische beginselen, de opstelling, het bereik en de bedieningsweerstand verenigbaar zijn met de te verrichten handeling.
De machine moet zijn voorzien van signalerings- en aanwijsinrichtingen die noodzakelijk zijn voor een veilige werking. De bediener moet deze signalen en aanwijzingen vanaf de bedieningspost kunnen waarnemen.
De bediener moet zich er vanaf iedere bedieningspost van kunnen vergewissen dat er zich geen personen in de gevarenzones bevinden of het bedieningssysteem moet zodanig zijn ontworpen en uitgevoerd dat het inschakelen van de machine wordt verhinderd zolang er zich iemand in de gevarenzone bevindt.
Wanneer geen van deze mogelijkheden kan worden toegepast, moet voor het inschakelen van de machine een geluids- en/of lichtsignaal worden gegeven. Blootgestelde personen moeten voldoende tijd hebben om de gevarenzone te verlaten of het inschakelen van de machine te verhinderen.
Zo nodig moeten voorzieningen worden getroffen om zeker te stellen dat de machine uitsluitend vanaf bedieningsposten in een of meer vooraf bepaalde zones of plaatsen kan worden bediend.
```

### eu-machinery-regulation-2023-1230 p-39e0b7597e182e4ff0923847 (context by lk-f8e23c19-a6c2-48f1-9bd3-d1e7a3b20009)

```text
1.1.6. Ergonomie
Onder de beoogde gebruiksomstandigheden moeten de hinder, vermoeidheid en fysieke en psychische belasting waarmee de bediener wordt geconfronteerd, worden weggenomen of tot een minimum worden beperkt, met inachtneming van ten minste de volgende ergonomische beginselen:
a)
het rekening houden met de verscheidenheid aan fysieke afmetingen, kracht en uithoudingsvermogen van de bedieners;
b)
het vermijden van de noodzakelijkheid van veeleisende werkhoudingen of bewegingen en van krachtinspanningen die de capaciteit van de bediener te boven gaan;
c)
het voorhanden zijn van voldoende ruimte opdat de bediener zijn lichaamsdelen vrijelijk kan bewegen;
d)
het vermijden dat de machine het werktempo bepaalt;
e)
het vermijden dat langdurige concentratie is vereist;
f)
het aanpassen van het raakvlak tussen mens en machine op de te voorziene eigenschappen van de bedieners, ook met betrekking tot een machine of een verwant product met voorzien volledig of gedeeltelijk zelfontwikkelend gedrag of voorziene volledig of gedeeltelijk zelfontwikkelende logica die/dat is ontworpen om met verschillende niveaus van autonomie te werken;
g)
waar relevant, het aanpassen van een machine of een verwant product met voorzien volledig of gedeeltelijk zelfontwikkelend gedrag of voorziene volledig of gedeeltelijk zelfontwikkelende logica die/dat is ontworpen om met verschillende niveaus van autonomie te werken om adequaat en passend te reageren op mensen (bijvoorbeeld verbaal via woorden en non-verbaal door middel van gebaren, gezichtsuitdrukkingen of lichaamsbewegingen) en om haar of zijn geplande handelingen (bijvoorbeeld wat de machine of het verwant product gaat doen en waarom) op begrijpelijke wijze aan de bedieners mee te delen.
1.1.7. Bedienerspost
De bedienerspost moet zodanig ontworpen en gebouwd zijn dat ieder risico door uitlaatgassen of zuurstofgebrek wordt vermeden.
Indien de machine of het verwante product bedoeld is om te worden gebruikt in een gevaarlijke omgeving die risico’s voor de gezondheid of de veiligheid van de bediener vertoont, dan wel indien de machine of het verwante product zelf een gevaarlijke omgeving creëert, moet er met passende middelen voor worden gezorgd dat de bediener in goede arbeidsomstandigheden werkt en beschermd is tegen alle voorzienbare gevaren.
In voorkomend geval moet de werkplek van een deugdelijke cabine zijn voorzien, die zo moet zijn ontworpen, gebouwd of uitgerust dat aan de bovengenoemde eisen wordt voldaan. De uitgang moet een snelle ontruiming mogelijk maken. Bovendien moet, in voorkomend geval, een nooduitgang worden voorzien in een andere richting dan de gewone uitgang.
```

### eu-machinery-regulation-2023-1230 p-9e139bcc71681255357b6a11 (cited by lk-f8e23c19-a6c2-48f1-9bd3-d1e7a3b20009)

```text
1.1.8. Zitplaatsen
In voorkomend geval en wanneer de arbeidsomstandigheden dit toelaten, moeten de bedieningsposten die een integrerend deel van de machine of het verwante product uitmaken, zo ontworpen zijn dat zitplaatsen kunnen worden geïnstalleerd.
Indien het de bedoeling is dat de bediener tijdens het werk zit en indien de bedieningspost een integrerend deel van de machine of het verwante product uitmaakt, moet op de machine of het verwante product een zitplaats zijn aangebracht.
De zitplaats moet de bediener de mogelijkheid bieden een stabiele positie te behouden. Bovendien moeten de zitplaats en de afstand tussen de zitplaats en de bedieningsorganen kunnen worden aangepast aan de bediener.
Als de machine of het verwante product aan trillingen onderhevig is, moet de zitplaats zodanig zijn ontworpen en gebouwd dat het doorgeven van trillingen aan de bediener zoveel als redelijkerwijs mogelijk is, wordt beperkt. De verankering van de zitplaats moet tegen alle mogelijke belastingen bestand zijn. Indien zich onder de voeten van de bediener geen vloer bevindt, moet deze kunnen gebruikmaken van voetsteunen met een antislip-bekleding.
1.1.9. Bescherming tegen corruptie
De machine of het verwante product moet zodanig ontworpen en gebouwd zijn dat de verbinding ervan met een ander apparaat, via een functie van het aangesloten apparaat zelf of via een apparaat op afstand dat communiceert met de machine of het verwante product, niet tot een gevaarlijke situatie leidt.
Een hardwarecomponent die een signaal of gegevens uitzendt die relevant zijn voor aansluiting op of toegang tot software die van essentieel belang is voor de overeenstemming van de machine of het verwante product met de relevante essentiële veiligheids- en gezondheidseisen, moet zodanig ontworpen zijn dat deze afdoende beschermd is tegen al dan niet opzettelijke corruptie. De machine of het verwante product moet bewijzen verzamelen van al dan niet rechtmatige ingrepen in de bovenvermelde hardwarecomponent indien deze relevant zijn voor de aansluiting op of de toegang tot software die van essentieel belang is voor de overeenstemming van de machine of het verwante product.
Software en gegevens die van cruciaal belang zijn voor de overeenstemming van de machine of het verwante product met de relevante essentiële gezondheids- en veiligheidseisen, moeten als zodanig herkenbaar zijn en afdoende beveiligd worden tegen al dan niet opzettelijke corruptie.
De machine of het verwante product moet de in zich geïnstalleerde software die nodig is om veilig te functioneren identificeren en deze informatie te allen tijde in een gemakkelijk toegankelijke vorm kunnen verstrekken.
De machine of het verwante product moet bewijzen van al dan niet rechtmatige ingrepen in en wijzigingen van de in de machine of het verwante product of een configuratie ervan geïnstalleerde software verzamelen.
1.2. Besturingssystemen
1.2.1. Veiligheid en betrouwbaarheid van de besturingssystemen
De besturingssystemen moeten zodanig ontworpen en gebouwd zijn dat er geen gevaarlijke situaties ontstaan.
De besturingssystemen moeten zodanig ontworpen en gebouwd zijn dat:
a)
zij, gezien de omstandigheden en de risico’s, bestand zijn tegen de voorziene bedrijfsbelasting en tegen al dan niet voorziene invloeden van buitenaf, met inbegrip van redelijkerwijs voorzienbare kwaadwillige pogingen van derden die tot een gevaarlijke situatie leiden;
b)
een storing in de hardware of de besturingslogica niet tot een gevaarlijke situatie leidt;
c)
```

### eu-machinery-regulation-2023-1230 p-408fbc5a955f22c12f08ff08 (context by lk-f8e23c19-a6c2-48f1-9bd3-d1e7a3b20009)

```text
fouten in de besturingslogica niet tot een gevaarlijke situatie leiden;
d)
de grenzen van de veiligheidsfuncties moeten worden vastgesteld in het kader van de risicobeoordeling door de fabrikant, en er geen wijzigingen mogelijk zijn aan de instellingen of regels die door de machine of het verwante product of door de bedieners worden gegenereerd, ook niet in de leerfase van de machine of het verwante product, indien dergelijke wijzigingen tot een gevaarlijke situatie zouden kunnen leiden;
e)
redelijkerwijs voorzienbare menselijke fouten gedurende de werking niet tot een gevaarlijke situatie leiden;
f)
het traceringslogboek de gegevens die bij een ingreep zijn gegenereerd, en de versies van veiligheidssoftware die zijn geüpload nadat de machine of het verwante product in de handel is gebracht of in bedrijf is gesteld, registreert en gedurende vijf jaar na het uploaden ter beschikking stelt, uitsluitend om de overeenstemming van de machine of het verwante product met deze bijlage aan te tonen, indien een nationale bevoegde autoriteit daar een met redenen omkleed verzoek toe doet.
De besturingssystemen van machines en verwante producten met volledig of gedeeltelijk zelfontwikkelend gedrag of volledig of gedeeltelijk zelfontwikkelende logica die zijn ontworpen om met verschillende niveaus van autonomie te werken, zijn zodanig ontworpen en gebouwd dat:
a)
zij de machine of het verwante product geen handelingen laten uitvoeren buiten zijn vastgelegde taak en bewegingsruimte;
b)
gegevens worden geregistreerd over het veiligheidsgerelateerde besluitvormingsproces voor op software gebaseerde veiligheidssystemen die veiligheidsfuncties waarborgen, met inbegrip van veiligheidscomponenten, nadat de machine of het verwante product in de handel is gebracht of in bedrijf is gesteld, en dat dergelijke gegevens gedurende één jaar na de verzameling ervan worden bewaard, uitsluitend om de overeenstemming van de machine of het verwante product met deze bijlage aan te tonen, indien een bevoegde nationale autoriteit daar een met redenen omkleed verzoek toe doet;
c)
het te allen tijde mogelijk is de machine of het verwante product te corrigeren om de intrinsieke veiligheid ervan te handhaven.
De volgende punten verdienen bijzondere aandacht:
a)
de machine of het verwante product mag niet onverwacht starten;
b)
de parameters van de machine of het verwante product mogen niet op ongecontroleerde wijze veranderen wanneer dit tot gevaarlijke situaties zou kunnen leiden;
c)
```

### eu-machinery-directive-2006-42 p-3a09de13039dee41d7ffe552 (cited by lk-f8e71a9c-e5a1-4bd7-9c32-a9c7d1b20001)

```text
Artikel 1
Toepassingsgebied
1.
Deze richtlijn is van toepassing op de volgende producten:
a)
machines;
b)
verwisselbare uitrustingsstukken;
c)
veiligheidscomponenten;
d)
hijs- en hefgereedschappen;
e)
kettingen, kabels en banden;
f)
verwijderbare mechanische overbrengingssystemen;
g)
niet voltooide machines.
2.
Deze richtlijn is niet van toepassing op:
```

### eu-machinery-directive-2006-42 p-d5f0a35611b6aad363fac146 (cited by lk-f8e71a9c-e5a1-4bd7-9c32-a9c7d1b20001)

```text
a)
veiligheidscomponenten die bestemd zijn om identieke componenten te vervangen en die geleverd zijn door de fabrikant van de oorspronkelijke machine;
b)
specifiek voor kermissen en/of amusementsparken bestemd materieel;
c)
machines die speciaal zijn ontworpen of in bedrijf zijn gesteld voor nucleaire doeleinden en waarvan een defect uitstoot van radioactiviteit tot gevolg kan hebben;
d)
wapens, met inbegrip van vuurwapens;
e)
de volgende vervoermiddelen:
▼M3
—
landbouw- en bosbouwtrekkers, met uitzondering van uitrustingsstukken die op deze voertuigen zijn aangebracht,
▼B
—
motorvoertuigen en hun aanhangwagens die vallen onder Richtlijn 70/156/EEG van de Raad van 6 februari 1970 inzake de onderlinge aanpassing van de wetgevingen van de lidstaten betreffende de goedkeuring van motorvoertuigen en aanhangwagens daarvan ( 1 ), met uitzondering van machines die op deze voertuigen zijn aangebracht,
—
voertuigen die vallen onder Richtlijn 2002/24/EG van het Europees Parlement en de Raad van 18 maart 2002 betreffende de goedkeuring van twee- of driewielige motorvoertuigen ( 2 ), met uitzondering van machines die op deze voertuigen zijn aangebracht,
—
motorvoertuigen die uitsluitend bestemd zijn voor wedstrijden, en
```

### eu-machinery-directive-2006-42 p-03a902515415f41c171e2c06 (context by lk-f8e71a9c-e5a1-4bd7-9c32-a9c7d1b20001)

```text
—
vervoermiddelen voor het vervoer door de lucht, over het water en over spoornetten met uitzondering van daarop aangebrachte machines;
f)
zeeschepen en mobiele offshore-eenheden, alsmede machines die aan boord van dergelijke schepen en/of eenheden zijn geïnstalleerd;
g)
machines die specifiek voor militaire of politiële doeleinden zijn ontworpen en geproduceerd;
h)
machines die specifiek zijn ontworpen en gebouwd voor onderzoeksdoeleinden voor tijdelijk gebruik in laboratoria;
i)
mijnliften;
j)
machines voor het verplaatsen van kunstenaars tijdens een optreden;
k)
elektrische en elektronische apparatuur binnen volgende gebieden, voorzover deze vallen onder Richtlijn 73/23/EEG van de Raad van 19 februari 1973 betreffende de onderlinge aanpassing van de wettelijke voorschriften der lidstaten inzake elektrisch materiaal bestemd voor gebruik binnen bepaalde spanningsgrenzen ( 3 ):
—
huishoudelijke apparaten die voor privégebruik zijn bestemd,
—
audio- en videoapparatuur,
—
apparatuur die wordt gebruikt in de informatietechnologie,
```

### eu-machinery-directive-2006-42 p-dfc80625046962c41dee26b0 (context by lk-f8e71a9c-e5a1-4bd7-9c32-a9c7d1b20001)

```text
L 2749
1
8.11.2024
Gerectificeerd bij:
►C1
Rectificatie, PB L 076, 16.3.2007, blz. 35 (2006/42/EG)
▼B
RICHTLIJN 2006/42/EG VAN HET EUROPEES PARLEMENT EN DE RAAD
van 17 mei 2006
betreffende machines en tot wijziging van Richtlijn 95/16/EG (herschikking)
(Voor de EER relevante tekst)
```

### eu-machinery-regulation-2023-1230 p-d0ec898dd83f2c6b195b09ca (cited by lk-f8e71a9c-e5a1-4bd7-9c32-a9c7d1b20001)

```text
Artikel 2
Toepassingsgebied
1.
Deze verordening is van toepassing op machines en de volgende verwante producten:
a)
verwisselbare uitrustingsstukken;
b)
veiligheidscomponenten;
c)
hijs- en hefgereedschappen;
d)
kettingen, kabels en banden;
e)
verwijderbare mechanische overbrengingssystemen.
Deze verordening is ook van toepassing op niet voltooide machines.
Voor de toepassing van deze verordening worden machines, de in de eerste alinea genoemde verwante producten en niet voltooide machines samen aangeduid als “producten die binnen het toepassingsgebied van deze verordening vallen” of “binnen het toepassingsgebied van deze verordening vallende producten”.
2.
Deze verordening is niet van toepassing op:
a)
veiligheidscomponenten die bestemd zijn om identieke componenten te vervangen en die geleverd zijn door de fabrikant van de oorspronkelijke machine, het oorspronkelijke verwante product of de oorspronkelijke niet voltooide machine;
```

### eu-machinery-regulation-2023-1230 p-4d07a6a8c47cda6892dbfd0c (context by lk-f8e71a9c-e5a1-4bd7-9c32-a9c7d1b20001)

```text
b)
specifiek voor kermissen of amusementsparken bestemd materieel;
c)
machines en verwante producten die speciaal zijn ontworpen voor gebruik binnen of die gebruikt worden in een kerninstallatie en waarvan de overeenstemming met deze verordening de nucleaire veiligheid van die installatie kan ondermijnen;
d)
wapens, met inbegrip van vuurwapens;
e)
middelen voor vervoer door de lucht, over het water en via het spoor, met uitzondering van machines die op die vervoermiddelen zijn gemonteerd;
f)
luchtvaartproducten, -onderdelen en -apparatuur die binnen het toepassingsgebied van Verordening (EU) 2018/1139 van het Europees Parlement en de Raad ( 1 ) en de definitie van machines in het kader van deze verordening vallen, voor zover Verordening (EU) 2018/1139 betrekking heeft op de relevante essentiële gezondheids- en veiligheidseisen van deze verordening;
g)
motorvoertuigen en aanhangwagens daarvan, alsook systemen, onderdelen en technische eenheden, en voertuigdelen en uitrustingsstukken die voor dergelijke voertuigen zijn ontworpen en gebouwd, die binnen het toepassingsgebied vallen van Verordening (EU) 2018/858, met uitzondering van machines die op die voertuigen zijn gemonteerd;
h)
twee- of driewielige voertuigen en vierwielers, alsook systemen, onderdelen, technische eenheden, voertuigdelen en uitrustingsstukken die voor dergelijke voertuigen zijn ontworpen en gebouwd, die binnen het toepassingsgebied van Verordening (EU) nr. 168/2013 vallen, met uitzondering van machines die op die voertuigen zijn gemonteerd;
i)
landbouw- en bosbouwtrekkers, alsook systemen, onderdelen, technische eenheden, voertuigdelen en uitrustingsstukken die voor dergelijke trekkers zijn ontworpen en gebouwd, die binnen het toepassingsgebied van Verordening (EU) nr. 167/2013 vallen, met uitzondering van machines die op die trekkers zijn gemonteerd;
j)
motorvoertuigen die uitsluitend bestemd zijn voor wedstrijden;
k)
zeeschepen en mobiele offshore-eenheden, alsmede machines die aan boord van dergelijke schepen of eenheden zijn geïnstalleerd;
```

### eu-reach-regulation-1907-2006 p-6de48dc9d3b098cf20105cfc (cited by lk-39007810-0ec8-49e0-8d74-79bdc1754754)

```text
b) het afvuren van dergelijke hagel;
c) het bij zich hebben van dergelijke hagel tijdens het schieten of als onderdeel van het gaan schieten.
Een lidstaat die voornemens is gebruik te maken van de bij de eerste alinea toegestane optie, stelt de Commissie hiervan uiterlijk op 15 augustus 2021 in kennis. De lidstaat stelt de Commissie onverwijld en in elk geval uiterlijk op 15 augustus 2023 in kennis van de tekst van de door hem vastgestelde nationale maatregelen. De Commissie maakt dergelijke kennisgevingen van voornemens en teksten van nationale maatregelen die zij heeft ontvangen, onverwijld openbaar.
13. Voor de toepassing van de leden 11 en 12 wordt verstaan onder:
a) “watergebieden”: moerassen, vennen, veen- of plasgebieden, natuurlijk of kunstmatig, blijvend of tijdelijk, met stilstaand of stromend water, zoet, brak of zout, met inbegrip van zeewater waarvan de diepte bij eb niet meer is dan zes meter;
b) “hagel”: pellets die worden gebruikt of bestemd zijn om te worden gebruikt in één lading of patroon in een hagelgeweer;
c) “hagelgeweer”: een vuurwapen met gladde loop, met uitzondering van met perslucht werkende geweren en karabijnen;
d) “schietactiviteit”: het schieten met een hagelgeweer;
e) “bij zich hebben”: het bij zich dragen of op enige andere wijze vervoeren;
f) om te bepalen of een persoon die wordt aangetroffen met hagel, hagel bij zich heeft “als onderdeel van het gaan schieten”:
i) moet rekening worden gehouden met alle omstandigheden van het geval;
ii) hoeft de persoon bij wie hagel wordt aangetroffen niet noodzakelijkerwijs de persoon te zijn die schiet.
14. De lidstaten kunnen nationale bepalingen voor de bescherming van het milieu of de gezondheid van de mens die van kracht zijn op 15 februari 2021 handhaven en het gebruik van lood in hagel strenger beperken dan in lid 11 is bepaald.
De lidstaat stelt de Commissie onverwijld in kennis van de tekst van die nationale bepalingen. De Commissie maakt dergelijke teksten van nationale bepalingen die zij heeft ontvangen, onverwijld openbaar. ◄ ►M72
15. Mogen niet in de handel worden gebracht of worden gebruikt in voorwerpen die uit polymeren of copolymeren van vinylchloride (pvc) zijn vervaardigd indien de concentratie lood gelijk is aan of groter is dan 0,1 gewichtsprocent van het pvc-materiaal.
16. Punt 15 is van toepassing met ingang van 29 november 2024.
17. Bij wijze van afwijking is punt 15 tot en met 28 mei 2025 niet van toepassing op pvc-voorwerpen die teruggewonnen flexibel pvc bevatten.
18. Bij wijze van afwijking is punt 15 tot en met 28 mei 2033 niet van toepassing op de volgende pvc-voorwerpen die teruggewonnen hard pvc bevatten, indien de concentratie lood lager is dan 1,5 gewichtsprocent van het teruggewonnen hard pvc:
a) profielen en platen voor buitentoepassingen in gebouwen en civieltechnische werken, met uitzondering van dekken en terrassen;
b) profielen en platen voor dekken en terrassen, mits het teruggewonnen pvc in een middenlaag wordt gebruikt en volledig bedekt is met een laag pvc of ander materiaal waarvan de concentratie lood lager is dan 0,1 gewichtsprocent;
```

### eu-reach-regulation-1907-2006 p-e7fea338050d01d6074f7c96 (cited by lk-39007810-0ec8-49e0-8d74-79bdc1754754)

```text
c) profielen en platen voor gebruik in verborgen of holle ruimten in gebouwen en civieltechnische werken (indien tijdens normaal gebruik, met uitzondering van onderhoudswerkzaamheden, niet toegankelijk, bijvoorbeeld kabelgoten);
d) profielen en platen voor binnenbouwtoepassingen, mits het volledige oppervlak van het profiel of de plaat dat na installatie ervan naar de verblijfsruimten van een gebouw is gericht, vervaardigd is met pvc of een ander materiaal waarvan de concentratie lood lager is dan 0,1 gewichtsprocent;
e) meerlagige leidingen (met uitzondering van leidingen voor drinkwater), mits het teruggewonnen pvc in een middelste laag wordt gebruikt en volledig wordt bedekt door een laag van pvc of ander materiaal waarvan de concentratie lood lager is dan 0,1 gewichtsprocent;
f) fittingen, met uitzondering van fittingen voor drinkwaterleidingen.
Vanaf 28 mei 2026 mag hard pvc dat is teruggewonnen uit de in punt a) tot en met d) bedoelde categorieën voorwerpen alleen worden gebruikt voor de productie van nieuwe voorwerpen van een van die categorieën.
Leveranciers van pvc-voorwerpen die teruggewonnen hard pvc bevatten met een loodgehalte gelijk aan of groter dan 0,1 gewichtsprocent van het pvc-materiaal, zorgen ervoor dat deze voorwerpen, voordat ze in de handel worden gebracht, zichtbaar, leesbaar en onuitwisbaar zijn voorzien van de volgende vermelding: “Bevat ≥ 0,1 gewichtsprocent aan lood”. Indien de markering wegens de aard van het voorwerp niet op het voorwerp kan worden aangebracht, moet zij op de verpakking van het voorwerp worden aangebracht.
Leveranciers van pvc-voorwerpen die teruggewonnen hard pvc bevatten dienen bij de nationale handhavingsautoriteiten op verzoek bewijsstukken in ter staving van de claims dat het pvc in die voorwerpen van terugwinning afkomstig is. Certificaten die de traceerbaarheid en het gehalte aan gerecycleerd materiaal aantonen, zoals die welke zijn ontwikkeld overeenkomstig EN 15343:2007 of gelijkwaardige erkende normen, kunnen worden gebruikt om dergelijke claims voor in de Unie geproduceerde pvc-voorwerpen te staven. Claims dat het pvc in ingevoerde voorwerpen afkomstig is van terugwinning, moeten vergezeld gaan van een door een onafhankelijke derde afgegeven certificaat dat de traceerbaarheid en het gehalte aan gerecycleerd materiaal op gelijkwaardige wijze aantoont.
Uiterlijk op 28 mei 2028 herziet de Commissie dit punt in het licht van nieuwe wetenschappelijke informatie en wijzigt zij dit punt indien nodig dienovereenkomstig.
19. Bij wijze van afwijking is punt 15 niet van toepassing op:
a) pvc-silica-separatoren in zuur-loodaccu’s, tot en met 28 mei 2033;
b) voorwerpen die vallen onder punt 1, overeenkomstig de punten 2 tot en met 5, en onder punt 7, overeenkomstig de punten 8 en 10;
c) voorwerpen binnen de werkingssfeer van:
i) Verordening (EG) nr. 1935/2004;
ii) Richtlijn 2011/65/EU;
iii) Richtlijn 94/62/EG;
iv) Richtlijn 2009/48/EG.
20. Bij wijze van afwijking is punt 15 niet van toepassing op pvc-voorwerpen die tot en met 28 november 2024 in de handel worden gebracht. ◄
▼M27
64. 1,4-Dichloorbenzeen
CAS-nr. 106-46-7
```

### eu-reach-regulation-1907-2006 p-1caf7eecb6d46ad9688eff62 (context by lk-39007810-0ec8-49e0-8d74-79bdc1754754)

```text
EG-nr. 203-400-5
Mag niet in de handel worden gebracht of worden gebruikt als stof of bestanddeel van mengsels in een concentratie van 1 gewichtsprocent of meer indien de stof of het mengsel in de handel is gebracht is om te worden gebruikt als of wordt gebruikt als luchtverfrisser of reukverdrijver in toiletten, huizen, kantoren of andere overdekte openbare ruimten.
▼M38
65. Anorganische ammoniumzouten
1. Mogen na 14 juli 2018 niet meer in de handel worden gebracht of worden gebruikt in isolerende mengsels van cellulose of isolerende voorwerpen van cellulose, tenzij de ammoniakemissie uit deze mengsels of voorwerpen onder de in punt 4 gespecificeerde testvoorwaarden resulteert in een concentratie van minder dan 3 ppm, uitgedrukt op basis van volume (2,12 mg/m3).
Een leverancier van een anorganische ammoniumzouten bevattend isolerend mengsel van cellulose moet de ontvanger of consument op de hoogte stellen van de maximaal toelaatbare belasting van het isolerende mengsel van cellulose, uitgedrukt in dikte en densiteit.
Een downstreamgebruiker van een anorganische ammoniumzouten bevattend isolerend mengsel van cellulose moet ervoor zorgen dat de door de leverancier meegedeelde maximaal toelaatbare belasting niet wordt overschreden.
2. Bij wijze van uitzondering is punt 1 niet van toepassing op het in de handel brengen van isolerende mengsels van cellulose die uitsluitend bestemd zijn voor de productie van isolerende voorwerpen van cellulose, of op het gebruik van die mengsels bij de productie van isolerende voorwerpen van cellulose.
3. In het geval van een lidstaat die op 14 juli 2016 beschikt over voorlopige nationale maatregelen die krachtens artikel 129, lid 2, onder a), door de Commissie zijn goedgekeurd, zijn de bepalingen van de leden 1 en 2 met ingang van die datum van toepassing.
4. De naleving van de in punt 1, eerste alinea, gespecificeerde emissiegrenswaarde moet worden aangetoond overeenkomstig de technische specificatie CEN/TS 16516, met de volgende aanpassingen:
a) de duur van de test bedraagt ten minste 14 dagen, in plaats van 28 dagen;
b) gedurende de test moet de emissie van ammoniakgas ten minste een maal per dag worden gemeten;
c) de emissiegrenswaarde mag niet worden bereikt of overschreden voor elke tijdens de test verrichte meting;
d) de relatieve vochtigheid bedraagt 90 %, in plaats van 50 %;
e) er moet een geschikte methode voor het meten van de emissie van ammoniakgas worden gebruikt;
f) de belasting, uitgedrukt in dikte en densiteit, wordt geregistreerd gedurende de bemonstering van de te testen isolerende mengsels of voorwerpen van cellulose.
▼M40
66. Bisfenol A
CAS-nr. 80-05-7
EG-nr. 201-245-8
```

### eu-reach-regulation-1907-2006 p-035474a0febb7af305d3ab48 (context by lk-39007810-0ec8-49e0-8d74-79bdc1754754)

```text
h. de punten van pennen en potloden;
i. religieuze artikelen;
j. draagbare zinkkoolstofbatterijen en knoopcelbatterijen;
k. artikelen binnen de werkingssfeer van:
i) Richtlijn 94/62/EG;
ii) Verordening (EG) nr. 1935/2004;
iii) Richtlijn 2009/48/EG van het Europees Parlement en de Raad (*15);
iv) Richtlijn 2011/65/EU van het Europees Parlement en de Raad (*16).
9. De Commissie evalueert uiterlijk op 1 juli 2019 punten 7 en 8 e), f), i) en j) van deze vermelding opnieuw in het licht van nieuwe wetenschappelijke gegevens, met inbegrip van de beschikbaarheid van alternatieven en de migratie van lood van de in artikel 7 bedoelde artikelen en de voorschriften betreffende de duurzaamheid van coating, en past deze vermelding dienovereenkomstig aan, indien nodig.
10. Bij wijze van uitzondering is punt 7 niet van toepassing op artikelen die voor de eerste maal in de handel worden gebracht vóór 1 juni 2016. ◄ ►M63
11. Na 15 februari 2023 is het in watergebieden of op 100 meter of minder van watergebieden verwijderd verboden om:
a) hagel met een concentratie aan lood (uitgedrukt als metaal) gelijk aan of groter dan 1 gewichtspercent af te vuren;
b) tijdens het schieten in watergebieden of als onderdeel van het gaan schieten in watergebieden dergelijke hagel bij zich te hebben.
Voor de toepassing van de eerste alinea geldt dat:
a) onder “op 100 meter of minder van watergebieden verwijderd” wordt verstaan: op een afstand van maximaal 100 meter van een willekeurig punt aan de buitengrens van een watergebied;
b) onder “schieten in watergebied” wordt verstaan: een schietactiviteit in watergebieden of op 100 meter of minder van watergebieden verwijderd;
c) indien een persoon in watergebieden of op 100 meter of minder van watergebieden verwijderd tijdens het schieten of als onderdeel van het gaan schieten wordt aangetroffen met hagel bij zich, wordt die schietactiviteit gezien als schieten in watergebied, tenzij die persoon kan aantonen dat het om andere soort schietactiviteit gaat.
De in de eerste alinea neergelegde beperking is niet van toepassing in een lidstaat indien die lidstaat de Commissie overeenkomstig lid 12 in kennis stelt van zijn voornemen om van de bij dat lid toegestane optie gebruik te maken.
12. Indien in totaal minstens 20 % van het grondgebied van een lidstaat, exclusief de territoriale wateren, watergebieden zijn, kan die lidstaat, in plaats van de in de eerste alinea van lid 11 neergelegde beperking, vanaf 15 februari 2024 de volgende handelingen verbieden:
a) het in de handel brengen van hagel met een concentratie aan lood (uitgedrukt als metaal) gelijk aan of groter dan 1 gewichtspercent;
```

