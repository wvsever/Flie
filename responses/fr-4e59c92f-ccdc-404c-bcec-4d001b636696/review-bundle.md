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

## lk-1ae9a6bc-1c56-441f-8fcf-e5ca297508ed

- inputSha256: `4e52bc812cf99aea52dffd834e8dcc6105302cf5aa27afd55f298843fa95786b`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-a431b80d0c0a20805d0e8622 (context), eu-machinery-directive-2006-42/p-71d07508087de5c8675431d7 (cited), eu-machinery-directive-2006-42/p-a8cf2320dd6bf00fd05b0266 (cited), eu-machinery-directive-2006-42/p-8eac84e920379f74701b5735 (context), eu-machinery-regulation-2023-1230/p-58f086783b2cfe1429105f78 (context), eu-machinery-regulation-2023-1230/p-26ead602469a1923ba8f064a (cited), eu-machinery-regulation-2023-1230/p-bd60525390b43d8906f5cfe8 (cited), eu-machinery-regulation-2023-1230/p-db41a88cfdc049dcde96a703 (context), eu-machinery-regulation-2023-1230/p-134b4650c569fd5d76d35979 (cited), eu-machinery-regulation-2023-1230/p-909fa74a6da28427fa26b1fa (context), eu-machinery-regulation-2023-1230/p-ab77056e3d31317fb839b4f1 (context), eu-machinery-regulation-2023-1230/p-a06daab11490f2b92f419673 (cited), eu-machinery-regulation-2023-1230/p-675aef8eeba53e2d08597e00 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1ae9a6bc-1c56-441f-8fcf-e5ca297508ed","kind":"threshold","title":"Directive: A-weighted sound power reporting","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-71d07508087de5c8675431d7","quote":"het A-gewogen niveau van het door de machine uitgestraalde geluidsvermogen, indien het niveau van de A-gewogen geluidsemissiedruk op de werkplekken hoger is dan 80 dB(A)."},{"id":"e2","sourceId":"eu-machinery-directive-2006-42","passageId":"p-a8cf2320dd6bf00fd05b0266","quote":"Wanneer de machine zeer grote afmetingen heeft, kan de aanduiding van het A-gewogen geluidsvermogen worden vervangen door de aanduiding van de A-gewogen niveaus van de geluidsemissiedruk op gespecificeerde plaatsen rondom de machine."},{"id":"e3","sourceId":"eu-machinery-directive-2006-42","passageId":"p-a8cf2320dd6bf00fd05b0266","quote":"Als specifieke richtlijnen van de Gemeenschap andere voorschriften geven voor het meten van het geluidsdruk- of geluidsvermogenniveau, moeten deze richtlijnen worden toegepast en zijn de desbetreffende bepalingen van dit punt niet van toepassing;"},{"id":"e4","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-26ead602469a1923ba8f064a","quote":"Richtlijn 2006/42/EG wordt met ingang van ►C1 20 januari 2027 ◄ ingetrokken."},{"id":"e5","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-134b4650c569fd5d76d35979","quote":"Rectificatie, PB L 169, 4.7.2023, blz. 35 ((EU) 2023/1230)"},{"id":"e6","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a06daab11490f2b92f419673","quote":"Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ ."},{"id":"e7","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-bd60525390b43d8906f5cfe8","quote":"De lidstaten belemmeren niet dat producten die vóór ►C1 20 januari 2027 ◄ overeenkomstig Richtlijn 2006/42/EG in de handel zijn gebracht, op de markt worden aangeboden."}],"actor":{"text":"Manufacturer or authorised representative within the scope of the cited machinery directive provision","evidenceIds":["e1"]},"action":{"text":"Report A-weighted sound power emitted by machinery where A-weighted emission sound pressure at workplaces exceeds 80 dB(A).","evidenceIds":["e1"]},"conditions":[{"text":"Workplace A-weighted emission sound pressure exceeds threshold.","evidenceIds":["e1"]}],"exceptions":[{"text":"For very large machinery, the A-weighted sound power may be replaced by A-weighted emission sound pressure levels at specified positions around the machine.","evidenceIds":["e2"]},{"text":"Where specific Community directives lay down other requirements for measuring the sound pressure level or the sound power level, those directives apply and the corresponding provisions of point 1.7.4.2(u) do not (last paragraph of point (u)). This displaces the measurement provisions, not the duty to state the value.","evidenceIds":["e3"]}],"timing":[{"text":"Last day: 19 January 2027. Regulation (EU) 2023/1230 repeals Directive 2006/42/EC with effect from 20 January 2027 (Article 51(2); date as corrected by corrigendum C1, OJ L 169, 4.7.2023, p. 35).","evidenceIds":["e4","e5"]},{"text":"From 20 January 2027 Regulation (EU) 2023/1230 applies (Article 54, second paragraph; certain articles apply from earlier dates).","evidenceIds":["e6"]},{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e7"]}],"quantities":[{"text":"Above 80 dB(A); emission reporting threshold, not worker exposure limit.","evidenceIds":["e1"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","Directive 2006/42/EC must be read with applicable national transposition and transition to Regulation (EU) 2023/1230. Manufacturer design and documentation duties are not automatically site employer duties. No executable rule.","LR5 improvement 2026-12-26: added the last paragraph of point 1.7.4.2(u) (specific Community directives on measuring sound levels displace the measurement provisions of point (u)). Not stated here: under Annex I, point 1.7.4.3, sales literature describing the performance characteristics of the machinery must contain the same information on emissions as the instructions.","LR5 improvement 2026-12-26: added the end of application of Directive 2006/42/EC (last day 19 January 2027; Regulation (EU) 2023/1230, Article 51(2), date as corrected by corrigendum C1), the general application of the Regulation from 20 January 2027 (Article 54) and the transitional rule of Article 52(1), quoted from the archived Dutch consolidated text of the Regulation. The corresponding requirement of the Regulation is not stated in this record."],"legalValidity":{"applicationUntil":{"status":"KNOWN","value":"2027-01-20","evidenceIds":["e4","e5"],"note":"Exclusive; the last day is 19 January 2027. Regulation (EU) 2023/1230, Article 51(2), repeals the Directive with effect from 20 January 2027, the date as corrected by corrigendum C1."},"transitional":[{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e7"]}],"verifiedOn":"2026-12-26"}}
```

## lk-1c3ba560-9811-4adf-95ee-117bf4c507fa

- inputSha256: `b76ba904f58bcf2958aa22d12c3b1d6cb12be9a299856c5b38ae4d74c3e72557`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-a431b80d0c0a20805d0e8622 (context), eu-machinery-directive-2006-42/p-71d07508087de5c8675431d7 (cited), eu-machinery-directive-2006-42/p-a8cf2320dd6bf00fd05b0266 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1c3ba560-9811-4adf-95ee-117bf4c507fa","kind":"obligation","title":"Machinery instructions: safe maintenance","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-71d07508087de5c8675431d7","quote":"de beschrijving van de afstellings- en onderhoudswerkzaamheden die de gebruiker moet verrichten alsook de in acht te nemen voorkomingsmaatregelen;"},{"id":"e2","sourceId":"eu-machinery-directive-2006-42","passageId":"p-71d07508087de5c8675431d7","quote":"instructies met het oog op een veilig afstellen en onderhoud, met inbegrip van de daarbij te nemen beschermingsmaatregelen;"}],"actor":{"text":"Manufacturer responsible for machinery instructions.","evidenceIds":["e1","e2"]},"action":{"text":"Describe user adjustment and maintenance work, precautions and safe procedures.","evidenceIds":["e1","e2"]},"limitations":["Unreviewed research from selected archived passages of P1-006; not exhaustive. Empty exceptions does not establish that none exist. Verify surrounding provisions, scope, role, applicable version and Belgian implementation before use.","Directive product/design or conformity obligations; do not infer a general employer inspection obligation. Check the transition to Regulation (EU) 2023/1230, generally applicable 20 January 2027, and transitional provisions.","LR5 improvement 2026-12-26: split by item of Annex I, point 1.7.4.2: item (r) in lk-620aff2c-ff0e-48a6-bae6-846909bee75e, item (s) in lk-71df37ec-c79f-4c95-b9e3-c92a4ada452b."],"lifecycle":{"state":"SPLIT","reason":"Compound record joining two separately lettered items of the instructions under Annex I, point 1.7.4.2 of Directive 2006/42/EC: (r) the description of the adjustment and maintenance operations the user should carry out and the preventive measures to be observed, and (s) instructions for safe adjustment and maintenance including protective measures. Split by item; original meaning and history are kept unchanged.","successorIds":["lk-620aff2c-ff0e-48a6-bae6-846909bee75e","lk-71df37ec-c79f-4c95-b9e3-c92a4ada452b"]}}
```

## lk-21b93f65-7073-4f69-a052-f746e9b33a11

