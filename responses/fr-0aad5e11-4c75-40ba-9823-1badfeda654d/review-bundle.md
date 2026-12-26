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

## lk-01679f54-37bf-45a3-bdc3-f32b784c5fd2

- inputSha256: `ece96f000fd576ede06095beeeef97988832f271325fd8cf2a34c38f9ca06342`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-59ebe0960a9fea20794eae1d (cited), eu-machinery-directive-2006-42/p-83c5b0a4c03a06713f95fa78 (cited), eu-machinery-directive-2006-42/p-de3a838ede2dd2c1c4bacbc3 (context), eu-machinery-directive-2006-42/p-e8ac18cd8d1f0ca68022d498 (context), eu-machinery-directive-2006-42/p-e3a40ed350dc690956c1f770 (context), eu-machinery-directive-2006-42/p-59600590ae86543e3ea22cbb (cited), eu-machinery-directive-2006-42/p-a27051d422b400d1e9eb18f8 (context), eu-machinery-regulation-2023-1230/p-58f086783b2cfe1429105f78 (context), eu-machinery-regulation-2023-1230/p-26ead602469a1923ba8f064a (cited), eu-machinery-regulation-2023-1230/p-bd60525390b43d8906f5cfe8 (cited), eu-machinery-regulation-2023-1230/p-ab77056e3d31317fb839b4f1 (context), eu-machinery-regulation-2023-1230/p-a06daab11490f2b92f419673 (cited), eu-machinery-regulation-2023-1230/p-675aef8eeba53e2d08597e00 (context), eu-machinery-regulation-2023-1230/p-68775b255ea1d217be81a82a (context), eu-machinery-regulation-2023-1230/p-a4104fadc3a499dfbb656716 (cited), eu-machinery-regulation-2023-1230/p-ba72fc77938e68cf91a9bcc3 (context), eu-machinery-regulation-2023-1230/p-db41a88cfdc049dcde96a703 (context), eu-machinery-regulation-2023-1230/p-134b4650c569fd5d76d35979 (cited), eu-machinery-regulation-2023-1230/p-909fa74a6da28427fa26b1fa (context), eu-machinery-directive-2006-42/p-c5d9aa3c950b8ca397067b2a (context), eu-machinery-directive-2006-42/p-1cca5de0d8dd87bf6fa9d5bb (cited), eu-machinery-directive-2006-42/p-bb8064710bb3c640aaf123ed (context)

```json
{"schemaVersion":"1.2.0","id":"lk-01679f54-37bf-45a3-bdc3-f32b784c5fd2","kind":"threshold","title":"Directive: mobile machinery whole-body vibration reporting (applies until 19 January 2027)","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-83c5b0a4c03a06713f95fa78","quote":"de maximale kwadratische gemiddelde waarde van de frequentie van de gewogen versnelling waaraan het gehele lichaam wordt blootgesteld, wanneer deze meer dan 0,5 m/s2 bedraagt. Wanneer deze waarde niet meer dan 0,5 m/s2 bedraagt, moet dit worden vermeld;"},{"id":"e2","sourceId":"eu-machinery-directive-2006-42","passageId":"p-59ebe0960a9fea20794eae1d","quote":"In de gebruiksaanwijzing moeten de volgende gegevens worden vermeld betreffende de trillingen die door de machine worden doorgegeven aan het hand-armstelsel dan wel aan het gehele lichaam:"},{"id":"e3","sourceId":"eu-machinery-directive-2006-42","passageId":"p-83c5b0a4c03a06713f95fa78","quote":"de afwijking van de meting.\nDeze waarden worden voor de betrokken machine reëel gemeten, dan wel vastgesteld uitgaande van metingen bij een technisch vergelijkbare machine die representatief is voor de te fabriceren machine.\nWanneer geen geharmoniseerde normen worden toegepast, moeten de trillingsgegevens worden gemeten met de meetnorm die het best bij de machine past.\nDe bedrijfsomstandigheden van de machine tijdens de metingen en de voor de metingen gebruikte meetnorm, moeten worden beschreven."},{"id":"e4","sourceId":"eu-machinery-directive-2006-42","passageId":"p-59ebe0960a9fea20794eae1d","quote":"3.6.3.1. Risico's ten gevolge van trillingen"},{"id":"e5","sourceId":"eu-machinery-directive-2006-42","passageId":"p-59600590ae86543e3ea22cbb","quote":"Machines waaraan gevaren in verband met de mobiliteit zijn verbonden, moeten aan alle in dit hoofdstuk opgenomen essentiële veiligheids- en gezondheidseisen voldoen (zie Algemene beginselen, punt 4)."},{"id":"e6","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-26ead602469a1923ba8f064a","quote":"Richtlijn 2006/42/EG wordt met ingang van ►C1 20 januari 2027 ◄ ingetrokken."},{"id":"e7","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a06daab11490f2b92f419673","quote":"Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ ."},{"id":"e8","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-bd60525390b43d8906f5cfe8","quote":"De lidstaten belemmeren niet dat producten die vóór ►C1 20 januari 2027 ◄ overeenkomstig Richtlijn 2006/42/EG in de handel zijn gebracht, op de markt worden aangeboden."},{"id":"e9","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a4104fadc3a499dfbb656716","quote":"Wanneer fabrikanten een machine of verwant product in de handel brengen of in bedrijf stellen, waarborgen zij dat deze machine of dit verwante product overeenkomstig de essentiële gezondheids- en veiligheidseisen van bijlage III is ontworpen en gebouwd."},{"id":"e10","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-26ead602469a1923ba8f064a","quote":"Verwijzingen naar de ingetrokken Richtlijn 2006/42/EG gelden als verwijzingen naar deze verordening en worden gelezen volgens de concordantietabel in bijlage XII."},{"id":"e11","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-134b4650c569fd5d76d35979","quote":"Rectificatie, PB L 169, 4.7.2023, blz. 35 ((EU) 2023/1230)"},{"id":"e12","sourceId":"eu-machinery-directive-2006-42","passageId":"p-1cca5de0d8dd87bf6fa9d5bb","quote":"Zij passen die bepalingen toe met ingang van 29 december 2009."}],"actor":{"text":"Manufacturer or authorised representative within the scope of the cited machinery directive provision","evidenceIds":["e1"]},"action":{"text":"In the instructions (Annex I point 3.6.3.1), state the maximum root mean square value of frequency-weighted acceleration to which the whole body is exposed if it exceeds 0.5 m/s²; if it does not exceed 0.5 m/s², state this. Also state the uncertainty of the measurement. The values are measured on the machinery concerned or established from measurements on technically comparable machinery representative of the machinery to be produced; where harmonised standards are not applied, the most appropriate measurement code is used; the operating conditions during measurement and the measurement code used are described.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"Machinery presenting hazards due to its mobility (Annex I part 3).","evidenceIds":["e5"]}],"timing":[{"text":"The Directive applies up to and including 19 January 2027. Regulation (EU) 2023/1230 repeals it with effect from 20 January 2027 (Article 51(2)) and applies in general from that day; some of its articles apply on other dates (Article 54).","evidenceIds":["e6","e7"]},{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e8"]},{"text":"From 20 January 2027 manufacturers placing machinery or related products on the market or putting them into service must ensure design and construction in accordance with the essential health and safety requirements of Annex III to Regulation (EU) 2023/1230 (Article 10(1)); references to the Directive are read as references to the Regulation according to the correlation table in Annex XII (Article 51(2)). The corresponding Annex III point is not identified in this record.","evidenceIds":["e9","e10"]}],"quantities":[{"text":"0.5 m/s² emission reporting threshold; not occupational daily exposure limit.","evidenceIds":["e1"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","Directive 2006/42/EC must be read with applicable national transposition and transition to Regulation (EU) 2023/1230. Manufacturer design and documentation duties are not automatically site employer duties. No executable rule.","LR5 improvement 2026-12-26: added the end of application of Directive 2006/42/EC (repealed from 20 January 2027 by Regulation (EU) 2023/1230 art. 51(2); Regulation applicable from that date, art. 54; art. 52(1) for products placed on the market before then) as timing claims and legalValidity, quoted from the archived Regulation. Also: the action now states that the value goes in the instructions (point 3.6.3.1) and adds the measurement basis of the same point (uncertainty, measurement on the machine or a representative comparable machine, measurement code, operating conditions); the part 3 scope sentence is quoted as a condition."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-12-29","evidenceIds":["e12"],"note":"Article 26(1): Member States apply the provisions that transpose the Directive from 29 December 2009. The quoted passages of the Directive are original text in the archived consolidation, not marked as amended. The Belgian transposition is not archived, so its own start date is not verified."},"applicationUntil":{"status":"KNOWN","value":"2027-01-20","evidenceIds":["e6","e7","e11"],"note":"Exclusive: the last day is 19 January 2027. The date is the corrected one: the archived consolidation marks it C1, for the corrigendum in OJ L 169 of 4 July 2023, p. 35."},"verifiedOn":"2026-12-26"}}
```

## lk-0227d1b3-c489-49a7-b17a-9b1d60c5c237

