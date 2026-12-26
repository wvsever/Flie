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
  "seconds": 16.8,
  "detail": "run by the remote factory executor at 2ca5bc36998c046ce7ae207e32947e7712764304"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 10.9,
  "detail": "run by the remote factory executor at 2ca5bc36998c046ce7ae207e32947e7712764304"
 }
]
```

## lk-0a31ac50-a95b-4998-bca9-e698cf9e27b6

- inputSha256: `a29e7d0bfb6d22bd359976072f32450f5bb71d7ceb2a6ca75b1162750f4ac917`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-20dcd5e1902bd61cb845a859 (cited), eu-machinery-regulation-2023-1230/p-eb2dacab1225dd1cdf18d9f5 (cited), eu-machinery-regulation-2023-1230/p-2bee6b0adce3fb4132cc4c12 (context), eu-machinery-regulation-2023-1230/p-a690196d8972b0405c74ec13 (context), eu-machinery-regulation-2023-1230/p-071c4f0f1431045f864da891 (context), eu-machinery-regulation-2023-1230/p-e0997c81a3bb7aaf14b72f41 (cited), eu-machinery-regulation-2023-1230/p-1647c3661d5181b098282cca (context), eu-machinery-regulation-2023-1230/p-ab77056e3d31317fb839b4f1 (context), eu-machinery-regulation-2023-1230/p-a06daab11490f2b92f419673 (cited), eu-machinery-regulation-2023-1230/p-675aef8eeba53e2d08597e00 (cited), eu-machinery-regulation-2023-1230/p-8dbdb43dfa2c698735a02715 (cited), eu-machinery-regulation-2023-1230/p-fb3129196997b68653a6d98c (cited), eu-machinery-regulation-2023-1230/p-676ea451ad11fabc340aa6e3 (context), eu-machinery-regulation-2023-1230/p-db41a88cfdc049dcde96a703 (context), eu-machinery-regulation-2023-1230/p-134b4650c569fd5d76d35979 (cited), eu-machinery-regulation-2023-1230/p-909fa74a6da28427fa26b1fa (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0a31ac50-a95b-4998-bca9-e698cf9e27b6","kind":"obligation","title":"Regulation (EU) 2023/1230, Annex III point 3.3.3: the driver of self-propelled machinery must be able to slow down and stop it by means of a main braking mechanism","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-eb2dacab1225dd1cdf18d9f5","quote":"De bestuurder moet snelheidsvermindering en het tot stilstand brengen van een machine met eigen aandrijving door middel van een hoofdremmechanisme kunnen bewerkstelligen."},{"id":"e2","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-20dcd5e1902bd61cb845a859","quote":"Onverminderd de reglementering inzake het wegverkeer, moeten machines met eigen aandrijving en de aanhangers daarvan voldoen aan de eisen betreffende snelheidsvermindering, stoppen, remmen, en in parkeerstand zetten waarbij de veiligheid onder alle voorziene bedrijfsomstandigheden, belastingen, snelheden, bodemtoestanden en hellingen, verzekerd wordt."},{"id":"e3","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-e0997c81a3bb7aaf14b72f41","quote":"Machines en verwante producten waaraan risico’s in verband met de mobiliteit verbonden zijn, moeten aan alle in dit hoofdstuk opgenomen essentiële veiligheids- en gezondheidseisen voldoen (zie Algemene beginselen, punt 4)."},{"id":"e4","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a06daab11490f2b92f419673","quote":"Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ .\nDe volgende artikelen zijn evenwel van toepassing met ingang van de volgende data:\na)\nde artikelen 26 tot en met 42 met ingang van ►C1 20 januari 2024 ◄ ;"},{"id":"e5","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-675aef8eeba53e2d08597e00","quote":"artikel 50, lid 1, met ingang van ►C1 20 oktober 2026 ◄ ;"},{"id":"e6","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-8dbdb43dfa2c698735a02715","quote":"artikel 6, lid 7, en de artikelen 48 en 52 met ingang van ►C1 19 juli 2023 ◄ ;"},{"id":"e7","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-fb3129196997b68653a6d98c","quote":"artikel 6, leden 2 tot en met 6, lid 8 en lid 11, artikel 47 en artikel 53, lid 3, met ingang van ►C1 20 juli 2024 ◄ ."},{"id":"e8","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-134b4650c569fd5d76d35979","quote":"Rectificatie, PB L 169, 4.7.2023, blz. 35 ((EU) 2023/1230)"}],"actor":{"text":"Manufacturer of self-propelled machinery","evidenceIds":["e1","e2"]},"action":{"text":"Design the machinery so that the driver can slow down and stop it by means of a main braking mechanism.","evidenceIds":["e1"]},"conditions":[{"text":"Self-propelled machinery and their trailers within Annex III chapter 3 (machinery or related products presenting hazards due to mobility); point 3.3.3 applies without prejudice to road traffic regulations.","evidenceIds":["e2","e3"]}],"limitations":["Annex III, point 3.3.3, second paragraph, first sentence, only. The emergency braking device is in lk-d9a70418-cca2-49e7-b5c5-5718df2de4c7; the parking brake in lk-e1ab3585-4795-4ffc-9a82-2d424f2a88f1. Road traffic regulations, which point 3.3.3 leaves unaffected, were not read.","General application of Regulation (EU) 2023/1230 is 20 January 2027, subject to exceptions and transitional provisions. Manufacturer duties are not automatically site employer duties. No executable rule.","LR5 improvement 2026-12-26: split from lk-d64187a3-71a3-4436-9895-8431b75c5b7b; one rule of Annex III, point 3.3.3, of Regulation (EU) 2023/1230 per record, quotations re-checked against the archived text.","Research proposition, not validated; archived wording only (EUR-Lex consolidated text, not the authentic Official Journal text). Verify scope, role, applicable version and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-d64187a3-71a3-4436-9895-8431b75c5b7b","evidenceIds":["e1"],"note":"Atomic successor: main braking mechanism."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-01-20","evidenceIds":["e4","e5","e6","e7","e8"],"note":"Regulation (EU) 2023/1230 applies from 20 January 2027 (Article 54, second paragraph; date as corrected by corrigendum C1). The rule in this record (Annex III point 3.3.3, second paragraph, first sentence) is not among the provisions that Article 54 lets apply earlier. The archived consolidation of 27 July 2026 shows the quoted rule as original text, not as a later amendment. Future rule: not yet applicable on 26 December 2026."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-1a888e76-16ef-47e2-9d80-df93a3a08cc0

- inputSha256: `6bec2a594eee40deaa46fcd32ca40504b4569d34d161b5daeb59b42db8a6896e`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-1937bddb8e8c74f656aabbc8 (context), eu-machinery-regulation-2023-1230/p-ecb8fc99edac259e8dd3db0b (cited), eu-machinery-regulation-2023-1230/p-2a4158c9e4b2e399c7e1c241 (context), eu-machinery-regulation-2023-1230/p-ab77056e3d31317fb839b4f1 (context), eu-machinery-regulation-2023-1230/p-a06daab11490f2b92f419673 (cited), eu-machinery-regulation-2023-1230/p-675aef8eeba53e2d08597e00 (cited), eu-machinery-regulation-2023-1230/p-8dbdb43dfa2c698735a02715 (cited), eu-machinery-regulation-2023-1230/p-fb3129196997b68653a6d98c (cited), eu-machinery-regulation-2023-1230/p-676ea451ad11fabc340aa6e3 (context), eu-machinery-regulation-2023-1230/p-db41a88cfdc049dcde96a703 (context), eu-machinery-regulation-2023-1230/p-134b4650c569fd5d76d35979 (cited), eu-machinery-regulation-2023-1230/p-909fa74a6da28427fa26b1fa (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1a888e76-16ef-47e2-9d80-df93a3a08cc0","kind":"obligation","title":"Regulation (EU) 2023/1230, Annex III, point 1.7.5, second sentence: sales literature describing performance characteristics must contain the same emission data as the instructions","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-ecb8fc99edac259e8dd3db0b","quote":"Verkoopdocumentatie waarin de prestatiekenmerken van machines of verwante producten worden beschreven, moet dezelfde gegevens over emissies bevatten als de gebruiksaanwijzing."},{"id":"e2","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a06daab11490f2b92f419673","quote":"Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ .\nDe volgende artikelen zijn evenwel van toepassing met ingang van de volgende data:\na)\nde artikelen 26 tot en met 42 met ingang van ►C1 20 januari 2024 ◄ ;"},{"id":"e3","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-675aef8eeba53e2d08597e00","quote":"artikel 50, lid 1, met ingang van ►C1 20 oktober 2026 ◄ ;"},{"id":"e4","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-8dbdb43dfa2c698735a02715","quote":"artikel 6, lid 7, en de artikelen 48 en 52 met ingang van ►C1 19 juli 2023 ◄ ;"},{"id":"e5","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-fb3129196997b68653a6d98c","quote":"artikel 6, leden 2 tot en met 6, lid 8 en lid 11, artikel 47 en artikel 53, lid 3, met ingang van ►C1 20 juli 2024 ◄ ."},{"id":"e6","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-134b4650c569fd5d76d35979","quote":"Rectificatie, PB L 169, 4.7.2023, blz. 35 ((EU) 2023/1230)"}],"actor":{"text":"Manufacturer of machinery or related products","evidenceIds":["e1"]},"action":{"text":"Ensure that the sales literature contains the same emission data as the instructions.","evidenceIds":["e1"]},"conditions":[{"text":"The sales literature describes the performance characteristics of the machinery or related product.","evidenceIds":["e1"]}],"limitations":["Annex III, point 1.7.5, second sentence only. The first sentence (no contradiction with the instructions on health and safety aspects) is in lk-24da1aef-b7c9-478c-91e5-e5121c2a33fe. The point is an essential health and safety requirement of Annex III and names no actor; the manufacturer is stated as actor because Article 10(1) places design and manufacture in accordance with Annex III on the manufacturer, which this record does not quote. Which emission data the instructions must contain is set elsewhere in Annex III and is not stated here.","General application of Regulation (EU) 2023/1230 is 20 January 2027, subject to exceptions and transitional provisions. Manufacturer duties are not automatically site employer duties. No executable rule.","LR5 improvement 2026-12-26: split from lk-c5b1c21d-de3a-449a-8f76-958d9f9e3d1f; one sentence of Annex III, point 1.7.5, of Regulation (EU) 2023/1230 per record, quotation re-checked against the archived text.","Research proposition, not validated; archived wording only (EUR-Lex consolidated text, not the authentic Official Journal text). Verify scope, role, applicable version and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-c5b1c21d-de3a-449a-8f76-958d9f9e3d1f","evidenceIds":["e1"],"note":"Atomic successor: same emission data in sales literature describing performance characteristics."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-01-20","evidenceIds":["e2","e3","e4","e5","e6"],"note":"Regulation (EU) 2023/1230 applies from 20 January 2027 (Article 54, second paragraph; date as corrected by corrigendum C1). The rule in this record (Annex III point 1.7.5, second sentence) is not among the provisions that Article 54 lets apply earlier. The archived consolidation of 27 July 2026 shows the quoted rule as original text, not as a later amendment. Future rule: not yet applicable on 26 December 2026."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-1f61bce9-8e17-4bcc-a84a-7718ab7ce0d4

- inputSha256: `6229908e7df1efb0360ae40db7defcc4392c7a7f46eb0b57b2baed022ad6e69d`
- dependencyDigests: `{}`
- passages: eu-ai-act-regulation-2024-1689/p-a531c8f2edf4c8d07fe9dfdb (context), eu-ai-act-regulation-2024-1689/p-c5514d32db427c235288039b (cited), eu-ai-act-regulation-2024-1689/p-c6cc145a980745bb25482c9a (context), eu-ai-act-regulation-2024-1689/p-4e428ce07092f67101cb9e4e (context), eu-ai-act-regulation-2024-1689/p-6abc0547ec41fe9c00919b55 (cited), eu-ai-act-regulation-2024-1689/p-222f08e18c23360bf25d3be9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1f61bce9-8e17-4bcc-a84a-7718ab7ce0d4","kind":"exception","title":"AI Act personal non-professional deployer scope","jurisdiction":"EU","regulatoryIds":["REG-e969177c-6815-4727-8dd5-6e1d6b6f2274"],"evidence":[{"id":"e1","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-c5514d32db427c235288039b","quote":"Deze verordening is niet van toepassing op verplichtingen van gebruiksverantwoordelijken die natuurlijke personen zijn die AI-systemen gebruiken in het kader van een louter persoonlijke niet-professionele activiteit."},{"id":"e2","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"de hoofdstukken I en II van toepassing met ingang van 2 februari 2025"}],"actor":{"text":"Natural-person deployers.","evidenceIds":["e1"]},"action":{"text":"Deployer obligations do not apply to use in purely personal non-professional activity.","evidenceIds":["e1"]},"timing":[{"text":"Chapter I, which contains Article 2, applies from 2 February 2025 (Article 113(a)).","evidenceIds":["e2"]}],"limitations":["Archived consolidated text of 27 July 2026; check authentic Official Journal acts, role and classification before applying. No legal classification of Flie is inferred.","Research proposition, not validated, not an executable rule. Empty arrays do not establish absence of other conditions or exceptions.","LR5 improvement 2026-12-26: the Article 113(a) application date added with evidence; the review reference removed from the limitations."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-02-02","evidenceIds":["e2"],"note":"Article 2(10) of Regulation (EU) 2024/1689 (AI Act) is in Chapter I, which applies from 2 February 2025 (Article 113, third paragraph, point (a)). The quoted rule is original wording, not changed by Regulation (EU) 2026/1744; the later date that point (a) now also contains concerns only parts of Article 5. The deployer obligations from which this rule exempts start on their own, partly later, dates."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidated text of 27 July 2026; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-24da1aef-b7c9-478c-91e5-e5121c2a33fe

- inputSha256: `afecc7a9b862583fa3fccbcbc5b47d8cf57d75726be23a4e08a2287856b2fd6f`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-1937bddb8e8c74f656aabbc8 (context), eu-machinery-regulation-2023-1230/p-ecb8fc99edac259e8dd3db0b (cited), eu-machinery-regulation-2023-1230/p-2a4158c9e4b2e399c7e1c241 (context), eu-machinery-regulation-2023-1230/p-ab77056e3d31317fb839b4f1 (context), eu-machinery-regulation-2023-1230/p-a06daab11490f2b92f419673 (cited), eu-machinery-regulation-2023-1230/p-675aef8eeba53e2d08597e00 (cited), eu-machinery-regulation-2023-1230/p-8dbdb43dfa2c698735a02715 (cited), eu-machinery-regulation-2023-1230/p-fb3129196997b68653a6d98c (cited), eu-machinery-regulation-2023-1230/p-676ea451ad11fabc340aa6e3 (context), eu-machinery-regulation-2023-1230/p-db41a88cfdc049dcde96a703 (context), eu-machinery-regulation-2023-1230/p-134b4650c569fd5d76d35979 (cited), eu-machinery-regulation-2023-1230/p-909fa74a6da28427fa26b1fa (context)

```json
{"schemaVersion":"1.2.0","id":"lk-24da1aef-b7c9-478c-91e5-e5121c2a33fe","kind":"obligation","title":"Regulation (EU) 2023/1230, Annex III, point 1.7.5, first sentence: sales literature describing machinery or related products must not contradict the instructions on health and safety aspects","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-ecb8fc99edac259e8dd3db0b","quote":"Verkoopdocumentatie waarin machines of verwante producten worden beschreven, mag niet in tegenspraak zijn met de gebruiksaanwijzing inzake gezondheids- en veiligheidsaspecten."},{"id":"e2","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a06daab11490f2b92f419673","quote":"Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ .\nDe volgende artikelen zijn evenwel van toepassing met ingang van de volgende data:\na)\nde artikelen 26 tot en met 42 met ingang van ►C1 20 januari 2024 ◄ ;"},{"id":"e3","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-675aef8eeba53e2d08597e00","quote":"artikel 50, lid 1, met ingang van ►C1 20 oktober 2026 ◄ ;"},{"id":"e4","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-8dbdb43dfa2c698735a02715","quote":"artikel 6, lid 7, en de artikelen 48 en 52 met ingang van ►C1 19 juli 2023 ◄ ;"},{"id":"e5","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-fb3129196997b68653a6d98c","quote":"artikel 6, leden 2 tot en met 6, lid 8 en lid 11, artikel 47 en artikel 53, lid 3, met ingang van ►C1 20 juli 2024 ◄ ."},{"id":"e6","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-134b4650c569fd5d76d35979","quote":"Rectificatie, PB L 169, 4.7.2023, blz. 35 ((EU) 2023/1230)"}],"actor":{"text":"Manufacturer of machinery or related products","evidenceIds":["e1"]},"action":{"text":"Ensure that sales literature describing the machinery or related product does not contradict the instructions as regards health and safety aspects.","evidenceIds":["e1"]},"conditions":[{"text":"The sales literature describes the machinery or related product.","evidenceIds":["e1"]}],"limitations":["Annex III, point 1.7.5, first sentence only. The second sentence (emission data in sales literature describing performance characteristics) is in lk-1a888e76-16ef-47e2-9d80-df93a3a08cc0. The point is an essential health and safety requirement of Annex III and names no actor; the manufacturer is stated as actor because Article 10(1) places design and manufacture in accordance with Annex III on the manufacturer, which this record does not quote.","General application of Regulation (EU) 2023/1230 is 20 January 2027, subject to exceptions and transitional provisions. Manufacturer duties are not automatically site employer duties. No executable rule.","LR5 improvement 2026-12-26: split from lk-c5b1c21d-de3a-449a-8f76-958d9f9e3d1f; one sentence of Annex III, point 1.7.5, of Regulation (EU) 2023/1230 per record, quotation re-checked against the archived text.","Research proposition, not validated; archived wording only (EUR-Lex consolidated text, not the authentic Official Journal text). Verify scope, role, applicable version and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-c5b1c21d-de3a-449a-8f76-958d9f9e3d1f","evidenceIds":["e1"],"note":"Atomic successor: non-contradiction of sales literature with the instructions on health and safety aspects."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-01-20","evidenceIds":["e2","e3","e4","e5","e6"],"note":"Regulation (EU) 2023/1230 applies from 20 January 2027 (Article 54, second paragraph; date as corrected by corrigendum C1). The rule in this record (Annex III point 1.7.5, first sentence) is not among the provisions that Article 54 lets apply earlier. The archived consolidation of 27 July 2026 shows the quoted rule as original text, not as a later amendment. Future rule: not yet applicable on 26 December 2026."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-83e6a25c-8880-4f5d-88fd-47a85cc1de65

- inputSha256: `09011e1a4d5c72cdc80c636a5ce36d1e765400b33e3ef7f49004532a8dee5f77`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-66e9b21b2aecce1ee3e7ffb4 (context), eu-machinery-regulation-2023-1230/p-f35c1dd7ba5047ff85262872 (cited), eu-machinery-regulation-2023-1230/p-3d5eb110efd7488dd3ad4f43 (context), eu-machinery-regulation-2023-1230/p-ab77056e3d31317fb839b4f1 (context), eu-machinery-regulation-2023-1230/p-a06daab11490f2b92f419673 (cited), eu-machinery-regulation-2023-1230/p-675aef8eeba53e2d08597e00 (cited), eu-machinery-regulation-2023-1230/p-8dbdb43dfa2c698735a02715 (cited), eu-machinery-regulation-2023-1230/p-fb3129196997b68653a6d98c (cited), eu-machinery-regulation-2023-1230/p-676ea451ad11fabc340aa6e3 (context), eu-machinery-regulation-2023-1230/p-db41a88cfdc049dcde96a703 (context), eu-machinery-regulation-2023-1230/p-134b4650c569fd5d76d35979 (cited), eu-machinery-regulation-2023-1230/p-909fa74a6da28427fa26b1fa (context)

```json
{"schemaVersion":"1.2.0","id":"lk-83e6a25c-8880-4f5d-88fd-47a85cc1de65","kind":"obligation","title":"Regulation (EU) 2023/1230, Annex III point 6.1.1: machinery intended for lifting persons or persons and goods must have a carrier suspension or support system that ensures an adequate overall level of safety and prevents the carrier from falling","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-f35c1dd7ba5047ff85262872","quote":"Machines en verwante producten die bestemd zijn voor het heffen van personen of personen en goederen, moeten voorzien zijn van een ophangings- of ondersteuningsinrichting voor de drager die zodanig is ontworpen en gebouwd dat een aanvaardbaar algemeen veiligheidsniveau wordt gegarandeerd en dat wordt voorkomen dat de drager valt."},{"id":"e2","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-f35c1dd7ba5047ff85262872","quote":"Machines en verwante producten waaraan specifieke risico’s in verband met het heffen of hijsen van personen verbonden zijn, moeten aan alle in dit hoofdstuk opgenomen relevante essentiële veiligheids- en gezondheidseisen voldoen (zie Algemene beginselen, punt 4)."},{"id":"e3","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a06daab11490f2b92f419673","quote":"Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ .\nDe volgende artikelen zijn evenwel van toepassing met ingang van de volgende data:\na)\nde artikelen 26 tot en met 42 met ingang van ►C1 20 januari 2024 ◄ ;"},{"id":"e4","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-675aef8eeba53e2d08597e00","quote":"artikel 50, lid 1, met ingang van ►C1 20 oktober 2026 ◄ ;"},{"id":"e5","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-8dbdb43dfa2c698735a02715","quote":"artikel 6, lid 7, en de artikelen 48 en 52 met ingang van ►C1 19 juli 2023 ◄ ;"},{"id":"e6","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-fb3129196997b68653a6d98c","quote":"artikel 6, leden 2 tot en met 6, lid 8 en lid 11, artikel 47 en artikel 53, lid 3, met ingang van ►C1 20 juli 2024 ◄ ."},{"id":"e7","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-134b4650c569fd5d76d35979","quote":"Rectificatie, PB L 169, 4.7.2023, blz. 35 ((EU) 2023/1230)"}],"actor":{"text":"Manufacturer of machinery or related products intended for lifting persons or persons and goods","evidenceIds":["e1","e2"]},"action":{"text":"Equip the machinery with a suspension or support system for the carrier, designed and constructed so as to ensure an adequate overall level of safety and to prevent the carrier from falling.","evidenceIds":["e1"]},"conditions":[{"text":"Machinery or related products intended for lifting persons or persons and goods, within Annex III chapter 6 (specific hazards due to lifting persons), which must meet all relevant requirements of that chapter.","evidenceIds":["e1","e2"]}],"limitations":["Annex III, point 6.1.1, second paragraph, second sentence, only. The doubled component working coefficients are in lk-c83b8cd0-01e5-4809-91fa-3ad23a0da12e; the rule of at least two independent ropes or chains for a suspended carrier (third paragraph) is recorded separately. 'Adequate overall level of safety' is not quantified in this point.","General application of Regulation (EU) 2023/1230 is 20 January 2027, subject to exceptions and transitional provisions. Manufacturer duties are not automatically site employer duties. No executable rule.","LR5 improvement 2026-12-26: split from lk-db6083d0-4362-4c6c-8afe-5574611e55eb; one rule of Annex III, point 6.1.1, of Regulation (EU) 2023/1230 per record, quotations re-checked against the archived text.","Research proposition, not validated; archived wording only (EUR-Lex consolidated text, not the authentic Official Journal text). Verify scope, role, applicable version and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-db6083d0-4362-4c6c-8afe-5574611e55eb","evidenceIds":["e1"],"note":"Atomic successor: carrier suspension or support system."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-01-20","evidenceIds":["e3","e4","e5","e6","e7"],"note":"Regulation (EU) 2023/1230 applies from 20 January 2027 (Article 54, second paragraph; date as corrected by corrigendum C1). The rule in this record (Annex III point 6.1.1, second paragraph, second sentence) is not among the provisions that Article 54 lets apply earlier. The archived consolidation of 27 July 2026 shows the quoted rule as original text, not as a later amendment. Future rule: not yet applicable on 26 December 2026."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-8732ebeb-10da-4b78-a900-cfd63260c5af

- inputSha256: `bea4bae1fb82d83a67cd91d46dac5cc67f4b9abefe48b15639846f8de52a348f`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-6d8be7600869dad41c8bf733 (cited), eu-machinery-regulation-2023-1230/p-881ea47ad6e5f0df438c12d7 (cited), eu-machinery-regulation-2023-1230/p-d6a1a4ba6c326a940f10c3fb (context), eu-machinery-regulation-2023-1230/p-175441637636aa3749e2e1e0 (context), eu-machinery-regulation-2023-1230/p-78b9bf25a4c06b41cb4b4a78 (context), eu-machinery-regulation-2023-1230/p-cd26c88d3198e2525e3940de (cited), eu-machinery-regulation-2023-1230/p-a4925c4bee0b782875a8f1d3 (context), eu-machinery-regulation-2023-1230/p-ab77056e3d31317fb839b4f1 (context), eu-machinery-regulation-2023-1230/p-a06daab11490f2b92f419673 (cited), eu-machinery-regulation-2023-1230/p-675aef8eeba53e2d08597e00 (cited), eu-machinery-regulation-2023-1230/p-8dbdb43dfa2c698735a02715 (cited), eu-machinery-regulation-2023-1230/p-fb3129196997b68653a6d98c (cited), eu-machinery-regulation-2023-1230/p-676ea451ad11fabc340aa6e3 (context), eu-machinery-regulation-2023-1230/p-db41a88cfdc049dcde96a703 (context), eu-machinery-regulation-2023-1230/p-134b4650c569fd5d76d35979 (cited), eu-machinery-regulation-2023-1230/p-909fa74a6da28427fa26b1fa (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8732ebeb-10da-4b78-a900-cfd63260c5af","kind":"obligation","title":"Regulation (EU) 2023/1230, Annex III Part B point 1: risk assessment and reduction cover risks from interactions between machines functioning as an integrated whole (Article 3, point 1(d))","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-881ea47ad6e5f0df438c12d7","quote":"De risicobeoordeling en de risicoreductie omvatten de risico’s die voortvloeien uit de interacties tussen machines die, teneinde tot hetzelfde resultaat te komen, zodanig zijn opgesteld en worden bestuurd dat zij als één geheel functioneren en dus een machine vormen als omschreven in artikel 3, punt 1), d)."},{"id":"e2","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-6d8be7600869dad41c8bf733","quote":"De fabrikant van een machine of een verwant product moet ervoor zorgen dat een risicobeoordeling wordt uitgevoerd om na te gaan welke essentiële veiligheids- en gezondheidseisen op die machine of op dat verwant product van toepassing zijn."},{"id":"e3","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-881ea47ad6e5f0df438c12d7","quote":"5. Deze algemene beginselen zijn van toepassing op de risicobeoordeling die door de fabrikant van niet voltooide machines wordt verricht."},{"id":"e4","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-cd26c88d3198e2525e3940de","quote":"samenstel van machines als bedoeld in de punten a), b) en c) of van niet voltooide machines, dat – teneinde tot hetzelfde resultaat te komen – zodanig is opgesteld en wordt bestuurd dat het als één geheel functioneert;"},{"id":"e5","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a06daab11490f2b92f419673","quote":"Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ .\nDe volgende artikelen zijn evenwel van toepassing met ingang van de volgende data:\na)\nde artikelen 26 tot en met 42 met ingang van ►C1 20 januari 2024 ◄ ;"},{"id":"e6","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-675aef8eeba53e2d08597e00","quote":"artikel 50, lid 1, met ingang van ►C1 20 oktober 2026 ◄ ;"},{"id":"e7","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-8dbdb43dfa2c698735a02715","quote":"artikel 6, lid 7, en de artikelen 48 en 52 met ingang van ►C1 19 juli 2023 ◄ ;"},{"id":"e8","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-fb3129196997b68653a6d98c","quote":"artikel 6, leden 2 tot en met 6, lid 8 en lid 11, artikel 47 en artikel 53, lid 3, met ingang van ►C1 20 juli 2024 ◄ ."},{"id":"e9","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-134b4650c569fd5d76d35979","quote":"Rectificatie, PB L 169, 4.7.2023, blz. 35 ((EU) 2023/1230)"}],"actor":{"text":"Manufacturer of machinery or a related product carrying out the risk assessment of Annex III Part B point 1; under Part B point 5 these general principles also apply to the risk assessment carried out by the manufacturer of partly completed machinery.","evidenceIds":["e2","e3"]},"action":{"text":"Cover in the risk assessment and risk reduction the risks arising from the interactions between machines that, in order to achieve the same result, are arranged and controlled so that they function as an integrated whole and thus form a machine as defined in Article 3, point 1(d).","evidenceIds":["e1"]},"conditions":[{"text":"Only assemblies of machines (as referred to in Article 3, point 1(a) to (c)) or of partly completed machinery that, in order to achieve the same result, are arranged and controlled so that they function as an integrated whole (Article 3, point 1(d)).","evidenceIds":["e1","e4"]}],"limitations":["Split on 2026-12-26 from lk-a9635287-c5d3-4e1f-84d0-c78fe56f7888; this record states only the second sentence of the last paragraph of Annex III Part B point 1; the sentence on self-evolving behaviour or logic is lk-ec4c4574-76df-4fdd-919c-2e056263c693.","Unreviewed research from selected archived passages of P1-006; not exhaustive. Empty exceptions does not establish that none exist. Verify surrounding provisions, scope, role, applicable version and Belgian implementation before use.","Regulation (EU) 2023/1230 generally applies from 20 January 2027; exceptions, including crisis amendments and their effective dates, require separate verification. Do not equate manufacturer requirements with ordinary site employer duties."],"relationships":[{"type":"SPLIT_FROM","target":"lk-a9635287-c5d3-4e1f-84d0-c78fe56f7888","evidenceIds":["e1"],"note":"Atomic successor: second sentence of the last paragraph of Annex III Part B point 1 (interactions between machines functioning as an integrated whole)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-01-20","evidenceIds":["e5","e6","e7","e8","e9"],"note":"Regulation (EU) 2023/1230 applies from 20 January 2027 (Article 54, second paragraph; date as corrected by corrigendum C1). The rule in this record (Annex III Part B point 1, last paragraph, second sentence, with point 5 and Article 3, point 1(d)) is not among the provisions that Article 54 lets apply earlier. The archived consolidation of 27 July 2026 shows the quoted rule as original text, not as a later amendment. Future rule: not yet applicable on 26 December 2026."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-9336c0d9-fcfd-4f71-8ea8-73ad0c73d090

- inputSha256: `e7c209bbc13e81d4e7c223e9460903a63e4fb9afa4f11b13f80758e47fec04c4`
- dependencyDigests: `{}`
- passages: eu-ai-act-regulation-2024-1689/p-47f0e78385e71ef57f9f7f98 (context), eu-ai-act-regulation-2024-1689/p-74199e71b2caadf1a501b3ea (cited), eu-ai-act-regulation-2024-1689/p-79d56bc0bc0cb184b8fa71f4 (context), eu-ai-act-regulation-2024-1689/p-8ade8fdacc0fb4afd90b02e4 (context), eu-ai-act-regulation-2024-1689/p-fadc0a40596e164454f75198 (cited), eu-ai-act-regulation-2024-1689/p-d8066c5e90d83aa80b5dfa6f (context), eu-ai-act-regulation-2024-1689/p-4e428ce07092f67101cb9e4e (context), eu-ai-act-regulation-2024-1689/p-6abc0547ec41fe9c00919b55 (cited), eu-ai-act-regulation-2024-1689/p-222f08e18c23360bf25d3be9 (context), eu-ai-act-regulation-2024-1689/p-832a64cb73d3a07d36f3c601 (context), eu-ai-act-regulation-2024-1689/p-7e5599173ccdfa0a72c39cdf (cited), eu-ai-act-regulation-2024-1689/p-d74437c90f0ce84590a81d82 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9336c0d9-fcfd-4f71-8ea8-73ad0c73d090","kind":"obligation","title":"AI Act Annex XII: information for downstream model integrators","jurisdiction":"EU","regulatoryIds":["REG-e969177c-6815-4727-8dd5-6e1d6b6f2274"],"evidence":[{"id":"e1","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-74199e71b2caadf1a501b3ea","quote":"technische documentatie voor aanbieders van AI-modellen voor algemene doeleinden aan aanbieders verder in de AI-waardeketen die het model in hun AI-systeem integreren"},{"id":"e2","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-74199e71b2caadf1a501b3ea","quote":"De in artikel 53, lid 1, punt b), bedoelde informatie omvat ten minste de volgende elementen:"},{"id":"e3","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-74199e71b2caadf1a501b3ea","quote":"de taken die het model moet uitvoeren en het type en de aard van AI-systemen waarin het kan worden geïntegreerd;"},{"id":"e4","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-74199e71b2caadf1a501b3ea","quote":"de „acceptable use policies” die van toepassing zijn;"},{"id":"e5","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-74199e71b2caadf1a501b3ea","quote":"de releasedatum en de wijze van verspreiding;"},{"id":"e6","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-fadc0a40596e164454f75198","quote":"De in lid 1, punten a) en b) genoemde verplichtingen gelden niet voor aanbieders van AI-modellen die worden vrijgegeven in het kader van een vrije en opensource licentie die de raadpleging, het gebruik, de wijziging en distributie van het model mogelijk maakt en waarvan de parameters, met inbegrip van de wegingen, de informatie over de modelarchitectuur en de informatie over het gebruik van het model, openbaar worden gemaakt."},{"id":"e7","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-fadc0a40596e164454f75198","quote":"Deze uitzondering is niet van toepassing op AI-modellen voor algemene doeleinden met systeemrisico's."},{"id":"e8","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"hoofdstuk III, afdeling 4, hoofdstuk V, hoofdstuk VII en hoofdstuk XII en artikel 78 van toepassing met ingang van 2 augustus 2025, met uitzondering van artikel 101;"},{"id":"e9","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-7e5599173ccdfa0a72c39cdf","quote":"Aanbieders van AI-modellen voor algemene doeleinden die vóór 2 augustus 2025 in de handel zijn gebracht, ondernemen de nodige stappen om uiterlijk op 2 augustus 2027 aan de verplichtingen van deze verordening te voldoen."}],"actor":{"text":"GPAI model providers supplying information to downstream system providers.","evidenceIds":["e1","e2","e3","e4","e5"]},"action":{"text":"Include model tasks, compatible system types, applicable acceptable-use policies, release date and distribution method among minimum information.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"Article 53(1)(b) documentation.","evidenceIds":["e1","e2","e3","e4","e5"]}],"exceptions":[{"text":"The Article 53(1)(b) obligation, which Annex XII fills, does not apply to providers of AI models released under a free and open-source licence that allows the model to be accessed, used, modified and distributed and whose parameters, including the weights, the information on the model architecture and the information on model usage are made public (Article 53(2)). This exception does not apply to general-purpose AI models with systemic risk.","evidenceIds":["e6","e7"]}],"timing":[{"text":"Chapter V, which contains Article 53, applies from 2 August 2025 (Article 113(b)). Providers of general-purpose AI models placed on the market before 2 August 2025 take the necessary steps to comply by 2 August 2027 (Article 111(3)).","evidenceIds":["e8","e9"]}],"limitations":["Annex XII point 1(a) to (c) only; the other elements of Annex XII are not stated here.","Archived consolidated wording only; authentic publication, amendments after the consolidation and company applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule.","LR5 improvement 2026-12-26: the Article 53(2) open-source exception with its systemic-risk counter-exception, the Article 113(b) application date and the Article 111(3) transition added with evidence."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-08-02","evidenceIds":["e8"],"note":"Article 53 of Regulation (EU) 2024/1689 (AI Act), which makes Annex XII binding, is in Chapter V, which applies from 2 August 2025 (Article 113, third paragraph, point (b)). The quoted text of Article 53 and Annex XII is original wording. For models placed on the market before 2 August 2025, Article 111(3) gives providers until 2 August 2027."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidated text of 27 July 2026; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-a9af7694-1e08-4512-a634-45c64167ca34

- inputSha256: `e14f58a6b11c9a8d525f8e0bc740e40834ff1204b480c12db8df186cfbbe38be`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-bca7cd1444230586cce761ad (context), eu-machinery-regulation-2023-1230/p-eb6494963134e48457d868aa (cited), eu-machinery-regulation-2023-1230/p-49d3530850faec79943018a5 (context), eu-machinery-regulation-2023-1230/p-f0dc3b14c6d2a25cd24c4bb3 (context), eu-machinery-regulation-2023-1230/p-f37b26ad2cd5044b3162bb03 (cited), eu-machinery-regulation-2023-1230/p-ab77056e3d31317fb839b4f1 (context), eu-machinery-regulation-2023-1230/p-a06daab11490f2b92f419673 (cited), eu-machinery-regulation-2023-1230/p-675aef8eeba53e2d08597e00 (cited), eu-machinery-regulation-2023-1230/p-8dbdb43dfa2c698735a02715 (cited), eu-machinery-regulation-2023-1230/p-fb3129196997b68653a6d98c (cited), eu-machinery-regulation-2023-1230/p-676ea451ad11fabc340aa6e3 (context), eu-machinery-regulation-2023-1230/p-db41a88cfdc049dcde96a703 (context), eu-machinery-regulation-2023-1230/p-134b4650c569fd5d76d35979 (cited), eu-machinery-regulation-2023-1230/p-909fa74a6da28427fa26b1fa (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a9af7694-1e08-4512-a634-45c64167ca34","kind":"obligation","title":"Regulation: verification tests for direct load-lifting chains ropes and ends","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-eb6494963134e48457d868aa","quote":"Om te controleren of de adequate gebruikscoëfficiënt wordt bereikt, moet de fabrikant voor elk rechtstreeks voor het hijsen van de last gebruikt type ketting en kabel en voor elk type kabeluiteinde de passende tests verrichten of laten verrichten."},{"id":"e2","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-f37b26ad2cd5044b3162bb03","quote":"Machines of verwante producten waaraan risico’s in verband met hijs- of hefverrichtingen verbonden zijn, moeten aan alle in dit hoofdstuk opgenomen relevante essentiële veiligheids- en gezondheidseisen voldoen (zie Algemene beginselen, punt 4)."},{"id":"e3","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-eb6494963134e48457d868aa","quote":"4.1.2.4. Schijven, trommels, rollen, kabels en kettingen"},{"id":"e4","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a06daab11490f2b92f419673","quote":"Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ .\nDe volgende artikelen zijn evenwel van toepassing met ingang van de volgende data:\na)\nde artikelen 26 tot en met 42 met ingang van ►C1 20 januari 2024 ◄ ;"},{"id":"e5","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-675aef8eeba53e2d08597e00","quote":"artikel 50, lid 1, met ingang van ►C1 20 oktober 2026 ◄ ;"},{"id":"e6","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-8dbdb43dfa2c698735a02715","quote":"artikel 6, lid 7, en de artikelen 48 en 52 met ingang van ►C1 19 juli 2023 ◄ ;"},{"id":"e7","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-fb3129196997b68653a6d98c","quote":"artikel 6, leden 2 tot en met 6, lid 8 en lid 11, artikel 47 en artikel 53, lid 3, met ingang van ►C1 20 juli 2024 ◄ ."},{"id":"e8","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-134b4650c569fd5d76d35979","quote":"Rectificatie, PB L 169, 4.7.2023, blz. 35 ((EU) 2023/1230)"}],"actor":{"text":"Manufacturer of machinery or related product within the scope of the cited provision","evidenceIds":["e1"]},"action":{"text":"Perform or arrange appropriate tests for each type of chain and rope directly used to lift the load and each rope-end type to verify an adequate working coefficient.","evidenceIds":["e1"]},"conditions":[{"text":"Machinery or related products presenting hazards due to lifting operations (Annex III Part 4); the test duty sits in point 4.1.2.4 and concerns chains and ropes used directly for lifting the load and rope terminations, not the separate component tests for lifting accessories in point 4.1.2.5.","evidenceIds":["e1","e2","e3"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","General application of Regulation (EU) 2023/1230 is 20 January 2027, subject to exceptions and transitional provisions. Manufacturer duties are not automatically site employer duties. No executable rule.","LR5 improvement 2026-12-26: added the condition that the duty belongs to Annex III Part 4 (machinery or related products presenting hazards due to lifting operations), point 4.1.2.4."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-01-20","evidenceIds":["e4","e5","e6","e7","e8"],"note":"Regulation (EU) 2023/1230 applies from 20 January 2027 (Article 54, second paragraph; date as corrected by corrigendum C1). The rule in this record (Annex III point 4.1.2.4, last paragraph) is not among the provisions that Article 54 lets apply earlier. The archived consolidation of 27 July 2026 shows the quoted rule as original text, not as a later amendment. Future rule: not yet applicable on 26 December 2026."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-ae3f4bad-eccf-412b-b1b4-ecfa5ef39a1c

- inputSha256: `42e405ed3ef82b0f1212159e2e56374bf16bc4712ea1248d964428e285025356`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-d4f513a48512a6b07adf031c (context), eu-machinery-regulation-2023-1230/p-43e020f01514d9e143ea46b9 (cited), eu-machinery-regulation-2023-1230/p-b764e56f1e9ffee04e66bd25 (context), eu-machinery-regulation-2023-1230/p-ab77056e3d31317fb839b4f1 (context), eu-machinery-regulation-2023-1230/p-a06daab11490f2b92f419673 (cited), eu-machinery-regulation-2023-1230/p-675aef8eeba53e2d08597e00 (cited), eu-machinery-regulation-2023-1230/p-8dbdb43dfa2c698735a02715 (cited), eu-machinery-regulation-2023-1230/p-fb3129196997b68653a6d98c (cited), eu-machinery-regulation-2023-1230/p-676ea451ad11fabc340aa6e3 (context), eu-machinery-regulation-2023-1230/p-db41a88cfdc049dcde96a703 (context), eu-machinery-regulation-2023-1230/p-134b4650c569fd5d76d35979 (cited), eu-machinery-regulation-2023-1230/p-909fa74a6da28427fa26b1fa (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ae3f4bad-eccf-412b-b1b4-ecfa5ef39a1c","kind":"obligation","title":"Regulation: durable lifting accessory markings","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-43e020f01514d9e143ea46b9","quote":"De informatie moet leesbaar zijn en moet aangebracht worden op een plaats waar zij niet kan verdwijnen als gevolg van slijtage en waar zij geen gevaar vormt voor de sterkte van het gereedschap."},{"id":"e2","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-43e020f01514d9e143ea46b9","quote":"Hijs- of hefgereedschappen moeten de volgende informatie dragen:"},{"id":"e3","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-43e020f01514d9e143ea46b9","quote":"identificatie van het materiaal wanneer deze informatie nodig is met het oog op het veilige gebruik ervan;"},{"id":"e4","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-43e020f01514d9e143ea46b9","quote":"de maximale werklast."},{"id":"e5","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-43e020f01514d9e143ea46b9","quote":"Indien het onmogelijk is deze informatie op de hijs- of hefgereedschappen aan te brengen, moet de in de eerste alinea vermelde informatie worden aangebracht op een etiket of een ander gelijkwaardig middel en stevig aan het gereedschap worden bevestigd."},{"id":"e6","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a06daab11490f2b92f419673","quote":"Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ .\nDe volgende artikelen zijn evenwel van toepassing met ingang van de volgende data:\na)\nde artikelen 26 tot en met 42 met ingang van ►C1 20 januari 2024 ◄ ;"},{"id":"e7","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-675aef8eeba53e2d08597e00","quote":"artikel 50, lid 1, met ingang van ►C1 20 oktober 2026 ◄ ;"},{"id":"e8","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-8dbdb43dfa2c698735a02715","quote":"artikel 6, lid 7, en de artikelen 48 en 52 met ingang van ►C1 19 juli 2023 ◄ ;"},{"id":"e9","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-fb3129196997b68653a6d98c","quote":"artikel 6, leden 2 tot en met 6, lid 8 en lid 11, artikel 47 en artikel 53, lid 3, met ingang van ►C1 20 juli 2024 ◄ ."},{"id":"e10","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-134b4650c569fd5d76d35979","quote":"Rectificatie, PB L 169, 4.7.2023, blz. 35 ((EU) 2023/1230)"}],"actor":{"text":"Manufacturer of machinery or related product within the scope of the cited provision","evidenceIds":["e1"]},"action":{"text":"Ensure that the information lifting accessories must bear under Annex III point 4.3.2 (identification of the material where this is needed for safe use, and the maximum working load; on a label or other equivalent means firmly affixed to the accessory where marking it on the accessory is impossible) is legible and placed where it cannot disappear through wear and does not jeopardise the strength of the accessory.","evidenceIds":["e1","e2","e3","e4","e5"]},"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","General application of Regulation (EU) 2023/1230 is 20 January 2027, subject to exceptions and transitional provisions. Manufacturer duties are not automatically site employer duties. No executable rule.","LR5 improvement 2026-12-26: the action now names the information of Annex III point 4.3.2 (material identification where needed for safe use; maximum working load; label fallback)."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-01-20","evidenceIds":["e6","e7","e8","e9","e10"],"note":"Regulation (EU) 2023/1230 applies from 20 January 2027 (Article 54, second paragraph; date as corrected by corrigendum C1). The rule in this record (Annex III point 4.3.2) is not among the provisions that Article 54 lets apply earlier. The archived consolidation of 27 July 2026 shows the quoted rule as original text, not as a later amendment. Future rule: not yet applicable on 26 December 2026."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-af60123b-2e5b-45d0-81d1-e53d07ad9f82

- inputSha256: `244cb2c860c17f53e9c8ea13e0edc312b349f19c8445addfc4498ce2af5c5d64`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-4023a7a952d2b92b682aefce (context), eu-machinery-regulation-2023-1230/p-974808e79cb20f74b05ec169 (cited), eu-machinery-regulation-2023-1230/p-24c709e37d5afc75239b913d (context), eu-machinery-regulation-2023-1230/p-e9733704d0f33a86c6bef379 (context), eu-machinery-regulation-2023-1230/p-884d0621335bbbbec8db80b3 (cited), eu-machinery-regulation-2023-1230/p-3e83bd70844cf17bdb683702 (context), eu-machinery-regulation-2023-1230/p-ab77056e3d31317fb839b4f1 (context), eu-machinery-regulation-2023-1230/p-a06daab11490f2b92f419673 (cited), eu-machinery-regulation-2023-1230/p-675aef8eeba53e2d08597e00 (cited), eu-machinery-regulation-2023-1230/p-8dbdb43dfa2c698735a02715 (cited), eu-machinery-regulation-2023-1230/p-fb3129196997b68653a6d98c (cited), eu-machinery-regulation-2023-1230/p-676ea451ad11fabc340aa6e3 (context), eu-machinery-regulation-2023-1230/p-db41a88cfdc049dcde96a703 (context), eu-machinery-regulation-2023-1230/p-134b4650c569fd5d76d35979 (cited), eu-machinery-regulation-2023-1230/p-909fa74a6da28427fa26b1fa (context)

```json
{"schemaVersion":"1.2.0","id":"lk-af60123b-2e5b-45d0-81d1-e53d07ad9f82","kind":"obligation","title":"EU type-examination application exclusivity declaration","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-974808e79cb20f74b05ec169","quote":"een schriftelijke verklaring dat dezelfde aanvraag niet is ingediend bij een andere aangemelde instantie;"},{"id":"e2","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-884d0621335bbbbec8db80b3","quote":"De gemachtigde van de fabrikant kan de in punt 3 bedoelde aanvraag indienen en de in de punten 7.2, 7.4 en 9 vermelde verplichtingen vervullen, op voorwaarde dat deze in het mandaat worden gespecificeerd."},{"id":"e3","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a06daab11490f2b92f419673","quote":"Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ .\nDe volgende artikelen zijn evenwel van toepassing met ingang van de volgende data:\na)\nde artikelen 26 tot en met 42 met ingang van ►C1 20 januari 2024 ◄ ;"},{"id":"e4","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-675aef8eeba53e2d08597e00","quote":"artikel 50, lid 1, met ingang van ►C1 20 oktober 2026 ◄ ;"},{"id":"e5","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-8dbdb43dfa2c698735a02715","quote":"artikel 6, lid 7, en de artikelen 48 en 52 met ingang van ►C1 19 juli 2023 ◄ ;"},{"id":"e6","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-fb3129196997b68653a6d98c","quote":"artikel 6, leden 2 tot en met 6, lid 8 en lid 11, artikel 47 en artikel 53, lid 3, met ingang van ►C1 20 juli 2024 ◄ ."},{"id":"e7","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-134b4650c569fd5d76d35979","quote":"Rectificatie, PB L 169, 4.7.2023, blz. 35 ((EU) 2023/1230)"}],"actor":{"text":"Manufacturer applying for EU type-examination (Annex VII, Module B, point 3), or the manufacturer's authorised representative lodging the application where this is specified in the mandate (Annex VII point 10).","evidenceIds":["e1","e2"]},"action":{"text":"Include written declaration that the same application has not been submitted to another notified body.","evidenceIds":["e1"]},"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","General application of Regulation (EU) 2023/1230 is 20 January 2027, subject to exceptions and transitional provisions. Manufacturer duties are not automatically site employer duties. No executable rule.","LR5 improvement 2026-12-26: the actor now includes the authorised representative, who may lodge the point 3 application where the mandate specifies it (Annex VII point 10)."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-01-20","evidenceIds":["e3","e4","e5","e6","e7"],"note":"Regulation (EU) 2023/1230 applies from 20 January 2027 (Article 54, second paragraph; date as corrected by corrigendum C1). The rule in this record (Annex VII point 3(b), with point 10) is not among the provisions that Article 54 lets apply earlier. The archived consolidation of 27 July 2026 shows the quoted rule as original text, not as a later amendment. Future rule: not yet applicable on 26 December 2026."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-b053b809-2a6f-4dcf-aa02-bd378d96d3c7

