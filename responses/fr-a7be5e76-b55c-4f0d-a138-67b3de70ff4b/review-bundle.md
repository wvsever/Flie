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
  "seconds": 13.0,
  "detail": "run by the remote factory executor at 84f03d59ccb6235d9b52f3d41c6c0dccec2cd2f0"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.6,
  "detail": "run by the remote factory executor at 84f03d59ccb6235d9b52f3d41c6c0dccec2cd2f0"
 }
]
```

## lk-065e7f8f-dfd3-4304-a957-7aeb65b5f458

- inputSha256: `ea0318346d9b1c9bf9475b0f7661b57c00d716c9e182108028c516802f4edf9b`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-cf7e10c38af4cbed54665323 (context), eu-machinery-directive-2006-42/p-a0b6022b364b868c51102e32 (cited), eu-machinery-directive-2006-42/p-438178ace560d7657e1cf38e (context), eu-machinery-directive-2006-42/p-aaf5961641093c7dc6fe1966 (context), eu-machinery-directive-2006-42/p-5da66a28f104979cea5df6aa (cited), eu-machinery-directive-2006-42/p-9b34c4e51d6670b2128d3835 (context), eu-machinery-directive-2006-42/p-62d69c2fe0bee7b26a22ae0a (context), eu-machinery-directive-2006-42/p-b8f648b0edf8a653a62b4d25 (cited), eu-machinery-directive-2006-42/p-3b7f77a2ad009a379beb969b (context), eu-machinery-regulation-2023-1230/p-58f086783b2cfe1429105f78 (context), eu-machinery-regulation-2023-1230/p-26ead602469a1923ba8f064a (cited), eu-machinery-regulation-2023-1230/p-bd60525390b43d8906f5cfe8 (cited), eu-machinery-regulation-2023-1230/p-ab77056e3d31317fb839b4f1 (context), eu-machinery-regulation-2023-1230/p-a06daab11490f2b92f419673 (cited), eu-machinery-regulation-2023-1230/p-675aef8eeba53e2d08597e00 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-065e7f8f-dfd3-4304-a957-7aeb65b5f458","kind":"obligation","title":"Machinery Directive 2006/42 Annex I point 1.1.7: for machinery intended for use in, or itself creating, a hazardous environment, the operator must have good working conditions and be protected against all foreseeable hazards","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-a0b6022b364b868c51102e32","quote":"De fabrikant of diens gemachtigde moet, alvorens een machine in de handel te brengen en/of in bedrijf te stellen:\na)\nzich ervan vergewissen dat deze machine in overeenstemming is met de toepasselijke, in bijlage I vermelde essentiële gezondheids- en veiligheidseisen;"},{"id":"e2","sourceId":"eu-machinery-directive-2006-42","passageId":"p-5da66a28f104979cea5df6aa","quote":"Indien de machine bedoeld is om te worden gebruikt in een gevaarlijke omgeving die risico's voor de gezondheid of de veiligheid van de bediener vertoont, dan wel indien de machine zelf een gevaarlijke omgeving creëert, moet er met passende middelen voor worden gezorgd dat de bediener in goede arbeidsomstandigheden werkt en beschermd is tegen alle voorzienbare gevaren."},{"id":"e3","sourceId":"eu-machinery-directive-2006-42","passageId":"p-b8f648b0edf8a653a62b4d25","quote":"De verplichtingen die zijn vervat in de essentiële veiligheids- en gezondheidseisen zijn alleen van toepassing indien het gevaar in kwestie bij de betrokken machine aanwezig is wanneer deze op de door de fabrikant of diens gemachtigde bedoelde wijze, dan wel in voorzienbare abnormale omstandigheden wordt gebruikt."},{"id":"e4","sourceId":"eu-machinery-directive-2006-42","passageId":"p-b8f648b0edf8a653a62b4d25","quote":"Gezien de stand van de techniek is het evenwel mogelijk dat de daarin gestelde doelen niet kunnen worden bereikt. In dat geval moeten die doelstellingen bij het ontwerp en de bouw van de machine zoveel mogelijk worden nagestreefd."},{"id":"e5","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-26ead602469a1923ba8f064a","quote":"Richtlijn 2006/42/EG wordt met ingang van ►C1 20 januari 2027 ◄ ingetrokken."},{"id":"e6","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a06daab11490f2b92f419673","quote":"Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ ."},{"id":"e7","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-bd60525390b43d8906f5cfe8","quote":"De lidstaten belemmeren niet dat producten die vóór ►C1 20 januari 2027 ◄ overeenkomstig Richtlijn 2006/42/EG in de handel zijn gebracht, op de markt worden aangeboden."}],"actor":{"text":"Manufacturer or authorised representative of the machinery","evidenceIds":["e1"]},"action":{"text":"Must ensure by appropriate means that the operator works in good conditions and is protected against all foreseeable hazards.","evidenceIds":["e2"]},"conditions":[{"text":"The machinery is intended for use in a hazardous environment that presents risks to the operator's health or safety, or the machinery itself creates a hazardous environment. One of the two is enough.","evidenceIds":["e2"]},{"text":"The hazard concerned exists for the machinery when it is used as intended by the manufacturer or authorised representative, or in foreseeable abnormal situations (Annex I, general principle 2).","evidenceIds":["e3"]},{"text":"If the state of the art does not allow the objective to be reached, the machinery must be designed and built to approach it as far as possible (Annex I, general principle 3).","evidenceIds":["e4"]}],"timing":[{"text":"Regulation (EU) 2023/1230 repeals the Directive with effect from 20 January 2027 (Art. 51(2)) and applies in general from that date; some of its articles apply on other dates (Art. 54).","evidenceIds":["e5","e6"]},{"text":"Member States may not impede the making available on the market of products placed on the market in conformity with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Art. 52(1)).","evidenceIds":["e7"]}],"limitations":["Read in the archived Dutch consolidations of Directive 2006/42/EC and Regulation (EU) 2023/1230. Missing source: the Belgian transposition of the Directive is not archived and was not read, so the Belgian rule itself is UNKNOWN. The Directive is addressed to the Member States (Art. 29).","The archive labels Annex I passages \"Art. 29\" by inheritance; the actual place is Annex I.","A product-design duty; it is not by itself an employer inspection duty. Research proposition, not validated; empty arrays do not establish absence of other conditions or exceptions.","The third paragraph of point 1.1.7 is not extracted as a separate claim: where appropriate, the workstation must have an adequate cabin designed, built and/or equipped to meet the requirements of the point, with an exit that allows rapid evacuation and, where appropriate, an emergency exit in a different direction from the normal exit.","LR5 improvement 2026-12-23 (Opus, session claude-20261223-b29-im2): created as the hazardous-environment successor of lk-ac91b2d7-a6c2-48f1-9bd3-d1e7a3b20008, which joined two requirements of point 1.1.7 with different triggers. Not yet independently reviewed."],"relationships":[{"type":"SPLIT_FROM","target":"lk-ac91b2d7-a6c2-48f1-9bd3-d1e7a3b20008","evidenceIds":["e2"],"note":"Successor for the hazardous-environment requirement of point 1.1.7."}]}
```

## lk-4429838a-75a4-4c68-8a97-9d4068d87404

