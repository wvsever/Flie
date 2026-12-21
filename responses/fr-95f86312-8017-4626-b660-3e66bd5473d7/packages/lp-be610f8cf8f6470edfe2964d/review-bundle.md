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
  "seconds": 10.3,
  "detail": "run by the remote factory executor at 647d06f8abf2a82effbb0cd56002d45d0dbb03a8"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.3,
  "detail": "run by the remote factory executor at 647d06f8abf2a82effbb0cd56002d45d0dbb03a8"
 }
]
```

## lk-51db0f17-2309-465c-884e-bc68af2c4c67

- inputSha256: `755911aca9166ea30268d6eb9a3f65f1ead031d5116ef33ad5cc637affc4cce6`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-6013fb08782c53bab94bd319 (context), flemish-energy-decree-2009/p-3438f2c8ae1829df234f740a (cited), flemish-energy-decree-2009/p-61e16781b0dd0f7eda93262e (context)

```json
{"schemaVersion":"1.1.0","id":"lk-51db0f17-2309-465c-884e-bc68af2c4c67","kind":"deadline","title":"Direct line crossing own-site boundary: regulator decision period","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-3438f2c8ae1829df234f740a","versionId":"1507375","versionStart":"2025-01-01","quote":"De Vlaamse Nutsregulator beslist over de toelating binnen een termijn van zestig dagen nadat hij een aanvraag heeft ontvangen."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-3438f2c8ae1829df234f740a","versionId":"1507375","versionStart":"2025-01-01","quote":"Deze adviestermijn bedraagt vijftien dagen."}],"actor":{"text":"Flemish Utilities Regulator and consulted network operator","evidenceIds":["e1","e2"]},"action":{"text":"Decide on the cross-boundary direct line or pipe authorisation and obtain network operator advice.","evidenceIds":["e1","e2"]},"timing":[{"text":"Decision period 60 days after receipt of application; advisory period 15 days.","evidenceIds":["e1","e2"]}],"limitations":["Article 4.5.1 §2: other procedural provisions, possible interruption and relevant application facts need checking.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-5495a8b9-7ef7-4558-99d8-a83b882f7860

- inputSha256: `00ba29152d9feb6c72320dd59c8d19e47be468d9e7b7f46967119b8dcebe6b1d`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-5c1deba462bec5b43d6047f2 (context), flemish-energy-decree-2009/p-9635a8fa0ba191f566d7932c (cited), flemish-energy-decree-2009/p-497edb20c37c846feb0fc88a (context)

```json
{"schemaVersion":"1.1.0","id":"lk-5495a8b9-7ef7-4558-99d8-a83b882f7860","kind":"reference","title":"Regulator power to amend tariff methodology during regulatory period","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-9635a8fa0ba191f566d7932c","versionId":"1540841","versionStart":"2026-03-21","quote":"§ 5. De Vlaamse Nutsregulator heeft de mogelijkheid om de tariefmethodologie gedurende de reguleringsperiode op elk moment en in afwijking van de termijnen, vermeld in paragraaf 1 en 2, op eigen initiatief te wijzigen."}],"actor":{"text":"Flemish Utilities Regulator","evidenceIds":["e1"]},"action":{"text":"May amend tariff methodology on own initiative at any time during regulatory period in derogation from referenced paragraph 1 and 2 deadlines.","evidenceIds":["e1"]},"limitations":["Article 4.1.31. assigned blocks 10–10. Verify cross-referenced provisions, actual implementing rules, operative version and actor classification. Historical dates and monetary amounts are not verified current entitlements or sanctions. Delegated authority is not automatic permission.","Archived wording only; independent legal review required. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-56143df6-ea03-4c15-8497-a063fcaeabde

- inputSha256: `6e682d232649d8a24572e212a0cc5e9eedf0a720d123f15baf5774cb85b6a92d`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-dc0111287a8ad2bdcb606fa2 (context), flemish-energy-decree-2009/p-ac7b6205303a0c239b869569 (cited), flemish-energy-decree-2009/p-825cb6ff052f0bb67672f56b (context)

```json
{"schemaVersion":"1.1.0","id":"lk-56143df6-ea03-4c15-8497-a063fcaeabde","kind":"financial","title":"Legacy non-solar certificate support extension","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-ac7b6205303a0c239b869569","versionId":"1490020","versionStart":"2023-12-17","quote":"Een productie-installatie met startdatum voor 1 januari 2013 krijgt enkel groenestroomcertificaten gedurende de periode van tien jaar. Indien de installatie in aanmerking komt voor de minimumsteun, vermeld in artikel 7.1.6, en die periode langer is dan tien jaar, krijgt de installatie groenestroomcertificaten gedurende de periode dat de installatie in aanmerking komt voor de minimumsteun."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-ac7b6205303a0c239b869569","versionId":"1490020","versionStart":"2023-12-17","quote":"In afwijking van het tweede lid kan de eigenaar van een productie-installatie of de natuurlijke persoon of rechtspersoon die daartoe door hem werd aangewezen, aan het VEKA een verlenging van de steunperiode, vermeld in het tweede lid, aanvragen uiterlijk zes maanden na het verstrijken van de periode, vermeld in het tweede lid voor de periode die nodig is om het aantal groenestroomcertificaten te ontvangen dat overeenkomt met het aantal groenestroomcertificaten, toe te kennen volgens het aantal vollasturen dat voor de betreffende projectcategorie en overeenstemmend met het initieel geïnstalleerde nominaal vermogen uit hernieuwbare energiebronnen werd gehanteerd, voor zover:"},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-ac7b6205303a0c239b869569","versionId":"1490020","versionStart":"2023-12-17","quote":"1° de installatie werd geïnstalleerd en uitgebaat volgens de regels van de kunst;"},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-ac7b6205303a0c239b869569","versionId":"1490020","versionStart":"2023-12-17","quote":"2° de opwekking van groene stroom niet gebeurt op basis van zonne-energie;"},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-ac7b6205303a0c239b869569","versionId":"1490020","versionStart":"2023-12-17","quote":"3° het aantal al ontvangen groenestroomcertificaten minstens 5 % ligt onder het aantal groenestroomcertificaten dat overeenkomt met het aantal vollasturen dat voor de betreffende projectcategorie en overeenstemmend met het initieel geïnstalleerde nominaal vermogen uit hernieuwbare energiebronnen werd gehanteerd."},{"id":"e6","sourceId":"flemish-energy-decree-2009","passageId":"p-ac7b6205303a0c239b869569","versionId":"1490020","versionStart":"2023-12-17","quote":"Het VEKA oordeelt of een aanvraag, vermeld in het derde, vierde of vijfde lid, van de eigenaar van een productie-installatie of de natuurlijke persoon of rechtspersoon die daartoe door hem werd aangewezen gegrond is. De eigenaar van een productie-installatie of de natuurlijke persoon of rechtspersoon die daartoe door hem werd aangewezen levert daarvoor de vereiste bewijsstukken aan het VEKA. De eigenaar van een productie-installatie of de natuurlijke persoon of rechtspersoon die daartoe door hem werd aangewezen stelt op eenvoudig verzoek alle benodigde aanvullende informatie aan het VEKA ter beschikking. Wanneer de eigenaar van een productie-installatie of de natuurlijke persoon of rechtspersoon die daartoe door hem werd aangewezen een aanvraag tot verlenging, als vermeld in het vierde lid, indient zonder dat eerder een aanvraag tot verlenging, vermeld in het derde lid, werd ingediend, dan verliest deze installatie alle rechten tot verlenging van de steunperiode die ze kan verkrijgen op grond van het derde lid."}],"actor":{"text":"Owner or designated person and VEKA","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"action":{"text":"Apply for extension of legacy support period to receive certificates corresponding to reference full-load hours and initially installed nominal renewable capacity; provide required proof and additional information on request; VEKA assesses grounds.","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"conditions":[{"text":"Installed and operated according to rules of good practice; non-solar production; received certificates at least 5% below reference full-load-hour quantity.","evidenceIds":["e1","e2","e3","e4","e5","e6"]}],"exceptions":[{"text":"Applying for fourth-paragraph extension without first applying under third paragraph forfeits third-paragraph extension rights.","evidenceIds":["e1","e2","e3","e4","e5","e6"]}],"timing":[{"text":"Apply no later than six months after original support period expires.","evidenceIds":["e1","e2","e3","e4","e5","e6"]}],"quantities":[{"text":"Shortfall at least 5%.","evidenceIds":["e1","e2","e3","e4","e5","e6"]}],"limitations":["Article 7.1.1.. Verify operative version, precise referenced conditions, implementing rules and project-specific classification. Historical dates, rates and support periods do not establish current eligibility. Where a schedule is cited, use exact source rows, not this summary.","Archived wording only; independent legal review required. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-58d38ec8-dd4f-4f4d-9888-b791b7134ad6

- inputSha256: `92efd2af1b7e0e89a0be8d59904fe9021d9f6dea5abd57639e5ed85fe8d6c6ce`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-1a262cc0187d1d6909e27ed9 (context), flemish-energy-decree-2009/p-4b635ddde11d70c6673968c4 (cited), flemish-energy-decree-2009/p-f50126bd0cf867a5c1ac8b6c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-58d38ec8-dd4f-4f4d-9888-b791b7134ad6","kind":"reference","title":"EPB inaccurate reporting fine components and non-cumulation","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-4b635ddde11d70c6673968c4","versionId":"1540876","versionStart":"2026-03-21","quote":"20° 50 euro per afwijking van 1 m op de lengte van de circulatieleiding, met een maximum van 500 euro, bepaald op de wijze, vermeld in punt 2.9 van de bijlage bij dit decreet;"},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-4b635ddde11d70c6673968c4","versionId":"1540876","versionStart":"2026-03-21","quote":"21° 10 euro per afwijking van 1 m2 voor elke eis voor technische installaties die niet gerapporteerd is, met een maximum van 1000 euro per eis voor technische installaties, bepaald op de wijze, vermeld in punt 2.10 van de bijlage bij dit decreet;"},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-4b635ddde11d70c6673968c4","versionId":"1540876","versionStart":"2026-03-21","quote":"22° 50 euro per afwijking van 1 m voor een circulatieleiding of combilus die niet gerapporteerd is, met een maximum van 1000 euro, bepaald op de wijze, vermeld in punt 2.11 van de bijlage bij dit decreet;"},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-4b635ddde11d70c6673968c4","versionId":"1540876","versionStart":"2026-03-21","quote":"23° 1,5 euro per afwijking van 1 kWh op vlak van het S-peil, bepaald conform punt 2.12 van de bijlage bij dit decreet;"},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-4b635ddde11d70c6673968c4","versionId":"1540876","versionStart":"2026-03-21","quote":"24° 150 euro per niet-gerapporteerde ruimte waarvoor ventilatie-eisen gelden;"},{"id":"e6","sourceId":"flemish-energy-decree-2009","passageId":"p-4b635ddde11d70c6673968c4","versionId":"1540876","versionStart":"2026-03-21","quote":"25° 100 euro per afwijking van 1 m2 op het installatierendement van opwekkers voor centrale verwarming, bepaald op de wijze, vermeld in punt 2.7.11 van de bijlage bij dit decreet, en afgetopt op 25 euro per m2 brutovloeroppervlakte."},{"id":"e7","sourceId":"flemish-energy-decree-2009","passageId":"p-4b635ddde11d70c6673968c4","versionId":"1540876","versionStart":"2026-03-21","quote":"Een in de EPB-aangifte vergeten schildeel kan geen aanleiding geven tot verdere beboeting krachtens het eerste lid, 1°, 2°, 3°, 5° en 21°."},{"id":"e8","sourceId":"flemish-energy-decree-2009","passageId":"p-4b635ddde11d70c6673968c4","versionId":"1540876","versionStart":"2026-03-21","quote":"Een in de EPB-aangifte foutief opgegeven waarde met betrekking tot de thermische isolatie van de constructie-elementen kan geen aanleiding geven tot verdere beboeting krachtens het eerste lid, 1°, op grond van afwijkingen op het vlak van het K-peil, of krachtens het eerste lid, 2°, 3°, 5° en 21°."},{"id":"e9","sourceId":"flemish-energy-decree-2009","passageId":"p-4b635ddde11d70c6673968c4","versionId":"1540876","versionStart":"2026-03-21","quote":"Een in de EPB-aangifte foutief opgegeven waarde met betrekking tot de ventilatievoorzieningen kan geen aanleiding geven tot verdere beboeting krachtens het eerste lid, 1°, 2°, 3° en 5°."},{"id":"e10","sourceId":"flemish-energy-decree-2009","passageId":"p-4b635ddde11d70c6673968c4","versionId":"1540876","versionStart":"2026-03-21","quote":"Een in de EPB-aangifte foutief opgegeven waarde met betrekking tot het K-peil kan geen aanleiding geven tot verdere beboeting krachtens het eerste lid, 2°, 3° en 5°."},{"id":"e11","sourceId":"flemish-energy-decree-2009","passageId":"p-4b635ddde11d70c6673968c4","versionId":"1540876","versionStart":"2026-03-21","quote":"Een in de EPB-aangifte foutief opgegeven brutovloeroppervlakte kan geen aanleiding geven tot verdere beboeting krachtens het eerste lid, 5°."},{"id":"e12","sourceId":"flemish-energy-decree-2009","passageId":"p-4b635ddde11d70c6673968c4","versionId":"1540876","versionStart":"2026-03-21","quote":"Een in de EPB-aangifte foutief opgegeven waarde met betrekking tot de netto-energiebehoefte voor verwarming kan geen aanleiding geven tot verdere beboeting krachtens het eerste lid, 2° en 3°."},{"id":"e13","sourceId":"flemish-energy-decree-2009","passageId":"p-4b635ddde11d70c6673968c4","versionId":"1540876","versionStart":"2026-03-21","quote":"Een in de EPB-aangifte foutief opgegeven waarde met betrekking tot het E-peil kan geen aanleiding geven tot verdere beboeting krachtens het eerste lid, 3°."},{"id":"e14","sourceId":"flemish-energy-decree-2009","passageId":"p-4b635ddde11d70c6673968c4","versionId":"1540876","versionStart":"2026-03-21","quote":"Een in de EPB-aangifte foutief opgegeven waarde met betrekking tot het S-peil kan geen aanleiding geven tot verdere beboeting krachtens het eerste lid, 2° en 3°."},{"id":"e15","sourceId":"flemish-energy-decree-2009","passageId":"p-4b635ddde11d70c6673968c4","versionId":"1540876","versionStart":"2026-03-21","quote":"De maximale boete bedraagt 10 euro per m® beschermd volume dat nieuw gebouwd wordt, gerenoveerd wordt of een functiewijziging ondergaat en bedraagt niet meer dan 20.000 euro."},{"id":"e16","sourceId":"flemish-energy-decree-2009","passageId":"p-4b635ddde11d70c6673968c4","versionId":"1540876","versionStart":"2026-03-21","quote":"Het VEKA vestigt de administratieve geldboete pas als de totale administratieve geldboete die opgelegd wordt op basis van dit artikel, ten minste 250 euro bedraagt."}],"actor":{"text":"EPB reporter within article 13.4.7.","evidenceIds":["e1"]},"action":{"text":"Assigned excerpt lists specific error-related components for circulation pipe length, omitted technical installations, unreported circulation pipe or combilus, S-level deviation, missing ventilation rooms and central heating generator installation efficiency. It also specifies non-cumulation rules for certain repeated effects of the same error, EUR 20,000 overall cap and minimum EUR 250 total before assessment.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11","e12","e13","e14","e15","e16"]},"limitations":["P1-011 package rq-fa5b756d52c7318f0a36359912d42929. Archived Codex versions beginning 21 March 2026; verify authentic current text and commencement.","The excerpt starts at item 20 and is not the whole fine formula. The source renders the volume-cap unit as m®; do not silently correct it or use the EUR 10 per unit cap until the authentic annex and unit are checked. Annex calculation and preceding items remain necessary.","Independent review required. No executable rule; empty collections do not imply absence."]}
```

## lk-59d74758-68d9-4ad3-b7bd-ac93a79e3d3a

- inputSha256: `5452d3d512f980e5c2b73d3a926f8b72abec570e724b7633a2a3ace370a70393`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-60fe4db55083fa2bcfd7bdaf (context), flemish-energy-decree-2009/p-98d31684e3ee09b60910b22c (cited), flemish-energy-decree-2009/p-11dcd52568b9b8585b8b35a9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-59d74758-68d9-4ad3-b7bd-ac93a79e3d3a","kind":"financial","title":"EPC transfer, availability and advertising sanctions","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-98d31684e3ee09b60910b22c","versionId":"1540880","versionStart":"2026-03-21","quote":"§ 3. Als bij toepassing van artikel 11.2.2 blijkt dat de eigenaar geen geldig energieprestatiecertificaat aan de koper heeft overgedragen of aan de huurder of de houder van een zakelijk recht ter beschikking gesteld heeft, en de betrokkene werd gehoord of naar behoren werd opgeroepen, legt het VEKA hem een administratieve geldboete op die niet lager is dan 500 euro, en niet hoger dan 5.000 euro."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-98d31684e3ee09b60910b22c","versionId":"1540880","versionStart":"2026-03-21","quote":"Die administratieve geldboete kan niet worden gecumuleerd met de sanctie vermeld in § 2."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-98d31684e3ee09b60910b22c","versionId":"1540880","versionStart":"2026-03-21","quote":"§ 3/1. Als bij de controle blijkt dat voor een te koop of te huur gesteld gebouw, of voor een gebouw waarop een zakelijk recht wordt gevestigd, waarvoor een energieprestatiecertificaat beschikbaar dient te zijn, de gegevens, vermeld in artikel 11.2.1, §3, eerste lid, niet worden vermeld in de publiciteit die wordt gemaakt, of indien het vermelde label of energiescore, het vermelde aandeel hernieuwbare energie of het label dat op basis daarvan bepaald is, het vermelde adres van het gebouw of de vermelde unieke code van het energieprestatiecertificaat niet met het inspectieprotocol overeenstemt, kan het VEKA de eigenaar of gebruiker een administratieve geldboete opleggen, die niet lager mag zijn dan 500 euro, noch hoger dan 5.000 euro."},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-98d31684e3ee09b60910b22c","versionId":"1540880","versionStart":"2026-03-21","quote":"In afwijking van het eerste lid legt het VEKA een administratieve geldboete op aan de opdrachthouder, lasthebber of gevolmachtigde als de eigenaar of gebruiker die opdrachthouder, lasthebber of gevolmachtigde gebruikte in het kader van het te koop of te huur stellen van het gebouw. De voormelde administratieve geldboete is niet lager dan 750 euro en niet hoger dan 5000 euro."},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-98d31684e3ee09b60910b22c","versionId":"1540880","versionStart":"2026-03-21","quote":"Die administratieve geldboete kan voor de eigenaar of gebruiker niet worden gecumuleerd met de sanctie, vermeld in paragraaf 2 of 3."},{"id":"e6","sourceId":"flemish-energy-decree-2009","passageId":"p-98d31684e3ee09b60910b22c","versionId":"1540880","versionStart":"2026-03-21","quote":"§3/1/1. Als zou blijken dat de eigenaar, de houder van een zakelijk recht of de gebruiker van een gebouw dat krachtens artikel 11.2.1, §1, vierde lid, een"},{"id":"e7","sourceId":"flemish-energy-decree-2009","passageId":"p-98d31684e3ee09b60910b22c","versionId":"1540880","versionStart":"2026-03-21","quote":"minimaal energieprestatielabel moet behalen, niet over een geldig energieprestatiecertificaat met het vereiste energielabel beschikt, legt het VEKA een administratieve geldboete op die niet lager dan 500 euro, en niet hoger dan 200.000 euro is, op voorwaarde dat de eigenaar of gebruiker is gehoord of naar behoren is opgeroepen."},{"id":"e8","sourceId":"flemish-energy-decree-2009","passageId":"p-98d31684e3ee09b60910b22c","versionId":"1540880","versionStart":"2026-03-21","quote":"Het VEKA legt ook een nieuwe termijn vast waarin de voormelde eigenaar of gebruiker alsnog over een geldig energieprestatiecertificaat met het vereiste energielabel moet beschikken."},{"id":"e9","sourceId":"flemish-energy-decree-2009","passageId":"p-98d31684e3ee09b60910b22c","versionId":"1540880","versionStart":"2026-03-21","quote":"Als de natuurlijke persoon of de rechtspersoon nog altijd in gebreke blijft als de termijn, vermeld in het tweede lid, is verstreken, kan het VEKA hem of haar een nieuwe administratieve geldboete opleggen als vermeld in het eerste lid. Het VEKA legt ook een nieuwe termijn vast waarin de verplichting, vermeld in het eerste lid, alsnog moet worden nageleefd. De voormelde procedure wordt herhaald tot aan de op grond van artikel 11.2.1, §1, vierde lid, vastgestelde verplichting is voldaan."},{"id":"e10","sourceId":"flemish-energy-decree-2009","passageId":"p-98d31684e3ee09b60910b22c","versionId":"1540880","versionStart":"2026-03-21","quote":"Die administratieve geldboete kan niet worden gecumuleerd met de sancties, vermeld in paragraaf 2 of artikel 13.4.9/1."},{"id":"e11","sourceId":"flemish-energy-decree-2009","passageId":"p-98d31684e3ee09b60910b22c","versionId":"1540880","versionStart":"2026-03-21","quote":"§ 3/2. Indien blijkt dat de instrumenterende ambtenaar of een derde de hem op grond van artikel 11.2.2, § 3, opgelegde verplichtingen niet heeft nageleefd, en de betrokkene werd gehoord of naar behoren opgeroepen, dan kan het VEKA hem een administratieve geldboete opleggen die niet lager is dan 250 euro en niet hoger dan 5000 euro."}],"actor":{"text":"Owner/user, specified representative, instrumenting official or third party, as applicable.","evidenceIds":["e1"]},"action":{"text":"Article 13.4.10(3), (3/1) and (3/2) distinguish failure to transfer or make a valid EPC available (EUR 500–5,000), advertising deficiencies (owner/user EUR 500–5,000; specified representative EUR 750–5,000), and specified instrumenting official or third-party obligations (EUR 250–5,000). Non-cumulation and hearing requirements apply as specified.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11"]},"limitations":["P1-011 package rq-fa5b756d52c7318f0a36359912d42929. Archived Codex versions beginning 21 March 2026; verify authentic current text and commencement.","Different actors and sanction predicates; verify article 11.2.2, actual representation and non-cumulation with paragraphs 2 and 3. Minimum-label sanction separately documented.","Independent review required. No executable rule; empty collections do not imply absence."]}
```

