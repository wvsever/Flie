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
  "seconds": 17.8,
  "detail": "run by the remote factory executor at 77b0ab4378470041498a21f4c180fc92651f155f"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 9.4,
  "detail": "run by the remote factory executor at 77b0ab4378470041498a21f4c180fc92651f155f"
 }
]
```

## lk-113d1a07-e366-466d-a3f0-47fb302d84c6

- inputSha256: `9b223a07ffad2c3bfa3a37f6b327d8adb8de4908750d8c292e037c37f2fc4666`
- dependencyDigests: `{}`
- passages: flemish-exceptional-transport-road-protection-decree-2013/p-4b7ccd9047bbfdf1e3801339 (context), flemish-exceptional-transport-road-protection-decree-2013/p-775a4cd0ff6f94c990c713ac (cited), flemish-exceptional-transport-road-protection-decree-2013/p-2afd9d2b6d7b2542e665657a (context), flemish-exceptional-transport-road-protection-decree-2013/p-22a16a19c987c1fa0c7b6c80 (context), flemish-exceptional-transport-road-protection-decree-2013/p-8f82ff2c749227bbb7adc4ae (cited), flemish-exceptional-transport-road-protection-decree-2013/p-933b2af28a0fcab663c712cb (context), flemish-exceptional-transport-road-protection-decree-2013/p-1c6865e04b44c6768b848751 (context), flemish-exceptional-transport-road-protection-decree-2013/p-5a7eee1e83fc36bc7bc9a389 (cited), flemish-exceptional-transport-road-protection-decree-2013/p-4c3203adb749151dfa997634 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-113d1a07-e366-466d-a3f0-47fb302d84c6","kind":"definition","title":"Flemish government decree of 20 December 2013 on protecting road infrastructure during exceptional transport, art. 1, 3°: a working day is every day of the week except Saturdays, Sundays and official public holidays; entry into force of the decree unknown (art. 14)","jurisdiction":"BE-VLG","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-775a4cd0ff6f94c990c713ac","quote":"20 DECEMBER 2013. - Besluit van de Vlaamse Regering betreffende de bescherming van de verkeersinfrastructuur in geval van uitzonderlijk vervoer"},{"id":"e2","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-775a4cd0ff6f94c990c713ac","quote":"tekstbijwerking tot 08-12-2020"},{"id":"e3","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-775a4cd0ff6f94c990c713ac","quote":"Inwerkingtreding : onbepaald"},{"id":"e4","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-8f82ff2c749227bbb7adc4ae","quote":"Dit besluit treedt in werking op dezelfde datum als het besluit van de Vlaamse Regering betreffende de handhaving inzake de bescherming van de verkeersinfrastructuur in geval van bijzonder wegtransport"},{"id":"e5","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-5a7eee1e83fc36bc7bc9a389","quote":"werkdag : elke dag van de week, zaterdagen, zondagen en officiële feestdagen uitgesloten;"}],"actor":{"text":"Anyone counting a period in working days under this decree, such as an applicant for an exceptional-transport permit or a user requesting a police escort.","evidenceIds":["e5"]},"action":{"text":"Count as a working day every day of the week, excluding Saturdays, Sundays and official public holidays.","evidenceIds":["e5"]},"timing":[{"text":"Entry into force UNKNOWN. Art. 14, first paragraph, makes the decree enter into force on the same date as the Flemish government decree on enforcement ('handhaving') of the protection of road infrastructure in special road transport, which is not archived; the archived Justel header gives entry into force as 'onbepaald' (text updated to 8 December 2020).","evidenceIds":["e1","e2","e3","e4"]}],"limitations":["Archived Justel consolidation of the Flemish government decree of 20 December 2013 (SHA-256 4817eaa3…), text updated to 8 December 2020. Art. 14 ties its entry into force to a Flemish enforcement decree on special road transport that is not archived, and the header gives entry into force as 'onbepaald'. Whether this provision applies today is UNKNOWN: it is stated as the text reads, not as current law. The Official Gazette publication and the Codex Vlaanderen version were not read.","The decree does not list the official public holidays. The periods counted in working days (permit procedure in art. 3, police-escort request in art. 6) are not part of this proposition.","LR5 improvement 2026-12-26: split from lk-250abc55-c5fc-4c7d-897c-14d1e0e156ee; this record holds only the art. 1, 3° definition, quoted in full. Entry into force is stated as unknown under art. 14.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-250abc55-c5fc-4c7d-897c-14d1e0e156ee","evidenceIds":["e5"],"note":"Atomic successor: art. 1, 3° definition of a working day."}]}
```

## lk-250abc55-c5fc-4c7d-897c-14d1e0e156ee

- inputSha256: `1be7ed76e5f03c8bea7c38a6af5d88e5f94051932bb2333cd1d3a0c52c760041`
- dependencyDigests: `{}`
- passages: flemish-exceptional-transport-road-protection-decree-2013/p-4b7ccd9047bbfdf1e3801339 (context), flemish-exceptional-transport-road-protection-decree-2013/p-775a4cd0ff6f94c990c713ac (cited), flemish-exceptional-transport-road-protection-decree-2013/p-2afd9d2b6d7b2542e665657a (context), flemish-exceptional-transport-road-protection-decree-2013/p-1c6865e04b44c6768b848751 (context), flemish-exceptional-transport-road-protection-decree-2013/p-5a7eee1e83fc36bc7bc9a389 (cited), flemish-exceptional-transport-road-protection-decree-2013/p-4c3203adb749151dfa997634 (cited), flemish-exceptional-transport-road-protection-decree-2013/p-2ddb2903bfaa5edeebd58c61 (cited), flemish-exceptional-transport-road-protection-decree-2013/p-1594777903c8c2345d90a2aa (context)

```json
{"schemaVersion":"1.2.0","id":"lk-250abc55-c5fc-4c7d-897c-14d1e0e156ee","kind":"definition","title":"Flemish decree of 20 December 2013 on protecting road infrastructure during exceptional transport, arts. 1-2: an exceptional vehicle exceeds the maximum dimensions or masses of the traffic and technical regulations because of its construction or indivisible load; working days exclude Saturdays, Sundays and public holidays; category 1 is up to 19 m single vehicle, 27 m combination, 3.50 m wide with legal height and mass; categories 2, 3 and 4 follow from exceeding length, width (4.25 m, 5.00 m), height (4.50 m, 4.80 m) or mass (90 t, 120 t) limits","jurisdiction":"BE-VLG","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-775a4cd0ff6f94c990c713ac","quote":"20 DECEMBER 2013. - Besluit van de Vlaamse Regering betreffende de bescherming van de verkeersinfrastructuur in geval van uitzonderlijk vervoer"},{"id":"e2","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-5a7eee1e83fc36bc7bc9a389","quote":"uitzonderlijk voertuig : een voertuig of een sleep waarvan de afmetingen, de eigenmassa, de massa onder de assen of de massa in beladen toestand, vanwege zijn constructie of zijn ondeelbare lading, de maxima, vermeld in het algemeen reglement op de politie van het wegverkeer en het technisch reglement, overschrijden;"},{"id":"e3","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-5a7eee1e83fc36bc7bc9a389","quote":"werkdag : elke dag van de week, zaterdagen, zondagen en offici"},{"id":"e4","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-5a7eee1e83fc36bc7bc9a389","quote":"verkeersco"},{"id":"e5","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-4c3203adb749151dfa997634","quote":"a) de lengte van een enkelvoudig voertuig is kleiner dan of gelijk aan 19,00 meter;"},{"id":"e6","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-4c3203adb749151dfa997634","quote":"c) de breedte is groter dan 3,50 meter en kleiner dan of gelijk aan 4,25 meter;\nd) de hoogte overschrijdt de grenzen, vermeld in het koninklijk besluit van 1 december 1975 en het koninklijk besluit van 15 maart 1968, en is kleiner dan of gelijk aan 4,50 meter;\ne) de massa overschrijdt de grenzen, bepaald in het koninklijk besluit van 15 maart 1968, en is kleiner dan of gelijk aan 90,000 ton;"},{"id":"e7","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-2ddb2903bfaa5edeebd58c61","quote":"c) de breedte is groter dan 5,00 meter;\nd) de hoogte is groter dan 4,80 meter;\ne) de massa is groter dan 120,000 ton."},{"id":"e8","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-4c3203adb749151dfa997634","quote":"b) de lengte van een sleep [1 of een gelede bus]1 is kleiner dan of gelijk aan 27,00 meter;\nc) de breedte is kleiner dan of gelijk aan 3,50 meter;\nd) de hoogte en massa voldoen aan bepalingen van het koninklijk besluit van 1 december 1975 en het koninklijk besluit van 15 maart 1968;"},{"id":"e9","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-4c3203adb749151dfa997634","quote":"a) de lengte van een enkelvoudig voertuig is groter dan 19,00 meter en kleiner dan of gelijk aan 22,00 meter;\nb) de lengte van een sleep is groter dan 27,00 meter en kleiner dan of gelijk aan 30,00 meter;"},{"id":"e10","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-4c3203adb749151dfa997634","quote":"a) de lengte van een enkelvoudig voertuig is groter dan 22,00 meter en kleiner dan of gelijk aan 28,00 meter;\nb) de lengte van een sleep is groter dan 30,00 meter en kleiner dan of gelijk aan 35,00 meter;\nc) de breedte is groter dan 4,25 meter en kleiner dan of gelijk aan 5,00 meter;\nd) de hoogte is groter dan 4,50 meter en kleiner dan of gelijk aan 4,80 meter;\ne) de massa is groter dan 90,000 ton en kleiner dan of gelijk aan 120,000 ton;"},{"id":"e11","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-4c3203adb749151dfa997634","quote":"a) de lengte van een enkelvoudig voertuig is groter dan 28,00 meter;"},{"id":"e12","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-2ddb2903bfaa5edeebd58c61","quote":"b) de lengte van een sleep is groter dan 35,00 meter;"}],"actor":{"text":"Companies moving cranes, machines or prefab elements whose vehicle or load exceeds the legal maxima.","evidenceIds":["e2"]},"action":{"text":"Classify the transport as exceptional and by category to determine permit type and escort.","evidenceIds":["e2","e5","e6","e7"]},"conditions":[{"text":"Working days exclude Saturdays, Sundays and official public holidays.","evidenceIds":["e3"]},{"text":"The traffic coordinator is the escort in charge of the transport.","evidenceIds":["e4"]},{"text":"Category 1: single vehicle up to 19 m, combination (or, since the 2018 amendment, articulated bus) up to 27 m, width up to 3.50 m, height and mass within the traffic and technical regulations.","evidenceIds":["e5","e8"]},{"text":"Category 2 (at least one): single vehicle over 19 m up to 22 m, combination over 27 m up to 30 m, width over 3.50 m up to 4.25 m, height above the legal limit up to 4.50 m, mass above the legal limit up to 90 t.","evidenceIds":["e9","e6"]},{"text":"Category 3 (at least one): single vehicle over 22 m up to 28 m, combination over 30 m up to 35 m, width over 4.25 m up to 5.00 m, height over 4.50 m up to 4.80 m, mass over 90 t up to 120 t.","evidenceIds":["e10"]},{"text":"Category 4 (at least one): single vehicle over 28 m, combination over 35 m, width over 5.00 m, height over 4.80 m or mass over 120 t.","evidenceIds":["e11","e12","e7"]}],"timing":[{"text":"Decree of 20 December 2013, consolidated text as archived.","evidenceIds":["e1"]}],"quantities":[{"text":"Lengths 19/22/28 m and 27/30/35 m; widths 3.50/4.25/5.00 m; heights 4.50/4.80 m; masses 90/120 t.","evidenceIds":["e5","e8","e9","e6","e10","e11","e12","e7"]}],"limitations":["Archived Justel consolidation of the Flemish government decree of 20 December 2013 (SHA-256 4817eaa3…), text updated to 8 December 2020; the header states entry into force as 'onbepaald' (art. 14 links it to the enforcement decree on special road transport). Whether and since when each article applies, and later amendments, were not verified.","Evidence e4 marks the defined term 'verkeerscoördinator' (art. 1, 5°: the escort in charge of the transport); the extraction cuts it at a garbled character.","Art. 2, § 1, 1°, b) was amended by the Flemish government decree of 26 October 2018 (in force 7 December 2018 per the archive note) to add articulated buses; art. 2, § 3 (steered axles above 19 m and 27 m) is not part of this proposition.","Flie does not decide whether a load is exceptional; the permit authority does.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"lifecycle":{"state":"SPLIT","reason":"Compound record joining four separately amendable definitions of arts. 1 and 2 (exceptional vehicle, the four categories, working day, traffic coordinator). Split by definition; the successors also state that the decree's entry into force is unknown under art. 14. The text of this record is kept unchanged as history. LR5 improvement 2026-12-26.","successorIds":["lk-9978f556-2a67-4145-a0fd-90cbede8b770","lk-690264a3-7840-4777-b819-64b99436f3ba","lk-113d1a07-e366-466d-a3f0-47fb302d84c6","lk-393e4caf-46b3-4240-a0de-7cb4a1c368d5"]}}
```

