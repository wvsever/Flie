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

## lk-01c7e248-7846-4bb4-bf1a-4bc5d16f078b

- inputSha256: `02a1b8a231ebe291012023fec5c505585ec09012fa17a7fe03de90012502a0a1`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-2cb9fcd940e7ce337e75082a (context), eu-machinery-directive-2006-42/p-dfff77513e205385d2080f6f (cited), eu-machinery-directive-2006-42/p-a431b80d0c0a20805d0e8622 (cited), eu-machinery-directive-2006-42/p-71d07508087de5c8675431d7 (context), eu-machinery-directive-2006-42/p-cf7e10c38af4cbed54665323 (context), eu-machinery-directive-2006-42/p-a0b6022b364b868c51102e32 (cited), eu-machinery-directive-2006-42/p-438178ace560d7657e1cf38e (context), eu-machinery-regulation-2023-1230/p-58f086783b2cfe1429105f78 (context), eu-machinery-regulation-2023-1230/p-26ead602469a1923ba8f064a (cited), eu-machinery-regulation-2023-1230/p-bd60525390b43d8906f5cfe8 (cited), eu-machinery-regulation-2023-1230/p-ab77056e3d31317fb839b4f1 (context), eu-machinery-regulation-2023-1230/p-a06daab11490f2b92f419673 (cited), eu-machinery-regulation-2023-1230/p-675aef8eeba53e2d08597e00 (context), eu-machinery-regulation-2023-1230/p-db41a88cfdc049dcde96a703 (context), eu-machinery-regulation-2023-1230/p-134b4650c569fd5d76d35979 (cited), eu-machinery-regulation-2023-1230/p-909fa74a6da28427fa26b1fa (context)

```json
{"schemaVersion":"1.2.0","id":"lk-01c7e248-7846-4bb4-bf1a-4bc5d16f078b","kind":"obligation","title":"Machinery instructions: information on residual risks (Directive 2006/42/EC, Annex I, point 1.7.4.2(l))","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-dfff77513e205385d2080f6f","quote":"Iedere gebruiksaanwijzing moet, in voorkomend geval, ten minste de volgende informatie bevatten:"},{"id":"e2","sourceId":"eu-machinery-directive-2006-42","passageId":"p-a431b80d0c0a20805d0e8622","quote":"informatie over de restrisico's die, ondanks de geïntegreerde veiligheid bij het ontwerp van de machine en de genomen beschermingsmaatregelen en bijkomende voorzieningen, blijven bestaan;"},{"id":"e3","sourceId":"eu-machinery-directive-2006-42","passageId":"p-a0b6022b364b868c51102e32","quote":"De fabrikant of diens gemachtigde moet, alvorens een machine in de handel te brengen en/of in bedrijf te stellen:"},{"id":"e4","sourceId":"eu-machinery-directive-2006-42","passageId":"p-a0b6022b364b868c51102e32","quote":"inzonderheid de noodzakelijke informatie verstrekken, zoals de gebruiksaanwijzing;"},{"id":"e5","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-26ead602469a1923ba8f064a","quote":"Richtlijn 2006/42/EG wordt met ingang van ►C1 20 januari 2027 ◄ ingetrokken."},{"id":"e6","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a06daab11490f2b92f419673","quote":"Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ ."},{"id":"e7","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-bd60525390b43d8906f5cfe8","quote":"De lidstaten belemmeren niet dat producten die vóór ►C1 20 januari 2027 ◄ overeenkomstig Richtlijn 2006/42/EG in de handel zijn gebracht, op de markt worden aangeboden."},{"id":"e8","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-134b4650c569fd5d76d35979","quote":"Rectificatie, PB L 169, 4.7.2023, blz. 35 ((EU) 2023/1230)"}],"actor":{"text":"Manufacturer of the machinery or its authorised representative, who must provide the necessary information, such as the instructions, before placing the machinery on the market and/or putting it into service (Article 5(1)(c)).","evidenceIds":["e3","e4"]},"action":{"text":"The instructions must contain information on the residual risks that remain despite the inherently safe design of the machinery and the safeguarding and complementary protective measures adopted.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Where applicable ('in voorkomend geval'), every set of instructions must contain at least ('ten minste') the information listed in Annex I, point 1.7.4.2.","evidenceIds":["e1"]}],"timing":[{"text":"Before the machinery is placed on the market and/or put into service.","evidenceIds":["e3","e4"]},{"text":"Last day: 19 January 2027. Regulation (EU) 2023/1230 repeals Directive 2006/42/EC with effect from 20 January 2027 (Article 51(2); date as corrected by corrigendum C1, OJ L 169, 4.7.2023, p. 35).","evidenceIds":["e5","e8"]},{"text":"From 20 January 2027 Regulation (EU) 2023/1230 applies (Article 54). Its corresponding requirement is not stated in this record.","evidenceIds":["e6"]},{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e7"]}],"limitations":["The Directive is addressed to the Member States; the Belgian transposition is not archived and was not read, so the Belgian wording and applicability stay unknown. Manufacturer documentation duties are not automatically site employer duties.","Source: archived Dutch consolidated text of Directive 2006/42/EC and archived Dutch text of Regulation (EU) 2023/1230 with corrigendum marker C1; amendments not in the archived copies stay unknown. Research proposition, not an executable compliance rule. Empty exceptions do not establish that none exist.","Split on 2026-12-26 from lk-8a9d8bf1-3143-4f02-ae1d-39d0519b6f21: point (l) of Annex I, point 1.7.4.2.","Article 52(1) of Regulation (EU) 2023/1230 covers products placed on the market before 20 January 2027. It does not mention machinery that is first put into service from that day without having been placed on the market, such as machinery made for own use."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-8a9d8bf1-3143-4f02-ae1d-39d0519b6f21","evidenceIds":["e2"],"note":"Atomic successor: Annex I, point 1.7.4.2(l)."}],"legalValidity":{"applicationUntil":{"status":"KNOWN","value":"2027-01-20","evidenceIds":["e5","e8"],"note":"Exclusive; the last day is 19 January 2027. Regulation (EU) 2023/1230, Article 51(2), repeals the Directive with effect from 20 January 2027, the date as corrected by corrigendum C1. The start of application is not recorded here."},"transitional":[{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e7"]}],"verifiedOn":"2026-12-26"}}
```

## lk-48ae7e8d-dcd9-4bf5-8c6f-27d5578a6842

- inputSha256: `925775b3ea1015306282d76884bf8dc4ae605a4182c40565cde07caf82ef6361`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-2cb9fcd940e7ce337e75082a (context), eu-machinery-directive-2006-42/p-dfff77513e205385d2080f6f (cited), eu-machinery-directive-2006-42/p-a431b80d0c0a20805d0e8622 (cited), eu-machinery-directive-2006-42/p-71d07508087de5c8675431d7 (context), eu-machinery-directive-2006-42/p-cf7e10c38af4cbed54665323 (context), eu-machinery-directive-2006-42/p-a0b6022b364b868c51102e32 (cited), eu-machinery-directive-2006-42/p-438178ace560d7657e1cf38e (context), eu-machinery-regulation-2023-1230/p-58f086783b2cfe1429105f78 (context), eu-machinery-regulation-2023-1230/p-26ead602469a1923ba8f064a (cited), eu-machinery-regulation-2023-1230/p-bd60525390b43d8906f5cfe8 (cited), eu-machinery-regulation-2023-1230/p-ab77056e3d31317fb839b4f1 (context), eu-machinery-regulation-2023-1230/p-a06daab11490f2b92f419673 (cited), eu-machinery-regulation-2023-1230/p-675aef8eeba53e2d08597e00 (context), eu-machinery-regulation-2023-1230/p-db41a88cfdc049dcde96a703 (context), eu-machinery-regulation-2023-1230/p-134b4650c569fd5d76d35979 (cited), eu-machinery-regulation-2023-1230/p-909fa74a6da28427fa26b1fa (context)

