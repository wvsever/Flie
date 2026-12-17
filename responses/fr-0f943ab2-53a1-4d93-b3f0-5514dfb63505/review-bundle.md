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
  "seconds": 12.9,
  "detail": "run by the remote factory executor at 34a21bacebcc1fdc10f8ffd664a5b0d94dcbbdb8"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.1,
  "detail": "run by the remote factory executor at 34a21bacebcc1fdc10f8ffd664a5b0d94dcbbdb8"
 }
]
```

## lk-0da39f7d-3653-4ba7-959d-b8ce663aee40

- inputSha256: `e4150517a816f45a1307b23935cf4f3c2004859e24ce376cdc7f0b3f2e959dff`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-b80aa551566400ce8ca12b07 (context), flemish-energy-decree-2009/p-783d7ff74ce1d0e3fa8d37e7 (cited), flemish-energy-decree-2009/p-77a7f72d9891b16274ca3a61 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-0da39f7d-3653-4ba7-959d-b8ce663aee40","kind":"financial","title":"Transmission-connected and island cogeneration support","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-783d7ff74ce1d0e3fa8d37e7","versionId":"1507394","versionStart":"2025-01-01","quote":"§ 3.De netbeheerder die overeenkomstig de federale Elektriciteitswet ook als transmissienetbeheerder is aangewezen, kent voor kwalitatieve warmte-krachtinstallaties die aangesloten zijn op het transmissienet, of voor installaties in eilandwerking, een minimumsteun, als vermeld in paragraaf 1, toe per overgedragen warmte-krachtcertificaat dat werd toegekend met toepassing van artikel 7.1.2, § 2."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-783d7ff74ce1d0e3fa8d37e7","versionId":"1507394","versionStart":"2025-01-01","quote":"De netbeheerder die overeenkomstig de federale Elektriciteitswet ook als transmissienetbeheerder is aangewezen, kent voor kwalitatieve warmte-krachtinstallaties die aangesloten zijn op het transmissienet, of voor installaties in eilandwerking en die een startdatum hebben van voor 1 januari 2013, een minimumsteun toe van 18 euro per overgedragen warmte-krachtcertificaat dat vanaf 1 juli 2013 werd toegekend met toepassing van artikel 7.1.2, § 1."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-783d7ff74ce1d0e3fa8d37e7","versionId":"1507394","versionStart":"2025-01-01","quote":"Paragraaf 1 en 2, eerste en tweede lid, zijn van overeenkomstige toepassing."}],"actor":{"text":"Network operator also designated transmission operator","evidenceIds":["e1","e2","e3"]},"action":{"text":"Grant minimum support under paragraph 1 for eligible post-2012 certificates and stated legacy minimum support for qualifying transmission-connected or island installations.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Legacy start date before 1 January 2013; certificate awarded from 1 July 2013 under article 7.1.2 §1.","evidenceIds":["e1","e2","e3"]}],"quantities":[{"text":"Archived legacy rate EUR 18 per transferred certificate.","evidenceIds":["e1","e2","e3"]}],"limitations":["Article 7.1.7.. Verify operative version, precise referenced conditions, implementing rules and project-specific classification. Historical dates, rates and support periods do not establish current eligibility. Where a schedule is cited, use exact source rows, not this summary.","Archived wording only; independent legal review required. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-22b72f6b-d3b8-4efb-925a-1e4dc1a9908f

- inputSha256: `1d401d624869841dcc0923efc410dee89d903665fdbf6ce3f9a968cae6cea37d`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-2d5b4aea00ddc653fe87a847 (context), flemish-energy-decree-2009/p-47337c45757c48ac9abbc7c7 (cited), flemish-energy-decree-2009/p-6c8c5a2cbac75d071a30c036 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-22b72f6b-d3b8-4efb-925a-1e4dc1a9908f","kind":"financial","title":"Renewable minimum support for transmission-connected and island installations","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-47337c45757c48ac9abbc7c7","versionId":"1507393","versionStart":"2025-01-01","quote":"§ 3. De netbeheerder die overeenkomstig de federale Elektriciteitswet ook als transmissienetbeheerder is aangewezen, kent voor installaties die aangesloten zijn op het transmissienet, of op gesloten distributienetten of op gesloten industriële netten, vermeld in artikel 2, 41°, van de federale Elektriciteitswet, gekoppeld aan zijn net of voor installaties in eilandwerking, een minimumsteun, als bepaald in paragraaf 1, toe per overgedragen groenestroomcertificaat dat werd toegekend ter uitvoering van artikel 7.1.1. Voor installaties met startdatum voor 1 januari 2013 geldt deze verplichting enkel voor groenestroomcertificaten toegekend vanaf 1 juli 2013. Paragrafen 1 en 2 zijn van overeenkomstige toepassing."}],"actor":{"text":"Network operator also designated transmission operator under federal Electricity Act","evidenceIds":["e1"]},"action":{"text":"Grant paragraph 1 minimum support per transferred article 7.1.1 green certificate to eligible transmission-connected, coupled closed distribution or industrial network, or island installations.","evidenceIds":["e1"]},"conditions":[{"text":"For pre-2013 start dates, only certificates awarded from 1 July 2013.","evidenceIds":["e1"]}],"limitations":["Article 7.1.6.. Verify operative version, precise referenced conditions, implementing rules and project-specific classification. Historical dates, rates and support periods do not establish current eligibility. Where a schedule is cited, use exact source rows, not this summary.","Archived wording only; independent legal review required. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-421c4dd9-e356-4351-afcc-8560d20d658a

- inputSha256: `12ca84e0983f7fe273944524e803d07a46da42c1602274d4e60d9fa7d491a172`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-b7df389fc3ea96817d73be7e (context), flemish-energy-decree-2009/p-9de70923a406384abb067b74 (cited), flemish-energy-decree-2009/p-2721e4209e64aa930c696d92 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-421c4dd9-e356-4351-afcc-8560d20d658a","kind":"financial","title":"Solar certificate eligibility and roof insulation","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-9de70923a406384abb067b74","versionId":"1504692","versionStart":"2024-06-13","quote":"Productie-installaties voor zonne-energie die na 1 januari 2010 in dienst worden genomen en die geïnstalleerd worden op woningen of woongebouwen, waarvan het dak of de zoldervloer niet geïsoleerd is, komen niet langer in aanmerking voor het toekennen van groenestroomcertificaten die kunnen worden aanvaard in het kader van de certificatenverplichting, bedoeld in artikel 7.1.10. De Vlaamse Regering bepaalt de nadere regels met betrekking tot de isolatievoorwaarde."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-9de70923a406384abb067b74","versionId":"1504692","versionStart":"2024-06-13","quote":"Voor installaties die elektriciteit produceren op basis van zonne-energie zijn alleen de groenestroomcertificaten aanvaardbaar voor de certificatenverplichting, vermeld in artikel 7.1.10, die zijn toegekend voor elektriciteit geproduceerd tijdens de periode dat de installatie kan genieten van minimumsteun vermeld in artikel 7.1.6."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-9de70923a406384abb067b74","versionId":"1504692","versionStart":"2024-06-13","quote":"In afwijking van het derde tot en met het zesde lid, zijn wat betreft productieinstallaties met startdatum vanaf 1 januari 2013 alleen de groenestroomcertificaten en warmte-krachtcertificaten, vermeld in artikel 7.1.1, § 2 en § 3, en artikel 7.1.2, § 2 en § 3, aanvaardbaar voor de certificatenverplichting, vermeld in artikel 7.1.10 en artikel 7.1.11. Wat productie-installaties voor zonne-energie betreft, voldoen die tevens aan de voorwaarden, vermeld in het tweede lid."}],"actor":{"text":"Applicant and authority assessing green electricity certificate eligibility","evidenceIds":["e1","e2","e3"]},"action":{"text":"Exclude the specified solar installations on uninsulated residential roofs or attic floors from certificates accepted for the certificate obligation; for solar, only certificates for electricity produced during the minimum-support period are acceptable, subject to the special regime for installations starting from 2013.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Solar installation commissioned after 1 January 2010 on dwelling or residential building for the insulation rule.","evidenceIds":["e1","e2","e3"]}],"limitations":["Article 7.1.5 §4. Historical certificate regime; verify start date, referenced articles 7.1.1, 7.1.2, 7.1.6 and delegated insulation criteria. Do not equate certificates with current installation subsidies.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-b11cb4b6-6b59-43dc-adea-20e73493e039

- inputSha256: `0bcf260adc86e8a8f2dc0ef838713636bba45509ea903701418a3813bb4cc851`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-4d75801e13e1667bd954725a (context), flemish-energy-decree-2009/p-0762a7d99d7c7b4f4bcbe22c (cited), flemish-energy-decree-2009/p-d25ffe046eaa7d3c6fa1f780 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b11cb4b6-6b59-43dc-adea-20e73493e039","kind":"obligation","title":"VEKA funding-gap and banding-factor update cycle","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-0762a7d99d7c7b4f4bcbe22c","versionId":"1413929","versionStart":"2021-01-01","versionEnd":"2999-12-31","quote":"§ 1. Het VEKA berekent en actualiseert minstens jaarlijks de onrendabele toppen volgens een procedure en methode die door de Vlaamse Regering wordt vastgelegd, als vermeld in § 3. De Vlaamse Regering bepaalt in dit kader de verschillende categorieën waarvoor een onrendabele top wordt berekend en houdt daarbij minstens rekening met de gehanteerde technologievorm, de vermogensklasse en de gebruikte brandstof."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-0762a7d99d7c7b4f4bcbe22c","versionId":"1413929","versionStart":"2021-01-01","versionEnd":"2999-12-31","quote":"De onrendabele toppen worden berekend voor representatieve projectcategorieën. De Vlaamse Regering legt deze representatieve projectcategorieën vast. De Vlaamse Regering kan ook niet-representatieve projectcategorieën vastleggen waarvoor per project een specifieke onrendabele top wordt bepaald."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-0762a7d99d7c7b4f4bcbe22c","versionId":"1413929","versionStart":"2021-01-01","versionEnd":"2999-12-31","quote":"De onrendabele toppen worden berekend voor nieuwe projecten die certificaten kunnen ontvangen op grond van artikel 7.1.1, § 2, of artikel 7.1.2, § 2, volgens een methodiek die de Vlaamse Regering vastlegt, als vermeld in § 4."},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-0762a7d99d7c7b4f4bcbe22c","versionId":"1413929","versionStart":"2021-01-01","versionEnd":"2999-12-31","quote":"De onrendabele toppen worden ook berekend voor lopende projecten voor de periode dat ze certificaten kunnen ontvangen op grond van artikel 7.1.1, § 1, vierde en vijfde lid, en § 2 of § 3 of artikel 7.1.2, § 2 of § 3, volgens een methodiek die de Vlaamse Regering vastlegt, als vermeld in § 4."},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-0762a7d99d7c7b4f4bcbe22c","versionId":"1413929","versionStart":"2021-01-01","versionEnd":"2999-12-31","quote":"Op basis van de onrendabele toppen berekent het VEKA telkens ook de overeenstemmende bandingfactoren."},{"id":"e6","sourceId":"flemish-energy-decree-2009","passageId":"p-0762a7d99d7c7b4f4bcbe22c","versionId":"1413929","versionStart":"2021-01-01","versionEnd":"2999-12-31","quote":"De bandingfactoren die van toepassing zijn worden zowel voor nieuwe als voor lopende projecten aangepast als de geactualiseerde bandingfactor meer dan 2 % afwijkt van de bandingfactor die van toepassing is."},{"id":"e7","sourceId":"flemish-energy-decree-2009","passageId":"p-0762a7d99d7c7b4f4bcbe22c","versionId":"1413929","versionStart":"2021-01-01","versionEnd":"2999-12-31","quote":"De geactualiseerde bandingsfactoren voor lopende projecten en voor nieuwe projecten met een startdatum vanaf 1 augustus tot en met 31 december van het lopende kalenderjaar zijn één maand na de actualisering van toepassing."},{"id":"e8","sourceId":"flemish-energy-decree-2009","passageId":"p-0762a7d99d7c7b4f4bcbe22c","versionId":"1413929","versionStart":"2021-01-01","versionEnd":"2999-12-31","quote":"Het VEKA deelt minstens een keer per jaar en dit in elk geval voor 30 juni het rapport met de berekening van de onrendabele toppen en overeenstemmende bandingfactoren voor de representatieve en niet-representatieve projectcategorieën, bedoeld in het tweede lid mee aan de Vlaamse Regering en aan de minister."},{"id":"e9","sourceId":"flemish-energy-decree-2009","passageId":"p-0762a7d99d7c7b4f4bcbe22c","versionId":"1413929","versionStart":"2021-01-01","versionEnd":"2999-12-31","quote":"De Vlaamse Regering legt de procedure vast voor aanpassing van de nieuwe banding factoren op basis van het rapport, meegedeeld aan de Vlaamse Regering en de minister."},{"id":"e10","sourceId":"flemish-energy-decree-2009","passageId":"p-0762a7d99d7c7b4f4bcbe22c","versionId":"1413929","versionStart":"2021-01-01","versionEnd":"2999-12-31","quote":"Voor relevante technologieën en projecten die buiten de vastgestelde representatieve projectcategorieën vallen, legt het VEKA ook een voorstel voor op basis van een berekening van de onrendabele top en de bandingfactor. Daarbij legt het VEKA op basis van het verwachte aantal toe te kennen certificaten een analyse voor van de verwachte impact op de certificatenmarkt en de certificatenverplichting."}],"actor":{"text":"VEKA and Flemish Government","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10"]},"action":{"text":"Calculate and update funding gaps and corresponding banding factors for defined project categories; adjust applicable factors when deviation exceeds statutory threshold; report calculations to Government and minister and assess relevant nonrepresentative project impacts.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10"]},"conditions":[{"text":"New and ongoing eligible certificate projects under specified articles.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10"]}],"timing":[{"text":"At least annually; report before 30 June; updated factors for ongoing projects and new projects with start dates 1 August through 31 December apply one month after update.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10"]}],"quantities":[{"text":"Adjustment when deviation exceeds 2%.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10"]}],"limitations":["Article 7.1.4/1 §1. Verify current representative categories, update rules and actual factors.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-be7dc6d8-cabf-4eb6-8ca6-74a69a21df6e

- inputSha256: `d34b2e6fd329408578599ae0f623fae8d2638f5035284eec85872170f6c1e147`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-03db8e089df0b72a85c6dd32 (context), flemish-energy-decree-2009/p-a81f547cec85b2756faee42a (cited), flemish-energy-decree-2009/p-c96cd18ad70f2245bfbbbdc9 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-be7dc6d8-cabf-4eb6-8ca6-74a69a21df6e","kind":"financial","title":"VEKA fine for inaccurate certificate eligibility information","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-a81f547cec85b2756faee42a","versionId":"1462769","versionStart":"2023-01-08","quote":"§2. Wanneer het VEKA vaststelt dat de eigenaar van een productie-installatie of de natuurlijke persoon of rechtspersoon die daartoe door hem werd aangewezen in toepassing van artikel 7.1.1., artikel 7.1.2, 7.1.3 en 7.1/1.1 informatie heeft overgemaakt die door het VEKA werd opgevraagd en die volgens de op dat moment gekende feiten niet consistent of niet in overeenstemming is met de realiteit, en die een correcte toepassing van deze bepalingen van dit decreet in de weg staat, dan kan het VEKA die eigenaar, of de natuurlijke persoon of rechtspersoon die daartoe door hem werd aangewezen, een administratieve geldboete opleggen die minimaal 100 % en maximaal 130 % bedraagt van de onterecht ontvangen steun. De onterecht ontvangen steun wordt berekend als het aantal onterecht toegekende certificaten vermenigvuldigd met de bandingdeler."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-a81f547cec85b2756faee42a","versionId":"1462769","versionStart":"2023-01-08","quote":"Indien voor de productie-installatie waarvoor de inconsistente of foutieve gegevens, vermeld in het eerste lid, aan het VEKA werden verstrekt door het VEKA reeds een bandingfactor werd berekend, dan komt deze bandingfactor te vervallen. In voorkomend geval wordt opnieuw een bandingfactor berekend."}],"actor":{"text":"VEKA and production installation owner or designated person","evidenceIds":["e1","e2"]},"action":{"text":"VEKA may impose administrative fine where requested inconsistent or unrealistic information prevents correct application of specified certificate provisions; existing banding factor lapses and is recalculated where appropriate.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Conditions in article 13.4.2/1 §2; referenced articles 7.1.1, 7.1.2, 7.1.3 and 7.1/1.1.","evidenceIds":["e1","e2"]}],"quantities":[{"text":"Fine 100% to 130% of wrongly received support; support calculated as wrongly awarded certificate count multiplied by banding divisor.","evidenceIds":["e1","e2"]}],"limitations":["Article 13.4.2/1 §2. Verify applicability and procedure.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-energy-decree-2009 p-b80aa551566400ce8ca12b07 (context by lk-0da39f7d-3653-4ba7-959d-b8ce663aee40)

```text
§ 2. De netbeheerders brengen minstens één keer per jaar warmte-krachtcertificaten die aan hen werden overgedragen op de markt om de kosten die verbonden zijn aan de verplichting, vermeld in paragraaf 1, te recupereren. De Vlaamse Nutsregulator zorgt voor de transparantie en de regulariteit van de verkoop van die warmtekrachtcertificaten door de netbeheerders. De Vlaamse Regering kan nadere regels bepalen betreffende de manier waarop, de voorwaarden waaronder en het tijdsbestek waarbinnen de netbeheerder de certificaten terug op de markt brengt.
De lijsten van de overgedragen warmte-krachtcertificaten en van de warmte-krachtcertificaten die door de netbeheerders op de markt werden gebracht, worden maandelijks door de netbeheerders aan de Vlaamse Nutsregulator meegedeeld.
Vanaf het jaar 2010 verrekenen de netbeheerders, met uitzondering van de netbeheerder die overeenkomstig de federale Elektriciteitswet ook als transmissienetbeheerder is aangeduid, jaarlijks in het jaar n onderling de meerkosten van de verplichting, vermeld in paragraaf 1, in verhouding tot de hoeveelheden verdeelde elektriciteit in het jaar n-1. De te verdelen kosten worden per netbeheerder beperkt tot een percentage van het distributiebudget, dat overeenstemt met het aandeel dat de kosten van de verplichting voor alle betrokken netbeheerders samen vertegenwoordigt in het totale distributiebudget, plus 5 %.
Vanaf het jaar 2015 verrekenen de netbeheerders, met uitzondering van de netbeheerder die overeenkomstig de federale Elektriciteitswet ook als transmissienetbeheerder is aangeduid, jaarlijks in het jaar n onderling de kosten van de verplichting, vermeld in paragraaf 1, in verhouding tot de hoeveelheden verdeelde elektriciteit in het jaar n-1.
```

### flemish-energy-decree-2009 p-783d7ff74ce1d0e3fa8d37e7 (cited by lk-0da39f7d-3653-4ba7-959d-b8ce663aee40)

```text
§ 3.De netbeheerder die overeenkomstig de federale Elektriciteitswet ook als transmissienetbeheerder is aangewezen, kent voor kwalitatieve warmte-krachtinstallaties die aangesloten zijn op het transmissienet, of voor installaties in eilandwerking, een minimumsteun, als vermeld in paragraaf 1, toe per overgedragen warmte-krachtcertificaat dat werd toegekend met toepassing van artikel 7.1.2, § 2.
De netbeheerder die overeenkomstig de federale Elektriciteitswet ook als transmissienetbeheerder is aangewezen, kent voor kwalitatieve warmte-krachtinstallaties die aangesloten zijn op het transmissienet, of voor installaties in eilandwerking en die een startdatum hebben van voor 1 januari 2013, een minimumsteun toe van 18 euro per overgedragen warmte-krachtcertificaat dat vanaf 1 juli 2013 werd toegekend met toepassing van artikel 7.1.2, § 1.
Paragraaf 1 en 2, eerste en tweede lid, zijn van overeenkomstige toepassing.
```

### flemish-energy-decree-2009 p-77a7f72d9891b16274ca3a61 (context by lk-0da39f7d-3653-4ba7-959d-b8ce663aee40)

```text
§ 4. Als de steun, vermeld in paragraaf 1 en 3, door een beslissing van de Vlaamse overheid niet langer wordt toegekend, vergoedt het Vlaamse Gewest de geleden schade voor bestaande installaties.
```

### flemish-energy-decree-2009 p-2d5b4aea00ddc653fe87a847 (context by lk-22b72f6b-d3b8-4efb-925a-1e4dc1a9908f)

```text
§ 2. De netbeheerders brengen minstens één keer per jaar certificaten die aan hen werden overgedragen op de markt om de kosten die verbonden zijn aan de verplichting, vermeld in paragraaf 1, te recupereren. De Vlaamse Nutsregulator zorgt voor de transparantie en de regulariteit van de verkoop van die certificaten door de netbeheerders. De Vlaamse Regering kan nadere regels bepalen betreffende de manier waarop, de voorwaarden waaronder en het tijdsbestek waarbinnen de netbeheerder de certificaten terug op de markt brengt.
De lijsten van de overgedragen certificaten en van de certificaten die door de netbeheerders op de markt werden gebracht, worden maandelijks door de netbeheerders aan de Vlaamse Nutsregulator meegedeeld.
Vanaf het jaar 2010 verrekenen de netbeheerders, met uitzondering van de netbeheerder die overeenkomstig de federale Elektriciteitswet ook als transmissienetbeheerder is aangeduid, jaarlijks in het jaar n onderling de kost van de verplichting, vermeld in paragraaf 1, in verhouding tot de hoeveelheden verdeelde elektriciteit in het jaar n-1. De te verdelen kosten worden per netbeheerder beperkt tot een percentage van het distributiebudget, dat overeenstemt met het aandeel dat de kosten van de verplichting voor alle betrokken netbeheerders samen vertegenwoordigt in het totale distributiebudget, plus 5 %.
Vanaf het jaar 2015 verrekenen de netbeheerders, met uitzondering van de netbeheerder die overeenkomstig de federale Elektriciteitswet ook als transmissienetbeheerder is aangeduid, jaarlijks in het jaar n onderling de kosten van de verplichting, vermeld in paragraaf 1, in verhouding tot de hoeveelheden verdeelde elektriciteit in het jaar n-1.
```

### flemish-energy-decree-2009 p-47337c45757c48ac9abbc7c7 (cited by lk-22b72f6b-d3b8-4efb-925a-1e4dc1a9908f)

```text
§ 3. De netbeheerder die overeenkomstig de federale Elektriciteitswet ook als transmissienetbeheerder is aangewezen, kent voor installaties die aangesloten zijn op het transmissienet, of op gesloten distributienetten of op gesloten industriële netten, vermeld in artikel 2, 41°, van de federale Elektriciteitswet, gekoppeld aan zijn net of voor installaties in eilandwerking, een minimumsteun, als bepaald in paragraaf 1, toe per overgedragen groenestroomcertificaat dat werd toegekend ter uitvoering van artikel 7.1.1. Voor installaties met startdatum voor 1 januari 2013 geldt deze verplichting enkel voor groenestroomcertificaten toegekend vanaf 1 juli 2013. Paragrafen 1 en 2 zijn van overeenkomstige toepassing.
```

### flemish-energy-decree-2009 p-6c8c5a2cbac75d071a30c036 (context by lk-22b72f6b-d3b8-4efb-925a-1e4dc1a9908f)

```text
§ 4. Als de steun, vermeld in paragraaf 1 en 3, door een beslissing van de Vlaamse overheid niet langer wordt toegekend, vergoedt het Vlaamse Gewest de geleden schade voor bestaande installaties.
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

