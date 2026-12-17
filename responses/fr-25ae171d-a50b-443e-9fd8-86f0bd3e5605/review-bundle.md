# Blind review bundle

Other reviewers' conclusions (`review`, `secondOpinions`) are removed. Do not open `docs/legal-knowledge/review/results/` or `docs/legal-knowledge/research-results/` for these IDs before your own assessment is written.

## Checks run by the orchestrator

The orchestrator ran these corpus checks at the base commit. Copy the entries unchanged into the result's `checks` array and do not run the two checks yourself.

```json
[
 {
  "command": "python3 scripts/legal-review.py check --blind",
  "result": "PASS",
  "kind": "EVIDENCE",
  "seconds": 11.3,
  "detail": "run by the remote factory executor at 4d27d9adcc6d791d4302cfae87693606235461ed"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.6,
  "detail": "run by the remote factory executor at 4d27d9adcc6d791d4302cfae87693606235461ed"
 }
]
```

## lk-16eeb4c2-5960-4b2e-8e38-369fc52947a4

- inputSha256: `3ac0ecafb1490dc146f556222b38a1383daff4a80fab21a71d02991a5450751c`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-927258782300066d2303876b (context), flemish-energy-decree-2009/p-83e0d08655584ec53710c2f2 (cited), flemish-energy-decree-2009/p-529410c9bf64c567f14a77e5 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-16eeb4c2-5960-4b2e-8e38-369fc52947a4","kind":"prohibition","title":"Closed distribution network operator storage and charging restrictions","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-83e0d08655584ec53710c2f2","versionId":"1424828","versionStart":"2021-06-07","quote":"De beheerder van een gesloten distributienet kan activiteiten inzake levering of productie van elektriciteit en aardgas ondernemen, mits zijn net minder dan 100 000 achterliggende afnemers bedient."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-83e0d08655584ec53710c2f2","versionId":"1424828","versionStart":"2021-06-07","quote":"Gesloten distributienetbeheerders mogen geen elektriciteitsopslagfaciliteiten bezitten, ontwikkelen, beheren of exploiteren."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-83e0d08655584ec53710c2f2","versionId":"1424828","versionStart":"2021-06-07","quote":"Gesloten distributienetbeheerders mogen geen oplaadpunten voor elektrische voertuigen bezitten, ontwikkelen, beheren of exploiteren, behalve als ze zelf particuliere oplaadpunten bezitten die uitsluitend voor eigen verbruik bestemd zijn."}],"actor":{"text":"Closed distribution network operator","evidenceIds":["e1","e2","e3"]},"action":{"text":"May undertake electricity and gas production or supply if network serves fewer than 100,000 downstream customers; must not own, develop, manage or operate electricity storage facilities or EV charging points.","evidenceIds":["e1","e2","e3"]},"exceptions":[{"text":"Private charging points solely for own consumption excepted from charging-point prohibition.","evidenceIds":["e1","e2","e3"]}],"quantities":[{"text":"Fewer than 100,000 downstream customers for supply/production activities.","evidenceIds":["e1","e2","e3"]}],"limitations":["Article 4.6.4. Verify network classification and scope of private charging exception; distinguish operator from independent site user.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-221a89f7-e261-463b-ae28-4c3dd10dca67

- inputSha256: `137eaa495c6107c8b22220132a8cc6be14d756ac499e08bad2567677eeda7ffa`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-d6be34eb4341709e29213504 (context), flemish-energy-decree-2009/p-56064fa42be40c0c7d1581d6 (cited), flemish-energy-decree-2009/p-511badb7f6b55a3cdcd41aed (context)

```json
{"schemaVersion":"1.1.0","id":"lk-221a89f7-e261-463b-ae28-4c3dd10dca67","kind":"reference","title":"Distribution network designation and geographic scale","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-56064fa42be40c0c7d1581d6","versionId":"1507309","versionStart":"2025-01-01","quote":"De Vlaamse Nutsregulator wijst, voor een aaneensluitend geografisch afgebakend gebied met minstens 200.000 aangesloten afnemers, een rechtspersoon aan die belast is met het beheer van het elektriciteits- en het aardgasdistributienet in dat gebied."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-56064fa42be40c0c7d1581d6","versionId":"1507309","versionStart":"2025-01-01","quote":"In afwijking van het eerste lid wordt voor de beoordeling of een netbeheerder over een geografisch aaneensluitend afgebakend gebied met minstens 200.000 aangesloten afnemers beschikt echter geen rekening gehouden met het grondgebied van de gemeente Voeren en het grondgebied van de gemeente Baarle-Hertog dat volledig omgeven is door Nederlands grondgebied."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-56064fa42be40c0c7d1581d6","versionId":"1507309","versionStart":"2025-01-01","quote":"In afwijking van het eerste lid kan de Vlaamse Nutsregulator, voor het grondgebied van de gemeente Baarle-Hertog dat volledig omgeven is door Nederlands grondgebied en als daarvoor een technische of financiële noodzaak bestaat, een verschillende elektriciteitsdistributienetbeheerder en aardgasdistributienetbeheerder aanstellen."},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-56064fa42be40c0c7d1581d6","versionId":"1507309","versionStart":"2025-01-01","quote":"Als het distributienet in kwestie geheel of gedeeltelijk eigendom is van een gemeente of groep van gemeenten, doet de Vlaamse Nutsregulator de aanwijzing op voorstel van die gemeente of groep van gemeenten. De Vlaamse Nutsregulator kan alleen afwijken van dit voorstel, als de voorgestelde netbeheerder niet voldoet aan de voorwaarden, vastgesteld ter uitvoering van artikel 4.1.4, § 1, 1°."}],"actor":{"text":"Flemish Utilities Regulator","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"Designate legal person for electricity and gas distribution in contiguous defined territory; respect municipal proposal for municipally owned networks unless nominee fails statutory conditions.","evidenceIds":["e1","e2","e3","e4"]},"exceptions":[{"text":"Voeren and Dutch-enclosed territory of Baarle-Hertog excluded from geographic assessment; separate electricity and gas operators may be designated in latter territory if technically or financially necessary.","evidenceIds":["e1","e2","e3","e4"]}],"quantities":[{"text":"At least 200,000 connected customers for ordinary territory.","evidenceIds":["e1","e2","e3","e4"]}],"limitations":["Article 4.1.1. assigned blocks 1–4. Verify cross-referenced provisions, actual implementing rules, operative version and actor classification. Historical dates and monetary amounts are not verified current entitlements or sanctions. Delegated authority is not automatic permission.","Archived wording only; independent legal review required. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-2d37f44a-5450-4bfb-9fa0-ef96475ab9dd

- inputSha256: `859cb22bcb908fa0e75187ca30387b959a35b06edda1f30d14ff12c5c5007a85`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-7acc1a3e724198ec865859e6 (context), flemish-energy-decree-2009/p-3e5505f251e9dc77a03a603d (cited), flemish-energy-decree-2009/p-acf534146061d74f005350dc (context)

```json
{"schemaVersion":"1.1.0","id":"lk-2d37f44a-5450-4bfb-9fa0-ef96475ab9dd","kind":"financial","title":"Electricity and gas disconnection and reconnection costs","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-3e5505f251e9dc77a03a603d","versionId":"1375244","versionStart":"2019-06-21","quote":"§ 2. In het geval, vermeld in § 1, 1°, komen alle kosten die verbonden zijn aan de afsluiting of heraansluiting van de huishoudelijke afnemer, ten laste van de netbeheerder, tenzij de netbeheerder kan aantonen dat de oorzaak van de onveiligheid toegeschreven kan worden aan de huishoudelijke afnemer of aan de eigenaar van de woning."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-3e5505f251e9dc77a03a603d","versionId":"1375244","versionStart":"2019-06-21","quote":"In de gevallen, vermeld in § 1, 2°, komen alle kosten die verbonden zijn aan de afsluiting en de heraansluiting van de woning, ten laste van de eigenaar van de woning."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-3e5505f251e9dc77a03a603d","versionId":"1375244","versionStart":"2019-06-21","quote":"In de gevallen, vermeld in § 1, 3°, 4°, 5°, 6°, 7° en 8°, komen alle kosten die verbonden zijn aan de afslui-ting en de heraansluiting van de huishoudelijke afnemer, ten laste van die huishoudelijke afnemer."},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-3e5505f251e9dc77a03a603d","versionId":"1375244","versionStart":"2019-06-21","quote":"In afwijking van de vorige leden vallen de kosten die verbonden zijn aan de heraansluiting steeds ten laste van de netbeheerder als blijkt dat de huishoudelijke afnemer ten onrechte werd afgesloten."}],"actor":{"text":"Network operator, dwelling owner or household customer depending on statutory case","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"Allocate costs to operator in safety case, owner for vacant dwelling and customer in cases 3–8.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"Applicable article 6.1.2 §1 case.","evidenceIds":["e1","e2","e3","e4"]}],"exceptions":[{"text":"Safety costs may be attributed to customer or owner if operator proves cause attributable to them; operator always bears reconnection cost if customer wrongly disconnected.","evidenceIds":["e1","e2","e3","e4"]}],"limitations":["Article 6.1.2 §2. Verify the current grounds and underlying facts.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-3d64e59a-3b4e-4e1b-afd3-e0038f2f478f

- inputSha256: `b6e06fd83260386a7428a2a8daad8dbf7ce90c88b8e5167e58cd023d4231a983`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-d06b8c690b1acb1dc54d9d40 (context), flemish-energy-decree-2009/p-7acc1a3e724198ec865859e6 (cited), flemish-energy-decree-2009/p-3e5505f251e9dc77a03a603d (context)

