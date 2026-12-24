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
  "seconds": 13.6,
  "detail": "run by the remote factory executor at 4d9d48529667849e6af19d5f70baf5616283d6ae"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.8,
  "detail": "run by the remote factory executor at 4d9d48529667849e6af19d5f70baf5616283d6ae"
 }
]
```

## lk-4ec02145-37f6-4e98-b314-e0fbd685a999

- inputSha256: `cfcfce6bf2b20aa9368c0803475107251ffbbaeeed36bd9e0e5c5a076b25285c`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-1d5a7db94426f6be2a769d04 (context), flemish-energy-decree-2009/p-038f77b021a70c7b45a68ea0 (cited), flemish-energy-decree-2009/p-2b6fd0d3ae6c2299b1d87e95 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-4ec02145-37f6-4e98-b314-e0fbd685a999","kind":"reference","title":"Protected volume determination for missing or deficient EPB declaration","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-038f77b021a70c7b45a68ea0","versionId":"1490045","versionStart":"2023-12-17","quote":"1.9 Bepaling van het beschermd volume als de EPB-aangifte niet voldoet aan de voorwaarden voor de vorm en de inhoud of als de EPB-aangifte niet of laattijdig wordt ingediend."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-038f77b021a70c7b45a68ea0","versionId":"1490045","versionStart":"2023-12-17","quote":"Het beschermd volume wordt overgenomen uit de ingediende startverklaring met voorafberekening. Bij het ontbreken van de startverklaring wordt het beschermd volume berekend op basis van de vergunningsplannen of wordt het totaal volume van het gebouw overgenomen uit het statistisch formulier bij de stedenbouwkundige vergunning of het aanvraagformulier bij de omgevingsvergunning voor stedenbouwkundige handelingen. Als het gebouw verschillende EPB-eenheden omvat waarvoor een EPB-aangifte moet worden ingediend, wordt het volume per EPB-eenheid bepaald door het totaal volume van het gebouw forfaitair te verminderen met 10 % (ingenomen volume gemeenschappelijke delen) en daarna te delen door het aantal EPB-eenheden."}],"actor":{"text":"Authority calculating administrative fine for EPB declarant","evidenceIds":["e1","e2"]},"action":{"text":"Use protected volume from submitted start declaration with preliminary calculation; if absent calculate from permit plans or take total building volume from specified statistical or environmental-permit application form; for multiple EPB units requiring declaration determine per-unit volume by reducing total building volume by 10% and dividing by number of units.","evidenceIds":["e1","e2"]},"conditions":[{"text":"EPB declaration deficient in form or content, not submitted or submitted late.","evidenceIds":["e1","e2"]}],"quantities":[{"text":"10% flat reduction for common parts in multi-unit calculation.","evidenceIds":["e1","e2"]}],"limitations":["Annex part 1 section 1.9; verify source hierarchy and statutory sanction provisions.","Archived wording only; verify authentic publication, operative dates, cross-references, calculation notation, units and implementing provisions. Evidence extraction preserves flattened text, not mathematical layout. Independent legal and technical review required; not an executable rule."]}
```

## lk-51ab1ef0-d3d7-4e89-9009-8ed7661a753a

- inputSha256: `6bc958dea6649db74d32caa76fa744c6181e4f31378871d4e6b217219f3fc018`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-6013fb08782c53bab94bd319 (context), flemish-energy-decree-2009/p-3438f2c8ae1829df234f740a (cited), flemish-energy-decree-2009/p-61e16781b0dd0f7eda93262e (context)