## lk-313791f8-55f8-4d16-b1a3-2c22894d4380

- inputSha256: `d2ee21893a29b02ffc06011a358f2ec581f54e1527d3515a7c4f3e385dba7698`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-9e139bcc71681255357b6a11 (context), eu-machinery-regulation-2023-1230/p-408fbc5a955f22c12f08ff08 (cited), eu-machinery-regulation-2023-1230/p-e0e7c4d43016511e1fcd5b60 (context), eu-machinery-regulation-2023-1230/p-6d8be7600869dad41c8bf733 (context), eu-machinery-regulation-2023-1230/p-881ea47ad6e5f0df438c12d7 (cited), eu-machinery-regulation-2023-1230/p-d6a1a4ba6c326a940f10c3fb (context)

```json
{"schemaVersion":"1.1.0","id":"lk-313791f8-55f8-4d16-b1a3-2c22894d4380","kind":"obligation","title":"Regulation: traceability logs of interventions and safety software","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-408fbc5a955f22c12f08ff08","quote":"het traceringslogboek de gegevens die bij een ingreep zijn gegenereerd, en de versies van veiligheidssoftware die zijn geüpload nadat de machine of het verwante product in de handel is gebracht of in bedrijf is gesteld, registreert en gedurende vijf jaar na het uploaden ter beschikking stelt, uitsluitend om de overeenstemming van de machine of het verwante product met deze bijlage aan te tonen, indien een nationale bevoegde autoriteit daar een met redenen omkleed verzoek toe doet."},{"id":"e2","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-881ea47ad6e5f0df438c12d7","quote":"De verplichtingen die zijn vervat in de essentiële veiligheids- en gezondheidseisen zijn alleen van toepassing indien het gevaar in kwestie bij de betrokken machine of het betrokken verwante product aanwezig is wanneer die machine of dat product op de door de fabrikant bedoelde wijze, dan wel in voorzienbare abnormale omstandigheden wordt gebruikt."},{"id":"e3","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-881ea47ad6e5f0df438c12d7","quote":"De in deze bijlage vermelde essentiële veiligheids- en gezondheidseisen zijn dwingend; gezien de stand van de techniek is het evenwel mogelijk dat de daarin gestelde doelen niet kunnen worden bereikt. In dat geval moeten die doelstellingen bij het ontwerp en de bouw van de machine of het verwante product zoveel mogelijk worden nagestreefd."}],"actor":{"text":"Manufacturer designing machinery or related product control systems.","evidenceIds":["e1"]},"action":{"text":"Design traceability logging for intervention data and safety software versions uploaded after market placement or putting into service; make them available for five years after upload solely to demonstrate Annex III conformity on a reasoned national authority request.","evidenceIds":["e1"]},"conditions":[{"text":"Reasoned national competent authority request; purpose limited to Annex III conformity.","evidenceIds":["e1"]},{"text":"Applies only where the hazard concerned is present when the machinery or related product is used as intended by the manufacturer or in foreseeable abnormal circumstances (Annex III Part B point 2).","evidenceIds":["e2"]}],"exceptions":[{"text":"Where the state of the art does not allow the objective to be met, it must be pursued as far as possible in the design and construction of the machinery or related product (Annex III Part B point 3).","evidenceIds":["e3"]}],"timing":[{"text":"Five years after upload.","evidenceIds":["e1"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role and applicable version; empty exceptions does not establish that none exist.","General application of Regulation (EU) 2023/1230 is 20 January 2027, subject to exceptions and transitional provisions. Manufacturer duties are not automatically site employer duties. No executable rule.","LR5 improvement 2026-12-26: added the Annex III Part B general principles: point 2 limits the requirement to hazards present in intended use or foreseeable abnormal circumstances; point 3 keeps it mandatory but, where the state of the art does not allow the objective to be met, requires it to be pursued as far as possible."]}
```

## lk-33a45f7b-7694-4f4b-bc5a-ac9337cae63d

- inputSha256: `350ff25261f55af7f9d1b2be560395198f19cf8b12466871cbad5215db6dbc5c`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-92a77505c3bca1aef3ad2568 (context), eu-machinery-regulation-2023-1230/p-946f9927cb84d95cde968eca (cited), eu-machinery-regulation-2023-1230/p-35b3a89282b7c75593232f15 (context), eu-machinery-regulation-2023-1230/p-6d8be7600869dad41c8bf733 (context), eu-machinery-regulation-2023-1230/p-881ea47ad6e5f0df438c12d7 (cited), eu-machinery-regulation-2023-1230/p-d6a1a4ba6c326a940f10c3fb (context)

```json
{"schemaVersion":"1.1.0","id":"lk-33a45f7b-7694-4f4b-bc5a-ac9337cae63d","kind":"obligation","title":"Rescue access to machinery requiring entry","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-946f9927cb84d95cde968eca","quote":"In het geval van machines en verwante producten die betreden moeten worden om te worden bediend, afgesteld, onderhouden of gereinigd, moet de toegang groot genoeg en geschikt zijn voor het gebruik van reddingsmiddelen met het oog op de verlening van noodhulp aan personen."},{"id":"e2","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-881ea47ad6e5f0df438c12d7","quote":"De verplichtingen die zijn vervat in de essentiële veiligheids- en gezondheidseisen zijn alleen van toepassing indien het gevaar in kwestie bij de betrokken machine of het betrokken verwante product aanwezig is wanneer die machine of dat product op de door de fabrikant bedoelde wijze, dan wel in voorzienbare abnormale omstandigheden wordt gebruikt."},{"id":"e3","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-881ea47ad6e5f0df438c12d7","quote":"De in deze bijlage vermelde essentiële veiligheids- en gezondheidseisen zijn dwingend; gezien de stand van de techniek is het evenwel mogelijk dat de daarin gestelde doelen niet kunnen worden bereikt. In dat geval moeten die doelstellingen bij het ontwerp en de bouw van de machine of het verwante product zoveel mogelijk worden nagestreefd."}],"actor":{"text":"Manufacturer of machinery or related product within the scope of the cited provision","evidenceIds":["e1"]},"action":{"text":"Provide access large enough and suitable for rescue equipment for emergency assistance to persons.","evidenceIds":["e1"]},"conditions":[{"text":"Machinery must be entered to operate, adjust, maintain or clean it.","evidenceIds":["e1"]},{"text":"Applies only where the hazard concerned is present when the machinery or related product is used as intended by the manufacturer or in foreseeable abnormal circumstances (Annex III Part B point 2).","evidenceIds":["e2"]}],"exceptions":[{"text":"Where the state of the art does not allow the objective to be met, it must be pursued as far as possible in the design and construction of the machinery or related product (Annex III Part B point 3).","evidenceIds":["e3"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","General application of Regulation (EU) 2023/1230 is 20 January 2027, subject to exceptions and transitional provisions. Manufacturer duties are not automatically site employer duties. No executable rule.","LR5 improvement 2026-12-26: added the Annex III Part B general principles: point 2 limits the requirement to hazards present in intended use or foreseeable abnormal circumstances; point 3 keeps it mandatory but, where the state of the art does not allow the objective to be met, requires it to be pursued as far as possible."]}
```

