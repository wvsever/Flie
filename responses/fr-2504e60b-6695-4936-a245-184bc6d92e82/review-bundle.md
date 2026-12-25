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
  "seconds": 14.2,
  "detail": "run by the remote factory executor at 684b9cb4c91efdb5796a8a50e1e8b9128d15709d"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 7.7,
  "detail": "run by the remote factory executor at 684b9cb4c91efdb5796a8a50e1e8b9128d15709d"
 }
]
```

## lk-b9e71d3a-e5a1-4bd7-9c32-a9c7d1b20003

- inputSha256: `f492008ae4849ce84bff88cff25e10fb0cc2def7c084f1900f829578d3810335`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-bcaa06f19095a013db244e84 (context), eu-machinery-directive-2006-42/p-cea84b88bd5c12f44172a338 (cited), eu-machinery-directive-2006-42/p-ce9350e7bf822f5194d77b1c (context), eu-machinery-regulation-2023-1230/p-58f086783b2cfe1429105f78 (context), eu-machinery-regulation-2023-1230/p-26ead602469a1923ba8f064a (cited), eu-machinery-regulation-2023-1230/p-bd60525390b43d8906f5cfe8 (cited), eu-machinery-regulation-2023-1230/p-ab77056e3d31317fb839b4f1 (context), eu-machinery-regulation-2023-1230/p-a06daab11490f2b92f419673 (cited), eu-machinery-regulation-2023-1230/p-675aef8eeba53e2d08597e00 (context), eu-machinery-regulation-2023-1230/p-db41a88cfdc049dcde96a703 (context), eu-machinery-regulation-2023-1230/p-134b4650c569fd5d76d35979 (cited), eu-machinery-regulation-2023-1230/p-909fa74a6da28427fa26b1fa (context), eu-machinery-regulation-2023-1230/p-cd26c88d3198e2525e3940de (context), eu-machinery-regulation-2023-1230/p-a4925c4bee0b782875a8f1d3 (cited), eu-machinery-regulation-2023-1230/p-c3df66fcf0df5610ae4acf6b (context), eu-machinery-directive-2006-42/p-c5d9aa3c950b8ca397067b2a (context), eu-machinery-directive-2006-42/p-1cca5de0d8dd87bf6fa9d5bb (cited), eu-machinery-directive-2006-42/p-bb8064710bb3c640aaf123ed (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b9e71d3a-e5a1-4bd7-9c32-a9c7d1b20003","kind":"definition","title":"Until 19 January 2027: Machinery Directive 2006/42 Art. 2(d): definition of lifting accessory, including slings and their components","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-cea84b88bd5c12f44172a338","quote":"„hijs- of hefgereedschap”: niet vast met de hijs- of hefmachine verbonden onderdeel of uitrustingsstuk voor het hijsen of heffen van een last, dat tussen de machine en de last, of op de last zelf, wordt aangebracht dan wel bestemd is om een integrerend deel van de last uit te maken, en dat afzonderlijk in de handel wordt gebracht."},{"id":"e2","sourceId":"eu-machinery-directive-2006-42","passageId":"p-cea84b88bd5c12f44172a338","quote":"Stroppen en hun onderdelen worden eveneens als hijs- of hefgereedschappen beschouwd;"},{"id":"e3","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-26ead602469a1923ba8f064a","quote":"Richtlijn 2006/42/EG wordt met ingang van ►C1 20 januari 2027 ◄ ingetrokken."},{"id":"e4","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a06daab11490f2b92f419673","quote":"Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ ."},{"id":"e5","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-bd60525390b43d8906f5cfe8","quote":"De lidstaten belemmeren niet dat producten die vóór ►C1 20 januari 2027 ◄ overeenkomstig Richtlijn 2006/42/EG in de handel zijn gebracht, op de markt worden aangeboden."},{"id":"e6","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-134b4650c569fd5d76d35979","quote":"Rectificatie, PB L 169, 4.7.2023, blz. 35 ((EU) 2023/1230)"},{"id":"e7","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a4925c4bee0b782875a8f1d3","quote":"“hijs- of hefgereedschap”: niet vast met de hijs- of hefmachine verbonden onderdeel of uitrustingsstuk voor het hijsen of heffen van een last dat tussen de machine en de last of op de last zelf wordt aangebracht dan wel bestemd is om een integrerend deel van de last uit te maken en dat afzonderlijk in de handel wordt gebracht, met inbegrip van stroppen en componenten daarvan;"},{"id":"e8","sourceId":"eu-machinery-directive-2006-42","passageId":"p-1cca5de0d8dd87bf6fa9d5bb","quote":"Zij passen die bepalingen toe met ingang van 29 december 2009."}],"actor":{"text":"Not applicable (definition)","evidenceIds":["e1"]},"action":{"text":"Until 19 January 2027, \"lifting accessory\" means a component or equipment for lifting a load that is not attached to the lifting machinery, that is placed between the machinery and the load or on the load itself, or is intended to form an integral part of the load, and that is placed on the market separately. Slings and their components are also regarded as lifting accessories.","evidenceIds":["e1","e2","e3"]},"timing":[{"text":"Last day: 19 January 2027. Regulation (EU) 2023/1230 repeals the Directive with effect from 20 January 2027 (Article 51(2); date as corrected by corrigendum C1, OJ L 169, 4.7.2023, p. 35).","evidenceIds":["e3","e6"]},{"text":"From 20 January 2027, the general application date of the Regulation (Article 54), the successor rule is Article 3, point 5, of the Regulation: the same definition, with slings and their components included.","evidenceIds":["e4","e7"]},{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e5"]}],"limitations":["Read in the archived Dutch consolidations of Directive 2006/42/EC and Regulation (EU) 2023/1230. Missing source: the Belgian transposition of the Directive is not archived and was not read, so the Belgian rule itself is UNKNOWN. The Directive is addressed to the Member States (Art. 29).","A definition for the purposes of the Directive; it imposes no duty by itself. Research proposition, not validated; empty arrays do not establish absence of other conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-12-29","evidenceIds":["e8"],"note":"Article 26(1) of the Directive: the Member States apply the national provisions that transpose it from 29 December 2009. The archived consolidation shows the quoted rule as original text (▼B), not as a later amendment. The Belgian transposition is not archived, so its own start date is unverified."},"applicationUntil":{"status":"KNOWN","value":"2027-01-20","evidenceIds":["e3","e6"],"note":"Exclusive; the last day is 19 January 2027. Regulation (EU) 2023/1230, Article 51(2), repeals the Directive with effect from 20 January 2027, the date as corrected by corrigendum C1."},"transitional":[{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e5"]}],"verifiedOn":"2026-12-25"}}
```

## lk-bc1a73e9-e5a1-4bd7-9c32-a9c7d1b2000a

- inputSha256: `fda2119e22f0ef2b05732e2d93d96f7af12de71a31bd5d62c20d7226b3207255`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-b8f648b0edf8a653a62b4d25 (context), eu-machinery-directive-2006-42/p-3b7f77a2ad009a379beb969b (cited), eu-machinery-directive-2006-42/p-518fcac5968479a321e51743 (context), eu-machinery-directive-2006-42/p-cf7e10c38af4cbed54665323 (context), eu-machinery-directive-2006-42/p-a0b6022b364b868c51102e32 (cited), eu-machinery-directive-2006-42/p-438178ace560d7657e1cf38e (context), eu-machinery-regulation-2023-1230/p-58f086783b2cfe1429105f78 (context), eu-machinery-regulation-2023-1230/p-26ead602469a1923ba8f064a (cited), eu-machinery-regulation-2023-1230/p-bd60525390b43d8906f5cfe8 (cited), eu-machinery-regulation-2023-1230/p-ab77056e3d31317fb839b4f1 (context), eu-machinery-regulation-2023-1230/p-a06daab11490f2b92f419673 (cited), eu-machinery-regulation-2023-1230/p-675aef8eeba53e2d08597e00 (context), eu-machinery-regulation-2023-1230/p-6d8be7600869dad41c8bf733 (context), eu-machinery-regulation-2023-1230/p-881ea47ad6e5f0df438c12d7 (cited), eu-machinery-regulation-2023-1230/p-d6a1a4ba6c326a940f10c3fb (context), eu-machinery-regulation-2023-1230/p-9e61f23d94219650c0ef201f (context), eu-machinery-regulation-2023-1230/p-a366e3d1a9eae9d15beb8f15 (cited), eu-machinery-regulation-2023-1230/p-2b8d29e68217d2f91f7c9563 (context), eu-machinery-regulation-2023-1230/p-db41a88cfdc049dcde96a703 (context), eu-machinery-regulation-2023-1230/p-134b4650c569fd5d76d35979 (cited), eu-machinery-regulation-2023-1230/p-909fa74a6da28427fa26b1fa (context), eu-machinery-directive-2006-42/p-17ee87b7c08941e625916232 (cited), eu-machinery-directive-2006-42/p-bf931c351657fab9e6221589 (context), eu-machinery-directive-2006-42/p-c5d9aa3c950b8ca397067b2a (context), eu-machinery-directive-2006-42/p-1cca5de0d8dd87bf6fa9d5bb (cited), eu-machinery-directive-2006-42/p-bb8064710bb3c640aaf123ed (context)

```json
{"schemaVersion":"1.2.0","id":"lk-bc1a73e9-e5a1-4bd7-9c32-a9c7d1b2000a","kind":"obligation","title":"Machinery Directive 2006/42 Annex I general principle 4: the whole of Annex I must be examined to be sure that all applicable essential requirements are met (applies until 19 January 2027)","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-3b7f77a2ad009a379beb969b","quote":"De gehele bijlage moet evenwel worden bekeken om zeker te zijn dat aan alle toepasselijke essentiële eisen is voldaan."},{"id":"e2","sourceId":"eu-machinery-directive-2006-42","passageId":"p-3b7f77a2ad009a379beb969b","quote":"Bij het ontwerpen van machines worden de eisen van het algemene deel en de eisen van een of meer andere delen in aanmerking genomen, naargelang van de resultaten van de risicobeoordeling, uitgevoerd overeenkomstig punt 1 van deze algemene beginselen."},{"id":"e3","sourceId":"eu-machinery-directive-2006-42","passageId":"p-a0b6022b364b868c51102e32","quote":"De fabrikant of diens gemachtigde moet, alvorens een machine in de handel te brengen en/of in bedrijf te stellen:\na)\nzich ervan vergewissen dat deze machine in overeenstemming is met de toepasselijke, in bijlage I vermelde essentiële gezondheids- en veiligheidseisen;"},{"id":"e4","sourceId":"eu-machinery-directive-2006-42","passageId":"p-3b7f77a2ad009a379beb969b","quote":"Essentiële gezondheids- en veiligheidseisen voor de bescherming van het milieu zijn enkel van toepassing op de machines als bedoeld in afdeling 2.4."},{"id":"e5","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-26ead602469a1923ba8f064a","quote":"Richtlijn 2006/42/EG wordt met ingang van ►C1 20 januari 2027 ◄ ingetrokken."},{"id":"e6","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a06daab11490f2b92f419673","quote":"Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ ."},{"id":"e7","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-bd60525390b43d8906f5cfe8","quote":"De lidstaten belemmeren niet dat producten die vóór ►C1 20 januari 2027 ◄ overeenkomstig Richtlijn 2006/42/EG in de handel zijn gebracht, op de markt worden aangeboden."},{"id":"e8","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-881ea47ad6e5f0df438c12d7","quote":"De gehele bijlage moet evenwel worden bekeken om zeker te zijn dat aan alle relevante essentiële veiligheids- en gezondheidseisen is voldaan."},{"id":"e9","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a366e3d1a9eae9d15beb8f15","quote":"Bijlage I — Algemene beginselen en punt 1.1.1 (definities)\nBijlage III — deel A (definities) en deel B (algemene beginselen)"},{"id":"e10","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-26ead602469a1923ba8f064a","quote":"Verwijzingen naar de ingetrokken Richtlijn 2006/42/EG gelden als verwijzingen naar deze verordening en worden gelezen volgens de concordantietabel in bijlage XII."},{"id":"e11","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-134b4650c569fd5d76d35979","quote":"Rectificatie, PB L 169, 4.7.2023, blz. 35 ((EU) 2023/1230)"},{"id":"e12","sourceId":"eu-machinery-directive-2006-42","passageId":"p-17ee87b7c08941e625916232","quote":"02006L0042 — NL — 30.05.2026 — 006.001"},{"id":"e13","sourceId":"eu-machinery-directive-2006-42","passageId":"p-1cca5de0d8dd87bf6fa9d5bb","quote":"Zij passen die bepalingen toe met ingang van 29 december 2009."}],"actor":{"text":"Manufacturer or authorised representative of the machinery","evidenceIds":["e3"]},"action":{"text":"Must examine the whole of Annex I to be sure that all applicable essential requirements are met. When machinery is designed, the requirements of the general part and of one or more of the other parts are taken into account, depending on the results of the risk assessment under general principle 1.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The essential requirements for the protection of the environment apply only to the machinery referred to in section 2.4 (machinery for pesticide application).","evidenceIds":["e4"]}],"timing":[{"text":"The Directive applies up to and including 19 January 2027. Regulation (EU) 2023/1230 repeals it with effect from 20 January 2027 (Article 51(2)) and applies in general from that day; some of its articles apply on other dates (Article 54).","evidenceIds":["e5","e6"]},{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e7"]},{"text":"From 20 January 2027 the corresponding rule is general principle 4 in Part B of Annex III to Regulation (EU) 2023/1230, with the same content for the manufacturer.","evidenceIds":["e8","e9","e10"]}],"limitations":["Read in the archived Dutch consolidations of Directive 2006/42/EC and Regulation (EU) 2023/1230. Missing source: the Belgian transposition of the Directive is not archived and was not read, so the Belgian rule itself is UNKNOWN. The Directive is addressed to the Member States (Art. 29).","The archive labels Annex I passages \"Art. 29\" by inheritance; the actual place is Annex I.","A product-design duty; it is not by itself an employer inspection duty. Research proposition, not validated; empty arrays do not establish absence of other conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-05-30","evidenceIds":["e12","e13"],"note":"Date of the archived EUR-Lex consolidation of Directive 2006/42/EC, so the full wording applies from this day at the latest. General principle 4 has this wording since Directive 2009/127/EC, whose own application date is not archived, so this wording very probably applied years earlier; the original wording of the Directive applies from 29 December 2009 (Article 26(1)). The Belgian transposition is not archived, so its own start date is not verified."},"applicationUntil":{"status":"KNOWN","value":"2027-01-20","evidenceIds":["e5","e6","e11"],"note":"Exclusive: the last day is 19 January 2027. The date is the corrected one: the archived consolidation marks it C1, for the corrigendum in OJ L 169 of 4 July 2023, p. 35."},"verifiedOn":"2026-12-25"}}
```

## lk-c18b7e32-73d2-48b6-9fa1-fc7ab2e1000a

