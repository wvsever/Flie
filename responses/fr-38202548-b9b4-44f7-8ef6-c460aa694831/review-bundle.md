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
  "seconds": 16.5,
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

## lk-a94a01d1-65d7-420c-95e3-1acee5ef4d4b

- inputSha256: `670a8a320b217ec985fd68baf46a0b638dfd9c20c7d1a1a0f425fcec7e20b7dd`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-2c9f989af39c0eb51f4086e8 (context), eu-machinery-directive-2006-42/p-e8ac18cd8d1f0ca68022d498 (cited), eu-machinery-directive-2006-42/p-59ebe0960a9fea20794eae1d (context), eu-machinery-directive-2006-42/p-e3a40ed350dc690956c1f770 (context), eu-machinery-directive-2006-42/p-59600590ae86543e3ea22cbb (cited), eu-machinery-directive-2006-42/p-a27051d422b400d1e9eb18f8 (context), eu-machinery-regulation-2023-1230/p-58f086783b2cfe1429105f78 (context), eu-machinery-regulation-2023-1230/p-26ead602469a1923ba8f064a (cited), eu-machinery-regulation-2023-1230/p-bd60525390b43d8906f5cfe8 (cited), eu-machinery-regulation-2023-1230/p-ab77056e3d31317fb839b4f1 (context), eu-machinery-regulation-2023-1230/p-a06daab11490f2b92f419673 (cited), eu-machinery-regulation-2023-1230/p-675aef8eeba53e2d08597e00 (context), eu-machinery-regulation-2023-1230/p-db41a88cfdc049dcde96a703 (context), eu-machinery-regulation-2023-1230/p-134b4650c569fd5d76d35979 (cited), eu-machinery-regulation-2023-1230/p-909fa74a6da28427fa26b1fa (context), eu-machinery-directive-2006-42/p-c5d9aa3c950b8ca397067b2a (context), eu-machinery-directive-2006-42/p-1cca5de0d8dd87bf6fa9d5bb (cited), eu-machinery-directive-2006-42/p-bb8064710bb3c640aaf123ed (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a94a01d1-65d7-420c-95e3-1acee5ef4d4b","kind":"obligation","title":"Until 19 January 2027: Directive: accessible battery disconnection","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-e8ac18cd8d1f0ca68022d498","quote":"De machine moet zodanig zijn ontworpen en gebouwd dat de accu's kunnen worden ontkoppeld door middel van een daarvoor aangebrachte inrichting die gemakkelijk bereikbaar is."},{"id":"e2","sourceId":"eu-machinery-directive-2006-42","passageId":"p-59600590ae86543e3ea22cbb","quote":"3. AANVULLENDE ESSENTIËLE VEILIGHEIDS- EN GEZONDHEIDSEISEN OM DE GEVAREN TE VERHELPEN TE WIJTEN AAN DE MOBILITEIT VAN MACHINES"},{"id":"e3","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-26ead602469a1923ba8f064a","quote":"Richtlijn 2006/42/EG wordt met ingang van ►C1 20 januari 2027 ◄ ingetrokken."},{"id":"e4","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-bd60525390b43d8906f5cfe8","quote":"De lidstaten belemmeren niet dat producten die vóór ►C1 20 januari 2027 ◄ overeenkomstig Richtlijn 2006/42/EG in de handel zijn gebracht, op de markt worden aangeboden."},{"id":"e5","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a06daab11490f2b92f419673","quote":"Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ ."},{"id":"e6","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-134b4650c569fd5d76d35979","quote":"Rectificatie, PB L 169, 4.7.2023, blz. 35 ((EU) 2023/1230)"},{"id":"e7","sourceId":"eu-machinery-directive-2006-42","passageId":"p-1cca5de0d8dd87bf6fa9d5bb","quote":"Zij passen die bepalingen toe met ingang van 29 december 2009."}],"actor":{"text":"Manufacturer or authorised representative within the scope of the cited machinery directive provision","evidenceIds":["e1"]},"action":{"text":"Design and build machinery so batteries can be disconnected using a dedicated easily accessible device.","evidenceIds":["e1"]},"conditions":[{"text":"The requirement sits in Annex I part 3 (point 3.5.1), which covers machinery presenting hazards due to its mobility, not all machinery.","evidenceIds":["e2"]}],"timing":[{"text":"Last day: 19 January 2027. Regulation (EU) 2023/1230 repeals the Directive with effect from 20 January 2027 (Article 51(2); date as corrected by corrigendum C1, OJ L 169, 4.7.2023, p. 35).","evidenceIds":["e3","e6"]},{"text":"From 20 January 2027 Regulation (EU) 2023/1230 applies (Article 54); its own requirements are not stated in this record.","evidenceIds":["e5"]},{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e4"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","Directive 2006/42/EC must be read with applicable national transposition and transition to Regulation (EU) 2023/1230. Manufacturer design and documentation duties are not automatically site employer duties. No executable rule.","LR5 improvement 2026-12-26: end of application added from the archived Dutch text of Regulation (EU) 2023/1230 (Articles 51(2), 52(1) and 54, corrigendum C1); the Directive requirement applies until 19 January 2027. Article 52(1) covers products placed on the market before 20 January 2027; it does not mention machinery first put into service from that day without having been placed on the market."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-12-29","evidenceIds":["e7"],"note":"Article 26(1): Member States apply the provisions that transpose the Directive from 29 December 2009. The quoted passages of the Directive are original text in the archived consolidation, not marked as amended. The Belgian transposition is not archived, so its own start date is not verified."},"applicationUntil":{"status":"KNOWN","value":"2027-01-20","evidenceIds":["e3","e6"],"note":"Exclusive; the last day is 19 January 2027. Regulation (EU) 2023/1230, Article 51(2), repeals the Directive with effect from 20 January 2027, the date as corrected by corrigendum C1."},"transitional":[{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e4"]}],"verifiedOn":"2026-12-26"}}
```

## lk-a9cdccf9-caf4-43c7-8cca-9e97b2407596

- inputSha256: `f88b1e6b9a8914a5a9902fc8a8075369a182b0ab4ac43a7ec372a4a6508e51a7`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-bffae9e99e94336ffb6b10ff (context), eu-machinery-directive-2006-42/p-7a4cb4eabc0aa291ee667153 (cited), eu-machinery-directive-2006-42/p-2c9f989af39c0eb51f4086e8 (context), eu-machinery-directive-2006-42/p-e3a40ed350dc690956c1f770 (context), eu-machinery-directive-2006-42/p-59600590ae86543e3ea22cbb (cited), eu-machinery-directive-2006-42/p-a27051d422b400d1e9eb18f8 (context), eu-machinery-regulation-2023-1230/p-58f086783b2cfe1429105f78 (context), eu-machinery-regulation-2023-1230/p-26ead602469a1923ba8f064a (cited), eu-machinery-regulation-2023-1230/p-bd60525390b43d8906f5cfe8 (cited), eu-machinery-regulation-2023-1230/p-ab77056e3d31317fb839b4f1 (context), eu-machinery-regulation-2023-1230/p-a06daab11490f2b92f419673 (cited), eu-machinery-regulation-2023-1230/p-675aef8eeba53e2d08597e00 (context), eu-machinery-regulation-2023-1230/p-db41a88cfdc049dcde96a703 (context), eu-machinery-regulation-2023-1230/p-134b4650c569fd5d76d35979 (cited), eu-machinery-regulation-2023-1230/p-909fa74a6da28427fa26b1fa (context), eu-machinery-directive-2006-42/p-c5d9aa3c950b8ca397067b2a (context), eu-machinery-directive-2006-42/p-1cca5de0d8dd87bf6fa9d5bb (cited), eu-machinery-directive-2006-42/p-bb8064710bb3c640aaf123ed (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a9cdccf9-caf4-43c7-8cca-9e97b2407596","kind":"obligation","title":"Until 19 January 2027: Directive: steering after power-assistance supply failure","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-7a4cb4eabc0aa291ee667153","quote":"Bij een defect in de voeding van de eventueel aanwezige stuurbekrachtiging moet de machine zolang bestuurbaar blijven als nodig is om haar tot stilstand te kunnen brengen."},{"id":"e2","sourceId":"eu-machinery-directive-2006-42","passageId":"p-59600590ae86543e3ea22cbb","quote":"3. AANVULLENDE ESSENTIËLE VEILIGHEIDS- EN GEZONDHEIDSEISEN OM DE GEVAREN TE VERHELPEN TE WIJTEN AAN DE MOBILITEIT VAN MACHINES"},{"id":"e3","sourceId":"eu-machinery-directive-2006-42","passageId":"p-59600590ae86543e3ea22cbb","quote":"Machines waaraan gevaren in verband met de mobiliteit zijn verbonden, moeten aan alle in dit hoofdstuk opgenomen essentiële veiligheids- en gezondheidseisen voldoen (zie Algemene beginselen, punt 4)."},{"id":"e4","sourceId":"eu-machinery-directive-2006-42","passageId":"p-7a4cb4eabc0aa291ee667153","quote":"3.3.5. Defecten in het besturingscircuit"},{"id":"e5","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-26ead602469a1923ba8f064a","quote":"Richtlijn 2006/42/EG wordt met ingang van ►C1 20 januari 2027 ◄ ingetrokken."},{"id":"e6","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-bd60525390b43d8906f5cfe8","quote":"De lidstaten belemmeren niet dat producten die vóór ►C1 20 januari 2027 ◄ overeenkomstig Richtlijn 2006/42/EG in de handel zijn gebracht, op de markt worden aangeboden."},{"id":"e7","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a06daab11490f2b92f419673","quote":"Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ ."},{"id":"e8","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-134b4650c569fd5d76d35979","quote":"Rectificatie, PB L 169, 4.7.2023, blz. 35 ((EU) 2023/1230)"},{"id":"e9","sourceId":"eu-machinery-directive-2006-42","passageId":"p-1cca5de0d8dd87bf6fa9d5bb","quote":"Zij passen die bepalingen toe met ingang van 29 december 2009."}],"actor":{"text":"Manufacturer or authorised representative within the scope of the cited machinery directive provision","evidenceIds":["e1"]},"action":{"text":"Retain steerability long enough to stop safely if the supply to power-assisted steering fails.","evidenceIds":["e1"]},"conditions":[{"text":"Annex I Part 3 (point 3.3.5): machinery presenting hazards due to its mobility, not all machinery.","evidenceIds":["e2","e3","e4"]},{"text":"Failure of power supply to steering assistance, if installed.","evidenceIds":["e1"]}],"timing":[{"text":"Last day: 19 January 2027. Regulation (EU) 2023/1230 repeals the Directive with effect from 20 January 2027 (Article 51(2); date as corrected by corrigendum C1, OJ L 169, 4.7.2023, p. 35).","evidenceIds":["e5","e8"]},{"text":"From 20 January 2027 Regulation (EU) 2023/1230 applies (Article 54); its own requirements are not stated in this record.","evidenceIds":["e7"]},{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e6"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","Directive 2006/42/EC must be read with applicable national transposition and transition to Regulation (EU) 2023/1230. Manufacturer design and documentation duties are not automatically site employer duties. No executable rule.","LR5 improvement 2026-12-26: scope condition added; point 3.3.5 sits in Annex I Part 3, which covers machinery presenting hazards due to its mobility.","LR5 improvement 2026-12-26: end of application added from the archived Dutch text of Regulation (EU) 2023/1230 (Articles 51(2), 52(1) and 54, corrigendum C1); the Directive requirement applies until 19 January 2027. Article 52(1) covers products placed on the market before 20 January 2027; it does not mention machinery first put into service from that day without having been placed on the market."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-12-29","evidenceIds":["e9"],"note":"Article 26(1): Member States apply the provisions that transpose the Directive from 29 December 2009. The quoted passages of the Directive are original text in the archived consolidation, not marked as amended. The Belgian transposition is not archived, so its own start date is not verified."},"applicationUntil":{"status":"KNOWN","value":"2027-01-20","evidenceIds":["e5","e8"],"note":"Exclusive; the last day is 19 January 2027. Regulation (EU) 2023/1230, Article 51(2), repeals the Directive with effect from 20 January 2027, the date as corrected by corrigendum C1."},"transitional":[{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e6"]}],"verifiedOn":"2026-12-26"}}
```

## lk-ac12e59a-3b47-4441-96ae-508a1ada48d6

- inputSha256: `699eaecf634f2ca7aa0a894e4bd1e825cbc508cd3021ff23e85daeca06cfbd5e`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-f035a7b7ccec3d744a6c5cea (context), eu-machinery-directive-2006-42/p-78ba41d93c7fd1f22faeee60 (cited), eu-machinery-directive-2006-42/p-851996009f9512abcb30cabd (context), eu-machinery-regulation-2023-1230/p-58f086783b2cfe1429105f78 (context), eu-machinery-regulation-2023-1230/p-26ead602469a1923ba8f064a (cited), eu-machinery-regulation-2023-1230/p-bd60525390b43d8906f5cfe8 (cited), eu-machinery-regulation-2023-1230/p-ab77056e3d31317fb839b4f1 (context), eu-machinery-regulation-2023-1230/p-a06daab11490f2b92f419673 (cited), eu-machinery-regulation-2023-1230/p-675aef8eeba53e2d08597e00 (context), eu-machinery-regulation-2023-1230/p-db41a88cfdc049dcde96a703 (context), eu-machinery-regulation-2023-1230/p-134b4650c569fd5d76d35979 (cited), eu-machinery-regulation-2023-1230/p-909fa74a6da28427fa26b1fa (context), eu-machinery-directive-2006-42/p-c5d9aa3c950b8ca397067b2a (context), eu-machinery-directive-2006-42/p-1cca5de0d8dd87bf6fa9d5bb (cited), eu-machinery-directive-2006-42/p-bb8064710bb3c640aaf123ed (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ac12e59a-3b47-4441-96ae-508a1ada48d6","kind":"obligation","title":"Until 19 January 2027: Directive: lifting machinery support and attachment forces in instructions","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-78ba41d93c7fd1f22faeee60","quote":"de op steun- en bevestigingspunten uitgeoefende krachten en, in voorkomend geval, de kenmerken van de banen,"},{"id":"e2","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-26ead602469a1923ba8f064a","quote":"Richtlijn 2006/42/EG wordt met ingang van ►C1 20 januari 2027 ◄ ingetrokken."},{"id":"e3","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-bd60525390b43d8906f5cfe8","quote":"De lidstaten belemmeren niet dat producten die vóór ►C1 20 januari 2027 ◄ overeenkomstig Richtlijn 2006/42/EG in de handel zijn gebracht, op de markt worden aangeboden."},{"id":"e4","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a06daab11490f2b92f419673","quote":"Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ ."},{"id":"e5","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-134b4650c569fd5d76d35979","quote":"Rectificatie, PB L 169, 4.7.2023, blz. 35 ((EU) 2023/1230)"},{"id":"e6","sourceId":"eu-machinery-directive-2006-42","passageId":"p-1cca5de0d8dd87bf6fa9d5bb","quote":"Zij passen die bepalingen toe met ingang van 29 december 2009."}],"actor":{"text":"Manufacturer or authorised representative within the scope of the cited machinery directive provision","evidenceIds":["e1"]},"action":{"text":"Include forces exerted at support and attachment points and track characteristics where applicable.","evidenceIds":["e1"]},"conditions":[{"text":"Track characteristics where applicable.","evidenceIds":["e1"]}],"timing":[{"text":"Last day: 19 January 2027. Regulation (EU) 2023/1230 repeals the Directive with effect from 20 January 2027 (Article 51(2); date as corrected by corrigendum C1, OJ L 169, 4.7.2023, p. 35).","evidenceIds":["e2","e5"]},{"text":"From 20 January 2027 Regulation (EU) 2023/1230 applies (Article 54); its own requirements are not stated in this record.","evidenceIds":["e4"]},{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e3"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","Directive 2006/42/EC must be read with applicable national transposition and transition to Regulation (EU) 2023/1230. Manufacturer design and documentation duties are not automatically site employer duties. No executable rule.","LR5 improvement 2026-12-26: end of application added from the archived Dutch text of Regulation (EU) 2023/1230 (Articles 51(2), 52(1) and 54, corrigendum C1); the Directive requirement applies until 19 January 2027. Article 52(1) covers products placed on the market before 20 January 2027; it does not mention machinery first put into service from that day without having been placed on the market.","Related record on the Regulation: lk-9b1d0831-cd4c-412a-844e-21181b902f62."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-12-29","evidenceIds":["e6"],"note":"Article 26(1): Member States apply the provisions that transpose the Directive from 29 December 2009. The quoted passages of the Directive are original text in the archived consolidation, not marked as amended. The Belgian transposition is not archived, so its own start date is not verified."},"applicationUntil":{"status":"KNOWN","value":"2027-01-20","evidenceIds":["e2","e5"],"note":"Exclusive; the last day is 19 January 2027. Regulation (EU) 2023/1230, Article 51(2), repeals the Directive with effect from 20 January 2027, the date as corrected by corrigendum C1."},"transitional":[{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e3"]}],"verifiedOn":"2026-12-26"}}
```

## lk-acec0dbd-ab0e-4dc9-8aa2-913a93f09b9e

- inputSha256: `7b4e50f323ea6be05da98c3b36524b99ca53343dee8a2acfddef3ca7b164d21d`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-8056bf42a507472fe3f1817a (context), eu-machinery-directive-2006-42/p-7e8f0b6a9500190c8da4313d (cited), eu-machinery-directive-2006-42/p-7eb5932ddcbf0dae8a0629f9 (context), eu-machinery-regulation-2023-1230/p-58f086783b2cfe1429105f78 (context), eu-machinery-regulation-2023-1230/p-26ead602469a1923ba8f064a (cited), eu-machinery-regulation-2023-1230/p-bd60525390b43d8906f5cfe8 (cited), eu-machinery-regulation-2023-1230/p-ab77056e3d31317fb839b4f1 (context), eu-machinery-regulation-2023-1230/p-a06daab11490f2b92f419673 (cited), eu-machinery-regulation-2023-1230/p-675aef8eeba53e2d08597e00 (context), eu-machinery-regulation-2023-1230/p-db41a88cfdc049dcde96a703 (context), eu-machinery-regulation-2023-1230/p-134b4650c569fd5d76d35979 (cited), eu-machinery-regulation-2023-1230/p-909fa74a6da28427fa26b1fa (context), eu-machinery-directive-2006-42/p-1cca5de0d8dd87bf6fa9d5bb (cited), eu-machinery-directive-2006-42/p-bb8064710bb3c640aaf123ed (cited), eu-machinery-directive-2006-42/p-62d69c2fe0bee7b26a22ae0a (context), eu-machinery-directive-2006-42/p-c5d9aa3c950b8ca397067b2a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-acec0dbd-ab0e-4dc9-8aa2-913a93f09b9e","kind":"obligation","title":"Until 19 January 2027: Directive: prevention of unintended actuation of portable impact tools","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-7e8f0b6a9500190c8da4313d","quote":"ongewenste inschakeling wordt voorkomen; indien nodig moeten op de beveiligings- en de bedieningsvoorziening een serie handelingen uitgevoerd worden om de slag teweeg te kunnen brengen,"},{"id":"e2","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-26ead602469a1923ba8f064a","quote":"Richtlijn 2006/42/EG wordt met ingang van ►C1 20 januari 2027 ◄ ingetrokken."},{"id":"e3","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-bd60525390b43d8906f5cfe8","quote":"De lidstaten belemmeren niet dat producten die vóór ►C1 20 januari 2027 ◄ overeenkomstig Richtlijn 2006/42/EG in de handel zijn gebracht, op de markt worden aangeboden."},{"id":"e4","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a06daab11490f2b92f419673","quote":"Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ ."},{"id":"e5","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-134b4650c569fd5d76d35979","quote":"Rectificatie, PB L 169, 4.7.2023, blz. 35 ((EU) 2023/1230)"},{"id":"e6","sourceId":"eu-machinery-directive-2006-42","passageId":"p-bb8064710bb3c640aaf123ed","quote":"De lidstaten kunnen tot 29 juni 2011 het op de markt brengen en in bedrijf stellen toestaan van draagbare bevestigingswerktuigen met explosieve lading en andere slagwerktuigen die in overeenstemming zijn met de op de datum van aanneming van deze richtlijn vigerende nationale voorschriften."},{"id":"e7","sourceId":"eu-machinery-directive-2006-42","passageId":"p-1cca5de0d8dd87bf6fa9d5bb","quote":"Zij passen die bepalingen toe met ingang van 29 december 2009."}],"actor":{"text":"Manufacturer of portable fixing or other impact tools","evidenceIds":["e1"]},"action":{"text":"Prevent unintended actuation; where necessary require a sequence of operations on protective and control devices to trigger the impact.","evidenceIds":["e1"]},"timing":[{"text":"Last day: 19 January 2027. Regulation (EU) 2023/1230 repeals the Directive with effect from 20 January 2027 (Article 51(2); date as corrected by corrigendum C1, OJ L 169, 4.7.2023, p. 35).","evidenceIds":["e2","e5"]},{"text":"From 20 January 2027 Regulation (EU) 2023/1230 applies (Article 54); its own requirements are not stated in this record.","evidenceIds":["e4"]},{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e3"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","Manufacturer product obligations; check Belgian implementation and machinery regulation transition. No executable rule.","LR5 improvement 2026-12-26: end of application added from the archived Dutch text of Regulation (EU) 2023/1230 (Articles 51(2), 52(1) and 54, corrigendum C1); the Directive requirement applies until 19 January 2027. Article 52(1) covers products placed on the market before 20 January 2027; it does not mention machinery first put into service from that day without having been placed on the market."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2011-06-30","evidenceIds":["e6","e7"],"note":"Member States apply the provisions that transpose the Directive from 29 December 2009 (Article 26(1)). For portable cartridge-operated fixing machinery and other impact machinery, Article 27 let them allow products that met older national rules until 29 June 2011. This date is the first day after that, when no such derogation is possible any more. Whether Belgium used the derogation is not verified; if it did not, the rule applied earlier. The quoted rule is original text in the archived consolidation, not marked as amended. The Belgian transposition is not archived, so its own start date is not verified."},"applicationUntil":{"status":"KNOWN","value":"2027-01-20","evidenceIds":["e2","e5"],"note":"Exclusive; the last day is 19 January 2027. Regulation (EU) 2023/1230, Article 51(2), repeals the Directive with effect from 20 January 2027, the date as corrected by corrigendum C1."},"transitional":[{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e3"]}],"verifiedOn":"2026-12-26"}}
```

## lk-b2b131dd-91a6-437b-b967-167a7c216195

- inputSha256: `4114e1efdc80a461caa50d54e085c7f2b42aebdf140d22edd7c5ba7f6a5467c0`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-de3a838ede2dd2c1c4bacbc3 (context), eu-machinery-directive-2006-42/p-9898ac6a79d5f076470ac7ac (cited), eu-machinery-directive-2006-42/p-30cec0516e9f0e7000be71c8 (context), eu-machinery-directive-2006-42/p-78ba41d93c7fd1f22faeee60 (context), eu-machinery-directive-2006-42/p-851996009f9512abcb30cabd (cited), eu-machinery-directive-2006-42/p-bac9f24bd11e80fc2b7a7fd3 (context), eu-machinery-regulation-2023-1230/p-58f086783b2cfe1429105f78 (context), eu-machinery-regulation-2023-1230/p-26ead602469a1923ba8f064a (cited), eu-machinery-regulation-2023-1230/p-bd60525390b43d8906f5cfe8 (cited), eu-machinery-regulation-2023-1230/p-ab77056e3d31317fb839b4f1 (context), eu-machinery-regulation-2023-1230/p-a06daab11490f2b92f419673 (cited), eu-machinery-regulation-2023-1230/p-675aef8eeba53e2d08597e00 (context), eu-machinery-regulation-2023-1230/p-db41a88cfdc049dcde96a703 (context), eu-machinery-regulation-2023-1230/p-134b4650c569fd5d76d35979 (cited), eu-machinery-regulation-2023-1230/p-909fa74a6da28427fa26b1fa (context), eu-machinery-directive-2006-42/p-c5d9aa3c950b8ca397067b2a (context), eu-machinery-directive-2006-42/p-1cca5de0d8dd87bf6fa9d5bb (cited), eu-machinery-directive-2006-42/p-bb8064710bb3c640aaf123ed (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b2b131dd-91a6-437b-b967-167a7c216195","kind":"threshold","title":"Until 19 January 2027: Directive: working coefficient of lifting chains (Annex I point 4.1.2.4)","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-9898ac6a79d5f076470ac7ac","quote":"De gebruikscoëfficiënt van hijskettingen wordt zodanig gekozen dat een adequaat veiligheidsniveau is gewaarborgd. Deze coëfficiënt bedraagt in de regel 4."},{"id":"e2","sourceId":"eu-machinery-directive-2006-42","passageId":"p-9898ac6a79d5f076470ac7ac","quote":"4.1.2.4. Schijven, trommels, rollen, kabels en kettingen"},{"id":"e3","sourceId":"eu-machinery-directive-2006-42","passageId":"p-9898ac6a79d5f076470ac7ac","quote":"Om te controleren of de adequate gebruikscoëfficiënt wordt bereikt, moet de fabrikant of diens gemachtigde voor elk rechtstreeks voor het hijsen van de last gebruikt type ketting en kabel en voor elk type kabeluiteinde de passende proeven verrichten of laten verrichten."},{"id":"e4","sourceId":"eu-machinery-directive-2006-42","passageId":"p-851996009f9512abcb30cabd","quote":"De in de punten 4.1.2.4 en 4.1.2.5 bepaalde gebruikscoëfficiënten voor componenten zijn niet voldoende voor machines die bestemd zijn voor het heffen of hijsen van personen en moeten in de regel worden verdubbeld."},{"id":"e5","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-26ead602469a1923ba8f064a","quote":"Richtlijn 2006/42/EG wordt met ingang van ►C1 20 januari 2027 ◄ ingetrokken."},{"id":"e6","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-bd60525390b43d8906f5cfe8","quote":"De lidstaten belemmeren niet dat producten die vóór ►C1 20 januari 2027 ◄ overeenkomstig Richtlijn 2006/42/EG in de handel zijn gebracht, op de markt worden aangeboden."},{"id":"e7","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a06daab11490f2b92f419673","quote":"Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ ."},{"id":"e8","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-134b4650c569fd5d76d35979","quote":"Rectificatie, PB L 169, 4.7.2023, blz. 35 ((EU) 2023/1230)"},{"id":"e9","sourceId":"eu-machinery-directive-2006-42","passageId":"p-1cca5de0d8dd87bf6fa9d5bb","quote":"Zij passen die bepalingen toe met ingang van 29 december 2009."}],"actor":{"text":"Manufacturer of the machinery or its authorised representative, for chains used on the machinery under Annex I point 4.1.2.4 (sheaves, drums, rollers, ropes and chains), including chains used directly for lifting the load.","evidenceIds":["e1","e2","e3"]},"action":{"text":"Choose a working coefficient ensuring adequate safety; the normal value is four, rather than an unconditional minimum.","evidenceIds":["e1"]},"exceptions":[{"text":"Machinery intended for lifting persons: the working coefficients set in points 4.1.2.4 and 4.1.2.5 are not sufficient and must, as a general rule, be doubled (Annex I point 6.1.1).","evidenceIds":["e4"]}],"timing":[{"text":"Last day: 19 January 2027. Regulation (EU) 2023/1230 repeals the Directive with effect from 20 January 2027 (Article 51(2); date as corrected by corrigendum C1, OJ L 169, 4.7.2023, p. 35).","evidenceIds":["e5","e8"]},{"text":"From 20 January 2027 Regulation (EU) 2023/1230 applies (Article 54); its own requirements are not stated in this record.","evidenceIds":["e7"]},{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e6"]}],"quantities":[{"text":"Working coefficient of lifting chains: as a general rule 4; for machinery intended for lifting persons, as a general rule doubled (point 6.1.1).","evidenceIds":["e1","e4"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","Manufacturer product obligations; check Belgian implementation and machinery regulation transition. No executable rule.","LR5 improvement 2026-12-26: actor narrowed to the manufacturer of the machinery on which the chains are used under point 4.1.2.4; the point 6.1.1 rule for machinery intended for lifting persons (coefficients as a general rule doubled) added as an exception and to the quantity. Chains used as lifting accessories follow point 4.1.2.5(b) (short-link welded chains, coefficient as a general rule 4), which this record does not state.","LR5 improvement 2026-12-26: end of application added from the archived Dutch text of Regulation (EU) 2023/1230 (Articles 51(2), 52(1) and 54, corrigendum C1); the Directive requirement applies until 19 January 2027. Article 52(1) covers products placed on the market before 20 January 2027; it does not mention machinery first put into service from that day without having been placed on the market.","Related record on the Regulation: lk-db6083d0-4362-4c6c-8afe-5574611e55eb."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-12-29","evidenceIds":["e9"],"note":"Article 26(1): Member States apply the provisions that transpose the Directive from 29 December 2009. The quoted passages of the Directive are original text in the archived consolidation, not marked as amended. The Belgian transposition is not archived, so its own start date is not verified."},"applicationUntil":{"status":"KNOWN","value":"2027-01-20","evidenceIds":["e5","e8"],"note":"Exclusive; the last day is 19 January 2027. Regulation (EU) 2023/1230, Article 51(2), repeals the Directive with effect from 20 January 2027, the date as corrected by corrigendum C1."},"transitional":[{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e6"]}],"verifiedOn":"2026-12-26"}}
```

## lk-c0bc443d-5410-4be6-8977-798ae5222056

- inputSha256: `3bc54fccaca6da8b50ab4d59161a4353f522cb6c0109ab47f6778e1b7bac98cc`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-851996009f9512abcb30cabd (context), eu-machinery-directive-2006-42/p-bac9f24bd11e80fc2b7a7fd3 (cited), eu-machinery-directive-2006-42/p-70d911b07c1b2c4e88260444 (context), eu-machinery-regulation-2023-1230/p-58f086783b2cfe1429105f78 (context), eu-machinery-regulation-2023-1230/p-26ead602469a1923ba8f064a (cited), eu-machinery-regulation-2023-1230/p-bd60525390b43d8906f5cfe8 (cited), eu-machinery-regulation-2023-1230/p-ab77056e3d31317fb839b4f1 (context), eu-machinery-regulation-2023-1230/p-a06daab11490f2b92f419673 (cited), eu-machinery-regulation-2023-1230/p-675aef8eeba53e2d08597e00 (context), eu-machinery-regulation-2023-1230/p-db41a88cfdc049dcde96a703 (context), eu-machinery-regulation-2023-1230/p-134b4650c569fd5d76d35979 (cited), eu-machinery-regulation-2023-1230/p-909fa74a6da28427fa26b1fa (context), eu-machinery-directive-2006-42/p-c5d9aa3c950b8ca397067b2a (context), eu-machinery-directive-2006-42/p-1cca5de0d8dd87bf6fa9d5bb (cited), eu-machinery-directive-2006-42/p-bb8064710bb3c640aaf123ed (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c0bc443d-5410-4be6-8977-798ae5222056","kind":"obligation","title":"Until 19 January 2027: Directive: person-lifting load control regardless of thresholds","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-bac9f24bd11e80fc2b7a7fd3","quote":"De eisen van punt 4.2.2 zijn van toepassing ongeacht de waarden van de maximale werklast en van het maximale kantelmoment, tenzij de fabrikant kan aantonen dat er geen risico voor overbelasting of kantelen bestaat."},{"id":"e2","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-26ead602469a1923ba8f064a","quote":"Richtlijn 2006/42/EG wordt met ingang van ►C1 20 januari 2027 ◄ ingetrokken."},{"id":"e3","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-bd60525390b43d8906f5cfe8","quote":"De lidstaten belemmeren niet dat producten die vóór ►C1 20 januari 2027 ◄ overeenkomstig Richtlijn 2006/42/EG in de handel zijn gebracht, op de markt worden aangeboden."},{"id":"e4","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a06daab11490f2b92f419673","quote":"Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ ."},{"id":"e5","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-134b4650c569fd5d76d35979","quote":"Rectificatie, PB L 169, 4.7.2023, blz. 35 ((EU) 2023/1230)"},{"id":"e6","sourceId":"eu-machinery-directive-2006-42","passageId":"p-1cca5de0d8dd87bf6fa9d5bb","quote":"Zij passen die bepalingen toe met ingang van 29 december 2009."}],"actor":{"text":"Manufacturer or authorised representative within the scope of the cited machinery directive provision","evidenceIds":["e1"]},"action":{"text":"Apply point 4.2.2 regardless of maximum working load and maximum overturning moment unless manufacturer demonstrates no overload or overturning risk.","evidenceIds":["e1"]},"conditions":[{"text":"Person-lifting machinery powered by a source other than human effort, as indicated by surrounding heading.","evidenceIds":["e1"]}],"exceptions":[{"text":"Manufacturer demonstrates absence of overload or overturning risk.","evidenceIds":["e1"]}],"timing":[{"text":"Last day: 19 January 2027. Regulation (EU) 2023/1230 repeals the Directive with effect from 20 January 2027 (Article 51(2); date as corrected by corrigendum C1, OJ L 169, 4.7.2023, p. 35).","evidenceIds":["e2","e5"]},{"text":"From 20 January 2027 Regulation (EU) 2023/1230 applies (Article 54); its own requirements are not stated in this record.","evidenceIds":["e4"]},{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e3"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","Directive 2006/42/EC must be read with applicable national transposition and transition to Regulation (EU) 2023/1230. Manufacturer design and documentation duties are not automatically site employer duties. No executable rule.","LR5 improvement 2026-12-26: end of application added from the archived Dutch text of Regulation (EU) 2023/1230 (Articles 51(2), 52(1) and 54, corrigendum C1); the Directive requirement applies until 19 January 2027. Article 52(1) covers products placed on the market before 20 January 2027; it does not mention machinery first put into service from that day without having been placed on the market.","Related record on the Regulation: lk-7a950706-09c4-48b3-a0a2-f273964dbb38."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-12-29","evidenceIds":["e6"],"note":"Article 26(1): Member States apply the provisions that transpose the Directive from 29 December 2009. The quoted passages of the Directive are original text in the archived consolidation, not marked as amended. The Belgian transposition is not archived, so its own start date is not verified."},"applicationUntil":{"status":"KNOWN","value":"2027-01-20","evidenceIds":["e2","e5"],"note":"Exclusive; the last day is 19 January 2027. Regulation (EU) 2023/1230, Article 51(2), repeals the Directive with effect from 20 January 2027, the date as corrected by corrigendum C1."},"transitional":[{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e3"]}],"verifiedOn":"2026-12-26"}}
```

## lk-c6afcd70-1bf3-4f4a-af89-87725f5294db

- inputSha256: `c42faf5d11b43058a1ea644fc3dc7fb402f14d9c2f09a8efbc7c950d96cb153d`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-5ce1c2c4c0402e201ec1f653 (context), eu-machinery-directive-2006-42/p-08e9d744b30d176880638d72 (cited), eu-machinery-directive-2006-42/p-f035a7b7ccec3d744a6c5cea (cited), eu-machinery-directive-2006-42/p-78ba41d93c7fd1f22faeee60 (context), eu-machinery-regulation-2023-1230/p-58f086783b2cfe1429105f78 (context), eu-machinery-regulation-2023-1230/p-26ead602469a1923ba8f064a (cited), eu-machinery-regulation-2023-1230/p-bd60525390b43d8906f5cfe8 (cited), eu-machinery-regulation-2023-1230/p-ab77056e3d31317fb839b4f1 (context), eu-machinery-regulation-2023-1230/p-a06daab11490f2b92f419673 (cited), eu-machinery-regulation-2023-1230/p-675aef8eeba53e2d08597e00 (context), eu-machinery-regulation-2023-1230/p-db41a88cfdc049dcde96a703 (context), eu-machinery-regulation-2023-1230/p-134b4650c569fd5d76d35979 (cited), eu-machinery-regulation-2023-1230/p-909fa74a6da28427fa26b1fa (context), eu-machinery-directive-2006-42/p-c5d9aa3c950b8ca397067b2a (context), eu-machinery-directive-2006-42/p-1cca5de0d8dd87bf6fa9d5bb (cited), eu-machinery-directive-2006-42/p-bb8064710bb3c640aaf123ed (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c6afcd70-1bf3-4f4a-af89-87725f5294db","kind":"obligation","title":"Until 19 January 2027: Directive: lifting accessory material identification","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-08e9d744b30d176880638d72","quote":"identificatie van het materiaal wanneer deze informatie nodig is met het oog op het veilige gebruik ervan,"},{"id":"e2","sourceId":"eu-machinery-directive-2006-42","passageId":"p-08e9d744b30d176880638d72","quote":"Hijs- en hefgereedschappen moeten de volgende informatie dragen:"},{"id":"e3","sourceId":"eu-machinery-directive-2006-42","passageId":"p-f035a7b7ccec3d744a6c5cea","quote":"Indien het onmogelijk is deze informatie op de hijs- of hefgereedschappen aan te brengen, moet de in de eerste alinea vermelde informatie worden aangebracht op een etiket of een ander gelijkwaardig middel en stevig aan het gereedschap worden bevestigd."},{"id":"e4","sourceId":"eu-machinery-directive-2006-42","passageId":"p-f035a7b7ccec3d744a6c5cea","quote":"De informatie moet leesbaar zijn en moet aangebracht worden op een plaats waar zij niet kan verdwijnen als gevolg van slijtage en waar zij geen gevaar vormt voor de sterkte van het gereedschap."},{"id":"e5","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-26ead602469a1923ba8f064a","quote":"Richtlijn 2006/42/EG wordt met ingang van ►C1 20 januari 2027 ◄ ingetrokken."},{"id":"e6","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-bd60525390b43d8906f5cfe8","quote":"De lidstaten belemmeren niet dat producten die vóór ►C1 20 januari 2027 ◄ overeenkomstig Richtlijn 2006/42/EG in de handel zijn gebracht, op de markt worden aangeboden."},{"id":"e7","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a06daab11490f2b92f419673","quote":"Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ ."},{"id":"e8","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-134b4650c569fd5d76d35979","quote":"Rectificatie, PB L 169, 4.7.2023, blz. 35 ((EU) 2023/1230)"},{"id":"e9","sourceId":"eu-machinery-directive-2006-42","passageId":"p-1cca5de0d8dd87bf6fa9d5bb","quote":"Zij passen die bepalingen toe met ingang van 29 december 2009."}],"actor":{"text":"Manufacturer of lifting accessories","evidenceIds":["e1"]},"action":{"text":"Mark the lifting accessory with identification of its material where that information is needed for safe use (Annex I point 4.3.2).","evidenceIds":["e1","e2"]},"conditions":[{"text":"Where the information cannot be put on the lifting accessory itself, it must be displayed on a label or other equivalent means securely fixed to the accessory.","evidenceIds":["e3"]},{"text":"The information must be legible and located where it cannot disappear through wear and does not jeopardise the strength of the accessory.","evidenceIds":["e4"]}],"timing":[{"text":"Last day: 19 January 2027. Regulation (EU) 2023/1230 repeals the Directive with effect from 20 January 2027 (Article 51(2); date as corrected by corrigendum C1, OJ L 169, 4.7.2023, p. 35).","evidenceIds":["e5","e8"]},{"text":"From 20 January 2027 Regulation (EU) 2023/1230 applies (Article 54); its own requirements are not stated in this record.","evidenceIds":["e7"]},{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e6"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","Manufacturer product obligations; check Belgian implementation and machinery regulation transition. No executable rule.","LR5 improvement 2026-12-26: action states that the information is borne on the lifting accessory, with the label alternative and the legibility and placement requirements of point 4.3.2. The other item of point 4.3.2, the maximum working load, is not stated here.","LR5 improvement 2026-12-26: end of application added from the archived Dutch text of Regulation (EU) 2023/1230 (Articles 51(2), 52(1) and 54, corrigendum C1); the Directive requirement applies until 19 January 2027. Article 52(1) covers products placed on the market before 20 January 2027; it does not mention machinery first put into service from that day without having been placed on the market."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-12-29","evidenceIds":["e9"],"note":"Article 26(1): Member States apply the provisions that transpose the Directive from 29 December 2009. The quoted passages of the Directive are original text in the archived consolidation, not marked as amended. The Belgian transposition is not archived, so its own start date is not verified."},"applicationUntil":{"status":"KNOWN","value":"2027-01-20","evidenceIds":["e5","e8"],"note":"Exclusive; the last day is 19 January 2027. Regulation (EU) 2023/1230, Article 51(2), repeals the Directive with effect from 20 January 2027, the date as corrected by corrigendum C1."},"transitional":[{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e6"]}],"verifiedOn":"2026-12-26"}}
```

## lk-c81faafb-b7f2-4c63-ab5d-07760c41fdba

- inputSha256: `5537a414d727757325f82dd196285107e4206f98cd360bf57d68889e47ce4b21`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-2c9f989af39c0eb51f4086e8 (context), eu-machinery-directive-2006-42/p-e8ac18cd8d1f0ca68022d498 (cited), eu-machinery-directive-2006-42/p-59ebe0960a9fea20794eae1d (context), eu-machinery-directive-2006-42/p-e3a40ed350dc690956c1f770 (context), eu-machinery-directive-2006-42/p-59600590ae86543e3ea22cbb (cited), eu-machinery-directive-2006-42/p-a27051d422b400d1e9eb18f8 (context), eu-machinery-regulation-2023-1230/p-58f086783b2cfe1429105f78 (context), eu-machinery-regulation-2023-1230/p-26ead602469a1923ba8f064a (cited), eu-machinery-regulation-2023-1230/p-bd60525390b43d8906f5cfe8 (cited), eu-machinery-regulation-2023-1230/p-ab77056e3d31317fb839b4f1 (context), eu-machinery-regulation-2023-1230/p-a06daab11490f2b92f419673 (cited), eu-machinery-regulation-2023-1230/p-675aef8eeba53e2d08597e00 (context), eu-machinery-regulation-2023-1230/p-db41a88cfdc049dcde96a703 (context), eu-machinery-regulation-2023-1230/p-134b4650c569fd5d76d35979 (cited), eu-machinery-regulation-2023-1230/p-909fa74a6da28427fa26b1fa (context), eu-machinery-directive-2006-42/p-c5d9aa3c950b8ca397067b2a (context), eu-machinery-directive-2006-42/p-1cca5de0d8dd87bf6fa9d5bb (cited), eu-machinery-directive-2006-42/p-bb8064710bb3c640aaf123ed (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c81faafb-b7f2-4c63-ab5d-07760c41fdba","kind":"obligation","title":"Until 19 January 2027: Directive: visible and indelible machinery warnings","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-e8ac18cd8d1f0ca68022d498","quote":"Elke machine moet, daar waar dat nodig is voor de veiligheid en gezondheid van personen, zijn uitgerust met signalisatie en/of met bordjes met aanwijzingen omtrent het gebruik, het afstellen en het onderhoud. Die middelen moeten zodanig zijn gekozen, ontworpen en uitgevoerd dat ze duidelijk zichtbaar en onuitwisbaar zijn."},{"id":"e2","sourceId":"eu-machinery-directive-2006-42","passageId":"p-59600590ae86543e3ea22cbb","quote":"3. AANVULLENDE ESSENTIËLE VEILIGHEIDS- EN GEZONDHEIDSEISEN OM DE GEVAREN TE VERHELPEN TE WIJTEN AAN DE MOBILITEIT VAN MACHINES"},{"id":"e3","sourceId":"eu-machinery-directive-2006-42","passageId":"p-59600590ae86543e3ea22cbb","quote":"Machines waaraan gevaren in verband met de mobiliteit zijn verbonden, moeten aan alle in dit hoofdstuk opgenomen essentiële veiligheids- en gezondheidseisen voldoen (zie Algemene beginselen, punt 4)."},{"id":"e4","sourceId":"eu-machinery-directive-2006-42","passageId":"p-e8ac18cd8d1f0ca68022d498","quote":"3.6.1. Signalisatie, signalen en waarschuwingen"},{"id":"e5","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-26ead602469a1923ba8f064a","quote":"Richtlijn 2006/42/EG wordt met ingang van ►C1 20 januari 2027 ◄ ingetrokken."},{"id":"e6","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-bd60525390b43d8906f5cfe8","quote":"De lidstaten belemmeren niet dat producten die vóór ►C1 20 januari 2027 ◄ overeenkomstig Richtlijn 2006/42/EG in de handel zijn gebracht, op de markt worden aangeboden."},{"id":"e7","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a06daab11490f2b92f419673","quote":"Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ ."},{"id":"e8","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-134b4650c569fd5d76d35979","quote":"Rectificatie, PB L 169, 4.7.2023, blz. 35 ((EU) 2023/1230)"},{"id":"e9","sourceId":"eu-machinery-directive-2006-42","passageId":"p-1cca5de0d8dd87bf6fa9d5bb","quote":"Zij passen die bepalingen toe met ingang van 29 december 2009."}],"actor":{"text":"Manufacturer of mobile machinery.","evidenceIds":["e1"]},"action":{"text":"Provide visible, indelible signs or instruction plates for use, adjustment and maintenance where necessary for health and safety.","evidenceIds":["e1"]},"conditions":[{"text":"Annex I Part 3 (point 3.6.1): machinery presenting hazards due to its mobility, not all machinery.","evidenceIds":["e2","e3","e4"]}],"timing":[{"text":"Last day: 19 January 2027. Regulation (EU) 2023/1230 repeals the Directive with effect from 20 January 2027 (Article 51(2); date as corrected by corrigendum C1, OJ L 169, 4.7.2023, p. 35).","evidenceIds":["e5","e8"]},{"text":"From 20 January 2027 Regulation (EU) 2023/1230 applies (Article 54); its own requirements are not stated in this record.","evidenceIds":["e7"]},{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e6"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","Manufacturer product obligations; check Belgian implementation and machinery regulation transition. No executable rule.","LR5 improvement 2026-12-26: scope condition added; point 3.6.1 sits in Annex I Part 3, which covers machinery presenting hazards due to its mobility.","LR5 improvement 2026-12-26: end of application added from the archived Dutch text of Regulation (EU) 2023/1230 (Articles 51(2), 52(1) and 54, corrigendum C1); the Directive requirement applies until 19 January 2027. Article 52(1) covers products placed on the market before 20 January 2027; it does not mention machinery first put into service from that day without having been placed on the market."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-12-29","evidenceIds":["e9"],"note":"Article 26(1): Member States apply the provisions that transpose the Directive from 29 December 2009. The quoted passages of the Directive are original text in the archived consolidation, not marked as amended. The Belgian transposition is not archived, so its own start date is not verified."},"applicationUntil":{"status":"KNOWN","value":"2027-01-20","evidenceIds":["e5","e8"],"note":"Exclusive; the last day is 19 January 2027. Regulation (EU) 2023/1230, Article 51(2), repeals the Directive with effect from 20 January 2027, the date as corrected by corrigendum C1."},"transitional":[{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e6"]}],"verifiedOn":"2026-12-26"}}
```

## lk-d2b2c4f6-fc87-4c33-9ef9-78928f8503d8

- inputSha256: `f5f8775179237f666558214f15a8d97ecfac860a664e818b747a17cc3ea8ddeb`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-9898ac6a79d5f076470ac7ac (context), eu-machinery-directive-2006-42/p-30cec0516e9f0e7000be71c8 (cited), eu-machinery-directive-2006-42/p-b22e0002183a0e61222d75ab (context), eu-machinery-regulation-2023-1230/p-58f086783b2cfe1429105f78 (context), eu-machinery-regulation-2023-1230/p-26ead602469a1923ba8f064a (cited), eu-machinery-regulation-2023-1230/p-bd60525390b43d8906f5cfe8 (cited), eu-machinery-regulation-2023-1230/p-ab77056e3d31317fb839b4f1 (context), eu-machinery-regulation-2023-1230/p-a06daab11490f2b92f419673 (cited), eu-machinery-regulation-2023-1230/p-675aef8eeba53e2d08597e00 (context), eu-machinery-regulation-2023-1230/p-db41a88cfdc049dcde96a703 (context), eu-machinery-regulation-2023-1230/p-134b4650c569fd5d76d35979 (cited), eu-machinery-regulation-2023-1230/p-909fa74a6da28427fa26b1fa (context), eu-machinery-directive-2006-42/p-c5d9aa3c950b8ca397067b2a (context), eu-machinery-directive-2006-42/p-1cca5de0d8dd87bf6fa9d5bb (cited), eu-machinery-directive-2006-42/p-bb8064710bb3c640aaf123ed (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d2b2c4f6-fc87-4c33-9ef9-78928f8503d8","kind":"obligation","title":"Until 19 January 2027: Directive: multi-leg sling working load calculation","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-30cec0516e9f0e7000be71c8","quote":"de maximale werklast van een meerwegstrop wordt berekend op basis van de gebruikscoëfficiënt van de zwakste draad, het aantal draden en een verminderingsfactor die afhangt van de wijze waarop de last wordt aangeslagen;"},{"id":"e2","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-26ead602469a1923ba8f064a","quote":"Richtlijn 2006/42/EG wordt met ingang van ►C1 20 januari 2027 ◄ ingetrokken."},{"id":"e3","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-bd60525390b43d8906f5cfe8","quote":"De lidstaten belemmeren niet dat producten die vóór ►C1 20 januari 2027 ◄ overeenkomstig Richtlijn 2006/42/EG in de handel zijn gebracht, op de markt worden aangeboden."},{"id":"e4","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a06daab11490f2b92f419673","quote":"Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ ."},{"id":"e5","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-134b4650c569fd5d76d35979","quote":"Rectificatie, PB L 169, 4.7.2023, blz. 35 ((EU) 2023/1230)"},{"id":"e6","sourceId":"eu-machinery-directive-2006-42","passageId":"p-1cca5de0d8dd87bf6fa9d5bb","quote":"Zij passen die bepalingen toe met ingang van 29 december 2009."}],"actor":{"text":"Manufacturer of multi-leg lifting slings.","evidenceIds":["e1"]},"action":{"text":"Calculate maximum working load using the weakest strand's working coefficient, number of strands and reduction factor dependent on how the load is slung.","evidenceIds":["e1"]},"timing":[{"text":"Last day: 19 January 2027. Regulation (EU) 2023/1230 repeals the Directive with effect from 20 January 2027 (Article 51(2); date as corrected by corrigendum C1, OJ L 169, 4.7.2023, p. 35).","evidenceIds":["e2","e5"]},{"text":"From 20 January 2027 Regulation (EU) 2023/1230 applies (Article 54); its own requirements are not stated in this record.","evidenceIds":["e4"]},{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e3"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","Manufacturer product obligations; check Belgian implementation and machinery regulation transition. No executable rule.","LR5 improvement 2026-12-26: end of application added from the archived Dutch text of Regulation (EU) 2023/1230 (Articles 51(2), 52(1) and 54, corrigendum C1); the Directive requirement applies until 19 January 2027. Article 52(1) covers products placed on the market before 20 January 2027; it does not mention machinery first put into service from that day without having been placed on the market."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-12-29","evidenceIds":["e6"],"note":"Article 26(1): Member States apply the provisions that transpose the Directive from 29 December 2009. The quoted passages of the Directive are original text in the archived consolidation, not marked as amended. The Belgian transposition is not archived, so its own start date is not verified."},"applicationUntil":{"status":"KNOWN","value":"2027-01-20","evidenceIds":["e2","e5"],"note":"Exclusive; the last day is 19 January 2027. Regulation (EU) 2023/1230, Article 51(2), repeals the Directive with effect from 20 January 2027, the date as corrected by corrigendum C1."},"transitional":[{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e3"]}],"verifiedOn":"2026-12-26"}}
```

## lk-d34183e1-c060-45d3-bc11-06835b259b8a

- inputSha256: `7343d051eda9d3771b04c6e58d782cd72d388faa7233bf756a3a315d10ddb17c`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-71d07508087de5c8675431d7 (context), eu-machinery-directive-2006-42/p-a8cf2320dd6bf00fd05b0266 (cited), eu-machinery-directive-2006-42/p-8eac84e920379f74701b5735 (context), eu-machinery-regulation-2023-1230/p-58f086783b2cfe1429105f78 (context), eu-machinery-regulation-2023-1230/p-26ead602469a1923ba8f064a (cited), eu-machinery-regulation-2023-1230/p-bd60525390b43d8906f5cfe8 (cited), eu-machinery-regulation-2023-1230/p-ab77056e3d31317fb839b4f1 (context), eu-machinery-regulation-2023-1230/p-a06daab11490f2b92f419673 (cited), eu-machinery-regulation-2023-1230/p-675aef8eeba53e2d08597e00 (context), eu-machinery-regulation-2023-1230/p-db41a88cfdc049dcde96a703 (context), eu-machinery-regulation-2023-1230/p-134b4650c569fd5d76d35979 (cited), eu-machinery-regulation-2023-1230/p-909fa74a6da28427fa26b1fa (context), eu-machinery-directive-2006-42/p-c5d9aa3c950b8ca397067b2a (context), eu-machinery-directive-2006-42/p-1cca5de0d8dd87bf6fa9d5bb (cited), eu-machinery-directive-2006-42/p-bb8064710bb3c640aaf123ed (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d34183e1-c060-45d3-bc11-06835b259b8a","kind":"obligation","title":"Until 19 January 2027: Directive: sound pressure measurement without defined workplaces","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-a8cf2320dd6bf00fd05b0266","quote":"Wanneer de werkplek of werkplekken niet of niet kunnen worden bepaald, moet de meting van het A-gewogen geluidsdrukniveau worden verricht op 1 m van het machine-oppervlak en op een hoogte van 1,60 m boven het grondvlak of het toegangsplatform. De positie en de waarde van de maximale geluidsdruk moeten worden aangegeven."},{"id":"e2","sourceId":"eu-machinery-directive-2006-42","passageId":"p-a8cf2320dd6bf00fd05b0266","quote":"Als specifieke richtlijnen van de Gemeenschap andere voorschriften geven voor het meten van het geluidsdruk- of geluidsvermogenniveau, moeten deze richtlijnen worden toegepast en zijn de desbetreffende bepalingen van dit punt niet van toepassing"},{"id":"e3","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-26ead602469a1923ba8f064a","quote":"Richtlijn 2006/42/EG wordt met ingang van ►C1 20 januari 2027 ◄ ingetrokken."},{"id":"e4","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-bd60525390b43d8906f5cfe8","quote":"De lidstaten belemmeren niet dat producten die vóór ►C1 20 januari 2027 ◄ overeenkomstig Richtlijn 2006/42/EG in de handel zijn gebracht, op de markt worden aangeboden."},{"id":"e5","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a06daab11490f2b92f419673","quote":"Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ ."},{"id":"e6","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-134b4650c569fd5d76d35979","quote":"Rectificatie, PB L 169, 4.7.2023, blz. 35 ((EU) 2023/1230)"},{"id":"e7","sourceId":"eu-machinery-directive-2006-42","passageId":"p-1cca5de0d8dd87bf6fa9d5bb","quote":"Zij passen die bepalingen toe met ingang van 29 december 2009."}],"actor":{"text":"Manufacturer or authorised representative within the scope of the cited machinery directive provision","evidenceIds":["e1"]},"action":{"text":"Measure A-weighted sound pressure one metre from machine surface and 1.60 metres above ground or access platform, specifying maximum sound pressure position and value.","evidenceIds":["e1"]},"conditions":[{"text":"Workplace or workplaces are not or cannot be defined.","evidenceIds":["e1"]}],"exceptions":[{"text":"Where specific Community directives lay down other requirements for measuring sound pressure or sound power levels, those directives apply and the corresponding provisions of this point do not.","evidenceIds":["e2"]}],"timing":[{"text":"Last day: 19 January 2027. Regulation (EU) 2023/1230 repeals the Directive with effect from 20 January 2027 (Article 51(2); date as corrected by corrigendum C1, OJ L 169, 4.7.2023, p. 35).","evidenceIds":["e3","e6"]},{"text":"From 20 January 2027 Regulation (EU) 2023/1230 applies (Article 54); its own requirements are not stated in this record.","evidenceIds":["e5"]},{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e4"]}],"quantities":[{"text":"1 m from machine surface; 1.60 m above ground or access platform.","evidenceIds":["e1"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","Directive 2006/42/EC must be read with applicable national transposition and transition to Regulation (EU) 2023/1230. Manufacturer design and documentation duties are not automatically site employer duties. No executable rule.","LR5 improvement 2026-12-26: end of application added from the archived Dutch text of Regulation (EU) 2023/1230 (Articles 51(2), 52(1) and 54, corrigendum C1); the Directive requirement applies until 19 January 2027. Article 52(1) covers products placed on the market before 20 January 2027; it does not mention machinery first put into service from that day without having been placed on the market."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-12-29","evidenceIds":["e7"],"note":"Article 26(1): Member States apply the provisions that transpose the Directive from 29 December 2009. The quoted passages of the Directive are original text in the archived consolidation, not marked as amended. The Belgian transposition is not archived, so its own start date is not verified."},"applicationUntil":{"status":"KNOWN","value":"2027-01-20","evidenceIds":["e3","e6"],"note":"Exclusive; the last day is 19 January 2027. Regulation (EU) 2023/1230, Article 51(2), repeals the Directive with effect from 20 January 2027, the date as corrected by corrigendum C1."},"transitional":[{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e4"]}],"verifiedOn":"2026-12-26"}}
```

## lk-d847f682-d00d-4c44-849b-4b89ef732c61

- inputSha256: `24ae8d8b97f17d4ca4747489079840f33ad839ea32ac24f69434727bfe3f931c`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-30cec0516e9f0e7000be71c8 (context), eu-machinery-directive-2006-42/p-b22e0002183a0e61222d75ab (cited), eu-machinery-directive-2006-42/p-5ce1c2c4c0402e201ec1f653 (context), eu-machinery-directive-2006-42/p-cf7e10c38af4cbed54665323 (context), eu-machinery-directive-2006-42/p-a0b6022b364b868c51102e32 (cited), eu-machinery-directive-2006-42/p-438178ace560d7657e1cf38e (context), eu-machinery-directive-2006-42/p-59ebe0960a9fea20794eae1d (context), eu-machinery-directive-2006-42/p-83c5b0a4c03a06713f95fa78 (cited), eu-machinery-directive-2006-42/p-de3a838ede2dd2c1c4bacbc3 (context), eu-machinery-directive-2006-42/p-62d69c2fe0bee7b26a22ae0a (context), eu-machinery-directive-2006-42/p-b8f648b0edf8a653a62b4d25 (cited), eu-machinery-directive-2006-42/p-3b7f77a2ad009a379beb969b (context), eu-machinery-regulation-2023-1230/p-58f086783b2cfe1429105f78 (context), eu-machinery-regulation-2023-1230/p-26ead602469a1923ba8f064a (cited), eu-machinery-regulation-2023-1230/p-bd60525390b43d8906f5cfe8 (cited), eu-machinery-regulation-2023-1230/p-ab77056e3d31317fb839b4f1 (context), eu-machinery-regulation-2023-1230/p-a06daab11490f2b92f419673 (cited), eu-machinery-regulation-2023-1230/p-675aef8eeba53e2d08597e00 (context), eu-machinery-regulation-2023-1230/p-db41a88cfdc049dcde96a703 (context), eu-machinery-regulation-2023-1230/p-134b4650c569fd5d76d35979 (cited), eu-machinery-regulation-2023-1230/p-909fa74a6da28427fa26b1fa (context), eu-machinery-directive-2006-42/p-c5d9aa3c950b8ca397067b2a (context), eu-machinery-directive-2006-42/p-1cca5de0d8dd87bf6fa9d5bb (cited), eu-machinery-directive-2006-42/p-bb8064710bb3c640aaf123ed (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d847f682-d00d-4c44-849b-4b89ef732c61","kind":"obligation","title":"Fixed landing machinery: stationary carrier during access (applies until 19 January 2027)","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-b22e0002183a0e61222d75ab","quote":"Wanneer personen toegang tot de drager hebben, moet de machine zodanig ontworpen en gebouwd zijn dat de drager stationair blijft gedurende de tijd dat personen toegang tot de drager hebben, in het bijzonder tijdens het laden en lossen."},{"id":"e2","sourceId":"eu-machinery-directive-2006-42","passageId":"p-a0b6022b364b868c51102e32","quote":"De fabrikant of diens gemachtigde moet, alvorens een machine in de handel te brengen en/of in bedrijf te stellen:\na)\nzich ervan vergewissen dat deze machine in overeenstemming is met de toepasselijke, in bijlage I vermelde essentiële gezondheids- en veiligheidseisen;"},{"id":"e3","sourceId":"eu-machinery-directive-2006-42","passageId":"p-83c5b0a4c03a06713f95fa78","quote":"Machines waaraan gevaren in verband met hijs- of hefverrichtingen zijn verbonden, moeten aan alle in dit hoofdstuk opgenomen relevante essentiële veiligheids- en gezondheidseisen voldoen"},{"id":"e4","sourceId":"eu-machinery-directive-2006-42","passageId":"p-b8f648b0edf8a653a62b4d25","quote":"De verplichtingen die zijn vervat in de essentiële veiligheids- en gezondheidseisen zijn alleen van toepassing indien het gevaar in kwestie bij de betrokken machine aanwezig is wanneer deze op de door de fabrikant of diens gemachtigde bedoelde wijze, dan wel in voorzienbare abnormale omstandigheden wordt gebruikt."},{"id":"e5","sourceId":"eu-machinery-directive-2006-42","passageId":"p-b8f648b0edf8a653a62b4d25","quote":"Gezien de stand van de techniek is het evenwel mogelijk dat de daarin gestelde doelen niet kunnen worden bereikt. In dat geval moeten die doelstellingen bij het ontwerp en de bouw van de machine zoveel mogelijk worden nagestreefd."},{"id":"e6","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-26ead602469a1923ba8f064a","quote":"Richtlijn 2006/42/EG wordt met ingang van ►C1 20 januari 2027 ◄ ingetrokken."},{"id":"e7","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a06daab11490f2b92f419673","quote":"Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ ."},{"id":"e8","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-bd60525390b43d8906f5cfe8","quote":"De lidstaten belemmeren niet dat producten die vóór ►C1 20 januari 2027 ◄ overeenkomstig Richtlijn 2006/42/EG in de handel zijn gebracht, op de markt worden aangeboden."},{"id":"e9","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-134b4650c569fd5d76d35979","quote":"Rectificatie, PB L 169, 4.7.2023, blz. 35 ((EU) 2023/1230)"},{"id":"e10","sourceId":"eu-machinery-directive-2006-42","passageId":"p-1cca5de0d8dd87bf6fa9d5bb","quote":"Zij passen die bepalingen toe met ingang van 29 december 2009."}],"actor":{"text":"Manufacturer or authorised representative of machinery serving fixed landings.","evidenceIds":["e1","e2"]},"action":{"text":"Design the machinery so that its carrier stays stationary while people have access, particularly during loading and unloading.","evidenceIds":["e1"]},"conditions":[{"text":"People have access to the carrier.","evidenceIds":["e1"]},{"text":"The provision is in Annex I part 4, which applies to machinery presenting hazards due to lifting operations.","evidenceIds":["e3"]},{"text":"The hazard concerned exists for the machinery when it is used as intended by the manufacturer or authorised representative, or in foreseeable abnormal situations (Annex I, general principle 2).","evidenceIds":["e4"]},{"text":"If the state of the art does not allow the objective to be reached, the machinery must be designed and built to approach it as far as possible (Annex I, general principle 3).","evidenceIds":["e5"]}],"timing":[{"text":"The Directive applies up to and including 19 January 2027. Regulation (EU) 2023/1230 repeals it with effect from 20 January 2027 (Article 51(2)) and applies in general from that day; some of its articles apply on other dates (Article 54).","evidenceIds":["e6","e7"]},{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e8"]}],"limitations":["Unreviewed research from selected archived passages of P1-006; not exhaustive. Empty exceptions does not establish that none exist. Verify surrounding provisions, scope, role, applicable version and Belgian implementation before use.","Directive product/design or conformity obligations; do not infer a general employer inspection obligation. Check the transition to Regulation (EU) 2023/1230, generally applicable 20 January 2027, and transitional provisions.","The Belgian transposition of the Directive is not archived and was not read, so the Belgian rule itself is UNKNOWN. The corresponding requirement of Regulation (EU) 2023/1230 is not stated in this record.","Not stated here: point 4.1.2.8.2 also requires that the difference in level between the carrier and the landing served creates no tripping risk; points 4.1.2.8.1 and 4.1.2.8.3 to 4.1.2.8.5 hold further requirements for machinery serving fixed landings."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-12-29","evidenceIds":["e10"],"note":"Article 26(1): Member States apply the provisions that transpose the Directive from 29 December 2009. The quoted passages of the Directive are original text in the archived consolidation, not marked as amended. The Belgian transposition is not archived, so its own start date is not verified."},"applicationUntil":{"status":"KNOWN","value":"2027-01-20","evidenceIds":["e6","e7","e9"],"note":"Exclusive: the last day is 19 January 2027. The date is the corrected one: the archived consolidation marks it C1, for the corrigendum in OJ L 169 of 4 July 2023, p. 35."},"transitional":[{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e8"]}],"verifiedOn":"2026-12-26"}}
```

## lk-e095b416-c2d8-41cd-a41e-40f393291799

- inputSha256: `d6f94867d44759d96744490822b1abc9a0b57ef4f3aa95a6d5d2114fa63c2bb7`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-cbc1b5ad6526b973ee4cc019 (context), eu-machinery-directive-2006-42/p-165a0960e5787b5dfc9dbb52 (cited), eu-machinery-directive-2006-42/p-d072b41dd7eb81ac3a8e47cf (context), eu-machinery-directive-2006-42/p-cf7e10c38af4cbed54665323 (context), eu-machinery-directive-2006-42/p-a0b6022b364b868c51102e32 (cited), eu-machinery-directive-2006-42/p-438178ace560d7657e1cf38e (context), eu-machinery-regulation-2023-1230/p-58f086783b2cfe1429105f78 (context), eu-machinery-regulation-2023-1230/p-26ead602469a1923ba8f064a (cited), eu-machinery-regulation-2023-1230/p-bd60525390b43d8906f5cfe8 (cited), eu-machinery-regulation-2023-1230/p-ab77056e3d31317fb839b4f1 (context), eu-machinery-regulation-2023-1230/p-a06daab11490f2b92f419673 (cited), eu-machinery-regulation-2023-1230/p-675aef8eeba53e2d08597e00 (context), eu-machinery-regulation-2023-1230/p-db41a88cfdc049dcde96a703 (context), eu-machinery-regulation-2023-1230/p-134b4650c569fd5d76d35979 (cited), eu-machinery-regulation-2023-1230/p-909fa74a6da28427fa26b1fa (context), eu-machinery-directive-2006-42/p-c5d9aa3c950b8ca397067b2a (context), eu-machinery-directive-2006-42/p-1cca5de0d8dd87bf6fa9d5bb (cited), eu-machinery-directive-2006-42/p-bb8064710bb3c640aaf123ed (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e095b416-c2d8-41cd-a41e-40f393291799","kind":"deadline","title":"Directive: technical file availability (applies until 19 January 2027)","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-165a0960e5787b5dfc9dbb52","quote":"Het in punt 1 bedoelde technische dossier moet ten minste tot tien jaar na de bouwdatum van de machine of, bij serieproductie, van de laatst geproduceerde eenheid daarvan, ter beschikking blijven van de bevoegde autoriteiten van de lidstaten."},{"id":"e2","sourceId":"eu-machinery-directive-2006-42","passageId":"p-a0b6022b364b868c51102e32","quote":"De fabrikant of diens gemachtigde moet, alvorens een machine in de handel te brengen en/of in bedrijf te stellen:"},{"id":"e3","sourceId":"eu-machinery-directive-2006-42","passageId":"p-a0b6022b364b868c51102e32","quote":"zich ervan vergewissen dat het in bijlage VII, afdeling A, bedoelde technisch dossier beschikbaar is;"},{"id":"e4","sourceId":"eu-machinery-directive-2006-42","passageId":"p-165a0960e5787b5dfc9dbb52","quote":"Het technische dossier hoeft zich niet op het grondgebied van de Gemeenschap te bevinden en hoeft ook niet permanent in materiële vorm voorhanden te zijn. Wel moeten de onderdelen van het dossier door de in de EG-verklaring van overeenstemming aangewezen persoon binnen een tijd die met de complexiteit ervan overeenkomt, kunnen worden bijeengebracht en beschikbaar gesteld."},{"id":"e5","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-26ead602469a1923ba8f064a","quote":"Richtlijn 2006/42/EG wordt met ingang van ►C1 20 januari 2027 ◄ ingetrokken."},{"id":"e6","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a06daab11490f2b92f419673","quote":"Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ ."},{"id":"e7","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-bd60525390b43d8906f5cfe8","quote":"De lidstaten belemmeren niet dat producten die vóór ►C1 20 januari 2027 ◄ overeenkomstig Richtlijn 2006/42/EG in de handel zijn gebracht, op de markt worden aangeboden."},{"id":"e8","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-134b4650c569fd5d76d35979","quote":"Rectificatie, PB L 169, 4.7.2023, blz. 35 ((EU) 2023/1230)"},{"id":"e9","sourceId":"eu-machinery-directive-2006-42","passageId":"p-1cca5de0d8dd87bf6fa9d5bb","quote":"Zij passen die bepalingen toe met ingang van 29 december 2009."}],"actor":{"text":"Manufacturer or authorised representative responsible for the Annex VII technical file.","evidenceIds":["e1","e2","e3"]},"action":{"text":"Keep the technical file for the machinery (Annex VII, part A) available to competent Member State authorities for at least ten years after the date of manufacture of the machinery or, for series production, of the last unit produced.","evidenceIds":["e1"]},"conditions":[{"text":"The file need not be in the territory of the Community or permanently available in material form, but the person named in the EC declaration of conformity must be able to assemble it and make it available within a time that matches its complexity.","evidenceIds":["e4"]}],"timing":[{"text":"At least ten years after manufacture or the last unit produced in a series.","evidenceIds":["e1"]},{"text":"The Directive applies up to and including 19 January 2027. Regulation (EU) 2023/1230 repeals it with effect from 20 January 2027 (Article 51(2)) and applies in general from that day; some of its articles apply on other dates (Article 54).","evidenceIds":["e5","e6"]},{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e7"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","Manufacturer product obligations; check Belgian implementation and machinery regulation transition. No executable rule.","The Belgian transposition of the Directive is not archived and was not read, so the Belgian rule itself is UNKNOWN. The corresponding requirement of Regulation (EU) 2023/1230 is not stated in this record.","A ten-year period can run past 19 January 2027. The end date in this record is the end of the Directive, not proof that a file for earlier machinery may be discarded then. The passages quoted here do not say how a running period continues, so that point is UNKNOWN. For products covered by Regulation (EU) 2023/1230 the period is counted differently, from placing on the market or putting into service (Article 10(3)).","Not stated here: under Annex VII, part B, the relevant technical documentation for partly completed machinery must also be available for at least ten years."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-12-29","evidenceIds":["e9"],"note":"Article 26(1): Member States apply the provisions that transpose the Directive from 29 December 2009. The quoted passages of the Directive are original text in the archived consolidation, not marked as amended. The Belgian transposition is not archived, so its own start date is not verified."},"applicationUntil":{"status":"KNOWN","value":"2027-01-20","evidenceIds":["e5","e6","e8"],"note":"Exclusive: the last day is 19 January 2027. The date is the corrected one: the archived consolidation marks it C1, for the corrigendum in OJ L 169 of 4 July 2023, p. 35."},"transitional":[{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e7"]}],"verifiedOn":"2026-12-26"}}
```

## lk-e269a1ac-f9cb-4b6c-a821-35b8068c891a

- inputSha256: `298cc76161c0aa0105a77965514844689e8b8935c3ab4c2a4c8c94d8f5256226`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-a27051d422b400d1e9eb18f8 (context), eu-machinery-directive-2006-42/p-bffae9e99e94336ffb6b10ff (cited), eu-machinery-directive-2006-42/p-7a4cb4eabc0aa291ee667153 (context), eu-machinery-directive-2006-42/p-cf7e10c38af4cbed54665323 (context), eu-machinery-directive-2006-42/p-a0b6022b364b868c51102e32 (cited), eu-machinery-directive-2006-42/p-438178ace560d7657e1cf38e (context), eu-machinery-directive-2006-42/p-e3a40ed350dc690956c1f770 (context), eu-machinery-directive-2006-42/p-59600590ae86543e3ea22cbb (cited), eu-machinery-directive-2006-42/p-62d69c2fe0bee7b26a22ae0a (context), eu-machinery-directive-2006-42/p-b8f648b0edf8a653a62b4d25 (cited), eu-machinery-directive-2006-42/p-3b7f77a2ad009a379beb969b (context), eu-machinery-regulation-2023-1230/p-58f086783b2cfe1429105f78 (context), eu-machinery-regulation-2023-1230/p-26ead602469a1923ba8f064a (cited), eu-machinery-regulation-2023-1230/p-bd60525390b43d8906f5cfe8 (cited), eu-machinery-regulation-2023-1230/p-ab77056e3d31317fb839b4f1 (context), eu-machinery-regulation-2023-1230/p-a06daab11490f2b92f419673 (cited), eu-machinery-regulation-2023-1230/p-675aef8eeba53e2d08597e00 (context), eu-machinery-regulation-2023-1230/p-db41a88cfdc049dcde96a703 (context), eu-machinery-regulation-2023-1230/p-134b4650c569fd5d76d35979 (cited), eu-machinery-regulation-2023-1230/p-909fa74a6da28427fa26b1fa (context), eu-machinery-directive-2006-42/p-c5d9aa3c950b8ca397067b2a (context), eu-machinery-directive-2006-42/p-1cca5de0d8dd87bf6fa9d5bb (cited), eu-machinery-directive-2006-42/p-bb8064710bb3c640aaf123ed (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e269a1ac-f9cb-4b6c-a821-35b8068c891a","kind":"obligation","title":"Directive: safe travel position of projecting equipment and other parts (applies until 19 January 2027)","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-bffae9e99e94336ffb6b10ff","quote":"Wanneer een machine voor het uit te voeren werk is uitgerust met inrichtingen die uitsteken buiten haar gabarit (bijvoorbeeld stabilisatoren, giek enz.), moet de bestuurder vóór het verplaatsen van de machine gemakkelijk kunnen nagaan of die inrichtingen in een bepaalde stand zijn die een veilige verplaatsing mogelijk maken."},{"id":"e2","sourceId":"eu-machinery-directive-2006-42","passageId":"p-a0b6022b364b868c51102e32","quote":"De fabrikant of diens gemachtigde moet, alvorens een machine in de handel te brengen en/of in bedrijf te stellen:\na)\nzich ervan vergewissen dat deze machine in overeenstemming is met de toepasselijke, in bijlage I vermelde essentiële gezondheids- en veiligheidseisen;"},{"id":"e3","sourceId":"eu-machinery-directive-2006-42","passageId":"p-bffae9e99e94336ffb6b10ff","quote":"Hetzelfde geldt voor alle andere delen die voor een veilige verplaatsing in een bepaalde, zo nodig vergrendelde stand moeten staan."},{"id":"e4","sourceId":"eu-machinery-directive-2006-42","passageId":"p-bffae9e99e94336ffb6b10ff","quote":"Indien dit niet tot andere gevaren of hogere risico's leidt, mag de verplaatsing van de machine alleen mogelijk zijn bij een veilige stand van bovengenoemde delen."},{"id":"e5","sourceId":"eu-machinery-directive-2006-42","passageId":"p-59600590ae86543e3ea22cbb","quote":"Machines waaraan gevaren in verband met de mobiliteit zijn verbonden, moeten aan alle in dit hoofdstuk opgenomen essentiële veiligheids- en gezondheidseisen voldoen"},{"id":"e6","sourceId":"eu-machinery-directive-2006-42","passageId":"p-b8f648b0edf8a653a62b4d25","quote":"De verplichtingen die zijn vervat in de essentiële veiligheids- en gezondheidseisen zijn alleen van toepassing indien het gevaar in kwestie bij de betrokken machine aanwezig is wanneer deze op de door de fabrikant of diens gemachtigde bedoelde wijze, dan wel in voorzienbare abnormale omstandigheden wordt gebruikt."},{"id":"e7","sourceId":"eu-machinery-directive-2006-42","passageId":"p-b8f648b0edf8a653a62b4d25","quote":"Gezien de stand van de techniek is het evenwel mogelijk dat de daarin gestelde doelen niet kunnen worden bereikt. In dat geval moeten die doelstellingen bij het ontwerp en de bouw van de machine zoveel mogelijk worden nagestreefd."},{"id":"e8","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-26ead602469a1923ba8f064a","quote":"Richtlijn 2006/42/EG wordt met ingang van ►C1 20 januari 2027 ◄ ingetrokken."},{"id":"e9","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a06daab11490f2b92f419673","quote":"Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ ."},{"id":"e10","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-bd60525390b43d8906f5cfe8","quote":"De lidstaten belemmeren niet dat producten die vóór ►C1 20 januari 2027 ◄ overeenkomstig Richtlijn 2006/42/EG in de handel zijn gebracht, op de markt worden aangeboden."},{"id":"e11","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-134b4650c569fd5d76d35979","quote":"Rectificatie, PB L 169, 4.7.2023, blz. 35 ((EU) 2023/1230)"},{"id":"e12","sourceId":"eu-machinery-directive-2006-42","passageId":"p-1cca5de0d8dd87bf6fa9d5bb","quote":"Zij passen die bepalingen toe met ingang van 29 december 2009."}],"actor":{"text":"Manufacturer or authorised representative of mobile machinery with projecting equipment, such as stabilisers or booms, or with other parts that must be in a particular position for safe travel.","evidenceIds":["e1","e2"]},"action":{"text":"Enable the driver to check easily, before moving the machinery, that equipment projecting beyond its normal clearance zone is in a particular position that allows safe travel. The same applies to all other parts that must be in a particular position, locked if necessary, for safe travel. Travel must be possible only when these parts are in a safe position.","evidenceIds":["e1","e3","e4"]},"conditions":[{"text":"The provision is in Annex I part 3, which applies to machinery presenting hazards due to mobility.","evidenceIds":["e5"]},{"text":"The hazard concerned exists for the machinery when it is used as intended by the manufacturer or authorised representative, or in foreseeable abnormal situations (Annex I, general principle 2).","evidenceIds":["e6"]},{"text":"If the state of the art does not allow the objective to be reached, the machinery must be designed and built to approach it as far as possible (Annex I, general principle 3).","evidenceIds":["e7"]}],"exceptions":[{"text":"The rule that travel is possible only with these parts in a safe position does not apply where it would lead to other hazards or greater risks.","evidenceIds":["e4"]}],"timing":[{"text":"The Directive applies up to and including 19 January 2027. Regulation (EU) 2023/1230 repeals it with effect from 20 January 2027 (Article 51(2)) and applies in general from that day; some of its articles apply on other dates (Article 54).","evidenceIds":["e8","e9"]},{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e10"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","Manufacturer product obligations; check Belgian implementation and machinery regulation transition. No executable rule.","The Belgian transposition of the Directive is not archived and was not read, so the Belgian rule itself is UNKNOWN. The corresponding requirement of Regulation (EU) 2023/1230 is not stated in this record."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-12-29","evidenceIds":["e12"],"note":"Article 26(1): Member States apply the provisions that transpose the Directive from 29 December 2009. The quoted passages of the Directive are original text in the archived consolidation, not marked as amended. The Belgian transposition is not archived, so its own start date is not verified."},"applicationUntil":{"status":"KNOWN","value":"2027-01-20","evidenceIds":["e8","e9","e11"],"note":"Exclusive: the last day is 19 January 2027. The date is the corrected one: the archived consolidation marks it C1, for the corrigendum in OJ L 169 of 4 July 2023, p. 35."},"transitional":[{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e10"]}],"verifiedOn":"2026-12-26"}}
```

## lk-e34af287-c91e-49db-8572-e6e8d1b72bc8

- inputSha256: `46f00a71703924260e606f3ce418e46f20b22c7382d1086a7629f2f8cc571d3a`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-59600590ae86543e3ea22cbb (cited), eu-machinery-directive-2006-42/p-a27051d422b400d1e9eb18f8 (cited), eu-machinery-directive-2006-42/p-bffae9e99e94336ffb6b10ff (context), eu-machinery-directive-2006-42/p-e3a40ed350dc690956c1f770 (context), eu-machinery-directive-2006-42/p-cf7e10c38af4cbed54665323 (context), eu-machinery-directive-2006-42/p-a0b6022b364b868c51102e32 (cited), eu-machinery-directive-2006-42/p-438178ace560d7657e1cf38e (context), eu-machinery-directive-2006-42/p-62d69c2fe0bee7b26a22ae0a (context), eu-machinery-directive-2006-42/p-b8f648b0edf8a653a62b4d25 (cited), eu-machinery-directive-2006-42/p-3b7f77a2ad009a379beb969b (context), eu-machinery-regulation-2023-1230/p-58f086783b2cfe1429105f78 (context), eu-machinery-regulation-2023-1230/p-26ead602469a1923ba8f064a (cited), eu-machinery-regulation-2023-1230/p-bd60525390b43d8906f5cfe8 (cited), eu-machinery-regulation-2023-1230/p-ab77056e3d31317fb839b4f1 (context), eu-machinery-regulation-2023-1230/p-a06daab11490f2b92f419673 (cited), eu-machinery-regulation-2023-1230/p-675aef8eeba53e2d08597e00 (context), eu-machinery-regulation-2023-1230/p-db41a88cfdc049dcde96a703 (context), eu-machinery-regulation-2023-1230/p-134b4650c569fd5d76d35979 (cited), eu-machinery-regulation-2023-1230/p-909fa74a6da28427fa26b1fa (context), eu-machinery-directive-2006-42/p-c5d9aa3c950b8ca397067b2a (context), eu-machinery-directive-2006-42/p-1cca5de0d8dd87bf6fa9d5bb (cited), eu-machinery-directive-2006-42/p-bb8064710bb3c640aaf123ed (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e34af287-c91e-49db-8572-e6e8d1b72bc8","kind":"obligation","title":"Directive: return hazardous controls to neutral (applies until 19 January 2027)","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-a27051d422b400d1e9eb18f8","quote":"Wanneer de bediening van de bedieningsorganen, met uitzondering van de organen met vaste standen, risico's kan veroorzaken, met name voor gevaarlijke bewegingen, moeten zij in de neutrale stand terugkeren zodra de bediener deze loslaat."},{"id":"e2","sourceId":"eu-machinery-directive-2006-42","passageId":"p-59600590ae86543e3ea22cbb","quote":"Machines waaraan gevaren in verband met de mobiliteit zijn verbonden, moeten aan alle in dit hoofdstuk opgenomen essentiële veiligheids- en gezondheidseisen voldoen"},{"id":"e3","sourceId":"eu-machinery-directive-2006-42","passageId":"p-a0b6022b364b868c51102e32","quote":"De fabrikant of diens gemachtigde moet, alvorens een machine in de handel te brengen en/of in bedrijf te stellen:\na)\nzich ervan vergewissen dat deze machine in overeenstemming is met de toepasselijke, in bijlage I vermelde essentiële gezondheids- en veiligheidseisen;"},{"id":"e4","sourceId":"eu-machinery-directive-2006-42","passageId":"p-b8f648b0edf8a653a62b4d25","quote":"De verplichtingen die zijn vervat in de essentiële veiligheids- en gezondheidseisen zijn alleen van toepassing indien het gevaar in kwestie bij de betrokken machine aanwezig is wanneer deze op de door de fabrikant of diens gemachtigde bedoelde wijze, dan wel in voorzienbare abnormale omstandigheden wordt gebruikt."},{"id":"e5","sourceId":"eu-machinery-directive-2006-42","passageId":"p-b8f648b0edf8a653a62b4d25","quote":"Gezien de stand van de techniek is het evenwel mogelijk dat de daarin gestelde doelen niet kunnen worden bereikt. In dat geval moeten die doelstellingen bij het ontwerp en de bouw van de machine zoveel mogelijk worden nagestreefd."},{"id":"e6","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-26ead602469a1923ba8f064a","quote":"Richtlijn 2006/42/EG wordt met ingang van ►C1 20 januari 2027 ◄ ingetrokken."},{"id":"e7","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a06daab11490f2b92f419673","quote":"Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ ."},{"id":"e8","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-bd60525390b43d8906f5cfe8","quote":"De lidstaten belemmeren niet dat producten die vóór ►C1 20 januari 2027 ◄ overeenkomstig Richtlijn 2006/42/EG in de handel zijn gebracht, op de markt worden aangeboden."},{"id":"e9","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-134b4650c569fd5d76d35979","quote":"Rectificatie, PB L 169, 4.7.2023, blz. 35 ((EU) 2023/1230)"},{"id":"e10","sourceId":"eu-machinery-directive-2006-42","passageId":"p-1cca5de0d8dd87bf6fa9d5bb","quote":"Zij passen die bepalingen toe met ingang van 29 december 2009."}],"actor":{"text":"Manufacturer or authorised representative of machinery presenting hazards due to mobility","evidenceIds":["e1","e3"]},"action":{"text":"Ensure controls that can create risks, particularly dangerous movements, return to neutral upon release, except controls with fixed positions.","evidenceIds":["e1"]},"conditions":[{"text":"Operation of control can create risks.","evidenceIds":["e1"]},{"text":"The provision is in Annex I part 3, which applies to machinery presenting hazards due to mobility.","evidenceIds":["e2"]},{"text":"The hazard concerned exists for the machinery when it is used as intended by the manufacturer or authorised representative, or in foreseeable abnormal situations (Annex I, general principle 2).","evidenceIds":["e4"]},{"text":"If the state of the art does not allow the objective to be reached, the machinery must be designed and built to approach it as far as possible (Annex I, general principle 3).","evidenceIds":["e5"]}],"exceptions":[{"text":"Controls with fixed positions excluded.","evidenceIds":["e1"]}],"timing":[{"text":"The Directive applies up to and including 19 January 2027. Regulation (EU) 2023/1230 repeals it with effect from 20 January 2027 (Article 51(2)) and applies in general from that day; some of its articles apply on other dates (Article 54).","evidenceIds":["e6","e7"]},{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e8"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","Directive 2006/42/EC must be read with applicable national transposition and transition to Regulation (EU) 2023/1230. Manufacturer design and documentation duties are not automatically site employer duties. No executable rule.","The Belgian transposition of the Directive is not archived and was not read, so the Belgian rule itself is UNKNOWN. The corresponding requirement of Regulation (EU) 2023/1230 is not stated in this record."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-12-29","evidenceIds":["e10"],"note":"Article 26(1): Member States apply the provisions that transpose the Directive from 29 December 2009. The quoted passages of the Directive are original text in the archived consolidation, not marked as amended. The Belgian transposition is not archived, so its own start date is not verified."},"applicationUntil":{"status":"KNOWN","value":"2027-01-20","evidenceIds":["e6","e7","e9"],"note":"Exclusive: the last day is 19 January 2027. The date is the corrected one: the archived consolidation marks it C1, for the corrigendum in OJ L 169 of 4 July 2023, p. 35."},"transitional":[{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e8"]}],"verifiedOn":"2026-12-26"}}
```

## lk-e6d123af-b0a2-42de-9a65-c52e7c89d51b

- inputSha256: `607fab1b0543e82e5dc934dc7d5dc621637f0f5ba3537defc2174f319798d24e`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-70d911b07c1b2c4e88260444 (context), eu-machinery-directive-2006-42/p-241683d68744746965522f25 (cited), eu-machinery-directive-2006-42/p-4d4234b5a2521172750695ef (context), eu-machinery-directive-2006-42/p-cf7e10c38af4cbed54665323 (context), eu-machinery-directive-2006-42/p-a0b6022b364b868c51102e32 (cited), eu-machinery-directive-2006-42/p-438178ace560d7657e1cf38e (context), eu-machinery-regulation-2023-1230/p-58f086783b2cfe1429105f78 (context), eu-machinery-regulation-2023-1230/p-26ead602469a1923ba8f064a (cited), eu-machinery-regulation-2023-1230/p-bd60525390b43d8906f5cfe8 (cited), eu-machinery-regulation-2023-1230/p-ab77056e3d31317fb839b4f1 (context), eu-machinery-regulation-2023-1230/p-a06daab11490f2b92f419673 (cited), eu-machinery-regulation-2023-1230/p-675aef8eeba53e2d08597e00 (context), eu-machinery-regulation-2023-1230/p-db41a88cfdc049dcde96a703 (context), eu-machinery-regulation-2023-1230/p-134b4650c569fd5d76d35979 (cited), eu-machinery-regulation-2023-1230/p-909fa74a6da28427fa26b1fa (context), eu-machinery-directive-2006-42/p-c5d9aa3c950b8ca397067b2a (context), eu-machinery-directive-2006-42/p-1cca5de0d8dd87bf6fa9d5bb (cited), eu-machinery-directive-2006-42/p-bb8064710bb3c640aaf123ed (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e6d123af-b0a2-42de-9a65-c52e7c89d51b","kind":"obligation","title":"Directive: EC declaration identifies technical file compiler (applies until 19 January 2027)","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-241683d68744746965522f25","quote":"naam en adres van degene die gemachtigd is het technisch dossier samen te stellen; deze persoon moet in de Gemeenschap gevestigd zijn;"},{"id":"e2","sourceId":"eu-machinery-directive-2006-42","passageId":"p-a0b6022b364b868c51102e32","quote":"De fabrikant of diens gemachtigde moet, alvorens een machine in de handel te brengen en/of in bedrijf te stellen:"},{"id":"e3","sourceId":"eu-machinery-directive-2006-42","passageId":"p-a0b6022b364b868c51102e32","quote":"de EG-verklaring van overeenstemming opstellen overeenkomstig bijlage II, deel 1, onder A, en zeker stellen dat deze de machine vergezelt;"},{"id":"e4","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-26ead602469a1923ba8f064a","quote":"Richtlijn 2006/42/EG wordt met ingang van ►C1 20 januari 2027 ◄ ingetrokken."},{"id":"e5","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a06daab11490f2b92f419673","quote":"Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ ."},{"id":"e6","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-bd60525390b43d8906f5cfe8","quote":"De lidstaten belemmeren niet dat producten die vóór ►C1 20 januari 2027 ◄ overeenkomstig Richtlijn 2006/42/EG in de handel zijn gebracht, op de markt worden aangeboden."},{"id":"e7","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-134b4650c569fd5d76d35979","quote":"Rectificatie, PB L 169, 4.7.2023, blz. 35 ((EU) 2023/1230)"},{"id":"e8","sourceId":"eu-machinery-directive-2006-42","passageId":"p-1cca5de0d8dd87bf6fa9d5bb","quote":"Zij passen die bepalingen toe met ingang van 29 december 2009."}],"actor":{"text":"Manufacturer or authorised representative drawing up the EC declaration of conformity","evidenceIds":["e1","e2","e3"]},"action":{"text":"Include in the EC declaration of conformity of the machinery the name and address of the person authorised to compile the technical file; that person must be established in the Community.","evidenceIds":["e1"]},"timing":[{"text":"Before the machinery is placed on the market and/or put into service (Article 5(1)).","evidenceIds":["e2"]},{"text":"The Directive applies up to and including 19 January 2027. Regulation (EU) 2023/1230 repeals it with effect from 20 January 2027 (Article 51(2)) and applies in general from that day; some of its articles apply on other dates (Article 54).","evidenceIds":["e4","e5"]},{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e6"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","Manufacturer product obligations; check Belgian implementation and machinery regulation transition. No executable rule.","The Belgian transposition of the Directive is not archived and was not read, so the Belgian rule itself is UNKNOWN. The corresponding requirement of Regulation (EU) 2023/1230 is not stated in this record.","Not stated here: for partly completed machinery the declaration of incorporation names the person authorised to compile the relevant technical documentation (Annex II, part 1, section B, point 2)."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-12-29","evidenceIds":["e8"],"note":"Article 26(1): Member States apply the provisions that transpose the Directive from 29 December 2009. The quoted passages of the Directive are original text in the archived consolidation, not marked as amended. The Belgian transposition is not archived, so its own start date is not verified."},"applicationUntil":{"status":"KNOWN","value":"2027-01-20","evidenceIds":["e4","e5","e7"],"note":"Exclusive: the last day is 19 January 2027. The date is the corrected one: the archived consolidation marks it C1, for the corrigendum in OJ L 169 of 4 July 2023, p. 35."},"transitional":[{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e6"]}],"verifiedOn":"2026-12-26"}}
```

## lk-e87132dc-5295-4211-8674-9c2fe451b7af

- inputSha256: `44617c4c5f4c0d3b324f2c18d8499877bd6f181a44e23c0b03e1893cb9d4870e`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-71d07508087de5c8675431d7 (context), eu-machinery-directive-2006-42/p-a8cf2320dd6bf00fd05b0266 (cited), eu-machinery-directive-2006-42/p-8eac84e920379f74701b5735 (context), eu-machinery-directive-2006-42/p-cf7e10c38af4cbed54665323 (context), eu-machinery-directive-2006-42/p-a0b6022b364b868c51102e32 (cited), eu-machinery-directive-2006-42/p-438178ace560d7657e1cf38e (context), eu-machinery-directive-2006-42/p-2cb9fcd940e7ce337e75082a (context), eu-machinery-directive-2006-42/p-dfff77513e205385d2080f6f (cited), eu-machinery-directive-2006-42/p-a431b80d0c0a20805d0e8622 (context), eu-machinery-regulation-2023-1230/p-58f086783b2cfe1429105f78 (context), eu-machinery-regulation-2023-1230/p-26ead602469a1923ba8f064a (cited), eu-machinery-regulation-2023-1230/p-bd60525390b43d8906f5cfe8 (cited), eu-machinery-regulation-2023-1230/p-ab77056e3d31317fb839b4f1 (context), eu-machinery-regulation-2023-1230/p-a06daab11490f2b92f419673 (cited), eu-machinery-regulation-2023-1230/p-675aef8eeba53e2d08597e00 (context), eu-machinery-regulation-2023-1230/p-db41a88cfdc049dcde96a703 (context), eu-machinery-regulation-2023-1230/p-134b4650c569fd5d76d35979 (cited), eu-machinery-regulation-2023-1230/p-909fa74a6da28427fa26b1fa (context), eu-machinery-directive-2006-42/p-c5d9aa3c950b8ca397067b2a (context), eu-machinery-directive-2006-42/p-1cca5de0d8dd87bf6fa9d5bb (cited), eu-machinery-directive-2006-42/p-bb8064710bb3c640aaf123ed (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e87132dc-5295-4211-8674-9c2fe451b7af","kind":"obligation","title":"Directive: sound emission measurement uncertainty (applies until 19 January 2027)","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-a8cf2320dd6bf00fd05b0266","quote":"Indien geluidsemissiewaarden worden vermeld, moeten de onzekerheidsfactoren in verband met deze waarden worden gespecificeerd. De bedrijfsomstandigheden van de machine tijdens de metingen en de voor de metingen gebruikte methoden, moeten worden beschreven."},{"id":"e2","sourceId":"eu-machinery-directive-2006-42","passageId":"p-a8cf2320dd6bf00fd05b0266","quote":"Als specifieke richtlijnen van de Gemeenschap andere voorschriften geven voor het meten van het geluidsdruk- of geluidsvermogenniveau, moeten deze richtlijnen worden toegepast en zijn de desbetreffende bepalingen van dit punt niet van toepassing"},{"id":"e3","sourceId":"eu-machinery-directive-2006-42","passageId":"p-a0b6022b364b868c51102e32","quote":"De fabrikant of diens gemachtigde moet, alvorens een machine in de handel te brengen en/of in bedrijf te stellen:"},{"id":"e4","sourceId":"eu-machinery-directive-2006-42","passageId":"p-a0b6022b364b868c51102e32","quote":"inzonderheid de noodzakelijke informatie verstrekken, zoals de gebruiksaanwijzing;"},{"id":"e5","sourceId":"eu-machinery-directive-2006-42","passageId":"p-dfff77513e205385d2080f6f","quote":"Iedere gebruiksaanwijzing moet, in voorkomend geval, ten minste de volgende informatie bevatten:"},{"id":"e6","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-26ead602469a1923ba8f064a","quote":"Richtlijn 2006/42/EG wordt met ingang van ►C1 20 januari 2027 ◄ ingetrokken."},{"id":"e7","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a06daab11490f2b92f419673","quote":"Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ ."},{"id":"e8","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-bd60525390b43d8906f5cfe8","quote":"De lidstaten belemmeren niet dat producten die vóór ►C1 20 januari 2027 ◄ overeenkomstig Richtlijn 2006/42/EG in de handel zijn gebracht, op de markt worden aangeboden."},{"id":"e9","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-134b4650c569fd5d76d35979","quote":"Rectificatie, PB L 169, 4.7.2023, blz. 35 ((EU) 2023/1230)"},{"id":"e10","sourceId":"eu-machinery-directive-2006-42","passageId":"p-1cca5de0d8dd87bf6fa9d5bb","quote":"Zij passen die bepalingen toe met ingang van 29 december 2009."}],"actor":{"text":"Manufacturer or authorised representative responsible for the machinery instructions.","evidenceIds":["e1","e3","e4"]},"action":{"text":"Where sound emission values are given in the instructions, specify the uncertainties for these values and describe the operating conditions of the machinery during measurement and the measuring methods used.","evidenceIds":["e1","e5"]},"exceptions":[{"text":"Where specific Community directives lay down other requirements for measuring sound pressure or sound power levels, those directives apply and the corresponding provisions of this point do not.","evidenceIds":["e2"]}],"timing":[{"text":"The Directive applies up to and including 19 January 2027. Regulation (EU) 2023/1230 repeals it with effect from 20 January 2027 (Article 51(2)) and applies in general from that day; some of its articles apply on other dates (Article 54).","evidenceIds":["e6","e7"]},{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e8"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role and applicable version; empty exceptions does not establish that none exist.","Manufacturer product obligations; check Belgian implementation and machinery regulation transition. No executable rule.","The Belgian transposition of the Directive is not archived and was not read, so the Belgian rule itself is UNKNOWN. The corresponding requirement of Regulation (EU) 2023/1230 is not stated in this record."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-12-29","evidenceIds":["e10"],"note":"Article 26(1): Member States apply the provisions that transpose the Directive from 29 December 2009. The quoted passages of the Directive are original text in the archived consolidation, not marked as amended. The Belgian transposition is not archived, so its own start date is not verified."},"applicationUntil":{"status":"KNOWN","value":"2027-01-20","evidenceIds":["e6","e7","e9"],"note":"Exclusive: the last day is 19 January 2027. The date is the corrected one: the archived consolidation marks it C1, for the corrigendum in OJ L 169 of 4 July 2023, p. 35."},"transitional":[{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e8"]}],"verifiedOn":"2026-12-26"}}
```

## lk-ea8a7c63-ec21-426a-b6e8-90d8f4ea6131

- inputSha256: `f88c8a7f28bc885cdecf9b4d3faad533019d62c39b323eb8731a6289fae5f724`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-a431b80d0c0a20805d0e8622 (context), eu-machinery-directive-2006-42/p-71d07508087de5c8675431d7 (cited), eu-machinery-directive-2006-42/p-a8cf2320dd6bf00fd05b0266 (cited), eu-machinery-directive-2006-42/p-cf7e10c38af4cbed54665323 (context), eu-machinery-directive-2006-42/p-a0b6022b364b868c51102e32 (cited), eu-machinery-directive-2006-42/p-438178ace560d7657e1cf38e (context), eu-machinery-directive-2006-42/p-2cb9fcd940e7ce337e75082a (context), eu-machinery-directive-2006-42/p-dfff77513e205385d2080f6f (cited), eu-machinery-directive-2006-42/p-8eac84e920379f74701b5735 (context), eu-machinery-regulation-2023-1230/p-58f086783b2cfe1429105f78 (context), eu-machinery-regulation-2023-1230/p-26ead602469a1923ba8f064a (cited), eu-machinery-regulation-2023-1230/p-bd60525390b43d8906f5cfe8 (cited), eu-machinery-regulation-2023-1230/p-ab77056e3d31317fb839b4f1 (context), eu-machinery-regulation-2023-1230/p-a06daab11490f2b92f419673 (cited), eu-machinery-regulation-2023-1230/p-675aef8eeba53e2d08597e00 (context), eu-machinery-regulation-2023-1230/p-db41a88cfdc049dcde96a703 (context), eu-machinery-regulation-2023-1230/p-134b4650c569fd5d76d35979 (cited), eu-machinery-regulation-2023-1230/p-909fa74a6da28427fa26b1fa (context), eu-machinery-directive-2006-42/p-c5d9aa3c950b8ca397067b2a (context), eu-machinery-directive-2006-42/p-1cca5de0d8dd87bf6fa9d5bb (cited), eu-machinery-directive-2006-42/p-bb8064710bb3c640aaf123ed (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ea8a7c63-ec21-426a-b6e8-90d8f4ea6131","kind":"threshold","title":"Machinery instructions: A-weighted sound emission pressure (applies until 19 January 2027)","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-71d07508087de5c8675431d7","quote":"de A-gewogen geluidsemissiedruk op de werkplekken, voorzover deze hoger is dan 70 dB(A); als het niveau lager of gelijk is aan 70 dB(A), dan moet dit worden vermeld,"},{"id":"e2","sourceId":"eu-machinery-directive-2006-42","passageId":"p-a0b6022b364b868c51102e32","quote":"De fabrikant of diens gemachtigde moet, alvorens een machine in de handel te brengen en/of in bedrijf te stellen:"},{"id":"e3","sourceId":"eu-machinery-directive-2006-42","passageId":"p-a0b6022b364b868c51102e32","quote":"inzonderheid de noodzakelijke informatie verstrekken, zoals de gebruiksaanwijzing;"},{"id":"e4","sourceId":"eu-machinery-directive-2006-42","passageId":"p-dfff77513e205385d2080f6f","quote":"Iedere gebruiksaanwijzing moet, in voorkomend geval, ten minste de volgende informatie bevatten:"},{"id":"e5","sourceId":"eu-machinery-directive-2006-42","passageId":"p-a8cf2320dd6bf00fd05b0266","quote":"Deze waarden worden hetzij voor de betrokken machine reëel gemeten, hetzij vastgesteld uitgaande van metingen bij een technisch vergelijkbare machine die representatief is voor de te fabriceren machine."},{"id":"e6","sourceId":"eu-machinery-directive-2006-42","passageId":"p-a8cf2320dd6bf00fd05b0266","quote":"Wanneer de werkplek of werkplekken niet of niet kunnen worden bepaald, moet de meting van het A-gewogen geluidsdrukniveau worden verricht op 1 m van het machine-oppervlak en op een hoogte van 1,60 m boven het grondvlak of het toegangsplatform. De positie en de waarde van de maximale geluidsdruk moeten worden aangegeven."},{"id":"e7","sourceId":"eu-machinery-directive-2006-42","passageId":"p-a8cf2320dd6bf00fd05b0266","quote":"Als specifieke richtlijnen van de Gemeenschap andere voorschriften geven voor het meten van het geluidsdruk- of geluidsvermogenniveau, moeten deze richtlijnen worden toegepast en zijn de desbetreffende bepalingen van dit punt niet van toepassing;"},{"id":"e8","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-26ead602469a1923ba8f064a","quote":"Richtlijn 2006/42/EG wordt met ingang van ►C1 20 januari 2027 ◄ ingetrokken."},{"id":"e9","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a06daab11490f2b92f419673","quote":"Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ ."},{"id":"e10","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-bd60525390b43d8906f5cfe8","quote":"De lidstaten belemmeren niet dat producten die vóór ►C1 20 januari 2027 ◄ overeenkomstig Richtlijn 2006/42/EG in de handel zijn gebracht, op de markt worden aangeboden."},{"id":"e11","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-134b4650c569fd5d76d35979","quote":"Rectificatie, PB L 169, 4.7.2023, blz. 35 ((EU) 2023/1230)"},{"id":"e12","sourceId":"eu-machinery-directive-2006-42","passageId":"p-1cca5de0d8dd87bf6fa9d5bb","quote":"Zij passen die bepalingen toe met ingang van 29 december 2009."}],"actor":{"text":"Manufacturer or authorised representative responsible for the machinery instructions.","evidenceIds":["e1","e2","e3"]},"action":{"text":"State in the instructions the A-weighted emission sound pressure level at workstations where it exceeds 70 dB(A); where it does not exceed 70 dB(A), state that fact. The value is either measured on the machinery itself or established from measurements on technically comparable machinery that is representative of the machinery to be produced.","evidenceIds":["e1","e4","e5"]},"conditions":[{"text":"Where the workstations are not or cannot be defined, the A-weighted sound pressure level must be measured at 1 m from the surface of the machinery and at 1.60 m above the floor or access platform. The position and value of the maximum sound pressure must then be indicated.","evidenceIds":["e6"]}],"exceptions":[{"text":"Where specific Community directives lay down other requirements for measuring sound pressure or sound power levels, those directives apply and the corresponding provisions of this point do not.","evidenceIds":["e7"]}],"timing":[{"text":"The Directive applies up to and including 19 January 2027. Regulation (EU) 2023/1230 repeals it with effect from 20 January 2027 (Article 51(2)) and applies in general from that day; some of its articles apply on other dates (Article 54).","evidenceIds":["e8","e9"]},{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e10"]}],"quantities":[{"text":"70 dB(A), emission sound pressure at workplaces; not a worker exposure limit.","evidenceIds":["e1"]},{"text":"1 m from the machinery surface and 1.60 m above the floor or access platform: measuring position where workstations are not or cannot be defined.","evidenceIds":["e6"]}],"limitations":["Unreviewed research from selected archived passages of P1-006; not exhaustive. Empty exceptions does not establish that none exist. Verify surrounding provisions, scope, role, applicable version and Belgian implementation before use.","Directive product/design or conformity obligations; do not infer a general employer inspection obligation. Check the transition to Regulation (EU) 2023/1230, generally applicable 20 January 2027, and transitional provisions.","The Belgian transposition of the Directive is not archived and was not read, so the Belgian rule itself is UNKNOWN. The corresponding requirement of Regulation (EU) 2023/1230 is not stated in this record."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-12-29","evidenceIds":["e12"],"note":"Article 26(1): Member States apply the provisions that transpose the Directive from 29 December 2009. The quoted passages of the Directive are original text in the archived consolidation, not marked as amended. The Belgian transposition is not archived, so its own start date is not verified."},"applicationUntil":{"status":"KNOWN","value":"2027-01-20","evidenceIds":["e8","e9","e11"],"note":"Exclusive: the last day is 19 January 2027. The date is the corrected one: the archived consolidation marks it C1, for the corrigendum in OJ L 169 of 4 July 2023, p. 35."},"transitional":[{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e10"]}],"verifiedOn":"2026-12-26"}}
```

## lk-ec121e96-ec45-4df8-92c7-aa9e2ca53801

- inputSha256: `2322984ccaa2ec8b2a450a73836c4203a71f39b9872d714eff9bd1c337ec37ff`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-8d72dc514ad8421b5ebc8f12 (context), eu-machinery-directive-2006-42/p-755e353b8734af93a09a6378 (cited), eu-machinery-directive-2006-42/p-cbc1b5ad6526b973ee4cc019 (context), eu-machinery-directive-2006-42/p-714b1e2d02c98a6600f7bfe6 (context), eu-machinery-directive-2006-42/p-c916cc9bf09ef413d5277737 (cited), eu-machinery-directive-2006-42/p-b74e077bb31d691715595e41 (context), eu-machinery-regulation-2023-1230/p-58f086783b2cfe1429105f78 (context), eu-machinery-regulation-2023-1230/p-26ead602469a1923ba8f064a (cited), eu-machinery-regulation-2023-1230/p-bd60525390b43d8906f5cfe8 (cited), eu-machinery-regulation-2023-1230/p-ab77056e3d31317fb839b4f1 (context), eu-machinery-regulation-2023-1230/p-a06daab11490f2b92f419673 (cited), eu-machinery-regulation-2023-1230/p-675aef8eeba53e2d08597e00 (context), eu-machinery-regulation-2023-1230/p-db41a88cfdc049dcde96a703 (context), eu-machinery-regulation-2023-1230/p-134b4650c569fd5d76d35979 (cited), eu-machinery-regulation-2023-1230/p-909fa74a6da28427fa26b1fa (context), eu-machinery-directive-2006-42/p-c5d9aa3c950b8ca397067b2a (context), eu-machinery-directive-2006-42/p-1cca5de0d8dd87bf6fa9d5bb (cited), eu-machinery-directive-2006-42/p-bb8064710bb3c640aaf123ed (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ec121e96-ec45-4df8-92c7-aa9e2ca53801","kind":"obligation","title":"Directive: safe assembly instructions for partly completed machinery (applies until 19 January 2027)","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-755e353b8734af93a09a6378","quote":"De montagehandleiding voor een niet voltooide machine moet een beschrijving bevatten van de voorwaarden waaraan moet worden voldaan om een correcte assemblage met de uiteindelijke machine mogelijk te maken zonder dat de veiligheid en gezondheid in gevaar worden gebracht."},{"id":"e2","sourceId":"eu-machinery-directive-2006-42","passageId":"p-c916cc9bf09ef413d5277737","quote":"De fabrikant of diens gemachtigde moet, alvorens een niet voltooide machine in de handel te brengen, zich ervan vergewissen dat:"},{"id":"e3","sourceId":"eu-machinery-directive-2006-42","passageId":"p-c916cc9bf09ef413d5277737","quote":"de montagehandleiding zoals beschreven in bijlage VI wordt opgesteld;"},{"id":"e4","sourceId":"eu-machinery-directive-2006-42","passageId":"p-c916cc9bf09ef413d5277737","quote":"De montagehandleiding en de inbouwverklaring moeten bij de niet voltooide machine zijn gevoegd totdat de inbouw is geschied, en vervolgens deel uitmaken van het technische dossier van de afgewerkte machine."},{"id":"e5","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-26ead602469a1923ba8f064a","quote":"Richtlijn 2006/42/EG wordt met ingang van ►C1 20 januari 2027 ◄ ingetrokken."},{"id":"e6","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a06daab11490f2b92f419673","quote":"Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ ."},{"id":"e7","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-bd60525390b43d8906f5cfe8","quote":"De lidstaten belemmeren niet dat producten die vóór ►C1 20 januari 2027 ◄ overeenkomstig Richtlijn 2006/42/EG in de handel zijn gebracht, op de markt worden aangeboden."},{"id":"e8","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-134b4650c569fd5d76d35979","quote":"Rectificatie, PB L 169, 4.7.2023, blz. 35 ((EU) 2023/1230)"},{"id":"e9","sourceId":"eu-machinery-directive-2006-42","passageId":"p-1cca5de0d8dd87bf6fa9d5bb","quote":"Zij passen die bepalingen toe met ingang van 29 december 2009."}],"actor":{"text":"Manufacturer or authorised representative of partly completed machinery.","evidenceIds":["e1","e2","e3"]},"action":{"text":"Include in the assembly instructions a description of the conditions that must be met for correct assembly with the final machinery without compromising health and safety.","evidenceIds":["e1"]},"timing":[{"text":"The assembly instructions must be drawn up before the partly completed machinery is placed on the market. They accompany it until it is incorporated and then form part of the technical file of the final machinery (Article 13).","evidenceIds":["e2","e3","e4"]},{"text":"The Directive applies up to and including 19 January 2027. Regulation (EU) 2023/1230 repeals it with effect from 20 January 2027 (Article 51(2)) and applies in general from that day; some of its articles apply on other dates (Article 54).","evidenceIds":["e5","e6"]},{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e7"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","Manufacturer product obligations; check Belgian implementation and machinery regulation transition. No executable rule.","The Belgian transposition of the Directive is not archived and was not read, so the Belgian rule itself is UNKNOWN. The corresponding requirement of Regulation (EU) 2023/1230 is not stated in this record.","Not stated here: the assembly instructions must be written in an official Community language acceptable to the manufacturer of the machinery in which the partly completed machinery will be incorporated, or its authorised representative (Annex VI, second paragraph). The other documents of Article 13 are in lk-6a2f147d-a39d-4c72-9b56-8e21d4f9a015."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-12-29","evidenceIds":["e9"],"note":"Article 26(1): Member States apply the provisions that transpose the Directive from 29 December 2009. The quoted passages of the Directive are original text in the archived consolidation, not marked as amended. The Belgian transposition is not archived, so its own start date is not verified."},"applicationUntil":{"status":"KNOWN","value":"2027-01-20","evidenceIds":["e5","e6","e8"],"note":"Exclusive: the last day is 19 January 2027. The date is the corrected one: the archived consolidation marks it C1, for the corrigendum in OJ L 169 of 4 July 2023, p. 35."},"transitional":[{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e7"]}],"verifiedOn":"2026-12-26"}}
```