- inputSha256: `e2c68e9af9a047ae75b172625037d48641a54761be236d9d90f7ec038afd5c7f`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-59ebe0960a9fea20794eae1d (context), eu-machinery-directive-2006-42/p-83c5b0a4c03a06713f95fa78 (cited), eu-machinery-directive-2006-42/p-de3a838ede2dd2c1c4bacbc3 (context), eu-machinery-regulation-2023-1230/p-58f086783b2cfe1429105f78 (context), eu-machinery-regulation-2023-1230/p-26ead602469a1923ba8f064a (cited), eu-machinery-regulation-2023-1230/p-bd60525390b43d8906f5cfe8 (cited), eu-machinery-regulation-2023-1230/p-db41a88cfdc049dcde96a703 (context), eu-machinery-regulation-2023-1230/p-134b4650c569fd5d76d35979 (cited), eu-machinery-regulation-2023-1230/p-909fa74a6da28427fa26b1fa (context), eu-machinery-regulation-2023-1230/p-ab77056e3d31317fb839b4f1 (context), eu-machinery-regulation-2023-1230/p-a06daab11490f2b92f419673 (cited), eu-machinery-regulation-2023-1230/p-675aef8eeba53e2d08597e00 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-21b93f65-7073-4f69-a052-f746e9b33a11","kind":"threshold","title":"Directive: mobile machinery hand-arm vibration reporting","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-83c5b0a4c03a06713f95fa78","quote":"de totale waarde van de trillingen waaraan het hand-armstelsel wordt blootgesteld, wanneer deze meer dan 2,5 m/s2 bedraagt. Wanneer deze waarde niet meer dan 2,5 m/s2 bedraagt, moet dit worden vermeld;"},{"id":"e2","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-26ead602469a1923ba8f064a","quote":"Richtlijn 2006/42/EG wordt met ingang van ►C1 20 januari 2027 ◄ ingetrokken."},{"id":"e3","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-134b4650c569fd5d76d35979","quote":"Rectificatie, PB L 169, 4.7.2023, blz. 35 ((EU) 2023/1230)"},{"id":"e4","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a06daab11490f2b92f419673","quote":"Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ ."},{"id":"e5","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-bd60525390b43d8906f5cfe8","quote":"De lidstaten belemmeren niet dat producten die vóór ►C1 20 januari 2027 ◄ overeenkomstig Richtlijn 2006/42/EG in de handel zijn gebracht, op de markt worden aangeboden."}],"actor":{"text":"Manufacturer preparing mobile machinery instructions.","evidenceIds":["e1"]},"action":{"text":"Report total hand-arm vibration value when above 2.5 m/s² and state when it does not exceed that threshold.","evidenceIds":["e1"]},"timing":[{"text":"Last day: 19 January 2027. Regulation (EU) 2023/1230 repeals Directive 2006/42/EC with effect from 20 January 2027 (Article 51(2); date as corrected by corrigendum C1, OJ L 169, 4.7.2023, p. 35).","evidenceIds":["e2","e3"]},{"text":"From 20 January 2027 Regulation (EU) 2023/1230 applies (Article 54, second paragraph; certain articles apply from earlier dates).","evidenceIds":["e4"]},{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e5"]}],"quantities":[{"text":"2.5 m/s²; machinery emission reporting threshold, not an occupational exposure limit.","evidenceIds":["e1"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","Manufacturer product obligations; check Belgian implementation and machinery regulation transition. No executable rule.","LR5 improvement 2026-12-26: added the end of application of Directive 2006/42/EC (last day 19 January 2027; Regulation (EU) 2023/1230, Article 51(2), date as corrected by corrigendum C1), the general application of the Regulation from 20 January 2027 (Article 54) and the transitional rule of Article 52(1), quoted from the archived Dutch consolidated text of the Regulation. The corresponding requirement of the Regulation is not stated in this record."],"legalValidity":{"applicationUntil":{"status":"KNOWN","value":"2027-01-20","evidenceIds":["e2","e3"],"note":"Exclusive; the last day is 19 January 2027. Regulation (EU) 2023/1230, Article 51(2), repeals the Directive with effect from 20 January 2027, the date as corrected by corrigendum C1."},"transitional":[{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e5"]}],"verifiedOn":"2026-12-26"}}
```

## lk-33d7b75e-70b4-4d4a-a37d-d1bbad259c77

- inputSha256: `1d44c3f7a25980020416d75f85326a4b7ca85a87b8322e0ffbb2683fc4564dd4`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-9898ac6a79d5f076470ac7ac (context), eu-machinery-directive-2006-42/p-30cec0516e9f0e7000be71c8 (cited), eu-machinery-directive-2006-42/p-b22e0002183a0e61222d75ab (context), eu-machinery-regulation-2023-1230/p-58f086783b2cfe1429105f78 (context), eu-machinery-regulation-2023-1230/p-26ead602469a1923ba8f064a (cited), eu-machinery-regulation-2023-1230/p-bd60525390b43d8906f5cfe8 (cited), eu-machinery-regulation-2023-1230/p-db41a88cfdc049dcde96a703 (context), eu-machinery-regulation-2023-1230/p-134b4650c569fd5d76d35979 (cited), eu-machinery-regulation-2023-1230/p-909fa74a6da28427fa26b1fa (context), eu-machinery-regulation-2023-1230/p-ab77056e3d31317fb839b4f1 (context), eu-machinery-regulation-2023-1230/p-a06daab11490f2b92f419673 (cited), eu-machinery-regulation-2023-1230/p-675aef8eeba53e2d08597e00 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-33d7b75e-70b4-4d4a-a37d-d1bbad259c77","kind":"threshold","title":"Directive: textile lifting sling working coefficient","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-30cec0516e9f0e7000be71c8","quote":"de gebruikscoëfficiënt van kabels of stroppen van textielvezel hangt af van het materiaal, de wijze van vervaardiging, de afmetingen en het gebruik. De coëfficiënt moet zodanig worden gekozen dat een adequaat veiligheidsniveau is gewaarborgd; deze coëfficiënt bedraagt in de regel 7, op voorwaarde dat de gebruikte materialen van een zeer goede, gecontroleerde kwaliteit zijn en dat de wijze van vervaardiging geschikt is voor de beoogde gebruiksomstandigheden. Indien dit niet het geval is, wordt de coëfficiënt in de regel op een hogere waarde vastgelegd om een gelijkwaardig veiligheidsniveau te bieden."},{"id":"e2","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-26ead602469a1923ba8f064a","quote":"Richtlijn 2006/42/EG wordt met ingang van ►C1 20 januari 2027 ◄ ingetrokken."},{"id":"e3","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-134b4650c569fd5d76d35979","quote":"Rectificatie, PB L 169, 4.7.2023, blz. 35 ((EU) 2023/1230)"},{"id":"e4","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a06daab11490f2b92f419673","quote":"Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ ."},{"id":"e5","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-bd60525390b43d8906f5cfe8","quote":"De lidstaten belemmeren niet dat producten die vóór ►C1 20 januari 2027 ◄ overeenkomstig Richtlijn 2006/42/EG in de handel zijn gebracht, op de markt worden aangeboden."}],"actor":{"text":"Manufacturer or authorised representative within the scope of the cited machinery directive provision","evidenceIds":["e1"]},"action":{"text":"Select an adequate working coefficient based on material, manufacture, dimensions and use; normally seven if high controlled material quality and suitable manufacturing conditions are satisfied; generally higher otherwise for equivalent safety.","evidenceIds":["e1"]},"conditions":[{"text":"Normal value requires controlled high-quality materials and suitable manufacturing.","evidenceIds":["e1"]}],"exceptions":[{"text":"Generally higher if conditions are not fulfilled.","evidenceIds":["e1"]}],"timing":[{"text":"Last day: 19 January 2027. Regulation (EU) 2023/1230 repeals Directive 2006/42/EC with effect from 20 January 2027 (Article 51(2); date as corrected by corrigendum C1, OJ L 169, 4.7.2023, p. 35).","evidenceIds":["e2","e3"]},{"text":"From 20 January 2027 Regulation (EU) 2023/1230 applies (Article 54, second paragraph; certain articles apply from earlier dates).","evidenceIds":["e4"]},{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e5"]}],"quantities":[{"text":"Normally 7, subject to conditions.","evidenceIds":["e1"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","Directive 2006/42/EC must be read with applicable national transposition and transition to Regulation (EU) 2023/1230. Manufacturer design and documentation duties are not automatically site employer duties. No executable rule.","LR5 improvement 2026-12-26: added the end of application of Directive 2006/42/EC (last day 19 January 2027; Regulation (EU) 2023/1230, Article 51(2), date as corrected by corrigendum C1), the general application of the Regulation from 20 January 2027 (Article 54) and the transitional rule of Article 52(1), quoted from the archived Dutch consolidated text of the Regulation. The corresponding requirement of the Regulation is not stated in this record."],"legalValidity":{"applicationUntil":{"status":"KNOWN","value":"2027-01-20","evidenceIds":["e2","e3"],"note":"Exclusive; the last day is 19 January 2027. Regulation (EU) 2023/1230, Article 51(2), repeals the Directive with effect from 20 January 2027, the date as corrected by corrigendum C1."},"transitional":[{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e5"]}],"verifiedOn":"2026-12-26"}}
```

## lk-3ae14b2d-6154-4f3e-af0b-9db0d23fcb2f

