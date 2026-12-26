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
  "seconds": 16.7,
  "detail": "run by the remote factory executor at fab96d3f4713f2e276b58280821e393d667f6265"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 10.8,
  "detail": "run by the remote factory executor at fab96d3f4713f2e276b58280821e393d667f6265"
 }
]
```

## lk-e60271cd-d257-4fe5-a2a8-b4b890e0be39

- inputSha256: `673055777c5feec6bdd4ef051fbd9706d041bd810302ab7cdf8df2b80b0a00c7`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-c15c353d745fdc07e27fd082 (context), eu-machinery-regulation-2023-1230/p-cccdbacd32882910694754a1 (cited), eu-machinery-regulation-2023-1230/p-3c627a2ccb59779ce245ddb9 (context), eu-machinery-regulation-2023-1230/p-9b20d7c1cae891f341f9b7f8 (context), eu-machinery-regulation-2023-1230/p-204768b46726578da6f94b94 (cited), eu-machinery-regulation-2023-1230/p-4f462fe5560cb7231bccf53f (context), eu-machinery-regulation-2023-1230/p-ea6e049386eec56992ca7ab2 (cited), eu-machinery-regulation-2023-1230/p-9a18a603c35e4e8000788c41 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-e60271cd-d257-4fe5-a2a8-b4b890e0be39","kind":"reference","title":"Annex I specific conformity assessment pathways","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-cccdbacd32882910694754a1","quote":"Voor machines en verwante producten die in de in bijlage I, deel A, vermelde categorieën vallen, gelden de specifieke, in artikel 25, lid 2, genoemde conformiteitsbeoordelingsprocedures en voor machines en verwante producten die in de in bijlage I, deel B, vermelde categorieën vallen, gelden de specifieke, in artikel 25, lid 3, genoemde conformiteitsbeoordelingsprocedures."},{"id":"e2","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-204768b46726578da6f94b94","quote":"Fabrikanten of de in artikel 18 bedoelde natuurlijke personen of rechtspersonen passen een van de in de leden 2, 3 en 4 genoemde conformiteitsbeoordelingsprocedures toe."},{"id":"e3","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-ea6e049386eec56992ca7ab2","quote":"De artikelen 25 ter tot en met 25 sexies van deze verordening zijn alleen van toepassing tijdens de noodfase voor de interne markt die overeenkomstig artikel 18 van Verordening (EU) 2024/2747 is geactiveerd."}],"actor":{"text":"Manufacturer, or a natural or legal person referred to in Article 18 (who substantially modifies machinery or a related product), assessing the conformity assessment procedure","evidenceIds":["e1","e2"]},"action":{"text":"Use the specific Article 25(2) procedures for Annex I Part A and Article 25(3) procedures for Part B.","evidenceIds":["e1"]},"exceptions":[{"text":"The emergency procedures of Articles 25 ter to 25 sexies (including the Article 25 quater derogation from procedures that require a notified body) apply only during an internal market emergency phase activated under Article 18 of Regulation (EU) 2024/2747 (Article 25 bis(3)); Article 25 bis(1) and (2) also require a Commission implementing act and designation as crisis-relevant goods. Their application date and any activation were not checked.","evidenceIds":["e3"]}],"limitations":["Navigational or source-context reference only; not a standalone executable legal obligation. Check the operative text and applicable version.","General application of Regulation (EU) 2023/1230 is 20 January 2027, subject to exceptions and transitional provisions. Manufacturer duties are not automatically site employer duties. No executable rule.","LR5 improvement 2026-12-26: actor extended to the Article 18 person named in Article 25(1)-(3); the Article 25 bis limit on the emergency procedures added as an exception."]}
```

## lk-e62df074-dc75-4aad-bd4c-9eabbc713ffc

- inputSha256: `560302a8518f21423c54e2792c24990d4a0c67864bb5b9868ebbc2341a6b5cce`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-568d707fac43f00eb3ea2fca (context), eu-machinery-regulation-2023-1230/p-f30b86420c322dc46e54e22c (cited), eu-machinery-regulation-2023-1230/p-0cda06421fee36a750866d1a (context), eu-machinery-regulation-2023-1230/p-eb2dacab1225dd1cdf18d9f5 (context), eu-machinery-regulation-2023-1230/p-2bee6b0adce3fb4132cc4c12 (cited), eu-machinery-regulation-2023-1230/p-34d7ca322e8b09ca38fe3c7e (context), eu-machinery-regulation-2023-1230/p-071c4f0f1431045f864da891 (context), eu-machinery-regulation-2023-1230/p-e0997c81a3bb7aaf14b72f41 (cited), eu-machinery-regulation-2023-1230/p-1647c3661d5181b098282cca (context), eu-machinery-regulation-2023-1230/p-6d8be7600869dad41c8bf733 (context), eu-machinery-regulation-2023-1230/p-881ea47ad6e5f0df438c12d7 (cited), eu-machinery-regulation-2023-1230/p-d6a1a4ba6c326a940f10c3fb (context)

```json
{"schemaVersion":"1.1.0","id":"lk-e62df074-dc75-4aad-bd4c-9eabbc713ffc","kind":"obligation","title":"Machinery Regulation: interlocked guards for frequent access","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-f30b86420c322dc46e54e22c","quote":"Als frequente toegang te verwachten is, moeten beweegbare afschermingen met vergrendeling worden gebruikt."},{"id":"e2","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-2bee6b0adce3fb4132cc4c12","quote":"In afwijking van punt 1.3.8.1 is het bij motoren toegestaan dat de beweegbare afschermingen die de toegang tot de bewegende delen in het motorcompartiment afsluiten, niet in elkaar grijpen, op voorwaarde dat ze slechts kunnen worden geopend met behulp van een werktuig of sleutel of met een bedieningsorgaan vanaf de bestuurdersplaats, mits deze laatste zich in een volledig afgesloten en permanent vergrendelde cabine bevindt die verhindert dat niet-bevoegde personen toegang hebben."},{"id":"e3","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-e0997c81a3bb7aaf14b72f41","quote":"Machines en verwante producten waaraan risico’s in verband met de mobiliteit verbonden zijn, moeten aan alle in dit hoofdstuk opgenomen essentiële veiligheids- en gezondheidseisen voldoen"},{"id":"e4","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-881ea47ad6e5f0df438c12d7","quote":"De verplichtingen die zijn vervat in de essentiële veiligheids- en gezondheidseisen zijn alleen van toepassing indien het gevaar in kwestie bij de betrokken machine of het betrokken verwante product aanwezig is wanneer die machine of dat product op de door de fabrikant bedoelde wijze, dan wel in voorzienbare abnormale omstandigheden wordt gebruikt."},{"id":"e5","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-881ea47ad6e5f0df438c12d7","quote":"De in deze bijlage vermelde essentiële veiligheids- en gezondheidseisen zijn dwingend; gezien de stand van de techniek is het evenwel mogelijk dat de daarin gestelde doelen niet kunnen worden bereikt. In dat geval moeten die doelstellingen bij het ontwerp en de bouw van de machine of het verwante product zoveel mogelijk worden nagestreefd."}],"actor":{"text":"Manufacturer designing guards against moving transmission parts.","evidenceIds":["e1"]},"action":{"text":"Use movable interlocking guards where frequent access is expected.","evidenceIds":["e1"]},"conditions":[{"text":"Frequent access is expected; surrounding text concerns moving transmission parts.","evidenceIds":["e1"]},{"text":"Applies only where the hazard concerned is present when the machinery or related product is used as intended by the manufacturer or in foreseeable abnormal circumstances (Annex III Part B point 2).","evidenceIds":["e4"]}],"exceptions":[{"text":"For machinery or related products presenting hazards due to mobility (Annex III part 3), point 3.4.2 derogates from point 1.3.8.1 for engines: movable guards preventing access to the moving parts in the engine compartment need not be interlocked, provided they can be opened only by using a tool or key, or by a control located at the driving position where that position is in a fully enclosed cab that is permanently locked to prevent access by unauthorised persons.","evidenceIds":["e2","e3"]},{"text":"Where the state of the art does not allow the objective to be met, it must be pursued as far as possible in the design and construction of the machinery or related product (Annex III Part B point 3).","evidenceIds":["e5"]}],"limitations":["Unreviewed research from selected archived passages of P1-006; not exhaustive. Empty exceptions does not establish that none exist. Verify surrounding provisions, scope, role, applicable version and Belgian implementation before use.","Regulation (EU) 2023/1230 generally applies from 20 January 2027; exceptions, including crisis amendments and their effective dates, require separate verification. Do not equate manufacturer requirements with ordinary site employer duties.","LR5 improvement 2026-12-26: Annex III Part B points 2 and 3 (hazard present in intended or foreseeable abnormal use; objectives pursued as far as possible where the state of the art does not allow them to be met) added as a condition and an exception. The point 3.4.2 derogation for engine-compartment guards of machinery presenting hazards due to mobility is added as an exception."]}
```