- inputSha256: `10480f5099aa28c1f44c69258e41651fbddc41b794c0ecc616ae0967cdbb4d95`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-0fa5409a5c27eec422a932dc (context), eu-machinery-directive-2006-42/p-4fea486ad3a55f0cdc6cd8c8 (cited), eu-machinery-directive-2006-42/p-20520b6d24ae42a35cadf1e0 (context), eu-machinery-regulation-2023-1230/p-58f086783b2cfe1429105f78 (context), eu-machinery-regulation-2023-1230/p-26ead602469a1923ba8f064a (cited), eu-machinery-regulation-2023-1230/p-bd60525390b43d8906f5cfe8 (cited), eu-machinery-directive-2006-42/p-cf7e10c38af4cbed54665323 (context), eu-machinery-directive-2006-42/p-a0b6022b364b868c51102e32 (cited), eu-machinery-directive-2006-42/p-438178ace560d7657e1cf38e (context), eu-machinery-directive-2006-42/p-cea84b88bd5c12f44172a338 (context), eu-machinery-directive-2006-42/p-ce9350e7bf822f5194d77b1c (cited), eu-machinery-directive-2006-42/p-cb5f751fd6e265fcc1b69882 (context), eu-machinery-directive-2006-42/p-62d69c2fe0bee7b26a22ae0a (context), eu-machinery-directive-2006-42/p-b8f648b0edf8a653a62b4d25 (cited), eu-machinery-directive-2006-42/p-3b7f77a2ad009a379beb969b (context), eu-machinery-regulation-2023-1230/p-db41a88cfdc049dcde96a703 (context), eu-machinery-regulation-2023-1230/p-134b4650c569fd5d76d35979 (cited), eu-machinery-regulation-2023-1230/p-909fa74a6da28427fa26b1fa (context), eu-machinery-regulation-2023-1230/p-ab77056e3d31317fb839b4f1 (context), eu-machinery-regulation-2023-1230/p-a06daab11490f2b92f419673 (cited), eu-machinery-regulation-2023-1230/p-675aef8eeba53e2d08597e00 (context), eu-machinery-regulation-2023-1230/p-68775b255ea1d217be81a82a (context), eu-machinery-regulation-2023-1230/p-a4104fadc3a499dfbb656716 (cited), eu-machinery-regulation-2023-1230/p-ba72fc77938e68cf91a9bcc3 (context), eu-machinery-regulation-2023-1230/p-8c2baed394c540d0c3698fd5 (context), eu-machinery-regulation-2023-1230/p-c94b12455d63895e3c5dcb9d (cited), eu-machinery-regulation-2023-1230/p-dc53fb9d1039870063b36657 (context), eu-machinery-directive-2006-42/p-c5d9aa3c950b8ca397067b2a (context), eu-machinery-directive-2006-42/p-1cca5de0d8dd87bf6fa9d5bb (cited), eu-machinery-directive-2006-42/p-bb8064710bb3c640aaf123ed (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c18b7e32-73d2-48b6-9fa1-fc7ab2e1000a","kind":"obligation","title":"Until 19 January 2027: Machinery Directive 2006/42/EC, Annex I, point 1.2.6: an interruption, re-establishment after an interruption, or fluctuation of the power supply to the machinery must not lead to dangerous situations","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-4fea486ad3a55f0cdc6cd8c8","quote":"Een onderbreking, het herstel na een onderbreking of een schommeling van welke aard ook in de energievoorziening van de machine, mag niet tot gevaarlijke situaties leiden."},{"id":"e2","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-26ead602469a1923ba8f064a","quote":"Richtlijn 2006/42/EG wordt met ingang van ►C1 20 januari 2027 ◄ ingetrokken."},{"id":"e3","sourceId":"eu-machinery-directive-2006-42","passageId":"p-a0b6022b364b868c51102e32","quote":"De fabrikant of diens gemachtigde moet, alvorens een machine in de handel te brengen en/of in bedrijf te stellen:"},{"id":"e4","sourceId":"eu-machinery-directive-2006-42","passageId":"p-a0b6022b364b868c51102e32","quote":"zich ervan vergewissen dat deze machine in overeenstemming is met de toepasselijke, in bijlage I vermelde essentiële gezondheids- en veiligheidseisen;"},{"id":"e5","sourceId":"eu-machinery-directive-2006-42","passageId":"p-ce9350e7bf822f5194d77b1c","quote":"„fabrikant”: elke natuurlijke persoon of rechtspersoon die een onder deze richtlijn vallende machine of niet voltooide machine ontwerpt en/of produceert, en die verantwoordelijk is voor de overeenstemming van deze machine of niet voltooide machine met deze richtlijn teneinde haar onder zijn eigen naam of merk of voor eigen gebruik in de handel te brengen of voor eigen gebruik. Bij gebreke van een fabrikant die aan deze definitie voldoet, wordt elke natuurlijke of rechtspersoon die een onder deze richtlijn vallende machine of niet voltooide machine in de handel brengt of in bedrijf stelt, als fabrikant beschouwd;"},{"id":"e6","sourceId":"eu-machinery-directive-2006-42","passageId":"p-b8f648b0edf8a653a62b4d25","quote":"De verplichtingen die zijn vervat in de essentiële veiligheids- en gezondheidseisen zijn alleen van toepassing indien het gevaar in kwestie bij de betrokken machine aanwezig is wanneer deze op de door de fabrikant of diens gemachtigde bedoelde wijze, dan wel in voorzienbare abnormale omstandigheden wordt gebruikt."},{"id":"e7","sourceId":"eu-machinery-directive-2006-42","passageId":"p-b8f648b0edf8a653a62b4d25","quote":"Gezien de stand van de techniek is het evenwel mogelijk dat de daarin gestelde doelen niet kunnen worden bereikt. In dat geval moeten die doelstellingen bij het ontwerp en de bouw van de machine zoveel mogelijk worden nagestreefd."},{"id":"e8","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-134b4650c569fd5d76d35979","quote":"Rectificatie, PB L 169, 4.7.2023, blz. 35 ((EU) 2023/1230)"},{"id":"e9","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a06daab11490f2b92f419673","quote":"Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ ."},{"id":"e10","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a4104fadc3a499dfbb656716","quote":"Wanneer fabrikanten een machine of verwant product in de handel brengen of in bedrijf stellen, waarborgen zij dat deze machine of dit verwante product overeenkomstig de essentiële gezondheids- en veiligheidseisen van bijlage III is ontworpen en gebouwd."},{"id":"e11","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-c94b12455d63895e3c5dcb9d","quote":"Een onderbreking, het herstel na een onderbreking of een schommeling van welke aard ook in de energievoorziening van een machine of verwant product of de verbinding ervan met het communicatienetwerk, mag niet tot gevaarlijke situaties leiden."},{"id":"e12","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-bd60525390b43d8906f5cfe8","quote":"De lidstaten belemmeren niet dat producten die vóór ►C1 20 januari 2027 ◄ overeenkomstig Richtlijn 2006/42/EG in de handel zijn gebracht, op de markt worden aangeboden."},{"id":"e13","sourceId":"eu-machinery-directive-2006-42","passageId":"p-1cca5de0d8dd87bf6fa9d5bb","quote":"Zij passen die bepalingen toe met ingang van 29 december 2009."}],"actor":{"text":"Manufacturer of the machinery or its authorised representative (Article 5(1)(a)); failing a manufacturer within Article 2(i), whoever places the machinery on the market or puts it into service.","evidenceIds":["e3","e4","e5"]},"action":{"text":"Until 19 January 2027, an interruption of the power supply to the machinery, its re-establishment after an interruption, or a fluctuation of any kind must not lead to dangerous situations.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The hazard concerned exists for the machinery when it is used as intended by the manufacturer or authorised representative, or in foreseeable abnormal situations (Annex I, general principle 2).","evidenceIds":["e6"]},{"text":"If the state of the art does not allow the objective to be reached, the machinery must be designed and built to approach it as far as possible (Annex I, general principle 3).","evidenceIds":["e7"]}],"timing":[{"text":"Last day: 19 January 2027. Regulation (EU) 2023/1230 repeals the Directive with effect from 20 January 2027 (Article 51(2); date as corrected by corrigendum C1, OJ L 169, 4.7.2023, p. 35).","evidenceIds":["e2","e8"]},{"text":"From 20 January 2027, the general application date of the Regulation (Article 54), the successor rule is Article 10(1) with Annex III, point 1.2.6, of the Regulation: the same requirement, extended to the connection with the communication network.","evidenceIds":["e9","e10","e11"]},{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e12"]}],"limitations":["The Directive is addressed to the Member States (Article 29); the Belgian transposition is not archived and was not read, so the Belgian wording is unknown. A duty of the manufacturer is not by itself an inspection duty of an employer.","The points of particular attention in point 1.2.6, such as no unexpected start, are not stated here.","Source: archived Dutch consolidated texts of Directive 2006/42/EC (30 May 2026) and Regulation (EU) 2023/1230 (27 July 2026); later amendments are unknown. The archive labels Annex I passages \"Art. 29\" and Annex III passages \"Art. 6\" by inheritance; the actual place is the annex. Research proposition, not an executable compliance rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-12-29","evidenceIds":["e13"],"note":"Article 26(1) of the Directive: the Member States apply the national provisions that transpose it from 29 December 2009. The archived consolidation shows the quoted rule as original text (▼B), not as a later amendment. The Belgian transposition is not archived, so its own start date is unverified."},"applicationUntil":{"status":"KNOWN","value":"2027-01-20","evidenceIds":["e2","e8"],"note":"Exclusive; the last day is 19 January 2027. Regulation (EU) 2023/1230, Article 51(2), repeals the Directive with effect from 20 January 2027, the date as corrected by corrigendum C1."},"transitional":[{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e12"]}],"verifiedOn":"2026-12-25"}}
```

## lk-c4a1f8d7-e5a1-4bd7-9c32-a9c7d1b20004

- inputSha256: `1ffa4fde0061e677d66517965a6d49705a96dbbfe7c56c89e19c5bd02a9cd252`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-a0b6022b364b868c51102e32 (context), eu-machinery-directive-2006-42/p-438178ace560d7657e1cf38e (cited), eu-machinery-directive-2006-42/p-e2d13af7fe20b9a96a8b174a (context), eu-machinery-regulation-2023-1230/p-58f086783b2cfe1429105f78 (context), eu-machinery-regulation-2023-1230/p-26ead602469a1923ba8f064a (cited), eu-machinery-regulation-2023-1230/p-bd60525390b43d8906f5cfe8 (cited), eu-machinery-regulation-2023-1230/p-ab77056e3d31317fb839b4f1 (context), eu-machinery-regulation-2023-1230/p-a06daab11490f2b92f419673 (cited), eu-machinery-regulation-2023-1230/p-675aef8eeba53e2d08597e00 (context), eu-machinery-regulation-2023-1230/p-75458fb16b5d66401f615e46 (context), eu-machinery-regulation-2023-1230/p-5cfd5955a831fa874906bf0e (cited), eu-machinery-regulation-2023-1230/p-6ce89b4a15961aac8fc30b2b (context), eu-machinery-regulation-2023-1230/p-ca75f58fe122a5869e3a4a0d (cited), eu-machinery-regulation-2023-1230/p-9b20d7c1cae891f341f9b7f8 (context), eu-machinery-regulation-2023-1230/p-db41a88cfdc049dcde96a703 (context), eu-machinery-regulation-2023-1230/p-134b4650c569fd5d76d35979 (cited), eu-machinery-regulation-2023-1230/p-909fa74a6da28427fa26b1fa (context), eu-machinery-directive-2006-42/p-c5d9aa3c950b8ca397067b2a (context), eu-machinery-directive-2006-42/p-1cca5de0d8dd87bf6fa9d5bb (cited), eu-machinery-directive-2006-42/p-bb8064710bb3c640aaf123ed (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c4a1f8d7-e5a1-4bd7-9c32-a9c7d1b20004","kind":"obligation","title":"Machinery Directive 2006/42 Article 5(4): meaning of the CE marking where other directives also require it, and references in the EC declaration of conformity (applies until 19 January 2027)","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-438178ace560d7657e1cf38e","quote":"Wanneer de machines ook vallen onder andere richtlijnen, die betrekking hebben op andere aspecten en voorzien in het aanbrengen van de CE-markering, wordt door deze markering aangegeven dat de machines ook aan die andere richtlijnen voldoen."},{"id":"e2","sourceId":"eu-machinery-directive-2006-42","passageId":"p-438178ace560d7657e1cf38e","quote":"Wanneer de fabrikant of diens gemachtigde op grond van een of meer van die richtlijnen echter gedurende een overgangsperiode de toe te passen regeling kan kiezen, wordt door de CE-markering uitsluitend aangegeven dat de machine in overeenstemming is met de bepalingen van de door de fabrikant of diens gemachtigde toegepaste richtlijnen."},{"id":"e3","sourceId":"eu-machinery-directive-2006-42","passageId":"p-438178ace560d7657e1cf38e","quote":"De verwijzingen naar de toegepaste richtlijnen, zoals in het Publicatieblad van de Europese Unie bekendgemaakt, moeten in de EG-verklaring van overeenstemming worden vermeld."},{"id":"e4","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-26ead602469a1923ba8f064a","quote":"Richtlijn 2006/42/EG wordt met ingang van ►C1 20 januari 2027 ◄ ingetrokken."},{"id":"e5","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a06daab11490f2b92f419673","quote":"Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ ."},{"id":"e6","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-bd60525390b43d8906f5cfe8","quote":"De lidstaten belemmeren niet dat producten die vóór ►C1 20 januari 2027 ◄ overeenkomstig Richtlijn 2006/42/EG in de handel zijn gebracht, op de markt worden aangeboden."},{"id":"e7","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-5cfd5955a831fa874906bf0e","quote":"Als voor een machine of verwant product uit hoofde van meer dan één rechtshandeling van de Unie een EU-conformiteitsverklaring vereist is, wordt met betrekking tot al die handelingen één enkele EU-conformiteitsverklaring opgesteld. In die verklaring wordt aangegeven om welke rechtshandelingen van de Unie het gaat, met vermelding van de publicatiegegevens ervan."},{"id":"e8","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-ca75f58fe122a5869e3a4a0d","quote":"De CE-markering is onderworpen aan de algemene beginselen die zijn vastgesteld in artikel 30 van Verordening (EG) nr. 765/2008."},{"id":"e9","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-26ead602469a1923ba8f064a","quote":"Verwijzingen naar de ingetrokken Richtlijn 2006/42/EG gelden als verwijzingen naar deze verordening en worden gelezen volgens de concordantietabel in bijlage XII."},{"id":"e10","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-134b4650c569fd5d76d35979","quote":"Rectificatie, PB L 169, 4.7.2023, blz. 35 ((EU) 2023/1230)"},{"id":"e11","sourceId":"eu-machinery-directive-2006-42","passageId":"p-1cca5de0d8dd87bf6fa9d5bb","quote":"Zij passen die bepalingen toe met ingang van 29 december 2009."}],"actor":{"text":"Manufacturer or authorised representative of the machinery","evidenceIds":["e1","e2","e3"]},"action":{"text":"Where the machinery also falls under other directives that cover other aspects and provide for the CE marking, the marking indicates that the machinery also conforms to those directives. If one or more of those directives let the manufacturer or authorised representative choose, during a transitional period, which rules to apply, the marking indicates conformity only with the directives they applied. The EC declaration of conformity must then give the references of the directives applied, as published in the Official Journal of the European Union.","evidenceIds":["e1","e2","e3"]},"timing":[{"text":"The Directive applies up to and including 19 January 2027. Regulation (EU) 2023/1230 repeals it with effect from 20 January 2027 (Article 51(2)) and applies in general from that day; some of its articles apply on other dates (Article 54).","evidenceIds":["e4","e5"]},{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e6"]},{"text":"From 20 January 2027 Regulation (EU) 2023/1230 regulates this differently: if more than one Union act requires an EU declaration of conformity, a single declaration covers all of them and names those acts with their publication references (Article 21(3)). The CE marking then follows the general principles of Article 30 of Regulation (EC) No 765/2008 (Article 23).","evidenceIds":["e7","e8","e9"]}],"limitations":["Read in the archived Dutch consolidations of Directive 2006/42/EC and Regulation (EU) 2023/1230. Missing source: the Belgian transposition of the Directive is not archived and was not read, so the Belgian rule itself is UNKNOWN. The Directive is addressed to the Member States (Art. 29).","A duty of the manufacturer or authorised representative; it is not by itself an employer duty. Research proposition, not validated; empty arrays do not establish absence of other conditions or exceptions.","The Regulation has no provision with the wording of Article 5(4). Its correlation table (Annex XII) sets Article 5 of the Directive against Articles 10 and 11. Article 30 of Regulation (EC) No 765/2008 is not archived and was not read."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-12-29","evidenceIds":["e11"],"note":"Article 26(1): Member States apply the provisions that transpose the Directive from 29 December 2009. The quoted passages of the Directive are original text in the archived consolidation, not marked as amended. The Belgian transposition is not archived, so its own start date is not verified."},"applicationUntil":{"status":"KNOWN","value":"2027-01-20","evidenceIds":["e4","e5","e10"],"note":"Exclusive: the last day is 19 January 2027. The date is the corrected one: the archived consolidation marks it C1, for the corrigendum in OJ L 169 of 4 July 2023, p. 35."},"verifiedOn":"2026-12-25"}}
```

## lk-c6e71a24-0c9d-4ad2-91b5-ade8b4e1000e

- inputSha256: `239717279a70935e962aca74767b0e2fb1c6c4f0bcd926df4248cb0945ad6d45`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-0ac57ddd7dffb7bcd0f7ed3c (context), eu-machinery-directive-2006-42/p-05c46cf3ffe33895b5a4a6fe (cited), eu-machinery-directive-2006-42/p-ade0229d07a57ae0aa090f7e (context), eu-machinery-regulation-2023-1230/p-58f086783b2cfe1429105f78 (context), eu-machinery-regulation-2023-1230/p-26ead602469a1923ba8f064a (cited), eu-machinery-regulation-2023-1230/p-bd60525390b43d8906f5cfe8 (cited), eu-machinery-directive-2006-42/p-cf7e10c38af4cbed54665323 (context), eu-machinery-directive-2006-42/p-a0b6022b364b868c51102e32 (cited), eu-machinery-directive-2006-42/p-438178ace560d7657e1cf38e (context), eu-machinery-directive-2006-42/p-cea84b88bd5c12f44172a338 (context), eu-machinery-directive-2006-42/p-ce9350e7bf822f5194d77b1c (cited), eu-machinery-directive-2006-42/p-cb5f751fd6e265fcc1b69882 (context), eu-machinery-directive-2006-42/p-62d69c2fe0bee7b26a22ae0a (context), eu-machinery-directive-2006-42/p-b8f648b0edf8a653a62b4d25 (cited), eu-machinery-directive-2006-42/p-3b7f77a2ad009a379beb969b (context), eu-machinery-regulation-2023-1230/p-db41a88cfdc049dcde96a703 (context), eu-machinery-regulation-2023-1230/p-134b4650c569fd5d76d35979 (cited), eu-machinery-regulation-2023-1230/p-909fa74a6da28427fa26b1fa (context), eu-machinery-regulation-2023-1230/p-ab77056e3d31317fb839b4f1 (context), eu-machinery-regulation-2023-1230/p-a06daab11490f2b92f419673 (cited), eu-machinery-regulation-2023-1230/p-675aef8eeba53e2d08597e00 (context), eu-machinery-regulation-2023-1230/p-68775b255ea1d217be81a82a (context), eu-machinery-regulation-2023-1230/p-a4104fadc3a499dfbb656716 (cited), eu-machinery-regulation-2023-1230/p-ba72fc77938e68cf91a9bcc3 (context), eu-machinery-regulation-2023-1230/p-0cda06421fee36a750866d1a (context), eu-machinery-regulation-2023-1230/p-2447fa01fa269b432e343afd (cited), eu-machinery-regulation-2023-1230/p-43e3ec30a5b3d1ae82176111 (context), eu-machinery-directive-2006-42/p-c5d9aa3c950b8ca397067b2a (context), eu-machinery-directive-2006-42/p-1cca5de0d8dd87bf6fa9d5bb (cited), eu-machinery-directive-2006-42/p-bb8064710bb3c640aaf123ed (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c6e71a24-0c9d-4ad2-91b5-ade8b4e1000e","kind":"obligation","title":"Until 19 January 2027: Machinery Directive 2006/42/EC, Annex I, point 1.4.2.1: fixed guards must be fastened so that they can be opened or removed only with tools","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-05c46cf3ffe33895b5a4a6fe","quote":"Vaste afschermingen moeten zodanig zijn bevestigd dat zij alleen met behulp van gereedschappen kunnen worden geopend of verwijderd."},{"id":"e2","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-26ead602469a1923ba8f064a","quote":"Richtlijn 2006/42/EG wordt met ingang van ►C1 20 januari 2027 ◄ ingetrokken."},{"id":"e3","sourceId":"eu-machinery-directive-2006-42","passageId":"p-a0b6022b364b868c51102e32","quote":"De fabrikant of diens gemachtigde moet, alvorens een machine in de handel te brengen en/of in bedrijf te stellen:"},{"id":"e4","sourceId":"eu-machinery-directive-2006-42","passageId":"p-a0b6022b364b868c51102e32","quote":"zich ervan vergewissen dat deze machine in overeenstemming is met de toepasselijke, in bijlage I vermelde essentiële gezondheids- en veiligheidseisen;"},{"id":"e5","sourceId":"eu-machinery-directive-2006-42","passageId":"p-ce9350e7bf822f5194d77b1c","quote":"„fabrikant”: elke natuurlijke persoon of rechtspersoon die een onder deze richtlijn vallende machine of niet voltooide machine ontwerpt en/of produceert, en die verantwoordelijk is voor de overeenstemming van deze machine of niet voltooide machine met deze richtlijn teneinde haar onder zijn eigen naam of merk of voor eigen gebruik in de handel te brengen of voor eigen gebruik. Bij gebreke van een fabrikant die aan deze definitie voldoet, wordt elke natuurlijke of rechtspersoon die een onder deze richtlijn vallende machine of niet voltooide machine in de handel brengt of in bedrijf stelt, als fabrikant beschouwd;"},{"id":"e6","sourceId":"eu-machinery-directive-2006-42","passageId":"p-b8f648b0edf8a653a62b4d25","quote":"De verplichtingen die zijn vervat in de essentiële veiligheids- en gezondheidseisen zijn alleen van toepassing indien het gevaar in kwestie bij de betrokken machine aanwezig is wanneer deze op de door de fabrikant of diens gemachtigde bedoelde wijze, dan wel in voorzienbare abnormale omstandigheden wordt gebruikt."},{"id":"e7","sourceId":"eu-machinery-directive-2006-42","passageId":"p-b8f648b0edf8a653a62b4d25","quote":"Gezien de stand van de techniek is het evenwel mogelijk dat de daarin gestelde doelen niet kunnen worden bereikt. In dat geval moeten die doelstellingen bij het ontwerp en de bouw van de machine zoveel mogelijk worden nagestreefd."},{"id":"e8","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-134b4650c569fd5d76d35979","quote":"Rectificatie, PB L 169, 4.7.2023, blz. 35 ((EU) 2023/1230)"},{"id":"e9","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a06daab11490f2b92f419673","quote":"Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ ."},{"id":"e10","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a4104fadc3a499dfbb656716","quote":"Wanneer fabrikanten een machine of verwant product in de handel brengen of in bedrijf stellen, waarborgen zij dat deze machine of dit verwante product overeenkomstig de essentiële gezondheids- en veiligheidseisen van bijlage III is ontworpen en gebouwd."},{"id":"e11","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-2447fa01fa269b432e343afd","quote":"Vaste afschermingen moeten zodanig zijn bevestigd dat zij alleen met behulp van gereedschap kunnen worden geopend of verwijderd."},{"id":"e12","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-bd60525390b43d8906f5cfe8","quote":"De lidstaten belemmeren niet dat producten die vóór ►C1 20 januari 2027 ◄ overeenkomstig Richtlijn 2006/42/EG in de handel zijn gebracht, op de markt worden aangeboden."},{"id":"e13","sourceId":"eu-machinery-directive-2006-42","passageId":"p-1cca5de0d8dd87bf6fa9d5bb","quote":"Zij passen die bepalingen toe met ingang van 29 december 2009."}],"actor":{"text":"Manufacturer of the machinery or its authorised representative (Article 5(1)(a)); failing a manufacturer within Article 2(i), whoever places the machinery on the market or puts it into service.","evidenceIds":["e3","e4","e5"]},"action":{"text":"Until 19 January 2027, fixed guards must be fastened so that they can be opened or removed only with tools.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The hazard concerned exists for the machinery when it is used as intended by the manufacturer or authorised representative, or in foreseeable abnormal situations (Annex I, general principle 2).","evidenceIds":["e6"]},{"text":"If the state of the art does not allow the objective to be reached, the machinery must be designed and built to approach it as far as possible (Annex I, general principle 3).","evidenceIds":["e7"]}],"timing":[{"text":"Last day: 19 January 2027. Regulation (EU) 2023/1230 repeals the Directive with effect from 20 January 2027 (Article 51(2); date as corrected by corrigendum C1, OJ L 169, 4.7.2023, p. 35).","evidenceIds":["e2","e8"]},{"text":"From 20 January 2027, the general application date of the Regulation (Article 54), the successor rule is Article 10(1) with Annex III, point 1.4.2.1, of the Regulation: the same requirement.","evidenceIds":["e9","e10","e11"]},{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e12"]}],"limitations":["The Directive is addressed to the Member States (Article 29); the Belgian transposition is not archived and was not read, so the Belgian wording is unknown. A duty of the manufacturer is not by itself an inspection duty of an employer.","The other requirements of point 1.4.2.1 are not stated here: fixings stay attached to the guards or the machinery, and guards must, where possible, not be able to stay in place without their fixings.","Related record on the Regulation: lk-3f9961ee-cf11-4cf3-8ef5-6d3c7c476efd.","Source: archived Dutch consolidated texts of Directive 2006/42/EC (30 May 2026) and Regulation (EU) 2023/1230 (27 July 2026); later amendments are unknown. The archive labels Annex I passages \"Art. 29\" and Annex III passages \"Art. 6\" by inheritance; the actual place is the annex. Research proposition, not an executable compliance rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-12-29","evidenceIds":["e13"],"note":"Article 26(1) of the Directive: the Member States apply the national provisions that transpose it from 29 December 2009. The archived consolidation shows the quoted rule as original text (▼B), not as a later amendment. The Belgian transposition is not archived, so its own start date is unverified."},"applicationUntil":{"status":"KNOWN","value":"2027-01-20","evidenceIds":["e2","e8"],"note":"Exclusive; the last day is 19 January 2027. Regulation (EU) 2023/1230, Article 51(2), repeals the Directive with effect from 20 January 2027, the date as corrected by corrigendum C1."},"transitional":[{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e12"]}],"verifiedOn":"2026-12-25"}}
```

## lk-c78e0d19-e16a-4db8-9ac3-d0a3b7c1000b

- inputSha256: `4301241c11438662c41f8a5cbc6243ae91e244574a5016c9342e06a8c45d033b`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-16a28afd3f696c8d86e21d8f (context), eu-machinery-directive-2006-42/p-4c0a365b109f5faf60889055 (cited), eu-machinery-directive-2006-42/p-0ac57ddd7dffb7bcd0f7ed3c (context), eu-machinery-directive-2006-42/p-cf7e10c38af4cbed54665323 (context), eu-machinery-directive-2006-42/p-a0b6022b364b868c51102e32 (cited), eu-machinery-directive-2006-42/p-438178ace560d7657e1cf38e (context), eu-machinery-directive-2006-42/p-62d69c2fe0bee7b26a22ae0a (context), eu-machinery-directive-2006-42/p-b8f648b0edf8a653a62b4d25 (cited), eu-machinery-directive-2006-42/p-3b7f77a2ad009a379beb969b (context), eu-machinery-regulation-2023-1230/p-58f086783b2cfe1429105f78 (context), eu-machinery-regulation-2023-1230/p-26ead602469a1923ba8f064a (cited), eu-machinery-regulation-2023-1230/p-bd60525390b43d8906f5cfe8 (cited), eu-machinery-regulation-2023-1230/p-ab77056e3d31317fb839b4f1 (context), eu-machinery-regulation-2023-1230/p-a06daab11490f2b92f419673 (cited), eu-machinery-regulation-2023-1230/p-675aef8eeba53e2d08597e00 (context), eu-machinery-regulation-2023-1230/p-dc53fb9d1039870063b36657 (context), eu-machinery-regulation-2023-1230/p-568d707fac43f00eb3ea2fca (cited), eu-machinery-regulation-2023-1230/p-f30b86420c322dc46e54e22c (cited), eu-machinery-regulation-2023-1230/p-0cda06421fee36a750866d1a (context), eu-machinery-regulation-2023-1230/p-68775b255ea1d217be81a82a (context), eu-machinery-regulation-2023-1230/p-a4104fadc3a499dfbb656716 (cited), eu-machinery-regulation-2023-1230/p-ba72fc77938e68cf91a9bcc3 (context), eu-machinery-regulation-2023-1230/p-db41a88cfdc049dcde96a703 (context), eu-machinery-regulation-2023-1230/p-134b4650c569fd5d76d35979 (cited), eu-machinery-regulation-2023-1230/p-909fa74a6da28427fa26b1fa (context), eu-machinery-directive-2006-42/p-c5d9aa3c950b8ca397067b2a (context), eu-machinery-directive-2006-42/p-1cca5de0d8dd87bf6fa9d5bb (cited), eu-machinery-directive-2006-42/p-bb8064710bb3c640aaf123ed (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c78e0d19-e16a-4db8-9ac3-d0a3b7c1000b","kind":"obligation","title":"Machinery Directive 2006/42 Annex I point 1.3.8.1: guards against moving transmission parts must be fixed guards or interlocking movable guards (applies until 19 January 2027)","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-4c0a365b109f5faf60889055","quote":"Afschermingen ontworpen ter beveiliging van personen tegen de gevaren die worden veroorzaakt door bewegende overbrengingsorganen, moeten:"},{"id":"e2","sourceId":"eu-machinery-directive-2006-42","passageId":"p-4c0a365b109f5faf60889055","quote":"hetzij vaste afschermingen zijn als bedoeld in punt 1.4.2.1,"},{"id":"e3","sourceId":"eu-machinery-directive-2006-42","passageId":"p-4c0a365b109f5faf60889055","quote":"hetzij beweegbare afschermingen met blokkeervoorziening als bedoeld in punt 1.4.2.2."},{"id":"e4","sourceId":"eu-machinery-directive-2006-42","passageId":"p-a0b6022b364b868c51102e32","quote":"De fabrikant of diens gemachtigde moet, alvorens een machine in de handel te brengen en/of in bedrijf te stellen:\na)\nzich ervan vergewissen dat deze machine in overeenstemming is met de toepasselijke, in bijlage I vermelde essentiële gezondheids- en veiligheidseisen;"},{"id":"e5","sourceId":"eu-machinery-directive-2006-42","passageId":"p-4c0a365b109f5faf60889055","quote":"Als frequente toegang te verwachten is, zouden beweegbare afschermingen met blokkeervoorziening moeten worden gebruikt."},{"id":"e6","sourceId":"eu-machinery-directive-2006-42","passageId":"p-b8f648b0edf8a653a62b4d25","quote":"De verplichtingen die zijn vervat in de essentiële veiligheids- en gezondheidseisen zijn alleen van toepassing indien het gevaar in kwestie bij de betrokken machine aanwezig is wanneer deze op de door de fabrikant of diens gemachtigde bedoelde wijze, dan wel in voorzienbare abnormale omstandigheden wordt gebruikt."},{"id":"e7","sourceId":"eu-machinery-directive-2006-42","passageId":"p-b8f648b0edf8a653a62b4d25","quote":"Gezien de stand van de techniek is het evenwel mogelijk dat de daarin gestelde doelen niet kunnen worden bereikt. In dat geval moeten die doelstellingen bij het ontwerp en de bouw van de machine zoveel mogelijk worden nagestreefd."},{"id":"e8","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-26ead602469a1923ba8f064a","quote":"Richtlijn 2006/42/EG wordt met ingang van ►C1 20 januari 2027 ◄ ingetrokken."},{"id":"e9","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a06daab11490f2b92f419673","quote":"Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ ."},{"id":"e10","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-bd60525390b43d8906f5cfe8","quote":"De lidstaten belemmeren niet dat producten die vóór ►C1 20 januari 2027 ◄ overeenkomstig Richtlijn 2006/42/EG in de handel zijn gebracht, op de markt worden aangeboden."},{"id":"e11","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-568d707fac43f00eb3ea2fca","quote":"Afschermingen die dienen ter bescherming van personen tegen gevaren in verband met bewegende overbrengingsorganen, moeten:"},{"id":"e12","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-f30b86420c322dc46e54e22c","quote":"vaste afschermingen zijn als bedoeld in punt 1.4.2.1; of"},{"id":"e13","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-f30b86420c322dc46e54e22c","quote":"beweegbare afschermingen met vergrendeling zijn als bedoeld in punt 1.4.2.2.\nAls frequente toegang te verwachten is, moeten beweegbare afschermingen met vergrendeling worden gebruikt."},{"id":"e14","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a4104fadc3a499dfbb656716","quote":"Wanneer fabrikanten een machine of verwant product in de handel brengen of in bedrijf stellen, waarborgen zij dat deze machine of dit verwante product overeenkomstig de essentiële gezondheids- en veiligheidseisen van bijlage III is ontworpen en gebouwd."},{"id":"e15","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-134b4650c569fd5d76d35979","quote":"Rectificatie, PB L 169, 4.7.2023, blz. 35 ((EU) 2023/1230)"},{"id":"e16","sourceId":"eu-machinery-directive-2006-42","passageId":"p-1cca5de0d8dd87bf6fa9d5bb","quote":"Zij passen die bepalingen toe met ingang van 29 december 2009."}],"actor":{"text":"Manufacturer or authorised representative of the machinery","evidenceIds":["e4"]},"action":{"text":"Must ensure that guards designed to protect persons against the hazards of moving transmission parts are either fixed guards (point 1.4.2.1) or interlocking movable guards (point 1.4.2.2). If frequent access is expected, interlocking movable guards should be used.","evidenceIds":["e1","e2","e3","e5"]},"conditions":[{"text":"The hazard concerned exists for the machinery when it is used as intended by the manufacturer or authorised representative, or in foreseeable abnormal situations (Annex I, general principle 2).","evidenceIds":["e6"]},{"text":"If the state of the art does not allow the objective to be reached, the machinery must be designed and built to approach it as far as possible (Annex I, general principle 3).","evidenceIds":["e7"]}],"timing":[{"text":"The Directive applies up to and including 19 January 2027. Regulation (EU) 2023/1230 repeals it with effect from 20 January 2027 (Article 51(2)) and applies in general from that day; some of its articles apply on other dates (Article 54).","evidenceIds":["e8","e9"]},{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e10"]},{"text":"From 20 January 2027 the corresponding requirement is point 1.3.8.1 of Annex III to Regulation (EU) 2023/1230, which the manufacturer must meet under Article 10(1). It keeps the same two types of guard, and interlocking movable guards become mandatory (instead of recommended) where frequent access is expected.","evidenceIds":["e11","e12","e13","e14"]}],"limitations":["Read in the archived Dutch consolidations of Directive 2006/42/EC and Regulation (EU) 2023/1230. Missing source: the Belgian transposition of the Directive is not archived and was not read, so the Belgian rule itself is UNKNOWN. The Directive is addressed to the Member States (Art. 29).","The archive labels Annex I passages \"Art. 29\" by inheritance; the actual place is Annex I.","A product-design duty; it is not by itself an employer inspection duty. Research proposition, not validated; empty arrays do not establish absence of other conditions or exceptions.","Guards for moving parts involved in the process (point 1.3.8.2) follow other rules, not stated here.","The correlation table in Annex XII to Regulation (EU) 2023/1230 names only points 1.1.2 to 1.1.8 of chapter 1 of Annex I. The successor point given here therefore rests on a comparison of the two archived texts, which use the same point number."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-12-29","evidenceIds":["e16"],"note":"Article 26(1): Member States apply the provisions that transpose the Directive from 29 December 2009. The quoted passages of the Directive are original text in the archived consolidation, not marked as amended. The Belgian transposition is not archived, so its own start date is not verified."},"applicationUntil":{"status":"KNOWN","value":"2027-01-20","evidenceIds":["e8","e9","e15"],"note":"Exclusive: the last day is 19 January 2027. The date is the corrected one: the archived consolidation marks it C1, for the corrigendum in OJ L 169 of 4 July 2023, p. 35."},"verifiedOn":"2026-12-25"}}
```

## lk-d1c7a8e3-a6c2-48f1-9bd3-d1e7a3b20007

- inputSha256: `64c5dc9e082ddd81493ba45f8dc32a2a7a7f846ce49eb946e46fd9d9e30be7f5`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-f384700e682c268c8e1cce4b (context), eu-machinery-directive-2006-42/p-aaf5961641093c7dc6fe1966 (cited), eu-machinery-directive-2006-42/p-5da66a28f104979cea5df6aa (context), eu-machinery-regulation-2023-1230/p-58f086783b2cfe1429105f78 (context), eu-machinery-regulation-2023-1230/p-26ead602469a1923ba8f064a (cited), eu-machinery-regulation-2023-1230/p-bd60525390b43d8906f5cfe8 (cited), eu-machinery-directive-2006-42/p-cf7e10c38af4cbed54665323 (context), eu-machinery-directive-2006-42/p-a0b6022b364b868c51102e32 (cited), eu-machinery-directive-2006-42/p-438178ace560d7657e1cf38e (context), eu-machinery-directive-2006-42/p-cea84b88bd5c12f44172a338 (context), eu-machinery-directive-2006-42/p-ce9350e7bf822f5194d77b1c (cited), eu-machinery-directive-2006-42/p-cb5f751fd6e265fcc1b69882 (context), eu-machinery-directive-2006-42/p-62d69c2fe0bee7b26a22ae0a (context), eu-machinery-directive-2006-42/p-b8f648b0edf8a653a62b4d25 (cited), eu-machinery-directive-2006-42/p-3b7f77a2ad009a379beb969b (context), eu-machinery-regulation-2023-1230/p-db41a88cfdc049dcde96a703 (context), eu-machinery-regulation-2023-1230/p-134b4650c569fd5d76d35979 (cited), eu-machinery-regulation-2023-1230/p-909fa74a6da28427fa26b1fa (context), eu-machinery-regulation-2023-1230/p-ab77056e3d31317fb839b4f1 (context), eu-machinery-regulation-2023-1230/p-a06daab11490f2b92f419673 (cited), eu-machinery-regulation-2023-1230/p-675aef8eeba53e2d08597e00 (context), eu-machinery-regulation-2023-1230/p-68775b255ea1d217be81a82a (context), eu-machinery-regulation-2023-1230/p-a4104fadc3a499dfbb656716 (cited), eu-machinery-regulation-2023-1230/p-ba72fc77938e68cf91a9bcc3 (context), eu-machinery-regulation-2023-1230/p-472c57b10992a9fb2c851595 (context), eu-machinery-regulation-2023-1230/p-39e0b7597e182e4ff0923847 (cited), eu-machinery-regulation-2023-1230/p-9e139bcc71681255357b6a11 (context), eu-machinery-directive-2006-42/p-c5d9aa3c950b8ca397067b2a (context), eu-machinery-directive-2006-42/p-1cca5de0d8dd87bf6fa9d5bb (cited), eu-machinery-directive-2006-42/p-bb8064710bb3c640aaf123ed (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d1c7a8e3-a6c2-48f1-9bd3-d1e7a3b20007","kind":"obligation","title":"Until 19 January 2027: Machinery Directive 2006/42/EC, Annex I, point 1.1.6: under the intended conditions of use, the discomfort, fatigue and physical and psychological stress faced by the operator must be reduced to the minimum","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-aaf5961641093c7dc6fe1966","quote":"Onder de beoogde gebruiksomstandigheden moeten hinder, vermoeidheid en fysieke en psychische belasting waarmee de bediener wordt geconfronteerd tot het minimum beperkt blijven, met inachtneming van ergonomische beginselen zoals:"},{"id":"e2","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-26ead602469a1923ba8f064a","quote":"Richtlijn 2006/42/EG wordt met ingang van ►C1 20 januari 2027 ◄ ingetrokken."},{"id":"e3","sourceId":"eu-machinery-directive-2006-42","passageId":"p-a0b6022b364b868c51102e32","quote":"De fabrikant of diens gemachtigde moet, alvorens een machine in de handel te brengen en/of in bedrijf te stellen:"},{"id":"e4","sourceId":"eu-machinery-directive-2006-42","passageId":"p-a0b6022b364b868c51102e32","quote":"zich ervan vergewissen dat deze machine in overeenstemming is met de toepasselijke, in bijlage I vermelde essentiële gezondheids- en veiligheidseisen;"},{"id":"e5","sourceId":"eu-machinery-directive-2006-42","passageId":"p-ce9350e7bf822f5194d77b1c","quote":"„fabrikant”: elke natuurlijke persoon of rechtspersoon die een onder deze richtlijn vallende machine of niet voltooide machine ontwerpt en/of produceert, en die verantwoordelijk is voor de overeenstemming van deze machine of niet voltooide machine met deze richtlijn teneinde haar onder zijn eigen naam of merk of voor eigen gebruik in de handel te brengen of voor eigen gebruik. Bij gebreke van een fabrikant die aan deze definitie voldoet, wordt elke natuurlijke of rechtspersoon die een onder deze richtlijn vallende machine of niet voltooide machine in de handel brengt of in bedrijf stelt, als fabrikant beschouwd;"},{"id":"e6","sourceId":"eu-machinery-directive-2006-42","passageId":"p-b8f648b0edf8a653a62b4d25","quote":"De verplichtingen die zijn vervat in de essentiële veiligheids- en gezondheidseisen zijn alleen van toepassing indien het gevaar in kwestie bij de betrokken machine aanwezig is wanneer deze op de door de fabrikant of diens gemachtigde bedoelde wijze, dan wel in voorzienbare abnormale omstandigheden wordt gebruikt."},{"id":"e7","sourceId":"eu-machinery-directive-2006-42","passageId":"p-b8f648b0edf8a653a62b4d25","quote":"Gezien de stand van de techniek is het evenwel mogelijk dat de daarin gestelde doelen niet kunnen worden bereikt. In dat geval moeten die doelstellingen bij het ontwerp en de bouw van de machine zoveel mogelijk worden nagestreefd."},{"id":"e8","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-134b4650c569fd5d76d35979","quote":"Rectificatie, PB L 169, 4.7.2023, blz. 35 ((EU) 2023/1230)"},{"id":"e9","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a06daab11490f2b92f419673","quote":"Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ ."},{"id":"e10","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a4104fadc3a499dfbb656716","quote":"Wanneer fabrikanten een machine of verwant product in de handel brengen of in bedrijf stellen, waarborgen zij dat deze machine of dit verwante product overeenkomstig de essentiële gezondheids- en veiligheidseisen van bijlage III is ontworpen en gebouwd."},{"id":"e11","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-39e0b7597e182e4ff0923847","quote":"Onder de beoogde gebruiksomstandigheden moeten de hinder, vermoeidheid en fysieke en psychische belasting waarmee de bediener wordt geconfronteerd, worden weggenomen of tot een minimum worden beperkt, met inachtneming van ten minste de volgende ergonomische beginselen:"},{"id":"e12","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-bd60525390b43d8906f5cfe8","quote":"De lidstaten belemmeren niet dat producten die vóór ►C1 20 januari 2027 ◄ overeenkomstig Richtlijn 2006/42/EG in de handel zijn gebracht, op de markt worden aangeboden."},{"id":"e13","sourceId":"eu-machinery-directive-2006-42","passageId":"p-1cca5de0d8dd87bf6fa9d5bb","quote":"Zij passen die bepalingen toe met ingang van 29 december 2009."}],"actor":{"text":"Manufacturer of the machinery or its authorised representative (Article 5(1)(a)); failing a manufacturer within Article 2(i), whoever places the machinery on the market or puts it into service.","evidenceIds":["e3","e4","e5"]},"action":{"text":"Until 19 January 2027, under the intended conditions of use, the discomfort, fatigue and physical and psychological stress faced by the operator must be reduced to the minimum, taking ergonomic principles into account.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The hazard concerned exists for the machinery when it is used as intended by the manufacturer or authorised representative, or in foreseeable abnormal situations (Annex I, general principle 2).","evidenceIds":["e6"]},{"text":"If the state of the art does not allow the objective to be reached, the machinery must be designed and built to approach it as far as possible (Annex I, general principle 3).","evidenceIds":["e7"]}],"timing":[{"text":"Last day: 19 January 2027. Regulation (EU) 2023/1230 repeals the Directive with effect from 20 January 2027 (Article 51(2); date as corrected by corrigendum C1, OJ L 169, 4.7.2023, p. 35).","evidenceIds":["e2","e8"]},{"text":"From 20 January 2027, the general application date of the Regulation (Article 54), the successor rule is Article 10(1) with Annex III, point 1.1.6, of the Regulation: the strain must be eliminated or reduced to the minimum, taking into account at least the ergonomic principles listed there.","evidenceIds":["e9","e10","e11"]},{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e12"]}],"limitations":["The Directive is addressed to the Member States (Article 29); the Belgian transposition is not archived and was not read, so the Belgian wording is unknown. A duty of the manufacturer is not by itself an inspection duty of an employer.","The examples of ergonomic principles listed in point 1.1.6 are not stated here.","Related record on the Regulation: lk-8b975dae-4df5-4b9b-a177-90881f0a23f4.","Source: archived Dutch consolidated texts of Directive 2006/42/EC (30 May 2026) and Regulation (EU) 2023/1230 (27 July 2026); later amendments are unknown. The archive labels Annex I passages \"Art. 29\" and Annex III passages \"Art. 6\" by inheritance; the actual place is the annex. Research proposition, not an executable compliance rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-12-29","evidenceIds":["e13"],"note":"Article 26(1) of the Directive: the Member States apply the national provisions that transpose it from 29 December 2009. The archived consolidation shows the quoted rule as original text (▼B), not as a later amendment. The Belgian transposition is not archived, so its own start date is unverified."},"applicationUntil":{"status":"KNOWN","value":"2027-01-20","evidenceIds":["e2","e8"],"note":"Exclusive; the last day is 19 January 2027. Regulation (EU) 2023/1230, Article 51(2), repeals the Directive with effect from 20 January 2027, the date as corrected by corrigendum C1."},"transitional":[{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e12"]}],"verifiedOn":"2026-12-25"}}
```

## lk-d3a9c8b1-e5a1-4bd7-9c32-a9c7d1b20000

- inputSha256: `31cc9d0aed8dc362c2a0b2276c601cbc450e826ada5c5fc63a549eaa5d925a3d`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-dfc80625046962c41dee26b0 (context), eu-machinery-directive-2006-42/p-3a09de13039dee41d7ffe552 (cited), eu-machinery-directive-2006-42/p-d5f0a35611b6aad363fac146 (context), eu-machinery-directive-2006-42/p-0fdce880c5fcfa0a7dfd9682 (context), eu-machinery-directive-2006-42/p-bcaa06f19095a013db244e84 (cited), eu-machinery-directive-2006-42/p-cea84b88bd5c12f44172a338 (context), eu-machinery-regulation-2023-1230/p-58f086783b2cfe1429105f78 (context), eu-machinery-regulation-2023-1230/p-26ead602469a1923ba8f064a (cited), eu-machinery-regulation-2023-1230/p-bd60525390b43d8906f5cfe8 (cited), eu-machinery-regulation-2023-1230/p-ab77056e3d31317fb839b4f1 (context), eu-machinery-regulation-2023-1230/p-a06daab11490f2b92f419673 (cited), eu-machinery-regulation-2023-1230/p-675aef8eeba53e2d08597e00 (context), eu-machinery-regulation-2023-1230/p-909fa74a6da28427fa26b1fa (context), eu-machinery-regulation-2023-1230/p-d0ec898dd83f2c6b195b09ca (cited), eu-machinery-regulation-2023-1230/p-4d07a6a8c47cda6892dbfd0c (context), eu-machinery-regulation-2023-1230/p-addd611650199f295220ac63 (context), eu-machinery-regulation-2023-1230/p-47ed16b58016e1935d9aa305 (cited), eu-machinery-regulation-2023-1230/p-9ce3f2b0446b7c790d61ba52 (cited), eu-machinery-regulation-2023-1230/p-4ee2ce6c8a815d79ceafe967 (context), eu-machinery-regulation-2023-1230/p-db41a88cfdc049dcde96a703 (context), eu-machinery-regulation-2023-1230/p-134b4650c569fd5d76d35979 (cited), eu-machinery-directive-2006-42/p-c5d9aa3c950b8ca397067b2a (context), eu-machinery-directive-2006-42/p-1cca5de0d8dd87bf6fa9d5bb (cited), eu-machinery-directive-2006-42/p-bb8064710bb3c640aaf123ed (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d3a9c8b1-e5a1-4bd7-9c32-a9c7d1b20000","kind":"definition","title":"Directive 2006/42/EC applies to machinery and six other product categories (Article 1(1)) (applies until 19 January 2027)","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-3a09de13039dee41d7ffe552","quote":"Deze richtlijn is van toepassing op de volgende producten:"},{"id":"e2","sourceId":"eu-machinery-directive-2006-42","passageId":"p-3a09de13039dee41d7ffe552","quote":"machines;"},{"id":"e3","sourceId":"eu-machinery-directive-2006-42","passageId":"p-3a09de13039dee41d7ffe552","quote":"verwisselbare uitrustingsstukken;"},{"id":"e4","sourceId":"eu-machinery-directive-2006-42","passageId":"p-3a09de13039dee41d7ffe552","quote":"veiligheidscomponenten;"},{"id":"e5","sourceId":"eu-machinery-directive-2006-42","passageId":"p-3a09de13039dee41d7ffe552","quote":"hijs- en hefgereedschappen;"},{"id":"e6","sourceId":"eu-machinery-directive-2006-42","passageId":"p-3a09de13039dee41d7ffe552","quote":"kettingen, kabels en banden;"},{"id":"e7","sourceId":"eu-machinery-directive-2006-42","passageId":"p-3a09de13039dee41d7ffe552","quote":"verwijderbare mechanische overbrengingssystemen;"},{"id":"e8","sourceId":"eu-machinery-directive-2006-42","passageId":"p-3a09de13039dee41d7ffe552","quote":"niet voltooide machines."},{"id":"e9","sourceId":"eu-machinery-directive-2006-42","passageId":"p-3a09de13039dee41d7ffe552","quote":"Deze richtlijn is niet van toepassing op:"},{"id":"e10","sourceId":"eu-machinery-directive-2006-42","passageId":"p-bcaa06f19095a013db244e84","quote":"In deze richtlijn worden onder „machines” verstaan, de producten bedoeld in artikel 1, lid 1, punten a) tot en met f)."},{"id":"e11","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-26ead602469a1923ba8f064a","quote":"Richtlijn 2006/42/EG wordt met ingang van ►C1 20 januari 2027 ◄ ingetrokken."},{"id":"e12","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-bd60525390b43d8906f5cfe8","quote":"De lidstaten belemmeren niet dat producten die vóór ►C1 20 januari 2027 ◄ overeenkomstig Richtlijn 2006/42/EG in de handel zijn gebracht, op de markt worden aangeboden."},{"id":"e13","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a06daab11490f2b92f419673","quote":"Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ ."},{"id":"e14","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-d0ec898dd83f2c6b195b09ca","quote":"Deze verordening is van toepassing op machines en de volgende verwante producten:"},{"id":"e15","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-d0ec898dd83f2c6b195b09ca","quote":"Deze verordening is ook van toepassing op niet voltooide machines."},{"id":"e16","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-47ed16b58016e1935d9aa305","quote":"Artikel 1"},{"id":"e17","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-9ce3f2b0446b7c790d61ba52","quote":"Artikel 2"},{"id":"e18","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-26ead602469a1923ba8f064a","quote":"Verwijzingen naar de ingetrokken Richtlijn 2006/42/EG gelden als verwijzingen naar deze verordening en worden gelezen volgens de concordantietabel in bijlage XII."},{"id":"e19","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-134b4650c569fd5d76d35979","quote":"Rectificatie, PB L 169, 4.7.2023, blz. 35 ((EU) 2023/1230)"},{"id":"e20","sourceId":"eu-machinery-directive-2006-42","passageId":"p-1cca5de0d8dd87bf6fa9d5bb","quote":"Zij passen die bepalingen toe met ingang van 29 december 2009."}],"actor":{"text":"No addressee: Article 1(1) defines which products are covered.","evidenceIds":["e1"]},"action":{"text":"Directive 2006/42/EC applies to: (a) machinery; (b) interchangeable equipment; (c) safety components; (d) lifting accessories; (e) chains, ropes and webbing; (f) removable mechanical transmission devices; (g) partly completed machinery.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8"]},"conditions":[{"text":"In the Directive the word 'machinery' (machines) means the products in points (a) to (f); partly completed machinery (point (g)) is not included in that word (Article 2).","evidenceIds":["e10"]}],"exceptions":[{"text":"The Directive does not apply to the products listed in Article 1(2)(a) to (l). Only point (a), identical replacement safety components supplied by the original manufacturer, is stated in a separate record (lk-f8e71a9c-e5a1-4bd7-9c32-a9c7d1b20001); the others must be read in the text.","evidenceIds":["e9"]}],"timing":[{"text":"The Directive applies up to and including 19 January 2027. Regulation (EU) 2023/1230 repeals it with effect from 20 January 2027 (Article 51(2)) and applies in general from that day; some of its articles apply on other dates (Article 54).","evidenceIds":["e11","e13"]},{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e12"]},{"text":"From 20 January 2027 Article 2(1) of Regulation (EU) 2023/1230 sets the scope: machinery, the same five categories of other products, now called related products, and partly completed machinery.","evidenceIds":["e14","e15","e16","e17","e18"]}],"limitations":["The Directive is addressed to the Member States; the Belgian transposition is not archived and was not read, so the Belgian wording and applicability stay unknown. Product-design duties are not automatically employer inspection duties.","The definitions of the seven categories (Article 2) and the content of exclusions (b) to (l) are not stated here.","Source: archived Dutch consolidated text of Directive 2006/42/EC and archived Dutch text of Regulation (EU) 2023/1230 with corrigendum marker C1; amendments not in the archived copies stay unknown. Research proposition, not an executable compliance rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-12-29","evidenceIds":["e20"],"note":"Article 26(1): Member States apply the provisions that transpose the Directive from 29 December 2009. The quoted passages of the Directive are original text in the archived consolidation, not marked as amended. One entry in the list of exclusions (agricultural and forestry tractors) was amended later by Regulation (EU) No 167/2013; the record does not state that entry. The Belgian transposition is not archived, so its own start date is not verified."},"applicationUntil":{"status":"KNOWN","value":"2027-01-20","evidenceIds":["e11","e13","e19"],"note":"Exclusive: the last day is 19 January 2027. The date is the corrected one: the archived consolidation marks it C1, for the corrigendum in OJ L 169 of 4 July 2023, p. 35."},"verifiedOn":"2026-12-25"}}
```

## lk-d4c197ef-a8d1-42b7-9c3e-ace8f13b000a

- inputSha256: `97b7742917a4bd9acdba966ac82a59fc69318393532b87841e7c141068067eef`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-ade0229d07a57ae0aa090f7e (context), eu-machinery-directive-2006-42/p-43266a902fd890552970d989 (cited), eu-machinery-directive-2006-42/p-0e1800d9f796e8464e77d84d (context), eu-machinery-regulation-2023-1230/p-58f086783b2cfe1429105f78 (context), eu-machinery-regulation-2023-1230/p-26ead602469a1923ba8f064a (cited), eu-machinery-regulation-2023-1230/p-bd60525390b43d8906f5cfe8 (cited), eu-machinery-directive-2006-42/p-cf7e10c38af4cbed54665323 (context), eu-machinery-directive-2006-42/p-a0b6022b364b868c51102e32 (cited), eu-machinery-directive-2006-42/p-438178ace560d7657e1cf38e (context), eu-machinery-directive-2006-42/p-cea84b88bd5c12f44172a338 (context), eu-machinery-directive-2006-42/p-ce9350e7bf822f5194d77b1c (cited), eu-machinery-directive-2006-42/p-cb5f751fd6e265fcc1b69882 (context), eu-machinery-directive-2006-42/p-62d69c2fe0bee7b26a22ae0a (context), eu-machinery-directive-2006-42/p-b8f648b0edf8a653a62b4d25 (cited), eu-machinery-directive-2006-42/p-3b7f77a2ad009a379beb969b (context), eu-machinery-regulation-2023-1230/p-db41a88cfdc049dcde96a703 (context), eu-machinery-regulation-2023-1230/p-134b4650c569fd5d76d35979 (cited), eu-machinery-regulation-2023-1230/p-909fa74a6da28427fa26b1fa (context), eu-machinery-regulation-2023-1230/p-ab77056e3d31317fb839b4f1 (context), eu-machinery-regulation-2023-1230/p-a06daab11490f2b92f419673 (cited), eu-machinery-regulation-2023-1230/p-675aef8eeba53e2d08597e00 (context), eu-machinery-regulation-2023-1230/p-68775b255ea1d217be81a82a (context), eu-machinery-regulation-2023-1230/p-a4104fadc3a499dfbb656716 (cited), eu-machinery-regulation-2023-1230/p-ba72fc77938e68cf91a9bcc3 (context), eu-machinery-regulation-2023-1230/p-2447fa01fa269b432e343afd (context), eu-machinery-regulation-2023-1230/p-43e3ec30a5b3d1ae82176111 (cited), eu-machinery-regulation-2023-1230/p-c95e66708ef7f6d4b682fb15 (context), eu-machinery-directive-2006-42/p-c5d9aa3c950b8ca397067b2a (context), eu-machinery-directive-2006-42/p-1cca5de0d8dd87bf6fa9d5bb (cited), eu-machinery-directive-2006-42/p-bb8064710bb3c640aaf123ed (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d4c197ef-a8d1-42b7-9c3e-ace8f13b000a","kind":"obligation","title":"Until 19 January 2027: Machinery Directive 2006/42/EC, Annex I, point 1.5.1: machinery with an electricity supply must be designed, built and equipped so that all hazards of an electrical nature are or can be prevented","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-43266a902fd890552970d989","quote":"Wanneer de machine een stroomvoorziening heeft, moet zij zodanig zijn ontworpen, gebouwd en uitgerust dat alle gevaren in verband met elektriciteit worden of kunnen worden voorkomen."},{"id":"e2","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-26ead602469a1923ba8f064a","quote":"Richtlijn 2006/42/EG wordt met ingang van ►C1 20 januari 2027 ◄ ingetrokken."},{"id":"e3","sourceId":"eu-machinery-directive-2006-42","passageId":"p-a0b6022b364b868c51102e32","quote":"De fabrikant of diens gemachtigde moet, alvorens een machine in de handel te brengen en/of in bedrijf te stellen:"},{"id":"e4","sourceId":"eu-machinery-directive-2006-42","passageId":"p-a0b6022b364b868c51102e32","quote":"zich ervan vergewissen dat deze machine in overeenstemming is met de toepasselijke, in bijlage I vermelde essentiële gezondheids- en veiligheidseisen;"},{"id":"e5","sourceId":"eu-machinery-directive-2006-42","passageId":"p-ce9350e7bf822f5194d77b1c","quote":"„fabrikant”: elke natuurlijke persoon of rechtspersoon die een onder deze richtlijn vallende machine of niet voltooide machine ontwerpt en/of produceert, en die verantwoordelijk is voor de overeenstemming van deze machine of niet voltooide machine met deze richtlijn teneinde haar onder zijn eigen naam of merk of voor eigen gebruik in de handel te brengen of voor eigen gebruik. Bij gebreke van een fabrikant die aan deze definitie voldoet, wordt elke natuurlijke of rechtspersoon die een onder deze richtlijn vallende machine of niet voltooide machine in de handel brengt of in bedrijf stelt, als fabrikant beschouwd;"},{"id":"e6","sourceId":"eu-machinery-directive-2006-42","passageId":"p-b8f648b0edf8a653a62b4d25","quote":"De verplichtingen die zijn vervat in de essentiële veiligheids- en gezondheidseisen zijn alleen van toepassing indien het gevaar in kwestie bij de betrokken machine aanwezig is wanneer deze op de door de fabrikant of diens gemachtigde bedoelde wijze, dan wel in voorzienbare abnormale omstandigheden wordt gebruikt."},{"id":"e7","sourceId":"eu-machinery-directive-2006-42","passageId":"p-b8f648b0edf8a653a62b4d25","quote":"Gezien de stand van de techniek is het evenwel mogelijk dat de daarin gestelde doelen niet kunnen worden bereikt. In dat geval moeten die doelstellingen bij het ontwerp en de bouw van de machine zoveel mogelijk worden nagestreefd."},{"id":"e8","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-134b4650c569fd5d76d35979","quote":"Rectificatie, PB L 169, 4.7.2023, blz. 35 ((EU) 2023/1230)"},{"id":"e9","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a06daab11490f2b92f419673","quote":"Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ ."},{"id":"e10","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a4104fadc3a499dfbb656716","quote":"Wanneer fabrikanten een machine of verwant product in de handel brengen of in bedrijf stellen, waarborgen zij dat deze machine of dit verwante product overeenkomstig de essentiële gezondheids- en veiligheidseisen van bijlage III is ontworpen en gebouwd."},{"id":"e11","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-43e3ec30a5b3d1ae82176111","quote":"Indien machines of verwante producten een stroomvoorziening hebben, moeten zij zodanig zijn ontworpen, gebouwd en uitgerust dat alle gevaren in verband met elektriciteit worden of kunnen worden voorkomen."},{"id":"e12","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-bd60525390b43d8906f5cfe8","quote":"De lidstaten belemmeren niet dat producten die vóór ►C1 20 januari 2027 ◄ overeenkomstig Richtlijn 2006/42/EG in de handel zijn gebracht, op de markt worden aangeboden."},{"id":"e13","sourceId":"eu-machinery-directive-2006-42","passageId":"p-1cca5de0d8dd87bf6fa9d5bb","quote":"Zij passen die bepalingen toe met ingang van 29 december 2009."}],"actor":{"text":"Manufacturer of the machinery or its authorised representative (Article 5(1)(a)); failing a manufacturer within Article 2(i), whoever places the machinery on the market or puts it into service.","evidenceIds":["e3","e4","e5"]},"action":{"text":"Until 19 January 2027, where machinery has an electricity supply, it must be designed, built and equipped so that all hazards of an electrical nature are or can be prevented.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The hazard concerned exists for the machinery when it is used as intended by the manufacturer or authorised representative, or in foreseeable abnormal situations (Annex I, general principle 2).","evidenceIds":["e6"]},{"text":"If the state of the art does not allow the objective to be reached, the machinery must be designed and built to approach it as far as possible (Annex I, general principle 3).","evidenceIds":["e7"]}],"timing":[{"text":"Last day: 19 January 2027. Regulation (EU) 2023/1230 repeals the Directive with effect from 20 January 2027 (Article 51(2); date as corrected by corrigendum C1, OJ L 169, 4.7.2023, p. 35).","evidenceIds":["e2","e8"]},{"text":"From 20 January 2027, the general application date of the Regulation (Article 54), the successor rule is Article 10(1) with Annex III, point 1.5.1, of the Regulation: the same requirement.","evidenceIds":["e9","e10","e11"]},{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e12"]}],"limitations":["The Directive is addressed to the Member States (Article 29); the Belgian transposition is not archived and was not read, so the Belgian wording is unknown. A duty of the manufacturer is not by itself an inspection duty of an employer.","The second paragraph of point 1.5.1, on the safety objectives of the low-voltage directive, is not stated here.","Source: archived Dutch consolidated texts of Directive 2006/42/EC (30 May 2026) and Regulation (EU) 2023/1230 (27 July 2026); later amendments are unknown. The archive labels Annex I passages \"Art. 29\" and Annex III passages \"Art. 6\" by inheritance; the actual place is the annex. Research proposition, not an executable compliance rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-12-29","evidenceIds":["e13"],"note":"Article 26(1) of the Directive: the Member States apply the national provisions that transpose it from 29 December 2009. The archived consolidation shows the quoted rule as original text (▼B), not as a later amendment. The Belgian transposition is not archived, so its own start date is unverified."},"applicationUntil":{"status":"KNOWN","value":"2027-01-20","evidenceIds":["e2","e8"],"note":"Exclusive; the last day is 19 January 2027. Regulation (EU) 2023/1230, Article 51(2), repeals the Directive with effect from 20 January 2027, the date as corrected by corrigendum C1."},"transitional":[{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e12"]}],"verifiedOn":"2026-12-25"}}
```

## lk-d72b6c09-a16b-46c8-8d3f-7c9e24b1000a

- inputSha256: `85971f8928d7140bc157cf87a0e0c7d45a1240cf4c2e5dfe2f385dc521dbb26d`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-0e1800d9f796e8464e77d84d (context), eu-machinery-directive-2006-42/p-06b60c2787da4c26788d3313 (cited), eu-machinery-directive-2006-42/p-83e0879684a386f15cd6a26a (context), eu-machinery-directive-2006-42/p-cf7e10c38af4cbed54665323 (context), eu-machinery-directive-2006-42/p-a0b6022b364b868c51102e32 (cited), eu-machinery-directive-2006-42/p-438178ace560d7657e1cf38e (context), eu-machinery-directive-2006-42/p-62d69c2fe0bee7b26a22ae0a (context), eu-machinery-directive-2006-42/p-b8f648b0edf8a653a62b4d25 (cited), eu-machinery-directive-2006-42/p-3b7f77a2ad009a379beb969b (context), eu-machinery-regulation-2023-1230/p-58f086783b2cfe1429105f78 (context), eu-machinery-regulation-2023-1230/p-26ead602469a1923ba8f064a (cited), eu-machinery-regulation-2023-1230/p-bd60525390b43d8906f5cfe8 (cited), eu-machinery-regulation-2023-1230/p-ab77056e3d31317fb839b4f1 (context), eu-machinery-regulation-2023-1230/p-a06daab11490f2b92f419673 (cited), eu-machinery-regulation-2023-1230/p-675aef8eeba53e2d08597e00 (context), eu-machinery-regulation-2023-1230/p-92a77505c3bca1aef3ad2568 (context), eu-machinery-regulation-2023-1230/p-946f9927cb84d95cde968eca (cited), eu-machinery-regulation-2023-1230/p-35b3a89282b7c75593232f15 (context), eu-machinery-regulation-2023-1230/p-68775b255ea1d217be81a82a (context), eu-machinery-regulation-2023-1230/p-a4104fadc3a499dfbb656716 (cited), eu-machinery-regulation-2023-1230/p-ba72fc77938e68cf91a9bcc3 (context), eu-machinery-regulation-2023-1230/p-db41a88cfdc049dcde96a703 (context), eu-machinery-regulation-2023-1230/p-134b4650c569fd5d76d35979 (cited), eu-machinery-regulation-2023-1230/p-909fa74a6da28427fa26b1fa (context), eu-machinery-directive-2006-42/p-c5d9aa3c950b8ca397067b2a (context), eu-machinery-directive-2006-42/p-1cca5de0d8dd87bf6fa9d5bb (cited), eu-machinery-directive-2006-42/p-bb8064710bb3c640aaf123ed (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d72b6c09-a16b-46c8-8d3f-7c9e24b1000a","kind":"obligation","title":"Machinery Directive 2006/42 Annex I point 1.6.1: adjustment and maintenance points must lie outside danger zones and the work must be possible at standstill (applies until 19 January 2027)","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-06b60c2787da4c26788d3313","quote":"De afstel- en onderhoudspunten moeten zich buiten de gevarenzones bevinden."},{"id":"e2","sourceId":"eu-machinery-directive-2006-42","passageId":"p-06b60c2787da4c26788d3313","quote":"Afstelling, onderhoud, reparatie en reiniging moeten kunnen plaatsvinden als de machine tot stilstand is gekomen."},{"id":"e3","sourceId":"eu-machinery-directive-2006-42","passageId":"p-06b60c2787da4c26788d3313","quote":"Indien aan één of meer van bovenstaande voorwaarden om technische redenen niet kan worden voldaan, moeten maatregelen worden genomen om te waarborgen dat deze verrichtingen veilig kunnen worden uitgevoerd (zie punt 1.2.5)."},{"id":"e4","sourceId":"eu-machinery-directive-2006-42","passageId":"p-a0b6022b364b868c51102e32","quote":"De fabrikant of diens gemachtigde moet, alvorens een machine in de handel te brengen en/of in bedrijf te stellen:\na)\nzich ervan vergewissen dat deze machine in overeenstemming is met de toepasselijke, in bijlage I vermelde essentiële gezondheids- en veiligheidseisen;"},{"id":"e5","sourceId":"eu-machinery-directive-2006-42","passageId":"p-b8f648b0edf8a653a62b4d25","quote":"De verplichtingen die zijn vervat in de essentiële veiligheids- en gezondheidseisen zijn alleen van toepassing indien het gevaar in kwestie bij de betrokken machine aanwezig is wanneer deze op de door de fabrikant of diens gemachtigde bedoelde wijze, dan wel in voorzienbare abnormale omstandigheden wordt gebruikt."},{"id":"e6","sourceId":"eu-machinery-directive-2006-42","passageId":"p-b8f648b0edf8a653a62b4d25","quote":"Gezien de stand van de techniek is het evenwel mogelijk dat de daarin gestelde doelen niet kunnen worden bereikt. In dat geval moeten die doelstellingen bij het ontwerp en de bouw van de machine zoveel mogelijk worden nagestreefd."},{"id":"e7","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-26ead602469a1923ba8f064a","quote":"Richtlijn 2006/42/EG wordt met ingang van ►C1 20 januari 2027 ◄ ingetrokken."},{"id":"e8","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a06daab11490f2b92f419673","quote":"Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ ."},{"id":"e9","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-bd60525390b43d8906f5cfe8","quote":"De lidstaten belemmeren niet dat producten die vóór ►C1 20 januari 2027 ◄ overeenkomstig Richtlijn 2006/42/EG in de handel zijn gebracht, op de markt worden aangeboden."},{"id":"e10","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-946f9927cb84d95cde968eca","quote":"De afstel- en onderhoudspunten moeten zich buiten de gevarenzones bevinden. Machines en verwante producten moeten kunnen worden afgesteld, onderhouden, gerepareerd en gereinigd en moeten een onderhoudsbeurt kunnen krijgen wanneer zij tot stilstand zijn gekomen."},{"id":"e11","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-946f9927cb84d95cde968eca","quote":"Indien om technische redenen niet aan een of meer van de bovenstaande voorwaarden kan worden voldaan, moeten maatregelen worden genomen om ervoor te zorgen dat deze verrichtingen veilig kunnen worden uitgevoerd (zie punt 1.2.5)."},{"id":"e12","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a4104fadc3a499dfbb656716","quote":"Wanneer fabrikanten een machine of verwant product in de handel brengen of in bedrijf stellen, waarborgen zij dat deze machine of dit verwante product overeenkomstig de essentiële gezondheids- en veiligheidseisen van bijlage III is ontworpen en gebouwd."},{"id":"e13","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-134b4650c569fd5d76d35979","quote":"Rectificatie, PB L 169, 4.7.2023, blz. 35 ((EU) 2023/1230)"},{"id":"e14","sourceId":"eu-machinery-directive-2006-42","passageId":"p-1cca5de0d8dd87bf6fa9d5bb","quote":"Zij passen die bepalingen toe met ingang van 29 december 2009."}],"actor":{"text":"Manufacturer or authorised representative of the machinery","evidenceIds":["e4"]},"action":{"text":"Must locate adjustment and maintenance points outside the danger zones. It must be possible to adjust, maintain, repair and clean the machinery while it is at a standstill.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The hazard concerned exists for the machinery when it is used as intended by the manufacturer or authorised representative, or in foreseeable abnormal situations (Annex I, general principle 2).","evidenceIds":["e5"]},{"text":"If the state of the art does not allow the objective to be reached, the machinery must be designed and built to approach it as far as possible (Annex I, general principle 3).","evidenceIds":["e6"]}],"exceptions":[{"text":"If one or more of these conditions cannot be met for technical reasons, measures must be taken to ensure that the work can be carried out safely (see point 1.2.5).","evidenceIds":["e3"]}],"timing":[{"text":"The Directive applies up to and including 19 January 2027. Regulation (EU) 2023/1230 repeals it with effect from 20 January 2027 (Article 51(2)) and applies in general from that day; some of its articles apply on other dates (Article 54).","evidenceIds":["e7","e8"]},{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e9"]},{"text":"From 20 January 2027 the corresponding requirement is point 1.6.1 of Annex III to Regulation (EU) 2023/1230, which the manufacturer must meet under Article 10(1). Its text on the location of the points, work at standstill and the technical exception is the same in substance.","evidenceIds":["e10","e11","e12"]}],"limitations":["Read in the archived Dutch consolidations of Directive 2006/42/EC and Regulation (EU) 2023/1230. Missing source: the Belgian transposition of the Directive is not archived and was not read, so the Belgian rule itself is UNKNOWN. The Directive is addressed to the Member States (Art. 29).","The archive labels Annex I passages \"Art. 29\" by inheritance; the actual place is Annex I.","A product-design duty; it is not by itself an employer inspection duty. Research proposition, not validated; empty arrays do not establish absence of other conditions or exceptions.","The rules of point 1.6.1 on diagnostic fault-finding equipment and on frequently changed parts of automated machinery are not stated here.","The correlation table in Annex XII to Regulation (EU) 2023/1230 names only points 1.1.2 to 1.1.8 of chapter 1 of Annex I. The successor point given here therefore rests on a comparison of the two archived texts, which use the same point number."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-12-29","evidenceIds":["e14"],"note":"Article 26(1): Member States apply the provisions that transpose the Directive from 29 December 2009. The quoted passages of the Directive are original text in the archived consolidation, not marked as amended. The Belgian transposition is not archived, so its own start date is not verified."},"applicationUntil":{"status":"KNOWN","value":"2027-01-20","evidenceIds":["e7","e8","e13"],"note":"Exclusive: the last day is 19 January 2027. The date is the corrected one: the archived consolidation marks it C1, for the corrigendum in OJ L 169 of 4 July 2023, p. 35."},"verifiedOn":"2026-12-25"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### eu-machinery-directive-2006-42 p-bcaa06f19095a013db244e84 (cited by lk-b9e71d3a-e5a1-4bd7-9c32-a9c7d1b20003, lk-d3a9c8b1-e5a1-4bd7-9c32-a9c7d1b20000)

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

### eu-machinery-directive-2006-42 p-cea84b88bd5c12f44172a338 (cited by lk-b9e71d3a-e5a1-4bd7-9c32-a9c7d1b20003, lk-c18b7e32-73d2-48b6-9fa1-fc7ab2e1000a, lk-c6e71a24-0c9d-4ad2-91b5-ade8b4e1000e, lk-d1c7a8e3-a6c2-48f1-9bd3-d1e7a3b20007, lk-d3a9c8b1-e5a1-4bd7-9c32-a9c7d1b20000, lk-d4c197ef-a8d1-42b7-9c3e-ace8f13b000a)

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

### eu-machinery-directive-2006-42 p-ce9350e7bf822f5194d77b1c (cited by lk-b9e71d3a-e5a1-4bd7-9c32-a9c7d1b20003, lk-c18b7e32-73d2-48b6-9fa1-fc7ab2e1000a, lk-c6e71a24-0c9d-4ad2-91b5-ade8b4e1000e, lk-d1c7a8e3-a6c2-48f1-9bd3-d1e7a3b20007, lk-d4c197ef-a8d1-42b7-9c3e-ace8f13b000a)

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

### eu-machinery-regulation-2023-1230 p-58f086783b2cfe1429105f78 (context by lk-b9e71d3a-e5a1-4bd7-9c32-a9c7d1b20003, lk-bc1a73e9-e5a1-4bd7-9c32-a9c7d1b2000a, lk-c18b7e32-73d2-48b6-9fa1-fc7ab2e1000a, lk-c4a1f8d7-e5a1-4bd7-9c32-a9c7d1b20004, lk-c6e71a24-0c9d-4ad2-91b5-ade8b4e1000e, lk-c78e0d19-e16a-4db8-9ac3-d0a3b7c1000b, lk-d1c7a8e3-a6c2-48f1-9bd3-d1e7a3b20007, lk-d3a9c8b1-e5a1-4bd7-9c32-a9c7d1b20000, lk-d4c197ef-a8d1-42b7-9c3e-ace8f13b000a, lk-d72b6c09-a16b-46c8-8d3f-7c9e24b1000a)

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

### eu-machinery-regulation-2023-1230 p-26ead602469a1923ba8f064a (cited by lk-b9e71d3a-e5a1-4bd7-9c32-a9c7d1b20003, lk-bc1a73e9-e5a1-4bd7-9c32-a9c7d1b2000a, lk-c18b7e32-73d2-48b6-9fa1-fc7ab2e1000a, lk-c4a1f8d7-e5a1-4bd7-9c32-a9c7d1b20004, lk-c6e71a24-0c9d-4ad2-91b5-ade8b4e1000e, lk-c78e0d19-e16a-4db8-9ac3-d0a3b7c1000b, lk-d1c7a8e3-a6c2-48f1-9bd3-d1e7a3b20007, lk-d3a9c8b1-e5a1-4bd7-9c32-a9c7d1b20000, lk-d4c197ef-a8d1-42b7-9c3e-ace8f13b000a, lk-d72b6c09-a16b-46c8-8d3f-7c9e24b1000a)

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

### eu-machinery-regulation-2023-1230 p-bd60525390b43d8906f5cfe8 (cited by lk-b9e71d3a-e5a1-4bd7-9c32-a9c7d1b20003, lk-bc1a73e9-e5a1-4bd7-9c32-a9c7d1b2000a, lk-c18b7e32-73d2-48b6-9fa1-fc7ab2e1000a, lk-c4a1f8d7-e5a1-4bd7-9c32-a9c7d1b20004, lk-c6e71a24-0c9d-4ad2-91b5-ade8b4e1000e, lk-c78e0d19-e16a-4db8-9ac3-d0a3b7c1000b, lk-d1c7a8e3-a6c2-48f1-9bd3-d1e7a3b20007, lk-d3a9c8b1-e5a1-4bd7-9c32-a9c7d1b20000, lk-d4c197ef-a8d1-42b7-9c3e-ace8f13b000a, lk-d72b6c09-a16b-46c8-8d3f-7c9e24b1000a)

```text
Artikel 52
Overgangsbepalingen
1.
De lidstaten belemmeren niet dat producten die vóór ►C1 20 januari 2027 ◄ overeenkomstig Richtlijn 2006/42/EG in de handel zijn gebracht, op de markt worden aangeboden. Hoofdstuk VI van deze verordening is echter met ingang van ►C1 19 juli 2023 ◄ in plaats van artikel 11 van Richtlijn 2006/42/EG van overeenkomstige toepassing op dergelijke producten, met inbegrip van producten waarvoor al een procedure overeenkomstig dat artikel is ingeleid.
2.
Certificaten van EG-typeonderzoek en goedkeuringsbesluiten die overeenkomstig artikel 12 van Richtlijn 2006/42/EG zijn afgegeven, blijven geldig totdat zij verstrijken.
```

### eu-machinery-regulation-2023-1230 p-ab77056e3d31317fb839b4f1 (context by lk-b9e71d3a-e5a1-4bd7-9c32-a9c7d1b20003, lk-bc1a73e9-e5a1-4bd7-9c32-a9c7d1b2000a, lk-c18b7e32-73d2-48b6-9fa1-fc7ab2e1000a, lk-c4a1f8d7-e5a1-4bd7-9c32-a9c7d1b20004, lk-c6e71a24-0c9d-4ad2-91b5-ade8b4e1000e, lk-c78e0d19-e16a-4db8-9ac3-d0a3b7c1000b, lk-d1c7a8e3-a6c2-48f1-9bd3-d1e7a3b20007, lk-d3a9c8b1-e5a1-4bd7-9c32-a9c7d1b20000, lk-d4c197ef-a8d1-42b7-9c3e-ace8f13b000a, lk-d72b6c09-a16b-46c8-8d3f-7c9e24b1000a)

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

### eu-machinery-regulation-2023-1230 p-a06daab11490f2b92f419673 (cited by lk-b9e71d3a-e5a1-4bd7-9c32-a9c7d1b20003, lk-bc1a73e9-e5a1-4bd7-9c32-a9c7d1b2000a, lk-c18b7e32-73d2-48b6-9fa1-fc7ab2e1000a, lk-c4a1f8d7-e5a1-4bd7-9c32-a9c7d1b20004, lk-c6e71a24-0c9d-4ad2-91b5-ade8b4e1000e, lk-c78e0d19-e16a-4db8-9ac3-d0a3b7c1000b, lk-d1c7a8e3-a6c2-48f1-9bd3-d1e7a3b20007, lk-d3a9c8b1-e5a1-4bd7-9c32-a9c7d1b20000, lk-d4c197ef-a8d1-42b7-9c3e-ace8f13b000a, lk-d72b6c09-a16b-46c8-8d3f-7c9e24b1000a)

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

### eu-machinery-regulation-2023-1230 p-675aef8eeba53e2d08597e00 (context by lk-b9e71d3a-e5a1-4bd7-9c32-a9c7d1b20003, lk-bc1a73e9-e5a1-4bd7-9c32-a9c7d1b2000a, lk-c18b7e32-73d2-48b6-9fa1-fc7ab2e1000a, lk-c4a1f8d7-e5a1-4bd7-9c32-a9c7d1b20004, lk-c6e71a24-0c9d-4ad2-91b5-ade8b4e1000e, lk-c78e0d19-e16a-4db8-9ac3-d0a3b7c1000b, lk-d1c7a8e3-a6c2-48f1-9bd3-d1e7a3b20007, lk-d3a9c8b1-e5a1-4bd7-9c32-a9c7d1b20000, lk-d4c197ef-a8d1-42b7-9c3e-ace8f13b000a, lk-d72b6c09-a16b-46c8-8d3f-7c9e24b1000a)

```text
artikel 50, lid 1, met ingang van ►C1 20 oktober 2026 ◄ ;
c)
```

### eu-machinery-regulation-2023-1230 p-db41a88cfdc049dcde96a703 (context by lk-b9e71d3a-e5a1-4bd7-9c32-a9c7d1b20003, lk-bc1a73e9-e5a1-4bd7-9c32-a9c7d1b2000a, lk-c18b7e32-73d2-48b6-9fa1-fc7ab2e1000a, lk-c4a1f8d7-e5a1-4bd7-9c32-a9c7d1b20004, lk-c6e71a24-0c9d-4ad2-91b5-ade8b4e1000e, lk-c78e0d19-e16a-4db8-9ac3-d0a3b7c1000b, lk-d1c7a8e3-a6c2-48f1-9bd3-d1e7a3b20007, lk-d3a9c8b1-e5a1-4bd7-9c32-a9c7d1b20000, lk-d4c197ef-a8d1-42b7-9c3e-ace8f13b000a, lk-d72b6c09-a16b-46c8-8d3f-7c9e24b1000a)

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

### eu-machinery-regulation-2023-1230 p-134b4650c569fd5d76d35979 (cited by lk-b9e71d3a-e5a1-4bd7-9c32-a9c7d1b20003, lk-bc1a73e9-e5a1-4bd7-9c32-a9c7d1b2000a, lk-c18b7e32-73d2-48b6-9fa1-fc7ab2e1000a, lk-c4a1f8d7-e5a1-4bd7-9c32-a9c7d1b20004, lk-c6e71a24-0c9d-4ad2-91b5-ade8b4e1000e, lk-c78e0d19-e16a-4db8-9ac3-d0a3b7c1000b, lk-d1c7a8e3-a6c2-48f1-9bd3-d1e7a3b20007, lk-d3a9c8b1-e5a1-4bd7-9c32-a9c7d1b20000, lk-d4c197ef-a8d1-42b7-9c3e-ace8f13b000a, lk-d72b6c09-a16b-46c8-8d3f-7c9e24b1000a)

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

### eu-machinery-regulation-2023-1230 p-909fa74a6da28427fa26b1fa (context by lk-b9e71d3a-e5a1-4bd7-9c32-a9c7d1b20003, lk-bc1a73e9-e5a1-4bd7-9c32-a9c7d1b2000a, lk-c18b7e32-73d2-48b6-9fa1-fc7ab2e1000a, lk-c4a1f8d7-e5a1-4bd7-9c32-a9c7d1b20004, lk-c6e71a24-0c9d-4ad2-91b5-ade8b4e1000e, lk-c78e0d19-e16a-4db8-9ac3-d0a3b7c1000b, lk-d1c7a8e3-a6c2-48f1-9bd3-d1e7a3b20007, lk-d3a9c8b1-e5a1-4bd7-9c32-a9c7d1b20000, lk-d4c197ef-a8d1-42b7-9c3e-ace8f13b000a, lk-d72b6c09-a16b-46c8-8d3f-7c9e24b1000a)

```text
Artikel 1
Onderwerp
In deze verordening worden gezondheids- en veiligheidseisen vastgesteld voor het ontwerp en de bouw van machines, verwante producten en niet voltooide machines opdat deze op de markt kunnen worden aangeboden en in bedrijf kunnen worden gesteld, terwijl tegelijkertijd een hoog niveau van bescherming van de gezondheid en veiligheid van personen, met name consumenten en professionele gebruikers, en indien passend huisdieren en eigendommen, alsook in voorkomend geval van het milieu wordt gewaarborgd. In deze verordening worden ook voorschriften vastgesteld voor het vrije verkeer van producten die binnen het toepassingsgebied van deze verordening vallen, in de Unie.
```

### eu-machinery-regulation-2023-1230 p-cd26c88d3198e2525e3940de (context by lk-b9e71d3a-e5a1-4bd7-9c32-a9c7d1b20003)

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

### eu-machinery-regulation-2023-1230 p-a4925c4bee0b782875a8f1d3 (cited by lk-b9e71d3a-e5a1-4bd7-9c32-a9c7d1b20003)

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

### eu-machinery-regulation-2023-1230 p-c3df66fcf0df5610ae4acf6b (context by lk-b9e71d3a-e5a1-4bd7-9c32-a9c7d1b20003)

```text
“inbedrijfstelling”: eerste gebruik in de Unie van machines of verwante producten overeenkomstig het gebruiksdoel;
14)
“essentiële gezondheids- en veiligheidseisen”: de in bijlage III opgenomen bindende bepalingen betreffende het ontwerp en de bouw van producten die binnen het toepassingsgebied van deze verordening vallen, om te zorgen voor een hoog beschermingsniveau van de gezondheid en de veiligheid van personen en, in voorkomend geval, huisdieren en eigendommen en, indien van toepassing, van het milieu;
15)
“harmonisatiewetgeving van de Unie”: alle wetgeving van de Unie die de voorwaarden voor het verhandelen van producten harmoniseert;
16)
“substantiële wijziging”: niet door de fabrikant voorziene of geplande wijziging van een machine of verwant product met fysieke of digitale middelen nadat die machine of dat verwante product in de handel is gebracht of in bedrijf is gesteld, die gevolgen heeft voor de veiligheid van die machine of dat verwante product, door een nieuw gevaar te creëren of een bestaand risico te vergroten, zodat het volgende vereist is:
a)
de toevoeging van afschermingen of beveiligingsinrichtingen aan die machine of dat verwante product waarvan de realisatie een wijziging vereist van het bestaande veiligheidscontrolesysteem, of
b)
de vaststelling van aanvullende beschermingsmaatregelen om de stabiliteit of de mechanische sterkte van de machine of dat verwante product te waarborgen;
17)
“gebruiksaanwijzing”: door de fabrikant bij het in de handel brengen of in bedrijf stellen van de machine of het verwante product verstrekte informatie om de gebruiker van de machine of het verwante product op de hoogte te brengen van het beoogde en juiste gebruik van die machine of dat verwante product, alsook informatie over bij het gebruik of de installatie van de machine of het verwante product te nemen voorzorgsmaatregelen, met inbegrip van informatie over de veiligheidsaspecten en over de wijze waarop ervoor moet worden gezorgd dat die machine of dat verwante product veilig blijft en gedurende zijn hele levensduur berekend blijft op zijn taak;
18)
“fabrikant”: elke natuurlijke of rechtspersoon die:
a)
producten die binnen het toepassingsgebied van deze verordening vallen, vervaardigt of deze producten laat ontwerpen of vervaardigen, en die die producten onder zijn of haar eigen naam of merk in de handel brengt; of
b)
producten die binnen het toepassingsgebied van deze verordening vallen, voor eigen gebruik vervaardigt en in bedrijf stelt;
19)
```

### eu-machinery-directive-2006-42 p-c5d9aa3c950b8ca397067b2a (context by lk-b9e71d3a-e5a1-4bd7-9c32-a9c7d1b20003, lk-bc1a73e9-e5a1-4bd7-9c32-a9c7d1b2000a, lk-c18b7e32-73d2-48b6-9fa1-fc7ab2e1000a, lk-c4a1f8d7-e5a1-4bd7-9c32-a9c7d1b20004, lk-c6e71a24-0c9d-4ad2-91b5-ade8b4e1000e, lk-c78e0d19-e16a-4db8-9ac3-d0a3b7c1000b, lk-d1c7a8e3-a6c2-48f1-9bd3-d1e7a3b20007, lk-d3a9c8b1-e5a1-4bd7-9c32-a9c7d1b20000, lk-d4c197ef-a8d1-42b7-9c3e-ace8f13b000a, lk-d72b6c09-a16b-46c8-8d3f-7c9e24b1000a)

```text
Artikel 25
Intrekking
▼C1
Richtlijn 98/37/EG wordt ingetrokken met ingang van 29 december 2009.
▼B
Verwijzingen naar de ingetrokken richtlijn gelden als verwijzingen naar deze richtlijn en worden gelezen volgens de concordantietabel in bijlage XII.
```

### eu-machinery-directive-2006-42 p-1cca5de0d8dd87bf6fa9d5bb (cited by lk-b9e71d3a-e5a1-4bd7-9c32-a9c7d1b20003, lk-bc1a73e9-e5a1-4bd7-9c32-a9c7d1b2000a, lk-c18b7e32-73d2-48b6-9fa1-fc7ab2e1000a, lk-c4a1f8d7-e5a1-4bd7-9c32-a9c7d1b20004, lk-c6e71a24-0c9d-4ad2-91b5-ade8b4e1000e, lk-c78e0d19-e16a-4db8-9ac3-d0a3b7c1000b, lk-d1c7a8e3-a6c2-48f1-9bd3-d1e7a3b20007, lk-d3a9c8b1-e5a1-4bd7-9c32-a9c7d1b20000, lk-d4c197ef-a8d1-42b7-9c3e-ace8f13b000a, lk-d72b6c09-a16b-46c8-8d3f-7c9e24b1000a)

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

### eu-machinery-directive-2006-42 p-bb8064710bb3c640aaf123ed (context by lk-b9e71d3a-e5a1-4bd7-9c32-a9c7d1b20003, lk-bc1a73e9-e5a1-4bd7-9c32-a9c7d1b2000a, lk-c18b7e32-73d2-48b6-9fa1-fc7ab2e1000a, lk-c4a1f8d7-e5a1-4bd7-9c32-a9c7d1b20004, lk-c6e71a24-0c9d-4ad2-91b5-ade8b4e1000e, lk-c78e0d19-e16a-4db8-9ac3-d0a3b7c1000b, lk-d1c7a8e3-a6c2-48f1-9bd3-d1e7a3b20007, lk-d3a9c8b1-e5a1-4bd7-9c32-a9c7d1b20000, lk-d4c197ef-a8d1-42b7-9c3e-ace8f13b000a, lk-d72b6c09-a16b-46c8-8d3f-7c9e24b1000a)

```text
Artikel 27
Uitzondering
De lidstaten kunnen tot 29 juni 2011 het op de markt brengen en in bedrijf stellen toestaan van draagbare bevestigingswerktuigen met explosieve lading en andere slagwerktuigen die in overeenstemming zijn met de op de datum van aanneming van deze richtlijn vigerende nationale voorschriften.
```

### eu-machinery-directive-2006-42 p-b8f648b0edf8a653a62b4d25 (cited by lk-bc1a73e9-e5a1-4bd7-9c32-a9c7d1b2000a, lk-c18b7e32-73d2-48b6-9fa1-fc7ab2e1000a, lk-c6e71a24-0c9d-4ad2-91b5-ade8b4e1000e, lk-c78e0d19-e16a-4db8-9ac3-d0a3b7c1000b, lk-d1c7a8e3-a6c2-48f1-9bd3-d1e7a3b20007, lk-d4c197ef-a8d1-42b7-9c3e-ace8f13b000a, lk-d72b6c09-a16b-46c8-8d3f-7c9e24b1000a)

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

### eu-machinery-directive-2006-42 p-3b7f77a2ad009a379beb969b (cited by lk-bc1a73e9-e5a1-4bd7-9c32-a9c7d1b2000a, lk-c18b7e32-73d2-48b6-9fa1-fc7ab2e1000a, lk-c6e71a24-0c9d-4ad2-91b5-ade8b4e1000e, lk-c78e0d19-e16a-4db8-9ac3-d0a3b7c1000b, lk-d1c7a8e3-a6c2-48f1-9bd3-d1e7a3b20007, lk-d4c197ef-a8d1-42b7-9c3e-ace8f13b000a, lk-d72b6c09-a16b-46c8-8d3f-7c9e24b1000a)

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

### eu-machinery-directive-2006-42 p-518fcac5968479a321e51743 (context by lk-bc1a73e9-e5a1-4bd7-9c32-a9c7d1b2000a)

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

### eu-machinery-directive-2006-42 p-cf7e10c38af4cbed54665323 (context by lk-bc1a73e9-e5a1-4bd7-9c32-a9c7d1b2000a, lk-c18b7e32-73d2-48b6-9fa1-fc7ab2e1000a, lk-c6e71a24-0c9d-4ad2-91b5-ade8b4e1000e, lk-c78e0d19-e16a-4db8-9ac3-d0a3b7c1000b, lk-d1c7a8e3-a6c2-48f1-9bd3-d1e7a3b20007, lk-d4c197ef-a8d1-42b7-9c3e-ace8f13b000a, lk-d72b6c09-a16b-46c8-8d3f-7c9e24b1000a)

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

### eu-machinery-directive-2006-42 p-a0b6022b364b868c51102e32 (cited by lk-bc1a73e9-e5a1-4bd7-9c32-a9c7d1b2000a, lk-c18b7e32-73d2-48b6-9fa1-fc7ab2e1000a, lk-c4a1f8d7-e5a1-4bd7-9c32-a9c7d1b20004, lk-c6e71a24-0c9d-4ad2-91b5-ade8b4e1000e, lk-c78e0d19-e16a-4db8-9ac3-d0a3b7c1000b, lk-d1c7a8e3-a6c2-48f1-9bd3-d1e7a3b20007, lk-d4c197ef-a8d1-42b7-9c3e-ace8f13b000a, lk-d72b6c09-a16b-46c8-8d3f-7c9e24b1000a)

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

### eu-machinery-directive-2006-42 p-438178ace560d7657e1cf38e (cited by lk-bc1a73e9-e5a1-4bd7-9c32-a9c7d1b2000a, lk-c18b7e32-73d2-48b6-9fa1-fc7ab2e1000a, lk-c4a1f8d7-e5a1-4bd7-9c32-a9c7d1b20004, lk-c6e71a24-0c9d-4ad2-91b5-ade8b4e1000e, lk-c78e0d19-e16a-4db8-9ac3-d0a3b7c1000b, lk-d1c7a8e3-a6c2-48f1-9bd3-d1e7a3b20007, lk-d4c197ef-a8d1-42b7-9c3e-ace8f13b000a, lk-d72b6c09-a16b-46c8-8d3f-7c9e24b1000a)

```text
4.
Wanneer de machines ook vallen onder andere richtlijnen, die betrekking hebben op andere aspecten en voorzien in het aanbrengen van de CE-markering, wordt door deze markering aangegeven dat de machines ook aan die andere richtlijnen voldoen.
Wanneer de fabrikant of diens gemachtigde op grond van een of meer van die richtlijnen echter gedurende een overgangsperiode de toe te passen regeling kan kiezen, wordt door de CE-markering uitsluitend aangegeven dat de machine in overeenstemming is met de bepalingen van de door de fabrikant of diens gemachtigde toegepaste richtlijnen. De verwijzingen naar de toegepaste richtlijnen, zoals in het Publicatieblad van de Europese Unie bekendgemaakt, moeten in de EG-verklaring van overeenstemming worden vermeld.
```

### eu-machinery-regulation-2023-1230 p-6d8be7600869dad41c8bf733 (context by lk-bc1a73e9-e5a1-4bd7-9c32-a9c7d1b2000a)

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

### eu-machinery-regulation-2023-1230 p-881ea47ad6e5f0df438c12d7 (cited by lk-bc1a73e9-e5a1-4bd7-9c32-a9c7d1b2000a)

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

### eu-machinery-regulation-2023-1230 p-d6a1a4ba6c326a940f10c3fb (context by lk-bc1a73e9-e5a1-4bd7-9c32-a9c7d1b2000a)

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

### eu-machinery-regulation-2023-1230 p-9e61f23d94219650c0ef201f (context by lk-bc1a73e9-e5a1-4bd7-9c32-a9c7d1b2000a)

```text
Artikel 29
```

### eu-machinery-regulation-2023-1230 p-a366e3d1a9eae9d15beb8f15 (cited by lk-bc1a73e9-e5a1-4bd7-9c32-a9c7d1b2000a)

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

### eu-machinery-regulation-2023-1230 p-2b8d29e68217d2f91f7c9563 (context by lk-bc1a73e9-e5a1-4bd7-9c32-a9c7d1b2000a)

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

### eu-machinery-directive-2006-42 p-17ee87b7c08941e625916232 (cited by lk-bc1a73e9-e5a1-4bd7-9c32-a9c7d1b2000a)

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

### eu-machinery-directive-2006-42 p-bf931c351657fab9e6221589 (context by lk-bc1a73e9-e5a1-4bd7-9c32-a9c7d1b2000a)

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

### eu-machinery-directive-2006-42 p-0fa5409a5c27eec422a932dc (context by lk-c18b7e32-73d2-48b6-9fa1-fc7ab2e1000a)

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

### eu-machinery-directive-2006-42 p-4fea486ad3a55f0cdc6cd8c8 (cited by lk-c18b7e32-73d2-48b6-9fa1-fc7ab2e1000a)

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

### eu-machinery-directive-2006-42 p-20520b6d24ae42a35cadf1e0 (context by lk-c18b7e32-73d2-48b6-9fa1-fc7ab2e1000a)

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

### eu-machinery-directive-2006-42 p-cb5f751fd6e265fcc1b69882 (context by lk-c18b7e32-73d2-48b6-9fa1-fc7ab2e1000a, lk-c6e71a24-0c9d-4ad2-91b5-ade8b4e1000e, lk-d1c7a8e3-a6c2-48f1-9bd3-d1e7a3b20007, lk-d4c197ef-a8d1-42b7-9c3e-ace8f13b000a)

```text
Artikel 3
Bijzondere richtlijnen
Wanneer voor machines de in bijlage I bedoelde gevaren al geheel of gedeeltelijk en meer specifiek door andere communautaire richtlijnen worden bestreken, is de onderhavige richtlijn, wat betreft bovengenoemde gevaren, vanaf de toepassingsdatum van die andere richtlijnen niet of niet langer van toepassing op die machines.
```

### eu-machinery-directive-2006-42 p-62d69c2fe0bee7b26a22ae0a (context by lk-c18b7e32-73d2-48b6-9fa1-fc7ab2e1000a, lk-c6e71a24-0c9d-4ad2-91b5-ade8b4e1000e, lk-c78e0d19-e16a-4db8-9ac3-d0a3b7c1000b, lk-d1c7a8e3-a6c2-48f1-9bd3-d1e7a3b20007, lk-d4c197ef-a8d1-42b7-9c3e-ace8f13b000a, lk-d72b6c09-a16b-46c8-8d3f-7c9e24b1000a)

```text
Artikel 28
Inwerkingtreding
Deze richtlijn treedt in werking op de twintigste dag volgende op die van haar bekendmaking in het Publicatieblad van de Europese Unie.
```

### eu-machinery-regulation-2023-1230 p-68775b255ea1d217be81a82a (context by lk-c18b7e32-73d2-48b6-9fa1-fc7ab2e1000a, lk-c6e71a24-0c9d-4ad2-91b5-ade8b4e1000e, lk-c78e0d19-e16a-4db8-9ac3-d0a3b7c1000b, lk-d1c7a8e3-a6c2-48f1-9bd3-d1e7a3b20007, lk-d4c197ef-a8d1-42b7-9c3e-ace8f13b000a, lk-d72b6c09-a16b-46c8-8d3f-7c9e24b1000a)

```text
Artikel 9
Specifieke harmonisatiewetgeving van de Unie
Indien voor bepaalde producten die binnen het toepassingsgebied van deze verordening vallen, de risico’s die met de essentiële gezondheids- en veiligheidseisen van bijlage III worden aangepakt volledig of gedeeltelijk vallen onder harmonisatiewetgeving van de Unie die specifieker is dan deze verordening, is deze verordening niet van toepassing op dat product voor zover dergelijke risico’s onder die specifieke Uniewetgeving vallen.
HOOFDSTUK II
VERPLICHTINGEN VAN MARKTDEELNEMERS
```

### eu-machinery-regulation-2023-1230 p-a4104fadc3a499dfbb656716 (cited by lk-c18b7e32-73d2-48b6-9fa1-fc7ab2e1000a, lk-c6e71a24-0c9d-4ad2-91b5-ade8b4e1000e, lk-c78e0d19-e16a-4db8-9ac3-d0a3b7c1000b, lk-d1c7a8e3-a6c2-48f1-9bd3-d1e7a3b20007, lk-d4c197ef-a8d1-42b7-9c3e-ace8f13b000a, lk-d72b6c09-a16b-46c8-8d3f-7c9e24b1000a)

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

### eu-machinery-regulation-2023-1230 p-ba72fc77938e68cf91a9bcc3 (context by lk-c18b7e32-73d2-48b6-9fa1-fc7ab2e1000a, lk-c6e71a24-0c9d-4ad2-91b5-ade8b4e1000e, lk-c78e0d19-e16a-4db8-9ac3-d0a3b7c1000b, lk-d1c7a8e3-a6c2-48f1-9bd3-d1e7a3b20007, lk-d4c197ef-a8d1-42b7-9c3e-ace8f13b000a, lk-d72b6c09-a16b-46c8-8d3f-7c9e24b1000a)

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

### eu-machinery-regulation-2023-1230 p-8c2baed394c540d0c3698fd5 (context by lk-c18b7e32-73d2-48b6-9fa1-fc7ab2e1000a)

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

### eu-machinery-regulation-2023-1230 p-c94b12455d63895e3c5dcb9d (cited by lk-c18b7e32-73d2-48b6-9fa1-fc7ab2e1000a)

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

### eu-machinery-regulation-2023-1230 p-dc53fb9d1039870063b36657 (context by lk-c18b7e32-73d2-48b6-9fa1-fc7ab2e1000a, lk-c78e0d19-e16a-4db8-9ac3-d0a3b7c1000b)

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

### eu-machinery-directive-2006-42 p-e2d13af7fe20b9a96a8b174a (context by lk-c4a1f8d7-e5a1-4bd7-9c32-a9c7d1b20004)

```text
Artikel 6
Vrij verkeer
1.
De lidstaten mogen op hun grondgebied het in de handel brengen en/of in bedrijf stellen van machines die aan deze richtlijn voldoen niet verbieden, beperken of verhinderen.
2.
De lidstaten mogen het in de handel brengen van niet voltooide machines die volgens de in bijlage II, deel 1, onder B, bedoelde inbouwverklaring van de fabrikant of diens gemachtigde bestemd zijn om in een machine te worden ingebouwd of met andere niet voltooide machines tot een machine te worden samengebouwd, niet verbieden, beperken of verhinderen.
3.
De lidstaten beletten niet dat op jaarbeurzen, tentoonstellingen, bij demonstraties enzovoort machines en niet voltooide machines die niet met deze richtlijn in overeenstemming zijn, worden tentoongesteld, mits duidelijk zichtbaar is aangegeven dat zij niet met de richtlijn in overeenstemming zijn en niet te verkrijgen zijn voordat zij met de richtlijn in overeenstemming zijn gebracht. Bij het demonstreren van dergelijke machines of niet voltooide machines die niet met de richtlijn in overeenstemming zijn gebracht, moeten bovendien toereikende veiligheidsmaatregelen worden genomen om de bescherming van personen te waarborgen.
```

### eu-machinery-regulation-2023-1230 p-75458fb16b5d66401f615e46 (context by lk-c4a1f8d7-e5a1-4bd7-9c32-a9c7d1b20004)

```text
4.
Alvorens de in lid 3 bedoelde ontwerpuitvoeringshandeling op te stellen, stelt de Commissie het in artikel 22 van Verordening (EU) nr. 1025/2012 bedoelde comité ervan in kennis dat zij van oordeel is dat aan de voorwaarden van lid 3 is voldaan.
5.
Bij het opstellen van de in lid 3 bedoelde ontwerpuitvoeringshandeling houdt de Commissie rekening met de standpunten van de relevante instanties of de deskundigengroep en raadpleegt zij naar behoren alle relevante belanghebbenden.
6.
Een binnen het toepassingsgebied van deze verordening vallend product dat overeenstemt met de gemeenschappelijke specificaties die zijn vastgesteld bij de in lid 3 bedoelde uitvoeringshandelingen, of delen daarvan, wordt geacht in overeenstemming te zijn met de essentiële gezondheids- en veiligheidseisen van bijlage III die onder die gemeenschappelijke specificaties of delen daarvan vallen.
7.
Wanneer een geharmoniseerde norm door een Europese normalisatieorganisatie wordt vastgesteld en aan de Commissie wordt voorgesteld met het oog op de bekendmaking van de referentie ervan in het Publicatieblad van de Europese Unie, beoordeelt de Commissie de geharmoniseerde norm overeenkomstig Verordening (EU) nr. 1025/2012. Wanneer de referentie van een geharmoniseerde norm in het Publicatieblad van de Europese Unie wordt bekendgemaakt, trekt de Commissie de in lid 3 bedoelde uitvoeringshandelingen of delen daarvan die dezelfde essentiële gezondheids- en veiligheidseisen bestrijken als die geharmoniseerde norm, in.
8.
Wanneer een lidstaat van oordeel is dat een gemeenschappelijke specificatie niet volledig aan de essentiële veiligheids- en gezondheidseisen van bijlage III voldoet, stelt hij de Commissie daarvan in kennis door middel van een gedetailleerde toelichting. De Commissie beoordeelt die gedetailleerde toelichting en kan de uitvoeringshandeling tot vaststelling van de gemeenschappelijke specificatie in kwestie indien nodig wijzigen.
9.
Machines en verwante producten die zijn gecertificeerd of waarvoor een conformiteitsverklaring is afgegeven in het kader van een overeenkomstig Verordening (EU) 2019/881 vastgestelde cyberbeveiligingscertificeringsregeling waarvan de referenties in het Publicatieblad van de Europese Unie zijn bekendgemaakt, worden geacht in overeenstemming te zijn met de essentiële gezondheids- en veiligheidseisen van bijlage III, punten 1.1.9 en 1.2.1, wat betreft de bescherming tegen corruptie en de veiligheid en betrouwbaarheid van controlesystemen, voor zover die eisen onder het cyberbeveiligingscertificaat, de conformiteitsverklaring of delen daarvan vallen.
▼M2
10.
Totdat er, op grond van dit artikel, naar geharmoniseerde normen of gemeenschappelijke specificaties wordt verwezen of deze worden vastgesteld met betrekking tot AI-systemen met een hoog risico, worden AI-systemen met een hoog risico die binnen het toepassingsgebied van deze verordening vallen en voldoen aan de desbetreffende geharmoniseerde normen waarnaar wordt verwezen, of gemeenschappelijke specificaties die zijn vastgesteld op grond van respectievelijk artikel 40 en artikel 41 van Verordening (EU) 2024/1689, geacht in overeenstemming te zijn met de essentiële gezondheids- en veiligheidsvereisten van bijlage III bij deze verordening met betrekking tot AI-systemen met een hoog risico.
▼B
```

### eu-machinery-regulation-2023-1230 p-5cfd5955a831fa874906bf0e (cited by lk-c4a1f8d7-e5a1-4bd7-9c32-a9c7d1b20004)

```text
Artikel 21
EU-conformiteitsverklaring van machines en verwante producten
1.
In de EU-conformiteitsverklaring wordt vermeld dat is aangetoond dat aan de toepasselijke essentiële gezondheids- en veiligheidseisen van bijlage III is voldaan.
2.
De EU-conformiteitsverklaring komt qua structuur overeen met het model in bijlage V, deel A, en bevat de in de desbetreffende modules van de bijlagen VI, VIII, IX en X vermelde elementen. Zij wordt voortdurend bijgewerkt en wordt vertaald in de taal of talen zoals gevraagd door de lidstaat waar de machine of het verwante product in de handel wordt gebracht, op de markt wordt aangeboden of in bedrijf wordt gesteld.
3.
Als voor een machine of verwant product uit hoofde van meer dan één rechtshandeling van de Unie een EU-conformiteitsverklaring vereist is, wordt met betrekking tot al die handelingen één enkele EU-conformiteitsverklaring opgesteld. In die verklaring wordt aangegeven om welke rechtshandelingen van de Unie het gaat, met vermelding van de publicatiegegevens ervan.
4.
Door de EU-conformiteitsverklaring op te stellen, neemt de fabrikant de verantwoordelijkheid op zich voor de overeenstemming van de machine of het verwante product met de eisen van deze verordening.
```

### eu-machinery-regulation-2023-1230 p-6ce89b4a15961aac8fc30b2b (context by lk-c4a1f8d7-e5a1-4bd7-9c32-a9c7d1b20004)

```text
Artikel 22
EU-inbouwverklaring van niet voltooide machines
1.
In de EU-inbouwverklaring wordt vermeld dat is aangetoond dat aan de relevante essentiële gezondheids- en veiligheidseisen van bijlage III is voldaan.
2.
De EU-inbouwverklaring komt qua structuur overeen met het in bijlage V, deel B, opgenomen model. Zij wordt voortdurend bijgewerkt en wordt vertaald in de taal of talen zoals gevraagd door de lidstaat waar de niet voltooide machine in de handel wordt gebracht of op de markt wordt aangeboden.
3.
Als voor een niet voltooide machine uit hoofde van meer dan één rechtshandeling van de Unie een EU-conformiteitsverklaring vereist is, bevat de EU-inbouwverklaring een verklaring van overeenstemming met die handelingen. In die verklaring wordt aangegeven om welke rechtshandelingen van de Unie het gaat, met vermelding van de publicatiegegevens ervan.
4.
Door de EU-inbouwverklaring op te stellen, neemt de fabrikant de verantwoordelijkheid op zich voor de overeenstemming van de niet voltooide machine met de eisen van deze verordening.
```

### eu-machinery-regulation-2023-1230 p-ca75f58fe122a5869e3a4a0d (cited by lk-c4a1f8d7-e5a1-4bd7-9c32-a9c7d1b20004)

```text
Artikel 23
Algemene beginselen van de CE-markering
De CE-markering is onderworpen aan de algemene beginselen die zijn vastgesteld in artikel 30 van Verordening (EG) nr. 765/2008.
```

### eu-machinery-regulation-2023-1230 p-9b20d7c1cae891f341f9b7f8 (context by lk-c4a1f8d7-e5a1-4bd7-9c32-a9c7d1b20004)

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

### eu-machinery-directive-2006-42 p-0ac57ddd7dffb7bcd0f7ed3c (context by lk-c6e71a24-0c9d-4ad2-91b5-ade8b4e1000e, lk-c78e0d19-e16a-4db8-9ac3-d0a3b7c1000b)

```text
instelbare afschermingen als bedoeld in punt 1.4.2.3, waardoor de toegang beperkt wordt tot de bij de werkzaamheden gebruikte bewegende delen waarvan de toegang nodig is.
1.3.9. Risico's ten gevolge van niet-gecontroleerde bewegingen
Wanneer een machinedeel tot stilstand is gebracht, moet iedere verschuiving vanuit die stilstandpositie door ongeacht welke andere oorzaak dan het hanteren van de bedieningsorganen, worden voorkomen of dusdanig zijn dat ze geen enkel gevaar oplevert.
1.4. VEREISTE KENMERKEN VAN DE AFSCHERMINGEN EN BEVEILIGINGSINRICHTINGEN
1.4.1. Algemene eisen
Afschermingen en beveiligingsinrichtingen:
—
moeten stevig zijn uitgevoerd,
—
moeten stevig op hun plaats worden gehouden,
—
mogen geen bijkomende gevaren met zich brengen,
—
mogen niet op eenvoudige wijze omzeild of buiten werking gesteld kunnen worden,
—
moeten voldoende ver van de gevarenzone verwijderd zijn,
—
moeten het zicht op het verloop van het werk zo min mogelijk belemmeren, en
—
moeten de noodzakelijke werkzaamheden voor het aanbrengen en/of vervangen van de gereedschappen en voor de onderhoudswerkzaamheden mogelijk maken, waarbij de toegang nauwlettend wordt beperkt tot de sector waar het werk moet worden verricht, zo mogelijk zonder dat de afscherming moet worden verwijderd of de beveiligingsinrichting moet worden uitgeschakeld.
```

### eu-machinery-directive-2006-42 p-05c46cf3ffe33895b5a4a6fe (cited by lk-c6e71a24-0c9d-4ad2-91b5-ade8b4e1000e)

```text
Tevens moeten de afschermingen, voorzover mogelijk, bescherming bieden tegen het wegspringen of vallen van materialen of voorwerpen en tegen de emissies voortgebracht door de machine.
1.4.2. Bijzondere eisen voor afschermingen
1.4.2.1. Vaste afschermingen
Vaste afschermingen moeten zodanig zijn bevestigd dat zij alleen met behulp van gereedschappen kunnen worden geopend of verwijderd.
Bij demontage moeten de bevestigingsmiddelen met de afschermingen of de machine verbonden blijven.
Waar mogelijk, mogen afschermingen niet zonder hun bevestigingsmiddelen op hun plaats kunnen blijven.
1.4.2.2. Beweegbare afschermingen met blokkeervoorziening
Beweegbare afschermingen met blokkeervoorziening moeten:
—
wanneer geopend, zoveel mogelijk met de machine verbonden blijven,
—
zodanig worden ontworpen en gebouwd dat ze enkel met een opzettelijke handeling kunnen worden afgesteld.
Beweegbare afschermingen met blokkeervoorziening moeten gecombineerd zijn met een vergrendelinrichting die:
—
voorkomt dat gevaarlijke machinefuncties in werking treden totdat de afscherming gesloten is, en
—
een opdracht tot stopzetting geeft wanneer de afscherming niet meer gesloten is.
Wanneer het mogelijk is dat een bediener de gevarenzone bereikt voordat het risico dat voortvloeit uit de gevaarlijke machinefuncties is geweken, moeten de beweegbare afschermingen met blokkeervoorziening niet alleen met een vergrendelinrichting, maar ook met een voorziening voor het vergrendelen van de afscherming worden gecombineerd die:
—
voorkomt dat gevaarlijke machinefuncties in werking treden voordat de afscherming gesloten en vergrendeld is, en
```

### eu-machinery-directive-2006-42 p-ade0229d07a57ae0aa090f7e (context by lk-c6e71a24-0c9d-4ad2-91b5-ade8b4e1000e, lk-d4c197ef-a8d1-42b7-9c3e-ace8f13b000a)

```text
—
de afscherming gesloten en vergrendeld houdt totdat het risico van verwonding door de gevaarlijke machinefuncties is geweken.
Beweegbare afschermingen met blokkeervoorziening moeten zodanig worden ontworpen dat het ontbreken van of een defect aan een van de onderdelen het op gang brengen van gevaarlijke machinefuncties verhindert of gevaarlijke machinefuncties tot stilstand brengt.
1.4.2.3. Instelbare afschermingen die de toegang beperken
Instelbare afschermingen die de toegang beperken tot de bewegende delen die voor de werkzaamheden strikt noodzakelijk zijn, moeten:
—
afhankelijk van de aard van de te verrichten werkzaamheden, met de hand of automatisch instelbaar zijn,
—
gemakkelijk kunnen worden ingesteld zonder het gebruik van gereedschap.
1.4.3. Bijzondere eisen voor beveiligingsinrichtingen
Beveiligingsinrichtingen moeten zodanig worden ontworpen en ingebouwd in het besturingssysteem dat:
—
de bewegende delen niet in beweging kunnen worden gesteld zolang zij binnen het bereik van de bediener zijn;
—
personen de bewegende delen tijdens de beweging niet kunnen bereiken, en
—
het ontbreken van of een defect aan een van de onderdelen het op gang brengen verhindert of de bewegende delen tot stilstand brengt.
De veiligheidsvoorzieningen moeten enkel met een opzettelijke handeling kunnen worden ingesteld.
1.5. RISICO'S INGEVOLGE ANDERE GEVAREN
1.5.1. Risico ten gevolge van de elektriciteitsvoorziening
```

### eu-machinery-regulation-2023-1230 p-0cda06421fee36a750866d1a (context by lk-c6e71a24-0c9d-4ad2-91b5-ade8b4e1000e, lk-c78e0d19-e16a-4db8-9ac3-d0a3b7c1000b)

```text
1.3.9. Risico’s in verband met niet-gecontroleerde bewegingen
Wanneer een deel van een machine of verwant product tot stilstand is gebracht, moet iedere verschuiving vanuit die stilstandpositie door ongeacht welke andere oorzaak dan het hanteren van de bedieningsorganen worden voorkomen of dusdanig geschieden dat zij geen gevaar vormt.
1.4. Vereiste kenmerken van afschermingen en beveiligingsinrichtingen
1.4.1. Algemene eisen
Afschermingen en beveiligingsinrichtingen:
a)
moeten stevig in elkaar zitten;
b)
moeten stevig op hun plaats worden gehouden;
c)
mogen geen nieuwe gevaren met zich meebrengen;
d)
mogen niet gemakkelijk omzeild of buiten werking gesteld kunnen worden;
e)
moeten ver genoeg van de gevarenzone verwijderd zijn;
f)
dienen het zicht op de werkzaamheden zo min mogelijk te belemmeren; en
g)
moeten essentiële werkzaamheden met betrekking tot de installatie en/of vervanging van apparatuur alsmede onderhoudswerkzaamheden mogelijk maken door de toegang te beperken tot uitsluitend het gedeelte waar de werkzaamheden moeten worden verricht, indien mogelijk zonder dat de afscherming hoeft te worden verwijderd of de beveiligingsinrichting hoeft te worden uitgeschakeld.
Afschermingen moeten bovendien, voor zover mogelijk, bescherming bieden tegen vallende of uitgeworpen materialen of voorwerpen, alsook tegen emissies die door machines of verwante producten worden uitgestoten.
```

### eu-machinery-regulation-2023-1230 p-2447fa01fa269b432e343afd (cited by lk-c6e71a24-0c9d-4ad2-91b5-ade8b4e1000e, lk-d4c197ef-a8d1-42b7-9c3e-ace8f13b000a)

```text
1.4.2. Bijzondere eisen voor afschermingen
1.4.2.1. Vaste afschermingen
Vaste afschermingen moeten zodanig zijn bevestigd dat zij alleen met behulp van gereedschap kunnen worden geopend of verwijderd.
Bij demontage moeten de bevestigingsmiddelen met de afschermingen of met de machine of het verwante product verbonden blijven.
Waar mogelijk moet ervoor worden gezorgd dat afschermingen niet zonder hun bevestigingsmiddelen op hun plaats kunnen blijven.
1.4.2.2. Beweegbare afschermingen met vergrendeling
Beweegbare afschermingen met vergrendeling moeten:
a)
wanneer zij geopend zijn, zoveel mogelijk met de machine of het verwante product verbonden blijven; en
b)
zodanig worden ontworpen en gebouwd dat zij enkel met een opzettelijke handeling kunnen worden afgesteld.
Beweegbare afschermingen met vergrendeling moeten vergezeld gaan van een vergrendelinrichting die:
a)
voorkomt dat de gevaarlijke functies van de machine of het verwante product in werking treden voordat die afscherming gesloten is; en
b)
een stopopdracht geeft wanneer die afscherming niet langer gesloten is.
Indien de bediener de gevarenzone kan bereiken voordat het risico dat uit de gevaarlijke functies van de machine of het verwante product voortvloeit, is geweken, moeten de beweegbare afschermingen niet alleen met een vergrendelinrichting, maar ook met een voorziening voor het vergrendelen van de afscherming worden gecombineerd die:
a)
voorkomt dat de gevaarlijke functies van de machine of het verwante product in werking treden voordat de afscherming gesloten en vergrendeld is; en
b)
```

### eu-machinery-regulation-2023-1230 p-43e3ec30a5b3d1ae82176111 (cited by lk-c6e71a24-0c9d-4ad2-91b5-ade8b4e1000e, lk-d4c197ef-a8d1-42b7-9c3e-ace8f13b000a)

```text
ervoor zorgt dat de afscherming gesloten en vergrendeld blijft totdat het risico op verwonding door de gevaarlijke functies van de machine of het verwante product is geweken.
Beweegbare afschermingen met vergrendeling moeten zodanig worden ontworpen dat het ontbreken van of een defect aan een van de onderdelen het in werking stellen van de gevaarlijke functies van de machine of het verwante product verhindert of deze functies tot stilstand brengt.
1.4.2.3. Afstelbare afschermingen die de toegang beperken
Afstelbare afschermingen die de toegang beperken tot de bewegende delen die voor de werkzaamheden strikt noodzakelijk zijn, moeten:
a)
afhankelijk van de aard van de te verrichten werkzaamheden, handmatig of automatisch kunnen worden afgesteld; en
b)
gemakkelijk kunnen worden afgesteld zonder het gebruik van gereedschap.
1.4.3. Bijzondere eisen voor beveiligingsinrichtingen
Beveiligingsinrichtingen moeten zodanig worden ontworpen en in het bedieningssysteem worden ingebouwd dat:
a)
bewegende delen niet in werking kunnen worden gesteld zolang zij binnen het bereik van de bediener zijn;
b)
bewegende delen niet door personen kunnen worden bereikt terwijl zij bewegen; en
c)
het ontbreken van of een defect aan een van de onderdelen het in werking stellen van de bewegende delen verhindert of de bewegende delen tot stilstand brengt.
De beveiligingsinrichtingen mogen alleen met een opzettelijke handeling kunnen worden ingesteld.
1.5. Risico’s in verband met andere gevaren
1.5.1. Stroomvoorziening
Indien machines of verwante producten een stroomvoorziening hebben, moeten zij zodanig zijn ontworpen, gebouwd en uitgerust dat alle gevaren in verband met elektriciteit worden of kunnen worden voorkomen.
```

### eu-machinery-directive-2006-42 p-16a28afd3f696c8d86e21d8f (context by lk-c78e0d19-e16a-4db8-9ac3-d0a3b7c1000b)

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

### eu-machinery-directive-2006-42 p-4c0a365b109f5faf60889055 (cited by lk-c78e0d19-e16a-4db8-9ac3-d0a3b7c1000b)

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

### eu-machinery-regulation-2023-1230 p-568d707fac43f00eb3ea2fca (cited by lk-c78e0d19-e16a-4db8-9ac3-d0a3b7c1000b)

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

### eu-machinery-regulation-2023-1230 p-f30b86420c322dc46e54e22c (cited by lk-c78e0d19-e16a-4db8-9ac3-d0a3b7c1000b)

```text
a)
vaste afschermingen zijn als bedoeld in punt 1.4.2.1; of
b)
beweegbare afschermingen met vergrendeling zijn als bedoeld in punt 1.4.2.2.
Als frequente toegang te verwachten is, moeten beweegbare afschermingen met vergrendeling worden gebruikt.
1.3.8.2. Bewegende delen voor bewerking
Afschermingen of beveiligingsinrichtingen die dienen ter bescherming van personen tegen gevaren in verband met bewegende delen voor bewerking, moeten:
a)
vaste afschermingen zijn als bedoeld in punt 1.4.2.1; of
b)
beweegbare afschermingen met vergrendeling zijn als bedoeld in punt 1.4.2.2; of
c)
beveiligingsinrichtingen zijn als bedoeld in punt 1.4.3; of
d)
een combinatie zijn van bovenstaande elementen.
Indien bepaalde bewegende delen voor bewerking echter niet volledig onbereikbaar kunnen worden gemaakt wanneer zij in werking zijn omdat een handeling van de bediener vereist is, moeten deze delen worden voorzien van:
a)
vaste afschermingen of beweegbare afschermingen met vergrendeling die de niet bij de werkzaamheden gebruikte delen onbereikbaar maken; en
b)
instelbare afschermingen als bedoeld in punt 1.4.2.3 die de toegang beperken tot de bij de werkzaamheden gebruikte bewegende delen die bereikbaar moeten zijn.
```

### eu-machinery-directive-2006-42 p-f384700e682c268c8e1cce4b (context by lk-d1c7a8e3-a6c2-48f1-9bd3-d1e7a3b20007)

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

### eu-machinery-directive-2006-42 p-aaf5961641093c7dc6fe1966 (cited by lk-d1c7a8e3-a6c2-48f1-9bd3-d1e7a3b20007)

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

### eu-machinery-directive-2006-42 p-5da66a28f104979cea5df6aa (context by lk-d1c7a8e3-a6c2-48f1-9bd3-d1e7a3b20007)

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

### eu-machinery-regulation-2023-1230 p-472c57b10992a9fb2c851595 (context by lk-d1c7a8e3-a6c2-48f1-9bd3-d1e7a3b20007)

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

### eu-machinery-regulation-2023-1230 p-39e0b7597e182e4ff0923847 (cited by lk-d1c7a8e3-a6c2-48f1-9bd3-d1e7a3b20007)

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

### eu-machinery-regulation-2023-1230 p-9e139bcc71681255357b6a11 (context by lk-d1c7a8e3-a6c2-48f1-9bd3-d1e7a3b20007)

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

### eu-machinery-directive-2006-42 p-dfc80625046962c41dee26b0 (context by lk-d3a9c8b1-e5a1-4bd7-9c32-a9c7d1b20000)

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

### eu-machinery-directive-2006-42 p-3a09de13039dee41d7ffe552 (cited by lk-d3a9c8b1-e5a1-4bd7-9c32-a9c7d1b20000)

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

### eu-machinery-directive-2006-42 p-d5f0a35611b6aad363fac146 (context by lk-d3a9c8b1-e5a1-4bd7-9c32-a9c7d1b20000)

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

### eu-machinery-directive-2006-42 p-0fdce880c5fcfa0a7dfd9682 (context by lk-d3a9c8b1-e5a1-4bd7-9c32-a9c7d1b20000)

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

### eu-machinery-regulation-2023-1230 p-d0ec898dd83f2c6b195b09ca (cited by lk-d3a9c8b1-e5a1-4bd7-9c32-a9c7d1b20000)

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

### eu-machinery-regulation-2023-1230 p-4d07a6a8c47cda6892dbfd0c (context by lk-d3a9c8b1-e5a1-4bd7-9c32-a9c7d1b20000)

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

### eu-machinery-regulation-2023-1230 p-addd611650199f295220ac63 (context by lk-d3a9c8b1-e5a1-4bd7-9c32-a9c7d1b20000)

```text
instructies met het oog op het veilig afstellen en onderhouden van de niet voltooide machine, met inbegrip van de daarbij te nemen beschermingsmaatregelen;
m)
specificaties betreffende de te gebruiken vervangingsonderdelen, indien deze van invloed zijn op de gezondheid en de veiligheid van de bedieners;
n)
een duidelijke beschrijving van de versie van de montagehandleiding die overeenkomt met het niet voltooide machinemodel.
Indien de niet voltooide machine bestemd is om te worden gebruikt in machines waarop bijlage III, hoofdstukken 2 tot en met 6, van toepassing is, moet de montagehandleiding ook relevante informatie bevatten die in de gebruiksaanwijzing voor deze machine moet worden gebruikt.
3. De montagehandleiding voor niet voltooide machines moet de EU-inbouwverklaring, of het internetadres of de machineleesbare code om de EU-inbouwverklaring te raadplegen, bevatten.
BIJLAGE XII
CONCORDANTIETABEL
Richtlijn 2006/42/EG
Deze verordening
```

### eu-machinery-regulation-2023-1230 p-47ed16b58016e1935d9aa305 (cited by lk-d3a9c8b1-e5a1-4bd7-9c32-a9c7d1b20000)

```text
Artikel 1
```

### eu-machinery-regulation-2023-1230 p-9ce3f2b0446b7c790d61ba52 (cited by lk-d3a9c8b1-e5a1-4bd7-9c32-a9c7d1b20000)

```text
Artikel 2
```

### eu-machinery-regulation-2023-1230 p-4ee2ce6c8a815d79ceafe967 (context by lk-d3a9c8b1-e5a1-4bd7-9c32-a9c7d1b20000)

```text
Artikel 2
```

### eu-machinery-directive-2006-42 p-43266a902fd890552970d989 (cited by lk-d4c197ef-a8d1-42b7-9c3e-ace8f13b000a)

```text
Wanneer de machine een stroomvoorziening heeft, moet zij zodanig zijn ontworpen, gebouwd en uitgerust dat alle gevaren in verband met elektriciteit worden of kunnen worden voorkomen.
De veiligheidsdoelstellingen van Richtlijn 73/23/EEG zijn van toepassing op machines. Evenwel vallen de verplichtingen betreffende de overeenstemmingsbeoordeling en het in de handel brengen en/of de inbedrijfstelling van machines, wat betreft de gevaren door elektriciteit, uitsluitend onder de bepalingen van de richtlijn.
1.5.2. Risico's door statische elektriciteit
De machine moet zodanig zijn ontworpen en gebouwd dat accumulatie van elektrostatische lading die gevaar kan opleveren, wordt verhinderd of beperkt, en/of uitgerust met een systeem van massaverbinding.
1.5.3. Risico's ten gevolge van energievoorziening andere dan elektrische
Indien de machine door een andere energiebron dan elektriciteit wordt aangedreven, moet de machine zodanig zijn ontworpen, gebouwd en uitgerust dat alle risico's voortvloeiend uit het gebruik van deze energiebronnen worden voorkomen.
1.5.4. Risico's ten gevolge van montagefouten
Voor de hand liggende fouten bij het monteren of opnieuw monteren van bepaalde onderdelen waardoor risico's kunnen ontstaan, moeten onmogelijk gemaakt worden door het ontwerp en de bouw van deze onderdelen of anders door aanwijzingen op de onderdelen zelf en/of op de behuizing. Dezelfde aanwijzingen moeten zijn aangebracht op de bewegende delen en/of de behuizing ervan, indien men de richting van de beweging moet kennen om risico te voorkomen.
In voorkomend geval moet de gebruiksaanwijzing aanvullende informatie over deze risico's geven.
Indien een gebrekkige aansluiting risico kan opleveren, moeten verkeerde verbindingen uitgesloten zijn door het ontwerp ervan, of, anders, door aanwijzingen op de aan te sluiten elementen en, indien van toepassing, op de aansluitingsmiddelen.
1.5.5. Risico's ten gevolge van extreme temperaturen
Er moeten voorzieningen worden getroffen om elk risico voor verwondingen door aanraking van of geringe afstand tot onderdelen of materialen met een hoge of zeer lage temperatuur te voorkomen.
Tevens moeten de nodige voorzieningen worden getroffen om het risico van het uitwerpen van warm of zeer koud materiaal te voorkomen of er bescherming tegen te bieden.
1.5.6. Risico's door brand
De machine moet zodanig zijn ontworpen en gebouwd dat elk risico van brand of oververhitting, veroorzaakt door de machine zelf of door gassen, vloeistoffen, stofdeeltjes, dampen en andere door de machine geproduceerde of gebruikte stoffen, wordt vermeden.
1.5.7. Risico's door ontploffing
De machine moet zodanig zijn ontworpen en gebouwd dat de machine zelf en de gassen, vloeistoffen, stofdeeltjes, dampen en andere door de machine geproduceerde of gebruikte stoffen geen risico van ontploffing opleveren.
De machine moet, wat betreft de risico's van ontploffing door gebruik in een omgeving met ontploffingsgevaar, in overeenstemming zijn met de specifieke communautaire richtlijnen.
1.5.8. Risico's door geluid
De machine moet zodanig zijn ontworpen en gebouwd dat risico's als gevolg van de emissie van luchtgeluid tot een minimum worden teruggebracht, rekening houdend met de vooruitgang van de techniek en de beschikbaarheid van middelen om geluid te verminderen, in het bijzonder bij de bron.
```

### eu-machinery-directive-2006-42 p-0e1800d9f796e8464e77d84d (context by lk-d4c197ef-a8d1-42b7-9c3e-ace8f13b000a, lk-d72b6c09-a16b-46c8-8d3f-7c9e24b1000a)

```text
Voor de beoordeling van het niveau van de geluidsemissie mag worden uitgegaan van vergelijkbare emissiegegevens voor soortgelijke machines.
1.5.9. Risico's door trillingen
De machine moet zodanig zijn ontworpen en gebouwd dat risico's voortvloeiend uit door de machine veroorzaakte trillingen tot een minimum worden teruggebracht, rekening houdend met de vooruitgang van de techniek en de beschikbaarheid van middelen om trillingen te verminderen, in het bijzonder bij de bron.
Voor de beoordeling van het niveau van de trillingsemissie mag worden uitgegaan van vergelijkbare emissiegegevens voor soortgelijke machines.
1.5.10. Risico's door straling
Ongewenste emissie van straling van de machine moet worden geëlimineerd of verminderd tot een niveau dat geen nadelige gevolgen heeft voor personen.
Functionele emissie van ioniserende straling van de machine moet worden beperkt tot het laagste niveau dat volstaat voor de goede werking van de machine tijdens het installeren, het werken en het schoonmaken. Wanneer er een risico bestaat, moeten de nodige beschermende maatregelen worden genomen.
Iedere functionele emissie van niet-ioniserende straling tijdens het installeren, het werken en het schoonmaken moet worden beperkt tot een niveau dat geen nadelige gevolgen heeft voor personen.
1.5.11. Risico's door uitwendige straling
De machine moet zodanig zijn ontworpen en gebouwd dat uitwendige straling de werking ervan niet kan verstoren.
1.5.12. Risico's door laserstraling
Als laserapparatuur wordt gebruikt, moeten de volgende voorschriften in acht worden genomen:
—
de laserapparatuur op een machine moet zodanig zijn ontworpen en gebouwd dat iedere onopzettelijke straling wordt vermeden,
—
de laserapparatuur op een machine moet zodanig zijn beveiligd dat noch de nuttige straling, noch de straling door reflectie of diffusie, noch de secundaire straling schade aan de gezondheid toebrengt,
—
de optische apparatuur voor de waarneming of het afstellen van de laserapparatuur op een machine moet van dien aard zijn dat de laserstraling geen enkel gevaar voor de gezondheid oplevert.
1.5.13. Risico's door emissie van gevaarlijke materialen en stoffen
De machine moet zodanig zijn ontworpen en gebouwd dat het risico van inademing, inslikken, contact met de huid, ogen en slijmvliezen en penetratie door de huid van gevaarlijke materialen en stoffen die deze produceert, wordt vermeden.
```

### eu-machinery-regulation-2023-1230 p-c95e66708ef7f6d4b682fb15 (context by lk-d4c197ef-a8d1-42b7-9c3e-ace8f13b000a)

```text
De veiligheidsdoelstellingen van Richtlijn 2014/35/EU zijn van toepassing op machines of verwante producten. Evenwel vallen de verplichtingen betreffende de conformiteitsbeoordeling en het in de handel brengen of de inbedrijfstelling van machines of verwante producten, wat betreft risico’s in verband met elektriciteit, uitsluitend onder de bepalingen van deze verordening.
1.5.2. Statische elektriciteit
Machines en verwante producten moeten zodanig zijn ontworpen en gebouwd dat accumulatie van elektrostatische lading die een gevaar kan vormen, wordt voorkomen of beperkt, en/of zijn uitgerust met een ontladingssysteem.
1.5.3. Andere dan elektrische energievoorziening
Indien machines of verwante producten door een andere energiebron dan elektriciteit worden aangedreven, moeten zij zodanig zijn ontworpen, gebouwd en uitgerust dat alle potentiële risico’s in verband met het gebruik van deze energiebronnen worden voorkomen.
1.5.4. Montagefouten
Voor de hand liggende fouten bij het (opnieuw) monteren van bepaalde onderdelen, waardoor risico’s kunnen ontstaan, moeten door middel van het ontwerp en de bouw van deze onderdelen onmogelijk worden gemaakt, of anderszins door middel van aanwijzingen op de onderdelen zelf of op de behuizing daarvan. Dezelfde aanwijzingen moeten worden aangebracht op de bewegende delen of de behuizing daarvan indien men de richting van de beweging moet kennen om risico’s uit de weg te gaan.
In voorkomend geval moet de gebruiksaanwijzing aanvullende informatie over deze risico’s bevatten.
Indien incorrecte aansluiting risico’s met zich meebrengt, moeten incorrecte aansluitingen worden uitgesloten door middel van het ontwerp of, anderszins, door middel van aanwijzingen op de aan te sluiten elementen en, in voorkomend geval, op de aansluitingsmiddelen.
1.5.5. Extreme temperaturen
Er moeten voorzieningen worden getroffen om elk risico op verwonding door aanraking van of geringe afstand tot onderdelen of materialen van machines of verwante producten met een hoge of zeer lage temperatuur te voorkomen.
Tevens moeten de nodige voorzieningen worden getroffen om het risico op uitwerping van hete of zeer koude materialen te voorkomen of daartegen te beschermen.
1.5.6. Brand
Machines en verwante producten moeten zodanig zijn ontworpen en gebouwd dat elk potentieel risico op brand of oververhitting van de machines of verwante producten zelf of door gassen, vloeistoffen, stofdeeltjes, dampen en andere door de machines of verwante producten geproduceerde of gebruikte stoffen, wordt vermeden.
1.5.7. Ontploffing
Machines en verwante producten moeten zodanig zijn ontworpen en gebouwd dat de machines of verwante producten zelf en de gassen, vloeistoffen, stofdeeltjes, dampen en andere door de machines of verwante producten geproduceerde of gebruikte stoffen geen risico op ontploffing met zich meebrengen.
Machines en verwante producten moeten, wat betreft het risico op ontploffing door gebruik in een omgeving met ontploffingsgevaar, in overeenstemming zijn met de bepalingen van de specifieke harmonisatiewetgeving van de Unie.
1.5.8. Geluid
Machines en verwante producten moeten zodanig zijn ontworpen en gebouwd dat risico’s als gevolg van de emissie van luchtgeluid tot een minimum worden beperkt, rekening houdend met de technologische vooruitgang en de beschikbaarheid van middelen waarmee het geluid kan worden verminderd, in het bijzonder bij de bron.
Voor de beoordeling van de geluidsemissiewaarde kan worden uitgegaan van vergelijkbare emissiegegevens voor soortgelijke machines en verwante producten.
```

### eu-machinery-directive-2006-42 p-06b60c2787da4c26788d3313 (cited by lk-d72b6c09-a16b-46c8-8d3f-7c9e24b1000a)

```text
Indien dergelijke gevaren niet kunnen worden geëlimineerd, moet de machine zijn uitgerust met voorzieningen om gevaarlijke materialen en stoffen op te vangen, af te zuigen, neer te slaan door waterverneveling, te filteren of te behandelen met een andere, even doeltreffende methode.
Wanneer het werkproces niet in een volledig afgesloten ruimte verloopt tijdens de normale werking van de machine, moeten de opvang- en/of afzuigvoorzieningen zich op de plaats bevinden waar zij een maximaal effect sorteren.
1.5.14. Risico om in een machine opgesloten te geraken
De machine moet zijn ontworpen, gebouwd of uitgerust met een voorziening die verhinderd dat een persoon erin opgesloten kan raken of, indien dit niet kan worden voorkomen, voorzien zijn van middelen om hulp te kunnen vragen.
1.5.15. Risico van uitglijden, struikelen of vallen
De delen van de machine waarop voorzien is dat personen zich moeten verplaatsen of staan, moeten zodanig zijn ontworpen en uitgevoerd dat deze personen niet kunnen uitglijden, struikelen of vallen.
Deze delen moeten, in voorkomend geval, voorzien zijn van vaste handgrepen die de gebruikers in staat stellen hun stabiliteit te behouden.
1.5.16. Risico's door blikseminslag
Machines die tegen blikseminslag tijdens het bedrijf moeten worden beschermd, moeten een systeem hebben om de hieruit voortvloeiende elektrische lading naar de aarde te geleiden.
1.6. ONDERHOUD
1.6.1. Onderhoud van de machine
De afstel- en onderhoudspunten moeten zich buiten de gevarenzones bevinden. Afstelling, onderhoud, reparatie en reiniging moeten kunnen plaatsvinden als de machine tot stilstand is gekomen.
Indien aan één of meer van bovenstaande voorwaarden om technische redenen niet kan worden voldaan, moeten maatregelen worden genomen om te waarborgen dat deze verrichtingen veilig kunnen worden uitgevoerd (zie punt 1.2.5).
Voor automatisch werkende machines en indien nodig voor andere machines moet zijn voorzien in een aansluiting voor diagnostische foutopsporingsapparatuur.
Onderdelen van automatisch werkende machines die regelmatig moeten worden verwisseld, moeten zodanig zijn dat eenvoudige en veilige verwijdering en vervanging mogelijk is. Deze onderdelen moeten zodanig bereikbaar zijn dat de desbetreffende taken met de benodigde technische middelen op een aangegeven wijze kunnen worden uitgevoerd.
1.6.2. Toegang tot bedienersposten en plaatsen waar onderhoud wordt verricht
Machines moeten zo ontworpen en gebouwd zijn dat alle plaatsen waar tijdens het bedrijf, de afstelling en het onderhoud van de machine handelingen moeten worden verricht, veilig toegankelijk zijn.
1.6.3. Afsluiten van de krachtbronnen
De machine moet zijn voorzien van inrichtingen waarmee zij van elk van haar krachtbronnen kan worden afgesloten. Deze inrichtingen moeten duidelijk herkenbaar zijn. Zij moeten vergrendeld kunnen worden indien het opnieuw aansluiten een gevaar voor personen zou kunnen opleveren. Deze inrichtingen moeten ook kunnen worden vergrendeld indien de bediener niet vanaf alle plaatsen die hij kan bereiken, kan controleren of de krachtbron nog altijd ontkoppeld is.
Bij machines die via een stekerverbinding van elektrische energie kunnen worden voorzien, volstaat het de stekker uit te trekken, mits de bediener vanaf alle plaatsen die hij kan bereiken, kan controleren of de stekker nog steeds uitgetrokken is.
```

### eu-machinery-directive-2006-42 p-83e0879684a386f15cd6a26a (context by lk-d72b6c09-a16b-46c8-8d3f-7c9e24b1000a)

```text
Nadat de krachtbron is afgesloten, moet het mogelijk zijn de in de stroomkringen van de machine overblijvende of opgeslagen energie zonder gevaar voor personen af te voeren.
In afwijking van het voorschrift in de vorige alinea's is toegestaan dat bepaalde circuits verbonden blijven met hun krachtbronnen, teneinde bijvoorbeeld bepaalde delen op hun plaats te houden, bepaalde informatie te behouden, het inwendige te verlichten enz. In dit geval moeten speciale voorzorgsmaatregelen worden genomen om de veiligheid van de bedieners te waarborgen.
1.6.4. Handelingen van de bediener
De machine moet zodanig zijn ontworpen, gebouwd en uitgerust dat de noodzaak voor ingrijpen door de bediener beperkt is. Wanneer tussenkomst van de bediener onvermijdelijk is, moet het mogelijk zijn deze ingreep eenvoudig en veilig uit te voeren.
1.6.5. Reiniging van inwendige delen
De machine moet zodanig zijn ontworpen en gebouwd dat de inwendige delen van de machine die gevaarlijke stoffen of preparaten hebben bevat, kunnen worden gereinigd zonder dat in de inwendige delen behoeft te worden binnengegaan; ook een noodzakelijke ontstopping moet van buitenaf kunnen worden uitgevoerd. Indien het binnengaan in de inwendige delen onmogelijk te vermijden is, moet de machine zodanig ontworpen en gebouwd zijn dat het reinigen veilig kan geschieden.
1.7. INFORMATIE
1.7.1. Informatie en waarschuwingen op de machine
Informatie en waarschuwingen op de machine moeten bij voorkeur worden verstrekt in de vorm van gemakkelijk te begrijpen symbolen of pictogrammen. Schriftelijke of mondelinge informatie en waarschuwingen moeten worden gesteld in de officiële taal (of talen) van de Gemeenschap die overeenkomstig het Verdrag kunnen worden bepaald door de lidstaat waar de machine op de markt zal worden gebracht en/of zal worden in bedrijf gesteld en kunnen desgevraagd vergezeld gaan van versies in een andere officiële taal (of talen) van de Gemeenschap die de bedieners begrijpen.
1.7.1.1. Informatie en informatiesystemen
De informatie die nodig is voor het bedienen van een machine, moet in een ondubbelzinnige en gemakkelijk te begrijpen vorm worden verstrekt. Zij mag niet zo uitgebreid zijn dat te hoge eisen aan de bediener worden gesteld.
Beeldschermen en andere interactieve middelen voor de communicatie tussen de bediener en de machine moeten gemakkelijk te begrijpen en te gebruiken zijn.
1.7.1.2. Alarminrichtingen
Wanneer de veiligheid of de gezondheid van personen in gevaar kan komen door de gebrekkige werking van een zonder toezicht werkende machine, moet deze machine zijn uitgerust met een inrichting die een passend geluids- of lichtsignaal geeft.
Indien de machine is uitgerust met alarminrichtingen, moeten de signalen ondubbelzinnig zijn en gemakkelijk kunnen worden opgemerkt. De bediener moet mogelijkheden hebben om te controleren of deze alarminrichtingen te allen tijde goed werken.
De voorschriften van specifieke communautaire richtlijnen inzake kleuren en veiligheidssignalen moeten worden toegepast.
1.7.2. Waarschuwing voor restrisico's
Indien ondanks de maatregelen die eigen zijn aan een veilig ontwerp, de genomen beschermingsmaatregelen en bijkomende voorzieningen gevaren, blijven bestaan, moeten de nodige waarschuwingen, met inbegrip van alarminrichtingen, worden voorzien.
1.7.3. Markering op machines
Op elke machine moeten zichtbaar, duidelijk leesbaar en onuitwisbaar ten minste de volgende gegevens zijn aangebracht:
```

### eu-machinery-regulation-2023-1230 p-92a77505c3bca1aef3ad2568 (context by lk-d72b6c09-a16b-46c8-8d3f-7c9e24b1000a)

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

### eu-machinery-regulation-2023-1230 p-946f9927cb84d95cde968eca (cited by lk-d72b6c09-a16b-46c8-8d3f-7c9e24b1000a)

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

### eu-machinery-regulation-2023-1230 p-35b3a89282b7c75593232f15 (context by lk-d72b6c09-a16b-46c8-8d3f-7c9e24b1000a)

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