### flemish-energy-decree-2009 p-4d75801e13e1667bd954725a (context by lk-b11cb4b6-6b59-43dc-adea-20e73493e039)

```text
§ 3. De retributie is hoofdelijk verschuldigd door de verslaggever of de energiedeskundige. De retributie moet binnen de door de Vlaamse Regering bepaalde termijn worden betaald aan de door de Vlaamse Regering aangewezen ontvangers.
```

### flemish-energy-decree-2009 p-0762a7d99d7c7b4f4bcbe22c (cited by lk-b11cb4b6-6b59-43dc-adea-20e73493e039)

```text
§ 1. Het VEKA berekent en actualiseert minstens jaarlijks de onrendabele toppen volgens een procedure en methode die door de Vlaamse Regering wordt vastgelegd, als vermeld in § 3. De Vlaamse Regering bepaalt in dit kader de verschillende categorieën waarvoor een onrendabele top wordt berekend en houdt daarbij minstens rekening met de gehanteerde technologievorm, de vermogensklasse en de gebruikte brandstof.
De onrendabele toppen worden berekend voor representatieve projectcategorieën. De Vlaamse Regering legt deze representatieve projectcategorieën vast. De Vlaamse Regering kan ook niet-representatieve projectcategorieën vastleggen waarvoor per project een specifieke onrendabele top wordt bepaald.
De onrendabele toppen worden berekend voor nieuwe projecten die certificaten kunnen ontvangen op grond van artikel 7.1.1, § 2, of artikel 7.1.2, § 2, volgens een methodiek die de Vlaamse Regering vastlegt, als vermeld in § 4.
De onrendabele toppen worden ook berekend voor lopende projecten voor de periode dat ze certificaten kunnen ontvangen op grond van artikel 7.1.1, § 1, vierde en vijfde lid, en § 2 of § 3 of artikel 7.1.2, § 2 of § 3, volgens een methodiek die de Vlaamse Regering vastlegt, als vermeld in § 4.
Op basis van de onrendabele toppen berekent het VEKA telkens ook de overeenstemmende bandingfactoren.
De bandingfactoren die van toepassing zijn worden zowel voor nieuwe als voor lopende projecten aangepast als de geactualiseerde bandingfactor meer dan 2 % afwijkt van de bandingfactor die van toepassing is.
De geactualiseerde bandingsfactoren voor lopende projecten en voor nieuwe projecten met een startdatum vanaf 1 augustus tot en met 31 december van het lopende kalenderjaar zijn één maand na de actualisering van toepassing.
Het VEKA deelt minstens een keer per jaar en dit in elk geval voor 30 juni het rapport met de berekening van de onrendabele toppen en overeenstemmende bandingfactoren voor de representatieve en niet-representatieve projectcategorieën, bedoeld in het tweede lid mee aan de Vlaamse Regering en aan de minister.
De Vlaamse Regering legt de procedure vast voor aanpassing van de nieuwe banding factoren op basis van het rapport, meegedeeld aan de Vlaamse Regering en de minister.
Voor relevante technologieën en projecten die buiten de vastgestelde representatieve projectcategorieën vallen, legt het VEKA ook een voorstel voor op basis van een berekening van de onrendabele top en de bandingfactor. Daarbij legt het VEKA op basis van het verwachte aantal toe te kennen certificaten een analyse voor van de verwachte impact op de certificatenmarkt en de certificatenverplichting.
```

