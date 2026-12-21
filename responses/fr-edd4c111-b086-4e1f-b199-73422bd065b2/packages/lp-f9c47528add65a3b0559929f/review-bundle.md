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
  "seconds": 10.6,
  "detail": "run by the remote factory executor at 386e6cfbd7d488d9e667db32e19089bf75201b00"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.4,
  "detail": "run by the remote factory executor at 386e6cfbd7d488d9e667db32e19089bf75201b00"
 }
]
```

## lk-46cb9031-ef48-4ef0-af83-9902bd516281

- inputSha256: `c61de53ec3a618c87751b474195755fbbbb0d357e82479274dfb3d3d06997b8a`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-708a4f422bdec7f6895913b8 (context), flemish-energy-decree-2009/p-5f6c423e4ce3d4ce95882908 (cited), flemish-energy-decree-2009/p-6e8b0adc581b7ccf1a223719 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-46cb9031-ef48-4ef0-af83-9902bd516281","kind":"obligation","title":"Flexible connection conditions and conversion to fixed connection","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-5f6c423e4ce3d4ce95882908","versionId":"1538208","versionStart":"2026-02-01","quote":"§1. De elektriciteitsdistributienetbeheerders en de beheerder van het plaatselijk vervoernet van elektriciteit bieden een flexibele aansluitingsovereenkomst aan binnen hun dekkingsgebied onder de volgende voorwaarden:"},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-5f6c423e4ce3d4ce95882908","versionId":"1538208","versionStart":"2026-02-01","quote":"1° de installatie waarvoor een aanvraag wordt ingediend, is geplaatst in een congestiegebied als vermeld in paragraaf 2 of op basis van de netstudie blijkt dat de aansluiting van de installatie congestie veroorzaakt, volgens de methodologie over de toepassing van flexibele aansluitingsovereenkomsten, vermeld in artikel 4.1.17/10, §2;"},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-5f6c423e4ce3d4ce95882908","versionId":"1538208","versionStart":"2026-02-01","quote":"2° bij de aanvraag worden er netinvesteringen gepland als vermeld in paragraaf 3;"},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-5f6c423e4ce3d4ce95882908","versionId":"1538208","versionStart":"2026-02-01","quote":"3° de aanvraag betreft een aansluitingsaanvraag of een aanvraag om de capaciteit van de bestaande aansluiting van een installatie te verhogen."},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-5f6c423e4ce3d4ce95882908","versionId":"1538208","versionStart":"2026-02-01","quote":"Het toepassen van flexibele aansluitingsovereenkomsten vertraagt de ontwikkeling van de netinvesteringen op de elektriciteitsdistributienetten en het plaatselijk vervoernet van elektriciteit niet. De Vlaamse Nutsregulator houdt daarop toezicht via de investeringsplannen van de elektriciteitsdistributienetbeheerders en de beheerder van het plaatselijk vervoernet van elektriciteit, en via de rapportering van de elektriciteitsdistributienetbeheerders en de beheerder van het plaatselijk vervoernet van elektriciteit aan de Vlaamse Nutsregulator conform artikel 4.1.17/13."},{"id":"e6","sourceId":"flemish-energy-decree-2009","passageId":"p-5f6c423e4ce3d4ce95882908","versionId":"1538208","versionStart":"2026-02-01","quote":"Een flexibele aansluitingsovereenkomst wordt omgezet in een vaste aansluitingsovereenkomst zodra de netinvesteringen die daartoe de nodige netcapaciteit beschikbaar maken, voltooid zijn."},{"id":"e7","sourceId":"flemish-energy-decree-2009","passageId":"p-5f6c423e4ce3d4ce95882908","versionId":"1538208","versionStart":"2026-02-01","quote":"Een flexibele aansluitingsovereenkomst kan vroegtijdig worden beëindigd en omgezet worden in een vaste aansluitingsovereenkomst wanneer uit de netontwikkelingsanalyses of de analyses naar aanleiding van het afwegingskader, vermeld in artikel 4.1.19/2, blijkt dat netinvesteringen niet noodzakelijk of aangewezen zijn, en wanneer in onderlinge overeenkomst door de elektriciteitsdistributienetbeheerders of de beheerder van het plaatselijk vervoernet van elektriciteit en de netgebruiker of de gebruiker aangesloten op het plaatselijk vervoernet van elektriciteit is besloten om de flexibele aansluitingsovereenkomst vroegtijdig te beëindigen. De vergoeding die opgelegd wordt in het vijfde lid is hier niet van toepassing."},{"id":"e8","sourceId":"flemish-energy-decree-2009","passageId":"p-5f6c423e4ce3d4ce95882908","versionId":"1538208","versionStart":"2026-02-01","quote":"Als de Vlaamse Nutsregulator op basis van de rapportering, vermeld in artikel 4.1.17/13, of de goedgekeurde investeringsplannen vaststelt dat de voorwaarden voor de flexibele aansluitingsovereenkomst, vermeld in het eerste tot en met het derde lid, niet vervuld zijn, worden alle uitgevoerde en toekomstige modulaties in het kader van de flexibele aansluitingsovereenkomst vergoed volgens de voorwaarden, vermeld in artikel 4.1.17/14, §1."}],"actor":{"text":"Electricity distribution or local electricity transport network operator","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8"]},"action":{"text":"Offer flexible connection where listed congestion, planned investment and connection application conditions are met; do not delay network development; convert to fixed connection when necessary investment completed; compensate all executed and future modulations when regulator establishes stated conditions not met.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8"]},"conditions":[{"text":"Congestion area or study-established congestion; planned investment; application for new connection or capacity increase.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8"]}],"exceptions":[{"text":"Earlier mutual conversion possible when analyses show investments unnecessary or inadvisable; specified fifth-paragraph compensation does not apply to that early conversion.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8"]}],"limitations":["Article 4.1.17/9.. Verify operative version, precise referenced conditions, implementing rules and project-specific classification. Historical dates, rates and support periods do not establish current eligibility. Where a schedule is cited, use exact source rows, not this summary.","Archived wording only; independent legal review required. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-475150f1-969f-4aa3-ada2-b80bf0590587

- inputSha256: `ee9bb27e1c0be50263b66fe142739f7f5aba3d9b439bdc066923acdd3a644c9d`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-a59fa9b37008724f03ca598a (context), flemish-energy-decree-2009/p-03db8e089df0b72a85c6dd32 (cited), flemish-energy-decree-2009/p-a81f547cec85b2756faee42a (context)

```json
{"schemaVersion":"1.1.0","id":"lk-475150f1-969f-4aa3-ada2-b80bf0590587","kind":"financial","title":"VEKA fine for inaccurate production installation start-date information","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-03db8e089df0b72a85c6dd32","versionId":"1462769","versionStart":"2023-01-08","quote":"§1. Wanneer het VEKA vaststelt dat de eigenaar van een productie-installatie of de natuurlijke persoon of rechtspersoon die daartoe door hem werd aangewezen in toepassing van artikel 1.1.3, 113° /2 van dit decreet informatie heeft overgemaakt die door het VEKA werd opgevraagd en die volgens de op dat moment gekende feiten niet consistent of niet in overeenstemming is met de realiteit, en die een correcte bepaling van de startdatum in de weg staat, dan kan het VEKA die eigenaar, of de natuurlijke persoon of rechtspersoon die daartoe door hem werd aangewezen, een administratieve geldboete opleggen die minimaal 100 % en maximaal 130 % bedraagt van de onterecht ontvangen steun. De onterecht ontvangen steun wordt berekend als het aantal onterecht toegekende certificaten vermenigvuldigd met de bandingdeler."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-03db8e089df0b72a85c6dd32","versionId":"1462769","versionStart":"2023-01-08","quote":"Indien voor de productie-installatie waarvoor de inconsistente of foutieve gegevens, vermeld in het eerste lid, aan het VEKA werden verstrekt door het VEKA reeds een bandingfactor werd berekend, dan komt deze bandingfactor te vervallen. In voorkomend geval wordt opnieuw een bandingfactor berekend."}],"actor":{"text":"VEKA and production installation owner or designated person","evidenceIds":["e1","e2"]},"action":{"text":"VEKA may impose administrative fine where requested inconsistent or unrealistic information prevents correct start-date determination; existing banding factor lapses and is recalculated where appropriate.","evidenceIds":["e1","e2"]},"conditions":[{"text":"VEKA establishes conditions in article 13.4.2/1 §1.","evidenceIds":["e1","e2"]}],"quantities":[{"text":"Fine 100% to 130% of wrongly received support; support calculated as wrongly awarded certificate count multiplied by banding divisor.","evidenceIds":["e1","e2"]}],"limitations":["Article 13.4.2/1 §1. Discretionary fine; verify evidence and referenced definitions.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-4840d547-abd7-4423-a4f6-516a830ed56d

- inputSha256: `22dafa8ac03a11fd4e80bd340b1cd5af79d7afdb6ba1a0cc5ec7377dfbf4c751`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-6fc34a970760033eaa13d604 (context), flemish-energy-decree-2009/p-c62be3865430a1f96ce48a88 (cited), flemish-energy-decree-2009/p-f8e4841e26f61d692e7076e2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4840d547-abd7-4423-a4f6-516a830ed56d","kind":"financial","title":"Public administration building-energy reporting enforcement","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-c62be3865430a1f96ce48a88","versionId":"1540886","versionStart":"2026-03-21","quote":"§1. Als het VEKA vaststelt dat in strijd met artikel 12.3.1 de door de Vlaamse Regering vastgestelde verplichting om jaarlijks te rapporteren over de energieverbruiks- en productiegegevens en fysische kenmerken van de gebouwen in gebruik, eigendom, erfpacht of opstal van openbare besturen niet tijdig of niet waarheidsgetrouw werd gerespecteerd, kan het VEKA aan het openbaar bestuur op wie de verplichting rust een administratieve geldboete opleggen van 500 euro tot en met 50.000 euro."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-c62be3865430a1f96ce48a88","versionId":"1540886","versionStart":"2026-03-21","quote":"Het VEKA kan ook een nieuwe termijn vastleggen waarin de verplichtingen, vermeld in het eerste lid, moeten worden nageleefd."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-c62be3865430a1f96ce48a88","versionId":"1540886","versionStart":"2026-03-21","quote":"Als het openbaar bestuur in gebreke blijft als de termijn, vermeld in het tweede lid, is verstreken, kan het VEKA het openbaar bestuur een administratieve geldboete opleggen in de vorm van een dwangsom. De voormelde dwangsom bedraagt 50 euro per dag dat de termijn, vermeld in het tweede lid, wordt overschreden."}],"actor":{"text":"Public administration subject to article 12.3.1 annual reporting duty.","evidenceIds":["e1"]},"action":{"text":"Article 13.4.16(1) permits EUR 500–50,000 fine for late or inaccurate annual building energy and physical-characteristics reporting, may set a new deadline and may impose EUR 50/day coercive payment after continued default.","evidenceIds":["e1","e2","e3"]},"limitations":["P1-011 package rq-fa5b756d52c7318f0a36359912d42929. Archived Codex versions beginning 21 March 2026; verify authentic current text and commencement.","Public administration-specific; verify implementing duty and reporting scope, not a general contractor fine.","Independent review required. No executable rule; empty collections do not imply absence."]}
```

## lk-49c28c76-fae4-4862-aa8d-89324d7898d5

- inputSha256: `a77356e4b59cfd1df869d4b57d7d61b0bedb36e2512b461b8e109197f420adb3`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-60fe4db55083fa2bcfd7bdaf (context), flemish-energy-decree-2009/p-98d31684e3ee09b60910b22c (cited), flemish-energy-decree-2009/p-11dcd52568b9b8585b8b35a9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-49c28c76-fae4-4862-aa8d-89324d7898d5","kind":"financial","title":"Minimum EPC label enforcement and non-cumulation","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-98d31684e3ee09b60910b22c","versionId":"1540880","versionStart":"2026-03-21","quote":"§ 3. Als bij toepassing van artikel 11.2.2 blijkt dat de eigenaar geen geldig energieprestatiecertificaat aan de koper heeft overgedragen of aan de huurder of de houder van een zakelijk recht ter beschikking gesteld heeft, en de betrokkene werd gehoord of naar behoren werd opgeroepen, legt het VEKA hem een administratieve geldboete op die niet lager is dan 500 euro, en niet hoger dan 5.000 euro."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-98d31684e3ee09b60910b22c","versionId":"1540880","versionStart":"2026-03-21","quote":"Die administratieve geldboete kan niet worden gecumuleerd met de sanctie vermeld in § 2."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-98d31684e3ee09b60910b22c","versionId":"1540880","versionStart":"2026-03-21","quote":"§ 3/1. Als bij de controle blijkt dat voor een te koop of te huur gesteld gebouw, of voor een gebouw waarop een zakelijk recht wordt gevestigd, waarvoor een energieprestatiecertificaat beschikbaar dient te zijn, de gegevens, vermeld in artikel 11.2.1, §3, eerste lid, niet worden vermeld in de publiciteit die wordt gemaakt, of indien het vermelde label of energiescore, het vermelde aandeel hernieuwbare energie of het label dat op basis daarvan bepaald is, het vermelde adres van het gebouw of de vermelde unieke code van het energieprestatiecertificaat niet met het inspectieprotocol overeenstemt, kan het VEKA de eigenaar of gebruiker een administratieve geldboete opleggen, die niet lager mag zijn dan 500 euro, noch hoger dan 5.000 euro."},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-98d31684e3ee09b60910b22c","versionId":"1540880","versionStart":"2026-03-21","quote":"In afwijking van het eerste lid legt het VEKA een administratieve geldboete op aan de opdrachthouder, lasthebber of gevolmachtigde als de eigenaar of gebruiker die opdrachthouder, lasthebber of gevolmachtigde gebruikte in het kader van het te koop of te huur stellen van het gebouw. De voormelde administratieve geldboete is niet lager dan 750 euro en niet hoger dan 5000 euro."},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-98d31684e3ee09b60910b22c","versionId":"1540880","versionStart":"2026-03-21","quote":"Die administratieve geldboete kan voor de eigenaar of gebruiker niet worden gecumuleerd met de sanctie, vermeld in paragraaf 2 of 3."},{"id":"e6","sourceId":"flemish-energy-decree-2009","passageId":"p-98d31684e3ee09b60910b22c","versionId":"1540880","versionStart":"2026-03-21","quote":"§3/1/1. Als zou blijken dat de eigenaar, de houder van een zakelijk recht of de gebruiker van een gebouw dat krachtens artikel 11.2.1, §1, vierde lid, een"},{"id":"e7","sourceId":"flemish-energy-decree-2009","passageId":"p-98d31684e3ee09b60910b22c","versionId":"1540880","versionStart":"2026-03-21","quote":"minimaal energieprestatielabel moet behalen, niet over een geldig energieprestatiecertificaat met het vereiste energielabel beschikt, legt het VEKA een administratieve geldboete op die niet lager dan 500 euro, en niet hoger dan 200.000 euro is, op voorwaarde dat de eigenaar of gebruiker is gehoord of naar behoren is opgeroepen."},{"id":"e8","sourceId":"flemish-energy-decree-2009","passageId":"p-98d31684e3ee09b60910b22c","versionId":"1540880","versionStart":"2026-03-21","quote":"Het VEKA legt ook een nieuwe termijn vast waarin de voormelde eigenaar of gebruiker alsnog over een geldig energieprestatiecertificaat met het vereiste energielabel moet beschikken."},{"id":"e9","sourceId":"flemish-energy-decree-2009","passageId":"p-98d31684e3ee09b60910b22c","versionId":"1540880","versionStart":"2026-03-21","quote":"Als de natuurlijke persoon of de rechtspersoon nog altijd in gebreke blijft als de termijn, vermeld in het tweede lid, is verstreken, kan het VEKA hem of haar een nieuwe administratieve geldboete opleggen als vermeld in het eerste lid. Het VEKA legt ook een nieuwe termijn vast waarin de verplichting, vermeld in het eerste lid, alsnog moet worden nageleefd. De voormelde procedure wordt herhaald tot aan de op grond van artikel 11.2.1, §1, vierde lid, vastgestelde verplichting is voldaan."},{"id":"e10","sourceId":"flemish-energy-decree-2009","passageId":"p-98d31684e3ee09b60910b22c","versionId":"1540880","versionStart":"2026-03-21","quote":"Die administratieve geldboete kan niet worden gecumuleerd met de sancties, vermeld in paragraaf 2 of artikel 13.4.9/1."},{"id":"e11","sourceId":"flemish-energy-decree-2009","passageId":"p-98d31684e3ee09b60910b22c","versionId":"1540880","versionStart":"2026-03-21","quote":"§ 3/2. Indien blijkt dat de instrumenterende ambtenaar of een derde de hem op grond van artikel 11.2.2, § 3, opgelegde verplichtingen niet heeft nageleefd, en de betrokkene werd gehoord of naar behoren opgeroepen, dan kan het VEKA hem een administratieve geldboete opleggen die niet lager is dan 250 euro en niet hoger dan 5000 euro."}],"actor":{"text":"Owner, real-right holder or user of a building subject to a minimum energy performance label.","evidenceIds":["e1"]},"action":{"text":"Article 13.4.10(3/1/1) specifies EUR 500–200,000 for absence of a valid EPC with required label, with the stated hearing/summons condition and new compliance deadline. Further fines may follow continued default, with new deadlines until compliance. The fine cannot be cumulated with paragraph 2 or article 13.4.9/1 sanctions.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11"]},"limitations":["P1-011 package rq-fa5b756d52c7318f0a36359912d42929. Archived Codex versions beginning 21 March 2026; verify authentic current text and commencement.","The implementing minimum-label requirement and its applicability must be verified; not every building or EPC has that obligation.","Independent review required. No executable rule; empty collections do not imply absence."]}
```

## lk-4ce4b13b-258d-473d-897c-538d9ee7bb28

- inputSha256: `fb4b1130c0e856fe4e49db43bad75939c08255fdc396175e30a8d123a6dad27e`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-0646adc542ed9ee05ad71865 (context), flemish-energy-decree-2009/p-a24546719eb4616f617c6803 (cited), flemish-energy-decree-2009/p-2b29d20d97477736145639b0 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-4ce4b13b-258d-473d-897c-538d9ee7bb28","kind":"reference","title":"Energy-house cooperation agreements for home renovation lending","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-a24546719eb4616f617c6803","versionId":"1463228","versionStart":"2023-01-23","quote":"§ 2. De Vlaamse Regering bepaalt de minimale voorwaarden waaraan de energiehuizen, vermeld in § 1, eerste lid, 1°, dienen te voldoen. Tussen het Vlaamse Gewest en elke energiehuis wordt een samenwerkingsovereenkomst gesloten. De Vlaamse Regering kan een tegemoetkoming geven in de personeels- en werkingskosten van de energiehuizen."}],"actor":{"text":"Flemish Government and Flemish Region","evidenceIds":["e1"]},"action":{"text":"Set minimum conditions for energy houses in referenced loan channel; conclude cooperation agreement with each energy house; Government may contribute to personnel and operating costs.","evidenceIds":["e1"]},"limitations":["Article 8.2.2 §2. Verify implementing agreements and conditions.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-4db62a0c-58a4-4d4a-9c9b-e15a2736c1ee

- inputSha256: `35be70407da89a9d190c667be3eaba02a574135960360e295fb6a295fca80b5f`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-112ce9ac60ff934670d8df34 (context), flemish-energy-decree-2009/p-5263c5004102ce21ba80aa26 (cited), flemish-energy-decree-2009/p-a1c0bf7882c4661901941a49 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-4db62a0c-58a4-4d4a-9c9b-e15a2736c1ee","kind":"financial","title":"Thermal disconnection and reconnection costs","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-5263c5004102ce21ba80aa26","versionId":"1313788","versionStart":"2019-04-01","quote":"§ 2. In het geval, vermeld in paragraaf 1, eerste lid, 1°, zijn alle kosten die verbonden zijn aan de afsluiting of heraansluiting van de huishoudelijke afnemer van thermische energie, ten laste van de warmte- of koudenetbeheerder, tenzij de warmte- of koudenetbeheerder kan aantonen dat de oorzaak van de onveiligheid toegeschreven kan worden aan de huishoudelijke afnemer van thermische energie of aan de eigenaar van de woning."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-5263c5004102ce21ba80aa26","versionId":"1313788","versionStart":"2019-04-01","quote":"In de gevallen, vermeld in paragraaf 1, eerste lid, 2°, zijn alle kosten die verbonden zijn aan de afsluiting en de heraansluiting van de woning, ten laste van de eigenaar van de woning."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-5263c5004102ce21ba80aa26","versionId":"1313788","versionStart":"2019-04-01","quote":"In de gevallen, vermeld in paragraaf 1, eerste lid, 3°, 4°, 5°, 6° en 7°, zijn alle kosten die verbonden zijn aan de afsluiting en de heraansluiting van de huishoudelijke afnemer van thermische energie, ten laste van die huishoudelijke afnemer."},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-5263c5004102ce21ba80aa26","versionId":"1313788","versionStart":"2019-04-01","quote":"In afwijking van de vorige leden zijn de kosten die verbonden zijn aan de heraansluiting, altijd ten laste van de warmte- of koudenetbeheerder als blijkt dat de huishoudelijke afnemer van thermische energie ten onrechte is afgesloten."}],"actor":{"text":"Heat or cooling network operator, owner or household thermal-energy customer depending on statutory case","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"Allocate disconnection and reconnection costs to operator in safety case, owner in vacant-dwelling case, and household customer in cases 3–7.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"Applicable article 6.2.2 §1 case.","evidenceIds":["e1","e2","e3","e4"]}],"exceptions":[{"text":"Safety costs may be attributed to customer or owner if operator proves cause attributable to them; reconnection costs always borne by operator if customer wrongly disconnected.","evidenceIds":["e1","e2","e3","e4"]}],"limitations":["Article 6.2.2 §2. Verify statutory grounds and attribution of unsafe conditions.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-4e675b1d-8572-4dd7-8fd3-af64a7d7a924

- inputSha256: `484d9bd5b8ff5eeecf4a0daa12df1343921ceca01cf1fa99a69026362cf3956a`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-e193d2346025027068b11802 (context), flemish-energy-decree-2009/p-ee8bcc74ff7873c4df4fdd11 (cited), flemish-energy-decree-2009/p-fb6a1a2525d03ee23247fc14 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-4e675b1d-8572-4dd7-8fd3-af64a7d7a924","kind":"prohibition","title":"Oil boiler replacement conditions in existing buildings","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-ee8bcc74ff7873c4df4fdd11","versionId":"1490032","versionStart":"2023-12-17","quote":"Met behoud van de toepassing van het eerste lid mag bij bestaande residentiële gebouwen en bij niet-residentiële gebouwen vanaf 1 januari 2022 alleen nog een stookolieketel of een ketellichaam worden vervangen door een andere stookolieketel of een ander ketellichaam, of een andere verwarmingstechnologie dan een stookolieketel worden vervangen door een stookolieketel, als er ter hoogte van het gebouw geen aardgasnet in de straat beschikbaar is of als het gebouw niet door een onderboring op de aardgasleiding aan de overkant van de straat kan worden aangesloten."}],"actor":{"text":"Covered heating-system replacement in existing residential or non-residential buildings.","evidenceIds":["e1"]},"action":{"text":"Replacement with an oil boiler or boiler body is only allowed in the stated network-availability circumstances, without prejudice to the first paragraph.","evidenceIds":["e1"]},"conditions":[{"text":"Existing building; oil boiler/body replacement or switch from other heating technology to oil.","evidenceIds":["e1"]}],"exceptions":[{"text":"No natural gas network available in the street at the building, or no connection possible by boring to the gas line across the street.","evidenceIds":["e1"]}],"timing":[{"text":"From 1 January 2022.","evidenceIds":["e1"]}],"limitations":["Article 11.1/1.3 second paragraph; establish the actual network facts and current legal version.","Archived source wording only. Verify authentic publication, later amendments, effective dates, related provisions and actual applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-4ea5f702-452a-4a0b-b15a-ff5723322e09

- inputSha256: `affddc5b5909c64d69aae51091745980a6a5cdfeca8c8dc89894a46d3210e31a`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-f68f775fc1403a16980687f1 (context), flemish-energy-decree-2009/p-09acae613b1fe848935666e4 (cited), flemish-energy-decree-2009/p-a0a378f649789ea8c6e6b1e8 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-4ea5f702-452a-4a0b-b15a-ff5723322e09","kind":"deadline","title":"Historical initial 2018 levy remittance deadline","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-09acae613b1fe848935666e4","versionId":"1327752","versionStart":"2018-01-01","quote":"§ 2. In afwijking van artikel 14.2.2, dienen de eerste doorstortingen door de toegangshouders op de rekening van het Vlaamse Gewest van alle door hen conform artikel 14.2.2, § 1, voor het heffingsjaar 2018 reeds geïnde heffingen pas tegen uiterlijk 30 juli 2018 te geschieden."}],"actor":{"text":"Access holder","evidenceIds":["e1"]},"action":{"text":"Remit first collected 2018 levies to the account of the Flemish Region by the transitional deadline.","evidenceIds":["e1"]},"conditions":[{"text":"Levies already collected under article 14.2.2 §1 for levy year 2018.","evidenceIds":["e1"]}],"timing":[{"text":"By 30 July 2018.","evidenceIds":["e1"]}],"limitations":["Article 14.2.3 §2; historical transition only.","Archived wording only; verify authentic publication, operative dates, cross-references, calculation notation, units and implementing provisions. Evidence extraction preserves flattened text, not mathematical layout. Independent legal and technical review required; not an executable rule."]}
```

## lk-4ec02145-37f6-4e98-b314-e0fbd685a999

- inputSha256: `cfcfce6bf2b20aa9368c0803475107251ffbbaeeed36bd9e0e5c5a076b25285c`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-1d5a7db94426f6be2a769d04 (context), flemish-energy-decree-2009/p-038f77b021a70c7b45a68ea0 (cited), flemish-energy-decree-2009/p-2b6fd0d3ae6c2299b1d87e95 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-4ec02145-37f6-4e98-b314-e0fbd685a999","kind":"reference","title":"Protected volume determination for missing or deficient EPB declaration","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-038f77b021a70c7b45a68ea0","versionId":"1490045","versionStart":"2023-12-17","quote":"1.9 Bepaling van het beschermd volume als de EPB-aangifte niet voldoet aan de voorwaarden voor de vorm en de inhoud of als de EPB-aangifte niet of laattijdig wordt ingediend."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-038f77b021a70c7b45a68ea0","versionId":"1490045","versionStart":"2023-12-17","quote":"Het beschermd volume wordt overgenomen uit de ingediende startverklaring met voorafberekening. Bij het ontbreken van de startverklaring wordt het beschermd volume berekend op basis van de vergunningsplannen of wordt het totaal volume van het gebouw overgenomen uit het statistisch formulier bij de stedenbouwkundige vergunning of het aanvraagformulier bij de omgevingsvergunning voor stedenbouwkundige handelingen. Als het gebouw verschillende EPB-eenheden omvat waarvoor een EPB-aangifte moet worden ingediend, wordt het volume per EPB-eenheid bepaald door het totaal volume van het gebouw forfaitair te verminderen met 10 % (ingenomen volume gemeenschappelijke delen) en daarna te delen door het aantal EPB-eenheden."}],"actor":{"text":"Authority calculating administrative fine for EPB declarant","evidenceIds":["e1","e2"]},"action":{"text":"Use protected volume from submitted start declaration with preliminary calculation; if absent calculate from permit plans or take total building volume from specified statistical or environmental-permit application form; for multiple EPB units requiring declaration determine per-unit volume by reducing total building volume by 10% and dividing by number of units.","evidenceIds":["e1","e2"]},"conditions":[{"text":"EPB declaration deficient in form or content, not submitted or submitted late.","evidenceIds":["e1","e2"]}],"quantities":[{"text":"10% flat reduction for common parts in multi-unit calculation.","evidenceIds":["e1","e2"]}],"limitations":["Annex part 1 section 1.9; verify source hierarchy and statutory sanction provisions.","Archived wording only; verify authentic publication, operative dates, cross-references, calculation notation, units and implementing provisions. Evidence extraction preserves flattened text, not mathematical layout. Independent legal and technical review required; not an executable rule."]}
```

## lk-4f6c37ab-3c88-407a-b5f1-b590bca0a0a9

- inputSha256: `42195cd41682117cdb62ef1ecbbaf5b874fe51707344c8ead3f04699d7277a4c`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-2b29d20d97477736145639b0 (context), flemish-energy-decree-2009/p-07fa902181525814c8368ecc (cited), flemish-energy-decree-2009/p-9cf7c27407ac959b449ec1cb (context)

```json
{"schemaVersion":"1.1.0","id":"lk-4f6c37ab-3c88-407a-b5f1-b590bca0a0a9","kind":"prohibition","title":"Network operator commercial energy services restrictions and transition","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-07fa902181525814c8368ecc","versionId":"1481706","versionStart":"2023-09-04","quote":"Een netbeheerder en zijn werkmaatschappij ondernemen geen activiteiten inzake het aanbieden van commerciële energiediensten of het optreden als aggregator, deelnemer aan flexibiliteit of dienstverlener van flexibiliteit."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-07fa902181525814c8368ecc","versionId":"1481706","versionStart":"2023-09-04","quote":"Niettegenstaande het eerste lid kan de netbeheerder of zijn werkmaatschappij tot uiterlijk 31 december 2024 diensten aanbieden aan aandeelhouders/vennoten of op grond van een openbaredienstverplichting die door dit decreet en zijn uitvoeringsbesluiten worden opgelegd, of die voortvloeien uit de gunning van overheidsopdrachten, uitgeschreven door een andere aanbestedende overheid dan de overheden die aandeelhouder/vennoot zijn en voor zover die gunning betrekking heeft op energiediensten die rechtstreeks ten gunste komen van die aandeelhouders/vennoten. De netbeheerder of zijn werkmaatschappij kan de uitvoering van de voormelde diensten die uiterlijk op 31 december 2024 al zijn opgestart, voortzetten tot uiterlijk 31 december 2027."}],"actor":{"text":"Network operator and operating company","evidenceIds":["e1","e2"]},"action":{"text":"Do not offer commercial energy services or act as aggregator, flexibility participant or flexibility service provider.","evidenceIds":["e1","e2"]},"exceptions":[{"text":"Specified shareholder/member services, public-service obligations and qualifying public procurement services allowed under transition; qualifying services already started by 31 December 2024 may continue until 31 December 2027.","evidenceIds":["e1","e2"]}],"timing":[{"text":"Transition dates 31 December 2024 and 31 December 2027.","evidenceIds":["e1","e2"]}],"limitations":["Article 4.1.8/1. Verify actual service classification, transition eligibility and amendments.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-energy-decree-2009 p-708a4f422bdec7f6895913b8 (context by lk-46cb9031-ef48-4ef0-af83-9902bd516281)

```text
§3. Met betrekking tot de gestandaardiseerde marktproducten uit paragraaf 1, die zijn goedgekeurd door de Vlaamse Nutsregulator, lanceren de elektriciteitsdistributienetbeheerders en de beheerder van het plaatselijk vervoernet van elektriciteit, ten minste in de door de hen aangeduide congestiegebieden, op regelmatige basis marktvragen voor de aankoop van flexibiliteitsdiensten, voor het beheer van lokale congestie binnen hun dekkingsgebied of voor redispatching. De Vlaamse Nutsregulator kan voor het lanceren van die marktvragen verdere regels vastleggen in de toepasselijke technische reglementen.
```

### flemish-energy-decree-2009 p-5f6c423e4ce3d4ce95882908 (cited by lk-46cb9031-ef48-4ef0-af83-9902bd516281)

```text
§1. De elektriciteitsdistributienetbeheerders en de beheerder van het plaatselijk vervoernet van elektriciteit bieden een flexibele aansluitingsovereenkomst aan binnen hun dekkingsgebied onder de volgende voorwaarden:
1° de installatie waarvoor een aanvraag wordt ingediend, is geplaatst in een congestiegebied als vermeld in paragraaf 2 of op basis van de netstudie blijkt dat de aansluiting van de installatie congestie veroorzaakt, volgens de methodologie over de toepassing van flexibele aansluitingsovereenkomsten, vermeld in artikel 4.1.17/10, §2;
2° bij de aanvraag worden er netinvesteringen gepland als vermeld in paragraaf 3;
3° de aanvraag betreft een aansluitingsaanvraag of een aanvraag om de capaciteit van de bestaande aansluiting van een installatie te verhogen.
Het toepassen van flexibele aansluitingsovereenkomsten vertraagt de ontwikkeling van de netinvesteringen op de elektriciteitsdistributienetten en het plaatselijk vervoernet van elektriciteit niet. De Vlaamse Nutsregulator houdt daarop toezicht via de investeringsplannen van de elektriciteitsdistributienetbeheerders en de beheerder van het plaatselijk vervoernet van elektriciteit, en via de rapportering van de elektriciteitsdistributienetbeheerders en de beheerder van het plaatselijk vervoernet van elektriciteit aan de Vlaamse Nutsregulator conform artikel 4.1.17/13.
Een flexibele aansluitingsovereenkomst wordt omgezet in een vaste aansluitingsovereenkomst zodra de netinvesteringen die daartoe de nodige netcapaciteit beschikbaar maken, voltooid zijn.
Een flexibele aansluitingsovereenkomst kan vroegtijdig worden beëindigd en omgezet worden in een vaste aansluitingsovereenkomst wanneer uit de netontwikkelingsanalyses of de analyses naar aanleiding van het afwegingskader, vermeld in artikel 4.1.19/2, blijkt dat netinvesteringen niet noodzakelijk of aangewezen zijn, en wanneer in onderlinge overeenkomst door de elektriciteitsdistributienetbeheerders of de beheerder van het plaatselijk vervoernet van elektriciteit en de netgebruiker of de gebruiker aangesloten op het plaatselijk vervoernet van elektriciteit is besloten om de flexibele aansluitingsovereenkomst vroegtijdig te beëindigen. De vergoeding die opgelegd wordt in het vijfde lid is hier niet van toepassing.
Als de Vlaamse Nutsregulator op basis van de rapportering, vermeld in artikel 4.1.17/13, of de goedgekeurde investeringsplannen vaststelt dat de voorwaarden voor de flexibele aansluitingsovereenkomst, vermeld in het eerste tot en met het derde lid, niet vervuld zijn, worden alle uitgevoerde en toekomstige modulaties in het kader van de flexibele aansluitingsovereenkomst vergoed volgens de voorwaarden, vermeld in artikel 4.1.17/14, §1.
```

### flemish-energy-decree-2009 p-6e8b0adc581b7ccf1a223719 (context by lk-46cb9031-ef48-4ef0-af83-9902bd516281)

```text
§2. De elektriciteitsdistributienetbeheerders en de beheerder van het plaatselijk vervoernet van elektriciteit identificeren congestiegebieden binnen hun dekkingsgebied aan de hand van capaciteitskaarten.
De capaciteitskaarten beschrijven de huidige en toekomstige beschikbare netcapaciteit op de elektriciteitsdistributienetten en het plaatselijk vervoernet van elektriciteit, ten minste op basis van de meest recente goedgekeurde investeringsplannen en de meest recente aansluitingsaanvragen op de elektriciteitsdistributienetten en het plaatselijk vervoernet van elektriciteit. De toekomstige capaciteitskaart geeft de beschikbare netcapaciteit weer voor ten minste de volgende drie jaar na de publicatie ervan. De capaciteitskaarten worden ten minste maandelijks geactualiseerd.
Bij de opmaak van de capaciteitskaarten houden de elektriciteitsdistributienetbeheerders en de beheerder van het plaatselijk vervoernet van elektriciteit rekening met de openbare veiligheid en de vertrouwelijkheid van gegevens.
De elektriciteitsdistributienetbeheerders en de beheerder van het plaatselijk vervoernet van elektriciteit publiceren de capaciteitskaarten op hun website.
De toepassing van een flexibele aansluitingsovereenkomst volgt uit de netstudie die gekoppeld is aan de aanvraag van de aansluiting of de aanvraag van de verhoging van de capaciteit van de bestaande aansluiting.
```

### flemish-energy-decree-2009 p-a59fa9b37008724f03ca598a (context by lk-475150f1-969f-4aa3-ada2-b80bf0590587)

```text
De personeelsleden van het VEKA zijn bevoegd voor de controle op de naleving van de voorwaarden en de verplichtingen die opgelegd zijn op basis van artikelen 7.1.1, 7.1.2, 7.1.4/1, 7.1/1.1, 7.6.1, 7.6.2, 7.7.1 en 7.7.2 en titel VIII van dit decreet en de uitvoeringsbesluiten ervan en voor het opleggen van de administratieve geldboetes.
De personeelsleden van het VEKA kunnen daartoe aan de betrokkenen alle gegevens en inlichtingen vragen die nodig zijn voor de uitoefening van hun taken. De betrokkene aan wie een vraag is gericht om gegevens en inlichtingen te verstrekken, moet binnen de door de bevoegde personeelsleden bepaalde redelijke termijn alle medewerking verlenen.
```

### flemish-energy-decree-2009 p-03db8e089df0b72a85c6dd32 (cited by lk-475150f1-969f-4aa3-ada2-b80bf0590587)

```text
§1. Wanneer het VEKA vaststelt dat de eigenaar van een productie-installatie of de natuurlijke persoon of rechtspersoon die daartoe door hem werd aangewezen in toepassing van artikel 1.1.3, 113° /2 van dit decreet informatie heeft overgemaakt die door het VEKA werd opgevraagd en die volgens de op dat moment gekende feiten niet consistent of niet in overeenstemming is met de realiteit, en die een correcte bepaling van de startdatum in de weg staat, dan kan het VEKA die eigenaar, of de natuurlijke persoon of rechtspersoon die daartoe door hem werd aangewezen, een administratieve geldboete opleggen die minimaal 100 % en maximaal 130 % bedraagt van de onterecht ontvangen steun. De onterecht ontvangen steun wordt berekend als het aantal onterecht toegekende certificaten vermenigvuldigd met de bandingdeler.
Indien voor de productie-installatie waarvoor de inconsistente of foutieve gegevens, vermeld in het eerste lid, aan het VEKA werden verstrekt door het VEKA reeds een bandingfactor werd berekend, dan komt deze bandingfactor te vervallen. In voorkomend geval wordt opnieuw een bandingfactor berekend.
```

### flemish-energy-decree-2009 p-a81f547cec85b2756faee42a (context by lk-475150f1-969f-4aa3-ada2-b80bf0590587)

```text
§2. Wanneer het VEKA vaststelt dat de eigenaar van een productie-installatie of de natuurlijke persoon of rechtspersoon die daartoe door hem werd aangewezen in toepassing van artikel 7.1.1., artikel 7.1.2, 7.1.3 en 7.1/1.1 informatie heeft overgemaakt die door het VEKA werd opgevraagd en die volgens de op dat moment gekende feiten niet consistent of niet in overeenstemming is met de realiteit, en die een correcte toepassing van deze bepalingen van dit decreet in de weg staat, dan kan het VEKA die eigenaar, of de natuurlijke persoon of rechtspersoon die daartoe door hem werd aangewezen, een administratieve geldboete opleggen die minimaal 100 % en maximaal 130 % bedraagt van de onterecht ontvangen steun. De onterecht ontvangen steun wordt berekend als het aantal onterecht toegekende certificaten vermenigvuldigd met de bandingdeler.
Indien voor de productie-installatie waarvoor de inconsistente of foutieve gegevens, vermeld in het eerste lid, aan het VEKA werden verstrekt door het VEKA reeds een bandingfactor werd berekend, dan komt deze bandingfactor te vervallen. In voorkomend geval wordt opnieuw een bandingfactor berekend.
```

### flemish-energy-decree-2009 p-6fc34a970760033eaa13d604 (context by lk-4840d547-abd7-4423-a4f6-516a830ed56d)

```text
§ 2. De procedure, vermeld in artikel 13.4.8, is van overeenkomstige toepassing.
```

### flemish-energy-decree-2009 p-c62be3865430a1f96ce48a88 (cited by lk-4840d547-abd7-4423-a4f6-516a830ed56d)

```text
§1. Als het VEKA vaststelt dat in strijd met artikel 12.3.1 de door de Vlaamse Regering vastgestelde verplichting om jaarlijks te rapporteren over de energieverbruiks- en productiegegevens en fysische kenmerken van de gebouwen in gebruik, eigendom, erfpacht of opstal van openbare besturen niet tijdig of niet waarheidsgetrouw werd gerespecteerd, kan het VEKA aan het openbaar bestuur op wie de verplichting rust een administratieve geldboete opleggen van 500 euro tot en met 50.000 euro.
Het VEKA kan ook een nieuwe termijn vastleggen waarin de verplichtingen, vermeld in het eerste lid, moeten worden nageleefd.
Als het openbaar bestuur in gebreke blijft als de termijn, vermeld in het tweede lid, is verstreken, kan het VEKA het openbaar bestuur een administratieve geldboete opleggen in de vorm van een dwangsom. De voormelde dwangsom bedraagt 50 euro per dag dat de termijn, vermeld in het tweede lid, wordt overschreden.
```

### flemish-energy-decree-2009 p-f8e4841e26f61d692e7076e2 (context by lk-4840d547-abd7-4423-a4f6-516a830ed56d)

```text
§2. De procedure, vermeld in artikel 13.4.8, is van overeenkomstige toepassing.
```

### flemish-energy-decree-2009 p-60fe4db55083fa2bcfd7bdaf (context by lk-49c28c76-fae4-4862-aa8d-89324d7898d5)

```text
§ 2. Als zou blijken dat de eigenaar of gebruiker van een gebouw die krachtens artikel 11.2.1, § 1, eerste lid, over een energieprestatiecertificaat moet beschikken, niet over een geldig energieprestatiecertificaat beschikt, legt het VEKA hem, op voorwaarde dat de eigenaar of gebruiker werd gehoord of naar behoren werd opgeroepen, een administratieve geldboete op die niet lager is dan 500 euro, en niet hoger dan 5.000 euro.
Het VEKA kan een nieuwe termijn vastleggen waarbinnen de op grond van artikel 11.2.1, §1, eerste lid, vastgestelde verplichting alsnog moet worden nageleefd.
Als de eigenaar of gebruiker van het gebouw bij het verstrijken van de termijn, vermeld in het tweede lid, nog steeds in gebreke blijft, legt het VEKA hem een nieuwe administratieve geldboete op als bedoeld in het eerste lid. Het VEKA legt ook een nieuwe termijn vast waarbinnen de betreffende verplichting alsnog moet worden nageleefd. Deze procedure wordt herhaald tot aan de op grond van artikel 11.2.1, §1, eerste lid, vastgestelde verplichting is voldaan.
```

### flemish-energy-decree-2009 p-98d31684e3ee09b60910b22c (cited by lk-49c28c76-fae4-4862-aa8d-89324d7898d5)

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

### flemish-energy-decree-2009 p-11dcd52568b9b8585b8b35a9 (context by lk-49c28c76-fae4-4862-aa8d-89324d7898d5)

```text
§ 4. De procedure in artikel 13.4.8 is van overeenkomstige toepassing.
```

### flemish-energy-decree-2009 p-0646adc542ed9ee05ad71865 (context by lk-4ce4b13b-258d-473d-897c-538d9ee7bb28)

```text
§1. De Vlaamse Regering kan leningen verstrekken ter ondersteuning van investeringen in het kader van de bevordering van het rationeel energieverbruik of de woningkwaliteit, door:
1° via energiehuizen leningen aan eigenaars of aan eindafnemers te verstrekken voor de financiering van investeringen in privéwoningen die dienen als hoofdverblijfplaats, of voor de financiering van investeringen aan de gemene delen van het gebouw waartoe een privéwoning waarvan ze eigenaar zijn, behoort;
2° het rechtstreeks verstrekken van deze leningen aan eindafnemers.
De Vlaamse Regering kan de modaliteiten voor de leningen bepalen evenals de procedure voor aanvraag en toekenning.
De Vlaamse Regering kan voorwaarden koppelen aan het verkrijgen van een lening, zoals de opmaak van een energieprestatiecertificaat, het behalen van een minimaal energieprestatieniveau of het voldoen aan de elementaire veiligheids-, gezondheids- en woonkwaliteitsvereisten, vastgesteld met toepassing van artikel 3.1 van de Vlaamse Codex Wonen van 2021.
De Vlaamse Regering kan bij het verstrekken van de leningen, vermeld in het eerste lid, gebruikmaken van de diensten van het PMV/z-Leningen.
```

### flemish-energy-decree-2009 p-a24546719eb4616f617c6803 (cited by lk-4ce4b13b-258d-473d-897c-538d9ee7bb28)

```text
§ 2. De Vlaamse Regering bepaalt de minimale voorwaarden waaraan de energiehuizen, vermeld in § 1, eerste lid, 1°, dienen te voldoen. Tussen het Vlaamse Gewest en elke energiehuis wordt een samenwerkingsovereenkomst gesloten. De Vlaamse Regering kan een tegemoetkoming geven in de personeels- en werkingskosten van de energiehuizen.
```

### flemish-energy-decree-2009 p-2b29d20d97477736145639b0 (context by lk-4ce4b13b-258d-473d-897c-538d9ee7bb28, lk-4f6c37ab-3c88-407a-b5f1-b590bca0a0a9)

```text
§ 3. ...
```

### flemish-energy-decree-2009 p-112ce9ac60ff934670d8df34 (context by lk-4db62a0c-58a4-4d4a-9c9b-e15a2736c1ee)

```text
§ 1. De warmte- of koudenetbeheerder kan de toevoer van thermische energie alleen in de volgende gevallen afsluiten:
1° bij een onmiddellijke bedreiging van de veiligheid, zolang die toestand duurt;
2° bij een leegstaande woning, na het volgen van een procedure die door de Vlaamse Regering wordt bepaald;
3° bij fraude van de huishoudelijke afnemer van thermische energie, na het volgen van een procedure die door de Vlaamse Regering wordt bepaald;
4° als de huishoudelijke afnemer van thermische energie geen wanbetaler is en weigert om een leveringscontract te sluiten, na het volgen van een procedure die door de Vlaamse Regering wordt bepaald;
5° als de huishoudelijke afnemer van thermische energie weigert om aan de warmte- of koudenetbeheerder toegang te verlenen tot de ruimte waarin de warmtewisselaar en de installatie voor de registratie van geleverde thermische energie zijn opgesteld, waarover hij het eigendoms- of gebruiksrecht heeft, voor de plaatsing, de inschakeling, de controle of de meteropname van de warmtewisselaar en de installatie voor de registratie van geleverde thermische energie;
6° als de huishoudelijke afnemer van thermische energie weigert om een afbetalingsplan te sluiten of als hij het gesloten afbetalingsplan niet naleeft, onder de voorwaarden die door de Vlaamse Regering worden bepaald, en na het volgen van een procedure die door de Vlaamse Regering wordt bepaald;
7° als het leveringscontract van de huishoudelijke afnemer van thermische energie is opgezegd om een andere reden dan wanbetaling en als de huishoudelijke afnemer van thermische energie binnen een periode die door de Vlaamse Regering wordt vastgelegd, geen leveringscontract heeft gesloten, tenzij de betreffende afnemer van thermische energie kan aantonen dat hij geen leveringscontract heeft kunnen sluiten.
In de gevallen, vermeld in het eerste lid, 5°, 6° en 7°, is de afsluiting pas mogelijk na een advies van de lokale adviescommissie.
In de gevallen, vermeld in het eerste lid, 5°, 6° en 7°, kan de Vlaamse Regering de afsluiting van de toevoer van thermische energie in bepaalde periodes beperken of verbieden.
De warmte- of koudenetbeheerder kan alleen in het voordeel van de huishoudelijke afnemer van thermische energie afwijken van het advies van de lokale adviescommissie.
```

### flemish-energy-decree-2009 p-5263c5004102ce21ba80aa26 (cited by lk-4db62a0c-58a4-4d4a-9c9b-e15a2736c1ee)

```text
§ 2. In het geval, vermeld in paragraaf 1, eerste lid, 1°, zijn alle kosten die verbonden zijn aan de afsluiting of heraansluiting van de huishoudelijke afnemer van thermische energie, ten laste van de warmte- of koudenetbeheerder, tenzij de warmte- of koudenetbeheerder kan aantonen dat de oorzaak van de onveiligheid toegeschreven kan worden aan de huishoudelijke afnemer van thermische energie of aan de eigenaar van de woning.
In de gevallen, vermeld in paragraaf 1, eerste lid, 2°, zijn alle kosten die verbonden zijn aan de afsluiting en de heraansluiting van de woning, ten laste van de eigenaar van de woning.
In de gevallen, vermeld in paragraaf 1, eerste lid, 3°, 4°, 5°, 6° en 7°, zijn alle kosten die verbonden zijn aan de afsluiting en de heraansluiting van de huishoudelijke afnemer van thermische energie, ten laste van die huishoudelijke afnemer.
In afwijking van de vorige leden zijn de kosten die verbonden zijn aan de heraansluiting, altijd ten laste van de warmte- of koudenetbeheerder als blijkt dat de huishoudelijke afnemer van thermische energie ten onrechte is afgesloten.
```

### flemish-energy-decree-2009 p-a1c0bf7882c4661901941a49 (context by lk-4db62a0c-58a4-4d4a-9c9b-e15a2736c1ee)

```text
§ 3. De Vlaamse Regering bepaalt de voorwaarden voor een heraansluiting en de termijnen waarin de heraansluiting van de toevoer van thermische energie wordt uitgevoerd.
```

### flemish-energy-decree-2009 p-e193d2346025027068b11802 (context by lk-4e675b1d-8572-4dd7-8fd3-af64a7d7a924)

```text
De Vlaamse Regering kan voor de toekenning van tegemoetkomingen als vermeld in deze titel of groenestroomcertificaten en warmte-krachtcertificaten als vermeld in titel VII, persoonsgegevens van natuurlijke personen opvragen die verband houden met de voorwaarden die de Vlaamse Regering krachtens dit decreet vaststelt en die noodzakelijk zijn om de tegemoetkoming of certificaten toe te kennen aan de aanvrager. Met behoud van de toepassing van artikel 12.6.1, §3, omvat dit minstens identiteitsgegevens van de aanvrager, adresgegevens, het rekeningnummer waarop de premie wordt uitbetaald en andere gegevens die noodzakelijk zijn om aan de inhoudelijke voorwaarden te voldoen.
De Vlaamse Regering kan de medewerking van de diensten van de Vlaamse overheid, van de distributienetbeheerder of zijn werkmaatschappij of van de energiehuizen opleggen voor taken krachtens dit decreet voor de verwerking van de persoonsgegevens, vermeld in het eerste lid.
De dienst die de Vlaamse Regering aanwijst, gebruikt het uniek loket, vermeld in artikel 12.6.1, tenzij het anders bepaald is door de Vlaamse Regering. De persoonsgegevens worden verwerkt conform artikel 12.4.1 en 12.6.1.
```

### flemish-energy-decree-2009 p-ee8bcc74ff7873c4df4fdd11 (cited by lk-4e675b1d-8572-4dd7-8fd3-af64a7d7a924)

```text
Het is verboden om een stookolieketel te plaatsen in zowel residentiële als niet-residentiële gebouwen waarvoor de omgevingsvergunning voor stedenbouwkundige handelingen met betrekking tot nieuwbouw of de ingrijpende energetische renovatie wordt aangevraagd vanaf 1 januari 2022.
Met behoud van de toepassing van het eerste lid mag bij bestaande residentiële gebouwen en bij niet-residentiële gebouwen vanaf 1 januari 2022 alleen nog een stookolieketel of een ketellichaam worden vervangen door een andere stookolieketel of een ander ketellichaam, of een andere verwarmingstechnologie dan een stookolieketel worden vervangen door een stookolieketel, als er ter hoogte van het gebouw geen aardgasnet in de straat beschikbaar is of als het gebouw niet door een onderboring op de aardgasleiding aan de overkant van de straat kan worden aangesloten.
```

### flemish-energy-decree-2009 p-fb6a1a2525d03ee23247fc14 (context by lk-4e675b1d-8572-4dd7-8fd3-af64a7d7a924)

```text
§1. Als uit de EPB-aangifte blijkt dat de EPB-eisen vermeld in artikel 11.1.1, § 1, niet werden gerespecteerd, legt het VEKA, tot vijf jaar na de indiening van de EPB-aangifte, de aangifteplichtige een administratieve geldboete op van :
1° 60 euro per afwijking van 1 W/K op het vlak van de thermische isolatie van de constructie-elementen en het K-peil, zoals bepaald in 1.1.1 en 1.1.2 van de bijlage bij dit decreet;
2° 24 eurocent per afwijking van 1 MJ/jaar op het vlak van de globale energetische prestatie, zoals bepaald in 1.2 van de bijlage bij dit decreet;
3° 48 eurocent per 1000 Kh en per m3 afwijking op het vlak van het risico op oververhitting, zoals bepaald in 1.3 van de bijlage bij dit decreet;
4° 4 euro per afwijking van 1 m3/h op het vlak van de ventilatievoorzieningen, zoals bepaald in 1.4 van de bijlage bij dit decreet;
5° 86 eurocent per afwijking van 1 kWh/jaar op het vlak van de netto-energiebehoefte voor verwarming, zoals bepaald in punt 1.5 van de bijlage, die bij dit decreet is gevoegd;
6° 100 euro per afwijking van 1 m2 op het systeemrendement van ketels op gasvormige en vloeibare brandstof, bepaald op de wijze, vermeld in punt 1.7.1 van de bijlage bij dit decreet;
7° 15 euro per afwijking van 1 m2 op het systeemrendement van elektrische bodem/water warmtepompen, elektrische water/water warmtepompen, elektrische lucht/water warmtepompen en elektrische lucht/lucht warmtepompen, bepaald op de wijze, vermeld in punt 1.7.2 van de bijlage bij dit decreet;
8° 1,75 euro per afwijking van 1 W op het maximaal toegestaan vermogen voor directe elektrische verwarming, bepaald op de wijze, vermeld in punt 1.7.3 van de bijlage bij dit decreet;
9° 75 cent per afwijking van 1 W op het maximaal toegestaan vermogen voor elektrische warmwaterproductietoestellen, bepaald op de wijze, vermeld in punt 1.7.4 van de bijlage bij dit decreet;
10° 30 euro per afwijking van 1 m2.K/W op de isolatie van circulatieleidingen en combilussen, bepaald op de wijze, vermeld in punt 1.7.5 van de bijlage bij dit decreet;
11° 14 euro per afwijking van 1 m2 op het systeemrendement van ijswaterinstallaties, bepaald op de wijze, vermeld in punt 1.7.6 van de bijlage bij dit decreet;
12° 30 eurocent per afwijking van 1 %.m2 op het warmteterugwinrendement van centrale ventilatiesystemen, bepaald op de wijze, vermeld in punt 1.7.7, 1°, van de bijlage bij dit decreet;
13° 22 euro per afwijking van 1 m2 op de systeemfactor van centrale mechanische ventilatiesystemen, bepaald op de wijze, vermeld in punt 1.7.7, 2°, van de bijlage bij dit decreet;
14° 1,75 euro per afwijking van 1 W op het maximaal equivalente specifiek geïnstalleerd vermogen van verlichtingssystemen, bepaald op de wijze, vermeld in punt 1.7.8 van de bijlage bij dit decreet;
15° 2,5 euro per afwijking van 1 m2 op de eis betreffende de energieverbruiksmeters, bepaald op de wijze, vermeld in punt 1.7.9 van de bijlage bij dit decreet;
16° 100 euro per afwijking van 1 m2 op de systeemfactor van systemen van externe warmtelevering en systemen met andere opwekkers (andere dan ketels op gasvormige en vloeibare brandstof, elektrische bodem/water warmtepompen, elektrische water/water warmtepompen, elektrische lucht/water warmtepompen, elektrische lucht/lucht warmtepompen en systemen van externe warmtelevering), bepaald op de wijze, vermeld in punt 1.7.10 van de bijlage bij dit decreet;
17° 1,5 euro per afwijking van 1 kWh op vlak van het S-peil, bepaald conform punt 1.8 van de bijlage bij dit decreet;
18° 100 euro per afwijking van 1 m2 op het installatierendement van opwekkers voor centrale verwarming, bepaald op de wijze, vermeld in punt 1.7.11 van de bijlage bij dit decreet, en afgetopt op 25 euro per m2 brutovloeroppervlakte.
Het VEKA vestigt de administratieve geldboete pas als de totale administratieve geldboete die opgelegd wordt op basis van dit artikel, ten minste 250 euro bedraagt.
```

### flemish-energy-decree-2009 p-f68f775fc1403a16980687f1 (context by lk-4ea5f702-452a-4a0b-b15a-ff5723322e09)

```text
§ 1. De Vlaamse Regering kan nadere regels bepalen betreffende de procedure en de modaliteiten voor de vordering van de heffing door de toegangshouder, de betaling van de geïnde bedragen aan het Energiefonds en de invordering. Ze bepaalt welke informatie aan de Vlaamse Belastingdienst moet worden meegedeeld en de inlichtingen die nodig zijn voor de controle en de invordering van de heffing.
```

### flemish-energy-decree-2009 p-09acae613b1fe848935666e4 (cited by lk-4ea5f702-452a-4a0b-b15a-ff5723322e09)

```text
§ 2. In afwijking van artikel 14.2.2, dienen de eerste doorstortingen door de toegangshouders op de rekening van het Vlaamse Gewest van alle door hen conform artikel 14.2.2, § 1, voor het heffingsjaar 2018 reeds geïnde heffingen pas tegen uiterlijk 30 juli 2018 te geschieden.
```

### flemish-energy-decree-2009 p-a0a378f649789ea8c6e6b1e8 (context by lk-4ea5f702-452a-4a0b-b15a-ff5723322e09)

```text
...
```

### flemish-energy-decree-2009 p-1d5a7db94426f6be2a769d04 (context by lk-4ec02145-37f6-4e98-b314-e0fbd685a999)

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

### flemish-energy-decree-2009 p-038f77b021a70c7b45a68ea0 (cited by lk-4ec02145-37f6-4e98-b314-e0fbd685a999)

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

### flemish-energy-decree-2009 p-2b6fd0d3ae6c2299b1d87e95 (context by lk-4ec02145-37f6-4e98-b314-e0fbd685a999)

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

### flemish-energy-decree-2009 p-07fa902181525814c8368ecc (cited by lk-4f6c37ab-3c88-407a-b5f1-b590bca0a0a9)

```text
Een netbeheerder en zijn werkmaatschappij ondernemen geen activiteiten inzake het aanbieden van commerciële energiediensten of het optreden als aggregator, deelnemer aan flexibiliteit of dienstverlener van flexibiliteit.
Niettegenstaande het eerste lid kan de netbeheerder of zijn werkmaatschappij tot uiterlijk 31 december 2024 diensten aanbieden aan aandeelhouders/vennoten of op grond van een openbaredienstverplichting die door dit decreet en zijn uitvoeringsbesluiten worden opgelegd, of die voortvloeien uit de gunning van overheidsopdrachten, uitgeschreven door een andere aanbestedende overheid dan de overheden die aandeelhouder/vennoot zijn en voor zover die gunning betrekking heeft op energiediensten die rechtstreeks ten gunste komen van die aandeelhouders/vennoten. De netbeheerder of zijn werkmaatschappij kan de uitvoering van de voormelde diensten die uiterlijk op 31 december 2024 al zijn opgestart, voortzetten tot uiterlijk 31 december 2027.
```

### flemish-energy-decree-2009 p-9cf7c27407ac959b449ec1cb (context by lk-4f6c37ab-3c88-407a-b5f1-b590bca0a0a9)

```text
Met behoud van de toepassing van artikel 4.1.8/1, tweede lid, en bij gebrek aan een beslissing van de Vlaamse Regering als vermeld in artikel 4.1.8/6, derde lid, kunnen de distributienetbeheerders en hun werkmaatschappij in afwijking van artikel 4.1.8/6, tweede en derde lid, nog andere activiteiten dan die, vermeld in artikel 4.1.8/6, eerste lid, verrichten tot en met 31 december 2024, op voorwaarde dat die activiteiten op het moment van de inwerkingtreding van deze bepaling al effectief worden uitgevoerd.
```

