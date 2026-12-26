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

## lk-101bf7a1-7f4c-4dcf-af55-4be6c7d32622

- inputSha256: `ff05fd77ed2276c2c71496237677fe411033a77a1c28634080b165fb88b3893e`
- dependencyDigests: `{"lk-85667c39-263f-4c3a-8b76-95a536bf82e6": "8cf5504beb24f28c92ec3931efcdfdabb61c23187ba4ccc0975f0fb5acf02437", "lk-b053b809-2a6f-4dcf-aa02-bd378d96d3c7": "eed9a159a4cfd4c71725d97951807edfb63cc197f2992d7a81df4d44337efea9"}`
- passages: eu-machinery-regulation-2023-1230/p-946f9927cb84d95cde968eca (cited), eu-machinery-regulation-2023-1230/p-35b3a89282b7c75593232f15 (cited), eu-machinery-regulation-2023-1230/p-fc0343e1d78d56eeb3976817 (context), eu-machinery-regulation-2023-1230/p-92a77505c3bca1aef3ad2568 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-101bf7a1-7f4c-4dcf-af55-4be6c7d32622","kind":"exception","title":"Regulation Annex III point 1.6.3: derogation letting certain circuits stay connected to their energy source","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-35b3a89282b7c75593232f15","quote":"In afwijking van het voorschrift dat in bovenstaande alinea’s is neergelegd, mogen bepaalde stroomkringen aangesloten blijven op hun energiebron, bijvoorbeeld om bepaalde onderdelen op hun plaats te houden, bepaalde informatie te behouden of inwendige gedeelten te verlichten. In dit geval moeten speciale maatregelen worden getroffen om de veiligheid van de bediener te waarborgen."},{"id":"e2","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-946f9927cb84d95cde968eca","quote":"Machines en verwante producten moeten voorzien zijn van inrichtingen waarmee de energietoevoer uit alle energiebronnen kan worden onderbroken."},{"id":"e3","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-35b3a89282b7c75593232f15","quote":"Nadat de energietoevoer is onderbroken, moet de in de stroomkringen van de machine of het verwante product resterende of opgeslagen energie kunnen worden afgevoerd zonder dat daarbij risico voor personen ontstaat."}],"actor":{"text":"Manufacturer of machinery or related product within the scope of the cited provision","evidenceIds":["e1"]},"action":{"text":"May keep certain circuits connected to their energy source, for example to hold certain parts in place, retain certain information or light internal parts, by way of derogation from the preceding paragraphs of Annex III point 1.6.3; special measures must then be taken to ensure the operator’s safety.","evidenceIds":["e1"]},"conditions":[{"text":"Special measures must be taken to ensure the operator’s safety.","evidenceIds":["e1"]},{"text":"The derogation covers the requirements in the preceding paragraphs of point 1.6.3: the devices to isolate the machinery or related product from all energy sources (with their locking and the plug alternative) and the safe dissipation of remaining or stored energy after isolation.","evidenceIds":["e1","e2","e3"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","General application of Regulation (EU) 2023/1230 is 20 January 2027, subject to exceptions and transitional provisions. Manufacturer duties are not automatically site employer duties. No executable rule.","LR5 improvement 2026-12-26: the derogation is stated for all preceding paragraphs of point 1.6.3, with exception links to the isolation and stored-energy records; the Regulation gives no further content for the special measures."],"relationships":[{"type":"EXCEPTION_TO","target":"lk-b053b809-2a6f-4dcf-aa02-bd378d96d3c7","evidenceIds":["e1","e2"],"note":"Derogation from the isolation requirement in the first paragraph of Annex III point 1.6.3."},{"type":"EXCEPTION_TO","target":"lk-85667c39-263f-4c3a-8b76-95a536bf82e6","evidenceIds":["e1","e3"],"note":"Derogation from the stored-energy dissipation requirement in the preceding paragraph of Annex III point 1.6.3."}]}
```

## lk-11630e36-bba3-4346-8dbc-c8a121a3b157

- inputSha256: `ff7ab9d2bfceb8ebc1ab01e00f20808fe55dec30d3916da70c94e46071d8f210`
- dependencyDigests: `{"lk-5176bc70-3b01-4696-9d8e-68c44f03f09b": "f23ff48afe8c3e07f1578280abfb0c62c8ef2e9d7d5d9c06aeb2848ff6642d29"}`
- passages: eu-machinery-regulation-2023-1230/p-e0e7c4d43016511e1fcd5b60 (context), eu-machinery-regulation-2023-1230/p-f1cf743e40b136bc2d0e9af5 (cited), eu-machinery-regulation-2023-1230/p-fc53959bd4cf97f1a57c02f1 (context), eu-machinery-regulation-2023-1230/p-a690196d8972b0405c74ec13 (context), eu-machinery-regulation-2023-1230/p-20dcd5e1902bd61cb845a859 (cited), eu-machinery-regulation-2023-1230/p-eb2dacab1225dd1cdf18d9f5 (context), eu-machinery-regulation-2023-1230/p-071c4f0f1431045f864da891 (context), eu-machinery-regulation-2023-1230/p-e0997c81a3bb7aaf14b72f41 (cited), eu-machinery-regulation-2023-1230/p-1647c3661d5181b098282cca (context)

```json
{"schemaVersion":"1.2.0","id":"lk-11630e36-bba3-4346-8dbc-c8a121a3b157","kind":"obligation","title":"Pre-start audible or visual warning when danger zone verification unavailable","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-f1cf743e40b136bc2d0e9af5","quote":"Wanneer geen van deze mogelijkheden kan worden toegepast, moet vóór het inschakelen van de machine of het verwante product een geluids- en/of lichtsignaal worden gegeven. Blootgestelde personen moeten voldoende tijd hebben om de gevarenzone te verlaten of het inschakelen van de machine te verhinderen."},{"id":"e2","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-f1cf743e40b136bc2d0e9af5","quote":"De bediener moet zich er vanaf iedere bedieningspost van kunnen vergewissen dat er zich geen personen in de gevarenzones bevinden of het bedieningssysteem moet zodanig zijn ontworpen en uitgevoerd dat het inschakelen van de machine wordt verhinderd zolang er zich iemand in de gevarenzone bevindt."},{"id":"e3","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-20dcd5e1902bd61cb845a859","quote":"De zesde alinea van punt 1.2.2, betreffende geluids- en/of lichtsignalen, is uitsluitend van toepassing als achteruit wordt gereden."},{"id":"e4","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-e0997c81a3bb7aaf14b72f41","quote":"Machines en verwante producten waaraan risico’s in verband met de mobiliteit verbonden zijn, moeten aan alle in dit hoofdstuk opgenomen essentiële veiligheids- en gezondheidseisen voldoen (zie Algemene beginselen, punt 4)."}],"actor":{"text":"Manufacturer of machinery or related product within the scope of the cited provision","evidenceIds":["e1"]},"action":{"text":"Provide an audible and/or visual warning before starting, allowing exposed people enough time to leave or prevent start.","evidenceIds":["e1"]},"conditions":[{"text":"Neither preceding possibility in Annex III point 1.2.2 can be applied: the operator cannot check from every control position that nobody is in the danger zones, and the control system cannot be designed to prevent starting while someone is in the danger zone.","evidenceIds":["e1","e2"]}],"exceptions":[{"text":"For machinery or related products presenting hazards due to their mobility (Annex III part 3), this sixth paragraph of point 1.2.2 on acoustic and/or visual signals applies only when reversing (point 3.3.1).","evidenceIds":["e3","e4"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","General application of Regulation (EU) 2023/1230 is 20 January 2027, subject to exceptions and transitional provisions. Manufacturer duties are not automatically site employer duties. No executable rule.","LR5 improvement 2026-12-26: the condition now names the two possibilities of the preceding paragraph of point 1.2.2, and the reversing-only rule of point 3.3.1 for machinery presenting hazards due to mobility is added."],"relationships":[{"type":"DEPENDS_ON","target":"lk-5176bc70-3b01-4696-9d8e-68c44f03f09b","evidenceIds":["e1","e2"],"note":"Applies only where neither possibility of the preceding paragraph of Annex III point 1.2.2 (check from every control position or start prevention) can be applied."}]}
```

## lk-15a0a9ba-0657-4722-9fb5-c508c01f9acd

- inputSha256: `c2ef5fc89f46cea0070d63a0669d72482829f5dd837b65aff58600f4f12933f7`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-1647c3661d5181b098282cca (context), eu-machinery-regulation-2023-1230/p-a690196d8972b0405c74ec13 (cited), eu-machinery-regulation-2023-1230/p-20dcd5e1902bd61cb845a859 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-15a0a9ba-0657-4722-9fb5-c508c01f9acd","kind":"obligation","title":"Autonomous mobile machinery remote supervision function","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a690196d8972b0405c74ec13","quote":"In voorkomend geval moeten autonome mobiele machines of verwante producten over een voor de autonome modus specifieke toezichtfunctie beschikken. Met deze functie moet de toezichthouder op afstand informatie van de machine kunnen ontvangen. De toezichtfunctie staat alleen handelingen toe om de machine op afstand te stoppen en in werking te stellen of om de machine of het verwante product naar een veilige positie te verplaatsen of in een veilige toestand te krijgen om andere risico’s te voorkomen. De functie moet zodanig zijn ontworpen en ontwikkeld dat deze handelingen alleen mogelijk zijn wanneer de toezichthouder direct of indirect het bewegings- en werkgebied van de machine kan zien en de beveiligingsinrichtingen in werking zijn."},{"id":"e2","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a690196d8972b0405c74ec13","quote":"De informatie die de toezichthouder van de machine ontvangt wanneer de toezichtfunctie actief is, moet de toezichthouder in staat stellen een volledig en juist beeld te krijgen van de werking, beweging en veilige positie van de machine in het verplaatsings- en werkgebied."},{"id":"e3","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a690196d8972b0405c74ec13","quote":"Deze informatie moet de toezichthouder waarschuwen voor onvoorziene of bestaande of dreigende gevaarlijke situaties die de interventie van de toezichthouder vereisen."},{"id":"e4","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a690196d8972b0405c74ec13","quote":"Indien de toezichtfunctie niet actief is, mag de machine niet kunnen functioneren."}],"actor":{"text":"Manufacturer of autonomous mobile machinery or related product","evidenceIds":["e1"]},"action":{"text":"Where applicable, provide a supervisory function specific to the autonomous mode that meets all of the following: (a) the supervisor can receive information from the machine remotely; (b) the function allows only actions to stop and start the machine remotely or to move it to a safe position or bring it into a safe state to prevent other risks; (c) those actions are possible only when the supervisor can see, directly or indirectly, the movement and working area of the machine and the protective devices are operational; (d) when the function is active, the information received gives the supervisor a complete and accurate picture of the machine’s operation, movement and safe position in its travel and working area; (e) that information warns the supervisor of unexpected, existing or imminent hazardous situations that require the supervisor’s intervention; (f) the machine cannot operate when the supervisory function is not active.","evidenceIds":["e1","e2","e3","e4"]},"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","General application of Regulation (EU) 2023/1230 is 20 January 2027, subject to exceptions and transitional provisions. Manufacturer duties are not automatically site employer duties. No executable rule.","LR5 improvement 2026-12-26: the action now states all four paragraphs of Annex III point 3.2.4, including the information and warning content and the bar on operation when the supervisory function is not active."]}
```

## lk-18ae5e93-3887-42d7-a356-7dfb2c2eb21b

- inputSha256: `6d2429616edeb2560365189b3c8594bd93231f9e070f77c75ec23ee9b5019f7b`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-68775b255ea1d217be81a82a (context), eu-machinery-regulation-2023-1230/p-a4104fadc3a499dfbb656716 (cited), eu-machinery-regulation-2023-1230/p-ba72fc77938e68cf91a9bcc3 (cited), eu-machinery-regulation-2023-1230/p-817127f1b6d13ffc79ccd89e (context)

```json
{"schemaVersion":"1.1.0","id":"lk-18ae5e93-3887-42d7-a356-7dfb2c2eb21b","kind":"obligation","title":"Machinery instructions and product model identification","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a4104fadc3a499dfbb656716","quote":"De fabrikanten zien erop toe dat machines of verwante producten vergezeld gaan van de gebruiksaanwijzing en informatie die zijn vermeld in bijlage III. De gebruiksaanwijzing mag worden verstrekt in digitaal formaat. De gebruiksaanwijzing en informatie geven een duidelijke beschrijving van het productmodel waarop zij betrekking hebben."},{"id":"e2","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a4104fadc3a499dfbb656716","quote":"Wanneer de gebruiksaanwijzing wordt verstrekt in digitaal formaat, doet de fabrikant het volgende:"},{"id":"e3","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-ba72fc77938e68cf91a9bcc3","quote":"op de machine of het verwante product of, wanneer dit niet mogelijk is, op de verpakking ervan of in een begeleidend document aangeven hoe de digitale gebruiksaanwijzing kan worden geraadpleegd;"},{"id":"e4","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-ba72fc77938e68cf91a9bcc3","quote":"de gebruiksaanwijzing ter beschikking stellen in een formaat dat de gebruiker in staat stelt de gebruiksaanwijzing af te drukken, te downloaden en op een elektronisch apparaat op te slaan zodat hij of zij deze te allen tijde kan raadplegen, met name bij een storing van de machine of het verwante product; dit vereiste geldt ook wanneer de gebruiksaanwijzing is geïntegreerd in de software van de machine of het verwante product;"},{"id":"e5","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-ba72fc77938e68cf91a9bcc3","quote":"de gebruiksaanwijzing online toegankelijk maken gedurende de verwachte levensduur van de machine of het verwante product en gedurende ten minste tien jaar nadat de machine of het verwante product in de handel is gebracht."},{"id":"e6","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-ba72fc77938e68cf91a9bcc3","quote":"Indien de gebruiker hier bij de aankoop om vraagt, verstrekt de fabrikant de gebruiksaanwijzing echter binnen een maand kosteloos op papier."},{"id":"e7","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-ba72fc77938e68cf91a9bcc3","quote":"In het geval van machines of verwante producten die bestemd zijn voor niet-professionele gebruikers of die onder redelijkerwijs voorzienbare omstandigheden door niet-professionele gebruikers kunnen worden gebruikt, ook al zijn zij niet voor hen bestemd, verstrekt de fabrikant op papier de veiligheidsinformatie die essentieel is om de machine of het verwante product in bedrijf te stellen en op een veilige manier te gebruiken."},{"id":"e8","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-ba72fc77938e68cf91a9bcc3","quote":"De gebruiksaanwijzing, de veiligheidsinformatie en de in bijlage III vervatte informatie worden opgesteld in een voor gebruikers gemakkelijk te begrijpen taal, zoals bepaald door de betrokken lidstaat, en zijn duidelijk, begrijpelijk en leesbaar."}],"actor":{"text":"Manufacturer of machinery or related products","evidenceIds":["e1"]},"action":{"text":"Supply the Annex III instructions and information with the product and clearly identify the product model they relate to; the instructions may be provided in digital format under the conditions of Article 10(7).","evidenceIds":["e1"]},"conditions":[{"text":"Where the instructions are provided in digital format, the manufacturer must: (a) indicate on the product or, where that is not possible, on its packaging or in an accompanying document how the digital instructions can be accessed; (b) make them available in a format that lets the user print, download and save them on an electronic device so they can be consulted at any time, in particular on a failure of the product, also where they are integrated in the product’s software; (c) make them accessible online for the expected lifetime of the product and for at least ten years after it was placed on the market.","evidenceIds":["e2","e3","e4","e5"]},{"text":"If the user asks for it at the time of purchase, the manufacturer must supply the instructions on paper free of charge within one month.","evidenceIds":["e6"]},{"text":"For products intended for, or under reasonably foreseeable conditions likely to be used by, non-professional users, the manufacturer must supply on paper the safety information essential to put the product into service and use it safely.","evidenceIds":["e7"]},{"text":"The instructions, the safety information and the Annex III information must be in a language easily understood by users, as determined by the Member State concerned, and be clear, understandable and legible.","evidenceIds":["e8"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","General application of Regulation (EU) 2023/1230 is 20 January 2027, subject to exceptions and transitional provisions. Manufacturer duties are not automatically site employer duties. No executable rule.","LR5 improvement 2026-12-26: the conditions of Article 10(7) for digital instructions, paper on request, paper safety information for non-professional users and language are stated with their quotations. The language set by Belgium is not recorded here."]}
```

## lk-2605bc8b-407a-40f7-85a1-e08a6b610b8d

- inputSha256: `16af9c31fff347a08d7ac923d5f048b33894a09699f0750592d370d9a498d658`
- dependencyDigests: `{}`
- passages: brussels-public-road-code-2024/p-fcdb5c755f3298d55eb53cbc (context), brussels-public-road-code-2024/p-498e0d7e8a7350900093648d (cited), brussels-public-road-code-2024/p-4a94efe2bb17a0b30d529401 (context), brussels-public-road-code-2024/p-13e7549d444d60ec1ff7f202 (context), brussels-public-road-code-2024/p-3c9f3730c4123846a82daf57 (cited), brussels-public-road-code-2024/p-13809dd6c3e77781282c85be (context), brussels-public-road-code-2024/p-f368821688ec54215b77d170 (context), brussels-public-road-code-2024/p-c6188d3a919beb78120e861f (cited), brussels-public-road-code-2024/p-7f28c5d71766005926f25b9c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2605bc8b-407a-40f7-85a1-e08a6b610b8d","kind":"prohibition","title":"Brussels Code of the public road arts. 6 and 21 (from 1 June 2027): road users must take all measures to avoid damaging the road, if necessary by reducing speed or load or following another route, and vehicles with metal tracks may not drive on the public road","jurisdiction":"BE-BRU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"brussels-public-road-code-2024","passageId":"p-498e0d7e8a7350900093648d","quote":"De weggebruiker moet alle maatregelen treffen waardoor beschadiging van de weg vermeden kan worden. Hiertoe moeten de bestuurders, hetzij hun snelheid matigen of de lading van hun voertuig verminderen, hetzij een andere weg volgen."},{"id":"e2","sourceId":"brussels-public-road-code-2024","passageId":"p-3c9f3730c4123846a82daf57","quote":"Voertuigen met metalen rupsbanden mogen niet op de openbare weg rijden. Deze bepalingen gelden niet voor de voertuigen van de krijgsmacht."},{"id":"e3","sourceId":"brussels-public-road-code-2024","passageId":"p-c6188d3a919beb78120e861f","quote":"Dit besluit treedt in werking op [1 1 juni 2027]1, met uitzondering van artikel 24, dat in werking treedt op de tiende dag na de bekendmaking van dit besluit in het Belgisch Staatsblad."}],"actor":{"text":"Road users and drivers on the Brussels public road, including drivers of tracked construction machinery.","evidenceIds":["e1","e2"]},"action":{"text":"Must avoid damaging the road (reduce speed or load, or take another route) and must not drive vehicles with metal tracks on the public road.","evidenceIds":["e1","e2"]},"exceptions":[{"text":"Military vehicles are excepted from the metal-track ban.","evidenceIds":["e2"]}],"timing":[{"text":"Applies from 1 June 2027 (art. 26).","evidenceIds":["e3"]}],"limitations":["Archived Justel consolidation of the Brussels government decree of 29 August 2024 on the Brussels Code of the public road, text updated to 29 June 2026 (SHA-256 064b1486…, source status FUTURE_EFFECTIVE). The Justel copy replaces accented characters with a placeholder character, which the quotations keep. Amendments after 29 June 2026 were not verified.","Under its art. 26 the decree enters into force on 1 June 2027 (art. 24 earlier); until then the corresponding rules of the royal decree of 1 December 1975 apply in Brussels (not verified here). It applies together with the federal Code of the public road (royal decree of 3 June 2024), whose definitions it adopts (art. 1).","Whether a tracked machine working within a fenced works zone on the public road under a works permit is 'driving on the public road' is not settled by this text; check the works permit and the road manager's conditions.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","LR5 improvement 2026-12-26: split by article into lk-9f70318f-8524-420c-a700-af037c945d54 (art. 6, duty to avoid damaging the road) and lk-e508f637-eb5c-4a37-adcb-7b783bea4b38 (art. 21, metal-track ban with the armed-forces exception), because the two articles have different actors, modality and exceptions; use the successors, not this text."],"lifecycle":{"state":"SPLIT","reason":"Compound record joining two independent rules of the Brussels Code of the public road: art. 6 (every road user's duty to avoid damaging the road) and art. 21 (ban on vehicles with metal tracks, with an armed-forces exception). Original meaning and history are kept.","successorIds":["lk-9f70318f-8524-420c-a700-af037c945d54","lk-e508f637-eb5c-4a37-adcb-7b783bea4b38"]}}
```

## lk-89db9ef0-f44c-46c7-b113-9d57d2f00aa9

- inputSha256: `f6ccd79bb4e34d52d269291a397b89191cb526d17882e36db38cfd1fa5fb2e61`
- dependencyDigests: `{}`
- passages: arei-amendment-royal-decree-2026-08-13/p-5a910d2167b313c5fa98e82c (context), arei-amendment-royal-decree-2026-08-13/p-3501155fd83e314914ec267d (cited), arei-amendment-royal-decree-2026-08-13/p-956619f0d723404d1dfd1ed6 (cited), arei-amendment-royal-decree-2026-08-13/p-8dee6a3e4ce57861467d5333 (context), arei-amendment-royal-decree-2026-08-13/p-6ab3e8689f5f84e8589f956d (context), arei-amendment-royal-decree-2026-08-13/p-ec8cfdaad3e8b248e36aab7f (cited), arei-amendment-royal-decree-2026-08-13/p-7447f0caf412680f47e28602 (context), electrical-installations-book-1-v07-2026/p-d3b099b675dac0b0abb0c1ba (cited), electrical-installations-book-1-v07-2026/p-48e6942bf0559854d641bdca (cited), electrical-installations-book-1-v07-2026/p-01b67a090109017078e29b25 (context), electrical-installations-book-1-v07-2026/p-cc04fab6cd945fc168064f77 (context), electrical-installations-book-1-v07-2026/p-3285f0194ebdba92e11c2fb6 (context), electrical-installations-book-1-v07-2026/p-37e1fc6b7ea2f85b64338d0f (cited), electrical-installations-book-1-v07-2026/p-c26c91e05af985ff3b9ac81e (context)

```json
{"schemaVersion":"1.1.0","id":"lk-89db9ef0-f44c-46c7-b113-9d57d2f00aa9","kind":"obligation","title":"AREI Book 1 subsection 6.5.7.2, point b.6 (from 1 November 2026): for a domestic low or very low voltage installation found conforming, the control visit report also states that the single-line diagram(s) and location plan(s) were endorsed again by the recognised body","jurisdiction":"BE","regulatoryIds":["REG-36746b90-b0ee-4a77-aa2a-efbe3ec886d7"],"evidence":[{"id":"e1","sourceId":"arei-amendment-royal-decree-2026-08-13","passageId":"p-3501155fd83e314914ec267d","quote":"Indien de installatie conform is, vermeldt het verslag van het controlebezoek bovendien dat het (de) eendraadsschema('s) en het (de) situatieplan(en) opnieuw geviseerd werden door het erkend organisme."},{"id":"e2","sourceId":"arei-amendment-royal-decree-2026-08-13","passageId":"p-956619f0d723404d1dfd1ed6","quote":"Dit besluit treedt in werking op de eerste dag van de tweede maand na die waarin het is bekendgemaakt in het Belgisch Staatsblad."},{"id":"e3","sourceId":"arei-amendment-royal-decree-2026-08-13","passageId":"p-ec8cfdaad3e8b248e36aab7f","quote":"Publicatie: 15 september 2026"},{"id":"e4","sourceId":"electrical-installations-book-1-v07-2026","passageId":"p-48e6942bf0559854d641bdca","quote":"Onderafdeling 6.5.7.2. Inhoud van het verslag van het controlebezoek voor huishoudelijke installaties"},{"id":"e5","sourceId":"electrical-installations-book-1-v07-2026","passageId":"p-d3b099b675dac0b0abb0c1ba","quote":"Na het controlebezoek moet een verslag opgesteld worden overeenkomstig hetzij onderafdeling 6.5.7.2. voor\nhuishoudelijke installaties hetzij onderafdeling 6.5.7.3. voor niet-huishoudelijke installaties."},{"id":"e6","sourceId":"electrical-installations-book-1-v07-2026","passageId":"p-37e1fc6b7ea2f85b64338d0f","quote":"Onderafdeling 6.5.7.3. Inhoud van het verslag van het controlebezoek voor niet-huishoudelijke installaties\nDe Ministers die respectievelijk Energie en het welzijn van de werknemers bij de uitvoering van hun werk onder\nhun bevoegdheid hebben, kunnen, ieder voor wat hem betreft, nadere regels vaststellen met betrekking tot de\nvorm en de inhoud van het verslag."}],"actor":{"text":"Recognised body (erkend organisme) drawing up the control visit report for a domestic low or very low voltage electrical installation.","evidenceIds":["e1","e4"]},"action":{"text":"State in the control visit report that the single-line diagram(s) and location plan(s) were endorsed again by the recognised body.","evidenceIds":["e1"]},"conditions":[{"text":"The installation is a domestic low or very low voltage installation: subsection 6.5.7.2 governs the content of the control visit report for domestic installations; for non-domestic installations subsection 6.5.7.3 applies, under which the ministers for Energy and for well-being at work may set further rules on the form and content of the report.","evidenceIds":["e4","e5","e6"]},{"text":"The installation is found conforming (amended second paragraph of point b.6).","evidenceIds":["e1"]}],"timing":[{"text":"Applies to the control visit report; amendment effective first day of second month after publication, implying 1 November 2026.","evidenceIds":["e1","e2","e3"]}],"limitations":["Research package rq-1238360db2061f1fd71666f843056d6e; archived Royal Decree of 13 August 2026, NUMAC 2026006432. Article 4 and archived publication metadata indicate 1 November 2026; the authentic Belgian Official Gazette copy is not archived. The archived FOD Economie coordinated Book 1 (version 07) carries the amended wording in point b.6 of 6.5.7.2 and its version table lists the decree as applying from 1 November 2026 (publisher note, not law); later changes and transition were not verified.","The Report to the King is interpretive context, not independently binding wording. No executable rule. Empty collections do not imply absence.","Scope and subsection headings are read in the FOD Economie coordinated Book 1 (version 07), not in an official consolidation. The other reporting requirements of subsection 6.5.7.2 are not stated here. Ministerial rules under 6.5.7.3 for non-domestic installations are not archived and are UNKNOWN. Does not itself prescribe the inspection interval.","LR5 improvement 2026-12-26: limited to domestic installations (subsection 6.5.7.2 heading and the 6.5.7.1 split between 6.5.7.2 and 6.5.7.3), quoted from the archived coordinated Book 1. Not yet independently reviewed."]}
```

## lk-9f70318f-8524-420c-a700-af037c945d54

- inputSha256: `ffe6456a774c797b962bf57720a198b560edd423b1c9894243aff88ac1cabc5c`
- dependencyDigests: `{}`
- passages: brussels-public-road-code-2024/p-fcdb5c755f3298d55eb53cbc (context), brussels-public-road-code-2024/p-498e0d7e8a7350900093648d (cited), brussels-public-road-code-2024/p-4a94efe2bb17a0b30d529401 (context), brussels-public-road-code-2024/p-f368821688ec54215b77d170 (context), brussels-public-road-code-2024/p-c6188d3a919beb78120e861f (cited), brussels-public-road-code-2024/p-7f28c5d71766005926f25b9c (context), brussels-public-road-code-2024/p-0aee095ebe4a522e8c562983 (context), brussels-public-road-code-2024/p-13e7549d444d60ec1ff7f202 (cited), brussels-public-road-code-2024/p-3c9f3730c4123846a82daf57 (context), brussels-public-road-code-2024/p-881605a4836e3740491f9d56 (cited), brussels-public-road-code-2024/p-1122bb64cf72ac3b180d5b3f (cited), brussels-public-road-code-2024/p-90037da0695f6ff19e5df130 (context), brussels-public-road-code-2024/p-947a13b5d7286a0687ef4925 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9f70318f-8524-420c-a700-af037c945d54","kind":"obligation","title":"Brussels Code of the public road art. 6 (from 1 June 2027): every road user must take all measures by which damage to the road can be avoided; to that end drivers must moderate their speed or reduce the load of their vehicle, or follow another road","jurisdiction":"BE-BRU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"brussels-public-road-code-2024","passageId":"p-498e0d7e8a7350900093648d","quote":"De weggebruiker moet alle maatregelen treffen waardoor beschadiging van de weg vermeden kan worden. Hiertoe moeten de bestuurders, hetzij hun snelheid matigen of de lading van hun voertuig verminderen, hetzij een andere weg volgen."},{"id":"e2","sourceId":"brussels-public-road-code-2024","passageId":"p-c6188d3a919beb78120e861f","quote":"Dit besluit treedt in werking op [1 1 juni 2027]1, met uitzondering van artikel 24, dat in werking treedt op de tiende dag na de bekendmaking van dit besluit in het Belgisch Staatsblad."},{"id":"e3","sourceId":"brussels-public-road-code-2024","passageId":"p-13e7549d444d60ec1ff7f202","quote":"Met uitzondering van artikel 4 en 5 is dit besluit niet van toepassing op prioritaire voertuigen die een prioritaire opdracht uitvoeren."},{"id":"e4","sourceId":"brussels-public-road-code-2024","passageId":"p-1122bb64cf72ac3b180d5b3f","quote":"Dit reglement geldt voor het verkeer op de openbare weg en het gebruik ervan.\nSpoorvoertuigen die van de openbare weg gebruik maken, vallen niet onder de toepassing van dit besluit."},{"id":"e5","sourceId":"brussels-public-road-code-2024","passageId":"p-881605a4836e3740491f9d56","quote":"§ 2. De definities uit artikel 2 van de federale Code van de openbare weg zijn van toepassing op dit besluit."}],"actor":{"text":"Every road user on the Brussels public road; the means named in the second sentence (speed, load, route) are addressed to drivers, including drivers of heavy construction vehicles and machinery.","evidenceIds":["e1","e5"]},"action":{"text":"Must take all measures by which damage to the road can be avoided. To that end drivers must either moderate their speed or reduce the load of their vehicle, or follow another road.","evidenceIds":["e1"]},"conditions":[{"text":"Applies to traffic on and use of the public road (art. 2).","evidenceIds":["e4"]}],"exceptions":[{"text":"Rail vehicles using the public road are outside the decree (art. 2).","evidenceIds":["e4"]},{"text":"Priority vehicles carrying out a priority mission are outside the decree except arts. 4 and 5, so also outside art. 6 (art. 20 § 3).","evidenceIds":["e3"]}],"timing":[{"text":"Applies from 1 June 2027 (art. 26).","evidenceIds":["e2"]}],"limitations":["Archived Justel consolidation of the Brussels government decree of 29 August 2024 on the Brussels Code of the public road, text updated to 29 June 2026 (SHA-256 064b1486…, source status FUTURE_EFFECTIVE). The Justel copy replaces accented characters with a placeholder character, which the quotations keep. Amendments after 29 June 2026 were not verified.","Under its art. 26 the decree enters into force on 1 June 2027 (art. 24 earlier); until then the corresponding rules of the royal decree of 1 December 1975 apply in Brussels (not verified here). It applies together with the federal Code of the public road (royal decree of 3 June 2024), whose art. 2 definitions it adopts (art. 1 § 2); those definitions (for example of road user, driver and priority vehicle) are not stated here.","Art. 2 limits the decree to traffic on and use of the public road and excludes rail vehicles using the public road. Art. 20 § 3 (inserted by the decree of 18 June 2026, Justel note: in force 9 July 2026, but the Code itself applies only from 1 June 2027) excludes priority vehicles carrying out a priority mission from the whole decree except arts. 4 and 5. Art. 20 § 2 (administration vehicles) does not name art. 6.","The text does not say which measure is required in a given case or set a load or speed figure; mass limits and exceptional transport are governed by other articles (for example arts. 16 to 19) and are not stated here.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist. Sanctions for breach are not stated here.","LR5 improvement 2026-12-26: split from lk-2605bc8b-407a-40f7-85a1-e08a6b610b8d; states art. 6 only (the metal-track ban of art. 21 is in lk-e508f637-eb5c-4a37-adcb-7b783bea4b38). The art. 2 scope and the art. 20 § 3 priority-vehicle exclusion were added from the archived text. Not yet independently reviewed."],"relationships":[{"type":"SPLIT_FROM","target":"lk-2605bc8b-407a-40f7-85a1-e08a6b610b8d","evidenceIds":["e1"],"note":"Atomic successor: art. 6 (duty to avoid damaging the road)."}]}
```