## lk-e99b4080-19ea-447f-9962-4593dfde1da5

- inputSha256: `e73f164e5539356ed02a8d1c24c03ef616fefed38f1fd8e8b5acf4b286bde9e1`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-14bf2a541758b9d75ddae6c6 (context), eu-machinery-regulation-2023-1230/p-470c156abe3e23768e77bd1b (cited), eu-machinery-regulation-2023-1230/p-4023a7a952d2b92b682aefce (context), eu-machinery-regulation-2023-1230/p-5cfd5955a831fa874906bf0e (context), eu-machinery-regulation-2023-1230/p-6ce89b4a15961aac8fc30b2b (cited), eu-machinery-regulation-2023-1230/p-ca75f58fe122a5869e3a4a0d (context), eu-machinery-regulation-2023-1230/p-ba72fc77938e68cf91a9bcc3 (context), eu-machinery-regulation-2023-1230/p-817127f1b6d13ffc79ccd89e (cited), eu-machinery-regulation-2023-1230/p-e0d0a91bb6a3937aacdbac87 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-e99b4080-19ea-447f-9962-4593dfde1da5","kind":"obligation","title":"Regulation (EU) 2023/1230, Annex V Part B point 8 with Article 22(2): the EU declaration of incorporation states that the partly completed machinery must not be put into service until the final machinery is declared in conformity","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-470c156abe3e23768e77bd1b","quote":"Een verklaring dat de niet voltooide machine niet in bedrijf mag worden gesteld totdat de afgewerkte machine waarin zij zal worden ingebouwd, in overeenstemming met deze verordening is verklaard."},{"id":"e2","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-6ce89b4a15961aac8fc30b2b","quote":"De EU-inbouwverklaring komt qua structuur overeen met het in bijlage V, deel B, opgenomen model."},{"id":"e3","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-817127f1b6d13ffc79ccd89e","quote":"Wanneer in de in bijlage IV, deel B, beschreven technische documentatie is aangetoond dat een niet voltooide machine voldoet aan de relevante essentiële veiligheids- en gezondheidseisen van bijlage III, stellen fabrikanten de EU-inbouwverklaring op overeenkomstig artikel 22."}],"actor":{"text":"Manufacturer of partly completed machinery drawing up the EU declaration of incorporation.","evidenceIds":["e1","e3"]},"action":{"text":"Include a declaration that partly completed machinery must not be put into service until the final machinery into which it is incorporated has been declared in conformity with the regulation.","evidenceIds":["e1","e2"]},"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","General application of Regulation (EU) 2023/1230 is 20 January 2027, subject to exceptions and transitional provisions. Manufacturer duties are not automatically site employer duties. No executable rule.","Content requirement for the EU declaration of incorporation (Article 11(2), Article 22(2) and Annex V Part B point 8); the cited provisions do not themselves state a separate operative prohibition on putting partly completed machinery into service.","LR5 improvement 2026-12-26: kind changed from prohibition to obligation and title rewritten: the cited text is a required statement in the EU declaration of incorporation; Article 22(2) and Article 11(2) added as evidence."]}
```

## lk-ea2b1591-2682-4971-9af0-46b468fd748c

- inputSha256: `f63f7f47cef957b6d29d9b016ad4a85c4d551faba7c30dded46fd4116eafe82e`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-a4925c4bee0b782875a8f1d3 (context), eu-machinery-regulation-2023-1230/p-c3df66fcf0df5610ae4acf6b (cited), eu-machinery-regulation-2023-1230/p-59a6ba579520b939290b93d4 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-ea2b1591-2682-4971-9af0-46b468fd748c","kind":"definition","title":"Putting machinery into service","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-c3df66fcf0df5610ae4acf6b","quote":"“inbedrijfstelling”: eerste gebruik in de Unie van machines of verwante producten overeenkomstig het gebruiksdoel;"}],"actor":{"text":"Operator assessing machinery lifecycle events","evidenceIds":["e1"]},"action":{"text":"Treat the first use in the Union of machinery or a related product, in accordance with its intended purpose, as putting into service (Article 3, point 13).","evidenceIds":["e1"]},"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","General application of Regulation (EU) 2023/1230 is 20 January 2027, subject to exceptions and transitional provisions. Manufacturer duties are not automatically site employer duties. No executable rule.","LR5 improvement 2026-12-26: action now covers related products as well as machinery, as the definition states."]}
```

## lk-ec93ab98-5d19-4cf5-8e66-8a5e69b38645

- inputSha256: `84143407d6a0111708ca7d52a36845e1ab565da555b938dac33902d2ae9c8f24`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-071c4f0f1431045f864da891 (context), eu-machinery-regulation-2023-1230/p-e0997c81a3bb7aaf14b72f41 (cited), eu-machinery-regulation-2023-1230/p-1647c3661d5181b098282cca (context), eu-machinery-regulation-2023-1230/p-6d8be7600869dad41c8bf733 (context), eu-machinery-regulation-2023-1230/p-881ea47ad6e5f0df438c12d7 (cited), eu-machinery-regulation-2023-1230/p-d6a1a4ba6c326a940f10c3fb (context)

