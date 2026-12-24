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
  "seconds": 13.8,
  "detail": "run by the remote factory executor at 8cad74914ab40878e46286630cb9a690120d578a"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 6.0,
  "detail": "run by the remote factory executor at 8cad74914ab40878e46286630cb9a690120d578a"
 }
]
```

## lk-00b45890-6c1a-4710-b73a-7f270394b828

- inputSha256: `6887ed061f6e305ac32478cc2548994c18233390c38776ba28b8b94da09b1adb`
- dependencyDigests: `{}`
- passages: flemish-vlarema-2012/p-545e0c9c1813f1601d674a9f (context), flemish-vlarema-2012/p-e557cccc2d278e7480b07dc3 (cited), flemish-vlarema-2012/p-f0bb5331d332d52b52b57b9e (context)

```json
{"schemaVersion":"1.1.0","id":"lk-00b45890-6c1a-4710-b73a-7f270394b828","kind":"obligation","title":"VLAREMA art. 7.1.1 (version from 1 July 2024): identification numbers of waste producers, carriers, collectors and processors are the KBO enterprise number for Belgian companies, the VAT number abroad, the KBO establishment unit number for Belgian establishments and 'particulier' for private persons; the waste producer must give the identification number of the place of production to the collector, dealer, broker or processor on request, and if it gives no establishment unit number they may use the enterprise number with the name and address of the establishment","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarema-2012","passageId":"p-e557cccc2d278e7480b07dc3","versionId":"1512922","versionStart":"2024-07-01","quote":"Als in dit hoofdstuk verwezen wordt naar identificatienummers van afvalstoffenproducenten, vervoerders van afvalstoffen, inzamelaars, afvalstoffenhandelaars of -makelaars, of afvalstoffenverwerkers worden daarmee de volgende identificatienummers bedoeld:"},{"id":"e2","sourceId":"flemish-vlarema-2012","passageId":"p-e557cccc2d278e7480b07dc3","versionId":"1512922","versionStart":"2024-07-01","quote":"1° voor Belgische ondernemingen: het ondernemingsnummer, zoals toegekend in de Kruispuntbank van Ondernemingen;\n2° voor ondernemingen die in het buitenland gevestigd zijn: het btw-nummer. Als de onderneming geen btw-nummer heeft, volstaat de vermelding van de naam en het adres;\n3° voor Belgische vestigingseenheden: het vestigingseenheidsnummer, zoals toegekend in de Kruispuntbank van Ondernemingen;"},{"id":"e3","sourceId":"flemish-vlarema-2012","passageId":"p-e557cccc2d278e7480b07dc3","versionId":"1512922","versionStart":"2024-07-01","quote":"6° voor particulieren: de aanduiding “particulier”."},{"id":"e4","sourceId":"flemish-vlarema-2012","passageId":"p-e557cccc2d278e7480b07dc3","versionId":"1512922","versionStart":"2024-07-01","quote":"De afvalstoffenproducent is verplicht om het identificatienummer van de productieplaats van de afvalstoffen mee te delen aan de inzamelaar, de afvalstoffenhandelaar of -makelaar of de afvalstoffenverwerker als die daarom vraagt, met het oog op een efficiënte tracering van de afvalstoffen."},{"id":"e5","sourceId":"flemish-vlarema-2012","passageId":"p-e557cccc2d278e7480b07dc3","versionId":"1512922","versionStart":"2024-07-01","quote":"Als de afvalstoffenproducent ondanks de verplichting, vermeld in het tweede lid, het vestigingseenheidsnummer van de productieplaats niet meedeelt aan de inzamelaar, afvalstoffenhandelaar of -makelaar of de afvalverwerker, kunnen die het identificatienummer van de onderneming gebruiken als identificatienummer, gecombineerd met de naam en het adres van de vestigingseenheid."}],"actor":{"text":"The waste producer (for example a contractor whose waste is collected).","evidenceIds":["e4"]},"action":{"text":"Gives the identification number of the place where the waste was produced to the collector, dealer, broker or processor when asked, for efficient tracing.","evidenceIds":["e4"]},"conditions":[{"text":"Identification numbers in the registration chapter are: the KBO enterprise number for Belgian companies, the VAT number (or name and address) for foreign companies, the KBO establishment unit number for Belgian establishment units, and \"particulier\" for private persons.","evidenceIds":["e1","e2","e3"]}],"exceptions":[{"text":"If the producer does not give the establishment unit number, the recipient may use the enterprise number combined with the name and address of the establishment unit.","evidenceIds":["e5"]}],"limitations":["Archived Codex Vlaanderen open-data consolidation of VLAREMA (flemish-vlarema-2012, SHA-256 b36642e6…ab20b5a); art. 7.1.1 is shown in its version 'vanaf 2024-07-01'. Later amendments were not verified.","A temporary construction site normally has no KBO establishment unit; how the place of production of site waste is identified (enterprise number plus site address, or the client) is not settled by this text.","For Flie: the company record could hold the enterprise and establishment numbers the office enters, and a site the address to give a collector; Flie does not look up the KBO.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-02b74c1b-ab44-4f4e-bd2a-d72ad9dcb26e

- inputSha256: `ee879986494f1403de19a022d0ba3b5deb46e7e105db8d3023d94ae04373e024`
- dependencyDigests: `{}`
- passages: flemish-vlarema-2012/p-f0591abae2e1d6c0496f5496 (context), flemish-vlarema-2012/p-269e5311950169d74869f1b2 (cited), flemish-vlarema-2012/p-6e6e53a96c51f31501956aeb (cited), flemish-vlarema-2012/p-193e116f8440408c8b4db640 (cited), flemish-vlarema-2012/p-f6ac685a02d8fcff48aa766a (context), flemish-vlarema-2012/p-0d13ea78a732d303048fc4f1 (context), flemish-vlarema-2012/p-c9d9f71132d2f65ab94518fc (cited), flemish-vlarema-2012/p-b48e87ddf5243640a29ed79a (context)

```json
{"schemaVersion":"1.1.0","id":"lk-02b74c1b-ab44-4f4e-bd2a-d72ad9dcb26e","kind":"definition","title":"VLAREMA art. 3.4.4.1 §§ 1-3 (version from 22 September 2014): for waste electrical and electronic equipment the extended producer responsibility takes the form of the take-back obligation, applying among others to discarded photovoltaic panels from 1 January 2013, lighting equipment from 1 January 2004, other electrical and electronic tools (except large, non-movable industrial installations) from 1 January 2004, professional WEEE from 13 August 2005 and all other WEEE from 15 August 2018; among the exclusions, it does not apply to filament bulbs and, from 15 August 2018, to large stationary industrial tools, large fixed installations (except equipment not specifically designed as part of them), means of transport and non-road mobile machinery made available exclusively for professional use","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarema-2012","passageId":"p-269e5311950169d74869f1b2","versionId":"1249471","versionStart":"2014-09-22","quote":"§ 1. Voor afgedankte EEA wordt de uitgebreide producentenverantwoordelijkheid ingevuld door middel van de aanvaardingsplicht, vermeld in afdeling 3.2. Met behoud van de uitzonderingen, vermeld in paragraaf 2 en 3, is de aanvaardingsplicht van toepassing op:"},{"id":"e2","sourceId":"flemish-vlarema-2012","passageId":"p-269e5311950169d74869f1b2","versionId":"1249471","versionStart":"2014-09-22","quote":"5° de afgedankte fotovoltaïsche zonnepanelen (categorie 4) vanaf 1 januari 2013;\n6° de afgedankte huishoudelijke en niet-huishoudelijke verlichtingsapparatuur (categorie 5) vanaf 1 januari 2004;"},{"id":"e3","sourceId":"flemish-vlarema-2012","passageId":"p-269e5311950169d74869f1b2","versionId":"1249471","versionStart":"2014-09-22","quote":"9° ander elektrisch en elektronisch gereedschap, met uitzondering van grote, niet-verplaatsbare industriële installaties (categorie 6) vanaf 1 januari 2004;"},{"id":"e4","sourceId":"flemish-vlarema-2012","passageId":"p-269e5311950169d74869f1b2","versionId":"1249471","versionStart":"2014-09-22","quote":"14° de professionele afgedankte EEA (van categorie 1 tot en met 10) vanaf 13 augustus 2005;\n15° alle afgedankte EEA die niet zijn opgenomen in de categorieën, vermeld in punt 1° tot en met 14°, vanaf 15 augustus 2018."},{"id":"e5","sourceId":"flemish-vlarema-2012","passageId":"p-6e6e53a96c51f31501956aeb","versionId":"1249471","versionStart":"2014-09-22","quote":"3° de gloeilampen."},{"id":"e6","sourceId":"flemish-vlarema-2012","passageId":"p-193e116f8440408c8b4db640","versionId":"1249471","versionStart":"2014-09-22","quote":"§ 3. Vanaf 15 augustus 2018 is de aanvaardingsplicht bovendien niet van toepassing op:"},{"id":"e7","sourceId":"flemish-vlarema-2012","passageId":"p-193e116f8440408c8b4db640","versionId":"1249471","versionStart":"2014-09-22","quote":"2° de grote, niet-verplaatsbare industriële werktuigen;\n3° de grote, vaste installaties, met uitzondering van apparatuur die zich in zulke installaties bevindt, maar die niet specifiek is ontworpen en geïnstalleerd als onderdeel van zulke installaties;\n4° de vervoermiddelen voor personen of goederen, uitgezonderd elektrische voertuigen op twee wielen waarvoor geen type goedkeuring is verleend;\n5° de niet voor de weg bestemde mobiele machines die uitsluitend voor beroepsmatig gebruik ter beschikking zijn gesteld;"},{"id":"e8","sourceId":"flemish-vlarema-2012","passageId":"p-c9d9f71132d2f65ab94518fc","versionId":"1431605","versionStart":"2021-08-27","quote":"§ 1/1. De aanvaardingsplicht voor de eindverkoper houdt in dat hij, als een consument een product aanschaft, verplicht is het overeenstemmende product waarvan de consument zich ontdoet, gratis in ontvangst te nemen. De tussenhandelaars zijn verplicht de door de eindverkopers in ontvangst genomen afvalstoffen gratis te aanvaarden, in verhouding tot de door hen aan de eindverkopers gedane leveringen van producten. De producenten zijn verplicht de door de eindverkopers of door de tussenhandelaars in ontvangst genomen afvalstoffen gratis te aanvaarden en te zorgen voor de nuttige toepassing of de verwijdering ervan, in verhouding tot de door hen aan de eindverkopers of tussenhandelaars gedane leveringen van producten."}],"actor":{"text":"Final sellers, intermediaries and producers bear the take-back obligation (art. 3.2.1.1 § 1/1); a construction or installation company is concerned as holder of discarded equipment, or as producer or seller where it places such equipment on the market.","evidenceIds":["e1","e8"]},"action":{"text":"Defines which discarded electrical and electronic equipment falls under the take-back obligation and from when.","evidenceIds":["e1","e2","e3","e4"]},"exceptions":[{"text":"Filament bulbs are excluded (§ 2, 3°). § 2, 1° and 2° (equipment for essential security interests and military purposes, and equipment designed and installed as part of excluded equipment) are not summarised here.","evidenceIds":["e5"]},{"text":"From 15 August 2018 also excluded, among others (§ 3, 2° to 5°; 1°, 6° and 7° on space, research and medical equipment are not summarised): large stationary industrial tools, large fixed installations (except equipment in them not specifically designed and installed as part of them), means of transport (except non-type-approved two-wheel electric vehicles) and non-road mobile machinery made available exclusively for professional use.","evidenceIds":["e6","e7"]}],"timing":[{"text":"Start dates: PV panels 1 January 2013; lighting equipment 1 January 2004; other electrical and electronic tools 1 January 2004; professional WEEE 13 August 2005; all other WEEE 15 August 2018.","evidenceIds":["e2","e3","e4"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREMA (SHA-256 b36642e6…); art. 3.4.4.1 is shown in a single version (Codex version 1249471, from 22 September 2014, no end date recorded). Whether that version is still in force on 9 December 2026, and any later amendment, was not verified.","The take-back obligation itself is in art. 3.2.1.1 (version from 27 August 2021, Codex version 1431605), of which only § 1/1 is quoted here; the definitions of producer, final seller and professional WEEE in art. 1.2.1 were not re-read in full, and whether an installer that supplies and installs PV panels or lighting is a 'producer' or 'final seller' depends on those definitions and was not determined.","Whether a piece of site equipment is 'non-road mobile machinery made available exclusively for professional use' or part of a 'large fixed installation' is a classification for the company and its advisor.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-13f546c3-b422-4444-90b9-8591a2cf451f

- inputSha256: `a11d7521b4da2b6adddf24eaedda4b7c2b1d730e792d675282b74ecd34f581fb`
- dependencyDigests: `{}`
- passages: flemish-vlarema-2012/p-167111a71853647bb94719a5 (context), flemish-vlarema-2012/p-8126b1fdbf263d247510ce96 (cited), flemish-vlarema-2012/p-27992fd4b02b5586b8fd12f8 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-13f546c3-b422-4444-90b9-8591a2cf451f","kind":"obligation","title":"VLAREMA art. 6.1.1.3 (version from 16 December 2016): collectors, waste dealers and brokers, and waste producers that make their own arrangements for their waste, must have the waste transported to a processor permitted for it (where different wastes are offered separately, the collector, dealer or broker chooses a suitable processor for each), ensure a correctly completed identification form under art. 6.1.1.2, keep a waste register under subsection 7.2.1, and, where the producer does not transport the waste itself, use a carrier registered under art. 6.1.2.1","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarema-2012","passageId":"p-8126b1fdbf263d247510ce96","versionId":"1301968","versionStart":"2016-12-16","quote":"Inzamelaars, afvalstoffenhandelaars of -makelaars en afvalstoffenproducenten die zelf regelingen treffen voor hun afvalstoffen, moeten de volgende algemene voorwaarden naleven :"},{"id":"e2","sourceId":"flemish-vlarema-2012","passageId":"p-8126b1fdbf263d247510ce96","versionId":"1301968","versionStart":"2016-12-16","quote":"1° de afvalstoffen moeten worden vervoerd naar een verwerker die vergund is voor de verwerking van die afvalstoffen. Als verschillende afvalstoffen gescheiden worden aangeboden, moet de inzamelaar, afvalstoffenhandelaar of -makelaar voor elke afvalstof een gepaste verwerker kiezen;"},{"id":"e3","sourceId":"flemish-vlarema-2012","passageId":"p-8126b1fdbf263d247510ce96","versionId":"1301968","versionStart":"2016-12-16","quote":"2° ze moeten zorgen voor een correct ingevuld identificatieformulier als vermeld in artikel 6.1.1.2;\n3° ze moeten een afvalstoffenregister bijhouden als vermeld in onderafdeling 7.2.1;\n4° als het afval niet door de afvalstoffenproducent wordt vervoerd, moet het vervoer van de afvalstoffen uitgevoerd worden door een vervoerder die geregistreerd is overeenkomstig artikel 6.1.2.1."}],"actor":{"text":"Collectors, waste dealers and brokers, and waste producers that make their own arrangements for their waste (for example a construction company that itself takes its site waste to a processor).","evidenceIds":["e1"]},"action":{"text":"Have the waste transported to a permitted processor (the collector, dealer or broker choosing a suitable processor for each separately offered waste), ensure a correct identification form, keep a waste register and use a registered carrier when the producer does not transport the waste itself.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Applies to a producer only where it makes its own arrangements for its waste rather than handing it to a collector.","evidenceIds":["e1"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREMA (SHA-256 b36642e6…); art. 6.1.1.3 is shown in a single version (Codex version 1301968, from 16 December 2016, no end date recorded). Whether that version is still in force on 9 December 2026, and any later amendment, was not verified.","The identification-form duty has its own exceptions in art. 6.1.1.2 § 1 (see lk-aaf59c65-3da7-4d54-8bef-a58dee5325be); the register content is in subsection 7.2.1, which was not in this batch and was not re-read. Point 4° implies that a producer may transport its own waste without a registered carrier; the definition of 'carrier' (art. 1.2.1 § 2, 85°: transport on behalf of third parties) is in lk-98967093-2fbd-482e-8a41-02c99d9e0050 and lk-2ce894b0-b9be-4117-9ff5-4d2bf168573a, and the transport conditions that still bind such a producer are in art. 6.1.1.1 (lk-470a2ac8-80f7-47d5-8d50-a412f135d245).","Whether a given construction company 'makes its own arrangements' depends on its contracts with collectors; Flie should let the office record the processor, carrier and form references as the company's own data and not certify compliance.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-16b4eac0-d906-4943-bedf-1ff5b7e1555d

- inputSha256: `91fd995bd60dbc496abf8cdff6047f89870ed0b11a8bf94cba700a8359f7f8f8`
- dependencyDigests: `{}`
- passages: flemish-vlarema-2012/p-41f333ba6ef8fde3150dd9d4 (context), flemish-vlarema-2012/p-c76c5fb466405c4563607efc (cited), flemish-vlarema-2012/p-23a68b3057812380804efa82 (context), flemish-vlarema-2012/p-7799977af4d3478367b9d812 (context), flemish-vlarema-2012/p-681496ae9ae30fe1205de632 (cited), flemish-vlarema-2012/p-890d9fb6575361f3ce9f161e (cited), flemish-vlarema-2012/p-35dd1bd722d190f22f010f56 (cited), flemish-vlarema-2012/p-c9ed25bacebbdfb1a81e6d26 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-16b4eac0-d906-4943-bedf-1ff5b7e1555d","kind":"prohibition","title":"VLAREMA art. 5.3.13.2 (version from 3 June 2023) and art. 5.3.13.1 §§ 1-3 (version from 23 July 2026): since 1 January 2023 a waste producer may not use non-transparent waste bags when offering business residual waste in containers; plastic waste bags must contain at least 90% recycled plastic from 1 January 2025 (half post-consumer), except among others bags for asbestos-containing materials and for building rubble","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarema-2012","passageId":"p-c76c5fb466405c4563607efc","versionId":"1472037","versionStart":"2023-06-03","quote":"Onverminderd de bepaling in art. 5.3.13.1, is het vanaf 1 januari 2022 verboden voor afvalstoffenproducenten om niet-transparante afvalzakken te gebruiken bij het aanbieden van bedrijfsrestafval in containers. Tot 1 januari 2023 geldt dit verbod enkel voor afvalzakken met een inhoud groter dan 60 liter, daarna voor alle afvalzakken."},{"id":"e2","sourceId":"flemish-vlarema-2012","passageId":"p-c76c5fb466405c4563607efc","versionId":"1472037","versionStart":"2023-06-03","quote":"Het eerste lid geldt niet voor afvalzakken die gebruikt worden op schepen en niet voor afvalzakken die gebruikt worden voor risicohoudend of niet-risicohoudend medisch afval."},{"id":"e3","sourceId":"flemish-vlarema-2012","passageId":"p-681496ae9ae30fe1205de632","versionId":"1546441","versionStart":"2026-07-23","quote":"§ 1. Het gebruik van kunststoffen afvalzakken die niet worden geproduceerd op basis van gerecycleerde kunststoffen, is verboden vanaf 1 januari 2021."},{"id":"e4","sourceId":"flemish-vlarema-2012","passageId":"p-681496ae9ae30fe1205de632","versionId":"1546441","versionStart":"2026-07-23","quote":"2° 90% vanaf 1 januari 2025, waarvan minstens de helft bestaat uit gerecycleerde postconsumer kunststoffen."},{"id":"e5","sourceId":"flemish-vlarema-2012","passageId":"p-890d9fb6575361f3ce9f161e","versionId":"1546441","versionStart":"2026-07-23","quote":"3° afvalzakken bestemd voor asbesthoudende materialen;\n4° afvalzakken bestemd voor bouwpuin."},{"id":"e6","sourceId":"flemish-vlarema-2012","passageId":"p-35dd1bd722d190f22f010f56","versionId":"1546441","versionStart":"2026-07-23","quote":"§ 3. Het gebruik van kunststoffen afvalzakken zonder gerecycleerde kunststoffen wordt voor bestaande voorraden die aangekocht werden voor de ingangsdatum van het verbod, toegelaten tot maximaal 6 maanden na de ingang van het verbod."}],"actor":{"text":"The waste producer that offers business residual waste in containers, and any user of plastic waste bags.","evidenceIds":["e1","e3"]},"action":{"text":"Uses only transparent bags for business residual waste offered in containers, and uses plastic waste bags made with the required share of recycled plastic.","evidenceIds":["e1","e3"]},"exceptions":[{"text":"The transparency rule does not apply to bags used on ships or for risk or non-risk medical waste.","evidenceIds":["e2"]},{"text":"The recycled-content rule does not apply, among others, to bags for asbestos-containing materials and bags for building rubble.","evidenceIds":["e5"]},{"text":"Existing stocks of bags without recycled plastic bought before the ban could be used for at most six months after the ban started.","evidenceIds":["e6"]}],"timing":[{"text":"Non-transparent bags banned from 1 January 2022 for bags over 60 litres and for all bags from 1 January 2023.","evidenceIds":["e1"]},{"text":"Recycled content of at least 90% from 1 January 2025.","evidenceIds":["e4"]}],"quantities":[{"text":"At least 90% recycled plastic, of which at least half post-consumer, from 1 January 2025.","evidenceIds":["e4"]}],"limitations":["Archived Codex Vlaanderen open-data consolidation of VLAREMA (flemish-vlarema-2012, SHA-256 b36642e6…ab20b5a); art. 5.3.13.2 is shown in its version 'vanaf 2023-06-03' and art. 5.3.13.1 in its version 'vanaf 2026-07-23'; § 2 and § 3 of art. 5.3.13.1 lie in the batch's last package. Later amendments were not verified.","A non-transparent bag found by the collector counts as a non-conformity (see the proposition on arts. 5.5.3.5/1 and 5.5.4.3/1 in this batch).","For Flie: at most an office reminder or a field on the site's waste record, kept as the company's own unvalidated record; never a block on workers, and Flie must not decide that the rule applies or is met.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-2079112d-23e1-48c7-b360-78926c79860f

- inputSha256: `f83fb141b2924f6adbb491615c1840c601e9e103467e14f38f7fcf7bfc1ec67e`
- dependencyDigests: `{}`
- passages: flemish-vlarema-2012/p-73413d8898837e054602045c (context), flemish-vlarema-2012/p-b3e93b9f9c477fbc54db8730 (cited), flemish-vlarema-2012/p-528e52c232ea0807b93a792e (context), flemish-vlarema-2012/p-486e795730aa885584962b75 (context), flemish-vlarema-2012/p-1779a164b4b47395d7c3a512 (cited), flemish-vlarema-2012/p-873fb0821dd13c858368ac09 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-2079112d-23e1-48c7-b360-78926c79860f","kind":"threshold","title":"VLAREMA art. 2.3.2.1 § 2 (version from 29 June 2024) with art. 1.2.1 § 2, 3°: asphalt granulate (from breaking up or milling asphalt pavements), recycled bituminous granulates and asphalt screening sand need not meet the mineral-oil total concentration, but must meet the PAH limits of annex 2.3.2.A, checked with the PAK spray test; a yellow colouring means the limits are not met, an unclear colouring may be confirmed by infrared spectroscopy and, in case of doubt, by GC-MS chemical analysis","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarema-2012","passageId":"p-b3e93b9f9c477fbc54db8730","versionId":"1499125","versionStart":"2024-06-29","quote":"§ 2. In afwijking van paragraaf 1 hoeven de materialen, vermeld in bijlage 2.2, afdeling 2, meer bepaald asfaltgranulaat, gerecycleerde bitumineuze granulaten en zeefzand van asfalt, niet te voldoen aan de totaalconcentratie voor de parameter minerale olie en gelden voor de polycyclische aromatische koolwaterstoffen de totaalconcentraties, vermeld in bijlage 2.3.2.A."},{"id":"e2","sourceId":"flemish-vlarema-2012","passageId":"p-b3e93b9f9c477fbc54db8730","versionId":"1499125","versionStart":"2024-06-29","quote":"Om vast te stellen of voldaan wordt aan voormelde totaalconcentraties, wordt de pak-spraytest gebruikt. Als de pak-spraytest een gele verkleuring vertoont, wordt geacht dat er niet voldaan is aan de voormelde normen."},{"id":"e3","sourceId":"flemish-vlarema-2012","passageId":"p-b3e93b9f9c477fbc54db8730","versionId":"1499125","versionStart":"2024-06-29","quote":"Bij een onduidelijke verkleuring kan een bevestigingsproef met infraroodspectroscopie worden uitgevoerd. Als de infraroodspectroscopie duidelijke pieken vertoont, wordt geacht dat er niet voldaan is aan voormelde normen. Er mag kwalitatief getest worden met infraroodspectroscopie zonder voorafgaande pak-spraytest. Bij twijfel bepaalt een tegenproef met een chemische analyse op pak via GC-MS of de normen in bijlage 2.3.2.A niet zijn overschreden."},{"id":"e4","sourceId":"flemish-vlarema-2012","passageId":"p-1779a164b4b47395d7c3a512","versionId":"1546414","versionStart":"2026-07-23","quote":"3° asfaltgranulaat : granulaat dat afkomstig is van de opbraak of het frezen van asfaltverhardingen;"}],"actor":{"text":"The producer of asphalt granulate or other recycled bituminous granulate for use as building material, and indirectly a road-works contractor whose milled asphalt is processed.","evidenceIds":["e1","e4"]},"action":{"text":"Shows that the asphalt-derived material meets the PAH total concentrations of annex 2.3.2.A, using the PAK spray test.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Asphalt granulate means granulate from breaking up or milling asphalt pavements.","evidenceIds":["e4"]},{"text":"A yellow colouring in the PAK spray test means the limits are deemed not met.","evidenceIds":["e2"]},{"text":"An unclear colouring may be confirmed by infrared spectroscopy (clear peaks mean not met); infrared may also be used without a prior spray test; in case of doubt a GC-MS chemical analysis decides.","evidenceIds":["e3"]}],"exceptions":[{"text":"These materials need not meet the total concentration for mineral oil.","evidenceIds":["e1"]}],"limitations":["Archived Codex Vlaanderen open-data consolidation of VLAREMA (flemish-vlarema-2012, SHA-256 b36642e6…ab20b5a); art. 2.3.2.1 is shown in its version 'vanaf 2024-06-29' and art. 1.2.1 in its version from 23 July 2026. Annex 2.3.2.A and the unit regulation for recycled aggregates (test method) were not read.","Tar-containing asphalt is managed as hazardous waste under other provisions not read here; non-tar asphalt rubble is a separate stream under art. 4.3.2 § 1, 25°.","For Flie: a road-works site could keep the spray-test result supplied by the office or the crusher as a document; Flie does not interpret test results.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-273488b2-e463-4484-85b6-daf04dc5887d

- inputSha256: `728aaceb11ba11c3aaf650296321b4131944aeee43c62dc9c6024c4bd7856a12`
- dependencyDigests: `{}`
- passages: flemish-vlarema-2012/p-63d32bc8301177d22b5707f8 (context), flemish-vlarema-2012/p-34cd0b34f2846e73073c99e2 (cited), flemish-vlarema-2012/p-d20245a7032a40666e3a4b65 (context), flemish-vlarema-2012/p-5d36d7d7d0e10300824aebc2 (cited), flemish-vlarema-2012/p-65935d2c3645ac4327a4c323 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-273488b2-e463-4484-85b6-daf04dc5887d","kind":"obligation","title":"VLAREMA art. 4.3.5 § 1 (version from 8 April 2024): for the rubble fraction of demolition material collected separately under an approved demolition follow-up plan and taken to a recycled-aggregates plant under the unit regulation, a recognised demolition management organisation issues a processing permit (verwerkingstoelating) before removal, unless the plan's conformity declaration provides otherwise; for other selectively collected demolition material it may issue one","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarema-2012","passageId":"p-34cd0b34f2846e73073c99e2","versionId":"1499355","versionStart":"2024-04-08","quote":"§1. In dit artikel wordt verstaan onder sloopmateriaal: materiaal dat afkomstig is van sloop-, ontmantelings- of renovatiewerken."},{"id":"e2","sourceId":"flemish-vlarema-2012","passageId":"p-34cd0b34f2846e73073c99e2","versionId":"1499355","versionStart":"2024-04-08","quote":"Voor de puinfractie van sloopmateriaal afkomstig van de activiteiten, vermeld in artikel 4.3.3, paragraaf 1, die gescheiden ingezameld is in uitvoering van een conform verklaard sloopopvolgingsplan en afgevoerd wordt naar een inrichting voor de productie van gerecycleerde granulaten onder het eenheidsreglement, wordt voorafgaandelijk aan de afvoer, een verwerkingstoelating afgegeven door een erkende sloopbeheerorganisatie, tenzij anders is bepaald in de conformverklaring van het sloopopvolgingsplan. Deze verwerkingstoelating attesteert de selectieve inzameling van de puinfractie van het sloopmateriaal.."},{"id":"e3","sourceId":"flemish-vlarema-2012","passageId":"p-34cd0b34f2846e73073c99e2","versionId":"1499355","versionStart":"2024-04-08","quote":"Voor alle ander sloopmateriaal, dat selectief is ingezameld in uitvoering van een goedgekeurd sloopopvolgingsplan, kan een erkende sloopbeheerorganisatie eveneens een verwerkingstoelating afleveren voorafgaandelijk aan de afvoer. Deze verwerkingstoelating attesteert de selectieve inzameling van het sloopmateriaal"},{"id":"e4","sourceId":"flemish-vlarema-2012","passageId":"p-5d36d7d7d0e10300824aebc2","versionId":"1499355","versionStart":"2024-04-08","quote":"4° de voorwaarden tot het aanvragen en het verkrijgen van een verwerkingstoelating door een erkende sloopbeheersorganisatie binnen vijf werkdagen na de ontvangst van de aanvraag voor de afvoer en verwerking van sloopmateriaal door de uitvoerder van de bouw-, infrastructuur-, sloop-, ontmantelings- en renovatiewerken, voorafgaand aan de afvoer en verwerking van het sloopmateriaal bij de bestemmeling;"}],"actor":{"text":"The contractor removing demolition material from works within art. 4.3.3 § 1, which applies for the permit, and the recognised demolition management organisation that issues it.","evidenceIds":["e2","e4"]},"action":{"text":"Obtains a processing permit from a recognised demolition management organisation before the separately collected rubble fraction is removed to a recycled-aggregates plant.","evidenceIds":["e2"]},"conditions":[{"text":"Demolition material means material from demolition, dismantling or renovation works.","evidenceIds":["e1"]},{"text":"For other selectively collected demolition material the organisation may also issue a processing permit before removal.","evidenceIds":["e3"]}],"exceptions":[{"text":"Not required where the conformity declaration of the demolition follow-up plan provides otherwise.","evidenceIds":["e2"]}],"timing":[{"text":"The standard procedure provides for a processing permit within five working days of the application, before removal and processing at the destination.","evidenceIds":["e4"]}],"limitations":["Archived Codex Vlaanderen open-data consolidation of VLAREMA (flemish-vlarema-2012, SHA-256 b36642e6…ab20b5a); art. 4.3.5 is shown in its version 'vanaf 2024-04-08'. The five-working-day period is a content requirement for the ministerial standard procedure, which was not read.","For Flie: a demolition site could record each processing permit reference before a rubble removal is planned, as the company's own record.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-2ce894b0-b9be-4117-9ff5-4d2bf168573a

- inputSha256: `448feaeacc79fc9bffc49f38c70e7036737a0b22b9c0519c27c6dac8109cd4ed`
- dependencyDigests: `{}`
- passages: flemish-vlarema-2012/p-9d235f647e279acbd9d61269 (context), flemish-vlarema-2012/p-7ba4fac81b153dd72a1dfaca (cited), flemish-vlarema-2012/p-be01e6a2ede72a0d4baa74ad (cited), flemish-vlarema-2012/p-1685ef233b4e3e608b882ca5 (context), flemish-vlarema-2012/p-aeeb06b1a4b0111849e023c3 (context), flemish-vlarema-2012/p-cc71289d54a6887fa5d70a19 (cited), flemish-vlarema-2012/p-867f74acdd7bc689d2ffdc24 (cited), flemish-vlarema-2012/p-5e18ce4fe9471b877a7668d0 (context), flemish-vlarema-2012/p-77b86ac4a5256143eb42db1e (context), flemish-vlarema-2012/p-1e5fa9937a4ce347a11bc178 (cited), flemish-vlarema-2012/p-9b9d4d2c74ca966eba96fb16 (context), flemish-vlarema-2012/p-3dfc4130cb203197cba5e1a6 (context), flemish-vlarema-2012/p-bde5aea1c8e6ae8b253fd14c (cited), flemish-vlarema-2012/p-829637951309e1486bd5123c (context), flemish-materials-decree-2011/p-5c2da223b17177e19e138b40 (context), flemish-materials-decree-2011/p-ad1f9981b8ee2565b67030a9 (cited), flemish-materials-decree-2011/p-38fbca2c18b9de426f196c14 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-2ce894b0-b9be-4117-9ff5-4d2bf168573a","kind":"obligation","title":"VLAREMA arts. 6.1.2.1-6.1.2.3 (versions from 8 April 2024 and 5 March 2018) with art. 1.2.1 § 2, 85° and art. 6.1.1.2 § 1, 5° to 7° (versions from 23 July 2026): a waste carrier, defined as a person who professionally transports waste on behalf of third parties, must be registered for waste transport unless it is transit through Flanders; excluded from the duty are the supplier that takes back packaging or discarded goods on a delivery, the holder that returns waste to its supplier under a take-back scheme, and the reuse centre moving pre-selected discarded equipment; municipalities and their associations collecting household waste are registered by law; the application gives administrative data (with the enterprise number for Belgian firms) and a declaration that the applicant will transport on behalf of others, that the data are complete and correct and that it takes note of the transport conditions; registration is electronic through the OVAM registration web counter, counts as not submitted until OVAM's electronic confirmation, and is valid for ten years","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarema-2012","passageId":"p-7ba4fac81b153dd72a1dfaca","versionId":"1499491","versionStart":"2024-04-08","quote":"§ 1. De vervoerder van afvalstoffen moet beschikken over een registratie voor het vervoer van afvalstoffen, tenzij het een doorvoertransport van afvalstoffen door het Vlaamse Gewest betreft."},{"id":"e2","sourceId":"flemish-vlarema-2012","passageId":"p-be01e6a2ede72a0d4baa74ad","versionId":"1499491","versionStart":"2024-04-08","quote":"De actoren, vermeld in artikel 6.1.1.2, §1, eerste lid, 5°, 6° en 7°, zijn uitgesloten van de registratieplicht als vervoerder van afvalstoffen."},{"id":"e3","sourceId":"flemish-vlarema-2012","passageId":"p-cc71289d54a6887fa5d70a19","versionId":"1333899","versionStart":"2018-03-05","quote":"De aanvraag tot een registratie als vervoerder van afvalstoffen moet de volgende gegevens bevatten :\n1° administratieve gegevens : naam, straat en nummer, postnummer en gemeente, land, telefoonnummer, faxnummer, contactpersoon, e-mailadres, voor Belgische ondernemingen het ondernemingsnummer en voor buitenlandse ondernemingen het btw-nummer;\n2° verklaring: de aanvrager verklaart dat hij in opdracht zal vervoeren, dat de door hem verstrekte inlichtingen volledig en correct zijn, en dat hij kennisneemt van de vervoersvoorwaarden."},{"id":"e4","sourceId":"flemish-vlarema-2012","passageId":"p-867f74acdd7bc689d2ffdc24","versionId":"1333900","versionStart":"2018-03-05","quote":"De vervoerder van afvalstoffen registreert zich elektronisch bij de OVAM. Daarvoor maakt hij gebruik van het webloket registraties van de OVAM, dat ter beschikking wordt gesteld via de website van de OVAM.\nDe OVAM brengt de vervoerder van afvalstoffen op de hoogte van de correcte registratie via een melding in het webloket registraties van de OVAM. Zolang de aanvrager geen elektronische melding ontvangt, moet de aanvraag beschouwd worden als niet ingediend.\nDe registratie geldt voor een periode van tien jaar."},{"id":"e5","sourceId":"flemish-vlarema-2012","passageId":"p-1e5fa9937a4ce347a11bc178","versionId":"1546414","versionStart":"2026-07-23","quote":"85° vervoerder van afvalstoffen : de natuurlijke persoon of rechtspersoon die in opdracht van derden beroepsmatig afvalstoffen vervoert. Beroepsmatig houdt in dat afvalstoffen worden vervoerd in het kader van een professionele activiteit, ongeacht of deze professionele activiteit exclusief bestaat uit het vervoer en de inzameling van afvalstoffen of bestaat uit het, al dan niet occasioneel, inzamelen en vervoeren van afvalstoffen als onderdeel van een bredere professionele activiteit;"},{"id":"e6","sourceId":"flemish-vlarema-2012","passageId":"p-bde5aea1c8e6ae8b253fd14c","versionId":"1546449","versionStart":"2026-07-23","quote":"5° de leverancier van goederen die in het kader van de terugnameplicht, van de aanvaardingsplicht of van vrijwillige terugname, ter gelegenheid van een levering van goederen, lege verpakkingen of afgedankte goederen naar zijn bedrijfsterrein of naar een inzamelpunt voor afgedankte goederen brengt;\n6° de houder van afvalstoffen die in het kader van de terugnameplicht, de aanvaardingsplicht of een vrijwillige terugname de afvalstoffen terugbrengt naar zijn leverancier van soortgelijke goederen;\n7° het kringloopcentrum of het hergebruikcentrum voor EEA dat de ingezamelde afgedankte EEA, die een visuele voorselectie op herbruikbaarheid hebben ondergaan, vervoert naar een hergebruikcentrum voor EEA, met het oog op de voorbereiding voor hergebruik;"},{"id":"e7","sourceId":"flemish-vlarema-2012","passageId":"p-be01e6a2ede72a0d4baa74ad","versionId":"1499491","versionStart":"2024-04-08","quote":"§ 2. Gemeenten en verenigingen van gemeenten die huishoudelijke afvalstoffen en met huishoudelijke afvalstoffen vergelijkbare bedrijfsafvalstoffen inzamelen, zijn van rechtswege geregistreerd als vervoerder van afvalstoffen."},{"id":"e8","sourceId":"flemish-vlarema-2012","passageId":"p-7ba4fac81b153dd72a1dfaca","versionId":"1499491","versionStart":"2024-04-08","quote":"De vervoerder van afvalstoffen die wordt beschouwd als geregistreerd vervoerder overeenkomstig artikel 6.1.4.1. moet dit op vraag van de bevoegde autoriteit aantonen."},{"id":"e9","sourceId":"flemish-materials-decree-2011","passageId":"p-ad1f9981b8ee2565b67030a9","versionId":"1548713","versionStart":"2026-08-20","quote":"4° afvalstoffenproducent : elke natuurlijke persoon of rechtspersoon wiens activiteiten afvalstoffen voortbrengen, zijnde de eerste afvalproducent, of eenieder die voorbehandelingen, vermengingen of andere bewerkingen verricht die leiden tot een wijziging in de aard of de samenstelling van die afvalstoffen;"}],"actor":{"text":"A carrier of waste (vervoerder van afvalstoffen): the natural or legal person that professionally transports waste on behalf of third parties, also where this is an occasional part of a broader professional activity.","evidenceIds":["e1","e5"]},"action":{"text":"Hold a registration for waste transport, applied for electronically through OVAM's registration web counter with the listed data and declaration.","evidenceIds":["e1","e3","e4"]},"conditions":[{"text":"The application contains administrative data, including the enterprise number for Belgian firms or the VAT number for foreign firms, and a declaration that the applicant will transport on behalf of others (in opdracht).","evidenceIds":["e3"]},{"text":"The application counts as not submitted until OVAM's electronic confirmation of correct registration is received.","evidenceIds":["e4"]},{"text":"Municipalities and associations of municipalities that collect household waste and comparable business waste are registered as carriers by operation of law; a carrier deemed registered under art. 6.1.4.1 must show this at the request of the competent authority.","evidenceIds":["e7","e8"]},{"text":"A company whose own activities produce the waste is its waste producer (Materials Decree art. 3, 4°); when it moves that waste itself it does not transport 'on behalf of third parties', so the wording of the carrier definition does not reach it. The definition does reach a company that professionally carries waste produced by someone else.","evidenceIds":["e5","e9"]}],"exceptions":[{"text":"No registration for transit transport through the Flemish Region.","evidenceIds":["e1"]},{"text":"The actors listed in art. 6.1.1.2 § 1, first paragraph, 5° to 7°, are excluded from the registration duty: the supplier of goods that, on a delivery, takes empty packaging or discarded goods back to its premises or a collection point under a take-back duty or voluntary take-back; the holder of waste that returns it to its supplier of similar goods under such a scheme; and the reuse centre that moves visually pre-selected discarded electrical equipment to a reuse centre.","evidenceIds":["e2","e6"]}],"timing":[{"text":"The registration is valid for ten years.","evidenceIds":["e4"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREMA (SHA-256 b36642e6…); art. 6.1.2.1 is shown in a single version (Codex version 1499491, from 8 April 2024, no end date recorded). Whether that version is still in force on 9 December 2026, and any later amendment, was not verified. Arts. 6.1.2.2 and 6.1.2.3 are shown in their versions from 5 March 2018 (Codex versions 1333899 and 1333900), art. 1.2.1 and art. 6.1.1.2 in their versions from 23 July 2026 (1546414 and 1546449), and art. 3 of the Materials Decree (flemish-materials-decree-2011) in its version from 20 August 2026 (1548713).","Second reading by Fable (10 December 2026): the excluded actors of art. 6.1.1.2 § 1, 5° to 7°, are take-back and reuse actors, not builders, so that exclusion does not help a construction company. On the saved texts a construction company that carries the waste of its own works with its own vehicles is nevertheless not a 'vervoerder van afvalstoffen', because the definition requires transport on behalf of third parties; arts. 6.1.1.1, 2° and 7°, and 6.1.1.3, 4°, treat 'the waste producer that transports its own waste with its own means of transport' separately from the carrier, and art. 6.1.3.1 excludes the producer making its own arrangements from registration as collector, dealer or broker (lk-98967093-2fbd-482e-8a41-02c99d9e0050). That producer still has to follow the transport conditions of art. 6.1.1.1 and the identification-form rules. Not settled by the saved texts: who is the producer when a main contractor, subcontractor or client is involved, and so whether a contractor that carries waste from another party's works acts 'on behalf of third parties'; no OVAM guidance on this is archived. This is a reading of the text, not legal advice.","Flie may store a carrier's registration number and expiry as the company's own data; it cannot confirm a registration with OVAM.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-bbe07675-b935-4698-8625-d16b68fe8b43

- inputSha256: `7fcf63ca53c05550695e6dcb6359bc4b4c5546b76b00f984b5520bde5c5b0450`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-817670bd7e2c3b9626974007 (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-dddbcca248128e1c23532fbe (cited), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-aecd6a1302ac1db62410f4d5 (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-975b3200927ca5b8a27bb143 (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-11e6d3ad90ad7e477984f0f7 (cited), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-4a7c69718220251226d76e69 (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-7665d4d56fcf12d0e982ece4 (cited), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-fdf796a1b93a529abe4101f0 (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-237647af439dc8d14a0e1e3d (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-2ff4013acf9f2da7caaf1394 (cited), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-7e3265b63f4315364c58ce53 (context), flemish-vlarem-ii-1995/p-dd3808e7ed91887bf250ed8b (context), flemish-vlarem-ii-1995/p-c2e5a875ecacf82f577f2af0 (cited), flemish-vlarem-ii-1995/p-cce8b40abf008f8f3e1456a2 (context), flemish-vlarem-ii-1995/p-c4bee0f9e7e53cc4cea14e48 (context), flemish-vlarem-ii-1995/p-37b7a3974f7eb33e52dd0c1d (cited), flemish-vlarem-ii-1995/p-fb9d2ac2e18bdd79802a42e4 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-bbe07675-b935-4698-8625-d16b68fe8b43","kind":"amendment","title":"VLAREM II classification list, landfill rubrics, as amended by art. 41, 33°-35°, of the decree of 1 October 2026 from 3 November 2026: inert-waste landfills and inert mono-landfills (category 3, rubric 2.3.6 a) 1° and 2°) get code M2 added, the category 2 and category 1 landfill subrubrics (2.3.6 b) 1°-6° and c) 1°-4°) have their periodic-audit letter P replaced by M2, and mono-landfills for dredging spoil (2.3.7 a)) get M2; the operator must have an environmental management system by 1 July 2028","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-dddbcca248128e1c23532fbe","versionStart":"2026-11-03","quote":"33° in rubriek 2.3.6, a), 1° en 2°, wordt aan kolom 6 de code “M2” toegevoegd;"},{"id":"e2","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-dddbcca248128e1c23532fbe","versionStart":"2026-11-03","quote":"34° in rubriek 2.3.6, b), 1° tot en met 6°, c), 1° tot en met 4°, wordt in kolom 6 de letter “P” vervangen door de code “M2”;"},{"id":"e3","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-dddbcca248128e1c23532fbe","versionStart":"2026-11-03","quote":"35° in rubriek 2.3.7, a), wordt aan kolom 6 de code “M2” toegevoegd;"},{"id":"e4","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-11e6d3ad90ad7e477984f0f7","versionStart":"2026-11-03","quote":"M2 = inrichting of activiteit waarvoor de exploitant conform artikel 3.3.2 van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid verplicht is om een milieubeheersysteem toe te passen"},{"id":"e5","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-7665d4d56fcf12d0e982ece4","versionStart":"2026-11-03","quote":"Een ingedeelde inrichting of activiteit met een inrichting of activiteit die in de zesde kolom van de indelingslijst met de code M2 is aangeduid, beschikt uiterlijk op 1 juli 2028 over een milieubeheersysteem."},{"id":"e6","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-2ff4013acf9f2da7caaf1394","versionStart":"2026-11-03","quote":"De volgende regelgevende teksten treden in werking op 3 november 2026:"},{"id":"e7","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-2ff4013acf9f2da7caaf1394","versionStart":"2026-11-03","quote":"2° dit besluit, met uitzondering van artikel 51 tot en met 56, 58 tot en met 60 en 64."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c2e5a875ecacf82f577f2af0","versionStart":"2026-11-03","quote":"a) | categorie 3: stortplaats voor inerte afvalstoffen\n1° | stortplaats voor inerte afvalstoffen | 1 | O,W | B | M2 | A\n2° | monostortplaats voor inerte afvalstoffen | 1 | O,W | B | M2 | A"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-37b7a3974f7eb33e52dd0c1d","versionStart":"2026-11-03","quote":"B = inrichting of activiteit waarvoor overeenkomstig dit besluit een milieucoördinator van het tweede niveau moet worden aangesteld"}],"actor":{"text":"Operator of a landfill classified under rubric 2.3.6 (category 3 inert-waste, category 2 non-hazardous and category 1 hazardous-waste landfills) or of a mono-landfill for dredging or cleaning spoil under rubric 2.3.7 a).","evidenceIds":["e1","e2","e3","e8"]},"action":{"text":"From 3 November 2026 these subrubrics carry code M2; the operator must have an environmental management system by 1 July 2028 at the latest.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"For category 1 and 2 landfills the M2 code replaces the letter P (periodic environmental audit); for inert-waste landfills and dredging-spoil mono-landfills the M2 code is new.","evidenceIds":["e1","e2","e3"]},{"text":"The consolidated list shows category 3 inert-waste landfills as class 1 with column 5 letter B (environmental coordinator of the second level) and column 6 M2.","evidenceIds":["e8","e9"]}],"timing":[{"text":"The amendment applies from 3 November 2026; the environmental management system is due by 1 July 2028.","evidenceIds":["e5","e6","e7"]}],"limitations":["Source: Flemish government decree of 1 October 2026 (Gazette 20 November 2026), archived Codex Vlaanderen text (SHA-256 2337a092…); the decree is in force from 3 November 2026 except arts. 51-56, 58-60 and 64 (from 1 January 2027). The explanatory report (Verslag aan de Vlaamse Regering) and the Council of State opinion in the same file are not law and were used only as context.","The decree does not amend the landfill acceptance rules of VLAREM II arts. 5.2.4.1.7 and 5.2.4.1.8 (no article of the decree names them); the existing propositions lk-4685d3e2, lk-8063039a and lk-323308df on the acceptance of construction and demolition waste and soil are not changed by it. Larger non-inert landfills also fall under the replaced IED rubric 2.4.4 (art. 41, 40°), which was not restated here.","Only relevant where the company itself operates a landfill; delivering waste to a landfill does not make a contractor its operator.","Whether a particular yard, depot or site installation is classified under a given rubric, in which class and with which codes, depends on the full VLAREM II classification list and the environmental permit; this was not verified for any company.","Research proposition only, not legal advice and not an executable rule; it does not establish that the company falls under the rule or complies with it; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-dfab9e5d-a879-477a-96cd-3585ea3241a5

- inputSha256: `e921512a2ff986d2b00e265bfaa74960a287500f2c50dfcfecc5aa81eca8ff72`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-92aed85c975801910d0c3d5c (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-6c3cb87c9dc7cd0267fd6008 (cited), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-4dd1354f5f6240e667e752e2 (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-237647af439dc8d14a0e1e3d (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-2ff4013acf9f2da7caaf1394 (cited), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-7e3265b63f4315364c58ce53 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-dfab9e5d-a879-477a-96cd-3585ea3241a5","kind":"obligation","title":"VLAREM II art. 4.1.9.2.2 § 6 (replaced by art. 15 of the decree of 1 October 2026, from 3 November 2026): an environmental coordinator who is the operator's employee is covered by civil liability insurance for the coordinator tasks, at the operator's cost; an external coordinator holds civil liability insurance including professional liability","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-6c3cb87c9dc7cd0267fd6008","versionStart":"2026-11-03","quote":"§6. Als de milieucoördinator een werknemer is van de exploitant, beschikt die voor de uitvoering van de taken als milieucoördinator over een verzekering burgerrechtelijke aansprakelijkheid. De exploitant neemt de kosten van de verzekering burgerrechtelijke aansprakelijkheid voor eigen rekening."},{"id":"e2","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-6c3cb87c9dc7cd0267fd6008","versionStart":"2026-11-03","quote":"Als de milieucoördinator geen werknemer is van de exploitant, beschikt die over een verzekering burgerrechtelijke aansprakelijkheid, inclusief beroepsaansprakelijkheid."},{"id":"e3","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-2ff4013acf9f2da7caaf1394","versionStart":"2026-11-03","quote":"De volgende regelgevende teksten treden in werking op 3 november 2026:"}],"actor":{"text":"Environmental coordinator of a classified installation and, for an employed coordinator, the operator.","evidenceIds":["e1","e2"]},"action":{"text":"The coordinator has civil liability insurance for the coordinator tasks; for an employed coordinator the operator bears the insurance cost; an external coordinator's insurance includes professional liability.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The cost rule applies when the coordinator is an employee of the operator.","evidenceIds":["e1"]}],"timing":[{"text":"Applies from 3 November 2026.","evidenceIds":["e3"]}],"limitations":["Source: Flemish government decree of 1 October 2026 (Gazette 20 November 2026), archived Codex Vlaanderen text (SHA-256 2337a092…); the decree is in force from 3 November 2026 except arts. 51-56, 58-60 and 64 (from 1 January 2027). The explanatory report (Verslag aan de Vlaamse Regering) and the Council of State opinion in the same file are not law and were used only as context.","No minimum insured amount is stated in the paragraph. Whether existing company liability policies already cover the coordinator tasks was not researched.","Applies only where the company must appoint an environmental coordinator.","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; it does not establish that the company falls under the rule or complies with it; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-ef8e8038-e9f7-4572-aff7-cbf1a3f86c8c

- inputSha256: `f726dd2c3e98f7d6e65a0210acb38cdbde20d6b07ea54c248abd3031005d58bc`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-4a7c69718220251226d76e69 (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-7665d4d56fcf12d0e982ece4 (cited), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-fdf796a1b93a529abe4101f0 (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-715f6ec62930308a40fbe6e4 (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-32a36c8c864e229a3cbf978c (cited), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-de873ac9a6863cdfaed9b2b3 (cited), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-5236ee39aa5ceed87a2df75f (cited), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-1e6806025bfe1e9c1da96a6a (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-c5248df489af2d1375c21406 (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-05130386804cfc4eac28da1d (cited), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-80a4412a3e8a5f147a7c178e (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-975b3200927ca5b8a27bb143 (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-11e6d3ad90ad7e477984f0f7 (cited), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-817670bd7e2c3b9626974007 (context), flemish-vlarem-ii-1995/p-865393b7d344774e52d9f749 (context), flemish-vlarem-ii-1995/p-e1fe4bcb45eb84aa382d5bc3 (cited), flemish-vlarem-ii-1995/p-522f84e840016a5a2a340408 (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-237647af439dc8d14a0e1e3d (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-2ff4013acf9f2da7caaf1394 (cited), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-7e3265b63f4315364c58ce53 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-ef8e8038-e9f7-4572-aff7-cbf1a3f86c8c","kind":"deadline","title":"VLAREM II arts. 4.1.9.3.1, 4.1.9.3.4 and 4.1.9.3.5 (inserted by art. 15 of the decree of 1 October 2026, from 3 November 2026) with art. 41, 173°: an installation with an M1 code, which from 3 November 2026 includes combustion installations of rubric 43.4 (total rated thermal input above 20 MW), must have an environmental management system by 1 July 2027, have it audited externally at least every three years and for the first time by 1 July 2027 by an accredited certification body or an EMAS verifier, and report progress on its objectives in the annual environmental report","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-7665d4d56fcf12d0e982ece4","versionStart":"2026-11-03","quote":"Een ingedeelde inrichting of activiteit met een inrichting of activiteit die in de zesde kolom van de indelingslijst met de code M1 is aangeduid, beschikt uiterlijk op 1 juli 2027 over een milieubeheersysteem."},{"id":"e2","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-32a36c8c864e229a3cbf978c","versionStart":"2026-11-03","quote":"Art. 4.1.9.3.4. §1. Het milieubeheersysteem van een inrichting of activiteit met een inrichting of activiteit die in de zesde kolom van de indelingslijst met de code M1 is aangeduid, wordt ten minste driejaarlijks en voor het eerst uiterlijk op 1 juli 2027 onderworpen aan een externe audit."},{"id":"e3","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-de873ac9a6863cdfaed9b2b3","versionStart":"2026-11-03","quote":"1° een conformiteitsbeoordelingsinstantie die overeenkomstig Verordening (EG) nr. 765/2008"},{"id":"e4","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-de873ac9a6863cdfaed9b2b3","versionStart":"2026-11-03","quote":"is geaccrediteerd als certificatie-instelling voor managementsystemen;"},{"id":"e5","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-de873ac9a6863cdfaed9b2b3","versionStart":"2026-11-03","quote":"een vergunning als milieuverificateur heeft verkregen."},{"id":"e6","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-5236ee39aa5ceed87a2df75f","versionStart":"2026-11-03","quote":"Art. 4.1.9.3.5. De exploitant van een ingedeelde inrichting of activiteit met een inrichting of activiteit die in de zesde kolom van de indelingslijst met de code M1 is aangeduid, rapporteert jaarlijks in het milieujaarverslag, vermeld in afdeling 4.1.8 over de vorderingen bij de verwezenlijking van de milieubeleidsdoelstellingen, vermeld in artikel 4.1.9.3.2."},{"id":"e7","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-05130386804cfc4eac28da1d","versionStart":"2026-11-03","quote":"173° in rubriek 43.4 wordt aan kolom 6 de code “M1” toegevoegd;"},{"id":"e8","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-11e6d3ad90ad7e477984f0f7","versionStart":"2026-11-03","quote":"M1 = inrichting of activiteit waarvoor de exploitant conform artikel 3.3.2 van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid verplicht is om een milieubeheersysteem toe te passen dat gecontroleerd is door een externe auditor"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e1fe4bcb45eb84aa382d5bc3","versionStart":"2026-11-03","quote":"43.4. | installaties voor het verbranden van brandstof met een totaal nominaal thermisch ingangsvermogen van meer dan 20 MW, met uitzondering van installaties voor het verbranden van gevaarlijke afvalstoffen of stedelijk afval opmerking: Er kan overlapping zijn met rubriek 2.3.4, 31.1, 43.1, 43.2 en 43.3. | 1 | M, Yk | | M1 | A"},{"id":"e10","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-2ff4013acf9f2da7caaf1394","versionStart":"2026-11-03","quote":"De volgende regelgevende teksten treden in werking op 3 november 2026:"}],"actor":{"text":"Operator of a classified installation with an activity coded M1 in column 6 of the classification list; from 3 November 2026 this includes rubric 43.4, installations burning fuel with a total rated thermal input above 20 MW.","evidenceIds":["e1","e7","e8","e9"]},"action":{"text":"Has an environmental management system by 1 July 2027, has it externally audited at least every three years and for the first time by 1 July 2027, and reports annually in the annual environmental report on progress towards the environmental policy objectives.","evidenceIds":["e1","e2","e6"]},"conditions":[{"text":"The external auditor is a conformity assessment body accredited under Regulation (EC) No 765/2008 as a certification body for management systems, or a person licensed as environmental verifier under the EMAS Regulation (EC) No 1221/2009.","evidenceIds":["e3","e4","e5"]}],"exceptions":[{"text":"Rubric 43.4 excludes installations burning hazardous waste or municipal waste.","evidenceIds":["e9"]}],"timing":[{"text":"System and first external audit by 1 July 2027; then audits at least every three years. The M1 code for rubric 43.4 applies from 3 November 2026.","evidenceIds":["e1","e2","e10"]}],"limitations":["Source: Flemish government decree of 1 October 2026 (Gazette 20 November 2026), archived Codex Vlaanderen text (SHA-256 2337a092…); the decree is in force from 3 November 2026 except arts. 51-56, 58-60 and 64 (from 1 January 2027). The explanatory report (Verslag aan de Vlaamse Regering) and the Council of State opinion in the same file are not law and were used only as context.","The explanatory report (not law) states that the M1 group covers, besides installations under the Industrial Emissions Directive, installations with combustion plants of 20 to 50 MW, at present the large asphalt plants and six other companies. Whether a given asphalt plant of a road-construction company is classified under rubric 43.4 was not verified.","Most M1 activities are large industrial (IED) installations outside a construction company's normal operations; they were not listed here. The rubric 43.4 row was read in the consolidated VLAREM II copy only to identify its subject.","Whether a particular yard, depot or site installation is classified under a given rubric, in which class and with which codes, depends on the full VLAREM II classification list and the environmental permit; this was not verified for any company.","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; it does not establish that the company falls under the rule or complies with it; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-vlarema-2012 p-545e0c9c1813f1601d674a9f (context by lk-00b45890-6c1a-4710-b73a-7f270394b828)

```text
Als er door de OVAM meerdere systemen voor het afleveren van digitale identificatieformulieren worden goedgekeurd, moet er een interoperabiliteit tussen de verschillende systemen voorzien worden waarbij een gemeenschappelijk formaat voor de uitwisseling van gegevens gebruikt wordt. Dat formaat wordt in een standaardprocedure vastgelegd die de minister heeft goedgekeurd. De goedgekeurde systemen voor het afleveren van digitale identificatieformulieren zullen de identificatieformulieren en wijzigingen ervan uitwisselen met een centraal platform dat door de OVAM wordt aangeboden, met als enige doel het realiseren van de interoperabiliteit tussen deze systemen. De minister kan nadere regels voor de interoperabiliteit tussen de systemen vaststellen.
```

### flemish-vlarema-2012 p-e557cccc2d278e7480b07dc3 (cited by lk-00b45890-6c1a-4710-b73a-7f270394b828)

```text
Als in dit hoofdstuk verwezen wordt naar identificatienummers van afvalstoffenproducenten, vervoerders van afvalstoffen, inzamelaars, afvalstoffenhandelaars of -makelaars, of afvalstoffenverwerkers worden daarmee de volgende identificatienummers bedoeld:
1° voor Belgische ondernemingen: het ondernemingsnummer, zoals toegekend in de Kruispuntbank van Ondernemingen;
2° voor ondernemingen die in het buitenland gevestigd zijn: het btw-nummer. Als de onderneming geen btw-nummer heeft, volstaat de vermelding van de naam en het adres;
3° voor Belgische vestigingseenheden: het vestigingseenheidsnummer, zoals toegekend in de Kruispuntbank van Ondernemingen;
4° voor buitenlandse vestigingseenheden: het identificatienummer van de onderneming, gecombineerd met het adres van de vestigingseenheid;
5° voor zeeschepen: het IMO-nummer of MMSI-nummer, gecombineerd met het adres van de ligplaats van het schip;
6° voor particulieren: de aanduiding “particulier”.
De afvalstoffenproducent is verplicht om het identificatienummer van de productieplaats van de afvalstoffen mee te delen aan de inzamelaar, de afvalstoffenhandelaar of -makelaar of de afvalstoffenverwerker als die daarom vraagt, met het oog op een efficiënte tracering van de afvalstoffen.
Als de afvalstoffenproducent ondanks de verplichting, vermeld in het tweede lid, het vestigingseenheidsnummer van de productieplaats niet meedeelt aan de inzamelaar, afvalstoffenhandelaar of -makelaar of de afvalverwerker, kunnen die het identificatienummer van de onderneming gebruiken als identificatienummer, gecombineerd met de naam en het adres van de vestigingseenheid.
```

### flemish-vlarema-2012 p-f0bb5331d332d52b52b57b9e (context by lk-00b45890-6c1a-4710-b73a-7f270394b828)

```text
De verwerker van afvalstoffen houdt een register bij van de door hem verwerkte afvalstoffen, dat de volgende gegevens bevat :
1° datum en uur van de aanvoer van de te verwerken afvalstoffen;
2° de hoeveelheid aangevoerde afvalstoffen in ton;
3° de aard en de samenstelling van de afvalstoffen, met vermelding van de EURAL-code, vermeld in bijlage 2.1;
3°/1 de omschrijving van de afvalstof of de aanduiding van de kwaliteit van de afvalstof;
4° de naam, het adres, met inbegrip van het land, en het identificatienummer van de vestigingseenheid van de afvalstoffenproducent of van de vergunde inrichting voor de verwerking van afvalstoffen, waarvan de afvalstoffen zijn afgevoerd;
5° indien van toepassing, naam, adres en identificatienummer van de inzamelaar, afvalstoffenhandelaar of -makelaar;
6° de verwerkings- of toepassingswijze van de afvalstoffen, met vermelding van de betreffende R- of D-code, vermeld in afdeling 4.2, en ten minste met de volgende categorieën: storten, verbranden met energierecuperatie, andere afvalverbranding, hergebruik, composteren/vergisten, recyclage, sorteren, drogen-scheiden, andere voorbehandeling, op- en overslag;
7° indien van toepassing, de vermelding dat de aangevoerde afvalstoffen geweigerd zijn, met de reden van de weigering;
8° in geval van storten, het nummer van het stortvak, met in het geval van gevaarlijk afval de nauwkeurige ligging op de stortplaats;
9° in geval van opslag, de lokalisatie van de opslag in de inrichting;
10° opmerkingen over de afvalstof en de aanvoer, de ondervonden moeilijkheden en storingen, waarnemingen, metingen en andere inlichtingen over de uitbating van de inrichting.
Aanvullend op de gegevens, vermeld in het eerste lid, vermeldt de verwerker die afgedankte EEA verwerkt ook de gegevens vermeld in artikel 5.2.5.4, § 2, eerste lid, 4°, in het afvalstoffenregister.
Het register, vermeld in het eerste lid, wordt ten minste elke werkdag of na elke aanvoer aangevuld met de meest recente gegevens.
In de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, verleend overeenkomstig de bepalingen van het decreet betreffende de omgevingsvergunning, kan afgeweken worden van de inhoudsvoorschriften van het register, vermeld in het eerste lid.
```

### flemish-vlarema-2012 p-f0591abae2e1d6c0496f5496 (context by lk-02b74c1b-ab44-4f4e-bd2a-d72ad9dcb26e)

```text
...
```

### flemish-vlarema-2012 p-269e5311950169d74869f1b2 (cited by lk-02b74c1b-ab44-4f4e-bd2a-d72ad9dcb26e)

```text
§ 1. Voor afgedankte EEA wordt de uitgebreide producentenverantwoordelijkheid ingevuld door middel van de aanvaardingsplicht, vermeld in afdeling 3.2. Met behoud van de uitzonderingen, vermeld in paragraaf 2 en 3, is de aanvaardingsplicht van toepassing op:
1° de grote huishoudelijke apparaten (categorie 1) vanaf 1 juli 1999;
2° de kleine huishoudelijke apparaten (categorie 2) vanaf 1 juli 1999;
3° de IT- en telecommunicatieapparatuur (categorie 3) vanaf 1 juli 1999;
4° de consumentenapparatuur (categorie 4) vanaf 1 juli 1999;
5° de afgedankte fotovoltaïsche zonnepanelen (categorie 4) vanaf 1 januari 2013;
6° de afgedankte huishoudelijke en niet-huishoudelijke verlichtingsapparatuur (categorie 5) vanaf 1 januari 2004;
7° de gasontladingslampen (categorie 5) vanaf 1 juli 2005;
8° het elektrisch en elektronisch tuingereedschap, met uitzondering van grote, niet-verplaatsbare industriële installaties (categorie 6) vanaf 1 juli 1999;
9° ander elektrisch en elektronisch gereedschap, met uitzondering van grote, niet-verplaatsbare industriële installaties (categorie 6) vanaf 1 januari 2004;
10° het speelgoed en de apparatuur voor sport en ontspanning (categorie 7) vanaf 1 januari 2004;
11° de medische hulpmiddelen, met uitzondering van alle geïmplanteerde en geïnfecteerde producten (categorie 8) vanaf 13 augustus 2005;
12° de meet- en controle-instrumenten (categorie 9) vanaf 1 januari 2004;
13° de automaten (categorie 10) vanaf 13 augustus 2005;
14° de professionele afgedankte EEA (van categorie 1 tot en met 10) vanaf 13 augustus 2005;
15° alle afgedankte EEA die niet zijn opgenomen in de categorieën, vermeld in punt 1° tot en met 14°, vanaf 15 augustus 2018.
```

### flemish-vlarema-2012 p-6e6e53a96c51f31501956aeb (cited by lk-02b74c1b-ab44-4f4e-bd2a-d72ad9dcb26e)

```text
§ 2. De aanvaardingsplicht is niet van toepassing op de volgende apparatuur:
1° de apparatuur die noodzakelijk is voor de bescherming van de wezenlijke belangen van de veiligheid van lidstaten, met inbegrip van wapens, munitie en oorlogsmateriaal voor specifiek militaire doeleinden;
2° de apparatuur die specifiek is ontworpen en geïnstalleerd om deel uit te maken van andere apparatuur die is uitgesloten van de aanvaardingsplicht of niet onder het toepassingsgebied van de aanvaardingplicht valt, en die haar functie alleen kan vervullen als ze deel uitmaakt van die laatst vermelde apparatuur;
3° de gloeilampen.
```

### flemish-vlarema-2012 p-193e116f8440408c8b4db640 (cited by lk-02b74c1b-ab44-4f4e-bd2a-d72ad9dcb26e)

```text
§ 3. Vanaf 15 augustus 2018 is de aanvaardingsplicht bovendien niet van toepassing op:
1° de apparatuur die is ontworpen om de ruimte ingestuurd te worden;
2° de grote, niet-verplaatsbare industriële werktuigen;
3° de grote, vaste installaties, met uitzondering van apparatuur die zich in zulke installaties bevindt, maar die niet specifiek is ontworpen en geïnstalleerd als onderdeel van zulke installaties;
4° de vervoermiddelen voor personen of goederen, uitgezonderd elektrische voertuigen op twee wielen waarvoor geen type goedkeuring is verleend;
5° de niet voor de weg bestemde mobiele machines die uitsluitend voor beroepsmatig gebruik ter beschikking zijn gesteld;
6° de apparatuur die speciaal is ontworpen en uitsluitend dient voor doeleinden van onderzoek en ontwikkeling en die alleen door een bedrijf aan een ander bedrijf ter beschikking wordt gesteld;
7° de medische hulpmiddelen en medische hulpmiddelen voor in-vitrodiagnostiek, als die hulpmiddelen naar verwachting vóór het einde van hun levensduur infectieus zijn en niet gedesinfecteerd kunnen worden, en actieve implanteerbare medische hulpmiddelen.
```

### flemish-vlarema-2012 p-f6ac685a02d8fcff48aa766a (context by lk-02b74c1b-ab44-4f4e-bd2a-d72ad9dcb26e)

```text
§ 4. Distributeurs van EEA die beschikken over een verkoopoppervlak voor EEA van ten minste 400 m2, zorgen in de onmiddellijke nabijheid voor de inzameling, die gratis is voor de laatste houder van heel kleine afgedankte EEA, zonder de verplichting EEA van een vergelijkbaar type te kopen. De producenten van EEA stellen daarvoor gratis een aangepast inzamelrecipiënt ter beschikking. De distributeur van EEA plaatst dat inzamelrecipiënt op een duidelijk zichtbare plaats in zijn verkoopruimte. Deze verplichting vervalt als een onderzoek, voorgelegd aan en goedgekeurd door de OVAM, uitwijst dat alternatieve bestaande of nieuwe inzamelingsregelingen waarschijnlijk minstens even doeltreffend zijn.
```

### flemish-vlarema-2012 p-0d13ea78a732d303048fc4f1 (context by lk-02b74c1b-ab44-4f4e-bd2a-d72ad9dcb26e)

```text
Een stof die of een voorwerp dat het resultaat is van een productieproces dat niet in de eerste plaats bedoeld is voor de productie van die stof of dat voorwerp, kan alleen als bijproduct en niet als afvalstof worden aangemerkt, als wordt voldaan aan de voorwaarden, vermeld in artikel 37 van het Materialendecreet.
De houder van het materiaal beslist op basis van een zelfbeoordeling of aan de bepalingen, vermeld in het eerste lid, is voldaan.
```

### flemish-vlarema-2012 p-c9d9f71132d2f65ab94518fc (cited by lk-02b74c1b-ab44-4f4e-bd2a-d72ad9dcb26e)

```text
§ 1. De aanvaardingsplicht is een regeling voor uitgebreide producentenverantwoordelijkheid als vermeld in artikel 21, § 1 en artikel 21/1 van het Materialendecreet.
§ 1/1. De aanvaardingsplicht voor de eindverkoper houdt in dat hij, als een consument een product aanschaft, verplicht is het overeenstemmende product waarvan de consument zich ontdoet, gratis in ontvangst te nemen. De tussenhandelaars zijn verplicht de door de eindverkopers in ontvangst genomen afvalstoffen gratis te aanvaarden, in verhouding tot de door hen aan de eindverkopers gedane leveringen van producten. De producenten zijn verplicht de door de eindverkopers of door de tussenhandelaars in ontvangst genomen afvalstoffen gratis te aanvaarden en te zorgen voor de nuttige toepassing of de verwijdering ervan, in verhouding tot de door hen aan de eindverkopers of tussenhandelaars gedane leveringen van producten.
De verplichting, vermeld in het eerste lid, geldt ongeacht de gebruikte verkooptechniek, met inbegrip van verkoop op afstand.
De modaliteiten voor het terugnemen van afgedankte producten in het kader van een verkoop op afstand, dienen voor het sluiten van de koopovereenkomst meegedeeld te worden aan de koper.
```

### flemish-vlarema-2012 p-b48e87ddf5243640a29ed79a (context by lk-02b74c1b-ab44-4f4e-bd2a-d72ad9dcb26e)

```text
§ 2. De eindverkoper, tussenhandelaar en producent moeten de afvalstoffen waarvoor een aanvaardingsplicht geldt, gratis in ontvangst nemen, zelfs als de consument geen vervangende producten aanschaft.
In de aanvaardingsplichtconvenant of in het individuele aanvaardingsplichtplan kan echter van die plicht worden afgeweken :
1° voor huishoudelijke afvalstoffen : als de producenten de gratis inontvangstneming organiseren op de recyclageparken of op andere inzamelpunten met vergelijkbare geografische spreiding en dekking;
2° voor bedrijfsafvalstoffen : als de producenten de gratis inontvangstneming organiseren op een wijze die rekening houdt met de specificiteit van de producten en voldoende garanties biedt voor een milieuverantwoorde behandeling.
```

### flemish-vlarema-2012 p-167111a71853647bb94719a5 (context by lk-13f546c3-b422-4444-90b9-8591a2cf451f)

```text
§ 2. De eindverkopers en de natuurlijke persoon of de rechtspersoon, vermeld in artikel 5.2.12.1, verstrekken op verzoek van OVAM alle aanvullende informatie die de OVAM nuttig acht voor de evaluatie en de controle van de inzameling.
```

### flemish-vlarema-2012 p-8126b1fdbf263d247510ce96 (cited by lk-13f546c3-b422-4444-90b9-8591a2cf451f)

```text
Inzamelaars, afvalstoffenhandelaars of -makelaars en afvalstoffenproducenten die zelf regelingen treffen voor hun afvalstoffen, moeten de volgende algemene voorwaarden naleven :
1° de afvalstoffen moeten worden vervoerd naar een verwerker die vergund is voor de verwerking van die afvalstoffen. Als verschillende afvalstoffen gescheiden worden aangeboden, moet de inzamelaar, afvalstoffenhandelaar of -makelaar voor elke afvalstof een gepaste verwerker kiezen;
2° ze moeten zorgen voor een correct ingevuld identificatieformulier als vermeld in artikel 6.1.1.2;
3° ze moeten een afvalstoffenregister bijhouden als vermeld in onderafdeling 7.2.1;
4° als het afval niet door de afvalstoffenproducent wordt vervoerd, moet het vervoer van de afvalstoffen uitgevoerd worden door een vervoerder die geregistreerd is overeenkomstig artikel 6.1.2.1.
```

### flemish-vlarema-2012 p-27992fd4b02b5586b8fd12f8 (context by lk-13f546c3-b422-4444-90b9-8591a2cf451f)

```text
§ 1. ...
2. De inzamelaars, afvalstoffenhandelaars of -makelaars die over een kwaliteitsborgingssysteem moeten beschikken op grond van artikel 6.1.1.4, moeten een keuring ondergaan door een onafhankelijke keuringsinstelling om het kwaliteitsborgingssysteem op te volgen en te evalueren.
De inzamelaar, afvalstoffenhandelaar of -makelaar die voor de eerste keer geregistreerd wordt overeenkomstig onderafdeling 6.1.3, zal binnen twee jaar nadat hij de registratie heeft gekregen, een keuring laten uitvoeren door een onafhankelijke keuringsinstelling.
De inzamelaar, afvalstoffenhandelaar of -makelaar die een verlenging van een bestaande registratie aanvraagt, moet beschikken over een keuring die jonger is dan vier jaar.
Om de vier jaar wordt een nieuwe keuring van de inzamelaar, afvalstoffenhandelaar of -makelaar uitgevoerd. De keuringsinstelling stelt het verslag van elke keuring binnen twee maanden na de keuring elektronisch ter beschikking van de OVAM. De keuringsinstellingen gebruiken daarvoor het loket keuringsinstellingen in de registratietoepassing van de OVAM. Die registratietoepassing wordt ter beschikking gesteld via de website van de OVAM.
Tijdens de keuring wordt onderzocht of het kwaliteitsborgingssysteem alle voorwaarden dekt, of het toereikend is om ervoor te zorgen dat alle wettelijke voorwaarden in de praktijk worden nageleefd, en of het in de praktijk wordt toegepast.
De OVAM maakt een code van goede praktijk op over de werkwijze die de onafhankelijke keuringsinstellingen moeten volgen bij de keuringen. De OVAM brengt de onafhankelijke keuringsinstellingen tijdig op de hoogte van elke wijziging in de code van goede praktijk.
De minister legt de specifieke kwalificatievereisten vast voor de keuringsinstellingen en bepaalt de vorm en inhoud van een lijst van keuringsinstellingen. De minister kan de OVAM machtigen het beheer van de lijst van de keuringsinstellingen op zich te nemen, de rapporteringsprocedure voor de keuringsinstellingen vast te leggen en een evaluatie en controle door te voeren. De minister stelt daarvoor de te volgen werkwijze vast. Het niet-naleven van de vereisten of de code van goede praktijk leidt tot een schrapping door de OVAM van de keuringsinstellingen van de lijst. De keuringsinstelling wordt daarvan op de hoogte gebracht met een beveiligde zending. De keuringsinstelling kan vanaf dan gedurende een maand gehoord worden en verweermiddelen aanbrengen.
```

### flemish-vlarema-2012 p-41f333ba6ef8fde3150dd9d4 (context by lk-16b4eac0-d906-4943-bedf-1ff5b7e1555d)

```text
Bij het gebruik van herbruikbare recipiënten en herbruikbaar cateringmateriaal, met uitzondering van recipiënten uit glas en porselein, is het verplicht om in een systeem te voorzien dat garandeert dat minstens 90% van deze recipiënten en dit cateringmateriaal wordt ingezameld voor hergebruik. Bij evenementen is dit de verantwoordelijkheid van de eventorganisator.
```

### flemish-vlarema-2012 p-c76c5fb466405c4563607efc (cited by lk-16b4eac0-d906-4943-bedf-1ff5b7e1555d)

```text
Onverminderd de bepaling in art. 5.3.13.1, is het vanaf 1 januari 2022 verboden voor afvalstoffenproducenten om niet-transparante afvalzakken te gebruiken bij het aanbieden van bedrijfsrestafval in containers. Tot 1 januari 2023 geldt dit verbod enkel voor afvalzakken met een inhoud groter dan 60 liter, daarna voor alle afvalzakken.
Het eerste lid geldt niet voor afvalzakken die gebruikt worden op schepen en niet voor afvalzakken die gebruikt worden voor risicohoudend of niet-risicohoudend medisch afval.
```

### flemish-vlarema-2012 p-23a68b3057812380804efa82 (context by lk-16b4eac0-d906-4943-bedf-1ff5b7e1555d)

```text
De minister kan op gemotiveerd verzoek een afwijking verlenen van de bepalingen, vermeld in artikelen 5.2.3.3 tot en met 5.2.3.6, met uitzondering van de bepalingen die betrekking hebben op de ADR-reglementering.
De aanvraag tot afwijking wordt door de producent van de verpakking of in zijn naam met een beveiligde zending verzonden aan de OVAM en de afdeling bevoegd voor het toezicht op de volksgezondheid van het Departement Zorg, vermeld in artikel 2, eerste lid, van het besluit van de Vlaamse Regering van 12 mei 2023 over het Departement Zorg.
Als de aanvraag onvolledig is, wordt de aanvrager daarvan uiterlijk dertig kalenderdagen na de ontvangst van de aanvraag schriftelijk op de hoogte gebracht.
Binnen een termijn van dertig kalenderdagen na ontvangst van de volledig verklaarde aanvraag brengen de OVAM en de afdeling bevoegd voor het toezicht op de volksgezondheid van het Departement Zorg, vermeld in artikel 2, eerste lid, van het besluit van de Vlaamse Regering van 12 mei 2023 over het Departement Zorg een advies uit bij de minister.
De minister doet binnen een termijn van dertig kalenderdagen na de ontvangst van de adviezen van de OVAM en de afdeling bevoegd voor het toezicht op de volksgezondheid van het Departement Zorg, vermeld in artikel 2, eerste lid, van het besluit van de Vlaamse Regering van 12 mei 2023 over het Departement Zorg een uitspraak over de afwijkingsaanvraag.
```

### flemish-vlarema-2012 p-7799977af4d3478367b9d812 (context by lk-16b4eac0-d906-4943-bedf-1ff5b7e1555d)

```text
De afvalstoffenproducent, de inzamelaar, afvalstoffenhandelaar of -makelaar, of de kennisgever, vermeld in verordening (EU) 2024/1157, die afgedankte matrassen inzamelt, verwerkt of met het oog op verwerking aanbiedt aan een derde, behaalt de doelstellingen inzake hergebruik, recyclage en nuttige toepassing, vermeld in artikel 3.4.8.2. Op verzoek van de OVAM verstrekt hij daarover informatie.
```

### flemish-vlarema-2012 p-681496ae9ae30fe1205de632 (cited by lk-16b4eac0-d906-4943-bedf-1ff5b7e1555d)

```text
§ 1. Het gebruik van kunststoffen afvalzakken die niet worden geproduceerd op basis van gerecycleerde kunststoffen, is verboden vanaf 1 januari 2021.
Het minimaal gehalte aan gerecycleerde kunststoffen in afvalzakken is vastgelegd op:
1° 80% vanaf 1 januari 2021, waarvan minstens de helft bestaat uit gerecycleerde postconsumer kunststoffen;
2° 90% vanaf 1 januari 2025, waarvan minstens de helft bestaat uit gerecycleerde postconsumer kunststoffen.
Het verbod is niet van toepassing op de treklinten van de afvalzak die dienen om de afvalzak te sluiten.
Bij het inzetten van gerecycleerde kunststoffen dient het gedeclareerde gehalte gerecycleerde kunststoffen bewezen te worden door een gecertificeerd management systeem (zoals QA-CER of gelijkwaardig) dat uitgereikt wordt door een geaccrediteerde instelling, die oorsprong en gehalte gerecycleerde kunststoffen in de zakken garandeert.
```

### flemish-vlarema-2012 p-890d9fb6575361f3ce9f161e (cited by lk-16b4eac0-d906-4943-bedf-1ff5b7e1555d)

```text
§ 2. Op het verbod vermeld in § 1 gelden volgende uitzonderingen:
1° biodegradeerbare afvalzakken bestemd voor groen- of gft-afval;
2° afvalzakken bestemd voor risicohoudend medisch afval, zoals bedoeld in artikel 5.2.3.3;
3° afvalzakken bestemd voor asbesthoudende materialen;
4° afvalzakken bestemd voor bouwpuin.
De minister kan bijkomende uitzonderingen voorzien om rekening te houden met milieuoverwegingen of met vereisten inzake hygiëne of veiligheid. De minister kan de eigenschappen en de voorwaarden nader vaststellen waaraan de afvalzakken, waarvoor een uitzondering wordt voorzien, moeten voldoen.
```

### flemish-vlarema-2012 p-35dd1bd722d190f22f010f56 (cited by lk-16b4eac0-d906-4943-bedf-1ff5b7e1555d)

```text
§ 3. Het gebruik van kunststoffen afvalzakken zonder gerecycleerde kunststoffen wordt voor bestaande voorraden die aangekocht werden voor de ingangsdatum van het verbod, toegelaten tot maximaal 6 maanden na de ingang van het verbod.
```

### flemish-vlarema-2012 p-c9ed25bacebbdfb1a81e6d26 (context by lk-16b4eac0-d906-4943-bedf-1ff5b7e1555d)

```text
§1. Het gebruik van kunststoffen compostvaten en compostbakken, aanbesteed door de gemeentelijke, provinciale of Vlaamse overheid, die niet worden geproduceerd op basis van gerecycleerde kunststoffen, is verboden vanaf 1 januari 2024.
Het minimale gehalte aan gerecycleerde kunststoffen is vastgelegd op:
1° 80% vanaf 1 januari 2024, en van dit percentage moet minstens 75% bestaan uit postconsumerkunststoffen;
2° 90% vanaf 1 januari 2026, waarvan minstens 75% bestaand uit postconsumerkunststoffen.
Bij het inzetten van gerecycleerde kunststoffen moet het gedeclareerde gehalte aan gerecycleerde kunststoffen bewezen worden door een certificatie, zoals QA-CER of gelijkwaardig, dat uitgereikt wordt door een geaccrediteerde instelling die de oorsprong en het gehalte aan gerecycleerde kunststoffen in het compostvak of compostbak garandeert.
```

### flemish-vlarema-2012 p-73413d8898837e054602045c (context by lk-2079112d-23e1-48c7-b360-78926c79860f)

```text
§ 1. Rekening houdend met de geldende voorwaarden voor het gebruik van bouwstoffen moeten de volgende criteria voor de samenstelling minimaal zijn vervuld om de beoogde grondstoffen te beschouwen als grondstoffen die bestemd zijn voor gebruik als bouwstof :
1° de maximale totaalconcentraties aan organische verbindingen, vermeld in bijlage VI van het besluit van de Vlaamse Regering van 14 december 2007 houdende vaststelling van het Vlaams reglement betreffende de bodemsanering en de bodembescherming, worden niet overschreden;
2° de maximale totaalconcentraties aan metalen, vermeld in bijlage VI van het VLAREBO-besluit van 14 december 2007, zijn dwingende waarden voor het onvermengd gebruik als niet-vormgegeven bouwstof en voor het vermengd gebruik in niet-vormgegeven bouwstof met druksterkte van minder dan 6,0 N/mm2;
3° de maximale uitloogbaarheidswaarden van de metalen arseen, cadmium, chroom, koper, kwik, lood, nikkel en zink, vermeld in bijlage 2.3.2.B, worden niet overschreden bij het beoogde gebruik in of als bouwstof. De uitloogbaarheidswaarden van barium, bromide, chloride, fluoride en sulfaat, vermeld in bijlage 2.3.2.B, zijn richtwaarden.
In de as van afvalverbranding en de slakken van metallurgie worden bij het beoogde gebruik in of als bouwstof de maximale uitloogbaarheidswaarden van de metalen antimoon, molybdeen, vanadium, kobalt, seleen en tin, vermeld in bijlage 2.3.2.B, niet overschreden;
4° ...;
5° het berekende totaalgehalte aan asbestvezels bedraagt maximaal 100 mg/kg droge stof;
6° de maximale gehalten aan fysische verontreinigingen zijn voor vlottende verontreinigingen 5,0 cm®/kg droge stof, voor niet-vlottende verontreinigingen 1,0% (massa/massa) en voor glas 2,0% (massa/massa);
7° de gerecycleerde granulaten en fysico-chemisch behandelde gerecycleerde granulaten zijn vrijgesteld van de dwingende waarde voor de totaalconcentratie aan metalen. Als voor elk zwaar metaal de totaalconcentratie lager is dan de waarde voor vrij gebruik van uitgegraven bodem, vermeld in bijlage V van het VLAREBO, zijn gerecycleerde granulaten en fysico-chemisch behandelde granulaten vrijgesteld van de bepaling van de uitloging van zware metalen.
§1/1. De producent van de beoogde grondstof die de dwingende waarde voor totaalconcentratie aan zware metalen of de dwingende waarde voor uitloogbaarheid aan zware metalen overschrijdt, laat onderzoek uitvoeren naar de reinigbaarheid inclusief een tweede mening door een onafhankelijke kennisinstelling. Reinigbaar betekent dat voldaan wordt aan de dwingende waarden voor totaalconcentratie en voor uitloogbaarheid van zware metalen, vermeld in paragraaf 1, en de massa van het gereinigde materiaal minstens 60% bedraagt van de massa van het inputmateriaal. De tweede mening van de onafhankelijke kennisinstelling omvat de beoordeling van het onderzoek en het eigen advies. Het onderzoek naar reinigbaarheid en de tweede mening van de onafhankelijke kennisinstelling worden toegevoegd in de aanvraag voor grondstofverklaring.
Als de beoogde grondstof reinigbaar is, moet ze eerst gereinigd worden om het statuut grondstof te verkrijgen. De niet-gereinigde beoogde grondstof komt niet in aanmerking voor de verwerking tot een vormgegeven bouwstof. Het contract tussen de producent en de reinigingsfirma wordt toegevoegd in de aanvraag voor de grondstofverklaring.
Als de beoogde grondstof niet reinigbaar is, kan ze verwerkt worden volgens een specifieke receptuur tot een niet-vormgegeven bouwstof met druksterkte van minstens 6,0 N/mm2 of tot een vormgegeven bouwstof. De receptuur wordt bij de aanvraag van de grondstofverklaring gevoegd. Bij het beoogde gebruik wordt voldaan aan de uitloogbaarheidswaarden, vermeld in paragraaf 1, 3°.
Het uitvoeren van een onderzoek naar reinigbaarheid is niet nodig voor slakken van de metallurgie, gerecycleerde granulaten en fysico-chemisch behandelde gerecycleerde granulaten.
De minister kan de minimale onderdelen van het onderzoek naar reinigbaarheid bepalen.
```

### flemish-vlarema-2012 p-b3e93b9f9c477fbc54db8730 (cited by lk-2079112d-23e1-48c7-b360-78926c79860f)

```text
§ 2. In afwijking van paragraaf 1 hoeven de materialen, vermeld in bijlage 2.2, afdeling 2, meer bepaald asfaltgranulaat, gerecycleerde bitumineuze granulaten en zeefzand van asfalt, niet te voldoen aan de totaalconcentratie voor de parameter minerale olie en gelden voor de polycyclische aromatische koolwaterstoffen de totaalconcentraties, vermeld in bijlage 2.3.2.A.
Om vast te stellen of voldaan wordt aan voormelde totaalconcentraties, wordt de pak-spraytest gebruikt. Als de pak-spraytest een gele verkleuring vertoont, wordt geacht dat er niet voldaan is aan de voormelde normen. Bij een onduidelijke verkleuring kan een bevestigingsproef met infraroodspectroscopie worden uitgevoerd. Als de infraroodspectroscopie duidelijke pieken vertoont, wordt geacht dat er niet voldaan is aan voormelde normen. Er mag kwalitatief getest worden met infraroodspectroscopie zonder voorafgaande pak-spraytest. Bij twijfel bepaalt een tegenproef met een chemische analyse op pak via GC-MS of de normen in bijlage 2.3.2.A niet zijn overschreden. Het eenheidsreglement voor gerecycleerde granulaten vermeldt de proefmethode en de conformiteitscontrole van de pak-spraytest..
```

### flemish-vlarema-2012 p-528e52c232ea0807b93a792e (context by lk-2079112d-23e1-48c7-b360-78926c79860f)

```text
§ 3. ...
```

### flemish-vlarema-2012 p-486e795730aa885584962b75 (context by lk-2079112d-23e1-48c7-b360-78926c79860f)

```text
§1. De begrippen en definities, vermeld in het decreet van 23 december 2011 betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen, zijn van toepassing op dit besluit.
```

### flemish-vlarema-2012 p-1779a164b4b47395d7c3a512 (cited by lk-2079112d-23e1-48c7-b360-78926c79860f)

```text
§2. In dit besluit wordt verstaan onder :
1° afgedankte EEA : EEA die afvalstoffen vormen in de zin van artikel 3, 1°, van het Materialendecreet, daaronder begrepen alle onderdelen, subeenheden en verbruiksmaterialen die deel uitmaken van het product op het moment dat het wordt afgedankt;
1°/1 afvalolie : alle soorten minerale, synthetische, plantaardige of dierlijke smeerolie of industriële olie die ongeschikt is geworden voor het gebruik waarvoor ze oorspronkelijk bestemd was, zoals gebruikte olie van verbrandingsmotoren en versnellingsbakken, alsook smeerolie, olie voor turbines en hydraulische oliën;
2° ...;
3° asfaltgranulaat : granulaat dat afkomstig is van de opbraak of het frezen van asfaltverhardingen;
4° baggerspecie : baggerspecie als vermeld in artikel 2, 35°, van het Bodemdecreet;
5° band : elke volle of luchtrubberband, met inbegrip van bandages, met uitzondering van fietsbanden;
6° batterij: elk toestel dat door rechtstreekse omzetting van chemische energie verkregen elektrische energie levert, met interne of externe opslag, en dat bestaat uit een of meer niet-oplaadbare of oplaadbare batterijcellen, -modules of -pakken. Het omvat ook een batterij die is voorbereid voor hergebruik, voorbereid voor herbestemming, herbestemd of geherfabriceerd als vermeld in artikel 3, lid 1, 1), van verordening (EU) 2023/1542. Een batterij als vermeld in artikel 1, lid 5, a) en b), van de voormelde verordening, valt niet onder deze definitie;
6° /1 bedrijfsrestafval: de fractie van bedrijfsafvalstoffen die niet selectief wordt aangeboden of ingezameld;
7° behandeld zuiveringsslib : zuiveringsslib dat overeenkomstig bijlage 2.3.1.D biologisch, chemisch of thermisch behandeld is door langdurige opslag of volgens een ander geschikt procedé, om de vergistbaarheid ervan en de hygiënische bezwaren tegen het gebruik ervan aanzienlijk te verminderen;
7° /1 beheerder van een onlinemarktplaats: iedere natuurlijke persoon of rechtspersoon die, al dan niet ten bezwarende titel, een onlinemarktplaats organiseert of beheert;
8° beoefenaar van een geneeskundig beroep : iedereen, bijvoorbeeld een arts, tandarts, dierenarts of verpleegkundige, die als werknemer of zelfstandige geneeskundige of diergeneeskundige behandelingen verstrekt;
9° betongranulaat : granulaat dat afkomstig is van het breken van beton;
9° /1 beveiligde zending: een van de hiernavolgende betekeningswijzen:
a) een aangetekend schrijven;
b) een afgifte tegen ontvangstbewijs;
c) elke andere door de Vlaamse Regering toegelaten betekeningswijze waarbij de datum van kennisgeving met zekerheid kan worden vastgesteld;
10° bodem : de bodem, zoals gedefinieerd in artikel 2, 1°, van het Bodemdecreet;
11° Bodemdecreet : het decreet van 27 oktober 2006 betreffende de bodemsanering en de bodembescherming;
11° /1 bouw- en sloopafval: afvalstoffen die geproduceerd worden door bouwwerkzaamheden en afkomstig zijn van de aangewende bouwmaterialen, exclusief hun verpakkingen, of afvalstoffen die geproduceerd worden door sloop-, renovatie- en ontmantelingswerkzaamheden nadat alle losse elementen verwijderd zijn die geen deel uitmaken van de constructie;
```

### flemish-vlarema-2012 p-873fb0821dd13c858368ac09 (context by lk-2079112d-23e1-48c7-b360-78926c79860f)

```text
12° bouwstof: materiaal dat, naargelang de toepassing en voor zover beschikbaar, voldoet aan bouwtechnische geharmoniseerde Europese normen of standaarden, standaardbestekken, voorschriften van de Vlaamse overheid, gestandaardiseerde bouwtechnische specificaties of andere bouwtechnische voorschriften;
13° brandstofresten: afval van reguliere brandstoffen die zijn bestemd voor het aandrijven van motoren, al dan niet vermengd met afvalolie;
14° brekerzeefzand : zand dat afkomstig is van het zeven, voorafgaand aan het breken van puin met uitzondering van asfaltpuin en freesasfalt;
15° calorische waarde : stookwaarde bij constante druk of onderste verbrandingswaarde nat;
15/1° categorie 3-materiaal: categorie 3-materiaal als vermeld in artikel 10 van de verordening (EG) 1069/2009 van het Europees Parlement en de Raad van 21 oktober 2009 tot vaststelling van gezondheidsvoorschriften inzake niet voor menselijke consumptie bestemde dierlijke bijproducten en afgeleide producten en tot intrekking van verordening (EG) nr. 1774/2002;
15°/2 CMA: compendium voor de monsterneming en analyse in het kader van het Materialendecreet en het Bodemdecreet als vermeld in het VLAREL
16° compost : het stabiele, gehygiëniseerde en humusrijke eindproduct van de compostering van selectief ingezameld organisch-biologisch afval en ander biologisch materiaal;
17° compostering : gecontroleerd proces waarbij in aanwezigheid van zuurstof, door natuurlijke opwarming als gevolg van microbiële afbraakprocessen, organisch-biologisch afval en organisch-biologisch materiaal onder gecontroleerde omstandigheden worden omgezet in een gehygiëniseerd, gestabiliseerd en gehomogeniseerd product dat als bodemverbeterend middel kan worden gebruikt. Het composteerproces kan voorafgegaan worden door een anaerobe vergistingsstap;
18° recyclagepark : een met toepassing van titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid vergunde inrichting waar particulieren en eventueel ook bedrijven onder toezicht op vastgestelde dagen en uren bepaalde gesorteerde huishoudelijke afvalstoffen en eventueel met huishoudelijke afvalstoffen vergelijkbare bedrijfsafvalstoffen kunnen deponeren;
19° dierlijke en plantaardige vetten en oliën : alle eetbare dierlijke of plantaardige oliën en vetten, en een mengsel ervan, die geschikt zijn om aangewend te worden bij het frituren van voedingsmiddelen, als vermeld in het koninklijk besluit van 22 januari 1988 betreffende het gebruik van eetbare oliën en voedingsvetten bij het frituren van voedingsmiddelen, door huishoudens of professionele gebruikers;
20° digestaat : het eindproduct van de anaerobe vergisting van selectief ingezameld organisch-biologisch afval, eventueel samen met mest of energiegewassen, met inbegrip van de nabehandeling;
21° drukwerk : dagbladen, weekbladen, maandbladen, tijdschriften, periodieken, gratis regionale pers, gratis publicaties, telefoongidsen en reclamedrukwerk die verdeeld worden in het Vlaamse Gewest;
22° eindverkoper : iedere natuurlijke persoon of rechtspersoon die in het Vlaamse Gewest producten te koop aanbiedt aan de consument;
23° elektrische en elektronische apparatuur, afgekort EEA: apparaten die om naar behoren te werken, afhankelijk zijn van elektrische stromen of elektromagnetische velden en apparaten voor het opwekken, overbrengen en meten van die stromen en velden, die bedoeld zijn voor gebruik met een spanning van maximaal 1000 volt bij wisselstroom en 1500 volt bij gelijkstroom en die onderworpen zijn aan de aanvaardingsplicht, vermeld in artikel 3.4.4.1;
23° /1 elektronische melding: elke melding die voldoet aan de voorwaarden, vermeld in artikel 2281 van het Burgerlijk Wetboek, via de elektronische webloketten op de website van de OVAM;
24° EURAL-code : een code uit de lijst van afvalstoffen, vermeld in bijlage 2.1;
25° financieringsovereenkomst: een lenings-, lease-, huur- of afbetalingsovereenkomst of een regeling met betrekking tot enig product, ongeacht of volgens die overeenkomst of regeling, dan wel volgens een aanvullende overeenkomst of regeling, eigendomsoverdracht van het product zal of kan plaatsvinden;
25° /1 folies: folies die worden gebruikt als secundaire verpakking of tertiaire verpakking;
25°/2 gehalte gerecycleerde kunststoffen, uitgedrukt in procent: het gehalte aan gerecycleerde kunststoffen in een materiaal of product wordt bepaald als de verhouding van de massa gerecycleerde kunststoffen tot de totale massa kunststoffen in het materiaal of product, vermenigvuldigd met 100;
25°/3 gemengd bouw- en sloopafval: de fractie van het bouw- en sloopafval die niet gescheiden wordt aangeboden of ingezameld;
```

### flemish-vlarema-2012 p-63d32bc8301177d22b5707f8 (context by lk-273488b2-e463-4484-85b6-daf04dc5887d)

```text
§2. Voor sloop-, ontmantelings- of renovatiewerken onder het toepassingsgebied van artikel 4.3.3, §1 en bij nieuwbouwwerken bij gebouwen waarvoor een omgevingsvergunning vereist is en waarvan het totale bouwvolume groter is dan 1000 m³ voor alle niet-residentiële gebouwen waarop de vergunning betrekking heeft, of groter dan 5000 m³ voor alle in hoofdzaak residentiële gebouwen, met uitzondering van eengezinswoningen, waarop de vergunning betrekking heeft stelt de opdrachtnemer van de bouw-, sloop-, ontmantelings- of renovatiewerken een afvalbeheer- en sloopplan op. Dit afvalbeheerplan moet beschikbaar zijn voor de start van de bouw-, sloop-, ontmantelings- of renovatiewerken.
Dit afvalbeheer- en sloopplan bevat minstens bepalingen omtrent:
1° de voorafgaande afvoer van de afvalfracties die geen bouw- en sloopafval zijn;
2° de fracties die gescheiden moeten worden ingezameld, conform artikel 4.3.2, en bestemd zijn voor hergebruik en materiaalrecyclage;
3° voor sloopwerken onder het toepassingsgebied van artikel 4.3.3, §1 houdt het afvalbeheer- en sloopplan rekening met het conform verklaard sloopopvolgingsplan en geeft het bijkomend minstens:
a) een beschrijving van de randvoorwaarden bij slopen en ontmantelen waaronder technische uitvoeringsbeperkingen en hinder- en veiligheidsaspecten. Dit gebeurt door een gemotiveerde verklaring van de veiligheidscoördinator dat de respectievelijke fracties niet gescheiden kunnen vrijkomen en kunnen ingezameld worden omwille van veiligheid, stabiliteit of gevaar voor werknemers;
b) een beschrijving van de gebruikte sloopmethode en -technieken en daaruit volgend de bepaling van de mogelijke implicaties op de kwaliteit van de ingezamelde fracties;
4° de organisatie van de gescheiden inzameling op de werf van de verschillende afvalfracties;
5° een overzicht van de verschillende inzamelrecipiënten voor afvalstoffen met aanduiding van welke stoffen dit wel en niet zal bevatten in functie van de afvoer naar daartoe vergunde inrichtingen;
6° de organisatie van de afvoer van de afvalstoffen in functie van het vrijkomen van de verschillende fracties tijdens de bouw-, sloop-, ontmantelings- of renovatiewerken.
Het afvalbeheerplan moet op eerste verzoek ter beschikking gesteld worden van de toezichthouder, de sloopbeheerorganisatie, de deskundige die het controlebezoek uitvoert in kader van de sloopopvolging en de OVAM.
De minister kan de bepalingen omtrent het afvalbeheer- en sloopplan, vermeld in het eerste lid, verder uitwerken. De OVAM kan een template van een afvalbeheer- en sloopplan ter beschikking stellen op zijn website.
```

### flemish-vlarema-2012 p-34cd0b34f2846e73073c99e2 (cited by lk-273488b2-e463-4484-85b6-daf04dc5887d)

```text
§1. In dit artikel wordt verstaan onder sloopmateriaal: materiaal dat afkomstig is van sloop-, ontmantelings- of renovatiewerken.
Voor de puinfractie van sloopmateriaal afkomstig van de activiteiten, vermeld in artikel 4.3.3, paragraaf 1, die gescheiden ingezameld is in uitvoering van een conform verklaard sloopopvolgingsplan en afgevoerd wordt naar een inrichting voor de productie van gerecycleerde granulaten onder het eenheidsreglement, wordt voorafgaandelijk aan de afvoer, een verwerkingstoelating afgegeven door een erkende sloopbeheerorganisatie, tenzij anders is bepaald in de conformverklaring van het sloopopvolgingsplan. Deze verwerkingstoelating attesteert de selectieve inzameling van de puinfractie van het sloopmateriaal..
Voor alle ander sloopmateriaal, dat selectief is ingezameld in uitvoering van een goedgekeurd sloopopvolgingsplan, kan een erkende sloopbeheerorganisatie eveneens een verwerkingstoelating afleveren voorafgaandelijk aan de afvoer. Deze verwerkingstoelating attesteert de selectieve inzameling van het sloopmateriaal
```

### flemish-vlarema-2012 p-d20245a7032a40666e3a4b65 (context by lk-273488b2-e463-4484-85b6-daf04dc5887d)

```text
§2. Voor alle sloop-, renovatie- of ontmantelingswerken, vermeld in artikel 4.3.3, paragraaf 1, moet een sloopattest afgegeven worden door een erkende sloopbeheerorganisatie, tenzij het anders bepaald is in de conformverklaring van het sloopopvolgingsplan..
```

### flemish-vlarema-2012 p-5d36d7d7d0e10300824aebc2 (cited by lk-273488b2-e463-4484-85b6-daf04dc5887d)

```text
§3. Het sloopattest attesteert de gescheiden inzameling van het sloopmateriaal en de traceerbaarheid van de herkomst tot aan de gecontroleerde verwerking van de sloopmaterialen. Het sloopattest wordt pas afgeleverd nadat het traceerbaarheidssysteem van een erkende sloopbeheerorganisatie correct is doorlopen.
De voorwaarden waaraan een traceerbaarheidssysteem moet voldoen, worden opgenomen in een standaardprocedure die wordt vastgesteld door de minister, op voorstel van OVAM.
De standaardprocedure bepaalt:
1° ...;
2° de voorwaarden tot het behalen van een conformiteitsverklaring voor het sloopopvolgingsplan door een erkende sloopbeheerorganisatie binnen dertig werkdagen na de ontvangst van het sloopopvolgingsplan. Die conformiteitsverklaring kan een advies bevatten over de hergebruiks- en verwerkingsmogelijkheden van de sloopmaterialen;
2°/1 de voorwaarden waaronder de sloopbeheerorganisatie het sloopopvolgingsplan onvolledig kan verklaren en aanvullingen kan vragen. In dat geval wordt de termijn van dertig werkdagen geschorst vanaf de verzending van het verzoek om aanvullingen en begint de termijn van dertig werkdagen opnieuw te lopen vanaf de ontvangst van de verduidelijkingen;
3° de voorwaarden waaronder een controleverslag door een deskundige vereist is. Het controleverslag moet worden goedgekeurd door een erkende sloopbeheersorganisatie;
4° de voorwaarden tot het aanvragen en het verkrijgen van een verwerkingstoelating door een erkende sloopbeheersorganisatie binnen vijf werkdagen na de ontvangst van de aanvraag voor de afvoer en verwerking van sloopmateriaal door de uitvoerder van de bouw-, infrastructuur-, sloop-, ontmantelings- en renovatiewerken, voorafgaand aan de afvoer en verwerking van het sloopmateriaal bij de bestemmeling;
5° een controlesysteem dat het mogelijk maakt het transport van herkomst tot aan de gecontroleerde verwerking te traceren. Dit controlesysteem bevat minstens de verplichte vermelding van de aanwezigheid van een verwerkingstoelating in de identificatieformulieren bij het transport van sloopmateriaal en in het acceptatieregister;
6° het opsturen van een ontvangstbevestiging van de geleverde hoeveelheid sloopmateriaal door de bestemmeling van het materiaal naar de erkende sloopbeheersorganisatie;
7° de voorwaarden voor de aflevering en de inhoud van een sloopattest door de erkende sloopbeheerorganisatie binnen een termijn van dertig werkdagen na de ontvangst van de aanvraag;
8° de voorwaarden waaronder de sloopbeheerorganisatie de aanvraag van het sloopattest onvolledig kan verklaren en aanvullingen kan vragen. In dat geval wordt de termijn van dertig werkdagen geschorst vanaf de verzending van het verzoek om aanvullingen en begint de termijn opnieuw te lopen vanaf de ontvangst van de verduidelijkingen.
De minister kan nadere regels vaststellen voor de procedure tot aanvraag van een sloopattest.
```

### flemish-vlarema-2012 p-65935d2c3645ac4327a4c323 (context by lk-273488b2-e463-4484-85b6-daf04dc5887d)

```text
§ 1. Om als sloopbeheerorganisatie erkend te worden en erkend te blijven, moet de organisatie aan de volgende voorwaarden voldoen:
1° opgericht zijn als een vereniging zonder winstoogmerk conform de bepalingen van het Wetboek van vennootschappen en verenigingen van 23 maart 2019, en als leden alleen organisaties hebben zonder winstgevend doel;
2° voldoende representatief zijn voor de verschillende sectoren die betrokken zijn bij de uitvoering van bouw- en sloopwerken. Een sloopbeheerorganisatie is representatief als in de raad van bestuur twee of meer beroepsorganisaties zitten die voldoende representatief zijn voor de sectoren die actief zijn in de uitvoering van bouw- en sloopwerken;
3° de leden van de raad van bestuur kunnen aantonen dat ze voldoende onafhankelijk zijn van individuele bedrijven;
4° als statutair doel `het afleveren van sloopattesten, het leveren van studiewerk over selectieve sloop, het slopen en verwerken van afvalstoffen afkomstig van bouw- en sloopwerken en het verstrekken van informatie en advies over bouw- en sloopmaterialen' hebben;
5° een of meer natuurlijke personen in dienst hebben die samen een grondige kennis hebben van milieu en traceerbaarheidssystemen;
6° voldoen aan een intern systeem dat de organisatie in staat stelt de taken die opgelegd zijn krachtens dit besluit, correct en kwaliteitsvol uit te voeren, met inbegrip van de uitvoering van steekproefsgewijze werfcontroles en het bijhouden van de volgende registers, die ter inzage van de toezichthoudende overheid op de exploitatiezetel liggen:
a) een klachtenregister;
b) een register van de sloopopvolgingsplannen, met inbegrip van de opmerkingen van de slooporganisatie op die verslagen. De sloopopvolgingsplannen inclusief de opmerkingen van de slooporganisatie worden gedurende een termijn van vijf jaar bewaard;
c) een register van conformverklaringen van selectieve sloop. Die conformverklaringen worden gedurende een termijn van vijf jaar bewaard;
d) een register van de sloopattesten. De sloopattesten worden gedurende een termijn van vijf jaar bewaard;
7° beschikken over een traceerbaarheidssysteem dat minstens voldoet aan de voorwaarden, vermeld in artikel 4.3.5, § 3;
88° beschikken over een verzekering die haar beroepsaansprakelijkheid dekt;
9° voor de bestuurders en de personen die de rechtspersoon kunnen verbinden: beschikken over burgerlijke en politieke rechten en de laatste vijf jaar geen strafrechtelijke veroordeling opgelopen hebben voor overtredingen van de milieuwetgeving in een lidstaat van de Europese Unie;
10° op verzoek van de OVAM de gegevens verstrekken over specifieke transporten;
11° op verzoek van de OVAM de gegevens verstrekken over de aard, de herkomst, de kwaliteit en de kwantiteit van de materiaalstromen, zoals opgenomen in het sloopattest.
In de gevallen, vermeld in het eerste lid, 10° en 11°, worden alle documenten in een leesbare en verstaanbare vorm aan de OVAM bezorgd.
```

