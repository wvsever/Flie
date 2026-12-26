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
  "seconds": 16.4,
  "detail": "run by the remote factory executor at 77b0ab4378470041498a21f4c180fc92651f155f"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 10.5,
  "detail": "run by the remote factory executor at 77b0ab4378470041498a21f4c180fc92651f155f"
 }
]
```

## lk-719298bb-6914-4ca5-a449-b68b27d4d714

- inputSha256: `47001a58a8d9e8edb0422ff09856a8a2a5af1de9e43f278dcb266ee6d168035c`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-bca7cd1444230586cce761ad (context), eu-machinery-regulation-2023-1230/p-eb6494963134e48457d868aa (cited), eu-machinery-regulation-2023-1230/p-49d3530850faec79943018a5 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-719298bb-6914-4ca5-a449-b68b27d4d714","kind":"prohibition","title":"Regulation: splices in direct load-bearing ropes","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-eb6494963134e48457d868aa","quote":"De kabels die rechtstreeks lasten dragen of ondersteunen mogen alleen aan de uiteinden een splits hebben. Splitsen zijn echter wel toegelaten in installaties die door hun ontwerp bestemd zijn om regelmatig aan andere gebruiksdoeleinden te worden aangepast."}],"actor":{"text":"Manufacturer of machinery or related product within the scope of the cited provision","evidenceIds":["e1"]},"action":{"text":"Restrict splices in ropes directly supporting or carrying loads to their ends, except installations designed for regular adaptation to other uses.","evidenceIds":["e1"]},"conditions":[{"text":"Ropes directly carrying or supporting loads.","evidenceIds":["e1"]}],"exceptions":[{"text":"Installations designed to be regularly adapted to other uses.","evidenceIds":["e1"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","General application of Regulation (EU) 2023/1230 is 20 January 2027, subject to exceptions and transitional provisions. Manufacturer duties are not automatically site employer duties. No executable rule.","LR5 improvement 2026-12-26: The exception for installations designed to be regularly adapted to other uses belongs to Annex III point 4.1.2.4 only. For lifting accessories, point 4.1.2.5(a) allows splices or loops in metal ropes only at the ends, and point 4.1.2.5(c) bars knots, splices or connections in textile-fibre ropes, slings or bands except at the end of the sling or at the joint of a closed sling; neither point carries that exception."]}
```

## lk-a94a01d1-65d7-420c-95e3-1acee5ef4d4b