```json
{"schemaVersion":"1.1.0","id":"lk-51ab1ef0-d3d7-4e89-9009-8ed7661a753a","kind":"obligation","title":"Direct energy line or pipe across site boundaries needs authorisation","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-3438f2c8ae1829df234f740a","versionId":"1507375","versionStart":"2025-01-01","quote":"De aanleg en het beheer van een directe lijn of een directe leiding die de grenzen van de eigen site overschrijdt om elektriciteit of aardgas te leveren, is alleen toegestaan na een voorafgaande toelating van de Vlaamse Nutsregulator."}],"actor":{"text":"Developer or operator of a direct electricity line or gas pipe crossing own-site boundaries.","evidenceIds":["e1"]},"action":{"text":"Obtain prior authorisation from the Flemish Utilities Regulator before construction or operation.","evidenceIds":["e1"]},"conditions":[{"text":"Direct line or pipe crosses the boundaries of the own site to supply electricity or natural gas.","evidenceIds":["e1"]}],"timing":[{"text":"Prior to construction or operation.","evidenceIds":["e1"]}],"limitations":["Article 4.5.1 §2; verify direct line definition, site limits, other paragraphs and technical rules.","Archived source wording only. Verify authentic publication, later amendments, effective dates, related provisions and actual applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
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

## lk-5fa4d5ba-eaeb-4bc7-a62b-204e5e2e2f9b

- inputSha256: `af945b40012af6468682646cb6094e676ecc2710057204fda3eef908e348f319`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-1a7789a63506edeb9833e0b6 (context), flemish-energy-decree-2009/p-0004450c0e9527c825bd82c5 (cited), flemish-energy-decree-2009/p-b80aa551566400ce8ca12b07 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-5fa4d5ba-eaeb-4bc7-a62b-204e5e2e2f9b","kind":"financial","title":"Cogeneration certificate minimum support conditions and rates","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-0004450c0e9527c825bd82c5","versionId":"1507394","versionStart":"2025-01-01","quote":"§ 1. De netbeheerders kennen een minimumsteun toe voor de productie van elektriciteit die is opgewekt in kwalitatieve warmte-krachtinstallaties die aangesloten zijn op hun net en op gesloten distributienetten, gekoppeld aan hun net, voor zover de producent zelf daarom verzoekt. Als bewijs van zijn productie van elektriciteit uit kwalitatieve warmte-krachtkoppeling draagt de producent het overeenstemmende aantal warmte-krachtcertificaten over aan de betrokken netbeheerder."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-0004450c0e9527c825bd82c5","versionId":"1507394","versionStart":"2025-01-01","quote":"Een warmte-krachtcertificaat kan maar eenmaal aan een netbeheerder worden overgedragen. Er kan geen steun worden verleend voor elektriciteit uit kwalitatieve warmte-krachtkoppeling waarvoor het betreffende warmtekrachtcertificaat niet kan worden aanvaard in het kader van artikel 7.1.11. Er kan geen steun meer worden verleend als het warmte-krachtcertificaat op het moment van het aanbieden aan de netbeheerder nog minder dan twaalf maanden geldig is."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-0004450c0e9527c825bd82c5","versionId":"1507394","versionStart":"2025-01-01","quote":"De minimumsteun bedraagt 27 euro per overgedragen warmte-krachtcertificaat. Voor installaties in gebruik genomen vanaf 1 januari 2012 en met startdatum voor 1 januari 2013 bedraagt de minimumsteun 31 euro per overgedragen warmte-krachtcertificaat. Aan installaties met startdatum vanaf 1 januari 2013 wordt een minimumsteun gegeven van 31 euro per overgedragen warmte-krachtcertificaat dat werd toegekend met toepassing van artikel 7.1.2, § 2."},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-0004450c0e9527c825bd82c5","versionId":"1507394","versionStart":"2025-01-01","quote":"De verplichting, vermeld in het eerste lid, geldt voor warmte-krachtinstallaties waarvoor de certificatenaanvraag werd ingediend na 30 juni 2006 en loopt over een periode van tien jaar vanaf de datum van indienstneming van de warmte-krachtinstallatie. Voor installaties die een startdatum vanaf 1 januari 2013 hebben, loopt de verplichting tot het einde van de periode waarin warmte-krachtcertificaten worden toegekend."}],"actor":{"text":"Network operator and qualifying cogeneration producer","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"Grant minimum support on producer request against certificate transfer for eligible connected installation; apply statutory cohort rates and support duration.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"Certificate application submitted after 30 June 2006; post-2012 start dates governed by certificate-award period.","evidenceIds":["e1","e2","e3","e4"]}],"exceptions":[{"text":"Only one transfer; no support where certificate unacceptable under article 7.1.11 or valid for less than twelve months when offered.","evidenceIds":["e1","e2","e3","e4"]}],"timing":[{"text":"Ordinarily ten years from commissioning; post-2012 start dates until end of certificate period.","evidenceIds":["e1","e2","e3","e4"]}],"quantities":[{"text":"Archived EUR 27 per certificate ordinarily; EUR 31 for stated 2012 cohort and qualifying post-2012 article 7.1.2 §2 certificates.","evidenceIds":["e1","e2","e3","e4"]}],"limitations":["Article 7.1.7.. Verify operative version, precise referenced conditions, implementing rules and project-specific classification. Historical dates, rates and support periods do not establish current eligibility. Where a schedule is cited, use exact source rows, not this summary.","Archived wording only; independent legal review required. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-60e6d09b-9478-4269-a4fa-f5815f5f00a9

- inputSha256: `3bb98f2c8cbdb10e904fa8d3be5c4d87cbabf5c34342f59644a3fae412c955dd`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-1d5a7db94426f6be2a769d04 (context), flemish-energy-decree-2009/p-038f77b021a70c7b45a68ea0 (cited), flemish-energy-decree-2009/p-2b6fd0d3ae6c2299b1d87e95 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-60e6d09b-9478-4269-a4fa-f5815f5f00a9","kind":"reference","title":"EPB declarant S-level deviation","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-038f77b021a70c7b45a68ea0","versionId":"1490045","versionStart":"2023-12-17","quote":"1.8. Afwijking bij niet-conformiteit met de EPB-eisen op het vlak van het S-peil"},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-038f77b021a70c7b45a68ea0","versionId":"1490045","versionStart":"2023-12-17","quote":"Als in de EPB-aangifte wordt opgegeven dat niet voldaan is aan een of meer eisen met betrekking tot het S-peil, wordt voor elke overschrijding de overeenkomstige afwijking op het vlak van het S-peil, uitgedrukt in kWh, als volgt bepaald:"},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-038f77b021a70c7b45a68ea0","versionId":"1490045","versionStart":"2023-12-17","quote":"(Saangifte-Seis)Abol,aangifte"},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-038f77b021a70c7b45a68ea0","versionId":"1490045","versionStart":"2023-12-17","quote":"Saangifte de in de EPB-aangifte vermelde waarde van het S-peil, in kWh/m²;"},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-038f77b021a70c7b45a68ea0","versionId":"1490045","versionStart":"2023-12-17","quote":"Seis de maximaal toegestane waarde van het S-peil voor de betreffende bestemming, in kWh/m²;"},{"id":"e6","sourceId":"flemish-energy-decree-2009","passageId":"p-038f77b021a70c7b45a68ea0","versionId":"1490045","versionStart":"2023-12-17","quote":"Abol,aangifte de in de EPB-aangifte vermelde equivalente boloppervlakte die hoort bij het betreffende S-peil, in m²."}],"actor":{"text":"Authority calculating administrative fine for EPB declarant","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"action":{"text":"Determine S-level exceedance deviation in kWh as declared minus maximum S-level multiplied by declared equivalent sphere area.","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"conditions":[{"text":"EPB declaration indicates one or more unmet S-level requirements.","evidenceIds":["e1","e2","e3","e4","e5","e6"]}],"limitations":["Annex part 1 section 1.8; verify original mathematical notation and applicable fine multiplier.","Archived wording only; verify authentic publication, operative dates, cross-references, calculation notation, units and implementing provisions. Evidence extraction preserves flattened text, not mathematical layout. Independent legal and technical review required; not an executable rule."]}
```