## lk-a62370e4-d3c4-482a-80c2-9dc1af0c6d85

- inputSha256: `18abcbda419a496bc27f4b708937ff314881ecbe0f6a085eafd07bdab75926a7`
- dependencyDigests: `{}`
- passages: arei-amendment-royal-decree-2026-08-13/p-d2b30ff0e4fbbcd29a229386 (context), arei-amendment-royal-decree-2026-08-13/p-5a910d2167b313c5fa98e82c (cited), arei-amendment-royal-decree-2026-08-13/p-3501155fd83e314914ec267d (context), arei-amendment-royal-decree-2026-08-13/p-956619f0d723404d1dfd1ed6 (cited), arei-amendment-royal-decree-2026-08-13/p-8dee6a3e4ce57861467d5333 (context), arei-amendment-royal-decree-2026-08-13/p-6ab3e8689f5f84e8589f956d (context), arei-amendment-royal-decree-2026-08-13/p-ec8cfdaad3e8b248e36aab7f (cited), arei-amendment-royal-decree-2026-08-13/p-7447f0caf412680f47e28602 (context), electrical-installations-book-1-v07-2026/p-4e6da689153a47b444bce521 (cited), electrical-installations-book-1-v07-2026/p-348be597606062dd821819dc (cited), electrical-installations-book-1-v07-2026/p-9420e11e9923489a2fe94737 (context), electrical-installations-book-1-v07-2026/p-e1d44f5b2d6926c1327c8f2a (context), electrical-installations-book-1-v07-2026/p-e98cfd09449485f6224d4dd7 (context), electrical-installations-book-1-v07-2026/p-c401ca455a5aeb77f903ac13 (cited), electrical-installations-book-1-v07-2026/p-9c0c09916c03c358777c4e58 (cited), electrical-installations-book-1-v07-2026/p-e0546d94848dba600c772397 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-a62370e4-d3c4-482a-80c2-9dc1af0c6d85","kind":"obligation","title":"AREI Book 1 subsection 6.4.6.4, point b.6 (from 1 November 2026): for a domestic low or very low voltage installation found conforming, the conformity inspection report before commissioning confirms that the agent-visitor signed the single-line diagram(s) and location plan(s) as seen and states the latest date for the control visit of Book 1 chapter 6.5","jurisdiction":"BE","regulatoryIds":["REG-36746b90-b0ee-4a77-aa2a-efbe3ec886d7"],"evidence":[{"id":"e1","sourceId":"arei-amendment-royal-decree-2026-08-13","passageId":"p-5a910d2167b313c5fa98e82c","quote":"Indien de installatie conform is, bevestigt het verslag van de gelijkvormigheidscontrole dat de agent-bezoeker het (de) eendraadsschema('s) en het (de) situatieplan(en) voor gezien heeft getekend."},{"id":"e2","sourceId":"arei-amendment-royal-decree-2026-08-13","passageId":"p-5a910d2167b313c5fa98e82c","quote":"Bovendien vermeldt hij de datum waarop het in hoofdstuk 6.5. van het Boek 1 voorziene controlebezoek uiterlijk moet plaatshebben."},{"id":"e3","sourceId":"arei-amendment-royal-decree-2026-08-13","passageId":"p-956619f0d723404d1dfd1ed6","quote":"Dit besluit treedt in werking op de eerste dag van de tweede maand na die waarin het is bekendgemaakt in het Belgisch Staatsblad."},{"id":"e4","sourceId":"arei-amendment-royal-decree-2026-08-13","passageId":"p-ec8cfdaad3e8b248e36aab7f","quote":"Publicatie: 15 september 2026"},{"id":"e5","sourceId":"electrical-installations-book-1-v07-2026","passageId":"p-348be597606062dd821819dc","quote":"Onderafdeling 6.4.6.4. Inhoud van het verslag van de gelijkvormigheidscontrole voor huishoudelijke instal-\nlaties"},{"id":"e6","sourceId":"electrical-installations-book-1-v07-2026","passageId":"p-4e6da689153a47b444bce521","quote":"Na de gelijkvormigheidscontrole moet een verslag opgesteld worden overeenkomstig hetzij onderafdeling\n6.4.6.4. voor huishoudelijke installaties hetzij onderafdeling 6.4.6.5. voor niet-huishoudelijke installaties."},{"id":"e7","sourceId":"electrical-installations-book-1-v07-2026","passageId":"p-c401ca455a5aeb77f903ac13","quote":"Onderafdeling 6.4.6.5. Inhoud van het verslag voor de gelijkvormigheidscontrole voor niet huishoudelijke\ninstallaties"},{"id":"e8","sourceId":"electrical-installations-book-1-v07-2026","passageId":"p-9c0c09916c03c358777c4e58","quote":"vorm en de inhoud van het verslag."}],"actor":{"text":"Inspection agent (agent-bezoeker) of the recognised body preparing the conformity inspection report before commissioning of a domestic low or very low voltage electrical installation.","evidenceIds":["e1","e2","e5"]},"action":{"text":"Record that the single-line diagram(s) and location plan(s) have been signed as seen; state the latest date of the control visit under Book 1 chapter 6.5.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The installation is a domestic low or very low voltage installation: subsection 6.4.6.4 governs the content of the conformity inspection report for domestic installations; for non-domestic installations subsection 6.4.6.5 applies, under which the ministers for Energy and for well-being at work may set further rules on the form and content of the report.","evidenceIds":["e5","e6","e7","e8"]},{"text":"The installation is declared conforming (replaced point b.6).","evidenceIds":["e1"]}],"timing":[{"text":"Report includes the latest control-visit date; amendment effective first day of second month after publication, implying 1 November 2026.","evidenceIds":["e2","e3","e4"]}],"limitations":["Research package rq-1238360db2061f1fd71666f843056d6e; archived Royal Decree of 13 August 2026, NUMAC 2026006432. Article 4 and archived publication metadata indicate 1 November 2026; the authentic Belgian Official Gazette copy is not archived. The archived FOD Economie coordinated Book 1 (version 07) carries the replaced point b.6 of 6.4.6.4 and its version table lists the decree as applying from 1 November 2026 (publisher note, not law); later changes and transition were not verified.","The Report to the King is interpretive context, not independently binding wording. No executable rule. Empty collections do not imply absence.","Scope and subsection headings are read in the FOD Economie coordinated Book 1 (version 07), not in an official consolidation. Ministerial rules under 6.4.6.5 for non-domestic installations are not archived and are UNKNOWN. Do not infer the inspection interval from this wording; chapter 6.5 determines it.","LR5 improvement 2026-12-26: limited to domestic installations (subsection 6.4.6.4 heading and the 6.4.6.1 split between 6.4.6.4 and 6.4.6.5), quoted from the archived coordinated Book 1. Not yet independently reviewed."]}
```

## lk-e508f637-eb5c-4a37-adcb-7b783bea4b38

- inputSha256: `beb7b8b8e358592498ffae01d2f9c88f1cc7bb8ef20f6c73e0ed0bca3928e68e`
- dependencyDigests: `{}`
- passages: brussels-public-road-code-2024/p-13e7549d444d60ec1ff7f202 (cited), brussels-public-road-code-2024/p-3c9f3730c4123846a82daf57 (cited), brussels-public-road-code-2024/p-13809dd6c3e77781282c85be (context), brussels-public-road-code-2024/p-f368821688ec54215b77d170 (context), brussels-public-road-code-2024/p-c6188d3a919beb78120e861f (cited), brussels-public-road-code-2024/p-7f28c5d71766005926f25b9c (context), brussels-public-road-code-2024/p-0aee095ebe4a522e8c562983 (context), brussels-public-road-code-2024/p-881605a4836e3740491f9d56 (context), brussels-public-road-code-2024/p-1122bb64cf72ac3b180d5b3f (cited), brussels-public-road-code-2024/p-90037da0695f6ff19e5df130 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e508f637-eb5c-4a37-adcb-7b783bea4b38","kind":"prohibition","title":"Brussels Code of the public road art. 21 (from 1 June 2027): vehicles with metal tracks may not drive on the public road; the ban does not apply to vehicles of the armed forces","jurisdiction":"BE-BRU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"brussels-public-road-code-2024","passageId":"p-3c9f3730c4123846a82daf57","quote":"Voertuigen met metalen rupsbanden mogen niet op de openbare weg rijden. Deze bepalingen gelden niet voor de voertuigen van de krijgsmacht."},{"id":"e2","sourceId":"brussels-public-road-code-2024","passageId":"p-c6188d3a919beb78120e861f","quote":"Dit besluit treedt in werking op [1 1 juni 2027]1, met uitzondering van artikel 24, dat in werking treedt op de tiende dag na de bekendmaking van dit besluit in het Belgisch Staatsblad."},{"id":"e3","sourceId":"brussels-public-road-code-2024","passageId":"p-13e7549d444d60ec1ff7f202","quote":"Met uitzondering van artikel 4 en 5 is dit besluit niet van toepassing op prioritaire voertuigen die een prioritaire opdracht uitvoeren."},{"id":"e4","sourceId":"brussels-public-road-code-2024","passageId":"p-1122bb64cf72ac3b180d5b3f","quote":"Dit reglement geldt voor het verkeer op de openbare weg en het gebruik ervan.\nSpoorvoertuigen die van de openbare weg gebruik maken, vallen niet onder de toepassing van dit besluit."}],"actor":{"text":"Drivers of vehicles with metal tracks on the Brussels public road, including tracked construction machinery.","evidenceIds":["e1"]},"action":{"text":"Vehicles with metal tracks may not drive on the public road.","evidenceIds":["e1"]},"conditions":[{"text":"Applies to traffic on and use of the public road (art. 2).","evidenceIds":["e4"]}],"exceptions":[{"text":"Vehicles of the armed forces are excepted (art. 21, second sentence).","evidenceIds":["e1"]},{"text":"Priority vehicles carrying out a priority mission are outside the decree except arts. 4 and 5, so also outside art. 21 (art. 20 § 3).","evidenceIds":["e3"]},{"text":"Rail vehicles using the public road are outside the decree (art. 2).","evidenceIds":["e4"]}],"timing":[{"text":"Applies from 1 June 2027 (art. 26).","evidenceIds":["e2"]}],"limitations":["Archived Justel consolidation of the Brussels government decree of 29 August 2024 on the Brussels Code of the public road, text updated to 29 June 2026 (SHA-256 064b1486…, source status FUTURE_EFFECTIVE). The Justel copy replaces accented characters with a placeholder character, which the quotations keep. Amendments after 29 June 2026 were not verified.","Under its art. 26 the decree enters into force on 1 June 2027 (art. 24 earlier); until then the corresponding rules of the royal decree of 1 December 1975 apply in Brussels (not verified here). It applies together with the federal Code of the public road (royal decree of 3 June 2024), whose art. 2 definitions it adopts (art. 1 § 2); those definitions (for example of road user, driver and priority vehicle) are not stated here.","Art. 2 limits the decree to traffic on and use of the public road and excludes rail vehicles using the public road. Art. 20 § 3 (inserted by the decree of 18 June 2026, Justel note: in force 9 July 2026, but the Code itself applies only from 1 June 2027) excludes priority vehicles carrying out a priority mission from the whole decree except arts. 4 and 5. Art. 20 § 2 (administration vehicles) does not name art. 21.","Whether a tracked machine working within a fenced works zone on the public road under a works permit is 'driving on the public road' is not settled by this text; check the works permit and the road manager's conditions.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist. Sanctions for breach are not stated here.","LR5 improvement 2026-12-26: split from lk-2605bc8b-407a-40f7-85a1-e08a6b610b8d; states art. 21 only (the art. 6 duty to avoid damaging the road is in lk-9f70318f-8524-420c-a700-af037c945d54). The art. 2 scope and the art. 20 § 3 priority-vehicle exclusion were added from the archived text. Not yet independently reviewed."],"relationships":[{"type":"SPLIT_FROM","target":"lk-2605bc8b-407a-40f7-85a1-e08a6b610b8d","evidenceIds":["e1"],"note":"Atomic successor: art. 21 (ban on vehicles with metal tracks, armed-forces exception)."}]}
```

## lk-f2c84468-7305-4db4-bc60-1390c9649a77

- inputSha256: `8cae9763a283cfb567c46904645fe60ac5a66edba7db4b8a90b969434c9e4766`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-9898ac6a79d5f076470ac7ac (context), eu-machinery-directive-2006-42/p-30cec0516e9f0e7000be71c8 (cited), eu-machinery-directive-2006-42/p-b22e0002183a0e61222d75ab (context), eu-machinery-regulation-2023-1230/p-58f086783b2cfe1429105f78 (context), eu-machinery-regulation-2023-1230/p-26ead602469a1923ba8f064a (cited), eu-machinery-regulation-2023-1230/p-bd60525390b43d8906f5cfe8 (cited), eu-machinery-regulation-2023-1230/p-ab77056e3d31317fb839b4f1 (context), eu-machinery-regulation-2023-1230/p-a06daab11490f2b92f419673 (cited), eu-machinery-regulation-2023-1230/p-675aef8eeba53e2d08597e00 (context), eu-machinery-regulation-2023-1230/p-db41a88cfdc049dcde96a703 (context), eu-machinery-regulation-2023-1230/p-134b4650c569fd5d76d35979 (cited), eu-machinery-regulation-2023-1230/p-909fa74a6da28427fa26b1fa (context), eu-machinery-regulation-2023-1230/p-49d3530850faec79943018a5 (context), eu-machinery-regulation-2023-1230/p-b3ad709470042de5f5b142d1 (cited), eu-machinery-regulation-2023-1230/p-3e3e9852e8b16d78265f85ec (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f2c84468-7305-4db4-bc60-1390c9649a77","kind":"obligation","title":"Directive: lifting load retention after power loss (applies until 19 January 2027)","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-30cec0516e9f0e7000be71c8","quote":"De machine moet zo zijn ontworpen en gebouwd dat de lasten niet op gevaarlijke wijze uit hun baan of onverwachts in een vrije val kunnen geraken wanneer de krachtbron geheel of gedeeltelijk uitvalt of zelfs wanneer de bediener ophoudt de machine te bedienen."},{"id":"e2","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-26ead602469a1923ba8f064a","quote":"Richtlijn 2006/42/EG wordt met ingang van ►C1 20 januari 2027 ◄ ingetrokken."},{"id":"e3","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a06daab11490f2b92f419673","quote":"Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ ."},{"id":"e4","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-bd60525390b43d8906f5cfe8","quote":"De lidstaten belemmeren niet dat producten die vóór ►C1 20 januari 2027 ◄ overeenkomstig Richtlijn 2006/42/EG in de handel zijn gebracht, op de markt worden aangeboden."},{"id":"e5","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-134b4650c569fd5d76d35979","quote":"Rectificatie, PB L 169, 4.7.2023, blz. 35 ((EU) 2023/1230)"},{"id":"e6","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-b3ad709470042de5f5b142d1","quote":"Machines en verwante producten moeten zo zijn ontworpen en gebouwd dat de lasten niet op gevaarlijke wijze uit hun baan of onverwachts in een vrije val kunnen geraken, zelfs niet wanneer de krachtbron geheel of gedeeltelijk uitvalt of wanneer de bediener ophoudt de machine te bedienen."}],"actor":{"text":"Manufacturer or authorised representative within the scope of the cited machinery directive provision","evidenceIds":["e1"]},"action":{"text":"Design machinery so loads cannot dangerously leave their path or unexpectedly free-fall during total or partial power failure or when operator ceases operating it.","evidenceIds":["e1"]},"timing":[{"text":"The Directive applies up to and including 19 January 2027. Regulation (EU) 2023/1230 repeals it with effect from 20 January 2027 (Article 51(2)) and applies in general from that day; some of its articles apply on other dates (Article 54).","evidenceIds":["e2","e3"]},{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e4"]},{"text":"From 20 January 2027 the corresponding requirement is point 4.1.2.6(c) of Annex III to Regulation (EU) 2023/1230, with the same content for machinery and related products (recorded in lk-a5dd84a4-3788-46a1-8884-2e770553c1d9).","evidenceIds":["e6"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","Directive 2006/42/EC is addressed to the Member States; the Belgian transposition is not archived and was not read, so the Belgian rule itself is UNKNOWN. Manufacturer design and documentation duties are not automatically site employer duties. No executable rule.","LR5 improvement 2026-12-26: the end of application of the Directive (Regulation (EU) 2023/1230 Articles 51(2) and 54), the Article 52(1) transition and the corresponding Regulation point are stated. The successor point rests on a comparison of the two archived texts, which use the same point number."],"legalValidity":{"applicationUntil":{"status":"KNOWN","value":"2027-01-20","evidenceIds":["e2","e3","e5"],"note":"Exclusive: the last day is 19 January 2027. The date is the corrected one: the archived consolidation marks it C1, for the corrigendum in OJ L 169 of 4 July 2023, p. 35."},"verifiedOn":"2026-12-26"}}
```

## lk-f2dd1634-c6f5-4db4-b0f2-4d172df1b62e

- inputSha256: `3e254ad3e4b59c671df2c14437d9854ab0ba22a2fc8c35eb3510da573f697507`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-f035a7b7ccec3d744a6c5cea (context), eu-machinery-directive-2006-42/p-78ba41d93c7fd1f22faeee60 (cited), eu-machinery-directive-2006-42/p-851996009f9512abcb30cabd (context), eu-machinery-regulation-2023-1230/p-58f086783b2cfe1429105f78 (context), eu-machinery-regulation-2023-1230/p-26ead602469a1923ba8f064a (cited), eu-machinery-regulation-2023-1230/p-bd60525390b43d8906f5cfe8 (cited), eu-machinery-regulation-2023-1230/p-ab77056e3d31317fb839b4f1 (context), eu-machinery-regulation-2023-1230/p-a06daab11490f2b92f419673 (cited), eu-machinery-regulation-2023-1230/p-675aef8eeba53e2d08597e00 (context), eu-machinery-regulation-2023-1230/p-db41a88cfdc049dcde96a703 (context), eu-machinery-regulation-2023-1230/p-134b4650c569fd5d76d35979 (cited), eu-machinery-regulation-2023-1230/p-909fa74a6da28427fa26b1fa (context), eu-machinery-regulation-2023-1230/p-43e020f01514d9e143ea46b9 (context), eu-machinery-regulation-2023-1230/p-b764e56f1e9ffee04e66bd25 (cited), eu-machinery-regulation-2023-1230/p-66e9b21b2aecce1ee3e7ffb4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f2dd1634-c6f5-4db4-b0f2-4d172df1b62e","kind":"obligation","title":"Directive: lifting instructions for insufficient direct visibility (applies until 19 January 2027)","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-78ba41d93c7fd1f22faeee60","quote":"de werkwijze die moet worden gevolgd indien het rechtstreekse zicht dat de bediener op de last heeft, niet toereikend is;"},{"id":"e2","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-26ead602469a1923ba8f064a","quote":"Richtlijn 2006/42/EG wordt met ingang van ►C1 20 januari 2027 ◄ ingetrokken."},{"id":"e3","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a06daab11490f2b92f419673","quote":"Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ ."},{"id":"e4","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-bd60525390b43d8906f5cfe8","quote":"De lidstaten belemmeren niet dat producten die vóór ►C1 20 januari 2027 ◄ overeenkomstig Richtlijn 2006/42/EG in de handel zijn gebracht, op de markt worden aangeboden."},{"id":"e5","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-134b4650c569fd5d76d35979","quote":"Rectificatie, PB L 169, 4.7.2023, blz. 35 ((EU) 2023/1230)"},{"id":"e6","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-b764e56f1e9ffee04e66bd25","quote":"de werkwijze die moet worden gevolgd, met name indien het rechtstreekse zicht dat de bediener op de last heeft, niet toereikend is;"}],"actor":{"text":"Manufacturer preparing lifting machinery instructions","evidenceIds":["e1"]},"action":{"text":"Describe the procedure to follow when the operator's direct view of the load is insufficient.","evidenceIds":["e1"]},"timing":[{"text":"The Directive applies up to and including 19 January 2027. Regulation (EU) 2023/1230 repeals it with effect from 20 January 2027 (Article 51(2)) and applies in general from that day; some of its articles apply on other dates (Article 54).","evidenceIds":["e2","e3"]},{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e4"]},{"text":"From 20 January 2027 the corresponding requirement is point 4.4.2(c) of Annex III to Regulation (EU) 2023/1230: the instructions must give the operating method to be followed, in particular where the operator’s direct view of the load is insufficient.","evidenceIds":["e6"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","Manufacturer product obligation. Directive 2006/42/EC is addressed to the Member States; the Belgian transposition is not archived and was not read, so the Belgian rule itself is UNKNOWN. No executable rule.","LR5 improvement 2026-12-26: the end of application of the Directive (Regulation (EU) 2023/1230 Articles 51(2) and 54), the Article 52(1) transition and the corresponding Regulation point are stated. The successor point rests on a comparison of the two archived texts, which use the same point number."],"legalValidity":{"applicationUntil":{"status":"KNOWN","value":"2027-01-20","evidenceIds":["e2","e3","e5"],"note":"Exclusive: the last day is 19 January 2027. The date is the corrected one: the archived consolidation marks it C1, for the corrigendum in OJ L 169 of 4 July 2023, p. 35."},"verifiedOn":"2026-12-26"}}
```

## lk-f80cc073-a4e8-47f3-97b6-46ce22adef6a

- inputSha256: `b52af861399ee346e50c53921fef87c61ab7ee696ace84244a6d5bd58f848095`
- dependencyDigests: `{}`
- passages: arei-amendment-royal-decree-2026-07-20/p-3bcf1609e0e3e078d498675c (context), arei-amendment-royal-decree-2026-07-20/p-22a5f98a03a3ce1da345486c (cited), arei-amendment-royal-decree-2026-07-20/p-41f5adf44e85955ebb5413f0 (context), arei-amendment-royal-decree-2026-07-20/p-bfaeccb55f4277291b4fa4c8 (context), arei-amendment-royal-decree-2026-07-20/p-b0944917b2c6e77705a46f36 (cited), arei-amendment-royal-decree-2026-07-20/p-b7b96ab846f77480066c904d (context), arei-amendment-royal-decree-2026-07-20-gazette/p-d98e891945eb14fc361af3fe (cited), arei-amendment-royal-decree-2026-07-20-gazette/p-226a1e217a2fe787e9ba62ff (context), arei-amendment-royal-decree-2026-07-20-gazette/p-81c620739cdf0c2d839fe3e1 (context), arei-amendment-royal-decree-2026-07-20-gazette/p-167b966a860b20681e9a22bf (cited), arei-amendment-royal-decree-2026-07-20-gazette/p-28a2d0a14cf2585a762150c4 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-f80cc073-a4e8-47f3-97b6-46ce22adef6a","kind":"deadline","title":"Royal decree of 20 July 2026 amending AREI Book 3 chapter 7.1 (NUMAC 2026005788): enters into force on 1 October 2026, the first day of the second month after its publication in the Belgian Official Gazette of 10 August 2026 (art. 36)","jurisdiction":"BE","regulatoryIds":["REG-36746b90-b0ee-4a77-aa2a-efbe3ec886d7"],"evidence":[{"id":"e1","sourceId":"arei-amendment-royal-decree-2026-07-20","passageId":"p-22a5f98a03a3ce1da345486c","quote":"Dit besluit treedt in werking op de eerste dag van de tweede maand na die waarin het is bekendgemaakt in het Belgisch Staatsblad."},{"id":"e2","sourceId":"arei-amendment-royal-decree-2026-07-20","passageId":"p-b0944917b2c6e77705a46f36","quote":"Publicatie: 10 augustus 2026"},{"id":"e3","sourceId":"arei-amendment-royal-decree-2026-07-20","passageId":"p-b0944917b2c6e77705a46f36","quote":"Inwerkingtreding : 10 augustus 2026"},{"id":"e4","sourceId":"arei-amendment-royal-decree-2026-07-20-gazette","passageId":"p-d98e891945eb14fc361af3fe","quote":"BELGISCH STAATSBLAD — 10.08.2026 — MONITEUR BELGE 42221"},{"id":"e5","sourceId":"arei-amendment-royal-decree-2026-07-20-gazette","passageId":"p-167b966a860b20681e9a22bf","quote":"Art. 36. Dit besluit treedt in werking op de eerste dag van de tweede"}],"actor":{"text":"Royal decree of 20 July 2026 amending parts of chapter 7.1 of AREI Book 3 (installations for the transmission and distribution of electrical energy), NUMAC 2026005788.","evidenceIds":["e1","e2"]},"action":{"text":"Enters into force on the first day of the second month after the month in which it is published in the Belgian Official Gazette (art. 36).","evidenceIds":["e1","e5"]},"timing":[{"text":"Published in the Belgian Official Gazette of 10 August 2026, so in force from 1 October 2026.","evidenceIds":["e1","e2","e4","e5"]},{"text":"The Justel header field 'Inwerkingtreding : 10 augustus 2026' repeats the publication date; it is database metadata and does not displace art. 36.","evidenceIds":["e3","e1"]}],"limitations":["Research package rq-edaf4f19e610056a7f5a14b304891048; Royal Decree of 20 July 2026, NUMAC 2026005788. Book 3 chapter 7.1 concerns electricity transmission and distribution installations; not general building wiring.","The publication date rests on the archived Justel record and on an archived excerpt of the Gazette issue (PDF pages 13 to 26 of a copy hosted by a third party, registry status SECONDARY_SOURCE), whose page header reads 10.08.2026 and whose art. 36 matches the Justel text in Dutch and French. No other commencement or transitional provision was found in the archived Justel text of arts. 1 to 37. Corrigenda and later amendments are not archived and were not verified.","No executable rule. Empty collections do not imply absence.","LR5 improvement 2026-12-26: restated as the commencement rule of art. 36 with the Gazette publication of 10 August 2026 (1 October 2026); the Justel 'Inwerkingtreding' field is recorded as metadata only. Not yet independently reviewed."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### eu-machinery-regulation-2023-1230 p-946f9927cb84d95cde968eca (cited by lk-101bf7a1-7f4c-4dcf-af55-4be6c7d32622)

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

### eu-machinery-regulation-2023-1230 p-35b3a89282b7c75593232f15 (cited by lk-101bf7a1-7f4c-4dcf-af55-4be6c7d32622)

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

### eu-machinery-regulation-2023-1230 p-fc0343e1d78d56eeb3976817 (context by lk-101bf7a1-7f4c-4dcf-af55-4be6c7d32622)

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

### eu-machinery-regulation-2023-1230 p-92a77505c3bca1aef3ad2568 (context by lk-101bf7a1-7f4c-4dcf-af55-4be6c7d32622)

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

### eu-machinery-regulation-2023-1230 p-e0e7c4d43016511e1fcd5b60 (context by lk-11630e36-bba3-4346-8dbc-c8a121a3b157)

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

### eu-machinery-regulation-2023-1230 p-f1cf743e40b136bc2d0e9af5 (cited by lk-11630e36-bba3-4346-8dbc-c8a121a3b157)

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

### eu-machinery-regulation-2023-1230 p-fc53959bd4cf97f1a57c02f1 (context by lk-11630e36-bba3-4346-8dbc-c8a121a3b157)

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

### eu-machinery-regulation-2023-1230 p-a690196d8972b0405c74ec13 (cited by lk-11630e36-bba3-4346-8dbc-c8a121a3b157, lk-15a0a9ba-0657-4722-9fb5-c508c01f9acd)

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

### eu-machinery-regulation-2023-1230 p-20dcd5e1902bd61cb845a859 (cited by lk-11630e36-bba3-4346-8dbc-c8a121a3b157, lk-15a0a9ba-0657-4722-9fb5-c508c01f9acd)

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

### eu-machinery-regulation-2023-1230 p-eb2dacab1225dd1cdf18d9f5 (context by lk-11630e36-bba3-4346-8dbc-c8a121a3b157)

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

### eu-machinery-regulation-2023-1230 p-071c4f0f1431045f864da891 (context by lk-11630e36-bba3-4346-8dbc-c8a121a3b157)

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

### eu-machinery-regulation-2023-1230 p-e0997c81a3bb7aaf14b72f41 (cited by lk-11630e36-bba3-4346-8dbc-c8a121a3b157)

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

### eu-machinery-regulation-2023-1230 p-1647c3661d5181b098282cca (context by lk-11630e36-bba3-4346-8dbc-c8a121a3b157, lk-15a0a9ba-0657-4722-9fb5-c508c01f9acd)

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

### eu-machinery-regulation-2023-1230 p-68775b255ea1d217be81a82a (context by lk-18ae5e93-3887-42d7-a356-7dfb2c2eb21b)

```text
Artikel 9
Specifieke harmonisatiewetgeving van de Unie
Indien voor bepaalde producten die binnen het toepassingsgebied van deze verordening vallen, de risico’s die met de essentiële gezondheids- en veiligheidseisen van bijlage III worden aangepakt volledig of gedeeltelijk vallen onder harmonisatiewetgeving van de Unie die specifieker is dan deze verordening, is deze verordening niet van toepassing op dat product voor zover dergelijke risico’s onder die specifieke Uniewetgeving vallen.
HOOFDSTUK II
VERPLICHTINGEN VAN MARKTDEELNEMERS
```

### eu-machinery-regulation-2023-1230 p-a4104fadc3a499dfbb656716 (cited by lk-18ae5e93-3887-42d7-a356-7dfb2c2eb21b)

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

### eu-machinery-regulation-2023-1230 p-ba72fc77938e68cf91a9bcc3 (cited by lk-18ae5e93-3887-42d7-a356-7dfb2c2eb21b)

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

### eu-machinery-regulation-2023-1230 p-817127f1b6d13ffc79ccd89e (context by lk-18ae5e93-3887-42d7-a356-7dfb2c2eb21b)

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

### brussels-public-road-code-2024 p-fcdb5c755f3298d55eb53cbc (context by lk-2605bc8b-407a-40f7-85a1-e08a6b610b8d, lk-9f70318f-8524-420c-a700-af037c945d54)

```text
Art. 5. § 1. De weggebruikers moeten onmiddellijk gevolg geven aan de aanwijzingen van de signaalgevers.
§ 2. De signaalgevers mogen aanwijzingen geven aan de weggebruikers om de veiligheid te verzekeren:
1° van het personeel van de werken op de openbare weg door de werfopzichters;
2° van uitzonderlijke voertuigen, door de begeleiders en de verkeerscoördinators.
§ 3. Met het oog op het verzekeren van een vlotte doorstroming en veilig verkeer mogen de signaalgevers de volgende aanwijzingen geven:
1° het verkeer stilleggen;
2° het verkeer omleiden via een andere reisweg.
§ 4. De signaalgevers moeten:
1° een retro-reflecterende veiligheidsvest dragen met de vermelding "signaalgever" of "signaleur" op de voorkant en de achterkant en uitgerust zijn met een schijf waarop het verkeersbord C3 afgebeeld is of met het in artikel 4, § 2, 3° van de Federale Code van de openbare weg bedoelde rood licht;
2° voor de werfopzichter, minstens 18 jaar oud zijn.
§ 5. Zij mogen op plaatsen waar het verkeer geregeld wordt door verkeerslichten, op autowegen en op autosnelwegen en op de opritten en afritten ervan geen aanwijzingen geven.
HOOFDSTUK 2. - Algemene regels voor het gebruik van de openbare weg
Afdeling 1. - Algemene gedragsregels voor de weggebruikers
```

### brussels-public-road-code-2024 p-498e0d7e8a7350900093648d (cited by lk-2605bc8b-407a-40f7-85a1-e08a6b610b8d, lk-9f70318f-8524-420c-a700-af037c945d54)

```text
Art. 6. De weggebruiker moet alle maatregelen treffen waardoor beschadiging van de weg vermeden kan worden. Hiertoe moeten de bestuurders, hetzij hun snelheid matigen of de lading van hun voertuig verminderen, hetzij een andere weg volgen.
Afdeling 2. - Snelheidsbeperkingen
```

### brussels-public-road-code-2024 p-4a94efe2bb17a0b30d529401 (context by lk-2605bc8b-407a-40f7-85a1-e08a6b610b8d, lk-9f70318f-8524-420c-a700-af037c945d54)

```text
Art. 7.De snelheid is beperkt volgens het type openbare weg:
1° buiten de bebouwde kommen:
a) tot 120 km per uur op de openbare wegen verdeeld in vier of meer rijstroken waarvan er ten minste twee bestemd zijn voor iedere rijrichting, voor zover de rijrichtingen anders dan door wegmarkeringen gescheiden zijn; de snelheid van voertuigen en slepen met een maximale toegelaten massa van meer dan 3,5 ton, van autobussen en autocars, is hier evenwel beperkt tot 90 km per uur; de lagere snelheidsbeperkingen opgelegd door het verkeersbord C43 of voortvloeiend uit artikel 8 blijven van toepassing;
b) tot 70 km per uur op de andere openbare wegen; de lagere of hogere snelheidsbeperkingen opgelegd of toegelaten door verkeersborden, of de beperkingen voortvloeiend uit artikel 8 wanneer deze lager zijn dan de andere snelheidsbeperkingen, blijven van toepassing;
2° binnen de bebouwde kommen tot 30 km per uur; op sommige openbare wegen kan evenwel een lagere of hogere snelheidsbeperking opgelegd of toegelaten worden door verkeersborden; de lagere snelheidsbeperkingen voortvloeiend uit artikel 8 blijven van toepassing;
3° op wegen voorbehouden voor voetgangers, fietsers, ruiters en bestuurders van speedpedelecs afgebakend door de borden R9 en R11 tot 30 km per uur;
4° In [1 fietszones]1 aangeduid door de borden R17 en R19 tot 30 kilometer per uur;
5°[1 binnen de erven afgebakend door de borden R5 en R7 tot 20 km per uur]1;
6° [1 in de voetgangerszones afgebakend door de borden R14 en R15, de speelstraten afgebakend door het verkeersbord C1 met onderbord M63 en de schoolstraten afgebakend door het verkeersbord C1 met onderbord M65]1tot het stapvoets rijden.
[1 7° voor motorfietsen die tussen twee rijstroken of files rijden overeenkomstig artikel 17, § 2, 6°, van de federale Code van de openbare weg, tot 50 km per uur, waarbij het snelheidsverschil tussen de motorrijder en de voertuigen op deze rijstroken of files niet meer dan 20 km per uur mag bedragen.]1
----------
(1)<BESL 2026-06-18/06, art. 4, 002; Inwerkingtreding : 09-07-2026>
```

### brussels-public-road-code-2024 p-13e7549d444d60ec1ff7f202 (cited by lk-2605bc8b-407a-40f7-85a1-e08a6b610b8d, lk-9f70318f-8524-420c-a700-af037c945d54, lk-e508f637-eb5c-4a37-adcb-7b783bea4b38)

```text
Art. 20.§ 1 Bij overtreding van de bepalingen van de artikelen 16,17 en 18 van dit besluit, moet de bestuurder zijn voertuig afladen, uitspannen of bergen in de dichtstbijgelegen plaats, zo niet zal het voertuig opgehouden worden.
Dit is ook het geval bij overtreding van de bepalingen van het technisch reglement van de auto's betreffende [1 de maximale toegelaten massa of de massa"]1 in beladen toestand van de voertuigen.
§ 2 De artikelen 7, 11, [1 12 en 17]1van dit besluit gelden niet voor de voertuigen van de administratie die dienen voor het toezicht, de controle en het onderhoud van het wegennet, als zij onverenigbaar zijn met de aard of met de tijdelijke of vaste aanwending van het voertuig.
[1 § 3. Met uitzondering van artikel 4 en 5 is dit besluit niet van toepassing op prioritaire voertuigen die een prioritaire opdracht uitvoeren.
Artikelen 16 tot en met 18 zijn niet van toepassing op de voertuigen van de federale politie en lokale politie en van de krijgsmacht als die bepalingen onverenigbaar zijn met de aard of met de tijdelijke of vaste aanwending van het voertuig.
Artikelen 7 en 8 zijn niet van toepassing op de de bevoegde personen bedoeld in artikel 3, § 1, 2°, bij de uitoefening van hun opdracht, wanneer de aard van die opdracht dit rechtvaardigt en zij zich verplaatsen met een prioritair voertuig dat gebruikmaakt van blauwe lichten.]1
----------
(1)<BESL 2026-06-18/06, art. 8, 002; Inwerkingtreding : 09-07-2026>
```

### brussels-public-road-code-2024 p-3c9f3730c4123846a82daf57 (cited by lk-2605bc8b-407a-40f7-85a1-e08a6b610b8d, lk-9f70318f-8524-420c-a700-af037c945d54, lk-e508f637-eb5c-4a37-adcb-7b783bea4b38)

```text
Art. 21. Voertuigen met metalen rupsbanden mogen niet op de openbare weg rijden. Deze bepalingen gelden niet voor de voertuigen van de krijgsmacht.
HOOFDSTUK 5. - Technische voorschriften betreffende motorvoertuigen en de aanhangwagens ervan
Afdeling 1. - Drijfwerk, lawaai, rook
```

### brussels-public-road-code-2024 p-13809dd6c3e77781282c85be (context by lk-2605bc8b-407a-40f7-85a1-e08a6b610b8d, lk-e508f637-eb5c-4a37-adcb-7b783bea4b38)

```text
Art. 22. De motorvoertuigen moeten zodanig afgewerkt en onderhouden zijn en bestuurd worden dat zij de veiligheid van het verkeer niet hinderen of de andere weggebruikers geen ongemak aandoen. Daartoe is het verboden:
1° op abnormale wijze olie of brandstoffen op de openbare weg te laten vallen;
2° door lawaai het publiek ongemak aan te doen of dieren te doen schrikken; in geen geval mag het geluidsniveau de grenswaarden overschrijden die vastgesteld zijn door de technische reglementen van de auto's of van de bromfietsen en motorfietsen;
3° behoudens de voorbijgaande uitlatingen van rook veroorzaakt door het aanzetten van de motor of het gebruik van de gangwissel van de voertuigen, rook te ontwikkelen die de grenswaarden overschrijdt die vastgesteld zijn door het technisch reglement van de auto's;
4° luchtbezoedelende gassen te verspreiden die de grenswaarden overschrijden die vastgesteld zijn door het technische reglement van de auto's.
Afdeling 2. - Banden
```

### brussels-public-road-code-2024 p-f368821688ec54215b77d170 (context by lk-2605bc8b-407a-40f7-85a1-e08a6b610b8d, lk-9f70318f-8524-420c-a700-af037c945d54, lk-e508f637-eb5c-4a37-adcb-7b783bea4b38)

```text
Art. 25. Het koninklijk besluit van 1 december 1975 houdende algemeen reglement op de politie van het wegverkeer en het gebruik van de openbare weg, wordt opgeheven.
```

### brussels-public-road-code-2024 p-c6188d3a919beb78120e861f (cited by lk-2605bc8b-407a-40f7-85a1-e08a6b610b8d, lk-9f70318f-8524-420c-a700-af037c945d54, lk-e508f637-eb5c-4a37-adcb-7b783bea4b38)

```text
Art. 26.Dit besluit treedt in werking op [1 1 juni 2027]1, met uitzondering van artikel 24, dat in werking treedt op de tiende dag na de bekendmaking van dit besluit in het Belgisch Staatsblad.
----------
(1)<BESL 2026-06-18/06, art. 11, 002; Inwerkingtreding : 09-07-2026>
```

### brussels-public-road-code-2024 p-7f28c5d71766005926f25b9c (context by lk-2605bc8b-407a-40f7-85a1-e08a6b610b8d, lk-9f70318f-8524-420c-a700-af037c945d54, lk-e508f637-eb5c-4a37-adcb-7b783bea4b38)

```text
Art. 27. De minister bevoegd voor Verkeersveiligheid en Vervoer over de Weg wordt belast met de uitvoering van dit besluit.
```

### arei-amendment-royal-decree-2026-08-13 p-5a910d2167b313c5fa98e82c (cited by lk-89db9ef0-f44c-46c7-b113-9d57d2f00aa9, lk-a62370e4-d3c4-482a-80c2-9dc1af0c6d85)

```text
Art. 2. In bijlage 1, boek 1, deel 6, hoofdstuk 6.4., afdeling 6.4.6., onderafdeling 6.4.6.4., van hetzelfde besluit, gewijzigd bij het koninklijk besluit van 10 juli 2022, wordt punt b.6. vervangen als volgt:
"b.6. Besluiten
Indien de installatie conform is, bevestigt het verslag van de gelijkvormigheidscontrole dat de agent-bezoeker het (de) eendraadsschema('s) en het (de) situatieplan(en) voor gezien heeft getekend. Bovendien vermeldt hij de datum waarop het in hoofdstuk 6.5. van het Boek 1 voorziene controlebezoek uiterlijk moet plaatshebben.".
```

### arei-amendment-royal-decree-2026-08-13 p-3501155fd83e314914ec267d (cited by lk-89db9ef0-f44c-46c7-b113-9d57d2f00aa9, lk-a62370e4-d3c4-482a-80c2-9dc1af0c6d85)

```text
Art. 3. In bijlage 1, boek 1, deel 6, hoofdstuk 6.5., afdeling 6.5.7., onderafdeling 6.5.7.2., b.6., van hetzelfde besluit, gewijzigd bij de koninklijke besluiten van 10 juli 2022 en 6 oktober 2025, wordt de tweede alinea vervangen als volgt:
"Indien de installatie conform is, vermeldt het verslag van het controlebezoek bovendien dat het (de) eendraadsschema('s) en het (de) situatieplan(en) opnieuw geviseerd werden door het erkend organisme.".
```

### arei-amendment-royal-decree-2026-08-13 p-956619f0d723404d1dfd1ed6 (cited by lk-89db9ef0-f44c-46c7-b113-9d57d2f00aa9, lk-a62370e4-d3c4-482a-80c2-9dc1af0c6d85)

```text
Art. 4. Dit besluit treedt in werking op de eerste dag van de tweede maand na die waarin het is bekendgemaakt in het Belgisch Staatsblad.
```

### arei-amendment-royal-decree-2026-08-13 p-8dee6a3e4ce57861467d5333 (context by lk-89db9ef0-f44c-46c7-b113-9d57d2f00aa9, lk-a62370e4-d3c4-482a-80c2-9dc1af0c6d85)

```text
Art. 5. De minister bevoegd voor Energie is belast met de uitvoering van dit besluit.
```

### arei-amendment-royal-decree-2026-08-13 p-6ab3e8689f5f84e8589f956d (context by lk-89db9ef0-f44c-46c7-b113-9d57d2f00aa9, lk-a62370e4-d3c4-482a-80c2-9dc1af0c6d85)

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
Dossiernummer : 2026081302
Naar boven
Naar boven
```

### arei-amendment-royal-decree-2026-08-13 p-ec8cfdaad3e8b248e36aab7f (cited by lk-89db9ef0-f44c-46c7-b113-9d57d2f00aa9, lk-a62370e4-d3c4-482a-80c2-9dc1af0c6d85)

```text
Titel
2026006432
13 AUGUSTUS 2026. - Koninklijk besluit tot wijziging van sommige bepalingen van de delen 4 en 6 van Boek 1 ingevoerd door het koninklijk besluit van 8 september 2019 tot vaststelling van Boek 1 betreffende de elektrische installaties op laagspanning en op zeer lage spanning, Boek 2 betreffende de elektrische installaties op hoogspanning en Boek 3 betreffende de installaties voor transmissie en distributie van elektrische energie
Bron: Economie, KMO, Middenstand en Energie
Publicatie: 15 september 2026
Nummer: 2026006432
bladzijde: 50021
Dossiernummer: 2026-08-13/02
Inwerkingtreding : 1 november 2026
Deze tekst wijzigt de volgende tekst:
2019014633
```

### arei-amendment-royal-decree-2026-08-13 p-7447f0caf412680f47e28602 (context by lk-89db9ef0-f44c-46c7-b113-9d57d2f00aa9, lk-a62370e4-d3c4-482a-80c2-9dc1af0c6d85)

```text
Inhoudstafel
```

### electrical-installations-book-1-v07-2026 p-d3b099b675dac0b0abb0c1ba (cited by lk-89db9ef0-f44c-46c7-b113-9d57d2f00aa9)

```text
hun bevoegdheid hebben, kunnen, ieder voor wat hem betreft, nadere regels vaststellen met betrekking tot de
uitvoering van de visuele controles.
Afdeling 6.5.5. Controles door beproeving
De Ministers die respectievelijk Energie en het welzijn van de werknemers bij de uitvoering van hun werk onder
hun bevoegdheid hebben, kunnen, ieder voor wat hem betreft, nadere regels vaststellen met betrekking tot de
uitvoering van de controles door beproeving.
Afdeling 6.5.6. Controles door meting
De Ministers die respectievelijk Energie en het welzijn van de werknemers bij de uitvoering van hun werk onder
hun bevoegdheid hebben, kunnen, ieder voor wat hem betreft, nadere regels vaststellen met betrekking tot de
uitvoering van de controles door meting.
De controlebezoeken omvatten ten minste de metingen gedefinieerd in afdeling 6.4.5 Voor de installaties in
ontploffingsgevaarlijke zones is het toegelaten de meting van de isolatieweerstand om de 5 jaar uit te voeren.
Afdeling 6.5.7. Verslagen
Onderafdeling 6.5.7.1. Algemeenheden
Na het controlebezoek moet een verslag opgesteld worden overeenkomstig hetzij onderafdeling 6.5.7.2. voor
huishoudelijke installaties hetzij onderafdeling 6.5.7.3. voor niet-huishoudelijke installaties. Dit verslag van
het controlebezoek wordt bewaard in het dossier van de elektrische installatie.
Een kopie van dit verslag wordt gedurende ten minste vijf jaar bewaard hetzij door het erkend organisme,
hetzij door de bevoegde overheid die het genoemde controlebezoek heeft uitgevoerd.
Het verslag van het controlebezoek moet aan de eigenaar, beheerder of uitbater hetzij schriftelijk hetzij onder
```

### electrical-installations-book-1-v07-2026 p-48e6942bf0559854d641bdca (cited by lk-89db9ef0-f44c-46c7-b113-9d57d2f00aa9)

```text
elektronische vorm worden overgemaakt.
Het verslag van het controlebezoek wordt door de eigenaar, beheerder, uitbater of het erkend organisme ge-
toond bij ieder verzoek van de met het toezicht belaste ambtenaar. Op verzoek van de met het toezicht belas-
te ambtenaar zijn de eigenaar, beheerder, uitbater of het erkend organisme ertoe gehouden om een kopie van
dit document aan het bestuur te verstrekken.
Onderafdeling 6.5.7.2. Inhoud van het verslag van het controlebezoek voor huishoudelijke installaties
a. Inlichtingen in het verslag van het controlebezoek
Het verslag van het controlebezoek dat volgt op het controlebezoek van elke huishoudelijke elektrische instal-
latie op laagspanning en op zeer lage spanning en bedoeld in onderafdeling 6.5.7.1., bevat ten minste de
identificatie-inlichtingen, een algemene beschrijving van de aansluiting(en), het aantal borden en eindstroom-
banen, het resultaat van het controlebezoek van de overeenstemming met dit Boek en de eventuele inbreuken
op bedoeld Boek. Het herinnert bovendien aan enkele voorschriften van dit Boek.
b. Beschrijving van de inhoud
b.1. Identificatie-inlichtingen
De identificatie-inlichtingen zijn de volgende op het verslag en de eventuele bijlagen:
INSTALLATIES OP LAAGSPANNING EN OP ZEER LAGE SPANNING  DEEL 6 CONTROLES VAN INSTALLATIES | 209
BOEK 1. INSTALLATIES OP LAAGSPANNING EN OP ZEER LAGE SPANNING
a) de nodige elementen ter identificatie van het erkend organisme bedoeld in hoofdstuk 6.3.;
b) de identiteit van de agent-bezoeker van het erkend organisme;
c) naam, voornaam, adres van de eigenaar, beheerder of uitbater en EAN-code (indien beschikbaar) van
```

### electrical-installations-book-1-v07-2026 p-01b67a090109017078e29b25 (context by lk-89db9ef0-f44c-46c7-b113-9d57d2f00aa9)

```text
de installatie waar voor het controlebezoek werd aangevraagd;
d) het adres van de installatie die wordt bezocht, alsook het type van de lokalen die door haar worden
bediend.
b.2. Algemene beschrijving van de aansluiting(en)
De algemene beschrijving van de aansluiting(en) vermeldt per aansluiting:
a) de nominale spanning van de installatie en de aard van de stroom;
b) de nominale waarde van de bescherming van de aansluiting.
b.3. Aantal borden en eindstroombanen
a) het aantal verdeel- en schakelborden;
b) het aantal eindstroombanen.
b.4. Controle
Het verslag van het controlebezoek vermeldt:
a) de waarde van de spreidingsweerstand van de aardverbinding;
b) de waarde van het algemeen isolatieniveau.
Het vermeldt dat de hiernavolgende controles werden verricht:
a) de controle van de uitvoering van de elektrische installatie overeenkomstig de eendraadsschema’s en
de situatieplannen;
b) de controle van de staat (vasthechtingen, beschadiging,...) van het vast geïnstalleerd elektrische
materieel in het bijzonder wat betreft de schakelaars, de contactdozen, de aansluitingen in de
verdeel- en schakelborden,...;
```

### electrical-installations-book-1-v07-2026 p-cc04fab6cd945fc168064f77 (context by lk-89db9ef0-f44c-46c7-b113-9d57d2f00aa9)

```text
 de administratieve controles;
 de visuele controles;
 de controles door beproeving;
 de controles door meting.