- inputSha256: `3f0859286fd72204ac6a27db2c872085fde26bf470c1c4b1de2effc7c0ba54b2`
- dependencyDigests: `{"lk-f8fa5f50-06fd-4264-be16-3d327eb0d832": "95a85a31345a79a5b3d4751480dfba45ff0a84cb765e5e42b73fe35e9bdbb5f5"}`
- passages: eu-driving-times-regulation-561-2006/p-4455dd00a60f7c85e5ad38fe (context), eu-driving-times-regulation-561-2006/p-e617ee7b741313f1d1130d7b (cited), eu-driving-times-regulation-561-2006/p-031606a623d029d7b553eb17 (context), tachograph-royal-decree-2016/p-6316fc95ea0abb21d980d630 (context), tachograph-royal-decree-2016/p-75afb259de943532efa038d0 (cited), tachograph-royal-decree-2016/p-c229ad25139764327c724ff8 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4429838a-75a4-4c68-8a97-9d4068d87404","kind":"obligation","title":"Regulation 561/2006 Art. 8(8): the employer pays any costs of accommodation outside the vehicle for the driver's normal and long compensatory weekly rests","jurisdiction":"EU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-e617ee7b741313f1d1130d7b","quote":"Eventuele kosten voor het verblijf buiten het voertuig worden door de werkgever gedekt."},{"id":"e2","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-e617ee7b741313f1d1130d7b","quote":"De normale wekelijkse rusttijden en wekelijkse rusttijden van meer dan 45 uur ter compensatie van eerdere verkorte wekelijkse rusttijden, mogen niet in een voertuig worden genomen."},{"id":"e3","sourceId":"tachograph-royal-decree-2016","passageId":"p-75afb259de943532efa038d0","quote":"De artikelen 5 tot 9 van Verordening 561/2006 [1 en de artikelen 3 tot en met 6 van bijlage Road-1, deel B, afdeling 2 van de Handels- en Samenwerkingsovereenkomst tussen de Europese Unie en de Europese Gemeenschap voor Atoomenergie, enerzijds, en het Verenigd Koninkrijk van Groot-Brittannië en Noord-Ierland, anderzijds, gedaan te Brussel en Londen op 30 december 2020]1 zijn niet van toepassing op het vervoer dat wordt verricht met :"}],"actor":{"text":"Employer of the driver","evidenceIds":["e1"]},"action":{"text":"Must cover any costs of accommodation outside the vehicle.","evidenceIds":["e1"]},"conditions":[{"text":"The costs arise from a weekly rest that may not be taken in the vehicle: a normal weekly rest, or a weekly rest of more than 45 hours that compensates for earlier reduced weekly rests.","evidenceIds":["e2","e1"]}],"exceptions":[{"text":"Belgium: Articles 5 to 9 of the Regulation, and so Article 8(8), do not apply to the transport listed in Art. 40 of the royal decree of 17 October 2016.","evidenceIds":["e3"]}],"limitations":["Read in the archived Dutch consolidation of Regulation (EC) No 561/2006 of 31 December 2024. Later amendments are not archived and were not read.","The Belgian royal decree of 17 October 2016 was read in the archived Dutch consolidation; the last amendment shown at Art. 40 is the royal decree of 7 March 2025. Later amendments, and any other Belgian instrument granting a derogation, are not archived and were not read: UNKNOWN.","Applies only to transport within the scope of the Regulation (Articles 2 and 3) and not to transport under the AETR agreement, which was not read. Driving and rest rules are separate from working-time rules. Research proposition, not validated; empty arrays do not establish absence of other conditions or exceptions.","The text sets no amount, ceiling, payment method or deadline and does not mention self-employed drivers. It says \"any\" costs: if there are none, nothing is due under this sentence.","LR5 improvement 2026-12-23 (Opus, session claude-20261223-b29-im2): created as the accommodation-cost successor of lk-6f3a12c9-0c9d-4ad2-91b5-ade8b4e10008. Not yet independently reviewed."],"relationships":[{"type":"SPLIT_FROM","target":"lk-6f3a12c9-0c9d-4ad2-91b5-ade8b4e10008","evidenceIds":["e1"],"note":"Successor for the employer's duty to pay accommodation costs."},{"type":"DEPENDS_ON","target":"lk-f8fa5f50-06fd-4264-be16-3d327eb0d832","evidenceIds":["e2"],"note":"The duty concerns the weekly rests that may not be taken in a vehicle."}]}
```

## lk-4f28e9a1-73d2-48b6-9fa1-fc7ab2e10004

- inputSha256: `da0d71751e48667607767b728e400de5a7bd4d6f283eb0aeb50cfc6b25c50947`
- dependencyDigests: `{}`
- passages: eu-driving-times-regulation-561-2006/p-57ee29088d55ec48907a3ce9 (context), eu-driving-times-regulation-561-2006/p-97ac278373b7685ed5c1a7d8 (cited), eu-driving-times-regulation-561-2006/p-71b967d8dfaff042ea5d87b4 (context), eu-driving-times-regulation-561-2006/p-09a4cf69ec9516bcb5d89211 (context), eu-driving-times-regulation-561-2006/p-bc58449cd239f4a6ffd73dcd (cited), tachograph-royal-decree-2016/p-6316fc95ea0abb21d980d630 (context), tachograph-royal-decree-2016/p-75afb259de943532efa038d0 (cited), tachograph-royal-decree-2016/p-c229ad25139764327c724ff8 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-4f28e9a1-73d2-48b6-9fa1-fc7ab2e10004","kind":"exception","title":"Regulation 561/2006 Art. 13(1)(q): a Member State may exempt transport of construction machinery for a construction undertaking within 100 km from Articles 5 to 9; the archived Belgian list does not contain this category","jurisdiction":"EU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-97ac278373b7685ed5c1a7d8","quote":"voertuigen of samenstellen van voertuigen die bouwmachines vervoeren voor een bouwbedrijf binnen een straal van 100 km rond de vestigingsplaats van de onderneming, op voorwaarde dat het besturen van de voertuigen niet de hoofdactiviteit van de bestuurder is;"},{"id":"e2","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-bc58449cd239f4a6ffd73dcd","quote":"Mits geen afbreuk wordt gedaan aan de doelstellingen van artikel 1, mag elke lidstaat voor zijn eigen grondgebied of, met instemming van de betrokken staat, voor het grondgebied van een andere lidstaat uitzonderingen toestaan op de artikelen 5 tot en met 9, en deze uitzonderingen laten afhangen van bijzondere voorwaarden, voor vervoer dat wordt verricht met:"},{"id":"e3","sourceId":"tachograph-royal-decree-2016","passageId":"p-75afb259de943532efa038d0","quote":"De artikelen 5 tot 9 van Verordening 561/2006 [1 en de artikelen 3 tot en met 6 van bijlage Road-1, deel B, afdeling 2 van de Handels- en Samenwerkingsovereenkomst tussen de Europese Unie en de Europese Gemeenschap voor Atoomenergie, enerzijds, en het Verenigd Koninkrijk van Groot-Brittannië en Noord-Ierland, anderzijds, gedaan te Brussel en Londen op 30 december 2020]1 zijn niet van toepassing op het vervoer dat wordt verricht met :"}],"actor":{"text":"Member State","evidenceIds":["e2"]},"action":{"text":"May grant derogations from Articles 5 to 9, and may make them subject to special conditions, for transport by vehicles or combinations of vehicles that carry construction machinery for a construction undertaking. The derogation can cover its own territory or, with the agreement of the State concerned, the territory of another Member State.","evidenceIds":["e2","e1"]},"conditions":[{"text":"The transport takes place within a radius of 100 km from the place where the undertaking is based, and driving the vehicles is not the driver's main activity.","evidenceIds":["e1"]},{"text":"The derogation does not prejudice the objectives of Article 1 of the Regulation.","evidenceIds":["e2"]}],"exceptions":[{"text":"The category is not an automatic exemption: without a national derogation Articles 5 to 9 continue to apply.","evidenceIds":["e2"]},{"text":"Belgium: Art. 40 of the royal decree of 17 October 2016 lists the transport to which Articles 5 to 9 do not apply. The archived list, letters a) to o), was read in full and contains no category for transport of construction machinery. On that text Belgium has not used the option in Article 13(1)(q); another letter of the list may still cover a particular transport on its own terms.","evidenceIds":["e3"]}],"limitations":["Read in the archived Dutch consolidation of Regulation (EC) No 561/2006 of 31 December 2024. Later amendments are not archived and were not read.","The Belgian royal decree of 17 October 2016 was read in the archived Dutch consolidation; the last amendment shown at Art. 40 is the royal decree of 7 March 2025. Later amendments, and any other Belgian instrument granting a derogation, are not archived and were not read: UNKNOWN.","Applies only to transport within the scope of the Regulation (Articles 2 and 3) and not to transport under the AETR agreement, which was not read. Driving and rest rules are separate from working-time rules. Research proposition, not validated; empty arrays do not establish absence of other conditions or exceptions.","LR5 improvement 2026-12-23 (Opus, session claude-20261223-b29-im2): the opening words of Article 13(1) were added as evidence, and the open question on Belgian adoption was answered from the archived Art. 40. Not yet independently reviewed."]}
```

## lk-62fd14ae-a16b-46c8-8d3f-7c9e24b1000b