```json
{"schemaVersion":"1.1.0","id":"lk-3d64e59a-3b4e-4e1b-afd3-e0038f2f478f","kind":"prohibition","title":"Electricity and gas disconnection restrictions","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-7acc1a3e724198ec865859e6","versionId":"1375244","versionStart":"2019-06-21","quote":"§ 1. De netbeheerder kan de toevoer van elektriciteit of aardgas alleen in de volgende gevallen afsluiten :"},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-7acc1a3e724198ec865859e6","versionId":"1375244","versionStart":"2019-06-21","quote":"1° bij een onmiddellijke bedreiging van de veiligheid, zolang die toestand duurt;"},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-7acc1a3e724198ec865859e6","versionId":"1375244","versionStart":"2019-06-21","quote":"2° bij een leegstaande woning, na het volgen van een procedure die door de Vlaamse Regering wordt bepaald;"},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-7acc1a3e724198ec865859e6","versionId":"1375244","versionStart":"2019-06-21","quote":"3° bij energiefraude als vermeld in artikel 1.1.3, 40° /1, a), b), c), d) en g) van de huishoudelijke afnemer, na het volgen van een procedure die door de Vlaamse Regering wordt bepaald;"},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-7acc1a3e724198ec865859e6","versionId":"1375244","versionStart":"2019-06-21","quote":"4° als de huishoudelijke afnemer geen wanbetaler is en weigert om een leveringscontract te sluiten, na het volgen van een procedure die door de Vlaamse Regering wordt bepaald;"},{"id":"e6","sourceId":"flemish-energy-decree-2009","passageId":"p-7acc1a3e724198ec865859e6","versionId":"1375244","versionStart":"2019-06-21","quote":"5° als de huishoudelijke afnemer weigert om aan de netbeheerder toegang te geven tot de ruimte waarin de elektriciteits- of aardgasmeter is opgesteld en waarover hij het eigendoms- of gebruiksrecht heeft, voor de plaatsing, de inschakeling, de controle of de meteropname van de elektriciteitsmeter, inclusief de budgetmeter voor elektriciteit en de stroombegrenzer of van de aardgasmeter, inclusief de budgetmeter voor aardgas of voor werken aan de aansluiting;"},{"id":"e7","sourceId":"flemish-energy-decree-2009","passageId":"p-7acc1a3e724198ec865859e6","versionId":"1375244","versionStart":"2019-06-21","quote":"6° als de huishoudelijke afnemer weigert om aan de netbeheerder toegang te geven tot de ruimte waarin de budgetmeter voor elektriciteit is opgesteld en waarover hij het eigendoms- of gebruiksrecht heeft, voor technische ingrepen aan de meter die nodig zijn om de opgelegde regelingen in het kader van de sociale openbaredienstverplichtingen mogelijk te maken en die niet vanop afstand uitgevoerd kunnen worden;"},{"id":"e8","sourceId":"flemish-energy-decree-2009","passageId":"p-7acc1a3e724198ec865859e6","versionId":"1375244","versionStart":"2019-06-21","quote":"7° als de huishoudelijke afnemer weigert om met de netbeheerder een afbetalingsplan te sluiten of als hij het gesloten afbetalingsplan met de netbeheerder niet naleeft, onder de voorwaarden die door de Vlaamse Regering worden bepaald, en na het volgen van een procedure die door de Vlaamse Regering wordt bepaald;"},{"id":"e9","sourceId":"flemish-energy-decree-2009","passageId":"p-7acc1a3e724198ec865859e6","versionId":"1375244","versionStart":"2019-06-21","quote":"8° als het leveringscontract van de huishoudelijke afnemer werd opgezegd om een andere reden dan wanbetaling en als de huishoudelijke afnemer binnen een periode die door de Vlaamse Regering wordt vastgelegd, geen leveringscontract heeft gesloten, tenzij de betreffende afnemer kan aantonen dat hij geen leveringscontract heeft kunnen sluiten."},{"id":"e10","sourceId":"flemish-energy-decree-2009","passageId":"p-7acc1a3e724198ec865859e6","versionId":"1375244","versionStart":"2019-06-21","quote":"[... (vernietigd bij arrest 5/2021 van het Grondwettelijk Hof van 14 januari 2021)]"},{"id":"e11","sourceId":"flemish-energy-decree-2009","passageId":"p-7acc1a3e724198ec865859e6","versionId":"1375244","versionStart":"2019-06-21","quote":"In de gevallen, vermeld in 5°, 6°, 7° en 8°, van het eerste lid, kan de Vlaamse Regering de afsluiting van de elektriciteits- of aardgastoevoer in bepaalde periodes beperken of verbieden."},{"id":"e12","sourceId":"flemish-energy-decree-2009","passageId":"p-7acc1a3e724198ec865859e6","versionId":"1375244","versionStart":"2019-06-21","quote":"De netbeheerder kan alleen in het voordeel van de huishoudelijke afnemer afwijken van het advies van de lokale adviescommissie."}],"actor":{"text":"Network operator","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11","e12"]},"action":{"text":"Disconnect electricity or gas only in the listed cases and observe the applicable procedures; depart from local advisory committee advice only in favour of household customer.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11","e12"]},"conditions":[{"text":"Applicable statutory case and case-specific safeguards.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11","e12"]}],"exceptions":[{"text":"Government may restrict or prohibit disconnection during specified periods in cases 5–8; case 8 exception where customer proves inability to conclude supply contract.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11","e12"]}],"limitations":["Article 6.1.2 §1. Archived text contains a provision annulled by Constitutional Court judgment 5/2021; do not reconstruct annulled requirement. Verify current law and all procedural safeguards.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-417a31b0-f418-4ccd-8619-1a9c4a8374a2

- inputSha256: `eab6033fa3573dc42dacfe4fed54f8c5fa9942d87198018861cc84163dd66e56`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-b16a613b5c5274f30daeffb9 (context), flemish-energy-decree-2009/p-d023ba2c9d8e7c13b07c9729 (cited), flemish-energy-decree-2009/p-a052f117dda2f7257d822b11 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-417a31b0-f418-4ccd-8619-1a9c4a8374a2","kind":"prohibition","title":"Distribution operator production and participation restrictions","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-d023ba2c9d8e7c13b07c9729","versionId":"1504680","versionStart":"2024-06-13","quote":"§ 2. Een distributienetbeheerder, zijn werkmaatschappij, en hun dochtervennootschappen die rechtspersoonlijkheid hebben, kunnen:"},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-d023ba2c9d8e7c13b07c9729","versionId":"1504680","versionStart":"2024-06-13","quote":"1° geen activiteiten ondernemen voor de productie van energie, behalve om het eigen energieverbruik te dekken;"},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-d023ba2c9d8e7c13b07c9729","versionId":"1504680","versionStart":"2024-06-13","quote":"2° niet participeren in een rechtspersoon die actief is in de productie van energie. Onder het voormelde verbod valt niet de productie om het eigen energieverbruik van die rechtspersoon te dekken."},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-d023ba2c9d8e7c13b07c9729","versionId":"1504680","versionStart":"2024-06-13","quote":"In afwijking van het eerste lid kunnen een distributienetbeheerder, zijn werkmaatschappij of hun dochtervennootschappen die rechtspersoonlijkheid hebben, activiteiten ondernemen voor de productie van thermische energie of participeren in een rechtspersoon die actief is in de productie van thermische energie voor zover deze activiteit tijdelijk is."},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-d023ba2c9d8e7c13b07c9729","versionId":"1504680","versionStart":"2024-06-13","quote":"De maximale tijdsperiode waarbinnen de distributienetbeheerder, zijn werkmaatschappij of hun dochtervennootschappen die rechtspersoonlijkheid hebben, de activiteiten, vermeld in het tweede lid, kunnen ondernemen, bedraagt tien jaar. Deze termijn van tien jaar kan evenwel op basis van een grondig onderbouwde motivatie telkens met zestig maanden verlengd worden. De gecumuleerde looptijd van de verlengingen kan echter nooit de originele afschrijvingstermijn die van toepassing is op de betrokken activa overschrijden. De Vlaamse Regering bepaalt de nadere regels aangaande de uitvoering van deze uitzondering en houdt hierbij rekening met de gevolgen voor de marktwerking."}],"actor":{"text":"Distribution operator, operating company and subsidiaries with legal personality","evidenceIds":["e1","e2","e3","e4","e5"]},"action":{"text":"Do not produce energy or participate in an energy producer except for own consumption; temporary thermal production or participation may qualify for derogation.","evidenceIds":["e1","e2","e3","e4","e5"]},"exceptions":[{"text":"Temporary thermal activity subject to implementing rules and justified extensions.","evidenceIds":["e1","e2","e3","e4","e5"]}],"timing":[{"text":"Maximum ten years for temporary thermal activity; extensions of 60 months with substantiated justification; cumulative extensions cannot exceed original depreciation period.","evidenceIds":["e1","e2","e3","e4","e5"]}],"limitations":["Article 4.1.8. assigned blocks 4–8. Verify cross-referenced provisions, actual implementing rules, operative version and actor classification. Historical dates and monetary amounts are not verified current entitlements or sanctions. Delegated authority is not automatic permission.","Archived wording only; independent legal review required. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-840eb185-de0e-4d51-97c3-16abdcfc45c6

- inputSha256: `512df94a1e291ea9fac9aa387074432e156b8be46eb82da0929edb02e8165333`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-87f743f094d7e2eb0fb40124 (context), flemish-energy-decree-2009/p-fbde52e7edbe1c05f3edf356 (cited), flemish-energy-decree-2009/p-fa9d60435a13878ec5545c46 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-840eb185-de0e-4d51-97c3-16abdcfc45c6","kind":"financial","title":"Closed distribution network tariff principles and approval","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-fbde52e7edbe1c05f3edf356","versionId":"1507380","versionStart":"2025-01-01","quote":"Iedere beheerder van een gesloten distributienet past voor de aansluiting, het gebruik en de ondersteunende diensten die van toepassing zijn op dat net, tarieven toe die in overeenstemming zijn met de volgende richtsnoeren:"},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-fbde52e7edbe1c05f3edf356","versionId":"1507380","versionStart":"2025-01-01","quote":"1° de tarieven zijn niet-discriminerend, gebaseerd op de kosten en een redelijke winstmarge;"},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-fbde52e7edbe1c05f3edf356","versionId":"1507380","versionStart":"2025-01-01","quote":"2° de tarieven zijn transparant voor de gebruiker van een gesloten distributienet;"},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-fbde52e7edbe1c05f3edf356","versionId":"1507380","versionStart":"2025-01-01","quote":"3° het tarief dat de beheerder van een gesloten distributienet op de gebruikers van dat net toepast, omvat de kosten voor aansluiting, gebruik en ondersteunende diensten, alsook in voorkomend geval, de kosten die verband houden met de extra lasten die het gesloten distributienet moet dragen om het transmissie- of distributienet of het plaatselijk vervoersnet voor elektriciteit waarop hij aangesloten is te gebruiken;"},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-fbde52e7edbe1c05f3edf356","versionId":"1507380","versionStart":"2025-01-01","quote":"4° de beheerder van het gesloten distributienet kiest de afschrijvingstermijnen en de winstmarges gekozen binnen de marges tussen de waarden die hij toepast in zijn belangrijkste bedrijfssector en de marges die in de distributienetten worden toegepast;"},{"id":"e6","sourceId":"flemish-energy-decree-2009","passageId":"p-fbde52e7edbe1c05f3edf356","versionId":"1507380","versionStart":"2025-01-01","quote":"5° de tarieven zijn, wat de aansluiting, de versterking ervan en de vernieuwing van de uitrusting van het net betreft, afhankelijk van de mate van socialisering of individualisering van de investeringen die eigen zijn aan de locatie, rekening houdend met het aantal gebruikers van het gesloten distributienet."},{"id":"e7","sourceId":"flemish-energy-decree-2009","passageId":"p-fbde52e7edbe1c05f3edf356","versionId":"1507380","versionStart":"2025-01-01","quote":"De Vlaamse Nutsregulator moet de tarieven of de methodes om de tarieven voor de toegang tot het gesloten distributienet te berekenen, goedkeuren vóór ze in werking kunnen treden, behoudens indien een ontheffing werd toegekend overeenkomstig artikel 4.6.1, § 4, 2°, in welk geval de geldende tarieven of de methoden om de tarieven voor de toegang tot het gesloten distributienet te berekenen, overeenkomstig de richtsnoeren, vermeld in het eerste lid, worden herzien en goedgekeurd op verzoek van een achterliggende afnemer van het gesloten distributienet."}],"actor":{"text":"Closed distribution network operator and Flemish Utilities Regulator","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"]},"action":{"text":"Apply nondiscriminatory, cost-based and transparent tariffs including specified network costs; choose depreciation periods and margins within stated ranges; obtain regulator approval of tariffs or methods before entry into force.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"]},"conditions":[{"text":"Connection, usage or supporting services on closed distribution network.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"]}],"exceptions":[{"text":"If exemption under article 4.6.1 §4 point 2 is granted, regulator reviews and approves existing tariffs or methods on request of downstream customer under stated guidelines.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"]}],"timing":[{"text":"Prior approval before entry into force unless specified exemption.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"]}],"limitations":["Article 4.6.10. Verify exemption and applicable approved tariff method; no specific price inferred.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-8b77383c-6e1d-43e2-a8db-1705ea7b8b21

- inputSha256: `9943cf2e4ebae57496e29a095c47e8a6c54ee4009edca61cd4337b18e963f364`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-9635a8fa0ba191f566d7932c (context), flemish-energy-decree-2009/p-497edb20c37c846feb0fc88a (cited), flemish-energy-decree-2009/p-fc5712f058a013e3bd118ede (context)

```json
{"schemaVersion":"1.1.0","id":"lk-8b77383c-6e1d-43e2-a8db-1705ea7b8b21","kind":"obligation","title":"Distribution operator tariff proposal submission","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-497edb20c37c846feb0fc88a","versionId":"1540842","versionStart":"2026-03-21","quote":"§ 1. De distributienetbeheerders stellen hun tariefvoorstellen op met inachtneming van de tariefmethodologie en dienen die in bij de Vlaamse Nutsregulator, met inachtneming van de indienings- en goedkeuringsprocedure voor de tariefvoorstellen."}],"actor":{"text":"Distribution network operator","evidenceIds":["e1"]},"action":{"text":"Prepare tariff proposals in accordance with tariff methodology and submit to regulator in accordance with submission and approval procedure.","evidenceIds":["e1"]},"limitations":["Article 4.1.33. assigned blocks 1–1. Verify cross-referenced provisions, actual implementing rules, operative version and actor classification. Historical dates and monetary amounts are not verified current entitlements or sanctions. Delegated authority is not automatic permission.","Archived wording only; independent legal review required. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-8e74bb9e-e70a-43a8-89cd-f44953988dba

- inputSha256: `d8ff0c4e28aaff169cb7a9a9174c4c80a0d93c5919d9529ecea815bbdaaa5a0a`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-4baca40bc815c9d976cf0f70 (context), flemish-energy-decree-2009/p-6834ae291b8589a718e20226 (cited), flemish-energy-decree-2009/p-8277957a6daaefe2d05395e3 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-8e74bb9e-e70a-43a8-89cd-f44953988dba","kind":"obligation","title":"Flemish distribution network tariff disclosure and calculation module","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-6834ae291b8589a718e20226","versionId":"1540842","versionStart":"2026-03-21","quote":"De distributienetbeheerders delen zo spoedig mogelijk aan hun toegangshouders de tarieven mee die ze moeten toepassen en stellen ze ter beschikking van alle personen die hierom verzoeken."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-6834ae291b8589a718e20226","versionId":"1540842","versionStart":"2026-03-21","quote":"Ze publiceren die tarieven ook zo spoedig mogelijk op hun website, samen met een berekeningsmodule die de praktische toepassing ervan preciseert."}],"actor":{"text":"Distribution network operators.","evidenceIds":["e1"]},"action":{"text":"Article 4.1.33(6) requires prompt communication of applicable tariffs to access holders and availability to all requesters, plus prompt online publication with a calculation module specifying practical application.","evidenceIds":["e1","e2"]},"limitations":["P1-011 package rq-f2ece3b5471b70290ab4e27ed2907510; archived Codex versions beginning 21 March 2026, as indexed. Verify authentic, current version and special implementing provisions.","No fixed publication deadline inferred from 'as soon as possible'. This is a network-operator obligation, not a requirement for every construction firm to publish energy tariffs.","Independent review required. No executable rule; empty collections do not imply absence."]}
```

## lk-932f55c0-377b-4405-a05d-a218785c5124

- inputSha256: `a43036abf1750c9572e787bbce1fbe115c86a1b7462ae66dc8fd42680b6209d4`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-58a0b1cd6184426e691c7d52 (context), flemish-energy-decree-2009/p-40e24aa805d8c6d320f15826 (cited), flemish-energy-decree-2009/p-06e98f08af011158dcbcd225 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-932f55c0-377b-4405-a05d-a218785c5124","kind":"obligation","title":"Flemish closed distribution network access refusal and suspension safeguards","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-40e24aa805d8c6d320f15826","versionId":"1540845","versionStart":"2026-03-21","quote":"Een beheerder van een gesloten distributienet kan de toegang tot zijn net alleen weigeren, beëindigen of opschorten in één of meer van onderstaande gevallen :"},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-40e24aa805d8c6d320f15826","versionId":"1540845","versionStart":"2026-03-21","quote":"zijn net beschikt niet over voldoende capaciteit om het vervoer te verzekeren;"},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-40e24aa805d8c6d320f15826","versionId":"1540845","versionStart":"2026-03-21","quote":"de veilige en betrouwbare werking van zijn net komt in het gedrang;"},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-40e24aa805d8c6d320f15826","versionId":"1540845","versionStart":"2026-03-21","quote":"de aanvrager van de toegang tot het net voldoet niet of de toegangshouder voldoet niet meer aan de voorwaarden voor toegang tot zijn net"},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-40e24aa805d8c6d320f15826","versionId":"1540845","versionStart":"2026-03-21","quote":"Bij een weigering, beëindiging of opschorting van de toegang tot zijn net stuurt de beheerder van het gesloten distributienet aan de aanvrager van de toegang tot zijn net of aan de toegangshouder een schriftelijke en gemotiveerde verklaring."},{"id":"e6","sourceId":"flemish-energy-decree-2009","passageId":"p-40e24aa805d8c6d320f15826","versionId":"1540845","versionStart":"2026-03-21","quote":"De beheerder van het gesloten distributienet kan de toegang tot zijn net alleen opschorten of beëindigen na voorafgaande toestemming door de Vlaamse Nutsregulator"},{"id":"e7","sourceId":"flemish-energy-decree-2009","passageId":"p-40e24aa805d8c6d320f15826","versionId":"1540845","versionStart":"2026-03-21","quote":"bij overmacht of een noodsituatie, zoals omschreven in het van toepassing zijnde technisch reglement;"},{"id":"e8","sourceId":"flemish-energy-decree-2009","passageId":"p-40e24aa805d8c6d320f15826","versionId":"1540845","versionStart":"2026-03-21","quote":"in geval de toegangshouder geen evenwichtsverantwoordelijke of bevrachter meer heeft;"},{"id":"e9","sourceId":"flemish-energy-decree-2009","passageId":"p-40e24aa805d8c6d320f15826","versionId":"1540845","versionStart":"2026-03-21","quote":"de beheerder van het gesloten distributienet oordeelt dat er een ernstig risico bestaat voor de veiligheid van personen of materieel;"},{"id":"e10","sourceId":"flemish-energy-decree-2009","passageId":"p-40e24aa805d8c6d320f15826","versionId":"1540845","versionStart":"2026-03-21","quote":"voor een individueel toegangspunt, het aansluitingsvermogen op aanzienlijke wijze overschreden wordt."}],"actor":{"text":"Operator of a closed distribution network.","evidenceIds":["e1"]},"action":{"text":"Article 4.6.9(3) restricts refusal, termination or suspension to insufficient capacity, threatened safe and reliable operation, or failure to meet applicable access conditions. Written reasoned notice is required. Suspension or termination generally requires prior regulator consent.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10"]},"exceptions":[{"text":"Four exceptions to prior consent: force majeure/emergency, loss of balance responsible party or shipper, serious safety risk, or substantial exceedance of connection capacity at an individual access point.","evidenceIds":["e7","e8","e9","e10"]}],"limitations":["P1-011 package rq-f2ece3b5471b70290ab4e27ed2907510; archived Codex versions beginning 21 March 2026. Verify authentic current version and date conditions.","The exceptions concern prior consent, not blanket permission to disconnect. Distinguish closed and private distribution networks, applicable technical rules, and the dispute process under paragraph 4.","Independent review required. No executable rule; empty collections do not imply absence."]}
```