- inputSha256: `646dbb1916564128a3d464dcc2188788c354c6d8835eeff9c2a3eda21e30f52c`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-7a4cb4eabc0aa291ee667153 (context), eu-machinery-directive-2006-42/p-2c9f989af39c0eb51f4086e8 (cited), eu-machinery-directive-2006-42/p-e8ac18cd8d1f0ca68022d498 (context), eu-machinery-directive-2006-42/p-dfc80625046962c41dee26b0 (context), eu-machinery-directive-2006-42/p-3a09de13039dee41d7ffe552 (cited), eu-machinery-directive-2006-42/p-d5f0a35611b6aad363fac146 (cited), eu-machinery-directive-2006-42/p-03a902515415f41c171e2c06 (context), eu-machinery-regulation-2023-1230/p-58f086783b2cfe1429105f78 (context), eu-machinery-regulation-2023-1230/p-26ead602469a1923ba8f064a (cited), eu-machinery-regulation-2023-1230/p-bd60525390b43d8906f5cfe8 (cited), eu-machinery-regulation-2023-1230/p-db41a88cfdc049dcde96a703 (context), eu-machinery-regulation-2023-1230/p-134b4650c569fd5d76d35979 (cited), eu-machinery-regulation-2023-1230/p-909fa74a6da28427fa26b1fa (context), eu-machinery-regulation-2023-1230/p-ab77056e3d31317fb839b4f1 (context), eu-machinery-regulation-2023-1230/p-a06daab11490f2b92f419673 (cited), eu-machinery-regulation-2023-1230/p-675aef8eeba53e2d08597e00 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3ae14b2d-6154-4f3e-af0b-9db0d23fcb2f","kind":"obligation","title":"Directive: rollover protection","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-2c9f989af39c0eb51f4086e8","quote":"Wanneer bij een machine met eigen aandrijving, met daarop een bestuurder, bediener(s) of andere persoon of personen, gevaar voor omvallen of kantelen bestaat, moet de machine van een passende beschermingsstructuur zijn voorzien, tenzij daardoor een groter risico ontstaat."},{"id":"e2","sourceId":"eu-machinery-directive-2006-42","passageId":"p-3a09de13039dee41d7ffe552","quote":"Deze richtlijn is niet van toepassing op:"},{"id":"e3","sourceId":"eu-machinery-directive-2006-42","passageId":"p-d5f0a35611b6aad363fac146","quote":"landbouw- en bosbouwtrekkers, met uitzondering van uitrustingsstukken die op deze voertuigen zijn aangebracht,"},{"id":"e4","sourceId":"eu-machinery-directive-2006-42","passageId":"p-d5f0a35611b6aad363fac146","quote":"motorvoertuigen en hun aanhangwagens die vallen onder Richtlijn 70/156/EEG van de Raad van 6 februari 1970 inzake de onderlinge aanpassing van de wetgevingen van de lidstaten betreffende de goedkeuring van motorvoertuigen en aanhangwagens daarvan ( 1 ), met uitzondering van machines die op deze voertuigen zijn aangebracht,"},{"id":"e5","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-26ead602469a1923ba8f064a","quote":"Richtlijn 2006/42/EG wordt met ingang van ►C1 20 januari 2027 ◄ ingetrokken."},{"id":"e6","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-134b4650c569fd5d76d35979","quote":"Rectificatie, PB L 169, 4.7.2023, blz. 35 ((EU) 2023/1230)"},{"id":"e7","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a06daab11490f2b92f419673","quote":"Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ ."},{"id":"e8","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-bd60525390b43d8906f5cfe8","quote":"De lidstaten belemmeren niet dat producten die vóór ►C1 20 januari 2027 ◄ overeenkomstig Richtlijn 2006/42/EG in de handel zijn gebracht, op de markt worden aangeboden."}],"actor":{"text":"Manufacturer of self-propelled machinery carrying persons.","evidenceIds":["e1"]},"action":{"text":"Provide suitable rollover protection where a tipping or overturning risk exists unless it creates greater risk.","evidenceIds":["e1"]},"exceptions":[{"text":"Outside the Directive (Article 1(2)(e)): among other means of transport, agricultural and forestry tractors (except equipment mounted on them) and motor vehicles and their trailers covered by Directive 70/156/EEC (except machinery mounted on them). The full list of Article 1(2) is not restated here.","evidenceIds":["e2","e3","e4"]}],"timing":[{"text":"Last day: 19 January 2027. Regulation (EU) 2023/1230 repeals Directive 2006/42/EC with effect from 20 January 2027 (Article 51(2); date as corrected by corrigendum C1, OJ L 169, 4.7.2023, p. 35).","evidenceIds":["e5","e6"]},{"text":"From 20 January 2027 Regulation (EU) 2023/1230 applies (Article 54, second paragraph; certain articles apply from earlier dates).","evidenceIds":["e7"]},{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e8"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","Manufacturer product obligations; check Belgian implementation and machinery regulation transition. No executable rule.","LR5 improvement 2026-12-26: added the Article 1(2)(e) exclusions of agricultural and forestry tractors and type-approved motor vehicles from the scope of the Directive.","LR5 improvement 2026-12-26: added the end of application of Directive 2006/42/EC (last day 19 January 2027; Regulation (EU) 2023/1230, Article 51(2), date as corrected by corrigendum C1), the general application of the Regulation from 20 January 2027 (Article 54) and the transitional rule of Article 52(1), quoted from the archived Dutch consolidated text of the Regulation. The corresponding requirement of the Regulation is not stated in this record."],"legalValidity":{"applicationUntil":{"status":"KNOWN","value":"2027-01-20","evidenceIds":["e5","e6"],"note":"Exclusive; the last day is 19 January 2027. Regulation (EU) 2023/1230, Article 51(2), repeals the Directive with effect from 20 January 2027, the date as corrected by corrigendum C1."},"transitional":[{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e8"]}],"verifiedOn":"2026-12-26"}}
```

## lk-3f31831b-fd93-4a46-9056-577177f56dbb

- inputSha256: `171652927ebc08723b9b0afd876e47692f07139172e081f54257b30668f22ccf`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-08e9d744b30d176880638d72 (context), eu-machinery-directive-2006-42/p-f035a7b7ccec3d744a6c5cea (cited), eu-machinery-directive-2006-42/p-78ba41d93c7fd1f22faeee60 (context), eu-machinery-regulation-2023-1230/p-58f086783b2cfe1429105f78 (context), eu-machinery-regulation-2023-1230/p-26ead602469a1923ba8f064a (cited), eu-machinery-regulation-2023-1230/p-bd60525390b43d8906f5cfe8 (cited), eu-machinery-regulation-2023-1230/p-db41a88cfdc049dcde96a703 (context), eu-machinery-regulation-2023-1230/p-134b4650c569fd5d76d35979 (cited), eu-machinery-regulation-2023-1230/p-909fa74a6da28427fa26b1fa (context), eu-machinery-regulation-2023-1230/p-ab77056e3d31317fb839b4f1 (context), eu-machinery-regulation-2023-1230/p-a06daab11490f2b92f419673 (cited), eu-machinery-regulation-2023-1230/p-675aef8eeba53e2d08597e00 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3f31831b-fd93-4a46-9056-577177f56dbb","kind":"obligation","title":"Directive: goods-only carrier prohibition marking","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-f035a7b7ccec3d744a6c5cea","quote":"Op machines die uitsluitend zijn bedoeld voor het hijsen of heffen van goederen en die zijn uitgerust met een drager die toegankelijk is voor personen, moet duidelijk en onuitwisbaar vermeld staan dat het heffen van personen verboden is. Deze vermelding moet duidelijk zichtbaar zijn op iedere plaats waar toegang mogelijk is."},{"id":"e2","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-26ead602469a1923ba8f064a","quote":"Richtlijn 2006/42/EG wordt met ingang van ►C1 20 januari 2027 ◄ ingetrokken."},{"id":"e3","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-134b4650c569fd5d76d35979","quote":"Rectificatie, PB L 169, 4.7.2023, blz. 35 ((EU) 2023/1230)"},{"id":"e4","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a06daab11490f2b92f419673","quote":"Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ ."},{"id":"e5","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-bd60525390b43d8906f5cfe8","quote":"De lidstaten belemmeren niet dat producten die vóór ►C1 20 januari 2027 ◄ overeenkomstig Richtlijn 2006/42/EG in de handel zijn gebracht, op de markt worden aangeboden."}],"actor":{"text":"Manufacturer or authorised representative within the scope of the cited machinery directive provision","evidenceIds":["e1"]},"action":{"text":"Clearly and indelibly mark that lifting persons is prohibited at each accessible point of goods-only lifting machinery with an accessible carrier.","evidenceIds":["e1"]},"conditions":[{"text":"Goods-only machinery with carrier accessible to persons.","evidenceIds":["e1"]}],"timing":[{"text":"Last day: 19 January 2027. Regulation (EU) 2023/1230 repeals Directive 2006/42/EC with effect from 20 January 2027 (Article 51(2); date as corrected by corrigendum C1, OJ L 169, 4.7.2023, p. 35).","evidenceIds":["e2","e3"]},{"text":"From 20 January 2027 Regulation (EU) 2023/1230 applies (Article 54, second paragraph; certain articles apply from earlier dates).","evidenceIds":["e4"]},{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e5"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","Directive 2006/42/EC must be read with applicable national transposition and transition to Regulation (EU) 2023/1230. Manufacturer design and documentation duties are not automatically site employer duties. No executable rule.","LR5 improvement 2026-12-26: added the end of application of Directive 2006/42/EC (last day 19 January 2027; Regulation (EU) 2023/1230, Article 51(2), date as corrected by corrigendum C1), the general application of the Regulation from 20 January 2027 (Article 54) and the transitional rule of Article 52(1), quoted from the archived Dutch consolidated text of the Regulation. The corresponding requirement of the Regulation is not stated in this record."],"legalValidity":{"applicationUntil":{"status":"KNOWN","value":"2027-01-20","evidenceIds":["e2","e3"],"note":"Exclusive; the last day is 19 January 2027. Regulation (EU) 2023/1230, Article 51(2), repeals the Directive with effect from 20 January 2027, the date as corrected by corrigendum C1."},"transitional":[{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e5"]}],"verifiedOn":"2026-12-26"}}
```