```json
{"schemaVersion":"1.1.0","id":"lk-ec93ab98-5d19-4cf5-8e66-8a5e69b38645","kind":"obligation","title":"Machinery Regulation: additional mobility requirements","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-e0997c81a3bb7aaf14b72f41","quote":"Machines en verwante producten waaraan risico’s in verband met de mobiliteit verbonden zijn, moeten aan alle in dit hoofdstuk opgenomen essentiële veiligheids- en gezondheidseisen voldoen"},{"id":"e2","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-881ea47ad6e5f0df438c12d7","quote":"De verplichtingen die zijn vervat in de essentiële veiligheids- en gezondheidseisen zijn alleen van toepassing indien het gevaar in kwestie bij de betrokken machine of het betrokken verwante product aanwezig is wanneer die machine of dat product op de door de fabrikant bedoelde wijze, dan wel in voorzienbare abnormale omstandigheden wordt gebruikt."},{"id":"e3","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-881ea47ad6e5f0df438c12d7","quote":"De in deze bijlage vermelde essentiële veiligheids- en gezondheidseisen zijn dwingend; gezien de stand van de techniek is het evenwel mogelijk dat de daarin gestelde doelen niet kunnen worden bereikt. In dat geval moeten die doelstellingen bij het ontwerp en de bouw van de machine of het verwante product zoveel mogelijk worden nagestreefd."}],"actor":{"text":"Manufacturer of machinery or related products presenting mobility risks.","evidenceIds":["e1"]},"action":{"text":"Meet the additional essential health and safety requirements in Annex III chapter 3.","evidenceIds":["e1"]},"conditions":[{"text":"Risks connected to mobility.","evidenceIds":["e1"]},{"text":"Applies only where the hazard concerned is present when the machinery or related product is used as intended by the manufacturer or in foreseeable abnormal circumstances (Annex III Part B point 2).","evidenceIds":["e2"]}],"exceptions":[{"text":"Where the state of the art does not allow the objective to be met, it must be pursued as far as possible in the design and construction of the machinery or related product (Annex III Part B point 3).","evidenceIds":["e3"]}],"limitations":["Unreviewed research from selected archived passages of P1-006; not exhaustive. Empty exceptions does not establish that none exist. Verify surrounding provisions, scope, role, applicable version and Belgian implementation before use.","Regulation (EU) 2023/1230 generally applies from 20 January 2027; exceptions, including crisis amendments and their effective dates, require separate verification. Do not equate manufacturer requirements with ordinary site employer duties.","LR5 improvement 2026-12-26: Annex III Part B points 2 and 3 (hazard present in intended or foreseeable abnormal use; objectives pursued as far as possible where the state of the art does not allow them to be met) added as a condition and an exception."]}
```

## lk-ed098e7f-61df-4e16-b9f0-d02e416e3a8b

- inputSha256: `6970bbc9d50820487cb3ba689ca133f9f06b2bd4164278256749a6298840b0bb`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-f1cf743e40b136bc2d0e9af5 (cited), eu-machinery-regulation-2023-1230/p-fc53959bd4cf97f1a57c02f1 (cited), eu-machinery-regulation-2023-1230/p-8c2baed394c540d0c3698fd5 (context), eu-machinery-regulation-2023-1230/p-6d8be7600869dad41c8bf733 (context), eu-machinery-regulation-2023-1230/p-881ea47ad6e5f0df438c12d7 (cited), eu-machinery-regulation-2023-1230/p-d6a1a4ba6c326a940f10c3fb (context), eu-machinery-regulation-2023-1230/p-e0e7c4d43016511e1fcd5b60 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-ed098e7f-61df-4e16-b9f0-d02e416e3a8b","kind":"exception","title":"Automatic-mode starting without intervention","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-fc53959bd4cf97f1a57c02f1","quote":"Bij machines of verwante producten die werken in automatische modus mag het in werking stellen, het opnieuw in werking stellen na een stilstand of het wijzigen van de bedrijfsomstandigheden, zonder interventie kunnen plaatsvinden als dit geen gevaarlijke situatie oplevert."},{"id":"e2","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-881ea47ad6e5f0df438c12d7","quote":"De verplichtingen die zijn vervat in de essentiële veiligheids- en gezondheidseisen zijn alleen van toepassing indien het gevaar in kwestie bij de betrokken machine of het betrokken verwante product aanwezig is wanneer die machine of dat product op de door de fabrikant bedoelde wijze, dan wel in voorzienbare abnormale omstandigheden wordt gebruikt."},{"id":"e3","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-881ea47ad6e5f0df438c12d7","quote":"De in deze bijlage vermelde essentiële veiligheids- en gezondheidseisen zijn dwingend; gezien de stand van de techniek is het evenwel mogelijk dat de daarin gestelde doelen niet kunnen worden bereikt. In dat geval moeten die doelstellingen bij het ontwerp en de bouw van de machine of het verwante product zoveel mogelijk worden nagestreefd."},{"id":"e4","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-f1cf743e40b136bc2d0e9af5","quote":"Het in werking stellen van de machine of het verwante product mag alleen geschieden door een opzettelijk verrichte handeling met een hiervoor bestemd bedieningsorgaan."}],"actor":{"text":"Manufacturer of machinery or related product within the scope of the cited provision","evidenceIds":["e1"]},"action":{"text":"Machinery or a related product working in automatic mode may start, restart after a stoppage or change operating conditions without intervention, instead of by a deliberate action on a control provided for the purpose (Annex III point 1.2.3, first paragraph), only where this does not lead to a hazardous situation.","evidenceIds":["e1","e4"]},"conditions":[{"text":"Automatic operating mode; no dangerous situation results.","evidenceIds":["e1"]},{"text":"Applies only where the hazard concerned is present when the machinery or related product is used as intended by the manufacturer or in foreseeable abnormal circumstances (Annex III Part B point 2).","evidenceIds":["e2"]}],"exceptions":[{"text":"Where the state of the art does not allow the objective to be met, it must be pursued as far as possible in the design and construction of the machinery or related product (Annex III Part B point 3).","evidenceIds":["e3"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","General application of Regulation (EU) 2023/1230 is 20 January 2027, subject to exceptions and transitional provisions. Manufacturer duties are not automatically site employer duties. No executable rule.","Qualifies the rule of Annex III point 1.2.3 that starting, restarting after a stoppage and significant changes in operating conditions are possible only by a deliberate action on a control provided for the purpose. No EXCEPTION_TO link: the repository holds no Regulation (EU) 2023/1230 record of that rule (lk-8a7b42c0-0c9d-4ad2-91b5-ade8b4e1000c states the Directive 2006/42/EC version).","LR5 improvement 2026-12-26: Annex III Part B points 2 and 3 (hazard present in intended or foreseeable abnormal use; objectives pursued as far as possible where the state of the art does not allow them to be met) added as a condition and an exception. The point 1.2.3 rule that this exception qualifies is quoted as context."]}
```

## lk-ee1ea712-b19b-4cdf-ac36-bc4b5c6e5f65

- inputSha256: `776fe37bf743c312ee47437196f83ce2cc7fd7e23ad6cb39bd2dee8c2b7f7dbb`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-9f2afd28412b0dcad3c3f6d7 (cited), eu-machinery-regulation-2023-1230/p-77bddf82d72443804e719841 (cited), eu-machinery-regulation-2023-1230/p-addd611650199f295220ac63 (context), eu-machinery-regulation-2023-1230/p-399e6c6ef5accefd2a2a9def (context), eu-machinery-regulation-2023-1230/p-ba72fc77938e68cf91a9bcc3 (context), eu-machinery-regulation-2023-1230/p-817127f1b6d13ffc79ccd89e (cited), eu-machinery-regulation-2023-1230/p-e0d0a91bb6a3937aacdbac87 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-ee1ea712-b19b-4cdf-ac36-bc4b5c6e5f65","kind":"obligation","title":"Partly completed machinery: assembly instructions stability conditions","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-77bddf82d72443804e719841","quote":"de voorwaarden waaronder de niet voltooide machine voldoet aan de stabiliteitseis tijdens gebruik, vervoer, montage en ontmanteling, alsmede wanneer deze buiten bedrijf is, tijdens tests en bij voorzienbare storingen;"},{"id":"e2","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-9f2afd28412b0dcad3c3f6d7","quote":"Iedere montagehandleiding moet, indien van toepassing, ten minste de volgende informatie bevatten:"},{"id":"e3","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-817127f1b6d13ffc79ccd89e","quote":"Fabrikanten zorgen ervoor dat de niet voltooide machine vergezeld gaat van de montagehandleiding in bijlage XI."}],"actor":{"text":"Manufacturer preparing assembly instructions for partly completed machinery","evidenceIds":["e1","e3"]},"action":{"text":"Specify conditions under which the partly completed machine meets stability requirements during use, transport, assembly, dismantling, out-of-service periods, testing and foreseeable failures.","evidenceIds":["e1"]},"conditions":[{"text":"Annex XI, point 2: the assembly instructions contain this information where applicable (\"indien van toepassing\"), as a minimum.","evidenceIds":["e2"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","General application of Regulation (EU) 2023/1230 is 20 January 2027, subject to exceptions and transitional provisions. Manufacturer duties are not automatically site employer duties. No executable rule.","LR5 improvement 2026-12-26: Article 11(7), which requires the partly completed machinery to be accompanied by the Annex XI assembly instructions, added as evidence for the actor."]}
```