## lk-9b1d0536-5a8d-4fc7-a3e5-28a1c189ac9f

- inputSha256: `de33b724d7da9b5395833891cd0dc5f7d125ade2b32bccd99f3ddd77cca52f6f`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-c3f613257eaab63d48fce4fa (context), flemish-energy-decree-2009/p-7acb51fee039c93c0d61c2e7 (cited), flemish-energy-decree-2009/p-6252877070c7aa6127bc6086 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-9b1d0536-5a8d-4fc7-a3e5-28a1c189ac9f","kind":"obligation","title":"Closed distribution network across site boundaries needs authorisation","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-7acb51fee039c93c0d61c2e7","versionId":"1507377","versionStart":"2025-01-01","quote":"De aanleg van een gesloten distributienet dat de grenzen van de eigen site overschrijdt, is toegestaan na een voorafgaande toelating, verleend door de Vlaamse Nutsregulator, die hiertoe het advies van de betrokken netbeheerder inwint."}],"actor":{"text":"Developer of a closed distribution network crossing the own-site boundary.","evidenceIds":["e1"]},"action":{"text":"Obtain prior authorisation from the Flemish Utilities Regulator, which seeks advice from the relevant network operator.","evidenceIds":["e1"]},"conditions":[{"text":"Closed distribution network crosses own-site boundaries.","evidenceIds":["e1"]}],"timing":[{"text":"Prior to construction.","evidenceIds":["e1"]}],"limitations":["Article 4.6.1 §2; verify closed network criteria, tacit authorisation provisions and public domain crossing procedures.","Archived source wording only. Verify authentic publication, later amendments, effective dates, related provisions and actual applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-ae137810-3729-41b8-8ea4-fd9c99cc92df