- inputSha256: `7cedd35835933580f2335a912d5ff5ab5c44b21c09cf56f58cb1d95f41c7a65c`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-2c9f989af39c0eb51f4086e8 (context), eu-machinery-directive-2006-42/p-e8ac18cd8d1f0ca68022d498 (cited), eu-machinery-directive-2006-42/p-59ebe0960a9fea20794eae1d (context), eu-machinery-directive-2006-42/p-e3a40ed350dc690956c1f770 (context), eu-machinery-directive-2006-42/p-59600590ae86543e3ea22cbb (cited), eu-machinery-directive-2006-42/p-a27051d422b400d1e9eb18f8 (context), eu-machinery-regulation-2023-1230/p-58f086783b2cfe1429105f78 (context), eu-machinery-regulation-2023-1230/p-26ead602469a1923ba8f064a (cited), eu-machinery-regulation-2023-1230/p-bd60525390b43d8906f5cfe8 (cited), eu-machinery-regulation-2023-1230/p-ab77056e3d31317fb839b4f1 (context), eu-machinery-regulation-2023-1230/p-a06daab11490f2b92f419673 (cited), eu-machinery-regulation-2023-1230/p-675aef8eeba53e2d08597e00 (context), eu-machinery-regulation-2023-1230/p-db41a88cfdc049dcde96a703 (context), eu-machinery-regulation-2023-1230/p-134b4650c569fd5d76d35979 (cited), eu-machinery-regulation-2023-1230/p-909fa74a6da28427fa26b1fa (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a94a01d1-65d7-420c-95e3-1acee5ef4d4b","kind":"obligation","title":"Until 19 January 2027: Directive: accessible battery disconnection","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-e8ac18cd8d1f0ca68022d498","quote":"De machine moet zodanig zijn ontworpen en gebouwd dat de accu's kunnen worden ontkoppeld door middel van een daarvoor aangebrachte inrichting die gemakkelijk bereikbaar is."},{"id":"e2","sourceId":"eu-machinery-directive-2006-42","passageId":"p-59600590ae86543e3ea22cbb","quote":"3. AANVULLENDE ESSENTIËLE VEILIGHEIDS- EN GEZONDHEIDSEISEN OM DE GEVAREN TE VERHELPEN TE WIJTEN AAN DE MOBILITEIT VAN MACHINES"},{"id":"e3","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-26ead602469a1923ba8f064a","quote":"Richtlijn 2006/42/EG wordt met ingang van ►C1 20 januari 2027 ◄ ingetrokken."},{"id":"e4","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-bd60525390b43d8906f5cfe8","quote":"De lidstaten belemmeren niet dat producten die vóór ►C1 20 januari 2027 ◄ overeenkomstig Richtlijn 2006/42/EG in de handel zijn gebracht, op de markt worden aangeboden."},{"id":"e5","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a06daab11490f2b92f419673","quote":"Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ ."},{"id":"e6","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-134b4650c569fd5d76d35979","quote":"Rectificatie, PB L 169, 4.7.2023, blz. 35 ((EU) 2023/1230)"}],"actor":{"text":"Manufacturer or authorised representative within the scope of the cited machinery directive provision","evidenceIds":["e1"]},"action":{"text":"Design and build machinery so batteries can be disconnected using a dedicated easily accessible device.","evidenceIds":["e1"]},"conditions":[{"text":"The requirement sits in Annex I part 3 (point 3.5.1), which covers machinery presenting hazards due to its mobility, not all machinery.","evidenceIds":["e2"]}],"timing":[{"text":"Last day: 19 January 2027. Regulation (EU) 2023/1230 repeals the Directive with effect from 20 January 2027 (Article 51(2); date as corrected by corrigendum C1, OJ L 169, 4.7.2023, p. 35).","evidenceIds":["e3","e6"]},{"text":"From 20 January 2027 Regulation (EU) 2023/1230 applies (Article 54); its own requirements are not stated in this record.","evidenceIds":["e5"]},{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e4"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","Directive 2006/42/EC must be read with applicable national transposition and transition to Regulation (EU) 2023/1230. Manufacturer design and documentation duties are not automatically site employer duties. No executable rule.","LR5 improvement 2026-12-26: end of application added from the archived Dutch text of Regulation (EU) 2023/1230 (Articles 51(2), 52(1) and 54, corrigendum C1); the Directive requirement applies until 19 January 2027. Article 52(1) covers products placed on the market before 20 January 2027; it does not mention machinery first put into service from that day without having been placed on the market."],"legalValidity":{"applicationUntil":{"status":"KNOWN","value":"2027-01-20","evidenceIds":["e3","e6"],"note":"Exclusive; the last day is 19 January 2027. Regulation (EU) 2023/1230, Article 51(2), repeals the Directive with effect from 20 January 2027, the date as corrected by corrigendum C1."},"transitional":[{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e4"]}],"verifiedOn":"2026-12-26"}}
```

## lk-a9cdccf9-caf4-43c7-8cca-9e97b2407596

- inputSha256: `2a100d3744073db09c9cf4878383469ebf7e895cf7a100ca03e6a62ee8773ea6`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-bffae9e99e94336ffb6b10ff (context), eu-machinery-directive-2006-42/p-7a4cb4eabc0aa291ee667153 (cited), eu-machinery-directive-2006-42/p-2c9f989af39c0eb51f4086e8 (context), eu-machinery-directive-2006-42/p-e3a40ed350dc690956c1f770 (context), eu-machinery-directive-2006-42/p-59600590ae86543e3ea22cbb (cited), eu-machinery-directive-2006-42/p-a27051d422b400d1e9eb18f8 (context), eu-machinery-regulation-2023-1230/p-58f086783b2cfe1429105f78 (context), eu-machinery-regulation-2023-1230/p-26ead602469a1923ba8f064a (cited), eu-machinery-regulation-2023-1230/p-bd60525390b43d8906f5cfe8 (cited), eu-machinery-regulation-2023-1230/p-ab77056e3d31317fb839b4f1 (context), eu-machinery-regulation-2023-1230/p-a06daab11490f2b92f419673 (cited), eu-machinery-regulation-2023-1230/p-675aef8eeba53e2d08597e00 (context), eu-machinery-regulation-2023-1230/p-db41a88cfdc049dcde96a703 (context), eu-machinery-regulation-2023-1230/p-134b4650c569fd5d76d35979 (cited), eu-machinery-regulation-2023-1230/p-909fa74a6da28427fa26b1fa (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a9cdccf9-caf4-43c7-8cca-9e97b2407596","kind":"obligation","title":"Until 19 January 2027: Directive: steering after power-assistance supply failure","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-7a4cb4eabc0aa291ee667153","quote":"Bij een defect in de voeding van de eventueel aanwezige stuurbekrachtiging moet de machine zolang bestuurbaar blijven als nodig is om haar tot stilstand te kunnen brengen."},{"id":"e2","sourceId":"eu-machinery-directive-2006-42","passageId":"p-59600590ae86543e3ea22cbb","quote":"3. AANVULLENDE ESSENTIËLE VEILIGHEIDS- EN GEZONDHEIDSEISEN OM DE GEVAREN TE VERHELPEN TE WIJTEN AAN DE MOBILITEIT VAN MACHINES"},{"id":"e3","sourceId":"eu-machinery-directive-2006-42","passageId":"p-59600590ae86543e3ea22cbb","quote":"Machines waaraan gevaren in verband met de mobiliteit zijn verbonden, moeten aan alle in dit hoofdstuk opgenomen essentiële veiligheids- en gezondheidseisen voldoen (zie Algemene beginselen, punt 4)."},{"id":"e4","sourceId":"eu-machinery-directive-2006-42","passageId":"p-7a4cb4eabc0aa291ee667153","quote":"3.3.5. Defecten in het besturingscircuit"},{"id":"e5","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-26ead602469a1923ba8f064a","quote":"Richtlijn 2006/42/EG wordt met ingang van ►C1 20 januari 2027 ◄ ingetrokken."},{"id":"e6","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-bd60525390b43d8906f5cfe8","quote":"De lidstaten belemmeren niet dat producten die vóór ►C1 20 januari 2027 ◄ overeenkomstig Richtlijn 2006/42/EG in de handel zijn gebracht, op de markt worden aangeboden."},{"id":"e7","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a06daab11490f2b92f419673","quote":"Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ ."},{"id":"e8","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-134b4650c569fd5d76d35979","quote":"Rectificatie, PB L 169, 4.7.2023, blz. 35 ((EU) 2023/1230)"}],"actor":{"text":"Manufacturer or authorised representative within the scope of the cited machinery directive provision","evidenceIds":["e1"]},"action":{"text":"Retain steerability long enough to stop safely if the supply to power-assisted steering fails.","evidenceIds":["e1"]},"conditions":[{"text":"Annex I Part 3 (point 3.3.5): machinery presenting hazards due to its mobility, not all machinery.","evidenceIds":["e2","e3","e4"]},{"text":"Failure of power supply to steering assistance, if installed.","evidenceIds":["e1"]}],"timing":[{"text":"Last day: 19 January 2027. Regulation (EU) 2023/1230 repeals the Directive with effect from 20 January 2027 (Article 51(2); date as corrected by corrigendum C1, OJ L 169, 4.7.2023, p. 35).","evidenceIds":["e5","e8"]},{"text":"From 20 January 2027 Regulation (EU) 2023/1230 applies (Article 54); its own requirements are not stated in this record.","evidenceIds":["e7"]},{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e6"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","Directive 2006/42/EC must be read with applicable national transposition and transition to Regulation (EU) 2023/1230. Manufacturer design and documentation duties are not automatically site employer duties. No executable rule.","LR5 improvement 2026-12-26: scope condition added; point 3.3.5 sits in Annex I Part 3, which covers machinery presenting hazards due to its mobility.","LR5 improvement 2026-12-26: end of application added from the archived Dutch text of Regulation (EU) 2023/1230 (Articles 51(2), 52(1) and 54, corrigendum C1); the Directive requirement applies until 19 January 2027. Article 52(1) covers products placed on the market before 20 January 2027; it does not mention machinery first put into service from that day without having been placed on the market."],"legalValidity":{"applicationUntil":{"status":"KNOWN","value":"2027-01-20","evidenceIds":["e5","e8"],"note":"Exclusive; the last day is 19 January 2027. Regulation (EU) 2023/1230, Article 51(2), repeals the Directive with effect from 20 January 2027, the date as corrected by corrigendum C1."},"transitional":[{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e6"]}],"verifiedOn":"2026-12-26"}}
```

## lk-ac12e59a-3b47-4441-96ae-508a1ada48d6

- inputSha256: `e46ba76ccc2ceb93f9d7e7e0dc20c5ccf0d8281925e23c99c9397f9a62c2663c`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-f035a7b7ccec3d744a6c5cea (context), eu-machinery-directive-2006-42/p-78ba41d93c7fd1f22faeee60 (cited), eu-machinery-directive-2006-42/p-851996009f9512abcb30cabd (context), eu-machinery-regulation-2023-1230/p-58f086783b2cfe1429105f78 (context), eu-machinery-regulation-2023-1230/p-26ead602469a1923ba8f064a (cited), eu-machinery-regulation-2023-1230/p-bd60525390b43d8906f5cfe8 (cited), eu-machinery-regulation-2023-1230/p-ab77056e3d31317fb839b4f1 (context), eu-machinery-regulation-2023-1230/p-a06daab11490f2b92f419673 (cited), eu-machinery-regulation-2023-1230/p-675aef8eeba53e2d08597e00 (context), eu-machinery-regulation-2023-1230/p-db41a88cfdc049dcde96a703 (context), eu-machinery-regulation-2023-1230/p-134b4650c569fd5d76d35979 (cited), eu-machinery-regulation-2023-1230/p-909fa74a6da28427fa26b1fa (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ac12e59a-3b47-4441-96ae-508a1ada48d6","kind":"obligation","title":"Until 19 January 2027: Directive: lifting machinery support and attachment forces in instructions","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-78ba41d93c7fd1f22faeee60","quote":"de op steun- en bevestigingspunten uitgeoefende krachten en, in voorkomend geval, de kenmerken van de banen,"},{"id":"e2","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-26ead602469a1923ba8f064a","quote":"Richtlijn 2006/42/EG wordt met ingang van ►C1 20 januari 2027 ◄ ingetrokken."},{"id":"e3","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-bd60525390b43d8906f5cfe8","quote":"De lidstaten belemmeren niet dat producten die vóór ►C1 20 januari 2027 ◄ overeenkomstig Richtlijn 2006/42/EG in de handel zijn gebracht, op de markt worden aangeboden."},{"id":"e4","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a06daab11490f2b92f419673","quote":"Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ ."},{"id":"e5","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-134b4650c569fd5d76d35979","quote":"Rectificatie, PB L 169, 4.7.2023, blz. 35 ((EU) 2023/1230)"}],"actor":{"text":"Manufacturer or authorised representative within the scope of the cited machinery directive provision","evidenceIds":["e1"]},"action":{"text":"Include forces exerted at support and attachment points and track characteristics where applicable.","evidenceIds":["e1"]},"conditions":[{"text":"Track characteristics where applicable.","evidenceIds":["e1"]}],"timing":[{"text":"Last day: 19 January 2027. Regulation (EU) 2023/1230 repeals the Directive with effect from 20 January 2027 (Article 51(2); date as corrected by corrigendum C1, OJ L 169, 4.7.2023, p. 35).","evidenceIds":["e2","e5"]},{"text":"From 20 January 2027 Regulation (EU) 2023/1230 applies (Article 54); its own requirements are not stated in this record.","evidenceIds":["e4"]},{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e3"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","Directive 2006/42/EC must be read with applicable national transposition and transition to Regulation (EU) 2023/1230. Manufacturer design and documentation duties are not automatically site employer duties. No executable rule.","LR5 improvement 2026-12-26: end of application added from the archived Dutch text of Regulation (EU) 2023/1230 (Articles 51(2), 52(1) and 54, corrigendum C1); the Directive requirement applies until 19 January 2027. Article 52(1) covers products placed on the market before 20 January 2027; it does not mention machinery first put into service from that day without having been placed on the market.","Related record on the Regulation: lk-9b1d0831-cd4c-412a-844e-21181b902f62."],"legalValidity":{"applicationUntil":{"status":"KNOWN","value":"2027-01-20","evidenceIds":["e2","e5"],"note":"Exclusive; the last day is 19 January 2027. Regulation (EU) 2023/1230, Article 51(2), repeals the Directive with effect from 20 January 2027, the date as corrected by corrigendum C1."},"transitional":[{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e3"]}],"verifiedOn":"2026-12-26"}}
```

## lk-acec0dbd-ab0e-4dc9-8aa2-913a93f09b9e

- inputSha256: `1a962fb675ec2dea80196125e4be8c753249627e21ff7b9e739c009a4bab0fc2`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-8056bf42a507472fe3f1817a (context), eu-machinery-directive-2006-42/p-7e8f0b6a9500190c8da4313d (cited), eu-machinery-directive-2006-42/p-7eb5932ddcbf0dae8a0629f9 (context), eu-machinery-regulation-2023-1230/p-58f086783b2cfe1429105f78 (context), eu-machinery-regulation-2023-1230/p-26ead602469a1923ba8f064a (cited), eu-machinery-regulation-2023-1230/p-bd60525390b43d8906f5cfe8 (cited), eu-machinery-regulation-2023-1230/p-ab77056e3d31317fb839b4f1 (context), eu-machinery-regulation-2023-1230/p-a06daab11490f2b92f419673 (cited), eu-machinery-regulation-2023-1230/p-675aef8eeba53e2d08597e00 (context), eu-machinery-regulation-2023-1230/p-db41a88cfdc049dcde96a703 (context), eu-machinery-regulation-2023-1230/p-134b4650c569fd5d76d35979 (cited), eu-machinery-regulation-2023-1230/p-909fa74a6da28427fa26b1fa (context)

```json
{"schemaVersion":"1.2.0","id":"lk-acec0dbd-ab0e-4dc9-8aa2-913a93f09b9e","kind":"obligation","title":"Until 19 January 2027: Directive: prevention of unintended actuation of portable impact tools","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-7e8f0b6a9500190c8da4313d","quote":"ongewenste inschakeling wordt voorkomen; indien nodig moeten op de beveiligings- en de bedieningsvoorziening een serie handelingen uitgevoerd worden om de slag teweeg te kunnen brengen,"},{"id":"e2","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-26ead602469a1923ba8f064a","quote":"Richtlijn 2006/42/EG wordt met ingang van ►C1 20 januari 2027 ◄ ingetrokken."},{"id":"e3","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-bd60525390b43d8906f5cfe8","quote":"De lidstaten belemmeren niet dat producten die vóór ►C1 20 januari 2027 ◄ overeenkomstig Richtlijn 2006/42/EG in de handel zijn gebracht, op de markt worden aangeboden."},{"id":"e4","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a06daab11490f2b92f419673","quote":"Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ ."},{"id":"e5","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-134b4650c569fd5d76d35979","quote":"Rectificatie, PB L 169, 4.7.2023, blz. 35 ((EU) 2023/1230)"}],"actor":{"text":"Manufacturer of portable fixing or other impact tools","evidenceIds":["e1"]},"action":{"text":"Prevent unintended actuation; where necessary require a sequence of operations on protective and control devices to trigger the impact.","evidenceIds":["e1"]},"timing":[{"text":"Last day: 19 January 2027. Regulation (EU) 2023/1230 repeals the Directive with effect from 20 January 2027 (Article 51(2); date as corrected by corrigendum C1, OJ L 169, 4.7.2023, p. 35).","evidenceIds":["e2","e5"]},{"text":"From 20 January 2027 Regulation (EU) 2023/1230 applies (Article 54); its own requirements are not stated in this record.","evidenceIds":["e4"]},{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e3"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","Manufacturer product obligations; check Belgian implementation and machinery regulation transition. No executable rule.","LR5 improvement 2026-12-26: end of application added from the archived Dutch text of Regulation (EU) 2023/1230 (Articles 51(2), 52(1) and 54, corrigendum C1); the Directive requirement applies until 19 January 2027. Article 52(1) covers products placed on the market before 20 January 2027; it does not mention machinery first put into service from that day without having been placed on the market."],"legalValidity":{"applicationUntil":{"status":"KNOWN","value":"2027-01-20","evidenceIds":["e2","e5"],"note":"Exclusive; the last day is 19 January 2027. Regulation (EU) 2023/1230, Article 51(2), repeals the Directive with effect from 20 January 2027, the date as corrected by corrigendum C1."},"transitional":[{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e3"]}],"verifiedOn":"2026-12-26"}}
```

## lk-b2b131dd-91a6-437b-b967-167a7c216195

- inputSha256: `def9cd19a432a17294f3af1194de237e30e1329bb4bc0afa076d1ca487dde0f1`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-de3a838ede2dd2c1c4bacbc3 (context), eu-machinery-directive-2006-42/p-9898ac6a79d5f076470ac7ac (cited), eu-machinery-directive-2006-42/p-30cec0516e9f0e7000be71c8 (context), eu-machinery-directive-2006-42/p-78ba41d93c7fd1f22faeee60 (context), eu-machinery-directive-2006-42/p-851996009f9512abcb30cabd (cited), eu-machinery-directive-2006-42/p-bac9f24bd11e80fc2b7a7fd3 (context), eu-machinery-regulation-2023-1230/p-58f086783b2cfe1429105f78 (context), eu-machinery-regulation-2023-1230/p-26ead602469a1923ba8f064a (cited), eu-machinery-regulation-2023-1230/p-bd60525390b43d8906f5cfe8 (cited), eu-machinery-regulation-2023-1230/p-ab77056e3d31317fb839b4f1 (context), eu-machinery-regulation-2023-1230/p-a06daab11490f2b92f419673 (cited), eu-machinery-regulation-2023-1230/p-675aef8eeba53e2d08597e00 (context), eu-machinery-regulation-2023-1230/p-db41a88cfdc049dcde96a703 (context), eu-machinery-regulation-2023-1230/p-134b4650c569fd5d76d35979 (cited), eu-machinery-regulation-2023-1230/p-909fa74a6da28427fa26b1fa (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b2b131dd-91a6-437b-b967-167a7c216195","kind":"threshold","title":"Until 19 January 2027: Directive: working coefficient of lifting chains (Annex I point 4.1.2.4)","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-9898ac6a79d5f076470ac7ac","quote":"De gebruikscoëfficiënt van hijskettingen wordt zodanig gekozen dat een adequaat veiligheidsniveau is gewaarborgd. Deze coëfficiënt bedraagt in de regel 4."},{"id":"e2","sourceId":"eu-machinery-directive-2006-42","passageId":"p-9898ac6a79d5f076470ac7ac","quote":"4.1.2.4. Schijven, trommels, rollen, kabels en kettingen"},{"id":"e3","sourceId":"eu-machinery-directive-2006-42","passageId":"p-9898ac6a79d5f076470ac7ac","quote":"Om te controleren of de adequate gebruikscoëfficiënt wordt bereikt, moet de fabrikant of diens gemachtigde voor elk rechtstreeks voor het hijsen van de last gebruikt type ketting en kabel en voor elk type kabeluiteinde de passende proeven verrichten of laten verrichten."},{"id":"e4","sourceId":"eu-machinery-directive-2006-42","passageId":"p-851996009f9512abcb30cabd","quote":"De in de punten 4.1.2.4 en 4.1.2.5 bepaalde gebruikscoëfficiënten voor componenten zijn niet voldoende voor machines die bestemd zijn voor het heffen of hijsen van personen en moeten in de regel worden verdubbeld."},{"id":"e5","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-26ead602469a1923ba8f064a","quote":"Richtlijn 2006/42/EG wordt met ingang van ►C1 20 januari 2027 ◄ ingetrokken."},{"id":"e6","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-bd60525390b43d8906f5cfe8","quote":"De lidstaten belemmeren niet dat producten die vóór ►C1 20 januari 2027 ◄ overeenkomstig Richtlijn 2006/42/EG in de handel zijn gebracht, op de markt worden aangeboden."},{"id":"e7","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a06daab11490f2b92f419673","quote":"Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ ."},{"id":"e8","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-134b4650c569fd5d76d35979","quote":"Rectificatie, PB L 169, 4.7.2023, blz. 35 ((EU) 2023/1230)"}],"actor":{"text":"Manufacturer of the machinery or its authorised representative, for chains used on the machinery under Annex I point 4.1.2.4 (sheaves, drums, rollers, ropes and chains), including chains used directly for lifting the load.","evidenceIds":["e1","e2","e3"]},"action":{"text":"Choose a working coefficient ensuring adequate safety; the normal value is four, rather than an unconditional minimum.","evidenceIds":["e1"]},"exceptions":[{"text":"Machinery intended for lifting persons: the working coefficients set in points 4.1.2.4 and 4.1.2.5 are not sufficient and must, as a general rule, be doubled (Annex I point 6.1.1).","evidenceIds":["e4"]}],"timing":[{"text":"Last day: 19 January 2027. Regulation (EU) 2023/1230 repeals the Directive with effect from 20 January 2027 (Article 51(2); date as corrected by corrigendum C1, OJ L 169, 4.7.2023, p. 35).","evidenceIds":["e5","e8"]},{"text":"From 20 January 2027 Regulation (EU) 2023/1230 applies (Article 54); its own requirements are not stated in this record.","evidenceIds":["e7"]},{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e6"]}],"quantities":[{"text":"Working coefficient of lifting chains: as a general rule 4; for machinery intended for lifting persons, as a general rule doubled (point 6.1.1).","evidenceIds":["e1","e4"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","Manufacturer product obligations; check Belgian implementation and machinery regulation transition. No executable rule.","LR5 improvement 2026-12-26: actor narrowed to the manufacturer of the machinery on which the chains are used under point 4.1.2.4; the point 6.1.1 rule for machinery intended for lifting persons (coefficients as a general rule doubled) added as an exception and to the quantity. Chains used as lifting accessories follow point 4.1.2.5(b) (short-link welded chains, coefficient as a general rule 4), which this record does not state.","LR5 improvement 2026-12-26: end of application added from the archived Dutch text of Regulation (EU) 2023/1230 (Articles 51(2), 52(1) and 54, corrigendum C1); the Directive requirement applies until 19 January 2027. Article 52(1) covers products placed on the market before 20 January 2027; it does not mention machinery first put into service from that day without having been placed on the market.","Related record on the Regulation: lk-db6083d0-4362-4c6c-8afe-5574611e55eb."],"legalValidity":{"applicationUntil":{"status":"KNOWN","value":"2027-01-20","evidenceIds":["e5","e8"],"note":"Exclusive; the last day is 19 January 2027. Regulation (EU) 2023/1230, Article 51(2), repeals the Directive with effect from 20 January 2027, the date as corrected by corrigendum C1."},"transitional":[{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e6"]}],"verifiedOn":"2026-12-26"}}
```

## lk-c0bc443d-5410-4be6-8977-798ae5222056

- inputSha256: `e8ade440b4bf7585a7ca9cc8ea4c6c7574fcf85a683ca4bfa930d955e2a62a06`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-851996009f9512abcb30cabd (context), eu-machinery-directive-2006-42/p-bac9f24bd11e80fc2b7a7fd3 (cited), eu-machinery-directive-2006-42/p-70d911b07c1b2c4e88260444 (context), eu-machinery-regulation-2023-1230/p-58f086783b2cfe1429105f78 (context), eu-machinery-regulation-2023-1230/p-26ead602469a1923ba8f064a (cited), eu-machinery-regulation-2023-1230/p-bd60525390b43d8906f5cfe8 (cited), eu-machinery-regulation-2023-1230/p-ab77056e3d31317fb839b4f1 (context), eu-machinery-regulation-2023-1230/p-a06daab11490f2b92f419673 (cited), eu-machinery-regulation-2023-1230/p-675aef8eeba53e2d08597e00 (context), eu-machinery-regulation-2023-1230/p-db41a88cfdc049dcde96a703 (context), eu-machinery-regulation-2023-1230/p-134b4650c569fd5d76d35979 (cited), eu-machinery-regulation-2023-1230/p-909fa74a6da28427fa26b1fa (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c0bc443d-5410-4be6-8977-798ae5222056","kind":"obligation","title":"Until 19 January 2027: Directive: person-lifting load control regardless of thresholds","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-bac9f24bd11e80fc2b7a7fd3","quote":"De eisen van punt 4.2.2 zijn van toepassing ongeacht de waarden van de maximale werklast en van het maximale kantelmoment, tenzij de fabrikant kan aantonen dat er geen risico voor overbelasting of kantelen bestaat."},{"id":"e2","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-26ead602469a1923ba8f064a","quote":"Richtlijn 2006/42/EG wordt met ingang van ►C1 20 januari 2027 ◄ ingetrokken."},{"id":"e3","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-bd60525390b43d8906f5cfe8","quote":"De lidstaten belemmeren niet dat producten die vóór ►C1 20 januari 2027 ◄ overeenkomstig Richtlijn 2006/42/EG in de handel zijn gebracht, op de markt worden aangeboden."},{"id":"e4","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a06daab11490f2b92f419673","quote":"Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ ."},{"id":"e5","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-134b4650c569fd5d76d35979","quote":"Rectificatie, PB L 169, 4.7.2023, blz. 35 ((EU) 2023/1230)"}],"actor":{"text":"Manufacturer or authorised representative within the scope of the cited machinery directive provision","evidenceIds":["e1"]},"action":{"text":"Apply point 4.2.2 regardless of maximum working load and maximum overturning moment unless manufacturer demonstrates no overload or overturning risk.","evidenceIds":["e1"]},"conditions":[{"text":"Person-lifting machinery powered by a source other than human effort, as indicated by surrounding heading.","evidenceIds":["e1"]}],"exceptions":[{"text":"Manufacturer demonstrates absence of overload or overturning risk.","evidenceIds":["e1"]}],"timing":[{"text":"Last day: 19 January 2027. Regulation (EU) 2023/1230 repeals the Directive with effect from 20 January 2027 (Article 51(2); date as corrected by corrigendum C1, OJ L 169, 4.7.2023, p. 35).","evidenceIds":["e2","e5"]},{"text":"From 20 January 2027 Regulation (EU) 2023/1230 applies (Article 54); its own requirements are not stated in this record.","evidenceIds":["e4"]},{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e3"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","Directive 2006/42/EC must be read with applicable national transposition and transition to Regulation (EU) 2023/1230. Manufacturer design and documentation duties are not automatically site employer duties. No executable rule.","LR5 improvement 2026-12-26: end of application added from the archived Dutch text of Regulation (EU) 2023/1230 (Articles 51(2), 52(1) and 54, corrigendum C1); the Directive requirement applies until 19 January 2027. Article 52(1) covers products placed on the market before 20 January 2027; it does not mention machinery first put into service from that day without having been placed on the market.","Related record on the Regulation: lk-7a950706-09c4-48b3-a0a2-f273964dbb38."],"legalValidity":{"applicationUntil":{"status":"KNOWN","value":"2027-01-20","evidenceIds":["e2","e5"],"note":"Exclusive; the last day is 19 January 2027. Regulation (EU) 2023/1230, Article 51(2), repeals the Directive with effect from 20 January 2027, the date as corrected by corrigendum C1."},"transitional":[{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e3"]}],"verifiedOn":"2026-12-26"}}
```

## lk-c6afcd70-1bf3-4f4a-af89-87725f5294db

- inputSha256: `0fb9c9415955f97a5d3bf6c97d35963ce51c492626351361672e0a7167d0a2c9`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-5ce1c2c4c0402e201ec1f653 (context), eu-machinery-directive-2006-42/p-08e9d744b30d176880638d72 (cited), eu-machinery-directive-2006-42/p-f035a7b7ccec3d744a6c5cea (cited), eu-machinery-directive-2006-42/p-78ba41d93c7fd1f22faeee60 (context), eu-machinery-regulation-2023-1230/p-58f086783b2cfe1429105f78 (context), eu-machinery-regulation-2023-1230/p-26ead602469a1923ba8f064a (cited), eu-machinery-regulation-2023-1230/p-bd60525390b43d8906f5cfe8 (cited), eu-machinery-regulation-2023-1230/p-ab77056e3d31317fb839b4f1 (context), eu-machinery-regulation-2023-1230/p-a06daab11490f2b92f419673 (cited), eu-machinery-regulation-2023-1230/p-675aef8eeba53e2d08597e00 (context), eu-machinery-regulation-2023-1230/p-db41a88cfdc049dcde96a703 (context), eu-machinery-regulation-2023-1230/p-134b4650c569fd5d76d35979 (cited), eu-machinery-regulation-2023-1230/p-909fa74a6da28427fa26b1fa (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c6afcd70-1bf3-4f4a-af89-87725f5294db","kind":"obligation","title":"Until 19 January 2027: Directive: lifting accessory material identification","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-08e9d744b30d176880638d72","quote":"identificatie van het materiaal wanneer deze informatie nodig is met het oog op het veilige gebruik ervan,"},{"id":"e2","sourceId":"eu-machinery-directive-2006-42","passageId":"p-08e9d744b30d176880638d72","quote":"Hijs- en hefgereedschappen moeten de volgende informatie dragen:"},{"id":"e3","sourceId":"eu-machinery-directive-2006-42","passageId":"p-f035a7b7ccec3d744a6c5cea","quote":"Indien het onmogelijk is deze informatie op de hijs- of hefgereedschappen aan te brengen, moet de in de eerste alinea vermelde informatie worden aangebracht op een etiket of een ander gelijkwaardig middel en stevig aan het gereedschap worden bevestigd."},{"id":"e4","sourceId":"eu-machinery-directive-2006-42","passageId":"p-f035a7b7ccec3d744a6c5cea","quote":"De informatie moet leesbaar zijn en moet aangebracht worden op een plaats waar zij niet kan verdwijnen als gevolg van slijtage en waar zij geen gevaar vormt voor de sterkte van het gereedschap."},{"id":"e5","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-26ead602469a1923ba8f064a","quote":"Richtlijn 2006/42/EG wordt met ingang van ►C1 20 januari 2027 ◄ ingetrokken."},{"id":"e6","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-bd60525390b43d8906f5cfe8","quote":"De lidstaten belemmeren niet dat producten die vóór ►C1 20 januari 2027 ◄ overeenkomstig Richtlijn 2006/42/EG in de handel zijn gebracht, op de markt worden aangeboden."},{"id":"e7","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a06daab11490f2b92f419673","quote":"Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ ."},{"id":"e8","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-134b4650c569fd5d76d35979","quote":"Rectificatie, PB L 169, 4.7.2023, blz. 35 ((EU) 2023/1230)"}],"actor":{"text":"Manufacturer of lifting accessories","evidenceIds":["e1"]},"action":{"text":"Mark the lifting accessory with identification of its material where that information is needed for safe use (Annex I point 4.3.2).","evidenceIds":["e1","e2"]},"conditions":[{"text":"Where the information cannot be put on the lifting accessory itself, it must be displayed on a label or other equivalent means securely fixed to the accessory.","evidenceIds":["e3"]},{"text":"The information must be legible and located where it cannot disappear through wear and does not jeopardise the strength of the accessory.","evidenceIds":["e4"]}],"timing":[{"text":"Last day: 19 January 2027. Regulation (EU) 2023/1230 repeals the Directive with effect from 20 January 2027 (Article 51(2); date as corrected by corrigendum C1, OJ L 169, 4.7.2023, p. 35).","evidenceIds":["e5","e8"]},{"text":"From 20 January 2027 Regulation (EU) 2023/1230 applies (Article 54); its own requirements are not stated in this record.","evidenceIds":["e7"]},{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e6"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","Manufacturer product obligations; check Belgian implementation and machinery regulation transition. No executable rule.","LR5 improvement 2026-12-26: action states that the information is borne on the lifting accessory, with the label alternative and the legibility and placement requirements of point 4.3.2. The other item of point 4.3.2, the maximum working load, is not stated here.","LR5 improvement 2026-12-26: end of application added from the archived Dutch text of Regulation (EU) 2023/1230 (Articles 51(2), 52(1) and 54, corrigendum C1); the Directive requirement applies until 19 January 2027. Article 52(1) covers products placed on the market before 20 January 2027; it does not mention machinery first put into service from that day without having been placed on the market."],"legalValidity":{"applicationUntil":{"status":"KNOWN","value":"2027-01-20","evidenceIds":["e5","e8"],"note":"Exclusive; the last day is 19 January 2027. Regulation (EU) 2023/1230, Article 51(2), repeals the Directive with effect from 20 January 2027, the date as corrected by corrigendum C1."},"transitional":[{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e6"]}],"verifiedOn":"2026-12-26"}}
```

