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
  "seconds": 10.6,
  "detail": "run by the remote factory executor at 90fa90b41db8d55a91e36da3f8accff13f53785b"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 3.5,
  "detail": "run by the remote factory executor at 90fa90b41db8d55a91e36da3f8accff13f53785b"
 }
]
```

## lk-265b2972-c840-4904-8b19-20c4f3e15792

- inputSha256: `7d5d0e0a8d65b5c57729c94e3b6d4f1af09c9f4eb0e8bf74b8d8677b0b2a3c0d`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-cf7e10c38af4cbed54665323 (context), eu-machinery-directive-2006-42/p-a0b6022b364b868c51102e32 (cited), eu-machinery-directive-2006-42/p-438178ace560d7657e1cf38e (context), eu-machinery-directive-2006-42/p-cea84b88bd5c12f44172a338 (context), eu-machinery-directive-2006-42/p-ce9350e7bf822f5194d77b1c (cited), eu-machinery-directive-2006-42/p-cb5f751fd6e265fcc1b69882 (context), eu-machinery-directive-2006-42/p-0fdce880c5fcfa0a7dfd9682 (context), eu-machinery-directive-2006-42/p-bcaa06f19095a013db244e84 (cited), eu-machinery-directive-2006-42/p-0ef08b2d1e7b272becc6842d (context), eu-machinery-directive-2006-42/p-714b1e2d02c98a6600f7bfe6 (cited), eu-machinery-directive-2006-42/p-c916cc9bf09ef413d5277737 (context), eu-machinery-directive-2006-42/p-61f2a2abc637af9fc2439721 (context), eu-machinery-directive-2006-42/p-5285050b25db7f94cdeaee0d (cited), eu-machinery-directive-2006-42/p-25ca5e3d0b55080bdae4cabe (context), eu-machinery-directive-2006-42/p-2422a94787778f96309dc223 (context), eu-machinery-directive-2006-42/p-81ea19ccfca3ef74e62f5196 (cited), eu-machinery-directive-2006-42/p-e4a803bdc0a3ba67567fef3e (context), eu-machinery-regulation-2023-1230/p-58f086783b2cfe1429105f78 (context), eu-machinery-regulation-2023-1230/p-26ead602469a1923ba8f064a (cited), eu-machinery-regulation-2023-1230/p-bd60525390b43d8906f5cfe8 (cited), eu-machinery-regulation-2023-1230/p-ab77056e3d31317fb839b4f1 (context), eu-machinery-regulation-2023-1230/p-a06daab11490f2b92f419673 (cited), eu-machinery-regulation-2023-1230/p-675aef8eeba53e2d08597e00 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-265b2972-c840-4904-8b19-20c4f3e15792","kind":"obligation","title":"Machinery manufacturer carries out the Article 12 conformity assessment before placing machinery on the market or putting it into service (Directive 2006/42/EC, Article 5(1)(d))","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-a0b6022b364b868c51102e32","quote":"De fabrikant of diens gemachtigde moet, alvorens een machine in de handel te brengen en/of in bedrijf te stellen:"},{"id":"e2","sourceId":"eu-machinery-directive-2006-42","passageId":"p-a0b6022b364b868c51102e32","quote":"de procedures ter beoordeling van de overeenstemming uitvoeren, overeenkomstig artikel 12;"},{"id":"e3","sourceId":"eu-machinery-directive-2006-42","passageId":"p-ce9350e7bf822f5194d77b1c","quote":"„fabrikant”: elke natuurlijke persoon of rechtspersoon die een onder deze richtlijn vallende machine of niet voltooide machine ontwerpt en/of produceert, en die verantwoordelijk is voor de overeenstemming van deze machine of niet voltooide machine met deze richtlijn teneinde haar onder zijn eigen naam of merk of voor eigen gebruik in de handel te brengen of voor eigen gebruik. Bij gebreke van een fabrikant die aan deze definitie voldoet, wordt elke natuurlijke of rechtspersoon die een onder deze richtlijn vallende machine of niet voltooide machine in de handel brengt of in bedrijf stelt, als fabrikant beschouwd;"},{"id":"e4","sourceId":"eu-machinery-directive-2006-42","passageId":"p-bcaa06f19095a013db244e84","quote":"In deze richtlijn worden onder „machines” verstaan, de producten bedoeld in artikel 1, lid 1, punten a) tot en met f)."},{"id":"e5","sourceId":"eu-machinery-directive-2006-42","passageId":"p-a0b6022b364b868c51102e32","quote":"De fabrikant of diens gemachtigde moet, alvorens een niet voltooide machine in de handel te brengen, zich ervan vergewissen dat de in artikel 13 bedoelde procedures zijn afgewikkeld."},{"id":"e6","sourceId":"eu-machinery-directive-2006-42","passageId":"p-714b1e2d02c98a6600f7bfe6","quote":"Wanneer de machine niet in bijlage IV wordt genoemd, past de fabrikant of diens gemachtigde de in bijlage VIII bedoelde overeenstemmingsbeoordelingsprocedure met interne controle van de productie van machines toe."},{"id":"e7","sourceId":"eu-machinery-directive-2006-42","passageId":"p-714b1e2d02c98a6600f7bfe6","quote":"Wanneer de machine in bijlage IV wordt genoemd en de machine overeenkomstig de in artikel 7, lid 2, bedoelde, geharmoniseerde normen is gebouwd, past de fabrikant of diens gemachtigde, op voorwaarde dat de geharmoniseerde normen alle relevante essentiële gezondheids- en veiligheidseisen dekken, een van de volgende procedures toe:"},{"id":"e8","sourceId":"eu-machinery-directive-2006-42","passageId":"p-714b1e2d02c98a6600f7bfe6","quote":"Wanneer de machine in bijlage IV wordt genoemd en de machine niet of slechts gedeeltelijk overeenkomstig de in artikel 7, lid 2, bedoelde, geharmoniseerde normen is gebouwd, dan wel wanneer de geharmoniseerde normen niet alle relevante essentiële gezondheids- en veiligheidseisen dekken of er voor de machine in kwestie geen geharmoniseerde normen bestaan, past de fabrikant of diens gemachtigde een van de volgende procedures toe:"},{"id":"e9","sourceId":"eu-machinery-directive-2006-42","passageId":"p-714b1e2d02c98a6600f7bfe6","quote":"de in bijlage VIII bedoelde procedure voor overeenstemmingsbeoordeling met interne controle van de productie van machines;"},{"id":"e10","sourceId":"eu-machinery-directive-2006-42","passageId":"p-714b1e2d02c98a6600f7bfe6","quote":"de in bijlage IX omschreven procedure voor het EG-typeonderzoek, plus de interne controle van de productie van machines bedoeld in punt 3 van bijlage VIII;"},{"id":"e11","sourceId":"eu-machinery-directive-2006-42","passageId":"p-714b1e2d02c98a6600f7bfe6","quote":"de in bijlage X omschreven procedure voor volledige kwaliteitsborging."},{"id":"e12","sourceId":"eu-machinery-directive-2006-42","passageId":"p-5285050b25db7f94cdeaee0d","quote":"De lidstaten zorgen ervoor dat de maatregelen ter omzetting van de artikelen 21 quater tot en met 21 septies van deze richtlijn alleen van toepassing zijn wanneer de Commissie op grond van artikel 28 van Verordening (EU) 2024/2747 een uitvoeringshandeling met betrekking tot onder deze richtlijn vallende machines heeft vastgesteld."},{"id":"e13","sourceId":"eu-machinery-directive-2006-42","passageId":"p-5285050b25db7f94cdeaee0d","quote":"De lidstaten zorgen ervoor dat de maatregelen ter omzetting van de artikelen 21 quater tot en met 21 septies van deze richtlijn alleen van toepassing zijn op machines die op grond van artikel 18, lid 4, van Verordening (EU) 2024/2747 als crisisrelevante goederen zijn aangemerkt."},{"id":"e14","sourceId":"eu-machinery-directive-2006-42","passageId":"p-5285050b25db7f94cdeaee0d","quote":"De lidstaten zorgen ervoor dat de maatregelen ter omzetting van de artikelen 21 quater tot en met 21 septies van deze richtlijn alleen van toepassing zijn tijdens de noodfase voor de interne markt die overeenkomstig artikel 18 van Verordening (EU) 2024/2747 is geactiveerd."},{"id":"e15","sourceId":"eu-machinery-directive-2006-42","passageId":"p-81ea19ccfca3ef74e62f5196","quote":"In afwijking van artikel 12 kan een lidstaat op grond van een naar behoren gemotiveerd verzoek van een marktdeelnemer toestemming verlenen voor het in de handel brengen of het in bedrijf stellen op het grondgebied van die lidstaat van specifieke machines die zijn opgenomen in de in artikel 21 ter, lid 1, bedoelde uitvoeringshandeling en waarvoor de in artikel 12 bedoelde conformiteitsbeoordelingsprocedures die de betrokkenheid van een aangemelde instantie vereisen, niet zijn uitgevoerd, maar waarvoor is aangetoond dat aan alle toepasselijke essentiële gezondheids- en veiligheidseisen van deze richtlijn is voldaan in overeenstemming met de in die vergunning bedoelde procedures."},{"id":"e16","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-26ead602469a1923ba8f064a","quote":"Richtlijn 2006/42/EG wordt met ingang van ►C1 20 januari 2027 ◄ ingetrokken."},{"id":"e17","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-bd60525390b43d8906f5cfe8","quote":"De lidstaten belemmeren niet dat producten die vóór ►C1 20 januari 2027 ◄ overeenkomstig Richtlijn 2006/42/EG in de handel zijn gebracht, op de markt worden aangeboden."},{"id":"e18","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a06daab11490f2b92f419673","quote":"Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ ."}],"actor":{"text":"Manufacturer of the machinery or its authorised representative; failing a manufacturer within Article 2(i), whoever places the machinery on the market or puts it into service. The definition also covers machinery made for own use.","evidenceIds":["e1","e3"]},"action":{"text":"Before placing machinery on the market and/or putting it into service, the manufacturer or authorised representative must carry out the conformity assessment procedures in accordance with Article 12.","evidenceIds":["e1","e2"]},"conditions":[{"text":"'Machinery' means the products in Article 1(1)(a) to (f). Partly completed machinery follows Articles 5(2) and 13 instead.","evidenceIds":["e4","e5"]},{"text":"Machinery not listed in Annex IV: internal checks on the manufacture of machinery under Annex VIII (Article 12(2)).","evidenceIds":["e6"]},{"text":"Machinery listed in Annex IV and built in accordance with harmonised standards that cover all relevant essential requirements: Annex VIII internal checks, or EC type-examination (Annex IX) plus the Annex VIII, point 3 internal checks, or full quality assurance (Annex X) (Article 12(3)).","evidenceIds":["e7","e9","e10","e11"]},{"text":"Machinery listed in Annex IV and not, or only partly, built in accordance with harmonised standards, or where those standards do not cover all relevant essential requirements or do not exist: EC type-examination (Annex IX) plus the Annex VIII, point 3 internal checks, or full quality assurance (Annex X) (Article 12(4)).","evidenceIds":["e8","e10","e11"]}],"exceptions":[{"text":"Emergency derogation (Article 21d(1)): on a duly reasoned request a Member State may authorise specific machinery on its territory without the Article 12 procedures that require a notified body, if compliance with all applicable essential requirements has been demonstrated under the procedures in the authorisation. This is possible only where the Commission has adopted an implementing act under Article 28 of Regulation (EU) 2024/2747 for the machinery, the machinery is designated as crisis-relevant goods, and the internal market emergency mode is activated (Article 21b).","evidenceIds":["e15","e12","e13","e14"]}],"timing":[{"text":"Before the machinery is placed on the market and/or put into service.","evidenceIds":["e1"]},{"text":"The Directive applies until its repeal with effect from 20 January 2027 (Regulation (EU) 2023/1230, Article 51(2)); that Regulation applies from the same date (Article 54, which sets other dates for listed articles). On 23 December 2026 the Directive is still the applicable text.","evidenceIds":["e16","e18"]},{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e17"]}],"limitations":["Whether any emergency activation exists is unknown here. The Annex IV list and the content of Annexes VIII to X are not stated here.","One of the six duties of Article 5(1); the others are in lk-d9a1f00d-8424-4aa6-a6f4-6ad82b24ba5c, lk-b667c243-da9f-400b-806b-92787bd0c5db, lk-ee9f29a5-20e5-4c1d-b48f-a6203a57c9bf, lk-58454ee9-6088-44fb-be9a-3a2ee249375a, lk-6ad58e63-c959-46b1-b29d-82b11158daa9.","The Directive is addressed to the Member States; the Belgian transposition is not archived and was not read, so the Belgian wording and applicability stay unknown. Product-design duties are not automatically employer inspection duties.","Source: archived Dutch consolidated text of Directive 2006/42/EC and archived Dutch text of Regulation (EU) 2023/1230 with corrigendum marker C1; amendments not in the archived copies stay unknown. Research proposition, not an executable compliance rule.","Split on 2026-12-23 from lk-b4fe0d29-a39d-4c72-9b56-8e21d4f9a014."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-b4fe0d29-a39d-4c72-9b56-8e21d4f9a014","evidenceIds":["e1","e2"],"note":"Atomic successor: Article 5(1)(d)."}]}
```

