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

## lk-1668085b-1c96-41da-97f2-4c5b919aa003

- inputSha256: `fc344d4027497ef94e5f9592819c71af045bb61a1c2c56fad60f7aff8d9546b7`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-bfcf2564e11e0d799137c268 (context), flemish-energy-decree-2009/p-a82f8b88fabae42a17aa6d8b (cited), flemish-energy-decree-2009/p-69937574268f2ea3064ba575 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-1668085b-1c96-41da-97f2-4c5b919aa003","kind":"financial","title":"Cogeneration certificate formula for post-2012 installations","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-a82f8b88fabae42a17aa6d8b","versionId":"1375246","versionStart":"2019-06-15","quote":"§ 2. Wat betreft kwalitatieve warmte-krachtinstallaties of ingrijpende wijzigingen met startdatum vanaf 1 januari 2013 en gelegen in het Vlaamse Gewest, worden warmte-krachtcertificaten toegekend aan de eigenaar van een productie-installatie of de natuurlijke persoon of rechtspersoon die daartoe door hem werd aangewezen."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-a82f8b88fabae42a17aa6d8b","versionId":"1375246","versionStart":"2019-06-15","quote":"Een installatie of ingrijpende wijziging met startdatum vanaf 1 januari 2013 krijgt enkel warmte-krachtcertificaten gedurende de afschrijvingsperiode die in de berekeningsmethodiek voor de onrendabele top voor de WKK-technologie wordt gehanteerd."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-a82f8b88fabae42a17aa6d8b","versionId":"1375246","versionStart":"2019-06-15","quote":"Het aantal warmte-krachtcertificaten dat voor installaties of ingrijpende wijzigingen met startdatum vanaf 1 januari 2013 wordt toegekend voor elke 1 000 kWh primaire energiebesparing, gerealiseerd door gebruik te maken van een kwalitatieve warmte-krachtinstallatie ten opzichte van referentie-installaties, is gelijk aan 1, vermenigvuldigd met de van toepassing zijnde bandingfactor."},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-a82f8b88fabae42a17aa6d8b","versionId":"1375246","versionStart":"2019-06-15","quote":"De Vlaamse Regering kan, in afwijking van het tweede lid, een alternatieve methode voor toekennen van warmte-krachtcertificaten vastleggen op basis van het aantal vollasturen gehanteerd in de berekeningsmethodiek van de onrendabele top voor die warmte-krachttechnologie."}],"actor":{"text":"Qualifying production installation owner or designated natural or legal person","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"Award cogeneration certificates for qualifying installations or major modifications during depreciation period used in funding-gap methodology; calculate certificates per primary energy savings against reference installations using applicable banding factor.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"Qualitative cogeneration installation or major modification in Flemish Region with start date from 1 January 2013.","evidenceIds":["e1","e2","e3","e4"]}],"exceptions":[{"text":"Government may establish alternative method based on full-load hours.","evidenceIds":["e1","e2","e3","e4"]}],"quantities":[{"text":"One certificate multiplied by applicable banding factor per 1,000 kWh primary energy savings.","evidenceIds":["e1","e2","e3","e4"]}],"limitations":["Article 7.1.2 §2. Verify eligibility, start-date definition, current banding factor and methodology.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-16eeb4c2-5960-4b2e-8e38-369fc52947a4

- inputSha256: `3ac0ecafb1490dc146f556222b38a1383daff4a80fab21a71d02991a5450751c`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-927258782300066d2303876b (context), flemish-energy-decree-2009/p-83e0d08655584ec53710c2f2 (cited), flemish-energy-decree-2009/p-529410c9bf64c567f14a77e5 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-16eeb4c2-5960-4b2e-8e38-369fc52947a4","kind":"prohibition","title":"Closed distribution network operator storage and charging restrictions","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-83e0d08655584ec53710c2f2","versionId":"1424828","versionStart":"2021-06-07","quote":"De beheerder van een gesloten distributienet kan activiteiten inzake levering of productie van elektriciteit en aardgas ondernemen, mits zijn net minder dan 100 000 achterliggende afnemers bedient."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-83e0d08655584ec53710c2f2","versionId":"1424828","versionStart":"2021-06-07","quote":"Gesloten distributienetbeheerders mogen geen elektriciteitsopslagfaciliteiten bezitten, ontwikkelen, beheren of exploiteren."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-83e0d08655584ec53710c2f2","versionId":"1424828","versionStart":"2021-06-07","quote":"Gesloten distributienetbeheerders mogen geen oplaadpunten voor elektrische voertuigen bezitten, ontwikkelen, beheren of exploiteren, behalve als ze zelf particuliere oplaadpunten bezitten die uitsluitend voor eigen verbruik bestemd zijn."}],"actor":{"text":"Closed distribution network operator","evidenceIds":["e1","e2","e3"]},"action":{"text":"May undertake electricity and gas production or supply if network serves fewer than 100,000 downstream customers; must not own, develop, manage or operate electricity storage facilities or EV charging points.","evidenceIds":["e1","e2","e3"]},"exceptions":[{"text":"Private charging points solely for own consumption excepted from charging-point prohibition.","evidenceIds":["e1","e2","e3"]}],"quantities":[{"text":"Fewer than 100,000 downstream customers for supply/production activities.","evidenceIds":["e1","e2","e3"]}],"limitations":["Article 4.6.4. Verify network classification and scope of private charging exception; distinguish operator from independent site user.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-173306d3-0bd3-4950-8187-c0f8d78e4d7a

- inputSha256: `a6a34a3c2b31aad79243fbf1b343bc9a0248e33137d85bc8746714d80dbff9e2`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-a9a31b0952c59888273f8658 (context), flemish-energy-decree-2009/p-872740d7eda3b54a70223c28 (cited), flemish-energy-decree-2009/p-7dd6c2660428d5ab79081b82 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-173306d3-0bd3-4950-8187-c0f8d78e4d7a","kind":"financial","title":"Network operator public-service administrative fine","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-872740d7eda3b54a70223c28","versionId":"1507418","versionStart":"2025-01-01","quote":"De Vlaamse Nutsregulator legt de netbeheerder of de warmte- of koudenetbeheerder voor een overtreding van de openbaredienstverplichtingen, opgelegd op basis van artikel 4.1.22, 2° tot en met 4°, en artikel 4/1.1.6, een administratieve geldboete op die niet minder bedraagt dan 1000 euro en niet meer dan 1% van de omzet die de betrokken overtreder heeft gerealiseerd op de Vlaamse energiemarkt tijdens het afgelopen jaar."}],"actor":{"text":"Flemish Utilities Regulator","evidenceIds":["e1"]},"action":{"text":"Impose administrative fine on network or thermal network operator for breach of specified public-service obligations.","evidenceIds":["e1"]},"conditions":[{"text":"Article 4.1.22 points 2–4 or article 4/1.1.6.","evidenceIds":["e1"]}],"quantities":[{"text":"Minimum EUR 1,000; maximum 1% of offender turnover in Flemish energy market during preceding year.","evidenceIds":["e1"]}],"limitations":["Article 13.3.3. assigned blocks 1–1. Verify cross-referenced provisions, actual implementing rules, operative version and actor classification. Historical dates and monetary amounts are not verified current entitlements or sanctions. Delegated authority is not automatic permission.","Archived wording only; independent legal review required. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-193dbcea-9f4b-4825-8e02-afc781f8da15

- inputSha256: `2b692f12408bd8b06c20374d928ac002f39becc73ac451881a3ad7333caf1a78`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-b0d8a27097b5c488699aacb5 (context), flemish-energy-decree-2009/p-df7bd9f546d80b2727483208 (cited), flemish-energy-decree-2009/p-cea414bdd86ab9f6363d5af7 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-193dbcea-9f4b-4825-8e02-afc781f8da15","kind":"reference","title":"Operating conditions for thermal networks and central sources","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-df7bd9f546d80b2727483208","versionId":"1409314","versionStart":"2020-12-05","quote":"§ 2. De Vlaamse Regering kan de voorwaarden bepalen waaraan de koude- of warmtenetbeheerder of de beheerder van een centrale bron, die verschillende gebouwen of verschillende verbruikers binnen één gebouw bedient, moet voldoen om een dergelijk warmte- of koudenet of een bron te mogen uitbaten."}],"actor":{"text":"Flemish Government","evidenceIds":["e1"]},"action":{"text":"May set conditions for operation by heating/cooling network operators and central-source managers serving multiple buildings or multiple consumers in one building.","evidenceIds":["e1"]},"limitations":["Article 4/1.2.2 §2. Verify implementing conditions and network classification.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-195f19b8-8faa-49cf-8bc0-44382a55d4f7

- inputSha256: `b2e5d9b09250dad95a509d7bb7d6e2df93cc515ff09fdccbbe918fc0aa71cf0a`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-b3549412069ae78f9b9f39a3 (context), flemish-energy-decree-2009/p-896a21f5b03835281a259b8c (cited), flemish-energy-decree-2009/p-ed5eda655c713ea530ef5096 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-195f19b8-8faa-49cf-8bc0-44382a55d4f7","kind":"deadline","title":"Historical removal of autonomous current limiters","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-896a21f5b03835281a259b8c","versionId":"1312316","versionStart":"2017-03-30","quote":"De elektriciteitsdistributienetbeheerders zorgen ervoor dat tegen uiterlijk 1 juli 2017 de autonome stroombegrenzers die geplaatst staan bij toegangspunten die door commerciële leveranciers worden beleverd, worden weggenomen."}],"actor":{"text":"Electricity distribution network operators","evidenceIds":["e1"]},"action":{"text":"Remove autonomous current limiters installed at access points supplied by commercial suppliers.","evidenceIds":["e1"]},"timing":[{"text":"By 1 July 2017.","evidenceIds":["e1"]}],"limitations":["Article 15.3.5/9. Historical transition, not a new deadline.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-19a7cf0a-fc10-4e74-a462-61bdb8cb364c

- inputSha256: `da68b6318c0367bac2597a99e13989f965a8a8769405bb5c3d2345d243a49779`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-278419ae185d0a4d93179022 (context), flemish-energy-decree-2009/p-faaf29bd1634f5acb0096dd1 (cited), flemish-energy-decree-2009/p-f923faa33997c35783be8696 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-19a7cf0a-fc10-4e74-a462-61bdb8cb364c","kind":"exception","title":"Baarle-Hertog small gas network data plan exemption","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-faaf29bd1634f5acb0096dd1","versionId":"1540840","versionStart":"2026-03-21","quote":"§5. De distributienetbeheerder die kleinschalige netten voor de distributie van aardgas bedient op het grondgebied van de gemeente Baarle-Hertog dat volledig omgeven is door Nederlands grondgebied, hoeft geen databeheersplan als vermeld in paragraaf 1, op te stellen en in te dienen."}],"actor":{"text":"Distribution network operator","evidenceIds":["e1"]},"action":{"text":"Need not prepare or submit data management plan under paragraph 1 for specified small gas networks.","evidenceIds":["e1"]},"conditions":[{"text":"Small gas distribution networks in Baarle-Hertog territory entirely surrounded by Dutch territory.","evidenceIds":["e1"]}],"limitations":["Article 4.1.19/1 assigned blocks 19–19. Verify cross-referenced provisions, actual implementing rules, operative version and actor classification. Historical dates and monetary amounts are not verified current entitlements or sanctions. Delegated authority is not automatic permission.","Archived wording only; independent legal review required. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-19e9f71c-3a77-4ee7-99d1-abef856987ed

- inputSha256: `6a98df0b7b3f2cdc3032f352570231ce6b51383e41485f5c7d82e327f2b9ca36`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-77d963455b56df5405726b77 (context), flemish-energy-decree-2009/p-ba5c39a629182858d0f98163 (cited), flemish-energy-decree-2009/p-bb42c6f849638b8c864d2337 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-19e9f71c-3a77-4ee7-99d1-abef856987ed","kind":"obligation","title":"Continuous risk management and transparency for digital meter data","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-ba5c39a629182858d0f98163","versionId":"1375238","versionStart":"2019-06-21","quote":"De partijen, vermeld in artikel 4.1.22/6 tot en met artikel 4.1.22/12, stellen een continu risicobeheersingssysteem met betrekking tot de waarschijnlijkheid en ernst van de uiteenlopende risico's voor de rechten en vrijheden van natuurlijke personen op. De voormelde partijen brengen de betrokkenen op de hoogte van de periode waarin hun persoonsgegevens zullen worden opgeslagen, of als dat niet mogelijk is, de criteria om die termijn te bepalen. Als de voormelde partijen gebruikmaken van onderzoekstechnieken zoals datamining, profilering en geautomatiseerde besluitvorming, vermelden ze dat uitdrukkelijk en geven ze inzage in de gebruikte methodologische keuzes."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-ba5c39a629182858d0f98163","versionId":"1375238","versionStart":"2019-06-21","quote":"De Vlaamse Regering bepaalt de nadere procedures en modaliteiten om de transparantie ten aanzien van de betrokkenen te garanderen en misbruik van die gegevens zoveel mogelijk te voorkomen. De Vlaamse Regering bepaalt de uniforme voorwaarden voor het risicobeheersingssysteem, vermeld in het tweede lid."}],"actor":{"text":"Parties referred to in articles 4.1.22/6 through 4.1.22/12","evidenceIds":["e1","e2"]},"action":{"text":"Maintain continuous risk management for natural persons' rights and freedoms; disclose retention periods or criteria and explicitly disclose data mining, profiling or automated decision-making with insight into methodological choices if used.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Party falls within the referenced statutory categories.","evidenceIds":["e1","e2"]}],"timing":[{"text":"Continuous risk management.","evidenceIds":["e1","e2"]}],"limitations":["Article 4.1.22/13. Does not confer a data access right; determine applicable roles and delegated uniform risk-management requirements.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-1ce016eb-f9e2-4c6a-9f4b-5fa353ca4d1f

- inputSha256: `2202a82a4729dfb9aa7c90c3855c7f96dbb9ad65025b3c64c6c149da127bc0eb`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-33aa0f1a8e0abe7401267136 (context), flemish-energy-decree-2009/p-e369fce7f9dc173e60a4808b (cited), flemish-energy-decree-2009/p-14c6e3d9ff649aeca3c50e1b (cited), flemish-energy-decree-2009/p-e8e8ad12db72c133fe4a08f4 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-1ce016eb-f9e2-4c6a-9f4b-5fa353ca4d1f","kind":"reference","title":"Energy regulatory sandbox enabling power and limits","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-e369fce7f9dc173e60a4808b","versionId":"1507436","versionStart":"2025-01-01","quote":"§ 1. De Vlaamse Regering kan regelluwe zones vaststellen waarbinnen in afwijking van de door of krachtens titel IV, IV/1, VII, IX, XI, vastgestelde bepalingen binnen een bepaald kader en binnen een beperkt geografisch afgebakend gebied tijdelijk kan worden geëxperimenteerd met een andere toepassing dan de door of krachtens die bepalingen vastgelegde regels. Indien het een afwijking betreft van de door of krachtens titel IV vastgestelde bepalingen, dan wint de Vlaamse Regering hierbij het advies in van de Vlaamse Nutsregulator."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-e369fce7f9dc173e60a4808b","versionId":"1507436","versionStart":"2025-01-01","quote":"De Vlaamse Regering kan categorieën van regelluwe zones bepalen. De Vlaamse Regering stelt de voorwaarden vast waaronder dan binnen een dergelijke regelluwe zone voor een bepaald doel wordt opgetreden en bepaalt van welke bepalingen mag worden afgeweken. De Vlaamse Regering kan voor de toepassing in die zones echter geen bepalingen aannemen of afwijkingen toestaan die strijdig zijn met artikel 4.1.7 tot en met artikel 4.1.8/1, of met de verplichtingen van Europese richtlijnen, verordeningen en besluiten."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-14c6e3d9ff649aeca3c50e1b","versionId":"1507436","versionStart":"2025-01-01","quote":"§ 2. De Vlaamse Regering legt de voorwaarden vast waaraan een project moet voldoen om in aanmerking te komen voor de erkenning als regelluwe zone. De Vlaamse Regering legt de procedure en de voorwaarden voor de aanvraag en voor de erkenning als regelluwe zone vast."},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-14c6e3d9ff649aeca3c50e1b","versionId":"1507436","versionStart":"2025-01-01","quote":"De Vlaamse Regering legt de voorwaarden voor de schorsing of intrekking van de erkenning als regelluwe zone vast."}],"actor":{"text":"Flemish Government","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"May establish geographically limited temporary experimental regulatory zones with defined purpose, conditions and specified derogations; determine recognition, suspension and withdrawal conditions and procedures.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"Experiment under specified titles; regulator advice for title IV derogations.","evidenceIds":["e1","e2","e3","e4"]}],"exceptions":[{"text":"No derogation conflicting with articles 4.1.7 through 4.1.8/1 or obligations of EU directives, regulations and decisions.","evidenceIds":["e1","e2","e3","e4"]}],"limitations":["Article 14/1.1.1. No automatic exemption for innovative construction or energy projects; verify zone recognition and conditions.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-1d350e14-222a-4424-91d0-e8bd2d230633

- inputSha256: `e57829dd47a811d43180ced2edda253f497d42f9f15ea6dc9dc6da644696e2dc`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-364617f75ab4cddb0d404bbf (context), flemish-energy-decree-2009/p-b4defe7d5b5c1b4072f362bf (cited), flemish-energy-decree-2009/p-344b351dd1802cdfd3e1980d (context)

```json
{"schemaVersion":"1.1.0","id":"lk-1d350e14-222a-4424-91d0-e8bd2d230633","kind":"reference","title":"Energy fraud inspector access and occupied-building safeguards","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-b4defe7d5b5c1b4072f362bf","versionId":"1413953","versionStart":"2021-01-01","quote":"Om alle nodige vaststellingen te verrichten, hebben de genoemde personeelsleden toegang tot de terreinen en de gebouwen. Tot bewoonde gebouwen hebben ze echter alleen toegang als ze aan een van de volgende voorwaarden voldoen:"},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-b4defe7d5b5c1b4072f362bf","versionId":"1413953","versionStart":"2021-01-01","quote":"1° ze hebben de voorafgaande en schriftelijke toestemming van de bewoner of een daartoe gemachtigd persoon gekregen;"},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-b4defe7d5b5c1b4072f362bf","versionId":"1413953","versionStart":"2021-01-01","quote":"2° ze werden ertoe voorafgaandelijk en schriftelijk gemachtigd door de politierechter. In dat geval hebben de genoemde personeelsleden alleen toegang tussen vijf uur 's morgens en eenentwintig uur 's avonds."},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-b4defe7d5b5c1b4072f362bf","versionId":"1413953","versionStart":"2021-01-01","quote":"Indien de bewoner niettegenstaande een verleende toestemming of machtiging als vermeld in het vierde lid, de toegang verhindert, dan wordt de toekenning van subsidie of andere steun in het kader van dit decreet stopgezet of teruggevorderd."}],"actor":{"text":"Designated staff and resident","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"Access land and buildings for necessary findings; enter occupied buildings only with prior written consent from resident or authorised person or prior written police-judge authorisation.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"Energy fraud findings under article 13.1.7.","evidenceIds":["e1","e2","e3","e4"]}],"exceptions":[{"text":"Where resident blocks access despite consent or authorisation, subsidy or other support under decree is stopped or recovered.","evidenceIds":["e1","e2","e3","e4"]}],"timing":[{"text":"With judicial authorisation, access only between 05:00 and 21:00.","evidenceIds":["e1","e2","e3","e4"]}],"limitations":["Article 13.1.7. Verify identity, authority, scope of consent or court order and other legal safeguards.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-1d5040a0-75a7-45dc-8baf-03506da2fc2a

- inputSha256: `f39ea33e75408665f64b529378010e8ad4e50d506e94c246e6d304ecc6d60412`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-eb41dd5864ea7b2e697f7ce5 (context), flemish-energy-decree-2009/p-1ce77bc5216ff563c042c3d2 (cited), flemish-energy-decree-2009/p-70668accfc93f68ba212726a (context)

```json
{"schemaVersion":"1.1.0","id":"lk-1d5040a0-75a7-45dc-8baf-03506da2fc2a","kind":"financial","title":"Flexible connection modulation compensation","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-1ce77bc5216ff563c042c3d2","versionId":"1538213","versionStart":"2026-02-01","quote":"§1. De netgebruikers en de gebruikers aangesloten op het plaatselijk vervoernet van elektriciteit met wie een flexibele aansluitingsovereenkomst is gesloten, ontvangen een kostenreflectieve en transparante compensatie voor de gemoduleerde volumes in de volgende gevallen, vermeld in het contract van de flexibele aansluitingsovereenkomst:"},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-1ce77bc5216ff563c042c3d2","versionId":"1538213","versionStart":"2026-02-01","quote":"1° de ingeschatte looptijd van de flexibele aansluitingsovereenkomst is overschreden;"},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-1ce77bc5216ff563c042c3d2","versionId":"1538213","versionStart":"2026-02-01","quote":"2° de modulatievolumes per relevante periode en de eventueel van toepassing zijnde relevante tijdsblokken, die vastgelegd zijn in de flexibele aansluitingsovereenkomst, zijn overschreden;"},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-1ce77bc5216ff563c042c3d2","versionId":"1538213","versionStart":"2026-02-01","quote":"3° bij afname bij verbruiksinstallaties met telecontrole wanneer het flexibel vermogen en de eventueel van toepassing zijnde relevante tijdsblokken, die vastgelegd zijn in de flexibele aansluitingsovereenkomst, zijn overschreden."},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-1ce77bc5216ff563c042c3d2","versionId":"1538213","versionStart":"2026-02-01","quote":"In afwijking van het eerste lid, punt 1°, ontvangen netgebruikers en de gebruikers aangesloten op het plaatselijk vervoernet van elektriciteit geen compensatie, als de overschrijding van de ingeschatte looptijd de verantwoordelijkheid is van de netgebruikers en de gebruikers aangesloten op het plaatselijk vervoernet van elektriciteit. De Vlaamse Nutsregulator kan de nadere regels bepalen waarbij de overschrijding van de ingeschatte looptijd de verantwoordelijkheid is van de netgebruikers en de gebruikers aangesloten op het plaatselijk vervoernet van elektriciteit in de toepasselijke technische reglementen."},{"id":"e6","sourceId":"flemish-energy-decree-2009","passageId":"p-1ce77bc5216ff563c042c3d2","versionId":"1538213","versionStart":"2026-02-01","quote":"De elektriciteitsdistributienetbeheerder of de beheerder van het plaatselijk vervoernet van elektriciteit, respectievelijk van het distributienet of het plaatselijk vervoernet van elektriciteit waarop de aansluiting zich bevindt en de flexibele aansluitingsovereenkomst wordt afgesloten, vergoedt de modulaties ten gevolge van de toepassing van een flexibele aansluitingsovereenkomst, conform het overleg en de samenwerking, vermeld in artikel 4.1.6, §1, 19°."},{"id":"e7","sourceId":"flemish-energy-decree-2009","passageId":"p-1ce77bc5216ff563c042c3d2","versionId":"1538213","versionStart":"2026-02-01","quote":"De Vlaamse Nutsregulator bepaalt de berekeningswijzen voor die compensatie voor modulaties, vermeld in het eerste lid, bij flexibele aansluitingsovereenkomsten."}],"actor":{"text":"Electricity distribution or local electricity transport network operator","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"]},"action":{"text":"Provide cost-reflective transparent compensation for modulated volumes to eligible flexible-connection users when contract-estimated term, specified volume limits or specified remote-controlled consumption flexible capacity limits are exceeded.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"]},"conditions":[{"text":"Flexible connection agreement; relevant contract thresholds exceeded.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"]}],"exceptions":[{"text":"No compensation for estimated-term overrun if attributable to network user.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"]}],"limitations":["Article 4.1.17/14 §1. Verify contract, technical regulations and regulator-defined compensation calculation; no universal tariff inferred.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-energy-decree-2009 p-bfcf2564e11e0d799137c268 (context by lk-1668085b-1c96-41da-97f2-4c5b919aa003)

```text
§ 1. Wat betreft installaties met startdatum voor 1 januari 2013 en gelegen in het Vlaamse Gewest, wordt een warmte-krachtcertificaat toegekend aan de eigenaar van de productie-installatie of de natuurlijke persoon of rechtspersoon die daartoe door hem werd aangewezen, voor iedere 1 000 kWh primaire energiebesparing die in de installatie wordt gerealiseerd door gebruik te maken van een kwalitatieve warmte-krachtinstallatie ten opzichte van referentie-installaties.
Een productie-installatie of een ingrijpende wijziging met startdatum voor 1 januari 2013 krijgt enkel warmte-krachtcertificaten gedurende een door de Vlaamse Regering bepaalde periode, waarbij het aantal warmte-krachtcertificaten dat gedurende deze periode wordt toegekend degressief afneemt volgens een door de Vlaamse Regering bepaalde formule.
```

### flemish-energy-decree-2009 p-a82f8b88fabae42a17aa6d8b (cited by lk-1668085b-1c96-41da-97f2-4c5b919aa003)

```text
§ 2. Wat betreft kwalitatieve warmte-krachtinstallaties of ingrijpende wijzigingen met startdatum vanaf 1 januari 2013 en gelegen in het Vlaamse Gewest, worden warmte-krachtcertificaten toegekend aan de eigenaar van een productie-installatie of de natuurlijke persoon of rechtspersoon die daartoe door hem werd aangewezen.
Een installatie of ingrijpende wijziging met startdatum vanaf 1 januari 2013 krijgt enkel warmte-krachtcertificaten gedurende de afschrijvingsperiode die in de berekeningsmethodiek voor de onrendabele top voor de WKK-technologie wordt gehanteerd.
Het aantal warmte-krachtcertificaten dat voor installaties of ingrijpende wijzigingen met startdatum vanaf 1 januari 2013 wordt toegekend voor elke 1 000 kWh primaire energiebesparing, gerealiseerd door gebruik te maken van een kwalitatieve warmte-krachtinstallatie ten opzichte van referentie-installaties, is gelijk aan 1, vermenigvuldigd met de van toepassing zijnde bandingfactor.
De Vlaamse Regering kan, in afwijking van het tweede lid, een alternatieve methode voor toekennen van warmte-krachtcertificaten vastleggen op basis van het aantal vollasturen gehanteerd in de berekeningsmethodiek van de onrendabele top voor die warmte-krachttechnologie.
```

### flemish-energy-decree-2009 p-69937574268f2ea3064ba575 (context by lk-1668085b-1c96-41da-97f2-4c5b919aa003)

```text
§ 3. De Vlaamse Regering kan, in afwijking van § 1 en § 2, tweede lid, bepalen dat aan installaties waaraan warmte-krachtcertificaten werden toegekend, na afloop van de periode waarin de installatie in aanmerking komt voor steun op grond van § 1 of § 2, tweede lid, extra warmte-krachtcertificaten worden toegekend.
De Vlaamse Regering legt ook de periode en de voorwaarden vast voor de toekenning van deze extra certificaten, inclusief de manier waarop de bandingfactoren voor deze extra steunperiode worden berekend.
Het aantal extra warmte-krachtcertificaten dat kan worden toegekend voor elke 1 000 kWh primaire energiebesparing die wordt gerealiseerd, is gelijk aan 1, vermenigvuldigd met de van toepassing zijnde bandingfactor.
De bandingfactor is in dit geval maximaal gelijk aan 0,75.
```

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

### flemish-energy-decree-2009 p-a9a31b0952c59888273f8658 (context by lk-173306d3-0bd3-4950-8187-c0f8d78e4d7a)

```text
Worden gestraft met een geldboete van een tot vijfhonderd euro en/of een gevangenisstraf van één maand tot één jaar :
1° zij die krachtens dit decreet verrichte verificaties of onderzoeken van de Vlaamse Nutsregulator of van de Vlaamse Regering hinderen, weigeren de informatie te verstrekken die zij gehouden zijn mede te delen krachtens dit decreet, of bewust verkeerde of onvolledige informatie verstrekken;
2° zij die elektriciteit of aardgas leveren aan afnemers die aangesloten zijn op een distributienet of plaatselijk vervoernet van elektriciteit, zonder over een leveringsvergunning te beschikken;
3° ...
```

### flemish-energy-decree-2009 p-872740d7eda3b54a70223c28 (cited by lk-173306d3-0bd3-4950-8187-c0f8d78e4d7a)

```text
De Vlaamse Nutsregulator legt de netbeheerder of de warmte- of koudenetbeheerder voor een overtreding van de openbaredienstverplichtingen, opgelegd op basis van artikel 4.1.22, 2° tot en met 4°, en artikel 4/1.1.6, een administratieve geldboete op die niet minder bedraagt dan 1000 euro en niet meer dan 1% van de omzet die de betrokken overtreder heeft gerealiseerd op de Vlaamse energiemarkt tijdens het afgelopen jaar.
```

### flemish-energy-decree-2009 p-7dd6c2660428d5ab79081b82 (context by lk-173306d3-0bd3-4950-8187-c0f8d78e4d7a)

```text
De Vlaamse Nutsregulator legt de leverancier of de warmte- of koudeleverancier voor een overtreding van de openbaredienstverplichtingen, opgelegd op basis van artikel 4.3.2, 4°, of artikel 4/1.3.2, 4°, een administratieve geldboete op die niet minder bedraagt dan 1000 euro en niet meer dan 1% van de omzet die de betrokken overtreder heeft gerealiseerd op de Vlaamse energiemarkt tijdens het afgelopen jaar.
```

### flemish-energy-decree-2009 p-b0d8a27097b5c488699aacb5 (context by lk-193dbcea-9f4b-4825-8e02-afc781f8da15)

```text
§ 1. Als de verwarming, de koeling of de warmwatervoorziening van een gebouw geleverd wordt door een warmte- of koudenet of door een centrale bron die verschillende gebouwen bedient, wordt een warmtemeter of een warmwatermeter geïnstalleerd bij de warmtewisselaar of het leveringspunt. De Vlaamse Regering kan de voorwaarden en de nadere regels bepalen voor de verwarming, de koeling of de warmwatervoorziening van een gebouw door een warmte- of koudenet of door een centrale bron die verschillende gebouwen bedient.
```

### flemish-energy-decree-2009 p-df7bd9f546d80b2727483208 (cited by lk-193dbcea-9f4b-4825-8e02-afc781f8da15)

```text
§ 2. De Vlaamse Regering kan de voorwaarden bepalen waaraan de koude- of warmtenetbeheerder of de beheerder van een centrale bron, die verschillende gebouwen of verschillende verbruikers binnen één gebouw bedient, moet voldoen om een dergelijk warmte- of koudenet of een bron te mogen uitbaten.
```

### flemish-energy-decree-2009 p-cea414bdd86ab9f6363d5af7 (context by lk-193dbcea-9f4b-4825-8e02-afc781f8da15)

```text
§ 3. De warmte- of koudenetbeheerder of de beheerder van een centrale bron die verschillende gebouwen of verschillende verbruikers binnen één gebouw bedient, zorgt ervoor dat in appartementsgebouwen en multifunctionele gebouwen met een centrale verwarmings- of koelingsbron of met levering vanuit zijn warmte- of koudenet of zijn centrale bron individuele verbruiksmeters geïnstalleerd worden om het warmte- of koelingsverbruik of het warmwaterverbruik voor iedere eenheid te meten.
De Vlaamse Regering kan uitzonderingen bepalen voor multifunctionele gebouwen en voor de gevallen waarin het technisch niet haalbaar of niet kostenefficiënt is om een dergelijke meter te installeren. De Vlaamse Regering bepaalt aan welke voorwaarden de meters moeten voldoen. De partijen die via dit decreet en de uitvoeringsbesluiten ervan toegang krijgen tot de gegevens van de meters, zorgen ervoor dat de dataveiligheid op elk moment gegarandeerd wordt en dat voldaan wordt aan de de regelgeving over de bescherming van natuurlijke personen bij de verwerking van persoonsgegevens.
De Vlaamse Regering bepaalt nadere regels voor de transparante en accurate berekening van het individuele verbruik en voor de verdeling van de kosten van het thermische of warmwaterverbruik voor:
1° warm water voor huishoudelijk gebruik;
2° warmte uit de installatie van het gebouw voor de verwarming van de gemeenschappelijke ruimten, wanneer trappenhuizen en gangen voorzien zijn van radiatoren;
3° de verwarming of koeling van appartementen.
```

### flemish-energy-decree-2009 p-b3549412069ae78f9b9f39a3 (context by lk-195f19b8-8faa-49cf-8bc0-44382a55d4f7)

```text
De inkomsten die voortvloeien uit de opbrengst van de administratieve geldboetes, vermeld in dit decreet, worden rechtstreeks toegewezen aan het Energiefonds, vermeld in artikel 3.2.1.
```

### flemish-energy-decree-2009 p-896a21f5b03835281a259b8c (cited by lk-195f19b8-8faa-49cf-8bc0-44382a55d4f7)

```text
De elektriciteitsdistributienetbeheerders zorgen ervoor dat tegen uiterlijk 1 juli 2017 de autonome stroombegrenzers die geplaatst staan bij toegangspunten die door commerciële leveranciers worden beleverd, worden weggenomen.
```

### flemish-energy-decree-2009 p-ed5eda655c713ea530ef5096 (context by lk-195f19b8-8faa-49cf-8bc0-44382a55d4f7)

```text
Elke aardgasdistributienetbeheerder is ertoe gehouden om elke afnemer die aardgas koopt voor eigen huishoudelijk gebruik en niet voor commerciële of professionele activiteiten overeenkomstig de regels van het toepasselijke technisch reglement aan te sluiten op het aardgasdistributienet als hij daartoe verzocht wordt, op voorwaarde dat :
a) de aanvrager bij nieuwbouw een geldige omgevingsvergunning voor stedenbouwkundige handelingen kan voorleggen;
b) een bestaande wooneenheid of een bestaand gebouw hoofdzakelijk vergund is of geacht wordt vergund te zijn.
```

### flemish-energy-decree-2009 p-278419ae185d0a4d93179022 (context by lk-19a7cf0a-fc10-4e74-a462-61bdb8cb364c)

```text
§4. In het jaar volgend op de goedkeuring van het databeheersplan, vermeld in paragraaf 1, bezorgen de distributienetbeheerders en de beheerder van het plaatselijk vervoernet van elektriciteit een voortgangsrapport over de uitvoering van het databeheersplan en bezorgen dat aan de minister voor 1 oktober.
```

### flemish-energy-decree-2009 p-faaf29bd1634f5acb0096dd1 (cited by lk-19a7cf0a-fc10-4e74-a462-61bdb8cb364c)

```text
§5. De distributienetbeheerder die kleinschalige netten voor de distributie van aardgas bedient op het grondgebied van de gemeente Baarle-Hertog dat volledig omgeven is door Nederlands grondgebied, hoeft geen databeheersplan als vermeld in paragraaf 1, op te stellen en in te dienen.
```

### flemish-energy-decree-2009 p-f923faa33997c35783be8696 (context by lk-19a7cf0a-fc10-4e74-a462-61bdb8cb364c)

```text
§ 1. Na gestructureerd, gedocumenteerd en transparant overleg met de distributienetbeheerders, werkt de Vlaamse Nutsregulator het ontwerp van tariefmethodologie uit die deze distributienetbeheerders moeten gebruiken voor het opstellen van hun tariefvoorstellen.
De overlegprocedure, vermeld in het eerste lid, komt tot stand met akkoord van en in samenspraak met de distributienetbeheerders. Bij gebrek aan een akkoord tussen de Vlaamse Nutsregulator en de distributienetbeheerders over de overlegprocedure, wordt het overleg ten minste gehouden als volgt:
1° de Vlaamse Nutsregulator stuurt de oproeping voor de overlegvergadering naar de distributienetbeheerders. De Vlaamse Nutsregulator maakt die oproeping minstens acht dagen vóór de vergadering in kwestie op zijn website bekend alsook de documentatie met betrekking tot de agendapunten van die overlegvergadering. De oproeping vermeldt de plaats, de datum en het uur van de overlegvergadering, alsook de agendapunten;
2° na de overlegvergadering stelt de Vlaamse Nutsregulator een ontwerp van proces-verbaal op van de overlegvergadering waarin de argumenten van de verschillende partijen worden opgenomen, alsook de vastgestelde punten waarover wel of geen overeenstemming bestaat. De Vlaamse Nutsregulator zendt dat verslag ter goedkeuring over aan de aanwezige partijen binnen acht dagen na de overlegvergadering.
```

### flemish-energy-decree-2009 p-77d963455b56df5405726b77 (context by lk-19e9f71c-3a77-4ee7-99d1-abef856987ed)

```text
De instellingen en de natuurlijke personen of rechtspersonen, vermeld in artikel 4.1.22/5, eerste lid, 2°, verwerken technische gegevens, relationele gegevens en meetgegevens, waartoe zij via de netbeheerder of zijn werkmaatschappij overeenkomstig artikel 4.1.22/5 toegang hebben, met het oog op het vervullen van de opdrachten van algemeen belang die hun zijn toevertrouwd door of krachtens een wet, een decreet of een ordonnantie.
Alle technische gegevens, relationele gegevens en meetgegevens, vermeld in het eerste lid, kunnen ook persoonsgegevens zijn.
De instellingen en de natuurlijke personen of rechtspersonen, vermeld in artikel 4.1.22/5, eerste lid, 2°, zijn de verwerkingsverantwoordelijke, vermeld in artikel 4, 7), van de algemene verordening gegevensbescherming, bij de verwerking van persoonsgegevens in het kader van de doeleinden, vermeld in het eerste lid.
```

### flemish-energy-decree-2009 p-ba5c39a629182858d0f98163 (cited by lk-19e9f71c-3a77-4ee7-99d1-abef856987ed)

```text
Als een digitale meter wordt geplaatst, zorgt de netbeheerder ervoor dat de netgebruiker en in voorkomend geval de betrokkene voldoende geïnformeerd en geadviseerd worden over:
1° de verplichte informatie met betrekking tot de verwerking van hun persoonsgegevens die op grond van de algemene verordening gegevensbescherming verstrekt moet worden;
2° het volledige potentieel dat de meter heeft, over het gebruik van de gegevens van de digitale meter en over de mogelijkheid om hun energieverbruik te controleren.
De partijen, vermeld in artikel 4.1.22/6 tot en met artikel 4.1.22/12, stellen een continu risicobeheersingssysteem met betrekking tot de waarschijnlijkheid en ernst van de uiteenlopende risico's voor de rechten en vrijheden van natuurlijke personen op. De voormelde partijen brengen de betrokkenen op de hoogte van de periode waarin hun persoonsgegevens zullen worden opgeslagen, of als dat niet mogelijk is, de criteria om die termijn te bepalen. Als de voormelde partijen gebruikmaken van onderzoekstechnieken zoals datamining, profilering en geautomatiseerde besluitvorming, vermelden ze dat uitdrukkelijk en geven ze inzage in de gebruikte methodologische keuzes.
De Vlaamse Regering bepaalt de nadere procedures en modaliteiten om de transparantie ten aanzien van de betrokkenen te garanderen en misbruik van die gegevens zoveel mogelijk te voorkomen. De Vlaamse Regering bepaalt de uniforme voorwaarden voor het risicobeheersingssysteem, vermeld in het tweede lid.
De Vlaamse Regering kan in samenwerking met de betrokken partijen een gedragscode opstellen waarin bepaald wordt hoe deze partijen moeten omgaan met de gegevens verkregen uit de submeter.
```

### flemish-energy-decree-2009 p-bb42c6f849638b8c864d2337 (context by lk-19e9f71c-3a77-4ee7-99d1-abef856987ed)

```text
De aansluiting op en het gebruik van het distributienet voor de afname en/of injectie van elektriciteit, aardgas of biogas, de activiteiten inzake databeheer, in voorkomend geval, de ondersteunende diensten en de openbaredienstverplichtingen, maken het voorwerp uit van gereguleerde tarieven.
```

### flemish-energy-decree-2009 p-33aa0f1a8e0abe7401267136 (context by lk-1ce016eb-f9e2-4c6a-9f4b-5fa353ca4d1f)

```text
De elektriciteitsdistributienetbeheerder in wiens geografisch gebied de directe lijn, vermeld in artikel 14.3.1, gelegen is, meet de elektriciteit die op jaarbasis in de directe lijn geïnjecteerd wordt. De Vlaamse Regering kan nadere regels bepalen aangaande hoe die elektriciteit wordt gemeten.
De elektriciteitsdistributienetbeheerder, vermeld in het eerste lid, zorgt ervoor dat voor een nieuwe toegelaten directe lijn als vermeld in artikel 4.5.1, § 2, in gebruik wordt genomen, ze wordt uitgerust met een meter die toelaat de elektriciteit die in de directe lijn geïnjecteerd wordt te meten als vermeld in dit hoofdstuk. De Vlaamse Nutsregulator bezorgt de elektriciteitsdistributienetbeheerders de nodige informatie om die installatie mogelijk te maken. De kost van deze meter en de plaatsing ervan is ten laste van de beheerder van de directe lijn.
De elektriciteitsdistributienetbeheerders, vermeld in het eerste lid, melden voor 1 februari van het jaar dat volgt op het heffingsjaar aan de Vlaamse Belastingdienst voor elke directe lijn die in hun gebied ligt als vermeld in artikel 14.3.1, de hoeveelheid elektriciteit die gedurende het vorige kalenderjaar in die lijn werd geïnjecteerd.
```

### flemish-energy-decree-2009 p-e369fce7f9dc173e60a4808b (cited by lk-1ce016eb-f9e2-4c6a-9f4b-5fa353ca4d1f)

```text
§ 1. De Vlaamse Regering kan regelluwe zones vaststellen waarbinnen in afwijking van de door of krachtens titel IV, IV/1, VII, IX, XI, vastgestelde bepalingen binnen een bepaald kader en binnen een beperkt geografisch afgebakend gebied tijdelijk kan worden geëxperimenteerd met een andere toepassing dan de door of krachtens die bepalingen vastgelegde regels. Indien het een afwijking betreft van de door of krachtens titel IV vastgestelde bepalingen, dan wint de Vlaamse Regering hierbij het advies in van de Vlaamse Nutsregulator.
De Vlaamse Regering kan categorieën van regelluwe zones bepalen. De Vlaamse Regering stelt de voorwaarden vast waaronder dan binnen een dergelijke regelluwe zone voor een bepaald doel wordt opgetreden en bepaalt van welke bepalingen mag worden afgeweken. De Vlaamse Regering kan voor de toepassing in die zones echter geen bepalingen aannemen of afwijkingen toestaan die strijdig zijn met artikel 4.1.7 tot en met artikel 4.1.8/1, of met de verplichtingen van Europese richtlijnen, verordeningen en besluiten.
```

### flemish-energy-decree-2009 p-14c6e3d9ff649aeca3c50e1b (cited by lk-1ce016eb-f9e2-4c6a-9f4b-5fa353ca4d1f)

```text
§ 2. De Vlaamse Regering legt de voorwaarden vast waaraan een project moet voldoen om in aanmerking te komen voor de erkenning als regelluwe zone. De Vlaamse Regering legt de procedure en de voorwaarden voor de aanvraag en voor de erkenning als regelluwe zone vast.
De Vlaamse Regering legt de voorwaarden voor de schorsing of intrekking van de erkenning als regelluwe zone vast.
```

### flemish-energy-decree-2009 p-e8e8ad12db72c133fe4a08f4 (context by lk-1ce016eb-f9e2-4c6a-9f4b-5fa353ca4d1f)

```text
§ 3. Voor zover er door dit decreet niet van wordt afgeweken zijn de bepalingen van artikel III.119 tot en met III.122 van het Bestuursdecreet van overeenkomstige toepassing.
```

### flemish-energy-decree-2009 p-364617f75ab4cddb0d404bbf (context by lk-1d350e14-222a-4424-91d0-e8bd2d230633)

```text
De Vlaamse Regering kan verplichtingen opleggen aan de overheidsdiensten en instellingen, die aan een groot aantal personen overheidsdiensten verstrekken en die derhalve vaak door het grote publiek bezocht worden, om het VEKA accurate, volledige en consistente mededeling te doen betreffende de uitvoering van de verplichtingen, vermeld in artikel 11.2.1, § 2. De Vlaamse Regering bepaalt de rapporteringstermijn en -wijze van de te verstrekken gegevens.
```

### flemish-energy-decree-2009 p-b4defe7d5b5c1b4072f362bf (cited by lk-1d350e14-222a-4424-91d0-e8bd2d230633)

```text
De Vlaamse Regering wijst binnen de grenzen en onder de voorwaarden die ze bepaalt, de personeelsleden van de netbeheerders of de werkmaatschappij aan om energiefraude te detecteren en vast te stellen door middel van zintuiglijke waarneming of door gebruik te maken van meetgegevens in een verslag van vaststelling.
De Vlaamse Regering kan nadere regels vastleggen met betrekking tot de vorm en de inhoud van het verslag van vaststelling en de voorwaarden waaronder dit ter kennis wordt gebracht aan de betrokkene. De Vlaamse Regering bepaalt de voorwaarden waaronder een betrokkene bezwaar kan maken tegen de in het verslag vermelde feiten.
Wanneer het verslag van vaststelling betrekking heeft op een van de feiten, vermeld in artikel 13.4.11, 1° tot en met 4°, dan maakt de netbeheerder dit definitieve verslag over aan het VEKA.
Om alle nodige vaststellingen te verrichten, hebben de genoemde personeelsleden toegang tot de terreinen en de gebouwen. Tot bewoonde gebouwen hebben ze echter alleen toegang als ze aan een van de volgende voorwaarden voldoen:
1° ze hebben de voorafgaande en schriftelijke toestemming van de bewoner of een daartoe gemachtigd persoon gekregen;
2° ze werden ertoe voorafgaandelijk en schriftelijk gemachtigd door de politierechter. In dat geval hebben de genoemde personeelsleden alleen toegang tussen vijf uur 's morgens en eenentwintig uur 's avonds.
Indien de bewoner niettegenstaande een verleende toestemming of machtiging als vermeld in het vierde lid, de toegang verhindert, dan wordt de toekenning van subsidie of andere steun in het kader van dit decreet stopgezet of teruggevorderd.
```

### flemish-energy-decree-2009 p-344b351dd1802cdfd3e1980d (context by lk-1d350e14-222a-4424-91d0-e8bd2d230633)

```text
§ 1. Bij niet-naleving van een actieverplichting, vastgelegd in artikel 7.6.1, kan het VEKA aan de brandstofleverancier een administratieve geldboete opleggen die niet lager mag zijn dan 1000 euro en niet hoger dan 1 % van de omzet die de betrokken overtreder heeft gerealiseerd op de Vlaamse energiemarkt tijdens het laatste afgelopen boekjaar.
```

### flemish-energy-decree-2009 p-eb41dd5864ea7b2e697f7ce5 (context by lk-1d5040a0-75a7-45dc-8baf-03506da2fc2a)

```text
De elektriciteitsdistributienetbeheerders en de beheerder van het plaatselijk vervoernet van elektriciteit rapporteren ten minste elk jaar over de toepassing van flexibele aansluitingsovereenkomsten en permanente flexibele aansluitingsovereenkomsten op hun net aan de Vlaamse Nutsregulator.
Die rapportering bevat ten minste een overzicht van elk aansluitingsdossier waarbij een flexibele aansluitingsovereenkomst of een permanente flexibele aansluitingsovereenkomst door de elektriciteitsdistributienetbeheerders en de beheerder van het plaatselijk vervoernet van elektriciteit werd aangeboden, de flexibele aansluitingsovereenkomsten of de permanente flexibele aansluitingsovereenkomsten die werden aanvaard, de flexibele aansluitingsovereenkomsten of de permanente flexibele aansluitingsovereenkomsten die werden omgezet in een vaste aansluiting, elk aansluitingsdossier waarbij de aansluiting door de elektriciteitsdistributienetbeheerders en de beheerder van het plaatselijk vervoernet van elektriciteit werd geweigerd, en elk voorstel van een flexibele aansluitingsovereenkomst of een permanente flexibele aansluitingsovereenkomst waarop niet werd ingegaan door de netgebruiker of de gebruiker aangesloten op het plaatselijk vervoernet van elektriciteit.
De Vlaamse Nutsregulator bepaalt de nadere voorwaarden voor die rapportering in de toepasselijke technische reglementen. De Vlaamse Nutsregulator kan op elk moment bijkomende informatie opvragen bij de netbeheerders, waarbij de netbeheerders die bijkomende informatie verstrekken binnen een redelijke termijn.
```

### flemish-energy-decree-2009 p-1ce77bc5216ff563c042c3d2 (cited by lk-1d5040a0-75a7-45dc-8baf-03506da2fc2a)

```text
§1. De netgebruikers en de gebruikers aangesloten op het plaatselijk vervoernet van elektriciteit met wie een flexibele aansluitingsovereenkomst is gesloten, ontvangen een kostenreflectieve en transparante compensatie voor de gemoduleerde volumes in de volgende gevallen, vermeld in het contract van de flexibele aansluitingsovereenkomst:
1° de ingeschatte looptijd van de flexibele aansluitingsovereenkomst is overschreden;
2° de modulatievolumes per relevante periode en de eventueel van toepassing zijnde relevante tijdsblokken, die vastgelegd zijn in de flexibele aansluitingsovereenkomst, zijn overschreden;
3° bij afname bij verbruiksinstallaties met telecontrole wanneer het flexibel vermogen en de eventueel van toepassing zijnde relevante tijdsblokken, die vastgelegd zijn in de flexibele aansluitingsovereenkomst, zijn overschreden.
In afwijking van het eerste lid, punt 1°, ontvangen netgebruikers en de gebruikers aangesloten op het plaatselijk vervoernet van elektriciteit geen compensatie, als de overschrijding van de ingeschatte looptijd de verantwoordelijkheid is van de netgebruikers en de gebruikers aangesloten op het plaatselijk vervoernet van elektriciteit. De Vlaamse Nutsregulator kan de nadere regels bepalen waarbij de overschrijding van de ingeschatte looptijd de verantwoordelijkheid is van de netgebruikers en de gebruikers aangesloten op het plaatselijk vervoernet van elektriciteit in de toepasselijke technische reglementen.
De elektriciteitsdistributienetbeheerder of de beheerder van het plaatselijk vervoernet van elektriciteit, respectievelijk van het distributienet of het plaatselijk vervoernet van elektriciteit waarop de aansluiting zich bevindt en de flexibele aansluitingsovereenkomst wordt afgesloten, vergoedt de modulaties ten gevolge van de toepassing van een flexibele aansluitingsovereenkomst, conform het overleg en de samenwerking, vermeld in artikel 4.1.6, §1, 19°.
De Vlaamse Nutsregulator bepaalt de berekeningswijzen voor die compensatie voor modulaties, vermeld in het eerste lid, bij flexibele aansluitingsovereenkomsten.
```

### flemish-energy-decree-2009 p-70668accfc93f68ba212726a (context by lk-1d5040a0-75a7-45dc-8baf-03506da2fc2a)

```text
§2. De Vlaamse Nutsregulator legt de elektriciteitsdistributienettarieven vast voor zowel de vaste als de flexibele injectie- en afnamecapaciteit bij flexibele aansluitingsovereenkomsten.
```