## lk-c81faafb-b7f2-4c63-ab5d-07760c41fdba

- inputSha256: `c378df51856c58d360aa023592d631b977b9d315e0ff9e798cd57a844fe46eca`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-2c9f989af39c0eb51f4086e8 (context), eu-machinery-directive-2006-42/p-e8ac18cd8d1f0ca68022d498 (cited), eu-machinery-directive-2006-42/p-59ebe0960a9fea20794eae1d (context), eu-machinery-directive-2006-42/p-e3a40ed350dc690956c1f770 (context), eu-machinery-directive-2006-42/p-59600590ae86543e3ea22cbb (cited), eu-machinery-directive-2006-42/p-a27051d422b400d1e9eb18f8 (context), eu-machinery-regulation-2023-1230/p-58f086783b2cfe1429105f78 (context), eu-machinery-regulation-2023-1230/p-26ead602469a1923ba8f064a (cited), eu-machinery-regulation-2023-1230/p-bd60525390b43d8906f5cfe8 (cited), eu-machinery-regulation-2023-1230/p-ab77056e3d31317fb839b4f1 (context), eu-machinery-regulation-2023-1230/p-a06daab11490f2b92f419673 (cited), eu-machinery-regulation-2023-1230/p-675aef8eeba53e2d08597e00 (context), eu-machinery-regulation-2023-1230/p-db41a88cfdc049dcde96a703 (context), eu-machinery-regulation-2023-1230/p-134b4650c569fd5d76d35979 (cited), eu-machinery-regulation-2023-1230/p-909fa74a6da28427fa26b1fa (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c81faafb-b7f2-4c63-ab5d-07760c41fdba","kind":"obligation","title":"Until 19 January 2027: Directive: visible and indelible machinery warnings","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-e8ac18cd8d1f0ca68022d498","quote":"Elke machine moet, daar waar dat nodig is voor de veiligheid en gezondheid van personen, zijn uitgerust met signalisatie en/of met bordjes met aanwijzingen omtrent het gebruik, het afstellen en het onderhoud. Die middelen moeten zodanig zijn gekozen, ontworpen en uitgevoerd dat ze duidelijk zichtbaar en onuitwisbaar zijn."},{"id":"e2","sourceId":"eu-machinery-directive-2006-42","passageId":"p-59600590ae86543e3ea22cbb","quote":"3. AANVULLENDE ESSENTIËLE VEILIGHEIDS- EN GEZONDHEIDSEISEN OM DE GEVAREN TE VERHELPEN TE WIJTEN AAN DE MOBILITEIT VAN MACHINES"},{"id":"e3","sourceId":"eu-machinery-directive-2006-42","passageId":"p-59600590ae86543e3ea22cbb","quote":"Machines waaraan gevaren in verband met de mobiliteit zijn verbonden, moeten aan alle in dit hoofdstuk opgenomen essentiële veiligheids- en gezondheidseisen voldoen (zie Algemene beginselen, punt 4)."},{"id":"e4","sourceId":"eu-machinery-directive-2006-42","passageId":"p-e8ac18cd8d1f0ca68022d498","quote":"3.6.1. Signalisatie, signalen en waarschuwingen"},{"id":"e5","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-26ead602469a1923ba8f064a","quote":"Richtlijn 2006/42/EG wordt met ingang van ►C1 20 januari 2027 ◄ ingetrokken."},{"id":"e6","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-bd60525390b43d8906f5cfe8","quote":"De lidstaten belemmeren niet dat producten die vóór ►C1 20 januari 2027 ◄ overeenkomstig Richtlijn 2006/42/EG in de handel zijn gebracht, op de markt worden aangeboden."},{"id":"e7","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a06daab11490f2b92f419673","quote":"Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ ."},{"id":"e8","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-134b4650c569fd5d76d35979","quote":"Rectificatie, PB L 169, 4.7.2023, blz. 35 ((EU) 2023/1230)"}],"actor":{"text":"Manufacturer of mobile machinery.","evidenceIds":["e1"]},"action":{"text":"Provide visible, indelible signs or instruction plates for use, adjustment and maintenance where necessary for health and safety.","evidenceIds":["e1"]},"conditions":[{"text":"Annex I Part 3 (point 3.6.1): machinery presenting hazards due to its mobility, not all machinery.","evidenceIds":["e2","e3","e4"]}],"timing":[{"text":"Last day: 19 January 2027. Regulation (EU) 2023/1230 repeals the Directive with effect from 20 January 2027 (Article 51(2); date as corrected by corrigendum C1, OJ L 169, 4.7.2023, p. 35).","evidenceIds":["e5","e8"]},{"text":"From 20 January 2027 Regulation (EU) 2023/1230 applies (Article 54); its own requirements are not stated in this record.","evidenceIds":["e7"]},{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e6"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","Manufacturer product obligations; check Belgian implementation and machinery regulation transition. No executable rule.","LR5 improvement 2026-12-26: scope condition added; point 3.6.1 sits in Annex I Part 3, which covers machinery presenting hazards due to its mobility.","LR5 improvement 2026-12-26: end of application added from the archived Dutch text of Regulation (EU) 2023/1230 (Articles 51(2), 52(1) and 54, corrigendum C1); the Directive requirement applies until 19 January 2027. Article 52(1) covers products placed on the market before 20 January 2027; it does not mention machinery first put into service from that day without having been placed on the market."],"legalValidity":{"applicationUntil":{"status":"KNOWN","value":"2027-01-20","evidenceIds":["e5","e8"],"note":"Exclusive; the last day is 19 January 2027. Regulation (EU) 2023/1230, Article 51(2), repeals the Directive with effect from 20 January 2027, the date as corrected by corrigendum C1."},"transitional":[{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e6"]}],"verifiedOn":"2026-12-26"}}
```

## lk-d2b2c4f6-fc87-4c33-9ef9-78928f8503d8

- inputSha256: `ce1c963180811522262619f40454889cf7557d7eb73e284d705d22f8d7399acd`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-9898ac6a79d5f076470ac7ac (context), eu-machinery-directive-2006-42/p-30cec0516e9f0e7000be71c8 (cited), eu-machinery-directive-2006-42/p-b22e0002183a0e61222d75ab (context), eu-machinery-regulation-2023-1230/p-58f086783b2cfe1429105f78 (context), eu-machinery-regulation-2023-1230/p-26ead602469a1923ba8f064a (cited), eu-machinery-regulation-2023-1230/p-bd60525390b43d8906f5cfe8 (cited), eu-machinery-regulation-2023-1230/p-ab77056e3d31317fb839b4f1 (context), eu-machinery-regulation-2023-1230/p-a06daab11490f2b92f419673 (cited), eu-machinery-regulation-2023-1230/p-675aef8eeba53e2d08597e00 (context), eu-machinery-regulation-2023-1230/p-db41a88cfdc049dcde96a703 (context), eu-machinery-regulation-2023-1230/p-134b4650c569fd5d76d35979 (cited), eu-machinery-regulation-2023-1230/p-909fa74a6da28427fa26b1fa (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d2b2c4f6-fc87-4c33-9ef9-78928f8503d8","kind":"obligation","title":"Until 19 January 2027: Directive: multi-leg sling working load calculation","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-30cec0516e9f0e7000be71c8","quote":"de maximale werklast van een meerwegstrop wordt berekend op basis van de gebruikscoëfficiënt van de zwakste draad, het aantal draden en een verminderingsfactor die afhangt van de wijze waarop de last wordt aangeslagen;"},{"id":"e2","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-26ead602469a1923ba8f064a","quote":"Richtlijn 2006/42/EG wordt met ingang van ►C1 20 januari 2027 ◄ ingetrokken."},{"id":"e3","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-bd60525390b43d8906f5cfe8","quote":"De lidstaten belemmeren niet dat producten die vóór ►C1 20 januari 2027 ◄ overeenkomstig Richtlijn 2006/42/EG in de handel zijn gebracht, op de markt worden aangeboden."},{"id":"e4","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a06daab11490f2b92f419673","quote":"Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ ."},{"id":"e5","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-134b4650c569fd5d76d35979","quote":"Rectificatie, PB L 169, 4.7.2023, blz. 35 ((EU) 2023/1230)"}],"actor":{"text":"Manufacturer of multi-leg lifting slings.","evidenceIds":["e1"]},"action":{"text":"Calculate maximum working load using the weakest strand's working coefficient, number of strands and reduction factor dependent on how the load is slung.","evidenceIds":["e1"]},"timing":[{"text":"Last day: 19 January 2027. Regulation (EU) 2023/1230 repeals the Directive with effect from 20 January 2027 (Article 51(2); date as corrected by corrigendum C1, OJ L 169, 4.7.2023, p. 35).","evidenceIds":["e2","e5"]},{"text":"From 20 January 2027 Regulation (EU) 2023/1230 applies (Article 54); its own requirements are not stated in this record.","evidenceIds":["e4"]},{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e3"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","Manufacturer product obligations; check Belgian implementation and machinery regulation transition. No executable rule.","LR5 improvement 2026-12-26: end of application added from the archived Dutch text of Regulation (EU) 2023/1230 (Articles 51(2), 52(1) and 54, corrigendum C1); the Directive requirement applies until 19 January 2027. Article 52(1) covers products placed on the market before 20 January 2027; it does not mention machinery first put into service from that day without having been placed on the market."],"legalValidity":{"applicationUntil":{"status":"KNOWN","value":"2027-01-20","evidenceIds":["e2","e5"],"note":"Exclusive; the last day is 19 January 2027. Regulation (EU) 2023/1230, Article 51(2), repeals the Directive with effect from 20 January 2027, the date as corrected by corrigendum C1."},"transitional":[{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e3"]}],"verifiedOn":"2026-12-26"}}
```

## lk-d34183e1-c060-45d3-bc11-06835b259b8a

- inputSha256: `aac7051d4db57d30feb88da5f26f2e53b39d02ce0bbb734c87cff2185f049f7e`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-71d07508087de5c8675431d7 (context), eu-machinery-directive-2006-42/p-a8cf2320dd6bf00fd05b0266 (cited), eu-machinery-directive-2006-42/p-8eac84e920379f74701b5735 (context), eu-machinery-regulation-2023-1230/p-58f086783b2cfe1429105f78 (context), eu-machinery-regulation-2023-1230/p-26ead602469a1923ba8f064a (cited), eu-machinery-regulation-2023-1230/p-bd60525390b43d8906f5cfe8 (cited), eu-machinery-regulation-2023-1230/p-ab77056e3d31317fb839b4f1 (context), eu-machinery-regulation-2023-1230/p-a06daab11490f2b92f419673 (cited), eu-machinery-regulation-2023-1230/p-675aef8eeba53e2d08597e00 (context), eu-machinery-regulation-2023-1230/p-db41a88cfdc049dcde96a703 (context), eu-machinery-regulation-2023-1230/p-134b4650c569fd5d76d35979 (cited), eu-machinery-regulation-2023-1230/p-909fa74a6da28427fa26b1fa (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d34183e1-c060-45d3-bc11-06835b259b8a","kind":"obligation","title":"Until 19 January 2027: Directive: sound pressure measurement without defined workplaces","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-a8cf2320dd6bf00fd05b0266","quote":"Wanneer de werkplek of werkplekken niet of niet kunnen worden bepaald, moet de meting van het A-gewogen geluidsdrukniveau worden verricht op 1 m van het machine-oppervlak en op een hoogte van 1,60 m boven het grondvlak of het toegangsplatform. De positie en de waarde van de maximale geluidsdruk moeten worden aangegeven."},{"id":"e2","sourceId":"eu-machinery-directive-2006-42","passageId":"p-a8cf2320dd6bf00fd05b0266","quote":"Als specifieke richtlijnen van de Gemeenschap andere voorschriften geven voor het meten van het geluidsdruk- of geluidsvermogenniveau, moeten deze richtlijnen worden toegepast en zijn de desbetreffende bepalingen van dit punt niet van toepassing"},{"id":"e3","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-26ead602469a1923ba8f064a","quote":"Richtlijn 2006/42/EG wordt met ingang van ►C1 20 januari 2027 ◄ ingetrokken."},{"id":"e4","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-bd60525390b43d8906f5cfe8","quote":"De lidstaten belemmeren niet dat producten die vóór ►C1 20 januari 2027 ◄ overeenkomstig Richtlijn 2006/42/EG in de handel zijn gebracht, op de markt worden aangeboden."},{"id":"e5","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a06daab11490f2b92f419673","quote":"Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ ."},{"id":"e6","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-134b4650c569fd5d76d35979","quote":"Rectificatie, PB L 169, 4.7.2023, blz. 35 ((EU) 2023/1230)"}],"actor":{"text":"Manufacturer or authorised representative within the scope of the cited machinery directive provision","evidenceIds":["e1"]},"action":{"text":"Measure A-weighted sound pressure one metre from machine surface and 1.60 metres above ground or access platform, specifying maximum sound pressure position and value.","evidenceIds":["e1"]},"conditions":[{"text":"Workplace or workplaces are not or cannot be defined.","evidenceIds":["e1"]}],"exceptions":[{"text":"Where specific Community directives lay down other requirements for measuring sound pressure or sound power levels, those directives apply and the corresponding provisions of this point do not.","evidenceIds":["e2"]}],"timing":[{"text":"Last day: 19 January 2027. Regulation (EU) 2023/1230 repeals the Directive with effect from 20 January 2027 (Article 51(2); date as corrected by corrigendum C1, OJ L 169, 4.7.2023, p. 35).","evidenceIds":["e3","e6"]},{"text":"From 20 January 2027 Regulation (EU) 2023/1230 applies (Article 54); its own requirements are not stated in this record.","evidenceIds":["e5"]},{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e4"]}],"quantities":[{"text":"1 m from machine surface; 1.60 m above ground or access platform.","evidenceIds":["e1"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","Directive 2006/42/EC must be read with applicable national transposition and transition to Regulation (EU) 2023/1230. Manufacturer design and documentation duties are not automatically site employer duties. No executable rule.","LR5 improvement 2026-12-26: end of application added from the archived Dutch text of Regulation (EU) 2023/1230 (Articles 51(2), 52(1) and 54, corrigendum C1); the Directive requirement applies until 19 January 2027. Article 52(1) covers products placed on the market before 20 January 2027; it does not mention machinery first put into service from that day without having been placed on the market."],"legalValidity":{"applicationUntil":{"status":"KNOWN","value":"2027-01-20","evidenceIds":["e3","e6"],"note":"Exclusive; the last day is 19 January 2027. Regulation (EU) 2023/1230, Article 51(2), repeals the Directive with effect from 20 January 2027, the date as corrected by corrigendum C1."},"transitional":[{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e4"]}],"verifiedOn":"2026-12-26"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### eu-machinery-regulation-2023-1230 p-bca7cd1444230586cce761ad (context by lk-719298bb-6914-4ca5-a449-b68b27d4d714)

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