## lk-58454ee9-6088-44fb-be9a-3a2ee249375a

- inputSha256: `c31cb3dd3852e088dd7082861ab53cc262ed673b5ff881e6a939a046d3ebbfb7`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-cf7e10c38af4cbed54665323 (context), eu-machinery-directive-2006-42/p-a0b6022b364b868c51102e32 (cited), eu-machinery-directive-2006-42/p-438178ace560d7657e1cf38e (context), eu-machinery-directive-2006-42/p-cea84b88bd5c12f44172a338 (context), eu-machinery-directive-2006-42/p-ce9350e7bf822f5194d77b1c (cited), eu-machinery-directive-2006-42/p-cb5f751fd6e265fcc1b69882 (context), eu-machinery-directive-2006-42/p-0fdce880c5fcfa0a7dfd9682 (context), eu-machinery-directive-2006-42/p-bcaa06f19095a013db244e84 (cited), eu-machinery-regulation-2023-1230/p-58f086783b2cfe1429105f78 (context), eu-machinery-regulation-2023-1230/p-26ead602469a1923ba8f064a (cited), eu-machinery-regulation-2023-1230/p-bd60525390b43d8906f5cfe8 (cited), eu-machinery-regulation-2023-1230/p-ab77056e3d31317fb839b4f1 (context), eu-machinery-regulation-2023-1230/p-a06daab11490f2b92f419673 (cited), eu-machinery-regulation-2023-1230/p-675aef8eeba53e2d08597e00 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-58454ee9-6088-44fb-be9a-3a2ee249375a","kind":"obligation","title":"Machinery manufacturer draws up the EC declaration of conformity and ensures that it accompanies the machinery before placing machinery on the market or putting it into service (Directive 2006/42/EC, Article 5(1)(e))","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-a0b6022b364b868c51102e32","quote":"De fabrikant of diens gemachtigde moet, alvorens een machine in de handel te brengen en/of in bedrijf te stellen:"},{"id":"e2","sourceId":"eu-machinery-directive-2006-42","passageId":"p-a0b6022b364b868c51102e32","quote":"de EG-verklaring van overeenstemming opstellen overeenkomstig bijlage II, deel 1, onder A, en zeker stellen dat deze de machine vergezelt;"},{"id":"e3","sourceId":"eu-machinery-directive-2006-42","passageId":"p-ce9350e7bf822f5194d77b1c","quote":"„fabrikant”: elke natuurlijke persoon of rechtspersoon die een onder deze richtlijn vallende machine of niet voltooide machine ontwerpt en/of produceert, en die verantwoordelijk is voor de overeenstemming van deze machine of niet voltooide machine met deze richtlijn teneinde haar onder zijn eigen naam of merk of voor eigen gebruik in de handel te brengen of voor eigen gebruik. Bij gebreke van een fabrikant die aan deze definitie voldoet, wordt elke natuurlijke of rechtspersoon die een onder deze richtlijn vallende machine of niet voltooide machine in de handel brengt of in bedrijf stelt, als fabrikant beschouwd;"},{"id":"e4","sourceId":"eu-machinery-directive-2006-42","passageId":"p-bcaa06f19095a013db244e84","quote":"In deze richtlijn worden onder „machines” verstaan, de producten bedoeld in artikel 1, lid 1, punten a) tot en met f)."},{"id":"e5","sourceId":"eu-machinery-directive-2006-42","passageId":"p-a0b6022b364b868c51102e32","quote":"De fabrikant of diens gemachtigde moet, alvorens een niet voltooide machine in de handel te brengen, zich ervan vergewissen dat de in artikel 13 bedoelde procedures zijn afgewikkeld."},{"id":"e6","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-26ead602469a1923ba8f064a","quote":"Richtlijn 2006/42/EG wordt met ingang van ►C1 20 januari 2027 ◄ ingetrokken."},{"id":"e7","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-bd60525390b43d8906f5cfe8","quote":"De lidstaten belemmeren niet dat producten die vóór ►C1 20 januari 2027 ◄ overeenkomstig Richtlijn 2006/42/EG in de handel zijn gebracht, op de markt worden aangeboden."},{"id":"e8","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a06daab11490f2b92f419673","quote":"Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ ."}],"actor":{"text":"Manufacturer of the machinery or its authorised representative; failing a manufacturer within Article 2(i), whoever places the machinery on the market or puts it into service. The definition also covers machinery made for own use.","evidenceIds":["e1","e3"]},"action":{"text":"Before placing machinery on the market and/or putting it into service, the manufacturer or authorised representative must draw up the EC declaration of conformity in accordance with Annex II, part 1, section A, and ensure that it accompanies the machinery.","evidenceIds":["e1","e2"]},"conditions":[{"text":"'Machinery' means the products in Article 1(1)(a) to (f). Partly completed machinery follows Articles 5(2) and 13 instead.","evidenceIds":["e4","e5"]}],"timing":[{"text":"Before the machinery is placed on the market and/or put into service.","evidenceIds":["e1"]},{"text":"The Directive applies until its repeal with effect from 20 January 2027 (Regulation (EU) 2023/1230, Article 51(2)); that Regulation applies from the same date (Article 54, which sets other dates for listed articles). On 23 December 2026 the Directive is still the applicable text.","evidenceIds":["e6","e8"]},{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e7"]}],"limitations":["The contents of the declaration are listed in Annex II, part 1, section A, and are not stated here (one item: lk-e6d123af-b0a2-42de-9a65-c52e7c89d51b).","Emergency derogations for crisis-relevant machinery (Articles 21b to 21f; numbered 21 ter to 21 septies in Dutch) apply only when activated under Regulation (EU) 2024/2747; whether any activation exists is unknown here. They concern the notified-body procedures and the CE marking (Article 21d(1) and (7)) and are stated in the records on points (d) and (f).","One of the six duties of Article 5(1); the others are in lk-d9a1f00d-8424-4aa6-a6f4-6ad82b24ba5c, lk-b667c243-da9f-400b-806b-92787bd0c5db, lk-ee9f29a5-20e5-4c1d-b48f-a6203a57c9bf, lk-265b2972-c840-4904-8b19-20c4f3e15792, lk-6ad58e63-c959-46b1-b29d-82b11158daa9.","The Directive is addressed to the Member States; the Belgian transposition is not archived and was not read, so the Belgian wording and applicability stay unknown. Product-design duties are not automatically employer inspection duties.","Source: archived Dutch consolidated text of Directive 2006/42/EC and archived Dutch text of Regulation (EU) 2023/1230 with corrigendum marker C1; amendments not in the archived copies stay unknown. Research proposition, not an executable compliance rule.","Split on 2026-12-23 from lk-b4fe0d29-a39d-4c72-9b56-8e21d4f9a014."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-b4fe0d29-a39d-4c72-9b56-8e21d4f9a014","evidenceIds":["e1","e2"],"note":"Atomic successor: Article 5(1)(e)."}]}
```

## lk-6ad58e63-c959-46b1-b29d-82b11158daa9

- inputSha256: `2a618076ce3369a75d059ccc6ead17b8e015810779ac260eeadf2fad18bfb91c`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-cf7e10c38af4cbed54665323 (context), eu-machinery-directive-2006-42/p-a0b6022b364b868c51102e32 (cited), eu-machinery-directive-2006-42/p-438178ace560d7657e1cf38e (context), eu-machinery-directive-2006-42/p-cea84b88bd5c12f44172a338 (context), eu-machinery-directive-2006-42/p-ce9350e7bf822f5194d77b1c (cited), eu-machinery-directive-2006-42/p-cb5f751fd6e265fcc1b69882 (context), eu-machinery-directive-2006-42/p-0fdce880c5fcfa0a7dfd9682 (context), eu-machinery-directive-2006-42/p-bcaa06f19095a013db244e84 (cited), eu-machinery-directive-2006-42/p-d739209fed3e9c69537530ec (context), eu-machinery-directive-2006-42/p-cc9062a57d4296dfcdbbcbec (cited), eu-machinery-directive-2006-42/p-375855448035a9765232865d (context), eu-machinery-directive-2006-42/p-61f2a2abc637af9fc2439721 (context), eu-machinery-directive-2006-42/p-5285050b25db7f94cdeaee0d (cited), eu-machinery-directive-2006-42/p-25ca5e3d0b55080bdae4cabe (cited), eu-machinery-directive-2006-42/p-2422a94787778f96309dc223 (context), eu-machinery-directive-2006-42/p-81ea19ccfca3ef74e62f5196 (cited), eu-machinery-directive-2006-42/p-e4a803bdc0a3ba67567fef3e (cited), eu-machinery-directive-2006-42/p-ee33387469d7f72d6af84ebe (context), eu-machinery-regulation-2023-1230/p-58f086783b2cfe1429105f78 (context), eu-machinery-regulation-2023-1230/p-26ead602469a1923ba8f064a (cited), eu-machinery-regulation-2023-1230/p-bd60525390b43d8906f5cfe8 (cited), eu-machinery-regulation-2023-1230/p-ab77056e3d31317fb839b4f1 (context), eu-machinery-regulation-2023-1230/p-a06daab11490f2b92f419673 (cited), eu-machinery-regulation-2023-1230/p-675aef8eeba53e2d08597e00 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6ad58e63-c959-46b1-b29d-82b11158daa9","kind":"obligation","title":"Machinery manufacturer affixes the CE marking before placing machinery on the market or putting it into service (Directive 2006/42/EC, Article 5(1)(f))","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-a0b6022b364b868c51102e32","quote":"De fabrikant of diens gemachtigde moet, alvorens een machine in de handel te brengen en/of in bedrijf te stellen:"},{"id":"e2","sourceId":"eu-machinery-directive-2006-42","passageId":"p-a0b6022b364b868c51102e32","quote":"overeenkomstig artikel 16 de CE-markering aanbrengen."},{"id":"e3","sourceId":"eu-machinery-directive-2006-42","passageId":"p-ce9350e7bf822f5194d77b1c","quote":"„fabrikant”: elke natuurlijke persoon of rechtspersoon die een onder deze richtlijn vallende machine of niet voltooide machine ontwerpt en/of produceert, en die verantwoordelijk is voor de overeenstemming van deze machine of niet voltooide machine met deze richtlijn teneinde haar onder zijn eigen naam of merk of voor eigen gebruik in de handel te brengen of voor eigen gebruik. Bij gebreke van een fabrikant die aan deze definitie voldoet, wordt elke natuurlijke of rechtspersoon die een onder deze richtlijn vallende machine of niet voltooide machine in de handel brengt of in bedrijf stelt, als fabrikant beschouwd;"},{"id":"e4","sourceId":"eu-machinery-directive-2006-42","passageId":"p-bcaa06f19095a013db244e84","quote":"In deze richtlijn worden onder „machines” verstaan, de producten bedoeld in artikel 1, lid 1, punten a) tot en met f)."},{"id":"e5","sourceId":"eu-machinery-directive-2006-42","passageId":"p-a0b6022b364b868c51102e32","quote":"De fabrikant of diens gemachtigde moet, alvorens een niet voltooide machine in de handel te brengen, zich ervan vergewissen dat de in artikel 13 bedoelde procedures zijn afgewikkeld."},{"id":"e6","sourceId":"eu-machinery-directive-2006-42","passageId":"p-cc9062a57d4296dfcdbbcbec","quote":"De CE-markering wordt zichtbaar, leesbaar en onuitwisbaar op de machine aangebracht overeenkomstig bijlage III."},{"id":"e7","sourceId":"eu-machinery-directive-2006-42","passageId":"p-5285050b25db7f94cdeaee0d","quote":"De lidstaten zorgen ervoor dat de maatregelen ter omzetting van de artikelen 21 quater tot en met 21 septies van deze richtlijn alleen van toepassing zijn wanneer de Commissie op grond van artikel 28 van Verordening (EU) 2024/2747 een uitvoeringshandeling met betrekking tot onder deze richtlijn vallende machines heeft vastgesteld."},{"id":"e8","sourceId":"eu-machinery-directive-2006-42","passageId":"p-5285050b25db7f94cdeaee0d","quote":"De lidstaten zorgen ervoor dat de maatregelen ter omzetting van de artikelen 21 quater tot en met 21 septies van deze richtlijn alleen van toepassing zijn op machines die op grond van artikel 18, lid 4, van Verordening (EU) 2024/2747 als crisisrelevante goederen zijn aangemerkt."},{"id":"e9","sourceId":"eu-machinery-directive-2006-42","passageId":"p-5285050b25db7f94cdeaee0d","quote":"De lidstaten zorgen ervoor dat de maatregelen ter omzetting van de artikelen 21 quater tot en met 21 septies van deze richtlijn alleen van toepassing zijn tijdens de noodfase voor de interne markt die overeenkomstig artikel 18 van Verordening (EU) 2024/2747 is geactiveerd."},{"id":"e10","sourceId":"eu-machinery-directive-2006-42","passageId":"p-81ea19ccfca3ef74e62f5196","quote":"In afwijking van artikel 12 kan een lidstaat op grond van een naar behoren gemotiveerd verzoek van een marktdeelnemer toestemming verlenen voor het in de handel brengen of het in bedrijf stellen op het grondgebied van die lidstaat van specifieke machines die zijn opgenomen in de in artikel 21 ter, lid 1, bedoelde uitvoeringshandeling en waarvoor de in artikel 12 bedoelde conformiteitsbeoordelingsprocedures die de betrokkenheid van een aangemelde instantie vereisen, niet zijn uitgevoerd, maar waarvoor is aangetoond dat aan alle toepasselijke essentiële gezondheids- en veiligheidseisen van deze richtlijn is voldaan in overeenstemming met de in die vergunning bedoelde procedures."},{"id":"e11","sourceId":"eu-machinery-directive-2006-42","passageId":"p-e4a803bdc0a3ba67567fef3e","quote":"In afwijking van de artikelen 6 en 16 worden machines waarvoor overeenkomstig lid 1 van dit artikel een vergunning is verleend, niet voorzien van een CE-markering en is artikel 6 daarop niet van toepassing."},{"id":"e12","sourceId":"eu-machinery-directive-2006-42","passageId":"p-25ca5e3d0b55080bdae4cabe","quote":"Artikel 21 quinquies, lid 7, van deze richtlijn is echter zowel van toepassing tijdens de noodfase voor de interne markt als na het verstrijken of deactiveren ervan."},{"id":"e13","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-26ead602469a1923ba8f064a","quote":"Richtlijn 2006/42/EG wordt met ingang van ►C1 20 januari 2027 ◄ ingetrokken."},{"id":"e14","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-bd60525390b43d8906f5cfe8","quote":"De lidstaten belemmeren niet dat producten die vóór ►C1 20 januari 2027 ◄ overeenkomstig Richtlijn 2006/42/EG in de handel zijn gebracht, op de markt worden aangeboden."},{"id":"e15","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a06daab11490f2b92f419673","quote":"Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ ."}],"actor":{"text":"Manufacturer of the machinery or its authorised representative; failing a manufacturer within Article 2(i), whoever places the machinery on the market or puts it into service. The definition also covers machinery made for own use.","evidenceIds":["e1","e3"]},"action":{"text":"Before placing machinery on the market and/or putting it into service, the manufacturer or authorised representative must affix the CE marking in accordance with Article 16.","evidenceIds":["e1","e2"]},"conditions":[{"text":"'Machinery' means the products in Article 1(1)(a) to (f). Partly completed machinery follows Articles 5(2) and 13 instead.","evidenceIds":["e4","e5"]},{"text":"The CE marking is affixed to the machinery visibly, legibly and indelibly in accordance with Annex III (Article 16(2)).","evidenceIds":["e6"]}],"exceptions":[{"text":"Emergency derogation (Article 21d(7)): machinery authorised by a Member State under Article 21d(1) does not bear the CE marking. This is possible only where the Commission has adopted an implementing act under Article 28 of Regulation (EU) 2024/2747 for the machinery, the machinery is designated as crisis-relevant goods, and the internal market emergency mode is activated (Article 21b); the ban on the marking also continues after that mode ends.","evidenceIds":["e11","e12","e10","e7","e8","e9"]}],"timing":[{"text":"Before the machinery is placed on the market and/or put into service.","evidenceIds":["e1"]},{"text":"The Directive applies until its repeal with effect from 20 January 2027 (Regulation (EU) 2023/1230, Article 51(2)); that Regulation applies from the same date (Article 54, which sets other dates for listed articles). On 23 December 2026 the Directive is still the applicable text.","evidenceIds":["e13","e15"]},{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e14"]}],"limitations":["Whether any emergency activation exists is unknown here. The model in Annex III is not stated here; the effect of other directives that require CE marking is a separate rule (lk-c4a1f8d7-e5a1-4bd7-9c32-a9c7d1b20004).","One of the six duties of Article 5(1); the others are in lk-d9a1f00d-8424-4aa6-a6f4-6ad82b24ba5c, lk-b667c243-da9f-400b-806b-92787bd0c5db, lk-ee9f29a5-20e5-4c1d-b48f-a6203a57c9bf, lk-265b2972-c840-4904-8b19-20c4f3e15792, lk-58454ee9-6088-44fb-be9a-3a2ee249375a.","The Directive is addressed to the Member States; the Belgian transposition is not archived and was not read, so the Belgian wording and applicability stay unknown. Product-design duties are not automatically employer inspection duties.","Source: archived Dutch consolidated text of Directive 2006/42/EC and archived Dutch text of Regulation (EU) 2023/1230 with corrigendum marker C1; amendments not in the archived copies stay unknown. Research proposition, not an executable compliance rule.","Split on 2026-12-23 from lk-b4fe0d29-a39d-4c72-9b56-8e21d4f9a014."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-b4fe0d29-a39d-4c72-9b56-8e21d4f9a014","evidenceIds":["e1","e2"],"note":"Atomic successor: Article 5(1)(f)."}]}
```

## lk-b667c243-da9f-400b-806b-92787bd0c5db

- inputSha256: `41a0a5dadd534bceafc2992d339e7da3d9b4d051e85bd9ff9a11dcfdc6c8d8c2`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-cf7e10c38af4cbed54665323 (context), eu-machinery-directive-2006-42/p-a0b6022b364b868c51102e32 (cited), eu-machinery-directive-2006-42/p-438178ace560d7657e1cf38e (context), eu-machinery-directive-2006-42/p-cea84b88bd5c12f44172a338 (context), eu-machinery-directive-2006-42/p-ce9350e7bf822f5194d77b1c (cited), eu-machinery-directive-2006-42/p-cb5f751fd6e265fcc1b69882 (context), eu-machinery-directive-2006-42/p-0fdce880c5fcfa0a7dfd9682 (context), eu-machinery-directive-2006-42/p-bcaa06f19095a013db244e84 (cited), eu-machinery-directive-2006-42/p-8d72dc514ad8421b5ebc8f12 (context), eu-machinery-directive-2006-42/p-755e353b8734af93a09a6378 (cited), eu-machinery-directive-2006-42/p-cbc1b5ad6526b973ee4cc019 (context), eu-machinery-regulation-2023-1230/p-58f086783b2cfe1429105f78 (context), eu-machinery-regulation-2023-1230/p-26ead602469a1923ba8f064a (cited), eu-machinery-regulation-2023-1230/p-bd60525390b43d8906f5cfe8 (cited), eu-machinery-regulation-2023-1230/p-ab77056e3d31317fb839b4f1 (context), eu-machinery-regulation-2023-1230/p-a06daab11490f2b92f419673 (cited), eu-machinery-regulation-2023-1230/p-675aef8eeba53e2d08597e00 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b667c243-da9f-400b-806b-92787bd0c5db","kind":"obligation","title":"Machinery manufacturer ensures that the technical file is available before placing machinery on the market or putting it into service (Directive 2006/42/EC, Article 5(1)(b))","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-a0b6022b364b868c51102e32","quote":"De fabrikant of diens gemachtigde moet, alvorens een machine in de handel te brengen en/of in bedrijf te stellen:"},{"id":"e2","sourceId":"eu-machinery-directive-2006-42","passageId":"p-a0b6022b364b868c51102e32","quote":"zich ervan vergewissen dat het in bijlage VII, afdeling A, bedoelde technisch dossier beschikbaar is;"},{"id":"e3","sourceId":"eu-machinery-directive-2006-42","passageId":"p-ce9350e7bf822f5194d77b1c","quote":"„fabrikant”: elke natuurlijke persoon of rechtspersoon die een onder deze richtlijn vallende machine of niet voltooide machine ontwerpt en/of produceert, en die verantwoordelijk is voor de overeenstemming van deze machine of niet voltooide machine met deze richtlijn teneinde haar onder zijn eigen naam of merk of voor eigen gebruik in de handel te brengen of voor eigen gebruik. Bij gebreke van een fabrikant die aan deze definitie voldoet, wordt elke natuurlijke of rechtspersoon die een onder deze richtlijn vallende machine of niet voltooide machine in de handel brengt of in bedrijf stelt, als fabrikant beschouwd;"},{"id":"e4","sourceId":"eu-machinery-directive-2006-42","passageId":"p-bcaa06f19095a013db244e84","quote":"In deze richtlijn worden onder „machines” verstaan, de producten bedoeld in artikel 1, lid 1, punten a) tot en met f)."},{"id":"e5","sourceId":"eu-machinery-directive-2006-42","passageId":"p-a0b6022b364b868c51102e32","quote":"De fabrikant of diens gemachtigde moet, alvorens een niet voltooide machine in de handel te brengen, zich ervan vergewissen dat de in artikel 13 bedoelde procedures zijn afgewikkeld."},{"id":"e6","sourceId":"eu-machinery-directive-2006-42","passageId":"p-755e353b8734af93a09a6378","quote":"Het technische dossier moet aantonen dat de machine in overeenstemming is met de eisen van de richtlijn."},{"id":"e7","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-26ead602469a1923ba8f064a","quote":"Richtlijn 2006/42/EG wordt met ingang van ►C1 20 januari 2027 ◄ ingetrokken."},{"id":"e8","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-bd60525390b43d8906f5cfe8","quote":"De lidstaten belemmeren niet dat producten die vóór ►C1 20 januari 2027 ◄ overeenkomstig Richtlijn 2006/42/EG in de handel zijn gebracht, op de markt worden aangeboden."},{"id":"e9","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a06daab11490f2b92f419673","quote":"Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ ."}],"actor":{"text":"Manufacturer of the machinery or its authorised representative; failing a manufacturer within Article 2(i), whoever places the machinery on the market or puts it into service. The definition also covers machinery made for own use.","evidenceIds":["e1","e3"]},"action":{"text":"Before placing machinery on the market and/or putting it into service, the manufacturer or authorised representative must ensure that the technical file referred to in Annex VII, part A, is available.","evidenceIds":["e1","e2"]},"conditions":[{"text":"'Machinery' means the products in Article 1(1)(a) to (f). Partly completed machinery follows Articles 5(2) and 13 instead.","evidenceIds":["e4","e5"]},{"text":"The technical file must show that the machinery complies with the requirements of the Directive (Annex VII, part A).","evidenceIds":["e6"]}],"timing":[{"text":"Before the machinery is placed on the market and/or put into service.","evidenceIds":["e1"]},{"text":"The Directive applies until its repeal with effect from 20 January 2027 (Regulation (EU) 2023/1230, Article 51(2)); that Regulation applies from the same date (Article 54, which sets other dates for listed articles). On 23 December 2026 the Directive is still the applicable text.","evidenceIds":["e7","e9"]},{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e8"]}],"limitations":["The contents of the file (Annex VII, part A, point 1) are not stated here. Availability to the authorities for at least ten years is a separate rule (lk-e095b416-c2d8-41cd-a41e-40f393291799).","Emergency derogations for crisis-relevant machinery (Articles 21b to 21f; numbered 21 ter to 21 septies in Dutch) apply only when activated under Regulation (EU) 2024/2747; whether any activation exists is unknown here. They concern the notified-body procedures and the CE marking (Article 21d(1) and (7)) and are stated in the records on points (d) and (f).","One of the six duties of Article 5(1); the others are in lk-d9a1f00d-8424-4aa6-a6f4-6ad82b24ba5c, lk-ee9f29a5-20e5-4c1d-b48f-a6203a57c9bf, lk-265b2972-c840-4904-8b19-20c4f3e15792, lk-58454ee9-6088-44fb-be9a-3a2ee249375a, lk-6ad58e63-c959-46b1-b29d-82b11158daa9.","The Directive is addressed to the Member States; the Belgian transposition is not archived and was not read, so the Belgian wording and applicability stay unknown. Product-design duties are not automatically employer inspection duties.","Source: archived Dutch consolidated text of Directive 2006/42/EC and archived Dutch text of Regulation (EU) 2023/1230 with corrigendum marker C1; amendments not in the archived copies stay unknown. Research proposition, not an executable compliance rule.","Split on 2026-12-23 from lk-b4fe0d29-a39d-4c72-9b56-8e21d4f9a014."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-b4fe0d29-a39d-4c72-9b56-8e21d4f9a014","evidenceIds":["e1","e2"],"note":"Atomic successor: Article 5(1)(b)."}]}
```

## lk-d3a9c8b1-e5a1-4bd7-9c32-a9c7d1b20000

- inputSha256: `acc4bdddb8f4c6a0f1c8fe7416f41f66e6a766e301fd5e2f829c73c0ff7ea14c`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-dfc80625046962c41dee26b0 (context), eu-machinery-directive-2006-42/p-3a09de13039dee41d7ffe552 (cited), eu-machinery-directive-2006-42/p-d5f0a35611b6aad363fac146 (context), eu-machinery-directive-2006-42/p-0fdce880c5fcfa0a7dfd9682 (context), eu-machinery-directive-2006-42/p-bcaa06f19095a013db244e84 (cited), eu-machinery-directive-2006-42/p-cea84b88bd5c12f44172a338 (context), eu-machinery-regulation-2023-1230/p-58f086783b2cfe1429105f78 (context), eu-machinery-regulation-2023-1230/p-26ead602469a1923ba8f064a (cited), eu-machinery-regulation-2023-1230/p-bd60525390b43d8906f5cfe8 (cited), eu-machinery-regulation-2023-1230/p-ab77056e3d31317fb839b4f1 (context), eu-machinery-regulation-2023-1230/p-a06daab11490f2b92f419673 (cited), eu-machinery-regulation-2023-1230/p-675aef8eeba53e2d08597e00 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-d3a9c8b1-e5a1-4bd7-9c32-a9c7d1b20000","kind":"definition","title":"Directive 2006/42/EC applies to machinery and six other product categories (Article 1(1))","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-3a09de13039dee41d7ffe552","quote":"Deze richtlijn is van toepassing op de volgende producten:"},{"id":"e2","sourceId":"eu-machinery-directive-2006-42","passageId":"p-3a09de13039dee41d7ffe552","quote":"machines;"},{"id":"e3","sourceId":"eu-machinery-directive-2006-42","passageId":"p-3a09de13039dee41d7ffe552","quote":"verwisselbare uitrustingsstukken;"},{"id":"e4","sourceId":"eu-machinery-directive-2006-42","passageId":"p-3a09de13039dee41d7ffe552","quote":"veiligheidscomponenten;"},{"id":"e5","sourceId":"eu-machinery-directive-2006-42","passageId":"p-3a09de13039dee41d7ffe552","quote":"hijs- en hefgereedschappen;"},{"id":"e6","sourceId":"eu-machinery-directive-2006-42","passageId":"p-3a09de13039dee41d7ffe552","quote":"kettingen, kabels en banden;"},{"id":"e7","sourceId":"eu-machinery-directive-2006-42","passageId":"p-3a09de13039dee41d7ffe552","quote":"verwijderbare mechanische overbrengingssystemen;"},{"id":"e8","sourceId":"eu-machinery-directive-2006-42","passageId":"p-3a09de13039dee41d7ffe552","quote":"niet voltooide machines."},{"id":"e9","sourceId":"eu-machinery-directive-2006-42","passageId":"p-3a09de13039dee41d7ffe552","quote":"Deze richtlijn is niet van toepassing op:"},{"id":"e10","sourceId":"eu-machinery-directive-2006-42","passageId":"p-bcaa06f19095a013db244e84","quote":"In deze richtlijn worden onder „machines” verstaan, de producten bedoeld in artikel 1, lid 1, punten a) tot en met f)."},{"id":"e11","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-26ead602469a1923ba8f064a","quote":"Richtlijn 2006/42/EG wordt met ingang van ►C1 20 januari 2027 ◄ ingetrokken."},{"id":"e12","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-bd60525390b43d8906f5cfe8","quote":"De lidstaten belemmeren niet dat producten die vóór ►C1 20 januari 2027 ◄ overeenkomstig Richtlijn 2006/42/EG in de handel zijn gebracht, op de markt worden aangeboden."},{"id":"e13","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a06daab11490f2b92f419673","quote":"Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ ."}],"actor":{"text":"No addressee: Article 1(1) defines which products are covered.","evidenceIds":["e1"]},"action":{"text":"Directive 2006/42/EC applies to: (a) machinery; (b) interchangeable equipment; (c) safety components; (d) lifting accessories; (e) chains, ropes and webbing; (f) removable mechanical transmission devices; (g) partly completed machinery.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8"]},"conditions":[{"text":"In the Directive the word 'machinery' (machines) means the products in points (a) to (f); partly completed machinery (point (g)) is not included in that word (Article 2).","evidenceIds":["e10"]}],"exceptions":[{"text":"The Directive does not apply to the products listed in Article 1(2)(a) to (l). Only point (a), identical replacement safety components supplied by the original manufacturer, is stated in a separate record (lk-f8e71a9c-e5a1-4bd7-9c32-a9c7d1b20001); the others must be read in the text.","evidenceIds":["e9"]}],"timing":[{"text":"The Directive applies until its repeal with effect from 20 January 2027 (Regulation (EU) 2023/1230, Article 51(2)); that Regulation applies from the same date (Article 54, which sets other dates for listed articles). On 23 December 2026 the Directive is still the applicable text.","evidenceIds":["e11","e13"]},{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e12"]}],"limitations":["The Directive is addressed to the Member States; the Belgian transposition is not archived and was not read, so the Belgian wording and applicability stay unknown. Product-design duties are not automatically employer inspection duties.","The definitions of the seven categories (Article 2) and the content of exclusions (b) to (l) are not stated here.","Source: archived Dutch consolidated text of Directive 2006/42/EC and archived Dutch text of Regulation (EU) 2023/1230 with corrigendum marker C1; amendments not in the archived copies stay unknown. Research proposition, not an executable compliance rule.","LR5 improvement 2026-12-23: restated as a scope rule without an addressee, the operative words of Article 1(2), the Article 2 meaning of machinery and the repeal date added. Review reset because the digest changed."]}
```

## lk-d9a1f00d-8424-4aa6-a6f4-6ad82b24ba5c

- inputSha256: `f5c6676277935622a11e74465881cbb8b987e677bb921035b6231a3419220528`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-cf7e10c38af4cbed54665323 (context), eu-machinery-directive-2006-42/p-a0b6022b364b868c51102e32 (cited), eu-machinery-directive-2006-42/p-438178ace560d7657e1cf38e (context), eu-machinery-directive-2006-42/p-cea84b88bd5c12f44172a338 (context), eu-machinery-directive-2006-42/p-ce9350e7bf822f5194d77b1c (cited), eu-machinery-directive-2006-42/p-cb5f751fd6e265fcc1b69882 (context), eu-machinery-directive-2006-42/p-0fdce880c5fcfa0a7dfd9682 (context), eu-machinery-directive-2006-42/p-bcaa06f19095a013db244e84 (cited), eu-machinery-directive-2006-42/p-62d69c2fe0bee7b26a22ae0a (context), eu-machinery-directive-2006-42/p-b8f648b0edf8a653a62b4d25 (cited), eu-machinery-directive-2006-42/p-3b7f77a2ad009a379beb969b (context), eu-machinery-regulation-2023-1230/p-58f086783b2cfe1429105f78 (context), eu-machinery-regulation-2023-1230/p-26ead602469a1923ba8f064a (cited), eu-machinery-regulation-2023-1230/p-bd60525390b43d8906f5cfe8 (cited), eu-machinery-regulation-2023-1230/p-ab77056e3d31317fb839b4f1 (context), eu-machinery-regulation-2023-1230/p-a06daab11490f2b92f419673 (cited), eu-machinery-regulation-2023-1230/p-675aef8eeba53e2d08597e00 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d9a1f00d-8424-4aa6-a6f4-6ad82b24ba5c","kind":"obligation","title":"Machinery manufacturer ensures compliance with the applicable essential health and safety requirements before placing machinery on the market or putting it into service (Directive 2006/42/EC, Article 5(1)(a))","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-a0b6022b364b868c51102e32","quote":"De fabrikant of diens gemachtigde moet, alvorens een machine in de handel te brengen en/of in bedrijf te stellen:"},{"id":"e2","sourceId":"eu-machinery-directive-2006-42","passageId":"p-a0b6022b364b868c51102e32","quote":"zich ervan vergewissen dat deze machine in overeenstemming is met de toepasselijke, in bijlage I vermelde essentiële gezondheids- en veiligheidseisen;"},{"id":"e3","sourceId":"eu-machinery-directive-2006-42","passageId":"p-ce9350e7bf822f5194d77b1c","quote":"„fabrikant”: elke natuurlijke persoon of rechtspersoon die een onder deze richtlijn vallende machine of niet voltooide machine ontwerpt en/of produceert, en die verantwoordelijk is voor de overeenstemming van deze machine of niet voltooide machine met deze richtlijn teneinde haar onder zijn eigen naam of merk of voor eigen gebruik in de handel te brengen of voor eigen gebruik. Bij gebreke van een fabrikant die aan deze definitie voldoet, wordt elke natuurlijke of rechtspersoon die een onder deze richtlijn vallende machine of niet voltooide machine in de handel brengt of in bedrijf stelt, als fabrikant beschouwd;"},{"id":"e4","sourceId":"eu-machinery-directive-2006-42","passageId":"p-bcaa06f19095a013db244e84","quote":"In deze richtlijn worden onder „machines” verstaan, de producten bedoeld in artikel 1, lid 1, punten a) tot en met f)."},{"id":"e5","sourceId":"eu-machinery-directive-2006-42","passageId":"p-a0b6022b364b868c51102e32","quote":"De fabrikant of diens gemachtigde moet, alvorens een niet voltooide machine in de handel te brengen, zich ervan vergewissen dat de in artikel 13 bedoelde procedures zijn afgewikkeld."},{"id":"e6","sourceId":"eu-machinery-directive-2006-42","passageId":"p-b8f648b0edf8a653a62b4d25","quote":"De verplichtingen die zijn vervat in de essentiële veiligheids- en gezondheidseisen zijn alleen van toepassing indien het gevaar in kwestie bij de betrokken machine aanwezig is wanneer deze op de door de fabrikant of diens gemachtigde bedoelde wijze, dan wel in voorzienbare abnormale omstandigheden wordt gebruikt. De beginselen van geïntegreerde veiligheid van punt 1.1.2 en de voorschriften inzake markering en gebruiksaanwijzing van de punten 1.7.3 en 1.7.4 gelden in ieder geval."},{"id":"e7","sourceId":"eu-machinery-directive-2006-42","passageId":"p-b8f648b0edf8a653a62b4d25","quote":"De in deze bijlage vermelde essentiële veiligheids- en gezondheidseisen zijn dwingend. Gezien de stand van de techniek is het evenwel mogelijk dat de daarin gestelde doelen niet kunnen worden bereikt. In dat geval moeten die doelstellingen bij het ontwerp en de bouw van de machine zoveel mogelijk worden nagestreefd."},{"id":"e8","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-26ead602469a1923ba8f064a","quote":"Richtlijn 2006/42/EG wordt met ingang van ►C1 20 januari 2027 ◄ ingetrokken."},{"id":"e9","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-bd60525390b43d8906f5cfe8","quote":"De lidstaten belemmeren niet dat producten die vóór ►C1 20 januari 2027 ◄ overeenkomstig Richtlijn 2006/42/EG in de handel zijn gebracht, op de markt worden aangeboden."},{"id":"e10","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a06daab11490f2b92f419673","quote":"Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ ."}],"actor":{"text":"Manufacturer of the machinery or its authorised representative; failing a manufacturer within Article 2(i), whoever places the machinery on the market or puts it into service. The definition also covers machinery made for own use.","evidenceIds":["e1","e3"]},"action":{"text":"Before placing machinery on the market and/or putting it into service, the manufacturer or authorised representative must ensure that it satisfies the applicable essential health and safety requirements of Annex I.","evidenceIds":["e1","e2"]},"conditions":[{"text":"'Machinery' means the products in Article 1(1)(a) to (f). Partly completed machinery follows Articles 5(2) and 13 instead.","evidenceIds":["e4","e5"]},{"text":"An essential requirement of Annex I applies only if the hazard in question exists for the machinery when used as intended by the manufacturer or authorised representative, or in foreseeable abnormal situations; the principles of safety integration (1.1.2) and the marking and instruction requirements (1.7.3 and 1.7.4) apply in any case (Annex I, General principles, point 2).","evidenceIds":["e6"]},{"text":"The essential requirements are mandatory, but where the state of the art does not allow their objectives to be reached, the machinery must be designed and constructed to approach them as far as possible (Annex I, General principles, point 3).","evidenceIds":["e7"]}],"timing":[{"text":"Before the machinery is placed on the market and/or put into service.","evidenceIds":["e1"]},{"text":"The Directive applies until its repeal with effect from 20 January 2027 (Regulation (EU) 2023/1230, Article 51(2)); that Regulation applies from the same date (Article 54, which sets other dates for listed articles). On 23 December 2026 the Directive is still the applicable text.","evidenceIds":["e8","e10"]},{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e9"]}],"limitations":["Emergency derogations for crisis-relevant machinery (Articles 21b to 21f; numbered 21 ter to 21 septies in Dutch) apply only when activated under Regulation (EU) 2024/2747; whether any activation exists is unknown here. They concern the notified-body procedures and the CE marking (Article 21d(1) and (7)) and are stated in the records on points (d) and (f).","One of the six duties of Article 5(1); the others are in lk-b667c243-da9f-400b-806b-92787bd0c5db, lk-ee9f29a5-20e5-4c1d-b48f-a6203a57c9bf, lk-265b2972-c840-4904-8b19-20c4f3e15792, lk-58454ee9-6088-44fb-be9a-3a2ee249375a, lk-6ad58e63-c959-46b1-b29d-82b11158daa9.","The Directive is addressed to the Member States; the Belgian transposition is not archived and was not read, so the Belgian wording and applicability stay unknown. Product-design duties are not automatically employer inspection duties.","Source: archived Dutch consolidated text of Directive 2006/42/EC and archived Dutch text of Regulation (EU) 2023/1230 with corrigendum marker C1; amendments not in the archived copies stay unknown. Research proposition, not an executable compliance rule.","Split on 2026-12-23 from lk-b4fe0d29-a39d-4c72-9b56-8e21d4f9a014."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-b4fe0d29-a39d-4c72-9b56-8e21d4f9a014","evidenceIds":["e1","e2"],"note":"Atomic successor: Article 5(1)(a)."}]}
```

## lk-ee9f29a5-20e5-4c1d-b48f-a6203a57c9bf

- inputSha256: `85e977ceb48e4929ead4734d77f2702ee4b017c2677ca149ad707316099b8579`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-cf7e10c38af4cbed54665323 (context), eu-machinery-directive-2006-42/p-a0b6022b364b868c51102e32 (cited), eu-machinery-directive-2006-42/p-438178ace560d7657e1cf38e (context), eu-machinery-directive-2006-42/p-cea84b88bd5c12f44172a338 (context), eu-machinery-directive-2006-42/p-ce9350e7bf822f5194d77b1c (cited), eu-machinery-directive-2006-42/p-cb5f751fd6e265fcc1b69882 (context), eu-machinery-directive-2006-42/p-0fdce880c5fcfa0a7dfd9682 (context), eu-machinery-directive-2006-42/p-bcaa06f19095a013db244e84 (cited), eu-machinery-regulation-2023-1230/p-58f086783b2cfe1429105f78 (context), eu-machinery-regulation-2023-1230/p-26ead602469a1923ba8f064a (cited), eu-machinery-regulation-2023-1230/p-bd60525390b43d8906f5cfe8 (cited), eu-machinery-regulation-2023-1230/p-ab77056e3d31317fb839b4f1 (context), eu-machinery-regulation-2023-1230/p-a06daab11490f2b92f419673 (cited), eu-machinery-regulation-2023-1230/p-675aef8eeba53e2d08597e00 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ee9f29a5-20e5-4c1d-b48f-a6203a57c9bf","kind":"obligation","title":"Machinery manufacturer provides the necessary information, such as the instructions before placing machinery on the market or putting it into service (Directive 2006/42/EC, Article 5(1)(c))","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-a0b6022b364b868c51102e32","quote":"De fabrikant of diens gemachtigde moet, alvorens een machine in de handel te brengen en/of in bedrijf te stellen:"},{"id":"e2","sourceId":"eu-machinery-directive-2006-42","passageId":"p-a0b6022b364b868c51102e32","quote":"inzonderheid de noodzakelijke informatie verstrekken, zoals de gebruiksaanwijzing;"},{"id":"e3","sourceId":"eu-machinery-directive-2006-42","passageId":"p-ce9350e7bf822f5194d77b1c","quote":"„fabrikant”: elke natuurlijke persoon of rechtspersoon die een onder deze richtlijn vallende machine of niet voltooide machine ontwerpt en/of produceert, en die verantwoordelijk is voor de overeenstemming van deze machine of niet voltooide machine met deze richtlijn teneinde haar onder zijn eigen naam of merk of voor eigen gebruik in de handel te brengen of voor eigen gebruik. Bij gebreke van een fabrikant die aan deze definitie voldoet, wordt elke natuurlijke of rechtspersoon die een onder deze richtlijn vallende machine of niet voltooide machine in de handel brengt of in bedrijf stelt, als fabrikant beschouwd;"},{"id":"e4","sourceId":"eu-machinery-directive-2006-42","passageId":"p-bcaa06f19095a013db244e84","quote":"In deze richtlijn worden onder „machines” verstaan, de producten bedoeld in artikel 1, lid 1, punten a) tot en met f)."},{"id":"e5","sourceId":"eu-machinery-directive-2006-42","passageId":"p-a0b6022b364b868c51102e32","quote":"De fabrikant of diens gemachtigde moet, alvorens een niet voltooide machine in de handel te brengen, zich ervan vergewissen dat de in artikel 13 bedoelde procedures zijn afgewikkeld."},{"id":"e6","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-26ead602469a1923ba8f064a","quote":"Richtlijn 2006/42/EG wordt met ingang van ►C1 20 januari 2027 ◄ ingetrokken."},{"id":"e7","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-bd60525390b43d8906f5cfe8","quote":"De lidstaten belemmeren niet dat producten die vóór ►C1 20 januari 2027 ◄ overeenkomstig Richtlijn 2006/42/EG in de handel zijn gebracht, op de markt worden aangeboden."},{"id":"e8","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a06daab11490f2b92f419673","quote":"Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ ."}],"actor":{"text":"Manufacturer of the machinery or its authorised representative; failing a manufacturer within Article 2(i), whoever places the machinery on the market or puts it into service. The definition also covers machinery made for own use.","evidenceIds":["e1","e3"]},"action":{"text":"Before placing machinery on the market and/or putting it into service, the manufacturer or authorised representative must provide, in particular, the necessary information, such as the instructions.","evidenceIds":["e1","e2"]},"conditions":[{"text":"'Machinery' means the products in Article 1(1)(a) to (f). Partly completed machinery follows Articles 5(2) and 13 instead.","evidenceIds":["e4","e5"]}],"timing":[{"text":"Before the machinery is placed on the market and/or put into service.","evidenceIds":["e1"]},{"text":"The Directive applies until its repeal with effect from 20 January 2027 (Regulation (EU) 2023/1230, Article 51(2)); that Regulation applies from the same date (Article 54, which sets other dates for listed articles). On 23 December 2026 the Directive is still the applicable text.","evidenceIds":["e6","e8"]},{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e7"]}],"limitations":["The Directive names the instructions as an example of the necessary information, not as the only item. Their content and language are governed by Annex I, point 1.7.4, and are not stated here.","Emergency derogations for crisis-relevant machinery (Articles 21b to 21f; numbered 21 ter to 21 septies in Dutch) apply only when activated under Regulation (EU) 2024/2747; whether any activation exists is unknown here. They concern the notified-body procedures and the CE marking (Article 21d(1) and (7)) and are stated in the records on points (d) and (f).","One of the six duties of Article 5(1); the others are in lk-d9a1f00d-8424-4aa6-a6f4-6ad82b24ba5c, lk-b667c243-da9f-400b-806b-92787bd0c5db, lk-265b2972-c840-4904-8b19-20c4f3e15792, lk-58454ee9-6088-44fb-be9a-3a2ee249375a, lk-6ad58e63-c959-46b1-b29d-82b11158daa9.","The Directive is addressed to the Member States; the Belgian transposition is not archived and was not read, so the Belgian wording and applicability stay unknown. Product-design duties are not automatically employer inspection duties.","Source: archived Dutch consolidated text of Directive 2006/42/EC and archived Dutch text of Regulation (EU) 2023/1230 with corrigendum marker C1; amendments not in the archived copies stay unknown. Research proposition, not an executable compliance rule.","Split on 2026-12-23 from lk-b4fe0d29-a39d-4c72-9b56-8e21d4f9a014."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-b4fe0d29-a39d-4c72-9b56-8e21d4f9a014","evidenceIds":["e1","e2"],"note":"Atomic successor: Article 5(1)(c)."}]}
```

## lk-f187c2e6-0c9d-4ad2-91b5-ade8b4e1000d

- inputSha256: `3f1a14a5e5ac82eae31b5346e92839565a2dc0a0e80153bacb82550a73e45eca`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-1a7a32eed2e834f69fb9d999 (context), eu-machinery-directive-2006-42/p-0fa5409a5c27eec422a932dc (cited), eu-machinery-directive-2006-42/p-4fea486ad3a55f0cdc6cd8c8 (context), eu-machinery-directive-2006-42/p-cf7e10c38af4cbed54665323 (context), eu-machinery-directive-2006-42/p-a0b6022b364b868c51102e32 (cited), eu-machinery-directive-2006-42/p-438178ace560d7657e1cf38e (context), eu-machinery-directive-2006-42/p-cea84b88bd5c12f44172a338 (context), eu-machinery-directive-2006-42/p-ce9350e7bf822f5194d77b1c (cited), eu-machinery-directive-2006-42/p-cb5f751fd6e265fcc1b69882 (context), eu-machinery-directive-2006-42/p-62d69c2fe0bee7b26a22ae0a (context), eu-machinery-directive-2006-42/p-b8f648b0edf8a653a62b4d25 (cited), eu-machinery-directive-2006-42/p-3b7f77a2ad009a379beb969b (context), eu-machinery-regulation-2023-1230/p-58f086783b2cfe1429105f78 (context), eu-machinery-regulation-2023-1230/p-26ead602469a1923ba8f064a (cited), eu-machinery-regulation-2023-1230/p-bd60525390b43d8906f5cfe8 (cited), eu-machinery-regulation-2023-1230/p-ab77056e3d31317fb839b4f1 (context), eu-machinery-regulation-2023-1230/p-a06daab11490f2b92f419673 (cited), eu-machinery-regulation-2023-1230/p-675aef8eeba53e2d08597e00 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-f187c2e6-0c9d-4ad2-91b5-ade8b4e1000d","kind":"obligation","title":"Machinery is fitted with one or more emergency-stop devices, with two exclusions (Directive 2006/42/EC, Annex I, 1.2.4.3)","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-0fa5409a5c27eec422a932dc","quote":"Een machine moet zijn voorzien van één of meer noodstopinrichtingen waarmee reële of dreigende gevaarlijke situaties kunnen worden afgewend."},{"id":"e2","sourceId":"eu-machinery-directive-2006-42","passageId":"p-0fa5409a5c27eec422a932dc","quote":"machines waarbij het risico niet verminderd zou worden door de noodstopinrichting, hetzij omdat deze de normale tijd waarbinnen de machine stopt niet vermindert, hetzij omdat deze het niet mogelijk maakt de in verband met het risico vereiste bijzondere maatregelen te nemen,"},{"id":"e3","sourceId":"eu-machinery-directive-2006-42","passageId":"p-0fa5409a5c27eec422a932dc","quote":"met de hand vastgehouden en/of met de hand geleide draagbare machines."},{"id":"e4","sourceId":"eu-machinery-directive-2006-42","passageId":"p-a0b6022b364b868c51102e32","quote":"De fabrikant of diens gemachtigde moet, alvorens een machine in de handel te brengen en/of in bedrijf te stellen:"},{"id":"e5","sourceId":"eu-machinery-directive-2006-42","passageId":"p-a0b6022b364b868c51102e32","quote":"zich ervan vergewissen dat deze machine in overeenstemming is met de toepasselijke, in bijlage I vermelde essentiële gezondheids- en veiligheidseisen;"},{"id":"e6","sourceId":"eu-machinery-directive-2006-42","passageId":"p-ce9350e7bf822f5194d77b1c","quote":"„fabrikant”: elke natuurlijke persoon of rechtspersoon die een onder deze richtlijn vallende machine of niet voltooide machine ontwerpt en/of produceert, en die verantwoordelijk is voor de overeenstemming van deze machine of niet voltooide machine met deze richtlijn teneinde haar onder zijn eigen naam of merk of voor eigen gebruik in de handel te brengen of voor eigen gebruik. Bij gebreke van een fabrikant die aan deze definitie voldoet, wordt elke natuurlijke of rechtspersoon die een onder deze richtlijn vallende machine of niet voltooide machine in de handel brengt of in bedrijf stelt, als fabrikant beschouwd;"},{"id":"e7","sourceId":"eu-machinery-directive-2006-42","passageId":"p-0fa5409a5c27eec422a932dc","quote":"De noodstopfunctie moet te allen tijde beschikbaar en operationeel zijn, ongeacht de bedrijfsmodus."},{"id":"e8","sourceId":"eu-machinery-directive-2006-42","passageId":"p-0fa5409a5c27eec422a932dc","quote":"Noodstopinrichtingen dienen ter ondersteuning van andere veiligheidsmaatregelen, niet ter vervanging ervan."},{"id":"e9","sourceId":"eu-machinery-directive-2006-42","passageId":"p-0fa5409a5c27eec422a932dc","quote":"Dit geldt niet voor:"},{"id":"e10","sourceId":"eu-machinery-directive-2006-42","passageId":"p-b8f648b0edf8a653a62b4d25","quote":"De verplichtingen die zijn vervat in de essentiële veiligheids- en gezondheidseisen zijn alleen van toepassing indien het gevaar in kwestie bij de betrokken machine aanwezig is wanneer deze op de door de fabrikant of diens gemachtigde bedoelde wijze, dan wel in voorzienbare abnormale omstandigheden wordt gebruikt. De beginselen van geïntegreerde veiligheid van punt 1.1.2 en de voorschriften inzake markering en gebruiksaanwijzing van de punten 1.7.3 en 1.7.4 gelden in ieder geval."},{"id":"e11","sourceId":"eu-machinery-directive-2006-42","passageId":"p-b8f648b0edf8a653a62b4d25","quote":"De in deze bijlage vermelde essentiële veiligheids- en gezondheidseisen zijn dwingend. Gezien de stand van de techniek is het evenwel mogelijk dat de daarin gestelde doelen niet kunnen worden bereikt. In dat geval moeten die doelstellingen bij het ontwerp en de bouw van de machine zoveel mogelijk worden nagestreefd."},{"id":"e12","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-26ead602469a1923ba8f064a","quote":"Richtlijn 2006/42/EG wordt met ingang van ►C1 20 januari 2027 ◄ ingetrokken."},{"id":"e13","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-bd60525390b43d8906f5cfe8","quote":"De lidstaten belemmeren niet dat producten die vóór ►C1 20 januari 2027 ◄ overeenkomstig Richtlijn 2006/42/EG in de handel zijn gebracht, op de markt worden aangeboden."},{"id":"e14","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a06daab11490f2b92f419673","quote":"Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ ."}],"actor":{"text":"Manufacturer of the machinery or its authorised representative (Article 5(1)(a)). The manufacturer is whoever designs and/or manufactures the machinery and is responsible for its conformity, including for own use; failing such a person, whoever places it on the market or puts it into service (Article 2(i)).","evidenceIds":["e4","e5","e6"]},"action":{"text":"Machinery must be fitted with one or more emergency-stop devices with which actual or impending dangerous situations can be averted. The emergency-stop function must be available and operational at all times, whatever the operating mode.","evidenceIds":["e1","e7"]},"conditions":[{"text":"The requirement applies only if the hazard in question exists for the machinery when used as intended by the manufacturer or authorised representative, or in foreseeable abnormal situations (Annex I, General principles, point 2).","evidenceIds":["e10"]},{"text":"The essential requirements are mandatory, but where the state of the art does not allow their objectives to be reached, the machinery must be designed and constructed to approach them as far as possible (Annex I, General principles, point 3).","evidenceIds":["e11"]},{"text":"Emergency-stop devices support other safety measures and do not replace them.","evidenceIds":["e8"]}],"exceptions":[{"text":"Machinery for which an emergency-stop device would not reduce the risk, either because it would not shorten the normal stopping time or because it would not allow the special measures required by the risk to be taken.","evidenceIds":["e9","e2"]},{"text":"Hand-held and/or hand-guided portable machinery.","evidenceIds":["e9","e3"]}],"timing":[{"text":"The Directive applies until its repeal with effect from 20 January 2027 (Regulation (EU) 2023/1230, Article 51(2)); that Regulation applies from the same date (Article 54, which sets other dates for listed articles). On 23 December 2026 the Directive is still the applicable text.","evidenceIds":["e12","e14"]},{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e13"]}],"limitations":["The Directive is addressed to the Member States; the Belgian transposition is not archived and was not read, so the Belgian wording and applicability stay unknown. Product-design duties are not automatically employer inspection duties.","Not stated here: the design requirements of point 1.2.4.3 for the device itself (recognisable and quickly accessible controls, stopping as quickly as possible without extra risk, holding the stop command, release and restart) and point 1.2.4.4 on assemblies of machinery.","Source: archived Dutch consolidated text of Directive 2006/42/EC and archived Dutch text of Regulation (EU) 2023/1230 with corrigendum marker C1; amendments not in the archived copies stay unknown. Research proposition, not an executable compliance rule.","LR5 improvement 2026-12-23: the Annex I general principles, availability in every mode, the supporting role, both reasons of the first exclusion, the actor and the repeal date added with quotations. Review reset because the digest changed."]}
```

## lk-f8e71a9c-e5a1-4bd7-9c32-a9c7d1b20001

- inputSha256: `ef27df4765ea9527dc0803826fa703e18048e03313cbbb0d089477231fdb462a`
- dependencyDigests: `{"lk-d3a9c8b1-e5a1-4bd7-9c32-a9c7d1b20000": "acc4bdddb8f4c6a0f1c8fe7416f41f66e6a766e301fd5e2f829c73c0ff7ea14c"}`
- passages: eu-machinery-directive-2006-42/p-3a09de13039dee41d7ffe552 (cited), eu-machinery-directive-2006-42/p-d5f0a35611b6aad363fac146 (cited), eu-machinery-directive-2006-42/p-03a902515415f41c171e2c06 (context), eu-machinery-directive-2006-42/p-dfc80625046962c41dee26b0 (context), eu-machinery-regulation-2023-1230/p-58f086783b2cfe1429105f78 (context), eu-machinery-regulation-2023-1230/p-26ead602469a1923ba8f064a (cited), eu-machinery-regulation-2023-1230/p-bd60525390b43d8906f5cfe8 (cited), eu-machinery-regulation-2023-1230/p-ab77056e3d31317fb839b4f1 (context), eu-machinery-regulation-2023-1230/p-a06daab11490f2b92f419673 (cited), eu-machinery-regulation-2023-1230/p-675aef8eeba53e2d08597e00 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f8e71a9c-e5a1-4bd7-9c32-a9c7d1b20001","kind":"exception","title":"Directive 2006/42/EC does not apply to safety components replacing identical components and supplied by the manufacturer of the original machinery (Article 1(2)(a))","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-d5f0a35611b6aad363fac146","quote":"veiligheidscomponenten die bestemd zijn om identieke componenten te vervangen en die geleverd zijn door de fabrikant van de oorspronkelijke machine;"},{"id":"e2","sourceId":"eu-machinery-directive-2006-42","passageId":"p-3a09de13039dee41d7ffe552","quote":"Deze richtlijn is niet van toepassing op:"},{"id":"e3","sourceId":"eu-machinery-directive-2006-42","passageId":"p-3a09de13039dee41d7ffe552","quote":"Deze richtlijn is van toepassing op de volgende producten:"},{"id":"e4","sourceId":"eu-machinery-directive-2006-42","passageId":"p-3a09de13039dee41d7ffe552","quote":"veiligheidscomponenten;"},{"id":"e5","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-26ead602469a1923ba8f064a","quote":"Richtlijn 2006/42/EG wordt met ingang van ►C1 20 januari 2027 ◄ ingetrokken."},{"id":"e6","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-bd60525390b43d8906f5cfe8","quote":"De lidstaten belemmeren niet dat producten die vóór ►C1 20 januari 2027 ◄ overeenkomstig Richtlijn 2006/42/EG in de handel zijn gebracht, op de markt worden aangeboden."},{"id":"e7","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a06daab11490f2b92f419673","quote":"Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ ."}],"actor":{"text":"No addressee: Article 1(2)(a) excludes products from the scope of the Directive.","evidenceIds":["e2","e1"]},"action":{"text":"The Directive does not apply to safety components intended to replace identical components and supplied by the manufacturer of the original machinery.","evidenceIds":["e2","e1"]},"conditions":[{"text":"The component is intended to replace an identical component.","evidenceIds":["e1"]},{"text":"The component is supplied by the manufacturer of the original machinery. Both conditions must be met; a component from another supplier, or a non-identical one, is not covered by this exclusion.","evidenceIds":["e1"]}],"timing":[{"text":"The Directive applies until its repeal with effect from 20 January 2027 (Regulation (EU) 2023/1230, Article 51(2)); that Regulation applies from the same date (Article 54, which sets other dates for listed articles). On 23 December 2026 the Directive is still the applicable text.","evidenceIds":["e5","e7"]},{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e6"]}],"limitations":["The Directive is addressed to the Member States; the Belgian transposition is not archived and was not read, so the Belgian wording and applicability stay unknown. Product-design duties are not automatically employer inspection duties.","Source: archived Dutch consolidated text of Directive 2006/42/EC and archived Dutch text of Regulation (EU) 2023/1230 with corrigendum marker C1; amendments not in the archived copies stay unknown. Research proposition, not an executable compliance rule.","LR5 improvement 2026-12-23: operative exclusion words quoted, supply by the original manufacturer moved to the conditions, link to the Article 1(1) scope record and the repeal date added. Review reset because the digest changed."],"relationships":[{"type":"EXCEPTION_TO","target":"lk-d3a9c8b1-e5a1-4bd7-9c32-a9c7d1b20000","evidenceIds":["e2","e3","e4","e1"],"note":"Article 1(2)(a) removes these safety components from the scope that Article 1(1)(c) gives the Directive."}]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### eu-machinery-directive-2006-42 p-cf7e10c38af4cbed54665323 (context by lk-265b2972-c840-4904-8b19-20c4f3e15792, lk-58454ee9-6088-44fb-be9a-3a2ee249375a, lk-6ad58e63-c959-46b1-b29d-82b11158daa9, lk-b667c243-da9f-400b-806b-92787bd0c5db, lk-d9a1f00d-8424-4aa6-a6f4-6ad82b24ba5c, lk-ee9f29a5-20e5-4c1d-b48f-a6203a57c9bf, lk-f187c2e6-0c9d-4ad2-91b5-ade8b4e1000d)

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

### eu-machinery-directive-2006-42 p-a0b6022b364b868c51102e32 (cited by lk-265b2972-c840-4904-8b19-20c4f3e15792, lk-58454ee9-6088-44fb-be9a-3a2ee249375a, lk-6ad58e63-c959-46b1-b29d-82b11158daa9, lk-b667c243-da9f-400b-806b-92787bd0c5db, lk-d9a1f00d-8424-4aa6-a6f4-6ad82b24ba5c, lk-ee9f29a5-20e5-4c1d-b48f-a6203a57c9bf, lk-f187c2e6-0c9d-4ad2-91b5-ade8b4e1000d)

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

### eu-machinery-directive-2006-42 p-438178ace560d7657e1cf38e (context by lk-265b2972-c840-4904-8b19-20c4f3e15792, lk-58454ee9-6088-44fb-be9a-3a2ee249375a, lk-6ad58e63-c959-46b1-b29d-82b11158daa9, lk-b667c243-da9f-400b-806b-92787bd0c5db, lk-d9a1f00d-8424-4aa6-a6f4-6ad82b24ba5c, lk-ee9f29a5-20e5-4c1d-b48f-a6203a57c9bf, lk-f187c2e6-0c9d-4ad2-91b5-ade8b4e1000d)

```text
4.
Wanneer de machines ook vallen onder andere richtlijnen, die betrekking hebben op andere aspecten en voorzien in het aanbrengen van de CE-markering, wordt door deze markering aangegeven dat de machines ook aan die andere richtlijnen voldoen.
Wanneer de fabrikant of diens gemachtigde op grond van een of meer van die richtlijnen echter gedurende een overgangsperiode de toe te passen regeling kan kiezen, wordt door de CE-markering uitsluitend aangegeven dat de machine in overeenstemming is met de bepalingen van de door de fabrikant of diens gemachtigde toegepaste richtlijnen. De verwijzingen naar de toegepaste richtlijnen, zoals in het Publicatieblad van de Europese Unie bekendgemaakt, moeten in de EG-verklaring van overeenstemming worden vermeld.
```

### eu-machinery-directive-2006-42 p-cea84b88bd5c12f44172a338 (context by lk-265b2972-c840-4904-8b19-20c4f3e15792, lk-58454ee9-6088-44fb-be9a-3a2ee249375a, lk-6ad58e63-c959-46b1-b29d-82b11158daa9, lk-b667c243-da9f-400b-806b-92787bd0c5db, lk-d3a9c8b1-e5a1-4bd7-9c32-a9c7d1b20000, lk-d9a1f00d-8424-4aa6-a6f4-6ad82b24ba5c, lk-ee9f29a5-20e5-4c1d-b48f-a6203a57c9bf, lk-f187c2e6-0c9d-4ad2-91b5-ade8b4e1000d)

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

### eu-machinery-directive-2006-42 p-ce9350e7bf822f5194d77b1c (cited by lk-265b2972-c840-4904-8b19-20c4f3e15792, lk-58454ee9-6088-44fb-be9a-3a2ee249375a, lk-6ad58e63-c959-46b1-b29d-82b11158daa9, lk-b667c243-da9f-400b-806b-92787bd0c5db, lk-d9a1f00d-8424-4aa6-a6f4-6ad82b24ba5c, lk-ee9f29a5-20e5-4c1d-b48f-a6203a57c9bf, lk-f187c2e6-0c9d-4ad2-91b5-ade8b4e1000d)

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

### eu-machinery-directive-2006-42 p-cb5f751fd6e265fcc1b69882 (context by lk-265b2972-c840-4904-8b19-20c4f3e15792, lk-58454ee9-6088-44fb-be9a-3a2ee249375a, lk-6ad58e63-c959-46b1-b29d-82b11158daa9, lk-b667c243-da9f-400b-806b-92787bd0c5db, lk-d9a1f00d-8424-4aa6-a6f4-6ad82b24ba5c, lk-ee9f29a5-20e5-4c1d-b48f-a6203a57c9bf, lk-f187c2e6-0c9d-4ad2-91b5-ade8b4e1000d)

```text
Artikel 3
Bijzondere richtlijnen
Wanneer voor machines de in bijlage I bedoelde gevaren al geheel of gedeeltelijk en meer specifiek door andere communautaire richtlijnen worden bestreken, is de onderhavige richtlijn, wat betreft bovengenoemde gevaren, vanaf de toepassingsdatum van die andere richtlijnen niet of niet langer van toepassing op die machines.
```

### eu-machinery-directive-2006-42 p-0fdce880c5fcfa0a7dfd9682 (context by lk-265b2972-c840-4904-8b19-20c4f3e15792, lk-58454ee9-6088-44fb-be9a-3a2ee249375a, lk-6ad58e63-c959-46b1-b29d-82b11158daa9, lk-b667c243-da9f-400b-806b-92787bd0c5db, lk-d3a9c8b1-e5a1-4bd7-9c32-a9c7d1b20000, lk-d9a1f00d-8424-4aa6-a6f4-6ad82b24ba5c, lk-ee9f29a5-20e5-4c1d-b48f-a6203a57c9bf)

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

### eu-machinery-directive-2006-42 p-bcaa06f19095a013db244e84 (cited by lk-265b2972-c840-4904-8b19-20c4f3e15792, lk-58454ee9-6088-44fb-be9a-3a2ee249375a, lk-6ad58e63-c959-46b1-b29d-82b11158daa9, lk-b667c243-da9f-400b-806b-92787bd0c5db, lk-d3a9c8b1-e5a1-4bd7-9c32-a9c7d1b20000, lk-d9a1f00d-8424-4aa6-a6f4-6ad82b24ba5c, lk-ee9f29a5-20e5-4c1d-b48f-a6203a57c9bf)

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

### eu-machinery-directive-2006-42 p-0ef08b2d1e7b272becc6842d (context by lk-265b2972-c840-4904-8b19-20c4f3e15792)

```text
Wanneer een machine niet met de richtlijn in overeenstemming is en toch van de CE-markering is voorzien, neemt de bevoegde lidstaat passende maatregelen jegens degene die de markering heeft aangebracht en stelt hij de Commissie hiervan in kennis. De Commissie stelt de andere lidstaten in kennis.
6.
De Commissie ziet erop toe dat de lidstaten van het verloop en de resultaten van de procedure op de hoogte worden gehouden.
```

### eu-machinery-directive-2006-42 p-714b1e2d02c98a6600f7bfe6 (cited by lk-265b2972-c840-4904-8b19-20c4f3e15792)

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

### eu-machinery-directive-2006-42 p-c916cc9bf09ef413d5277737 (context by lk-265b2972-c840-4904-8b19-20c4f3e15792)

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

### eu-machinery-directive-2006-42 p-61f2a2abc637af9fc2439721 (context by lk-265b2972-c840-4904-8b19-20c4f3e15792, lk-6ad58e63-c959-46b1-b29d-82b11158daa9)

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

### eu-machinery-directive-2006-42 p-5285050b25db7f94cdeaee0d (cited by lk-265b2972-c840-4904-8b19-20c4f3e15792, lk-6ad58e63-c959-46b1-b29d-82b11158daa9)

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

### eu-machinery-directive-2006-42 p-25ca5e3d0b55080bdae4cabe (cited by lk-265b2972-c840-4904-8b19-20c4f3e15792, lk-6ad58e63-c959-46b1-b29d-82b11158daa9)

```text
Artikel 21 quinquies, lid 7, van deze richtlijn is echter zowel van toepassing tijdens de noodfase voor de interne markt als na het verstrijken of deactiveren ervan.
4.
De Commissie kan uitvoeringshandelingen vaststellen met betrekking tot de te nemen corrigerende of beperkende maatregelen, de te volgen procedures en de specifieke etiketterings- en traceerbaarheidsvoorschriften ten aanzien van machines die, overeenkomstig artikel 21 quinquies en artikel 21 sexies, in de handel zijn gebracht of in bedrijf zijn gesteld. Die uitvoeringshandelingen worden volgens de in artikel 22, lid 3, bedoelde onderzoeksprocedure vastgesteld.
```

### eu-machinery-directive-2006-42 p-2422a94787778f96309dc223 (context by lk-265b2972-c840-4904-8b19-20c4f3e15792, lk-6ad58e63-c959-46b1-b29d-82b11158daa9)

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

### eu-machinery-directive-2006-42 p-81ea19ccfca3ef74e62f5196 (cited by lk-265b2972-c840-4904-8b19-20c4f3e15792, lk-6ad58e63-c959-46b1-b29d-82b11158daa9)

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

### eu-machinery-directive-2006-42 p-e4a803bdc0a3ba67567fef3e (cited by lk-265b2972-c840-4904-8b19-20c4f3e15792, lk-6ad58e63-c959-46b1-b29d-82b11158daa9)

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

### eu-machinery-regulation-2023-1230 p-58f086783b2cfe1429105f78 (context by lk-265b2972-c840-4904-8b19-20c4f3e15792, lk-58454ee9-6088-44fb-be9a-3a2ee249375a, lk-6ad58e63-c959-46b1-b29d-82b11158daa9, lk-b667c243-da9f-400b-806b-92787bd0c5db, lk-d3a9c8b1-e5a1-4bd7-9c32-a9c7d1b20000, lk-d9a1f00d-8424-4aa6-a6f4-6ad82b24ba5c, lk-ee9f29a5-20e5-4c1d-b48f-a6203a57c9bf, lk-f187c2e6-0c9d-4ad2-91b5-ade8b4e1000d, lk-f8e71a9c-e5a1-4bd7-9c32-a9c7d1b20001)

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

### eu-machinery-regulation-2023-1230 p-26ead602469a1923ba8f064a (cited by lk-265b2972-c840-4904-8b19-20c4f3e15792, lk-58454ee9-6088-44fb-be9a-3a2ee249375a, lk-6ad58e63-c959-46b1-b29d-82b11158daa9, lk-b667c243-da9f-400b-806b-92787bd0c5db, lk-d3a9c8b1-e5a1-4bd7-9c32-a9c7d1b20000, lk-d9a1f00d-8424-4aa6-a6f4-6ad82b24ba5c, lk-ee9f29a5-20e5-4c1d-b48f-a6203a57c9bf, lk-f187c2e6-0c9d-4ad2-91b5-ade8b4e1000d, lk-f8e71a9c-e5a1-4bd7-9c32-a9c7d1b20001)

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

### eu-machinery-regulation-2023-1230 p-bd60525390b43d8906f5cfe8 (cited by lk-265b2972-c840-4904-8b19-20c4f3e15792, lk-58454ee9-6088-44fb-be9a-3a2ee249375a, lk-6ad58e63-c959-46b1-b29d-82b11158daa9, lk-b667c243-da9f-400b-806b-92787bd0c5db, lk-d3a9c8b1-e5a1-4bd7-9c32-a9c7d1b20000, lk-d9a1f00d-8424-4aa6-a6f4-6ad82b24ba5c, lk-ee9f29a5-20e5-4c1d-b48f-a6203a57c9bf, lk-f187c2e6-0c9d-4ad2-91b5-ade8b4e1000d, lk-f8e71a9c-e5a1-4bd7-9c32-a9c7d1b20001)

```text
Artikel 52
Overgangsbepalingen
1.
De lidstaten belemmeren niet dat producten die vóór ►C1 20 januari 2027 ◄ overeenkomstig Richtlijn 2006/42/EG in de handel zijn gebracht, op de markt worden aangeboden. Hoofdstuk VI van deze verordening is echter met ingang van ►C1 19 juli 2023 ◄ in plaats van artikel 11 van Richtlijn 2006/42/EG van overeenkomstige toepassing op dergelijke producten, met inbegrip van producten waarvoor al een procedure overeenkomstig dat artikel is ingeleid.
2.
Certificaten van EG-typeonderzoek en goedkeuringsbesluiten die overeenkomstig artikel 12 van Richtlijn 2006/42/EG zijn afgegeven, blijven geldig totdat zij verstrijken.
```

### eu-machinery-regulation-2023-1230 p-ab77056e3d31317fb839b4f1 (context by lk-265b2972-c840-4904-8b19-20c4f3e15792, lk-58454ee9-6088-44fb-be9a-3a2ee249375a, lk-6ad58e63-c959-46b1-b29d-82b11158daa9, lk-b667c243-da9f-400b-806b-92787bd0c5db, lk-d3a9c8b1-e5a1-4bd7-9c32-a9c7d1b20000, lk-d9a1f00d-8424-4aa6-a6f4-6ad82b24ba5c, lk-ee9f29a5-20e5-4c1d-b48f-a6203a57c9bf, lk-f187c2e6-0c9d-4ad2-91b5-ade8b4e1000d, lk-f8e71a9c-e5a1-4bd7-9c32-a9c7d1b20001)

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

### eu-machinery-regulation-2023-1230 p-a06daab11490f2b92f419673 (cited by lk-265b2972-c840-4904-8b19-20c4f3e15792, lk-58454ee9-6088-44fb-be9a-3a2ee249375a, lk-6ad58e63-c959-46b1-b29d-82b11158daa9, lk-b667c243-da9f-400b-806b-92787bd0c5db, lk-d3a9c8b1-e5a1-4bd7-9c32-a9c7d1b20000, lk-d9a1f00d-8424-4aa6-a6f4-6ad82b24ba5c, lk-ee9f29a5-20e5-4c1d-b48f-a6203a57c9bf, lk-f187c2e6-0c9d-4ad2-91b5-ade8b4e1000d, lk-f8e71a9c-e5a1-4bd7-9c32-a9c7d1b20001)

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

### eu-machinery-regulation-2023-1230 p-675aef8eeba53e2d08597e00 (context by lk-265b2972-c840-4904-8b19-20c4f3e15792, lk-58454ee9-6088-44fb-be9a-3a2ee249375a, lk-6ad58e63-c959-46b1-b29d-82b11158daa9, lk-b667c243-da9f-400b-806b-92787bd0c5db, lk-d3a9c8b1-e5a1-4bd7-9c32-a9c7d1b20000, lk-d9a1f00d-8424-4aa6-a6f4-6ad82b24ba5c, lk-ee9f29a5-20e5-4c1d-b48f-a6203a57c9bf, lk-f187c2e6-0c9d-4ad2-91b5-ade8b4e1000d, lk-f8e71a9c-e5a1-4bd7-9c32-a9c7d1b20001)

```text
artikel 50, lid 1, met ingang van ►C1 20 oktober 2026 ◄ ;
c)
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

