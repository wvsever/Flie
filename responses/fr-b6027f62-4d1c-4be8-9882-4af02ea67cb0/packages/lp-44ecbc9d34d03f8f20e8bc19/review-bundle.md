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
  "detail": "run by the remote factory executor at 4e227d1364426773ead7d021b10d462eb86d1bd1"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.1,
  "detail": "run by the remote factory executor at 4e227d1364426773ead7d021b10d462eb86d1bd1"
 }
]
```

## lk-3ef57c36-b542-4608-9bf0-152fc2bd957e

- inputSha256: `135c63e8b333107da832eebc0312d64479820c0475820518dafaa3def19f6098`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-553a7ed8152b28d177ff3e60 (context), flemish-energy-decree-2009/p-1e0688b13ba2a1b6b3934277 (cited), flemish-energy-decree-2009/p-8f6f6c633dc94ef6445b7321 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-3ef57c36-b542-4608-9bf0-152fc2bd957e","kind":"reference","title":"Delegated quality controls for contractors and service providers","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-1e0688b13ba2a1b6b3934277","versionId":"1356275","versionStart":"2018-12-24","quote":"De Vlaamse Regering kan in het kader van de uitvoering van de verplichtingen die worden opgelegd door of krachtens dit decreet, kwaliteitseisen en kwaliteitscontroles opleggen aan aannemers van werken en diensten. De Vlaamse Regering kan nadere regels bepalen voor de manier waarop die eisen en controles worden uitgevoerd. De Vlaamse Regering kan eisen bepalen waaraan de personen of organisaties die de controles uitvoeren moeten voldoen."}],"actor":{"text":"Flemish Government","evidenceIds":["e1"]},"action":{"text":"May impose quality requirements and quality controls on contractors of works and services implementing obligations under the decree; may define execution and inspector requirements.","evidenceIds":["e1"]},"limitations":["Article 10.1.6. Does not itself establish a specific contractor certification, inspection or testing frequency.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-3f3c1f25-1957-4e27-acfc-185fdd62bf69

- inputSha256: `ec24e2750bc4c4e27301e36213591906e4e23b53ebec2defca4d4af5eb407997`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-c867e7873f042048fe7b4aaa (context), flemish-energy-decree-2009/p-4401169bac2bcbdf9ef1d677 (cited), flemish-energy-decree-2009/p-0685277ae76d36fe52e451f7 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-3f3c1f25-1957-4e27-acfc-185fdd62bf69","kind":"reference","title":"Data subject control over meter personal data","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-4401169bac2bcbdf9ef1d677","versionId":"1375229","versionStart":"2019-06-21","quote":"De betrokkene behoudt de zeggenschap over zijn persoonsgegevens uit de digitale meter, de elektronische meter en de analoge meter conform de diverse rechten en plichten voorzien door de wetgever, tenzij op basis van de gevallen en onder de voorwaarden en waarborgen, bepaald door of krachtens wet of decreet."}],"actor":{"text":"Data subject","evidenceIds":["e1"]},"action":{"text":"Retains control over personal data from digital, electronic and analogue meters in accordance with statutory rights and duties.","evidenceIds":["e1"]},"exceptions":[{"text":"Cases, conditions and safeguards provided by or under law or decree.","evidenceIds":["e1"]}],"limitations":["Article 4.1.22/4. Not a declaration of absolute ownership or consent as sole lawful basis.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-3f556a4d-beb3-4f4f-b794-3591cb58c9b2

- inputSha256: `e65bf969e10ab800c5fdf77e2bb67995a2717428b4f7486bc88af0a9a8101b9a`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-d5c82ed5fd442602084840ce (context), flemish-energy-decree-2009/p-f68f775fc1403a16980687f1 (cited), flemish-energy-decree-2009/p-09acae613b1fe848935666e4 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-3f556a4d-beb3-4f4f-b794-3591cb58c9b2","kind":"reference","title":"Delegated levy collection and information procedures","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-f68f775fc1403a16980687f1","versionId":"1327752","versionStart":"2018-01-01","quote":"§ 1. De Vlaamse Regering kan nadere regels bepalen betreffende de procedure en de modaliteiten voor de vordering van de heffing door de toegangshouder, de betaling van de geïnde bedragen aan het Energiefonds en de invordering. Ze bepaalt welke informatie aan de Vlaamse Belastingdienst moet worden meegedeeld en de inlichtingen die nodig zijn voor de controle en de invordering van de heffing."}],"actor":{"text":"Flemish Government","evidenceIds":["e1"]},"action":{"text":"May determine detailed procedures and modalities for access-holder collection, payment to Energy Fund and enforcement; determines information to report to Flemish Tax Service and needed for control and collection.","evidenceIds":["e1"]},"limitations":["Article 14.2.3 §1.","Archived wording only; verify authentic publication, operative dates, cross-references, calculation notation, units and implementing provisions. Evidence extraction preserves flattened text, not mathematical layout. Independent legal and technical review required; not an executable rule."]}
```

## lk-40630c7c-5f92-4ec9-9e97-7e6491ce7606

- inputSha256: `278b03a8128f9980a508a458fb316124a061d6e03afa54fafea806c381bf0668`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-0339ab49475605bc72b6ece7 (context), flemish-energy-decree-2009/p-101c24394addbc9ec6fc9f46 (cited), flemish-energy-decree-2009/p-cf2d490b0c2b6176c6c53a12 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-40630c7c-5f92-4ec9-9e97-7e6491ce7606","kind":"reference","title":"Funding-gap calculation parameters and banding-factor maximum","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-101c24394addbc9ec6fc9f46","versionId":"1413929","versionStart":"2021-01-01","versionEnd":"2999-12-31","quote":"§ 4. De Vlaamse Regering bepaalt de methodiek voor de berekening van de onrendabele top en houdt daarbij minstens rekening met de volgende parameters :"},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-101c24394addbc9ec6fc9f46","versionId":"1413929","versionStart":"2021-01-01","versionEnd":"2999-12-31","quote":"1° de geraamde investeringskosten in het geval van nieuwe projecten, de investeringskosten gebruikt bij de bepaling van de oorspronkelijke onrendabele top voor lopende projecten en nieuwe projecten met een startdatum vanaf 1 augustus tot en met 31 december van het lopende kalenderjaar tijdens de afschrijvingsperiode, en de vervangingsinvesteringskosten voor lopende projecten na de afschrijvingsperiode;"},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-101c24394addbc9ec6fc9f46","versionId":"1413929","versionStart":"2021-01-01","versionEnd":"2999-12-31","quote":"2° de afschrijvingsperiode;"},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-101c24394addbc9ec6fc9f46","versionId":"1413929","versionStart":"2021-01-01","versionEnd":"2999-12-31","quote":"3° de brandstofkosten;"},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-101c24394addbc9ec6fc9f46","versionId":"1413929","versionStart":"2021-01-01","versionEnd":"2999-12-31","quote":"4° de elektriciteitsprijs."},{"id":"e6","sourceId":"flemish-energy-decree-2009","passageId":"p-101c24394addbc9ec6fc9f46","versionId":"1413929","versionStart":"2021-01-01","versionEnd":"2999-12-31","quote":"In afwijking van het eerste lid, 1°, wordt voor installaties voor de productie van groene stroom met startdatum voor 1 januari 2013 ook rekening gehouden met het nog niet afgeschreven gedeelte van de oorspronkelijke investeringskosten of van latere extra investeringen, voor zover die voldoen aan de voorwaarden, vermeld in artikel 7.1.1, § 1, vierde lid. Tenzij anders door de Vlaamse Regering bepaald, wordt dit wat betreft het nog niet afgeschreven gedeelte van de oorspronkelijke investeringskosten berekend aan de hand van het oorspronkelijke afschrijvingsritme dat gehanteerd werd bij de indienstname van de betrokken installatie."},{"id":"e7","sourceId":"flemish-energy-decree-2009","passageId":"p-101c24394addbc9ec6fc9f46","versionId":"1413929","versionStart":"2021-01-01","versionEnd":"2999-12-31","quote":"Voor lopende projecten en nieuwe projecten met een startdatum vanaf 1 augustus tot en met 31 december van het lopende kalenderjaar voor de productie van groene stroom of voor warmte-krachtkoppeling wordt de onrendabele top tijdens de afschrijvingsperiode bedoeld in artikel 7.1.1, § 2 of § 3, of in artikel 7.1.2, § 2 of § 3, niet geactualiseerd wanneer in de methodiek voor een projectcategorie brandstofkosten, vermeld in het eerste lid, 3°, van toepassing kunnen zijn. De onrendabele top voor de productie van groene stroom in een installatie met een startdatum voor 1 januari 2013, vermeld in artikel 7.1.1, § 1, wordt niet geactualiseerd. Voor alle andere lopende projecten en nieuwe projecten met een startdatum vanaf 1 augustus tot en met 31 december van het lopende kalenderjaar voor de productie van groene stroom of voor warmte-krachtkoppeling wordt de onrendabele top enkel geactualiseerd afhankelijk van de elektriciteitsprijs."},{"id":"e8","sourceId":"flemish-energy-decree-2009","passageId":"p-101c24394addbc9ec6fc9f46","versionId":"1413929","versionStart":"2021-01-01","versionEnd":"2999-12-31","quote":"In afwijking van het derde lid wordt voor alle lopende projecten en nieuwe projecten met een startdatum vanaf 1 augustus tot en met 31 december van het lopende kalenderjaar voor de productie van groene stroom of voor warmtekracht koppeling de onrendabele top tijdens de afschrijvingsperiode, vermeld in artikel 7.1.1, § 2 of § 3, of in artikel 7.1.2, § 2 of § 3, wel geactualiseerd op basis van de tarieven van de vennootschapsbelasting."},{"id":"e9","sourceId":"flemish-energy-decree-2009","passageId":"p-101c24394addbc9ec6fc9f46","versionId":"1413929","versionStart":"2021-01-01","versionEnd":"2999-12-31","quote":"De Vlaamse Regering kan in het kader van de berekeningsmethodiek van de onrendabele top maximumwaarden opleggen voor de parameters, vermeld in het eerste lid, of voor de bandingfactoren."},{"id":"e10","sourceId":"flemish-energy-decree-2009","passageId":"p-101c24394addbc9ec6fc9f46","versionId":"1413929","versionStart":"2021-01-01","versionEnd":"2999-12-31","quote":"De bandingfactor bedraagt in elk geval nooit meer dan 1,25."}],"actor":{"text":"Flemish Government","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10"]},"action":{"text":"Set funding-gap methodology accounting for relevant investment costs, depreciation period, fuel costs and electricity price; apply specified historical and ongoing-project updating rules including corporation-tax rate exception; may set parameter or banding-factor maxima.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10"]},"conditions":[{"text":"Project category and start date determine investment-cost and updating treatment.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10"]}],"quantities":[{"text":"Banding factor never exceeds 1.25 under this provision.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10"]}],"limitations":["Article 7.1.4/1 §4. Do not implement formula from this summary; verify full methodology, technology-specific criteria and amendments.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-417a31b0-f418-4ccd-8619-1a9c4a8374a2

