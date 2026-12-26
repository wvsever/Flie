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
  "seconds": 13.2,
  "detail": "run by the remote factory executor at 9f90ff613325d0b65580415741911d04bd4e3860"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 8.2,
  "detail": "run by the remote factory executor at 9f90ff613325d0b65580415741911d04bd4e3860"
 }
]
```

## lk-11630e36-bba3-4346-8dbc-c8a121a3b157

- inputSha256: `5ac572049391dd76c5f24dee0278b7afa2659f809f154c1ab01205bb41f5524d`
- dependencyDigests: `{"lk-5176bc70-3b01-4696-9d8e-68c44f03f09b": "897d4045283b622f0265683249f134dd22a33971a2774bf5965b887348107839"}`
- passages: eu-machinery-regulation-2023-1230/p-e0e7c4d43016511e1fcd5b60 (context), eu-machinery-regulation-2023-1230/p-f1cf743e40b136bc2d0e9af5 (cited), eu-machinery-regulation-2023-1230/p-fc53959bd4cf97f1a57c02f1 (context), eu-machinery-regulation-2023-1230/p-a690196d8972b0405c74ec13 (context), eu-machinery-regulation-2023-1230/p-20dcd5e1902bd61cb845a859 (cited), eu-machinery-regulation-2023-1230/p-eb2dacab1225dd1cdf18d9f5 (context), eu-machinery-regulation-2023-1230/p-071c4f0f1431045f864da891 (context), eu-machinery-regulation-2023-1230/p-e0997c81a3bb7aaf14b72f41 (cited), eu-machinery-regulation-2023-1230/p-1647c3661d5181b098282cca (context), eu-machinery-regulation-2023-1230/p-6d8be7600869dad41c8bf733 (context), eu-machinery-regulation-2023-1230/p-881ea47ad6e5f0df438c12d7 (cited), eu-machinery-regulation-2023-1230/p-d6a1a4ba6c326a940f10c3fb (context), eu-machinery-regulation-2023-1230/p-ab77056e3d31317fb839b4f1 (context), eu-machinery-regulation-2023-1230/p-a06daab11490f2b92f419673 (cited), eu-machinery-regulation-2023-1230/p-675aef8eeba53e2d08597e00 (cited), eu-machinery-regulation-2023-1230/p-db41a88cfdc049dcde96a703 (context), eu-machinery-regulation-2023-1230/p-134b4650c569fd5d76d35979 (cited), eu-machinery-regulation-2023-1230/p-909fa74a6da28427fa26b1fa (context), eu-machinery-regulation-2023-1230/p-58f086783b2cfe1429105f78 (context), eu-machinery-regulation-2023-1230/p-26ead602469a1923ba8f064a (cited), eu-machinery-regulation-2023-1230/p-bd60525390b43d8906f5cfe8 (cited), eu-machinery-regulation-2023-1230/p-8dbdb43dfa2c698735a02715 (cited), eu-machinery-regulation-2023-1230/p-fb3129196997b68653a6d98c (cited), eu-machinery-regulation-2023-1230/p-676ea451ad11fabc340aa6e3 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-11630e36-bba3-4346-8dbc-c8a121a3b157","kind":"obligation","title":"Regulation (EU) 2023/1230, Annex III point 1.2.2: acoustic and/or visual warning before start-up where the operator cannot check the danger zones and start-up cannot be prevented (applies from 20 January 2027)","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-f1cf743e40b136bc2d0e9af5","quote":"Wanneer geen van deze mogelijkheden kan worden toegepast, moet vóór het inschakelen van de machine of het verwante product een geluids- en/of lichtsignaal worden gegeven. Blootgestelde personen moeten voldoende tijd hebben om de gevarenzone te verlaten of het inschakelen van de machine te verhinderen."},{"id":"e2","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-f1cf743e40b136bc2d0e9af5","quote":"De bediener moet zich er vanaf iedere bedieningspost van kunnen vergewissen dat er zich geen personen in de gevarenzones bevinden of het bedieningssysteem moet zodanig zijn ontworpen en uitgevoerd dat het inschakelen van de machine wordt verhinderd zolang er zich iemand in de gevarenzone bevindt."},{"id":"e3","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-20dcd5e1902bd61cb845a859","quote":"De zesde alinea van punt 1.2.2, betreffende geluids- en/of lichtsignalen, is uitsluitend van toepassing als achteruit wordt gereden."},{"id":"e4","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-e0997c81a3bb7aaf14b72f41","quote":"Machines en verwante producten waaraan risico’s in verband met de mobiliteit verbonden zijn, moeten aan alle in dit hoofdstuk opgenomen essentiële veiligheids- en gezondheidseisen voldoen (zie Algemene beginselen, punt 4)."},{"id":"e5","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-881ea47ad6e5f0df438c12d7","quote":"De verplichtingen die zijn vervat in de essentiële veiligheids- en gezondheidseisen zijn alleen van toepassing indien het gevaar in kwestie bij de betrokken machine of het betrokken verwante product aanwezig is wanneer die machine of dat product op de door de fabrikant bedoelde wijze, dan wel in voorzienbare abnormale omstandigheden wordt gebruikt."},{"id":"e6","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-881ea47ad6e5f0df438c12d7","quote":"De in deze bijlage vermelde essentiële veiligheids- en gezondheidseisen zijn dwingend; gezien de stand van de techniek is het evenwel mogelijk dat de daarin gestelde doelen niet kunnen worden bereikt. In dat geval moeten die doelstellingen bij het ontwerp en de bouw van de machine of het verwante product zoveel mogelijk worden nagestreefd."},{"id":"e7","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a06daab11490f2b92f419673","quote":"Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ .\nDe volgende artikelen zijn evenwel van toepassing met ingang van de volgende data:\na)\nde artikelen 26 tot en met 42 met ingang van ►C1 20 januari 2024 ◄ ;"},{"id":"e8","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-134b4650c569fd5d76d35979","quote":"Rectificatie, PB L 169, 4.7.2023, blz. 35 ((EU) 2023/1230)"},{"id":"e9","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-26ead602469a1923ba8f064a","quote":"Richtlijn 2006/42/EG wordt met ingang van ►C1 20 januari 2027 ◄ ingetrokken."},{"id":"e10","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-bd60525390b43d8906f5cfe8","quote":"De lidstaten belemmeren niet dat producten die vóór ►C1 20 januari 2027 ◄ overeenkomstig Richtlijn 2006/42/EG in de handel zijn gebracht, op de markt worden aangeboden."},{"id":"e11","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-675aef8eeba53e2d08597e00","quote":"artikel 50, lid 1, met ingang van ►C1 20 oktober 2026 ◄ ;"},{"id":"e12","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-8dbdb43dfa2c698735a02715","quote":"artikel 6, lid 7, en de artikelen 48 en 52 met ingang van ►C1 19 juli 2023 ◄ ;"},{"id":"e13","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-fb3129196997b68653a6d98c","quote":"artikel 6, leden 2 tot en met 6, lid 8 en lid 11, artikel 47 en artikel 53, lid 3, met ingang van ►C1 20 juli 2024 ◄ ."}],"actor":{"text":"Manufacturer of machinery or related product within the scope of the cited provision","evidenceIds":["e1"]},"action":{"text":"Provide an audible and/or visual warning before starting, allowing exposed people enough time to leave or prevent start.","evidenceIds":["e1"]},"conditions":[{"text":"Neither preceding possibility in Annex III point 1.2.2 can be applied: the operator cannot check from every control position that nobody is in the danger zones, and the control system cannot be designed to prevent starting while someone is in the danger zone.","evidenceIds":["e1","e2"]},{"text":"Applies only where the hazard concerned is present when the machinery or related product is used as intended by the manufacturer or in foreseeable abnormal circumstances (Annex III Part B point 2).","evidenceIds":["e5"]}],"exceptions":[{"text":"For machinery or related products presenting hazards due to their mobility (Annex III part 3), this sixth paragraph of point 1.2.2 on acoustic and/or visual signals applies only when reversing (point 3.3.1).","evidenceIds":["e3","e4"]},{"text":"Where the state of the art does not allow the objective to be met, it must be pursued as far as possible in the design and construction of the machinery or related product (Annex III Part B point 3).","evidenceIds":["e6"]}],"timing":[{"text":"Not yet applicable: applies from 20 January 2027 (Regulation (EU) 2023/1230, Article 54; date as corrected by corrigendum C1). Directive 2006/42/EC is repealed from that same day (Article 51(2)).","evidenceIds":["e7","e8","e9"]},{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with Directive 2006/42/EC before 20 January 2027 (Article 52(1)).","evidenceIds":["e10"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","General application of Regulation (EU) 2023/1230 is 20 January 2027, subject to exceptions and transitional provisions. Manufacturer duties are not automatically site employer duties. No executable rule.","LR5 improvement 2026-12-26: the condition now names the two possibilities of the preceding paragraph of point 1.2.2, and the reversing-only rule of point 3.3.1 for machinery presenting hazards due to mobility is added."],"relationships":[{"type":"DEPENDS_ON","target":"lk-5176bc70-3b01-4696-9d8e-68c44f03f09b","evidenceIds":["e1","e2"],"note":"Applies only where neither possibility of the preceding paragraph of Annex III point 1.2.2 (check from every control position or start prevention) can be applied."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-01-20","evidenceIds":["e7","e11","e12","e13","e8"],"note":"Regulation (EU) 2023/1230 applies from 20 January 2027 (Article 54, second paragraph; date as corrected by corrigendum C1). The rule in this record (Annex III point 1.2.2, sixth paragraph, with point 3.3.1) is not among the provisions that Article 54 lets apply earlier. The archived consolidation of 27 July 2026 shows the quoted rule as original text, not as a later amendment. Future rule: not yet applicable on 26 December 2026."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-15a0a9ba-0657-4722-9fb5-c508c01f9acd

- inputSha256: `f086d362d16be215878b3fe1a222ef500b2021c53654d580ad2288a6d6b9791b`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-1647c3661d5181b098282cca (context), eu-machinery-regulation-2023-1230/p-a690196d8972b0405c74ec13 (cited), eu-machinery-regulation-2023-1230/p-20dcd5e1902bd61cb845a859 (context), eu-machinery-regulation-2023-1230/p-6d8be7600869dad41c8bf733 (context), eu-machinery-regulation-2023-1230/p-881ea47ad6e5f0df438c12d7 (cited), eu-machinery-regulation-2023-1230/p-d6a1a4ba6c326a940f10c3fb (context), eu-machinery-regulation-2023-1230/p-ab77056e3d31317fb839b4f1 (context), eu-machinery-regulation-2023-1230/p-a06daab11490f2b92f419673 (cited), eu-machinery-regulation-2023-1230/p-675aef8eeba53e2d08597e00 (cited), eu-machinery-regulation-2023-1230/p-db41a88cfdc049dcde96a703 (context), eu-machinery-regulation-2023-1230/p-134b4650c569fd5d76d35979 (cited), eu-machinery-regulation-2023-1230/p-909fa74a6da28427fa26b1fa (context), eu-machinery-regulation-2023-1230/p-58f086783b2cfe1429105f78 (context), eu-machinery-regulation-2023-1230/p-26ead602469a1923ba8f064a (cited), eu-machinery-regulation-2023-1230/p-bd60525390b43d8906f5cfe8 (cited), eu-machinery-regulation-2023-1230/p-8dbdb43dfa2c698735a02715 (cited), eu-machinery-regulation-2023-1230/p-fb3129196997b68653a6d98c (cited), eu-machinery-regulation-2023-1230/p-676ea451ad11fabc340aa6e3 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-15a0a9ba-0657-4722-9fb5-c508c01f9acd","kind":"obligation","title":"Regulation (EU) 2023/1230, Annex III point 3.2.4: supervisory function of autonomous mobile machinery (applies from 20 January 2027)","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a690196d8972b0405c74ec13","quote":"In voorkomend geval moeten autonome mobiele machines of verwante producten over een voor de autonome modus specifieke toezichtfunctie beschikken. Met deze functie moet de toezichthouder op afstand informatie van de machine kunnen ontvangen. De toezichtfunctie staat alleen handelingen toe om de machine op afstand te stoppen en in werking te stellen of om de machine of het verwante product naar een veilige positie te verplaatsen of in een veilige toestand te krijgen om andere risico’s te voorkomen. De functie moet zodanig zijn ontworpen en ontwikkeld dat deze handelingen alleen mogelijk zijn wanneer de toezichthouder direct of indirect het bewegings- en werkgebied van de machine kan zien en de beveiligingsinrichtingen in werking zijn."},{"id":"e2","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a690196d8972b0405c74ec13","quote":"De informatie die de toezichthouder van de machine ontvangt wanneer de toezichtfunctie actief is, moet de toezichthouder in staat stellen een volledig en juist beeld te krijgen van de werking, beweging en veilige positie van de machine in het verplaatsings- en werkgebied."},{"id":"e3","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a690196d8972b0405c74ec13","quote":"Deze informatie moet de toezichthouder waarschuwen voor onvoorziene of bestaande of dreigende gevaarlijke situaties die de interventie van de toezichthouder vereisen."},{"id":"e4","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a690196d8972b0405c74ec13","quote":"Indien de toezichtfunctie niet actief is, mag de machine niet kunnen functioneren."},{"id":"e5","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-881ea47ad6e5f0df438c12d7","quote":"De verplichtingen die zijn vervat in de essentiële veiligheids- en gezondheidseisen zijn alleen van toepassing indien het gevaar in kwestie bij de betrokken machine of het betrokken verwante product aanwezig is wanneer die machine of dat product op de door de fabrikant bedoelde wijze, dan wel in voorzienbare abnormale omstandigheden wordt gebruikt."},{"id":"e6","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-881ea47ad6e5f0df438c12d7","quote":"De in deze bijlage vermelde essentiële veiligheids- en gezondheidseisen zijn dwingend; gezien de stand van de techniek is het evenwel mogelijk dat de daarin gestelde doelen niet kunnen worden bereikt. In dat geval moeten die doelstellingen bij het ontwerp en de bouw van de machine of het verwante product zoveel mogelijk worden nagestreefd."},{"id":"e7","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a06daab11490f2b92f419673","quote":"Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ .\nDe volgende artikelen zijn evenwel van toepassing met ingang van de volgende data:\na)\nde artikelen 26 tot en met 42 met ingang van ►C1 20 januari 2024 ◄ ;"},{"id":"e8","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-134b4650c569fd5d76d35979","quote":"Rectificatie, PB L 169, 4.7.2023, blz. 35 ((EU) 2023/1230)"},{"id":"e9","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-26ead602469a1923ba8f064a","quote":"Richtlijn 2006/42/EG wordt met ingang van ►C1 20 januari 2027 ◄ ingetrokken."},{"id":"e10","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-bd60525390b43d8906f5cfe8","quote":"De lidstaten belemmeren niet dat producten die vóór ►C1 20 januari 2027 ◄ overeenkomstig Richtlijn 2006/42/EG in de handel zijn gebracht, op de markt worden aangeboden."},{"id":"e11","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-675aef8eeba53e2d08597e00","quote":"artikel 50, lid 1, met ingang van ►C1 20 oktober 2026 ◄ ;"},{"id":"e12","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-8dbdb43dfa2c698735a02715","quote":"artikel 6, lid 7, en de artikelen 48 en 52 met ingang van ►C1 19 juli 2023 ◄ ;"},{"id":"e13","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-fb3129196997b68653a6d98c","quote":"artikel 6, leden 2 tot en met 6, lid 8 en lid 11, artikel 47 en artikel 53, lid 3, met ingang van ►C1 20 juli 2024 ◄ ."}],"actor":{"text":"Manufacturer of autonomous mobile machinery or related product","evidenceIds":["e1"]},"action":{"text":"Where applicable, provide a supervisory function specific to the autonomous mode that meets all of the following: (a) the supervisor can receive information from the machine remotely; (b) the function allows only actions to stop and start the machine remotely or to move it to a safe position or bring it into a safe state to prevent other risks; (c) those actions are possible only when the supervisor can see, directly or indirectly, the movement and working area of the machine and the protective devices are operational; (d) when the function is active, the information received gives the supervisor a complete and accurate picture of the machine’s operation, movement and safe position in its travel and working area; (e) that information warns the supervisor of unexpected, existing or imminent hazardous situations that require the supervisor’s intervention; (f) the machine cannot operate when the supervisory function is not active.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"Applies only where the hazard concerned is present when the machinery or related product is used as intended by the manufacturer or in foreseeable abnormal circumstances (Annex III Part B point 2).","evidenceIds":["e5"]}],"exceptions":[{"text":"Where the state of the art does not allow the objective to be met, it must be pursued as far as possible in the design and construction of the machinery or related product (Annex III Part B point 3).","evidenceIds":["e6"]}],"timing":[{"text":"Not yet applicable: applies from 20 January 2027 (Regulation (EU) 2023/1230, Article 54; date as corrected by corrigendum C1). Directive 2006/42/EC is repealed from that same day (Article 51(2)).","evidenceIds":["e7","e8","e9"]},{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with Directive 2006/42/EC before 20 January 2027 (Article 52(1)).","evidenceIds":["e10"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","General application of Regulation (EU) 2023/1230 is 20 January 2027, subject to exceptions and transitional provisions. Manufacturer duties are not automatically site employer duties. No executable rule.","LR5 improvement 2026-12-26: the action now states all four paragraphs of Annex III point 3.2.4, including the information and warning content and the bar on operation when the supervisory function is not active."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-01-20","evidenceIds":["e7","e11","e12","e13","e8"],"note":"Regulation (EU) 2023/1230 applies from 20 January 2027 (Article 54, second paragraph; date as corrected by corrigendum C1). The rule in this record (Annex III point 3.2.4) is not among the provisions that Article 54 lets apply earlier. The archived consolidation of 27 July 2026 shows the quoted rule as original text, not as a later amendment. Future rule: not yet applicable on 26 December 2026."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-22340a39-f583-4649-94a1-649b9e6f085e

- inputSha256: `08f67f6af235be60e39a36b90d806d1d52a6601cbe2a2c1d583c80b3046332ad`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-61cd2a31e9b52b3136954791 (context), eu-clp-regulation-1272-2008/p-d96e06a8aeaa6bdf07a449d1 (cited), eu-clp-regulation-1272-2008/p-6cae4502e68066d33c1d5a58 (context), eu-clp-regulation-1272-2008/p-a9868fb69f7516fdea69d605 (cited), eu-clp-regulation-1272-2008/p-999d4913b9797b9ff332b9ae (cited), eu-clp-regulation-1272-2008/p-16b522b7b7ce0d12b6b758a8 (context), eu-clp-regulation-1272-2008/p-84cb9aff4dccf35bf40ed49b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-22340a39-f583-4649-94a1-649b9e6f085e","kind":"obligation","title":"CLP Article 4(1) and (6): manufacturers, importers and downstream users classify substances and mixtures before placing them on the market; a downstream user may take over the supply-chain classification if it does not change the composition","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-d96e06a8aeaa6bdf07a449d1","quote":"Fabrikanten, importeurs en downstreamgebruikers delen stoffen en mengsels in overeenkomstig titel II alvorens zij ze in de handel brengen."},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-d96e06a8aeaa6bdf07a449d1","quote":"6. Bij het vervullen van hun verantwoordelijkheden als bedoeld in de leden 1 en 4, kunnen downstreamgebruikers de indeling van een stof of mengsel gebruiken zoals die overeenkomstig titel II door een actor in de toeleveringsketen is bepaald, mits zij de samenstelling van de stof of het mengsel niet wijzigen."},{"id":"e3","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-999d4913b9797b9ff332b9ae","quote":"De titels II, III en IV zijn voor stoffen van toepassing met ingang van 1 december 2010 en voor mengsels met ingang van 1 juni 2015."},{"id":"e4","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-a9868fb69f7516fdea69d605","quote":"Tot 1 juni 2015 worden mengsels ingedeeld, geëtiketteerd en verpakt overeenkomstig Richtlijn 1999/45/EG."}],"actor":{"text":"Manufacturers, importers and downstream users.","evidenceIds":["e1"]},"action":{"text":"Classify substances and mixtures under Title II.","evidenceIds":["e1"]},"conditions":[{"text":"Placing substances or mixtures on market.","evidenceIds":["e1"]}],"exceptions":[{"text":"A downstream user may use the classification that an actor in the supply chain determined under Title II, provided it does not change the composition of the substance or mixture (Art. 4(6)).","evidenceIds":["e2"]}],"timing":[{"text":"Before market placement.","evidenceIds":["e1"]}],"limitations":["Distinguish supplier from construction firm merely using purchased products.","Distributors are not named in Art. 4(1). Other rules not restated here: a harmonised classification in Annex VI, Part 3, replaces the own classification for the hazard classes it covers (Art. 4(3)); Art. 1 keeps certain products, such as waste and finished medicines or cosmetics, outside the Regulation.","Archived consolidated wording only; authentic publication, later amendments and company applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2015-06-01","evidenceIds":["e3","e4"],"note":"Art. 4(1) and (6) of Regulation (EC) No 1272/2008 are in Title I, in force since 20 January 2009, but they require or rely on classification under Title II. Title II applied to substances from 1 December 2010 and to mixtures from 1 June 2015 (Art. 62); until then mixtures were classified under Directive 1999/45/EC (Art. 61(1)). The later day is used. The quoted text is original (mark B) in the archived consolidated version."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-4977cfdd-b8a7-4e7e-901c-8ffdb0bf8d43

- inputSha256: `489c1aea01d00cf4d04ebbedf80a87e18851d3ad5796c1d7698cbc9ca0984f1f`
- dependencyDigests: `{}`
- passages: flemish-traffic-regulation-government-decree-2024-07-19/p-003eca83c7e198d963db56df (context), flemish-traffic-regulation-government-decree-2024-07-19/p-b7cb2155b23c965f37f6604c (cited), flemish-traffic-regulation-government-decree-2024-07-19/p-9edebcbea145579c61781777 (cited), flemish-traffic-regulation-government-decree-2024-07-19/p-b2ce302adbbd2f976e6f4d26 (cited), flemish-traffic-regulation-government-decree-2024-07-19/p-e1483b934767d3b19ea2a7a5 (context), flemish-traffic-regulation-government-decree-2024-07-19/p-a8a008e66fd5a1d3ccb91c78 (context), flemish-traffic-regulation-government-decree-2024-07-19/p-908e323813b6c59e95cc188f (cited), flemish-traffic-regulation-government-decree-2024-07-19/p-5fb2cb7002d4127b641444e0 (context), flemish-traffic-regulation-government-decree-2024-07-19/p-744580074a94b9e2d2a27771 (context), flemish-traffic-regulation-government-decree-2024-07-19/p-ef7342bb6ef4a67ffe9c3007 (cited), flemish-traffic-regulation-government-decree-2024-07-19/p-12aea6a5af80fb8c9fb45508 (context), flemish-traffic-regulation-government-decree-2024-07-19/p-dbd99fb35f9a59b2b69afd5c (context), flemish-traffic-regulation-government-decree-2024-07-19/p-9f51124a03406ec6396b84fa (cited), flemish-traffic-regulation-government-decree-2024-07-19/p-00d62f1fffe99b1b2e9a24eb (context), flemish-traffic-regulation-government-decree-2024-07-19/p-0b92dc41e6055b2e204862a2 (context), flemish-traffic-regulation-government-decree-2024-07-19/p-65e16fc07833258e45481ac0 (cited), flemish-traffic-regulation-government-decree-2024-07-19/p-a164929194ad5925de1c17d5 (context), flemish-traffic-regulation-government-decree-2024-07-19/p-b5f39022c3539bebdd0f242a (context), flemish-traffic-regulation-government-decree-2024-07-19/p-da66ec27b48244ef0bde6917 (cited), flemish-traffic-regulation-government-decree-2024-07-19/p-5266f9d7f33372debb099edc (context), flemish-traffic-regulation-start-date-decree-2026-06-26/p-c3f1947af061f67c2e1e7d7f (context), flemish-traffic-regulation-start-date-decree-2026-06-26/p-e76976572aeebbd8240d5fb6 (cited), flemish-traffic-regulation-start-date-decree-2026-06-26/p-11487f03f7ac0f1d22812b56 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4977cfdd-b8a7-4e7e-901c-8ffdb0bf8d43","kind":"obligation","title":"Flemish traffic regulation arts. 14-16 (from 1 June 2027): limited parking time applies only where sign E9 with the parking-disc symbol (M25) is placed, singly or zonally, and unless the signs say otherwise on working days (every day except Sundays and statutory public holidays) from 9:00 to 18:00 for at most two hours; cars and other listed motor vehicles then display a parking disc on the inside of the windscreen (or on the front of the vehicle if there is no windscreen) set to the mark after the arrival time, may not change it or show incorrect indications while parked, and leave when the authorised time expires; art. 16 disapplies these rules where a special parking arrangement exists for holders of a municipal parking card (the card is displayed and replaces the disc), for vehicles used by persons with a disability displaying the disability parking card (only with the holder transported or driving), and for vehicles parked in front of a property entrance whose registration number is legibly displayed at the entrance; where parking is checked electronically by number plate, neither card needs to be displayed (art. 23)","jurisdiction":"BE-VLG","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-b7cb2155b23c965f37f6604c","quote":"Art. 14. De beperkte parkeertijd geldt alleen:"},{"id":"e2","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-b7cb2155b23c965f37f6604c","quote":"op de plaatsen aangeduid door een verkeersbord E9, dat is aangevuld met het symbool van de parkeerschijf (M25);"},{"id":"e3","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-b7cb2155b23c965f37f6604c","quote":"Tenzij afwijkende voorwaarden zijn aangebracht op de signalisatie, geldt de beperkte parkeertijd op werkdagen van 9 uur tot 18 uur en voor een maximum vergunde parkeerduur van twee uur."},{"id":"e4","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-b7cb2155b23c965f37f6604c","quote":"In het tweede lid wordt verstaan onder werkdag: elke dag, uitgezonderd zondag en de wettelijke feestdagen"},{"id":"e5","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-9edebcbea145579c61781777","quote":"is het parkeren van auto's, vierwielige bromfietsen en drie- en vierwielers met motor alleen toegestaan als op het voertuig een parkeerschijf is aangebracht.\nDe parkeerschijf wordt duidelijk zichtbaar op de binnenkant van de voorruit aangebracht."},{"id":"e6","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-9edebcbea145579c61781777","quote":"plaatst de bestuurder de pijl van de parkeerschijf op het streepje dat volgt op het tijdstip van aankomst.\nDe aanduidingen van de parkeerschijf mogen niet worden gewijzigd voor het voertuig de parkeerplaats heeft verlaten."},{"id":"e7","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-9edebcbea145579c61781777","quote":"Het voertuig verlaat de parkeerplaats uiterlijk bij het verstrijken van de vergunde parkeerduur."},{"id":"e8","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-b2ce302adbbd2f976e6f4d26","quote":"De regels, vermeld in artikel 15, gelden niet als er een bijzondere parkeerregeling is voor personen met een gemeentelijke parkeerkaart."},{"id":"e9","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-b2ce302adbbd2f976e6f4d26","quote":"In het geval, vermeld in het eerste lid, wordt de gemeentelijke parkeerkaart duidelijk zichtbaar op de binnenkant van de voorruit aangebracht."},{"id":"e10","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-b2ce302adbbd2f976e6f4d26","quote":"In het geval, vermeld in het eerste lid, vervangt een gemeentelijke parkeerkaart de parkeerschijf als het gebruik van een parkeerschijf verplicht is."},{"id":"e11","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-b2ce302adbbd2f976e6f4d26","quote":"De regels, vermeld in artikel 15, gelden niet voor de voertuigen die worden gebruikt door personen met een handicap, als een parkeerkaart voor personen met een handicap of het daarmee gelijkgestelde document is aangebracht."},{"id":"e12","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-b2ce302adbbd2f976e6f4d26","quote":"kan een parkeerkaart voor personen met een handicap of het daarmee gelijkgestelde document alleen worden gebruikt als de titularis ervan wordt vervoerd in het voertuig dat wordt geparkeerd of als de titularis ervan zelf dat voertuig bestuurt."},{"id":"e13","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-b2ce302adbbd2f976e6f4d26","quote":"De regels, vermeld in artikel 15, gelden niet voor voertuigen die geparkeerd staan voor de inrit van eigendommen, als het kenteken van het voertuig leesbaar op de inrit is aangebracht."},{"id":"e14","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-9edebcbea145579c61781777","quote":"Als er geen voorruit is, wordt de parkeerschijf op het voorste gedeelte van het voertuig aangebracht."},{"id":"e15","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-9edebcbea145579c61781777","quote":"Het is verboden om onjuiste aanduidingen op de parkeerschijf te laten verschijnen."},{"id":"e16","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-908e323813b6c59e95cc188f","quote":"Als de parkeermeter of parkeerautomaat buiten gebruik is, wordt de parkeerschijf gebruikt conform artikel 15."},{"id":"e17","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-ef7342bb6ef4a67ffe9c3007","quote":"gemeentelijke parkeerkaart: een kaart die de gemeente uitreikt en die de houder ervan recht geeft op een bijzondere parkeerregeling conform een reglement dat de gemeente vaststelt;"},{"id":"e18","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-9f51124a03406ec6396b84fa","quote":"Bij gebruik van een elektronisch toezichtsysteem op basis van het kenteken van het voertuig wordt de bijzondere parkeerregeling voor beperkte parkeertijd, betalend parkeren of parkeren op voorbehouden plaatsen gecontroleerd op basis van de kentekenplaat van het voertuig en hoeft er geen gemeentelijke parkeerkaart, parkeerkaart voor personen met een handicap of het daarmee gelijkgesteld document te worden aangebracht."},{"id":"e19","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-65e16fc07833258e45481ac0","quote":"Met uitzondering van artikel 4 en 5 is dit besluit niet van toepassing op prioritaire voertuigen die de blauwe knipperlichten en het speciaal geluidstoestel gebruiken."},{"id":"e20","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-da66ec27b48244ef0bde6917","quote":"Art. 62.Dit besluit treedt in werking op [1 1 juni 2027]1."},{"id":"e21","sourceId":"flemish-traffic-regulation-start-date-decree-2026-06-26","passageId":"p-e76976572aeebbd8240d5fb6","versionStart":"2026-07-20","quote":"wordt de datum “1 september 2026” vervangen door de datum “1 juni 2027”."}],"actor":{"text":"Drivers of cars, four-wheeled mopeds and motorised three- and four-wheelers, including company vans parked near a site.","evidenceIds":["e5"]},"action":{"text":"Display a correctly set parking disc on the inside of the windscreen (on the front of the vehicle if there is no windscreen), do not change it or show incorrect indications while parked, and leave by the end of the authorised parking time.","evidenceIds":["e5","e14","e6","e15","e7"]},"conditions":[{"text":"Only at places or in zones marked by sign E9 with the parking-disc symbol M25.","evidenceIds":["e1","e2"]},{"text":"Art. 19 § 1: at places with parking meters or ticket machines that are out of order, the parking disc is used in accordance with art. 15.","evidenceIds":["e16"]}],"exceptions":[{"text":"Different conditions shown on the signs replace the default hours and duration.","evidenceIds":["e3"]},{"text":"Art. 16 § 1: the art. 15 rules do not apply where there is a special parking arrangement for persons with a municipal parking card (a card issued by the municipality giving its holder a special parking arrangement under a municipal regulation, art. 2, 1°); the card is then displayed on the inside of the windscreen and replaces the disc where a disc is compulsory.","evidenceIds":["e8","e17","e9","e10"]},{"text":"Art. 16 § 2: the art. 15 rules do not apply to vehicles used by persons with a disability when the disability parking card or an equivalent document is displayed; it may be used only if its holder is transported in, or drives, the parked vehicle.","evidenceIds":["e11","e12"]},{"text":"Art. 16 § 3: the art. 15 rules do not apply to vehicles parked in front of the entrance of a property when the vehicle's registration number is legibly displayed at the entrance.","evidenceIds":["e13"]},{"text":"Art. 23: where an electronic system checks the special parking arrangement by number plate, no municipal parking card, disability parking card or equivalent document has to be displayed. The article does not mention the parking disc.","evidenceIds":["e18"]},{"text":"Art. 48: except for arts. 4 and 5, the decree does not apply to priority vehicles using the blue flashing lights and the special sound device.","evidenceIds":["e19"]}],"timing":[{"text":"Default: working days (every day except Sundays and statutory public holidays) 9:00-18:00, maximum two hours.","evidenceIds":["e3","e4"]},{"text":"Applies from 1 June 2027 (art. 62).","evidenceIds":["e20","e21"]}],"limitations":["Archived Justel consolidation of the Flemish government decree of 19 July 2024 establishing the Flemish traffic regulation (Gazette 20 September 2024, text updated to 10 July 2026; SHA-256 2edd9dd4…). The archived HTML is Latin-1 encoded; quotations follow the decoded extraction. Art. 62, as amended by the decree of 26 June 2026, sets entry into force on 1 June 2027, while the document header still reads 1 September 2026; on 9 December 2026 this rule is read as not yet in force, and the 1975 Road Code applies until then. Not verified against the Belgian Official Gazette.","Whether a special arrangement for municipal parking-card holders exists, who may hold such a card and whether contractors' vehicles qualify depend on the municipal regulation, which is not covered. Paid parking under arts. 18-20 is not covered beyond the art. 19 § 1 use of the disc when a meter or machine is out of order.","Under art. 2, second paragraph, terms not defined in art. 2 take the meaning of the federal royal decree of 3 June 2024 on the Code of the public road; that decree is archived (public-road-code-royal-decree-2024, recorded effective from 1 June 2027) but its definitions were not checked for this record.","LR7 improvement 2026-12-26: the exemption from displaying a card under electronic checks (art. 23), the exclusion of priority vehicles (art. 48) and the start date added.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-06-01","evidenceIds":["e20","e21"],"note":"Future rule, not yet in force: art. 62 of the Flemish Government decree of 19 July 2024 (Flemish traffic regulation) lets arts. 14 to 16, 19, 23 and 48 start on 1 June 2027. Art. 1 of the decree of 26 June 2026 postponed it from 1 September 2026; the Justel header still shows that older date. A further postponement after 10 July 2026 was not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-5176bc70-3b01-4696-9d8e-68c44f03f09b

- inputSha256: `897d4045283b622f0265683249f134dd22a33971a2774bf5965b887348107839`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-e0e7c4d43016511e1fcd5b60 (context), eu-machinery-regulation-2023-1230/p-f1cf743e40b136bc2d0e9af5 (cited), eu-machinery-regulation-2023-1230/p-fc53959bd4cf97f1a57c02f1 (context), eu-machinery-regulation-2023-1230/p-a690196d8972b0405c74ec13 (context), eu-machinery-regulation-2023-1230/p-20dcd5e1902bd61cb845a859 (cited), eu-machinery-regulation-2023-1230/p-eb2dacab1225dd1cdf18d9f5 (context), eu-machinery-regulation-2023-1230/p-071c4f0f1431045f864da891 (context), eu-machinery-regulation-2023-1230/p-e0997c81a3bb7aaf14b72f41 (cited), eu-machinery-regulation-2023-1230/p-1647c3661d5181b098282cca (context), eu-machinery-regulation-2023-1230/p-6d8be7600869dad41c8bf733 (context), eu-machinery-regulation-2023-1230/p-881ea47ad6e5f0df438c12d7 (cited), eu-machinery-regulation-2023-1230/p-d6a1a4ba6c326a940f10c3fb (context), eu-machinery-regulation-2023-1230/p-ab77056e3d31317fb839b4f1 (context), eu-machinery-regulation-2023-1230/p-a06daab11490f2b92f419673 (cited), eu-machinery-regulation-2023-1230/p-675aef8eeba53e2d08597e00 (cited), eu-machinery-regulation-2023-1230/p-db41a88cfdc049dcde96a703 (context), eu-machinery-regulation-2023-1230/p-134b4650c569fd5d76d35979 (cited), eu-machinery-regulation-2023-1230/p-909fa74a6da28427fa26b1fa (context), eu-machinery-regulation-2023-1230/p-58f086783b2cfe1429105f78 (context), eu-machinery-regulation-2023-1230/p-26ead602469a1923ba8f064a (cited), eu-machinery-regulation-2023-1230/p-bd60525390b43d8906f5cfe8 (cited), eu-machinery-regulation-2023-1230/p-8dbdb43dfa2c698735a02715 (cited), eu-machinery-regulation-2023-1230/p-fb3129196997b68653a6d98c (cited), eu-machinery-regulation-2023-1230/p-676ea451ad11fabc340aa6e3 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5176bc70-3b01-4696-9d8e-68c44f03f09b","kind":"obligation","title":"Regulation (EU) 2023/1230, Annex III point 1.2.2: operator can verify that nobody is in the danger zones, or start is prevented while someone is there (applies from 20 January 2027)","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-f1cf743e40b136bc2d0e9af5","quote":"De bediener moet zich er vanaf iedere bedieningspost van kunnen vergewissen dat er zich geen personen in de gevarenzones bevinden of het bedieningssysteem moet zodanig zijn ontworpen en uitgevoerd dat het inschakelen van de machine wordt verhinderd zolang er zich iemand in de gevarenzone bevindt."},{"id":"e2","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-f1cf743e40b136bc2d0e9af5","quote":"Wanneer geen van deze mogelijkheden kan worden toegepast, moet vóór het inschakelen van de machine of het verwante product een geluids- en/of lichtsignaal worden gegeven. Blootgestelde personen moeten voldoende tijd hebben om de gevarenzone te verlaten of het inschakelen van de machine te verhinderen."},{"id":"e3","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-20dcd5e1902bd61cb845a859","quote":"De zesde alinea van punt 1.2.2, betreffende geluids- en/of lichtsignalen, is uitsluitend van toepassing als achteruit wordt gereden."},{"id":"e4","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-e0997c81a3bb7aaf14b72f41","quote":"Machines en verwante producten waaraan risico’s in verband met de mobiliteit verbonden zijn, moeten aan alle in dit hoofdstuk opgenomen essentiële veiligheids- en gezondheidseisen voldoen (zie Algemene beginselen, punt 4)."},{"id":"e5","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-881ea47ad6e5f0df438c12d7","quote":"De verplichtingen die zijn vervat in de essentiële veiligheids- en gezondheidseisen zijn alleen van toepassing indien het gevaar in kwestie bij de betrokken machine of het betrokken verwante product aanwezig is wanneer die machine of dat product op de door de fabrikant bedoelde wijze, dan wel in voorzienbare abnormale omstandigheden wordt gebruikt."},{"id":"e6","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-881ea47ad6e5f0df438c12d7","quote":"De in deze bijlage vermelde essentiële veiligheids- en gezondheidseisen zijn dwingend; gezien de stand van de techniek is het evenwel mogelijk dat de daarin gestelde doelen niet kunnen worden bereikt. In dat geval moeten die doelstellingen bij het ontwerp en de bouw van de machine of het verwante product zoveel mogelijk worden nagestreefd."},{"id":"e7","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a06daab11490f2b92f419673","quote":"Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ .\nDe volgende artikelen zijn evenwel van toepassing met ingang van de volgende data:\na)\nde artikelen 26 tot en met 42 met ingang van ►C1 20 januari 2024 ◄ ;"},{"id":"e8","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-134b4650c569fd5d76d35979","quote":"Rectificatie, PB L 169, 4.7.2023, blz. 35 ((EU) 2023/1230)"},{"id":"e9","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-26ead602469a1923ba8f064a","quote":"Richtlijn 2006/42/EG wordt met ingang van ►C1 20 januari 2027 ◄ ingetrokken."},{"id":"e10","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-bd60525390b43d8906f5cfe8","quote":"De lidstaten belemmeren niet dat producten die vóór ►C1 20 januari 2027 ◄ overeenkomstig Richtlijn 2006/42/EG in de handel zijn gebracht, op de markt worden aangeboden."},{"id":"e11","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-675aef8eeba53e2d08597e00","quote":"artikel 50, lid 1, met ingang van ►C1 20 oktober 2026 ◄ ;"},{"id":"e12","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-8dbdb43dfa2c698735a02715","quote":"artikel 6, lid 7, en de artikelen 48 en 52 met ingang van ►C1 19 juli 2023 ◄ ;"},{"id":"e13","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-fb3129196997b68653a6d98c","quote":"artikel 6, leden 2 tot en met 6, lid 8 en lid 11, artikel 47 en artikel 53, lid 3, met ingang van ►C1 20 juli 2024 ◄ ."}],"actor":{"text":"Manufacturer of machinery or related product within the scope of the cited provision","evidenceIds":["e1"]},"action":{"text":"Design the machinery so that the operator can make sure from each control position that no one is in the danger zones, or design and construct the control system so that starting is prevented while someone is in the danger zone.","evidenceIds":["e1"]},"conditions":[{"text":"Applies only where the hazard concerned is present when the machinery or related product is used as intended by the manufacturer or in foreseeable abnormal circumstances (Annex III Part B point 2).","evidenceIds":["e5"]}],"exceptions":[{"text":"Where neither possibility can be applied, an acoustic and/or visual warning signal must instead be given before the machinery starts, with enough time for exposed persons to leave the danger zone or prevent the start (Annex III point 1.2.2, sixth paragraph); that fallback is stated as its own duty in lk-11630e36-bba3-4346-8dbc-c8a121a3b157. For machinery presenting hazards due to mobility, point 3.3.1 applies that sixth paragraph only when reversing.","evidenceIds":["e2","e3","e4"]},{"text":"Where the state of the art does not allow the objective to be met, it must be pursued as far as possible in the design and construction of the machinery or related product (Annex III Part B point 3).","evidenceIds":["e6"]}],"timing":[{"text":"Not yet applicable: applies from 20 January 2027 (Regulation (EU) 2023/1230, Article 54; date as corrected by corrigendum C1). Directive 2006/42/EC is repealed from that same day (Article 51(2)).","evidenceIds":["e7","e8","e9"]},{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with Directive 2006/42/EC before 20 January 2027 (Article 52(1)).","evidenceIds":["e10"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","General application of Regulation (EU) 2023/1230 is 20 January 2027, subject to exceptions and transitional provisions. Manufacturer duties are not automatically site employer duties. No executable rule.","LR5 improvement 2026-12-26: the warning-signal fallback is linked to lk-11630e36-bba3-4346-8dbc-c8a121a3b157, which states it as a duty; the limit of Annex III point 3.3.1 (the sixth paragraph of point 1.2.2 applies to machinery presenting mobility hazards only when reversing) is added. Point 3.3.1 does not limit the main rule of this record."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-01-20","evidenceIds":["e7","e11","e12","e13","e8"],"note":"Regulation (EU) 2023/1230 applies from 20 January 2027 (Article 54, second paragraph; date as corrected by corrigendum C1). The rule in this record (Annex III point 1.2.2, fifth paragraph) is not among the provisions that Article 54 lets apply earlier. The archived consolidation of 27 July 2026 shows the quoted rule as original text, not as a later amendment. Future rule: not yet applicable on 26 December 2026."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-52d7f63b-13ac-49e2-b1e4-8cf053a90002

- inputSha256: `0c4064d0ee6e90bd7aa7cfc4b2aed10165185cf40f65c9af36261e36633caddb`
- dependencyDigests: `{}`
- passages: eu-tachograph-regulation-165-2014/p-a6c4230d14cc18760e6902c7 (context), eu-tachograph-regulation-165-2014/p-da71c7dfde916c5deccfc776 (cited), eu-tachograph-regulation-165-2014/p-405db8705bb88fbe72bb0fce (context), eu-tachograph-regulation-165-2014/p-ead12ac5d76b15863689d31b (context), eu-tachograph-regulation-165-2014/p-667c3011a2b3a46e4605904e (cited), eu-tachograph-regulation-165-2014/p-6aabadef603f58ecdcb8b14c (context), eu-driving-times-regulation-561-2006/p-f9c0a2e986dd59ee5e9ad13e (context), eu-driving-times-regulation-561-2006/p-6569e28506651d81ff2aa429 (cited), eu-driving-times-regulation-561-2006/p-37b581470751bfb978f8e885 (context), eu-driving-times-regulation-561-2006/p-1e91e318ee20845929306966 (cited), eu-driving-times-regulation-561-2006/p-5498413ebd51948f8f2f01d5 (cited), eu-driving-times-regulation-561-2006/p-0277e409b9884fc3025b2cd5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-52d7f63b-13ac-49e2-b1e4-8cf053a90002","kind":"amendment","title":"Historical wording, replaced since by Regulation (EU) 2020/1054: from 2 March 2015 Article 3(a bis) of Regulation 561/2006, inserted by Article 45 of Regulation 165/2014, exempted vehicles up to 7.5 tonnes carrying the driver's own materials, equipment or machinery within 100 km; the present wording also requires that the transport is not for third parties","jurisdiction":"EU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-da71c7dfde916c5deccfc776","quote":"voertuigen of combinaties van voertuigen met een toegestane maximummassa van niet meer dan 7,5 ton die gebruikt worden voor het vervoer van materiaal, uitrusting of machines die de bestuurder nodig heeft voor de uitoefening van zijn beroep en die enkel binnen een straal van 100 km rond de vestigingsplaats van de onderneming worden gebruikt en op voorwaarde dat het besturen van het voertuig niet de hoofdactiviteit van de bestuurder is."},{"id":"e2","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-667c3011a2b3a46e4605904e","quote":"De artikelen 24, 34 en 45 zijn van toepassing met ingang van 2 maart 2015."},{"id":"e3","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-6569e28506651d81ff2aa429","quote":"voor het leveren van goederen die op ambachtelijke wijze zijn vervaardigd,"},{"id":"e4","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-6569e28506651d81ff2aa429","quote":"▼M3\na bis)\nvoertuigen of een samenstel van voertuigen met een toegestane maximummassa van niet meer dan 7,5 ton die gebruikt worden voor:"},{"id":"e5","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-6569e28506651d81ff2aa429","quote":"en die enkel binnen een straal van 100 km rond de vestigingsplaats van de onderneming worden geleverd en op voorwaarde dat het besturen van het voertuig niet de hoofdactiviteit van de bestuurder is en waarbij het vervoer niet voor rekening van derden gebeurt;"},{"id":"e6","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-5498413ebd51948f8f2f01d5","quote":"►M3\nVERORDENING (EU) 2020/1054 VAN HET EUROPEES PARLEMENT EN DE RAAD van 15 juli 2020\nL 249\n1\n31.7.2020"},{"id":"e7","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-1e91e318ee20845929306966","quote":"02006R0561 — NL — 31.12.2024 — 005.001"},{"id":"e8","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-da71c7dfde916c5deccfc776","quote":"In artikel 3 wordt het volgende punt ingevoegd na punt a):"}],"actor":{"text":"EU legislature","evidenceIds":["e1"]},"action":{"text":"Article 45 of Regulation (EU) No 165/2014 inserted Article 3(a bis) in Regulation (EC) No 561/2006 from 2 March 2015. In that past wording, the Regulation did not apply to vehicles or combinations of not more than 7.5 tonnes used to carry materials, equipment or machinery that the driver needed for their work, only within a radius of 100 km from the base of the undertaking, if driving was not the driver's main activity. This wording has been replaced; do not use it for transport today.","evidenceIds":["e1","e2","e4","e6","e8"]},"timing":[{"text":"Article 45 of Regulation 165/2014, which inserted point (a bis), applies from 2 March 2015 (Article 48, second paragraph), one year before the rest of Regulation 165/2014 (2 March 2016).","evidenceIds":["e2"]},{"text":"The consolidation of 31 December 2024 shows point (a bis) as text of Regulation (EU) 2020/1054 (marker M3), published on 31 July 2020. The present wording adds the delivery of goods produced on a craft basis and requires that the transport is not for third parties. The day on which the 2014 wording ended is UNKNOWN here, because the start clause of Regulation 2020/1054 is not archived.","evidenceIds":["e3","e4","e5","e6","e7"]}],"limitations":["The present wording of Article 3(a bis) is in lk-f5c2a876-a39d-4c72-9b56-8e21d4f9a008. Use that record for transport today.","Read in the archived Dutch consolidations of 31 December 2024 of both regulations, which are not the authentic text. Later amendments are not archived and were not read. The English wording is a translation.","Article 45 also changed Article 13(1) of Regulation 561/2006; that is in lk-52d7f63b-13ac-49e2-b1e4-8cf053a90003.","Research proposition, not validated. Empty arrays do not establish absence of other conditions or exceptions.","LR7 improvement 2026-12-26: marked as replaced wording in the title and action, with the condition that was added later; dated."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2015-03-02","evidenceIds":["e2"],"note":"Art. 48 of Regulation (EU) No 165/2014 makes Art. 45, which inserted the point, apply from 2 March 2015. The quoted insertion is original text (▼B)."},"applicationUntil":{"status":"UNKNOWN","evidenceIds":["e4","e6","e7"],"note":"Ended: replaced by Regulation (EU) 2020/1054, published on 31 July 2020, whose start clause is not archived. The new wording stands in the consolidation of 31 December 2024, so the 2014 wording ended by that day at the latest."},"verifiedOn":"2026-12-26"}}
```

## lk-52d7f63b-13ac-49e2-b1e4-8cf053a9000b

- inputSha256: `3298317c176d80bd5ef04a349fec1ce58153dcd74b06ad5634a92cd4f43b6a77`
- dependencyDigests: `{}`
- passages: eu-tachograph-regulation-165-2014/p-566c3ddd1951db5170d8a415 (context), eu-tachograph-regulation-165-2014/p-3d8d67315d948140dcccb9e4 (cited), eu-tachograph-regulation-165-2014/p-5969262064311f44eb63fdb0 (context), eu-tachograph-regulation-165-2014/p-bc3c3ecdbbd73986fa61c972 (context), eu-tachograph-regulation-165-2014/p-e96bd0cece09bd59ea0d9a0e (cited), eu-tachograph-regulation-165-2014/p-0d1c0a0b76202e357906dffe (cited), eu-tachograph-regulation-165-2014/p-ee7f2c6c4a41ff368f9c2f45 (context), eu-tachograph-regulation-165-2014/p-25f7eafceac9b6d7f8e22de2 (cited), eu-tachograph-regulation-165-2014/p-6eb37227a242840f9c76421a (context), eu-tachograph-regulation-165-2014/p-ead12ac5d76b15863689d31b (context), eu-tachograph-regulation-165-2014/p-667c3011a2b3a46e4605904e (cited), eu-tachograph-regulation-165-2014/p-6aabadef603f58ecdcb8b14c (context), eu-tachograph-regulation-165-2014/p-506532382832644847f0cab1 (context), eu-tachograph-regulation-165-2014/p-b980b2e0a5d6cbeb78ffe389 (cited), eu-tachograph-regulation-165-2014/p-a926786f8325bec131cafe8b (context), eu-driving-times-regulation-561-2006/p-e60dff5f537b72c9c446f65b (context), eu-driving-times-regulation-561-2006/p-aad2f7fedae942cb597b69da (cited), eu-driving-times-regulation-561-2006/p-f9c0a2e986dd59ee5e9ad13e (context), eu-driving-times-regulation-561-2006/p-6569e28506651d81ff2aa429 (cited), eu-driving-times-regulation-561-2006/p-37b581470751bfb978f8e885 (cited), eu-driving-times-regulation-561-2006/p-5037a783b310e8cc0e78f73a (context), tachograph-royal-decree-2016/p-9707d77d8f34b88c93edfeff (context), tachograph-royal-decree-2016/p-d0077e18884318120fe35c05 (cited), tachograph-royal-decree-2016/p-b005550f4c13ca90ae565374 (context), tachograph-royal-decree-2016/p-6316fc95ea0abb21d980d630 (context), tachograph-royal-decree-2016/p-75afb259de943532efa038d0 (cited), tachograph-royal-decree-2016/p-c229ad25139764327c724ff8 (cited), tachograph-royal-decree-2016/p-3d3da42ac9bc06e3f5ed5c40 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-52d7f63b-13ac-49e2-b1e4-8cf053a9000b","kind":"obligation","title":"Written justification of analogue tachograph seal breakage","jurisdiction":"EU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-3d8d67315d948140dcccb9e4","quote":"Iedere verbreking van deze zegels moet schriftelijk worden gemotiveerd; deze motivering dient ter beschikking van het bevoegde gezag te worden gehouden."},{"id":"e2","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-3d8d67315d948140dcccb9e4","quote":"de uiteinden van de verbinding tussen het eigenlijke controleapparaat en het voertuig;"},{"id":"e3","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-3d8d67315d948140dcccb9e4","quote":"de adapter zelf en de aansluiting ervan op het circuit;"},{"id":"e4","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-3d8d67315d948140dcccb9e4","quote":"de verbindingen van de adapter en het schakelorgaan met de overige delen van de installatie;"},{"id":"e5","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-3d8d67315d948140dcccb9e4","quote":"De onder b), c) en e) van de eerste alinea genoemde verzegelingen mogen worden verwijderd:"},{"id":"e6","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-3d8d67315d948140dcccb9e4","quote":"in noodgevallen;"},{"id":"e7","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-3d8d67315d948140dcccb9e4","quote":"voor het plaatsen, afstellen of repareren van een snelheidsbegrenzer of om het even welke andere tot de verkeersveiligheid bijdragende inrichting;"},{"id":"e8","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-3d8d67315d948140dcccb9e4","quote":"op voorwaarde dat het controleapparaat op betrouwbare en juiste wijze blijft functioneren en door een erkende installateur of werkplaats onmiddellijk na het plaatsen van de snelheidsbegrenzer dan wel om het even welke andere tot de verkeersveiligheid bijdragende inrichting of in andere gevallen binnen zeven dagen opnieuw wordt verzegeld."},{"id":"e9","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-e96bd0cece09bd59ea0d9a0e","quote":"voor herstel of wijziging van het voertuig waardoor de verzegeling wordt aangetast. In dergelijke gevallen wordt in het voertuig een verklaring bewaard met vermelding van de datum en het tijdstip waarop de verzegeling is verbroken en van de redenen voor de verwijdering van de verzegeling. De Commissie ontwikkelt via uitvoeringshandelingen een standaardformulier voor een dergelijke verklaring."},{"id":"e10","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-e96bd0cece09bd59ea0d9a0e","quote":"De verwijderde of verbroken verzegelingen worden door een erkende installateur of werkplaats zonder onnodige vertraging en binnen zeven dagen vanaf de verwijdering of verbreking ervan, vervangen."},{"id":"e11","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-0d1c0a0b76202e357906dffe","quote":"Voordat de verzegelingen worden vervangen, wordt de tachograaf door een erkende werkplaats gecontroleerd en geijkt, behalve wanneer een verzegeling voor controledoeleinden is verwijderd of verbroken en door een controlerend ambtenaar is vervangen."},{"id":"e12","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-25f7eafceac9b6d7f8e22de2","quote":"02014R0165 — NL — 31.12.2024 — 003.001"},{"id":"e13","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-667c3011a2b3a46e4605904e","quote":"Zij is, onder voorbehoud van de in artikel 46 bedoelde overgangsmaatregelen, van toepassing met ingang van 2 maart 2016."},{"id":"e14","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-b980b2e0a5d6cbeb78ffe389","quote":"De tachografen worden geïnstalleerd en gebruikt in voertuigen, bestemd voor het vervoer van personen of goederen over de weg, die in een lidstaat zijn ingeschreven en waarop Verordening (EG) nr. 561/2006 van toepassing is."},{"id":"e15","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-aad2f7fedae942cb597b69da","quote":"van goederen waarbij de toegestane maximummassa van de voertuigen, dat van de aanhangwagens of opleggers inbegrepen, meer dan 3,5 ton bedraagt; of"},{"id":"e16","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-aad2f7fedae942cb597b69da","quote":"met ingang van 1 juli 2026, van goederen in het internationale vervoer of bij cabotage, waarbij de toegestane maximummassa van het voertuig, dat van aanhangwagens of opleggers inbegrepen, meer dan 2,5 ton bedraagt, of"},{"id":"e17","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-aad2f7fedae942cb597b69da","quote":"van personen door voertuigen die zijn gebouwd of permanent zijn toegerust om meer dan negen personen, de bestuurder daaronder begrepen, te kunnen vervoeren en die daartoe zijn bestemd."},{"id":"e18","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-aad2f7fedae942cb597b69da","quote":"uitsluitend binnen de Gemeenschap; of"},{"id":"e19","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-aad2f7fedae942cb597b69da","quote":"tussen de Gemeenschap, Zwitserland en de landen die partij zijn bij de Overeenkomst betreffende de Europese Economische Ruimte."},{"id":"e20","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-6569e28506651d81ff2aa429","quote":"Deze verordening is niet van toepassing op wegvervoer door:"},{"id":"e21","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-6569e28506651d81ff2aa429","quote":"voertuigen of een samenstel van voertuigen met een toegestane maximummassa van niet meer dan 7,5 ton die gebruikt worden voor:"},{"id":"e22","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-6569e28506651d81ff2aa429","quote":"het vervoer van materiaal, uitrusting of machines die de bestuurder nodig heeft voor de uitoefening van zijn beroep, of"},{"id":"e23","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-6569e28506651d81ff2aa429","quote":"voor het leveren van goederen die op ambachtelijke wijze zijn vervaardigd,"},{"id":"e24","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-6569e28506651d81ff2aa429","quote":"en die enkel binnen een straal van 100 km rond de vestigingsplaats van de onderneming worden geleverd en op voorwaarde dat het besturen van het voertuig niet de hoofdactiviteit van de bestuurder is en waarbij het vervoer niet voor rekening van derden gebeurt;"},{"id":"e25","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-37b581470751bfb978f8e885","quote":"voertuigen of een combinatie van voertuigen die worden gebruikt voor niet-commercieel goederenvervoer en waarvan de toegestane maximummassa niet meer dan 7,5 ton bedraagt;"},{"id":"e26","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-37b581470751bfb978f8e885","quote":"voertuigen met een toegestane maximummassa, dat van aanhangwagens of opleggers inbegrepen, van meer dan 2,5 ton maar niet meer dan 3,5 ton, die worden gebruikt voor het vervoer van goederen, indien het vervoer niet wordt verzorgd voor rekening van derden, maar voor rekening van de onderneming of de bestuurder, en het besturen van het voertuig niet de hoofdactiviteit is van de persoon die het voertuig bestuur;"},{"id":"e27","sourceId":"tachograph-royal-decree-2016","passageId":"p-d0077e18884318120fe35c05","quote":"Art. 3. De tachograaf moet niet geïnstalleerd zijn of moet, wanneer deze geïnstalleerd is, niet gebruikt worden in :\n- voertuigen die geen wegvervoer verrichten in de zin van artikel 2 van Verordening 561/2006;\n- voertuigen bedoeld in artikel 3 van Verordening 561/2006;\n- voertuigen bedoeld in artikel 40;\n- voertuigen bedoeld in artikel 2, lid 2 van de AETR."},{"id":"e28","sourceId":"tachograph-royal-decree-2016","passageId":"p-75afb259de943532efa038d0","quote":"f) voertuigen die worden gebruikt in verband met de rioleringsdienst, diensten ter bescherming tegen overstromingen, diensten met betrekking tot de water-, gas- of elektriciteitsvoorziening, het onderhoud van en het toezicht op wegen, de huis-aan-huisophaling en verwijdering van huishoudelijk afval, diensten van telegrafie en telefonie, radio- en televisie-uitzendingen, evenals voor de opsporing van zend- of ontvangstapparatuur voor radio en televisie;"},{"id":"e29","sourceId":"tachograph-royal-decree-2016","passageId":"p-75afb259de943532efa038d0","quote":"Art. 40.De artikelen 5 tot 9 van Verordening 561/2006 [1 en de artikelen 3 tot en met 6 van bijlage Road-1, deel B, afdeling 2 van de Handels- en Samenwerkingsovereenkomst tussen de Europese Unie en de Europese Gemeenschap voor Atoomenergie, enerzijds, en het Verenigd Koninkrijk van Groot-Brittannië en Noord-Ierland, anderzijds, gedaan te Brussel en Londen op 30 december 2020]1 zijn niet van toepassing op het vervoer dat wordt verricht met :"},{"id":"e30","sourceId":"tachograph-royal-decree-2016","passageId":"p-c229ad25139764327c724ff8","quote":"(2)<KB 2025-03-07/02, art. 1, 005; Inwerkingtreding : 19-03-2025>"},{"id":"e31","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-b980b2e0a5d6cbeb78ffe389","quote":"De lidstaten mogen de in artikel 13, leden 1 en 3, van Verordening (EG) nr. 561/2006 bedoelde voertuigen van de toepassing van deze verordening vrijstellen."},{"id":"e32","sourceId":"tachograph-royal-decree-2016","passageId":"p-75afb259de943532efa038d0","quote":"Deze vrijstelling geldt tot 31 augustus 2026."},{"id":"e33","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-e96bd0cece09bd59ea0d9a0e","quote":"Een verzegeling wordt alleen verwijderd of verbroken:"},{"id":"e34","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-e96bd0cece09bd59ea0d9a0e","quote":"door installateurs of werkplaatsen die door de bevoegde instanties, overeenkomstig artikel 24, zijn erkend voor herstelling, onderhoud of ijking van de tachograaf of door controleambtenaren die goed zijn opgeleid en, indien nodig, gemachtigd voor controledoeleinden;"},{"id":"e35","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-e96bd0cece09bd59ea0d9a0e","quote":"Wanneer de zegels voor controledoeleinden zijn verwijderd of verbroken, kunnen zij zonder onnodige vertraging worden vervangen door een controlerend ambtenaar die is uitgerust met verzegelingsapparatuur en een uniek speciaal merkteken."}],"actor":{"text":"Whoever removes or breaks a seal of Annex I, Part V, point 4(b), (c) or (e), on an analogue tachograph. The text names no person.","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"State the reasons for every breakage of these seals in writing and keep the statement available for the competent authority.","evidenceIds":["e1"]},"conditions":[{"text":"The seals are those on the ends of the connection between the tachograph and the vehicle, on the adapter and its connection to the circuit, and on the links of the adapter and the switch mechanism with the rest of the installation.","evidenceIds":["e2","e3","e4"]},{"text":"Annex I allows removal of these seals in an emergency, or to fit, adjust or repair a speed limiter or another device that contributes to road safety, provided that the tachograph goes on working reliably and correctly. The Annex does not say that these are the only cases; Art. 22(5) has its own list.","evidenceIds":["e5","e6","e7","e8","e33"]},{"text":"After a removal that Annex I allows, an approved fitter or workshop reseals immediately after fitting the speed limiter or other road-safety device, and in other cases within seven days.","evidenceIds":["e8"]},{"text":"Art. 22(5) of the Regulation, for tachograph seals in general: a seal is removed or broken only (1) by fitters or workshops approved for repair, maintenance or calibration of the tachograph, or by properly trained and, where needed, authorised control officers for control purposes; or (2) for repair or modification of the vehicle that affects the seal. In case (2) a statement with the date and time of the breakage and the reasons is kept in the vehicle.","evidenceIds":["e33","e34","e9"]},{"text":"Under Art. 22(5) an approved fitter or workshop replaces a removed or broken seal without undue delay and within seven days, and an approved workshop first checks and calibrates the tachograph. A seal removed or broken for control purposes may instead be replaced by an equipped control officer without undue delay; no prior check and calibration is then required.","evidenceIds":["e10","e11","e35"]},{"text":"Scope (Art. 3(1)): the vehicle is registered in a Member State, is intended for road transport of persons or goods, and Regulation (EC) No 561/2006 applies. That is the case (its Art. 2) for goods transport where the maximum permissible mass of the vehicles, including any trailer or semi-trailer, is more than 3.5 tonnes; from 1 July 2026 also for goods in international transport or cabotage above 2.5 tonnes; and for passenger transport by vehicles built or permanently fitted to carry more than nine persons including the driver, and intended for that. The transport takes place only within the EU, or between the EU, Switzerland and the EEA countries.","evidenceIds":["e14","e15","e16","e17","e18","e19"]}],"exceptions":[{"text":"Regulation (EC) No 561/2006, and so the scope of Art. 3(1), does not cover the transport listed in its Art. 3. Examples: point (aa), vehicles or combinations of not more than 7.5 tonnes used to carry materials, equipment or machinery that the driver needs for their work, or to deliver goods produced on a craft basis, only within a radius of 100 km from the base of the undertaking, if driving is not the driver's main activity and the transport is not for third parties; point (h), non-commercial goods transport with vehicles or combinations of not more than 7.5 tonnes; point (ha), own-account goods transport above 2.5 but not above 3.5 tonnes, trailers included, if driving is not the main activity of the person who drives. The other points are not restated.","evidenceIds":["e20","e21","e22","e23","e24","e25","e26","e14"]},{"text":"Belgium (Royal Decree of 17 October 2016, Art. 3): a tachograph need not be installed or, if installed, need not be used in vehicles that do no road transport within Art. 2 of Regulation 561/2006, in vehicles of its Art. 3, in vehicles listed in Art. 40 of the decree, and in vehicles of Art. 2(2) of the AETR. Art. 40 has its own limits per point; point (f), for example, covers vehicles used for sewerage, flood protection, water, gas or electricity services and road maintenance and inspection. Point (o) applied only until 31 August 2026.","evidenceIds":["e27","e31","e29","e28","e32"]}],"timing":[{"text":"Resealing: under Annex I immediately, or within seven days, as stated in the conditions; under Art. 22(5) without undue delay and within seven days of the removal or breakage.","evidenceIds":["e8","e10"]}],"limitations":["Read in the archived Dutch consolidation of Regulation (EU) No 165/2014 of 31 December 2024, which is not the authentic text; later amendments are not archived and were not read. The English wording is a translation.","Annex I concerns analogue tachographs. How the cases and periods of Annex I and of Art. 22(5) fit together is not stated in the text; for example, Art. 22(5) does not name an emergency. The standard form for the statement of Art. 22(5) is not archived.","Uncertain: the texts do not say whether the seal rules apply to an analogue tachograph that is installed in an exempt vehicle but need not be used. Art. 3 of the Belgian decree speaks only of installation and use.","Art. 3(4) of the Regulation requires a smart tachograph in place of an analogue one in vehicles used in a Member State other than the one of registration, from a date that the archived text does not give as a calendar date; not stated further here.","The archived list of Art. 40 of the Belgian decree has no point for vehicles that carry construction machinery or deliver ready-mixed concrete, although Art. 13(1)(q) and (r) of Regulation (EC) No 561/2006 let a Member State add them; see lk-4f28e9a1-73d2-48b6-9fa1-fc7ab2e10004 for construction machinery. The decree was read in the archived text, updated to 19 March 2025.","Transport partly outside the EU, Switzerland and the EEA can fall under the AETR instead, and goods journeys between the EU and the United Kingdom under Annex 31 of the EU-UK Trade and Cooperation Agreement; see lk-d1b3c72e-e17b-4a6c-9d32-f8b2a1c90003 and lk-776769e8-ddec-4564-8eed-fd960f1ef36c. Their tachograph rules are not stated here.","Research proposition, not validated. Empty arrays do not establish absence of other conditions or exceptions.","LR7 improvement 2026-12-26: permitted cases, resealing periods, Art. 22(5), scope and exemptions added; dated."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-07-01","evidenceIds":["e16","e12","e13","e30"],"note":"Latest start among the parts of the record: Art. 2(1)(aa) of Regulation (EC) No 561/2006, which defines the scope, adds goods vehicles above 2.5 tonnes in international transport or cabotage from 1 July 2026. For the other transport the rules applied earlier: the duty to give written reasons (Annex I) is original text and applied from 2 March 2016 (Art. 48). The replacement and calibration rules of Art. 22(5) are marked as text of Regulation (EU) 2020/1054, whose start clause is not archived; they applied at the latest on 31 December 2024, the date of the consolidation. Art. 40 of the Belgian decree was last amended from 19 March 2025."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived text shows no end date; changes after the consolidation of 31 December 2024 not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-52d7f63b-13ac-49e2-b1e4-8cf053a9000d

- inputSha256: `3e2b7e669e95ad0c9e5a50905a9d101710da656eccad046d94a2b04e8d6054d3`
- dependencyDigests: `{}`
- passages: eu-tachograph-regulation-165-2014/p-5969262064311f44eb63fdb0 (cited), eu-tachograph-regulation-165-2014/p-3fea6d344a7b6b25847aa1f6 (cited), eu-tachograph-regulation-165-2014/p-eb6124a18e25189f0849321a (context), tachograph-royal-decree-2016/p-0bf7275bd85a717ca26b12ab (context), tachograph-royal-decree-2016/p-a1c2915dedc51478770a7482 (cited), tachograph-royal-decree-2016/p-8214c45d4c3c50dd5cddc3aa (context), eu-tachograph-regulation-165-2014/p-3d8d67315d948140dcccb9e4 (context), eu-tachograph-regulation-165-2014/p-0d1c0a0b76202e357906dffe (context), eu-tachograph-regulation-165-2014/p-ee7f2c6c4a41ff368f9c2f45 (cited), eu-tachograph-regulation-165-2014/p-4b98d25b4a6a092ebf6d8ce8 (context), tachograph-royal-decree-2016/p-64735617c1edbc874a04bc0b (context), tachograph-royal-decree-2016/p-ba357a391e519886a851a695 (cited), tachograph-royal-decree-2016/p-bbac625ca0ac1e0cdd6c0a5d (context), tachograph-royal-decree-2016/p-3b68d62c5b7367d0dc4ddbc6 (context), tachograph-royal-decree-2016/p-89ae1917e284d286842f1ca1 (cited), tachograph-royal-decree-2016/p-b197c262e73e54f83239b17a (context), eu-tachograph-regulation-165-2014/p-ead12ac5d76b15863689d31b (context), eu-tachograph-regulation-165-2014/p-667c3011a2b3a46e4605904e (cited), eu-tachograph-regulation-165-2014/p-6aabadef603f58ecdcb8b14c (context), eu-tachograph-regulation-165-2014/p-506532382832644847f0cab1 (context), eu-tachograph-regulation-165-2014/p-b980b2e0a5d6cbeb78ffe389 (cited), eu-tachograph-regulation-165-2014/p-a926786f8325bec131cafe8b (context), eu-driving-times-regulation-561-2006/p-e60dff5f537b72c9c446f65b (context), eu-driving-times-regulation-561-2006/p-aad2f7fedae942cb597b69da (cited), eu-driving-times-regulation-561-2006/p-f9c0a2e986dd59ee5e9ad13e (context), eu-driving-times-regulation-561-2006/p-6569e28506651d81ff2aa429 (cited), eu-driving-times-regulation-561-2006/p-37b581470751bfb978f8e885 (cited), eu-driving-times-regulation-561-2006/p-5037a783b310e8cc0e78f73a (context), tachograph-royal-decree-2016/p-9707d77d8f34b88c93edfeff (context), tachograph-royal-decree-2016/p-d0077e18884318120fe35c05 (cited), tachograph-royal-decree-2016/p-b005550f4c13ca90ae565374 (context), tachograph-royal-decree-2016/p-6316fc95ea0abb21d980d630 (context), tachograph-royal-decree-2016/p-75afb259de943532efa038d0 (cited), tachograph-royal-decree-2016/p-c229ad25139764327c724ff8 (cited), tachograph-royal-decree-2016/p-3d3da42ac9bc06e3f5ed5c40 (context), tachograph-royal-decree-2016/p-8c2f2ec0453cdcfc0da35419 (context), tachograph-royal-decree-2016/p-e83ec270e8af19cb0402204d (cited), tachograph-royal-decree-2016/p-7f65171b524bd638a3a077bf (context)

```json
{"schemaVersion":"1.2.0","id":"lk-52d7f63b-13ac-49e2-b1e4-8cf053a9000d","kind":"deadline","title":"Analogue tachograph: in-use accuracy check at least every six years; in Belgium inspection with calibration at least every two years","jurisdiction":"EU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-3fea6d344a7b6b25847aa1f6","quote":"b) Een controle op de naleving van de voorschriften van deel III, onder f), punt 3, betreffende de maximaal toelaatbare fouten in gebruik moet ten minste eens in de zes jaar worden uitgevoerd; iedere lidstaat kan echter voor de op zijn grondgebied ingeschreven voertuigen een kortere controle termijn voorschrijven. Bij deze controle moet het installatieplaatje worden vervangen."},{"id":"e2","sourceId":"tachograph-royal-decree-2016","passageId":"p-a1c2915dedc51478770a7482","quote":"Art. 27. De voertuigen, onderworpen aan het in artikel 2 van Verordening 561/2006 bedoelde toepassingsgebied, ondergaan minstens om de twee jaar een inspectie van de tachograaf en van zijn installatie in haar geheel, overeenkomstig artikel 23 van Verordening 165/2014. Deze inspectie gebeurt met inbegrip van een ijking. Bij deze inspectie moet de installateur het installatieplaatje vernieuwen."},{"id":"e3","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-5969262064311f44eb63fdb0","quote":"De lidstaten wijzen de autoriteiten aan die de ijkingen en controles moeten verrichten."},{"id":"e4","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-ee7f2c6c4a41ff368f9c2f45","quote":"Tachografen worden regelmatig door een erkende werkplaats geïnspecteerd. Ten minste om de twee jaar wordt een routine-inspectie uitgevoerd."},{"id":"e5","sourceId":"tachograph-royal-decree-2016","passageId":"p-ba357a391e519886a851a695","quote":"Art. 52. Dit besluit treedt in werking de dag waarop het in het Belgisch Staatsblad wordt bekendgemaakt."},{"id":"e6","sourceId":"tachograph-royal-decree-2016","passageId":"p-89ae1917e284d286842f1ca1","quote":"Inwerkingtreding : 24 oktober 2016"},{"id":"e7","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-667c3011a2b3a46e4605904e","quote":"Zij is, onder voorbehoud van de in artikel 46 bedoelde overgangsmaatregelen, van toepassing met ingang van 2 maart 2016."},{"id":"e8","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-b980b2e0a5d6cbeb78ffe389","quote":"De tachografen worden geïnstalleerd en gebruikt in voertuigen, bestemd voor het vervoer van personen of goederen over de weg, die in een lidstaat zijn ingeschreven en waarop Verordening (EG) nr. 561/2006 van toepassing is."},{"id":"e9","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-aad2f7fedae942cb597b69da","quote":"van goederen waarbij de toegestane maximummassa van de voertuigen, dat van de aanhangwagens of opleggers inbegrepen, meer dan 3,5 ton bedraagt; of"},{"id":"e10","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-aad2f7fedae942cb597b69da","quote":"met ingang van 1 juli 2026, van goederen in het internationale vervoer of bij cabotage, waarbij de toegestane maximummassa van het voertuig, dat van aanhangwagens of opleggers inbegrepen, meer dan 2,5 ton bedraagt, of"},{"id":"e11","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-aad2f7fedae942cb597b69da","quote":"van personen door voertuigen die zijn gebouwd of permanent zijn toegerust om meer dan negen personen, de bestuurder daaronder begrepen, te kunnen vervoeren en die daartoe zijn bestemd."},{"id":"e12","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-aad2f7fedae942cb597b69da","quote":"uitsluitend binnen de Gemeenschap; of"},{"id":"e13","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-aad2f7fedae942cb597b69da","quote":"tussen de Gemeenschap, Zwitserland en de landen die partij zijn bij de Overeenkomst betreffende de Europese Economische Ruimte."},{"id":"e14","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-6569e28506651d81ff2aa429","quote":"Deze verordening is niet van toepassing op wegvervoer door:"},{"id":"e15","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-6569e28506651d81ff2aa429","quote":"voertuigen of een samenstel van voertuigen met een toegestane maximummassa van niet meer dan 7,5 ton die gebruikt worden voor:"},{"id":"e16","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-6569e28506651d81ff2aa429","quote":"het vervoer van materiaal, uitrusting of machines die de bestuurder nodig heeft voor de uitoefening van zijn beroep, of"},{"id":"e17","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-6569e28506651d81ff2aa429","quote":"voor het leveren van goederen die op ambachtelijke wijze zijn vervaardigd,"},{"id":"e18","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-6569e28506651d81ff2aa429","quote":"en die enkel binnen een straal van 100 km rond de vestigingsplaats van de onderneming worden geleverd en op voorwaarde dat het besturen van het voertuig niet de hoofdactiviteit van de bestuurder is en waarbij het vervoer niet voor rekening van derden gebeurt;"},{"id":"e19","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-37b581470751bfb978f8e885","quote":"voertuigen of een combinatie van voertuigen die worden gebruikt voor niet-commercieel goederenvervoer en waarvan de toegestane maximummassa niet meer dan 7,5 ton bedraagt;"},{"id":"e20","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-37b581470751bfb978f8e885","quote":"voertuigen met een toegestane maximummassa, dat van aanhangwagens of opleggers inbegrepen, van meer dan 2,5 ton maar niet meer dan 3,5 ton, die worden gebruikt voor het vervoer van goederen, indien het vervoer niet wordt verzorgd voor rekening van derden, maar voor rekening van de onderneming of de bestuurder, en het besturen van het voertuig niet de hoofdactiviteit is van de persoon die het voertuig bestuur;"},{"id":"e21","sourceId":"tachograph-royal-decree-2016","passageId":"p-d0077e18884318120fe35c05","quote":"Art. 3. De tachograaf moet niet geïnstalleerd zijn of moet, wanneer deze geïnstalleerd is, niet gebruikt worden in :\n- voertuigen die geen wegvervoer verrichten in de zin van artikel 2 van Verordening 561/2006;\n- voertuigen bedoeld in artikel 3 van Verordening 561/2006;\n- voertuigen bedoeld in artikel 40;\n- voertuigen bedoeld in artikel 2, lid 2 van de AETR."},{"id":"e22","sourceId":"tachograph-royal-decree-2016","passageId":"p-75afb259de943532efa038d0","quote":"f) voertuigen die worden gebruikt in verband met de rioleringsdienst, diensten ter bescherming tegen overstromingen, diensten met betrekking tot de water-, gas- of elektriciteitsvoorziening, het onderhoud van en het toezicht op wegen, de huis-aan-huisophaling en verwijdering van huishoudelijk afval, diensten van telegrafie en telefonie, radio- en televisie-uitzendingen, evenals voor de opsporing van zend- of ontvangstapparatuur voor radio en televisie;"},{"id":"e23","sourceId":"tachograph-royal-decree-2016","passageId":"p-75afb259de943532efa038d0","quote":"Art. 40.De artikelen 5 tot 9 van Verordening 561/2006 [1 en de artikelen 3 tot en met 6 van bijlage Road-1, deel B, afdeling 2 van de Handels- en Samenwerkingsovereenkomst tussen de Europese Unie en de Europese Gemeenschap voor Atoomenergie, enerzijds, en het Verenigd Koninkrijk van Groot-Brittannië en Noord-Ierland, anderzijds, gedaan te Brussel en Londen op 30 december 2020]1 zijn niet van toepassing op het vervoer dat wordt verricht met :"},{"id":"e24","sourceId":"tachograph-royal-decree-2016","passageId":"p-c229ad25139764327c724ff8","quote":"(2)<KB 2025-03-07/02, art. 1, 005; Inwerkingtreding : 19-03-2025>"},{"id":"e25","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-b980b2e0a5d6cbeb78ffe389","quote":"De lidstaten mogen de in artikel 13, leden 1 en 3, van Verordening (EG) nr. 561/2006 bedoelde voertuigen van de toepassing van deze verordening vrijstellen."},{"id":"e26","sourceId":"tachograph-royal-decree-2016","passageId":"p-75afb259de943532efa038d0","quote":"Deze vrijstelling geldt tot 31 augustus 2026."},{"id":"e27","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-5969262064311f44eb63fdb0","quote":"a) Periodieke controles van de in de voertuigen geïnstalleerde apparaten dienen minstens om de twee jaar te geschieden en kunnen onder andere worden uitgevoerd in het kader van de technische inspecties van auto’s."},{"id":"e28","sourceId":"tachograph-royal-decree-2016","passageId":"p-a1c2915dedc51478770a7482","quote":"De in het eerste lid bedoelde inspectie vindt eveneens plaats :\n- bij het in verkeer brengen of bij het opnieuw in verkeer brengen van het voertuig;\n- na elke herstelling, na elke wijziging van de karakteristieke coëfficiënt van het voertuig of van de effectieve bandenomtrek of wanneer het UTC uurwerk een afwijking vertoont van meer dan twintig minuten;\n- telkens wanneer een in artikel 47, § 1, bedoelde controleambtenaar het eist. Wanneer de tachograaf conform bevonden wordt met de bepalingen van de Verordening 165/2014, zijn de inspectiekosten ten laste van de Staat."},{"id":"e29","sourceId":"tachograph-royal-decree-2016","passageId":"p-e83ec270e8af19cb0402204d","quote":"Art. 6. De natuurlijke personen of rechtspersonen die de installatie, de controle van de meetnauwkeurigheid of de herstelling van tachografen in hun lokalen uitvoeren, worden erkend als installateur, wat de installatie en de controle van de meetnauwkeurigheid van deze apparaten betreft en als hersteller, wat hun herstelling betreft."}],"actor":{"text":"The authorities that the Member States designate for calibrations and checks of analogue tachographs (Annex I); an approved workshop for the routine inspections (Art. 23(1)). In Belgium a person or company that checks the measuring accuracy of tachographs in its own premises is approved as a fitter (installateur), and the fitter renews the plate at the two-year inspection. The quoted texts do not say who must present the vehicle.","evidenceIds":["e3","e4","e2","e29"]},"action":{"text":"Check at least once every six years that the errors of the analogue tachograph in use stay within the maximum permitted limits, and replace the installation plate at that check. In Belgium vehicles within the scope of Art. 2 of Regulation (EC) No 561/2006 undergo an inspection that includes a calibration, with renewal of the plate, at least every two years. For exempt vehicles see the exceptions.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Scope (Art. 3(1)): the vehicle is registered in a Member State, is intended for road transport of persons or goods, and Regulation (EC) No 561/2006 applies. That is the case (its Art. 2) for goods transport where the maximum permissible mass of the vehicles, including any trailer or semi-trailer, is more than 3.5 tonnes; from 1 July 2026 also for goods in international transport or cabotage above 2.5 tonnes; and for passenger transport by vehicles built or permanently fitted to carry more than nine persons including the driver, and intended for that. The transport takes place only within the EU, or between the EU, Switzerland and the EEA countries.","evidenceIds":["e8","e9","e10","e11","e12","e13"]},{"text":"Besides the six-year check, tachographs are inspected regularly by an approved workshop, with a routine inspection at least every two years (Art. 23(1)). Annex I also requires a periodic check at least every two years of analogue tachographs installed in vehicles, and says that it can be part of the technical inspection of the vehicle.","evidenceIds":["e4","e27"]},{"text":"Belgium (Art. 27, second paragraph): the inspection also takes place when the vehicle is put into service or back into service; after every repair, after every change of the characteristic coefficient of the vehicle or of the effective tyre circumference, or when the UTC clock is more than twenty minutes off; and whenever a control officer of Art. 47, § 1 demands it. The State pays the inspection costs when the tachograph is found to comply with Regulation (EU) No 165/2014; the decree says this in the item on inspection at an officer's demand.","evidenceIds":["e28"]}],"exceptions":[{"text":"A Member State may prescribe a shorter interval for vehicles registered on its territory.","evidenceIds":["e1"]},{"text":"Belgium (Royal Decree of 17 October 2016, Art. 27) has the shorter interval: vehicles within the scope of Art. 2 of Regulation (EC) No 561/2006 undergo an inspection of the tachograph and its whole installation at least every two years, including a calibration, and the fitter renews the plate each time. The decree does not mention the six-year check by name; that the two-year calibration takes its place is a reading.","evidenceIds":["e2"]},{"text":"Regulation (EC) No 561/2006, and so the scope of Art. 3(1), does not cover the transport listed in its Art. 3. Examples: point (aa), vehicles or combinations of not more than 7.5 tonnes used to carry materials, equipment or machinery that the driver needs for their work, or to deliver goods produced on a craft basis, only within a radius of 100 km from the base of the undertaking, if driving is not the driver's main activity and the transport is not for third parties; point (h), non-commercial goods transport with vehicles or combinations of not more than 7.5 tonnes; point (ha), own-account goods transport above 2.5 but not above 3.5 tonnes, trailers included, if driving is not the main activity of the person who drives. The other points are not restated.","evidenceIds":["e14","e15","e16","e17","e18","e19","e20","e8"]},{"text":"Belgium (Royal Decree of 17 October 2016, Art. 3): a tachograph need not be installed or, if installed, need not be used in vehicles that do no road transport within Art. 2 of Regulation 561/2006, in vehicles of its Art. 3, in vehicles listed in Art. 40 of the decree, and in vehicles of Art. 2(2) of the AETR. Art. 40 has its own limits per point; point (f), for example, covers vehicles used for sewerage, flood protection, water, gas or electricity services and road maintenance and inspection. Point (o) applied only until 31 August 2026.","evidenceIds":["e21","e25","e23","e22","e26"]},{"text":"What this means for the Belgian inspection is partly uncertain. Art. 27 refers only to the scope of Art. 2 of Regulation 561/2006 and does not mention its Art. 3 or Art. 40 of the decree. A vehicle that is exempt and has no tachograph has nothing to be inspected. Whether an exempt vehicle with an installed but unused tachograph still needs the two-year inspection is not stated.","evidenceIds":["e2","e21"]}],"timing":[{"text":"Annex I: accuracy check at least once every six years, periodic check at least every two years. Belgium: at least every two years, with calibration, and also on the occasions stated in the conditions.","evidenceIds":["e1","e2","e27","e28"]}],"limitations":["Read in the archived Dutch consolidation of Regulation (EU) No 165/2014 of 31 December 2024, which is not the authentic text; later amendments are not archived and were not read. The English wording is a translation.","The six-year check of Annex I, Part VI, point 3(b) concerns analogue tachographs only; Art. 23 of the Regulation and Art. 27 of the Belgian decree do not limit their inspections to analogue tachographs. The decree was read in the archived text, updated to 19 March 2025.","Art. 3(4) of the Regulation requires a smart tachograph in place of an analogue one in vehicles used in a Member State other than the one of registration, from a date that the archived text does not give as a calendar date; not stated further here.","The archived list of Art. 40 of the Belgian decree has no point for vehicles that carry construction machinery or deliver ready-mixed concrete, although Art. 13(1)(q) and (r) of Regulation (EC) No 561/2006 let a Member State add them; see lk-4f28e9a1-73d2-48b6-9fa1-fc7ab2e10004 for construction machinery.","Transport partly outside the EU, Switzerland and the EEA can fall under the AETR instead, and goods journeys between the EU and the United Kingdom under Annex 31 of the EU-UK Trade and Cooperation Agreement; see lk-d1b3c72e-e17b-4a6c-9d32-f8b2a1c90003 and lk-776769e8-ddec-4564-8eed-fd960f1ef36c. Their tachograph rules are not stated here.","Research proposition, not validated. Empty arrays do not establish absence of other conditions or exceptions.","LR7 improvement 2026-12-26: Belgian inspection with calibration, the bodies that check, scope and exemptions added; dated."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-07-01","evidenceIds":["e10","e5","e6","e7","e24"],"note":"Latest start among the parts of the record: Art. 2(1)(aa) of Regulation (EC) No 561/2006, which defines the scope, adds goods vehicles above 2.5 tonnes in international transport or cabotage from 1 July 2026. For the other transport the rules applied earlier: the checks of Annex I and Art. 23(1) are original text (▼B) and applied from 2 March 2016 (Art. 48 of Regulation (EU) No 165/2014); Art. 27 of the Belgian Royal Decree of 17 October 2016 applied from 24 October 2016, the day of its publication (Art. 52), and the archived text shows no later amendment of it. Art. 40 of the decree was last amended from 19 March 2025."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived texts show no end date; later changes (Regulation after 31 December 2024, decree after 19 March 2025) not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-5a22ab92-b7ca-43ce-b3ea-bae05c802912

- inputSha256: `ee5db9f8607276f17262c61b6d4b85f2cac88fc0249f7ced1bf6cd734ba9b1f2`
- dependencyDigests: `{}`
- passages: flemish-exceptional-transport-road-protection-decree-2013/p-2d2b5e550fd4aa1f77c7d719 (context), flemish-exceptional-transport-road-protection-decree-2013/p-8eb248211980f1f29b602aba (cited), flemish-exceptional-transport-road-protection-decree-2013/p-8db9db0dceb81639ba56fbd9 (cited), flemish-exceptional-transport-road-protection-decree-2013/p-5735a62f2d011337dc9263ea (cited), flemish-exceptional-transport-road-protection-decree-2013/p-22a16a19c987c1fa0c7b6c80 (context), flemish-exceptional-transport-road-protection-decree-2013/p-8f82ff2c749227bbb7adc4ae (cited), flemish-exceptional-transport-road-protection-decree-2013/p-933b2af28a0fcab663c712cb (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5a22ab92-b7ca-43ce-b3ea-bae05c802912","kind":"obligation","title":"Flemish decree of 20 December 2013 on exceptional transport, art. 10: the traffic coordinator or escort, who must be recognised under art. 11 since 1 April 2022, watches over the journey and gives road users the directions needed to protect the road infrastructure and ease the passage of the exceptional transport, and is empowered to stop cross traffic at junctions without traffic lights, keep cross traffic stopped by a red light until the convoy has cleared the junction, stop oncoming traffic and traffic in the direction of travel on public roads with a limit of at most 70 km/h, and prevent following traffic from overtaking","jurisdiction":"BE-VLG","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-8eb248211980f1f29b602aba","quote":"op kruispunten waar het verkeer niet geregeld wordt door verkeerslichten, het verkeer in de dwarsstraten stil te leggen;"},{"id":"e2","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-8eb248211980f1f29b602aba","quote":"het verkeer in de dwarsstraten dat door het rode licht is stilgelegd, stilstaand te houden voor de duur die het konvooi nodig heeft om het kruispunt te ontruimen;"},{"id":"e3","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-8eb248211980f1f29b602aba","quote":"tegenliggers en het verkeer dat in de rijrichting rijdt, te doen stilstaan op openbare wegen waar de toegelaten maximumsnelheid niet meer dan 70 km per uur bedraagt;"},{"id":"e4","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-8eb248211980f1f29b602aba","quote":"het achteropkomende verkeer dat in dezelfde richting rijdt als het transport, te verhinderen om in te halen of voorbij te steken."},{"id":"e5","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-8eb248211980f1f29b602aba","quote":"waakt over het goede verloop van de tocht en geeft aan de weggebruikers de nodige aanwijzingen om de verkeersinfrastructuur te beschermen en om de doortocht van het uitzonderlijk vervoer te vergemakkelijken."},{"id":"e6","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-8eb248211980f1f29b602aba","quote":"is bevoegd om"},{"id":"e7","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-5735a62f2d011337dc9263ea","quote":"In afwijking van artikel 7, met uitzondering van paragraaf 2, eerste lid, 5° tot en met 7°, en in afwijking van artikel 8 tot en met 11, mag een landbouwvoertuig alleen door een waarschuwingsvoertuig gesignaleerd worden als het aan de volgende cumulatieve voorwaarden voldoet"},{"id":"e8","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-8db9db0dceb81639ba56fbd9","quote":"Een verkeerscoördinator van een konvooi als vermeld in artikel 7, § 1, van dit besluit, is erkend als begeleider uitzonderlijk vervoer type 1 of type 2 als vermeld in het besluit van de Vlaamse Regering van 30 oktober 2020 houdende de erkenningsvoorwaarden van begeleidingsondernemingen en van begeleiders van uitzonderlijk vervoer en houdende wijziging van het besluit van de Vlaamse Regering van 20 december 2013 betreffende de bescherming van de verkeersinfrastructuur in geval van uitzonderlijk vervoer, of beschikt over een gelijkwaardige erkenning uit een ander gewest."},{"id":"e9","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-8db9db0dceb81639ba56fbd9","quote":"Een verkeerscoördinator of een begeleider van een ander konvooi dan het konvooi, vermeld in artikel 7, § 1, van dit besluit, is erkend als begeleider uitzonderlijk vervoer type 2, als vermeld in het besluit van de Vlaamse Regering van 30 oktober 2020 houdende de erkenningsvoorwaarden van begeleidingsondernemingen en van begeleiders van uitzonderlijk vervoer en houdende wijziging van het besluit van de Vlaamse Regering van 20 december 2013 betreffende de bescherming van de verkeersinfrastructuur in geval van uitzonderlijk vervoer, of beschikt over een gelijkwaardige erkenning uit een ander gewest."},{"id":"e10","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-8db9db0dceb81639ba56fbd9","quote":"Een begeleider of verkeerscoördinator als vermeld in het eerste en tweede lid, kan op elk moment een geldige legitimatiekaart voorleggen bij het uitvoeren van zijn activiteiten als begeleider of verkeerscoördinator."},{"id":"e11","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-8f82ff2c749227bbb7adc4ae","quote":"Artikel 11, vervangen bij het besluit van de Vlaamse Regering 30 oktober 2020 houdende de erkenningsvoorwaarden van begeleidingsondernemingen en van begeleiders van uitzonderlijk vervoer en houdende wijziging van het besluit van de Vlaamse Regering van 20 december 2013 betreffende de bescherming van de verkeersinfrastructuur in geval van uitzonderlijk vervoer, treedt in werking op 1 april 2022."},{"id":"e12","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-8f82ff2c749227bbb7adc4ae","quote":"Dit besluit treedt in werking op dezelfde datum als het besluit van de Vlaamse Regering betreffende de handhaving inzake de bescherming van de verkeersinfrastructuur in geval van bijzonder wegtransport"},{"id":"e13","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-8db9db0dceb81639ba56fbd9","quote":"(1)<BVR 2020-10-30/20, art. 40, 003; Inwerkingtreding : 01-04-2022>"}],"actor":{"text":"The traffic coordinator or an escort of the exceptional transport convoy.","evidenceIds":["e5"]},"action":{"text":"Watch over the journey and give road users the necessary directions to protect the road infrastructure and ease the passage.","evidenceIds":["e5"]},"conditions":[{"text":"Powers (not duties) of the coordinator or escort: stop cross traffic at junctions without traffic lights; keep cross traffic stopped by a red light until the convoy has cleared the junction; stop oncoming traffic and traffic in the direction of travel on public roads with a limit of at most 70 km/h; prevent following traffic from overtaking.","evidenceIds":["e6","e1","e2","e3","e4"]},{"text":"Recognition (art. 11, wording since 1 April 2022): the traffic coordinator of a convoy that needs one escort vehicle (art. 7, § 1) is recognised as escort of exceptional transport type 1 or type 2 under the Flemish Government decree of 30 October 2020; the coordinator and the escorts of any other convoy are recognised as type 2. An equivalent recognition from another region also counts.","evidenceIds":["e8","e9","e11","e13"]},{"text":"The coordinator or escort can show a valid identification card (legitimatiekaart) at any time while doing this work (art. 11, third paragraph).","evidenceIds":["e10"]}],"exceptions":[{"text":"Art. 12 § 1: by way of derogation from arts. 8-11 (so also from the recognition of art. 11), an agricultural vehicle meeting the cumulative conditions of art. 12 § 1 may be signalled by a single warning vehicle only.","evidenceIds":["e7"]}],"timing":[{"text":"Art. 11 in its present wording is in force since 1 April 2022 (art. 14, second paragraph). The start of art. 10 is UNKNOWN: art. 14, first paragraph, ties it to a Flemish enforcement decree that is not archived.","evidenceIds":["e11","e12"]}],"limitations":["Archived Justel consolidation of the Flemish government decree of 20 December 2013 (SHA-256 4817eaa3…), text updated to 8 December 2020; the header states entry into force as 'onbepaald' (art. 14 links it to the enforcement decree on special road transport). Whether and since when each article applies, and later amendments, were not verified.","The designation and duties of the traffic coordinator (arts. 8-9) are in lk-5f1be6f7-c108-483e-bd34-07280ebf60ad. Stopping traffic on roads with a limit above 70 km/h needs police escort under art. 6 § 1, which is not covered here.","LR7 improvement 2026-12-26: the recognition and identification card of art. 11 were missing and are added. The conditions for recognition are in the Flemish Government decree of 30 October 2020, which is not archived and was not read. No start date is recorded, because the start of art. 10 is not proven in the archive.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-b019e1cd-6ca3-451a-a384-eb3c3f0b16ef","evidenceIds":["e1","e2","e3","e4"],"note":"Successor holding the art. 10 duty and powers of the coordinator or escort of the compound original, from the same archived text."}]}
```

## lk-8c640d07-7b2c-4c8f-a5e3-bde730bb2c06

- inputSha256: `382db0bc8db095c5b501bff836e7688febb7560228f803a94e734fc8598a7332`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-5a02a2746f02d8be13946bee (cited), eu-clp-regulation-1272-2008/p-5f11788dd8c44567c7244e4c (cited), eu-clp-regulation-1272-2008/p-b8e05df32417f01ad28538b3 (context), eu-clp-regulation-1272-2008/p-9cc939fa2516b7c405892521 (context), eu-clp-regulation-1272-2008/p-f6d19ee175f54fe6a7e9e417 (cited), eu-clp-regulation-1272-2008/p-405a94abb1020db31e984abe (cited), eu-clp-regulation-1272-2008/p-a18ed797936fc5af00a04180 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8c640d07-7b2c-4c8f-a5e3-bde730bb2c06","kind":"obligation","title":"CLP Article 25(8), second subparagraph: label of bespoke paint without its own Annex VIII submission and UFI states the concentration of each mixture with a UFI above 5 %","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-5f11788dd8c44567c7244e4c","quote":"In een geval als bedoeld in de eerste alinea wordt, wanneer de concentratie van een mengsel met een unieke formule-identificatie in de naar wens bereide verf meer dan 5 % bedraagt, de concentratie van dat mengsel ook opgenomen in de aanvullende informatie op het etiket van de naar wens bereide verf, naast de unieke formule-identificatie ervan, overeenkomstig bijlage VIII, deel B, punt 3.4."},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-5a02a2746f02d8be13946bee","quote":"8. In het geval van een naar wens bereide verf waarvoor geen indiening overeenkomstig bijlage VIII heeft plaatsgevonden en geen overeenkomstige unieke formule-identificatie is aangemaakt, worden de unieke formule-identificaties van alle in een concentratie van meer dan 0,1 % in de naar wens bereide verf voorkomende mengsels die krachtens artikel 45 moeten worden gemeld, opgenomen in de aanvullende informatie op het etiket van de naar wens bereide verf"},{"id":"e3","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-5f11788dd8c44567c7244e4c","quote":"Voor de toepassing van dit lid wordt onder “naar wens bereide verf” verstaan: een verf die op de plaats van verkoop in beperkte hoeveelheden voor een individuele consument of een professionele gebruiker naar wens wordt geformuleerd door middel van tinten of kleurmenging."},{"id":"e4","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-f6d19ee175f54fe6a7e9e417","quote":"02008R1272 — NL — 01.07.2026 — 031.001"},{"id":"e5","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-405a94abb1020db31e984abe","quote":"►M25 | GEDELEGEERDE VERORDENING (EU) 2020/1676 VAN DE COMMISSIE van 31 augustus 2020 | L 379 | 1 | 13.11.2020"}],"actor":{"text":"Supplier of bespoke paint: paint formulated at the point of sale, in limited amounts and by tinting or colour mixing, for an individual consumer or professional user. The paragraph itself does not name the supplier.","evidenceIds":["e3"]},"action":{"text":"Include the qualifying mixture concentration next to its UFI in supplementary label information.","evidenceIds":["e1"]},"conditions":[{"text":"No submission under Annex VIII was made for the bespoke paint and no corresponding unique formula identifier (UFI) was created for it.","evidenceIds":["e1","e2"]},{"text":"A mixture with a UFI is present in the bespoke paint in a concentration above 5 %.","evidenceIds":["e1"]}],"quantities":[{"text":"More than 5 % of the mixture with a UFI in the bespoke paint.","evidenceIds":["e1"]}],"limitations":["Not a general labelling duty for painters using finished paint. The first subparagraph has its own duty, not restated as a rule here: list on the label the UFIs of all notifiable mixtures present above 0.1 %.","Archived consolidated wording only; authentic publication, later amendments and company applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-07-01","evidenceIds":["e4","e5"],"note":"Date of the archived consolidated text of Regulation (EC) No 1272/2008, which holds this wording as it stood on 1 July 2026. Art. 25(8) was inserted by Delegated Regulation (EU) 2020/1676 (M25, published 13 November 2020). The start clause of this act is not archived, so the rule may have applied before 1 July 2026 in the same or an earlier wording."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-9167ba0e-67cf-4fc6-a0e3-c2d8ab56dbf9

- inputSha256: `151d213f73395fc8da7885c80665058489c06d01f7f98a4cfeab8eed969ae2d4`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-554cb1fd2c55719410786eea (cited), eu-machinery-regulation-2023-1230/p-7e7a58aef811847b5e2bde20 (cited), eu-machinery-regulation-2023-1230/p-175441637636aa3749e2e1e0 (context), eu-machinery-regulation-2023-1230/p-c3866b07ceaa4a20d95d95b5 (context), eu-machinery-regulation-2023-1230/p-8dbdb43dfa2c698735a02715 (cited), eu-machinery-regulation-2023-1230/p-fb3129196997b68653a6d98c (cited), eu-machinery-regulation-2023-1230/p-676ea451ad11fabc340aa6e3 (context), eu-machinery-regulation-2023-1230/p-9b20d7c1cae891f341f9b7f8 (context), eu-machinery-regulation-2023-1230/p-204768b46726578da6f94b94 (cited), eu-machinery-regulation-2023-1230/p-4f462fe5560cb7231bccf53f (cited), eu-machinery-regulation-2023-1230/p-cd26c88d3198e2525e3940de (context), eu-machinery-regulation-2023-1230/p-a4925c4bee0b782875a8f1d3 (cited), eu-machinery-regulation-2023-1230/p-c3df66fcf0df5610ae4acf6b (context), eu-machinery-regulation-2023-1230/p-ea6e049386eec56992ca7ab2 (context), eu-machinery-regulation-2023-1230/p-909fa74a6da28427fa26b1fa (context), eu-machinery-regulation-2023-1230/p-d0ec898dd83f2c6b195b09ca (cited), eu-machinery-regulation-2023-1230/p-4d07a6a8c47cda6892dbfd0c (context), eu-machinery-regulation-2023-1230/p-ab77056e3d31317fb839b4f1 (context), eu-machinery-regulation-2023-1230/p-a06daab11490f2b92f419673 (cited), eu-machinery-regulation-2023-1230/p-675aef8eeba53e2d08597e00 (cited), eu-machinery-regulation-2023-1230/p-db41a88cfdc049dcde96a703 (context), eu-machinery-regulation-2023-1230/p-134b4650c569fd5d76d35979 (cited), eu-machinery-regulation-2023-1230/p-58f086783b2cfe1429105f78 (context), eu-machinery-regulation-2023-1230/p-26ead602469a1923ba8f064a (cited), eu-machinery-regulation-2023-1230/p-bd60525390b43d8906f5cfe8 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-9167ba0e-67cf-4fc6-a0e3-c2d8ab56dbf9","kind":"reference","title":"Regulation (EU) 2023/1230, Annex II point 15 and Annex I Part B point 19: falling-object protective structures (FOPS) as a safety component subject to an Art. 25(3) procedure (applies from 20 January 2027)","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-7e7a58aef811847b5e2bde20","quote":"15. Constructies ter bescherming tegen vallende voorwerpen (FOPS)."},{"id":"e2","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-554cb1fd2c55719410786eea","quote":"Constructies ter bescherming tegen vallende voorwerpen (FOPS)."},{"id":"e3","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-fb3129196997b68653a6d98c","quote":"Categorieën van machines of verwante producten waarvoor een van de in artikel 25, lid 3, bedoelde procedures moet worden gevolgd"},{"id":"e4","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-204768b46726578da6f94b94","quote":"Als de machine of het verwante product in bijlage I, deel B, is opgenomen, passen fabrikanten of de in artikel 18 bedoelde natuurlijke personen of rechtspersonen een van de volgende procedures toe:"},{"id":"e5","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a4925c4bee0b782875a8f1d3","quote":"“veiligheidscomponent”: fysieke of digitale component, met inbegrip van software, van een product dat binnen het toepassingsgebied van deze verordening valt, die ontworpen of bedoeld is om een veiligheidsfunctie te vervullen en die afzonderlijk in de handel wordt gebracht"},{"id":"e6","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-4f462fe5560cb7231bccf53f","quote":"Wanneer de categorie machines of verwante producten in bijlage I, deel B, is opgenomen en de machine of het verwante product niet werd vervaardigd overeenkomstig de geharmoniseerde normen of gemeenschappelijke specificaties die alle relevante essentiële gezondheids- en veiligheidseisen voor die categorie machines of verwante producten bestrijken, passen de fabrikanten, waaronder de in artikel 18 bedoelde natuurlijke personen of rechtspersonen, een van de in punt b), c) of d), van dit lid bedoelde procedures toe."},{"id":"e7","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-d0ec898dd83f2c6b195b09ca","quote":"veiligheidscomponenten die bestemd zijn om identieke componenten te vervangen en die geleverd zijn door de fabrikant van de oorspronkelijke machine, het oorspronkelijke verwante product of de oorspronkelijke niet voltooide machine;"},{"id":"e8","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a06daab11490f2b92f419673","quote":"Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ .\nDe volgende artikelen zijn evenwel van toepassing met ingang van de volgende data:\na)\nde artikelen 26 tot en met 42 met ingang van ►C1 20 januari 2024 ◄ ;"},{"id":"e9","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-134b4650c569fd5d76d35979","quote":"Rectificatie, PB L 169, 4.7.2023, blz. 35 ((EU) 2023/1230)"},{"id":"e10","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-26ead602469a1923ba8f064a","quote":"Richtlijn 2006/42/EG wordt met ingang van ►C1 20 januari 2027 ◄ ingetrokken."},{"id":"e11","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-bd60525390b43d8906f5cfe8","quote":"De lidstaten belemmeren niet dat producten die vóór ►C1 20 januari 2027 ◄ overeenkomstig Richtlijn 2006/42/EG in de handel zijn gebracht, op de markt worden aangeboden."},{"id":"e12","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-675aef8eeba53e2d08597e00","quote":"artikel 50, lid 1, met ingang van ►C1 20 oktober 2026 ◄ ;"},{"id":"e13","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-8dbdb43dfa2c698735a02715","quote":"artikel 6, lid 7, en de artikelen 48 en 52 met ingang van ►C1 19 juli 2023 ◄ ;"},{"id":"e14","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-fb3129196997b68653a6d98c","quote":"artikel 6, leden 2 tot en met 6, lid 8 en lid 11, artikel 47 en artikel 53, lid 3, met ingang van ►C1 20 juli 2024 ◄ ."}],"actor":{"text":"Manufacturer of the safety component, or person treated as manufacturer under Article 18, choosing the conformity assessment procedure","evidenceIds":["e4"]},"action":{"text":"Recognise falling-object protective structures (FOPS) as listed both in Annex II (indicative list of safety components, point 15) and in Annex I, Part B, point 19 (categories for which one of the Article 25(3) procedures must be followed).","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"The structure is a safety component only if it is designed or intended to fulfil a safety function and is placed on the market separately (definition of safety component, Article 3).","evidenceIds":["e5"]},{"text":"Internal production control (module A) is available only where the structure was made in accordance with harmonised standards or common specifications covering all relevant essential health and safety requirements for the category; otherwise the procedure of Article 25(3)(b), (c) or (d) must be used.","evidenceIds":["e6"]}],"exceptions":[{"text":"The Regulation does not apply to safety components intended to replace identical components and supplied by the manufacturer of the original machinery, related product or partly completed machinery (Article 2(2)(a)).","evidenceIds":["e7"]}],"timing":[{"text":"Not yet applicable: applies from 20 January 2027 (Regulation (EU) 2023/1230, Article 54; date as corrected by corrigendum C1). Directive 2006/42/EC is repealed from that same day (Article 51(2)).","evidenceIds":["e8","e9","e10"]},{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with Directive 2006/42/EC before 20 January 2027 (Article 52(1)).","evidenceIds":["e11"]}],"limitations":["Navigational or source-context reference only; not a standalone executable legal obligation. Check the operative text and applicable version.","General application of Regulation (EU) 2023/1230 is 20 January 2027, subject to exceptions and transitional provisions. Manufacturer duties are not automatically site employer duties. No executable rule.","LR5 improvement 2026-12-26: Annex I, Part B, point 19 listing of falling-object protective structures (FOPS) added (evidence e2 and e3): one of the conformity assessment procedures of Article 25(3) must be followed for them. The choice between the Article 25(3) procedures depends on the condition stated here."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-01-20","evidenceIds":["e8","e12","e13","e14","e9"],"note":"Regulation (EU) 2023/1230 applies from 20 January 2027 (Article 54, second paragraph; date as corrected by corrigendum C1). The rule in this record (Annex II point 15 and Annex I Part B point 19, with Article 25(3)) is not among the provisions that Article 54 lets apply earlier. The archived consolidation of 27 July 2026 shows the quoted rule as original text, not as a later amendment. Future rule: not yet applicable on 26 December 2026."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-9b486c27-265b-4d86-b1b4-805218d4a9ea

- inputSha256: `5d5589eadfb6ce2d6a6495cda24a80f1c82c233a034f15383f38630a2e260b81`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-f1cf743e40b136bc2d0e9af5 (context), eu-machinery-regulation-2023-1230/p-fc53959bd4cf97f1a57c02f1 (cited), eu-machinery-regulation-2023-1230/p-8c2baed394c540d0c3698fd5 (context), eu-machinery-regulation-2023-1230/p-20dcd5e1902bd61cb845a859 (context), eu-machinery-regulation-2023-1230/p-eb2dacab1225dd1cdf18d9f5 (cited), eu-machinery-regulation-2023-1230/p-2bee6b0adce3fb4132cc4c12 (context), eu-machinery-regulation-2023-1230/p-6d8be7600869dad41c8bf733 (context), eu-machinery-regulation-2023-1230/p-881ea47ad6e5f0df438c12d7 (cited), eu-machinery-regulation-2023-1230/p-d6a1a4ba6c326a940f10c3fb (context), eu-machinery-regulation-2023-1230/p-ab77056e3d31317fb839b4f1 (context), eu-machinery-regulation-2023-1230/p-a06daab11490f2b92f419673 (cited), eu-machinery-regulation-2023-1230/p-675aef8eeba53e2d08597e00 (cited), eu-machinery-regulation-2023-1230/p-db41a88cfdc049dcde96a703 (context), eu-machinery-regulation-2023-1230/p-134b4650c569fd5d76d35979 (cited), eu-machinery-regulation-2023-1230/p-909fa74a6da28427fa26b1fa (context), eu-machinery-regulation-2023-1230/p-58f086783b2cfe1429105f78 (context), eu-machinery-regulation-2023-1230/p-26ead602469a1923ba8f064a (cited), eu-machinery-regulation-2023-1230/p-bd60525390b43d8906f5cfe8 (cited), eu-machinery-regulation-2023-1230/p-8dbdb43dfa2c698735a02715 (cited), eu-machinery-regulation-2023-1230/p-fb3129196997b68653a6d98c (cited), eu-machinery-regulation-2023-1230/p-676ea451ad11fabc340aa6e3 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9b486c27-265b-4d86-b1b4-805218d4a9ea","kind":"obligation","title":"Regulation (EU) 2023/1230, Annex III point 1.2.4.2: an operational stop that keeps the drives powered must be monitored and maintained (applies from 20 January 2027)","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-fc53959bd4cf97f1a57c02f1","quote":"Indien om operationele redenen een stopopdracht moet worden gegeven die de energievoorziening van de aandrijvingen niet onderbreekt, moet de stoptoestand worden bewaakt en gehandhaafd."},{"id":"e2","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-eb2dacab1225dd1cdf18d9f5","quote":"Punt 1.2.4 is niet van toepassing op de verplaatsingsfunctie."},{"id":"e3","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-881ea47ad6e5f0df438c12d7","quote":"De verplichtingen die zijn vervat in de essentiële veiligheids- en gezondheidseisen zijn alleen van toepassing indien het gevaar in kwestie bij de betrokken machine of het betrokken verwante product aanwezig is wanneer die machine of dat product op de door de fabrikant bedoelde wijze, dan wel in voorzienbare abnormale omstandigheden wordt gebruikt."},{"id":"e4","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-881ea47ad6e5f0df438c12d7","quote":"De in deze bijlage vermelde essentiële veiligheids- en gezondheidseisen zijn dwingend; gezien de stand van de techniek is het evenwel mogelijk dat de daarin gestelde doelen niet kunnen worden bereikt. In dat geval moeten die doelstellingen bij het ontwerp en de bouw van de machine of het verwante product zoveel mogelijk worden nagestreefd."},{"id":"e5","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a06daab11490f2b92f419673","quote":"Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ .\nDe volgende artikelen zijn evenwel van toepassing met ingang van de volgende data:\na)\nde artikelen 26 tot en met 42 met ingang van ►C1 20 januari 2024 ◄ ;"},{"id":"e6","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-134b4650c569fd5d76d35979","quote":"Rectificatie, PB L 169, 4.7.2023, blz. 35 ((EU) 2023/1230)"},{"id":"e7","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-26ead602469a1923ba8f064a","quote":"Richtlijn 2006/42/EG wordt met ingang van ►C1 20 januari 2027 ◄ ingetrokken."},{"id":"e8","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-bd60525390b43d8906f5cfe8","quote":"De lidstaten belemmeren niet dat producten die vóór ►C1 20 januari 2027 ◄ overeenkomstig Richtlijn 2006/42/EG in de handel zijn gebracht, op de markt worden aangeboden."},{"id":"e9","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-675aef8eeba53e2d08597e00","quote":"artikel 50, lid 1, met ingang van ►C1 20 oktober 2026 ◄ ;"},{"id":"e10","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-8dbdb43dfa2c698735a02715","quote":"artikel 6, lid 7, en de artikelen 48 en 52 met ingang van ►C1 19 juli 2023 ◄ ;"},{"id":"e11","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-fb3129196997b68653a6d98c","quote":"artikel 6, leden 2 tot en met 6, lid 8 en lid 11, artikel 47 en artikel 53, lid 3, met ingang van ►C1 20 juli 2024 ◄ ."}],"actor":{"text":"Manufacturer of machinery or related product within the scope of the cited provision","evidenceIds":["e1"]},"action":{"text":"Monitor and maintain stopped state when operational reasons require a stop command without interrupting drive energy supply.","evidenceIds":["e1"]},"conditions":[{"text":"Operational need for stop with drive energy maintained.","evidenceIds":["e1"]},{"text":"Applies only where the hazard concerned is present when the machinery or related product is used as intended by the manufacturer or in foreseeable abnormal circumstances (Annex III Part B point 2).","evidenceIds":["e3"]}],"exceptions":[{"text":"Point 1.2.4 (stopping) does not apply to the travel function of machinery (Annex III point 3.3.3).","evidenceIds":["e2"]},{"text":"Where the state of the art does not allow the objective to be met, it must be pursued as far as possible in the design and construction of the machinery or related product (Annex III Part B point 3).","evidenceIds":["e4"]}],"timing":[{"text":"Not yet applicable: applies from 20 January 2027 (Regulation (EU) 2023/1230, Article 54; date as corrected by corrigendum C1). Directive 2006/42/EC is repealed from that same day (Article 51(2)).","evidenceIds":["e5","e6","e7"]},{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with Directive 2006/42/EC before 20 January 2027 (Article 52(1)).","evidenceIds":["e8"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","General application of Regulation (EU) 2023/1230 is 20 January 2027, subject to exceptions and transitional provisions. Manufacturer duties are not automatically site employer duties. No executable rule.","LR5 improvement 2026-12-26: added the Annex III point 3.3.3 exception: point 1.2.4, which contains this requirement, does not apply to the travel function; point 3.3.3 sets separate slowing-down, stopping, braking and parking requirements for self-propelled machinery."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-01-20","evidenceIds":["e5","e9","e10","e11","e6"],"note":"Regulation (EU) 2023/1230 applies from 20 January 2027 (Article 54, second paragraph; date as corrected by corrigendum C1). The rule in this record (Annex III point 1.2.4.2) is not among the provisions that Article 54 lets apply earlier. The archived consolidation of 27 July 2026 shows the quoted rule as original text, not as a later amendment. Future rule: not yet applicable on 26 December 2026."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-9d5d86bd-2881-4210-aa5c-1048a453af04

- inputSha256: `87aff9516c223d0a352dea8ceb24ff848d54d53b6dea3a4166b7f4a7826d982a`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-881ea47ad6e5f0df438c12d7 (cited), eu-machinery-regulation-2023-1230/p-d6a1a4ba6c326a940f10c3fb (cited), eu-machinery-regulation-2023-1230/p-472c57b10992a9fb2c851595 (context), eu-machinery-regulation-2023-1230/p-175441637636aa3749e2e1e0 (context), eu-machinery-regulation-2023-1230/p-6d8be7600869dad41c8bf733 (cited), eu-machinery-regulation-2023-1230/p-ab77056e3d31317fb839b4f1 (context), eu-machinery-regulation-2023-1230/p-a06daab11490f2b92f419673 (cited), eu-machinery-regulation-2023-1230/p-675aef8eeba53e2d08597e00 (cited), eu-machinery-regulation-2023-1230/p-db41a88cfdc049dcde96a703 (context), eu-machinery-regulation-2023-1230/p-134b4650c569fd5d76d35979 (cited), eu-machinery-regulation-2023-1230/p-909fa74a6da28427fa26b1fa (context), eu-machinery-regulation-2023-1230/p-58f086783b2cfe1429105f78 (context), eu-machinery-regulation-2023-1230/p-26ead602469a1923ba8f064a (cited), eu-machinery-regulation-2023-1230/p-bd60525390b43d8906f5cfe8 (cited), eu-machinery-regulation-2023-1230/p-8dbdb43dfa2c698735a02715 (cited), eu-machinery-regulation-2023-1230/p-fb3129196997b68653a6d98c (cited), eu-machinery-regulation-2023-1230/p-676ea451ad11fabc340aa6e3 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9d5d86bd-2881-4210-aa5c-1048a453af04","kind":"obligation","title":"Regulation (EU) 2023/1230, Annex III point 1.1.2(c): design and construction must take account of reasonably foreseeable misuse and prevent risky abnormal use (applies from 20 January 2027)","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-d6a1a4ba6c326a940f10c3fb","quote":"Bij ontwerp en bouw van een machine of een verwant product en bij het opstellen van de gebruiksaanwijzing moet de fabrikant niet alleen het beoogde gebruik van de machine of het verwante product maar ook elk redelijkerwijs voorzienbare verkeerd gebruik voor ogen houden."},{"id":"e2","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-d6a1a4ba6c326a940f10c3fb","quote":"De machine of het verwante product moet zodanig ontworpen en gebouwd zijn dat abnormaal gebruik, indien dat een risico zou inhouden, wordt voorkomen."},{"id":"e3","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-6d8be7600869dad41c8bf733","quote":"“beoogd gebruik”: gebruik van een machine of een verwant product overeenkomstig de informatie in de gebruiksaanwijzing;"},{"id":"e4","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-6d8be7600869dad41c8bf733","quote":"“redelijkerwijs voorzienbaar verkeerd gebruik”: gebruik van een machine of een verwant product op een manier die niet in de gebruiksaanwijzing staat maar het resultaat kan zijn van gemakkelijk voorspelbaar menselijk gedrag."},{"id":"e5","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-881ea47ad6e5f0df438c12d7","quote":"De beginselen van geïntegreerde veiligheid die zijn vastgesteld in punt 1.1.2 en de voorschriften inzake markering van machines en verwante producten als bedoeld in punt 1.7.3 en inzake de gebruiksaanwijzing als bedoeld in punt 1.7.4 gelden echter in alle gevallen."},{"id":"e6","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-881ea47ad6e5f0df438c12d7","quote":"De in deze bijlage vermelde essentiële veiligheids- en gezondheidseisen zijn dwingend; gezien de stand van de techniek is het evenwel mogelijk dat de daarin gestelde doelen niet kunnen worden bereikt. In dat geval moeten die doelstellingen bij het ontwerp en de bouw van de machine of het verwante product zoveel mogelijk worden nagestreefd."},{"id":"e7","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a06daab11490f2b92f419673","quote":"Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ .\nDe volgende artikelen zijn evenwel van toepassing met ingang van de volgende data:\na)\nde artikelen 26 tot en met 42 met ingang van ►C1 20 januari 2024 ◄ ;"},{"id":"e8","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-134b4650c569fd5d76d35979","quote":"Rectificatie, PB L 169, 4.7.2023, blz. 35 ((EU) 2023/1230)"},{"id":"e9","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-26ead602469a1923ba8f064a","quote":"Richtlijn 2006/42/EG wordt met ingang van ►C1 20 januari 2027 ◄ ingetrokken."},{"id":"e10","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-bd60525390b43d8906f5cfe8","quote":"De lidstaten belemmeren niet dat producten die vóór ►C1 20 januari 2027 ◄ overeenkomstig Richtlijn 2006/42/EG in de handel zijn gebracht, op de markt worden aangeboden."},{"id":"e11","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-675aef8eeba53e2d08597e00","quote":"artikel 50, lid 1, met ingang van ►C1 20 oktober 2026 ◄ ;"},{"id":"e12","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-8dbdb43dfa2c698735a02715","quote":"artikel 6, lid 7, en de artikelen 48 en 52 met ingang van ►C1 19 juli 2023 ◄ ;"},{"id":"e13","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-fb3129196997b68653a6d98c","quote":"artikel 6, leden 2 tot en met 6, lid 8 en lid 11, artikel 47 en artikel 53, lid 3, met ingang van ►C1 20 juli 2024 ◄ ."}],"actor":{"text":"Manufacturer of machinery or related product","evidenceIds":["e1"]},"action":{"text":"In designing and constructing the machinery or related product, take account not only of its intended use but also of any reasonably foreseeable misuse, and design and construct it so that abnormal use is prevented where such use would involve a risk.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Prevention applies to abnormal use that would involve a risk.","evidenceIds":["e2"]},{"text":"Intended use means use in accordance with the information in the instructions; reasonably foreseeable misuse means use in a way not intended in the instructions but which may result from readily predictable human behaviour (Annex III Part A definitions h and i).","evidenceIds":["e3","e4"]},{"text":"Point 1.1.2 applies in all cases, whatever hazards the machinery or related product presents (Annex III Part B point 2, second sentence).","evidenceIds":["e5"]}],"exceptions":[{"text":"Where the state of the art does not allow the objective to be met, it must be pursued as far as possible in the design and construction of the machinery or related product (Annex III Part B point 3).","evidenceIds":["e6"]}],"timing":[{"text":"Not yet applicable: applies from 20 January 2027 (Regulation (EU) 2023/1230, Article 54; date as corrected by corrigendum C1). Directive 2006/42/EC is repealed from that same day (Article 51(2)).","evidenceIds":["e7","e8","e9"]},{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with Directive 2006/42/EC before 20 January 2027 (Article 52(1)).","evidenceIds":["e10"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","General application of Regulation (EU) 2023/1230 is 20 January 2027, subject to exceptions and transitional provisions. Manufacturer duties are not automatically site employer duties. No executable rule.","LR5 improvement 2026-12-26: split from lk-4d9d4db1-ef4c-4129-897e-dc39028e66d6 by consequence: this record holds the design and construction duty of Annex III point 1.1.2(c), first and second sentences; the instructions duty (first and third sentences) is lk-350e4c06-2e51-4098-967e-f8b784f0ded1."],"relationships":[{"type":"SPLIT_FROM","target":"lk-4d9d4db1-ef4c-4129-897e-dc39028e66d6","evidenceIds":["e1","e2"],"note":"Atomic successor: Annex III point 1.1.2(c), design and construction."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-01-20","evidenceIds":["e7","e11","e12","e13","e8"],"note":"Regulation (EU) 2023/1230 applies from 20 January 2027 (Article 54, second paragraph; date as corrected by corrigendum C1). The rule in this record (Annex III point 1.1.2(c)) is not among the provisions that Article 54 lets apply earlier. The archived consolidation of 27 July 2026 shows the quoted rule as original text, not as a later amendment. Future rule: not yet applicable on 26 December 2026."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-9e936f87-e2d8-4f17-8f16-854c31030895

- inputSha256: `efd542cb8fbf9780497910b7e18b08850f94e1bbbd159af59112697146ea9aed`
- dependencyDigests: `{}`
- passages: eu-tachograph-regulation-165-2014/p-df2db74d0b8b34e1e274e169 (context), eu-tachograph-regulation-165-2014/p-ec7c391134630582e6f1f026 (cited), eu-tachograph-regulation-165-2014/p-74dceaf0e2e68304a6702714 (context), eu-tachograph-regulation-165-2014/p-506532382832644847f0cab1 (context), eu-tachograph-regulation-165-2014/p-b980b2e0a5d6cbeb78ffe389 (cited), eu-tachograph-regulation-165-2014/p-a926786f8325bec131cafe8b (context), eu-driving-times-regulation-561-2006/p-e60dff5f537b72c9c446f65b (context), eu-driving-times-regulation-561-2006/p-aad2f7fedae942cb597b69da (cited), eu-driving-times-regulation-561-2006/p-f9c0a2e986dd59ee5e9ad13e (context), eu-driving-times-regulation-561-2006/p-6569e28506651d81ff2aa429 (cited), eu-driving-times-regulation-561-2006/p-37b581470751bfb978f8e885 (cited), eu-driving-times-regulation-561-2006/p-5037a783b310e8cc0e78f73a (context), tachograph-royal-decree-2016/p-9707d77d8f34b88c93edfeff (context), tachograph-royal-decree-2016/p-d0077e18884318120fe35c05 (cited), tachograph-royal-decree-2016/p-b005550f4c13ca90ae565374 (context), tachograph-royal-decree-2016/p-6316fc95ea0abb21d980d630 (context), tachograph-royal-decree-2016/p-75afb259de943532efa038d0 (cited), tachograph-royal-decree-2016/p-c229ad25139764327c724ff8 (cited), tachograph-royal-decree-2016/p-3d3da42ac9bc06e3f5ed5c40 (context), eu-tachograph-regulation-165-2014/p-ead12ac5d76b15863689d31b (context), eu-tachograph-regulation-165-2014/p-667c3011a2b3a46e4605904e (cited), eu-tachograph-regulation-165-2014/p-6aabadef603f58ecdcb8b14c (context), eu-tachograph-regulation-165-2014/p-d381903e3d2e080597308407 (context), eu-tachograph-regulation-165-2014/p-df90a8facb09d087c9dd5b32 (cited), eu-tachograph-regulation-165-2014/p-52d0c77698c0e5ef85f8c653 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9e936f87-e2d8-4f17-8f16-854c31030895","kind":"obligation","title":"Printouts when the driver card is damaged, defective, lost or stolen (Regulation 165/2014 art. 35(2))","jurisdiction":"EU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-ec7c391134630582e6f1f026","quote":"Indien de bestuurderskaart beschadigd, defect, verloren of gestolen is, maakt de bestuurder:"},{"id":"e2","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-ec7c391134630582e6f1f026","quote":"aan het begin van de rit een afdruk van de gegevens van het door hem bestuurde voertuig, waarop hij melding maakt van:"},{"id":"e3","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-ec7c391134630582e6f1f026","quote":"gegevens waarmee hij kan worden geïdentificeerd (naam, nummer van de bestuurderskaart of het rijbewijs), voorzien van zijn handtekening;"},{"id":"e4","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-ec7c391134630582e6f1f026","quote":"de in artikel 34, lid 5, onder b), punten ii), iii) en iv), bedoelde tijden;"},{"id":"e5","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-ec7c391134630582e6f1f026","quote":"aan het eind van de rit een afdruk van de gegevens betreffende de tijden die door de tachograaf zijn geregistreerd, tekent hij alle tijden op die aan andere werkzaamheden, beschikbaarheid en rust zijn besteed na de aan het begin van de rit gemaakte afdruk, indien deze niet door de tachograaf zijn geregistreerd, en vermeldt hij in dat document gegevens die zijn identificatie mogelijk maken (naam, nummer van de bestuurderskaart of het rijbewijs), voorzien van zijn handtekening."},{"id":"e6","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-b980b2e0a5d6cbeb78ffe389","quote":"De tachografen worden geïnstalleerd en gebruikt in voertuigen, bestemd voor het vervoer van personen of goederen over de weg, die in een lidstaat zijn ingeschreven en waarop Verordening (EG) nr. 561/2006 van toepassing is."},{"id":"e7","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-aad2f7fedae942cb597b69da","quote":"van goederen waarbij de toegestane maximummassa van de voertuigen, dat van de aanhangwagens of opleggers inbegrepen, meer dan 3,5 ton bedraagt; of"},{"id":"e8","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-aad2f7fedae942cb597b69da","quote":"met ingang van 1 juli 2026, van goederen in het internationale vervoer of bij cabotage, waarbij de toegestane maximummassa van het voertuig, dat van aanhangwagens of opleggers inbegrepen, meer dan 2,5 ton bedraagt, of"},{"id":"e9","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-aad2f7fedae942cb597b69da","quote":"van personen door voertuigen die zijn gebouwd of permanent zijn toegerust om meer dan negen personen, de bestuurder daaronder begrepen, te kunnen vervoeren en die daartoe zijn bestemd."},{"id":"e10","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-aad2f7fedae942cb597b69da","quote":"uitsluitend binnen de Gemeenschap; of"},{"id":"e11","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-aad2f7fedae942cb597b69da","quote":"tussen de Gemeenschap, Zwitserland en de landen die partij zijn bij de Overeenkomst betreffende de Europese Economische Ruimte."},{"id":"e12","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-6569e28506651d81ff2aa429","quote":"Deze verordening is niet van toepassing op wegvervoer door:"},{"id":"e13","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-6569e28506651d81ff2aa429","quote":"voertuigen of een samenstel van voertuigen met een toegestane maximummassa van niet meer dan 7,5 ton die gebruikt worden voor:"},{"id":"e14","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-6569e28506651d81ff2aa429","quote":"het vervoer van materiaal, uitrusting of machines die de bestuurder nodig heeft voor de uitoefening van zijn beroep, of"},{"id":"e15","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-6569e28506651d81ff2aa429","quote":"voor het leveren van goederen die op ambachtelijke wijze zijn vervaardigd,"},{"id":"e16","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-6569e28506651d81ff2aa429","quote":"en die enkel binnen een straal van 100 km rond de vestigingsplaats van de onderneming worden geleverd en op voorwaarde dat het besturen van het voertuig niet de hoofdactiviteit van de bestuurder is en waarbij het vervoer niet voor rekening van derden gebeurt;"},{"id":"e17","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-37b581470751bfb978f8e885","quote":"voertuigen of een combinatie van voertuigen die worden gebruikt voor niet-commercieel goederenvervoer en waarvan de toegestane maximummassa niet meer dan 7,5 ton bedraagt;"},{"id":"e18","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-37b581470751bfb978f8e885","quote":"voertuigen met een toegestane maximummassa, dat van aanhangwagens of opleggers inbegrepen, van meer dan 2,5 ton maar niet meer dan 3,5 ton, die worden gebruikt voor het vervoer van goederen, indien het vervoer niet wordt verzorgd voor rekening van derden, maar voor rekening van de onderneming of de bestuurder, en het besturen van het voertuig niet de hoofdactiviteit is van de persoon die het voertuig bestuur;"},{"id":"e19","sourceId":"tachograph-royal-decree-2016","passageId":"p-d0077e18884318120fe35c05","quote":"Art. 3. De tachograaf moet niet geïnstalleerd zijn of moet, wanneer deze geïnstalleerd is, niet gebruikt worden in :\n- voertuigen die geen wegvervoer verrichten in de zin van artikel 2 van Verordening 561/2006;\n- voertuigen bedoeld in artikel 3 van Verordening 561/2006;\n- voertuigen bedoeld in artikel 40;\n- voertuigen bedoeld in artikel 2, lid 2 van de AETR."},{"id":"e20","sourceId":"tachograph-royal-decree-2016","passageId":"p-75afb259de943532efa038d0","quote":"f) voertuigen die worden gebruikt in verband met de rioleringsdienst, diensten ter bescherming tegen overstromingen, diensten met betrekking tot de water-, gas- of elektriciteitsvoorziening, het onderhoud van en het toezicht op wegen, de huis-aan-huisophaling en verwijdering van huishoudelijk afval, diensten van telegrafie en telefonie, radio- en televisie-uitzendingen, evenals voor de opsporing van zend- of ontvangstapparatuur voor radio en televisie;"},{"id":"e21","sourceId":"tachograph-royal-decree-2016","passageId":"p-75afb259de943532efa038d0","quote":"Art. 40.De artikelen 5 tot 9 van Verordening 561/2006 [1 en de artikelen 3 tot en met 6 van bijlage Road-1, deel B, afdeling 2 van de Handels- en Samenwerkingsovereenkomst tussen de Europese Unie en de Europese Gemeenschap voor Atoomenergie, enerzijds, en het Verenigd Koninkrijk van Groot-Brittannië en Noord-Ierland, anderzijds, gedaan te Brussel en Londen op 30 december 2020]1 zijn niet van toepassing op het vervoer dat wordt verricht met :"},{"id":"e22","sourceId":"tachograph-royal-decree-2016","passageId":"p-c229ad25139764327c724ff8","quote":"(2)<KB 2025-03-07/02, art. 1, 005; Inwerkingtreding : 19-03-2025>"},{"id":"e23","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-b980b2e0a5d6cbeb78ffe389","quote":"De lidstaten mogen de in artikel 13, leden 1 en 3, van Verordening (EG) nr. 561/2006 bedoelde voertuigen van de toepassing van deze verordening vrijstellen."},{"id":"e24","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-667c3011a2b3a46e4605904e","quote":"Zij is, onder voorbehoud van de in artikel 46 bedoelde overgangsmaatregelen, van toepassing met ingang van 2 maart 2016."},{"id":"e25","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-df90a8facb09d087c9dd5b32","quote":"onder het teken: „andere werkzaamheden”, waaronder wordt verstaan de tijd die wordt besteed aan alle andere bezigheden in de zin van artikel 3, punt a), van Richtlijn 2002/15/EG, behalve aan het rijden, alsmede aan alle werkzaamheden voor dezelfde of een andere werkgever in of buiten de vervoerssector,"},{"id":"e26","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-df90a8facb09d087c9dd5b32","quote":"onder het teken: „beschikbaarheidstijd” in de zin van artikel 3, punt b), van Richtlijn 2002/15/EG,"},{"id":"e27","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-df90a8facb09d087c9dd5b32","quote":"onder het teken : onderbrekingen, rust, jaarlijks verlof of ziekteverlof,"}],"actor":{"text":"Driver whose driver card is damaged, defective, lost or stolen","evidenceIds":["e1"]},"action":{"text":"Makes a printout of the data of the vehicle driven at the start of the journey and a printout of the times recorded by the tachograph at the end of the journey, with the entries listed in Article 35(2)(a) and (b).","evidenceIds":["e1","e2","e5"]},"conditions":[{"text":"Applies whenever the driver card is damaged, defective, lost or stolen.","evidenceIds":["e1"]},{"text":"On the start-of-journey printout the driver enters identification details (name, driver card or driving licence number) with signature, and the times referred to in Article 34(5)(b)(ii), (iii) and (iv): other work, including work for the same or another employer in or outside the transport sector; availability; and breaks, rest, annual leave or sick leave.","evidenceIds":["e2","e3","e4","e25","e26","e27"]},{"text":"At the end of the journey the driver makes a printout of the times recorded by the tachograph, records all times spent on other work, availability and rest since the start-of-journey printout that the tachograph did not record, and enters identification details (name, driver card or driving licence number) with signature.","evidenceIds":["e5"]},{"text":"Scope (Art. 3(1)): the vehicle is registered in a Member State, is intended for road transport of persons or goods, and Regulation (EC) No 561/2006 applies. That is the case (its Art. 2) for goods transport where the maximum permissible mass of the vehicles, including any trailer or semi-trailer, is more than 3.5 tonnes; from 1 July 2026 also for goods in international transport or cabotage above 2.5 tonnes; and for passenger transport by vehicles built or permanently fitted to carry more than nine persons including the driver, and intended for that. The transport takes place only within the EU, or between the EU, Switzerland and the EEA countries.","evidenceIds":["e6","e7","e8","e9","e10","e11"]}],"exceptions":[{"text":"Regulation (EC) No 561/2006, and so the tachograph duty, does not apply to the transport listed in its Art. 3. Examples: point (aa), vehicles or combinations of not more than 7.5 tonnes used to carry materials, equipment or machinery that the driver needs for their work, or to deliver goods produced on a craft basis, only within a radius of 100 km from the base of the undertaking, if driving is not the driver's main activity and the transport is not for third parties; point (h), non-commercial goods transport with vehicles or combinations of not more than 7.5 tonnes; point (ha), own-account goods transport above 2.5 but not above 3.5 tonnes, trailers included, if driving is not the main activity of the person who drives. The other points are not restated.","evidenceIds":["e12","e13","e14","e15","e16","e17","e18","e6"]},{"text":"Belgium (Royal Decree of 17 October 2016, Art. 3): a tachograph need not be installed or, if installed, need not be used in vehicles that do no road transport within Art. 2 of Regulation 561/2006, in vehicles of its Art. 3, in vehicles listed in Art. 40 of the decree, and in vehicles of Art. 2(2) of the AETR. Art. 40 has its own limits per point; point (f), for example, covers vehicles used for sewerage, flood protection, water, gas or electricity services and road maintenance and inspection.","evidenceIds":["e19","e23","e21","e20"]}],"timing":[{"text":"At the start and at the end of the journey.","evidenceIds":["e2","e5"]}],"limitations":["Whether the driver may drive without a card, and for how long, is in Article 29(5), stated in lk-594a9f13-c4b1-4473-89d4-154db9b3cad2; the request for a new card is in lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0007.","Read in the archived Dutch consolidation of Regulation (EU) No 165/2014 of 31 December 2024, which is not the authentic text; later amendments are not archived and were not read. The English wording is a translation.","Transport partly outside the EU, Switzerland and the EEA can fall under the AETR instead, and goods journeys between the EU and the United Kingdom under Annex 31 of the EU-UK Trade and Cooperation Agreement; see lk-d1b3c72e-e17b-4a6c-9d32-f8b2a1c90003 and lk-776769e8-ddec-4564-8eed-fd960f1ef36c. Their tachograph rules are not stated here.","Research proposition, not validated. Empty arrays do not establish absence of other conditions or exceptions.","LR7 improvement 2026-12-26: scope and exemptions added, the times to enter named; dated."],"relationships":[{"type":"SPLIT_FROM","target":"lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0009","evidenceIds":["e1"],"note":"Atomic successor: Article 35(2) printout obligation."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-07-01","evidenceIds":["e8","e24","e22"],"note":"Latest start among the parts of the record: Art. 2(1)(aa) of Regulation (EC) No 561/2006 adds goods vehicles above 2.5 tonnes in international transport or cabotage from 1 July 2026. For the other transport the rule applied earlier: Art. 35(2) is original text and applied from 2 March 2016 (Art. 48). Art. 34(5)(b)(iv), to which it refers, is marked as text of Regulation (EU) 2020/1054, whose start clause is not archived; it is in the consolidation of 31 December 2024. Art. 40 of the Belgian decree was last amended from 19 March 2025."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived text shows no end date; changes after the consolidation of 31 December 2024 not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-9fbdb501-15c7-45f4-9892-c4aa5bbcb7a3

- inputSha256: `9cd191af7c8284f54a40a988930ec264032cd9758045790ab22321960511b3a2`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-f918dfc73ca602fb10df4708 (context), eu-machinery-regulation-2023-1230/p-c6eb612e62971498c4bd4cbf (cited), eu-machinery-regulation-2023-1230/p-7f2386768b3b0e08a11cdd0e (cited), eu-machinery-regulation-2023-1230/p-4f462fe5560cb7231bccf53f (context), eu-machinery-regulation-2023-1230/p-ea6e049386eec56992ca7ab2 (cited), eu-machinery-regulation-2023-1230/p-9a18a603c35e4e8000788c41 (cited), eu-machinery-regulation-2023-1230/p-df437e3373b26629916c80a3 (context), eu-machinery-regulation-2023-1230/p-ab77056e3d31317fb839b4f1 (context), eu-machinery-regulation-2023-1230/p-a06daab11490f2b92f419673 (cited), eu-machinery-regulation-2023-1230/p-675aef8eeba53e2d08597e00 (cited), eu-machinery-regulation-2023-1230/p-8dbdb43dfa2c698735a02715 (cited), eu-machinery-regulation-2023-1230/p-fb3129196997b68653a6d98c (cited), eu-machinery-regulation-2023-1230/p-676ea451ad11fabc340aa6e3 (context), eu-machinery-regulation-2023-1230/p-db41a88cfdc049dcde96a703 (cited), eu-machinery-regulation-2023-1230/p-134b4650c569fd5d76d35979 (cited), eu-machinery-regulation-2023-1230/p-909fa74a6da28427fa26b1fa (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9fbdb501-15c7-45f4-9892-c4aa5bbcb7a3","kind":"exception","title":"Regulation (EU) 2023/1230, Art. 25 quater: a Member State may authorise crisis-relevant machinery without the notified-body procedure, only in an activated internal market emergency mode (future rule; start date not proved)","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-c6eb612e62971498c4bd4cbf","quote":"In afwijking van artikel 25 kan een lidstaat op grond van een naar behoren gemotiveerd verzoek van een marktdeelnemer toestemming verlenen voor het in de handel brengen of het in bedrijf stellen op het grondgebied van die lidstaat"},{"id":"e2","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-c6eb612e62971498c4bd4cbf","quote":"waarvoor de in artikel 25 bedoelde conformiteitsbeoordelingsprocedures die de betrokkenheid van een aangemelde instantie vereisen, niet zijn uitgevoerd"},{"id":"e3","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-c6eb612e62971498c4bd4cbf","quote":"aan alle toepasselijke essentiële gezondheids- en veiligheidseisen van bijlage III is voldaan"},{"id":"e4","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-ea6e049386eec56992ca7ab2","quote":"De artikelen 25 ter tot en met 25 sexies van deze verordening zijn alleen van toepassing indien de Commissie op grond van artikel 28 van Verordening (EU) 2024/2747 een uitvoeringshandeling met betrekking tot onder deze verordening vallende machines en verwante producten heeft vastgesteld."},{"id":"e5","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-ea6e049386eec56992ca7ab2","quote":"De artikelen 25 ter tot en met 25 sexies van deze verordening zijn alleen van toepassing op machines en verwante producten die op grond van artikel 18, lid 4, van Verordening (EU) 2024/2747 als crisisrelevante goederen zijn aangemerkt."},{"id":"e6","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-ea6e049386eec56992ca7ab2","quote":"De artikelen 25 ter tot en met 25 sexies van deze verordening zijn alleen van toepassing tijdens de noodfase voor de interne markt die overeenkomstig artikel 18 van Verordening (EU) 2024/2747 is geactiveerd."},{"id":"e7","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-c6eb612e62971498c4bd4cbf","quote":"van specifieke machines of verwante producten die zijn opgenomen in de in artikel 25 bis, lid 1, bedoelde uitvoeringshandeling"},{"id":"e8","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-c6eb612e62971498c4bd4cbf","quote":"Zolang een in lid 2 of lid 3 bedoelde uitvoeringshandeling niet is vastgesteld, is de door een bevoegde nationale autoriteit in één lidstaat verleende vergunning alleen geldig op het grondgebied van die lidstaat en op het grondgebied van alle andere lidstaten waarvan de bevoegde nationale autoriteiten de geldigheid van die vergunning hebben erkend vóór de vaststelling van een dergelijke uitvoeringshandeling."},{"id":"e9","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-7f2386768b3b0e08a11cdd0e","quote":"een einddatum van de geldigheid van de vergunning, die niet later mag vallen dan de laatste dag van de periode waarvoor de noodfase voor de interne markt is geactiveerd overeenkomstig artikel 18 van Verordening (EU) 2024/2747;"},{"id":"e10","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-7f2386768b3b0e08a11cdd0e","quote":"In afwijking van de artikelen 4, 23 en 24 worden machines of verwante producten waarvoor overeenkomstig lid 1 van dit artikel een vergunning is verleend, niet voorzien van de CE-markering en is artikel 4 daarop niet van toepassing."},{"id":"e11","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-9a18a603c35e4e8000788c41","quote":"Artikel 25 quater, lid 7, van deze verordening is echter zowel van toepassing tijdens de noodfase voor de interne markt als na het verstrijken of deactiveren ervan."},{"id":"e12","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a06daab11490f2b92f419673","quote":"Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ .\nDe volgende artikelen zijn evenwel van toepassing met ingang van de volgende data:\na)\nde artikelen 26 tot en met 42 met ingang van ►C1 20 januari 2024 ◄ ;"},{"id":"e13","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-675aef8eeba53e2d08597e00","quote":"artikel 50, lid 1, met ingang van ►C1 20 oktober 2026 ◄ ;"},{"id":"e14","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-8dbdb43dfa2c698735a02715","quote":"artikel 6, lid 7, en de artikelen 48 en 52 met ingang van ►C1 19 juli 2023 ◄ ;"},{"id":"e15","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-fb3129196997b68653a6d98c","quote":"artikel 6, leden 2 tot en met 6, lid 8 en lid 11, artikel 47 en artikel 53, lid 3, met ingang van ►C1 20 juli 2024 ◄ ."},{"id":"e16","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-134b4650c569fd5d76d35979","quote":"Rectificatie, PB L 169, 4.7.2023, blz. 35 ((EU) 2023/1230)"},{"id":"e17","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-db41a88cfdc049dcde96a703","quote":"►M1\nVERORDENING (EU) 2024/2748 VAN HET EUROPEES PARLEMENT EN DE RAAD van 9 oktober 2024"}],"actor":{"text":"Member State receiving a duly reasoned economic operator request.","evidenceIds":["e1","e2","e3"]},"action":{"text":"May authorise, on that Member State's territory, the placing on the market or putting into service of specific machinery or related products listed in the Article 25 bis(1) implementing act for which the Article 25 conformity assessment procedures requiring a notified body have not been carried out, where compliance with all applicable essential health and safety requirements of Annex III has been demonstrated in accordance with the procedures referred to in the authorisation. Until a Union implementing act under Art. 25 quater(2) or (3) is adopted, the authorisation is valid only on that Member State's territory and on the territory of Member States whose competent authorities recognised it (Art. 25 quater(4)).","evidenceIds":["e1","e2","e3","e7","e8"]},"conditions":[{"text":"The Commission has adopted an implementing act under Article 28 of Regulation (EU) 2024/2747 concerning machinery and related products covered by Regulation (EU) 2023/1230, and the specific products are listed in that implementing act (Art. 25 bis(1); Art. 25 quater(1)).","evidenceIds":["e4","e7"]},{"text":"The machinery or related products are designated as crisis-relevant goods under Article 18(4) of Regulation (EU) 2024/2747 (Art. 25 bis(2)).","evidenceIds":["e5"]},{"text":"Only during the internal market emergency mode activated under Article 18 of Regulation (EU) 2024/2747 (Art. 25 bis(3)). Art. 25 quater(7), on the CE marking and free movement, also applies after that mode ends.","evidenceIds":["e6","e11"]},{"text":"A duly reasoned request from an economic operator, and demonstration that all applicable essential health and safety requirements of Annex III are met in accordance with the procedures referred to in the authorisation (Art. 25 quater(1)).","evidenceIds":["e1","e3"]}],"exceptions":[{"text":"In derogation from Articles 4, 23 and 24, machinery or related products authorised under Art. 25 quater(1) do not carry the CE marking and Article 4 does not apply to them (Art. 25 quater(7)). This also holds after the emergency mode has expired or been deactivated (Art. 25 bis(3)).","evidenceIds":["e10","e11"]}],"timing":[{"text":"Each authorisation states an end date of validity, no later than the last day of the period for which the internal market emergency mode is activated under Article 18 of Regulation (EU) 2024/2747 (Art. 25 quater(6)(c)).","evidenceIds":["e9"]},{"text":"Future rule. Regulation (EU) 2023/1230, with the Article 25 procedures from which this derogates, applies in general from 20 January 2027 (Article 54). Chapter IV bis was inserted by Regulation (EU) 2024/2748 and is not among the provisions that Article 54 lets apply earlier. The start date of the inserting act itself is UNKNOWN, because that act is not archived.","evidenceIds":["e12","e13","e14","e15","e16","e17"]}],"limitations":["Unreviewed research from selected archived passages of P1-006; not exhaustive. Empty exceptions does not establish that none exist. Verify surrounding provisions, scope, role, applicable version and Belgian implementation before use.","Regulation (EU) 2023/1230 generally applies from 20 January 2027; exceptions, including crisis amendments and their effective dates, require separate verification. Do not equate manufacturer requirements with ordinary site employer duties.","LR5 improvement 2026-12-26: conditions now state all three Art. 25 bis(1)-(3) prerequisites (implementing act under Art. 28 of Regulation (EU) 2024/2747, designation as crisis-relevant goods under its Art. 18(4), activated internal market emergency mode under its Art. 18); action states the territorial scope of Art. 25 quater(1); timing states the end-date rule of Art. 25 quater(6)(c). Action also states the interim territorial validity of Art. 25 quater(4); exceptions state the CE-marking derogation of Art. 25 quater(7). Chapter IV bis was inserted by Regulation (EU) 2024/2748 (marked M1 in the archived consolidated text); neither Regulation (EU) 2024/2748 nor Regulation (EU) 2024/2747 is archived, so the application date of the inserted chapter and whether any implementing act, designation or emergency mode exists remain UNKNOWN."],"legalValidity":{"applicationFrom":{"status":"UNKNOWN","note":"Article 25 quater was inserted by Regulation (EU) 2024/2748 (marker M1 in the archived consolidation of 27 July 2026), which is not archived, so its own start date is not proved. Regulation (EU) 2023/1230 applies in general from 20 January 2027 and Article 54 names no earlier date for this chapter. The rule also needs an implementing act of the Commission, a designation as crisis-relevant goods and an activated emergency mode."},"applicationUntil":{"status":"UNKNOWN","note":"No end date in the archived text; later amendments not checked. Each authorisation ends at the latest with the emergency mode."},"verifiedOn":"2026-12-26"}}
```

## lk-a00f1f3a-d685-48c7-81bd-1ed14e464cc9

- inputSha256: `7574ab2a882b515f5f7e82d88012b277bc6de416060548b8406e30d94c539173`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-3248d79f6f4f2145d3f103c4 (context), eu-machinery-regulation-2023-1230/p-5784f793e5a2863ad21b4ec6 (cited), eu-machinery-regulation-2023-1230/p-2fea25b6d33a34e80a7239de (cited), eu-machinery-regulation-2023-1230/p-399e6c6ef5accefd2a2a9def (context), eu-machinery-regulation-2023-1230/p-ca75f58fe122a5869e3a4a0d (context), eu-machinery-regulation-2023-1230/p-9b20d7c1cae891f341f9b7f8 (cited), eu-machinery-regulation-2023-1230/p-204768b46726578da6f94b94 (context), eu-machinery-regulation-2023-1230/p-ab77056e3d31317fb839b4f1 (context), eu-machinery-regulation-2023-1230/p-a06daab11490f2b92f419673 (cited), eu-machinery-regulation-2023-1230/p-675aef8eeba53e2d08597e00 (cited), eu-machinery-regulation-2023-1230/p-db41a88cfdc049dcde96a703 (context), eu-machinery-regulation-2023-1230/p-134b4650c569fd5d76d35979 (cited), eu-machinery-regulation-2023-1230/p-909fa74a6da28427fa26b1fa (context), eu-machinery-regulation-2023-1230/p-58f086783b2cfe1429105f78 (context), eu-machinery-regulation-2023-1230/p-26ead602469a1923ba8f064a (cited), eu-machinery-regulation-2023-1230/p-bd60525390b43d8906f5cfe8 (cited), eu-machinery-regulation-2023-1230/p-8dbdb43dfa2c698735a02715 (cited), eu-machinery-regulation-2023-1230/p-fb3129196997b68653a6d98c (cited), eu-machinery-regulation-2023-1230/p-676ea451ad11fabc340aa6e3 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a00f1f3a-d685-48c7-81bd-1ed14e464cc9","kind":"obligation","title":"Regulation (EU) 2023/1230, Annex IX point 5.1 (module H): CE marking followed by the identification number of the notified body (applies from 20 January 2027)","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-5784f793e5a2863ad21b4ec6","quote":"5.1. De fabrikant moet overeenkomstig deze verordening de vereiste CE-markering en, onder verantwoordelijkheid van de in punt 3.1 bedoelde aangemelde instantie, het identificatienummer van die instantie aanbrengen op elk afzonderlijk product dat aan de toepasselijke eisen van deze verordening voldoet."},{"id":"e2","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-2fea25b6d33a34e80a7239de","quote":"De in punten 3.1, 3.5, 5 en 6 vervatte verplichtingen van de fabrikant kunnen namens en onder de verantwoordelijkheid van de fabrikant worden vervuld door de gemachtigde van de fabrikant, op voorwaarde dat zij in het mandaat gespecificeerd zijn."},{"id":"e3","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-9b20d7c1cae891f341f9b7f8","quote":"Het identificatienummer van die aangemelde instantie wordt aangebracht door die instantie zelf, dan wel door de fabrikant of diens gemachtigde overeenkomstig de instructies van de aangemelde instantie."},{"id":"e4","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-9b20d7c1cae891f341f9b7f8","quote":"Indien dit door de aard van de machine of het verwante product niet mogelijk of niet gerechtvaardigd is, wordt de CE-markering aangebracht op de verpakking en in de documenten die de machine of het verwante product vergezellen."},{"id":"e5","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-9b20d7c1cae891f341f9b7f8","quote":"De CE-markering wordt aangebracht voordat de machine of het verwante product in de handel gebracht of in bedrijf gesteld wordt."},{"id":"e6","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a06daab11490f2b92f419673","quote":"Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ .\nDe volgende artikelen zijn evenwel van toepassing met ingang van de volgende data:\na)\nde artikelen 26 tot en met 42 met ingang van ►C1 20 januari 2024 ◄ ;"},{"id":"e7","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-134b4650c569fd5d76d35979","quote":"Rectificatie, PB L 169, 4.7.2023, blz. 35 ((EU) 2023/1230)"},{"id":"e8","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-26ead602469a1923ba8f064a","quote":"Richtlijn 2006/42/EG wordt met ingang van ►C1 20 januari 2027 ◄ ingetrokken."},{"id":"e9","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-bd60525390b43d8906f5cfe8","quote":"De lidstaten belemmeren niet dat producten die vóór ►C1 20 januari 2027 ◄ overeenkomstig Richtlijn 2006/42/EG in de handel zijn gebracht, op de markt worden aangeboden."},{"id":"e10","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-675aef8eeba53e2d08597e00","quote":"artikel 50, lid 1, met ingang van ►C1 20 oktober 2026 ◄ ;"},{"id":"e11","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-8dbdb43dfa2c698735a02715","quote":"artikel 6, lid 7, en de artikelen 48 en 52 met ingang van ►C1 19 juli 2023 ◄ ;"},{"id":"e12","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-fb3129196997b68653a6d98c","quote":"artikel 6, leden 2 tot en met 6, lid 8 en lid 11, artikel 47 en artikel 53, lid 3, met ingang van ►C1 20 juli 2024 ◄ ."}],"actor":{"text":"Manufacturer of machinery or related product within the scope of the cited provision; the manufacturer's authorised representative may fulfil this obligation on behalf and under the responsibility of the manufacturer where specified in the mandate (Annex IX point 8).","evidenceIds":["e1","e2"]},"action":{"text":"Affix required CE marking and, under responsibility of notified body referred to in point 3.1, its identification number to each individual product satisfying applicable Regulation requirements.","evidenceIds":["e1"]},"conditions":[{"text":"Full quality assurance module H; product satisfies applicable requirements.","evidenceIds":["e1"]},{"text":"The identification number is affixed by the notified body itself, or by the manufacturer or its authorised representative following the instructions of the notified body (Article 24(3)).","evidenceIds":["e3"]}],"exceptions":[{"text":"Where marking on the machinery or related product is not possible or not warranted because of its nature, the CE marking is affixed to the packaging and to the accompanying documents (Article 24(1)).","evidenceIds":["e4"]}],"timing":[{"text":"The CE marking is affixed before the machinery or related product is placed on the market or put into service (Article 24(2)).","evidenceIds":["e5"]},{"text":"Not yet applicable: applies from 20 January 2027 (Regulation (EU) 2023/1230, Article 54; date as corrected by corrigendum C1). Directive 2006/42/EC is repealed from that same day (Article 51(2)).","evidenceIds":["e6","e7","e8"]},{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with Directive 2006/42/EC before 20 January 2027 (Article 52(1)).","evidenceIds":["e9"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","General application of Regulation (EU) 2023/1230 is 20 January 2027, subject to exceptions and transitional provisions. Manufacturer duties are not automatically site employer duties. No executable rule.","LR5 improvement 2026-12-26: actor now records that Annex IX point 8 allows the authorised representative to fulfil the point 5 obligations on behalf and under the responsibility of the manufacturer where the mandate specifies them."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-01-20","evidenceIds":["e6","e10","e11","e12","e7"],"note":"Regulation (EU) 2023/1230 applies from 20 January 2027 (Article 54, second paragraph; date as corrected by corrigendum C1). The rule in this record (Annex IX point 5.1 and Article 24) is not among the provisions that Article 54 lets apply earlier. The archived consolidation of 27 July 2026 shows the quoted rule as original text, not as a later amendment. Future rule: not yet applicable on 26 December 2026."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-a4879ef2-342b-4c33-9ef3-51e3899d1c7d

- inputSha256: `db56e5c3d4c07d1498dfc32fea60c43b47d73897b1b0f07551d7c39a56b7a7b2`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-f1cf743e40b136bc2d0e9af5 (context), eu-machinery-regulation-2023-1230/p-fc53959bd4cf97f1a57c02f1 (cited), eu-machinery-regulation-2023-1230/p-8c2baed394c540d0c3698fd5 (context), eu-machinery-regulation-2023-1230/p-20dcd5e1902bd61cb845a859 (context), eu-machinery-regulation-2023-1230/p-eb2dacab1225dd1cdf18d9f5 (cited), eu-machinery-regulation-2023-1230/p-2bee6b0adce3fb4132cc4c12 (context), eu-machinery-regulation-2023-1230/p-6d8be7600869dad41c8bf733 (context), eu-machinery-regulation-2023-1230/p-881ea47ad6e5f0df438c12d7 (cited), eu-machinery-regulation-2023-1230/p-d6a1a4ba6c326a940f10c3fb (context), eu-machinery-regulation-2023-1230/p-ab77056e3d31317fb839b4f1 (context), eu-machinery-regulation-2023-1230/p-a06daab11490f2b92f419673 (cited), eu-machinery-regulation-2023-1230/p-675aef8eeba53e2d08597e00 (cited), eu-machinery-regulation-2023-1230/p-db41a88cfdc049dcde96a703 (context), eu-machinery-regulation-2023-1230/p-134b4650c569fd5d76d35979 (cited), eu-machinery-regulation-2023-1230/p-909fa74a6da28427fa26b1fa (context), eu-machinery-regulation-2023-1230/p-58f086783b2cfe1429105f78 (context), eu-machinery-regulation-2023-1230/p-26ead602469a1923ba8f064a (cited), eu-machinery-regulation-2023-1230/p-bd60525390b43d8906f5cfe8 (cited), eu-machinery-regulation-2023-1230/p-8dbdb43dfa2c698735a02715 (cited), eu-machinery-regulation-2023-1230/p-fb3129196997b68653a6d98c (cited), eu-machinery-regulation-2023-1230/p-676ea451ad11fabc340aa6e3 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a4879ef2-342b-4c33-9ef3-51e3899d1c7d","kind":"obligation","title":"Regulation (EU) 2023/1230, Annex III point 1.2.4.1: stop commands take priority over start commands (applies from 20 January 2027)","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-fc53959bd4cf97f1a57c02f1","quote":"De stopopdracht aan de machine of het verwante product moet voorrang hebben op startopdrachten."},{"id":"e2","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-eb2dacab1225dd1cdf18d9f5","quote":"Punt 1.2.4 is niet van toepassing op de verplaatsingsfunctie."},{"id":"e3","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-881ea47ad6e5f0df438c12d7","quote":"De verplichtingen die zijn vervat in de essentiële veiligheids- en gezondheidseisen zijn alleen van toepassing indien het gevaar in kwestie bij de betrokken machine of het betrokken verwante product aanwezig is wanneer die machine of dat product op de door de fabrikant bedoelde wijze, dan wel in voorzienbare abnormale omstandigheden wordt gebruikt."},{"id":"e4","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-881ea47ad6e5f0df438c12d7","quote":"De in deze bijlage vermelde essentiële veiligheids- en gezondheidseisen zijn dwingend; gezien de stand van de techniek is het evenwel mogelijk dat de daarin gestelde doelen niet kunnen worden bereikt. In dat geval moeten die doelstellingen bij het ontwerp en de bouw van de machine of het verwante product zoveel mogelijk worden nagestreefd."},{"id":"e5","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a06daab11490f2b92f419673","quote":"Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ .\nDe volgende artikelen zijn evenwel van toepassing met ingang van de volgende data:\na)\nde artikelen 26 tot en met 42 met ingang van ►C1 20 januari 2024 ◄ ;"},{"id":"e6","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-134b4650c569fd5d76d35979","quote":"Rectificatie, PB L 169, 4.7.2023, blz. 35 ((EU) 2023/1230)"},{"id":"e7","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-26ead602469a1923ba8f064a","quote":"Richtlijn 2006/42/EG wordt met ingang van ►C1 20 januari 2027 ◄ ingetrokken."},{"id":"e8","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-bd60525390b43d8906f5cfe8","quote":"De lidstaten belemmeren niet dat producten die vóór ►C1 20 januari 2027 ◄ overeenkomstig Richtlijn 2006/42/EG in de handel zijn gebracht, op de markt worden aangeboden."},{"id":"e9","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-675aef8eeba53e2d08597e00","quote":"artikel 50, lid 1, met ingang van ►C1 20 oktober 2026 ◄ ;"},{"id":"e10","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-8dbdb43dfa2c698735a02715","quote":"artikel 6, lid 7, en de artikelen 48 en 52 met ingang van ►C1 19 juli 2023 ◄ ;"},{"id":"e11","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-fb3129196997b68653a6d98c","quote":"artikel 6, leden 2 tot en met 6, lid 8 en lid 11, artikel 47 en artikel 53, lid 3, met ingang van ►C1 20 juli 2024 ◄ ."}],"actor":{"text":"Manufacturer designing machinery controls","evidenceIds":["e1"]},"action":{"text":"Ensure stop commands take priority over start commands.","evidenceIds":["e1"]},"conditions":[{"text":"Applies only where the hazard concerned is present when the machinery or related product is used as intended by the manufacturer or in foreseeable abnormal circumstances (Annex III Part B point 2).","evidenceIds":["e3"]}],"exceptions":[{"text":"Point 1.2.4 (stopping) does not apply to the travel function of machinery (Annex III point 3.3.3).","evidenceIds":["e2"]},{"text":"Where the state of the art does not allow the objective to be met, it must be pursued as far as possible in the design and construction of the machinery or related product (Annex III Part B point 3).","evidenceIds":["e4"]}],"timing":[{"text":"Not yet applicable: applies from 20 January 2027 (Regulation (EU) 2023/1230, Article 54; date as corrected by corrigendum C1). Directive 2006/42/EC is repealed from that same day (Article 51(2)).","evidenceIds":["e5","e6","e7"]},{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with Directive 2006/42/EC before 20 January 2027 (Article 52(1)).","evidenceIds":["e8"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","General application of Regulation (EU) 2023/1230 is 20 January 2027, subject to exceptions and transitional provisions. Manufacturer duties are not automatically site employer duties. No executable rule.","LR5 improvement 2026-12-26: added the Annex III point 3.3.3 exception: point 1.2.4, which contains this requirement, does not apply to the travel function; point 3.3.3 sets separate slowing-down, stopping, braking and parking requirements for self-propelled machinery."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-01-20","evidenceIds":["e5","e9","e10","e11","e6"],"note":"Regulation (EU) 2023/1230 applies from 20 January 2027 (Article 54, second paragraph; date as corrected by corrigendum C1). The rule in this record (Annex III point 1.2.4.1) is not among the provisions that Article 54 lets apply earlier. The archived consolidation of 27 July 2026 shows the quoted rule as original text, not as a later amendment. Future rule: not yet applicable on 26 December 2026."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-a5dd84a4-3788-46a1-8884-2e770553c1d9

- inputSha256: `bd2abb9341895d8f79e4f93948f58ac88b547ebfd1cefc509269646210f4a05a`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-49d3530850faec79943018a5 (context), eu-machinery-regulation-2023-1230/p-b3ad709470042de5f5b142d1 (cited), eu-machinery-regulation-2023-1230/p-3e3e9852e8b16d78265f85ec (context), eu-machinery-regulation-2023-1230/p-f0dc3b14c6d2a25cd24c4bb3 (context), eu-machinery-regulation-2023-1230/p-f37b26ad2cd5044b3162bb03 (cited), eu-machinery-regulation-2023-1230/p-bca7cd1444230586cce761ad (context), eu-machinery-regulation-2023-1230/p-6d8be7600869dad41c8bf733 (context), eu-machinery-regulation-2023-1230/p-881ea47ad6e5f0df438c12d7 (cited), eu-machinery-regulation-2023-1230/p-d6a1a4ba6c326a940f10c3fb (context), eu-machinery-regulation-2023-1230/p-ab77056e3d31317fb839b4f1 (context), eu-machinery-regulation-2023-1230/p-a06daab11490f2b92f419673 (cited), eu-machinery-regulation-2023-1230/p-675aef8eeba53e2d08597e00 (cited), eu-machinery-regulation-2023-1230/p-db41a88cfdc049dcde96a703 (context), eu-machinery-regulation-2023-1230/p-134b4650c569fd5d76d35979 (cited), eu-machinery-regulation-2023-1230/p-909fa74a6da28427fa26b1fa (context), eu-machinery-regulation-2023-1230/p-58f086783b2cfe1429105f78 (context), eu-machinery-regulation-2023-1230/p-26ead602469a1923ba8f064a (cited), eu-machinery-regulation-2023-1230/p-bd60525390b43d8906f5cfe8 (cited), eu-machinery-regulation-2023-1230/p-8dbdb43dfa2c698735a02715 (cited), eu-machinery-regulation-2023-1230/p-fb3129196997b68653a6d98c (cited), eu-machinery-regulation-2023-1230/p-676ea451ad11fabc340aa6e3 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a5dd84a4-3788-46a1-8884-2e770553c1d9","kind":"obligation","title":"Regulation (EU) 2023/1230, Annex III point 4.1.2.6(c): lifted loads must not leave their path dangerously or fall freely unexpectedly (applies from 20 January 2027)","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-b3ad709470042de5f5b142d1","quote":"Machines en verwante producten moeten zo zijn ontworpen en gebouwd dat de lasten niet op gevaarlijke wijze uit hun baan of onverwachts in een vrije val kunnen geraken, zelfs niet wanneer de krachtbron geheel of gedeeltelijk uitvalt of wanneer de bediener ophoudt de machine te bedienen."},{"id":"e2","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-f37b26ad2cd5044b3162bb03","quote":"Machines of verwante producten waaraan risico’s in verband met hijs- of hefverrichtingen verbonden zijn, moeten aan alle in dit hoofdstuk opgenomen relevante essentiële veiligheids- en gezondheidseisen voldoen (zie Algemene beginselen, punt 4)."},{"id":"e3","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-881ea47ad6e5f0df438c12d7","quote":"De verplichtingen die zijn vervat in de essentiële veiligheids- en gezondheidseisen zijn alleen van toepassing indien het gevaar in kwestie bij de betrokken machine of het betrokken verwante product aanwezig is wanneer die machine of dat product op de door de fabrikant bedoelde wijze, dan wel in voorzienbare abnormale omstandigheden wordt gebruikt."},{"id":"e4","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-881ea47ad6e5f0df438c12d7","quote":"De in deze bijlage vermelde essentiële veiligheids- en gezondheidseisen zijn dwingend; gezien de stand van de techniek is het evenwel mogelijk dat de daarin gestelde doelen niet kunnen worden bereikt. In dat geval moeten die doelstellingen bij het ontwerp en de bouw van de machine of het verwante product zoveel mogelijk worden nagestreefd."},{"id":"e5","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a06daab11490f2b92f419673","quote":"Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ .\nDe volgende artikelen zijn evenwel van toepassing met ingang van de volgende data:\na)\nde artikelen 26 tot en met 42 met ingang van ►C1 20 januari 2024 ◄ ;"},{"id":"e6","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-134b4650c569fd5d76d35979","quote":"Rectificatie, PB L 169, 4.7.2023, blz. 35 ((EU) 2023/1230)"},{"id":"e7","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-26ead602469a1923ba8f064a","quote":"Richtlijn 2006/42/EG wordt met ingang van ►C1 20 januari 2027 ◄ ingetrokken."},{"id":"e8","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-bd60525390b43d8906f5cfe8","quote":"De lidstaten belemmeren niet dat producten die vóór ►C1 20 januari 2027 ◄ overeenkomstig Richtlijn 2006/42/EG in de handel zijn gebracht, op de markt worden aangeboden."},{"id":"e9","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-675aef8eeba53e2d08597e00","quote":"artikel 50, lid 1, met ingang van ►C1 20 oktober 2026 ◄ ;"},{"id":"e10","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-8dbdb43dfa2c698735a02715","quote":"artikel 6, lid 7, en de artikelen 48 en 52 met ingang van ►C1 19 juli 2023 ◄ ;"},{"id":"e11","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-fb3129196997b68653a6d98c","quote":"artikel 6, leden 2 tot en met 6, lid 8 en lid 11, artikel 47 en artikel 53, lid 3, met ingang van ►C1 20 juli 2024 ◄ ."}],"actor":{"text":"Manufacturer of machinery or related products presenting hazards due to lifting operations (Annex III Part 4).","evidenceIds":["e1","e2"]},"action":{"text":"Design and build machinery so loads cannot dangerously leave their path or unexpectedly free-fall, even during total or partial power failure or when the operator ceases operating the machinery.","evidenceIds":["e1"]},"conditions":[{"text":"Applies only where the hazard concerned is present when the machinery or related product is used as intended by the manufacturer or in foreseeable abnormal circumstances (Annex III Part B point 2).","evidenceIds":["e3"]}],"exceptions":[{"text":"Where the state of the art does not allow the objective to be met, it must be pursued as far as possible in the design and construction of the machinery or related product (Annex III Part B point 3).","evidenceIds":["e4"]}],"timing":[{"text":"Not yet applicable: applies from 20 January 2027 (Regulation (EU) 2023/1230, Article 54; date as corrected by corrigendum C1). Directive 2006/42/EC is repealed from that same day (Article 51(2)).","evidenceIds":["e5","e6","e7"]},{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with Directive 2006/42/EC before 20 January 2027 (Article 52(1)).","evidenceIds":["e8"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","General application of Regulation (EU) 2023/1230 is 20 January 2027, subject to exceptions and transitional provisions. Manufacturer duties are not automatically site employer duties. No executable rule.","LR5 improvement 2026-12-26: actor narrowed to machinery or related products presenting hazards due to lifting operations, the scope of Annex III Part 4 in which this requirement sits."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-01-20","evidenceIds":["e5","e9","e10","e11","e6"],"note":"Regulation (EU) 2023/1230 applies from 20 January 2027 (Article 54, second paragraph; date as corrected by corrigendum C1). The rule in this record (Annex III point 4.1.2.6(c)) is not among the provisions that Article 54 lets apply earlier. The archived consolidation of 27 July 2026 shows the quoted rule as original text, not as a later amendment. Future rule: not yet applicable on 26 December 2026."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-c47f3906-5a92-4b74-b7c3-6db941cd3e05

- inputSha256: `f1821886ca6ff079674ee4a6d04736b52bec25910a5e56871bbfb302690e9f19`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-98d75ac565ee3794e32b435b (context), eu-clp-regulation-1272-2008/p-58e21344c233abde8bba2a84 (cited), eu-clp-regulation-1272-2008/p-af18768253bcb0e06e2b3c44 (context), eu-clp-regulation-1272-2008/p-fcea58a5d5161bddbcda9896 (context), eu-clp-regulation-1272-2008/p-fc8669b6ef85d0eb21d5dd64 (cited), eu-clp-regulation-1272-2008/p-283f8eb5c360f989c5bb1649 (context), eu-clp-regulation-1272-2008/p-f6d19ee175f54fe6a7e9e417 (cited), eu-clp-regulation-1272-2008/p-405a94abb1020db31e984abe (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c47f3906-5a92-4b74-b7c3-6db941cd3e05","kind":"obligation","title":"CLP Annex I 2.15.3: label elements for organic peroxides types A to F; none are assigned to type G","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-58e21344c233abde8bba2a84","quote":"Voor stoffen en mengsels die aan de criteria voor indeling in deze gevarenklasse voldoen, worden de in tabel 2.15.1 vermelde etiketteringselementen gebruikt."},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-fc8669b6ef85d0eb21d5dd64","quote":"Aan type G zijn geen gevarenvoorlichtingselementen toegewezen, het type komt aan bod in verband met eigenschappen die behoren tot andere gevarenklassen."},{"id":"e3","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-f6d19ee175f54fe6a7e9e417","quote":"02008R1272 — NL — 01.07.2026 — 031.001"},{"id":"e4","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-f6d19ee175f54fe6a7e9e417","quote":"►M12 | VERORDENING (EU) 2016/918 VAN DE COMMISSIE van 19 mei 2016 | L 156 | 1 | 14.6.2016"}],"actor":{"text":"Supplier responsible for hazard communication.","evidenceIds":["e1"]},"action":{"text":"Use the applicable table 2.15.1 label elements for already classified organic peroxides.","evidenceIds":["e1"]},"exceptions":[{"text":"Type G: no hazard communication elements are assigned to it in this class. It is considered for properties belonging to other hazard classes.","evidenceIds":["e2"]}],"limitations":["Do not independently determine type, control temperature or storage conditions; use authoritative SDS and specialist advice.","Archived consolidated wording only; authentic publication, later amendments and company applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-07-01","evidenceIds":["e3","e4"],"note":"Date of the archived consolidated text of Regulation (EC) No 1272/2008, which holds this wording as it stood on 1 July 2026. The quoted sentence is original text (mark B), but the duty rests on the label elements in table 2.15.1, and that table in its present form comes from Regulation (EU) 2016/918 (M12, published 14 June 2016). The start clause of this act is not archived, so the rule may have applied before 1 July 2026 in the same or an earlier wording."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### eu-machinery-regulation-2023-1230 p-e0e7c4d43016511e1fcd5b60 (context by lk-11630e36-bba3-4346-8dbc-c8a121a3b157, lk-5176bc70-3b01-4696-9d8e-68c44f03f09b)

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

### eu-machinery-regulation-2023-1230 p-f1cf743e40b136bc2d0e9af5 (cited by lk-11630e36-bba3-4346-8dbc-c8a121a3b157, lk-5176bc70-3b01-4696-9d8e-68c44f03f09b, lk-9b486c27-265b-4d86-b1b4-805218d4a9ea, lk-a4879ef2-342b-4c33-9ef3-51e3899d1c7d)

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

### eu-machinery-regulation-2023-1230 p-fc53959bd4cf97f1a57c02f1 (cited by lk-11630e36-bba3-4346-8dbc-c8a121a3b157, lk-5176bc70-3b01-4696-9d8e-68c44f03f09b, lk-9b486c27-265b-4d86-b1b4-805218d4a9ea, lk-a4879ef2-342b-4c33-9ef3-51e3899d1c7d)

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

### eu-machinery-regulation-2023-1230 p-a690196d8972b0405c74ec13 (cited by lk-11630e36-bba3-4346-8dbc-c8a121a3b157, lk-15a0a9ba-0657-4722-9fb5-c508c01f9acd, lk-5176bc70-3b01-4696-9d8e-68c44f03f09b)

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

### eu-machinery-regulation-2023-1230 p-20dcd5e1902bd61cb845a859 (cited by lk-11630e36-bba3-4346-8dbc-c8a121a3b157, lk-15a0a9ba-0657-4722-9fb5-c508c01f9acd, lk-5176bc70-3b01-4696-9d8e-68c44f03f09b, lk-9b486c27-265b-4d86-b1b4-805218d4a9ea, lk-a4879ef2-342b-4c33-9ef3-51e3899d1c7d)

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

### eu-machinery-regulation-2023-1230 p-eb2dacab1225dd1cdf18d9f5 (cited by lk-11630e36-bba3-4346-8dbc-c8a121a3b157, lk-5176bc70-3b01-4696-9d8e-68c44f03f09b, lk-9b486c27-265b-4d86-b1b4-805218d4a9ea, lk-a4879ef2-342b-4c33-9ef3-51e3899d1c7d)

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

### eu-machinery-regulation-2023-1230 p-071c4f0f1431045f864da891 (context by lk-11630e36-bba3-4346-8dbc-c8a121a3b157, lk-5176bc70-3b01-4696-9d8e-68c44f03f09b)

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

### eu-machinery-regulation-2023-1230 p-e0997c81a3bb7aaf14b72f41 (cited by lk-11630e36-bba3-4346-8dbc-c8a121a3b157, lk-5176bc70-3b01-4696-9d8e-68c44f03f09b)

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

### eu-machinery-regulation-2023-1230 p-1647c3661d5181b098282cca (context by lk-11630e36-bba3-4346-8dbc-c8a121a3b157, lk-15a0a9ba-0657-4722-9fb5-c508c01f9acd, lk-5176bc70-3b01-4696-9d8e-68c44f03f09b)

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

### eu-machinery-regulation-2023-1230 p-6d8be7600869dad41c8bf733 (cited by lk-11630e36-bba3-4346-8dbc-c8a121a3b157, lk-15a0a9ba-0657-4722-9fb5-c508c01f9acd, lk-5176bc70-3b01-4696-9d8e-68c44f03f09b, lk-9b486c27-265b-4d86-b1b4-805218d4a9ea, lk-9d5d86bd-2881-4210-aa5c-1048a453af04, lk-a4879ef2-342b-4c33-9ef3-51e3899d1c7d, lk-a5dd84a4-3788-46a1-8884-2e770553c1d9)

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

### eu-machinery-regulation-2023-1230 p-881ea47ad6e5f0df438c12d7 (cited by lk-11630e36-bba3-4346-8dbc-c8a121a3b157, lk-15a0a9ba-0657-4722-9fb5-c508c01f9acd, lk-5176bc70-3b01-4696-9d8e-68c44f03f09b, lk-9b486c27-265b-4d86-b1b4-805218d4a9ea, lk-9d5d86bd-2881-4210-aa5c-1048a453af04, lk-a4879ef2-342b-4c33-9ef3-51e3899d1c7d, lk-a5dd84a4-3788-46a1-8884-2e770553c1d9)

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

### eu-machinery-regulation-2023-1230 p-d6a1a4ba6c326a940f10c3fb (cited by lk-11630e36-bba3-4346-8dbc-c8a121a3b157, lk-15a0a9ba-0657-4722-9fb5-c508c01f9acd, lk-5176bc70-3b01-4696-9d8e-68c44f03f09b, lk-9b486c27-265b-4d86-b1b4-805218d4a9ea, lk-9d5d86bd-2881-4210-aa5c-1048a453af04, lk-a4879ef2-342b-4c33-9ef3-51e3899d1c7d, lk-a5dd84a4-3788-46a1-8884-2e770553c1d9)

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

### eu-machinery-regulation-2023-1230 p-ab77056e3d31317fb839b4f1 (context by lk-11630e36-bba3-4346-8dbc-c8a121a3b157, lk-15a0a9ba-0657-4722-9fb5-c508c01f9acd, lk-5176bc70-3b01-4696-9d8e-68c44f03f09b, lk-9167ba0e-67cf-4fc6-a0e3-c2d8ab56dbf9, lk-9b486c27-265b-4d86-b1b4-805218d4a9ea, lk-9d5d86bd-2881-4210-aa5c-1048a453af04, lk-9fbdb501-15c7-45f4-9892-c4aa5bbcb7a3, lk-a00f1f3a-d685-48c7-81bd-1ed14e464cc9, lk-a4879ef2-342b-4c33-9ef3-51e3899d1c7d, lk-a5dd84a4-3788-46a1-8884-2e770553c1d9)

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

### eu-machinery-regulation-2023-1230 p-a06daab11490f2b92f419673 (cited by lk-11630e36-bba3-4346-8dbc-c8a121a3b157, lk-15a0a9ba-0657-4722-9fb5-c508c01f9acd, lk-5176bc70-3b01-4696-9d8e-68c44f03f09b, lk-9167ba0e-67cf-4fc6-a0e3-c2d8ab56dbf9, lk-9b486c27-265b-4d86-b1b4-805218d4a9ea, lk-9d5d86bd-2881-4210-aa5c-1048a453af04, lk-9fbdb501-15c7-45f4-9892-c4aa5bbcb7a3, lk-a00f1f3a-d685-48c7-81bd-1ed14e464cc9, lk-a4879ef2-342b-4c33-9ef3-51e3899d1c7d, lk-a5dd84a4-3788-46a1-8884-2e770553c1d9)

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

### eu-machinery-regulation-2023-1230 p-675aef8eeba53e2d08597e00 (cited by lk-11630e36-bba3-4346-8dbc-c8a121a3b157, lk-15a0a9ba-0657-4722-9fb5-c508c01f9acd, lk-5176bc70-3b01-4696-9d8e-68c44f03f09b, lk-9167ba0e-67cf-4fc6-a0e3-c2d8ab56dbf9, lk-9b486c27-265b-4d86-b1b4-805218d4a9ea, lk-9d5d86bd-2881-4210-aa5c-1048a453af04, lk-9fbdb501-15c7-45f4-9892-c4aa5bbcb7a3, lk-a00f1f3a-d685-48c7-81bd-1ed14e464cc9, lk-a4879ef2-342b-4c33-9ef3-51e3899d1c7d, lk-a5dd84a4-3788-46a1-8884-2e770553c1d9)

```text
artikel 50, lid 1, met ingang van ►C1 20 oktober 2026 ◄ ;
c)
```

### eu-machinery-regulation-2023-1230 p-db41a88cfdc049dcde96a703 (cited by lk-11630e36-bba3-4346-8dbc-c8a121a3b157, lk-15a0a9ba-0657-4722-9fb5-c508c01f9acd, lk-5176bc70-3b01-4696-9d8e-68c44f03f09b, lk-9167ba0e-67cf-4fc6-a0e3-c2d8ab56dbf9, lk-9b486c27-265b-4d86-b1b4-805218d4a9ea, lk-9d5d86bd-2881-4210-aa5c-1048a453af04, lk-9fbdb501-15c7-45f4-9892-c4aa5bbcb7a3, lk-a00f1f3a-d685-48c7-81bd-1ed14e464cc9, lk-a4879ef2-342b-4c33-9ef3-51e3899d1c7d, lk-a5dd84a4-3788-46a1-8884-2e770553c1d9)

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

### eu-machinery-regulation-2023-1230 p-134b4650c569fd5d76d35979 (cited by lk-11630e36-bba3-4346-8dbc-c8a121a3b157, lk-15a0a9ba-0657-4722-9fb5-c508c01f9acd, lk-5176bc70-3b01-4696-9d8e-68c44f03f09b, lk-9167ba0e-67cf-4fc6-a0e3-c2d8ab56dbf9, lk-9b486c27-265b-4d86-b1b4-805218d4a9ea, lk-9d5d86bd-2881-4210-aa5c-1048a453af04, lk-9fbdb501-15c7-45f4-9892-c4aa5bbcb7a3, lk-a00f1f3a-d685-48c7-81bd-1ed14e464cc9, lk-a4879ef2-342b-4c33-9ef3-51e3899d1c7d, lk-a5dd84a4-3788-46a1-8884-2e770553c1d9)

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

### eu-machinery-regulation-2023-1230 p-909fa74a6da28427fa26b1fa (context by lk-11630e36-bba3-4346-8dbc-c8a121a3b157, lk-15a0a9ba-0657-4722-9fb5-c508c01f9acd, lk-5176bc70-3b01-4696-9d8e-68c44f03f09b, lk-9167ba0e-67cf-4fc6-a0e3-c2d8ab56dbf9, lk-9b486c27-265b-4d86-b1b4-805218d4a9ea, lk-9d5d86bd-2881-4210-aa5c-1048a453af04, lk-9fbdb501-15c7-45f4-9892-c4aa5bbcb7a3, lk-a00f1f3a-d685-48c7-81bd-1ed14e464cc9, lk-a4879ef2-342b-4c33-9ef3-51e3899d1c7d, lk-a5dd84a4-3788-46a1-8884-2e770553c1d9)

```text
Artikel 1
Onderwerp
In deze verordening worden gezondheids- en veiligheidseisen vastgesteld voor het ontwerp en de bouw van machines, verwante producten en niet voltooide machines opdat deze op de markt kunnen worden aangeboden en in bedrijf kunnen worden gesteld, terwijl tegelijkertijd een hoog niveau van bescherming van de gezondheid en veiligheid van personen, met name consumenten en professionele gebruikers, en indien passend huisdieren en eigendommen, alsook in voorkomend geval van het milieu wordt gewaarborgd. In deze verordening worden ook voorschriften vastgesteld voor het vrije verkeer van producten die binnen het toepassingsgebied van deze verordening vallen, in de Unie.
```

### eu-machinery-regulation-2023-1230 p-58f086783b2cfe1429105f78 (context by lk-11630e36-bba3-4346-8dbc-c8a121a3b157, lk-15a0a9ba-0657-4722-9fb5-c508c01f9acd, lk-5176bc70-3b01-4696-9d8e-68c44f03f09b, lk-9167ba0e-67cf-4fc6-a0e3-c2d8ab56dbf9, lk-9b486c27-265b-4d86-b1b4-805218d4a9ea, lk-9d5d86bd-2881-4210-aa5c-1048a453af04, lk-a00f1f3a-d685-48c7-81bd-1ed14e464cc9, lk-a4879ef2-342b-4c33-9ef3-51e3899d1c7d, lk-a5dd84a4-3788-46a1-8884-2e770553c1d9)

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

### eu-machinery-regulation-2023-1230 p-26ead602469a1923ba8f064a (cited by lk-11630e36-bba3-4346-8dbc-c8a121a3b157, lk-15a0a9ba-0657-4722-9fb5-c508c01f9acd, lk-5176bc70-3b01-4696-9d8e-68c44f03f09b, lk-9167ba0e-67cf-4fc6-a0e3-c2d8ab56dbf9, lk-9b486c27-265b-4d86-b1b4-805218d4a9ea, lk-9d5d86bd-2881-4210-aa5c-1048a453af04, lk-a00f1f3a-d685-48c7-81bd-1ed14e464cc9, lk-a4879ef2-342b-4c33-9ef3-51e3899d1c7d, lk-a5dd84a4-3788-46a1-8884-2e770553c1d9)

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

### eu-machinery-regulation-2023-1230 p-bd60525390b43d8906f5cfe8 (cited by lk-11630e36-bba3-4346-8dbc-c8a121a3b157, lk-15a0a9ba-0657-4722-9fb5-c508c01f9acd, lk-5176bc70-3b01-4696-9d8e-68c44f03f09b, lk-9167ba0e-67cf-4fc6-a0e3-c2d8ab56dbf9, lk-9b486c27-265b-4d86-b1b4-805218d4a9ea, lk-9d5d86bd-2881-4210-aa5c-1048a453af04, lk-a00f1f3a-d685-48c7-81bd-1ed14e464cc9, lk-a4879ef2-342b-4c33-9ef3-51e3899d1c7d, lk-a5dd84a4-3788-46a1-8884-2e770553c1d9)

```text
Artikel 52
Overgangsbepalingen
1.
De lidstaten belemmeren niet dat producten die vóór ►C1 20 januari 2027 ◄ overeenkomstig Richtlijn 2006/42/EG in de handel zijn gebracht, op de markt worden aangeboden. Hoofdstuk VI van deze verordening is echter met ingang van ►C1 19 juli 2023 ◄ in plaats van artikel 11 van Richtlijn 2006/42/EG van overeenkomstige toepassing op dergelijke producten, met inbegrip van producten waarvoor al een procedure overeenkomstig dat artikel is ingeleid.
2.
Certificaten van EG-typeonderzoek en goedkeuringsbesluiten die overeenkomstig artikel 12 van Richtlijn 2006/42/EG zijn afgegeven, blijven geldig totdat zij verstrijken.
```

### eu-machinery-regulation-2023-1230 p-8dbdb43dfa2c698735a02715 (cited by lk-11630e36-bba3-4346-8dbc-c8a121a3b157, lk-15a0a9ba-0657-4722-9fb5-c508c01f9acd, lk-5176bc70-3b01-4696-9d8e-68c44f03f09b, lk-9167ba0e-67cf-4fc6-a0e3-c2d8ab56dbf9, lk-9b486c27-265b-4d86-b1b4-805218d4a9ea, lk-9d5d86bd-2881-4210-aa5c-1048a453af04, lk-9fbdb501-15c7-45f4-9892-c4aa5bbcb7a3, lk-a00f1f3a-d685-48c7-81bd-1ed14e464cc9, lk-a4879ef2-342b-4c33-9ef3-51e3899d1c7d, lk-a5dd84a4-3788-46a1-8884-2e770553c1d9)

```text
artikel 6, lid 7, en de artikelen 48 en 52 met ingang van ►C1 19 juli 2023 ◄ ;
d)
```

### eu-machinery-regulation-2023-1230 p-fb3129196997b68653a6d98c (cited by lk-11630e36-bba3-4346-8dbc-c8a121a3b157, lk-15a0a9ba-0657-4722-9fb5-c508c01f9acd, lk-5176bc70-3b01-4696-9d8e-68c44f03f09b, lk-9167ba0e-67cf-4fc6-a0e3-c2d8ab56dbf9, lk-9b486c27-265b-4d86-b1b4-805218d4a9ea, lk-9d5d86bd-2881-4210-aa5c-1048a453af04, lk-9fbdb501-15c7-45f4-9892-c4aa5bbcb7a3, lk-a00f1f3a-d685-48c7-81bd-1ed14e464cc9, lk-a4879ef2-342b-4c33-9ef3-51e3899d1c7d, lk-a5dd84a4-3788-46a1-8884-2e770553c1d9)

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

### eu-machinery-regulation-2023-1230 p-676ea451ad11fabc340aa6e3 (context by lk-11630e36-bba3-4346-8dbc-c8a121a3b157, lk-15a0a9ba-0657-4722-9fb5-c508c01f9acd, lk-5176bc70-3b01-4696-9d8e-68c44f03f09b, lk-9167ba0e-67cf-4fc6-a0e3-c2d8ab56dbf9, lk-9b486c27-265b-4d86-b1b4-805218d4a9ea, lk-9d5d86bd-2881-4210-aa5c-1048a453af04, lk-9fbdb501-15c7-45f4-9892-c4aa5bbcb7a3, lk-a00f1f3a-d685-48c7-81bd-1ed14e464cc9, lk-a4879ef2-342b-4c33-9ef3-51e3899d1c7d, lk-a5dd84a4-3788-46a1-8884-2e770553c1d9)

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

### eu-clp-regulation-1272-2008 p-61cd2a31e9b52b3136954791 (context by lk-22340a39-f583-4649-94a1-649b9e6f085e)

```text
Artikel 3
Gevaarlijke stoffen en mengsels en specificatie van de gevarenklassen
Een stof of mengsel waarvoor de criteria voor fysische gevaren, gezondheidsgevaren of milieugevaren van de delen 2 tot en met 5 van bijlage I vervuld zijn, is gevaarlijk en wordt ingedeeld in de toepasselijke gevarenklassen van die bijlage.
Indien in bijlage I de gevarenklassen onderverdeeld zijn op grond van de blootstellingsroute of de aard van de effecten, wordt de stof of het mengsel volgens die onderverdeling ingedeeld.
```

### eu-clp-regulation-1272-2008 p-d96e06a8aeaa6bdf07a449d1 (cited by lk-22340a39-f583-4649-94a1-649b9e6f085e)

```text
Artikel 4
Algemene indelings-, etiketterings- en verpakkingsverplichtingen
1. Fabrikanten, importeurs en downstreamgebruikers delen stoffen en mengsels in overeenkomstig titel II alvorens zij ze in de handel brengen.
2. Onverminderd de in lid 1 bedoelde verplichtingen, delen fabrikanten, producenten van voorwerpen en importeurs stoffen die niet op de markt verkrijgbaar zijn in overeenkomstig titel II:
a) indien een stof op grond van artikel 6, artikel 7, lid 1 of lid 5, artikel 17 of artikel 18 van Verordening (EG) nr. 1907/2006 moet worden geregistreerd;
b) indien een stof op grond van artikel 7, lid 2, of artikel 9 van Verordening (EG) nr. 1907/2006 moet worden aangemeld.
▼M37
3. Indien voor een stof een geharmoniseerde indeling en etikettering overeenkomstig titel V geldt op grond van een vermelding in deel 3 van bijlage VI wordt de stof overeenkomstig die vermelding ingedeeld en wordt de indeling van de stof overeenkomstig titel II voor de onder die vermelding vallende gevarenklassen, onderverdelingen, of vormen of fysische toestanden niet bepaald.
De geharmoniseerde indeling van die stof is van toepassing op alle vormen of fysische toestanden ervan, tenzij een vermelding in deel 3 van bijlage VI bepaalt dat een geharmoniseerde indeling van toepassing is op een specifieke vorm of fysische toestand van die stof.
Wanneer de stof echter ook binnen een of meer gevarenklassen of onderverdelingen daarvan valt of zich in een vorm of fysische toestand bevindt die niet onder een vermelding in bijlage VI, deel 3, valt, wordt voor die gevarenklassen, onderverdelingen en vormen of fysische toestanden de indeling van die stof bepaald overeenkomstig titel II.
▼B
4. Indien een stof of mengsel als gevaarlijk is ingedeeld, zorgen de leveranciers ervoor dat die stof of dat mengsel geëtiketteerd en verpakt wordt overeenkomstig de titels III en IV voordat zij het in de handel brengen.
5. Bij het vervullen van hun verantwoordelijkheden als bedoeld in lid 4, kunnen distributeurs de indeling van een stof of mengsel gebruiken zoals die overeenkomstig titel II door een actor in de toeleveringsketen is bepaald.
6. Bij het vervullen van hun verantwoordelijkheden als bedoeld in de leden 1 en 4, kunnen downstreamgebruikers de indeling van een stof of mengsel gebruiken zoals die overeenkomstig titel II door een actor in de toeleveringsketen is bepaald, mits zij de samenstelling van de stof of het mengsel niet wijzigen.
7. Een mengsel als bedoeld in bijlage II, deel 2, dat een stof bevat die als gevaarlijk is ingedeeld, mag niet in de handel worden gebracht, tenzij het overeenkomstig titel III is geëtiketteerd.
8. Voor de toepassing van deze verordening worden de in bijlage I, punt 2.1, bedoelde voorwerpen ingedeeld, geëtiketteerd en verpakt overeenkomstig de voorschriften voor stoffen en mengsels, voordat zij in de handel worden gebracht.
9. Leveranciers in een toeleveringsketen werken samen om aan de indelings-, etiketterings- en verpakkingsverplichtingen van deze verordening te voldoen.
10. Stoffen en mengsels worden uitsluitend in de handel gebracht indien zij voldoen aan deze verordening.
▼M37
11. Een stof of mengsel wordt alleen in de handel gebracht als een in de Unie gevestigde leverancier die op het etiket wordt vermeld, tijdens een industriële of beroepsactiviteit voldoet aan de voorschriften van deze verordening met betrekking tot de desbetreffende stoffen of het desbetreffende mengsel.
```

### eu-clp-regulation-1272-2008 p-6cae4502e68066d33c1d5a58 (context by lk-22340a39-f583-4649-94a1-649b9e6f085e)

```text
▼B
TITEL II
GEVARENINDELING
HOOFDSTUK 1
Inventarisatie en bestudering van informatie
```

### eu-clp-regulation-1272-2008 p-a9868fb69f7516fdea69d605 (cited by lk-22340a39-f583-4649-94a1-649b9e6f085e)

```text
Artikel 61
Overgangsbepalingen
1. Tot 1 december 2010 worden stoffen ingedeeld, geëtiketteerd en verpakt overeenkomstig Richtlijn 67/548/EEG.
Tot 1 juni 2015 worden mengsels ingedeeld, geëtiketteerd en verpakt overeenkomstig Richtlijn 1999/45/EG.
2. In afwijking van artikel 62, tweede alinea, van deze verordening en in aanvulling op de voorschriften van lid 1 van dit artikel, mogen stoffen en mengsels respectievelijk vóór 1 december 2010 en 1 juni 2015 overeenkomstig deze verordening worden ingedeeld, geëtiketteerd en verpakt. In dat geval zijn de etiketterings- en verpakkingsbepalingen van de Richtlijnen 67/548/EEG en 1999/45/EG niet van toepassing.
3. Van 1 december 2010 tot en met 1 juni 2015 worden stoffen zowel overeenkomstig Richtlijn 67/548/EEG als overeenkomstig deze verordening ingedeeld. Zij worden overeenkomstig deze verordening geëtiketteerd en verpakt.
4. In afwijking van artikel 62, tweede alinea, van deze verordening, behoeven stoffen die overeenkomstig Richtlijn 67/548/EEG zijn ingedeeld, verpakt en geëtiketteerd en reeds vóór 1 december 2010 op de markt zijn gebracht, tot 1 december 2012 niet overeenkomstig deze verordening opnieuw te worden geëtiketteerd of verpakt.
In afwijking van artikel 62, tweede alinea, van deze verordening hoeven mengsels die overeenkomstig Richtlijn 1999/45/EG zijn ingedeeld, verpakt en geëtiketteerd en reeds vóór 1 juni 2015 op de markt zijn gebracht, tot 1 juni 2017 niet overeenkomstig deze verordening opnieuw te worden geëtiketteerd of verpakt.
5. Indien een stof of mengsel vóór 1 december 2010 respectievelijk 1 juni 2015 al overeenkomstig Richtlijn 67/548/EEG of Richtlijn 1999/45/EG is ingedeeld, kunnen fabrikanten, importeurs en downstreamgebruikers de indeling van de stof of het mengsel wijzigen met behulp van de omzettingstabel in bijlage VII.
6. De lidstaten kunnen tot 1 december 2011 bestaande en striktere indelings- en etiketteringsstelsels voor in bijlage VI, deel 3, van deze verordening vermelde stoffen handhaven, mits van die indelingen en etiketteringselementen overeenkomstig de vrijwaringsclausule van Richtlijn 67/548/EEG vóór 20 januari 2009 aan de Commissie kennis is gegeven en de lidstaat vóór 1 juni 2009 bij het Agentschap overeenkomstig artikel 37, lid 1, van deze verordening een voorstel voor harmonisering van de betrokken indeling en etikettering indient.
Als voorwaarde geldt dat de Commissie, overeenkomstig de vrijwaringclausule van Richtlijn 67/548/EEG, vóór 20 januari 2009 over het voorstel voor indeling en etikettering nog geen besluit heeft genomen.
Indien het in de eerste alinea bedoelde voorstel voor geharmoniseerde indeling en etikettering niet, dan wel in een gewijzigde vorm, overeenkomstig artikel 37, lid 5, is vermeld in deel 3 van bijlage VI, geldt de in de eerste alinea genoemde vrijstelling niet meer.
▼M37
7. Voor stoffen en mengsels die zijn ingedeeld, geëtiketteerd en verpakt overeenkomstig artikel 5, artikel 6, leden 3 en 4, artikel 9, leden 3 en 4, artikel 10, artikel 25, lid 3, artikel 29, en punt 1.5.1.2 van bijlage I, punt 1.5.2.4.1 van bijlage I, zoals van toepassing op9 december 2024, en die in de handel zijn gebracht vóór 1 juli 2026 is niet vereist dat zij worden ingedeeld, geëtiketteerd en verpakt overeenkomstig deze verordening zoals gewijzigd door Verordening (EU) 2024/2865 van het Europees Parlement en de Raad ( 7 ) tot 1 juli 2028.
8. Voor stoffen en mengsels die zijn ingedeeld, geëtiketteerd en verpakt overeenkomstig artikel 18, lid 3, artikel 31, lid 3, en punt 1.2.1 van bijlage I zoals van toepassing op 9 december 2024 en die vóór 1 januari 2027 in de handel zijn gebracht, is niet vereist dat zij worden ingedeeld, geëtiketteerd en verpakt overeenkomstig deze verordening zoals gewijzigd door Verordening (EU) 2024/2865 (7) uiterlijk op 1 januari 2029.
▼B
```

### eu-clp-regulation-1272-2008 p-999d4913b9797b9ff332b9ae (cited by lk-22340a39-f583-4649-94a1-649b9e6f085e)

```text
Artikel 62
Inwerkingtreding
Deze verordening treedt in werking op de twintigste dag volgende op die van haar bekendmaking in het Publicatieblad van de Europese Unie.
De titels II, III en IV zijn voor stoffen van toepassing met ingang van 1 december 2010 en voor mengsels met ingang van 1 juni 2015.
Deze verordening is verbindend in al haar onderdelen en is rechtstreeks toepasselijk in elke lidstaat.
BIJLAGE I
VOORSCHRIFTEN VOOR DE INDELING EN ETIKETTERING VAN GEVAARLIJKE STOFFEN EN MENGSELS
Deze bijlage bevat de criteria voor de indeling in gevarenklassen en in onderverdelingen daarvan, alsmede nadere bepalingen voor de toepassing van die criteria.
1. DEEL 1: ALGEMENE BEGINSELEN VOOR DE INDELING EN ETIKETTERING
1.0. Definities
Gas: een stof die
i) bij 50 oC een dampspanning heeft van meer dan 300 kPa (absoluut); of
ii) bij 20 oC volledig gasvormig is bij een standaarddruk van 101,3 kPa;
Vloeistof: een stof die of een mengsel dat
i) bij 50 oC een dampspanning heeft van maximaal 300 kPa (3 bar);
ii) bij 20 oC en een standaarddruk van 101,3 kPa niet volledig gasvormig is;
iii) en een smeltpunt of beginsmeltpunt heeft van 20 oC of minder bij een standaarddruk van 101,3 kPa;
Vaste stof: een stof die of een mengsel dat niet beantwoordt aan de definities van vloeistof of gas.
1.1. Indeling van stoffen en mengsels
1.1.0. Samenwerking om aan de voorschriften van deze verordening te voldoen
```

### eu-clp-regulation-1272-2008 p-16b522b7b7ce0d12b6b758a8 (context by lk-22340a39-f583-4649-94a1-649b9e6f085e; excerpt; retrieve the complete passage with source.passages)

```text
Leveranciers in een toeleveringsketen werken samen om aan de indelings-, etiketterings- en verpakkingsvoorschriften vastgelegd in deze verordening te voldoen.
Leveranciers in een bedrijfstak mogen samenwerken om de overgangsregelingen bedoeld in artikel 61 voor in de handel gebrachte stoffen en mengsels te beheren.
Leveranciers in een bedrijfstak mogen door middel van de vorming van een netwerk of via andere middelen samenwerken om gegevens en deskundigheid te delen bij de indeling van stoffen en mengsels overeenkomstig Titel II van deze verordening. In dit geval leggen leveranciers in een bedrijfstak de basis waarop indelingsbeslissingen worden genomen volledig vast in documenten en stellen zij de documentatie, samen met de gegevens en informatie waarop de indelingen zijn gebaseerd, ter beschikking van de bevoegde autoriteiten en, op verzoek, aan de handhavingsautoriteiten. Wanneer leveranciers in een bedrijfstak aldus samenwerken, blijft iedere leverancier evenwel volledig verantwoordelijk voor de indeling, etikettering en verpakking van de stoffen en mengsels die hij in de handel brengt, en voor de naleving van alle andere voorschriften van deze verordening.
Het netwerk kan ook worden gebruikt om informatie en beste praktijken uit te wisselen met het oog op vereenvoudiging van de nakoming van de kennisgevingsverplichtingen.
1.1.1. Rol en gebruik van de mening van deskundigen en bepaling van de bewijskracht
1.1.1.1. Indien de criteria niet rechtstreeks op de beschikbare geïnventariseerde informatie kunnen worden toegepast, of indien uitsluitend de in artikel 6, lid 5, bedoelde informatie beschikbaar is, wordt overeenkomstig respectievelijk artikel 9, lid 3, of artikel 9, lid 4, de bewijskracht bepaald met behulp van de mening van deskundigen.
1.1.1.2. Voor de indeling van mengsels kan de mening van deskundigen op een aantal gebieden worden gebruikt, zodat bestaande informatie voor zoveel mogelijk mengsels ter bescherming van de gezondheid van de mens en het milieu kan worden gebruikt. Deskundig advies kan ook nodig zijn bij het interpreteren van gegevens voor de gevarenindeling van stoffen, vooral wanneer er beoordeling van de bewijskracht nodig is.
▼M37
1.1.1.3. Het bepalen van de bewijskracht houdt in dat alle beschikbare relevante informatie over het gevaar naast elkaar wordt gelegd, bijvoorbeeld de resultaten van relevante in-vitrotests, relevante gegevens over dieren, ervaringen bij mensen, zoals beroepsgegevens en gegevens uit ongevallendatabanken, epidemiologische en klinische studies, en goed gedocumenteerde casusverslagen en waarnemingen. Voor stoffen wordt ook de informatie afkomstig uit de categoriebenadering (groepering, “read-across”) en (Q)SAR-resultaten in aanmerking genomen. Aan de kwaliteit en de consistentie van de gegevens wordt een passend gewicht toegekend. Er wordt rekening gehouden met relevante informatie over stoffen die verwant zijn aan de stof die wordt ingedeeld, waar passend. Informatie over stoffen of mengsels die verwant zijn met het mengsel dat wordt ingedeeld, wordt overeenkomstig artikel 9, lid 4, in aanmerking genomen. Ook wordt rekening gehouden met de in onderzoeksresultaten vervatte informatie inzake de werkingsplaats en het werkingsmechanisme of de werkingswijze. In de bepaling van de bewijskracht moeten tegelijkertijd de positieve en de negatieve resultaten worden betrokken.
▼B
1.1.1.4. Voor de indeling van gezondheidsgevaren (Deel 3) geldt dat gevaarlijke gevolgen die zijn vastgesteld in passende dierproeven of bij de ervaring met mensen en die consistent zijn met de indelingscriteria normaliter indeling rechtvaardigen. Wanneer er gegevens over zowel mensen als dieren beschikbaar zijn en deze elkaar tegenspreken, worden de kwaliteit en de betrouwbaarheid van de gegevens uit beide bronnen geëvalueerd om een besluit over de indeling te nemen. Over het algemeen hebben adequate, betrouwbare en representatieve gegevens over mensen (waaronder epidemiologische studies, wetenschappelijk gefundeerde casestudies als omschreven in deze bijlage of statistisch onderbouwde ervaring) voorrang op andere gegevens. Het is echter mogelijk dat aan correct opgezette en uitgevoerde epidemiologische studies onvoldoende proefpersonen deelnemen om relatief zeldzame, maar niettemin significante effecten te kunnen opsporen teneinde mogelijk verstorende factoren te beoordelen. Positieve resultaten van correct uitgevoerde dierproeven worden dan ook niet noodzakelijkerwijs ontkracht door een gebrek aan positieve ervaring bij mensen, maar vereisen een beoordeling van de degelijkheid, kwaliteit en het statistische onderscheidingsvermogen van zowel de gegevens over mensen als die over dieren.
1.1.1.5. Bij de indeling van gezondheidsgevaren (Deel 3) zijn de blootstellingsroute, mechanistische informatie en stofwisselingsonderzoeken van belang voor de bepaling van de relevantie van een effect bij mensen. Wanneer dergelijke informatie twijfel doet rijzen omtrent de relevantie bij mensen en de degelijkheid en kwaliteit van die gegevens is bevestigd, kan een lagere indeling gerechtvaardigd zijn. Wanneer er wetenschappelijke bewijzen zijn dat het werkingsmechanisme of de werkingswijze niet relevant is voor mensen, wordt de stof of het mengsel niet ingedeeld.
1.1.2. Specifieke concentratiegrenzen, vermenigvuldigingsfactoren M en algemene ondergrenzen
1.1.2.1. Specifieke concentratiegrenzen of vermenigvuldigingsfactoren worden toegepast overeenkomstig artikel 10.
1.1.2.2. Ondergrenzen
1.1.2.2.1. Ondergrenzen geven aan wanneer met de aanwezigheid van een stof rekening moet worden gehouden met het oog op indeling van een stof die of een mengsel dat de betreffende gevaarlijke stof bevat, als geïdentificeerde verontreiniging, additief of afzonderlijk bestanddeel (zie artikel 11).
1.1.2.2.2. De in artikel 11 bedoelde ondergrenzen zijn als volgt:
a) Voor de gezondheids- en milieugevaren in de delen 3, 4 en 5 van deze bijlage:
i) voor stoffen waarvoor een specifieke concentratiegrens is bepaa
[... 872 more characters]
```

### eu-clp-regulation-1272-2008 p-84cb9aff4dccf35bf40ed49b (context by lk-22340a39-f583-4649-94a1-649b9e6f085e)

```text
Artikel 60
Intrekking
Richtlijn 67/548/EEG en Richtlijn 1999/45/EG worden met ingang van 1 juni 2015 ingetrokken.
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-003eca83c7e198d963db56df (context by lk-4977cfdd-b8a7-4e7e-901c-8ffdb0bf8d43)

```text
Art. 13. Als een motorfietser sneller rijdt tussen twee rijstroken of files dan de voertuigen die stoppen of traag rijden in die rijstroken of files, rijdt de motorfietser niet sneller dan 50 km/u en is het snelheidsverschil tussen de motorfietser en de voertuigen die zich in die rijstroken of files bevinden, niet meer dan 20 km/u.
Afdeling 3. - Parkeren met beperkte parkeertijd, betalend parkeren en parkeren op voorbehouden plaatsen
Onderafdeling 1. - Parkeren met beperkte parkeertijd
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-b7cb2155b23c965f37f6604c (cited by lk-4977cfdd-b8a7-4e7e-901c-8ffdb0bf8d43)

```text
Art. 14. De beperkte parkeertijd geldt alleen:
1° op de plaatsen aangeduid door een verkeersbord E9, dat is aangevuld met het symbool van de parkeerschijf (M25);
2° binnen een zone afgebakend door verkeersborden E9 met zonale geldigheid, die zijn aangevuld met het symbool van de parkeerschijf (M25).
Tenzij afwijkende voorwaarden zijn aangebracht op de signalisatie, geldt de beperkte parkeertijd op werkdagen van 9 uur tot 18 uur en voor een maximum vergunde parkeerduur van twee uur.
In het tweede lid wordt verstaan onder werkdag: elke dag, uitgezonderd zondag en de wettelijke feestdagen, vermeld in artikel 1, eerste lid, van het koninklijk besluit van 18 april 1974 tot bepaling van de algemene wijze van uitvoering van de wet van 4 januari 1974 betreffende de feestdagen.
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-9edebcbea145579c61781777 (cited by lk-4977cfdd-b8a7-4e7e-901c-8ffdb0bf8d43)

```text
Art. 15. § 1. Als de beperkte parkeertijd geldt, is het parkeren van auto's, vierwielige bromfietsen en drie- en vierwielers met motor alleen toegestaan als op het voertuig een parkeerschijf is aangebracht.
De parkeerschijf wordt duidelijk zichtbaar op de binnenkant van de voorruit aangebracht. Als er geen voorruit is, wordt de parkeerschijf op het voorste gedeelte van het voertuig aangebracht.
§ 2. Als de beperkte parkeertijd geldt, plaatst de bestuurder de pijl van de parkeerschijf op het streepje dat volgt op het tijdstip van aankomst.
De aanduidingen van de parkeerschijf mogen niet worden gewijzigd voor het voertuig de parkeerplaats heeft verlaten.
Het is verboden om onjuiste aanduidingen op de parkeerschijf te laten verschijnen.
§ 3. Het voertuig verlaat de parkeerplaats uiterlijk bij het verstrijken van de vergunde parkeerduur.
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-b2ce302adbbd2f976e6f4d26 (cited by lk-4977cfdd-b8a7-4e7e-901c-8ffdb0bf8d43)

```text
Art. 16. § 1. De regels, vermeld in artikel 15, gelden niet als er een bijzondere parkeerregeling is voor personen met een gemeentelijke parkeerkaart.
In het geval, vermeld in het eerste lid, wordt de gemeentelijke parkeerkaart duidelijk zichtbaar op de binnenkant van de voorruit aangebracht. Als er geen voorruit is, wordt de parkeerkaart op het voorste gedeelte van het voertuig aangebracht.
In het geval, vermeld in het eerste lid, vervangt een gemeentelijke parkeerkaart de parkeerschijf als het gebruik van een parkeerschijf verplicht is.
§ 2. De regels, vermeld in artikel 15, gelden niet voor de voertuigen die worden gebruikt door personen met een handicap, als een parkeerkaart voor personen met een handicap of het daarmee gelijkgestelde document is aangebracht.
In het geval, vermeld in het eerste lid, wordt de parkeerkaart voor personen met een handicap of het daarmee gelijkgestelde document duidelijk zichtbaar op de binnenkant van de voorruit aangebracht. Als er geen voorruit is, wordt de parkeerkaart op het voorste gedeelte van het voertuig aangebracht.
In het geval, vermeld in het eerste lid, vervangt een parkeerkaart voor personen met een handicap of het daarmee gelijkgestelde document de parkeerschijf als het gebruik daarvan verplicht is.
In het geval, vermeld in het eerste lid, kan een parkeerkaart voor personen met een handicap of het daarmee gelijkgestelde document alleen worden gebruikt als de titularis ervan wordt vervoerd in het voertuig dat wordt geparkeerd of als de titularis ervan zelf dat voertuig bestuurt.
§ 3. De regels, vermeld in artikel 15, gelden niet voor voertuigen die geparkeerd staan voor de inrit van eigendommen, als het kenteken van het voertuig leesbaar op de inrit is aangebracht.
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-e1483b934767d3b19ea2a7a5 (context by lk-4977cfdd-b8a7-4e7e-901c-8ffdb0bf8d43)

```text
Art. 17. Het is verboden om op de openbare weg:
1° motorvoertuigen die niet meer kunnen rijden en aanhangwagens langer dan vierentwintig uur na elkaar te laten parkeren;
2° binnen de bebouwde kommen auto's, slepen en aanhangwagens met een maximale toegelaten massa van meer dan 7,5 ton langer dan acht uur na elkaar te laten parkeren, behalve op de plaatsen waar het verkeersbord E9 of het verkeersbord E9 met onderbord is aangebracht;
3° reclamevoertuigen langer dan drie uur na elkaar te laten parkeren.
Onderafdeling 2. - Betalend parkeren
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-a8a008e66fd5a1d3ccb91c78 (context by lk-4977cfdd-b8a7-4e7e-901c-8ffdb0bf8d43)

```text
Art. 18. Het betalend parkeren geldt alleen:
1° op de plaatsen waar een parkeermeter of parkeerautomaat is aangebracht;
2° op de plaatsen aangeduid door een verkeersbord E9, dat is aangevuld met het symbool van het betalend parkeren (M23);
3° binnen een zone afgebakend door borden E9 met zonale geldigheid, die zijn aangevuld met het symbool van het betalend parkeren (M23).
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-908e323813b6c59e95cc188f (cited by lk-4977cfdd-b8a7-4e7e-901c-8ffdb0bf8d43)

```text
Art. 19. § 1. Op plaatsen met parkeermeters of parkeerautomaten wordt geparkeerd op de wijze en onder de voorwaarden die op die toestellen zijn vermeld.
Als de parkeermeter of parkeerautomaat buiten gebruik is, wordt de parkeerschijf gebruikt conform artikel 15.
Als meer dan één motorfiets wordt geparkeerd binnen een afgebakend parkeervak dat is bedoeld voor één auto, moet voor dat parkeervak maar één keer worden betaald.
§ 2. In afwijking van paragraaf 1 kan het betalend parkeren ook op andere wijzen en onder andere voorwaarden gebeuren, die ter plaatse worden aangeduid.
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-5fb2cb7002d4127b641444e0 (context by lk-4977cfdd-b8a7-4e7e-901c-8ffdb0bf8d43)

```text
Art. 20. § 1. De regels, vermeld in artikel 19, gelden niet als een bijzondere parkeerregeling is voorzien voor personen met een gemeentelijke parkeerkaart.
In het geval, vermeld in het eerste lid, wordt de gemeentelijke parkeerkaart duidelijk zichtbaar op de binnenkant van de voorruit aangebracht. Als er geen voorruit is, wordt de parkeerkaart op het voorste gedeelte van het voertuig aangebracht.
§ 2. De regels, vermeld in artikel 19, gelden niet als er een bijzondere parkeerregeling is voor de voertuigen die worden gebruikt door personen met een handicap, als een parkeerkaart voor personen met een handicap of het daarmee gelijkgestelde document is aangebracht.
In het geval, vermeld in het eerste lid, wordt de parkeerkaart voor personen met een handicap of het daarmee gelijkgestelde document duidelijk zichtbaar op de binnenkant van de voorruit aangebracht. Als er geen voorruit is, wordt de parkeerkaart op het voorste gedeelte van het voertuig aangebracht.
In het geval, vermeld in het eerste lid, kan de parkeerkaart voor personen met een handicap of het daarmee gelijkgestelde document alleen worden gebruikt als de titularis ervan wordt vervoerd in het voertuig dat wordt geparkeerd of als de titularis ervan zelf dat voertuig bestuurt.
Onderafdeling 3. - Parkeren op voorbehouden plaatsen
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-744580074a94b9e2d2a27771 (context by lk-4977cfdd-b8a7-4e7e-901c-8ffdb0bf8d43)

```text
Artikel 1. Dit besluit geldt binnen het Vlaamse Gewest voor het verkeer op de openbare weg en het gebruik ervan.
Spoorvoertuigen die van de openbare weg gebruik maken, vallen niet onder de toepassing van dit besluit.
Afdeling 2. - Definities
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-ef7342bb6ef4a67ffe9c3007 (cited by lk-4977cfdd-b8a7-4e7e-901c-8ffdb0bf8d43)

```text
Art. 2. In dit besluit wordt verstaan onder:
1° gemeentelijke parkeerkaart: een kaart die de gemeente uitreikt en die de houder ervan recht geeft op een bijzondere parkeerregeling conform een reglement dat de gemeente vaststelt;
2° koninklijk besluit van 15 maart 1968: het koninklijk besluit van 15 maart 1968 houdende algemeen reglement op de technische eisen waaraan de auto's, hun aanhangwagens, hun onderdelen en hun veiligheidstoebehoren moeten voldoen;
3° koninklijk besluit van 10 oktober 1974: het koninklijk besluit van 10 oktober 1974 houdende algemeen reglement op de technische eisen waaraan de bromfietsen, de motorfietsen en hun aanhangwagens moeten voldoen;
4° koninklijk besluit van 3 juni 2024: het koninklijk besluit van 3 juni 2024 betreffende de Code van de openbare weg.
Met uitzondering van de begrippen, vermeld in het eerste lid, hebben de begrippen in dit besluit de betekenis, vermeld in het koninklijk besluit van 3 juni 2024.
HOOFDSTUK 2. - Bevoegde personen en signaalgevers
Afdeling 1. - Bevoegde personen
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-12aea6a5af80fb8c9fb45508 (context by lk-4977cfdd-b8a7-4e7e-901c-8ffdb0bf8d43)

```text
Art. 3. Onverminderd de bevoegdheid van andere personen, zijn de volgende personen bevoegd om toezicht uit te oefenen op de naleving van dit besluit:
1° de personeelsleden die zijn aangewezen voor het toezicht op de openbare weg;
2° de wegeninspecteurs, vermeld in artikel 16 van het decreet van 3 mei 2013 betreffende de bescherming van de verkeersinfrastructuur in geval van bijzonder wegtransport;
3° de personeelsleden die de Vlaamse minister, bevoegd voor het gemeenschappelijk vervoer, de Vlaamse minister, bevoegd voor het algemeen mobiliteitsbeleid, en de Vlaamse minister, bevoegd voor weggebonden mobiliteit en transport, aanwijst ;
4° de personeelsleden van het Agentschap voor Natuur en Bos die zijn aangewezen voor het toezicht op de domeinbossen, voor de minder belangrijke openbare wegen die binnen de domeinbossen liggen, vermeld in artikel 12septies, § 2, tweede lid, van het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu, en artikel 4, punt 10, van het Bosdecreet van 13 juni 1990;
5° het personeel van de maatschappijen voor het geregeld openbaar vervoer, die bekleed zijn met een mandaat van gerechtelijke politie, bij de uitoefening van hun dienst;
6° de veldwachters, vermeld in artikel 61 van het Veldwetboek;
7° het personeel dat is aangesteld om de bruggen die in de openbare weg liggen te bedienen en te bewaken, voor het verkeer op die bruggen en in de nabijheid ervan.
In het eerste lid, 4°, wordt verstaan onder Agentschap voor Natuur en Bos: het Agentschap, vermeld in artikel 29, § 1, 4°, van het besluit van de Vlaamse Regering van 3 juni 2005 met betrekking tot de organisatie van de Vlaamse administratie.
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-dbd99fb35f9a59b2b69afd5c (context by lk-4977cfdd-b8a7-4e7e-901c-8ffdb0bf8d43)

```text
Art. 22. § 1. Bij het parkeren op de parkeerplaatsen voorbehouden voor personen met een gemeentelijke parkeerkaart wordt de gemeentelijke parkeerkaart duidelijk zichtbaar op de binnenkant van de voorruit aangebracht. Als er geen voorruit is, wordt de parkeerkaart op het voorste gedeelte van het voertuig aangebracht.
§ 2. Bij het parkeren op de parkeerplaatsen voorbehouden voor personen met een handicap, zoals bedoeld in artikel 21, 1°, j), van koninklijk besluit van 3 juni 2024 wordt de parkeerkaart voor personen met een handicap of het daarmee gelijkgesteld document duidelijk zichtbaar op de binnenkant van het voertuig, of als er geen voorruit is, op het voorste gedeelte van het voertuig aangebracht.
De parkeerkaart voor personen met een handicap of het daarmee gelijkgesteld document mag alleen worden gebruikt wanneer de titularis er van wordt vervoerd in het voertuig dat wordt geparkeerd of wanneer hij zelf dat voertuig bestuurt.
Onderafdeling 4. - Bijzondere bepalingen over parkeren
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-9f51124a03406ec6396b84fa (cited by lk-4977cfdd-b8a7-4e7e-901c-8ffdb0bf8d43)

```text
Art. 23. Bij gebruik van een elektronisch toezichtsysteem op basis van het kenteken van het voertuig wordt de bijzondere parkeerregeling voor beperkte parkeertijd, betalend parkeren of parkeren op voorbehouden plaatsen gecontroleerd op basis van de kentekenplaat van het voertuig en hoeft er geen gemeentelijke parkeerkaart, parkeerkaart voor personen met een handicap of het daarmee gelijkgesteld document te worden aangebracht.
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-00d62f1fffe99b1b2e9a24eb (context by lk-4977cfdd-b8a7-4e7e-901c-8ffdb0bf8d43)

```text
Art. 24. Bij overtreding van de bepalingen van afdeling 3 kan het voertuig met een wielklem worden geïmmobiliseerd.
Onderafdeling 5. - Model van de parkeerschijf en de gemeentelijke parkeerkaart
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-0b92dc41e6055b2e204862a2 (context by lk-4977cfdd-b8a7-4e7e-901c-8ffdb0bf8d43)

```text
Art. 47. De bepalingen, vermeld in artikel 8, 9 en 12, en artikel 30 tot en met 34, zijn niet van toepassing op de voertuigen voor toezicht, controle en onderhoud van het wegennet als die bepalingen onverenigbaar zijn met de aard of met de tijdelijke of vaste aanwending van het voertuig.
Afdeling 3. - Prioritaire voertuigen en voertuigen van bevoegde personen
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-65e16fc07833258e45481ac0 (cited by lk-4977cfdd-b8a7-4e7e-901c-8ffdb0bf8d43)

```text
Art. 48. Met uitzondering van artikel 4 en 5 is dit besluit niet van toepassing op prioritaire voertuigen die de blauwe knipperlichten en het speciaal geluidstoestel gebruiken.
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-a164929194ad5925de1c17d5 (context by lk-4977cfdd-b8a7-4e7e-901c-8ffdb0bf8d43)

```text
Art. 49. De bepalingen, vermeld in artikel 30 tot en met 34 en artikel 43, zijn niet van toepassing op de voertuigen van de federale politie en lokale politie en van de krijgsmacht als die bepalingen onverenigbaar zijn met de aard of met de tijdelijke of vaste aanwending van het voertuig.
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-b5f39022c3539bebdd0f242a (context by lk-4977cfdd-b8a7-4e7e-901c-8ffdb0bf8d43)

```text
Art. 61. Het koninklijk besluit van 1 december 1975 houdende algemeen reglement op de politie van het wegverkeer en van het gebruik van de openbare weg wordt opgeheven.
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-da66ec27b48244ef0bde6917 (cited by lk-4977cfdd-b8a7-4e7e-901c-8ffdb0bf8d43)

```text
Art. 62.Dit besluit treedt in werking op [1 1 juni 2027]1.
----------
(1)<BVR 2026-06-26/11, art. 1, 002; Inwerkingtreding : 20-07-2026>
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-5266f9d7f33372debb099edc (context by lk-4977cfdd-b8a7-4e7e-901c-8ffdb0bf8d43)

```text
Art. 63. De Vlaamse minister, bevoegd voor het gemeenschappelijk vervoer, de Vlaamse minister, bevoegd voor het algemeen mobiliteitsbeleid, en de Vlaamse minister bevoegd voor weggebonden mobiliteit en transport, zijn, ieder wat hem of haar betreft, belast met de uitvoering van dit besluit.
```

### flemish-traffic-regulation-start-date-decree-2026-06-26 p-c3f1947af061f67c2e1e7d7f (context by lk-4977cfdd-b8a7-4e7e-901c-8ffdb0bf8d43)

```text
- Om de coherentie te waarborgen tussen het federale regelgevende kader en het Vlaams verkeersreglement, en om rechtsonzekerheid te vermijden die zou ontstaan door een uiteenlopende inwerkingtreding, is het aangewezen de datum van inwerkingtreding van het Vlaams verkeersreglement overeenkomstig aan te passen aan het uitstel van de inwerkingtreding van het koninklijk besluit van 3 juni 2024 betreffende de Code van de openbare weg tot 1 juni 2027.
Juridisch kader
Dit besluit sluit aan bij de volgende regelgeving:
- het koninklijk besluit van 3 juni 2024 betreffende de Code van de openbare weg.
Initiatiefnemer
Dit besluit wordt voorgesteld door de Vlaamse minister van Mobiliteit, Openbare Werken, Havens en Sport.
Na beraadslaging,
DE VLAAMSE REGERING BESLUIT:
```

### flemish-traffic-regulation-start-date-decree-2026-06-26 p-e76976572aeebbd8240d5fb6 (cited by lk-4977cfdd-b8a7-4e7e-901c-8ffdb0bf8d43)

```text
ART 1. (vanaf 2026-07-20)
In artikel 62 van het besluit van de Vlaamse Regering van 19 juli 2024 tot vaststelling van het Vlaams verkeersreglement wordt de datum “1 september 2026” vervangen door de datum “1 juni 2027”.
```

### flemish-traffic-regulation-start-date-decree-2026-06-26 p-11487f03f7ac0f1d22812b56 (context by lk-4977cfdd-b8a7-4e7e-901c-8ffdb0bf8d43)

```text
ART 2. (vanaf 2026-07-20)
De Vlaamse minister, bevoegd voor het gemeenschappelijk vervoer, de Vlaamse minister, bevoegd voor het algemeen mobiliteitsbeleid, en de Vlaamse minister, bevoegd voor de weggebonden mobiliteit en het weggebonden transport, zijn, ieder wat de eigen bevoegdheid betreft, belast met de uitvoering van dit besluit.
```

### eu-tachograph-regulation-165-2014 p-a6c4230d14cc18760e6902c7 (context by lk-52d7f63b-13ac-49e2-b1e4-8cf053a90002)

```text
Artikel 44
Mededeling van nationale maatregelen
De lidstaten delen de Commissie de tekst mede van de wettelijke en bestuursrechtelijke bepalingen die zij op het onder deze verordening vallende gebied vaststellen, binnen dertig dagen na de vaststelling van die bepalingen, en voor het eerst uiterlijk op 2 maart 2015.
```

### eu-tachograph-regulation-165-2014 p-da71c7dfde916c5deccfc776 (cited by lk-52d7f63b-13ac-49e2-b1e4-8cf053a90002)

```text
Artikel 45
Wijziging van Verordening (EG) nr. 561/2006
Verordening (EG) nr. 561/2006 wordt als volgt gewijzigd:
1)
In artikel 3 wordt het volgende punt ingevoegd na punt a):
„a bis)
voertuigen of combinaties van voertuigen met een toegestane maximummassa van niet meer dan 7,5 ton die gebruikt worden voor het vervoer van materiaal, uitrusting of machines die de bestuurder nodig heeft voor de uitoefening van zijn beroep en die enkel binnen een straal van 100 km rond de vestigingsplaats van de onderneming worden gebruikt en op voorwaarde dat het besturen van het voertuig niet de hoofdactiviteit van de bestuurder is.”.
2)
```

### eu-tachograph-regulation-165-2014 p-405db8705bb88fbe72bb0fce (context by lk-52d7f63b-13ac-49e2-b1e4-8cf053a90002)

```text
Artikel 13, lid 1, wordt als volgt gewijzigd:
a)
in de punten d), f) en p) worden de woorden „50 km” of „50 km” vervangen door de woorden „100 km”;
b)
de eerste alinea van punt d) wordt vervangen door:
„d)
voertuigen of combinaties van voertuigen met een toegestane maximummasse van ten hoogste 7,5 ton, die worden gebruikt door leveranciers van de universele dienst als gedefinieed in artikel 2, lid 13, van Richtlijn 97/67/EG van het Europees Parlement en de Raad van 15 december 1997 betreffende gemeenschappelijke regels voor de ontwikkeling van de interne markt voor postdiensten in de Gemeenschap en de verbetering van de kwaliteit van de dienst ( *1 ) voor het bezorgen van goederen in het kader van de universele dienst.
```

### eu-tachograph-regulation-165-2014 p-ead12ac5d76b15863689d31b (context by lk-52d7f63b-13ac-49e2-b1e4-8cf053a90002, lk-52d7f63b-13ac-49e2-b1e4-8cf053a9000b, lk-52d7f63b-13ac-49e2-b1e4-8cf053a9000d, lk-9e936f87-e2d8-4f17-8f16-854c31030895)

```text
Artikel 47
Intrekking
Verordening (EEG) nr. 3821/85 wordt ingetrokken. Verwijzingen naar de ingetrokken verordening gelden als verwijzingen naar de onderhavige verordening.
```

### eu-tachograph-regulation-165-2014 p-667c3011a2b3a46e4605904e (cited by lk-52d7f63b-13ac-49e2-b1e4-8cf053a90002, lk-52d7f63b-13ac-49e2-b1e4-8cf053a9000b, lk-52d7f63b-13ac-49e2-b1e4-8cf053a9000d, lk-9e936f87-e2d8-4f17-8f16-854c31030895)

```text
Artikel 48
Inwerkingtreding
Deze verordening treedt in werking op de dag na die van de bekendmaking ervan in het Publicatieblad van de Europese Unie.
Zij is, onder voorbehoud van de in artikel 46 bedoelde overgangsmaatregelen, van toepassing met ingang van 2 maart 2016. De artikelen 24, 34 en 45 zijn van toepassing met ingang van 2 maart 2015.
Deze verordening is verbindend in al haar onderdelen en is rechtstreeks toepasselijk in elke lidstaat.
BIJLAGE I
CONSTRUCTIE-, BEPROEVINGS-, INSTALLATIE- EN CONTROLEVOORSCHRIFTEN VOOR ANALOGE TACHOGRAFEN
I. DEFINITIES
In deze bijlage wordt verstaan onder:
a)
„controleapparaat” of „analoge tachograaf” : in wegvoertuigen in te bouwen apparaat om gegevens betreffende het rijden van deze voertuigen en bepaalde werktijden van hun bestuurders te tonen en automatisch of semi-automatisch te registreren;
b)
„constante van het controleapparaat” : het getal dat de waarde aangeeft van het ingangssignaal dat nodig is ter aan wijzing en registratie van een afgelegde afstand van één kilometer; deze constante moet hetzij in omwentelingen per kilometer (k = … omw/km), hetzij in impulsen per kilometer (k = … imp/km) worden uitgedrukt;
c)
„kenmerkende coëfficiënten” : getal dat de waarde aangeeft van het uitgangssignaal van het op het voertuig aangebrachte onderdeel voor de aansluiting op het controleapparaat (uitgaande as van de versnellingsbak of wiel van het voertuig), wanneer het voertuig de afstand van één kilometer aflegt, gemeten onder normale beproevingsomstandigheden (zie deel VI, punt 4, van deze bijlage). De kenmerkende coëfficiënt wordt hetzij in omwentelingen per kilometer (w = … omw/km), hetzij in impulsen per kilometer (k = … imp/km) uitgedrukt;
d)
„effectieve omtrek der wielbanden” : gemiddelde der afstanden, afgelegd door elk der het voertuig aandrijvende wielen (aandrijfwielen) bij een volledige omwenteling. Het meten van deze afstanden moet plaats vinden onder normale beproevingsomstandigheden (zie deel VI, punt 4, van deze bijlage) en wordt als volgt uitgedrukt: 1 = … mm.
II. ALGEMENE KENMERKERN EN FUNCTIES VAN HET CONTROLEAPPARAAT
Het apparaat moet onderstaande gegevens registreren:
1.
```

### eu-tachograph-regulation-165-2014 p-6aabadef603f58ecdcb8b14c (context by lk-52d7f63b-13ac-49e2-b1e4-8cf053a90002, lk-52d7f63b-13ac-49e2-b1e4-8cf053a9000b, lk-52d7f63b-13ac-49e2-b1e4-8cf053a9000d, lk-9e936f87-e2d8-4f17-8f16-854c31030895)

```text
de afstand, afgelegd door het voertuig,
2.
de snelheid van het voertuig,
3.
de rijtijd,
4.
de overige werktijden en perioden van beschikbaarheid van de bestuurder(s),
5.
de arbeidsonderbrekingen en dagelijkse rusttijden,
6.
het openen van de kast die het registratieblad bevat,
7.
voor elektronische controleapparaten, zijnde apparaten die functioneren via signalen die vanaf de afstands- en snelheidsopnemer elektronisch worden overgebracht, elke onderbreking van meer dan 100 milliseconden in de stroomvoorziening van een controleapparaat (verlichting uitgezonderd) en in de stroomvoorziening van de afstands- en snelheidsopnemer, en elke onderbreking van de signaalverbinding naar de afstands- en snelheidsopnemer.
Bij voertuigen die worden gebruikt door twee bestuurders, moeten de onder 3, 4 en 5 van de eerste alinea genoemde gegevens voor twee bestuurders gelijktijdig en onderscheidbaar op twee aparte registratiebladen door het apparaat kunnen worden geregistreerd.
III. CONSTRUCTIE-EISEN VAN HET CONTROLEAPPARAAT
a) Algemeen
1. De volgende inrichtingen zijn voor het controleapparaat voorgeschreven:
1.1.
Afleesinstrumenten die het volgende aangeven:
—
```

### eu-driving-times-regulation-561-2006 p-f9c0a2e986dd59ee5e9ad13e (context by lk-52d7f63b-13ac-49e2-b1e4-8cf053a90002, lk-52d7f63b-13ac-49e2-b1e4-8cf053a9000b, lk-52d7f63b-13ac-49e2-b1e4-8cf053a9000d, lk-9e936f87-e2d8-4f17-8f16-854c31030895)

```text
voertuigen die zijn ingeschreven in de Gemeenschap of in landen die overeenkomstsluitende partij zijn bij de AETR, voor de gehele rit.
b)
voertuigen die zijn ingeschreven in een derde land dat geen overeenkomstsluitende partij is bij de AETR, alleen voor het gedeelte van de rit dat plaatsvindt op het grondgebied van de Gemeenschap of van landen die overeenkomstsluitende partij zijn bij de AETR.
De bepalingen van de AETR dienen in overeenstemming gebracht te worden met de bepalingen van deze verordening, opdat de belangrijkste bepalingen van deze verordening, middels de AETR, van toepassing zouden zijn op zulke voertuigen voor enig deel van de rit dat wordt afgelegd binnen de Gemeenschap.
```

### eu-driving-times-regulation-561-2006 p-6569e28506651d81ff2aa429 (cited by lk-52d7f63b-13ac-49e2-b1e4-8cf053a90002, lk-52d7f63b-13ac-49e2-b1e4-8cf053a9000b, lk-52d7f63b-13ac-49e2-b1e4-8cf053a9000d, lk-9e936f87-e2d8-4f17-8f16-854c31030895)

```text
Artikel 3
Deze verordening is niet van toepassing op wegvervoer door:
a)
voertuigen die gebruikt worden voor geregelde diensten van personenvervoer over een traject van niet meer dan 50 km;
▼M3
a bis)
voertuigen of een samenstel van voertuigen met een toegestane maximummassa van niet meer dan 7,5 ton die gebruikt worden voor:
i)
het vervoer van materiaal, uitrusting of machines die de bestuurder nodig heeft voor de uitoefening van zijn beroep, of
ii)
voor het leveren van goederen die op ambachtelijke wijze zijn vervaardigd,
en die enkel binnen een straal van 100 km rond de vestigingsplaats van de onderneming worden geleverd en op voorwaarde dat het besturen van het voertuig niet de hoofdactiviteit van de bestuurder is en waarbij het vervoer niet voor rekening van derden gebeurt;
▼B
b)
voertuigen waarvan de toegestane maximumsnelheid niet meer dan 40 km per uur bedraagt;
c)
voertuigen van, of zonder bestuurder gehuurd door, de strijdkrachten, civiele bescherming, brandweer en korpsen voor de handhaving van de openbare orde voorzover het vervoer plaatsvindt in het kader van de taak waarmee deze organen zijn belast en onder hun controle valt;
d)
voertuigen, met inbegrip van voertuigen gebruikt bij niet-commerciële vervoersoperaties met betrekking tot humanitaire hulp, die gebruikt worden in noodsituaties of voor reddingsoperaties;
e)
```

### eu-driving-times-regulation-561-2006 p-37b581470751bfb978f8e885 (cited by lk-52d7f63b-13ac-49e2-b1e4-8cf053a90002, lk-52d7f63b-13ac-49e2-b1e4-8cf053a9000b, lk-52d7f63b-13ac-49e2-b1e4-8cf053a9000d, lk-9e936f87-e2d8-4f17-8f16-854c31030895)

```text
speciaal voor medische doeleinden gebruikte voertuigen;
f)
voertuigen die speciaal zijn uitgerust voor reparaties en wegslepen, binnen een straal van 100 km rond hun standplaats;
g)
voertuigen die op de weg worden beproefd met het oog op de technische ontwikkeling, reparatie of onderhoud, en nieuwe of vernieuwde voertuigen die nog niet in gebruik zijn genomen;
h)
voertuigen of een combinatie van voertuigen die worden gebruikt voor niet-commercieel goederenvervoer en waarvan de toegestane maximummassa niet meer dan 7,5 ton bedraagt;
▼M3
h bis)
voertuigen met een toegestane maximummassa, dat van aanhangwagens of opleggers inbegrepen, van meer dan 2,5 ton maar niet meer dan 3,5 ton, die worden gebruikt voor het vervoer van goederen, indien het vervoer niet wordt verzorgd voor rekening van derden, maar voor rekening van de onderneming of de bestuurder, en het besturen van het voertuig niet de hoofdactiviteit is van de persoon die het voertuig bestuur;
▼B
i)
commerciële voertuigen die krachtens de wetgeving van de lidstaat waar ermee wordt gereden een historisch statuut hebben, en die voor niet-commercieel vervoer van personen of goederen worden gebruikt.
```

### eu-driving-times-regulation-561-2006 p-1e91e318ee20845929306966 (cited by lk-52d7f63b-13ac-49e2-b1e4-8cf053a90002)

```text
02006R0561 — NL — 31.12.2024 — 005.001
Onderstaande tekst dient louter ter informatie en is juridisch niet bindend. De EU-instellingen zijn niet aansprakelijk voor de inhoud. Alleen de besluiten die zijn gepubliceerd in het Publicatieblad van de Europese Unie (te raadplegen in EUR-Lex) zijn authentiek. Deze officiële versies zijn rechtstreeks toegankelijk via de links in dit document
►B
VERORDENING (EG) nr. 561/2006 VAN HET EUROPEES PARLEMENT EN DE RAAD
van 15 maart 2006
tot harmonisatie van bepaalde voorschriften van sociale aard voor het wegvervoer, tot wijziging van Verordeningen (EEG) nr. 3821/85 en (EG) nr. 2135/98 van de Raad en tot intrekking van Verordening (EEG) nr. 3820/85 van de Raad
(Voor de EER relevante tekst)
(PB L 102 van 11.4.2006, blz. 1)
Gewijzigd bij:
Publicatieblad
nr.
blz.
datum
►M1
VERORDENING (EG) Nr. 1073/2009 VAN HET EUROPEES PARLEMENT EN DE RAAD van 21 oktober 2009
L 300
88
14.11.2009
►M2
VERORDENING (EU) Nr. 165/2014 VAN HET EUROPEES PARLEMENT EN VAN DE RAAD van 4 februari 2014
```

### eu-driving-times-regulation-561-2006 p-5498413ebd51948f8f2f01d5 (cited by lk-52d7f63b-13ac-49e2-b1e4-8cf053a90002)

```text
L 60
1
28.2.2014
►M3
VERORDENING (EU) 2020/1054 VAN HET EUROPEES PARLEMENT EN DE RAAD van 15 juli 2020
L 249
1
31.7.2020
►M4
VERORDENING (EU) 2024/1258 VAN HET EUROPEES PARLEMENT EN DE RAAD van 24 april 2024
L 1258
1
2.5.2024
Gerectificeerd bij:
►C1
Rectificatie, PB L 079, 25.3.2011, blz. 26 (561/2006)
►C2
Rectificatie, PB L 195, 20.7.2016, blz. 83 (561/2006)
▼B
VERORDENING (EG) nr. 561/2006 VAN HET EUROPEES PARLEMENT EN DE RAAD
```

### eu-driving-times-regulation-561-2006 p-0277e409b9884fc3025b2cd5 (context by lk-52d7f63b-13ac-49e2-b1e4-8cf053a90002)

```text
van 15 maart 2006
tot harmonisatie van bepaalde voorschriften van sociale aard voor het wegvervoer, tot wijziging van Verordeningen (EEG) nr. 3821/85 en (EG) nr. 2135/98 van de Raad en tot intrekking van Verordening (EEG) nr. 3820/85 van de Raad
(Voor de EER relevante tekst)
HOOFDSTUK I
INLEIDENDE BEPALINGEN
```

### eu-tachograph-regulation-165-2014 p-566c3ddd1951db5170d8a415 (context by lk-52d7f63b-13ac-49e2-b1e4-8cf053a9000b)

```text
1.
De controleapparaten moeten zodanig in de voertuigen worden geïnstalleerd dat enerzijds de bestuurder gemakkelijk vanaf zijn zitplaats de aanwijsinrichting voor de snelheid, de totaalteller en het uurwerk kan controleren en anderzijds alle elementen ervan, met inbegrip van de overbrengingsorganen, zijn beschermd tegen toevallige beschadiging.
2.
De constante van het controleapparaat moet kunnen worden aangepast aan de kenmerkende coëfficiënt van het voertuig door middel van een daartoe geschikte inrichting, de adapter.
Voertuigen met verschillende brugoverbrenging moeten zijn voorzien van een schakelorgaan om deze verschillende overbrengingen automatisch terug te brengen tot de overbrenging waarop het toestel door de adapter op het voertuig is ingesteld.
3.
Na de eerste ijking moet op het voertuig, in de nabijheid van of op het apparaat, een goed zichtbaar installatieplaatje worden bevestigd. Na elke door een erkende installateur of erkende werkplaats verrichte werkzaamheid, waarbij de regeling van de installatie als zodanig moet worden gewijzigd, dient een nieuw installatieplaatje te worden aangebracht, dat het oude vervangt.
Op het installatieplaatje moeten ten minste de volgende gegevens zijn aangebracht:
—
naam, adres of handelsnaam van de erkende installateur, werkplaats of voertuigfabrikant,
—
kenmerkende coëfficiënt van het voertuig in de vorm „w = … omw/km” of „w = … imp/km”,
—
de effectieve omtrek der wielbanden, in de vorm „1 = … mm”,
—
datum waarop de kenmerkende coëfficiënt van het voertuig is vastgesteld en de effectieve cirkelomtrek van de wielbanden is gemeten.
4.
Verzegeling
De volgende onderdelen moeten worden verzegeld:
a)
```

### eu-tachograph-regulation-165-2014 p-3d8d67315d948140dcccb9e4 (cited by lk-52d7f63b-13ac-49e2-b1e4-8cf053a9000b, lk-52d7f63b-13ac-49e2-b1e4-8cf053a9000d)

```text
het installatieplaatje, tenzij het zodanig is aangebracht dat het niet kan worden verwijderd zonder de daarop aangebrachte aanduidingen te vernietigen;
b)
de uiteinden van de verbinding tussen het eigenlijke controleapparaat en het voertuig;
c)
de adapter zelf en de aansluiting ervan op het circuit;
d)
het schakelorgaan voor voertuigen met verschillende brugoverbrengingen;
e)
de verbindingen van de adapter en het schakelorgaan met de overige delen van de installatie;
f)
de in deel III, onder a), punt 7.2, genoemde omhulsels;
g)
ieder omhulsel dat toegang verschaft tot de middelen om de constante van het controleapparaat aan de kenmerkende coëfficiënt van het voertuig aan te passen.
In bijzondere gevallen kunnen andere verzegelingen worden geëist bij de goedkeuring van het model van het apparaat en de plaats van deze verzegelingen moet op het goedkeuringscertificaat worden vermeld.
De onder b), c) en e) van de eerste alinea genoemde verzegelingen mogen worden verwijderd:
—
in noodgevallen;
—
voor het plaatsen, afstellen of repareren van een snelheidsbegrenzer of om het even welke andere tot de verkeersveiligheid bijdragende inrichting;
op voorwaarde dat het controleapparaat op betrouwbare en juiste wijze blijft functioneren en door een erkende installateur of werkplaats onmiddellijk na het plaatsen van de snelheidsbegrenzer dan wel om het even welke andere tot de verkeersveiligheid bijdragende inrichting of in andere gevallen binnen zeven dagen opnieuw wordt verzegeld. Iedere verbreking van deze zegels moet schriftelijk worden gemotiveerd; deze motivering dient ter beschikking van het bevoegde gezag te worden gehouden.
```

### eu-tachograph-regulation-165-2014 p-5969262064311f44eb63fdb0 (cited by lk-52d7f63b-13ac-49e2-b1e4-8cf053a9000b, lk-52d7f63b-13ac-49e2-b1e4-8cf053a9000d)

```text
5.
De kabels waarmee de impulsoverbrenger op het controleapparaat wordt aangesloten, moeten worden beschermd met een naadloos met kunststof bekleed roestvrij stalen omhulsel met krimpverbindingen, tenzij een zelfde mate van bescherming tegen manipulatie wordt verkregen met een andere methode (zoals elektronische beveiliging van de kabels door bijvoorbeeld signaalencryptie), waarmee de aanwezigheid kan worden gedetecteerd van elke inrichting die niet noodzakelijk is voor de goede werking van het controleapparaat en die tot doel heeft de juiste werking van het controleapparaat te verhinderen door kortsluiting, onderbreking of wijziging van de elektronische signalen afkomstig van de snelheids- en afstandsopnemer. Een uit verzegelde verbindingen bestaande aansluiting wordt als naadloos in de zin van deze verordening beschouwd.
Bovengenoemde elektronische beveiliging mag worden vervangen door een elektronische voorziening die ervoor zorgt dat het controleapparaat alle bewegingen van het voertuig, onafhankelijk van het signaal van de snelheids- en afstandsopnemer kan vastleggen.
Voor de toepassing van dit punt zijn voertuigen van de categorieën M1- en N1-voertuigen in de zin van bijlage II, deel A, bij Richtlijn 2007/46/EG van het Europees Parlement en de Raad ( 12 ). Voor dergelijke voertuigen die overeenkomstig deze verordening zijn uitgerust met tachografen en niet zijn ontworpen op de installatie van een gepantserde kabel tussen de afstands- en snelheidssensoren en het controleapparaat, wordt een adapter zo dicht mogelijk bij de afstands- en snelheidssensoren gemonteerd.
De gepantserde kabel wordt gemonteerd tussen de adapter en het controleapparaat.
VI. IJKINGEN EN CONTROLES
De lidstaten wijzen de autoriteiten aan die de ijkingen en controles moeten verrichten.
1. Waarmerking van nieuwe of gerepareerde apparaten
De goede werking en de nauwkeurigheid van de aanwijzingen en registraties, binnen de in deel III, onder f), punt 1, vastgestelde toleranties, moeten voor elk nieuw of gerepareerd apparaat afzonderlijk worden gewaarmerkt met de in deel V, punt 4, eerste paragraaf, onder f), voorgeschreven verzegeling.
De lidstaten kunnen daartoe de eerste ijk invoeren, die de controle en de vaststelling van de overeenstemming van een nieuw of vernieuwd apparaat met het goedgekeurde model en/of met de eisen van deze verordening omvat, of het waarmerken delegeren aan de fabrikanten of hun gemachtigden.
2. Installatie
Bij de installatie in een voertuig moeten het apparaat en de installatie in haar geheel voldoen aan de voorschriften betreffende de maximaal toelaatbare fouten vastgesteld in deel III, onder f), punt 2.
De desbetreffende controleproeven worden door de erkende installateur of werkplaats op hun eigen verantwoordelijkheid uitgevoerd.
3. Periodieke controles
a) Periodieke controles van de in de voertuigen geïnstalleerde apparaten dienen minstens om de twee jaar te geschieden en kunnen onder andere worden uitgevoerd in het kader van de technische inspecties van auto’s.
Deze inspectie omvatten de volgende controles:
—
de goede werking van het apparaat,
—
de aanwezigheid van het goedkeuringsteken op het apparaat,
```

### eu-tachograph-regulation-165-2014 p-bc3c3ecdbbd73986fa61c972 (context by lk-52d7f63b-13ac-49e2-b1e4-8cf053a9000b)

```text
Artikel 21
Praktijktests
1.
De lidstaten kunnen praktijktesten toestaan met betrekking tot tachografen waarvoor nog geen typegoedkeuring is verleend. De lidstaten moeten de door hen toegestane praktijktesten wederzijds erkennen.
2.
Bestuurders en vervoersondernemingen die aan een praktijktest deelnemen, moeten aan de eisen van Verordening (EG) nr. 561/2006 voldoen. Om aan te tonen dat zij aan deze eisen voldoen, volgen de bestuurders de in artikel 35, lid 2, van deze verordening bepaalde procedure.
3.
De Commissie kan door middel van uitvoeringshandelingen bepalen welke procedures bij het uitvoeren van die praktijktesten moeten worden gevolgd en welke formulieren voor het toezicht op deze testen moeten worden gebruikt. De uitvoeringshandelingen worden volgens de in artikel 42, lid 3, bedoelde onderzoeksprocedure vastgesteld.
HOOFDSTUK IV
INSTALLATIE EN CONTROLE
```

### eu-tachograph-regulation-165-2014 p-e96bd0cece09bd59ea0d9a0e (cited by lk-52d7f63b-13ac-49e2-b1e4-8cf053a9000b)

```text
Artikel 22
Installatie en herstelling
1.
De tachograaf mag uitsluitend worden geïnstalleerd of hersteld door een installateur, werkplaats of voertuigfabrikant die overeenkomstig artikel 24 daartoe door de bevoegde autoriteiten van de lidstaten is erkend.
2.
Erkende installateurs, werkplaatsen of voertuigfabrikanten verzegelen de tachograaf in overeenstemming met de specificaties van het typegoedkeuringscertificaat, bedoeld in artikel 15, na te hebben gecontroleerd of deze correct werkt en, in het bijzonder, op een zodanige wijze dat de geregistreerde gegevens niet door manipulatie kunnen worden vervalst of gewijzigd.
3.
De erkende installateur, werkplaats of voertuigfabrikant brengt een speciaal merkteken aan op de verzegeling en voert, in het geval van digitale tachografen, de elektronische beveiligingsgegevens in waarmee echtheidscontrole kan worden verricht. De bevoegde autoriteiten van elke lidstaat zenden de Commissie een register van gebruikte merken en van elektronische veiligheidsgegevens alsmede de noodzakelijke elementen met betrekking tot de gebruikte elektronische veiligheidsgegevens. De Commissie geeft de lidstaten op verzoek toegang tot die informatie.
4.
Het bewijs dat de tachograaf in overeenstemming met de voorschriften van deze verordening is geïnstalleerd, wordt geleverd door een installatieplaatje op een zichtbare en gemakkelijk toegankelijke wijze aan te brengen.
5.
Tachograafonderdelen worden verzegeld zoals aangegeven in het typegoedkeuringscertificaat. Aansluitingen aan de tachograaf waarmee kan worden geknoeid, zoals de aansluiting van de bewegingssensor op de versnellingsbak en, waar van toepassing, het installatieplaatje, worden verzegeld.
Een verzegeling wordt alleen verwijderd of verbroken:
—
door installateurs of werkplaatsen die door de bevoegde instanties, overeenkomstig artikel 24, zijn erkend voor herstelling, onderhoud of ijking van de tachograaf of door controleambtenaren die goed zijn opgeleid en, indien nodig, gemachtigd voor controledoeleinden;
—
voor herstel of wijziging van het voertuig waardoor de verzegeling wordt aangetast. In dergelijke gevallen wordt in het voertuig een verklaring bewaard met vermelding van de datum en het tijdstip waarop de verzegeling is verbroken en van de redenen voor de verwijdering van de verzegeling. De Commissie ontwikkelt via uitvoeringshandelingen een standaardformulier voor een dergelijke verklaring.
▼M1
De verwijderde of verbroken verzegelingen worden door een erkende installateur of werkplaats zonder onnodige vertraging en binnen zeven dagen vanaf de verwijdering of verbreking ervan, vervangen. Wanneer de zegels voor controledoeleinden zijn verwijderd of verbroken, kunnen zij zonder onnodige vertraging worden vervangen door een controlerend ambtenaar die is uitgerust met verzegelingsapparatuur en een uniek speciaal merkteken.
Wanneer een controlerend ambtenaar een verzegeling verwijdert, wordt de controlekaart in de tachograaf ingebracht vanaf de verwijdering van de verzegeling tot de voltooiing van de inspectie, ook wanneer een nieuwe verzegeling wordt aangebracht. De controlerend ambtenaar verschaft een schriftelijke verklaring die minstens de volgende informatie bevat:
```

### eu-tachograph-regulation-165-2014 p-0d1c0a0b76202e357906dffe (cited by lk-52d7f63b-13ac-49e2-b1e4-8cf053a9000b, lk-52d7f63b-13ac-49e2-b1e4-8cf053a9000d)

```text
—
het voertuigidentificatienummer;
—
de naam van de ambtenaar;
—
de controleautoriteit en de lidstaat;
—
het nummer van de controlekaart;
—
het nummer van de verwijderde verzegeling;
—
de datum en het tijdstip waarop de verzegeling is verwijderd;
—
het nummer van de nieuwe verzegeling, indien de controlerend ambtenaar een nieuwe verzegeling heeft aangebracht.
Voordat de verzegelingen worden vervangen, wordt de tachograaf door een erkende werkplaats gecontroleerd en geijkt, behalve wanneer een verzegeling voor controledoeleinden is verwijderd of verbroken en door een controlerend ambtenaar is vervangen.
▼B
```

### eu-tachograph-regulation-165-2014 p-ee7f2c6c4a41ff368f9c2f45 (cited by lk-52d7f63b-13ac-49e2-b1e4-8cf053a9000b, lk-52d7f63b-13ac-49e2-b1e4-8cf053a9000d)

```text
Artikel 23
Inspectie van tachografen
1.
Tachografen worden regelmatig door een erkende werkplaats geïnspecteerd. Ten minste om de twee jaar wordt een routine-inspectie uitgevoerd.
2.
De inspecties als bedoeld in lid 1 omvatten minstens het volgende:
—
of de tachograaf correct is geïnstalleerd en geschikt is voor het voertuig;
—
of de tachograaf correct werkt;
—
of de tachograaf het typegoedkeuringsmerk draagt;
—
of er een installatieplaatje aanwezig is;
—
of alle verzegelingen intact en effectief zijn;
—
of er manipulatieapparaten aan de tachograaf zijn bevestigd en of er sporen zijn van het gebruik van dergelijke apparaten;
—
de bandenmaat en de effectieve omtrek van de banden.
```

### eu-tachograph-regulation-165-2014 p-25f7eafceac9b6d7f8e22de2 (cited by lk-52d7f63b-13ac-49e2-b1e4-8cf053a9000b)

```text
02014R0165 — NL — 31.12.2024 — 003.001
Onderstaande tekst dient louter ter informatie en is juridisch niet bindend. De EU-instellingen zijn niet aansprakelijk voor de inhoud. Alleen de besluiten die zijn gepubliceerd in het Publicatieblad van de Europese Unie (te raadplegen in EUR-Lex) zijn authentiek. Deze officiële versies zijn rechtstreeks toegankelijk via de links in dit document
►B
VERORDENING (EU) Nr. 165/2014 VAN HET EUROPEES PARLEMENT EN VAN DE RAAD
van 4 februari 2014
betreffende tachografen in het wegvervoer, tot intrekking van Verordening (EEG) nr. 3821/85 van de Raad betreffende het controleapparaat in het wegvervoer en tot wijziging van Verordening (EG) nr. 561/2006 van het Europees Parlement en de Raad tot harmonisatie van bepaalde voorschriften van sociale aard voor het wegvervoer
(Voor de EER relevante tekst)
(PB L 060 van 28.2.2014, blz. 1)
Gewijzigd bij:
Publicatieblad
nr.
blz.
datum
►M1
VERORDENING (EU) 2020/1054 VAN HET EUROPEES PARLEMENT EN DE RAAD van 15 juli 2020
L 249
1
31.7.2020
►M2
VERORDENING (EU) 2024/1230 VAN HET EUROPEES PARLEMENT EN DE RAAD van 24 april 2024
```

### eu-tachograph-regulation-165-2014 p-6eb37227a242840f9c76421a (context by lk-52d7f63b-13ac-49e2-b1e4-8cf053a9000b)

```text
L 1230
1
29.4.2024
▼B
VERORDENING (EU) Nr. 165/2014 VAN HET EUROPEES PARLEMENT EN VAN DE RAAD
van 4 februari 2014
betreffende tachografen in het wegvervoer, tot intrekking van Verordening (EEG) nr. 3821/85 van de Raad betreffende het controleapparaat in het wegvervoer en tot wijziging van Verordening (EG) nr. 561/2006 van het Europees Parlement en de Raad tot harmonisatie van bepaalde voorschriften van sociale aard voor het wegvervoer
(Voor de EER relevante tekst)
HOOFDSTUK I
BEGINSELEN, TOEPASSINGSGEBIED EN VOORSCHRIFTEN
```

### eu-tachograph-regulation-165-2014 p-506532382832644847f0cab1 (context by lk-52d7f63b-13ac-49e2-b1e4-8cf053a9000b, lk-52d7f63b-13ac-49e2-b1e4-8cf053a9000d, lk-9e936f87-e2d8-4f17-8f16-854c31030895)

```text
r)
„ongeldige kaart” : een kaart die gebrekkig is gebleken of waarvan de eerste authenticatie is mislukt, of waarvan de geldigheidsduur nog niet begonnen of reeds verstreken is;
s)
„periodieke controle” : een reeks verrichtingen die worden uitgevoerd om te controleren of de tachograaf goed werkt en de instellingen overeenkomen met de voertuigparameters en of er geen manipulatieapparatuur aan de tachograaf is bevestigd;
t)
„reparatie” : reparatie van een bewegingssensor of van een voertuigunit waarvoor de loskoppeling van de stroomvoorziening of, zijn loskoppeling van andere componenten van de tachograaf, of het openen van de bewegingssensor of de voertuigunit, nodig is;
u)
„typegoedkeuring” : een proces ter certificering, door een lidstaat, overeenkomstig artikel 13, dat de tachograaf, de belangrijke componenten ervan of de op de markt in te voeren tachograafkaart voldoen aan de eisen van deze verordening;
v)
„interoperabiliteit” : het vermogen van systemen en van de daaraan ten grondslag liggende bedrijfsprocessen om onderling gegevens uit te wisselen en informatie te delen;
w)
„interface” : een installatie tussen systemen die de communicatiemiddelen verschaft waardoor deze systemen zich met elkaar in verbinding kunnen stellen en met elkaar in wisselwerking kunnen treden;
x)
„tijdmeting” : een permanente digitale vastlegging van de gecoördineerde universele datum en tijd (UTC);
y)
„tijdafstelling” : een automatische afstelling van de lopende tijd met geregelde tussenpozen en binnen een maximale tolerantie van één minuut of een afstelling tijdens een kalibrering;
z)
„open norm” : een norm vastgelegd in een normspecificatiedocument, vrij van of tegen geringe kosten verkrijgbaar en die gratis of voor een gering bedrag gekopieerd, verspreid en gebruikt mag worden.
```

### eu-tachograph-regulation-165-2014 p-b980b2e0a5d6cbeb78ffe389 (cited by lk-52d7f63b-13ac-49e2-b1e4-8cf053a9000b, lk-52d7f63b-13ac-49e2-b1e4-8cf053a9000d, lk-9e936f87-e2d8-4f17-8f16-854c31030895)

```text
Artikel 3
Toepassingsgebied
1.
De tachografen worden geïnstalleerd en gebruikt in voertuigen, bestemd voor het vervoer van personen of goederen over de weg, die in een lidstaat zijn ingeschreven en waarop Verordening (EG) nr. 561/2006 van toepassing is.
2.
De lidstaten mogen de in artikel 13, leden 1 en 3, van Verordening (EG) nr. 561/2006 bedoelde voertuigen van de toepassing van deze verordening vrijstellen.
3.
De lidstaten mogen voertuigen die bestemd zijn voor het overeenkomstig artikel 14, lid 1, van Verordening (EG) nr. 561/2006 bedoelde vervoer waarvoor een uitzondering is toegestaan, van de toepassing van deze verordening vrijstellen.
De lidstaten kunnen voertuigen die bestemd zijn voor het overeenkomstig artikel 14, lid 2, van Verordening (EG) nr. 561/2006 bedoelde vervoer waarvoor een uitzondering is toegestaan, van de toepassing van deze verordening vrijstellen; zij stellen de Commissie onmiddellijk in kennis van de vrijstelling.
▼M1
4.
Uiterlijk drie jaar na het einde van het jaar van inwerkingtreding van de in artikel 11, tweede alinea, genoemde gedetailleerde bepalingen, worden de volgende categorieën voertuigen die in een andere lidstaat dan de lidstaat van inschrijving worden gebruikt, voorzien van een slimme tachograaf zoals bepaald in de artikelen 8, 9 en 10 van deze verordening:
a)
voertuigen uitgerust met een analoge tachograaf;
b)
voertuigen uitgerust met een digitale tachograaf die voldoet aan de specificaties van bijlage I B bij Verordening (EEG) nr. 3821/85, die tot en met 30 september 2011 van toepassing waren;
c)
voertuigen uitgerust met een digitale tachograaf die voldoet aan de specificaties van bijlage I B bij Verordening (EEG) nr. 3821/85, die sinds 1 oktober 2011 van toepassing zijn, en
d)
voertuigen uitgerust met een digitale tachograaf die voldoet aan de specificaties van bijlage I B bij Verordening (EEG) nr. 3821/85, die sinds 1 oktober 2012 van toepassing zijn.
```

### eu-tachograph-regulation-165-2014 p-a926786f8325bec131cafe8b (context by lk-52d7f63b-13ac-49e2-b1e4-8cf053a9000b, lk-52d7f63b-13ac-49e2-b1e4-8cf053a9000d, lk-9e936f87-e2d8-4f17-8f16-854c31030895)

```text
4 bis.
Uiterlijk vier jaar na de inwerkingtreding van de in artikel 11, tweede alinea, genoemde gedetailleerde bepalingen, worden voertuigen uitgerust met een slimme tachograaf die voldoet aan bijlage I C bij Uitvoeringsverordening (EU) 2016/799 van de Commissie ( 10 ), die in een andere lidstaat dan de lidstaat van inschrijving worden gebruikt, voorzien van een slimme tachograaf zoals bepaald in de artikelen 8, 9 en 10 van deze verordening.
▼B
5.
De lidstaten kunnen met betrekking tot binnenlands vervoer de installatie en het gebruik van tachografen in overeenstemming met deze verordening verplicht stellen in alle voertuigen waarvoor hun installatie en het gebruik daarvan niet op een andere wijze op grond van lid 1 verplicht is.
```

### eu-driving-times-regulation-561-2006 p-e60dff5f537b72c9c446f65b (context by lk-52d7f63b-13ac-49e2-b1e4-8cf053a9000b, lk-52d7f63b-13ac-49e2-b1e4-8cf053a9000d, lk-9e936f87-e2d8-4f17-8f16-854c31030895)

```text
Artikel 1
Deze verordening geeft voorschriften voor de rijtijden, de onderbrekingen en de rusttijden van bestuurders in het wegvervoer van goederen en personen, met als doel de voorwaarden voor concurrentie tussen verschillende wijzen van vervoer over land te harmoniseren, met name met betrekking tot de wegvervoersector, en ter verbetering van de werkomstandigheden en de verkeersveiligheid. De verordening heeft tevens tot doel betere controle en handhaving door de lidstaten en betere arbeidsomstandigheden in de wegvervoerssector te bevorderen.
```

### eu-driving-times-regulation-561-2006 p-aad2f7fedae942cb597b69da (cited by lk-52d7f63b-13ac-49e2-b1e4-8cf053a9000b, lk-52d7f63b-13ac-49e2-b1e4-8cf053a9000d, lk-9e936f87-e2d8-4f17-8f16-854c31030895)

```text
Artikel 2
1.
Deze verordening is van toepassing op wegvervoer:
a)
van goederen waarbij de toegestane maximummassa van de voertuigen, dat van de aanhangwagens of opleggers inbegrepen, meer dan 3,5 ton bedraagt; of
▼M3
a bis)
met ingang van 1 juli 2026, van goederen in het internationale vervoer of bij cabotage, waarbij de toegestane maximummassa van het voertuig, dat van aanhangwagens of opleggers inbegrepen, meer dan 2,5 ton bedraagt, of
▼B
b)
van personen door voertuigen die zijn gebouwd of permanent zijn toegerust om meer dan negen personen, de bestuurder daaronder begrepen, te kunnen vervoeren en die daartoe zijn bestemd.
2.
Deze verordening is, ongeacht het land waar het voertuig is ingeschreven, van toepassing op wegvervoer dat plaatsvindt:
a)
uitsluitend binnen de Gemeenschap; of
b)
tussen de Gemeenschap, Zwitserland en de landen die partij zijn bij de Overeenkomst betreffende de Europese Economische Ruimte.
3.
De AETR is, in plaats van deze verordening, van toepassing op internationale vervoersactiviteiten over de weg die gedeeltelijk buiten de in lid 2 gedefinieerde gebieden plaatsvinden, met:
a)
```

### eu-driving-times-regulation-561-2006 p-5037a783b310e8cc0e78f73a (context by lk-52d7f63b-13ac-49e2-b1e4-8cf053a9000b, lk-52d7f63b-13ac-49e2-b1e4-8cf053a9000d, lk-9e936f87-e2d8-4f17-8f16-854c31030895)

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

### tachograph-royal-decree-2016 p-9707d77d8f34b88c93edfeff (context by lk-52d7f63b-13ac-49e2-b1e4-8cf053a9000b, lk-52d7f63b-13ac-49e2-b1e4-8cf053a9000d, lk-9e936f87-e2d8-4f17-8f16-854c31030895)

```text
Art. 2.Voor de toepassing van dit besluit wordt verstaan onder :
1° Verordening 165/2014 : Verordening (EU) nr. 165/2014 van het Europees Parlement en van de Raad van 4 februari 2014 betreffende tachografen in het wegvervoer, tot intrekking van Verordening (EEG) nr. 3821/85 van de Raad betreffende het controleapparaat in het wegvervoer en tot wijziging van Verordening (EG) nr. 561/2006 van het Europees Parlement en de Raad tot harmonisatie van bepaalde voorschriften van sociale aard voor het wegvervoer;
2° Verordening 561/2006 : Verordening (EG) nr. 561/2006 van het Europees Parlement en de Raad van 15 maart 2006 tot harmonisatie van bepaalde voorschriften van sociale aard voor het wegvervoer, tot wijziging van Verordeningen (EEG) nr. 3821/85 en (EG) nr. 2135/98 van de Raad en tot intrekking van Verordening (EEG) nr. 3820/85 van de Raad;
3° AETR : Europese overeenkomst nopens de arbeidsvoorwaarden voor de bemanningen van motorrijtuigen in het internationale vervoer over de weg, ondertekend te Genève op 1 juli 1970, zoals gewijzigd bij amendementen 1 tot en met 6;
4° Richtlijn 2002/15 : Richtlijn 2002/15/EG van het Europees Parlement en de Raad van 11 maart 2002 betreffende de organisatie van de arbeidstijd van personen die mobiele werkzaamheden in het wegvervoer uitoefenen;
5° de administratie : het Directoraat-generaal Wegvervoer en Verkeersveiligheid van de Federale Overheidsdienst Mobiliteit en Vervoer;
6° de Minister : de minister die het wegvervoer en de verkeersveiligheid onder zijn bevoegdheden heeft;
7° de afgevaardigde van de Minister : de Directeur-generaal van het Directoraat-generaal Wegvervoer en Verkeersveiligheid bij de Federale Overheidsdienst Mobiliteit en Vervoer;
8° bevoegde instantie : de instantie die de uitgifte en de verdeling van de tachograafkaarten als opdracht heeft;
9° erkende werkplaats : ieder installateur of hersteller in bezit van de in artikel 6 bedoelde erkenning;
10° [1 tachograaflokaal : beveiligd lokaal in de erkende werkplaats waar de overeenkomstig dit besluit en zijn bijlagen vereiste zaken bewaard worden, waaronder gedownloade tachograafgegevens en werkplaatskaarten, evenals alle noodzakelijk materiaal voor tachograafwerkzaamheden (verzegeltangen, verzegelingen, installatieklevers, reserveonderdelen, ...) en dat bij afwezigheid in het lokaal van een erkende installateur of hersteller op slot moet zijn;]1
11° houder van het voertuig : hetzij de eigenaar, hetzij de tijdelijke gebruiker, hetzij de bestuurder;
12° zelfstandige bestuurder : eenieder wiens voornaamste beroepsactiviteit erin bestaat met een communautaire vergunning of een andere beroepsbevoegdheid wegvervoer te verrichten, tegen vergoeding personen of goederen over de weg te vervoeren en die gerechtigd is om voor eigen rekening te werken en die niet aan een werkgever gebonden is door een arbeidsovereenkomst of door enige andere arbeidsrechtelijke ondergeschiktheidsrelatie, die de bedoelde activiteiten vrij kan organiseren, wiens inkomsten rechtstreeks afhankelijk zijn van de gemaakte winst en die vrij is om individueel of in samenwerking met andere zelfstandige bestuurders handelsbetrekkingen met een of verscheidene klanten te onderhouden;
13° arbeidstijd van zelfstandige bestuurders : elke periode tussen het begin en het einde van het werk, waarin de zelfstandige bestuurder op de werkplek is, ter beschikking van de klant staat en zijn taken of activiteiten uitoefent, andere dan algemeen administratief werk dat niet direct verband houdt met het specifieke vervoer in kwestie;
14° week : de periode tussen maandag 00.00 uur en zondag 24.00 uur;
15° nachttijd : een periode van ten minste vijf uur, tussen 00.00 uur en 07.00 uur;
16° nachtarbeid : elk werk dat in de nachttijd wordt verricht.
----------
(1)<KB 2019-04-07/10, art. 1, 003; Inwerkingtreding : 04-05-2019>
```

### tachograph-royal-decree-2016 p-d0077e18884318120fe35c05 (cited by lk-52d7f63b-13ac-49e2-b1e4-8cf053a9000b, lk-52d7f63b-13ac-49e2-b1e4-8cf053a9000d, lk-9e936f87-e2d8-4f17-8f16-854c31030895)

```text
Art. 3. De tachograaf moet niet geïnstalleerd zijn of moet, wanneer deze geïnstalleerd is, niet gebruikt worden in :
- voertuigen die geen wegvervoer verrichten in de zin van artikel 2 van Verordening 561/2006;
- voertuigen bedoeld in artikel 3 van Verordening 561/2006;
- voertuigen bedoeld in artikel 40;
- voertuigen bedoeld in artikel 2, lid 2 van de AETR.
HOOFDSTUK 2. - Bepalingen inzake de tachograaf
Afdeling 1. - Productie en typegoedkeuringen van tachografen en hun accessoires
```

### tachograph-royal-decree-2016 p-b005550f4c13ca90ae565374 (context by lk-52d7f63b-13ac-49e2-b1e4-8cf053a9000b, lk-52d7f63b-13ac-49e2-b1e4-8cf053a9000d, lk-9e936f87-e2d8-4f17-8f16-854c31030895)

```text
Art. 4.§ 1. Elke aanvraag om goedkeuring van een type van tachograaf, registratieblad, interface of geheugenkaart wordt ingediend door de fabrikant of zijn gevolmachtigde bij de [1 Federale Overheidsdienst Mobiliteit en Vervoer, Directoraat Generaal Wegvervoer en Verkeersveiligheid, Directie Certificatie en Toezicht]1.
Deze dienst bepaalt de frequentie van de testen zoals bedoeld in artikel 20, lid 1 van Verordening 165/2014.
Deze dienst mag, onder zijn toezicht en zijn verantwoordelijkheid, de uitvoering van bepaalde voorafgaande proeven aan andere laboratoria toewijzen, voor zover deze erkend zijn conform de tot de reeks EN 17000 behorende normen. De accreditatie wordt verleend :
1° hetzij door BELAC, Belgische accreditatieinstelling;
2° hetzij door een accreditatieinstelling die lid is van de EA (European Cooperation for Accreditation).
De aanvraag gaat vergezeld van beschrijvende documenten die toelaten de gelijkvormigheid van het type aan de voorschriften bepaald in artikel 12 van Verordening 165/2014 controleren.
§ 2. [1 de Minister bevoegd voor Mobiliteit]1 of zijn afgevaardigde verleent de goedkeuring, schorst ze of trekt ze in. Hij kent het in artikel 14 van Verordening 165/2014 bedoelde typegoedkeuringsmerk toe.
----------
(1)<KB 2019-04-07/10, art. 2, 003; Inwerkingtreding : 04-05-2019>
```

### tachograph-royal-decree-2016 p-6316fc95ea0abb21d980d630 (context by lk-52d7f63b-13ac-49e2-b1e4-8cf053a9000b, lk-52d7f63b-13ac-49e2-b1e4-8cf053a9000d, lk-9e936f87-e2d8-4f17-8f16-854c31030895)

```text
Art. 39. Voor nationaal vervoer verricht binnen een straal van 50 kilometer rond de standplaats van het voertuig, met inbegrip van het grondgebied van de gemeenten waarvan het centrum binnen die straal ligt, wordt de minimumleeftijd van de bijrijders teruggebracht tot 16 jaar, op voorwaarde dat zulks geschiedt met het oog op de beroepsopleiding en binnen de grenzen van de nationale arbeidswetgeving.
```

### tachograph-royal-decree-2016 p-75afb259de943532efa038d0 (cited by lk-52d7f63b-13ac-49e2-b1e4-8cf053a9000b, lk-52d7f63b-13ac-49e2-b1e4-8cf053a9000d, lk-9e936f87-e2d8-4f17-8f16-854c31030895)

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

### tachograph-royal-decree-2016 p-c229ad25139764327c724ff8 (cited by lk-52d7f63b-13ac-49e2-b1e4-8cf053a9000b, lk-52d7f63b-13ac-49e2-b1e4-8cf053a9000d, lk-9e936f87-e2d8-4f17-8f16-854c31030895)

```text
(2)<KB 2025-03-07/02, art. 1, 005; Inwerkingtreding : 19-03-2025>
```

### tachograph-royal-decree-2016 p-3d3da42ac9bc06e3f5ed5c40 (context by lk-52d7f63b-13ac-49e2-b1e4-8cf053a9000b, lk-52d7f63b-13ac-49e2-b1e4-8cf053a9000d, lk-9e936f87-e2d8-4f17-8f16-854c31030895)

```text
Art. 41. Het is niet verplicht om de verkorting van wekelijkse rusttijd te compenseren zoals voorzien in artikel 8, lid 6, tweede streepje van Verordening 561/2006, bij gebruik van voertuigen voor truckruns : parades met filantropisch en niet-commercieel karakter, waarbij vrachtwagenchauffeurs onbetaald en op trage snelheid een stad of meerdere dorpen in België met gehandicapte kinderen aan boord doorkruisen.
De bestuurders kunnen slechts eenmaal per jaar, op vrijwillige wijze, deelnemen aan deze truckruns, die zich enkel kunnen afspelen in het weekend.
Deze niet-commerciële verplaatsingen mogen noch een concurrentievoordeel opleveren voor de ondernemingen die eraan deelnemen, noch een negatieve invloed hebben op de verkeersveiligheid.
Zowel het ingevulde deelnemersformulier als een afschrift van het besluit van de Europese Commissie van 22 juni 2011 waarbij België wordt gemachtigd een uitzondering toe te staan op de toepassing van artikel 8 van Verordening 561/2006, dienen zich in het voertuig te bevinden. Beide documenten zijn beschikbaar op de website van de Federale Overheidsdienst Mobiliteit en Vervoer.
HOOFDSTUK 4. - Arbeidstijd van de zelfstandige bestuurders
```

### eu-tachograph-regulation-165-2014 p-3fea6d344a7b6b25847aa1f6 (cited by lk-52d7f63b-13ac-49e2-b1e4-8cf053a9000d)

```text
—
de aanwezigheid van het installatieplaatje,
—
de ongeschonden staat van de zegels van het apparaat en van de andere installatieonderdelen,
—
de effectieve omtrek van de banden.
b) Een controle op de naleving van de voorschriften van deel III, onder f), punt 3, betreffende de maximaal toelaatbare fouten in gebruik moet ten minste eens in de zes jaar worden uitgevoerd; iedere lidstaat kan echter voor de op zijn grondgebied ingeschreven voertuigen een kortere controle termijn voorschrijven. Bij deze controle moet het installatieplaatje worden vervangen.
4. Vaststelling van afwijkingen
De vaststelling van de afwijkingen bij installatie en gebruik geschiedt onder de volgende omstandigheden, die beschouwd moeten worden als normale beproevingsvoorwaarden:
—
onbelast voertuig, in normale rij-omstandigheden,
—
bandenspanning overeenkomstig de door de fabrikant verstrekte gegevens,
—
slijtage van de banden binnen de door de geldende voorschriften toegestane grenzen,
—
voortbeweging van het voertuig: het voertuig moet zich, aangedreven door zijn eigen motor, in rechte lijn over een plat vlak bewegen met een snelheid van 50 ± 5 km/h; de controle kan ook plaatsvinden op een daartoe geschikte proefbank, op voorwaarde dat de uitslag ervan een vergelijkbare nauwkeurigheid bezit.
BIJLAGE II
GOEDKEURINGSMERK EN GOEDKEURINGSCERTIFICAAT
I. GOEDKEURINGSMERK
```

### eu-tachograph-regulation-165-2014 p-eb6124a18e25189f0849321a (context by lk-52d7f63b-13ac-49e2-b1e4-8cf053a9000d)

```text
1. Het goedkeuringsmerk bestaat uit:
a)
een rechthoek waarbinnen een kleine letter „e” is aangebracht, gevolgd door een onderscheidingsnummer of een onderscheidingsletter van het land waar de goedkeuring werd afgegeven:
België
6,
Bulgarije
34,
Tsjechië
8,
Denemarken
18,
Duitsland
1,
Estland
29,
Ierland
24,
Griekenland
23,
Spanje
```

### tachograph-royal-decree-2016 p-0bf7275bd85a717ca26b12ab (context by lk-52d7f63b-13ac-49e2-b1e4-8cf053a9000d)

```text
Art. 26. De hiertoe gemachtigde ambtenaren van de Federale Overheidsdienst Mobiliteit en Vervoer kunnen te allen tijde en overal de erkende werkplaatsen controleren.
De Minister kan, onder de voorwaarden vastgesteld in bijlage III, bevoegde instellingen erkennen om de in het eerste lid bedoelde controles uit te voeren. Deze instellingen zijn niet betrokken bij de fabricatie, de invoer of het in de handel brengen van tachografen.
Onderafdeling 5. - Inspectie van de tachograafplichtige voertuigen
```

### tachograph-royal-decree-2016 p-a1c2915dedc51478770a7482 (cited by lk-52d7f63b-13ac-49e2-b1e4-8cf053a9000d)

```text
Art. 27. De voertuigen, onderworpen aan het in artikel 2 van Verordening 561/2006 bedoelde toepassingsgebied, ondergaan minstens om de twee jaar een inspectie van de tachograaf en van zijn installatie in haar geheel, overeenkomstig artikel 23 van Verordening 165/2014. Deze inspectie gebeurt met inbegrip van een ijking. Bij deze inspectie moet de installateur het installatieplaatje vernieuwen.
De in het eerste lid bedoelde inspectie vindt eveneens plaats :
- bij het in verkeer brengen of bij het opnieuw in verkeer brengen van het voertuig;
- na elke herstelling, na elke wijziging van de karakteristieke coëfficiënt van het voertuig of van de effectieve bandenomtrek of wanneer het UTC uurwerk een afwijking vertoont van meer dan twintig minuten;
- telkens wanneer een in artikel 47, § 1, bedoelde controleambtenaar het eist. Wanneer de tachograaf conform bevonden wordt met de bepalingen van de Verordening 165/2014, zijn de inspectiekosten ten laste van de Staat.
```

### tachograph-royal-decree-2016 p-8214c45d4c3c50dd5cddc3aa (context by lk-52d7f63b-13ac-49e2-b1e4-8cf053a9000d)

```text
Art. 28.[1 § 1. Op het installatieplaatje van de digitale en analoge tachografen staan de volgende vermeldingen :
- naam, adres en erkenningsnummer van de installateur;
- de bandenmaat van de aangedreven wielen;
- de gemiddelde effectieve bandenomtrek van de aangedreven wielen in de vorm van "l = ... mm";
- de kenmerkende coëfficiënt van het voertuig in de vorm van "w = ... omw/km" of "w = ... imp/km";
- de constante van de tachograaf, in de vorm van "k = ... omw/km" of "k = ... imp/km";
- het chassisnummer van het voertuig;
- het serienummer van de tachograaf;
- de datum waarop de kenmerkende coëfficiënt van het voertuig en van de effectieve bandenomtrek van de aangedreven wielen opgemeten is.
Het model van het installatieplaatje wordt bepaald door de administratie.
§ 2. Op het installatieplaatje van de slimme tachograaf staan minstens de volgende vermeldingen :
- naam, adres of handelsnaam van de erkende installateur of werkplaats;
- kenmerkende coëfficiënt van het voertuig in de vorm "w = ... imp/km";
- constante van het controleapparaat in de vorm "k = ... imp/km";
- effectieve omtrek van de wielbanden, in de vorm "l = ... mm";
- bandenmaat;
- de datum waarop de kenmerkende coëfficiënt van het voertuig is vastgesteld en waarop de effectieve omtrek van de wielbanden is gemeten;
- VIN van het voertuig;
- de aanwezigheid (of afwezigheid) van een externe GNSS-module;
- het serienummer van de externe GNSS-module;
```

### eu-tachograph-regulation-165-2014 p-4b98d25b4a6a092ebf6d8ce8 (context by lk-52d7f63b-13ac-49e2-b1e4-8cf053a9000d)

```text
3.
De werkplaats stelt een inspectierapport op ingeval onregelmatigheden in de werking van de tachograaf moesten worden verholpen, onafhankelijk of dit plaatsvond als gevolg van een periodieke inspectie of van een inspectie op specifiek verzoek van de bevoegde nationale autoriteit. Zij houden een lijst van alle inspectierapporten bij.
4.
Inspectierapporten worden minstens twee jaar nadat ze zijn opgesteld, bewaard. De lidstaten besluiten of tijdens die periode inspectierapporten moeten worden bewaard of aan de bevoegde autoriteit worden gestuurd. In het eerste geval worden de rapporten van de gedurende de bewaartermijn uitgevoerde inspecties en ijkingen op verzoek ter inzage gegeven aan de bevoegde instantie.
```

### tachograph-royal-decree-2016 p-64735617c1edbc874a04bc0b (context by lk-52d7f63b-13ac-49e2-b1e4-8cf053a9000d)

```text
Art. 51. Opgeheven worden :
- het koninklijk besluit van 14 juli 2005 houdende uitvoering van de verordening (EEG) nr. 3821/85 van 20 december 1985 betreffende het controleapparaat in het wegvervoer, met uitzondering van artikel 14, § 3;
- het koninklijk besluit van 9 april 2007 houdende uitvoering van verordening (EG) nr. 561/2006 van het Europees Parlement en de Raad van 15 maart 2006 tot harmonisatie van bepaalde voorschriften van sociale aard voor het wegvervoer, tot wijziging van verordeningen (EEG) nr. 3821/85 en (EG) nr. 2135/98 van de Raad en tot intrekking van verordening (EEG) nr. 3820/85 van de Raad en houdende gedeeltelijke omzetting van de Richtlijn 2002/15/EG van het Europees Parlement en de Raad van 11 maart 2002 betreffende de organisatie van de arbeidstijd van personen die mobiele werkzaamheden in het wegvervoer uitoefenen.
Verwijzingen naar de ingetrokken koninklijke besluiten gelden als verwijzingen naar dit besluit.
```

### tachograph-royal-decree-2016 p-ba357a391e519886a851a695 (cited by lk-52d7f63b-13ac-49e2-b1e4-8cf053a9000d)

```text
Art. 52. Dit besluit treedt in werking de dag waarop het in het Belgisch Staatsblad wordt bekendgemaakt.
```

### tachograph-royal-decree-2016 p-bbac625ca0ac1e0cdd6c0a5d (context by lk-52d7f63b-13ac-49e2-b1e4-8cf053a9000d)

```text
Art. 53. De minister bevoegd voor het Vervoer over de weg, de minister bevoegd voor Economie, de minister bevoegd voor Binnenlandse Zaken, de minister bevoegd voor Justitie, de minister bevoegd voor Sociale Zaken, de minister bevoegd voor Financiën en de minister bevoegd voor de Bestrijding van sociale fraude, zijn, ieder wat hem betreft, belast met de uitvoering van dit besluit.
BIJLAGEN.
Art. N1. Bijlage 1. - VOORWAARDEN OM DE ERKENNING ALS INSTALLATEUR OF HERSTELLER VAN TACHOGRAFEN TE BEKOMEN
A. SPECIFIEKE BEPALINGEN BETREFFENDE DE ERKENNING ALS INSTALLATEUR VAN ANALOGE TACHOGRAFEN
De erkenning in de hoedanigheid van installateur is onderworpen aan het bezit, op het tijdstip van de indiening van het verzoek, van de volgende uitrusting:
I. Ten aanzien van de controle van de tachografen vóór de opstelling in de voertuigen :
a)een snelheidssimulator die het gehele meetbereik van de op te stellen tachografen kan doorlopen. De meetresultaten in omwentelingen per km moeten op één omwenteling na en de snelheden in 0,1 km/h afleesbaar zijn;
b) een geschikte gelijkspanningsbron;
c) een afleesinrichting voor de registratiebladen (schijven) met een ingebouwd vergrootglas;
d) een voorraad geschikte registratiebladen voor de te installeren tachografen.
[1 Het in de punten a) en b) genoemd materiaal is niet vereist wanneer de installateur geen mechanische tachografen behandelt.]1
Deze uitrusting bevindt zich in een lokaal dat bestemd is voor de bedoelde werkzaamheden, metingen en controles.
II. Ten aanzien van de opstelling in de voertuigen :
a) een meetbaan van min. 20 m nuttige lengte op een horizontale en vlakke grond, steeds beschikbaar binnen het bedrijf voor de bepaling van de coëfficiënt " w " met een nauwkeurigheid van 0,25 %. In geval van overmacht behoorlijk vastgesteld is een meetbaan in de onmiddellijke nabijheid van het bedrijf toegestaan.
De begin- en eindmerken worden op een zichtbare, onuitwisbare en onverplaatsbare wijze aangebracht;
b) een richtspriet;
c) een stalen lint, dubbele decameter waarvoor een kalibreringsattest werd afgeleverd of die in de nauwkeurigheidsklasse II, werd geijkt, schaaldeel 0,5 cm of minder;
d) een manometer voor het nazicht van de bandendruk en een oppompsysteem waarmede de door de fabrikanten van banden en voertuigen voorgeschreven druk kan bereikt worden. Deze manometer, met geschikt meetbereik, mag geen schaaldeelwaarde vertonen van meer dan 0,25 bar en de miswijzing mag niet meer bedragen dan 2 % van de bovengrenswaarde van de meetschaal;
e) een drievoet met een aftekeningsas voor het aanbrengen van de merktekens op de banden, en op de grond, of een schietlood;
f) een impulsenteller met een schaaldeel van 1 impuls of minder;
```

### tachograph-royal-decree-2016 p-3b68d62c5b7367d0dc4ddbc6 (context by lk-52d7f63b-13ac-49e2-b1e4-8cf053a9000d)

```text
NL
FR
DE
Andere informatie en diensten van de overheid: www.belgium.be
Menu
Belgisch Staatsblad
Bijlage van de
Rechtspersonen
Justel
databank
FAQ
Home
Justel databank
Dossiernummer : 2016101701
Naar boven
Naar boven
```

### tachograph-royal-decree-2016 p-89ae1917e284d286842f1ca1 (cited by lk-52d7f63b-13ac-49e2-b1e4-8cf053a9000d)

```text
Titel
2016014165
17 OKTOBER 2016. - Koninklijk besluit inzake de tachograaf en de rij- en rusttijden(NOTA : Raadpleging van vroegere versies vanaf 24-10-2016 en tekstbijwerking tot 19-03-2025)
Bron: Mobiliteit en Vervoer
Publicatie: 24 oktober 2016
Nummer: 2016014165
bladzijde: 71461
Dossiernummer: 2016-10-17/01
Inwerkingtreding : 24 oktober 2016
Deze tekst heeft de volgende teksten gewijzigd:
2007014122 2005014115 2000014182
4 gearchiveerde versies
4 uitvoeringbesluiten
```

### tachograph-royal-decree-2016 p-b197c262e73e54f83239b17a (context by lk-52d7f63b-13ac-49e2-b1e4-8cf053a9000d)

```text
Inhoudstafel
HOOFDSTUK 1. - Inleidende bepalingen
```

### tachograph-royal-decree-2016 p-8c2f2ec0453cdcfc0da35419 (context by lk-52d7f63b-13ac-49e2-b1e4-8cf053a9000d)

```text
Art. 5. De productie, de installatie, de verdeling en de verkoop van, alsmede het maken van publiciteit voor apparaten die geconstrueerd en/of bestemd zijn voor het manipuleren van tachografen zijn verboden.
Afdeling 2. - Erkende werkplaatsen
Onderafdeling 1. - Erkenning
```

### tachograph-royal-decree-2016 p-e83ec270e8af19cb0402204d (cited by lk-52d7f63b-13ac-49e2-b1e4-8cf053a9000d)

```text
Art. 6. De natuurlijke personen of rechtspersonen die de installatie, de controle van de meetnauwkeurigheid of de herstelling van tachografen in hun lokalen uitvoeren, worden erkend als installateur, wat de installatie en de controle van de meetnauwkeurigheid van deze apparaten betreft en als hersteller, wat hun herstelling betreft.
```

### tachograph-royal-decree-2016 p-7f65171b524bd638a3a077bf (context by lk-52d7f63b-13ac-49e2-b1e4-8cf053a9000d)

```text
Art. 7.De voorwaarden waaraan de werkplaatsen moeten voldoen om een erkenning te verkrijgen, zijn bepaald in bijlage I.
[1 Fabrikanten van voertuigen of hun vertegenwoordigers, die over een productielijn beschikken in België, of de koetswerkfabrikanten van bussen en autocars genieten van een erkenning met beperkte draagwijdte voor de installatie van nieuwe tachografen aan boord van nieuwe voertuigen en voor hun activering. Tijdens de installatie worden alle gekende parameters voorgeregeld. De voorwaarden waaraan moet worden voldaan om een erkenning met beperkte draagwijdte te verkrijgen zijn bepaald in bijlage I. F.]1
----------
(1)<KB 2019-04-07/10, art. 3, 003; Inwerkingtreding : 04-05-2019>
```

### flemish-exceptional-transport-road-protection-decree-2013 p-2d2b5e550fd4aa1f77c7d719 (context by lk-5a22ab92-b7ca-43ce-b3ea-bae05c802912)

```text
Art. 9. De verkeerscoördinator is belast met het volgen van de reisweg en de voorwaarden die voorgeschreven zijn in de vergunning, en voor het tijdig melden aan de beheerder van de hindernissen die voor de doortocht van het uitzonderlijk vervoer verwijderd moeten worden.
Voor het vertrek gaat de verkeerscoördinator na of de voertuigen en het konvooi voldoen aan de administratieve bepalingen van de vergunning en dit besluit. Met uitzondering van het wegen van de massa's controleert de verkeerscoördinator in het bijzonder of de technische kenmerken van de voertuigen van het uitzonderlijk vervoer voldoen aan de kenmerken die zijn opgenomen in de vergunning.
Het vertreksein mag pas gegeven worden als al de voorwaarden, vermeld in lid 2, zijn vervuld.
```

### flemish-exceptional-transport-road-protection-decree-2013 p-8eb248211980f1f29b602aba (cited by lk-5a22ab92-b7ca-43ce-b3ea-bae05c802912)

```text
Art. 10. De verkeerscoördinator of begeleider waakt over het goede verloop van de tocht en geeft aan de weggebruikers de nodige aanwijzingen om de verkeersinfrastructuur te beschermen en om de doortocht van het uitzonderlijk vervoer te vergemakkelijken.
De verkeerscoördinator of begeleider is bevoegd om :
1° op kruispunten waar het verkeer niet geregeld wordt door verkeerslichten, het verkeer in de dwarsstraten stil te leggen;
2° op kruispunten waar het verkeer geregeld wordt door verkeerslichten, het verkeer in de dwarsstraten dat door het rode licht is stilgelegd, stilstaand te houden voor de duur die het konvooi nodig heeft om het kruispunt te ontruimen;
3° tegenliggers en het verkeer dat in de rijrichting rijdt, te doen stilstaan op openbare wegen waar de toegelaten maximumsnelheid niet meer dan 70 km per uur bedraagt;
4° het achteropkomende verkeer dat in dezelfde richting rijdt als het transport, te verhinderen om in te halen of voorbij te steken.
```

### flemish-exceptional-transport-road-protection-decree-2013 p-8db9db0dceb81639ba56fbd9 (cited by lk-5a22ab92-b7ca-43ce-b3ea-bae05c802912)

```text
Art. 11.[1 Een verkeerscoördinator van een konvooi als vermeld in artikel 7, § 1, van dit besluit, is erkend als begeleider uitzonderlijk vervoer type 1 of type 2 als vermeld in het besluit van de Vlaamse Regering van 30 oktober 2020 houdende de erkenningsvoorwaarden van begeleidingsondernemingen en van begeleiders van uitzonderlijk vervoer en houdende wijziging van het besluit van de Vlaamse Regering van 20 december 2013 betreffende de bescherming van de verkeersinfrastructuur in geval van uitzonderlijk vervoer, of beschikt over een gelijkwaardige erkenning uit een ander gewest.
Een verkeerscoördinator of een begeleider van een ander konvooi dan het konvooi, vermeld in artikel 7, § 1, van dit besluit, is erkend als begeleider uitzonderlijk vervoer type 2, als vermeld in het besluit van de Vlaamse Regering van 30 oktober 2020 houdende de erkenningsvoorwaarden van begeleidingsondernemingen en van begeleiders van uitzonderlijk vervoer en houdende wijziging van het besluit van de Vlaamse Regering van 20 december 2013 betreffende de bescherming van de verkeersinfrastructuur in geval van uitzonderlijk vervoer, of beschikt over een gelijkwaardige erkenning uit een ander gewest.
Een begeleider of verkeerscoördinator als vermeld in het eerste en tweede lid, kan op elk moment een geldige legitimatiekaart voorleggen bij het uitvoeren van zijn activiteiten als begeleider of verkeerscoördinator.]1
----------
(1)<BVR 2020-10-30/20, art. 40, 003; Inwerkingtreding : 01-04-2022>
Afdeling 3. [1 - Specifieke voorschriften voor landbouwvoertuigen]1
----------
(1)<BVR 2020-10-30/20, art. 41, 003; Inwerkingtreding : 01-04-2022>
```

### flemish-exceptional-transport-road-protection-decree-2013 p-5735a62f2d011337dc9263ea (cited by lk-5a22ab92-b7ca-43ce-b3ea-bae05c802912)

```text
Art. 12. § 1. In afwijking van artikel 7, met uitzondering van paragraaf 2, eerste lid, 5° tot en met 7°, en in afwijking van artikel 8 tot en met 11, mag een landbouwvoertuig alleen door een waarschuwingsvoertuig gesignaleerd worden als het aan de volgende cumulatieve voorwaarden voldoet :
1° het is een uitzonderlijk voertuig als vermeld in het decreet van 3 mei 2013 betreffende de bescherming van de verkeersinfrastructuur in geval van bijzonder wegtransport, waarvan de lengte kleiner is dan of gelijk is aan 27,00 meter, de breedte groter is dan 3,50 meter maar kleiner is dan of gelijk is aan 4,25 meter, en de hoogte en de massa's voldoen aan de bepalingen van het algemeen reglement op de politie van het wegverkeer en het technisch reglement;
2° het is een uitzonderlijk voertuig waarvan de lading uitsluitend bestaat uit een landbouwmachine of uit landbouwmaterieel.
§ 2. Het waarschuwingsvoertuig rijdt vooraan in het konvooi. Als het landbouwvoertuig echter op een weg rijdt die verdeeld is in vier of meer rijstroken, waarvan er ten minste twee bestemd zijn voor iedere rijrichting, rijdt het waarschuwingsvoertuig achteraan.
In uitzonderlijke omstandigheden mag er van het eerste lid worden afgeweken om de verplaatsing van het konvooi zonder gevaar voor het konvooi of voor de andere weggebruikers te laten verlopen.
HOOFDSTUK IV. - Afwijken van de reisweg
```

### flemish-exceptional-transport-road-protection-decree-2013 p-22a16a19c987c1fa0c7b6c80 (context by lk-5a22ab92-b7ca-43ce-b3ea-bae05c802912)

```text
Art. 13. § 1. In de volgende gevallen mag afgeweken worden van de opgelegde reiswegen :
1° over een afstand van maximaal vijf kilometer in vogelvlucht tussen het werkelijke vertrekpunt en de opgelegde reisweg;
2° over een afstand van maximaal vijf kilometer in vogelvlucht tussen de opgelegde reisweg en het werkelijke eindpunt;
3° over een totale afstand van maximaal vijf kilometer via andere wegen in geval van overmacht of van een hindernis die niet te voorzien is bij de verkenning en die de doorgang van het uitzonderlijk vervoer onmogelijk maakt gedurende een periode van minimaal zes uur.
§ 2. De afwijkingen, vermeld in paragraaf 1, zijn alleen toegelaten onder de volgende voorwaarden :
1° de aslasten blijven beperkt tot 7,5 ton per meter per asgroep en de aslasten per as bedragen niet meer dan 12 ton. Een asgroep is een groep assen die minder dan 1,8 meter uit elkaar staan. In een asgroep die bestaat uit precies twee assen die minimaal 1,34 meter uit elkaar staan, mag elk van die assen echter een last hebben van maximaal 12 ton. Een individuele as mag een aslast hebben van maximaal 12 ton. De last van een asgroep wordt als volgt berekend : voor alle assen uit de groep wordt de verhouding gemaakt tussen de grootste aslast in ton per kleinste tussenafstand en de volgende as in meter. Uit al die waarden wordt de grootste waarde genomen. Die waarde moet kleiner zijn dan 7,5 ton per meter;
2° er worden geen kunstwerken overreden met een opening van meer dan 4,5 meter of waarvan de totale lengte meer dan 5 meter bedraagt;
3° verbodstekens betreffende onder meer maximale massa, maximale hoogte en maximale breedte worden gerespecteerd;
4° de maximale snelheid van het transport bedraagt 30 km per uur over het hele traject als afgeweken wordt van de opgelegde reisweg;
5° het traject wordt vooraf verkend en er wordt een schriftelijke of grafische wegbeschrijving opgemaakt;
6° het uitzonderlijk voertuig bevindt zich op de zichtbare kunstwerken zonder andere voertuigen;
7° ook op de afwijkende reisweg worden alle vergunningsvoorwaarden nageleefd. Eisen in de vergunning die strenger zijn dan de eisen, vermeld in dit artikel, blijven onverminderd gelden.
HOOFDSTUK V. - Slotbepalingen
```

### flemish-exceptional-transport-road-protection-decree-2013 p-8f82ff2c749227bbb7adc4ae (cited by lk-5a22ab92-b7ca-43ce-b3ea-bae05c802912)

```text
Art. 14.Dit besluit treedt in werking op dezelfde datum als het besluit van de Vlaamse Regering betreffende de handhaving inzake de bescherming van de verkeersinfrastructuur in geval van bijzonder wegtransport[1 ...]1.
[1 Artikel 11, vervangen bij het besluit van de Vlaamse Regering 30 oktober 2020 houdende de erkenningsvoorwaarden van begeleidingsondernemingen en van begeleiders van uitzonderlijk vervoer en houdende wijziging van het besluit van de Vlaamse Regering van 20 december 2013 betreffende de bescherming van de verkeersinfrastructuur in geval van uitzonderlijk vervoer, treedt in werking op 1 april 2022.]1
----------
(1)<BVR 2020-10-30/20, art. 42, 003; Inwerkingtreding : 01-04-2022>
```

### flemish-exceptional-transport-road-protection-decree-2013 p-933b2af28a0fcab663c712cb (context by lk-5a22ab92-b7ca-43ce-b3ea-bae05c802912)

```text
Art. 15. De Vlaamse minister, bevoegd voor mobiliteit en openbare werken is belast met de uitvoering van dit besluit.
```

### eu-clp-regulation-1272-2008 p-5a02a2746f02d8be13946bee (cited by lk-8c640d07-7b2c-4c8f-a5e3-bde730bb2c06)

```text
Artikel 25
Aanvullende informatie op het etiket
1. Indien als gevaarlijk ingedeelde stoffen of mengsels de in bijlage II, punten 1.1 en 1.2, bedoelde fysische of gezondheidseigenschappen hebben, wordt een vermelding opgenomen in de rubriek voor aanvullende informatie op het etiket.
De te gebruiken vermeldingen zijn opgenomen in bijlage II, punten 1.1 en 1.2, en bijlage III, deel 2.
Indien een stof is opgenomen in bijlage VI, deel 3, worden de daarin voor die stof opgenomen aanvullende gevarenaanduidingen opgenomen in de rubriek voor aanvullende informatie op het etiket.
2. Indien als gevaarlijk ingedeelde stoffen of mengsels binnen de werkingssfeer van Richtlijn 91/414/EEG vallen, wordt een vermelding opgenomen in de rubriek voor aanvullende informatie op het etiket.
De vermelding wordt geformuleerd overeenkomstig bijlage II, deel 4, en bijlage III, deel 3, bij deze verordening.
▼M37
3. De leverancier kan in de rubriek voor aanvullende informatie op het etiket andere aanvullende informatie dan bedoeld in de leden 1, 2, en 6 tot en met 9, opnemen, mits die informatie het niet moeilijker maakt de in artikel 17, lid 1, punten a) tot en met g), genoemde etiketteringselementen te onderscheiden en die informatie nadere bijzonderheden verstrekt en niet in tegenspraak is met of twijfel zaait over de geldigheid van de met die etiketteringselementen verstrekte informatie.
▼B
4. Vermeldingen zoals „niet toxisch”, „onschadelijk”, „niet vervuilend”, „milieuvriendelijk” of andere vermeldingen die aangeven dat een stof of mengsel niet gevaarlijk is dan wel andere aanduidingen of aanbevelingen die niet stroken met de indeling van die stof of dat mengsel, mogen niet op het etiket of de verpakking van stoffen en mengsels worden aangebracht.
▼M2 —————
▼B
6. ►M37 De speciale etiketteringsvoorschriften van deel 2 van bijlage II zijn van toepassing op mengsels die stoffen als bedoeld in deel 2 van die bijlage bevatten. ◄
De aanduidingen worden geformuleerd overeenkomstig bijlage III, deel 3, en worden in de rubriek voor aanvullende informatie van het etiket geplaatst.
Op het etiket wordt voorts de in artikel 18 bedoelde productidentificatie vermeld, alsmede de naam, het adres en het telefoonnummer van de leverancier van het mengsel.
▼M21
7. Wanneer de indiener krachtens bijlage VIII een unieke formule-identificatie (Unique Formula Identifier) creëert, moet deze overeenkomstig deel A, punt 5, van die bijlage in de aanvullende informatie op het etiket worden vermeld.
▼M25
8. In het geval van een naar wens bereide verf waarvoor geen indiening overeenkomstig bijlage VIII heeft plaatsgevonden en geen overeenkomstige unieke formule-identificatie is aangemaakt, worden de unieke formule-identificaties van alle in een concentratie van meer dan 0,1 % in de naar wens bereide verf voorkomende mengsels die krachtens artikel 45 moeten worden gemeld, opgenomen in de aanvullende informatie op het etiket van de naar wens bereide verf, bij elkaar en in afnemende volgorde van de concentratie van de mengsels in de naar wens bereide verf, overeenkomstig de bepalingen van bijlage VIII, deel A, punt 5.
```

### eu-clp-regulation-1272-2008 p-5f11788dd8c44567c7244e4c (cited by lk-8c640d07-7b2c-4c8f-a5e3-bde730bb2c06)

```text
In een geval als bedoeld in de eerste alinea wordt, wanneer de concentratie van een mengsel met een unieke formule-identificatie in de naar wens bereide verf meer dan 5 % bedraagt, de concentratie van dat mengsel ook opgenomen in de aanvullende informatie op het etiket van de naar wens bereide verf, naast de unieke formule-identificatie ervan, overeenkomstig bijlage VIII, deel B, punt 3.4.
Voor de toepassing van dit lid wordt onder “naar wens bereide verf” verstaan: een verf die op de plaats van verkoop in beperkte hoeveelheden voor een individuele consument of een professionele gebruiker naar wens wordt geformuleerd door middel van tinten of kleurmenging.
▼M37
9. Etiketteringselementen die voortvloeien uit voorschriften van andere handelingen van de Unie, worden geplaatst in de rubriek voor aanvullende informatie op het etiket.
▼B
```

### eu-clp-regulation-1272-2008 p-b8e05df32417f01ad28538b3 (context by lk-8c640d07-7b2c-4c8f-a5e3-bde730bb2c06)

```text
Artikel 26
Voorrangsbeginselen voor gevarenpictogrammen
1. Indien de indeling van een stof of mengsel aanleiding zou geven tot meer dan één gevarenpictogram op het etiket, gelden de volgende voorrangsregels teneinde het aantal vereiste gevarenpictogrammen te beperken:
a) indien het gevarenpictogram „GHS01” van toepassing is, is het gebruik van de gevarenpictogrammen „GHS02” en „GHS03” facultatief, uitgezonderd in gevallen waarin meer dan een van deze gevarenpictogrammen verplicht is;
b) indien het gevarenpictogram „GHS06” van toepassing is, wordt het gevarenpictogram „GHS07” niet gebruikt;
c) indien het gevarenpictogram „GHS05” van toepassing is, wordt het gevarenpictogram „GHS07” niet gebruikt voor huid- of oogirritatie;
d) indien het gevarenpictogram „GHS08” van toepassing is voor inhallatieallergeen, wordt het gevarenpictogram „GHS07” niet gebruikt voor huidallergeen of huid- en oogirritatie;
▼M2
e) Indien het gevarenpictogram „GHS02” of „GHS06” van toepassing is, is het gebruik van het gevarenpictogram „GHS04” facultatief.
▼B
2. Indien de indeling van een stof of mengsel aanleiding zou geven tot meer dan één gevarenpictogram voor dezelfde gevarenklasse, wordt op het etiket voor elke betrokken gevarenklasse het gevarenpictogram voor de ernstigste gevarencategorie aangebracht.
Voor stoffen van bijlage VI, deel 3, die tevens ingedeeld zijn overeenkomstig titel II, wordt op het etiket voor elke betrokken gevarenklasse het pictogram voor de ernstigste gevarencategorie aangebracht.
```

### eu-clp-regulation-1272-2008 p-9cc939fa2516b7c405892521 (context by lk-8c640d07-7b2c-4c8f-a5e3-bde730bb2c06)

```text
Artikel 24
Verzoek tot gebruik van een andere chemische naam
1. De fabrikant, importeur of downstreamgebruiker van een stof in een mengsel kan het Agentschap verzoeken een andere chemische naam voor die stof in een mengsel die de belangrijkste functionele groepen aangeeft dan wel een andere benaming te mogen gebruiken, indien de stof voldoet aan de criteria van bijlage I, deel 1, en indien hij kan aantonen dat bekendmaking van de chemische identiteit van die stof op het etiket of het veiligheidsinformatieblad de vertrouwelijkheid van zijn werkzaamheden, en in het bijzonder zijn intellectuele eigendom, in gevaar zou brengen.
2. De in lid 1 van dit artikel bedoelde verzoeken worden gedaan in het in artikel 111 van Verordening (EG) nr. 1907/2006 bedoelde formaat; voor deze verzoeken wordt een vergoeding geheven.
▼M37
De hoogte van de vergoedingen wordt door de Commissie door middel van uitvoeringshandelingen vastgesteld. Die uitvoeringshandelingen worden volgens de in artikel 54, lid 2, van deze verordening bedoelde onderzoeksprocedure vastgesteld.
▼B
Voor het MKB wordt een lagere vergoeding vastgesteld.
3. Het Agentschap kan de fabrikant, importeur of downstreamgebruiker die het verzoek heeft ingediend om nadere informatie vragen indien dat nodig is om een besluit te nemen. Indien het Agentschap binnen zes weken na het verzoek of de ontvangst van nadere informatie geen bezwaar aantekent, wordt het gebruik van de naam waarom is verzocht, geacht te zijn toegestaan.
4. Indien het Agentschap het verzoek niet aanvaardt, zijn de praktische regelingen bedoeld in artikel 118, lid 3, van Verordening (EG) nr. 1907/2006 van toepassing.
5. Het Agentschap stelt de bevoegde autoriteiten in overeenstemming met lid 3 of lid 4, in kennis van het resultaat van het verzoek en verstrekt hen de door de fabrikant, importeur of downstreamgebruiker ingediende informatie.
6. Ingeval uit nieuwe informatie blijkt dat het gebruik van een andere chemische naam niet voldoende informatie verschaft voor de nodige veiligheidsaanbevelingen inzake gezondheid en veiligheid op het werk en voor minimalisatie van de risico's van het omgaan met het mengsel, herbeziet het Agentschap zijn besluit betreffende het gebruik van de andere chemische naam. Het Agentschap kan zijn besluit intrekken of wijzigen bij een besluit waarin het specificeert welke andere chemische naam mag worden gebruikt. Indien het Agentschap zijn besluit intrekt of wijzigt, zijn de praktische regelingen bedoeld in artikel 118, lid 3, van Verordening (EG) nr. 1907/2006 van toepassing.
7. Indien het gebruik van een andere chemische naam is toegestaan maar de indeling van de stof in een mengsel waarvoor de naam is gebruikt niet langer aan de criteria vastgelegd in bijlage I, afdeling 1.4.1, voldoet, gebruikt de leverancier van die stof in een mengsel de productidentificatie van de stof, overeenkomstig artikel 18, op het etiket en in het veiligheidsblad, en niet de andere chemische naam.
8. Voor stoffen, als zodanig of in een mengsel, waarvoor een verantwoording overeenkomstig artikel 10, onder a), xi), van Verordening (EG) nr. 1907/2006 betreffende informatie als bedoeld in artikel 119, lid 2, onder f) of onder g), van die verordening door het Agentschap als geldig is aanvaard, mag de fabrikant, importeur of downstreamgebruiker op het etiket en in het veiligheidsblad een naam gebruiken die op het internet openbaar wordt gemaakt. Voor stoffen in een mengsel waarvoor artikel 119, lid 2, onder f) of onder g), van die verordening niet langer van toepassing is, mag de fabrikant, importeur of downstreamgebruiker het Agentschap verzoeken een andere chemische naam, als beschreven in lid 1 van dit artikel, te mogen gebruiken.
9. Indien de leverancier van een mengsel vóór 1 juni 2015 overeenkomstig artikel 15 van Richtlijn 1999/45/EG heeft aangetoond dat bekendmaking van de chemische identiteit van een stof in een mengsel de vertrouwelijke aard van zijn werkzaamheden in gevaar zou brengen, kan hij voor de toepassing van deze verordening van de overeengekomen andere naam gebruik blijven maken.
```

### eu-clp-regulation-1272-2008 p-f6d19ee175f54fe6a7e9e417 (cited by lk-8c640d07-7b2c-4c8f-a5e3-bde730bb2c06, lk-c47f3906-5a92-4b74-b7c3-6db941cd3e05)

```text
<?xml version="1.0" encoding="UTF-8"?><!DOCTYPE html PUBLIC "-//W3C//DTD XHTML//EN" "xhtml-strict.dtd">
02008R1272 — NL — 01.07.2026 — 031.001
Onderstaande tekst dient louter ter informatie en is juridisch niet bindend. De EU-instellingen zijn niet aansprakelijk voor de inhoud. Alleen de besluiten die zijn gepubliceerd in het Publicatieblad van de Europese Unie (te raadplegen in EUR-Lex) zijn authentiek. Deze officiële versies zijn rechtstreeks toegankelijk via de links in dit document
►B | ►C8 VERORDENING (EG) Nr. 1272/2008 VAN HET EUROPEES PARLEMENT EN DE RAAD van 16 december 2008 betreffende de indeling, etikettering en verpakking van stoffen en mengsels, tot wijziging en intrekking van de Richtlijnen 67/548/EEG en 1999/45/EG en tot wijziging van Verordening (EG) nr. 1907/2006 ◄ (Voor de EER relevante tekst) (PB L 353 van 31.12.2008, blz. 1)
Gewijzigd bij:
| | Publicatieblad
nr. | blz. | datum
►M1 | VERORDENING (EG) Nr. 790/2009 VAN DE COMMISSIE van 10 augustus 2009 | L 235 | 1 | 5.9.2009
►M2 | VERORDENING (EU) nr. 286/2011 van de Commissie van 10 maart 2011 | L 83 | 1 | 30.3.2011
M3 | VERORDENING (EU) Nr. 618/2012 VAN DE COMMISSIE van 10 juli 2012 | L 179 | 3 | 11.7.2012
►M4 | VERORDENING (EU) Nr. 487/2013 VAN DE COMMISSIE van 8 mei 2013 | L 149 | 1 | 1.6.2013
►M5 | VERORDENING (EU) Nr. 517/2013 VAN DE RAAD van 13 mei 2013 | L 158 | 1 | 10.6.2013
M6 | VERORDENING (EU) Nr. 758/2013 VAN DE COMMISSIE van 7 augustus 2013 | L 216 | 1 | 10.8.2013
M7 | VERORDENING (EU) Nr. 944/2013 VAN DE COMMISSIE van 2 oktober 2013 | L 261 | 5 | 3.10.2013
►M8 | VERORDENING (EU) Nr. 605/2014 VAN DE COMMISSIE van 5 juni 2014 | L 167 | 36 | 6.6.2014
M9 | Gewijzigd bij: VERORDENING (EU) 2015/491 VAN DE COMMISSIE van 23 maart 2015 | L 78 | 12 | 24.3.2015
►M10 | VERORDENING (EU) Nr. 1297/2014 VAN DE COMMISSIE van 5 december 2014 | L 350 | 1 | 6.12.2014
►M11 | VERORDENING (EU) 2015/1221 VAN DE COMMISSIE van 24 juli 2015 | L 197 | 10 | 25.7.2015
►M12 | VERORDENING (EU) 2016/918 VAN DE COMMISSIE van 19 mei 2016 | L 156 | 1 | 14.6.2016
►M13 | VERORDENING (EU) 2016/1179 VAN DE COMMISSIE van 19 juli 2016 | L 195 | 11 | 20.7.2016
```

### eu-clp-regulation-1272-2008 p-405a94abb1020db31e984abe (cited by lk-8c640d07-7b2c-4c8f-a5e3-bde730bb2c06, lk-c47f3906-5a92-4b74-b7c3-6db941cd3e05)

```text
M14 | VERORDENING (EU) 2017/542 VAN DE COMMISSIE van 22 maart 2017 | L 78 | 1 | 23.3.2017
►M15 | VERORDENING (EU) 2017/776 VAN DE COMMISSIE van 4 mei 2017 | L 116 | 1 | 5.5.2017
►M16 | VERORDENING (EU) 2018/669 VAN DE COMMISSIE van 16 april 2018 | L 115 | 1 | 4.5.2018
M17 | Bericht betreffende de indeling van pek, koolteer, hoge temperatuur als Aquatic Acute 1 en Aquatic Chronic 1 overeenkomstig Verordening (EG) nr. 1272/2008 van het Europees Parlement en de Raad 2018/C 239/03 | C 239 | 3 | 9.7.2018
►M18 | VERORDENING (EU) 2018/1480 VAN DE COMMISSIE van 4 oktober 2018 | L 251 | 1 | 5.10.2018
►M19 | VERORDENING (EU) 2019/521 VAN DE COMMISSIE van 27 maart 2019 | L 86 | 1 | 28.3.2019
►M20 | VERORDENING (EU) 2019/1243 VAN HET EUROPEES PARLEMENT EN DE RAAD van 20 juni 2019 | L 198 | 241 | 25.7.2019
►M21 | GEDELEGEERDE VERORDENING (EU) 2020/11 VAN DE COMMISSIE van 29 oktober 2019 | L 6 | 8 | 10.1.2020
►M22 | GEDELEGEERDE VERORDENING (EU) 2020/217 van de Commissie van 4 oktober 2019 | L 44 | 1 | 18.2.2020
►M23 | GEDELEGEERDE VERORDENING (EU) 2020/1182 VAN DE COMMISSIE van 19 mei 2020 | L 261 | 2 | 11.8.2020
M24 | GEDELEGEERDE VERORDENING (EU) 2020/1413 VAN DE COMMISSIE van 29 juni 2020 | L 326 | 1 | 8.10.2020
►M25 | GEDELEGEERDE VERORDENING (EU) 2020/1676 VAN DE COMMISSIE van 31 augustus 2020 | L 379 | 1 | 13.11.2020
►M26 | GEDELEGEERDE VERORDENING (EU) 2020/1677 VAN DE COMMISSIE van 31 augustus 2020 | L 379 | 3 | 13.11.2020
►M27 | GEDELEGEERDE VERORDENING (EU) 2021/643 VAN DE COMMISSIE van 3 februari 2021 | L 133 | 5 | 20.4.2021
M28 | GEDELEGEERDE VERORDENING (EU) 2021/797 VAN DE COMMISSIE van 8 maart 2021 | L 176 | 1 | 19.5.2021
►M29 | GEDELEGEERDE VERORDENING (EU) 2021/849 VAN DE COMMISSIE van 11 maart 2021 | L 188 | 27 | 28.5.2021
M30 | GEDELEGEERDE VERORDENING (EU) 2021/1962 VAN DE COMMISSIE van 12 augustus 2021 | L 400 | 16 | 12.11.2021
►M31 | GEDELEGEERDE VERORDENING (EU) 2022/692 VAN DE COMMISSIE van 16 februari 2022 | L 129 | 1 | 3.5.2022
►M32 | GEDELEGEERDE VERORDENING (EU) 2023/707 VAN DE COMMISSIE van 19 december 2022 | L 93 | 7 | 31.3.2023
►M33 | GEDELEGEERDE VERORDENING (EU) 2023/1434 VAN DE COMMISSIE van 25 april 2023 | L 176 | 3 | 11.7.2023
```

### eu-clp-regulation-1272-2008 p-a18ed797936fc5af00a04180 (context by lk-8c640d07-7b2c-4c8f-a5e3-bde730bb2c06)

```text
►M34 | GEDELEGEERDE VERORDENING (EU) 2023/1435 VAN DE COMMISSIE van 2 mei 2023 | L 176 | 6 | 11.7.2023
►M35 | GEDELEGEERDE VERORDENING (EU) 2024/197 VAN DE COMMISSIE van 19 oktober 2023 | L 197 | 1 | 5.1.2024
►M36 | GEDELEGEERDE VERORDENING (EU) 2024/2564 VAN DE COMMISSIE van 19 juni 2024 | L 2564 | 1 | 30.9.2024
►M37 | VERORDENING (EU) 2024/2865 VAN HET EUROPEES PARLEMENT EN DE RAAD van 23 oktober 2024 | L 2865 | 1 | 20.11.2024
Gerectificeerd bij:
►C1 | Rectificatie, PB L 016, 20.1.2011, blz. 1 (1272/2008)
C2 | Rectificatie, PB L 138, 26.5.2011, blz. 66 (286/2011)
►C3 | Rectificatie, PB L 246, 23.9.2011, blz. 34 (286/2011)
►C4 | Rectificatie, PB L 106, 9.4.2014, blz. 50 (487/2013)
►C5 | Rectificatie, PB L 349, 21.12.2016, blz. 1 (1272/2008)
►C6 | Rectificatie, PB L 089, 1.4.2017, blz. 18 (2016/1179)
►C7 | Rectificatie, PB L 342, 21.12.2017, blz. 85 (2017/776)
►C8 | Rectificatie, PB L 249, 4.10.2018, blz. 19 (nr. 1272/2008)
►C9 | Rectificatie, PB L 117, 3.5.2019, blz. 8 (1272/2008)
C10 | Rectificatie, PB L 125, 14.5.2019, blz. 26 (nr. 487/2013)
C11 | Rectificatie, PB L 051, 25.2.2020, blz. 13 (2020/217)
►C12 | Rectificatie, PB L 214, 17.6.2021, blz. 72 (2020/217)
C13 | Rectificatie, PB L 146, 25.5.2022, blz. 150 (2022/692)
►C14 | Rectificatie, PB L 90120, 23.11.2023, blz. 1 ((EU) 2020/217)
►C15 | Rectificatie, PB L 90724, 18.11.2024, blz. 1 ((EU) 2023/707)
```

### eu-machinery-regulation-2023-1230 p-554cb1fd2c55719410786eea (cited by lk-9167ba0e-67cf-4fc6-a0e3-c2d8ab56dbf9)

```text
13.
Met de hand geladen vuilniswagens met perssysteem.
14.
Hijs- en hefwerktuigen voor het heffen van personen of van personen en goederen waarbij een gevaar voor een vrije val van meer dan drie meter bestaat.
15.
Beveiligingsinrichtingen voor de detectie van personen.
16.
Aangedreven beweegbare afschermingen met vergrendeling die bestemd zijn om te worden gebruikt voor de beveiliging van de in de punten 9, 10 en 11 van dit deel bedoelde machines.
17.
Logische eenheden ter verzekering van veiligheidsfuncties.
18.
Kantelbeveiligingsinrichtingen (ROPS).
19.
Constructies ter bescherming tegen vallende voorwerpen (FOPS).
BIJLAGE II
INDICATIEVE LIJST VAN VEILIGHEIDSCOMPONENTEN
1. Afschermingen voor verwijderbare mechanische overbrengingssystemen.
2. Beveiligingsinrichtingen voor de detectie van personen.
3. Aangedreven beweegbare afschermingen met vergrendeling die bestemd zijn om te worden gebruikt voor de beveiliging van de in de punten 9, 10 en 11 van deel B van bijlage I bedoelde machines.
4. Logische eenheden ter verzekering van veiligheidsfuncties.
```

### eu-machinery-regulation-2023-1230 p-7e7a58aef811847b5e2bde20 (cited by lk-9167ba0e-67cf-4fc6-a0e3-c2d8ab56dbf9)

```text
5. Kleppen met extra voorzieningen voor storingsdetectie voor de beheersing van gevaarlijke bewegingen of machines.
6. Systemen voor de afvoer van emissies van machines.
7. Afschermingen en beveiligingsinrichtingen om personen te beschermen tegen bewegende delen van de machine die voor de bewerking dienen.
8. Bewakingsvoorzieningen voor belastingsbegrenzing en beheersing van de bewegingen bij hijs- of hefmachines.
9. Veiligheidsmiddelen om personen op hun zitplaatsen te houden.
10. Noodstopvoorzieningen.
11. Ontladingssystemen om accumulatie van potentieel gevaarlijke elektrostatische lading te voorkomen.
12. Energiebeperkingsvoorzieningen en voorzieningen voor drukontlasting als bedoeld in de punten 1.5.7, 3.4.7 en 4.1.2.6 van bijlage III.
13. Systemen en voorzieningen om geluidsemissies en trillingen te beperken.
14. Kantelbeveiligingsinrichtingen (ROPS).
15. Constructies ter bescherming tegen vallende voorwerpen (FOPS).
16. Met twee handen te bedienen bedieningsorganen.
17. De volgende componenten voor machines voor het heffen en/of laten dalen van personen tussen verschillende stopplaatsen:
a)
grendelinrichtingen van schachtdeuren;
b)
vanginrichtingen die de vrije val van de drager of ongecontroleerde opwaartse bewegingen moeten verhinderen;
c)
snelheidsbegrenzers;
d)
```

### eu-machinery-regulation-2023-1230 p-175441637636aa3749e2e1e0 (context by lk-9167ba0e-67cf-4fc6-a0e3-c2d8ab56dbf9, lk-9d5d86bd-2881-4210-aa5c-1048a453af04)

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

### eu-machinery-regulation-2023-1230 p-c3866b07ceaa4a20d95d95b5 (context by lk-9167ba0e-67cf-4fc6-a0e3-c2d8ab56dbf9)

```text
5.
Gecombineerde machines van de in de punten 1 tot en met 4 en 7 bedoelde typen voor de bewerking van hout en materialen met gelijkaardige fysieke eigenschappen.
6.
Pennenbanken met verschillende spillen met handmatige toevoer voor houtbewerking.
7.
Freesmachines met verticale as, met handmatige toevoer, voor de bewerking van hout en materialen met gelijkaardige fysieke eigenschappen.
8.
Draagbare kettingzaagmachines voor houtbewerking.
9.
Persen, met inbegrip van buigmachines, voor koude metaalbewerking, waarbij het materiaal met de hand wordt toegevoerd en/of afgevoerd en de beweegbare werktuigen een slaglengte kunnen hebben van meer dan 6 mm en een snelheid van meer dan 30 mm/s.
10.
Machines voor het spuitgieten en persen van kunststoffen met handmatige toevoer of afvoer van het materiaal.
11.
Machines voor het spuitgieten en persen van rubber met handmatige toevoer of afvoer van het materiaal.
12.
De volgende types machines voor ondergrondse werkzaamheden:
12.1.
locomotieven en remwagens;
12.2.
hydraulische wandelondersteuningen.
```

### eu-machinery-regulation-2023-1230 p-9b20d7c1cae891f341f9b7f8 (cited by lk-9167ba0e-67cf-4fc6-a0e3-c2d8ab56dbf9, lk-a00f1f3a-d685-48c7-81bd-1ed14e464cc9)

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

### eu-machinery-regulation-2023-1230 p-204768b46726578da6f94b94 (cited by lk-9167ba0e-67cf-4fc6-a0e3-c2d8ab56dbf9, lk-a00f1f3a-d685-48c7-81bd-1ed14e464cc9)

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

### eu-machinery-regulation-2023-1230 p-4f462fe5560cb7231bccf53f (cited by lk-9167ba0e-67cf-4fc6-a0e3-c2d8ab56dbf9, lk-9fbdb501-15c7-45f4-9892-c4aa5bbcb7a3)

```text
d)
conformiteit op basis van eenheidskeuring (module G) als vastgesteld in bijlage X.
Indien fabrikanten de in punt a) bedoelde procedure voor interne productiecontrole toepassen, ontwerpen en bouwen zij de machine of het verwante product overeenkomstig de voor die categorie machines of verwante producten specifieke geharmoniseerde normen of gemeenschappelijke specificaties die alle relevante essentiële gezondheids- en veiligheidseisen bestrijken.
Wanneer de categorie machines of verwante producten in bijlage I, deel B, is opgenomen en de machine of het verwante product niet werd vervaardigd overeenkomstig de geharmoniseerde normen of gemeenschappelijke specificaties die alle relevante essentiële gezondheids- en veiligheidseisen voor die categorie machines of verwante producten bestrijken, passen de fabrikanten, waaronder de in artikel 18 bedoelde natuurlijke personen of rechtspersonen, een van de in punt b), c) of d), van dit lid bedoelde procedures toe.
4.
Als de categorie machines of verwante producten niet in bijlage I opgenomen is, passen fabrikanten, waaronder de in artikel 18 bedoelde natuurlijke personen of rechtspersonen, de in bijlage VI vastgestelde procedure voor interne productiecontrole (module A) toe.
5.
De aangemelde instanties houden bij het vaststellen van de tarieven voor conformiteitsbeoordelingen rekening met de specifieke belangen en behoeften van kleine en middelgrote ondernemingen.
▼M1
Hoofdstuk IV bis
Noodprocedures
```

### eu-machinery-regulation-2023-1230 p-cd26c88d3198e2525e3940de (context by lk-9167ba0e-67cf-4fc6-a0e3-c2d8ab56dbf9)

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

### eu-machinery-regulation-2023-1230 p-a4925c4bee0b782875a8f1d3 (cited by lk-9167ba0e-67cf-4fc6-a0e3-c2d8ab56dbf9)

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

### eu-machinery-regulation-2023-1230 p-c3df66fcf0df5610ae4acf6b (context by lk-9167ba0e-67cf-4fc6-a0e3-c2d8ab56dbf9)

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

### eu-machinery-regulation-2023-1230 p-ea6e049386eec56992ca7ab2 (cited by lk-9167ba0e-67cf-4fc6-a0e3-c2d8ab56dbf9, lk-9fbdb501-15c7-45f4-9892-c4aa5bbcb7a3)

```text
Artikel 25 bis
Toepassing van noodprocedures
1.
De artikelen 25 ter tot en met 25 sexies van deze verordening zijn alleen van toepassing indien de Commissie op grond van artikel 28 van Verordening (EU) 2024/2747 een uitvoeringshandeling met betrekking tot onder deze verordening vallende machines en verwante producten heeft vastgesteld.
2.
De artikelen 25 ter tot en met 25 sexies van deze verordening zijn alleen van toepassing op machines en verwante producten die op grond van artikel 18, lid 4, van Verordening (EU) 2024/2747 als crisisrelevante goederen zijn aangemerkt.
3.
De artikelen 25 ter tot en met 25 sexies van deze verordening zijn alleen van toepassing tijdens de noodfase voor de interne markt die overeenkomstig artikel 18 van Verordening (EU) 2024/2747 is geactiveerd.
```

### eu-machinery-regulation-2023-1230 p-d0ec898dd83f2c6b195b09ca (cited by lk-9167ba0e-67cf-4fc6-a0e3-c2d8ab56dbf9)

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

### eu-machinery-regulation-2023-1230 p-4d07a6a8c47cda6892dbfd0c (context by lk-9167ba0e-67cf-4fc6-a0e3-c2d8ab56dbf9)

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

### eu-machinery-regulation-2023-1230 p-8c2baed394c540d0c3698fd5 (context by lk-9b486c27-265b-4d86-b1b4-805218d4a9ea, lk-a4879ef2-342b-4c33-9ef3-51e3899d1c7d)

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

### eu-machinery-regulation-2023-1230 p-2bee6b0adce3fb4132cc4c12 (context by lk-9b486c27-265b-4d86-b1b4-805218d4a9ea, lk-a4879ef2-342b-4c33-9ef3-51e3899d1c7d)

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

### eu-machinery-regulation-2023-1230 p-472c57b10992a9fb2c851595 (context by lk-9d5d86bd-2881-4210-aa5c-1048a453af04)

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

### eu-tachograph-regulation-165-2014 p-df2db74d0b8b34e1e274e169 (context by lk-9e936f87-e2d8-4f17-8f16-854c31030895)

```text
De bestuurder vermeldt in de digitale tachograaf het symbool van het land waar de werkperiode van de dag respectievelijk is begonnen en geëindigd.
Met ingang van 2 februari 2022 vermeldt de bestuurder ook het symbool van het land dat hij binnenrijdt nadat hij een grens van een lidstaat heeft overschreden, bij het begin van zijn eerste stop in die lidstaat. Die eerste stop wordt gemaakt bij de dichtstbijzijnde stopplaats aan of voorbij de grens. Wanneer de overschrijding van de grens van een lidstaat plaatsvindt op een veerboot of een trein, vermeldt de bestuurder het landsymbool aan de haven of het station van aankomst.
Een lidstaat kan de bestuurder van voertuigen die op zijn grondgebied binnenlands vervoer verrichten echter verplichten bij het landsymbool nadere geografische gegevens te verstrekken, mits deze nadere geografische gegevens door de betrokken lidstaat vóór 1 april 1998 aan de Commissie zijn meegedeeld.
De bestuurder is niet verplicht de gegevens bedoeld in de eerste alinea in te voeren als de tachograaf overeenkomstig artikel 8 de locatiegegevens automatisch registreert.
▼B
```

### eu-tachograph-regulation-165-2014 p-ec7c391134630582e6f1f026 (cited by lk-9e936f87-e2d8-4f17-8f16-854c31030895)

```text
Artikel 35
Beschadigde bestuurderskaarten en registratiebladen
1.
In geval van beschadiging van een registratieblad waarop gegevens zijn geregistreerd of van een bestuurderskaart, wordt het registratieblad of de bestuurderskaart door de bestuurders bewaard, samen met elk reserveblad dat als vervanging wordt gebruikt.
2.
Indien de bestuurderskaart beschadigd, defect, verloren of gestolen is, maakt de bestuurder:
a)
aan het begin van de rit een afdruk van de gegevens van het door hem bestuurde voertuig, waarop hij melding maakt van:
i)
gegevens waarmee hij kan worden geïdentificeerd (naam, nummer van de bestuurderskaart of het rijbewijs), voorzien van zijn handtekening;
ii)
de in artikel 34, lid 5, onder b), punten ii), iii) en iv), bedoelde tijden;
b)
aan het eind van de rit een afdruk van de gegevens betreffende de tijden die door de tachograaf zijn geregistreerd, tekent hij alle tijden op die aan andere werkzaamheden, beschikbaarheid en rust zijn besteed na de aan het begin van de rit gemaakte afdruk, indien deze niet door de tachograaf zijn geregistreerd, en vermeldt hij in dat document gegevens die zijn identificatie mogelijk maken (naam, nummer van de bestuurderskaart of het rijbewijs), voorzien van zijn handtekening.
```

### eu-tachograph-regulation-165-2014 p-74dceaf0e2e68304a6702714 (context by lk-9e936f87-e2d8-4f17-8f16-854c31030895)

```text
Artikel 36
Documenten waarvan de bestuurder in het bezit moet zijn
1.
Een bestuurder die rijdt met een voertuig dat is uitgerust met een analoge tachograaf, moet op verzoek van de voor controle bevoegde ambtenaar het volgende kunnen overleggen:
▼M1
i)
de registratiebladen van de lopende dag en van de voorgaande 56 dagen;
▼B
ii)
de bestuurderskaart, indien hij houder is van een dergelijke kaart, en
▼M1
iii)
alle handmatig opgetekende gegevens en alle afdrukken van de lopende dag en van de voorgaande 56 dagen.
▼B
2.
De bestuurder die rijdt met een voertuig dat is uitgerust met een digitale tachograaf, legt op verzoek van de erkende controleambtenaar het volgende over:
i)
de bestuurderskaart;
▼M1
ii)
```

### eu-tachograph-regulation-165-2014 p-d381903e3d2e080597308407 (context by lk-9e936f87-e2d8-4f17-8f16-854c31030895)

```text
Artikel 34
Gebruik van bestuurderskaarten en registratiebladen
▼M1
1.
Voor iedere dag dat hij rijdt, vanaf het tijdstip waarop hij het voertuig overneemt, gebruikt de bestuurder registratiebladen of bestuurderskaarten. Het registratieblad of de bestuurderskaart wordt niet vóór het einde van de dagelijkse werktijd uit het apparaat genomen, tenzij dit anderszins is toegestaan of noodzakelijk is om na een grensoverschrijding het landsymbool in te voeren. Het registratieblad of de bestuurderskaart mag niet worden gebruikt voor een langere periode dan die waarvoor het blad of de kaart bestemd is.
▼B
2.
De bestuurder zorgt voor een passende bescherming van de registratiebladen en gebruikt geen bevuilde of beschadigde registratiebladen of bestuurderskaarten.
3.
Ingeval de bestuurder zich niet bij het voertuig bevindt en daardoor de tachograaf waarmee het voertuig is uitgerust, niet kan bedienen, worden de in lid 5, onder b), punten ii), iii) en iv), bedoelde tijden:
a)
als het voertuig is uitgerust met een analoge tachograaf, met de hand, door automatische registratie of anderszins, leesbaar op het registratieblad opgetekend zonder dat dit wordt bevuild, of
b)
als het voertuig is uitgerust met een digitale tachograaf, op de bestuurderskaart geregistreerd met behulp van de voorziening voor handmatige invoer waarmee de tachograaf is uitgerust.
De lidstaten mogen de bestuurders niet verplichten tot het overleggen van documenten ter staving van hun bezigheden wanneer zij zich niet bij het voertuig bevinden.
4.
Indien het voertuig dat met een digitale tachograaf is uitgerust, door meer dan één bestuurder wordt bemand, zorgt elke bestuurder ervoor dat zijn bestuurderskaart in de juiste lezer in de tachograaf is ingebracht.
Indien het voertuig dat met een analoge tachograaf is uitgerust, door meer dan één bestuurder wordt bemand, brengen de bestuurders op de registratiebladen de nodige wijzigingen aan zodat de relevante gegevens worden geregistreerd op het blad van de bestuurder die daadwerkelijk het voertuig bestuurt.
5.
De bestuurders moeten:
```

### eu-tachograph-regulation-165-2014 p-df90a8facb09d087c9dd5b32 (cited by lk-9e936f87-e2d8-4f17-8f16-854c31030895)

```text
a)
erop toezien dat de tijdsaanduiding op het registratieblad overeenkomt met de wettelijke tijd in het land waar het voertuig is ingeschreven;
b)
de schakelorganen bedienen met behulp waarvan de volgende te registreren tijden kunnen worden onderscheiden:
i)
onder het teken: rijtijd,
ii)
onder het teken: „andere werkzaamheden”, waaronder wordt verstaan de tijd die wordt besteed aan alle andere bezigheden in de zin van artikel 3, punt a), van Richtlijn 2002/15/EG, behalve aan het rijden, alsmede aan alle werkzaamheden voor dezelfde of een andere werkgever in of buiten de vervoerssector,
iii)
onder het teken: „beschikbaarheidstijd” in de zin van artikel 3, punt b), van Richtlijn 2002/15/EG,
▼M1
iv)
onder het teken : onderbrekingen, rust, jaarlijks verlof of ziekteverlof,
▼M1
v)
onder het teken voor “veerboot/trein”: Naast het teken : de op een veerboot of trein doorgebrachte rusttijd als vereist in artikel 9 van Verordening (EG) nr. 561/2006.
▼B
6.
Elke bestuurder van een voertuig uitgerust met een analoge tachograaf, brengt op zijn registratieblad de volgende gegevens aan:
a)
```

### eu-tachograph-regulation-165-2014 p-52d0c77698c0e5ef85f8c653 (context by lk-9e936f87-e2d8-4f17-8f16-854c31030895)

```text
naam en voornaam, bij het begin van het gebruik van het registratieblad;
b)
datum en plaats, bij het begin en aan het einde van het gebruik van het registratieblad;
c)
het kentekennummer van elk voertuig waarmee hij werkt, aan het begin van de eerste rit die op het registratieblad wordt geregistreerd, en vervolgens, indien van voertuig wordt gewisseld, tijdens het gebruik van het registratieblad;
d)
kilometerstand:
i)
vóór de eerste rit die op het registratieblad wordt geregistreerd,
ii)
aan het einde van de laatste rit die op het registratieblad wordt geregistreerd,
iii)
indien tijdens een werkdag van voertuig wordt gewisseld, de stand in het eerste voertuig waarmee de bestuurder heeft gewerkt en de stand in het volgende voertuig;
e)
het tijdstip waarop van voertuig wordt gewisseld;
▼M1
f)
het symbool van het land waar de werkperiode van de dag respectievelijk is begonnen en geëindigd. De bestuurder vermeldt ook het symbool van het land dat hij binnenrijdt nadat hij een grens van een lidstaat heeft overschreden, bij het begin van zijn eerste stop in die lidstaat. Die eerste stop wordt gemaakt bij de dichtstbijzijnde stopplaats aan of voorbij de grens. Wanneer de overschrijding van de grens van een lidstaat plaatsvindt op een veerboot of een trein, vermeldt de bestuurder het landsymbool aan de haven of het station van aankomst.
▼M1
7.
```

### eu-machinery-regulation-2023-1230 p-f918dfc73ca602fb10df4708 (context by lk-9fbdb501-15c7-45f4-9892-c4aa5bbcb7a3)

```text
Artikel 25 ter
Prioritering van de conformiteitsbeoordeling van als crisisrelevante goederen aangemerkte machines en verwante producten
1.
Dit artikel is van toepassing op alle soorten machines en verwante producten die zijn opgenomen in de in artikel 25 bis, lid 1, bedoelde uitvoeringshandeling en die onderworpen zijn aan de in artikel 25 bedoelde conformiteitsbeoordelingsprocedures waarvoor de betrokkenheid van een aangemelde instantie vereist is.
2.
De aangemelde instanties stellen alles in het werk om alle aanvragen voor conformiteitsbeoordeling van machines en verwante producten als bedoeld in lid 1 van dit artikel met voorrang te behandelen, ongeacht of die aanvragen voor of na de activering van de noodprocedures op grond van artikel 25 bis zijn ingediend.
3.
De prioritering van aanvragen voor een conformiteitsbeoordeling van machines en verwante producten op grond van lid 2 leidt niet tot onevenredige extra kosten voor de fabrikanten die die aanvragen hebben ingediend.
4.
De aangemelde instanties leveren redelijke inspanningen om hun testcapaciteit te vergroten voor de in lid 1 bedoelde machines en verwante producten in verband waarmee de aanmelding bij hen is gebeurd.
```

### eu-machinery-regulation-2023-1230 p-c6eb612e62971498c4bd4cbf (cited by lk-9fbdb501-15c7-45f4-9892-c4aa5bbcb7a3)

```text
Artikel 25 quater
Afwijking van de conformiteitsbeoordelingsprocedures die de betrokkenheid van een aangemelde instantie vereisen
1.
In afwijking van artikel 25 kan een lidstaat op grond van een naar behoren gemotiveerd verzoek van een marktdeelnemer toestemming verlenen voor het in de handel brengen of het in bedrijf stellen op het grondgebied van die lidstaat van specifieke machines of verwante producten die zijn opgenomen in de in artikel 25 bis, lid 1, bedoelde uitvoeringshandeling en waarvoor de in artikel 25 bedoelde conformiteitsbeoordelingsprocedures die de betrokkenheid van een aangemelde instantie vereisen, niet zijn uitgevoerd, maar waarvoor is aangetoond dat aan alle toepasselijke essentiële gezondheids- en veiligheidseisen van bijlage III is voldaan in overeenstemming met de in die vergunning bedoelde procedures.
2.
De lidstaat stelt de Commissie en de andere lidstaten onmiddellijk in kennis van een eventuele vergunning die is afgegeven overeenkomstig lid 1 van dit artikel. Mits de eisen in de vergunning garanderen dat wordt voldaan aan de toepasselijke essentiële gezondheids- en veiligheidseisen van bijlage III, stelt de Commissie onverwijld een uitvoeringshandeling vast waarbij de geldigheid van de door een lidstaat overeenkomstig lid 1 van dit artikel verleende vergunning gedurende een beperkte periode tot het grondgebied van de hele Unie wordt uitgebreid, en bepaalt zij de voorwaarden waaronder de specifieke machine of verwante producten in de handel mogen worden gebracht of in bedrijf mogen worden gesteld. Bij het opstellen van de ontwerpuitvoeringshandeling kan de Commissie nationale markttoezichtautoriteiten verzoeken relevante informatie of opmerkingen te verstrekken over de technische beoordeling die als basis heeft gediend voor de in lid 1 van dit artikel bedoelde vergunning. Die uitvoeringshandeling wordt vastgesteld volgens de in artikel 48, lid 3, bedoelde onderzoeksprocedure.
Op de machines of verwante producten waarop de in de eerste alinea bedoelde uitbreiding van de geldigheid van toepassing is, wordt vermeld dat zij als “crisisrelevante goederen” in de handel worden gebracht of in bedrijf worden gesteld. In de in de eerste alinea bedoelde uitvoeringshandeling worden de inhoud en de presentatie van die informatie gespecificeerd. Die informatie en eventuele etikettering zijn duidelijk, verstaanbaar en begrijpelijk en worden, indien relevant, verwoord in een door de betrokken lidstaat bepaalde taal die de consumenten en andere eindgebruikers gemakkelijk kunnen begrijpen.
3.
Om naar behoren gemotiveerde dwingende redenen van urgentie die verband houden met de noodzaak om de gezondheid en veiligheid van personen te beschermen, stelt de Commissie volgens de in artikel 48, lid 4, bedoelde procedure onmiddellijk toepasselijke uitvoeringshandelingen vast.
4.
Zolang een in lid 2 of lid 3 bedoelde uitvoeringshandeling niet is vastgesteld, is de door een bevoegde nationale autoriteit in één lidstaat verleende vergunning alleen geldig op het grondgebied van die lidstaat en op het grondgebied van alle andere lidstaten waarvan de bevoegde nationale autoriteiten de geldigheid van die vergunning hebben erkend vóór de vaststelling van een dergelijke uitvoeringshandeling. De lidstaten stellen de Commissie en de andere lidstaten in kennis van elk besluit waarbij de geldigheid van die vergunning wordt erkend.
5.
Fabrikanten van machines of van verwante producten waarop de in lid 1 bedoelde vergunningsprocedure van toepassing is, verklaren op eigen verantwoordelijkheid dat de machines of verwante producten in kwestie voldoen aan alle toepasselijke essentiële gezondheids- en veiligheidseisen van bijlage III en zijn verantwoordelijk voor de naleving van alle door de bevoegde nationale autoriteit aangegeven conformiteitsbeoordelingsprocedures.
6.
In elke op grond van lid 1 afgegeven vergunning worden de voorwaarden en eisen vermeld waaronder de machines of verwante producten in de handel mogen worden gebracht of in bedrijf mogen worden gesteld. Dergelijke vergunningen bevatten ten minste het volgende:
a)
een beschrijving van de procedures waarmee met succes is aangetoond dat aan de toepasselijke essentiële gezondheids- en veiligheidseisen van bijlage III bij deze verordening is voldaan;
b)
eventuele specifieke eisen met betrekking tot de traceerbaarheid van de machine en het verwante product in kwestie;
c)
```

### eu-machinery-regulation-2023-1230 p-7f2386768b3b0e08a11cdd0e (cited by lk-9fbdb501-15c7-45f4-9892-c4aa5bbcb7a3)

```text
een einddatum van de geldigheid van de vergunning, die niet later mag vallen dan de laatste dag van de periode waarvoor de noodfase voor de interne markt is geactiveerd overeenkomstig artikel 18 van Verordening (EU) 2024/2747;
d)
eventuele specifieke eisen met betrekking tot de noodzaak om een permanente conformiteitsbeoordeling van de machines en de verwante producten in kwestie te waarborgen;
e)
maatregelen die moeten worden genomen na het verstrijken of deactiveren van de noodfase voor de interne markt met betrekking tot de machines of verwante producten in kwestie die in de handel zijn gebracht of in bedrijf zijn gesteld.
7.
In afwijking van de artikelen 4, 23 en 24 worden machines of verwante producten waarvoor overeenkomstig lid 1 van dit artikel een vergunning is verleend, niet voorzien van de CE-markering en is artikel 4 daarop niet van toepassing.
8.
De markttoezichtautoriteiten van een lidstaat waar een vergunning op grond van de leden 1, 2 en 4 van dit artikel geldig is, hebben het recht om op nationaal niveau met betrekking tot dergelijke machines en verwante producten alle corrigerende en beperkende maatregelen te nemen waarin uit hoofde van Verordening (EU) 2019/1020 en deze verordening is voorzien. Zij stellen de Commissie en de markttoezichtautoriteiten van alle andere lidstaten onmiddellijk van die maatregelen in kennis.
9.
Het gebruik van de in de leden 1 tot en met 4 van dit artikel beschreven vergunningsprocedure laat de toepassing van de relevante conformiteitsbeoordelingsprocedures van artikel 25 op het grondgebied van de betrokken lidstaat onverlet.
```

### eu-machinery-regulation-2023-1230 p-9a18a603c35e4e8000788c41 (cited by lk-9fbdb501-15c7-45f4-9892-c4aa5bbcb7a3)

```text
Artikel 25 quater, lid 7, van deze verordening is echter zowel van toepassing tijdens de noodfase voor de interne markt als na het verstrijken of deactiveren ervan.
4.
De Commissie kan uitvoeringshandelingen vaststellen met betrekking tot de te nemen corrigerende of beperkende maatregelen, de te volgen procedures en de specifieke etiketterings- en traceerbaarheidsvoorschriften ten aanzien van machines en verwante producten die, overeenkomstig artikel 25 quater en artikel 25 quinquies, in de handel zijn gebracht of in bedrijf zijn gesteld. Die uitvoeringshandelingen worden volgens de in artikel 48, lid 3, bedoelde onderzoeksprocedure vastgesteld.
```

### eu-machinery-regulation-2023-1230 p-df437e3373b26629916c80a3 (context by lk-9fbdb501-15c7-45f4-9892-c4aa5bbcb7a3)

```text
Artikel 25 quinquies
Vermoeden van conformiteit op grond van normen en gemeenschappelijke specificaties
1.
Wanneer machines of verwante producten als crisisrelevante goederen zijn aangemerkt, is de Commissie in de volgende gevallen bevoegd om uitvoeringshandelingen vast te stellen waarin passende normen worden opgenomen of gemeenschappelijke specificaties worden bepaald voor dergelijke machines of verwante producten teneinde de toepasselijke essentiële gezondheids- en veiligheidseisen van bijlage III bij deze verordening te bestrijken:
a)
wanneer er geen referentie van geharmoniseerde normen overeenkomstig Verordening (EU) nr. 1025/2012 is bekendgemaakt in het Publicatieblad van de Europese Unie voor de toepasselijke essentiële gezondheids- en veiligheidseisen van bijlage III bij deze verordening, en een dergelijke referentie naar verwachting niet binnen een redelijke termijn zal worden bekendgemaakt, of
b)
wanneer ernstige verstoringen van de werking van de interne markt, die hebben geleid tot de activering van de noodfase voor de interne markt overeenkomstig artikel 18 van Verordening (EU) 2024/2747, de fabrikanten aanzienlijk beperken in hun mogelijkheden om gebruik te maken van de geharmoniseerde normen die de toepasselijke essentiële gezondheids- en veiligheidseisen van bijlage III bij deze verordening bestrijken en waarvan de referenties reeds zijn bekendgemaakt in het Publicatieblad van de Europese Unie overeenkomstig Verordening (EU) nr. 1025/2012.
2.
In de in lid 1 bedoelde uitvoeringshandelingen wordt de meest geschikte alternatieve technische oplossing vastgelegd voor het vestigen van een vermoeden van conformiteit overeenkomstig lid 5. Daartoe kunnen referenties van Europese normen of referenties van relevante toepasselijke nationale of internationale normen in die uitvoeringshandelingen worden bekendgemaakt of, indien er geen Europese norm of relevante toepasselijke nationale of internationale norm bestaat, kunnen in die uitvoeringshandelingen gemeenschappelijke specificaties worden vastgesteld.
3.
De in lid 1 van dit artikel bedoelde uitvoeringshandelingen worden vastgesteld overeenkomstig de in artikel 48, lid 3, bedoelde onderzoeksprocedure en zijn van toepassing tot de laatste dag van de periode waarin de noodfase voor de interne markt geactiveerd is, tenzij die uitvoeringshandelingen worden gewijzigd of ingetrokken overeenkomstig lid 7 van dit artikel.
4.
Alvorens de in lid 1 van dit artikel bedoelde ontwerpuitvoeringshandeling op te stellen, stelt de Commissie het in artikel 22 van Verordening (EU) nr. 1025/2012 bedoelde comité ervan in kennis dat zij van oordeel is dat aan de voorwaarden van lid 1 van dit artikel is voldaan. Bij het opstellen van die ontwerpuitvoeringshandeling neemt de Commissie de standpunten van relevante instanties of deskundigengroepen die zijn opgezet uit hoofde van deze verordening in aanmerking en raadpleegt zij alle belanghebbenden naar behoren.
5.
Onverminderd artikel 20 worden machines en verwante producten die in overeenstemming zijn met de in lid 1 van dit artikel bedoelde normen of gemeenschappelijke specificaties of delen daarvan, geacht in overeenstemming te zijn met de toepasselijke essentiële gezondheids- en veiligheidseisen van bijlage III die door die normen, gemeenschappelijke specificaties of delen daarvan worden bestreken. Vanaf de dag na het verstrijken of deactiveren van de noodfase voor de interne markt kunnen fabrikanten niet langer uitgaan van het vermoeden van conformiteit waarin de normen of de gemeenschappelijke specificaties als bedoeld in de in lid 1 van dit artikel bedoelde uitvoeringshandelingen voorzien.
6.
In afwijking van artikel 25 bis, lid 3, eerste alinea, worden de in de handel gebrachte of in bedrijf gestelde machines en verwante producten die in overeenstemming zijn met de in lid 1 van dit artikel bedoelde normen of gemeenschappelijke specificaties geacht in overeenstemming te zijn met de toepasselijke essentiële gezondheids- en veiligheidseisen van bijlage III na het verstrijken of intrekken van een op grond van lid 3 van dit artikel vastgestelde uitvoeringshandeling en na het verstrijken of deactiveren van de noodfase voor de interne markt, tenzij er voldoende redenen zijn om aan te nemen dat de onder die normen of gemeenschappelijke specificaties vallende machines en verwante producten een risico vormen voor de gezondheid of veiligheid van personen.
7.
Wanneer een lidstaat van oordeel is dat een in lid 1 bedoelde norm of gemeenschappelijke specificatie niet volledig voldoet aan de toepasselijke essentiële gezondheids- en veiligheidseisen van bijlage III, stelt hij de Commissie daarvan in kennis door middel van een gedetailleerde toelichting. De Commissie beoordeelt die gedetailleerde toelichting en kan zo nodig de uitvoeringshandeling waarin de desbetreffende norm is opgenomen of waarbij de desbetreffende gemeenschappelijke specificatie is vastgesteld, wijzigen of intrekken.
```

### eu-machinery-regulation-2023-1230 p-3248d79f6f4f2145d3f103c4 (context by lk-a00f1f3a-d685-48c7-81bd-1ed14e464cc9)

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

### eu-machinery-regulation-2023-1230 p-5784f793e5a2863ad21b4ec6 (cited by lk-a00f1f3a-d685-48c7-81bd-1ed14e464cc9)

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

### eu-machinery-regulation-2023-1230 p-2fea25b6d33a34e80a7239de (cited by lk-a00f1f3a-d685-48c7-81bd-1ed14e464cc9)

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

### eu-machinery-regulation-2023-1230 p-399e6c6ef5accefd2a2a9def (context by lk-a00f1f3a-d685-48c7-81bd-1ed14e464cc9)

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

### eu-machinery-regulation-2023-1230 p-ca75f58fe122a5869e3a4a0d (context by lk-a00f1f3a-d685-48c7-81bd-1ed14e464cc9)

```text
Artikel 23
Algemene beginselen van de CE-markering
De CE-markering is onderworpen aan de algemene beginselen die zijn vastgesteld in artikel 30 van Verordening (EG) nr. 765/2008.
```

### eu-machinery-regulation-2023-1230 p-49d3530850faec79943018a5 (context by lk-a5dd84a4-3788-46a1-8884-2e770553c1d9)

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

### eu-machinery-regulation-2023-1230 p-b3ad709470042de5f5b142d1 (cited by lk-a5dd84a4-3788-46a1-8884-2e770553c1d9)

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

### eu-machinery-regulation-2023-1230 p-3e3e9852e8b16d78265f85ec (context by lk-a5dd84a4-3788-46a1-8884-2e770553c1d9)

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

### eu-machinery-regulation-2023-1230 p-f0dc3b14c6d2a25cd24c4bb3 (context by lk-a5dd84a4-3788-46a1-8884-2e770553c1d9)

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

### eu-machinery-regulation-2023-1230 p-f37b26ad2cd5044b3162bb03 (cited by lk-a5dd84a4-3788-46a1-8884-2e770553c1d9)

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

### eu-machinery-regulation-2023-1230 p-bca7cd1444230586cce761ad (context by lk-a5dd84a4-3788-46a1-8884-2e770553c1d9)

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

### eu-clp-regulation-1272-2008 p-98d75ac565ee3794e32b435b (context by lk-c47f3906-5a92-4b74-b7c3-6db941cd3e05)

```text
a) niet meer dan 1,0 % beschikbare zuurstof afkomstig van de organische peroxiden bevatten, wanneer zij niet meer dan 1,0 % waterstofperoxide bevatten; of
b) niet meer dan 0,5 % beschikbare zuurstof afkomstig van de organische peroxiden bevatten, wanneer zij meer dan 1,0 %, maar niet meer dan 7,0 % waterstofperoxide bevatten.
Opmerking
Het beschikbare zuurstofgehalte ( %) van een organisch peroxidemengsel wordt gegeven door de formule:
[image: image]
waarbij:
ni | = | het aantal peroxygroepen per molecuul organisch peroxide i;
ci | = | de concentratie (gewichtspercent) van organisch peroxide i;
mi | = | de molecuulmassa van organisch peroxide i.
2.15.2.2. Organische peroxiden worden volgens de volgende principes ingedeeld in een van de zeven categorieën (typen A tot en met G) van deze klasse:
a) organische peroxiden die in de verpakking kunnen detoneren of snel explosief kunnen verbranden, worden ingedeeld als organisch peroxide van TYPE A;
b) organische peroxiden met explosieve eigenschappen die in de verpakking niet kunnen detoneren of snel explosief kunnen verbranden, maar wel onder invloed van warmte in de verpakking kunnen ontploffen, worden ingedeeld als organisch peroxide van TYPE B;
c) organische peroxiden met explosieve eigenschappen die in de verpakking niet kunnen detoneren, snel explosief kunnen verbranden of onder invloed van warmte kunnen ontploffen, worden ingedeeld als organisch peroxide van TYPE C;
d) organische peroxiden die bij laboratoriumproeven:
i) gedeeltelijk detoneren, niet snel explosief verbranden en bij verwarming onder opsluiting geen heftige reactie vertonen; of
ii) in het geheel niet detoneren, langzaam explosief verbranden en bij verwarming onder opsluiting geen heftige reactie vertonen; of
iii) in het geheel niet detoneren of explosief verbranden en bij verwarming onder opsluiting een matige reactie vertonen,
worden ingedeeld als organisch peroxide van TYPE D;
e) organische peroxiden die bij laboratoriumproeven in het geheel niet detoneren of explosief verbranden en bij verwarming onder opsluiting een geringe of geen reactie vertonen, worden ingedeeld als organisch peroxide van TYPE E;
f) organische peroxiden die bij laboratoriumproeven niet onder invloed van cavitatie detoneren, in het geheel niet explosief verbranden, een geringe of geen reactie vertonen bij verwarming onder opsluiting en een gering of geen explosief vermogen bezitten, worden ingedeeld als organisch peroxide van TYPE F;
```

### eu-clp-regulation-1272-2008 p-58e21344c233abde8bba2a84 (cited by lk-c47f3906-5a92-4b74-b7c3-6db941cd3e05)

```text
g) organische peroxiden die bij laboratoriumproeven niet onder invloed van cavitatie detoneren, in het geheel niet explosief verbranden, geen reactie vertonen bij verwarming onder opsluiting en geen explosief vermogen bezitten, worden, mits zij thermisch stabiel zijn (SADT van 60 oC of hoger voor een verpakking van 50 kg) ( 11 ) en, voor vloeibare mengsels, een verdunningsmiddel met een kookpunt van ten minste 150 oC voor desensibilisatie wordt gebruikt, ingedeeld als organisch peroxide van TYPE G. Indien het organische peroxide niet thermisch stabiel is of een verdunningsmiddel met een kookpunt van minder dan 150 oC voor desensibilisatie wordt gebruikt, wordt het organische peroxide ingedeeld als organisch peroxide van TYPE F.
Wanneer de test in verpakte vorm wordt uitgevoerd en de verpakking wordt gewijzigd, wordt een nieuwe test uitgevoerd wanneer geoordeeld wordt dat de wijziging van de verpakking gevolgen heeft voor de uitkomst van de test.
2.15.2.3. Criteria voor temperatuurregeling
De volgende organische peroxiden worden aan temperatuurregeling onderworpen:
a) organische peroxiden van de typen B en C met een Sadt ≤ 50o C;
b) organische peroxiden van type D met een Sadt ≤ 50o C die bij verwarming onder opsluiting een matige reactie vertonen ( 12 ) of met een Sadt ≤ 45o C die bij verwarming onder opsluiting een geringe of geen reactie vertonen; en tevens
c) organische peroxiden van de typen E en F met een Sadt ≤ 45o C.
Deel II, afdeling 28, van de ►M4 UN RTDG ◄ , Manual of Tests and Criteria bevat testmethoden voor het bepalen van de Sadt en het afleiden van de controletemperatuur en de kritieke temperatuur. De gekozen test wordt verricht op een wijze die representatief is voor de omvang en de materialen van de verpakking.
2.15.3. Voorlichting over de gevaren
Voor stoffen en mengsels die aan de criteria voor indeling in deze gevarenklasse voldoen, worden de in tabel 2.15.1 vermelde etiketteringselementen gebruikt.
▼M12
Tabel 2.15.1.
Etiketteringselementen voor organische peroxiden
Indeling | Type A | Type B | Type C & D | Type E & F | Type G
GHS-pictogrammen | [image: image] | [image: image] | [image: image] | [image: image] | Aan deze gevarencategorie zijn geen etiketteringselementen toegewezen
Signaalwoord | Gevaar | Gevaar | Gevaar | Waarschuwing
Gevarenaanduiding | H240: Ontploffingsgevaar bij verwarming | H241: Brand- of ontploffingsgevaar bij verwarming | H242: Brandgevaar bij verwarming | H242: Brandgevaar bij verwarming
Veiligheidsaanbevelingen i.v.m. preventie | P210 P234 P235 P240 P280 | P210 P234 P235 P240 P280 | P210 P234 P235 P240 P280 | P210 P234 P235 P240 P280
Veiligheidsaanbevelingen i.v.m. reactie | P370 + P372 + P380 + P373 | P370 + P380 + P375 [+ P378] (1) | P370 + P378 | P370 + P378
Veiligheidsaanbevelingen i.v.m. opslag | P403 P410 P411 P420 | P403 P410 P411 P420 | P403 P410 P411 P420 | P403 P410 P411 P420
```

### eu-clp-regulation-1272-2008 p-af18768253bcb0e06e2b3c44 (context by lk-c47f3906-5a92-4b74-b7c3-6db941cd3e05)

```text
Veiligheidsaanbevelingen i.v.m. verwijdering | P501 | P501 | P501 | P501
(1) Zie de inleiding van bijlage IV voor details over het gebruik van vierkante haakjes.
▼B
Aan type G zijn geen gevarenvoorlichtingselementen toegewezen, het type komt aan bod in verband met eigenschappen die behoren tot andere gevarenklassen.
2.15.4. Aanvullende overwegingen bij de indeling
2.15.4.1. Organische peroxiden worden per definitie ingedeeld op grond van hun chemische structuur en het beschikbare zuurstofgehalte en het waterstofperoxidegehalte van het mengsel (zie punt 2.15.2.1). De voor de indeling benodigde gegevens over de eigenschappen van organische peroxiden worden proefondervindelijk bepaald. De indeling van organische peroxiden vindt plaats overeenkomstig de testreeksen A tot en met H in deel II van de ►M4 UN RTDG ◄ , Manual of Tests and Criteria. De indelingsprocedure is beschreven in figuur 2.15.1.
2.15.4.2. Mengsels van reeds ingedeelde organische peroxiden mogen worden ingedeeld bij hetzelfde type organisch peroxide als het gevaarlijkste bestanddeel. Omdat twee stabiele componenten echter een thermisch minder stabiel mengsel kunnen vormen, wordt wel de temperatuur van zelfversnellende ontleding (Sadt) van het mengsel bepaald.
Noot: De som van de afzonderlijke delen kan gevaarlijker zijn dan de afzonderlijke bestanddelen.
▼M12
Figuur 2.15.1
Organische peroxiden
[image: image]
Tekst van het beeld
4.2 Ja, traag
4.3 Nee
Verbrandt het snel explosief in een verpakking?
Wat is het effect van verwarming onder gedefinieerde opsluiting?
3.2 Ja, traag
3.3 Nee
Kan het een deflagratie voortplanten?
```

### eu-clp-regulation-1272-2008 p-fcea58a5d5161bddbcda9896 (context by lk-c47f3906-5a92-4b74-b7c3-6db941cd3e05)

```text
2.8.2.1. Indeling in deze klasse wordt overwogen voor alle zelfontledende stoffen of mengsels, tenzij:
a) het ontplofbare stoffen overeenkomstig de criteria in punt 2.1 zijn;
b) het oxiderende vloeistoffen of vaste stoffen overeenkomstig de criteria in punt 2.13 of 2.14 zijn, met dien verstande dat mengsels van oxiderende stoffen die voor ten minste 5 % uit brandbare organische stoffen bestaan, volgens de procedure van punt 2.8.2.2 als zelfontledende stoffen worden ingedeeld;
c) het organische peroxiden overeenkomstig de criteria in punt 2.15 zijn;
d) hun ontledingswarmte minder dan 300 J/g bedraagt; of
e) hun temperatuur van zelfversnellende ontleding (SADT) hoger is dan 75 oC voor een verpakking van 50 kg ( 10 ).
2.8.2.2. Mengsels van oxiderende stoffen die aan de criteria voor indeling als oxiderende stof voldoen, voor ten minste 5 % uit brandbare organische stoffen bestaan en niet aan de in punt 2.8.2.1 onder a), c), d) of e) vermelde criteria voldoen, worden onderworpen aan de indelingsprocedure voor zelfontledende stoffen.
Wanneer dergelijke mengsels de eigenschappen van een zelfontledende stof van type B tot en met F blijken te hebben (zie punt 2.8.2.3), worden zij als zelfontledende stoffen ingedeeld.
Wanneer de test in verpakte vorm wordt uitgevoerd en de verpakking wordt gewijzigd, wordt een nieuwe test uitgevoerd wanneer geoordeeld wordt dat de wijziging van de verpakking gevolgen heeft voor de uitkomst van de test.
2.8.2.3. Zelfontledende stoffen en mengsels worden volgens de volgende principes ingedeeld in een van de zeven categorieën (typen A tot en met G) van deze klasse:
a) zelfontledende stoffen of mengsels die in de verpakking kunnen detoneren of snel explosief kunnen verbranden, worden ingedeeld als zelfontledende stof van TYPE A;
b) zelfontledende stoffen of mengsels met explosieve eigenschappen die in de verpakking niet kunnen detoneren of snel explosief kunnen verbranden, maar wel onder invloed van warmte in de verpakking kunnen ontploffen, worden ingedeeld als zelfontledende stof van TYPE B;
c) zelfontledende stoffen of mengsels met explosieve eigenschappen die in de verpakking niet kunnen detoneren, snel explosief kunnen verbranden of onder invloed van warmte kunnen ontploffen, worden ingedeeld als zelfontledende stof van TYPE C;
d) zelfontledende stoffen of mengsels die bij laboratoriumproeven:
i) gedeeltelijk detoneren, niet snel explosief verbranden en bij verwarming onder opsluiting geen heftige reactie vertonen; of
ii) in het geheel niet detoneren, langzaam explosief verbranden en bij verwarming onder opsluiting geen heftige reactie vertonen; of
iii) in het geheel niet detoneren of explosief verbranden en bij verwarming onder opsluiting een matige reactie vertonen,
worden ingedeeld als zelfontledende stof van TYPE D;
e) zelfontledende stoffen of mengsels die bij laboratoriumproeven in het geheel niet detoneren of explosief verbranden en bij verwarming onder opsluiting een geringe of geen reactie vertonen, worden ingedeeld als zelfontledende stof van TYPE E;
f) zelfontledende stoffen of mengsels die bij laboratoriumproeven niet onder invloed van cavitatie detoneren, in het geheel niet explosief verbranden, bij verwarming onder opsluiting een geringe of geen reactie vertonen en een gering of geen explosief vermogen bezitten, worden ingedeeld als zelfontledende stof van TYPE F;
```

### eu-clp-regulation-1272-2008 p-fc8669b6ef85d0eb21d5dd64 (cited by lk-c47f3906-5a92-4b74-b7c3-6db941cd3e05)

```text
g) zelfontledende stoffen of mengsels die bij laboratoriumproeven niet onder invloed van cavitatie detoneren, in het geheel niet explosief verbranden, bij verwarming onder opsluiting geen reactie vertonen en geen explosief vermogen bezitten, worden, mits zij thermisch stabiel zijn (SADT tussen 60 oC en 75 oC voor een verpakking van 50 kg) en, voor vloeibare mengsels, een verdunningsmiddel met een kookpunt van ten minste 150 oC voor desensibilisatie wordt gebruikt, ingedeeld als zelfontledende stof van TYPE G. Indien het mengsel niet thermisch stabiel is of een verdunningsmiddel met een kookpunt van minder dan 150 oC voor desensibilisatie wordt gebruikt, wordt het mengsel ingedeeld als zelfontledende stof van TYPE F.
Wanneer de test in verpakte vorm wordt uitgevoerd en de verpakking wordt gewijzigd, wordt een nieuwe test uitgevoerd wanneer geoordeeld wordt dat de wijziging van de verpakking gevolgen heeft voor de uitkomst van de test.
2.8.2.4. Criteria voor temperatuurregeling
Zelfontledende stoffen worden aan temperatuurregeling onderworpen als hun SADT55 oC of lager is. Deel II, afdeling 28, van de ►M4 UN RTDG ◄ , Manual of Tests and Criteria bevat testmethoden voor het bepalen van de SADT en het afleiden van de controletemperatuur en de kritieke temperatuur. De gekozen test wordt verricht op een wijze die representatief is voor de omvang en de materialen van de verpakking.
2.8.3. Voorlichting over de gevaren
Voor stoffen en mengsels die aan de criteria voor indeling in deze gevarenklasse voldoen, worden de in tabel 2.8.1 vermelde etiketteringselementen gebruikt.
▼M12
Tabel 2.8.1.
Etiketteringselementen voor zelfontledende stoffen en mengsels
Indeling | Type A | Type B | Type C & D | Type E & F | Type G (1)
GHS-pictogrammen | [image: image] | [image: image] | [image: image] | [image: image] | Aan deze gevarencategorie zijn geen etiketteringselementen toegewezen
Signaalwoord | Gevaar | Gevaar | Gevaar | Waarschuwing
Gevarenaanduiding | H240: Ontploffingsgevaar bij verwarming | H241: Brand- of ontploffingsgevaar bij verwarming | H242: Brandgevaar bij verwarming | H242: Brandgevaar bij verwarming
Veiligheidsaanbevelingen i.v.m. preventie | P210 P234 P235 P240 P280 | P210 P234 P235 P240 P280 | P210 P234 P235 P240 P280 | P210 P234 P235 P240 P280
Veiligheidsaanbevelingen i.v.m. reactie | P370 + P372 + P380 + P373 | P370 + P380 + P375 [+ P378] (2) | P370 + P378 | P370 + P378
Veiligheidsaanbevelingen i.v.m. opslag | P403 P411 P420 | P403 P411 P420 | P403 P411 P420 | P403 P411 P420
Veiligheidsaanbevelingen i.v.m. verwijdering | P501 | P501 | P501 | P501
(1) Aan type G zijn geen gevarenvoorlichtingselementen toegewezen, het type moet aan bod komen in verband met eigenschappen die behoren tot andere gevarenklassen. (2) Zie de inleiding in bijlage IV voor details over het gebruik van vierkante haakjes.
▼B
Aan type G zijn geen gevarenvoorlichtingselementen toegewezen, het type komt aan bod in verband met eigenschappen die behoren tot andere gevarenklassen.
```

### eu-clp-regulation-1272-2008 p-283f8eb5c360f989c5bb1649 (context by lk-c47f3906-5a92-4b74-b7c3-6db941cd3e05)

```text
2.8.4. Aanvullende overwegingen bij de indeling
2.8.4.1. De eigenschappen van zelfontledende stoffen of mengsels die doorslaggevend zijn voor hun indeling, worden proefondervindelijk bepaald. De indeling van een zelfontledende stof of mengsel vindt plaats overeenkomstig de testreeksen A tot en met H in deel II van de ►M4 UN RTDG ◄ , Manual of Tests and Criteria. De indelingsprocedure is beschreven in figuur 2.8.1.
2.8.4.2. De indelingsprocedures voor zelfontledende stoffen en mengsels hoeven niet te worden toegepast als:
a) het molecuul geen chemische groepen bevat die met explosieve of zelfontledende eigenschappen worden geassocieerd. Voorbeelden van deze groepen worden gegeven in de tabellen A6.1 en A6.2 in aanhangsel 6 van de ►M4 UN RTDG ◄ , Manual of Tests and Criteria; of
b) voor één organische stof of een homogeen mengsel van organische stoffen, de geschatte Sadt voor een verpakking van 50 kg hoger is dan 75 oC of de exotherme ontledingsenergie lager is dan 300 J/g. De begintemperatuur en de ontledingsenergie kunnen worden geschat met een geschikte calorimetrische techniek (zie deel II, onderafdeling 20.3.3.3, van de ►M4 UN RTDG ◄ , Manual of Tests and Criteria).
▼M12
Figuur 2.8.1
Zelfontledende stoffen en mengsels
[image: image]
Tekst van het beeld
Vak 10 Test G
Wat is het effect van verwarming onder gedefinieerde opsluiting?
Verbrandt de stof/het mengsel snel explosief in een ver-pakking?
Kan de stof/het mengsel een deflagratie voort-planten?
3.2 Ja, traag
3.3 Nee
Kan de stof/het mengsel detoneren als verpakt?
Plant de stof/het meng-sel een detonatie voort?
Type E
Type D
```