- inputSha256: `e25e7d348d7d2ff5479de8bb28a1ce0b27b0209724d8914e98b8d4ac1721bbb5`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-0e1800d9f796e8464e77d84d (context), eu-machinery-directive-2006-42/p-06b60c2787da4c26788d3313 (cited), eu-machinery-directive-2006-42/p-83e0879684a386f15cd6a26a (cited), eu-machinery-directive-2006-42/p-2cb9fcd940e7ce337e75082a (context), eu-machinery-directive-2006-42/p-cf7e10c38af4cbed54665323 (context), eu-machinery-directive-2006-42/p-a0b6022b364b868c51102e32 (cited), eu-machinery-directive-2006-42/p-438178ace560d7657e1cf38e (context), eu-machinery-directive-2006-42/p-62d69c2fe0bee7b26a22ae0a (context), eu-machinery-directive-2006-42/p-b8f648b0edf8a653a62b4d25 (cited), eu-machinery-directive-2006-42/p-3b7f77a2ad009a379beb969b (context), eu-machinery-regulation-2023-1230/p-58f086783b2cfe1429105f78 (context), eu-machinery-regulation-2023-1230/p-26ead602469a1923ba8f064a (cited), eu-machinery-regulation-2023-1230/p-bd60525390b43d8906f5cfe8 (cited), eu-machinery-regulation-2023-1230/p-ab77056e3d31317fb839b4f1 (context), eu-machinery-regulation-2023-1230/p-a06daab11490f2b92f419673 (cited), eu-machinery-regulation-2023-1230/p-675aef8eeba53e2d08597e00 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-62fd14ae-a16b-46c8-8d3f-7c9e24b1000b","kind":"obligation","title":"Machinery Directive 2006/42 Annex I point 1.6.3: machinery must have clearly identifiable means to isolate it from every energy source, lockable in two cases","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-06b60c2787da4c26788d3313","quote":"De machine moet zijn voorzien van inrichtingen waarmee zij van elk van haar krachtbronnen kan worden afgesloten."},{"id":"e2","sourceId":"eu-machinery-directive-2006-42","passageId":"p-06b60c2787da4c26788d3313","quote":"Deze inrichtingen moeten duidelijk herkenbaar zijn."},{"id":"e3","sourceId":"eu-machinery-directive-2006-42","passageId":"p-06b60c2787da4c26788d3313","quote":"Zij moeten vergrendeld kunnen worden indien het opnieuw aansluiten een gevaar voor personen zou kunnen opleveren."},{"id":"e4","sourceId":"eu-machinery-directive-2006-42","passageId":"p-06b60c2787da4c26788d3313","quote":"Deze inrichtingen moeten ook kunnen worden vergrendeld indien de bediener niet vanaf alle plaatsen die hij kan bereiken, kan controleren of de krachtbron nog altijd ontkoppeld is."},{"id":"e5","sourceId":"eu-machinery-directive-2006-42","passageId":"p-06b60c2787da4c26788d3313","quote":"Bij machines die via een stekerverbinding van elektrische energie kunnen worden voorzien, volstaat het de stekker uit te trekken, mits de bediener vanaf alle plaatsen die hij kan bereiken, kan controleren of de stekker nog steeds uitgetrokken is."},{"id":"e6","sourceId":"eu-machinery-directive-2006-42","passageId":"p-83e0879684a386f15cd6a26a","quote":"In afwijking van het voorschrift in de vorige alinea's is toegestaan dat bepaalde circuits verbonden blijven met hun krachtbronnen, teneinde bijvoorbeeld bepaalde delen op hun plaats te houden, bepaalde informatie te behouden, het inwendige te verlichten enz. In dit geval moeten speciale voorzorgsmaatregelen worden genomen om de veiligheid van de bedieners te waarborgen."},{"id":"e7","sourceId":"eu-machinery-directive-2006-42","passageId":"p-a0b6022b364b868c51102e32","quote":"De fabrikant of diens gemachtigde moet, alvorens een machine in de handel te brengen en/of in bedrijf te stellen:\na)\nzich ervan vergewissen dat deze machine in overeenstemming is met de toepasselijke, in bijlage I vermelde essentiële gezondheids- en veiligheidseisen;"},{"id":"e8","sourceId":"eu-machinery-directive-2006-42","passageId":"p-b8f648b0edf8a653a62b4d25","quote":"De verplichtingen die zijn vervat in de essentiële veiligheids- en gezondheidseisen zijn alleen van toepassing indien het gevaar in kwestie bij de betrokken machine aanwezig is wanneer deze op de door de fabrikant of diens gemachtigde bedoelde wijze, dan wel in voorzienbare abnormale omstandigheden wordt gebruikt."},{"id":"e9","sourceId":"eu-machinery-directive-2006-42","passageId":"p-b8f648b0edf8a653a62b4d25","quote":"Gezien de stand van de techniek is het evenwel mogelijk dat de daarin gestelde doelen niet kunnen worden bereikt. In dat geval moeten die doelstellingen bij het ontwerp en de bouw van de machine zoveel mogelijk worden nagestreefd."},{"id":"e10","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-26ead602469a1923ba8f064a","quote":"Richtlijn 2006/42/EG wordt met ingang van ►C1 20 januari 2027 ◄ ingetrokken."},{"id":"e11","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a06daab11490f2b92f419673","quote":"Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ ."},{"id":"e12","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-bd60525390b43d8906f5cfe8","quote":"De lidstaten belemmeren niet dat producten die vóór ►C1 20 januari 2027 ◄ overeenkomstig Richtlijn 2006/42/EG in de handel zijn gebracht, op de markt worden aangeboden."}],"actor":{"text":"Manufacturer or authorised representative of the machinery","evidenceIds":["e7"]},"action":{"text":"Must fit the machinery with means to isolate it from each of its energy sources. The means must be clearly identifiable. They must be capable of being locked if reconnection could endanger persons, and also if the operator cannot check from every point they can reach that the energy is still cut off.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"The hazard concerned exists for the machinery when it is used as intended by the manufacturer or authorised representative, or in foreseeable abnormal situations (Annex I, general principle 2).","evidenceIds":["e8"]},{"text":"If the state of the art does not allow the objective to be reached, the machinery must be designed and built to approach it as far as possible (Annex I, general principle 3).","evidenceIds":["e9"]}],"exceptions":[{"text":"For machinery that can be plugged into an electricity supply, removing the plug is sufficient, provided that the operator can check from every point they can reach that the plug remains removed.","evidenceIds":["e5"]},{"text":"Certain circuits may remain connected to their energy source, for example to hold parts in place, keep information or light the interior, provided special precautions ensure operator safety.","evidenceIds":["e6"]}],"timing":[{"text":"Regulation (EU) 2023/1230 repeals the Directive with effect from 20 January 2027 (Art. 51(2)) and applies in general from that date; some of its articles apply on other dates (Art. 54).","evidenceIds":["e10","e11"]},{"text":"Member States may not impede the making available on the market of products placed on the market in conformity with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Art. 52(1)).","evidenceIds":["e12"]}],"limitations":["Read in the archived Dutch consolidations of Directive 2006/42/EC and Regulation (EU) 2023/1230. Missing source: the Belgian transposition of the Directive is not archived and was not read, so the Belgian rule itself is UNKNOWN. The Directive is addressed to the Member States (Art. 29).","The archive labels Annex I passages \"Art. 29\" by inheritance; the actual place is Annex I.","A product-design duty; it is not by itself an employer inspection duty. Research proposition, not validated; empty arrays do not establish absence of other conditions or exceptions.","The next sentence of point 1.6.3, on safely discharging energy that remains or is stored after isolation, is recorded in lk-9b07c3da-a16b-46c8-8d3f-7c9e24b1000c. The graph has no neutral \"see also\" relationship, so it is named here. The isolation rule of Regulation (EU) 2023/1230 is recorded in lk-b053b809-2a6f-4dcf-aa02-bd378d96d3c7.","LR5 improvement 2026-12-23 (Opus, session claude-20261223-b29-im2): the general principles of Annex I, the addressee under Art. 5(1) and the repeal and transition dates were added. Not yet independently reviewed."]}
```

## lk-9579b526-8b0e-4c6e-99c1-c55e8ef7515f

- inputSha256: `516a3cfff2470cb0cc98c028b58dfc8dc7ac4b4cbb15f55f9b423a286c72bb06`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-cf7e10c38af4cbed54665323 (context), eu-machinery-directive-2006-42/p-a0b6022b364b868c51102e32 (cited), eu-machinery-directive-2006-42/p-438178ace560d7657e1cf38e (context), eu-machinery-directive-2006-42/p-aaf5961641093c7dc6fe1966 (context), eu-machinery-directive-2006-42/p-5da66a28f104979cea5df6aa (cited), eu-machinery-directive-2006-42/p-9b34c4e51d6670b2128d3835 (context), eu-machinery-directive-2006-42/p-62d69c2fe0bee7b26a22ae0a (context), eu-machinery-directive-2006-42/p-b8f648b0edf8a653a62b4d25 (cited), eu-machinery-directive-2006-42/p-3b7f77a2ad009a379beb969b (context), eu-machinery-regulation-2023-1230/p-58f086783b2cfe1429105f78 (context), eu-machinery-regulation-2023-1230/p-26ead602469a1923ba8f064a (cited), eu-machinery-regulation-2023-1230/p-bd60525390b43d8906f5cfe8 (cited), eu-machinery-regulation-2023-1230/p-ab77056e3d31317fb839b4f1 (context), eu-machinery-regulation-2023-1230/p-a06daab11490f2b92f419673 (cited), eu-machinery-regulation-2023-1230/p-675aef8eeba53e2d08597e00 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9579b526-8b0e-4c6e-99c1-c55e8ef7515f","kind":"obligation","title":"Machinery Directive 2006/42 Annex I point 1.1.7: the operating position must be designed and built to avoid any risk from exhaust gases or lack of oxygen","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-a0b6022b364b868c51102e32","quote":"De fabrikant of diens gemachtigde moet, alvorens een machine in de handel te brengen en/of in bedrijf te stellen:\na)\nzich ervan vergewissen dat deze machine in overeenstemming is met de toepasselijke, in bijlage I vermelde essentiële gezondheids- en veiligheidseisen;"},{"id":"e2","sourceId":"eu-machinery-directive-2006-42","passageId":"p-5da66a28f104979cea5df6aa","quote":"De bedienerspost moet zo zijn ontworpen en gebouwd dat ieder risico door uitlaatgassen en/of zuurstofgebrek wordt vermeden."},{"id":"e3","sourceId":"eu-machinery-directive-2006-42","passageId":"p-b8f648b0edf8a653a62b4d25","quote":"De verplichtingen die zijn vervat in de essentiële veiligheids- en gezondheidseisen zijn alleen van toepassing indien het gevaar in kwestie bij de betrokken machine aanwezig is wanneer deze op de door de fabrikant of diens gemachtigde bedoelde wijze, dan wel in voorzienbare abnormale omstandigheden wordt gebruikt."},{"id":"e4","sourceId":"eu-machinery-directive-2006-42","passageId":"p-b8f648b0edf8a653a62b4d25","quote":"Gezien de stand van de techniek is het evenwel mogelijk dat de daarin gestelde doelen niet kunnen worden bereikt. In dat geval moeten die doelstellingen bij het ontwerp en de bouw van de machine zoveel mogelijk worden nagestreefd."},{"id":"e5","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-26ead602469a1923ba8f064a","quote":"Richtlijn 2006/42/EG wordt met ingang van ►C1 20 januari 2027 ◄ ingetrokken."},{"id":"e6","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a06daab11490f2b92f419673","quote":"Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ ."},{"id":"e7","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-bd60525390b43d8906f5cfe8","quote":"De lidstaten belemmeren niet dat producten die vóór ►C1 20 januari 2027 ◄ overeenkomstig Richtlijn 2006/42/EG in de handel zijn gebracht, op de markt worden aangeboden."}],"actor":{"text":"Manufacturer or authorised representative of the machinery","evidenceIds":["e1"]},"action":{"text":"Must design and build the operating position so that any risk due to exhaust gases and/or lack of oxygen is avoided.","evidenceIds":["e2"]},"conditions":[{"text":"The hazard concerned exists for the machinery when it is used as intended by the manufacturer or authorised representative, or in foreseeable abnormal situations (Annex I, general principle 2).","evidenceIds":["e3"]},{"text":"If the state of the art does not allow the objective to be reached, the machinery must be designed and built to approach it as far as possible (Annex I, general principle 3).","evidenceIds":["e4"]}],"timing":[{"text":"Regulation (EU) 2023/1230 repeals the Directive with effect from 20 January 2027 (Art. 51(2)) and applies in general from that date; some of its articles apply on other dates (Art. 54).","evidenceIds":["e5","e6"]},{"text":"Member States may not impede the making available on the market of products placed on the market in conformity with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Art. 52(1)).","evidenceIds":["e7"]}],"limitations":["Read in the archived Dutch consolidations of Directive 2006/42/EC and Regulation (EU) 2023/1230. Missing source: the Belgian transposition of the Directive is not archived and was not read, so the Belgian rule itself is UNKNOWN. The Directive is addressed to the Member States (Art. 29).","The archive labels Annex I passages \"Art. 29\" by inheritance; the actual place is Annex I.","A product-design duty; it is not by itself an employer inspection duty. Research proposition, not validated; empty arrays do not establish absence of other conditions or exceptions.","The third paragraph of point 1.1.7 is not extracted as a separate claim: where appropriate, the workstation must have an adequate cabin designed, built and/or equipped to meet the requirements of the point, with an exit that allows rapid evacuation and, where appropriate, an emergency exit in a different direction from the normal exit.","LR5 improvement 2026-12-23 (Opus, session claude-20261223-b29-im2): created as the exhaust-gas and oxygen successor of lk-ac91b2d7-a6c2-48f1-9bd3-d1e7a3b20008, which joined two requirements of point 1.1.7 with different triggers. Not yet independently reviewed."],"relationships":[{"type":"SPLIT_FROM","target":"lk-ac91b2d7-a6c2-48f1-9bd3-d1e7a3b20008","evidenceIds":["e2"],"note":"Successor for the exhaust-gas and oxygen requirement of point 1.1.7."}]}
```

## lk-b55d03ac-e16a-4db8-9ac3-d0a3b7c10009