- inputSha256: `b7274b39b2f5413d83241c66b3bf4952a35317ae469c9aa3372f106213de864a`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-92a77505c3bca1aef3ad2568 (context), eu-machinery-regulation-2023-1230/p-946f9927cb84d95cde968eca (cited), eu-machinery-regulation-2023-1230/p-35b3a89282b7c75593232f15 (cited), eu-machinery-regulation-2023-1230/p-fc0343e1d78d56eeb3976817 (context), eu-machinery-regulation-2023-1230/p-ab77056e3d31317fb839b4f1 (context), eu-machinery-regulation-2023-1230/p-a06daab11490f2b92f419673 (cited), eu-machinery-regulation-2023-1230/p-675aef8eeba53e2d08597e00 (cited), eu-machinery-regulation-2023-1230/p-8dbdb43dfa2c698735a02715 (cited), eu-machinery-regulation-2023-1230/p-fb3129196997b68653a6d98c (cited), eu-machinery-regulation-2023-1230/p-676ea451ad11fabc340aa6e3 (context), eu-machinery-regulation-2023-1230/p-db41a88cfdc049dcde96a703 (context), eu-machinery-regulation-2023-1230/p-134b4650c569fd5d76d35979 (cited), eu-machinery-regulation-2023-1230/p-909fa74a6da28427fa26b1fa (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b053b809-2a6f-4dcf-aa02-bd378d96d3c7","kind":"obligation","title":"Regulation: isolation from all energy sources","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-946f9927cb84d95cde968eca","quote":"Machines en verwante producten moeten voorzien zijn van inrichtingen waarmee de energietoevoer uit alle energiebronnen kan worden onderbroken. Deze inrichtingen moeten duidelijk te herkennen zijn. Zij moeten kunnen worden vergrendeld indien het opnieuw aansluiten van de machines of verwante producten personen in gevaar zou kunnen brengen. Deze inrichtingen moeten ook kunnen worden vergrendeld indien de bediener niet vanaf alle bereikbare plaatsen kan nagaan of de energietoevoer nog altijd onderbroken is."},{"id":"e2","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-946f9927cb84d95cde968eca","quote":"Bij machines en verwante producten die met behulp van een stekker van elektriciteit kunnen worden voorzien, volstaat het de stekker te verwijderen, mits de bediener vanaf alle bereikbare plaatsen kan nagaan of de stekker nog altijd verwijderd is."},{"id":"e3","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-35b3a89282b7c75593232f15","quote":"In afwijking van het voorschrift dat in bovenstaande alinea’s is neergelegd, mogen bepaalde stroomkringen aangesloten blijven op hun energiebron, bijvoorbeeld om bepaalde onderdelen op hun plaats te houden, bepaalde informatie te behouden of inwendige gedeelten te verlichten. In dit geval moeten speciale maatregelen worden getroffen om de veiligheid van de bediener te waarborgen."},{"id":"e4","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a06daab11490f2b92f419673","quote":"Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ .\nDe volgende artikelen zijn evenwel van toepassing met ingang van de volgende data:\na)\nde artikelen 26 tot en met 42 met ingang van ►C1 20 januari 2024 ◄ ;"},{"id":"e5","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-675aef8eeba53e2d08597e00","quote":"artikel 50, lid 1, met ingang van ►C1 20 oktober 2026 ◄ ;"},{"id":"e6","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-8dbdb43dfa2c698735a02715","quote":"artikel 6, lid 7, en de artikelen 48 en 52 met ingang van ►C1 19 juli 2023 ◄ ;"},{"id":"e7","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-fb3129196997b68653a6d98c","quote":"artikel 6, leden 2 tot en met 6, lid 8 en lid 11, artikel 47 en artikel 53, lid 3, met ingang van ►C1 20 juli 2024 ◄ ."},{"id":"e8","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-134b4650c569fd5d76d35979","quote":"Rectificatie, PB L 169, 4.7.2023, blz. 35 ((EU) 2023/1230)"}],"actor":{"text":"Manufacturer of machinery or related products.","evidenceIds":["e1"]},"action":{"text":"Provide clearly identifiable means to isolate all energy sources; make them lockable when reconnection could endanger persons or isolation cannot be verified from all accessible places.","evidenceIds":["e1"]},"exceptions":[{"text":"For machinery and related products that can be supplied with electricity through a plug, removing the plug is sufficient, provided that the operator can check from all accessible places that the plug remains removed (Annex III point 1.6.3, second paragraph).","evidenceIds":["e2"]},{"text":"By way of derogation, certain circuits may remain connected to their energy source, for example to hold certain parts in place, retain certain information or light internal parts; special measures must then be taken to ensure the operator's safety (Annex III point 1.6.3, fourth paragraph). This derogation is also recorded in lk-101bf7a1-7f4c-4dcf-af55-4be6c7d32622.","evidenceIds":["e3"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","General application of Regulation (EU) 2023/1230 is 20 January 2027, subject to exceptions and transitional provisions. Manufacturer duties are not automatically site employer duties. No executable rule.","LR5 improvement 2026-12-26: added the plug-removal alternative and the derogation for circuits that may remain connected (Annex III point 1.6.3, second and fourth paragraphs) as exceptions; the derogation is also recorded in lk-101bf7a1-7f4c-4dcf-af55-4be6c7d32622, which has an EXCEPTION_TO relationship to this record."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-01-20","evidenceIds":["e4","e5","e6","e7","e8"],"note":"Regulation (EU) 2023/1230 applies from 20 January 2027 (Article 54, second paragraph; date as corrected by corrigendum C1). The rule in this record (Annex III point 1.6.3, first, second and fourth paragraphs) is not among the provisions that Article 54 lets apply earlier. The archived consolidation of 27 July 2026 shows the quoted rule as original text, not as a later amendment. Future rule: not yet applicable on 26 December 2026."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-c637ace0-f08f-4f39-96f8-15e11cc4f63d