## lk-3f8602f0-b49e-470f-81be-25d5a076e2db

- inputSha256: `12c012a5097074133deacc219a1d3a2e0caa58947d6318d3e532f225fa371173`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-bffae9e99e94336ffb6b10ff (context), eu-machinery-directive-2006-42/p-7a4cb4eabc0aa291ee667153 (cited), eu-machinery-directive-2006-42/p-2c9f989af39c0eb51f4086e8 (context), eu-machinery-regulation-2023-1230/p-58f086783b2cfe1429105f78 (context), eu-machinery-regulation-2023-1230/p-26ead602469a1923ba8f064a (cited), eu-machinery-regulation-2023-1230/p-bd60525390b43d8906f5cfe8 (cited), eu-machinery-regulation-2023-1230/p-db41a88cfdc049dcde96a703 (context), eu-machinery-regulation-2023-1230/p-134b4650c569fd5d76d35979 (cited), eu-machinery-regulation-2023-1230/p-909fa74a6da28427fa26b1fa (context), eu-machinery-regulation-2023-1230/p-ab77056e3d31317fb839b4f1 (context), eu-machinery-regulation-2023-1230/p-a06daab11490f2b92f419673 (cited), eu-machinery-regulation-2023-1230/p-675aef8eeba53e2d08597e00 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3f8602f0-b49e-470f-81be-25d5a076e2db","kind":"obligation","title":"Directive: pedestrian-controlled self-propelled machine travel","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-7a4cb4eabc0aa291ee667153","quote":"Verplaatsing van een machine met eigen aandrijving en een bestuurder te voet mag alleen kunnen plaatsvinden indien de bestuurder het betrokken bedieningsorgaan blijvend moet bedienen. In het bijzonder mag er geen verplaatsing kunnen optreden tijdens het in werking stellen van de motor."},{"id":"e2","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-26ead602469a1923ba8f064a","quote":"Richtlijn 2006/42/EG wordt met ingang van ►C1 20 januari 2027 ◄ ingetrokken."},{"id":"e3","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-134b4650c569fd5d76d35979","quote":"Rectificatie, PB L 169, 4.7.2023, blz. 35 ((EU) 2023/1230)"},{"id":"e4","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a06daab11490f2b92f419673","quote":"Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ ."},{"id":"e5","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-bd60525390b43d8906f5cfe8","quote":"De lidstaten belemmeren niet dat producten die vóór ►C1 20 januari 2027 ◄ overeenkomstig Richtlijn 2006/42/EG in de handel zijn gebracht, op de markt worden aangeboden."}],"actor":{"text":"Manufacturer of self-propelled machinery with a pedestrian driver.","evidenceIds":["e1"]},"action":{"text":"Allow travel only while the driver continuously operates the relevant control; prevent travel during motor start.","evidenceIds":["e1"]},"timing":[{"text":"Last day: 19 January 2027. Regulation (EU) 2023/1230 repeals Directive 2006/42/EC with effect from 20 January 2027 (Article 51(2); date as corrected by corrigendum C1, OJ L 169, 4.7.2023, p. 35).","evidenceIds":["e2","e3"]},{"text":"From 20 January 2027 Regulation (EU) 2023/1230 applies (Article 54, second paragraph; certain articles apply from earlier dates).","evidenceIds":["e4"]},{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e5"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","Manufacturer product obligations; check Belgian implementation and machinery regulation transition. No executable rule.","LR5 improvement 2026-12-26: added the end of application of Directive 2006/42/EC (last day 19 January 2027; Regulation (EU) 2023/1230, Article 51(2), date as corrected by corrigendum C1), the general application of the Regulation from 20 January 2027 (Article 54) and the transitional rule of Article 52(1), quoted from the archived Dutch consolidated text of the Regulation. The corresponding requirement of the Regulation is not stated in this record."],"legalValidity":{"applicationUntil":{"status":"KNOWN","value":"2027-01-20","evidenceIds":["e2","e3"],"note":"Exclusive; the last day is 19 January 2027. Regulation (EU) 2023/1230, Article 51(2), repeals the Directive with effect from 20 January 2027, the date as corrected by corrigendum C1."},"transitional":[{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e5"]}],"verifiedOn":"2026-12-26"}}
```

## lk-407cd7be-6c77-43fa-9236-dd635e59e8a7

- inputSha256: `bdd588a756d63b48d9db711d3ee757d464504de1cef9faf1fc0789b591c2d416`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-7a4cb4eabc0aa291ee667153 (context), eu-machinery-directive-2006-42/p-2c9f989af39c0eb51f4086e8 (cited), eu-machinery-directive-2006-42/p-e8ac18cd8d1f0ca68022d498 (context), eu-machinery-regulation-2023-1230/p-58f086783b2cfe1429105f78 (context), eu-machinery-regulation-2023-1230/p-26ead602469a1923ba8f064a (cited), eu-machinery-regulation-2023-1230/p-bd60525390b43d8906f5cfe8 (cited), eu-machinery-regulation-2023-1230/p-db41a88cfdc049dcde96a703 (context), eu-machinery-regulation-2023-1230/p-134b4650c569fd5d76d35979 (cited), eu-machinery-regulation-2023-1230/p-909fa74a6da28427fa26b1fa (context), eu-machinery-regulation-2023-1230/p-ab77056e3d31317fb839b4f1 (context), eu-machinery-regulation-2023-1230/p-a06daab11490f2b92f419673 (cited), eu-machinery-regulation-2023-1230/p-675aef8eeba53e2d08597e00 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-407cd7be-6c77-43fa-9236-dd635e59e8a7","kind":"obligation","title":"Directive: removable mechanical transmission guarding","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-2c9f989af39c0eb51f4086e8","quote":"Verwijderbare mechanische overbrengingssystemen die de verbinding moeten vormen tussen een machine met eigen aandrijving (of een trekker) en de eerste vaste aslager van de aangedreven machine, moeten zo zijn ontworpen en gebouwd dat ieder tijdens de werking bewegend deel over zijn gehele lengte wordt afgeschermd."},{"id":"e2","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-26ead602469a1923ba8f064a","quote":"Richtlijn 2006/42/EG wordt met ingang van ►C1 20 januari 2027 ◄ ingetrokken."},{"id":"e3","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-134b4650c569fd5d76d35979","quote":"Rectificatie, PB L 169, 4.7.2023, blz. 35 ((EU) 2023/1230)"},{"id":"e4","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a06daab11490f2b92f419673","quote":"Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ ."},{"id":"e5","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-bd60525390b43d8906f5cfe8","quote":"De lidstaten belemmeren niet dat producten die vóór ►C1 20 januari 2027 ◄ overeenkomstig Richtlijn 2006/42/EG in de handel zijn gebracht, op de markt worden aangeboden."}],"actor":{"text":"Manufacturer of a removable mechanical transmission between self-propelled and driven machinery.","evidenceIds":["e1"]},"action":{"text":"Design and build the transmission so every moving part is guarded along its entire length.","evidenceIds":["e1"]},"timing":[{"text":"Last day: 19 January 2027. Regulation (EU) 2023/1230 repeals Directive 2006/42/EC with effect from 20 January 2027 (Article 51(2); date as corrected by corrigendum C1, OJ L 169, 4.7.2023, p. 35).","evidenceIds":["e2","e3"]},{"text":"From 20 January 2027 Regulation (EU) 2023/1230 applies (Article 54, second paragraph; certain articles apply from earlier dates).","evidenceIds":["e4"]},{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e5"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","Manufacturer product obligations; check Belgian implementation and machinery regulation transition. No executable rule.","LR5 improvement 2026-12-26: added the end of application of Directive 2006/42/EC (last day 19 January 2027; Regulation (EU) 2023/1230, Article 51(2), date as corrected by corrigendum C1), the general application of the Regulation from 20 January 2027 (Article 54) and the transitional rule of Article 52(1), quoted from the archived Dutch consolidated text of the Regulation. The corresponding requirement of the Regulation is not stated in this record."],"legalValidity":{"applicationUntil":{"status":"KNOWN","value":"2027-01-20","evidenceIds":["e2","e3"],"note":"Exclusive; the last day is 19 January 2027. Regulation (EU) 2023/1230, Article 51(2), repeals the Directive with effect from 20 January 2027, the date as corrected by corrigendum C1."},"transitional":[{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e5"]}],"verifiedOn":"2026-12-26"}}
```

## lk-4148199d-e014-42e5-86ef-931f2553e7d2