### flemish-vlarema-2012 p-9d235f647e279acbd9d61269 (context by lk-2ce894b0-b9be-4117-9ff5-4d2bf168573a)

```text
Het kwaliteitsborgingssysteem bevat naast maatregelen die de naleving van de algemene en specifieke voorwaarden uit deze onderafdeling garanderen, maatregelen die de naleving van andere voorwaarden voor specifieke afvalstoffen als vermeld in dit besluit, waarborgen.
Het kwaliteitsborgingssysteem is gebaseerd op het principe van risicoanalyse, integraal ketenbeheer, traceerbaarheid en zelfcontrole. De inzamelaar, afvalstoffenhandelaar of -makelaar moet zijn kwaliteitsborgingssysteem in al zijn vestigingen beschikbaar houden voor keuring en administratieve controle. Een kopie van het kwaliteitsborgingssysteem kan altijd opgevraagd worden voor administratieve controle. Het kwaliteitsborgingssysteem is van toepassing op alle exploitatiezetels van de inzamelaar, afvalstoffenhandelaar of -makelaar.
Het kwaliteitsborgingssysteem bevat minstens de volgende onderdelen :
1° een werkmethode die aangeeft op welke wijze getoetst wordt of de geaccepteerde afvalstoffen stroken met de eigen registratie als afvalstoffenhandelaar of -makelaar;
2° richtlijnen die aangeven hoe de aard, samenstelling en verpakking van de geaccepteerde afvalstoffen worden beoordeeld en bijgestuurd indien nodig;
3° een werkmethode die aangeeft op welke wijze verzekerd wordt dat de afvalstoffenproducenten de nodige inlichtingen krijgen over de afvalstoffen die zij verplicht gescheiden moeten aanbieden;
4° een werkmethode die weergeeft hoe een geschikte vervoerder gecontacteerd wordt naargelang de aard van de afvalstoffen en de wijze van aanbieding van de afvalstoffen;
5° een werkmethode die aangeeft op welke wijze de traceerbaarheid van de afvalstoffen van bij de afvalstoffenproducent over het vervoer tot bij de vergunde verwerker wordt verzekerd, met daarin onder meer richtlijnen voor het invullen van een identificatieformulier, de vermelding van het systeem dat de digitale identificatieformulieren aflevert en verspreidt een beschrijving van de manier waarop de administratieve medewerkers worden opgeleid en waarop ingeschakelde vervoerders worden geïnstrueerd om de digitale formulieren correct in te vullen;
6° een werkmethode die aangeeft op welke manier het afvalstoffenregister wordt bijgehouden, welke data dat register bevat en waar dat register ter inzage ligt;
7° een werkmethode die aangeeft op welke wijze wordt nagegaan dat de gekozen bestemmeling vergund of erkend is voor de aanvaarding van de aangeboden afvalstoffen;
8° een werkmethode die wettelijke bepalingen over de bestemmingsmogelijkheden en de verwerkingshiërarchie van de afvalstoffen omzet in richtlijnen voor de verantwoordelijke werknemers;
9° voor elk onderdeel van het kwaliteitsborgingssysteem een oplijsting van de verantwoordelijken.
```