### flemish-energy-decree-2009 p-d25ffe046eaa7d3c6fa1f780 (context by lk-b11cb4b6-6b59-43dc-adea-20e73493e039)

```text
§ 2. ...
```

### flemish-energy-decree-2009 p-03db8e089df0b72a85c6dd32 (context by lk-be7dc6d8-cabf-4eb6-8ca6-74a69a21df6e)

```text
§1. Wanneer het VEKA vaststelt dat de eigenaar van een productie-installatie of de natuurlijke persoon of rechtspersoon die daartoe door hem werd aangewezen in toepassing van artikel 1.1.3, 113° /2 van dit decreet informatie heeft overgemaakt die door het VEKA werd opgevraagd en die volgens de op dat moment gekende feiten niet consistent of niet in overeenstemming is met de realiteit, en die een correcte bepaling van de startdatum in de weg staat, dan kan het VEKA die eigenaar, of de natuurlijke persoon of rechtspersoon die daartoe door hem werd aangewezen, een administratieve geldboete opleggen die minimaal 100 % en maximaal 130 % bedraagt van de onterecht ontvangen steun. De onterecht ontvangen steun wordt berekend als het aantal onterecht toegekende certificaten vermenigvuldigd met de bandingdeler.
Indien voor de productie-installatie waarvoor de inconsistente of foutieve gegevens, vermeld in het eerste lid, aan het VEKA werden verstrekt door het VEKA reeds een bandingfactor werd berekend, dan komt deze bandingfactor te vervallen. In voorkomend geval wordt opnieuw een bandingfactor berekend.
```