## lk-341b9466-a601-443e-9f40-148c1c495a88

- inputSha256: `604d1482749bdfc1507d75a0d75d981bf8ef882cb573463e9e14522f7a0784ed`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-39e0b7597e182e4ff0923847 (context), eu-machinery-regulation-2023-1230/p-9e139bcc71681255357b6a11 (cited), eu-machinery-regulation-2023-1230/p-408fbc5a955f22c12f08ff08 (context), eu-machinery-regulation-2023-1230/p-6d8be7600869dad41c8bf733 (context), eu-machinery-regulation-2023-1230/p-881ea47ad6e5f0df438c12d7 (cited), eu-machinery-regulation-2023-1230/p-d6a1a4ba6c326a940f10c3fb (context)

```json
{"schemaVersion":"1.1.0","id":"lk-341b9466-a601-443e-9f40-148c1c495a88","kind":"obligation","title":"Safety-critical software and data integrity","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-9e139bcc71681255357b6a11","quote":"Software en gegevens die van cruciaal belang zijn voor de overeenstemming van de machine of het verwante product met de relevante essentiële gezondheids- en veiligheidseisen, moeten als zodanig herkenbaar zijn en afdoende beveiligd worden tegen al dan niet opzettelijke corruptie."},{"id":"e2","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-881ea47ad6e5f0df438c12d7","quote":"De verplichtingen die zijn vervat in de essentiële veiligheids- en gezondheidseisen zijn alleen van toepassing indien het gevaar in kwestie bij de betrokken machine of het betrokken verwante product aanwezig is wanneer die machine of dat product op de door de fabrikant bedoelde wijze, dan wel in voorzienbare abnormale omstandigheden wordt gebruikt."},{"id":"e3","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-881ea47ad6e5f0df438c12d7","quote":"De in deze bijlage vermelde essentiële veiligheids- en gezondheidseisen zijn dwingend; gezien de stand van de techniek is het evenwel mogelijk dat de daarin gestelde doelen niet kunnen worden bereikt. In dat geval moeten die doelstellingen bij het ontwerp en de bouw van de machine of het verwante product zoveel mogelijk worden nagestreefd."}],"actor":{"text":"Manufacturer of machinery or related products","evidenceIds":["e1"]},"action":{"text":"Identify software and data critical to conformity with essential health and safety requirements and adequately protect them against intentional or accidental corruption.","evidenceIds":["e1"]},"conditions":[{"text":"Applies only where the hazard concerned is present when the machinery or related product is used as intended by the manufacturer or in foreseeable abnormal circumstances (Annex III Part B point 2).","evidenceIds":["e2"]}],"exceptions":[{"text":"Where the state of the art does not allow the objective to be met, it must be pursued as far as possible in the design and construction of the machinery or related product (Annex III Part B point 3).","evidenceIds":["e3"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","General application of Regulation (EU) 2023/1230 is 20 January 2027, subject to exceptions and transitional provisions. Manufacturer duties are not automatically site employer duties. No executable rule.","LR5 improvement 2026-12-26: added the Annex III Part B general principles: point 2 limits the requirement to hazards present in intended use or foreseeable abnormal circumstances; point 3 keeps it mandatory but, where the state of the art does not allow the objective to be met, requires it to be pursued as far as possible."]}
```

## lk-37c57e63-615c-4ddf-b4f3-781cc1b4e973

- inputSha256: `6068cd6db4f1e6e0678c7483e7bfe175817d5750f9ac4003a3bb39cefb92c5ae`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-eb6494963134e48457d868aa (context), eu-machinery-regulation-2023-1230/p-49d3530850faec79943018a5 (cited), eu-machinery-regulation-2023-1230/p-b3ad709470042de5f5b142d1 (context), eu-machinery-regulation-2023-1230/p-6d8be7600869dad41c8bf733 (context), eu-machinery-regulation-2023-1230/p-881ea47ad6e5f0df438c12d7 (cited), eu-machinery-regulation-2023-1230/p-d6a1a4ba6c326a940f10c3fb (context), eu-machinery-regulation-2023-1230/p-f0dc3b14c6d2a25cd24c4bb3 (context), eu-machinery-regulation-2023-1230/p-f37b26ad2cd5044b3162bb03 (cited), eu-machinery-regulation-2023-1230/p-bca7cd1444230586cce761ad (context)

```json
{"schemaVersion":"1.1.0","id":"lk-37c57e63-615c-4ddf-b4f3-781cc1b4e973","kind":"obligation","title":"Regulation: collision prevention for fixed or rail-mounted lifting machinery","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-49d3530850faec79943018a5","quote":"Wanneer verscheidene vaste of op rails voortbewogen machines of verwante producten tegelijkertijd bewegingen kunnen uitvoeren waarbij kans op botsingen bestaat, moeten deze machines of verwante producten zodanig zijn ontworpen en gebouwd dat zij kunnen worden uitgerust met systemen waarmee dit risico kan worden vermeden."},{"id":"e2","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-881ea47ad6e5f0df438c12d7","quote":"De verplichtingen die zijn vervat in de essentiële veiligheids- en gezondheidseisen zijn alleen van toepassing indien het gevaar in kwestie bij de betrokken machine of het betrokken verwante product aanwezig is wanneer die machine of dat product op de door de fabrikant bedoelde wijze, dan wel in voorzienbare abnormale omstandigheden wordt gebruikt."},{"id":"e3","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-881ea47ad6e5f0df438c12d7","quote":"De in deze bijlage vermelde essentiële veiligheids- en gezondheidseisen zijn dwingend; gezien de stand van de techniek is het evenwel mogelijk dat de daarin gestelde doelen niet kunnen worden bereikt. In dat geval moeten die doelstellingen bij het ontwerp en de bouw van de machine of het verwante product zoveel mogelijk worden nagestreefd."},{"id":"e4","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-f37b26ad2cd5044b3162bb03","quote":"Machines of verwante producten waaraan risico’s in verband met hijs- of hefverrichtingen verbonden zijn, moeten aan alle in dit hoofdstuk opgenomen relevante essentiële veiligheids- en gezondheidseisen voldoen (zie Algemene beginselen, punt 4)."}],"actor":{"text":"Manufacturer of fixed or rail-mounted machinery or related products presenting hazards due to lifting operations (Annex III chapter 4).","evidenceIds":["e1","e4"]},"action":{"text":"Design for fitting systems that prevent collision where multiple machines can move simultaneously and collide.","evidenceIds":["e1"]},"conditions":[{"text":"Machinery or related products presenting hazards due to lifting operations (Annex III chapter 4 introduction).","evidenceIds":["e4"]},{"text":"Several fixed or rail-mounted machines or related products can make movements simultaneously with a risk of collision.","evidenceIds":["e1"]},{"text":"Applies only where the hazard concerned is present when the machinery or related product is used as intended by the manufacturer or in foreseeable abnormal circumstances (Annex III Part B point 2).","evidenceIds":["e2"]}],"exceptions":[{"text":"Where the state of the art does not allow the objective to be met, it must be pursued as far as possible in the design and construction of the machinery or related product (Annex III Part B point 3).","evidenceIds":["e3"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","General application of Regulation (EU) 2023/1230 is 20 January 2027, subject to exceptions and transitional provisions. Manufacturer duties are not automatically site employer duties. No executable rule.","LR5 improvement 2026-12-26: added the Annex III Part B general principles: point 2 limits the requirement to hazards present in intended use or foreseeable abnormal circumstances; point 3 keeps it mandatory but, where the state of the art does not allow the objective to be met, requires it to be pursued as far as possible. Scope stated: point 4.1.2.6 b) belongs to Annex III chapter 4, which applies to machinery or related products presenting hazards due to lifting operations; the title no longer says 'adjacent', which the text does not use."]}
```

## lk-393e4caf-46b3-4240-a0de-7cb4a1c368d5