### flemish-vlarema-2012 p-7ba4fac81b153dd72a1dfaca (cited by lk-2ce894b0-b9be-4117-9ff5-4d2bf168573a)

```text
§ 1. De vervoerder van afvalstoffen moet beschikken over een registratie voor het vervoer van afvalstoffen, tenzij het een doorvoertransport van afvalstoffen door het Vlaamse Gewest betreft.
De vervoerder van afvalstoffen die wordt beschouwd als geregistreerd vervoerder overeenkomstig artikel 6.1.4.1. moet dit op vraag van de bevoegde autoriteit aantonen.
De OVAM stelt een register van de in het Vlaamse Gewest geregistreerde vervoerders van afvalstoffen ter beschikking via haar website.
```

### flemish-vlarema-2012 p-be01e6a2ede72a0d4baa74ad (cited by lk-2ce894b0-b9be-4117-9ff5-4d2bf168573a)

```text
§ 2. Gemeenten en verenigingen van gemeenten die huishoudelijke afvalstoffen en met huishoudelijke afvalstoffen vergelijkbare bedrijfsafvalstoffen inzamelen, zijn van rechtswege geregistreerd als vervoerder van afvalstoffen.
De actoren, vermeld in artikel 6.1.1.2, §1, eerste lid, 5°, 6° en 7°, zijn uitgesloten van de registratieplicht als vervoerder van afvalstoffen.
```