### flemish-energy-decree-2009 p-a81f547cec85b2756faee42a (cited by lk-be7dc6d8-cabf-4eb6-8ca6-74a69a21df6e)

```text
§2. Wanneer het VEKA vaststelt dat de eigenaar van een productie-installatie of de natuurlijke persoon of rechtspersoon die daartoe door hem werd aangewezen in toepassing van artikel 7.1.1., artikel 7.1.2, 7.1.3 en 7.1/1.1 informatie heeft overgemaakt die door het VEKA werd opgevraagd en die volgens de op dat moment gekende feiten niet consistent of niet in overeenstemming is met de realiteit, en die een correcte toepassing van deze bepalingen van dit decreet in de weg staat, dan kan het VEKA die eigenaar, of de natuurlijke persoon of rechtspersoon die daartoe door hem werd aangewezen, een administratieve geldboete opleggen die minimaal 100 % en maximaal 130 % bedraagt van de onterecht ontvangen steun. De onterecht ontvangen steun wordt berekend als het aantal onterecht toegekende certificaten vermenigvuldigd met de bandingdeler.
Indien voor de productie-installatie waarvoor de inconsistente of foutieve gegevens, vermeld in het eerste lid, aan het VEKA werden verstrekt door het VEKA reeds een bandingfactor werd berekend, dan komt deze bandingfactor te vervallen. In voorkomend geval wordt opnieuw een bandingfactor berekend.
```