## lk-6198cbd3-00df-44c5-8244-23f09375d333

- inputSha256: `7edbb519a22d0b4cf2530eb63dc3febf1aa569bdcd3f51fbeb64e31846384b12`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-d8c556b93934b465a332278d (context), flemish-energy-decree-2009/p-0752401d8da4c1c0861dd5d2 (cited), flemish-energy-decree-2009/p-8855c8981be4759d9e9996f4 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-6198cbd3-00df-44c5-8244-23f09375d333","kind":"deadline","title":"Energy levy assessment roll and payment deadline","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-0752401d8da4c1c0861dd5d2","versionId":"1355429","versionStart":"2019-01-01","quote":"§ 1. Vóór 1 april van het jaar dat volgt op het heffingsjaar, wordt de heffing in het kohier ingeschreven en uitvoerbaar verklaard door de ambtenaar die de Vlaamse Regering daarvoor heeft aangewezen."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-0752401d8da4c1c0861dd5d2","versionId":"1355429","versionStart":"2019-01-01","quote":"Ter uitvoering van het kohier worden de aanslagbiljetten naar de heffingsplichtigen gestuurd. Deze aanslagbiljetten bevatten:"},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-0752401d8da4c1c0861dd5d2","versionId":"1355429","versionStart":"2019-01-01","quote":"7° de uiterste betaaldatum;"},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-0752401d8da4c1c0861dd5d2","versionId":"1355429","versionStart":"2019-01-01","quote":"8° de termijn waarin de belastingschuldige bezwaar kan indienen, de benaming en het adres van de entiteit van de Vlaamse administratie die bevoegd is om het bezwaar te ontvangen, en de formaliteiten die daarbij moeten worden nageleefd."},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-0752401d8da4c1c0861dd5d2","versionId":"1355429","versionStart":"2019-01-01","quote":"De heffingsplichtige moet de heffing betalen binnen twee maanden nadat het aanslagbiljet is verzonden."}],"actor":{"text":"Designated assessment official and levy payer","evidenceIds":["e1","e2","e3","e4","e5"]},"action":{"text":"Enter levy in assessment roll and declare enforceable; send assessment notice stating payment deadline and objection procedure; payer pays within statutory period.","evidenceIds":["e1","e2","e3","e4","e5"]},"timing":[{"text":"Roll before 1 April of following year; payment within two months after dispatch of notice.","evidenceIds":["e1","e2","e3","e4","e5"]}],"limitations":["Article 14.3.5 §1. Verify levy type, complete notice requirements and objection procedure.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-627f89d2-8d75-4af6-98ee-6dcf14602124