- inputSha256: `8579e7d9c3e0e4ea302cf50ad6c72a9000ad39b1ffa26179e923db98a4560f07`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-20520b6d24ae42a35cadf1e0 (context), eu-machinery-directive-2006-42/p-16a28afd3f696c8d86e21d8f (cited), eu-machinery-directive-2006-42/p-4c0a365b109f5faf60889055 (context), eu-machinery-directive-2006-42/p-cf7e10c38af4cbed54665323 (context), eu-machinery-directive-2006-42/p-a0b6022b364b868c51102e32 (cited), eu-machinery-directive-2006-42/p-438178ace560d7657e1cf38e (context), eu-machinery-directive-2006-42/p-62d69c2fe0bee7b26a22ae0a (context), eu-machinery-directive-2006-42/p-b8f648b0edf8a653a62b4d25 (cited), eu-machinery-directive-2006-42/p-3b7f77a2ad009a379beb969b (context), eu-machinery-regulation-2023-1230/p-58f086783b2cfe1429105f78 (context), eu-machinery-regulation-2023-1230/p-26ead602469a1923ba8f064a (cited), eu-machinery-regulation-2023-1230/p-bd60525390b43d8906f5cfe8 (cited), eu-machinery-regulation-2023-1230/p-ab77056e3d31317fb839b4f1 (context), eu-machinery-regulation-2023-1230/p-a06daab11490f2b92f419673 (cited), eu-machinery-regulation-2023-1230/p-675aef8eeba53e2d08597e00 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b55d03ac-e16a-4db8-9ac3-d0a3b7c10009","kind":"obligation","title":"Machinery Directive 2006/42 Annex I point 1.3.7: moving parts must be designed and built to prevent risks of contact that could lead to accidents or, where risks persist, be fitted with guards or protective devices","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-16a28afd3f696c8d86e21d8f","quote":"De bewegende delen van de machine moeten zodanig zijn ontworpen en gebouwd dat wat betreft risico voor aanraking waardoor zich ongelukken zouden kunnen voordoen, wordt voorkomen, of, wanneer risico's blijven bestaan, voorzien zijn van afschermingen of beveiligingsinrichtingen."},{"id":"e2","sourceId":"eu-machinery-directive-2006-42","passageId":"p-a0b6022b364b868c51102e32","quote":"De fabrikant of diens gemachtigde moet, alvorens een machine in de handel te brengen en/of in bedrijf te stellen:\na)\nzich ervan vergewissen dat deze machine in overeenstemming is met de toepasselijke, in bijlage I vermelde essentiële gezondheids- en veiligheidseisen;"},{"id":"e3","sourceId":"eu-machinery-directive-2006-42","passageId":"p-b8f648b0edf8a653a62b4d25","quote":"De verplichtingen die zijn vervat in de essentiële veiligheids- en gezondheidseisen zijn alleen van toepassing indien het gevaar in kwestie bij de betrokken machine aanwezig is wanneer deze op de door de fabrikant of diens gemachtigde bedoelde wijze, dan wel in voorzienbare abnormale omstandigheden wordt gebruikt."},{"id":"e4","sourceId":"eu-machinery-directive-2006-42","passageId":"p-b8f648b0edf8a653a62b4d25","quote":"Gezien de stand van de techniek is het evenwel mogelijk dat de daarin gestelde doelen niet kunnen worden bereikt. In dat geval moeten die doelstellingen bij het ontwerp en de bouw van de machine zoveel mogelijk worden nagestreefd."},{"id":"e5","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-26ead602469a1923ba8f064a","quote":"Richtlijn 2006/42/EG wordt met ingang van ►C1 20 januari 2027 ◄ ingetrokken."},{"id":"e6","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a06daab11490f2b92f419673","quote":"Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ ."},{"id":"e7","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-bd60525390b43d8906f5cfe8","quote":"De lidstaten belemmeren niet dat producten die vóór ►C1 20 januari 2027 ◄ overeenkomstig Richtlijn 2006/42/EG in de handel zijn gebracht, op de markt worden aangeboden."}],"actor":{"text":"Manufacturer or authorised representative of the machinery","evidenceIds":["e2"]},"action":{"text":"Must design and build the moving parts of the machinery so as to prevent risks of contact that could lead to accidents or, where risks persist, fit them with guards or protective devices.","evidenceIds":["e1"]},"conditions":[{"text":"The hazard concerned exists for the machinery when it is used as intended by the manufacturer or authorised representative, or in foreseeable abnormal situations (Annex I, general principle 2).","evidenceIds":["e3"]},{"text":"If the state of the art does not allow the objective to be reached, the machinery must be designed and built to approach it as far as possible (Annex I, general principle 3).","evidenceIds":["e4"]}],"timing":[{"text":"Regulation (EU) 2023/1230 repeals the Directive with effect from 20 January 2027 (Art. 51(2)) and applies in general from that date; some of its articles apply on other dates (Art. 54).","evidenceIds":["e5","e6"]},{"text":"Member States may not impede the making available on the market of products placed on the market in conformity with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Art. 52(1)).","evidenceIds":["e7"]}],"limitations":["Read in the archived Dutch consolidations of Directive 2006/42/EC and Regulation (EU) 2023/1230. Missing source: the Belgian transposition of the Directive is not archived and was not read, so the Belgian rule itself is UNKNOWN. The Directive is addressed to the Member States (Art. 29).","The archive labels Annex I passages \"Art. 29\" by inheritance; the actual place is Annex I.","A product-design duty; it is not by itself an employer inspection duty. Research proposition, not validated; empty arrays do not establish absence of other conditions or exceptions.","The choice between guards and protective devices (point 1.3.8) and the rules on blocked moving parts (rest of point 1.3.7) are separate provisions and are not covered here. The corresponding rule of Regulation (EU) 2023/1230 is recorded in lk-c3c4cf30-149e-41e1-9c2a-5809b1d0d4f1.","LR5 improvement 2026-12-23 (Opus, session claude-20261223-b29-im2): \"accidental contact\" was corrected to contact that could lead to accidents; the general principles of Annex I, the addressee and the repeal and transition dates were added. Not yet independently reviewed."]}
```

## lk-b9e71d3a-e5a1-4bd7-9c32-a9c7d1b20003

- inputSha256: `0aa30866948d7455fd9c7396e107b6405f7a5c04228d7d5ee27795777a014e48`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-bcaa06f19095a013db244e84 (context), eu-machinery-directive-2006-42/p-cea84b88bd5c12f44172a338 (cited), eu-machinery-directive-2006-42/p-ce9350e7bf822f5194d77b1c (context), eu-machinery-regulation-2023-1230/p-58f086783b2cfe1429105f78 (context), eu-machinery-regulation-2023-1230/p-26ead602469a1923ba8f064a (cited), eu-machinery-regulation-2023-1230/p-bd60525390b43d8906f5cfe8 (cited), eu-machinery-regulation-2023-1230/p-ab77056e3d31317fb839b4f1 (context), eu-machinery-regulation-2023-1230/p-a06daab11490f2b92f419673 (cited), eu-machinery-regulation-2023-1230/p-675aef8eeba53e2d08597e00 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b9e71d3a-e5a1-4bd7-9c32-a9c7d1b20003","kind":"definition","title":"Machinery Directive 2006/42 Art. 2(d): definition of lifting accessory, including slings and their components","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-cea84b88bd5c12f44172a338","quote":"„hijs- of hefgereedschap”: niet vast met de hijs- of hefmachine verbonden onderdeel of uitrustingsstuk voor het hijsen of heffen van een last, dat tussen de machine en de last, of op de last zelf, wordt aangebracht dan wel bestemd is om een integrerend deel van de last uit te maken, en dat afzonderlijk in de handel wordt gebracht."},{"id":"e2","sourceId":"eu-machinery-directive-2006-42","passageId":"p-cea84b88bd5c12f44172a338","quote":"Stroppen en hun onderdelen worden eveneens als hijs- of hefgereedschappen beschouwd;"},{"id":"e3","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-26ead602469a1923ba8f064a","quote":"Richtlijn 2006/42/EG wordt met ingang van ►C1 20 januari 2027 ◄ ingetrokken."},{"id":"e4","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a06daab11490f2b92f419673","quote":"Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ ."},{"id":"e5","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-bd60525390b43d8906f5cfe8","quote":"De lidstaten belemmeren niet dat producten die vóór ►C1 20 januari 2027 ◄ overeenkomstig Richtlijn 2006/42/EG in de handel zijn gebracht, op de markt worden aangeboden."}],"actor":{"text":"Not applicable (definition)","evidenceIds":["e1"]},"action":{"text":"\"Lifting accessory\" means a component or equipment for lifting a load that is not attached to the lifting machinery, that is placed between the machinery and the load or on the load itself, or is intended to form an integral part of the load, and that is placed on the market separately. Slings and their components are also regarded as lifting accessories.","evidenceIds":["e1","e2"]},"timing":[{"text":"Regulation (EU) 2023/1230 repeals the Directive with effect from 20 January 2027 (Art. 51(2)) and applies in general from that date; some of its articles apply on other dates (Art. 54).","evidenceIds":["e3","e4"]},{"text":"Member States may not impede the making available on the market of products placed on the market in conformity with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Art. 52(1)).","evidenceIds":["e5"]}],"limitations":["Read in the archived Dutch consolidations of Directive 2006/42/EC and Regulation (EU) 2023/1230. Missing source: the Belgian transposition of the Directive is not archived and was not read, so the Belgian rule itself is UNKNOWN. The Directive is addressed to the Member States (Art. 29).","A definition for the purposes of the Directive; it imposes no duty by itself. The definition in Regulation (EU) 2023/1230 was not compared. Research proposition, not validated; empty arrays do not establish absence of other conditions or exceptions.","LR5 improvement 2026-12-23 (Opus, session claude-20261223-b29-im2): the element \"for lifting a load\" was added, the circular wording and the invented addressee were removed, and the repeal and transition dates were added. Not yet independently reviewed."]}
```

## lk-f8fa5f50-06fd-4264-be16-3d327eb0d832

- inputSha256: `95a85a31345a79a5b3d4751480dfba45ff0a84cb765e5e42b73fe35e9bdbb5f5`
- dependencyDigests: `{}`
- passages: eu-driving-times-regulation-561-2006/p-4455dd00a60f7c85e5ad38fe (context), eu-driving-times-regulation-561-2006/p-e617ee7b741313f1d1130d7b (cited), eu-driving-times-regulation-561-2006/p-031606a623d029d7b553eb17 (context), eu-driving-times-regulation-561-2006/p-5037a783b310e8cc0e78f73a (context), eu-driving-times-regulation-561-2006/p-2cf6e18a7d42caaa88f745d5 (cited), eu-driving-times-regulation-561-2006/p-d6d594c922620a5b29238f4c (context), eu-driving-times-regulation-561-2006/p-b4c562f964167e98419e6f45 (context), eu-driving-times-regulation-561-2006/p-8d96c1641e3841350bc57929 (cited), eu-driving-times-regulation-561-2006/p-ce5e81358f8ce5add6295ef0 (context), tachograph-royal-decree-2016/p-6316fc95ea0abb21d980d630 (context), tachograph-royal-decree-2016/p-75afb259de943532efa038d0 (cited), tachograph-royal-decree-2016/p-c229ad25139764327c724ff8 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f8fa5f50-06fd-4264-be16-3d327eb0d832","kind":"prohibition","title":"Regulation 561/2006 Art. 8(8): a driver may not take a normal weekly rest, or a weekly rest of more than 45 hours that compensates for earlier reduced weekly rests, in a vehicle","jurisdiction":"EU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-e617ee7b741313f1d1130d7b","quote":"De normale wekelijkse rusttijden en wekelijkse rusttijden van meer dan 45 uur ter compensatie van eerdere verkorte wekelijkse rusttijden, mogen niet in een voertuig worden genomen."},{"id":"e2","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-e617ee7b741313f1d1130d7b","quote":"Zij worden genomen in een passend gendervriendelijk verblijf met geschikte slaapfaciliteiten en sanitaire voorzieningen."},{"id":"e3","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-2cf6e18a7d42caaa88f745d5","quote":"„normale wekelijkse rusttijd”: een periode van rust van ten minste 45 uur;"},{"id":"e4","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-8d96c1641e3841350bc57929","quote":"In afwijking van artikel 8 mag, wanneer een bestuurder een voertuig begeleidt dat per veerboot of trein wordt vervoerd, en op voorwaarde dat hij een normale dagelijkse rusttijd of een verkorte wekelijkse rusttijd neemt, die rusttijd hooguit tweemaal worden onderbroken door andere activiteiten die samen niet langer dan één uur duren. Tijdens die normale dagelijkse rusttijd of verkorte wekelijkse rusttijd moet de bestuurder kunnen beschikken over een slaapcabine, bed of slaapbank.\nWat de normale wekelijkse rusttijden betreft, geldt die afwijking alleen voor veerboot- of treinreizen indien:\na)\nde geplande reis ten minste 8 uur zal duren, en\nb)\nde bestuurder toegang heeft tot een slaapcabine op de veerboot of de trein."},{"id":"e5","sourceId":"tachograph-royal-decree-2016","passageId":"p-75afb259de943532efa038d0","quote":"De artikelen 5 tot 9 van Verordening 561/2006 [1 en de artikelen 3 tot en met 6 van bijlage Road-1, deel B, afdeling 2 van de Handels- en Samenwerkingsovereenkomst tussen de Europese Unie en de Europese Gemeenschap voor Atoomenergie, enerzijds, en het Verenigd Koninkrijk van Groot-Brittannië en Noord-Ierland, anderzijds, gedaan te Brussel en Londen op 30 december 2020]1 zijn niet van toepassing op het vervoer dat wordt verricht met :"}],"actor":{"text":"Driver. The text is in the passive and does not name an addressee; it is the driver who takes the weekly rest.","evidenceIds":["e1"]},"action":{"text":"May not take these weekly rests in a vehicle. They are taken in suitable, gender-friendly accommodation with adequate sleeping and sanitary facilities.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The rest is a normal weekly rest (at least 45 hours) or a weekly rest of more than 45 hours taken as compensation for earlier reduced weekly rests. The text does not extend the prohibition to daily rests or to reduced weekly rests.","evidenceIds":["e1","e3"]}],"exceptions":[{"text":"Ferry or train: by derogation from Article 8, the rest of a driver who accompanies a vehicle carried by ferry or train may be interrupted at most twice by other activities lasting no more than one hour in total. For a normal weekly rest this applies only if the journey is planned to last at least 8 hours and the driver has access to a sleeper cabin on the ferry or train (Article 9(1)). The text does not say that a normal weekly rest may then be taken in the vehicle.","evidenceIds":["e4"]},{"text":"Belgium: Articles 5 to 9 of the Regulation, and so Article 8(8), do not apply to the transport listed in Art. 40 of the royal decree of 17 October 2016.","evidenceIds":["e5"]}],"limitations":["Read in the archived Dutch consolidation of Regulation (EC) No 561/2006 of 31 December 2024. Later amendments are not archived and were not read.","The Belgian royal decree of 17 October 2016 was read in the archived Dutch consolidation; the last amendment shown at Art. 40 is the royal decree of 7 March 2025. Later amendments, and any other Belgian instrument granting a derogation, are not archived and were not read: UNKNOWN.","Applies only to transport within the scope of the Regulation (Articles 2 and 3) and not to transport under the AETR agreement, which was not read. Driving and rest rules are separate from working-time rules. Research proposition, not validated; empty arrays do not establish absence of other conditions or exceptions.","Article 9(1) names the normal weekly rest. It does not separately name a compensatory weekly rest of more than 45 hours: whether the ferry or train rule covers it is UNKNOWN. The Belgian list in Art. 40 was not analysed letter by letter for construction transport.","LR5 improvement 2026-12-23 (Opus, session claude-20261223-b29-im2): created as the vehicle-rest successor of lk-6f3a12c9-0c9d-4ad2-91b5-ade8b4e10008, which joined this prohibition with the employer's duty to pay for accommodation. Not yet independently reviewed."],"relationships":[{"type":"SPLIT_FROM","target":"lk-6f3a12c9-0c9d-4ad2-91b5-ade8b4e10008","evidenceIds":["e1"],"note":"Successor for the prohibition on taking the rest in a vehicle."}]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### eu-machinery-directive-2006-42 p-cf7e10c38af4cbed54665323 (context by lk-065e7f8f-dfd3-4304-a957-7aeb65b5f458, lk-62fd14ae-a16b-46c8-8d3f-7c9e24b1000b, lk-9579b526-8b0e-4c6e-99c1-c55e8ef7515f, lk-b55d03ac-e16a-4db8-9ac3-d0a3b7c10009)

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