### flemish-energy-decree-2009 p-c96cd18ad70f2245bfbbbdc9 (context by lk-be7dc6d8-cabf-4eb6-8ca6-74a69a21df6e)

```text
§3. Wanneer het VEKA vaststelt dat de eigenaar van een productie-installatie of de natuurlijke persoon of rechtspersoon die daartoe door hem werd aangewezen informatie heeft overgemaakt die door het VEKA werd opgevraagd en die volgens de op dat moment gekende feiten, niet consistent of niet in overeenstemming met de realiteit is, en die een correcte berekening van een projectspecifieke bandingfactor zoals bedoeld in artikel 7.1.4/1., § 1, tweede lid, in de weg staat, dan kan het VEKA die eigenaar, of de natuurlijke persoon of rechtspersoon die daartoe door hem werd aangewezen, een administratieve geldboete opleggen die minimaal 100 % en maximaal 130 % bedraagt van de onterecht ontvangen steun. De onterecht ontvangen steun wordt berekend als het aantal onterecht toegekende certificaten vermenigvuldigd met de bandingdeler.
Indien voor de productie-installatie waarvoor de inconsistente of foutieve gegevens, vermeld in het eerste lid, aan het VEKA werden verstrekt door het VEKA reeds een bandingfactor werd berekend, dan komt deze bandingfactor te vervallen. In voorkomend geval wordt opnieuw een bandingfactor berekend.
```