- inputSha256: `9392224cbb131b9527e94855a4ab87b6d0a621b7126e9e8b0a6459370fd24a11`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-1d857a2a62193a549d9658af (context), flemish-energy-decree-2009/p-a8d224bac3db9b96f610a209 (cited), flemish-energy-decree-2009/p-a33c1534206bd9495eacf3e0 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-627f89d2-8d75-4af6-98ee-6dcf14602124","kind":"reference","title":"Contractual relationships and connections of private distribution networks","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-a8d224bac3db9b96f610a209","versionId":"1175655","versionStart":"2011-08-26","quote":"De gebruikers van een privédistributienet hebben alleen met de beheerder van het privédistributienet een contractuele relatie, en niet met de distributienetbeheerder, de beheerder van het plaatselijk vervoersnet van elektriciteit, de transmissienetbeheerder of de beheerder van het vervoersnet waarop het privédistributienet aangesloten is."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-a8d224bac3db9b96f610a209","versionId":"1175655","versionStart":"2011-08-26","quote":"De distributienetbeheerder, de beheerder van het plaatselijk vervoersnet van elektriciteit, de transmissienetbeheerder of de beheerder van het vervoersnet heeft alleen met de beheerder van het privédistributienet aangesloten op zijn net een reglementaire of contractuele relatie, en niet met de gebruikers van dat privédistributienet."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-a8d224bac3db9b96f610a209","versionId":"1175655","versionStart":"2011-08-26","quote":"Het privédistributienet is op elk moment slechts via één aansluitingspunt verbonden met het distributienet, het plaatselijk vervoersnet van elektriciteit, het transmissienet of het vervoersnet, tenzij de betrokken beheerders toestemming verlenen voor een meervoudige verbinding."}],"actor":{"text":"Private distribution network operator and users; upstream network operator","evidenceIds":["e1","e2","e3"]},"action":{"text":"Maintain contractual relationships between private-network users and private-network operator, and between upstream operator and private-network operator; private network has only one upstream connection point at any time unless operators permit multiple connections.","evidenceIds":["e1","e2","e3"]},"exceptions":[{"text":"Multiple connections permitted with consent of relevant operators.","evidenceIds":["e1","e2","e3"]}],"quantities":[{"text":"One connection point unless permitted otherwise.","evidenceIds":["e1","e2","e3"]}],"limitations":["Article 4.7.2. Verify network classification and consent; distinguish private from closed distribution network.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-67e6ec08-178c-44ac-92be-b66c99ff6c5a

- inputSha256: `4deb7dcc09bfbd93f42db21619600298a63ba836ae5a4b469684ba9b243f0a48`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-dc0111287a8ad2bdcb606fa2 (context), flemish-energy-decree-2009/p-ac7b6205303a0c239b869569 (cited), flemish-energy-decree-2009/p-825cb6ff052f0bb67672f56b (context)