- inputSha256: `a81d29e82556716a7cfb5cbf0e1ff20e8626a289fadaaad7828088ea2b6a5f87`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-682550577e12b75390a5819a (context), eu-machinery-directive-2006-42/p-9013f8c77a19a98c1a4d2aba (cited), eu-machinery-directive-2006-42/p-1f47a1e49fbfe7f2c634a75e (context), eu-machinery-regulation-2023-1230/p-58f086783b2cfe1429105f78 (context), eu-machinery-regulation-2023-1230/p-26ead602469a1923ba8f064a (cited), eu-machinery-regulation-2023-1230/p-bd60525390b43d8906f5cfe8 (cited), eu-machinery-regulation-2023-1230/p-db41a88cfdc049dcde96a703 (context), eu-machinery-regulation-2023-1230/p-134b4650c569fd5d76d35979 (cited), eu-machinery-regulation-2023-1230/p-909fa74a6da28427fa26b1fa (context), eu-machinery-regulation-2023-1230/p-ab77056e3d31317fb839b4f1 (context), eu-machinery-regulation-2023-1230/p-a06daab11490f2b92f419673 (cited), eu-machinery-regulation-2023-1230/p-675aef8eeba53e2d08597e00 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4148199d-e014-42e5-86ef-931f2553e7d2","kind":"reference","title":"Directive Annex IV: specified cold-metal presses","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-9013f8c77a19a98c1a4d2aba","quote":"9. Persen, met inbegrip van buigmachines, voor koude metaalbewerking, waarbij het materiaal met de hand wordt toegevoerd en/of afgevoerd en de beweegbare werktuigen een slaglengte kunnen hebben van meer dan 6 mm en een snelheid van meer dan 30 mm/s."},{"id":"e2","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-26ead602469a1923ba8f064a","quote":"Richtlijn 2006/42/EG wordt met ingang van ►C1 20 januari 2027 ◄ ingetrokken."},{"id":"e3","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-134b4650c569fd5d76d35979","quote":"Rectificatie, PB L 169, 4.7.2023, blz. 35 ((EU) 2023/1230)"},{"id":"e4","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a06daab11490f2b92f419673","quote":"Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ ."},{"id":"e5","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-bd60525390b43d8906f5cfe8","quote":"De lidstaten belemmeren niet dat producten die vóór ►C1 20 januari 2027 ◄ overeenkomstig Richtlijn 2006/42/EG in de handel zijn gebracht, op de markt worden aangeboden."}],"actor":{"text":"Manufacturer assessing the Annex IV machinery category","evidenceIds":["e1"]},"action":{"text":"Identify presses, including bending machines, for cold metalworking with manual loading and/or unloading, whose movable working parts can have a travel exceeding 6 mm and a speed exceeding 30 mm/s, as the listed Annex IV category (point 9).","evidenceIds":["e1"]},"timing":[{"text":"Last day: 19 January 2027. Regulation (EU) 2023/1230 repeals Directive 2006/42/EC with effect from 20 January 2027 (Article 51(2); date as corrected by corrigendum C1, OJ L 169, 4.7.2023, p. 35).","evidenceIds":["e2","e3"]},{"text":"From 20 January 2027 Regulation (EU) 2023/1230 applies (Article 54, second paragraph; certain articles apply from earlier dates).","evidenceIds":["e4"]},{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e5"]}],"quantities":[{"text":"The movable working parts can have a travel of more than 6 mm and a speed of more than 30 mm/s; both conditions apply and refer to what the tools can reach, not to a particular setting.","evidenceIds":["e1"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","Manufacturer product obligations; check Belgian implementation and machinery regulation transition. No executable rule.","LR5 improvement 2026-12-26: the action and quantity now follow the wording of Annex IV, point 9: the 6 mm travel and 30 mm/s speed are values the movable tools can have, both exceeded.","LR5 improvement 2026-12-26: added the end of application of Directive 2006/42/EC (last day 19 January 2027; Regulation (EU) 2023/1230, Article 51(2), date as corrected by corrigendum C1), the general application of the Regulation from 20 January 2027 (Article 54) and the transitional rule of Article 52(1), quoted from the archived Dutch consolidated text of the Regulation. The corresponding requirement of the Regulation is not stated in this record."],"legalValidity":{"applicationUntil":{"status":"KNOWN","value":"2027-01-20","evidenceIds":["e2","e3"],"note":"Exclusive; the last day is 19 January 2027. Regulation (EU) 2023/1230, Article 51(2), repeals the Directive with effect from 20 January 2027, the date as corrected by corrigendum C1."},"transitional":[{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e5"]}],"verifiedOn":"2026-12-26"}}
```

## lk-4250f5ad-0a7d-4c64-85ae-fd11e4ff0ae2

- inputSha256: `7317ac282c635e4f0081c57860deb088e71884c72b0d38aaa14673201ad67194`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-a431b80d0c0a20805d0e8622 (context), eu-machinery-directive-2006-42/p-71d07508087de5c8675431d7 (cited), eu-machinery-directive-2006-42/p-a8cf2320dd6bf00fd05b0266 (cited), eu-machinery-directive-2006-42/p-8eac84e920379f74701b5735 (context), eu-machinery-regulation-2023-1230/p-58f086783b2cfe1429105f78 (context), eu-machinery-regulation-2023-1230/p-26ead602469a1923ba8f064a (cited), eu-machinery-regulation-2023-1230/p-bd60525390b43d8906f5cfe8 (cited), eu-machinery-regulation-2023-1230/p-db41a88cfdc049dcde96a703 (context), eu-machinery-regulation-2023-1230/p-134b4650c569fd5d76d35979 (cited), eu-machinery-regulation-2023-1230/p-909fa74a6da28427fa26b1fa (context), eu-machinery-regulation-2023-1230/p-ab77056e3d31317fb839b4f1 (context), eu-machinery-regulation-2023-1230/p-a06daab11490f2b92f419673 (cited), eu-machinery-regulation-2023-1230/p-675aef8eeba53e2d08597e00 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4250f5ad-0a7d-4c64-85ae-fd11e4ff0ae2","kind":"threshold","title":"Directive: C-weighted peak sound emission pressure reporting","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-71d07508087de5c8675431d7","quote":"de maximale waarde van de C-gewogen momentane geluidsemissiedruk op de werkplekken, wanneer deze meer dan 63 Pa bedraagt (130 dB ten opzichte van 20 μPa),"},{"id":"e2","sourceId":"eu-machinery-directive-2006-42","passageId":"p-a8cf2320dd6bf00fd05b0266","quote":"Als specifieke richtlijnen van de Gemeenschap andere voorschriften geven voor het meten van het geluidsdruk- of geluidsvermogenniveau, moeten deze richtlijnen worden toegepast en zijn de desbetreffende bepalingen van dit punt niet van toepassing;"},{"id":"e3","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-26ead602469a1923ba8f064a","quote":"Richtlijn 2006/42/EG wordt met ingang van ►C1 20 januari 2027 ◄ ingetrokken."},{"id":"e4","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-134b4650c569fd5d76d35979","quote":"Rectificatie, PB L 169, 4.7.2023, blz. 35 ((EU) 2023/1230)"},{"id":"e5","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a06daab11490f2b92f419673","quote":"Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ ."},{"id":"e6","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-bd60525390b43d8906f5cfe8","quote":"De lidstaten belemmeren niet dat producten die vóór ►C1 20 januari 2027 ◄ overeenkomstig Richtlijn 2006/42/EG in de handel zijn gebracht, op de markt worden aangeboden."}],"actor":{"text":"Manufacturer or authorised representative within the scope of the cited machinery directive provision","evidenceIds":["e1"]},"action":{"text":"State maximum C-weighted instantaneous emission sound pressure at workplaces when it exceeds 63 Pa (130 dB relative to 20 μPa).","evidenceIds":["e1"]},"conditions":[{"text":"Value exceeds reporting threshold.","evidenceIds":["e1"]}],"exceptions":[{"text":"Where specific Community directives lay down other requirements for measuring the sound pressure level or the sound power level, those directives apply and the corresponding provisions of point 1.7.4.2(u) do not (last paragraph of point (u)). This displaces the measurement provisions, not the duty to state the value.","evidenceIds":["e2"]}],"timing":[{"text":"Last day: 19 January 2027. Regulation (EU) 2023/1230 repeals Directive 2006/42/EC with effect from 20 January 2027 (Article 51(2); date as corrected by corrigendum C1, OJ L 169, 4.7.2023, p. 35).","evidenceIds":["e3","e4"]},{"text":"From 20 January 2027 Regulation (EU) 2023/1230 applies (Article 54, second paragraph; certain articles apply from earlier dates).","evidenceIds":["e5"]},{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e6"]}],"quantities":[{"text":"More than 63 Pa (130 dB relative to 20 μPa); emission reporting threshold, not worker exposure limit.","evidenceIds":["e1"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","Directive 2006/42/EC must be read with applicable national transposition and transition to Regulation (EU) 2023/1230. Manufacturer design and documentation duties are not automatically site employer duties. No executable rule.","LR5 improvement 2026-12-26: added the last paragraph of point 1.7.4.2(u) (specific Community directives on measuring sound levels displace the measurement provisions of point (u)). Not stated here: under Annex I, point 1.7.4.3, sales literature describing the performance characteristics of the machinery must contain the same information on emissions as the instructions.","LR5 improvement 2026-12-26: added the end of application of Directive 2006/42/EC (last day 19 January 2027; Regulation (EU) 2023/1230, Article 51(2), date as corrected by corrigendum C1), the general application of the Regulation from 20 January 2027 (Article 54) and the transitional rule of Article 52(1), quoted from the archived Dutch consolidated text of the Regulation. The corresponding requirement of the Regulation is not stated in this record."],"legalValidity":{"applicationUntil":{"status":"KNOWN","value":"2027-01-20","evidenceIds":["e3","e4"],"note":"Exclusive; the last day is 19 January 2027. Regulation (EU) 2023/1230, Article 51(2), repeals the Directive with effect from 20 January 2027, the date as corrected by corrigendum C1."},"transitional":[{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e6"]}],"verifiedOn":"2026-12-26"}}
```