## lk-f2c84468-7305-4db4-bc60-1390c9649a77

- inputSha256: `68e05be0664b090df8af18d921904d678e75053836e9f954046b8f4183d727c8`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-9898ac6a79d5f076470ac7ac (context), eu-machinery-directive-2006-42/p-30cec0516e9f0e7000be71c8 (cited), eu-machinery-directive-2006-42/p-b22e0002183a0e61222d75ab (context), eu-machinery-regulation-2023-1230/p-58f086783b2cfe1429105f78 (context), eu-machinery-regulation-2023-1230/p-26ead602469a1923ba8f064a (cited), eu-machinery-regulation-2023-1230/p-bd60525390b43d8906f5cfe8 (cited), eu-machinery-regulation-2023-1230/p-ab77056e3d31317fb839b4f1 (context), eu-machinery-regulation-2023-1230/p-a06daab11490f2b92f419673 (cited), eu-machinery-regulation-2023-1230/p-675aef8eeba53e2d08597e00 (context), eu-machinery-regulation-2023-1230/p-db41a88cfdc049dcde96a703 (context), eu-machinery-regulation-2023-1230/p-134b4650c569fd5d76d35979 (cited), eu-machinery-regulation-2023-1230/p-909fa74a6da28427fa26b1fa (context), eu-machinery-regulation-2023-1230/p-49d3530850faec79943018a5 (context), eu-machinery-regulation-2023-1230/p-b3ad709470042de5f5b142d1 (cited), eu-machinery-regulation-2023-1230/p-3e3e9852e8b16d78265f85ec (context), eu-machinery-directive-2006-42/p-c5d9aa3c950b8ca397067b2a (context), eu-machinery-directive-2006-42/p-1cca5de0d8dd87bf6fa9d5bb (cited), eu-machinery-directive-2006-42/p-bb8064710bb3c640aaf123ed (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f2c84468-7305-4db4-bc60-1390c9649a77","kind":"obligation","title":"Directive: lifting load retention after power loss (applies until 19 January 2027)","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-30cec0516e9f0e7000be71c8","quote":"De machine moet zo zijn ontworpen en gebouwd dat de lasten niet op gevaarlijke wijze uit hun baan of onverwachts in een vrije val kunnen geraken wanneer de krachtbron geheel of gedeeltelijk uitvalt of zelfs wanneer de bediener ophoudt de machine te bedienen."},{"id":"e2","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-26ead602469a1923ba8f064a","quote":"Richtlijn 2006/42/EG wordt met ingang van ►C1 20 januari 2027 ◄ ingetrokken."},{"id":"e3","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a06daab11490f2b92f419673","quote":"Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ ."},{"id":"e4","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-bd60525390b43d8906f5cfe8","quote":"De lidstaten belemmeren niet dat producten die vóór ►C1 20 januari 2027 ◄ overeenkomstig Richtlijn 2006/42/EG in de handel zijn gebracht, op de markt worden aangeboden."},{"id":"e5","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-134b4650c569fd5d76d35979","quote":"Rectificatie, PB L 169, 4.7.2023, blz. 35 ((EU) 2023/1230)"},{"id":"e6","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-b3ad709470042de5f5b142d1","quote":"Machines en verwante producten moeten zo zijn ontworpen en gebouwd dat de lasten niet op gevaarlijke wijze uit hun baan of onverwachts in een vrije val kunnen geraken, zelfs niet wanneer de krachtbron geheel of gedeeltelijk uitvalt of wanneer de bediener ophoudt de machine te bedienen."},{"id":"e7","sourceId":"eu-machinery-directive-2006-42","passageId":"p-1cca5de0d8dd87bf6fa9d5bb","quote":"Zij passen die bepalingen toe met ingang van 29 december 2009."}],"actor":{"text":"Manufacturer or authorised representative within the scope of the cited machinery directive provision","evidenceIds":["e1"]},"action":{"text":"Design machinery so loads cannot dangerously leave their path or unexpectedly free-fall during total or partial power failure or when operator ceases operating it.","evidenceIds":["e1"]},"timing":[{"text":"The Directive applies up to and including 19 January 2027. Regulation (EU) 2023/1230 repeals it with effect from 20 January 2027 (Article 51(2)) and applies in general from that day; some of its articles apply on other dates (Article 54).","evidenceIds":["e2","e3"]},{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e4"]},{"text":"From 20 January 2027 the corresponding requirement is point 4.1.2.6(c) of Annex III to Regulation (EU) 2023/1230, with the same content for machinery and related products (recorded in lk-a5dd84a4-3788-46a1-8884-2e770553c1d9).","evidenceIds":["e6"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","Directive 2006/42/EC is addressed to the Member States; the Belgian transposition is not archived and was not read, so the Belgian rule itself is UNKNOWN. Manufacturer design and documentation duties are not automatically site employer duties. No executable rule.","LR5 improvement 2026-12-26: the end of application of the Directive (Regulation (EU) 2023/1230 Articles 51(2) and 54), the Article 52(1) transition and the corresponding Regulation point are stated. The successor point rests on a comparison of the two archived texts, which use the same point number."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-12-29","evidenceIds":["e7"],"note":"Article 26(1): Member States apply the provisions that transpose the Directive from 29 December 2009. The quoted passages of the Directive are original text in the archived consolidation, not marked as amended. The Belgian transposition is not archived, so its own start date is not verified."},"applicationUntil":{"status":"KNOWN","value":"2027-01-20","evidenceIds":["e2","e3","e5"],"note":"Exclusive: the last day is 19 January 2027. The date is the corrected one: the archived consolidation marks it C1, for the corrigendum in OJ L 169 of 4 July 2023, p. 35."},"verifiedOn":"2026-12-26"}}
```

## lk-f2dd1634-c6f5-4db4-b0f2-4d172df1b62e

- inputSha256: `e854ff32840df61d52721efe2a555760f3f80209da1541137d38114d7a799454`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-f035a7b7ccec3d744a6c5cea (context), eu-machinery-directive-2006-42/p-78ba41d93c7fd1f22faeee60 (cited), eu-machinery-directive-2006-42/p-851996009f9512abcb30cabd (context), eu-machinery-regulation-2023-1230/p-58f086783b2cfe1429105f78 (context), eu-machinery-regulation-2023-1230/p-26ead602469a1923ba8f064a (cited), eu-machinery-regulation-2023-1230/p-bd60525390b43d8906f5cfe8 (cited), eu-machinery-regulation-2023-1230/p-ab77056e3d31317fb839b4f1 (context), eu-machinery-regulation-2023-1230/p-a06daab11490f2b92f419673 (cited), eu-machinery-regulation-2023-1230/p-675aef8eeba53e2d08597e00 (context), eu-machinery-regulation-2023-1230/p-db41a88cfdc049dcde96a703 (context), eu-machinery-regulation-2023-1230/p-134b4650c569fd5d76d35979 (cited), eu-machinery-regulation-2023-1230/p-909fa74a6da28427fa26b1fa (context), eu-machinery-regulation-2023-1230/p-43e020f01514d9e143ea46b9 (context), eu-machinery-regulation-2023-1230/p-b764e56f1e9ffee04e66bd25 (cited), eu-machinery-regulation-2023-1230/p-66e9b21b2aecce1ee3e7ffb4 (context), eu-machinery-directive-2006-42/p-c5d9aa3c950b8ca397067b2a (context), eu-machinery-directive-2006-42/p-1cca5de0d8dd87bf6fa9d5bb (cited), eu-machinery-directive-2006-42/p-bb8064710bb3c640aaf123ed (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f2dd1634-c6f5-4db4-b0f2-4d172df1b62e","kind":"obligation","title":"Directive: lifting instructions for insufficient direct visibility (applies until 19 January 2027)","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-78ba41d93c7fd1f22faeee60","quote":"de werkwijze die moet worden gevolgd indien het rechtstreekse zicht dat de bediener op de last heeft, niet toereikend is;"},{"id":"e2","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-26ead602469a1923ba8f064a","quote":"Richtlijn 2006/42/EG wordt met ingang van ►C1 20 januari 2027 ◄ ingetrokken."},{"id":"e3","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a06daab11490f2b92f419673","quote":"Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ ."},{"id":"e4","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-bd60525390b43d8906f5cfe8","quote":"De lidstaten belemmeren niet dat producten die vóór ►C1 20 januari 2027 ◄ overeenkomstig Richtlijn 2006/42/EG in de handel zijn gebracht, op de markt worden aangeboden."},{"id":"e5","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-134b4650c569fd5d76d35979","quote":"Rectificatie, PB L 169, 4.7.2023, blz. 35 ((EU) 2023/1230)"},{"id":"e6","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-b764e56f1e9ffee04e66bd25","quote":"de werkwijze die moet worden gevolgd, met name indien het rechtstreekse zicht dat de bediener op de last heeft, niet toereikend is;"},{"id":"e7","sourceId":"eu-machinery-directive-2006-42","passageId":"p-1cca5de0d8dd87bf6fa9d5bb","quote":"Zij passen die bepalingen toe met ingang van 29 december 2009."}],"actor":{"text":"Manufacturer preparing lifting machinery instructions","evidenceIds":["e1"]},"action":{"text":"Describe the procedure to follow when the operator's direct view of the load is insufficient.","evidenceIds":["e1"]},"timing":[{"text":"The Directive applies up to and including 19 January 2027. Regulation (EU) 2023/1230 repeals it with effect from 20 January 2027 (Article 51(2)) and applies in general from that day; some of its articles apply on other dates (Article 54).","evidenceIds":["e2","e3"]},{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e4"]},{"text":"From 20 January 2027 the corresponding requirement is point 4.4.2(c) of Annex III to Regulation (EU) 2023/1230: the instructions must give the operating method to be followed, in particular where the operator’s direct view of the load is insufficient.","evidenceIds":["e6"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","Manufacturer product obligation. Directive 2006/42/EC is addressed to the Member States; the Belgian transposition is not archived and was not read, so the Belgian rule itself is UNKNOWN. No executable rule.","LR5 improvement 2026-12-26: the end of application of the Directive (Regulation (EU) 2023/1230 Articles 51(2) and 54), the Article 52(1) transition and the corresponding Regulation point are stated. The successor point rests on a comparison of the two archived texts, which use the same point number."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-12-29","evidenceIds":["e7"],"note":"Article 26(1): Member States apply the provisions that transpose the Directive from 29 December 2009. The quoted passages of the Directive are original text in the archived consolidation, not marked as amended. The Belgian transposition is not archived, so its own start date is not verified."},"applicationUntil":{"status":"KNOWN","value":"2027-01-20","evidenceIds":["e2","e3","e5"],"note":"Exclusive: the last day is 19 January 2027. The date is the corrected one: the archived consolidation marks it C1, for the corrigendum in OJ L 169 of 4 July 2023, p. 35."},"verifiedOn":"2026-12-26"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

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

### eu-machinery-directive-2006-42 p-59ebe0960a9fea20794eae1d (context by lk-a94a01d1-65d7-420c-95e3-1acee5ef4d4b, lk-c81faafb-b7f2-4c63-ab5d-07760c41fdba, lk-d847f682-d00d-4c44-849b-4b89ef732c61)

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

### eu-machinery-directive-2006-42 p-e3a40ed350dc690956c1f770 (context by lk-a94a01d1-65d7-420c-95e3-1acee5ef4d4b, lk-a9cdccf9-caf4-43c7-8cca-9e97b2407596, lk-c81faafb-b7f2-4c63-ab5d-07760c41fdba, lk-e269a1ac-f9cb-4b6c-a821-35b8068c891a, lk-e34af287-c91e-49db-8572-e6e8d1b72bc8)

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

### eu-machinery-directive-2006-42 p-59600590ae86543e3ea22cbb (cited by lk-a94a01d1-65d7-420c-95e3-1acee5ef4d4b, lk-a9cdccf9-caf4-43c7-8cca-9e97b2407596, lk-c81faafb-b7f2-4c63-ab5d-07760c41fdba, lk-e269a1ac-f9cb-4b6c-a821-35b8068c891a, lk-e34af287-c91e-49db-8572-e6e8d1b72bc8)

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

### eu-machinery-directive-2006-42 p-a27051d422b400d1e9eb18f8 (cited by lk-a94a01d1-65d7-420c-95e3-1acee5ef4d4b, lk-a9cdccf9-caf4-43c7-8cca-9e97b2407596, lk-c81faafb-b7f2-4c63-ab5d-07760c41fdba, lk-e269a1ac-f9cb-4b6c-a821-35b8068c891a, lk-e34af287-c91e-49db-8572-e6e8d1b72bc8)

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

### eu-machinery-regulation-2023-1230 p-58f086783b2cfe1429105f78 (context by lk-a94a01d1-65d7-420c-95e3-1acee5ef4d4b, lk-a9cdccf9-caf4-43c7-8cca-9e97b2407596, lk-ac12e59a-3b47-4441-96ae-508a1ada48d6, lk-acec0dbd-ab0e-4dc9-8aa2-913a93f09b9e, lk-b2b131dd-91a6-437b-b967-167a7c216195, lk-c0bc443d-5410-4be6-8977-798ae5222056, lk-c6afcd70-1bf3-4f4a-af89-87725f5294db, lk-c81faafb-b7f2-4c63-ab5d-07760c41fdba, lk-d2b2c4f6-fc87-4c33-9ef9-78928f8503d8, lk-d34183e1-c060-45d3-bc11-06835b259b8a, lk-d847f682-d00d-4c44-849b-4b89ef732c61, lk-e095b416-c2d8-41cd-a41e-40f393291799, lk-e269a1ac-f9cb-4b6c-a821-35b8068c891a, lk-e34af287-c91e-49db-8572-e6e8d1b72bc8, lk-e6d123af-b0a2-42de-9a65-c52e7c89d51b, lk-e87132dc-5295-4211-8674-9c2fe451b7af, lk-ea8a7c63-ec21-426a-b6e8-90d8f4ea6131, lk-ec121e96-ec45-4df8-92c7-aa9e2ca53801, lk-f2c84468-7305-4db4-bc60-1390c9649a77, lk-f2dd1634-c6f5-4db4-b0f2-4d172df1b62e)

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

### eu-machinery-regulation-2023-1230 p-26ead602469a1923ba8f064a (cited by lk-a94a01d1-65d7-420c-95e3-1acee5ef4d4b, lk-a9cdccf9-caf4-43c7-8cca-9e97b2407596, lk-ac12e59a-3b47-4441-96ae-508a1ada48d6, lk-acec0dbd-ab0e-4dc9-8aa2-913a93f09b9e, lk-b2b131dd-91a6-437b-b967-167a7c216195, lk-c0bc443d-5410-4be6-8977-798ae5222056, lk-c6afcd70-1bf3-4f4a-af89-87725f5294db, lk-c81faafb-b7f2-4c63-ab5d-07760c41fdba, lk-d2b2c4f6-fc87-4c33-9ef9-78928f8503d8, lk-d34183e1-c060-45d3-bc11-06835b259b8a, lk-d847f682-d00d-4c44-849b-4b89ef732c61, lk-e095b416-c2d8-41cd-a41e-40f393291799, lk-e269a1ac-f9cb-4b6c-a821-35b8068c891a, lk-e34af287-c91e-49db-8572-e6e8d1b72bc8, lk-e6d123af-b0a2-42de-9a65-c52e7c89d51b, lk-e87132dc-5295-4211-8674-9c2fe451b7af, lk-ea8a7c63-ec21-426a-b6e8-90d8f4ea6131, lk-ec121e96-ec45-4df8-92c7-aa9e2ca53801, lk-f2c84468-7305-4db4-bc60-1390c9649a77, lk-f2dd1634-c6f5-4db4-b0f2-4d172df1b62e)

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

### eu-machinery-regulation-2023-1230 p-bd60525390b43d8906f5cfe8 (cited by lk-a94a01d1-65d7-420c-95e3-1acee5ef4d4b, lk-a9cdccf9-caf4-43c7-8cca-9e97b2407596, lk-ac12e59a-3b47-4441-96ae-508a1ada48d6, lk-acec0dbd-ab0e-4dc9-8aa2-913a93f09b9e, lk-b2b131dd-91a6-437b-b967-167a7c216195, lk-c0bc443d-5410-4be6-8977-798ae5222056, lk-c6afcd70-1bf3-4f4a-af89-87725f5294db, lk-c81faafb-b7f2-4c63-ab5d-07760c41fdba, lk-d2b2c4f6-fc87-4c33-9ef9-78928f8503d8, lk-d34183e1-c060-45d3-bc11-06835b259b8a, lk-d847f682-d00d-4c44-849b-4b89ef732c61, lk-e095b416-c2d8-41cd-a41e-40f393291799, lk-e269a1ac-f9cb-4b6c-a821-35b8068c891a, lk-e34af287-c91e-49db-8572-e6e8d1b72bc8, lk-e6d123af-b0a2-42de-9a65-c52e7c89d51b, lk-e87132dc-5295-4211-8674-9c2fe451b7af, lk-ea8a7c63-ec21-426a-b6e8-90d8f4ea6131, lk-ec121e96-ec45-4df8-92c7-aa9e2ca53801, lk-f2c84468-7305-4db4-bc60-1390c9649a77, lk-f2dd1634-c6f5-4db4-b0f2-4d172df1b62e)

```text
Artikel 52
Overgangsbepalingen
1.
De lidstaten belemmeren niet dat producten die vóór ►C1 20 januari 2027 ◄ overeenkomstig Richtlijn 2006/42/EG in de handel zijn gebracht, op de markt worden aangeboden. Hoofdstuk VI van deze verordening is echter met ingang van ►C1 19 juli 2023 ◄ in plaats van artikel 11 van Richtlijn 2006/42/EG van overeenkomstige toepassing op dergelijke producten, met inbegrip van producten waarvoor al een procedure overeenkomstig dat artikel is ingeleid.
2.
Certificaten van EG-typeonderzoek en goedkeuringsbesluiten die overeenkomstig artikel 12 van Richtlijn 2006/42/EG zijn afgegeven, blijven geldig totdat zij verstrijken.
```

### eu-machinery-regulation-2023-1230 p-ab77056e3d31317fb839b4f1 (context by lk-a94a01d1-65d7-420c-95e3-1acee5ef4d4b, lk-a9cdccf9-caf4-43c7-8cca-9e97b2407596, lk-ac12e59a-3b47-4441-96ae-508a1ada48d6, lk-acec0dbd-ab0e-4dc9-8aa2-913a93f09b9e, lk-b2b131dd-91a6-437b-b967-167a7c216195, lk-c0bc443d-5410-4be6-8977-798ae5222056, lk-c6afcd70-1bf3-4f4a-af89-87725f5294db, lk-c81faafb-b7f2-4c63-ab5d-07760c41fdba, lk-d2b2c4f6-fc87-4c33-9ef9-78928f8503d8, lk-d34183e1-c060-45d3-bc11-06835b259b8a, lk-d847f682-d00d-4c44-849b-4b89ef732c61, lk-e095b416-c2d8-41cd-a41e-40f393291799, lk-e269a1ac-f9cb-4b6c-a821-35b8068c891a, lk-e34af287-c91e-49db-8572-e6e8d1b72bc8, lk-e6d123af-b0a2-42de-9a65-c52e7c89d51b, lk-e87132dc-5295-4211-8674-9c2fe451b7af, lk-ea8a7c63-ec21-426a-b6e8-90d8f4ea6131, lk-ec121e96-ec45-4df8-92c7-aa9e2ca53801, lk-f2c84468-7305-4db4-bc60-1390c9649a77, lk-f2dd1634-c6f5-4db4-b0f2-4d172df1b62e)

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

### eu-machinery-regulation-2023-1230 p-a06daab11490f2b92f419673 (cited by lk-a94a01d1-65d7-420c-95e3-1acee5ef4d4b, lk-a9cdccf9-caf4-43c7-8cca-9e97b2407596, lk-ac12e59a-3b47-4441-96ae-508a1ada48d6, lk-acec0dbd-ab0e-4dc9-8aa2-913a93f09b9e, lk-b2b131dd-91a6-437b-b967-167a7c216195, lk-c0bc443d-5410-4be6-8977-798ae5222056, lk-c6afcd70-1bf3-4f4a-af89-87725f5294db, lk-c81faafb-b7f2-4c63-ab5d-07760c41fdba, lk-d2b2c4f6-fc87-4c33-9ef9-78928f8503d8, lk-d34183e1-c060-45d3-bc11-06835b259b8a, lk-d847f682-d00d-4c44-849b-4b89ef732c61, lk-e095b416-c2d8-41cd-a41e-40f393291799, lk-e269a1ac-f9cb-4b6c-a821-35b8068c891a, lk-e34af287-c91e-49db-8572-e6e8d1b72bc8, lk-e6d123af-b0a2-42de-9a65-c52e7c89d51b, lk-e87132dc-5295-4211-8674-9c2fe451b7af, lk-ea8a7c63-ec21-426a-b6e8-90d8f4ea6131, lk-ec121e96-ec45-4df8-92c7-aa9e2ca53801, lk-f2c84468-7305-4db4-bc60-1390c9649a77, lk-f2dd1634-c6f5-4db4-b0f2-4d172df1b62e)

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

### eu-machinery-regulation-2023-1230 p-675aef8eeba53e2d08597e00 (context by lk-a94a01d1-65d7-420c-95e3-1acee5ef4d4b, lk-a9cdccf9-caf4-43c7-8cca-9e97b2407596, lk-ac12e59a-3b47-4441-96ae-508a1ada48d6, lk-acec0dbd-ab0e-4dc9-8aa2-913a93f09b9e, lk-b2b131dd-91a6-437b-b967-167a7c216195, lk-c0bc443d-5410-4be6-8977-798ae5222056, lk-c6afcd70-1bf3-4f4a-af89-87725f5294db, lk-c81faafb-b7f2-4c63-ab5d-07760c41fdba, lk-d2b2c4f6-fc87-4c33-9ef9-78928f8503d8, lk-d34183e1-c060-45d3-bc11-06835b259b8a, lk-d847f682-d00d-4c44-849b-4b89ef732c61, lk-e095b416-c2d8-41cd-a41e-40f393291799, lk-e269a1ac-f9cb-4b6c-a821-35b8068c891a, lk-e34af287-c91e-49db-8572-e6e8d1b72bc8, lk-e6d123af-b0a2-42de-9a65-c52e7c89d51b, lk-e87132dc-5295-4211-8674-9c2fe451b7af, lk-ea8a7c63-ec21-426a-b6e8-90d8f4ea6131, lk-ec121e96-ec45-4df8-92c7-aa9e2ca53801, lk-f2c84468-7305-4db4-bc60-1390c9649a77, lk-f2dd1634-c6f5-4db4-b0f2-4d172df1b62e)

```text
artikel 50, lid 1, met ingang van ►C1 20 oktober 2026 ◄ ;
c)
```

### eu-machinery-regulation-2023-1230 p-db41a88cfdc049dcde96a703 (context by lk-a94a01d1-65d7-420c-95e3-1acee5ef4d4b, lk-a9cdccf9-caf4-43c7-8cca-9e97b2407596, lk-ac12e59a-3b47-4441-96ae-508a1ada48d6, lk-acec0dbd-ab0e-4dc9-8aa2-913a93f09b9e, lk-b2b131dd-91a6-437b-b967-167a7c216195, lk-c0bc443d-5410-4be6-8977-798ae5222056, lk-c6afcd70-1bf3-4f4a-af89-87725f5294db, lk-c81faafb-b7f2-4c63-ab5d-07760c41fdba, lk-d2b2c4f6-fc87-4c33-9ef9-78928f8503d8, lk-d34183e1-c060-45d3-bc11-06835b259b8a, lk-d847f682-d00d-4c44-849b-4b89ef732c61, lk-e095b416-c2d8-41cd-a41e-40f393291799, lk-e269a1ac-f9cb-4b6c-a821-35b8068c891a, lk-e34af287-c91e-49db-8572-e6e8d1b72bc8, lk-e6d123af-b0a2-42de-9a65-c52e7c89d51b, lk-e87132dc-5295-4211-8674-9c2fe451b7af, lk-ea8a7c63-ec21-426a-b6e8-90d8f4ea6131, lk-ec121e96-ec45-4df8-92c7-aa9e2ca53801, lk-f2c84468-7305-4db4-bc60-1390c9649a77, lk-f2dd1634-c6f5-4db4-b0f2-4d172df1b62e)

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

### eu-machinery-regulation-2023-1230 p-134b4650c569fd5d76d35979 (cited by lk-a94a01d1-65d7-420c-95e3-1acee5ef4d4b, lk-a9cdccf9-caf4-43c7-8cca-9e97b2407596, lk-ac12e59a-3b47-4441-96ae-508a1ada48d6, lk-acec0dbd-ab0e-4dc9-8aa2-913a93f09b9e, lk-b2b131dd-91a6-437b-b967-167a7c216195, lk-c0bc443d-5410-4be6-8977-798ae5222056, lk-c6afcd70-1bf3-4f4a-af89-87725f5294db, lk-c81faafb-b7f2-4c63-ab5d-07760c41fdba, lk-d2b2c4f6-fc87-4c33-9ef9-78928f8503d8, lk-d34183e1-c060-45d3-bc11-06835b259b8a, lk-d847f682-d00d-4c44-849b-4b89ef732c61, lk-e095b416-c2d8-41cd-a41e-40f393291799, lk-e269a1ac-f9cb-4b6c-a821-35b8068c891a, lk-e34af287-c91e-49db-8572-e6e8d1b72bc8, lk-e6d123af-b0a2-42de-9a65-c52e7c89d51b, lk-e87132dc-5295-4211-8674-9c2fe451b7af, lk-ea8a7c63-ec21-426a-b6e8-90d8f4ea6131, lk-ec121e96-ec45-4df8-92c7-aa9e2ca53801, lk-f2c84468-7305-4db4-bc60-1390c9649a77, lk-f2dd1634-c6f5-4db4-b0f2-4d172df1b62e)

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

### eu-machinery-regulation-2023-1230 p-909fa74a6da28427fa26b1fa (context by lk-a94a01d1-65d7-420c-95e3-1acee5ef4d4b, lk-a9cdccf9-caf4-43c7-8cca-9e97b2407596, lk-ac12e59a-3b47-4441-96ae-508a1ada48d6, lk-acec0dbd-ab0e-4dc9-8aa2-913a93f09b9e, lk-b2b131dd-91a6-437b-b967-167a7c216195, lk-c0bc443d-5410-4be6-8977-798ae5222056, lk-c6afcd70-1bf3-4f4a-af89-87725f5294db, lk-c81faafb-b7f2-4c63-ab5d-07760c41fdba, lk-d2b2c4f6-fc87-4c33-9ef9-78928f8503d8, lk-d34183e1-c060-45d3-bc11-06835b259b8a, lk-d847f682-d00d-4c44-849b-4b89ef732c61, lk-e095b416-c2d8-41cd-a41e-40f393291799, lk-e269a1ac-f9cb-4b6c-a821-35b8068c891a, lk-e34af287-c91e-49db-8572-e6e8d1b72bc8, lk-e6d123af-b0a2-42de-9a65-c52e7c89d51b, lk-e87132dc-5295-4211-8674-9c2fe451b7af, lk-ea8a7c63-ec21-426a-b6e8-90d8f4ea6131, lk-ec121e96-ec45-4df8-92c7-aa9e2ca53801, lk-f2c84468-7305-4db4-bc60-1390c9649a77, lk-f2dd1634-c6f5-4db4-b0f2-4d172df1b62e)

```text
Artikel 1
Onderwerp
In deze verordening worden gezondheids- en veiligheidseisen vastgesteld voor het ontwerp en de bouw van machines, verwante producten en niet voltooide machines opdat deze op de markt kunnen worden aangeboden en in bedrijf kunnen worden gesteld, terwijl tegelijkertijd een hoog niveau van bescherming van de gezondheid en veiligheid van personen, met name consumenten en professionele gebruikers, en indien passend huisdieren en eigendommen, alsook in voorkomend geval van het milieu wordt gewaarborgd. In deze verordening worden ook voorschriften vastgesteld voor het vrije verkeer van producten die binnen het toepassingsgebied van deze verordening vallen, in de Unie.
```

### eu-machinery-directive-2006-42 p-c5d9aa3c950b8ca397067b2a (context by lk-a94a01d1-65d7-420c-95e3-1acee5ef4d4b, lk-a9cdccf9-caf4-43c7-8cca-9e97b2407596, lk-ac12e59a-3b47-4441-96ae-508a1ada48d6, lk-acec0dbd-ab0e-4dc9-8aa2-913a93f09b9e, lk-b2b131dd-91a6-437b-b967-167a7c216195, lk-c0bc443d-5410-4be6-8977-798ae5222056, lk-c6afcd70-1bf3-4f4a-af89-87725f5294db, lk-c81faafb-b7f2-4c63-ab5d-07760c41fdba, lk-d2b2c4f6-fc87-4c33-9ef9-78928f8503d8, lk-d34183e1-c060-45d3-bc11-06835b259b8a, lk-d847f682-d00d-4c44-849b-4b89ef732c61, lk-e095b416-c2d8-41cd-a41e-40f393291799, lk-e269a1ac-f9cb-4b6c-a821-35b8068c891a, lk-e34af287-c91e-49db-8572-e6e8d1b72bc8, lk-e6d123af-b0a2-42de-9a65-c52e7c89d51b, lk-e87132dc-5295-4211-8674-9c2fe451b7af, lk-ea8a7c63-ec21-426a-b6e8-90d8f4ea6131, lk-ec121e96-ec45-4df8-92c7-aa9e2ca53801, lk-f2c84468-7305-4db4-bc60-1390c9649a77, lk-f2dd1634-c6f5-4db4-b0f2-4d172df1b62e)

```text
Artikel 25
Intrekking
▼C1
Richtlijn 98/37/EG wordt ingetrokken met ingang van 29 december 2009.
▼B
Verwijzingen naar de ingetrokken richtlijn gelden als verwijzingen naar deze richtlijn en worden gelezen volgens de concordantietabel in bijlage XII.
```

### eu-machinery-directive-2006-42 p-1cca5de0d8dd87bf6fa9d5bb (cited by lk-a94a01d1-65d7-420c-95e3-1acee5ef4d4b, lk-a9cdccf9-caf4-43c7-8cca-9e97b2407596, lk-ac12e59a-3b47-4441-96ae-508a1ada48d6, lk-acec0dbd-ab0e-4dc9-8aa2-913a93f09b9e, lk-b2b131dd-91a6-437b-b967-167a7c216195, lk-c0bc443d-5410-4be6-8977-798ae5222056, lk-c6afcd70-1bf3-4f4a-af89-87725f5294db, lk-c81faafb-b7f2-4c63-ab5d-07760c41fdba, lk-d2b2c4f6-fc87-4c33-9ef9-78928f8503d8, lk-d34183e1-c060-45d3-bc11-06835b259b8a, lk-d847f682-d00d-4c44-849b-4b89ef732c61, lk-e095b416-c2d8-41cd-a41e-40f393291799, lk-e269a1ac-f9cb-4b6c-a821-35b8068c891a, lk-e34af287-c91e-49db-8572-e6e8d1b72bc8, lk-e6d123af-b0a2-42de-9a65-c52e7c89d51b, lk-e87132dc-5295-4211-8674-9c2fe451b7af, lk-ea8a7c63-ec21-426a-b6e8-90d8f4ea6131, lk-ec121e96-ec45-4df8-92c7-aa9e2ca53801, lk-f2c84468-7305-4db4-bc60-1390c9649a77, lk-f2dd1634-c6f5-4db4-b0f2-4d172df1b62e)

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

### eu-machinery-directive-2006-42 p-bb8064710bb3c640aaf123ed (cited by lk-a94a01d1-65d7-420c-95e3-1acee5ef4d4b, lk-a9cdccf9-caf4-43c7-8cca-9e97b2407596, lk-ac12e59a-3b47-4441-96ae-508a1ada48d6, lk-acec0dbd-ab0e-4dc9-8aa2-913a93f09b9e, lk-b2b131dd-91a6-437b-b967-167a7c216195, lk-c0bc443d-5410-4be6-8977-798ae5222056, lk-c6afcd70-1bf3-4f4a-af89-87725f5294db, lk-c81faafb-b7f2-4c63-ab5d-07760c41fdba, lk-d2b2c4f6-fc87-4c33-9ef9-78928f8503d8, lk-d34183e1-c060-45d3-bc11-06835b259b8a, lk-d847f682-d00d-4c44-849b-4b89ef732c61, lk-e095b416-c2d8-41cd-a41e-40f393291799, lk-e269a1ac-f9cb-4b6c-a821-35b8068c891a, lk-e34af287-c91e-49db-8572-e6e8d1b72bc8, lk-e6d123af-b0a2-42de-9a65-c52e7c89d51b, lk-e87132dc-5295-4211-8674-9c2fe451b7af, lk-ea8a7c63-ec21-426a-b6e8-90d8f4ea6131, lk-ec121e96-ec45-4df8-92c7-aa9e2ca53801, lk-f2c84468-7305-4db4-bc60-1390c9649a77, lk-f2dd1634-c6f5-4db4-b0f2-4d172df1b62e)

```text
Artikel 27
Uitzondering
De lidstaten kunnen tot 29 juni 2011 het op de markt brengen en in bedrijf stellen toestaan van draagbare bevestigingswerktuigen met explosieve lading en andere slagwerktuigen die in overeenstemming zijn met de op de datum van aanneming van deze richtlijn vigerende nationale voorschriften.
```

### eu-machinery-directive-2006-42 p-bffae9e99e94336ffb6b10ff (cited by lk-a9cdccf9-caf4-43c7-8cca-9e97b2407596, lk-e269a1ac-f9cb-4b6c-a821-35b8068c891a, lk-e34af287-c91e-49db-8572-e6e8d1b72bc8)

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

### eu-machinery-directive-2006-42 p-7a4cb4eabc0aa291ee667153 (cited by lk-a9cdccf9-caf4-43c7-8cca-9e97b2407596, lk-e269a1ac-f9cb-4b6c-a821-35b8068c891a)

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

### eu-machinery-directive-2006-42 p-f035a7b7ccec3d744a6c5cea (cited by lk-ac12e59a-3b47-4441-96ae-508a1ada48d6, lk-c6afcd70-1bf3-4f4a-af89-87725f5294db, lk-f2dd1634-c6f5-4db4-b0f2-4d172df1b62e)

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

### eu-machinery-directive-2006-42 p-78ba41d93c7fd1f22faeee60 (cited by lk-ac12e59a-3b47-4441-96ae-508a1ada48d6, lk-b2b131dd-91a6-437b-b967-167a7c216195, lk-c6afcd70-1bf3-4f4a-af89-87725f5294db, lk-f2dd1634-c6f5-4db4-b0f2-4d172df1b62e)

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

### eu-machinery-directive-2006-42 p-851996009f9512abcb30cabd (cited by lk-ac12e59a-3b47-4441-96ae-508a1ada48d6, lk-b2b131dd-91a6-437b-b967-167a7c216195, lk-c0bc443d-5410-4be6-8977-798ae5222056, lk-f2dd1634-c6f5-4db4-b0f2-4d172df1b62e)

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

### eu-machinery-directive-2006-42 p-62d69c2fe0bee7b26a22ae0a (context by lk-acec0dbd-ab0e-4dc9-8aa2-913a93f09b9e, lk-d847f682-d00d-4c44-849b-4b89ef732c61, lk-e269a1ac-f9cb-4b6c-a821-35b8068c891a, lk-e34af287-c91e-49db-8572-e6e8d1b72bc8)

```text
Artikel 28
Inwerkingtreding
Deze richtlijn treedt in werking op de twintigste dag volgende op die van haar bekendmaking in het Publicatieblad van de Europese Unie.
```

### eu-machinery-directive-2006-42 p-de3a838ede2dd2c1c4bacbc3 (context by lk-b2b131dd-91a6-437b-b967-167a7c216195, lk-d847f682-d00d-4c44-849b-4b89ef732c61)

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

### eu-machinery-directive-2006-42 p-9898ac6a79d5f076470ac7ac (cited by lk-b2b131dd-91a6-437b-b967-167a7c216195, lk-d2b2c4f6-fc87-4c33-9ef9-78928f8503d8, lk-f2c84468-7305-4db4-bc60-1390c9649a77)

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

### eu-machinery-directive-2006-42 p-30cec0516e9f0e7000be71c8 (cited by lk-b2b131dd-91a6-437b-b967-167a7c216195, lk-d2b2c4f6-fc87-4c33-9ef9-78928f8503d8, lk-d847f682-d00d-4c44-849b-4b89ef732c61, lk-f2c84468-7305-4db4-bc60-1390c9649a77)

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

### eu-machinery-directive-2006-42 p-70d911b07c1b2c4e88260444 (context by lk-c0bc443d-5410-4be6-8977-798ae5222056, lk-e6d123af-b0a2-42de-9a65-c52e7c89d51b)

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

### eu-machinery-directive-2006-42 p-5ce1c2c4c0402e201ec1f653 (context by lk-c6afcd70-1bf3-4f4a-af89-87725f5294db, lk-d847f682-d00d-4c44-849b-4b89ef732c61)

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

### eu-machinery-directive-2006-42 p-b22e0002183a0e61222d75ab (cited by lk-d2b2c4f6-fc87-4c33-9ef9-78928f8503d8, lk-d847f682-d00d-4c44-849b-4b89ef732c61, lk-f2c84468-7305-4db4-bc60-1390c9649a77)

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

### eu-machinery-directive-2006-42 p-71d07508087de5c8675431d7 (cited by lk-d34183e1-c060-45d3-bc11-06835b259b8a, lk-e87132dc-5295-4211-8674-9c2fe451b7af, lk-ea8a7c63-ec21-426a-b6e8-90d8f4ea6131)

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

### eu-machinery-directive-2006-42 p-a8cf2320dd6bf00fd05b0266 (cited by lk-d34183e1-c060-45d3-bc11-06835b259b8a, lk-e87132dc-5295-4211-8674-9c2fe451b7af, lk-ea8a7c63-ec21-426a-b6e8-90d8f4ea6131)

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

### eu-machinery-directive-2006-42 p-8eac84e920379f74701b5735 (context by lk-d34183e1-c060-45d3-bc11-06835b259b8a, lk-e87132dc-5295-4211-8674-9c2fe451b7af, lk-ea8a7c63-ec21-426a-b6e8-90d8f4ea6131)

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

### eu-machinery-directive-2006-42 p-cf7e10c38af4cbed54665323 (context by lk-d847f682-d00d-4c44-849b-4b89ef732c61, lk-e095b416-c2d8-41cd-a41e-40f393291799, lk-e269a1ac-f9cb-4b6c-a821-35b8068c891a, lk-e34af287-c91e-49db-8572-e6e8d1b72bc8, lk-e6d123af-b0a2-42de-9a65-c52e7c89d51b, lk-e87132dc-5295-4211-8674-9c2fe451b7af, lk-ea8a7c63-ec21-426a-b6e8-90d8f4ea6131)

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

### eu-machinery-directive-2006-42 p-a0b6022b364b868c51102e32 (cited by lk-d847f682-d00d-4c44-849b-4b89ef732c61, lk-e095b416-c2d8-41cd-a41e-40f393291799, lk-e269a1ac-f9cb-4b6c-a821-35b8068c891a, lk-e34af287-c91e-49db-8572-e6e8d1b72bc8, lk-e6d123af-b0a2-42de-9a65-c52e7c89d51b, lk-e87132dc-5295-4211-8674-9c2fe451b7af, lk-ea8a7c63-ec21-426a-b6e8-90d8f4ea6131)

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

### eu-machinery-directive-2006-42 p-438178ace560d7657e1cf38e (context by lk-d847f682-d00d-4c44-849b-4b89ef732c61, lk-e095b416-c2d8-41cd-a41e-40f393291799, lk-e269a1ac-f9cb-4b6c-a821-35b8068c891a, lk-e34af287-c91e-49db-8572-e6e8d1b72bc8, lk-e6d123af-b0a2-42de-9a65-c52e7c89d51b, lk-e87132dc-5295-4211-8674-9c2fe451b7af, lk-ea8a7c63-ec21-426a-b6e8-90d8f4ea6131)

```text
4.
Wanneer de machines ook vallen onder andere richtlijnen, die betrekking hebben op andere aspecten en voorzien in het aanbrengen van de CE-markering, wordt door deze markering aangegeven dat de machines ook aan die andere richtlijnen voldoen.
Wanneer de fabrikant of diens gemachtigde op grond van een of meer van die richtlijnen echter gedurende een overgangsperiode de toe te passen regeling kan kiezen, wordt door de CE-markering uitsluitend aangegeven dat de machine in overeenstemming is met de bepalingen van de door de fabrikant of diens gemachtigde toegepaste richtlijnen. De verwijzingen naar de toegepaste richtlijnen, zoals in het Publicatieblad van de Europese Unie bekendgemaakt, moeten in de EG-verklaring van overeenstemming worden vermeld.
```

### eu-machinery-directive-2006-42 p-83c5b0a4c03a06713f95fa78 (cited by lk-d847f682-d00d-4c44-849b-4b89ef732c61)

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

### eu-machinery-directive-2006-42 p-b8f648b0edf8a653a62b4d25 (cited by lk-d847f682-d00d-4c44-849b-4b89ef732c61, lk-e269a1ac-f9cb-4b6c-a821-35b8068c891a, lk-e34af287-c91e-49db-8572-e6e8d1b72bc8)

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

### eu-machinery-directive-2006-42 p-3b7f77a2ad009a379beb969b (context by lk-d847f682-d00d-4c44-849b-4b89ef732c61, lk-e269a1ac-f9cb-4b6c-a821-35b8068c891a, lk-e34af287-c91e-49db-8572-e6e8d1b72bc8)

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

### eu-machinery-directive-2006-42 p-cbc1b5ad6526b973ee4cc019 (context by lk-e095b416-c2d8-41cd-a41e-40f393291799, lk-ec121e96-ec45-4df8-92c7-aa9e2ca53801)

```text
een algemene beschrijving van de machine;
—
het overzichtsplan van de machine, en de tekeningen van de besturingsschakelingen alsmede ter zake dienende beschrijvingen en toelichtingen om de werking van de machine te kunnen begrijpen;
—
gedetailleerde en volledige tekeningen, eventueel aangevuld met berekeningen, testresultaten, verklaringen enz., aan de hand waarvan kan worden nagegaan of de machine aan de essentiële gezondheids- en veiligheidseisen voldoet;
—
de documentatie over de risicobeoordeling waaruit de gevolgde procedure blijkt, met inbegrip van de volgende gegevens:
i)
een lijst van de essentiële gezondheids- en veiligheidseisen die op de betrokken machine van toepassing zijn,
ii)
de beschrijving van de beschermende maatregelen die zijn toegepast om vastgestelde gevaren weg te nemen of onderkende risico's te verminderen en, in voorkomend geval, informatie over de restrisico's in verband met de machine;
—
normen en overige toegepaste technische specificaties, met opgave van de essentiële gezondheids- en veiligheidseisen die daaronder vallen;
—
technische verslagen waarin de uitkomsten van de proeven zijn opgenomen die door de fabrikant dan wel door een door hem of zijn gemachtigde gekozen bevoegde instantie zijn verricht;
—
een exemplaar van de gebruiksaanwijzing van de machine;
—
in voorkomend geval, de inbouwverklaring en de instructies voor inbouw betreffende zo ingebouwde niet voltooide machines;
—
```

### eu-machinery-directive-2006-42 p-165a0960e5787b5dfc9dbb52 (cited by lk-e095b416-c2d8-41cd-a41e-40f393291799)

```text
in voorkomend geval, afschriften van de EG-verklaring van overeenstemming van de machine of van overige in de machine ingebouwde producten;
—
een afschrift van de EG-verklaring van overeenstemming;
b)
in geval van serieproductie, de interne bepalingen die zullen worden toegepast ter waarborging dat de machines in overeenstemming blijven met de bepalingen van deze richtlijn.
De fabrikant moet het nodige onderzoek verrichten en de nodige proeven uitvoeren met betrekking tot de componenten, de accessoires of de gehele machine om vast te stellen of deze qua ontwerp en bouw veilig gemonteerd en in bedrijf gesteld kan worden. De ter zake dienende verslagen en resultaten worden in het technische dossier opgenomen.
2. Het in punt 1 bedoelde technische dossier moet ten minste tot tien jaar na de bouwdatum van de machine of, bij serieproductie, van de laatst geproduceerde eenheid daarvan, ter beschikking blijven van de bevoegde autoriteiten van de lidstaten.
Het technische dossier hoeft zich niet op het grondgebied van de Gemeenschap te bevinden en hoeft ook niet permanent in materiële vorm voorhanden te zijn. Wel moeten de onderdelen van het dossier door de in de EG-verklaring van overeenstemming aangewezen persoon binnen een tijd die met de complexiteit ervan overeenkomt, kunnen worden bijeengebracht en beschikbaar gesteld.
Het technische dossier behoeft geen gedetailleerde tekeningen of andere specifieke informatie over de voor de fabricage van de machines gebruikte onderdelen te bevatten, behalve indien kennis daarvan voor de controle van de overeenstemming met de essentiële gezondheids- en veiligheidseisen onontbeerlijk is.
3. Het niet-overleggen van het technische dossier na een naar behoren met redenen omkleed verzoek van de bevoegde nationale autoriteiten kan voldoende reden zijn voor twijfel omtrent de overeenstemming van de in dit technische dossier bedoelde machine met de essentiële gezondheids- en veiligheidseisen van deze richtlijn.
B. Relevante technische documenten voor niet voltooide machines
Dit deel beschrijft de procedure voor het samenstellen van de relevante technische documenten. Deze documenten moeten aantonen welke eisen van de richtlijn zijn toegepast en vervuld. Deze documenten moeten inzicht verschaffen in het ontwerp, de fabricage en de werking van de niet voltooide machine, voorzover dat nodig is voor de beoordeling van de overeenstemming met de toepasselijke essentiële gezondheids- en veiligheidseisen. Deze documenten moeten worden opgesteld in één van de officiële Gemeenschapstalen.
Het dossier bevat de volgende elementen:
a)
een constructiedossier bestaande uit:
—
het overzichtsplan van de niet voltooide machine, alsmede de tekeningen van de besturingsschakelingen,
—
gedetailleerde en volledige tekeningen, eventueel aangevuld met berekeningen, testresultaten, certificaten enz., aan de hand waarvan kan worden nagegaan of de niet voltooide machine aan de toegepaste essentiële gezondheids- en veiligheidseisen voldoet,
—
```

### eu-machinery-directive-2006-42 p-d072b41dd7eb81ac3a8e47cf (context by lk-e095b416-c2d8-41cd-a41e-40f393291799)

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

### eu-machinery-directive-2006-42 p-241683d68744746965522f25 (cited by lk-e6d123af-b0a2-42de-9a65-c52e7c89d51b)

```text
Deze verklaring betreft uitsluitend de machine in de toestand waarin zij in de handel is gebracht, met uitsluiting van de later door de eindgebruiker toegevoegde componenten en/of verrichte bewerkingen.
De EG-verklaring van overeenstemming moet de volgende gegevens bevatten:
1.
firmanaam en volledig adres van de fabrikant en, in voorkomend geval, diens gemachtigde;
2.
naam en adres van degene die gemachtigd is het technisch dossier samen te stellen; deze persoon moet in de Gemeenschap gevestigd zijn;
3.
beschrijving en identificatie van de machine, waaronder de generieke benaming, de functie, het model, het type, het serienummer en de handelsbenaming;
4.
een zin waarbij uitdrukkelijk wordt verklaard dat de machine voldoet aan alle toepasselijke bepalingen van deze richtlijn en in voorkomend geval een soortgelijke zin om te verklaren dat de machine in overeenstemming is met andere richtlijnen van de Gemeenschap en/of toepasselijke bepalingen. Verwezen moet worden naar de in het Publicatieblad van de Europese Unie bekendgemaakte teksten;
5.
in voorkomend geval naam, adres en identificatienummer van de aangemelde instantie die het EG-type-onderzoek als bedoeld in bijlage IX heeft uitgevoerd en het nummer van de verklaring van EG-type-onderzoek;
6.
in voorkomend geval naam, adres en identificatienummer van de aangemelde instantie die het in bijlage X bedoelde systeem van volledige kwaliteitsborging heeft goedgekeurd;
7.
in voorkomend geval een verwijzing naar de gehanteerde geharmoniseerde normen als bedoeld in artikel 7, lid 2;
8.
in voorkomend geval de verwijzing naar andere gehanteerde technische normen en specificaties;
9.
plaats en datum van opstelling van de verklaring;
```

### eu-machinery-directive-2006-42 p-4d4234b5a2521172750695ef (context by lk-e6d123af-b0a2-42de-9a65-c52e7c89d51b)

```text
10.
identiteit en handtekening van degene die gemachtigd is om namens de fabrikant of diens gemachtigde de verklaring op te stellen.
B. INBOUWVERKLARING BETREFFENDE NIET VOLTOOIDE MACHINES
Deze verklaring en de vertalingen daarvan moeten worden opgesteld volgens dezelfde voorwaarden als de gebruiksaanwijzing (zie bijlage I, punt 1.7.4.1, onder a) en b)); zij moeten beschikbaar zijn in machineschrift of in handgeschreven hoofdletters
De inbouwverklaring moet de volgende gegevens bevatten:
1.
firmanaam en volledig adres van de fabrikant van de niet voltooide machine en, in voorkomend geval, diens gemachtigde;
2.
naam en adres van degene die gemachtigd is de relevante technische documenten samen te stellen; deze persoon moet in de Gemeenschap gevestigd zijn;
3.
beschrijving en identificatie van de niet voltooide machine, waaronder: de generieke benaming, de functie, het model, het type, het serienummer en de handelsbenaming;
4.
een zin om te verklaren welke essentiële eisen van deze richtlijn toegepast en vervuld zijn, waarin wordt vermeld dat de relevante technische documenten overeenkomstig bijlage VII, onder B, zijn opgesteld, alsmede in voorkomend geval een verklaring van overeenstemming van de niet voltooide machine met andere toepasselijke Europese richtlijnen. Verwezen moet worden naar de in het Publicatieblad van de Europese Unie bekendgemaakte teksten;
5.
een verbintenis om op met redenen omkleed verzoek van de nationale autoriteiten de relevante informatie over deze niet voltooide machine door te geven. Deze verbintenis bevat ook een vermelding van de wijze van doorgifte en laat de intellectuele-eigendomsrechten van de fabrikant van de niet voltooide machine onverlet;
6.
in voorkomend geval een verklaring dat de niet voltooide machine niet in bedrijf mag worden genomen voordat voor de afgewerkte machine waarin zij zal worden ingebouwd, een verklaring van overeenstemming met de bepalingen van deze richtlijn voorhanden is;
7.
plaats en datum van opstelling van de verklaring;
8.
```

### eu-machinery-directive-2006-42 p-2cb9fcd940e7ce337e75082a (context by lk-e87132dc-5295-4211-8674-9c2fe451b7af, lk-ea8a7c63-ec21-426a-b6e8-90d8f4ea6131)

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

### eu-machinery-directive-2006-42 p-dfff77513e205385d2080f6f (cited by lk-e87132dc-5295-4211-8674-9c2fe451b7af, lk-ea8a7c63-ec21-426a-b6e8-90d8f4ea6131)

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

### eu-machinery-directive-2006-42 p-a431b80d0c0a20805d0e8622 (context by lk-e87132dc-5295-4211-8674-9c2fe451b7af, lk-ea8a7c63-ec21-426a-b6e8-90d8f4ea6131)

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

### eu-machinery-directive-2006-42 p-8d72dc514ad8421b5ebc8f12 (context by lk-ec121e96-ec45-4df8-92c7-aa9e2ca53801)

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

### eu-machinery-directive-2006-42 p-755e353b8734af93a09a6378 (cited by lk-ec121e96-ec45-4df8-92c7-aa9e2ca53801)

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

### eu-machinery-directive-2006-42 p-714b1e2d02c98a6600f7bfe6 (context by lk-ec121e96-ec45-4df8-92c7-aa9e2ca53801)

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

### eu-machinery-directive-2006-42 p-c916cc9bf09ef413d5277737 (cited by lk-ec121e96-ec45-4df8-92c7-aa9e2ca53801)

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

### eu-machinery-directive-2006-42 p-b74e077bb31d691715595e41 (context by lk-ec121e96-ec45-4df8-92c7-aa9e2ca53801)

```text
Artikel 14
Aangemelde instanties
1.
De lidstaten delen de Commissie en de andere lidstaten mee welke instanties zij hebben belast met de in artikel 12, leden 3 en 4, bedoelde beoordeling van de overeenstemming met het oog op het in de handel brengen, voor welke specifieke overeenstemmingsbeoordelingsprocedures en categorieën machines deze instanties zijn aangewezen en welk identificatienummer de Commissie vooraf aan deze instanties heeft toegekend. De lidstaten stellen de Commissie en de overige lidstaten in kennis van eventuele latere wijzigingen.
2.
De lidstaten zorgen ervoor dat de aangemelde instanties regelmatig worden gecontroleerd om te zien of zij te allen tijde voldoen aan de criteria van bijlage XI. De aangemelde instanties verstrekken desgevraagd alle relevante informatie, inclusief begrotingsdocumenten, zodat de lidstaten ervoor kunnen zorgen dat de voorschriften van bijlage XI worden nageleefd.
3.
De lidstaten moeten bij de beoordeling van de aan te melden en de reeds aangemelde instanties de in bijlage XI opgenomen criteria hanteren.
4.
De Commissie maakt een lijst van aangemelde instanties met hun identificatienummer en de taken waarvoor zij zijn aangemeld ter informatie in het Publicatieblad van de Europese Unie bekend. Zij zorgt voor de bijwerking van deze lijst.
5.
De instanties die voldoen aan de in de toepasselijke geharmoniseerde normen opgenomen beoordelingscriteria, waarvan de referenties in het Publicatieblad van de Europese Unie worden bekendgemaakt, worden geacht aan de toepasselijke criteria te voldoen.
6.
Indien een aangemelde instantie constateert dat de fabrikant niet of niet langer aan de toepasselijke eisen van deze richtlijn voldoet of dat geen verklaring van EG-typeonderzoek of geen goedkeuring van het kwaliteitsborgingssysteem verleend had mogen worden, schort zij de verleende verklaring of goedkeuring op, dan wel trekt zij deze in of verbindt zij daar beperkingen aan, met inachtneming van het evenredigheidsbeginsel en met uitvoerige opgaaf van redenen, tenzij de naleving van deze eisen gewaarborgd is door de toepassing van passende corrigerende maatregelen door de fabrikant. Indien de verklaring of goedkeuring wordt opgeschort of ingetrokken of beperkt, of indien de bevoegde autoriteit moet optreden, stelt de aangemelde instantie de bevoegde autoriteit daarvan overeenkomstig artikel 4 in kennis. De lidstaat verwittigt vervolgens onmiddellijk de overige lidstaten en de Commissie. Er moet in een beroepsprocedure worden voorzien.
7.
De Commissie draagt zorg voor het organiseren van uitwisseling van ervaringen tussen de autoriteiten die verantwoordelijk zijn voor het aanstellen, aanmelden en controleren van de aangemelde instanties in de lidstaten, en de aangemelde instanties, teneinde ervoor te zorgen dat deze richtlijn op uniforme wijze wordt toegepast.
8.
Een lidstaat die een instantie heeft aangemeld, maakt de aanmelding onmiddellijk ongedaan, indien hij vaststelt:
a)
hetzij dat de instantie niet meer aan de in bijlage XI bedoelde criteria beantwoordt,
```

### eu-machinery-regulation-2023-1230 p-49d3530850faec79943018a5 (context by lk-f2c84468-7305-4db4-bc60-1390c9649a77)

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

### eu-machinery-regulation-2023-1230 p-b3ad709470042de5f5b142d1 (cited by lk-f2c84468-7305-4db4-bc60-1390c9649a77)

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

### eu-machinery-regulation-2023-1230 p-3e3e9852e8b16d78265f85ec (context by lk-f2c84468-7305-4db4-bc60-1390c9649a77)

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

### eu-machinery-regulation-2023-1230 p-43e020f01514d9e143ea46b9 (context by lk-f2dd1634-c6f5-4db4-b0f2-4d172df1b62e)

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

### eu-machinery-regulation-2023-1230 p-b764e56f1e9ffee04e66bd25 (cited by lk-f2dd1634-c6f5-4db4-b0f2-4d172df1b62e)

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

### eu-machinery-regulation-2023-1230 p-66e9b21b2aecce1ee3e7ffb4 (context by lk-f2dd1634-c6f5-4db4-b0f2-4d172df1b62e)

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