```json
{"schemaVersion":"1.1.0","id":"lk-67e6ec08-178c-44ac-92be-b66c99ff6c5a","kind":"financial","title":"Legacy renewable electricity certificate allocation","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-ac7b6205303a0c239b869569","versionId":"1490020","versionStart":"2023-12-17","quote":"§ 1. Wat betreft installaties met startdatum voor 1 januari 2013 en gelegen in het Vlaamse Gewest, wordt een groenestroomcertificaat toegekend aan de eigenaar van de productie-installatie of de natuurlijke persoon of rechtspersoon die daartoe door hem werd aangewezen, voor iedere 1 000 kWh elektriciteit die in de installatie wordt opgewekt uit hernieuwbare energiebronnen."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-ac7b6205303a0c239b869569","versionId":"1490020","versionStart":"2023-12-17","quote":"Een productie-installatie met startdatum voor 1 januari 2013 krijgt enkel groenestroomcertificaten gedurende de periode van tien jaar. Indien de installatie in aanmerking komt voor de minimumsteun, vermeld in artikel 7.1.6, en die periode langer is dan tien jaar, krijgt de installatie groenestroomcertificaten gedurende de periode dat de installatie in aanmerking komt voor de minimumsteun."}],"actor":{"text":"Owner of production installation or designated person","evidenceIds":["e1","e2"]},"action":{"text":"Receive one green electricity certificate per 1,000 kWh renewable electricity produced for covered legacy installation.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Start date before 1 January 2013; located in Flemish Region.","evidenceIds":["e1","e2"]}],"exceptions":[{"text":"Longer minimum-support period under article 7.1.6 applies instead if eligible.","evidenceIds":["e1","e2"]}],"timing":[{"text":"Ten years unless longer qualifying minimum-support period.","evidenceIds":["e1","e2"]}],"quantities":[{"text":"One certificate per 1,000 kWh.","evidenceIds":["e1","e2"]}],"limitations":["Article 7.1.1.. Verify operative version, precise referenced conditions, implementing rules and project-specific classification. Historical dates, rates and support periods do not establish current eligibility. Where a schedule is cited, use exact source rows, not this summary.","Archived wording only; independent legal review required. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-energy-decree-2009 p-1d5a7db94426f6be2a769d04 (context by lk-4ec02145-37f6-4e98-b314-e0fbd685a999, lk-60e6d09b-9478-4269-a4fa-f5815f5f00a9)

```text
1.7.8. Verlichting
Als in de EPB-aangifteaangifte gerapporteerd is dat er in een ruimte niet voldaan is aan de eis betreffende het maximaal equivalente specifiek geïnstalleerd vermogen voor verlichting, wordt de overeenkomstige afwijking op het vlak van het equivalente specifiek geïnstalleerd vermogen in die ruimte, uitgedrukt in W, op de volgende wijze bepaald:
(w equiv,rm r,aangifte - w equiv,rm r,max,eis) . Alight,net,aangift)
waarbij:
1° w equiv,rm r,aangifte : de waarde van het equivalente specifiek geïnstalleerd vermogen in de ruimte in kwestie die in de EPB-aangifte vermeld is, uitgedrukt in W;
2° w equiv,rm r,max,eis : het maximaal equivalente specifiek geïnstalleerd vermogen in de ruimte in kwestie, uitgedrukt in W;
3° Alight,net,aangifte: de netto vloeroppervlakte die in de EPB-aangifte vermeld is, uitgedrukt in m2, van de ruimte waarin het maximaal equivalente specifiek geïnstalleerd vermogen overschreden wordt.
1.7.9. Energieverbruiksmeters
Als in de EPB-aangifte opgegeven is dat niet voldaan is aan de eis betreffende de verplichte energieverbruiksmeters, is de overeenkomstige afwijking gelijk aan A inst,heat,net,aangifte, zoals bepaald in 1.7.1, in geval van warmteproductie en gelijk aan A inst,cool,net,aangifte zoals bepaald in 1.7.6 in geval van koeling.
1.7.10. Systemen van externe warmtelevering en andere opwekkers
Als in de EPB-aangifte gerapporteerd is dat niet voldaan is aan de eis betreffende de minimale systeemfactor, wordt de overeenkomstige afwijking op het vlak van de systeemfactor, uitgedrukt in m2, op de volgende wijze bepaald:
(fsys,eis - fsys,aangifte)". " Asys,heat,net,aangifte
waarbij:
1° fsys,eis : de minimaal vereiste waarde van de systeemfactor, (-);
2° fsys,aangifte : de waarde van de systeemfactor die in de EPB-aangifte vermeld is, (-);
3° Asys,heat,net,aangifte : de netto vloeroppervlakte die in de EPB-aangifte vermeld is en die bediend wordt door de verwarmingsinstallatie, uitgedrukt in m2. Dit is de som van de vloeroppervlaktes in m2 van alle ruimtes waarin minstens één warmteafgifte-element of inblaasmond van warme lucht aangesloten is op de verwarmingsinstallatie in kwestie.
1.7.11. Opwekkers voor centrale verwarming
Als in de EPB-aangifte gerapporteerd is dat niet voldaan is aan de eis betreffende het minimale installatierendement, wordt de overeenkomstige afwijking op het vlak van het installatierendement, uitgedrukt in m2, op de volgende wijze bepaald:
(ηinst,eis – ηinst,aangifte). Af,gross waarbij:
1° ηinst,eis: de minimaal vereiste waarde van het installatierendement, (-);
```

### flemish-energy-decree-2009 p-038f77b021a70c7b45a68ea0 (cited by lk-4ec02145-37f6-4e98-b314-e0fbd685a999, lk-60e6d09b-9478-4269-a4fa-f5815f5f00a9)

```text
2° ηinst,aangifte: de waarde van het installatierendement die in de EPB-aangifte vermeld is, (-);
3° Af,gross: de in de EPB-aangifte vermelde brutovloeroppervlakte, in m2.
1.8. Afwijking bij niet-conformiteit met de EPB-eisen op het vlak van het S-peil
Als in de EPB-aangifte wordt opgegeven dat niet voldaan is aan een of meer eisen met betrekking tot het S-peil, wordt voor elke overschrijding de overeenkomstige afwijking op het vlak van het S-peil, uitgedrukt in kWh, als volgt bepaald:
(Saangifte-Seis)Abol,aangifte
waarin:
Saangifte de in de EPB-aangifte vermelde waarde van het S-peil, in kWh/m²;
Seis de maximaal toegestane waarde van het S-peil voor de betreffende bestemming, in kWh/m²;
Abol,aangifte de in de EPB-aangifte vermelde equivalente boloppervlakte die hoort bij het betreffende S-peil, in m².
1.9 Bepaling van het beschermd volume als de EPB-aangifte niet voldoet aan de voorwaarden voor de vorm en de inhoud of als de EPB-aangifte niet of laattijdig wordt ingediend.
Het beschermd volume wordt overgenomen uit de ingediende startverklaring met voorafberekening. Bij het ontbreken van de startverklaring wordt het beschermd volume berekend op basis van de vergunningsplannen of wordt het totaal volume van het gebouw overgenomen uit het statistisch formulier bij de stedenbouwkundige vergunning of het aanvraagformulier bij de omgevingsvergunning voor stedenbouwkundige handelingen. Als het gebouw verschillende EPB-eenheden omvat waarvoor een EPB-aangifte moet worden ingediend, wordt het volume per EPB-eenheid bepaald door het totaal volume van het gebouw forfaitair te verminderen met 10 % (ingenomen volume gemeenschappelijke delen) en daarna te delen door het aantal EPB-eenheden.
```

### flemish-energy-decree-2009 p-2b6fd0d3ae6c2299b1d87e95 (context by lk-4ec02145-37f6-4e98-b314-e0fbd685a999, lk-60e6d09b-9478-4269-a4fa-f5815f5f00a9)

```text
2 Administratieve geldboeten voor de verslaggever
2.1 Afwijking door niet correct te rapporteren op het vlak van thermische isolatie
2.1.1 Afwijking door niet correct te rapporteren op het vlak van de thermische isolatie van constructie-elementen
Als bij controle de vastgestelde waarde van de warmtedoorgangscoëfficiënt van een of meer constructie-elementen groter blijkt dan in de EPB-aangifte is vermeld, wordt voor elke overschrijding de afwijking op het vlak van thermische isolatie, uitgedrukt in W/K, als volgt bepaald:
(Uvaststelling - Uaangifte)Avaststelling
Waarin:
Uvaststelling de bij controle vastgestelde waarde van de warmtedoorgangscoëfficiënt, in W/m2K;
Uaangifte de in de EPB-aangifte vermelde waarde van de warmtedoorgangscoëfficiënt van het betreffende constructie-element, in W/m2K;
Avaststelling de bij controle vastgestelde oppervlakte van het betreffende constructie-element, in m2.
Als bij controle de vastgestelde waarde van de warmteweerstand van een of meer constructie-elementen kleiner blijkt dan in de EPB-aangifte is vermeld, wordt voor elk dergelijk constructie-element de afwijking op het vlak van thermische isolatie, uitgedrukt in W/K, als volgt bepaald:
(1/Rvaststelling - 1/Raangifte)Aaangifte
Waarin:
Rvaststelling de bij controle vastgestelde waarde van de warmteweerstand van het betreffende constructie-element, in m2K/W;
Raangifte de in de EPB-aangifte vermelde waarde van de warmteweerstand van het betreffende constructie-element, in m2K/W;
Aaangifte de in de EPB-aangifte vermelde oppervlakte van het betreffende constructie-element, uitgedrukt in m2.
2.1.2 Afwijking door niet correct te rapporteren op het vlak van de globale thermische isolatie (K-peil)
Als bij controle de vastgestelde waarde van het K-peil voor een of meer bestemmingen groter blijkt dan in de EPB-aangifte is vermeld, wordt voor elke overschrijding de afwijking op het vlak van thermische isolatie, uitgedrukt in W/K, als volgt bepaald:
0.01(Kvaststelling - Kaangifte)AT, vaststelling
Waarin:
Kvaststelling de bij controle vastgestelde waarde van het K-peil;
```

### flemish-energy-decree-2009 p-6013fb08782c53bab94bd319 (context by lk-51ab1ef0-d3d7-4e89-9009-8ed7661a753a)

```text
§ 1. De aanleg en het beheer van een directe lijn of een directe leiding die de grenzen van de eigen site niet overschrijdt om elektriciteit of aardgas te leveren, is altijd toegelaten.
De beheerder van de directe lijn of directe leiding, vermeld in het eerste lid, meldt elektronisch binnen de dertig dagen volgende op de ingebruikname dat die directe lijn of directe leiding in gebruik werd genomen en de ligging ervan:
1° aan de Vlaamse Nutsregulator wanneer het eilandwerking betreft. De Vlaamse Nutsregulator stelt daarvoor een meldingsformulier ter beschikking op zijn website;
2° aan de netbeheerder op wiens net de afnemer van die directe lijn is aangesloten. De netbeheerder stelt daarvoor een meldingsformulier ter beschikking op zijn website. De netbeheerder stelt de ontvangen gegevens op eerste vraag ter beschikking aan de Vlaamse Nutsregulator.
```

### flemish-energy-decree-2009 p-3438f2c8ae1829df234f740a (cited by lk-51ab1ef0-d3d7-4e89-9009-8ed7661a753a)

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

### flemish-energy-decree-2009 p-61e16781b0dd0f7eda93262e (context by lk-51ab1ef0-d3d7-4e89-9009-8ed7661a753a)

```text
§ 3. Als de aanleg van een directe lijn of een directe leiding de eigen site overschrijdt en als het openbaar domein of een gemeenteweg daarbij wordt doorkruist, zijn de procedure en de voorwaarden, vermeld in artikel 4.1.27 en artikel 4.1.28, van overeenkomstige toepassing. De beheerder van de directe lijn of de directe leiding kan de procedure pas starten als hij de toelating van de Vlaamse Nutsregulator, vermeld in paragraaf 2, gekregen heeft.
```

### flemish-energy-decree-2009 p-dc0111287a8ad2bdcb606fa2 (context by lk-56143df6-ea03-4c15-8497-a063fcaeabde, lk-67e6ec08-178c-44ac-92be-b66c99ff6c5a)

```text
§ 3. De Vlaamse Regering kan nadere regels bepalen voor de na te leven voorwaarden, de dossiersamenstelling en de te volgen procedure.
```

### flemish-energy-decree-2009 p-ac7b6205303a0c239b869569 (cited by lk-56143df6-ea03-4c15-8497-a063fcaeabde, lk-67e6ec08-178c-44ac-92be-b66c99ff6c5a)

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

### flemish-energy-decree-2009 p-825cb6ff052f0bb67672f56b (context by lk-56143df6-ea03-4c15-8497-a063fcaeabde, lk-67e6ec08-178c-44ac-92be-b66c99ff6c5a)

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

### flemish-energy-decree-2009 p-d8c556b93934b465a332278d (context by lk-6198cbd3-00df-44c5-8244-23f09375d333)

```text
Het tarief van de heffing, vermeld in artikel 14.3.1, bedraagt:
1° voor een directe lijn die de grenzen van de eigen site overschrijdt en waar de afnemer aangesloten is op laagspanning: 53,83 euro per geïnjecteerd megawattuur;
2° voor een directe lijn die de grenzen van de eigen site overschrijdt en waar de afnemer aangesloten is op middenspanning: 5,95 euro per geïnjecteerd megawattuur;
3° voor een directe lijn die de grenzen van de eigen site overschrijdt en waar de afnemer aangesloten is op hoogspanning of in eilandwerking is: 0,36 euro per geïnjecteerd megawattuur.
Indien de afnemer, vermeld in het eerste lid, op diens eigen site echter aangesloten is op meerdere spanningsniveaus, dan wordt het tarief gehanteerd dat behoort tot het hoogste spanningsniveau waarop deze is aangesloten.
```

### flemish-energy-decree-2009 p-0752401d8da4c1c0861dd5d2 (cited by lk-6198cbd3-00df-44c5-8244-23f09375d333)

```text
§ 1. Vóór 1 april van het jaar dat volgt op het heffingsjaar, wordt de heffing in het kohier ingeschreven en uitvoerbaar verklaard door de ambtenaar die de Vlaamse Regering daarvoor heeft aangewezen.
De kohieren bevatten op straffe van nietigheid:
1° de naam van de heffingsplichtige;
2° de verwijzing naar dit decreet;
3° het heffingsjaar;
4° de berekening en het bedrag van de verschuldigde heffing;
5° de datum van uitvoerbaarverklaring;
6° de handtekening van de ambtenaar die ermee belast is het kohier uitvoerbaar te verklaren.
Ter uitvoering van het kohier worden de aanslagbiljetten naar de heffingsplichtigen gestuurd. Deze aanslagbiljetten bevatten:
1° de verzendingsdatum;
2° de datum van uitvoerbaarverklaring van het kohier;
3° het kohierartikel;
4° het heffingsjaar;
5° de grondslag van de belasting;
6° het te betalen bedrag en de berekeningswijze ervan;
7° de uiterste betaaldatum;
8° de termijn waarin de belastingschuldige bezwaar kan indienen, de benaming en het adres van de entiteit van de Vlaamse administratie die bevoegd is om het bezwaar te ontvangen, en de formaliteiten die daarbij moeten worden nageleefd.
De heffingsplichtige moet de heffing betalen binnen twee maanden nadat het aanslagbiljet is verzonden.
```

### flemish-energy-decree-2009 p-8855c8981be4759d9e9996f4 (context by lk-6198cbd3-00df-44c5-8244-23f09375d333)

```text
§ 2. Binnen een termijn van drie maanden nadat het aanslagbiljet is verzonden, kan de heffingsplichtige beroep aantekenen bij de Vlaamse Belastingdienst. Dat beroep vermeldt, op straffe van nietigheid, de naam van de heffingsplichtige, het kohiernummer, het heffingsjaar en de motieven van het beroep. De Vlaamse Regering bepaalt de nadere modaliteiten van dat administratief beroep.
De beslissing wordt schriftelijk meegedeeld en ze vermeldt de wijze waarop ertegen in rechte kan worden getreden. De beslissing is onherroepelijk als er geen vordering bij de rechtbank van eerste aanleg is ingesteld binnen de termijn, vermeld in artikel 1385undecies van het Gerechtelijk Wetboek.
```

### flemish-energy-decree-2009 p-1d857a2a62193a549d9658af (context by lk-627f89d2-8d75-4af6-98ee-6dcf14602124)

```text
Iedere beheerder van het gesloten distributienet maakt de geldende tarieven en voorwaarden voor de aansluiting op zijn net bekend aan de achterliggende netgebruikers.
```

### flemish-energy-decree-2009 p-a8d224bac3db9b96f610a209 (cited by lk-627f89d2-8d75-4af6-98ee-6dcf14602124)

```text
De gebruikers van een privédistributienet hebben alleen met de beheerder van het privédistributienet een contractuele relatie, en niet met de distributienetbeheerder, de beheerder van het plaatselijk vervoersnet van elektriciteit, de transmissienetbeheerder of de beheerder van het vervoersnet waarop het privédistributienet aangesloten is.
De distributienetbeheerder, de beheerder van het plaatselijk vervoersnet van elektriciteit, de transmissienetbeheerder of de beheerder van het vervoersnet heeft alleen met de beheerder van het privédistributienet aangesloten op zijn net een reglementaire of contractuele relatie, en niet met de gebruikers van dat privédistributienet.
Het privédistributienet is op elk moment slechts via één aansluitingspunt verbonden met het distributienet, het plaatselijk vervoersnet van elektriciteit, het transmissienet of het vervoersnet, tenzij de betrokken beheerders toestemming verlenen voor een meervoudige verbinding.
```

### flemish-energy-decree-2009 p-a33c1534206bd9495eacf3e0 (context by lk-627f89d2-8d75-4af6-98ee-6dcf14602124)

```text
De beheerder van een privédistributienet is verantwoordelijk voor het beheer en onderhoud van zijn privédistributienet.
```