- inputSha256: `d7addf1f3caef315704c71c4ce313a1e064310613972774f60b92e8bda8e1975`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-8c63eada461a88632e0056c2 (context), flemish-energy-decree-2009/p-dcdfad86575b93c9e208b628 (cited), flemish-energy-decree-2009/p-3a4205b9c286a75fcfcc540a (context)

```json
{"schemaVersion":"1.1.0","id":"lk-ae137810-3729-41b8-8ea4-fd9c99cc92df","kind":"obligation","title":"Conformity of non-designated electricity and gas networks","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-dcdfad86575b93c9e208b628","versionId":"1507439","versionStart":"2025-01-01","quote":"Elke beheerder van een elektriciteitslijn, aardgasleiding of net voor distributie van elektriciteit of aardgas dat niet wordt uitgebaat door een door de Vlaamse Nutsregulator aangewezen distributienetbeheerder en dat geen op 1 juli 2011 bestaande directe lijn of directe leiding is, moet zich conformeren aan de bepalingen van dit decreet door, naargelang het geval :"},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-dcdfad86575b93c9e208b628","versionId":"1507439","versionStart":"2025-01-01","quote":"1° het voldoen aan de bepalingen van artikelen 4.7.2 en 4.7.3, als het net een toegelaten privédistributienet betreft, als vermeld in artikel 4.7.1, § 2;"},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-dcdfad86575b93c9e208b628","versionId":"1507439","versionStart":"2025-01-01","quote":"2° de overdracht van het beheer van het distributienet aan de distributienetbeheerder, als het net een niet-toegelaten privédistributienet betreft, binnen redelijke termijn zodra een achterliggende netgebruiker of een leverancier op vraag van en voor rekening van een achterliggende afnemer, zijn rechten wil uitoefenen;"},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-dcdfad86575b93c9e208b628","versionId":"1507439","versionStart":"2025-01-01","quote":"3° het melden als gesloten distributienet overeenkomstig artikel 15.3.5/1 en het voldoen aan de bepalingen van artikelen 4.6.2 tot en met 4.6.9, waarbij de artikelen 4.6.3, 8° tot en met 12°, 4.6.8 en 4.6.9 slechts van toepassing zijn binnen redelijke termijn zodra een achterliggende netgebruiker of een leverancier op vraag van en voor rekening van een achterliggende afnemer zijn rechten wil uitoefenen."}],"actor":{"text":"Operator of covered electricity line, gas pipe or distribution network","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"Comply with private-network provisions if permitted, transfer unauthorised private network management to distribution operator within reasonable period upon specified exercise of rights, or notify closed distribution network and comply with referenced provisions.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"Not operated by designated distribution operator; not direct line or pipe existing on 1 July 2011.","evidenceIds":["e1","e2","e3","e4"]}],"exceptions":[{"text":"Specified closed-network provisions apply within reasonable period upon downstream user or supplier exercising rights as stated.","evidenceIds":["e1","e2","e3","e4"]}],"limitations":["Article 15.3.5/2. assigned blocks 1–4. Verify cross-referenced provisions, actual implementing rules, operative version and actor classification. Historical dates and monetary amounts are not verified current entitlements or sanctions. Delegated authority is not automatic permission.","Archived wording only; independent legal review required. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-d37e5fa9-e7c3-4ad6-a91b-d528398440b8

- inputSha256: `3402a3f944c8d8acad6fe910afeb44763b44c39fc31cac92e8164cf78255f9a9`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-1264e0de415deb31096f9318 (context), flemish-energy-decree-2009/p-edcdce3b6fbc14d5990fd1b0 (cited), flemish-energy-decree-2009/p-41377e6e5d04cbb43b827612 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-d37e5fa9-e7c3-4ad6-a91b-d528398440b8","kind":"reference","title":"Electricity and gas network regional public-domain authorisations","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-edcdce3b6fbc14d5990fd1b0","versionId":"1315788","versionStart":"2018-01-01","quote":"§ 2. In afwijking van § 1 kan de Vlaamse Regering aan de netbeheerder op het gewestelijk openbaar domein domeintoelatingen, vergunningen voor het privatief gebruik of domeinconcessies verlenen via het gelasten van de door haar of via decreet aangestelde domeinbeheerder."}],"actor":{"text":"Flemish Government","evidenceIds":["e1"]},"action":{"text":"May grant domain authorisations, private-use permits or concessions to network operator through instruction of designated domain manager.","evidenceIds":["e1"]},"conditions":[{"text":"Regional public domain.","evidenceIds":["e1"]}],"limitations":["Article 4.1.26 §2. Verify authorisation and other necessary permits.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-daf4c419-8081-447c-9a9c-52817be6947e

- inputSha256: `bfd43c6509acc5d18f3ea22d2c4ff9438703bde9af683a2be6f95c0d73ebcc35`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-511badb7f6b55a3cdcd41aed (context), flemish-energy-decree-2009/p-4e0fd58a6767795de508bab4 (cited), flemish-energy-decree-2009/p-5e5fc5268100e13c40cc3148 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-daf4c419-8081-447c-9a9c-52817be6947e","kind":"reference","title":"Delegated network designation conditions and procedures","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-4e0fd58a6767795de508bab4","versionId":"1507311","versionStart":"2025-01-01","quote":"§ 1. De Vlaamse Regering bepaalt, op advies van de Vlaamse Nutsregulator :"},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-4e0fd58a6767795de508bab4","versionId":"1507311","versionStart":"2025-01-01","quote":"1° de voorwaarden waaraan een kandidaat-netbeheerder moet voldoen om te kunnen worden aangewezen als netbeheerder en waaraan een netbeheerder moet blijven voldoen om aangewezen te blijven als netbeheerder inclusief het beschikken over een door de Vlaamse Nutsregulator gecontroleerd ondernemingsplan;"},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-4e0fd58a6767795de508bab4","versionId":"1507311","versionStart":"2025-01-01","quote":"2° de voorwaarden en gevallen waarin kan of moet worden overgegaan tot wijziging van de aanwijzing of beëindiging van de aanwijzing van de netbeheerder;"},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-4e0fd58a6767795de508bab4","versionId":"1507311","versionStart":"2025-01-01","quote":"3° de procedure die nageleefd moet worden bij de aanwijzing van een netbeheerder, evenals bij de wijziging en de beëindiging van een aanwijzing van een netbeheerder."}],"actor":{"text":"Flemish Government","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"On regulator advice determine designation and continuing eligibility conditions including regulator-checked business plan, grounds for change or termination and corresponding procedures.","evidenceIds":["e1","e2","e3","e4"]},"limitations":["Article 4.1.4. assigned blocks 1–4. Verify cross-referenced provisions, actual implementing rules, operative version and actor classification. Historical dates and monetary amounts are not verified current entitlements or sanctions. Delegated authority is not automatic permission.","Archived wording only; independent legal review required. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-e4215f9a-a030-433d-8be8-2c9c4aa3c66a

- inputSha256: `00eb6fffe0fd8122de9629b033dff9a987942ecc5e027311e04aeebec6b0b1e6`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-72b2eb98162eedd6fa3af3ca (context), flemish-energy-decree-2009/p-3bd50d4cd71b20e17f90d157 (cited), flemish-energy-decree-2009/p-f9defd775221b5d354d2f9b2 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-e4215f9a-a030-433d-8be8-2c9c4aa3c66a","kind":"reference","title":"Authorised thermal network expropriation","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-3bd50d4cd71b20e17f90d157","versionId":"1313775","versionStart":"2019-04-01","quote":"§ 1. Warmte- of koudenetbeheerders die daartoe gemachtigd zijn door de Vlaamse Regering, kunnen overeenkomstig de reglementering over de onteigening ten algemenen nutte in eigen naam en voor eigen rekening onroerende goederen onteigenen die voor de rechtstreekse verwezenlijking van hun doel nodig zijn, met uitzondering van het gewestelijk openbaar domein."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-3bd50d4cd71b20e17f90d157","versionId":"1313775","versionStart":"2019-04-01","quote":"De onteigeningen, vermeld in het eerste lid, zullen worden gevorderd met toepassing van de gemeenrechtelijke onteigeningsprocedure of van de rechtspleging in urgente omstandigheden."}],"actor":{"text":"Heat or cooling network operator authorised by Flemish Government","evidenceIds":["e1","e2"]},"action":{"text":"May expropriate real property in own name and at own expense when necessary for direct achievement of its purpose, using the specified expropriation procedure.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Government authorisation and public-purpose expropriation requirements.","evidenceIds":["e1","e2"]}],"exceptions":[{"text":"Regional public domain excluded.","evidenceIds":["e1","e2"]}],"limitations":["Article 4/1.1.10 §1. Verify operative expropriation procedure and authorisation.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-f69cbfb4-241c-4c94-b055-d292c2c26fa6

- inputSha256: `579ebfc6fb4d8017300f1d3fbaedce98f5ee452423c4a203b7ba148e4ff9a54d`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-2ec506c44a92fe106a3feb51 (context), flemish-energy-decree-2009/p-5d18ae878df0162c81bbf12a (cited), flemish-energy-decree-2009/p-dc0111287a8ad2bdcb606fa2 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-f69cbfb4-241c-4c94-b055-d292c2c26fa6","kind":"deadline","title":"Combined thermal network domain and planning permit procedure","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-5d18ae878df0162c81bbf12a","versionId":"1490017","versionStart":"2023-12-17","quote":"§ 2. In afwijking van de procedure, vermeld in paragraaf 1, wordt, als voor de geplande werkzaamheden, vermeld in paragraaf 1, zowel een domeintoelating als een omgevingsvergunning voor stedenbouwkundige handelingen nodig is, de aanvraag van een domeintoelating samengevoegd met de aanvraag van een omgevingsvergunning voor stedenbouwkundige handelingen. Beide aanvragen worden samen ingediend bij het vergunningverlenende bestuursorgaan."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-5d18ae878df0162c81bbf12a","versionId":"1490017","versionStart":"2023-12-17","quote":"Het vergunningverlenende bestuursorgaan verzoekt binnen tien dagen na de ontvangst van de aanvraag elke domeinbeheerder van de gemeentewegen of elke domeinbeheerder op het openbaar domein van wie het geplande traject loopt of de werkzaamheden gepland zijn, om een domeintoelating als vermeld in paragraaf 1, te verlenen of af te wijzen. De domeinbeheerders op wie het verzoek betrekking heeft, brengen het vergunningverlenende bestuursorgaan op de hoogte van hun beslissing en ze houden daarbij rekening met de volgende regelingen:"},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-5d18ae878df0162c81bbf12a","versionId":"1490017","versionStart":"2023-12-17","quote":"1° als de vergunningsaanvraag onderworpen is aan een openbaar onderzoek als vermeld in de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009, wordt het vergunningverlenende bestuursorgaan op de hoogte gebracht van de beslissing binnen een termijn van dertig dagen, die ingaat op de dag nadat het openbaar onderzoek is afgesloten;"},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-5d18ae878df0162c81bbf12a","versionId":"1490017","versionStart":"2023-12-17","quote":"2° in alle andere gevallen wordt het vergunningverlenende bestuursorgaan op de hoogte gebracht van de beslissing binnen een termijn van dertig dagen, die ingaat op de dag na de ontvangst van het verzoek. Die termijn kan door de domeinbeheerder eenmalig gemotiveerd worden verlengd met vijftien dagen."},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-5d18ae878df0162c81bbf12a","versionId":"1490017","versionStart":"2023-12-17","quote":"Als de domeinbeheerder binnen de termijn, vermeld in het tweede lid, geen beslissing neemt, wordt de aanvraag van de domeintoelating geacht te zijn toegestaan."},{"id":"e6","sourceId":"flemish-energy-decree-2009","passageId":"p-5d18ae878df0162c81bbf12a","versionId":"1490017","versionStart":"2023-12-17","quote":"Het vergunningverlenende bestuursorgaan brengt de aanvrager op de hoogte van de beslissingen over het verlenen van de domeintoelatingen en de omgevingsvergunning voor stedenbouwkundige handelingen met een aangetekende brief of met een andere beveiligde zending als vermeld in artikel 1.1.2, 3°, van de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009."}],"actor":{"text":"Applicant, permit-granting authority and affected domain managers","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"action":{"text":"Submit domain authorisation and planning environmental permit applications together where both are required; authority requests affected domain decisions and notifies applicant by registered or other secure delivery.","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"conditions":[{"text":"Planned thermal network works under article 4/1.1.13 §1 require both authorisations.","evidenceIds":["e1","e2","e3","e4","e5","e6"]}],"exceptions":[{"text":"Failure by domain manager to decide within applicable period means domain authorisation is deemed granted; not automatic environmental permission.","evidenceIds":["e1","e2","e3","e4","e5","e6"]}],"timing":[{"text":"Authority request within 10 days of application receipt; domain decision notification within 30 days from day after public inquiry ends or, otherwise, day after receipt of request; latter period may be extended once by reasoned 15 days.","evidenceIds":["e1","e2","e3","e4","e5","e6"]}],"limitations":["Article 4/1.1.13 §2. Verify procedural references, current implementing rules, and other required permits.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-energy-decree-2009 p-927258782300066d2303876b (context by lk-16eeb4c2-5960-4b2e-8e38-369fc52947a4)

```text
De aanbieders van energiediensten, dienstverleners van flexibiliteit en aggregatoren verwerken technische gegevens, relationele gegevens en meetgegevens, waartoe zij via de netbeheerder of zijn werkmaatschappij overeenkomstig artikel 4.1.22/5 toegang hebben, met het oog op klantbeheer en het aanbieden van diensten.
Alle technische gegevens, relationele gegevens en meetgegevens, vermeld in het eerste lid, kunnen ook persoonsgegevens zijn.
Voor de verwerkingen van persoonsgegevens in het kader van de doeleinden, vermeld in het eerste lid, zijn de aanbieders van energiediensten de verwerkingsverantwoordelijke, vermeld in artikel 4, 7), van de algemene verordening gegevensbescherming.
```

### flemish-energy-decree-2009 p-83e0d08655584ec53710c2f2 (cited by lk-16eeb4c2-5960-4b2e-8e38-369fc52947a4)

```text
De beheerder van een gesloten distributienet kan activiteiten inzake levering of productie van elektriciteit en aardgas ondernemen, mits zijn net minder dan 100 000 achterliggende afnemers bedient.
Gesloten distributienetbeheerders mogen geen elektriciteitsopslagfaciliteiten bezitten, ontwikkelen, beheren of exploiteren.
Gesloten distributienetbeheerders mogen geen oplaadpunten voor elektrische voertuigen bezitten, ontwikkelen, beheren of exploiteren, behalve als ze zelf particuliere oplaadpunten bezitten die uitsluitend voor eigen verbruik bestemd zijn.
```

### flemish-energy-decree-2009 p-529410c9bf64c567f14a77e5 (context by lk-16eeb4c2-5960-4b2e-8e38-369fc52947a4)

```text
De beheerder van het gesloten distributienet onthoudt zich van elke vorm van discriminatie tussen aardgasinvoerders, evenwichtsverantwoordelijken, bevrachters, leveranciers, aanbieders van energiediensten met inbegrip van aggregatoren en dienstverleners van flexibiliteit, tussenpersonen, achterliggende netgebruikers en categorieën van achterliggende netgebruikers.
```

### flemish-energy-decree-2009 p-d6be34eb4341709e29213504 (context by lk-221a89f7-e261-463b-ae28-4c3dd10dca67)

```text
...
```

### flemish-energy-decree-2009 p-56064fa42be40c0c7d1581d6 (cited by lk-221a89f7-e261-463b-ae28-4c3dd10dca67)

```text
De Vlaamse Nutsregulator wijst, voor een aaneensluitend geografisch afgebakend gebied met minstens 200.000 aangesloten afnemers, een rechtspersoon aan die belast is met het beheer van het elektriciteits- en het aardgasdistributienet in dat gebied.
In afwijking van het eerste lid wordt voor de beoordeling of een netbeheerder over een geografisch aaneensluitend afgebakend gebied met minstens 200.000 aangesloten afnemers beschikt echter geen rekening gehouden met het grondgebied van de gemeente Voeren en het grondgebied van de gemeente Baarle-Hertog dat volledig omgeven is door Nederlands grondgebied.
In afwijking van het eerste lid kan de Vlaamse Nutsregulator, voor het grondgebied van de gemeente Baarle-Hertog dat volledig omgeven is door Nederlands grondgebied en als daarvoor een technische of financiële noodzaak bestaat, een verschillende elektriciteitsdistributienetbeheerder en aardgasdistributienetbeheerder aanstellen.
Als het distributienet in kwestie geheel of gedeeltelijk eigendom is van een gemeente of groep van gemeenten, doet de Vlaamse Nutsregulator de aanwijzing op voorstel van die gemeente of groep van gemeenten. De Vlaamse Nutsregulator kan alleen afwijken van dit voorstel, als de voorgestelde netbeheerder niet voldoet aan de voorwaarden, vastgesteld ter uitvoering van artikel 4.1.4, § 1, 1°.
```

### flemish-energy-decree-2009 p-511badb7f6b55a3cdcd41aed (context by lk-221a89f7-e261-463b-ae28-4c3dd10dca67, lk-daf4c419-8081-447c-9a9c-52817be6947e)

```text
De Vlaamse Nutsregulator stelt een lijst op met de elektrische leidingen met een nominale spanning van minder dan of gelijk aan 70 kilovolt, en de bijbehorende installaties, die gelegen zijn in het Vlaamse Gewest en die voornamelijk gebruikt worden voor het vervoer van elektriciteit naar distributienetten. Dat geheel van elektrische leidingen en installaties vormt het plaatselijk vervoernet van elektriciteit.
De Vlaamse Nutsregulator wijst een rechtspersoon aan die belast wordt met het beheer van het plaatselijk vervoernet van elektriciteit in het Vlaamse Gewest, zoals vermeld in het eerste lid.
Alleen de beheerder van het plaatselijk vervoernet van elektriciteit kan elektrische leidingen aanleggen en beheren met een nominale spanning van minder dan of gelijk aan 70 kilovolt, die gebruikt worden voor het vervoer van elektriciteit naar distributie-netten.
Op eigen initiatief of op verzoek van de beheerder van het plaatselijk vervoernet van elektriciteit of een elektriciteitsdistributienetbeheerder wat betreft zijn aaneensluitend geografisch afgebakend gebied kan de Vlaamse Nutsregulator de lijst wijzigen van het geheel van elektrische leidingen en installaties die het plaatselijk vervoernet van elektriciteit uitmaken, als vermeld in het eerste lid. De Vlaamse Nutsregulator onderwerpt de lijst, vermeld in het eerste lid, minstens om de tien jaar en voor het eerst tegen 1 juli 2025 aan een evaluatie en wijzigt daarbij waar nodig de samenstelling ervan.
```

### flemish-energy-decree-2009 p-7acc1a3e724198ec865859e6 (cited by lk-2d37f44a-5450-4bfb-9fa0-ef96475ab9dd, lk-3d64e59a-3b4e-4e1b-afd3-e0038f2f478f)

```text
§ 1. De netbeheerder kan de toevoer van elektriciteit of aardgas alleen in de volgende gevallen afsluiten :
1° bij een onmiddellijke bedreiging van de veiligheid, zolang die toestand duurt;
2° bij een leegstaande woning, na het volgen van een procedure die door de Vlaamse Regering wordt bepaald;
3° bij energiefraude als vermeld in artikel 1.1.3, 40° /1, a), b), c), d) en g) van de huishoudelijke afnemer, na het volgen van een procedure die door de Vlaamse Regering wordt bepaald;
4° als de huishoudelijke afnemer geen wanbetaler is en weigert om een leveringscontract te sluiten, na het volgen van een procedure die door de Vlaamse Regering wordt bepaald;
5° als de huishoudelijke afnemer weigert om aan de netbeheerder toegang te geven tot de ruimte waarin de elektriciteits- of aardgasmeter is opgesteld en waarover hij het eigendoms- of gebruiksrecht heeft, voor de plaatsing, de inschakeling, de controle of de meteropname van de elektriciteitsmeter, inclusief de budgetmeter voor elektriciteit en de stroombegrenzer of van de aardgasmeter, inclusief de budgetmeter voor aardgas of voor werken aan de aansluiting;
6° als de huishoudelijke afnemer weigert om aan de netbeheerder toegang te geven tot de ruimte waarin de budgetmeter voor elektriciteit is opgesteld en waarover hij het eigendoms- of gebruiksrecht heeft, voor technische ingrepen aan de meter die nodig zijn om de opgelegde regelingen in het kader van de sociale openbaredienstverplichtingen mogelijk te maken en die niet vanop afstand uitgevoerd kunnen worden;
7° als de huishoudelijke afnemer weigert om met de netbeheerder een afbetalingsplan te sluiten of als hij het gesloten afbetalingsplan met de netbeheerder niet naleeft, onder de voorwaarden die door de Vlaamse Regering worden bepaald, en na het volgen van een procedure die door de Vlaamse Regering wordt bepaald;
8° als het leveringscontract van de huishoudelijke afnemer werd opgezegd om een andere reden dan wanbetaling en als de huishoudelijke afnemer binnen een periode die door de Vlaamse Regering wordt vastgelegd, geen leveringscontract heeft gesloten, tenzij de betreffende afnemer kan aantonen dat hij geen leveringscontract heeft kunnen sluiten.
[... (vernietigd bij arrest 5/2021 van het Grondwettelijk Hof van 14 januari 2021)]
In de gevallen, vermeld in 5°, 6°, 7° en 8°, van het eerste lid, kan de Vlaamse Regering de afsluiting van de elektriciteits- of aardgastoevoer in bepaalde periodes beperken of verbieden.
De netbeheerder kan alleen in het voordeel van de huishoudelijke afnemer afwijken van het advies van de lokale adviescommissie.
```

### flemish-energy-decree-2009 p-3e5505f251e9dc77a03a603d (cited by lk-2d37f44a-5450-4bfb-9fa0-ef96475ab9dd, lk-3d64e59a-3b4e-4e1b-afd3-e0038f2f478f)

```text
§ 2. In het geval, vermeld in § 1, 1°, komen alle kosten die verbonden zijn aan de afsluiting of heraansluiting van de huishoudelijke afnemer, ten laste van de netbeheerder, tenzij de netbeheerder kan aantonen dat de oorzaak van de onveiligheid toegeschreven kan worden aan de huishoudelijke afnemer of aan de eigenaar van de woning.
In de gevallen, vermeld in § 1, 2°, komen alle kosten die verbonden zijn aan de afsluiting en de heraansluiting van de woning, ten laste van de eigenaar van de woning.
In de gevallen, vermeld in § 1, 3°, 4°, 5°, 6°, 7° en 8°, komen alle kosten die verbonden zijn aan de afslui-ting en de heraansluiting van de huishoudelijke afnemer, ten laste van die huishoudelijke afnemer.
In afwijking van de vorige leden vallen de kosten die verbonden zijn aan de heraansluiting steeds ten laste van de netbeheerder als blijkt dat de huishoudelijke afnemer ten onrechte werd afgesloten.
```

### flemish-energy-decree-2009 p-acf534146061d74f005350dc (context by lk-2d37f44a-5450-4bfb-9fa0-ef96475ab9dd)

```text
§ 3. De Vlaamse Regering bepaalt de voorwaarden voor een heraansluiting en de termijnen waarbinnen de heraansluiting van de elektriciteits- en de aardgastoevoer en de herinschakeling van de stroombegrenzer in de budgetmeter voor elektriciteit wordt uitgevoerd.
```

### flemish-energy-decree-2009 p-d06b8c690b1acb1dc54d9d40 (context by lk-3d64e59a-3b4e-4e1b-afd3-e0038f2f478f)

```text
[... (vernietigd bij arrest 5/2021 van het Grondwettelijk Hof van 14 januari 2021)]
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