## lk-f070391d-0a0c-41d9-b2d1-45b09f49a81a

- inputSha256: `1e2756c327554e248f34251b7b970b71042eee3342e535d76c1dc52857be2a99`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-34d7ca322e8b09ca38fe3c7e (context), eu-machinery-regulation-2023-1230/p-f9fb62bed67be6117885fb2c (cited), eu-machinery-regulation-2023-1230/p-f0dc3b14c6d2a25cd24c4bb3 (context), eu-machinery-regulation-2023-1230/p-6d8be7600869dad41c8bf733 (context), eu-machinery-regulation-2023-1230/p-881ea47ad6e5f0df438c12d7 (cited), eu-machinery-regulation-2023-1230/p-d6a1a4ba6c326a940f10c3fb (context)

```json
{"schemaVersion":"1.1.0","id":"lk-f070391d-0a0c-41d9-b2d1-45b09f49a81a","kind":"obligation","title":"Automatic charging safety of mobile machinery batteries","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-f9fb62bed67be6117885fb2c","quote":"De accu’s van mobiele machines of verwante producten, met inbegrip van autonome mobiele machines of verwante producten, die automatisch opladen, moeten zodanig zijn ontworpen dat gevaren als bedoeld in de punten 1.3.8.2 en 1.5.1, met inbegrip van risico’s van contact of aanrijding van de machine of het verwante product met een persoon of een andere machine of ander verwant product wanneer de machine autonoom naar het laadstation beweegt, worden voorkomen."},{"id":"e2","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-881ea47ad6e5f0df438c12d7","quote":"De verplichtingen die zijn vervat in de essentiële veiligheids- en gezondheidseisen zijn alleen van toepassing indien het gevaar in kwestie bij de betrokken machine of het betrokken verwante product aanwezig is wanneer die machine of dat product op de door de fabrikant bedoelde wijze, dan wel in voorzienbare abnormale omstandigheden wordt gebruikt."},{"id":"e3","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-881ea47ad6e5f0df438c12d7","quote":"De in deze bijlage vermelde essentiële veiligheids- en gezondheidseisen zijn dwingend; gezien de stand van de techniek is het evenwel mogelijk dat de daarin gestelde doelen niet kunnen worden bereikt. In dat geval moeten die doelstellingen bij het ontwerp en de bouw van de machine of het verwante product zoveel mogelijk worden nagestreefd."}],"actor":{"text":"Manufacturer of machinery or related product within the scope of the cited provision","evidenceIds":["e1"]},"action":{"text":"Design automatic charging batteries to prevent specified mechanical and electrical hazards, including contact or collision while moving autonomously to charging station.","evidenceIds":["e1"]},"conditions":[{"text":"Automatic charging of mobile machinery batteries.","evidenceIds":["e1"]},{"text":"Applies only where the hazard concerned is present when the machinery or related product is used as intended by the manufacturer or in foreseeable abnormal circumstances (Annex III Part B point 2).","evidenceIds":["e2"]}],"exceptions":[{"text":"Where the state of the art does not allow the objective to be met, it must be pursued as far as possible in the design and construction of the machinery or related product (Annex III Part B point 3).","evidenceIds":["e3"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","General application of Regulation (EU) 2023/1230 is 20 January 2027, subject to exceptions and transitional provisions. Manufacturer duties are not automatically site employer duties. No executable rule.","LR5 improvement 2026-12-26: Annex III Part B points 2 and 3 (hazard present in intended or foreseeable abnormal use; objectives pursued as far as possible where the state of the art does not allow them to be met) added as a condition and an exception."]}
```

## lk-f0f33183-f05b-46c7-b708-009f76659a0f

- inputSha256: `1eb80c4f6e5c48f04aa1d554804822f0f16a92e3db6295d6bf961c303b68dc78`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-66e9b21b2aecce1ee3e7ffb4 (context), eu-machinery-regulation-2023-1230/p-f35c1dd7ba5047ff85262872 (cited), eu-machinery-regulation-2023-1230/p-3d5eb110efd7488dd3ad4f43 (context), eu-machinery-regulation-2023-1230/p-6d8be7600869dad41c8bf733 (context), eu-machinery-regulation-2023-1230/p-881ea47ad6e5f0df438c12d7 (cited), eu-machinery-regulation-2023-1230/p-d6a1a4ba6c326a940f10c3fb (context)

```json
{"schemaVersion":"1.1.0","id":"lk-f0f33183-f05b-46c7-b708-009f76659a0f","kind":"obligation","title":"Regulation: fall protection anchorage points on person-lifting carriers","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-f35c1dd7ba5047ff85262872","quote":"Indien de in punt 1.5.15 bedoelde maatregelen niet voldoende zijn, moet de drager zijn uitgerust met voldoende passende verankeringspunten voor het aantal personen dat zich in de drager mag bevinden. De verankeringspunten moeten sterk genoeg zijn om de persoonlijke beschermingsmiddelen tegen vallen te bevestigen."},{"id":"e2","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-f35c1dd7ba5047ff85262872","quote":"Machines en verwante producten waaraan specifieke risico’s in verband met het heffen of hijsen van personen verbonden zijn, moeten aan alle in dit hoofdstuk opgenomen relevante essentiële veiligheids- en gezondheidseisen voldoen"},{"id":"e3","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-881ea47ad6e5f0df438c12d7","quote":"De verplichtingen die zijn vervat in de essentiële veiligheids- en gezondheidseisen zijn alleen van toepassing indien het gevaar in kwestie bij de betrokken machine of het betrokken verwante product aanwezig is wanneer die machine of dat product op de door de fabrikant bedoelde wijze, dan wel in voorzienbare abnormale omstandigheden wordt gebruikt."},{"id":"e4","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-881ea47ad6e5f0df438c12d7","quote":"De in deze bijlage vermelde essentiële veiligheids- en gezondheidseisen zijn dwingend; gezien de stand van de techniek is het evenwel mogelijk dat de daarin gestelde doelen niet kunnen worden bereikt. In dat geval moeten die doelstellingen bij het ontwerp en de bouw van de machine of het verwante product zoveel mogelijk worden nagestreefd."}],"actor":{"text":"Manufacturer of machinery or a related product presenting specific hazards due to the lifting of persons (Annex III part 6), with a carrier.","evidenceIds":["e1","e2"]},"action":{"text":"Provide sufficient suitable anchorage points for permitted occupants, strong enough to attach personal fall protection equipment, where measures under point 1.5.15 are insufficient.","evidenceIds":["e1"]},"conditions":[{"text":"Measures under point 1.5.15 insufficient.","evidenceIds":["e1"]},{"text":"Applies only where the hazard concerned is present when the machinery or related product is used as intended by the manufacturer or in foreseeable abnormal circumstances (Annex III Part B point 2).","evidenceIds":["e3"]}],"exceptions":[{"text":"Where the state of the art does not allow the objective to be met, it must be pursued as far as possible in the design and construction of the machinery or related product (Annex III Part B point 3).","evidenceIds":["e4"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","General application of Regulation (EU) 2023/1230 is 20 January 2027, subject to exceptions and transitional provisions. Manufacturer duties are not automatically site employer duties. No executable rule.","LR5 improvement 2026-12-26: Annex III Part B points 2 and 3 (hazard present in intended or foreseeable abnormal use; objectives pursued as far as possible where the state of the art does not allow them to be met) added as a condition and an exception. The actor now names the Annex III part 6 scope (machinery presenting hazards due to the lifting of persons)."]}
```