### eu-machinery-directive-2006-42 p-a0b6022b364b868c51102e32 (cited by lk-065e7f8f-dfd3-4304-a957-7aeb65b5f458, lk-62fd14ae-a16b-46c8-8d3f-7c9e24b1000b, lk-9579b526-8b0e-4c6e-99c1-c55e8ef7515f, lk-b55d03ac-e16a-4db8-9ac3-d0a3b7c10009)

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

### eu-machinery-directive-2006-42 p-438178ace560d7657e1cf38e (context by lk-065e7f8f-dfd3-4304-a957-7aeb65b5f458, lk-62fd14ae-a16b-46c8-8d3f-7c9e24b1000b, lk-9579b526-8b0e-4c6e-99c1-c55e8ef7515f, lk-b55d03ac-e16a-4db8-9ac3-d0a3b7c10009)

```text
4.
Wanneer de machines ook vallen onder andere richtlijnen, die betrekking hebben op andere aspecten en voorzien in het aanbrengen van de CE-markering, wordt door deze markering aangegeven dat de machines ook aan die andere richtlijnen voldoen.
Wanneer de fabrikant of diens gemachtigde op grond van een of meer van die richtlijnen echter gedurende een overgangsperiode de toe te passen regeling kan kiezen, wordt door de CE-markering uitsluitend aangegeven dat de machine in overeenstemming is met de bepalingen van de door de fabrikant of diens gemachtigde toegepaste richtlijnen. De verwijzingen naar de toegepaste richtlijnen, zoals in het Publicatieblad van de Europese Unie bekendgemaakt, moeten in de EG-verklaring van overeenstemming worden vermeld.
```

### eu-machinery-directive-2006-42 p-aaf5961641093c7dc6fe1966 (context by lk-065e7f8f-dfd3-4304-a957-7aeb65b5f458, lk-9579b526-8b0e-4c6e-99c1-c55e8ef7515f)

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

### eu-machinery-directive-2006-42 p-5da66a28f104979cea5df6aa (cited by lk-065e7f8f-dfd3-4304-a957-7aeb65b5f458, lk-9579b526-8b0e-4c6e-99c1-c55e8ef7515f)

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

### eu-machinery-directive-2006-42 p-9b34c4e51d6670b2128d3835 (context by lk-065e7f8f-dfd3-4304-a957-7aeb65b5f458, lk-9579b526-8b0e-4c6e-99c1-c55e8ef7515f)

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

### eu-machinery-directive-2006-42 p-62d69c2fe0bee7b26a22ae0a (context by lk-065e7f8f-dfd3-4304-a957-7aeb65b5f458, lk-62fd14ae-a16b-46c8-8d3f-7c9e24b1000b, lk-9579b526-8b0e-4c6e-99c1-c55e8ef7515f, lk-b55d03ac-e16a-4db8-9ac3-d0a3b7c10009)

```text
Artikel 28
Inwerkingtreding
Deze richtlijn treedt in werking op de twintigste dag volgende op die van haar bekendmaking in het Publicatieblad van de Europese Unie.
```

### eu-machinery-directive-2006-42 p-b8f648b0edf8a653a62b4d25 (cited by lk-065e7f8f-dfd3-4304-a957-7aeb65b5f458, lk-62fd14ae-a16b-46c8-8d3f-7c9e24b1000b, lk-9579b526-8b0e-4c6e-99c1-c55e8ef7515f, lk-b55d03ac-e16a-4db8-9ac3-d0a3b7c10009)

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

### eu-machinery-directive-2006-42 p-3b7f77a2ad009a379beb969b (context by lk-065e7f8f-dfd3-4304-a957-7aeb65b5f458, lk-62fd14ae-a16b-46c8-8d3f-7c9e24b1000b, lk-9579b526-8b0e-4c6e-99c1-c55e8ef7515f, lk-b55d03ac-e16a-4db8-9ac3-d0a3b7c10009)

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

### eu-machinery-regulation-2023-1230 p-58f086783b2cfe1429105f78 (context by lk-065e7f8f-dfd3-4304-a957-7aeb65b5f458, lk-62fd14ae-a16b-46c8-8d3f-7c9e24b1000b, lk-9579b526-8b0e-4c6e-99c1-c55e8ef7515f, lk-b55d03ac-e16a-4db8-9ac3-d0a3b7c10009, lk-b9e71d3a-e5a1-4bd7-9c32-a9c7d1b20003)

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

### eu-machinery-regulation-2023-1230 p-26ead602469a1923ba8f064a (cited by lk-065e7f8f-dfd3-4304-a957-7aeb65b5f458, lk-62fd14ae-a16b-46c8-8d3f-7c9e24b1000b, lk-9579b526-8b0e-4c6e-99c1-c55e8ef7515f, lk-b55d03ac-e16a-4db8-9ac3-d0a3b7c10009, lk-b9e71d3a-e5a1-4bd7-9c32-a9c7d1b20003)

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

### eu-machinery-regulation-2023-1230 p-bd60525390b43d8906f5cfe8 (cited by lk-065e7f8f-dfd3-4304-a957-7aeb65b5f458, lk-62fd14ae-a16b-46c8-8d3f-7c9e24b1000b, lk-9579b526-8b0e-4c6e-99c1-c55e8ef7515f, lk-b55d03ac-e16a-4db8-9ac3-d0a3b7c10009, lk-b9e71d3a-e5a1-4bd7-9c32-a9c7d1b20003)

```text
Artikel 52
Overgangsbepalingen
1.
De lidstaten belemmeren niet dat producten die vóór ►C1 20 januari 2027 ◄ overeenkomstig Richtlijn 2006/42/EG in de handel zijn gebracht, op de markt worden aangeboden. Hoofdstuk VI van deze verordening is echter met ingang van ►C1 19 juli 2023 ◄ in plaats van artikel 11 van Richtlijn 2006/42/EG van overeenkomstige toepassing op dergelijke producten, met inbegrip van producten waarvoor al een procedure overeenkomstig dat artikel is ingeleid.
2.
Certificaten van EG-typeonderzoek en goedkeuringsbesluiten die overeenkomstig artikel 12 van Richtlijn 2006/42/EG zijn afgegeven, blijven geldig totdat zij verstrijken.
```

### eu-machinery-regulation-2023-1230 p-ab77056e3d31317fb839b4f1 (context by lk-065e7f8f-dfd3-4304-a957-7aeb65b5f458, lk-62fd14ae-a16b-46c8-8d3f-7c9e24b1000b, lk-9579b526-8b0e-4c6e-99c1-c55e8ef7515f, lk-b55d03ac-e16a-4db8-9ac3-d0a3b7c10009, lk-b9e71d3a-e5a1-4bd7-9c32-a9c7d1b20003)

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

### eu-machinery-regulation-2023-1230 p-a06daab11490f2b92f419673 (cited by lk-065e7f8f-dfd3-4304-a957-7aeb65b5f458, lk-62fd14ae-a16b-46c8-8d3f-7c9e24b1000b, lk-9579b526-8b0e-4c6e-99c1-c55e8ef7515f, lk-b55d03ac-e16a-4db8-9ac3-d0a3b7c10009, lk-b9e71d3a-e5a1-4bd7-9c32-a9c7d1b20003)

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

### eu-machinery-regulation-2023-1230 p-675aef8eeba53e2d08597e00 (context by lk-065e7f8f-dfd3-4304-a957-7aeb65b5f458, lk-62fd14ae-a16b-46c8-8d3f-7c9e24b1000b, lk-9579b526-8b0e-4c6e-99c1-c55e8ef7515f, lk-b55d03ac-e16a-4db8-9ac3-d0a3b7c10009, lk-b9e71d3a-e5a1-4bd7-9c32-a9c7d1b20003)

```text
artikel 50, lid 1, met ingang van ►C1 20 oktober 2026 ◄ ;
c)
```

### eu-driving-times-regulation-561-2006 p-4455dd00a60f7c85e5ad38fe (context by lk-4429838a-75a4-4c68-8a97-9d4068d87404, lk-f8fa5f50-06fd-4264-be16-3d327eb0d832)