INSTALLATIES OP LAAGSPANNING EN OP ZEER LAGE SPANNING  DEEL 6 CONTROLES VAN INSTALLATIES | 208
BOEK 1. INSTALLATIES OP LAAGSPANNING EN OP ZEER LAGE SPANNING
Afdeling 6.5.2. Periodiciteit van de controlebezoeken
Na de gelijkvormigheidscontrole dient elke elektrische installatie het voorwerp uit te maken van controlebe-
zoeken die ten minste de volgende periodiciteit respecteren:
 om de 25 jaar voor de huishoudelijke elektrische installaties;
 jaarlijks voor de verplaatsbare, mobiele of tijdelijke elektrische installatie zoals bepaald in onderafdeling
2.2.1.1.;
 jaarlijks voor de elektrische installaties in ontploffingsgevaarlijke zones zoals bepaald in hoofdstuk 7.102.;
 om de 5 jaar voor de andere elektrische installaties.
Afdeling 6.5.3. Administratieve controles
De Ministers die respectievelijk Energie en het welzijn van de werknemers bij de uitvoering van hun werk onder
hun bevoegdheid hebben, kunnen, ieder voor wat hem betreft, nadere regels vaststellen met betrekking tot de
uitvoering van de administratieve controles.
Afdeling 6.5.4. Visuele controles
De Ministers die respectievelijk Energie en het welzijn van de werknemers bij de uitvoering van hun werk onder
```

### electrical-installations-book-1-v07-2026 p-3285f0194ebdba92e11c2fb6 (context by lk-89db9ef0-f44c-46c7-b113-9d57d2f00aa9)

```text
toepassing voor de elektrische installatie zijn worden in het verslag van het controlebezoek vermeld.
b.6. Besluiten
Ieder verslag van het controlebezoek bevat als besluit één van de volgende formuleringen:
a) De elektrische installatie voldoet aan de voorschriften van het Boek 1 inzake de installaties op
laagspanning en op zeer lage spanning. Het volgend controlebezoek moet worden uitgevoerd binnen
de door dit Boek voorgeschreven termijn.
b) De elektrische installatie voldoet niet aan de voorschriften van het Boek 1 inzake de installaties op
laagspanning en op zeer lage spanning. Een aanvullend bezoek moet door hetzelfde organisme worden
uitgevoerd vóór (datum te specificeren). De werken, nodig om de inbreuken te doen verdwijnen die
opgemerkt werden tijdens het controlebezoek, moeten zonder vertraging uitgevoerd worden en alle
maatregelen moeten getroffen worden opdat de in inbreuk zijnde installatie, indien zij in dienst blijft,
INSTALLATIES OP LAAGSPANNING EN OP ZEER LAGE SPANNING  DEEL 6 CONTROLES VAN INSTALLATIES | 210
BOEK 1. INSTALLATIES OP LAAGSPANNING EN OP ZEER LAGE SPANNING
geen gevaar vormt voor de personen of goederen.
Indien de installatie conform is, vermeldt het verslag van het controlebezoek bovendien dat het (de)
eendraadsschema(‘s) en het (de) situatieplan(en) opnieuw geviseerd werden door het erkend
organisme.
b.7. Raadgevingen
Het verslag van het controlebezoek herinnert aan de volgende voorschriften van het Boek 1:
a) de verplichting het verslag van het controlebezoek te bewaren in het dossier van de elektrische
```

### electrical-installations-book-1-v07-2026 p-37e1fc6b7ea2f85b64338d0f (cited by lk-89db9ef0-f44c-46c7-b113-9d57d2f00aa9)

```text
installatie;
b) de verplichting in het dossier elke wijziging aangebracht aan de elektrische installatie te vermelden;
c) de verplichting de met het toezicht belaste ambtenaar van de Federale Overheidsdienst die Energie
onder zijn bevoegdheid heeft onmiddellijk in te lichten over elk ongeluk aan personen overkomen en
rechtstreeks of onrechtstreeks te wijten aan de aanwezigheid van elektriciteit;
d) de verplichting, wanneer er inbreuken zijn vastgesteld tijdens het controlebezoek, een nieuw
controlebezoek te doen verrichten door hetzelfde erkend organisme om na te gaan of na afloop van de
termijn van één jaar de inbreuken verdwenen zijn. Indien tijdens dat tweede bezoek wordt
vastgesteld dat er nog inbreuken overblijven, moet het erkend organisme een kopie van het verslag
van het controlebezoek sturen naar de Algemene Directie Energie die belast is met het hoog toezicht
op de huishoudelijke elektrische installaties.
Onderafdeling 6.5.7.3. Inhoud van het verslag van het controlebezoek voor niet-huishoudelijke installaties
De Ministers die respectievelijk Energie en het welzijn van de werknemers bij de uitvoering van hun werk onder
hun bevoegdheid hebben, kunnen, ieder voor wat hem betreft, nadere regels vaststellen met betrekking tot de
vorm en de inhoud van het verslag.
Afdeling 6.5.8. Afwijkende beschikkingen voor elektrische installaties uitgevoerd
vanaf 1 juni 2020
Onderafdeling 6.5.8.1. Bestaande gedeelten van huishoudelijke installaties uitgevoerd vanaf 1 juni 2020
De volgende afwijkende beschikkingen zijn van toepassing op de bestaande gedeelten van huishoudelijke in-
stallaties waarvan de uitvoering ter plaatse was aangevat vanaf 1 juni 2020 en die het voorwerp hebben uitge-
```

### electrical-installations-book-1-v07-2026 p-c26c91e05af985ff3b9ac81e (context by lk-89db9ef0-f44c-46c7-b113-9d57d2f00aa9)

```text
maakt van een gelijkvormigheidscontrole vóór de ingebruikname overeenkomstig hoofdstuk 6.4. Sommige af-
wijkende beschikkingen zijn alleen van toepassing tot een uiterste datum van uitvoering ter plaatse zoals be-
paald in de betrokken afwijkende beschikkingen:
1. Bescherming tegen elektrische schokken door onrechtstreekse aanraking
Het is toegelaten, in afwijking van de voorschriften van de 5de alinea van punt b. van onderafdeling 4.2.4.3.,
de in de punten 1 en 2 bedoelde stroombanen niet door een differentieelstroombeschermingsinrichting met een
grote of zeer grote gevoeligheid te beschermen voor elektrische installaties waarvan de uitvoering ter plaatse
is aangevangen vóór 01/06/2023. Deze afwijking is ook van toepassing op elke niet belangrijke wijziging of
uitbreiding die op deze stroombanen wordt aangebracht.
Het is toegelaten, in afwijking van de voorschriften van de 6de alinea van punt b. van onderafdeling 4.2.4.3.,
meer dan acht eindstroombanen per differentieelstroombeschermingsinrichting met een grote of zeer grote
gevoeligheid in dienst te laten voor elektrische installaties waarvan de uitvoering ter plaatse is aangevangen
vóór 01/06/2023.
Het is toegelaten, in afwijking van de voorschriften van de 10de alinea van punt b. van onderafdeling 4.2.4.3.,
een differentieelstroombeschermingsinrichting met een grote of zeer grote gevoeligheid voor het geheel van de
verlichtingsstroombanen en een differentieelstroombeschermingsinrichting met een grote of zeer grote gevoe-
ligheid voor elke andere stroombaan of groep van stroombanen die ten hoogste zestien enkelvoudige of meer-
voudige contactdozen bevat in dienst te laten voor elektrische installaties waarvan de uitvoering ter plaatse is
aangevangen vóór 01/06/2023.
2. Contactdozen
```

### brussels-public-road-code-2024 p-0aee095ebe4a522e8c562983 (context by lk-9f70318f-8524-420c-a700-af037c945d54, lk-e508f637-eb5c-4a37-adcb-7b783bea4b38)

```text
Art. 19. § 1. De vergunning vermeldt de maatregelen die moeten genomen worden en om alle beschadiging van de openbare weg, van de aanhorigheden en kunstwerken ervan en van de aanpalende eigendommen te voorkomen.
§ 2. De minister van Openbare Werken of zijn gemachtigde kan, vooraleer een vergunning af te leveren, het storten van een borgsom vereisen. Door van een vergunning gebruik te maken verbindt de gebruiker zich ertoe de schade en de kosten te betalen die uit het vervoer kunnen voortvloeien.
Afdeling 3. - Allerhande bepalingen
```

### brussels-public-road-code-2024 p-881605a4836e3740491f9d56 (cited by lk-9f70318f-8524-420c-a700-af037c945d54, lk-e508f637-eb5c-4a37-adcb-7b783bea4b38)

```text
Artikel 1.§ 1 In de zin van onderhavig besluit dient men te verstaan onder "federale Code van de openbare weg": het koninklijk besluit van [1 3 juni]1 2024 betreffende de Code van de openbare weg.
§ 2. De definities uit artikel 2 van de federale Code van de openbare weg zijn van toepassing op dit besluit.
----------
(1)<BESL 2026-06-18/06, art. 1, 002; Inwerkingtreding : 09-07-2026>
Afdeling 2. - Toepassingsgebied
```

### brussels-public-road-code-2024 p-1122bb64cf72ac3b180d5b3f (cited by lk-9f70318f-8524-420c-a700-af037c945d54, lk-e508f637-eb5c-4a37-adcb-7b783bea4b38)

```text
Art. 2. Dit reglement geldt voor het verkeer op de openbare weg en het gebruik ervan.
Spoorvoertuigen die van de openbare weg gebruik maken, vallen niet onder de toepassing van dit besluit.
Afdeling 3. - Bevoegde personen
```

### brussels-public-road-code-2024 p-90037da0695f6ff19e5df130 (context by lk-9f70318f-8524-420c-a700-af037c945d54, lk-e508f637-eb5c-4a37-adcb-7b783bea4b38)

```text
Art. 3.§ 1. Met behoud van de bevoegdheden die toevertrouwd worden aan de andere officieren of agenten van gerechtelijke politie en aan de leden van het operationele kader van de lokale en federale politie, houden de volgende personen toezicht op de naleving van dit besluit en de andere uitvoeringsbesluiten van de wet van 16 maart 1968 betreffende de politie over het wegverkeer:
1° personeel van de maatschappijen voor openbaar vervoer bij de uitoefening van zijn dienst, belast met een mandaat van gerechtelijke politie en uitsluitend voor de controle op de inbreuken die het normale verkeer van het openbaar vervoer hinderen en voor zover noch het personeel van het operationele kader van de federale politie noch het personeel van de lokale politie aanwezig is op de plaats van interventie;
2° de ambtenaren en personeelsleden aangesteld door de Brusselse Hoofdstedelijke Regering in het exclusieve kader van de in dit besluit bedoelde bevoegdheden van het Gewest;
3° de havenkapiteins en adjunct-havenkapiteins en de haveninspecteurs, als bedoeld in de wet van 5 mei 1936 tot vaststelling van het statuut der havenkapiteins, evenals de leidend ambtenaar, de adjunct-leidend ambtenaar of de ambtenaar van niveau A die daartoe is aangesteld door de raad van bestuur van de publiekrechtelijke Gewestelijke Vennootschap van de Haven van Brussel, bedoeld in de ordonnantie van de Brusselse Hoofdstedelijke Regering van 3 december 1992 betreffende de exploitatie en de ontwikkeling van het kanaal, de haven, de voorhaven, en de aanhorigheden ervan in het Brusselse Hoofdstedelijk Gewest, en dit in het exclusieve kader van de controles die worden verricht op de openbare weg van het havendomein, als afgebakend door de bijlagen 2 en 3 bedoeld in artikel 1, tweede lid, van het besluit van de Brusselse Hoofdstedelijke Executieve van 27 mei 1993 houdende bepaling van het bestek waaraan de Haven van Brussel is onderworpen.
§ 2. De in [1 paragraaf 1, 2° et 3°]1 bedoelde personen kunnen in het kader van de uitoefening van hun opdracht :
1° bevelen geven aan de weggebruikers;
2° inlichtingen inwinnen en controle uitoefenen door personen te ondervragen en inzage te nemen van documenten en andere informatiedragers;
3° het vastgestelde overtollige gewicht en/of de te hoge, te brede of te lange lading doen afladen of herverdelen;
4° de bijstand van de politie vorderen;
5° de vergunning in verband met langere en zwaardere slepen inhouden totdat de overtreding ophoudt te bestaan;
6° een wielklem plaatsen
7° het voertuig in overtreding takelen naar een stallingsplaats.
----------
(1)<BESL 2026-06-18/06, art. 3, 002; Inwerkingtreding : 09-07-2026>
Afdeling 4. - Bevelen van de bevoegde personen
```

### brussels-public-road-code-2024 p-947a13b5d7286a0687ef4925 (context by lk-9f70318f-8524-420c-a700-af037c945d54)

```text
Tekst
HOOFDSTUK I. - Algemene bepalingen
Afdeling 1. - Bepalingen
```

### arei-amendment-royal-decree-2026-08-13 p-d2b30ff0e4fbbcd29a229386 (context by lk-a62370e4-d3c4-482a-80c2-9dc1af0c6d85)

```text
Artikel 1. In bijlage 1, boek 1, deel 4, hoofdstuk 4.2., afdeling 4.2.4., onderafdeling 4.2.4.3., b., van het koninklijk besluit van 8 september 2019 tot vaststelling van Boek 1 betreffende de elektrische installaties op laagspanning en op zeer lage spanning, Boek 2 betreffende de elektrische installaties op hoogspanning en Boek 3 betreffende de installaties voor transmissie en distributie van elektrische energie, vervangen bij het koninklijk besluit van 5 maart 2023 en gewijzigd bij de koninklijke besluiten van 3 oktober 2024 en 6 oktober 2025, wordt de derde alinea opgeheven.
```

### electrical-installations-book-1-v07-2026 p-4e6da689153a47b444bce521 (cited by lk-a62370e4-d3c4-482a-80c2-9dc1af0c6d85)

```text
hierboven vermelde gevallen
500 V < Spanning  1000 V 1000 1000
Onderafdeling 6.4.5.2. Meting van de verspreidingsweerstand van de aardverbindingen
Bij de controle vóór ingebruikname wordt de verspreidingsweerstand van de aardverbindingen van de betrok-
ken elektrische installatie gemeten.
INSTALLATIES OP LAAGSPANNING EN OP ZEER LAGE SPANNING  DEEL 6 CONTROLES VAN INSTALLATIES | 205
BOEK 1. INSTALLATIES OP LAAGSPANNING EN OP ZEER LAGE SPANNING
Afdeling 6.4.6. Verslagen
Onderafdeling 6.4.6.1. Algemeenheden
Na de gelijkvormigheidscontrole moet een verslag opgesteld worden overeenkomstig hetzij onderafdeling
6.4.6.4. voor huishoudelijke installaties hetzij onderafdeling 6.4.6.5. voor niet-huishoudelijke installaties.
Dit verslag van de gelijkvormigheidscontrole wordt bewaard in het dossier van de elektrische installatie.
Een kopie van dit verslag wordt gedurende ten minste vijf jaar bewaard hetzij door het erkend organisme,
hetzij door de bevoegde overheid die de genoemde gelijkvormigheidscontrole heeft uitgevoerd. Daarenboven
moeten in het geval van huishoudelijke installaties bij deze kopie de ééndraadsschema’s en situatieplannen
van de elektrische installatie gevoegd worden.
Het verslag van de gelijkvormigheidscontrole moet aan de eigenaar, beheerder of uitbater hetzij schriftelijk
hetzij onder elektronische vorm worden overgemaakt.
Het verslag van de gelijkvormigheidscontrole wordt door de eigenaar, beheerder, uitbater of het erkend orga-
nisme getoond bij ieder verzoek van de met het toezicht belaste ambtenaar. Op verzoek van de met het toe-
```

### electrical-installations-book-1-v07-2026 p-348be597606062dd821819dc (cited by lk-a62370e4-d3c4-482a-80c2-9dc1af0c6d85)

```text
zicht belaste ambtenaar zijn de eigenaar, beheerder, uitbater of het erkend organisme ertoe gehouden om een
kopie van dit document aan het bestuur te verstrekken.
Onderafdeling 6.4.6.2. Bijzondere voorschriften met betrekking tot verslagen van een nieuwe elektrische
installatie
Vooraleer over te gaan tot het ter beschikking stellen van het vermogen van een nieuwe elektrische installatie
op lage of zeer lage wissel- of gelijkspanning verzekert de persoon, die de voeding ter beschikking stelt, zich
van de aanwezigheid van het verslag waarin de overeenstemming met de voorschriften van dit Boek wordt
bevestigd.
Onderafdeling 6.4.6.3. Bijzondere voorschriften met betrekking tot verslagen van installaties in zones met
explosiegevaar
Specifieke voorschriften voor verslagen van installaties in zones met explosiegevaar worden in hoofdstuk 7.102.
opgelegd.
Onderafdeling 6.4.6.4. Inhoud van het verslag van de gelijkvormigheidscontrole voor huishoudelijke instal-
laties
a. Inlichtingen in het verslag
Het verslag dat volgt op het gelijkvormigheidscontrole van elke huishoudelijke elektrische installatie op laag-
spanning en op zeer lage spanning bedoeld in onderafdeling 6.4.6.1., bevat ten minste de identificatie-
inlichtingen, een algemene beschrijving van de aansluiting(en), van de aardelektrode, het resultaat van de
gelijkvormigheidscontrole van de overeenstemming met dit Boek en de eventuele inbreuken op bedoeld Boek.
Het herinnert bovendien aan enkele voorschriften van dit Boek.
```

### electrical-installations-book-1-v07-2026 p-9420e11e9923489a2fe94737 (context by lk-a62370e4-d3c4-482a-80c2-9dc1af0c6d85)

```text
b. Inhoud van het verslag van de gelijkvormigheidscontrole
b.1. Identificatie-inlichtingen
De identificatie-inlichtingen zijn de volgende in het verslag en de eventuele bijlagen:
a) de nodige middelen ter identificatie van het erkend organisme bedoeld in hoofdstuk 6.3.;
b) de identiteit van de agent-bezoeker van het erkend organisme;
c) naam, voornaam en adres van de eigenaar, beheerder of uitbater en EAN-code (indien beschikbaar) van
de installatie waarvoor de controle met het oog op de gelijkvormigheidscontrole, werd aangevraagd;
d) naam, voornaam, B.T.W.-nummer (indien van toepassing) van de persoon of personen verantwoordelijk
voor de uitvoering van het werk;
e) de benaming van de onderneming die de elektriciteit verdeelt;
f) het adres van de installatie die wordt gecontroleerd, alsook het type van de lokalen die door haar
worden bediend.
b.2. Algemene beschrijving van de aansluiting(en)
De algemene beschrijving van de aansluiting(en) vermeldt per aansluiting:
a) de nominale spanning van de installatie en de aard van de stroom;
b) de doorsnede van de voedingskabel van het hoofdbord;
c) de nominale waarde van de bescherming van de aansluiting;
d) het type van de algemene schakelaar.
INSTALLATIES OP LAAGSPANNING EN OP ZEER LAGE SPANNING  DEEL 6 CONTROLES VAN INSTALLATIES | 206
BOEK 1. INSTALLATIES OP LAAGSPANNING EN OP ZEER LAGE SPANNING
```

### electrical-installations-book-1-v07-2026 p-e1d44f5b2d6926c1327c8f2a (context by lk-a62370e4-d3c4-482a-80c2-9dc1af0c6d85)

```text
Afdeling 6.4.5. Controles door meting
Onderafdeling 6.4.5.1. Isolatiemeting
De waarde van de isolatieweerstand in  tussen de actieve delen onderling, evenals tussen de actieve delen en
de aarde, gemeten onder de testspanning, aangeduid in tabel 6.1., is voor iedere stroombaan met afgeschakel-
de gebruikstoestellen minimum gelijk aan 1000 maal de waarde in V van de voormelde testspanning.
De metingen worden uitgevoerd onder gelijkstroom en de daartoe gebruikte meettoestellen moeten de in de
hierna vermelde tabel opgegeven testspanning kunnen leveren onder een stroom van 1 mA tot 5 mA.
De metingen worden uitgevoerd door het organisme, erkend volgens hoofdstuk 6.3., en hebben betrekking op
de isolatieweerstand tussen elk van de actieve delen en de aarde. Het is toegelaten de metingen niet uit te
voeren:
 op meet- en regeltechnische installaties;
 op installaties op zeer lage spanning.
