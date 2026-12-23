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
  "seconds": 13.9,
  "detail": "run by the remote factory executor at 4bb247056439eb4027882cbb19ec8263be83c099"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.6,
  "detail": "run by the remote factory executor at 4bb247056439eb4027882cbb19ec8263be83c099"
 }
]
```

## lk-a81f3b7c-c7b1-48d3-9a2e-b7c1d9a30002

- inputSha256: `5ee8b1ca41021ac9499cdd2fec8f144f57f26fa178bf39d8472484f381f211e5`
- dependencyDigests: `{}`
- passages: eu-cyber-resilience-act-2024-2847/p-3127a5830a523b22f2b56ef4 (context), eu-cyber-resilience-act-2024-2847/p-c8c6a2a7b7f4ca0d2a5813e5 (cited), eu-cyber-resilience-act-2024-2847/p-548a313d2e8b270ceb546eb7 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-a81f3b7c-c7b1-48d3-9a2e-b7c1d9a30002","kind":"obligation","title":"CRA residual general product safety coverage","jurisdiction":"EU","regulatoryIds":["REG-08eb28ef-900f-4ffa-bde0-51784be06bad"],"evidence":[{"id":"e1","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-c8c6a2a7b7f4ca0d2a5813e5","quote":"In afwijking van artikel 2, lid 1, derde alinea, punt b), van Verordening (EU) 2023/988 zijn hoofdstuk III, punt 1, de hoofdstukken V en VII, en de hoofdstukken IX, X en XI van die verordening van toepassing op producten met digitale elementen met betrekking tot aspecten en risico’s of risicocategorieën die niet onder deze verordening vallen indien voor die producten geen specifieke veiligheidsvereisten gelden die zijn vastgesteld in andere “harmonisatiewetgeving van de Unie” zoals gedefinieerd in artikel 3, punt 27, van Verordening (EU) 2023/988."}],"actor":{"text":"Operator of product with digital elements","evidenceIds":["e1"]},"action":{"text":"Apply the specified provisions of Regulation 2023/988 to aspects and risks not covered by CRA where no specific safety requirements in other Union harmonisation legislation apply.","evidenceIds":["e1"]},"limitations":["Verify product scope, operator role, Article 71 application dates, applicable delegated acts and transitional provisions.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."]}
```

## lk-b39d6ac1-c48a-49e1-8d72-b7c1a6e20000