```text
twee normale wekelijkse rusttijden, of
b)
één normale wekelijkse rusttijd en één verkorte wekelijkse rusttijd van ten minste 24 uur.
Een wekelijkse rusttijd mag niet later beginnen dan aan het einde van zes perioden van 24 uur te rekenen vanaf het einde van de vorige wekelijkse rusttijd.
In afwijking van de eerste alinea mag een bestuurder die internationaal goederenvervoer verricht, buiten de lidstaat van vestiging twee opeenvolgende verkorte wekelijkse rusttijden nemen, op voorwaarde dat de bestuurder in een willekeurige periode van vier opeenvolgende weken ten minste vier wekelijkse rusttijden neemt, waarvan er ten minste twee normale wekelijkse rusttijden zijn.
Voor de toepassing van dit lid wordt een bestuurder geacht internationaal vervoer te verrichten indien de bestuurder de twee opeenvolgende verkorte wekelijkse rusttijden begint buiten de lidstaat van de vestiging van de werkgever en buiten het land van de woonplaats van de bestuurder.
▼M1
6 bis.
►M4 In afwijking van lid 6 mag een bestuurder die eenmalig ongeregeld personenvervoer verricht, de wekelijkse rusttijd voor maximaal twaalf opeenvolgende perioden van 24 uur na een vorige normale wekelijkse rusttijd uitstellen, mits: ◄
▼M4 —————
▼M1
b)
de bestuurder na gebruikmaking van de afwijking:
i)
hetzij twee normale wekelijkse rusttijden neemt,
ii)
hetzij één normale wekelijkse rusttijd en één verkorte wekelijkse rusttijd van ten minste 24 uur. De verkorting moet evenwel worden gecompenseerd door een equivalente ononderbroken periode van rust die voor het einde van de derde week na het einde van de afwijkende periode moet worden genomen;
c)
na 1 januari 2014 het betreffende voertuig is uitgerust met controleapparatuur die voldoet aan de eisen die worden genoemd in bijlage I B bij Verordening (EEG) nr. 3821/85, en
d)
```

### eu-driving-times-regulation-561-2006 p-e617ee7b741313f1d1130d7b (cited by lk-4429838a-75a4-4c68-8a97-9d4068d87404, lk-f8fa5f50-06fd-4264-be16-3d327eb0d832)

```text
na 1 januari 2014 het betreffende voertuig, indien de rit wordt afgelegd tussen 22.00 en 6.00 uur, dubbel bemand is, of de in artikel 7 bedoelde rijperiode beperkt is tot drie uur.
De Commissie volgt nauwlettend welk gebruik van deze afwijking wordt gemaakt om ervoor te zorgen dat de zeer strikte voorwaarden inzake verkeersveiligheid in acht worden genomen, in het bijzonder door te controleren dat de totale bij elkaar opgetelde rijtijd gedurende de periode die onder de afwijking valt, niet buitensporig is. Uiterlijk op 4 december 2012 stelt de Commissie een verslag op waarin de gevolgen van de afwijking voor de verkeersveiligheid alsmede de sociale aspecten ervan worden geëvalueerd. Als de Commissie dit aangewezen acht, doet zij een voorstel tot desbetreffende wijziging van deze verordening.
▼M4
De Commissie onderzoekt de opties voor digitalisering van het in artikel 16, lid 4, bedoelde reisblad in de context van bredere digitaliseringsinspanningen in de wegvervoerssector.
▼M3
6 ter.
Iedere reductie van wekelijkse rusttijden wordt gecompenseerd door een equivalente periode van rust die voor het einde van de derde week na de betrokken week en bloc moet worden genomen.
Indien twee verkorte wekelijkse rusttijden overeenkomstig de derde alinea van lid 6 opeenvolgend worden genomen, wordt de volgende wekelijkse rusttijd voorafgegaan door een rusttijd ter compensatie van die twee verkorte wekelijkse rusttijden.
▼B
7.
Rust die wordt genomen ter compensatie van een verkorte wekelijkse rusttijd moet aansluitend op een andere rusttijd van ten minste negen uur worden genomen.
▼M3
8.
De normale wekelijkse rusttijden en wekelijkse rusttijden van meer dan 45 uur ter compensatie van eerdere verkorte wekelijkse rusttijden, mogen niet in een voertuig worden genomen. Zij worden genomen in een passend gendervriendelijk verblijf met geschikte slaapfaciliteiten en sanitaire voorzieningen.
Eventuele kosten voor het verblijf buiten het voertuig worden door de werkgever gedekt.
▼M3
8 bis.
Vervoersondernemingen plannen het werk van de bestuurders zodanig dat zij binnen elke periode van vier opeenvolgende weken kunnen terugkeren naar de exploitatievestiging van de werkgever waar de bestuurder normaal gesproken gestationeerd is en waar zijn normale wekelijkse rusttijd begint in de lidstaat van vestiging van de werkgever, of naar zijn woonplaats, zodat hij ten minste één normale wekelijkse rusttijd of een wekelijkse rusttijd van meer dan 45 uur ter compensatie van een verkorte wekelijkse rusttijd kan nemen.
Indien de bestuurder echter twee opeenvolgende verkorte wekelijkse rusttijden heeft genomen overeenkomstig lid 6, plant de vervoersonderneming het werk van de bestuurder zodanig dat de bestuurder vóór het begin van de normale wekelijkse rusttijd van meer dan 45 uur die ter compensatie wordt genomen, kan terugkeren.
De onderneming licht toe hoe zij die verplichting vervult en houdt de documentatie bij op haar zetel om deze op verzoek ter beschikking te kunnen stellen van de controleautoriteiten.
```

### eu-driving-times-regulation-561-2006 p-031606a623d029d7b553eb17 (context by lk-4429838a-75a4-4c68-8a97-9d4068d87404, lk-f8fa5f50-06fd-4264-be16-3d327eb0d832)

```text
▼B
9.
Een wekelijkse rusttijd die in twee weken valt, mag in één van beide weken geteld worden, maar niet in beide.
▼M3
10.
Uiterlijk 21 augustus 2022 beoordeelt de Commissie of meer passende regels kunnen worden vastgesteld ten aanzien van bestuurders die ongeregeld personenvervoer verrichten, zoals gedefinieerd in artikel 2, punt 4, van Verordening (EG) nr. 1073/2009, en brengt daarvan verslag uit aan het Parlement en aan de Raad.
```

### tachograph-royal-decree-2016 p-6316fc95ea0abb21d980d630 (context by lk-4429838a-75a4-4c68-8a97-9d4068d87404, lk-4f28e9a1-73d2-48b6-9fa1-fc7ab2e10004, lk-f8fa5f50-06fd-4264-be16-3d327eb0d832)

```text
Art. 39. Voor nationaal vervoer verricht binnen een straal van 50 kilometer rond de standplaats van het voertuig, met inbegrip van het grondgebied van de gemeenten waarvan het centrum binnen die straal ligt, wordt de minimumleeftijd van de bijrijders teruggebracht tot 16 jaar, op voorwaarde dat zulks geschiedt met het oog op de beroepsopleiding en binnen de grenzen van de nationale arbeidswetgeving.
```

### tachograph-royal-decree-2016 p-75afb259de943532efa038d0 (cited by lk-4429838a-75a4-4c68-8a97-9d4068d87404, lk-4f28e9a1-73d2-48b6-9fa1-fc7ab2e10004, lk-f8fa5f50-06fd-4264-be16-3d327eb0d832)

```text
Art. 40.De artikelen 5 tot 9 van Verordening 561/2006 [1 en de artikelen 3 tot en met 6 van bijlage Road-1, deel B, afdeling 2 van de Handels- en Samenwerkingsovereenkomst tussen de Europese Unie en de Europese Gemeenschap voor Atoomenergie, enerzijds, en het Verenigd Koninkrijk van Groot-Brittannië en Noord-Ierland, anderzijds, gedaan te Brussel en Londen op 30 december 2020]1 zijn niet van toepassing op het vervoer dat wordt verricht met :
a) voertuigen van, of zonder bestuurder gehuurd door, de overheid voor het verrichten van wegvervoer dat de particuliere vervoersondernemingen niet beconcurreert;
b) voertuigen voor goederenvervoer van, of zonder bestuurder gehuurd door, landbouw-, tuinbouw-, bosbouw-, veeteelt- of visserijbedrijven die in het kader van hun eigen bedrijvigheid worden gebruikt voor ritten binnen een straal van 100 km rond de vestigingsplaats van het bedrijf;
c) land- en bosbouwtrekkers die worden gebruikt voor land- of bosbouwwerkzaamheden, binnen een straal van 100 km rond de vestigingsplaats van het bedrijf dat het voertuig bezit, huurt of least;
d) voertuigen of combinaties van voertuigen met een toegestane maximummassa van ten hoogste 7,5 ton, die worden gebruikt door leveranciers van de universele dienst als gedefinieerd in artikel 2, punt 13, van Richtlijn 97/67/EG van het Europees Parlement en de Raad van 15 december 1997 betreffende gemeenschappelijke regels voor de ontwikkeling van de interne markt voor postdiensten in de Gemeenschap en de verbetering van de kwaliteit van de dienst voor het bezorgen van goederen in het kader van de universele dienst.
Deze voertuigen mogen alleen binnen een straal van 100 km rond de vestigingsplaats van het bedrijf worden gebruikt en op voorwaarde dat dit vervoer niet de hoofdactiviteit van de bestuurder is;
e) voertuigen die worden gebruikt voor autorijlessen en -examens met het oog op het behalen van een rijbewijs of een getuigschrift van vakbekwaamheid, voor zover ze niet worden gebruikt voor het commerciële goederen- of personenvervoer;
f) voertuigen die worden gebruikt in verband met de rioleringsdienst, diensten ter bescherming tegen overstromingen, diensten met betrekking tot de water-, gas- of elektriciteitsvoorziening, het onderhoud van en het toezicht op wegen, de huis-aan-huisophaling en verwijdering van huishoudelijk afval, diensten van telegrafie en telefonie, radio- en televisie-uitzendingen, evenals voor de opsporing van zend- of ontvangstapparatuur voor radio en televisie;
g) voertuigen met 10 tot 17 zitplaatsen die uitsluitend worden gebruikt voor niet-commercieel personenvervoer;
h) speciaal voor het vervoer van circus- of kermismateriaal uitgeruste voertuigen;
i) speciaal uitgeruste voertuigen voor mobiele projecten, die in stilstand voornamelijk als educatieve inrichting bedoeld zijn;
j) voertuigen voor het ophalen van melk op de boerderijen en het terugbrengen van melkbussen of zuivelproducten voor de veevoeding naar de boerderijen;
k) speciaal voor geld- en/of waardetransporten uitgeruste voertuigen;
l) voertuigen gebruikt voor het vervoer van niet voor menselijke consumptie bestemde geslachte dieren of slachtafval;
m) voertuigen die uitsluitend gebruikt worden op wegen binnen hubfaciliteiten, zoals havens, intermodale overslaghavens en spoorwegterminals;
n) voertuigen voor het vervoer van levende dieren van de boerderijen naar de plaatselijke markten en omgekeerd, of van de markten naar de plaatselijke slachthuizen binnen een straal van 100 km;
[2 o) voertuigen gebruikt voor goederenvervoer binnen een straal van 100 km rond de vestiging van de onderneming, met een maximale toegelaten massa van ten hoogste 4.250 kg, met een elektrische motor en die het voorwerp uitmaken van het proefproject voorzien bij het koninklijk besluit van 16 april 2023 betreffende het rijbewijs vereist voor door waterstof of met een elektrische motor aangedreven bestelwagens.
Deze vrijstelling geldt tot 31 augustus 2026.]2
----------
(1)<KB 2024-12-08/04, art. 9, 004; Inwerkingtreding : 01-02-2025>
```

### tachograph-royal-decree-2016 p-c229ad25139764327c724ff8 (context by lk-4429838a-75a4-4c68-8a97-9d4068d87404, lk-4f28e9a1-73d2-48b6-9fa1-fc7ab2e10004, lk-f8fa5f50-06fd-4264-be16-3d327eb0d832)