## lk-f24ebddc-9a0f-481e-9273-e02973ee3339

- inputSha256: `373441d9acf60e5535deead4259c0ee0908c5623cc36145a220c33cae7ac58e0`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-0cda06421fee36a750866d1a (context), eu-machinery-regulation-2023-1230/p-2447fa01fa269b432e343afd (cited), eu-machinery-regulation-2023-1230/p-43e3ec30a5b3d1ae82176111 (context), eu-machinery-regulation-2023-1230/p-6d8be7600869dad41c8bf733 (context), eu-machinery-regulation-2023-1230/p-881ea47ad6e5f0df438c12d7 (cited), eu-machinery-regulation-2023-1230/p-d6a1a4ba6c326a940f10c3fb (context)

```json
{"schemaVersion":"1.1.0","id":"lk-f24ebddc-9a0f-481e-9273-e02973ee3339","kind":"obligation","title":"Fixed guard retained fasteners","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-2447fa01fa269b432e343afd","quote":"Bij demontage moeten de bevestigingsmiddelen met de afschermingen of met de machine of het verwante product verbonden blijven."},{"id":"e2","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-881ea47ad6e5f0df438c12d7","quote":"De verplichtingen die zijn vervat in de essentiële veiligheids- en gezondheidseisen zijn alleen van toepassing indien het gevaar in kwestie bij de betrokken machine of het betrokken verwante product aanwezig is wanneer die machine of dat product op de door de fabrikant bedoelde wijze, dan wel in voorzienbare abnormale omstandigheden wordt gebruikt."},{"id":"e3","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-881ea47ad6e5f0df438c12d7","quote":"De in deze bijlage vermelde essentiële veiligheids- en gezondheidseisen zijn dwingend; gezien de stand van de techniek is het evenwel mogelijk dat de daarin gestelde doelen niet kunnen worden bereikt. In dat geval moeten die doelstellingen bij het ontwerp en de bouw van de machine of het verwante product zoveel mogelijk worden nagestreefd."}],"actor":{"text":"Manufacturer of machinery or related product within the scope of the cited provision","evidenceIds":["e1"]},"action":{"text":"Ensure fastening systems remain attached to guards or machinery when guards are removed.","evidenceIds":["e1"]},"conditions":[{"text":"Removal of fixed guards; read preceding fixed-guard provision.","evidenceIds":["e1"]},{"text":"Applies only where the hazard concerned is present when the machinery or related product is used as intended by the manufacturer or in foreseeable abnormal circumstances (Annex III Part B point 2).","evidenceIds":["e2"]}],"exceptions":[{"text":"Where the state of the art does not allow the objective to be met, it must be pursued as far as possible in the design and construction of the machinery or related product (Annex III Part B point 3).","evidenceIds":["e3"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","General application of Regulation (EU) 2023/1230 is 20 January 2027, subject to exceptions and transitional provisions. Manufacturer duties are not automatically site employer duties. No executable rule.","LR5 improvement 2026-12-26: Annex III Part B points 2 and 3 (hazard present in intended or foreseeable abnormal use; objectives pursued as far as possible where the state of the art does not allow them to be met) added as a condition and an exception."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### eu-machinery-regulation-2023-1230 p-c15c353d745fdc07e27fd082 (context by lk-e60271cd-d257-4fe5-a2a8-b4b890e0be39)

```text
Artikel 5
Bescherming van personen tijdens de installatie of het gebruik van machines of verwante producten
De lidstaten kunnen eisen vaststellen om de bescherming van personen, onder wie werknemers, te waarborgen bij de installatie of het gebruik van machines of verwante producten, mits machines of verwante producten op grond van dergelijke voorschriften niet kunnen worden gewijzigd op een manier die niet in overeenstemming is met deze verordening.
```

### eu-machinery-regulation-2023-1230 p-cccdbacd32882910694754a1 (cited by lk-e60271cd-d257-4fe5-a2a8-b4b890e0be39)

```text
Artikel 6
In bijlage I vermelde categorieën machines en verwante producten waarvoor specifieke conformiteitsbeoordelingsprocedures gelden
1.
Voor machines en verwante producten die in de in bijlage I, deel A, vermelde categorieën vallen, gelden de specifieke, in artikel 25, lid 2, genoemde conformiteitsbeoordelingsprocedures en voor machines en verwante producten die in de in bijlage I, deel B, vermelde categorieën vallen, gelden de specifieke, in artikel 25, lid 3, genoemde conformiteitsbeoordelingsprocedures.
2.
Overeenkomstig artikel 47 is de Commissie bevoegd, na raadpleging van de betrokken belanghebbenden, gedelegeerde handelingen vast te stellen om bijlage I, in het licht van technische vooruitgang, nieuwe kennis of nieuw wetenschappelijk bewijs en overeenkomstig de in de leden 4, 5 en 7 van dit artikel genoemde criteria en procedures, te wijzigen door een nieuwe categorie machines of verwante producten aan de lijst van categorieën machines of verwante producten in bijlage I toe te voegen of een bestaande categorie machines of verwante producten van die lijst te schrappen, of een categorie machines of verwante producten van een deel van bijlage I naar een ander deel van die bijlage te verplaatsen.
3.
Alvorens een gedelegeerde handeling vast te stellen, wint de Commissie overeenkomstig artikel 47, lid 4, het advies in van deskundigen in de relevante deskundigengroep.
4.
De Commissie beoordeelt de ernst van het intrinsieke potentiële risico dat een categorie machines of verwante producten oplevert om te bepalen of die categorie machines of verwante producten aan bijlage I moet worden toegevoegd dan wel of die categorie machines of verwante producten uit bijlage I moet worden geschrapt. Die beoordeling wordt uitgevoerd op basis van een combinatie van de kans op schade en de ernst van die schade.
Bij het bepalen van de kans op schade en de ernst daarvan wordt in voorkomend geval rekening gehouden met de volgende criteria:
a)
de aard van het gevaar dat intrinsiek is aan de functie van de categorie machines of verwante producten, rekening houdend met het beoogde gebruik en enig redelijkerwijs voorzienbaar verkeerd gebruik;
b)
de ernst van de schade die een persoon zou lijden, met inbegrip van de mate waarin die schade omkeerbaar is;
c)
het aantal potentieel door de schade getroffen personen;
d)
de frequentie en de duur van de blootstelling aan het gevaar waaraan een persoon bij het beoogde gebruik of elk redelijkerwijs voorzienbaar verkeerd gebruik van de categorie machines of verwante producten zou worden blootgesteld;
e)
```

### eu-machinery-regulation-2023-1230 p-3c627a2ccb59779ce245ddb9 (context by lk-e60271cd-d257-4fe5-a2a8-b4b890e0be39)

```text
de mogelijkheden om schade te voorkomen of te beperken;
f)
in het geval van veiligheidscomponenten, de waarschijnlijkheid van ernstige gevolgen voor de veiligheid van de aan schade blootgestelde personen ingeval de veiligheidscomponenten uitvallen.
5.
Bij het uitvoeren van de in lid 4 bedoelde beoordeling houdt de Commissie rekening met de volgende elementen:
a)
vermeldingen van in het verleden veroorzaakte schade door machines of verwante producten die werden gebruikt voor hun beoogde doel of als gevolg van een redelijkerwijs voorzienbaar verkeerd gebruik;
b)
informatie over veiligheidsgebreken die tijdens het markttoezicht aan het licht zijn gekomen, en materiaal dat mogelijk beschikbaar is in de door de Commissie beheerde informatiesystemen;
c)
informatie over bekende ongevallen en ernstige bijna-ongevallen (“close calls”), met inbegrip van de kenmerken van die ongevallen of bijna-ongevallen;
d)
gegevens over door de machine of het verwante product veroorzaakte ongelukken of schade aan de gezondheid voor minimum de voorgaande vier jaar, met name informatie verkregen uit onder meer het informatie- en communicatiesysteem voor markttoezicht (Information and Communication System on Market Surveillance - ICSMS), vrijwaringsclausules, het systeem voor snelle waarschuwingen Safety Gate, de Europese letseldatabank (European Injury Database - EU-IDB), de Europese statistieken over arbeidsongevallen (European Statistics on Accidents at Work - ESAW) van Eurostat en de groep voor administratieve samenwerking inzake machines (Machinery Administrative Cooperation Group - AdCo).
Naast de punten a) tot en met d) van dit lid houdt de Commissie rekening met alle andere beschikbare informatie die relevant is voor de in lid 4 bedoelde beoordeling.
6.
De in lid 5, punten a) tot en met d), bedoelde gegevens en informatie worden door de lidstaten verstrekt overeenkomstig lid 9.
7.
Een categorie machines of verwante producten wordt opgenomen in bijlage I, deel A, indien deze volgens de in lid 4 bedoelde beoordeling en rekening houdend met de beschikbare informatie, met inbegrip van de in lid 5 bedoelde gegevens, een ernstig intrinsiek potentieel risico oplevert en indien aan een of meer van de volgende voorwaarden is voldaan:
a)
er is een gebrek aan geharmoniseerde normen of gemeenschappelijke specificaties met betrekking tot de relevante essentiële gezondheids- en veiligheidseisen;
```

### eu-machinery-regulation-2023-1230 p-9b20d7c1cae891f341f9b7f8 (context by lk-e60271cd-d257-4fe5-a2a8-b4b890e0be39)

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

### eu-machinery-regulation-2023-1230 p-204768b46726578da6f94b94 (cited by lk-e60271cd-d257-4fe5-a2a8-b4b890e0be39)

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

### eu-machinery-regulation-2023-1230 p-4f462fe5560cb7231bccf53f (context by lk-e60271cd-d257-4fe5-a2a8-b4b890e0be39)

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

### eu-machinery-regulation-2023-1230 p-ea6e049386eec56992ca7ab2 (cited by lk-e60271cd-d257-4fe5-a2a8-b4b890e0be39)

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

### eu-machinery-regulation-2023-1230 p-9a18a603c35e4e8000788c41 (context by lk-e60271cd-d257-4fe5-a2a8-b4b890e0be39)

```text
Artikel 25 quater, lid 7, van deze verordening is echter zowel van toepassing tijdens de noodfase voor de interne markt als na het verstrijken of deactiveren ervan.
4.
De Commissie kan uitvoeringshandelingen vaststellen met betrekking tot de te nemen corrigerende of beperkende maatregelen, de te volgen procedures en de specifieke etiketterings- en traceerbaarheidsvoorschriften ten aanzien van machines en verwante producten die, overeenkomstig artikel 25 quater en artikel 25 quinquies, in de handel zijn gebracht of in bedrijf zijn gesteld. Die uitvoeringshandelingen worden volgens de in artikel 48, lid 3, bedoelde onderzoeksprocedure vastgesteld.
```

### eu-machinery-regulation-2023-1230 p-568d707fac43f00eb3ea2fca (context by lk-e62df074-dc75-4aad-bd4c-9eabbc713ffc)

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

### eu-machinery-regulation-2023-1230 p-f30b86420c322dc46e54e22c (cited by lk-e62df074-dc75-4aad-bd4c-9eabbc713ffc)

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

### eu-machinery-regulation-2023-1230 p-0cda06421fee36a750866d1a (context by lk-e62df074-dc75-4aad-bd4c-9eabbc713ffc, lk-f24ebddc-9a0f-481e-9273-e02973ee3339)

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

### eu-machinery-regulation-2023-1230 p-eb2dacab1225dd1cdf18d9f5 (context by lk-e62df074-dc75-4aad-bd4c-9eabbc713ffc)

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

### eu-machinery-regulation-2023-1230 p-2bee6b0adce3fb4132cc4c12 (cited by lk-e62df074-dc75-4aad-bd4c-9eabbc713ffc)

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

### eu-machinery-regulation-2023-1230 p-34d7ca322e8b09ca38fe3c7e (context by lk-e62df074-dc75-4aad-bd4c-9eabbc713ffc, lk-f070391d-0a0c-41d9-b2d1-45b09f49a81a)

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

### eu-machinery-regulation-2023-1230 p-071c4f0f1431045f864da891 (context by lk-e62df074-dc75-4aad-bd4c-9eabbc713ffc, lk-ec93ab98-5d19-4cf5-8e66-8a5e69b38645)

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

### eu-machinery-regulation-2023-1230 p-e0997c81a3bb7aaf14b72f41 (cited by lk-e62df074-dc75-4aad-bd4c-9eabbc713ffc, lk-ec93ab98-5d19-4cf5-8e66-8a5e69b38645)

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

### eu-machinery-regulation-2023-1230 p-1647c3661d5181b098282cca (context by lk-e62df074-dc75-4aad-bd4c-9eabbc713ffc, lk-ec93ab98-5d19-4cf5-8e66-8a5e69b38645)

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

### eu-machinery-regulation-2023-1230 p-6d8be7600869dad41c8bf733 (context by lk-e62df074-dc75-4aad-bd4c-9eabbc713ffc, lk-ec93ab98-5d19-4cf5-8e66-8a5e69b38645, lk-ed098e7f-61df-4e16-b9f0-d02e416e3a8b, lk-f070391d-0a0c-41d9-b2d1-45b09f49a81a, lk-f0f33183-f05b-46c7-b708-009f76659a0f, lk-f24ebddc-9a0f-481e-9273-e02973ee3339)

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

### eu-machinery-regulation-2023-1230 p-881ea47ad6e5f0df438c12d7 (cited by lk-e62df074-dc75-4aad-bd4c-9eabbc713ffc, lk-ec93ab98-5d19-4cf5-8e66-8a5e69b38645, lk-ed098e7f-61df-4e16-b9f0-d02e416e3a8b, lk-f070391d-0a0c-41d9-b2d1-45b09f49a81a, lk-f0f33183-f05b-46c7-b708-009f76659a0f, lk-f24ebddc-9a0f-481e-9273-e02973ee3339)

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

### eu-machinery-regulation-2023-1230 p-d6a1a4ba6c326a940f10c3fb (context by lk-e62df074-dc75-4aad-bd4c-9eabbc713ffc, lk-ec93ab98-5d19-4cf5-8e66-8a5e69b38645, lk-ed098e7f-61df-4e16-b9f0-d02e416e3a8b, lk-f070391d-0a0c-41d9-b2d1-45b09f49a81a, lk-f0f33183-f05b-46c7-b708-009f76659a0f, lk-f24ebddc-9a0f-481e-9273-e02973ee3339)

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

### eu-machinery-regulation-2023-1230 p-14bf2a541758b9d75ddae6c6 (context by lk-e99b4080-19ea-447f-9962-4593dfde1da5)

```text
Aanvullende informatie:
Ondertekend voor en namens: …
(plaats en datum van afgifte):
(naam, functie) (handtekening):
DEEL B
EU-inbouwverklaring betreffende niet voltooide machines nr. … ( 7 )
De inbouwverklaring bevat de volgende gegevens:
1.
Niet voltooide machine (product, type, model, partij of serienummer).
2.
Naam en adres van de fabrikant en, indien van toepassing, de gemachtigde van de fabrikant.
3.
Deze inbouwverklaring wordt op geheel eigen verantwoording van de fabrikant verstrekt.
4.
Voorwerp van de verklaring (beschrijving aan de hand waarvan de niet voltooide machine kan worden getraceerd: deze kan, indien nodig voor de identificatie van de niet voltooide machine, een voldoende duidelijke afbeelding in kleur omvatten).
5.
Een zin om te verklaren welke essentiële gezondheids- en veiligheidseisen van bijlage III bij Verordening (EU) 2023/1230 van het Europees Parlement en de Raad ( 8 ) toegepast en vervuld zijn, waarin wordt vermeld dat de relevante technische documenten overeenkomstig bijlage IV, deel B, zijn opgesteld, alsmede in voorkomend geval een conformiteitsverklaring van de niet voltooide machine met andere toepasselijke harmonisatiewetgeving van de Unie.
6.
Referentiegegevens van de in artikel 20, lid 1, bedoelde geharmoniseerde normen of de door de Commissie overeenkomstig artikel 20, lid 3, vastgestelde gemeenschappelijke specificaties die werden toegepast, met vermelding van de datum van de norm of gemeenschappelijke specificatie, of andere technische specificaties waarop de conformiteitsverklaring betrekking heeft, met vermelding van de datum van de desbetreffende specificatie. Bij gedeeltelijk toegepaste geharmoniseerde normen of gemeenschappelijke specificaties moet in de EU-inbouwverklaring worden gespecificeerd welke delen werden toegepast.
7.
```

### eu-machinery-regulation-2023-1230 p-470c156abe3e23768e77bd1b (cited by lk-e99b4080-19ea-447f-9962-4593dfde1da5)

```text
Een verbintenis om de relevante informatie over deze niet voltooide machine door te geven indien de nationale autoriteiten daar een met redenen omkleed verzoek toe doen. Deze verbintenis moet ook een vermelding bevatten van de wijze van doorgifte en moet de intellectuele-eigendomsrechten van de fabrikant van de niet voltooide machine onverlet laten.
8.
Een verklaring dat de niet voltooide machine niet in bedrijf mag worden gesteld totdat de afgewerkte machine waarin zij zal worden ingebouwd, in overeenstemming met deze verordening is verklaard.
9.
Aanvullende informatie:
Ondertekend voor en namens: …
(plaats en datum van afgifte):
(naam, functie) (handtekening):
BIJLAGE VI
INTERNE PRODUCTIECONTROLE
(Module A)
1.
Met “interne productiecontrole” wordt de conformiteitsbeoordelingsprocedure bedoeld waarbij de fabrikant de verplichtingen in de punten 2, 3 en 4 nakomt en op geheel eigen verantwoording garandeert en verklaart dat de machine of het verwante product in kwestie voldoet aan de toepasselijke eisen van deze verordening.
2.
Technische documentatie
De fabrikant moet de technische documentatie opstellen die is beschreven in bijlage IV, deel A.
3.
Fabricage
De fabrikant moet alle nodige maatregelen nemen om ervoor te zorgen dat het fabricage- en controleproces waarborgt dat de vervaardigde machine of het vervaardigde verwante product conform is met de in punt 2 bedoelde technische documentatie en met de toepasselijke eisen van deze verordening.
4.
```

### eu-machinery-regulation-2023-1230 p-4023a7a952d2b92b682aefce (context by lk-e99b4080-19ea-447f-9962-4593dfde1da5)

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

### eu-machinery-regulation-2023-1230 p-5cfd5955a831fa874906bf0e (context by lk-e99b4080-19ea-447f-9962-4593dfde1da5)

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

### eu-machinery-regulation-2023-1230 p-6ce89b4a15961aac8fc30b2b (cited by lk-e99b4080-19ea-447f-9962-4593dfde1da5)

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

### eu-machinery-regulation-2023-1230 p-ca75f58fe122a5869e3a4a0d (context by lk-e99b4080-19ea-447f-9962-4593dfde1da5)

```text
Artikel 23
Algemene beginselen van de CE-markering
De CE-markering is onderworpen aan de algemene beginselen die zijn vastgesteld in artikel 30 van Verordening (EG) nr. 765/2008.
```

### eu-machinery-regulation-2023-1230 p-ba72fc77938e68cf91a9bcc3 (context by lk-e99b4080-19ea-447f-9962-4593dfde1da5, lk-ee1ea712-b19b-4cdf-ac36-bc4b5c6e5f65)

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

### eu-machinery-regulation-2023-1230 p-817127f1b6d13ffc79ccd89e (cited by lk-e99b4080-19ea-447f-9962-4593dfde1da5, lk-ee1ea712-b19b-4cdf-ac36-bc4b5c6e5f65)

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

### eu-machinery-regulation-2023-1230 p-e0d0a91bb6a3937aacdbac87 (context by lk-e99b4080-19ea-447f-9962-4593dfde1da5, lk-ee1ea712-b19b-4cdf-ac36-bc4b5c6e5f65)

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

### eu-machinery-regulation-2023-1230 p-a4925c4bee0b782875a8f1d3 (context by lk-ea2b1591-2682-4971-9af0-46b468fd748c)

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

### eu-machinery-regulation-2023-1230 p-c3df66fcf0df5610ae4acf6b (cited by lk-ea2b1591-2682-4971-9af0-46b468fd748c)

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

### eu-machinery-regulation-2023-1230 p-59a6ba579520b939290b93d4 (context by lk-ea2b1591-2682-4971-9af0-46b468fd748c)

```text
“gemachtigde”: in de Unie gevestigde natuurlijke persoon of rechtspersoon die schriftelijk door de fabrikant is gemachtigd om namens de fabrikant specifieke taken te vervullen;
20)
“importeur”: in de Unie gevestigde natuurlijke persoon of rechtspersoon die een product dat binnen het toepassingsgebied van deze verordening valt, uit een derde land in de Unie in de handel brengt;
21)
“distributeur”: andere natuurlijke persoon of rechtspersoon in de toeleveringsketen dan de fabrikant of de importeur, die een product dat binnen het toepassingsgebied van deze verordening valt, op de markt aanbiedt;
22)
“marktdeelnemer”: de fabrikant, de gemachtigde, de importeur of de distributeur;
23)
“technische specificaties”: document dat technische eisen voorschrijft waaraan producten die binnen het toepassingsgebied van deze verordening vallen, moeten voldoen;
24)
“geharmoniseerde norm”: geharmoniseerde norm zoals gedefinieerd in artikel 2, punt 1, c), van Verordening (EU) nr. 1025/2012;
25)
“CE-markering”: markering waarmee de fabrikant aangeeft dat een machine of een verwant product in overeenstemming is met alle toepasselijke eisen van de harmonisatiewetgeving van de Unie die in het aanbrengen ervan voorziet;
26)
“accreditatie”: accreditatie als gedefinieerd in artikel 2, punt 10, van Verordening (EG) nr. 765/2008;
27)
“nationale accreditatie-instantie”: nationale accreditatie-instantie zoals gedefinieerd in artikel 2, punt 11, van Verordening (EG) nr. 765/2008;
28)
“conformiteitsbeoordeling”: proces waarmee wordt aangetoond of machines of verwante producten voldoen aan de toepasselijke essentiële gezondheids- en veiligheidseisen in deze verordening;
29)
```

### eu-machinery-regulation-2023-1230 p-f1cf743e40b136bc2d0e9af5 (cited by lk-ed098e7f-61df-4e16-b9f0-d02e416e3a8b)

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

### eu-machinery-regulation-2023-1230 p-fc53959bd4cf97f1a57c02f1 (cited by lk-ed098e7f-61df-4e16-b9f0-d02e416e3a8b)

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

### eu-machinery-regulation-2023-1230 p-8c2baed394c540d0c3698fd5 (context by lk-ed098e7f-61df-4e16-b9f0-d02e416e3a8b)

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

### eu-machinery-regulation-2023-1230 p-e0e7c4d43016511e1fcd5b60 (context by lk-ed098e7f-61df-4e16-b9f0-d02e416e3a8b)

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

### eu-machinery-regulation-2023-1230 p-9f2afd28412b0dcad3c3f6d7 (cited by lk-ee1ea712-b19b-4cdf-ac36-bc4b5c6e5f65)

```text
4.
Keuring
Een door de fabrikant gekozen aangemelde instantie moet de nodige onderzoeken en tests verrichten of laten verrichten als omschreven in de desbetreffende geharmoniseerde normen en/of gemeenschappelijke specificaties, of gelijkwaardige tests, om te controleren of de machine of het verwante product voldoet aan de toepasselijke essentiële gezondheids- en veiligheidseisen in bijlage III bij deze richtlijn. Indien er geen geharmoniseerde normen en/of gemeenschappelijke specificaties zijn, moet de aangemelde instantie in kwestie over de te verrichten passende tests beslissen.
De aangemelde instantie moet een certificaat afgeven voor de verrichte onderzoeken en tests en haar identificatienummer aanbrengen op de goedgekeurde machine of het verwante product, of dit onder haar verantwoordelijkheid laten aanbrengen.
De fabrikant moet tot ten minste tien jaar na het in de handel brengen van de machine of het verwante product de certificaten ter beschikking houden van de desbetreffende nationale autoriteiten.
5.
CE-markering en EU-conformiteitsverklaring
5.1. De fabrikant moet de in artikel 10, lid 2, omschreven vereiste CE-markering, alsmede, onder verantwoordelijkheid van in punt 4 bedoelde aangemelde instantie, het identificatienummer van die instantie aanbrengen op de machine die of het verwante product dat voldoet aan de toepasselijke essentiële gezondheids- en veiligheidseisen in bijlage III.
5.2. De fabrikant moet een schriftelijke EU-conformiteitsverklaring opstellen en deze verklaring tot ten minste tien jaar na het in de handel brengen of in bedrijf stellen van de machine of het verwante product ter beschikking van de nationale autoriteiten houden. In de EU-conformiteitsverklaring moet worden aangegeven op welke machine of welk verwant product de verklaring betrekking heeft.
Een kopie van de EU-conformiteitsverklaring moet aan de relevante autoriteiten worden verstrekt indien zij daarom verzoeken.
6.
Gemachtigde
De in de punten 2.1 en 5 vervatte verplichtingen van de fabrikant kunnen worden vervuld door een gemachtigde die namens en onder verantwoordelijkheid van de fabrikant handelt, op voorwaarde dat die verplichtingen in het mandaat zijn gespecificeerd.
BIJLAGE XI
MONTAGEHANDLEIDING VOOR NIET VOLTOOIDE MACHINES
1. De montagehandleiding voor niet voltooide machines moet een beschrijving bevatten van de voorwaarden waaraan moet worden voldaan om ervoor te zorgen dat de niet voltooide machine correct in de machine of andere niet voltooide machine of uitrusting wordt ingebouwd en dat de machine of andere niet voltooide machine of uitrusting waarin de niet voltooide machine is ingebouwd de gezondheid en veiligheid van personen en, in voorkomend geval, huisdieren en eigendommen en, indien van toepassing, het milieu niet in gevaar brengt.
2. De handleiding moet relevante informatie bevatten die moet worden gebruikt in de gebruiksaanwijzing van de machine of de andere niet voltooide machine of uitrusting waarin de niet voltooide machine moet worden gemonteerd. Iedere montagehandleiding moet, indien van toepassing, ten minste de volgende informatie bevatten:
a)
een algemene beschrijving van de niet voltooide machine;
b)
```

### eu-machinery-regulation-2023-1230 p-77bddf82d72443804e719841 (cited by lk-ee1ea712-b19b-4cdf-ac36-bc4b5c6e5f65)

```text
de tekeningen, schema’s, beschrijvingen en toelichtingen die nodig zijn om de niet voltooide machine in te bouwen in de afgewerkte machine, die te onderhouden en te repareren en om de correcte werking ervan te controleren;
c)
waarschuwingen betreffende te ontraden gebruik van de niet voltooide machine dat, naar uit ervaring is gebleken, van de machine kan worden gemaakt;
d)
instructies voor de montage, installatie en aansluiting van de machine, met inbegrip van tekeningen, schema’s en de bevestigingsmiddelen, en aanduiding van het chassis of de installatie waarop de niet voltooide machine moet worden gemonteerd;
e)
informatie over lawaai of trillingen die door het inbouwen waarschijnlijk zullen afnemen;
f)
informatie over de essentiële gezondheids- en veiligheidseisen in bijlage III die op de niet voltooide machine van toepassing zijn;
g)
de essentiële kenmerken van de gereedschappen die op de niet voltooide machine kunnen worden gemonteerd;
h)
de voorwaarden waaronder de niet voltooide machine voldoet aan de stabiliteitseis tijdens gebruik, vervoer, montage en ontmanteling, alsmede wanneer deze buiten bedrijf is, tijdens tests en bij voorzienbare storingen;
i)
instructies met het oog op het veilig vervoeren, verplaatsen en opslaan van de niet voltooide machine, met vermelding van de massa en de verschillende onderdelen ervan, indien deze regelmatig afzonderlijk moeten worden vervoerd;
j)
de te volgen werkwijze bij ongevallen of storingen; indien het optreden van een blokkering waarschijnlijk is, de werkwijze om de blokkering van de uitrusting zonder risico te verhelpen;
k)
de beschrijving van de afstellings- en onderhoudswerkzaamheden die de gebruiker moet verrichten alsook het in acht te nemen preventieve onderhoud waarbij rekening moet worden gehouden met het ontwerp;
l)
```

### eu-machinery-regulation-2023-1230 p-addd611650199f295220ac63 (context by lk-ee1ea712-b19b-4cdf-ac36-bc4b5c6e5f65)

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

### eu-machinery-regulation-2023-1230 p-399e6c6ef5accefd2a2a9def (context by lk-ee1ea712-b19b-4cdf-ac36-bc4b5c6e5f65)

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

### eu-machinery-regulation-2023-1230 p-f9fb62bed67be6117885fb2c (cited by lk-f070391d-0a0c-41d9-b2d1-45b09f49a81a)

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

### eu-machinery-regulation-2023-1230 p-f0dc3b14c6d2a25cd24c4bb3 (context by lk-f070391d-0a0c-41d9-b2d1-45b09f49a81a)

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

### eu-machinery-regulation-2023-1230 p-66e9b21b2aecce1ee3e7ffb4 (context by lk-f0f33183-f05b-46c7-b708-009f76659a0f)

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

### eu-machinery-regulation-2023-1230 p-f35c1dd7ba5047ff85262872 (cited by lk-f0f33183-f05b-46c7-b708-009f76659a0f)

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

### eu-machinery-regulation-2023-1230 p-3d5eb110efd7488dd3ad4f43 (context by lk-f0f33183-f05b-46c7-b708-009f76659a0f)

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

### eu-machinery-regulation-2023-1230 p-2447fa01fa269b432e343afd (cited by lk-f24ebddc-9a0f-481e-9273-e02973ee3339)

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

### eu-machinery-regulation-2023-1230 p-43e3ec30a5b3d1ae82176111 (context by lk-f24ebddc-9a0f-481e-9273-e02973ee3339)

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

