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
  "seconds": 16.7,
  "detail": "run by the remote factory executor at 9f90ff613325d0b65580415741911d04bd4e3860"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 10.5,
  "detail": "run by the remote factory executor at 9f90ff613325d0b65580415741911d04bd4e3860"
 }
]
```

## lk-01c7e248-7846-4bb4-bf1a-4bc5d16f078b

- inputSha256: `739168ff03f37bcf6de8d5bda3ae3b89878ede2088e8610c70bcb21cb97ead58`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-2cb9fcd940e7ce337e75082a (context), eu-machinery-directive-2006-42/p-dfff77513e205385d2080f6f (cited), eu-machinery-directive-2006-42/p-a431b80d0c0a20805d0e8622 (cited), eu-machinery-directive-2006-42/p-71d07508087de5c8675431d7 (context), eu-machinery-directive-2006-42/p-cf7e10c38af4cbed54665323 (context), eu-machinery-directive-2006-42/p-a0b6022b364b868c51102e32 (cited), eu-machinery-directive-2006-42/p-438178ace560d7657e1cf38e (context), eu-machinery-regulation-2023-1230/p-58f086783b2cfe1429105f78 (context), eu-machinery-regulation-2023-1230/p-26ead602469a1923ba8f064a (cited), eu-machinery-regulation-2023-1230/p-bd60525390b43d8906f5cfe8 (cited), eu-machinery-regulation-2023-1230/p-ab77056e3d31317fb839b4f1 (context), eu-machinery-regulation-2023-1230/p-a06daab11490f2b92f419673 (cited), eu-machinery-regulation-2023-1230/p-675aef8eeba53e2d08597e00 (context), eu-machinery-regulation-2023-1230/p-db41a88cfdc049dcde96a703 (context), eu-machinery-regulation-2023-1230/p-134b4650c569fd5d76d35979 (cited), eu-machinery-regulation-2023-1230/p-909fa74a6da28427fa26b1fa (context), eu-machinery-directive-2006-42/p-c5d9aa3c950b8ca397067b2a (context), eu-machinery-directive-2006-42/p-1cca5de0d8dd87bf6fa9d5bb (cited), eu-machinery-directive-2006-42/p-bb8064710bb3c640aaf123ed (context)

```json
{"schemaVersion":"1.2.0","id":"lk-01c7e248-7846-4bb4-bf1a-4bc5d16f078b","kind":"obligation","title":"Machinery instructions: information on residual risks (Directive 2006/42/EC, Annex I, point 1.7.4.2(l))","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-dfff77513e205385d2080f6f","quote":"Iedere gebruiksaanwijzing moet, in voorkomend geval, ten minste de volgende informatie bevatten:"},{"id":"e2","sourceId":"eu-machinery-directive-2006-42","passageId":"p-a431b80d0c0a20805d0e8622","quote":"informatie over de restrisico's die, ondanks de geïntegreerde veiligheid bij het ontwerp van de machine en de genomen beschermingsmaatregelen en bijkomende voorzieningen, blijven bestaan;"},{"id":"e3","sourceId":"eu-machinery-directive-2006-42","passageId":"p-a0b6022b364b868c51102e32","quote":"De fabrikant of diens gemachtigde moet, alvorens een machine in de handel te brengen en/of in bedrijf te stellen:"},{"id":"e4","sourceId":"eu-machinery-directive-2006-42","passageId":"p-a0b6022b364b868c51102e32","quote":"inzonderheid de noodzakelijke informatie verstrekken, zoals de gebruiksaanwijzing;"},{"id":"e5","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-26ead602469a1923ba8f064a","quote":"Richtlijn 2006/42/EG wordt met ingang van ►C1 20 januari 2027 ◄ ingetrokken."},{"id":"e6","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a06daab11490f2b92f419673","quote":"Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ ."},{"id":"e7","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-bd60525390b43d8906f5cfe8","quote":"De lidstaten belemmeren niet dat producten die vóór ►C1 20 januari 2027 ◄ overeenkomstig Richtlijn 2006/42/EG in de handel zijn gebracht, op de markt worden aangeboden."},{"id":"e8","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-134b4650c569fd5d76d35979","quote":"Rectificatie, PB L 169, 4.7.2023, blz. 35 ((EU) 2023/1230)"},{"id":"e9","sourceId":"eu-machinery-directive-2006-42","passageId":"p-1cca5de0d8dd87bf6fa9d5bb","quote":"Zij passen die bepalingen toe met ingang van 29 december 2009."}],"actor":{"text":"Manufacturer of the machinery or its authorised representative, who must provide the necessary information, such as the instructions, before placing the machinery on the market and/or putting it into service (Article 5(1)(c)).","evidenceIds":["e3","e4"]},"action":{"text":"The instructions must contain information on the residual risks that remain despite the inherently safe design of the machinery and the safeguarding and complementary protective measures adopted.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Where applicable ('in voorkomend geval'), every set of instructions must contain at least ('ten minste') the information listed in Annex I, point 1.7.4.2.","evidenceIds":["e1"]}],"timing":[{"text":"Before the machinery is placed on the market and/or put into service.","evidenceIds":["e3","e4"]},{"text":"Last day: 19 January 2027. Regulation (EU) 2023/1230 repeals Directive 2006/42/EC with effect from 20 January 2027 (Article 51(2); date as corrected by corrigendum C1, OJ L 169, 4.7.2023, p. 35).","evidenceIds":["e5","e8"]},{"text":"From 20 January 2027 Regulation (EU) 2023/1230 applies (Article 54). Its corresponding requirement is not stated in this record.","evidenceIds":["e6"]},{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e7"]}],"limitations":["The Directive is addressed to the Member States; the Belgian transposition is not archived and was not read, so the Belgian wording and applicability stay unknown. Manufacturer documentation duties are not automatically site employer duties.","Source: archived Dutch consolidated text of Directive 2006/42/EC and archived Dutch text of Regulation (EU) 2023/1230 with corrigendum marker C1; amendments not in the archived copies stay unknown. Research proposition, not an executable compliance rule. Empty exceptions do not establish that none exist.","Split on 2026-12-26 from lk-8a9d8bf1-3143-4f02-ae1d-39d0519b6f21: point (l) of Annex I, point 1.7.4.2.","Article 52(1) of Regulation (EU) 2023/1230 covers products placed on the market before 20 January 2027. It does not mention machinery that is first put into service from that day without having been placed on the market, such as machinery made for own use."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-8a9d8bf1-3143-4f02-ae1d-39d0519b6f21","evidenceIds":["e2"],"note":"Atomic successor: Annex I, point 1.7.4.2(l)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-12-29","evidenceIds":["e9"],"note":"Article 26(1): Member States apply the provisions that transpose the Directive from 29 December 2009. The quoted passages of the Directive are original text in the archived consolidation, not marked as amended. The Belgian transposition is not archived, so its own start date is not verified."},"applicationUntil":{"status":"KNOWN","value":"2027-01-20","evidenceIds":["e5","e8"],"note":"Exclusive; the last day is 19 January 2027. Regulation (EU) 2023/1230, Article 51(2), repeals the Directive with effect from 20 January 2027, the date as corrected by corrigendum C1."},"transitional":[{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e7"]}],"verifiedOn":"2026-12-26"}}
```

## lk-1ae9a6bc-1c56-441f-8fcf-e5ca297508ed

- inputSha256: `e35cdb4454d266086d0d8ed1fe0155e111771eb043402e73dd83fabdfbaa6c63`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-a431b80d0c0a20805d0e8622 (context), eu-machinery-directive-2006-42/p-71d07508087de5c8675431d7 (cited), eu-machinery-directive-2006-42/p-a8cf2320dd6bf00fd05b0266 (cited), eu-machinery-directive-2006-42/p-8eac84e920379f74701b5735 (context), eu-machinery-regulation-2023-1230/p-58f086783b2cfe1429105f78 (context), eu-machinery-regulation-2023-1230/p-26ead602469a1923ba8f064a (cited), eu-machinery-regulation-2023-1230/p-bd60525390b43d8906f5cfe8 (cited), eu-machinery-regulation-2023-1230/p-db41a88cfdc049dcde96a703 (context), eu-machinery-regulation-2023-1230/p-134b4650c569fd5d76d35979 (cited), eu-machinery-regulation-2023-1230/p-909fa74a6da28427fa26b1fa (context), eu-machinery-regulation-2023-1230/p-ab77056e3d31317fb839b4f1 (context), eu-machinery-regulation-2023-1230/p-a06daab11490f2b92f419673 (cited), eu-machinery-regulation-2023-1230/p-675aef8eeba53e2d08597e00 (context), eu-machinery-directive-2006-42/p-c5d9aa3c950b8ca397067b2a (context), eu-machinery-directive-2006-42/p-1cca5de0d8dd87bf6fa9d5bb (cited), eu-machinery-directive-2006-42/p-bb8064710bb3c640aaf123ed (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1ae9a6bc-1c56-441f-8fcf-e5ca297508ed","kind":"threshold","title":"Directive: A-weighted sound power reporting","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-71d07508087de5c8675431d7","quote":"het A-gewogen niveau van het door de machine uitgestraalde geluidsvermogen, indien het niveau van de A-gewogen geluidsemissiedruk op de werkplekken hoger is dan 80 dB(A)."},{"id":"e2","sourceId":"eu-machinery-directive-2006-42","passageId":"p-a8cf2320dd6bf00fd05b0266","quote":"Wanneer de machine zeer grote afmetingen heeft, kan de aanduiding van het A-gewogen geluidsvermogen worden vervangen door de aanduiding van de A-gewogen niveaus van de geluidsemissiedruk op gespecificeerde plaatsen rondom de machine."},{"id":"e3","sourceId":"eu-machinery-directive-2006-42","passageId":"p-a8cf2320dd6bf00fd05b0266","quote":"Als specifieke richtlijnen van de Gemeenschap andere voorschriften geven voor het meten van het geluidsdruk- of geluidsvermogenniveau, moeten deze richtlijnen worden toegepast en zijn de desbetreffende bepalingen van dit punt niet van toepassing;"},{"id":"e4","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-26ead602469a1923ba8f064a","quote":"Richtlijn 2006/42/EG wordt met ingang van ►C1 20 januari 2027 ◄ ingetrokken."},{"id":"e5","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-134b4650c569fd5d76d35979","quote":"Rectificatie, PB L 169, 4.7.2023, blz. 35 ((EU) 2023/1230)"},{"id":"e6","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a06daab11490f2b92f419673","quote":"Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ ."},{"id":"e7","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-bd60525390b43d8906f5cfe8","quote":"De lidstaten belemmeren niet dat producten die vóór ►C1 20 januari 2027 ◄ overeenkomstig Richtlijn 2006/42/EG in de handel zijn gebracht, op de markt worden aangeboden."},{"id":"e8","sourceId":"eu-machinery-directive-2006-42","passageId":"p-1cca5de0d8dd87bf6fa9d5bb","quote":"Zij passen die bepalingen toe met ingang van 29 december 2009."}],"actor":{"text":"Manufacturer or authorised representative within the scope of the cited machinery directive provision","evidenceIds":["e1"]},"action":{"text":"Report A-weighted sound power emitted by machinery where A-weighted emission sound pressure at workplaces exceeds 80 dB(A).","evidenceIds":["e1"]},"conditions":[{"text":"Workplace A-weighted emission sound pressure exceeds threshold.","evidenceIds":["e1"]}],"exceptions":[{"text":"For very large machinery, the A-weighted sound power may be replaced by A-weighted emission sound pressure levels at specified positions around the machine.","evidenceIds":["e2"]},{"text":"Where specific Community directives lay down other requirements for measuring the sound pressure level or the sound power level, those directives apply and the corresponding provisions of point 1.7.4.2(u) do not (last paragraph of point (u)). This displaces the measurement provisions, not the duty to state the value.","evidenceIds":["e3"]}],"timing":[{"text":"Last day: 19 January 2027. Regulation (EU) 2023/1230 repeals Directive 2006/42/EC with effect from 20 January 2027 (Article 51(2); date as corrected by corrigendum C1, OJ L 169, 4.7.2023, p. 35).","evidenceIds":["e4","e5"]},{"text":"From 20 January 2027 Regulation (EU) 2023/1230 applies (Article 54, second paragraph; certain articles apply from earlier dates).","evidenceIds":["e6"]},{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e7"]}],"quantities":[{"text":"Above 80 dB(A); emission reporting threshold, not worker exposure limit.","evidenceIds":["e1"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","Directive 2006/42/EC must be read with applicable national transposition and transition to Regulation (EU) 2023/1230. Manufacturer design and documentation duties are not automatically site employer duties. No executable rule.","LR5 improvement 2026-12-26: added the last paragraph of point 1.7.4.2(u) (specific Community directives on measuring sound levels displace the measurement provisions of point (u)). Not stated here: under Annex I, point 1.7.4.3, sales literature describing the performance characteristics of the machinery must contain the same information on emissions as the instructions.","LR5 improvement 2026-12-26: added the end of application of Directive 2006/42/EC (last day 19 January 2027; Regulation (EU) 2023/1230, Article 51(2), date as corrected by corrigendum C1), the general application of the Regulation from 20 January 2027 (Article 54) and the transitional rule of Article 52(1), quoted from the archived Dutch consolidated text of the Regulation. The corresponding requirement of the Regulation is not stated in this record."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-12-29","evidenceIds":["e8"],"note":"Article 26(1): Member States apply the provisions that transpose the Directive from 29 December 2009. The quoted passages of the Directive are original text in the archived consolidation, not marked as amended. The Belgian transposition is not archived, so its own start date is not verified."},"applicationUntil":{"status":"KNOWN","value":"2027-01-20","evidenceIds":["e4","e5"],"note":"Exclusive; the last day is 19 January 2027. Regulation (EU) 2023/1230, Article 51(2), repeals the Directive with effect from 20 January 2027, the date as corrected by corrigendum C1."},"transitional":[{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e7"]}],"verifiedOn":"2026-12-26"}}
```

## lk-21b93f65-7073-4f69-a052-f746e9b33a11

- inputSha256: `36f530d13c6e95e14ae93c00b21153574b5bd5d65860e6cf02c2ca63f92d468f`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-59ebe0960a9fea20794eae1d (context), eu-machinery-directive-2006-42/p-83c5b0a4c03a06713f95fa78 (cited), eu-machinery-directive-2006-42/p-de3a838ede2dd2c1c4bacbc3 (context), eu-machinery-regulation-2023-1230/p-58f086783b2cfe1429105f78 (context), eu-machinery-regulation-2023-1230/p-26ead602469a1923ba8f064a (cited), eu-machinery-regulation-2023-1230/p-bd60525390b43d8906f5cfe8 (cited), eu-machinery-regulation-2023-1230/p-db41a88cfdc049dcde96a703 (context), eu-machinery-regulation-2023-1230/p-134b4650c569fd5d76d35979 (cited), eu-machinery-regulation-2023-1230/p-909fa74a6da28427fa26b1fa (context), eu-machinery-regulation-2023-1230/p-ab77056e3d31317fb839b4f1 (context), eu-machinery-regulation-2023-1230/p-a06daab11490f2b92f419673 (cited), eu-machinery-regulation-2023-1230/p-675aef8eeba53e2d08597e00 (context), eu-machinery-directive-2006-42/p-c5d9aa3c950b8ca397067b2a (context), eu-machinery-directive-2006-42/p-1cca5de0d8dd87bf6fa9d5bb (cited), eu-machinery-directive-2006-42/p-bb8064710bb3c640aaf123ed (context)

```json
{"schemaVersion":"1.2.0","id":"lk-21b93f65-7073-4f69-a052-f746e9b33a11","kind":"threshold","title":"Directive: mobile machinery hand-arm vibration reporting","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-83c5b0a4c03a06713f95fa78","quote":"de totale waarde van de trillingen waaraan het hand-armstelsel wordt blootgesteld, wanneer deze meer dan 2,5 m/s2 bedraagt. Wanneer deze waarde niet meer dan 2,5 m/s2 bedraagt, moet dit worden vermeld;"},{"id":"e2","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-26ead602469a1923ba8f064a","quote":"Richtlijn 2006/42/EG wordt met ingang van ►C1 20 januari 2027 ◄ ingetrokken."},{"id":"e3","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-134b4650c569fd5d76d35979","quote":"Rectificatie, PB L 169, 4.7.2023, blz. 35 ((EU) 2023/1230)"},{"id":"e4","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a06daab11490f2b92f419673","quote":"Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ ."},{"id":"e5","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-bd60525390b43d8906f5cfe8","quote":"De lidstaten belemmeren niet dat producten die vóór ►C1 20 januari 2027 ◄ overeenkomstig Richtlijn 2006/42/EG in de handel zijn gebracht, op de markt worden aangeboden."},{"id":"e6","sourceId":"eu-machinery-directive-2006-42","passageId":"p-1cca5de0d8dd87bf6fa9d5bb","quote":"Zij passen die bepalingen toe met ingang van 29 december 2009."}],"actor":{"text":"Manufacturer preparing mobile machinery instructions.","evidenceIds":["e1"]},"action":{"text":"Report total hand-arm vibration value when above 2.5 m/s² and state when it does not exceed that threshold.","evidenceIds":["e1"]},"timing":[{"text":"Last day: 19 January 2027. Regulation (EU) 2023/1230 repeals Directive 2006/42/EC with effect from 20 January 2027 (Article 51(2); date as corrected by corrigendum C1, OJ L 169, 4.7.2023, p. 35).","evidenceIds":["e2","e3"]},{"text":"From 20 January 2027 Regulation (EU) 2023/1230 applies (Article 54, second paragraph; certain articles apply from earlier dates).","evidenceIds":["e4"]},{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e5"]}],"quantities":[{"text":"2.5 m/s²; machinery emission reporting threshold, not an occupational exposure limit.","evidenceIds":["e1"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","Manufacturer product obligations; check Belgian implementation and machinery regulation transition. No executable rule.","LR5 improvement 2026-12-26: added the end of application of Directive 2006/42/EC (last day 19 January 2027; Regulation (EU) 2023/1230, Article 51(2), date as corrected by corrigendum C1), the general application of the Regulation from 20 January 2027 (Article 54) and the transitional rule of Article 52(1), quoted from the archived Dutch consolidated text of the Regulation. The corresponding requirement of the Regulation is not stated in this record."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-12-29","evidenceIds":["e6"],"note":"Article 26(1): Member States apply the provisions that transpose the Directive from 29 December 2009. The quoted passages of the Directive are original text in the archived consolidation, not marked as amended. The Belgian transposition is not archived, so its own start date is not verified."},"applicationUntil":{"status":"KNOWN","value":"2027-01-20","evidenceIds":["e2","e3"],"note":"Exclusive; the last day is 19 January 2027. Regulation (EU) 2023/1230, Article 51(2), repeals the Directive with effect from 20 January 2027, the date as corrected by corrigendum C1."},"transitional":[{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e5"]}],"verifiedOn":"2026-12-26"}}
```

## lk-3ae14b2d-6154-4f3e-af0b-9db0d23fcb2f

- inputSha256: `7c337179d38de7f0f66ab424c5726071316309ecee54c9f260a996b218c6b692`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-7a4cb4eabc0aa291ee667153 (context), eu-machinery-directive-2006-42/p-2c9f989af39c0eb51f4086e8 (cited), eu-machinery-directive-2006-42/p-e8ac18cd8d1f0ca68022d498 (context), eu-machinery-directive-2006-42/p-dfc80625046962c41dee26b0 (context), eu-machinery-directive-2006-42/p-3a09de13039dee41d7ffe552 (cited), eu-machinery-directive-2006-42/p-d5f0a35611b6aad363fac146 (cited), eu-machinery-directive-2006-42/p-03a902515415f41c171e2c06 (context), eu-machinery-regulation-2023-1230/p-58f086783b2cfe1429105f78 (context), eu-machinery-regulation-2023-1230/p-26ead602469a1923ba8f064a (cited), eu-machinery-regulation-2023-1230/p-bd60525390b43d8906f5cfe8 (cited), eu-machinery-regulation-2023-1230/p-db41a88cfdc049dcde96a703 (context), eu-machinery-regulation-2023-1230/p-134b4650c569fd5d76d35979 (cited), eu-machinery-regulation-2023-1230/p-909fa74a6da28427fa26b1fa (context), eu-machinery-regulation-2023-1230/p-ab77056e3d31317fb839b4f1 (context), eu-machinery-regulation-2023-1230/p-a06daab11490f2b92f419673 (cited), eu-machinery-regulation-2023-1230/p-675aef8eeba53e2d08597e00 (context), eu-machinery-directive-2006-42/p-17ee87b7c08941e625916232 (cited), eu-machinery-directive-2006-42/p-bf931c351657fab9e6221589 (context), eu-machinery-directive-2006-42/p-c5d9aa3c950b8ca397067b2a (context), eu-machinery-directive-2006-42/p-1cca5de0d8dd87bf6fa9d5bb (cited), eu-machinery-directive-2006-42/p-bb8064710bb3c640aaf123ed (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3ae14b2d-6154-4f3e-af0b-9db0d23fcb2f","kind":"obligation","title":"Directive: rollover protection","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-2c9f989af39c0eb51f4086e8","quote":"Wanneer bij een machine met eigen aandrijving, met daarop een bestuurder, bediener(s) of andere persoon of personen, gevaar voor omvallen of kantelen bestaat, moet de machine van een passende beschermingsstructuur zijn voorzien, tenzij daardoor een groter risico ontstaat."},{"id":"e2","sourceId":"eu-machinery-directive-2006-42","passageId":"p-3a09de13039dee41d7ffe552","quote":"Deze richtlijn is niet van toepassing op:"},{"id":"e3","sourceId":"eu-machinery-directive-2006-42","passageId":"p-d5f0a35611b6aad363fac146","quote":"landbouw- en bosbouwtrekkers, met uitzondering van uitrustingsstukken die op deze voertuigen zijn aangebracht,"},{"id":"e4","sourceId":"eu-machinery-directive-2006-42","passageId":"p-d5f0a35611b6aad363fac146","quote":"motorvoertuigen en hun aanhangwagens die vallen onder Richtlijn 70/156/EEG van de Raad van 6 februari 1970 inzake de onderlinge aanpassing van de wetgevingen van de lidstaten betreffende de goedkeuring van motorvoertuigen en aanhangwagens daarvan ( 1 ), met uitzondering van machines die op deze voertuigen zijn aangebracht,"},{"id":"e5","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-26ead602469a1923ba8f064a","quote":"Richtlijn 2006/42/EG wordt met ingang van ►C1 20 januari 2027 ◄ ingetrokken."},{"id":"e6","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-134b4650c569fd5d76d35979","quote":"Rectificatie, PB L 169, 4.7.2023, blz. 35 ((EU) 2023/1230)"},{"id":"e7","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a06daab11490f2b92f419673","quote":"Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ ."},{"id":"e8","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-bd60525390b43d8906f5cfe8","quote":"De lidstaten belemmeren niet dat producten die vóór ►C1 20 januari 2027 ◄ overeenkomstig Richtlijn 2006/42/EG in de handel zijn gebracht, op de markt worden aangeboden."},{"id":"e9","sourceId":"eu-machinery-directive-2006-42","passageId":"p-17ee87b7c08941e625916232","quote":"02006L0042 — NL — 30.05.2026 — 006.001"},{"id":"e10","sourceId":"eu-machinery-directive-2006-42","passageId":"p-1cca5de0d8dd87bf6fa9d5bb","quote":"Zij passen die bepalingen toe met ingang van 29 december 2009."}],"actor":{"text":"Manufacturer of self-propelled machinery carrying persons.","evidenceIds":["e1"]},"action":{"text":"Provide suitable rollover protection where a tipping or overturning risk exists unless it creates greater risk.","evidenceIds":["e1"]},"exceptions":[{"text":"Outside the Directive (Article 1(2)(e)): among other means of transport, agricultural and forestry tractors (except equipment mounted on them) and motor vehicles and their trailers covered by Directive 70/156/EEC (except machinery mounted on them). The full list of Article 1(2) is not restated here.","evidenceIds":["e2","e3","e4"]}],"timing":[{"text":"Last day: 19 January 2027. Regulation (EU) 2023/1230 repeals Directive 2006/42/EC with effect from 20 January 2027 (Article 51(2); date as corrected by corrigendum C1, OJ L 169, 4.7.2023, p. 35).","evidenceIds":["e5","e6"]},{"text":"From 20 January 2027 Regulation (EU) 2023/1230 applies (Article 54, second paragraph; certain articles apply from earlier dates).","evidenceIds":["e7"]},{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e8"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","Manufacturer product obligations; check Belgian implementation and machinery regulation transition. No executable rule.","LR5 improvement 2026-12-26: added the Article 1(2)(e) exclusions of agricultural and forestry tractors and type-approved motor vehicles from the scope of the Directive.","LR5 improvement 2026-12-26: added the end of application of Directive 2006/42/EC (last day 19 January 2027; Regulation (EU) 2023/1230, Article 51(2), date as corrected by corrigendum C1), the general application of the Regulation from 20 January 2027 (Article 54) and the transitional rule of Article 52(1), quoted from the archived Dutch consolidated text of the Regulation. The corresponding requirement of the Regulation is not stated in this record."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-05-30","evidenceIds":["e9","e10"],"note":"Date of the archived EUR-Lex consolidation of Directive 2006/42/EC, so the full wording applies from this day at the latest. The duty to fit a protective structure is original text of the Directive, which Member States apply from 29 December 2009 (Article 26(1)). The exclusion of agricultural and forestry tractors is marked M3: Regulation (EU) No 167/2013 replaced the earlier wording. That Regulation, with its application date, is not archived, so the record is dated by its latest part. The Belgian transposition is not archived, so its own start date is not verified."},"applicationUntil":{"status":"KNOWN","value":"2027-01-20","evidenceIds":["e5","e6"],"note":"Exclusive; the last day is 19 January 2027. Regulation (EU) 2023/1230, Article 51(2), repeals the Directive with effect from 20 January 2027, the date as corrected by corrigendum C1."},"transitional":[{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e8"]}],"verifiedOn":"2026-12-26"}}
```

## lk-3f31831b-fd93-4a46-9056-577177f56dbb

- inputSha256: `b0bc4cf1e1b64ffef709a20eee5da25ed356db7b04c3378b890ff72f28b19a1b`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-08e9d744b30d176880638d72 (context), eu-machinery-directive-2006-42/p-f035a7b7ccec3d744a6c5cea (cited), eu-machinery-directive-2006-42/p-78ba41d93c7fd1f22faeee60 (context), eu-machinery-regulation-2023-1230/p-58f086783b2cfe1429105f78 (context), eu-machinery-regulation-2023-1230/p-26ead602469a1923ba8f064a (cited), eu-machinery-regulation-2023-1230/p-bd60525390b43d8906f5cfe8 (cited), eu-machinery-regulation-2023-1230/p-db41a88cfdc049dcde96a703 (context), eu-machinery-regulation-2023-1230/p-134b4650c569fd5d76d35979 (cited), eu-machinery-regulation-2023-1230/p-909fa74a6da28427fa26b1fa (context), eu-machinery-regulation-2023-1230/p-ab77056e3d31317fb839b4f1 (context), eu-machinery-regulation-2023-1230/p-a06daab11490f2b92f419673 (cited), eu-machinery-regulation-2023-1230/p-675aef8eeba53e2d08597e00 (context), eu-machinery-directive-2006-42/p-c5d9aa3c950b8ca397067b2a (context), eu-machinery-directive-2006-42/p-1cca5de0d8dd87bf6fa9d5bb (cited), eu-machinery-directive-2006-42/p-bb8064710bb3c640aaf123ed (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3f31831b-fd93-4a46-9056-577177f56dbb","kind":"obligation","title":"Directive: goods-only carrier prohibition marking","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-f035a7b7ccec3d744a6c5cea","quote":"Op machines die uitsluitend zijn bedoeld voor het hijsen of heffen van goederen en die zijn uitgerust met een drager die toegankelijk is voor personen, moet duidelijk en onuitwisbaar vermeld staan dat het heffen van personen verboden is. Deze vermelding moet duidelijk zichtbaar zijn op iedere plaats waar toegang mogelijk is."},{"id":"e2","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-26ead602469a1923ba8f064a","quote":"Richtlijn 2006/42/EG wordt met ingang van ►C1 20 januari 2027 ◄ ingetrokken."},{"id":"e3","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-134b4650c569fd5d76d35979","quote":"Rectificatie, PB L 169, 4.7.2023, blz. 35 ((EU) 2023/1230)"},{"id":"e4","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a06daab11490f2b92f419673","quote":"Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ ."},{"id":"e5","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-bd60525390b43d8906f5cfe8","quote":"De lidstaten belemmeren niet dat producten die vóór ►C1 20 januari 2027 ◄ overeenkomstig Richtlijn 2006/42/EG in de handel zijn gebracht, op de markt worden aangeboden."},{"id":"e6","sourceId":"eu-machinery-directive-2006-42","passageId":"p-1cca5de0d8dd87bf6fa9d5bb","quote":"Zij passen die bepalingen toe met ingang van 29 december 2009."}],"actor":{"text":"Manufacturer or authorised representative within the scope of the cited machinery directive provision","evidenceIds":["e1"]},"action":{"text":"Clearly and indelibly mark that lifting persons is prohibited at each accessible point of goods-only lifting machinery with an accessible carrier.","evidenceIds":["e1"]},"conditions":[{"text":"Goods-only machinery with carrier accessible to persons.","evidenceIds":["e1"]}],"timing":[{"text":"Last day: 19 January 2027. Regulation (EU) 2023/1230 repeals Directive 2006/42/EC with effect from 20 January 2027 (Article 51(2); date as corrected by corrigendum C1, OJ L 169, 4.7.2023, p. 35).","evidenceIds":["e2","e3"]},{"text":"From 20 January 2027 Regulation (EU) 2023/1230 applies (Article 54, second paragraph; certain articles apply from earlier dates).","evidenceIds":["e4"]},{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e5"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","Directive 2006/42/EC must be read with applicable national transposition and transition to Regulation (EU) 2023/1230. Manufacturer design and documentation duties are not automatically site employer duties. No executable rule.","LR5 improvement 2026-12-26: added the end of application of Directive 2006/42/EC (last day 19 January 2027; Regulation (EU) 2023/1230, Article 51(2), date as corrected by corrigendum C1), the general application of the Regulation from 20 January 2027 (Article 54) and the transitional rule of Article 52(1), quoted from the archived Dutch consolidated text of the Regulation. The corresponding requirement of the Regulation is not stated in this record."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-12-29","evidenceIds":["e6"],"note":"Article 26(1): Member States apply the provisions that transpose the Directive from 29 December 2009. The quoted passages of the Directive are original text in the archived consolidation, not marked as amended. The Belgian transposition is not archived, so its own start date is not verified."},"applicationUntil":{"status":"KNOWN","value":"2027-01-20","evidenceIds":["e2","e3"],"note":"Exclusive; the last day is 19 January 2027. Regulation (EU) 2023/1230, Article 51(2), repeals the Directive with effect from 20 January 2027, the date as corrected by corrigendum C1."},"transitional":[{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e5"]}],"verifiedOn":"2026-12-26"}}
```

## lk-3f8602f0-b49e-470f-81be-25d5a076e2db

- inputSha256: `78cf580189cf771473039378edb1e335a4145b498f2b7eabe4fbf40dabf362ba`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-bffae9e99e94336ffb6b10ff (context), eu-machinery-directive-2006-42/p-7a4cb4eabc0aa291ee667153 (cited), eu-machinery-directive-2006-42/p-2c9f989af39c0eb51f4086e8 (context), eu-machinery-regulation-2023-1230/p-58f086783b2cfe1429105f78 (context), eu-machinery-regulation-2023-1230/p-26ead602469a1923ba8f064a (cited), eu-machinery-regulation-2023-1230/p-bd60525390b43d8906f5cfe8 (cited), eu-machinery-regulation-2023-1230/p-db41a88cfdc049dcde96a703 (context), eu-machinery-regulation-2023-1230/p-134b4650c569fd5d76d35979 (cited), eu-machinery-regulation-2023-1230/p-909fa74a6da28427fa26b1fa (context), eu-machinery-regulation-2023-1230/p-ab77056e3d31317fb839b4f1 (context), eu-machinery-regulation-2023-1230/p-a06daab11490f2b92f419673 (cited), eu-machinery-regulation-2023-1230/p-675aef8eeba53e2d08597e00 (context), eu-machinery-directive-2006-42/p-c5d9aa3c950b8ca397067b2a (context), eu-machinery-directive-2006-42/p-1cca5de0d8dd87bf6fa9d5bb (cited), eu-machinery-directive-2006-42/p-bb8064710bb3c640aaf123ed (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3f8602f0-b49e-470f-81be-25d5a076e2db","kind":"obligation","title":"Directive: pedestrian-controlled self-propelled machine travel","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-7a4cb4eabc0aa291ee667153","quote":"Verplaatsing van een machine met eigen aandrijving en een bestuurder te voet mag alleen kunnen plaatsvinden indien de bestuurder het betrokken bedieningsorgaan blijvend moet bedienen. In het bijzonder mag er geen verplaatsing kunnen optreden tijdens het in werking stellen van de motor."},{"id":"e2","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-26ead602469a1923ba8f064a","quote":"Richtlijn 2006/42/EG wordt met ingang van ►C1 20 januari 2027 ◄ ingetrokken."},{"id":"e3","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-134b4650c569fd5d76d35979","quote":"Rectificatie, PB L 169, 4.7.2023, blz. 35 ((EU) 2023/1230)"},{"id":"e4","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a06daab11490f2b92f419673","quote":"Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ ."},{"id":"e5","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-bd60525390b43d8906f5cfe8","quote":"De lidstaten belemmeren niet dat producten die vóór ►C1 20 januari 2027 ◄ overeenkomstig Richtlijn 2006/42/EG in de handel zijn gebracht, op de markt worden aangeboden."},{"id":"e6","sourceId":"eu-machinery-directive-2006-42","passageId":"p-1cca5de0d8dd87bf6fa9d5bb","quote":"Zij passen die bepalingen toe met ingang van 29 december 2009."}],"actor":{"text":"Manufacturer of self-propelled machinery with a pedestrian driver.","evidenceIds":["e1"]},"action":{"text":"Allow travel only while the driver continuously operates the relevant control; prevent travel during motor start.","evidenceIds":["e1"]},"timing":[{"text":"Last day: 19 January 2027. Regulation (EU) 2023/1230 repeals Directive 2006/42/EC with effect from 20 January 2027 (Article 51(2); date as corrected by corrigendum C1, OJ L 169, 4.7.2023, p. 35).","evidenceIds":["e2","e3"]},{"text":"From 20 January 2027 Regulation (EU) 2023/1230 applies (Article 54, second paragraph; certain articles apply from earlier dates).","evidenceIds":["e4"]},{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e5"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","Manufacturer product obligations; check Belgian implementation and machinery regulation transition. No executable rule.","LR5 improvement 2026-12-26: added the end of application of Directive 2006/42/EC (last day 19 January 2027; Regulation (EU) 2023/1230, Article 51(2), date as corrected by corrigendum C1), the general application of the Regulation from 20 January 2027 (Article 54) and the transitional rule of Article 52(1), quoted from the archived Dutch consolidated text of the Regulation. The corresponding requirement of the Regulation is not stated in this record."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-12-29","evidenceIds":["e6"],"note":"Article 26(1): Member States apply the provisions that transpose the Directive from 29 December 2009. The quoted passages of the Directive are original text in the archived consolidation, not marked as amended. The Belgian transposition is not archived, so its own start date is not verified."},"applicationUntil":{"status":"KNOWN","value":"2027-01-20","evidenceIds":["e2","e3"],"note":"Exclusive; the last day is 19 January 2027. Regulation (EU) 2023/1230, Article 51(2), repeals the Directive with effect from 20 January 2027, the date as corrected by corrigendum C1."},"transitional":[{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e5"]}],"verifiedOn":"2026-12-26"}}
```

## lk-407cd7be-6c77-43fa-9236-dd635e59e8a7

- inputSha256: `b9af04fef3cbdbdcedc61850b511bbf77cabb02aa45b0f477f091b68a0ac3f98`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-7a4cb4eabc0aa291ee667153 (context), eu-machinery-directive-2006-42/p-2c9f989af39c0eb51f4086e8 (cited), eu-machinery-directive-2006-42/p-e8ac18cd8d1f0ca68022d498 (context), eu-machinery-regulation-2023-1230/p-58f086783b2cfe1429105f78 (context), eu-machinery-regulation-2023-1230/p-26ead602469a1923ba8f064a (cited), eu-machinery-regulation-2023-1230/p-bd60525390b43d8906f5cfe8 (cited), eu-machinery-regulation-2023-1230/p-db41a88cfdc049dcde96a703 (context), eu-machinery-regulation-2023-1230/p-134b4650c569fd5d76d35979 (cited), eu-machinery-regulation-2023-1230/p-909fa74a6da28427fa26b1fa (context), eu-machinery-regulation-2023-1230/p-ab77056e3d31317fb839b4f1 (context), eu-machinery-regulation-2023-1230/p-a06daab11490f2b92f419673 (cited), eu-machinery-regulation-2023-1230/p-675aef8eeba53e2d08597e00 (context), eu-machinery-directive-2006-42/p-cf7e10c38af4cbed54665323 (context), eu-machinery-directive-2006-42/p-a0b6022b364b868c51102e32 (cited), eu-machinery-directive-2006-42/p-438178ace560d7657e1cf38e (context), eu-machinery-directive-2006-42/p-c5d9aa3c950b8ca397067b2a (context), eu-machinery-directive-2006-42/p-1cca5de0d8dd87bf6fa9d5bb (cited), eu-machinery-directive-2006-42/p-bb8064710bb3c640aaf123ed (context)

```json
{"schemaVersion":"1.2.0","id":"lk-407cd7be-6c77-43fa-9236-dd635e59e8a7","kind":"obligation","title":"Directive: removable mechanical transmission guarding","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-2c9f989af39c0eb51f4086e8","quote":"Verwijderbare mechanische overbrengingssystemen die de verbinding moeten vormen tussen een machine met eigen aandrijving (of een trekker) en de eerste vaste aslager van de aangedreven machine, moeten zo zijn ontworpen en gebouwd dat ieder tijdens de werking bewegend deel over zijn gehele lengte wordt afgeschermd."},{"id":"e2","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-26ead602469a1923ba8f064a","quote":"Richtlijn 2006/42/EG wordt met ingang van ►C1 20 januari 2027 ◄ ingetrokken."},{"id":"e3","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-134b4650c569fd5d76d35979","quote":"Rectificatie, PB L 169, 4.7.2023, blz. 35 ((EU) 2023/1230)"},{"id":"e4","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a06daab11490f2b92f419673","quote":"Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ ."},{"id":"e5","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-bd60525390b43d8906f5cfe8","quote":"De lidstaten belemmeren niet dat producten die vóór ►C1 20 januari 2027 ◄ overeenkomstig Richtlijn 2006/42/EG in de handel zijn gebracht, op de markt worden aangeboden."},{"id":"e6","sourceId":"eu-machinery-directive-2006-42","passageId":"p-2c9f989af39c0eb51f4086e8","quote":"De overbrenging moet in haar geheel zijn afgeschermd tot aan de uiteinden waar de binnenste vorken zich bevinden in het geval van een enkelvoudige cardankoppeling en ten minste tot het midden van de buitenste verbinding(en) in het geval van een zogenaamde groothoekcardankoppeling."},{"id":"e7","sourceId":"eu-machinery-directive-2006-42","passageId":"p-a0b6022b364b868c51102e32","quote":"De fabrikant of diens gemachtigde moet, alvorens een machine in de handel te brengen en/of in bedrijf te stellen:\na)\nzich ervan vergewissen dat deze machine in overeenstemming is met de toepasselijke, in bijlage I vermelde essentiële gezondheids- en veiligheidseisen;"},{"id":"e8","sourceId":"eu-machinery-directive-2006-42","passageId":"p-1cca5de0d8dd87bf6fa9d5bb","quote":"Zij passen die bepalingen toe met ingang van 29 december 2009."}],"actor":{"text":"Manufacturer of the removable mechanical transmission between self-propelled machinery (or a tractor) and the driven machinery, or its authorised representative (Article 5(1)(a)).","evidenceIds":["e1","e7"]},"action":{"text":"Design and build the transmission so that every part that moves during operation is guarded along its entire length, up to the end points given in the conditions.","evidenceIds":["e1","e6"]},"conditions":[{"text":"Single universal joint: the transmission must be guarded in full up to the ends where the inner yokes are (Annex I, point 3.4.7, last sentence of the paragraph on the outer parts of the guard).","evidenceIds":["e6"]},{"text":"Wide-angle universal joint: the transmission must be guarded at least to the centre of the outer joint or joints (same sentence).","evidenceIds":["e6"]}],"timing":[{"text":"Last day: 19 January 2027. Regulation (EU) 2023/1230 repeals Directive 2006/42/EC with effect from 20 January 2027 (Article 51(2); date as corrected by corrigendum C1, OJ L 169, 4.7.2023, p. 35).","evidenceIds":["e2","e3"]},{"text":"From 20 January 2027 Regulation (EU) 2023/1230 applies (Article 54, second paragraph; certain articles apply from earlier dates).","evidenceIds":["e4"]},{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e5"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","Manufacturer product obligations; check Belgian implementation and machinery regulation transition. No executable rule.","LR5 improvement 2026-12-26: added the end of application of Directive 2006/42/EC (last day 19 January 2027; Regulation (EU) 2023/1230, Article 51(2), date as corrected by corrigendum C1), the general application of the Regulation from 20 January 2027 (Article 54) and the transitional rule of Article 52(1), quoted from the archived Dutch consolidated text of the Regulation. The corresponding requirement of the Regulation is not stated in this record.","Annex I, point 3.4.7 also has requirements for the guards on the power take-off and the driven shaft, torque limiters and freewheels, and the coupling system. They are not stated here."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-12-29","evidenceIds":["e8"],"note":"Article 26(1): Member States apply the provisions that transpose the Directive from 29 December 2009. The quoted passages of the Directive are original text in the archived consolidation, not marked as amended. The Belgian transposition is not archived, so its own start date is not verified."},"applicationUntil":{"status":"KNOWN","value":"2027-01-20","evidenceIds":["e2","e3"],"note":"Exclusive; the last day is 19 January 2027. Regulation (EU) 2023/1230, Article 51(2), repeals the Directive with effect from 20 January 2027, the date as corrected by corrigendum C1."},"transitional":[{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e5"]}],"verifiedOn":"2026-12-26"}}
```

## lk-4148199d-e014-42e5-86ef-931f2553e7d2

- inputSha256: `c998d91958eb7bf03fde9ad7d60385ffddfcbd14c09a08c71202ecf178adfd32`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-682550577e12b75390a5819a (context), eu-machinery-directive-2006-42/p-9013f8c77a19a98c1a4d2aba (cited), eu-machinery-directive-2006-42/p-1f47a1e49fbfe7f2c634a75e (context), eu-machinery-regulation-2023-1230/p-58f086783b2cfe1429105f78 (context), eu-machinery-regulation-2023-1230/p-26ead602469a1923ba8f064a (cited), eu-machinery-regulation-2023-1230/p-bd60525390b43d8906f5cfe8 (cited), eu-machinery-regulation-2023-1230/p-db41a88cfdc049dcde96a703 (context), eu-machinery-regulation-2023-1230/p-134b4650c569fd5d76d35979 (cited), eu-machinery-regulation-2023-1230/p-909fa74a6da28427fa26b1fa (context), eu-machinery-regulation-2023-1230/p-ab77056e3d31317fb839b4f1 (context), eu-machinery-regulation-2023-1230/p-a06daab11490f2b92f419673 (cited), eu-machinery-regulation-2023-1230/p-675aef8eeba53e2d08597e00 (context), eu-machinery-directive-2006-42/p-c5d9aa3c950b8ca397067b2a (context), eu-machinery-directive-2006-42/p-1cca5de0d8dd87bf6fa9d5bb (cited), eu-machinery-directive-2006-42/p-bb8064710bb3c640aaf123ed (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4148199d-e014-42e5-86ef-931f2553e7d2","kind":"reference","title":"Directive Annex IV: specified cold-metal presses","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-9013f8c77a19a98c1a4d2aba","quote":"9. Persen, met inbegrip van buigmachines, voor koude metaalbewerking, waarbij het materiaal met de hand wordt toegevoerd en/of afgevoerd en de beweegbare werktuigen een slaglengte kunnen hebben van meer dan 6 mm en een snelheid van meer dan 30 mm/s."},{"id":"e2","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-26ead602469a1923ba8f064a","quote":"Richtlijn 2006/42/EG wordt met ingang van ►C1 20 januari 2027 ◄ ingetrokken."},{"id":"e3","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-134b4650c569fd5d76d35979","quote":"Rectificatie, PB L 169, 4.7.2023, blz. 35 ((EU) 2023/1230)"},{"id":"e4","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a06daab11490f2b92f419673","quote":"Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ ."},{"id":"e5","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-bd60525390b43d8906f5cfe8","quote":"De lidstaten belemmeren niet dat producten die vóór ►C1 20 januari 2027 ◄ overeenkomstig Richtlijn 2006/42/EG in de handel zijn gebracht, op de markt worden aangeboden."},{"id":"e6","sourceId":"eu-machinery-directive-2006-42","passageId":"p-1cca5de0d8dd87bf6fa9d5bb","quote":"Zij passen die bepalingen toe met ingang van 29 december 2009."}],"actor":{"text":"Manufacturer assessing the Annex IV machinery category","evidenceIds":["e1"]},"action":{"text":"Identify presses, including bending machines, for cold metalworking with manual loading and/or unloading, whose movable working parts can have a travel exceeding 6 mm and a speed exceeding 30 mm/s, as the listed Annex IV category (point 9).","evidenceIds":["e1"]},"timing":[{"text":"Last day: 19 January 2027. Regulation (EU) 2023/1230 repeals Directive 2006/42/EC with effect from 20 January 2027 (Article 51(2); date as corrected by corrigendum C1, OJ L 169, 4.7.2023, p. 35).","evidenceIds":["e2","e3"]},{"text":"From 20 January 2027 Regulation (EU) 2023/1230 applies (Article 54, second paragraph; certain articles apply from earlier dates).","evidenceIds":["e4"]},{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e5"]}],"quantities":[{"text":"The movable working parts can have a travel of more than 6 mm and a speed of more than 30 mm/s; both conditions apply and refer to what the tools can reach, not to a particular setting.","evidenceIds":["e1"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","Manufacturer product obligations; check Belgian implementation and machinery regulation transition. No executable rule.","LR5 improvement 2026-12-26: the action and quantity now follow the wording of Annex IV, point 9: the 6 mm travel and 30 mm/s speed are values the movable tools can have, both exceeded.","LR5 improvement 2026-12-26: added the end of application of Directive 2006/42/EC (last day 19 January 2027; Regulation (EU) 2023/1230, Article 51(2), date as corrected by corrigendum C1), the general application of the Regulation from 20 January 2027 (Article 54) and the transitional rule of Article 52(1), quoted from the archived Dutch consolidated text of the Regulation. The corresponding requirement of the Regulation is not stated in this record."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-12-29","evidenceIds":["e6"],"note":"Article 26(1): Member States apply the provisions that transpose the Directive from 29 December 2009. The quoted passages of the Directive are original text in the archived consolidation, not marked as amended. The Belgian transposition is not archived, so its own start date is not verified."},"applicationUntil":{"status":"KNOWN","value":"2027-01-20","evidenceIds":["e2","e3"],"note":"Exclusive; the last day is 19 January 2027. Regulation (EU) 2023/1230, Article 51(2), repeals the Directive with effect from 20 January 2027, the date as corrected by corrigendum C1."},"transitional":[{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e5"]}],"verifiedOn":"2026-12-26"}}
```

## lk-4250f5ad-0a7d-4c64-85ae-fd11e4ff0ae2

- inputSha256: `8ff3c9fe8a5dff44abe9d94a709ce2b31b283b1442d114655ec6896dbde8eb88`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-a431b80d0c0a20805d0e8622 (context), eu-machinery-directive-2006-42/p-71d07508087de5c8675431d7 (cited), eu-machinery-directive-2006-42/p-a8cf2320dd6bf00fd05b0266 (cited), eu-machinery-directive-2006-42/p-8eac84e920379f74701b5735 (context), eu-machinery-regulation-2023-1230/p-58f086783b2cfe1429105f78 (context), eu-machinery-regulation-2023-1230/p-26ead602469a1923ba8f064a (cited), eu-machinery-regulation-2023-1230/p-bd60525390b43d8906f5cfe8 (cited), eu-machinery-regulation-2023-1230/p-db41a88cfdc049dcde96a703 (context), eu-machinery-regulation-2023-1230/p-134b4650c569fd5d76d35979 (cited), eu-machinery-regulation-2023-1230/p-909fa74a6da28427fa26b1fa (context), eu-machinery-regulation-2023-1230/p-ab77056e3d31317fb839b4f1 (context), eu-machinery-regulation-2023-1230/p-a06daab11490f2b92f419673 (cited), eu-machinery-regulation-2023-1230/p-675aef8eeba53e2d08597e00 (context), eu-machinery-directive-2006-42/p-c5d9aa3c950b8ca397067b2a (context), eu-machinery-directive-2006-42/p-1cca5de0d8dd87bf6fa9d5bb (cited), eu-machinery-directive-2006-42/p-bb8064710bb3c640aaf123ed (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4250f5ad-0a7d-4c64-85ae-fd11e4ff0ae2","kind":"threshold","title":"Directive: C-weighted peak sound emission pressure reporting","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-71d07508087de5c8675431d7","quote":"de maximale waarde van de C-gewogen momentane geluidsemissiedruk op de werkplekken, wanneer deze meer dan 63 Pa bedraagt (130 dB ten opzichte van 20 μPa),"},{"id":"e2","sourceId":"eu-machinery-directive-2006-42","passageId":"p-a8cf2320dd6bf00fd05b0266","quote":"Als specifieke richtlijnen van de Gemeenschap andere voorschriften geven voor het meten van het geluidsdruk- of geluidsvermogenniveau, moeten deze richtlijnen worden toegepast en zijn de desbetreffende bepalingen van dit punt niet van toepassing;"},{"id":"e3","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-26ead602469a1923ba8f064a","quote":"Richtlijn 2006/42/EG wordt met ingang van ►C1 20 januari 2027 ◄ ingetrokken."},{"id":"e4","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-134b4650c569fd5d76d35979","quote":"Rectificatie, PB L 169, 4.7.2023, blz. 35 ((EU) 2023/1230)"},{"id":"e5","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a06daab11490f2b92f419673","quote":"Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ ."},{"id":"e6","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-bd60525390b43d8906f5cfe8","quote":"De lidstaten belemmeren niet dat producten die vóór ►C1 20 januari 2027 ◄ overeenkomstig Richtlijn 2006/42/EG in de handel zijn gebracht, op de markt worden aangeboden."},{"id":"e7","sourceId":"eu-machinery-directive-2006-42","passageId":"p-1cca5de0d8dd87bf6fa9d5bb","quote":"Zij passen die bepalingen toe met ingang van 29 december 2009."}],"actor":{"text":"Manufacturer or authorised representative within the scope of the cited machinery directive provision","evidenceIds":["e1"]},"action":{"text":"State maximum C-weighted instantaneous emission sound pressure at workplaces when it exceeds 63 Pa (130 dB relative to 20 μPa).","evidenceIds":["e1"]},"conditions":[{"text":"Value exceeds reporting threshold.","evidenceIds":["e1"]}],"exceptions":[{"text":"Where specific Community directives lay down other requirements for measuring the sound pressure level or the sound power level, those directives apply and the corresponding provisions of point 1.7.4.2(u) do not (last paragraph of point (u)). This displaces the measurement provisions, not the duty to state the value.","evidenceIds":["e2"]}],"timing":[{"text":"Last day: 19 January 2027. Regulation (EU) 2023/1230 repeals Directive 2006/42/EC with effect from 20 January 2027 (Article 51(2); date as corrected by corrigendum C1, OJ L 169, 4.7.2023, p. 35).","evidenceIds":["e3","e4"]},{"text":"From 20 January 2027 Regulation (EU) 2023/1230 applies (Article 54, second paragraph; certain articles apply from earlier dates).","evidenceIds":["e5"]},{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e6"]}],"quantities":[{"text":"More than 63 Pa (130 dB relative to 20 μPa); emission reporting threshold, not worker exposure limit.","evidenceIds":["e1"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","Directive 2006/42/EC must be read with applicable national transposition and transition to Regulation (EU) 2023/1230. Manufacturer design and documentation duties are not automatically site employer duties. No executable rule.","LR5 improvement 2026-12-26: added the last paragraph of point 1.7.4.2(u) (specific Community directives on measuring sound levels displace the measurement provisions of point (u)). Not stated here: under Annex I, point 1.7.4.3, sales literature describing the performance characteristics of the machinery must contain the same information on emissions as the instructions.","LR5 improvement 2026-12-26: added the end of application of Directive 2006/42/EC (last day 19 January 2027; Regulation (EU) 2023/1230, Article 51(2), date as corrected by corrigendum C1), the general application of the Regulation from 20 January 2027 (Article 54) and the transitional rule of Article 52(1), quoted from the archived Dutch consolidated text of the Regulation. The corresponding requirement of the Regulation is not stated in this record."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-12-29","evidenceIds":["e7"],"note":"Article 26(1): Member States apply the provisions that transpose the Directive from 29 December 2009. The quoted passages of the Directive are original text in the archived consolidation, not marked as amended. The Belgian transposition is not archived, so its own start date is not verified."},"applicationUntil":{"status":"KNOWN","value":"2027-01-20","evidenceIds":["e3","e4"],"note":"Exclusive; the last day is 19 January 2027. Regulation (EU) 2023/1230, Article 51(2), repeals the Directive with effect from 20 January 2027, the date as corrected by corrigendum C1."},"transitional":[{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e6"]}],"verifiedOn":"2026-12-26"}}
```

## lk-48ae7e8d-dcd9-4bf5-8c6f-27d5578a6842

- inputSha256: `55e9ee7774ddb34ecb7934adfe5b37dc399b791e1658b67051582437e39ff4cf`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-2cb9fcd940e7ce337e75082a (context), eu-machinery-directive-2006-42/p-dfff77513e205385d2080f6f (cited), eu-machinery-directive-2006-42/p-a431b80d0c0a20805d0e8622 (cited), eu-machinery-directive-2006-42/p-71d07508087de5c8675431d7 (context), eu-machinery-directive-2006-42/p-cf7e10c38af4cbed54665323 (context), eu-machinery-directive-2006-42/p-a0b6022b364b868c51102e32 (cited), eu-machinery-directive-2006-42/p-438178ace560d7657e1cf38e (context), eu-machinery-regulation-2023-1230/p-58f086783b2cfe1429105f78 (context), eu-machinery-regulation-2023-1230/p-26ead602469a1923ba8f064a (cited), eu-machinery-regulation-2023-1230/p-bd60525390b43d8906f5cfe8 (cited), eu-machinery-regulation-2023-1230/p-ab77056e3d31317fb839b4f1 (context), eu-machinery-regulation-2023-1230/p-a06daab11490f2b92f419673 (cited), eu-machinery-regulation-2023-1230/p-675aef8eeba53e2d08597e00 (context), eu-machinery-regulation-2023-1230/p-db41a88cfdc049dcde96a703 (context), eu-machinery-regulation-2023-1230/p-134b4650c569fd5d76d35979 (cited), eu-machinery-regulation-2023-1230/p-909fa74a6da28427fa26b1fa (context), eu-machinery-directive-2006-42/p-c5d9aa3c950b8ca397067b2a (context), eu-machinery-directive-2006-42/p-1cca5de0d8dd87bf6fa9d5bb (cited), eu-machinery-directive-2006-42/p-bb8064710bb3c640aaf123ed (context)

```json
{"schemaVersion":"1.2.0","id":"lk-48ae7e8d-dcd9-4bf5-8c6f-27d5578a6842","kind":"obligation","title":"Machinery instructions: protective measures to be taken by the user, including PPE where appropriate (Directive 2006/42/EC, Annex I, point 1.7.4.2(m))","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-dfff77513e205385d2080f6f","quote":"Iedere gebruiksaanwijzing moet, in voorkomend geval, ten minste de volgende informatie bevatten:"},{"id":"e2","sourceId":"eu-machinery-directive-2006-42","passageId":"p-a431b80d0c0a20805d0e8622","quote":"instructies inzake de door de gebruiker te nemen beschermende maatregelen, waaronder, in voorkomend geval, de te voorziene persoonlijke-beschermingsuitrusting;"},{"id":"e3","sourceId":"eu-machinery-directive-2006-42","passageId":"p-a0b6022b364b868c51102e32","quote":"De fabrikant of diens gemachtigde moet, alvorens een machine in de handel te brengen en/of in bedrijf te stellen:"},{"id":"e4","sourceId":"eu-machinery-directive-2006-42","passageId":"p-a0b6022b364b868c51102e32","quote":"inzonderheid de noodzakelijke informatie verstrekken, zoals de gebruiksaanwijzing;"},{"id":"e5","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-26ead602469a1923ba8f064a","quote":"Richtlijn 2006/42/EG wordt met ingang van ►C1 20 januari 2027 ◄ ingetrokken."},{"id":"e6","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a06daab11490f2b92f419673","quote":"Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ ."},{"id":"e7","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-bd60525390b43d8906f5cfe8","quote":"De lidstaten belemmeren niet dat producten die vóór ►C1 20 januari 2027 ◄ overeenkomstig Richtlijn 2006/42/EG in de handel zijn gebracht, op de markt worden aangeboden."},{"id":"e8","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-134b4650c569fd5d76d35979","quote":"Rectificatie, PB L 169, 4.7.2023, blz. 35 ((EU) 2023/1230)"},{"id":"e9","sourceId":"eu-machinery-directive-2006-42","passageId":"p-1cca5de0d8dd87bf6fa9d5bb","quote":"Zij passen die bepalingen toe met ingang van 29 december 2009."}],"actor":{"text":"Manufacturer of the machinery or its authorised representative, who must provide the necessary information, such as the instructions, before placing the machinery on the market and/or putting it into service (Article 5(1)(c)).","evidenceIds":["e3","e4"]},"action":{"text":"The instructions must contain instructions on the protective measures to be taken by the user, including, where appropriate, the personal protective equipment to be provided.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Where applicable ('in voorkomend geval'), every set of instructions must contain at least ('ten minste') the information listed in Annex I, point 1.7.4.2.","evidenceIds":["e1"]},{"text":"Personal protective equipment is to be named only where appropriate ('in voorkomend geval').","evidenceIds":["e2"]}],"timing":[{"text":"Before the machinery is placed on the market and/or put into service.","evidenceIds":["e3","e4"]},{"text":"Last day: 19 January 2027. Regulation (EU) 2023/1230 repeals Directive 2006/42/EC with effect from 20 January 2027 (Article 51(2); date as corrected by corrigendum C1, OJ L 169, 4.7.2023, p. 35).","evidenceIds":["e5","e8"]},{"text":"From 20 January 2027 Regulation (EU) 2023/1230 applies (Article 54). Its corresponding requirement is not stated in this record.","evidenceIds":["e6"]},{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e7"]}],"limitations":["The Directive is addressed to the Member States; the Belgian transposition is not archived and was not read, so the Belgian wording and applicability stay unknown. Manufacturer documentation duties are not automatically site employer duties.","Source: archived Dutch consolidated text of Directive 2006/42/EC and archived Dutch text of Regulation (EU) 2023/1230 with corrigendum marker C1; amendments not in the archived copies stay unknown. Research proposition, not an executable compliance rule. Empty exceptions do not establish that none exist.","Split on 2026-12-26 from lk-8a9d8bf1-3143-4f02-ae1d-39d0519b6f21: point (m) of Annex I, point 1.7.4.2.","Article 52(1) of Regulation (EU) 2023/1230 covers products placed on the market before 20 January 2027. It does not mention machinery that is first put into service from that day without having been placed on the market, such as machinery made for own use."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-8a9d8bf1-3143-4f02-ae1d-39d0519b6f21","evidenceIds":["e2"],"note":"Atomic successor: Annex I, point 1.7.4.2(m)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-12-29","evidenceIds":["e9"],"note":"Article 26(1): Member States apply the provisions that transpose the Directive from 29 December 2009. The quoted passages of the Directive are original text in the archived consolidation, not marked as amended. The Belgian transposition is not archived, so its own start date is not verified."},"applicationUntil":{"status":"KNOWN","value":"2027-01-20","evidenceIds":["e5","e8"],"note":"Exclusive; the last day is 19 January 2027. Regulation (EU) 2023/1230, Article 51(2), repeals the Directive with effect from 20 January 2027, the date as corrected by corrigendum C1."},"transitional":[{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e7"]}],"verifiedOn":"2026-12-26"}}
```

## lk-620aff2c-ff0e-48a6-bae6-846909bee75e

- inputSha256: `a15daff2e5d178ca8f066a32d6c74c5be3209d04a622fe9d62d65029effaa0a5`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-a431b80d0c0a20805d0e8622 (context), eu-machinery-directive-2006-42/p-71d07508087de5c8675431d7 (cited), eu-machinery-directive-2006-42/p-a8cf2320dd6bf00fd05b0266 (context), eu-machinery-regulation-2023-1230/p-58f086783b2cfe1429105f78 (context), eu-machinery-regulation-2023-1230/p-26ead602469a1923ba8f064a (cited), eu-machinery-regulation-2023-1230/p-bd60525390b43d8906f5cfe8 (cited), eu-machinery-regulation-2023-1230/p-db41a88cfdc049dcde96a703 (context), eu-machinery-regulation-2023-1230/p-134b4650c569fd5d76d35979 (cited), eu-machinery-regulation-2023-1230/p-909fa74a6da28427fa26b1fa (context), eu-machinery-regulation-2023-1230/p-ab77056e3d31317fb839b4f1 (context), eu-machinery-regulation-2023-1230/p-a06daab11490f2b92f419673 (cited), eu-machinery-regulation-2023-1230/p-675aef8eeba53e2d08597e00 (context), eu-machinery-directive-2006-42/p-c5d9aa3c950b8ca397067b2a (context), eu-machinery-directive-2006-42/p-1cca5de0d8dd87bf6fa9d5bb (cited), eu-machinery-directive-2006-42/p-bb8064710bb3c640aaf123ed (context)

```json
{"schemaVersion":"1.2.0","id":"lk-620aff2c-ff0e-48a6-bae6-846909bee75e","kind":"obligation","title":"Machinery Directive instructions: description of user adjustment and maintenance operations and preventive measures (Annex I, point 1.7.4.2(r))","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-71d07508087de5c8675431d7","quote":"de beschrijving van de afstellings- en onderhoudswerkzaamheden die de gebruiker moet verrichten alsook de in acht te nemen voorkomingsmaatregelen;"},{"id":"e2","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-26ead602469a1923ba8f064a","quote":"Richtlijn 2006/42/EG wordt met ingang van ►C1 20 januari 2027 ◄ ingetrokken."},{"id":"e3","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-134b4650c569fd5d76d35979","quote":"Rectificatie, PB L 169, 4.7.2023, blz. 35 ((EU) 2023/1230)"},{"id":"e4","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a06daab11490f2b92f419673","quote":"Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ ."},{"id":"e5","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-bd60525390b43d8906f5cfe8","quote":"De lidstaten belemmeren niet dat producten die vóór ►C1 20 januari 2027 ◄ overeenkomstig Richtlijn 2006/42/EG in de handel zijn gebracht, op de markt worden aangeboden."},{"id":"e6","sourceId":"eu-machinery-directive-2006-42","passageId":"p-1cca5de0d8dd87bf6fa9d5bb","quote":"Zij passen die bepalingen toe met ingang van 29 december 2009."}],"actor":{"text":"Manufacturer responsible for machinery instructions.","evidenceIds":["e1"]},"action":{"text":"Include in the instructions a description of the adjustment and maintenance operations that the user must carry out and of the preventive measures to be observed.","evidenceIds":["e1"]},"timing":[{"text":"Last day: 19 January 2027. Regulation (EU) 2023/1230 repeals Directive 2006/42/EC with effect from 20 January 2027 (Article 51(2); date as corrected by corrigendum C1, OJ L 169, 4.7.2023, p. 35).","evidenceIds":["e2","e3"]},{"text":"From 20 January 2027 Regulation (EU) 2023/1230 applies (Article 54, second paragraph; certain articles apply from earlier dates).","evidenceIds":["e4"]},{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e5"]}],"limitations":["LR5 improvement 2026-12-26: created by splitting lk-1c3ba560-9811-4adf-95ee-117bf4c507fa by item of Annex I, point 1.7.4.2.","Research proposition from an archived passage; empty exceptions do not establish that none exist. Verify the surrounding provisions of Annex I, point 1.7.4, scope and role before use.","Directive product information obligation of the manufacturer; the Belgian transposition is not archived and was not read. A duty of the manufacturer is not by itself an inspection duty of an employer. Research proposition, not an executable compliance rule.","Related record on the corresponding item of Regulation (EU) 2023/1230: lk-cc861f4f-2ae9-48c4-96b4-04cd1ba1b037.","LR5 improvement 2026-12-26: added the end of application of Directive 2006/42/EC (last day 19 January 2027; Regulation (EU) 2023/1230, Article 51(2), date as corrected by corrigendum C1), the general application of the Regulation from 20 January 2027 (Article 54) and the transitional rule of Article 52(1), quoted from the archived Dutch consolidated text of the Regulation. The corresponding requirement of the Regulation is not stated in this record."],"relationships":[{"type":"SPLIT_FROM","target":"lk-1c3ba560-9811-4adf-95ee-117bf4c507fa","evidenceIds":["e1"],"note":"Atomic successor: Annex I, point 1.7.4.2(r)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-12-29","evidenceIds":["e6"],"note":"Article 26(1): Member States apply the provisions that transpose the Directive from 29 December 2009. The quoted passages of the Directive are original text in the archived consolidation, not marked as amended. The Belgian transposition is not archived, so its own start date is not verified."},"applicationUntil":{"status":"KNOWN","value":"2027-01-20","evidenceIds":["e2","e3"],"note":"Exclusive; the last day is 19 January 2027. Regulation (EU) 2023/1230, Article 51(2), repeals the Directive with effect from 20 January 2027, the date as corrected by corrigendum C1."},"transitional":[{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e5"]}],"verifiedOn":"2026-12-26"}}
```

## lk-71df37ec-c79f-4c95-b9e3-c92a4ada452b

- inputSha256: `b6a895545bf99d204b8efc033a4c8f3874c80199c141fc6d4f7bf99100e24f94`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-a431b80d0c0a20805d0e8622 (context), eu-machinery-directive-2006-42/p-71d07508087de5c8675431d7 (cited), eu-machinery-directive-2006-42/p-a8cf2320dd6bf00fd05b0266 (context), eu-machinery-regulation-2023-1230/p-58f086783b2cfe1429105f78 (context), eu-machinery-regulation-2023-1230/p-26ead602469a1923ba8f064a (cited), eu-machinery-regulation-2023-1230/p-bd60525390b43d8906f5cfe8 (cited), eu-machinery-regulation-2023-1230/p-db41a88cfdc049dcde96a703 (context), eu-machinery-regulation-2023-1230/p-134b4650c569fd5d76d35979 (cited), eu-machinery-regulation-2023-1230/p-909fa74a6da28427fa26b1fa (context), eu-machinery-regulation-2023-1230/p-ab77056e3d31317fb839b4f1 (context), eu-machinery-regulation-2023-1230/p-a06daab11490f2b92f419673 (cited), eu-machinery-regulation-2023-1230/p-675aef8eeba53e2d08597e00 (context), eu-machinery-directive-2006-42/p-c5d9aa3c950b8ca397067b2a (context), eu-machinery-directive-2006-42/p-1cca5de0d8dd87bf6fa9d5bb (cited), eu-machinery-directive-2006-42/p-bb8064710bb3c640aaf123ed (context)

```json
{"schemaVersion":"1.2.0","id":"lk-71df37ec-c79f-4c95-b9e3-c92a4ada452b","kind":"obligation","title":"Machinery Directive instructions: safe adjustment and maintenance instructions including protective measures (Annex I, point 1.7.4.2(s))","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-71d07508087de5c8675431d7","quote":"instructies met het oog op een veilig afstellen en onderhoud, met inbegrip van de daarbij te nemen beschermingsmaatregelen;"},{"id":"e2","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-26ead602469a1923ba8f064a","quote":"Richtlijn 2006/42/EG wordt met ingang van ►C1 20 januari 2027 ◄ ingetrokken."},{"id":"e3","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-134b4650c569fd5d76d35979","quote":"Rectificatie, PB L 169, 4.7.2023, blz. 35 ((EU) 2023/1230)"},{"id":"e4","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a06daab11490f2b92f419673","quote":"Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ ."},{"id":"e5","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-bd60525390b43d8906f5cfe8","quote":"De lidstaten belemmeren niet dat producten die vóór ►C1 20 januari 2027 ◄ overeenkomstig Richtlijn 2006/42/EG in de handel zijn gebracht, op de markt worden aangeboden."},{"id":"e6","sourceId":"eu-machinery-directive-2006-42","passageId":"p-1cca5de0d8dd87bf6fa9d5bb","quote":"Zij passen die bepalingen toe met ingang van 29 december 2009."}],"actor":{"text":"Manufacturer responsible for machinery instructions.","evidenceIds":["e1"]},"action":{"text":"Include in the instructions directions for safe adjustment and maintenance, including the protective measures to be taken during these operations.","evidenceIds":["e1"]},"timing":[{"text":"Last day: 19 January 2027. Regulation (EU) 2023/1230 repeals Directive 2006/42/EC with effect from 20 January 2027 (Article 51(2); date as corrected by corrigendum C1, OJ L 169, 4.7.2023, p. 35).","evidenceIds":["e2","e3"]},{"text":"From 20 January 2027 Regulation (EU) 2023/1230 applies (Article 54, second paragraph; certain articles apply from earlier dates).","evidenceIds":["e4"]},{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e5"]}],"limitations":["LR5 improvement 2026-12-26: created by splitting lk-1c3ba560-9811-4adf-95ee-117bf4c507fa by item of Annex I, point 1.7.4.2.","Research proposition from an archived passage; empty exceptions do not establish that none exist. Verify the surrounding provisions of Annex I, point 1.7.4, scope and role before use.","Directive product information obligation of the manufacturer; the Belgian transposition is not archived and was not read. A duty of the manufacturer is not by itself an inspection duty of an employer. Research proposition, not an executable compliance rule.","LR5 improvement 2026-12-26: added the end of application of Directive 2006/42/EC (last day 19 January 2027; Regulation (EU) 2023/1230, Article 51(2), date as corrected by corrigendum C1), the general application of the Regulation from 20 January 2027 (Article 54) and the transitional rule of Article 52(1), quoted from the archived Dutch consolidated text of the Regulation. The corresponding requirement of the Regulation is not stated in this record."],"relationships":[{"type":"SPLIT_FROM","target":"lk-1c3ba560-9811-4adf-95ee-117bf4c507fa","evidenceIds":["e1"],"note":"Atomic successor: Annex I, point 1.7.4.2(s)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-12-29","evidenceIds":["e6"],"note":"Article 26(1): Member States apply the provisions that transpose the Directive from 29 December 2009. The quoted passages of the Directive are original text in the archived consolidation, not marked as amended. The Belgian transposition is not archived, so its own start date is not verified."},"applicationUntil":{"status":"KNOWN","value":"2027-01-20","evidenceIds":["e2","e3"],"note":"Exclusive; the last day is 19 January 2027. Regulation (EU) 2023/1230, Article 51(2), repeals the Directive with effect from 20 January 2027, the date as corrected by corrigendum C1."},"transitional":[{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e5"]}],"verifiedOn":"2026-12-26"}}
```

## lk-8baf345c-6e8a-4473-8c8a-6c2aa0224018

- inputSha256: `8228ec58d4ffc8a1223af26d9995d7dc19579af9ceb4183b9501bf4a07a6d88e`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-d072b41dd7eb81ac3a8e47cf (context), eu-machinery-directive-2006-42/p-ab43fd43555fe8f7b0e3a9bf (cited), eu-machinery-directive-2006-42/p-6e01967bb1a7c01ea9cb11ff (context), eu-machinery-regulation-2023-1230/p-58f086783b2cfe1429105f78 (context), eu-machinery-regulation-2023-1230/p-26ead602469a1923ba8f064a (cited), eu-machinery-regulation-2023-1230/p-bd60525390b43d8906f5cfe8 (cited), eu-machinery-regulation-2023-1230/p-ab77056e3d31317fb839b4f1 (context), eu-machinery-regulation-2023-1230/p-a06daab11490f2b92f419673 (cited), eu-machinery-regulation-2023-1230/p-675aef8eeba53e2d08597e00 (context), eu-machinery-regulation-2023-1230/p-db41a88cfdc049dcde96a703 (context), eu-machinery-regulation-2023-1230/p-134b4650c569fd5d76d35979 (cited), eu-machinery-regulation-2023-1230/p-909fa74a6da28427fa26b1fa (context), eu-machinery-directive-2006-42/p-0ef08b2d1e7b272becc6842d (context), eu-machinery-directive-2006-42/p-714b1e2d02c98a6600f7bfe6 (cited), eu-machinery-directive-2006-42/p-c916cc9bf09ef413d5277737 (context), eu-machinery-directive-2006-42/p-c5d9aa3c950b8ca397067b2a (context), eu-machinery-directive-2006-42/p-1cca5de0d8dd87bf6fa9d5bb (cited), eu-machinery-directive-2006-42/p-bb8064710bb3c640aaf123ed (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8baf345c-6e8a-4473-8c8a-6c2aa0224018","kind":"obligation","title":"Directive: production conformity with technical file","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-ab43fd43555fe8f7b0e3a9bf","quote":"De fabrikant moet alle nodige maatregelen nemen opdat het fabricageproces waarborgt dat de gebouwde machines in overeenstemming zijn met het technische dossier als bedoeld in bijlage VII, onder a en met de eisen van deze richtlijn."},{"id":"e2","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-26ead602469a1923ba8f064a","quote":"Richtlijn 2006/42/EG wordt met ingang van ►C1 20 januari 2027 ◄ ingetrokken."},{"id":"e3","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a06daab11490f2b92f419673","quote":"Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ ."},{"id":"e4","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-bd60525390b43d8906f5cfe8","quote":"De lidstaten belemmeren niet dat producten die vóór ►C1 20 januari 2027 ◄ overeenkomstig Richtlijn 2006/42/EG in de handel zijn gebracht, op de markt worden aangeboden."},{"id":"e5","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-134b4650c569fd5d76d35979","quote":"Rectificatie, PB L 169, 4.7.2023, blz. 35 ((EU) 2023/1230)"},{"id":"e6","sourceId":"eu-machinery-directive-2006-42","passageId":"p-714b1e2d02c98a6600f7bfe6","quote":"Wanneer de machine niet in bijlage IV wordt genoemd, past de fabrikant of diens gemachtigde de in bijlage VIII bedoelde overeenstemmingsbeoordelingsprocedure met interne controle van de productie van machines toe."},{"id":"e7","sourceId":"eu-machinery-directive-2006-42","passageId":"p-714b1e2d02c98a6600f7bfe6","quote":"de in bijlage VIII bedoelde procedure voor overeenstemmingsbeoordeling met interne controle van de productie van machines;"},{"id":"e8","sourceId":"eu-machinery-directive-2006-42","passageId":"p-714b1e2d02c98a6600f7bfe6","quote":"de in bijlage IX omschreven procedure voor het EG-typeonderzoek, plus de interne controle van de productie van machines bedoeld in punt 3 van bijlage VIII;"},{"id":"e9","sourceId":"eu-machinery-directive-2006-42","passageId":"p-1cca5de0d8dd87bf6fa9d5bb","quote":"Zij passen die bepalingen toe met ingang van 29 december 2009."}],"actor":{"text":"Manufacturer whose machinery is assessed under the Annex VIII procedure with internal checks on the manufacture of machinery (Article 12(2) and 12(3)(a)), or under EC type-examination (Annex IX) plus the internal checks on the manufacture of machinery referred to in Annex VIII, point 3 (Article 12(3)(b) and 12(4)(a)).","evidenceIds":["e1","e6","e7","e8"]},"action":{"text":"Take all necessary measures so the manufacturing process ensures manufactured machinery conforms to the Annex VII A technical file and directive requirements.","evidenceIds":["e1"]},"conditions":[{"text":"Applies within the Annex VIII procedure, and as Annex VIII, point 3 together with EC type-examination under Annex IX (Article 12(3)(b) and 12(4)(a)). The full quality assurance procedure of Annex X is a different route not covered here.","evidenceIds":["e6","e7","e8"]}],"timing":[{"text":"Last day: 19 January 2027. Regulation (EU) 2023/1230 repeals Directive 2006/42/EC with effect from 20 January 2027 (Article 51(2); date as corrected by corrigendum C1, OJ L 169, 4.7.2023, p. 35).","evidenceIds":["e2","e5"]},{"text":"From 20 January 2027 Regulation (EU) 2023/1230 applies (Article 54). Its corresponding requirement is not stated in this record.","evidenceIds":["e3"]},{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e4"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","Manufacturer product obligations; the Belgian transposition is not archived and was not read, so the Belgian wording and applicability stay unknown. No executable rule.","Article 52(1) of Regulation (EU) 2023/1230 covers products placed on the market before 20 January 2027. It does not mention machinery that is first put into service from that day without having been placed on the market, such as machinery made for own use.","LR5 improvement 2026-12-26: actor and conditions widened to the two routes that use Annex VIII, point 3: the Annex VIII procedure and EC type-examination plus the point 3 internal checks (Article 12(2) to (4)).","LR5 improvement 2026-12-26: added the end of application of Directive 2006/42/EC (last day 19 January 2027, Regulation (EU) 2023/1230 Article 51(2)), the application of the Regulation from 20 January 2027 (Article 54) and the Article 52(1) transitional rule, with quotations of the archived Regulation."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-12-29","evidenceIds":["e9"],"note":"Article 26(1): Member States apply the provisions that transpose the Directive from 29 December 2009. The quoted passages of the Directive are original text in the archived consolidation, not marked as amended. The Belgian transposition is not archived, so its own start date is not verified."},"applicationUntil":{"status":"KNOWN","value":"2027-01-20","evidenceIds":["e2","e5"],"note":"Exclusive; the last day is 19 January 2027. Regulation (EU) 2023/1230, Article 51(2), repeals the Directive with effect from 20 January 2027, the date as corrected by corrigendum C1."},"transitional":[{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e4"]}],"verifiedOn":"2026-12-26"},"authorityType":"LEGISLATION"}
```