- inputSha256: `e7816c4d1e004f875699bcf1b0a2c97ad4e2ecc1a4a492a539194b34e3bfd532`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-884d0621335bbbbec8db80b3 (context), eu-machinery-regulation-2023-1230/p-3e83bd70844cf17bdb683702 (cited), eu-machinery-regulation-2023-1230/p-3248d79f6f4f2145d3f103c4 (context), eu-machinery-regulation-2023-1230/p-5784f793e5a2863ad21b4ec6 (context), eu-machinery-regulation-2023-1230/p-2fea25b6d33a34e80a7239de (cited), eu-machinery-regulation-2023-1230/p-399e6c6ef5accefd2a2a9def (context), eu-machinery-regulation-2023-1230/p-ab77056e3d31317fb839b4f1 (context), eu-machinery-regulation-2023-1230/p-a06daab11490f2b92f419673 (cited), eu-machinery-regulation-2023-1230/p-675aef8eeba53e2d08597e00 (cited), eu-machinery-regulation-2023-1230/p-8dbdb43dfa2c698735a02715 (cited), eu-machinery-regulation-2023-1230/p-fb3129196997b68653a6d98c (cited), eu-machinery-regulation-2023-1230/p-676ea451ad11fabc340aa6e3 (context), eu-machinery-regulation-2023-1230/p-db41a88cfdc049dcde96a703 (context), eu-machinery-regulation-2023-1230/p-134b4650c569fd5d76d35979 (cited), eu-machinery-regulation-2023-1230/p-909fa74a6da28427fa26b1fa (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c637ace0-f08f-4f39-96f8-15e11cc4f63d","kind":"obligation","title":"Regulation: module H quality system assessment application","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-3e83bd70844cf17bdb683702","quote":"De fabrikant moet voor de betrokken machine of het verwante product bij een aangemelde instantie van zijn of haar keuze een aanvraag tot beoordeling van zijn of haar kwaliteitssysteem indienen."},{"id":"e2","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-2fea25b6d33a34e80a7239de","quote":"De in punten 3.1, 3.5, 5 en 6 vervatte verplichtingen van de fabrikant kunnen namens en onder de verantwoordelijkheid van de fabrikant worden vervuld door de gemachtigde van de fabrikant, op voorwaarde dat zij in het mandaat gespecificeerd zijn."},{"id":"e3","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a06daab11490f2b92f419673","quote":"Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ .\nDe volgende artikelen zijn evenwel van toepassing met ingang van de volgende data:\na)\nde artikelen 26 tot en met 42 met ingang van ►C1 20 januari 2024 ◄ ;"},{"id":"e4","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-675aef8eeba53e2d08597e00","quote":"artikel 50, lid 1, met ingang van ►C1 20 oktober 2026 ◄ ;"},{"id":"e5","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-8dbdb43dfa2c698735a02715","quote":"artikel 6, lid 7, en de artikelen 48 en 52 met ingang van ►C1 19 juli 2023 ◄ ;"},{"id":"e6","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-fb3129196997b68653a6d98c","quote":"artikel 6, leden 2 tot en met 6, lid 8 en lid 11, artikel 47 en artikel 53, lid 3, met ingang van ►C1 20 juli 2024 ◄ ."},{"id":"e7","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-134b4650c569fd5d76d35979","quote":"Rectificatie, PB L 169, 4.7.2023, blz. 35 ((EU) 2023/1230)"}],"actor":{"text":"Manufacturer using full quality assurance","evidenceIds":["e1"]},"action":{"text":"Apply to a notified body of choice for assessment of its quality system for the relevant machinery or related product.","evidenceIds":["e1"]},"exceptions":[{"text":"The authorised representative of the manufacturer may fulfil this obligation on behalf and under the responsibility of the manufacturer, provided that it is specified in the mandate (Annex IX, point 8).","evidenceIds":["e2"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","General application of Regulation (EU) 2023/1230 is 20 January 2027, subject to exceptions and transitional provisions. Manufacturer duties are not automatically site employer duties. No executable rule.","LR5 improvement 2026-12-26: added the Annex IX, point 8, rule that the authorised representative may fulfil the point 3.1 obligation if the mandate specifies it. Article 25 quater allows a Member State, in derogation from Article 25, to authorise specific products listed in an implementing act under Article 25 bis without the notified-body procedure; that emergency derogation is not stated here."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-01-20","evidenceIds":["e3","e4","e5","e6","e7"],"note":"Regulation (EU) 2023/1230 applies from 20 January 2027 (Article 54, second paragraph; date as corrected by corrigendum C1). The rule in this record (Annex IX point 3.1, with point 8) is not among the provisions that Article 54 lets apply earlier. The archived consolidation of 27 July 2026 shows the quoted rule as original text, not as a later amendment. Future rule: not yet applicable on 26 December 2026."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-c7e5a528-07f9-4c06-b382-49ec16aae384

- inputSha256: `124ee711fe9c0d8281a6517d82ac359e12840901f1f70e3f727b93a1487c3015`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-d4f513a48512a6b07adf031c (context), eu-machinery-regulation-2023-1230/p-43e020f01514d9e143ea46b9 (cited), eu-machinery-regulation-2023-1230/p-b764e56f1e9ffee04e66bd25 (context), eu-machinery-regulation-2023-1230/p-ab77056e3d31317fb839b4f1 (context), eu-machinery-regulation-2023-1230/p-a06daab11490f2b92f419673 (cited), eu-machinery-regulation-2023-1230/p-675aef8eeba53e2d08597e00 (cited), eu-machinery-regulation-2023-1230/p-8dbdb43dfa2c698735a02715 (cited), eu-machinery-regulation-2023-1230/p-fb3129196997b68653a6d98c (cited), eu-machinery-regulation-2023-1230/p-676ea451ad11fabc340aa6e3 (context), eu-machinery-regulation-2023-1230/p-db41a88cfdc049dcde96a703 (context), eu-machinery-regulation-2023-1230/p-134b4650c569fd5d76d35979 (cited), eu-machinery-regulation-2023-1230/p-909fa74a6da28427fa26b1fa (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c7e5a528-07f9-4c06-b382-49ec16aae384","kind":"obligation","title":"Regulation: configuration-specific lifting capacity chart at each control station","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-43e020f01514d9e143ea46b9","quote":"Als de maximale werklast afhangt van de configuratie van de hijs- of hefmachine of het verwante product, moet elke bedieningspost zijn voorzien van een plaatje dat bij voorkeur in tabelvorm of schematisch de toegestane werklast voor elke configuratie vermeldt."},{"id":"e2","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a06daab11490f2b92f419673","quote":"Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ .\nDe volgende artikelen zijn evenwel van toepassing met ingang van de volgende data:\na)\nde artikelen 26 tot en met 42 met ingang van ►C1 20 januari 2024 ◄ ;"},{"id":"e3","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-675aef8eeba53e2d08597e00","quote":"artikel 50, lid 1, met ingang van ►C1 20 oktober 2026 ◄ ;"},{"id":"e4","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-8dbdb43dfa2c698735a02715","quote":"artikel 6, lid 7, en de artikelen 48 en 52 met ingang van ►C1 19 juli 2023 ◄ ;"},{"id":"e5","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-fb3129196997b68653a6d98c","quote":"artikel 6, leden 2 tot en met 6, lid 8 en lid 11, artikel 47 en artikel 53, lid 3, met ingang van ►C1 20 juli 2024 ◄ ."},{"id":"e6","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-134b4650c569fd5d76d35979","quote":"Rectificatie, PB L 169, 4.7.2023, blz. 35 ((EU) 2023/1230)"}],"actor":{"text":"Manufacturer of lifting machinery or related products (Annex III, point 4.3.3)","evidenceIds":["e1"]},"action":{"text":"Provide each control station with a plate, preferably in table or diagram form, showing the permissible working load for each configuration.","evidenceIds":["e1"]},"conditions":[{"text":"The maximum working load depends on the configuration of the lifting machinery or related product.","evidenceIds":["e1"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","General application of Regulation (EU) 2023/1230 is 20 January 2027, subject to exceptions and transitional provisions. Manufacturer duties are not automatically site employer duties. No executable rule.","LR5 improvement 2026-12-26: actor and condition narrowed to lifting machinery or related products, as point 4.3.3 of Annex III and the quoted sentence state."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-01-20","evidenceIds":["e2","e3","e4","e5","e6"],"note":"Regulation (EU) 2023/1230 applies from 20 January 2027 (Article 54, second paragraph; date as corrected by corrigendum C1). The rule in this record (Annex III point 4.3.3, second paragraph) is not among the provisions that Article 54 lets apply earlier. The archived consolidation of 27 July 2026 shows the quoted rule as original text, not as a later amendment. Future rule: not yet applicable on 26 December 2026."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-c83b8cd0-01e5-4809-91fa-3ad23a0da12e

- inputSha256: `1c7a9c604d2938b4be214148557f66bc5335f0d4e3d0e9cc0ee210e6eda9f649`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-66e9b21b2aecce1ee3e7ffb4 (context), eu-machinery-regulation-2023-1230/p-f35c1dd7ba5047ff85262872 (cited), eu-machinery-regulation-2023-1230/p-3d5eb110efd7488dd3ad4f43 (context), eu-machinery-regulation-2023-1230/p-ab77056e3d31317fb839b4f1 (context), eu-machinery-regulation-2023-1230/p-a06daab11490f2b92f419673 (cited), eu-machinery-regulation-2023-1230/p-675aef8eeba53e2d08597e00 (cited), eu-machinery-regulation-2023-1230/p-8dbdb43dfa2c698735a02715 (cited), eu-machinery-regulation-2023-1230/p-fb3129196997b68653a6d98c (cited), eu-machinery-regulation-2023-1230/p-676ea451ad11fabc340aa6e3 (context), eu-machinery-regulation-2023-1230/p-db41a88cfdc049dcde96a703 (context), eu-machinery-regulation-2023-1230/p-134b4650c569fd5d76d35979 (cited), eu-machinery-regulation-2023-1230/p-909fa74a6da28427fa26b1fa (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c83b8cd0-01e5-4809-91fa-3ad23a0da12e","kind":"threshold","title":"Regulation (EU) 2023/1230, Annex III point 6.1.1: for machinery intended for lifting or hoisting persons, the component working coefficients of points 4.1.2.4 and 4.1.2.5 are insufficient and must as a rule be doubled","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-f35c1dd7ba5047ff85262872","quote":"De in de punten 4.1.2.4 en 4.1.2.5 bepaalde gebruikscoëfficiënten voor componenten zijn niet voldoende voor machines of verwante producten die bestemd zijn voor het heffen of hijsen van personen, en moeten in de regel worden verdubbeld."},{"id":"e2","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-f35c1dd7ba5047ff85262872","quote":"Machines en verwante producten waaraan specifieke risico’s in verband met het heffen of hijsen van personen verbonden zijn, moeten aan alle in dit hoofdstuk opgenomen relevante essentiële veiligheids- en gezondheidseisen voldoen (zie Algemene beginselen, punt 4)."},{"id":"e3","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a06daab11490f2b92f419673","quote":"Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ .\nDe volgende artikelen zijn evenwel van toepassing met ingang van de volgende data:\na)\nde artikelen 26 tot en met 42 met ingang van ►C1 20 januari 2024 ◄ ;"},{"id":"e4","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-675aef8eeba53e2d08597e00","quote":"artikel 50, lid 1, met ingang van ►C1 20 oktober 2026 ◄ ;"},{"id":"e5","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-8dbdb43dfa2c698735a02715","quote":"artikel 6, lid 7, en de artikelen 48 en 52 met ingang van ►C1 19 juli 2023 ◄ ;"},{"id":"e6","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-fb3129196997b68653a6d98c","quote":"artikel 6, leden 2 tot en met 6, lid 8 en lid 11, artikel 47 en artikel 53, lid 3, met ingang van ►C1 20 juli 2024 ◄ ."},{"id":"e7","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-134b4650c569fd5d76d35979","quote":"Rectificatie, PB L 169, 4.7.2023, blz. 35 ((EU) 2023/1230)"}],"actor":{"text":"Manufacturer of machinery or related products intended for lifting or hoisting persons","evidenceIds":["e1","e2"]},"action":{"text":"Apply component working coefficients that are as a rule double those specified in points 4.1.2.4 and 4.1.2.5, which are not sufficient for this machinery.","evidenceIds":["e1"]},"conditions":[{"text":"Machinery or related products intended for lifting or hoisting persons, within Annex III chapter 6 (specific hazards due to lifting persons), which must meet all relevant requirements of that chapter.","evidenceIds":["e1","e2"]}],"quantities":[{"text":"As a rule twice the component working coefficients specified in points 4.1.2.4 and 4.1.2.5.","evidenceIds":["e1"]}],"limitations":["Annex III, point 6.1.1, second paragraph, first sentence, only. The carrier suspension or support system is in lk-83e6a25c-8880-4f5d-88fd-47a85cc1de65. The coefficients being doubled are those of points 4.1.2.4 and 4.1.2.5, recorded separately. 'As a rule' ('in de regel') is not defined; when a different factor is acceptable is not stated in this point and stays unknown.","General application of Regulation (EU) 2023/1230 is 20 January 2027, subject to exceptions and transitional provisions. Manufacturer duties are not automatically site employer duties. No executable rule.","LR5 improvement 2026-12-26: split from lk-db6083d0-4362-4c6c-8afe-5574611e55eb; one rule of Annex III, point 6.1.1, of Regulation (EU) 2023/1230 per record, quotations re-checked against the archived text.","Research proposition, not validated; archived wording only (EUR-Lex consolidated text, not the authentic Official Journal text). Verify scope, role, applicable version and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-db6083d0-4362-4c6c-8afe-5574611e55eb","evidenceIds":["e1"],"note":"Atomic successor: doubled component working coefficients for lifting persons."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-01-20","evidenceIds":["e3","e4","e5","e6","e7"],"note":"Regulation (EU) 2023/1230 applies from 20 January 2027 (Article 54, second paragraph; date as corrected by corrigendum C1). The rule in this record (Annex III point 6.1.1, second paragraph, first sentence) is not among the provisions that Article 54 lets apply earlier. The archived consolidation of 27 July 2026 shows the quoted rule as original text, not as a later amendment. Future rule: not yet applicable on 26 December 2026."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### eu-machinery-regulation-2023-1230 p-20dcd5e1902bd61cb845a859 (cited by lk-0a31ac50-a95b-4998-bca9-e698cf9e27b6)

```text
b)
de functies in kwestie.
Op afstand bestuurde machines of verwante producten moeten zo zijn ontworpen en gebouwd dat zij uitsluitend reageren op signalen van de desbetreffende besturingsinrichting.
Voor autonome mobiele machines en verwante producten moet het besturingssysteem zodanig ontworpen zijn dat het de veiligheidsfuncties zelf uitvoert, zoals in dit punt beschreven, zelfs wanneer via een toezichtfunctie op afstand de opdracht voor de handelingen wordt gegeven.
3.3.1. Bedieningsorganen
Vanaf de bestuurdersplaats moet de bestuurder alle bedieningsorganen kunnen bedienen die nodig zijn voor de werking van de machine of het verwante product, behalve voor functies die slechts met behulp van elders gesitueerde bedieningsorganen veilig in werking kunnen worden gesteld. Het gaat dan met name om functies waarvoor andere bedieners dan de bestuurder verantwoordelijk zijn, of om gevallen waarin de bestuurder de bestuurdersplaats moet verlaten om deze veilig te kunnen bedienen.
Eventuele pedalen moeten zo zijn ontworpen, gebouwd en geplaatst dat zij door de bestuurder veilig en met een zo gering mogelijk risico voor verkeerde bediening kunnen worden bediend. Zij moeten van een antisliplaag zijn voorzien en gemakkelijk schoon te maken zijn.
Wanneer de bediening van de bedieningsorganen, met uitzondering van de organen met vaste standen, risico’s kan veroorzaken, met name voor gevaarlijke bewegingen, moeten zij in de neutrale stand terugkeren zodra de bediener deze loslaat.
Bij machines op wielen moet de stuurinrichting zodanig zijn ontworpen en gebouwd dat deze de kracht van plotselinge bewegingen van het stuurwiel of de stuurhendel als gevolg van schokken op de gestuurde wielen afzwakt.
Ieder bedieningsorgaan waarmee het differentieel wordt geblokkeerd, moet zodanig zijn ontworpen en aangebracht dat het blokkering van het differentieel mogelijk maakt wanneer de machine in beweging is.
De zesde alinea van punt 1.2.2, betreffende geluids- en/of lichtsignalen, is uitsluitend van toepassing als achteruit wordt gereden.
3.3.2. In werking stellen/verplaatsen
Elke gewilde en ongewilde verplaatsing van een machine met eigen aandrijving met een daarop meegevoerde bestuurder mag uitsluitend mogelijk zijn indien de bestuurder zich op de bedieningspost bevindt.
Wanneer een machine voor het uit te voeren werk is uitgerust met inrichtingen die uitsteken buiten de normale vrije zone (bijvoorbeeld stabilisatoren, giek enz.), moet de bestuurder vóór het verplaatsen van de machine gemakkelijk kunnen nagaan of die inrichtingen in een bepaalde stand zijn die een veilige verplaatsing mogelijk maken.
Hetzelfde geldt voor alle andere delen die voor een veilige verplaatsing in een bepaalde, zo nodig vergrendelde stand moeten staan.
Indien dit niet tot andere gevaren of hogere risico’s leidt, mag de verplaatsing van de machine alleen mogelijk zijn bij een veilige stand van bovengenoemde delen.
Een ongewilde verplaatsing van de machine mag niet mogelijk zijn tijdens het in werking stellen van de motor.
Bij de verplaatsing van een autonome mobiele machine moet rekening worden gehouden met de risico’s die verbonden zijn aan het gebied waarbinnen zij moet bewegen en werken.
3.3.3. Verplaatsingsfunctie
Onverminderd de reglementering inzake het wegverkeer, moeten machines met eigen aandrijving en de aanhangers daarvan voldoen aan de eisen betreffende snelheidsvermindering, stoppen, remmen, en in parkeerstand zetten waarbij de veiligheid onder alle voorziene bedrijfsomstandigheden, belastingen, snelheden, bodemtoestanden en hellingen, verzekerd wordt.
```

### eu-machinery-regulation-2023-1230 p-eb2dacab1225dd1cdf18d9f5 (cited by lk-0a31ac50-a95b-4998-bca9-e698cf9e27b6)

```text
De bestuurder moet snelheidsvermindering en het tot stilstand brengen van een machine met eigen aandrijving door middel van een hoofdremmechanisme kunnen bewerkstelligen. Voor zover dat in verband met de veiligheid nodig is, moet het, indien het hoofdremmechanisme defect raakt of als er niet de benodigde energie is om dit mechanisme in werking te stellen, mogelijk zijn de machine met behulp van een noodinrichting met een volledig onafhankelijk gemakkelijk bereikbaar bedieningsorgaan af te remmen en te stoppen.
Voor zover nodig in verband met de veiligheid, moet de stilstand van de machine met behulp van een parkeerrem worden voorzien. Deze inrichting mag gecombineerd worden met een van de in de tweede alinea bedoelde inrichtingen indien zij louter mechanisch werkt.
Een machine met afstandsbesturing moet zijn voorzien van de nodige middelen om de machine automatisch en onmiddellijk tot stilstand te brengen en om een potentieel gevaarlijk gebruik te voorkomen in de volgende situaties:
a)
wanneer de bestuurder er de macht over heeft verloren;
b)
wanneer een stopsignaal wordt ontvangen;
c)
wanneer een defect in een met de veiligheid verband houdend deel van het systeem wordt ontdekt;
d)
wanneer geen valideringssignaal gedurende een gespecificeerd tijdsverloop wordt ontdekt.
Punt 1.2.4 is niet van toepassing op de verplaatsingsfunctie.
Autonome mobiele machines of verwante producten moeten, indien noodzakelijk op grond van de risicobeoordeling, aan één of beide van de volgende voorwaarden voldoen:
i)
ze moeten bewegen en werken in een afgesloten gebied dat is voorzien van een perifeer beveiligingssysteem bestaande uit afschermingen of beveiligingsinrichtingen;
ii)
ze moeten zijn uitgerust met voorzieningen voor het detecteren van mensen, huisdieren of andere obstakels in hun omgeving, wanneer deze obstakels een risico zouden kunnen vormen voor de gezondheid en veiligheid van personen of huisdieren of voor de veilige werking van de machine of het verwante product.
De bewegingen van mobiele machines of verwante producten die verbonden zijn met een of meer aanhangwagens of getrokken voorwerpen, met inbegrip van autonome mobiele machines of verwante producten die verbonden zijn met een of meer aanhangwagens of getrokken voorwerpen, mogen geen risico’s opleveren voor personen, huisdieren of andere obstakels in de gevarenzone van dergelijke machines of verwante producten en aanhangwagens of getrokken voorwerpen.
3.3.4. Verplaatsen van machines met een bestuurder te voet
Verplaatsing van een machine met eigen aandrijving en een bestuurder te voet mag alleen kunnen plaatsvinden indien de bestuurder het betrokken bedieningsorgaan blijvend bedient. In het bijzonder mag er geen verplaatsing kunnen optreden tijdens het in werking stellen van de motor. De besturingssystemen van machines met bestuurder te voet moeten zodanig zijn ontworpen dat er een zo gering mogelijk risico bestaat als gevolg van een ongewilde verplaatsing van de machine in de richting van de bestuurder, met name:
```