Tabel 6.1. Minimale isolatieweerstanden
Nominale spanning van de stroombaan Testspanning in Isolatieweerstand
(V) gelijkstroom (V) k
Zeer lage spanning, voor zover de stroom-
baan gevoed is d.m.v. een veiligheids- 250 250
transformator
Spanning  500 V met uitzondering van de
500 500
```

### electrical-installations-book-1-v07-2026 p-e98cfd09449485f6224d4dd7 (context by lk-a62370e4-d3c4-482a-80c2-9dc1af0c6d85)

```text
b.3. Beschrijving van de aardelektrode, de stroombanen en de bescherming ervan
Deze beschrijving vermeldt:
a) het type van de geïnstalleerde aardelektrode;
b) het aantal borden;
c) het aantal eindstroombanen.
b.4. Controle
Het verslag van de gelijkvormigheidscontrole moet de waarde van de spreidingsweerstand van de aard
elektrode vermelden alsook de waarde van het algemeen isolatieniveau. Het bevestigt de
overeenstemming tussen:
a) de geïnstalleerde differentieelstroombeschermingsinrichtingen en de waarde van de spreidingsweerstand
van de aardelektrode;
b) de geïnstalleerde beschermingsinrichtingen tegen overstroom en de doorsneden van de respectieve
stroombanen die ze beschermen;
c) de uitvoering van de elektrische installatie overeenkomstig de eendraadsschema’s en de
situatieplannen.
Het verslag van de gelijkvormigheidscontrole vermeldt ook de controle van vast of vast opgesteld materieel
(correcte keuze, installatie en samenbouw ter plaatse) en de controle van de continuïteit van de
equipotentiale verbindingen (hoofd- en bijkomende) en van de beschermingsgeleiders van de
contactdozen en van de vaste, vast opgestelde of verplaatsbare toestellen met vaste standplaats van
de klasse I.
```

### electrical-installations-book-1-v07-2026 p-c401ca455a5aeb77f903ac13 (cited by lk-a62370e4-d3c4-482a-80c2-9dc1af0c6d85)

```text
b.5. Inbreuken
Het verslag van de gelijkvormigheidscontrole vermeldt de eventuele inbreuken op het Boek 1 en de
eventuele stroombanen waarvoor het isolatieniveau onvoldoend is.
b.6. Besluiten
Indien de installatie conform is, bevestigt het verslag van de gelijkvormigheidscontrole dat de agent-
bezoeker het (de) eendraadsschema(‘s)- en situatieplan(en) voor gezien heeft getekend. Bovendien
vermeldt hij de datum waarop het in hoofdstuk 6.5. van het Boek 1 voorziene controlebezoek
uiterlijk moet plaatshebben.
b.7. Raadgevingen
Het verslag van de gelijkvormigheidscontrole herinnert aan de volgende voorschriften van het Boek 1:
a) de verplichting het verslag van de gelijkvormigheidscontrole te bewaren in het dossier van de
elektrische installatie;
b) de verplichting in het dossier elke wijziging aan de elektrische installatie te vermelden;
c) de verplichting de met het toezicht belaste ambtenaar van de Federale Overheidsdienst die Energie
onder zijn bevoegdheid heeft onmiddellijk in te lichten over elk ongeluk aan personen overkomen en
rechtstreeks of onrechtstreeks te wijten aan de aanwezigheid van elektriciteit.
Onderafdeling 6.4.6.5. Inhoud van het verslag voor de gelijkvormigheidscontrole voor niet huishoudelijke
installaties
De Ministers die respectievelijk Energie en het welzijn van de werknemers bij de uitvoering van hun werk onder
hun bevoegdheid hebben, kunnen, ieder voor wat hem betreft, nadere regels vaststellen met betrekking tot de
```

### electrical-installations-book-1-v07-2026 p-9c0c09916c03c358777c4e58 (cited by lk-a62370e4-d3c4-482a-80c2-9dc1af0c6d85)

```text
vorm en de inhoud van het verslag.
Afdeling 6.4.7. Bijzondere gelijkvormigheidscontroles voor de ingebruikname
Onderafdeling 6.4.7.1. Elektrische machines en toestellen
In niet-huishoudelijke installaties worden de vaste machines en toestellen voor de ingebruikname onderworpen
aan een gelijkvormigheidscontrole die enkel betrekking heeft op de correcte keuze, installatie en samenbouw
ter plaatse.
Onderafdeling 6.4.7.2. Verplaatsbare, mobiele of tijdelijke installatie
Er bestaan twee categorieën van verplaatsbare, mobiele of tijdelijke installatie:
1° De verplaatsbare, mobiele of tijdelijke installatie met veranderlijke samenstelling, d.w.z. samengesteld uit
individuele elementen (stroomgeneratoren, schakel- en verdeelborden, elektrische leidingen, …). Ze moet
voor elke ingebruikname het voorwerp uitmaken van een gelijkvormigheidscontrole met de voorschriften van
INSTALLATIES OP LAAGSPANNING EN OP ZEER LAGE SPANNING  DEEL 6 CONTROLES VAN INSTALLATIES | 207
BOEK 1. INSTALLATIES OP LAAGSPANNING EN OP ZEER LAGE SPANNING
dit Boek. Deze controle omhelst tevens de eventuele aansluitingselementen op het net. Voor de elektrische
machines en toestellen (stroomgeneratoren, …) die deel uitmaken van de verplaatsbare, mobiele of tijdelij-
ke installatie beperkt de gelijkvormigheidscontrole voor elke ingebruikname zich tot de correcte keuze,
installatie en samenbouw ter plaatse. Om redenen van dwingende bedrijfsvereisten, is het toegelaten voor
de niet-huishoudelijke installaties dat de gelijkvormigheidscontrole voor de ingebruikname niet wordt uitge-
voerd voor zover:
- de eigenaar, beheerder of uitbater van de elektrische installatie, alle maatregelen heeft getroffen om
```

### electrical-installations-book-1-v07-2026 p-e0546d94848dba600c772397 (context by lk-a62370e4-d3c4-482a-80c2-9dc1af0c6d85)

```text
ieder gevaar voor de personen en goederen te vermijden; en
- de ingebruikname en het gebruik gebeuren onder de volledige verantwoordelijkheid van de eigenaar,
beheerder of uitbater; en
- de uitbating van de elektrische installatie niet langer dan 48 uur duurt (maximum 2 dagen).
2°De verplaatsbare, mobiele of tijdelijke installatie met een vaste samenstelling, d.w.z. een enkel autonoom
geheel (kleine hanteerbare generator met contactdozen, een vaste generator op een voertuig,
werfketen, …) moet voor de ingebruikname bij het eerste gebruik het voorwerp uitmaken van een
gelijkvormigheidscontrole met de voorschriften van dit Boek.
Voor de stroomgeneratoren of wanneer het aansluitingspunt op het net van de verplaatsbare, mobiele of
tijdelijke installatie niet voorzien is van een aardingsaansluiting, moet de eventueel ter plaatse aan te brengen
aardverbinding in het kader van de bescherming tegen elektrische schokken door onrechtstreekse aanraking,
het voorwerp uitmaken van een gelijkvormigheidscontrole.
Onderafdeling 6.4.7.3. Wijziging of uitbreiding
Iedere belangrijke wijziging of belangrijke uitbreiding van een installatie op lage of zeer lage wissel-of gelijk-
spanning moet voor de ingebruikname van de genoemde wijziging of uitbreiding het voorwerp uitmaken van
een gelijkvormigheidscontrole met de voorschriften van dit Boek. Deze gelijkvormigheidscontrole beperkt zich
tot het bijgevoegde of gewijzigde gedeelte van de installatie.
In het geval van een niet-belangrijke wijziging of niet-belangrijke uitbreiding voor de niet-huishoudelijke
installaties, waarvoor geen gelijkvormigheidscontrole voor de ingebruikname dient plaats te vinden, vult de
installatieverantwoordelijke de schema’s, de plannen en de documenten zoals bepaald in afdeling 9.1.1. (pun-
```

### eu-machinery-directive-2006-42 p-9898ac6a79d5f076470ac7ac (context by lk-f2c84468-7305-4db4-bc60-1390c9649a77)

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

### eu-machinery-directive-2006-42 p-30cec0516e9f0e7000be71c8 (cited by lk-f2c84468-7305-4db4-bc60-1390c9649a77)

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

### eu-machinery-directive-2006-42 p-b22e0002183a0e61222d75ab (context by lk-f2c84468-7305-4db4-bc60-1390c9649a77)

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

### eu-machinery-regulation-2023-1230 p-58f086783b2cfe1429105f78 (context by lk-f2c84468-7305-4db4-bc60-1390c9649a77, lk-f2dd1634-c6f5-4db4-b0f2-4d172df1b62e)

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

### eu-machinery-regulation-2023-1230 p-26ead602469a1923ba8f064a (cited by lk-f2c84468-7305-4db4-bc60-1390c9649a77, lk-f2dd1634-c6f5-4db4-b0f2-4d172df1b62e)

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

### eu-machinery-regulation-2023-1230 p-bd60525390b43d8906f5cfe8 (cited by lk-f2c84468-7305-4db4-bc60-1390c9649a77, lk-f2dd1634-c6f5-4db4-b0f2-4d172df1b62e)

```text
Artikel 52
Overgangsbepalingen
1.
De lidstaten belemmeren niet dat producten die vóór ►C1 20 januari 2027 ◄ overeenkomstig Richtlijn 2006/42/EG in de handel zijn gebracht, op de markt worden aangeboden. Hoofdstuk VI van deze verordening is echter met ingang van ►C1 19 juli 2023 ◄ in plaats van artikel 11 van Richtlijn 2006/42/EG van overeenkomstige toepassing op dergelijke producten, met inbegrip van producten waarvoor al een procedure overeenkomstig dat artikel is ingeleid.
2.
Certificaten van EG-typeonderzoek en goedkeuringsbesluiten die overeenkomstig artikel 12 van Richtlijn 2006/42/EG zijn afgegeven, blijven geldig totdat zij verstrijken.
```

### eu-machinery-regulation-2023-1230 p-ab77056e3d31317fb839b4f1 (context by lk-f2c84468-7305-4db4-bc60-1390c9649a77, lk-f2dd1634-c6f5-4db4-b0f2-4d172df1b62e)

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

### eu-machinery-regulation-2023-1230 p-a06daab11490f2b92f419673 (cited by lk-f2c84468-7305-4db4-bc60-1390c9649a77, lk-f2dd1634-c6f5-4db4-b0f2-4d172df1b62e)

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

### eu-machinery-regulation-2023-1230 p-675aef8eeba53e2d08597e00 (context by lk-f2c84468-7305-4db4-bc60-1390c9649a77, lk-f2dd1634-c6f5-4db4-b0f2-4d172df1b62e)

```text
artikel 50, lid 1, met ingang van ►C1 20 oktober 2026 ◄ ;
c)
```

### eu-machinery-regulation-2023-1230 p-db41a88cfdc049dcde96a703 (context by lk-f2c84468-7305-4db4-bc60-1390c9649a77, lk-f2dd1634-c6f5-4db4-b0f2-4d172df1b62e)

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

### eu-machinery-regulation-2023-1230 p-134b4650c569fd5d76d35979 (cited by lk-f2c84468-7305-4db4-bc60-1390c9649a77, lk-f2dd1634-c6f5-4db4-b0f2-4d172df1b62e)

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

### eu-machinery-regulation-2023-1230 p-909fa74a6da28427fa26b1fa (context by lk-f2c84468-7305-4db4-bc60-1390c9649a77, lk-f2dd1634-c6f5-4db4-b0f2-4d172df1b62e)

```text
Artikel 1
Onderwerp
In deze verordening worden gezondheids- en veiligheidseisen vastgesteld voor het ontwerp en de bouw van machines, verwante producten en niet voltooide machines opdat deze op de markt kunnen worden aangeboden en in bedrijf kunnen worden gesteld, terwijl tegelijkertijd een hoog niveau van bescherming van de gezondheid en veiligheid van personen, met name consumenten en professionele gebruikers, en indien passend huisdieren en eigendommen, alsook in voorkomend geval van het milieu wordt gewaarborgd. In deze verordening worden ook voorschriften vastgesteld voor het vrije verkeer van producten die binnen het toepassingsgebied van deze verordening vallen, in de Unie.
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