- inputSha256: `eab6033fa3573dc42dacfe4fed54f8c5fa9942d87198018861cc84163dd66e56`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-b16a613b5c5274f30daeffb9 (context), flemish-energy-decree-2009/p-d023ba2c9d8e7c13b07c9729 (cited), flemish-energy-decree-2009/p-a052f117dda2f7257d822b11 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-417a31b0-f418-4ccd-8619-1a9c4a8374a2","kind":"prohibition","title":"Distribution operator production and participation restrictions","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-d023ba2c9d8e7c13b07c9729","versionId":"1504680","versionStart":"2024-06-13","quote":"§ 2. Een distributienetbeheerder, zijn werkmaatschappij, en hun dochtervennootschappen die rechtspersoonlijkheid hebben, kunnen:"},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-d023ba2c9d8e7c13b07c9729","versionId":"1504680","versionStart":"2024-06-13","quote":"1° geen activiteiten ondernemen voor de productie van energie, behalve om het eigen energieverbruik te dekken;"},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-d023ba2c9d8e7c13b07c9729","versionId":"1504680","versionStart":"2024-06-13","quote":"2° niet participeren in een rechtspersoon die actief is in de productie van energie. Onder het voormelde verbod valt niet de productie om het eigen energieverbruik van die rechtspersoon te dekken."},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-d023ba2c9d8e7c13b07c9729","versionId":"1504680","versionStart":"2024-06-13","quote":"In afwijking van het eerste lid kunnen een distributienetbeheerder, zijn werkmaatschappij of hun dochtervennootschappen die rechtspersoonlijkheid hebben, activiteiten ondernemen voor de productie van thermische energie of participeren in een rechtspersoon die actief is in de productie van thermische energie voor zover deze activiteit tijdelijk is."},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-d023ba2c9d8e7c13b07c9729","versionId":"1504680","versionStart":"2024-06-13","quote":"De maximale tijdsperiode waarbinnen de distributienetbeheerder, zijn werkmaatschappij of hun dochtervennootschappen die rechtspersoonlijkheid hebben, de activiteiten, vermeld in het tweede lid, kunnen ondernemen, bedraagt tien jaar. Deze termijn van tien jaar kan evenwel op basis van een grondig onderbouwde motivatie telkens met zestig maanden verlengd worden. De gecumuleerde looptijd van de verlengingen kan echter nooit de originele afschrijvingstermijn die van toepassing is op de betrokken activa overschrijden. De Vlaamse Regering bepaalt de nadere regels aangaande de uitvoering van deze uitzondering en houdt hierbij rekening met de gevolgen voor de marktwerking."}],"actor":{"text":"Distribution operator, operating company and subsidiaries with legal personality","evidenceIds":["e1","e2","e3","e4","e5"]},"action":{"text":"Do not produce energy or participate in an energy producer except for own consumption; temporary thermal production or participation may qualify for derogation.","evidenceIds":["e1","e2","e3","e4","e5"]},"exceptions":[{"text":"Temporary thermal activity subject to implementing rules and justified extensions.","evidenceIds":["e1","e2","e3","e4","e5"]}],"timing":[{"text":"Maximum ten years for temporary thermal activity; extensions of 60 months with substantiated justification; cumulative extensions cannot exceed original depreciation period.","evidenceIds":["e1","e2","e3","e4","e5"]}],"limitations":["Article 4.1.8. assigned blocks 4–8. Verify cross-referenced provisions, actual implementing rules, operative version and actor classification. Historical dates and monetary amounts are not verified current entitlements or sanctions. Delegated authority is not automatic permission.","Archived wording only; independent legal review required. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-42054b22-e8e7-4a87-b6e5-5f5f63412ff6

- inputSha256: `af6489ebf99314f85e71fbd4768fadc56ca91672a7018d9f4b53e3615b4c63ce`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-30005bc1234bcf7ec76f045a (context), flemish-energy-decree-2009/p-88fec79c126d4067b2ab0698 (cited), flemish-energy-decree-2009/p-94fc74ad615e1ffd5babb4de (context), flemish-energy-decree-2009/p-ce2a8618d10b490e1e705739 (cited), flemish-energy-decree-2009/p-9e22097e8a1db1e4a06f7140 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-42054b22-e8e7-4a87-b6e5-5f5f63412ff6","kind":"prohibition","title":"Network operator electricity storage restrictions","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-88fec79c126d4067b2ab0698","versionId":"1507315","versionStart":"2025-01-01","quote":"§ 1. Een netbeheerder en zijn werkmaatschappij mogen geen elektriciteitsopslagfaciliteiten bezitten, ontwikkelen, beheren of exploiteren."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-88fec79c126d4067b2ab0698","versionId":"1507315","versionStart":"2025-01-01","quote":"In afwijking van het eerste lid mogen de netbeheerders elektriciteitsopslagfaciliteiten bezitten, ontwikkelen, beheren of exploiteren als het gaat om volledig geïntegreerde netwerkcomponenten en de Vlaamse Nutsregulator zijn goedkeuring heeft verleend of als aan elk van de volgende voorwaarden is voldaan:"},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-88fec79c126d4067b2ab0698","versionId":"1507315","versionStart":"2025-01-01","quote":"1° andere partijen, na een open, transparante en niet-discriminerende aanbestedingsprocedure, die de Vlaamse Nutsregulator toetst en goedkeurt, hebben geen recht verworven om dergelijke faciliteiten te bezitten, te ontwikkelen, te beheren of te exploiteren, of kunnen die diensten niet tegen redelijke kosten en binnen een redelijke termijn aanbieden;"},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-88fec79c126d4067b2ab0698","versionId":"1507315","versionStart":"2025-01-01","quote":"2° dergelijke faciliteiten zijn nodig voor de netbeheerders om hun verplichtingen na te leven in het kader van een efficiënt, betrouwbaar en veilig beheer van het distributiesysteem, vermeld in titel IV van dit decreet. De faciliteiten worden niet gebruikt om elektriciteit op de elektriciteitsmarkten of op de markten voor lokaal congestiebeheer te kopen of te verkopen;"},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-88fec79c126d4067b2ab0698","versionId":"1507315","versionStart":"2025-01-01","quote":"3° de Vlaamse Nutsregulator heeft de noodzaak van een dergelijke afwijking beoordeeld, heeft de aanbestedingsprocedure, waaronder de voorwaarden van die aanbestedingsprocedure, geëvalueerd en heeft zijn goedkeuring verleend."},{"id":"e6","sourceId":"flemish-energy-decree-2009","passageId":"p-88fec79c126d4067b2ab0698","versionId":"1507315","versionStart":"2025-01-01","quote":"De Vlaamse Nutsregulator kan regels of inkoopbepalingen opstellen voor de aanbestedingsprocedure om de billijkheid van de procedure te garanderen."},{"id":"e7","sourceId":"flemish-energy-decree-2009","passageId":"p-ce2a8618d10b490e1e705739","versionId":"1507315","versionStart":"2025-01-01","quote":"§ 3. Paragraaf 1 is niet van toepassing op elektriciteitsopslagfaciliteiten die gebruikt worden in het kader van het energiebeheer van de eigen gebouwen."}],"actor":{"text":"Network operator and operating company","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"]},"action":{"text":"Must not own, develop, manage or operate electricity storage facilities except under statutory derogations.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"]},"exceptions":[{"text":"Fully integrated network component with regulator approval; or all specified tender, necessity, non-market-use and regulatory approval conditions; own-building energy management excluded from §1.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"]}],"limitations":["Article 4.1.8/1/1 §§1 and 3. Verify all derogation conditions and operator role; distinguish ordinary battery installers.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-421c4dd9-e356-4351-afcc-8560d20d658a

- inputSha256: `12ca84e0983f7fe273944524e803d07a46da42c1602274d4e60d9fa7d491a172`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-b7df389fc3ea96817d73be7e (context), flemish-energy-decree-2009/p-9de70923a406384abb067b74 (cited), flemish-energy-decree-2009/p-2721e4209e64aa930c696d92 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-421c4dd9-e356-4351-afcc-8560d20d658a","kind":"financial","title":"Solar certificate eligibility and roof insulation","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-9de70923a406384abb067b74","versionId":"1504692","versionStart":"2024-06-13","quote":"Productie-installaties voor zonne-energie die na 1 januari 2010 in dienst worden genomen en die geïnstalleerd worden op woningen of woongebouwen, waarvan het dak of de zoldervloer niet geïsoleerd is, komen niet langer in aanmerking voor het toekennen van groenestroomcertificaten die kunnen worden aanvaard in het kader van de certificatenverplichting, bedoeld in artikel 7.1.10. De Vlaamse Regering bepaalt de nadere regels met betrekking tot de isolatievoorwaarde."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-9de70923a406384abb067b74","versionId":"1504692","versionStart":"2024-06-13","quote":"Voor installaties die elektriciteit produceren op basis van zonne-energie zijn alleen de groenestroomcertificaten aanvaardbaar voor de certificatenverplichting, vermeld in artikel 7.1.10, die zijn toegekend voor elektriciteit geproduceerd tijdens de periode dat de installatie kan genieten van minimumsteun vermeld in artikel 7.1.6."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-9de70923a406384abb067b74","versionId":"1504692","versionStart":"2024-06-13","quote":"In afwijking van het derde tot en met het zesde lid, zijn wat betreft productieinstallaties met startdatum vanaf 1 januari 2013 alleen de groenestroomcertificaten en warmte-krachtcertificaten, vermeld in artikel 7.1.1, § 2 en § 3, en artikel 7.1.2, § 2 en § 3, aanvaardbaar voor de certificatenverplichting, vermeld in artikel 7.1.10 en artikel 7.1.11. Wat productie-installaties voor zonne-energie betreft, voldoen die tevens aan de voorwaarden, vermeld in het tweede lid."}],"actor":{"text":"Applicant and authority assessing green electricity certificate eligibility","evidenceIds":["e1","e2","e3"]},"action":{"text":"Exclude the specified solar installations on uninsulated residential roofs or attic floors from certificates accepted for the certificate obligation; for solar, only certificates for electricity produced during the minimum-support period are acceptable, subject to the special regime for installations starting from 2013.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Solar installation commissioned after 1 January 2010 on dwelling or residential building for the insulation rule.","evidenceIds":["e1","e2","e3"]}],"limitations":["Article 7.1.5 §4. Historical certificate regime; verify start date, referenced articles 7.1.1, 7.1.2, 7.1.6 and delegated insulation criteria. Do not equate certificates with current installation subsidies.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-42366d96-19c5-44fd-8c17-7bcc1bd7da26

- inputSha256: `420d52387845556fcd6e75d8eb0bda89b2eb6e35f971d6ed28d0e3268d0bb428`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-08bcfbd3f1830073f55abce8 (context), flemish-energy-decree-2009/p-9276d9edee8b9a338815cd19 (cited), flemish-energy-decree-2009/p-7d1964f3f18952dc3ff0159f (context)