### eu-machinery-regulation-2023-1230 p-2bee6b0adce3fb4132cc4c12 (context by lk-0a31ac50-a95b-4998-bca9-e698cf9e27b6)

```text
a)
beknelling;
b)
verwonding als gevolg van draaiende gereedschappen.
De verplaatsingssnelheid van de machine moet afgestemd zijn op de snelheid van een bestuurder te voet.
Bij machines waarop een draaiend gereedschap kan worden gemonteerd, mag het in werking stellen van het gereedschap niet mogelijk zijn wanneer de achteruitrijstand is ingeschakeld, behalve indien de verplaatsing van de machine het resultaat is van de beweging van het werktuig. In dit laatste geval moet de snelheid tijdens het achteruitrijden zo laag zijn dat dit geen gevaar voor de bestuurder oplevert.
3.3.5. Defecten in het besturingscircuit
Bij een defect in de voeding van de eventueel aanwezige stuurbekrachtiging moet de machine zolang bestuurbaar blijven als nodig is om haar tot stilstand te kunnen brengen.
Bij autonome mobiele machines mag een defect in de stuurinrichting geen invloed hebben op de veiligheid van de machine.
3.4. Maatregelen ter beveiliging tegen mechanische risico’s
3.4.1. Niet-gecontroleerde bewegingen
Een machine of verwant product moet zodanig zijn ontworpen, gebouwd en, in voorkomend geval, op een mobiele draagconstructie zijn gemonteerd, dat bij verplaatsing onbeheerste schommelingen van het zwaartepunt de stabiliteit niet aantasten en geen overmatige krachten op de constructie uitoefenen.
3.4.2. Bewegende overbrengingsonderdelen
In afwijking van punt 1.3.8.1 is het bij motoren toegestaan dat de beweegbare afschermingen die de toegang tot de bewegende delen in het motorcompartiment afsluiten, niet in elkaar grijpen, op voorwaarde dat ze slechts kunnen worden geopend met behulp van een werktuig of sleutel of met een bedieningsorgaan vanaf de bestuurdersplaats, mits deze laatste zich in een volledig afgesloten en permanent vergrendelde cabine bevindt die verhindert dat niet-bevoegde personen toegang hebben.
3.4.3. Omvallen en kantelen
Wanneer bij een machine met eigen aandrijving, met daarop een bestuurder, bediener(s) of andere persoon of personen, gevaar voor omvallen of kantelen bestaat, moet de machine van een passende beschermingsstructuur zijn voorzien, tenzij daardoor een groter risico ontstaat.
Deze structuur moet zodanig zijn dat zij bij omvallen of kantelen de persoon of personen die zich op de machine bevinden, een doeltreffend vervormingsbeperkend volume garandeert.
Om te verifiëren of de structuur aan de eis van de tweede alinea voldoet, moet de fabrikant voor elk type structuur passende tests verrichten of laten verrichten.
3.4.4. Vallende voorwerpen
Wanneer bij een machine met eigen aandrijving met daarop een bestuurder, bediener(s) of andere persoon of personen, een risico bestaat door vallende voorwerpen of materialen, moet in het ontwerp en de bouw van de machine met dit risico rekening zijn gehouden en moet de machine, indien de afmetingen dit toelaten, van een passende beschermingsstructuur zijn voorzien.
```

### eu-machinery-regulation-2023-1230 p-a690196d8972b0405c74ec13 (context by lk-0a31ac50-a95b-4998-bca9-e698cf9e27b6)

```text
a)
moet de machine voorzien zijn van of uitgerust worden met een beveiligingssysteem dat de personen op hun zitplaats of in de beschermende structuur houdt zonder de noodzakelijke handelingen bij het werk of de bewegingen ten opzichte van de structuur als gevolg van de vering van de zitplaats te belemmeren;
als er een aanzienlijk risico bestaat op kantelen of omslaan en het beveiligingssysteem van de machine niet wordt gebruikt, mag de machine niet kunnen bewegen;
dergelijke beveiligingssystemen moeten rekening houden met ergonomische beginselen en mogen niet geplaatst worden als daardoor het risico wordt vergroot;
b)
moet op de bestuurdersplaats worden voorzien in een visueel en akoestisch signaal dat de bestuurder waarschuwt wanneer de bestuurder zich op de bestuurdersplaats bevindt en het beveiligingssysteem niet gebruikt.
3.2.3. Plaatsen voor andere personen
Indien in verband met de gebruiksomstandigheden voorzien wordt dat af en toe of regelmatig ook andere personen dan de bestuurder op de machine meegevoerd zullen worden of ermee werken, moeten daarvoor passende plaatsen worden voorzien die het vervoer of het werk zonder risico mogelijk maken.
De tweede en derde alinea van punt 3.2.1 zijn ook van toepassing op plaatsen voorzien voor andere personen dan de bestuurder.
3.2.4. Toezichtfunctie
In voorkomend geval moeten autonome mobiele machines of verwante producten over een voor de autonome modus specifieke toezichtfunctie beschikken. Met deze functie moet de toezichthouder op afstand informatie van de machine kunnen ontvangen. De toezichtfunctie staat alleen handelingen toe om de machine op afstand te stoppen en in werking te stellen of om de machine of het verwante product naar een veilige positie te verplaatsen of in een veilige toestand te krijgen om andere risico’s te voorkomen. De functie moet zodanig zijn ontworpen en ontwikkeld dat deze handelingen alleen mogelijk zijn wanneer de toezichthouder direct of indirect het bewegings- en werkgebied van de machine kan zien en de beveiligingsinrichtingen in werking zijn.
De informatie die de toezichthouder van de machine ontvangt wanneer de toezichtfunctie actief is, moet de toezichthouder in staat stellen een volledig en juist beeld te krijgen van de werking, beweging en veilige positie van de machine in het verplaatsings- en werkgebied.
Deze informatie moet de toezichthouder waarschuwen voor onvoorziene of bestaande of dreigende gevaarlijke situaties die de interventie van de toezichthouder vereisen.
Indien de toezichtfunctie niet actief is, mag de machine niet kunnen functioneren.
3.3. Besturingssystemen
Zo nodig moeten maatregelen worden genomen om niet toegelaten gebruik van de bedieningen te verhinderen.
Bij bediening op afstand moet op iedere besturingsinrichting duidelijk zijn aangegeven welke machine of welk verwant product vanaf die besturingsinrichting wordt bediend.
Het systeem voor besturing op afstand moet zo zijn ontworpen en gebouwd dat het alleen uitwerking heeft op:
a)
de machine of het verwante product in kwestie;
```

### eu-machinery-regulation-2023-1230 p-071c4f0f1431045f864da891 (context by lk-0a31ac50-a95b-4998-bca9-e698cf9e27b6)

```text
2.4.7.
Inspecties
De nodige meetinstrumenten moeten gemakkelijk op de machines en verwante producten kunnen worden aangesloten om de correcte werking van de machines en verwante producten te controleren.
2.4.8.
Markering van spuitdoppen, zeven en filters
Spuitdoppen, zeven en filters moeten gemarkeerd worden zodat duidelijk is om welk type en om welke maat het gaat.
2.4.9.
Aanduiding van het gebruikte gewasbeschermingsmiddel
In voorkomend geval moeten de machines en verwante producten een specifieke plaats hebben waar de bediener de naam kan aanbrengen van het gewasbeschermingsmiddel dat op het betreffende moment in gebruik is.
2.4.10.
Gebruiksaanwijzing
De gebruiksaanwijzing moet de volgende informatie bevatten:
a)
de voorzorgsmaatregelen die bij het mengen, laden, aanbrengen, legen en reinigen, alsook bij onderhoudsbeurten en vervoer moeten worden genomen om verontreiniging van het milieu te voorkomen;
b)
gedetailleerde gebruiksomstandigheden voor de verschillende beoogde gebruiksomgevingen, met inbegrip van de daarmee gepaard gaande voorbereiding en de vereiste afstelling om ervoor te zorgen dat het gewasbeschermingsmiddel wordt afgezet op de doelgebieden, dat verliezen op andere gebieden tot een minimum worden beperkt en dat drift van pesticiden in het milieu wordt voorkomen, en, in voorkomend geval, om te zorgen voor de gelijkmatige verspreiding en homogene afzetting van het gewasbeschermingsmiddel;
c)
de verschillende typen en maten van spuitdoppen, zeven en filters die met de machine of het verwante product kunnen worden gebruikt;
d)
de frequentie van de controles van en de criteria en methode voor de vervanging van onderdelen die aan slijtage onderhevig zijn, zoals spuitdoppen, zeven en filters, en de correcte werking van de machine of het verwante product kunnen beïnvloeden;
```

### eu-machinery-regulation-2023-1230 p-e0997c81a3bb7aaf14b72f41 (cited by lk-0a31ac50-a95b-4998-bca9-e698cf9e27b6)

```text
e)
de specificatie van de kalibratie, het dagelijks onderhoud, de voorbereiding voor de winter en andere controles die nodig zijn om de correcte werking van de machine of het verwante product te garanderen;
f)
de typen gewasbeschermingsmiddelen die kunnen leiden tot een incorrecte werking van de machine of het verwante product;
g)
de boodschap dat de bediener te allen tijde op de in punt 2.4.9 bedoelde specifieke plaats de naam moet aanbrengen van het gewasbeschermingsmiddel dat op het betreffende moment in gebruik is;
h)
de aansluiting en het gebruik van speciale apparatuur of toebehoren, en de noodzakelijke voorzorgsmaatregelen die getroffen moeten worden;
i)
de boodschap dat de machine of het verwante product onderworpen kan zijn aan nationale eisen betreffende regelmatige inspectie door bevoegde instanties, zoals is vastgelegd in Richtlijn 2009/128/EG van het Europees Parlement en de Raad ( 5 );
j)
de onderdelen van de machine of het verwante product die geïnspecteerd moeten worden om de correcte werking van de machine of het verwante product te waarborgen;
k)
instructies voor de aansluiting van de nodige meetinstrumenten.
3. AANVULLENDE ESSENTIËLE VEILIGHEIDS- EN GEZONDHEIDSEISEN OM DE RISICO’S IN VERBAND MET DE MOBILITEIT VAN MACHINES OF VERWANTE PRODUCTEN TE VERHELPEN
Machines en verwante producten waaraan risico’s in verband met de mobiliteit verbonden zijn, moeten aan alle in dit hoofdstuk opgenomen essentiële veiligheids- en gezondheidseisen voldoen (zie Algemene beginselen, punt 4).
3.1. Algemeen
3.1.1.
Voor de toepassing van dit punt wordt verstaan onder:
a)
```

### eu-machinery-regulation-2023-1230 p-1647c3661d5181b098282cca (context by lk-0a31ac50-a95b-4998-bca9-e698cf9e27b6)

```text
“machines of verwante producten waaraan risico’s verbonden zijn in verband met de mobiliteit ervan”:
i)
machines of verwante producten waarvan de werking hetzij een mobiliteit bij het werk hetzij een continue of halfcontinue verplaatsing langs een reeks vaste werklocaties vereist; of
ii)
machines of verwante producten die zonder verplaatsing werken, maar die voorzien kunnen zijn van middelen om ze gemakkelijker te verplaatsen van de ene plaats naar de andere;
b)
“bestuurder”: een bediener die belast is met het verplaatsen van een machine of verwant product, die hetzij door de machine wordt meegevoerd, hetzij de machine te voet begeleidt, hetzij de machine op afstand bedient;
c)
“autonome mobiele machine”: een mobiele machine met een autonome modus waarin alle essentiële veiligheidsfuncties van de mobiele machine in het bewegings- en werkgebied ervan zijn gewaarborgd zonder permanente interactie van een bediener;
d)
“toezichthouder”: een persoon die verantwoordelijk is voor het toezicht op autonome mobiele machines;
e)
“toezichtfunctie”: niet-permanente bewaking op afstand van autonome mobiele machines door middel van een inrichting waarmee informatie of waarschuwingen kunnen worden ontvangen en beperkte opdrachten aan deze machines kunnen worden gegeven.
3.2. Werkplekken
3.2.1. Bestuurdersplaats
Het zicht vanaf de bestuurdersplaats moet zodanig zijn dat de bestuurder de machine of het verwante product met de gereedschappen daarvan in de redelijkerwijs voorzienbare werkomstandigheden veilig kan laten werken zonder dat de bediener of andere personen aan gevaar worden blootgesteld. Indien nodig moeten risico’s wegens ontoereikend direct zicht met behulp van passende middelen worden weggenomen.
De machine of het verwante product waarop de bestuurder wordt meegevoerd, moet zo zijn ontworpen en gebouwd dat er vanaf de bestuurdersplaats geen risico bestaat dat de bestuurder onopzettelijk met de wielen of rupsbanden in aanraking komt.
Indien de afmetingen dit toelaten en dit de risico’s niet vergroot, moet de bestuurdersplaats van een met de machine meegevoerde bestuurder zodanig zijn ontworpen en gebouwd dat zij met een cabine kan worden uitgerust. De cabine moet een ruimte bevatten waar de gebruiksaanwijzing voor de bestuurder kan worden opgeborgen.
3.2.2. Zitplaatsen
Als het risico bestaat dat door de machine meegevoerde bedieners of andere personen bij kanteling of omslaan bekneld kunnen raken tussen de delen van de machine en de omgeving, met name in geval van machines die zijn uitgerust met een beschermende structuur als bedoeld in punt 3.4.3 of punt 3.4.4:
```

### eu-machinery-regulation-2023-1230 p-ab77056e3d31317fb839b4f1 (context by lk-0a31ac50-a95b-4998-bca9-e698cf9e27b6, lk-1a888e76-16ef-47e2-9d80-df93a3a08cc0, lk-24da1aef-b7c9-478c-91e5-e5121c2a33fe, lk-83e6a25c-8880-4f5d-88fd-47a85cc1de65, lk-8732ebeb-10da-4b78-a900-cfd63260c5af, lk-a9af7694-1e08-4512-a634-45c64167ca34, lk-ae3f4bad-eccf-412b-b1b4-ecfa5ef39a1c, lk-af60123b-2e5b-45d0-81d1-e53d07ad9f82, lk-b053b809-2a6f-4dcf-aa02-bd378d96d3c7, lk-c637ace0-f08f-4f39-96f8-15e11cc4f63d, lk-c7e5a528-07f9-4c06-b382-49ec16aae384, lk-c83b8cd0-01e5-4809-91fa-3ad23a0da12e)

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

### eu-machinery-regulation-2023-1230 p-a06daab11490f2b92f419673 (cited by lk-0a31ac50-a95b-4998-bca9-e698cf9e27b6, lk-1a888e76-16ef-47e2-9d80-df93a3a08cc0, lk-24da1aef-b7c9-478c-91e5-e5121c2a33fe, lk-83e6a25c-8880-4f5d-88fd-47a85cc1de65, lk-8732ebeb-10da-4b78-a900-cfd63260c5af, lk-a9af7694-1e08-4512-a634-45c64167ca34, lk-ae3f4bad-eccf-412b-b1b4-ecfa5ef39a1c, lk-af60123b-2e5b-45d0-81d1-e53d07ad9f82, lk-b053b809-2a6f-4dcf-aa02-bd378d96d3c7, lk-c637ace0-f08f-4f39-96f8-15e11cc4f63d, lk-c7e5a528-07f9-4c06-b382-49ec16aae384, lk-c83b8cd0-01e5-4809-91fa-3ad23a0da12e)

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

### eu-machinery-regulation-2023-1230 p-675aef8eeba53e2d08597e00 (cited by lk-0a31ac50-a95b-4998-bca9-e698cf9e27b6, lk-1a888e76-16ef-47e2-9d80-df93a3a08cc0, lk-24da1aef-b7c9-478c-91e5-e5121c2a33fe, lk-83e6a25c-8880-4f5d-88fd-47a85cc1de65, lk-8732ebeb-10da-4b78-a900-cfd63260c5af, lk-a9af7694-1e08-4512-a634-45c64167ca34, lk-ae3f4bad-eccf-412b-b1b4-ecfa5ef39a1c, lk-af60123b-2e5b-45d0-81d1-e53d07ad9f82, lk-b053b809-2a6f-4dcf-aa02-bd378d96d3c7, lk-c637ace0-f08f-4f39-96f8-15e11cc4f63d, lk-c7e5a528-07f9-4c06-b382-49ec16aae384, lk-c83b8cd0-01e5-4809-91fa-3ad23a0da12e)

```text
artikel 50, lid 1, met ingang van ►C1 20 oktober 2026 ◄ ;
c)
```

### eu-machinery-regulation-2023-1230 p-8dbdb43dfa2c698735a02715 (cited by lk-0a31ac50-a95b-4998-bca9-e698cf9e27b6, lk-1a888e76-16ef-47e2-9d80-df93a3a08cc0, lk-24da1aef-b7c9-478c-91e5-e5121c2a33fe, lk-83e6a25c-8880-4f5d-88fd-47a85cc1de65, lk-8732ebeb-10da-4b78-a900-cfd63260c5af, lk-a9af7694-1e08-4512-a634-45c64167ca34, lk-ae3f4bad-eccf-412b-b1b4-ecfa5ef39a1c, lk-af60123b-2e5b-45d0-81d1-e53d07ad9f82, lk-b053b809-2a6f-4dcf-aa02-bd378d96d3c7, lk-c637ace0-f08f-4f39-96f8-15e11cc4f63d, lk-c7e5a528-07f9-4c06-b382-49ec16aae384, lk-c83b8cd0-01e5-4809-91fa-3ad23a0da12e)

```text
artikel 6, lid 7, en de artikelen 48 en 52 met ingang van ►C1 19 juli 2023 ◄ ;
d)
```

### eu-machinery-regulation-2023-1230 p-fb3129196997b68653a6d98c (cited by lk-0a31ac50-a95b-4998-bca9-e698cf9e27b6, lk-1a888e76-16ef-47e2-9d80-df93a3a08cc0, lk-24da1aef-b7c9-478c-91e5-e5121c2a33fe, lk-83e6a25c-8880-4f5d-88fd-47a85cc1de65, lk-8732ebeb-10da-4b78-a900-cfd63260c5af, lk-a9af7694-1e08-4512-a634-45c64167ca34, lk-ae3f4bad-eccf-412b-b1b4-ecfa5ef39a1c, lk-af60123b-2e5b-45d0-81d1-e53d07ad9f82, lk-b053b809-2a6f-4dcf-aa02-bd378d96d3c7, lk-c637ace0-f08f-4f39-96f8-15e11cc4f63d, lk-c7e5a528-07f9-4c06-b382-49ec16aae384, lk-c83b8cd0-01e5-4809-91fa-3ad23a0da12e)

```text
artikel 6, leden 2 tot en met 6, lid 8 en lid 11, artikel 47 en artikel 53, lid 3, met ingang van ►C1 20 juli 2024 ◄ .
Deze verordening is verbindend in al haar onderdelen en is rechtstreeks toepasselijk in elke lidstaat.
BIJLAGE I
CATEGORIEËN VAN MACHINES EN VERWANTE PRODUCTEN WAARVOOR EEN VAN DE IN ARTIKEL 25, LEDEN 2 EN 3, BEDOELDE PROCEDURES MOET WORDEN GEVOLGD
DEEL A
Categorieën machines en verwante producten waarvoor een procedure als bedoeld in artikel 25, lid 2, moet worden gevolgd
1.
Verwijderbare mechanische overbrengingssystemen, inclusief hun afschermingen.
2.
Afschermingen voor verwijderbare mechanische overbrengingssystemen.
3.
Hefbruggen voor voertuigen.
4.
Draagbare bevestigingswerktuigen met explosieve lading en andere slagwerktuigen.
5.
Veiligheidscomponenten met volledig of gedeeltelijk zelfontwikkelend gedrag waarbij wordt gebruikgemaakt van methoden op basis van machinaal leren die veiligheidsfuncties waarborgen.
6.
Machines met geïntegreerde, niet onafhankelijk in de handel gebrachte systemen met volledig of gedeeltelijk zelfontwikkelend gedrag waarbij wordt gebruikgemaakt van methoden op basis van machinaal leren die veiligheidsfuncties waarborgen, enkel met betrekking tot die systemen.
DEEL B
Categorieën van machines of verwante producten waarvoor een van de in artikel 25, lid 3, bedoelde procedures moet worden gevolgd
```

### eu-machinery-regulation-2023-1230 p-676ea451ad11fabc340aa6e3 (context by lk-0a31ac50-a95b-4998-bca9-e698cf9e27b6, lk-1a888e76-16ef-47e2-9d80-df93a3a08cc0, lk-24da1aef-b7c9-478c-91e5-e5121c2a33fe, lk-83e6a25c-8880-4f5d-88fd-47a85cc1de65, lk-8732ebeb-10da-4b78-a900-cfd63260c5af, lk-a9af7694-1e08-4512-a634-45c64167ca34, lk-ae3f4bad-eccf-412b-b1b4-ecfa5ef39a1c, lk-af60123b-2e5b-45d0-81d1-e53d07ad9f82, lk-b053b809-2a6f-4dcf-aa02-bd378d96d3c7, lk-c637ace0-f08f-4f39-96f8-15e11cc4f63d, lk-c7e5a528-07f9-4c06-b382-49ec16aae384, lk-c83b8cd0-01e5-4809-91fa-3ad23a0da12e)

```text
1.
De volgende types cirkelzagen (eenbladig of meerbladig) voor de bewerking van hout en materialen met gelijkaardige fysieke eigenschappen of voor de bewerking van vlees en materiaal met gelijkaardige fysieke eigenschappen:
1.1.
zaagmachines waarvan het zaagblad (de zaagbladen) zich tijdens het zagen in een vaste stand bevindt (bevinden), voorzien van een vast tafelblad of vaste werkstukdrager en met manuele toevoer van het werkstuk of met verwijderbare meenemer;
1.2.
zaagmachines waarvan het zaagblad (de zaagbladen) zich tijdens het zagen in een vaste stand bevindt (bevinden), voorzien van een tafelzaagbok of een heen en weer gaande slede die met de hand wordt verplaatst;
1.3.
zaagmachines waarvan het zaagblad (de zaagbladen) zich tijdens het zagen in een vaste stand bevindt (bevinden) en die bij de constructie zijn uitgerust met een geïntegreerde voedingsinrichting voor de te zagen werkstukken, waarbij het materiaal met de hand wordt toegevoerd en/of afgevoerd;
1.4.
zaagmachines waarvan het zaagblad (de zaagbladen) tijdens het zagen beweegbaar is (zijn), uitgerust met een mechanisch beweegbaar blad, waarbij het materiaal met de hand wordt toegevoerd en/of afgevoerd.
2.
Vlakschaafmachines met handmatige toevoer voor houtbewerking.
3.
Eenzijdige schaafmachines met geïntegreerde voeding, met handmatige toevoer en/of afvoer voor houtbewerking.
4.
De volgende types lintzagen, met handmatige toevoer en/of afvoer voor de bewerking van hout en materialen met gelijkaardige fysieke eigenschappen of voor de bewerking van vlees en materialen met gelijkaardige fysieke eigenschappen:
4.1.
zaagmachines waarvan het zaagblad (de zaagbladen) zich tijdens het zagen in een vaste stand bevindt (bevinden), voorzien van een vast(e) of heen en weer gaand(e) tafelblad of werkstukdrager;
4.2.
zaagmachines waarvan het zaagblad op een heen en weer gaande slede is gemonteerd.
```

### eu-machinery-regulation-2023-1230 p-db41a88cfdc049dcde96a703 (context by lk-0a31ac50-a95b-4998-bca9-e698cf9e27b6, lk-1a888e76-16ef-47e2-9d80-df93a3a08cc0, lk-24da1aef-b7c9-478c-91e5-e5121c2a33fe, lk-83e6a25c-8880-4f5d-88fd-47a85cc1de65, lk-8732ebeb-10da-4b78-a900-cfd63260c5af, lk-a9af7694-1e08-4512-a634-45c64167ca34, lk-ae3f4bad-eccf-412b-b1b4-ecfa5ef39a1c, lk-af60123b-2e5b-45d0-81d1-e53d07ad9f82, lk-b053b809-2a6f-4dcf-aa02-bd378d96d3c7, lk-c637ace0-f08f-4f39-96f8-15e11cc4f63d, lk-c7e5a528-07f9-4c06-b382-49ec16aae384, lk-c83b8cd0-01e5-4809-91fa-3ad23a0da12e)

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