### eu-machinery-directive-2006-42 p-8d72dc514ad8421b5ebc8f12 (context by lk-b667c243-da9f-400b-806b-92787bd0c5db)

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

### eu-machinery-directive-2006-42 p-755e353b8734af93a09a6378 (cited by lk-b667c243-da9f-400b-806b-92787bd0c5db)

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

### eu-machinery-directive-2006-42 p-cbc1b5ad6526b973ee4cc019 (context by lk-b667c243-da9f-400b-806b-92787bd0c5db)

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

### eu-machinery-directive-2006-42 p-dfc80625046962c41dee26b0 (context by lk-d3a9c8b1-e5a1-4bd7-9c32-a9c7d1b20000, lk-f8e71a9c-e5a1-4bd7-9c32-a9c7d1b20001)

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

### eu-machinery-directive-2006-42 p-3a09de13039dee41d7ffe552 (cited by lk-d3a9c8b1-e5a1-4bd7-9c32-a9c7d1b20000, lk-f8e71a9c-e5a1-4bd7-9c32-a9c7d1b20001)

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

### eu-machinery-directive-2006-42 p-d5f0a35611b6aad363fac146 (cited by lk-d3a9c8b1-e5a1-4bd7-9c32-a9c7d1b20000, lk-f8e71a9c-e5a1-4bd7-9c32-a9c7d1b20001)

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