### eu-machinery-directive-2006-42 p-f035a7b7ccec3d744a6c5cea (context by lk-f2dd1634-c6f5-4db4-b0f2-4d172df1b62e)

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

### eu-machinery-directive-2006-42 p-78ba41d93c7fd1f22faeee60 (cited by lk-f2dd1634-c6f5-4db4-b0f2-4d172df1b62e)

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

### eu-machinery-directive-2006-42 p-851996009f9512abcb30cabd (context by lk-f2dd1634-c6f5-4db4-b0f2-4d172df1b62e)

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

### arei-amendment-royal-decree-2026-07-20 p-3bcf1609e0e3e078d498675c (context by lk-f80cc073-a4e8-47f3-97b6-46ce22adef6a)

```text
Art. 35. In bijlage 3, boek 3, deel 7, hoofdstuk 7.1., afdeling 7.1.6., onderafdeling 7.1.6.6., punt a.1., van hetzelfde besluit, worden de volgende wijzigingen aangebracht:
1° in de tweede alinea worden de woorden "tabel 7.14." vervangen door de woorden "tabel 7.13.";
2° de tabel 7.14. wordt vernummerd en wordt de tabel 7.13.
```

### arei-amendment-royal-decree-2026-07-20 p-22a5f98a03a3ce1da345486c (cited by lk-f80cc073-a4e8-47f3-97b6-46ce22adef6a)