- inputSha256: `bd261a890be7dc8beca4e59742c52ca2fd9aa90ddfea252acf4a7e8d8a2444f6`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-59600590ae86543e3ea22cbb (context), eu-machinery-directive-2006-42/p-a27051d422b400d1e9eb18f8 (cited), eu-machinery-directive-2006-42/p-bffae9e99e94336ffb6b10ff (context), eu-machinery-regulation-2023-1230/p-58f086783b2cfe1429105f78 (context), eu-machinery-regulation-2023-1230/p-26ead602469a1923ba8f064a (cited), eu-machinery-regulation-2023-1230/p-bd60525390b43d8906f5cfe8 (cited), eu-machinery-regulation-2023-1230/p-ab77056e3d31317fb839b4f1 (context), eu-machinery-regulation-2023-1230/p-a06daab11490f2b92f419673 (cited), eu-machinery-regulation-2023-1230/p-675aef8eeba53e2d08597e00 (context), eu-machinery-regulation-2023-1230/p-68775b255ea1d217be81a82a (context), eu-machinery-regulation-2023-1230/p-a4104fadc3a499dfbb656716 (cited), eu-machinery-regulation-2023-1230/p-ba72fc77938e68cf91a9bcc3 (context), eu-machinery-regulation-2023-1230/p-db41a88cfdc049dcde96a703 (context), eu-machinery-regulation-2023-1230/p-134b4650c569fd5d76d35979 (cited), eu-machinery-regulation-2023-1230/p-909fa74a6da28427fa26b1fa (context), eu-machinery-directive-2006-42/p-c5d9aa3c950b8ca397067b2a (context), eu-machinery-directive-2006-42/p-1cca5de0d8dd87bf6fa9d5bb (cited), eu-machinery-directive-2006-42/p-bb8064710bb3c640aaf123ed (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0227d1b3-c489-49a7-b17a-9b1d60c5c237","kind":"obligation","title":"Directive: seat restraint when crushing risk in rollover (applies until 19 January 2027)","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-a27051d422b400d1e9eb18f8","quote":"Als het risico bestaat dat door de machine meegevoerde bedieners of andere personen bij kanteling of omslaan kunnen worden geplet tussen de delen van de machine en de grond, met name in geval van machines die zijn uitgerust met een beschermende structuur als bedoeld in punt 3.4.3 of punt 3.4.4, moeten hun zitplaatsen voorzien zijn van of uitgerust worden met een vasthoudsysteem dat de personen op hun zitplaats houdt zonder de noodzakelijke handelingen bij het werk of de bewegingen ten opzichte van de structuur als gevolg van de vering van de zitplaats te belemmeren. Dergelijke beveiligingssystemen moeten niet worden geplaatst indien daardoor risico wordt vergroot."},{"id":"e2","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-26ead602469a1923ba8f064a","quote":"Richtlijn 2006/42/EG wordt met ingang van ►C1 20 januari 2027 ◄ ingetrokken."},{"id":"e3","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a06daab11490f2b92f419673","quote":"Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ ."},{"id":"e4","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-bd60525390b43d8906f5cfe8","quote":"De lidstaten belemmeren niet dat producten die vóór ►C1 20 januari 2027 ◄ overeenkomstig Richtlijn 2006/42/EG in de handel zijn gebracht, op de markt worden aangeboden."},{"id":"e5","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a4104fadc3a499dfbb656716","quote":"Wanneer fabrikanten een machine of verwant product in de handel brengen of in bedrijf stellen, waarborgen zij dat deze machine of dit verwante product overeenkomstig de essentiële gezondheids- en veiligheidseisen van bijlage III is ontworpen en gebouwd."},{"id":"e6","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-26ead602469a1923ba8f064a","quote":"Verwijzingen naar de ingetrokken Richtlijn 2006/42/EG gelden als verwijzingen naar deze verordening en worden gelezen volgens de concordantietabel in bijlage XII."},{"id":"e7","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-134b4650c569fd5d76d35979","quote":"Rectificatie, PB L 169, 4.7.2023, blz. 35 ((EU) 2023/1230)"},{"id":"e8","sourceId":"eu-machinery-directive-2006-42","passageId":"p-1cca5de0d8dd87bf6fa9d5bb","quote":"Zij passen die bepalingen toe met ingang van 29 december 2009."}],"actor":{"text":"Manufacturer or authorised representative within the scope of the cited machinery directive provision","evidenceIds":["e1"]},"action":{"text":"Provide seat restraints holding carried operators or other persons in their seats without obstructing necessary work or movement relative to protective structure resulting from seat suspension, where rollover crushing risk exists.","evidenceIds":["e1"]},"conditions":[{"text":"Risk of crushing between machine parts and ground on overturning or rollover.","evidenceIds":["e1"]}],"exceptions":[{"text":"Do not install such restraint systems if they increase risk.","evidenceIds":["e1"]}],"timing":[{"text":"The Directive applies up to and including 19 January 2027. Regulation (EU) 2023/1230 repeals it with effect from 20 January 2027 (Article 51(2)) and applies in general from that day; some of its articles apply on other dates (Article 54).","evidenceIds":["e2","e3"]},{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e4"]},{"text":"From 20 January 2027 manufacturers placing machinery or related products on the market or putting them into service must ensure design and construction in accordance with the essential health and safety requirements of Annex III to Regulation (EU) 2023/1230 (Article 10(1)); references to the Directive are read as references to the Regulation according to the correlation table in Annex XII (Article 51(2)). The corresponding Annex III point is not identified in this record.","evidenceIds":["e5","e6"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","Directive 2006/42/EC must be read with applicable national transposition and transition to Regulation (EU) 2023/1230. Manufacturer design and documentation duties are not automatically site employer duties. No executable rule.","LR5 improvement 2026-12-26: added the end of application of Directive 2006/42/EC (repealed from 20 January 2027 by Regulation (EU) 2023/1230 art. 51(2); Regulation applicable from that date, art. 54; art. 52(1) for products placed on the market before then) as timing claims and legalValidity, quoted from the archived Regulation."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-12-29","evidenceIds":["e8"],"note":"Article 26(1): Member States apply the provisions that transpose the Directive from 29 December 2009. The quoted passages of the Directive are original text in the archived consolidation, not marked as amended. The Belgian transposition is not archived, so its own start date is not verified."},"applicationUntil":{"status":"KNOWN","value":"2027-01-20","evidenceIds":["e2","e3","e7"],"note":"Exclusive: the last day is 19 January 2027. The date is the corrected one: the archived consolidation marks it C1, for the corrigendum in OJ L 169 of 4 July 2023, p. 35."},"verifiedOn":"2026-12-26"}}
```

## lk-028c01e7-9310-4a63-8ac1-17647cdca02b

- inputSha256: `232d14cf8e70392f2a4bb4ff65b0beb59243dfc83d3952b24ff24aba17e0a957`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-83c5b0a4c03a06713f95fa78 (context), eu-machinery-directive-2006-42/p-de3a838ede2dd2c1c4bacbc3 (cited), eu-machinery-directive-2006-42/p-9898ac6a79d5f076470ac7ac (context), eu-machinery-regulation-2023-1230/p-58f086783b2cfe1429105f78 (context), eu-machinery-regulation-2023-1230/p-26ead602469a1923ba8f064a (cited), eu-machinery-regulation-2023-1230/p-bd60525390b43d8906f5cfe8 (cited), eu-machinery-regulation-2023-1230/p-ab77056e3d31317fb839b4f1 (context), eu-machinery-regulation-2023-1230/p-a06daab11490f2b92f419673 (cited), eu-machinery-regulation-2023-1230/p-675aef8eeba53e2d08597e00 (context), eu-machinery-regulation-2023-1230/p-68775b255ea1d217be81a82a (context), eu-machinery-regulation-2023-1230/p-a4104fadc3a499dfbb656716 (cited), eu-machinery-regulation-2023-1230/p-ba72fc77938e68cf91a9bcc3 (context), eu-machinery-regulation-2023-1230/p-db41a88cfdc049dcde96a703 (context), eu-machinery-regulation-2023-1230/p-134b4650c569fd5d76d35979 (cited), eu-machinery-regulation-2023-1230/p-909fa74a6da28427fa26b1fa (context), eu-machinery-directive-2006-42/p-c5d9aa3c950b8ca397067b2a (context), eu-machinery-directive-2006-42/p-1cca5de0d8dd87bf6fa9d5bb (cited), eu-machinery-directive-2006-42/p-bb8064710bb3c640aaf123ed (context)

```json
{"schemaVersion":"1.2.0","id":"lk-028c01e7-9310-4a63-8ac1-17647cdca02b","kind":"obligation","title":"Directive: residual derailment protection (applies until 19 January 2027)","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-de3a838ede2dd2c1c4bacbc3","quote":"Indien er ondanks de aanwezigheid van dergelijke voorzieningen een risico op ontsporing of op een defect aan een geleiding of loopspoor blijft bestaan, moeten er voorzieningen zijn die verhinderen dat uitrustingen, componenten of lasten vallen of dat de machine kantelt."},{"id":"e2","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-26ead602469a1923ba8f064a","quote":"Richtlijn 2006/42/EG wordt met ingang van ►C1 20 januari 2027 ◄ ingetrokken."},{"id":"e3","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a06daab11490f2b92f419673","quote":"Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ ."},{"id":"e4","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-bd60525390b43d8906f5cfe8","quote":"De lidstaten belemmeren niet dat producten die vóór ►C1 20 januari 2027 ◄ overeenkomstig Richtlijn 2006/42/EG in de handel zijn gebracht, op de markt worden aangeboden."},{"id":"e5","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a4104fadc3a499dfbb656716","quote":"Wanneer fabrikanten een machine of verwant product in de handel brengen of in bedrijf stellen, waarborgen zij dat deze machine of dit verwante product overeenkomstig de essentiële gezondheids- en veiligheidseisen van bijlage III is ontworpen en gebouwd."},{"id":"e6","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-26ead602469a1923ba8f064a","quote":"Verwijzingen naar de ingetrokken Richtlijn 2006/42/EG gelden als verwijzingen naar deze verordening en worden gelezen volgens de concordantietabel in bijlage XII."},{"id":"e7","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-134b4650c569fd5d76d35979","quote":"Rectificatie, PB L 169, 4.7.2023, blz. 35 ((EU) 2023/1230)"},{"id":"e8","sourceId":"eu-machinery-directive-2006-42","passageId":"p-1cca5de0d8dd87bf6fa9d5bb","quote":"Zij passen die bepalingen toe met ingang van 29 december 2009."}],"actor":{"text":"Manufacturer of rail-guided lifting machinery.","evidenceIds":["e1"]},"action":{"text":"Provide means to prevent equipment, components or loads falling or machine overturning when a derailment or guide failure risk remains.","evidenceIds":["e1"]},"conditions":[{"text":"Residual derailment or guide/track failure risk remains despite existing protective provisions.","evidenceIds":["e1"]}],"timing":[{"text":"The Directive applies up to and including 19 January 2027. Regulation (EU) 2023/1230 repeals it with effect from 20 January 2027 (Article 51(2)) and applies in general from that day; some of its articles apply on other dates (Article 54).","evidenceIds":["e2","e3"]},{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e4"]},{"text":"From 20 January 2027 manufacturers placing machinery or related products on the market or putting them into service must ensure design and construction in accordance with the essential health and safety requirements of Annex III to Regulation (EU) 2023/1230 (Article 10(1)); references to the Directive are read as references to the Regulation according to the correlation table in Annex XII (Article 51(2)). The corresponding Annex III point is not identified in this record.","evidenceIds":["e5","e6"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","Manufacturer product obligations; check Belgian implementation and machinery regulation transition. No executable rule.","LR5 improvement 2026-12-26: added the end of application of Directive 2006/42/EC (repealed from 20 January 2027 by Regulation (EU) 2023/1230 art. 51(2); Regulation applicable from that date, art. 54; art. 52(1) for products placed on the market before then) as timing claims and legalValidity, quoted from the archived Regulation."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-12-29","evidenceIds":["e8"],"note":"Article 26(1): Member States apply the provisions that transpose the Directive from 29 December 2009. The quoted passages of the Directive are original text in the archived consolidation, not marked as amended. The Belgian transposition is not archived, so its own start date is not verified."},"applicationUntil":{"status":"KNOWN","value":"2027-01-20","evidenceIds":["e2","e3","e7"],"note":"Exclusive: the last day is 19 January 2027. The date is the corrected one: the archived consolidation marks it C1, for the corrigendum in OJ L 169 of 4 July 2023, p. 35."},"verifiedOn":"2026-12-26"}}
```

## lk-05cb58ea-2956-4912-81ce-2aacf37d6b43

- inputSha256: `632e45428744be00c39be319de6c9d2b9bc3f83ebd4ad8734a087032822d449e`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-e3a40ed350dc690956c1f770 (context), eu-machinery-directive-2006-42/p-59600590ae86543e3ea22cbb (cited), eu-machinery-directive-2006-42/p-a27051d422b400d1e9eb18f8 (context), eu-machinery-regulation-2023-1230/p-58f086783b2cfe1429105f78 (context), eu-machinery-regulation-2023-1230/p-26ead602469a1923ba8f064a (cited), eu-machinery-regulation-2023-1230/p-bd60525390b43d8906f5cfe8 (cited), eu-machinery-regulation-2023-1230/p-ab77056e3d31317fb839b4f1 (context), eu-machinery-regulation-2023-1230/p-a06daab11490f2b92f419673 (cited), eu-machinery-regulation-2023-1230/p-675aef8eeba53e2d08597e00 (context), eu-machinery-regulation-2023-1230/p-68775b255ea1d217be81a82a (context), eu-machinery-regulation-2023-1230/p-a4104fadc3a499dfbb656716 (cited), eu-machinery-regulation-2023-1230/p-ba72fc77938e68cf91a9bcc3 (context), eu-machinery-regulation-2023-1230/p-db41a88cfdc049dcde96a703 (context), eu-machinery-regulation-2023-1230/p-134b4650c569fd5d76d35979 (cited), eu-machinery-regulation-2023-1230/p-909fa74a6da28427fa26b1fa (context), eu-machinery-directive-2006-42/p-c5d9aa3c950b8ca397067b2a (context), eu-machinery-directive-2006-42/p-1cca5de0d8dd87bf6fa9d5bb (cited), eu-machinery-directive-2006-42/p-bb8064710bb3c640aaf123ed (context)

```json
{"schemaVersion":"1.2.0","id":"lk-05cb58ea-2956-4912-81ce-2aacf37d6b43","kind":"obligation","title":"Directive: mobile machinery driver visibility (applies until 19 January 2027)","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-59600590ae86543e3ea22cbb","quote":"Het zicht vanaf de bestuurdersplaats moet zodanig zijn dat de bestuurder de machine met haar gereedschappen in de voorzienbare werkomstandigheden veilig kan doen werken zonder dat hijzelf of andere personen aan gevaar worden blootgesteld. Indien nodig moeten risico's wegens ontoereikend direct zicht, met behulp van passende middelen worden weggenomen."},{"id":"e2","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-26ead602469a1923ba8f064a","quote":"Richtlijn 2006/42/EG wordt met ingang van ►C1 20 januari 2027 ◄ ingetrokken."},{"id":"e3","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a06daab11490f2b92f419673","quote":"Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ ."},{"id":"e4","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-bd60525390b43d8906f5cfe8","quote":"De lidstaten belemmeren niet dat producten die vóór ►C1 20 januari 2027 ◄ overeenkomstig Richtlijn 2006/42/EG in de handel zijn gebracht, op de markt worden aangeboden."},{"id":"e5","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a4104fadc3a499dfbb656716","quote":"Wanneer fabrikanten een machine of verwant product in de handel brengen of in bedrijf stellen, waarborgen zij dat deze machine of dit verwante product overeenkomstig de essentiële gezondheids- en veiligheidseisen van bijlage III is ontworpen en gebouwd."},{"id":"e6","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-26ead602469a1923ba8f064a","quote":"Verwijzingen naar de ingetrokken Richtlijn 2006/42/EG gelden als verwijzingen naar deze verordening en worden gelezen volgens de concordantietabel in bijlage XII."},{"id":"e7","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-134b4650c569fd5d76d35979","quote":"Rectificatie, PB L 169, 4.7.2023, blz. 35 ((EU) 2023/1230)"},{"id":"e8","sourceId":"eu-machinery-directive-2006-42","passageId":"p-1cca5de0d8dd87bf6fa9d5bb","quote":"Zij passen die bepalingen toe met ingang van 29 december 2009."}],"actor":{"text":"Manufacturer of mobile machinery with a driving position.","evidenceIds":["e1"]},"action":{"text":"Provide safe visibility under foreseeable working conditions and eliminate risks of insufficient direct visibility with suitable means where needed.","evidenceIds":["e1"]},"timing":[{"text":"The Directive applies up to and including 19 January 2027. Regulation (EU) 2023/1230 repeals it with effect from 20 January 2027 (Article 51(2)) and applies in general from that day; some of its articles apply on other dates (Article 54).","evidenceIds":["e2","e3"]},{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e4"]},{"text":"From 20 January 2027 manufacturers placing machinery or related products on the market or putting them into service must ensure design and construction in accordance with the essential health and safety requirements of Annex III to Regulation (EU) 2023/1230 (Article 10(1)); references to the Directive are read as references to the Regulation according to the correlation table in Annex XII (Article 51(2)). The corresponding Annex III point is not identified in this record.","evidenceIds":["e5","e6"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role and applicable version; empty exceptions does not establish that none exist.","Manufacturer product obligations; check Belgian implementation and machinery regulation transition. No executable rule.","LR5 improvement 2026-12-26: added the end of application of Directive 2006/42/EC (repealed from 20 January 2027 by Regulation (EU) 2023/1230 art. 51(2); Regulation applicable from that date, art. 54; art. 52(1) for products placed on the market before then) as timing claims and legalValidity, quoted from the archived Regulation."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-12-29","evidenceIds":["e8"],"note":"Article 26(1): Member States apply the provisions that transpose the Directive from 29 December 2009. The quoted passages of the Directive are original text in the archived consolidation, not marked as amended. The Belgian transposition is not archived, so its own start date is not verified."},"applicationUntil":{"status":"KNOWN","value":"2027-01-20","evidenceIds":["e2","e3","e7"],"note":"Exclusive: the last day is 19 January 2027. The date is the corrected one: the archived consolidation marks it C1, for the corrigendum in OJ L 169 of 4 July 2023, p. 35."},"verifiedOn":"2026-12-26"}}
```

## lk-0a42af29-2ccf-4efb-9250-598daefea5f3

- inputSha256: `78a6e462045052f69b937ee2a33d1bc5c99d5bed3e968d4c6bbffdf364a18589`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-e8ac18cd8d1f0ca68022d498 (context), eu-machinery-directive-2006-42/p-59ebe0960a9fea20794eae1d (cited), eu-machinery-directive-2006-42/p-83c5b0a4c03a06713f95fa78 (context), eu-machinery-regulation-2023-1230/p-58f086783b2cfe1429105f78 (context), eu-machinery-regulation-2023-1230/p-26ead602469a1923ba8f064a (cited), eu-machinery-regulation-2023-1230/p-bd60525390b43d8906f5cfe8 (cited), eu-machinery-regulation-2023-1230/p-ab77056e3d31317fb839b4f1 (context), eu-machinery-regulation-2023-1230/p-a06daab11490f2b92f419673 (cited), eu-machinery-regulation-2023-1230/p-675aef8eeba53e2d08597e00 (context), eu-machinery-regulation-2023-1230/p-68775b255ea1d217be81a82a (context), eu-machinery-regulation-2023-1230/p-a4104fadc3a499dfbb656716 (cited), eu-machinery-regulation-2023-1230/p-ba72fc77938e68cf91a9bcc3 (context), eu-machinery-regulation-2023-1230/p-db41a88cfdc049dcde96a703 (context), eu-machinery-regulation-2023-1230/p-134b4650c569fd5d76d35979 (cited), eu-machinery-regulation-2023-1230/p-909fa74a6da28427fa26b1fa (context), eu-machinery-directive-2006-42/p-c5d9aa3c950b8ca397067b2a (context), eu-machinery-directive-2006-42/p-1cca5de0d8dd87bf6fa9d5bb (cited), eu-machinery-directive-2006-42/p-bb8064710bb3c640aaf123ed (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0a42af29-2ccf-4efb-9250-598daefea5f3","kind":"obligation","title":"Directive: remote-controlled or reversing mobile machinery movement warning (applies until 19 January 2027)","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-59ebe0960a9fea20794eae1d","quote":"Wanneer bij gebruik van op afstand bestuurde machines onder normale gebruiksomstandigheden personen gevaar lopen gestoten of verpletterd te worden, moeten deze machines van passende middelen zijn voorzien om hun bewegingen te signaleren of van middelen om personen tegen die risico's te beschermen."},{"id":"e2","sourceId":"eu-machinery-directive-2006-42","passageId":"p-59ebe0960a9fea20794eae1d","quote":"Dit geldt ook voor machines waarvan het gebruik een systematische herhaling van voor- en achteruitbewegingen op één lijn impliceert en wanneer de bestuurder geen rechtstreeks zicht heeft op de zone achter de machine."},{"id":"e3","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-26ead602469a1923ba8f064a","quote":"Richtlijn 2006/42/EG wordt met ingang van ►C1 20 januari 2027 ◄ ingetrokken."},{"id":"e4","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a06daab11490f2b92f419673","quote":"Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ ."},{"id":"e5","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-bd60525390b43d8906f5cfe8","quote":"De lidstaten belemmeren niet dat producten die vóór ►C1 20 januari 2027 ◄ overeenkomstig Richtlijn 2006/42/EG in de handel zijn gebracht, op de markt worden aangeboden."},{"id":"e6","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a4104fadc3a499dfbb656716","quote":"Wanneer fabrikanten een machine of verwant product in de handel brengen of in bedrijf stellen, waarborgen zij dat deze machine of dit verwante product overeenkomstig de essentiële gezondheids- en veiligheidseisen van bijlage III is ontworpen en gebouwd."},{"id":"e7","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-26ead602469a1923ba8f064a","quote":"Verwijzingen naar de ingetrokken Richtlijn 2006/42/EG gelden als verwijzingen naar deze verordening en worden gelezen volgens de concordantietabel in bijlage XII."},{"id":"e8","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-134b4650c569fd5d76d35979","quote":"Rectificatie, PB L 169, 4.7.2023, blz. 35 ((EU) 2023/1230)"},{"id":"e9","sourceId":"eu-machinery-directive-2006-42","passageId":"p-1cca5de0d8dd87bf6fa9d5bb","quote":"Zij passen die bepalingen toe met ingang van 29 december 2009."}],"actor":{"text":"Manufacturer of remote-controlled machinery, or of machinery whose use involves systematic repeated forward and backward movement on one line where the driver has no direct view of the area behind it.","evidenceIds":["e1","e2"]},"action":{"text":"Provide suitable movement signals or protective means when people risk impact or crushing under normal use.","evidenceIds":["e1"]},"conditions":[{"text":"Remote-controlled machinery: under normal conditions of use, persons are at risk of being struck or crushed.","evidenceIds":["e1"]},{"text":"The same requirement also applies to machinery whose use involves systematic repeated forward and backward movement on one line where the driver has no direct view of the area behind the machine (Annex I point 3.6.1, same paragraph).","evidenceIds":["e2"]}],"timing":[{"text":"The Directive applies up to and including 19 January 2027. Regulation (EU) 2023/1230 repeals it with effect from 20 January 2027 (Article 51(2)) and applies in general from that day; some of its articles apply on other dates (Article 54).","evidenceIds":["e3","e4"]},{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e5"]},{"text":"From 20 January 2027 manufacturers placing machinery or related products on the market or putting them into service must ensure design and construction in accordance with the essential health and safety requirements of Annex III to Regulation (EU) 2023/1230 (Article 10(1)); references to the Directive are read as references to the Regulation according to the correlation table in Annex XII (Article 51(2)). The corresponding Annex III point is not identified in this record.","evidenceIds":["e6","e7"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","Manufacturer product obligations; check Belgian implementation and machinery regulation transition. No executable rule.","LR5 improvement 2026-12-26: added the end of application of Directive 2006/42/EC (repealed from 20 January 2027 by Regulation (EU) 2023/1230 art. 51(2); Regulation applicable from that date, art. 54; art. 52(1) for products placed on the market before then) as timing claims and legalValidity, quoted from the archived Regulation. Also: the second sentence of the same paragraph of point 3.6.1, which extends the requirement to machinery with systematic repeated forward and backward movement on one line without direct rear view, is quoted and added to the actor, conditions and title."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-12-29","evidenceIds":["e9"],"note":"Article 26(1): Member States apply the provisions that transpose the Directive from 29 December 2009. The quoted passages of the Directive are original text in the archived consolidation, not marked as amended. The Belgian transposition is not archived, so its own start date is not verified."},"applicationUntil":{"status":"KNOWN","value":"2027-01-20","evidenceIds":["e3","e4","e8"],"note":"Exclusive: the last day is 19 January 2027. The date is the corrected one: the archived consolidation marks it C1, for the corrigendum in OJ L 169 of 4 July 2023, p. 35."},"verifiedOn":"2026-12-26"}}
```

## lk-127fa634-11d3-4f71-95d1-1d4ce272b390

- inputSha256: `3917eadcc0b964f11d64b56aa77fec2e6b758b19748fcf144414ac23473eb78e`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-a431b80d0c0a20805d0e8622 (context), eu-machinery-directive-2006-42/p-71d07508087de5c8675431d7 (cited), eu-machinery-directive-2006-42/p-a8cf2320dd6bf00fd05b0266 (context), eu-machinery-regulation-2023-1230/p-58f086783b2cfe1429105f78 (context), eu-machinery-regulation-2023-1230/p-26ead602469a1923ba8f064a (cited), eu-machinery-regulation-2023-1230/p-bd60525390b43d8906f5cfe8 (cited), eu-machinery-regulation-2023-1230/p-ab77056e3d31317fb839b4f1 (context), eu-machinery-regulation-2023-1230/p-a06daab11490f2b92f419673 (cited), eu-machinery-regulation-2023-1230/p-675aef8eeba53e2d08597e00 (context), eu-machinery-regulation-2023-1230/p-68775b255ea1d217be81a82a (context), eu-machinery-regulation-2023-1230/p-a4104fadc3a499dfbb656716 (cited), eu-machinery-regulation-2023-1230/p-ba72fc77938e68cf91a9bcc3 (context), eu-machinery-regulation-2023-1230/p-db41a88cfdc049dcde96a703 (context), eu-machinery-regulation-2023-1230/p-134b4650c569fd5d76d35979 (cited), eu-machinery-regulation-2023-1230/p-909fa74a6da28427fa26b1fa (context), eu-machinery-directive-2006-42/p-c5d9aa3c950b8ca397067b2a (context), eu-machinery-directive-2006-42/p-1cca5de0d8dd87bf6fa9d5bb (cited), eu-machinery-directive-2006-42/p-bb8064710bb3c640aaf123ed (context)

```json
{"schemaVersion":"1.2.0","id":"lk-127fa634-11d3-4f71-95d1-1d4ce272b390","kind":"obligation","title":"Directive: accident failure and blockage instructions (applies until 19 January 2027)","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-71d07508087de5c8675431d7","quote":"de te volgen werkwijze bij ongevallen of storingen; indien blokkering kan optreden, de werkwijze volgens welke de blokkering zonder risico kan worden verholpen;"},{"id":"e2","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-26ead602469a1923ba8f064a","quote":"Richtlijn 2006/42/EG wordt met ingang van ►C1 20 januari 2027 ◄ ingetrokken."},{"id":"e3","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a06daab11490f2b92f419673","quote":"Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ ."},{"id":"e4","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-bd60525390b43d8906f5cfe8","quote":"De lidstaten belemmeren niet dat producten die vóór ►C1 20 januari 2027 ◄ overeenkomstig Richtlijn 2006/42/EG in de handel zijn gebracht, op de markt worden aangeboden."},{"id":"e5","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a4104fadc3a499dfbb656716","quote":"Wanneer fabrikanten een machine of verwant product in de handel brengen of in bedrijf stellen, waarborgen zij dat deze machine of dit verwante product overeenkomstig de essentiële gezondheids- en veiligheidseisen van bijlage III is ontworpen en gebouwd."},{"id":"e6","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-26ead602469a1923ba8f064a","quote":"Verwijzingen naar de ingetrokken Richtlijn 2006/42/EG gelden als verwijzingen naar deze verordening en worden gelezen volgens de concordantietabel in bijlage XII."},{"id":"e7","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-134b4650c569fd5d76d35979","quote":"Rectificatie, PB L 169, 4.7.2023, blz. 35 ((EU) 2023/1230)"},{"id":"e8","sourceId":"eu-machinery-directive-2006-42","passageId":"p-1cca5de0d8dd87bf6fa9d5bb","quote":"Zij passen die bepalingen toe met ingang van 29 december 2009."}],"actor":{"text":"Manufacturer or authorised representative within the scope of the cited machinery directive provision","evidenceIds":["e1"]},"action":{"text":"Specify procedures to follow in accidents or failures and safe clearing procedures where blockage can occur.","evidenceIds":["e1"]},"conditions":[{"text":"Safe blockage clearing procedures required where blockage can occur.","evidenceIds":["e1"]}],"timing":[{"text":"The Directive applies up to and including 19 January 2027. Regulation (EU) 2023/1230 repeals it with effect from 20 January 2027 (Article 51(2)) and applies in general from that day; some of its articles apply on other dates (Article 54).","evidenceIds":["e2","e3"]},{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e4"]},{"text":"From 20 January 2027 manufacturers placing machinery or related products on the market or putting them into service must ensure design and construction in accordance with the essential health and safety requirements of Annex III to Regulation (EU) 2023/1230 (Article 10(1)); references to the Directive are read as references to the Regulation according to the correlation table in Annex XII (Article 51(2)). The corresponding Annex III point is not identified in this record.","evidenceIds":["e5","e6"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","Directive 2006/42/EC must be read with applicable national transposition and transition to Regulation (EU) 2023/1230. Manufacturer design and documentation duties are not automatically site employer duties. No executable rule.","LR5 improvement 2026-12-26: added the end of application of Directive 2006/42/EC (repealed from 20 January 2027 by Regulation (EU) 2023/1230 art. 51(2); Regulation applicable from that date, art. 54; art. 52(1) for products placed on the market before then) as timing claims and legalValidity, quoted from the archived Regulation."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-12-29","evidenceIds":["e8"],"note":"Article 26(1): Member States apply the provisions that transpose the Directive from 29 December 2009. The quoted passages of the Directive are original text in the archived consolidation, not marked as amended. The Belgian transposition is not archived, so its own start date is not verified."},"applicationUntil":{"status":"KNOWN","value":"2027-01-20","evidenceIds":["e2","e3","e7"],"note":"Exclusive: the last day is 19 January 2027. The date is the corrected one: the archived consolidation marks it C1, for the corrigendum in OJ L 169 of 4 July 2023, p. 35."},"verifiedOn":"2026-12-26"}}
```

## lk-12debeaf-5ff4-455f-b4f3-0fa745ddf09b

- inputSha256: `b641acb3cc16d74e425a94570f3203f2a7306728ce871c3f30522bfea65a30b8`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-b22e0002183a0e61222d75ab (context), eu-machinery-directive-2006-42/p-5ce1c2c4c0402e201ec1f653 (cited), eu-machinery-directive-2006-42/p-08e9d744b30d176880638d72 (context), eu-machinery-regulation-2023-1230/p-58f086783b2cfe1429105f78 (context), eu-machinery-regulation-2023-1230/p-26ead602469a1923ba8f064a (cited), eu-machinery-regulation-2023-1230/p-bd60525390b43d8906f5cfe8 (cited), eu-machinery-regulation-2023-1230/p-ab77056e3d31317fb839b4f1 (context), eu-machinery-regulation-2023-1230/p-a06daab11490f2b92f419673 (cited), eu-machinery-regulation-2023-1230/p-675aef8eeba53e2d08597e00 (context), eu-machinery-regulation-2023-1230/p-68775b255ea1d217be81a82a (context), eu-machinery-regulation-2023-1230/p-a4104fadc3a499dfbb656716 (cited), eu-machinery-regulation-2023-1230/p-ba72fc77938e68cf91a9bcc3 (context), eu-machinery-regulation-2023-1230/p-db41a88cfdc049dcde96a703 (context), eu-machinery-regulation-2023-1230/p-134b4650c569fd5d76d35979 (cited), eu-machinery-regulation-2023-1230/p-909fa74a6da28427fa26b1fa (context), eu-machinery-directive-2006-42/p-c5d9aa3c950b8ca397067b2a (context), eu-machinery-directive-2006-42/p-1cca5de0d8dd87bf6fa9d5bb (cited), eu-machinery-directive-2006-42/p-bb8064710bb3c640aaf123ed (context)

```json
{"schemaVersion":"1.2.0","id":"lk-12debeaf-5ff4-455f-b4f3-0fa745ddf09b","kind":"obligation","title":"Directive: powered lifting hold-to-run controls (applies until 19 January 2027)","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-5ce1c2c4c0402e201ec1f653","quote":"De besturingsorganen waarmee de bewegingen van de machine of de uitrusting ervan worden bestuurd, moeten van het „hold-to-run”-type (besturing, waarbij het bedieningsorgaan moet worden aangehouden) zijn. Voor gedeeltelijk of geheel uitgevoerde bewegingen, waarbij geen gevaar bestaat voor het tegen elkaar botsen van last en machine, mogen bovengenoemde organen echter worden vervangen door bedieningsorganen die bewegingen met automatische stilstand op van tevoren ingestelde posities mogelijk maken, zonder dat de bediener de bedieningsorganen ingeschakeld houdt."},{"id":"e2","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-26ead602469a1923ba8f064a","quote":"Richtlijn 2006/42/EG wordt met ingang van ►C1 20 januari 2027 ◄ ingetrokken."},{"id":"e3","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a06daab11490f2b92f419673","quote":"Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ ."},{"id":"e4","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-bd60525390b43d8906f5cfe8","quote":"De lidstaten belemmeren niet dat producten die vóór ►C1 20 januari 2027 ◄ overeenkomstig Richtlijn 2006/42/EG in de handel zijn gebracht, op de markt worden aangeboden."},{"id":"e5","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a4104fadc3a499dfbb656716","quote":"Wanneer fabrikanten een machine of verwant product in de handel brengen of in bedrijf stellen, waarborgen zij dat deze machine of dit verwante product overeenkomstig de essentiële gezondheids- en veiligheidseisen van bijlage III is ontworpen en gebouwd."},{"id":"e6","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-26ead602469a1923ba8f064a","quote":"Verwijzingen naar de ingetrokken Richtlijn 2006/42/EG gelden als verwijzingen naar deze verordening en worden gelezen volgens de concordantietabel in bijlage XII."},{"id":"e7","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-134b4650c569fd5d76d35979","quote":"Rectificatie, PB L 169, 4.7.2023, blz. 35 ((EU) 2023/1230)"},{"id":"e8","sourceId":"eu-machinery-directive-2006-42","passageId":"p-1cca5de0d8dd87bf6fa9d5bb","quote":"Zij passen die bepalingen toe met ingang van 29 december 2009."}],"actor":{"text":"Manufacturer or authorised representative within the scope of the cited machinery directive provision","evidenceIds":["e1"]},"action":{"text":"Use hold-to-run controls for movements of powered lifting machinery or its equipment; permit preset automatic stopping for movements without collision risk between load and machine.","evidenceIds":["e1"]},"conditions":[{"text":"Non-manually powered lifting machinery under section 4.2.","evidenceIds":["e1"]}],"exceptions":[{"text":"Preset automatic stop permitted when load-machine collision risk absent.","evidenceIds":["e1"]}],"timing":[{"text":"The Directive applies up to and including 19 January 2027. Regulation (EU) 2023/1230 repeals it with effect from 20 January 2027 (Article 51(2)) and applies in general from that day; some of its articles apply on other dates (Article 54).","evidenceIds":["e2","e3"]},{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e4"]},{"text":"From 20 January 2027 manufacturers placing machinery or related products on the market or putting them into service must ensure design and construction in accordance with the essential health and safety requirements of Annex III to Regulation (EU) 2023/1230 (Article 10(1)); references to the Directive are read as references to the Regulation according to the correlation table in Annex XII (Article 51(2)). The corresponding Annex III point is not identified in this record.","evidenceIds":["e5","e6"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","Directive 2006/42/EC must be read with applicable national transposition and transition to Regulation (EU) 2023/1230. Manufacturer design and documentation duties are not automatically site employer duties. No executable rule.","Machinery presenting hazards due to the lifting of persons is also subject to Annex I part 6: under point 6.2 the controls in the carrier for these movements must be of the hold-to-run type unless the carrier itself is completely enclosed; that rule is held in lk-9c0eb2be-5132-44b7-9330-a1b68c7ba8a1 and is not part of this record.","LR5 improvement 2026-12-26: added the end of application of Directive 2006/42/EC (repealed from 20 January 2027 by Regulation (EU) 2023/1230 art. 51(2); Regulation applicable from that date, art. 54; art. 52(1) for products placed on the market before then) as timing claims and legalValidity, quoted from the archived Regulation. Also: a limitation points to Annex I point 6.2 (carrier controls for person-lifting machinery, passage p-bac9f24bd11e80fc2b7a7fd3) held in lk-9c0eb2be-5132-44b7-9330-a1b68c7ba8a1."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-12-29","evidenceIds":["e8"],"note":"Article 26(1): Member States apply the provisions that transpose the Directive from 29 December 2009. The quoted passages of the Directive are original text in the archived consolidation, not marked as amended. The Belgian transposition is not archived, so its own start date is not verified."},"applicationUntil":{"status":"KNOWN","value":"2027-01-20","evidenceIds":["e2","e3","e7"],"note":"Exclusive: the last day is 19 January 2027. The date is the corrected one: the archived consolidation marks it C1, for the corrigendum in OJ L 169 of 4 July 2023, p. 35."},"verifiedOn":"2026-12-26"}}
```

## lk-14ee7bf2-ff0f-4dc1-9e18-d6775c0ca72a

- inputSha256: `67c6e4b7bef21ee1cedbd50e05fdebc3475995b50a752e2e141626a042cb21cc`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-9013f8c77a19a98c1a4d2aba (context), eu-machinery-directive-2006-42/p-1f47a1e49fbfe7f2c634a75e (cited), eu-machinery-directive-2006-42/p-8d72dc514ad8421b5ebc8f12 (context), eu-machinery-regulation-2023-1230/p-58f086783b2cfe1429105f78 (context), eu-machinery-regulation-2023-1230/p-26ead602469a1923ba8f064a (cited), eu-machinery-regulation-2023-1230/p-bd60525390b43d8906f5cfe8 (cited), eu-machinery-regulation-2023-1230/p-ab77056e3d31317fb839b4f1 (context), eu-machinery-regulation-2023-1230/p-a06daab11490f2b92f419673 (cited), eu-machinery-regulation-2023-1230/p-675aef8eeba53e2d08597e00 (context), eu-machinery-regulation-2023-1230/p-68775b255ea1d217be81a82a (context), eu-machinery-regulation-2023-1230/p-a4104fadc3a499dfbb656716 (cited), eu-machinery-regulation-2023-1230/p-ba72fc77938e68cf91a9bcc3 (context), eu-machinery-regulation-2023-1230/p-db41a88cfdc049dcde96a703 (context), eu-machinery-regulation-2023-1230/p-134b4650c569fd5d76d35979 (cited), eu-machinery-regulation-2023-1230/p-909fa74a6da28427fa26b1fa (context), eu-machinery-directive-2006-42/p-c5d9aa3c950b8ca397067b2a (context), eu-machinery-directive-2006-42/p-1cca5de0d8dd87bf6fa9d5bb (cited), eu-machinery-directive-2006-42/p-bb8064710bb3c640aaf123ed (context)

```json
{"schemaVersion":"1.2.0","id":"lk-14ee7bf2-ff0f-4dc1-9e18-d6775c0ca72a","kind":"reference","title":"Directive Annex IV: person-lifting free fall hazard (applies until 19 January 2027)","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-1f47a1e49fbfe7f2c634a75e","quote":"17. Hijs- en hefwerktuigen voor het heffen van personen of van personen en goederen waarbij een gevaar voor een vrije val van meer dan 3 m bestaat."},{"id":"e2","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-26ead602469a1923ba8f064a","quote":"Richtlijn 2006/42/EG wordt met ingang van ►C1 20 januari 2027 ◄ ingetrokken."},{"id":"e3","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a06daab11490f2b92f419673","quote":"Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ ."},{"id":"e4","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-bd60525390b43d8906f5cfe8","quote":"De lidstaten belemmeren niet dat producten die vóór ►C1 20 januari 2027 ◄ overeenkomstig Richtlijn 2006/42/EG in de handel zijn gebracht, op de markt worden aangeboden."},{"id":"e5","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a4104fadc3a499dfbb656716","quote":"Wanneer fabrikanten een machine of verwant product in de handel brengen of in bedrijf stellen, waarborgen zij dat deze machine of dit verwante product overeenkomstig de essentiële gezondheids- en veiligheidseisen van bijlage III is ontworpen en gebouwd."},{"id":"e6","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-26ead602469a1923ba8f064a","quote":"Verwijzingen naar de ingetrokken Richtlijn 2006/42/EG gelden als verwijzingen naar deze verordening en worden gelezen volgens de concordantietabel in bijlage XII."},{"id":"e7","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-134b4650c569fd5d76d35979","quote":"Rectificatie, PB L 169, 4.7.2023, blz. 35 ((EU) 2023/1230)"},{"id":"e8","sourceId":"eu-machinery-directive-2006-42","passageId":"p-1cca5de0d8dd87bf6fa9d5bb","quote":"Zij passen die bepalingen toe met ingang van 29 december 2009."}],"actor":{"text":"Manufacturer assessing the Annex IV machinery category","evidenceIds":["e1"]},"action":{"text":"Identify equipment lifting persons or persons and goods with a free fall hazard exceeding three metres as the listed category.","evidenceIds":["e1"]},"timing":[{"text":"The Directive applies up to and including 19 January 2027. Regulation (EU) 2023/1230 repeals it with effect from 20 January 2027 (Article 51(2)) and applies in general from that day; some of its articles apply on other dates (Article 54).","evidenceIds":["e2","e3"]},{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e4"]},{"text":"From 20 January 2027 manufacturers placing machinery or related products on the market or putting them into service must ensure design and construction in accordance with the essential health and safety requirements of Annex III to Regulation (EU) 2023/1230 (Article 10(1)); references to the Directive are read as references to the Regulation according to the correlation table in Annex XII (Article 51(2)). The corresponding Annex III point is not identified in this record.","evidenceIds":["e5","e6"]}],"quantities":[{"text":"Free fall hazard greater than 3 m.","evidenceIds":["e1"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","Manufacturer product obligations; check Belgian implementation and machinery regulation transition. No executable rule.","LR5 improvement 2026-12-26: added the end of application of Directive 2006/42/EC (repealed from 20 January 2027 by Regulation (EU) 2023/1230 art. 51(2); Regulation applicable from that date, art. 54; art. 52(1) for products placed on the market before then) as timing claims and legalValidity, quoted from the archived Regulation."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-12-29","evidenceIds":["e8"],"note":"Article 26(1): Member States apply the provisions that transpose the Directive from 29 December 2009. The quoted passages of the Directive are original text in the archived consolidation, not marked as amended. The Belgian transposition is not archived, so its own start date is not verified."},"applicationUntil":{"status":"KNOWN","value":"2027-01-20","evidenceIds":["e2","e3","e7"],"note":"Exclusive: the last day is 19 January 2027. The date is the corrected one: the archived consolidation marks it C1, for the corrigendum in OJ L 169 of 4 July 2023, p. 35."},"verifiedOn":"2026-12-26"}}
```

## lk-192f3dbf-d367-4179-b5a2-fba1c7d7a1bb

- inputSha256: `76b339fd2e8e69dfdd75f3523b2345c8f651fc79c38a4e893200deeb7337e8ae`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-1f47a1e49fbfe7f2c634a75e (context), eu-machinery-directive-2006-42/p-8d72dc514ad8421b5ebc8f12 (cited), eu-machinery-directive-2006-42/p-755e353b8734af93a09a6378 (context), eu-machinery-directive-2006-42/p-cf7e10c38af4cbed54665323 (context), eu-machinery-directive-2006-42/p-a0b6022b364b868c51102e32 (cited), eu-machinery-directive-2006-42/p-438178ace560d7657e1cf38e (context), eu-machinery-directive-2006-42/p-dfc80625046962c41dee26b0 (context), eu-machinery-directive-2006-42/p-3a09de13039dee41d7ffe552 (cited), eu-machinery-directive-2006-42/p-d5f0a35611b6aad363fac146 (cited), eu-machinery-directive-2006-42/p-bcaa06f19095a013db244e84 (context), eu-machinery-directive-2006-42/p-cea84b88bd5c12f44172a338 (cited), eu-machinery-directive-2006-42/p-ce9350e7bf822f5194d77b1c (context), eu-machinery-directive-2006-42/p-03a902515415f41c171e2c06 (context), eu-machinery-regulation-2023-1230/p-58f086783b2cfe1429105f78 (context), eu-machinery-regulation-2023-1230/p-26ead602469a1923ba8f064a (cited), eu-machinery-regulation-2023-1230/p-bd60525390b43d8906f5cfe8 (cited), eu-machinery-regulation-2023-1230/p-ab77056e3d31317fb839b4f1 (context), eu-machinery-regulation-2023-1230/p-a06daab11490f2b92f419673 (cited), eu-machinery-regulation-2023-1230/p-675aef8eeba53e2d08597e00 (context), eu-machinery-regulation-2023-1230/p-68775b255ea1d217be81a82a (context), eu-machinery-regulation-2023-1230/p-a4104fadc3a499dfbb656716 (cited), eu-machinery-regulation-2023-1230/p-ba72fc77938e68cf91a9bcc3 (context), eu-machinery-regulation-2023-1230/p-db41a88cfdc049dcde96a703 (context), eu-machinery-regulation-2023-1230/p-134b4650c569fd5d76d35979 (cited), eu-machinery-regulation-2023-1230/p-909fa74a6da28427fa26b1fa (context), eu-machinery-directive-2006-42/p-c5d9aa3c950b8ca397067b2a (context), eu-machinery-directive-2006-42/p-1cca5de0d8dd87bf6fa9d5bb (cited), eu-machinery-directive-2006-42/p-bb8064710bb3c640aaf123ed (context)

```json
{"schemaVersion":"1.2.0","id":"lk-192f3dbf-d367-4179-b5a2-fba1c7d7a1bb","kind":"reference","title":"Directive Annex V: moving-part protective devices (applies until 19 January 2027)","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-8d72dc514ad8421b5ebc8f12","quote":"7. Afschermingen en beveiligingsinrichtingen ter bescherming van personen blootgesteld aan bewegende delen die zijn betrokken bij het werk met de machine."},{"id":"e2","sourceId":"eu-machinery-directive-2006-42","passageId":"p-a0b6022b364b868c51102e32","quote":"De fabrikant of diens gemachtigde moet, alvorens een machine in de handel te brengen en/of in bedrijf te stellen:"},{"id":"e3","sourceId":"eu-machinery-directive-2006-42","passageId":"p-3a09de13039dee41d7ffe552","quote":"c)\nveiligheidscomponenten;"},{"id":"e4","sourceId":"eu-machinery-directive-2006-42","passageId":"p-cea84b88bd5c12f44172a338","quote":"die een veiligheidsfunctie vervult,\n—\ndie afzonderlijk in de handel wordt gebracht,\n—\nwaarvan het niet en/of verkeerd functioneren de veiligheid van personen in gevaar brengt, en\n—\ndie niet nodig is voor de werking van de machine of die door gewone componenten kan worden vervangen om de machine te doen werken."},{"id":"e5","sourceId":"eu-machinery-directive-2006-42","passageId":"p-d5f0a35611b6aad363fac146","quote":"veiligheidscomponenten die bestemd zijn om identieke componenten te vervangen en die geleverd zijn door de fabrikant van de oorspronkelijke machine;"},{"id":"e6","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-26ead602469a1923ba8f064a","quote":"Richtlijn 2006/42/EG wordt met ingang van ►C1 20 januari 2027 ◄ ingetrokken."},{"id":"e7","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a06daab11490f2b92f419673","quote":"Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ ."},{"id":"e8","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-bd60525390b43d8906f5cfe8","quote":"De lidstaten belemmeren niet dat producten die vóór ►C1 20 januari 2027 ◄ overeenkomstig Richtlijn 2006/42/EG in de handel zijn gebracht, op de markt worden aangeboden."},{"id":"e9","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a4104fadc3a499dfbb656716","quote":"Wanneer fabrikanten een machine of verwant product in de handel brengen of in bedrijf stellen, waarborgen zij dat deze machine of dit verwante product overeenkomstig de essentiële gezondheids- en veiligheidseisen van bijlage III is ontworpen en gebouwd."},{"id":"e10","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-26ead602469a1923ba8f064a","quote":"Verwijzingen naar de ingetrokken Richtlijn 2006/42/EG gelden als verwijzingen naar deze verordening en worden gelezen volgens de concordantietabel in bijlage XII."},{"id":"e11","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-134b4650c569fd5d76d35979","quote":"Rectificatie, PB L 169, 4.7.2023, blz. 35 ((EU) 2023/1230)"},{"id":"e12","sourceId":"eu-machinery-directive-2006-42","passageId":"p-1cca5de0d8dd87bf6fa9d5bb","quote":"Zij passen die bepalingen toe met ingang van 29 december 2009."}],"actor":{"text":"Manufacturer or authorised representative placing a safety component on the market or putting it into service.","evidenceIds":["e2","e3"]},"action":{"text":"Recognise guards and protective devices for persons exposed to moving parts involved in machine work as an indicative listed safety component category.","evidenceIds":["e1"]},"conditions":[{"text":"Annex V is an indicative list of safety components referred to in Article 2(c). Whether a component is a safety component is decided by the Article 2(c) definition: it fulfils a safety function, is independently placed on the market, its failure and/or malfunction endangers the safety of persons, and it is not necessary for the machinery to function or can be replaced by normal components for the machinery to function.","evidenceIds":["e1","e4"]}],"exceptions":[{"text":"The Directive does not apply to safety components intended to be used as spare parts to replace identical components and supplied by the manufacturer of the original machinery (Article 1(2)(a)).","evidenceIds":["e5"]}],"timing":[{"text":"The Directive applies up to and including 19 January 2027. Regulation (EU) 2023/1230 repeals it with effect from 20 January 2027 (Article 51(2)) and applies in general from that day; some of its articles apply on other dates (Article 54).","evidenceIds":["e6","e7"]},{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e8"]},{"text":"From 20 January 2027 manufacturers placing machinery or related products on the market or putting them into service must ensure design and construction in accordance with the essential health and safety requirements of Annex III to Regulation (EU) 2023/1230 (Article 10(1)); references to the Directive are read as references to the Regulation according to the correlation table in Annex XII (Article 51(2)). The corresponding Annex III point is not identified in this record.","evidenceIds":["e9","e10"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","Manufacturer product obligations; check Belgian implementation and machinery regulation transition. No executable rule.","LR5 improvement 2026-12-26: added the end of application of Directive 2006/42/EC (repealed from 20 January 2027 by Regulation (EU) 2023/1230 art. 51(2); Regulation applicable from that date, art. 54; art. 52(1) for products placed on the market before then) as timing claims and legalValidity, quoted from the archived Regulation. Also: the actor now names the manufacturer or authorised representative (Art. 5(1), Art. 1(1)(c)) instead of an undefined economic operator; the Art. 2(c) criteria are quoted as the deciding test for the indicative Annex V list, and the Art. 1(2)(a) spare-part exclusion is added."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-12-29","evidenceIds":["e12"],"note":"Article 26(1): Member States apply the provisions that transpose the Directive from 29 December 2009. The quoted passages of the Directive are original text in the archived consolidation, not marked as amended. The Belgian transposition is not archived, so its own start date is not verified."},"applicationUntil":{"status":"KNOWN","value":"2027-01-20","evidenceIds":["e6","e7","e11"],"note":"Exclusive: the last day is 19 January 2027. The date is the corrected one: the archived consolidation marks it C1, for the corrigendum in OJ L 169 of 4 July 2023, p. 35."},"verifiedOn":"2026-12-26"}}
```

## lk-1a20601d-7251-4ad0-8d0d-b5af3e3e1a26

- inputSha256: `1fe7ef89f2c6909ee9b6e9f60bc4f21b10dbe1d14adb44d28a1629b8f6dadf4e`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-de3a838ede2dd2c1c4bacbc3 (context), eu-machinery-directive-2006-42/p-9898ac6a79d5f076470ac7ac (cited), eu-machinery-directive-2006-42/p-30cec0516e9f0e7000be71c8 (context), eu-machinery-regulation-2023-1230/p-58f086783b2cfe1429105f78 (context), eu-machinery-regulation-2023-1230/p-26ead602469a1923ba8f064a (cited), eu-machinery-regulation-2023-1230/p-bd60525390b43d8906f5cfe8 (cited), eu-machinery-regulation-2023-1230/p-ab77056e3d31317fb839b4f1 (context), eu-machinery-regulation-2023-1230/p-a06daab11490f2b92f419673 (cited), eu-machinery-regulation-2023-1230/p-675aef8eeba53e2d08597e00 (context), eu-machinery-regulation-2023-1230/p-68775b255ea1d217be81a82a (context), eu-machinery-regulation-2023-1230/p-a4104fadc3a499dfbb656716 (cited), eu-machinery-regulation-2023-1230/p-ba72fc77938e68cf91a9bcc3 (context), eu-machinery-regulation-2023-1230/p-db41a88cfdc049dcde96a703 (context), eu-machinery-regulation-2023-1230/p-134b4650c569fd5d76d35979 (cited), eu-machinery-regulation-2023-1230/p-909fa74a6da28427fa26b1fa (context), eu-machinery-directive-2006-42/p-c5d9aa3c950b8ca397067b2a (context), eu-machinery-directive-2006-42/p-1cca5de0d8dd87bf6fa9d5bb (cited), eu-machinery-directive-2006-42/p-bb8064710bb3c640aaf123ed (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1a20601d-7251-4ad0-8d0d-b5af3e3e1a26","kind":"threshold","title":"Directive: lifting dynamic test coefficient and configurations (applies until 19 January 2027)","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-9898ac6a79d5f076470ac7ac","quote":"De machine moet zodanig zijn ontworpen en gebouwd dat zij zonder defect de dynamische beproeving, die wordt verricht met de maximale werklast vermenigvuldigd met de dynamische-beproevingscoëfficiënt, kan doorstaan. Deze dynamische-beproevingscoëfficiënt wordt zodanig gekozen dat een adequaat veiligheidsniveau is gewaarborgd; deze coëfficiënt bedraagt in de regel 1,1 . Deze proeven worden in de regel uitgevoerd met de aangegeven nominale snelheden. Wanneer de bedieningskring van de machine meerdere gelijktijdige bewegingen toelaat, moeten de proeven worden uitgevoerd onder de ongunstigste omstandigheden, hetgeen over het algemeen het geval is wanneer de bewegingen worden gecombineerd."},{"id":"e2","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-26ead602469a1923ba8f064a","quote":"Richtlijn 2006/42/EG wordt met ingang van ►C1 20 januari 2027 ◄ ingetrokken."},{"id":"e3","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a06daab11490f2b92f419673","quote":"Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ ."},{"id":"e4","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-bd60525390b43d8906f5cfe8","quote":"De lidstaten belemmeren niet dat producten die vóór ►C1 20 januari 2027 ◄ overeenkomstig Richtlijn 2006/42/EG in de handel zijn gebracht, op de markt worden aangeboden."},{"id":"e5","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a4104fadc3a499dfbb656716","quote":"Wanneer fabrikanten een machine of verwant product in de handel brengen of in bedrijf stellen, waarborgen zij dat deze machine of dit verwante product overeenkomstig de essentiële gezondheids- en veiligheidseisen van bijlage III is ontworpen en gebouwd."},{"id":"e6","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-26ead602469a1923ba8f064a","quote":"Verwijzingen naar de ingetrokken Richtlijn 2006/42/EG gelden als verwijzingen naar deze verordening en worden gelezen volgens de concordantietabel in bijlage XII."},{"id":"e7","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-134b4650c569fd5d76d35979","quote":"Rectificatie, PB L 169, 4.7.2023, blz. 35 ((EU) 2023/1230)"},{"id":"e8","sourceId":"eu-machinery-directive-2006-42","passageId":"p-1cca5de0d8dd87bf6fa9d5bb","quote":"Zij passen die bepalingen toe met ingang van 29 december 2009."}],"actor":{"text":"Manufacturer or authorised representative within the scope of the cited machinery directive provision","evidenceIds":["e1"]},"action":{"text":"Design and build lifting machinery to withstand dynamic testing without defect at maximum working load multiplied by a suitable dynamic test coefficient, normally 1.1; normally test at specified nominal speeds and under most unfavourable conditions if simultaneous movements are possible.","evidenceIds":["e1"]},"conditions":[{"text":"Simultaneous movements possible: test under most unfavourable conditions.","evidenceIds":["e1"]}],"timing":[{"text":"The Directive applies up to and including 19 January 2027. Regulation (EU) 2023/1230 repeals it with effect from 20 January 2027 (Article 51(2)) and applies in general from that day; some of its articles apply on other dates (Article 54).","evidenceIds":["e2","e3"]},{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e4"]},{"text":"From 20 January 2027 manufacturers placing machinery or related products on the market or putting them into service must ensure design and construction in accordance with the essential health and safety requirements of Annex III to Regulation (EU) 2023/1230 (Article 10(1)); references to the Directive are read as references to the Regulation according to the correlation table in Annex XII (Article 51(2)). The corresponding Annex III point is not identified in this record.","evidenceIds":["e5","e6"]}],"quantities":[{"text":"Normally 1.1; adequate safety must be ensured; not a universal in-service proof-load factor.","evidenceIds":["e1"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","Directive 2006/42/EC must be read with applicable national transposition and transition to Regulation (EU) 2023/1230. Manufacturer design and documentation duties are not automatically site employer duties. No executable rule.","LR5 improvement 2026-12-26: added the end of application of Directive 2006/42/EC (repealed from 20 January 2027 by Regulation (EU) 2023/1230 art. 51(2); Regulation applicable from that date, art. 54; art. 52(1) for products placed on the market before then) as timing claims and legalValidity, quoted from the archived Regulation."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-12-29","evidenceIds":["e8"],"note":"Article 26(1): Member States apply the provisions that transpose the Directive from 29 December 2009. The quoted passages of the Directive are original text in the archived consolidation, not marked as amended. The Belgian transposition is not archived, so its own start date is not verified."},"applicationUntil":{"status":"KNOWN","value":"2027-01-20","evidenceIds":["e2","e3","e7"],"note":"Exclusive: the last day is 19 January 2027. The date is the corrected one: the archived consolidation marks it C1, for the corrigendum in OJ L 169 of 4 July 2023, p. 35."},"verifiedOn":"2026-12-26"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### eu-machinery-directive-2006-42 p-59ebe0960a9fea20794eae1d (cited by lk-01679f54-37bf-45a3-bdc3-f32b784c5fd2, lk-0a42af29-2ccf-4efb-9250-598daefea5f3)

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

### eu-machinery-directive-2006-42 p-83c5b0a4c03a06713f95fa78 (cited by lk-01679f54-37bf-45a3-bdc3-f32b784c5fd2, lk-028c01e7-9310-4a63-8ac1-17647cdca02b, lk-0a42af29-2ccf-4efb-9250-598daefea5f3)

```text
—
de totale waarde van de trillingen waaraan het hand-armstelsel wordt blootgesteld, wanneer deze meer dan 2,5 m/s2 bedraagt. Wanneer deze waarde niet meer dan 2,5 m/s2 bedraagt, moet dit worden vermeld;
—
de maximale kwadratische gemiddelde waarde van de frequentie van de gewogen versnelling waaraan het gehele lichaam wordt blootgesteld, wanneer deze meer dan 0,5 m/s2 bedraagt. Wanneer deze waarde niet meer dan 0,5 m/s2 bedraagt, moet dit worden vermeld;
—
de afwijking van de meting.
Deze waarden worden voor de betrokken machine reëel gemeten, dan wel vastgesteld uitgaande van metingen bij een technisch vergelijkbare machine die representatief is voor de te fabriceren machine.
Wanneer geen geharmoniseerde normen worden toegepast, moeten de trillingsgegevens worden gemeten met de meetnorm die het best bij de machine past.
De bedrijfsomstandigheden van de machine tijdens de metingen en de voor de metingen gebruikte meetnorm, moeten worden beschreven.
3.6.3.2. Multifunctioneel gebruik
De gebruiksaanwijzing van machines die afhankelijk van de gebruikte uitrusting voor verschillende gebruiksdoeleinden geschikt zijn en de gebruiksaanwijzing van verwisselbare uitrustingsstukken moeten de noodzakelijke gegevens bevatten om de basismachine en de verwisselbare uitrustingsstukken die erop kunnen worden gemonteerd, zonder gevaar te kunnen monteren en gebruiken.
4. AANVULLENDE ESSENTIËLE VEILIGHEIDS- EN GEZONDHEIDSEISEN OM DE AAN HIJS- OF HEFVERRICHTINGEN VERBONDEN GEVAREN TE VERHELPEN
Machines waaraan gevaren in verband met hijs- of hefverrichtingen zijn verbonden, moeten aan alle in dit hoofdstuk opgenomen relevante essentiële veiligheids- en gezondheidseisen voldoen (zie Algemene beginselen, punt 4).
4.1. ALGEMEEN
4.1.1. Definities
a)
„Hijs- of hefverrichting”: verplaatsing van ladingseenheden bestaande uit goederen en/of personen waarbij op een bepaald moment een verandering van niveau vereist is.
b)
„Geleide last”: last waarvan de volledige verplaatsing gebeurt langs starre of soepele geleiders waarvan de plaats in de ruimte door vaste punten wordt bepaald.
c)
```

### eu-machinery-directive-2006-42 p-de3a838ede2dd2c1c4bacbc3 (cited by lk-01679f54-37bf-45a3-bdc3-f32b784c5fd2, lk-028c01e7-9310-4a63-8ac1-17647cdca02b, lk-1a20601d-7251-4ad0-8d0d-b5af3e3e1a26)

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

### eu-machinery-directive-2006-42 p-e8ac18cd8d1f0ca68022d498 (context by lk-01679f54-37bf-45a3-bdc3-f32b784c5fd2, lk-0a42af29-2ccf-4efb-9250-598daefea5f3)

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

### eu-machinery-directive-2006-42 p-e3a40ed350dc690956c1f770 (context by lk-01679f54-37bf-45a3-bdc3-f32b784c5fd2, lk-05cb58ea-2956-4912-81ce-2aacf37d6b43)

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

### eu-machinery-directive-2006-42 p-59600590ae86543e3ea22cbb (cited by lk-01679f54-37bf-45a3-bdc3-f32b784c5fd2, lk-0227d1b3-c489-49a7-b17a-9b1d60c5c237, lk-05cb58ea-2956-4912-81ce-2aacf37d6b43)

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

### eu-machinery-directive-2006-42 p-a27051d422b400d1e9eb18f8 (cited by lk-01679f54-37bf-45a3-bdc3-f32b784c5fd2, lk-0227d1b3-c489-49a7-b17a-9b1d60c5c237, lk-05cb58ea-2956-4912-81ce-2aacf37d6b43)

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

### eu-machinery-regulation-2023-1230 p-58f086783b2cfe1429105f78 (context by lk-01679f54-37bf-45a3-bdc3-f32b784c5fd2, lk-0227d1b3-c489-49a7-b17a-9b1d60c5c237, lk-028c01e7-9310-4a63-8ac1-17647cdca02b, lk-05cb58ea-2956-4912-81ce-2aacf37d6b43, lk-0a42af29-2ccf-4efb-9250-598daefea5f3, lk-127fa634-11d3-4f71-95d1-1d4ce272b390, lk-12debeaf-5ff4-455f-b4f3-0fa745ddf09b, lk-14ee7bf2-ff0f-4dc1-9e18-d6775c0ca72a, lk-192f3dbf-d367-4179-b5a2-fba1c7d7a1bb, lk-1a20601d-7251-4ad0-8d0d-b5af3e3e1a26)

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

### eu-machinery-regulation-2023-1230 p-26ead602469a1923ba8f064a (cited by lk-01679f54-37bf-45a3-bdc3-f32b784c5fd2, lk-0227d1b3-c489-49a7-b17a-9b1d60c5c237, lk-028c01e7-9310-4a63-8ac1-17647cdca02b, lk-05cb58ea-2956-4912-81ce-2aacf37d6b43, lk-0a42af29-2ccf-4efb-9250-598daefea5f3, lk-127fa634-11d3-4f71-95d1-1d4ce272b390, lk-12debeaf-5ff4-455f-b4f3-0fa745ddf09b, lk-14ee7bf2-ff0f-4dc1-9e18-d6775c0ca72a, lk-192f3dbf-d367-4179-b5a2-fba1c7d7a1bb, lk-1a20601d-7251-4ad0-8d0d-b5af3e3e1a26)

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

### eu-machinery-regulation-2023-1230 p-bd60525390b43d8906f5cfe8 (cited by lk-01679f54-37bf-45a3-bdc3-f32b784c5fd2, lk-0227d1b3-c489-49a7-b17a-9b1d60c5c237, lk-028c01e7-9310-4a63-8ac1-17647cdca02b, lk-05cb58ea-2956-4912-81ce-2aacf37d6b43, lk-0a42af29-2ccf-4efb-9250-598daefea5f3, lk-127fa634-11d3-4f71-95d1-1d4ce272b390, lk-12debeaf-5ff4-455f-b4f3-0fa745ddf09b, lk-14ee7bf2-ff0f-4dc1-9e18-d6775c0ca72a, lk-192f3dbf-d367-4179-b5a2-fba1c7d7a1bb, lk-1a20601d-7251-4ad0-8d0d-b5af3e3e1a26)

```text
Artikel 52
Overgangsbepalingen
1.
De lidstaten belemmeren niet dat producten die vóór ►C1 20 januari 2027 ◄ overeenkomstig Richtlijn 2006/42/EG in de handel zijn gebracht, op de markt worden aangeboden. Hoofdstuk VI van deze verordening is echter met ingang van ►C1 19 juli 2023 ◄ in plaats van artikel 11 van Richtlijn 2006/42/EG van overeenkomstige toepassing op dergelijke producten, met inbegrip van producten waarvoor al een procedure overeenkomstig dat artikel is ingeleid.
2.
Certificaten van EG-typeonderzoek en goedkeuringsbesluiten die overeenkomstig artikel 12 van Richtlijn 2006/42/EG zijn afgegeven, blijven geldig totdat zij verstrijken.
```

### eu-machinery-regulation-2023-1230 p-ab77056e3d31317fb839b4f1 (context by lk-01679f54-37bf-45a3-bdc3-f32b784c5fd2, lk-0227d1b3-c489-49a7-b17a-9b1d60c5c237, lk-028c01e7-9310-4a63-8ac1-17647cdca02b, lk-05cb58ea-2956-4912-81ce-2aacf37d6b43, lk-0a42af29-2ccf-4efb-9250-598daefea5f3, lk-127fa634-11d3-4f71-95d1-1d4ce272b390, lk-12debeaf-5ff4-455f-b4f3-0fa745ddf09b, lk-14ee7bf2-ff0f-4dc1-9e18-d6775c0ca72a, lk-192f3dbf-d367-4179-b5a2-fba1c7d7a1bb, lk-1a20601d-7251-4ad0-8d0d-b5af3e3e1a26)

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

### eu-machinery-regulation-2023-1230 p-a06daab11490f2b92f419673 (cited by lk-01679f54-37bf-45a3-bdc3-f32b784c5fd2, lk-0227d1b3-c489-49a7-b17a-9b1d60c5c237, lk-028c01e7-9310-4a63-8ac1-17647cdca02b, lk-05cb58ea-2956-4912-81ce-2aacf37d6b43, lk-0a42af29-2ccf-4efb-9250-598daefea5f3, lk-127fa634-11d3-4f71-95d1-1d4ce272b390, lk-12debeaf-5ff4-455f-b4f3-0fa745ddf09b, lk-14ee7bf2-ff0f-4dc1-9e18-d6775c0ca72a, lk-192f3dbf-d367-4179-b5a2-fba1c7d7a1bb, lk-1a20601d-7251-4ad0-8d0d-b5af3e3e1a26)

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

### eu-machinery-regulation-2023-1230 p-675aef8eeba53e2d08597e00 (context by lk-01679f54-37bf-45a3-bdc3-f32b784c5fd2, lk-0227d1b3-c489-49a7-b17a-9b1d60c5c237, lk-028c01e7-9310-4a63-8ac1-17647cdca02b, lk-05cb58ea-2956-4912-81ce-2aacf37d6b43, lk-0a42af29-2ccf-4efb-9250-598daefea5f3, lk-127fa634-11d3-4f71-95d1-1d4ce272b390, lk-12debeaf-5ff4-455f-b4f3-0fa745ddf09b, lk-14ee7bf2-ff0f-4dc1-9e18-d6775c0ca72a, lk-192f3dbf-d367-4179-b5a2-fba1c7d7a1bb, lk-1a20601d-7251-4ad0-8d0d-b5af3e3e1a26)

```text
artikel 50, lid 1, met ingang van ►C1 20 oktober 2026 ◄ ;
c)
```

### eu-machinery-regulation-2023-1230 p-68775b255ea1d217be81a82a (context by lk-01679f54-37bf-45a3-bdc3-f32b784c5fd2, lk-0227d1b3-c489-49a7-b17a-9b1d60c5c237, lk-028c01e7-9310-4a63-8ac1-17647cdca02b, lk-05cb58ea-2956-4912-81ce-2aacf37d6b43, lk-0a42af29-2ccf-4efb-9250-598daefea5f3, lk-127fa634-11d3-4f71-95d1-1d4ce272b390, lk-12debeaf-5ff4-455f-b4f3-0fa745ddf09b, lk-14ee7bf2-ff0f-4dc1-9e18-d6775c0ca72a, lk-192f3dbf-d367-4179-b5a2-fba1c7d7a1bb, lk-1a20601d-7251-4ad0-8d0d-b5af3e3e1a26)

```text
Artikel 9
Specifieke harmonisatiewetgeving van de Unie
Indien voor bepaalde producten die binnen het toepassingsgebied van deze verordening vallen, de risico’s die met de essentiële gezondheids- en veiligheidseisen van bijlage III worden aangepakt volledig of gedeeltelijk vallen onder harmonisatiewetgeving van de Unie die specifieker is dan deze verordening, is deze verordening niet van toepassing op dat product voor zover dergelijke risico’s onder die specifieke Uniewetgeving vallen.
HOOFDSTUK II
VERPLICHTINGEN VAN MARKTDEELNEMERS
```

### eu-machinery-regulation-2023-1230 p-a4104fadc3a499dfbb656716 (cited by lk-01679f54-37bf-45a3-bdc3-f32b784c5fd2, lk-0227d1b3-c489-49a7-b17a-9b1d60c5c237, lk-028c01e7-9310-4a63-8ac1-17647cdca02b, lk-05cb58ea-2956-4912-81ce-2aacf37d6b43, lk-0a42af29-2ccf-4efb-9250-598daefea5f3, lk-127fa634-11d3-4f71-95d1-1d4ce272b390, lk-12debeaf-5ff4-455f-b4f3-0fa745ddf09b, lk-14ee7bf2-ff0f-4dc1-9e18-d6775c0ca72a, lk-192f3dbf-d367-4179-b5a2-fba1c7d7a1bb, lk-1a20601d-7251-4ad0-8d0d-b5af3e3e1a26)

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

### eu-machinery-regulation-2023-1230 p-ba72fc77938e68cf91a9bcc3 (context by lk-01679f54-37bf-45a3-bdc3-f32b784c5fd2, lk-0227d1b3-c489-49a7-b17a-9b1d60c5c237, lk-028c01e7-9310-4a63-8ac1-17647cdca02b, lk-05cb58ea-2956-4912-81ce-2aacf37d6b43, lk-0a42af29-2ccf-4efb-9250-598daefea5f3, lk-127fa634-11d3-4f71-95d1-1d4ce272b390, lk-12debeaf-5ff4-455f-b4f3-0fa745ddf09b, lk-14ee7bf2-ff0f-4dc1-9e18-d6775c0ca72a, lk-192f3dbf-d367-4179-b5a2-fba1c7d7a1bb, lk-1a20601d-7251-4ad0-8d0d-b5af3e3e1a26)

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

### eu-machinery-regulation-2023-1230 p-db41a88cfdc049dcde96a703 (context by lk-01679f54-37bf-45a3-bdc3-f32b784c5fd2, lk-0227d1b3-c489-49a7-b17a-9b1d60c5c237, lk-028c01e7-9310-4a63-8ac1-17647cdca02b, lk-05cb58ea-2956-4912-81ce-2aacf37d6b43, lk-0a42af29-2ccf-4efb-9250-598daefea5f3, lk-127fa634-11d3-4f71-95d1-1d4ce272b390, lk-12debeaf-5ff4-455f-b4f3-0fa745ddf09b, lk-14ee7bf2-ff0f-4dc1-9e18-d6775c0ca72a, lk-192f3dbf-d367-4179-b5a2-fba1c7d7a1bb, lk-1a20601d-7251-4ad0-8d0d-b5af3e3e1a26)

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

### eu-machinery-regulation-2023-1230 p-134b4650c569fd5d76d35979 (cited by lk-01679f54-37bf-45a3-bdc3-f32b784c5fd2, lk-0227d1b3-c489-49a7-b17a-9b1d60c5c237, lk-028c01e7-9310-4a63-8ac1-17647cdca02b, lk-05cb58ea-2956-4912-81ce-2aacf37d6b43, lk-0a42af29-2ccf-4efb-9250-598daefea5f3, lk-127fa634-11d3-4f71-95d1-1d4ce272b390, lk-12debeaf-5ff4-455f-b4f3-0fa745ddf09b, lk-14ee7bf2-ff0f-4dc1-9e18-d6775c0ca72a, lk-192f3dbf-d367-4179-b5a2-fba1c7d7a1bb, lk-1a20601d-7251-4ad0-8d0d-b5af3e3e1a26)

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

### eu-machinery-regulation-2023-1230 p-909fa74a6da28427fa26b1fa (context by lk-01679f54-37bf-45a3-bdc3-f32b784c5fd2, lk-0227d1b3-c489-49a7-b17a-9b1d60c5c237, lk-028c01e7-9310-4a63-8ac1-17647cdca02b, lk-05cb58ea-2956-4912-81ce-2aacf37d6b43, lk-0a42af29-2ccf-4efb-9250-598daefea5f3, lk-127fa634-11d3-4f71-95d1-1d4ce272b390, lk-12debeaf-5ff4-455f-b4f3-0fa745ddf09b, lk-14ee7bf2-ff0f-4dc1-9e18-d6775c0ca72a, lk-192f3dbf-d367-4179-b5a2-fba1c7d7a1bb, lk-1a20601d-7251-4ad0-8d0d-b5af3e3e1a26)

```text
Artikel 1
Onderwerp
In deze verordening worden gezondheids- en veiligheidseisen vastgesteld voor het ontwerp en de bouw van machines, verwante producten en niet voltooide machines opdat deze op de markt kunnen worden aangeboden en in bedrijf kunnen worden gesteld, terwijl tegelijkertijd een hoog niveau van bescherming van de gezondheid en veiligheid van personen, met name consumenten en professionele gebruikers, en indien passend huisdieren en eigendommen, alsook in voorkomend geval van het milieu wordt gewaarborgd. In deze verordening worden ook voorschriften vastgesteld voor het vrije verkeer van producten die binnen het toepassingsgebied van deze verordening vallen, in de Unie.
```

### eu-machinery-directive-2006-42 p-c5d9aa3c950b8ca397067b2a (context by lk-01679f54-37bf-45a3-bdc3-f32b784c5fd2, lk-0227d1b3-c489-49a7-b17a-9b1d60c5c237, lk-028c01e7-9310-4a63-8ac1-17647cdca02b, lk-05cb58ea-2956-4912-81ce-2aacf37d6b43, lk-0a42af29-2ccf-4efb-9250-598daefea5f3, lk-127fa634-11d3-4f71-95d1-1d4ce272b390, lk-12debeaf-5ff4-455f-b4f3-0fa745ddf09b, lk-14ee7bf2-ff0f-4dc1-9e18-d6775c0ca72a, lk-192f3dbf-d367-4179-b5a2-fba1c7d7a1bb, lk-1a20601d-7251-4ad0-8d0d-b5af3e3e1a26)

```text
Artikel 25
Intrekking
▼C1
Richtlijn 98/37/EG wordt ingetrokken met ingang van 29 december 2009.
▼B
Verwijzingen naar de ingetrokken richtlijn gelden als verwijzingen naar deze richtlijn en worden gelezen volgens de concordantietabel in bijlage XII.
```

### eu-machinery-directive-2006-42 p-1cca5de0d8dd87bf6fa9d5bb (cited by lk-01679f54-37bf-45a3-bdc3-f32b784c5fd2, lk-0227d1b3-c489-49a7-b17a-9b1d60c5c237, lk-028c01e7-9310-4a63-8ac1-17647cdca02b, lk-05cb58ea-2956-4912-81ce-2aacf37d6b43, lk-0a42af29-2ccf-4efb-9250-598daefea5f3, lk-127fa634-11d3-4f71-95d1-1d4ce272b390, lk-12debeaf-5ff4-455f-b4f3-0fa745ddf09b, lk-14ee7bf2-ff0f-4dc1-9e18-d6775c0ca72a, lk-192f3dbf-d367-4179-b5a2-fba1c7d7a1bb, lk-1a20601d-7251-4ad0-8d0d-b5af3e3e1a26)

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

### eu-machinery-directive-2006-42 p-bb8064710bb3c640aaf123ed (context by lk-01679f54-37bf-45a3-bdc3-f32b784c5fd2, lk-0227d1b3-c489-49a7-b17a-9b1d60c5c237, lk-028c01e7-9310-4a63-8ac1-17647cdca02b, lk-05cb58ea-2956-4912-81ce-2aacf37d6b43, lk-0a42af29-2ccf-4efb-9250-598daefea5f3, lk-127fa634-11d3-4f71-95d1-1d4ce272b390, lk-12debeaf-5ff4-455f-b4f3-0fa745ddf09b, lk-14ee7bf2-ff0f-4dc1-9e18-d6775c0ca72a, lk-192f3dbf-d367-4179-b5a2-fba1c7d7a1bb, lk-1a20601d-7251-4ad0-8d0d-b5af3e3e1a26)

```text
Artikel 27
Uitzondering
De lidstaten kunnen tot 29 juni 2011 het op de markt brengen en in bedrijf stellen toestaan van draagbare bevestigingswerktuigen met explosieve lading en andere slagwerktuigen die in overeenstemming zijn met de op de datum van aanneming van deze richtlijn vigerende nationale voorschriften.
```

### eu-machinery-directive-2006-42 p-bffae9e99e94336ffb6b10ff (context by lk-0227d1b3-c489-49a7-b17a-9b1d60c5c237)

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

### eu-machinery-directive-2006-42 p-9898ac6a79d5f076470ac7ac (cited by lk-028c01e7-9310-4a63-8ac1-17647cdca02b, lk-1a20601d-7251-4ad0-8d0d-b5af3e3e1a26)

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

### eu-machinery-directive-2006-42 p-a431b80d0c0a20805d0e8622 (context by lk-127fa634-11d3-4f71-95d1-1d4ce272b390)

```text
e)
de tekeningen, schema's, beschrijvingen en toelichtingen die nodig zijn voor het gebruik, onderhoud en herstellen van de machine en voor de controle op de correcte werking ervan;
f)
een beschrijving van de werkplek(ken) die door de bedieners kan (kunnen) worden ingenomen;
g)
een beschrijving van het beoogde gebruik van de machine;
h)
waarschuwingen betreffende te ontraden gebruik dat, naar uit ervaring is gebleken, van de machine kan worden gemaakt;
i)
instructies voor de montage, installatie en aansluiting van de machine, met inbegrip van tekeningen, schema's en de bevestigingsmiddelen, en aanduiding van het chassis of de installatie waarop de machine moet worden gemonteerd;
j)
instructies voor een zodanige installatie en montage dat het geluid en de trillingen worden beperkt;
k)
instructies voor de inbedrijfstelling en het gebruik van de machine en zo nodig instructies voor de opleiding van de bedieners;
l)
informatie over de restrisico's die, ondanks de geïntegreerde veiligheid bij het ontwerp van de machine en de genomen beschermingsmaatregelen en bijkomende voorzieningen, blijven bestaan;
m)
instructies inzake de door de gebruiker te nemen beschermende maatregelen, waaronder, in voorkomend geval, de te voorziene persoonlijke-beschermingsuitrusting;
n)
de essentiële kenmerken van de gereedschappen die op de machine kunnen worden gemonteerd;
```

### eu-machinery-directive-2006-42 p-71d07508087de5c8675431d7 (cited by lk-127fa634-11d3-4f71-95d1-1d4ce272b390)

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

### eu-machinery-directive-2006-42 p-a8cf2320dd6bf00fd05b0266 (context by lk-127fa634-11d3-4f71-95d1-1d4ce272b390)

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

### eu-machinery-directive-2006-42 p-b22e0002183a0e61222d75ab (context by lk-12debeaf-5ff4-455f-b4f3-0fa745ddf09b)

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

### eu-machinery-directive-2006-42 p-5ce1c2c4c0402e201ec1f653 (cited by lk-12debeaf-5ff4-455f-b4f3-0fa745ddf09b)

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

### eu-machinery-directive-2006-42 p-08e9d744b30d176880638d72 (context by lk-12debeaf-5ff4-455f-b4f3-0fa745ddf09b)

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

### eu-machinery-directive-2006-42 p-9013f8c77a19a98c1a4d2aba (context by lk-14ee7bf2-ff0f-4dc1-9e18-d6775c0ca72a)

```text
1.4.
zaagmachines waarvan het zaagblad (de zaagbladen) tijdens het zagen beweegbaar is (zijn), uitgerust met een mechanisch beweegbaar blad, waarbij het materiaal met de hand wordt toegevoerd en/of afgevoerd.
2. Vlakschaafmachines met handmatige toevoer voor houtbewerking.
3. Eenzijdige schaafmachines met geïntegreerde voeding, met handmatige toevoer en/of afvoer voor houtbewerking.
4. Lintzagen van het volgende type, met handmatige toevoer en/of afvoer voor de bewerking van hout en materialen met gelijkaardige fysieke eigenschappen of voor de bewerking van vlees en materialen met gelijkaardige fysieke eigenschappen:
4.1.
zaagmachines waarvan het zaagblad (de zaagbladen) zich tijdens het zagen in een vaste stand bevindt (bevinden), voorzien van een vast(e) of heen en weer gaand(e) tafelblad of werkstukdrager;
4.2.
zaagmachines waarvan het zaagblad op een heen en weer gaande slede is gemonteerd.
5. Gecombineerde machines van de in de punten 1 tot en met 4 en 7 bedoelde typen voor de bewerking van hout en materialen met gelijkaardige fysieke eigenschappen.
6. Pennenbanken met verschillende spillen met handmatige toevoer voor houtbewerking.
7. Freesmachines met verticale as, met handmatige toevoer, voor de bewerking van hout en materialen met gelijkaardige fysieke eigenschappen.
8. Draagbare kettingzaagmachines voor houtbewerking.
9. Persen, met inbegrip van buigmachines, voor koude metaalbewerking, waarbij het materiaal met de hand wordt toegevoerd en/of afgevoerd en de beweegbare werktuigen een slaglengte kunnen hebben van meer dan 6 mm en een snelheid van meer dan 30 mm/s.
10. Machines voor het spuitgieten en persen van kunststoffen met handmatige toevoer of afvoer van het materiaal.
11. Machines voor het spuitgieten en persen van rubber met handmatige toevoer of afvoer van het materiaal.
12. Machines voor ondergrondse werkzaamheden van de volgende typen:
12.1.
locomotieven en remwagens;
12.2.
```

### eu-machinery-directive-2006-42 p-1f47a1e49fbfe7f2c634a75e (cited by lk-14ee7bf2-ff0f-4dc1-9e18-d6775c0ca72a, lk-192f3dbf-d367-4179-b5a2-fba1c7d7a1bb)

```text
hydraulische wandelondersteuningen.
13. Met de hand geladen vuilniswagens met perssysteem.
14. Verwijderbare mechanische overbrengingssystemen, inclusief hun afschermingen.
15. Afschermingen voor verwijderbare mechanische overbrengingssystemen.
16. Hefbruggen voor voertuigen.
17. Hijs- en hefwerktuigen voor het heffen van personen of van personen en goederen waarbij een gevaar voor een vrije val van meer dan 3 m bestaat.
18. Draagbare bevestigingswerktuigen met explosieve lading en andere slagwerktuigen.
19. Detectoren voor de aanwezigheid van personen.
20. Aangedreven beweegbare afschermingen met vergrendeling voor de machines, bedoeld in de punten 9, 10 en 11.
21. Logische eenheden voor veiligheidsfuncties.
22. Kantelbeveiligingsinrichtingen (ROPS).
23. Constructies ter bescherming tegen vallende voorwerpen (FOPS).
BIJLAGE V
Indicatieve lijst van de veiligheidscomponenten bedoeld in artikel 2, onder c)
1. Afschermingen voor verwijderbare mechanische overbrengingssystemen.
2. Beveiligingsinrichtingen voor de detectie van personen.
3. Aangedreven beweegbare afschermingen met vergrendeling voor de machines, bedoeld in de punten 9, 10 en 11 van bijlage IV.
4. Logische eenheden ter verzekering van veiligheidsfuncties.
5. Kleppen met extra voorzieningen voor storingsdetectie voor de beheersing van gevaarlijke bewegingen of machines.
6. Systemen voor de afvoer van emissies van machines.
```

### eu-machinery-directive-2006-42 p-8d72dc514ad8421b5ebc8f12 (cited by lk-14ee7bf2-ff0f-4dc1-9e18-d6775c0ca72a, lk-192f3dbf-d367-4179-b5a2-fba1c7d7a1bb)

```text
7. Afschermingen en beveiligingsinrichtingen ter bescherming van personen blootgesteld aan bewegende delen die zijn betrokken bij het werk met de machine.
8. Bewakingsvoorzieningen voor belastingsbegrenzing en beheersing van de bewegingen bij hijs- en hefmachines.
9. Veiligheidsmiddelen om personen op hun zitplaatsen te houden.
10. Noodstopvoorzieningen.
11. Ontladingssystemen om accumulatie van potentieel gevaarlijke elektrostatische lading te voorkomen.
12. Energiebeperkingsvoorzieningen en voorzieningen voor drukontlasting als bedoeld in de punten 1.5.7, 3.4.7 en 4.1.2.6 van bijlage I.
13. Systemen en voorzieningen om geluidsemissies en trillingen te beperken.
14. Kantelbeveiligingsinrichtingen (ROPS).
15. Constructies ter bescherming tegen vallende voorwerpen (FOPS).
16. Met twee handen te bedienen bedieningsorganen.
17. In de volgende lijst opgenomen componenten voor machines voor het heffen en/of laten dalen van personen tussen verschillende stopplaatsen:
a)
grendelinrichtingen van schachtdeuren;
b)
vanginrichtingen die de vrije val van de drager of ongecontroleerde opwaartse bewegingen moeten verhinderen;
c)
snelheidsbegrenzers;
d)
energieopnemende buffers met
—
```

### eu-machinery-directive-2006-42 p-755e353b8734af93a09a6378 (context by lk-192f3dbf-d367-4179-b5a2-fba1c7d7a1bb)

```text
hetzij niet-lineaire karakteristiek,
—
hetzij terugslagdemping;
e)
energieafvoerende buffers;
f)
veiligheidsinrichtingen op vijzels van de hydraulische circuits wanneer deze als vanginrichtingen worden gebruikt;
g)
elektrische veiligheidsinrichtingen in de vorm van veiligheidsschakelaars met elektronische componenten.
BIJLAGE VI
Montagehandleiding voor niet voltooide machines
De montagehandleiding voor een niet voltooide machine moet een beschrijving bevatten van de voorwaarden waaraan moet worden voldaan om een correcte assemblage met de uiteindelijke machine mogelijk te maken zonder dat de veiligheid en gezondheid in gevaar worden gebracht.
De handleiding moet worden opgesteld in een officiële taal van de Gemeenschap die aanvaardbaar is voor de fabrikant van de machine waarin de niet voltooide machine wordt ingebouwd of diens gemachtigde.
BIJLAGE VII
A. Technisch dossier voor machines
Deel A beschrijft de procedure voor het samenstellen van het technische dossier. Het technische dossier moet aantonen dat de machine in overeenstemming is met de eisen van de richtlijn. Voorzover dat voor deze beoordeling nodig is, moet het technische dossier ook inzicht verschaffen in het ontwerp, de fabricage en de werking van de machine. Dit technische dossier moet worden opgesteld in één of meer van de officiële Gemeenschapstalen, met uitzondering van de gebruiksaanwijzing van de machine, waarvoor de bijzondere bepalingen van bijlage I, punt 1.7.4.1, gelden.
1. Het technische dossier bevat de volgende elementen:
a)
een constructiedossier bestaande uit:
—
```

### eu-machinery-directive-2006-42 p-cf7e10c38af4cbed54665323 (context by lk-192f3dbf-d367-4179-b5a2-fba1c7d7a1bb)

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

### eu-machinery-directive-2006-42 p-a0b6022b364b868c51102e32 (cited by lk-192f3dbf-d367-4179-b5a2-fba1c7d7a1bb)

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

### eu-machinery-directive-2006-42 p-438178ace560d7657e1cf38e (context by lk-192f3dbf-d367-4179-b5a2-fba1c7d7a1bb)

```text
4.
Wanneer de machines ook vallen onder andere richtlijnen, die betrekking hebben op andere aspecten en voorzien in het aanbrengen van de CE-markering, wordt door deze markering aangegeven dat de machines ook aan die andere richtlijnen voldoen.
Wanneer de fabrikant of diens gemachtigde op grond van een of meer van die richtlijnen echter gedurende een overgangsperiode de toe te passen regeling kan kiezen, wordt door de CE-markering uitsluitend aangegeven dat de machine in overeenstemming is met de bepalingen van de door de fabrikant of diens gemachtigde toegepaste richtlijnen. De verwijzingen naar de toegepaste richtlijnen, zoals in het Publicatieblad van de Europese Unie bekendgemaakt, moeten in de EG-verklaring van overeenstemming worden vermeld.
```

### eu-machinery-directive-2006-42 p-dfc80625046962c41dee26b0 (context by lk-192f3dbf-d367-4179-b5a2-fba1c7d7a1bb)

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

### eu-machinery-directive-2006-42 p-3a09de13039dee41d7ffe552 (cited by lk-192f3dbf-d367-4179-b5a2-fba1c7d7a1bb)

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

### eu-machinery-directive-2006-42 p-d5f0a35611b6aad363fac146 (cited by lk-192f3dbf-d367-4179-b5a2-fba1c7d7a1bb)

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

### eu-machinery-directive-2006-42 p-bcaa06f19095a013db244e84 (context by lk-192f3dbf-d367-4179-b5a2-fba1c7d7a1bb)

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

### eu-machinery-directive-2006-42 p-cea84b88bd5c12f44172a338 (cited by lk-192f3dbf-d367-4179-b5a2-fba1c7d7a1bb)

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

### eu-machinery-directive-2006-42 p-ce9350e7bf822f5194d77b1c (context by lk-192f3dbf-d367-4179-b5a2-fba1c7d7a1bb)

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

### eu-machinery-directive-2006-42 p-03a902515415f41c171e2c06 (context by lk-192f3dbf-d367-4179-b5a2-fba1c7d7a1bb)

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

### eu-machinery-directive-2006-42 p-30cec0516e9f0e7000be71c8 (context by lk-1a20601d-7251-4ad0-8d0d-b5af3e3e1a26)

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