## lk-5a223d86-cac7-40f0-9140-6c8c90be7ecb

- inputSha256: `dfc020ec14ba5d72f6d3cb8e4a96d957481f093f34e06c4395f52d897e3076c3`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-4841577d094613b2564379a4 (context), flemish-energy-decree-2009/p-214b4d1298619976687b3c3d (cited), flemish-energy-decree-2009/p-4950db1090c4ccea0d54718a (context)

```json
{"schemaVersion":"1.1.0","id":"lk-5a223d86-cac7-40f0-9140-6c8c90be7ecb","kind":"obligation","title":"EPB supporting-document retention and personal-data controller","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-214b4d1298619976687b3c3d","versionId":"1443348","versionStart":"2022-03-21","quote":"In de energieprestatiedatabank worden de documenten, vermeld in artikel 11.1.13, opgenomen en bijgehouden. De Vlaamse Regering zal tevens bepalen welke individuele stavingstukken hierbij in dit kader door de verslaggever worden ingediend en die in de energieprestatiedatabank worden bijgehouden. Het VEKA is verantwoordelijk voor de verwerking van de persoonsgegevens. De stavingstukken worden gedurende een periode van tien jaar bewaard."}],"actor":{"text":"VEKA and EPB reporter within delegated submission rules","evidenceIds":["e1"]},"action":{"text":"Keep article 11.1.13 documents and specified individual supporting documents in energy performance database; Government determines supporting documents submitted by reporter; VEKA is responsible for personal-data processing.","evidenceIds":["e1"]},"timing":[{"text":"Supporting documents retained for ten years.","evidenceIds":["e1"]}],"limitations":["Article 11.1.14 §2. Database retention is not automatically a contractor retention requirement; verify article 11.1.13 and implementing rules.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-5adfac94-4fe9-4ad8-bc0d-1741d9e40cf1

- inputSha256: `a5f5f7cb89d7f3f118dce49098bd66d200a8fed20beca8be173f53eeef830237`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-ae08539b4afa946bf68373d8 (context), flemish-energy-decree-2009/p-2810816b518b890a08cd77e2 (cited), flemish-energy-decree-2009/p-504bc532561cc058cf0dbe8c (context)

```json
{"schemaVersion":"1.1.0","id":"lk-5adfac94-4fe9-4ad8-bc0d-1741d9e40cf1","kind":"financial","title":"Energy levy exemption for eligible international institutions","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-2810816b518b890a08cd77e2","versionId":"1296225","versionStart":"2016-09-01","quote":"Internationale organisaties en Europese instellingen die op basis van een zetelakkoord of een verdrag in België van belastingen op hun officieel gebruik zijn vrijgesteld, en die in de loop van het heffingsjaar volgens het toegangsregister titularis waren van een afnamepunt als vermeld in artikel 14.1.1, worden vrijgesteld van de heffing, vermeld in deze titel."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-2810816b518b890a08cd77e2","versionId":"1296225","versionStart":"2016-09-01","quote":"De organisaties en instellingen, vermeld in het eerste lid, kunnen bij de toegangshouder van het afnamepunt de terugbetaling vragen van de bij hen, conform artikel 14.2.2, § 1, door de toegangshouder van het afnamepunt geïnde bedragen. Indien die toegangshouder dat bedrag op basis van de procedure, vermeld in artikel 14.2.2, § 2, al ten gunste van het Energiefonds heeft doorgestort, dan wordt het verschil door hem in mindering gebracht van het bedrag van de heffing dat de toegangshouder op de volgende vervaldatum moet storten."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-2810816b518b890a08cd77e2","versionId":"1296225","versionStart":"2016-09-01","quote":"De Vlaamse Regering kan nadere regels vastleggen met betrekking tot de procedure voor de teruggave of verrekening, vermeld in het tweede lid."}],"actor":{"text":"Qualifying international organisation or European institution and access holder","evidenceIds":["e1","e2","e3"]},"action":{"text":"Exempt qualifying institutions from specified levy; institution may request repayment from access holder, which offsets sums already transferred to Energy Fund against next remittance.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Institution exempt from taxes on official use in Belgium under headquarters agreement or treaty and recorded as holder of consumption point during levy year.","evidenceIds":["e1","e2","e3"]}],"limitations":["Article 14.1.4. Verify treaty, official-use scope, access register and repayment procedure.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-5c0db9eb-6ef6-48bd-85d3-012799bd2550

- inputSha256: `3a100c70fa0cda3776baafcc719590ebaf5fd62b204e4c0fa89ef9f9972d2c0e`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-1b9bf07febef307ac233e18d (context), flemish-energy-decree-2009/p-e21e2ce9d5e5c222a032ef91 (cited), flemish-energy-decree-2009/p-cbfa908e395a77df7fdf3e81 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-5c0db9eb-6ef6-48bd-85d3-012799bd2550","kind":"deadline","title":"Flemish cogeneration certificate submission deadline","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-e21e2ce9d5e5c222a032ef91","versionId":"1540850","versionStart":"2026-03-21","versionEnd":"2027-10-31","quote":"Iedere persoon die in het jaar n-1 geregistreerd stond als toegangshouder in het toegangsregister van een elektriciteitsdistributienetbeheerder, een beheerder van een gesloten distributienet, de beheerder van het plaatselijk vervoernet van elektriciteit of transmissienetbeheerder, op een afnamepunt in het Vlaamse Gewest, en geen netbeheerder is"},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-e21e2ce9d5e5c222a032ef91","versionId":"1540850","versionStart":"2026-03-21","versionEnd":"2027-10-31","quote":"is verplicht jaarlijks, uiterlijk op 31 oktober van het jaar n, bij de Vlaamse Nutsregulator het aantal warmtekrachtcertificaten in te dienen dat bepaald wordt met toepassing van § 2."}],"actor":{"text":"Non-network-operator registered as access holder in year n-1 at a Flemish offtake point in one of the specified network registers.","evidenceIds":["e1"]},"action":{"text":"Article 7.1.11(1) requires annual submission of the applicable number of cogeneration certificates to the Flemish Utilities Regulator by 31 October of year n.","evidenceIds":["e1","e2"]},"timing":[{"text":"31 October of year n; prior-year access holder status.","evidenceIds":["e1","e2"]}],"limitations":["P1-011 package rq-f2ece3b5471b70290ab4e27ed2907510; archived Codex versions beginning 21 March 2026. Verify authentic current version and date conditions.","Indexed version 1540850 ends 31 October 2027. Do not equate this with the green electricity certificate obligation; verify applicable quotas and subsequent version.","Independent review required. No executable rule; empty collections do not imply absence."]}
```

## lk-5f3be377-5d1e-4ac7-8b09-02491adcdbef

- inputSha256: `65c9f8695b6c21f2403a1c6c695a358306fd25fbc92aea89ad178b94e40c2a9f`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-c90751201ba1784f477f062a (context), flemish-energy-decree-2009/p-1d7d8c58635f0bc99009c218 (cited), flemish-energy-decree-2009/p-49041fa4362dc9863743682a (context)

```json
{"schemaVersion":"1.1.0","id":"lk-5f3be377-5d1e-4ac7-8b09-02491adcdbef","kind":"financial","title":"Historical closed network levy treatment pending approval","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-1d7d8c58635f0bc99009c218","versionId":"1507475","versionStart":"2025-01-01","quote":"In afwijking van artikel 14.1.1 wordt het geheel van afnamepunten waarvoor bij de Vlaamse Nutsregulator op 1 januari 2018 al een aanvraag tot goedkeuring als een gesloten distributienet lopende is, behandeld conform artikel 14.1.1, § 2, tweede lid, op voorwaarde dat tegen uiterlijk 1 januari 2021 over deze aanvraag een gunstige beslissing valt."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-1d7d8c58635f0bc99009c218","versionId":"1507475","versionStart":"2025-01-01","quote":"In afwijking van artikel 14.1.1 wordt het geheel van afnamepunten waarvoor bij de daartoe bevoegde federale overheidsdienst op 1 januari 2018 al een aanvraag tot goedkeuring als een gesloten industrieel net, vermeld in artikel 2, 41°, van de federale Elektriciteitswet, lopende is, behandeld conform artikel 14.1.1, § 2, tweede lid, op voorwaarde dat tegen uiterlijk 1 januari 2021 over deze aanvraag een gunstige beslissing valt."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-1d7d8c58635f0bc99009c218","versionId":"1507475","versionStart":"2025-01-01","quote":"Indien de afnamepunten, vermeld in het eerste en tweede lid, op 1 januari 2021 echter geen deel uitmaken van een goedgekeurd gesloten distributienet of een goedgekeurd gesloten industrieel net, dan worden zij alsnog voor de periode vanaf 1 januari 2018 tot en met 31 december 2020 belast conform artikel 14.1.1, § 2, eerste lid, en dit aan het tarief, vermeld in artikel 14.1.2, die voor de desbetreffende maandelijkse periodes van toepassing was. In afwijking van artikel 14.2.2 zorgt de Vlaamse Belastingdienst in dat geval tegen uiterlijk 1 juli 2021 voor een bijkomende aanslag. De Vlaamse Regering kan nadere regels vastleggen voor de gegevensoverdracht van de toegangshouders en de netbeheerders aan de Vlaamse Belastingdienst voor de correcte toepassing van dit artikel."}],"actor":{"text":"Flemish Tax Service and covered consumption-point holders","evidenceIds":["e1","e2","e3"]},"action":{"text":"Apply special levy treatment for qualifying pending closed distribution or industrial network approval; if not part of approved network by specified date, assess historical period under ordinary treatment and applicable monthly tariffs.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Approval application pending on 1 January 2018; favourable decision by 1 January 2021 for special treatment.","evidenceIds":["e1","e2","e3"]}],"timing":[{"text":"Retrospective period 1 January 2018 through 31 December 2020; additional assessment by 1 July 2021.","evidenceIds":["e1","e2","e3"]}],"limitations":["Article 15.3.5/11. assigned blocks 1–3. Verify cross-referenced provisions, actual implementing rules, operative version and actor classification. Historical dates and monetary amounts are not verified current entitlements or sanctions. Delegated authority is not automatic permission.","Archived wording only; independent legal review required. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-5fa4d5ba-eaeb-4bc7-a62b-204e5e2e2f9b

- inputSha256: `af945b40012af6468682646cb6094e676ecc2710057204fda3eef908e348f319`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-1a7789a63506edeb9833e0b6 (context), flemish-energy-decree-2009/p-0004450c0e9527c825bd82c5 (cited), flemish-energy-decree-2009/p-b80aa551566400ce8ca12b07 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-5fa4d5ba-eaeb-4bc7-a62b-204e5e2e2f9b","kind":"financial","title":"Cogeneration certificate minimum support conditions and rates","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-0004450c0e9527c825bd82c5","versionId":"1507394","versionStart":"2025-01-01","quote":"§ 1. De netbeheerders kennen een minimumsteun toe voor de productie van elektriciteit die is opgewekt in kwalitatieve warmte-krachtinstallaties die aangesloten zijn op hun net en op gesloten distributienetten, gekoppeld aan hun net, voor zover de producent zelf daarom verzoekt. Als bewijs van zijn productie van elektriciteit uit kwalitatieve warmte-krachtkoppeling draagt de producent het overeenstemmende aantal warmte-krachtcertificaten over aan de betrokken netbeheerder."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-0004450c0e9527c825bd82c5","versionId":"1507394","versionStart":"2025-01-01","quote":"Een warmte-krachtcertificaat kan maar eenmaal aan een netbeheerder worden overgedragen. Er kan geen steun worden verleend voor elektriciteit uit kwalitatieve warmte-krachtkoppeling waarvoor het betreffende warmtekrachtcertificaat niet kan worden aanvaard in het kader van artikel 7.1.11. Er kan geen steun meer worden verleend als het warmte-krachtcertificaat op het moment van het aanbieden aan de netbeheerder nog minder dan twaalf maanden geldig is."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-0004450c0e9527c825bd82c5","versionId":"1507394","versionStart":"2025-01-01","quote":"De minimumsteun bedraagt 27 euro per overgedragen warmte-krachtcertificaat. Voor installaties in gebruik genomen vanaf 1 januari 2012 en met startdatum voor 1 januari 2013 bedraagt de minimumsteun 31 euro per overgedragen warmte-krachtcertificaat. Aan installaties met startdatum vanaf 1 januari 2013 wordt een minimumsteun gegeven van 31 euro per overgedragen warmte-krachtcertificaat dat werd toegekend met toepassing van artikel 7.1.2, § 2."},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-0004450c0e9527c825bd82c5","versionId":"1507394","versionStart":"2025-01-01","quote":"De verplichting, vermeld in het eerste lid, geldt voor warmte-krachtinstallaties waarvoor de certificatenaanvraag werd ingediend na 30 juni 2006 en loopt over een periode van tien jaar vanaf de datum van indienstneming van de warmte-krachtinstallatie. Voor installaties die een startdatum vanaf 1 januari 2013 hebben, loopt de verplichting tot het einde van de periode waarin warmte-krachtcertificaten worden toegekend."}],"actor":{"text":"Network operator and qualifying cogeneration producer","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"Grant minimum support on producer request against certificate transfer for eligible connected installation; apply statutory cohort rates and support duration.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"Certificate application submitted after 30 June 2006; post-2012 start dates governed by certificate-award period.","evidenceIds":["e1","e2","e3","e4"]}],"exceptions":[{"text":"Only one transfer; no support where certificate unacceptable under article 7.1.11 or valid for less than twelve months when offered.","evidenceIds":["e1","e2","e3","e4"]}],"timing":[{"text":"Ordinarily ten years from commissioning; post-2012 start dates until end of certificate period.","evidenceIds":["e1","e2","e3","e4"]}],"quantities":[{"text":"Archived EUR 27 per certificate ordinarily; EUR 31 for stated 2012 cohort and qualifying post-2012 article 7.1.2 §2 certificates.","evidenceIds":["e1","e2","e3","e4"]}],"limitations":["Article 7.1.7.. Verify operative version, precise referenced conditions, implementing rules and project-specific classification. Historical dates, rates and support periods do not establish current eligibility. Where a schedule is cited, use exact source rows, not this summary.","Archived wording only; independent legal review required. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-energy-decree-2009 p-6013fb08782c53bab94bd319 (context by lk-51db0f17-2309-465c-884e-bc68af2c4c67)

```text
§ 1. De aanleg en het beheer van een directe lijn of een directe leiding die de grenzen van de eigen site niet overschrijdt om elektriciteit of aardgas te leveren, is altijd toegelaten.
De beheerder van de directe lijn of directe leiding, vermeld in het eerste lid, meldt elektronisch binnen de dertig dagen volgende op de ingebruikname dat die directe lijn of directe leiding in gebruik werd genomen en de ligging ervan:
1° aan de Vlaamse Nutsregulator wanneer het eilandwerking betreft. De Vlaamse Nutsregulator stelt daarvoor een meldingsformulier ter beschikking op zijn website;
2° aan de netbeheerder op wiens net de afnemer van die directe lijn is aangesloten. De netbeheerder stelt daarvoor een meldingsformulier ter beschikking op zijn website. De netbeheerder stelt de ontvangen gegevens op eerste vraag ter beschikking aan de Vlaamse Nutsregulator.
```

### flemish-energy-decree-2009 p-3438f2c8ae1829df234f740a (cited by lk-51db0f17-2309-465c-884e-bc68af2c4c67)

```text
§ 2. De aanleg en het beheer van een directe lijn of een directe leiding die de grenzen van de eigen site overschrijdt om elektriciteit of aardgas te leveren, is alleen toegestaan na een voorafgaande toelating van de Vlaamse Nutsregulator. De Vlaamse Nutsregulator stelt daarvoor een aanvraagformulier ter beschikking op zijn website. De Vlaamse Regering kan voorwaarden vastleggen waaraan een directe lijn of directe leiding die de grenzen van de eigen site overschrijdt moet voldoen om te worden toegelaten.
De Vlaamse Nutsregulator beslist over de toelating binnen een termijn van zestig dagen nadat hij een aanvraag heeft ontvangen. De Vlaamse Nutsregulator wint in het kader van een aanvraag tot het verkrijgen van de toelating het advies in van de netbeheerder in wiens geografisch gebied de directe lijn of directe leiding gelegen is. Deze adviestermijn bedraagt vijftien dagen.
De Vlaamse Nutsregulator kan een aanvraag als vermeld in het eerste lid alleen weigeren in een van de hierna volgende gevallen:
1° de installaties die achter verschillende toegangspunten liggen worden met elkaar verbonden;
2° de rechten van afnemers worden niet gewaarborgd;
3° er is niet voldaan aan de voorwaarden, vermeld in het eerste lid, die de Vlaamse Regering vastgesteld heeft;
4° de veiligheid van het net van de netbeheerder in wiens geografisch gebied de directe lijn of directe leiding is gelegen, komt aantoonbaar in het gedrang.
Onverminderd het derde lid houdt de Vlaamse Nutsregulator bij het beoordelen van een aanvraag als vermeld in het eerste lid met betrekking tot bestaande productie-installaties die voor 1 januari 2019 reeds zijn aangesloten op een net en die vanaf 1 januari 2019 hun aansluiting willen wijzigen om een directe lijn of directe leiding aan te leggen, bijkomend rekening met de risico's inzake inefficiëntie en de impact op de distributienettarieven.
De Vlaamse Nutsregulator brengt de aanvrager van de toelating en de netbeheerder in wiens geografisch gebied de directe lijn of directe leiding gelegen is, op de hoogte van zijn beslissing.
De Vlaamse Nutsregulator publiceert op zijn website een actuele lijst van de directe lijnen en de directe leidingen, waarvoor conform deze paragraaf een toelating is verleend, alsook van de beheerders van die directe lijnen en directe leidingen.
De beslissing tot toelating van een directe lijn of een directe leiding die de grenzen van de eigen site overschrijdt, vervalt, bij gebrek aan indienststelling, van rechtswege vijf jaar na datum van de beslissing tot toelating.
De Vlaamse Nutsregulator heft de beslissing op tot toelating van een directe lijn of een directe leiding die de grenzen van de eigen site overschrijdt, in de volgende gevallen:
1° in een van de gevallen, vermeld in het derde lid;
2° als de directe lijn of directe leiding de grenzen van de eigen site niet meer overschrijdt;
3° bij buitendienststelling van de directe lijn of directe leiding.
In afwijking van het eerste lid is een directe lijn of directe leiding die voorheen is toegelaten, maar waarvan de beslissing tot toelating conform het achtste lid, 2°, is opgeheven, en die, zonder enige andere wijziging te hebben ondergaan, opnieuw de grenzen van de eigen site overschrijdt, van rechtswege toegelaten.
```

### flemish-energy-decree-2009 p-61e16781b0dd0f7eda93262e (context by lk-51db0f17-2309-465c-884e-bc68af2c4c67)

```text
§ 3. Als de aanleg van een directe lijn of een directe leiding de eigen site overschrijdt en als het openbaar domein of een gemeenteweg daarbij wordt doorkruist, zijn de procedure en de voorwaarden, vermeld in artikel 4.1.27 en artikel 4.1.28, van overeenkomstige toepassing. De beheerder van de directe lijn of de directe leiding kan de procedure pas starten als hij de toelating van de Vlaamse Nutsregulator, vermeld in paragraaf 2, gekregen heeft.
```

### flemish-energy-decree-2009 p-5c1deba462bec5b43d6047f2 (context by lk-5495a8b9-7ef7-4558-99d8-a83b882f7860)

```text
§ 4. Met inachtneming van de vertrouwelijkheid van informatie met een persoonlijk karakter of commercieel gevoelige informatie met betrekking tot de distributienetbeheerders, leveranciers of de netgebruikers publiceert de Vlaamse Nutsregulator op zijn website de toepasselijke tariefmethodologie, het geheel van de stukken met betrekking tot het overleg met de distributienetbeheerders, het gemotiveerd consultatieverslag, en alle documenten die nuttig worden geacht voor de motivering van de beslissing van de Vlaamse Nutsregulator over de tariefmethodologie.
```

### flemish-energy-decree-2009 p-9635a8fa0ba191f566d7932c (cited by lk-5495a8b9-7ef7-4558-99d8-a83b882f7860)

```text
§ 5. De Vlaamse Nutsregulator heeft de mogelijkheid om de tariefmethodologie gedurende de reguleringsperiode op elk moment en in afwijking van de termijnen, vermeld in paragraaf 1 en 2, op eigen initiatief te wijzigen.
```

### flemish-energy-decree-2009 p-497edb20c37c846feb0fc88a (context by lk-5495a8b9-7ef7-4558-99d8-a83b882f7860)

```text
§ 1. De distributienetbeheerders stellen hun tariefvoorstellen op met inachtneming van de tariefmethodologie en dienen die in bij de Vlaamse Nutsregulator, met inachtneming van de indienings- en goedkeuringsprocedure voor de tariefvoorstellen.
```

### flemish-energy-decree-2009 p-dc0111287a8ad2bdcb606fa2 (context by lk-56143df6-ea03-4c15-8497-a063fcaeabde)

```text
§ 3. De Vlaamse Regering kan nadere regels bepalen voor de na te leven voorwaarden, de dossiersamenstelling en de te volgen procedure.
```

### flemish-energy-decree-2009 p-ac7b6205303a0c239b869569 (cited by lk-56143df6-ea03-4c15-8497-a063fcaeabde)

```text
§ 1. Wat betreft installaties met startdatum voor 1 januari 2013 en gelegen in het Vlaamse Gewest, wordt een groenestroomcertificaat toegekend aan de eigenaar van de productie-installatie of de natuurlijke persoon of rechtspersoon die daartoe door hem werd aangewezen, voor iedere 1 000 kWh elektriciteit die in de installatie wordt opgewekt uit hernieuwbare energiebronnen.
Een productie-installatie met startdatum voor 1 januari 2013 krijgt enkel groenestroomcertificaten gedurende de periode van tien jaar. Indien de installatie in aanmerking komt voor de minimumsteun, vermeld in artikel 7.1.6, en die periode langer is dan tien jaar, krijgt de installatie groenestroomcertificaten gedurende de periode dat de installatie in aanmerking komt voor de minimumsteun.
In afwijking van het tweede lid kan de eigenaar van een productie-installatie of de natuurlijke persoon of rechtspersoon die daartoe door hem werd aangewezen, aan het VEKA een verlenging van de steunperiode, vermeld in het tweede lid, aanvragen uiterlijk zes maanden na het verstrijken van de periode, vermeld in het tweede lid voor de periode die nodig is om het aantal groenestroomcertificaten te ontvangen dat overeenkomt met het aantal groenestroomcertificaten, toe te kennen volgens het aantal vollasturen dat voor de betreffende projectcategorie en overeenstemmend met het initieel geïnstalleerde nominaal vermogen uit hernieuwbare energiebronnen werd gehanteerd, voor zover:
1° de installatie werd geïnstalleerd en uitgebaat volgens de regels van de kunst;
2° de opwekking van groene stroom niet gebeurt op basis van zonne-energie;
3° het aantal al ontvangen groenestroomcertificaten minstens 5 % ligt onder het aantal groenestroomcertificaten dat overeenkomt met het aantal vollasturen dat voor de betreffende projectcategorie en overeenstemmend met het initieel geïnstalleerde nominaal vermogen uit hernieuwbare energiebronnen werd gehanteerd.
In afwijking van het tweede en derde lid, krijgt een productie-installatie met startdatum voor 1 januari 2013 aanvullend een aantal groenestroomcertificaten gedurende de periode van vijf jaar na het verstrijken van de periode, vermeld in het tweede en derde lid, op basis van een bandingfactor die berekend is voor het deel van de oorspronkelijke investering of van eventuele extra investeringen in de installatie, dat op het moment van het verstrijken van de periode, vermeld in het tweede en derde lid, nog niet is afgeschreven. Ook indien er geen oorspronkelijke investering of extra investeringen zijn die nog niet zijn afgeschreven, wordt een bandingfactor berekend. Daarbij worden dan geen investeringskosten in rekening gebracht. De extra investeringen zijn uitgevoerd en in gebruik genomen voor 1 juli 2013. De waarde van de extra, nog niet volledig afgeschreven investeringen wordt enkel in rekening gebracht indien die minstens :
a) [... (vernietigd arrest Grondwettelijk Hof nr. 8/2014 van 23 januari 2014)]
b) 100.000 euro bedraagt; en
c) uitsluitend essentiële componenten betreft met het oog op groenestroomproductie.
Het aantal groenestroomcertificaten dat gedurende de periode, vermeld in het vierde lid, voor elke 1 000 kWh elektriciteit die wordt opgewekt uit hernieuwbare energiebronnen in installaties met startdatum voor 1 januari 2013 wordt toegekend, is gelijk aan 1, vermenigvuldigd met de voor die installatie van toepassing zijnde bandingfactor. De bandingfactor is in dit geval maximaal gelijk aan 1. De periode, vermeld in het vierde lid, kan eenmalig met vijf jaar worden verlengd voor zover nog altijd aan de voorwaarden, vermeld in het vierde lid wordt voldaan. Voor die nieuwe periode wordt een nieuwe bandingfactor berekend die maximaal gelijk is aan Btot voor het lopende kalenderjaar. De eigenaar van een productie-installatie of de natuurlijke persoon of rechtspersoon die daartoe door hem werd aangewezen kan aan het VEKA een verlenging van de steunperiode, vermeld in het vierde lid, aanvragen voor de eerste vijfjarige periode uiterlijk zes maanden na het verstrijken van de periode, vermeld in het tweede lid, indien geen verlenging op basis van het derde lid werd verkregen of uiterlijk zes maanden na het verstrijken van de termijn van verlenging, vermeld in het derde lid, indien wel een verlenging op basis van het derde lid werd verkregen, of als de aanvraag tot verlenging op basis van het derde lid door het VEKA werd geweigerd uiterlijk zes maanden vanaf die weigering. De eigenaar van een productie-installatie of de natuurlijke persoon of rechtspersoon die daartoe door hem werd aangewezen kan aan het VEKA een tweede vijfjarige periode, vermeld in dit lid, aanvragen uiterlijk zes maanden na het verstrijken van de eerste vijfjarige periode vermeld in het vierde lid.
Het VEKA oordeelt of een aanvraag, vermeld in het derde, vierde of vijfde lid, van de eigenaar van een productie-installatie of de natuurlijke persoon of rechtspersoon die daartoe door hem werd aangewezen gegrond is. De eigenaar van een productie-installatie of de natuurlijke persoon of rechtspersoon die daartoe door hem werd aangewezen levert daarvoor de vereiste bewijsstukken aan het VEKA. De eigenaar van een productie-installatie of de natuurlijke persoon of rechtspersoon die daartoe door hem werd aangewezen stelt op eenvoudig verzoek alle benodigde aanvullende informatie aan het VEKA ter beschikking. Wanneer de eigenaar van een productie-installatie of de natuurlijke persoon of rechtspersoon die daartoe door hem werd aangewezen een aanvraag tot verlenging, als vermeld in het vierde lid, indient zonder dat eerder een aanvraag tot verlenging, vermeld in het derde lid, werd ingediend, dan verliest deze installatie alle rechten tot verlenging van de steunperiode die ze kan verkrijgen op grond van het derde lid.
§1/1. Om de verlengingsaanvragen, vermeld in paragraaf 1, te behandelen en verwerken, betaalt de aanvrager vóór het indienen van de aanvraag een re tributie aan het Energiefonds, vermeld in artikel 3.2.1. De retributie bedraagt 4000 euro.
```

### flemish-energy-decree-2009 p-825cb6ff052f0bb67672f56b (context by lk-56143df6-ea03-4c15-8497-a063fcaeabde)

```text
§ 2. Wat installaties betreft die elektriciteit opwekken uit hernieuwbare energiebronnen met startdatum vanaf 1 januari 2013 en gelegen in het Vlaamse Gewest, worden groenestroomcertificaten toegekend aan de eigenaar van een productie-installatie of de natuurlijke persoon of rechtspersoon die daartoe door hem werd aangewezen.
In afwijking van het eerste lid worden, als het fotovoltaïsch zonne-energiesysteem in aanmerking komt om te voldoen aan de verplichting, vermeld in artikel 11.1.3, geen groenestroomcertificaten toegekend voor de opwekking van de hoeveelheid elektriciteit uit zonne-energie die nodig is om aan die voorwaarde te voldoen. Voor de hoeveelheid elektriciteit die door het fotovoltaïsche zonne-energiesysteem wordt geproduceerd bovenop de hoeveelheid die nodig is om aan die verplichting, vermeld in artikel 11.1.3, te voldoen, worden wel groenestroomcertificaten toegekend.
Een installatie met startdatum vanaf 1 januari 2013 krijgt enkel groenestroomcertificaten gedurende de afschrijvingsperiode die in de berekeningsmethodiek van de onrendabele top voor die hernieuwbare energietechnologie wordt gehanteerd.
Het aantal groenestroomcertificaten dat wordt toegekend voor elke 1 000 kWh elektriciteit die wordt opgewekt uit hernieuwbare energiebronnen in installaties met startdatum vanaf 1 januari 2013, is gelijk aan 1, vermenigvuldigd met de van toepassing zijnde bandingfactor.
De Vlaamse Regering kan de toekenning van groenestroomcertificaten ook beperken op basis van het aantal vollasturen die gehanteerd worden in de berekeningsmethodiek van de onrendabele top voor die hernieuwbare energietechnologie. De Vlaamse Regering kan daarnaast voor nieuwe installaties en verlengingsaanvragen met betrekking tot de periodes, vermeld in artikel 7.1.1, § 1, vierde en vijfde lid, van bestaande installaties het aantal groenestroomcertificaten begrenzen tot een bepaalde hoeveelheid groenestroomcertificaten.
Bij productie-installaties voor fotovoltaïsche zonne-energie met startdatum vanaf 1 januari 2013 komen uitbreidingen die vanaf 1 september 2019 tot en met 31 december 2022 in dienst genomen zijn en die aangesloten zijn op hetzelfde toegangspunt, waarbij het gezamenlijke maximale vermogen van de omvormers van de installatie na de uitbreiding meer bedraagt dan 5 MW, niet in aanmerking voor het toekennen van groenestroomcertificaten, voor zover niet minstens 36 maanden verstreken zijn vanaf de ingebruikname van de installatie of de ingebruikname van de laatste uitbreiding op dat toegangspunt.
```

### flemish-energy-decree-2009 p-1a262cc0187d1d6909e27ed9 (context by lk-58d38ec8-dd4f-4f4d-9888-b791b7134ad6)

```text
§ 1. Als bij controle blijkt dat de EPB-aangifte niet met de werkelijkheid overeenstemt, legt het VEKA tot vijf jaar na het indienen van de EPB-aangifte de verslaggever een administratieve geldboete op van :
1° 60 euro per afwijking van 1 W/K op het vlak van de thermische isolatie van de constructie-elementen en het K-peil, zoals bepaald in punt 2.1.1 en 2.1.2 van de bijlage die bij dit decreet is gevoegd;
2° 24 eurocent per afwijking van 1 MJ/jaar op het vlak van de globale energetische prestatie, zoals bepaald in punt 2.2 van de bijlage die bij dit decreet is gevoegd;
3° 48 eurocent per 1000 Kh en per m3 afwijking op het vlak van het risico op oververhitting, zoals bepaald in punt 2.3 van de bijlage die bij dit decreet is gevoegd;
4° 4 euro per afwijking van 1 m3/h op het vlak van de ventilatievoorzieningen, zoals bepaald in 2.4 van de bijlage bij dit decreet;
5° 86 eurocent per afwijking van 1 kWh/jaar op het vlak van de netto-energiebehoefte voor verwarming, zoals bepaald in punt 2.6 van de bijlage die bij dit decreet is gevoegd;
6° 10 euro per m2 niet-gerapporteerd schildeel, met een maximum van 500 euro per niet gerapporteerd schildeel;
7° 10 euro per m2 verschil tussen de in de EPB-aangifte opgegeven brutovloeroppervlakte en de bij de controle vastgestelde brutovloeroppervlakte, met een maximum van 500 euro, zoals bepaald in punt 2.5 van de bijlage die bij dit decreet is gevoegd;
8° 100 euro per afwijking van 1 m2 op het systeemrendement van ketels op gasvormige en vloeibare brandstof, bepaald op de wijze, vermeld in punt 2.7.1 van de bijlage bij dit decreet;
9° 15 euro per afwijking van 1 m2 op het systeemrendement elektrische bodem/ water warmtepompen, elektrische water/water warmtepompen, elektrische lucht/water warmtepompen en elektrische lucht/lucht warmtepompen, bepaald op de wijze, vermeld in punt 2.7.2 van de bijlage bij dit decreet;
10° 1,75 euro per afwijking van 1 W op het maximaal toegestaan vermogen voor directe elektrische verwarming, bepaald op de wijze, vermeld in punt 2.7.3 van de bijlage bij dit decreet;
11° 75 eurocent per afwijking van 1 W op het maximaal toegestaan vermogen voor elektrische warmwaterproductietoestellen, bepaald op de wijze, vermeld in punt 2.7.4 van de bijlage bij dit decreet;
12° 30 euro per afwijking van 1 m2.K/W op de isolatie van circulatieleidingen en combilussen, bepaald op de wijze, vermeld in punt 2.7.5 van de bijlage bij dit decreet;
13° 14 euro per afwijking van 1 m2 op het systeemrendement van ijswaterinstallaties, bepaald op de wijze, vermeld in punt 2.7.6 van de bijlage bij dit decreet;
14° 30 eurocent per afwijking van 1 %.m2 op het warmteterugwinrendement van centrale ventilatiesystemen, bepaald op de wijze, vermeld in punt 2.7.7, 1°, van de bijlage bij dit decreet;
15° 22 euro per afwijking van 1 m2 op de systeemfactor van centrale mechanische ventilatiesystemen, bepaald op de wijze, vermeld in punt 2.7.7, 2°, van de bijlage bij dit decreet;
16° 1,75 euro per afwijking van 1 W op het maximaal equivalente specifiek geïnstalleerd vermogen van verlichtingssystemen, bepaald op de wijze, vermeld in punt 2.7.8 van de bijlage bij dit decreet;
17° 2,5 euro per afwijking van 1 m2 op de eis betreffende de energieverbruiksmeters, bepaald op de wijze, vermeld in punt 2.7.9 van de bijlage bij dit decreet;
18° 100 euro per afwijking van 1 m2 op de systeemfactor van systemen van externe warmtelevering en alle andere opwekkers (andere dan ketels op gasvormige en vloeibare brandstof, elektrische bodem/water warmtepompen, elektrische water/water warmtepompen, elektrische lucht/water warmtepompen, elektrische lucht/lucht warmtepompen en systemen van externe warmtelevering), bepaald op de wijze, vermeld in punt 2.7.10 van de bijlage bij dit decreet;
19° 10 euro per m2 verschil tussen de oppervlakte van de ruimten waarin de eisen voor technische installaties gelden, die in de EPB-aangifte opgegeven is, en de waarde van de oppervlakte die bij controle vastgesteld is, met een maximum van 500 euro per eis voor technische installaties waarvoor de oppervlakte niet waarheidsgetrouw gerapporteerd is, bepaald op de wijze, vermeld in punt 2.8 van de bijlage bij dit decreet;
```

### flemish-energy-decree-2009 p-4b635ddde11d70c6673968c4 (cited by lk-58d38ec8-dd4f-4f4d-9888-b791b7134ad6)

```text
20° 50 euro per afwijking van 1 m op de lengte van de circulatieleiding, met een maximum van 500 euro, bepaald op de wijze, vermeld in punt 2.9 van de bijlage bij dit decreet;
21° 10 euro per afwijking van 1 m2 voor elke eis voor technische installaties die niet gerapporteerd is, met een maximum van 1000 euro per eis voor technische installaties, bepaald op de wijze, vermeld in punt 2.10 van de bijlage bij dit decreet;
22° 50 euro per afwijking van 1 m voor een circulatieleiding of combilus die niet gerapporteerd is, met een maximum van 1000 euro, bepaald op de wijze, vermeld in punt 2.11 van de bijlage bij dit decreet;
23° 1,5 euro per afwijking van 1 kWh op vlak van het S-peil, bepaald conform punt 2.12 van de bijlage bij dit decreet;
24° 150 euro per niet-gerapporteerde ruimte waarvoor ventilatie-eisen gelden;
25° 100 euro per afwijking van 1 m2 op het installatierendement van opwekkers voor centrale verwarming, bepaald op de wijze, vermeld in punt 2.7.11 van de bijlage bij dit decreet, en afgetopt op 25 euro per m2 brutovloeroppervlakte.
Een in de EPB-aangifte vergeten schildeel kan geen aanleiding geven tot verdere beboeting krachtens het eerste lid, 1°, 2°, 3°, 5° en 21°.
Een in de EPB-aangifte foutief opgegeven waarde met betrekking tot de thermische isolatie van de constructie-elementen kan geen aanleiding geven tot verdere beboeting krachtens het eerste lid, 1°, op grond van afwijkingen op het vlak van het K-peil, of krachtens het eerste lid, 2°, 3°, 5° en 21°.
Een in de EPB-aangifte foutief opgegeven waarde met betrekking tot de ventilatievoorzieningen kan geen aanleiding geven tot verdere beboeting krachtens het eerste lid, 1°, 2°, 3° en 5°.
Een in de EPB-aangifte foutief opgegeven waarde met betrekking tot het K-peil kan geen aanleiding geven tot verdere beboeting krachtens het eerste lid, 2°, 3° en 5°.
Een in de EPB-aangifte foutief opgegeven brutovloeroppervlakte kan geen aanleiding geven tot verdere beboeting krachtens het eerste lid, 5°.
Een in de EPB-aangifte foutief opgegeven waarde met betrekking tot de netto-energiebehoefte voor verwarming kan geen aanleiding geven tot verdere beboeting krachtens het eerste lid, 2° en 3°.
Een in de EPB-aangifte foutief opgegeven waarde met betrekking tot het E-peil kan geen aanleiding geven tot verdere beboeting krachtens het eerste lid, 3°.
Een in de EPB-aangifte foutief opgegeven waarde met betrekking tot het S-peil kan geen aanleiding geven tot verdere beboeting krachtens het eerste lid, 2° en 3°.
De maximale boete bedraagt 10 euro per m® beschermd volume dat nieuw gebouwd wordt, gerenoveerd wordt of een functiewijziging ondergaat en bedraagt niet meer dan 20.000 euro.
Het VEKA vestigt de administratieve geldboete pas als de totale administratieve geldboete die opgelegd wordt op basis van dit artikel, ten minste 250 euro bedraagt.
```

### flemish-energy-decree-2009 p-f50126bd0cf867a5c1ac8b6c (context by lk-58d38ec8-dd4f-4f4d-9888-b791b7134ad6)

```text
§ 2. Voor EPB-aangiften met betrekking tot gebouwen waarvan de startverklaring in 2006 werd ingediend, bedraagt de administratieve geldboete slechts de helft van het bedrag dat op basis van § 1, eerste lid, is verschuldigd, met een minimum van 250 euro.
```

### flemish-energy-decree-2009 p-60fe4db55083fa2bcfd7bdaf (context by lk-59d74758-68d9-4ad3-b7bd-ac93a79e3d3a)

```text
§ 2. Als zou blijken dat de eigenaar of gebruiker van een gebouw die krachtens artikel 11.2.1, § 1, eerste lid, over een energieprestatiecertificaat moet beschikken, niet over een geldig energieprestatiecertificaat beschikt, legt het VEKA hem, op voorwaarde dat de eigenaar of gebruiker werd gehoord of naar behoren werd opgeroepen, een administratieve geldboete op die niet lager is dan 500 euro, en niet hoger dan 5.000 euro.
Het VEKA kan een nieuwe termijn vastleggen waarbinnen de op grond van artikel 11.2.1, §1, eerste lid, vastgestelde verplichting alsnog moet worden nageleefd.
Als de eigenaar of gebruiker van het gebouw bij het verstrijken van de termijn, vermeld in het tweede lid, nog steeds in gebreke blijft, legt het VEKA hem een nieuwe administratieve geldboete op als bedoeld in het eerste lid. Het VEKA legt ook een nieuwe termijn vast waarbinnen de betreffende verplichting alsnog moet worden nageleefd. Deze procedure wordt herhaald tot aan de op grond van artikel 11.2.1, §1, eerste lid, vastgestelde verplichting is voldaan.
```

### flemish-energy-decree-2009 p-98d31684e3ee09b60910b22c (cited by lk-59d74758-68d9-4ad3-b7bd-ac93a79e3d3a)

```text
§ 3. Als bij toepassing van artikel 11.2.2 blijkt dat de eigenaar geen geldig energieprestatiecertificaat aan de koper heeft overgedragen of aan de huurder of de houder van een zakelijk recht ter beschikking gesteld heeft, en de betrokkene werd gehoord of naar behoren werd opgeroepen, legt het VEKA hem een administratieve geldboete op die niet lager is dan 500 euro, en niet hoger dan 5.000 euro.
Die administratieve geldboete kan niet worden gecumuleerd met de sanctie vermeld in § 2.
§ 3/1. Als bij de controle blijkt dat voor een te koop of te huur gesteld gebouw, of voor een gebouw waarop een zakelijk recht wordt gevestigd, waarvoor een energieprestatiecertificaat beschikbaar dient te zijn, de gegevens, vermeld in artikel 11.2.1, §3, eerste lid, niet worden vermeld in de publiciteit die wordt gemaakt, of indien het vermelde label of energiescore, het vermelde aandeel hernieuwbare energie of het label dat op basis daarvan bepaald is, het vermelde adres van het gebouw of de vermelde unieke code van het energieprestatiecertificaat niet met het inspectieprotocol overeenstemt, kan het VEKA de eigenaar of gebruiker een administratieve geldboete opleggen, die niet lager mag zijn dan 500 euro, noch hoger dan 5.000 euro.
In afwijking van het eerste lid legt het VEKA een administratieve geldboete op aan de opdrachthouder, lasthebber of gevolmachtigde als de eigenaar of gebruiker die opdrachthouder, lasthebber of gevolmachtigde gebruikte in het kader van het te koop of te huur stellen van het gebouw. De voormelde administratieve geldboete is niet lager dan 750 euro en niet hoger dan 5000 euro.
Die administratieve geldboete kan voor de eigenaar of gebruiker niet worden gecumuleerd met de sanctie, vermeld in paragraaf 2 of 3.
§3/1/1. Als zou blijken dat de eigenaar, de houder van een zakelijk recht of de gebruiker van een gebouw dat krachtens artikel 11.2.1, §1, vierde lid, een
minimaal energieprestatielabel moet behalen, niet over een geldig energieprestatiecertificaat met het vereiste energielabel beschikt, legt het VEKA een administratieve geldboete op die niet lager dan 500 euro, en niet hoger dan 200.000 euro is, op voorwaarde dat de eigenaar of gebruiker is gehoord of naar behoren is opgeroepen.
Het VEKA legt ook een nieuwe termijn vast waarin de voormelde eigenaar of gebruiker alsnog over een geldig energieprestatiecertificaat met het vereiste energielabel moet beschikken.
Als de natuurlijke persoon of de rechtspersoon nog altijd in gebreke blijft als de termijn, vermeld in het tweede lid, is verstreken, kan het VEKA hem of haar een nieuwe administratieve geldboete opleggen als vermeld in het eerste lid. Het VEKA legt ook een nieuwe termijn vast waarin de verplichting, vermeld in het eerste lid, alsnog moet worden nageleefd. De voormelde procedure wordt herhaald tot aan de op grond van artikel 11.2.1, §1, vierde lid, vastgestelde verplichting is voldaan.
Die administratieve geldboete kan niet worden gecumuleerd met de sancties, vermeld in paragraaf 2 of artikel 13.4.9/1.
§ 3/2. Indien blijkt dat de instrumenterende ambtenaar of een derde de hem op grond van artikel 11.2.2, § 3, opgelegde verplichtingen niet heeft nageleefd, en de betrokkene werd gehoord of naar behoren opgeroepen, dan kan het VEKA hem een administratieve geldboete opleggen die niet lager is dan 250 euro en niet hoger dan 5000 euro.
```

### flemish-energy-decree-2009 p-11dcd52568b9b8585b8b35a9 (context by lk-59d74758-68d9-4ad3-b7bd-ac93a79e3d3a)

```text
§ 4. De procedure in artikel 13.4.8 is van overeenkomstige toepassing.
```

### flemish-energy-decree-2009 p-4841577d094613b2564379a4 (context by lk-5a223d86-cac7-40f0-9140-6c8c90be7ecb)

```text
§ 1. Het VEKA houdt een energieprestatiedatabank bij. Het VEKA ziet erop toe dat regelmatig bijgewerkte lijsten met geregistreerde verslaggevers ter beschikking worden gesteld.
```

### flemish-energy-decree-2009 p-214b4d1298619976687b3c3d (cited by lk-5a223d86-cac7-40f0-9140-6c8c90be7ecb)

```text
§ 2. De Vlaamse Regering bepaalt welke gegevens uit de melding, de aanvraag voor de omgevingsvergunning voor stedenbouwkundige handelingen en de omgevingsvergunning voor stedenbouwkundige handelingen door de overheid die de omgevingsvergunning voor stedenbouwkundige handelingen heeft verleend, elektronisch worden bijgehouden. Iedere overheid die bevoegd is om omgevingsvergunningen voor stedenbouwkundige handelingen te verlenen of meldingen te registreren, bezorgt het VEKA maandelijks en elektronisch een lijst van de gemelde, vergunde, geschorste en vernietigde gestarte en voltooide werken, wijzigingen of handelingen waarvoor EPB-eisen gelden. Deze gegevens worden opgenomen in de energieprestatiedatabank. De Vlaamse Regering legt vast in welke vorm die gegevens uitgewisseld worden.
Wanneer de gemeente strengere eisen vastlegt, als bedoeld in artikel 11.1.1, § 1/1, dan vermeld zij op de lijst, vermeld in het eerste lid, tevens voor welke stedenbouwkundige vergunningen deze strengere eisen van toepassing zijn.
Elke aangifteplichtige of verslaggever, woonachtig of met zetel in België, wordt in de energieprestatiedatabank uniek geïdentificeerd aan de hand van het ondernemingnummer, het rijksregisternummer of het vreemdelingennummer. De Vlaamse Regering kan voor aangifteplichtigen of verslaggevers die niet woonachtig zijn of een zetel hebben in België een alternatieve identificatiemethode vastleggen. De Vlaamse Regering bepaalt de manier waarop deze gegevens in de energieprestatiedatabank worden opgenomen.
In de energieprestatiedatabank worden de documenten, vermeld in artikel 11.1.13, opgenomen en bijgehouden. De Vlaamse Regering zal tevens bepalen welke individuele stavingstukken hierbij in dit kader door de verslaggever worden ingediend en die in de energieprestatiedatabank worden bijgehouden. Het VEKA is verantwoordelijk voor de verwerking van de persoonsgegevens. De stavingstukken worden gedurende een periode van tien jaar bewaard.
De gegevens in de energieprestatiedatabank, met uitzondering van de individuele stavingstukken zoals bepaald door de Vlaamse Regering, zijn alleen toegankelijk voor de diensten van de Vlaamse overheid en de betrokken vergunningverlenende overheid. De verslaggever en de aangifteplichtige hebben alleen toegang tot de gegevens van hun eigen dossiers. De Vlaamse Regering bepaalt tot welke delen van de EPB-aangifte de eigenaar van het gebouw, die geen aangifteplichtige is, toegang heeft. De netbeheerder of zijn werkmaatschappij heeft in het kader van de uitvoering van de hun door of krachtens dit decreet opgelegde openbaredienstverplichtingen toegang tot de energieprestatiedatabank. De Vlaamse Regering bepaalt nadere voorwaarden betreffende welke gegevens worden vrijgegeven en de wijze waarop deze worden vrijgegeven.
In afwijking van het vijfde lid kan het VEKA in het kader van statistische en wetenschappelijke onderzoeksdoeleinden geanonimiseerde gegevens uit de energieprestatiedatabank, al dan niet gekoppeld aan de geanonimiseerde gegevens van andere databanken van de Vlaamse of federale overheid, de netbeheerder of zijn werkmaatschappij, ter beschikking stellen van belanghebbende instanties. Het VEKA bepaalt onder welke voorwaarden die gegevens mogen worden gebruikt.
In het kader van monitoring van de energieprestaties van gebouwen kan het VEKA de gegevens uit de energieprestatiedatabank koppelen aan de beschikbare gegevens bij andere databanken van de Vlaamse of federale overheid, bij de netbeheerder of zijn werkmaatschappij. Nadat die gegevens gekoppeld zijn worden die gegevens geanonimiseerd. Ze zijn in geen geval herleidbaar tot een identificeerbare natuurlijke persoon.
```

### flemish-energy-decree-2009 p-4950db1090c4ccea0d54718a (context by lk-5a223d86-cac7-40f0-9140-6c8c90be7ecb)

```text
§ 1. De Vlaamse Regering regelt de uitbouw en het beheer van een gecentraliseerde databank, hierna het energiedataplatform te noemen. De databank heeft de volgende doelstellingen:
1° de voorbereiding van het Vlaamse energie- en klimaatbeleid ondersteunen en dat beleid monitoren en evalueren;
2° het energierapport uitwerken;
3° aan de rapporteringsvereisten inzake energie en klimaat voldoen die in de federale, gewestelijke en Europese regelgeving zijn opgenomen;
4° de Vlaamse en Europese doelstellingen inzake energie- en klimaatbeleid opvolgen;
5° data ter beschikking stellen voor energie- en klimaatmodellen, scenarioberekeningen en geografische toepassingen;
6° data ter beschikking stellen voor communicatie en sensibilisering;
7° data voor beleidsmatig wetenschappelijk onderzoek rond energie en klimaat aanleveren;
8° informatievragen van derden rond energie en klimaat beantwoorden.
```

### flemish-energy-decree-2009 p-ae08539b4afa946bf68373d8 (context by lk-5adfac94-4fe9-4ad8-bc0d-1741d9e40cf1)

```text
§ 2. De tegemoetkomingen die ter uitvoering van deze titel worden toegekend aan kleine of middelgrote ondernemingen, kunnen maximaal 50 % van de in aanmerking komende kosten bedragen.
Als de onderneming een grote onderneming is, kunnen die tegemoetkomingen maximaal 40 % van de in aanmerking komende kosten bedragen.
De Vlaamse Regering past die maximumpercentages aan overeenkomstig de percentages die opgenomen zijn in de Europese kaderregeling inzake staatssteun ten behoeve van het milieu.
Alleen de extra investeringen die noodzakelijk zijn voor het verwezenlijken van de milieudoeleinden worden in aanmerking genomen, exclusief de voordelen van een eventuele capaciteitsverhoging, de kostenbesparingen gedurende de eerste vijf jaar van de gebruiksduur van de investeringen en de extra bijproducten gedurende diezelfde periode. Gestrande kosten komen niet in aanmerking.
```

### flemish-energy-decree-2009 p-2810816b518b890a08cd77e2 (cited by lk-5adfac94-4fe9-4ad8-bc0d-1741d9e40cf1)

```text
Internationale organisaties en Europese instellingen die op basis van een zetelakkoord of een verdrag in België van belastingen op hun officieel gebruik zijn vrijgesteld, en die in de loop van het heffingsjaar volgens het toegangsregister titularis waren van een afnamepunt als vermeld in artikel 14.1.1, worden vrijgesteld van de heffing, vermeld in deze titel.
De organisaties en instellingen, vermeld in het eerste lid, kunnen bij de toegangshouder van het afnamepunt de terugbetaling vragen van de bij hen, conform artikel 14.2.2, § 1, door de toegangshouder van het afnamepunt geïnde bedragen. Indien die toegangshouder dat bedrag op basis van de procedure, vermeld in artikel 14.2.2, § 2, al ten gunste van het Energiefonds heeft doorgestort, dan wordt het verschil door hem in mindering gebracht van het bedrag van de heffing dat de toegangshouder op de volgende vervaldatum moet storten.
De Vlaamse Regering kan nadere regels vastleggen met betrekking tot de procedure voor de teruggave of verrekening, vermeld in het tweede lid.
```

### flemish-energy-decree-2009 p-504bc532561cc058cf0dbe8c (context by lk-5adfac94-4fe9-4ad8-bc0d-1741d9e40cf1)

```text
§ 1. Tenzij dit decreet in een specifieke toezichthouder voorziet, worden de personeelsleden die bevoegd zijn om toezicht uit te oefenen op de naleving van de bepalingen van dit decreet en de uitvoeringsbesluiten ervan en om de niet-naleving hiervan vast te stellen in een verslag van vaststelling, aangeduid door de Vlaamse Regering.
```

### flemish-energy-decree-2009 p-1b9bf07febef307ac233e18d (context by lk-5c0db9eb-6ef6-48bd-85d3-012799bd2550)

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

### flemish-energy-decree-2009 p-e21e2ce9d5e5c222a032ef91 (cited by lk-5c0db9eb-6ef6-48bd-85d3-012799bd2550)

```text
§ 1. Iedere persoon die in het jaar n-1 geregistreerd stond als toegangshouder in het toegangsregister van een elektriciteitsdistributienetbeheerder, een beheerder van een gesloten distributienet, de beheerder van het plaatselijk vervoernet van elektriciteit of transmissienetbeheerder, op een afnamepunt in het Vlaamse Gewest, en geen netbeheerder is, is verplicht jaarlijks, uiterlijk op 31 oktober van het jaar n, bij de Vlaamse Nutsregulator het aantal warmtekrachtcertificaten in te dienen dat bepaald wordt met toepassing van § 2.
```

### flemish-energy-decree-2009 p-cbfa908e395a77df7fdf3e81 (context by lk-5c0db9eb-6ef6-48bd-85d3-012799bd2550)

```text
§ 2. Het aantal warmte-krachtcertificaten dat in een bepaald jaar n moet worden ingediend, wordt vastgesteld met de formule :
Cw = W x Ev, waarbij :
Cw gelijk is aan het aantal in het jaar n in te dienen warmte-krachtcertificaten door een bepaalde toegangshouder; W gelijk is aan :
1° 0,0119 als het jaar n gelijk is aan 2006;
2° 0,0216 als het jaar n gelijk is aan 2007;
3° 0,0296 als het jaar n gelijk is aan 2008;
4° 0,0373 als het jaar n gelijk is aan 2009;
5° 0,0439 als het jaar n gelijk is aan 2010;
6° 0,0490 als het jaar n gelijk is aan 2011;
7° 0,0760 als het jaar n gelijk is aan 2012;
8° 0,086 als het jaar n gelijk is aan 2013;
9° 0,098 als het jaar n gelijk is aan 2014;
10° 0,105 als het jaar n gelijk is aan 2015;
11° 0,112 als het jaar n gelijk is aan 2016;
12° 0,112 als het jaar n gelijk is aan 2017;
13° 0,112 als het jaar n gelijk is aan 2018;
14° 0,112 als het jaar n gelijk is aan 2019 tot en met 2024;
15° 0,14 als het jaar n gelijk is aan 2025 tot en met 2031
Ev gelijk is aan de totale hoeveelheid elektriciteit, uitgedrukt in MWh die in het jaar n-1 afgenomen werd op afnamepunten in het Vlaamse Gewest waarop de betrokken persoon geregistreerd stond als toegangshouder in het toegangsregister van de betrokken elektriciteitsdistributienetbeheerder, beheerder van een gesloten distributienet, beheerder van het plaatselijke vervoernet van elektriciteit of transmissienetbeheerder. Daarbij wordt de afname per afnamepunt beperkt tot de afname tijdens de periode waarin de betrokken persoon geregistreerd stond als toegangshouder.
Wanneer een bandingfactor wordt vastgelegd voor een warmte-krachtinstallatie met een nominaal elektrisch vermogen van meer dan 50 MW, wordt het aantal in te dienen warmte-krachtcertificaten geëvalueerd en eventueel verhoogd door de Vlaamse Regering.
```

### flemish-energy-decree-2009 p-c90751201ba1784f477f062a (context by lk-5f3be377-5d1e-4ac7-8b09-02491adcdbef)

```text
Tegen de beslissingen die de Vlaamse Nutsregulator met toepassing van titel IV, hoofdstuk I, afdeling XII, heeft genomen, en die op de dag van de inwerkingtreding van dit artikel niet definitief waren, loopt een nieuwe beroepstermijn van 30 dagen vanaf diezelfde dag.
```

### flemish-energy-decree-2009 p-1d7d8c58635f0bc99009c218 (cited by lk-5f3be377-5d1e-4ac7-8b09-02491adcdbef)

```text
In afwijking van artikel 14.1.1 wordt het geheel van afnamepunten waarvoor bij de Vlaamse Nutsregulator op 1 januari 2018 al een aanvraag tot goedkeuring als een gesloten distributienet lopende is, behandeld conform artikel 14.1.1, § 2, tweede lid, op voorwaarde dat tegen uiterlijk 1 januari 2021 over deze aanvraag een gunstige beslissing valt.
In afwijking van artikel 14.1.1 wordt het geheel van afnamepunten waarvoor bij de daartoe bevoegde federale overheidsdienst op 1 januari 2018 al een aanvraag tot goedkeuring als een gesloten industrieel net, vermeld in artikel 2, 41°, van de federale Elektriciteitswet, lopende is, behandeld conform artikel 14.1.1, § 2, tweede lid, op voorwaarde dat tegen uiterlijk 1 januari 2021 over deze aanvraag een gunstige beslissing valt.
Indien de afnamepunten, vermeld in het eerste en tweede lid, op 1 januari 2021 echter geen deel uitmaken van een goedgekeurd gesloten distributienet of een goedgekeurd gesloten industrieel net, dan worden zij alsnog voor de periode vanaf 1 januari 2018 tot en met 31 december 2020 belast conform artikel 14.1.1, § 2, eerste lid, en dit aan het tarief, vermeld in artikel 14.1.2, die voor de desbetreffende maandelijkse periodes van toepassing was. In afwijking van artikel 14.2.2 zorgt de Vlaamse Belastingdienst in dat geval tegen uiterlijk 1 juli 2021 voor een bijkomende aanslag. De Vlaamse Regering kan nadere regels vastleggen voor de gegevensoverdracht van de toegangshouders en de netbeheerders aan de Vlaamse Belastingdienst voor de correcte toepassing van dit artikel.
```

### flemish-energy-decree-2009 p-49041fa4362dc9863743682a (context by lk-5f3be377-5d1e-4ac7-8b09-02491adcdbef)

```text
De leveranciers die actief zijn in het Vlaamse Gewest en die op de dag van inwerkingtreding van artikel 4.3.1, § 1, eerste lid, van dit decreet, zoals gewijzigd bij het decreet van 26 april 2019 tot wijziging van het Energiedecreet van 8 mei 2009, wat betreft de uitrol van digitale meters en tot wijziging van artikel 7.1.1, 7.1.2 en 7.1.5 van hetzelfde decreet, nog geen leveringsvergunning van de Vlaamse Nutsregulator zouden hebben, krijgen bij wijze van overgangsregeling zes maanden de tijd vanaf de dag van inwerkingtreding van voormeld artikel om een leveringsvergunning van de Vlaamse Nutsregulator te verkrijgen.
```

### flemish-energy-decree-2009 p-1a7789a63506edeb9833e0b6 (context by lk-5fa4d5ba-eaeb-4bc7-a62b-204e5e2e2f9b)

```text
§ 5. De netbeheerder kan de uitbetaling schorsen van de minimumsteun, bedoeld in § 1 en § 3, aan installaties, aangesloten op zijn net of op gesloten distributienetten, gekoppeld aan zijn net, indien deze niet voldoen aan de verplichtingen, opgelegd in of krachtens de technische reglementen, vermeld in artikel 4.2.1, tot alsnog aan deze verplichtingen wordt voldaan.
```

### flemish-energy-decree-2009 p-0004450c0e9527c825bd82c5 (cited by lk-5fa4d5ba-eaeb-4bc7-a62b-204e5e2e2f9b)

```text
§ 1. De netbeheerders kennen een minimumsteun toe voor de productie van elektriciteit die is opgewekt in kwalitatieve warmte-krachtinstallaties die aangesloten zijn op hun net en op gesloten distributienetten, gekoppeld aan hun net, voor zover de producent zelf daarom verzoekt. Als bewijs van zijn productie van elektriciteit uit kwalitatieve warmte-krachtkoppeling draagt de producent het overeenstemmende aantal warmte-krachtcertificaten over aan de betrokken netbeheerder.
Een warmte-krachtcertificaat kan maar eenmaal aan een netbeheerder worden overgedragen. Er kan geen steun worden verleend voor elektriciteit uit kwalitatieve warmte-krachtkoppeling waarvoor het betreffende warmtekrachtcertificaat niet kan worden aanvaard in het kader van artikel 7.1.11. Er kan geen steun meer worden verleend als het warmte-krachtcertificaat op het moment van het aanbieden aan de netbeheerder nog minder dan twaalf maanden geldig is.
De minimumsteun bedraagt 27 euro per overgedragen warmte-krachtcertificaat. Voor installaties in gebruik genomen vanaf 1 januari 2012 en met startdatum voor 1 januari 2013 bedraagt de minimumsteun 31 euro per overgedragen warmte-krachtcertificaat. Aan installaties met startdatum vanaf 1 januari 2013 wordt een minimumsteun gegeven van 31 euro per overgedragen warmte-krachtcertificaat dat werd toegekend met toepassing van artikel 7.1.2, § 2.
De verplichting, vermeld in het eerste lid, geldt voor warmte-krachtinstallaties waarvoor de certificatenaanvraag werd ingediend na 30 juni 2006 en loopt over een periode van tien jaar vanaf de datum van indienstneming van de warmte-krachtinstallatie. Voor installaties die een startdatum vanaf 1 januari 2013 hebben, loopt de verplichting tot het einde van de periode waarin warmte-krachtcertificaten worden toegekend.
```

### flemish-energy-decree-2009 p-b80aa551566400ce8ca12b07 (context by lk-5fa4d5ba-eaeb-4bc7-a62b-204e5e2e2f9b)

```text
§ 2. De netbeheerders brengen minstens één keer per jaar warmte-krachtcertificaten die aan hen werden overgedragen op de markt om de kosten die verbonden zijn aan de verplichting, vermeld in paragraaf 1, te recupereren. De Vlaamse Nutsregulator zorgt voor de transparantie en de regulariteit van de verkoop van die warmtekrachtcertificaten door de netbeheerders. De Vlaamse Regering kan nadere regels bepalen betreffende de manier waarop, de voorwaarden waaronder en het tijdsbestek waarbinnen de netbeheerder de certificaten terug op de markt brengt.
De lijsten van de overgedragen warmte-krachtcertificaten en van de warmte-krachtcertificaten die door de netbeheerders op de markt werden gebracht, worden maandelijks door de netbeheerders aan de Vlaamse Nutsregulator meegedeeld.
Vanaf het jaar 2010 verrekenen de netbeheerders, met uitzondering van de netbeheerder die overeenkomstig de federale Elektriciteitswet ook als transmissienetbeheerder is aangeduid, jaarlijks in het jaar n onderling de meerkosten van de verplichting, vermeld in paragraaf 1, in verhouding tot de hoeveelheden verdeelde elektriciteit in het jaar n-1. De te verdelen kosten worden per netbeheerder beperkt tot een percentage van het distributiebudget, dat overeenstemt met het aandeel dat de kosten van de verplichting voor alle betrokken netbeheerders samen vertegenwoordigt in het totale distributiebudget, plus 5 %.
Vanaf het jaar 2015 verrekenen de netbeheerders, met uitzondering van de netbeheerder die overeenkomstig de federale Elektriciteitswet ook als transmissienetbeheerder is aangeduid, jaarlijks in het jaar n onderling de kosten van de verplichting, vermeld in paragraaf 1, in verhouding tot de hoeveelheden verdeelde elektriciteit in het jaar n-1.
```