### eu-machinery-regulation-2023-1230 p-134b4650c569fd5d76d35979 (cited by lk-0a31ac50-a95b-4998-bca9-e698cf9e27b6, lk-1a888e76-16ef-47e2-9d80-df93a3a08cc0, lk-24da1aef-b7c9-478c-91e5-e5121c2a33fe, lk-83e6a25c-8880-4f5d-88fd-47a85cc1de65, lk-8732ebeb-10da-4b78-a900-cfd63260c5af, lk-a9af7694-1e08-4512-a634-45c64167ca34, lk-ae3f4bad-eccf-412b-b1b4-ecfa5ef39a1c, lk-af60123b-2e5b-45d0-81d1-e53d07ad9f82, lk-b053b809-2a6f-4dcf-aa02-bd378d96d3c7, lk-c637ace0-f08f-4f39-96f8-15e11cc4f63d, lk-c7e5a528-07f9-4c06-b382-49ec16aae384, lk-c83b8cd0-01e5-4809-91fa-3ad23a0da12e)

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

### eu-machinery-regulation-2023-1230 p-909fa74a6da28427fa26b1fa (context by lk-0a31ac50-a95b-4998-bca9-e698cf9e27b6, lk-1a888e76-16ef-47e2-9d80-df93a3a08cc0, lk-24da1aef-b7c9-478c-91e5-e5121c2a33fe, lk-83e6a25c-8880-4f5d-88fd-47a85cc1de65, lk-8732ebeb-10da-4b78-a900-cfd63260c5af, lk-a9af7694-1e08-4512-a634-45c64167ca34, lk-ae3f4bad-eccf-412b-b1b4-ecfa5ef39a1c, lk-af60123b-2e5b-45d0-81d1-e53d07ad9f82, lk-b053b809-2a6f-4dcf-aa02-bd378d96d3c7, lk-c637ace0-f08f-4f39-96f8-15e11cc4f63d, lk-c7e5a528-07f9-4c06-b382-49ec16aae384, lk-c83b8cd0-01e5-4809-91fa-3ad23a0da12e)

```text
Artikel 1
Onderwerp
In deze verordening worden gezondheids- en veiligheidseisen vastgesteld voor het ontwerp en de bouw van machines, verwante producten en niet voltooide machines opdat deze op de markt kunnen worden aangeboden en in bedrijf kunnen worden gesteld, terwijl tegelijkertijd een hoog niveau van bescherming van de gezondheid en veiligheid van personen, met name consumenten en professionele gebruikers, en indien passend huisdieren en eigendommen, alsook in voorkomend geval van het milieu wordt gewaarborgd. In deze verordening worden ook voorschriften vastgesteld voor het vrije verkeer van producten die binnen het toepassingsgebied van deze verordening vallen, in de Unie.
```

### eu-machinery-regulation-2023-1230 p-1937bddb8e8c74f656aabbc8 (context by lk-1a888e76-16ef-47e2-9d80-df93a3a08cc0, lk-24da1aef-b7c9-478c-91e5-e5121c2a33fe)

```text
de maximale waarde van de C-gewogen momentane geluidsemissiedruk op de werkplekken, wanneer deze meer dan 63 Pa bedraagt (130 dB ten opzichte van 20 μPa);
▼C2
iii)
het A-gewogen geluidsvermogen dat door de machine of het verwante product wordt geproduceerd, wanneer het A-gewogen geluidsdrukniveau van de emissie op de werkplekken meer dan 80 dB(A) bedraagt.
▼B
Deze waarden moeten voor de betreffende machine of het betreffende verwante product daadwerkelijk worden gemeten, dan wel worden vastgesteld op basis van metingen die zijn verricht bij een technisch vergelijkbare machine die of een technisch vergelijkbaar verwant product dat typerend is voor de te produceren machine of het te produceren verwante product.
Indien een machine of verwant product zeer grote afmetingen heeft, kan de aanduiding van het A-gewogen geluidsvermogen worden vervangen door de aanduiding van de A-gewogen geluidsemissiedruk op gespecificeerde plekken rondom de machine of het verwante product.
Wanneer de geharmoniseerde normen of de door de Commissie overeenkomstig artikel 20, lid 3, vastgestelde gemeenschappelijke specificaties niet kunnen worden toegepast, moeten de geluidswaarden worden gemeten met de voor de betreffende machine of het betreffende verwante product meest geschikte meetnorm.
Indien geluidsemissiewaarden worden vermeld, moeten de onzekerheidsfactoren in verband met deze waarden worden gespecificeerd. De bedrijfsomstandigheden van de machine of het verwante product tijdens de metingen en de voor de metingen gebruikte methoden moeten worden beschreven.
Indien de werkplek(ken) niet is/zijn bepaald of niet kan/kunnen worden bepaald, moet de meting van het A-gewogen geluidsdrukniveau worden verricht op 1 m van het oppervlak van de machine of het verwante product en 1,60 m boven het grondvlak of het toegangsplatform. De positie en de waarde van de maximale geluidsdruk moeten worden aangegeven.
Met betrekking tot geluiddempende machines of verwante producten moet in de gebruiksaanwijzing in voorkomend geval worden gespecificeerd hoe die apparatuur correct moet worden gemonteerd en geïnstalleerd (zie ook punt 1.7.4.2, punt 1, j)).
Indien in specifieke rechtshandelingen van de Unie andere voorschriften zijn neergelegd voor het meten van het geluidsdruk- of geluidsvermogenniveau, moeten die rechtshandelingen worden toegepast en zijn de desbetreffende bepalingen van dit punt niet van toepassing;
v)
informatie over de voorzorgsmaatregelen, voorzieningen en middelen die nodig zijn om personen onmiddellijk en voorzichtig te kunnen redden;
w)
indien een grote kans bestaat dat uit de machine of het verwante product niet-ioniserende straling zal vrijkomen die gevaarlijk kan zijn voor personen, en met name voor personen met actieve of niet-actieve medische implantaten, informatie over de hoeveelheid straling waaraan de bediener en andere personen worden blootgesteld;
x)
indien vanwege het ontwerp van de machine of het verwante product emissies van gevaarlijke stoffen uit de machine of het verwante product kunnen vrijkomen, de kenmerken van de afvang-, filtratie- of afvoervoorzieningen indien de machine of het verwante product niet met dergelijke voorzieningen is uitgerust, alsmede de volgende informatie:
i)
het debiet van de emissie van gevaarlijke materialen en stoffen uit de machine of het verwante product;
```

### eu-machinery-regulation-2023-1230 p-ecb8fc99edac259e8dd3db0b (cited by lk-1a888e76-16ef-47e2-9d80-df93a3a08cc0, lk-24da1aef-b7c9-478c-91e5-e5121c2a33fe)

```text
ii)
het gehalte aan gevaarlijke materialen of stoffen in de omgeving van de machine of het verwante product die afkomstig zijn van de machine of het verwante product of van materialen of stoffen die met de machine of het verwante product worden gebruikt;
iii)
de doeltreffendheid van de afvang- of filtratievoorzieningen en de voorwaarden waaraan moet worden voldaan om de doeltreffendheid daarvan in de loop van de tijd te handhaven.
De in de eerste alinea genoemde waarden moeten voor de betreffende machine of het betreffende verwante product daadwerkelijk worden gemeten, dan wel worden vastgesteld op basis van metingen die zijn verricht bij een technisch vergelijkbare machine die of een technisch vergelijkbaar verwant product dat naar de stand van de techniek is vervaardigd.
1.7.5. Verkoopdocumentatie
Verkoopdocumentatie waarin machines of verwante producten worden beschreven, mag niet in tegenspraak zijn met de gebruiksaanwijzing inzake gezondheids- en veiligheidsaspecten. Verkoopdocumentatie waarin de prestatiekenmerken van machines of verwante producten worden beschreven, moet dezelfde gegevens over emissies bevatten als de gebruiksaanwijzing.
2. AANVULLENDE ESSENTIËLE GEZONDHEIDS- EN VEILIGHEIDSEISEN VOOR BEPAALDE CATEGORIEËN MACHINES EN VERWANTE PRODUCTEN
Machines en verwante producten voor de verwerking van levensmiddelen, machines en verwante producten voor de verwerking van cosmetica of farmaceutische producten, draagbare machines en verwante producten die met de hand worden vastgehouden of met de hand worden geleid, draagbare bevestigingswerktuigen en andere slagwerktuigen en verwante producten, alsook machines en verwante producten voor de bewerking van hout en materiaal met gelijkaardige fysieke kenmerken en machines en verwante producten voor het aanbrengen van gewasbeschermingsmiddelen moeten aan alle in dit hoofdstuk opgenomen essentiële gezondheids- en veiligheidseisen voldoen (zie algemene beginselen, punt 4).
2.1. Machines en verwante producten voor de verwerking van levensmiddelen en machines en verwante producten voor de verwerking van cosmetica en farmaceutische producten
2.1.1. Algemeen
Machines en verwante producten voor de verwerking van levensmiddelen en machines en verwante producten voor de verwerking van cosmetica en farmaceutische producten moeten zodanig zijn ontworpen en gebouwd dat risico’s op infectie, ziekte en besmetting worden voorkomen.
Hierbij moet aan de volgende eisen worden voldaan:
a)
materialen die met levensmiddelen, voor menselijke consumptie bestemd water, cosmetica of farmaceutische producten in aanraking komen of bedoeld zijn om daarmee in aanraking te komen, moeten voldoen aan de voorwaarden die in de desbetreffende rechtshandelingen van de Unie zijn neergelegd; de gebruikte machines en verwante producten moeten zodanig zijn ontworpen en gebouwd dat deze materialen voor elk gebruik gereinigd kunnen worden; indien dit niet mogelijk is, moeten wegwerponderdelen worden gebruikt;
b)
alle oppervlakken, met uitzondering van de oppervlakken van wegwerponderdelen, die met levensmiddelen, voor menselijke consumptie bestemd water, cosmetica of farmaceutische producten in aanraking komen, moeten:
i)
glad zijn en mogen geen ribbels of spleten bevatten waarin zich organisch materiaal kan ophopen; dit geldt ook voor de verbindingen tussen twee oppervlakken;
ii)
```

### eu-machinery-regulation-2023-1230 p-2a4158c9e4b2e399c7e1c241 (context by lk-1a888e76-16ef-47e2-9d80-df93a3a08cc0, lk-24da1aef-b7c9-478c-91e5-e5121c2a33fe)

```text
zodanig zijn ontworpen en gebouwd dat uitstekende delen, randen en uitsparingen voor montage tot een minimum zijn beperkt;
iii)
gemakkelijk gereinigd en gedesinfecteerd kunnen worden, indien nodig na verwijdering van gemakkelijk te demonteren onderdelen; inwendige oppervlakken moeten gebogen zijn en een straal hebben die groot genoeg is om grondige reiniging mogelijk te maken;
c)
uit levensmiddelen, cosmetica of farmaceutische producten en uit reinigings-, ontsmettings- en spoelmiddelen afkomstige vloeistoffen, gassen en aerosolen moeten volledig uit de machines of verwante producten kunnen worden afgevoerd (indien mogelijk door middel van een “reinigingsstand”);
d)
de machines en verwante producten moeten zodanig zijn ontworpen en gebouwd dat infiltratie van stoffen, binnendringing door levende wezens, met name door insecten, en ophoping van organisch materiaal in delen die niet gereinigd kunnen worden, wordt voorkomen;
e)
de machines en verwante producten moeten zodanig zijn ontworpen en gebouwd dat hulpmiddelen, met inbegrip van de gebruikte smeermiddelen, die een gevaar vormen voor de gezondheid, niet met levensmiddelen of voor menselijke consumptie bestemd water, cosmetica of farmaceutische producten in aanraking kunnen komen; waar nodig moeten de machines en verwante producten zodanig zijn ontworpen en gebouwd dat kan worden nagegaan of voortdurend aan deze eis wordt voldaan.
2.1.2. Gebruiksaanwijzing
In de gebruiksaanwijzing voor machines en verwante producten voor de verwerking van levensmiddelen en machines en verwante producten voor de verwerking van cosmetica en farmaceutische producten moeten de aanbevolen producten en methoden worden vermeld voor het reinigen, desinfecteren en afspoelen ervan; niet alleen van de delen die gemakkelijk te bereiken zijn, maar ook van de delen die onbereikbaar zijn of beter niet kunnen worden bereikt.
2.2. Draagbare machines en verwante producten die met de hand worden vastgehouden of met de hand worden geleid
2.2.1. Algemeen
Draagbare machines en verwante producten die met de hand worden vastgehouden of met de hand worden geleid:
a)
moeten afhankelijk van het type machine of verwant product een steunvlak hebben dat groot genoeg is en genoeg zodanig aangebrachte handvatten en steunen van gepast formaat hebben dat de stabiliteit van de machine of het verwante product in de beoogde bedrijfsomstandigheden verzekerd is;
b)
moeten, tenzij dit technisch onmogelijk is of indien er sprake is van een onafhankelijk bedieningsorgaan en de handvatten niet volkomen veilig kunnen worden losgelaten, voorzien zijn van handmatige bedieningsorganen voor het in werking stellen en stopzetten van de machine of het verwante product, die zodanig zijn aangebracht dat zij door de bediener bediend kunnen worden zonder dat de handvatten hoeven te worden losgelaten;
c)
mogen geen risico met zich meebrengen op het onopzettelijk in werking stellen of in werking blijven van de machine of het verwante product nadat de handvatten door de bediener zijn losgelaten; indien deze eis technisch onhaalbaar is, moeten gelijkwaardige voorzieningen worden getroffen;
```

### eu-ai-act-regulation-2024-1689 p-a531c8f2edf4c8d07fe9dfdb (context by lk-1f61bce9-8e17-4bcc-a84a-7718ab7ce0d4)

```text
Op AI-systemen die overeenkomstig artikel 6, lid 1, als AI-systemen met een hoog risico worden aangemerkt die verband houden met producten die vallen onder de in bijlage I, afdeling B, opgenomen harmonisatiewetgeving van de Unie, zijn uitsluitend artikel 6, lid 1, artikel 60 bis, en de artikelen 102 tot en met 112 van toepassing. De artikelen 57, 58 en 59 zijn alleen van toepassing voor zover de eisen voor AI-systemen met een hoog risico uit hoofde van deze verordening zijn opgenomen in die harmonisatiewetgeving van de Unie.
▼B
3.
Deze verordening is niet van toepassing op gebieden die buiten het toepassingsgebied van het Unierecht vallen en doet in geen geval afbreuk aan de bevoegdheden van de lidstaten op het gebied van nationale veiligheid, ongeacht het soort entiteit dat door de lidstaten is belast met de uitvoering van taken in verband met die bevoegdheden.
Deze verordening is niet van toepassing op AI-systemen wanneer en in zover die uitsluitend in de handel worden gebracht, in gebruik worden gesteld of, al dan niet gewijzigd, worden gebruikt voor militaire, defensie- of nationale veiligheidsdoeleinden, ongeacht het soort entiteit dat deze activiteiten uitvoert.
Deze verordening is niet van toepassing op AI-systemen die niet in de Unie in de handel worden gebracht of in gebruik worden gesteld en waarvan de output in de Unie uitsluitend wordt gebruikt voor militaire, defensie- of nationale veiligheidsdoeleinden, ongeacht het soort entiteit dat deze activiteiten uitvoert.
4.
Deze verordening is niet van toepassing op overheidsinstanties in derde landen of internationale organisaties die op grond van lid 1 binnen het toepassingsgebied van deze verordening vallen, wanneer deze instanties of organisaties AI-systemen gebruiken in het kader van internationale samenwerking of overeenkomsten met de Unie of een of meer lidstaten op het gebied van rechtshandhaving en justitie, op voorwaarde dat een dergelijk derde land of internationale organisatie passende waarborgen biedt met betrekking tot de bescherming van de grondrechten en fundamentele vrijheden van natuurlijke personen.
5.
Deze verordening laat de toepassing van de bepalingen inzake de aansprakelijkheid van aanbieders van tussenhandelsdiensten als vastgelegd in hoofdstuk II van Verordening (EU) 2022/2065 onverlet.
6.
Deze verordening is niet van toepassing op AI-systemen of AI-modellen, met inbegrip van hun output, die specifiek zijn ontwikkeld en in gebruik gesteld met wetenschappelijk onderzoek en wetenschappelijke ontwikkeling als enig doel.
▼M1
7.
Het Unierecht inzake de bescherming van persoonsgegevens, de privacy en de vertrouwelijkheid van communicatie is van toepassing op persoonsgegevens die worden verwerkt in verband met de rechten en verplichtingen die in deze verordening zijn vastgelegd. Onverminderd artikel 4 bis en artikel 59 van deze verordening laat deze verordening de Verordeningen (EU) 2016/679 of (EU) 2018/1725, of de Richtlijnen 2002/58/EG of (EU) 2016/680 onverlet.
▼B
8.
Deze verordening is niet van toepassing op onderzoeks-, test- of ontwikkelingsactiviteiten met betrekking tot AI-systemen of AI-modellen voor zij in de handel worden gebracht of in gebruik worden gesteld. Dergelijke activiteiten worden uitgevoerd in overeenstemming met het toepasselijke Unierecht. Testen onder reële omstandigheden vallen niet onder die uitsluiting.
9.
Deze verordening doet geen afbreuk aan de regels die zijn vastgelegd in andere rechtshandelingen van de Unie betreffende consumentenbescherming en productveiligheid.
```

### eu-ai-act-regulation-2024-1689 p-c5514d32db427c235288039b (cited by lk-1f61bce9-8e17-4bcc-a84a-7718ab7ce0d4)

```text
10.
Deze verordening is niet van toepassing op verplichtingen van gebruiksverantwoordelijken die natuurlijke personen zijn die AI-systemen gebruiken in het kader van een louter persoonlijke niet-professionele activiteit.
11.
Deze verordening belet de Unie of de lidstaten niet om wettelijke of bestuursrechtelijke bepalingen te handhaven of in te voeren die gunstiger zijn voor werknemers wat betreft de bescherming van hun rechten met betrekking tot het gebruik van AI-systemen door werkgevers, of om de toepassing van voor werknemers gunstigere collectieve overeenkomsten aan te moedigen of toe te staan.
12.
Deze verordening is niet van toepassing op AI-systemen die worden vrijgegeven onder vrije en opensource licenties, tenzij zij in de handel worden gebracht of in gebruik worden gesteld als AI-systemen met een hoog risico of als een AI-systeem dat onder artikel 5 of artikel 50 valt.
▼M1
13.
Voor AI-systemen met een hoog risico als bedoeld in artikel 6, lid 1, kan de toepassing van de specifieke eisen of verplichtingen van de artikelen 9 tot en met 15 en 17 tot en met 25 worden beperkt, indien en voor zover:
a)
de in afdeling A van bijlage I vermelde harmonisatiewetgeving van de Unie eisen of verplichtingen bevat met een gelijkwaardig of hoger niveau van bescherming van de gezondheid, de veiligheid of de grondrechten dan de betrokken eis of verplichting; en
b)
een dergelijke beperking geen afbreuk doet aan het algemene beschermingsniveau waarin deze verordening voorziet.
Uiterlijk op 2 augustus 2027 stelt de Commissie overeenkomstig artikel 97 gedelegeerde handelingen vast om deze verordening aan te vullen door de betrokken AI-systemen met een hoog risico, de eisen of verplichtingen die kunnen worden beperkt, de voorwaarden waaronder een dergelijke beperking van toepassing is en de reikwijdte van de beperking nader te bepalen.
▼B
```

### eu-ai-act-regulation-2024-1689 p-c6cc145a980745bb25482c9a (context by lk-1f61bce9-8e17-4bcc-a84a-7718ab7ce0d4)

```text
Artikel 3
Definities
Voor de toepassing van deze verordening wordt verstaan onder:
1)
„AI-systeem”: een op een machine gebaseerd systeem dat is ontworpen om met verschillende niveaus van autonomie te werken en dat na het inzetten ervan aanpassingsvermogen kan vertonen, en dat, voor expliciete of impliciete doelstellingen, uit de ontvangen input afleidt hoe output te genereren zoals voorspellingen, inhoud, aanbevelingen of beslissingen die van invloed kunnen zijn op fysieke of virtuele omgevingen;
2)
„risico”: de combinatie van de kans op schade en de ernst van die schade;
3)
„aanbieder”: een natuurlijke of rechtspersoon, overheidsinstantie, agentschap of ander orgaan die/dat een AI-systeem of een AI-model voor algemene doeleinden ontwikkelt of laat ontwikkelen en dat systeem of model in de handel brengt of het AI-systeem in gebruik stelt onder de eigen naam of merk, al dan niet tegen betaling;
4)
„gebruiksverantwoordelijke”: een natuurlijke of rechtspersoon, overheidsinstantie, agentschap of ander orgaan die/dat een AI-systeem onder eigen verantwoordelijkheid gebruikt, tenzij het AI-systeem wordt gebruikt in het kader van een persoonlijke niet-beroepsactiviteit;
5)
„gemachtigde”: een natuurlijke of rechtspersoon die zich bevindt of gevestigd is in de Unie die een schriftelijke machtiging heeft gekregen en aanvaard van een aanbieder van een AI-systeem of een AI-model voor algemene doeleinden om namens die aanbieder de verplichtingen en procedures van deze verordening respectievelijk na te komen en uit te voeren;
6)
„importeur”: een natuurlijke of rechtspersoon die zich bevindt of gevestigd is in de Unie die een AI-systeem in de handel brengt dat de naam of het merk van een in een derde land gevestigde natuurlijke of rechtspersoon draagt;
7)
„distributeur”: een andere natuurlijke persoon of rechtspersoon in de toeleveringsketen dan de aanbieder of de importeur, die een AI-systeem in de Unie op de markt aanbiedt;
8)
„operator”: een aanbieder, productfabrikant, gebruiksverantwoordelijke, gemachtigde, importeur of distributeur;
9)
```

### eu-ai-act-regulation-2024-1689 p-4e428ce07092f67101cb9e4e (context by lk-1f61bce9-8e17-4bcc-a84a-7718ab7ce0d4, lk-9336c0d9-fcfd-4f71-8ea8-73ad0c73d090)

```text
b)
de lijst van verboden praktijken als vastgelegd in artikel 5, en
c)
de lijst van AI-systemen die aanvullende transparantieverplichtingen met zich meebrengen op grond van artikel 50.
12.
Elke wijziging van deze verordening op grond van lid 10, of relevante gedelegeerde handelingen of uitvoeringshandelingen, die betrekking heeft op sectorale harmonisatie-wetgeving van de Unie zoals vermeld in bijlage I, afdeling B, wordt rekening gehouden met de regelgevingsspecificaties van elke sector, met de bestaande mechanismen voor governance, conformiteitsbeoordeling en handhaving en met de autoriteiten die daarin zijn vastgesteld.
13.
Uiterlijk op 2 augustus 2031 voert de Commissie een beoordeling uit van de handhaving van deze verordening en brengt hierover verslag uit aan het Europees Parlement, de Raad en het Europees Economisch en Sociaal Comité, waarbij de eerste jaren van toepassing van deze verordening worden meegenomen. Op basis van de bevindingen gaat dit verslag, indien van toepassing, vergezeld van een voorstel tot wijziging van deze verordening met betrekking tot de handhavingsstructuur en de behoefte aan een agentschap van de Unie om eventueel vastgestelde tekortkomingen op te lossen.
```

### eu-ai-act-regulation-2024-1689 p-6abc0547ec41fe9c00919b55 (cited by lk-1f61bce9-8e17-4bcc-a84a-7718ab7ce0d4, lk-9336c0d9-fcfd-4f71-8ea8-73ad0c73d090)

```text
Artikel 113
Inwerkingtreding en toepassing
Deze verordening treedt in werking op de twintigste dag na die van de bekendmaking ervan in het Publicatieblad van de Europese Unie.
Zij is van toepassing met ingang van 2 augustus 2026.
Evenwel zijn:
▼M1
a)
de hoofdstukken I en II van toepassing met ingang van 2 februari 2025, met uitzondering van artikel 5, lid 1, eerste alinea, punten b bis) en b ter), en artikel 5, leden 1 bis en lid 1 ter, die van toepassing zijn met ingang van 2 december 2026;
▼B
b)
hoofdstuk III, afdeling 4, hoofdstuk V, hoofdstuk VII en hoofdstuk XII en artikel 78 van toepassing met ingang van 2 augustus 2025, met uitzondering van artikel 101;
▼M1
c)
hoofdstuk III, de afdelingen 1, 2 en 3, met uitzondering van artikel 6, lid 5, van toepassing met ingang van:
i)
2 december 2027 voor wat betreft AI-systemen die op grond van artikel 6, lid 2, en bijlage III als AI-systemen met een hoog risico zijn aangemerkt, en
ii)
2 augustus 2028 voor wat betreft AI-systemen die op grond van artikel 6, lid 1, en bijlage I als AI-systemen met een hoog risico zijn aangemerkt;.
▼M1
d)
```

### eu-ai-act-regulation-2024-1689 p-222f08e18c23360bf25d3be9 (context by lk-1f61bce9-8e17-4bcc-a84a-7718ab7ce0d4, lk-9336c0d9-fcfd-4f71-8ea8-73ad0c73d090)