- inputSha256: `4c6345fe7b6a2788e2a1853f24bee33de40abc65c07c2c62e72b28d73efc362e`
- dependencyDigests: `{}`
- passages: eu-cyber-resilience-act-2024-2847/p-3ea3848bfd46c583fe14ae28 (context), eu-cyber-resilience-act-2024-2847/p-90b34054b794b3e4673b4c87 (cited), eu-cyber-resilience-act-2024-2847/p-ce4a6f566c1dcc4e210af04e (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b39d6ac1-c48a-49e1-8d72-b7c1a6e20000","kind":"obligation","title":"CRA no known exploitable vulnerabilities at market availability","jurisdiction":"EU","regulatoryIds":["REG-08eb28ef-900f-4ffa-bde0-51784be06bad"],"evidence":[{"id":"e1","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-90b34054b794b3e4673b4c87","quote":"Op basis van de in artikel 13, lid 2, bedoelde beoordeling van cyberbeveiligingsrisico’s en indien van toepassing, moeten producten met digitale elementen:"},{"id":"e2","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-90b34054b794b3e4673b4c87","quote":"op de markt worden aangeboden zonder bekende uitbuitbare kwetsbaarheden;"}],"actor":{"text":"Manufacturer of covered digital product","evidenceIds":["e1","e2"]},"action":{"text":"Make product available on market without known exploitable vulnerabilities.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Based on Article 13(2) risk assessment and where applicable.","evidenceIds":["e1","e2"]}],"limitations":["Verify product scope, operator role, Article 71 application dates and transitional provisions. Annex I Part I point 2 requirements depend on Article 13(2) risk assessment and applicability.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."]}
```

## lk-b648dc52-a39d-4c72-9b56-8e21d4f9a006

- inputSha256: `a86ac44cf739d40ef746259e16404086ada93a7ab3dc47f55ae62115a3a31892`
- dependencyDigests: `{}`
- passages: eu-cyber-resilience-act-2024-2847/p-3ea3848bfd46c583fe14ae28 (context), eu-cyber-resilience-act-2024-2847/p-90b34054b794b3e4673b4c87 (cited), eu-cyber-resilience-act-2024-2847/p-ce4a6f566c1dcc4e210af04e (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b648dc52-a39d-4c72-9b56-8e21d4f9a006","kind":"obligation","title":"CRA risk-based product cybersecurity","jurisdiction":"EU","regulatoryIds":["REG-08eb28ef-900f-4ffa-bde0-51784be06bad"],"evidence":[{"id":"e1","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-90b34054b794b3e4673b4c87","quote":"Producten met digitale elementen worden zodanig ontworpen, ontwikkeld en geproduceerd dat zij een passend cyberbeveiligingsniveau op basis van de risico’s waarborgen."}],"actor":{"text":"Products with digital elements","evidenceIds":["e1"]},"action":{"text":"Design, develop and produce for an appropriate risk-based level of cybersecurity.","evidenceIds":["e1"]},"limitations":["Check Article 2 scope, commercial activity/open-source exclusions and Article 71 application dates; no determination of Flie applicability. https://eur-lex.europa.eu/eli/reg/2024/2847/oj","Research draft from assigned archived passage; independently check complete surrounding provisions and applicability. Empty arrays do not assert absence of conditions or exceptions."]}
```

## lk-b813ec4a-0c9d-4ad2-91b5-ade8b4e10005

- inputSha256: `00bbe1af0d52f103a62012a39a078abb75866a21589518ac952c33e7a7a4de1a`
- dependencyDigests: `{}`
- passages: eu-cyber-resilience-act-2024-2847/p-ce4a6f566c1dcc4e210af04e (context), eu-cyber-resilience-act-2024-2847/p-932661a36c657c87d0cd444c (cited), eu-cyber-resilience-act-2024-2847/p-53a46caedf7d5db92c1c4d9f (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b813ec4a-0c9d-4ad2-91b5-ade8b4e10005","kind":"obligation","title":"CRA security update distribution","jurisdiction":"EU","regulatoryIds":["REG-08eb28ef-900f-4ffa-bde0-51784be06bad"],"evidence":[{"id":"e1","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-932661a36c657c87d0cd444c","quote":"ervoor zorgen dat, wanneer er beveiligingsupdates beschikbaar zijn om vastgestelde beveiligingsproblemen aan te pakken, die onverwijld"},{"id":"e2","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-932661a36c657c87d0cd444c","quote":"kosteloos worden verspreid, vergezeld van adviezen met relevante informatie voor gebruikers, onder meer over eventueel te nemen maatregelen."},{"id":"e3","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-932661a36c657c87d0cd444c","quote":"tenzij anders overeengekomen tussen een fabrikant en een zakelijke gebruiker met betrekking tot een product met digitale elementen op maat"}],"actor":{"text":"Manufacturer of product with digital elements","evidenceIds":["e1","e2","e3"]},"action":{"text":"Distribute available security updates without delay and free of charge with relevant user advice.","evidenceIds":["e1","e2","e3"]},"exceptions":[{"text":"Different arrangement agreed between manufacturer and business user for bespoke product.","evidenceIds":["e1","e2","e3"]}],"timing":[{"text":"Without delay when available.","evidenceIds":["e1","e2","e3"]}],"limitations":["Verify scope, commercial activity, role, Article 71 application dates and transitional provisions; no conclusion on Flie itself.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."]}
```

## lk-be40d1f6-a72c-4bd9-8e61-dc39a7b20001

- inputSha256: `22386b182a3bf0d8c591c2074002cdd37685514cafceeed3f997bd3445745115`
- dependencyDigests: `{}`
- passages: eu-cyber-resilience-act-2024-2847/p-18ce444508f3fcf450a9c098 (context), eu-cyber-resilience-act-2024-2847/p-c2ca313764f4aa2fcbf35864 (cited), eu-cyber-resilience-act-2024-2847/p-25173600543e4876112cfcfc (context)

```json
{"schemaVersion":"1.1.0","id":"lk-be40d1f6-a72c-4bd9-8e61-dc39a7b20001","kind":"threshold","title":"CRA misleading information administrative fine ceiling","jurisdiction":"EU","regulatoryIds":["REG-08eb28ef-900f-4ffa-bde0-51784be06bad"],"evidence":[{"id":"e1","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-c2ca313764f4aa2fcbf35864","quote":"Voor het verstrekken van onjuiste, onvolledige of misleidende informatie aan aangemelde instanties en markttoezichtautoriteiten in antwoord op een verzoek, worden administratieve geldboeten opgelegd tot 5 000 000 EUR of, als de overtreder een onderneming is, tot 1 % van haar totale wereldwijde jaarlijkse omzet voor het voorafgaande boekjaar, als dat hoger is."}],"actor":{"text":"Member State enforcement authority","evidenceIds":["e1"]},"action":{"text":"Incorrect, incomplete or misleading information supplied in response to a request from notified bodies or market surveillance authorities carries a maximum of EUR 5 million or, for undertakings, 1 percent of preceding financial year's worldwide annual turnover, whichever is higher.","evidenceIds":["e1"]},"limitations":["Verify product scope, operator role, Article 71 application dates, Article 64 exceptions and national enforcement; not a prediction of fines.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."]}
```

## lk-c1a8e7d2-a72c-4bd9-8e61-dc39a7b20002

- inputSha256: `50962a3c617575c67f549b8adc811db4cdb3a955079e138aaa62642734f9ba15`
- dependencyDigests: `{}`
- passages: eu-cyber-resilience-act-2024-2847/p-c2ca313764f4aa2fcbf35864 (context), eu-cyber-resilience-act-2024-2847/p-25173600543e4876112cfcfc (cited), eu-cyber-resilience-act-2024-2847/p-9f6b8f2c9684b025505a16cb (context)

```json
{"schemaVersion":"1.1.0","id":"lk-c1a8e7d2-a72c-4bd9-8e61-dc39a7b20002","kind":"exception","title":"CRA micro and small manufacturer early warning fine exception","jurisdiction":"EU","regulatoryIds":["REG-08eb28ef-900f-4ffa-bde0-51784be06bad"],"evidence":[{"id":"e1","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-25173600543e4876112cfcfc","quote":"fabrikanten die kunnen worden aangemerkt als micro-ondernemingen of kleine ondernemingen met betrekking tot het niet naleven van de in artikel 14, lid 2, punt a), of artikel 14, lid 4, punt a), bedoelde termijn;"}],"actor":{"text":"Micro or small manufacturer","evidenceIds":["e1"]},"action":{"text":"Article 64(2)–(9) administrative fines do not apply to noncompliance with the deadlines in Article 14(2)(a) or 14(4)(a); the underlying reporting duties are not removed.","evidenceIds":["e1"]},"limitations":["Verify product scope, operator role, Article 71 application dates, Article 64 exceptions and national enforcement; not a prediction of fines.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."]}
```

## lk-c48b09ae-e25a-4b13-8c40-8df9b31c0003

- inputSha256: `2299b7dfdfb3f66d18a354e75b10a1dcdc96f2cfdd805666c9ab6418f5b85dd1`
- dependencyDigests: `{}`
- passages: eu-cyber-resilience-act-2024-2847/p-033a198a79f41609190697cb (context), eu-cyber-resilience-act-2024-2847/p-b399a48edea1fba954bcc93e (cited), eu-cyber-resilience-act-2024-2847/p-d9a2c1519d91f97512bc7eb3 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-c48b09ae-e25a-4b13-8c40-8df9b31c0003","kind":"deadline","title":"CRA severe incident reporting timetable","jurisdiction":"EU","regulatoryIds":["REG-08eb28ef-900f-4ffa-bde0-51784be06bad"],"evidence":[{"id":"e1","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-b399a48edea1fba954bcc93e","quote":"een vroegtijdige waarschuwing over een ernstig incident dat gevolgen heeft voor de beveiliging van het product met digitale elementen, zonder onnodige vertraging en in elk geval binnen 24 uur nadat de fabrikant er kennis van heeft gekregen"},{"id":"e2","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-b399a48edea1fba954bcc93e","quote":"tenzij de relevante informatie reeds is verstrekt, een incidentmelding, zonder onnodige vertraging en in elk geval binnen 72 uur nadat de fabrikant kennis heeft gekregen van het incident"},{"id":"e3","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-b399a48edea1fba954bcc93e","quote":"tenzij de relevante informatie reeds is verstrekt, binnen één maand na de indiening van de incidentmelding uit hoofde van punt b), een eindverslag"}],"actor":{"text":"Manufacturer of product with digital elements","evidenceIds":["e1","e2","e3"]},"action":{"text":"Submit the Article 14(4) early warning, incident notification and final report for a serious product security incident.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Serious incident within Article 14(3)–(5); not merely any incident.","evidenceIds":["e1","e2","e3"]}],"exceptions":[{"text":"Later notifications subject to relevant information already supplied.","evidenceIds":["e1","e2","e3"]}],"timing":[{"text":"24 hours and 72 hours after awareness; final report within one month after incident notification.","evidenceIds":["e1","e2","e3"]}],"limitations":["Verify scope, commercial activity, role, Article 71 application dates and transitional provisions; no conclusion on Flie itself.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."]}
```

## lk-e24a71c8-c48a-49e1-8d72-b7c1a6e20001

- inputSha256: `f4df0ef76f57aa37637b57d4d6d09c4f11383dadff55b03dafdef5136fd1eb19`
- dependencyDigests: `{}`
- passages: eu-cyber-resilience-act-2024-2847/p-3ea3848bfd46c583fe14ae28 (context), eu-cyber-resilience-act-2024-2847/p-90b34054b794b3e4673b4c87 (cited), eu-cyber-resilience-act-2024-2847/p-ce4a6f566c1dcc4e210af04e (context)

```json
{"schemaVersion":"1.1.0","id":"lk-e24a71c8-c48a-49e1-8d72-b7c1a6e20001","kind":"obligation","title":"CRA secure default configuration","jurisdiction":"EU","regulatoryIds":["REG-08eb28ef-900f-4ffa-bde0-51784be06bad"],"evidence":[{"id":"e1","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-90b34054b794b3e4673b4c87","quote":"Op basis van de in artikel 13, lid 2, bedoelde beoordeling van cyberbeveiligingsrisico’s en indien van toepassing, moeten producten met digitale elementen:"},{"id":"e2","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-90b34054b794b3e4673b4c87","quote":"op de markt worden aangeboden met een standaard beveiligde configuratie, tenzij anders overeengekomen tussen de fabrikant en de zakelijke gebruiker met betrekking tot een product met digitale elementen op maat, met inbegrip van de mogelijkheid om het product in zijn oorspronkelijke toestand te herstellen;"}],"actor":{"text":"Manufacturer of covered digital product","evidenceIds":["e1","e2"]},"action":{"text":"Make product available with secure default configuration, including restoration to original state.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Based on Article 13(2) risk assessment and where applicable.","evidenceIds":["e1","e2"]}],"exceptions":[{"text":"Different agreement between manufacturer and business user concerning a bespoke digital product.","evidenceIds":["e1","e2"]}],"limitations":["Verify product scope, operator role, Article 71 application dates and transitional provisions. Annex I Part I point 2 requirements depend on Article 13(2) risk assessment and applicability.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."]}
```

## lk-e4b7a9d1-e8d2-4c71-9a3b-f1e7a9c20004

- inputSha256: `845497cb9594ce4a61477a436da58afda4d4c9a927c06f641c3e618606dfd9e6`
- dependencyDigests: `{}`
- passages: eu-cyber-resilience-act-2024-2847/p-4b98b2fe1aac4d0455735ac6 (context), eu-cyber-resilience-act-2024-2847/p-cbf20159e838ab35446832bf (cited), eu-cyber-resilience-act-2024-2847/p-a2a26d7fb35160f0708091d7 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-e4b7a9d1-e8d2-4c71-9a3b-f1e7a9c20004","kind":"obligation","title":"CRA module A conformity declaration availability","jurisdiction":"EU","regulatoryIds":["REG-08eb28ef-900f-4ffa-bde0-51784be06bad"],"evidence":[{"id":"e1","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-cbf20159e838ab35446832bf","quote":"De fabrikant stelt overeenkomstig artikel 28 voor elk product met digitale elementen een schriftelijke EU-conformiteitsverklaring op en houdt die verklaring, samen met de technische documentatie, tot tien jaar na het in de handel brengen van het product met digitale elementen of gedurende de ondersteuningsperiode, indien die langer is, ter beschikking van de nationale autoriteiten."},{"id":"e2","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-cbf20159e838ab35446832bf","quote":"Een kopie van de EU-conformiteitsverklaring wordt op verzoek aan de relevante autoriteiten verstrekt."}],"actor":{"text":"Manufacturer using internal control","evidenceIds":["e1","e2"]},"action":{"text":"Draw up written EU declaration for each product and retain with technical documentation for national authorities for ten years after placement on market or longer support period; provide copy on request.","evidenceIds":["e1","e2"]},"limitations":["Verify product scope, operator role, Article 71 application dates, applicable conformity assessment module and implementing acts.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."]}
```

## lk-e6a71d02-e25a-4b13-8c40-8df9b31c0006

- inputSha256: `c84a8b12146436f7bbd2bf512ef3d6f657d0cdaa9ac4bc4175239d662f16cb0b`
- dependencyDigests: `{}`
- passages: eu-cyber-resilience-act-2024-2847/p-c7cfc5ec1218f93911d33a99 (context), eu-cyber-resilience-act-2024-2847/p-bd7c1674053b5e699c389d94 (cited), eu-cyber-resilience-act-2024-2847/p-163ade5495d7e55935bb6611 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-e6a71d02-e25a-4b13-8c40-8df9b31c0006","kind":"exception","title":"CRA notification alone does not increase liability","jurisdiction":"EU","regulatoryIds":["REG-08eb28ef-900f-4ffa-bde0-51784be06bad"],"evidence":[{"id":"e1","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-bd7c1674053b5e699c389d94","quote":"De loutere handeling van melding overeenkomstig artikel 14, leden 1 en 3, of artikel 15, leden 1 en 2, brengt voor de meldende natuurlijke of rechtspersoon geen verhoogde aansprakelijkheid met zich mee."}],"actor":{"text":"Natural or legal person making a notification","evidenceIds":["e1"]},"action":{"text":"The mere act of notifying under Article 14(1),(3) or Article 15(1),(2) does not increase liability.","evidenceIds":["e1"]},"limitations":["Verify scope, commercial activity, role, Article 71 application dates and transitional provisions; no conclusion on Flie itself.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### eu-cyber-resilience-act-2024-2847 p-3127a5830a523b22f2b56ef4 (context by lk-a81f3b7c-c7b1-48d3-9a2e-b7c1d9a30002)

```text
Artikel 10
Verbetering van vaardigheden in een cyberveerkrachtige digitale omgeving
Voor de toepassing van deze verordening en om tegemoet te komen aan de behoeften van professionals ter ondersteuning van de uitvoering van deze verordening, bevorderen de lidstaten, waar passend met steun van de Commissie, het Europees kenniscentrum voor cyberbeveiliging en Enisa, en met volledige inachtneming van de verantwoordelijkheid van de lidstaten op onderwijsgebied, maatregelen en strategieën die beogen:
a)
vaardigheden op het gebied van cyberbeveiliging te ontwikkelen en organisatorische en technologische instrumenten te creëren om ervoor te zorgen dat er voldoende gekwalificeerde professionals beschikbaar zijn om de activiteiten van de markttoezichtautoriteiten en conformiteitsbeoordelingsinstanties te ondersteunen;
b)
te zorgen voor meer samenwerking tussen de particuliere sector, marktdeelnemers — onder meer door om- of bijscholing voor werknemers van fabrikanten —, consumenten, aanbieders van opleidingen en overheidsdiensten, zodat jongeren meer mogelijkheden krijgen om een baan in de cyberbeveiligingssector te vinden.
```

### eu-cyber-resilience-act-2024-2847 p-c8c6a2a7b7f4ca0d2a5813e5 (cited by lk-a81f3b7c-c7b1-48d3-9a2e-b7c1d9a30002)

```text
Artikel 11
Algemene productveiligheid
In afwijking van artikel 2, lid 1, derde alinea, punt b), van Verordening (EU) 2023/988 zijn hoofdstuk III, punt 1, de hoofdstukken V en VII, en de hoofdstukken IX, X en XI van die verordening van toepassing op producten met digitale elementen met betrekking tot aspecten en risico’s of risicocategorieën die niet onder deze verordening vallen indien voor die producten geen specifieke veiligheidsvereisten gelden die zijn vastgesteld in andere “harmonisatiewetgeving van de Unie” zoals gedefinieerd in artikel 3, punt 27, van Verordening (EU) 2023/988.
```

### eu-cyber-resilience-act-2024-2847 p-548a313d2e8b270ceb546eb7 (context by lk-a81f3b7c-c7b1-48d3-9a2e-b7c1d9a30002)

```text
Artikel 12
AI-systemen met een hoog risico
1.
Onverminderd de in artikel 15 van Verordening (EU) 2024/1689 vastgestelde vereisten inzake nauwkeurigheid en robuustheid worden producten met digitale elementen die binnen het toepassingsgebied van deze verordening vallen en die op grond van artikel 6 van die verordening als AI-systemen met een hoog risico worden aangemerkt, geacht in overeenstemming te zijn met de in artikel 15 van die verordening vastgestelde cyberbeveiligingsvereisten indien:
a)
die producten voldoen aan de essentiële cyberbeveiligingsvereisten van deel I van bijlage I;
b)
de door de fabrikant ingestelde processen voldoen aan de essentiële cyberbeveiligingsvereisten van deel II van bijlage I, en
c)
in de krachtens deze verordening afgegeven EU-conformiteitsverklaring wordt aangetoond dat het krachtens artikel 15 van Verordening (EU) 2024/1689 vereiste niveau van bescherming van de cyberbeveiliging wordt bereikt.
2.
Op de in lid 1 van dit artikel bedoelde producten met digitale elementen en cyberbeveiligingsvereisten is de relevante conformiteitsbeoordelingsprocedure als voorgeschreven in artikel 43 van Verordening (EU) 2024/1689 van toepassing. Ten behoeve van die beoordeling zijn aangemelde instanties die uit hoofde van Verordening (EU) 2024/1689 bevoegd zijn om de conformiteit van de AI-systemen met een hoog risico te controleren, ook bevoegd om de conformiteit van AI-systemen met een hoog risico die binnen het toepassingsgebied van deze verordening vallen met de vereisten van bijlage I bij deze verordening te controleren, mits de naleving door die aangemelde instanties van de vereisten van artikel 39 van deze verordening in het kader van de aanmeldingsprocedure uit hoofde van Verordening (EU) 2024/1689 is beoordeeld.
3.
In afwijking van lid 2 van dit artikel zijn belangrijke producten met digitale elementen die zijn opgenomen in bijlage III bij deze verordening, die worden onderworpen aan de in artikel 32, lid 2, punten a) en b), en lid 3, van deze verordening bedoelde conformiteitsbeoordelingsprocedures en kritieke producten met digitale elementen die zijn opgenomen in bijlage IV bij deze verordening waarvoor een Europees cyberbeveiligingscertificaat op grond van artikel 8, lid 1, van deze verordening moet worden verkregen, of, bij gebreke daarvan, die worden onderworpen aan de in artikel 32, lid 3, van deze verordening bedoelde conformiteitsbeoordelingsprocedures, en die ook worden aangemerkt als AI-systemen met een hoog risico op grond van artikel 6 van Verordening (EU) 2024/1689, en waarop de in bijlage VI bij Verordening (EU) 2024/1689 bedoelde conformiteitsbeoordelingsprocedure op basis van interne controle van toepassing is, onderworpen aan de conformiteitsbeoordelingsprocedures waarin deze verordening voorziet voor zover het de essentiële cyberbeveiligingsvereisten van deze verordening betreft.
4.
Fabrikanten van in lid 1 van dit artikel bedoelde producten met digitale elementen kunnen deelnemen aan de in artikel 57 van Verordening (EU) 2024/1689 bedoelde AI-testomgeving voor regelgeving.
HOOFDSTUK II
VERPLICHTINGEN VAN MARKTDEELNEMERS EN BEPALINGEN IN VERBAND MET VRIJE EN OPENSOURCESOFTware
```

### eu-cyber-resilience-act-2024-2847 p-3ea3848bfd46c583fe14ae28 (context by lk-b39d6ac1-c48a-49e1-8d72-b7c1a6e20000, lk-b648dc52-a39d-4c72-9b56-8e21d4f9a006, lk-e24a71c8-c48a-49e1-8d72-b7c1a6e20001)

```text
Artikel 71
Inwerkingtreding en toepassing
1.
Deze verordening treedt in werking op de twintigste dag na die van de bekendmaking ervan in het Publicatieblad van de Europese Unie.
2.
Deze verordening is van toepassing met ingang van 11 december 2027.
```

### eu-cyber-resilience-act-2024-2847 p-90b34054b794b3e4673b4c87 (cited by lk-b39d6ac1-c48a-49e1-8d72-b7c1a6e20000, lk-b648dc52-a39d-4c72-9b56-8e21d4f9a006, lk-e24a71c8-c48a-49e1-8d72-b7c1a6e20001)

```text
Artikel 14 is evenwel van toepassing met ingang van 11 september 2026, en hoofdstuk IV (de artikelen 35 tot en met 51) is van toepassing met ingang van 11 juni 2026.
Deze verordening is verbindend in al haar onderdelen en is rechtstreeks toepasselijk in elke lidstaat.
BIJLAGE I
ESSENTIËLE CYBERBEVEILIGINGSVEREISTEN
Deel I Cyberbeveiligingsvereisten met betrekking tot de eigenschappen van producten met digitale elementen
1) Producten met digitale elementen worden zodanig ontworpen, ontwikkeld en geproduceerd dat zij een passend cyberbeveiligingsniveau op basis van de risico’s waarborgen.
2) Op basis van de in artikel 13, lid 2, bedoelde beoordeling van cyberbeveiligingsrisico’s en indien van toepassing, moeten producten met digitale elementen:
a)
op de markt worden aangeboden zonder bekende uitbuitbare kwetsbaarheden;
b)
op de markt worden aangeboden met een standaard beveiligde configuratie, tenzij anders overeengekomen tussen de fabrikant en de zakelijke gebruiker met betrekking tot een product met digitale elementen op maat, met inbegrip van de mogelijkheid om het product in zijn oorspronkelijke toestand te herstellen;
c)
garanderen dat kwetsbaarheden kunnen worden aangepakt door middel van beveiligingsupdates, waaronder, indien van toepassing, door automatische beveiligingsupdates die worden geïnstalleerd binnen een passende termijn en die als standaardinstelling zijn ingeschakeld, met een duidelijk en gebruiksvriendelijk opt-outmechanisme, door de melding van beschikbare updates aan gebruikers, en door de mogelijkheid om die tijdelijk uit te stellen;
d)
zorgen voor bescherming tegen ongeoorloofde toegang door middel van passende controlemechanismen, met inbegrip van maar niet beperkt tot authenticatie-, identiteits- of toegangsbeheersystemen, en melding maken van eventuele ongeoorloofde toegang;
e)
de vertrouwelijkheid van opgeslagen, verzonden of anderszins verwerkte persoonsgegevens of andere gegevens beschermen, bijvoorbeeld door relevante inactieve gegevens of gegevens in overdracht met behulp van geavanceerde mechanismen te versleutelen, en door andere technische middelen te gebruiken;
f)
de integriteit van opgeslagen, verzonden of anderszins verwerkte gegevens, persoonsgegevens of andere gegevens, commando’s, programma’s en configuraties beschermen tegen manipulatie of wijziging die niet door de gebruiker is toegestaan, en melding maken van beschadiging;
g)
```

### eu-cyber-resilience-act-2024-2847 p-ce4a6f566c1dcc4e210af04e (context by lk-b39d6ac1-c48a-49e1-8d72-b7c1a6e20000, lk-b648dc52-a39d-4c72-9b56-8e21d4f9a006, lk-b813ec4a-0c9d-4ad2-91b5-ade8b4e10005, lk-e24a71c8-c48a-49e1-8d72-b7c1a6e20001)

```text
uitsluitend persoons- of andere gegevens verwerken die toereikend en ter zake dienend zijn en beperkt zijn tot wat noodzakelijk is met betrekking tot het beoogde doel van het product met digitale elementen (minimale gegevensverwerking);
h)
de beschikbaarheid van essentiële en basisfuncties beschermen, ook na een incident, onder meer door middel van weerbaarheids- en beperkingsmaatregelen tegen denial of serviceaanvallen;
i)
de negatieve impact van de producten zelf of van verbonden apparaten op de beschikbaarheid van diensten die door andere apparaten of netwerken worden geleverd, tot een minimum beperken;
j)
worden ontworpen, ontwikkeld en geproduceerd om kwetsbaarheden voor aanvallen, met inbegrip van externe interfaces, te beperken;
k)
worden ontworpen, ontwikkeld en geproduceerd om de gevolgen van een incident te beperken met behulp van passende mechanismen en technieken om uitbuiting te beperken;
l)
beveiligingsgerelateerde informatie verstrekken door relevante interne activiteiten te registreren en te monitoren, met inbegrip van de toegang tot of wijziging van gegevens, diensten of functies, met een opt-outmechanisme voor de gebruiker;
m)
gebruikers de mogelijkheid bieden om alle gegevens en instellingen veilig en gemakkelijk permanent te verwijderen en, indien die gegevens naar andere producten of systemen kunnen worden overgedragen, ervoor zorgen dat dat op een veilige manier gebeurt.
Deel II Vereisten inzake de respons op kwetsbaarheden
Fabrikanten van producten met digitale elementen moeten:
1)
kwetsbaarheden en componenten in producten met digitale elementen vaststellen en documenteren, onder meer door een softwarestuklijst op te stellen in een algemeen gebruikt en machineleesbaar formaat waarin ten minste de afhankelijkheden van de producten op het hoogste niveau worden aangegeven;
2)
in verband met de risico’s die verbonden zijn aan producten met digitale elementen, kwetsbaarheden onverwijld aanpakken en verhelpen, onder meer door beveiligingsupdates te verstrekken; indien technisch haalbaar moeten nieuwe beveiligingsupdates afzonderlijk van de functionaliteitsupdates worden verstrekt;
3)
```

### eu-cyber-resilience-act-2024-2847 p-932661a36c657c87d0cd444c (cited by lk-b813ec4a-0c9d-4ad2-91b5-ade8b4e10005)

```text
de beveiliging van het product met digitale elementen op doeltreffende en regelmatige wijze testen en evalueren;
4)
zodra een beveiligingsupdate beschikbaar is gesteld, informatie delen en openbaar maken over verholpen kwetsbaarheden, met inbegrip van een beschrijving van de kwetsbaarheden, informatie aan de hand waarvan gebruikers het betreffende product met digitale elementen kunnen identificeren, de gevolgen van de kwetsbaarheden, de ernst ervan en duidelijke en toegankelijke informatie die gebruikers helpt de kwetsbaarheden te verhelpen; in naar behoren gemotiveerde gevallen kunnen fabrikanten, wanneer zij van mening zijn dat de beveiligingsrisico’s van openbaarmaking zwaarder wegen dan de beveiligingsvoordelen, het openbaar maken van informatie over een verholpen kwetsbaarheid uitstellen totdat de gebruikers de mogelijkheid hebben gekregen de desbetreffende patch uit te voeren;
5)
een beleid inzake gecoördineerde openbaarmaking van kwetsbaarheden invoeren en handhaven;
6)
maatregelen nemen om het delen van informatie over potentiële kwetsbaarheden in hun product met digitale elementen en in componenten van derden in dat product te vergemakkelijken, onder meer door een contactadres te verstrekken voor de melding van de kwetsbaarheden die in het product met digitale elementen zijn ontdekt;
7)
voorzien in mechanismen om updates voor producten met digitale elementen veilig te verspreiden om ervoor te zorgen dat kwetsbaarheden tijdig en, waar van toepassing voor beveiligingsupdates, automatisch worden verholpen of beperkt;
8)
ervoor zorgen dat, wanneer er beveiligingsupdates beschikbaar zijn om vastgestelde beveiligingsproblemen aan te pakken, die onverwijld en — tenzij anders overeengekomen tussen een fabrikant en een zakelijke gebruiker met betrekking tot een product met digitale elementen op maat — kosteloos worden verspreid, vergezeld van adviezen met relevante informatie voor gebruikers, onder meer over eventueel te nemen maatregelen.
BIJLAGE II
INFORMATIE EN INSTRUCTIES VOOR DE GEBRUIKER
Het product met digitale elementen gaat ten minste vergezeld van:
1.
de naam, de geregistreerde handelsnaam of het geregistreerde merk van de fabrikant, en het postadres, het e-mailadres of een ander digitaal communicatiemiddel alsook, indien beschikbaar, de website waarop contact met de fabrikant kan worden opgenomen;
2.
het centraal contactpunt waar informatie over kwetsbaarheden van het product met digitale elementen kan worden gemeld en ontvangen, en waar het beleid van de fabrikant inzake gecoördineerde openbaarmaking van kwetsbaarheden kan worden gevonden;
3.
naam en type en eventuele aanvullende informatie die de unieke identificatie van het product met digitale elementen mogelijk maakt;
```

### eu-cyber-resilience-act-2024-2847 p-53a46caedf7d5db92c1c4d9f (context by lk-b813ec4a-0c9d-4ad2-91b5-ade8b4e10005)

```text
4.
het beoogde doel van het product met digitale elementen, met inbegrip van de door de fabrikant geboden beveiligingsomgeving, alsook de essentiële functies en informatie over de beveiligingseigenschappen van het product;
5.
elke bekende of voorzienbare omstandigheid die verband houdt met het gebruik van het product met digitale elementen overeenkomstig het beoogde doel ervan of in een situatie van redelijkerwijs voorzienbaar verkeerd gebruik, die tot significante cyberbeveiligingsrisico’s kan leiden;
6.
indien van toepassing, het internetadres waarop de EU-conformiteitsverklaring kan worden geraadpleegd;
7.
het soort technische beveiligingsondersteuning dat door de fabrikant wordt aangeboden en de einddatum van de ondersteuningsperiode tijdens welke gebruikers kunnen verwachten dat kwetsbaarheden worden aangepakt en zij beveiligingsupdates ontvangen;
8.
gedetailleerde instructies of een internetadres met betrekking tot dergelijke gedetailleerde instructies en informatie over:
a)
de nodige maatregelen tijdens de eerste inbedrijfstelling en gedurende de hele levensduur van het product met digitale elementen om een veilig gebruik ervan te waarborgen;
b)
hoe veranderingen in het product met digitale elementen van invloed kunnen zijn op de beveiliging van gegevens;
c)
hoe veiligheidsrelevante updates kunnen worden geïnstalleerd;
d)
de veilige buitenbedrijfstelling van het product met digitale elementen, met inbegrip van informatie over de wijze waarop gebruikersgegevens veilig kunnen worden verwijderd;
e)
hoe de standaardinstelling die de automatische installatie van beveiligingsupdates mogelijk maakt, zoals voorgeschreven in deel I, punt 2, c), van bijlage I, kan worden uitgeschakeld;
```

### eu-cyber-resilience-act-2024-2847 p-18ce444508f3fcf450a9c098 (context by lk-be40d1f6-a72c-4bd9-8e61-dc39a7b20001)

```text
Artikel 63
Vertrouwelijkheid
1.
Alle partijen die betrokken zijn bij de toepassing van deze verordening, eerbiedigen de vertrouwelijke aard van informatie en gegevens die zij hebben verkregen tijdens het uitvoeren van hun taken en activiteiten met het oog op de bescherming van:
a)
intellectuele-eigendomsrechten, en vertrouwelijke bedrijfsinformatie of bedrijfsgeheimen van een natuurlijke of rechtspersoon, met inbegrip van broncode, uitgezonderd de in artikel 5 van Richtlijn (EU) 2016/943 van het Europees Parlement en de Raad ( 2 ) genoemde gevallen;
b)
de doeltreffende uitvoering van deze verordening, met name ten behoeve van de uitvoering van inspecties, onderzoeken of audits;
c)
openbare en nationale veiligheidsbelangen;
d)
de integriteit van strafrechtelijke of bestuursrechtelijke procedures.
2.
Onverminderd lid 1 wordt informatie die op vertrouwelijke basis tussen de markttoezichtautoriteiten onderling en tussen de markttoezichtautoriteiten en de Commissie wordt uitgewisseld, niet openbaar gemaakt zonder voorafgaande toestemming van de markttoezichtautoriteit van oorsprong.
3.
De leden 1 en 2 doen geen afbreuk aan de rechten en verplichtingen van de Commissie, de lidstaten en de aangemelde instanties met betrekking tot de uitwisseling van informatie en de verspreiding van waarschuwingen, alsook aan de verplichtingen van de betrokken personen om in het kader van het strafrecht van de lidstaten informatie te verstrekken.
4.
De Commissie en de lidstaten kunnen indien nodig gevoelige informatie uitwisselen met relevante autoriteiten van derde landen waarmee zij bilaterale of multilaterale geheimhoudingsovereenkomsten hebben gesloten die een passend beschermingsniveau waarborgen.
```

### eu-cyber-resilience-act-2024-2847 p-c2ca313764f4aa2fcbf35864 (cited by lk-be40d1f6-a72c-4bd9-8e61-dc39a7b20001, lk-c1a8e7d2-a72c-4bd9-8e61-dc39a7b20002)

```text
Artikel 64
Sancties
1.
De lidstaten stellen voorschriften vast ten aanzien van de sancties die van toepassing zijn op inbreuken op deze verordening en nemen alle nodige maatregelen om ervoor te zorgen dat die sancties worden uitgevoerd. De sancties moeten doeltreffend, evenredig en afschrikkend zijn. De lidstaten stellen de Commissie onverwijld van die voorschriften en maatregelen in kennis en delen haar onverwijld alle latere wijzigingen daarvan mee.
2.
Niet-naleving van de essentiële cyberbeveiligingsvereisten van bijlage I en de in de artikelen 13 en 14 vastgestelde verplichtingen wordt bestraft met administratieve geldboeten tot 15 000 000 EUR of, als de overtreder een onderneming is, tot 2,5 % van haar totale wereldwijde jaarlijkse omzet voor het voorafgaande boekjaar, als dat hoger is.
3.
Niet-naleving van de in de artikelen 18 tot en met 23, artikel 28, artikel 30, leden 1 tot en met 4, artikel 31, leden 1 tot en met 4, artikel 32, leden 1, 2 en 3, artikel 33, lid 5, en de artikelen 39, 41, 47, 49 en 53 vastgestelde verplichtingen wordt bestraft met administratieve geldboeten tot 10 000 000 EUR of, als de overtreder een onderneming is, tot 2 % van haar totale wereldwijde jaarlijkse omzet voor het voorafgaande boekjaar, als dat hoger is.
4.
Voor het verstrekken van onjuiste, onvolledige of misleidende informatie aan aangemelde instanties en markttoezichtautoriteiten in antwoord op een verzoek, worden administratieve geldboeten opgelegd tot 5 000 000 EUR of, als de overtreder een onderneming is, tot 1 % van haar totale wereldwijde jaarlijkse omzet voor het voorafgaande boekjaar, als dat hoger is.
5.
Bij het bepalen van het bedrag van de administratieve geldboete per geval worden alle relevante omstandigheden van de specifieke situatie in aanmerking genomen en wordt terdege rekening gehouden met het volgende:
a)
de aard, ernst en duur van de inbreuk en de gevolgen ervan;
b)
of administratieve geldboeten reeds door dezelfde of andere markttoezichtautoriteiten voor een soortgelijke inbreuk op dezelfde marktdeelnemer zijn toegepast;
c)
de omvang, met name met betrekking tot micro-ondernemingen en kleine en middelgrote ondernemingen, met inbegrip van start-ups, en het marktaandeel van de marktdeelnemer die de inbreuk pleegt.
6.
Markttoezichtautoriteiten die administratieve geldboeten toepassen, delen de toepassing daarvan mee aan de markttoezichtautoriteiten van andere lidstaten via het in artikel 34 van Verordening (EU) 2019/1020 bedoelde informatie- en communicatiesysteem.
```

### eu-cyber-resilience-act-2024-2847 p-25173600543e4876112cfcfc (cited by lk-be40d1f6-a72c-4bd9-8e61-dc39a7b20001, lk-c1a8e7d2-a72c-4bd9-8e61-dc39a7b20002)

```text
7.
Elke lidstaat stelt regels vast betreffende de vraag of en in hoeverre administratieve geldboeten kunnen worden opgelegd aan in die lidstaat gevestigde overheidsinstanties en overheidsorganen.
8.
Afhankelijk van het rechtsstelsel van de lidstaten kunnen de regels voor administratieve geldboeten zodanig worden toegepast dat de boeten worden opgelegd door bevoegde nationale rechtbanken of andere instanties overeenkomstig de bevoegdheden die op nationaal niveau in die lidstaten zijn vastgesteld. De toepassing van zulke regels in die lidstaten heeft een gelijkwaardig effect.
9.
Naargelang van de omstandigheden van elk afzonderlijk geval kunnen administratieve geldboeten worden opgelegd naast eventuele andere corrigerende of beperkende maatregelen die de markttoezichtautoriteiten voor dezelfde inbreuk toepassen.
10.
►C1 In afwijking van de leden 2 tot en met 9 zijn de in die leden bedoelde administratieve geldboeten niet van toepassing op: ◄
a)
fabrikanten die kunnen worden aangemerkt als micro-ondernemingen of kleine ondernemingen met betrekking tot het niet naleven van de in artikel 14, lid 2, punt a), of artikel 14, lid 4, punt a), bedoelde termijn;
b)
inbreuken op deze verordening door opensourcesoftwarestewards.
```

### eu-cyber-resilience-act-2024-2847 p-9f6b8f2c9684b025505a16cb (context by lk-c1a8e7d2-a72c-4bd9-8e61-dc39a7b20002)

```text
Artikel 65
Representatieve vorderingen
Richtlijn (EU) 2020/1828 is van toepassing op de representatieve vorderingen die worden ingesteld tegen marktdeelnemers wegens inbreuken op bepalingen van deze verordening die de collectieve belangen van consumenten schaden of kunnen schaden.
HOOFDSTUK VIII
OVERGANGS- EN SLOTBEPALINGEN
```

### eu-cyber-resilience-act-2024-2847 p-033a198a79f41609190697cb (context by lk-c48b09ae-e25a-4b13-8c40-8df9b31c0003)

```text
Artikel 14
Rapportageverplichtingen van fabrikanten
1.
Een fabrikant doet tegelijkertijd aan het overeenkomstig lid 7 van dit artikel als coördinator aangewezen CSIRT en aan Enisa melding van elke actief uitgebuite kwetsbaarheid in het product met digitale elementen waarvan hij kennis krijgt. De fabrikant doet van die actief uitgebuite kwetsbaarheid melding via het op grond van artikel 16 opgerichte centrale meldingsplatform.
2.
Ten behoeve van de in lid 1 bedoelde melding dient de fabrikant het volgende in:
a)
een vroegtijdige waarschuwing over een actief uitgebuite kwetsbaarheid, zonder onnodige vertraging en in elk geval binnen 24 uur nadat de fabrikant er kennis van heeft gekregen, met vermelding, in voorkomend geval, van de lidstaten op het grondgebied waarvan de fabrikant ervan op de hoogte is dat zijn product met digitale elementen beschikbaar is gesteld;
b)
tenzij de relevante informatie reeds is verstrekt, een kwetsbaarheidsmelding, zonder onnodige vertraging en in elk geval binnen 72 uur nadat de fabrikant kennis heeft gekregen van de actief uitgebuite kwetsbaarheid, waarin algemene informatie wordt verstrekt, voor zover beschikbaar, over het desbetreffende product met digitale elementen, de algemene aard van de uitbuiting en van de betroffen kwetsbaarheid, alsook alle genomen corrigerende of risicobeperkende maatregelen, en corrigerende of risicobeperkende maatregelen die gebruikers kunnen nemen, en waarin in voorkomend geval ook wordt aangegeven hoe gevoelig de fabrikant de gemelde informatie acht;
c)
tenzij de relevante informatie reeds is verstrekt, een eindverslag, uiterlijk 14 dagen nadat een corrigerende of risicobeperkende maatregel beschikbaar is, waarin ten minste het volgende is opgenomen:
i)
een beschrijving van de kwetsbaarheid, inclusief de ernst en de gevolgen ervan;
ii)
indien beschikbaar, informatie over elke kwaadwillige actor die de kwetsbaarheid heeft uitgebuit of die de kwetsbaarheid aan het uitbuiten is;
iii)
details over de beveiligingsupdate of andere corrigerende maatregelen die beschikbaar zijn gesteld om de kwetsbaarheid te verhelpen.
3.
Een fabrikant doet tegelijkertijd aan het overeenkomstig lid 7 van dit artikel als coördinator aangewezen CSIRT en aan Enisa melding van elk ernstig incident dat gevolgen heeft voor de beveiliging van het product met digitale elementen waarvan hij kennis krijgt. De fabrikant doet van dat incident melding via het op grond van artikel 16 opgerichte centrale meldingsplatform.
```

### eu-cyber-resilience-act-2024-2847 p-b399a48edea1fba954bcc93e (cited by lk-c48b09ae-e25a-4b13-8c40-8df9b31c0003)

```text
4.
Ten behoeve van de in lid 3 bedoelde melding dient de fabrikant het volgende in:
a)
een vroegtijdige waarschuwing over een ernstig incident dat gevolgen heeft voor de beveiliging van het product met digitale elementen, zonder onnodige vertraging en in elk geval binnen 24 uur nadat de fabrikant er kennis van heeft gekregen, waarin ten minste wordt vermeld of het incident vermoedelijk door onwettige of kwaadwillige handelingen is veroorzaakt, en waarin, in voorkomend geval, ook de lidstaten worden vermeld op het grondgebied waarvan de fabrikant ervan op de hoogte is dat zijn product met digitale elementen beschikbaar is gesteld;
b)
tenzij de relevante informatie reeds is verstrekt, een incidentmelding, zonder onnodige vertraging en in elk geval binnen 72 uur nadat de fabrikant kennis heeft gekregen van het incident, waarin algemene informatie wordt verstrekt, voor zover beschikbaar, over de aard van het incident, een eerste beoordeling van het incident, alsook alle genomen corrigerende of risicobeperkende maatregelen, en corrigerende of risicobeperkende maatregelen die gebruikers kunnen nemen, en waarin in voorkomend geval ook wordt aangegeven hoe gevoelig de fabrikant de gemelde informatie acht;
c)
tenzij de relevante informatie reeds is verstrekt, binnen één maand na de indiening van de incidentmelding uit hoofde van punt b), een eindverslag waarin ten minste het volgende is opgenomen:
i)
een gedetailleerde beschrijving van het incident, inclusief de ernst en de gevolgen ervan;
ii)
het soort bedreiging of de grondoorzaak die waarschijnlijk tot het incident heeft geleid;
iii)
toegepaste en lopende beperkende maatregelen.
5.
Voor de toepassing van lid 3 wordt een incident dat gevolgen heeft voor de beveiliging van het product met digitale elementen als ernstig beschouwd wanneer:
a)
het negatieve gevolgen heeft of negatieve gevolgen kan hebben voor het vermogen van een product met digitale elementen om de beschikbaarheid, authenticiteit, integriteit of vertrouwelijkheid van gevoelige of belangrijke gegevens of functies te beschermen, of
b)
het heeft geleid of kan leiden tot de invoering of uitvoering van kwaadwillige code in een product met digitale elementen of in de netwerk- en informatiesystemen van een gebruiker van het product met digitale elementen.
```

### eu-cyber-resilience-act-2024-2847 p-d9a2c1519d91f97512bc7eb3 (context by lk-c48b09ae-e25a-4b13-8c40-8df9b31c0003)

```text
6.
Indien nodig kan het als coördinator aangewezen CSIRT dat als eerste de melding ontvangt, fabrikanten verzoeken een tussentijds verslag te verstrekken over relevante updates van de status van de actief uitgebuite kwetsbaarheid of het ernstige incident dat gevolgen heeft voor de beveiliging van het product met digitale elementen.
7.
De in de leden 1 en 3 van dit artikel bedoelde meldingen worden ingediend via het in artikel 16 bedoelde centrale meldingsplatform met gebruikmaking van een van de in artikel 16, lid 1, bedoelde elektronische endpoints voor melding. De melding wordt ingediend met gebruikmaking van het elektronische endpoint voor melding van het als coördinator aangewezen CSIRT van de lidstaat waar de fabrikanten hun hoofdvestiging in de Unie hebben, en is tegelijkertijd toegankelijk voor Enisa.
Voor de toepassing van deze verordening wordt een fabrikant geacht zijn hoofdvestiging in de Unie te hebben in de lidstaat waar de besluiten met betrekking tot de cyberbeveiliging van zijn product met digitale elementen hoofdzakelijk worden genomen. Indien niet kan worden bepaald welke lidstaat dat is, wordt de hoofdvestiging geacht zich te bevinden in de lidstaat waar de betrokken fabrikant de vestiging met het grootste aantal werknemers in de Unie heeft.
Indien een fabrikant geen hoofdvestiging in de Unie heeft, dient hij de in de leden 1 en 3 bedoelde meldingen in met gebruikmaking van het elektronische endpoint voor melding van het als coördinator aangewezen CSIRT in de lidstaat die bepaald is op grond van onderstaande volgorde en op basis van de informatie waarover de fabrikant beschikt:
a)
de lidstaat waar de gemachtigde vertegenwoordiger die namens de fabrikant optreedt voor het grootste aantal producten met digitale elementen van die fabrikant, is gevestigd;
b)
de lidstaat waar de importeur is gevestigd die het grootste aantal producten met digitale elementen van die fabrikant in de handel brengt;
c)
de lidstaat waar de distributeur is gevestigd die het grootste aantal producten met digitale elementen van die fabrikant op de markt aanbiedt;
d)
de lidstaat waar het grootste aantal gebruikers van producten met digitale elementen van die fabrikant is gevestigd.
Met betrekking tot de derde alinea, punt d), kan een fabrikant bij hetzelfde als coördinator aangewezen CSIRT waaraan hij de eerste melding heeft gedaan, meldingen indienen in verband met elke volgende actief uitgebuite kwetsbaarheid of ernstig incident dat gevolgen heeft voor de beveiliging van het product met digitale elementen.
8.
Nadat de fabrikant kennis heeft gekregen van een actief uitgebuite kwetsbaarheid of een ernstig incident dat gevolgen heeft voor de beveiliging van het product met digitale elementen, stelt hij de getroffen gebruikers van het product met digitale elementen en indien passend alle gebruikers, op de hoogte van die kwetsbaarheid of van dat incident en, indien nodig, van risicobeperking en corrigerende maatregelen die de gebruikers kunnen nemen om de gevolgen van die kwetsbaarheid of dat incident te beperken, indien passend in een gestructureerd, machineleesbaar formaat dat gemakkelijk automatisch verwerkbaar is. Indien de fabrikant de gebruikers van het product met digitale elementen niet tijdig op de hoogte brengt, kunnen de als coördinatoren aangewezen CSIRT’s dergelijke informatie verstrekken aan de gebruikers wanneer dat evenredig en noodzakelijk wordt geacht om de gevolgen van die kwetsbaarheid of dat incident te voorkomen of te beperken.
9.
Uiterlijk op 11 december 2025 stelt de Commissie overeenkomstig artikel 61 van deze verordening gedelegeerde handelingen vast teneinde deze verordening aan te vullen door de voorwaarden te specificeren voor de toepassing van de cyberbeveiligingsgerelateerde redenen voor het uitstellen van de verspreiding van meldingen als bedoeld in artikel 16, lid 2 van deze verordening. De Commissie werkt samen met het op grond van artikel 15 van Richtlijn (EU) 2022/2555 opgerichte CSIRT-netwerk en Enisa bij het opstellen van de ontwerpen van gedelegeerde handelingen.
10.
```

### eu-cyber-resilience-act-2024-2847 p-4b98b2fe1aac4d0455735ac6 (context by lk-e4b7a9d1-e8d2-4c71-9a3b-f1e7a9c20004)

```text
b)
noodzakelijke informatie en specificaties van de door de fabrikant ingestelde processen inzake de respons op kwetsbaarheden, met inbegrip van de softwarestuklijst, het gecoördineerde beleid inzake openbaarmaking van kwetsbaarheden, bewijs van het verstrekken van een contactadres voor de melding van de kwetsbaarheden en een beschrijving van de gekozen technische oplossingen voor de veilige verspreiding van updates;
c)
noodzakelijke informatie en specificaties van de productie- en monitoringprocessen van het product met digitale elementen en de validering van die processen;
3.
een beoordeling van de cyberbeveiligingsrisico’s waartegen het product met digitale elementen wordt ontworpen, ontwikkeld, geproduceerd, geleverd en onderhouden op grond van artikel 13, met inbegrip van de wijze waarop de essentiële cyberbeveiligingsvereisten van deel I van bijlage I van toepassing zijn;
4.
relevante informatie die in aanmerking is genomen om op grond van artikel 13, lid 8, de ondersteuningsperiode van het product met digitale elementen te bepalen;
5.
een lijst van de geheel of gedeeltelijk toegepaste geharmoniseerde normen waarvan de referenties in het Publicatieblad van de Europese Unie zijn bekendgemaakt, gemeenschappelijke specificaties als bedoeld in artikel 27 van deze verordening of Europese cyberbeveiligingscertificeringsregelingen die zijn vastgesteld op grond van Verordening (EU) 2019/881 op grond van artikel 27, lid 8, van deze verordening en, indien die geharmoniseerde normen, gemeenschappelijke specificaties of Europese cyberbeveiligingscertificeringsregelingen niet zijn toegepast, een beschrijving van de gekozen oplossingen om aan de essentiële cyberbeveiligingsvereisten van de delen I en II van bijlage I te voldoen, met inbegrip van een lijst van andere relevante technische specificaties die zijn toegepast. In het geval van gedeeltelijk toegepaste geharmoniseerde normen, gemeenschappelijke specificaties of Europese cyberbeveiligingscertificeringsregelingen, wordt in de technische documentatie gespecificeerd welke delen zijn toegepast;
6.
verslagen van de tests die zijn uitgevoerd om de conformiteit van het product met digitale elementen en van de procedures inzake de respons op kwetsbaarheden met de toepasselijke essentiële cyberbeveiligingsvereisten van de delen I en II van bijlage I te verifiëren;
7.
een exemplaar van de EU-conformiteitsverklaring;
8.
indien van toepassing, de softwarestuklijst, ingevolge een met redenen omkleed verzoek van een markttoezichtautoriteit, op voorwaarde dat dat noodzakelijk is om die autoriteit in staat te stellen de naleving van de essentiële cyberbeveiligingsvereisten van bijlage I te controleren.
BIJLAGE VIII
CONFORMITEITSBEOORDELINGSPROCEDURES
Deel I Conformiteitsbeoordelingsprocedure op basis van interne controle (op basis van module A)
1. Met “interne controle” wordt de conformiteitsbeoordelingsprocedure bedoeld waarbij de fabrikant de verplichtingen van de punten 2, 3 en 4 van dit deel nakomt en op eigen verantwoordelijkheid garandeert en verklaart dat de producten met digitale elementen aan alle essentiële cyberbeveiligingsvereisten van deel I van bijlage I voldoen en dat de fabrikant aan de essentiële cyberbeveiligingsvereisten van deel II van bijlage I voldoet.
```

### eu-cyber-resilience-act-2024-2847 p-cbf20159e838ab35446832bf (cited by lk-e4b7a9d1-e8d2-4c71-9a3b-f1e7a9c20004)

```text
2. De fabrikant stelt de in bijlage VII beschreven technische documentatie op.
3. Ontwerp, ontwikkeling, productie en respons op kwetsbaarheden van producten met digitale elementen
De fabrikant neemt alle nodige maatregelen om ervoor te zorgen dat het ontwerp, de ontwikkeling, de productie en de procedures inzake de respons op kwetsbaarheden en de monitoring daarvan waarborgen dat de vervaardigde of ontwikkelde producten met digitale elementen en de door de fabrikant ingestelde processen in overeenstemming zijn met de essentiële cyberbeveiligingsvereisten van de delen I en II van bijlage I.
4. Conformiteitsmarkering en conformiteitsverklaring
4.1. De fabrikant brengt de CE-markering aan op elk afzonderlijk product met digitale elementen dat aan de toepasselijke vereisten van deze verordening voldoet.
4.2. De fabrikant stelt overeenkomstig artikel 28 voor elk product met digitale elementen een schriftelijke EU-conformiteitsverklaring op en houdt die verklaring, samen met de technische documentatie, tot tien jaar na het in de handel brengen van het product met digitale elementen of gedurende de ondersteuningsperiode, indien die langer is, ter beschikking van de nationale autoriteiten. In de EU-conformiteitsverklaring wordt het product met digitale elementen geïdentificeerd waarvoor de verklaring is opgesteld. Een kopie van de EU-conformiteitsverklaring wordt op verzoek aan de relevante autoriteiten verstrekt.
5. Gemachtigde vertegenwoordigers
De in punt 4 vervatte verplichtingen van de fabrikant kunnen namens en onder de verantwoordelijkheid van de fabrikant worden vervuld door de gemachtigde vertegenwoordiger van de fabrikant, op voorwaarde dat de relevante verplichtingen in het mandaat gespecificeerd zijn.
Deel II EU-typeonderzoek (op basis van module B)
1. Met “EU-typeonderzoek” wordt dat gedeelte van een conformiteitsbeoordelingsprocedure bedoeld waarin een aangemelde instantie het technisch ontwerp en de ontwikkeling van een product met digitale elementen en de door de fabrikant ingestelde procedures inzake de respons op kwetsbaarheden onderzoekt en verklaart dat een product met digitale elementen aan de essentiële cyberbeveiligingsvereisten van deel I van bijlage I voldoet en dat de fabrikant aan de essentiële cyberbeveiligingsvereisten van deel II van bijlage I voldoet.
2. Het EU-typeonderzoek wordt uitgevoerd door beoordeling van de geschiktheid van het technisch ontwerp en ontwikkeling van het product met digitale elementen door middel van het onderzoek van de technische documentatie en het bewijsmateriaal die zijn bedoeld in punt 3, en het onderzoek van monsters van een of meer kritieke delen van het product (combinatie van productietype en ontwerptype).
3. De fabrikant dient een aanvraag voor het EU-typeonderzoek in bij een aangemelde instantie van zijn keuze.
De aanvraag omvat:
3.1.
naam en adres van de fabrikant en, indien de aanvraag wordt ingediend door de gemachtigde vertegenwoordiger van de fabrikant, de naam en het adres van die gemachtigde vertegenwoordiger;
3.2.
een schriftelijke verklaring dat dezelfde aanvraag niet is ingediend bij een andere aangemelde instantie;
3.3.
de technische documentatie aan de hand waarvan kan worden beoordeeld of het product met digitale elementen voldoet aan de toepasselijke essentiële cyberbeveiligingsvereisten van deel I van bijlage I en de procedures inzake de respons op kwetsbaarheden van de fabrikant van deel II van bijlage I, en die een adequate analyse en beoordeling van de risico’s omvat. In de technische documentatie worden de toepasselijke vereisten vermeld en de documentatie heeft, voor zover relevant voor de beoordeling, betrekking op het ontwerp, de vervaardiging en de werking van het product met digitale elementen. De technische documentatie bevat, indien van toepassing, ten minste de in bijlage VII vermelde elementen;
3.4.
```

### eu-cyber-resilience-act-2024-2847 p-a2a26d7fb35160f0708091d7 (context by lk-e4b7a9d1-e8d2-4c71-9a3b-f1e7a9c20004)

```text
het bewijsmateriaal voor de adequaatheid van de technische ontwerp- en ontwikkelingsoplossingen en de procedures inzake de respons op kwetsbaarheden. In het bewijsmateriaal worden alle gebruikte documenten vermeld, met name wanneer de desbetreffende geharmoniseerde normen of technische specificaties niet volledig zijn toegepast. Zo nodig worden ook de resultaten vermeld van tests die door een geschikt laboratorium van de fabrikant of namens en onder de verantwoordelijkheid van de fabrikant door een ander laboratorium zijn verricht.
4. De aangemelde instantie:
4.1.
onderzoekt de technische documentatie en het bewijsmateriaal om te beoordelen of het technisch ontwerp en de ontwikkeling van het product met digitale elementen voldoen aan de essentiële cyberbeveiligingsvereisten van deel I van bijlage I en of de door de fabrikant ingestelde procedures inzake de respons op kwetsbaarheden voldoen aan de essentiële cyberbeveiligingsvereisten van deel II van bijlage I;
4.2.
controleert of de monsters overeenkomstig de technische documentatie zijn ontwikkeld of vervaardigd, en stelt vast welke elementen zijn ontworpen en ontwikkeld overeenkomstig de toepasselijke bepalingen van de desbetreffende geharmoniseerde normen of technische specificaties, alsook welke elementen zijn ontworpen en ontwikkeld zonder de desbetreffende bepalingen van die normen toe te passen;
4.3.
verricht de nodige onderzoeken en tests, of laat die verrichten om, wanneer de fabrikant ervoor heeft gekozen de oplossingen uit de desbetreffende geharmoniseerde normen of technische specificaties voor de vereisten van bijlage I toe te passen, te controleren of die op de juiste wijze zijn toegepast;
4.4.
verricht de nodige onderzoeken en tests, of laat die verrichten om, ingeval de oplossingen in de desbetreffende geharmoniseerde normen of technische specificaties voor de cyberbeveiligingsvereisten van bijlage I niet zijn toegepast, te controleren of de door de fabrikant gekozen oplossingen aan de desbetreffende essentiële cyberbeveiligingsvereisten voldoen;
4.5.
stelt in overleg met de fabrikant de plaats vast waar de onderzoeken en tests zullen worden uitgevoerd.
5. De aangemelde instantie stelt een evaluatieverslag op over de overeenkomstig punt 4 verrichte activiteiten en de resultaten daarvan. Onverminderd haar verplichtingen jegens de aanmeldende autoriteiten, maakt de aangemelde instantie de inhoud van dat verslag uitsluitend met instemming van de fabrikant geheel of gedeeltelijk openbaar.
6. Wanneer het type en de procedures inzake de respons op kwetsbaarheden aan de essentiële cyberbeveiligingsvereisten van bijlage I voldoen, verstrekt de aangemelde instantie de fabrikant een certificaat van EU-typeonderzoek. Het certificaat bevat de naam en het adres van de fabrikant, de conclusies van het onderzoek, de eventuele voorwaarden voor de geldigheid ervan en de nodige gegevens voor de identificatie van het goedgekeurde type en de goedgekeurde procedures inzake de respons op kwetsbaarheden. Bij het certificaat kunnen één of meerdere bijlagen worden gevoegd.
Het certificaat en de bijlagen bevatten alle relevante informatie om de conformiteit van de vervaardigde of ontwikkelde producten met digitale elementen met het onderzochte type en de onderzochte procedures inzake de respons op kwetsbaarheden te kunnen evalueren en controle tijdens het gebruik mogelijk te maken.
Wanneer het type en de procedures inzake de respons op kwetsbaarheden niet voldoen aan de toepasselijke essentiële cyberbeveiligingsvereisten van bijlage I, weigert de aangemelde instantie een certificaat van EU-typeonderzoek af te geven en stelt zij de aanvrager daarvan in kennis, met vermelding van de gedetailleerde redenen voor haar weigering.
7. De aangemelde instantie houdt zich op de hoogte van alle veranderingen in de algemeen erkende stand van de techniek die erop wijzen dat het goedgekeurde type en de goedgekeurde procedures inzake de respons op kwetsbaarheden mogelijk niet langer voldoen aan de toepasselijke essentiële cyberbeveiligingsvereisten van bijlage I, en bepaalt of dergelijke wijzigingen nader onderzoek vereisen. Als dat het geval is, stelt de aangemelde instantie de fabrikant daarvan in kennis.
De fabrikant brengt de aangemelde instantie die de technische documentatie betreffende het certificaat van EU-typeonderzoek bewaart op de hoogte van alle wijzigingen van het goedgekeurde type en de goedgekeurde procedures inzake de respons op kwetsbaarheden die van invloed kunnen zijn op de conformiteit met de essentiële cyberbeveiligingsvereisten van bijlage I of de voorwaarden voor de geldigheid van het certificaat. Dergelijke wijzigingen vereisen een aanvullende goedkeuring in de vorm van een bijvoegsel bij het oorspronkelijke certificaat van EU-typeonderzoek.
8. De aangemelde instantie verricht periodieke audits om ervoor te zorgen dat de in deel II van bijlage I beschreven procedures inzake de respons op kwetsbaarheden adequaat worden uitgevoerd.
9. Elke aangemelde instantie brengt haar aanmeldende autoriteiten op de hoogte van de door haar verstrekte of ingetrokken certificaten van EU-typeonderzoek en eventuele bijvoegsels daarbij, en verstrekt haar aanmeldende autoriteiten op gezette tijden of op verzoek een lijst van geweigerde, geschorste of anderszins beperkte certificaten en eventuele bijvoegsels daarbij.
```

### eu-cyber-resilience-act-2024-2847 p-c7cfc5ec1218f93911d33a99 (context by lk-e6a71d02-e25a-4b13-8c40-8df9b31c0006)

```text
Enisa verstrekt en voert, in samenwerking met het CSIRT-netwerk, specificaties uit voor de technische, operationele en organisatorische maatregelen met betrekking tot de oprichting, het onderhoud en de veilige werking van het in lid 1 bedoelde centrale meldingsplatform, waaronder ten minste de beveiligingsregelingen in verband met de oprichting, de werking en het onderhoud van het centrale meldingsplatform, alsook de elektronische endpoints voor melding die zijn opgezet door de CSIRT’s die zijn aangewezen als coördinatoren op nationaal niveau en door Enisa op Unieniveau, met inbegrip van procedurele aspecten om ervoor te zorgen dat, wanneer voor een gemelde kwetsbaarheid geen corrigerende of risicobeperkende maatregelen beschikbaar zijn, informatie over die kwetsbaarheid wordt gedeeld in overeenstemming met strikte beveiligingsprotocollen en alleen voor zover dat noodzakelijk is.
6.
Wanneer een als coördinator aangewezen CSIRT op de hoogte is gebracht van een actief uitgebuite kwetsbaarheid in het kader van een procedure voor gecoördineerde bekendmaking van kwetsbaarheden als bedoeld in artikel 12, lid 1, van Richtlijn (EU) 2022/2555, kan het als coördinator aangewezen CSIRT dat de melding als eerste ontvangt, de verspreiding van de desbetreffende melding via het centrale meldingsplatform op basis van gegronde cyberbeveiligingsgerelateerde redenen uitstellen gedurende een periode die niet langer dan strikt noodzakelijk is en totdat de bij de gecoördineerde bekendmaking van kwetsbaarheden betrokken partijen hun toestemming voor bekendmaking hebben gegeven. Dat vereiste belet fabrikanten niet om op vrijwillige basis een dergelijke kwetsbaarheid in overeenstemming met de procedure van dit artikel te melden.
```

### eu-cyber-resilience-act-2024-2847 p-bd7c1674053b5e699c389d94 (cited by lk-e6a71d02-e25a-4b13-8c40-8df9b31c0006)

```text
Artikel 17
Andere bepalingen in verband met melding
1.
Enisa kan aan het uit hoofde van artikel 16 van Richtlijn (EU) 2022/2555 opgerichte Europese netwerk van verbindingsorganisaties voor cybercrises (EU-CyCLONe) informatie verstrekken waarvan melding is gedaan op grond van artikel 14, leden 1 en 3, en artikel 15, leden 1 en 2, van deze verordening, indien die informatie relevant is voor het gecoördineerde beheer van grootschalige incidenten en crises op het gebied van cyberbeveiliging op operationeel niveau. Om die relevantie te bepalen, kan Enisa, indien beschikbaar, technische analyses die door het CSIRT-netwerk worden uitgevoerd, in aanmerking nemen.
2.
Indien bewustmaking van het publiek noodzakelijk is om een ernstig incident met gevolgen voor de beveiliging van het product met digitale elementen te voorkomen of te beperken of om een lopend incident af te handelen, of indien de bekendmaking van het incident anderszins in het algemeen belang is, kan het als coördinator aangewezen CSIRT van de betrokken lidstaat, na raadpleging van de betrokken fabrikant en, indien passend, in samenwerking met Enisa, het publiek over het incident informeren of de fabrikant verplichten dat te doen.
3.
Enisa stelt, op basis van de op grond van artikel 14, leden 1 en 3, en artikel 15, leden 1 en 2, van deze verordening ontvangen meldingen, om de 24 maanden een technisch verslag op over opkomende trends met betrekking tot cyberbeveiligingsrisico’s in producten met digitale elementen en dient dat in bij de samenwerkingsgroep die is opgericht op grond van artikel 14 van Richtlijn (EU) 2022/2555. Het eerste verslag wordt ingediend binnen 24 maanden nadat de in artikel 14, leden 1 en 3, van deze verordening vastgestelde verplichtingen van toepassing worden. Enisa neemt relevante informatie uit zijn technische verslagen op in zijn verslag over de stand van zaken op het gebied van de cyberbeveiliging in de Unie op grond van artikel 18 van Richtlijn (EU) 2022/2555.
4.
De loutere handeling van melding overeenkomstig artikel 14, leden 1 en 3, of artikel 15, leden 1 en 2, brengt voor de meldende natuurlijke of rechtspersoon geen verhoogde aansprakelijkheid met zich mee.
5.
Nadat een beveiligingsupdate of een andere vorm van corrigerende of risicobeperkende maatregel beschikbaar is, voegt Enisa, in overleg met de fabrikant van het product met digitale elementen, de openbaar bekende kwetsbaarheid waarvan op grond van artikel 14, lid 1, of artikel 15, lid 1, van deze verordening melding is gedaan, toe aan de op grond van artikel 12, lid 2, van Richtlijn (EU) 2022/2555 opgerichte Europese kwetsbaarheidsdatabase.
6.
De als coördinatoren aangewezen CSIRT’s verlenen helpdeskondersteuning aan fabrikanten met betrekking tot de rapportageverplichtingen op grond van artikel 14, en met name aan fabrikanten die als micro-onderneming of als kleine of middelgrote onderneming kunnen worden aangemerkt.
```

### eu-cyber-resilience-act-2024-2847 p-163ade5495d7e55935bb6611 (context by lk-e6a71d02-e25a-4b13-8c40-8df9b31c0006)

```text
Artikel 18
Gemachtigde vertegenwoordigers
1.
Een fabrikant kan door middel van een schriftelijk mandaat een gemachtigde vertegenwoordiger aanwijzen.
2.
De verplichtingen uit hoofde van artikel 13, leden 1 tot en met 11, artikel 13, lid 12, eerste alinea, en artikel 13, lid 14, maken geen deel uit van het mandaat van de gemachtigde vertegenwoordiger.
3.
Een gemachtigde vertegenwoordiger voert de taken uit die gespecificeerd zijn in het mandaat dat hij van de fabrikant heeft ontvangen. De gemachtigde vertegenwoordiger legt op verzoek een kopie van het mandaat over aan de markttoezichtautoriteiten. Het mandaat stelt de gemachtigde vertegenwoordiger in staat ten minste het volgende te doen:
a)
hij houdt de EU-conformiteitsverklaring als bedoeld in artikel 28 en de technische documentatie als bedoeld in artikel 31 gedurende een periode van ten minste tien jaar nadat het product met digitale elementen in de handel is gebracht of gedurende de ondersteuningsperiode indien die langer is, ter beschikking van de markttoezichtautoriteiten;
b)
hij verstrekt een markttoezichtautoriteit, wanneer die autoriteit daartoe een met redenen omkleed verzoek indient, alle benodigde informatie en documentatie om de conformiteit van het product met digitale elementen aan te tonen;
c)
hij verleent op verzoek van de markttoezichtautoriteiten medewerking aan alle genomen maatregelen om de risico’s van een product met digitale elementen die onder het mandaat van de gemachtigde vertegenwoordiger vallen, weg te nemen.
```