### eu-machinery-regulation-2023-1230 p-eb6494963134e48457d868aa (cited by lk-719298bb-6914-4ca5-a449-b68b27d4d714)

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

### eu-machinery-regulation-2023-1230 p-49d3530850faec79943018a5 (context by lk-719298bb-6914-4ca5-a449-b68b27d4d714)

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

### eu-machinery-directive-2006-42 p-2c9f989af39c0eb51f4086e8 (context by lk-a94a01d1-65d7-420c-95e3-1acee5ef4d4b, lk-a9cdccf9-caf4-43c7-8cca-9e97b2407596, lk-c81faafb-b7f2-4c63-ab5d-07760c41fdba)

```text
Wanneer bij een machine met eigen aandrijving, met daarop een bestuurder, bediener(s) of andere persoon of personen, gevaar voor omvallen of kantelen bestaat, moet de machine van een passende beschermingsstructuur zijn voorzien, tenzij daardoor een groter risico ontstaat.
Deze structuur moet zodanig zijn dat zij bij omvallen of kantelen de persoon of personen die zich op de machine bevinden, een doeltreffend vervormingsbeperkend volume garandeert.
Om te verifiëren of de structuur aan de eis van de tweede alinea voldoet, moet de fabrikant of zijn gemachtigde voor elk type inrichting passende proeven verrichten of laten verrichten.
3.4.4. Risico's ten gevolge van vallende voorwerpen
Wanneer bij een machine met eigen aandrijving met daarop een bestuurder, bediener(s) of andere persoon of personen, een risico bestaat door vallende voorwerpen of materialen, moet in het ontwerp en de bouw van de machine met dit risico rekening zijn gehouden en moet de machine, indien de afmetingen dit toelaten, van een passende beschermingsstructuur zijn voorzien.
Deze structuur moet zodanig zijn dat zij personen bij het vallen van voorwerpen of materialen een doeltreffend vervormingsbeperkend volume garandeert.
Om te verifiëren of de structuur aan de eis van de tweede alinea voldoet, moet de fabrikant of zijn gemachtigde voor elk type structuur passende proeven verrichten of laten verrichten.
3.4.5. Risico's ten gevolge van toegangsmiddelen
Handgrepen en voetsteunen moeten zodanig zijn ontworpen, gebouwd en geplaatst dat de bedieners deze instinctief gebruiken en niet bedieningsorganen gebruiken als hulpmiddel om toegang te verkrijgen.
3.4.6. Risico's ten gevolge van de trekhaak (inrichting)
Elke machine die als trekker wordt gebruikt of zelf moet worden voortgetrokken, moet zijn uitgerust met een trekhaakvoorziening of koppeling die zodanig is ontworpen, gebouwd en aangebracht dat het koppelen en loskoppelen gemakkelijk en veilig geschiedt en het ongewild losraken tijdens gebruik wordt voorkomen.
Voorzover dit met het oog op de trekstangbelasting vereist is, moeten deze machines zijn uitgerust met een ondersteuning waarvan het draagvlak op de belasting en het terrein is afgestemd.
3.4.7. Risico's ten gevolge van de krachtoverbrenging tussen een machine (of trekker) met eigen aandrijving en de aangedreven machine
Verwijderbare mechanische overbrengingssystemen die de verbinding moeten vormen tussen een machine met eigen aandrijving (of een trekker) en de eerste vaste aslager van de aangedreven machine, moeten zo zijn ontworpen en gebouwd dat ieder tijdens de werking bewegend deel over zijn gehele lengte wordt afgeschermd.
Aan de zijde van de machine met eigen aandrijving (of de trekker) moet de aftakas waaraan het verwijderbare mechanische overbrengingssysteem is gekoppeld, zijn beveiligd hetzij met behulp van een aan deze machine (of trekker) bevestigde en daarmee verbonden afscherming hetzij door een andere inrichting die een gelijkwaardige bescherming verzekert.
Deze afscherming moet geopend kunnen worden om toegang te krijgen tot het verwijderbare overbrengingssysteem. Wanneer de afscherming is geïnstalleerd, moet er voldoende plaats vrij blijven om te voorkomen dat de afscherming wordt beschadigd door de aandrijfas wanneer de machine (of de trekker) zich voortbeweegt.
Aan de zijde van de aangedreven machine moet de aangedreven as geplaatst zijn in een beveiligingshuis dat aan de voortgetrokken machine is bevestigd.
Bij een cardanoverbrenging mag een koppelbegrenzer of een vrijloop uitsluitend worden toegepast aan de zijde van de koppeling aan de aangedreven machine. In dit geval moet op het verwijderbare mechanische overbrengingssysteem de monteerrichting worden aangegeven.
Elke aangedreven machine waarvan voor de werking een verwijderbaar mechanisch overbrengingssysteem nodig is dat haar verbindt met een machine met eigen aandrijving (of met een trekker), moet van een zodanig koppelsysteem voor het verwijderbare mechanische overbrengingssysteem zijn voorzien dat bij ontkoppeling van de machine het verwijderbare mechanische overbrengingssysteem en zijn afscherming niet beschadigd kunnen worden door contact met de grond of een onderdeel van de machine.
De uitwendige delen van de beschermingsvoorziening moeten zodanig zijn ontworpen, gebouwd en aangebracht dat ze niet met het verwijderbare mechanische overbrengingssysteem kunnen meedraaien. De overbrenging moet in haar geheel zijn afgeschermd tot aan de uiteinden waar de binnenste vorken zich bevinden in het geval van een enkelvoudige cardankoppeling en ten minste tot het midden van de buitenste verbinding(en) in het geval van een zogenaamde groothoekcardankoppeling.
```

### eu-machinery-directive-2006-42 p-e8ac18cd8d1f0ca68022d498 (cited by lk-a94a01d1-65d7-420c-95e3-1acee5ef4d4b, lk-c81faafb-b7f2-4c63-ab5d-07760c41fdba)

```text
Indien zich toegangen tot de werkplekken in de nabijheid van het verwijderbare mechanische overbrengingssysteem bevinden, moeten deze zo zijn ontworpen en gebouwd dat de afschermingen van deze assen niet als opstap kunnen worden gebruikt, tenzij zij daartoe zijn ontworpen en gebouwd.
3.5. MAATREGELEN TER BEVEILIGING TEGEN ANDERE GEVAREN
3.5.1. Risico's ten gevolge van accu's
De behuizing voor de accu moet zodanig zijn ontworpen en gebouwd dat wordt voorkomen dat in geval van kanteling of omslaan, de bediener met opspattend elektrolyt in aanraking komt en dat wordt voorkomen dat de bedieningsruimten met dampen gevuld raken.
De machine moet zodanig zijn ontworpen en gebouwd dat de accu's kunnen worden ontkoppeld door middel van een daarvoor aangebrachte inrichting die gemakkelijk bereikbaar is.
3.5.2. Risico's voor brand
Afhankelijk van de gevaren die de fabrikant voorziet moet de machine, indien de afmetingen ervan dit toelaten:
—
hetzij met gemakkelijk bereikbare brandblusapparaten kunnen worden uitgerust,
—
hetzij zijn voorzien van brandblussystemen die een integrerend deel van de machine uitmaken.
3.5.3. Risico's ten gevolge van emissie van gevaarlijke stoffen
De tweede en derde alinea van punt 1.5.13 zijn niet van toepassing wanneer verstuiving van producten de hoofdfunctie van de machine is. De bediener moet echter worden beschermd tegen het risico van blootstelling aan dergelijke uitgestoten gevaarlijke stoffen.
3.6. INFORMATIE EN AANDUIDING
3.6.1. Signalisatie, signalen en waarschuwingen
Elke machine moet, daar waar dat nodig is voor de veiligheid en gezondheid van personen, zijn uitgerust met signalisatie en/of met bordjes met aanwijzingen omtrent het gebruik, het afstellen en het onderhoud. Die middelen moeten zodanig zijn gekozen, ontworpen en uitgevoerd dat ze duidelijk zichtbaar en onuitwisbaar zijn.
Onverminderd de bepalingen van de wegenverkeerswetgeving moeten machines met daarop een bestuurder, de volgende uitrusting hebben:
—
een geluidsignaleerinrichting om personen te kunnen waarschuwen,
—
```

### eu-machinery-directive-2006-42 p-59ebe0960a9fea20794eae1d (context by lk-a94a01d1-65d7-420c-95e3-1acee5ef4d4b, lk-c81faafb-b7f2-4c63-ab5d-07760c41fdba)

```text
een lichtsignaleringssysteem dat is afgestemd op de voorziene gebruiksomstandigheden; deze laatste eis is niet van toepassing op machines die uitsluitend voor ondergrondswerkzaamheden zijn bestemd en die geen elektriciteit verbruiken,
—
indien nodig, een aangepaste verbinding tussen de aanhanger en de machine om de signalen te doen werken.
Wanneer bij gebruik van op afstand bestuurde machines onder normale gebruiksomstandigheden personen gevaar lopen gestoten of verpletterd te worden, moeten deze machines van passende middelen zijn voorzien om hun bewegingen te signaleren of van middelen om personen tegen die risico's te beschermen. Dit geldt ook voor machines waarvan het gebruik een systematische herhaling van voor- en achteruitbewegingen op één lijn impliceert en wanneer de bestuurder geen rechtstreeks zicht heeft op de zone achter de machine.
De machine moet zodanig gebouwd zijn dat een ongewilde buitendienststelling van de waarschuwings- en signaleringsinrichtingen onmogelijk is. Als dit met het oog op de veiligheid noodzakelijk is, moeten deze inrichtingen zijn uitgerust met middelen aan de hand waarvan men kan opmaken of alles goed functioneert en die de bediener opmerkzaam maken op elk defect.
Indien de bewegingen van een machine of bijbehorend gereedschap bijzondere gevaren met zich meebrengen, moet op de machine een opschrift zijn aangebracht dat op voldoende afstand leesbaar is voor iemand die de machine nadert en hem in verband met zijn veiligheid verbiedt zich tijdens de werkzaamheden in de nabijheid van de machine te begeven.
3.6.2. Merktekens
Elke machine moet goed leesbaar en onuitwisbaar de volgende aanduidingen hebben:
—
het nominale vermogen uitgedrukt in kilowatt (kW),
—
de massa van de meest gangbare configuratie uitgedrukt in kilogram (kg);
en zo nodig:
—
de voorziene maximale trekkracht op de trekhaak, uitgedrukt in Newton (N),
—
de voorziene maximale verticale belasting op de trekhaak, uitgedrukt in Newton (N).
3.6.3. Gebruiksaanwijzing
3.6.3.1. Risico's ten gevolge van trillingen
In de gebruiksaanwijzing moeten de volgende gegevens worden vermeld betreffende de trillingen die door de machine worden doorgegeven aan het hand-armstelsel dan wel aan het gehele lichaam:
```

### eu-machinery-directive-2006-42 p-e3a40ed350dc690956c1f770 (context by lk-a94a01d1-65d7-420c-95e3-1acee5ef4d4b, lk-a9cdccf9-caf4-43c7-8cca-9e97b2407596, lk-c81faafb-b7f2-4c63-ab5d-07760c41fdba)

```text
2.4.10. Gebruiksaanwijzing
De gebruiksaanwijzing moet de volgende informatie verschaffen:
a)
voorzorgsmaatregelen die bij het mengen, laden, toedienen, leegmaken, schoonmaken en bij onderhouds- en transportwerkzaamheden moeten worden genomen om verontreiniging van het milieu te voorkomen;
b)
gedetailleerde gebruiksomstandigheden voor de verschillende beoogde gebruiksomgevingen, met inbegrip van de daarmee gepaard gaande voorbereiding en vereiste instelling om ervoor te zorgen dat het pesticide wordt afgezet op doelgebieden, verliezen op andere gebieden tot een minimum worden beperkt en drift van pesticiden in het milieu voorkomen wordt, en, in voorkomend geval, om een gelijkmatige verspreiding, en homogene afzetting van het pesticide te verzekeren;
c)
de verschillende typen en maten van spuitdoppen, zeven en filters die met de machines kunnen worden gebruikt;
d)
de frequentie van de controles en de criteria en methode voor de vervanging van onderdelen die aan slijtage onderhevig zijn waardoor de correcte werking van de machine wordt beïnvloed, zoals spuitdoppen, zeven en filters;
e)
specificatie van de kalibratie, het dagelijks onderhoud, de winterse voorbereidingswerkzaamheden en andere controles die nodig zijn om de correcte werking van de machine te garanderen;
f)
typen pesticiden die aanleiding kunnen geven tot een verkeerde werking van de machine;
g)
een vermelding dat de bediener op de in punt 2.4.9 vermelde specifieke plaats de naam van het pesticide dat op dat moment in de machine zit, moet aanbrengen;
h)
de aansluiting en het gebruik van speciale apparatuur of toebehoren en de noodzakelijke voorzorgsmaatregelen die moeten worden getroffen;
i)
een vermelding dat de machine onderworpen kan zijn aan nationale eisen betreffende regelmatige controle door daarmee belaste instanties, zoals vastgelegd in Richtlijn 2009/128/EG van het Europees Parlement en de Raad van 21 oktober 2009 tot vaststelling van een kader voor communautaire actie ter verwezenlijking van een duurzaam gebruik van pesticiden ( 11 );
```

### eu-machinery-directive-2006-42 p-59600590ae86543e3ea22cbb (cited by lk-a94a01d1-65d7-420c-95e3-1acee5ef4d4b, lk-a9cdccf9-caf4-43c7-8cca-9e97b2407596, lk-c81faafb-b7f2-4c63-ab5d-07760c41fdba)

```text
j)
de delen van de machine die moeten worden gecontroleerd om de correcte werking ervan te waarborgen;
k)
instructies voor de aansluiting van de nodige meetinstrumenten.
▼B
3. AANVULLENDE ESSENTIËLE VEILIGHEIDS- EN GEZONDHEIDSEISEN OM DE GEVAREN TE VERHELPEN TE WIJTEN AAN DE MOBILITEIT VAN MACHINES
Machines waaraan gevaren in verband met de mobiliteit zijn verbonden, moeten aan alle in dit hoofdstuk opgenomen essentiële veiligheids- en gezondheidseisen voldoen (zie Algemene beginselen, punt 4).
3.1. ALGEMEEN
3.1.1. Definities
a)
„Machine waaraan gevaren in verband met haar mobiliteit zijn verbonden”:
—
een machine waarvan de werking vereist hetzij een mobiliteit bij het werk hetzij een continue of halfcontinue verplaatsing langs een reeks vaste werklocaties,
—
een machine die zonder verplaatsing werkt, maar die kan zijn voorzien van middelen om haar gemakkelijker te doen verplaatsen van de ene plaats naar de andere.
b)
„Bestuurder”: een bediener die belast is met het verplaatsen van een machine. De bestuurder kan hetzij door de machine worden meegevoerd, hetzij de machine te voet begeleiden, hetzij de machine op afstand bedienen.
3.2. WERKPLEKKEN
3.2.1. Bestuurdersplaats
Het zicht vanaf de bestuurdersplaats moet zodanig zijn dat de bestuurder de machine met haar gereedschappen in de voorzienbare werkomstandigheden veilig kan doen werken zonder dat hijzelf of andere personen aan gevaar worden blootgesteld. Indien nodig moeten risico's wegens ontoereikend direct zicht, met behulp van passende middelen worden weggenomen.
```