```json
{"schemaVersion":"1.2.0","id":"lk-48ae7e8d-dcd9-4bf5-8c6f-27d5578a6842","kind":"obligation","title":"Machinery instructions: protective measures to be taken by the user, including PPE where appropriate (Directive 2006/42/EC, Annex I, point 1.7.4.2(m))","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-dfff77513e205385d2080f6f","quote":"Iedere gebruiksaanwijzing moet, in voorkomend geval, ten minste de volgende informatie bevatten:"},{"id":"e2","sourceId":"eu-machinery-directive-2006-42","passageId":"p-a431b80d0c0a20805d0e8622","quote":"instructies inzake de door de gebruiker te nemen beschermende maatregelen, waaronder, in voorkomend geval, de te voorziene persoonlijke-beschermingsuitrusting;"},{"id":"e3","sourceId":"eu-machinery-directive-2006-42","passageId":"p-a0b6022b364b868c51102e32","quote":"De fabrikant of diens gemachtigde moet, alvorens een machine in de handel te brengen en/of in bedrijf te stellen:"},{"id":"e4","sourceId":"eu-machinery-directive-2006-42","passageId":"p-a0b6022b364b868c51102e32","quote":"inzonderheid de noodzakelijke informatie verstrekken, zoals de gebruiksaanwijzing;"},{"id":"e5","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-26ead602469a1923ba8f064a","quote":"Richtlijn 2006/42/EG wordt met ingang van ►C1 20 januari 2027 ◄ ingetrokken."},{"id":"e6","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a06daab11490f2b92f419673","quote":"Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ ."},{"id":"e7","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-bd60525390b43d8906f5cfe8","quote":"De lidstaten belemmeren niet dat producten die vóór ►C1 20 januari 2027 ◄ overeenkomstig Richtlijn 2006/42/EG in de handel zijn gebracht, op de markt worden aangeboden."},{"id":"e8","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-134b4650c569fd5d76d35979","quote":"Rectificatie, PB L 169, 4.7.2023, blz. 35 ((EU) 2023/1230)"}],"actor":{"text":"Manufacturer of the machinery or its authorised representative, who must provide the necessary information, such as the instructions, before placing the machinery on the market and/or putting it into service (Article 5(1)(c)).","evidenceIds":["e3","e4"]},"action":{"text":"The instructions must contain instructions on the protective measures to be taken by the user, including, where appropriate, the personal protective equipment to be provided.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Where applicable ('in voorkomend geval'), every set of instructions must contain at least ('ten minste') the information listed in Annex I, point 1.7.4.2.","evidenceIds":["e1"]},{"text":"Personal protective equipment is to be named only where appropriate ('in voorkomend geval').","evidenceIds":["e2"]}],"timing":[{"text":"Before the machinery is placed on the market and/or put into service.","evidenceIds":["e3","e4"]},{"text":"Last day: 19 January 2027. Regulation (EU) 2023/1230 repeals Directive 2006/42/EC with effect from 20 January 2027 (Article 51(2); date as corrected by corrigendum C1, OJ L 169, 4.7.2023, p. 35).","evidenceIds":["e5","e8"]},{"text":"From 20 January 2027 Regulation (EU) 2023/1230 applies (Article 54). Its corresponding requirement is not stated in this record.","evidenceIds":["e6"]},{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e7"]}],"limitations":["The Directive is addressed to the Member States; the Belgian transposition is not archived and was not read, so the Belgian wording and applicability stay unknown. Manufacturer documentation duties are not automatically site employer duties.","Source: archived Dutch consolidated text of Directive 2006/42/EC and archived Dutch text of Regulation (EU) 2023/1230 with corrigendum marker C1; amendments not in the archived copies stay unknown. Research proposition, not an executable compliance rule. Empty exceptions do not establish that none exist.","Split on 2026-12-26 from lk-8a9d8bf1-3143-4f02-ae1d-39d0519b6f21: point (m) of Annex I, point 1.7.4.2.","Article 52(1) of Regulation (EU) 2023/1230 covers products placed on the market before 20 January 2027. It does not mention machinery that is first put into service from that day without having been placed on the market, such as machinery made for own use."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-8a9d8bf1-3143-4f02-ae1d-39d0519b6f21","evidenceIds":["e2"],"note":"Atomic successor: Annex I, point 1.7.4.2(m)."}],"legalValidity":{"applicationUntil":{"status":"KNOWN","value":"2027-01-20","evidenceIds":["e5","e8"],"note":"Exclusive; the last day is 19 January 2027. Regulation (EU) 2023/1230, Article 51(2), repeals the Directive with effect from 20 January 2027, the date as corrected by corrigendum C1. The start of application is not recorded here."},"transitional":[{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e7"]}],"verifiedOn":"2026-12-26"}}
```

## lk-8a9d8bf1-3143-4f02-ae1d-39d0519b6f21

- inputSha256: `5c86024454a9752f55b288b98bd388498c6aab727c61dd02bce42418f097cbe7`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-dfff77513e205385d2080f6f (context), eu-machinery-directive-2006-42/p-a431b80d0c0a20805d0e8622 (cited), eu-machinery-directive-2006-42/p-71d07508087de5c8675431d7 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8a9d8bf1-3143-4f02-ae1d-39d0519b6f21","kind":"obligation","title":"Machinery instructions: residual risks and user protection","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-a431b80d0c0a20805d0e8622","quote":"informatie over de restrisico's die, ondanks de geïntegreerde veiligheid bij het ontwerp van de machine en de genomen beschermingsmaatregelen en bijkomende voorzieningen, blijven bestaan;"},{"id":"e2","sourceId":"eu-machinery-directive-2006-42","passageId":"p-a431b80d0c0a20805d0e8622","quote":"instructies inzake de door de gebruiker te nemen beschermende maatregelen, waaronder, in voorkomend geval, de te voorziene persoonlijke-beschermingsuitrusting;"}],"actor":{"text":"Manufacturer responsible for machinery instructions.","evidenceIds":["e1","e2"]},"action":{"text":"Include residual-risk information and instructions for protective measures, including PPE where appropriate.","evidenceIds":["e1","e2"]},"limitations":["Unreviewed research from selected archived passages of P1-006; not exhaustive. Empty exceptions does not establish that none exist. Verify surrounding provisions, scope, role, applicable version and Belgian implementation before use.","Directive product/design or conformity obligations; do not infer a general employer inspection obligation. Check the transition to Regulation (EU) 2023/1230, generally applicable 20 January 2027, and transitional provisions.","LR5 improvement 2026-12-26: split into lk-01c7e248-7846-4bb4-bf1a-4bc5d16f078b (point (l), residual risks) and lk-48ae7e8d-dcd9-4bf5-8c6f-27d5578a6842 (point (m), protective measures to be taken by the user), one record for each content item of Annex I, point 1.7.4.2 of Directive 2006/42/EC. This record keeps its original meaning and history and is no longer the record to cite."],"lifecycle":{"state":"SPLIT","reason":"Compound record joining two separate content items of the instructions, Annex I, point 1.7.4.2(l) and (m) of Directive 2006/42/EC, each of which can be met or missed on its own. Original meaning and history are kept.","successorIds":["lk-01c7e248-7846-4bb4-bf1a-4bc5d16f078b","lk-48ae7e8d-dcd9-4bf5-8c6f-27d5578a6842"]}}
```

## lk-8baf345c-6e8a-4473-8c8a-6c2aa0224018

- inputSha256: `7caa84e0b37fe8fb538cf364d36d225e77cdfbf9796a08451c82b8cec71f06c8`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-d072b41dd7eb81ac3a8e47cf (context), eu-machinery-directive-2006-42/p-ab43fd43555fe8f7b0e3a9bf (cited), eu-machinery-directive-2006-42/p-6e01967bb1a7c01ea9cb11ff (context), eu-machinery-regulation-2023-1230/p-58f086783b2cfe1429105f78 (context), eu-machinery-regulation-2023-1230/p-26ead602469a1923ba8f064a (cited), eu-machinery-regulation-2023-1230/p-bd60525390b43d8906f5cfe8 (cited), eu-machinery-regulation-2023-1230/p-ab77056e3d31317fb839b4f1 (context), eu-machinery-regulation-2023-1230/p-a06daab11490f2b92f419673 (cited), eu-machinery-regulation-2023-1230/p-675aef8eeba53e2d08597e00 (context), eu-machinery-regulation-2023-1230/p-db41a88cfdc049dcde96a703 (context), eu-machinery-regulation-2023-1230/p-134b4650c569fd5d76d35979 (cited), eu-machinery-regulation-2023-1230/p-909fa74a6da28427fa26b1fa (context), eu-machinery-directive-2006-42/p-0ef08b2d1e7b272becc6842d (context), eu-machinery-directive-2006-42/p-714b1e2d02c98a6600f7bfe6 (cited), eu-machinery-directive-2006-42/p-c916cc9bf09ef413d5277737 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8baf345c-6e8a-4473-8c8a-6c2aa0224018","kind":"obligation","title":"Directive: production conformity with technical file","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-ab43fd43555fe8f7b0e3a9bf","quote":"De fabrikant moet alle nodige maatregelen nemen opdat het fabricageproces waarborgt dat de gebouwde machines in overeenstemming zijn met het technische dossier als bedoeld in bijlage VII, onder a en met de eisen van deze richtlijn."},{"id":"e2","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-26ead602469a1923ba8f064a","quote":"Richtlijn 2006/42/EG wordt met ingang van ►C1 20 januari 2027 ◄ ingetrokken."},{"id":"e3","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a06daab11490f2b92f419673","quote":"Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ ."},{"id":"e4","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-bd60525390b43d8906f5cfe8","quote":"De lidstaten belemmeren niet dat producten die vóór ►C1 20 januari 2027 ◄ overeenkomstig Richtlijn 2006/42/EG in de handel zijn gebracht, op de markt worden aangeboden."},{"id":"e5","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-134b4650c569fd5d76d35979","quote":"Rectificatie, PB L 169, 4.7.2023, blz. 35 ((EU) 2023/1230)"},{"id":"e6","sourceId":"eu-machinery-directive-2006-42","passageId":"p-714b1e2d02c98a6600f7bfe6","quote":"Wanneer de machine niet in bijlage IV wordt genoemd, past de fabrikant of diens gemachtigde de in bijlage VIII bedoelde overeenstemmingsbeoordelingsprocedure met interne controle van de productie van machines toe."},{"id":"e7","sourceId":"eu-machinery-directive-2006-42","passageId":"p-714b1e2d02c98a6600f7bfe6","quote":"de in bijlage VIII bedoelde procedure voor overeenstemmingsbeoordeling met interne controle van de productie van machines;"},{"id":"e8","sourceId":"eu-machinery-directive-2006-42","passageId":"p-714b1e2d02c98a6600f7bfe6","quote":"de in bijlage IX omschreven procedure voor het EG-typeonderzoek, plus de interne controle van de productie van machines bedoeld in punt 3 van bijlage VIII;"}],"actor":{"text":"Manufacturer whose machinery is assessed under the Annex VIII procedure with internal checks on the manufacture of machinery (Article 12(2) and 12(3)(a)), or under EC type-examination (Annex IX) plus the internal checks on the manufacture of machinery referred to in Annex VIII, point 3 (Article 12(3)(b) and 12(4)(a)).","evidenceIds":["e1","e6","e7","e8"]},"action":{"text":"Take all necessary measures so the manufacturing process ensures manufactured machinery conforms to the Annex VII A technical file and directive requirements.","evidenceIds":["e1"]},"conditions":[{"text":"Applies within the Annex VIII procedure, and as Annex VIII, point 3 together with EC type-examination under Annex IX (Article 12(3)(b) and 12(4)(a)). The full quality assurance procedure of Annex X is a different route not covered here.","evidenceIds":["e6","e7","e8"]}],"timing":[{"text":"Last day: 19 January 2027. Regulation (EU) 2023/1230 repeals Directive 2006/42/EC with effect from 20 January 2027 (Article 51(2); date as corrected by corrigendum C1, OJ L 169, 4.7.2023, p. 35).","evidenceIds":["e2","e5"]},{"text":"From 20 January 2027 Regulation (EU) 2023/1230 applies (Article 54). Its corresponding requirement is not stated in this record.","evidenceIds":["e3"]},{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e4"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","Manufacturer product obligations; the Belgian transposition is not archived and was not read, so the Belgian wording and applicability stay unknown. No executable rule.","Article 52(1) of Regulation (EU) 2023/1230 covers products placed on the market before 20 January 2027. It does not mention machinery that is first put into service from that day without having been placed on the market, such as machinery made for own use.","LR5 improvement 2026-12-26: actor and conditions widened to the two routes that use Annex VIII, point 3: the Annex VIII procedure and EC type-examination plus the point 3 internal checks (Article 12(2) to (4)).","LR5 improvement 2026-12-26: added the end of application of Directive 2006/42/EC (last day 19 January 2027, Regulation (EU) 2023/1230 Article 51(2)), the application of the Regulation from 20 January 2027 (Article 54) and the Article 52(1) transitional rule, with quotations of the archived Regulation."],"legalValidity":{"applicationUntil":{"status":"KNOWN","value":"2027-01-20","evidenceIds":["e2","e5"],"note":"Exclusive; the last day is 19 January 2027. Regulation (EU) 2023/1230, Article 51(2), repeals the Directive with effect from 20 January 2027, the date as corrected by corrigendum C1. The start of application is not recorded here."},"transitional":[{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e4"]}],"verifiedOn":"2026-12-26"},"authorityType":"LEGISLATION"}
```