### flemish-energy-decree-2009 p-87f743f094d7e2eb0fb40124 (context by lk-840eb185-de0e-4d51-97c3-16abdcfc45c6)

```text
Het beheer van een gesloten distributienet omvat, onder meer, de volgende taken :
1° het beheer van de elektriciteits- of aardgasstromen op zijn net, met daarbij het waarborgen van de veiligheid, de betrouwbaarheid en de efficiëntie van zijn net, en in dat verband, het instaan voor de nodige ondersteunende diensten;
2° het aanhouden van voldoende netcapaciteit om de redelijke elektriciteits- en aardgasbehoefte te dekken van de achterliggende afnemers en om het vervoer van elektriciteit en aardgas van en naar het net waarmee het gesloten distributienet gekoppeld is, mogelijk te maken;
3° de uitbreiding van zijn net in het geografisch afgebakende gebied waarvoor hij werd aangewezen of, als er nog geen net aanwezig is, de aanleg van het net in dit geografisch afgebakende gebied;
4° de herstelling, het preventieve onderhoud, de vernieuwing en de verbetering van zijn net en de bijbehorende installaties;
5° het herstellen van onderbrekingen en storingen bij de elektriciteits- of aardgastoevoer via zijn net;
6° het opstellen, het bewaren en ter beschikking houden van de plannen van zijn net aan de bevoegde regulator, de gebruikers van het gesloten distributienet en de beheerder van het net waaraan zijn net is gekoppeld;
7° het aansluiten, afsluiten en heraansluiten van installaties op zijn net en het verzwaren van de aansluitingen op zijn net;
8° het verlenen van toegang tot zijn net;
9° het beheren van het toegangsregister van zijn net, het flexibiliteitstoegangsregister en het flexibiliteitsactivatieregister;
10° het ter beschikking stellen, de plaatsing, de activering, de desactivering, het onderhoud en het herstellen van meters en tellers op de toegangspunten op zijn net;
11° het aflezen van de meters en tellers op de toegangspunten op zijn net, de bepaling van de injectie en de afname van de achterliggende netgebruikers en de verwerking en de bewaring van die gegevens;
12° het verstrekken van de nodige meetgegevens en andere gegevens aan de producenten, de evenwichtsverantwoordelijken, de bevrachters, de tussenpersonen, de leveranciers, de aanbieders van energiediensten met inbegrip van aggregatoren en dienstverleners van flexibiliteit, de afnemers en de Vlaamse NutsregulatorG;
13° het verstrekken van de nodige inlichtingen aan de beheerders van de netten waaraan zijn net in kwestie gekoppeld is, om een veilige en efficiënte uitbating, een gecoördineerde ontwikkeling en een goede wisselwerking tussen de netten te waarborgen;
14° het fungeren als neutrale marktfacilitator door de energie in te kopen die ze gebruiken om energieverliezen te dekken en het voorzien in de niet-frequentiegerelateerde ondersteunende diensten in hun net volgens transparante, niet-discriminerende en marktgebaseerde procedures;
15° de aankoop van flexibiliteitsdiensten, in het bijzonder in geval van lokale congestie binnen hun dekkingsgebied, met het oog op het efficiëntere beheer en de efficiënte ontwikkeling van het elektriciteitsdistributienet of het plaatselijk vervoernet van elektriciteit;
16° de ontwikkeling van het gesloten distributienet op basis van een transparant investeringsplan dat voldoet aan de vereisten, vermeld in artikel 4.1.19.
De beheerder van een gesloten distributienet kan de taken, vermeld in de punten 9 tot en met 12 van het vorig lid, uitbesteden aan de beheerder van het net waaraan zijn net is gekoppeld, waarbij deze laatste de uitvoering van deze taken niet kan weigeren.
```