```json
{"schemaVersion":"1.1.0","id":"lk-42366d96-19c5-44fd-8c17-7bcc1bd7da26","kind":"deadline","title":"Data protection officer notification and remedy safeguards during energy investigations","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-9276d9edee8b9a338815cd19","versionId":"1384596","versionStart":"2019-09-12","quote":"Als de betrokkene in het geval, vermeld in het eerste lid, tijdens de periode, vermeld in het tweede lid, een verzoek indient op basis van artikel 12 tot en met 22 van de voormelde verordening, bevestigt de bevoegde functionaris voor gegevensbescherming de ontvangst daarvan."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-9276d9edee8b9a338815cd19","versionId":"1384596","versionStart":"2019-09-12","quote":"De bevoegde functionaris voor gegevensbescherming brengt de betrokkene schriftelijk, zo snel mogelijk en in elk geval binnen een maand vanaf de dag die volgt op de dag waarop hij het verzoek heeft ontvangen, op de hoogte van elke weigering of beperking van de rechten, vermeld in het eerste lid. De verdere informatie over de nadere redenen voor die weigering of die beperking hoeft niet te worden verstrekt als dat de decretale en reglementaire opdrachten van de personeelsleden die bevoegd zijn om toezicht uit te oefenen, vermeld in artikel 13.1.1, § 1 en de toezichthouders, vermeld in artikel 13.1.2, § 2, eerste lid, artikel 13.1.3, eerste lid, artikel 13.1.4, § 1, eerste lid, artikel 13.1.5, § 1, eerste lid, artikel 13.1.6, eerste lid en artikel 13.1.7, eerste lid, zou ondermijnen, met behoud van de toepassing van het achtste lid. Als het nodig is, kan de voormelde termijn met twee maanden worden verlengd, rekening houdend met het aantal aanvragen en de complexiteit ervan. De verwerkingsverantwoordelijke brengt de betrokkene binnen een maand vanaf de dag die volgt op de dag waarop hij het verzoek heeft ontvangen, op de hoogte van die verlenging en van de redenen voor het uitstel."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-9276d9edee8b9a338815cd19","versionId":"1384596","versionStart":"2019-09-12","quote":"De bevoegde functionaris voor gegevensbescherming informeert de betrokkene ook over de mogelijkheid om een verzoek in te dienen bij de Vlaamse toezichtcommissie voor de verwerking van persoonsgegevens conform artikel 10/5 van het decreet van 18 juli 2008 betreffende het elektronische bestuurlijke gegevensverkeer en om een beroep in rechte in te stellen."},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-9276d9edee8b9a338815cd19","versionId":"1384596","versionStart":"2019-09-12","quote":"De bevoegde functionaris voor gegevensbescherming noteert de feitelijke of juridische gronden waarop de beslissing is gebaseerd. Die informatie houdt hij ter beschikking van de voormelde Vlaamse toezichtcommissie."},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-9276d9edee8b9a338815cd19","versionId":"1384596","versionStart":"2019-09-12","quote":"Als een dossier dat persoonsgegevens als vermeld in het eerste lid, bevat, naar het Openbaar Ministerie is gestuurd en kan leiden tot activiteiten onder leiding van het Openbaar Ministerie of een onderzoeksrechter, en er onduidelijkheid is over het geheim van het onderzoek onder leiding van het Openbaar Ministerie of een onderzoeksrechter, mag de bevoegde functionaris voor gegevensbescherming op verzoek van de betrokkene overeenkomstig artikel 12 tot en met 22 van de voormelde verordening pas antwoorden nadat het Openbaar Ministerie of, in voorkomend geval, de onderzoeksrechter heeft bevestigd dat een antwoord het onderzoek niet in het gedrang brengt of kan brengen."}],"actor":{"text":"Competent data protection officer and controller","evidenceIds":["e1","e2","e3","e4","e5"]},"action":{"text":"Acknowledge rights request, notify refusal or restriction in writing, inform of Flemish Supervisory Commission request and judicial remedy, record factual or legal grounds and keep available to commission.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"Rights restricted during qualifying investigation.","evidenceIds":["e1","e2","e3","e4","e5"]}],"exceptions":[{"text":"Further reasons may be withheld if disclosure undermines supervisory duties; where dossier sent to prosecutor and investigation secrecy unclear, answer only after competent prosecutor or investigating judge confirms no prejudice.","evidenceIds":["e1","e2","e3","e4","e5"]}],"timing":[{"text":"Notify as soon as possible and within one month from day after receipt; possible two-month extension based on request complexity and volume, with notice and reasons within first month.","evidenceIds":["e1","e2","e3","e4","e5"]}],"limitations":["Article 13.1.1/1. Verify current GDPR restriction framework and procedural triggers.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-42f9a694-b225-4a23-a74e-fd06fcb02bfb

- inputSha256: `cc3a54f9ab1224372834d7ca7b1f8792d11e6c5abd8d605e5147590a472ef14d`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-27a644f55a03dc047ab48af8 (context), flemish-energy-decree-2009/p-53ef370658e8681c41bc845a (cited), flemish-energy-decree-2009/p-791d3810c9b2ef9d3faff237 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-42f9a694-b225-4a23-a74e-fd06fcb02bfb","kind":"reference","title":"EPB reporter central heating generator efficiency deviation","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-53ef370658e8681c41bc845a","versionId":"1490046","versionStart":"2023-12-17","quote":"2.7.11. Opwekkers voor centrale verwarming"},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-53ef370658e8681c41bc845a","versionId":"1490046","versionStart":"2023-12-17","quote":"Als bij controle de vastgestelde waarde van het installatierendement kleiner blijkt dan in de EPB-aangifte is vermeld, wordt de overeenkomstige afwijking op het vlak van het installatierendement, uitgedrukt in m2, op de volgende wijze bepaald:"},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-53ef370658e8681c41bc845a","versionId":"1490046","versionStart":"2023-12-17","quote":"(ηinst,aangifte – ηinst,vaststelling). Af,gross waarbij:"},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-53ef370658e8681c41bc845a","versionId":"1490046","versionStart":"2023-12-17","quote":"1° ηinst,aangifte: de waarde van het installatierendement die in de EPB-aangifte vermeld is, (-);"},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-53ef370658e8681c41bc845a","versionId":"1490046","versionStart":"2023-12-17","quote":"2° ηinst,vaststelling: de waarde van het installatierendement die bij controle vastgesteld is, (-);"},{"id":"e6","sourceId":"flemish-energy-decree-2009","passageId":"p-53ef370658e8681c41bc845a","versionId":"1490046","versionStart":"2023-12-17","quote":"3° Af,gross: de in de EPB-aangifte vermelde brutovloeroppervlakte, in m2."}],"actor":{"text":"Authority calculating administrative fine for EPB reporter","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"action":{"text":"Calculate deviation in m2 from declared minus observed installation efficiency multiplied by declared gross floor area.","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"conditions":[{"text":"Observed installation efficiency lower than declared.","evidenceIds":["e1","e2","e3","e4","e5","e6"]}],"limitations":["Annex part 2 section 2.7.11; deviation is not itself monetary penalty.","Archived wording only; verify authentic publication, operative dates, cross-references, calculation notation, units and implementing provisions. Evidence extraction preserves flattened text, not mathematical layout. Independent legal and technical review required; not an executable rule."]}
```

## lk-46c308a1-b8d6-4ebc-825b-71242b803a1a

- inputSha256: `93627018cc6b6c624150b18600add014cf453bf0a4a272e90d082d281dee4f96`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-d030e7d678baa89435ee3b0e (context), flemish-energy-decree-2009/p-883643dd6a8a7fb2e7bd4929 (cited), flemish-energy-decree-2009/p-1b9bf07febef307ac233e18d (context)