## lk-8e336aaa-c3cc-4ff8-93a7-b8a4b67f616d

- inputSha256: `91f32c49e4fcc93ec8d84a3563e52d31ac36bc7ac0a012f695ea16b9a5719e78`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-a8cf2320dd6bf00fd05b0266 (context), eu-machinery-directive-2006-42/p-8eac84e920379f74701b5735 (cited), eu-machinery-directive-2006-42/p-8056bf42a507472fe3f1817a (context), eu-machinery-regulation-2023-1230/p-58f086783b2cfe1429105f78 (context), eu-machinery-regulation-2023-1230/p-26ead602469a1923ba8f064a (cited), eu-machinery-regulation-2023-1230/p-bd60525390b43d8906f5cfe8 (cited), eu-machinery-regulation-2023-1230/p-ab77056e3d31317fb839b4f1 (context), eu-machinery-regulation-2023-1230/p-a06daab11490f2b92f419673 (cited), eu-machinery-regulation-2023-1230/p-675aef8eeba53e2d08597e00 (context), eu-machinery-regulation-2023-1230/p-db41a88cfdc049dcde96a703 (context), eu-machinery-regulation-2023-1230/p-134b4650c569fd5d76d35979 (cited), eu-machinery-regulation-2023-1230/p-909fa74a6da28427fa26b1fa (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8e336aaa-c3cc-4ff8-93a7-b8a4b67f616d","kind":"obligation","title":"Directive: portable machinery stability","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-8eac84e920379f74701b5735","quote":"afhankelijk van het type een steunvlak hebben dat groot genoeg is en er moet een voldoende aantal handvatten en steunen met de gepaste afmetingen zodanig zijn aangebracht, dat de stabiliteit van de machine in de beoogde bedrijfsomstandigheden verzekerd is,"},{"id":"e2","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-26ead602469a1923ba8f064a","quote":"Richtlijn 2006/42/EG wordt met ingang van ►C1 20 januari 2027 ◄ ingetrokken."},{"id":"e3","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a06daab11490f2b92f419673","quote":"Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ ."},{"id":"e4","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-bd60525390b43d8906f5cfe8","quote":"De lidstaten belemmeren niet dat producten die vóór ►C1 20 januari 2027 ◄ overeenkomstig Richtlijn 2006/42/EG in de handel zijn gebracht, op de markt worden aangeboden."},{"id":"e5","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-134b4650c569fd5d76d35979","quote":"Rectificatie, PB L 169, 4.7.2023, blz. 35 ((EU) 2023/1230)"}],"actor":{"text":"Manufacturer of portable hand-held or hand-guided machinery","evidenceIds":["e1"]},"action":{"text":"Have, depending on the type, a supporting surface of sufficient size and a sufficient number of handles and supports of appropriate size, arranged so that the stability of the machinery is ensured under the intended operating conditions.","evidenceIds":["e1"]},"conditions":[{"text":"Support surface depends on machinery type; stability must be ensured under intended operating conditions.","evidenceIds":["e1"]}],"timing":[{"text":"Last day: 19 January 2027. Regulation (EU) 2023/1230 repeals Directive 2006/42/EC with effect from 20 January 2027 (Article 51(2); date as corrected by corrigendum C1, OJ L 169, 4.7.2023, p. 35).","evidenceIds":["e2","e5"]},{"text":"From 20 January 2027 Regulation (EU) 2023/1230 applies (Article 54). Its corresponding requirement is not stated in this record.","evidenceIds":["e3"]},{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e4"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","Manufacturer product obligations; the Belgian transposition is not archived and was not read, so the Belgian wording and applicability stay unknown. No executable rule.","Article 52(1) of Regulation (EU) 2023/1230 covers products placed on the market before 20 January 2027. It does not mention machinery that is first put into service from that day without having been placed on the market, such as machinery made for own use.","LR5 improvement 2026-12-26: action now states that the supporting surface must be of sufficient size and the handles and supports sufficient in number and of appropriate size (Annex I, point 2.2.1, first indent).","LR5 improvement 2026-12-26: added the end of application of Directive 2006/42/EC (last day 19 January 2027, Regulation (EU) 2023/1230 Article 51(2)), the application of the Regulation from 20 January 2027 (Article 54) and the Article 52(1) transitional rule, with quotations of the archived Regulation."],"legalValidity":{"applicationUntil":{"status":"KNOWN","value":"2027-01-20","evidenceIds":["e2","e5"],"note":"Exclusive; the last day is 19 January 2027. Regulation (EU) 2023/1230, Article 51(2), repeals the Directive with effect from 20 January 2027, the date as corrected by corrigendum C1. The start of application is not recorded here."},"transitional":[{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e4"]}],"verifiedOn":"2026-12-26"},"authorityType":"LEGISLATION"}
```

## lk-8fe82511-ef15-4579-8a5d-a9a8b92df9fb

- inputSha256: `72d91dd09c8f112c8d911c7e7b05d7b4857638c055f1cd0b3fc74bb1e3aaab0c`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-8eac84e920379f74701b5735 (context), eu-machinery-directive-2006-42/p-8056bf42a507472fe3f1817a (cited), eu-machinery-directive-2006-42/p-7e8f0b6a9500190c8da4313d (context), eu-machinery-regulation-2023-1230/p-58f086783b2cfe1429105f78 (context), eu-machinery-regulation-2023-1230/p-26ead602469a1923ba8f064a (cited), eu-machinery-regulation-2023-1230/p-bd60525390b43d8906f5cfe8 (cited), eu-machinery-regulation-2023-1230/p-ab77056e3d31317fb839b4f1 (context), eu-machinery-regulation-2023-1230/p-a06daab11490f2b92f419673 (cited), eu-machinery-regulation-2023-1230/p-675aef8eeba53e2d08597e00 (context), eu-machinery-regulation-2023-1230/p-db41a88cfdc049dcde96a703 (context), eu-machinery-regulation-2023-1230/p-134b4650c569fd5d76d35979 (cited), eu-machinery-regulation-2023-1230/p-909fa74a6da28427fa26b1fa (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8fe82511-ef15-4579-8a5d-a9a8b92df9fb","kind":"obligation","title":"Directive: portable tool vibration measurement documentation","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-8056bf42a507472fe3f1817a","quote":"De bedrijfsomstandigheden van de machine tijdens de metingen en de voor de metingen gebruikte methoden, of de referentie van de toegepaste geharmoniseerde norm moeten worden opgegeven."},{"id":"e2","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-26ead602469a1923ba8f064a","quote":"Richtlijn 2006/42/EG wordt met ingang van ►C1 20 januari 2027 ◄ ingetrokken."},{"id":"e3","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a06daab11490f2b92f419673","quote":"Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ ."},{"id":"e4","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-bd60525390b43d8906f5cfe8","quote":"De lidstaten belemmeren niet dat producten die vóór ►C1 20 januari 2027 ◄ overeenkomstig Richtlijn 2006/42/EG in de handel zijn gebracht, op de markt worden aangeboden."},{"id":"e5","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-134b4650c569fd5d76d35979","quote":"Rectificatie, PB L 169, 4.7.2023, blz. 35 ((EU) 2023/1230)"},{"id":"e6","sourceId":"eu-machinery-directive-2006-42","passageId":"p-8056bf42a507472fe3f1817a","quote":"De gebruiksaanwijzing moet de volgende aanduidingen (informatie) geven over de trillingen die draagbare met de hand vastgehouden en geleide machines overbrengen:"}],"actor":{"text":"Manufacturer of portable hand-held or hand-guided machinery.","evidenceIds":["e1"]},"action":{"text":"In the instructions, together with the hand-arm vibration information of Annex I, point 2.2.1.1, state the operating conditions of the machinery during the measurements and the measuring methods used, or the reference of the harmonised standard applied.","evidenceIds":["e1","e6"]},"timing":[{"text":"Last day: 19 January 2027. Regulation (EU) 2023/1230 repeals Directive 2006/42/EC with effect from 20 January 2027 (Article 51(2); date as corrected by corrigendum C1, OJ L 169, 4.7.2023, p. 35).","evidenceIds":["e2","e5"]},{"text":"From 20 January 2027 Regulation (EU) 2023/1230 applies (Article 54). Its corresponding requirement is not stated in this record.","evidenceIds":["e3"]},{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e4"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","Manufacturer product obligations; the Belgian transposition is not archived and was not read, so the Belgian wording and applicability stay unknown. No executable rule.","Article 52(1) of Regulation (EU) 2023/1230 covers products placed on the market before 20 January 2027. It does not mention machinery that is first put into service from that day without having been placed on the market, such as machinery made for own use.","LR5 improvement 2026-12-26: action now says the information is to be given in the instructions, as point 2.2.1.1 requires (\"De gebruiksaanwijzing moet ... geven\").","LR5 improvement 2026-12-26: added the end of application of Directive 2006/42/EC (last day 19 January 2027, Regulation (EU) 2023/1230 Article 51(2)), the application of the Regulation from 20 January 2027 (Article 54) and the Article 52(1) transitional rule, with quotations of the archived Regulation."],"legalValidity":{"applicationUntil":{"status":"KNOWN","value":"2027-01-20","evidenceIds":["e2","e5"],"note":"Exclusive; the last day is 19 January 2027. Regulation (EU) 2023/1230, Article 51(2), repeals the Directive with effect from 20 January 2027, the date as corrected by corrigendum C1. The start of application is not recorded here."},"transitional":[{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e4"]}],"verifiedOn":"2026-12-26"},"authorityType":"LEGISLATION"}
```