```text
de artikelen 102 tot en met 110 van toepassing met ingang van 27 juli 2026.
▼B
Deze verordening is verbindend in al haar onderdelen en is rechtstreeks toepasselijk in elke lidstaat.
BIJLAGE I
Lijst van harmonisatiewetgeving van de Unie
Afdeling A — Lijst van harmonisatiewetgeving van de Unie op basis van het nieuwe wetgevingskader
▼M1 —————
▼B
2. Richtlijn 2009/48/EG van het Europees Parlement en de Raad van 18 juni 2009 betreffende de veiligheid van speelgoed (PB L 170 van 30.6.2009, blz. 1)
3. Richtlijn 2013/53/EU van het Europees Parlement en de Raad van 20 november 2013 betreffende pleziervaartuigen en waterscooters en tot intrekking van Richtlijn 94/25/EG (PB L 354 van 28.12.2013, blz. 90)
4. Richtlijn 2014/33/EU van het Europees Parlement en de Raad van 26 februari 2014 betreffende de harmonisatie van de wetgevingen van de lidstaten inzake liften en veiligheidscomponenten voor liften (PB L 96 van 29.3.2014, blz. 251)
5. Richtlijn 2014/34/EU van het Europees Parlement en de Raad van 26 februari 2014 betreffende de harmonisatie van de wetgevingen van de lidstaten inzake apparaten en beveiligingssystemen bedoeld voor gebruik op plaatsen waar ontploffingsgevaar kan heersen (PB L 96 van 29.3.2014, blz. 309)
6. Richtlijn 2014/53/EU van het Europees Parlement en de Raad van 16 april 2014 betreffende de harmonisatie van de wetgevingen van de lidstaten inzake het op de markt aanbieden van radioapparatuur en tot intrekking van Richtlijn 1999/5/EG (PB L 153 van 22.5.2014, blz. 62)
7. Richtlijn 2014/68/EU van het Europees Parlement en de Raad van 15 mei 2014 betreffende de harmonisatie van de wetgevingen van de lidstaten inzake het op de markt aanbieden van drukapparatuur (PB L 189 van 27.6.2014, blz. 164)
8. Verordening (EU) 2016/424 van het Europees Parlement en de Raad van 9 maart 2016 betreffende kabelbaaninstallaties en tot intrekking van Richtlijn 2000/9/EG (PB L 81 van 31.3.2016, blz. 1)
9. Verordening (EU) 2016/425 van het Europees Parlement en de Raad van 9 maart 2016 betreffende persoonlijke beschermingsmiddelen en tot intrekking van Richtlijn 89/686/EEG van de Raad (PB L 81 van 31.3.2016, blz. 51)
10. Verordening (EU) 2016/426 van het Europees Parlement en de Raad van 9 maart 2016 betreffende gasverbrandingstoestellen en tot intrekking van Richtlijn 2009/142/EG (PB L 81 van 31.3.2016, blz. 99)
11. Verordening (EU) 2017/745 van het Europees Parlement en de Raad van 5 april 2017 betreffende medische hulpmiddelen, tot wijziging van Richtlijn 2001/83/EG, Verordening (EG) nr. 178/2002 en Verordening (EG) nr. 1223/2009, en tot intrekking van Richtlijnen 90/385/EEG en 93/42/EEG van de Raad (PB L 117 van 5.5.2017, blz. 1)
12. Verordening (EU) 2017/746 van het Europees Parlement en de Raad van 5 april 2017 betreffende medische hulpmiddelen voor in-vitrodiagnostiek en tot intrekking van Richtlijn 98/79/EG en Besluit 2010/227/EU van de Commissie (PB L 117 van 5.5.2017, blz. 176)
Afdeling B — Lijst van andere harmonisatiewetgeving van de Unie
```

### eu-machinery-regulation-2023-1230 p-66e9b21b2aecce1ee3e7ffb4 (context by lk-83e6a25c-8880-4f5d-88fd-47a85cc1de65, lk-c83b8cd0-01e5-4809-91fa-3ad23a0da12e)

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

### eu-machinery-regulation-2023-1230 p-f35c1dd7ba5047ff85262872 (cited by lk-83e6a25c-8880-4f5d-88fd-47a85cc1de65, lk-c83b8cd0-01e5-4809-91fa-3ad23a0da12e)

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

### eu-machinery-regulation-2023-1230 p-3d5eb110efd7488dd3ad4f43 (context by lk-83e6a25c-8880-4f5d-88fd-47a85cc1de65, lk-c83b8cd0-01e5-4809-91fa-3ad23a0da12e)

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

### eu-machinery-regulation-2023-1230 p-6d8be7600869dad41c8bf733 (cited by lk-8732ebeb-10da-4b78-a900-cfd63260c5af)

```text
“blootgestelde persoon”: persoon die zich geheel of gedeeltelijk in een gevarenzone bevindt;
d)
“bediener”: persoon die een machine of een verwant product installeert, laat werken, afstelt, onderhoudt, reinigt, herstelt of verplaatst;
e)
“risico”: combinatie van de waarschijnlijkheid en de ernst van een letsel dat of een aantasting van de gezondheid die zich kan voordoen in een gevaarlijke situatie;
f)
“afscherming”: een onderdeel van een machine of een verwant product dat specifiek wordt gebruikt om te beschermen door middel van een materiële barrière;
g)
“beveiligingsinrichting”: inrichting (anders dan een afscherming) die, alleen of in combinatie met een afscherming, een risico vermindert;
h)
“beoogd gebruik”: gebruik van een machine of een verwant product overeenkomstig de informatie in de gebruiksaanwijzing;
i)
“redelijkerwijs voorzienbaar verkeerd gebruik”: gebruik van een machine of een verwant product op een manier die niet in de gebruiksaanwijzing staat maar het resultaat kan zijn van gemakkelijk voorspelbaar menselijk gedrag.
DEEL B
Algemene beginselen
1. De fabrikant van een machine of een verwant product moet ervoor zorgen dat een risicobeoordeling wordt uitgevoerd om na te gaan welke essentiële veiligheids- en gezondheidseisen op die machine of op dat verwant product van toepassing zijn. Bij het ontwerpen en bouwen van de machine of het verwante product wordt vervolgens rekening gehouden met de resultaten van deze risicobeoordeling om gevaren weg te nemen of, indien dat niet mogelijk is, alle relevante risico’s tot een minimum te beperken.
Via het herhalen van in de eerste alinea bedoelde risicobeoordeling en -beperking moet de fabrikant:
a)
de grenzen van de machine of het verwante product bepalen, zowel uitgaande van het beoogde gebruik als van elk redelijkerwijs voorzienbare verkeerde gebruik daarvan;
b)
```

### eu-machinery-regulation-2023-1230 p-881ea47ad6e5f0df438c12d7 (cited by lk-8732ebeb-10da-4b78-a900-cfd63260c5af)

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

### eu-machinery-regulation-2023-1230 p-d6a1a4ba6c326a940f10c3fb (context by lk-8732ebeb-10da-4b78-a900-cfd63260c5af)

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

### eu-machinery-regulation-2023-1230 p-175441637636aa3749e2e1e0 (context by lk-8732ebeb-10da-4b78-a900-cfd63260c5af)

```text
energieopnemende buffers, met niet-lineaire karakteristiek of met terugslagdemping;
e)
energieafvoerende buffers;
f)
veiligheidsinrichtingen op vijzels van de hydraulische circuits en als vanginrichtingen gebruikt;
g)
veiligheidsschakelaars met elektronische componenten.
18. Software voor de werking van veiligheidsfuncties.
19. Veiligheidscomponenten met volledig of gedeeltelijk zelfontwikkelend gedrag waarbij wordt gebruikgemaakt van methoden op basis van machinaal leren die veiligheidsfuncties waarborgen.
20. Filtersystemen die bestemd zijn om in machinecabines te worden ingebouwd om bedieners of andere personen te beschermen tegen gevaarlijke materialen en stoffen waaronder gewasbeschermingsmiddelen, en filters voor dergelijke filtersystemen.
BIJLAGE III
ESSENTIËLE VEILIGHEIDS- EN GEZONDHEIDSEISEN BETREFFENDE HET ONTWERP EN DE BOUW VAN MACHINES EN VERWANTE PRODUCTEN
DEEL A
Definities
Voor de toepassing van deze bijlage wordt verstaan onder:
a)
“gevaar”: een mogelijke bron van verwonding of aantasting van de gezondheid;
b)
“gevarenzone”: zone in en/of rondom een machine of een verwant product waarin een persoon blootstaat aan gevaar voor zijn of haar veiligheid of gezondheid;
c)
```

### eu-machinery-regulation-2023-1230 p-78b9bf25a4c06b41cb4b4a78 (context by lk-8732ebeb-10da-4b78-a900-cfd63260c5af)

```text
vi)
elektromotoren;
q)
de volgende elektrische hoogspanningsproducten:
i)
schakelmaterieel en besturingsapparatuur;
ii)
transformators.
```

### eu-machinery-regulation-2023-1230 p-cd26c88d3198e2525e3940de (cited by lk-8732ebeb-10da-4b78-a900-cfd63260c5af)

```text
Artikel 3
Definities
Voor de toepassing van deze verordening wordt verstaan onder:
1)
“machine”:
a)
samenstel, voorzien van of bestemd om te worden voorzien van een aandrijfsysteem – maar niet op basis van rechtstreeks gebruikte menselijke of dierlijke spierkracht –, van onderling verbonden onderdelen of componenten waarvan er ten minste één kan bewegen, en die samengevoegd worden voor een bepaalde toepassing;
b)
samenstel als bedoeld in punt a), waaraan slechts de componenten voor de montage op de plaats van gebruik of voor de aansluiting op kracht- of aandrijfbronnen ontbreken;
c)
samenstel als bedoeld in de punten a) en b) dat gereed is voor montage en dat alleen in deze staat kan functioneren na montage op een vervoermiddel of montage in een gebouw of bouwwerk;
d)
samenstel van machines als bedoeld in de punten a), b) en c) of van niet voltooide machines, dat – teneinde tot hetzelfde resultaat te komen – zodanig is opgesteld en wordt bestuurd dat het als één geheel functioneert;
e)
samenstel van onderling verbonden onderdelen of componenten waarvan er ten minste één kan bewegen, die in hun samenhang bestemd zijn voor het heffen van lasten en waarvan de enige krachtbron rechtsreeks uitgeoefende menselijke spierkracht is;
f)
samenstel als bedoeld in de punten a) tot en met e) waarop enkel de software voor de specifieke, door de fabrikant bedoelde toepassing ervan ontbreekt;
2)
“verwisselbaar uitrustingsstuk”: inrichting die na inbedrijfstelling van een machine of een landbouw- of bosbouwtrekker door de bediener hieraan wordt gekoppeld om deze een andere of nieuwe functie te geven, mits het uitrustingsstuk geen gereedschap is;
3)
```

### eu-machinery-regulation-2023-1230 p-a4925c4bee0b782875a8f1d3 (context by lk-8732ebeb-10da-4b78-a900-cfd63260c5af)

```text
“veiligheidscomponent”: fysieke of digitale component, met inbegrip van software, van een product dat binnen het toepassingsgebied van deze verordening valt, die ontworpen of bedoeld is om een veiligheidsfunctie te vervullen en die afzonderlijk in de handel wordt gebracht, waarvan het niet of verkeerd functioneren de veiligheid van personen in gevaar brengt, maar die niet nodig is voor de werking van dat product, of die door gewone componenten kan worden vervangen om dat product te doen werken;
4)
“veiligheidsfunctie”: functie van een beschermende maatregel die ontworpen is om een risico weg te nemen of, indien dat niet mogelijk is, te verminderen, en die, indien zij uitvalt, tot een toename van dat risico zou kunnen leiden;
5)
“hijs- of hefgereedschap”: niet vast met de hijs- of hefmachine verbonden onderdeel of uitrustingsstuk voor het hijsen of heffen van een last dat tussen de machine en de last of op de last zelf wordt aangebracht dan wel bestemd is om een integrerend deel van de last uit te maken en dat afzonderlijk in de handel wordt gebracht, met inbegrip van stroppen en componenten daarvan;
6)
“kettingen”: kettingen die zijn ontworpen en geproduceerd voor hijs- en hefdoeleinden als onderdeel van hijs- of hefmachines of van hijs- of hefgereedschap;
7)
“kabels”: kabels die zijn ontworpen en geproduceerd voor hijs- en hefdoeleinden als onderdeel van hijs- of hefmachines of van hijs- of hefgereedschap;
8)
“banden”: banden die zijn ontworpen en geproduceerd voor hijs- en hefdoeleinden als onderdeel van hijs- of hefmachines of van hijs- of hefgereedschap;
9)
“verwijderbare mechanische overbrengingsinrichting”: een verwijderbare component voor krachtoverbrenging tussen een machine met eigen aandrijving of een trekker en een andere machine of een verwant product door ze te verbinden bij de eerste vaste aslager; wanneer de inrichting samen met een afscherming in de handel wordt gebracht, moeten de inrichting en de afscherming als één product worden beschouwd;
10)
“niet voltooide machine”: samenstel dat nog geen machine vormt, aangezien het niet zelfstandig een bepaalde toepassing kan realiseren, en dat slechts is bedoeld om te worden ingebouwd in of te worden samengebouwd met andere, al dan niet voltooide, machines of uitrusting om een machine te vormen;
11)
“op de markt aanbieden”: het in het kader van een handelsactiviteit, al dan niet tegen betaling, verstrekken van een product dat binnen het toepassingsgebied van deze verordening valt, met het oog op distributie of gebruik op de markt van de Unie;
12)
“in de handel brengen”: het voor het eerst in de Unie op de markt aanbieden van een product dat binnen het toepassingsgebied van deze verordening valt;
13)
```

### eu-ai-act-regulation-2024-1689 p-47f0e78385e71ef57f9f7f98 (context by lk-9336c0d9-fcfd-4f71-8ea8-73ad0c73d090)

```text
de architectuur en het aantal parameters;
e)
de modaliteit (bv. tekst, afbeelding) en het formaat van de input en output;
f)
de licentie.
2.
Een gedetailleerde beschrijving van de elementen van het in punt 1 bedoelde model en relevante informatie over het ontwikkelingsproces, met inbegrip van de volgende elementen:
a)
de technische middelen (bv. gebruiksinstructies, infrastructuur, instrumenten) die nodig zijn voor de integratie van het AI-model voor algemene doeleinden in AI-systemen;
b)
de specificaties van het ontwerp van het model en het trainingsproces, met inbegrip van trainingsmethoden en -technieken, de belangrijkste ontwerpkeuzes, met inbegrip van de motivering en de gemaakte aannames; voor welke optimalisatie het model is ontworpen en de relevantie van de verschillende parameters, naargelang van het geval;
c)
informatie over de data die zijn gebruikt voor training, tests en validatie, indien van toepassing, met inbegrip van het type en de herkomst van de data en curatiemethoden (bv. schoonmaken, filteren enz.), het aantal datapunten, hun bereik en belangrijkste kenmerken; de wijze waarop de data zijn verkregen en geselecteerd, alsmede alle andere maatregelen om de ongeschiktheid van databronnen te detecteren, en methoden voor het opsporen van identificeerbare vooroordelen, indien van toepassing;
d)
de rekenhulpmiddelen die zijn gebruikt om het model te trainen (bv. aantal zwevendekommabewerkingen), de duur en andere relevante bijzonderheden over de training;
e)
bekend of geraamd energieverbruik van het model.
Met betrekking tot punt e) kan, indien het energieverbruik van het model onbekend is, het energieverbruik gebaseerd zijn op informatie over de gebruikte rekenhulpmiddelen.
Afdeling 2
Aanvullende informatie die moet worden verstrekt door aanbieders van AI-modellen met een systeemrisico
```

### eu-ai-act-regulation-2024-1689 p-74199e71b2caadf1a501b3ea (cited by lk-9336c0d9-fcfd-4f71-8ea8-73ad0c73d090)

```text
1. Een gedetailleerde beschrijving van de evaluatiestrategieën, met inbegrip van evaluatieresultaten, op basis van beschikbare openbare evaluatieprotocollen en -instrumenten of andere evaluatiemethoden. De evaluatiestrategieën omvatten evaluatiecriteria, maatstaven en de methoden voor het in kaart brengen van beperkingen.
2. Indien van toepassing, een gedetailleerde beschrijving van de maatregelen die zijn genomen met het oog op het uitvoeren van interne en/of externe tests gericht op het ontdekken van kwetsbaarheden (bv. red teaming), modelaanpassingen, inclusief afstemming en verfijning.
3. Indien van toepassing, een gedetailleerde beschrijving van de systeemarchitectuur met een toelichting bij hoe softwarecomponenten op elkaar voortbouwen of elkaar informatie aanleveren en hoe de integratie in de algemene verwerking plaatsvindt.
BIJLAGE XII
Transparantie-informatie als bedoeld in artikel 53, lid 1, punt b) — technische documentatie voor aanbieders van AI-modellen voor algemene doeleinden aan aanbieders verder in de AI-waardeketen die het model in hun AI-systeem integreren
De in artikel 53, lid 1, punt b), bedoelde informatie omvat ten minste de volgende elementen:
1.
Een algemene beschrijving van het AI-model voor algemene doeleinden, met daarin:
a)
de taken die het model moet uitvoeren en het type en de aard van AI-systemen waarin het kan worden geïntegreerd;
b)
de „acceptable use policies” die van toepassing zijn;
c)
de releasedatum en de wijze van verspreiding;
d)
hoe het model interageert of kan worden gebruikt om te interageren met hardware of software die geen deel uitmaakt van het model zelf, indien van toepassing;
e)
de versies van relevante software met betrekking tot het gebruik van het AI-model voor algemene doeleinden, indien van toepassing;
f)
de architectuur en het aantal parameters;
```

### eu-ai-act-regulation-2024-1689 p-79d56bc0bc0cb184b8fa71f4 (context by lk-9336c0d9-fcfd-4f71-8ea8-73ad0c73d090)

```text
g)
de modaliteit (bv. tekst, afbeelding) en het formaat van de input en output;
h)
de licentie voor het model.
2.
Een beschrijving van de elementen van het model en van het proces voor de ontwikkeling ervan, waaronder:
a)
de technische middelen (bv. gebruiksinstructies, infrastructuur, instrumenten) die nodig zijn voor de integratie van het AI-model voor algemene doeleinden in AI-systemen;
b)
de modaliteit (bv. tekst, afbeelding enz.) en het formaat van de input en output en de maximale omvang ervan (bv. lengte van het contextvenster enz.);
c)
informatie over de data die worden gebruikt voor training, tests en validatie, indien van toepassing, met inbegrip van het type en de herkomst van de data en curatiemethoden.
BIJLAGE XIII
In artikel 51 bedoelde criteria voor de aanwijzing van AI-modellen voor algemene doeleinden met een systeemrisico
Om te bepalen of een AI-model voor algemene doeleinden capaciteiten of een impact heeft die vergelijkbaar zijn met die welke zijn vermeld in artikel 51, lid 1, punt a), houdt de Commissie rekening met de volgende criteria:
a)
het aantal parameters van het model;
b)
de kwaliteit of omvang van de dataset, bijvoorbeeld gemeten aan de hand van tokens;
c)
```

### eu-ai-act-regulation-2024-1689 p-8ade8fdacc0fb4afd90b02e4 (context by lk-9336c0d9-fcfd-4f71-8ea8-73ad0c73d090)

```text
Artikel 52
Procedure
1.
Indien een AI-model voor algemene doeleinden voldoet aan de in artikel 51, lid 1, punt a), bedoelde voorwaarde, stelt de betrokken aanbieder de Commissie daarvan onverwijld in kennis, doch in ieder geval binnen twee weken nadat aan die eis is voldaan of nadat bekend is geworden dat aan die eis zal worden voldaan. Die kennisgeving bevat de informatie die nodig is om aan te tonen dat aan de desbetreffende eis is voldaan. Als de Commissie kennis krijgt van een AI-model voor algemene doeleinden dat systeemrisico’s vertoont waarvan zij niet in kennis is gesteld, kan zij besluiten dit model aan te wijzen als een model met een systeemrisico.
2.
De aanbieder van een AI-model voor algemene doeleinden dat voldoet aan de in artikel 51, lid 1, punt a), bedoelde voorwaarden, kan bij zijn kennisgeving voldoende onderbouwde argumenten aanvoeren om aan te tonen dat het AI-model voor algemene doeleinden, hoewel het voldoet aan die eis, bij wijze van uitzondering, vanwege zijn specifieke kenmerken geen systeemrisico’s vertoont en derhalve niet zou mogen worden geclassificeerd als een AI-model voor algemene doeleinden met een systeemrisico.
3.
Indien de Commissie concludeert dat de uit hoofde van lid 2 aangevoerde argumenten niet voldoende onderbouwd zijn en de desbetreffende aanbieder niet kan aantonen dat het AI-model voor algemene doeleinden vanwege zijn specifieke kenmerken geen systeemrisico’s vertoont, verwerpt zij deze argumenten en wordt het AI-model voor algemene doeleinden beschouwd als een AI-model voor algemene doeleinden met een systeemrisico.
4.
De Commissie kan ambtshalve of na een gekwalificeerde waarschuwing van het wetenschappelijk panel op grond van artikel 90, lid 1, punt a), op basis van de in bijlage XIII vastgestelde criteria een AI-model voor algemene doeleinden aanwijzen als een AI-model dat systeemrisico’s vertoont.
De Commissie is bevoegd overeenkomstig artikel 97 gedelegeerde handelingen vast te stellen om bijlage XIII te wijzigen door de in die bijlage beschreven criteria te specificeren en te actualiseren.
5.
Als een aanbieder wiens model op grond van lid 4 is aangewezen als AI-model voor algemene doeleinden met een systeemrisico een met redenen omkleed verzoek indient, neemt de Commissie dit in overweging en kan zij besluiten om opnieuw te beoordelen of het AI-model voor algemene doeleinden op basis van de criteria van bijlage XIII nog steeds wordt beschouwd als een AI-model dat systeemrisico’s vertoont. Een dergelijk verzoek moet objectieve, gedetailleerde en nieuwe redenen bevatten die na het aanwijzingsbesluit aan het licht zijn gekomen. Aanbieders kunnen ten vroegste zes maanden na het aanwijzingsbesluit om een herbeoordeling verzoeken. Indien de Commissie na haar herbeoordeling besluit de aanwijzing als AI-model voor algemene doeleinden met een systeemrisico te handhaven, kunnen aanbieders pas na zes maanden na dat besluit opnieuw om een herbeoordeling verzoeken.
6.
De Commissie zorgt ervoor dat er een lijst met AI-modellen voor algemene doeleinden met een systeemrisico wordt gepubliceerd en houdt die lijst actueel, onverminderd de noodzaak om intellectuele-eigendomsrechten en vertrouwelijke bedrijfsinformatie of bedrijfsgeheimen te eerbiedigen en te beschermen overeenkomstig het Unierecht en het nationale recht.
AFDELING 2
Verplichtingen voor aanbieders van AI-modellen voor algemene doeleinden
```

### eu-ai-act-regulation-2024-1689 p-fadc0a40596e164454f75198 (cited by lk-9336c0d9-fcfd-4f71-8ea8-73ad0c73d090)

```text
Artikel 53
Verplichtingen voor aanbieders van AI-modellen voor algemene doeleinden
1.
Aanbieders van AI-modellen voor algemene doeleinden moeten:
a)
de technische documentatie van het model opstellen en up-to-date houden, inclusief het trainings- en testproces en de resultaten van de evaluatie ervan, die ten minste de in bijlage XI vermelde informatie moet bevatten, zodat deze op verzoek aan het AI-bureau en de nationale bevoegde autoriteiten kunnen worden verstrekt;
b)
informatie en documentatie opstellen, up-to-date houden en beschikbaar stellen voor aanbieders van AI-systemen die het AI-model voor algemene doeleinden in hun AI-systemen willen integreren. Onverminderd de noodzaak om intellectuele-eigendomsrechten en vertrouwelijke bedrijfsinformatie of bedrijfsgeheimen overeenkomstig het Unierecht en het nationale recht te eerbiedigen en te beschermen, moet de informatie en documentatie:
i)
aanbieders van AI-systemen inzicht geven in de capaciteiten en beperkingen van het AI-model voor algemene doeleinden en ze in staat te stellen aan hun verplichtingen uit hoofde van deze verordening te voldoen, en
ii)
ten minste de in bijlage XII uiteengezette elementen bevatten;
c)
beleid opstellen ter naleving van het Unierecht inzake auteursrechten en naburige rechten en dan met name ter vaststelling en naleving, onder meer door middel van geavanceerde technologieën, van een op grond van artikel 4, lid 3, van Richtlijn (EU) 2019/790 tot uitdrukking gebracht voorbehoud van rechten.
d)
een voldoende gedetailleerde samenvatting opstellen en openbaar maken over de voor het trainen van het AI-model voor algemene doeleinden gebruikte content, volgens een door het AI-bureau verstrekt sjabloon.
2.
De in lid 1, punten a) en b) genoemde verplichtingen gelden niet voor aanbieders van AI-modellen die worden vrijgegeven in het kader van een vrije en opensource licentie die de raadpleging, het gebruik, de wijziging en distributie van het model mogelijk maakt en waarvan de parameters, met inbegrip van de wegingen, de informatie over de modelarchitectuur en de informatie over het gebruik van het model, openbaar worden gemaakt. Deze uitzondering is niet van toepassing op AI-modellen voor algemene doeleinden met systeemrisico's.
3.
Aanbieders van AI-modellen voor algemene doeleinden werken zo nodig samen met de Commissie en de nationale bevoegde autoriteiten bij de uitoefening van hun bevoegdheden uit hoofde van deze verordening.
```