### flemish-energy-decree-2009 p-fbde52e7edbe1c05f3edf356 (cited by lk-840eb185-de0e-4d51-97c3-16abdcfc45c6)

```text
Iedere beheerder van een gesloten distributienet past voor de aansluiting, het gebruik en de ondersteunende diensten die van toepassing zijn op dat net, tarieven toe die in overeenstemming zijn met de volgende richtsnoeren:
1° de tarieven zijn niet-discriminerend, gebaseerd op de kosten en een redelijke winstmarge;
2° de tarieven zijn transparant voor de gebruiker van een gesloten distributienet;
3° het tarief dat de beheerder van een gesloten distributienet op de gebruikers van dat net toepast, omvat de kosten voor aansluiting, gebruik en ondersteunende diensten, alsook in voorkomend geval, de kosten die verband houden met de extra lasten die het gesloten distributienet moet dragen om het transmissie- of distributienet of het plaatselijk vervoersnet voor elektriciteit waarop hij aangesloten is te gebruiken;
4° de beheerder van het gesloten distributienet kiest de afschrijvingstermijnen en de winstmarges gekozen binnen de marges tussen de waarden die hij toepast in zijn belangrijkste bedrijfssector en de marges die in de distributienetten worden toegepast;
5° de tarieven zijn, wat de aansluiting, de versterking ervan en de vernieuwing van de uitrusting van het net betreft, afhankelijk van de mate van socialisering of individualisering van de investeringen die eigen zijn aan de locatie, rekening houdend met het aantal gebruikers van het gesloten distributienet.
De Vlaamse Nutsregulator moet de tarieven of de methodes om de tarieven voor de toegang tot het gesloten distributienet te berekenen, goedkeuren vóór ze in werking kunnen treden, behoudens indien een ontheffing werd toegekend overeenkomstig artikel 4.6.1, § 4, 2°, in welk geval de geldende tarieven of de methoden om de tarieven voor de toegang tot het gesloten distributienet te berekenen, overeenkomstig de richtsnoeren, vermeld in het eerste lid, worden herzien en goedgekeurd op verzoek van een achterliggende afnemer van het gesloten distributienet.
```

### flemish-energy-decree-2009 p-fa9d60435a13878ec5545c46 (context by lk-840eb185-de0e-4d51-97c3-16abdcfc45c6)

```text
Iedere energiegemeenschap van burgers en hernieuwbare-energiegemeenschap brengt de Vlaamse Nutsregulator op de hoogte van de volgende elementen:
1° de activiteiten die ze uitoefent en elke wijziging in die activiteiten;
2° de wijze waarop ze is samengesteld en in voorkomend geval de wijze waarop ze invulling geeft aan het begrip technische of geografische nabijheid, vermeld in artikel 4.8.2, § 1, derde lid.
De Vlaamse Nutsregulator maakt deze informatie bekend op zijn website.
De Vlaamse Regering bepaalt de te volgen procedure van de meldingsplicht.
```

### flemish-energy-decree-2009 p-9635a8fa0ba191f566d7932c (context by lk-8b77383c-6e1d-43e2-a8db-1705ea7b8b21)

```text
§ 5. De Vlaamse Nutsregulator heeft de mogelijkheid om de tariefmethodologie gedurende de reguleringsperiode op elk moment en in afwijking van de termijnen, vermeld in paragraaf 1 en 2, op eigen initiatief te wijzigen.
```

### flemish-energy-decree-2009 p-497edb20c37c846feb0fc88a (cited by lk-8b77383c-6e1d-43e2-a8db-1705ea7b8b21)

```text
§ 1. De distributienetbeheerders stellen hun tariefvoorstellen op met inachtneming van de tariefmethodologie en dienen die in bij de Vlaamse Nutsregulator, met inachtneming van de indienings- en goedkeuringsprocedure voor de tariefvoorstellen.
```

### flemish-energy-decree-2009 p-fc5712f058a013e3bd118ede (context by lk-8b77383c-6e1d-43e2-a8db-1705ea7b8b21)

```text
§ 2. De Vlaamse Nutsregulator onderzoekt het tariefvoorstel, beslist over de goedkeuring ervan en deelt zijn gemotiveerde beslissing mee aan de distributienetbeheerder met inachtneming van de indienings- en goedkeuringsprocedure voor de tariefvoorstellen.
```

### flemish-energy-decree-2009 p-4baca40bc815c9d976cf0f70 (context by lk-8e74bb9e-e70a-43a8-89cd-f44953988dba)