```text
(2)<KB 2025-03-07/02, art. 1, 005; Inwerkingtreding : 19-03-2025>
```

### eu-driving-times-regulation-561-2006 p-57ee29088d55ec48907a3ce9 (context by lk-4f28e9a1-73d2-48b6-9fa1-fc7ab2e10004)

```text
g)
voertuigen die worden gebruikt voor autorijlessen en ‐examens met het oog op het verkrijgen van een rijbewijs of een getuigschrift van vakbekwaamheid, op voorwaarde dat deze voertuigen niet worden gebruikt voor het commerciële vervoer van goederen of personen;
▼C1
h)
voertuigen die worden gebruikt in verband met de rioleringsdienst, diensten ter bescherming tegen overstromingen, diensten met betrekking tot de water-, gas- of elektriciteitsvoorziening, onderhoud van en toezicht op wegen, de deur-aan-deurophaaldienst voor huishoudelijk afval en de verwijdering ervan, diensten van telegrafie en telefonie, radio- en televisie-uitzendingen, evenals voor de opsporing van zend- of ontvangstapparatuur voor radio en televisie;
▼B
i)
voertuigen met 10 tot 17 zitplaatsen die uitsluitend worden gebruikt voor niet-commercieel personenvervoer;
j)
speciaal voor het vervoer van circus- of kermismateriaal uitgeruste voertuigen;
k)
speciaal uitgeruste voertuigen voor mobiele projecten, die in stilstand voornamelijk als educatieve inrichting bedoeld zijn;
▼C2
l)
voertuigen voor het ophalen van melk op boerderijen en/of voor het terugbrengen van melkbussen of zuivelproducten voor de veevoeding naar boerderijen;
▼B
m)
speciaal voor geld- en/of waardetransporten uitgeruste voertuigen;
n)
voertuigen gebruikt voor het vervoer van niet voor menselijke consumptie bestemde geslachte dieren of slachtafvallen;
```

### eu-driving-times-regulation-561-2006 p-97ac278373b7685ed5c1a7d8 (cited by lk-4f28e9a1-73d2-48b6-9fa1-fc7ab2e10004)

```text
o)
voertuigen die uitsluitend gebruikt worden op wegen binnen hubfaciliteiten, zoals havens, intermodale overslagcentra en spoorwegterminals;
p)
voertuigen die voor het vervoer van levende dieren van de boerderijen naar de plaatselijke markten en omgekeerd of van de markten naar de plaatselijke slachthuizen gebruikt worden binnen een straal van ten hoogste ►M2 100 km ◄ ;
▼M3
q)
voertuigen of samenstellen van voertuigen die bouwmachines vervoeren voor een bouwbedrijf binnen een straal van 100 km rond de vestigingsplaats van de onderneming, op voorwaarde dat het besturen van de voertuigen niet de hoofdactiviteit van de bestuurder is;
r)
voertuigen die worden gebruikt voor de levering van stortklaar beton.
▼B
2.
De lidstaten stellen de Commissie in kennis van de uitzonderingen die zij uit hoofde van lid 1 hebben toegestaan en de Commissie brengt deze ter kennis van de andere lidstaten.
3.
Op voorwaarde dat geen afbreuk wordt gedaan aan de doelstellingen van artikel 1 en de bestuurders voldoende worden beschermd, kan een lidstaat na goedkeuring door de Commissie voor voertuigen die worden gebruikt in van tevoren afgebakende gebieden met een bevolkingsdichtheid van minder dan vijf inwoners per vierkante kilometer op zijn grondgebied in de volgende gevallen beperkte uitzonderingen op deze verordening toestaan:
—
voor nationale geregelde diensten van personenvervoer waarvan de dienstregelingen door de autoriteiten zijn bevestigd, uitzonderingen wat betreft de onderbrekingen, en
—
voor binnenlandse goederenvervoersactiviteiten over de weg voor eigen rekening of voor rekening van derden die geen gevolgen hebben voor de interne markt en die nodig zijn om bepaalde sectoren van de industrie op het grondgebied in stand te houden en waarvoor de uitzonderingsbepalingen van deze verordening een straal van maximaal 100 km voorschrijven.
Het wegvervoer waarop deze uitzonderingen van toepassing zijn, kan, uitsluitend om de rit te beginnen of te beëindigen, een rit omvatten naar een gebied met een bevolkingsdichtheid van vijf of meer inwoners per vierkante kilometer. De aard en omvang van dergelijke maatregelen dienen proportioneel te zijn.
```

### eu-driving-times-regulation-561-2006 p-71b967d8dfaff042ea5d87b4 (context by lk-4f28e9a1-73d2-48b6-9fa1-fc7ab2e10004)

```text
Artikel 14
1.
Mits geen afbreuk wordt gedaan aan de doelstellingen van artikel 1, kunnen lidstaten, na machtiging door de Commissie, uitzonderingen toestaan op de toepassing van de artikelen 6 tot en met 9 van deze verordening op onder uitzonderlijke omstandigheden verrichte vervoersactiviteiten.
▼M3
2.
In dringende gevallen kunnen de lidstaten onder uitzonderlijke omstandigheden voor een periode van ten hoogste 30 dagen een tijdelijke uitzondering toestaan, die naar behoren wordt gemotiveerd en onmiddellijk ter kennis van de Commissie wordt gebracht. De Commissie maakt deze informatie onmiddellijk bekend op een openbare website.
▼B
3.
De Commissie brengt elke krachtens dit artikel verleende uitzondering ter kennis van de andere lidstaten.
▼M3
```

### eu-driving-times-regulation-561-2006 p-09a4cf69ec9516bcb5d89211 (context by lk-4f28e9a1-73d2-48b6-9fa1-fc7ab2e10004)

```text
Artikel 12
Mits de verkeersveiligheid niet in gevaar komt en teneinde een geschikte stopplaats te kunnen bereiken, mag de bestuurder afwijken van de artikelen 6 tot en met 9, voorzover zulks nodig is om de veiligheid van personen, van het voertuig of van zijn lading te waarborgen. De bestuurder moet uiterlijk bij aankomst op een geschikte stopplaats aard en reden van een dergelijke afwijking met de hand aantekenen op het registratieblad of op een afdruk van zijn controleapparaat of in het dienstrooster.
▼M3
Mits de verkeersveiligheid niet in gevaar komt, mag de bestuurder in uitzonderlijke omstandigheden ook afwijken van artikel 6, leden 1 en 2, en artikel 8, lid 2, door de dagelijkse en wekelijkse rijtijd met maximaal één uur te overschrijden om de exploitatievestiging van de werkgever of zijn woonplaats te kunnen bereiken voor het nemen van een wekelijkse rusttijd.
De bestuurder mag, onder dezelfde omstandigheden, de dagelijkse en wekelijkse rijtijd met maximaal twee uur overschrijden, op voorwaarde dat onmiddellijk vóór het extra rijden een aaneengesloten onderbreking van 30 minuten is genomen, om de exploitatievestiging van de werkgever of de woonplaats van de bestuurder te bereiken met het oog op het nemen van een normale wekelijkse rusttijd.
De bestuurder moet uiterlijk bij aankomst op de bestemming of op de geschikte stopplaats de reden van een dergelijke afwijking met de hand aantekenen op het registratieblad of op een afdruk van zijn controleapparaat of in het dienstrooster.
Iedere verlenging van de rijtijd wordt gecompenseerd door een equivalente periode van rust, die voor het einde van de derde week na de betrokken week en bloc in combinatie met een rusttijd moet worden genomen.
▼B
```

### eu-driving-times-regulation-561-2006 p-bc58449cd239f4a6ffd73dcd (cited by lk-4f28e9a1-73d2-48b6-9fa1-fc7ab2e10004)

```text
Artikel 13
1.
Mits geen afbreuk wordt gedaan aan de doelstellingen van artikel 1, mag elke lidstaat voor zijn eigen grondgebied of, met instemming van de betrokken staat, voor het grondgebied van een andere lidstaat uitzonderingen toestaan op de artikelen 5 tot en met 9, en deze uitzonderingen laten afhangen van bijzondere voorwaarden, voor vervoer dat wordt verricht met:
a)
voertuigen van, of zonder bestuurder gehuurd door, de overheid voor wegvervoer dat de particuliere vervoersondernemingen niet beconcurreert;
b)
voertuigen voor goederenvervoer van, of zonder bestuurder gehuurd door landbouw‐, tuinbouw‐, bosbouw‐, veeteelt of visserijbedrijven die in het kader van hun eigen bedrijvigheid worden gebruikt voor ritten binnen een straal van 100 km rond de vestigingsplaats van het bedrijf;
c)
land‐ en bosbouwtrekkers die worden gebruikt voor land‐ of bosbouwwerkzaamheden, binnen een straal van 100 km rond de vestigingsplaats van het bedrijf dat deze voertuigen bezit, huurt of least;
▼M2
d)
voertuigen of combinaties van voertuigen met een toegestane maximummasse van ten hoogste 7,5 ton, die worden gebruikt door leveranciers van de universele dienst als gedefinieed in artikel 2, lid 13, van Richtlijn 97/67/EG van het Europees Parlement en de Raad van 15 december 1997 betreffende gemeenschappelijke regels voor de ontwikkeling van de interne markt voor postdiensten in de Gemeenschap en de verbetering van de kwaliteit van de dienst ( 4 ) voor het bezorgen van goederen in het kader van de universele dienst.
▼B
Deze voertuigen mogen alleen binnen een straal van ►M2 100 km ◄ rond de vestigingsplaats van het bedrijf worden gebruikt en op voorwaarde dat dit vervoer niet de hoofdactiviteit van de bestuurder is;
▼M3
e)
voertuigen die uitsluitend worden gebruikt op eilanden of regio’s die geïsoleerd zijn van de rest van het nationale grondgebied met een oppervlakte van maximaal 2 300 km2 en die niet met de rest van het nationale grondgebied zijn verbonden door een brug, een wad of een tunnel, geschikt voor het verkeer van motorvoertuigen, en die niet grenzen aan een andere lidstaat;
▼B
f)
voor goederenvervoer gebruikte voertuigen, binnen een straal van ►M2 100 km ◄ rond de vestigingsplaats van het bedrijf, die worden aangedreven met aardgas of LPG of elektriciteit, met een toegestane maximummassa, met inbegrip van de massa van de aanhangwagens of opleggers, van niet meer dan 7,5 ton;
```

### eu-machinery-directive-2006-42 p-0e1800d9f796e8464e77d84d (context by lk-62fd14ae-a16b-46c8-8d3f-7c9e24b1000b)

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

### eu-machinery-directive-2006-42 p-06b60c2787da4c26788d3313 (cited by lk-62fd14ae-a16b-46c8-8d3f-7c9e24b1000b)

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

### eu-machinery-directive-2006-42 p-2cb9fcd940e7ce337e75082a (context by lk-62fd14ae-a16b-46c8-8d3f-7c9e24b1000b)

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

### eu-machinery-directive-2006-42 p-20520b6d24ae42a35cadf1e0 (context by lk-b55d03ac-e16a-4db8-9ac3-d0a3b7c10009)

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

### eu-machinery-directive-2006-42 p-16a28afd3f696c8d86e21d8f (cited by lk-b55d03ac-e16a-4db8-9ac3-d0a3b7c10009)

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