### flemish-vlarema-2012 p-1685ef233b4e3e608b882ca5 (context by lk-2ce894b0-b9be-4117-9ff5-4d2bf168573a)

```text
Toezichthouders en andere bevoegde inspectiediensten dienen op eenvoudig verzoek online toegang te verkrijgen tot de gegevens van de digitale identificatieformulieren van gecontroleerde transporten.
De gegevens van het digitale identificatieformulier van een gecontroleerd transport moeten door alle toezichthouders en andere bevoegde inspectiediensten onmiddellijk en eenvoudig te consulteren zijn. Het digitale identificatieformulier dient, ook tijdens de controle, voldoende leesbaar te zijn voor controledoeleinden.
Het systeem laat toe dat bij een controle van een transport de gegevens van het identificatieformulier op een scherm getoond kunnen worden aan de toezichthouders en andere bevoegde inspectiediensten en eveneens gevisualiseerd kunnen worden in een documentformaat bijvoorbeeld pdf. Als er een model van formulier in de wetgeving is vastgesteld neemt de visualisatie in documentformaat deze structuur aan.
Alle gegevens van het identificatieformulier en de bijhorende logbestanden met de wijzigingen vanaf de start van het vervoer moeten bij een controle van een transport volledig gevisualiseerd kunnen worden in een documentformaat, ongeacht in welk stadium van het transport de controle plaats vindt. De gegevens in de logbestanden moeten gelijktijdig met de gegevens van het bijhorende identificatieformulier in één bestand gepresenteerd en gevisualiseerd kunnen worden.
De gegevens van alle digitale identificatieformulieren en de bijbehorende logbestanden van transporten die al gestart zijn moeten voor de OVAM, de toezichthouders en andere bevoegde inspectiediensten, toegankelijk zijn met het oog op een effectief en efficiënt toezicht op de maatregelen van dit besluit en voor de tracering van afvalstoffen. De OVAM, de toezichthouders en de andere inspectiediensten moeten daarbij wel rekening houden met het vertrouwelijke karakter van de gegevens op de identificatieformulieren.
De gegevens over afgeronde transporten moeten op verzoek van de OVAM uitgewisseld worden met het materialeninformatiesysteem van de OVAM met het oog op tracering van afvaltransporten en de doelgerichte ontsluiting van informatie om de effectiviteit van de handhaving te verbeteren.
```