## lk-8e336aaa-c3cc-4ff8-93a7-b8a4b67f616d

- inputSha256: `645e6f30058f09d17493338efbc0c03b02da171e9f2f84bd8d8fb2527cfe464e`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-a8cf2320dd6bf00fd05b0266 (context), eu-machinery-directive-2006-42/p-8eac84e920379f74701b5735 (cited), eu-machinery-directive-2006-42/p-8056bf42a507472fe3f1817a (context), eu-machinery-regulation-2023-1230/p-58f086783b2cfe1429105f78 (context), eu-machinery-regulation-2023-1230/p-26ead602469a1923ba8f064a (cited), eu-machinery-regulation-2023-1230/p-bd60525390b43d8906f5cfe8 (cited), eu-machinery-regulation-2023-1230/p-ab77056e3d31317fb839b4f1 (context), eu-machinery-regulation-2023-1230/p-a06daab11490f2b92f419673 (cited), eu-machinery-regulation-2023-1230/p-675aef8eeba53e2d08597e00 (context), eu-machinery-regulation-2023-1230/p-db41a88cfdc049dcde96a703 (context), eu-machinery-regulation-2023-1230/p-134b4650c569fd5d76d35979 (cited), eu-machinery-regulation-2023-1230/p-909fa74a6da28427fa26b1fa (context), eu-machinery-directive-2006-42/p-c5d9aa3c950b8ca397067b2a (context), eu-machinery-directive-2006-42/p-1cca5de0d8dd87bf6fa9d5bb (cited), eu-machinery-directive-2006-42/p-bb8064710bb3c640aaf123ed (cited), eu-machinery-directive-2006-42/p-62d69c2fe0bee7b26a22ae0a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8e336aaa-c3cc-4ff8-93a7-b8a4b67f616d","kind":"obligation","title":"Directive: portable machinery stability","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-8eac84e920379f74701b5735","quote":"afhankelijk van het type een steunvlak hebben dat groot genoeg is en er moet een voldoende aantal handvatten en steunen met de gepaste afmetingen zodanig zijn aangebracht, dat de stabiliteit van de machine in de beoogde bedrijfsomstandigheden verzekerd is,"},{"id":"e2","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-26ead602469a1923ba8f064a","quote":"Richtlijn 2006/42/EG wordt met ingang van ►C1 20 januari 2027 ◄ ingetrokken."},{"id":"e3","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a06daab11490f2b92f419673","quote":"Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ ."},{"id":"e4","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-bd60525390b43d8906f5cfe8","quote":"De lidstaten belemmeren niet dat producten die vóór ►C1 20 januari 2027 ◄ overeenkomstig Richtlijn 2006/42/EG in de handel zijn gebracht, op de markt worden aangeboden."},{"id":"e5","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-134b4650c569fd5d76d35979","quote":"Rectificatie, PB L 169, 4.7.2023, blz. 35 ((EU) 2023/1230)"},{"id":"e6","sourceId":"eu-machinery-directive-2006-42","passageId":"p-1cca5de0d8dd87bf6fa9d5bb","quote":"Zij passen die bepalingen toe met ingang van 29 december 2009."},{"id":"e7","sourceId":"eu-machinery-directive-2006-42","passageId":"p-bb8064710bb3c640aaf123ed","quote":"De lidstaten kunnen tot 29 juni 2011 het op de markt brengen en in bedrijf stellen toestaan van draagbare bevestigingswerktuigen met explosieve lading en andere slagwerktuigen die in overeenstemming zijn met de op de datum van aanneming van deze richtlijn vigerende nationale voorschriften."}],"actor":{"text":"Manufacturer of portable hand-held or hand-guided machinery","evidenceIds":["e1"]},"action":{"text":"Have, depending on the type, a supporting surface of sufficient size and a sufficient number of handles and supports of appropriate size, arranged so that the stability of the machinery is ensured under the intended operating conditions.","evidenceIds":["e1"]},"conditions":[{"text":"Support surface depends on machinery type; stability must be ensured under intended operating conditions.","evidenceIds":["e1"]}],"timing":[{"text":"Last day: 19 January 2027. Regulation (EU) 2023/1230 repeals Directive 2006/42/EC with effect from 20 January 2027 (Article 51(2); date as corrected by corrigendum C1, OJ L 169, 4.7.2023, p. 35).","evidenceIds":["e2","e5"]},{"text":"From 20 January 2027 Regulation (EU) 2023/1230 applies (Article 54). Its corresponding requirement is not stated in this record.","evidenceIds":["e3"]},{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e4"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","Manufacturer product obligations; the Belgian transposition is not archived and was not read, so the Belgian wording and applicability stay unknown. No executable rule.","Article 52(1) of Regulation (EU) 2023/1230 covers products placed on the market before 20 January 2027. It does not mention machinery that is first put into service from that day without having been placed on the market, such as machinery made for own use.","LR5 improvement 2026-12-26: action now states that the supporting surface must be of sufficient size and the handles and supports sufficient in number and of appropriate size (Annex I, point 2.2.1, first indent).","LR5 improvement 2026-12-26: added the end of application of Directive 2006/42/EC (last day 19 January 2027, Regulation (EU) 2023/1230 Article 51(2)), the application of the Regulation from 20 January 2027 (Article 54) and the Article 52(1) transitional rule, with quotations of the archived Regulation."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-12-29","evidenceIds":["e6","e7"],"note":"Article 26(1): Member States apply the provisions that transpose the Directive from 29 December 2009. The quoted passages of the Directive are original text in the archived consolidation, not marked as amended. For portable cartridge-operated fixing machinery and other impact machinery only, Article 27 let Member States allow products that met older national rules until 29 June 2011; whether Belgium did so is not verified. The Belgian transposition is not archived, so its own start date is not verified."},"applicationUntil":{"status":"KNOWN","value":"2027-01-20","evidenceIds":["e2","e5"],"note":"Exclusive; the last day is 19 January 2027. Regulation (EU) 2023/1230, Article 51(2), repeals the Directive with effect from 20 January 2027, the date as corrected by corrigendum C1."},"transitional":[{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e4"]}],"verifiedOn":"2026-12-26"},"authorityType":"LEGISLATION"}
```

## lk-8fe82511-ef15-4579-8a5d-a9a8b92df9fb

- inputSha256: `026709f19aec274dd2705db2d1328756621607a12be110e5b53d36aed8acec7a`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-8eac84e920379f74701b5735 (context), eu-machinery-directive-2006-42/p-8056bf42a507472fe3f1817a (cited), eu-machinery-directive-2006-42/p-7e8f0b6a9500190c8da4313d (context), eu-machinery-regulation-2023-1230/p-58f086783b2cfe1429105f78 (context), eu-machinery-regulation-2023-1230/p-26ead602469a1923ba8f064a (cited), eu-machinery-regulation-2023-1230/p-bd60525390b43d8906f5cfe8 (cited), eu-machinery-regulation-2023-1230/p-ab77056e3d31317fb839b4f1 (context), eu-machinery-regulation-2023-1230/p-a06daab11490f2b92f419673 (cited), eu-machinery-regulation-2023-1230/p-675aef8eeba53e2d08597e00 (context), eu-machinery-regulation-2023-1230/p-db41a88cfdc049dcde96a703 (context), eu-machinery-regulation-2023-1230/p-134b4650c569fd5d76d35979 (cited), eu-machinery-regulation-2023-1230/p-909fa74a6da28427fa26b1fa (context), eu-machinery-directive-2006-42/p-c5d9aa3c950b8ca397067b2a (context), eu-machinery-directive-2006-42/p-1cca5de0d8dd87bf6fa9d5bb (cited), eu-machinery-directive-2006-42/p-bb8064710bb3c640aaf123ed (cited), eu-machinery-directive-2006-42/p-62d69c2fe0bee7b26a22ae0a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8fe82511-ef15-4579-8a5d-a9a8b92df9fb","kind":"obligation","title":"Directive: portable tool vibration measurement documentation","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-8056bf42a507472fe3f1817a","quote":"De bedrijfsomstandigheden van de machine tijdens de metingen en de voor de metingen gebruikte methoden, of de referentie van de toegepaste geharmoniseerde norm moeten worden opgegeven."},{"id":"e2","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-26ead602469a1923ba8f064a","quote":"Richtlijn 2006/42/EG wordt met ingang van ►C1 20 januari 2027 ◄ ingetrokken."},{"id":"e3","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a06daab11490f2b92f419673","quote":"Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ ."},{"id":"e4","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-bd60525390b43d8906f5cfe8","quote":"De lidstaten belemmeren niet dat producten die vóór ►C1 20 januari 2027 ◄ overeenkomstig Richtlijn 2006/42/EG in de handel zijn gebracht, op de markt worden aangeboden."},{"id":"e5","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-134b4650c569fd5d76d35979","quote":"Rectificatie, PB L 169, 4.7.2023, blz. 35 ((EU) 2023/1230)"},{"id":"e6","sourceId":"eu-machinery-directive-2006-42","passageId":"p-8056bf42a507472fe3f1817a","quote":"De gebruiksaanwijzing moet de volgende aanduidingen (informatie) geven over de trillingen die draagbare met de hand vastgehouden en geleide machines overbrengen:"},{"id":"e7","sourceId":"eu-machinery-directive-2006-42","passageId":"p-1cca5de0d8dd87bf6fa9d5bb","quote":"Zij passen die bepalingen toe met ingang van 29 december 2009."},{"id":"e8","sourceId":"eu-machinery-directive-2006-42","passageId":"p-bb8064710bb3c640aaf123ed","quote":"De lidstaten kunnen tot 29 juni 2011 het op de markt brengen en in bedrijf stellen toestaan van draagbare bevestigingswerktuigen met explosieve lading en andere slagwerktuigen die in overeenstemming zijn met de op de datum van aanneming van deze richtlijn vigerende nationale voorschriften."}],"actor":{"text":"Manufacturer of portable hand-held or hand-guided machinery.","evidenceIds":["e1"]},"action":{"text":"In the instructions, together with the hand-arm vibration information of Annex I, point 2.2.1.1, state the operating conditions of the machinery during the measurements and the measuring methods used, or the reference of the harmonised standard applied.","evidenceIds":["e1","e6"]},"timing":[{"text":"Last day: 19 January 2027. Regulation (EU) 2023/1230 repeals Directive 2006/42/EC with effect from 20 January 2027 (Article 51(2); date as corrected by corrigendum C1, OJ L 169, 4.7.2023, p. 35).","evidenceIds":["e2","e5"]},{"text":"From 20 January 2027 Regulation (EU) 2023/1230 applies (Article 54). Its corresponding requirement is not stated in this record.","evidenceIds":["e3"]},{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e4"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","Manufacturer product obligations; the Belgian transposition is not archived and was not read, so the Belgian wording and applicability stay unknown. No executable rule.","Article 52(1) of Regulation (EU) 2023/1230 covers products placed on the market before 20 January 2027. It does not mention machinery that is first put into service from that day without having been placed on the market, such as machinery made for own use.","LR5 improvement 2026-12-26: action now says the information is to be given in the instructions, as point 2.2.1.1 requires (\"De gebruiksaanwijzing moet ... geven\").","LR5 improvement 2026-12-26: added the end of application of Directive 2006/42/EC (last day 19 January 2027, Regulation (EU) 2023/1230 Article 51(2)), the application of the Regulation from 20 January 2027 (Article 54) and the Article 52(1) transitional rule, with quotations of the archived Regulation."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-12-29","evidenceIds":["e7","e8"],"note":"Article 26(1): Member States apply the provisions that transpose the Directive from 29 December 2009. The quoted passages of the Directive are original text in the archived consolidation, not marked as amended. For portable cartridge-operated fixing machinery and other impact machinery only, Article 27 let Member States allow products that met older national rules until 29 June 2011; whether Belgium did so is not verified. The Belgian transposition is not archived, so its own start date is not verified."},"applicationUntil":{"status":"KNOWN","value":"2027-01-20","evidenceIds":["e2","e5"],"note":"Exclusive; the last day is 19 January 2027. Regulation (EU) 2023/1230, Article 51(2), repeals the Directive with effect from 20 January 2027, the date as corrected by corrigendum C1."},"transitional":[{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e4"]}],"verifiedOn":"2026-12-26"},"authorityType":"LEGISLATION"}
```

## lk-9177ca79-040f-414d-9f2d-cd4083255d83

- inputSha256: `d92d91922853b8faffa8f26137ad1fad745c02bb7a053317406cc927f549746d`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-a431b80d0c0a20805d0e8622 (context), eu-machinery-directive-2006-42/p-71d07508087de5c8675431d7 (cited), eu-machinery-directive-2006-42/p-a8cf2320dd6bf00fd05b0266 (context), eu-machinery-regulation-2023-1230/p-58f086783b2cfe1429105f78 (context), eu-machinery-regulation-2023-1230/p-26ead602469a1923ba8f064a (cited), eu-machinery-regulation-2023-1230/p-bd60525390b43d8906f5cfe8 (cited), eu-machinery-regulation-2023-1230/p-ab77056e3d31317fb839b4f1 (context), eu-machinery-regulation-2023-1230/p-a06daab11490f2b92f419673 (cited), eu-machinery-regulation-2023-1230/p-675aef8eeba53e2d08597e00 (context), eu-machinery-regulation-2023-1230/p-db41a88cfdc049dcde96a703 (context), eu-machinery-regulation-2023-1230/p-134b4650c569fd5d76d35979 (cited), eu-machinery-regulation-2023-1230/p-909fa74a6da28427fa26b1fa (context), eu-machinery-directive-2006-42/p-c5d9aa3c950b8ca397067b2a (context), eu-machinery-directive-2006-42/p-1cca5de0d8dd87bf6fa9d5bb (cited), eu-machinery-directive-2006-42/p-bb8064710bb3c640aaf123ed (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9177ca79-040f-414d-9f2d-cd4083255d83","kind":"obligation","title":"Directive: safety-relevant replacement parts in instructions","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-71d07508087de5c8675431d7","quote":"specificaties betreffende de te gebruiken vervangingsonderdelen, indien deze van invloed zijn op de gezondheid en de veiligheid van de bedieners;"},{"id":"e2","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-26ead602469a1923ba8f064a","quote":"Richtlijn 2006/42/EG wordt met ingang van ►C1 20 januari 2027 ◄ ingetrokken."},{"id":"e3","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a06daab11490f2b92f419673","quote":"Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ ."},{"id":"e4","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-bd60525390b43d8906f5cfe8","quote":"De lidstaten belemmeren niet dat producten die vóór ►C1 20 januari 2027 ◄ overeenkomstig Richtlijn 2006/42/EG in de handel zijn gebracht, op de markt worden aangeboden."},{"id":"e5","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-134b4650c569fd5d76d35979","quote":"Rectificatie, PB L 169, 4.7.2023, blz. 35 ((EU) 2023/1230)"},{"id":"e6","sourceId":"eu-machinery-directive-2006-42","passageId":"p-1cca5de0d8dd87bf6fa9d5bb","quote":"Zij passen die bepalingen toe met ingang van 29 december 2009."}],"actor":{"text":"Manufacturer or authorised representative within the scope of the cited machinery directive provision","evidenceIds":["e1"]},"action":{"text":"Specify replacement parts to be used where those parts affect operator health or safety.","evidenceIds":["e1"]},"conditions":[{"text":"Replacement parts affect health or safety.","evidenceIds":["e1"]}],"timing":[{"text":"Last day: 19 January 2027. Regulation (EU) 2023/1230 repeals Directive 2006/42/EC with effect from 20 January 2027 (Article 51(2); date as corrected by corrigendum C1, OJ L 169, 4.7.2023, p. 35).","evidenceIds":["e2","e5"]},{"text":"From 20 January 2027 Regulation (EU) 2023/1230 applies (Article 54). Its corresponding requirement is not stated in this record.","evidenceIds":["e3"]},{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e4"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","Directive 2006/42/EC must be read with the national transposition, which is not archived and was not read, so the Belgian wording and applicability stay unknown. Manufacturer design and documentation duties are not automatically site employer duties. No executable rule.","Article 52(1) of Regulation (EU) 2023/1230 covers products placed on the market before 20 January 2027. It does not mention machinery that is first put into service from that day without having been placed on the market, such as machinery made for own use.","LR5 improvement 2026-12-26: added the end of application of Directive 2006/42/EC (last day 19 January 2027, Regulation (EU) 2023/1230 Article 51(2)), the application of the Regulation from 20 January 2027 (Article 54) and the Article 52(1) transitional rule, with quotations of the archived Regulation."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-12-29","evidenceIds":["e6"],"note":"Article 26(1): Member States apply the provisions that transpose the Directive from 29 December 2009. The quoted passages of the Directive are original text in the archived consolidation, not marked as amended. The Belgian transposition is not archived, so its own start date is not verified."},"applicationUntil":{"status":"KNOWN","value":"2027-01-20","evidenceIds":["e2","e5"],"note":"Exclusive; the last day is 19 January 2027. Regulation (EU) 2023/1230, Article 51(2), repeals the Directive with effect from 20 January 2027, the date as corrected by corrigendum C1."},"transitional":[{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e4"]}],"verifiedOn":"2026-12-26"},"authorityType":"LEGISLATION"}
```

## lk-926f5c80-c20e-4887-b6cd-07bce4c85412

- inputSha256: `92b026da562f22137bbbc0e3bfd581f99caa37758ccdb7fc47fe1f4e482ad794`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-08e9d744b30d176880638d72 (context), eu-machinery-directive-2006-42/p-f035a7b7ccec3d744a6c5cea (cited), eu-machinery-directive-2006-42/p-78ba41d93c7fd1f22faeee60 (context), eu-machinery-regulation-2023-1230/p-58f086783b2cfe1429105f78 (context), eu-machinery-regulation-2023-1230/p-26ead602469a1923ba8f064a (cited), eu-machinery-regulation-2023-1230/p-bd60525390b43d8906f5cfe8 (cited), eu-machinery-regulation-2023-1230/p-ab77056e3d31317fb839b4f1 (context), eu-machinery-regulation-2023-1230/p-a06daab11490f2b92f419673 (cited), eu-machinery-regulation-2023-1230/p-675aef8eeba53e2d08597e00 (context), eu-machinery-regulation-2023-1230/p-db41a88cfdc049dcde96a703 (context), eu-machinery-regulation-2023-1230/p-134b4650c569fd5d76d35979 (cited), eu-machinery-regulation-2023-1230/p-909fa74a6da28427fa26b1fa (context), eu-machinery-directive-2006-42/p-c5d9aa3c950b8ca397067b2a (context), eu-machinery-directive-2006-42/p-1cca5de0d8dd87bf6fa9d5bb (cited), eu-machinery-directive-2006-42/p-bb8064710bb3c640aaf123ed (context)

```json
{"schemaVersion":"1.2.0","id":"lk-926f5c80-c20e-4887-b6cd-07bce4c85412","kind":"obligation","title":"Directive: load chart for variable configurations","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-f035a7b7ccec3d744a6c5cea","quote":"Als de maximale werklast afhangt van de configuratie van de machine, moet elke bedieningspost zijn voorzien van een belastingsplaatje dat bij voorkeur in tabelvorm of schematisch de toegestane werklast voor elke configuratie vermeldt."},{"id":"e2","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-26ead602469a1923ba8f064a","quote":"Richtlijn 2006/42/EG wordt met ingang van ►C1 20 januari 2027 ◄ ingetrokken."},{"id":"e3","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a06daab11490f2b92f419673","quote":"Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ ."},{"id":"e4","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-bd60525390b43d8906f5cfe8","quote":"De lidstaten belemmeren niet dat producten die vóór ►C1 20 januari 2027 ◄ overeenkomstig Richtlijn 2006/42/EG in de handel zijn gebracht, op de markt worden aangeboden."},{"id":"e5","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-134b4650c569fd5d76d35979","quote":"Rectificatie, PB L 169, 4.7.2023, blz. 35 ((EU) 2023/1230)"},{"id":"e6","sourceId":"eu-machinery-directive-2006-42","passageId":"p-1cca5de0d8dd87bf6fa9d5bb","quote":"Zij passen die bepalingen toe met ingang van 29 december 2009."}],"actor":{"text":"Manufacturer of lifting machinery whose maximum working load depends on its configuration.","evidenceIds":["e1"]},"action":{"text":"Provide a load plate at every operating position showing permitted working load for each configuration, preferably in tabular or diagrammatic form.","evidenceIds":["e1"]},"timing":[{"text":"Last day: 19 January 2027. Regulation (EU) 2023/1230 repeals Directive 2006/42/EC with effect from 20 January 2027 (Article 51(2); date as corrected by corrigendum C1, OJ L 169, 4.7.2023, p. 35).","evidenceIds":["e2","e5"]},{"text":"From 20 January 2027 Regulation (EU) 2023/1230 applies (Article 54). Its corresponding requirement is not stated in this record.","evidenceIds":["e3"]},{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e4"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","Manufacturer product obligations; the Belgian transposition is not archived and was not read, so the Belgian wording and applicability stay unknown. No executable rule.","Article 52(1) of Regulation (EU) 2023/1230 covers products placed on the market before 20 January 2027. It does not mention machinery that is first put into service from that day without having been placed on the market, such as machinery made for own use.","LR5 improvement 2026-12-26: added the end of application of Directive 2006/42/EC (last day 19 January 2027, Regulation (EU) 2023/1230 Article 51(2)), the application of the Regulation from 20 January 2027 (Article 54) and the Article 52(1) transitional rule, with quotations of the archived Regulation."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-12-29","evidenceIds":["e6"],"note":"Article 26(1): Member States apply the provisions that transpose the Directive from 29 December 2009. The quoted passages of the Directive are original text in the archived consolidation, not marked as amended. The Belgian transposition is not archived, so its own start date is not verified."},"applicationUntil":{"status":"KNOWN","value":"2027-01-20","evidenceIds":["e2","e5"],"note":"Exclusive; the last day is 19 January 2027. Regulation (EU) 2023/1230, Article 51(2), repeals the Directive with effect from 20 January 2027, the date as corrected by corrigendum C1."},"transitional":[{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e4"]}],"verifiedOn":"2026-12-26"},"authorityType":"LEGISLATION"}
```

## lk-948ca91e-dcf7-4af7-839c-c5e035c80a7a

- inputSha256: `c72f56d12d4deff3197e35c2389ac0ee1db3ddf79d6cfb14252c2ddc58c46f97`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-dfff77513e205385d2080f6f (context), eu-machinery-directive-2006-42/p-a431b80d0c0a20805d0e8622 (cited), eu-machinery-directive-2006-42/p-71d07508087de5c8675431d7 (context), eu-machinery-regulation-2023-1230/p-58f086783b2cfe1429105f78 (context), eu-machinery-regulation-2023-1230/p-26ead602469a1923ba8f064a (cited), eu-machinery-regulation-2023-1230/p-bd60525390b43d8906f5cfe8 (cited), eu-machinery-regulation-2023-1230/p-ab77056e3d31317fb839b4f1 (context), eu-machinery-regulation-2023-1230/p-a06daab11490f2b92f419673 (cited), eu-machinery-regulation-2023-1230/p-675aef8eeba53e2d08597e00 (context), eu-machinery-regulation-2023-1230/p-db41a88cfdc049dcde96a703 (context), eu-machinery-regulation-2023-1230/p-134b4650c569fd5d76d35979 (cited), eu-machinery-regulation-2023-1230/p-909fa74a6da28427fa26b1fa (context), eu-machinery-directive-2006-42/p-c5d9aa3c950b8ca397067b2a (context), eu-machinery-directive-2006-42/p-1cca5de0d8dd87bf6fa9d5bb (cited), eu-machinery-directive-2006-42/p-bb8064710bb3c640aaf123ed (context)

```json
{"schemaVersion":"1.2.0","id":"lk-948ca91e-dcf7-4af7-839c-c5e035c80a7a","kind":"obligation","title":"Directive: commissioning and operator training instructions","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-a431b80d0c0a20805d0e8622","quote":"instructies voor de inbedrijfstelling en het gebruik van de machine en zo nodig instructies voor de opleiding van de bedieners;"},{"id":"e2","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-26ead602469a1923ba8f064a","quote":"Richtlijn 2006/42/EG wordt met ingang van ►C1 20 januari 2027 ◄ ingetrokken."},{"id":"e3","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a06daab11490f2b92f419673","quote":"Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ ."},{"id":"e4","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-bd60525390b43d8906f5cfe8","quote":"De lidstaten belemmeren niet dat producten die vóór ►C1 20 januari 2027 ◄ overeenkomstig Richtlijn 2006/42/EG in de handel zijn gebracht, op de markt worden aangeboden."},{"id":"e5","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-134b4650c569fd5d76d35979","quote":"Rectificatie, PB L 169, 4.7.2023, blz. 35 ((EU) 2023/1230)"},{"id":"e6","sourceId":"eu-machinery-directive-2006-42","passageId":"p-1cca5de0d8dd87bf6fa9d5bb","quote":"Zij passen die bepalingen toe met ingang van 29 december 2009."}],"actor":{"text":"Manufacturer or authorised representative within the scope of the cited machinery directive provision","evidenceIds":["e1"]},"action":{"text":"Include commissioning and use instructions and, where necessary, instructions for training operators.","evidenceIds":["e1"]},"conditions":[{"text":"Training instructions where necessary.","evidenceIds":["e1"]}],"timing":[{"text":"Last day: 19 January 2027. Regulation (EU) 2023/1230 repeals Directive 2006/42/EC with effect from 20 January 2027 (Article 51(2); date as corrected by corrigendum C1, OJ L 169, 4.7.2023, p. 35).","evidenceIds":["e2","e5"]},{"text":"From 20 January 2027 Regulation (EU) 2023/1230 applies (Article 54). Its corresponding requirement is not stated in this record.","evidenceIds":["e3"]},{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e4"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","Directive 2006/42/EC must be read with the national transposition, which is not archived and was not read, so the Belgian wording and applicability stay unknown. Manufacturer design and documentation duties are not automatically site employer duties. No executable rule.","Article 52(1) of Regulation (EU) 2023/1230 covers products placed on the market before 20 January 2027. It does not mention machinery that is first put into service from that day without having been placed on the market, such as machinery made for own use.","LR5 improvement 2026-12-26: added the end of application of Directive 2006/42/EC (last day 19 January 2027, Regulation (EU) 2023/1230 Article 51(2)), the application of the Regulation from 20 January 2027 (Article 54) and the Article 52(1) transitional rule, with quotations of the archived Regulation."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-12-29","evidenceIds":["e6"],"note":"Article 26(1): Member States apply the provisions that transpose the Directive from 29 December 2009. The quoted passages of the Directive are original text in the archived consolidation, not marked as amended. The Belgian transposition is not archived, so its own start date is not verified."},"applicationUntil":{"status":"KNOWN","value":"2027-01-20","evidenceIds":["e2","e5"],"note":"Exclusive; the last day is 19 January 2027. Regulation (EU) 2023/1230, Article 51(2), repeals the Directive with effect from 20 January 2027, the date as corrected by corrigendum C1."},"transitional":[{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e4"]}],"verifiedOn":"2026-12-26"},"authorityType":"LEGISLATION"}
```

## lk-98c9babc-f8b9-4c93-ae96-144ad0b0c39f

- inputSha256: `a5e609cd913e8f2630d5b430d036bf4a06740281c0af6f9460b48d0f552c071c`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-b22e0002183a0e61222d75ab (context), eu-machinery-directive-2006-42/p-5ce1c2c4c0402e201ec1f653 (cited), eu-machinery-directive-2006-42/p-08e9d744b30d176880638d72 (context), eu-machinery-regulation-2023-1230/p-58f086783b2cfe1429105f78 (context), eu-machinery-regulation-2023-1230/p-26ead602469a1923ba8f064a (cited), eu-machinery-regulation-2023-1230/p-bd60525390b43d8906f5cfe8 (cited), eu-machinery-regulation-2023-1230/p-ab77056e3d31317fb839b4f1 (context), eu-machinery-regulation-2023-1230/p-a06daab11490f2b92f419673 (cited), eu-machinery-regulation-2023-1230/p-675aef8eeba53e2d08597e00 (context), eu-machinery-regulation-2023-1230/p-db41a88cfdc049dcde96a703 (context), eu-machinery-regulation-2023-1230/p-134b4650c569fd5d76d35979 (cited), eu-machinery-regulation-2023-1230/p-909fa74a6da28427fa26b1fa (context), eu-machinery-directive-2006-42/p-c5d9aa3c950b8ca397067b2a (context), eu-machinery-directive-2006-42/p-1cca5de0d8dd87bf6fa9d5bb (cited), eu-machinery-directive-2006-42/p-bb8064710bb3c640aaf123ed (context)

```json
{"schemaVersion":"1.2.0","id":"lk-98c9babc-f8b9-4c93-ae96-144ad0b0c39f","kind":"threshold","title":"Directive: load limiting devices for powered lifting machinery","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-5ce1c2c4c0402e201ec1f653","quote":"Machines waarvan de maximale werklast ten minste 1 000 kg of het kantelmoment ten minste 40 000 Nm bedraagt, moeten zijn uitgerust met inrichtingen die de bestuurder waarschuwen en gevaarlijke bewegingen voorkomen in geval van:"},{"id":"e2","sourceId":"eu-machinery-directive-2006-42","passageId":"p-5ce1c2c4c0402e201ec1f653","quote":"overbelasting door overschrijding van de maximale werklast of van het maximale kantelmoment door een te zware werklast, of"},{"id":"e3","sourceId":"eu-machinery-directive-2006-42","passageId":"p-5ce1c2c4c0402e201ec1f653","quote":"overschrijding van het kantelmoment."},{"id":"e4","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-26ead602469a1923ba8f064a","quote":"Richtlijn 2006/42/EG wordt met ingang van ►C1 20 januari 2027 ◄ ingetrokken."},{"id":"e5","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a06daab11490f2b92f419673","quote":"Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ ."},{"id":"e6","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-bd60525390b43d8906f5cfe8","quote":"De lidstaten belemmeren niet dat producten die vóór ►C1 20 januari 2027 ◄ overeenkomstig Richtlijn 2006/42/EG in de handel zijn gebracht, op de markt worden aangeboden."},{"id":"e7","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-134b4650c569fd5d76d35979","quote":"Rectificatie, PB L 169, 4.7.2023, blz. 35 ((EU) 2023/1230)"},{"id":"e8","sourceId":"eu-machinery-directive-2006-42","passageId":"p-1cca5de0d8dd87bf6fa9d5bb","quote":"Zij passen die bepalingen toe met ingang van 29 december 2009."}],"actor":{"text":"Manufacturer or authorised representative within the scope of the cited machinery directive provision","evidenceIds":["e1","e2","e3"]},"action":{"text":"Equip machinery with devices warning the driver and preventing dangerous movements in case of overload exceeding maximum working load or overturning moment, or exceeding overturning moment, when either statutory threshold is met.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Non-manually powered lifting machinery per heading; either threshold met. Separate person-lifting requirements apply.","evidenceIds":["e1","e2","e3"]}],"timing":[{"text":"Last day: 19 January 2027. Regulation (EU) 2023/1230 repeals Directive 2006/42/EC with effect from 20 January 2027 (Article 51(2); date as corrected by corrigendum C1, OJ L 169, 4.7.2023, p. 35).","evidenceIds":["e4","e7"]},{"text":"From 20 January 2027 Regulation (EU) 2023/1230 applies (Article 54). Its corresponding requirement is not stated in this record.","evidenceIds":["e5"]},{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e6"]}],"quantities":[{"text":"Maximum working load at least 1 000 kg OR overturning moment at least 40 000 Nm.","evidenceIds":["e1","e2","e3"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","Directive 2006/42/EC must be read with the national transposition, which is not archived and was not read, so the Belgian wording and applicability stay unknown. Manufacturer design and documentation duties are not automatically site employer duties. No executable rule.","Article 52(1) of Regulation (EU) 2023/1230 covers products placed on the market before 20 January 2027. It does not mention machinery that is first put into service from that day without having been placed on the market, such as machinery made for own use.","LR5 improvement 2026-12-26: added the end of application of Directive 2006/42/EC (last day 19 January 2027, Regulation (EU) 2023/1230 Article 51(2)), the application of the Regulation from 20 January 2027 (Article 54) and the Article 52(1) transitional rule, with quotations of the archived Regulation."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-12-29","evidenceIds":["e8"],"note":"Article 26(1): Member States apply the provisions that transpose the Directive from 29 December 2009. The quoted passages of the Directive are original text in the archived consolidation, not marked as amended. The Belgian transposition is not archived, so its own start date is not verified."},"applicationUntil":{"status":"KNOWN","value":"2027-01-20","evidenceIds":["e4","e7"],"note":"Exclusive; the last day is 19 January 2027. Regulation (EU) 2023/1230, Article 51(2), repeals the Directive with effect from 20 January 2027, the date as corrected by corrigendum C1."},"transitional":[{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e6"]}],"verifiedOn":"2026-12-26"},"authorityType":"LEGISLATION"}
```

## lk-9c0eb2be-5132-44b7-9330-a1b68c7ba8a1

- inputSha256: `2b6c6c305c37a8ae66cc420b31650def8b46e3f3ad7d0bc09847cdb391d03aff`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-851996009f9512abcb30cabd (context), eu-machinery-directive-2006-42/p-bac9f24bd11e80fc2b7a7fd3 (cited), eu-machinery-directive-2006-42/p-70d911b07c1b2c4e88260444 (context), eu-machinery-regulation-2023-1230/p-58f086783b2cfe1429105f78 (context), eu-machinery-regulation-2023-1230/p-26ead602469a1923ba8f064a (cited), eu-machinery-regulation-2023-1230/p-bd60525390b43d8906f5cfe8 (cited), eu-machinery-regulation-2023-1230/p-ab77056e3d31317fb839b4f1 (context), eu-machinery-regulation-2023-1230/p-a06daab11490f2b92f419673 (cited), eu-machinery-regulation-2023-1230/p-675aef8eeba53e2d08597e00 (context), eu-machinery-regulation-2023-1230/p-db41a88cfdc049dcde96a703 (context), eu-machinery-regulation-2023-1230/p-134b4650c569fd5d76d35979 (cited), eu-machinery-regulation-2023-1230/p-909fa74a6da28427fa26b1fa (context), eu-machinery-directive-2006-42/p-c5d9aa3c950b8ca397067b2a (context), eu-machinery-directive-2006-42/p-1cca5de0d8dd87bf6fa9d5bb (cited), eu-machinery-directive-2006-42/p-bb8064710bb3c640aaf123ed (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9c0eb2be-5132-44b7-9330-a1b68c7ba8a1","kind":"obligation","title":"Directive: person-lifting hold-to-run carrier controls","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-bac9f24bd11e80fc2b7a7fd3","quote":"De bedieningsorganen voor deze bewegingen moeten van het „hold-to-run”-type (waarbij de bediening moet worden aangehouden) zijn, behalve indien de drager zelf volledig omsloten is."},{"id":"e2","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-26ead602469a1923ba8f064a","quote":"Richtlijn 2006/42/EG wordt met ingang van ►C1 20 januari 2027 ◄ ingetrokken."},{"id":"e3","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a06daab11490f2b92f419673","quote":"Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ ."},{"id":"e4","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-bd60525390b43d8906f5cfe8","quote":"De lidstaten belemmeren niet dat producten die vóór ►C1 20 januari 2027 ◄ overeenkomstig Richtlijn 2006/42/EG in de handel zijn gebracht, op de markt worden aangeboden."},{"id":"e5","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-134b4650c569fd5d76d35979","quote":"Rectificatie, PB L 169, 4.7.2023, blz. 35 ((EU) 2023/1230)"},{"id":"e6","sourceId":"eu-machinery-directive-2006-42","passageId":"p-1cca5de0d8dd87bf6fa9d5bb","quote":"Zij passen die bepalingen toe met ingang van 29 december 2009."}],"actor":{"text":"Manufacturer or authorised representative within the scope of the cited machinery directive provision","evidenceIds":["e1"]},"action":{"text":"Use hold-to-run controls for carrier movements unless the carrier itself is fully enclosed.","evidenceIds":["e1"]},"conditions":[{"text":"Person-lifting carrier movements described in preceding provisions.","evidenceIds":["e1"]}],"exceptions":[{"text":"Carrier fully enclosed.","evidenceIds":["e1"]}],"timing":[{"text":"Last day: 19 January 2027. Regulation (EU) 2023/1230 repeals Directive 2006/42/EC with effect from 20 January 2027 (Article 51(2); date as corrected by corrigendum C1, OJ L 169, 4.7.2023, p. 35).","evidenceIds":["e2","e5"]},{"text":"From 20 January 2027 Regulation (EU) 2023/1230 applies (Article 54). Its corresponding requirement is not stated in this record.","evidenceIds":["e3"]},{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e4"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","Directive 2006/42/EC must be read with the national transposition, which is not archived and was not read, so the Belgian wording and applicability stay unknown. Manufacturer design and documentation duties are not automatically site employer duties. No executable rule.","Article 52(1) of Regulation (EU) 2023/1230 covers products placed on the market before 20 January 2027. It does not mention machinery that is first put into service from that day without having been placed on the market, such as machinery made for own use.","LR5 improvement 2026-12-26: added the end of application of Directive 2006/42/EC (last day 19 January 2027, Regulation (EU) 2023/1230 Article 51(2)), the application of the Regulation from 20 January 2027 (Article 54) and the Article 52(1) transitional rule, with quotations of the archived Regulation."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-12-29","evidenceIds":["e6"],"note":"Article 26(1): Member States apply the provisions that transpose the Directive from 29 December 2009. The quoted passages of the Directive are original text in the archived consolidation, not marked as amended. The Belgian transposition is not archived, so its own start date is not verified."},"applicationUntil":{"status":"KNOWN","value":"2027-01-20","evidenceIds":["e2","e5"],"note":"Exclusive; the last day is 19 January 2027. Regulation (EU) 2023/1230, Article 51(2), repeals the Directive with effect from 20 January 2027, the date as corrected by corrigendum C1."},"transitional":[{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e4"]}],"verifiedOn":"2026-12-26"},"authorityType":"LEGISLATION"}
```