```text
§ 5. Met inachtneming van de vertrouwelijkheid van informatie met een persoonlijk karakter of van commercieel gevoelige informatie met betrekking tot de distributienetbeheerders, leveranciers of de netgebruikers publiceert de Vlaamse Nutsregulator op zijn website, op een transparante wijze, de stand van zaken van de goedkeuringsprocedure van de tariefvoorstellen, de ontwerpen van tarifaire beslissingen en, in voorkomend geval, de goedgekeurde tariefvoorstellen die de distributienetbeheerders hebben ingediend.
De Vlaamse Nutsregulator publiceert de tarieven en hun motivering binnen drie werkdagen na hun goedkeuring op zijn website. De Vlaamse Nutsregulator houdt rekening met een redelijke implementatietermijn voor de leveranciers.
```

### flemish-energy-decree-2009 p-6834ae291b8589a718e20226 (cited by lk-8e74bb9e-e70a-43a8-89cd-f44953988dba)

```text
§ 6. De distributienetbeheerders delen zo spoedig mogelijk aan hun toegangshouders de tarieven mee die ze moeten toepassen en stellen ze ter beschikking van alle personen die hierom verzoeken. Ze publiceren die tarieven ook zo spoedig mogelijk op hun website, samen met een berekeningsmodule die de praktische toepassing ervan preciseert.
```

### flemish-energy-decree-2009 p-8277957a6daaefe2d05395e3 (context by lk-8e74bb9e-e70a-43a8-89cd-f44953988dba)

```text
§ 1. Achterliggende netgebruikers hebben recht op toegang tot een gesloten distributienet voor de afname en injectie van elektriciteit of aardgas.
De technische reglementen bepalen wie door de toegangsgerechtigden, bedoeld in het voorgaande lid, als toegangshouder op een toegangspunt aangeduid kan worden. Op elk toegangspunt kan zowel voor de afname als voor de injectie telkens slechts één toegangshouder worden aangeduid.
```

### flemish-energy-decree-2009 p-58a0b1cd6184426e691c7d52 (context by lk-932f55c0-377b-4405-a05d-a218785c5124)

```text
§ 2. Iedere beheerder van het gesloten distributienet maakt de geldende tarieven en voorwaarden waartegen de toegangshouder toegang tot het gesloten distributienet kan verkrijgen bekend aan de achterliggende netgebruikers op dat gesloten distributienet.
```

### flemish-energy-decree-2009 p-40e24aa805d8c6d320f15826 (cited by lk-932f55c0-377b-4405-a05d-a218785c5124)

```text
§ 3. Een beheerder van een gesloten distributienet kan de toegang tot zijn net alleen weigeren, beëindigen of opschorten in één of meer van onderstaande gevallen :
1° zijn net beschikt niet over voldoende capaciteit om het vervoer te verzekeren;
2° de veilige en betrouwbare werking van zijn net komt in het gedrang;
3° de aanvrager van de toegang tot het net voldoet niet of de toegangshouder voldoet niet meer aan de voorwaarden voor toegang tot zijn net, omschreven in het van toepassing zijnde technische reglement, het reglement of contract van de beheerder van het gesloten distributienet.
Bij een weigering, beëindiging of opschorting van de toegang tot zijn net stuurt de beheerder van het gesloten distributienet aan de aanvrager van de toegang tot zijn net of aan de toegangshouder een schriftelijke en gemotiveerde verklaring.
De beheerder van het gesloten distributienet kan de toegang tot zijn net alleen opschorten of beëindigen na voorafgaande toestemming door de Vlaamse Nutsregulator, tenzij in één van de volgende vier gevallen :
1° bij overmacht of een noodsituatie, zoals omschreven in het van toepassing zijnde technisch reglement;
2° in geval de toegangshouder geen evenwichtsverantwoordelijke of bevrachter meer heeft;
3° de beheerder van het gesloten distributienet oordeelt dat er een ernstig risico bestaat voor de veiligheid van personen of materieel;
4° voor een individueel toegangspunt, het aansluitingsvermogen op aanzienlijke wijze overschreden wordt.
```

### flemish-energy-decree-2009 p-06e98f08af011158dcbcd225 (context by lk-932f55c0-377b-4405-a05d-a218785c5124)

```text
§ 4. Tegen een weigering, opschorting of beëindiging van toegang tot het gesloten distributienet kan overeenkomstig artikel 4.1.36, zonder voorafgaande bemiddeling, een geschillenbeslechtingsprocedure gevoerd worden bij de Vlaamse Nutsregulator.
Als de Vlaamse Nutsregulator oordeelt dat de weigering, opschorting of beëindiging van de toegang onterecht was, geeft de beheerder van het gesloten distributienet de betrokken persoon alsnog of opnieuw toegang tot zijn net.
Als de Vlaamse Nutsregulator oordeelt dat de weigering, opschorting of beëindiging van de toegang terecht was, heeft de betrokken persoon de mogelijkheid zich te wenden tot de beheerder van het net waaraan het gesloten distributienet gekoppeld is.
```

### flemish-energy-decree-2009 p-c3f613257eaab63d48fce4fa (context by lk-9b1d0536-5a8d-4fc7-a3e5-28a1c189ac9f)

```text
§1. De aanleg en het beheer van een gesloten distributienet op eigen site is toegelaten na voorafgaande melding aan de Vlaamse Nutsregulator.
```

### flemish-energy-decree-2009 p-7acb51fee039c93c0d61c2e7 (cited by lk-9b1d0536-5a8d-4fc7-a3e5-28a1c189ac9f)

```text
§2. De aanleg van een gesloten distributienet dat de grenzen van de eigen site overschrijdt, is toegestaan na een voorafgaande toelating, verleend door de Vlaamse Nutsregulator, die hiertoe het advies van de betrokken netbeheerder inwint. De adviestermijn voor de betrokken netbeheerder bedraagt vijftien dagen. De Vlaamse Nutsregulator beslist over de toelating binnen een termijn van zestig dagen na ontvangst van de aanvraag. Als de Vlaamse Nutsregulator oordeelt dat de toetsing van de aanvraag aan de voorwaarden uit dit hoofdstuk moeilijk tijdig uit te voeren is, dan deelt de Vlaamse Nutsregulator aan de aanvrager mee dat de termijn van zestig dagen verlengd wordt tot een termijn van negentig dagen. De verlengingsbeslissing vermeldt de reden of de redenen voor het uitstel. Bij gebrek aan beslissing binnen de voormelde termijn, wordt de toelating geacht stilzwijgend te zijn verleend.
De Vlaamse Nutsregulator hanteert hierbij de criteria zoals vermeld in artikel 1.1.3, 56°/2, en houdt ook rekening met de risico's inzake inefficiëntie, de risico's inzake veiligheid, de impact op de nettarieven, de waarborg van de rechten van afnemers, de eventuele weigering van aansluiting op het net door de betrokken netbeheerder of een gebrek aan aanbod tot aansluiting of toegang op het net tegen redelijke economische of technische voorwaarden.
De Vlaamse Nutsregulator kan de toelating opheffen zodra wordt vastgesteld dat niet meer aan de criteria van artikel 1.1.3, 56°/2, is voldaan.
Als door de aanleg van een gesloten distributienet het openbaar domein of een gemeenteweg moet worden doorkruist, zijn de procedure en de voorwaarden, vermeld in artikel 4.1.27 en artikel 4.1.28, van overeenkomstige toepassing. De procedure kan door de beheerder van het gesloten distributienet pas worden aangevat als de toelating van de Vlaamse Nutsregulator, vermeld in het eerste lid, verworven is.
```

### flemish-energy-decree-2009 p-6252877070c7aa6127bc6086 (context by lk-9b1d0536-5a8d-4fc7-a3e5-28a1c189ac9f)

```text
§3. De Vlaamse Nutsregulator kan de nadere modaliteiten vastleggen voor de melding, de toekenning en de opheffing van de toelating, onverminderd wat bepaald is in paragraaf 2, eerste lid.
```

### flemish-energy-decree-2009 p-8c63eada461a88632e0056c2 (context by lk-ae137810-3729-41b8-8ea4-fd9c99cc92df)

```text
Het beheer van een op 1 juli 2011 bestaand net voor distributie van elektriciteit of aardgas dat voldoet aan de criteria van artikel 1.1.3, 56°/2, is toegestaan als gesloten distributienet mits melding aan de Vlaamse Nutsregulator, zelfs indien dit net de grenzen van de eigen site, als bedoeld in artikel 4.6.1, overschrijdt.
```

### flemish-energy-decree-2009 p-dcdfad86575b93c9e208b628 (cited by lk-ae137810-3729-41b8-8ea4-fd9c99cc92df)

```text
Elke beheerder van een elektriciteitslijn, aardgasleiding of net voor distributie van elektriciteit of aardgas dat niet wordt uitgebaat door een door de Vlaamse Nutsregulator aangewezen distributienetbeheerder en dat geen op 1 juli 2011 bestaande directe lijn of directe leiding is, moet zich conformeren aan de bepalingen van dit decreet door, naargelang het geval :
1° het voldoen aan de bepalingen van artikelen 4.7.2 en 4.7.3, als het net een toegelaten privédistributienet betreft, als vermeld in artikel 4.7.1, § 2;
2° de overdracht van het beheer van het distributienet aan de distributienetbeheerder, als het net een niet-toegelaten privédistributienet betreft, binnen redelijke termijn zodra een achterliggende netgebruiker of een leverancier op vraag van en voor rekening van een achterliggende afnemer, zijn rechten wil uitoefenen;
3° het melden als gesloten distributienet overeenkomstig artikel 15.3.5/1 en het voldoen aan de bepalingen van artikelen 4.6.2 tot en met 4.6.9, waarbij de artikelen 4.6.3, 8° tot en met 12°, 4.6.8 en 4.6.9 slechts van toepassing zijn binnen redelijke termijn zodra een achterliggende netgebruiker of een leverancier op vraag van en voor rekening van een achterliggende afnemer zijn rechten wil uitoefenen.
```

### flemish-energy-decree-2009 p-3a4205b9c286a75fcfcc540a (context by lk-ae137810-3729-41b8-8ea4-fd9c99cc92df)

```text
Afnemers waarvan de gratis hoeveelheid elektriciteit nog niet werd toegekend voor het leveringsjaar 2015 en de afnemers waarvan de gratis hoeveelheid elektriciteit niet correct is toegekend op hun afrekeningsfactuur hebben nog steeds recht op de toekenning van de gratis hoeveelheid elektriciteit. Dit recht houdt op te bestaan indien de afnemer niet binnen een termijn van twee jaar na de afrekeningsfactuur waarop de gratis hoeveelheid elektriciteit normaal gezien moest toegekend worden, aan zijn leverancier kenbaar heeft gemaakt dat de toegekende gratis hoeveelheid elektriciteit op deze afrekeningsfactuur niet correct of niet toegekend is. In afwijking van artikel 6.1.1, tweede lid, zijn de kosten voor de levering van deze gratis elektriciteit ten laste van alle afnemers.
De Vlaamse Nutsregulator ziet toe op de correcte naleving van deze overgangsbepaling.
```