```text
Art. 36. Dit besluit treedt in werking op de eerste dag van de tweede maand na die waarin het is bekendgemaakt in het Belgisch Staatsblad.
```

### arei-amendment-royal-decree-2026-07-20 p-41f5adf44e85955ebb5413f0 (context by lk-f80cc073-a4e8-47f3-97b6-46ce22adef6a)

```text
Art. 37. De minister bevoegd voor Energie is belast met de uitvoering van dit besluit.
```

### arei-amendment-royal-decree-2026-07-20 p-bfaeccb55f4277291b4fa4c8 (context by lk-f80cc073-a4e8-47f3-97b6-46ce22adef6a)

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
Dossiernummer : 2026072009
Naar boven
Naar boven
```

### arei-amendment-royal-decree-2026-07-20 p-b0944917b2c6e77705a46f36 (cited by lk-f80cc073-a4e8-47f3-97b6-46ce22adef6a)

```text
Titel
2026005788
20 JULI 2026. - Koninklijk besluit tot wijziging van sommige delen van hoofdstuk 7.1. van het Boek 3, ingevoerd door het koninklijk besluit van 8 september 2019 tot vaststelling van Boek 1 betreffende de elektrische installaties op laagspanning en op zeer lage spanning, Boek 2 betreffende de elektrische installaties op hoogspanning en Boek 3 betreffende de installaties voor transmissie en distributie van elektrische energie
Bron: Economie, KMO, Middenstand en Energie
Publicatie: 10 augustus 2026
Nummer: 2026005788
bladzijde: 42221
Dossiernummer: 2026-07-20/09
Inwerkingtreding : 10 augustus 2026
Deze tekst wijzigt de volgende tekst:
2019014633
```

### arei-amendment-royal-decree-2026-07-20 p-b7b96ab846f77480066c904d (context by lk-f80cc073-a4e8-47f3-97b6-46ce22adef6a)

```text
Inhoudstafel
```

### arei-amendment-royal-decree-2026-07-20-gazette p-d98e891945eb14fc361af3fe (cited by lk-f80cc073-a4e8-47f3-97b6-46ce22adef6a)

```text
BELGISCH STAATSBLAD — 10.08.2026 — MONITEUR BELGE 42221
FEDERALE OVERHEIDSDIENST ECONOMIE, SERVICE PUBLIC FEDERAL ECONOMIE,
K.M.O., MIDDENSTAND EN ENERGIE P.M.E., CLASSES MOYENNES ET ENERGIE
[C − 2026/005788] [C − 2026/005788]
20 JULI 2026. — Koninklijk besluit tot wijziging van sommige delen 20 JUILLET 2026. — Arrêté royal modifiant certaines parties du
van hoofdstuk 7.1. van het Boek 3, ingevoerd door het koninklijk chapitre 7.1. du Livre 3, introduit par l’arrêté royal du
besluit van 8 september 2019 tot vaststelling van Boek 1 betref- 8 septembre 2019 établissant le Livre 1 sur les installations
fende de elektrische installaties op laagspanning en op zeer lage électriques à basse tension et à très basse tension, le Livre 2 sur les
spanning, Boek 2 betreffende de elektrische installaties op hoog- installations électriques à haute tension et le Livre 3 sur les
spanning en Boek 3 betreffende de installaties voor transmissie en installations pour le transport et la distribution de l’énergie
distributie van elektrische energie électrique
RAAD VAN STATE CONSEIL D’ÉTAT
afdeling Wetgeving section de législation
Eerste kamer Première chambre
De door de Minister van Energie op 25 juni 2026 ingediende La demande d’avis introduite le 25 juin 2026 par le Ministre de
aanvraag om advies over een ontwerp van koninklijk besluit ‘tot l’Energie, sur un projet d’arrêté royal ‘modifiant certaines parties du
wijziging van sommige delen van hoofdstuk 7.1. van het Boek 3, chapitre 7.1 du Livre 3, introduit par l’arrêté royal du 8 septembre 2019
ingevoerd door het koninklijk besluit van 8 september 2019 tot établissant le Livre 1 sur les installations électriques à basse tension et
vaststelling van Boek 1 betreffende de elektrische installaties op à très basse tension, le Livre 2 sur les installations électriques à haute
laagspanning en op zeer lage spanning, Boek 2 betreffende de tension et le Livre 3 sur les installations pour le transport et la
```

### arei-amendment-royal-decree-2026-07-20-gazette p-226a1e217a2fe787e9ba62ff (context by lk-f80cc073-a4e8-47f3-97b6-46ce22adef6a)

```text
elektrische installaties op hoogspanning en Boek 3 betreffende de distribution de l’énergie électrique’, portant le numéro 79.643/1 du rôle
installaties voor transmissie en distributie van elektrische energie’, de la section de législation du Conseil d’État, a été rayée du rôle le
ingeschreven op de rol van de afdeling Wetgeving van de Raad van 1er juillet 2026, conformément à l’article 84, § 5, des lois ‘sur le Conseil
State onder het nummer 79.643/1, werd op 1 juli 2026 van de rol d’État’, coordonnées le 12 janvier 1973.
afgevoerd, overeenkomstig artikel 84, § 5, van de wetten op de Raad
van State, gecoördineerd op 12 januari 1973.
20 JULI 2026. — Koninklijk besluit tot wijziging van sommige delen 20 JUILLET 2026. — Arrêté royal modifiant certaines parties du
van hoofdstuk 7.1. van het Boek 3, ingevoerd door het koninklijk chapitre 7.1. du Livre 3, introduit par l’arrêté royal du
besluit van 8 september 2019 tot vaststelling van Boek 1 betref- 8 septembre 2019 établissant le Livre 1 sur les installations
fende de elektrische installaties op laagspanning en op zeer lage électriques à basse tension et à très basse tension, le Livre 2 sur les
spanning, Boek 2 betreffende de elektrische installaties op hoog- installations électriques à haute tension et le Livre 3 sur les
spanning en Boek 3 betreffende de installaties voor transmissie en installations pour le transport et la distribution de l’énergie
distributie van elektrische energie électrique
FILIP, Koning der Belgen, PHILIPPE, Roi des Belges,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet. A tous, présents et à venir, Salut.
Gelet op de wet van 10 maart 1925 op de elektriciteitsvoorziening, Vu la loi du 10 mars 1925 sur les distributions d’énergie électrique,
```

### arei-amendment-royal-decree-2026-07-20-gazette p-81c620739cdf0c2d839fe3e1 (context by lk-f80cc073-a4e8-47f3-97b6-46ce22adef6a)

```text
Art. 35. In bijlage 3, boek 3, deel 7, hoofdstuk 7.1., afdeling 7.1.6., Art. 35. A l’annexe 3, livre 3, partie 7, chapitre 7.1., section 7.1.6.,
onderafdeling 7.1.6.6., punt a.1., van hetzelfde besluit, worden de sous-section 7.1.6.6., point a.1., du même arrêté, les modifications
volgende wijzigingen aangebracht: suivantes sont apportées :
1° in de tweede alinea worden de woorden “tabel 7.14.” vervangen 1° à l’alinéa 2, les mots « tableau 7.14. » sont remplacé par les mots «
door de woorden “tabel 7.13.”; tableau 7.13. » ;
2° de tabel 7.14. wordt vernummerd en wordt de tabel 7.13. 2° le tableau 7.14. est renuméroté et devient le tableau 7.13.
```

### arei-amendment-royal-decree-2026-07-20-gazette p-167b966a860b20681e9a22bf (cited by lk-f80cc073-a4e8-47f3-97b6-46ce22adef6a)

```text
Art. 36. Dit besluit treedt in werking op de eerste dag van de tweede Art. 36. Le présent arrêté entre en vigueur le premier jour du
maand na die waarin het is bekendgemaakt in het Belgisch Staatsblad. deuxième mois qui suit celui de sa publication au Moniteur belge.
```

### arei-amendment-royal-decree-2026-07-20-gazette p-28a2d0a14cf2585a762150c4 (context by lk-f80cc073-a4e8-47f3-97b6-46ce22adef6a)

```text
Art. 37. De minister bevoegd voor Energie is belast met de uitvoe- Art. 37. Le ministre qui a l’Energie dans ses attributions est chargé
ring van dit besluit. de l’exécution du présent arrêté.
Gegeven te Brussel, 20 juli 2026 Donné à Bruxelles, le 20 juillet 2026
FILIP PHILIPPE
Van Koningswege: Par le Roi :
De Minister van Energie, Le Ministre de l’Energie,
M. BIHET M. BIHET
*
FEDERALE OVERHEIDSDIENST BINNENLANDSE ZAKEN SERVICE PUBLIC FEDERAL INTERIEUR
[C − 2026/005796] [C − 2026/005796]
22 JULI 2026. — Ministerieel besluit houdende wijziging van het 22 JUILLET 2026. — Arrêté ministériel modifiant l’arrêté ministériel
ministerieel besluit van 14 juli 2026 betreffende de toekenning du 14 juillet 2026 relatif à l’octroi de l’aide financière de l’Etat en
van de financiële hulp van de Staat inzake verkeersveilig- matière de sécurité routière 2026. — Montant 2010 indexé octroyé
heid 2026. — Geïndexeerd bedrag 2010 toegekend aan de politie- aux zones de police
zones
De Minister van Veiligheid en Binnenlandse Zaken, Le Ministre de la Sécurité et de l’Intérieur,
Gelet op de wet van 6 december 2005 betreffende de verdeling van Vu la loi du 6 décembre 2005 relative à la répartition d’une partie des
een deel van de federale ontvangsten inzake verkeersveiligheid, recettes fédérales en matière de sécurité routière, modifiée par la loi du
gewijzigd bij de wet van 25 december 2016; 25 décembre 2016;
Gelet op het ministerieel besluit van 8 september 2009 betreffende de Vu l’arrêté ministériel du 8 septembre 2009 relatif à l’octroi de l’aide
```

