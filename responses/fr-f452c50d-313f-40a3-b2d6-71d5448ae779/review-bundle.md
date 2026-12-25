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
  "seconds": 12.4,
  "detail": "run by the remote factory executor at 684b9cb4c91efdb5796a8a50e1e8b9128d15709d"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 7.3,
  "detail": "run by the remote factory executor at 684b9cb4c91efdb5796a8a50e1e8b9128d15709d"
 }
]
```

## lk-527d8a1b-a39d-4c72-9b56-8e21d4f9a017

- inputSha256: `d03107b98eeda5384fc7040c49656585d3cfc062bbbf9b0b5dc12d498a0e79d8`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-5da66a28f104979cea5df6aa (context), eu-machinery-directive-2006-42/p-9b34c4e51d6670b2128d3835 (cited), eu-machinery-directive-2006-42/p-0e7ae0c0332a0d8cab440d8a (context), eu-machinery-regulation-2023-1230/p-58f086783b2cfe1429105f78 (context), eu-machinery-regulation-2023-1230/p-26ead602469a1923ba8f064a (cited), eu-machinery-regulation-2023-1230/p-bd60525390b43d8906f5cfe8 (cited), eu-machinery-directive-2006-42/p-cf7e10c38af4cbed54665323 (context), eu-machinery-directive-2006-42/p-a0b6022b364b868c51102e32 (cited), eu-machinery-directive-2006-42/p-438178ace560d7657e1cf38e (context), eu-machinery-directive-2006-42/p-cea84b88bd5c12f44172a338 (context), eu-machinery-directive-2006-42/p-ce9350e7bf822f5194d77b1c (cited), eu-machinery-directive-2006-42/p-cb5f751fd6e265fcc1b69882 (context), eu-machinery-directive-2006-42/p-62d69c2fe0bee7b26a22ae0a (context), eu-machinery-directive-2006-42/p-b8f648b0edf8a653a62b4d25 (cited), eu-machinery-directive-2006-42/p-3b7f77a2ad009a379beb969b (context), eu-machinery-regulation-2023-1230/p-db41a88cfdc049dcde96a703 (context), eu-machinery-regulation-2023-1230/p-134b4650c569fd5d76d35979 (cited), eu-machinery-regulation-2023-1230/p-909fa74a6da28427fa26b1fa (context), eu-machinery-regulation-2023-1230/p-ab77056e3d31317fb839b4f1 (context), eu-machinery-regulation-2023-1230/p-a06daab11490f2b92f419673 (cited), eu-machinery-regulation-2023-1230/p-675aef8eeba53e2d08597e00 (context), eu-machinery-regulation-2023-1230/p-68775b255ea1d217be81a82a (context), eu-machinery-regulation-2023-1230/p-a4104fadc3a499dfbb656716 (cited), eu-machinery-regulation-2023-1230/p-ba72fc77938e68cf91a9bcc3 (context), eu-machinery-regulation-2023-1230/p-408fbc5a955f22c12f08ff08 (context), eu-machinery-regulation-2023-1230/p-e0e7c4d43016511e1fcd5b60 (cited), eu-machinery-regulation-2023-1230/p-f1cf743e40b136bc2d0e9af5 (context), eu-machinery-directive-2006-42/p-c5d9aa3c950b8ca397067b2a (context), eu-machinery-directive-2006-42/p-1cca5de0d8dd87bf6fa9d5bb (cited), eu-machinery-directive-2006-42/p-bb8064710bb3c640aaf123ed (context)

```json
{"schemaVersion":"1.2.0","id":"lk-527d8a1b-a39d-4c72-9b56-8e21d4f9a017","kind":"obligation","title":"Until 19 January 2027: Machinery Directive 2006/42/EC, Annex I, point 1.2.1: machinery with wireless control must stop automatically when correct control signals are not received, including when communication is lost","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-9b34c4e51d6670b2128d3835","quote":"Bij draadloze bediening wordt de machine automatisch stopgezet wanneer er geen correcte besturingssignalen worden ontvangen; dit is ook het geval wanneer de communicatie is weggevallen."},{"id":"e2","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-26ead602469a1923ba8f064a","quote":"Richtlijn 2006/42/EG wordt met ingang van ►C1 20 januari 2027 ◄ ingetrokken."},{"id":"e3","sourceId":"eu-machinery-directive-2006-42","passageId":"p-a0b6022b364b868c51102e32","quote":"De fabrikant of diens gemachtigde moet, alvorens een machine in de handel te brengen en/of in bedrijf te stellen:"},{"id":"e4","sourceId":"eu-machinery-directive-2006-42","passageId":"p-a0b6022b364b868c51102e32","quote":"zich ervan vergewissen dat deze machine in overeenstemming is met de toepasselijke, in bijlage I vermelde essentiële gezondheids- en veiligheidseisen;"},{"id":"e5","sourceId":"eu-machinery-directive-2006-42","passageId":"p-ce9350e7bf822f5194d77b1c","quote":"„fabrikant”: elke natuurlijke persoon of rechtspersoon die een onder deze richtlijn vallende machine of niet voltooide machine ontwerpt en/of produceert, en die verantwoordelijk is voor de overeenstemming van deze machine of niet voltooide machine met deze richtlijn teneinde haar onder zijn eigen naam of merk of voor eigen gebruik in de handel te brengen of voor eigen gebruik. Bij gebreke van een fabrikant die aan deze definitie voldoet, wordt elke natuurlijke of rechtspersoon die een onder deze richtlijn vallende machine of niet voltooide machine in de handel brengt of in bedrijf stelt, als fabrikant beschouwd;"},{"id":"e6","sourceId":"eu-machinery-directive-2006-42","passageId":"p-b8f648b0edf8a653a62b4d25","quote":"De verplichtingen die zijn vervat in de essentiële veiligheids- en gezondheidseisen zijn alleen van toepassing indien het gevaar in kwestie bij de betrokken machine aanwezig is wanneer deze op de door de fabrikant of diens gemachtigde bedoelde wijze, dan wel in voorzienbare abnormale omstandigheden wordt gebruikt."},{"id":"e7","sourceId":"eu-machinery-directive-2006-42","passageId":"p-b8f648b0edf8a653a62b4d25","quote":"Gezien de stand van de techniek is het evenwel mogelijk dat de daarin gestelde doelen niet kunnen worden bereikt. In dat geval moeten die doelstellingen bij het ontwerp en de bouw van de machine zoveel mogelijk worden nagestreefd."},{"id":"e8","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-134b4650c569fd5d76d35979","quote":"Rectificatie, PB L 169, 4.7.2023, blz. 35 ((EU) 2023/1230)"},{"id":"e9","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a06daab11490f2b92f419673","quote":"Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ ."},{"id":"e10","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a4104fadc3a499dfbb656716","quote":"Wanneer fabrikanten een machine of verwant product in de handel brengen of in bedrijf stellen, waarborgen zij dat deze machine of dit verwante product overeenkomstig de essentiële gezondheids- en veiligheidseisen van bijlage III is ontworpen en gebouwd."},{"id":"e11","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-e0e7c4d43016511e1fcd5b60","quote":"In het geval van draadloze besturing mag een storing in de communicatie of verbinding of een gebrekkige verbinding niet tot een gevaarlijke situatie leiden."},{"id":"e12","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-bd60525390b43d8906f5cfe8","quote":"De lidstaten belemmeren niet dat producten die vóór ►C1 20 januari 2027 ◄ overeenkomstig Richtlijn 2006/42/EG in de handel zijn gebracht, op de markt worden aangeboden."},{"id":"e13","sourceId":"eu-machinery-directive-2006-42","passageId":"p-1cca5de0d8dd87bf6fa9d5bb","quote":"Zij passen die bepalingen toe met ingang van 29 december 2009."}],"actor":{"text":"Manufacturer of the machinery or its authorised representative (Article 5(1)(a)); failing a manufacturer within Article 2(i), whoever places the machinery on the market or puts it into service.","evidenceIds":["e3","e4","e5"]},"action":{"text":"Until 19 January 2027, with wireless control, the machinery must stop automatically when correct control signals are not received, including when communication is lost.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The hazard concerned exists for the machinery when it is used as intended by the manufacturer or authorised representative, or in foreseeable abnormal situations (Annex I, general principle 2).","evidenceIds":["e6"]},{"text":"If the state of the art does not allow the objective to be reached, the machinery must be designed and built to approach it as far as possible (Annex I, general principle 3).","evidenceIds":["e7"]}],"timing":[{"text":"Last day: 19 January 2027. Regulation (EU) 2023/1230 repeals the Directive with effect from 20 January 2027 (Article 51(2); date as corrected by corrigendum C1, OJ L 169, 4.7.2023, p. 35).","evidenceIds":["e2","e8"]},{"text":"From 20 January 2027, the general application date of the Regulation (Article 54), the successor rule is Article 10(1) with Annex III, point 1.2.1, of the Regulation: a failure of the communication or connection, or a faulty connection, must not lead to a hazardous situation. This sentence no longer prescribes an automatic stop.","evidenceIds":["e9","e10","e11"]},{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e12"]}],"limitations":["The Directive is addressed to the Member States (Article 29); the Belgian transposition is not archived and was not read, so the Belgian wording is unknown. A duty of the manufacturer is not by itself an inspection duty of an employer.","The other requirements of point 1.2.1 for control systems are not stated here.","Related record on the Regulation: lk-6c5a74fa-f7b1-42b8-8f37-dc4c571a3ce0.","Source: archived Dutch consolidated texts of Directive 2006/42/EC (30 May 2026) and Regulation (EU) 2023/1230 (27 July 2026); later amendments are unknown. The archive labels Annex I passages \"Art. 29\" and Annex III passages \"Art. 6\" by inheritance; the actual place is the annex. Research proposition, not an executable compliance rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-12-29","evidenceIds":["e13"],"note":"Article 26(1) of the Directive: the Member States apply the national provisions that transpose it from 29 December 2009. The archived consolidation shows the quoted rule as original text (▼B), not as a later amendment. The Belgian transposition is not archived, so its own start date is unverified."},"applicationUntil":{"status":"KNOWN","value":"2027-01-20","evidenceIds":["e2","e8"],"note":"Exclusive; the last day is 19 January 2027. Regulation (EU) 2023/1230, Article 51(2), repeals the Directive with effect from 20 January 2027, the date as corrected by corrigendum C1."},"transitional":[{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e12"]}],"verifiedOn":"2026-12-25"}}
```

## lk-56a1e8d4-a8d1-42b7-9c3e-ace8f13b000c

- inputSha256: `9aebfb6d11131d2b6bac6b7fdef65f0e9d3f953881178d7b2443366215b91fc9`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-43266a902fd890552970d989 (context), eu-machinery-directive-2006-42/p-0e1800d9f796e8464e77d84d (cited), eu-machinery-directive-2006-42/p-06b60c2787da4c26788d3313 (context), eu-machinery-directive-2006-42/p-cf7e10c38af4cbed54665323 (context), eu-machinery-directive-2006-42/p-a0b6022b364b868c51102e32 (cited), eu-machinery-directive-2006-42/p-438178ace560d7657e1cf38e (context), eu-machinery-directive-2006-42/p-62d69c2fe0bee7b26a22ae0a (context), eu-machinery-directive-2006-42/p-b8f648b0edf8a653a62b4d25 (cited), eu-machinery-directive-2006-42/p-3b7f77a2ad009a379beb969b (context), eu-machinery-regulation-2023-1230/p-58f086783b2cfe1429105f78 (context), eu-machinery-regulation-2023-1230/p-26ead602469a1923ba8f064a (cited), eu-machinery-regulation-2023-1230/p-bd60525390b43d8906f5cfe8 (cited), eu-machinery-regulation-2023-1230/p-ab77056e3d31317fb839b4f1 (context), eu-machinery-regulation-2023-1230/p-a06daab11490f2b92f419673 (cited), eu-machinery-regulation-2023-1230/p-675aef8eeba53e2d08597e00 (context), eu-machinery-regulation-2023-1230/p-c95e66708ef7f6d4b682fb15 (context), eu-machinery-regulation-2023-1230/p-92a77505c3bca1aef3ad2568 (cited), eu-machinery-regulation-2023-1230/p-946f9927cb84d95cde968eca (context), eu-machinery-regulation-2023-1230/p-68775b255ea1d217be81a82a (context), eu-machinery-regulation-2023-1230/p-a4104fadc3a499dfbb656716 (cited), eu-machinery-regulation-2023-1230/p-ba72fc77938e68cf91a9bcc3 (context), eu-machinery-regulation-2023-1230/p-db41a88cfdc049dcde96a703 (context), eu-machinery-regulation-2023-1230/p-134b4650c569fd5d76d35979 (cited), eu-machinery-regulation-2023-1230/p-909fa74a6da28427fa26b1fa (context), eu-machinery-directive-2006-42/p-c5d9aa3c950b8ca397067b2a (context), eu-machinery-directive-2006-42/p-1cca5de0d8dd87bf6fa9d5bb (cited), eu-machinery-directive-2006-42/p-bb8064710bb3c640aaf123ed (context)

```json
{"schemaVersion":"1.2.0","id":"lk-56a1e8d4-a8d1-42b7-9c3e-ace8f13b000c","kind":"obligation","title":"Machinery Directive 2006/42 Annex I point 1.5.9: vibration risks must be reduced to a minimum, in particular at source (applies until 19 January 2027)","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-0e1800d9f796e8464e77d84d","quote":"De machine moet zodanig zijn ontworpen en gebouwd dat risico's voortvloeiend uit door de machine veroorzaakte trillingen tot een minimum worden teruggebracht, rekening houdend met de vooruitgang van de techniek en de beschikbaarheid van middelen om trillingen te verminderen, in het bijzonder bij de bron."},{"id":"e2","sourceId":"eu-machinery-directive-2006-42","passageId":"p-a0b6022b364b868c51102e32","quote":"De fabrikant of diens gemachtigde moet, alvorens een machine in de handel te brengen en/of in bedrijf te stellen:\na)\nzich ervan vergewissen dat deze machine in overeenstemming is met de toepasselijke, in bijlage I vermelde essentiële gezondheids- en veiligheidseisen;"},{"id":"e3","sourceId":"eu-machinery-directive-2006-42","passageId":"p-b8f648b0edf8a653a62b4d25","quote":"De verplichtingen die zijn vervat in de essentiële veiligheids- en gezondheidseisen zijn alleen van toepassing indien het gevaar in kwestie bij de betrokken machine aanwezig is wanneer deze op de door de fabrikant of diens gemachtigde bedoelde wijze, dan wel in voorzienbare abnormale omstandigheden wordt gebruikt."},{"id":"e4","sourceId":"eu-machinery-directive-2006-42","passageId":"p-b8f648b0edf8a653a62b4d25","quote":"Gezien de stand van de techniek is het evenwel mogelijk dat de daarin gestelde doelen niet kunnen worden bereikt. In dat geval moeten die doelstellingen bij het ontwerp en de bouw van de machine zoveel mogelijk worden nagestreefd."},{"id":"e5","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-26ead602469a1923ba8f064a","quote":"Richtlijn 2006/42/EG wordt met ingang van ►C1 20 januari 2027 ◄ ingetrokken."},{"id":"e6","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a06daab11490f2b92f419673","quote":"Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ ."},{"id":"e7","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-bd60525390b43d8906f5cfe8","quote":"De lidstaten belemmeren niet dat producten die vóór ►C1 20 januari 2027 ◄ overeenkomstig Richtlijn 2006/42/EG in de handel zijn gebracht, op de markt worden aangeboden."},{"id":"e8","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-92a77505c3bca1aef3ad2568","quote":"Machines en verwante producten moeten zodanig zijn ontworpen en gebouwd dat risico’s die voortvloeien uit door de machines of verwante producten veroorzaakte trillingen tot een minimum worden beperkt, rekening houdend met de technologische vooruitgang en de beschikbaarheid van middelen waarmee de trillingen kunnen worden verminderd, in het bijzonder bij de bron."},{"id":"e9","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a4104fadc3a499dfbb656716","quote":"Wanneer fabrikanten een machine of verwant product in de handel brengen of in bedrijf stellen, waarborgen zij dat deze machine of dit verwante product overeenkomstig de essentiële gezondheids- en veiligheidseisen van bijlage III is ontworpen en gebouwd."},{"id":"e10","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-134b4650c569fd5d76d35979","quote":"Rectificatie, PB L 169, 4.7.2023, blz. 35 ((EU) 2023/1230)"},{"id":"e11","sourceId":"eu-machinery-directive-2006-42","passageId":"p-1cca5de0d8dd87bf6fa9d5bb","quote":"Zij passen die bepalingen toe met ingang van 29 december 2009."}],"actor":{"text":"Manufacturer or authorised representative of the machinery","evidenceIds":["e2"]},"action":{"text":"Must design and build the machinery so that risks from vibrations it produces are reduced to the lowest level, taking account of technical progress and the availability of means of reducing vibration, in particular at source.","evidenceIds":["e1"]},"conditions":[{"text":"The hazard concerned exists for the machinery when it is used as intended by the manufacturer or authorised representative, or in foreseeable abnormal situations (Annex I, general principle 2).","evidenceIds":["e3"]},{"text":"If the state of the art does not allow the objective to be reached, the machinery must be designed and built to approach it as far as possible (Annex I, general principle 3).","evidenceIds":["e4"]}],"timing":[{"text":"The Directive applies up to and including 19 January 2027. Regulation (EU) 2023/1230 repeals it with effect from 20 January 2027 (Article 51(2)) and applies in general from that day; some of its articles apply on other dates (Article 54).","evidenceIds":["e5","e6"]},{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e7"]},{"text":"From 20 January 2027 the corresponding requirement is point 1.5.9 of Annex III to Regulation (EU) 2023/1230, which the manufacturer must meet under Article 10(1). Its text is the same in substance.","evidenceIds":["e8","e9"]}],"limitations":["Read in the archived Dutch consolidations of Directive 2006/42/EC and Regulation (EU) 2023/1230. Missing source: the Belgian transposition of the Directive is not archived and was not read, so the Belgian rule itself is UNKNOWN. The Directive is addressed to the Member States (Art. 29).","The archive labels Annex I passages \"Art. 29\" by inheritance; the actual place is Annex I.","A product-design duty; it is not by itself an employer inspection duty. Research proposition, not validated; empty arrays do not establish absence of other conditions or exceptions.","The correlation table in Annex XII to Regulation (EU) 2023/1230 names only points 1.1.2 to 1.1.8 of chapter 1 of Annex I. The successor point given here therefore rests on a comparison of the two archived texts, which use the same point number."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-12-29","evidenceIds":["e11"],"note":"Article 26(1): Member States apply the provisions that transpose the Directive from 29 December 2009. The quoted passages of the Directive are original text in the archived consolidation, not marked as amended. The Belgian transposition is not archived, so its own start date is not verified."},"applicationUntil":{"status":"KNOWN","value":"2027-01-20","evidenceIds":["e5","e6","e10"],"note":"Exclusive: the last day is 19 January 2027. The date is the corrected one: the archived consolidation marks it C1, for the corrigendum in OJ L 169 of 4 July 2023, p. 35."},"verifiedOn":"2026-12-25"}}
```

## lk-58454ee9-6088-44fb-be9a-3a2ee249375a

- inputSha256: `7f38e4a775dda5a0abbde17da32375f4fb3cdfcd4f852bbb4b8c6d694f529430`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-cf7e10c38af4cbed54665323 (context), eu-machinery-directive-2006-42/p-a0b6022b364b868c51102e32 (cited), eu-machinery-directive-2006-42/p-438178ace560d7657e1cf38e (context), eu-machinery-directive-2006-42/p-cea84b88bd5c12f44172a338 (context), eu-machinery-directive-2006-42/p-ce9350e7bf822f5194d77b1c (cited), eu-machinery-directive-2006-42/p-cb5f751fd6e265fcc1b69882 (context), eu-machinery-directive-2006-42/p-0fdce880c5fcfa0a7dfd9682 (context), eu-machinery-directive-2006-42/p-bcaa06f19095a013db244e84 (cited), eu-machinery-regulation-2023-1230/p-58f086783b2cfe1429105f78 (context), eu-machinery-regulation-2023-1230/p-26ead602469a1923ba8f064a (cited), eu-machinery-regulation-2023-1230/p-bd60525390b43d8906f5cfe8 (cited), eu-machinery-regulation-2023-1230/p-ab77056e3d31317fb839b4f1 (context), eu-machinery-regulation-2023-1230/p-a06daab11490f2b92f419673 (cited), eu-machinery-regulation-2023-1230/p-675aef8eeba53e2d08597e00 (context), eu-machinery-regulation-2023-1230/p-db41a88cfdc049dcde96a703 (context), eu-machinery-regulation-2023-1230/p-134b4650c569fd5d76d35979 (cited), eu-machinery-regulation-2023-1230/p-909fa74a6da28427fa26b1fa (context), eu-machinery-regulation-2023-1230/p-68775b255ea1d217be81a82a (context), eu-machinery-regulation-2023-1230/p-a4104fadc3a499dfbb656716 (cited), eu-machinery-regulation-2023-1230/p-ba72fc77938e68cf91a9bcc3 (cited), eu-machinery-regulation-2023-1230/p-817127f1b6d13ffc79ccd89e (context), eu-machinery-regulation-2023-1230/p-d6e27feaf97c585fc3c516e5 (context), eu-machinery-regulation-2023-1230/p-d5072c7a6acb91fca4925def (cited), eu-machinery-regulation-2023-1230/p-f970889395a0d42e68706bbe (context), eu-machinery-directive-2006-42/p-c5d9aa3c950b8ca397067b2a (context), eu-machinery-directive-2006-42/p-1cca5de0d8dd87bf6fa9d5bb (cited), eu-machinery-directive-2006-42/p-bb8064710bb3c640aaf123ed (context)

```json
{"schemaVersion":"1.2.0","id":"lk-58454ee9-6088-44fb-be9a-3a2ee249375a","kind":"obligation","title":"Until 19 January 2027: Machinery manufacturer draws up the EC declaration of conformity and ensures that it accompanies the machinery before placing machinery on the market or putting it into service (Directive 2006/42/EC, Article 5(1)(e))","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-a0b6022b364b868c51102e32","quote":"De fabrikant of diens gemachtigde moet, alvorens een machine in de handel te brengen en/of in bedrijf te stellen:"},{"id":"e2","sourceId":"eu-machinery-directive-2006-42","passageId":"p-a0b6022b364b868c51102e32","quote":"de EG-verklaring van overeenstemming opstellen overeenkomstig bijlage II, deel 1, onder A, en zeker stellen dat deze de machine vergezelt;"},{"id":"e3","sourceId":"eu-machinery-directive-2006-42","passageId":"p-ce9350e7bf822f5194d77b1c","quote":"„fabrikant”: elke natuurlijke persoon of rechtspersoon die een onder deze richtlijn vallende machine of niet voltooide machine ontwerpt en/of produceert, en die verantwoordelijk is voor de overeenstemming van deze machine of niet voltooide machine met deze richtlijn teneinde haar onder zijn eigen naam of merk of voor eigen gebruik in de handel te brengen of voor eigen gebruik. Bij gebreke van een fabrikant die aan deze definitie voldoet, wordt elke natuurlijke of rechtspersoon die een onder deze richtlijn vallende machine of niet voltooide machine in de handel brengt of in bedrijf stelt, als fabrikant beschouwd;"},{"id":"e4","sourceId":"eu-machinery-directive-2006-42","passageId":"p-bcaa06f19095a013db244e84","quote":"In deze richtlijn worden onder „machines” verstaan, de producten bedoeld in artikel 1, lid 1, punten a) tot en met f)."},{"id":"e5","sourceId":"eu-machinery-directive-2006-42","passageId":"p-a0b6022b364b868c51102e32","quote":"De fabrikant of diens gemachtigde moet, alvorens een niet voltooide machine in de handel te brengen, zich ervan vergewissen dat de in artikel 13 bedoelde procedures zijn afgewikkeld."},{"id":"e6","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-26ead602469a1923ba8f064a","quote":"Richtlijn 2006/42/EG wordt met ingang van ►C1 20 januari 2027 ◄ ingetrokken."},{"id":"e7","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-bd60525390b43d8906f5cfe8","quote":"De lidstaten belemmeren niet dat producten die vóór ►C1 20 januari 2027 ◄ overeenkomstig Richtlijn 2006/42/EG in de handel zijn gebracht, op de markt worden aangeboden."},{"id":"e8","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a06daab11490f2b92f419673","quote":"Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ ."},{"id":"e9","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-134b4650c569fd5d76d35979","quote":"Rectificatie, PB L 169, 4.7.2023, blz. 35 ((EU) 2023/1230)"},{"id":"e10","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a4104fadc3a499dfbb656716","quote":"stellen de fabrikanten overeenkomstig artikel 21 de EU-conformiteitsverklaring op en brengen zij overeenkomstig artikel 24 de CE-markering aan."},{"id":"e11","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-ba72fc77938e68cf91a9bcc3","quote":"De fabrikanten zorgen ervoor dat de machine of het verwante product vergezeld gaat van de in bijlage V, deel A, beschreven EU-conformiteitsverklaring of zij vermelden, als alternatief, het internetadres waarop of de machineleesbare code waarmee die EU-conformiteitsverklaring kan worden geraadpleegd in de gebruiksaanwijzing en de informatie als bepaald in bijlage III."},{"id":"e12","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-d5072c7a6acb91fca4925def","quote":"Artikel 5\nArtikelen 10 en 11"},{"id":"e13","sourceId":"eu-machinery-directive-2006-42","passageId":"p-1cca5de0d8dd87bf6fa9d5bb","quote":"Zij passen die bepalingen toe met ingang van 29 december 2009."}],"actor":{"text":"Manufacturer of the machinery or its authorised representative; failing a manufacturer within Article 2(i), whoever places the machinery on the market or puts it into service. The definition also covers machinery made for own use.","evidenceIds":["e1","e3"]},"action":{"text":"Until 19 January 2027, before placing machinery on the market and/or putting it into service, the manufacturer or authorised representative must draw up the EC declaration of conformity in accordance with Annex II, part 1, section A, and ensure that it accompanies the machinery.","evidenceIds":["e1","e2","e6"]},"conditions":[{"text":"'Machinery' means the products in Article 1(1)(a) to (f). Partly completed machinery follows Articles 5(2) and 13 instead.","evidenceIds":["e4","e5"]}],"timing":[{"text":"Before the machinery is placed on the market and/or put into service.","evidenceIds":["e1"]},{"text":"Last day: 19 January 2027. Regulation (EU) 2023/1230 repeals the Directive with effect from 20 January 2027 (Article 51(2); date as corrected by corrigendum C1, OJ L 169, 4.7.2023, p. 35).","evidenceIds":["e6","e9"]},{"text":"From 20 January 2027, the general application date of the Regulation (Article 54), the successor rule is Article 10(2), second subparagraph, and Article 10(8) of the Regulation: manufacturers draw up the EU declaration of conformity under Article 21 and ensure that it accompanies the machinery, or give the internet address or machine-readable code where it can be accessed (concordance table, Annex XII: Article 5 becomes Articles 10 and 11).","evidenceIds":["e8","e10","e11","e12"]},{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e7"]}],"limitations":["The contents of the declaration are listed in Annex II, part 1, section A, and are not stated here (one item: lk-e6d123af-b0a2-42de-9a65-c52e7c89d51b).","Emergency derogations for crisis-relevant machinery (Articles 21b to 21f; numbered 21 ter to 21 septies in Dutch) apply only when activated under Regulation (EU) 2024/2747; whether any activation exists is unknown here. They concern the notified-body procedures and the CE marking (Article 21d(1) and (7)) and are stated in the records on points (d) and (f).","One of the six duties of Article 5(1); the others are in lk-d9a1f00d-8424-4aa6-a6f4-6ad82b24ba5c, lk-b667c243-da9f-400b-806b-92787bd0c5db, lk-ee9f29a5-20e5-4c1d-b48f-a6203a57c9bf, lk-265b2972-c840-4904-8b19-20c4f3e15792, lk-6ad58e63-c959-46b1-b29d-82b11158daa9.","The Directive is addressed to the Member States; the Belgian transposition is not archived and was not read, so the Belgian wording and applicability stay unknown. Product-design duties are not automatically employer inspection duties.","Source: archived Dutch consolidated text of Directive 2006/42/EC and archived Dutch text of Regulation (EU) 2023/1230 with corrigendum marker C1; amendments not in the archived copies stay unknown. Research proposition, not an executable compliance rule.","Split on 2026-12-23 from lk-b4fe0d29-a39d-4c72-9b56-8e21d4f9a014.","Article 52(1) of the Regulation covers products placed on the market before 20 January 2027. It does not mention machinery that is first put into service from that day without having been placed on the market, such as machinery made for own use."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-b4fe0d29-a39d-4c72-9b56-8e21d4f9a014","evidenceIds":["e1","e2"],"note":"Atomic successor: Article 5(1)(e)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-12-29","evidenceIds":["e13"],"note":"Article 26(1) of the Directive: the Member States apply the national provisions that transpose it from 29 December 2009. The archived consolidation shows the quoted rule as original text (▼B), not as a later amendment. The Belgian transposition is not archived, so its own start date is unverified."},"applicationUntil":{"status":"KNOWN","value":"2027-01-20","evidenceIds":["e6","e9"],"note":"Exclusive; the last day is 19 January 2027. Regulation (EU) 2023/1230, Article 51(2), repeals the Directive with effect from 20 January 2027, the date as corrected by corrigendum C1."},"transitional":[{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e7"]}],"verifiedOn":"2026-12-25"}}
```

## lk-62fd14ae-a16b-46c8-8d3f-7c9e24b1000b

- inputSha256: `262698e4f0090840d9160dcdfb2d7adb938477a88777051f2438c5210b18df69`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-0e1800d9f796e8464e77d84d (context), eu-machinery-directive-2006-42/p-06b60c2787da4c26788d3313 (cited), eu-machinery-directive-2006-42/p-83e0879684a386f15cd6a26a (cited), eu-machinery-directive-2006-42/p-2cb9fcd940e7ce337e75082a (context), eu-machinery-directive-2006-42/p-cf7e10c38af4cbed54665323 (context), eu-machinery-directive-2006-42/p-a0b6022b364b868c51102e32 (cited), eu-machinery-directive-2006-42/p-438178ace560d7657e1cf38e (context), eu-machinery-directive-2006-42/p-62d69c2fe0bee7b26a22ae0a (context), eu-machinery-directive-2006-42/p-b8f648b0edf8a653a62b4d25 (cited), eu-machinery-directive-2006-42/p-3b7f77a2ad009a379beb969b (context), eu-machinery-regulation-2023-1230/p-58f086783b2cfe1429105f78 (context), eu-machinery-regulation-2023-1230/p-26ead602469a1923ba8f064a (cited), eu-machinery-regulation-2023-1230/p-bd60525390b43d8906f5cfe8 (cited), eu-machinery-regulation-2023-1230/p-ab77056e3d31317fb839b4f1 (context), eu-machinery-regulation-2023-1230/p-a06daab11490f2b92f419673 (cited), eu-machinery-regulation-2023-1230/p-675aef8eeba53e2d08597e00 (context), eu-machinery-regulation-2023-1230/p-92a77505c3bca1aef3ad2568 (context), eu-machinery-regulation-2023-1230/p-946f9927cb84d95cde968eca (cited), eu-machinery-regulation-2023-1230/p-35b3a89282b7c75593232f15 (context), eu-machinery-regulation-2023-1230/p-68775b255ea1d217be81a82a (context), eu-machinery-regulation-2023-1230/p-a4104fadc3a499dfbb656716 (cited), eu-machinery-regulation-2023-1230/p-ba72fc77938e68cf91a9bcc3 (context), eu-machinery-regulation-2023-1230/p-db41a88cfdc049dcde96a703 (context), eu-machinery-regulation-2023-1230/p-134b4650c569fd5d76d35979 (cited), eu-machinery-regulation-2023-1230/p-909fa74a6da28427fa26b1fa (context), eu-machinery-directive-2006-42/p-c5d9aa3c950b8ca397067b2a (context), eu-machinery-directive-2006-42/p-1cca5de0d8dd87bf6fa9d5bb (cited), eu-machinery-directive-2006-42/p-bb8064710bb3c640aaf123ed (context)

```json
{"schemaVersion":"1.2.0","id":"lk-62fd14ae-a16b-46c8-8d3f-7c9e24b1000b","kind":"obligation","title":"Machinery Directive 2006/42 Annex I point 1.6.3: machinery must have clearly identifiable means to isolate it from every energy source, lockable in two cases (applies until 19 January 2027)","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-06b60c2787da4c26788d3313","quote":"De machine moet zijn voorzien van inrichtingen waarmee zij van elk van haar krachtbronnen kan worden afgesloten."},{"id":"e2","sourceId":"eu-machinery-directive-2006-42","passageId":"p-06b60c2787da4c26788d3313","quote":"Deze inrichtingen moeten duidelijk herkenbaar zijn."},{"id":"e3","sourceId":"eu-machinery-directive-2006-42","passageId":"p-06b60c2787da4c26788d3313","quote":"Zij moeten vergrendeld kunnen worden indien het opnieuw aansluiten een gevaar voor personen zou kunnen opleveren."},{"id":"e4","sourceId":"eu-machinery-directive-2006-42","passageId":"p-06b60c2787da4c26788d3313","quote":"Deze inrichtingen moeten ook kunnen worden vergrendeld indien de bediener niet vanaf alle plaatsen die hij kan bereiken, kan controleren of de krachtbron nog altijd ontkoppeld is."},{"id":"e5","sourceId":"eu-machinery-directive-2006-42","passageId":"p-06b60c2787da4c26788d3313","quote":"Bij machines die via een stekerverbinding van elektrische energie kunnen worden voorzien, volstaat het de stekker uit te trekken, mits de bediener vanaf alle plaatsen die hij kan bereiken, kan controleren of de stekker nog steeds uitgetrokken is."},{"id":"e6","sourceId":"eu-machinery-directive-2006-42","passageId":"p-83e0879684a386f15cd6a26a","quote":"In afwijking van het voorschrift in de vorige alinea's is toegestaan dat bepaalde circuits verbonden blijven met hun krachtbronnen, teneinde bijvoorbeeld bepaalde delen op hun plaats te houden, bepaalde informatie te behouden, het inwendige te verlichten enz. In dit geval moeten speciale voorzorgsmaatregelen worden genomen om de veiligheid van de bedieners te waarborgen."},{"id":"e7","sourceId":"eu-machinery-directive-2006-42","passageId":"p-a0b6022b364b868c51102e32","quote":"De fabrikant of diens gemachtigde moet, alvorens een machine in de handel te brengen en/of in bedrijf te stellen:\na)\nzich ervan vergewissen dat deze machine in overeenstemming is met de toepasselijke, in bijlage I vermelde essentiële gezondheids- en veiligheidseisen;"},{"id":"e8","sourceId":"eu-machinery-directive-2006-42","passageId":"p-b8f648b0edf8a653a62b4d25","quote":"De verplichtingen die zijn vervat in de essentiële veiligheids- en gezondheidseisen zijn alleen van toepassing indien het gevaar in kwestie bij de betrokken machine aanwezig is wanneer deze op de door de fabrikant of diens gemachtigde bedoelde wijze, dan wel in voorzienbare abnormale omstandigheden wordt gebruikt."},{"id":"e9","sourceId":"eu-machinery-directive-2006-42","passageId":"p-b8f648b0edf8a653a62b4d25","quote":"Gezien de stand van de techniek is het evenwel mogelijk dat de daarin gestelde doelen niet kunnen worden bereikt. In dat geval moeten die doelstellingen bij het ontwerp en de bouw van de machine zoveel mogelijk worden nagestreefd."},{"id":"e10","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-26ead602469a1923ba8f064a","quote":"Richtlijn 2006/42/EG wordt met ingang van ►C1 20 januari 2027 ◄ ingetrokken."},{"id":"e11","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a06daab11490f2b92f419673","quote":"Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ ."},{"id":"e12","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-bd60525390b43d8906f5cfe8","quote":"De lidstaten belemmeren niet dat producten die vóór ►C1 20 januari 2027 ◄ overeenkomstig Richtlijn 2006/42/EG in de handel zijn gebracht, op de markt worden aangeboden."},{"id":"e13","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-946f9927cb84d95cde968eca","quote":"Machines en verwante producten moeten voorzien zijn van inrichtingen waarmee de energietoevoer uit alle energiebronnen kan worden onderbroken. Deze inrichtingen moeten duidelijk te herkennen zijn. Zij moeten kunnen worden vergrendeld indien het opnieuw aansluiten van de machines of verwante producten personen in gevaar zou kunnen brengen. Deze inrichtingen moeten ook kunnen worden vergrendeld indien de bediener niet vanaf alle bereikbare plaatsen kan nagaan of de energietoevoer nog altijd onderbroken is."},{"id":"e14","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a4104fadc3a499dfbb656716","quote":"Wanneer fabrikanten een machine of verwant product in de handel brengen of in bedrijf stellen, waarborgen zij dat deze machine of dit verwante product overeenkomstig de essentiële gezondheids- en veiligheidseisen van bijlage III is ontworpen en gebouwd."},{"id":"e15","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-134b4650c569fd5d76d35979","quote":"Rectificatie, PB L 169, 4.7.2023, blz. 35 ((EU) 2023/1230)"},{"id":"e16","sourceId":"eu-machinery-directive-2006-42","passageId":"p-1cca5de0d8dd87bf6fa9d5bb","quote":"Zij passen die bepalingen toe met ingang van 29 december 2009."}],"actor":{"text":"Manufacturer or authorised representative of the machinery","evidenceIds":["e7"]},"action":{"text":"Must fit the machinery with means to isolate it from each of its energy sources. The means must be clearly identifiable. They must be capable of being locked if reconnection could endanger persons, and also if the operator cannot check from every point they can reach that the energy is still cut off.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"The hazard concerned exists for the machinery when it is used as intended by the manufacturer or authorised representative, or in foreseeable abnormal situations (Annex I, general principle 2).","evidenceIds":["e8"]},{"text":"If the state of the art does not allow the objective to be reached, the machinery must be designed and built to approach it as far as possible (Annex I, general principle 3).","evidenceIds":["e9"]}],"exceptions":[{"text":"For machinery that can be plugged into an electricity supply, removing the plug is sufficient, provided that the operator can check from every point they can reach that the plug remains removed.","evidenceIds":["e5"]},{"text":"Certain circuits may remain connected to their energy source, for example to hold parts in place, keep information or light the interior, provided special precautions ensure operator safety.","evidenceIds":["e6"]}],"timing":[{"text":"The Directive applies up to and including 19 January 2027. Regulation (EU) 2023/1230 repeals it with effect from 20 January 2027 (Article 51(2)) and applies in general from that day; some of its articles apply on other dates (Article 54).","evidenceIds":["e10","e11"]},{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e12"]},{"text":"From 20 January 2027 the corresponding requirement is point 1.6.3 of Annex III to Regulation (EU) 2023/1230, which the manufacturer must meet under Article 10(1). Its text on isolation, locking, the plug and connected circuits is the same in substance.","evidenceIds":["e13","e14"]}],"limitations":["Read in the archived Dutch consolidations of Directive 2006/42/EC and Regulation (EU) 2023/1230. Missing source: the Belgian transposition of the Directive is not archived and was not read, so the Belgian rule itself is UNKNOWN. The Directive is addressed to the Member States (Art. 29).","The archive labels Annex I passages \"Art. 29\" by inheritance; the actual place is Annex I.","A product-design duty; it is not by itself an employer inspection duty. Research proposition, not validated; empty arrays do not establish absence of other conditions or exceptions.","The next sentence of point 1.6.3, on safely discharging energy that remains or is stored after isolation, is recorded in lk-9b07c3da-a16b-46c8-8d3f-7c9e24b1000c. The graph has no neutral \"see also\" relationship, so it is named here. The isolation rule of Regulation (EU) 2023/1230 is recorded in lk-b053b809-2a6f-4dcf-aa02-bd378d96d3c7.","The correlation table in Annex XII to Regulation (EU) 2023/1230 names only points 1.1.2 to 1.1.8 of chapter 1 of Annex I. The successor point given here therefore rests on a comparison of the two archived texts, which use the same point number."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-12-29","evidenceIds":["e16"],"note":"Article 26(1): Member States apply the provisions that transpose the Directive from 29 December 2009. The quoted passages of the Directive are original text in the archived consolidation, not marked as amended. The Belgian transposition is not archived, so its own start date is not verified."},"applicationUntil":{"status":"KNOWN","value":"2027-01-20","evidenceIds":["e10","e11","e15"],"note":"Exclusive: the last day is 19 January 2027. The date is the corrected one: the archived consolidation marks it C1, for the corrigendum in OJ L 169 of 4 July 2023, p. 35."},"verifiedOn":"2026-12-25"}}
```

## lk-6a2f147d-a39d-4c72-9b56-8e21d4f9a015

- inputSha256: `732fd8f0e199ab3c202741f4bc85699883254de8eba99b66171879cf479022aa`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-714b1e2d02c98a6600f7bfe6 (context), eu-machinery-directive-2006-42/p-c916cc9bf09ef413d5277737 (cited), eu-machinery-directive-2006-42/p-b74e077bb31d691715595e41 (context), eu-machinery-directive-2006-42/p-bcaa06f19095a013db244e84 (context), eu-machinery-directive-2006-42/p-cea84b88bd5c12f44172a338 (cited), eu-machinery-directive-2006-42/p-ce9350e7bf822f5194d77b1c (context), eu-machinery-directive-2006-42/p-4d4234b5a2521172750695ef (context), eu-machinery-directive-2006-42/p-682550577e12b75390a5819a (cited), eu-machinery-directive-2006-42/p-9013f8c77a19a98c1a4d2aba (context), eu-machinery-directive-2006-42/p-165a0960e5787b5dfc9dbb52 (context), eu-machinery-directive-2006-42/p-d072b41dd7eb81ac3a8e47cf (cited), eu-machinery-directive-2006-42/p-ab43fd43555fe8f7b0e3a9bf (context), eu-machinery-regulation-2023-1230/p-58f086783b2cfe1429105f78 (context), eu-machinery-regulation-2023-1230/p-26ead602469a1923ba8f064a (cited), eu-machinery-regulation-2023-1230/p-bd60525390b43d8906f5cfe8 (cited), eu-machinery-regulation-2023-1230/p-ab77056e3d31317fb839b4f1 (context), eu-machinery-regulation-2023-1230/p-a06daab11490f2b92f419673 (cited), eu-machinery-regulation-2023-1230/p-675aef8eeba53e2d08597e00 (context), eu-machinery-regulation-2023-1230/p-db41a88cfdc049dcde96a703 (context), eu-machinery-regulation-2023-1230/p-134b4650c569fd5d76d35979 (cited), eu-machinery-regulation-2023-1230/p-909fa74a6da28427fa26b1fa (context), eu-machinery-regulation-2023-1230/p-ba72fc77938e68cf91a9bcc3 (context), eu-machinery-regulation-2023-1230/p-817127f1b6d13ffc79ccd89e (cited), eu-machinery-regulation-2023-1230/p-e0d0a91bb6a3937aacdbac87 (cited), eu-machinery-regulation-2023-1230/p-407b990c209ca3cb527e7000 (context), eu-machinery-directive-2006-42/p-c5d9aa3c950b8ca397067b2a (context), eu-machinery-directive-2006-42/p-1cca5de0d8dd87bf6fa9d5bb (cited), eu-machinery-directive-2006-42/p-bb8064710bb3c640aaf123ed (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6a2f147d-a39d-4c72-9b56-8e21d4f9a015","kind":"obligation","title":"Until 19 January 2027: Directive 2006/42/EC, Article 13: before placing partly completed machinery on the market, the manufacturer or authorised representative must ensure that the technical documentation, assembly instructions and declaration of incorporation are drawn up","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-c916cc9bf09ef413d5277737","quote":"De fabrikant of diens gemachtigde moet, alvorens een niet voltooide machine in de handel te brengen, zich ervan vergewissen dat:"},{"id":"e2","sourceId":"eu-machinery-directive-2006-42","passageId":"p-c916cc9bf09ef413d5277737","quote":"de relevante technische documenten zoals beschreven in bijlage VII, deel B, worden opgesteld;"},{"id":"e3","sourceId":"eu-machinery-directive-2006-42","passageId":"p-c916cc9bf09ef413d5277737","quote":"de montagehandleiding zoals beschreven in bijlage VI wordt opgesteld;"},{"id":"e4","sourceId":"eu-machinery-directive-2006-42","passageId":"p-c916cc9bf09ef413d5277737","quote":"een inbouwverklaring zoals beschreven in bijlage II, deel 1, onder B, is opgesteld."},{"id":"e5","sourceId":"eu-machinery-directive-2006-42","passageId":"p-c916cc9bf09ef413d5277737","quote":"De montagehandleiding en de inbouwverklaring moeten bij de niet voltooide machine zijn gevoegd totdat de inbouw is geschied, en vervolgens deel uitmaken van het technische dossier van de afgewerkte machine."},{"id":"e6","sourceId":"eu-machinery-directive-2006-42","passageId":"p-cea84b88bd5c12f44172a338","quote":"„niet voltooide machine”: een samenstel dat bijna een machine vormt maar dat niet zelfstandig een bepaalde toepassing kan realiseren. Een aandrijfsysteem is een niet voltooide machine. Een niet voltooide machine is slechts bedoeld om te worden ingebouwd in of te worden samengebouwd met een of meer andere machines of andere niet voltooide machine(s) of uitrusting, tot een machine waarop deze richtlijn van toepassing is;"},{"id":"e7","sourceId":"eu-machinery-directive-2006-42","passageId":"p-682550577e12b75390a5819a","quote":"De fabrikant van de niet voltooide machine of diens gemachtigde bewaart de originele EG-inbouwverklaring tot ten minste tien jaar na de laatste fabricagedatum van de niet voltooide machine."},{"id":"e8","sourceId":"eu-machinery-directive-2006-42","passageId":"p-d072b41dd7eb81ac3a8e47cf","quote":"De betrokken technische informatie moet ten minste tot tien jaar na de bouwdatum van de niet voltooide machine of, bij serieproductie, van de laatst geproduceerde eenheid daarvan beschikbaar zijn en desgevraagd aan de bevoegde autoriteiten van de lidstaten worden voorgelegd. Deze documenten hoeven zich niet op het grondgebied van de Gemeenschap te bevinden en hoeven ook niet permanent in materiële vorm voorhanden te zijn. Wel moeten de documenten door de in de inbouwverklaring aangewezen persoon bijeengebracht en aan de bevoegde autoriteit overgelegd kunnen worden."},{"id":"e9","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-26ead602469a1923ba8f064a","quote":"Richtlijn 2006/42/EG wordt met ingang van ►C1 20 januari 2027 ◄ ingetrokken."},{"id":"e10","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a06daab11490f2b92f419673","quote":"Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ ."},{"id":"e11","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-bd60525390b43d8906f5cfe8","quote":"De lidstaten belemmeren niet dat producten die vóór ►C1 20 januari 2027 ◄ overeenkomstig Richtlijn 2006/42/EG in de handel zijn gebracht, op de markt worden aangeboden."},{"id":"e12","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-134b4650c569fd5d76d35979","quote":"Rectificatie, PB L 169, 4.7.2023, blz. 35 ((EU) 2023/1230)"},{"id":"e13","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-817127f1b6d13ffc79ccd89e","quote":"Alvorens niet voltooide machines in de handel te brengen, stellen fabrikanten de in bijlage IV, deel B, beschreven technische documentatie op."},{"id":"e14","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-817127f1b6d13ffc79ccd89e","quote":"stellen fabrikanten de EU-inbouwverklaring op overeenkomstig artikel 22."},{"id":"e15","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-817127f1b6d13ffc79ccd89e","quote":"De fabrikanten houden de technische documentatie en de EU-inbouwverklaring gedurende ten minste tien jaar nadat de niet voltooide machine in de handel is gebracht ter beschikking van de markttoezichtautoriteiten."},{"id":"e16","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-817127f1b6d13ffc79ccd89e","quote":"Fabrikanten zorgen ervoor dat de niet voltooide machine vergezeld gaat van de montagehandleiding in bijlage XI."},{"id":"e17","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-e0d0a91bb6a3937aacdbac87","quote":"De fabrikanten zorgen ervoor dat de niet voltooide machine vergezeld gaat van de in bijlage V, deel B, beschreven EU-inbouwverklaring of, als alternatief, vermelden zij het internetadres waarop of de machineleesbare code waarmee die EU-inbouwverklaring kan worden geraadpleegd in de montagehandleiding als bepaald in bijlage XI."},{"id":"e18","sourceId":"eu-machinery-directive-2006-42","passageId":"p-1cca5de0d8dd87bf6fa9d5bb","quote":"Zij passen die bepalingen toe met ingang van 29 december 2009."}],"actor":{"text":"Manufacturer or authorised representative of partly completed machinery","evidenceIds":["e1","e2","e3","e4","e5"]},"action":{"text":"Until 19 January 2027, the manufacturer or authorised representative must ensure that (a) the relevant technical documentation described in Annex VII, part B, (b) the assembly instructions described in Annex VI and (c) the declaration of incorporation described in Annex II, part 1, section B, are drawn up. The assembly instructions and the declaration of incorporation must accompany the partly completed machinery until it is incorporated and must then form part of the technical file of the final machinery.","evidenceIds":["e1","e2","e3","e4","e5","e9"]},"conditions":[{"text":"The product is partly completed machinery: an assembly that is almost machinery but cannot in itself perform a specific application, and that is only intended to be incorporated into or assembled with other machinery, other partly completed machinery or equipment, forming machinery to which the Directive applies (Article 2(g)).","evidenceIds":["e6"]}],"timing":[{"text":"Before the partly completed machinery is placed on the market.","evidenceIds":["e1"]},{"text":"Until incorporation, the assembly instructions and the declaration of incorporation accompany the partly completed machinery; after that they are part of the technical file of the final machinery.","evidenceIds":["e5"]},{"text":"Retention: the original declaration of incorporation for at least ten years after the last date of manufacture of the partly completed machinery (Annex II, part 2); the relevant technical documentation for at least ten years after its date of manufacture or, for series production, that of the last unit produced (Annex VII, part B).","evidenceIds":["e7","e8"]},{"text":"Last day: 19 January 2027. Regulation (EU) 2023/1230 repeals the Directive with effect from 20 January 2027 (Article 51(2); date as corrected by corrigendum C1, OJ L 169, 4.7.2023, p. 35).","evidenceIds":["e9","e12"]},{"text":"From 20 January 2027, the general application date of the Regulation (Article 54), the successor rule is Article 11 of the Regulation: manufacturers draw up the technical documentation of Annex IV, part B, and the EU declaration of incorporation before placing partly completed machinery on the market (Article 11(2)), keep both available for at least ten years after it is placed on the market (Article 11(3)), and ensure that the assembly instructions of Annex XI (Article 11(7)) and the declaration, or its internet address or machine-readable code (Article 11(8)), accompany it.","evidenceIds":["e10","e13","e14","e15","e16","e17"]},{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e11"]}],"limitations":["Article 13(2) is kept in this record because it concerns the same two documents and only says where they stay after Article 13(1) has been met. It also reaches the technical file of the final machinery, which is the responsibility of the manufacturer of that machinery; that person's own duties are not covered here.","The Directive is addressed to the Member States; the Belgian transposition is not archived and was not read. Product design duties are not automatically inspection duties of an employer.","The archived texts do not say whether the ten-year retention under the Directive continues after its repeal for partly completed machinery placed on the market earlier.","Related records on the Regulation: lk-ab1ea1b4-bdf7-438c-99a9-344db4655f00, lk-f8a5daea-330a-4301-839b-06503ff3697c, lk-f5ef1a3e-01b7-4e31-b954-1d396f24cb8a.","Source: archived Dutch consolidated texts of Directive 2006/42/EC (30 May 2026) and Regulation (EU) 2023/1230 (27 July 2026); later amendments are unknown. The archive labels Annex I passages \"Art. 29\" and Annex III passages \"Art. 6\" by inheritance; the actual place is the annex. Research proposition, not an executable compliance rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-12-29","evidenceIds":["e18"],"note":"Article 26(1) of the Directive: the Member States apply the national provisions that transpose it from 29 December 2009. The archived consolidation shows the quoted rule as original text (▼B), not as a later amendment. The Belgian transposition is not archived, so its own start date is unverified."},"applicationUntil":{"status":"KNOWN","value":"2027-01-20","evidenceIds":["e9","e12"],"note":"Exclusive; the last day is 19 January 2027. Regulation (EU) 2023/1230, Article 51(2), repeals the Directive with effect from 20 January 2027, the date as corrected by corrigendum C1."},"transitional":[{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e11"]}],"verifiedOn":"2026-12-25"}}
```

## lk-6ad58e63-c959-46b1-b29d-82b11158daa9

- inputSha256: `1a441eaa8455446102e44634cc030ab18ef713871eda8b6bebeea84141dbd34f`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-cf7e10c38af4cbed54665323 (context), eu-machinery-directive-2006-42/p-a0b6022b364b868c51102e32 (cited), eu-machinery-directive-2006-42/p-438178ace560d7657e1cf38e (context), eu-machinery-directive-2006-42/p-cea84b88bd5c12f44172a338 (context), eu-machinery-directive-2006-42/p-ce9350e7bf822f5194d77b1c (cited), eu-machinery-directive-2006-42/p-cb5f751fd6e265fcc1b69882 (context), eu-machinery-directive-2006-42/p-0fdce880c5fcfa0a7dfd9682 (context), eu-machinery-directive-2006-42/p-bcaa06f19095a013db244e84 (cited), eu-machinery-directive-2006-42/p-d739209fed3e9c69537530ec (context), eu-machinery-directive-2006-42/p-cc9062a57d4296dfcdbbcbec (cited), eu-machinery-directive-2006-42/p-375855448035a9765232865d (context), eu-machinery-directive-2006-42/p-61f2a2abc637af9fc2439721 (context), eu-machinery-directive-2006-42/p-5285050b25db7f94cdeaee0d (cited), eu-machinery-directive-2006-42/p-25ca5e3d0b55080bdae4cabe (cited), eu-machinery-directive-2006-42/p-2422a94787778f96309dc223 (context), eu-machinery-directive-2006-42/p-81ea19ccfca3ef74e62f5196 (cited), eu-machinery-directive-2006-42/p-e4a803bdc0a3ba67567fef3e (cited), eu-machinery-directive-2006-42/p-ee33387469d7f72d6af84ebe (context), eu-machinery-regulation-2023-1230/p-58f086783b2cfe1429105f78 (context), eu-machinery-regulation-2023-1230/p-26ead602469a1923ba8f064a (cited), eu-machinery-regulation-2023-1230/p-bd60525390b43d8906f5cfe8 (cited), eu-machinery-regulation-2023-1230/p-ab77056e3d31317fb839b4f1 (context), eu-machinery-regulation-2023-1230/p-a06daab11490f2b92f419673 (cited), eu-machinery-regulation-2023-1230/p-675aef8eeba53e2d08597e00 (context), eu-machinery-regulation-2023-1230/p-68775b255ea1d217be81a82a (context), eu-machinery-regulation-2023-1230/p-a4104fadc3a499dfbb656716 (cited), eu-machinery-regulation-2023-1230/p-ba72fc77938e68cf91a9bcc3 (context), eu-machinery-regulation-2023-1230/p-ca75f58fe122a5869e3a4a0d (context), eu-machinery-regulation-2023-1230/p-9b20d7c1cae891f341f9b7f8 (cited), eu-machinery-regulation-2023-1230/p-204768b46726578da6f94b94 (context), eu-machinery-regulation-2023-1230/p-ed1b00945e10989a7b5915b0 (context), eu-machinery-regulation-2023-1230/p-c5b5724094fffadab9d172e2 (cited), eu-machinery-regulation-2023-1230/p-90a03020e0cae2d720518f54 (context), eu-machinery-regulation-2023-1230/p-d6e27feaf97c585fc3c516e5 (context), eu-machinery-regulation-2023-1230/p-d5072c7a6acb91fca4925def (cited), eu-machinery-regulation-2023-1230/p-f970889395a0d42e68706bbe (context), eu-machinery-regulation-2023-1230/p-db41a88cfdc049dcde96a703 (context), eu-machinery-regulation-2023-1230/p-134b4650c569fd5d76d35979 (cited), eu-machinery-regulation-2023-1230/p-909fa74a6da28427fa26b1fa (context), eu-machinery-directive-2006-42/p-17ee87b7c08941e625916232 (cited), eu-machinery-directive-2006-42/p-bf931c351657fab9e6221589 (context), eu-machinery-directive-2006-42/p-c5d9aa3c950b8ca397067b2a (context), eu-machinery-directive-2006-42/p-1cca5de0d8dd87bf6fa9d5bb (cited), eu-machinery-directive-2006-42/p-bb8064710bb3c640aaf123ed (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6ad58e63-c959-46b1-b29d-82b11158daa9","kind":"obligation","title":"Machinery manufacturer affixes the CE marking before placing machinery on the market or putting it into service (Directive 2006/42/EC, Article 5(1)(f)) (applies until 19 January 2027)","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-a0b6022b364b868c51102e32","quote":"De fabrikant of diens gemachtigde moet, alvorens een machine in de handel te brengen en/of in bedrijf te stellen:"},{"id":"e2","sourceId":"eu-machinery-directive-2006-42","passageId":"p-a0b6022b364b868c51102e32","quote":"overeenkomstig artikel 16 de CE-markering aanbrengen."},{"id":"e3","sourceId":"eu-machinery-directive-2006-42","passageId":"p-ce9350e7bf822f5194d77b1c","quote":"„fabrikant”: elke natuurlijke persoon of rechtspersoon die een onder deze richtlijn vallende machine of niet voltooide machine ontwerpt en/of produceert, en die verantwoordelijk is voor de overeenstemming van deze machine of niet voltooide machine met deze richtlijn teneinde haar onder zijn eigen naam of merk of voor eigen gebruik in de handel te brengen of voor eigen gebruik. Bij gebreke van een fabrikant die aan deze definitie voldoet, wordt elke natuurlijke of rechtspersoon die een onder deze richtlijn vallende machine of niet voltooide machine in de handel brengt of in bedrijf stelt, als fabrikant beschouwd;"},{"id":"e4","sourceId":"eu-machinery-directive-2006-42","passageId":"p-bcaa06f19095a013db244e84","quote":"In deze richtlijn worden onder „machines” verstaan, de producten bedoeld in artikel 1, lid 1, punten a) tot en met f)."},{"id":"e5","sourceId":"eu-machinery-directive-2006-42","passageId":"p-a0b6022b364b868c51102e32","quote":"De fabrikant of diens gemachtigde moet, alvorens een niet voltooide machine in de handel te brengen, zich ervan vergewissen dat de in artikel 13 bedoelde procedures zijn afgewikkeld."},{"id":"e6","sourceId":"eu-machinery-directive-2006-42","passageId":"p-cc9062a57d4296dfcdbbcbec","quote":"De CE-markering wordt zichtbaar, leesbaar en onuitwisbaar op de machine aangebracht overeenkomstig bijlage III."},{"id":"e7","sourceId":"eu-machinery-directive-2006-42","passageId":"p-5285050b25db7f94cdeaee0d","quote":"De lidstaten zorgen ervoor dat de maatregelen ter omzetting van de artikelen 21 quater tot en met 21 septies van deze richtlijn alleen van toepassing zijn wanneer de Commissie op grond van artikel 28 van Verordening (EU) 2024/2747 een uitvoeringshandeling met betrekking tot onder deze richtlijn vallende machines heeft vastgesteld."},{"id":"e8","sourceId":"eu-machinery-directive-2006-42","passageId":"p-5285050b25db7f94cdeaee0d","quote":"De lidstaten zorgen ervoor dat de maatregelen ter omzetting van de artikelen 21 quater tot en met 21 septies van deze richtlijn alleen van toepassing zijn op machines die op grond van artikel 18, lid 4, van Verordening (EU) 2024/2747 als crisisrelevante goederen zijn aangemerkt."},{"id":"e9","sourceId":"eu-machinery-directive-2006-42","passageId":"p-5285050b25db7f94cdeaee0d","quote":"De lidstaten zorgen ervoor dat de maatregelen ter omzetting van de artikelen 21 quater tot en met 21 septies van deze richtlijn alleen van toepassing zijn tijdens de noodfase voor de interne markt die overeenkomstig artikel 18 van Verordening (EU) 2024/2747 is geactiveerd."},{"id":"e10","sourceId":"eu-machinery-directive-2006-42","passageId":"p-81ea19ccfca3ef74e62f5196","quote":"In afwijking van artikel 12 kan een lidstaat op grond van een naar behoren gemotiveerd verzoek van een marktdeelnemer toestemming verlenen voor het in de handel brengen of het in bedrijf stellen op het grondgebied van die lidstaat van specifieke machines die zijn opgenomen in de in artikel 21 ter, lid 1, bedoelde uitvoeringshandeling en waarvoor de in artikel 12 bedoelde conformiteitsbeoordelingsprocedures die de betrokkenheid van een aangemelde instantie vereisen, niet zijn uitgevoerd, maar waarvoor is aangetoond dat aan alle toepasselijke essentiële gezondheids- en veiligheidseisen van deze richtlijn is voldaan in overeenstemming met de in die vergunning bedoelde procedures."},{"id":"e11","sourceId":"eu-machinery-directive-2006-42","passageId":"p-e4a803bdc0a3ba67567fef3e","quote":"In afwijking van de artikelen 6 en 16 worden machines waarvoor overeenkomstig lid 1 van dit artikel een vergunning is verleend, niet voorzien van een CE-markering en is artikel 6 daarop niet van toepassing."},{"id":"e12","sourceId":"eu-machinery-directive-2006-42","passageId":"p-25ca5e3d0b55080bdae4cabe","quote":"Artikel 21 quinquies, lid 7, van deze richtlijn is echter zowel van toepassing tijdens de noodfase voor de interne markt als na het verstrijken of deactiveren ervan."},{"id":"e13","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-26ead602469a1923ba8f064a","quote":"Richtlijn 2006/42/EG wordt met ingang van ►C1 20 januari 2027 ◄ ingetrokken."},{"id":"e14","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-bd60525390b43d8906f5cfe8","quote":"De lidstaten belemmeren niet dat producten die vóór ►C1 20 januari 2027 ◄ overeenkomstig Richtlijn 2006/42/EG in de handel zijn gebracht, op de markt worden aangeboden."},{"id":"e15","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a06daab11490f2b92f419673","quote":"Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ ."},{"id":"e16","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a4104fadc3a499dfbb656716","quote":"stellen de fabrikanten overeenkomstig artikel 21 de EU-conformiteitsverklaring op en brengen zij overeenkomstig artikel 24 de CE-markering aan."},{"id":"e17","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-9b20d7c1cae891f341f9b7f8","quote":"De CE-markering wordt aangebracht voordat de machine of het verwante product in de handel gebracht of in bedrijf gesteld wordt."},{"id":"e18","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-c5b5724094fffadab9d172e2","quote":"Artikel 16\nArtikelen 23 en 24"},{"id":"e19","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-d5072c7a6acb91fca4925def","quote":"Artikel 5\nArtikelen 10 en 11"},{"id":"e20","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-26ead602469a1923ba8f064a","quote":"Verwijzingen naar de ingetrokken Richtlijn 2006/42/EG gelden als verwijzingen naar deze verordening en worden gelezen volgens de concordantietabel in bijlage XII."},{"id":"e21","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-134b4650c569fd5d76d35979","quote":"Rectificatie, PB L 169, 4.7.2023, blz. 35 ((EU) 2023/1230)"},{"id":"e22","sourceId":"eu-machinery-directive-2006-42","passageId":"p-17ee87b7c08941e625916232","quote":"02006L0042 — NL — 30.05.2026 — 006.001"},{"id":"e23","sourceId":"eu-machinery-directive-2006-42","passageId":"p-1cca5de0d8dd87bf6fa9d5bb","quote":"Zij passen die bepalingen toe met ingang van 29 december 2009."}],"actor":{"text":"Manufacturer of the machinery or its authorised representative; failing a manufacturer within Article 2(i), whoever places the machinery on the market or puts it into service. The definition also covers machinery made for own use.","evidenceIds":["e1","e3"]},"action":{"text":"Before placing machinery on the market and/or putting it into service, the manufacturer or authorised representative must affix the CE marking in accordance with Article 16.","evidenceIds":["e1","e2"]},"conditions":[{"text":"'Machinery' means the products in Article 1(1)(a) to (f). Partly completed machinery follows Articles 5(2) and 13 instead.","evidenceIds":["e4","e5"]},{"text":"The CE marking is affixed to the machinery visibly, legibly and indelibly in accordance with Annex III (Article 16(2)).","evidenceIds":["e6"]}],"exceptions":[{"text":"Emergency derogation (Article 21d(7)): machinery authorised by a Member State under Article 21d(1) does not bear the CE marking. This is possible only where the Commission has adopted an implementing act under Article 28 of Regulation (EU) 2024/2747 for the machinery, the machinery is designated as crisis-relevant goods, and the internal market emergency mode is activated (Article 21b); the ban on the marking also continues after that mode ends.","evidenceIds":["e11","e12","e10","e7","e8","e9"]}],"timing":[{"text":"Before the machinery is placed on the market and/or put into service.","evidenceIds":["e1"]},{"text":"The Directive applies up to and including 19 January 2027. Regulation (EU) 2023/1230 repeals it with effect from 20 January 2027 (Article 51(2)) and applies in general from that day; some of its articles apply on other dates (Article 54).","evidenceIds":["e13","e15"]},{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e14"]},{"text":"From 20 January 2027 the corresponding duty is in Regulation (EU) 2023/1230: once the conformity assessment has shown compliance, manufacturers affix the CE marking in accordance with Article 24 (Article 10(2)), before the product is placed on the market or put into service (Article 24(2)).","evidenceIds":["e16","e17","e18","e19","e20"]}],"limitations":["Whether any emergency activation exists is unknown here. The model in Annex III is not stated here; the effect of other directives that require CE marking is a separate rule (lk-c4a1f8d7-e5a1-4bd7-9c32-a9c7d1b20004).","One of the six duties of Article 5(1); the others are in lk-d9a1f00d-8424-4aa6-a6f4-6ad82b24ba5c, lk-b667c243-da9f-400b-806b-92787bd0c5db, lk-ee9f29a5-20e5-4c1d-b48f-a6203a57c9bf, lk-265b2972-c840-4904-8b19-20c4f3e15792, lk-58454ee9-6088-44fb-be9a-3a2ee249375a.","The Directive is addressed to the Member States; the Belgian transposition is not archived and was not read, so the Belgian wording and applicability stay unknown. Product-design duties are not automatically employer inspection duties.","Source: archived Dutch consolidated text of Directive 2006/42/EC and archived Dutch text of Regulation (EU) 2023/1230 with corrigendum marker C1; amendments not in the archived copies stay unknown. Research proposition, not an executable compliance rule.","Split on 2026-12-23 from lk-b4fe0d29-a39d-4c72-9b56-8e21d4f9a014.","Regulation (EU) 2023/1230 has its own emergency rules; the national exceptional authorisation is recorded in lk-9fbdb501-15c7-45f4-9892-c4aa5bbcb7a3."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-b4fe0d29-a39d-4c72-9b56-8e21d4f9a014","evidenceIds":["e1","e2"],"note":"Atomic successor: Article 5(1)(f)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-05-30","evidenceIds":["e22","e23"],"note":"Date of the archived EUR-Lex consolidation of Directive 2006/42/EC, so the full wording applies from this day at the latest. The duty to affix the CE marking is original text of the Directive, which Member States apply from 29 December 2009 (Article 26(1)). The emergency derogation in this record comes from Directive (EU) 2024/2749, whose own application date is not archived, so the record is dated by its latest part. The Belgian transposition is not archived, so its own start date is not verified."},"applicationUntil":{"status":"KNOWN","value":"2027-01-20","evidenceIds":["e13","e15","e21"],"note":"Exclusive: the last day is 19 January 2027. The date is the corrected one: the archived consolidation marks it C1, for the corrigendum in OJ L 169 of 4 July 2023, p. 35."},"verifiedOn":"2026-12-25"}}
```

## lk-6adf1b07-73d2-48b6-9fa1-fc7ab2e1000b

- inputSha256: `d8985921aba28a16967496668ee129139477e76c973abc9bf9b1c0fdef225f48`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-4fea486ad3a55f0cdc6cd8c8 (context), eu-machinery-directive-2006-42/p-20520b6d24ae42a35cadf1e0 (cited), eu-machinery-directive-2006-42/p-16a28afd3f696c8d86e21d8f (context), eu-machinery-regulation-2023-1230/p-58f086783b2cfe1429105f78 (context), eu-machinery-regulation-2023-1230/p-26ead602469a1923ba8f064a (cited), eu-machinery-regulation-2023-1230/p-bd60525390b43d8906f5cfe8 (cited), eu-machinery-directive-2006-42/p-cf7e10c38af4cbed54665323 (context), eu-machinery-directive-2006-42/p-a0b6022b364b868c51102e32 (cited), eu-machinery-directive-2006-42/p-438178ace560d7657e1cf38e (context), eu-machinery-directive-2006-42/p-cea84b88bd5c12f44172a338 (context), eu-machinery-directive-2006-42/p-ce9350e7bf822f5194d77b1c (cited), eu-machinery-directive-2006-42/p-cb5f751fd6e265fcc1b69882 (context), eu-machinery-directive-2006-42/p-62d69c2fe0bee7b26a22ae0a (context), eu-machinery-directive-2006-42/p-b8f648b0edf8a653a62b4d25 (cited), eu-machinery-directive-2006-42/p-3b7f77a2ad009a379beb969b (context), eu-machinery-regulation-2023-1230/p-db41a88cfdc049dcde96a703 (context), eu-machinery-regulation-2023-1230/p-134b4650c569fd5d76d35979 (cited), eu-machinery-regulation-2023-1230/p-909fa74a6da28427fa26b1fa (context), eu-machinery-regulation-2023-1230/p-ab77056e3d31317fb839b4f1 (context), eu-machinery-regulation-2023-1230/p-a06daab11490f2b92f419673 (cited), eu-machinery-regulation-2023-1230/p-675aef8eeba53e2d08597e00 (context), eu-machinery-regulation-2023-1230/p-68775b255ea1d217be81a82a (context), eu-machinery-regulation-2023-1230/p-a4104fadc3a499dfbb656716 (cited), eu-machinery-regulation-2023-1230/p-ba72fc77938e68cf91a9bcc3 (context), eu-machinery-regulation-2023-1230/p-c94b12455d63895e3c5dcb9d (context), eu-machinery-regulation-2023-1230/p-dc53fb9d1039870063b36657 (cited), eu-machinery-regulation-2023-1230/p-568d707fac43f00eb3ea2fca (context), eu-machinery-directive-2006-42/p-c5d9aa3c950b8ca397067b2a (context), eu-machinery-directive-2006-42/p-1cca5de0d8dd87bf6fa9d5bb (cited), eu-machinery-directive-2006-42/p-bb8064710bb3c640aaf123ed (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6adf1b07-73d2-48b6-9fa1-fc7ab2e1000b","kind":"obligation","title":"Until 19 January 2027: Machinery Directive 2006/42/EC, Annex I, point 1.3.1: machinery, its components and its fittings must be stable enough not to overturn, fall or move uncontrollably; where its shape or intended installation does not give enough stability, anchorage must be built in and indicated in the instructions","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-20520b6d24ae42a35cadf1e0","quote":"De machine, haar onderdelen en toebehoren moeten voldoende stabiliteit bezitten opdat kantelen, omvallen of onbeheerste verplaatsingen worden vermeden tijdens het vervoeren, monteren, demonteren en elke andere handeling waarbij de machine betrokken is."},{"id":"e2","sourceId":"eu-machinery-directive-2006-42","passageId":"p-20520b6d24ae42a35cadf1e0","quote":"Als de vorm van de machine zelf of de bedoelde installatie, onvoldoende stabiliteit bieden, moeten passende verankeringsmiddelen worden ingebouwd, die in de gebruiksaanwijzing moeten zijn aangegeven."},{"id":"e3","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-26ead602469a1923ba8f064a","quote":"Richtlijn 2006/42/EG wordt met ingang van ►C1 20 januari 2027 ◄ ingetrokken."},{"id":"e4","sourceId":"eu-machinery-directive-2006-42","passageId":"p-a0b6022b364b868c51102e32","quote":"De fabrikant of diens gemachtigde moet, alvorens een machine in de handel te brengen en/of in bedrijf te stellen:"},{"id":"e5","sourceId":"eu-machinery-directive-2006-42","passageId":"p-a0b6022b364b868c51102e32","quote":"zich ervan vergewissen dat deze machine in overeenstemming is met de toepasselijke, in bijlage I vermelde essentiële gezondheids- en veiligheidseisen;"},{"id":"e6","sourceId":"eu-machinery-directive-2006-42","passageId":"p-ce9350e7bf822f5194d77b1c","quote":"„fabrikant”: elke natuurlijke persoon of rechtspersoon die een onder deze richtlijn vallende machine of niet voltooide machine ontwerpt en/of produceert, en die verantwoordelijk is voor de overeenstemming van deze machine of niet voltooide machine met deze richtlijn teneinde haar onder zijn eigen naam of merk of voor eigen gebruik in de handel te brengen of voor eigen gebruik. Bij gebreke van een fabrikant die aan deze definitie voldoet, wordt elke natuurlijke of rechtspersoon die een onder deze richtlijn vallende machine of niet voltooide machine in de handel brengt of in bedrijf stelt, als fabrikant beschouwd;"},{"id":"e7","sourceId":"eu-machinery-directive-2006-42","passageId":"p-b8f648b0edf8a653a62b4d25","quote":"De verplichtingen die zijn vervat in de essentiële veiligheids- en gezondheidseisen zijn alleen van toepassing indien het gevaar in kwestie bij de betrokken machine aanwezig is wanneer deze op de door de fabrikant of diens gemachtigde bedoelde wijze, dan wel in voorzienbare abnormale omstandigheden wordt gebruikt."},{"id":"e8","sourceId":"eu-machinery-directive-2006-42","passageId":"p-b8f648b0edf8a653a62b4d25","quote":"Gezien de stand van de techniek is het evenwel mogelijk dat de daarin gestelde doelen niet kunnen worden bereikt. In dat geval moeten die doelstellingen bij het ontwerp en de bouw van de machine zoveel mogelijk worden nagestreefd."},{"id":"e9","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-134b4650c569fd5d76d35979","quote":"Rectificatie, PB L 169, 4.7.2023, blz. 35 ((EU) 2023/1230)"},{"id":"e10","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a06daab11490f2b92f419673","quote":"Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ ."},{"id":"e11","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a4104fadc3a499dfbb656716","quote":"Wanneer fabrikanten een machine of verwant product in de handel brengen of in bedrijf stellen, waarborgen zij dat deze machine of dit verwante product overeenkomstig de essentiële gezondheids- en veiligheidseisen van bijlage III is ontworpen en gebouwd."},{"id":"e12","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-dc53fb9d1039870063b36657","quote":"Machines en verwante producten en onderdelen en toebehoren ervan moeten voldoende stabiel zijn opdat kantelen, omvallen of niet-gecontroleerde bewegingen worden vermeden tijdens het vervoer, de montage, de ontmanteling en elke andere handeling waarbij de machines of verwante producten betrokken zijn."},{"id":"e13","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-dc53fb9d1039870063b36657","quote":"Als de vorm van de machines of verwante producten zelf of de beoogde installatie daarvan onvoldoende stabiliteit biedt, moeten passende verankeringsmiddelen worden ingebouwd, die in de gebruiksaanwijzing moeten worden vermeld."},{"id":"e14","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-bd60525390b43d8906f5cfe8","quote":"De lidstaten belemmeren niet dat producten die vóór ►C1 20 januari 2027 ◄ overeenkomstig Richtlijn 2006/42/EG in de handel zijn gebracht, op de markt worden aangeboden."},{"id":"e15","sourceId":"eu-machinery-directive-2006-42","passageId":"p-1cca5de0d8dd87bf6fa9d5bb","quote":"Zij passen die bepalingen toe met ingang van 29 december 2009."}],"actor":{"text":"Manufacturer of the machinery or its authorised representative (Article 5(1)(a)); failing a manufacturer within Article 2(i), whoever places the machinery on the market or puts it into service.","evidenceIds":["e4","e5","e6"]},"action":{"text":"Until 19 January 2027, the machinery, its components and its fittings must be stable enough to avoid overturning, falling or uncontrolled movements during transport, assembly, dismantling and any other action involving the machinery. If the shape of the machinery or its intended installation does not offer sufficient stability, appropriate means of anchorage must be incorporated and indicated in the instructions.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"The hazard concerned exists for the machinery when it is used as intended by the manufacturer or authorised representative, or in foreseeable abnormal situations (Annex I, general principle 2).","evidenceIds":["e7"]},{"text":"If the state of the art does not allow the objective to be reached, the machinery must be designed and built to approach it as far as possible (Annex I, general principle 3).","evidenceIds":["e8"]},{"text":"The anchorage requirement applies where the shape of the machinery or its intended installation does not offer sufficient stability.","evidenceIds":["e2"]}],"timing":[{"text":"Last day: 19 January 2027. Regulation (EU) 2023/1230 repeals the Directive with effect from 20 January 2027 (Article 51(2); date as corrected by corrigendum C1, OJ L 169, 4.7.2023, p. 35).","evidenceIds":["e3","e9"]},{"text":"From 20 January 2027, the general application date of the Regulation (Article 54), the successor rule is Article 10(1) with Annex III, point 1.3.1, of the Regulation: the same stability and anchorage requirements.","evidenceIds":["e10","e11","e12","e13"]},{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e14"]}],"limitations":["The Directive is addressed to the Member States (Article 29); the Belgian transposition is not archived and was not read, so the Belgian wording is unknown. A duty of the manufacturer is not by itself an inspection duty of an employer.","Related record on the Regulation: lk-6c649520-de8b-44c8-8b10-a7542e0d4413.","Source: archived Dutch consolidated texts of Directive 2006/42/EC (30 May 2026) and Regulation (EU) 2023/1230 (27 July 2026); later amendments are unknown. The archive labels Annex I passages \"Art. 29\" and Annex III passages \"Art. 6\" by inheritance; the actual place is the annex. Research proposition, not an executable compliance rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-12-29","evidenceIds":["e15"],"note":"Article 26(1) of the Directive: the Member States apply the national provisions that transpose it from 29 December 2009. The archived consolidation shows the quoted rule as original text (▼B), not as a later amendment. The Belgian transposition is not archived, so its own start date is unverified."},"applicationUntil":{"status":"KNOWN","value":"2027-01-20","evidenceIds":["e3","e9"],"note":"Exclusive; the last day is 19 January 2027. Regulation (EU) 2023/1230, Article 51(2), repeals the Directive with effect from 20 January 2027, the date as corrected by corrigendum C1."},"transitional":[{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e14"]}],"verifiedOn":"2026-12-25"}}
```

## lk-720a9b36-a8d1-42b7-9c3e-ace8f13b000b

- inputSha256: `913f86021fcdc1ad95bc059b39e75ac134b2e264cb40ade6624e95c59ccee900`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-ade0229d07a57ae0aa090f7e (context), eu-machinery-directive-2006-42/p-43266a902fd890552970d989 (cited), eu-machinery-directive-2006-42/p-0e1800d9f796e8464e77d84d (context), eu-machinery-directive-2006-42/p-cf7e10c38af4cbed54665323 (context), eu-machinery-directive-2006-42/p-a0b6022b364b868c51102e32 (cited), eu-machinery-directive-2006-42/p-438178ace560d7657e1cf38e (context), eu-machinery-directive-2006-42/p-62d69c2fe0bee7b26a22ae0a (context), eu-machinery-directive-2006-42/p-b8f648b0edf8a653a62b4d25 (cited), eu-machinery-directive-2006-42/p-3b7f77a2ad009a379beb969b (context), eu-machinery-regulation-2023-1230/p-58f086783b2cfe1429105f78 (context), eu-machinery-regulation-2023-1230/p-26ead602469a1923ba8f064a (cited), eu-machinery-regulation-2023-1230/p-bd60525390b43d8906f5cfe8 (cited), eu-machinery-regulation-2023-1230/p-ab77056e3d31317fb839b4f1 (context), eu-machinery-regulation-2023-1230/p-a06daab11490f2b92f419673 (cited), eu-machinery-regulation-2023-1230/p-675aef8eeba53e2d08597e00 (context), eu-machinery-regulation-2023-1230/p-43e3ec30a5b3d1ae82176111 (context), eu-machinery-regulation-2023-1230/p-c95e66708ef7f6d4b682fb15 (cited), eu-machinery-regulation-2023-1230/p-92a77505c3bca1aef3ad2568 (context), eu-machinery-regulation-2023-1230/p-68775b255ea1d217be81a82a (context), eu-machinery-regulation-2023-1230/p-a4104fadc3a499dfbb656716 (cited), eu-machinery-regulation-2023-1230/p-ba72fc77938e68cf91a9bcc3 (context), eu-machinery-regulation-2023-1230/p-db41a88cfdc049dcde96a703 (context), eu-machinery-regulation-2023-1230/p-134b4650c569fd5d76d35979 (cited), eu-machinery-regulation-2023-1230/p-909fa74a6da28427fa26b1fa (context), eu-machinery-directive-2006-42/p-c5d9aa3c950b8ca397067b2a (context), eu-machinery-directive-2006-42/p-1cca5de0d8dd87bf6fa9d5bb (cited), eu-machinery-directive-2006-42/p-bb8064710bb3c640aaf123ed (context)

```json
{"schemaVersion":"1.2.0","id":"lk-720a9b36-a8d1-42b7-9c3e-ace8f13b000b","kind":"obligation","title":"Machinery Directive 2006/42 Annex I point 1.5.8: risks from airborne noise must be reduced to a minimum, in particular at source (applies until 19 January 2027)","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-43266a902fd890552970d989","quote":"De machine moet zodanig zijn ontworpen en gebouwd dat risico's als gevolg van de emissie van luchtgeluid tot een minimum worden teruggebracht, rekening houdend met de vooruitgang van de techniek en de beschikbaarheid van middelen om geluid te verminderen, in het bijzonder bij de bron."},{"id":"e2","sourceId":"eu-machinery-directive-2006-42","passageId":"p-a0b6022b364b868c51102e32","quote":"De fabrikant of diens gemachtigde moet, alvorens een machine in de handel te brengen en/of in bedrijf te stellen:\na)\nzich ervan vergewissen dat deze machine in overeenstemming is met de toepasselijke, in bijlage I vermelde essentiële gezondheids- en veiligheidseisen;"},{"id":"e3","sourceId":"eu-machinery-directive-2006-42","passageId":"p-b8f648b0edf8a653a62b4d25","quote":"De verplichtingen die zijn vervat in de essentiële veiligheids- en gezondheidseisen zijn alleen van toepassing indien het gevaar in kwestie bij de betrokken machine aanwezig is wanneer deze op de door de fabrikant of diens gemachtigde bedoelde wijze, dan wel in voorzienbare abnormale omstandigheden wordt gebruikt."},{"id":"e4","sourceId":"eu-machinery-directive-2006-42","passageId":"p-b8f648b0edf8a653a62b4d25","quote":"Gezien de stand van de techniek is het evenwel mogelijk dat de daarin gestelde doelen niet kunnen worden bereikt. In dat geval moeten die doelstellingen bij het ontwerp en de bouw van de machine zoveel mogelijk worden nagestreefd."},{"id":"e5","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-26ead602469a1923ba8f064a","quote":"Richtlijn 2006/42/EG wordt met ingang van ►C1 20 januari 2027 ◄ ingetrokken."},{"id":"e6","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a06daab11490f2b92f419673","quote":"Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ ."},{"id":"e7","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-bd60525390b43d8906f5cfe8","quote":"De lidstaten belemmeren niet dat producten die vóór ►C1 20 januari 2027 ◄ overeenkomstig Richtlijn 2006/42/EG in de handel zijn gebracht, op de markt worden aangeboden."},{"id":"e8","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-c95e66708ef7f6d4b682fb15","quote":"Machines en verwante producten moeten zodanig zijn ontworpen en gebouwd dat risico’s als gevolg van de emissie van luchtgeluid tot een minimum worden beperkt, rekening houdend met de technologische vooruitgang en de beschikbaarheid van middelen waarmee het geluid kan worden verminderd, in het bijzonder bij de bron."},{"id":"e9","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a4104fadc3a499dfbb656716","quote":"Wanneer fabrikanten een machine of verwant product in de handel brengen of in bedrijf stellen, waarborgen zij dat deze machine of dit verwante product overeenkomstig de essentiële gezondheids- en veiligheidseisen van bijlage III is ontworpen en gebouwd."},{"id":"e10","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-134b4650c569fd5d76d35979","quote":"Rectificatie, PB L 169, 4.7.2023, blz. 35 ((EU) 2023/1230)"},{"id":"e11","sourceId":"eu-machinery-directive-2006-42","passageId":"p-1cca5de0d8dd87bf6fa9d5bb","quote":"Zij passen die bepalingen toe met ingang van 29 december 2009."}],"actor":{"text":"Manufacturer or authorised representative of the machinery","evidenceIds":["e2"]},"action":{"text":"Must design and build the machinery so that risks from the emission of airborne noise are reduced to the lowest level, taking account of technical progress and the availability of means of reducing noise, in particular at source.","evidenceIds":["e1"]},"conditions":[{"text":"The hazard concerned exists for the machinery when it is used as intended by the manufacturer or authorised representative, or in foreseeable abnormal situations (Annex I, general principle 2).","evidenceIds":["e3"]},{"text":"If the state of the art does not allow the objective to be reached, the machinery must be designed and built to approach it as far as possible (Annex I, general principle 3).","evidenceIds":["e4"]}],"timing":[{"text":"The Directive applies up to and including 19 January 2027. Regulation (EU) 2023/1230 repeals it with effect from 20 January 2027 (Article 51(2)) and applies in general from that day; some of its articles apply on other dates (Article 54).","evidenceIds":["e5","e6"]},{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e7"]},{"text":"From 20 January 2027 the corresponding requirement is point 1.5.8 of Annex III to Regulation (EU) 2023/1230, which the manufacturer must meet under Article 10(1). Its text is the same in substance.","evidenceIds":["e8","e9"]}],"limitations":["Read in the archived Dutch consolidations of Directive 2006/42/EC and Regulation (EU) 2023/1230. Missing source: the Belgian transposition of the Directive is not archived and was not read, so the Belgian rule itself is UNKNOWN. The Directive is addressed to the Member States (Art. 29).","The archive labels Annex I passages \"Art. 29\" by inheritance; the actual place is Annex I.","A product-design duty; it is not by itself an employer inspection duty. Research proposition, not validated; empty arrays do not establish absence of other conditions or exceptions.","The correlation table in Annex XII to Regulation (EU) 2023/1230 names only points 1.1.2 to 1.1.8 of chapter 1 of Annex I. The successor point given here therefore rests on a comparison of the two archived texts, which use the same point number."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-12-29","evidenceIds":["e11"],"note":"Article 26(1): Member States apply the provisions that transpose the Directive from 29 December 2009. The quoted passages of the Directive are original text in the archived consolidation, not marked as amended. The Belgian transposition is not archived, so its own start date is not verified."},"applicationUntil":{"status":"KNOWN","value":"2027-01-20","evidenceIds":["e5","e6","e10"],"note":"Exclusive: the last day is 19 January 2027. The date is the corrected one: the archived consolidation marks it C1, for the corrigendum in OJ L 169 of 4 July 2023, p. 35."},"verifiedOn":"2026-12-25"}}
```

## lk-80c5d4b1-a16b-46c8-8d3f-7c9e24b1000e

- inputSha256: `0ed1d7e9e743339d935757914993c13dbef44f32a38c7fdd012bee67753538a4`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-2cb9fcd940e7ce337e75082a (context), eu-machinery-directive-2006-42/p-dfff77513e205385d2080f6f (cited), eu-machinery-directive-2006-42/p-a431b80d0c0a20805d0e8622 (context), eu-machinery-regulation-2023-1230/p-58f086783b2cfe1429105f78 (context), eu-machinery-regulation-2023-1230/p-26ead602469a1923ba8f064a (cited), eu-machinery-regulation-2023-1230/p-bd60525390b43d8906f5cfe8 (cited), eu-machinery-directive-2006-42/p-cf7e10c38af4cbed54665323 (context), eu-machinery-directive-2006-42/p-a0b6022b364b868c51102e32 (cited), eu-machinery-directive-2006-42/p-438178ace560d7657e1cf38e (context), eu-machinery-directive-2006-42/p-cea84b88bd5c12f44172a338 (context), eu-machinery-directive-2006-42/p-ce9350e7bf822f5194d77b1c (cited), eu-machinery-directive-2006-42/p-cb5f751fd6e265fcc1b69882 (context), eu-machinery-directive-2006-42/p-62d69c2fe0bee7b26a22ae0a (context), eu-machinery-directive-2006-42/p-b8f648b0edf8a653a62b4d25 (cited), eu-machinery-directive-2006-42/p-3b7f77a2ad009a379beb969b (context), eu-machinery-directive-2006-42/p-518fcac5968479a321e51743 (cited), eu-machinery-directive-2006-42/p-f384700e682c268c8e1cce4b (context), eu-machinery-regulation-2023-1230/p-db41a88cfdc049dcde96a703 (context), eu-machinery-regulation-2023-1230/p-134b4650c569fd5d76d35979 (cited), eu-machinery-regulation-2023-1230/p-909fa74a6da28427fa26b1fa (context), eu-machinery-regulation-2023-1230/p-ab77056e3d31317fb839b4f1 (context), eu-machinery-regulation-2023-1230/p-a06daab11490f2b92f419673 (cited), eu-machinery-regulation-2023-1230/p-675aef8eeba53e2d08597e00 (context), eu-machinery-regulation-2023-1230/p-68775b255ea1d217be81a82a (context), eu-machinery-regulation-2023-1230/p-a4104fadc3a499dfbb656716 (cited), eu-machinery-regulation-2023-1230/p-ba72fc77938e68cf91a9bcc3 (context), eu-machinery-regulation-2023-1230/p-35b3a89282b7c75593232f15 (context), eu-machinery-regulation-2023-1230/p-fc0343e1d78d56eeb3976817 (cited), eu-machinery-regulation-2023-1230/p-5bb257bcd368534227ab6449 (context), eu-machinery-directive-2006-42/p-c5d9aa3c950b8ca397067b2a (context), eu-machinery-directive-2006-42/p-1cca5de0d8dd87bf6fa9d5bb (cited), eu-machinery-directive-2006-42/p-bb8064710bb3c640aaf123ed (context)

```json
{"schemaVersion":"1.2.0","id":"lk-80c5d4b1-a16b-46c8-8d3f-7c9e24b1000e","kind":"obligation","title":"Until 19 January 2027: Machinery Directive 2006/42/EC, Annex I, point 1.7.4.1(c): the contents of the instructions must take into account both the intended use and any reasonably foreseeable misuse","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-dfff77513e205385d2080f6f","quote":"De inhoud van de gebruiksaanwijzing moet niet alleen uitgaan van het beoogde gebruik van de machine, maar tevens rekening houden met elk redelijkerwijs voorzienbaar verkeerd gebruik daarvan."},{"id":"e2","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-26ead602469a1923ba8f064a","quote":"Richtlijn 2006/42/EG wordt met ingang van ►C1 20 januari 2027 ◄ ingetrokken."},{"id":"e3","sourceId":"eu-machinery-directive-2006-42","passageId":"p-a0b6022b364b868c51102e32","quote":"De fabrikant of diens gemachtigde moet, alvorens een machine in de handel te brengen en/of in bedrijf te stellen:"},{"id":"e4","sourceId":"eu-machinery-directive-2006-42","passageId":"p-a0b6022b364b868c51102e32","quote":"zich ervan vergewissen dat deze machine in overeenstemming is met de toepasselijke, in bijlage I vermelde essentiële gezondheids- en veiligheidseisen;"},{"id":"e5","sourceId":"eu-machinery-directive-2006-42","passageId":"p-ce9350e7bf822f5194d77b1c","quote":"„fabrikant”: elke natuurlijke persoon of rechtspersoon die een onder deze richtlijn vallende machine of niet voltooide machine ontwerpt en/of produceert, en die verantwoordelijk is voor de overeenstemming van deze machine of niet voltooide machine met deze richtlijn teneinde haar onder zijn eigen naam of merk of voor eigen gebruik in de handel te brengen of voor eigen gebruik. Bij gebreke van een fabrikant die aan deze definitie voldoet, wordt elke natuurlijke of rechtspersoon die een onder deze richtlijn vallende machine of niet voltooide machine in de handel brengt of in bedrijf stelt, als fabrikant beschouwd;"},{"id":"e6","sourceId":"eu-machinery-directive-2006-42","passageId":"p-b8f648b0edf8a653a62b4d25","quote":"De beginselen van geïntegreerde veiligheid van punt 1.1.2 en de voorschriften inzake markering en gebruiksaanwijzing van de punten 1.7.3 en 1.7.4 gelden in ieder geval."},{"id":"e7","sourceId":"eu-machinery-directive-2006-42","passageId":"p-518fcac5968479a321e51743","quote":"„redelijkerwijs voorzienbaar verkeerd gebruik”: gebruik van een machine op een manier die niet in de gebruiksaanwijzing staat maar het resultaat kan zijn van gemakkelijk voorspelbaar menselijk gedrag."},{"id":"e8","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-134b4650c569fd5d76d35979","quote":"Rectificatie, PB L 169, 4.7.2023, blz. 35 ((EU) 2023/1230)"},{"id":"e9","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a06daab11490f2b92f419673","quote":"Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ ."},{"id":"e10","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a4104fadc3a499dfbb656716","quote":"De fabrikanten zien erop toe dat machines of verwante producten vergezeld gaan van de gebruiksaanwijzing en informatie die zijn vermeld in bijlage III."},{"id":"e11","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-fc0343e1d78d56eeb3976817","quote":"In de inhoud van de gebruiksaanwijzing mag niet alleen worden uitgegaan van het beoogde gebruik van machines en verwante producten, maar moet tevens rekening worden gehouden met elk redelijkerwijs voorzienbaar verkeerd gebruik daarvan."},{"id":"e12","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-bd60525390b43d8906f5cfe8","quote":"De lidstaten belemmeren niet dat producten die vóór ►C1 20 januari 2027 ◄ overeenkomstig Richtlijn 2006/42/EG in de handel zijn gebracht, op de markt worden aangeboden."},{"id":"e13","sourceId":"eu-machinery-directive-2006-42","passageId":"p-1cca5de0d8dd87bf6fa9d5bb","quote":"Zij passen die bepalingen toe met ingang van 29 december 2009."}],"actor":{"text":"Manufacturer of the machinery or its authorised representative (Article 5(1)(a)); failing a manufacturer within Article 2(i), whoever places the machinery on the market or puts it into service.","evidenceIds":["e3","e4","e5"]},"action":{"text":"Until 19 January 2027, the contents of the instructions must cover the intended use of the machinery and also take into account any reasonably foreseeable misuse of it.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The instruction requirements of point 1.7.4 apply in any case, not only when a particular hazard exists (Annex I, general principle 2).","evidenceIds":["e6"]},{"text":"Reasonably foreseeable misuse means use in a way not stated in the instructions, but which may result from readily predictable human behaviour (point 1.1.1(i)).","evidenceIds":["e7"]}],"timing":[{"text":"Last day: 19 January 2027. Regulation (EU) 2023/1230 repeals the Directive with effect from 20 January 2027 (Article 51(2); date as corrected by corrigendum C1, OJ L 169, 4.7.2023, p. 35).","evidenceIds":["e2","e8"]},{"text":"From 20 January 2027, the general application date of the Regulation (Article 54), the successor rule is Article 10(7) with Annex III, point 1.7.4.1(a), of the Regulation: the same requirement for the contents of the instructions.","evidenceIds":["e9","e10","e11"]},{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e12"]}],"limitations":["The Directive is addressed to the Member States (Article 29); the Belgian transposition is not archived and was not read, so the Belgian wording is unknown. A duty of the manufacturer is not by itself an inspection duty of an employer.","Related record on the Regulation: lk-4d9d4db1-ef4c-4129-897e-dc39028e66d6.","Source: archived Dutch consolidated texts of Directive 2006/42/EC (30 May 2026) and Regulation (EU) 2023/1230 (27 July 2026); later amendments are unknown. The archive labels Annex I passages \"Art. 29\" and Annex III passages \"Art. 6\" by inheritance; the actual place is the annex. Research proposition, not an executable compliance rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-12-29","evidenceIds":["e13"],"note":"Article 26(1) of the Directive: the Member States apply the national provisions that transpose it from 29 December 2009. The archived consolidation shows the quoted rule as original text (▼B), not as a later amendment. The Belgian transposition is not archived, so its own start date is unverified."},"applicationUntil":{"status":"KNOWN","value":"2027-01-20","evidenceIds":["e2","e8"],"note":"Exclusive; the last day is 19 January 2027. Regulation (EU) 2023/1230, Article 51(2), repeals the Directive with effect from 20 January 2027, the date as corrected by corrigendum C1."},"transitional":[{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e12"]}],"verifiedOn":"2026-12-25"}}
```

## lk-8a7b42c0-0c9d-4ad2-91b5-ade8b4e1000c

- inputSha256: `a8d6ad4fb7f64d924d9c4bd68bec4f89a07e6c728985696344990721cae2f1de`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-0e7ae0c0332a0d8cab440d8a (context), eu-machinery-directive-2006-42/p-1a7a32eed2e834f69fb9d999 (cited), eu-machinery-directive-2006-42/p-0fa5409a5c27eec422a932dc (context), eu-machinery-directive-2006-42/p-cf7e10c38af4cbed54665323 (context), eu-machinery-directive-2006-42/p-a0b6022b364b868c51102e32 (cited), eu-machinery-directive-2006-42/p-438178ace560d7657e1cf38e (context), eu-machinery-directive-2006-42/p-cea84b88bd5c12f44172a338 (context), eu-machinery-directive-2006-42/p-ce9350e7bf822f5194d77b1c (cited), eu-machinery-directive-2006-42/p-cb5f751fd6e265fcc1b69882 (context), eu-machinery-directive-2006-42/p-62d69c2fe0bee7b26a22ae0a (context), eu-machinery-directive-2006-42/p-b8f648b0edf8a653a62b4d25 (cited), eu-machinery-directive-2006-42/p-3b7f77a2ad009a379beb969b (context), eu-machinery-regulation-2023-1230/p-58f086783b2cfe1429105f78 (context), eu-machinery-regulation-2023-1230/p-26ead602469a1923ba8f064a (cited), eu-machinery-regulation-2023-1230/p-bd60525390b43d8906f5cfe8 (cited), eu-machinery-regulation-2023-1230/p-ab77056e3d31317fb839b4f1 (context), eu-machinery-regulation-2023-1230/p-a06daab11490f2b92f419673 (cited), eu-machinery-regulation-2023-1230/p-675aef8eeba53e2d08597e00 (context), eu-machinery-regulation-2023-1230/p-e0e7c4d43016511e1fcd5b60 (context), eu-machinery-regulation-2023-1230/p-f1cf743e40b136bc2d0e9af5 (cited), eu-machinery-regulation-2023-1230/p-fc53959bd4cf97f1a57c02f1 (cited), eu-machinery-regulation-2023-1230/p-8c2baed394c540d0c3698fd5 (context), eu-machinery-regulation-2023-1230/p-68775b255ea1d217be81a82a (context), eu-machinery-regulation-2023-1230/p-a4104fadc3a499dfbb656716 (cited), eu-machinery-regulation-2023-1230/p-ba72fc77938e68cf91a9bcc3 (context), eu-machinery-regulation-2023-1230/p-db41a88cfdc049dcde96a703 (context), eu-machinery-regulation-2023-1230/p-134b4650c569fd5d76d35979 (cited), eu-machinery-regulation-2023-1230/p-909fa74a6da28427fa26b1fa (context), eu-machinery-directive-2006-42/p-c5d9aa3c950b8ca397067b2a (context), eu-machinery-directive-2006-42/p-1cca5de0d8dd87bf6fa9d5bb (cited), eu-machinery-directive-2006-42/p-bb8064710bb3c640aaf123ed (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8a7b42c0-0c9d-4ad2-91b5-ade8b4e1000c","kind":"obligation","title":"Machinery starts, restarts and changes operating conditions only by a deliberate act on the designated control (Directive 2006/42/EC, Annex I, 1.2.3) (applies until 19 January 2027)","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-1a7a32eed2e834f69fb9d999","quote":"Het in werking stellen van een machine mag alleen kunnen geschieden door een opzettelijk verrichte handeling met een hiervoor bestemd bedieningsorgaan."},{"id":"e2","sourceId":"eu-machinery-directive-2006-42","passageId":"p-1a7a32eed2e834f69fb9d999","quote":"Bij machines die werken in automatische modus mag het in werking stellen, het opnieuw in werking stellen na een stilstand of het wijzigen van de bedrijfsomstandigheden, zonder ingreep kunnen plaatsvinden als dit geen gevaarlijke situatie oplevert."},{"id":"e3","sourceId":"eu-machinery-directive-2006-42","passageId":"p-a0b6022b364b868c51102e32","quote":"De fabrikant of diens gemachtigde moet, alvorens een machine in de handel te brengen en/of in bedrijf te stellen:"},{"id":"e4","sourceId":"eu-machinery-directive-2006-42","passageId":"p-a0b6022b364b868c51102e32","quote":"zich ervan vergewissen dat deze machine in overeenstemming is met de toepasselijke, in bijlage I vermelde essentiële gezondheids- en veiligheidseisen;"},{"id":"e5","sourceId":"eu-machinery-directive-2006-42","passageId":"p-ce9350e7bf822f5194d77b1c","quote":"„fabrikant”: elke natuurlijke persoon of rechtspersoon die een onder deze richtlijn vallende machine of niet voltooide machine ontwerpt en/of produceert, en die verantwoordelijk is voor de overeenstemming van deze machine of niet voltooide machine met deze richtlijn teneinde haar onder zijn eigen naam of merk of voor eigen gebruik in de handel te brengen of voor eigen gebruik. Bij gebreke van een fabrikant die aan deze definitie voldoet, wordt elke natuurlijke of rechtspersoon die een onder deze richtlijn vallende machine of niet voltooide machine in de handel brengt of in bedrijf stelt, als fabrikant beschouwd;"},{"id":"e6","sourceId":"eu-machinery-directive-2006-42","passageId":"p-1a7a32eed2e834f69fb9d999","quote":"Dezelfde eis geldt wanneer:"},{"id":"e7","sourceId":"eu-machinery-directive-2006-42","passageId":"p-1a7a32eed2e834f69fb9d999","quote":"de machine opnieuw in werking wordt gesteld na een stilstand, ongeacht de oorzaak daarvan;"},{"id":"e8","sourceId":"eu-machinery-directive-2006-42","passageId":"p-1a7a32eed2e834f69fb9d999","quote":"een belangrijke wijziging in de bedrijfsomstandigheden wordt bewerkstelligd."},{"id":"e9","sourceId":"eu-machinery-directive-2006-42","passageId":"p-1a7a32eed2e834f69fb9d999","quote":"Voorzover dit niet tot een gevaarlijke situatie leidt, mag het opnieuw in werking stellen of het wijzigen van de bedrijfsomstandigheden geschieden door een opzettelijk verrichte handeling met een ander orgaan dan het hiervoor bestemde bedieningsorgaan."},{"id":"e10","sourceId":"eu-machinery-directive-2006-42","passageId":"p-b8f648b0edf8a653a62b4d25","quote":"De verplichtingen die zijn vervat in de essentiële veiligheids- en gezondheidseisen zijn alleen van toepassing indien het gevaar in kwestie bij de betrokken machine aanwezig is wanneer deze op de door de fabrikant of diens gemachtigde bedoelde wijze, dan wel in voorzienbare abnormale omstandigheden wordt gebruikt. De beginselen van geïntegreerde veiligheid van punt 1.1.2 en de voorschriften inzake markering en gebruiksaanwijzing van de punten 1.7.3 en 1.7.4 gelden in ieder geval."},{"id":"e11","sourceId":"eu-machinery-directive-2006-42","passageId":"p-b8f648b0edf8a653a62b4d25","quote":"De in deze bijlage vermelde essentiële veiligheids- en gezondheidseisen zijn dwingend. Gezien de stand van de techniek is het evenwel mogelijk dat de daarin gestelde doelen niet kunnen worden bereikt. In dat geval moeten die doelstellingen bij het ontwerp en de bouw van de machine zoveel mogelijk worden nagestreefd."},{"id":"e12","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-26ead602469a1923ba8f064a","quote":"Richtlijn 2006/42/EG wordt met ingang van ►C1 20 januari 2027 ◄ ingetrokken."},{"id":"e13","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-bd60525390b43d8906f5cfe8","quote":"De lidstaten belemmeren niet dat producten die vóór ►C1 20 januari 2027 ◄ overeenkomstig Richtlijn 2006/42/EG in de handel zijn gebracht, op de markt worden aangeboden."},{"id":"e14","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a06daab11490f2b92f419673","quote":"Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ ."},{"id":"e15","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-f1cf743e40b136bc2d0e9af5","quote":"Het in werking stellen van de machine of het verwante product mag alleen geschieden door een opzettelijk verrichte handeling met een hiervoor bestemd bedieningsorgaan."},{"id":"e16","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-fc53959bd4cf97f1a57c02f1","quote":"de machine of het verwante product opnieuw in werking wordt gesteld na een stilstand, ongeacht de oorzaak daarvan;"},{"id":"e17","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-fc53959bd4cf97f1a57c02f1","quote":"Bij machines of verwante producten die werken in automatische modus mag het in werking stellen, het opnieuw in werking stellen na een stilstand of het wijzigen van de bedrijfsomstandigheden, zonder interventie kunnen plaatsvinden als dit geen gevaarlijke situatie oplevert."},{"id":"e18","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a4104fadc3a499dfbb656716","quote":"Wanneer fabrikanten een machine of verwant product in de handel brengen of in bedrijf stellen, waarborgen zij dat deze machine of dit verwante product overeenkomstig de essentiële gezondheids- en veiligheidseisen van bijlage III is ontworpen en gebouwd."},{"id":"e19","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-134b4650c569fd5d76d35979","quote":"Rectificatie, PB L 169, 4.7.2023, blz. 35 ((EU) 2023/1230)"},{"id":"e20","sourceId":"eu-machinery-directive-2006-42","passageId":"p-1cca5de0d8dd87bf6fa9d5bb","quote":"Zij passen die bepalingen toe met ingang van 29 december 2009."}],"actor":{"text":"Manufacturer of the machinery or its authorised representative (Article 5(1)(a)). The manufacturer is whoever designs and/or manufactures the machinery and is responsible for its conformity, including for own use; failing such a person, whoever places it on the market or puts it into service (Article 2(i)).","evidenceIds":["e3","e4","e5"]},"action":{"text":"Machinery must be designed so that it can be started only by a deliberate act on a control provided for that purpose. The same applies to restarting after a stoppage, whatever its cause, and to a significant change in the operating conditions.","evidenceIds":["e1","e6","e7","e8"]},"conditions":[{"text":"The requirement applies only if the hazard in question exists for the machinery when used as intended by the manufacturer or authorised representative, or in foreseeable abnormal situations (Annex I, General principles, point 2).","evidenceIds":["e10"]},{"text":"The essential requirements are mandatory, but where the state of the art does not allow their objectives to be reached, the machinery must be designed and constructed to approach them as far as possible (Annex I, General principles, point 3).","evidenceIds":["e11"]}],"exceptions":[{"text":"Restarting or changing the operating conditions may be done by a deliberate act on a device other than the designated control, provided this does not lead to a hazardous situation. This exception does not cover the first start.","evidenceIds":["e9"]},{"text":"For machinery working in automatic mode, starting, restarting after a stoppage or changing the operating conditions may take place without intervention, provided this does not lead to a hazardous situation.","evidenceIds":["e2"]}],"timing":[{"text":"The Directive applies up to and including 19 January 2027. Regulation (EU) 2023/1230 repeals it with effect from 20 January 2027 (Article 51(2)) and applies in general from that day; some of its articles apply on other dates (Article 54).","evidenceIds":["e12","e14"]},{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e13"]},{"text":"From 20 January 2027 the corresponding requirement is point 1.2.3 of Annex III to Regulation (EU) 2023/1230, which the manufacturer must meet under Article 10(1). Its text on starting, restarting, changing the operating conditions and automatic mode is the same in substance.","evidenceIds":["e15","e16","e17","e18"]}],"limitations":["The Directive is addressed to the Member States; the Belgian transposition is not archived and was not read, so the Belgian wording and applicability stay unknown. Product-design duties are not automatically employer inspection duties.","Not stated here: the other rules of point 1.2.3 on several starting controls and on starting or stopping in a specific sequence.","Source: archived Dutch consolidated text of Directive 2006/42/EC and archived Dutch text of Regulation (EU) 2023/1230 with corrigendum marker C1; amendments not in the archived copies stay unknown. Research proposition, not an executable compliance rule.","The correlation table in Annex XII to Regulation (EU) 2023/1230 names only points 1.1.2 to 1.1.8 of chapter 1 of Annex I. The successor point given here therefore rests on a comparison of the two archived texts, which use the same point number."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-12-29","evidenceIds":["e20"],"note":"Article 26(1): Member States apply the provisions that transpose the Directive from 29 December 2009. The quoted passages of the Directive are original text in the archived consolidation, not marked as amended. The Belgian transposition is not archived, so its own start date is not verified."},"applicationUntil":{"status":"KNOWN","value":"2027-01-20","evidenceIds":["e12","e14","e19"],"note":"Exclusive: the last day is 19 January 2027. The date is the corrected one: the archived consolidation marks it C1, for the corrigendum in OJ L 169 of 4 July 2023, p. 35."},"verifiedOn":"2026-12-25"}}
```

## lk-8db71a3f-e5a1-4bd7-9c32-a9c7d1b20005

- inputSha256: `401a74a798d04354b5f260e5fe7cdf6492fe5248217e717c7c44e41a71c4590a`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-438178ace560d7657e1cf38e (context), eu-machinery-directive-2006-42/p-e2d13af7fe20b9a96a8b174a (cited), eu-machinery-directive-2006-42/p-b78515acd07960f416cee06f (context), eu-machinery-regulation-2023-1230/p-58f086783b2cfe1429105f78 (context), eu-machinery-regulation-2023-1230/p-26ead602469a1923ba8f064a (cited), eu-machinery-regulation-2023-1230/p-bd60525390b43d8906f5cfe8 (context), eu-machinery-regulation-2023-1230/p-db41a88cfdc049dcde96a703 (context), eu-machinery-regulation-2023-1230/p-134b4650c569fd5d76d35979 (cited), eu-machinery-regulation-2023-1230/p-909fa74a6da28427fa26b1fa (context), eu-machinery-regulation-2023-1230/p-ab77056e3d31317fb839b4f1 (context), eu-machinery-regulation-2023-1230/p-a06daab11490f2b92f419673 (cited), eu-machinery-regulation-2023-1230/p-675aef8eeba53e2d08597e00 (context), eu-machinery-regulation-2023-1230/p-5f2c07b3f8c1c4072b499566 (context), eu-machinery-regulation-2023-1230/p-86de3e906779fc68a31e6e2a (cited), eu-machinery-regulation-2023-1230/p-c15c353d745fdc07e27fd082 (context), eu-machinery-directive-2006-42/p-c5d9aa3c950b8ca397067b2a (context), eu-machinery-directive-2006-42/p-1cca5de0d8dd87bf6fa9d5bb (cited), eu-machinery-directive-2006-42/p-bb8064710bb3c640aaf123ed (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8db71a3f-e5a1-4bd7-9c32-a9c7d1b20005","kind":"exception","title":"Until 19 January 2027: Machinery Directive 2006/42/EC, Article 6(3): Member States do not prevent machinery or partly completed machinery that does not conform from being shown at trade fairs, exhibitions and demonstrations, if a clearly visible sign says that it does not conform and cannot be obtained until it does, and adequate safety measures protect persons at demonstrations","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-e2d13af7fe20b9a96a8b174a","quote":"De lidstaten beletten niet dat op jaarbeurzen, tentoonstellingen, bij demonstraties enzovoort machines en niet voltooide machines die niet met deze richtlijn in overeenstemming zijn, worden tentoongesteld, mits duidelijk zichtbaar is aangegeven dat zij niet met de richtlijn in overeenstemming zijn en niet te verkrijgen zijn voordat zij met de richtlijn in overeenstemming zijn gebracht."},{"id":"e2","sourceId":"eu-machinery-directive-2006-42","passageId":"p-e2d13af7fe20b9a96a8b174a","quote":"Bij het demonstreren van dergelijke machines of niet voltooide machines die niet met de richtlijn in overeenstemming zijn gebracht, moeten bovendien toereikende veiligheidsmaatregelen worden genomen om de bescherming van personen te waarborgen."},{"id":"e3","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-26ead602469a1923ba8f064a","quote":"Richtlijn 2006/42/EG wordt met ingang van ►C1 20 januari 2027 ◄ ingetrokken."},{"id":"e4","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-134b4650c569fd5d76d35979","quote":"Rectificatie, PB L 169, 4.7.2023, blz. 35 ((EU) 2023/1230)"},{"id":"e5","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a06daab11490f2b92f419673","quote":"Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ ."},{"id":"e6","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-86de3e906779fc68a31e6e2a","quote":"De lidstaten beletten niet dat een product dat binnen het toepassingsgebied van deze verordening valt en niet met deze verordening in overeenstemming is, op jaarbeurzen of tentoonstellingen, dan wel bij demonstraties en soortgelijke evenementen, wordt tentoongesteld, mits duidelijk zichtbaar is aangegeven dat dat product niet met deze verordening in overeenstemming is en niet op de markt wordt aangeboden voordat het met deze verordening in overeenstemming is gebracht."},{"id":"e7","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-86de3e906779fc68a31e6e2a","quote":"Bij demonstraties worden alle nodige maatregelen getroffen om de bescherming van personen te waarborgen."},{"id":"e8","sourceId":"eu-machinery-directive-2006-42","passageId":"p-1cca5de0d8dd87bf6fa9d5bb","quote":"Zij passen die bepalingen toe met ingang van 29 december 2009."}],"actor":{"text":"Member States (they may not prevent the display). The text does not name who must put up the sign or take the safety measures at a demonstration.","evidenceIds":["e1","e2"]},"action":{"text":"Until 19 January 2027, Member States must not prevent machinery or partly completed machinery that does not conform to the Directive from being shown at trade fairs, exhibitions, demonstrations and the like, if it is clearly and visibly indicated that it does not conform and cannot be obtained until it has been brought into conformity. When such machinery is demonstrated, adequate safety measures must also be taken to protect persons.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"It is clearly and visibly indicated that the machinery does not conform to the Directive and cannot be obtained until it has been brought into conformity.","evidenceIds":["e1"]},{"text":"At a demonstration, adequate safety measures are taken to protect persons.","evidenceIds":["e2"]}],"timing":[{"text":"Last day: 19 January 2027. Regulation (EU) 2023/1230 repeals the Directive with effect from 20 January 2027 (Article 51(2); date as corrected by corrigendum C1, OJ L 169, 4.7.2023, p. 35).","evidenceIds":["e3","e4"]},{"text":"From 20 January 2027, the general application date of the Regulation (Article 54), the successor rule is Article 4(2) of the Regulation: Member States do not prevent the display of a non-conforming product if a visible sign says so and says that it is not made available on the market until it conforms; at demonstrations all necessary measures are taken to protect persons.","evidenceIds":["e5","e6","e7"]}],"limitations":["This is not a permission to sell non-conforming machinery or to use it on a construction site. It can matter to a construction-equipment company that shows machinery at a trade fair; workplace safety rules apply separately and are not stated here.","The Directive is addressed to the Member States (Article 29); the Belgian transposition is not archived and was not read, so the Belgian wording is unknown.","Related record on the Regulation: lk-262465c1-8c19-48a6-8d76-937aeb304e99.","Source: archived Dutch consolidated texts of Directive 2006/42/EC (30 May 2026) and Regulation (EU) 2023/1230 (27 July 2026); later amendments are unknown. The archive labels Annex I passages \"Art. 29\" and Annex III passages \"Art. 6\" by inheritance; the actual place is the annex. Research proposition, not an executable compliance rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-12-29","evidenceIds":["e8"],"note":"Article 26(1) of the Directive: the Member States apply the national provisions that transpose it from 29 December 2009. The archived consolidation shows the quoted rule as original text (▼B), not as a later amendment. The Belgian transposition is not archived, so its own start date is unverified."},"applicationUntil":{"status":"KNOWN","value":"2027-01-20","evidenceIds":["e3","e4"],"note":"Exclusive; the last day is 19 January 2027. Regulation (EU) 2023/1230, Article 51(2), repeals the Directive with effect from 20 January 2027, the date as corrected by corrigendum C1."},"verifiedOn":"2026-12-25"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### eu-machinery-directive-2006-42 p-5da66a28f104979cea5df6aa (context by lk-527d8a1b-a39d-4c72-9b56-8e21d4f9a017)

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

### eu-machinery-directive-2006-42 p-9b34c4e51d6670b2128d3835 (cited by lk-527d8a1b-a39d-4c72-9b56-8e21d4f9a017)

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

### eu-machinery-directive-2006-42 p-0e7ae0c0332a0d8cab440d8a (context by lk-527d8a1b-a39d-4c72-9b56-8e21d4f9a017, lk-8a7b42c0-0c9d-4ad2-91b5-ade8b4e1000c)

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

### eu-machinery-regulation-2023-1230 p-58f086783b2cfe1429105f78 (context by lk-527d8a1b-a39d-4c72-9b56-8e21d4f9a017, lk-56a1e8d4-a8d1-42b7-9c3e-ace8f13b000c, lk-58454ee9-6088-44fb-be9a-3a2ee249375a, lk-62fd14ae-a16b-46c8-8d3f-7c9e24b1000b, lk-6a2f147d-a39d-4c72-9b56-8e21d4f9a015, lk-6ad58e63-c959-46b1-b29d-82b11158daa9, lk-6adf1b07-73d2-48b6-9fa1-fc7ab2e1000b, lk-720a9b36-a8d1-42b7-9c3e-ace8f13b000b, lk-80c5d4b1-a16b-46c8-8d3f-7c9e24b1000e, lk-8a7b42c0-0c9d-4ad2-91b5-ade8b4e1000c, lk-8db71a3f-e5a1-4bd7-9c32-a9c7d1b20005)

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

### eu-machinery-regulation-2023-1230 p-26ead602469a1923ba8f064a (cited by lk-527d8a1b-a39d-4c72-9b56-8e21d4f9a017, lk-56a1e8d4-a8d1-42b7-9c3e-ace8f13b000c, lk-58454ee9-6088-44fb-be9a-3a2ee249375a, lk-62fd14ae-a16b-46c8-8d3f-7c9e24b1000b, lk-6a2f147d-a39d-4c72-9b56-8e21d4f9a015, lk-6ad58e63-c959-46b1-b29d-82b11158daa9, lk-6adf1b07-73d2-48b6-9fa1-fc7ab2e1000b, lk-720a9b36-a8d1-42b7-9c3e-ace8f13b000b, lk-80c5d4b1-a16b-46c8-8d3f-7c9e24b1000e, lk-8a7b42c0-0c9d-4ad2-91b5-ade8b4e1000c, lk-8db71a3f-e5a1-4bd7-9c32-a9c7d1b20005)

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

### eu-machinery-regulation-2023-1230 p-bd60525390b43d8906f5cfe8 (cited by lk-527d8a1b-a39d-4c72-9b56-8e21d4f9a017, lk-56a1e8d4-a8d1-42b7-9c3e-ace8f13b000c, lk-58454ee9-6088-44fb-be9a-3a2ee249375a, lk-62fd14ae-a16b-46c8-8d3f-7c9e24b1000b, lk-6a2f147d-a39d-4c72-9b56-8e21d4f9a015, lk-6ad58e63-c959-46b1-b29d-82b11158daa9, lk-6adf1b07-73d2-48b6-9fa1-fc7ab2e1000b, lk-720a9b36-a8d1-42b7-9c3e-ace8f13b000b, lk-80c5d4b1-a16b-46c8-8d3f-7c9e24b1000e, lk-8a7b42c0-0c9d-4ad2-91b5-ade8b4e1000c, lk-8db71a3f-e5a1-4bd7-9c32-a9c7d1b20005)

```text
Artikel 52
Overgangsbepalingen
1.
De lidstaten belemmeren niet dat producten die vóór ►C1 20 januari 2027 ◄ overeenkomstig Richtlijn 2006/42/EG in de handel zijn gebracht, op de markt worden aangeboden. Hoofdstuk VI van deze verordening is echter met ingang van ►C1 19 juli 2023 ◄ in plaats van artikel 11 van Richtlijn 2006/42/EG van overeenkomstige toepassing op dergelijke producten, met inbegrip van producten waarvoor al een procedure overeenkomstig dat artikel is ingeleid.
2.
Certificaten van EG-typeonderzoek en goedkeuringsbesluiten die overeenkomstig artikel 12 van Richtlijn 2006/42/EG zijn afgegeven, blijven geldig totdat zij verstrijken.
```

### eu-machinery-directive-2006-42 p-cf7e10c38af4cbed54665323 (context by lk-527d8a1b-a39d-4c72-9b56-8e21d4f9a017, lk-56a1e8d4-a8d1-42b7-9c3e-ace8f13b000c, lk-58454ee9-6088-44fb-be9a-3a2ee249375a, lk-62fd14ae-a16b-46c8-8d3f-7c9e24b1000b, lk-6ad58e63-c959-46b1-b29d-82b11158daa9, lk-6adf1b07-73d2-48b6-9fa1-fc7ab2e1000b, lk-720a9b36-a8d1-42b7-9c3e-ace8f13b000b, lk-80c5d4b1-a16b-46c8-8d3f-7c9e24b1000e, lk-8a7b42c0-0c9d-4ad2-91b5-ade8b4e1000c)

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

### eu-machinery-directive-2006-42 p-a0b6022b364b868c51102e32 (cited by lk-527d8a1b-a39d-4c72-9b56-8e21d4f9a017, lk-56a1e8d4-a8d1-42b7-9c3e-ace8f13b000c, lk-58454ee9-6088-44fb-be9a-3a2ee249375a, lk-62fd14ae-a16b-46c8-8d3f-7c9e24b1000b, lk-6ad58e63-c959-46b1-b29d-82b11158daa9, lk-6adf1b07-73d2-48b6-9fa1-fc7ab2e1000b, lk-720a9b36-a8d1-42b7-9c3e-ace8f13b000b, lk-80c5d4b1-a16b-46c8-8d3f-7c9e24b1000e, lk-8a7b42c0-0c9d-4ad2-91b5-ade8b4e1000c)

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

### eu-machinery-directive-2006-42 p-438178ace560d7657e1cf38e (context by lk-527d8a1b-a39d-4c72-9b56-8e21d4f9a017, lk-56a1e8d4-a8d1-42b7-9c3e-ace8f13b000c, lk-58454ee9-6088-44fb-be9a-3a2ee249375a, lk-62fd14ae-a16b-46c8-8d3f-7c9e24b1000b, lk-6ad58e63-c959-46b1-b29d-82b11158daa9, lk-6adf1b07-73d2-48b6-9fa1-fc7ab2e1000b, lk-720a9b36-a8d1-42b7-9c3e-ace8f13b000b, lk-80c5d4b1-a16b-46c8-8d3f-7c9e24b1000e, lk-8a7b42c0-0c9d-4ad2-91b5-ade8b4e1000c, lk-8db71a3f-e5a1-4bd7-9c32-a9c7d1b20005)

```text
4.
Wanneer de machines ook vallen onder andere richtlijnen, die betrekking hebben op andere aspecten en voorzien in het aanbrengen van de CE-markering, wordt door deze markering aangegeven dat de machines ook aan die andere richtlijnen voldoen.
Wanneer de fabrikant of diens gemachtigde op grond van een of meer van die richtlijnen echter gedurende een overgangsperiode de toe te passen regeling kan kiezen, wordt door de CE-markering uitsluitend aangegeven dat de machine in overeenstemming is met de bepalingen van de door de fabrikant of diens gemachtigde toegepaste richtlijnen. De verwijzingen naar de toegepaste richtlijnen, zoals in het Publicatieblad van de Europese Unie bekendgemaakt, moeten in de EG-verklaring van overeenstemming worden vermeld.
```

### eu-machinery-directive-2006-42 p-cea84b88bd5c12f44172a338 (cited by lk-527d8a1b-a39d-4c72-9b56-8e21d4f9a017, lk-58454ee9-6088-44fb-be9a-3a2ee249375a, lk-6a2f147d-a39d-4c72-9b56-8e21d4f9a015, lk-6ad58e63-c959-46b1-b29d-82b11158daa9, lk-6adf1b07-73d2-48b6-9fa1-fc7ab2e1000b, lk-80c5d4b1-a16b-46c8-8d3f-7c9e24b1000e, lk-8a7b42c0-0c9d-4ad2-91b5-ade8b4e1000c)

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

### eu-machinery-directive-2006-42 p-ce9350e7bf822f5194d77b1c (cited by lk-527d8a1b-a39d-4c72-9b56-8e21d4f9a017, lk-58454ee9-6088-44fb-be9a-3a2ee249375a, lk-6a2f147d-a39d-4c72-9b56-8e21d4f9a015, lk-6ad58e63-c959-46b1-b29d-82b11158daa9, lk-6adf1b07-73d2-48b6-9fa1-fc7ab2e1000b, lk-80c5d4b1-a16b-46c8-8d3f-7c9e24b1000e, lk-8a7b42c0-0c9d-4ad2-91b5-ade8b4e1000c)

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

### eu-machinery-directive-2006-42 p-cb5f751fd6e265fcc1b69882 (context by lk-527d8a1b-a39d-4c72-9b56-8e21d4f9a017, lk-58454ee9-6088-44fb-be9a-3a2ee249375a, lk-6ad58e63-c959-46b1-b29d-82b11158daa9, lk-6adf1b07-73d2-48b6-9fa1-fc7ab2e1000b, lk-80c5d4b1-a16b-46c8-8d3f-7c9e24b1000e, lk-8a7b42c0-0c9d-4ad2-91b5-ade8b4e1000c)

```text
Artikel 3
Bijzondere richtlijnen
Wanneer voor machines de in bijlage I bedoelde gevaren al geheel of gedeeltelijk en meer specifiek door andere communautaire richtlijnen worden bestreken, is de onderhavige richtlijn, wat betreft bovengenoemde gevaren, vanaf de toepassingsdatum van die andere richtlijnen niet of niet langer van toepassing op die machines.
```

### eu-machinery-directive-2006-42 p-62d69c2fe0bee7b26a22ae0a (context by lk-527d8a1b-a39d-4c72-9b56-8e21d4f9a017, lk-56a1e8d4-a8d1-42b7-9c3e-ace8f13b000c, lk-62fd14ae-a16b-46c8-8d3f-7c9e24b1000b, lk-6adf1b07-73d2-48b6-9fa1-fc7ab2e1000b, lk-720a9b36-a8d1-42b7-9c3e-ace8f13b000b, lk-80c5d4b1-a16b-46c8-8d3f-7c9e24b1000e, lk-8a7b42c0-0c9d-4ad2-91b5-ade8b4e1000c)

```text
Artikel 28
Inwerkingtreding
Deze richtlijn treedt in werking op de twintigste dag volgende op die van haar bekendmaking in het Publicatieblad van de Europese Unie.
```

### eu-machinery-directive-2006-42 p-b8f648b0edf8a653a62b4d25 (cited by lk-527d8a1b-a39d-4c72-9b56-8e21d4f9a017, lk-56a1e8d4-a8d1-42b7-9c3e-ace8f13b000c, lk-62fd14ae-a16b-46c8-8d3f-7c9e24b1000b, lk-6adf1b07-73d2-48b6-9fa1-fc7ab2e1000b, lk-720a9b36-a8d1-42b7-9c3e-ace8f13b000b, lk-80c5d4b1-a16b-46c8-8d3f-7c9e24b1000e, lk-8a7b42c0-0c9d-4ad2-91b5-ade8b4e1000c)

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

### eu-machinery-directive-2006-42 p-3b7f77a2ad009a379beb969b (context by lk-527d8a1b-a39d-4c72-9b56-8e21d4f9a017, lk-56a1e8d4-a8d1-42b7-9c3e-ace8f13b000c, lk-62fd14ae-a16b-46c8-8d3f-7c9e24b1000b, lk-6adf1b07-73d2-48b6-9fa1-fc7ab2e1000b, lk-720a9b36-a8d1-42b7-9c3e-ace8f13b000b, lk-80c5d4b1-a16b-46c8-8d3f-7c9e24b1000e, lk-8a7b42c0-0c9d-4ad2-91b5-ade8b4e1000c)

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

### eu-machinery-regulation-2023-1230 p-db41a88cfdc049dcde96a703 (context by lk-527d8a1b-a39d-4c72-9b56-8e21d4f9a017, lk-56a1e8d4-a8d1-42b7-9c3e-ace8f13b000c, lk-58454ee9-6088-44fb-be9a-3a2ee249375a, lk-62fd14ae-a16b-46c8-8d3f-7c9e24b1000b, lk-6a2f147d-a39d-4c72-9b56-8e21d4f9a015, lk-6ad58e63-c959-46b1-b29d-82b11158daa9, lk-6adf1b07-73d2-48b6-9fa1-fc7ab2e1000b, lk-720a9b36-a8d1-42b7-9c3e-ace8f13b000b, lk-80c5d4b1-a16b-46c8-8d3f-7c9e24b1000e, lk-8a7b42c0-0c9d-4ad2-91b5-ade8b4e1000c, lk-8db71a3f-e5a1-4bd7-9c32-a9c7d1b20005)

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

### eu-machinery-regulation-2023-1230 p-134b4650c569fd5d76d35979 (cited by lk-527d8a1b-a39d-4c72-9b56-8e21d4f9a017, lk-56a1e8d4-a8d1-42b7-9c3e-ace8f13b000c, lk-58454ee9-6088-44fb-be9a-3a2ee249375a, lk-62fd14ae-a16b-46c8-8d3f-7c9e24b1000b, lk-6a2f147d-a39d-4c72-9b56-8e21d4f9a015, lk-6ad58e63-c959-46b1-b29d-82b11158daa9, lk-6adf1b07-73d2-48b6-9fa1-fc7ab2e1000b, lk-720a9b36-a8d1-42b7-9c3e-ace8f13b000b, lk-80c5d4b1-a16b-46c8-8d3f-7c9e24b1000e, lk-8a7b42c0-0c9d-4ad2-91b5-ade8b4e1000c, lk-8db71a3f-e5a1-4bd7-9c32-a9c7d1b20005)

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

### eu-machinery-regulation-2023-1230 p-909fa74a6da28427fa26b1fa (context by lk-527d8a1b-a39d-4c72-9b56-8e21d4f9a017, lk-56a1e8d4-a8d1-42b7-9c3e-ace8f13b000c, lk-58454ee9-6088-44fb-be9a-3a2ee249375a, lk-62fd14ae-a16b-46c8-8d3f-7c9e24b1000b, lk-6a2f147d-a39d-4c72-9b56-8e21d4f9a015, lk-6ad58e63-c959-46b1-b29d-82b11158daa9, lk-6adf1b07-73d2-48b6-9fa1-fc7ab2e1000b, lk-720a9b36-a8d1-42b7-9c3e-ace8f13b000b, lk-80c5d4b1-a16b-46c8-8d3f-7c9e24b1000e, lk-8a7b42c0-0c9d-4ad2-91b5-ade8b4e1000c, lk-8db71a3f-e5a1-4bd7-9c32-a9c7d1b20005)

```text
Artikel 1
Onderwerp
In deze verordening worden gezondheids- en veiligheidseisen vastgesteld voor het ontwerp en de bouw van machines, verwante producten en niet voltooide machines opdat deze op de markt kunnen worden aangeboden en in bedrijf kunnen worden gesteld, terwijl tegelijkertijd een hoog niveau van bescherming van de gezondheid en veiligheid van personen, met name consumenten en professionele gebruikers, en indien passend huisdieren en eigendommen, alsook in voorkomend geval van het milieu wordt gewaarborgd. In deze verordening worden ook voorschriften vastgesteld voor het vrije verkeer van producten die binnen het toepassingsgebied van deze verordening vallen, in de Unie.
```

### eu-machinery-regulation-2023-1230 p-ab77056e3d31317fb839b4f1 (context by lk-527d8a1b-a39d-4c72-9b56-8e21d4f9a017, lk-56a1e8d4-a8d1-42b7-9c3e-ace8f13b000c, lk-58454ee9-6088-44fb-be9a-3a2ee249375a, lk-62fd14ae-a16b-46c8-8d3f-7c9e24b1000b, lk-6a2f147d-a39d-4c72-9b56-8e21d4f9a015, lk-6ad58e63-c959-46b1-b29d-82b11158daa9, lk-6adf1b07-73d2-48b6-9fa1-fc7ab2e1000b, lk-720a9b36-a8d1-42b7-9c3e-ace8f13b000b, lk-80c5d4b1-a16b-46c8-8d3f-7c9e24b1000e, lk-8a7b42c0-0c9d-4ad2-91b5-ade8b4e1000c, lk-8db71a3f-e5a1-4bd7-9c32-a9c7d1b20005)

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

### eu-machinery-regulation-2023-1230 p-a06daab11490f2b92f419673 (cited by lk-527d8a1b-a39d-4c72-9b56-8e21d4f9a017, lk-56a1e8d4-a8d1-42b7-9c3e-ace8f13b000c, lk-58454ee9-6088-44fb-be9a-3a2ee249375a, lk-62fd14ae-a16b-46c8-8d3f-7c9e24b1000b, lk-6a2f147d-a39d-4c72-9b56-8e21d4f9a015, lk-6ad58e63-c959-46b1-b29d-82b11158daa9, lk-6adf1b07-73d2-48b6-9fa1-fc7ab2e1000b, lk-720a9b36-a8d1-42b7-9c3e-ace8f13b000b, lk-80c5d4b1-a16b-46c8-8d3f-7c9e24b1000e, lk-8a7b42c0-0c9d-4ad2-91b5-ade8b4e1000c, lk-8db71a3f-e5a1-4bd7-9c32-a9c7d1b20005)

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

### eu-machinery-regulation-2023-1230 p-675aef8eeba53e2d08597e00 (context by lk-527d8a1b-a39d-4c72-9b56-8e21d4f9a017, lk-56a1e8d4-a8d1-42b7-9c3e-ace8f13b000c, lk-58454ee9-6088-44fb-be9a-3a2ee249375a, lk-62fd14ae-a16b-46c8-8d3f-7c9e24b1000b, lk-6a2f147d-a39d-4c72-9b56-8e21d4f9a015, lk-6ad58e63-c959-46b1-b29d-82b11158daa9, lk-6adf1b07-73d2-48b6-9fa1-fc7ab2e1000b, lk-720a9b36-a8d1-42b7-9c3e-ace8f13b000b, lk-80c5d4b1-a16b-46c8-8d3f-7c9e24b1000e, lk-8a7b42c0-0c9d-4ad2-91b5-ade8b4e1000c, lk-8db71a3f-e5a1-4bd7-9c32-a9c7d1b20005)

```text
artikel 50, lid 1, met ingang van ►C1 20 oktober 2026 ◄ ;
c)
```

### eu-machinery-regulation-2023-1230 p-68775b255ea1d217be81a82a (context by lk-527d8a1b-a39d-4c72-9b56-8e21d4f9a017, lk-56a1e8d4-a8d1-42b7-9c3e-ace8f13b000c, lk-58454ee9-6088-44fb-be9a-3a2ee249375a, lk-62fd14ae-a16b-46c8-8d3f-7c9e24b1000b, lk-6ad58e63-c959-46b1-b29d-82b11158daa9, lk-6adf1b07-73d2-48b6-9fa1-fc7ab2e1000b, lk-720a9b36-a8d1-42b7-9c3e-ace8f13b000b, lk-80c5d4b1-a16b-46c8-8d3f-7c9e24b1000e, lk-8a7b42c0-0c9d-4ad2-91b5-ade8b4e1000c)

```text
Artikel 9
Specifieke harmonisatiewetgeving van de Unie
Indien voor bepaalde producten die binnen het toepassingsgebied van deze verordening vallen, de risico’s die met de essentiële gezondheids- en veiligheidseisen van bijlage III worden aangepakt volledig of gedeeltelijk vallen onder harmonisatiewetgeving van de Unie die specifieker is dan deze verordening, is deze verordening niet van toepassing op dat product voor zover dergelijke risico’s onder die specifieke Uniewetgeving vallen.
HOOFDSTUK II
VERPLICHTINGEN VAN MARKTDEELNEMERS
```

### eu-machinery-regulation-2023-1230 p-a4104fadc3a499dfbb656716 (cited by lk-527d8a1b-a39d-4c72-9b56-8e21d4f9a017, lk-56a1e8d4-a8d1-42b7-9c3e-ace8f13b000c, lk-58454ee9-6088-44fb-be9a-3a2ee249375a, lk-62fd14ae-a16b-46c8-8d3f-7c9e24b1000b, lk-6ad58e63-c959-46b1-b29d-82b11158daa9, lk-6adf1b07-73d2-48b6-9fa1-fc7ab2e1000b, lk-720a9b36-a8d1-42b7-9c3e-ace8f13b000b, lk-80c5d4b1-a16b-46c8-8d3f-7c9e24b1000e, lk-8a7b42c0-0c9d-4ad2-91b5-ade8b4e1000c)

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

### eu-machinery-regulation-2023-1230 p-ba72fc77938e68cf91a9bcc3 (cited by lk-527d8a1b-a39d-4c72-9b56-8e21d4f9a017, lk-56a1e8d4-a8d1-42b7-9c3e-ace8f13b000c, lk-58454ee9-6088-44fb-be9a-3a2ee249375a, lk-62fd14ae-a16b-46c8-8d3f-7c9e24b1000b, lk-6a2f147d-a39d-4c72-9b56-8e21d4f9a015, lk-6ad58e63-c959-46b1-b29d-82b11158daa9, lk-6adf1b07-73d2-48b6-9fa1-fc7ab2e1000b, lk-720a9b36-a8d1-42b7-9c3e-ace8f13b000b, lk-80c5d4b1-a16b-46c8-8d3f-7c9e24b1000e, lk-8a7b42c0-0c9d-4ad2-91b5-ade8b4e1000c)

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

### eu-machinery-regulation-2023-1230 p-408fbc5a955f22c12f08ff08 (context by lk-527d8a1b-a39d-4c72-9b56-8e21d4f9a017)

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

### eu-machinery-regulation-2023-1230 p-e0e7c4d43016511e1fcd5b60 (cited by lk-527d8a1b-a39d-4c72-9b56-8e21d4f9a017, lk-8a7b42c0-0c9d-4ad2-91b5-ade8b4e1000c)

```text
wijzigingen van de instellingen of regels die door de machine of het verwante product of door de bedieners worden gegenereerd, ook in de leerfase van de machine of het verwante product, moeten worden voorkomen indien dergelijke wijzigingen tot gevaarlijke situaties zouden kunnen leiden;
d)
het stopzetten van de machine of het verwante product mag niet worden verhinderd indien de stopopdracht reeds is gegeven;
e)
geen enkel bewegend deel van de machine of het verwante product en geen enkel stuk dat door de machine of het verwante product wordt vastgehouden mag vallen of worden uitgeworpen;
f)
het automatisch of manueel stopzetten van enig bewegend deel mag niet worden gehinderd;
g)
de beveiligingsinrichtingen moeten volkomen functioneel blijven of een opdracht tot stopzetten geven;
h)
de veiligheidsgerelateerde elementen van het besturingssysteem gelden op een coherente wijze voor een samenstel van machines of verwante producten, of deels voltooide machines of een combinatie daarvan.
In het geval van draadloze besturing mag een storing in de communicatie of verbinding of een gebrekkige verbinding niet tot een gevaarlijke situatie leiden.
1.2.2. Bedieningsorganen
De bedieningsorganen moeten:
a)
duidelijk zichtbaar en herkenbaar zijn en, waar nodig, voorzien zijn van pictogrammen;
b)
zodanig zijn geplaatst dat de bediening veilig, zonder aarzeling of tijdverlies en zonder misverstand kan gebeuren;
c)
zodanig zijn ontworpen dat er een logisch verband bestaat tussen de beweging van het bedieningsorgaan en het bewerkstelligde effect;
```

### eu-machinery-regulation-2023-1230 p-f1cf743e40b136bc2d0e9af5 (cited by lk-527d8a1b-a39d-4c72-9b56-8e21d4f9a017, lk-8a7b42c0-0c9d-4ad2-91b5-ade8b4e1000c)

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

### eu-machinery-directive-2006-42 p-c5d9aa3c950b8ca397067b2a (context by lk-527d8a1b-a39d-4c72-9b56-8e21d4f9a017, lk-56a1e8d4-a8d1-42b7-9c3e-ace8f13b000c, lk-58454ee9-6088-44fb-be9a-3a2ee249375a, lk-62fd14ae-a16b-46c8-8d3f-7c9e24b1000b, lk-6a2f147d-a39d-4c72-9b56-8e21d4f9a015, lk-6ad58e63-c959-46b1-b29d-82b11158daa9, lk-6adf1b07-73d2-48b6-9fa1-fc7ab2e1000b, lk-720a9b36-a8d1-42b7-9c3e-ace8f13b000b, lk-80c5d4b1-a16b-46c8-8d3f-7c9e24b1000e, lk-8a7b42c0-0c9d-4ad2-91b5-ade8b4e1000c, lk-8db71a3f-e5a1-4bd7-9c32-a9c7d1b20005)

```text
Artikel 25
Intrekking
▼C1
Richtlijn 98/37/EG wordt ingetrokken met ingang van 29 december 2009.
▼B
Verwijzingen naar de ingetrokken richtlijn gelden als verwijzingen naar deze richtlijn en worden gelezen volgens de concordantietabel in bijlage XII.
```

### eu-machinery-directive-2006-42 p-1cca5de0d8dd87bf6fa9d5bb (cited by lk-527d8a1b-a39d-4c72-9b56-8e21d4f9a017, lk-56a1e8d4-a8d1-42b7-9c3e-ace8f13b000c, lk-58454ee9-6088-44fb-be9a-3a2ee249375a, lk-62fd14ae-a16b-46c8-8d3f-7c9e24b1000b, lk-6a2f147d-a39d-4c72-9b56-8e21d4f9a015, lk-6ad58e63-c959-46b1-b29d-82b11158daa9, lk-6adf1b07-73d2-48b6-9fa1-fc7ab2e1000b, lk-720a9b36-a8d1-42b7-9c3e-ace8f13b000b, lk-80c5d4b1-a16b-46c8-8d3f-7c9e24b1000e, lk-8a7b42c0-0c9d-4ad2-91b5-ade8b4e1000c, lk-8db71a3f-e5a1-4bd7-9c32-a9c7d1b20005)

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

### eu-machinery-directive-2006-42 p-bb8064710bb3c640aaf123ed (context by lk-527d8a1b-a39d-4c72-9b56-8e21d4f9a017, lk-56a1e8d4-a8d1-42b7-9c3e-ace8f13b000c, lk-58454ee9-6088-44fb-be9a-3a2ee249375a, lk-62fd14ae-a16b-46c8-8d3f-7c9e24b1000b, lk-6a2f147d-a39d-4c72-9b56-8e21d4f9a015, lk-6ad58e63-c959-46b1-b29d-82b11158daa9, lk-6adf1b07-73d2-48b6-9fa1-fc7ab2e1000b, lk-720a9b36-a8d1-42b7-9c3e-ace8f13b000b, lk-80c5d4b1-a16b-46c8-8d3f-7c9e24b1000e, lk-8a7b42c0-0c9d-4ad2-91b5-ade8b4e1000c, lk-8db71a3f-e5a1-4bd7-9c32-a9c7d1b20005)

```text
Artikel 27
Uitzondering
De lidstaten kunnen tot 29 juni 2011 het op de markt brengen en in bedrijf stellen toestaan van draagbare bevestigingswerktuigen met explosieve lading en andere slagwerktuigen die in overeenstemming zijn met de op de datum van aanneming van deze richtlijn vigerende nationale voorschriften.
```

### eu-machinery-directive-2006-42 p-43266a902fd890552970d989 (cited by lk-56a1e8d4-a8d1-42b7-9c3e-ace8f13b000c, lk-720a9b36-a8d1-42b7-9c3e-ace8f13b000b)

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

### eu-machinery-directive-2006-42 p-0e1800d9f796e8464e77d84d (cited by lk-56a1e8d4-a8d1-42b7-9c3e-ace8f13b000c, lk-62fd14ae-a16b-46c8-8d3f-7c9e24b1000b, lk-720a9b36-a8d1-42b7-9c3e-ace8f13b000b)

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

### eu-machinery-directive-2006-42 p-06b60c2787da4c26788d3313 (cited by lk-56a1e8d4-a8d1-42b7-9c3e-ace8f13b000c, lk-62fd14ae-a16b-46c8-8d3f-7c9e24b1000b)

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

### eu-machinery-regulation-2023-1230 p-c95e66708ef7f6d4b682fb15 (cited by lk-56a1e8d4-a8d1-42b7-9c3e-ace8f13b000c, lk-720a9b36-a8d1-42b7-9c3e-ace8f13b000b)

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

### eu-machinery-regulation-2023-1230 p-92a77505c3bca1aef3ad2568 (cited by lk-56a1e8d4-a8d1-42b7-9c3e-ace8f13b000c, lk-62fd14ae-a16b-46c8-8d3f-7c9e24b1000b, lk-720a9b36-a8d1-42b7-9c3e-ace8f13b000b)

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

### eu-machinery-regulation-2023-1230 p-946f9927cb84d95cde968eca (cited by lk-56a1e8d4-a8d1-42b7-9c3e-ace8f13b000c, lk-62fd14ae-a16b-46c8-8d3f-7c9e24b1000b)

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

### eu-machinery-directive-2006-42 p-0fdce880c5fcfa0a7dfd9682 (context by lk-58454ee9-6088-44fb-be9a-3a2ee249375a, lk-6ad58e63-c959-46b1-b29d-82b11158daa9)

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

### eu-machinery-directive-2006-42 p-bcaa06f19095a013db244e84 (cited by lk-58454ee9-6088-44fb-be9a-3a2ee249375a, lk-6a2f147d-a39d-4c72-9b56-8e21d4f9a015, lk-6ad58e63-c959-46b1-b29d-82b11158daa9)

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

### eu-machinery-regulation-2023-1230 p-817127f1b6d13ffc79ccd89e (cited by lk-58454ee9-6088-44fb-be9a-3a2ee249375a, lk-6a2f147d-a39d-4c72-9b56-8e21d4f9a015)

```text
Artikel 11
Verplichtingen van fabrikanten van niet voltooide machines
1.
Wanneer fabrikanten een niet voltooide machine in de handel brengen, waarborgen zij dat deze overeenkomstig de relevante essentiële gezondheids- en veiligheidseisen van bijlage III is ontworpen en gebouwd.
2.
Alvorens niet voltooide machines in de handel te brengen, stellen fabrikanten de in bijlage IV, deel B, beschreven technische documentatie op.
Wanneer in de in bijlage IV, deel B, beschreven technische documentatie is aangetoond dat een niet voltooide machine voldoet aan de relevante essentiële veiligheids- en gezondheidseisen van bijlage III, stellen fabrikanten de EU-inbouwverklaring op overeenkomstig artikel 22.
3.
De fabrikanten houden de technische documentatie en de EU-inbouwverklaring gedurende ten minste tien jaar nadat de niet voltooide machine in de handel is gebracht ter beschikking van de markttoezichtautoriteiten. In voorkomend geval wordt de in de technische documentatie opgenomen broncode of programmeerlogica op een met redenen omkleed verzoek ter beschikking gesteld van de bevoegde nationale autoriteiten, mits zij die broncode of programmeerlogica nodig hebben om de overeenstemming met de relevante essentiële gezondheids- en veiligheidseisen van bijlage III te controleren.
4.
Fabrikanten zorgen ervoor dat zij beschikken over procedures om de conformiteit van een in serie geproduceerde niet voltooide machine met deze verordening te blijven waarborgen. Er wordt terdege rekening gehouden met veranderingen in het productieproces, het ontwerp of de kenmerken van de niet voltooide machine en veranderingen in de geharmoniseerde normen, in andere technische specificaties of in de gemeenschappelijke specificaties als bedoeld in artikel 20, die als referentie dienen om de conformiteit van een niet voltooide machine te verklaren of te verifiëren.
5.
De fabrikanten zorgen ervoor dat op de niet voltooide machines die zij in de handel brengen, minstens een aanduiding van de niet voltooide machine, het bouwjaar, dat wil zeggen het jaar waarin het productieproces werd afgerond, het model en de serie of het type en elk bestaand partij- of serienummer, dan wel een ander bestaand identificatiemiddel, is aangebracht, of wanneer dit door de omvang of aard van de niet voltooide machine niet mogelijk is, dat de vereiste informatie op de verpakking of in een bij de niet voltooide machine gevoegd document is vermeld.
6.
De fabrikanten vermelden hun naam, geregistreerde handelsnaam of geregistreerd handelsmerk en hun postadres en website, e-mailadres of andere digitale contactgegevens waarop zij bereikbaar zijn op de niet voltooide machine, of wanneer dit niet mogelijk is, op de verpakking of in een bij de niet voltooide machine gevoegd document. Het adres vermeldt één plaats waar contact kan worden opgenomen met de fabrikant. De contactgegevens worden gesteld in een taal die de persoon die de niet voltooide machine in een machine inbouwt, en de markttoezichtautoriteiten gemakkelijk kunnen begrijpen.
7.
Fabrikanten zorgen ervoor dat de niet voltooide machine vergezeld gaat van de montagehandleiding in bijlage XI.
De montagehandleiding mag door de fabrikant worden verstrekt in digitaal formaat.
Wanneer de montagehandleiding wordt verstrekt in digitaal formaat, doet de fabrikant het volgende:
a)
```

### eu-machinery-regulation-2023-1230 p-d6e27feaf97c585fc3c516e5 (context by lk-58454ee9-6088-44fb-be9a-3a2ee249375a, lk-6ad58e63-c959-46b1-b29d-82b11158daa9)

```text
Artikel 4, leden 3 en 4
—
```

### eu-machinery-regulation-2023-1230 p-d5072c7a6acb91fca4925def (cited by lk-58454ee9-6088-44fb-be9a-3a2ee249375a, lk-6ad58e63-c959-46b1-b29d-82b11158daa9)

```text
Artikel 5
Artikelen 10 en 11
```

### eu-machinery-regulation-2023-1230 p-f970889395a0d42e68706bbe (context by lk-58454ee9-6088-44fb-be9a-3a2ee249375a, lk-6ad58e63-c959-46b1-b29d-82b11158daa9)

```text
Artikel 6
```

### eu-machinery-directive-2006-42 p-83e0879684a386f15cd6a26a (cited by lk-62fd14ae-a16b-46c8-8d3f-7c9e24b1000b)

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

### eu-machinery-directive-2006-42 p-2cb9fcd940e7ce337e75082a (context by lk-62fd14ae-a16b-46c8-8d3f-7c9e24b1000b, lk-80c5d4b1-a16b-46c8-8d3f-7c9e24b1000e)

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

### eu-machinery-regulation-2023-1230 p-35b3a89282b7c75593232f15 (context by lk-62fd14ae-a16b-46c8-8d3f-7c9e24b1000b, lk-80c5d4b1-a16b-46c8-8d3f-7c9e24b1000e)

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

### eu-machinery-directive-2006-42 p-714b1e2d02c98a6600f7bfe6 (context by lk-6a2f147d-a39d-4c72-9b56-8e21d4f9a015)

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

### eu-machinery-directive-2006-42 p-c916cc9bf09ef413d5277737 (cited by lk-6a2f147d-a39d-4c72-9b56-8e21d4f9a015)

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

### eu-machinery-directive-2006-42 p-b74e077bb31d691715595e41 (context by lk-6a2f147d-a39d-4c72-9b56-8e21d4f9a015)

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

### eu-machinery-directive-2006-42 p-4d4234b5a2521172750695ef (context by lk-6a2f147d-a39d-4c72-9b56-8e21d4f9a015)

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

### eu-machinery-directive-2006-42 p-682550577e12b75390a5819a (cited by lk-6a2f147d-a39d-4c72-9b56-8e21d4f9a015)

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

### eu-machinery-directive-2006-42 p-9013f8c77a19a98c1a4d2aba (context by lk-6a2f147d-a39d-4c72-9b56-8e21d4f9a015)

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

### eu-machinery-directive-2006-42 p-165a0960e5787b5dfc9dbb52 (context by lk-6a2f147d-a39d-4c72-9b56-8e21d4f9a015)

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

### eu-machinery-directive-2006-42 p-d072b41dd7eb81ac3a8e47cf (cited by lk-6a2f147d-a39d-4c72-9b56-8e21d4f9a015)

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

### eu-machinery-directive-2006-42 p-ab43fd43555fe8f7b0e3a9bf (context by lk-6a2f147d-a39d-4c72-9b56-8e21d4f9a015)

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

### eu-machinery-regulation-2023-1230 p-e0d0a91bb6a3937aacdbac87 (cited by lk-6a2f147d-a39d-4c72-9b56-8e21d4f9a015)

```text
op de niet voltooide machine of, wanneer dit niet mogelijk is, op de verpakking ervan of in een begeleidend document aangeven hoe de digitale montagehandleiding kan worden geraadpleegd;
b)
de gebruiksaanwijzing ter beschikking stellen in een formaat dat de persoon die de niet voltooide machine in een machine inbouwt, in staat stelt de montagehandleiding af te drukken, te downloaden en op een elektronisch apparaat op te slaan zodat hij of zij deze te allen tijde kan raadplegen, met name bij een storing van de niet voltooide machine; dit vereiste geldt ook wanneer de montagehandleiding is geïntegreerd in de software van de niet voltooide machine;
c)
de montagehandleiding online toegankelijk maken gedurende ten minste tien jaar nadat de niet voltooide machine in de handel is gebracht.
Indien de persoon die de niet voltooide machine in een machine inbouwt hierom verzoekt op het ogenblik van aankoop, verstrekt de fabrikant de montagehandleiding echter binnen een maand kosteloos op papier.
De montagehandleiding wordt opgesteld in een voor de persoon die de niet voltooide machine in een machine inbouwt, gemakkelijk te begrijpen taal, zoals bepaald door de betrokken lidstaat, en is duidelijk, begrijpelijk en leesbaar.
8.
De fabrikanten zorgen ervoor dat de niet voltooide machine vergezeld gaat van de in bijlage V, deel B, beschreven EU-inbouwverklaring of, als alternatief, vermelden zij het internetadres waarop of de machineleesbare code waarmee die EU-inbouwverklaring kan worden geraadpleegd in de montagehandleiding als bepaald in bijlage XI.
Digitale EU-inbouwverklaringen worden online toegankelijk gemaakt gedurende ten minste tien jaar nadat de niet voltooide machine in de handel is gebracht.
9.
Fabrikanten die van mening zijn of redenen hebben om aan te nemen dat een door hen in de handel gebrachte niet voltooide machine niet in overeenstemming is met deze verordening, nemen onmiddellijk de nodige corrigerende maatregelen om die niet voltooide machine in overeenstemming te brengen, uit de handel te nemen of terug te roepen, zoals van toepassing. Indien de niet voltooide machine een risico oplevert in verband met de relevante essentiële gezondheids- en veiligheidseisen, brengen de fabrikanten bovendien onmiddellijk de bevoegde nationale autoriteiten van de lidstaten waar zij de niet voltooide machine op de markt hebben aangeboden hiervan op de hoogte, waarbij zij in het bijzonder de niet-conformiteit en alle genomen corrigerende maatregelen in detail beschrijven.
10.
Indien een bevoegde nationale autoriteit daar een met redenen omkleed verzoek toe doet, verstrekken de fabrikanten haar op papier of in digitale vorm alle informatie en documentatie die nodig is om de overeenstemming van de niet voltooide machine met deze verordening aan te tonen, in een taal die die autoriteit gemakkelijk kan begrijpen. Op verzoek van die autoriteit verlenen zij medewerking aan alle maatregelen die worden genomen om de risico’s in verband met de relevante essentiële gezondheids- en veiligheidseisen van de niet voltooide machines die zij in de handel hebben gebracht, weg te nemen.
```

### eu-machinery-regulation-2023-1230 p-407b990c209ca3cb527e7000 (context by lk-6a2f147d-a39d-4c72-9b56-8e21d4f9a015)

```text
Artikel 12
Gemachtigden
1.
Een fabrikant kan van een product dat binnen het toepassingsgebied van deze verordening valt, kan via een schriftelijk mandaat een gemachtigde aanstellen.
De verplichtingen uit hoofde van artikel 10, lid 1, en artikel 11, lid 1, en de verplichting om de in bijlage IV beschreven technische documentatie op te stellen, maken geen deel uit van het mandaat van de gemachtigde.
2.
Een gemachtigde voert de taken uit die gespecificeerd zijn in het van de fabrikant ontvangen mandaat. De gemachtigde mag uit hoofde van het mandaat ten minste de volgende taken verrichten:
a)
de technische documentatie en de EU-conformiteitsverklaring van machines en verwante producten of de EU-inbouwverklaring van niet voltooide machines gedurende ten minste tien jaar nadat het product in de handel is gebracht ter beschikking van de nationale markttoezichtautoriteiten houden;
b)
een bevoegde nationale autoriteit alle informatie en documentatie verstrekken die nodig zijn om de conformiteit van het product dat binnen het toepassingsgebied van deze verordening valt, aan te tonen, op papier of in digitaal formaat, indien die autoriteit daar een met redenen omkleed verzoek toe doet;
c)
op verzoek van de bevoegde nationale autoriteiten medewerking verlenen aan eventuele getroffen maatregelen om de risico’s van producten die binnen het toepassingsgebied van deze verordening vallen, die onder het mandaat van de gemachtigde vallen weg te nemen.
```

### eu-machinery-directive-2006-42 p-d739209fed3e9c69537530ec (context by lk-6ad58e63-c959-46b1-b29d-82b11158daa9)

```text
Artikel 15
Installatie en gebruik van machines
De bepalingen van deze richtlijn laten de bevoegdheid van de lidstaten onverlet om, met inachtneming van het Gemeenschapsrecht, de eisen voor te schrijven die zij noodzakelijk kunnen achten ter bescherming van personen, en met name van werknemers, bij het gebruik van machines, voorzover dit geen wijziging inhoudt van deze machines op een manier waarin deze richtlijn niet voorziet.
```

### eu-machinery-directive-2006-42 p-cc9062a57d4296dfcdbbcbec (cited by lk-6ad58e63-c959-46b1-b29d-82b11158daa9)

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

### eu-machinery-directive-2006-42 p-375855448035a9765232865d (context by lk-6ad58e63-c959-46b1-b29d-82b11158daa9)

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

### eu-machinery-directive-2006-42 p-61f2a2abc637af9fc2439721 (context by lk-6ad58e63-c959-46b1-b29d-82b11158daa9)

```text
Artikel 21 bis
Uitoefening van de bevoegdheidsdelegatie
1.
De bevoegdheid om gedelegeerde handelingen vast te stellen, wordt aan de Commissie toegekend onder de in dit artikel neergelegde voorwaarden.
2.
De in artikel 8, lid 1, bedoelde bevoegdheid om gedelegeerde handelingen vast te stellen, wordt aan de Commissie toegekend voor een termijn van vijf jaar met ingang van 26 juli 2019. De Commissie stelt uiterlijk negen maanden voor het einde van de termijn van vijf jaar een verslag op over de bevoegdheidsdelegatie. De bevoegdheidsdelegatie wordt stilzwijgend met termijnen van dezelfde duur verlengd, tenzij het Europees Parlement of de Raad zich uiterlijk drie maanden voor het einde van elke termijn tegen deze verlenging verzet.
3.
Het Europees Parlement of de Raad kan de in artikel 8, lid 1, bedoelde bevoegdheidsdelegatie te allen tijde intrekken. Het besluit tot intrekking beëindigt de delegatie van de in dat besluit genoemde bevoegdheid. Het wordt van kracht op de dag na die van de bekendmaking ervan in het Publicatieblad van de Europese Unie of op een daarin genoemde latere datum. Het laat de geldigheid van de reeds van kracht zijnde gedelegeerde handelingen onverlet.
4.
Vóór de vaststelling van een gedelegeerde handeling raadpleegt de Commissie de door elke lidstaat aangewezen deskundigen overeenkomstig de beginselen die zijn neergelegd in het Interinstitutioneel Akkoord van 13 april 2016 over beter wetgeven ( 6 ).
5.
Zodra de Commissie een gedelegeerde handeling heeft vastgesteld, doet zij daarvan gelijktijdig kennisgeving aan het Europees Parlement en de Raad.
6.
Een overeenkomstig artikel 8, lid 1, vastgestelde gedelegeerde handeling treedt alleen in werking indien het Europees Parlement noch de Raad daartegen binnen een termijn van drie maanden na de kennisgeving van de handeling aan het Europees Parlement en de Raad bezwaar heeft gemaakt, of indien zowel het Europees Parlement als de Raad voor het verstrijken van die termijn de Commissie hebben medegedeeld dat zij daartegen geen bezwaar zullen maken. Deze termijn wordt op initiatief van het Europees Parlement of de Raad met twee maanden verlengd.
▼M6
```

### eu-machinery-directive-2006-42 p-5285050b25db7f94cdeaee0d (cited by lk-6ad58e63-c959-46b1-b29d-82b11158daa9)

```text
Artikel 21 ter
Toepassing van noodprocedures
1.
De lidstaten zorgen ervoor dat de maatregelen ter omzetting van de artikelen 21 quater tot en met 21 septies van deze richtlijn alleen van toepassing zijn wanneer de Commissie op grond van artikel 28 van Verordening (EU) 2024/2747 een uitvoeringshandeling met betrekking tot onder deze richtlijn vallende machines heeft vastgesteld.
2.
De lidstaten zorgen ervoor dat de maatregelen ter omzetting van de artikelen 21 quater tot en met 21 septies van deze richtlijn alleen van toepassing zijn op machines die op grond van artikel 18, lid 4, van Verordening (EU) 2024/2747 als crisisrelevante goederen zijn aangemerkt.
3.
De lidstaten zorgen ervoor dat de maatregelen ter omzetting van de artikelen 21 quater tot en met 21 septies van deze richtlijn alleen van toepassing zijn tijdens de noodfase voor de interne markt die overeenkomstig artikel 18 van Verordening (EU) 2024/2747 is geactiveerd.
```

### eu-machinery-directive-2006-42 p-25ca5e3d0b55080bdae4cabe (cited by lk-6ad58e63-c959-46b1-b29d-82b11158daa9)

```text
Artikel 21 quinquies, lid 7, van deze richtlijn is echter zowel van toepassing tijdens de noodfase voor de interne markt als na het verstrijken of deactiveren ervan.
4.
De Commissie kan uitvoeringshandelingen vaststellen met betrekking tot de te nemen corrigerende of beperkende maatregelen, de te volgen procedures en de specifieke etiketterings- en traceerbaarheidsvoorschriften ten aanzien van machines die, overeenkomstig artikel 21 quinquies en artikel 21 sexies, in de handel zijn gebracht of in bedrijf zijn gesteld. Die uitvoeringshandelingen worden volgens de in artikel 22, lid 3, bedoelde onderzoeksprocedure vastgesteld.
```

### eu-machinery-directive-2006-42 p-2422a94787778f96309dc223 (context by lk-6ad58e63-c959-46b1-b29d-82b11158daa9)

```text
Artikel 21 quater
Prioritering van de conformiteitsbeoordeling van als crisisrelevante goederen aangemerkte machines
1.
Dit artikel is van toepassing op machines die zijn opgenomen in de in artikel 21 ter, lid 1, bedoelde uitvoeringshandeling en onderworpen zijn aan de in artikel 12 bedoelde conformiteitsbeoordelingsprocedures waarvoor de betrokkenheid van een aangemelde instantie vereist is.
2.
De aangemelde instanties stellen alles in het werk om alle aanvragen voor een conformiteitsbeoordeling van machines als bedoeld in lid 1 van dit artikel met voorrang te behandelen, ongeacht of die aanvragen voor of na de activering van de noodprocedures op grond van artikel 21 ter zijn ingediend.
3.
De prioritering van aanvragen voor een conformiteitsbeoordeling van machines op grond van lid 2 leidt niet tot onevenredige extra kosten voor de fabrikanten die die aanvragen hebben ingediend.
4.
De aangemelde instanties leveren redelijke inspanningen om hun testcapaciteit te vergroten voor de in lid 1 bedoelde machines in verband waarmee de aanmelding bij hen is gebeurd.
```

### eu-machinery-directive-2006-42 p-81ea19ccfca3ef74e62f5196 (cited by lk-6ad58e63-c959-46b1-b29d-82b11158daa9)

```text
Artikel 21 quinquies
Afwijking van de conformiteitsbeoordelingsprocedures die de betrokkenheid van een aangemelde instantie vereisen
1.
In afwijking van artikel 12 kan een lidstaat op grond van een naar behoren gemotiveerd verzoek van een marktdeelnemer toestemming verlenen voor het in de handel brengen of het in bedrijf stellen op het grondgebied van die lidstaat van specifieke machines die zijn opgenomen in de in artikel 21 ter, lid 1, bedoelde uitvoeringshandeling en waarvoor de in artikel 12 bedoelde conformiteitsbeoordelingsprocedures die de betrokkenheid van een aangemelde instantie vereisen, niet zijn uitgevoerd, maar waarvoor is aangetoond dat aan alle toepasselijke essentiële gezondheids- en veiligheidseisen van deze richtlijn is voldaan in overeenstemming met de in die vergunning bedoelde procedures.
2.
De lidstaat stelt de Commissie en de andere lidstaten onmiddellijk in kennis van een eventuele vergunning die is afgegeven overeenkomstig lid 1 van dit artikel. Mits de eisen in de vergunning garanderen dat wordt voldaan aan de toepasselijke essentiële gezondheids- en veiligheidseisen van bijlage I, stelt de Commissie onverwijld een uitvoeringshandeling vast waarbij de geldigheid van de door een lidstaat overeenkomstig lid 1 van dit artikel verleende vergunning tot het grondgebied van de hele Unie wordt uitgebreid, en bepaalt zij de voorwaarden waaronder de specifieke machines in de handel mogen worden gebracht of in bedrijf mogen worden gesteld. Bij het opstellen van de ontwerpuitvoeringshandeling kan de Commissie nationale markttoezichtautoriteiten verzoeken relevante informatie of opmerkingen te verstrekken over de technische beoordeling die als basis heeft gediend voor de in lid 1 van dit artikel bedoelde vergunning. Die uitvoeringshandeling wordt vastgesteld volgens de in artikel 22, lid 3, bedoelde onderzoeksprocedure.
Op de machines waarop de in de eerste alinea bedoelde uitbreiding van de geldigheid van toepassing is, wordt vermeld dat ze als „crisisrelevante goederen” in de handel worden gebracht of in bedrijf worden gesteld. In de in de eerste alinea bedoelde uitvoeringshandeling worden de inhoud en de presentatie van die informatie gespecificeerd. Die informatie en eventuele etikettering zijn duidelijk, verstaanbaar en begrijpelijk en worden, indien relevant, verwoord in een door de betrokken lidstaat bepaalde taal die de consumenten en andere eindgebruikers gemakkelijk kunnen begrijpen.
3.
Om naar behoren gemotiveerde dwingende redenen van urgentie die verband houden met de noodzaak om de gezondheid en veiligheid van personen te beschermen, stelt de Commissie volgens de in artikel 22, lid 4, bedoelde procedure onmiddellijk toepasselijke uitvoeringshandelingen vast.
4.
Zolang een in lid 2 of 3 bedoelde uitvoeringshandeling niet is vastgesteld, is de door een bevoegde nationale autoriteit in één lidstaat verleende vergunning alleen geldig op het grondgebied van die lidstaat en op het grondgebied van alle andere lidstaten waarvan de bevoegde nationale autoriteiten de geldigheid van die vergunning hebben erkend vóór de vaststelling van een dergelijke uitvoeringshandeling. De lidstaten stellen de Commissie en de andere lidstaten in kennis van elk besluit waarbij de geldigheid van die vergunning wordt erkend.
5.
Fabrikanten van machines waarop de in lid 1 bedoelde vergunningsprocedure van toepassing is, verklaren op eigen verantwoordelijkheid dat de machines in kwestie voldoen aan alle toepasselijke essentiële gezondheids- en veiligheidseisen van bijlage I en zijn verantwoordelijk voor de naleving van alle door de bevoegde nationale autoriteit aangegeven conformiteitsbeoordelingsprocedures.
6.
In elke op grond van lid 1 afgegeven vergunning worden de voorwaarden en eisen vermeld waaronder de machines in de handel mogen worden gebracht of in bedrijf mogen worden gesteld. Dergelijke vergunningen bevatten ten minste het volgende:
a)
een beschrijving van de procedures waarmee met succes is aangetoond dat aan de toepasselijke essentiële gezondheids- en veiligheidseisen van bijlage I bij deze richtlijn is voldaan;
b)
eventuele specifieke eisen met betrekking tot de traceerbaarheid van de machines in kwestie;
c)
```

### eu-machinery-directive-2006-42 p-e4a803bdc0a3ba67567fef3e (cited by lk-6ad58e63-c959-46b1-b29d-82b11158daa9)

```text
een einddatum van de geldigheid van de vergunning, die niet later mag vallen dan de laatste dag van de periode waarvoor de noodfase voor de interne markt is geactiveerd in overeenstemming met artikel 18 van Verordening (EU) 2024/2747;
d)
eventuele specifieke eisen met betrekking tot de noodzaak om een permanente conformiteitsbeoordeling van de machines in kwestie te waarborgen;
e)
maatregelen die na het verstrijken of deactiveren van de noodfase voor de interne markt moeten worden genomen met betrekking tot de machines in kwestie die in de handel zijn gebracht of in bedrijf zijn gesteld.
7.
In afwijking van de artikelen 6 en 16 worden machines waarvoor overeenkomstig lid 1 van dit artikel een vergunning is verleend, niet voorzien van een CE-markering en is artikel 6 daarop niet van toepassing.
8.
De markttoezichtautoriteiten van een lidstaat waar een vergunning op grond van de leden 1, 2 en 4 van dit artikel geldig is, hebben het recht om met betrekking tot dergelijke machines op nationaal niveau alle corrigerende en beperkende maatregelen te nemen waarin uit hoofde van Verordening (EU) 2019/1020 van het Europees Parlement en de Raad ( 7 ) en deze richtlijn is voorzien. Zij stellen de Commissie en de markttoezichtautoriteiten van alle andere lidstaten onmiddellijk van die maatregelen in kennis.
9.
Het gebruik van de in de leden 1 tot en met 4 van dit artikel beschreven vergunningsprocedure laat de toepassing van de relevante conformiteitsbeoordelingsprocedures van artikel 12 op het grondgebied van de betrokken lidstaat onverlet.
```

### eu-machinery-directive-2006-42 p-ee33387469d7f72d6af84ebe (context by lk-6ad58e63-c959-46b1-b29d-82b11158daa9)

```text
Artikel 21 sexies
Vermoeden van conformiteit op grond van normen en gemeenschappelijke specificaties
1.
Wanneer machines als crisisrelevante goederen zijn aangemerkt, is de Commissie in de volgende gevallen bevoegd om uitvoeringshandelingen vast te stellen waarin passende normen worden opgenomen of gemeenschappelijke specificaties worden bepaald voor dergelijke machines teneinde de relevante essentiële gezondheids- en veiligheidseisen van bijlage I bij deze richtlijn te bestrijken:
a)
wanneer er geen referentie van geharmoniseerde normen overeenkomstig Verordening (EU) nr. 1025/2012 van het Europees Parlement en de Raad ( 8 ) bekendgemaakt is in het Publicatieblad van de Europese Unie voor de relevante gezondheids- en veiligheidseisen van bijlage I bij deze richtlijn, en een dergelijke referentie naar verwachting niet binnen een redelijke termijn zal worden bekendgemaakt, of
b)
wanneer ernstige verstoringen van de werking van de interne markt, die hebben geleid tot de activering van de noodfase voor de interne markt overeenkomstig artikel 18 van Verordening (EU) 2024/2747, de fabrikanten aanzienlijk beperken in hun mogelijkheden om gebruik te maken van de geharmoniseerde normen die de relevante essentiële gezondheids- en veiligheidseisen van bijlage I bij deze richtlijn bestrijken en waarvan de referenties reeds zijn bekendgemaakt in het Publicatieblad van de Europese Unie overeenkomstig Verordening (EU) nr. 1025/2012.
2.
In de in lid 1 bedoelde uitvoeringshandelingen wordt de meest geschikte alternatieve technische oplossing vastgelegd voor het vestigen van een vermoeden van conformiteit overeenkomstig lid 5. Daartoe kunnen referenties van Europese normen of referenties van relevante toepasselijke nationale of internationale normen in die uitvoeringshandelingen worden bekendgemaakt of, indien er geen Europese norm of relevante toepasselijke nationale of internationale norm bestaat, kunnen in die uitvoeringshandelingen gemeenschappelijke specificaties worden vastgesteld.
3.
De in lid 1 van dit artikel bedoelde uitvoeringshandelingen worden vastgesteld overeenkomstig de in artikel 22, lid 3, bedoelde onderzoeksprocedure en zijn van toepassing tot de laatste dag van de periode waarin de noodfase voor de interne markt geactiveerd is, tenzij die uitvoeringshandelingen worden gewijzigd of ingetrokken overeenkomstig lid 7 van dit artikel.
4.
Alvorens de in lid 1 van dit artikel bedoelde ontwerpuitvoeringshandeling op te stellen, stelt de Commissie het in artikel 22 van Verordening (EU) nr. 1025/2012 bedoelde comité ervan in kennis dat zij van oordeel is dat aan de voorwaarden van lid 1 van dit artikel is voldaan. Bij het opstellen van die ontwerpuitvoeringshandeling neemt de Commissie de standpunten van relevante instanties of deskundigengroepen die zijn opgezet uit hoofde van deze richtlijn in aanmerking en raadpleegt zij alle belanghebbenden naar behoren.
5.
Onverminderd artikel 7 worden machines die in overeenstemming zijn met de in lid 1 van dit artikel bedoelde normen of gemeenschappelijke specificaties of delen daarvan, geacht in overeenstemming te zijn met de relevante essentiële gezondheids- en veiligheidseisen van bijlage I die door die normen, gemeenschappelijke specificaties of delen daarvan worden bestreken. Vanaf de dag na het verstrijken of deactiveren van de noodfase voor de interne markt kunnen fabrikanten niet langer uitgaan van het vermoeden van conformiteit waarin de normen of de gemeenschappelijke specificaties als bedoeld in de in lid 1 van dit artikel bedoelde uitvoeringshandelingen voorzien.
6.
In afwijking van artikel 21 ter, lid 3, eerste alinea worden de in de handel gebrachte of in bedrijf gestelde machines die in overeenstemming zijn met de in lid 1 van dit artikel bedoelde normen of gemeenschappelijke specificaties geacht in overeenstemming te zijn met de relevante essentiële gezondheids- en veiligheidseisen van bijlage I na het verstrijken of intrekken van een op grond van lid 3 van dit artikel vastgestelde uitvoeringshandeling en na het verstrijken of deactiveren van de noodfase voor de interne markt, tenzij er voldoende redenen zijn om aan te nemen dat de onder de in lid 1 van dit artikel bedoelde normen of gemeenschappelijke specificaties vallende machines een risico vormen voor de gezondheid of veiligheid van personen.
7.
Wanneer een lidstaat van oordeel is dat een in lid 1 bedoelde norm of gemeenschappelijke specificatie niet volledig voldoet aan de relevante essentiële gezondheids- en veiligheidseisen die in bijlage I zijn opgenomen, stelt hij de Commissie daarvan in kennis door een gedetailleerde toelichting in te dienen. De Commissie beoordeelt die gedetailleerde toelichting en kan zo nodig de uitvoeringshandeling waarin de desbetreffende norm is opgenomen of waarbij de desbetreffende gemeenschappelijke specificatie is vastgesteld, wijzigen of intrekken.
```

### eu-machinery-regulation-2023-1230 p-ca75f58fe122a5869e3a4a0d (context by lk-6ad58e63-c959-46b1-b29d-82b11158daa9)

```text
Artikel 23
Algemene beginselen van de CE-markering
De CE-markering is onderworpen aan de algemene beginselen die zijn vastgesteld in artikel 30 van Verordening (EG) nr. 765/2008.
```

### eu-machinery-regulation-2023-1230 p-9b20d7c1cae891f341f9b7f8 (cited by lk-6ad58e63-c959-46b1-b29d-82b11158daa9)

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

### eu-machinery-regulation-2023-1230 p-204768b46726578da6f94b94 (context by lk-6ad58e63-c959-46b1-b29d-82b11158daa9)

```text
Artikel 25
Conformiteitsbeoordelingsprocedures voor machines en verwante producten
1.
Fabrikanten of de in artikel 18 bedoelde natuurlijke personen of rechtspersonen passen een van de in de leden 2, 3 en 4 genoemde conformiteitsbeoordelingsprocedures toe.
2.
Als de categorie machines of verwante producten in bijlage I, deel A, is opgenomen, passen fabrikanten of de in artikel 18 bedoelde natuurlijke personen of rechtspersonen een van de volgende procedures toe:
a)
EU-typeonderzoek (module B) als vastgesteld in bijlage VII, gevolgd door conformiteit met het type op basis van interne productiecontrole (module C) als vastgesteld in bijlage VIII;
b)
conformiteit op basis van volledige kwaliteitsborging (module H) als vastgesteld in bijlage IX;
c)
conformiteit op basis van eenheidskeuring (module G) als vastgesteld in bijlage X.
3.
Als de machine of het verwante product in bijlage I, deel B, is opgenomen, passen fabrikanten of de in artikel 18 bedoelde natuurlijke personen of rechtspersonen een van de volgende procedures toe:
a)
interne productiecontrole (module A) als vastgesteld in bijlage VI;
b)
EU-typeonderzoek (module B) als vastgesteld in bijlage VII, gevolgd door conformiteit met het type op basis van interne productiecontrole (module C) als vastgesteld in bijlage VIII;
c)
conformiteit op basis van volledige kwaliteitsborging (module H) als vastgesteld in bijlage IX;
```

### eu-machinery-regulation-2023-1230 p-ed1b00945e10989a7b5915b0 (context by lk-6ad58e63-c959-46b1-b29d-82b11158daa9)

```text
Artikel 5
```

### eu-machinery-regulation-2023-1230 p-c5b5724094fffadab9d172e2 (cited by lk-6ad58e63-c959-46b1-b29d-82b11158daa9)

```text
Artikel 16
Artikelen 23 en 24
```

### eu-machinery-regulation-2023-1230 p-90a03020e0cae2d720518f54 (context by lk-6ad58e63-c959-46b1-b29d-82b11158daa9)

```text
Artikel 17
```

### eu-machinery-directive-2006-42 p-17ee87b7c08941e625916232 (cited by lk-6ad58e63-c959-46b1-b29d-82b11158daa9)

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

### eu-machinery-directive-2006-42 p-bf931c351657fab9e6221589 (context by lk-6ad58e63-c959-46b1-b29d-82b11158daa9)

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

### eu-machinery-directive-2006-42 p-4fea486ad3a55f0cdc6cd8c8 (context by lk-6adf1b07-73d2-48b6-9fa1-fc7ab2e1000b)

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

### eu-machinery-directive-2006-42 p-20520b6d24ae42a35cadf1e0 (cited by lk-6adf1b07-73d2-48b6-9fa1-fc7ab2e1000b)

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

### eu-machinery-directive-2006-42 p-16a28afd3f696c8d86e21d8f (context by lk-6adf1b07-73d2-48b6-9fa1-fc7ab2e1000b)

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

### eu-machinery-regulation-2023-1230 p-c94b12455d63895e3c5dcb9d (context by lk-6adf1b07-73d2-48b6-9fa1-fc7ab2e1000b)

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

### eu-machinery-regulation-2023-1230 p-dc53fb9d1039870063b36657 (cited by lk-6adf1b07-73d2-48b6-9fa1-fc7ab2e1000b)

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

### eu-machinery-regulation-2023-1230 p-568d707fac43f00eb3ea2fca (context by lk-6adf1b07-73d2-48b6-9fa1-fc7ab2e1000b)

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

### eu-machinery-directive-2006-42 p-ade0229d07a57ae0aa090f7e (context by lk-720a9b36-a8d1-42b7-9c3e-ace8f13b000b)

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

### eu-machinery-regulation-2023-1230 p-43e3ec30a5b3d1ae82176111 (context by lk-720a9b36-a8d1-42b7-9c3e-ace8f13b000b)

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

### eu-machinery-directive-2006-42 p-dfff77513e205385d2080f6f (cited by lk-80c5d4b1-a16b-46c8-8d3f-7c9e24b1000e)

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

### eu-machinery-directive-2006-42 p-a431b80d0c0a20805d0e8622 (context by lk-80c5d4b1-a16b-46c8-8d3f-7c9e24b1000e)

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

### eu-machinery-directive-2006-42 p-518fcac5968479a321e51743 (cited by lk-80c5d4b1-a16b-46c8-8d3f-7c9e24b1000e)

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

### eu-machinery-directive-2006-42 p-f384700e682c268c8e1cce4b (context by lk-80c5d4b1-a16b-46c8-8d3f-7c9e24b1000e)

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

### eu-machinery-regulation-2023-1230 p-fc0343e1d78d56eeb3976817 (cited by lk-80c5d4b1-a16b-46c8-8d3f-7c9e24b1000e)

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

### eu-machinery-regulation-2023-1230 p-5bb257bcd368534227ab6449 (context by lk-80c5d4b1-a16b-46c8-8d3f-7c9e24b1000e)

```text
de EU-conformiteitsverklaring of het internetadres of de machineleesbare code waar de EU-conformiteitsverklaring kan worden geraadpleegd, overeenkomstig artikel 10, lid 8;
d)
een algemene beschrijving van de machine of het verwante product;
e)
de tekeningen, schema’s, beschrijvingen en toelichtingen die nodig zijn om de machine of het verwante product te gebruiken, te onderhouden en te repareren, en om de correcte werking ervan te controleren;
f)
een beschrijving van de werkplek(ken) die de bedieners naar alle waarschijnlijkheid zullen innemen;
g)
een beschrijving van het beoogde gebruik van de machine of het verwante product;
h)
waarschuwingen betreffende te ontraden gebruik dat, naar uit ervaring is gebleken, van de machine of het verwante product kan worden gemaakt;
i)
instructies voor de montage, installatie en aansluiting van de machine of het verwante product, met inbegrip van tekeningen, schema’s en bevestigingsmiddelen, alsmede de aanduiding van het chassis of de installatie waarop de machine of het verwante product moet worden gemonteerd;
j)
instructies voor een zodanige installatie en montage dat geluid of trillingen worden beperkt;
k)
instructies voor de inbedrijfstelling en het gebruik van de machine of het verwante product, en zo nodig instructies voor de opleiding van bedieners;
l)
informatie over de restrisico’s die ondanks de geïntegreerde veiligheid bij ontwerp en de genomen en aanvullende beschermingsmaatregelen blijven bestaan;
m)
```

### eu-machinery-directive-2006-42 p-1a7a32eed2e834f69fb9d999 (cited by lk-8a7b42c0-0c9d-4ad2-91b5-ade8b4e1000c)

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

### eu-machinery-directive-2006-42 p-0fa5409a5c27eec422a932dc (context by lk-8a7b42c0-0c9d-4ad2-91b5-ade8b4e1000c)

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

### eu-machinery-regulation-2023-1230 p-fc53959bd4cf97f1a57c02f1 (cited by lk-8a7b42c0-0c9d-4ad2-91b5-ade8b4e1000c)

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

### eu-machinery-regulation-2023-1230 p-8c2baed394c540d0c3698fd5 (context by lk-8a7b42c0-0c9d-4ad2-91b5-ade8b4e1000c)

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

### eu-machinery-directive-2006-42 p-e2d13af7fe20b9a96a8b174a (cited by lk-8db71a3f-e5a1-4bd7-9c32-a9c7d1b20005)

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

### eu-machinery-directive-2006-42 p-b78515acd07960f416cee06f (context by lk-8db71a3f-e5a1-4bd7-9c32-a9c7d1b20005)

```text
Artikel 7
Vermoeden van overeenstemming en geharmoniseerde normen
1.
Machines die van de CE-markering zijn voorzien en vergezeld gaan van de EG-verklaring van overeenstemming, als beschreven in bijlage II, deel 1, onder A, worden door de lidstaten beschouwd aan deze richtlijn te voldoen.
2.
Machines gebouwd overeenkomstig een geharmoniseerde norm waarvan de referenties in het Publicatieblad van de Europese Unie zijn bekendgemaakt, worden geacht in overeenstemming te zijn met de essentiële gezondheids- en veiligheidseisen waarop deze geharmoniseerde norm betrekking heeft.
3.
De Commissie maakt de referenties van de geharmoniseerde normen in het Publicatieblad van de Europese Unie bekend.
4.
De lidstaten nemen passende maatregelen om de sociale partners in staat te stellen op nationaal niveau invloed op de opstelling en de bijwerking van en het toezicht op de geharmoniseerde normen uit te oefenen.
▼M1
```

### eu-machinery-regulation-2023-1230 p-5f2c07b3f8c1c4072b499566 (context by lk-8db71a3f-e5a1-4bd7-9c32-a9c7d1b20005)

```text
▼B
```

### eu-machinery-regulation-2023-1230 p-86de3e906779fc68a31e6e2a (cited by lk-8db71a3f-e5a1-4bd7-9c32-a9c7d1b20005)

```text
Artikel 4
Vrij verkeer
1.
Het is de lidstaten niet toegestaan het op de markt aanbieden van producten die binnen het toepassingsgebied van deze verordening vallen, of het in bedrijf stellen van machines of verwante producten die voldoen aan deze verordening, te belemmeren om redenen die verband houden met aspecten die door deze verordening worden geregeld.
2.
De lidstaten beletten niet dat een product dat binnen het toepassingsgebied van deze verordening valt en niet met deze verordening in overeenstemming is, op jaarbeurzen of tentoonstellingen, dan wel bij demonstraties en soortgelijke evenementen, wordt tentoongesteld, mits duidelijk zichtbaar is aangegeven dat dat product niet met deze verordening in overeenstemming is en niet op de markt wordt aangeboden voordat het met deze verordening in overeenstemming is gebracht.
Bij demonstraties worden alle nodige maatregelen getroffen om de bescherming van personen te waarborgen.
```

### eu-machinery-regulation-2023-1230 p-c15c353d745fdc07e27fd082 (context by lk-8db71a3f-e5a1-4bd7-9c32-a9c7d1b20005)

```text
Artikel 5
Bescherming van personen tijdens de installatie of het gebruik van machines of verwante producten
De lidstaten kunnen eisen vaststellen om de bescherming van personen, onder wie werknemers, te waarborgen bij de installatie of het gebruik van machines of verwante producten, mits machines of verwante producten op grond van dergelijke voorschriften niet kunnen worden gewijzigd op een manier die niet in overeenstemming is met deze verordening.
```