### eu-machinery-directive-2006-42 p-4c0a365b109f5faf60889055 (context by lk-b55d03ac-e16a-4db8-9ac3-d0a3b7c10009)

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

### eu-machinery-directive-2006-42 p-bcaa06f19095a013db244e84 (context by lk-b9e71d3a-e5a1-4bd7-9c32-a9c7d1b20003)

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

### eu-machinery-directive-2006-42 p-cea84b88bd5c12f44172a338 (cited by lk-b9e71d3a-e5a1-4bd7-9c32-a9c7d1b20003)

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

### eu-machinery-directive-2006-42 p-ce9350e7bf822f5194d77b1c (context by lk-b9e71d3a-e5a1-4bd7-9c32-a9c7d1b20003)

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

### eu-driving-times-regulation-561-2006 p-5037a783b310e8cc0e78f73a (context by lk-f8fa5f50-06fd-4264-be16-3d327eb0d832)

```text
Artikel 4
Voor de toepassing van deze verordening gelden de volgende definities:
a)
„wegvervoer”: iedere verplaatsing die geheel of gedeeltelijk over voor openbaar gebruik toegankelijke wegen plaatsvindt, in lege of beladen toestand, door een voertuig, bestemd voor het vervoer van personen of goederen;
b)
„voertuig”: motorrijtuig, trekker, aanhangwagen of oplegger of een combinatie van deze voertuigen, zoals hierna omschreven:
—
„motorrijtuig”: ieder voertuig, gewoonlijk gebruikt voor het vervoer van personen of goederen, dat zich op eigen kracht over de weg beweegt, niet zijnde een voertuig dat zich permanent langs spoorstaven beweegt;
—
„trekker”: ieder voertuig, in het bijzonder gebouwd voor het trekken, duwen of in beweging brengen van aanhangwagens, opleggers, werktuigen of machines, dat zich op eigen kracht over de weg beweegt, niet zijnde een voertuig dat zich permanent langs spoorstaven beweegt;
—
„aanhangwagen”: ieder voertuig, bestemd om aan een motorrijtuig of aan een trekker te worden gekoppeld;
—
„oplegger”: een aanhangwagen welke geen vooras heeft en op zodanige wijze aan de trekker of het motorrijtuig wordt gekoppeld dat een belangrijk deel van zijn eigen gewicht en van het gewicht van zijn lading door de trekker of het motorrijtuig wordt gedragen;
c)
„bestuurder”: iedere persoon die het voertuig bestuurt, zelfs gedurende een korte periode, of die zich in het voertuig bevindt is om het, als onderdeel van zijn verplichtingen, zonodig te kunnen besturen;
d)
„onderbreking”: elke periode waarin de bestuurder niet mag rijden en ook geen andere werkzaamheden mag verrichten en die uitsluitend dient om te rusten;
e)
„andere werkzaamheden”: alle activiteiten die worden gedefinieerd als arbeidstijd in artikel 3, onder a), van Richtlijn 2002/15/EG, behalve „rijden”, met inbegrip van alle werkzaamheden voor dezelfde of voor een andere werkgever in of buiten de vervoerssector;
```

### eu-driving-times-regulation-561-2006 p-2cf6e18a7d42caaa88f745d5 (cited by lk-f8fa5f50-06fd-4264-be16-3d327eb0d832)

```text
f)
„rust”: iedere ononderbroken periode waarin een bestuurder vrijelijk over zijn tijd kan beschikken;
g)
„dagelijkse rusttijd”: de dagelijkse periode waarin een bestuurder vrijelijk over zijn tijd kan beschikken, en die een „normale dagelijkse rusttijd” en een „verkorte dagelijkse rusttijd” omvat;
—
„normale dagelijkse rusttijd”: een periode van rust van ten minste elf uur. De normale dagelijkse rusttijd kan ook worden opgesplitst in twee perioden, waarvan de eerste ten minste drie ononderbroken uren bedraagt en de tweede ten minste negen ononderbroken uren bedraagt;
—
„verkorte dagelijkse rusttijd”: een periode van rust van ten minste negen uur doch minder dan elf uur;
h)
„wekelijkse rusttijd”: een wekelijkse periode waarin een bestuurder vrijelijk over zijn tijd kan beschikken, en die een „normale wekelijkse rusttijd” en een „verkorte wekelijkse rusttijd” omvat:
—
„normale wekelijkse rusttijd”: een periode van rust van ten minste 45 uur;
—
„verkorte wekelijkse rusttijd”: een periode van rust van minder dan 45 uur die, onder de voorwaarden van artikel 8, lid 6, kan worden bekort tot minimaal 24 achtereenvolgende uren;
i)
„week”: de periode tussen 00.00 uur op maandag en 24.00 uur op zondag;
j)
„rijtijd”: de duur van de rijactiviteit zoals geregistreerd:
—
automatisch of semi-automatisch door het controleapparaat zoals bepaald in bijlage I en I B van Verordening (EEG) nr. 3821/85; of
```

### eu-driving-times-regulation-561-2006 p-d6d594c922620a5b29238f4c (context by lk-f8fa5f50-06fd-4264-be16-3d327eb0d832)

```text
—
op manuele wijze zoals vereist door artikel 16, lid 2 van Verordening (EEG) nr. 3821/85;
k)
„dagelijkse rijtijd”: de totale bij elkaar opgetelde rijtijd tussen het einde van de ene dagelijkse rusttijd en het begin van de volgende dagelijkse rusttijd of tussen een dagelijkse en een wekelijkse rusttijd;
l)
„wekelijkse rijtijd”: de totale bij elkaar opgetelde rijtijd gedurende een week;
m)
„toegestane maximummassa”: de hoogst toegestane totaalmassa van een voertuig, het laadvermogen daaronder begrepen;
▼M4
n)
“geregeld personenvervoer”: “geregeld vervoer” en “bijzondere vorm van geregeld vervoer” zoals gedefinieerd in artikel 2, respectievelijk punt 2 en punt 3, van Verordening (EG) nr. 1073/2009 van het Europees Parlement en de Raad ( 1 ), hetzij binnenlands, hetzij internationaal;
n bis)
“ongeregeld personenvervoer”: “ongeregeld vervoer” zoals gedefinieerd in artikel 2, punt 4, van Verordening (EG) nr. 1073/2009, hetzij binnenlands, hetzij internationaal;
▼B
o)
„meervoudige bemanning”: een situatie waarin er zich tijdens elke rijperiode tussen twee opeenvolgende dagelijkse rusttijden of tussen een dagelijkse rusttijd en een wekelijkse rusttijd ten minste twee bestuurders in het voertuig bevinden om het te besturen. Bij meervoudige bemanning is de aanwezigheid van een andere bestuurder of andere bestuurders gedurende het eerste uur facultatief, maar gedurende de resterende periode verplicht;
p)
„vervoersonderneming”: een natuurlijke persoon, een rechtspersoon, een vereniging of een groep mensen zonder rechtspersoonlijkheid, met of zonder winstoogmerk, of een officiële instantie, met eigen rechtspersoonlijkheid of afhankelijk van een autoriteit met een rechtspersoonlijkheid, die zich bezighoudt met wegvervoer voor rekening van derden of voor eigen rekening;
q)
„rijperiode”: de bij elkaar opgetelde rijtijd vanaf het ogenblik dat een bestuurder begint te rijden na een rusttijd of een onderbreking, totdat hij een rusttijd neemt of een onderbreking neemt. Een rijperiode kan al dan niet onderbroken worden;
```

### eu-driving-times-regulation-561-2006 p-b4c562f964167e98419e6f45 (context by lk-f8fa5f50-06fd-4264-be16-3d327eb0d832)

```text
3.
Alle gecertificeerde parkeerterreinen kunnen aangeven dat zij volgens de normen en procedures van de Unie zijn gecertificeerd.
Overeenkomstig artikel 39, lid 2, onder c), van Verordening (EU) nr. 1315/2013 van het Europees Parlement en de Raad ( 3 ) moedigen de lidstaten het aanleggen van parkeergelegenheid voor het commerciële wegverkeer aan.
4.
Uiterlijk 31 december 2024 dient de Commissie bij het Europees Parlement en de Raad een verslag in over de beschikbaarheid van geschikte rustfaciliteiten voor bestuurders en van beveiligde parkeerfaciliteiten, evenals over de aanleg van veilige en beveiligde parkeerterreinen, die gecertificeerd zijn overeenkomstig de in lid 2 bedoelde gedelegeerde handelingen. In dat verslag kunnen maatregelen worden opgesomd om het aantal en de kwaliteit van veilige en beveiligde parkeerterreinen te verhogen.
▼B
```

### eu-driving-times-regulation-561-2006 p-8d96c1641e3841350bc57929 (cited by lk-f8fa5f50-06fd-4264-be16-3d327eb0d832)

```text
Artikel 9
▼M3
1.
In afwijking van artikel 8 mag, wanneer een bestuurder een voertuig begeleidt dat per veerboot of trein wordt vervoerd, en op voorwaarde dat hij een normale dagelijkse rusttijd of een verkorte wekelijkse rusttijd neemt, die rusttijd hooguit tweemaal worden onderbroken door andere activiteiten die samen niet langer dan één uur duren. Tijdens die normale dagelijkse rusttijd of verkorte wekelijkse rusttijd moet de bestuurder kunnen beschikken over een slaapcabine, bed of slaapbank.
Wat de normale wekelijkse rusttijden betreft, geldt die afwijking alleen voor veerboot- of treinreizen indien:
a)
de geplande reis ten minste 8 uur zal duren, en
b)
de bestuurder toegang heeft tot een slaapcabine op de veerboot of de trein.
2.
Tijd besteed om te reizen naar een plaats om controle te nemen over een voertuig dat onder het toepassingsgebied van deze verordening valt, of om terug te keren van deze plaats, wanneer het voertuig zich niet in de woonplaats van de bestuurder of in de exploitatievestiging van de werkgever waaraan de bestuurder normalerwijze verbonden is, bevindt, wordt niet geteld als rust of een onderbreking, tenzij de bestuurder reist met een veerboot of trein en een bed of slaapcabine ter beschikking heeft.
▼B
3.
Tijd besteed door een bestuurder om met een voertuig dat buiten het toepassingsgebied van deze verordening valt, te rijden naar of van een voertuig dat onder het toepassingsgebied van deze verordening valt en zich niet in de woonplaats van de bestuurder of in de exploitatievestiging van de werkgever waaraan de bestuurder normalerwijze verbonden is, bevindt, wordt geteld als „andere werkzaamheden”.
▼M3
```

### eu-driving-times-regulation-561-2006 p-ce5e81358f8ce5add6295ef0 (context by lk-f8fa5f50-06fd-4264-be16-3d327eb0d832)

```text
Artikel 9 bis
Uiterlijk 31 december 2025 stelt de Commissie een verslag op met een beoordeling van het gebruik van autonome rijsystemen in de lidstaten. In dat verslag wordt bijzondere aandacht besteed aan de mogelijke gevolgen van deze systemen voor de rij- en rusttijden, en dient zij dit in bij het Europees Parlement en de Raad. Dat verslag gaat zo nodig vergezeld van een wetgevingsvoorstel ter wijziging van deze verordening.
▼B
HOOFDSTUK III
AANSPRAKELIJHEID VAN DE VERVOERSONDERNEMING
```