### eu-machinery-directive-2006-42 p-a27051d422b400d1e9eb18f8 (context by lk-a94a01d1-65d7-420c-95e3-1acee5ef4d4b, lk-a9cdccf9-caf4-43c7-8cca-9e97b2407596, lk-c81faafb-b7f2-4c63-ab5d-07760c41fdba)

```text
De machine waarop de bestuurder wordt meegevoerd, moet zo zijn ontworpen en gebouwd dat er vanaf de bestuurdersplaats geen risico bestaat voor de bestuurder door onopzettelijk contact met de wielen of rupsbanden.
Indien de afmetingen dit toelaten en dit de risico's niet vergroot, moet de bestuurdersplaats van een met de machine meegevoerde bestuurder zodanig zijn ontworpen en gebouwd dat zij met een cabine kan worden uitgerust. De cabine moet een ruimte bevatten waar de voor de bestuurder nodige instructies kunnen worden opgeborgen.
3.2.2. Zitplaatsen
Als het risico bestaat dat door de machine meegevoerde bedieners of andere personen bij kanteling of omslaan kunnen worden geplet tussen de delen van de machine en de grond, met name in geval van machines die zijn uitgerust met een beschermende structuur als bedoeld in punt 3.4.3 of punt 3.4.4, moeten hun zitplaatsen voorzien zijn van of uitgerust worden met een vasthoudsysteem dat de personen op hun zitplaats houdt zonder de noodzakelijke handelingen bij het werk of de bewegingen ten opzichte van de structuur als gevolg van de vering van de zitplaats te belemmeren. Dergelijke beveiligingssystemen moeten niet worden geplaatst indien daardoor risico wordt vergroot.
3.2.3. Plaatsen voor andere personen
Indien in verband met de gebruiksomstandigheden voorzien wordt dat af en toe of regelmatig ook andere personen dan de bestuurder op de machine meegevoerd zullen worden of ermee werken, moeten daarvoor passende plaatsen worden voorzien die het vervoer of het werk zonder risico mogelijk maken.
De tweede en derde alinea van punt 3.2.1 zijn ook van toepassing op plaatsen voorzien voor andere personen dan de bestuurder.
3.3. BESTURINGSSYSTEMEN
Zo nodig moeten maatregelen worden genomen om niet toegelaten gebruik van de bedieningen te verhinderen.
Bij bediening op afstand moet op iedere bedieningsdoos duidelijk zijn aangegeven welke machine(s) vanaf die post worden bediend.
Het systeem voor besturing op afstand moet zo zijn ontworpen en gebouwd dat het alleen uitwerking heeft op:
—
de machine in kwestie,
—
de functies in kwestie.
De op afstand bestuurde machine moet zo zijn ontworpen en gebouwd dat zij uitsluitend reageert op signalen van de desbetreffende besturingsinrichting.
3.3.1. Bedieningsorganen
Vanaf de bestuurdersplaats moet de bestuurder alle bedieningsorganen kunnen bedienen die nodig zijn voor de werking van de machine, behalve voor functies die slechts met behulp van elders gesitueerde bedieningsorganen veilig in werking kunnen worden gesteld. Het gaat dan met name om functies waarvoor andere bedieners dan de bestuurder verantwoordelijk zijn, of om gevallen waarin de bestuurder de bestuurdersplaats moet verlaten om deze veilig te kunnen bedienen.
Eventuele pedalen moeten zo zijn ontworpen, gebouwd en geplaatst dat zij door de bestuurder veilig en met een zo gering mogelijk risico voor verkeerde bediening kunnen worden bediend. Zij moeten van een antisliplaag zijn voorzien en gemakkelijk schoon te maken zijn.
Wanneer de bediening van de bedieningsorganen, met uitzondering van de organen met vaste standen, risico's kan veroorzaken, met name voor gevaarlijke bewegingen, moeten zij in de neutrale stand terugkeren zodra de bediener deze loslaat.
```

### eu-machinery-regulation-2023-1230 p-58f086783b2cfe1429105f78 (context by lk-a94a01d1-65d7-420c-95e3-1acee5ef4d4b, lk-a9cdccf9-caf4-43c7-8cca-9e97b2407596, lk-ac12e59a-3b47-4441-96ae-508a1ada48d6, lk-acec0dbd-ab0e-4dc9-8aa2-913a93f09b9e, lk-b2b131dd-91a6-437b-b967-167a7c216195, lk-c0bc443d-5410-4be6-8977-798ae5222056, lk-c6afcd70-1bf3-4f4a-af89-87725f5294db, lk-c81faafb-b7f2-4c63-ab5d-07760c41fdba, lk-d2b2c4f6-fc87-4c33-9ef9-78928f8503d8, lk-d34183e1-c060-45d3-bc11-06835b259b8a)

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

### eu-machinery-regulation-2023-1230 p-26ead602469a1923ba8f064a (cited by lk-a94a01d1-65d7-420c-95e3-1acee5ef4d4b, lk-a9cdccf9-caf4-43c7-8cca-9e97b2407596, lk-ac12e59a-3b47-4441-96ae-508a1ada48d6, lk-acec0dbd-ab0e-4dc9-8aa2-913a93f09b9e, lk-b2b131dd-91a6-437b-b967-167a7c216195, lk-c0bc443d-5410-4be6-8977-798ae5222056, lk-c6afcd70-1bf3-4f4a-af89-87725f5294db, lk-c81faafb-b7f2-4c63-ab5d-07760c41fdba, lk-d2b2c4f6-fc87-4c33-9ef9-78928f8503d8, lk-d34183e1-c060-45d3-bc11-06835b259b8a)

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

### eu-machinery-regulation-2023-1230 p-bd60525390b43d8906f5cfe8 (cited by lk-a94a01d1-65d7-420c-95e3-1acee5ef4d4b, lk-a9cdccf9-caf4-43c7-8cca-9e97b2407596, lk-ac12e59a-3b47-4441-96ae-508a1ada48d6, lk-acec0dbd-ab0e-4dc9-8aa2-913a93f09b9e, lk-b2b131dd-91a6-437b-b967-167a7c216195, lk-c0bc443d-5410-4be6-8977-798ae5222056, lk-c6afcd70-1bf3-4f4a-af89-87725f5294db, lk-c81faafb-b7f2-4c63-ab5d-07760c41fdba, lk-d2b2c4f6-fc87-4c33-9ef9-78928f8503d8, lk-d34183e1-c060-45d3-bc11-06835b259b8a)

```text
Artikel 52
Overgangsbepalingen
1.
De lidstaten belemmeren niet dat producten die vóór ►C1 20 januari 2027 ◄ overeenkomstig Richtlijn 2006/42/EG in de handel zijn gebracht, op de markt worden aangeboden. Hoofdstuk VI van deze verordening is echter met ingang van ►C1 19 juli 2023 ◄ in plaats van artikel 11 van Richtlijn 2006/42/EG van overeenkomstige toepassing op dergelijke producten, met inbegrip van producten waarvoor al een procedure overeenkomstig dat artikel is ingeleid.
2.
Certificaten van EG-typeonderzoek en goedkeuringsbesluiten die overeenkomstig artikel 12 van Richtlijn 2006/42/EG zijn afgegeven, blijven geldig totdat zij verstrijken.
```

### eu-machinery-regulation-2023-1230 p-ab77056e3d31317fb839b4f1 (context by lk-a94a01d1-65d7-420c-95e3-1acee5ef4d4b, lk-a9cdccf9-caf4-43c7-8cca-9e97b2407596, lk-ac12e59a-3b47-4441-96ae-508a1ada48d6, lk-acec0dbd-ab0e-4dc9-8aa2-913a93f09b9e, lk-b2b131dd-91a6-437b-b967-167a7c216195, lk-c0bc443d-5410-4be6-8977-798ae5222056, lk-c6afcd70-1bf3-4f4a-af89-87725f5294db, lk-c81faafb-b7f2-4c63-ab5d-07760c41fdba, lk-d2b2c4f6-fc87-4c33-9ef9-78928f8503d8, lk-d34183e1-c060-45d3-bc11-06835b259b8a)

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

### eu-machinery-regulation-2023-1230 p-a06daab11490f2b92f419673 (cited by lk-a94a01d1-65d7-420c-95e3-1acee5ef4d4b, lk-a9cdccf9-caf4-43c7-8cca-9e97b2407596, lk-ac12e59a-3b47-4441-96ae-508a1ada48d6, lk-acec0dbd-ab0e-4dc9-8aa2-913a93f09b9e, lk-b2b131dd-91a6-437b-b967-167a7c216195, lk-c0bc443d-5410-4be6-8977-798ae5222056, lk-c6afcd70-1bf3-4f4a-af89-87725f5294db, lk-c81faafb-b7f2-4c63-ab5d-07760c41fdba, lk-d2b2c4f6-fc87-4c33-9ef9-78928f8503d8, lk-d34183e1-c060-45d3-bc11-06835b259b8a)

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

### eu-machinery-regulation-2023-1230 p-675aef8eeba53e2d08597e00 (context by lk-a94a01d1-65d7-420c-95e3-1acee5ef4d4b, lk-a9cdccf9-caf4-43c7-8cca-9e97b2407596, lk-ac12e59a-3b47-4441-96ae-508a1ada48d6, lk-acec0dbd-ab0e-4dc9-8aa2-913a93f09b9e, lk-b2b131dd-91a6-437b-b967-167a7c216195, lk-c0bc443d-5410-4be6-8977-798ae5222056, lk-c6afcd70-1bf3-4f4a-af89-87725f5294db, lk-c81faafb-b7f2-4c63-ab5d-07760c41fdba, lk-d2b2c4f6-fc87-4c33-9ef9-78928f8503d8, lk-d34183e1-c060-45d3-bc11-06835b259b8a)

```text
artikel 50, lid 1, met ingang van ►C1 20 oktober 2026 ◄ ;
c)
```

### eu-machinery-regulation-2023-1230 p-db41a88cfdc049dcde96a703 (context by lk-a94a01d1-65d7-420c-95e3-1acee5ef4d4b, lk-a9cdccf9-caf4-43c7-8cca-9e97b2407596, lk-ac12e59a-3b47-4441-96ae-508a1ada48d6, lk-acec0dbd-ab0e-4dc9-8aa2-913a93f09b9e, lk-b2b131dd-91a6-437b-b967-167a7c216195, lk-c0bc443d-5410-4be6-8977-798ae5222056, lk-c6afcd70-1bf3-4f4a-af89-87725f5294db, lk-c81faafb-b7f2-4c63-ab5d-07760c41fdba, lk-d2b2c4f6-fc87-4c33-9ef9-78928f8503d8, lk-d34183e1-c060-45d3-bc11-06835b259b8a)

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

### eu-machinery-regulation-2023-1230 p-134b4650c569fd5d76d35979 (cited by lk-a94a01d1-65d7-420c-95e3-1acee5ef4d4b, lk-a9cdccf9-caf4-43c7-8cca-9e97b2407596, lk-ac12e59a-3b47-4441-96ae-508a1ada48d6, lk-acec0dbd-ab0e-4dc9-8aa2-913a93f09b9e, lk-b2b131dd-91a6-437b-b967-167a7c216195, lk-c0bc443d-5410-4be6-8977-798ae5222056, lk-c6afcd70-1bf3-4f4a-af89-87725f5294db, lk-c81faafb-b7f2-4c63-ab5d-07760c41fdba, lk-d2b2c4f6-fc87-4c33-9ef9-78928f8503d8, lk-d34183e1-c060-45d3-bc11-06835b259b8a)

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

### eu-machinery-regulation-2023-1230 p-909fa74a6da28427fa26b1fa (context by lk-a94a01d1-65d7-420c-95e3-1acee5ef4d4b, lk-a9cdccf9-caf4-43c7-8cca-9e97b2407596, lk-ac12e59a-3b47-4441-96ae-508a1ada48d6, lk-acec0dbd-ab0e-4dc9-8aa2-913a93f09b9e, lk-b2b131dd-91a6-437b-b967-167a7c216195, lk-c0bc443d-5410-4be6-8977-798ae5222056, lk-c6afcd70-1bf3-4f4a-af89-87725f5294db, lk-c81faafb-b7f2-4c63-ab5d-07760c41fdba, lk-d2b2c4f6-fc87-4c33-9ef9-78928f8503d8, lk-d34183e1-c060-45d3-bc11-06835b259b8a)

```text
Artikel 1
Onderwerp
In deze verordening worden gezondheids- en veiligheidseisen vastgesteld voor het ontwerp en de bouw van machines, verwante producten en niet voltooide machines opdat deze op de markt kunnen worden aangeboden en in bedrijf kunnen worden gesteld, terwijl tegelijkertijd een hoog niveau van bescherming van de gezondheid en veiligheid van personen, met name consumenten en professionele gebruikers, en indien passend huisdieren en eigendommen, alsook in voorkomend geval van het milieu wordt gewaarborgd. In deze verordening worden ook voorschriften vastgesteld voor het vrije verkeer van producten die binnen het toepassingsgebied van deze verordening vallen, in de Unie.
```

### eu-machinery-directive-2006-42 p-bffae9e99e94336ffb6b10ff (context by lk-a9cdccf9-caf4-43c7-8cca-9e97b2407596)

```text
Bij machines op wielen moet de stuurinrichting zodanig zijn ontworpen en gebouwd dat deze de kracht van plotselinge bewegingen van het stuurwiel of de stuurhendel als gevolg van schokken op de gestuurde wielen afzwakt.
Ieder bedieningsorgaan waarmee het differentieel wordt geblokkeerd, moet zodanig zijn ontworpen en aangebracht dat het blokkering van het differentieel mogelijk maakt wanneer de machine in beweging is.
De zesde alinea van punt 1.2.2, betreffende geluids- en/of lichtsignalen, is uitsluitend van toepassing als achteruit wordt gereden.
3.3.2. In werking stellen/verplaatsen
Elke gewilde en ongewilde verplaatsing van een machine met eigen aandrijving met een daarop meegevoerde bestuurder mag uitsluitend mogelijk zijn indien de bestuurder zich op de bedieningspost bevindt.
Wanneer een machine voor het uit te voeren werk is uitgerust met inrichtingen die uitsteken buiten haar gabarit (bijvoorbeeld stabilisatoren, giek enz.), moet de bestuurder vóór het verplaatsen van de machine gemakkelijk kunnen nagaan of die inrichtingen in een bepaalde stand zijn die een veilige verplaatsing mogelijk maken.
Hetzelfde geldt voor alle andere delen die voor een veilige verplaatsing in een bepaalde, zo nodig vergrendelde stand moeten staan.
Indien dit niet tot andere gevaren of hogere risico's leidt, mag de verplaatsing van de machine alleen mogelijk zijn bij een veilige stand van bovengenoemde delen.
Een ongewilde verplaatsing van de machine mag niet mogelijk zijn tijdens het in werking stellen van de motor.
3.3.3. Verplaatsingsfunctie
Onverminderd de reglementering inzake het wegverkeer, moeten machines met eigen aandrijving en de aanhangers daarvan voldoen aan de eisen betreffende snelheidsvermindering, stoppen, remmen, en in parkeerstand zetten waarbij de veiligheid onder alle voorziene bedrijfsomstandigheden, belasting, snelheid, bodemtoestand en helling, verzekerd wordt.
De bestuurder moet snelheidsvermindering en het tot stilstand brengen van een machine met eigen aandrijving door middel van een hoofdremmechanisme kunnen bewerkstelligen. Voorzover dat in verband met de veiligheid nodig is, moet, indien het hoofdremmechanisme defect raakt of als niet de benodigde energie is om dit mechanisme in werking te stellen, het afremmen en stoppen van de machine met behulp van een noodinrichting met een volledig onafhankelijk gemakkelijk bereikbaar bedieningsorgaan mogelijk zijn.
Voorzover nodig in verband met de veiligheid, moet de stilstand van de machine met behulp van een parkeerrem worden voorzien. Deze inrichting mag gecombineerd worden met een van de in de tweede alinea bedoelde inrichtingen op voorwaarde dat zij louter mechanisch werkt.
Een machine met afstandsbesturing moet zijn voorzien van de nodige middelen om de machine automatisch en onmiddellijk tot stilstand te brengen en om een potentieel gevaarlijk gebruik te voorkomen in de volgende situaties:
—
wanneer de bestuurder er de macht over heeft verloren,
—
wanneer een stopsignaal wordt ontvangen,
—
wanneer een defect in een met de veiligheid verband houdend deel van het systeem wordt ontdekt,
```

### eu-machinery-directive-2006-42 p-7a4cb4eabc0aa291ee667153 (cited by lk-a9cdccf9-caf4-43c7-8cca-9e97b2407596)