### flemish-vlarema-2012 p-aeeb06b1a4b0111849e023c3 (context by lk-2ce894b0-b9be-4117-9ff5-4d2bf168573a)

```text
Gesmolten dierlijke vetten afgeleid van categorie 1-, 2- en 3-materiaal mogen verstookt worden als aan al de volgende criteria voldaan wordt:
1° de dierlijke vetten ontstaan in een conform verordening (EG) nr. 1069/2009 van het Europees Parlement en de Raad van 21 oktober 2009 tot vaststelling van gezondheidsvoorschriften inzake niet voor menselijke consumptie bestemde dierlijke bijproducten en afgeleide producten en tot intrekking van Verordening (EG) nr. 1774/2002 erkende verwerkingsinstallatie;
2° de verbrandingsinstallatie waarin de dierlijke vetten als brandstof verstookt of verbrand worden, is vergund en erkend voor het verstoken of het verbranden van dierlijke vetten;
3° voor de gesmolten dierlijke vetten afgeleid van categorie 3-materiaal werd conform artikel 4.5.3 van dit besluit een afwijking op het verbrandingsverbod verkregen.
In dit artikel wordt verstaan onder:
1° categorie 1-materiaal: categorie 1-materiaal als vermeld in artikel 8 van de verordening (EG) 1069/2009 van het Europees Parlement en de Raad van 21 oktober 2009 tot vaststelling van gezondheidsvoorschriften inzake niet voor menselijke consumptie bestemde dierlijke bijproducten en afgeleide producten en tot intrekking van Verordening (EG) nr. 1774/2002;
2° categorie 2-materiaal: categorie 2-materiaal als vermeld in artikel 9 van de verordening (EG) 1069/2009 van het Europees Parlement en de Raad van 21 oktober 2009 tot vaststelling van gezondheidsvoorschriften inzake niet voor menselijke consumptie bestemde dierlijke bijproducten en afgeleide producten en tot intrekking van Verordening (EG) nr. 1774/2002.
```

### flemish-vlarema-2012 p-cc71289d54a6887fa5d70a19 (cited by lk-2ce894b0-b9be-4117-9ff5-4d2bf168573a)

```text
De aanvraag tot een registratie als vervoerder van afvalstoffen moet de volgende gegevens bevatten :
1° administratieve gegevens : naam, straat en nummer, postnummer en gemeente, land, telefoonnummer, faxnummer, contactpersoon, e-mailadres, voor Belgische ondernemingen het ondernemingsnummer en voor buitenlandse ondernemingen het btw-nummer;
2° verklaring: de aanvrager verklaart dat hij in opdracht zal vervoeren, dat de door hem verstrekte inlichtingen volledig en correct zijn, en dat hij kennisneemt van de vervoersvoorwaarden.
```

### flemish-vlarema-2012 p-867f74acdd7bc689d2ffdc24 (cited by lk-2ce894b0-b9be-4117-9ff5-4d2bf168573a)

```text
De vervoerder van afvalstoffen registreert zich elektronisch bij de OVAM. Daarvoor maakt hij gebruik van het webloket registraties van de OVAM, dat ter beschikking wordt gesteld via de website van de OVAM.
De OVAM brengt de vervoerder van afvalstoffen op de hoogte van de correcte registratie via een melding in het webloket registraties van de OVAM. Zolang de aanvrager geen elektronische melding ontvangt, moet de aanvraag beschouwd worden als niet ingediend.
De registratie geldt voor een periode van tien jaar.
```

### flemish-vlarema-2012 p-5e18ce4fe9471b877a7668d0 (context by lk-2ce894b0-b9be-4117-9ff5-4d2bf168573a)

```text
Elke wijziging in de geregistreerde gegevens wordt elektronisch aan de OVAM meegedeeld. Daarvoor maakt de geregistreerde vervoerder gebruik van het webloket registraties van de OVAM. Die registratietoepassing wordt ter beschikking gesteld via de website van de OVAM. De OVAM past de gewijzigde gegevens in het register van geregistreerde vervoerders aan.
De registratie kan niet aan derden worden doorgegeven.
Bij stopzetting van de activiteiten kan de geregistreerde vervoerder van afvalstoffen op zijn verzoek de registratie opheffen. De vervoerder wordt dan verwijderd uit het register van geregistreerde vervoerders. De geregistreerde vervoerder meldt de stopzetting van de activiteiten elektronisch aan de OVAM. Daarvoor maakt hij gebruik van het webloket registraties van de OVAM. Die registratietoepassing wordt ter beschikking gesteld via de website van de OVAM.
```

### flemish-vlarema-2012 p-77b86ac4a5256143eb42db1e (context by lk-2ce894b0-b9be-4117-9ff5-4d2bf168573a)

```text
73° regeneratie van afvalolie : iedere recyclingshandeling waardoor basisoliën kunnen worden geproduceerd door raffinage van afvalolie, in het bijzonder door uit die olie de verontreinigende stoffen, oxidatieproducten en additieven te verwijderen;
74° reiniging van pcb-houdende apparaten : het geheel van werkzaamheden waardoor een pcb-houdend apparaat opnieuw gebruikt, gerecycleerd of onder veilige omstandigheden verwijderd kan worden. De vervanging, namelijk de werkzaamheden waarbij pcb's worden vervangen door een passende vloeistof die geen pcb's bevat, wordt ook als reiniging beschouwd;
74° /1 risicohoudende medische afvalstoffen die in aanmerking komen voor decontaminatie : alle risicohoudende medische afvalstoffen, behalve als ze zijn opgenomen in de lijst, vermeld in bijlage 5.2.3.C;
75° ruimingsspecie : ruimingsspecie als vermeld in artikel 2, 36°, van het Bodemdecreet;
76° ...;
77° ...;
77° /1 sorteerinrichting voor bouw- en sloopafval: een vergunde inrichting voor het uitsorteren van bouw- en sloopafval via een aparte installatie. De sortering is een aparte activiteit en vindt plaats voor het eventuele breekproces;
77° /2 sluikstorten: het bewust ontwijken van de huishoudelijke afvalophaling of bedrijfsafvalophaling door afvalstoffen achter te laten of te storten op niet-reglementaire plaatsen, tijdstippen of in de foute recipiënten;
78° sorteerzeefgranulaat: gerecycleerd granulaat met d ≥ 4mm en Dmax ≤ 80 mm dat verkregen is na het uitsorteren, afzeven en kalibreren van puin met fysische verontreiniging of met asbestverdachte materialen. Het sorteerzeefgranulaat is afkomstig van een sorteerinrichting die beschikt over een kwaliteitsborgingssysteem als vermeld in het eenheidsreglement voor gerecycleerde granulaten;
78°/1 sorteerzeefpuin: afgezeefde grove inerte puinfractie met een korrelmaat groter dan 20 mm die verkregen is na het uitsorteren van puin met fysische verontreinigingen of asbestverdachte materialen, en die afkomstig is van een sorteerinrichting die beschikt over een kwaliteitsborgingssysteem als vermeld in het eenheidsreglement voor gerecycleerde granulaten;
78/1/1° stalmest: mest als vermeld in artikel 3, §5, 19°, van het Mestdecreet;
79° sorteerzeefzand: gerecycleerd granulaat met Dmax = 20 mm dat verkregen is bij het uitsorteren van puin met fysische verontreinigingen en asbestverdachte materialen, en dat afkomstig is van een sorteerinrichting die beschikt over een kwaliteitsborgingssysteem als vermeld in het eenheidsreglement voor gerecycleerde granulaten;
79° /1 thuisverzorging: de geneeskundige of diergeneeskundige behandelingen in het huis van de belanghebbende, verstrekt door de beoefenaar van een geneeskundig beroep, al dan niet in georganiseerd verband;
80° ...;
81° titel II van het VLAREM : het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne;
82° tussenhandelaar : iedere natuurlijke persoon of rechtspersoon die producten verdeelt aan één of meer eindverkopers of andere tussenhandelaars in het Vlaamse Gewest;
83° vergisting : gecontroleerd afbraakproces door micro-organismen van organisch-biologisch afval en ander organisch-biologisch materiaal in afwezigheid van zuurstof waardoor biogas en een gehomogeniseerd product (het digestaat) worden gevormd;
83°/0 verordening (EU) 2023/1542: verordening (EU) 2023/1542 van het Europees Parlement en de Raad van 12 juli 2023 inzake batterijen en afgedankte batterijen, tot wijziging van Richtlijn 2008/98/EG en Verordening (EU) 2019/1020 en tot intrekking van Richtlijn 2006/66/EG;
83°/0/1 verordening (EU) 2024/1157: verordening (EU) 2024/1157 van het Europees Parlement en de Raad van 11 april 2024 betreffende de overbrenging van afvalstoffen, tot wijziging van de Verordeningen (EU) nr. 1257/2013 en (EU) 2020/1056 en tot intrekking van Verordening (EG) nr. 1013/2006;
83°/0/2 verordening (EU) 2019/1020: verordening (EU) 2019/1020 van het Europees Parlement en de Raad van 20 juni 2019 betreffende markttoezicht en conformiteit van producten en tot wijziging van Richtlijn 2004/42/EG en de Verordeningen (EG) nr. 765/2008 en (EU) nr. 305/2011.
```

### flemish-vlarema-2012 p-1e5fa9937a4ce347a11bc178 (cited by lk-2ce894b0-b9be-4117-9ff5-4d2bf168573a)

```text
83° /1 verstoking: een procedé als vermeld in bijlage 1, 41, van de verordening (EU) 142/2011 van de Commissie van 25 februari 2011 tot uitvoering van verordening (EG) nr. 1069/2009 van het Europees Parlement en de Raad tot vaststelling van gezondheidsvoorschriften inzake niet voor menselijke consumptie bestemde dierlijke bijproducten en afgeleide producten en tot uitvoering van Richtlijn 97/78/EG van de Raad wat betreft bepaalde monsters en producten die vrijgesteld zijn van veterinaire controles aan de grens krachtens die richtlijn;
84° vervoer van afvalstoffen : afvalstoffen van de ene plaats naar de andere brengen over de openbare weg, spoorweg, waterweg, via luchtvaart of via pijpleiding;
85° vervoerder van afvalstoffen : de natuurlijke persoon of rechtspersoon die in opdracht van derden beroepsmatig afvalstoffen vervoert. Beroepsmatig houdt in dat afvalstoffen worden vervoerd in het kader van een professionele activiteit, ongeacht of deze professionele activiteit exclusief bestaat uit het vervoer en de inzameling van afvalstoffen of bestaat uit het, al dan niet occasioneel, inzamelen en vervoeren van afvalstoffen als onderdeel van een bredere professionele activiteit;
86° ...;
87° VLAREBO : het besluit van de Vlaamse Regering van 14 december 2007 houdende vaststelling van het Vlaams reglement betreffende de bodemsanering en de bodembescherming;
87° /1 ...;
88° vormgegeven bouwstof: een bouwstof die:
a) een proefstuk kan omvatten waarvan de afmeting van twee van de drie dimensies groter dan 40 millimeter is;
b) een druksterkte heeft van minstens 9,0 N/mm2, bepaald volgens de proefmethode uit de NBN-reeksen, aangepast aan het eindproduct;
89° wegwerpluier: luier die bestemd is voor eenmalig gebruik, of delen ervan;
89° /1 zeefzand van asfalt : brekerzeefzand en brekerzand van asfalt bekomen voor en na het breken of zeven van het asfaltpuin en freesasfalt;
90° zuiveringsslib :
a) slib dat afkomstig is van zuiveringsinstallaties voor huishoudelijk of stedelijk afvalwater;
b) slib dat afkomstig is van zuiveringsinstallaties voor bedrijfsafvalwater;
91° zwerfvuil : klein vast afval dat terug te vinden is op een niet daarvoor bestemde plaats.
92°...;
93° ...;
94° ...;
95° ...
```

### flemish-vlarema-2012 p-9b9d4d2c74ca966eba96fb16 (context by lk-2ce894b0-b9be-4117-9ff5-4d2bf168573a)

```text
§3. Voor de toepassing van onderafdeling 3.4.2 van hoofdstuk 3 en onderafdeling 5.2.4 van hoofdstuk 5 wordt verstaan onder :
1° demontage-informatie : alle informatie die voor een doelmatige en milieuvriendelijke verwerking van een afgedankt voertuig noodzakelijk is. De informatie is opgenomen in handboeken of is beschikbaar in elektronische vorm;
2° hergebruik : elke handeling waarbij onderdelen of vloeistoffen van een afgedankt voertuig voor hetzelfde doel worden gebruikt als waarvoor ze initieel geconcipieerd werden;
3° hergebruiken : het uitvoeren van elke handeling waarbij onderdelen of vloeistoffen van een afgedankt voertuig voor hetzelfde doel worden gebruikt als waarvoor ze initieel geconcipieerd werden;
4° recycleren : terugwinnen van materialen en grondstoffen, afkomstig van de verwerking van afgedankte voertuigen, in het oorspronkelijke productieproces dat aan de basis lag van de afvalstoffen, of in een ander productieproces, niet inbegrepen de terugwinning van energie. In dit kader betekent terugwinning van energie het gebruik van brandbare afvalstoffen om energie op te wekken door directe verbranding met of zonder andere afvalstoffen, maar met terugwinning van warmte;
5° recycling : de handeling van het recycleren;
6° shredder : toestel dat voor het stuktrekken of versnijden van afgedankte voertuigen wordt gebruikt, ook om direct recycleerbaar schroot te verkrijgen;
7° voertuig : voertuigen die onder categorie M1 of N1 vallen, vermeld in Verordening (EU) 2018/858 van het Europees Parlement en de Raad van 30 mei 2018 betreffende de goedkeuring van en het markttoezicht op motorvoertuigen en aanhangwagens daarvan en systemen, onderdelen en technische eenheden die voor dergelijke voertuigen zijn bestemd, tot wijziging van Verordeningen (EG) nr. 715/2007 en (EG) nr. 595/2009 en tot intrekking van Richtlijn 2007/46/EG, alsmede driewielige motorvoertuigen als vermeld in Verordening (EU) 168/2013 van het Europees Parlement en de Raad van 15 januari 2013 betreffende de goedkeuring van en het markttoezicht op twee- of driewielige voertuigen en vierwielers, met uitzondering van driewielers, ongeacht hoe het voertuig tijdens het gebruik werd onderhouden of gerepareerd en ongeacht of het werd uitgerust met door de producent geleverde onderdelen dan wel met andere onderdelen die als vervangings- of inbouwonderdeel in overeenstemming met de relevante gemeenschapsbepalingen of interne bepalingen werden aangebracht;
8° voertuigproducent : de voertuigfabrikant of de beroepsimporteur van een voertuig in een lidstaat van de Europese Unie.
§3/1. Voor de toepassing van onderafdeling 3.4.4 van hoofdstuk 3 en onderafdeling 5.2.5 van hoofdstuk 5 wordt verstaan onder:
1° actief implanteerbaar medisch hulpmiddel: een actief implanteerbaar medisch hulpmiddel als vermeld in het koninklijk besluit van 15 juli 1997 betreffende de actieve implanteerbare medische hulpmiddelen, dat EEA is;
2° afzondering: de manuele, mechanische, chemische of metallurgische behandeling die ervoor zorgt dat gevaarlijke stoffen, mengsels en onderdelen tijdens het verwerkingsproces in een identificeerbare stroom of als identificeerbaar deel van een stroom zijn afgescheiden. Stoffen, mengsels of onderdelen zijn identificeerbaar als zij kunnen worden gemonitord om te verifiëren dat zij worden verwerkt op een wijze die veilig is voor het milieu;
3° distributeur van EEA: elke natuurlijke persoon of rechtspersoon die deel uitmaakt van de toeleveringsketen en EEA op de markt brengt. Een distributeur van EEA kan tezelfdertijd een producent van EEA als vermeld in 16° zijn;
4° gebruikte EEA: EEA dat al is gebruikt, maar dat niet noodzakelijk een afvalstof is;
5° grote, niet-verplaatsbare industriële werktuigen: een groot geheel van machines, apparatuur en/of onderdelen die samenwerken voor een bepaalde toepassing, op een vaste plaats door vakmensen worden geïnstalleerd of afgebroken, en door vakmensen worden gebruikt en onderhouden in een industriële productieomgeving of een centrum voor onderzoek en ontwikkeling;
6° grote, vaste installatie: een grootschalig samenstel van diverse typen apparaten en eventueel andere hulpmiddelen die cumulatief voldoen aan de volgende voorwaarden:
a) ze wordt door vakmensen gemonteerd, geïnstalleerd en afgebroken;
b) ze is bestemd voor permanent gebruik als onderdeel van een gebouw of een structuur op een vooraf bepaalde en speciaal daarvoor bestemde plaats;
c) ze kan uitsluitend door dezelfde speciaal ontworpen apparatuur vervangen worden;
7° heel kleine afgedankte EEA: afgedankte EEA met buitenafmetingen van ten hoogste 25 cm;
```