### eu-machinery-directive-2006-42 p-62d69c2fe0bee7b26a22ae0a (context by lk-d9a1f00d-8424-4aa6-a6f4-6ad82b24ba5c, lk-f187c2e6-0c9d-4ad2-91b5-ade8b4e1000d)

```text
Artikel 28
Inwerkingtreding
Deze richtlijn treedt in werking op de twintigste dag volgende op die van haar bekendmaking in het Publicatieblad van de Europese Unie.
```

### eu-machinery-directive-2006-42 p-b8f648b0edf8a653a62b4d25 (cited by lk-d9a1f00d-8424-4aa6-a6f4-6ad82b24ba5c, lk-f187c2e6-0c9d-4ad2-91b5-ade8b4e1000d)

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

### eu-machinery-directive-2006-42 p-3b7f77a2ad009a379beb969b (context by lk-d9a1f00d-8424-4aa6-a6f4-6ad82b24ba5c, lk-f187c2e6-0c9d-4ad2-91b5-ade8b4e1000d)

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

### eu-machinery-directive-2006-42 p-1a7a32eed2e834f69fb9d999 (context by lk-f187c2e6-0c9d-4ad2-91b5-ade8b4e1000d)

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

### eu-machinery-directive-2006-42 p-0fa5409a5c27eec422a932dc (cited by lk-f187c2e6-0c9d-4ad2-91b5-ade8b4e1000d)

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

### eu-machinery-directive-2006-42 p-4fea486ad3a55f0cdc6cd8c8 (context by lk-f187c2e6-0c9d-4ad2-91b5-ade8b4e1000d)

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

### eu-machinery-directive-2006-42 p-03a902515415f41c171e2c06 (context by lk-f8e71a9c-e5a1-4bd7-9c32-a9c7d1b20001)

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