```text
—
wanneer geen valideringssignaal gedurende een gespecificeerd tijdsverloop wordt ontdekt.
Punt 1.2.4 is niet van toepassing op de verplaatsingsfunctie.
3.3.4. Verplaatsen van machines met een bestuurder te voet
Verplaatsing van een machine met eigen aandrijving en een bestuurder te voet mag alleen kunnen plaatsvinden indien de bestuurder het betrokken bedieningsorgaan blijvend moet bedienen. In het bijzonder mag er geen verplaatsing kunnen optreden tijdens het in werking stellen van de motor.
De besturingssystemen van machines met bestuurder te voet moeten zodanig zijn ontworpen dat er een zo gering mogelijk risico bestaat ingevolge een onverwachte verplaatsing van de machine in de richting van de bestuurder, met name:
—
beknelling,
—
verwonding als gevolg van draaiende gereedschappen.
De verplaatsingssnelheid van de machine moet te verenigen zijn met de snelheid van een bestuurder te voet.
Bij machines waarop een draaiend gereedschap kan worden gemonteerd, mag het in werking stellen van het gereedschap niet mogelijk zijn wanneer de achteruitrijstand is ingeschakeld, behalve indien de verplaatsing van de machine het resultaat is van de beweging van het werktuig. In dit laatste geval moet de snelheid tijdens het achteruitrijden zo laag zijn dat dit geen gevaar voor de bestuurder oplevert.
3.3.5. Defecten in het besturingscircuit
Bij een defect in de voeding van de eventueel aanwezige stuurbekrachtiging moet de machine zolang bestuurbaar blijven als nodig is om haar tot stilstand te kunnen brengen.
3.4. MAATREGELEN TER BEVEILIGING TEGEN MECHANISCHE GEVAREN
3.4.1. Risico's ten gevolge van ongewilde bewegingen bij verplaatsingen
De machine moet zodanig zijn ontworpen, gebouwd en, in voorkomend geval, op de mobiele draagconstructie zijn gemonteerd, dat bij verplaatsing ongecontroleerde schommelingen van het zwaartepunt de stabiliteit niet aantasten en geen overmatige krachten op de constructie uitoefenen.
3.4.2. Risico's ten gevolge van bewegende transmissieonderdelen
In afwijking van punt 1.3.8.1 is het bij motoren toegestaan dat de beweegbare afschermingen die de toegang tot de bewegende delen in het motorcompartiment afsluiten, niet in elkaar grijpen, op voorwaarde dat ze slechts kunnen worden geopend met behulp van een werktuig of sleutel of met een bedieningsorgaan vanaf de bestuurdersplaats, mits deze laatste zich in een volledig afgesloten en permanent vergrendelde cabine bevindt die verhindert dat niet-bevoegde personen toegang hebben.
3.4.3. Risico's ten gevolge van omvallen en kantelen
```

### eu-machinery-directive-2006-42 p-f035a7b7ccec3d744a6c5cea (cited by lk-ac12e59a-3b47-4441-96ae-508a1ada48d6, lk-c6afcd70-1bf3-4f4a-af89-87725f5294db)

```text
de maximale werklast.
Indien het onmogelijk is deze informatie op de hijs- of hefgereedschappen aan te brengen, moet de in de eerste alinea vermelde informatie worden aangebracht op een etiket of een ander gelijkwaardig middel en stevig aan het gereedschap worden bevestigd.
De informatie moet leesbaar zijn en moet aangebracht worden op een plaats waar zij niet kan verdwijnen als gevolg van slijtage en waar zij geen gevaar vormt voor de sterkte van het gereedschap.
4.3.3. Hijs- en hefmachines
De maximale werklast moet goed zichtbaar op de machine worden aangegeven. Deze markering moet leesbaar, onuitwisbaar en ongecodeerd zijn.
Als de maximale werklast afhangt van de configuratie van de machine, moet elke bedieningspost zijn voorzien van een belastingsplaatje dat bij voorkeur in tabelvorm of schematisch de toegestane werklast voor elke configuratie vermeldt.
Op machines die uitsluitend zijn bedoeld voor het hijsen of heffen van goederen en die zijn uitgerust met een drager die toegankelijk is voor personen, moet duidelijk en onuitwisbaar vermeld staan dat het heffen van personen verboden is. Deze vermelding moet duidelijk zichtbaar zijn op iedere plaats waar toegang mogelijk is.
4.4. GEBRUIKSAANWIJZING
4.4.1. Hijs- en hefgereedschappen
Ieder hijs- en hefgereedschap of iedere commercieel ondeelbare partij hijs- en hefgereedschappen moet vergezeld gaan van een gebruiksaanwijzing die ten minste de volgende gegevens bevat:
a)
het beoogde gebruik;
b)
de gebruiksgrenzen (met name voor hijs- of hefgereedschappen als magnetische of vacuümzuignappen die niet geheel aan punt 4.1.2.6, onder e), voldoen);
c)
aanwijzingen voor het monteren, het gebruik en het onderhoud;
d)
de gebruikte statischebeproevingscoëfficiënt.
4.4.2. Hijs- en hefmachines
Bij hijs- en hefmachines moet een gebruiksaanwijzing met de volgende gegevens zijn gevoegd:
```

### eu-machinery-directive-2006-42 p-78ba41d93c7fd1f22faeee60 (cited by lk-ac12e59a-3b47-4441-96ae-508a1ada48d6, lk-b2b131dd-91a6-437b-b967-167a7c216195, lk-c6afcd70-1bf3-4f4a-af89-87725f5294db)

```text
a)
de technische kenmerken van de machine, met name:
—
de maximale werklast en zo nodig een kopie van het plaatje of de tabel met de werklasten als omschreven in punt 4.3.3, tweede alinea,
—
de op steun- en bevestigingspunten uitgeoefende krachten en, in voorkomend geval, de kenmerken van de banen,
—
zo nodig een omschrijving van de ballast en de manieren om deze aan te brengen;
b)
de inhoud van het onderhoudsboekje voor de machine, indien dit niet met de machine wordt meegeleverd;
c)
de werkwijze die moet worden gevolgd indien het rechtstreekse zicht dat de bediener op de last heeft, niet toereikend is;
d)
indien nodig, een beproevingsverslag met details betreffende de statische en dynamische beproevingen die door of voor de fabrikant of diens gemachtigde zijn verricht;
e)
voor machines die niet in de lokalen van de fabrikant gebruiksklaar worden gemonteerd, de nodige instructies voor het nemen van de in punt 4.1.3 bedoelde maatregelen vóór de eerste inbedrijfstelling ervan.
5. AANVULLENDE ESSENTIËLE VEILIGHEIDS- EN GEZONDHEIDSEISEN VOOR MACHINES DIE BESTEMD ZIJN VOOR GEBRUIK BIJ ONDERGRONDSE WERKZAAMHEDEN
Machines bestemd om bij ondergrondse werkzaamheden te worden gebruikt, moeten aan alle in dit hoofdstuk opgenomen essentiële veiligheids- en gezondheidseisen voldoen (zie Algemene beginselen, punt 4).
5.1. RISICO DOOR ONVOLDOENDE STABILITEIT
Wandelondersteuningen moeten zodanig zijn ontworpen en gebouwd dat bij verplaatsing ervan een goede oriëntatie mogelijk is en dat zij niet kantelen voor en tijdens het onder druk brengen en na het wegnemen van de druk. Zij moeten zijn voorzien van verankeringen voor de kopplaten van de afzonderlijke hydraulische steunbalken.
```

### eu-machinery-directive-2006-42 p-851996009f9512abcb30cabd (cited by lk-ac12e59a-3b47-4441-96ae-508a1ada48d6, lk-b2b131dd-91a6-437b-b967-167a7c216195, lk-c0bc443d-5410-4be6-8977-798ae5222056)

```text
5.2. DOORTOCHT
Wandelondersteuningen moeten personen een ongehinderde doortocht bieden.
5.3. BEDIENINGSORGANEN
De bedieningsorganen voor het versnellen en afremmen van op rails rijdende machines moeten met de hand worden bediend. Vrijgavevoorzieningen mogen echter met voetbediening zijn uitgevoerd.
De bedieningsorganen van wandelondersteuningen moeten zodanig zijn ontworpen en aangebracht dat de bedieners tijdens het schiften beschut zijn door een ter plaatse aanwezige stut. De bedieningsorganen moeten beschermd zijn tegen iedere ongewilde inschakeling.
5.4. STOPPEN
Machines op rails met eigen aandrijving die bestemd zijn voor ondergrondse werkzaamheden, moeten zijn uitgerust met een vrijgavevoorziening die ingrijpt op het circuit dat de beweging van de machine bepaalt, zodat de verplaatsing wordt stopgezet wanneer de bediener de verplaatsing niet langer beheerst.
5.5. RISICO VAN BRAND
Het vereiste van punt 3.5.2, tweede streepje, is verplicht voor machines die sterk ontvlambare delen bevatten.
Het remsysteem van machines die bestemd zijn om bij ondergrondse werkzaamheden te worden gebruikt, moet zodanig zijn ontworpen en geconstrueerd dat het geen vonken of brand kan veroorzaken.
Machines met een verbrandingsmotor die bestemd zijn om bij ondergrondse werkzaamheden te worden gebruikt, mogen uitsluitend zijn uitgerust met een motor waarbij een brandstof met lage dampspanning wordt gebruikt en waarbij elektrische vonken uitgesloten zijn.
5.6. RISICO'S TEN GEVOLGE VAN DE UITSTOOT VAN GASSEN
De uitstoot van uitlaatgassen van verbrandingsmotoren mag niet naar boven worden afgevoerd.
6. AANVULLENDE ESSENTIËLE VEILIGHEIDS- EN GEZONDHEIDSEISEN VOOR MACHINES WAARAAN GEVAREN IN VERBAND MET HET HEFFEN VAN PERSONEN ZIJN VERBONDEN
Machines waaraan gevaren in verband met het heffen of hijsen van personen zijn verbonden, moeten aan alle in dit hoofdstuk opgenomen relevante essentiële veiligheids- en gezondheidseisen voldoen (zie Algemene beginselen, punt 4).
6.1. ALGEMEEN
6.1.1. Mechanische sterkte
De drager, alsmede eventuele luiken, moeten zodanig ontworpen en gebouwd zijn dat zij qua ruimte en sterkte berekend zijn op het maximale aantal personen en de maximale werklast.
De in de punten 4.1.2.4 en 4.1.2.5 bepaalde gebruikscoëfficiënten voor componenten zijn niet voldoende voor machines die bestemd zijn voor het heffen of hijsen van personen en moeten in de regel worden verdubbeld. Machines die bestemd zijn voor het heffen van personen of personen en goederen moeten voorzien zijn van een ophangings- of ondersteuningsinrichting voor de drager die zodanig is ontworpen en gebouwd dat een aanvaardbaar algemeen veiligheidsniveau wordt gegarandeerd en dat wordt voorkomen dat de drager valt.
Wanneer de drager aan kabels of kettingen is opgehangen, zijn in de regel ten minste twee onafhankelijke kabels of kettingen vereist, elk met een eigen verankering.
```

### eu-machinery-directive-2006-42 p-8056bf42a507472fe3f1817a (context by lk-acec0dbd-ab0e-4dc9-8aa2-913a93f09b9e)

```text
—
tenzij dit technisch onmogelijk is, of, wanneer er een onafhankelijk bedieningsorgaan is, waarbij de handvatten niet veilig kunnen worden losgelaten, voorzien zijn van bedieningsorganen voor het in werking stellen en/of stopzetten die zo zijn aangebracht dat bediening mogelijk is zonder dat de bediener de handvatten moet loslaten,
—
geen risico inhouden voor onopzettelijke inwerkingstelling en/of in werking blijven nadat de bediener de handvatten heeft losgelaten. Indien deze eis technisch niet uitvoerbaar is, moeten gelijkwaardige voorzieningen worden getroffen,
—
indien nodig, visuele controle van de gevarenzone en van de werking van het gereedschap met het bewerkte materiaal mogelijk maken.
De handvatten van draagbare machines moeten zodanig zijn ontworpen en gebouwd dat de machines eenvoudig kunnen worden in- en uitgeschakeld.
2.2.1.1. Gebruiksaanwijzing
De gebruiksaanwijzing moet de volgende aanduidingen (informatie) geven over de trillingen die draagbare met de hand vastgehouden en geleide machines overbrengen:
—
de totale waarde van de trillingen, waaraan het arm-handstelsel wordt blootgesteld, wanneer deze meer dan 2,5 m/s2 bedraagt. Wanneer deze waarde niet meer dan 2,5 m/s2 bedraagt, moet dit worden vermeld,
—
de afwijking van de meting.
Deze waarden worden hetzij voor de betrokken machine reëel gemeten hetzij vastgesteld uitgaande van metingen bij een technisch vergelijkbare machine die representatief is voor de te maken machine.
Wanneer de geharmoniseerde normen niet worden toegepast, moeten de trillingen worden gemeten met de voor de machine meest geschikte meetnorm.
De bedrijfsomstandigheden van de machine tijdens de metingen en de voor de metingen gebruikte methoden, of de referentie van de toegepaste geharmoniseerde norm moeten worden opgegeven.
2.2.2. Draagbare bevestigings- en andere slagwerktuigen
2.2.2.1. Algemeen
Draagbare bevestigings- en andere slagwerktuigen moeten zo zijn ontworpen en gebouwd dat:
—
```

### eu-machinery-directive-2006-42 p-7e8f0b6a9500190c8da4313d (cited by lk-acec0dbd-ab0e-4dc9-8aa2-913a93f09b9e)

```text
de overbrenging van energie naar het ingedreven element plaatsvindt via een intermediair onderdeel dat het werktuig niet verlaat,
—
een beveiligingsinrichting de slag voorkomt indien de machine niet juist en met voldoende druk op het basismateriaal is geplaatst,
—
ongewenste inschakeling wordt voorkomen; indien nodig moeten op de beveiligings- en de bedieningsvoorziening een serie handelingen uitgevoerd worden om de slag teweeg te kunnen brengen,
—
onbedoelde inschakeling tijdens het verplaatsen of bij schokken wordt voorkomen,
—
de handelingen voor het laden en ontladen gemakkelijk en veilig kunnen worden uitgevoerd.
Indien nodig, moet het werktuig kunnen worden voorzien van splinterschermen, die door de fabrikant van de machine moeten worden verstrekt.
2.2.2.2. Gebruiksaanwijzing
De gebruiksaanwijzing moet de noodzakelijke aanwijzingen geven over:
—
gereedschappen en verwisselbare uitrustingsstukken die met de machine kunnen worden gebruikt,
—
passende bevestigings- of andere in te slagen elementen die met de machine kunnen worden gebruikt,
—
in voorkomend geval, de te gebruiken geschikte patronen.
2.3. MACHINES VOOR DE BEWERKING VAN HOUT EN MATERIALEN MET GELIJKAARDIGE FYSIEKE KENMERKEN
Machines voor de bewerking van hout en materialen met vergelijkbare fysieke kenmerken moeten aan de volgende regels voldoen:
```

### eu-machinery-directive-2006-42 p-7eb5932ddcbf0dae8a0629f9 (context by lk-acec0dbd-ab0e-4dc9-8aa2-913a93f09b9e)

```text
a)
de machine moet zodanig zijn ontworpen, gebouwd of uitgerust dat het te bewerken stuk veilig kan worden geplaatst en geleid; indien het werkstuk met de hand op een werkbank wordt gehouden, moet deze gedurende de bewerking voldoende stabiliteit voor het werkstuk bieden en mag zij de verplaatsing van het werkstuk niet hinderen;
b)
indien de machine gebruikt zou kunnen worden in omstandigheden waarin het gevaar van uitgeworpen werkstukken of delen daarvan bestaat, moet zij zodanig zijn ontworpen, gebouwd of uitgerust dat het uitwerpen wordt voorkomen of, indien dit niet mogelijk is, dat het uitgeworpen materiaal geen gevaar voor de bediener en/of de blootgestelde personen oplevert;
c)
de machine moet zijn uitgerust met automatische remmen die het werktuig binnen voldoende korte tijd tot stilstand brengen, wanneer gevaar voor contact met het werktuig bestaat terwijl dit vertraagt;
d)
wanneer het werktuig deel uitmaakt van een niet geheel automatische machine, moet deze zodanig zijn ontworpen en gebouwd dat het risico van ongewilde verwondingen wordt voorkomen of verminderd.
▼M2
2.4. MACHINES VOOR DE TOEPASSING VAN PESTICIDEN
2.4.1. Definitie
„Machines voor de toepassing van pesticiden”: machines die specifiek bedoeld zijn voor de toepassing van gewasbeschermingsmiddelen in de zin van artikel 2, lid 1, van Verordening (EG) nr. 1107/2009 van het Europees Parlement en de Raad van 21 oktober 2009 betreffende het op de markt brengen van gewasbeschermingsmiddelen ( 10 ).
2.4.2. Algemeen
De fabrikant van machines voor de toepassing van pesticiden of diens gemachtigde garandeert dat er een beoordeling wordt uitgevoerd van de risico’s van onopzettelijke blootstelling van het milieu aan pesticiden, in overeenstemming met de risicobeoordelings- en risicobeperkingsprocedure waarnaar wordt verwezen in punt 1 van de algemene beginselen.
Bij het ontwerp en de bouw van machines voor de toepassing van pesticiden moet rekening worden gehouden met de resultaten van de in de eerste alinea bedoelde risicobeoordeling, zodat de machines kunnen worden bediend, afgesteld en onderhouden zonder dat het milieu onopzettelijk wordt blootgesteld aan pesticiden.
Lekken moeten te allen tijde worden voorkomen.
2.4.3. Controles en monitoring
Het moet mogelijk zijn de toepassing van pesticiden vanaf de bedieningsplaats op een gemakkelijke en nauwkeurige manier te controleren, te monitoren en onmiddellijk stop te zetten.
2.4.4. Vullen en leegmaken
De machines moeten zodanig ontworpen en gebouwd zijn dat het nauwkeurig vullen met de noodzakelijke hoeveelheid pesticiden wordt vergemakkelijkt en gemakkelijk en volledig leegmaken is gewaarborgd, terwijl morsen van pesticide en verontreiniging van de waterbron tijdens deze handelingen worden voorkomen.
```