### flemish-vlarema-2012 p-3dfc4130cb203197cba5e1a6 (context by lk-2ce894b0-b9be-4117-9ff5-4d2bf168573a)

```text
§2. Bestaande ondergrondse drukloze pvc-buizen met een diameter als vermeld in paragraaf 1, eerste lid, voor de afvoer van regen- en afvalwater, aanbesteed door de overheid, die al in gebruik genomen zijn vóór 1 januari 2027, vallen niet onder het verbod, vermeld in paragraaf 1.
Ondergrondse drukloze pvc-buizen met een diameter als vermeld in paragraaf 1, eerste lid, voor de afvoer van regen- en afvalwater, uit bestaande voorraden, die aangekocht zijn voor de ingangsdatum van het verbod, vermeld in paragraaf 1, kunnen nog tot en met 31 december 2029 in gebruik worden genomen.
```

### flemish-vlarema-2012 p-bde5aea1c8e6ae8b253fd14c (cited by lk-2ce894b0-b9be-4117-9ff5-4d2bf168573a)

```text
§ 1. Een identificatieformulier is aanwezig tijdens het vervoer van alle afvalstoffen, met uitzondering van :
1° de inzameling in één ophaalronde van huishoudelijke afvalstoffen, met huishoudelijke afvalstoffen vergelijkbare bedrijfsafvalstoffen of niet-gevaarlijke bedrijfsafvalstoffen;
2° de particulier die zijn afvalstoffen naar inzamelpunten van afvalstoffen brengt;
3° de zelfstandige of kleine ondernemer, die geen afvalstoffenverwerker is, met minder dan tien werknemers, die de afvalstoffen waarvan hij de producent is, naar inzamelpunten van afvalstoffen brengt;
4° de afvalstoffenproducent van afvalstoffen die zijn ontstaan uit verleende onderhoudsdiensten bij derden, die de afvalstoffen naar zijn bedrijfsterrein of naar een verwerkingsinrichting brengt;
5° de leverancier van goederen die in het kader van de terugnameplicht, van de aanvaardingsplicht of van vrijwillige terugname, ter gelegenheid van een levering van goederen, lege verpakkingen of afgedankte goederen naar zijn bedrijfsterrein of naar een inzamelpunt voor afgedankte goederen brengt;
6° de houder van afvalstoffen die in het kader van de terugnameplicht, de aanvaardingsplicht of een vrijwillige terugname de afvalstoffen terugbrengt naar zijn leverancier van soortgelijke goederen;
7° het kringloopcentrum of het hergebruikcentrum voor EEA dat de ingezamelde afgedankte EEA, die een visuele voorselectie op herbruikbaarheid hebben ondergaan, vervoert naar een hergebruikcentrum voor EEA, met het oog op de voorbereiding voor hergebruik;
8° de afvalstoffenproducenten die hun afvalstoffen via pijpleidingen vervoeren.
9° de inzamelaar, afvalstoffenhandelaar of -makelaar die niet-gevaarlijke afvalstoffen van een recyclagepark naar een inzamelpunt van afvalstoffen of naar een verwerkingsinrichting brengt;
10° de afvalstoffenproducent die in het kader van een collectieve regeling met andere bedrijven die gevestigd zijn op hetzelfde bedrijventerrein, de eigen bedrijfsafvalstoffen vervoert naar een inzamelpunt van afvalstoffen op het bedrijventerrein waar hij zelf gevestigd is, en dat alleen voor die bedrijven bedoeld is, waarbij tijdens het transport het terrein niet verlaten wordt of de kortste route genomen wordt. Het bedrijventerrein is officieel ruimtelijk bestemd als bedrijventerrein en bevindt zich niet in een zeehavengebied.
De uitzondering op het gebruik van een identificatieformulier geldt met behoud van de verplichte afgifte van bedrijfsafvalstoffen tegen de ontvangst van een afgiftebewijs als vermeld in artikel 25 van het Materialendecreet.
De OVAM stelt een model van identificatieformulier ter beschikking via haar website.
Het is mogelijk een digitaal identificatieformulier te gebruiken na voorafgaande goedkeuring door de OVAM. De gegevens op het identificatieformulier moeten altijd voorgelegd kunnen worden aan de toezichthouder. Vanaf 1 januari 2023 is het verplicht om een digitaal identificatieformulier te gebruiken, afgeleverd door een systeem dat door de OVAM werd goedgekeurd.
```

### flemish-vlarema-2012 p-829637951309e1486bd5123c (context by lk-2ce894b0-b9be-4117-9ff5-4d2bf168573a)

```text
§ 2. Het identificatieformulier voor niet-gevaarlijke afvalstoffen bevat ten minste de volgende gegevens :
1° twee unieke volgnummers: een eerste start met een drielettercode die het systeem identificeert waarmee het identificatieformulier is aangemaakt, het tweede heeft de vorm van een Universally Unique Identifier. Minstens een van de twee voormelde volgnummers wordt gevisualiseerd op het identificatieformulier;
2° datum van vervoer;
3° het identificatienummer, vermeld in artikel 7.1.1, de naam en het adres van de vestigingseenheid van de afvalstoffenproducent en in geval van zeeschepen de naam van het schip en het adres van de ligplaats, of van de afvalstoffenverwerker die de afvalstoffen afvoert vanaf de eigen inrichting, en het adres van verzending van de afvalstoffen;
4° het identificatienummer, vermeld in artikel 7.1.1, de naam en het adres van de inzamelaar, afvalstoffenhandelaar of -makelaar, als dat van toepassing is;
5° het identificatienummer, vermeld in artikel 7.1.1, de naam en het adres van de vervoerders;
6° het identificatienummer, vermeld in artikel 7.1.1, de naam en het adres van de vestigingseenheid van de verwerker, met vermelding van de aard van de verwerking (R- of D-code, vermeld in afdeling 4.2);
7° omschrijving, hoeveelheid in ton en de EURAL-codes van de afvalstoffen, vermeld in bijlage 2.1;
8° vanaf 1 januari 2023, de geo-locatie van de start van het transport en de geo-locatie van de afgifte van de afvalstoffen door de inzamelaar, afvalstoffenhandelaar of -makelaar of de afvalstoffenproducent die zelf regelingen treft voor zijn afvalstoffen
Het identificatieformulier voor gevaarlijke afvalstoffen bevat ten minste de volgende gegevens :
1° twee unieke volgnummers: een eerste start met een drielettercode die het systeem identificeert waarmee het identificatieformulier is aangemaakt, het tweede heeft de vorm van een Universally Unique Identifier. Minstens een van de twee voormelde volgnummers wordt gevisualiseerd op het identificatieformulier;
2° datum van vervoer;
3° het identificatienummer, vermeld in artikel 7.1.1, de naam en het adres van de vestigingseenheid van de afvalstoffenproducent en in geval van zeeschepen de naam van het schip en het adres van de ligplaats, of van de afvalstoffenverwerker die de afvalstoffen afvoert vanaf de eigen inrichting, en het adres van verzending van de afvalstoffen;
4° het identificatienummer, vermeld in artikel 7.1.1, de naam en het adres van de inzamelaar, afvalstoffenhandelaar of -makelaar, als dat van toepassing is;
5° het identificatienummer, vermeld in artikel 7.1.1, de naam en het adres van de vervoerders;
6° het identificatienummer, vermeld in artikel 7.1.1, de naam en het adres van de vestigingseenheid van de verwerker, met vermelding van de aard van de verwerking (R- of D-code, vermeld in afdeling 4.2) en de gebruikte techniek van de verwerking;
7° omschrijving, hoeveelheid in ton, chemische samenstelling en de EURAL-codes van de afvalstoffen, vermeld bijlage 2.1;
8° fysische eigenschappen van de afvalstoffen;
9° type en aantal verpakkingen;
10° speciale instructies voor het transport, indien van toepassing;
```

### flemish-materials-decree-2011 p-5c2da223b17177e19e138b40 (context by lk-2ce894b0-b9be-4117-9ff5-4d2bf168573a)

```text
§ 8. Vanaf 1 januari 2019 worden de bedragen, vermeld in paragraaf 1, 16°, 16° /1, 17° en 17° /1, en geïndexeerd overeenkomstig de bepalingen van paragraaf 5, met 4 euro per ton verminderd, meer bepaald in de gevallen dat de betreffende afvalstoffen per trein worden aangevoerd. Vanaf 1 januari 2023 wordt in dezelfde gevallen de heffing met 12 euro per ton verminderd. Het bedrag van 12 euro per ton word aangepast aan het indexcijfer van de consumptieprijzen met als basisindex het indexcijfer van de consumptieprijzen van november 2022, basis 1996. Het bedrag wordt jaarlijks automatisch geïndexeerd op 1 januari van elk jaar.
```

### flemish-materials-decree-2011 p-ad1f9981b8ee2565b67030a9 (cited by lk-2ce894b0-b9be-4117-9ff5-4d2bf168573a)

```text
§ 1. In dit decreet wordt verstaan onder :
1° afvalstof : elke stof of elk voorwerp waarvan de houder zich ontdoet, voornemens is zich te ontdoen of zich moet ontdoen. Worden niet als afvalstoffen beschouwd :
a) gasvormige effluenten die in de atmosfeer worden uitgestoten, en koolstofdioxide dat wordt afgevangen en getransporteerd met het oog op geologische opslag, en dat geologisch is opgeslagen overeenkomstig het decreet van 8 mei 2009 betreffende de diepe ondergrond, dan wel op grond van artikel 37, tweede lid, van het decreet van 8 mei 2009 betreffende de diepe ondergrond buiten het toepassingsgebied van dit laatstgenoemde decreet valt;
b) dierlijke mest als vermeld in het decreet van 22 december 2006 houdende de bescherming van water tegen de verontreiniging door nitraten uit agrarische bronnen;
c) afvalwater dat voldoet aan de geldende lozingsvoorwaarden zoals opgenomen in, hetzij de omgevingsvergunning van de producent van het afvalwater, hetzij in de van toepassing zijnde algemene of sectorale voorwaarden inzake lozing van dat afvalwater in oppervlaktewater, zoals vermeld in het besluit van de Vlaamse regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne, en dat nuttig wordt gebruikt in een productieproces;
d) huishoudelijk en bedrijfsafvalwater dat overeenkomstig de bepalingen van het decreet van 24 januari 1984 inzake het grondwaterbeheer en van het decreet van 25 april 2014 betreffende de omgevingsvergunning indirect wordt geloosd in het grondwater;
e) onuitgegraven bodem, met inbegrip van duurzaam met de bodem verbonden gebouwen;
f) radioactieve afvalstoffen, voor zover ze niet als vrijgegeven afvalstoffen worden beschouwd als vermeld in het samenwerkingsakkoord tussen de federale Staat en de Gewesten van 17 oktober 2002 met betrekking tot het beheer van vrijgegeven afvalstoffen;
g) stoffen die bestemd zijn voor gebruik als voedermiddelen als vermeld in artikel 3, lid 2, g), van verordening (EG) nr. 767/2009 van het Europees Parlement en de Raad van 13 juli 2009 betreffende het in de handel brengen en het gebruik van diervoeders, tot wijziging van Verordening (EG) nr. 1831/2003 van het Europees Parlement en de Raad en tot intrekking van Richtlijn 79/373/EEG van de Raad, Richtlijn 80/511/EEG van de Commissie, Richtlijnen 82/471/EEG, 83/228/EEG, 93/74/EEG, 93/113/EG en 96/25/EG van de Raad en Beschikking 2004/217/EG van de Commissie, en die geen dierlijke bijproducten bevatten of daaruit bestaan;
h) het gebruik van teruggewonnen water waarvoor een toelating voor gebruik werd afgeleverd of waarvoor een melding met aktename gebeurde overeenkomstig het besluit van de Vlaamse regering van 14 juli 2023 houdende reglementering inzake de kwaliteit en de productie, de levering en het gebruik van teruggewonnen water;
i) ongezuiverd afvalwater, uitgezonderd afvalwater van afvalverwerkende activiteiten, dat met het oog op de zuivering en lozing ervan, vervoerd wordt tussen twee bedrijven die behoren tot dezelfde vennootschapsgroep;
j) het al dan niet verontreinigde water dat wordt geloosd in een oppervlaktewater of in de openbare waterzuiveringsstructuur. In deze context wordt de in-situbehandeling, met inbegrip van de ontwatering van het ter plaatse geproduceerde slib, die bedoeld is om dat water in overeenstemming te brengen met de milieuvoorwaarden die gelden voor de lozing, niet als een afvalstoffenverwerking aanzien;
k) bemalingswater zoals gedefinieerd in het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne dat terug in de ondergrond gebracht of nuttig gebruikt wordt overeenkomstig de bepalingen van titel II van VLAREM;
2° afvalstoffenhandelaar : iedere onderneming die als verantwoordelijke optreedt bij het aankopen en vervolgens verkopen van afval, met inbegrip van handelaars die de afvalstoffen niet fysiek in hun bezit hebben;
3° afvalstoffenmakelaar : iedere onderneming die ten behoeve van anderen de verwijdering of de nuttige toepassing van afvalstoffen organiseert, met inbegrip van makelaars die de afvalstoffen niet fysiek in hun bezit hebben;
4° afvalstoffenproducent : elke natuurlijke persoon of rechtspersoon wiens activiteiten afvalstoffen voortbrengen, zijnde de eerste afvalproducent, of eenieder die voorbehandelingen, vermengingen of andere bewerkingen verricht die leiden tot een wijziging in de aard of de samenstelling van die afvalstoffen;
5° afvalstoffenverwerking : nuttige toepassing of verwijdering, met inbegrip van voorbereidende handelingen die aan nuttige toepassing of verwijdering voorafgaan;
5° /1 asbesthoudende materialen:
a) materialen die op basis van voorkennis en een beoordeling met het blote oog of op basis van een geldige monstername en analyse asbest bevatten;
b) asbestverdachte materialen tenzij de afwezigheid van asbest met zekerheid kan worden aangetoond op basis van een geldige monstername en analyse;
```

### flemish-materials-decree-2011 p-38fbca2c18b9de426f196c14 (context by lk-2ce894b0-b9be-4117-9ff5-4d2bf168573a)

```text
5° /2 asbestverdachte materialen: materialen die op basis van voorkennis en een beoordeling met het blote oog mogelijk asbest bevatten;
6° bedrijfsafvalstoffen : afvalstoffen die ontstaan ten gevolge van een industriële, ambachtelijke of wetenschappelijke activiteit, en de afvalstoffen die daarmee gelijkgesteld worden bij een besluit van de Vlaamse Regering;
7° beheren van afvalstoffen : het inzamelen, het tussentijds opslaan en overslaan, het vervoeren, het nuttig toepassen, met inbegrip van sortering, en het verwijderen van afvalstoffen, met inbegrip van het houden van toezicht op die handelingen en het uitvoeren van de nazorg voor de stortplaatsen na sluiting, en met inbegrip van activiteiten van afvalstoffenhandelaars of -makelaars;
8° beste beschikbare technieken: beste beschikbare technieken als vermeld bij of krachtens titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid en het decreet van 25 april 2014 betreffende de omgevingsvergunning;
9° bijzondere afvalstoffen : huishoudelijke, gevaarlijke, bedrijfsafvalstoffen of andere afvalstoffen die wegens hun aard, samenstelling, herkomst of verwerking een bijzondere regeling behoeven. De Vlaamse Regering kan bepalen welke afvalstoffen als bijzondere afvalstoffen worden beschouwd;
9° /1 bioafval: biologisch afbreekbaar tuin-en plantsoenafval, levensmiddelen-en keukenafval van huishoudens, kantoren, restaurants en andere voedingsdiensten, groothandels, kantines, cateringfaciliteiten en winkels, en vergelijkbare afvalstoffen van de levensmiddelenindustrie;
10° de OVAM : de Openbare Vlaamse Afvalstoffenmaatschappij, vermeld in artikel 10.3.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;
11° gemengd stedelijk afval : huishoudelijk afval, alsmede bedrijfs-, industrieel en institutioneel afval dat qua aard en samenstelling te vergelijken is met huishoudelijk afval, behoudens de in bijlage van beschikking 2000/532/EG onder 20 01 genoemde fracties die afzonderlijk aan de bron worden ingezameld, en de onder 20 02 van die bijlage genoemde andere afvalstoffen;
12° gescheiden inzameling : de inzameling waarbij een afvalstroom gescheiden wordt naar soort en aard van het afval om een specifieke behandeling te vergemakkelijken;
13° gevaarlijke afvalstoffen : afvalstoffen die een bijzonder gevaar voor de gezondheid van de mens of voor het milieu opleveren of kunnen opleveren of die in speciale inrichtingen verwerkt moeten worden. De Vlaamse Regering bepaalt welke afvalstoffen als gevaarlijke afvalstoffen worden beschouwd overeenkomstig de geldende Europese voorschriften;
14° grondstofverklaring : een verklaring afgeleverd door de Vlaamse overheid waarin wordt gesteld dat een bepaald materiaal niet of niet meer als een afvalstof moet worden beschouwd, eventueel gekoppeld aan een aantal randvoorwaarden;
15° hergebruik : elke handeling waarbij voorwerpen of componenten van voorwerpen die geen afvalstoffen zijn, opnieuw worden gebruikt voor hetzelfde doel als dat waarvoor zij waren bedoeld;
16° houder van afvalstoffen : de afvalstoffenproducent of de natuurlijke persoon of rechtspersoon die de afvalstoffen in zijn bezit heeft;
17° huishoudelijke afvalstoffen : afvalstoffen die ontstaan door de normale werking van een particuliere huishouding en afvalstoffen die daarmee gelijkgesteld worden bij een besluit van de Vlaamse Regering;
18° inzameling : het verzamelen van afvalstoffen, inclusief de voorlopige sortering en de voorlopige opslag van afvalstoffen, om deze daarna te vervoeren naar een afvalverwerkingsinstallatie;
19° levenscyclusdenken : een benadering waarbij wordt gekeken naar de effecten die optreden tijdens de hele levenscyclus van een materiaal;
19° /1 levensmiddelenafval: alle levensmiddelen als vermeld in artikel 2 van verordening (EG) nr. 178/2002 van het Europees Parlement en de Raad van 28 januari 2002 tot vaststelling van de algemene beginselen en voorschriften van de levensmiddelenwetgeving, tot oprichting van een Europese Autoriteit voor voedselveiligheid en tot vaststelling van procedures voor voedselveiligheidsaangelegenheden, die afvalstoffen zijn geworden;
20° lokale besturen : provincies, provinciebedrijven, gemeenten, gemeentebedrijven en intergemeentelijke samenwerkingsverbanden;
21° materiaal : elke stof die wordt of is ontgonnen, gewonnen, geteeld, verwerkt, geproduceerd, verdeeld, in gebruik genomen, afgedankt of opnieuw verwerkt, of elk voorwerp dat wordt geproduceerd, verdeeld, in gebruik genomen, afgedankt of opnieuw gebruikt, inclusief de daaruit ontstane afvalstoffen;
22° materiaalkringloop : het geheel van opeenvolgende handelingen in een levenscyclus of stofstroom, gaande van de ontginning of winning en teelt, over de verwerking, de productie, de distributie, de opslag of overslag, het transport, het gebruik en hergebruik, de afdanking, de verwijdering en het eventueel opnieuw inzetten waarbij een of meer materialen, bedoeld of onbedoeld, worden doorgegeven van de ene fase in de levenscyclus naar een andere;
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-817670bd7e2c3b9626974007 (context by lk-bbe07675-b935-4698-8625-d16b68fe8b43, lk-ef8e8038-e9f7-4572-aff7-cbf1a3f86c8c)

```text
ART 41. (vanaf 2026-11-03)
In bijlage 1 bij hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 27 november 2015 en het laatst gewijzigd bij het besluit van de Vlaamse Regering van 11 september 2026, worden in de indelingslijst de volgende wijzigingen aangebracht:
1° in kolom 6 wordt het woord “audit” vervangen door de letters “MBS”;
2° kolom 7 wordt opgeheven;
3° in rubriek 1.1 wordt in kolom 6 de letter “P” vervangen door de code “M2”;
4° in rubriek 1.3 wordt in kolom 6 de letter “P” vervangen door de code “M2”;
5° rubriek 1.4 wordt opgeheven;
6° in rubriek 1.5 wordt in kolom 6 de letter “P” vervangen door de code “M2”;
7° in rubriek 2.1.1, a), 2°, en b), wordt aan kolom 6 de code “M2” toegevoegd;
8° in rubriek 2.1.2, d) 2°, e) en f), wordt aan kolom 6 de code “M2” toegevoegd;
9° in rubriek 2.2.1, c), 2°, en d), 2°, wordt aan kolom 6 de code “M2” toegevoegd;
10° in rubriek 2.2.1, e), 3°, wordt in kolom 6 de letter “P” vervangen door de code “M2”;
11° in rubriek 2.2.2, a), 2°, b), 2°, c), 4°, d), 3°, e), f), 2°, en g), 2°, wordt aan kolom 6 de code “M2” toegevoegd;
12° in rubriek 2.2.3, a), 3°, b), 3°, c), 3°, e), 2°, en f), 2°, wordt de letter “E” vervangen door de code “M2”;
13° in rubriek 2.2.3, e), 1° en f), 1°, wordt in kolom 6 de letter “E” opgeheven;
14° in rubriek 2.2.3, g) en 2.2.4, 2°, b) en c), wordt in kolom 6 de letter “P” vervangen door de code “M2”;
15° in rubriek 2.2.5, a), 3°, en e), 3°, wordt aan kolom 6 de code “M2” toegevoegd;
16° in rubriek 2.2.5, b), 2°, c), 2°, d), 2° en f), 2°, wordt in kolom 6 de letter “P” vervangen door de code “M2”;
17° in rubriek 2.2.6, c) en d), wordt in kolom 6 de letter “P” vervangen door de code “M2”;
18° in rubriek 2.2.9 wordt in kolom 6 de letter “P” vervangen door de code “M2”;
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-dddbcca248128e1c23532fbe (cited by lk-bbe07675-b935-4698-8625-d16b68fe8b43)