## lk-a5daea2f-f297-486a-9fe5-7ec14428f32a

- inputSha256: `39f4b20ea264b1c9fe6e3dde6ac1a12bd6e19acca41494daaa2afe7a8570cf35`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-59600590ae86543e3ea22cbb (context), eu-machinery-directive-2006-42/p-a27051d422b400d1e9eb18f8 (cited), eu-machinery-directive-2006-42/p-bffae9e99e94336ffb6b10ff (context), eu-machinery-regulation-2023-1230/p-58f086783b2cfe1429105f78 (context), eu-machinery-regulation-2023-1230/p-26ead602469a1923ba8f064a (cited), eu-machinery-regulation-2023-1230/p-bd60525390b43d8906f5cfe8 (cited), eu-machinery-regulation-2023-1230/p-ab77056e3d31317fb839b4f1 (context), eu-machinery-regulation-2023-1230/p-a06daab11490f2b92f419673 (cited), eu-machinery-regulation-2023-1230/p-675aef8eeba53e2d08597e00 (context), eu-machinery-regulation-2023-1230/p-db41a88cfdc049dcde96a703 (context), eu-machinery-regulation-2023-1230/p-134b4650c569fd5d76d35979 (cited), eu-machinery-regulation-2023-1230/p-909fa74a6da28427fa26b1fa (context), eu-machinery-directive-2006-42/p-c5d9aa3c950b8ca397067b2a (context), eu-machinery-directive-2006-42/p-1cca5de0d8dd87bf6fa9d5bb (cited), eu-machinery-directive-2006-42/p-bb8064710bb3c640aaf123ed (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a5daea2f-f297-486a-9fe5-7ec14428f32a","kind":"obligation","title":"Directive: prevent unauthorised operation of mobile machinery","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-a27051d422b400d1e9eb18f8","quote":"Zo nodig moeten maatregelen worden genomen om niet toegelaten gebruik van de bedieningen te verhinderen."},{"id":"e2","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-26ead602469a1923ba8f064a","quote":"Richtlijn 2006/42/EG wordt met ingang van ►C1 20 januari 2027 ◄ ingetrokken."},{"id":"e3","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a06daab11490f2b92f419673","quote":"Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ ."},{"id":"e4","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-bd60525390b43d8906f5cfe8","quote":"De lidstaten belemmeren niet dat producten die vóór ►C1 20 januari 2027 ◄ overeenkomstig Richtlijn 2006/42/EG in de handel zijn gebracht, op de markt worden aangeboden."},{"id":"e5","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-134b4650c569fd5d76d35979","quote":"Rectificatie, PB L 169, 4.7.2023, blz. 35 ((EU) 2023/1230)"},{"id":"e6","sourceId":"eu-machinery-directive-2006-42","passageId":"p-1cca5de0d8dd87bf6fa9d5bb","quote":"Zij passen die bepalingen toe met ingang van 29 december 2009."}],"actor":{"text":"Manufacturer designing mobile machinery controls.","evidenceIds":["e1"]},"action":{"text":"Take measures to prevent unauthorised use of controls where necessary.","evidenceIds":["e1"]},"conditions":[{"text":"Where necessary.","evidenceIds":["e1"]}],"timing":[{"text":"Last day: 19 January 2027. Regulation (EU) 2023/1230 repeals Directive 2006/42/EC with effect from 20 January 2027 (Article 51(2); date as corrected by corrigendum C1, OJ L 169, 4.7.2023, p. 35).","evidenceIds":["e2","e5"]},{"text":"From 20 January 2027 Regulation (EU) 2023/1230 applies (Article 54). Its corresponding requirement is not stated in this record.","evidenceIds":["e3"]},{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e4"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role and applicable version; empty exceptions does not establish that none exist.","Manufacturer product obligations; the Belgian transposition is not archived and was not read, so the Belgian wording and applicability stay unknown. No executable rule.","Article 52(1) of Regulation (EU) 2023/1230 covers products placed on the market before 20 January 2027. It does not mention machinery that is first put into service from that day without having been placed on the market, such as machinery made for own use.","LR5 improvement 2026-12-26: added the end of application of Directive 2006/42/EC (last day 19 January 2027, Regulation (EU) 2023/1230 Article 51(2)), the application of the Regulation from 20 January 2027 (Article 54) and the Article 52(1) transitional rule, with quotations of the archived Regulation."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-12-29","evidenceIds":["e6"],"note":"Article 26(1): Member States apply the provisions that transpose the Directive from 29 December 2009. The quoted passages of the Directive are original text in the archived consolidation, not marked as amended. The Belgian transposition is not archived, so its own start date is not verified."},"applicationUntil":{"status":"KNOWN","value":"2027-01-20","evidenceIds":["e2","e5"],"note":"Exclusive; the last day is 19 January 2027. Regulation (EU) 2023/1230, Article 51(2), repeals the Directive with effect from 20 January 2027, the date as corrected by corrigendum C1."},"transitional":[{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e4"]}],"verifiedOn":"2026-12-26"},"authorityType":"LEGISLATION"}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### eu-machinery-directive-2006-42 p-2cb9fcd940e7ce337e75082a (context by lk-01c7e248-7846-4bb4-bf1a-4bc5d16f078b, lk-48ae7e8d-dcd9-4bf5-8c6f-27d5578a6842)

```text
—
de firmanaam en het volledige adres van de fabrikant en, in voorkomend geval, diens gemachtigde;
—
de aanduiding van de machine;
—
de CE-markering (zie bijlage III);
—
de serie- of typeaanduiding;
—
het serienummer, voorzover toegekend;
—
het bouwjaar, dat wil zeggen het jaar waarin het fabricageproces is afgerond.
Het is verboden de machine te ante- dan wel postdateren wanneer de CE-markering wordt aangebracht.
Als een machine ontworpen en gebouwd is om in een potentieel explosieve omgeving te worden gebruikt, moet dit eveneens worden vermeld.
Op de machine moet tevens alle informatie wat betreft de aard ervan worden vermeld die noodzakelijk is voor een veilig gebruik. Deze informatie is onderworpen aan de eisen genoemd in punt 1.7.1.
Wanneer een onderdeel van de machine tijdens het gebruik ervan met behulp van hijs- of hefwerktuigen moet worden verplaatst, moet de massa van dit onderdeel leesbaar, onuitwisbaar en ondubbelzinnig worden aangegeven.
1.7.4. Gebruiksaanwijzing
Bij iedere machine moet een gebruiksaanwijzing zijn gevoegd in de officiële Gemeenschapstaal (of talen) van de lidstaat waar de machine op de markt wordt gebracht en/of in bedrijf gesteld.
De bij de machine gevoegde gebruiksaanwijzing moet een „oorspronkelijke gebruiksaanwijzing” of een „vertaling van de oorspronkelijke gebruiksaanwijzing” zijn; in het laatste geval moet bij de vertaling een „oorspronkelijke gebruiksaanwijzing” zijn gevoegd.
In afwijking hiervan hoeven onderhoudsinstructies die bestemd zijn voor gespecialiseerd personeel dat in zeggenschap werkt van de fabrikant of diens gemachtigde, slechts in één door dat personeel begrepen taal van de Gemeenschap te worden verstrekt.
```

### eu-machinery-directive-2006-42 p-dfff77513e205385d2080f6f (cited by lk-01c7e248-7846-4bb4-bf1a-4bc5d16f078b, lk-48ae7e8d-dcd9-4bf5-8c6f-27d5578a6842, lk-948ca91e-dcf7-4af7-839c-c5e035c80a7a)

```text
De gebruiksaanwijzing moet zijn opgesteld volgens de hierna genoemde uitgangspunten.
1.7.4.1. Algemene uitgangspunten voor het opstellen
a)
De gebruiksaanwijzing moet in één of meer officiële taal (talen) van de Gemeenschap worden opgesteld. De fabrikant of diens gemachtigde voorziet de versie(s) die hij heeft geverifieerd van de vermelding „oorspronkelijke gebruiksaanwijzing”.
b)
Wanneer een „oorspronkelijke gebruiksaanwijzing” in de officiële taal of talen van het land van gebruik ontbreekt, moet een vertaling in die taal of talen worden verstrekt door de fabrikant of diens gemachtigde, dan wel door degene die de machine in het bewuste taalgebied introduceert. Deze vertalingen moeten zijn voorzien van de vermelding „vertaling van de oorspronkelijke gebruiksaanwijzing”.
c)
De inhoud van de gebruiksaanwijzing moet niet alleen uitgaan van het beoogde gebruik van de machine, maar tevens rekening houden met elk redelijkerwijs voorzienbaar verkeerd gebruik daarvan.
d)
Indien de machines voor niet-professionele gebruikers bestemd zijn, moet bij de formulering en de presentatie van de gebruiksaanwijzing rekening worden gehouden met het algemene opleidingsniveau en het inzicht dat men redelijkerwijze van deze gebruikers mag verwachten.
1.7.4.2. Inhoud van de gebruiksaanwijzing
Iedere gebruiksaanwijzing moet, in voorkomend geval, ten minste de volgende informatie bevatten:
a)
firmanaam en volledig adres van de fabrikant en van diens gemachtigde;
b)
typeaanduiding van de machine als aangegeven op de machine zelf, met uitzondering van het serienummer (zie punt 1.7.3);
c)
EG-verklaring van overeenstemming, of een document waarin de inhoud van de EG-verklaring van overeenstemming wordt weergegeven, waarin een opsomming wordt gegeven van de kenmerken van de machine, niet noodzakelijk met inbegrip van het serienummer en een handtekening;
d)
een algemene beschrijving van de machine;
```

### eu-machinery-directive-2006-42 p-a431b80d0c0a20805d0e8622 (cited by lk-01c7e248-7846-4bb4-bf1a-4bc5d16f078b, lk-1ae9a6bc-1c56-441f-8fcf-e5ca297508ed, lk-4250f5ad-0a7d-4c64-85ae-fd11e4ff0ae2, lk-48ae7e8d-dcd9-4bf5-8c6f-27d5578a6842, lk-620aff2c-ff0e-48a6-bae6-846909bee75e, lk-71df37ec-c79f-4c95-b9e3-c92a4ada452b, lk-9177ca79-040f-414d-9f2d-cd4083255d83, lk-948ca91e-dcf7-4af7-839c-c5e035c80a7a)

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

### eu-machinery-directive-2006-42 p-71d07508087de5c8675431d7 (cited by lk-01c7e248-7846-4bb4-bf1a-4bc5d16f078b, lk-1ae9a6bc-1c56-441f-8fcf-e5ca297508ed, lk-4250f5ad-0a7d-4c64-85ae-fd11e4ff0ae2, lk-48ae7e8d-dcd9-4bf5-8c6f-27d5578a6842, lk-620aff2c-ff0e-48a6-bae6-846909bee75e, lk-71df37ec-c79f-4c95-b9e3-c92a4ada452b, lk-9177ca79-040f-414d-9f2d-cd4083255d83, lk-948ca91e-dcf7-4af7-839c-c5e035c80a7a)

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

### eu-machinery-directive-2006-42 p-cf7e10c38af4cbed54665323 (context by lk-01c7e248-7846-4bb4-bf1a-4bc5d16f078b, lk-407cd7be-6c77-43fa-9236-dd635e59e8a7, lk-48ae7e8d-dcd9-4bf5-8c6f-27d5578a6842)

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

### eu-machinery-directive-2006-42 p-a0b6022b364b868c51102e32 (cited by lk-01c7e248-7846-4bb4-bf1a-4bc5d16f078b, lk-407cd7be-6c77-43fa-9236-dd635e59e8a7, lk-48ae7e8d-dcd9-4bf5-8c6f-27d5578a6842)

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

### eu-machinery-directive-2006-42 p-438178ace560d7657e1cf38e (context by lk-01c7e248-7846-4bb4-bf1a-4bc5d16f078b, lk-407cd7be-6c77-43fa-9236-dd635e59e8a7, lk-48ae7e8d-dcd9-4bf5-8c6f-27d5578a6842)

```text
4.
Wanneer de machines ook vallen onder andere richtlijnen, die betrekking hebben op andere aspecten en voorzien in het aanbrengen van de CE-markering, wordt door deze markering aangegeven dat de machines ook aan die andere richtlijnen voldoen.
Wanneer de fabrikant of diens gemachtigde op grond van een of meer van die richtlijnen echter gedurende een overgangsperiode de toe te passen regeling kan kiezen, wordt door de CE-markering uitsluitend aangegeven dat de machine in overeenstemming is met de bepalingen van de door de fabrikant of diens gemachtigde toegepaste richtlijnen. De verwijzingen naar de toegepaste richtlijnen, zoals in het Publicatieblad van de Europese Unie bekendgemaakt, moeten in de EG-verklaring van overeenstemming worden vermeld.
```

### eu-machinery-regulation-2023-1230 p-58f086783b2cfe1429105f78 (context by lk-01c7e248-7846-4bb4-bf1a-4bc5d16f078b, lk-1ae9a6bc-1c56-441f-8fcf-e5ca297508ed, lk-21b93f65-7073-4f69-a052-f746e9b33a11, lk-3ae14b2d-6154-4f3e-af0b-9db0d23fcb2f, lk-3f31831b-fd93-4a46-9056-577177f56dbb, lk-3f8602f0-b49e-470f-81be-25d5a076e2db, lk-407cd7be-6c77-43fa-9236-dd635e59e8a7, lk-4148199d-e014-42e5-86ef-931f2553e7d2, lk-4250f5ad-0a7d-4c64-85ae-fd11e4ff0ae2, lk-48ae7e8d-dcd9-4bf5-8c6f-27d5578a6842, lk-620aff2c-ff0e-48a6-bae6-846909bee75e, lk-71df37ec-c79f-4c95-b9e3-c92a4ada452b, lk-8baf345c-6e8a-4473-8c8a-6c2aa0224018, lk-8e336aaa-c3cc-4ff8-93a7-b8a4b67f616d, lk-8fe82511-ef15-4579-8a5d-a9a8b92df9fb, lk-9177ca79-040f-414d-9f2d-cd4083255d83, lk-926f5c80-c20e-4887-b6cd-07bce4c85412, lk-948ca91e-dcf7-4af7-839c-c5e035c80a7a, lk-98c9babc-f8b9-4c93-ae96-144ad0b0c39f, lk-9c0eb2be-5132-44b7-9330-a1b68c7ba8a1, lk-a5daea2f-f297-486a-9fe5-7ec14428f32a)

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

### eu-machinery-regulation-2023-1230 p-26ead602469a1923ba8f064a (cited by lk-01c7e248-7846-4bb4-bf1a-4bc5d16f078b, lk-1ae9a6bc-1c56-441f-8fcf-e5ca297508ed, lk-21b93f65-7073-4f69-a052-f746e9b33a11, lk-3ae14b2d-6154-4f3e-af0b-9db0d23fcb2f, lk-3f31831b-fd93-4a46-9056-577177f56dbb, lk-3f8602f0-b49e-470f-81be-25d5a076e2db, lk-407cd7be-6c77-43fa-9236-dd635e59e8a7, lk-4148199d-e014-42e5-86ef-931f2553e7d2, lk-4250f5ad-0a7d-4c64-85ae-fd11e4ff0ae2, lk-48ae7e8d-dcd9-4bf5-8c6f-27d5578a6842, lk-620aff2c-ff0e-48a6-bae6-846909bee75e, lk-71df37ec-c79f-4c95-b9e3-c92a4ada452b, lk-8baf345c-6e8a-4473-8c8a-6c2aa0224018, lk-8e336aaa-c3cc-4ff8-93a7-b8a4b67f616d, lk-8fe82511-ef15-4579-8a5d-a9a8b92df9fb, lk-9177ca79-040f-414d-9f2d-cd4083255d83, lk-926f5c80-c20e-4887-b6cd-07bce4c85412, lk-948ca91e-dcf7-4af7-839c-c5e035c80a7a, lk-98c9babc-f8b9-4c93-ae96-144ad0b0c39f, lk-9c0eb2be-5132-44b7-9330-a1b68c7ba8a1, lk-a5daea2f-f297-486a-9fe5-7ec14428f32a)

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

### eu-machinery-regulation-2023-1230 p-bd60525390b43d8906f5cfe8 (cited by lk-01c7e248-7846-4bb4-bf1a-4bc5d16f078b, lk-1ae9a6bc-1c56-441f-8fcf-e5ca297508ed, lk-21b93f65-7073-4f69-a052-f746e9b33a11, lk-3ae14b2d-6154-4f3e-af0b-9db0d23fcb2f, lk-3f31831b-fd93-4a46-9056-577177f56dbb, lk-3f8602f0-b49e-470f-81be-25d5a076e2db, lk-407cd7be-6c77-43fa-9236-dd635e59e8a7, lk-4148199d-e014-42e5-86ef-931f2553e7d2, lk-4250f5ad-0a7d-4c64-85ae-fd11e4ff0ae2, lk-48ae7e8d-dcd9-4bf5-8c6f-27d5578a6842, lk-620aff2c-ff0e-48a6-bae6-846909bee75e, lk-71df37ec-c79f-4c95-b9e3-c92a4ada452b, lk-8baf345c-6e8a-4473-8c8a-6c2aa0224018, lk-8e336aaa-c3cc-4ff8-93a7-b8a4b67f616d, lk-8fe82511-ef15-4579-8a5d-a9a8b92df9fb, lk-9177ca79-040f-414d-9f2d-cd4083255d83, lk-926f5c80-c20e-4887-b6cd-07bce4c85412, lk-948ca91e-dcf7-4af7-839c-c5e035c80a7a, lk-98c9babc-f8b9-4c93-ae96-144ad0b0c39f, lk-9c0eb2be-5132-44b7-9330-a1b68c7ba8a1, lk-a5daea2f-f297-486a-9fe5-7ec14428f32a)

```text
Artikel 52
Overgangsbepalingen
1.
De lidstaten belemmeren niet dat producten die vóór ►C1 20 januari 2027 ◄ overeenkomstig Richtlijn 2006/42/EG in de handel zijn gebracht, op de markt worden aangeboden. Hoofdstuk VI van deze verordening is echter met ingang van ►C1 19 juli 2023 ◄ in plaats van artikel 11 van Richtlijn 2006/42/EG van overeenkomstige toepassing op dergelijke producten, met inbegrip van producten waarvoor al een procedure overeenkomstig dat artikel is ingeleid.
2.
Certificaten van EG-typeonderzoek en goedkeuringsbesluiten die overeenkomstig artikel 12 van Richtlijn 2006/42/EG zijn afgegeven, blijven geldig totdat zij verstrijken.
```

### eu-machinery-regulation-2023-1230 p-ab77056e3d31317fb839b4f1 (context by lk-01c7e248-7846-4bb4-bf1a-4bc5d16f078b, lk-1ae9a6bc-1c56-441f-8fcf-e5ca297508ed, lk-21b93f65-7073-4f69-a052-f746e9b33a11, lk-3ae14b2d-6154-4f3e-af0b-9db0d23fcb2f, lk-3f31831b-fd93-4a46-9056-577177f56dbb, lk-3f8602f0-b49e-470f-81be-25d5a076e2db, lk-407cd7be-6c77-43fa-9236-dd635e59e8a7, lk-4148199d-e014-42e5-86ef-931f2553e7d2, lk-4250f5ad-0a7d-4c64-85ae-fd11e4ff0ae2, lk-48ae7e8d-dcd9-4bf5-8c6f-27d5578a6842, lk-620aff2c-ff0e-48a6-bae6-846909bee75e, lk-71df37ec-c79f-4c95-b9e3-c92a4ada452b, lk-8baf345c-6e8a-4473-8c8a-6c2aa0224018, lk-8e336aaa-c3cc-4ff8-93a7-b8a4b67f616d, lk-8fe82511-ef15-4579-8a5d-a9a8b92df9fb, lk-9177ca79-040f-414d-9f2d-cd4083255d83, lk-926f5c80-c20e-4887-b6cd-07bce4c85412, lk-948ca91e-dcf7-4af7-839c-c5e035c80a7a, lk-98c9babc-f8b9-4c93-ae96-144ad0b0c39f, lk-9c0eb2be-5132-44b7-9330-a1b68c7ba8a1, lk-a5daea2f-f297-486a-9fe5-7ec14428f32a)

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

### eu-machinery-regulation-2023-1230 p-a06daab11490f2b92f419673 (cited by lk-01c7e248-7846-4bb4-bf1a-4bc5d16f078b, lk-1ae9a6bc-1c56-441f-8fcf-e5ca297508ed, lk-21b93f65-7073-4f69-a052-f746e9b33a11, lk-3ae14b2d-6154-4f3e-af0b-9db0d23fcb2f, lk-3f31831b-fd93-4a46-9056-577177f56dbb, lk-3f8602f0-b49e-470f-81be-25d5a076e2db, lk-407cd7be-6c77-43fa-9236-dd635e59e8a7, lk-4148199d-e014-42e5-86ef-931f2553e7d2, lk-4250f5ad-0a7d-4c64-85ae-fd11e4ff0ae2, lk-48ae7e8d-dcd9-4bf5-8c6f-27d5578a6842, lk-620aff2c-ff0e-48a6-bae6-846909bee75e, lk-71df37ec-c79f-4c95-b9e3-c92a4ada452b, lk-8baf345c-6e8a-4473-8c8a-6c2aa0224018, lk-8e336aaa-c3cc-4ff8-93a7-b8a4b67f616d, lk-8fe82511-ef15-4579-8a5d-a9a8b92df9fb, lk-9177ca79-040f-414d-9f2d-cd4083255d83, lk-926f5c80-c20e-4887-b6cd-07bce4c85412, lk-948ca91e-dcf7-4af7-839c-c5e035c80a7a, lk-98c9babc-f8b9-4c93-ae96-144ad0b0c39f, lk-9c0eb2be-5132-44b7-9330-a1b68c7ba8a1, lk-a5daea2f-f297-486a-9fe5-7ec14428f32a)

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

### eu-machinery-regulation-2023-1230 p-675aef8eeba53e2d08597e00 (context by lk-01c7e248-7846-4bb4-bf1a-4bc5d16f078b, lk-1ae9a6bc-1c56-441f-8fcf-e5ca297508ed, lk-21b93f65-7073-4f69-a052-f746e9b33a11, lk-3ae14b2d-6154-4f3e-af0b-9db0d23fcb2f, lk-3f31831b-fd93-4a46-9056-577177f56dbb, lk-3f8602f0-b49e-470f-81be-25d5a076e2db, lk-407cd7be-6c77-43fa-9236-dd635e59e8a7, lk-4148199d-e014-42e5-86ef-931f2553e7d2, lk-4250f5ad-0a7d-4c64-85ae-fd11e4ff0ae2, lk-48ae7e8d-dcd9-4bf5-8c6f-27d5578a6842, lk-620aff2c-ff0e-48a6-bae6-846909bee75e, lk-71df37ec-c79f-4c95-b9e3-c92a4ada452b, lk-8baf345c-6e8a-4473-8c8a-6c2aa0224018, lk-8e336aaa-c3cc-4ff8-93a7-b8a4b67f616d, lk-8fe82511-ef15-4579-8a5d-a9a8b92df9fb, lk-9177ca79-040f-414d-9f2d-cd4083255d83, lk-926f5c80-c20e-4887-b6cd-07bce4c85412, lk-948ca91e-dcf7-4af7-839c-c5e035c80a7a, lk-98c9babc-f8b9-4c93-ae96-144ad0b0c39f, lk-9c0eb2be-5132-44b7-9330-a1b68c7ba8a1, lk-a5daea2f-f297-486a-9fe5-7ec14428f32a)

```text
artikel 50, lid 1, met ingang van ►C1 20 oktober 2026 ◄ ;
c)
```

### eu-machinery-regulation-2023-1230 p-db41a88cfdc049dcde96a703 (context by lk-01c7e248-7846-4bb4-bf1a-4bc5d16f078b, lk-1ae9a6bc-1c56-441f-8fcf-e5ca297508ed, lk-21b93f65-7073-4f69-a052-f746e9b33a11, lk-3ae14b2d-6154-4f3e-af0b-9db0d23fcb2f, lk-3f31831b-fd93-4a46-9056-577177f56dbb, lk-3f8602f0-b49e-470f-81be-25d5a076e2db, lk-407cd7be-6c77-43fa-9236-dd635e59e8a7, lk-4148199d-e014-42e5-86ef-931f2553e7d2, lk-4250f5ad-0a7d-4c64-85ae-fd11e4ff0ae2, lk-48ae7e8d-dcd9-4bf5-8c6f-27d5578a6842, lk-620aff2c-ff0e-48a6-bae6-846909bee75e, lk-71df37ec-c79f-4c95-b9e3-c92a4ada452b, lk-8baf345c-6e8a-4473-8c8a-6c2aa0224018, lk-8e336aaa-c3cc-4ff8-93a7-b8a4b67f616d, lk-8fe82511-ef15-4579-8a5d-a9a8b92df9fb, lk-9177ca79-040f-414d-9f2d-cd4083255d83, lk-926f5c80-c20e-4887-b6cd-07bce4c85412, lk-948ca91e-dcf7-4af7-839c-c5e035c80a7a, lk-98c9babc-f8b9-4c93-ae96-144ad0b0c39f, lk-9c0eb2be-5132-44b7-9330-a1b68c7ba8a1, lk-a5daea2f-f297-486a-9fe5-7ec14428f32a)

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

### eu-machinery-regulation-2023-1230 p-134b4650c569fd5d76d35979 (cited by lk-01c7e248-7846-4bb4-bf1a-4bc5d16f078b, lk-1ae9a6bc-1c56-441f-8fcf-e5ca297508ed, lk-21b93f65-7073-4f69-a052-f746e9b33a11, lk-3ae14b2d-6154-4f3e-af0b-9db0d23fcb2f, lk-3f31831b-fd93-4a46-9056-577177f56dbb, lk-3f8602f0-b49e-470f-81be-25d5a076e2db, lk-407cd7be-6c77-43fa-9236-dd635e59e8a7, lk-4148199d-e014-42e5-86ef-931f2553e7d2, lk-4250f5ad-0a7d-4c64-85ae-fd11e4ff0ae2, lk-48ae7e8d-dcd9-4bf5-8c6f-27d5578a6842, lk-620aff2c-ff0e-48a6-bae6-846909bee75e, lk-71df37ec-c79f-4c95-b9e3-c92a4ada452b, lk-8baf345c-6e8a-4473-8c8a-6c2aa0224018, lk-8e336aaa-c3cc-4ff8-93a7-b8a4b67f616d, lk-8fe82511-ef15-4579-8a5d-a9a8b92df9fb, lk-9177ca79-040f-414d-9f2d-cd4083255d83, lk-926f5c80-c20e-4887-b6cd-07bce4c85412, lk-948ca91e-dcf7-4af7-839c-c5e035c80a7a, lk-98c9babc-f8b9-4c93-ae96-144ad0b0c39f, lk-9c0eb2be-5132-44b7-9330-a1b68c7ba8a1, lk-a5daea2f-f297-486a-9fe5-7ec14428f32a)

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

### eu-machinery-regulation-2023-1230 p-909fa74a6da28427fa26b1fa (context by lk-01c7e248-7846-4bb4-bf1a-4bc5d16f078b, lk-1ae9a6bc-1c56-441f-8fcf-e5ca297508ed, lk-21b93f65-7073-4f69-a052-f746e9b33a11, lk-3ae14b2d-6154-4f3e-af0b-9db0d23fcb2f, lk-3f31831b-fd93-4a46-9056-577177f56dbb, lk-3f8602f0-b49e-470f-81be-25d5a076e2db, lk-407cd7be-6c77-43fa-9236-dd635e59e8a7, lk-4148199d-e014-42e5-86ef-931f2553e7d2, lk-4250f5ad-0a7d-4c64-85ae-fd11e4ff0ae2, lk-48ae7e8d-dcd9-4bf5-8c6f-27d5578a6842, lk-620aff2c-ff0e-48a6-bae6-846909bee75e, lk-71df37ec-c79f-4c95-b9e3-c92a4ada452b, lk-8baf345c-6e8a-4473-8c8a-6c2aa0224018, lk-8e336aaa-c3cc-4ff8-93a7-b8a4b67f616d, lk-8fe82511-ef15-4579-8a5d-a9a8b92df9fb, lk-9177ca79-040f-414d-9f2d-cd4083255d83, lk-926f5c80-c20e-4887-b6cd-07bce4c85412, lk-948ca91e-dcf7-4af7-839c-c5e035c80a7a, lk-98c9babc-f8b9-4c93-ae96-144ad0b0c39f, lk-9c0eb2be-5132-44b7-9330-a1b68c7ba8a1, lk-a5daea2f-f297-486a-9fe5-7ec14428f32a)

```text
Artikel 1
Onderwerp
In deze verordening worden gezondheids- en veiligheidseisen vastgesteld voor het ontwerp en de bouw van machines, verwante producten en niet voltooide machines opdat deze op de markt kunnen worden aangeboden en in bedrijf kunnen worden gesteld, terwijl tegelijkertijd een hoog niveau van bescherming van de gezondheid en veiligheid van personen, met name consumenten en professionele gebruikers, en indien passend huisdieren en eigendommen, alsook in voorkomend geval van het milieu wordt gewaarborgd. In deze verordening worden ook voorschriften vastgesteld voor het vrije verkeer van producten die binnen het toepassingsgebied van deze verordening vallen, in de Unie.
```

### eu-machinery-directive-2006-42 p-c5d9aa3c950b8ca397067b2a (context by lk-01c7e248-7846-4bb4-bf1a-4bc5d16f078b, lk-1ae9a6bc-1c56-441f-8fcf-e5ca297508ed, lk-21b93f65-7073-4f69-a052-f746e9b33a11, lk-3ae14b2d-6154-4f3e-af0b-9db0d23fcb2f, lk-3f31831b-fd93-4a46-9056-577177f56dbb, lk-3f8602f0-b49e-470f-81be-25d5a076e2db, lk-407cd7be-6c77-43fa-9236-dd635e59e8a7, lk-4148199d-e014-42e5-86ef-931f2553e7d2, lk-4250f5ad-0a7d-4c64-85ae-fd11e4ff0ae2, lk-48ae7e8d-dcd9-4bf5-8c6f-27d5578a6842, lk-620aff2c-ff0e-48a6-bae6-846909bee75e, lk-71df37ec-c79f-4c95-b9e3-c92a4ada452b, lk-8baf345c-6e8a-4473-8c8a-6c2aa0224018, lk-8e336aaa-c3cc-4ff8-93a7-b8a4b67f616d, lk-8fe82511-ef15-4579-8a5d-a9a8b92df9fb, lk-9177ca79-040f-414d-9f2d-cd4083255d83, lk-926f5c80-c20e-4887-b6cd-07bce4c85412, lk-948ca91e-dcf7-4af7-839c-c5e035c80a7a, lk-98c9babc-f8b9-4c93-ae96-144ad0b0c39f, lk-9c0eb2be-5132-44b7-9330-a1b68c7ba8a1, lk-a5daea2f-f297-486a-9fe5-7ec14428f32a)

```text
Artikel 25
Intrekking
▼C1
Richtlijn 98/37/EG wordt ingetrokken met ingang van 29 december 2009.
▼B
Verwijzingen naar de ingetrokken richtlijn gelden als verwijzingen naar deze richtlijn en worden gelezen volgens de concordantietabel in bijlage XII.
```

### eu-machinery-directive-2006-42 p-1cca5de0d8dd87bf6fa9d5bb (cited by lk-01c7e248-7846-4bb4-bf1a-4bc5d16f078b, lk-1ae9a6bc-1c56-441f-8fcf-e5ca297508ed, lk-21b93f65-7073-4f69-a052-f746e9b33a11, lk-3ae14b2d-6154-4f3e-af0b-9db0d23fcb2f, lk-3f31831b-fd93-4a46-9056-577177f56dbb, lk-3f8602f0-b49e-470f-81be-25d5a076e2db, lk-407cd7be-6c77-43fa-9236-dd635e59e8a7, lk-4148199d-e014-42e5-86ef-931f2553e7d2, lk-4250f5ad-0a7d-4c64-85ae-fd11e4ff0ae2, lk-48ae7e8d-dcd9-4bf5-8c6f-27d5578a6842, lk-620aff2c-ff0e-48a6-bae6-846909bee75e, lk-71df37ec-c79f-4c95-b9e3-c92a4ada452b, lk-8baf345c-6e8a-4473-8c8a-6c2aa0224018, lk-8e336aaa-c3cc-4ff8-93a7-b8a4b67f616d, lk-8fe82511-ef15-4579-8a5d-a9a8b92df9fb, lk-9177ca79-040f-414d-9f2d-cd4083255d83, lk-926f5c80-c20e-4887-b6cd-07bce4c85412, lk-948ca91e-dcf7-4af7-839c-c5e035c80a7a, lk-98c9babc-f8b9-4c93-ae96-144ad0b0c39f, lk-9c0eb2be-5132-44b7-9330-a1b68c7ba8a1, lk-a5daea2f-f297-486a-9fe5-7ec14428f32a)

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

### eu-machinery-directive-2006-42 p-bb8064710bb3c640aaf123ed (cited by lk-01c7e248-7846-4bb4-bf1a-4bc5d16f078b, lk-1ae9a6bc-1c56-441f-8fcf-e5ca297508ed, lk-21b93f65-7073-4f69-a052-f746e9b33a11, lk-3ae14b2d-6154-4f3e-af0b-9db0d23fcb2f, lk-3f31831b-fd93-4a46-9056-577177f56dbb, lk-3f8602f0-b49e-470f-81be-25d5a076e2db, lk-407cd7be-6c77-43fa-9236-dd635e59e8a7, lk-4148199d-e014-42e5-86ef-931f2553e7d2, lk-4250f5ad-0a7d-4c64-85ae-fd11e4ff0ae2, lk-48ae7e8d-dcd9-4bf5-8c6f-27d5578a6842, lk-620aff2c-ff0e-48a6-bae6-846909bee75e, lk-71df37ec-c79f-4c95-b9e3-c92a4ada452b, lk-8baf345c-6e8a-4473-8c8a-6c2aa0224018, lk-8e336aaa-c3cc-4ff8-93a7-b8a4b67f616d, lk-8fe82511-ef15-4579-8a5d-a9a8b92df9fb, lk-9177ca79-040f-414d-9f2d-cd4083255d83, lk-926f5c80-c20e-4887-b6cd-07bce4c85412, lk-948ca91e-dcf7-4af7-839c-c5e035c80a7a, lk-98c9babc-f8b9-4c93-ae96-144ad0b0c39f, lk-9c0eb2be-5132-44b7-9330-a1b68c7ba8a1, lk-a5daea2f-f297-486a-9fe5-7ec14428f32a)

```text
Artikel 27
Uitzondering
De lidstaten kunnen tot 29 juni 2011 het op de markt brengen en in bedrijf stellen toestaan van draagbare bevestigingswerktuigen met explosieve lading en andere slagwerktuigen die in overeenstemming zijn met de op de datum van aanneming van deze richtlijn vigerende nationale voorschriften.
```

### eu-machinery-directive-2006-42 p-a8cf2320dd6bf00fd05b0266 (cited by lk-1ae9a6bc-1c56-441f-8fcf-e5ca297508ed, lk-4250f5ad-0a7d-4c64-85ae-fd11e4ff0ae2, lk-620aff2c-ff0e-48a6-bae6-846909bee75e, lk-71df37ec-c79f-4c95-b9e3-c92a4ada452b, lk-8e336aaa-c3cc-4ff8-93a7-b8a4b67f616d, lk-9177ca79-040f-414d-9f2d-cd4083255d83)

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

### eu-machinery-directive-2006-42 p-8eac84e920379f74701b5735 (cited by lk-1ae9a6bc-1c56-441f-8fcf-e5ca297508ed, lk-4250f5ad-0a7d-4c64-85ae-fd11e4ff0ae2, lk-8e336aaa-c3cc-4ff8-93a7-b8a4b67f616d, lk-8fe82511-ef15-4579-8a5d-a9a8b92df9fb)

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

### eu-machinery-directive-2006-42 p-17ee87b7c08941e625916232 (cited by lk-3ae14b2d-6154-4f3e-af0b-9db0d23fcb2f)

```text
02006L0042 — NL — 30.05.2026 — 006.001
Onderstaande tekst dient louter ter informatie en is juridisch niet bindend. De EU-instellingen zijn niet aansprakelijk voor de inhoud. Alleen de besluiten die zijn gepubliceerd in het Publicatieblad van de Europese Unie (te raadplegen in EUR-Lex) zijn authentiek. Deze officiële versies zijn rechtstreeks toegankelijk via de links in dit document
►B
RICHTLIJN 2006/42/EG VAN HET EUROPEES PARLEMENT EN DE RAAD
van 17 mei 2006
betreffende machines en tot wijziging van Richtlijn 95/16/EG (herschikking)
(Voor de EER relevante tekst)
(PB L 157 van 9.6.2006, blz. 24)
Gewijzigd bij:
Publicatieblad
nr.
blz.
datum
►M1
VERORDENING (EG) Nr. 596/2009 VAN HET EUROPEES PARLEMENT EN DE RAAD van 18 juni 2009
L 188
14
18.7.2009
►M2
RICHTLIJN 2009/127/EG VAN HET EUROPEES PARLEMENT EN DE RAAD van 21 oktober 2009
```

### eu-machinery-directive-2006-42 p-bf931c351657fab9e6221589 (context by lk-3ae14b2d-6154-4f3e-af0b-9db0d23fcb2f)

```text
L 310
29
25.11.2009
►M3
VERORDENING (EU) Nr. 167/2013 VAN HET EUROPEES PARLEMENT EN DE RAAD van 5 februari 2013
L 60
1
2.3.2013
►M4
RICHTLIJN 2014/33/EU VAN HET EUROPEES PARLEMENT EN DE RAAD van 26 februari 2014
L 96
251
29.3.2014
►M5
VERORDENING (EU) 2019/1243 VAN HET EUROPEES PARLEMENT EN DE RAAD van 20 juni 2019
L 198
241
25.7.2019
►M6
RICHTLIJN (EU) 2024/2749 VAN HET EUROPEES PARLEMENT EN DE RAAD van 9 oktober 2024
```

### eu-machinery-directive-2006-42 p-08e9d744b30d176880638d72 (context by lk-3f31831b-fd93-4a46-9056-577177f56dbb, lk-926f5c80-c20e-4887-b6cd-07bce4c85412, lk-98c9babc-f8b9-4c93-ae96-144ad0b0c39f)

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

### eu-machinery-directive-2006-42 p-f035a7b7ccec3d744a6c5cea (cited by lk-3f31831b-fd93-4a46-9056-577177f56dbb, lk-926f5c80-c20e-4887-b6cd-07bce4c85412)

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

### eu-machinery-directive-2006-42 p-78ba41d93c7fd1f22faeee60 (context by lk-3f31831b-fd93-4a46-9056-577177f56dbb, lk-926f5c80-c20e-4887-b6cd-07bce4c85412)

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

### eu-machinery-directive-2006-42 p-bffae9e99e94336ffb6b10ff (context by lk-3f8602f0-b49e-470f-81be-25d5a076e2db, lk-a5daea2f-f297-486a-9fe5-7ec14428f32a)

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

### eu-machinery-directive-2006-42 p-d072b41dd7eb81ac3a8e47cf (context by lk-8baf345c-6e8a-4473-8c8a-6c2aa0224018)

```text
de documentatie over de risicobeoordeling waaruit de gevolgde procedure blijkt, met inbegrip van de volgende gegevens:
i)
de essentiële gezondheids- en veiligheidseisen van deze richtlijn die van toepassing en vervuld zijn,
ii)
de beschrijving van de beschermende maatregelen die zijn toegepast om vastgestelde gevaren weg te nemen of onderkende risico's te verminderen en, in voorkomend geval, informatie over de restrisico's,
iii)
de normen en overige toegepaste technische specificaties die zijn toegepast, met opgave van de essentiële gezondheids- en veiligheidseisen die daaronder vallen,
iv)
technische verslagen met de resultaten van de proeven die door de fabrikant dan wel een door hem of zijn gemachtigde gekozen bevoegde instantie zijn verricht,
v)
kopie van de montagehandleiding van de niet voltooide machine;
b)
in geval van serieproductie, de interne bepalingen die worden toegepast om de overeenstemming van de niet voltooide machine met de toepasselijke essentiële gezondheids- en veiligheidseisen te handhaven.
De fabrikant moet het nodige onderzoek verrichten en de nodige proeven uitvoeren met betrekking tot de componenten, de accessoires of de niet voltooide machine om vast te stellen of deze op grond van haar ontwerp en bouw veilig gemonteerd en gebruikt kan worden. De ter zake dienende verslagen en resultaten worden in het technische dossier opgenomen.
De betrokken technische informatie moet ten minste tot tien jaar na de bouwdatum van de niet voltooide machine of, bij serieproductie, van de laatst geproduceerde eenheid daarvan beschikbaar zijn en desgevraagd aan de bevoegde autoriteiten van de lidstaten worden voorgelegd. Deze documenten hoeven zich niet op het grondgebied van de Gemeenschap te bevinden en hoeven ook niet permanent in materiële vorm voorhanden te zijn. Wel moeten de documenten door de in de inbouwverklaring aangewezen persoon bijeengebracht en aan de bevoegde autoriteit overgelegd kunnen worden.
Het niet-overleggen van de betrokken technische documenten na een naar behoren met redenen omkleed verzoek van de bevoegde nationale autoriteiten kan voldoende reden zijn voor twijfel omtrent de verklaarde overeenstemming van de niet voltooide machine met de toepasselijke essentiële gezondheids- en veiligheidseisen.
BIJLAGE VIII
Beoordeling van de overeenstemming met interne controle van de bouw van een machine
1. Deze bijlage beschrijft de procedure volgens welke de fabrikant of diens gemachtigde die de in de punten 2 en 3 bedoelde verplichtingen moet nakomen, garandeert en verklaart dat de betrokken machine aan de desbetreffende eisen van deze richtlijn voldoet.
2. Voor ieder van de serie in kwestie representatief type stelt de fabrikant of diens gemachtigde een technisch dossier als bedoeld in bijlage VII, onder a samen.
```

### eu-machinery-directive-2006-42 p-ab43fd43555fe8f7b0e3a9bf (cited by lk-8baf345c-6e8a-4473-8c8a-6c2aa0224018)

```text
3. De fabrikant moet alle nodige maatregelen nemen opdat het fabricageproces waarborgt dat de gebouwde machines in overeenstemming zijn met het technische dossier als bedoeld in bijlage VII, onder a en met de eisen van deze richtlijn.
BIJLAGE IX
EG-typeonderzoek
EG-typeonderzoek: de handeling waarbij een aangemelde instantie vaststelt en verklaart dat een representatief model van de in bijlage IV bedoelde machine (hierna „het type” genoemd) aan de bepalingen van deze richtlijn voldoet.
1. Voor ieder type stelt de fabrikant of diens gemachtigde een technisch dossier als bedoeld in bijlage VII, onder A, samen.
2. Voor ieder type vraagt de fabrikant of diens gemachtigde bij een aangemelde instantie van zijn keuze een EG-typeonderzoek aan.
De aanvraag omvat:
—
naam en adres van de fabrikant en, in voorkomend geval, van diens gemachtigde,
—
een schriftelijke verklaring dat er geen gelijkluidende aanvraag bij een andere aangemelde instantie is ingediend,
—
het technische dossier.
Bovendien stelt de aanvrager een exemplaar van het type ter beschikking van de aangemelde instantie. De aangemelde instantie kan om meer exemplaren verzoeken indien dit nodig is voor het keuringsprogramma.
3. De aangemelde instantie verricht de volgende handelingen:
3.1.
onderzoekt het technische dossier, controleert of het type in overeenstemming hiermee is vervaardigd en identificeert de onderdelen die zijn ontworpen overeenkomstig de toepasselijke bepalingen van de in artikel 7, lid 2, bedoelde normen, alsook de onderdelen die zijn ontworpen zonder dat de desbetreffende bepalingen van die normen in acht werden genomen;
3.2.
verricht of geeft opdracht tot het verrichten van passende controles, metingen en proeven om na te gaan of de door de fabrikant gekozen oplossingen aan de essentiële gezondheids- en veiligheidseisen van de richtlijn voldoen ingeval de in artikel 7, lid 2, bedoelde normen niet zijn toegepast;
3.3.
```

### eu-machinery-directive-2006-42 p-6e01967bb1a7c01ea9cb11ff (context by lk-8baf345c-6e8a-4473-8c8a-6c2aa0224018)

```text
verricht of geeft opdracht tot het verrichten van passende controles, metingen en proeven om, indien de in artikel 7, lid 2, bedoelde geharmoniseerde normen zijn gehanteerd, na te gaan of deze ook daadwerkelijk zijn toegepast;
3.4.
stelt in overleg met de aanvrager de plaats vast waar wordt gecontroleerd of het type gebouwd is in overeenstemming met het betrokken technische dossier en waar de noodzakelijke onderzoeken, metingen en proeven zullen worden verricht.
4. Indien het type aan de bepalingen van deze richtlijn voldoet, verstrekt de aangemelde instantie een verklaring van EG-typeonderzoek aan de aanvrager. Op de verklaring staan de naam en het adres van de fabrikant en diens gemachtigde, de nodige gegevens ter identificatie van het goedgekeurde type, de controlebevindingen en de eventuele voorwaarden waaronder de verklaring geldig is.
De fabrikant en de aangemelde instantie bewaren gedurende 15 jaar, te rekenen vanaf de datum van afgifte van de verklaring, een afschrift van deze verklaring, het technische dossier, alsmede alle hierop betrekking hebbende documenten.
5. Indien het type niet aan de bepalingen van deze richtlijn voldoet, weigert de aangemelde instantie de aanvrager een verklaring van EG-typeonderzoek te verstrekken en motiveert zij de weigering uitvoerig. Zij stelt de aanvrager, de overige aangemelde instanties en de lidstaat die haar heeft aangemeld in kennis. Er moet in een beroepsprocedure worden voorzien.
6. De aanvrager stelt de aangemelde instantie die het technische dossier betreffende de verklaring van EG-typeonderzoek in bezit heeft, in kennis van alle aan het goedgekeurde type aangebrachte wijzigingen. De aangemelde instantie onderzoekt deze wijzigingen en bevestigt dan de geldigheid van de bestaande verklaring van EG-typeonderzoek, of stelt een nieuwe verklaring op indien de overeenstemming met de essentiële gezondheids- en veiligheidseisen of met de bedoelde gebruiksvoorwaarden van het type door deze wijzigingen in het geding kan komen.
7. De Commissie, de lidstaten en de overige aangemelde instanties kunnen desgewenst een afschrift van de verklaringen van EG-typeonderzoek krijgen. Als zij hiertoe een met redenen omkleed verzoek indienen, kunnen de Commissie en de lidstaten ook een afschrift van het technische dossier en van de resultaten van door de aangemelde instantie uitgevoerde onderzoeken krijgen.
8. De dossiers en de briefwisseling betreffende de EG-typeonderzoeksprocedures worden opgesteld in de officiële Gemeenschapstaal/talen van de lidstaat waar de aangemelde instantie gevestigd is, dan wel in een door deze instantie geaccepteerde officiële Gemeenschapstaal.
9. Geldigheid van de verklaring van EG-typeonderzoek
9.1. De aangemelde instantie draagt de permanente verantwoordelijkheid om ervoor te zorgen dat de verklaring van EG-typeonderzoek geldig blijft. Zij brengt de fabrikant op de hoogte van elke belangrijke wijziging die gevolgen kan hebben voor de geldigheid van de verklaring. De aangemelde instantie trekt verklaringen die niet meer geldig zijn in.
9.2. De fabrikant van de machine in kwestie draagt de permanente verantwoordelijkheid om ervoor te zorgen dat de betrokken machine aan de desbetreffende stand van de techniek voldoet.
9.3. De fabrikant verzoekt de aangemelde instantie om de geldigheid van de verklaring van EG-typeonderzoek elke vijf jaar te evalueren.
Indien de aangemelde instantie oordeelt dat, rekening houdend met de stand van de techniek, de verklaring geldig blijft, verlengt zij de geldigheidsduur van de verklaring voor een nieuwe periode van vijf jaar.
De fabrikant en de aangemelde instantie bewaren een afschrift van deze verklaring, van het technische dossier en van alle desbetreffende documenten voor een periode van 15 jaar na de datum waarop de verklaring is afgegeven.
9.4. Indien de geldigheid van een verklaring van EG-typeonderzoek niet wordt verlengd, stopt de fabrikant het in de handel brengen van de betrokken machine.
BIJLAGE X
Volledige kwaliteitsborging
Deze bijlage beschrijft de beoordeling van de overeenstemming van de in bijlage IV bedoelde machines door middel van een systeem voor volledige kwaliteitsborging. Het beschrijft de procedure op grond waarvan een aangemelde instantie het kwaliteitssysteem evalueert en goedkeurt, en toeziet op de toepassing ervan.
1. De fabrikant hanteert een goedgekeurd kwaliteitssysteem voor ontwerp, fabricage, eindcontrole en testen als omschreven in punt 2 en is onderworpen aan het in punt 3 omschreven toezicht.
```

### eu-machinery-directive-2006-42 p-0ef08b2d1e7b272becc6842d (context by lk-8baf345c-6e8a-4473-8c8a-6c2aa0224018)

```text
Wanneer een machine niet met de richtlijn in overeenstemming is en toch van de CE-markering is voorzien, neemt de bevoegde lidstaat passende maatregelen jegens degene die de markering heeft aangebracht en stelt hij de Commissie hiervan in kennis. De Commissie stelt de andere lidstaten in kennis.
6.
De Commissie ziet erop toe dat de lidstaten van het verloop en de resultaten van de procedure op de hoogte worden gehouden.
```

### eu-machinery-directive-2006-42 p-714b1e2d02c98a6600f7bfe6 (cited by lk-8baf345c-6e8a-4473-8c8a-6c2aa0224018)

```text
Artikel 12
Procedures voor de overeenstemmingsbeoordeling van machines
1.
Met het oog op certificatie van overeenstemming van een machine met de bepalingen van deze richtlijn, past de fabrikant of diens gemachtigde een van de in de leden 2, 3 en 4 beschreven procedures voor de beoordeling van de overeenstemming toe.
2.
Wanneer de machine niet in bijlage IV wordt genoemd, past de fabrikant of diens gemachtigde de in bijlage VIII bedoelde overeenstemmingsbeoordelingsprocedure met interne controle van de productie van machines toe.
3.
Wanneer de machine in bijlage IV wordt genoemd en de machine overeenkomstig de in artikel 7, lid 2, bedoelde, geharmoniseerde normen is gebouwd, past de fabrikant of diens gemachtigde, op voorwaarde dat de geharmoniseerde normen alle relevante essentiële gezondheids- en veiligheidseisen dekken, een van de volgende procedures toe:
a)
de in bijlage VIII bedoelde procedure voor overeenstemmingsbeoordeling met interne controle van de productie van machines;
b)
de in bijlage IX omschreven procedure voor het EG-typeonderzoek, plus de interne controle van de productie van machines bedoeld in punt 3 van bijlage VIII;
c)
de in bijlage X omschreven procedure voor volledige kwaliteitsborging.
4.
Wanneer de machine in bijlage IV wordt genoemd en de machine niet of slechts gedeeltelijk overeenkomstig de in artikel 7, lid 2, bedoelde, geharmoniseerde normen is gebouwd, dan wel wanneer de geharmoniseerde normen niet alle relevante essentiële gezondheids- en veiligheidseisen dekken of er voor de machine in kwestie geen geharmoniseerde normen bestaan, past de fabrikant of diens gemachtigde een van de volgende procedures toe:
a)
de in bijlage IX omschreven procedure voor het EG-typeonderzoek, plus de interne controle van de productie van machines bedoeld in punt 3 van bijlage VIII;
b)
de in bijlage X omschreven procedure voor volledige kwaliteitsborging.
```

### eu-machinery-directive-2006-42 p-c916cc9bf09ef413d5277737 (context by lk-8baf345c-6e8a-4473-8c8a-6c2aa0224018)

```text
Artikel 13
Procedure voor niet voltooide machines
1.
De fabrikant of diens gemachtigde moet, alvorens een niet voltooide machine in de handel te brengen, zich ervan vergewissen dat:
a)
de relevante technische documenten zoals beschreven in bijlage VII, deel B, worden opgesteld;
b)
de montagehandleiding zoals beschreven in bijlage VI wordt opgesteld;
c)
een inbouwverklaring zoals beschreven in bijlage II, deel 1, onder B, is opgesteld.
2.
De montagehandleiding en de inbouwverklaring moeten bij de niet voltooide machine zijn gevoegd totdat de inbouw is geschied, en vervolgens deel uitmaken van het technische dossier van de afgewerkte machine.
```

### eu-machinery-directive-2006-42 p-8056bf42a507472fe3f1817a (cited by lk-8e336aaa-c3cc-4ff8-93a7-b8a4b67f616d, lk-8fe82511-ef15-4579-8a5d-a9a8b92df9fb)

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

### eu-machinery-directive-2006-42 p-62d69c2fe0bee7b26a22ae0a (context by lk-8e336aaa-c3cc-4ff8-93a7-b8a4b67f616d, lk-8fe82511-ef15-4579-8a5d-a9a8b92df9fb)

```text
Artikel 28
Inwerkingtreding
Deze richtlijn treedt in werking op de twintigste dag volgende op die van haar bekendmaking in het Publicatieblad van de Europese Unie.
```

### eu-machinery-directive-2006-42 p-7e8f0b6a9500190c8da4313d (context by lk-8fe82511-ef15-4579-8a5d-a9a8b92df9fb)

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

### eu-machinery-directive-2006-42 p-b22e0002183a0e61222d75ab (context by lk-98c9babc-f8b9-4c93-ae96-144ad0b0c39f)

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

### eu-machinery-directive-2006-42 p-5ce1c2c4c0402e201ec1f653 (cited by lk-98c9babc-f8b9-4c93-ae96-144ad0b0c39f)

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

### eu-machinery-directive-2006-42 p-851996009f9512abcb30cabd (context by lk-9c0eb2be-5132-44b7-9330-a1b68c7ba8a1)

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

### eu-machinery-directive-2006-42 p-bac9f24bd11e80fc2b7a7fd3 (cited by lk-9c0eb2be-5132-44b7-9330-a1b68c7ba8a1)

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

### eu-machinery-directive-2006-42 p-70d911b07c1b2c4e88260444 (context by lk-9c0eb2be-5132-44b7-9330-a1b68c7ba8a1)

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

### eu-machinery-directive-2006-42 p-59600590ae86543e3ea22cbb (context by lk-a5daea2f-f297-486a-9fe5-7ec14428f32a)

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

### eu-machinery-directive-2006-42 p-a27051d422b400d1e9eb18f8 (cited by lk-a5daea2f-f297-486a-9fe5-7ec14428f32a)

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