### flemish-energy-decree-2009 p-1264e0de415deb31096f9318 (context by lk-d37e5fa9-e7c3-4ad6-a91b-d528398440b8)

```text
§ 1. Met uitzondering voor het gewestelijk openbaar domein kunnen netbeheerders, daartoe gemachtigd door de Vlaamse Regering, overeenkomstig de reglementering betreffende de onteigening ten algemenen nutte, in eigen naam en voor eigen rekening onroerende goederen onteigenen die voor de rechtstreekse verwezenlijking van hun doel nodig zijn.
De onteigeningen, vermeld in het eerste lid, worden uitgevoerd conform de bepalingen van het Vlaams Onteigeningsdecreet van 24 februari 2017.
```

### flemish-energy-decree-2009 p-edcdce3b6fbc14d5990fd1b0 (cited by lk-d37e5fa9-e7c3-4ad6-a91b-d528398440b8)

```text
§ 2. In afwijking van § 1 kan de Vlaamse Regering aan de netbeheerder op het gewestelijk openbaar domein domeintoelatingen, vergunningen voor het privatief gebruik of domeinconcessies verlenen via het gelasten van de door haar of via decreet aangestelde domeinbeheerder.
```

### flemish-energy-decree-2009 p-41377e6e5d04cbb43b827612 (context by lk-d37e5fa9-e7c3-4ad6-a91b-d528398440b8)

```text
§ 1. Vanaf heffingsjaar 2018 wordt een maandelijkse heffing vastgesteld per afnamepunt gelegen in het Vlaamse Gewest:
1° op het elektriciteitsdistributienet;
2° op het plaatselijk vervoersnet van elektriciteit;
3° op een gesloten distributienet van elektriciteit;
4° op het transmissienet, met inbegrip van de netten vermeld in artikel 2, 41° en 42°, van de federale Elektriciteitswet.
```

### flemish-energy-decree-2009 p-4e0fd58a6767795de508bab4 (cited by lk-daf4c419-8081-447c-9a9c-52817be6947e)

```text
§ 1. De Vlaamse Regering bepaalt, op advies van de Vlaamse Nutsregulator :
1° de voorwaarden waaraan een kandidaat-netbeheerder moet voldoen om te kunnen worden aangewezen als netbeheerder en waaraan een netbeheerder moet blijven voldoen om aangewezen te blijven als netbeheerder inclusief het beschikken over een door de Vlaamse Nutsregulator gecontroleerd ondernemingsplan;
2° de voorwaarden en gevallen waarin kan of moet worden overgegaan tot wijziging van de aanwijzing of beëindiging van de aanwijzing van de netbeheerder;
3° de procedure die nageleefd moet worden bij de aanwijzing van een netbeheerder, evenals bij de wijziging en de beëindiging van een aanwijzing van een netbeheerder.
```

### flemish-energy-decree-2009 p-5e5fc5268100e13c40cc3148 (context by lk-daf4c419-8081-447c-9a9c-52817be6947e)

```text
§ 2. De voorwaarden, vermeld in § 1, 1°, hebben in ieder geval betrekking op :
1° de technische, organisatorische en financiële capaciteit van de (kandidaat-)netbeheerder;
2° de professionele betrouwbaarheid van de (kandidaat-)netbeheerder;
3° het exploitatie- of gebruiksrecht van de (kandidaat-)netbeheerder over het distributienet in kwestie;
4° de beheersmatige en juridische onafhankelijkheid van de (kandidaat-)elektriciteitsdistributienetbeheerder ten aanzien van de leveranciers, tussenpersonen, aanbieders van energiediensten, ESCO's, aggregatoren, dienstverleners van flexibiliteit en producenten die actief zijn in het Vlaamse Gewest, en de met deze ondernemingen verbonden en geassocieerde ondernemingen en de beheersmatige en juridische onafhankelijkheid van de (kandidaat-)aardgasdistributienetbeheerder ten aanzien van de leveranciers, tussenpersonen en aardgasinvoerders die actief zijn in het Vlaamse Gewest.
5° de capaciteit om bij de uitoefening van zijn activiteiten inzake databeheer, zoals vermeld in artikel 4.1.8/2, te voldoen aan de vereisten van de algemene verordening gegevensbescherming;
6° de capaciteit om de uniforme voorwaarden na te leven voor een continu risicobeheersingssysteem met betrekking tot de waarschijnlijkheid en ernst van de uiteenlopende risico's voor de rechten en vrijheden van natuurlijke personen.
```

### flemish-energy-decree-2009 p-72b2eb98162eedd6fa3af3ca (context by lk-e4215f9a-a030-433d-8be8-2c9c4aa3c66a)

```text
De uitoefening door de warmte- of koudenetbeheerder van het recht, vermeld in artikel 4/1.1.7, kan de eigenaar, pachter, domeinbeheerder of de houder van een zakelijk recht op het bewuste onroerend goed niet hinderen in zijn recht van omheinen, afbreken, verbouwen, herstellen of bouwen.
Als de eigenaar, pachter, domeinbeheerder of houder van een zakelijk recht een dergelijk recht als vermeld in het eerste lid, wil uitoefenen, moet de warmte- of koudenetbeheerder de ondergrondse leidingen en de bovengrondse leidingen die geplaatst zijn op de onbebouwde grond, wegnemen, verplaatsen of aanpassen als ze de uitvoering van de rechten, vermeld in het eerste lid, hinderen. De eigenaar, pachter, domeinbeheerder of de houder van een zakelijk recht op het bewuste onroerend goed bezorgt de betrokken warmte- of koudenetbeheerder dat verzoek minstens zes maanden voor de geplande start van de werken.
De kosten voor het wegnemen, verplaatsen of aanpassen zijn ten laste van de warmte- of koudenetbeheerder in kwestie.
De betrokken warmte- of koudenetbeheerder kan die kosten terugvorderen van respectievelijk de eigenaar, pachter, domeinbeheerder of van de houder van een zakelijk recht als die nog niet gestart is met de werken binnen een termijn van drie jaar na het verzoek tot wegneming, verplaatsing of aanpassing.
```

### flemish-energy-decree-2009 p-3bd50d4cd71b20e17f90d157 (cited by lk-e4215f9a-a030-433d-8be8-2c9c4aa3c66a)

```text
§ 1. Warmte- of koudenetbeheerders die daartoe gemachtigd zijn door de Vlaamse Regering, kunnen overeenkomstig de reglementering over de onteigening ten algemenen nutte in eigen naam en voor eigen rekening onroerende goederen onteigenen die voor de rechtstreekse verwezenlijking van hun doel nodig zijn, met uitzondering van het gewestelijk openbaar domein.
De onteigeningen, vermeld in het eerste lid, zullen worden gevorderd met toepassing van de gemeenrechtelijke onteigeningsprocedure of van de rechtspleging in urgente omstandigheden.
```

### flemish-energy-decree-2009 p-f9defd775221b5d354d2f9b2 (context by lk-e4215f9a-a030-433d-8be8-2c9c4aa3c66a)

```text
§ 2. In afwijking van paragraaf 1 kan de Vlaamse Regering aan de warmte- of koudenetbeheerder op het gewestelijk openbaar domein domeintoelatingen, vergunningen voor privatief gebruik of domeinconcessies verlenen via het gelasten van de door haar of bij decreet aangestelde domeinbeheerder.
```

### flemish-energy-decree-2009 p-2ec506c44a92fe106a3feb51 (context by lk-f69cbfb4-241c-4c94-b055-d292c2c26fa6)

```text
§ 1. De warmte- of koudenetbeheerder heeft het recht het openbaar domein en de gemeentewegen te gebruiken voor de aanleg en het onderhoud van leidingen boven of onder het openbaar domein, de gemeentewegen, en de bijbehorende uitrustingen als hij over een voorafgaande domeintoelating van de domeinbeheerder beschikt. Daarbij gelden de voorwaarden die de domeinbeheerder nuttig acht bij de verlening van de domeintoelating.
```

### flemish-energy-decree-2009 p-5d18ae878df0162c81bbf12a (cited by lk-f69cbfb4-241c-4c94-b055-d292c2c26fa6)

```text
§ 2. In afwijking van de procedure, vermeld in paragraaf 1, wordt, als voor de geplande werkzaamheden, vermeld in paragraaf 1, zowel een domeintoelating als een omgevingsvergunning voor stedenbouwkundige handelingen nodig is, de aanvraag van een domeintoelating samengevoegd met de aanvraag van een omgevingsvergunning voor stedenbouwkundige handelingen. Beide aanvragen worden samen ingediend bij het vergunningverlenende bestuursorgaan.
Het vergunningverlenende bestuursorgaan verzoekt binnen tien dagen na de ontvangst van de aanvraag elke domeinbeheerder van de gemeentewegen of elke domeinbeheerder op het openbaar domein van wie het geplande traject loopt of de werkzaamheden gepland zijn, om een domeintoelating als vermeld in paragraaf 1, te verlenen of af te wijzen. De domeinbeheerders op wie het verzoek betrekking heeft, brengen het vergunningverlenende bestuursorgaan op de hoogte van hun beslissing en ze houden daarbij rekening met de volgende regelingen:
1° als de vergunningsaanvraag onderworpen is aan een openbaar onderzoek als vermeld in de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009, wordt het vergunningverlenende bestuursorgaan op de hoogte gebracht van de beslissing binnen een termijn van dertig dagen, die ingaat op de dag nadat het openbaar onderzoek is afgesloten;
2° in alle andere gevallen wordt het vergunningverlenende bestuursorgaan op de hoogte gebracht van de beslissing binnen een termijn van dertig dagen, die ingaat op de dag na de ontvangst van het verzoek. Die termijn kan door de domeinbeheerder eenmalig gemotiveerd worden verlengd met vijftien dagen.
Als de domeinbeheerder binnen de termijn, vermeld in het tweede lid, geen beslissing neemt, wordt de aanvraag van de domeintoelating geacht te zijn toegestaan.
Het vergunningverlenende bestuursorgaan brengt de aanvrager op de hoogte van de beslissingen over het verlenen van de domeintoelatingen en de omgevingsvergunning voor stedenbouwkundige handelingen met een aangetekende brief of met een andere beveiligde zending als vermeld in artikel 1.1.2, 3°, van de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009.
```

### flemish-energy-decree-2009 p-dc0111287a8ad2bdcb606fa2 (context by lk-f69cbfb4-241c-4c94-b055-d292c2c26fa6)

```text
§ 3. De Vlaamse Regering kan nadere regels bepalen voor de na te leven voorwaarden, de dossiersamenstelling en de te volgen procedure.
```