### eu-ai-act-regulation-2024-1689 p-d8066c5e90d83aa80b5dfa6f (context by lk-9336c0d9-fcfd-4f71-8ea8-73ad0c73d090)

```text
4.
Aanbieders van AI-modellen voor algemene doeleinden kunnen zich baseren op praktijkcodes in de zin van artikel 56 om de naleving van de in lid 1 van dit artikel vastgestelde verplichtingen aan te tonen, totdat er een geharmoniseerde norm is gepubliceerd. Door Europese geharmoniseerde normen na te leven genieten aanbieders een vermoeden van overeenstemming, voor zover die normen die verplichtingen dekken. Aanbieders van AI-modellen voor algemene doeleinden die zich niet aan een goedgekeurde praktijkcode houden of niet voldoen aan een Europese geharmoniseerde norm, tonen alternatieve passende wijzen van naleving aan die door de Commissie moeten worden beoordeeld.
5.
Om de naleving van bijlage XI, en met name punt 2, d) en e), te vergemakkelijken, is de Commissie bevoegd overeenkomstig artikel 97 gedelegeerde handelingen vast te stellen waarin de meet- en berekeningsmethoden worden gespecificeerd zodat de documentatie vergelijkbaar en verifieerbaar wordt.
6.
De Commissie is bevoegd overeenkomstig artikel 97, lid 2, gedelegeerde handelingen vast te stellen om bijlagen XI en XII te wijzigen in het licht van evoluerende technologische ontwikkelingen.
7.
Uit hoofde van dit artikel verkregen informatie of documentatie, met inbegrip van bedrijfsgeheimen, worden verwerkt overeenkomstig de in artikel 78 vastgelegde vertrouwelijkheidsverplichtingen.
```

### eu-ai-act-regulation-2024-1689 p-832a64cb73d3a07d36f3c601 (context by lk-9336c0d9-fcfd-4f71-8ea8-73ad0c73d090)

```text
Artikel 110
Wijziging van Richtlijn (EU) 2020/1828
In bijlage I bij Richtlijn (EU) 2020/1828 van het Europees Parlement en de Raad ( 3 ) wordt het volgende punt toegevoegd:
„68)
Verordening (EU) 2024/1689 van het Europees Parlement en de Raad van 13 juni 2024 tot vaststelling van geharmoniseerde regels betreffende artificiële intelligentie en tot wijziging van de Verordeningen (EG) nr. 300/2008, (EU) nr. 167/2013, (EU) nr. 168/2013, (EU) 2018/858, (EU) 2018/1139 en (EU) 2019/2144 en de Richtlijnen 2014/90/EU, (EU) 2016/797 en (EU) 2020/1828 (verordening artificiële intelligentie) (PB L, 2024/1689, 12.7.2024, ELI: http://data.europa.eu/eli/reg/2024/1689/oj).”.
```

### eu-ai-act-regulation-2024-1689 p-7e5599173ccdfa0a72c39cdf (cited by lk-9336c0d9-fcfd-4f71-8ea8-73ad0c73d090)

```text
Artikel 111
Reeds in de handel gebrachte of in gebruik gestelde AI-systemen
1.
Onverminderd de toepassing van artikel 5 als bedoeld in artikel 113, lid 3, punt a), worden AI-systemen die componenten zijn van de bij de in bijlage X vermelde rechtshandelingen opgezette grootschalige IT-systemen die vóór 2 augustus 2027 in de handel zijn gebracht of in gebruik zijn gesteld, uiterlijk op 31 december 2030 in overeenstemming met deze verordening gebracht.
De in deze verordening vastgelegde eisen worden in aanmerking genomen bij de evaluatie van elk volgens de in bijlage X vermelde rechtshandelingen opgezet grootschalig IT-systeem die moet worden uitgevoerd zoals bepaald in die rechtshandelingen en wanneer die rechtshandelingen worden vervangen of gewijzigd.
▼M1
2.
Onverminderd de toepassing van artikel 5 als bedoeld in artikel 113, derde alinea, punt a), is deze verordening alleen van toepassing op operatoren van AI-systemen met een hoog risico, met uitzondering van de in lid 1 van dit artikel bedoelde systemen, die vóór de in artikel 113 vermelde toepassingsdatum voor hoofdstuk III in de handel zijn gebracht of in gebruik zijn gesteld, indien die systemen vanaf die datum aanzienlijke wijzigingen in hun ontwerp ondergaan. In ieder geval ondernemen de aanbieders en gebruiksverantwoordelijken van AI-systemen met een hoog risico die bedoeld zijn om door overheidsinstanties te worden gebruikt, de nodige stappen om uiterlijk op 2 augustus 2030 aan de eisen en verplichtingen van deze verordening te voldoen.
▼B
3.
Aanbieders van AI-modellen voor algemene doeleinden die vóór 2 augustus 2025 in de handel zijn gebracht, ondernemen de nodige stappen om uiterlijk op 2 augustus 2027 aan de verplichtingen van deze verordening te voldoen.
▼M1
4.
Aanbieders van AI-systemen, met inbegrip van AI-systemen voor algemene doeleinden, die synthetische audio-, beeld-, video- of tekstinhoud genereren en vóór 2 augustus 2026 in de handel zijn gebracht, nemen de nodige stappen om uiterlijk op 2 december 2026 aan artikel 50, lid 2, te voldoen.
▼B
```

### eu-ai-act-regulation-2024-1689 p-d74437c90f0ce84590a81d82 (context by lk-9336c0d9-fcfd-4f71-8ea8-73ad0c73d090)

```text
Artikel 112
Evaluatie en toetsing
1.
De Commissie beoordeelt vanaf de inwerkingtreding van deze verordening en tot het einde van de in artikel 97 vermelde periode van de bevoegdheidsdelegatie eenmaal per jaar of de lijst van bijlage III en de lijst van de verboden AI-praktijken in artikel 5 moeten worden gewijzigd. De Commissie deelt de bevindingen van die beoordeling mee aan het Europees Parlement en de Raad.
2.
Uiterlijk op 2 augustus 2028 en vervolgens om de vier jaar verricht de Commissie een evaluatie en brengt zij verslag uit bij het Europees Parlement en de Raad over het volgende:
a)
de noodzaak om bestaande gebiedsrubrieken uit te breiden of nieuwe gebiedsrubrieken toe te voegen aan bijlage III;
b)
wijzigingen van de lijst van AI-systemen die aanvullende transparantiemaatregelen vereisen krachtens artikel 50;
c)
wijzigingen ter verbetering van de doeltreffendheid van het toezicht- en governancesysteem.
3.
Uiterlijk op 2 augustus 2029 en vervolgens om de vier jaar dient de Commissie bij het Europees Parlement en de Raad een verslag in over de evaluatie en de toetsing van deze verordening. Het verslag bevat een beoordeling van de structuur van de handhaving en de eventuele noodzaak van een Agentschap van de Unie om vastgestelde tekortkomingen op te lossen. Op basis van de bevindingen gaat dat verslag indien passend vergezeld van een voorstel tot wijziging van deze verordening. De verslagen worden openbaar gemaakt.
4.
In de in lid 2 bedoelde verslagen wordt specifieke aandacht besteed aan het volgende:
a)
de status van de financiële, technische en personele middelen van de nationale bevoegde autoriteiten teneinde de hun krachtens deze verordening toegewezen taken doeltreffend uit te voeren;
b)
de stand van zaken wat betreft sancties, met name administratieve geldboeten als bedoeld in artikel 99, lid 1, die door lidstaten zijn toegepast wegens inbreuken op deze verordening;
```

### eu-machinery-regulation-2023-1230 p-bca7cd1444230586cce761ad (context by lk-a9af7694-1e08-4512-a634-45c64167ca34)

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

### eu-machinery-regulation-2023-1230 p-eb6494963134e48457d868aa (cited by lk-a9af7694-1e08-4512-a634-45c64167ca34)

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

### eu-machinery-regulation-2023-1230 p-49d3530850faec79943018a5 (context by lk-a9af7694-1e08-4512-a634-45c64167ca34)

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

### eu-machinery-regulation-2023-1230 p-f0dc3b14c6d2a25cd24c4bb3 (context by lk-a9af7694-1e08-4512-a634-45c64167ca34)

```text
een lichtsignaleringssysteem dat is afgestemd op de voorziene gebruiksomstandigheden; deze laatste eis is niet van toepassing op machines en verwante producten die uitsluitend voor ondergrondse werkzaamheden zijn bestemd en die geen elektriciteit verbruiken;
c)
indien nodig, een aangepaste verbinding tussen de aanhanger en de machine of het verwante product om de signalen te doen werken.
Wanneer bij gebruik van op afstand bestuurde machines of verwante producten onder normale gebruiksomstandigheden personen gevaar lopen op botsingen of beknellingen, moeten deze machines van passende middelen zijn voorzien om hun bewegingen te signaleren of van middelen om personen tegen die risico’s te beschermen. Dit geldt ook voor machines en verwante producten waarvan het gebruik een systematische herhaling van voor- en achteruitbewegingen op één lijn impliceert en wanneer de bestuurder geen rechtstreeks zicht heeft op de zone achter de machine.
Machines en verwante producten moeten zodanig gebouwd zijn dat een ongewilde buitendienststelling van de waarschuwings- en signaleringsinrichtingen onmogelijk is. Als dit met het oog op de veiligheid noodzakelijk is, moeten deze inrichtingen zijn uitgerust met middelen aan de hand waarvan men kan opmaken of alles goed functioneert en die de bediener opmerkzaam maken op elk defect.
Indien de bewegingen van een machine of bijbehorend gereedschap bijzondere gevaren met zich meebrengen, moet op de machine een opschrift zijn aangebracht dat op voldoende afstand leesbaar is voor iemand die de machine nadert en hem of haar in verband met zijn of haar veiligheid verbiedt zich tijdens de werkzaamheden in de nabijheid van de machine te begeven.
3.6.2. Merktekens
1) Machines en verwante producten moeten goed leesbaar en onuitwisbaar de volgende aanduidingen hebben:
a)
het nominale vermogen uitgedrukt in kilowatt (kW);
b)
de massa van de meest gangbare configuratie uitgedrukt in kilogram (kg).
2) Daarnaast moeten machines en verwante producten in voorkomend geval goed leesbaar en onuitwisbaar de volgende aanduidingen hebben:
a)
de voorziene maximale trekkracht op de trekhaak, uitgedrukt in Newton (N);
b)
de voorziene maximale verticale belasting op de trekhaak, uitgedrukt in Newton (N).
3.6.3. Gebruiksaanwijzing
3.6.3.1. Trillingen
In de gebruiksaanwijzing moeten de volgende gegevens worden vermeld betreffende de trillingen, uitgedrukt als versnelling (m/s2), die door de machine of het verwante product worden doorgegeven aan het hand-armstelsel dan wel aan het gehele lichaam:
```

### eu-machinery-regulation-2023-1230 p-f37b26ad2cd5044b3162bb03 (cited by lk-a9af7694-1e08-4512-a634-45c64167ca34)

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

### eu-machinery-regulation-2023-1230 p-d4f513a48512a6b07adf031c (context by lk-ae3f4bad-eccf-412b-b1b4-ecfa5ef39a1c, lk-c7e5a528-07f9-4c06-b382-49ec16aae384)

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

### eu-machinery-regulation-2023-1230 p-43e020f01514d9e143ea46b9 (cited by lk-ae3f4bad-eccf-412b-b1b4-ecfa5ef39a1c, lk-c7e5a528-07f9-4c06-b382-49ec16aae384)

```text
d)
de maximale belasting van de ketting of de kabel bij gebruik. Naargelang van de beoogde toepassingen kan een reeks van waarden worden aangegeven.
4.3.2. Hijs- of hefgereedschappen
Hijs- of hefgereedschappen moeten de volgende informatie dragen:
a)
identificatie van het materiaal wanneer deze informatie nodig is met het oog op het veilige gebruik ervan;
b)
de maximale werklast.
Indien het onmogelijk is deze informatie op de hijs- of hefgereedschappen aan te brengen, moet de in de eerste alinea vermelde informatie worden aangebracht op een etiket of een ander gelijkwaardig middel en stevig aan het gereedschap worden bevestigd.
De informatie moet leesbaar zijn en moet aangebracht worden op een plaats waar zij niet kan verdwijnen als gevolg van slijtage en waar zij geen gevaar vormt voor de sterkte van het gereedschap.
4.3.3. Hijs- of hefmachines of verwante producten
De maximale werklast moet goed zichtbaar op hijs- of hefmachines of verwante producten worden aangegeven. Deze markering moet leesbaar, onuitwisbaar en ongecodeerd zijn.
Als de maximale werklast afhangt van de configuratie van de hijs- of hefmachine of het verwante product, moet elke bedieningspost zijn voorzien van een plaatje dat bij voorkeur in tabelvorm of schematisch de toegestane werklast voor elke configuratie vermeldt.
Op machines of verwante producten die uitsluitend zijn bedoeld voor het hijsen of heffen van goederen en die zijn uitgerust met een drager die toegankelijk is voor personen, moet duidelijk en onuitwisbaar vermeld staan dat het heffen van personen verboden is. Deze vermelding moet duidelijk zichtbaar zijn op iedere plaats waar toegang mogelijk is.
4.4. Gebruiksaanwijzing
4.4.1. Hijs- of hefgereedschappen
Ieder hijs- of hefgereedschap of iedere commercieel ondeelbare partij hijs- of hefgereedschappen moet vergezeld gaan van een gebruiksaanwijzing die ten minste de volgende gegevens bevat:
a)
het beoogde gebruik;
b)
```

### eu-machinery-regulation-2023-1230 p-b764e56f1e9ffee04e66bd25 (context by lk-ae3f4bad-eccf-412b-b1b4-ecfa5ef39a1c, lk-c7e5a528-07f9-4c06-b382-49ec16aae384)

```text
de gebruiksgrenzen (met name voor hijs- of hefgereedschappen zoals magnetische of vacuümzuignappen die niet geheel aan punt 4.1.2.6, e), voldoen);
c)
aanwijzingen voor het monteren, het gebruik en het onderhoud;
d)
de gebruikte statischetestcoëfficiënt.
4.4.2. Hijs- of hefmachines of verwante producten
Bij hijs- of hefmachines of verwante producten moet een gebruiksaanwijzing met de volgende gegevens zijn gevoegd:
a)
de technische kenmerken van de hijs- of hefmachine of het verwante product, met name:
i)
de maximale werklast en zo nodig een kopie van het plaatje of de tabel met de werklasten als omschreven in punt 4.3.3, tweede alinea;
ii)
de op steun- en bevestigingspunten uitgeoefende krachten en, in voorkomend geval, de kenmerken van de banen;
iii)
zo nodig een omschrijving van de ballast en de manieren om deze aan te brengen;
b)
de inhoud van het onderhoudsboekje voor de hijs- of hefmachine, indien dit niet met de hijs- of hefmachine wordt meegeleverd;
c)
de werkwijze die moet worden gevolgd, met name indien het rechtstreekse zicht dat de bediener op de last heeft, niet toereikend is;
d)
```

### eu-machinery-regulation-2023-1230 p-4023a7a952d2b92b682aefce (context by lk-af60123b-2e5b-45d0-81d1-e53d07ad9f82)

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

### eu-machinery-regulation-2023-1230 p-974808e79cb20f74b05ec169 (cited by lk-af60123b-2e5b-45d0-81d1-e53d07ad9f82)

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

### eu-machinery-regulation-2023-1230 p-24c709e37d5afc75239b913d (context by lk-af60123b-2e5b-45d0-81d1-e53d07ad9f82)

```text
Evaluatieverslag
De aangemelde instantie moet een evaluatieverslag opstellen over de overeenkomstig punt 4 verrichte activiteiten en de resultaten daarvan. Onverminderd haar verplichtingen jegens de aanmeldende autoriteiten, mag de aangemelde instantie de inhoud van dat verslag uitsluitend met instemming van de fabrikant geheel of gedeeltelijk openbaar maken.
6.
Certificaat van EU-typeonderzoek
6.1. Indien het type voldoet aan de toepasselijke essentiële gezondheids- en veiligheidseisen, moet de aangemelde instantie de fabrikant een certificaat van EU-typeonderzoek verstrekken.
De geldigheidsduur van een nieuw certificaat en, in voorkomend geval, van een verlengd certificaat, mag niet meer dan vijf jaar bedragen.
6.2. In het certificaat van EU-typeonderzoek moeten ten minste de volgende gegevens worden opgenomen:
a)
naam, adres en identificatienummer van de aangemelde instantie;
b)
naam en adres van de fabrikant en, indien de aanvraag door de gemachtigde van de fabrikant wordt ingediend, naam en adres van de gemachtigde;
c)
identificatie van de machine of het verwante product waarop het certificaat betrekking heeft (typenummer);
d)
een verklaring dat het type machine of verwant product voldoet aan de toepasselijke essentiële gezondheids- en veiligheidseisen;
e)
als de geharmoniseerde normen of de door de Commissie overeenkomstig artikel 20, lid 3, vastgestelde gemeenschappelijke specificaties volledig of gedeeltelijk zijn toegepast, de referenties van die normen of gemeenschappelijke specificaties of delen daarvan;
f)
als andere technische specificaties zijn toegepast, de referenties van die technische specificaties;
g)
```

### eu-machinery-regulation-2023-1230 p-e9733704d0f33a86c6bef379 (context by lk-af60123b-2e5b-45d0-81d1-e53d07ad9f82)

```text
a)
zijn of haar naam en adres en de gegevens ter identificatie van het betrokken certificaat van EU-typeonderzoek;
b)
de bevestiging dat er geen wijzigingen zijn aangebracht aan het goedgekeurde type bedoeld in punt 7.2, met inbegrip van materialen, onderdelen en subassemblages, noch aan de relevante geharmoniseerde normen of de door de Commissie overeenkomstig artikel 20, lid 3, vastgestelde gemeenschappelijke specificaties of andere toegepaste technische specificaties;
c)
de bevestiging dat er geen verandering is geweest in de stand van de techniek bedoeld in punt 7.3; en
d)
indien nog niet verstrekt, kopieën van de huidige producttekeningen en -foto’s, de productmarkering en informatie.
Als de aangemelde instantie heeft bevestigd dat er geen wijziging is aangebracht aan het goedgekeurde type bedoeld in punt 7.2, en dat zich geen verandering heeft voorgedaan in de stand van de techniek bedoeld in punt 7.3, moet de vereenvoudigde evaluatieprocedure worden toegepast en worden de onderzoeken en tests bedoeld in punt 7.5 niet uitgevoerd. In dat geval moet de aangemelde instantie het certificaat van EU-typeonderzoek verlengen.
De kosten die aan de verlenging verbonden zijn, moeten in verhouding staan tot de administratieve lasten die de vereenvoudigde procedure met zich meebrengt.
Indien de aangemelde instantie oordeelt dat zich een verandering in de stand van de techniek bedoeld in punt 7.3 heeft voorgedaan, moet de procedure van punt 7.5 van toepassing zijn.
7.7. Indien de aangemelde instantie naar aanleiding van de evaluatie tot de conclusie komt dat het certificaat van EU-typeonderzoek niet langer geldig is, moet de instantie het certificaat intrekken en moet de fabrikant het in de handel brengen van de machine of het verwante product in kwestie stoppen.
8.
Elke aangemelde instantie moet de autoriteit die haar heeft aangemeld, op de hoogte brengen van de door haar afgegeven of ingetrokken certificaten van EU-typeonderzoek en/of aanvullingen daarop, en moet de autoriteit die haar heeft aangemeld, op gezette tijden of op verzoek een lijst verstrekken van geweigerde, geschorste of anderszins beperkte certificaten en/of aanvullingen daarop.
Elke aangemelde instantie moet de andere aangemelde instanties op de hoogte brengen van de door haar geweigerde, ingetrokken, geschorste of anderszins beperkte certificaten van EU-typeonderzoek en/of aanvullingen daarop alsmede, op verzoek, van de door haar verstrekte certificaten van EU-typeonderzoek en/of aanvullingen daarop.
De Commissie, de lidstaten en de andere aangemelde instanties kunnen op verzoek een kopie van de certificaten van EU-typeonderzoek en aanvullingen daarop ontvangen. De Commissie en de lidstaten kunnen op verzoek een kopie van de technische documentatie en de resultaten van het door de aangemelde instantie verrichte onderzoek ontvangen.
De aangemelde instantie moet een kopie van het certificaat van EU-typeonderzoek, de bijlagen en aanvullingen, alsook het technisch dossier, met inbegrip van de door de fabrikant overgelegde documentatie, bewaren voor een periode van vijf jaar na het einde van de geldigheidsduur van dat certificaat.
9.
De fabrikant houdt tot ten minste tien jaar na het in de handel brengen of in bedrijf stellen van de machine of het verwante product een kopie van het certificaat van EU-typeonderzoek, de bijlagen en aanvullingen, samen met de technische documentatie, ter beschikking van de nationale autoriteiten.
10.
```

### eu-machinery-regulation-2023-1230 p-884d0621335bbbbec8db80b3 (cited by lk-af60123b-2e5b-45d0-81d1-e53d07ad9f82, lk-c637ace0-f08f-4f39-96f8-15e11cc4f63d)

```text
De gemachtigde van de fabrikant kan de in punt 3 bedoelde aanvraag indienen en de in de punten 7.2, 7.4 en 9 vermelde verplichtingen vervullen, op voorwaarde dat deze in het mandaat worden gespecificeerd.
BIJLAGE VIII
CONFORMITEIT MET HET TYPE OP BASIS VAN INTERNE PRODUCTIECONTROLE
(Module C)
1.
Met “conformiteit met het type op basis van interne productiecontrole” wordt het gedeelte van een conformiteitsbeoordelingsprocedure bedoeld waarin de fabrikant de verplichtingen van de punten 2 en 3 nakomt en op geheel eigen verantwoording garandeert en verklaart dat de betrokken machine of het verwante product conform is met het type als beschreven in het certificaat van EU-typeonderzoek en voldoet aan de toepasselijke eisen van deze verordening.
2.
Fabricage
De fabrikant moet alle nodige maatregelen nemen om ervoor te zorgen dat het fabricage- en controleproces waarborgt dat de vervaardigde machine of het verwante product conform is met het type als beschreven in het certificaat van EU-typeonderzoek en met de toepasselijke eisen van deze verordening.
3.
CE-markering en EU-conformiteitsverklaring
3.1. De fabrikant moet de CE-markering aanbrengen op elke machine die of elk verwant product dat conform is met het type als beschreven in het certificaat van EU-typeonderzoek en voldoet aan de toepasselijke eisen van deze verordening.
3.2. De fabrikant moet voor een model van machine of verwant product een EU-conformiteitsverklaring opstellen en deze verklaring tot tien jaar na het in de handel brengen of in bedrijf stellen van de machine of het verwante product ter beschikking van de nationale autoriteiten houden. In de EU-conformiteitsverklaring moet worden aangegeven op welke machine of welk verwant product de verklaring betrekking heeft.
Een kopie van de EU-conformiteitsverklaring moet aan de bevoegde autoriteiten worden verstrekt indien zij daarom verzoeken.
4.
Gemachtigde
De in punt 3 vervatte verplichtingen van de fabrikant kunnen namens en onder de verantwoordelijkheid van de fabrikant worden vervuld door de gemachtigde van de fabrikant, op voorwaarde dat deze in het mandaat gespecificeerd zijn.
BIJLAGE IX
CONFORMITEIT OP BASIS VAN VOLLEDIGE KWALITEITSBORGING
(Module H)
```

### eu-machinery-regulation-2023-1230 p-3e83bd70844cf17bdb683702 (cited by lk-af60123b-2e5b-45d0-81d1-e53d07ad9f82, lk-c637ace0-f08f-4f39-96f8-15e11cc4f63d)

