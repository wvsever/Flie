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

## lk-477cdf79-4661-445a-8d1b-bde7e6bfbc69

- inputSha256: `6451aa8c6d6b2d7b54341072d226dfd98e723d2247633a5d1954145d875a569c`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-851996009f9512abcb30cabd (context), eu-machinery-directive-2006-42/p-bac9f24bd11e80fc2b7a7fd3 (cited), eu-machinery-directive-2006-42/p-70d911b07c1b2c4e88260444 (context), eu-machinery-regulation-2023-1230/p-58f086783b2cfe1429105f78 (context), eu-machinery-regulation-2023-1230/p-26ead602469a1923ba8f064a (cited), eu-machinery-regulation-2023-1230/p-bd60525390b43d8906f5cfe8 (cited), eu-machinery-regulation-2023-1230/p-ab77056e3d31317fb839b4f1 (context), eu-machinery-regulation-2023-1230/p-a06daab11490f2b92f419673 (cited), eu-machinery-regulation-2023-1230/p-675aef8eeba53e2d08597e00 (context), eu-machinery-regulation-2023-1230/p-66e9b21b2aecce1ee3e7ffb4 (context), eu-machinery-regulation-2023-1230/p-f35c1dd7ba5047ff85262872 (cited), eu-machinery-regulation-2023-1230/p-3d5eb110efd7488dd3ad4f43 (context), eu-machinery-regulation-2023-1230/p-68775b255ea1d217be81a82a (context), eu-machinery-regulation-2023-1230/p-a4104fadc3a499dfbb656716 (cited), eu-machinery-regulation-2023-1230/p-ba72fc77938e68cf91a9bcc3 (context), eu-machinery-regulation-2023-1230/p-9e61f23d94219650c0ef201f (context), eu-machinery-regulation-2023-1230/p-a366e3d1a9eae9d15beb8f15 (cited), eu-machinery-regulation-2023-1230/p-2b8d29e68217d2f91f7c9563 (context), eu-machinery-regulation-2023-1230/p-db41a88cfdc049dcde96a703 (context), eu-machinery-regulation-2023-1230/p-134b4650c569fd5d76d35979 (cited), eu-machinery-regulation-2023-1230/p-909fa74a6da28427fa26b1fa (context), eu-machinery-directive-2006-42/p-c5d9aa3c950b8ca397067b2a (context), eu-machinery-directive-2006-42/p-1cca5de0d8dd87bf6fa9d5bb (cited), eu-machinery-directive-2006-42/p-bb8064710bb3c640aaf123ed (context)

```json
{"schemaVersion":"1.2.0","id":"lk-477cdf79-4661-445a-8d1b-bde7e6bfbc69","kind":"obligation","title":"Directive: person-lifting carrier fall-protection anchorage","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-bac9f24bd11e80fc2b7a7fd3","quote":"Indien de in punt 1.5.15 bedoelde maatregelen niet voldoende zijn, moet de drager zijn uitgerust met voldoende passende verankeringspunten voor het aantal personen dat zich in de drager kan bevinden. De verankeringspunten moeten sterk genoeg zijn om de persoonlijke beschermingsmiddelen tegen vallen te bevestigen."},{"id":"e2","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-26ead602469a1923ba8f064a","quote":"Richtlijn 2006/42/EG wordt met ingang van ►C1 20 januari 2027 ◄ ingetrokken."},{"id":"e3","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a06daab11490f2b92f419673","quote":"Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ ."},{"id":"e4","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-bd60525390b43d8906f5cfe8","quote":"De lidstaten belemmeren niet dat producten die vóór ►C1 20 januari 2027 ◄ overeenkomstig Richtlijn 2006/42/EG in de handel zijn gebracht, op de markt worden aangeboden."},{"id":"e5","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-f35c1dd7ba5047ff85262872","quote":"Indien de in punt 1.5.15 bedoelde maatregelen niet voldoende zijn, moet de drager zijn uitgerust met voldoende passende verankeringspunten voor het aantal personen dat zich in de drager mag bevinden. De verankeringspunten moeten sterk genoeg zijn om de persoonlijke beschermingsmiddelen tegen vallen te bevestigen."},{"id":"e6","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a4104fadc3a499dfbb656716","quote":"Wanneer fabrikanten een machine of verwant product in de handel brengen of in bedrijf stellen, waarborgen zij dat deze machine of dit verwante product overeenkomstig de essentiële gezondheids- en veiligheidseisen van bijlage III is ontworpen en gebouwd."},{"id":"e7","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a366e3d1a9eae9d15beb8f15","quote":"Bijlage I, afdeling 6\nBijlage III, hoofdstuk 6"},{"id":"e8","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-26ead602469a1923ba8f064a","quote":"Verwijzingen naar de ingetrokken Richtlijn 2006/42/EG gelden als verwijzingen naar deze verordening en worden gelezen volgens de concordantietabel in bijlage XII."},{"id":"e9","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-134b4650c569fd5d76d35979","quote":"Rectificatie, PB L 169, 4.7.2023, blz. 35 ((EU) 2023/1230)"},{"id":"e10","sourceId":"eu-machinery-directive-2006-42","passageId":"p-1cca5de0d8dd87bf6fa9d5bb","quote":"Zij passen die bepalingen toe met ingang van 29 december 2009."}],"actor":{"text":"Manufacturer or authorised representative within the scope of the cited machinery directive provision","evidenceIds":["e1"]},"action":{"text":"Provide sufficient suitable anchorage points for persons permitted in carrier, strong enough to attach personal fall protection equipment where measures in point 1.5.15 are insufficient.","evidenceIds":["e1"]},"conditions":[{"text":"Measures referred to in point 1.5.15 insufficient.","evidenceIds":["e1"]}],"timing":[{"text":"The Directive applies up to and including 19 January 2027. Regulation (EU) 2023/1230 repeals it with effect from 20 January 2027 (Article 51(2)) and applies in general from that day; some of its articles apply on other dates (Article 54).","evidenceIds":["e2","e3"]},{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e4"]},{"text":"From 20 January 2027 the corresponding requirement is point 6.3.2 of Annex III to Regulation (EU) 2023/1230, which the manufacturer must meet under Article 10(1). Its text is the same in substance; it counts the anchorage points by the number of persons permitted (\"mag bevinden\") in the carrier.","evidenceIds":["e5","e6","e7","e8"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","Missing source: the Belgian transposition of Directive 2006/42/EC is not archived and was not read, so the Belgian rule itself is UNKNOWN; the transition to Regulation (EU) 2023/1230 is under timing. Manufacturer design and documentation duties are not automatically site employer duties. No executable rule.","The archive labels Annex I passages of the Directive \"Art. 29\" and Annex III passages of the Regulation \"Art. 6\" by inheritance; the actual places are the annexes.","LR5 improvement 2026-12-26: added the end of application of Directive 2006/42/EC (Regulation (EU) 2023/1230 arts. 51(2), 52(1) and 54), its application start (Directive art. 26(1)) and the corresponding point 6.3.2 of Annex III to the Regulation, each with quoted evidence."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-12-29","evidenceIds":["e10"],"note":"Article 26(1): Member States apply the provisions that transpose the Directive from 29 December 2009. The Belgian transposition is not archived, so its own start date is not verified."},"applicationUntil":{"status":"KNOWN","value":"2027-01-20","evidenceIds":["e2","e3","e9"],"note":"Exclusive: the last day is 19 January 2027. The date is the corrected one: the archived consolidation marks it C1, for the corrigendum in OJ L 169 of 4 July 2023, p. 35."},"verifiedOn":"2026-12-26"}}
```

## lk-4e72a70d-20b4-4542-9f88-8f98965d57c0