### eu-machinery-directive-2006-42 p-de3a838ede2dd2c1c4bacbc3 (context by lk-b2b131dd-91a6-437b-b967-167a7c216195)

```text
„Gebruikscoëfficiënt”: rekenkundige verhouding tussen de door de fabrikant of diens gemachtigde gegarandeerde last die door een component kan worden gehouden en de maximale werklast die op de component is aangegeven.
d)
„Beproevingscoëfficiënt”: rekenkundige verhouding tussen de last die voor de statische of dynamische beproeving van een hijs- of hefmachine of hijs- of hefgereedschap wordt gebruikt, en de maximale werklast die respectievelijk op de machine of het gereedschap is aangegeven.
e)
„Statische beproeving”: proef waarbij de hijs- of hefmachine of het hijs- of hefgereedschap wordt geïnspecteerd, en waarbij daarop vervolgens een kracht wordt uitgeoefend overeenkomende met de maximale werklast vermenigvuldigd met de passende statische beproevingscoëfficiënt, en de machine of het gereedschap nadat de uitoefening van de kracht is stopgezet opnieuw eerst wordt geïnspecteerd om te verifiëren of er geen schade is opgetreden.
f)
„Dynamische beproeving”: proef waarbij de hijs- of hefmachine in alle mogelijke configuraties in werking wordt gesteld met de maximale werklast vermenigvuldigd met de juiste dynamische-beproevingscoëfficiënt, waarbij rekening wordt gehouden met het dynamische gedrag van de hijs- of hefmachine teneinde de goede werking ervan te verifiëren.
g)
„Drager”: gedeelte van de machine dat de personen of goederen draagt.
4.1.2. Maatregelen ter beveiliging tegen mechanische gevaren
4.1.2.1. Risico's door onvoldoende stabiliteit
Een machine moet zodanig zijn ontworpen en gebouwd dat de overeenkomstig punt 1.3.1 vereiste stabiliteit in en buiten bedrijf gehandhaafd blijft, met inbegrip van alle stadia van het vervoer, het monteren en het demonteren, bij voorzienbare defecten van componenten en ook tijdens de beproevingen die overeenkomstig de gebruiksaanwijzing worden verricht. De fabrikant of diens gemachtigde gebruiken hiertoe de passende verificatiemethoden.
4.1.2.2. Machines die zich over geleide rails en loopsporen bewegen
De machine moet uitgerust zijn met voorzieningen die inwerken op de geleiding of loopsporen om ontsporing te voorkomen.
Indien er ondanks de aanwezigheid van dergelijke voorzieningen een risico op ontsporing of op een defect aan een geleiding of loopspoor blijft bestaan, moeten er voorzieningen zijn die verhinderen dat uitrustingen, componenten of lasten vallen of dat de machine kantelt.
4.1.2.3. Mechanische sterkte
De machine, het hijs- of hefgereedschap en de componenten ervan moeten bestand zijn tegen de belastingen waaraan zij in en eventueel buiten bedrijf en in alle mogelijke desbetreffende configuraties worden onderworpen onder de aangegeven installatie- en bedrijfscondities, waarbij in voorkomend geval rekening wordt gehouden met de effecten van klimatologische omstandigheden en door personen uitgeoefende krachten. Aan deze eis moet ook gedurende het vervoer, het monteren en het demonteren worden voldaan.
De machine en de hijs- of hefgereedschappen moeten zodanig zijn ontworpen en gebouwd dat er, rekening houdend met het beoogde gebruik, geen defecten ten gevolge van moeheid of slijtage optreden.
De keuze van de gebruikte materialen moet zijn afgestemd op de verwachte gebruiksomstandigheden, met name waar het gaat om corrosie, slijtage, schokken, extreme temperaturen, moeheid, broosheid en veroudering.
De machine en de hijs- of hefgereedschappen moeten zodanig zijn ontworpen en gebouwd dat zij de overbelasting waaraan zij bij statische beproeving worden blootgesteld, zonder blijvende vervorming of kennelijk defect kunnen doorstaan. Bij de berekeningen van de sterkte moet worden gebruikgemaakt van de waarden van de statische-beproevingscoëfficiënt, die zodanig wordt gekozen dat een adequaat veiligheidsniveau is gewaarborgd. Deze coëfficiënt heeft in de regel de volgende waarden:
```

### eu-machinery-directive-2006-42 p-9898ac6a79d5f076470ac7ac (cited by lk-b2b131dd-91a6-437b-b967-167a7c216195, lk-d2b2c4f6-fc87-4c33-9ef9-78928f8503d8)

```text
a)
met fysieke kracht bediende machines en hijs- of hefgereedschappen: 1,5;
b)
andere machines: 1,25 .
De machine moet zodanig zijn ontworpen en gebouwd dat zij zonder defect de dynamische beproeving, die wordt verricht met de maximale werklast vermenigvuldigd met de dynamische-beproevingscoëfficiënt, kan doorstaan. Deze dynamische-beproevingscoëfficiënt wordt zodanig gekozen dat een adequaat veiligheidsniveau is gewaarborgd; deze coëfficiënt bedraagt in de regel 1,1 . Deze proeven worden in de regel uitgevoerd met de aangegeven nominale snelheden. Wanneer de bedieningskring van de machine meerdere gelijktijdige bewegingen toelaat, moeten de proeven worden uitgevoerd onder de ongunstigste omstandigheden, hetgeen over het algemeen het geval is wanneer de bewegingen worden gecombineerd.
4.1.2.4. Schijven, trommels, rollen, kabels en kettingen
De diameter van de schijven, trommels en rollen moet zijn afgestemd op de afmetingen van de kabels of kettingen waarmee zij kunnen worden uitgerust.
De trommels en schijven moeten zodanig zijn ontworpen, gebouwd en aangebracht dat de kabels of kettingen waarmee zij zijn uitgerust, kunnen oprollen zonder dat zij er zijdelings aflopen.
De kabels die rechtstreeks lasten dragen of ondersteunen mogen alleen aan de uiteinden een splits hebben. Splitsen zijn echter wel toegelaten in installaties die door hun ontwerp bestemd zijn om regelmatig aan andere gebruiksdoeleinden te worden aangepast.
De gebruikscoëfficiënt van het geheel van kabel en uiteinden wordt zodanig gekozen dat een adequaat veiligheidsniveau is gewaarborgd. Deze coëfficiënt bedraagt in de regel 5.
De gebruikscoëfficiënt van hijskettingen wordt zodanig gekozen dat een adequaat veiligheidsniveau is gewaarborgd. Deze coëfficiënt bedraagt in de regel 4.
Om te controleren of de adequate gebruikscoëfficiënt wordt bereikt, moet de fabrikant of diens gemachtigde voor elk rechtstreeks voor het hijsen van de last gebruikt type ketting en kabel en voor elk type kabeluiteinde de passende proeven verrichten of laten verrichten.
4.1.2.5. Hijs- en hefgereedschap en de componenten ervan
Bij de bepaling van de afmetingen van de hijs- en hefhulpstukken en de componenten ervan moet rekening zijn gehouden met moeheids- en verouderingsverschijnselen over een met de beoogde levensduur overeenkomend aantal bedrijfscycli onder de voor de aangegeven toepassing gespecificeerde bedrijfsomstandigheden.
Bovendien geldt het volgende:
a)
de gebruikscoëfficiënt van het geheel van metalen kabel en kabeluiteinden moet zodanig worden gekozen dat een adequaat veiligheidsniveau is gewaarborgd; deze coëfficiënt bedraagt in de regel 5. De kabels mogen alleen aan de uiteinden een splits of lus hebben;
b)
wanneer kettingen van gelaste schalmen worden gebruikt, moeten deze van het type met korte schalmen zijn. De gebruikscoëfficiënt van de kettingen wordt zodanig gekozen dat een adequaat veiligheidsniveau is gewaarborgd; deze coëfficiënt bedraagt in de regel 4;
c)
```

### eu-machinery-directive-2006-42 p-30cec0516e9f0e7000be71c8 (cited by lk-b2b131dd-91a6-437b-b967-167a7c216195, lk-d2b2c4f6-fc87-4c33-9ef9-78928f8503d8)

```text
de gebruikscoëfficiënt van kabels of stroppen van textielvezel hangt af van het materiaal, de wijze van vervaardiging, de afmetingen en het gebruik. De coëfficiënt moet zodanig worden gekozen dat een adequaat veiligheidsniveau is gewaarborgd; deze coëfficiënt bedraagt in de regel 7, op voorwaarde dat de gebruikte materialen van een zeer goede, gecontroleerde kwaliteit zijn en dat de wijze van vervaardiging geschikt is voor de beoogde gebruiksomstandigheden. Indien dit niet het geval is, wordt de coëfficiënt in de regel op een hogere waarde vastgelegd om een gelijkwaardig veiligheidsniveau te bieden. Kabels of stroppen van textielvezel mogen geen knopen, splitsen of verbindingen hebben, behalve aan het uiteinde van de strop of aan de verbinding van een gesloten strop/lus;
d)
de gebruikscoëfficiënt van alle metalen componenten van een strop, of de in combinatie met een strop gebruikte metalen delen, wordt zodanig gekozen dat een adequaat veiligheidsniveau is gewaarborgd; deze coëfficiënt bedraagt in de regel 4;
e)
de maximale werklast van een meerwegstrop wordt berekend op basis van de gebruikscoëfficiënt van de zwakste draad, het aantal draden en een verminderingsfactor die afhangt van de wijze waarop de last wordt aangeslagen;
f)
om te controleren of de adequate gebruikscoëfficiënt wordt bereikt, moet de fabrikant of diens gemachtigde voor elk van de onder a), b), c) en d) genoemde typen onderdelen de passende proeven verrichten of laten verrichten.
4.1.2.6. Beheersing van de bewegingen
De inrichtingen voor het beheersen van de bewegingen moeten zodanig werken dat de machine waarop zij zijn aangebracht veilig blijft.
a)
De machine moet zodanig zijn ontworpen, gebouwd of uitgerust met inrichtingen dat de amplitude van de bewegingen van haar componenten binnen de daarvoor vastgestelde grenzen blijft. Een waarschuwingssignaal moet in voorkomend geval aankondigen dat die inrichtingen in werking treden.
b)
Wanneer verscheidene vaste of op rails voortbewogen machines tegelijkertijd bewegingen kunnen uitvoeren waarbij kans op botsingen bestaat, moeten deze machines zodanig zijn ontworpen en gebouwd dat zij kunnen worden uitgerust met systemen waarmee dit risico kan worden vermeden.
c)
De machine moet zo zijn ontworpen en gebouwd dat de lasten niet op gevaarlijke wijze uit hun baan of onverwachts in een vrije val kunnen geraken wanneer de krachtbron geheel of gedeeltelijk uitvalt of zelfs wanneer de bediener ophoudt de machine te bedienen.
d)
Het mag onder normale bedrijfsomstandigheden niet mogelijk zijn de last uitsluitend met gebruikmaking van de frictierem te laten zakken, behalve bij machines waarvan de functie een dergelijke toepassing vereist.
e)
De grijporganen moeten zo zijn ontworpen en geconstrueerd dat een ongewild vallen van de last wordt vermeden.
4.1.2.7. Bewegingen bij de behandeling van lasten
```

### eu-machinery-directive-2006-42 p-bac9f24bd11e80fc2b7a7fd3 (cited by lk-b2b131dd-91a6-437b-b967-167a7c216195, lk-c0bc443d-5410-4be6-8977-798ae5222056)

```text
6.1.2. Controle van de belasting voor machines die worden aangedreven door een andere krachtbron dan menskracht
De eisen van punt 4.2.2 zijn van toepassing ongeacht de waarden van de maximale werklast en van het maximale kantelmoment, tenzij de fabrikant kan aantonen dat er geen risico voor overbelasting of kantelen bestaat.
6.2. BEDIENINGSORGANEN
Wanneer de veiligheidseisen niet verplichten tot andere oplossingen, moet de drager in de regel zodanig zijn ontworpen en gebouwd dat de personen in de drager beschikken over bedieningsorganen om de drager te laten stijgen en dalen en in voorkomend geval andere verplaatsingen.
Tijdens bedrijf moeten deze bedieningsorganen voorrang hebben op alle andere bedieningsorganen voor dezelfde bewegingen, behalve op de noodstopinrichtingen.
De bedieningsorganen voor deze bewegingen moeten van het „hold-to-run”-type (waarbij de bediening moet worden aangehouden) zijn, behalve indien de drager zelf volledig omsloten is.
6.3. RISICO VOOR PERSONEN IN OF OP DE DRAGER
6.3.1. Risico's in verband met bewegingen van de drager
Machines voor het heffen of hijsen van personen moeten zodanig zijn ontworpen, gebouwd of uitgerust dat versnelling of vertraging van de drager geen risico voor personen oplevert.
6.3.2. Risico in verband met het uit of van de drager vallen
De drager mag niet zodanig hellen dat er risico voor vallen van de vervoerde personen ontstaat, ook niet tijdens de bewegingen van machine en drager.
Indien de drager is ontworpen om als werkplek te worden gebruikt, moet de stabiliteit ervan worden gewaarborgd en moeten gevaarlijke bewegingen worden voorkomen.
Indien de in punt 1.5.15 bedoelde maatregelen niet voldoende zijn, moet de drager zijn uitgerust met voldoende passende verankeringspunten voor het aantal personen dat zich in de drager kan bevinden. De verankeringspunten moeten sterk genoeg zijn om de persoonlijke beschermingsmiddelen tegen vallen te bevestigen.
Luiken in het grondvlak of het plafond of zijdeuren moeten zodanig zijn ontworpen en gebouwd dat zij niet onopzettelijk kunnen worden geopend, en de openingsrichting ervan het risico van vallen bij onverwacht opengaan ondervangt.
6.3.3. Risico in verband met voorwerpen die op de drager vallen
Indien het risico bestaat dat voorwerpen op de drager vallen en personen in gevaar brengen, moet de drager voorzien zijn van een beschermdak.
6.4. MACHINES DIE VASTE STOPPLAATSEN BEDIENEN
6.4.1. Risico's voor personen die zich in of op de drager bevinden
De drager moet zodanig zijn ontworpen en gebouwd dat risico's in verband met contacten tussen personen en/of voorwerpen in of op de drager, en vaste of bewegende elementen worden voorkomen. Indien nodig moet de drager zelf daartoe volledig worden omsloten en worden uitgerust met deuren die voorzien zijn van een vergrendelingsmechanisme dat gevaarlijke bewegingen van de drager verhindert zolang de deuren niet gesloten zijn. De deuren moeten gesloten blijven wanneer de drager stopt tussen stopplaatsen en als er gevaar bestaat voor uit of van de drager vallen.
De machine moet zodanig zijn ontworpen en gebouwd en, indien nodig, uitgerust zijn met inrichtingen dat ongecontroleerde bewegingen van de drager naar boven of naar beneden worden voorkomen. De inrichtingen moeten in staat zijn om een drager met de maximale werklast bij de voorzienbare maximumsnelheid te stoppen.
```

### eu-machinery-directive-2006-42 p-70d911b07c1b2c4e88260444 (context by lk-c0bc443d-5410-4be6-8977-798ae5222056)