```json
{"schemaVersion":"1.1.0","id":"lk-46c308a1-b8d6-4ebc-825b-71242b803a1a","kind":"financial","title":"Flemish green electricity quota consumption reductions","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-883643dd6a8a7fb2e7bd4929","versionId":"1540849","versionStart":"2026-03-21","versionEnd":"2027-10-31","quote":"§ 3. In afwijking van paragraaf 2 wordt Ev vanaf 31 maart 2017 verminderd met de volgende hoeveelheden:"},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-883643dd6a8a7fb2e7bd4929","versionId":"1540849","versionStart":"2026-03-21","versionEnd":"2027-10-31","quote":"1° voor de afname tussen 1000 MWh en 20.000 MWh elektriciteit in het jaar n-1 op een bepaald afnamepunt, 47% van die afnameschijf, uitgedrukt in MWh, naar rato van de hoeveelheid elektriciteit die werd afgenomen op het afnamepunt gedurende de periode in het jaar n-1 waarin de betrokken persoon toegangshouder was. Die vermindering geldt alleen voor bedrijfsvestigingen waarvan de hoofdactiviteit behoort tot NACE-BEL 2025 RSZ-code 05 tot en met 33 (industrie en winning van delfstoffen), RSZ-code 46391, RSZ-code 52100 of RSZ-code 52241 en geldt enkel voor bedrijfsvestigingen waarvan hogervermelde RSZ-codes op 31 december van het afnamejaar door de toegangshouder in het toegangsregister zijn geregistreerd. Hiertoe dient de afnemer de betreffende RSZ-code mee te delen aan zijn toegangshouder;"},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-883643dd6a8a7fb2e7bd4929","versionId":"1540849","versionStart":"2026-03-21","versionEnd":"2027-10-31","quote":"2° voor de afname tussen 20.000 MWh en 100.000 MWh elektriciteit in het jaar n-1 op een bepaald afnamepunt, 80% van die afnameschijf, uitgedrukt in MWh, naar rato van de hoeveelheid elektriciteit die werd afgenomen op het afnamepunt gedurende de periode in het jaar n-1 waarin de betrokken persoon toegangshouder was;"},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-883643dd6a8a7fb2e7bd4929","versionId":"1540849","versionStart":"2026-03-21","versionEnd":"2027-10-31","quote":"3° voor de afname tussen 100.000 MWh en 250.000 MWh elektriciteit in het jaar n-1 op een bepaald afnamepunt, 80% van die afnameschijf, uitgedrukt in MWh, naar rato van de hoeveelheid elektriciteit die werd afgenomen op het afnamepunt gedurende de periode in het jaar n-1 waarin de betrokken persoon toegangshouder was;"},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-883643dd6a8a7fb2e7bd4929","versionId":"1540849","versionStart":"2026-03-21","versionEnd":"2027-10-31","quote":"4° voor de afname boven 250.000 MWh elektriciteit in het jaar n-1 op een bepaald afnamepunt, 98% van die afnameschijf, uitgedrukt in MWh, naar rato van de hoeveelheid elektriciteit die werd afgenomen op het afnamepunt gedurende de periode in het jaar n-1 waarin de betrokken persoon toegangshouder was;"},{"id":"e6","sourceId":"flemish-energy-decree-2009","passageId":"p-883643dd6a8a7fb2e7bd4929","versionId":"1540849","versionStart":"2026-03-21","versionEnd":"2027-10-31","quote":"5° de hoeveelheid elektriciteit waarvoor grote verbruikers of gegroepeerde verbruikers met een totaal verbruik van meer dan 5 GWh in naam van de certificaatplichtige groenestroomcertificaten hebben ingediend."},{"id":"e7","sourceId":"flemish-energy-decree-2009","passageId":"p-883643dd6a8a7fb2e7bd4929","versionId":"1540849","versionStart":"2026-03-21","versionEnd":"2027-10-31","quote":"De modaliteiten en de te volgen procedure voor de indiening van de groenestroomcertificaten door grote verbruikers of gegroepeerde verbruikers zullen worden bepaald door de Vlaamse Regering."},{"id":"e8","sourceId":"flemish-energy-decree-2009","passageId":"p-883643dd6a8a7fb2e7bd4929","versionId":"1540849","versionStart":"2026-03-21","versionEnd":"2027-10-31","quote":"Het geheel van afnamepunten van afnemers op een op 1 juli 2011 bestaand net dat voldoet aan de criteria van artikel 1.1.3, 56°/2, wordt als één afnamepunt beschouwd."},{"id":"e9","sourceId":"flemish-energy-decree-2009","passageId":"p-883643dd6a8a7fb2e7bd4929","versionId":"1540849","versionStart":"2026-03-21","versionEnd":"2027-10-31","quote":"Het geheel van afnamepunten van afnemers van een na 1 juli 2011 aangelegd net dat voldoet aan de criteria van artikel 1.1.3, 56°/2, wordt als één afnamepunt beschouwd, voor zover het gesloten distributienet is aangesloten op het transmissienet of het plaatselijk vervoersnet van elektriciteit."},{"id":"e10","sourceId":"flemish-energy-decree-2009","passageId":"p-883643dd6a8a7fb2e7bd4929","versionId":"1540849","versionStart":"2026-03-21","versionEnd":"2027-10-31","quote":"In afwijking van het derde en vierde lid wordt het geheel van afnemers die instaan voor het verzorgen van openbaar vervoer niet als één afnamepunt beschouwd."}],"actor":{"text":"Certificate-liable access holder calculating Ev for eligible offtake points.","evidenceIds":["e1"]},"action":{"text":"Article 7.1.10(3) provides reductions of 47% for the 1,000–20,000 MWh slice only for specified main-activity NACE-BEL 2025 RSZ codes and year-end registration, 80% for each 20,000–100,000 and 100,000–250,000 MWh slice, and 98% above 250,000 MWh. It also excludes specified quantities for which large or grouped consumers above 5 GWh submitted certificates on behalf of the liable party.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10"]},"limitations":["P1-011 package rq-f2ece3b5471b70290ab4e27ed2907510; archived Codex versions beginning 21 March 2026. Verify authentic current version and date conditions.","Reductions adjust Ev, not electricity invoices. Apply pro-rata registered-access-holder periods, sector code and registration requirements and closed-network aggregation exceptions. Construction NACE is not automatically eligible for the first slice.","Independent review required. No executable rule; empty collections do not imply absence."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-energy-decree-2009 p-553a7ed8152b28d177ff3e60 (context by lk-3ef57c36-b542-4608-9bf0-152fc2bd957e)

```text
De Vlaamse Regering kan de medewerking van de gemeenten en de openbare centra voor maatschappelijk welzijn opleggen voor taken die door of krachtens dit decreet aan de energiehuizen zijn opgedragen. De Vlaamse Regering bepaalt de vorm waarin die medewerking bestaat.
```

### flemish-energy-decree-2009 p-1e0688b13ba2a1b6b3934277 (cited by lk-3ef57c36-b542-4608-9bf0-152fc2bd957e)

```text
De Vlaamse Regering kan in het kader van de uitvoering van de verplichtingen die worden opgelegd door of krachtens dit decreet, kwaliteitseisen en kwaliteitscontroles opleggen aan aannemers van werken en diensten. De Vlaamse Regering kan nadere regels bepalen voor de manier waarop die eisen en controles worden uitgevoerd. De Vlaamse Regering kan eisen bepalen waaraan de personen of organisaties die de controles uitvoeren moeten voldoen.
```

### flemish-energy-decree-2009 p-8f6f6c633dc94ef6445b7321 (context by lk-3ef57c36-b542-4608-9bf0-152fc2bd957e)

```text
De houder van de erkenning als regelluwe zone rapporteert op regelmatige basis aan de Vlaamse overheid over de voortgang en de resultaten van zijn project. De Vlaamse Regering kan nadere regels bepalen voor de vorm, de inhoud en de regelmaat van die rapportering, en kan bepalen bij wie die rapportering wordt ingediend.
```

### flemish-energy-decree-2009 p-c867e7873f042048fe7b4aaa (context by lk-3f3c1f25-1957-4e27-acfc-185fdd62bf69)

```text
Onverminderd de toepassing van artikel 82 van de algemene verordening gegevensbescherming is de netbeheerder aan de betrokkene vergoeding verschuldigd van de schade die de betrokkene lijdt als gevolg van een inbreuk in verband met de persoonsgegevens die de netbeheerder beheert, valideert en bewaart. De betrokkene dient hiervoor enkel de schade en het oorzakelijk verband tussen de inbreuk en de schade te bewijzen.
De netbeheerder wordt in de rechten van de betrokkene gesteld ten opzichte van de veroorzaker van de inbreuk, voor de vergoeding die hij heeft betaald met toepassing van dit artikel.
```

### flemish-energy-decree-2009 p-4401169bac2bcbdf9ef1d677 (cited by lk-3f3c1f25-1957-4e27-acfc-185fdd62bf69)

```text
De betrokkene behoudt de zeggenschap over zijn persoonsgegevens uit de digitale meter, de elektronische meter en de analoge meter conform de diverse rechten en plichten voorzien door de wetgever, tenzij op basis van de gevallen en onder de voorwaarden en waarborgen, bepaald door of krachtens wet of decreet.
```

### flemish-energy-decree-2009 p-0685277ae76d36fe52e451f7 (context by lk-3f3c1f25-1957-4e27-acfc-185fdd62bf69)

```text
De netbeheerder of zijn werkmaatschappij beheert, verwerkt, beveiligt en bewaart de technische, relationele en meetgegevens met betrekking tot de toegangspunten tot zijn net, met het oog op de uitvoering van de taken inzake databeheer die hem worden opgelegd in artikel 4.1.8/2.
De netbeheerder of zijn werkmaatschappij beheert, verwerkt, beveiligt en bewaart de technische, relationele en meetgegevens met betrekking tot de toegangspunten tot zijn net, met het oog op de uitvoering van de taken als beheerder van het distributienet en het plaatselijk vervoernet van elektriciteit, die hem worden opgelegd in de artikelen 4.1.6 en 4.1.22, eerste lid, 2° en 4°.
De technische gegevens, de relationele gegevens en de meetgegevens, vermeld in het eerste en tweede lid, kunnen ook persoonsgegevens zijn.
Voor de verwerkingen van persoonsgegevens in het kader van de doeleinden, vermeld in het eerste, tweede en derde lid, is de netbeheerder de verwerkingsverantwoordelijke, vermeld in artikel 4, 7), van de algemene verordening gegevensbescherming.
De personeelsleden van de netbeheerder die zijn aangesteld als functionaris voor gegevensbescherming ontvangen bij de uitvoering van de aan hen of hun werkmaatschappij in het kader van de algemene verordening gegevensbescherming opgelegde verplichtingen geen directe instructies van de raad van bestuur van de netbeheerder, de Vlaamse overheid of van de publieke of particuliere rechtspersonen, vermeld in artikelen 4.1.22/7 tot en met 4.1.22/12.
```

### flemish-energy-decree-2009 p-d5c82ed5fd442602084840ce (context by lk-3f556a4d-beb3-4f4f-b794-3591cb58c9b2)

```text
Het tarief, vermeld in artikel 14.1.2, 1°, van dit decreet, wordt verminderd tot 0,00 euro als residentiële afnemer, vermeld in artikel 14.1.1, § 2, een beschermde afnemer is als vermeld in artikel 1.1.1, § 2, 7°, van het Energiebesluit van 19 november 2010.
Deze vermindering wordt toegepast pro rata temporis voor de periode dat de afnemer of het afnamepunt tot de categorieën, vermeld in het eerste lid, behoort.
```

### flemish-energy-decree-2009 p-f68f775fc1403a16980687f1 (cited by lk-3f556a4d-beb3-4f4f-b794-3591cb58c9b2)

```text
§ 1. De Vlaamse Regering kan nadere regels bepalen betreffende de procedure en de modaliteiten voor de vordering van de heffing door de toegangshouder, de betaling van de geïnde bedragen aan het Energiefonds en de invordering. Ze bepaalt welke informatie aan de Vlaamse Belastingdienst moet worden meegedeeld en de inlichtingen die nodig zijn voor de controle en de invordering van de heffing.
```

### flemish-energy-decree-2009 p-09acae613b1fe848935666e4 (context by lk-3f556a4d-beb3-4f4f-b794-3591cb58c9b2)

```text
§ 2. In afwijking van artikel 14.2.2, dienen de eerste doorstortingen door de toegangshouders op de rekening van het Vlaamse Gewest van alle door hen conform artikel 14.2.2, § 1, voor het heffingsjaar 2018 reeds geïnde heffingen pas tegen uiterlijk 30 juli 2018 te geschieden.
```

### flemish-energy-decree-2009 p-0339ab49475605bc72b6ece7 (context by lk-40630c7c-5f92-4ec9-9e97-7e6491ce7606)

```text
§ 3. Voor het VEKA een rapport aan de Vlaamse Regering en aan de minister bezorgt, organiseert het een stakeholderoverleg. De Vlaamse Regering kan de nadere regels bepalen voor het voorwerp en de methode van dit stakeholderoverleg, en voor de deelnemers eraan.
```

### flemish-energy-decree-2009 p-101c24394addbc9ec6fc9f46 (cited by lk-40630c7c-5f92-4ec9-9e97-7e6491ce7606)

```text
§ 4. De Vlaamse Regering bepaalt de methodiek voor de berekening van de onrendabele top en houdt daarbij minstens rekening met de volgende parameters :
1° de geraamde investeringskosten in het geval van nieuwe projecten, de investeringskosten gebruikt bij de bepaling van de oorspronkelijke onrendabele top voor lopende projecten en nieuwe projecten met een startdatum vanaf 1 augustus tot en met 31 december van het lopende kalenderjaar tijdens de afschrijvingsperiode, en de vervangingsinvesteringskosten voor lopende projecten na de afschrijvingsperiode;
2° de afschrijvingsperiode;
3° de brandstofkosten;
4° de elektriciteitsprijs.
In afwijking van het eerste lid, 1°, wordt voor installaties voor de productie van groene stroom met startdatum voor 1 januari 2013 ook rekening gehouden met het nog niet afgeschreven gedeelte van de oorspronkelijke investeringskosten of van latere extra investeringen, voor zover die voldoen aan de voorwaarden, vermeld in artikel 7.1.1, § 1, vierde lid. Tenzij anders door de Vlaamse Regering bepaald, wordt dit wat betreft het nog niet afgeschreven gedeelte van de oorspronkelijke investeringskosten berekend aan de hand van het oorspronkelijke afschrijvingsritme dat gehanteerd werd bij de indienstname van de betrokken installatie.
Voor lopende projecten en nieuwe projecten met een startdatum vanaf 1 augustus tot en met 31 december van het lopende kalenderjaar voor de productie van groene stroom of voor warmte-krachtkoppeling wordt de onrendabele top tijdens de afschrijvingsperiode bedoeld in artikel 7.1.1, § 2 of § 3, of in artikel 7.1.2, § 2 of § 3, niet geactualiseerd wanneer in de methodiek voor een projectcategorie brandstofkosten, vermeld in het eerste lid, 3°, van toepassing kunnen zijn. De onrendabele top voor de productie van groene stroom in een installatie met een startdatum voor 1 januari 2013, vermeld in artikel 7.1.1, § 1, wordt niet geactualiseerd. Voor alle andere lopende projecten en nieuwe projecten met een startdatum vanaf 1 augustus tot en met 31 december van het lopende kalenderjaar voor de productie van groene stroom of voor warmte-krachtkoppeling wordt de onrendabele top enkel geactualiseerd afhankelijk van de elektriciteitsprijs.
In afwijking van het derde lid wordt voor alle lopende projecten en nieuwe projecten met een startdatum vanaf 1 augustus tot en met 31 december van het lopende kalenderjaar voor de productie van groene stroom of voor warmtekracht koppeling de onrendabele top tijdens de afschrijvingsperiode, vermeld in artikel 7.1.1, § 2 of § 3, of in artikel 7.1.2, § 2 of § 3, wel geactualiseerd op basis van de tarieven van de vennootschapsbelasting.
De Vlaamse Regering kan in het kader van de berekeningsmethodiek van de onrendabele top maximumwaarden opleggen voor de parameters, vermeld in het eerste lid, of voor de bandingfactoren.
De bandingfactor bedraagt in elk geval nooit meer dan 1,25.
```

### flemish-energy-decree-2009 p-cf2d490b0c2b6176c6c53a12 (context by lk-40630c7c-5f92-4ec9-9e97-7e6491ce7606)

```text
§ 1. De werken en handelingen mogen pas worden aangevat nadat een startverklaring met voorafberekening is ingediend. De startverklaring met voorafberekening wordt voor het aanvatten van de werken en handelingen door de verslaggever namens de aangifteplichtige ingediend bij het VEKA.
De gegevens die aan de basis liggen van de keuze voor materialen en maatregelen om te voldoen aan de EPB-eisen, zijn opvraagbaar door het VEKA en de partijen die bij de werken en handelingen betrokken zijn. De architect en de ontwerper van de technische installatie stellen die gegevens op eerste verzoek ter beschikking.
```

### flemish-energy-decree-2009 p-b16a613b5c5274f30daeffb9 (context by lk-417a31b0-f418-4ccd-8619-1a9c4a8374a2)

```text
§ 1. De beheerder van het plaatselijk vervoernet van elektriciteit kan:
1° geen activiteiten ondernemen voor de productie van energie, behalve om het eigen energieverbruik te dekken;
2° niet participeren in een rechtspersoon die actief is in de productie van energie. Onder het voormelde verbod valt niet de productie om het eigen energieverbruik van die rechtspersoon te dekken.
```

### flemish-energy-decree-2009 p-d023ba2c9d8e7c13b07c9729 (cited by lk-417a31b0-f418-4ccd-8619-1a9c4a8374a2)

```text
§ 2. Een distributienetbeheerder, zijn werkmaatschappij, en hun dochtervennootschappen die rechtspersoonlijkheid hebben, kunnen:
1° geen activiteiten ondernemen voor de productie van energie, behalve om het eigen energieverbruik te dekken;
2° niet participeren in een rechtspersoon die actief is in de productie van energie. Onder het voormelde verbod valt niet de productie om het eigen energieverbruik van die rechtspersoon te dekken.
In afwijking van het eerste lid kunnen een distributienetbeheerder, zijn werkmaatschappij of hun dochtervennootschappen die rechtspersoonlijkheid hebben, activiteiten ondernemen voor de productie van thermische energie of participeren in een rechtspersoon die actief is in de productie van thermische energie voor zover deze activiteit tijdelijk is.
De maximale tijdsperiode waarbinnen de distributienetbeheerder, zijn werkmaatschappij of hun dochtervennootschappen die rechtspersoonlijkheid hebben, de activiteiten, vermeld in het tweede lid, kunnen ondernemen, bedraagt tien jaar. Deze termijn van tien jaar kan evenwel op basis van een grondig onderbouwde motivatie telkens met zestig maanden verlengd worden. De gecumuleerde looptijd van de verlengingen kan echter nooit de originele afschrijvingstermijn die van toepassing is op de betrokken activa overschrijden. De Vlaamse Regering bepaalt de nadere regels aangaande de uitvoering van deze uitzondering en houdt hierbij rekening met de gevolgen voor de marktwerking.
```

### flemish-energy-decree-2009 p-a052f117dda2f7257d822b11 (context by lk-417a31b0-f418-4ccd-8619-1a9c4a8374a2)

```text
De Vlaamse Regering stelt, op gezamenlijk voorstel van aardgasdistributienetbeheerders, een veiligheidscode vast. De voormelde veiligheidscode bepaalt de technische maatregelen die noodzakelijk zijn om de veiligheid van het aardgasdistributienet te garanderen. De voormelde veiligheidscode bevat minstens al de volgende elementen over het ontwerp, de aanleg, de exploitatie en de ingebruikstelling van alle installaties voor aardgasdistributie in het Vlaamse Gewest en in het kader van de uitvoering van werken door derden aan of in de nabije omgeving van installaties voor aardgasdistributie:
1° de technische kenmerken van het aardgasdistributienet met onder meer de toegepaste netdrukken;
2° de kenmerken van het gedistribueerde aardgas;
3° de ingravingsdiepte en de toegankelijkheid van de aardgasdistributieleidingen; 4° de bescherming tegen corrosie;
5° de gebruikte materialen en componenten;
6° de aanleg, de controle en het beproeven van aardgasdistributieleidingen;
7° de verplichtingen van derden voor, tijdens en na werken in de nabijheid van aardgasdistributie-installaties;
8° de exploitatievoorwaarden en de controles van de aardgasdistributie-installaties; 9° de tussenkomsten na gasreukmeldingen, incidenten of ongevallen;
10° de procedure in geval van opening van een gasmeter voor een netgebruiker.
De veiligheidscode, vermeld in het eerste lid, is van overeenkomstige toepassing op installaties van gesloten distributienetten, privédistributienetten en directe leidingen.
Voor dit artikel en de uitvoeringsbepalingen ervan wordt de handhaving, met inbegrip van de strafbaarstelling, uitgevoerd volgens de regels, vermeld in titel XVI van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid.
```

### flemish-energy-decree-2009 p-30005bc1234bcf7ec76f045a (context by lk-42054b22-e8e7-4a87-b6e5-5f5f63412ff6)

```text
De netbeheerder zorgt met eigen personeel en middelen of via een werkmaatschappij voor de voorbereiding van de beslissingen over de volgende strategische en vertrouwelijke aangelegenheden voor het netbeheer:
1° de exploitatie, het onderhoud en de ontwikkeling van het distributienet of het plaatselijk vervoernet van elektriciteit;
2° de toegang tot het distributienet of het plaatselijk vervoernet van elektriciteit, de aansluiting en aansluitingsvoorwaarden, de technische voorwaarden en de tarieven;
3° de boekhouding met betrekking tot het netbeheer;
4° de uitbesteding van de werkzaamheden voor de aansluiting, het netbeheer en meterbeheer.
De netbeheerder en zijn werkmaatschappij kunnen geen beroep doen op producenten, invoerders van buitenlands aardgas, aggregatoren, dienstverleners van flexibiliteit, evenwichtsverantwoordelijken, leveranciers of tussenpersonen of op ondernemingen die ermee verbonden of geassocieerd zijn, voor de uitvoering van de beslissingen over de volgende strategische en vertrouwelijke aangelegenheden voor het netbeheer:
1° contacten met de in aanmerking komende afnemers over de toegang tot het distributienet of het plaatselijk vervoernet van elektriciteit, de aansluitingsvoorwaarden, de technische voorwaarden en de tarieven;
2° de boekhouding met betrekking tot het netbeheer.
De Vlaamse Regering kan, na advies van de Vlaamse Nutsregulator, bepalen welke aanvullende aangelegenheden als strategisch en vertrouwelijk worden beschouwd in de zin van het eerste of tweede lid.
In afwijking van het eerste lid, kan de Vlaamse Regering de nadere voorwaarden bepalen waaronder de netbeheerder voor de uitoefening van zijn taken, vermeld in het eerste lid, toch een beroep kan doen op derden, met uitzondering van producenten, invoerders van buitenlands aardgas, leveranciers of tussenpersonen, bedrijven die als kerntaak het verwerken van data hebben of op ondernemingen die met die ondernemingen verbonden of geassocieerd zijn.
```

### flemish-energy-decree-2009 p-88fec79c126d4067b2ab0698 (cited by lk-42054b22-e8e7-4a87-b6e5-5f5f63412ff6)

```text
§ 1. Een netbeheerder en zijn werkmaatschappij mogen geen elektriciteitsopslagfaciliteiten bezitten, ontwikkelen, beheren of exploiteren.
In afwijking van het eerste lid mogen de netbeheerders elektriciteitsopslagfaciliteiten bezitten, ontwikkelen, beheren of exploiteren als het gaat om volledig geïntegreerde netwerkcomponenten en de Vlaamse Nutsregulator zijn goedkeuring heeft verleend of als aan elk van de volgende voorwaarden is voldaan:
1° andere partijen, na een open, transparante en niet-discriminerende aanbestedingsprocedure, die de Vlaamse Nutsregulator toetst en goedkeurt, hebben geen recht verworven om dergelijke faciliteiten te bezitten, te ontwikkelen, te beheren of te exploiteren, of kunnen die diensten niet tegen redelijke kosten en binnen een redelijke termijn aanbieden;
2° dergelijke faciliteiten zijn nodig voor de netbeheerders om hun verplichtingen na te leven in het kader van een efficiënt, betrouwbaar en veilig beheer van het distributiesysteem, vermeld in titel IV van dit decreet. De faciliteiten worden niet gebruikt om elektriciteit op de elektriciteitsmarkten of op de markten voor lokaal congestiebeheer te kopen of te verkopen;
3° de Vlaamse Nutsregulator heeft de noodzaak van een dergelijke afwijking beoordeeld, heeft de aanbestedingsprocedure, waaronder de voorwaarden van die aanbestedingsprocedure, geëvalueerd en heeft zijn goedkeuring verleend.
De Vlaamse Nutsregulator kan regels of inkoopbepalingen opstellen voor de aanbestedingsprocedure om de billijkheid van de procedure te garanderen.
```

### flemish-energy-decree-2009 p-94fc74ad615e1ffd5babb4de (context by lk-42054b22-e8e7-4a87-b6e5-5f5f63412ff6)

```text
§ 2. De Vlaamse Nutsregulator houdt regelmatig en minstens elke vijf jaar een openbare raadpleging over de bestaande elektriciteitsopslagfaciliteiten van de netbeheerder om de potentiële beschikbaarheid en belangstelling om in dergelijke faciliteiten te investeren, te evalueren. Als uit die openbare raadpleging blijkt dat derde partijen in staat zijn dergelijke installaties op een kosteneffectieve manier te bezitten, te ontwikkelen, te exploiteren of te beheren, ziet de Vlaamse Nutsregulator erop toe dat die activiteiten van de netbeheerders in dit verband binnen achttien maanden worden uitgefaseerd.
De Vlaamse Nutsregulator kan toestaan dat de netbeheerders een redelijke vergoeding ontvangen zodat ze de restwaarde van hun investering in die elektriciteitsopslagfaciliteiten kunnen terugverdienen.
Het eerste en het tweede lid zijn niet van toepassing op volledig geïntegreerde netwerkcomponenten of gedurende de gebruikelijke afschrijvingsperiode van nieuwe elektriciteitsopslagfaciliteiten als het over batterijen gaat waarbij een definitieve investeringsbeslissing vóór 4 juli 2019 is genomen, op voorwaarde dat dergelijke batterijopslagfaciliteiten aan al de volgende voorwaarden voldoen:
1° de batterijopslagfaciliteiten zijn uiterlijk twee jaar na de voormelde investeringsbeslissing met het netwerk verbonden;
2° de batterijopslagfaciliteiten zijn volledig in het distributiesysteem geïntegreerd;
3° de batterijopslagfaciliteiten worden uitsluitend gebruikt om de veiligheid van het netwerk reactief onmiddellijk te herstellen in geval van noodgevallen, als een dergelijke herstelmaatregel onmiddellijk van kracht wordt en wordt beëindigd zodra reguliere redispatching in staat is het probleem op te lossen;
4° de batterijopslagfaciliteiten worden niet gebruikt om elektriciteit te kopen of te verkopen op de elektriciteitsmarkt of de markt voor lokale congestie, met inbegrip van balanceringsmarkten.
```

### flemish-energy-decree-2009 p-ce2a8618d10b490e1e705739 (cited by lk-42054b22-e8e7-4a87-b6e5-5f5f63412ff6)

```text
§ 3. Paragraaf 1 is niet van toepassing op elektriciteitsopslagfaciliteiten die gebruikt worden in het kader van het energiebeheer van de eigen gebouwen.
```

### flemish-energy-decree-2009 p-9e22097e8a1db1e4a06f7140 (context by lk-42054b22-e8e7-4a87-b6e5-5f5f63412ff6)

```text
De activiteiten inzake databeheer op het distributienet omvatten volgende taken:
1° het af- en uitlezen van de digitale, elektronische en analoge meters en tellers op de toegangspunten van het distributienet voor:
a) allocatie, reconciliatie en facturatie in het kader van de aankoop en verkoop van elektriciteit en aardgas;
b) het aanbieden van energiediensten door een derde na expliciete en geïnformeerde toestemming van de afnemer;
c) netbeheer en operationele veiligheid;
d) verrekeningen die gepaard gaan met peer-to-peerhandel van de hoeveelheden groene stroom door één actieve afnemer aan één andere actieve afnemer en met energiedelen door actieve afnemers, energiegemeenschappen van burgers of hernieuwbare-energiegemeenschappen;
e) verrekeningen van de verkoop van groene stroom conform artikel 7.2.3;
2° het beheren van het toegangsregister;
3° het beheren, verwerken, beveiligen en bewaren van de technische, relationele en meetgegevens met betrekking tot de toegangspunten van het distributienet, en het instaan voor de waarachtigheid en nauwkeurigheid ervan;
4° de bepaling en de validatie van de injectie en de afname van de producenten en afnemers die aangesloten zijn op het distributienet;
5° het verstrekken van de nodige gegevens aan andere netbeheerders, de transmissienetbeheerder, de vervoeronderneming en de beheerder van het plaatselijk vervoernet in het kader van netbeheer en operationele veiligheid;
6° het faciliteren van de ontwikkeling van innovatieve diensten en producten als dat conform de regelgeving met betrekking tot de verwerking van persoonsgegevens is;
7° het verstrekken van de nodige gegevens aan de producenten, de evenwichtsverantwoordelijken, de bevrachters, de tussenpersonen, de leveranciers, de beheerder van het plaatselijk vervoernet, de transmissienetbeheerder, de aanbieders van energiediensten, de ESCO's, de aggregatoren, de deelnemers aan flexibiliteit, de dienstverleners van flexibiliteit, de aanvragers van flexibiliteit, energiegemeenschappen van burgers of hernieuwbare-energiegemeenschappen, de afnemers en de Vlaamse Nutsregulator, voor het vervullen van hun taken of om de energiemarkt te faciliteren en dit op een evenwaardige manier;
8° het verstrekken van de nodige gegevens aan overheden voor het uitoefenen van hun taak;
9° het verstrekken van geanonimiseerde gegevens voor wetenschappelijk onderzoek;
10° het verzamelen, berekenen, verwerken en bezorgen aan de betrokken marktpartijen, in overleg met de transmissienetbeheerder waar dat van toepassing is, van de informatie die nodig is om het flexibiliteitsvolume, het geleverde flexibiliteitsvolume per toegangspunt of allocatiepunt en de referentiecurve van het elektriciteitsafnameen injectieprofiel te berekenen conform de regels die voor de betrokken flexibiliteitsdienst of ondersteunende dienst worden bepaald, voor:
a) de valorisatie van de flexibiliteit die een energieoverdracht met zich meebrengt;
b) een gereguleerd product van een elektriciteitsdistributienetbeheerder;
c) de transmissienetbeheerder als hij dat nodig heeft;
11° het beheer van het flexibiliteitstoegangsregister;
```

### flemish-energy-decree-2009 p-b7df389fc3ea96817d73be7e (context by lk-421c4dd9-e356-4351-afcc-8560d20d658a)

```text
§ 3. Een groenestroomcertificaat kan worden ingediend in het kader van de certificatenverplichting, in de zin van § 1, 2°, tot tien jaar na de toekenning ervan.
```

### flemish-energy-decree-2009 p-9de70923a406384abb067b74 (cited by lk-421c4dd9-e356-4351-afcc-8560d20d658a)

```text
§ 4. De Vlaamse Regering legt de nadere criteria en procedures vast voor het voorleggen, aanvaarden en indienen van groenestroomcertificaten en warmtekrachtcertificaten.
Productie-installaties voor zonne-energie die na 1 januari 2010 in dienst worden genomen en die geïnstalleerd worden op woningen of woongebouwen, waarvan het dak of de zoldervloer niet geïsoleerd is, komen niet langer in aanmerking voor het toekennen van groenestroomcertificaten die kunnen worden aanvaard in het kader van de certificatenverplichting, bedoeld in artikel 7.1.10. De Vlaamse Regering bepaalt de nadere regels met betrekking tot de isolatievoorwaarde.
Voor de bijstook tot 60 % van hernieuwbare energiebronnen in een kolencentrale met een nominaal elektrisch vermogen van meer dan 50 MW, wordt het aantal voor de certificatenverplichting aanvaardbare groenestroomcertificaten verminderd met 50 %. Voor een kolencentrale met een nominaal elektrisch vermogen van meer dan 50 MW waar enkel hernieuwbare energiebronnen worden verbruikt wordt voor de eerste 60 % groenestroomproductie het aantal voor de certificatenverplichting aanvaardbare groenestroomcertificaten verminderd met 50 %.
In afwijking van het derde lid, wordt voor het gebruik van hernieuwbare energiebronnen in kolencentrales met een nominaal elektrisch vermogen van meer dan 50 MW die actief zijn op 1 januari 2011 en waar op en na deze datum niet langer producten worden verbruikt met de GN-codes 2701, 2702, 2703 of 2704, zoals bedoeld in de EG-verordening nr. 2031/2001 van de Europese Commissie van 6 augustus 2001 tot wijziging van bijlage I van EEG-Verordening nr. 2658/87 van de Raad met betrekking tot de tarief- en statistieknomenclatuur en het gemeenschappelijke douanetarief, het aantal voor de certificatenverplichting aanvaardbare groenestroomcertificaten verminderd met 4%. Dit percentage kan niet verhoogd worden tot en met 30 april 2026. Indien het percentage alsnog zou verhoogd worden, vergoedt de Vlaamse overheid de eigenaars van de desbetreffende installaties voor de geleden schade.
Het VEKA bepaalt de berekening van het aandeel hernieuwbare energiebronnen in de stroomproductie.
Voor installaties die elektriciteit produceren op basis van zonne-energie zijn alleen de groenestroomcertificaten aanvaardbaar voor de certificatenverplichting, vermeld in artikel 7.1.10, die zijn toegekend voor elektriciteit geproduceerd tijdens de periode dat de installatie kan genieten van minimumsteun vermeld in artikel 7.1.6.
In afwijking van het derde tot en met het zesde lid, zijn wat betreft productieinstallaties met startdatum vanaf 1 januari 2013 alleen de groenestroomcertificaten en warmte-krachtcertificaten, vermeld in artikel 7.1.1, § 2 en § 3, en artikel 7.1.2, § 2 en § 3, aanvaardbaar voor de certificatenverplichting, vermeld in artikel 7.1.10 en artikel 7.1.11. Wat productie-installaties voor zonne-energie betreft, voldoen die tevens aan de voorwaarden, vermeld in het tweede lid.
```

### flemish-energy-decree-2009 p-2721e4209e64aa930c696d92 (context by lk-421c4dd9-e356-4351-afcc-8560d20d658a)

```text
...
```

### flemish-energy-decree-2009 p-08bcfbd3f1830073f55abce8 (context by lk-42366d96-19c5-44fd-8c17-7bcc1bd7da26)

```text
Artikel 4.1.8, § 2, is niet van toepassing op de productie van thermische energie in projecten die op datum 1 januari 2018 al in aanbouw of operationeel zijn, of waarvoor op die datum de nodige vergunningen werden verkregen.
```

### flemish-energy-decree-2009 p-9276d9edee8b9a338815cd19 (cited by lk-42366d96-19c5-44fd-8c17-7bcc1bd7da26)

```text
Met toepassing van artikel 23, lid 1, e) en h), van de verordening (EU) 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van Richtlijn 95/46/EG (algemene verordening gegevensbescherming) kunnen de personeelsleden die bevoegd zijn om toezicht uit te oefenen, vermeld in artikel 13.1.1, § 1 en de toezichthouders, vermeld in artikel 13.1.2, § 2, eerste lid, artikel 13.1.3, eerste lid, artikel 13.1.4, § 1, eerste lid, artikel 13.1.5, § 1, eerste lid, artikel 13.1.6, eerste lid en artikel 13.1.7, eerste lid, beslissen de verplichtingen en de rechten, vermeld in artikel 12 tot en met 22 van de voormelde verordening, niet toe te passen bij de verwerkingen van persoonsgegevens in het kader van een onderzoek dat betrekking heeft op een welbepaalde natuurlijke persoon, als voldaan is aan de voorwaarden, vermeld in het tweede tot en met het tiende lid.
De afwijkingsmogelijkheid, vermeld in het eerste lid, geldt alleen gedurende de periode waarin de betrokkene het voorwerp uitmaakt van een controle, een onderzoek of de voorbereidende werkzaamheden die daarmee verband houden, in het kader van de decretale en reglementaire opdrachten van de personeelsleden die bevoegd zijn om toezicht uit te oefenen, vermeld in artikel 13.1.1, § 1 en de toezichthouders, vermeld in artikel 13.1.2, § 2, eerste lid, artikel 13.1.3, eerste lid, artikel 13.1.4, § 1, eerste lid, artikel 13.1.5, § 1, eerste lid, artikel 13.1.6, eerste lid en artikel 13.1.7, eerst lid, op voorwaarde dat het voor het goede verloop van het onderzoek noodzakelijk is of kan zijn dat de verplichtingen en de rechten, vermeld in artikel 12 tot en met 22 van de voormelde verordening, niet worden toegepast.
De duur van de voorbereidende werkzaamheden mag in voorkomend geval niet meer bedragen dan een jaar vanaf de ontvangst van een verzoek tot uitoefening van een van de rechten, vermeld in artikel 12 tot en met 22 van de voormelde verordening.
De persoonsgegevens, vermeld in het eerste lid, worden niet langer bewaard dan nodig is voor de doeleinden waarvoor ze worden verwerkt.
De afwijkingsmogelijkheid, vermeld in het eerste lid, heeft geen betrekking op de gegevens die losstaan van het voorwerp van het onderzoek dat of van de controle die de weigering of beperking van de rechten, vermeld in het eerste lid, rechtvaardigt.
Als de betrokkene in het geval, vermeld in het eerste lid, tijdens de periode, vermeld in het tweede lid, een verzoek indient op basis van artikel 12 tot en met 22 van de voormelde verordening, bevestigt de bevoegde functionaris voor gegevensbescherming de ontvangst daarvan.
De bevoegde functionaris voor gegevensbescherming brengt de betrokkene schriftelijk, zo snel mogelijk en in elk geval binnen een maand vanaf de dag die volgt op de dag waarop hij het verzoek heeft ontvangen, op de hoogte van elke weigering of beperking van de rechten, vermeld in het eerste lid. De verdere informatie over de nadere redenen voor die weigering of die beperking hoeft niet te worden verstrekt als dat de decretale en reglementaire opdrachten van de personeelsleden die bevoegd zijn om toezicht uit te oefenen, vermeld in artikel 13.1.1, § 1 en de toezichthouders, vermeld in artikel 13.1.2, § 2, eerste lid, artikel 13.1.3, eerste lid, artikel 13.1.4, § 1, eerste lid, artikel 13.1.5, § 1, eerste lid, artikel 13.1.6, eerste lid en artikel 13.1.7, eerste lid, zou ondermijnen, met behoud van de toepassing van het achtste lid. Als het nodig is, kan de voormelde termijn met twee maanden worden verlengd, rekening houdend met het aantal aanvragen en de complexiteit ervan. De verwerkingsverantwoordelijke brengt de betrokkene binnen een maand vanaf de dag die volgt op de dag waarop hij het verzoek heeft ontvangen, op de hoogte van die verlenging en van de redenen voor het uitstel.
De bevoegde functionaris voor gegevensbescherming informeert de betrokkene ook over de mogelijkheid om een verzoek in te dienen bij de Vlaamse toezichtcommissie voor de verwerking van persoonsgegevens conform artikel 10/5 van het decreet van 18 juli 2008 betreffende het elektronische bestuurlijke gegevensverkeer en om een beroep in rechte in te stellen.
De bevoegde functionaris voor gegevensbescherming noteert de feitelijke of juridische gronden waarop de beslissing is gebaseerd. Die informatie houdt hij ter beschikking van de voormelde Vlaamse toezichtcommissie.
Nadat het onderzoek afgesloten is, worden de rechten, vermeld in artikel 13 tot en met 22 van de voormelde verordening, in voorkomend geval, conform artikel 12 van de voormelde verordening opnieuw toegepast.
Als een dossier dat persoonsgegevens als vermeld in het eerste lid, bevat, naar het Openbaar Ministerie is gestuurd en kan leiden tot activiteiten onder leiding van het Openbaar Ministerie of een onderzoeksrechter, en er onduidelijkheid is over het geheim van het onderzoek onder leiding van het Openbaar Ministerie of een onderzoeksrechter, mag de bevoegde functionaris voor gegevensbescherming op verzoek van de betrokkene overeenkomstig artikel 12 tot en met 22 van de voormelde verordening pas antwoorden nadat het Openbaar Ministerie of, in voorkomend geval, de onderzoeksrechter heeft bevestigd dat een antwoord het onderzoek niet in het gedrang brengt of kan brengen.
```

### flemish-energy-decree-2009 p-7d1964f3f18952dc3ff0159f (context by lk-42366d96-19c5-44fd-8c17-7bcc1bd7da26)

```text
Voor projecten die op 20 maart 2020 over een geldige startdatum beschikken en waarvan die startdatum in 2020 of 2021 vervalt, wordt de geldigheidsduur van de startdatum die van toepassing is op het project, geschorst voor de periode van 20 maart 2020 tot en met 17 juli 2020. De Vlaamse Regering kan de periode van die schorsing driemaal met een maand verlengen.
In afwijking van het eerste lid kan de Vlaamse Regering, op aanvraag van de projectontwikkelaar, voor projecten die op 20 maart 2020 over een geldige startdatum beschikken en waarvan die startdatum vanaf 1 januari 2022 vervalt, de geldigheidsduur van de startdatum die op het project van toepassing is, schorsen voor de periode van 20 maart 2020 tot en met 17 juli 2020, op voorwaarde dat de projectontwikkelaar kan aantonen dat het project niet binnen die geldigheidsduur kan worden verwezenlijkt wegens een overmachtsituatie die te wijten is aan COVID-19.
Als de Vlaamse Regering beslist om de schorsing van de geldigheidsduur van de startdatum, overeenkomstig het eerste lid, tweede zin, te verlengen, dan wordt de schorsing, toegekend overeenkomstig het tweede lid, met dezelfde termijn verlengd.
```

### flemish-energy-decree-2009 p-27a644f55a03dc047ab48af8 (context by lk-42f9a694-b225-4a23-a74e-fd06fcb02bfb)

```text
3° Ainst,vent,net,vaststelling: de bij controle vastgestelde waarde van de netto vloeroppervlakte die bediend wordt door de ventilatie-installatie, uitgedrukt in m2. Dit is de som van de vloeroppervlaktes in m2 van alle ruimtes waarin minstens één mechanische toevoerof afvoeropening aangesloten is op de betreffende ventilatie-installatie;
2° Als bij controle de vastgestelde waarde van de systeemfactor voor centrale ventilatiesystemen kleiner blijkt dan in de EPB-aangifte is vermeld, wordt de overeenkomstige afwijking op het vlak van de systeemfactor, uitgedrukt in m2, als volgt bepaald:
(f sys,vent,aangifte - fsys,vent,vaststelling) . Asys,vent,net,vaststelling)
waarbij:
1° f sys,vent,aangifte: de waarde van de systeemfactor van het centrale ventilatiesysteem die in de EPB-aangifte vermeld is, (-);
2° fsys,vent,vaststelling: de waarde van de systeemfactor van het centrale ventilatiesysteem die bij controle vastgesteld is, (-);
3° Asys,vent,net,vaststelling: de waarde van de netto vloeroppervlakte die bij controle vastgesteld is en die bediend wordt door de ventilatie-installatie, uitgedrukt in m2. Dit is de som van de vloeroppervlaktes in m2 van alle ruimtes waarin minstens één mechanische toevoerof afvoeropening aangesloten is op de ventilatie-installatie in kwestie.
2.7.8. Verlichting
Als bij controle voor een ruimte de vastgestelde waarde van het equivalente specifiek geïnstalleerd vermogen voor verlichting groter blijkt dan in de EPB-aangifte is vermeld, wordt de overeenkomstige afwijking op het vlak van het equivalente specifiek geïnstalleerd vermogen voor die ruimte, uitgedrukt in W, op de volgende wijze bepaald:
wequiv,rm r,vaststelling - wequiv,rm r,aangifte) . Alight,net,vaststelling
waarbij:
1° wequiv,rm r,vaststelling: de waarde van het equivalente specifiek geïnstalleerd vermogen in de ruimte in kwestie die bij controle vastgesteld is, uitgedrukt in W;
2° wequiv,rm r,aangifte: de waarde van het equivalente specifiek geïnstalleerd vermogen in de ruimte in kwestie die in de EPB-aangifte vermeld is, uitgedrukt in W;
3° Alight,net,vaststelling: de waarde van de netto vloeroppervlakte die bij controle vastgesteld is, uitgedrukt in m2, van de ruimte waarin de waarde van het equivalente specifiek geïnstalleerd vermogen die in de EPB-aangifte vermeld is, afwijkt ten opzichte van de waarde van het equivalente specifiek geïnstalleerd vermogen die bij controle vastgesteld is.
2.7.9. Energieverbruiksmeters
Als bij controle blijkt dat niet voldaan is aan de eis betreffende de verplichte energieverbruiksmeters (er is geen meter geplaatst of de meter voldoet niet aan de minimaal vereiste karakteristieken) in tegenstelling tot wat in de EPB-aangifte is vermeld, is de overeenkomstige afwijking gelijk aan Ainst,heat,net,vaststelling, zoals bepaald in 2.7.1, in geval van warmteproductie en gelijk aan Ainst,cool,net,vaststelling, zoals bepaald in 2.7.6, in geval van koeling.
2.7.10. Systemen van externe warmtelevering en alle andere opwekkers
Als bij controle de vastgestelde waarde van de systeemfactor voor een systeem van externe warmtelevering en andere opwekkers kleiner blijkt dan in de EPB-aangifte is vermeld, wordt de overeenkomstige afwijking op het vlak van de systeemfactor, uitgedrukt in m2, op de volgende wijze bepaald:
(fsys,aangifte - fsys,vaststelling . Asys,net,vaststelling)
waarbij:
```

### flemish-energy-decree-2009 p-53ef370658e8681c41bc845a (cited by lk-42f9a694-b225-4a23-a74e-fd06fcb02bfb)

```text
1° fsys,aangifte: de waarde van de systeemfactor die in de EPB-aangifte vermeld is, (-);
2° fsys,vaststelling: de waarde van de systeemfactor die bij controle vastgesteld is, (-);
3° Asys,net,vaststelling: de waarde van de netto vloeroppervlakte die bij controle vastgesteld is en die bediend wordt door de verwarmingsinstallatie, uitgedrukt in m2. Dit is de som van de vloeroppervlaktes in m2 van alle ruimtes waarin minstens één mechanische toevoerof afvoeropening aangesloten is op de verwarmingsinstallatie in kwestie.
2.7.11. Opwekkers voor centrale verwarming
Als bij controle de vastgestelde waarde van het installatierendement kleiner blijkt dan in de EPB-aangifte is vermeld, wordt de overeenkomstige afwijking op het vlak van het installatierendement, uitgedrukt in m2, op de volgende wijze bepaald:
(ηinst,aangifte – ηinst,vaststelling). Af,gross waarbij:
1° ηinst,aangifte: de waarde van het installatierendement die in de EPB-aangifte vermeld is, (-);
2° ηinst,vaststelling: de waarde van het installatierendement die bij controle vastgesteld is, (-);
3° Af,gross: de in de EPB-aangifte vermelde brutovloeroppervlakte, in m2.
2.8. Afwijkingen bij het bepalen van de oppervlakten van de ruimtes waarin de eisen voor technische installaties gelden
Als bij controle de vastgestelde waarde van de bruto vloeroppervlakte van de ruimten waarin de eisen voor technische installaties voor directe elektrische verwarming en elektrische doorstroomtoestellen en boilers gelden, meer dan 5% kleiner blijkt dan in de EPB-aangifte is vermeld, wordt de overeenkomstige afwijking, uitgedrukt in m2, op de volgende wijze bepaald:
Af,gross,aangifte - Af,gross,vaststelling
waarbij:
1° Af,gross,aangifte: de bruto-vloeroppervlakte die in de EPB-aangifte vermeld is, uitgedrukt in m2;
2° Af,gross,vaststelling: de waarde van de bruto vloeroppervlakte die bij controle vastgesteld is, uitgedrukt in m2.
Als bij controle de vastgestelde waarde van de netto vloeroppervlakte van de ruimten waarin een eis voor technische installaties geldt, meer dan 5% groter blijkt dan in de EPB-aangifte is vermeld, wordt de overeenkomstige afwijking, uitgedrukt in m2, op de volgende wijze bepaald:
1° in geval van ketels op gasvormige en vloeibare brandstof, elektrische warmtepompen (bodem/water, water/water, lucht/water, lucht/lucht), systemen van externe warmtelevering en alle andere opwekkers voor ruimteverwarming en energieverbruiksmeters van warmteproductie-installaties:
Asys,heat,net,vaststelling - Asys,heat,net,aangifte
waarbij:
a) Asys,heat,net,vaststelling: de waarde van de netto vloeroppervlakte die bij controle vastgesteld is en die bediend wordt door de verwarmingsinstallatie, vermeld in punt 2.7.1;
```

### flemish-energy-decree-2009 p-791d3810c9b2ef9d3faff237 (context by lk-42f9a694-b225-4a23-a74e-fd06fcb02bfb)

```text
b) Asys,heat,net,aangifte: de waarde van de netto vloeroppervlakte die in de EPB-aangifte vermeld is en die bediend wordt door de verwarmingsinstallatie, vermeld in punt 2.7.1;
2° in geval van ijswaterinstallaties en energieverbruiksmeters van koelinstallaties:
Asys,cool,net,vaststelling - Asyss,cool,net,aangifte
waarbij:
a) Asys,cool,net,vaststelling: de waarde van de netto vloeroppervlakte die bij controle vastgesteld is en die bediend wordt door de koelinstallatie, vermeld in punt 2.7.6;
b) Asyss,cool,net,aangifte: de waarde van de netto vloeroppervlakte die in de EPB-aangifte vermeld is en die bediend wordt door de koelinstallatie, vermeld in punt 2.7.6;
3° in geval van energieprestatie van ventilatiesystemen:
Asys,vent,net,vaststelling - Asys,vent,net,aangifte
waarbij:
a) Asys,vent,net,vaststelling: de waarde van de netto vloeroppervlakte die bij controle vastgesteld is en die bediend wordt door de ventilatie-installatie, vermeld in punt 2.7.7;
b) Asys,vent,net,aangifte: de waarde van de netto vloeroppervlakte die in de EPB-aangifte vermeld is en die bediend wordt door de ventilatie-installatie, vermeld in punt 2.7.7;
4° in geval van verlichting:
Alight,net,vaststelling - Alight,net,aangifte
waarbij:
a) Alight,net,vaststelling: de waarde van de netto vloeroppervlakte die bij controle vastgesteld is, uitgedrukt in m2, van de ruimte waarin het maximaal equivalente specifiek geïnstalleerd vermogen overschreden wordt;
b) Alight,net,aangifte: de waarde van de netto vloeroppervlakte die in de EPB-aangifte vermeld is, uitgedrukt in m2, van de ruimte waarin het maximaal equivalente specifiek geïnstalleerd vermogen overschreden wordt.
:
2.9. Afwijkingen bij de bepaling van de lengte van circulatieleidingen en combilussen
Als bij controle de vastgestelde waarde van de lengte van een circulatieleiding of combilus meer dan 5% groter blijkt dan in de EPB-aangifte is vermeld, wordt de overeenkomstige afwijking, uitgedrukt in meter, op de volgende wijze bepaald:
waarbij:
```

### flemish-energy-decree-2009 p-d030e7d678baa89435ee3b0e (context by lk-46c308a1-b8d6-4ebc-825b-71242b803a1a)

```text
1° 0,14 in 2013;
2° 0,155 in 2014;
3° 0,168 in 2015;
4° 0,18 in 2016;
5° 0,23 in 2017;
6° 0,205 in 2018;
7° 0,215 in 2019 tot 2023;
8° 0,18 in 2024;
9° 0,11 in 2025;
10° 0,11 in 2026;
11° 0,11 in 2027;
12° 0,11 in 2028;
13° 0,10 in 2029;
14° 0,09 in 2030;
15° 0,08 in 2031 en daarna.
Wanneer een bandingfactor wordt vastgelegd voor een installatie voor de productie van groene stroom met een nominaal elektrisch vermogen van meer dan 20 MW, wordt het aantal in te dienen groenestroomcertificaten geëvalueerd en eventueel verhoogd door de Vlaamse Regering.
De Vlaamse Regering stelt ook voor elk jaar een bruto binnenlandse groenestroomproductie voorop en legt indicatieve subdoelstellingen per hernieuwbare energiebron vast die erop gericht zijn de vooropgestelde bruto binnenlandse groenestroomproductie te bereiken.
```

### flemish-energy-decree-2009 p-883643dd6a8a7fb2e7bd4929 (cited by lk-46c308a1-b8d6-4ebc-825b-71242b803a1a)

```text
§ 3. In afwijking van paragraaf 2 wordt Ev vanaf 31 maart 2017 verminderd met de volgende hoeveelheden:
1° voor de afname tussen 1000 MWh en 20.000 MWh elektriciteit in het jaar n-1 op een bepaald afnamepunt, 47% van die afnameschijf, uitgedrukt in MWh, naar rato van de hoeveelheid elektriciteit die werd afgenomen op het afnamepunt gedurende de periode in het jaar n-1 waarin de betrokken persoon toegangshouder was. Die vermindering geldt alleen voor bedrijfsvestigingen waarvan de hoofdactiviteit behoort tot NACE-BEL 2025 RSZ-code 05 tot en met 33 (industrie en winning van delfstoffen), RSZ-code 46391, RSZ-code 52100 of RSZ-code 52241 en geldt enkel voor bedrijfsvestigingen waarvan hogervermelde RSZ-codes op 31 december van het afnamejaar door de toegangshouder in het toegangsregister zijn geregistreerd. Hiertoe dient de afnemer de betreffende RSZ-code mee te delen aan zijn toegangshouder;
2° voor de afname tussen 20.000 MWh en 100.000 MWh elektriciteit in het jaar n-1 op een bepaald afnamepunt, 80% van die afnameschijf, uitgedrukt in MWh, naar rato van de hoeveelheid elektriciteit die werd afgenomen op het afnamepunt gedurende de periode in het jaar n-1 waarin de betrokken persoon toegangshouder was;
3° voor de afname tussen 100.000 MWh en 250.000 MWh elektriciteit in het jaar n-1 op een bepaald afnamepunt, 80% van die afnameschijf, uitgedrukt in MWh, naar rato van de hoeveelheid elektriciteit die werd afgenomen op het afnamepunt gedurende de periode in het jaar n-1 waarin de betrokken persoon toegangshouder was;
4° voor de afname boven 250.000 MWh elektriciteit in het jaar n-1 op een bepaald afnamepunt, 98% van die afnameschijf, uitgedrukt in MWh, naar rato van de hoeveelheid elektriciteit die werd afgenomen op het afnamepunt gedurende de periode in het jaar n-1 waarin de betrokken persoon toegangshouder was;
5° de hoeveelheid elektriciteit waarvoor grote verbruikers of gegroepeerde verbruikers met een totaal verbruik van meer dan 5 GWh in naam van de certificaatplichtige groenestroomcertificaten hebben ingediend.
De modaliteiten en de te volgen procedure voor de indiening van de groenestroomcertificaten door grote verbruikers of gegroepeerde verbruikers zullen worden bepaald door de Vlaamse Regering.
Het geheel van afnamepunten van afnemers op een op 1 juli 2011 bestaand net dat voldoet aan de criteria van artikel 1.1.3, 56°/2, wordt als één afnamepunt beschouwd.
Het geheel van afnamepunten van afnemers van een na 1 juli 2011 aangelegd net dat voldoet aan de criteria van artikel 1.1.3, 56°/2, wordt als één afnamepunt beschouwd, voor zover het gesloten distributienet is aangesloten op het transmissienet of het plaatselijk vervoersnet van elektriciteit.
In afwijking van het derde en vierde lid wordt het geheel van afnemers die instaan voor het verzorgen van openbaar vervoer niet als één afnamepunt beschouwd.
§ 3/1. In afwijking van paragraaf 2 wordt voor de afnamepunten van stationaire elektriciteitsopslagfaciliteiten die rechtstreeks op het elektriciteitsdistributienet, het plaatselijk vervoernet van elektriciteit of het transmissienet zijn aangesloten en voor zover deze elektriciteitsopslagfaciliteit als enige aangesloten is op dit toegangspunt, de factor Ev, vermeld in paragraaf 2, verminderd met 100% van de hoeveelheid elektriciteit die in n-1 werd afgenomen op het afnamepunt van de betrokken elektriciteitsopslagfaciliteiten en die via het toegangspunt van de betrokken elektriciteitsopslagfaciliteiten gedurende de periode in het jaar n-1 waarvan de certificaatplichtige, vermeld in paragraaf 1, toegangshouder was, terug werd geïnjecteerd in het net.
```

### flemish-energy-decree-2009 p-1b9bf07febef307ac233e18d (context by lk-46c308a1-b8d6-4ebc-825b-71242b803a1a)

```text
§ 4. Het VEKA legt hoogstens eenmaal per twaalf maanden een evaluatie van de quota- en productiedoelstellingen, vermeld in § 2, voor aan de Vlaamse Regering indien :
1° het aantal beschikbare certificaten minder dan 105 % of meer dan 125 % bedraagt van het aantal voor te leggen certificaten;
2° de verhouding tussen het aantal toegekende voor de certificatenverplichting aanvaardbare certificaten en de totale bruto geproduceerde groene stroom meer dan 5 % afwijkt van de verhouding bij de vorige evaluatie;
3° de werkelijke productie per hernieuwbare energiebron meer dan 10 % afwijkt van de subdoelstellingen per hernieuwbare energiebron, vermeld in § 2. In dat geval wordt tevens geëvalueerd welke de oorzaken zijn van die afwijkingen en worden remediërende maatregelen of bijsturing van de subdoelstellingen voorgesteld.
De resultaten van de evaluatie worden door het VEKA publiek gemaakt.
Indien uit deze evaluatie blijkt dat een verwachte daling van het bruto binnenlands elektriciteitsverbruik groter zal zijn dan de verplichte stijging van de doelstelling, vermeld in § 2, doet de Vlaamse Regering een voorstel om de doelstellingen, vermeld in § 2 te verhogen.
Indien Europese verplichtingen aanleiding geven tot een met de in § 2 vermelde doelstellingen niet haalbaar aandeel groene stroom, doet de Vlaamse Regering een voorstel om de doelstellingen, vermeld in § 2, te verhogen.
Indien de Vlaamse Regering certificaten aanvaardt voor groene stroom die niet is geproduceerd in het Vlaamse Gewest, doet de Vlaamse Regering een voorstel om de doelstellingen, vermeld in § 2, te verhogen.
```