- inputSha256: `7f0f3411e547872100e61daf6c9ed74c8f0d4514ea8248e967f7c157496cadd5`
- dependencyDigests: `{}`
- passages: flemish-exceptional-transport-road-protection-decree-2013/p-4b7ccd9047bbfdf1e3801339 (context), flemish-exceptional-transport-road-protection-decree-2013/p-775a4cd0ff6f94c990c713ac (cited), flemish-exceptional-transport-road-protection-decree-2013/p-2afd9d2b6d7b2542e665657a (context), flemish-exceptional-transport-road-protection-decree-2013/p-22a16a19c987c1fa0c7b6c80 (context), flemish-exceptional-transport-road-protection-decree-2013/p-8f82ff2c749227bbb7adc4ae (cited), flemish-exceptional-transport-road-protection-decree-2013/p-933b2af28a0fcab663c712cb (context), flemish-exceptional-transport-road-protection-decree-2013/p-1c6865e04b44c6768b848751 (context), flemish-exceptional-transport-road-protection-decree-2013/p-5a7eee1e83fc36bc7bc9a389 (cited), flemish-exceptional-transport-road-protection-decree-2013/p-4c3203adb749151dfa997634 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-393e4caf-46b3-4240-a0de-7cb4a1c368d5","kind":"definition","title":"Flemish government decree of 20 December 2013 on protecting road infrastructure during exceptional transport, art. 1, 4° to 6°: the traffic coordinator is the escort in charge of the exceptional transport; an escort is the driver or passenger of an escort vehicle, the vehicle accompanying an exceptional vehicle other than police vehicles; entry into force of the decree unknown (art. 14)","jurisdiction":"BE-VLG","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-775a4cd0ff6f94c990c713ac","quote":"20 DECEMBER 2013. - Besluit van de Vlaamse Regering betreffende de bescherming van de verkeersinfrastructuur in geval van uitzonderlijk vervoer"},{"id":"e2","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-775a4cd0ff6f94c990c713ac","quote":"tekstbijwerking tot 08-12-2020"},{"id":"e3","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-775a4cd0ff6f94c990c713ac","quote":"Inwerkingtreding : onbepaald"},{"id":"e4","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-8f82ff2c749227bbb7adc4ae","quote":"Dit besluit treedt in werking op dezelfde datum als het besluit van de Vlaamse Regering betreffende de handhaving inzake de bescherming van de verkeersinfrastructuur in geval van bijzonder wegtransport"},{"id":"e5","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-5a7eee1e83fc36bc7bc9a389","quote":"verkeerscoördinator : de begeleider die de leiding heeft over het uitzonderlijk vervoer;"},{"id":"e6","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-5a7eee1e83fc36bc7bc9a389","quote":"begeleider : de bestuurder of passagier van een begeleidingsvoertuig;"},{"id":"e7","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-5a7eee1e83fc36bc7bc9a389","quote":"begeleidingsvoertuig : het voertuig dat een uitzonderlijk voertuig begeleidt, met uitzondering van de voertuigen van politiediensten;"}],"actor":{"text":"Users organising an escorted exceptional transport and the escorts they deploy.","evidenceIds":["e5","e6"]},"action":{"text":"Treat as traffic coordinator ('verkeerscoördinator') the escort who is in charge of the exceptional transport.","evidenceIds":["e5"]},"conditions":[{"text":"An escort ('begeleider') is the driver or passenger of an escort vehicle; an escort vehicle accompanies an exceptional vehicle and excludes police vehicles (art. 1, 4° and 6°).","evidenceIds":["e6","e7"]}],"timing":[{"text":"Entry into force UNKNOWN. Art. 14, first paragraph, makes the decree enter into force on the same date as the Flemish government decree on enforcement ('handhaving') of the protection of road infrastructure in special road transport, which is not archived; the archived Justel header gives entry into force as 'onbepaald' (text updated to 8 December 2020).","evidenceIds":["e1","e2","e3","e4"]}],"limitations":["Archived Justel consolidation of the Flemish government decree of 20 December 2013 (SHA-256 4817eaa3…), text updated to 8 December 2020. Art. 14 ties its entry into force to a Flemish enforcement decree on special road transport that is not archived, and the header gives entry into force as 'onbepaald'. Whether this provision applies today is UNKNOWN: it is stated as the text reads, not as current law. The Official Gazette publication and the Codex Vlaanderen version were not read.","The coordinator's duties and powers (arts. 8-10), the cases needing one (art. 7) and recognition (art. 11, in force 1 April 2022 under art. 14, second paragraph) are not part of this proposition.","LR5 improvement 2026-12-26: split from lk-250abc55-c5fc-4c7d-897c-14d1e0e156ee; this record holds only the art. 1, 5° definition, quoted in full, with the art. 1, 4° and 6° terms it uses. Entry into force is stated as unknown under art. 14.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-250abc55-c5fc-4c7d-897c-14d1e0e156ee","evidenceIds":["e5"],"note":"Atomic successor: art. 1, 5° definition of the traffic coordinator."}]}
```

## lk-3a7289ac-2347-46b9-9b80-8d75c913b7d0

- inputSha256: `4965884421cf06d4c6e634fe139b0814cb96cb70b851c1b90bfc914d1d9ed29b`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-92a77505c3bca1aef3ad2568 (context), eu-machinery-regulation-2023-1230/p-946f9927cb84d95cde968eca (cited), eu-machinery-regulation-2023-1230/p-35b3a89282b7c75593232f15 (context), eu-machinery-regulation-2023-1230/p-6d8be7600869dad41c8bf733 (context), eu-machinery-regulation-2023-1230/p-881ea47ad6e5f0df438c12d7 (cited), eu-machinery-regulation-2023-1230/p-d6a1a4ba6c326a940f10c3fb (context)

```json
{"schemaVersion":"1.1.0","id":"lk-3a7289ac-2347-46b9-9b80-8d75c913b7d0","kind":"obligation","title":"Regulation: safe access for maintenance and cleaning","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-946f9927cb84d95cde968eca","quote":"Machines en verwante producten moeten zodanig zijn ontworpen en gebouwd dat alle plaatsen waar tijdens de werking, de afstelling, het onderhoud en de reiniging ervan handelingen moeten worden verricht, veilig kunnen worden bereikt."},{"id":"e2","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-881ea47ad6e5f0df438c12d7","quote":"De verplichtingen die zijn vervat in de essentiële veiligheids- en gezondheidseisen zijn alleen van toepassing indien het gevaar in kwestie bij de betrokken machine of het betrokken verwante product aanwezig is wanneer die machine of dat product op de door de fabrikant bedoelde wijze, dan wel in voorzienbare abnormale omstandigheden wordt gebruikt."},{"id":"e3","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-881ea47ad6e5f0df438c12d7","quote":"De in deze bijlage vermelde essentiële veiligheids- en gezondheidseisen zijn dwingend; gezien de stand van de techniek is het evenwel mogelijk dat de daarin gestelde doelen niet kunnen worden bereikt. In dat geval moeten die doelstellingen bij het ontwerp en de bouw van de machine of het verwante product zoveel mogelijk worden nagestreefd."}],"actor":{"text":"Manufacturer of machinery or related products.","evidenceIds":["e1"]},"action":{"text":"Design and build safe access to all places requiring operation, adjustment, maintenance or cleaning.","evidenceIds":["e1"]},"conditions":[{"text":"Applies only where the hazard concerned is present when the machinery or related product is used as intended by the manufacturer or in foreseeable abnormal circumstances (Annex III Part B point 2).","evidenceIds":["e2"]}],"exceptions":[{"text":"Where the state of the art does not allow the objective to be met, it must be pursued as far as possible in the design and construction of the machinery or related product (Annex III Part B point 3).","evidenceIds":["e3"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","General application of Regulation (EU) 2023/1230 is 20 January 2027, subject to exceptions and transitional provisions. Manufacturer duties are not automatically site employer duties. No executable rule.","LR5 improvement 2026-12-26: added the Annex III Part B general principles: point 2 limits the requirement to hazards present in intended use or foreseeable abnormal circumstances; point 3 keeps it mandatory but, where the state of the art does not allow the objective to be met, requires it to be pursued as far as possible."]}
```

## lk-3f9961ee-cf11-4cf3-8ef5-6d3c7c476efd

- inputSha256: `dfdd4ba44791527be43f719ca00ec77dcbc308b6a26ff0e1428398775daca970`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-0cda06421fee36a750866d1a (context), eu-machinery-regulation-2023-1230/p-2447fa01fa269b432e343afd (cited), eu-machinery-regulation-2023-1230/p-43e3ec30a5b3d1ae82176111 (context), eu-machinery-regulation-2023-1230/p-6d8be7600869dad41c8bf733 (context), eu-machinery-regulation-2023-1230/p-881ea47ad6e5f0df438c12d7 (cited), eu-machinery-regulation-2023-1230/p-d6a1a4ba6c326a940f10c3fb (context)

```json
{"schemaVersion":"1.1.0","id":"lk-3f9961ee-cf11-4cf3-8ef5-6d3c7c476efd","kind":"obligation","title":"Regulation: fixed guards require tools for removal","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-2447fa01fa269b432e343afd","quote":"Vaste afschermingen moeten zodanig zijn bevestigd dat zij alleen met behulp van gereedschap kunnen worden geopend of verwijderd."},{"id":"e2","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-881ea47ad6e5f0df438c12d7","quote":"De verplichtingen die zijn vervat in de essentiële veiligheids- en gezondheidseisen zijn alleen van toepassing indien het gevaar in kwestie bij de betrokken machine of het betrokken verwante product aanwezig is wanneer die machine of dat product op de door de fabrikant bedoelde wijze, dan wel in voorzienbare abnormale omstandigheden wordt gebruikt."},{"id":"e3","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-881ea47ad6e5f0df438c12d7","quote":"De in deze bijlage vermelde essentiële veiligheids- en gezondheidseisen zijn dwingend; gezien de stand van de techniek is het evenwel mogelijk dat de daarin gestelde doelen niet kunnen worden bereikt. In dat geval moeten die doelstellingen bij het ontwerp en de bouw van de machine of het verwante product zoveel mogelijk worden nagestreefd."}],"actor":{"text":"Manufacturer designing fixed guards.","evidenceIds":["e1"]},"action":{"text":"Fasten fixed guards so that opening or removal requires tools.","evidenceIds":["e1"]},"conditions":[{"text":"Applies only where the hazard concerned is present when the machinery or related product is used as intended by the manufacturer or in foreseeable abnormal circumstances (Annex III Part B point 2).","evidenceIds":["e2"]}],"exceptions":[{"text":"Where the state of the art does not allow the objective to be met, it must be pursued as far as possible in the design and construction of the machinery or related product (Annex III Part B point 3).","evidenceIds":["e3"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role and applicable version; empty exceptions does not establish that none exist.","General application of Regulation (EU) 2023/1230 is 20 January 2027, subject to exceptions and transitional provisions. Manufacturer duties are not automatically site employer duties. No executable rule.","LR5 improvement 2026-12-26: added the Annex III Part B general principles: point 2 limits the requirement to hazards present in intended use or foreseeable abnormal circumstances; point 3 keeps it mandatory but, where the state of the art does not allow the objective to be met, requires it to be pursued as far as possible."]}
```

## lk-4643e0f7-3729-460d-ae2a-71817fdfd129

- inputSha256: `96feab92e18e1a7807155c2789332e488772ebf3496da5323f53c97a6e9ec3b5`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-3d5eb110efd7488dd3ad4f43 (context), eu-machinery-regulation-2023-1230/p-099f6435f87df3156bc8e3cc (cited), eu-machinery-regulation-2023-1230/p-acca3c8ff7457f5ab7b6d0d9 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-4643e0f7-3729-460d-ae2a-71817fdfd129","kind":"obligation","title":"Machinery Regulation: technical documentation of risk assessment","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-099f6435f87df3156bc8e3cc","quote":"de documentatie over de risicobeoordeling waaruit de gevolgde procedure blijkt, met inbegrip van de volgende gegevens:"},{"id":"e2","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-099f6435f87df3156bc8e3cc","quote":"een lijst van de essentiële gezondheids- en veiligheidseisen die op de machine of het verwante product van toepassing zijn;"},{"id":"e3","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-099f6435f87df3156bc8e3cc","quote":"de beschrijving van de beschermende maatregelen die zijn uitgevoerd om aan alle toepasselijke gezondheids- en veiligheidseisen te voldoen en, in voorkomend geval, informatie over de restrisico’s in verband met de machine of het verwante product;"}],"actor":{"text":"Manufacturer of machinery or related products.","evidenceIds":["e1","e2","e3"]},"action":{"text":"Include in the technical documentation the risk assessment documentation showing the procedure followed, including a list of the essential health and safety requirements applicable to the machinery or related product and the description of the protective measures implemented to meet all applicable health and safety requirements and, where applicable, information on the residual risks associated with the machinery or related product.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Information on residual risks is required where applicable ('in voorkomend geval').","evidenceIds":["e3"]}],"limitations":["Unreviewed research from selected archived passages of P1-006; not exhaustive. Empty exceptions does not establish that none exist. Verify surrounding provisions, scope, role, applicable version and Belgian implementation before use.","Regulation (EU) 2023/1230 generally applies from 20 January 2027; exceptions, including crisis amendments and their effective dates, require separate verification. Do not equate manufacturer requirements with ordinary site employer duties.","LR5 improvement 2026-12-26: quotation e3 now covers the whole of Annex IV Part A point b)(ii), and the action includes its last element: where applicable, information on the residual risks associated with the machinery or related product."]}
```

## lk-690264a3-7840-4777-b819-64b99436f3ba

- inputSha256: `5aca0c8a4864de23ab11cecdcaaf8ac88005ab8219e5bd95439d915fbaff302c`
- dependencyDigests: `{"lk-9978f556-2a67-4145-a0fd-90cbede8b770": "a3c8aad462bce7b04d78a562c7cd4124fc83932c58a0abe52882eb388fc4ffda"}`
- passages: flemish-exceptional-transport-road-protection-decree-2013/p-4b7ccd9047bbfdf1e3801339 (context), flemish-exceptional-transport-road-protection-decree-2013/p-775a4cd0ff6f94c990c713ac (cited), flemish-exceptional-transport-road-protection-decree-2013/p-2afd9d2b6d7b2542e665657a (context), flemish-exceptional-transport-road-protection-decree-2013/p-22a16a19c987c1fa0c7b6c80 (context), flemish-exceptional-transport-road-protection-decree-2013/p-8f82ff2c749227bbb7adc4ae (cited), flemish-exceptional-transport-road-protection-decree-2013/p-933b2af28a0fcab663c712cb (context), flemish-exceptional-transport-road-protection-decree-2013/p-5a7eee1e83fc36bc7bc9a389 (context), flemish-exceptional-transport-road-protection-decree-2013/p-4c3203adb749151dfa997634 (cited), flemish-exceptional-transport-road-protection-decree-2013/p-2ddb2903bfaa5edeebd58c61 (cited), flemish-exceptional-transport-road-protection-decree-2013/p-1594777903c8c2345d90a2aa (context)

```json
{"schemaVersion":"1.2.0","id":"lk-690264a3-7840-4777-b819-64b99436f3ba","kind":"definition","title":"Flemish government decree of 20 December 2013 on protecting road infrastructure during exceptional transport, art. 2, §§ 1-2: four categories of exceptional vehicles; category 1 up to 19 m single vehicle, 27 m combination or articulated bus, 3.50 m wide with legal height and mass; categories 2, 3 and 4 when at least one length, width (4.25 m, 5.00 m), height (4.50 m, 4.80 m) or mass (90 t, 120 t) limit is exceeded; entry into force of the decree unknown (art. 14)","jurisdiction":"BE-VLG","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-775a4cd0ff6f94c990c713ac","quote":"20 DECEMBER 2013. - Besluit van de Vlaamse Regering betreffende de bescherming van de verkeersinfrastructuur in geval van uitzonderlijk vervoer"},{"id":"e2","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-775a4cd0ff6f94c990c713ac","quote":"tekstbijwerking tot 08-12-2020"},{"id":"e3","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-775a4cd0ff6f94c990c713ac","quote":"Inwerkingtreding : onbepaald"},{"id":"e4","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-8f82ff2c749227bbb7adc4ae","quote":"Dit besluit treedt in werking op dezelfde datum als het besluit van de Vlaamse Regering betreffende de handhaving inzake de bescherming van de verkeersinfrastructuur in geval van bijzonder wegtransport"},{"id":"e5","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-4c3203adb749151dfa997634","quote":"De uitzonderlijke voertuigen bestaan uit de volgende vier categorieën uitzonderlijke voertuigen"},{"id":"e6","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-4c3203adb749151dfa997634","quote":"a) de lengte van een enkelvoudig voertuig is kleiner dan of gelijk aan 19,00 meter;"},{"id":"e7","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-4c3203adb749151dfa997634","quote":"b) de lengte van een sleep [1 of een gelede bus]1 is kleiner dan of gelijk aan 27,00 meter;\nc) de breedte is kleiner dan of gelijk aan 3,50 meter;\nd) de hoogte en massa voldoen aan bepalingen van het koninklijk besluit van 1 december 1975 en het koninklijk besluit van 15 maart 1968;"},{"id":"e8","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-4c3203adb749151dfa997634","quote":"a) de lengte van een enkelvoudig voertuig is groter dan 19,00 meter en kleiner dan of gelijk aan 22,00 meter;\nb) de lengte van een sleep is groter dan 27,00 meter en kleiner dan of gelijk aan 30,00 meter;"},{"id":"e9","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-4c3203adb749151dfa997634","quote":"c) de breedte is groter dan 3,50 meter en kleiner dan of gelijk aan 4,25 meter;\nd) de hoogte overschrijdt de grenzen, vermeld in het koninklijk besluit van 1 december 1975 en het koninklijk besluit van 15 maart 1968, en is kleiner dan of gelijk aan 4,50 meter;\ne) de massa overschrijdt de grenzen, bepaald in het koninklijk besluit van 15 maart 1968, en is kleiner dan of gelijk aan 90,000 ton;"},{"id":"e10","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-4c3203adb749151dfa997634","quote":"a) de lengte van een enkelvoudig voertuig is groter dan 22,00 meter en kleiner dan of gelijk aan 28,00 meter;\nb) de lengte van een sleep is groter dan 30,00 meter en kleiner dan of gelijk aan 35,00 meter;\nc) de breedte is groter dan 4,25 meter en kleiner dan of gelijk aan 5,00 meter;\nd) de hoogte is groter dan 4,50 meter en kleiner dan of gelijk aan 4,80 meter;\ne) de massa is groter dan 90,000 ton en kleiner dan of gelijk aan 120,000 ton;"},{"id":"e11","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-4c3203adb749151dfa997634","quote":"a) de lengte van een enkelvoudig voertuig is groter dan 28,00 meter;"},{"id":"e12","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-2ddb2903bfaa5edeebd58c61","quote":"b) de lengte van een sleep is groter dan 35,00 meter;"},{"id":"e13","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-2ddb2903bfaa5edeebd58c61","quote":"c) de breedte is groter dan 5,00 meter;\nd) de hoogte is groter dan 4,80 meter;\ne) de massa is groter dan 120,000 ton."},{"id":"e14","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-2ddb2903bfaa5edeebd58c61","quote":"enkelvoudig voertuig : een motorvoertuig dat als enig voertuig deel uitmaakt van het transport;"},{"id":"e15","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-2ddb2903bfaa5edeebd58c61","quote":"sleep : elke groep van voertuigen die aan elkaar gekoppeld zijn om door dezelfde kracht te worden voortbewogen."},{"id":"e16","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-2ddb2903bfaa5edeebd58c61","quote":"Inwerkingtreding : 07-12-2018"}],"actor":{"text":"Users of exceptional vehicles on Flemish public roads, such as construction companies moving cranes, machines or prefab elements.","evidenceIds":["e5"]},"action":{"text":"Under this decree, place an exceptional vehicle in category 1, 2, 3 or 4 according to its length, width, height and mass.","evidenceIds":["e5","e6","e8","e10","e11"]},"conditions":[{"text":"Category 1 (all conditions): single vehicle up to 19 m, combination (or, since the 2018 amendment, articulated bus) up to 27 m, width up to 3.50 m, height and mass within the royal decrees of 1 December 1975 and 15 March 1968.","evidenceIds":["e6","e7"]},{"text":"Category 2 (at least one): single vehicle over 19 m up to 22 m, combination over 27 m up to 30 m, width over 3.50 m up to 4.25 m, height above the legal limits up to 4.50 m, mass above the limits of the royal decree of 15 March 1968 up to 90 t.","evidenceIds":["e8","e9"]},{"text":"Category 3 (at least one): single vehicle over 22 m up to 28 m, combination over 30 m up to 35 m, width over 4.25 m up to 5.00 m, height over 4.50 m up to 4.80 m, mass over 90 t up to 120 t.","evidenceIds":["e10"]},{"text":"Category 4 (at least one): single vehicle over 28 m, combination over 35 m, width over 5.00 m, height over 4.80 m or mass over 120 t.","evidenceIds":["e11","e12","e13"]},{"text":"In § 1, a single vehicle ('enkelvoudig voertuig') is a motor vehicle that is the only vehicle of the transport; a combination ('sleep') is any group of vehicles coupled together to be moved by the same power (art. 2, § 2).","evidenceIds":["e14","e15"]}],"timing":[{"text":"Entry into force UNKNOWN. Art. 14, first paragraph, makes the decree enter into force on the same date as the Flemish government decree on enforcement ('handhaving') of the protection of road infrastructure in special road transport, which is not archived; the archived Justel header gives entry into force as 'onbepaald' (text updated to 8 December 2020).","evidenceIds":["e1","e2","e3","e4"]},{"text":"The words 'of een gelede bus' in art. 2, § 1, 1°, b) were inserted by the Flemish government decree of 26 October 2018, in force 7 December 2018 according to the archive note; this does not settle the entry into force of the decree itself.","evidenceIds":["e7","e16"]}],"quantities":[{"text":"Lengths 19/22/28 m (single vehicle) and 27/30/35 m (combination); widths 3.50/4.25/5.00 m; heights 4.50/4.80 m; masses 90/120 t.","evidenceIds":["e6","e7","e8","e9","e10","e11","e12","e13"]}],"limitations":["Archived Justel consolidation of the Flemish government decree of 20 December 2013 (SHA-256 4817eaa3…), text updated to 8 December 2020. Art. 14 ties its entry into force to a Flemish enforcement decree on special road transport that is not archived, and the header gives entry into force as 'onbepaald'. Whether this provision applies today is UNKNOWN: it is stated as the text reads, not as current law. The Official Gazette publication and the Codex Vlaanderen version were not read.","The archived royal decree of 2 June 2010 on the road traffic of exceptional vehicles (in force 1 July 2010; its archive note records repeal for the Brussels-Capital Region only; text updated to 13 August 2024) has its own definition of an exceptional vehicle (art. 3) and its own four categories (art. 4), with Flemish Region variants of other articles. Which of the two instruments governs exceptional transport in the Flemish Region today is not established here.","The permit types linked to the categories (art. 5), the escort rules (arts. 6-7) and art. 2, § 3 (steered axles above 19 m and 27 m) are not part of this proposition. Flie does not decide the category of a transport; the permit authority does.","LR5 improvement 2026-12-26: split from lk-250abc55-c5fc-4c7d-897c-14d1e0e156ee; this record holds only the art. 2, §§ 1-2 classification, now with the § 2 definitions of single vehicle and combination. Entry into force is stated as unknown under art. 14. Quotations re-checked against the archived text.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-250abc55-c5fc-4c7d-897c-14d1e0e156ee","evidenceIds":["e5"],"note":"Atomic successor: art. 2, §§ 1-2 classification into four categories."},{"type":"DEPENDS_ON","target":"lk-9978f556-2a67-4145-a0fd-90cbede8b770","evidenceIds":["e5"],"note":"The categories divide the exceptional vehicles defined in art. 1, 2°."}]}
```

## lk-9978f556-2a67-4145-a0fd-90cbede8b770

- inputSha256: `a3c8aad462bce7b04d78a562c7cd4124fc83932c58a0abe52882eb388fc4ffda`
- dependencyDigests: `{}`
- passages: flemish-exceptional-transport-road-protection-decree-2013/p-4b7ccd9047bbfdf1e3801339 (context), flemish-exceptional-transport-road-protection-decree-2013/p-775a4cd0ff6f94c990c713ac (cited), flemish-exceptional-transport-road-protection-decree-2013/p-2afd9d2b6d7b2542e665657a (context), flemish-exceptional-transport-road-protection-decree-2013/p-22a16a19c987c1fa0c7b6c80 (context), flemish-exceptional-transport-road-protection-decree-2013/p-8f82ff2c749227bbb7adc4ae (cited), flemish-exceptional-transport-road-protection-decree-2013/p-933b2af28a0fcab663c712cb (context), flemish-exceptional-transport-road-protection-decree-2013/p-1c6865e04b44c6768b848751 (context), flemish-exceptional-transport-road-protection-decree-2013/p-5a7eee1e83fc36bc7bc9a389 (cited), flemish-exceptional-transport-road-protection-decree-2013/p-4c3203adb749151dfa997634 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9978f556-2a67-4145-a0fd-90cbede8b770","kind":"definition","title":"Flemish government decree of 20 December 2013 on protecting road infrastructure during exceptional transport, art. 1, 2°: an exceptional vehicle is a vehicle or combination whose dimensions, own mass, axle mass or laden mass exceed the maxima of the general traffic regulation and the technical regulation because of its construction or indivisible load; entry into force of the decree unknown (art. 14)","jurisdiction":"BE-VLG","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-775a4cd0ff6f94c990c713ac","quote":"20 DECEMBER 2013. - Besluit van de Vlaamse Regering betreffende de bescherming van de verkeersinfrastructuur in geval van uitzonderlijk vervoer"},{"id":"e2","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-775a4cd0ff6f94c990c713ac","quote":"tekstbijwerking tot 08-12-2020"},{"id":"e3","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-775a4cd0ff6f94c990c713ac","quote":"Inwerkingtreding : onbepaald"},{"id":"e4","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-8f82ff2c749227bbb7adc4ae","quote":"Dit besluit treedt in werking op dezelfde datum als het besluit van de Vlaamse Regering betreffende de handhaving inzake de bescherming van de verkeersinfrastructuur in geval van bijzonder wegtransport"},{"id":"e5","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-5a7eee1e83fc36bc7bc9a389","quote":"uitzonderlijk voertuig : een voertuig of een sleep waarvan de afmetingen, de eigenmassa, de massa onder de assen of de massa in beladen toestand, vanwege zijn constructie of zijn ondeelbare lading, de maxima, vermeld in het algemeen reglement op de politie van het wegverkeer en het technisch reglement, overschrijden;"},{"id":"e6","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-5a7eee1e83fc36bc7bc9a389","quote":"technisch reglement : het koninklijk besluit van 15 maart 1968"},{"id":"e7","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-5a7eee1e83fc36bc7bc9a389","quote":"algemeen reglement op de politie van het wegverkeer : het koninklijk besluit van 1 december 1975"}],"actor":{"text":"Users of vehicles or combinations on Flemish public roads, such as construction companies moving cranes, machines or prefab elements.","evidenceIds":["e5"]},"action":{"text":"Under this decree, treat as an exceptional vehicle ('uitzonderlijk voertuig') a vehicle or combination ('sleep') whose dimensions, own mass, mass under the axles or laden mass exceed the maxima of the general traffic regulation and the technical regulation because of its construction or its indivisible load.","evidenceIds":["e5"]},"conditions":[{"text":"The technical regulation is the royal decree of 15 March 1968; the general traffic regulation is the royal decree of 1 December 1975 (art. 1, 10° and 11°).","evidenceIds":["e6","e7"]}],"timing":[{"text":"Entry into force UNKNOWN. Art. 14, first paragraph, makes the decree enter into force on the same date as the Flemish government decree on enforcement ('handhaving') of the protection of road infrastructure in special road transport, which is not archived; the archived Justel header gives entry into force as 'onbepaald' (text updated to 8 December 2020).","evidenceIds":["e1","e2","e3","e4"]}],"limitations":["Archived Justel consolidation of the Flemish government decree of 20 December 2013 (SHA-256 4817eaa3…), text updated to 8 December 2020. Art. 14 ties its entry into force to a Flemish enforcement decree on special road transport that is not archived, and the header gives entry into force as 'onbepaald'. Whether this provision applies today is UNKNOWN: it is stated as the text reads, not as current law. The Official Gazette publication and the Codex Vlaanderen version were not read.","The archived royal decree of 2 June 2010 on the road traffic of exceptional vehicles (in force 1 July 2010; its archive note records repeal for the Brussels-Capital Region only; text updated to 13 August 2024) has its own definition of an exceptional vehicle (art. 3) and its own four categories (art. 4), with Flemish Region variants of other articles. Which of the two instruments governs exceptional transport in the Flemish Region today is not established here.","The maxima themselves are in the royal decrees of 1 December 1975 and 15 March 1968 and are not part of this proposition. Flie does not decide whether a load is exceptional; the permit authority does.","LR5 improvement 2026-12-26: split from lk-250abc55-c5fc-4c7d-897c-14d1e0e156ee; this record holds only the art. 1, 2° definition (with the art. 1, 10° and 11° references it uses). Entry into force is stated as unknown under art. 14. Quotations re-checked against the archived text.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-250abc55-c5fc-4c7d-897c-14d1e0e156ee","evidenceIds":["e5"],"note":"Atomic successor: art. 1, 2° definition of an exceptional vehicle."}]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-exceptional-transport-road-protection-decree-2013 p-4b7ccd9047bbfdf1e3801339 (context by lk-113d1a07-e366-466d-a3f0-47fb302d84c6, lk-250abc55-c5fc-4c7d-897c-14d1e0e156ee, lk-393e4caf-46b3-4240-a0de-7cb4a1c368d5, lk-690264a3-7840-4777-b819-64b99436f3ba, lk-9978f556-2a67-4145-a0fd-90cbede8b770)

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
Dossiernummer : 2013122040
Naar boven
Naar boven
```

### flemish-exceptional-transport-road-protection-decree-2013 p-775a4cd0ff6f94c990c713ac (cited by lk-113d1a07-e366-466d-a3f0-47fb302d84c6, lk-250abc55-c5fc-4c7d-897c-14d1e0e156ee, lk-393e4caf-46b3-4240-a0de-7cb4a1c368d5, lk-690264a3-7840-4777-b819-64b99436f3ba, lk-9978f556-2a67-4145-a0fd-90cbede8b770)

```text
Titel
2014200384
20 DECEMBER 2013. - Besluit van de Vlaamse Regering betreffende de bescherming van de verkeersinfrastructuur in geval van uitzonderlijk vervoer(NOTA : Raadpleging van vroegere versies vanaf 31-01-2014 en tekstbijwerking tot 08-12-2020)
Bron: Vlaamse Overheid
Publicatie: 31 januari 2014
Nummer: 2014200384
bladzijde: 8791
Dossiernummer: 2013-12-20/40
Inwerkingtreding : onbepaald
2 gearchiveerde versies
1 uitvoeringbesluit
```

### flemish-exceptional-transport-road-protection-decree-2013 p-2afd9d2b6d7b2542e665657a (context by lk-113d1a07-e366-466d-a3f0-47fb302d84c6, lk-250abc55-c5fc-4c7d-897c-14d1e0e156ee, lk-393e4caf-46b3-4240-a0de-7cb4a1c368d5, lk-690264a3-7840-4777-b819-64b99436f3ba, lk-9978f556-2a67-4145-a0fd-90cbede8b770)

```text
Inhoudstafel
HOOFDSTUK 1. - Definities en categorieën van uitzonderlijke voertuigen
```

### flemish-exceptional-transport-road-protection-decree-2013 p-22a16a19c987c1fa0c7b6c80 (context by lk-113d1a07-e366-466d-a3f0-47fb302d84c6, lk-393e4caf-46b3-4240-a0de-7cb4a1c368d5, lk-690264a3-7840-4777-b819-64b99436f3ba, lk-9978f556-2a67-4145-a0fd-90cbede8b770)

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

### flemish-exceptional-transport-road-protection-decree-2013 p-8f82ff2c749227bbb7adc4ae (cited by lk-113d1a07-e366-466d-a3f0-47fb302d84c6, lk-393e4caf-46b3-4240-a0de-7cb4a1c368d5, lk-690264a3-7840-4777-b819-64b99436f3ba, lk-9978f556-2a67-4145-a0fd-90cbede8b770)

```text
Art. 14.Dit besluit treedt in werking op dezelfde datum als het besluit van de Vlaamse Regering betreffende de handhaving inzake de bescherming van de verkeersinfrastructuur in geval van bijzonder wegtransport[1 ...]1.
[1 Artikel 11, vervangen bij het besluit van de Vlaamse Regering 30 oktober 2020 houdende de erkenningsvoorwaarden van begeleidingsondernemingen en van begeleiders van uitzonderlijk vervoer en houdende wijziging van het besluit van de Vlaamse Regering van 20 december 2013 betreffende de bescherming van de verkeersinfrastructuur in geval van uitzonderlijk vervoer, treedt in werking op 1 april 2022.]1
----------
(1)<BVR 2020-10-30/20, art. 42, 003; Inwerkingtreding : 01-04-2022>
```

### flemish-exceptional-transport-road-protection-decree-2013 p-933b2af28a0fcab663c712cb (context by lk-113d1a07-e366-466d-a3f0-47fb302d84c6, lk-393e4caf-46b3-4240-a0de-7cb4a1c368d5, lk-690264a3-7840-4777-b819-64b99436f3ba, lk-9978f556-2a67-4145-a0fd-90cbede8b770)

```text
Art. 15. De Vlaamse minister, bevoegd voor mobiliteit en openbare werken is belast met de uitvoering van dit besluit.
```

### flemish-exceptional-transport-road-protection-decree-2013 p-1c6865e04b44c6768b848751 (context by lk-113d1a07-e366-466d-a3f0-47fb302d84c6, lk-250abc55-c5fc-4c7d-897c-14d1e0e156ee, lk-393e4caf-46b3-4240-a0de-7cb4a1c368d5, lk-9978f556-2a67-4145-a0fd-90cbede8b770)

```text
Tekst
HOOFDSTUK 1. - Definities en categorieën van uitzonderlijke voertuigen
```

### flemish-exceptional-transport-road-protection-decree-2013 p-5a7eee1e83fc36bc7bc9a389 (cited by lk-113d1a07-e366-466d-a3f0-47fb302d84c6, lk-250abc55-c5fc-4c7d-897c-14d1e0e156ee, lk-393e4caf-46b3-4240-a0de-7cb4a1c368d5, lk-690264a3-7840-4777-b819-64b99436f3ba, lk-9978f556-2a67-4145-a0fd-90cbede8b770)

```text
Artikel 1. In dit besluit wordt verstaan onder :
1° minister : de Vlaamse minister, bevoegd voor de openbare werken;
2° uitzonderlijk voertuig : een voertuig of een sleep waarvan de afmetingen, de eigenmassa, de massa onder de assen of de massa in beladen toestand, vanwege zijn constructie of zijn ondeelbare lading, de maxima, vermeld in het algemeen reglement op de politie van het wegverkeer en het technisch reglement, overschrijden;
3° werkdag : elke dag van de week, zaterdagen, zondagen en officiële feestdagen uitgesloten;
4° begeleidingsvoertuig : het voertuig dat een uitzonderlijk voertuig begeleidt, met uitzondering van de voertuigen van politiediensten;
5° verkeerscoördinator : de begeleider die de leiding heeft over het uitzonderlijk vervoer;
6° begeleider : de bestuurder of passagier van een begeleidingsvoertuig;
7° konvooi : het geheel van het uitzonderlijk voertuig of, in de omstandigheden, vermeld in artikel 12, de uitzonderlijke voertuigen, en de begeleidings-, ondersteunings- of waarschuwingsvoertuigen;
8° landbouwvoertuig : elk voertuig of elke sleep van twee voertuigen als vermeld in artikel 1, § 2, punt 59 tot 61 en 76 van het koninklijk besluit van 15 maart 1968, die uitsluitend gebruikt worden in het kader van een landbouwactiviteit;
9° waarschuwingsvoertuig : elke personenauto, auto voor dubbelgebruik of lichte vrachtauto als vermeld in artikel 1 van het koninklijk besluit van 15 maart 1968, die een landbouwvoertuig als vermeld in artikel 12, signaleren;
10° technisch reglement : het koninklijk besluit van 15 maart 1968 houdende algemeen reglement op de technische eisen waaraan de auto's, hun aanhangwagens, hun onderdelen en hun veiligheidstoebehoren moeten voldoen en de aanpassingen ervan;
11° algemeen reglement op de politie van het wegverkeer : het koninklijk besluit van 1 december 1975 houdende algemeen reglement op de politie van het wegverkeer en van het gebruik van de openbare weg en de daaruit volgende toepassingsbesluiten.
```

### flemish-exceptional-transport-road-protection-decree-2013 p-4c3203adb749151dfa997634 (cited by lk-113d1a07-e366-466d-a3f0-47fb302d84c6, lk-250abc55-c5fc-4c7d-897c-14d1e0e156ee, lk-393e4caf-46b3-4240-a0de-7cb4a1c368d5, lk-690264a3-7840-4777-b819-64b99436f3ba, lk-9978f556-2a67-4145-a0fd-90cbede8b770)

```text
Art. 2.§ 1. De uitzonderlijke voertuigen bestaan uit de volgende vier categorieën uitzonderlijke voertuigen :
1° categorie 1, waarvan de voertuigen voldoen aan de volgende voorwaarden :
a) de lengte van een enkelvoudig voertuig is kleiner dan of gelijk aan 19,00 meter;
b) de lengte van een sleep [1 of een gelede bus]1 is kleiner dan of gelijk aan 27,00 meter;
c) de breedte is kleiner dan of gelijk aan 3,50 meter;
d) de hoogte en massa voldoen aan bepalingen van het koninklijk besluit van 1 december 1975 en het koninklijk besluit van 15 maart 1968;
2° categorie 2, waarvan de voertuigen voldoen aan minstens een van de volgende voorwaarden :
a) de lengte van een enkelvoudig voertuig is groter dan 19,00 meter en kleiner dan of gelijk aan 22,00 meter;
b) de lengte van een sleep is groter dan 27,00 meter en kleiner dan of gelijk aan 30,00 meter;
c) de breedte is groter dan 3,50 meter en kleiner dan of gelijk aan 4,25 meter;
d) de hoogte overschrijdt de grenzen, vermeld in het koninklijk besluit van 1 december 1975 en het koninklijk besluit van 15 maart 1968, en is kleiner dan of gelijk aan 4,50 meter;
e) de massa overschrijdt de grenzen, bepaald in het koninklijk besluit van 15 maart 1968, en is kleiner dan of gelijk aan 90,000 ton;
3° categorie 3, waarvan de voertuigen voldoen aan minstens een van de volgende voorwaarden :
a) de lengte van een enkelvoudig voertuig is groter dan 22,00 meter en kleiner dan of gelijk aan 28,00 meter;
b) de lengte van een sleep is groter dan 30,00 meter en kleiner dan of gelijk aan 35,00 meter;
c) de breedte is groter dan 4,25 meter en kleiner dan of gelijk aan 5,00 meter;
d) de hoogte is groter dan 4,50 meter en kleiner dan of gelijk aan 4,80 meter;
e) de massa is groter dan 90,000 ton en kleiner dan of gelijk aan 120,000 ton;
4° categorie 4, waarvan de voertuigen voldoen aan minstens een van de volgende voorwaarden :
a) de lengte van een enkelvoudig voertuig is groter dan 28,00 meter;
```

### flemish-exceptional-transport-road-protection-decree-2013 p-2ddb2903bfaa5edeebd58c61 (cited by lk-250abc55-c5fc-4c7d-897c-14d1e0e156ee, lk-690264a3-7840-4777-b819-64b99436f3ba)

```text
b) de lengte van een sleep is groter dan 35,00 meter;
c) de breedte is groter dan 5,00 meter;
d) de hoogte is groter dan 4,80 meter;
e) de massa is groter dan 120,000 ton.
§ 2. In paragraaf 1 wordt verstaan onder :
1° enkelvoudig voertuig : een motorvoertuig dat als enig voertuig deel uitmaakt van het transport;
2° sleep : elke groep van voertuigen die aan elkaar gekoppeld zijn om door dezelfde kracht te worden voortbewogen.
§ 3. Enkelvoudige voertuigen die een startklare lengte hebben die groter is dan 19,00 meter, zijn vooraan en achteraan uitgerust met minstens één gestuurde as.
Bij slepen met een startklare lengte groter dan 27,00 meter is het langste getrokken voertuig uitgerust met minimaal één gestuurde as.
----------
(1)<BVR 2018-10-26/06, art. 3, 002; Inwerkingtreding : 07-12-2018>
HOOFDSTUK 2. - De vergunningsprocedure, de retributie en de types van vergunningen
Afdeling 1. - De vergunningsprocedure
```

### flemish-exceptional-transport-road-protection-decree-2013 p-1594777903c8c2345d90a2aa (context by lk-250abc55-c5fc-4c7d-897c-14d1e0e156ee, lk-690264a3-7840-4777-b819-64b99436f3ba)

```text
Art. 3. § 1. Bij de vergunningsaanvraag worden de volgende documenten gevoegd :
1° een attest van borgstelling in de gevallen, bepaald door de minister;
2° een attest van technische afwijking, tenzij dat afgeleverd is door de overheid waarbij de aanvraag wordt ingediend.
De minister bepaalt de modaliteiten en de procedure voor de indiening van de vergunningsaanvraag en de nadere regels voor de borgstelling.
§ 2. De ontvangst van de vergunningsaanvraag wordt aan de aanvrager gemeld.
§ 3. Opdat de vraag ontvankelijk zou zijn, zijn de retributies die betrekking hebben op vroeger ingediende aanvragen, conform artikel 4 betaald.
§ 4. Als de aanvraag niet volledig is en bijkomende informatie vereist, wordt aan de aanvrager een opsomming gestuurd van de ontbrekende elementen binnen vijf werkdagen vanaf de datum van ontvangst van de aanvraag.
De aanvrager wordt op de hoogte gebracht van de datum van ontvangst van de ontbrekende elementen.
Als de ontvangen elementen nogmaals bijkomende informatie vereisen, wordt aan de aanvrager opnieuw een opsomming gestuurd van de ontbrekende elementen binnen drie werkdagen vanaf de datum, bepaald in het tweede lid.
De procedure herbegint conform het tweede en het derde lid totdat de aanvraag volledig is.
§ 5. Onder voorbehoud van paragraaf 4 wordt de aanvrager, binnen vijf werkdagen vanaf de datum van ontvangst van de aanvraag, ervan op de hoogte gebracht of een raadpleging vereist is om de vergunning af te leveren.
Binnen drie werkdagen vanaf de datum van ontvangst van de bijkomende informatie, verkregen conform paragraaf 4, wordt de aanvrager ervan op de hoogte gebracht of een raadpleging vereist is om de vergunning af te leveren.
§ 6. De vergunning of de weigering wordt aan de aanvrager genotificeerd binnen vijf werkdagen vanaf de datum van ontvangst van de aanvraag of binnen vijftien werkdagen vanaf die datum voor een aanvraag waarvoor een raadpleging vereist is.
Als er voor de aanvraag bijkomende informatie nodig was, wordt de vergunning of de weigering aan de aanvrager genotificeerd binnen vijf werkdagen vanaf de datum van ontvangst van de verkregen bijkomende informatie conform paragraaf 4, of binnen vijftien werkdagen vanaf die datum voor een aanvraag waarvoor een raadpleging vereist is.
§ 7. In paragraaf 5 en 6 wordt verstaan onder raadpleging : het verzoek om technische inlichtingen aan de beheerder die nodig zijn om een beslissing te nemen over de aflevering van de vergunning.
§ 8. De minister bepaalt de modaliteiten betreffende de vergunningsprocedure.
Afdeling 2. - De retributie
```

### eu-machinery-regulation-2023-1230 p-9e139bcc71681255357b6a11 (cited by lk-313791f8-55f8-4d16-b1a3-2c22894d4380, lk-341b9466-a601-443e-9f40-148c1c495a88)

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

### eu-machinery-regulation-2023-1230 p-408fbc5a955f22c12f08ff08 (cited by lk-313791f8-55f8-4d16-b1a3-2c22894d4380, lk-341b9466-a601-443e-9f40-148c1c495a88)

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

### eu-machinery-regulation-2023-1230 p-e0e7c4d43016511e1fcd5b60 (context by lk-313791f8-55f8-4d16-b1a3-2c22894d4380)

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

### eu-machinery-regulation-2023-1230 p-6d8be7600869dad41c8bf733 (context by lk-313791f8-55f8-4d16-b1a3-2c22894d4380, lk-33a45f7b-7694-4f4b-bc5a-ac9337cae63d, lk-341b9466-a601-443e-9f40-148c1c495a88, lk-37c57e63-615c-4ddf-b4f3-781cc1b4e973, lk-3a7289ac-2347-46b9-9b80-8d75c913b7d0, lk-3f9961ee-cf11-4cf3-8ef5-6d3c7c476efd)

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

### eu-machinery-regulation-2023-1230 p-881ea47ad6e5f0df438c12d7 (cited by lk-313791f8-55f8-4d16-b1a3-2c22894d4380, lk-33a45f7b-7694-4f4b-bc5a-ac9337cae63d, lk-341b9466-a601-443e-9f40-148c1c495a88, lk-37c57e63-615c-4ddf-b4f3-781cc1b4e973, lk-3a7289ac-2347-46b9-9b80-8d75c913b7d0, lk-3f9961ee-cf11-4cf3-8ef5-6d3c7c476efd)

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

### eu-machinery-regulation-2023-1230 p-d6a1a4ba6c326a940f10c3fb (context by lk-313791f8-55f8-4d16-b1a3-2c22894d4380, lk-33a45f7b-7694-4f4b-bc5a-ac9337cae63d, lk-341b9466-a601-443e-9f40-148c1c495a88, lk-37c57e63-615c-4ddf-b4f3-781cc1b4e973, lk-3a7289ac-2347-46b9-9b80-8d75c913b7d0, lk-3f9961ee-cf11-4cf3-8ef5-6d3c7c476efd)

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

### eu-machinery-regulation-2023-1230 p-92a77505c3bca1aef3ad2568 (context by lk-33a45f7b-7694-4f4b-bc5a-ac9337cae63d, lk-3a7289ac-2347-46b9-9b80-8d75c913b7d0)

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

### eu-machinery-regulation-2023-1230 p-946f9927cb84d95cde968eca (cited by lk-33a45f7b-7694-4f4b-bc5a-ac9337cae63d, lk-3a7289ac-2347-46b9-9b80-8d75c913b7d0)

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

### eu-machinery-regulation-2023-1230 p-35b3a89282b7c75593232f15 (context by lk-33a45f7b-7694-4f4b-bc5a-ac9337cae63d, lk-3a7289ac-2347-46b9-9b80-8d75c913b7d0)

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

### eu-machinery-regulation-2023-1230 p-39e0b7597e182e4ff0923847 (context by lk-341b9466-a601-443e-9f40-148c1c495a88)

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

### eu-machinery-regulation-2023-1230 p-eb6494963134e48457d868aa (context by lk-37c57e63-615c-4ddf-b4f3-781cc1b4e973)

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

### eu-machinery-regulation-2023-1230 p-49d3530850faec79943018a5 (cited by lk-37c57e63-615c-4ddf-b4f3-781cc1b4e973)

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

### eu-machinery-regulation-2023-1230 p-b3ad709470042de5f5b142d1 (context by lk-37c57e63-615c-4ddf-b4f3-781cc1b4e973)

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

### eu-machinery-regulation-2023-1230 p-f0dc3b14c6d2a25cd24c4bb3 (context by lk-37c57e63-615c-4ddf-b4f3-781cc1b4e973)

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

### eu-machinery-regulation-2023-1230 p-f37b26ad2cd5044b3162bb03 (cited by lk-37c57e63-615c-4ddf-b4f3-781cc1b4e973)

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

### eu-machinery-regulation-2023-1230 p-bca7cd1444230586cce761ad (context by lk-37c57e63-615c-4ddf-b4f3-781cc1b4e973)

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

### eu-machinery-regulation-2023-1230 p-0cda06421fee36a750866d1a (context by lk-3f9961ee-cf11-4cf3-8ef5-6d3c7c476efd)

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

### eu-machinery-regulation-2023-1230 p-2447fa01fa269b432e343afd (cited by lk-3f9961ee-cf11-4cf3-8ef5-6d3c7c476efd)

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

### eu-machinery-regulation-2023-1230 p-43e3ec30a5b3d1ae82176111 (context by lk-3f9961ee-cf11-4cf3-8ef5-6d3c7c476efd)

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

### eu-machinery-regulation-2023-1230 p-3d5eb110efd7488dd3ad4f43 (context by lk-4643e0f7-3729-460d-ae2a-71817fdfd129)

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

### eu-machinery-regulation-2023-1230 p-099f6435f87df3156bc8e3cc (cited by lk-4643e0f7-3729-460d-ae2a-71817fdfd129)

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

### eu-machinery-regulation-2023-1230 p-acca3c8ff7457f5ab7b6d0d9 (context by lk-4643e0f7-3729-460d-ae2a-71817fdfd129)

```text
e)
de referenties van de geharmoniseerde normen als bedoeld in artikel 20, lid 1, of de door de Commissie overeenkomstig artikel 20, lid 3, vastgestelde gemeenschappelijke technische specificaties die zijn toegepast bij het ontwerp en de vervaardiging van de machine of het verwante product. Bij gedeeltelijk toegepaste geharmoniseerde normen of gemeenschappelijke specificaties moet in de technische documentatie worden gespecificeerd welke delen zijn toegepast;
f)
wanneer geharmoniseerde normen of gemeenschappelijke specificaties niet of slechts gedeeltelijk zijn toegepast, een beschrijving van de andere technische specificaties die zijn toegepast om te voldoen aan alle toepasselijke essentiële gezondheids- en veiligheidseisen;
g)
rapporten en/of resultaten van de ontwerpberekeningen, tests, inspecties en onderzoeken die zijn uitgevoerd om de overeenstemming van de machine of het verwante product met de toepasselijke essentiële gezondheids- en veiligheidseisen te controleren;
h)
een beschrijving van de middelen die de fabrikant bij de productie van de machine of het verwante product heeft gebruikt om de overeenstemming van de machine of het verwante product met de ontwerpspecificaties te garanderen;
i)
een kopie van de in punt 1.7.4 van bijlage III vermelde gebruiksaanwijzing en gegevens;
j)
in voorkomend geval, de EU-inbouwverklaring betreffende niet voltooide machines als vastgesteld in bijlage V, deel B, en de montagehandleiding als beschreven in bijlage XI;
k)
in voorkomend geval, kopieën van de EU-conformiteitsverklaringen van de machines of verwante producten, alsmede van alle producten die vallen onder andere harmonisatiewetgeving van de Unie en die in de machine of het verwante product zijn verwerkt;
l)
in geval van in serie vervaardigde machines of verwante producten, de interne bepalingen die zullen worden toegepast ter waarborging dat de machine of het verwante product in overeenstemming met deze verordening blijft;
m)
de broncode of de programmeerlogica van de veiligheidssoftware om de overeenstemming van de machine of het verwante product met deze verordening aan te tonen, indien een bevoegde nationale autoriteit die nodig heeft om de overeenstemming met de essentiële gezondheids- en veiligheidseisen van bijlage III te controleren en zij daar een met redenen omkleed verzoek toe doet;
n)
voor met sensoren gevoede, op afstand aangedreven of autonome machines of verwante producten, indien de veiligheidsgerelateerde handelingen worden gestuurd door sensorgegevens, een beschrijving, in voorkomend geval, van de algemene kenmerken, mogelijkheden en beperkingen van het systeem, de gegevens en de ontwikkelings-, test- en valideringsprocessen die zijn gebruikt;
```