```text
19° in rubriek 2.3.1, a) wordt aan kolom 6 de code “M2” toegevoegd;
20° in rubriek 2.3.1, b), wordt in kolom 6 de letter “P” vervangen door de code “M2”;
21° in rubriek 2.3.2, a), 2°, en e), 2°, wordt aan kolom 6 de code “M2” toegevoegd;
22° in rubriek 2.3.2, b), c), d) en g), wordt in kolom 6 de letter “P” vervangen door de code “M2”;
23° in rubriek 2.3.3, a), 2° en c), wordt aan kolom 6 de code “M2” toegevoegd;
24° in rubriek 2.3.4.1, a), 1°, 2°, a), 2°, 2° en b), wordt aan kolom 6 de code “M2” toegevoegd;
25° in rubriek 2.3.4.1, c), e), f), g), h), j), k), l) en m), wordt in kolom 6 de letter “P” vervangen door de code “M2”;
26° in rubriek 2.3.4.1, i), wordt in kolom 6 de letter “P” opgeheven;
27° in rubriek 2.3.4.2, a), 1°, 2°, a), 2°, 2° en b), wordt aan kolom 6 de code “M2” toegevoegd;
28° in rubriek 2.3.4.2, c), d), e) en g), wordt in kolom 6 de letter “P” vervangen door de code “M2”;
29° in rubriek 2.3.4.2, f), wordt in kolom 6 de letter “P” opgeheven;
30° in rubriek 2.3.4.3 wordt in kolom 6 de letter “P” vervangen door de code “M2”;
31° in rubriek 2.3.4.4 wordt aan kolom 6 de code “M1” toegevoegd;
32° in rubriek 2.3.5 wordt in kolom 6 de letter “P” vervangen door de code “M2”;
33° in rubriek 2.3.6, a), 1° en 2°, wordt aan kolom 6 de code “M2” toegevoegd;
34° in rubriek 2.3.6, b), 1° tot en met 6°, c), 1° tot en met 4°, wordt in kolom 6 de letter “P” vervangen door de code “M2”;
35° in rubriek 2.3.7, a), wordt aan kolom 6 de code “M2” toegevoegd;
36° rubriek 2.3.9 wordt opgeheven;
37° in rubriek 2.3.11, a) en b), wordt aan kolom 6 de code “M2” toegevoegd;
38° in rubriek 2.3.13 wordt aan kolom 6 de code “M2” toegevoegd;
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-aecd6a1302ac1db62410f4d5 (context by lk-bbe07675-b935-4698-8625-d16b68fe8b43)

```text
39° in rubriek 2.3.14 wordt in kolom 2 de zinsnede “, 2.3.9” opgeheven en wordt in kolom 6 de letter “P” vervangen door de code “M2”;
40° rubriek 2.4.1 tot en met 2.4.7 worden vervangen door wat volgt:
“
2.4.1. | de verwijdering of nuttige toepassing van gevaarlijke afvalstoffen met een capaciteit van meer dan 10 ton per dag door middel van een of meer van de volgende activiteiten
| a) | biologische behandeling | 1 | G,M,O,T,X | A | M1 | B,S
| b) | fysisch-chemische behandeling | 1 | G,M,O,T,X | A | M1 | B,S
| c) | mengen of vermengen voorafgaand aan een van de behandelingen, vermeld in rubriek 2.4.1 en 2.4.2 | 1 | G,M,O,T,X | A | M1 | B,S
| d) | herverpakking, voorafgaand aan een van de behandelingen, vermeld in rubriek 2.4.1 en 2.4.2 | 1 | G,M,O,T,X | A | M1 | B,S
| e) | terugwinning/regeneratie van oplosmiddelen | 1 | G,M,O,T,X | A | M1 | B,S
| f) | recycling/terugwinning van andere anorganische materialen dan metalen of metaalverbindingen | 1 | G,M,O,T,X | A | M1 | B,S
| g) | regeneratie van zuren of basen | 1 | G,M,O,T,X | A | M1 | B,S
| h) | terugwinning van bestanddelen die worden gebruikt om vervuiling tegen te gaan | 1 | G,M,O,T,X | A | M1 | B,S
| i) | terugwinning van bestanddelen uit katalysatoren | 1 | G,M,O,T,X | A | M1 | B,S
| j) | herraffinage van olie en ander hergebruik van olie | 1 | G,M,O,T,X | A | M1 | B,S
| k) | opslag in waterbekkens | 1 | G,M,O,T,X | A | M1 | B,S
2.4.2. | de verwijdering of nuttige toepassing van afvalstoffen in afvalverbrandings- of afvalmeeverbrandingsinstallaties voor:
| a) | niet-gevaarlijke afvalstoffen met een capaciteit van meer dan 3 ton per uur | 1 | E,G,O,M,T, X | A | M1 | A,S
| b) | gevaarlijke afvalstoffen met een capaciteit van meer dan 10 ton per dag | 1 | E,G,O,M,T, X | A | M1 | B,S
2.4.3. | a) | de verwijdering van niet-gevaarlijke afvalstoffen met een capaciteit van meer dan 50 ton per dag door middel van een of meer van de volgende activiteiten, met uitzondering van de activiteiten, vermeld in rubriek 3.6.4:
| | 1° | biologische behandeling, zoals anaerobe vergisting of covergisting | 1 | G,M,O,T,X | A | M1 | A,S
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-975b3200927ca5b8a27bb143 (context by lk-bbe07675-b935-4698-8625-d16b68fe8b43, lk-ef8e8038-e9f7-4572-aff7-cbf1a3f86c8c)

```text
Artikel 5.59.1.2, §3, van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 20 april 2001 en gewijzigd bij het besluit van de Vlaamse Regering van 27 november 2015, wordt vervangen door wat volgt:
“§3. Als een installatie een belangrijke wijziging ondergaat, of als een installatie na een belangrijke wijziging voor het eerst onder de bepalingen van dit hoofdstuk valt, of als voor een wijziging een nieuwe vergunning moet worden verleend overeenkomstig de bepalingen van het decreet van 25 april 2014, gelden voor het deel van de installatie dat de belangrijke wijziging on-dergaat, de voorwaarden voor nieuwe installaties.”.
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-11e6d3ad90ad7e477984f0f7 (cited by lk-bbe07675-b935-4698-8625-d16b68fe8b43, lk-ef8e8038-e9f7-4572-aff7-cbf1a3f86c8c)

```text
ART 40. (vanaf 2026-11-03)
In bijlage 1 bij hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 27 november 2015 en het laatst gewijzigd bij het besluit van de Vlaamse Regering van 6 september 2024, worden in de inleidende tekst in “Verklaring van de symbolen die gebruikt worden in kolom 4 tot en met 8” de volgende wijzigingen aangebracht:
1° in de hoofding wordt de zinsnede “in kolom 4 tot en met 8” vervangen door de zinsnede “in kolom 4 tot en met 7”;
2° de zinsnede “Kolom 6 “audit”” wordt vervangen door de zinsnede “Kolom 6 “milieubeheersystemen””;
3° de zinsnede “E = inrichting of activiteit waarvoor overeenkomstig dit besluit door de vergunningverlenende overheid een eenmalige milieuaudit kan worden opgelegd” wordt vervangen door de zinsnede “M1 = inrichting of activiteit waarvoor de exploitant conform artikel 3.3.2 van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid verplicht is om een milieubeheersysteem toe te passen dat gecontroleerd is door een externe auditor”;
4° de zinsnede “P = inrichting of activiteit waarvoor overeenkomstig dit besluit door de vergunningverlenende overheid een periodieke milieuaudit kan worden opgelegd” wordt vervangen door de zinsnede “M2 = inrichting of activiteit waarvoor de exploitant conform artikel 3.3.2 van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid verplicht is om een milieubeheersysteem toe te passen”;
5° de zinsnedes “Kolom 7 “jaarverslag” en “R = inrichting of activiteit waarvoor de exploitant op grond van de verordening nr. 166/2006 van het Europees Parlement en de Raad van 18 januari 2006 jaarlijks moet rapporteren op basis van metingen, berekeningen of ramingen voor de stoffen, vermeld in de verordening, overeenkomstig de drempelwaarden, vermeld in de verordening” worden opgeheven;
6° de zinsnede “Kolom 8 “VLAREBO”” wordt vervangen door de zinsnede “Kolom 7 “VLAREBO””.
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-4a7c69718220251226d76e69 (context by lk-bbe07675-b935-4698-8625-d16b68fe8b43, lk-ef8e8038-e9f7-4572-aff7-cbf1a3f86c8c)

```text
§3. Het aanstellingsdossier bevat de gedagtekende overeenkomst tussen de exploitant en de milieucoördinator over de uitoefening door die laatste van de functie van milieucoördinator, en alle documenten waaruit blijkt dat de milieucoördinator aangesteld is conform deze afdeling.
Onderafdeling 4.1.9.3. Milieubeheersystemen
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-7665d4d56fcf12d0e982ece4 (cited by lk-bbe07675-b935-4698-8625-d16b68fe8b43, lk-ef8e8038-e9f7-4572-aff7-cbf1a3f86c8c)

```text
Art. 4.1.9.3.1. Een ingedeelde inrichting of activiteit met een inrichting of activiteit die in de zesde kolom van de indelingslijst met de code M1 is aangeduid, beschikt uiterlijk op 1 juli 2027 over een milieubeheersysteem.
Een ingedeelde inrichting of activiteit met een inrichting of activiteit die in de zesde kolom van de indelingslijst met de code M2 is aangeduid, beschikt uiterlijk op 1 juli 2028 over een milieubeheersysteem.
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-fdf796a1b93a529abe4101f0 (context by lk-bbe07675-b935-4698-8625-d16b68fe8b43, lk-ef8e8038-e9f7-4572-aff7-cbf1a3f86c8c)

```text
Art. 4.1.9.3.2. §1. Het milieubeheersysteem bevat ten minste:
1° milieubeleidsdoelstellingen voor de continue verbetering van de milieuprestaties en de veiligheid van de ingedeelde inrichting of activiteit, die maatregelen omvatten voor:
a) de preventie en het beheer van afvalstoffen;
b) het beheer van grondstoffen en circulaire economie;
c) het optimaliseren van het waterbeheer, waaronder het waterhergebruik;
d) het optimaliseren van het energiebeheer, waaronder het gebruik van hulpbronnen;
e) het optimaliseren van het bodembeheer;
f) het optimaliseren van de externe veiligheid;
g) de vermindering van de impact op het klimaat;
2° de mate van opvolging van de voorstellen en adviezen van de milieucoördinator, vermeld in artikel 4.1.9.2.3;
3° de doelstellingen en milieuprestatie-indicatoren met betrekking tot belangrijke milieuaspecten, waarbij, als dat van toepassing is, rekening wordt gehouden met benchmarks van de relevante BBT-conclusies;
4° voor installaties waarvoor de verplichting geldt om een energieaudit uit te voeren of een energiezorgsysteem toe te passen op grond van artikel 6.5.1, 6.5.9 of 6.5.16 van het Energiebesluit van 19 november 2010, de resultaten van die audit of van de toepassing van het energiezorgsysteem en van de maatregelen om de aanbevelingen van die audit of dat energiezorgsysteem uit te voeren;
5° de maatregelen die zijn genomen om de milieudoelstellingen te verwezenlijken en risico’s voor de menselijke gezondheid of het milieu te voorkomen, met inbegrip van corrigerende en preventieve maatregelen waar nodig.
Als blijkt dat bepaalde aspecten uit het eerste lid niet van toepassing zijn, wordt daarvoor in een motivatie voorzien.
Als bepaalde aspecten uit het eerste lid al overeenkomstig andere relevante regelgeving zijn ontwikkeld en aan dit artikel voldoen, volstaat een verwijzing in het milieubeheersysteem naar de desbetreffende documenten.
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-237647af439dc8d14a0e1e3d (context by lk-bbe07675-b935-4698-8625-d16b68fe8b43, lk-dfab9e5d-a879-477a-96cd-3585ea3241a5, lk-ef8e8038-e9f7-4572-aff7-cbf1a3f86c8c)

```text
Artikel 51 tot en met 56, 58 tot en met 60 en 64 treden in werking op 1 januari 2027.
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-2ff4013acf9f2da7caaf1394 (cited by lk-bbe07675-b935-4698-8625-d16b68fe8b43, lk-dfab9e5d-a879-477a-96cd-3585ea3241a5, lk-ef8e8038-e9f7-4572-aff7-cbf1a3f86c8c)

```text
ART 76. (vanaf 2026-11-03)
De volgende regelgevende teksten treden in werking op 3 november 2026:
1° het decreet van 10 juli 2026 tot wijziging van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid en het decreet van 25 april 2014 betreffende de omgevingsvergunning, wat betreft de omzetting van richtlijn (EU) 2024/1785 van het Europees Parlement en de Raad van 24 april 2024 tot wijziging van Richtlijn 2010/75/EU van het Europees Parlement en de Raad inzake industriële emissies (geïntegreerde preventie en bestrijding van verontreiniging) en Richtlijn 1999/31/EG van de Raad betreffende het storten van afvalstoffen en andere diverse wijzigingen ter optimalisatie;
2° dit besluit, met uitzondering van artikel 51 tot en met 56, 58 tot en met 60 en 64.
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-7e3265b63f4315364c58ce53 (context by lk-bbe07675-b935-4698-8625-d16b68fe8b43, lk-dfab9e5d-a879-477a-96cd-3585ea3241a5, lk-ef8e8038-e9f7-4572-aff7-cbf1a3f86c8c)

```text
ART 77. (vanaf 2026-11-03)
De Vlaamse minister, bevoegd voor de omgeving en de natuur, is belast met de uitvoering van dit besluit.
```

### flemish-vlarem-ii-1995 p-dd3808e7ed91887bf250ed8b (context by lk-bbe07675-b935-4698-8625-d16b68fe8b43)

```text
1° | - plantaardig afval van land- en bosbouw - plantaardig afval van de levensmiddelenindustrie - vezelachtig plantaardig afval, afkomstig van de productie van ruwe pulp en van de productie van papier uit pulp, dat op de plaats van productie wordt meeverbrand en waarvan de vrijgekomen energie wordt teruggewonnen - kurkafval - onbehandeld houtafval,met een nominaal thermisch vermogen van:
1° tot en met 5 MW | 2 | ,O,T
2° meer dan 5 MW | 1 | M,O,T | B | M2
2° | niet-verontreinigd behandeld houtafval, met een nominaal thermisch vermogen van:
1° tot en met 5 MW | 2 | M,O,T
2° meer dan 5 MW | 1 | M,O,T | B | M2
b) | verontreinigd behandeld houtafval | 1 | M,O,T | B | M2 | A
c) | afgewerkte olie | 1 | M,O,T | B | M2 | A
d) | […]
e) | niet-gevaarlijke huishoudelijke afvalstoffen | 1 | M,O,T | B | M2 | A
f) | niet-gevaarlijke bedrijfsafvalstoffen die vergelijkbaar zijn met huishoudelijke afvalstoffen | 1 | M,O,T | B | M2 | A
g) | vast niet-risicohoudend medisch afval | 1 | G,M,O,T | B | M2
h) | risicohoudend medisch afval en vloeibaar en pasteus niet-risicohoudend medisch afval | 1 | G,M,O,T | A | M2 | A
i) | krengen in dierencrematoria | 1 | G,M,O,T
j) | andere niet-gevaarlijke afvalstoffen | 1 | M,O,T | B | M2 | A
k) | andere gevaarlijke afvalstoffen | 1 | M,O,T | A | M2 | A
l) | dierlijk afval, met uitzondering van krengen in dierencrematoria | 1 | G,M,O,T | B | M2 | A
m) | waterzuiveringsslib | 1 | M,O,T | B | M2 | A
Art. Rubriek 2.3.4.2. tot 3.7. (vanaf 2026-11-03)
2.3.4.2. | opslag en meeverbranding van:
```

### flemish-vlarem-ii-1995 p-c2e5a875ecacf82f577f2af0 (cited by lk-bbe07675-b935-4698-8625-d16b68fe8b43)

```text
a) | biomassa-afval :
1° | - plantaardig afval van land- en bosbouw - plantaardig afval van de levensmiddelenindustrie - vezelachtig plantaardig afval, afkomstig van de productie van ruwe pulp en van de productie van papier uit pulp, dat op de plaats van productie wordt meeverbrand en waarvan de vrijgekomen energie wordt teruggewonnen - kurkafval onbehandeld houtafval, met een nominaal thermisch vermogen van:
1° tot en met 5 MW | 2 | O,T
2° meer dan 5 MW | 1 | M,O,T | B | M2
2° | niet-verontreinigd behandeld houtafval, met een nominaal thermisch vermogen van:
1° tot en met 5 MW | 2 | M,O,T
2° meer dan 5 MW | 1 | M,O,T | B | M2
b) | verontreinigd behandeld houtafval | 1 | M,O,T | B | M2 | A
c) | afgewerkte olie | 1 | M,O,T | B | M2 | A
d) | andere niet-gevaarlijke afvalstoffen | 1 | M,O,T | B | M2 | A
e) | andere gevaarlijke afvalstoffen | 1 | M,O,T | A | M2 | A
f) | dierlijk afval, met uitzondering van krengen in dierencrematoria | 1 | G,M,O,T | | | A
g) | Waterzuiveringsslib | 1 | M,O,T | B | M2 | A
2.3.4.3. | experimentele verbranding of meeverbranding waar minder dan 50 ton afval per jaar wordt verbrand of meeverbrand. Als minder dan 50 ton afval per jaar wordt verbrand of meeverbrand, zijn de rubrieken 2.3.4.1 of 2.3.4.2 niet van toepassing. Als meer dan 50 ton afval per jaar wordt verbrand of meeverbrand, wordt de inrichting ingedeeld onder 2.3.4.1 of 2.3.4.2. | 1 | M,O,T | B | M2
2.3.4.4. | installaties voor het verbranden van stedelijk afval, met een totaal nominaal thermisch ingangsvermogen van meer dan 20 MW | 1 | Yk | | M1
2.3.5. | opslag en reiniging van metalen recipiënten door uitbranden | 1 | M,O,T | B | M2 | B
2.3.6. | andere stortplaatsen dan de stortplaatsen, vermeld in rubriek 2.3.7, van: Het rechtstreeks terugstorten op de plaats van ontginning, van materialen of stoffen in hun natuurlijke staat, voor zover ze afkomstig zijn van geologische afzettingen die tot het tertiare of het kwartaire tijdperk behoren (zand-, klei-, leem-, mergel- en grindafzettingen) is geen stortactiviteit.
a) | categorie 3: stortplaats voor inerte afvalstoffen
1° | stortplaats voor inerte afvalstoffen | 1 | O,W | B | M2 | A
2° | monostortplaats voor inerte afvalstoffen | 1 | O,W | B | M2 | A
```

### flemish-vlarem-ii-1995 p-cce8b40abf008f8f3e1456a2 (context by lk-bbe07675-b935-4698-8625-d16b68fe8b43)

```text
b) | categorie 2: stortplaats voor niet-gevaarlijke afvalstoffen
1° | stortplaats voor gemengde niet-gevaarlijke huishoudelijke vaste afvalstoffen met hoog gehalte aan organisch/bioafbreekbaar en anorganisch afval | 1 | G,O,W | A | M2 | B
2° | stortplaats voor voornamelijk organisch niet-gevaarlijke afvalstoffen | 1 | G,O,W | A | M2 | B
3° | stortplaats voor anorganische niet-gevaarlijke afvalstoffen met laag organisch/bioafbreekbaar gehalte | 1 | G,O,W | A | M2 | B
4° | monostortplaats voor andere niet-gevaarlijke afvalstoffen dan inerte afvalstoffen | 1 | G,O,W | A | M2 | B
5° | stortplaats voor niet-gevaarlijke afvalstoffen van iedere andere oorsprong die voldoen aan de criteria voor de aanvaarding van afvalstoffen op stortplaatsen voor niet-gevaarlijk afval (criteria: zie afdeling 5.2.4 van dit besluit) | 1 | G,O,W | A | M2 | B
6° | stortplaats voor stabiele, niet-reactieve gevaarlijke afvalstoffen (bijvoorbeeld verharde of verglaasde afvalstoffen) met een uitlooggedrag dat gelijkwaardig is aan dat van de niet-gevaarlijke afvalstoffen, vermeld in 5°, die voldoen aan de relevante aanvaardingscriteria (criteria: zie afdeling 5.2.4 van dit besluit) Die gevaarlijke afvalstoffen worden niet gestort in cellen die voor biologisch afbreekbare niet-gevaarlijke afvalstoffen bestemd zijn. | 1 | G,O,W | A | M2 | B
c) | categorie 1: stortplaats voor gevaarlijke afvalstoffen
1° | stortplaats voor gevaarlijke afvalstoffen die voldoen aan de criteria voor de aanvaarding van afvalstoffen op stortplaatsen voor gevaarlijke afvalstoffen (criteria: zie afdeling 5.2.4 van dit besluit) | 1 | G,O,W | A | M2 | B
2° | monostortplaats voor gevaarlijke afvalstoffen | 1 | G,O,W | A | M2 | B
3° | monostortplaatsen voor gevaarlijke afvalstoffen die bestaan uit asbestcement of andere asbesthoudende bouwmaterialen waarin asbest in gebonden vorm aanwezig is | 1 | G,O,W | B | M2 | B
4° | ondergrondse opslagplaats voor gevaarlijke afvalstoffen | 1 | N,G,O,W | B | M2 | B
2.3.7. | opslag en behandeling van bagger- of ruimingsspecie die niet voldoet aan de bepalingen voor het gebruik van bodemmaterialen, vermeld in het Bodemdecreet van 27 oktober 2006 en het VLAREBO-besluit van 14 december 2007 Uitzondering : De tijdelijke oeverdeponie bij de ontwatering van bagger- of ruimingsspecie of bij noodruiming die wordt uitgevoerd overeenkomstig de procedure voor tijdelijke oeverdeponie bij de ontwatering van bagger- of ruimingsspecie, respectievelijk de procedure voor tijdelijke oeverdeponie bij noodruiming van bagger- of ruimingsspecie, vermeld in het VLAREBO-besluit van 14 december 2007, is niet vergunningsplichtig en is dus niet ingedeeld in deze rubriek.
a) | monostortplaatsen voor bagger- of ruimingsspecie | 1 | N,O,W | B | M2 | A
b) | terugstorten van bagger- of ruimingsspecie in de waterloop waaruit ze afkomstig is | 2 | O,T
c) | opslag van bagger- of ruimingsspecie in afwachting van behandeling | 2 | O,T | | | A
d) | mechanische, fysisch-chemische of biologische behandeling van bagger- of ruimingsspecie | 2 | O,T | | | A
2.3.8. | […]
2.3.9. | ...
2.3.10. | […]
```

### flemish-vlarem-ii-1995 p-c4bee0f9e7e53cc4cea14e48 (context by lk-bbe07675-b935-4698-8625-d16b68fe8b43)

```text
§3. Als een installatie een belangrijke wijziging ondergaat, of als een installatie na een belangrijke wijziging voor het eerst onder de bepalingen van dit hoofdstuk valt, of als voor een wijziging een nieuwe vergunning moet worden verleend overeenkomstig de bepalingen van het decreet van 25 april 2014, gelden voor het deel van de installatie dat de belangrijke wijziging ondergaat, de voorwaarden voor nieuwe installaties.
Art. Toelichting (vanaf 2026-11-03)
BIJLAGE 1.
INDELINGSLIJST
Lijst, vastgesteld overeenkomstig artikel 5.2.1, §1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, die bestaat uit rubrieken die een omschrijving omvatten van de inrichtingen en activiteiten waarvan de exploitatie ernstige risico’s of hinder voor de mens en het milieu kunnen inhouden.
De inrichtingen en activiteiten die opgenomen zijn in deze lijst, worden als hinderlijk ingedeeld in drie klassen, aangegeven in de derde kolom van de onderstaande tabel. De inrichtingen of activiteiten van de eerste klasse brengen de grootste risico’s of hinder mee. De inrichtingen of activiteiten van de derde klasse brengen de minste risico’s of hinder mee.
De drempelwaarden, vermeld in de indelingslijst, hebben in het algemeen betrekking op de productiecapaciteit of op het vermogen. Als een exploitant in dezelfde ingedeelde inrichting of activiteit op een bepaalde locatie verscheidene inrichtingen of activiteiten van dezelfde rubriek verricht, worden de capaciteiten van de inrichtingen of activiteiten bij elkaar opgeteld.
Onderzoeksactiviteiten, ontwikkelingsactiviteiten of het testen van nieuwe producten en processen worden geacht niet ingedeeld te zijn:
1° onder een rubriek met de vermelding X of Y;
2° onder de rubriek 59.
Verklaring van de symbolen die gebruikt worden in kolom 4 tot en met 7:
Kolom 4 "opmerkingen"
E =inrichtingof activiteit waarvoor het Vlaams Energie- en Klimaatagentschap advies verstrekt
G = inrichting of activiteit waarvoor het Departement Zorg, advies verstrekt
M = inrichting of activiteit waarvoor de entiteit van de Vlaamse Milieumaatschappij, bevoegd voor advisering over het afvalwater of voor advisering over lucht, advies verstrekt
O = inrichting of activiteit waarvoor de Openbare Vlaamse Afvalstoffenmaatschappij advies verstrekt
T = inrichting of activiteit waarvoor een tijdelijke vergunning kan worden verkregen
W = inrichting of activiteit waarvoor de entiteit van de Vlaamse Milieumaatschappij, bevoegd voor advisering grondwater, advies verstrekt
N = inrichting of activiteit waarvoor de afdeling, bevoegd voor natuurlijke rijkdommen, advies verstrekt
X = GPBV-installatie als vermeld in artikel 5.1.1, 6°, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid
```

### flemish-vlarem-ii-1995 p-37b7a3974f7eb33e52dd0c1d (cited by lk-bbe07675-b935-4698-8625-d16b68fe8b43)

```text
Y = een BKG-installatie als vermeld in artikel 49, tweede lid, van het besluit van de Vlaamse Regering van 27 november 2015 tot uitvoering van het decreet van 25 april 2014 betreffende de omgevingsvergunning. Als blijkt dat een Y-rubriek van toepassing is, behoren alle eenheden waarin brandstoffen worden verbrand, met uitzondering van eenheden voor de verbranding van gevaarlijke afvalstoffen of stedelijk afval, tot de BKG-installatie. Onder verbranden wordt het oxideren van brandstoffen, ongeacht de wijze waarop de warmte, de elektrische of de mechanische energie die tijdens dat proces vrijkomt wordt gebruikt, en andere rechtstreeks daarmee verband houdende activiteiten, met inbegrip van rookgasreiniging, verstaan.
De subindexen hebben betrekking op het soort broeikasgas waarvoor de verplichtingen, vermeld in titel II van het VLAREM, gelden:
a) Yk heeft betrekking op de emissies van koolstofdioxide (CO2);
b) Ym heeft betrekking op de emissies van methaan (CH4);
c) Yd heeft betrekking op de emissies van distikstofoxide (N2O);
d) Yf heeft betrekking op de emissies van fluorkoolwaterstoffen (HFK’s);
e) Yp heeft betrekking op de emissies van perfluorkoolstoffen (PFK’s);
f) Yz heeft betrekking op de emissies van zwavelhexafluoride (SF6).
Installaties waarbij in de voorbije vijfjarige periode, als vermeld in artikel 11, lid 1, tweede alinea van de Richtlijn 2003/87/EG van het Europees Parlement en de Raad, gemiddeld meer dan 95% van de totale gemiddelde broeikasgasemissies bestaat uit emissies als gevolg van de verbranding van biomassa die voldoet aan de criteria die zijn vastgesteld op grond van artikel 14 van de Richtlijn 2003/87/EG van het Europees Parlement en de Raad , worden geacht niet ingedeeld te zijn met de vermelding Y. Het voldoen aan deze criteria wordt aangetoond door een bewijs van duurzaamheid als vermeld in artikel 4.10.1.5, §2bis, eerste lid, of voor biomassa die wordt gebruikt van 1 januari 2026 tot en met 31 december 2026 als vermeld in artikel 4.10.1.5, §2bis, tweede lid.
Rubrieken, aangeduid met de letter Y, kunnen overlappen met andere rubrieken.
Als het totale nominaal thermisch ingangsvermogen van een installatie wordt berekend met betrekking tot een rubriek die aangeduid is met de vermelding Y, wordt het nominaal thermisch ingangsvermogen van alle technische eenheden die deel uitmaken van de installatie en waarin brandstoffen worden verbrand, bij elkaar opgeteld. Die eenheden kunnen onder andere alle soorten stook- of verwarmingsketels, branders, turbines, verwarmingstoestellen, (smelt)ovens, verbrandingsovens, gloeiovens, draai- of keramiekovens, droog- en bakovens, drogers, motoren, brandstofcellen, chemische looping-verbrandingseenheden, fakkels en thermische of katalytische naverbranders omvatten. Eenheden met een nominaal thermisch ingangsvermogen van minder dan 3 MW en eenheden waarbij in de voorbije vijfjarige periode, als vermeld in artikel 11, lid 1, tweede alinea van de Richtlijn 2003/87/EG van het Europees Parlement en de Raad, gemiddeld meer dan 95% van de totale gemiddelde broeikasgasemissies bestaat uit emissies als gevolg van de verbranding van biomassa die voldoet aan de criteria die zijn vastgesteld op grond van artikel 14 van de Richtlijn 2003/87/EG van het Europees Parlement en de Raad, worden bij de berekening buiten beschouwing gelaten.
Biomassa wordt onder deze hoofding steeds geïnterpreteerd als biomassa die voldoet aan de criteria die zijn vastgesteld op grond van artikel 14 van de Richtlijn 2003/87/EG van het Europees Parlement en de Raad.
Kolom 5 "coördinator"
A = inrichting of activiteit waarvoor overeenkomstig dit besluit een milieucoördinator van het eerste niveau moet worden aangesteld
B = inrichting of activiteit waarvoor overeenkomstig dit besluit een milieucoördinator van het tweede niveau moet worden aangesteld
N = inrichting of activiteit waarvoor overeenkomstig dit besluit vrijstelling is verleend van de verplichting tot aanstelling van een milieucoördinator
Kolom 6 "milieubeheersystemen"
M1 = inrichting of activiteit waarvoor de exploitant conform artikel 3.3.2 van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid verplicht is om een milieubeheersysteem toe te passen dat gecontroleerd is door een externe auditor
M2 = inrichting of activiteit waarvoor de exploitant conform artikel 3.3.2 van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid verplicht is om een milieubeheersysteem toe te passen
Kolom 7 “VLAREBO”
```

### flemish-vlarem-ii-1995 p-fb9d2ac2e18bdd79802a42e4 (context by lk-bbe07675-b935-4698-8625-d16b68fe8b43)

```text
De onderstaande symbolen zijn gekozen ter uitvoering van het decreet van 27 oktober 2006 betreffende de bodemsanering en de bodembescherming (Bodemdecreet) en het besluit van de Vlaamse Regering van 14 december 2007 betreffende de bodemsanering en de bodembescherming (VLAREBO).
O = inrichting of activiteit waarvoor conform het Bodemdecreet en het VLAREBO een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement
A = inrichting of activiteit waarvoor conform het Bodemdecreet en het VLAREBO een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar
B = inrichting of activiteit waarvoor conform het Bodemdecreet en het VLAREBO een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar
S = inrichting of activiteit waarvoor conform artikel 33bis van het Bodemdecreet en artikel 17 van het decreet van 25 mei 2012 tot wijziging van het decreet van 28 juni 1985 betreffende de milieuvergunning, het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid en het decreet van 27 oktober 2006 betreffende de bodemsanering en de bodembescherming met het oog op de omzetting van de Richtlijn 2010/75/EU van het Europees Parlement en de Raad van 24 november 2010 inzake industriële emissies (geïntegreerde preventie en bestrijding van verontreiniging), de exploitant onder leiding van een bodemsaneringsdeskundige een oriënterend bodemonderzoek uitvoert en het verslag ervan aan de OVAM bezorgt op het volgende tijdstip:
1° als het gaat om een inrichting waarvoor de milieuvergunningsaanvraag bij de vergunningverlenende overheid wordt ingediend en de inrichting in gebruik genomen wordt op of na 20 september 2013: vóór de milieuvergunningsaanvraag bij de vergunningverlenende overheid wordt ingediend;
2° als het gaat om een inrichting waarvoor de milieuvergunningsaanvraag bij de vergunningverlenende overheid is ingediend en de inrichting in gebruik genomen is vóór 20 september 2013, of als het gaat om een inrichting waarvoor de milieuvergunningsaanvraag bij de vergunningverlenende overheid na 6 januari 2013 en vóór 20 september 2013 is ingediend en de inrichting in gebruik genomen wordt op of na 20 september 2013: vóór 7 januari 2014. In afwijking daarvan is het oriënterend bodemonderzoek verplicht vóór 7 juli 2015 als het gaat om een inrichting die ingedeeld is onder een van de volgende rubrieken:
a) 2.4.1 en 2.4.2 voor activiteiten die niet vallen onder rubriek 2.2.4.g), 2.2.7, 2.3.4.4, 2.3.8, 2.3.9.b) en c) en 2.3.10, zoals geldig vóór 20 september 2013;
b) 2.4.3.a), iii) tot en met v);
c) 2.4.3.b);
d) 2.4.5;
e) 2.4.6;
f) 3.6.7;
g)19.4.4°;
h) 20.1.3.b);
i) 5.5 voor activiteiten betreffende productie door biologische omzetting;
j) 7.11 voor activiteiten betreffende productie door biologische omzetting;
k) 43.3.2°. voor activiteiten met een nominaal thermisch ingangsvermogen van 50 MW of meer;
3° als het gaat om een inrichting waarvoor de milieuvergunningsaanvraag vóór 7 januari 2013 bij de vergunningverlenende overheid is ingediend en de inrichting nog niet in gebruik genomen is op 20 september 2013: vóór de inrichting in gebruik genomen wordt.
A*= inrichting of activiteit waarvoor:
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-92aed85c975801910d0c3d5c (context by lk-dfab9e5d-a879-477a-96cd-3585ea3241a5)