## lk-620aff2c-ff0e-48a6-bae6-846909bee75e

- inputSha256: `3eba041b50cfcca18a854b515692a304cc689996e8a179cd85682a3111a9466c`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-a431b80d0c0a20805d0e8622 (context), eu-machinery-directive-2006-42/p-71d07508087de5c8675431d7 (cited), eu-machinery-directive-2006-42/p-a8cf2320dd6bf00fd05b0266 (context), eu-machinery-regulation-2023-1230/p-58f086783b2cfe1429105f78 (context), eu-machinery-regulation-2023-1230/p-26ead602469a1923ba8f064a (cited), eu-machinery-regulation-2023-1230/p-bd60525390b43d8906f5cfe8 (cited), eu-machinery-regulation-2023-1230/p-db41a88cfdc049dcde96a703 (context), eu-machinery-regulation-2023-1230/p-134b4650c569fd5d76d35979 (cited), eu-machinery-regulation-2023-1230/p-909fa74a6da28427fa26b1fa (context), eu-machinery-regulation-2023-1230/p-ab77056e3d31317fb839b4f1 (context), eu-machinery-regulation-2023-1230/p-a06daab11490f2b92f419673 (cited), eu-machinery-regulation-2023-1230/p-675aef8eeba53e2d08597e00 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-620aff2c-ff0e-48a6-bae6-846909bee75e","kind":"obligation","title":"Machinery Directive instructions: description of user adjustment and maintenance operations and preventive measures (Annex I, point 1.7.4.2(r))","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-71d07508087de5c8675431d7","quote":"de beschrijving van de afstellings- en onderhoudswerkzaamheden die de gebruiker moet verrichten alsook de in acht te nemen voorkomingsmaatregelen;"},{"id":"e2","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-26ead602469a1923ba8f064a","quote":"Richtlijn 2006/42/EG wordt met ingang van ►C1 20 januari 2027 ◄ ingetrokken."},{"id":"e3","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-134b4650c569fd5d76d35979","quote":"Rectificatie, PB L 169, 4.7.2023, blz. 35 ((EU) 2023/1230)"},{"id":"e4","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a06daab11490f2b92f419673","quote":"Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ ."},{"id":"e5","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-bd60525390b43d8906f5cfe8","quote":"De lidstaten belemmeren niet dat producten die vóór ►C1 20 januari 2027 ◄ overeenkomstig Richtlijn 2006/42/EG in de handel zijn gebracht, op de markt worden aangeboden."}],"actor":{"text":"Manufacturer responsible for machinery instructions.","evidenceIds":["e1"]},"action":{"text":"Include in the instructions a description of the adjustment and maintenance operations that the user must carry out and of the preventive measures to be observed.","evidenceIds":["e1"]},"timing":[{"text":"Last day: 19 January 2027. Regulation (EU) 2023/1230 repeals Directive 2006/42/EC with effect from 20 January 2027 (Article 51(2); date as corrected by corrigendum C1, OJ L 169, 4.7.2023, p. 35).","evidenceIds":["e2","e3"]},{"text":"From 20 January 2027 Regulation (EU) 2023/1230 applies (Article 54, second paragraph; certain articles apply from earlier dates).","evidenceIds":["e4"]},{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e5"]}],"limitations":["LR5 improvement 2026-12-26: created by splitting lk-1c3ba560-9811-4adf-95ee-117bf4c507fa by item of Annex I, point 1.7.4.2.","Research proposition from an archived passage; empty exceptions do not establish that none exist. Verify the surrounding provisions of Annex I, point 1.7.4, scope and role before use.","Directive product information obligation of the manufacturer; the Belgian transposition is not archived and was not read. A duty of the manufacturer is not by itself an inspection duty of an employer. Research proposition, not an executable compliance rule.","Related record on the corresponding item of Regulation (EU) 2023/1230: lk-cc861f4f-2ae9-48c4-96b4-04cd1ba1b037.","LR5 improvement 2026-12-26: added the end of application of Directive 2006/42/EC (last day 19 January 2027; Regulation (EU) 2023/1230, Article 51(2), date as corrected by corrigendum C1), the general application of the Regulation from 20 January 2027 (Article 54) and the transitional rule of Article 52(1), quoted from the archived Dutch consolidated text of the Regulation. The corresponding requirement of the Regulation is not stated in this record."],"relationships":[{"type":"SPLIT_FROM","target":"lk-1c3ba560-9811-4adf-95ee-117bf4c507fa","evidenceIds":["e1"],"note":"Atomic successor: Annex I, point 1.7.4.2(r)."}],"legalValidity":{"applicationUntil":{"status":"KNOWN","value":"2027-01-20","evidenceIds":["e2","e3"],"note":"Exclusive; the last day is 19 January 2027. Regulation (EU) 2023/1230, Article 51(2), repeals the Directive with effect from 20 January 2027, the date as corrected by corrigendum C1."},"transitional":[{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e5"]}],"verifiedOn":"2026-12-26"}}
```

## lk-71df37ec-c79f-4c95-b9e3-c92a4ada452b

- inputSha256: `6044250df8a36a5bb899ba081ab26049997a07787bdba8c4e2d5f3b052a39f5b`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-a431b80d0c0a20805d0e8622 (context), eu-machinery-directive-2006-42/p-71d07508087de5c8675431d7 (cited), eu-machinery-directive-2006-42/p-a8cf2320dd6bf00fd05b0266 (context), eu-machinery-regulation-2023-1230/p-58f086783b2cfe1429105f78 (context), eu-machinery-regulation-2023-1230/p-26ead602469a1923ba8f064a (cited), eu-machinery-regulation-2023-1230/p-bd60525390b43d8906f5cfe8 (cited), eu-machinery-regulation-2023-1230/p-db41a88cfdc049dcde96a703 (context), eu-machinery-regulation-2023-1230/p-134b4650c569fd5d76d35979 (cited), eu-machinery-regulation-2023-1230/p-909fa74a6da28427fa26b1fa (context), eu-machinery-regulation-2023-1230/p-ab77056e3d31317fb839b4f1 (context), eu-machinery-regulation-2023-1230/p-a06daab11490f2b92f419673 (cited), eu-machinery-regulation-2023-1230/p-675aef8eeba53e2d08597e00 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-71df37ec-c79f-4c95-b9e3-c92a4ada452b","kind":"obligation","title":"Machinery Directive instructions: safe adjustment and maintenance instructions including protective measures (Annex I, point 1.7.4.2(s))","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-71d07508087de5c8675431d7","quote":"instructies met het oog op een veilig afstellen en onderhoud, met inbegrip van de daarbij te nemen beschermingsmaatregelen;"},{"id":"e2","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-26ead602469a1923ba8f064a","quote":"Richtlijn 2006/42/EG wordt met ingang van ►C1 20 januari 2027 ◄ ingetrokken."},{"id":"e3","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-134b4650c569fd5d76d35979","quote":"Rectificatie, PB L 169, 4.7.2023, blz. 35 ((EU) 2023/1230)"},{"id":"e4","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a06daab11490f2b92f419673","quote":"Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ ."},{"id":"e5","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-bd60525390b43d8906f5cfe8","quote":"De lidstaten belemmeren niet dat producten die vóór ►C1 20 januari 2027 ◄ overeenkomstig Richtlijn 2006/42/EG in de handel zijn gebracht, op de markt worden aangeboden."}],"actor":{"text":"Manufacturer responsible for machinery instructions.","evidenceIds":["e1"]},"action":{"text":"Include in the instructions directions for safe adjustment and maintenance, including the protective measures to be taken during these operations.","evidenceIds":["e1"]},"timing":[{"text":"Last day: 19 January 2027. Regulation (EU) 2023/1230 repeals Directive 2006/42/EC with effect from 20 January 2027 (Article 51(2); date as corrected by corrigendum C1, OJ L 169, 4.7.2023, p. 35).","evidenceIds":["e2","e3"]},{"text":"From 20 January 2027 Regulation (EU) 2023/1230 applies (Article 54, second paragraph; certain articles apply from earlier dates).","evidenceIds":["e4"]},{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e5"]}],"limitations":["LR5 improvement 2026-12-26: created by splitting lk-1c3ba560-9811-4adf-95ee-117bf4c507fa by item of Annex I, point 1.7.4.2.","Research proposition from an archived passage; empty exceptions do not establish that none exist. Verify the surrounding provisions of Annex I, point 1.7.4, scope and role before use.","Directive product information obligation of the manufacturer; the Belgian transposition is not archived and was not read. A duty of the manufacturer is not by itself an inspection duty of an employer. Research proposition, not an executable compliance rule.","LR5 improvement 2026-12-26: added the end of application of Directive 2006/42/EC (last day 19 January 2027; Regulation (EU) 2023/1230, Article 51(2), date as corrected by corrigendum C1), the general application of the Regulation from 20 January 2027 (Article 54) and the transitional rule of Article 52(1), quoted from the archived Dutch consolidated text of the Regulation. The corresponding requirement of the Regulation is not stated in this record."],"relationships":[{"type":"SPLIT_FROM","target":"lk-1c3ba560-9811-4adf-95ee-117bf4c507fa","evidenceIds":["e1"],"note":"Atomic successor: Annex I, point 1.7.4.2(s)."}],"legalValidity":{"applicationUntil":{"status":"KNOWN","value":"2027-01-20","evidenceIds":["e2","e3"],"note":"Exclusive; the last day is 19 January 2027. Regulation (EU) 2023/1230, Article 51(2), repeals the Directive with effect from 20 January 2027, the date as corrected by corrigendum C1."},"transitional":[{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e5"]}],"verifiedOn":"2026-12-26"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### eu-machinery-directive-2006-42 p-a431b80d0c0a20805d0e8622 (context by lk-1ae9a6bc-1c56-441f-8fcf-e5ca297508ed, lk-1c3ba560-9811-4adf-95ee-117bf4c507fa, lk-4250f5ad-0a7d-4c64-85ae-fd11e4ff0ae2, lk-620aff2c-ff0e-48a6-bae6-846909bee75e, lk-71df37ec-c79f-4c95-b9e3-c92a4ada452b)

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

### eu-machinery-directive-2006-42 p-71d07508087de5c8675431d7 (cited by lk-1ae9a6bc-1c56-441f-8fcf-e5ca297508ed, lk-1c3ba560-9811-4adf-95ee-117bf4c507fa, lk-4250f5ad-0a7d-4c64-85ae-fd11e4ff0ae2, lk-620aff2c-ff0e-48a6-bae6-846909bee75e, lk-71df37ec-c79f-4c95-b9e3-c92a4ada452b)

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

### eu-machinery-directive-2006-42 p-a8cf2320dd6bf00fd05b0266 (cited by lk-1ae9a6bc-1c56-441f-8fcf-e5ca297508ed, lk-1c3ba560-9811-4adf-95ee-117bf4c507fa, lk-4250f5ad-0a7d-4c64-85ae-fd11e4ff0ae2, lk-620aff2c-ff0e-48a6-bae6-846909bee75e, lk-71df37ec-c79f-4c95-b9e3-c92a4ada452b)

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

### eu-machinery-directive-2006-42 p-8eac84e920379f74701b5735 (context by lk-1ae9a6bc-1c56-441f-8fcf-e5ca297508ed, lk-4250f5ad-0a7d-4c64-85ae-fd11e4ff0ae2)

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

### eu-machinery-regulation-2023-1230 p-58f086783b2cfe1429105f78 (context by lk-1ae9a6bc-1c56-441f-8fcf-e5ca297508ed, lk-21b93f65-7073-4f69-a052-f746e9b33a11, lk-33d7b75e-70b4-4d4a-a37d-d1bbad259c77, lk-3ae14b2d-6154-4f3e-af0b-9db0d23fcb2f, lk-3f31831b-fd93-4a46-9056-577177f56dbb, lk-3f8602f0-b49e-470f-81be-25d5a076e2db, lk-407cd7be-6c77-43fa-9236-dd635e59e8a7, lk-4148199d-e014-42e5-86ef-931f2553e7d2, lk-4250f5ad-0a7d-4c64-85ae-fd11e4ff0ae2, lk-620aff2c-ff0e-48a6-bae6-846909bee75e, lk-71df37ec-c79f-4c95-b9e3-c92a4ada452b)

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

### eu-machinery-regulation-2023-1230 p-26ead602469a1923ba8f064a (cited by lk-1ae9a6bc-1c56-441f-8fcf-e5ca297508ed, lk-21b93f65-7073-4f69-a052-f746e9b33a11, lk-33d7b75e-70b4-4d4a-a37d-d1bbad259c77, lk-3ae14b2d-6154-4f3e-af0b-9db0d23fcb2f, lk-3f31831b-fd93-4a46-9056-577177f56dbb, lk-3f8602f0-b49e-470f-81be-25d5a076e2db, lk-407cd7be-6c77-43fa-9236-dd635e59e8a7, lk-4148199d-e014-42e5-86ef-931f2553e7d2, lk-4250f5ad-0a7d-4c64-85ae-fd11e4ff0ae2, lk-620aff2c-ff0e-48a6-bae6-846909bee75e, lk-71df37ec-c79f-4c95-b9e3-c92a4ada452b)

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

### eu-machinery-regulation-2023-1230 p-bd60525390b43d8906f5cfe8 (cited by lk-1ae9a6bc-1c56-441f-8fcf-e5ca297508ed, lk-21b93f65-7073-4f69-a052-f746e9b33a11, lk-33d7b75e-70b4-4d4a-a37d-d1bbad259c77, lk-3ae14b2d-6154-4f3e-af0b-9db0d23fcb2f, lk-3f31831b-fd93-4a46-9056-577177f56dbb, lk-3f8602f0-b49e-470f-81be-25d5a076e2db, lk-407cd7be-6c77-43fa-9236-dd635e59e8a7, lk-4148199d-e014-42e5-86ef-931f2553e7d2, lk-4250f5ad-0a7d-4c64-85ae-fd11e4ff0ae2, lk-620aff2c-ff0e-48a6-bae6-846909bee75e, lk-71df37ec-c79f-4c95-b9e3-c92a4ada452b)

```text
Artikel 52
Overgangsbepalingen
1.
De lidstaten belemmeren niet dat producten die vóór ►C1 20 januari 2027 ◄ overeenkomstig Richtlijn 2006/42/EG in de handel zijn gebracht, op de markt worden aangeboden. Hoofdstuk VI van deze verordening is echter met ingang van ►C1 19 juli 2023 ◄ in plaats van artikel 11 van Richtlijn 2006/42/EG van overeenkomstige toepassing op dergelijke producten, met inbegrip van producten waarvoor al een procedure overeenkomstig dat artikel is ingeleid.
2.
Certificaten van EG-typeonderzoek en goedkeuringsbesluiten die overeenkomstig artikel 12 van Richtlijn 2006/42/EG zijn afgegeven, blijven geldig totdat zij verstrijken.
```

### eu-machinery-regulation-2023-1230 p-db41a88cfdc049dcde96a703 (context by lk-1ae9a6bc-1c56-441f-8fcf-e5ca297508ed, lk-21b93f65-7073-4f69-a052-f746e9b33a11, lk-33d7b75e-70b4-4d4a-a37d-d1bbad259c77, lk-3ae14b2d-6154-4f3e-af0b-9db0d23fcb2f, lk-3f31831b-fd93-4a46-9056-577177f56dbb, lk-3f8602f0-b49e-470f-81be-25d5a076e2db, lk-407cd7be-6c77-43fa-9236-dd635e59e8a7, lk-4148199d-e014-42e5-86ef-931f2553e7d2, lk-4250f5ad-0a7d-4c64-85ae-fd11e4ff0ae2, lk-620aff2c-ff0e-48a6-bae6-846909bee75e, lk-71df37ec-c79f-4c95-b9e3-c92a4ada452b)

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

### eu-machinery-regulation-2023-1230 p-134b4650c569fd5d76d35979 (cited by lk-1ae9a6bc-1c56-441f-8fcf-e5ca297508ed, lk-21b93f65-7073-4f69-a052-f746e9b33a11, lk-33d7b75e-70b4-4d4a-a37d-d1bbad259c77, lk-3ae14b2d-6154-4f3e-af0b-9db0d23fcb2f, lk-3f31831b-fd93-4a46-9056-577177f56dbb, lk-3f8602f0-b49e-470f-81be-25d5a076e2db, lk-407cd7be-6c77-43fa-9236-dd635e59e8a7, lk-4148199d-e014-42e5-86ef-931f2553e7d2, lk-4250f5ad-0a7d-4c64-85ae-fd11e4ff0ae2, lk-620aff2c-ff0e-48a6-bae6-846909bee75e, lk-71df37ec-c79f-4c95-b9e3-c92a4ada452b)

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

### eu-machinery-regulation-2023-1230 p-909fa74a6da28427fa26b1fa (context by lk-1ae9a6bc-1c56-441f-8fcf-e5ca297508ed, lk-21b93f65-7073-4f69-a052-f746e9b33a11, lk-33d7b75e-70b4-4d4a-a37d-d1bbad259c77, lk-3ae14b2d-6154-4f3e-af0b-9db0d23fcb2f, lk-3f31831b-fd93-4a46-9056-577177f56dbb, lk-3f8602f0-b49e-470f-81be-25d5a076e2db, lk-407cd7be-6c77-43fa-9236-dd635e59e8a7, lk-4148199d-e014-42e5-86ef-931f2553e7d2, lk-4250f5ad-0a7d-4c64-85ae-fd11e4ff0ae2, lk-620aff2c-ff0e-48a6-bae6-846909bee75e, lk-71df37ec-c79f-4c95-b9e3-c92a4ada452b)

```text
Artikel 1
Onderwerp
In deze verordening worden gezondheids- en veiligheidseisen vastgesteld voor het ontwerp en de bouw van machines, verwante producten en niet voltooide machines opdat deze op de markt kunnen worden aangeboden en in bedrijf kunnen worden gesteld, terwijl tegelijkertijd een hoog niveau van bescherming van de gezondheid en veiligheid van personen, met name consumenten en professionele gebruikers, en indien passend huisdieren en eigendommen, alsook in voorkomend geval van het milieu wordt gewaarborgd. In deze verordening worden ook voorschriften vastgesteld voor het vrije verkeer van producten die binnen het toepassingsgebied van deze verordening vallen, in de Unie.
```

### eu-machinery-regulation-2023-1230 p-ab77056e3d31317fb839b4f1 (context by lk-1ae9a6bc-1c56-441f-8fcf-e5ca297508ed, lk-21b93f65-7073-4f69-a052-f746e9b33a11, lk-33d7b75e-70b4-4d4a-a37d-d1bbad259c77, lk-3ae14b2d-6154-4f3e-af0b-9db0d23fcb2f, lk-3f31831b-fd93-4a46-9056-577177f56dbb, lk-3f8602f0-b49e-470f-81be-25d5a076e2db, lk-407cd7be-6c77-43fa-9236-dd635e59e8a7, lk-4148199d-e014-42e5-86ef-931f2553e7d2, lk-4250f5ad-0a7d-4c64-85ae-fd11e4ff0ae2, lk-620aff2c-ff0e-48a6-bae6-846909bee75e, lk-71df37ec-c79f-4c95-b9e3-c92a4ada452b)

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

### eu-machinery-regulation-2023-1230 p-a06daab11490f2b92f419673 (cited by lk-1ae9a6bc-1c56-441f-8fcf-e5ca297508ed, lk-21b93f65-7073-4f69-a052-f746e9b33a11, lk-33d7b75e-70b4-4d4a-a37d-d1bbad259c77, lk-3ae14b2d-6154-4f3e-af0b-9db0d23fcb2f, lk-3f31831b-fd93-4a46-9056-577177f56dbb, lk-3f8602f0-b49e-470f-81be-25d5a076e2db, lk-407cd7be-6c77-43fa-9236-dd635e59e8a7, lk-4148199d-e014-42e5-86ef-931f2553e7d2, lk-4250f5ad-0a7d-4c64-85ae-fd11e4ff0ae2, lk-620aff2c-ff0e-48a6-bae6-846909bee75e, lk-71df37ec-c79f-4c95-b9e3-c92a4ada452b)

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

### eu-machinery-regulation-2023-1230 p-675aef8eeba53e2d08597e00 (context by lk-1ae9a6bc-1c56-441f-8fcf-e5ca297508ed, lk-21b93f65-7073-4f69-a052-f746e9b33a11, lk-33d7b75e-70b4-4d4a-a37d-d1bbad259c77, lk-3ae14b2d-6154-4f3e-af0b-9db0d23fcb2f, lk-3f31831b-fd93-4a46-9056-577177f56dbb, lk-3f8602f0-b49e-470f-81be-25d5a076e2db, lk-407cd7be-6c77-43fa-9236-dd635e59e8a7, lk-4148199d-e014-42e5-86ef-931f2553e7d2, lk-4250f5ad-0a7d-4c64-85ae-fd11e4ff0ae2, lk-620aff2c-ff0e-48a6-bae6-846909bee75e, lk-71df37ec-c79f-4c95-b9e3-c92a4ada452b)

```text
artikel 50, lid 1, met ingang van ►C1 20 oktober 2026 ◄ ;
c)
```

### eu-machinery-directive-2006-42 p-59ebe0960a9fea20794eae1d (context by lk-21b93f65-7073-4f69-a052-f746e9b33a11)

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

### eu-machinery-directive-2006-42 p-83c5b0a4c03a06713f95fa78 (cited by lk-21b93f65-7073-4f69-a052-f746e9b33a11)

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

### eu-machinery-directive-2006-42 p-de3a838ede2dd2c1c4bacbc3 (context by lk-21b93f65-7073-4f69-a052-f746e9b33a11)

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

### eu-machinery-directive-2006-42 p-9898ac6a79d5f076470ac7ac (context by lk-33d7b75e-70b4-4d4a-a37d-d1bbad259c77)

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

### eu-machinery-directive-2006-42 p-30cec0516e9f0e7000be71c8 (cited by lk-33d7b75e-70b4-4d4a-a37d-d1bbad259c77)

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

### eu-machinery-directive-2006-42 p-b22e0002183a0e61222d75ab (context by lk-33d7b75e-70b4-4d4a-a37d-d1bbad259c77)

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

### eu-machinery-directive-2006-42 p-7a4cb4eabc0aa291ee667153 (cited by lk-3ae14b2d-6154-4f3e-af0b-9db0d23fcb2f, lk-3f8602f0-b49e-470f-81be-25d5a076e2db, lk-407cd7be-6c77-43fa-9236-dd635e59e8a7)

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

### eu-machinery-directive-2006-42 p-2c9f989af39c0eb51f4086e8 (cited by lk-3ae14b2d-6154-4f3e-af0b-9db0d23fcb2f, lk-3f8602f0-b49e-470f-81be-25d5a076e2db, lk-407cd7be-6c77-43fa-9236-dd635e59e8a7)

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

### eu-machinery-directive-2006-42 p-e8ac18cd8d1f0ca68022d498 (context by lk-3ae14b2d-6154-4f3e-af0b-9db0d23fcb2f, lk-407cd7be-6c77-43fa-9236-dd635e59e8a7)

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

### eu-machinery-directive-2006-42 p-dfc80625046962c41dee26b0 (context by lk-3ae14b2d-6154-4f3e-af0b-9db0d23fcb2f)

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

### eu-machinery-directive-2006-42 p-3a09de13039dee41d7ffe552 (cited by lk-3ae14b2d-6154-4f3e-af0b-9db0d23fcb2f)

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

### eu-machinery-directive-2006-42 p-d5f0a35611b6aad363fac146 (cited by lk-3ae14b2d-6154-4f3e-af0b-9db0d23fcb2f)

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

### eu-machinery-directive-2006-42 p-03a902515415f41c171e2c06 (context by lk-3ae14b2d-6154-4f3e-af0b-9db0d23fcb2f)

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

### eu-machinery-directive-2006-42 p-08e9d744b30d176880638d72 (context by lk-3f31831b-fd93-4a46-9056-577177f56dbb)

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

### eu-machinery-directive-2006-42 p-f035a7b7ccec3d744a6c5cea (cited by lk-3f31831b-fd93-4a46-9056-577177f56dbb)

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

### eu-machinery-directive-2006-42 p-78ba41d93c7fd1f22faeee60 (context by lk-3f31831b-fd93-4a46-9056-577177f56dbb)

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

### eu-machinery-directive-2006-42 p-bffae9e99e94336ffb6b10ff (context by lk-3f8602f0-b49e-470f-81be-25d5a076e2db)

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

### eu-machinery-directive-2006-42 p-682550577e12b75390a5819a (context by lk-4148199d-e014-42e5-86ef-931f2553e7d2)

```text
identiteit en handtekening van degene die gemachtigd is om namens de fabrikant of diens gemachtigde de verklaring op te stellen.
2. BEWARING
De fabrikant van de machine of diens gemachtigde bewaart de originele EG-verklaring van overeenstemming tot ten minste tien jaar na de laatste fabricagedatum van de machine.
De fabrikant van de niet voltooide machine of diens gemachtigde bewaart de originele EG-inbouwverklaring tot ten minste tien jaar na de laatste fabricagedatum van de niet voltooide machine.
BIJLAGE III
CE-markering
De CE-markering van overeenstemming bestaat uit de letters „CE” in de volgende grafische vorm:
Bij vergroting of verkleining van de CE-markering moeten de verhoudingen van de bovenstaande afbeelding behouden blijven.
De onderdelen van de CE-markering moeten ongeveer dezelfde hoogte hebben, namelijk minimaal 5 mm. Bij machines van geringe grootte mag van deze minimumafmeting worden afgeweken.
De CE-markering moet worden aangebracht in de onmiddellijke nabijheid van de naam van de fabrikant of diens gemachtigde, met gebruikmaking van dezelfde techniek.
Wanneer de volledige kwaliteitsborgingsprocedure als bedoeld in artikel 12, lid 3, onder c), en lid 4, onder b), is toegepast, wordt de CE-markering gevolgd door het identificatienummer van de aangemelde instantie.
BIJLAGE IV
Categorieën machines waarvoor een van de in artikel 12, leden 3 en 4, bedoelde procedures moet worden gevolgd
1. Cirkelzagen (eenbladig en meerbladig), voor de bewerking van hout en materialen met gelijkaardige fysieke eigenschappen of voor de bewerking van vlees en materiaal met gelijkaardige fysieke eigenschappen:
1.1.
zaagmachines waarvan het zaagblad (de zaagbladen) zich tijdens het zagen in een vaste stand bevindt (bevinden), voorzien van een vast tafelblad of vaste werkstukdrager en met manuele toevoer van het werkstuk of met verwijderbare meenemer;
1.2.
zaagmachines waarvan het zaagblad (de zaagbladen) zich tijdens het zagen in een vaste stand bevindt (bevinden), voorzien van een tafelzaagbok of een heen en weer gaande slede die met de hand wordt verplaatst;
1.3.
zaagmachines waarvan het zaagblad (de zaagbladen) zich tijdens het zagen in een vaste stand bevindt (bevinden) en die bij de constructie zijn uitgerust met een geïntegreerde voedingsinrichting voor de te zagen werkstukken, waarbij het materiaal met de hand wordt toegevoerd en/of afgevoerd;
```

### eu-machinery-directive-2006-42 p-9013f8c77a19a98c1a4d2aba (cited by lk-4148199d-e014-42e5-86ef-931f2553e7d2)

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

### eu-machinery-directive-2006-42 p-1f47a1e49fbfe7f2c634a75e (context by lk-4148199d-e014-42e5-86ef-931f2553e7d2)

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