- inputSha256: `2aaf3e96ae647f0feb7e30c4cd47a03f93d3bd6486a83f612f8fc749c35e071a`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-a27051d422b400d1e9eb18f8 (context), eu-machinery-directive-2006-42/p-bffae9e99e94336ffb6b10ff (cited), eu-machinery-directive-2006-42/p-7a4cb4eabc0aa291ee667153 (context), eu-machinery-regulation-2023-1230/p-58f086783b2cfe1429105f78 (context), eu-machinery-regulation-2023-1230/p-26ead602469a1923ba8f064a (cited), eu-machinery-regulation-2023-1230/p-bd60525390b43d8906f5cfe8 (cited), eu-machinery-regulation-2023-1230/p-ab77056e3d31317fb839b4f1 (context), eu-machinery-regulation-2023-1230/p-a06daab11490f2b92f419673 (cited), eu-machinery-regulation-2023-1230/p-675aef8eeba53e2d08597e00 (context), eu-machinery-regulation-2023-1230/p-a690196d8972b0405c74ec13 (context), eu-machinery-regulation-2023-1230/p-20dcd5e1902bd61cb845a859 (cited), eu-machinery-regulation-2023-1230/p-eb2dacab1225dd1cdf18d9f5 (context), eu-machinery-regulation-2023-1230/p-68775b255ea1d217be81a82a (context), eu-machinery-regulation-2023-1230/p-a4104fadc3a499dfbb656716 (cited), eu-machinery-regulation-2023-1230/p-ba72fc77938e68cf91a9bcc3 (context), eu-machinery-regulation-2023-1230/p-9e61f23d94219650c0ef201f (context), eu-machinery-regulation-2023-1230/p-a366e3d1a9eae9d15beb8f15 (cited), eu-machinery-regulation-2023-1230/p-2b8d29e68217d2f91f7c9563 (context), eu-machinery-regulation-2023-1230/p-db41a88cfdc049dcde96a703 (context), eu-machinery-regulation-2023-1230/p-134b4650c569fd5d76d35979 (cited), eu-machinery-regulation-2023-1230/p-909fa74a6da28427fa26b1fa (context), eu-machinery-directive-2006-42/p-c5d9aa3c950b8ca397067b2a (context), eu-machinery-directive-2006-42/p-1cca5de0d8dd87bf6fa9d5bb (cited), eu-machinery-directive-2006-42/p-bb8064710bb3c640aaf123ed (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4e72a70d-20b4-4542-9f88-8f98965d57c0","kind":"obligation","title":"Directive: driver presence for self-propelled machine travel","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-bffae9e99e94336ffb6b10ff","quote":"Elke gewilde en ongewilde verplaatsing van een machine met eigen aandrijving met een daarop meegevoerde bestuurder mag uitsluitend mogelijk zijn indien de bestuurder zich op de bedieningspost bevindt."},{"id":"e2","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-26ead602469a1923ba8f064a","quote":"Richtlijn 2006/42/EG wordt met ingang van ►C1 20 januari 2027 ◄ ingetrokken."},{"id":"e3","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a06daab11490f2b92f419673","quote":"Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ ."},{"id":"e4","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-bd60525390b43d8906f5cfe8","quote":"De lidstaten belemmeren niet dat producten die vóór ►C1 20 januari 2027 ◄ overeenkomstig Richtlijn 2006/42/EG in de handel zijn gebracht, op de markt worden aangeboden."},{"id":"e5","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-20dcd5e1902bd61cb845a859","quote":"Elke gewilde en ongewilde verplaatsing van een machine met eigen aandrijving met een daarop meegevoerde bestuurder mag uitsluitend mogelijk zijn indien de bestuurder zich op de bedieningspost bevindt."},{"id":"e6","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a4104fadc3a499dfbb656716","quote":"Wanneer fabrikanten een machine of verwant product in de handel brengen of in bedrijf stellen, waarborgen zij dat deze machine of dit verwante product overeenkomstig de essentiële gezondheids- en veiligheidseisen van bijlage III is ontworpen en gebouwd."},{"id":"e7","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a366e3d1a9eae9d15beb8f15","quote":"Bijlage I, afdeling 3\nBijlage III, hoofdstuk 3"},{"id":"e8","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-26ead602469a1923ba8f064a","quote":"Verwijzingen naar de ingetrokken Richtlijn 2006/42/EG gelden als verwijzingen naar deze verordening en worden gelezen volgens de concordantietabel in bijlage XII."},{"id":"e9","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-134b4650c569fd5d76d35979","quote":"Rectificatie, PB L 169, 4.7.2023, blz. 35 ((EU) 2023/1230)"},{"id":"e10","sourceId":"eu-machinery-directive-2006-42","passageId":"p-1cca5de0d8dd87bf6fa9d5bb","quote":"Zij passen die bepalingen toe met ingang van 29 december 2009."}],"actor":{"text":"Manufacturer or authorised representative within the scope of the cited machinery directive provision","evidenceIds":["e1"]},"action":{"text":"Ensure deliberate or unintended travel of self-propelled machinery carrying a driver is possible only when the driver is at the control station.","evidenceIds":["e1"]},"conditions":[{"text":"Self-propelled machine carrying driver.","evidenceIds":["e1"]}],"timing":[{"text":"The Directive applies up to and including 19 January 2027. Regulation (EU) 2023/1230 repeals it with effect from 20 January 2027 (Article 51(2)) and applies in general from that day; some of its articles apply on other dates (Article 54).","evidenceIds":["e2","e3"]},{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e4"]},{"text":"From 20 January 2027 the corresponding requirement is point 3.3.2 of Annex III to Regulation (EU) 2023/1230, which the manufacturer must meet under Article 10(1). Its text is the same.","evidenceIds":["e5","e6","e7","e8"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","Missing source: the Belgian transposition of Directive 2006/42/EC is not archived and was not read, so the Belgian rule itself is UNKNOWN; the transition to Regulation (EU) 2023/1230 is under timing. Manufacturer design and documentation duties are not automatically site employer duties. No executable rule.","The archive labels Annex I passages of the Directive \"Art. 29\" and Annex III passages of the Regulation \"Art. 6\" by inheritance; the actual places are the annexes.","LR5 improvement 2026-12-26: added the end of application of Directive 2006/42/EC (Regulation (EU) 2023/1230 arts. 51(2), 52(1) and 54), its application start (Directive art. 26(1)) and the corresponding point 3.3.2 of Annex III to the Regulation, each with quoted evidence."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-12-29","evidenceIds":["e10"],"note":"Article 26(1): Member States apply the provisions that transpose the Directive from 29 December 2009. The Belgian transposition is not archived, so its own start date is not verified."},"applicationUntil":{"status":"KNOWN","value":"2027-01-20","evidenceIds":["e2","e3","e9"],"note":"Exclusive: the last day is 19 January 2027. The date is the corrected one: the archived consolidation marks it C1, for the corrigendum in OJ L 169 of 4 July 2023, p. 35."},"verifiedOn":"2026-12-26"}}
```

## lk-5965eec3-508b-4d70-84a4-d927fb335478

- inputSha256: `a984efc8cbbc70fcbacea67cdc87c02fd5472c35e189f8d2b37287d1b2fcc573`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-a27051d422b400d1e9eb18f8 (context), eu-machinery-directive-2006-42/p-bffae9e99e94336ffb6b10ff (cited), eu-machinery-directive-2006-42/p-7a4cb4eabc0aa291ee667153 (context), eu-machinery-regulation-2023-1230/p-58f086783b2cfe1429105f78 (context), eu-machinery-regulation-2023-1230/p-26ead602469a1923ba8f064a (cited), eu-machinery-regulation-2023-1230/p-bd60525390b43d8906f5cfe8 (cited), eu-machinery-regulation-2023-1230/p-ab77056e3d31317fb839b4f1 (context), eu-machinery-regulation-2023-1230/p-a06daab11490f2b92f419673 (cited), eu-machinery-regulation-2023-1230/p-675aef8eeba53e2d08597e00 (context), eu-machinery-regulation-2023-1230/p-20dcd5e1902bd61cb845a859 (context), eu-machinery-regulation-2023-1230/p-eb2dacab1225dd1cdf18d9f5 (cited), eu-machinery-regulation-2023-1230/p-2bee6b0adce3fb4132cc4c12 (context), eu-machinery-regulation-2023-1230/p-68775b255ea1d217be81a82a (context), eu-machinery-regulation-2023-1230/p-a4104fadc3a499dfbb656716 (cited), eu-machinery-regulation-2023-1230/p-ba72fc77938e68cf91a9bcc3 (context), eu-machinery-regulation-2023-1230/p-9e61f23d94219650c0ef201f (context), eu-machinery-regulation-2023-1230/p-a366e3d1a9eae9d15beb8f15 (cited), eu-machinery-regulation-2023-1230/p-2b8d29e68217d2f91f7c9563 (context), eu-machinery-regulation-2023-1230/p-db41a88cfdc049dcde96a703 (context), eu-machinery-regulation-2023-1230/p-134b4650c569fd5d76d35979 (cited), eu-machinery-regulation-2023-1230/p-909fa74a6da28427fa26b1fa (context), eu-machinery-directive-2006-42/p-c5d9aa3c950b8ca397067b2a (context), eu-machinery-directive-2006-42/p-1cca5de0d8dd87bf6fa9d5bb (cited), eu-machinery-directive-2006-42/p-bb8064710bb3c640aaf123ed (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5965eec3-508b-4d70-84a4-d927fb335478","kind":"obligation","title":"Directive: main braking mechanism and independent emergency braking device of self-propelled machinery","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-bffae9e99e94336ffb6b10ff","quote":"De bestuurder moet snelheidsvermindering en het tot stilstand brengen van een machine met eigen aandrijving door middel van een hoofdremmechanisme kunnen bewerkstelligen. Voorzover dat in verband met de veiligheid nodig is, moet, indien het hoofdremmechanisme defect raakt of als niet de benodigde energie is om dit mechanisme in werking te stellen, het afremmen en stoppen van de machine met behulp van een noodinrichting met een volledig onafhankelijk gemakkelijk bereikbaar bedieningsorgaan mogelijk zijn."},{"id":"e2","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-26ead602469a1923ba8f064a","quote":"Richtlijn 2006/42/EG wordt met ingang van ►C1 20 januari 2027 ◄ ingetrokken."},{"id":"e3","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a06daab11490f2b92f419673","quote":"Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ ."},{"id":"e4","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-bd60525390b43d8906f5cfe8","quote":"De lidstaten belemmeren niet dat producten die vóór ►C1 20 januari 2027 ◄ overeenkomstig Richtlijn 2006/42/EG in de handel zijn gebracht, op de markt worden aangeboden."},{"id":"e5","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-eb2dacab1225dd1cdf18d9f5","quote":"De bestuurder moet snelheidsvermindering en het tot stilstand brengen van een machine met eigen aandrijving door middel van een hoofdremmechanisme kunnen bewerkstelligen. Voor zover dat in verband met de veiligheid nodig is, moet het, indien het hoofdremmechanisme defect raakt of als er niet de benodigde energie is om dit mechanisme in werking te stellen, mogelijk zijn de machine met behulp van een noodinrichting met een volledig onafhankelijk gemakkelijk bereikbaar bedieningsorgaan af te remmen en te stoppen."},{"id":"e6","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a4104fadc3a499dfbb656716","quote":"Wanneer fabrikanten een machine of verwant product in de handel brengen of in bedrijf stellen, waarborgen zij dat deze machine of dit verwante product overeenkomstig de essentiële gezondheids- en veiligheidseisen van bijlage III is ontworpen en gebouwd."},{"id":"e7","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a366e3d1a9eae9d15beb8f15","quote":"Bijlage I, afdeling 3\nBijlage III, hoofdstuk 3"},{"id":"e8","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-26ead602469a1923ba8f064a","quote":"Verwijzingen naar de ingetrokken Richtlijn 2006/42/EG gelden als verwijzingen naar deze verordening en worden gelezen volgens de concordantietabel in bijlage XII."},{"id":"e9","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-134b4650c569fd5d76d35979","quote":"Rectificatie, PB L 169, 4.7.2023, blz. 35 ((EU) 2023/1230)"},{"id":"e10","sourceId":"eu-machinery-directive-2006-42","passageId":"p-1cca5de0d8dd87bf6fa9d5bb","quote":"Zij passen die bepalingen toe met ingang van 29 december 2009."}],"actor":{"text":"Manufacturer or authorised representative within the scope of the cited machinery directive provision","evidenceIds":["e1"]},"action":{"text":"Provide main braking mechanism for driver deceleration and stopping and, where safety requires, an emergency braking and stopping device with independent easily reachable control when the main brake fails or lacks energy.","evidenceIds":["e1"]},"conditions":[{"text":"Self-propelled machinery (Annex I point 3.3.3, second paragraph). The main braking mechanism with which the driver can slow down and stop the machinery is required without further condition.","evidenceIds":["e1"]},{"text":"The emergency braking and stopping device with a fully independent, easily accessible control is required only where safety so requires, for the case where the main braking mechanism fails or the energy needed to actuate it is lacking.","evidenceIds":["e1"]}],"timing":[{"text":"The Directive applies up to and including 19 January 2027. Regulation (EU) 2023/1230 repeals it with effect from 20 January 2027 (Article 51(2)) and applies in general from that day; some of its articles apply on other dates (Article 54).","evidenceIds":["e2","e3"]},{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e4"]},{"text":"From 20 January 2027 the corresponding requirement is point 3.3.3 of Annex III to Regulation (EU) 2023/1230, which the manufacturer must meet under Article 10(1). Its text is the same in substance.","evidenceIds":["e5","e6","e7","e8"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","Missing source: the Belgian transposition of Directive 2006/42/EC is not archived and was not read, so the Belgian rule itself is UNKNOWN; the transition to Regulation (EU) 2023/1230 is under timing. Manufacturer design and documentation duties are not automatically site employer duties. No executable rule.","The archive labels Annex I passages of the Directive \"Art. 29\" and Annex III passages of the Regulation \"Art. 6\" by inheritance; the actual places are the annexes.","LR5 improvement 2026-12-26: added the end of application of Directive 2006/42/EC (Regulation (EU) 2023/1230 arts. 51(2), 52(1) and 54), its application start (Directive art. 26(1)) and the corresponding point 3.3.3 of Annex III to the Regulation, each with quoted evidence. Title and conditions now name both requirements of the second paragraph of point 3.3.3: the unconditional main braking mechanism and the conditional emergency device."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-12-29","evidenceIds":["e10"],"note":"Article 26(1): Member States apply the provisions that transpose the Directive from 29 December 2009. The Belgian transposition is not archived, so its own start date is not verified."},"applicationUntil":{"status":"KNOWN","value":"2027-01-20","evidenceIds":["e2","e3","e9"],"note":"Exclusive: the last day is 19 January 2027. The date is the corrected one: the archived consolidation marks it C1, for the corrigendum in OJ L 169 of 4 July 2023, p. 35."},"verifiedOn":"2026-12-26"}}
```

## lk-67559f4f-1e9a-4571-9244-882b4af1ab1e

- inputSha256: `5f23e5cf12d0a6781f8bc784f988a79f5b52e9b757d2668f58c98b60f72ef545`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-b22e0002183a0e61222d75ab (context), eu-machinery-directive-2006-42/p-5ce1c2c4c0402e201ec1f653 (cited), eu-machinery-directive-2006-42/p-08e9d744b30d176880638d72 (context), eu-machinery-regulation-2023-1230/p-58f086783b2cfe1429105f78 (context), eu-machinery-regulation-2023-1230/p-26ead602469a1923ba8f064a (cited), eu-machinery-regulation-2023-1230/p-bd60525390b43d8906f5cfe8 (cited), eu-machinery-regulation-2023-1230/p-ab77056e3d31317fb839b4f1 (context), eu-machinery-regulation-2023-1230/p-a06daab11490f2b92f419673 (cited), eu-machinery-regulation-2023-1230/p-675aef8eeba53e2d08597e00 (context), eu-machinery-regulation-2023-1230/p-b3ad709470042de5f5b142d1 (context), eu-machinery-regulation-2023-1230/p-3e3e9852e8b16d78265f85ec (cited), eu-machinery-regulation-2023-1230/p-d4f513a48512a6b07adf031c (context), eu-machinery-regulation-2023-1230/p-68775b255ea1d217be81a82a (context), eu-machinery-regulation-2023-1230/p-a4104fadc3a499dfbb656716 (cited), eu-machinery-regulation-2023-1230/p-ba72fc77938e68cf91a9bcc3 (context), eu-machinery-regulation-2023-1230/p-9e61f23d94219650c0ef201f (context), eu-machinery-regulation-2023-1230/p-a366e3d1a9eae9d15beb8f15 (cited), eu-machinery-regulation-2023-1230/p-2b8d29e68217d2f91f7c9563 (context), eu-machinery-regulation-2023-1230/p-db41a88cfdc049dcde96a703 (context), eu-machinery-regulation-2023-1230/p-134b4650c569fd5d76d35979 (cited), eu-machinery-regulation-2023-1230/p-909fa74a6da28427fa26b1fa (context), eu-machinery-directive-2006-42/p-c5d9aa3c950b8ca397067b2a (context), eu-machinery-directive-2006-42/p-1cca5de0d8dd87bf6fa9d5bb (cited), eu-machinery-directive-2006-42/p-bb8064710bb3c640aaf123ed (context)

```json
{"schemaVersion":"1.2.0","id":"lk-67559f4f-1e9a-4571-9244-882b4af1ab1e","kind":"obligation","title":"Lifting machinery: static and dynamic testing","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-5ce1c2c4c0402e201ec1f653","quote":"De in punt 4.1.2.3 bedoelde statische en dynamische beproevingen moeten worden uitgevoerd op alle bedrijfsklare hijs- of hefmachines."},{"id":"e2","sourceId":"eu-machinery-directive-2006-42","passageId":"p-5ce1c2c4c0402e201ec1f653","quote":"De fabrikant of diens gemachtigde moet op het tijdstip van het in de handel brengen of van de eerste inbedrijfstelling van een hijs- of hefmachine of van een hijs- of hefgereedschap alle passende maatregelen nemen of laten nemen teneinde te waarborgen dat de bedrijfsklare hijs- of hefmachine of het bedrijfsklare hijs- of hefgereedschap, ongeacht of deze met mankracht of machinaal werken, hun gespecificeerde functies veilig kunnen verrichten."},{"id":"e3","sourceId":"eu-machinery-directive-2006-42","passageId":"p-5ce1c2c4c0402e201ec1f653","quote":"Wanneer de hijs- of hefmachine niet kan worden gemonteerd in de lokalen van de fabrikant of van diens gemachtigde, moeten de nodige maatregelen worden genomen op de plaats van gebruik."},{"id":"e4","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-26ead602469a1923ba8f064a","quote":"Richtlijn 2006/42/EG wordt met ingang van ►C1 20 januari 2027 ◄ ingetrokken."},{"id":"e5","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a06daab11490f2b92f419673","quote":"Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ ."},{"id":"e6","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-bd60525390b43d8906f5cfe8","quote":"De lidstaten belemmeren niet dat producten die vóór ►C1 20 januari 2027 ◄ overeenkomstig Richtlijn 2006/42/EG in de handel zijn gebracht, op de markt worden aangeboden."},{"id":"e7","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-3e3e9852e8b16d78265f85ec","quote":"De in punt 4.1.2.3 bedoelde statische en dynamische tests moeten worden uitgevoerd op alle bedrijfsklare hijs- of hefmachines of verwante producten."},{"id":"e8","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a4104fadc3a499dfbb656716","quote":"Wanneer fabrikanten een machine of verwant product in de handel brengen of in bedrijf stellen, waarborgen zij dat deze machine of dit verwante product overeenkomstig de essentiële gezondheids- en veiligheidseisen van bijlage III is ontworpen en gebouwd."},{"id":"e9","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a366e3d1a9eae9d15beb8f15","quote":"Bijlage I, afdeling 4\nBijlage III, hoofdstuk 4"},{"id":"e10","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-26ead602469a1923ba8f064a","quote":"Verwijzingen naar de ingetrokken Richtlijn 2006/42/EG gelden als verwijzingen naar deze verordening en worden gelezen volgens de concordantietabel in bijlage XII."},{"id":"e11","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-134b4650c569fd5d76d35979","quote":"Rectificatie, PB L 169, 4.7.2023, blz. 35 ((EU) 2023/1230)"},{"id":"e12","sourceId":"eu-machinery-directive-2006-42","passageId":"p-1cca5de0d8dd87bf6fa9d5bb","quote":"Zij passen die bepalingen toe met ingang van 29 december 2009."}],"actor":{"text":"Manufacturer or authorised representative of lifting machinery.","evidenceIds":["e1","e2"]},"action":{"text":"Carry out static and dynamic tests on all ready-for-use lifting machinery.","evidenceIds":["e1"]},"conditions":[{"text":"Where the lifting machinery cannot be assembled at the manufacturer's or authorised representative's premises, the necessary measures are taken at the place of use.","evidenceIds":["e3"]}],"timing":[{"text":"At the time of placing on the market or first putting into service, as part of the measures ensuring that the ready-for-use machinery can perform its specified functions safely; not a recurring in-service inspection.","evidenceIds":["e2"]},{"text":"The Directive applies up to and including 19 January 2027. Regulation (EU) 2023/1230 repeals it with effect from 20 January 2027 (Article 51(2)) and applies in general from that day; some of its articles apply on other dates (Article 54).","evidenceIds":["e4","e5"]},{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e6"]},{"text":"From 20 January 2027 the corresponding requirement is point 4.1.3 of Annex III to Regulation (EU) 2023/1230, which the manufacturer must meet under Article 10(1). Its text is the same in substance and also covers related products; it names the manufacturer only.","evidenceIds":["e7","e8","e9","e10"]}],"limitations":["Unreviewed research from selected archived passages of P1-006; not exhaustive. Empty exceptions does not establish that none exist. Verify surrounding provisions, scope, role, applicable version and Belgian implementation before use.","Directive product/design or conformity obligations; do not infer a general employer inspection obligation. The transition to Regulation (EU) 2023/1230 is under timing; the Belgian transposition of Directive 2006/42/EC is not archived and was not read, so the Belgian rule itself is UNKNOWN.","The archive labels Annex I passages of the Directive \"Art. 29\" and Annex III passages of the Regulation \"Art. 6\" by inheritance; the actual places are the annexes.","LR5 improvement 2026-12-26: added the end of application of Directive 2006/42/EC (Regulation (EU) 2023/1230 arts. 51(2), 52(1) and 54), its application start (Directive art. 26(1)) and the corresponding point 4.1.3 of Annex III to the Regulation, each with quoted evidence."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-12-29","evidenceIds":["e12"],"note":"Article 26(1): Member States apply the provisions that transpose the Directive from 29 December 2009. The Belgian transposition is not archived, so its own start date is not verified."},"applicationUntil":{"status":"KNOWN","value":"2027-01-20","evidenceIds":["e4","e5","e11"],"note":"Exclusive: the last day is 19 January 2027. The date is the corrected one: the archived consolidation marks it C1, for the corrigendum in OJ L 169 of 4 July 2023, p. 35."},"verifiedOn":"2026-12-26"}}
```

## lk-6abc4817-783c-4c33-9d65-fc51f6dc4a87

- inputSha256: `fd529ba33dd870b2b2e8570836150f5a568f217454e8c63410a52d9a87abaaf4`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-7e8f0b6a9500190c8da4313d (context), eu-machinery-directive-2006-42/p-7eb5932ddcbf0dae8a0629f9 (cited), eu-machinery-directive-2006-42/p-34ccaa1c6d3a6e580c6718e7 (context), eu-machinery-regulation-2023-1230/p-58f086783b2cfe1429105f78 (context), eu-machinery-regulation-2023-1230/p-26ead602469a1923ba8f064a (cited), eu-machinery-regulation-2023-1230/p-bd60525390b43d8906f5cfe8 (cited), eu-machinery-regulation-2023-1230/p-ab77056e3d31317fb839b4f1 (context), eu-machinery-regulation-2023-1230/p-a06daab11490f2b92f419673 (cited), eu-machinery-regulation-2023-1230/p-675aef8eeba53e2d08597e00 (context), eu-machinery-regulation-2023-1230/p-8b9974c3e97a8e10fb3e2470 (context), eu-machinery-regulation-2023-1230/p-5e908a5bf994d29495c320cb (cited), eu-machinery-regulation-2023-1230/p-41aa8aaa83180edc79199de0 (context), eu-machinery-regulation-2023-1230/p-68775b255ea1d217be81a82a (context), eu-machinery-regulation-2023-1230/p-a4104fadc3a499dfbb656716 (cited), eu-machinery-regulation-2023-1230/p-ba72fc77938e68cf91a9bcc3 (context), eu-machinery-regulation-2023-1230/p-9e61f23d94219650c0ef201f (context), eu-machinery-regulation-2023-1230/p-a366e3d1a9eae9d15beb8f15 (cited), eu-machinery-regulation-2023-1230/p-2b8d29e68217d2f91f7c9563 (context), eu-machinery-regulation-2023-1230/p-db41a88cfdc049dcde96a703 (context), eu-machinery-regulation-2023-1230/p-134b4650c569fd5d76d35979 (cited), eu-machinery-regulation-2023-1230/p-909fa74a6da28427fa26b1fa (context), eu-machinery-directive-2006-42/p-c5d9aa3c950b8ca397067b2a (context), eu-machinery-directive-2006-42/p-1cca5de0d8dd87bf6fa9d5bb (cited), eu-machinery-directive-2006-42/p-bb8064710bb3c640aaf123ed (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6abc4817-783c-4c33-9d65-fc51f6dc4a87","kind":"obligation","title":"Directive: automatic braking for woodworking machinery","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-7eb5932ddcbf0dae8a0629f9","quote":"de machine moet zijn uitgerust met automatische remmen die het werktuig binnen voldoende korte tijd tot stilstand brengen, wanneer gevaar voor contact met het werktuig bestaat terwijl dit vertraagt;"},{"id":"e2","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-26ead602469a1923ba8f064a","quote":"Richtlijn 2006/42/EG wordt met ingang van ►C1 20 januari 2027 ◄ ingetrokken."},{"id":"e3","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a06daab11490f2b92f419673","quote":"Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ ."},{"id":"e4","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-bd60525390b43d8906f5cfe8","quote":"De lidstaten belemmeren niet dat producten die vóór ►C1 20 januari 2027 ◄ overeenkomstig Richtlijn 2006/42/EG in de handel zijn gebracht, op de markt worden aangeboden."},{"id":"e5","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-5e908a5bf994d29495c320cb","quote":"de machines en verwante producten moeten zijn uitgerust met een automatische rem die het werktuig binnen voldoende korte tijd tot stilstand brengt wanneer het risico bestaat dat het werktuig wordt aangeraakt terwijl het vertraagt;"},{"id":"e6","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a4104fadc3a499dfbb656716","quote":"Wanneer fabrikanten een machine of verwant product in de handel brengen of in bedrijf stellen, waarborgen zij dat deze machine of dit verwante product overeenkomstig de essentiële gezondheids- en veiligheidseisen van bijlage III is ontworpen en gebouwd."},{"id":"e7","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a366e3d1a9eae9d15beb8f15","quote":"Bijlage I, afdeling 2\nBijlage III, hoofdstuk 2"},{"id":"e8","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-26ead602469a1923ba8f064a","quote":"Verwijzingen naar de ingetrokken Richtlijn 2006/42/EG gelden als verwijzingen naar deze verordening en worden gelezen volgens de concordantietabel in bijlage XII."},{"id":"e9","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-134b4650c569fd5d76d35979","quote":"Rectificatie, PB L 169, 4.7.2023, blz. 35 ((EU) 2023/1230)"},{"id":"e10","sourceId":"eu-machinery-directive-2006-42","passageId":"p-1cca5de0d8dd87bf6fa9d5bb","quote":"Zij passen die bepalingen toe met ingang van 29 december 2009."}],"actor":{"text":"Manufacturer of machinery for wood or material with similar physical characteristics.","evidenceIds":["e1"]},"action":{"text":"Provide automatic brakes stopping the tool sufficiently quickly where contact during deceleration presents a hazard.","evidenceIds":["e1"]},"conditions":[{"text":"Danger of contact with the tool during deceleration.","evidenceIds":["e1"]}],"timing":[{"text":"The Directive applies up to and including 19 January 2027. Regulation (EU) 2023/1230 repeals it with effect from 20 January 2027 (Article 51(2)) and applies in general from that day; some of its articles apply on other dates (Article 54).","evidenceIds":["e2","e3"]},{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e4"]},{"text":"From 20 January 2027 the corresponding requirement is point 2.3(c) of Annex III to Regulation (EU) 2023/1230, which the manufacturer must meet under Article 10(1). Its text is the same in substance and also covers related products.","evidenceIds":["e5","e6","e7","e8"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role and applicable version; empty exceptions does not establish that none exist.","Manufacturer product obligations, not by themselves employer inspection duties. Missing source: the Belgian transposition of Directive 2006/42/EC is not archived and was not read, so the Belgian rule itself is UNKNOWN; the transition to Regulation (EU) 2023/1230 is under timing. No executable rule.","The archive labels Annex I passages of the Directive \"Art. 29\" and Annex III passages of the Regulation \"Art. 6\" by inheritance; the actual places are the annexes.","LR5 improvement 2026-12-26: added the end of application of Directive 2006/42/EC (Regulation (EU) 2023/1230 arts. 51(2), 52(1) and 54), its application start (Directive art. 26(1)) and the corresponding point 2.3(c) of Annex III to the Regulation, each with quoted evidence."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-12-29","evidenceIds":["e10"],"note":"Article 26(1): Member States apply the provisions that transpose the Directive from 29 December 2009. The Belgian transposition is not archived, so its own start date is not verified."},"applicationUntil":{"status":"KNOWN","value":"2027-01-20","evidenceIds":["e2","e3","e9"],"note":"Exclusive: the last day is 19 January 2027. The date is the corrected one: the archived consolidation marks it C1, for the corrigendum in OJ L 169 of 4 July 2023, p. 35."},"verifiedOn":"2026-12-26"}}
```

## lk-6baed3cb-7bc3-484e-a040-162a1717934a

- inputSha256: `60244f0c517ddfc4339320667012f30a01fddc978398d2fd9aff2457017395b6`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-851996009f9512abcb30cabd (context), eu-machinery-directive-2006-42/p-bac9f24bd11e80fc2b7a7fd3 (cited), eu-machinery-directive-2006-42/p-70d911b07c1b2c4e88260444 (context), eu-machinery-regulation-2023-1230/p-58f086783b2cfe1429105f78 (context), eu-machinery-regulation-2023-1230/p-26ead602469a1923ba8f064a (cited), eu-machinery-regulation-2023-1230/p-bd60525390b43d8906f5cfe8 (cited), eu-machinery-regulation-2023-1230/p-ab77056e3d31317fb839b4f1 (context), eu-machinery-regulation-2023-1230/p-a06daab11490f2b92f419673 (cited), eu-machinery-regulation-2023-1230/p-675aef8eeba53e2d08597e00 (context), eu-machinery-regulation-2023-1230/p-f35c1dd7ba5047ff85262872 (context), eu-machinery-regulation-2023-1230/p-3d5eb110efd7488dd3ad4f43 (cited), eu-machinery-regulation-2023-1230/p-099f6435f87df3156bc8e3cc (context), eu-machinery-regulation-2023-1230/p-68775b255ea1d217be81a82a (context), eu-machinery-regulation-2023-1230/p-a4104fadc3a499dfbb656716 (cited), eu-machinery-regulation-2023-1230/p-ba72fc77938e68cf91a9bcc3 (context), eu-machinery-regulation-2023-1230/p-9e61f23d94219650c0ef201f (context), eu-machinery-regulation-2023-1230/p-a366e3d1a9eae9d15beb8f15 (cited), eu-machinery-regulation-2023-1230/p-2b8d29e68217d2f91f7c9563 (context), eu-machinery-regulation-2023-1230/p-db41a88cfdc049dcde96a703 (context), eu-machinery-regulation-2023-1230/p-134b4650c569fd5d76d35979 (cited), eu-machinery-regulation-2023-1230/p-909fa74a6da28427fa26b1fa (context), eu-machinery-directive-2006-42/p-c5d9aa3c950b8ca397067b2a (context), eu-machinery-directive-2006-42/p-1cca5de0d8dd87bf6fa9d5bb (cited), eu-machinery-directive-2006-42/p-bb8064710bb3c640aaf123ed (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6baed3cb-7bc3-484e-a040-162a1717934a","kind":"obligation","title":"Directive: protective roof for person-lifting carrier","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-bac9f24bd11e80fc2b7a7fd3","quote":"Indien het risico bestaat dat voorwerpen op de drager vallen en personen in gevaar brengen, moet de drager voorzien zijn van een beschermdak."},{"id":"e2","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-26ead602469a1923ba8f064a","quote":"Richtlijn 2006/42/EG wordt met ingang van ►C1 20 januari 2027 ◄ ingetrokken."},{"id":"e3","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a06daab11490f2b92f419673","quote":"Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ ."},{"id":"e4","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-bd60525390b43d8906f5cfe8","quote":"De lidstaten belemmeren niet dat producten die vóór ►C1 20 januari 2027 ◄ overeenkomstig Richtlijn 2006/42/EG in de handel zijn gebracht, op de markt worden aangeboden."},{"id":"e5","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-3d5eb110efd7488dd3ad4f43","quote":"Indien het risico bestaat dat voorwerpen op de drager vallen en personen in gevaar brengen, moet de drager voorzien zijn van een beschermdak."},{"id":"e6","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a4104fadc3a499dfbb656716","quote":"Wanneer fabrikanten een machine of verwant product in de handel brengen of in bedrijf stellen, waarborgen zij dat deze machine of dit verwante product overeenkomstig de essentiële gezondheids- en veiligheidseisen van bijlage III is ontworpen en gebouwd."},{"id":"e7","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a366e3d1a9eae9d15beb8f15","quote":"Bijlage I, afdeling 6\nBijlage III, hoofdstuk 6"},{"id":"e8","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-26ead602469a1923ba8f064a","quote":"Verwijzingen naar de ingetrokken Richtlijn 2006/42/EG gelden als verwijzingen naar deze verordening en worden gelezen volgens de concordantietabel in bijlage XII."},{"id":"e9","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-134b4650c569fd5d76d35979","quote":"Rectificatie, PB L 169, 4.7.2023, blz. 35 ((EU) 2023/1230)"},{"id":"e10","sourceId":"eu-machinery-directive-2006-42","passageId":"p-1cca5de0d8dd87bf6fa9d5bb","quote":"Zij passen die bepalingen toe met ingang van 29 december 2009."}],"actor":{"text":"Manufacturer of machinery for lifting persons.","evidenceIds":["e1"]},"action":{"text":"Provide a protective roof where falling objects might endanger persons on the carrier.","evidenceIds":["e1"]},"timing":[{"text":"The Directive applies up to and including 19 January 2027. Regulation (EU) 2023/1230 repeals it with effect from 20 January 2027 (Article 51(2)) and applies in general from that day; some of its articles apply on other dates (Article 54).","evidenceIds":["e2","e3"]},{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e4"]},{"text":"From 20 January 2027 the corresponding requirement is point 6.3.3 of Annex III to Regulation (EU) 2023/1230, which the manufacturer must meet under Article 10(1). Its text is the same.","evidenceIds":["e5","e6","e7","e8"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","Manufacturer product obligations, not by themselves employer inspection duties. Missing source: the Belgian transposition of Directive 2006/42/EC is not archived and was not read, so the Belgian rule itself is UNKNOWN; the transition to Regulation (EU) 2023/1230 is under timing. No executable rule.","The archive labels Annex I passages of the Directive \"Art. 29\" and Annex III passages of the Regulation \"Art. 6\" by inheritance; the actual places are the annexes.","LR5 improvement 2026-12-26: added the end of application of Directive 2006/42/EC (Regulation (EU) 2023/1230 arts. 51(2), 52(1) and 54), its application start (Directive art. 26(1)) and the corresponding point 6.3.3 of Annex III to the Regulation, each with quoted evidence."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-12-29","evidenceIds":["e10"],"note":"Article 26(1): Member States apply the provisions that transpose the Directive from 29 December 2009. The Belgian transposition is not archived, so its own start date is not verified."},"applicationUntil":{"status":"KNOWN","value":"2027-01-20","evidenceIds":["e2","e3","e9"],"note":"Exclusive: the last day is 19 January 2027. The date is the corrected one: the archived consolidation marks it C1, for the corrigendum in OJ L 169 of 4 July 2023, p. 35."},"verifiedOn":"2026-12-26"}}
```

## lk-744bb7d5-27ec-48f4-a5ce-f648972a4bd9

- inputSha256: `031dbbf44889a7c9675e3540cff28a80801a992fce3143afaed666d3418aa741`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-bffae9e99e94336ffb6b10ff (context), eu-machinery-directive-2006-42/p-7a4cb4eabc0aa291ee667153 (cited), eu-machinery-directive-2006-42/p-2c9f989af39c0eb51f4086e8 (context), eu-machinery-regulation-2023-1230/p-58f086783b2cfe1429105f78 (context), eu-machinery-regulation-2023-1230/p-26ead602469a1923ba8f064a (cited), eu-machinery-regulation-2023-1230/p-bd60525390b43d8906f5cfe8 (cited), eu-machinery-regulation-2023-1230/p-ab77056e3d31317fb839b4f1 (context), eu-machinery-regulation-2023-1230/p-a06daab11490f2b92f419673 (cited), eu-machinery-regulation-2023-1230/p-675aef8eeba53e2d08597e00 (context), eu-machinery-regulation-2023-1230/p-eb2dacab1225dd1cdf18d9f5 (context), eu-machinery-regulation-2023-1230/p-2bee6b0adce3fb4132cc4c12 (cited), eu-machinery-regulation-2023-1230/p-34d7ca322e8b09ca38fe3c7e (context), eu-machinery-regulation-2023-1230/p-68775b255ea1d217be81a82a (context), eu-machinery-regulation-2023-1230/p-a4104fadc3a499dfbb656716 (cited), eu-machinery-regulation-2023-1230/p-ba72fc77938e68cf91a9bcc3 (context), eu-machinery-regulation-2023-1230/p-9e61f23d94219650c0ef201f (context), eu-machinery-regulation-2023-1230/p-a366e3d1a9eae9d15beb8f15 (cited), eu-machinery-regulation-2023-1230/p-2b8d29e68217d2f91f7c9563 (context), eu-machinery-regulation-2023-1230/p-db41a88cfdc049dcde96a703 (context), eu-machinery-regulation-2023-1230/p-134b4650c569fd5d76d35979 (cited), eu-machinery-regulation-2023-1230/p-909fa74a6da28427fa26b1fa (context), eu-machinery-directive-2006-42/p-c5d9aa3c950b8ca397067b2a (context), eu-machinery-directive-2006-42/p-1cca5de0d8dd87bf6fa9d5bb (cited), eu-machinery-directive-2006-42/p-bb8064710bb3c640aaf123ed (context)

```json
{"schemaVersion":"1.2.0","id":"lk-744bb7d5-27ec-48f4-a5ce-f648972a4bd9","kind":"prohibition","title":"Directive: pedestrian-controlled rotary tool reverse travel","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-7a4cb4eabc0aa291ee667153","quote":"Bij machines waarop een draaiend gereedschap kan worden gemonteerd, mag het in werking stellen van het gereedschap niet mogelijk zijn wanneer de achteruitrijstand is ingeschakeld, behalve indien de verplaatsing van de machine het resultaat is van de beweging van het werktuig. In dit laatste geval moet de snelheid tijdens het achteruitrijden zo laag zijn dat dit geen gevaar voor de bestuurder oplevert."},{"id":"e2","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-26ead602469a1923ba8f064a","quote":"Richtlijn 2006/42/EG wordt met ingang van ►C1 20 januari 2027 ◄ ingetrokken."},{"id":"e3","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a06daab11490f2b92f419673","quote":"Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ ."},{"id":"e4","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-bd60525390b43d8906f5cfe8","quote":"De lidstaten belemmeren niet dat producten die vóór ►C1 20 januari 2027 ◄ overeenkomstig Richtlijn 2006/42/EG in de handel zijn gebracht, op de markt worden aangeboden."},{"id":"e5","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-2bee6b0adce3fb4132cc4c12","quote":"Bij machines waarop een draaiend gereedschap kan worden gemonteerd, mag het in werking stellen van het gereedschap niet mogelijk zijn wanneer de achteruitrijstand is ingeschakeld, behalve indien de verplaatsing van de machine het resultaat is van de beweging van het werktuig. In dit laatste geval moet de snelheid tijdens het achteruitrijden zo laag zijn dat dit geen gevaar voor de bestuurder oplevert."},{"id":"e6","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a4104fadc3a499dfbb656716","quote":"Wanneer fabrikanten een machine of verwant product in de handel brengen of in bedrijf stellen, waarborgen zij dat deze machine of dit verwante product overeenkomstig de essentiële gezondheids- en veiligheidseisen van bijlage III is ontworpen en gebouwd."},{"id":"e7","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a366e3d1a9eae9d15beb8f15","quote":"Bijlage I, afdeling 3\nBijlage III, hoofdstuk 3"},{"id":"e8","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-26ead602469a1923ba8f064a","quote":"Verwijzingen naar de ingetrokken Richtlijn 2006/42/EG gelden als verwijzingen naar deze verordening en worden gelezen volgens de concordantietabel in bijlage XII."},{"id":"e9","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-134b4650c569fd5d76d35979","quote":"Rectificatie, PB L 169, 4.7.2023, blz. 35 ((EU) 2023/1230)"},{"id":"e10","sourceId":"eu-machinery-directive-2006-42","passageId":"p-1cca5de0d8dd87bf6fa9d5bb","quote":"Zij passen die bepalingen toe met ingang van 29 december 2009."},{"id":"e11","sourceId":"eu-machinery-directive-2006-42","passageId":"p-7a4cb4eabc0aa291ee667153","quote":"3.3.4. Verplaatsen van machines met een bestuurder te voet"}],"actor":{"text":"Manufacturer or authorised representative within the scope of the cited machinery directive provision","evidenceIds":["e1"]},"action":{"text":"Prevent rotary tool activation while reverse gear is engaged, except where machine travel results from tool movement; in that case ensure reverse speed does not endanger driver.","evidenceIds":["e1"]},"conditions":[{"text":"Machine on which a rotary tool can be mounted, within Annex I point 3.3.4 on the travel of pedestrian-controlled self-propelled machinery.","evidenceIds":["e1","e11"]}],"exceptions":[{"text":"Travel resulting from tool movement, provided reverse speed is safe.","evidenceIds":["e1"]}],"timing":[{"text":"The Directive applies up to and including 19 January 2027. Regulation (EU) 2023/1230 repeals it with effect from 20 January 2027 (Article 51(2)) and applies in general from that day; some of its articles apply on other dates (Article 54).","evidenceIds":["e2","e3"]},{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e4"]},{"text":"From 20 January 2027 the corresponding requirement is point 3.3.4 of Annex III to Regulation (EU) 2023/1230, which the manufacturer must meet under Article 10(1). Its text is the same.","evidenceIds":["e5","e6","e7","e8"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","Missing source: the Belgian transposition of Directive 2006/42/EC is not archived and was not read, so the Belgian rule itself is UNKNOWN; the transition to Regulation (EU) 2023/1230 is under timing. Manufacturer design and documentation duties are not automatically site employer duties. No executable rule.","The archive labels Annex I passages of the Directive \"Art. 29\" and Annex III passages of the Regulation \"Art. 6\" by inheritance; the actual places are the annexes.","LR5 improvement 2026-12-26: added the end of application of Directive 2006/42/EC (Regulation (EU) 2023/1230 arts. 51(2), 52(1) and 54), its application start (Directive art. 26(1)) and the corresponding point 3.3.4 of Annex III to the Regulation, each with quoted evidence. The condition now cites the heading of point 3.3.4."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-12-29","evidenceIds":["e10"],"note":"Article 26(1): Member States apply the provisions that transpose the Directive from 29 December 2009. The Belgian transposition is not archived, so its own start date is not verified."},"applicationUntil":{"status":"KNOWN","value":"2027-01-20","evidenceIds":["e2","e3","e9"],"note":"Exclusive: the last day is 19 January 2027. The date is the corrected one: the archived consolidation marks it C1, for the corrigendum in OJ L 169 of 4 July 2023, p. 35."},"verifiedOn":"2026-12-26"}}
```

## lk-75d1645f-563c-4454-b497-235f40ef6d29

- inputSha256: `83db650a466a0376694f6280d7aaef0a9ced8e4e7438b990a8639526661faf46`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-7a4cb4eabc0aa291ee667153 (context), eu-machinery-directive-2006-42/p-2c9f989af39c0eb51f4086e8 (cited), eu-machinery-directive-2006-42/p-e8ac18cd8d1f0ca68022d498 (context), eu-machinery-regulation-2023-1230/p-58f086783b2cfe1429105f78 (context), eu-machinery-regulation-2023-1230/p-26ead602469a1923ba8f064a (cited), eu-machinery-regulation-2023-1230/p-bd60525390b43d8906f5cfe8 (cited), eu-machinery-regulation-2023-1230/p-ab77056e3d31317fb839b4f1 (context), eu-machinery-regulation-2023-1230/p-a06daab11490f2b92f419673 (cited), eu-machinery-regulation-2023-1230/p-675aef8eeba53e2d08597e00 (context), eu-machinery-regulation-2023-1230/p-2bee6b0adce3fb4132cc4c12 (context), eu-machinery-regulation-2023-1230/p-34d7ca322e8b09ca38fe3c7e (cited), eu-machinery-regulation-2023-1230/p-f9fb62bed67be6117885fb2c (context), eu-machinery-regulation-2023-1230/p-68775b255ea1d217be81a82a (context), eu-machinery-regulation-2023-1230/p-a4104fadc3a499dfbb656716 (cited), eu-machinery-regulation-2023-1230/p-ba72fc77938e68cf91a9bcc3 (context), eu-machinery-regulation-2023-1230/p-9e61f23d94219650c0ef201f (context), eu-machinery-regulation-2023-1230/p-a366e3d1a9eae9d15beb8f15 (cited), eu-machinery-regulation-2023-1230/p-2b8d29e68217d2f91f7c9563 (context), eu-machinery-regulation-2023-1230/p-db41a88cfdc049dcde96a703 (context), eu-machinery-regulation-2023-1230/p-134b4650c569fd5d76d35979 (cited), eu-machinery-regulation-2023-1230/p-909fa74a6da28427fa26b1fa (context), eu-machinery-directive-2006-42/p-c5d9aa3c950b8ca397067b2a (context), eu-machinery-directive-2006-42/p-1cca5de0d8dd87bf6fa9d5bb (cited), eu-machinery-directive-2006-42/p-bb8064710bb3c640aaf123ed (context), eu-machinery-directive-2006-42/p-dfc80625046962c41dee26b0 (context), eu-machinery-directive-2006-42/p-3a09de13039dee41d7ffe552 (cited), eu-machinery-directive-2006-42/p-d5f0a35611b6aad363fac146 (cited), eu-machinery-directive-2006-42/p-03a902515415f41c171e2c06 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-75d1645f-563c-4454-b497-235f40ef6d29","kind":"obligation","title":"Directive: safe towing coupling","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-2c9f989af39c0eb51f4086e8","quote":"Elke machine die als trekker wordt gebruikt of zelf moet worden voortgetrokken, moet zijn uitgerust met een trekhaakvoorziening of koppeling die zodanig is ontworpen, gebouwd en aangebracht dat het koppelen en loskoppelen gemakkelijk en veilig geschiedt en het ongewild losraken tijdens gebruik wordt voorkomen."},{"id":"e2","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-26ead602469a1923ba8f064a","quote":"Richtlijn 2006/42/EG wordt met ingang van ►C1 20 januari 2027 ◄ ingetrokken."},{"id":"e3","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a06daab11490f2b92f419673","quote":"Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ ."},{"id":"e4","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-bd60525390b43d8906f5cfe8","quote":"De lidstaten belemmeren niet dat producten die vóór ►C1 20 januari 2027 ◄ overeenkomstig Richtlijn 2006/42/EG in de handel zijn gebracht, op de markt worden aangeboden."},{"id":"e5","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-34d7ca322e8b09ca38fe3c7e","quote":"Elke machine die als trekker wordt gebruikt of zelf moet worden voortgetrokken, moet zijn uitgerust met een trekhaakvoorziening of koppeling die zodanig is ontworpen, gebouwd en aangebracht dat het koppelen en loskoppelen gemakkelijk en veilig geschiedt en het ongewild losraken tijdens gebruik wordt voorkomen."},{"id":"e6","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a4104fadc3a499dfbb656716","quote":"Wanneer fabrikanten een machine of verwant product in de handel brengen of in bedrijf stellen, waarborgen zij dat deze machine of dit verwante product overeenkomstig de essentiële gezondheids- en veiligheidseisen van bijlage III is ontworpen en gebouwd."},{"id":"e7","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a366e3d1a9eae9d15beb8f15","quote":"Bijlage I, afdeling 3\nBijlage III, hoofdstuk 3"},{"id":"e8","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-26ead602469a1923ba8f064a","quote":"Verwijzingen naar de ingetrokken Richtlijn 2006/42/EG gelden als verwijzingen naar deze verordening en worden gelezen volgens de concordantietabel in bijlage XII."},{"id":"e9","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-134b4650c569fd5d76d35979","quote":"Rectificatie, PB L 169, 4.7.2023, blz. 35 ((EU) 2023/1230)"},{"id":"e10","sourceId":"eu-machinery-directive-2006-42","passageId":"p-1cca5de0d8dd87bf6fa9d5bb","quote":"Zij passen die bepalingen toe met ingang van 29 december 2009."},{"id":"e11","sourceId":"eu-machinery-directive-2006-42","passageId":"p-3a09de13039dee41d7ffe552","quote":"Deze richtlijn is niet van toepassing op:"},{"id":"e12","sourceId":"eu-machinery-directive-2006-42","passageId":"p-d5f0a35611b6aad363fac146","quote":"de volgende vervoermiddelen:"},{"id":"e13","sourceId":"eu-machinery-directive-2006-42","passageId":"p-d5f0a35611b6aad363fac146","quote":"landbouw- en bosbouwtrekkers, met uitzondering van uitrustingsstukken die op deze voertuigen zijn aangebracht,"},{"id":"e14","sourceId":"eu-machinery-directive-2006-42","passageId":"p-d5f0a35611b6aad363fac146","quote":"motorvoertuigen en hun aanhangwagens die vallen onder Richtlijn 70/156/EEG van de Raad van 6 februari 1970 inzake de onderlinge aanpassing van de wetgevingen van de lidstaten betreffende de goedkeuring van motorvoertuigen en aanhangwagens daarvan ( 1 ), met uitzondering van machines die op deze voertuigen zijn aangebracht,"}],"actor":{"text":"Manufacturer or authorised representative within the scope of the cited machinery directive provision","evidenceIds":["e1"]},"action":{"text":"Equip machines intended to tow or be towed with coupling devices designed, built and arranged for easy and safe coupling and uncoupling and prevention of accidental detachment during use.","evidenceIds":["e1"]},"conditions":[{"text":"Machinery within the scope of the Directive that is used for towing or is intended to be towed.","evidenceIds":["e1"]}],"exceptions":[{"text":"Article 1(2)(e): the Directive does not apply to agricultural and forestry tractors, except equipment fitted to them, or to motor vehicles and their trailers covered by Directive 70/156/EEC, except machinery mounted on them. Such vehicles as such are not subject to this requirement; Article 1(2)(e) lists further excluded means of transport that are not extracted here.","evidenceIds":["e11","e12","e13","e14"]}],"timing":[{"text":"The Directive applies up to and including 19 January 2027. Regulation (EU) 2023/1230 repeals it with effect from 20 January 2027 (Article 51(2)) and applies in general from that day; some of its articles apply on other dates (Article 54).","evidenceIds":["e2","e3"]},{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e4"]},{"text":"From 20 January 2027 the corresponding requirement is point 3.4.6 of Annex III to Regulation (EU) 2023/1230, which the manufacturer must meet under Article 10(1). Its text is the same.","evidenceIds":["e5","e6","e7","e8"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","Missing source: the Belgian transposition of Directive 2006/42/EC is not archived and was not read, so the Belgian rule itself is UNKNOWN; the transition to Regulation (EU) 2023/1230 is under timing. Manufacturer design and documentation duties are not automatically site employer duties. No executable rule.","The archive labels Annex I passages of the Directive \"Art. 29\" and Annex III passages of the Regulation \"Art. 6\" by inheritance; the actual places are the annexes.","Regulation (EU) 2023/1230 Article 2 has its own, differently worded, exclusions for tractors and vehicles; they were not extracted for this record.","LR5 improvement 2026-12-26: added the end of application of Directive 2006/42/EC (Regulation (EU) 2023/1230 arts. 51(2), 52(1) and 54), its application start (Directive art. 26(1)) and the corresponding point 3.4.6 of Annex III to the Regulation, each with quoted evidence. Added the Article 1(2)(e) exclusion of agricultural and forestry tractors and of type-approved motor vehicles and their trailers."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-12-29","evidenceIds":["e10"],"note":"Article 26(1): Member States apply the provisions that transpose the Directive from 29 December 2009. The Belgian transposition is not archived, so its own start date is not verified."},"applicationUntil":{"status":"KNOWN","value":"2027-01-20","evidenceIds":["e2","e3","e9"],"note":"Exclusive: the last day is 19 January 2027. The date is the corrected one: the archived consolidation marks it C1, for the corrigendum in OJ L 169 of 4 July 2023, p. 35."},"verifiedOn":"2026-12-26"}}
```

## lk-839c0236-9695-41b8-a4cb-5165f4651899

- inputSha256: `c7763763fc9700476fa0c3417d23ed3a2a2eeae045aefc8717d85d75aafd46b8`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-bac9f24bd11e80fc2b7a7fd3 (cited), eu-machinery-directive-2006-42/p-70d911b07c1b2c4e88260444 (cited), eu-machinery-directive-2006-42/p-241683d68744746965522f25 (context), eu-machinery-directive-2006-42/p-851996009f9512abcb30cabd (context), eu-machinery-regulation-2023-1230/p-58f086783b2cfe1429105f78 (context), eu-machinery-regulation-2023-1230/p-26ead602469a1923ba8f064a (cited), eu-machinery-regulation-2023-1230/p-bd60525390b43d8906f5cfe8 (cited), eu-machinery-regulation-2023-1230/p-ab77056e3d31317fb839b4f1 (context), eu-machinery-regulation-2023-1230/p-a06daab11490f2b92f419673 (cited), eu-machinery-regulation-2023-1230/p-675aef8eeba53e2d08597e00 (context), eu-machinery-regulation-2023-1230/p-f35c1dd7ba5047ff85262872 (context), eu-machinery-regulation-2023-1230/p-3d5eb110efd7488dd3ad4f43 (cited), eu-machinery-regulation-2023-1230/p-099f6435f87df3156bc8e3cc (context), eu-machinery-regulation-2023-1230/p-68775b255ea1d217be81a82a (context), eu-machinery-regulation-2023-1230/p-a4104fadc3a499dfbb656716 (cited), eu-machinery-regulation-2023-1230/p-ba72fc77938e68cf91a9bcc3 (context), eu-machinery-regulation-2023-1230/p-9e61f23d94219650c0ef201f (context), eu-machinery-regulation-2023-1230/p-a366e3d1a9eae9d15beb8f15 (cited), eu-machinery-regulation-2023-1230/p-2b8d29e68217d2f91f7c9563 (context), eu-machinery-regulation-2023-1230/p-db41a88cfdc049dcde96a703 (context), eu-machinery-regulation-2023-1230/p-134b4650c569fd5d76d35979 (cited), eu-machinery-regulation-2023-1230/p-909fa74a6da28427fa26b1fa (context), eu-machinery-directive-2006-42/p-c5d9aa3c950b8ca397067b2a (context), eu-machinery-directive-2006-42/p-1cca5de0d8dd87bf6fa9d5bb (cited), eu-machinery-directive-2006-42/p-bb8064710bb3c640aaf123ed (context)

```json
{"schemaVersion":"1.2.0","id":"lk-839c0236-9695-41b8-a4cb-5165f4651899","kind":"obligation","title":"Directive: carrier braking deceleration safety","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-70d911b07c1b2c4e88260444","quote":"De remvertraging bij het stoppen mag geen gevaar opleveren voor de personen die zich in of op de drager bevinden, ongeacht de belasting van de drager."},{"id":"e2","sourceId":"eu-machinery-directive-2006-42","passageId":"p-bac9f24bd11e80fc2b7a7fd3","quote":"6.4. MACHINES DIE VASTE STOPPLAATSEN BEDIENEN"},{"id":"e3","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-26ead602469a1923ba8f064a","quote":"Richtlijn 2006/42/EG wordt met ingang van ►C1 20 januari 2027 ◄ ingetrokken."},{"id":"e4","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a06daab11490f2b92f419673","quote":"Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ ."},{"id":"e5","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-bd60525390b43d8906f5cfe8","quote":"De lidstaten belemmeren niet dat producten die vóór ►C1 20 januari 2027 ◄ overeenkomstig Richtlijn 2006/42/EG in de handel zijn gebracht, op de markt worden aangeboden."},{"id":"e6","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-3d5eb110efd7488dd3ad4f43","quote":"De remvertraging bij het stoppen mag geen gevaar opleveren voor de personen die zich in of op de drager bevinden, ongeacht de belasting van de drager."},{"id":"e7","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a4104fadc3a499dfbb656716","quote":"Wanneer fabrikanten een machine of verwant product in de handel brengen of in bedrijf stellen, waarborgen zij dat deze machine of dit verwante product overeenkomstig de essentiële gezondheids- en veiligheidseisen van bijlage III is ontworpen en gebouwd."},{"id":"e8","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a366e3d1a9eae9d15beb8f15","quote":"Bijlage I, afdeling 6\nBijlage III, hoofdstuk 6"},{"id":"e9","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-26ead602469a1923ba8f064a","quote":"Verwijzingen naar de ingetrokken Richtlijn 2006/42/EG gelden als verwijzingen naar deze verordening en worden gelezen volgens de concordantietabel in bijlage XII."},{"id":"e10","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-134b4650c569fd5d76d35979","quote":"Rectificatie, PB L 169, 4.7.2023, blz. 35 ((EU) 2023/1230)"},{"id":"e11","sourceId":"eu-machinery-directive-2006-42","passageId":"p-1cca5de0d8dd87bf6fa9d5bb","quote":"Zij passen die bepalingen toe met ingang van 29 december 2009."}],"actor":{"text":"Manufacturer of machinery for lifting persons","evidenceIds":["e1"]},"action":{"text":"Ensure stopping deceleration does not endanger people in or on the carrier regardless of carrier load.","evidenceIds":["e1"]},"conditions":[{"text":"Persons are in or on the carrier during stopping; applies irrespective of carrier load.","evidenceIds":["e1"]},{"text":"The requirement sits in Annex I point 6.4.1, which covers machinery for lifting persons that serves fixed landings.","evidenceIds":["e2"]}],"timing":[{"text":"The Directive applies up to and including 19 January 2027. Regulation (EU) 2023/1230 repeals it with effect from 20 January 2027 (Article 51(2)) and applies in general from that day; some of its articles apply on other dates (Article 54).","evidenceIds":["e3","e4"]},{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e5"]},{"text":"From 20 January 2027 the corresponding requirement is point 6.4.1 of Annex III to Regulation (EU) 2023/1230, which the manufacturer must meet under Article 10(1). Its text is the same.","evidenceIds":["e6","e7","e8","e9"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","Manufacturer product obligations, not by themselves employer inspection duties. Missing source: the Belgian transposition of Directive 2006/42/EC is not archived and was not read, so the Belgian rule itself is UNKNOWN; the transition to Regulation (EU) 2023/1230 is under timing. No executable rule.","The archive labels Annex I passages of the Directive \"Art. 29\" and Annex III passages of the Regulation \"Art. 6\" by inheritance; the actual places are the annexes.","LR5 improvement 2026-12-26: added the end of application of Directive 2006/42/EC (Regulation (EU) 2023/1230 arts. 51(2), 52(1) and 54), its application start (Directive art. 26(1)) and the corresponding point 6.4.1 of Annex III to the Regulation, each with quoted evidence."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-12-29","evidenceIds":["e11"],"note":"Article 26(1): Member States apply the provisions that transpose the Directive from 29 December 2009. The Belgian transposition is not archived, so its own start date is not verified."},"applicationUntil":{"status":"KNOWN","value":"2027-01-20","evidenceIds":["e3","e4","e10"],"note":"Exclusive: the last day is 19 January 2027. The date is the corrected one: the archived consolidation marks it C1, for the corrigendum in OJ L 169 of 4 July 2023, p. 35."},"verifiedOn":"2026-12-26"}}
```

## lk-8a2cc747-05dc-4d76-a124-39ec3e75c0b9

- inputSha256: `6b187c747b900a6456eee5dc6bd580fad44f308c2ce4da4e07ad6e0e900db3a9`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-30cec0516e9f0e7000be71c8 (context), eu-machinery-directive-2006-42/p-b22e0002183a0e61222d75ab (cited), eu-machinery-directive-2006-42/p-5ce1c2c4c0402e201ec1f653 (context), eu-machinery-regulation-2023-1230/p-58f086783b2cfe1429105f78 (context), eu-machinery-regulation-2023-1230/p-26ead602469a1923ba8f064a (cited), eu-machinery-regulation-2023-1230/p-bd60525390b43d8906f5cfe8 (cited), eu-machinery-regulation-2023-1230/p-ab77056e3d31317fb839b4f1 (context), eu-machinery-regulation-2023-1230/p-a06daab11490f2b92f419673 (cited), eu-machinery-regulation-2023-1230/p-675aef8eeba53e2d08597e00 (context), eu-machinery-regulation-2023-1230/p-b3ad709470042de5f5b142d1 (context), eu-machinery-regulation-2023-1230/p-3e3e9852e8b16d78265f85ec (cited), eu-machinery-regulation-2023-1230/p-d4f513a48512a6b07adf031c (context), eu-machinery-regulation-2023-1230/p-68775b255ea1d217be81a82a (context), eu-machinery-regulation-2023-1230/p-a4104fadc3a499dfbb656716 (cited), eu-machinery-regulation-2023-1230/p-ba72fc77938e68cf91a9bcc3 (context), eu-machinery-regulation-2023-1230/p-9e61f23d94219650c0ef201f (context), eu-machinery-regulation-2023-1230/p-a366e3d1a9eae9d15beb8f15 (cited), eu-machinery-regulation-2023-1230/p-2b8d29e68217d2f91f7c9563 (context), eu-machinery-regulation-2023-1230/p-db41a88cfdc049dcde96a703 (context), eu-machinery-regulation-2023-1230/p-134b4650c569fd5d76d35979 (cited), eu-machinery-regulation-2023-1230/p-909fa74a6da28427fa26b1fa (context), eu-machinery-directive-2006-42/p-c5d9aa3c950b8ca397067b2a (context), eu-machinery-directive-2006-42/p-1cca5de0d8dd87bf6fa9d5bb (cited), eu-machinery-directive-2006-42/p-bb8064710bb3c640aaf123ed (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8a2cc747-05dc-4d76-a124-39ec3e75c0b9","kind":"obligation","title":"Directive: fixed landing access guards and interlocking","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-b22e0002183a0e61222d75ab","quote":"Indien het risico bestaat dat personen in de door de drager doorlopen ruimte vallen wanneer de drager niet op de stopplaats aanwezig is, moeten afschermingen worden aangebracht om dit risico te voorkomen. Deze afschermingen mogen niet in de richting van de doorlopen ruimte opengaan. Ze moeten voorzien zijn van een vergrendelingsinrichting bediend door de positie van de drager, ter voorkoming van:"},{"id":"e2","sourceId":"eu-machinery-directive-2006-42","passageId":"p-b22e0002183a0e61222d75ab","quote":"gevaarlijke bewegingen van de drager, voordat de afschermingen gesloten en vergrendeld zijn,"},{"id":"e3","sourceId":"eu-machinery-directive-2006-42","passageId":"p-b22e0002183a0e61222d75ab","quote":"de gevaarlijke opening van een afscherming, voordat de drager is gestopt op de overeenstemmende stopplaats."},{"id":"e4","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-26ead602469a1923ba8f064a","quote":"Richtlijn 2006/42/EG wordt met ingang van ►C1 20 januari 2027 ◄ ingetrokken."},{"id":"e5","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a06daab11490f2b92f419673","quote":"Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ ."},{"id":"e6","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-bd60525390b43d8906f5cfe8","quote":"De lidstaten belemmeren niet dat producten die vóór ►C1 20 januari 2027 ◄ overeenkomstig Richtlijn 2006/42/EG in de handel zijn gebracht, op de markt worden aangeboden."},{"id":"e7","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-3e3e9852e8b16d78265f85ec","quote":"Indien het risico bestaat dat personen in de door de drager doorlopen ruimte vallen wanneer de drager niet op de stopplaats aanwezig is, moeten afschermingen worden aangebracht om dit risico te voorkomen. Die afschermingen mogen niet in de richting van de doorlopen ruimte opengaan. Ze moeten voorzien zijn van een vergrendelingsinrichting met een door de positie van de drager gecontroleerde vergrendeling van de afscherming, ter voorkoming van:"},{"id":"e8","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a4104fadc3a499dfbb656716","quote":"Wanneer fabrikanten een machine of verwant product in de handel brengen of in bedrijf stellen, waarborgen zij dat deze machine of dit verwante product overeenkomstig de essentiële gezondheids- en veiligheidseisen van bijlage III is ontworpen en gebouwd."},{"id":"e9","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a366e3d1a9eae9d15beb8f15","quote":"Bijlage I, afdeling 4\nBijlage III, hoofdstuk 4"},{"id":"e10","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-26ead602469a1923ba8f064a","quote":"Verwijzingen naar de ingetrokken Richtlijn 2006/42/EG gelden als verwijzingen naar deze verordening en worden gelezen volgens de concordantietabel in bijlage XII."},{"id":"e11","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-134b4650c569fd5d76d35979","quote":"Rectificatie, PB L 169, 4.7.2023, blz. 35 ((EU) 2023/1230)"},{"id":"e12","sourceId":"eu-machinery-directive-2006-42","passageId":"p-1cca5de0d8dd87bf6fa9d5bb","quote":"Zij passen die bepalingen toe met ingang van 29 december 2009."},{"id":"e13","sourceId":"eu-machinery-directive-2006-42","passageId":"p-b22e0002183a0e61222d75ab","quote":"4.1.2.8. Machines die vaste stopplaatsen bedienen"},{"id":"e14","sourceId":"eu-machinery-directive-2006-42","passageId":"p-b22e0002183a0e61222d75ab","quote":"4.1.2.8.5. Stopplaatsen"}],"actor":{"text":"Manufacturer or authorised representative within the scope of the cited machinery directive provision","evidenceIds":["e1","e2","e3"]},"action":{"text":"Provide guards to prevent falling into the carrier travel space when carrier is absent; prevent guards opening into the travel space and interlock by carrier position to prevent dangerous movement until guards are closed and locked and prevent dangerous opening before carrier stops at corresponding landing.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Lifting machinery serving fixed landings (Annex I Part 4, point 4.1.2.8); the requirement is point 4.1.2.8.5 on landings.","evidenceIds":["e13","e14"]},{"text":"Risk of persons falling into carrier travel space while carrier absent from landing.","evidenceIds":["e1","e2","e3"]}],"timing":[{"text":"The Directive applies up to and including 19 January 2027. Regulation (EU) 2023/1230 repeals it with effect from 20 January 2027 (Article 51(2)) and applies in general from that day; some of its articles apply on other dates (Article 54).","evidenceIds":["e4","e5"]},{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e6"]},{"text":"From 20 January 2027 the corresponding requirement is point 4.1.2.8.5 of Annex III to Regulation (EU) 2023/1230, which the manufacturer must meet under Article 10(1). Its text is the same in substance.","evidenceIds":["e7","e8","e9","e10"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","Missing source: the Belgian transposition of Directive 2006/42/EC is not archived and was not read, so the Belgian rule itself is UNKNOWN; the transition to Regulation (EU) 2023/1230 is under timing. Manufacturer design and documentation duties are not automatically site employer duties. No executable rule.","The archive labels Annex I passages of the Directive \"Art. 29\" and Annex III passages of the Regulation \"Art. 6\" by inheritance; the actual places are the annexes.","LR5 improvement 2026-12-26: added the end of application of Directive 2006/42/EC (Regulation (EU) 2023/1230 arts. 51(2), 52(1) and 54), its application start (Directive art. 26(1)) and the corresponding point 4.1.2.8.5 of Annex III to the Regulation, each with quoted evidence. Added the condition that the machinery serves fixed landings (point 4.1.2.8)."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-12-29","evidenceIds":["e12"],"note":"Article 26(1): Member States apply the provisions that transpose the Directive from 29 December 2009. The Belgian transposition is not archived, so its own start date is not verified."},"applicationUntil":{"status":"KNOWN","value":"2027-01-20","evidenceIds":["e4","e5","e11"],"note":"Exclusive: the last day is 19 January 2027. The date is the corrected one: the archived consolidation marks it C1, for the corrigendum in OJ L 169 of 4 July 2023, p. 35."},"verifiedOn":"2026-12-26"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### eu-machinery-directive-2006-42 p-851996009f9512abcb30cabd (context by lk-477cdf79-4661-445a-8d1b-bde7e6bfbc69, lk-6baed3cb-7bc3-484e-a040-162a1717934a, lk-839c0236-9695-41b8-a4cb-5165f4651899)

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

### eu-machinery-directive-2006-42 p-bac9f24bd11e80fc2b7a7fd3 (cited by lk-477cdf79-4661-445a-8d1b-bde7e6bfbc69, lk-6baed3cb-7bc3-484e-a040-162a1717934a, lk-839c0236-9695-41b8-a4cb-5165f4651899)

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

### eu-machinery-directive-2006-42 p-70d911b07c1b2c4e88260444 (cited by lk-477cdf79-4661-445a-8d1b-bde7e6bfbc69, lk-6baed3cb-7bc3-484e-a040-162a1717934a, lk-839c0236-9695-41b8-a4cb-5165f4651899)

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

### eu-machinery-regulation-2023-1230 p-58f086783b2cfe1429105f78 (context by lk-477cdf79-4661-445a-8d1b-bde7e6bfbc69, lk-4e72a70d-20b4-4542-9f88-8f98965d57c0, lk-5965eec3-508b-4d70-84a4-d927fb335478, lk-67559f4f-1e9a-4571-9244-882b4af1ab1e, lk-6abc4817-783c-4c33-9d65-fc51f6dc4a87, lk-6baed3cb-7bc3-484e-a040-162a1717934a, lk-744bb7d5-27ec-48f4-a5ce-f648972a4bd9, lk-75d1645f-563c-4454-b497-235f40ef6d29, lk-839c0236-9695-41b8-a4cb-5165f4651899, lk-8a2cc747-05dc-4d76-a124-39ec3e75c0b9)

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

### eu-machinery-regulation-2023-1230 p-26ead602469a1923ba8f064a (cited by lk-477cdf79-4661-445a-8d1b-bde7e6bfbc69, lk-4e72a70d-20b4-4542-9f88-8f98965d57c0, lk-5965eec3-508b-4d70-84a4-d927fb335478, lk-67559f4f-1e9a-4571-9244-882b4af1ab1e, lk-6abc4817-783c-4c33-9d65-fc51f6dc4a87, lk-6baed3cb-7bc3-484e-a040-162a1717934a, lk-744bb7d5-27ec-48f4-a5ce-f648972a4bd9, lk-75d1645f-563c-4454-b497-235f40ef6d29, lk-839c0236-9695-41b8-a4cb-5165f4651899, lk-8a2cc747-05dc-4d76-a124-39ec3e75c0b9)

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

### eu-machinery-regulation-2023-1230 p-bd60525390b43d8906f5cfe8 (cited by lk-477cdf79-4661-445a-8d1b-bde7e6bfbc69, lk-4e72a70d-20b4-4542-9f88-8f98965d57c0, lk-5965eec3-508b-4d70-84a4-d927fb335478, lk-67559f4f-1e9a-4571-9244-882b4af1ab1e, lk-6abc4817-783c-4c33-9d65-fc51f6dc4a87, lk-6baed3cb-7bc3-484e-a040-162a1717934a, lk-744bb7d5-27ec-48f4-a5ce-f648972a4bd9, lk-75d1645f-563c-4454-b497-235f40ef6d29, lk-839c0236-9695-41b8-a4cb-5165f4651899, lk-8a2cc747-05dc-4d76-a124-39ec3e75c0b9)

```text
Artikel 52
Overgangsbepalingen
1.
De lidstaten belemmeren niet dat producten die vóór ►C1 20 januari 2027 ◄ overeenkomstig Richtlijn 2006/42/EG in de handel zijn gebracht, op de markt worden aangeboden. Hoofdstuk VI van deze verordening is echter met ingang van ►C1 19 juli 2023 ◄ in plaats van artikel 11 van Richtlijn 2006/42/EG van overeenkomstige toepassing op dergelijke producten, met inbegrip van producten waarvoor al een procedure overeenkomstig dat artikel is ingeleid.
2.
Certificaten van EG-typeonderzoek en goedkeuringsbesluiten die overeenkomstig artikel 12 van Richtlijn 2006/42/EG zijn afgegeven, blijven geldig totdat zij verstrijken.
```

### eu-machinery-regulation-2023-1230 p-ab77056e3d31317fb839b4f1 (context by lk-477cdf79-4661-445a-8d1b-bde7e6bfbc69, lk-4e72a70d-20b4-4542-9f88-8f98965d57c0, lk-5965eec3-508b-4d70-84a4-d927fb335478, lk-67559f4f-1e9a-4571-9244-882b4af1ab1e, lk-6abc4817-783c-4c33-9d65-fc51f6dc4a87, lk-6baed3cb-7bc3-484e-a040-162a1717934a, lk-744bb7d5-27ec-48f4-a5ce-f648972a4bd9, lk-75d1645f-563c-4454-b497-235f40ef6d29, lk-839c0236-9695-41b8-a4cb-5165f4651899, lk-8a2cc747-05dc-4d76-a124-39ec3e75c0b9)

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

### eu-machinery-regulation-2023-1230 p-a06daab11490f2b92f419673 (cited by lk-477cdf79-4661-445a-8d1b-bde7e6bfbc69, lk-4e72a70d-20b4-4542-9f88-8f98965d57c0, lk-5965eec3-508b-4d70-84a4-d927fb335478, lk-67559f4f-1e9a-4571-9244-882b4af1ab1e, lk-6abc4817-783c-4c33-9d65-fc51f6dc4a87, lk-6baed3cb-7bc3-484e-a040-162a1717934a, lk-744bb7d5-27ec-48f4-a5ce-f648972a4bd9, lk-75d1645f-563c-4454-b497-235f40ef6d29, lk-839c0236-9695-41b8-a4cb-5165f4651899, lk-8a2cc747-05dc-4d76-a124-39ec3e75c0b9)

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

### eu-machinery-regulation-2023-1230 p-675aef8eeba53e2d08597e00 (context by lk-477cdf79-4661-445a-8d1b-bde7e6bfbc69, lk-4e72a70d-20b4-4542-9f88-8f98965d57c0, lk-5965eec3-508b-4d70-84a4-d927fb335478, lk-67559f4f-1e9a-4571-9244-882b4af1ab1e, lk-6abc4817-783c-4c33-9d65-fc51f6dc4a87, lk-6baed3cb-7bc3-484e-a040-162a1717934a, lk-744bb7d5-27ec-48f4-a5ce-f648972a4bd9, lk-75d1645f-563c-4454-b497-235f40ef6d29, lk-839c0236-9695-41b8-a4cb-5165f4651899, lk-8a2cc747-05dc-4d76-a124-39ec3e75c0b9)

```text
artikel 50, lid 1, met ingang van ►C1 20 oktober 2026 ◄ ;
c)
```

### eu-machinery-regulation-2023-1230 p-66e9b21b2aecce1ee3e7ffb4 (context by lk-477cdf79-4661-445a-8d1b-bde7e6bfbc69)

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

### eu-machinery-regulation-2023-1230 p-f35c1dd7ba5047ff85262872 (cited by lk-477cdf79-4661-445a-8d1b-bde7e6bfbc69, lk-6baed3cb-7bc3-484e-a040-162a1717934a, lk-839c0236-9695-41b8-a4cb-5165f4651899)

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

### eu-machinery-regulation-2023-1230 p-3d5eb110efd7488dd3ad4f43 (cited by lk-477cdf79-4661-445a-8d1b-bde7e6bfbc69, lk-6baed3cb-7bc3-484e-a040-162a1717934a, lk-839c0236-9695-41b8-a4cb-5165f4651899)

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

### eu-machinery-regulation-2023-1230 p-68775b255ea1d217be81a82a (context by lk-477cdf79-4661-445a-8d1b-bde7e6bfbc69, lk-4e72a70d-20b4-4542-9f88-8f98965d57c0, lk-5965eec3-508b-4d70-84a4-d927fb335478, lk-67559f4f-1e9a-4571-9244-882b4af1ab1e, lk-6abc4817-783c-4c33-9d65-fc51f6dc4a87, lk-6baed3cb-7bc3-484e-a040-162a1717934a, lk-744bb7d5-27ec-48f4-a5ce-f648972a4bd9, lk-75d1645f-563c-4454-b497-235f40ef6d29, lk-839c0236-9695-41b8-a4cb-5165f4651899, lk-8a2cc747-05dc-4d76-a124-39ec3e75c0b9)

```text
Artikel 9
Specifieke harmonisatiewetgeving van de Unie
Indien voor bepaalde producten die binnen het toepassingsgebied van deze verordening vallen, de risico’s die met de essentiële gezondheids- en veiligheidseisen van bijlage III worden aangepakt volledig of gedeeltelijk vallen onder harmonisatiewetgeving van de Unie die specifieker is dan deze verordening, is deze verordening niet van toepassing op dat product voor zover dergelijke risico’s onder die specifieke Uniewetgeving vallen.
HOOFDSTUK II
VERPLICHTINGEN VAN MARKTDEELNEMERS
```

### eu-machinery-regulation-2023-1230 p-a4104fadc3a499dfbb656716 (cited by lk-477cdf79-4661-445a-8d1b-bde7e6bfbc69, lk-4e72a70d-20b4-4542-9f88-8f98965d57c0, lk-5965eec3-508b-4d70-84a4-d927fb335478, lk-67559f4f-1e9a-4571-9244-882b4af1ab1e, lk-6abc4817-783c-4c33-9d65-fc51f6dc4a87, lk-6baed3cb-7bc3-484e-a040-162a1717934a, lk-744bb7d5-27ec-48f4-a5ce-f648972a4bd9, lk-75d1645f-563c-4454-b497-235f40ef6d29, lk-839c0236-9695-41b8-a4cb-5165f4651899, lk-8a2cc747-05dc-4d76-a124-39ec3e75c0b9)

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

### eu-machinery-regulation-2023-1230 p-ba72fc77938e68cf91a9bcc3 (context by lk-477cdf79-4661-445a-8d1b-bde7e6bfbc69, lk-4e72a70d-20b4-4542-9f88-8f98965d57c0, lk-5965eec3-508b-4d70-84a4-d927fb335478, lk-67559f4f-1e9a-4571-9244-882b4af1ab1e, lk-6abc4817-783c-4c33-9d65-fc51f6dc4a87, lk-6baed3cb-7bc3-484e-a040-162a1717934a, lk-744bb7d5-27ec-48f4-a5ce-f648972a4bd9, lk-75d1645f-563c-4454-b497-235f40ef6d29, lk-839c0236-9695-41b8-a4cb-5165f4651899, lk-8a2cc747-05dc-4d76-a124-39ec3e75c0b9)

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

### eu-machinery-regulation-2023-1230 p-9e61f23d94219650c0ef201f (context by lk-477cdf79-4661-445a-8d1b-bde7e6bfbc69, lk-4e72a70d-20b4-4542-9f88-8f98965d57c0, lk-5965eec3-508b-4d70-84a4-d927fb335478, lk-67559f4f-1e9a-4571-9244-882b4af1ab1e, lk-6abc4817-783c-4c33-9d65-fc51f6dc4a87, lk-6baed3cb-7bc3-484e-a040-162a1717934a, lk-744bb7d5-27ec-48f4-a5ce-f648972a4bd9, lk-75d1645f-563c-4454-b497-235f40ef6d29, lk-839c0236-9695-41b8-a4cb-5165f4651899, lk-8a2cc747-05dc-4d76-a124-39ec3e75c0b9)

```text
Artikel 29
```

### eu-machinery-regulation-2023-1230 p-a366e3d1a9eae9d15beb8f15 (cited by lk-477cdf79-4661-445a-8d1b-bde7e6bfbc69, lk-4e72a70d-20b4-4542-9f88-8f98965d57c0, lk-5965eec3-508b-4d70-84a4-d927fb335478, lk-67559f4f-1e9a-4571-9244-882b4af1ab1e, lk-6abc4817-783c-4c33-9d65-fc51f6dc4a87, lk-6baed3cb-7bc3-484e-a040-162a1717934a, lk-744bb7d5-27ec-48f4-a5ce-f648972a4bd9, lk-75d1645f-563c-4454-b497-235f40ef6d29, lk-839c0236-9695-41b8-a4cb-5165f4651899, lk-8a2cc747-05dc-4d76-a124-39ec3e75c0b9)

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

### eu-machinery-regulation-2023-1230 p-2b8d29e68217d2f91f7c9563 (context by lk-477cdf79-4661-445a-8d1b-bde7e6bfbc69, lk-4e72a70d-20b4-4542-9f88-8f98965d57c0, lk-5965eec3-508b-4d70-84a4-d927fb335478, lk-67559f4f-1e9a-4571-9244-882b4af1ab1e, lk-6abc4817-783c-4c33-9d65-fc51f6dc4a87, lk-6baed3cb-7bc3-484e-a040-162a1717934a, lk-744bb7d5-27ec-48f4-a5ce-f648972a4bd9, lk-75d1645f-563c-4454-b497-235f40ef6d29, lk-839c0236-9695-41b8-a4cb-5165f4651899, lk-8a2cc747-05dc-4d76-a124-39ec3e75c0b9)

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

### eu-machinery-regulation-2023-1230 p-db41a88cfdc049dcde96a703 (context by lk-477cdf79-4661-445a-8d1b-bde7e6bfbc69, lk-4e72a70d-20b4-4542-9f88-8f98965d57c0, lk-5965eec3-508b-4d70-84a4-d927fb335478, lk-67559f4f-1e9a-4571-9244-882b4af1ab1e, lk-6abc4817-783c-4c33-9d65-fc51f6dc4a87, lk-6baed3cb-7bc3-484e-a040-162a1717934a, lk-744bb7d5-27ec-48f4-a5ce-f648972a4bd9, lk-75d1645f-563c-4454-b497-235f40ef6d29, lk-839c0236-9695-41b8-a4cb-5165f4651899, lk-8a2cc747-05dc-4d76-a124-39ec3e75c0b9)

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

### eu-machinery-regulation-2023-1230 p-134b4650c569fd5d76d35979 (cited by lk-477cdf79-4661-445a-8d1b-bde7e6bfbc69, lk-4e72a70d-20b4-4542-9f88-8f98965d57c0, lk-5965eec3-508b-4d70-84a4-d927fb335478, lk-67559f4f-1e9a-4571-9244-882b4af1ab1e, lk-6abc4817-783c-4c33-9d65-fc51f6dc4a87, lk-6baed3cb-7bc3-484e-a040-162a1717934a, lk-744bb7d5-27ec-48f4-a5ce-f648972a4bd9, lk-75d1645f-563c-4454-b497-235f40ef6d29, lk-839c0236-9695-41b8-a4cb-5165f4651899, lk-8a2cc747-05dc-4d76-a124-39ec3e75c0b9)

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

### eu-machinery-regulation-2023-1230 p-909fa74a6da28427fa26b1fa (context by lk-477cdf79-4661-445a-8d1b-bde7e6bfbc69, lk-4e72a70d-20b4-4542-9f88-8f98965d57c0, lk-5965eec3-508b-4d70-84a4-d927fb335478, lk-67559f4f-1e9a-4571-9244-882b4af1ab1e, lk-6abc4817-783c-4c33-9d65-fc51f6dc4a87, lk-6baed3cb-7bc3-484e-a040-162a1717934a, lk-744bb7d5-27ec-48f4-a5ce-f648972a4bd9, lk-75d1645f-563c-4454-b497-235f40ef6d29, lk-839c0236-9695-41b8-a4cb-5165f4651899, lk-8a2cc747-05dc-4d76-a124-39ec3e75c0b9)

```text
Artikel 1
Onderwerp
In deze verordening worden gezondheids- en veiligheidseisen vastgesteld voor het ontwerp en de bouw van machines, verwante producten en niet voltooide machines opdat deze op de markt kunnen worden aangeboden en in bedrijf kunnen worden gesteld, terwijl tegelijkertijd een hoog niveau van bescherming van de gezondheid en veiligheid van personen, met name consumenten en professionele gebruikers, en indien passend huisdieren en eigendommen, alsook in voorkomend geval van het milieu wordt gewaarborgd. In deze verordening worden ook voorschriften vastgesteld voor het vrije verkeer van producten die binnen het toepassingsgebied van deze verordening vallen, in de Unie.
```

### eu-machinery-directive-2006-42 p-c5d9aa3c950b8ca397067b2a (context by lk-477cdf79-4661-445a-8d1b-bde7e6bfbc69, lk-4e72a70d-20b4-4542-9f88-8f98965d57c0, lk-5965eec3-508b-4d70-84a4-d927fb335478, lk-67559f4f-1e9a-4571-9244-882b4af1ab1e, lk-6abc4817-783c-4c33-9d65-fc51f6dc4a87, lk-6baed3cb-7bc3-484e-a040-162a1717934a, lk-744bb7d5-27ec-48f4-a5ce-f648972a4bd9, lk-75d1645f-563c-4454-b497-235f40ef6d29, lk-839c0236-9695-41b8-a4cb-5165f4651899, lk-8a2cc747-05dc-4d76-a124-39ec3e75c0b9)

```text
Artikel 25
Intrekking
▼C1
Richtlijn 98/37/EG wordt ingetrokken met ingang van 29 december 2009.
▼B
Verwijzingen naar de ingetrokken richtlijn gelden als verwijzingen naar deze richtlijn en worden gelezen volgens de concordantietabel in bijlage XII.
```

### eu-machinery-directive-2006-42 p-1cca5de0d8dd87bf6fa9d5bb (cited by lk-477cdf79-4661-445a-8d1b-bde7e6bfbc69, lk-4e72a70d-20b4-4542-9f88-8f98965d57c0, lk-5965eec3-508b-4d70-84a4-d927fb335478, lk-67559f4f-1e9a-4571-9244-882b4af1ab1e, lk-6abc4817-783c-4c33-9d65-fc51f6dc4a87, lk-6baed3cb-7bc3-484e-a040-162a1717934a, lk-744bb7d5-27ec-48f4-a5ce-f648972a4bd9, lk-75d1645f-563c-4454-b497-235f40ef6d29, lk-839c0236-9695-41b8-a4cb-5165f4651899, lk-8a2cc747-05dc-4d76-a124-39ec3e75c0b9)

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

### eu-machinery-directive-2006-42 p-bb8064710bb3c640aaf123ed (context by lk-477cdf79-4661-445a-8d1b-bde7e6bfbc69, lk-4e72a70d-20b4-4542-9f88-8f98965d57c0, lk-5965eec3-508b-4d70-84a4-d927fb335478, lk-67559f4f-1e9a-4571-9244-882b4af1ab1e, lk-6abc4817-783c-4c33-9d65-fc51f6dc4a87, lk-6baed3cb-7bc3-484e-a040-162a1717934a, lk-744bb7d5-27ec-48f4-a5ce-f648972a4bd9, lk-75d1645f-563c-4454-b497-235f40ef6d29, lk-839c0236-9695-41b8-a4cb-5165f4651899, lk-8a2cc747-05dc-4d76-a124-39ec3e75c0b9)

```text
Artikel 27
Uitzondering
De lidstaten kunnen tot 29 juni 2011 het op de markt brengen en in bedrijf stellen toestaan van draagbare bevestigingswerktuigen met explosieve lading en andere slagwerktuigen die in overeenstemming zijn met de op de datum van aanneming van deze richtlijn vigerende nationale voorschriften.
```

### eu-machinery-directive-2006-42 p-a27051d422b400d1e9eb18f8 (context by lk-4e72a70d-20b4-4542-9f88-8f98965d57c0, lk-5965eec3-508b-4d70-84a4-d927fb335478)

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

### eu-machinery-directive-2006-42 p-bffae9e99e94336ffb6b10ff (cited by lk-4e72a70d-20b4-4542-9f88-8f98965d57c0, lk-5965eec3-508b-4d70-84a4-d927fb335478, lk-744bb7d5-27ec-48f4-a5ce-f648972a4bd9)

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

### eu-machinery-directive-2006-42 p-7a4cb4eabc0aa291ee667153 (cited by lk-4e72a70d-20b4-4542-9f88-8f98965d57c0, lk-5965eec3-508b-4d70-84a4-d927fb335478, lk-744bb7d5-27ec-48f4-a5ce-f648972a4bd9, lk-75d1645f-563c-4454-b497-235f40ef6d29)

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

### eu-machinery-regulation-2023-1230 p-a690196d8972b0405c74ec13 (context by lk-4e72a70d-20b4-4542-9f88-8f98965d57c0)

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

### eu-machinery-regulation-2023-1230 p-20dcd5e1902bd61cb845a859 (cited by lk-4e72a70d-20b4-4542-9f88-8f98965d57c0, lk-5965eec3-508b-4d70-84a4-d927fb335478)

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

### eu-machinery-regulation-2023-1230 p-eb2dacab1225dd1cdf18d9f5 (cited by lk-4e72a70d-20b4-4542-9f88-8f98965d57c0, lk-5965eec3-508b-4d70-84a4-d927fb335478, lk-744bb7d5-27ec-48f4-a5ce-f648972a4bd9)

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

### eu-machinery-regulation-2023-1230 p-2bee6b0adce3fb4132cc4c12 (cited by lk-5965eec3-508b-4d70-84a4-d927fb335478, lk-744bb7d5-27ec-48f4-a5ce-f648972a4bd9, lk-75d1645f-563c-4454-b497-235f40ef6d29)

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

### eu-machinery-directive-2006-42 p-b22e0002183a0e61222d75ab (cited by lk-67559f4f-1e9a-4571-9244-882b4af1ab1e, lk-8a2cc747-05dc-4d76-a124-39ec3e75c0b9)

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

### eu-machinery-directive-2006-42 p-5ce1c2c4c0402e201ec1f653 (cited by lk-67559f4f-1e9a-4571-9244-882b4af1ab1e, lk-8a2cc747-05dc-4d76-a124-39ec3e75c0b9)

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

### eu-machinery-directive-2006-42 p-08e9d744b30d176880638d72 (context by lk-67559f4f-1e9a-4571-9244-882b4af1ab1e)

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

### eu-machinery-regulation-2023-1230 p-b3ad709470042de5f5b142d1 (context by lk-67559f4f-1e9a-4571-9244-882b4af1ab1e, lk-8a2cc747-05dc-4d76-a124-39ec3e75c0b9)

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

### eu-machinery-regulation-2023-1230 p-3e3e9852e8b16d78265f85ec (cited by lk-67559f4f-1e9a-4571-9244-882b4af1ab1e, lk-8a2cc747-05dc-4d76-a124-39ec3e75c0b9)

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

### eu-machinery-regulation-2023-1230 p-d4f513a48512a6b07adf031c (context by lk-67559f4f-1e9a-4571-9244-882b4af1ab1e, lk-8a2cc747-05dc-4d76-a124-39ec3e75c0b9)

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

### eu-machinery-directive-2006-42 p-7e8f0b6a9500190c8da4313d (context by lk-6abc4817-783c-4c33-9d65-fc51f6dc4a87)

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

### eu-machinery-directive-2006-42 p-7eb5932ddcbf0dae8a0629f9 (cited by lk-6abc4817-783c-4c33-9d65-fc51f6dc4a87)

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

### eu-machinery-directive-2006-42 p-34ccaa1c6d3a6e580c6718e7 (context by lk-6abc4817-783c-4c33-9d65-fc51f6dc4a87)

```text
2.4.5. Toepassing van pesticiden
2.4.5.1. Dosering
De machines moeten uitgerust zijn met een voorziening waarmee de dosering gemakkelijk, precies en betrouwbaar kan worden ingesteld.
2.4.5.2. Verspreiding, afzetting en drift van pesticiden
De machines moeten zodanig ontworpen en gebouwd zijn dat de pesticiden worden verspreid over de doelgebieden, zodat verliezen op andere gebieden tot een minimum worden beperkt en drift van pesticiden in het milieu voorkomen wordt. In voorkomend geval moet worden gezorgd voor een gelijkmatige verspreiding en homogene afzetting.
2.4.5.3. Tests
Om na te gaan of de relevante onderdelen van de machines beantwoorden aan de in de punten 2.4.5.1 en 2.4.5.2 vermelde vereisten, moet de fabrikant of diens gemachtigde voor elk betrokken type machine passende tests uitvoeren of laten uitvoeren.
2.4.5.4. Verliezen tijdens stilstand
De machines moeten zodanig zijn ontworpen en gebouwd dat verlies van pesticide bij uitgeschakelde spuitfunctie wordt voorkomen.
2.4.6. Onderhoud
2.4.6.1. Schoonmaken
De machines moeten zodanig zijn ontworpen en gebouwd dat zij eenvoudig en grondig kunnen worden schoongemaakt zonder het milieu te verontreinigen.
2.4.6.2. Onderhoudsbeurten
De machines moeten zodanig zijn ontworpen en gebouwd dat de vervanging van versleten onderdelen wordt vergemakkelijkt, zonder het milieu te verontreinigen.
2.4.7. Controles
De nodige meetinstrumenten moeten op eenvoudige wijze op de machines kunnen worden bevestigd om de goede werking van de machine te kunnen controleren.
2.4.8. Markering van spuitdoppen, zeven en filters
Spuitdoppen, zeven en filters moeten gemarkeerd worden zodat het type en de maat ervan duidelijk kunnen worden vastgesteld.
2.4.9. Aanduiding van gebruikt pesticide
In voorkomend geval moeten de machines uitgerust zijn met een specifieke plaats waar de bediener de naam van het pesticide dat op dat moment in de machine zit, kan bevestigen.
```

### eu-machinery-regulation-2023-1230 p-8b9974c3e97a8e10fb3e2470 (context by lk-6abc4817-783c-4c33-9d65-fc51f6dc4a87)

```text
a)
de overbrenging van energie naar het beslagen element plaatsvindt via een intermediair onderdeel dat niet van het werktuig loslaat;
b)
de slag door een vrijgavevoorziening wordt voorkomen indien de machine of het verwante product onjuist op het basismateriaal is geplaatst en indien onvoldoende druk wordt uitgeoefend;
c)
ongewilde inwerkingstelling wordt voorkomen; indien nodig moeten met de vrijgave- en bedieningsvoorziening een serie handelingen worden verricht om de slag teweeg te brengen;
d)
ongewilde inwerkingstelling tijdens het verplaatsen of bij schokken wordt voorkomen;
e)
toevoer- en afvoerhandelingen gemakkelijk en veilig kunnen worden verricht.
Indien nodig, moet het werktuig kunnen worden voorzien van (een) door de fabrikant van de machine of het verwante product te verstrekken splinterscherm(en).
2.2.2.2. Gebruiksaanwijzing
De gebruiksaanwijzing moet de nodige informatie bevatten over:
a)
toebehoren en verwisselbare uitrustingsstukken die met de machine of het verwante product kunnen worden gebruikt;
b)
passende bevestigings- of andere slagelementen die met de machine of het verwante product kunnen worden gebruikt;
c)
in voorkomend geval, de te gebruiken geschikte patronen.
2.3. Machines en verwante producten voor de bewerking van hout en materialen met gelijkaardige fysieke kenmerken
```

### eu-machinery-regulation-2023-1230 p-5e908a5bf994d29495c320cb (cited by lk-6abc4817-783c-4c33-9d65-fc51f6dc4a87)

```text
Machines en verwante producten voor de bewerking van hout en materialen met gelijkaardige fysieke kenmerken moeten aan de volgende eisen voldoen:
a)
de machines en verwante producten moeten zodanig zijn ontworpen, gebouwd of uitgerust dat het te bewerken stuk veilig kan worden geplaatst en geleid; indien het stuk met de hand op een werkbank wordt gehouden, moet de werkbank tijdens de bewerking voldoende stabiliteit bieden en mag zij de verplaatsing van het stuk niet belemmeren;
b)
indien een grote kans bestaat dat de machines of verwante producten worden gebruikt in omstandigheden waarbij stukken in hun geheel of gedeeltelijk kunnen worden uitgeworpen, moeten de machines en verwante producten zodanig zijn ontworpen, gebouwd of uitgerust dat uitwerping wordt voorkomen of, indien dit niet mogelijk is, dat uitgeworpen materiaal geen gevaar vormt voor de bediener en/of andere blootgestelde personen;
c)
de machines en verwante producten moeten zijn uitgerust met een automatische rem die het werktuig binnen voldoende korte tijd tot stilstand brengt wanneer het risico bestaat dat het werktuig wordt aangeraakt terwijl het vertraagt;
d)
wanneer het werktuig deel uitmaakt van een niet geheel automatische machine of een niet geheel automatisch verwant product, moet deze machine of dit verwante product zodanig zijn ontworpen en gebouwd dat het risico op letsel door een ongeval wordt voorkomen of verlaagd.
2.4. Machines en verwante producten voor het aanbrengen van gewasbeschermingsmiddelen
2.4.1.
Voor de toepassing van punt 2.4. wordt verstaan onder:
“machines en verwante producten voor het aanbrengen van gewasbeschermingsmiddelen”: machines of verwante producten die specifiek bedoeld zijn voor het aanbrengen van gewasbeschermingsmiddelen in de zin van artikel 2, lid 1, van Verordening (EG) nr. 1107/2009 van het Europees Parlement en de Raad ( 4 ).
2.4.2.
Algemeen
De fabrikant van machines en verwante producten voor het aanbrengen van gewasbeschermingsmiddelen of de gemachtigde van deze fabrikant zorgt ervoor dat een beoordeling wordt uitgevoerd van het risico op onopzettelijke blootstelling van het milieu aan gewasbeschermingsmiddelen, in overeenstemming met de in punt 1 van de algemene beginselen bedoelde risicobeoordelings- en risicobeperkingsprocedure.
Bij het ontwerp en de bouw van machines en verwante producten voor het aanbrengen van gewasbeschermingsmiddelen moet rekening worden gehouden met de resultaten van de in de eerste alinea bedoelde risicobeoordeling, zodat de machines en verwante producten kunnen worden bediend, afgesteld en onderhouden zonder dat het milieu daarbij onopzettelijk aan gewasbeschermingsmiddelen wordt blootgesteld.
Lekkage moeten te allen tijde worden voorkomen.
2.4.3.
Controle en monitoring
```

### eu-machinery-regulation-2023-1230 p-41aa8aaa83180edc79199de0 (context by lk-6abc4817-783c-4c33-9d65-fc51f6dc4a87)

```text
Het aanbrengen van gewasbeschermingsmiddelen moet vanaf de bedienersposten op eenvoudige en nauwkeurige manier kunnen worden gecontroleerd en gemonitord en onmiddellijk kunnen worden stopgezet.
2.4.4.
Vullen en legen
De machines en verwante producten moeten zodanig zijn ontworpen en gebouwd dat zij gemakkelijk en nauwkeurig met de benodigde hoeveelheid gewasbeschermingsmiddelen kunnen worden gevuld en tevens gemakkelijk en volledig kunnen worden geleegd, waarbij morsen van gewasbeschermingsmiddelen en verontreiniging van de waterbron tijdens deze handelingen worden voorkomen.
2.4.5.
Aanbrengen van gewasbeschermingsmiddelen
2.4.5.1. Dosering
De machines en verwante producten moeten zijn uitgerust met een voorziening waarmee de dosering gemakkelijk, nauwkeurig en op betrouwbare wijze kan worden afgestemd.
2.4.5.2. Verspreiding, afzetting en drift van gewasbeschermingsmiddelen
De machines en verwante producten moeten zodanig zijn ontworpen en gebouwd dat gewasbeschermingsmiddelen over de doelgebieden worden verspreid, verliezen op andere gebieden tot een minimum worden beperkt en drift van gewasbeschermingsmiddelen in het milieu wordt voorkomen. In voorkomend geval moet worden gezorgd voor een gelijkmatige verspreiding en homogene afzetting.
2.4.5.3. Tests
Om te verifiëren of de relevante onderdelen van de machines en verwante producten aan de eisen van de punten 2.4.5.1 en 2.4.5.2 voldoen, moet de fabrikant voor elk type machine en verwant product in kwestie passende tests verrichten of laten verrichten.
2.4.5.4. Verliezen bij stilstand
De machines en verwante producten moeten zodanig zijn ontworpen en gebouwd dat verlies van gewasbeschermingsmiddelen wordt voorkomen wanneer de aanbrengfunctie wordt uitgeschakeld.
2.4.6.
Onderhoud
2.4.6.1. Reiniging
De machines en verwante producten moeten zodanig zijn ontworpen en gebouwd dat zij gemakkelijk en grondig kunnen worden gereinigd zonder dat het milieu daarbij wordt verontreinigd.
2.4.6.2. Onderhoudsbeurten
De machines en verwante producten moeten zodanig zijn ontworpen en gebouwd dat versleten onderdelen gemakkelijk kunnen worden vervangen zonder dat het milieu daarbij wordt verontreinigd.
```

### eu-machinery-regulation-2023-1230 p-099f6435f87df3156bc8e3cc (context by lk-6baed3cb-7bc3-484e-a040-162a1717934a, lk-839c0236-9695-41b8-a4cb-5165f4651899)

```text
b)
de maximale werklast.
BIJLAGE IV
Technische documentatie
DEEL A
Technische documentatie voor machines en verwante producten
De technische documentatie moet de middelen specificeren die de fabrikant heeft gebruikt om ervoor te zorgen dat de machine of het verwante product voldoet aan de in bijlage III vastgestelde toepasselijke essentiële gezondheids- en veiligheidseisen.
De technische documentatie moet minimaal de volgende elementen omvatten:
a)
een volledige beschrijving van de machine of het verwante product en van het beoogde gebruik ervan;
b)
de documentatie over de risicobeoordeling waaruit de gevolgde procedure blijkt, met inbegrip van de volgende gegevens:
i)
een lijst van de essentiële gezondheids- en veiligheidseisen die op de machine of het verwante product van toepassing zijn;
ii)
de beschrijving van de beschermende maatregelen die zijn uitgevoerd om aan alle toepasselijke gezondheids- en veiligheidseisen te voldoen en, in voorkomend geval, informatie over de restrisico’s in verband met de machine of het verwante product;
c)
ontwerp- en fabricagetekeningen, alsmede schema’s van de machine of het verwante product en van de onderdelen, subassemblages en circuits;
d)
de beschrijvingen en toelichtingen die nodig zijn voor het begrijpen van de in punt c) bedoelde tekeningen en schema’s en van de werking van de machine of het verwante product;
```

### eu-machinery-directive-2006-42 p-2c9f989af39c0eb51f4086e8 (cited by lk-744bb7d5-27ec-48f4-a5ce-f648972a4bd9, lk-75d1645f-563c-4454-b497-235f40ef6d29)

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

### eu-machinery-regulation-2023-1230 p-34d7ca322e8b09ca38fe3c7e (cited by lk-744bb7d5-27ec-48f4-a5ce-f648972a4bd9, lk-75d1645f-563c-4454-b497-235f40ef6d29)

```text
Deze structuur moet zodanig zijn dat zij de meegevoerde personen bij het vallen van voorwerpen of materialen een doeltreffend vervormingsbeperkend volume garandeert.
Om te verifiëren of de structuur aan de eis van de tweede alinea voldoet, moet de fabrikant voor elk type structuur passende tests verrichten of laten verrichten.
3.4.5. Toegangsmiddelen
Handgrepen en voetsteunen moeten zodanig zijn ontworpen, gebouwd en geplaatst dat de bedieners deze instinctief gebruiken en niet de bedieningsorganen gebruiken als hulpmiddel om toegang te verkrijgen.
3.4.6. Trekhaken en -inrichtingen
Elke machine die als trekker wordt gebruikt of zelf moet worden voortgetrokken, moet zijn uitgerust met een trekhaakvoorziening of koppeling die zodanig is ontworpen, gebouwd en aangebracht dat het koppelen en loskoppelen gemakkelijk en veilig geschiedt en het ongewild losraken tijdens gebruik wordt voorkomen.
Voor zover dit met het oog op de trekstangbelasting vereist is, moeten deze machines zijn uitgerust met een ondersteuning waarvan het draagvlak op de belasting en het terrein is afgestemd.
3.4.7. Krachtoverbrenging tussen een machine (of trekker) met eigen aandrijving en de aangedreven machine
Verwijderbare mechanische overbrengingssystemen die de verbinding moeten vormen tussen een machine met eigen aandrijving (of een trekker) en de eerste vaste aslager van de aangedreven machine, moeten zo zijn ontworpen en gebouwd dat ieder tijdens de werking bewegend deel over zijn gehele lengte wordt afgeschermd.
Aan de zijde van de machine met eigen aandrijving (of de trekker) moet de aftakas waaraan het verwijderbare mechanische overbrengingssysteem is gekoppeld, zijn beveiligd hetzij met behulp van een aan deze machine (of de trekker) bevestigde en daarmee verbonden afscherming hetzij door een andere inrichting die een gelijkwaardige bescherming verzekert.
Deze afscherming moet geopend kunnen worden om toegang te krijgen tot het verwijderbare overbrengingssysteem. Wanneer de afscherming is geïnstalleerd, moet er voldoende plaats vrij blijven om te voorkomen dat de afscherming wordt beschadigd door de aandrijfas wanneer de machine (of de trekker) zich voortbeweegt.
Aan de zijde van de aangedreven machine moet de aangedreven as geplaatst zijn in een beveiligingshuis dat aan de voortgetrokken machine is bevestigd.
Bij een cardanoverbrenging mag een koppelbegrenzer of een vrijloop uitsluitend worden toegepast aan de zijde van de koppeling aan de aangedreven machine. In dit geval moet op het verwijderbare mechanische overbrengingssysteem de monteerrichting worden aangegeven.
Elke aangedreven machine waarvan voor de werking een verwijderbaar mechanisch overbrengingssysteem nodig is dat haar verbindt met een machine met eigen aandrijving (of met een trekker), moet van een zodanig koppelsysteem voor het verwijderbare mechanische overbrengingssysteem zijn voorzien dat bij ontkoppeling van de machine het verwijderbare mechanische overbrengingssysteem en zijn afscherming niet beschadigd kunnen worden door contact met de grond of een onderdeel van de machine.
De uitwendige delen van de afscherming moeten zodanig zijn ontworpen, gebouwd en aangebracht dat ze niet met het verwijderbare mechanische overbrengingssysteem kunnen meedraaien. De overbrenging moet in haar geheel zijn afgeschermd tot aan de uiteinden waar de binnenste vorken zich bevinden in het geval van een enkelvoudige cardankoppeling en ten minste tot het midden van de buitenste verbinding(en) in het geval van een zogenaamde groothoekcardankoppeling.
Indien zich toegangen tot de werkplekken in de nabijheid van het verwijderbare mechanische overbrengingssysteem bevinden, moeten deze zo zijn ontworpen en gebouwd dat de afschermingen van deze assen niet als opstap kunnen worden gebruikt, tenzij zij daartoe zijn ontworpen en gebouwd.
3.5. Maatregelen ter beveiliging tegen andere risico’s
3.5.1. Accu’s
De behuizing voor de accu moet zodanig zijn ontworpen en gebouwd dat wordt voorkomen dat in geval van kanteling of omslaan, de bediener met opspattend elektrolyt in aanraking komt en dat wordt voorkomen dat de bedieningsruimten met dampen gevuld raken.
Machines of verwante producten moeten zodanig zijn ontworpen en gebouwd dat de accu’s kunnen worden ontkoppeld door middel van een daarvoor aangebrachte inrichting die gemakkelijk bereikbaar is.
```

### eu-machinery-directive-2006-42 p-e8ac18cd8d1f0ca68022d498 (context by lk-75d1645f-563c-4454-b497-235f40ef6d29)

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

### eu-machinery-regulation-2023-1230 p-f9fb62bed67be6117885fb2c (context by lk-75d1645f-563c-4454-b497-235f40ef6d29)

```text
De accu’s van mobiele machines of verwante producten, met inbegrip van autonome mobiele machines of verwante producten, die automatisch opladen, moeten zodanig zijn ontworpen dat gevaren als bedoeld in de punten 1.3.8.2 en 1.5.1, met inbegrip van risico’s van contact of aanrijding van de machine of het verwante product met een persoon of een andere machine of ander verwant product wanneer de machine autonoom naar het laadstation beweegt, worden voorkomen.
3.5.2. Brand
Afhankelijk van de gevaren die de fabrikant voorziet moet de machine, indien de afmetingen ervan dit toelaten:
a)
hetzij met gemakkelijk bereikbare brandblusapparaten kunnen worden uitgerust;
b)
hetzij zijn voorzien van brandblussystemen die een integrerend deel van de machine uitmaken.
3.5.3. Emissie van gevaarlijke stoffen
De tweede en derde alinea van punt 1.5.13 zijn niet van toepassing wanneer het aanbrengen van gevaarlijke stoffen de hoofdfunctie van de machine is. De bediener moet echter worden beschermd tegen het risico van blootstelling aan dergelijke uitgestoten gevaarlijke stoffen.
Mobiele machines met een bestuurdersplaats die als hoofdfunctie het aanbrengen van gevaarlijke stoffen hebben, moeten beschikken over met filters uitgeruste cabines of gelijkwaardige veiligheidsmaatregelen.
3.5.4. Risico’s van contact met onder stroom staande bovengrondse elektriciteitsleidingen
Afhankelijk van de hoogte ervan moeten mobiele machines of verwante producten, indien van toepassing, zodanig zijn ontworpen, gebouwd en uitgerust dat het risico van contact met een onder stroom staande bovengrondse elektriciteitsleiding of het risico dat er een elektrische boog ontstaat tussen een onderdeel van de machine of een bediener die de machine bestuurt, en een onder stroom staande bovengrondse elektriciteitsleiding wordt voorkomen.
Wanneer het risico van contact met een onder stroom staande bovengrondse elektriciteitsleiding voor de personen die de machines bedienen niet volledig kan worden vermeden, moeten de mobiele machines of verwante producten zodanig zijn ontworpen, gebouwd en uitgerust dat gevaren in verband met elektriciteit worden voorkomen.
3.6. Informatie en aanduidingen
3.6.1. Signalisatie, signalen en waarschuwingen
Alle machines en verwante producten moeten, daar waar dat nodig is voor de gezondheid en veiligheid van personen, zijn uitgerust met signalisatie en/of met bordjes met aanwijzingen omtrent het gebruik, het afstellen en het onderhoud. Die middelen moeten zodanig zijn gekozen, ontworpen en uitgevoerd dat ze duidelijk zichtbaar en onuitwisbaar zijn.
Onverminderd de bepalingen van de wegverkeerswetgeving moeten machines en verwante producten met daarop een bestuurder, de volgende uitrusting hebben:
a)
een geluidsignaleerinrichting om personen te kunnen waarschuwen;
b)
```

### eu-machinery-directive-2006-42 p-dfc80625046962c41dee26b0 (context by lk-75d1645f-563c-4454-b497-235f40ef6d29)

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

### eu-machinery-directive-2006-42 p-3a09de13039dee41d7ffe552 (cited by lk-75d1645f-563c-4454-b497-235f40ef6d29)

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

### eu-machinery-directive-2006-42 p-d5f0a35611b6aad363fac146 (cited by lk-75d1645f-563c-4454-b497-235f40ef6d29)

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

### eu-machinery-directive-2006-42 p-03a902515415f41c171e2c06 (context by lk-75d1645f-563c-4454-b497-235f40ef6d29)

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

### eu-machinery-directive-2006-42 p-241683d68744746965522f25 (context by lk-839c0236-9695-41b8-a4cb-5165f4651899)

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

### eu-machinery-directive-2006-42 p-30cec0516e9f0e7000be71c8 (context by lk-8a2cc747-05dc-4d76-a124-39ec3e75c0b9)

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