```text
§5. De milieucoördinator heeft drie jaar voorafgaand aan de aanstelling geen strafrechtelijke veroordeling opgelopen voor overtredingen die verband houden met de uitvoering van de taken van de milieucoördinator.
De milieucoördinator oefent in de hoedanigheid van overheidspersoneel geen adviserende, toezichthoudende of beslissende functie uit die betrekking kan hebben op de aanstelling of taken als milieucoördinator. Dat geldt niet voor werknemers van een vereniging van gemeenten met betrekking tot ingedeelde inrichtingen of activiteiten die geëxploiteerd worden door de gemeenten die bij die vereniging aangesloten zijn, of door een instelling die of bestuur dat onder die gemeenten ressorteert.
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-6c3cb87c9dc7cd0267fd6008 (cited by lk-dfab9e5d-a879-477a-96cd-3585ea3241a5)

```text
§6. Als de milieucoördinator een werknemer is van de exploitant, beschikt die voor de uitvoering van de taken als milieucoördinator over een verzekering burgerrechtelijke aansprakelijkheid. De exploitant neemt de kosten van de verzekering burgerrechtelijke aansprakelijkheid voor eigen rekening.
Als de milieucoördinator geen werknemer is van de exploitant, beschikt die over een verzekering burgerrechtelijke aansprakelijkheid, inclusief beroepsaansprakelijkheid.
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-4dd1354f5f6240e667e752e2 (context by lk-dfab9e5d-a879-477a-96cd-3585ea3241a5)

```text
§7. De milieucoördinator past de normen en codes van goede praktijk toe die voor de uitvoering van de taken in het Vlaamse Gewest van toepassing zijn.
De documenten die de milieucoördinator aflevert, zijn voldoende duidelijk en uitgebreid zodat het uit de lezing ervan mogelijk is om minstens na te gaan of aan de reglementaire voorschriften is voldaan. De verslagen van de trimestriële controles en de jaarverslagen worden ondertekend door de milieucoördinator.
Het is de milieucoördinator verboden vertrouwelijke gegevens kenbaar te maken aan derden, zelfs na het beëindigen van de functie, waarvan die ten gevolge van de opdrachten kennis heeft gekregen.
De milieucoördinator voert de taken kwalitatief goed uit. De milieucoördinator neemt daarbij een objectieve en onafhankelijke houding aan.
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-715f6ec62930308a40fbe6e4 (context by lk-ef8e8038-e9f7-4572-aff7-cbf1a3f86c8c)

```text
Art. 4.1.9.3.3. De exploitant voert jaarlijks een deskundige, onafhankelijke en objectieve beoordeling uit van het milieubeheersysteem. Deze beoordeling gebeurt aan de hand van het jaarlijkse verslag van de milieucoördinator, vermeld in artikel 4.1.9.2.3, §3.
Voor een ingedeelde inrichting of activiteit met een inrichting of activiteit die in de zesde kolom van de indelingslijst met de code M1 is aangeduid, vindt de beoordeling, vermeld in het eerst lid, voor het eerst uiterlijk plaats in 2028.
Voor een ingedeelde inrichting of activiteit met een inrichting of activiteit die in de zesde kolom van de indelingslijst met de code M2 is aangeduid, vindt de beoordeling, vermeld in het eerste lid, voor het eerst uiterlijk plaats in 2029.
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-32a36c8c864e229a3cbf978c (cited by lk-ef8e8038-e9f7-4572-aff7-cbf1a3f86c8c)

```text
Art. 4.1.9.3.4. §1. Het milieubeheersysteem van een inrichting of activiteit met een inrichting of activiteit die in de zesde kolom van de indelingslijst met de code M1 is aangeduid, wordt ten minste driejaarlijks en voor het eerst uiterlijk op 1 juli 2027 onderworpen aan een externe audit.
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-de873ac9a6863cdfaed9b2b3 (cited by lk-ef8e8038-e9f7-4572-aff7-cbf1a3f86c8c)

```text
§2. De externe audit, vermeld in paragraaf 1, gaat na of het milieubeheersysteem en de uitvoering ervan conform artikel 4.1.9.3.2 is en, in voorkomend geval, conform artikel 2.4.1 van titel III van het VLAREM van 16 mei 2014.
De externe auditor is een van de volgende instanties of personen:
1° een conformiteitsbeoordelingsinstantie die overeenkomstig Verordening (EG) nr. 765/2008 van het Europees Parlement en de Raad van 9 juli 2008 tot vaststelling van de eisen inzake accreditatie en markttoezicht betreffende het verhandelen van producten en tot intrekking van Verordening (EEG) nr. 339/93, is geaccrediteerd als certificatie-instelling voor managementsystemen;
2° een natuurlijke of rechtspersoon die overeenkomstig artikel 2, lid 20, van Verordening (EG) nr. 1221/2009 van het Europees Parlement en de Raad van 25 november 2009 inzake de vrijwillige deelneming van organisaties aan een communautair milieubeheer- en milieuauditsysteem (EMAS), tot intrekking van Verordening (EG) nr. 761/2001 en van de Beschikkingen 2001/681/EG en 2006/193/EG van de Commissie een vergunning als milieuverificateur heeft verkregen.
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-5236ee39aa5ceed87a2df75f (cited by lk-ef8e8038-e9f7-4572-aff7-cbf1a3f86c8c)

```text
Art. 4.1.9.3.5. De exploitant van een ingedeelde inrichting of activiteit met een inrichting of activiteit die in de zesde kolom van de indelingslijst met de code M1 is aangeduid, rapporteert jaarlijks in het milieujaarverslag, vermeld in afdeling 4.1.8 over de vorderingen bij de verwezenlijking van de milieubeleidsdoelstellingen, vermeld in artikel 4.1.9.3.2.
Onderafdeling 4.1.9.4. EMAS-registratie
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-1e6806025bfe1e9c1da96a6a (context by lk-ef8e8038-e9f7-4572-aff7-cbf1a3f86c8c)

```text
Art. 4.1.9.4.1. Voor de toepassing in het Vlaamse Gewest van de EMAS-verordening van 25 november 2009, en rekening houdend met het samenwerkingsakkoord van 12 mei 2017 tussen de Federale Staat, het Vlaams Gewest, het Waals Gewest en het Brussels Hoofdstedelijke Gewest betreffende de uitvoering van deze verordening wordt voor het Vlaamse Gewest het Departement Omgeving aangewezen als bevoegde instantie die belast is met de registratie van de organisaties, de weigering en de vernieuwing van de registraties, de inschrijving, schorsing of schrapping van de organisaties uit het register, alsook met de toepassing van de voorschriften voor het registratieproces, vermeld in artikel 12 van de vermelde verordening, en de uitvoering van alle overige opdrachten die ingevolge de vermelde verordening van de bevoegde instantie worden verwacht.
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-c5248df489af2d1375c21406 (context by lk-ef8e8038-e9f7-4572-aff7-cbf1a3f86c8c)

```text
| | 3° | a) | meer dan 1000 kW, als de inrichting volledig in een industriegebied ligt | 1 | M | A | M2 | A
| | | b) | meer dan 500 kW, als de inrichting volledig of gedeeltelijk in een ander gebied dan industriegebied ligt | 1 | M | A | M2 | A
| c) | vervaardigen van papier op basis van oud papier (meer dan 60%) met een geïnstalleerde totale drijfkracht van:
| | 1° | a) | 5 kW tot en met 200 kW, als de inrichting volledig in een industriegebied ligt | 3 | | | | O
| | | b) | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk in een ander gebied dan industriegebied ligt | 3 | | | | O
| | 2° | a) | meer dan 200 kW tot en met 1000 kW, als de inrichting volledig in een industriegebied ligt | 2 | | | | A
| | | b) | meer dan 100 kW tot en met 500 kW, als de inrichting volledig of gedeeltelijk in een ander gebied dan industriegebied ligt | 2 | | | | A
| | 3° | a) | meer dan 1000 kW, als de inrichting volledig in een industriegebied ligt | 1 | M | A | M2 | A
| | | b) | meer dan 500 kW, als de inrichting volledig of gedeeltelijk in een ander gebied dan industriegebied ligt | 1 | M | A | M2 | A
| d) | vervaardigen van speciaal papier en karton, met een geïnstalleerde totale drijfkracht van:
| | 1° | a) | 5 kW tot en met 200 kW, als de inrichting volledig in een industriegebied ligt | 3 | | | | O
| | | b) | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk in een ander gebied dan industriegebied ligt | 3 | | | | O
| | 2° | a) | meer dan 200 kW tot en met 1000 kW, als de inrichting volledig in een industriegebied ligt | 2 | | | | A
| | | b) | meer dan 100 kW tot en met 500 kW, als de inrichting volledig of gedeeltelijk in een ander gebied dan industriegebied ligt | 2 | | | | A
| | 3° | a) | meer dan 1000 kW, als de inrichting volledig in een industriegebied ligt | 1 | M | A | M2 | A
| | - | b) | meer dan 500 kW, als de inrichting volledig of gedeeltelijk in een ander gebied dan industriegebied ligt | 1 | M | A | M2 | A
| e) | de fabricage, in industriële installaties, van papier of karton met een productiecapaciteit van meer dan 20 ton per dag (Er kan overlapping zijn met rubriek a) tot en met d).) | 1 | E,M,X,Yk | A | M1 | O,S
”;
154° in rubriek 34.1, 3°, a) en b), wordt in kolom 6 de letter “P” vervangen door de code “M2”;
155° in rubriek 34.2, 3°, a) en b), wordt in kolom 6 de letter “P” vervangen door de code “M2”;
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-05130386804cfc4eac28da1d (cited by lk-ef8e8038-e9f7-4572-aff7-cbf1a3f86c8c)

```text
156° in rubriek 36.1 en 36.2 wordt in kolom 6 de letter “P” vervangen door de code “M2”;
157° rubriek 36.3, 2°, wordt opgeheven;
158° in rubriek 38.1 wordt aan kolom 6 de code “M2” toegevoegd;
159° in rubriek 39.5, 2°, wordt aan kolom 6 de code “M2” toegevoegd;
160° in rubriek 41.3, 3°, a) en b), wordt in kolom 6 de letter “P” vervangen door de code “M2”;
161° in rubriek 41.4, 3°, a) en b), wordt in kolom 6 de letter “P” vervangen door de code “M2”;
162° in rubriek 41.7 wordt in kolom 6 de letter “P” vervangen door de code “M2”;
163° in rubriek 41.9, 3°, a) en b), wordt in kolom 6 de letter “P” vervangen door de code “M2”;
164° in rubriek 41.10 wordt in kolom 2 tussen de woorden “of het verven” en de woorden “van textielvezels” de woorden “of afwerken” ingevoegd en wordt in kolom 6 de letter “P” vervangen door de code “M1”;
165° rubriek 41.11 wordt opgeheven;
166° in rubriek 42.1 wordt in kolom 6 de letter “P” vervangen door de code “M2”;
167° in rubriek 42.2.1 wordt in kolom 6 de letter “P” vervangen door de code “M2”;
168° in rubriek 42.2.2 wordt in kolom 6 de letter “P” vervangen door de code “M1”;
169° in rubriek 42.5 wordt aan kolom 6 de code “M2” toegevoegd;
170° in rubriek 43.1, 3°, wordt in kolom 6 de letter “P” vervangen door de code “M2”;
171° in rubriek 43.3, 1°, wordt in kolom 6 de letter “P” vervangen door de code “M2”;
172° in rubriek 43.3, 2°, wordt in kolom 6 de letter “P” vervangen door de code “M1”;
173° in rubriek 43.4 wordt aan kolom 6 de code “M1” toegevoegd;
174° in rubriek 44.1 wordt in kolom 6 de letter “P” vervangen door de code “M2”;
175° in rubriek 44.2, 3° a) en b), wordt in kolom 6 de letter “P” vervangen door de code “M2”;
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-80a4412a3e8a5f147a7c178e (context by lk-ef8e8038-e9f7-4572-aff7-cbf1a3f86c8c)

```text
176° rubriek 45.1 wordt vervangen door wat volgt:
“
45.1. | De exploitatie van slachthuizen:
| a) | voor andere slachtdieren dan de slachtdieren, vermeld in b)
| | 1) | met een productiecapaciteit van maximaal 5 ton per dag geslachte dieren | 2 | G
| | 2) | met een productiecapaciteit van meer dan 5 ton tot en met 50 ton per dag geslachte dieren | 1 | G | B | M2 | O
| b) | voor pluimvee en konijnen:
| | 1° vanaf 100 tot en met 1000 dieren per dag | 2 | G
| | 2° meer dan 1000 dieren per dag | 1 | G | B | M2 | O
| c) | rituele slachtingen in het kader van godsdienstbeleving | 3
| d) | met een productiecapaciteit van meer dan 50 ton per dag geslachte dieren. Er kan overlapping zijn met b) en c). | 1 | G,M,X | A | M1 | O,S
”;
177° in rubriek 45.2, 3°, a) en b), wordt in kolom 6 de letter “P” vervangen door de code “M2”;
178° in rubriek 45.3, 3°, a) en b), wordt in kolom 6 de letter “P” vervangen door de code “M2”;
179° in rubriek 45.4 wordt in kolom 6 de letter “P” telkens vervangen door de code “M2”;
180° in rubriek 45.5, wordt in kolom 6 de letter “P” telkens vervangen door de code “M2”;
181° rubriek 45.6, a), 3°, wordt vervangen door wat volgt:
“
| | 3° | a) | meer dan 1000 kW, als de inrichting volledig in een industriegebied ligt | 1 | | B | M2
| | | b) | meer dan 500 kW, als de inrichting volledig of gedeeltelijk in een ander gebied dan industriegebied ligt | 1 | | B | M2
```

### flemish-vlarem-ii-1995 p-865393b7d344774e52d9f749 (context by lk-ef8e8038-e9f7-4572-aff7-cbf1a3f86c8c)

```text
42.1. | automobielfabrieken en assemblagebedrijven en fabrieken van automobielmotoren (transportmiddelen, zoals personenwagens, autobussen, tractoren, opleggers) | 1 | M | B | M2 | A
42.2. | Scheepswerven
42.2.1. | Scheepswerven | 1 | M | B | M2 | A
42.2.2. | inrichtingen voor het bouwen van, en het verven of de verwijdering van verf van schepen met een capaciteit voor schepen van 100 m lang of langer opmerking: Er kan een overlapping zijn met subrubriek 42.2.1. | 1 | M | A | M1 | A
42.3. | inrichtingen voor de bouw en reparatie van luchtvaartuigen | 1 | | B | | A
42.4. | inrichtingen voor het vervaardigen en assembleren van rijwielen en motorrijwielen met een geïnstalleerde totale drijfkracht van:
1° | a) | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | 3
b) | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 3
2° | a) | meer dan 200 kW, als de inrichting volledig is gelegen in een industriegebied | 2 | | | | A
b) | meer dan 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 2 | | | | A
42.5. | Spoorwegmaterieelfabrieken | 1 | | B | M2 | A
43. | Stookinstallaties opmerking: Stookinstallaties waarin afvalstoffen worden verwerkt of worden verbrand, zijn zowel ingedeeld in rubriek 2.3.4 als in 43.
43.1. | het stoken in installaties, met uitzondering van stationaire motoren en gasturbines, met een totaal nominaal thermisch ingangsvermogen van: opmerkingen:
1° | a) | 300 kW tot en met 2000 kW, als de inrichting volledig gelegen is in een industriegebied en gestookt wordt met vloeibare brandstoffen, aardgas of vloeibaar gemaakt gas | 3
b) | 300 kW tot en met 2000 kW, als de inrichting volledig of gedeeltelijk gelegen is in een ander gebied dan industriegebied en gestookt wordt met aardgas | 3
c) | 300 kW tot en met 500 kW in de andere gevallen dan de gevallen, vermeld in a) en b) | 3
2° | a) | meer dan 2000 kW tot en met 5000 kW, als het een inrichting betreft als vermeld in 1°, a) of b) | 2
b) | meer dan 500 kW tot en met 5000 kW, als het een inrichting betreft als vermeld in 1°, c) | 2
3° | meer dan 5000 kW | 1 | M | B | M2 | A
43.2. | […]
```

### flemish-vlarem-ii-1995 p-e1fe4bcb45eb84aa382d5bc3 (cited by lk-ef8e8038-e9f7-4572-aff7-cbf1a3f86c8c)

```text
43.3. | het stoken in installaties, inclusief stationaire motoren en gasturbines, met een totaal nominaal thermisch ingangsvermogen van: opmerking: Er kan overlapping zijn met rubriek 2.3.4, 31.1, 43.1 en 43.4.
1° | meer dan 20 MW tot 50 MW | 1 | M,E | B | M2 | A
2° | 50 MW of meer | 1 | M,E,X | B | M1 | A,S
43.4. | installaties voor het verbranden van brandstof met een totaal nominaal thermisch ingangsvermogen van meer dan 20 MW, met uitzondering van installaties voor het verbranden van gevaarlijke afvalstoffen of stedelijk afval opmerking: Er kan overlapping zijn met rubriek 2.3.4, 31.1, 43.1, 43.2 en 43.3. | 1 | M, Yk | | M1 | A
44. | Vetten, wassen, oliën, paraffine, glycerine, stearine, harsen en andere niet voor voeding bestemde soortgelijke producten (zie ook rubriek 2.1.1)
44.1. | vetsmelterijen met een geïnstalleerde totale drijfkracht van:
1° | 5 kW tot en met 200 kW | 2
2° | meer dan 200 kW | 1 | M | B | M2 | A
44.2. | andere inrichtingen voor het vervaardigen of behandelen van plantaardige of dierlijke oliën en vetten, wassen, of andere niet-eetbare vetstoffen dan de inrichtingen, vermeld in rubriek 44.1, met een geïnstalleerde totale drijfkracht van:
1° | a) | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | 3
b) | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 3
2° | a) | meer dan 200 kW tot en met 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 2 | M | | | A
b) | meer dan 100 kW tot en met 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 2 | M | | | A
3° | a) | meer dan 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 1 | M | B | M2 | A
b) | meer dan 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 1 | M | B | M2 | A
44.3. | opslagplaatsen voor vetten, wassen, oliën of andere niet-eetbare vetstoffen met een capaciteit van meer dan 10 ton, met uitzondering van de opslagplaatsen, vermeld in rubriek 17 en 48 | 2 | T
45. | Voedings- en genotmiddelenindustrie (opslag, bewerking of verwerking van dierlijke en plantaardige producten)
45.1. | De exploitatie van slachthuizen:
a) | voor andere slachtdieren dan de slachtdieren, vermeld in b)
1) | met een productiecapaciteit van maximaal 5 ton per dag geslachte dieren | 2 | G
```

### flemish-vlarem-ii-1995 p-522f84e840016a5a2a340408 (context by lk-ef8e8038-e9f7-4572-aff7-cbf1a3f86c8c)

```text
2) | met een productiecapaciteit van meer dan 5 ton tot en met 50 ton per dag geslachte dieren | 1 | G | B | M2 | O
b) | voor pluimvee en konijnen:
1° vanaf 100 tot en met 1000 dieren per dag | 2 | G
2° meer dan 1000 dieren per dag | 1 | G | B | M2 | O
c) | rituele slachtingen in het kader van godsdienstbeleving | 3
d) | met een productiecapaciteit van meer dan 50 ton per dag geslachte dieren. Er kan overlapping zijn met b) en c). | 1 | G,M,X | A | M1 | O,S
45.2. | smelterijen van voedingsvetten met een geïnstalleerde totale drijfkracht van:
1° | a) | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | 3
b) | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 3
2° | a) | meer dan 200 kW tot en met 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 2 | M | | | A
b) | meer dan 100 kW tot en met 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 2 | M | | | A
3° | a) | meer dan 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 1 | M | B | M2 | A
b) | meer dan 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 1 | M | B | M2 | A
45.3. | inrichtingen voor het bereiden van voedingsvetten van plantaardige of dierlijke oorsprong: oliën, vetten, margarines, gelatine enzovoort, met een geïnstalleerde totale drijfkracht van:
1° | a) | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | 3
b) | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 3
2° | a) | meer dan 200 kW tot en met 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 2 | M | | | A
b) | meer dan 100 kW tot en met 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 2 | M | | | A
3° | a) | meer dan 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 1 | M | B | M2 | A
b) | meer dan 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 1 | M | B | M2 | A
```