```text
De remvertraging bij het stoppen mag geen gevaar opleveren voor de personen die zich in of op de drager bevinden, ongeacht de belasting van de drager.
6.4.2. Besturingssysteem bij de stopplaatsen
De bedieningsorganen bij stopplaatsen, met uitzondering van de noodinrichtingen, mogen geen bewegingen van de drager teweegbrengen wanneer:
—
de bedieningsorganen in of op de drager worden bediend,
—
de drager niet bij een stopplaats is.
6.4.3. Toegang tot de drager
De afschermingen bij de stopplaatsen en op de drager moeten zodanig zijn ontworpen en gebouwd dat een veilige overgang naar en van de drager wordt gewaarborgd, rekening houdend met het voorzienbare scala van goederen en personen die moeten worden gehesen of geheven.
6.5. MERKTEKENS
Op de drager moeten de noodzakelijke merktekens met het oog de veiligheid zijn aangebracht, met inbegrip van:
—
het maximumaantal personen dat in of op de drager is toegestaan,
—
de maximale werklast.
BIJLAGE II
Verklaringen
1. INHOUD
A. EG-VERKLARING VAN OVEREENSTEMMING BETREFFENDE MACHINES
Deze verklaring en de vertalingen daarvan moeten worden opgesteld volgens dezelfde voorwaarden als de gebruiksaanwijzing (zie bijlage I, punt 1.7.4.1, onder a) en b)); zij moeten beschikbaar zijn in machineschrift of in handgeschreven hoofdletters.
```

### eu-machinery-directive-2006-42 p-5ce1c2c4c0402e201ec1f653 (context by lk-c6afcd70-1bf3-4f4a-af89-87725f5294db)

```text
4.1.3. Geschiktheid voor het beoogde gebruik
De fabrikant of diens gemachtigde moet op het tijdstip van het in de handel brengen of van de eerste inbedrijfstelling van een hijs- of hefmachine of van een hijs- of hefgereedschap alle passende maatregelen nemen of laten nemen teneinde te waarborgen dat de bedrijfsklare hijs- of hefmachine of het bedrijfsklare hijs- of hefgereedschap, ongeacht of deze met mankracht of machinaal werken, hun gespecificeerde functies veilig kunnen verrichten.
De in punt 4.1.2.3 bedoelde statische en dynamische beproevingen moeten worden uitgevoerd op alle bedrijfsklare hijs- of hefmachines.
Wanneer de hijs- of hefmachine niet kan worden gemonteerd in de lokalen van de fabrikant of van diens gemachtigde, moeten de nodige maatregelen worden genomen op de plaats van gebruik. In het andere geval mogen de nodige maatregelen worden genomen in de lokalen van de fabrikant of op de plaats van gebruik.
4.2. EISEN VOOR ANDERE DAN MET MANKRACHT AANGEDREVEN MACHINES
4.2.1. Besturing van de bewegingen
De besturingsorganen waarmee de bewegingen van de machine of de uitrusting ervan worden bestuurd, moeten van het „hold-to-run”-type (besturing, waarbij het bedieningsorgaan moet worden aangehouden) zijn. Voor gedeeltelijk of geheel uitgevoerde bewegingen, waarbij geen gevaar bestaat voor het tegen elkaar botsen van last en machine, mogen bovengenoemde organen echter worden vervangen door bedieningsorganen die bewegingen met automatische stilstand op van tevoren ingestelde posities mogelijk maken, zonder dat de bediener de bedieningsorganen ingeschakeld houdt.
4.2.2. Belastingsbegrenzing
Machines waarvan de maximale werklast ten minste 1 000 kg of het kantelmoment ten minste 40 000 Nm bedraagt, moeten zijn uitgerust met inrichtingen die de bestuurder waarschuwen en gevaarlijke bewegingen voorkomen in geval van:
—
overbelasting door overschrijding van de maximale werklast of van het maximale kantelmoment door een te zware werklast, of
—
overschrijding van het kantelmoment.
4.2.3. Door kabels geleide installaties
Draag-, trek- of draag-trekkabels moeten worden gespannen door een tegengewicht of door een inrichting waarmee permanent de spanning kan worden geregeld.
4.3. INFORMATIE EN MERKTEKENS
4.3.1. Kettingen, kabels en banden
Iedere ketting-, kabel- of bandlengte die geen deel uitmaakt van een samenstel, moet een merkteken of, wanneer dat niet mogelijk is, een etiket of een niet verwijderbare ring dragen met de gegevens van de fabrikant of diens gemachtigde, alsmede de identificatie van de desbetreffende verklaring.
De hierboven genoemde verklaring moet de volgende minimumgegevens bevatten:
a)
```

### eu-machinery-directive-2006-42 p-08e9d744b30d176880638d72 (cited by lk-c6afcd70-1bf3-4f4a-af89-87725f5294db)

```text
naam en adres van de fabrikant en, in voorkomend geval, diens gemachtigde;
b)
een beschrijving van de ketting of kabel met vermelding van:
—
de nominale afmetingen,
—
de uitvoering,
—
het fabricagemateriaal,
—
elke speciale metallurgische behandeling van het materiaal;
c)
de toegepaste beproevingsmethode;
d)
de maximale belasting van de ketting of de kabel bij gebruik. Naar gelang van de beoogde toepassingen kan een reeks van waarden worden aangegeven.
4.3.2. Hijs- en hefgereedschappen
Hijs- en hefgereedschappen moeten de volgende informatie dragen:
—
identificatie van het materiaal wanneer deze informatie nodig is met het oog op het veilige gebruik ervan,
—
```

### eu-machinery-directive-2006-42 p-b22e0002183a0e61222d75ab (context by lk-d2b2c4f6-fc87-4c33-9ef9-78928f8503d8)

```text
De bedieningspost van de machines moet zich op een plaats bevinden waar het zicht op de baan van de bewegende delen optimaal is om mogelijke botsingen met personen, materieel of andere machines die tegelijkertijd kunnen bewegen en die een mogelijke bron van gevaar zijn, te voorkomen.
Machines met geleide last moeten zodanig zijn ontworpen en gebouwd dat wordt voorkomen dat personen verwond kunnen worden door bewegingen van de last, de drager of eventuele tegengewichten.
4.1.2.8. Machines die vaste stopplaatsen bedienen
4.1.2.8.1. Bewegingen van de drager
De bewegingen van de drager van machines die vaste stopplaatsen bedienen, moeten gebeuren langs starre geleiders voor de bewegingen naar en op de stopplaatsen. Schaarsystemen worden eveneens als starre geleiding beschouwd.
4.1.2.8.2. Toegang tot de drager
Wanneer personen toegang tot de drager hebben, moet de machine zodanig ontworpen en gebouwd zijn dat de drager stationair blijft gedurende de tijd dat personen toegang tot de drager hebben, in het bijzonder tijdens het laden en lossen.
De machine moet zodanig ontworpen en gebouwd zijn dat het niveauverschil tussen de drager en de bedienende stopplaats geen risico voor struikelen oplevert.
4.1.2.8.3. Risico's in verband met contact met de bewegende drager
De doorlopen ruimte moet tijdens de normale werking ontoegankelijk worden gemaakt indien dat nodig is om te voldoen aan het vereiste van punt 4.1.2.7, tweede alinea.
Indien het risico bestaat dat personen die zich tijdens inspectie of onderhoud onder of boven de drager bevinden, geplet kunnen worden tussen de drager en vaste gedeelten, moet voor voldoende vrije ruimte worden gezorgd door middel van veiligheidsruimten of van mechanische inrichtingen die de beweging van de drager blokkeren.
4.1.2.8.4. Risico in verband met een last die van de drager valt
Indien er een risico kan ontstaan doordat de last van de drager valt, moet de machine zodanig zijn ontworpen en gebouwd dat dit risico wordt voorkomen.
4.1.2.8.5. Stopplaatsen
Risico's in verband met contact van personen op stopplaatsen met de bewegende drager of andere bewegende delen moeten worden voorkomen.
Indien het risico bestaat dat personen in de door de drager doorlopen ruimte vallen wanneer de drager niet op de stopplaats aanwezig is, moeten afschermingen worden aangebracht om dit risico te voorkomen. Deze afschermingen mogen niet in de richting van de doorlopen ruimte opengaan. Ze moeten voorzien zijn van een vergrendelingsinrichting bediend door de positie van de drager, ter voorkoming van:
—
gevaarlijke bewegingen van de drager, voordat de afschermingen gesloten en vergrendeld zijn,
—
de gevaarlijke opening van een afscherming, voordat de drager is gestopt op de overeenstemmende stopplaats.
```

### eu-machinery-directive-2006-42 p-71d07508087de5c8675431d7 (context by lk-d34183e1-c060-45d3-bc11-06835b259b8a)

```text
o)
de voorwaarden waaronder de machines voldoen aan de stabiliteitseis tijdens gebruik, vervoer, montage en demontage, alsmede wanneer zij buiten bedrijf zijn, tijdens beproevingen en bij voorzienbare storingen;
p)
instructies met het oog op een veilig vervoer, verplaatsen en opslaan, met vermelding van de massa van de machine en van de verschillende delen ervan, indien zij regelmatig afzonderlijk moeten worden vervoerd;
q)
de te volgen werkwijze bij ongevallen of storingen; indien blokkering kan optreden, de werkwijze volgens welke de blokkering zonder risico kan worden verholpen;
r)
de beschrijving van de afstellings- en onderhoudswerkzaamheden die de gebruiker moet verrichten alsook de in acht te nemen voorkomingsmaatregelen;
s)
instructies met het oog op een veilig afstellen en onderhoud, met inbegrip van de daarbij te nemen beschermingsmaatregelen;
t)
specificaties betreffende de te gebruiken vervangingsonderdelen, indien deze van invloed zijn op de gezondheid en de veiligheid van de bedieners;
u)
de volgende informatie over de emissie van luchtgeluid:
—
de A-gewogen geluidsemissiedruk op de werkplekken, voorzover deze hoger is dan 70 dB(A); als het niveau lager of gelijk is aan 70 dB(A), dan moet dit worden vermeld,
—
de maximale waarde van de C-gewogen momentane geluidsemissiedruk op de werkplekken, wanneer deze meer dan 63 Pa bedraagt (130 dB ten opzichte van 20 μPa),
—
het A-gewogen niveau van het door de machine uitgestraalde geluidsvermogen, indien het niveau van de A-gewogen geluidsemissiedruk op de werkplekken hoger is dan 80 dB(A).
```

### eu-machinery-directive-2006-42 p-a8cf2320dd6bf00fd05b0266 (cited by lk-d34183e1-c060-45d3-bc11-06835b259b8a)

```text
Deze waarden worden hetzij voor de betrokken machine reëel gemeten, hetzij vastgesteld uitgaande van metingen bij een technisch vergelijkbare machine die representatief is voor de te fabriceren machine.
Wanneer de machine zeer grote afmetingen heeft, kan de aanduiding van het A-gewogen geluidsvermogen worden vervangen door de aanduiding van de A-gewogen niveaus van de geluidsemissiedruk op gespecificeerde plaatsen rondom de machine.
Wanneer de geharmoniseerde normen niet worden toegepast, moeten de geluidsniveaus worden gemeten met de voor de machine meest geschikte meetmethode. Indien geluidsemissiewaarden worden vermeld, moeten de onzekerheidsfactoren in verband met deze waarden worden gespecificeerd. De bedrijfsomstandigheden van de machine tijdens de metingen en de voor de metingen gebruikte methoden, moeten worden beschreven.
Wanneer de werkplek of werkplekken niet of niet kunnen worden bepaald, moet de meting van het A-gewogen geluidsdrukniveau worden verricht op 1 m van het machine-oppervlak en op een hoogte van 1,60 m boven het grondvlak of het toegangsplatform. De positie en de waarde van de maximale geluidsdruk moeten worden aangegeven.
Als specifieke richtlijnen van de Gemeenschap andere voorschriften geven voor het meten van het geluidsdruk- of geluidsvermogenniveau, moeten deze richtlijnen worden toegepast en zijn de desbetreffende bepalingen van dit punt niet van toepassing;
v)
indien de machine niet-ioniserende straling kan uitzenden die gevaarlijk kan zijn voor personen, in het bijzonder personen met actieve of niet-actieve implanteerbare medische hulpmiddelen, informatie over de hoeveelheid uitgezonden straling waaraan de bediener en eventuele andere personen zijn blootgesteld.
1.7.4.3. Verkoopsliteratuur
Verkoopsliteratuur waarin de machine wordt beschreven, mag niet in tegenspraak zijn met de gebruiksaanwijzing inzake de gezondheids- en veiligheidsaspecten. Verkoopsliteratuur waarin de prestatiekenmerken van de machine worden beschreven, moet dezelfde gegevens over emissies bevatten als de gebruiksaanwijzing.
2. AANVULLENDE ESSENTIËLE VEILIGHEIDS- EN GEZONDHEIDSEISEN VOOR BEPAALDE CATEGORIEËN MACHINES
▼M2
Machines voor voedingsnijverheid, machines bestemd voor cosmetische of farmaceutische industrie, met de hand vastgehouden en/of handgeleide machines, draagbare bevestigingswerktuigen en andere slagwerktuigen, alsook machines voor de bewerking van hout en materiaal met vergelijkbare fysische kenmerken en machines voor de toepassing van pesticiden moeten aan alle in dit hoofdstuk opgenomen essentiële veiligheids- en gezondheidseisen voldoen (zie algemene beginselen, punt 4).
▼B
2.1. MACHINES VOOR DE VOEDINGSNIJVERHEID EN MACHINES BESTEMD VOOR COSMETISCHE OF FARMACEUTISCHE PRODUCTEN
2.1.1. Algemeen
Machines bestemd voor gebruik met levensmiddelen of voor cosmetische of farmaceutische producten moeten zodanig zijn ontworpen en gebouwd dat elk risico voor infectie-, ziekte- en besmettingsrisico wordt voorkomen.
De volgende voorschriften moeten in acht worden genomen:
a)
materialen die met levensmiddelen, cosmetische of farmaceutische producten in aanraking komen of bestemd zijn te komen, moeten aan de desbetreffende richtlijnen voldoen. De machine moet zodanig zijn ontworpen en gebouwd dat deze materialen vóór elk gebruik gereinigd kunnen worden; indien dit niet mogelijk is, moeten wegwerponderdelen worden gebruikt;
b)
```

### eu-machinery-directive-2006-42 p-8eac84e920379f74701b5735 (context by lk-d34183e1-c060-45d3-bc11-06835b259b8a)

```text
alle oppervlakken, andere dan die van wegwerponderdelen, die met levensmiddelen, cosmetische of farmaceutische producten in aanraking komen, moeten:
—
glad zijn en mogen geen rillen of spleten bevatten waarin zich organisch materiaal kan ophopen; dit geldt ook voor de verbindingen tussen twee oppervlakken,
—
zodanig zijn ontworpen en gebouwd dat uitstekende delen, opstaande randen en holten bij de verbindingen zoveel mogelijk worden vermeden,
—
gemakkelijk gereinigd en gedesinfecteerd kunnen worden, indien nodig na verwijdering van eenvoudig te demonteren delen; oppervlakken aan de binnenkant moeten gebogen verbindingen hebben met een straal die voldoende groot is om een grondige reiniging mogelijk te maken;
c)
uit levensmiddelen, cosmetische of farmaceutische producten afkomstige vloeistoffen, gassen en aërosolen, alsmede reinigings-, ontsmettings- en spoelmiddelen moeten volledig uit de machine kunnen worden afgevoerd (indien mogelijk in een stand „reiniging”);
d)
de machine moet zo zijn ontworpen en gebouwd dat iedere infiltratie van stoffen of binnendringing van levende wezens, met name van insecten, en iedere ophoping van organische stoffen in zones die niet gereinigd kunnen worden, wordt voorkomen;
e)
de machine moet zo zijn ontworpen en gebouwd dat voor de gezondheid gevaarlijk hulpproducten, met inbegrip van de gebruikte smeermiddelen, niet met levensmiddelen, cosmetische of farmaceutische producten in aanraking kunnen komen. Zo nodig moet de machine zodanig zijn ontworpen en gebouwd dat kan worden gecontroleerd of aan deze eis blijvend wordt voldaan.
2.1.2. Gebruiksaanwijzing
De gebruiksaanwijzing voor machines voor de voedingsnijverheid en machines bestemd voor gebruik met cosmetische of farmaceutische producten moet de aanbevolen producten en methoden aanduiden voor het schoonmaken, desinfecteren en reinigen, niet alleen voor de gemakkelijk bereikbare delen, maar ook voor de delen die niet of beter niet bereikbaar zijn.
2.2. MET DE HAND VASTGEHOUDEN EN/OF HANDGELEIDE DRAAGBARE MACHINES
2.2.1. Algemeen
Draagbare machines die met de hand worden vastgehouden en/of met de hand geleid worden, moeten:
—
afhankelijk van het type een steunvlak hebben dat groot genoeg is en er moet een voldoende aantal handvatten en steunen met de gepaste afmetingen zodanig zijn aangebracht, dat de stabiliteit van de machine in de beoogde bedrijfsomstandigheden verzekerd is,
```