## lk-9177ca79-040f-414d-9f2d-cd4083255d83

- inputSha256: `62c6773aa99381f4678b7354cc3233fe28bb7209dcb02b99b2a4ae541dceb30c`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-a431b80d0c0a20805d0e8622 (context), eu-machinery-directive-2006-42/p-71d07508087de5c8675431d7 (cited), eu-machinery-directive-2006-42/p-a8cf2320dd6bf00fd05b0266 (context), eu-machinery-regulation-2023-1230/p-58f086783b2cfe1429105f78 (context), eu-machinery-regulation-2023-1230/p-26ead602469a1923ba8f064a (cited), eu-machinery-regulation-2023-1230/p-bd60525390b43d8906f5cfe8 (cited), eu-machinery-regulation-2023-1230/p-ab77056e3d31317fb839b4f1 (context), eu-machinery-regulation-2023-1230/p-a06daab11490f2b92f419673 (cited), eu-machinery-regulation-2023-1230/p-675aef8eeba53e2d08597e00 (context), eu-machinery-regulation-2023-1230/p-db41a88cfdc049dcde96a703 (context), eu-machinery-regulation-2023-1230/p-134b4650c569fd5d76d35979 (cited), eu-machinery-regulation-2023-1230/p-909fa74a6da28427fa26b1fa (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9177ca79-040f-414d-9f2d-cd4083255d83","kind":"obligation","title":"Directive: safety-relevant replacement parts in instructions","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-71d07508087de5c8675431d7","quote":"specificaties betreffende de te gebruiken vervangingsonderdelen, indien deze van invloed zijn op de gezondheid en de veiligheid van de bedieners;"},{"id":"e2","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-26ead602469a1923ba8f064a","quote":"Richtlijn 2006/42/EG wordt met ingang van ►C1 20 januari 2027 ◄ ingetrokken."},{"id":"e3","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a06daab11490f2b92f419673","quote":"Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ ."},{"id":"e4","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-bd60525390b43d8906f5cfe8","quote":"De lidstaten belemmeren niet dat producten die vóór ►C1 20 januari 2027 ◄ overeenkomstig Richtlijn 2006/42/EG in de handel zijn gebracht, op de markt worden aangeboden."},{"id":"e5","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-134b4650c569fd5d76d35979","quote":"Rectificatie, PB L 169, 4.7.2023, blz. 35 ((EU) 2023/1230)"}],"actor":{"text":"Manufacturer or authorised representative within the scope of the cited machinery directive provision","evidenceIds":["e1"]},"action":{"text":"Specify replacement parts to be used where those parts affect operator health or safety.","evidenceIds":["e1"]},"conditions":[{"text":"Replacement parts affect health or safety.","evidenceIds":["e1"]}],"timing":[{"text":"Last day: 19 January 2027. Regulation (EU) 2023/1230 repeals Directive 2006/42/EC with effect from 20 January 2027 (Article 51(2); date as corrected by corrigendum C1, OJ L 169, 4.7.2023, p. 35).","evidenceIds":["e2","e5"]},{"text":"From 20 January 2027 Regulation (EU) 2023/1230 applies (Article 54). Its corresponding requirement is not stated in this record.","evidenceIds":["e3"]},{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e4"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","Directive 2006/42/EC must be read with the national transposition, which is not archived and was not read, so the Belgian wording and applicability stay unknown. Manufacturer design and documentation duties are not automatically site employer duties. No executable rule.","Article 52(1) of Regulation (EU) 2023/1230 covers products placed on the market before 20 January 2027. It does not mention machinery that is first put into service from that day without having been placed on the market, such as machinery made for own use.","LR5 improvement 2026-12-26: added the end of application of Directive 2006/42/EC (last day 19 January 2027, Regulation (EU) 2023/1230 Article 51(2)), the application of the Regulation from 20 January 2027 (Article 54) and the Article 52(1) transitional rule, with quotations of the archived Regulation."],"legalValidity":{"applicationUntil":{"status":"KNOWN","value":"2027-01-20","evidenceIds":["e2","e5"],"note":"Exclusive; the last day is 19 January 2027. Regulation (EU) 2023/1230, Article 51(2), repeals the Directive with effect from 20 January 2027, the date as corrected by corrigendum C1. The start of application is not recorded here."},"transitional":[{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e4"]}],"verifiedOn":"2026-12-26"},"authorityType":"LEGISLATION"}
```

## lk-926f5c80-c20e-4887-b6cd-07bce4c85412

- inputSha256: `d487ca6d1252d9dc9cb1a2af1b60922a8d1bdb100244039a0c0fffb6f903765b`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-08e9d744b30d176880638d72 (context), eu-machinery-directive-2006-42/p-f035a7b7ccec3d744a6c5cea (cited), eu-machinery-directive-2006-42/p-78ba41d93c7fd1f22faeee60 (context), eu-machinery-regulation-2023-1230/p-58f086783b2cfe1429105f78 (context), eu-machinery-regulation-2023-1230/p-26ead602469a1923ba8f064a (cited), eu-machinery-regulation-2023-1230/p-bd60525390b43d8906f5cfe8 (cited), eu-machinery-regulation-2023-1230/p-ab77056e3d31317fb839b4f1 (context), eu-machinery-regulation-2023-1230/p-a06daab11490f2b92f419673 (cited), eu-machinery-regulation-2023-1230/p-675aef8eeba53e2d08597e00 (context), eu-machinery-regulation-2023-1230/p-db41a88cfdc049dcde96a703 (context), eu-machinery-regulation-2023-1230/p-134b4650c569fd5d76d35979 (cited), eu-machinery-regulation-2023-1230/p-909fa74a6da28427fa26b1fa (context)

```json
{"schemaVersion":"1.2.0","id":"lk-926f5c80-c20e-4887-b6cd-07bce4c85412","kind":"obligation","title":"Directive: load chart for variable configurations","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-f035a7b7ccec3d744a6c5cea","quote":"Als de maximale werklast afhangt van de configuratie van de machine, moet elke bedieningspost zijn voorzien van een belastingsplaatje dat bij voorkeur in tabelvorm of schematisch de toegestane werklast voor elke configuratie vermeldt."},{"id":"e2","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-26ead602469a1923ba8f064a","quote":"Richtlijn 2006/42/EG wordt met ingang van ►C1 20 januari 2027 ◄ ingetrokken."},{"id":"e3","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a06daab11490f2b92f419673","quote":"Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ ."},{"id":"e4","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-bd60525390b43d8906f5cfe8","quote":"De lidstaten belemmeren niet dat producten die vóór ►C1 20 januari 2027 ◄ overeenkomstig Richtlijn 2006/42/EG in de handel zijn gebracht, op de markt worden aangeboden."},{"id":"e5","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-134b4650c569fd5d76d35979","quote":"Rectificatie, PB L 169, 4.7.2023, blz. 35 ((EU) 2023/1230)"}],"actor":{"text":"Manufacturer of lifting machinery whose maximum working load depends on its configuration.","evidenceIds":["e1"]},"action":{"text":"Provide a load plate at every operating position showing permitted working load for each configuration, preferably in tabular or diagrammatic form.","evidenceIds":["e1"]},"timing":[{"text":"Last day: 19 January 2027. Regulation (EU) 2023/1230 repeals Directive 2006/42/EC with effect from 20 January 2027 (Article 51(2); date as corrected by corrigendum C1, OJ L 169, 4.7.2023, p. 35).","evidenceIds":["e2","e5"]},{"text":"From 20 January 2027 Regulation (EU) 2023/1230 applies (Article 54). Its corresponding requirement is not stated in this record.","evidenceIds":["e3"]},{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e4"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","Manufacturer product obligations; the Belgian transposition is not archived and was not read, so the Belgian wording and applicability stay unknown. No executable rule.","Article 52(1) of Regulation (EU) 2023/1230 covers products placed on the market before 20 January 2027. It does not mention machinery that is first put into service from that day without having been placed on the market, such as machinery made for own use.","LR5 improvement 2026-12-26: added the end of application of Directive 2006/42/EC (last day 19 January 2027, Regulation (EU) 2023/1230 Article 51(2)), the application of the Regulation from 20 January 2027 (Article 54) and the Article 52(1) transitional rule, with quotations of the archived Regulation."],"legalValidity":{"applicationUntil":{"status":"KNOWN","value":"2027-01-20","evidenceIds":["e2","e5"],"note":"Exclusive; the last day is 19 January 2027. Regulation (EU) 2023/1230, Article 51(2), repeals the Directive with effect from 20 January 2027, the date as corrected by corrigendum C1. The start of application is not recorded here."},"transitional":[{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e4"]}],"verifiedOn":"2026-12-26"},"authorityType":"LEGISLATION"}
```

## lk-948ca91e-dcf7-4af7-839c-c5e035c80a7a

- inputSha256: `9e8dad658006c1f66da9f85537fe5e79230a93dabfc0dde0ebde3165bd657edd`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-dfff77513e205385d2080f6f (context), eu-machinery-directive-2006-42/p-a431b80d0c0a20805d0e8622 (cited), eu-machinery-directive-2006-42/p-71d07508087de5c8675431d7 (context), eu-machinery-regulation-2023-1230/p-58f086783b2cfe1429105f78 (context), eu-machinery-regulation-2023-1230/p-26ead602469a1923ba8f064a (cited), eu-machinery-regulation-2023-1230/p-bd60525390b43d8906f5cfe8 (cited), eu-machinery-regulation-2023-1230/p-ab77056e3d31317fb839b4f1 (context), eu-machinery-regulation-2023-1230/p-a06daab11490f2b92f419673 (cited), eu-machinery-regulation-2023-1230/p-675aef8eeba53e2d08597e00 (context), eu-machinery-regulation-2023-1230/p-db41a88cfdc049dcde96a703 (context), eu-machinery-regulation-2023-1230/p-134b4650c569fd5d76d35979 (cited), eu-machinery-regulation-2023-1230/p-909fa74a6da28427fa26b1fa (context)

```json
{"schemaVersion":"1.2.0","id":"lk-948ca91e-dcf7-4af7-839c-c5e035c80a7a","kind":"obligation","title":"Directive: commissioning and operator training instructions","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-a431b80d0c0a20805d0e8622","quote":"instructies voor de inbedrijfstelling en het gebruik van de machine en zo nodig instructies voor de opleiding van de bedieners;"},{"id":"e2","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-26ead602469a1923ba8f064a","quote":"Richtlijn 2006/42/EG wordt met ingang van ►C1 20 januari 2027 ◄ ingetrokken."},{"id":"e3","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a06daab11490f2b92f419673","quote":"Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ ."},{"id":"e4","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-bd60525390b43d8906f5cfe8","quote":"De lidstaten belemmeren niet dat producten die vóór ►C1 20 januari 2027 ◄ overeenkomstig Richtlijn 2006/42/EG in de handel zijn gebracht, op de markt worden aangeboden."},{"id":"e5","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-134b4650c569fd5d76d35979","quote":"Rectificatie, PB L 169, 4.7.2023, blz. 35 ((EU) 2023/1230)"}],"actor":{"text":"Manufacturer or authorised representative within the scope of the cited machinery directive provision","evidenceIds":["e1"]},"action":{"text":"Include commissioning and use instructions and, where necessary, instructions for training operators.","evidenceIds":["e1"]},"conditions":[{"text":"Training instructions where necessary.","evidenceIds":["e1"]}],"timing":[{"text":"Last day: 19 January 2027. Regulation (EU) 2023/1230 repeals Directive 2006/42/EC with effect from 20 January 2027 (Article 51(2); date as corrected by corrigendum C1, OJ L 169, 4.7.2023, p. 35).","evidenceIds":["e2","e5"]},{"text":"From 20 January 2027 Regulation (EU) 2023/1230 applies (Article 54). Its corresponding requirement is not stated in this record.","evidenceIds":["e3"]},{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e4"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","Directive 2006/42/EC must be read with the national transposition, which is not archived and was not read, so the Belgian wording and applicability stay unknown. Manufacturer design and documentation duties are not automatically site employer duties. No executable rule.","Article 52(1) of Regulation (EU) 2023/1230 covers products placed on the market before 20 January 2027. It does not mention machinery that is first put into service from that day without having been placed on the market, such as machinery made for own use.","LR5 improvement 2026-12-26: added the end of application of Directive 2006/42/EC (last day 19 January 2027, Regulation (EU) 2023/1230 Article 51(2)), the application of the Regulation from 20 January 2027 (Article 54) and the Article 52(1) transitional rule, with quotations of the archived Regulation."],"legalValidity":{"applicationUntil":{"status":"KNOWN","value":"2027-01-20","evidenceIds":["e2","e5"],"note":"Exclusive; the last day is 19 January 2027. Regulation (EU) 2023/1230, Article 51(2), repeals the Directive with effect from 20 January 2027, the date as corrected by corrigendum C1. The start of application is not recorded here."},"transitional":[{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e4"]}],"verifiedOn":"2026-12-26"},"authorityType":"LEGISLATION"}
```

## lk-98c9babc-f8b9-4c93-ae96-144ad0b0c39f

- inputSha256: `7e56263ba423cabb1bed71495ec1e17dbdb9bd8843bc1d2354d61462f1029c02`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-b22e0002183a0e61222d75ab (context), eu-machinery-directive-2006-42/p-5ce1c2c4c0402e201ec1f653 (cited), eu-machinery-directive-2006-42/p-08e9d744b30d176880638d72 (context), eu-machinery-regulation-2023-1230/p-58f086783b2cfe1429105f78 (context), eu-machinery-regulation-2023-1230/p-26ead602469a1923ba8f064a (cited), eu-machinery-regulation-2023-1230/p-bd60525390b43d8906f5cfe8 (cited), eu-machinery-regulation-2023-1230/p-ab77056e3d31317fb839b4f1 (context), eu-machinery-regulation-2023-1230/p-a06daab11490f2b92f419673 (cited), eu-machinery-regulation-2023-1230/p-675aef8eeba53e2d08597e00 (context), eu-machinery-regulation-2023-1230/p-db41a88cfdc049dcde96a703 (context), eu-machinery-regulation-2023-1230/p-134b4650c569fd5d76d35979 (cited), eu-machinery-regulation-2023-1230/p-909fa74a6da28427fa26b1fa (context)

```json
{"schemaVersion":"1.2.0","id":"lk-98c9babc-f8b9-4c93-ae96-144ad0b0c39f","kind":"threshold","title":"Directive: load limiting devices for powered lifting machinery","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-5ce1c2c4c0402e201ec1f653","quote":"Machines waarvan de maximale werklast ten minste 1 000 kg of het kantelmoment ten minste 40 000 Nm bedraagt, moeten zijn uitgerust met inrichtingen die de bestuurder waarschuwen en gevaarlijke bewegingen voorkomen in geval van:"},{"id":"e2","sourceId":"eu-machinery-directive-2006-42","passageId":"p-5ce1c2c4c0402e201ec1f653","quote":"overbelasting door overschrijding van de maximale werklast of van het maximale kantelmoment door een te zware werklast, of"},{"id":"e3","sourceId":"eu-machinery-directive-2006-42","passageId":"p-5ce1c2c4c0402e201ec1f653","quote":"overschrijding van het kantelmoment."},{"id":"e4","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-26ead602469a1923ba8f064a","quote":"Richtlijn 2006/42/EG wordt met ingang van ►C1 20 januari 2027 ◄ ingetrokken."},{"id":"e5","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a06daab11490f2b92f419673","quote":"Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ ."},{"id":"e6","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-bd60525390b43d8906f5cfe8","quote":"De lidstaten belemmeren niet dat producten die vóór ►C1 20 januari 2027 ◄ overeenkomstig Richtlijn 2006/42/EG in de handel zijn gebracht, op de markt worden aangeboden."},{"id":"e7","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-134b4650c569fd5d76d35979","quote":"Rectificatie, PB L 169, 4.7.2023, blz. 35 ((EU) 2023/1230)"}],"actor":{"text":"Manufacturer or authorised representative within the scope of the cited machinery directive provision","evidenceIds":["e1","e2","e3"]},"action":{"text":"Equip machinery with devices warning the driver and preventing dangerous movements in case of overload exceeding maximum working load or overturning moment, or exceeding overturning moment, when either statutory threshold is met.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Non-manually powered lifting machinery per heading; either threshold met. Separate person-lifting requirements apply.","evidenceIds":["e1","e2","e3"]}],"timing":[{"text":"Last day: 19 January 2027. Regulation (EU) 2023/1230 repeals Directive 2006/42/EC with effect from 20 January 2027 (Article 51(2); date as corrected by corrigendum C1, OJ L 169, 4.7.2023, p. 35).","evidenceIds":["e4","e7"]},{"text":"From 20 January 2027 Regulation (EU) 2023/1230 applies (Article 54). Its corresponding requirement is not stated in this record.","evidenceIds":["e5"]},{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e6"]}],"quantities":[{"text":"Maximum working load at least 1 000 kg OR overturning moment at least 40 000 Nm.","evidenceIds":["e1","e2","e3"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","Directive 2006/42/EC must be read with the national transposition, which is not archived and was not read, so the Belgian wording and applicability stay unknown. Manufacturer design and documentation duties are not automatically site employer duties. No executable rule.","Article 52(1) of Regulation (EU) 2023/1230 covers products placed on the market before 20 January 2027. It does not mention machinery that is first put into service from that day without having been placed on the market, such as machinery made for own use.","LR5 improvement 2026-12-26: added the end of application of Directive 2006/42/EC (last day 19 January 2027, Regulation (EU) 2023/1230 Article 51(2)), the application of the Regulation from 20 January 2027 (Article 54) and the Article 52(1) transitional rule, with quotations of the archived Regulation."],"legalValidity":{"applicationUntil":{"status":"KNOWN","value":"2027-01-20","evidenceIds":["e4","e7"],"note":"Exclusive; the last day is 19 January 2027. Regulation (EU) 2023/1230, Article 51(2), repeals the Directive with effect from 20 January 2027, the date as corrected by corrigendum C1. The start of application is not recorded here."},"transitional":[{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e6"]}],"verifiedOn":"2026-12-26"},"authorityType":"LEGISLATION"}
```

## lk-9c0eb2be-5132-44b7-9330-a1b68c7ba8a1

- inputSha256: `12fc279b309ed4169788970ad062d7890abd75937cfcfe9a23734261d23f5567`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-851996009f9512abcb30cabd (context), eu-machinery-directive-2006-42/p-bac9f24bd11e80fc2b7a7fd3 (cited), eu-machinery-directive-2006-42/p-70d911b07c1b2c4e88260444 (context), eu-machinery-regulation-2023-1230/p-58f086783b2cfe1429105f78 (context), eu-machinery-regulation-2023-1230/p-26ead602469a1923ba8f064a (cited), eu-machinery-regulation-2023-1230/p-bd60525390b43d8906f5cfe8 (cited), eu-machinery-regulation-2023-1230/p-ab77056e3d31317fb839b4f1 (context), eu-machinery-regulation-2023-1230/p-a06daab11490f2b92f419673 (cited), eu-machinery-regulation-2023-1230/p-675aef8eeba53e2d08597e00 (context), eu-machinery-regulation-2023-1230/p-db41a88cfdc049dcde96a703 (context), eu-machinery-regulation-2023-1230/p-134b4650c569fd5d76d35979 (cited), eu-machinery-regulation-2023-1230/p-909fa74a6da28427fa26b1fa (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9c0eb2be-5132-44b7-9330-a1b68c7ba8a1","kind":"obligation","title":"Directive: person-lifting hold-to-run carrier controls","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-bac9f24bd11e80fc2b7a7fd3","quote":"De bedieningsorganen voor deze bewegingen moeten van het „hold-to-run”-type (waarbij de bediening moet worden aangehouden) zijn, behalve indien de drager zelf volledig omsloten is."},{"id":"e2","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-26ead602469a1923ba8f064a","quote":"Richtlijn 2006/42/EG wordt met ingang van ►C1 20 januari 2027 ◄ ingetrokken."},{"id":"e3","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a06daab11490f2b92f419673","quote":"Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ ."},{"id":"e4","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-bd60525390b43d8906f5cfe8","quote":"De lidstaten belemmeren niet dat producten die vóór ►C1 20 januari 2027 ◄ overeenkomstig Richtlijn 2006/42/EG in de handel zijn gebracht, op de markt worden aangeboden."},{"id":"e5","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-134b4650c569fd5d76d35979","quote":"Rectificatie, PB L 169, 4.7.2023, blz. 35 ((EU) 2023/1230)"}],"actor":{"text":"Manufacturer or authorised representative within the scope of the cited machinery directive provision","evidenceIds":["e1"]},"action":{"text":"Use hold-to-run controls for carrier movements unless the carrier itself is fully enclosed.","evidenceIds":["e1"]},"conditions":[{"text":"Person-lifting carrier movements described in preceding provisions.","evidenceIds":["e1"]}],"exceptions":[{"text":"Carrier fully enclosed.","evidenceIds":["e1"]}],"timing":[{"text":"Last day: 19 January 2027. Regulation (EU) 2023/1230 repeals Directive 2006/42/EC with effect from 20 January 2027 (Article 51(2); date as corrected by corrigendum C1, OJ L 169, 4.7.2023, p. 35).","evidenceIds":["e2","e5"]},{"text":"From 20 January 2027 Regulation (EU) 2023/1230 applies (Article 54). Its corresponding requirement is not stated in this record.","evidenceIds":["e3"]},{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e4"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","Directive 2006/42/EC must be read with the national transposition, which is not archived and was not read, so the Belgian wording and applicability stay unknown. Manufacturer design and documentation duties are not automatically site employer duties. No executable rule.","Article 52(1) of Regulation (EU) 2023/1230 covers products placed on the market before 20 January 2027. It does not mention machinery that is first put into service from that day without having been placed on the market, such as machinery made for own use.","LR5 improvement 2026-12-26: added the end of application of Directive 2006/42/EC (last day 19 January 2027, Regulation (EU) 2023/1230 Article 51(2)), the application of the Regulation from 20 January 2027 (Article 54) and the Article 52(1) transitional rule, with quotations of the archived Regulation."],"legalValidity":{"applicationUntil":{"status":"KNOWN","value":"2027-01-20","evidenceIds":["e2","e5"],"note":"Exclusive; the last day is 19 January 2027. Regulation (EU) 2023/1230, Article 51(2), repeals the Directive with effect from 20 January 2027, the date as corrected by corrigendum C1. The start of application is not recorded here."},"transitional":[{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e4"]}],"verifiedOn":"2026-12-26"},"authorityType":"LEGISLATION"}
```

## lk-a5daea2f-f297-486a-9fe5-7ec14428f32a

- inputSha256: `dfc530512a3e16a7772c453aae5b105c696d0c8b495c3c2f44c6f9cf22416b11`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-59600590ae86543e3ea22cbb (context), eu-machinery-directive-2006-42/p-a27051d422b400d1e9eb18f8 (cited), eu-machinery-directive-2006-42/p-bffae9e99e94336ffb6b10ff (context), eu-machinery-regulation-2023-1230/p-58f086783b2cfe1429105f78 (context), eu-machinery-regulation-2023-1230/p-26ead602469a1923ba8f064a (cited), eu-machinery-regulation-2023-1230/p-bd60525390b43d8906f5cfe8 (cited), eu-machinery-regulation-2023-1230/p-ab77056e3d31317fb839b4f1 (context), eu-machinery-regulation-2023-1230/p-a06daab11490f2b92f419673 (cited), eu-machinery-regulation-2023-1230/p-675aef8eeba53e2d08597e00 (context), eu-machinery-regulation-2023-1230/p-db41a88cfdc049dcde96a703 (context), eu-machinery-regulation-2023-1230/p-134b4650c569fd5d76d35979 (cited), eu-machinery-regulation-2023-1230/p-909fa74a6da28427fa26b1fa (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a5daea2f-f297-486a-9fe5-7ec14428f32a","kind":"obligation","title":"Directive: prevent unauthorised operation of mobile machinery","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-a27051d422b400d1e9eb18f8","quote":"Zo nodig moeten maatregelen worden genomen om niet toegelaten gebruik van de bedieningen te verhinderen."},{"id":"e2","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-26ead602469a1923ba8f064a","quote":"Richtlijn 2006/42/EG wordt met ingang van ►C1 20 januari 2027 ◄ ingetrokken."},{"id":"e3","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a06daab11490f2b92f419673","quote":"Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ ."},{"id":"e4","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-bd60525390b43d8906f5cfe8","quote":"De lidstaten belemmeren niet dat producten die vóór ►C1 20 januari 2027 ◄ overeenkomstig Richtlijn 2006/42/EG in de handel zijn gebracht, op de markt worden aangeboden."},{"id":"e5","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-134b4650c569fd5d76d35979","quote":"Rectificatie, PB L 169, 4.7.2023, blz. 35 ((EU) 2023/1230)"}],"actor":{"text":"Manufacturer designing mobile machinery controls.","evidenceIds":["e1"]},"action":{"text":"Take measures to prevent unauthorised use of controls where necessary.","evidenceIds":["e1"]},"conditions":[{"text":"Where necessary.","evidenceIds":["e1"]}],"timing":[{"text":"Last day: 19 January 2027. Regulation (EU) 2023/1230 repeals Directive 2006/42/EC with effect from 20 January 2027 (Article 51(2); date as corrected by corrigendum C1, OJ L 169, 4.7.2023, p. 35).","evidenceIds":["e2","e5"]},{"text":"From 20 January 2027 Regulation (EU) 2023/1230 applies (Article 54). Its corresponding requirement is not stated in this record.","evidenceIds":["e3"]},{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e4"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role and applicable version; empty exceptions does not establish that none exist.","Manufacturer product obligations; the Belgian transposition is not archived and was not read, so the Belgian wording and applicability stay unknown. No executable rule.","Article 52(1) of Regulation (EU) 2023/1230 covers products placed on the market before 20 January 2027. It does not mention machinery that is first put into service from that day without having been placed on the market, such as machinery made for own use.","LR5 improvement 2026-12-26: added the end of application of Directive 2006/42/EC (last day 19 January 2027, Regulation (EU) 2023/1230 Article 51(2)), the application of the Regulation from 20 January 2027 (Article 54) and the Article 52(1) transitional rule, with quotations of the archived Regulation."],"legalValidity":{"applicationUntil":{"status":"KNOWN","value":"2027-01-20","evidenceIds":["e2","e5"],"note":"Exclusive; the last day is 19 January 2027. Regulation (EU) 2023/1230, Article 51(2), repeals the Directive with effect from 20 January 2027, the date as corrected by corrigendum C1. The start of application is not recorded here."},"transitional":[{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e4"]}],"verifiedOn":"2026-12-26"},"authorityType":"LEGISLATION"}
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

### eu-machinery-directive-2006-42 p-dfff77513e205385d2080f6f (cited by lk-01c7e248-7846-4bb4-bf1a-4bc5d16f078b, lk-48ae7e8d-dcd9-4bf5-8c6f-27d5578a6842, lk-8a9d8bf1-3143-4f02-ae1d-39d0519b6f21, lk-948ca91e-dcf7-4af7-839c-c5e035c80a7a)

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

### eu-machinery-directive-2006-42 p-a431b80d0c0a20805d0e8622 (cited by lk-01c7e248-7846-4bb4-bf1a-4bc5d16f078b, lk-48ae7e8d-dcd9-4bf5-8c6f-27d5578a6842, lk-8a9d8bf1-3143-4f02-ae1d-39d0519b6f21, lk-9177ca79-040f-414d-9f2d-cd4083255d83, lk-948ca91e-dcf7-4af7-839c-c5e035c80a7a)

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

### eu-machinery-directive-2006-42 p-71d07508087de5c8675431d7 (cited by lk-01c7e248-7846-4bb4-bf1a-4bc5d16f078b, lk-48ae7e8d-dcd9-4bf5-8c6f-27d5578a6842, lk-8a9d8bf1-3143-4f02-ae1d-39d0519b6f21, lk-9177ca79-040f-414d-9f2d-cd4083255d83, lk-948ca91e-dcf7-4af7-839c-c5e035c80a7a)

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

### eu-machinery-directive-2006-42 p-cf7e10c38af4cbed54665323 (context by lk-01c7e248-7846-4bb4-bf1a-4bc5d16f078b, lk-48ae7e8d-dcd9-4bf5-8c6f-27d5578a6842)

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

### eu-machinery-directive-2006-42 p-a0b6022b364b868c51102e32 (cited by lk-01c7e248-7846-4bb4-bf1a-4bc5d16f078b, lk-48ae7e8d-dcd9-4bf5-8c6f-27d5578a6842)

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

### eu-machinery-directive-2006-42 p-438178ace560d7657e1cf38e (context by lk-01c7e248-7846-4bb4-bf1a-4bc5d16f078b, lk-48ae7e8d-dcd9-4bf5-8c6f-27d5578a6842)

```text
4.
Wanneer de machines ook vallen onder andere richtlijnen, die betrekking hebben op andere aspecten en voorzien in het aanbrengen van de CE-markering, wordt door deze markering aangegeven dat de machines ook aan die andere richtlijnen voldoen.
Wanneer de fabrikant of diens gemachtigde op grond van een of meer van die richtlijnen echter gedurende een overgangsperiode de toe te passen regeling kan kiezen, wordt door de CE-markering uitsluitend aangegeven dat de machine in overeenstemming is met de bepalingen van de door de fabrikant of diens gemachtigde toegepaste richtlijnen. De verwijzingen naar de toegepaste richtlijnen, zoals in het Publicatieblad van de Europese Unie bekendgemaakt, moeten in de EG-verklaring van overeenstemming worden vermeld.
```

### eu-machinery-regulation-2023-1230 p-58f086783b2cfe1429105f78 (context by lk-01c7e248-7846-4bb4-bf1a-4bc5d16f078b, lk-48ae7e8d-dcd9-4bf5-8c6f-27d5578a6842, lk-8baf345c-6e8a-4473-8c8a-6c2aa0224018, lk-8e336aaa-c3cc-4ff8-93a7-b8a4b67f616d, lk-8fe82511-ef15-4579-8a5d-a9a8b92df9fb, lk-9177ca79-040f-414d-9f2d-cd4083255d83, lk-926f5c80-c20e-4887-b6cd-07bce4c85412, lk-948ca91e-dcf7-4af7-839c-c5e035c80a7a, lk-98c9babc-f8b9-4c93-ae96-144ad0b0c39f, lk-9c0eb2be-5132-44b7-9330-a1b68c7ba8a1, lk-a5daea2f-f297-486a-9fe5-7ec14428f32a)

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

### eu-machinery-regulation-2023-1230 p-26ead602469a1923ba8f064a (cited by lk-01c7e248-7846-4bb4-bf1a-4bc5d16f078b, lk-48ae7e8d-dcd9-4bf5-8c6f-27d5578a6842, lk-8baf345c-6e8a-4473-8c8a-6c2aa0224018, lk-8e336aaa-c3cc-4ff8-93a7-b8a4b67f616d, lk-8fe82511-ef15-4579-8a5d-a9a8b92df9fb, lk-9177ca79-040f-414d-9f2d-cd4083255d83, lk-926f5c80-c20e-4887-b6cd-07bce4c85412, lk-948ca91e-dcf7-4af7-839c-c5e035c80a7a, lk-98c9babc-f8b9-4c93-ae96-144ad0b0c39f, lk-9c0eb2be-5132-44b7-9330-a1b68c7ba8a1, lk-a5daea2f-f297-486a-9fe5-7ec14428f32a)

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

### eu-machinery-regulation-2023-1230 p-bd60525390b43d8906f5cfe8 (cited by lk-01c7e248-7846-4bb4-bf1a-4bc5d16f078b, lk-48ae7e8d-dcd9-4bf5-8c6f-27d5578a6842, lk-8baf345c-6e8a-4473-8c8a-6c2aa0224018, lk-8e336aaa-c3cc-4ff8-93a7-b8a4b67f616d, lk-8fe82511-ef15-4579-8a5d-a9a8b92df9fb, lk-9177ca79-040f-414d-9f2d-cd4083255d83, lk-926f5c80-c20e-4887-b6cd-07bce4c85412, lk-948ca91e-dcf7-4af7-839c-c5e035c80a7a, lk-98c9babc-f8b9-4c93-ae96-144ad0b0c39f, lk-9c0eb2be-5132-44b7-9330-a1b68c7ba8a1, lk-a5daea2f-f297-486a-9fe5-7ec14428f32a)

```text
Artikel 52
Overgangsbepalingen
1.
De lidstaten belemmeren niet dat producten die vóór ►C1 20 januari 2027 ◄ overeenkomstig Richtlijn 2006/42/EG in de handel zijn gebracht, op de markt worden aangeboden. Hoofdstuk VI van deze verordening is echter met ingang van ►C1 19 juli 2023 ◄ in plaats van artikel 11 van Richtlijn 2006/42/EG van overeenkomstige toepassing op dergelijke producten, met inbegrip van producten waarvoor al een procedure overeenkomstig dat artikel is ingeleid.
2.
Certificaten van EG-typeonderzoek en goedkeuringsbesluiten die overeenkomstig artikel 12 van Richtlijn 2006/42/EG zijn afgegeven, blijven geldig totdat zij verstrijken.
```

### eu-machinery-regulation-2023-1230 p-ab77056e3d31317fb839b4f1 (context by lk-01c7e248-7846-4bb4-bf1a-4bc5d16f078b, lk-48ae7e8d-dcd9-4bf5-8c6f-27d5578a6842, lk-8baf345c-6e8a-4473-8c8a-6c2aa0224018, lk-8e336aaa-c3cc-4ff8-93a7-b8a4b67f616d, lk-8fe82511-ef15-4579-8a5d-a9a8b92df9fb, lk-9177ca79-040f-414d-9f2d-cd4083255d83, lk-926f5c80-c20e-4887-b6cd-07bce4c85412, lk-948ca91e-dcf7-4af7-839c-c5e035c80a7a, lk-98c9babc-f8b9-4c93-ae96-144ad0b0c39f, lk-9c0eb2be-5132-44b7-9330-a1b68c7ba8a1, lk-a5daea2f-f297-486a-9fe5-7ec14428f32a)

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

### eu-machinery-regulation-2023-1230 p-a06daab11490f2b92f419673 (cited by lk-01c7e248-7846-4bb4-bf1a-4bc5d16f078b, lk-48ae7e8d-dcd9-4bf5-8c6f-27d5578a6842, lk-8baf345c-6e8a-4473-8c8a-6c2aa0224018, lk-8e336aaa-c3cc-4ff8-93a7-b8a4b67f616d, lk-8fe82511-ef15-4579-8a5d-a9a8b92df9fb, lk-9177ca79-040f-414d-9f2d-cd4083255d83, lk-926f5c80-c20e-4887-b6cd-07bce4c85412, lk-948ca91e-dcf7-4af7-839c-c5e035c80a7a, lk-98c9babc-f8b9-4c93-ae96-144ad0b0c39f, lk-9c0eb2be-5132-44b7-9330-a1b68c7ba8a1, lk-a5daea2f-f297-486a-9fe5-7ec14428f32a)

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

### eu-machinery-regulation-2023-1230 p-675aef8eeba53e2d08597e00 (context by lk-01c7e248-7846-4bb4-bf1a-4bc5d16f078b, lk-48ae7e8d-dcd9-4bf5-8c6f-27d5578a6842, lk-8baf345c-6e8a-4473-8c8a-6c2aa0224018, lk-8e336aaa-c3cc-4ff8-93a7-b8a4b67f616d, lk-8fe82511-ef15-4579-8a5d-a9a8b92df9fb, lk-9177ca79-040f-414d-9f2d-cd4083255d83, lk-926f5c80-c20e-4887-b6cd-07bce4c85412, lk-948ca91e-dcf7-4af7-839c-c5e035c80a7a, lk-98c9babc-f8b9-4c93-ae96-144ad0b0c39f, lk-9c0eb2be-5132-44b7-9330-a1b68c7ba8a1, lk-a5daea2f-f297-486a-9fe5-7ec14428f32a)

```text
artikel 50, lid 1, met ingang van ►C1 20 oktober 2026 ◄ ;
c)
```

### eu-machinery-regulation-2023-1230 p-db41a88cfdc049dcde96a703 (context by lk-01c7e248-7846-4bb4-bf1a-4bc5d16f078b, lk-48ae7e8d-dcd9-4bf5-8c6f-27d5578a6842, lk-8baf345c-6e8a-4473-8c8a-6c2aa0224018, lk-8e336aaa-c3cc-4ff8-93a7-b8a4b67f616d, lk-8fe82511-ef15-4579-8a5d-a9a8b92df9fb, lk-9177ca79-040f-414d-9f2d-cd4083255d83, lk-926f5c80-c20e-4887-b6cd-07bce4c85412, lk-948ca91e-dcf7-4af7-839c-c5e035c80a7a, lk-98c9babc-f8b9-4c93-ae96-144ad0b0c39f, lk-9c0eb2be-5132-44b7-9330-a1b68c7ba8a1, lk-a5daea2f-f297-486a-9fe5-7ec14428f32a)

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

### eu-machinery-regulation-2023-1230 p-134b4650c569fd5d76d35979 (cited by lk-01c7e248-7846-4bb4-bf1a-4bc5d16f078b, lk-48ae7e8d-dcd9-4bf5-8c6f-27d5578a6842, lk-8baf345c-6e8a-4473-8c8a-6c2aa0224018, lk-8e336aaa-c3cc-4ff8-93a7-b8a4b67f616d, lk-8fe82511-ef15-4579-8a5d-a9a8b92df9fb, lk-9177ca79-040f-414d-9f2d-cd4083255d83, lk-926f5c80-c20e-4887-b6cd-07bce4c85412, lk-948ca91e-dcf7-4af7-839c-c5e035c80a7a, lk-98c9babc-f8b9-4c93-ae96-144ad0b0c39f, lk-9c0eb2be-5132-44b7-9330-a1b68c7ba8a1, lk-a5daea2f-f297-486a-9fe5-7ec14428f32a)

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

### eu-machinery-regulation-2023-1230 p-909fa74a6da28427fa26b1fa (context by lk-01c7e248-7846-4bb4-bf1a-4bc5d16f078b, lk-48ae7e8d-dcd9-4bf5-8c6f-27d5578a6842, lk-8baf345c-6e8a-4473-8c8a-6c2aa0224018, lk-8e336aaa-c3cc-4ff8-93a7-b8a4b67f616d, lk-8fe82511-ef15-4579-8a5d-a9a8b92df9fb, lk-9177ca79-040f-414d-9f2d-cd4083255d83, lk-926f5c80-c20e-4887-b6cd-07bce4c85412, lk-948ca91e-dcf7-4af7-839c-c5e035c80a7a, lk-98c9babc-f8b9-4c93-ae96-144ad0b0c39f, lk-9c0eb2be-5132-44b7-9330-a1b68c7ba8a1, lk-a5daea2f-f297-486a-9fe5-7ec14428f32a)

```text
Artikel 1
Onderwerp
In deze verordening worden gezondheids- en veiligheidseisen vastgesteld voor het ontwerp en de bouw van machines, verwante producten en niet voltooide machines opdat deze op de markt kunnen worden aangeboden en in bedrijf kunnen worden gesteld, terwijl tegelijkertijd een hoog niveau van bescherming van de gezondheid en veiligheid van personen, met name consumenten en professionele gebruikers, en indien passend huisdieren en eigendommen, alsook in voorkomend geval van het milieu wordt gewaarborgd. In deze verordening worden ook voorschriften vastgesteld voor het vrije verkeer van producten die binnen het toepassingsgebied van deze verordening vallen, in de Unie.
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

### eu-machinery-directive-2006-42 p-a8cf2320dd6bf00fd05b0266 (context by lk-8e336aaa-c3cc-4ff8-93a7-b8a4b67f616d, lk-9177ca79-040f-414d-9f2d-cd4083255d83)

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

### eu-machinery-directive-2006-42 p-8eac84e920379f74701b5735 (cited by lk-8e336aaa-c3cc-4ff8-93a7-b8a4b67f616d, lk-8fe82511-ef15-4579-8a5d-a9a8b92df9fb)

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

### eu-machinery-directive-2006-42 p-08e9d744b30d176880638d72 (context by lk-926f5c80-c20e-4887-b6cd-07bce4c85412, lk-98c9babc-f8b9-4c93-ae96-144ad0b0c39f)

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

### eu-machinery-directive-2006-42 p-f035a7b7ccec3d744a6c5cea (cited by lk-926f5c80-c20e-4887-b6cd-07bce4c85412)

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

### eu-machinery-directive-2006-42 p-78ba41d93c7fd1f22faeee60 (context by lk-926f5c80-c20e-4887-b6cd-07bce4c85412)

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

### eu-machinery-directive-2006-42 p-bffae9e99e94336ffb6b10ff (context by lk-a5daea2f-f297-486a-9fe5-7ec14428f32a)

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