```text
1.
Met “conformiteit op basis van volledige kwaliteitsborging” wordt de conformiteitsbeoordelingsprocedure bedoeld waarbij de fabrikant de verplichtingen in de punten 2 en 5 nakomt en op geheel eigen verantwoording garandeert en verklaart dat de betrokken machine of het verwante product aan de toepasselijke eisen van deze verordening voldoet.
2.
Fabricage
De fabrikant moet op het ontwerp, het vervaardigen, de eindproductcontrole en de test van de betrokken machine of het verwante product een goedgekeurd kwaliteitssysteem als bedoeld in punt 3 toepassen, waarop overeenkomstig punt 4 toezicht wordt uitgeoefend.
3.
Kwaliteitssysteem
3.1. De fabrikant moet voor de betrokken machine of het verwante product bij een aangemelde instantie van zijn of haar keuze een aanvraag tot beoordeling van zijn of haar kwaliteitssysteem indienen.
De aanvraag moet het volgende omvatten:
a)
naam en adres van de fabrikant en, indien de aanvraag door de gemachtigde van de fabrikant wordt ingediend, naam en adres van de gemachtigde;
b)
de technische documentatie als omschreven in bijlage IV, deel A, punten a) tot en met g), i) tot en met k), m) en o), voor één model van elke categorie te vervaardigen machines of verwante producten.
c)
de documentatie over het kwaliteitssysteem; en
d)
een schriftelijke verklaring dat er geen gelijkluidende aanvraag bij een andere aangemelde instantie is ingediend.
3.2. Het kwaliteitssysteem moet waarborgen dat de machines of verwante producten in overeenstemming zijn met de toepasselijke eisen van deze verordening.
Alle door de fabrikant vastgestelde gegevens, eisen en bepalingen moeten systematisch en geordend worden gebundeld in een document met schriftelijk vastgelegde beleidsmaatregelen, procedures en instructies. Aan de hand van deze documentatie van het kwaliteitssysteem moeten de kwaliteitsprogramma’s, -plannen, -handboeken en -dossiers eenduidig kunnen worden geïnterpreteerd.
De documentatie moet met name een behoorlijke beschrijving bevatten van:
```

### eu-machinery-regulation-2023-1230 p-92a77505c3bca1aef3ad2568 (context by lk-b053b809-2a6f-4dcf-aa02-bd378d96d3c7)

```text
1.5.9. Trillingen
Machines en verwante producten moeten zodanig zijn ontworpen en gebouwd dat risico’s die voortvloeien uit door de machines of verwante producten veroorzaakte trillingen tot een minimum worden beperkt, rekening houdend met de technologische vooruitgang en de beschikbaarheid van middelen waarmee de trillingen kunnen worden verminderd, in het bijzonder bij de bron.
Voor de beoordeling van de waarde van de geproduceerde trillingen kan worden uitgegaan van vergelijkbare emissiegegevens voor soortgelijke machines en verwante producten.
1.5.10. Straling
De ongewenste emissie van straling van machines en verwante producten moet worden geëlimineerd of beperkt tot een niveau dat geen schadelijke gevolgen heeft voor personen.
De emissie van functionele ioniserende straling moet worden beperkt tot het laagste niveau dat toereikend is voor de goede werking van machines en verwante producten tijdens de installatie, de werking en de reiniging ervan. In geval van risico’s moeten de nodige beschermingsmaatregelen worden genomen.
De emissie van functionele niet-ioniserende straling die tijdens de installatie, werking of reiniging vrijkomt, moet worden beperkt tot een niveau dat geen schadelijke gevolgen heeft voor personen.
1.5.11. Uitwendige straling
Machines en verwante producten moeten zodanig zijn ontworpen en gebouwd dat uitwendige straling de werking ervan niet kan verstoren.
1.5.12. Laserstraling
Bij gebruik van laserapparatuur moeten de volgende voorschriften in acht worden genomen:
a)
laserapparatuur op machines en verwante producten moet zodanig zijn ontworpen en gebouwd dat geen onopzettelijke straling kan vrijkomen;
b)
laserapparatuur op machines en verwante producten moet zodanig zijn beveiligd dat noch nuttige straling, noch straling door reflectie of diffusie, noch secundaire straling schade aan de gezondheid toebrengt;
c)
optische apparatuur voor de waarneming of afstelling van laserapparatuur op machines en verwante producten moet van dien aard zijn dat de vrijkomende laserstraling geen risico voor de gezondheid oplevert.
1.5.13. Uitstoot van gevaarlijke materialen en stoffen
Machines en verwante producten moeten zodanig zijn ontworpen en gebouwd dat het risico op inademing, inslikken en contact met de huid, ogen en slijmvliezen van en doordringing van de huid door de gevaarlijke materialen en stoffen die zij produceren, wordt vermeden.
Indien dergelijke gevaren niet kunnen worden geëlimineerd, moeten machines en verwante producten zijn uitgerust met voorzieningen om gevaarlijke materialen en stoffen op te vangen, af te vangen, af te zuigen, neer te slaan door waterverneveling, te filteren of met een andere, even doeltreffende methode te behandelen.
```

### eu-machinery-regulation-2023-1230 p-946f9927cb84d95cde968eca (cited by lk-b053b809-2a6f-4dcf-aa02-bd378d96d3c7)

```text
Wanneer het werkproces niet in een volledig afgesloten ruimte plaatsvindt tijdens de normale werking van de machines en verwante producten, moeten de opvang-, afvang-, filtratie- of scheidings- en afzuigvoorzieningen zich op de plaats bevinden waar zij een zo groot mogelijk effect sorteren.
1.5.14. Risico om in een machine opgesloten te raken
Machines en verwante producten moeten zijn ontworpen, gebouwd of uitgerust met een voorziening die voorkomt dat personen erin opgesloten kunnen raken of moeten, indien dit niet kan worden voorkomen, zijn voorzien van een middel waarmee om hulp kan worden gevraagd.
1.5.15. Risico op uitglijden, struikelen of vallen
Delen van machines en verwante producten waaromtrent personen zich geregeld verplaatsen of waar zij geregeld staan, moeten zodanig zijn ontworpen en gebouwd dat personen niet kunnen uitglijden op, struikelen over of vallen op of van deze delen.
Deze delen moeten in voorkomend geval zijn voorzien van vaste handgrepen die gebruikers in staat stellen hun stabiliteit te behouden.
1.5.16. Blikseminslag
Machines en verwante producten die, wanneer zij gebruikt worden, tegen blikseminslag moeten worden beschermd, moeten voorzien zijn van een systeem om de opgevangen elektrische lading naar de aarde te geleiden.
1.6. Onderhoud
1.6.1. Onderhoud van machines en verwante producten
De afstel- en onderhoudspunten moeten zich buiten de gevarenzones bevinden. Machines en verwante producten moeten kunnen worden afgesteld, onderhouden, gerepareerd en gereinigd en moeten een onderhoudsbeurt kunnen krijgen wanneer zij tot stilstand zijn gekomen.
Indien om technische redenen niet aan een of meer van de bovenstaande voorwaarden kan worden voldaan, moeten maatregelen worden genomen om ervoor te zorgen dat deze verrichtingen veilig kunnen worden uitgevoerd (zie punt 1.2.5).
Op geautomatiseerde machines en, waar nodig, op andere machines of verwante producten moet diagnostische foutopsporingsapparatuur kunnen worden aangesloten.
Onderdelen van geautomatiseerde machines of verwante producten die regelmatig moeten worden vervangen, moeten gemakkelijk en veilig kunnen worden verwijderd en vervangen. Deze onderdelen moeten zodanig bereikbaar zijn dat de desbetreffende taken met de benodigde technische middelen en volgens een gespecificeerde werkwijze kunnen worden uitgevoerd.
1.6.2. Toegang tot bedienersposten en plaatsen waar onderhoudsbeurten worden verricht
Machines en verwante producten moeten zodanig zijn ontworpen en gebouwd dat alle plaatsen waar tijdens de werking, de afstelling, het onderhoud en de reiniging ervan handelingen moeten worden verricht, veilig kunnen worden bereikt.
In het geval van machines en verwante producten die betreden moeten worden om te worden bediend, afgesteld, onderhouden of gereinigd, moet de toegang groot genoeg en geschikt zijn voor het gebruik van reddingsmiddelen met het oog op de verlening van noodhulp aan personen.
1.6.3. Onderbreking van de energietoevoer
Machines en verwante producten moeten voorzien zijn van inrichtingen waarmee de energietoevoer uit alle energiebronnen kan worden onderbroken. Deze inrichtingen moeten duidelijk te herkennen zijn. Zij moeten kunnen worden vergrendeld indien het opnieuw aansluiten van de machines of verwante producten personen in gevaar zou kunnen brengen. Deze inrichtingen moeten ook kunnen worden vergrendeld indien de bediener niet vanaf alle bereikbare plaatsen kan nagaan of de energietoevoer nog altijd onderbroken is.
Bij machines en verwante producten die met behulp van een stekker van elektriciteit kunnen worden voorzien, volstaat het de stekker te verwijderen, mits de bediener vanaf alle bereikbare plaatsen kan nagaan of de stekker nog altijd verwijderd is.
```

### eu-machinery-regulation-2023-1230 p-35b3a89282b7c75593232f15 (cited by lk-b053b809-2a6f-4dcf-aa02-bd378d96d3c7)

```text
Nadat de energietoevoer is onderbroken, moet de in de stroomkringen van de machine of het verwante product resterende of opgeslagen energie kunnen worden afgevoerd zonder dat daarbij risico voor personen ontstaat.
In afwijking van het voorschrift dat in bovenstaande alinea’s is neergelegd, mogen bepaalde stroomkringen aangesloten blijven op hun energiebron, bijvoorbeeld om bepaalde onderdelen op hun plaats te houden, bepaalde informatie te behouden of inwendige gedeelten te verlichten. In dit geval moeten speciale maatregelen worden getroffen om de veiligheid van de bediener te waarborgen.
1.6.4. Ingreep door de bediener
Machines en verwante producten moeten zodanig zijn ontworpen, gebouwd en uitgerust dat de bediener slechts in beperkte mate hoeft in te grijpen. Wanneer de bediener toch moet ingrijpen, moet de ingreep gemakkelijk en veilig kunnen verlopen.
1.6.5. Reiniging van inwendige delen
Machines en verwante producten moeten zodanig zijn ontworpen en gebouwd dat de inwendige delen ervan die voorheen gevaarlijke stoffen of mengsels bevatten, kunnen worden gereinigd zonder dat de inwendige delen betreden hoeven te worden; eventuele blokkering moet ook van buitenaf kunnen worden verholpen. Indien het betreden van de inwendige delen onvermijdelijk is, moeten de machines en verwante producten zodanig zijn ontworpen en gebouwd dat zij op een veilige manier kunnen worden gereinigd.
1.7. Informatie
1.7.1. Informatie en waarschuwingen op machines en verwante producten
Informatie en waarschuwingen op machines en verwante producten moeten bij voorkeur worden verstrekt in de vorm van gemakkelijk te begrijpen symbolen of pictogrammen.
Schriftelijke of verbale informatie en waarschuwingen moeten worden gesteld in een taal die de gebruikers gemakkelijk verstaan, zoals bepaald door de betrokken lidstaat.
1.7.1.1. Informatie en informatiesystemen
De informatie die nodig is voor de bediening van machines en verwante producten, moet in een ondubbelzinnige en gemakkelijk te begrijpen vorm worden verstrekt. Deze informatie mag niet zo uitgebreid zijn dat te hoge eisen aan de bediener worden gesteld.
Beeldschermen en andere interactieve middelen die bestemd zijn voor communicatie tussen de bediener en de machine of het verwante product, moeten gemakkelijk te begrijpen en te gebruiken zijn.
1.7.1.2. Waarschuwingssystemen
Indien de gezondheid of veiligheid van personen in gevaar kan komen als gevolg van de gebrekkige werking van machines of verwante producten die zonder toezicht werken, moeten die machines en verwante producten zijn uitgerust met een inrichting die een passend geluids- of lichtsignaal afgeeft.
Indien machines of verwante producten zijn uitgerust met een waarschuwingssysteem, moeten de signalen die daardoor worden afgegeven ondubbelzinnig zijn en gemakkelijk kunnen worden opgemerkt. De bediener moet te allen tijde kunnen nagaan of deze waarschuwingssystemen naar behoren functioneren.
De voorschriften van de specifieke rechtshandelingen van de Unie inzake kleuren en veiligheidssignalen moeten in acht worden genomen.
1.7.2. Waarschuwing voor restrisico’s
Indien er ondanks de maatregelen die eigen zijn aan een veilig ontwerp en de genomen en aanvullende beschermingsmaatregelen risico’s blijven bestaan, moet in de nodige waarschuwingen en waarschuwingssystemen worden voorzien.
1.7.3. Markeringen op machines en verwante producten
```

### eu-machinery-regulation-2023-1230 p-fc0343e1d78d56eeb3976817 (context by lk-b053b809-2a6f-4dcf-aa02-bd378d96d3c7)

```text
In aanvulling op de in de artikelen 10 en 24 vastgestelde markeringseisen moeten op machines en verwante producten zichtbare, duidelijk leesbare en onuitwisbare markeringen worden aangebracht.
Machines en verwante producten die onder de hoofdstukken 2 tot en met 6 van deze bijlage vallen, moeten ook overeenkomstig de in die hoofdstukken vastgestelde aanvullende eisen worden gemarkeerd.
Indien een machine of verwant product is ontworpen en gebouwd om gebruikt te worden in een omgeving met ontploffingsgevaar, moet dit eveneens worden vermeld.
Op machines en verwante producten moet bovendien volledige informatie worden vermeld over het type machine of verwant product, alsook essentiële informatie voor het veilige gebruik ervan. Deze informatie is onderworpen aan de in punt 1.7.1 opgenomen eisen.
Indien tijdens het gebruik van een machine of verwant product een onderdeel moet worden verplaatst met behulp van hijs- of hefwerktuigen, moet de massa van dit onderdeel leesbaar, onuitwisbaar en ondubbelzinnig worden aangegeven.
1.7.4. Gebruiksaanwijzing
In aanvulling op de in artikel 10, lid 7, vastgestelde verplichtingen moet een gebruiksaanwijzing worden opgesteld, zoals hieronder uiteengezet.
In afwijking van artikel 10, lid 7, hoeven onderhoudsinstructies die bestemd zijn voor gespecialiseerd personeel dat voor de fabrikant of de gemachtigde van de fabrikant werkt, slechts in één van de door dat personeel begrepen officiële talen van de Unie te worden verstrekt.
1.7.4.1. Algemene beginselen voor de opstelling van de gebruiksaanwijzing
a)
In de inhoud van de gebruiksaanwijzing mag niet alleen worden uitgegaan van het beoogde gebruik van machines en verwante producten, maar moet tevens rekening worden gehouden met elk redelijkerwijs voorzienbaar verkeerd gebruik daarvan.
b)
Indien machines of verwante producten bestemd zijn voor gebruik door niet-professionele bedieners, moet bij de formulering en presentatie van de gebruiksaanwijzing rekening worden gehouden met het algemene opleidingsniveau en inzicht dat redelijkerwijs van deze bedieners kan worden verwacht.
1.7.4.2. Inhoud van de gebruiksaanwijzing
1. De gebruiksaanwijzing moet, indien van toepassing, ten minste de volgende informatie bevatten:
a)
de firmanaam en het volledige adres van de fabrikant en, indien van toepassing, de gemachtigde van de fabrikant;
b)
de typeaanduiding van de machine of het verwante product als aangegeven op de machine of het verwante product zelf, met uitzondering van het serienummer (zie punt 1.7.3);
c)
```

### eu-machinery-regulation-2023-1230 p-3248d79f6f4f2145d3f103c4 (context by lk-c637ace0-f08f-4f39-96f8-15e11cc4f63d)

```text
a)
de kwaliteitsdoelstellingen, het organisatieschema en de verantwoordelijkheden en bevoegdheden van de bedrijfsleiding met betrekking tot ontwerp- en productkwaliteit;
b)
de specificaties van het technisch ontwerp, met inbegrip van normen, die worden toegepast en, indien de relevante geharmoniseerde normen of de door de Commissie overeenkomstig artikel 20, lid 3, vastgestelde gemeenschappelijke specificaties niet volledig worden toegepast, de middelen, inclusief andere technische specificaties waarmee wordt gewaarborgd dat aan de essentiële gezondheids- en veiligheidseisen van deze verordening die op de machine of het verwante product van toepassing zijn, wordt voldaan;
c)
de controle- en keuringstechnieken voor het ontwerp, de procedés en systematische maatregelen die zullen worden toegepast bij het ontwerpen van de machine of het verwante product;
d)
de daarbij gebruikte fabricage-, kwaliteitsbeheersings- en kwaliteitsborgingstechnieken en -procedés, alsmede de in dat verband systematisch toe te passen maatregelen;
e)
de onderzoeken en tests die vóór, tijdens en na het vervaardigen worden verricht en de frequentie waarmee dat zal gebeuren;
f)
de kwaliteitsdossiers, zoals inspectieverslagen, test- en ijkgegevens, rapporten betreffende de kwalificatie van het betrokken personeel enz.;
g)
de middelen om toezicht te houden op het bereiken van de vereiste ontwerp- en productkwaliteit en de doeltreffende werking van het kwaliteitssysteem.
3.3. De aangemelde instantie moet het kwaliteitssysteem beoordelen om te controleren of het aan de in punt 3.2 bedoelde eisen voldoet.
Zij moet veronderstellen dat aan deze eisen wordt voldaan indien de elementen van het kwaliteitssysteem voldoen aan de desbetreffende specificaties van de relevante geharmoniseerde norm.
Het auditteam moet ervaring hebben met kwaliteitsmanagementsystemen; bovendien moet ten minste één lid van het team ervaring hebben met beoordelingen op het gebied van de betrokken machine of het verwante product en de betrokken technologie en op de hoogte zijn van de essentiële gezondheids- en veiligheidseisen in bijlage III. De audit moet een inspectiebezoek aan de fabrikant omvatten. Het auditteam moet de in punt 3.1, b), bedoelde technische documentatie evalueren om te controleren of de fabrikant zich bewust is van de toepasselijke essentiële gezondheids- en veiligheidseisen in bijlage III en het vereiste onderzoek kan verrichten om te waarborgen dat de machine of het verwante product aan die eisen voldoet.
De fabrikant of de gemachtigde van de fabrikant moet van de beslissing in kennis worden gesteld.
In deze kennisgeving moeten de conclusies van de audit worden opgenomen, evenals de met redenen omklede beoordelingsbeslissing.
3.4. De fabrikant moet zich ertoe verbinden de verplichtingen die voortvloeien uit het goedgekeurde kwaliteitssysteem na te komen en ervoor te zorgen dat het systeem passend en doeltreffend blijft.
```

### eu-machinery-regulation-2023-1230 p-5784f793e5a2863ad21b4ec6 (context by lk-c637ace0-f08f-4f39-96f8-15e11cc4f63d)

```text
3.5. De fabrikant moet de aangemelde instantie die het kwaliteitssysteem heeft goedgekeurd op de hoogte brengen van elke voorgenomen wijziging van het kwaliteitssysteem.
De aangemelde instantie moet de voorgestelde wijzigingen beoordelen en beslissen of het gewijzigde kwaliteitssysteem blijft voldoen aan de in punt 3.2 bedoelde eisen dan wel of een nieuwe beoordeling noodzakelijk is.
Zij moet de fabrikant van haar besluit in kennis stellen. De kennisgeving moet de conclusies van het onderzoek en het met redenen omklede evaluatiebesluit bevatten.
4.
Toezicht onder de verantwoordelijkheid van de aangemelde instantie
4.1. Het toezicht heeft tot doel ervoor te zorgen dat de fabrikant naar behoren voldoet aan de verplichtingen die voortvloeien uit het goedgekeurde kwaliteitssysteem.
4.2. De fabrikant moet de aangemelde instantie voor beoordelingsdoeleinden toegang verlenen tot de ontwerp-, fabricage-, inspectie-, test- en opslagruimten en haar alle nodige informatie verstrekken, met name:
a)
de documentatie over het kwaliteitssysteem;
b)
de kwaliteitsdossiers als bedoeld in het deel van het kwaliteitssysteem dat betrekking heeft op het ontwerp, zoals resultaten van analyses, berekeningen, tests enz.;
c)
de kwaliteitsdossiers als bedoeld in het deel van het kwaliteitssysteem dat betrekking heeft op de vervaardiging, zoals inspectieverslagen, test- en kalibratiegegevens, rapporten betreffende de kwalificaties van het betrokken personeel enz.
4.3. De aangemelde instantie moet periodieke audits verrichten om te controleren of de fabrikant het kwaliteitssysteem onderhoudt en toepast, en de fabrikant een auditverslag verstrekken.
4.4. De aangemelde instantie kan bovendien onaangekondigde bezoeken aan de fabrikant brengen. Bij die bezoeken kan de aangemelde instantie zo nodig producttests verrichten of laten verrichten om te controleren of het kwaliteitssysteem goed functioneert. Zij moet de fabrikant een verslag van het bezoek en, indien tests zijn verricht, een testverslag verstrekken.
5.
CE-markering en EU-conformiteitsverklaring
5.1. De fabrikant moet overeenkomstig deze verordening de vereiste CE-markering en, onder verantwoordelijkheid van de in punt 3.1 bedoelde aangemelde instantie, het identificatienummer van die instantie aanbrengen op elk afzonderlijk product dat aan de toepasselijke eisen van deze verordening voldoet.
5.2. De fabrikant moet voor elk model van machine of verwant product een schriftelijke EU-conformiteitsverklaring opstellen en deze verklaring tot tien jaar na het in de handel brengen of in bedrijf stellen van de machine of het verwante product ter beschikking van de nationale autoriteiten houden. In de EU-conformiteitsverklaring moet worden aangegeven op welk model van machine of verwant product de verklaring betrekking heeft.
Een kopie van de EU-conformiteitsverklaring moet aan de bevoegde autoriteiten worden verstrekt indien zij daarom verzoeken.
```

### eu-machinery-regulation-2023-1230 p-2fea25b6d33a34e80a7239de (cited by lk-c637ace0-f08f-4f39-96f8-15e11cc4f63d)

```text
6.
De fabrikant moet gedurende ten minste tien jaar nadat de machine of het verwante product in de handel is gebracht of in bedrijf is gesteld de volgende gegevens ter beschikking van de nationale autoriteiten houden:
a)
de in punt 3.1, b), bedoelde technische documentatie;
b)
de in punt 3.1, c), bedoelde documentatie over het kwaliteitssysteem;
c)
de informatie over de in punt 3.5 bedoelde wijzigingen zoals deze zijn goedgekeurd;
d)
de in de punten 3.5, 4.3 en 4.4 bedoelde beslissingen en verslagen van de aangemelde instantie.
7.
Elke aangemelde instantie moet de autoriteit die haar heeft aangemeld op de hoogte brengen van de besluiten betreffende verleende of ingetrokken goedkeuringen voor kwaliteitssystemen en deze autoriteit op gezette tijden of op verzoek een lijst van geweigerde, geschorste of anderszins beperkte besluiten tot goedkeuring van kwaliteitssystemen verstrekken.
Elke aangemelde instantie moet de andere aangemelde instanties op de hoogte brengen van de door haar geweigerde, geschorste of ingetrokken besluiten tot goedkeuring van kwaliteitssystemen alsmede, op verzoek, van de door haar verleende besluiten tot goedkeuring van kwaliteitssystemen.
8.
Gemachtigde
De in punten 3.1, 3.5, 5 en 6 vervatte verplichtingen van de fabrikant kunnen namens en onder de verantwoordelijkheid van de fabrikant worden vervuld door de gemachtigde van de fabrikant, op voorwaarde dat zij in het mandaat gespecificeerd zijn.
BIJLAGE X
CONFORMITEIT OP BASIS VAN EENHEIDSKEURING
(Module G)
1.
```

### eu-machinery-regulation-2023-1230 p-399e6c6ef5accefd2a2a9def (context by lk-c637ace0-f08f-4f39-96f8-15e11cc4f63d)

```text
Met “conformiteit op basis van eenheidskeuring” wordt de conformiteitsbeoordelingsprocedure bedoeld waarbij de fabrikant de verplichtingen in de punten 2, 3 en 5 nakomt en op geheel eigen verantwoording garandeert en verklaart dat de machine of het verwante product waarop punt 4 van toepassing is, voldoet aan de in bijlage III vermelde essentiële gezondheids- en veiligheidseisen.
2.
Technische documentatie
De fabrikant moet de technische documentatie samenstellen en deze ter beschikking stellen van de in punt 4 bedoelde aangemelde instantie. Aan de hand van deze documentatie moet kunnen worden beoordeeld of de machine of het verwante product voldoet aan de relevante essentiële gezondheids- en veiligheidseisen in bijlage III, en de documentatie moet een adequate risicoanalyse en -beoordeling omvatten. De technische documentatie moet de toepasselijke essentiële gezondheids- en veiligheidseisen vermelden en – voor zover relevant voor de beoordeling – het ontwerp, het vervaardigen en de werking van de machine of het verwante product bestrijken.
De technische documentatie moet, indien van toepassing, ten minste de volgende elementen bevatten:
a)
naam en adres van de fabrikant en, indien de aanvraag door de gemachtigde van de fabrikant wordt ingediend, naam en adres van de gemachtigde;
b)
de technische documentatie voor de te vervaardigen machine-eenheid of verwante producteenheid.
Bovendien moet de technische documentatie, indien van toepassing, ten minste het volgende bevatten:
i)
de in bijlage IV, deel A, punten a) tot en met g), genoemde elementen;
ii)
de documentatie over het kwaliteitssysteem; en
iii)
een schriftelijke verklaring dat er geen gelijkluidende aanvraag bij een andere aangemelde instantie is ingediend.
2.1 De fabrikant moet tot ten minste tien jaar na het in de handel brengen van de machine of het verwante product de technische documentatie ter beschikking houden van de desbetreffende nationale autoriteiten.
3.
Fabricage
De fabrikant moet alle nodige maatregelen nemen om ervoor te zorgen dat het fabricageproces en de monitoring daarvan waarborgt dat de vervaardigde machine of het verwante product voldoet aan de toepasselijke essentiële gezondheids- en veiligheidseisen in bijlage III bij deze verordening.
```

