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
  "seconds": 11.0,
  "detail": "run by the remote factory executor at a26ae9f462d2fcd898539596b04f349f31d03512"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.8,
  "detail": "run by the remote factory executor at a26ae9f462d2fcd898539596b04f349f31d03512"
 }
]
```

## lk-10f91ce2-b58d-4511-916a-9551bf1ba705

- inputSha256: `27f9c3daae0ca9bd09566f149d209a032e23a4b5f08fcf69c127f49e56b48fcf`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-a0c73f3d70dcf3720ce7d447 (context), flemish-energy-decree-2009/p-7941510d17c9a4eb80cb6165 (cited), flemish-energy-decree-2009/p-8c5c2cc678f5d39ace7316be (context)

```json
{"schemaVersion":"1.1.0","id":"lk-10f91ce2-b58d-4511-916a-9551bf1ba705","kind":"obligation","title":"Transitional annual hydrogen consumer reporting","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-7941510d17c9a4eb80cb6165","versionId":"1504711","versionStart":"2024-06-13","quote":"§4. Zolang de Vlaamse Regering de verplichtingen inzake waterstof, vermeld in artikel 12.2.1, niet heeft vastgelegd, bezorgt elke verbruiker van waterstof met een verbruik op jaarbasis groter dan 18 TJ via een door het VEKA ter beschikking gesteld elektronisch formulier voor 1 april van elk jaar de volgende gegevens:"},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-7941510d17c9a4eb80cb6165","versionId":"1504711","versionStart":"2024-06-13","quote":"1° de verbruikte hoeveelheid waterstof tijdens het voorgaande kalenderjaar;"},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-7941510d17c9a4eb80cb6165","versionId":"1504711","versionStart":"2024-06-13","quote":"2° de verbruikte hoeveelheid waterstof die tijdens het voorgaande kalenderjaar werd afgenomen van elk afnamepunt voor waterstof;"},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-7941510d17c9a4eb80cb6165","versionId":"1504711","versionStart":"2024-06-13","quote":"3° de zuiverheidsgraad van de verbruikte hoeveelheid waterstof tijdens het voorgaande kalenderjaar;"},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-7941510d17c9a4eb80cb6165","versionId":"1504711","versionStart":"2024-06-13","quote":"4° de opdeling van de verbruikte hoeveelheid waterstof in energetisch en niet-energetisch verbruik tijdens het voorgaande kalenderjaar;"},{"id":"e6","sourceId":"flemish-energy-decree-2009","passageId":"p-7941510d17c9a4eb80cb6165","versionId":"1504711","versionStart":"2024-06-13","quote":"5° voor zover van toepassing en voor zover de gegevens beschikbaar zijn de verbruikte hoeveelheid waterstof die voldoet aan een van de volgende voorwaarden:"},{"id":"e7","sourceId":"flemish-energy-decree-2009","passageId":"p-7941510d17c9a4eb80cb6165","versionId":"1504711","versionStart":"2024-06-13","quote":"a) waterstof die wordt geproduceerd in aangepaste productie-installaties op basis van technologie voor de omzetting van methaan met stoom waarvoor vóór 20 november 2023 een besluit van de Europese Commissie met het oog op de toekenning van een subsidie uit hoofde van het innovatiefonds is bekendgemaakt en die een gemiddelde broeikasgasreductie van 70% op jaarbasis bereikt;"},{"id":"e8","sourceId":"flemish-energy-decree-2009","passageId":"p-7941510d17c9a4eb80cb6165","versionId":"1504711","versionStart":"2024-06-13","quote":"b) waterstof die als tussenproduct voor de productie van conventionele transportbrandstoffen en biobrandstoffen wordt gebruikt;"},{"id":"e9","sourceId":"flemish-energy-decree-2009","passageId":"p-7941510d17c9a4eb80cb6165","versionId":"1504711","versionStart":"2024-06-13","quote":"c) waterstof die wordt geproduceerd door het koolstofvrij maken van industrieel restgas en die wordt gebruikt ter vervanging van het specifieke gas waaruit zij wordt geproduceerd;"},{"id":"e10","sourceId":"flemish-energy-decree-2009","passageId":"p-7941510d17c9a4eb80cb6165","versionId":"1504711","versionStart":"2024-06-13","quote":"d) waterstof die wordt geproduceerd als bijproduct of die wordt afgeleid van bijproducten in industriële installaties."}],"actor":{"text":"Hydrogen consumer","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10"]},"action":{"text":"Submit prior-year consumption, withdrawal-point quantities, purity, energy/non-energy breakdown and applicable specified consumption categories via VEKA electronic form.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10"]},"conditions":[{"text":"Annual consumption greater than 18 TJ; Government has not yet established hydrogen obligations under article 12.2.1.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10"]}],"exceptions":[{"text":"Specified categories reported where applicable and data available.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10"]}],"timing":[{"text":"Before 1 April each year for previous calendar year.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10"]}],"quantities":[{"text":"Strictly greater than 18 TJ annual consumption.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10"]}],"limitations":["Article 15.3.5/26 assigned blocks 24–33. Verify cross-referenced provisions, actual implementing rules, operative version and actor classification. Historical dates and monetary amounts are not verified current entitlements or sanctions. Delegated authority is not automatic permission.","Archived wording only; independent legal review required. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-119de7ef-edb0-4bba-b3e9-c9c699f8fc93

- inputSha256: `f785af3c3460c64886e3a8da3180910115aeba1fdb03b2d8043863dbe402509c`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-e4ac82810b81b45132459c17 (context), flemish-energy-decree-2009/p-5ab220046569b68baec21c40 (cited), flemish-energy-decree-2009/p-0dd8b0c7c5e81b22011767ca (context)

```json
{"schemaVersion":"1.1.0","id":"lk-119de7ef-edb0-4bba-b3e9-c9c699f8fc93","kind":"prohibition","title":"EPB reporter must not solicit energy supply or compliance measures","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-5ab220046569b68baec21c40","versionId":"1312298","versionStart":"2017-03-30","quote":"Tijdens het contact met de aangifteplichtige onthoudt hij zich ervan commerciële voorstellen te doen met betrekking tot energieleveringen aan het gebouw of met betrekking tot de te realiseren maatregelen om te voldoen aan de EPB-eisen."}],"actor":{"text":"EPB reporter","evidenceIds":["e1"]},"action":{"text":"Refrain from commercial proposals about energy supply to the building or measures to achieve EPB compliance.","evidenceIds":["e1"]},"conditions":[{"text":"During contact with the declarant.","evidenceIds":["e1"]}],"limitations":["Article 11.1.6/1 §1; distinguish independent technical advice from commercial proposals.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-11d1d0ba-5602-446b-80f3-815fce998bd2

- inputSha256: `8c8619a1eecbd8f68e20861be4724bec5a39cd71ca2982cf7227d50ba44efce4`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-32b0b14fbc64615be3792dbc (context), flemish-energy-decree-2009/p-f95961eaf57a25587615715b (cited), flemish-energy-decree-2009/p-1ebc76bae98def117f7d8528 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-11d1d0ba-5602-446b-80f3-815fce998bd2","kind":"financial","title":"Energy loan default administrative fine brackets","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-f95961eaf57a25587615715b","versionId":"1540883","versionStart":"2026-03-21","quote":"§ 1. Als het VEKA vaststelt dat niet aan de verplichtingen, vastgesteld door of krachtens artikel 8.2.2, § 1, derde lid, of artikel 8.2.3, § 2, is voldaan, maant het VEKA de kredietnemer aan om binnen een gestelde termijn de betreffende verplichtingen na te leven."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-f95961eaf57a25587615715b","versionId":"1540883","versionStart":"2026-03-21","quote":"Als de kredietnemer bij het verstrijken van de termijn, vermeld in het eerste lid, in gebreke blijft, legt het VEKA de kredietnemer een administratieve geldboete op van:"},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-f95961eaf57a25587615715b","versionId":"1540883","versionStart":"2026-03-21","quote":"1° 300 euro voor een leningsbedrag tot en met 15.000 euro;"},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-f95961eaf57a25587615715b","versionId":"1540883","versionStart":"2026-03-21","quote":"2° 600 euro voor een leningsbedrag van 15.001 tot en met 30.000 euro;"},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-f95961eaf57a25587615715b","versionId":"1540883","versionStart":"2026-03-21","quote":"3° 900 euro voor een leningsbedrag van 30.001 euro tot en met 45.000 euro;"},{"id":"e6","sourceId":"flemish-energy-decree-2009","passageId":"p-f95961eaf57a25587615715b","versionId":"1540883","versionStart":"2026-03-21","quote":"4° 1200 euro voor een leningsbedrag vanaf 45.001 euro."}],"actor":{"text":"Borrower subject to obligations referenced by article 13.4.13(1).","evidenceIds":["e1"]},"action":{"text":"After VEKA notice and failure to comply, article 13.4.13(1) sets fines of EUR 300 for loan amount up to EUR 15,000, EUR 600 for EUR 15,001–30,000, EUR 900 for EUR 30,001–45,000, and EUR 1,200 from EUR 45,001.","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"limitations":["P1-011 package rq-fa5b756d52c7318f0a36359912d42929. Archived Codex versions beginning 21 March 2026; verify authentic current text and commencement.","Retain integer-euro boundary wording exactly; fractional-euro gaps require authoritative interpretation. Check articles 8.2.2 and 8.2.3 and actual loan conditions.","Independent review required. No executable rule; empty collections do not imply absence."]}
```

## lk-1227c62a-c6a1-4ad5-8109-e0618546e327

- inputSha256: `ccf01f87870766553cd6db8f835f40b4146575cfbccfaa3fe82997a1a56fb88b`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-8f59e1d969695e84931599d6 (context), flemish-energy-decree-2009/p-821cde95edd32b050da68657 (cited), flemish-energy-decree-2009/p-f0e8b18df85f5b378bf72b36 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-1227c62a-c6a1-4ad5-8109-e0618546e327","kind":"financial","title":"Purchase of injected electricity from small decentralised installations","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-821cde95edd32b050da68657","versionId":"1421904","versionStart":"2021-03-24","quote":"Voor decentrale productie-installaties met een maximaal AC-vermogen van 10 kVA die geïnstalleerd worden vanaf 1 januari 2021 moet de elektrische productie die geïnjecteerd wordt op het distributienet worden opgekocht."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-821cde95edd32b050da68657","versionId":"1421904","versionStart":"2021-03-24","quote":"Voor decentrale productie-installaties met een maximaal AC-vermogen van 10 kVA die voor 1 januari 2021 werden geïnstalleerd en waarvoor een digitale meter is geplaatst, moet de elektrische productie die geïnjecteerd wordt op het distributienet, worden opgekocht."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-821cde95edd32b050da68657","versionId":"1421904","versionStart":"2021-03-24","quote":"De Vlaamse Regering bepaalt de nadere modaliteiten, en wie tegen welke minimumvergoeding moet opkopen."}],"actor":{"text":"Purchaser to be specified by the Flemish Government","evidenceIds":["e1","e2","e3"]},"action":{"text":"Purchase electricity produced by the covered decentralised installations and injected into the distribution network.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Maximum AC capacity 10 kVA; installed from 1 January 2021, or installed before that date with a digital meter.","evidenceIds":["e1","e2","e3"]}],"quantities":[{"text":"Maximum AC capacity 10 kVA.","evidenceIds":["e1","e2","e3"]}],"limitations":["Article 15.3.5/13. Verify delegated purchasing party, minimum compensation, modalities and operative version; do not infer a guaranteed current tariff.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-124ecbbd-b8ab-4133-9eb3-8cd2ce799f2c

- inputSha256: `7518c660d5b96d2974d26619b6c07076eb7f83cad54aace26665004d3ca1e811`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-872740d7eda3b54a70223c28 (context), flemish-energy-decree-2009/p-7dd6c2660428d5ab79081b82 (cited), flemish-energy-decree-2009/p-4eadb79426f70d50695aa25c (context)

```json
{"schemaVersion":"1.1.0","id":"lk-124ecbbd-b8ab-4133-9eb3-8cd2ce799f2c","kind":"financial","title":"Supplier public-service administrative fine","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-7dd6c2660428d5ab79081b82","versionId":"1507431","versionStart":"2025-01-01","quote":"De Vlaamse Nutsregulator legt de leverancier of de warmte- of koudeleverancier voor een overtreding van de openbaredienstverplichtingen, opgelegd op basis van artikel 4.3.2, 4°, of artikel 4/1.3.2, 4°, een administratieve geldboete op die niet minder bedraagt dan 1000 euro en niet meer dan 1% van de omzet die de betrokken overtreder heeft gerealiseerd op de Vlaamse energiemarkt tijdens het afgelopen jaar."}],"actor":{"text":"Flemish Utilities Regulator","evidenceIds":["e1"]},"action":{"text":"Impose administrative fine on energy or thermal supplier for breach of specified public-service obligations.","evidenceIds":["e1"]},"conditions":[{"text":"Article 4.3.2 point 4 or article 4/1.3.2 point 4.","evidenceIds":["e1"]}],"quantities":[{"text":"Minimum EUR 1,000; maximum 1% of offender turnover in Flemish energy market during preceding year.","evidenceIds":["e1"]}],"limitations":["Article 13.3.4/1. assigned blocks 1–1. Verify cross-referenced provisions, actual implementing rules, operative version and actor classification. Historical dates and monetary amounts are not verified current entitlements or sanctions. Delegated authority is not automatic permission.","Archived wording only; independent legal review required. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-154f787d-2b46-4c3a-a0b5-c3057dc6751b

- inputSha256: `05633d007bbe877c9ddc63d627a20425d41d57b23b5dfbe10b18f0c4632bfdc6`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-5c5c3d44afc3635b8db3651c (context), flemish-energy-decree-2009/p-d5c82ed5fd442602084840ce (cited), flemish-energy-decree-2009/p-f68f775fc1403a16980687f1 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-154f787d-2b46-4c3a-a0b5-c3057dc6751b","kind":"financial","title":"Protected residential customer levy reduction","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-d5c82ed5fd442602084840ce","versionId":"1327750","versionStart":"2018-01-01","quote":"Het tarief, vermeld in artikel 14.1.2, 1°, van dit decreet, wordt verminderd tot 0,00 euro als residentiële afnemer, vermeld in artikel 14.1.1, § 2, een beschermde afnemer is als vermeld in artikel 1.1.1, § 2, 7°, van het Energiebesluit van 19 november 2010."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-d5c82ed5fd442602084840ce","versionId":"1327750","versionStart":"2018-01-01","quote":"Deze vermindering wordt toegepast pro rata temporis voor de periode dat de afnemer of het afnamepunt tot de categorieën, vermeld in het eerste lid, behoort."}],"actor":{"text":"Authority or collector applying article 14.1.2 point 1 tariff","evidenceIds":["e1","e2"]},"action":{"text":"Reduce the specified tariff to EUR 0 for qualifying protected residential customer, prorated for qualifying period.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Residential customer under article 14.1.1 §2 and protected customer under Energy Order of 19 November 2010.","evidenceIds":["e1","e2"]}],"timing":[{"text":"Pro rata temporis for qualifying period.","evidenceIds":["e1","e2"]}],"quantities":[{"text":"EUR 0 specified tariff.","evidenceIds":["e1","e2"]}],"limitations":["Article 14.1.3/1. Not an exemption from all energy charges; verify referenced definitions and current tariff.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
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

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-energy-decree-2009 p-a0c73f3d70dcf3720ce7d447 (context by lk-10f91ce2-b58d-4511-916a-9551bf1ba705)

```text
§3. Zolang de Vlaamse Regering de verplichtingen inzake waterstof, vermeld in artikel 12.2.1, niet heeft vastgelegd, bezorgt elke waterstofproducent met een productie op jaarbasis groter dan 18 TJ via een door het VEKA ter beschikking gesteld elektronisch formulier voor 1 april van elk jaar de volgende gegevens:
1° het adres van de productie-installatie;
2° de geproduceerde hoeveelheid waterstof en de productiecapaciteit tijdens het voorgaande kalenderjaar;
3° de geproduceerde hoeveelheid waterstof die tijdens het voorgaande kalenderjaar werd geïnjecteerd in elk injectiepunt voor waterstof;
4° de zuiverheidsgraad van de geproduceerde waterstof tijdens het voorgaande kalenderjaar;
5° de energiebronnen waaruit deze waterstof werd geproduceerd tijdens het voorgaande kalenderjaar;
6° de hoeveelheid waterstof geproduceerd met afvang en geologische opslag van koolstofdioxide tijdens het voorgaande kalenderjaar;
7° de hoeveelheid waterstof ter plaatse verbruikt tijdens het voorgaande kalenderjaar;
8° voor zover van toepassing de geproduceerde hoeveelheid waterstof die voldoet aan een van de volgende voorwaarden:
a) waterstof die wordt geproduceerd in aangepaste productie-installaties op basis van technologie voor de omzetting van methaan met stoom waarvoor vóór 20 november 2023 een besluit van de Europese Commissie met het oog op de toekenning van een subsidie uit hoofde van het innovatie- fonds is bekendgemaakt en die een gemiddelde broeikasgasreductie van 70% op jaarbasis bereikt;
b) voor zover de gegevens beschikbaar zijn waterstof die als tussenproduct voor de productie van conventionele transportbrandstoffen en biobrandstoffen wordt gebruikt;
c) waterstof die wordt geproduceerd door het koolstofvrij maken van industrieel restgas en die wordt gebruikt ter vervanging van het specifieke gas waaruit zij wordt geproduceerd;
d) waterstof die wordt geproduceerd als bijproduct of die wordt afgeleid van bijproducten in industriële installaties.
```

### flemish-energy-decree-2009 p-7941510d17c9a4eb80cb6165 (cited by lk-10f91ce2-b58d-4511-916a-9551bf1ba705)

```text
§4. Zolang de Vlaamse Regering de verplichtingen inzake waterstof, vermeld in artikel 12.2.1, niet heeft vastgelegd, bezorgt elke verbruiker van waterstof met een verbruik op jaarbasis groter dan 18 TJ via een door het VEKA ter beschikking gesteld elektronisch formulier voor 1 april van elk jaar de volgende gegevens:
1° de verbruikte hoeveelheid waterstof tijdens het voorgaande kalenderjaar;
2° de verbruikte hoeveelheid waterstof die tijdens het voorgaande kalenderjaar werd afgenomen van elk afnamepunt voor waterstof;
3° de zuiverheidsgraad van de verbruikte hoeveelheid waterstof tijdens het voorgaande kalenderjaar;
4° de opdeling van de verbruikte hoeveelheid waterstof in energetisch en niet-energetisch verbruik tijdens het voorgaande kalenderjaar;
5° voor zover van toepassing en voor zover de gegevens beschikbaar zijn de verbruikte hoeveelheid waterstof die voldoet aan een van de volgende voorwaarden:
a) waterstof die wordt geproduceerd in aangepaste productie-installaties op basis van technologie voor de omzetting van methaan met stoom waarvoor vóór 20 november 2023 een besluit van de Europese Commissie met het oog op de toekenning van een subsidie uit hoofde van het innovatiefonds is bekendgemaakt en die een gemiddelde broeikasgasreductie van 70% op jaarbasis bereikt;
b) waterstof die als tussenproduct voor de productie van conventionele transportbrandstoffen en biobrandstoffen wordt gebruikt;
c) waterstof die wordt geproduceerd door het koolstofvrij maken van industrieel restgas en die wordt gebruikt ter vervanging van het specifieke gas waaruit zij wordt geproduceerd;
d) waterstof die wordt geproduceerd als bijproduct of die wordt afgeleid van bijproducten in industriële installaties.
```

### flemish-energy-decree-2009 p-8c5c2cc678f5d39ace7316be (context by lk-10f91ce2-b58d-4511-916a-9551bf1ba705)

```text
...
```

### flemish-energy-decree-2009 p-e4ac82810b81b45132459c17 (context by lk-119de7ef-edb0-4bba-b3e9-c9c699f8fc93)

```text
De Vlaamse Regering legt de berekeningsmethode van de energieprestatie van een gebouw vast op basis van het algemene kader in de bijlage van de richtlijn 2010/31/EG.
De Vlaamse Regering kan daarbij bepalen dat gebouwen die gebruikmaken van innovatieve bouwconcepten of technologieën een alternatieve berekeningsmethode mogen toepassen. De Vlaamse Regering kan daarbij afwijkingen toestaan van de indieningstermijn, vermeld in artikel 11.1.8, § 1.
De Vlaamse Regering kan in het kader van de toepassing van de berekeningsmethode kwaliteitseisen en kwaliteitscontroles opleggen aan aannemers van werken en diensten en aan verslaggevers. De Vlaamse Regering kan nadere regels bepalen voor de manier waarop die eisen en controles worden uitgevoerd. De Vlaamse Regering kan eisen bepalen waaraan de personen of organisaties die de controles uitvoeren moeten voldoen.
De energieprestatie van een gebouw wordt op transparante wijze uitgedrukt.
```

### flemish-energy-decree-2009 p-5ab220046569b68baec21c40 (cited by lk-119de7ef-edb0-4bba-b3e9-c9c699f8fc93)

```text
§ 1. Voor werken en handelingen aan gebouwen waarvoor met toepassing van artikel 11.1.1, § 1, EPB-eisen gelden, stelt de aangifteplichtige voor de aanvang van de werken en handelingen een verslaggever aan.
Die verslaggever vervult zijn opdracht onafhankelijk, objectief en neutraal ten aanzien van de aangifteplichtige. Tijdens het contact met de aangifteplichtige onthoudt hij zich ervan commerciële voorstellen te doen met betrekking tot energieleveringen aan het gebouw of met betrekking tot de te realiseren maatregelen om te voldoen aan de EPB-eisen. De functie van verslaggever is onverenigbaar met het beroep van aannemer. Ieder mandaat, iedere functie of activiteit, al dan niet bezoldigd, in dienst van een aannemingsbedrijf is dan ook verboden. De verslaggever mag de als onverenigbaar aangemerkte handelingen niet rechtstreeks en evenmin onrechtstreeks of met een tussenpersoon verrichten.
```

### flemish-energy-decree-2009 p-0dd8b0c7c5e81b22011767ca (context by lk-119de7ef-edb0-4bba-b3e9-c9c699f8fc93)

```text
§ 2. Voorafgaand aan de start van de werken dient de verslaggever een berekening te maken met de maatregelen die door de architect en in voorkomend geval, de ontwerper van technische bouwsystemen zijn genomen om de EPB-eisen te halen. De verslaggever maakt de berekening op basis van de materialen en de keuzes die door de architect en de ontwerper van de technische bouwsystemen zijn gemaakt om aan de EPB-eisen te voldoen. De architect en de ontwerper van de technische bouwsystemen zijn ertoe gehouden die gegevens ter beschikking te stellen van de aangifteplichtige en de verslaggever.
Als de berekening aantoont dat het ontworpen gebouw niet zal voldoen aan de EPB-eisen, signaleert de verslaggever dat aan de aangifteplichtige en aan de architect. De verslaggever geeft hen één schriftelijk niet-bindend advies over hoe ze kunnen voldoen aan de EPB-eisen. Hij toont aan welke punten kunnen worden bijgestuurd en bakent de probleemzones af. De aangifteplichtige neemt mede op voorstel van de architect, de uiteindelijke beslissing over de maatregelen om te voldoen aan de EPB-eisen en de eventuele noodzakelijke bijsturingen.
```

### flemish-energy-decree-2009 p-32b0b14fbc64615be3792dbc (context by lk-11d1d0ba-5602-446b-80f3-815fce998bd2)

```text
§ 6. De vordering tot betaling van de administratieve geldboete verjaart na verloop van vijf jaar, te rekenen van de dag waarop ze is ontstaan. De verjaring wordt gestuit op de wijze en onder de voorwaarden die bepaald zijn bij artikel 2244 en volgende van het Burgerlijk Wetboek.
```

### flemish-energy-decree-2009 p-f95961eaf57a25587615715b (cited by lk-11d1d0ba-5602-446b-80f3-815fce998bd2)

```text
§ 1. Als het VEKA vaststelt dat niet aan de verplichtingen, vastgesteld door of krachtens artikel 8.2.2, § 1, derde lid, of artikel 8.2.3, § 2, is voldaan, maant het VEKA de kredietnemer aan om binnen een gestelde termijn de betreffende verplichtingen na te leven.
Als de kredietnemer bij het verstrijken van de termijn, vermeld in het eerste lid, in gebreke blijft, legt het VEKA de kredietnemer een administratieve geldboete op van:
1° 300 euro voor een leningsbedrag tot en met 15.000 euro;
2° 600 euro voor een leningsbedrag van 15.001 tot en met 30.000 euro;
3° 900 euro voor een leningsbedrag van 30.001 euro tot en met 45.000 euro;
4° 1200 euro voor een leningsbedrag vanaf 45.001 euro.
```

### flemish-energy-decree-2009 p-1ebc76bae98def117f7d8528 (context by lk-11d1d0ba-5602-446b-80f3-815fce998bd2)

```text
§ 2. De betrokkene wordt van de beslissing tot het opleggen van de administratieve geldboete in kennis gesteld met een aangetekende brief. De met redenen omklede kennisgeving vermeldt het bedrag van de administratieve geldboete, de bepalingen die van belang zijn en de beroepsmogelijkheid.
```

### flemish-energy-decree-2009 p-8f59e1d969695e84931599d6 (context by lk-1227c62a-c6a1-4ad5-8109-e0618546e327)

```text
§ 2. In afwijking van artikel 11.1.6/1, § 1, tweede lid, beschikken verslaggevers over een termijn tot en met 30 juni 2017 om de mandaten, functies of activiteiten die tot de onverenigbaarheid, vermeld in artikel 11.1.6/1, § 1, tweede lid, aanleiding geven neer te leggen, en om desgevallend hun statuten aan te passen. Als de verslaggever nalaat de onverenigbare mandaten of functies neer te leggen, dan kan het VEKA de erkenning intrekken.
```

### flemish-energy-decree-2009 p-821cde95edd32b050da68657 (cited by lk-1227c62a-c6a1-4ad5-8109-e0618546e327)

```text
Voor decentrale productie-installaties met een maximaal AC-vermogen van 10 kVA die geïnstalleerd worden vanaf 1 januari 2021 moet de elektrische productie die geïnjecteerd wordt op het distributienet worden opgekocht.
Voor decentrale productie-installaties met een maximaal AC-vermogen van 10 kVA die voor 1 januari 2021 werden geïnstalleerd en waarvoor een digitale meter is geplaatst, moet de elektrische productie die geïnjecteerd wordt op het distributienet, worden opgekocht.
De Vlaamse Regering bepaalt de nadere modaliteiten, en wie tegen welke minimumvergoeding moet opkopen.
```

### flemish-energy-decree-2009 p-f0e8b18df85f5b378bf72b36 (context by lk-1227c62a-c6a1-4ad5-8109-e0618546e327)

```text
§ 1. De Vlaamse Regering kan een steunprogramma opstellen ter ondersteuning van de energetische renovatie van niet-energiezuinige woningen of wooneenheden met tegemoetkomingen ten voordele van nieuwe eigenaars van die woningen of wooneenheden.
Deze tegemoetkoming kan de vorm aannemen van een rentesubsidie.
De Vlaamse Regering kan de procedure voor aanvraag en toekenning bepalen.
```

### flemish-energy-decree-2009 p-872740d7eda3b54a70223c28 (cited by lk-124ecbbd-b8ab-4133-9eb3-8cd2ce799f2c, lk-173306d3-0bd3-4950-8187-c0f8d78e4d7a)

```text
De Vlaamse Nutsregulator legt de netbeheerder of de warmte- of koudenetbeheerder voor een overtreding van de openbaredienstverplichtingen, opgelegd op basis van artikel 4.1.22, 2° tot en met 4°, en artikel 4/1.1.6, een administratieve geldboete op die niet minder bedraagt dan 1000 euro en niet meer dan 1% van de omzet die de betrokken overtreder heeft gerealiseerd op de Vlaamse energiemarkt tijdens het afgelopen jaar.
```

### flemish-energy-decree-2009 p-7dd6c2660428d5ab79081b82 (cited by lk-124ecbbd-b8ab-4133-9eb3-8cd2ce799f2c, lk-173306d3-0bd3-4950-8187-c0f8d78e4d7a)

```text
De Vlaamse Nutsregulator legt de leverancier of de warmte- of koudeleverancier voor een overtreding van de openbaredienstverplichtingen, opgelegd op basis van artikel 4.3.2, 4°, of artikel 4/1.3.2, 4°, een administratieve geldboete op die niet minder bedraagt dan 1000 euro en niet meer dan 1% van de omzet die de betrokken overtreder heeft gerealiseerd op de Vlaamse energiemarkt tijdens het afgelopen jaar.
```

### flemish-energy-decree-2009 p-4eadb79426f70d50695aa25c (context by lk-124ecbbd-b8ab-4133-9eb3-8cd2ce799f2c)

```text
De Vlaamse Nutsregulator legt aan iedere natuurlijke persoon of rechtspersoon die de gegevens die de netbeheerder verzamelt conform artikel 4.1.8/2, aanwendt op een wijze die niet in overeenstemming is met de bepalingen van dit decreet en de uitvoeringsbesluiten ervan, een administratieve geldboete op die niet lager mag zijn dan 1000 euro en niet hoger mag zijn dan 20 miljoen euro of voor een onderneming 4% van de totale wereldwijde jaaromzet in het voorgaande boekjaar, als dat cijfer hoger is.
```

### flemish-energy-decree-2009 p-5c5c3d44afc3635b8db3651c (context by lk-154f787d-2b46-4c3a-a0b5-c3057dc6751b)

```text
De heffing, vermeld in dit hoofdstuk, wordt van rechtswege met ingang van heffingsjaar 2019 jaarlijks op 1 januari geïndexeerd door het tarief, vermeld in artikel 14.1.2, te vermenigvuldigen met het indexcijfer van de consumptieprijzen, vastgesteld voor de maand oktober van het vorige heffingsjaar, en te delen door het indexcijfer van de consumptieprijzen, vastgesteld voor de maand december van het jaar 2017.
```

### flemish-energy-decree-2009 p-d5c82ed5fd442602084840ce (cited by lk-154f787d-2b46-4c3a-a0b5-c3057dc6751b)

```text
Het tarief, vermeld in artikel 14.1.2, 1°, van dit decreet, wordt verminderd tot 0,00 euro als residentiële afnemer, vermeld in artikel 14.1.1, § 2, een beschermde afnemer is als vermeld in artikel 1.1.1, § 2, 7°, van het Energiebesluit van 19 november 2010.
Deze vermindering wordt toegepast pro rata temporis voor de periode dat de afnemer of het afnamepunt tot de categorieën, vermeld in het eerste lid, behoort.
```

### flemish-energy-decree-2009 p-f68f775fc1403a16980687f1 (context by lk-154f787d-2b46-4c3a-a0b5-c3057dc6751b)

```text
§ 1. De Vlaamse Regering kan nadere regels bepalen betreffende de procedure en de modaliteiten voor de vordering van de heffing door de toegangshouder, de betaling van de geïnde bedragen aan het Energiefonds en de invordering. Ze bepaalt welke informatie aan de Vlaamse Belastingdienst moet worden meegedeeld en de inlichtingen die nodig zijn voor de controle en de invordering van de heffing.
```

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

