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
  "seconds": 12.2,
  "detail": "run by the remote factory executor at 84cf77dfe8ae100efb9d94d78d69e666cd0df68c"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.6,
  "detail": "run by the remote factory executor at 84cf77dfe8ae100efb9d94d78d69e666cd0df68c"
 }
]
```

## lk-05d995b0-6c8c-4c1a-85bf-cb99f9e58964

- inputSha256: `ebf231ba3e4e6b67525c5ddecfb760058beabfa2bc1476ec81c23485937dcaa1`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-73c4159b553688da0b29791b (context), flemish-energy-decree-2009/p-e3eaad15925407f74be605a1 (cited), flemish-energy-decree-2009/p-b43722a93b1a28ac88a30bc2 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-05d995b0-6c8c-4c1a-85bf-cb99f9e58964","kind":"deadline","title":"Flemish certificate database publication and personal-data retention","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-e3eaad15925407f74be605a1","versionId":"1540847","versionStart":"2026-03-21","quote":"Jaarlijks wordt door de Vlaamse Nutsregulator uiterlijk op 31 januari het aantal groenestroomcertificaten en warmte-krachtcertificaten dat gedurende het vorige kalenderjaar aan rechtspersonen is toegekend, actief openbaar gemaakt."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-e3eaad15925407f74be605a1","versionId":"1540847","versionStart":"2026-03-21","quote":"De Vlaamse Nutsregulator is de verwerkingsverantwoordelijke, vermeld in artikel 4, 7), van de algemene verordening gegevensbescherming."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-e3eaad15925407f74be605a1","versionId":"1540847","versionStart":"2026-03-21","quote":"De persoonsgegevens die in het kader van het toekennen van groenestroomcertificaten of warmte-krachtcertificaten worden verwerkt, worden bewaard tot één jaar na het verstrijken van de periode waarin de groenestroomcertificaten of warmte-krachtcertificaten geldig zijn als bedoeld in artikel 7.1.5."}],"actor":{"text":"Flemish Utilities Regulator as controller for the certificate database.","evidenceIds":["e1"]},"action":{"text":"Article 7.1.4 requires annual public disclosure by 31 January of certificates awarded to legal persons in the previous calendar year. Personal data processed for certificate awards are retained until one year after the relevant certificate validity period expires.","evidenceIds":["e1","e2","e3"]},"timing":[{"text":"Annual disclosure by 31 January; personal-data retention until one year after validity expiry.","evidenceIds":["e1","e3"]}],"limitations":["P1-011 package rq-f2ece3b5471b70290ab4e27ed2907510; archived Codex versions beginning 21 March 2026. Verify authentic current version and date conditions.","Disclosure relates to legal persons and the statutory list of fields. Retention rule applies to the regulator's certificate processing, not Flie customer records.","Independent review required. No executable rule; empty collections do not imply absence."]}
```

## lk-1668085b-1c96-41da-97f2-4c5b919aa003

- inputSha256: `fc344d4027497ef94e5f9592819c71af045bb61a1c2c56fad60f7aff8d9546b7`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-bfcf2564e11e0d799137c268 (context), flemish-energy-decree-2009/p-a82f8b88fabae42a17aa6d8b (cited), flemish-energy-decree-2009/p-69937574268f2ea3064ba575 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-1668085b-1c96-41da-97f2-4c5b919aa003","kind":"financial","title":"Cogeneration certificate formula for post-2012 installations","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-a82f8b88fabae42a17aa6d8b","versionId":"1375246","versionStart":"2019-06-15","quote":"§ 2. Wat betreft kwalitatieve warmte-krachtinstallaties of ingrijpende wijzigingen met startdatum vanaf 1 januari 2013 en gelegen in het Vlaamse Gewest, worden warmte-krachtcertificaten toegekend aan de eigenaar van een productie-installatie of de natuurlijke persoon of rechtspersoon die daartoe door hem werd aangewezen."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-a82f8b88fabae42a17aa6d8b","versionId":"1375246","versionStart":"2019-06-15","quote":"Een installatie of ingrijpende wijziging met startdatum vanaf 1 januari 2013 krijgt enkel warmte-krachtcertificaten gedurende de afschrijvingsperiode die in de berekeningsmethodiek voor de onrendabele top voor de WKK-technologie wordt gehanteerd."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-a82f8b88fabae42a17aa6d8b","versionId":"1375246","versionStart":"2019-06-15","quote":"Het aantal warmte-krachtcertificaten dat voor installaties of ingrijpende wijzigingen met startdatum vanaf 1 januari 2013 wordt toegekend voor elke 1 000 kWh primaire energiebesparing, gerealiseerd door gebruik te maken van een kwalitatieve warmte-krachtinstallatie ten opzichte van referentie-installaties, is gelijk aan 1, vermenigvuldigd met de van toepassing zijnde bandingfactor."},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-a82f8b88fabae42a17aa6d8b","versionId":"1375246","versionStart":"2019-06-15","quote":"De Vlaamse Regering kan, in afwijking van het tweede lid, een alternatieve methode voor toekennen van warmte-krachtcertificaten vastleggen op basis van het aantal vollasturen gehanteerd in de berekeningsmethodiek van de onrendabele top voor die warmte-krachttechnologie."}],"actor":{"text":"Qualifying production installation owner or designated natural or legal person","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"Award cogeneration certificates for qualifying installations or major modifications during depreciation period used in funding-gap methodology; calculate certificates per primary energy savings against reference installations using applicable banding factor.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"Qualitative cogeneration installation or major modification in Flemish Region with start date from 1 January 2013.","evidenceIds":["e1","e2","e3","e4"]}],"exceptions":[{"text":"Government may establish alternative method based on full-load hours.","evidenceIds":["e1","e2","e3","e4"]}],"quantities":[{"text":"One certificate multiplied by applicable banding factor per 1,000 kWh primary energy savings.","evidenceIds":["e1","e2","e3","e4"]}],"limitations":["Article 7.1.2 §2. Verify eligibility, start-date definition, current banding factor and methodology.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-1e09bced-372f-43d6-bce1-14e1f70e2464

- inputSha256: `36858743c8f57923dd2ee5aaaed78a8cc3aace7f566935a7d6aacf2c9438a919`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-69937574268f2ea3064ba575 (context), flemish-energy-decree-2009/p-968299ef56c67e678fba09a8 (cited), flemish-energy-decree-2009/p-b903afcce1bf96a68f3148aa (context)

```json
{"schemaVersion":"1.1.0","id":"lk-1e09bced-372f-43d6-bce1-14e1f70e2464","kind":"reference","title":"Delegated qualifying cogeneration and reference installation criteria","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-968299ef56c67e678fba09a8","versionId":"1375246","versionStart":"2019-06-15","quote":"§ 4. De Vlaamse Regering legt de voorwaarden vast waaraan een warmte-krachtinstallatie moet voldoen om te worden beschouwd als een kwalitatieve warmte-krachtinstallatie en bepaalt de referentie-installaties."}],"actor":{"text":"Flemish Government","evidenceIds":["e1"]},"action":{"text":"Establish conditions for qualitative cogeneration classification and determine reference installations.","evidenceIds":["e1"]},"limitations":["Article 7.1.2 §4. Verify implementing criteria; no technical efficiency threshold inferred.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-5047a878-bea0-4798-b485-61fed7cef489

- inputSha256: `14bf41779ab78af55871092b6e6d9474c797b3c7512cecdb4eaef49421cebe57`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-1d66bafffb7190909ca0425c (context), flemish-energy-decree-2009/p-ae08539b4afa946bf68373d8 (cited), flemish-energy-decree-2009/p-2810816b518b890a08cd77e2 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-5047a878-bea0-4798-b485-61fed7cef489","kind":"financial","title":"Energy support enterprise ceilings and eligible investment basis","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-ae08539b4afa946bf68373d8","versionId":"1278026","versionStart":"2015-12-10","quote":"§ 2. De tegemoetkomingen die ter uitvoering van deze titel worden toegekend aan kleine of middelgrote ondernemingen, kunnen maximaal 50 % van de in aanmerking komende kosten bedragen."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-ae08539b4afa946bf68373d8","versionId":"1278026","versionStart":"2015-12-10","quote":"Als de onderneming een grote onderneming is, kunnen die tegemoetkomingen maximaal 40 % van de in aanmerking komende kosten bedragen."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-ae08539b4afa946bf68373d8","versionId":"1278026","versionStart":"2015-12-10","quote":"De Vlaamse Regering past die maximumpercentages aan overeenkomstig de percentages die opgenomen zijn in de Europese kaderregeling inzake staatssteun ten behoeve van het milieu."},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-ae08539b4afa946bf68373d8","versionId":"1278026","versionStart":"2015-12-10","quote":"Alleen de extra investeringen die noodzakelijk zijn voor het verwezenlijken van de milieudoeleinden worden in aanmerking genomen, exclusief de voordelen van een eventuele capaciteitsverhoging, de kostenbesparingen gedurende de eerste vijf jaar van de gebruiksduur van de investeringen en de extra bijproducten gedurende diezelfde periode. Gestrande kosten komen niet in aanmerking."}],"actor":{"text":"Grant-awarding authority and Flemish Government","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"Apply the stated SME and large-enterprise support ceilings, adjusted by the Flemish Government in accordance with European environmental state-aid framework rates; count only necessary additional environmental investments.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"Support under title VIII granted to enterprises.","evidenceIds":["e1","e2","e3","e4"]}],"exceptions":[{"text":"Exclude benefits of capacity increases, cost savings and additional by-products during the first five years of investment use, and stranded costs.","evidenceIds":["e1","e2","e3","e4"]}],"quantities":[{"text":"Archived ceilings: SME 50%, large enterprise 40% of eligible costs, subject to adjustment.","evidenceIds":["e1","e2","e3","e4"]}],"limitations":["Article 8.7.2 §2. Verify actual applicable state-aid regime, amended percentages, programme rules and calculation methodology; do not use these numbers as current grant rates.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-6a1e4409-3493-43c5-ab67-1885ac60d5f8

- inputSha256: `1f07a880d101b73b66d3503fc27cfa9190fe50cc3e22681f22c380177e3e6f8c`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-294f421eeadaef2f1c814406 (context), flemish-energy-decree-2009/p-1d66bafffb7190909ca0425c (cited), flemish-energy-decree-2009/p-ae08539b4afa946bf68373d8 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-6a1e4409-3493-43c5-ab67-1885ac60d5f8","kind":"financial","title":"Energy support maximum for individuals and noncommercial entities","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-1d66bafffb7190909ca0425c","versionId":"1278026","versionStart":"2015-12-10","quote":"§ 1. De tegemoetkomingen die ter uitvoering van deze titel worden toegekend aan natuurlijke personen, niet-commerciële instellingen en publiekrechtelijke rechtspersonen, kunnen maximaal 100 % van de in aanmerking komende kosten bedragen."}],"actor":{"text":"Grant-awarding authority under title VIII","evidenceIds":["e1"]},"action":{"text":"Limit support granted to natural persons, noncommercial institutions and public-law legal persons to the maximum proportion of eligible costs.","evidenceIds":["e1"]},"conditions":[{"text":"Support awarded under this title.","evidenceIds":["e1"]}],"quantities":[{"text":"Maximum 100% of eligible costs.","evidenceIds":["e1"]}],"limitations":["Article 8.7.2 §1. Ceiling, not entitlement; verify programme-specific rates and conditions.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-72b117ce-c25d-49b5-9417-811f978259da

- inputSha256: `d1d64ecc7c2f56af0aab1812ed44d2e62a08c397951e907e1135fdc624e40dd9`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-a82f8b88fabae42a17aa6d8b (context), flemish-energy-decree-2009/p-69937574268f2ea3064ba575 (cited), flemish-energy-decree-2009/p-968299ef56c67e678fba09a8 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-72b117ce-c25d-49b5-9417-811f978259da","kind":"financial","title":"Delegated additional cogeneration certificate support","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-69937574268f2ea3064ba575","versionId":"1375246","versionStart":"2019-06-15","quote":"§ 3. De Vlaamse Regering kan, in afwijking van § 1 en § 2, tweede lid, bepalen dat aan installaties waaraan warmte-krachtcertificaten werden toegekend, na afloop van de periode waarin de installatie in aanmerking komt voor steun op grond van § 1 of § 2, tweede lid, extra warmte-krachtcertificaten worden toegekend."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-69937574268f2ea3064ba575","versionId":"1375246","versionStart":"2019-06-15","quote":"De Vlaamse Regering legt ook de periode en de voorwaarden vast voor de toekenning van deze extra certificaten, inclusief de manier waarop de bandingfactoren voor deze extra steunperiode worden berekend."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-69937574268f2ea3064ba575","versionId":"1375246","versionStart":"2019-06-15","quote":"Het aantal extra warmte-krachtcertificaten dat kan worden toegekend voor elke 1 000 kWh primaire energiebesparing die wordt gerealiseerd, is gelijk aan 1, vermenigvuldigd met de van toepassing zijnde bandingfactor."},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-69937574268f2ea3064ba575","versionId":"1375246","versionStart":"2019-06-15","quote":"De bandingfactor is in dit geval maximaal gelijk aan 0,75."}],"actor":{"text":"Flemish Government and qualifying installation","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"May provide extra cogeneration certificates after original support period; determine period, conditions and extra-support banding calculation.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"Installation previously awarded cogeneration certificates under referenced provisions.","evidenceIds":["e1","e2","e3","e4"]}],"quantities":[{"text":"One multiplied by applicable banding factor per 1,000 kWh primary energy savings; banding factor at most 0.75.","evidenceIds":["e1","e2","e3","e4"]}],"limitations":["Article 7.1.2 §3. Delegated support, not automatic extension.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-9210d6ed-bb17-4518-9d22-9d92ed0cb588

- inputSha256: `4b07366765447efa1aa69e8e47e352c7f2035b394852515de49991c57f122348`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-ea63dd46e505626028aa6840 (context), flemish-energy-decree-2009/p-7f2ee419e93a2262a686f4fa (cited), flemish-energy-decree-2009/p-e5fa294fb752a19c9bdc6cb0 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-9210d6ed-bb17-4518-9d22-9d92ed0cb588","kind":"financial","title":"Delegated conditions and forms of energy support","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-7f2ee419e93a2262a686f4fa","versionId":"1426134","versionStart":"2021-06-16","quote":"De Vlaamse Regering bepaalt de hoogte van de tegemoetkomingen en de in aanmerking komende kosten, vermeld in deze titel, en de nadere regels voor de aanvraag, de beoordeling van de aanvragen en het toekennen van de tegemoetkomingen. De Vlaamse Regering kan daarvoor aanvullende voorwaarden opleggen die losstaan van de doelstellingen van de steunregelingen, vermeld in deze titel."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-7f2ee419e93a2262a686f4fa","versionId":"1426134","versionStart":"2021-06-16","quote":"De tegemoetkomingen, vermeld in het vorige lid, kunnen de vorm aannemen van een subsidie, een lening tegen een verlaagde rentevoet, een voorschot of een ander geldelijk voordeel."}],"actor":{"text":"Flemish Government","evidenceIds":["e1","e2"]},"action":{"text":"Determines support amounts, eligible costs and application, assessment and award rules; may impose additional conditions.","evidenceIds":["e1","e2"]},"limitations":["Article 8.7.1: subsidy, reduced-interest loan, advance or other financial advantage are possible forms, not guaranteed eligibility.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-abf94503-3706-4b35-b654-630332e91879

- inputSha256: `83f4a78bc941adce3b41ce2c7b35383ea0a5d73b5b8277e33a3031ab38144bbf`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-bbcce2fe3da826a901feb9bd (context), flemish-energy-decree-2009/p-3e8e8046cf6395509a3f2bf7 (cited), flemish-energy-decree-2009/p-61087a4225f67341177b8384 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-abf94503-3706-4b35-b654-630332e91879","kind":"financial","title":"Energy-efficiency support for natural persons outside enterprise support","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-3e8e8046cf6395509a3f2bf7","versionId":"1135934","versionStart":"2011-01-01","quote":"De Vlaamse Regering kan een steunprogramma opstellen met tegemoetkomingen ten voordele van natuurlijke personen die niet in aanmerking komen voor een tegemoetkoming als onderneming voor :"},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-3e8e8046cf6395509a3f2bf7","versionId":"1135934","versionStart":"2011-01-01","quote":"1° de toepassing van energiezuinige producten, technieken en systemen;"},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-3e8e8046cf6395509a3f2bf7","versionId":"1135934","versionStart":"2011-01-01","quote":"2° een rationeel energiebeheer;"},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-3e8e8046cf6395509a3f2bf7","versionId":"1135934","versionStart":"2011-01-01","quote":"3° de toepassing van hernieuwbare energietechnologieën."}],"actor":{"text":"Flemish Government","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"May establish financial support for energy-efficient products, techniques and systems, rational energy management and renewable-energy technologies.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"Natural persons not eligible for support as an enterprise.","evidenceIds":["e1","e2","e3","e4"]}],"limitations":["Article 8.2.1: enabling power, not an individual entitlement or an active subsidy offer.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-af0e82cf-e1ea-4f20-a851-b4c01a0e321f

- inputSha256: `67a42395756a5ff4dc9fa8a7aaddaaa7fd676fb975450c5b40f5af7852d268d5`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-da443c5837b97a3caffcd889 (context), flemish-energy-decree-2009/p-497eb5078a3e10484b4a1221 (cited), flemish-energy-decree-2009/p-4841577d094613b2564379a4 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-af0e82cf-e1ea-4f20-a851-b4c01a0e321f","kind":"financial","title":"Delegated higher energy support for protected consumers","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-497eb5078a3e10484b4a1221","versionId":"1439176","versionStart":"2022-07-01","quote":"De Vlaamse Regering kan bepalen dat beschermde afnemers recht hebben op een tegemoetkoming die minstens 20 % hoger is dan de tegemoetkoming voor dezelfde aankoop of in aanmerking komende kosten, die gegeven wordt aan natuurlijke personen die geen beschermde afnemer zijn."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-497eb5078a3e10484b4a1221","versionId":"1439176","versionStart":"2022-07-01","quote":"Onder voorbehoud van de toepassing van het eerste lid kunnen de tegemoetkomingen aan een beschermde afnemer maximaal 100 % van de in aanmerking komende kosten bedragen."}],"actor":{"text":"Flemish Government","evidenceIds":["e1","e2"]},"action":{"text":"May determine that protected consumers receive support at least 20% higher than that for nonprotected natural persons for the same purchase or eligible costs.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Protected consumer and relevant support measure.","evidenceIds":["e1","e2"]}],"exceptions":[{"text":"Subject to first paragraph, support for protected consumers may amount to no more than 100% of eligible costs.","evidenceIds":["e1","e2"]}],"quantities":[{"text":"At least 20% higher if the delegated measure applies; stated maximum 100% of eligible costs subject to the first paragraph.","evidenceIds":["e1","e2"]}],"limitations":["Article 8.7.3. Enabling provision, not an unconditional premium or current grant rate.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-be4fc285-33d0-483d-879f-bdf3d06389b1

- inputSha256: `ef1b99ba4c08107ba404860a6022ccd8e05d4eb70d7a755ad6c1cb1c593a6184`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-1d105bfb2ec6ed264d5da2a9 (context), flemish-energy-decree-2009/p-c3f28a66a581ec0339f014da (cited), flemish-energy-decree-2009/p-706fe075820eaa65dd4b85c1 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-be4fc285-33d0-483d-879f-bdf3d06389b1","kind":"reference","title":"Certificates as evidence for certificate obligations","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-c3f28a66a581ec0339f014da","versionId":"1504692","versionStart":"2024-06-13","quote":"§ 1. Groenestroomcertificaten en warmte-krachtcertificaten kunnen worden aangewend als in te dienen bewijsstuk in het kader van de certificatenverplichting, vermeld in respectievelijk artikel 7.1.10 en artikel 7.1.11."}],"actor":{"text":"Party subject to certificate obligations","evidenceIds":["e1"]},"action":{"text":"May use green electricity and cogeneration certificates as evidence for the respective obligations.","evidenceIds":["e1"]},"conditions":[{"text":"Articles 7.1.10 and 7.1.11.","evidenceIds":["e1"]}],"limitations":["Article 7.1.5. assigned blocks 1–1. Verify cross-referenced provisions, actual implementing rules, operative version and actor classification. Historical dates and monetary amounts are not verified current entitlements or sanctions. Delegated authority is not automatic permission.","Archived wording only; independent legal review required. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-c2cafba2-c0b1-42ae-8f66-41ab199025fc

- inputSha256: `2deef083d5548a1ef8c18811eab4cf8304977c3a89e79366ec9bfc2a9cde98a9`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-1e69c87bed115e03eaf5a9b3 (context), flemish-energy-decree-2009/p-d00ed4922b22a0c7a23ed07e (cited), flemish-energy-decree-2009/p-9394ff9534c4234b8c88a434 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-c2cafba2-c0b1-42ae-8f66-41ab199025fc","kind":"reference","title":"Delegated acceptance of certificates from outside Flanders","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-d00ed4922b22a0c7a23ed07e","versionId":"1507397","versionStart":"2025-01-01","versionEnd":"2999-12-31","quote":"De Vlaamse Regering kan besluiten om, na advies van de Vlaamse Nutsregulator, in het kader van de verplichtingen van artikelen 7.1.10 en 7.1.11, certificaten te aanvaarden die respectievelijk worden toegekend voor elektriciteitsproductie uit hernieuwbare energie en primaire energiebesparing door kwalitatieve warmtekrachtkoppeling in installaties buiten het Vlaamse Gewest."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-d00ed4922b22a0c7a23ed07e","versionId":"1507397","versionStart":"2025-01-01","versionEnd":"2999-12-31","quote":"Voor het aanvaarden van de in het eerste lid vermelde certificaten dienen een aantal randvoorwaarden vervuld te zijn. Die randvoorwaarden hebben betrekking op het bestaan van gelijke of gelijkwaardige garanties inzake de aflevering en op de goede werking van de certificatenmarkt."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-d00ed4922b22a0c7a23ed07e","versionId":"1507397","versionStart":"2025-01-01","versionEnd":"2999-12-31","quote":"De Vlaamse Regering stelt de procedure en voorwaarden vast voor de aanvaarding van dergelijke certificaten in het kader van de verplichtingen van artikelen 7.1.10 en 7.1.11. De Vlaamse Regering kan een voorwaarde tot wederkerigheid instellen."},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-d00ed4922b22a0c7a23ed07e","versionId":"1507397","versionStart":"2025-01-01","versionEnd":"2999-12-31","quote":"De Vlaamse Regering sluit hierover een samenwerkingsakkoord af met de federale overheid, de andere gewesten of andere landen."}],"actor":{"text":"Flemish Government","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"May accept external renewable electricity or qualifying cogeneration certificates on regulator advice subject to equivalent issuance guarantees and market functioning; set procedures and conditions and conclude cooperation agreement with relevant authority.","evidenceIds":["e1","e2","e3","e4"]},"exceptions":[{"text":"May impose reciprocity condition.","evidenceIds":["e1","e2","e3","e4"]}],"limitations":["Article 7.1.12. assigned blocks 1–4. Verify cross-referenced provisions, actual implementing rules, operative version and actor classification. Historical dates and monetary amounts are not verified current entitlements or sanctions. Delegated authority is not automatic permission.","Archived wording only; independent legal review required. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-d0784744-bf1e-4c90-a855-4d57dcb4ec7c

- inputSha256: `17ae3000bba39c9b05ae9954e9a09f88b7d6f98b6e0cfabfd18b996fe0e6ab4e`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-43bdff0709c7d91fb5e4b125 (context), flemish-energy-decree-2009/p-7642a14ea9868ffd34a363b7 (cited), flemish-energy-decree-2009/p-fec35aa385277d88b870c83e (context)

```json
{"schemaVersion":"1.1.0","id":"lk-d0784744-bf1e-4c90-a855-4d57dcb4ec7c","kind":"financial","title":"Conditional energy-support cost caps for relocation-risk sectors","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-7642a14ea9868ffd34a363b7","versionId":"1462750","versionStart":"2023-12-01","quote":"Het op ondernemingsniveau of vestigingsniveau verschuldigde bedrag van de door financieringssteun voor hernieuwbare energie en kwalitatieve warmte-krachtkoppeling ontstane kosten wordt beperkt tot 0,5% van de bruto toegevoegde waarde van de betrokken onderneming of vestiging, wanneer deze deel uitmaakt van een sector die een aanzienlijk risico loopt op delokalisatie, en tot 1% van de bruto toegevoegde waarde van de betrokken onderneming of vestiging, wanneer deze deel uitmaakt van een sector die risico loopt op delokalisatie. Dit houdt in dat in afwijking van artikel 7.1.10, § 3, en artikel 7.1.11, § 2/1, de factor Ev, vermeld in artikel 7.1.10, § 2, en artikel 7.1.11, § 2, wordt verminderd met 100% van de hoeveelheid elektriciteit die werd afgenomen op het afnamepunt van de betrokken onderneming of vestigingseenheid naar rato van de hoeveelheid elektriciteit die werd afgenomen op het afnamepunt gedurende de periode in het jaar n-1 waarvan de certificaatplichtige, vermeld in artikel 7.1.10, § 1, en artikel 7.1.11, § 1, toegangshouder was."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-7642a14ea9868ffd34a363b7","versionId":"1462750","versionStart":"2023-12-01","quote":"De Vlaamse Regering bepaalt de te volgen procedures, alsmede de modaliteiten en voorwaarden waaraan moet worden voldaan voor het verkrijgen van deze vermindering. De Vlaamse Regering maakt de toepassing van deze paragraaf afhankelijk van het storten van een bijdrage in het Energiefonds in het jaar n-1."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-7642a14ea9868ffd34a363b7","versionId":"1462750","versionStart":"2023-12-01","quote":"De Vlaamse Regering zorgt met toepassing van het eerste en het tweede lid en alleen als er op het federale niveau een gelijkaardige regeling bestaat, in het jaar N voor een verrekening of terugbetaling van een bedrag ter grootte van het door de federale overheid vastgestelde op ondernemingsniveau of vestigingsniveau in het jaar N-1 door die onderneming of vestiging verschuldigde en betaalde bedrag van de door financieringssteun voor hernieuwbare energie en kwalitatieve warmtekrachtkoppeling op federaal niveau ontstane kosten. De Vlaamse Regering stelt in het kader van die verrekening of terugbetaling echter een plafond vast van een percentage van het in het jaar n-1 in totaal verschuldigde bedrag, vermeld in het eerste lid, dat die verrekening of terugbetaling niet mag overschrijden."}],"actor":{"text":"Flemish Government and qualifying enterprise or establishment","evidenceIds":["e1","e2","e3"]},"action":{"text":"Limit specified renewable-energy and qualitative cogeneration financing costs for qualifying relocation-risk sectors according to statutory percentages and reduction mechanism; apply delegated procedures, conditions and Energy Fund contribution.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Sector classified as considerable relocation risk or relocation risk; relevant government-defined procedures and contribution.","evidenceIds":["e1","e2","e3"]}],"exceptions":[{"text":"Federal-level offset or reimbursement conditional on similar federal scheme and government-set ceiling.","evidenceIds":["e1","e2","e3"]}],"timing":[{"text":"Energy Fund contribution in year n-1.","evidenceIds":["e1","e2","e3"]}],"quantities":[{"text":"0.5% of gross value added for considerable risk; 1% for relocation risk.","evidenceIds":["e1","e2","e3"]}],"limitations":["Article 7.1.11/1. Verify operative sector classification, implementing measures, state-aid rules and calculations; not automatic construction-sector eligibility.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-d0df42cc-b9ee-4d40-bd67-4482c95aeaec

- inputSha256: `114d930b19a7c437531a04a3327b9af08c7ffeab013bf7b78d033395a636f0c2`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-0004450c0e9527c825bd82c5 (context), flemish-energy-decree-2009/p-b80aa551566400ce8ca12b07 (cited), flemish-energy-decree-2009/p-783d7ff74ce1d0e3fa8d37e7 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-d0df42cc-b9ee-4d40-bd67-4482c95aeaec","kind":"obligation","title":"Cogeneration certificate resale and cost reconciliation","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-b80aa551566400ce8ca12b07","versionId":"1507394","versionStart":"2025-01-01","quote":"§ 2. De netbeheerders brengen minstens één keer per jaar warmte-krachtcertificaten die aan hen werden overgedragen op de markt om de kosten die verbonden zijn aan de verplichting, vermeld in paragraaf 1, te recupereren. De Vlaamse Nutsregulator zorgt voor de transparantie en de regulariteit van de verkoop van die warmtekrachtcertificaten door de netbeheerders. De Vlaamse Regering kan nadere regels bepalen betreffende de manier waarop, de voorwaarden waaronder en het tijdsbestek waarbinnen de netbeheerder de certificaten terug op de markt brengt."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-b80aa551566400ce8ca12b07","versionId":"1507394","versionStart":"2025-01-01","quote":"De lijsten van de overgedragen warmte-krachtcertificaten en van de warmte-krachtcertificaten die door de netbeheerders op de markt werden gebracht, worden maandelijks door de netbeheerders aan de Vlaamse Nutsregulator meegedeeld."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-b80aa551566400ce8ca12b07","versionId":"1507394","versionStart":"2025-01-01","quote":"Vanaf het jaar 2010 verrekenen de netbeheerders, met uitzondering van de netbeheerder die overeenkomstig de federale Elektriciteitswet ook als transmissienetbeheerder is aangeduid, jaarlijks in het jaar n onderling de meerkosten van de verplichting, vermeld in paragraaf 1, in verhouding tot de hoeveelheden verdeelde elektriciteit in het jaar n-1. De te verdelen kosten worden per netbeheerder beperkt tot een percentage van het distributiebudget, dat overeenstemt met het aandeel dat de kosten van de verplichting voor alle betrokken netbeheerders samen vertegenwoordigt in het totale distributiebudget, plus 5 %."},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-b80aa551566400ce8ca12b07","versionId":"1507394","versionStart":"2025-01-01","quote":"Vanaf het jaar 2015 verrekenen de netbeheerders, met uitzondering van de netbeheerder die overeenkomstig de federale Elektriciteitswet ook als transmissienetbeheerder is aangeduid, jaarlijks in het jaar n onderling de kosten van de verplichting, vermeld in paragraaf 1, in verhouding tot de hoeveelheden verdeelde elektriciteit in het jaar n-1."}],"actor":{"text":"Network operators and Flemish Utilities Regulator","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"Market transferred cogeneration certificates, provide lists to regulator and reconcile support costs between covered operators according to prior-year electricity distributed.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"Reconciliation excludes operator also designated transmission operator.","evidenceIds":["e1","e2","e3","e4"]}],"timing":[{"text":"Resale at least annually; lists monthly; reconciliation annually from 2015 under stated rule.","evidenceIds":["e1","e2","e3","e4"]}],"limitations":["Article 7.1.7.. Verify operative version, precise referenced conditions, implementing rules and project-specific classification. Historical dates, rates and support periods do not establish current eligibility. Where a schedule is cited, use exact source rows, not this summary.","Archived wording only; independent legal review required. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-e1a3e6ba-f94b-41fd-97fa-d426c0bdf121

- inputSha256: `b276966849b79c8e7a16a9de0993afe3868fa166542a2b395cc054808121ac22`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-ff9a2e159d898716d8d29859 (context), flemish-energy-decree-2009/p-c4629310b02790b1635bee8e (cited), flemish-energy-decree-2009/p-7d14118ddba6c764bb3b670c (context)

```json
{"schemaVersion":"1.1.0","id":"lk-e1a3e6ba-f94b-41fd-97fa-d426c0bdf121","kind":"deadline","title":"Certificate obligation evaluation reporting","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-c4629310b02790b1635bee8e","versionId":"1237503","versionStart":"2014-04-01","quote":"Om de drie jaar, en voor het eerst vóór 1 oktober van het jaar dat volgt op de inwerkingtreding van dit decreet, legt de Vlaamse Regering een evaluatierapport over de certificatenverplichtingen hernieuwbare energie en kwalitatieve warmtekrachtkoppeling voor aan het Vlaams Parlement. Dat rapport evalueert de effecten en de kosteneffectiviteit van de certificatenverplichtingen."}],"actor":{"text":"Flemish Government","evidenceIds":["e1"]},"action":{"text":"Submit report evaluating effects and cost-effectiveness of renewable-energy and qualitative cogeneration certificate obligations to Flemish Parliament.","evidenceIds":["e1"]},"timing":[{"text":"Every three years; first report before 1 October of the year following decree entry into force.","evidenceIds":["e1"]}],"limitations":["Article 7.1.14. Verify operative version and first commencement date.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-fc1d4919-64ab-4bd7-a32d-ce90ca5bdebc

- inputSha256: `82ea8e8dea385a40293dd6f09472677bad99cf3b74f11686be54b3a99231e20e`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-825cb6ff052f0bb67672f56b (context), flemish-energy-decree-2009/p-73726890726178f5fbbe549b (cited), flemish-energy-decree-2009/p-d54157b112d0dc647eec92f4 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-fc1d4919-64ab-4bd7-a32d-ce90ca5bdebc","kind":"financial","title":"Delegated additional post-2012 green certificate support","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-73726890726178f5fbbe549b","versionId":"1490020","versionStart":"2023-12-17","quote":"§ 3. De Vlaamse Regering kan, in afwijking van § 2, derde lid, bepalen dat aan installaties waaraan groenestroomcertificaten werden toegekend, na afloop van de periode waarin de installatie voor steun in aanmerking komt op grond van § 2, derde lid, extra groenestroomcertificaten worden toegekend. Installaties die als brandstof gebruikmaken van biomassa komen echter niet in aanmerking voor een dergelijke verlenging."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-73726890726178f5fbbe549b","versionId":"1490020","versionStart":"2023-12-17","quote":"De Vlaamse Regering legt de periode en de voorwaarden vast voor de toekenning van die extra certificaten, inclusief de manier waarop de bandingfactoren voor die extra steunperiode worden berekend."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-73726890726178f5fbbe549b","versionId":"1490020","versionStart":"2023-12-17","quote":"Het aantal extra groenestroomcertificaten dat kan worden toegekend voor elke 1 000 kWh elektriciteit die wordt opgewekt uit hernieuwbare energiebronnen in een dergelijke installatie, is gelijk aan 1, vermenigvuldigd met de van toepassing zijnde bandingfactor. De bandingfactor is maximaal gelijk aan Btot"}],"actor":{"text":"Flemish Government","evidenceIds":["e1","e2","e3"]},"action":{"text":"May grant extra certificates following original qualifying support period and set duration, conditions and banding-factor methodology.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Installation previously awarded certificates under article 7.1.1 §2.","evidenceIds":["e1","e2","e3"]}],"exceptions":[{"text":"Biomass-fuelled installations ineligible for this extension.","evidenceIds":["e1","e2","e3"]}],"quantities":[{"text":"One multiplied by applicable banding factor per 1,000 kWh; maximum factor Btot.","evidenceIds":["e1","e2","e3"]}],"limitations":["Article 7.1.1.. Verify operative version, precise referenced conditions, implementing rules and project-specific classification. Historical dates, rates and support periods do not establish current eligibility. Where a schedule is cited, use exact source rows, not this summary.","Archived wording only; independent legal review required. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-energy-decree-2009 p-73c4159b553688da0b29791b (context by lk-05d995b0-6c8c-4c1a-85bf-cb99f9e58964)

```text
§ 2. In afwijking van paragraaf 1 is de aanleg en het beheer van volgende privédistributienetten toegelaten :
1° privédistributienetten waarbij de distributie van elektriciteit of aardgas een inherent en ondergeschikt karakter heeft ten opzichte van het geheel van diensten die door de beheerder van het privédistributienet aan de achterliggende afnemer worden geleverd, zoals bij garageverhuur, bij verhuur van een studentenkamer, een verblijfplaats in een recreatie- of vakantiepark, een kamer in een rusthuis, de terbeschikkingstelling van een standplaats bij markten, evenementen en kermissen;
2° laadpunten voor voertuigen.
Een privédistributienet kan een openbare weg, waterloop, treinspoor of ander openbaar domein alleen kruisen als hiertoe toestemming van de distributienetbeheerder verkregen is. De netbeheerder beslist over de toestemming binnen een termijn van zestig dagen na ontvangst van de aanvraag. Als de netbeheerder oordeelt dat de toetsing van de aanvraag aan de voorwaarden uit dit hoofdstuk moeilijk tijdig uit te voeren is, dan deelt de netbeheerder aan de aanvrager mee dat de termijn van zestig dagen verlengd wordt tot een termijn van negentig dagen. De verlengingsbeslissing vermeldt de reden of de redenen voor het uitstel.
Als door de aanleg van een privédistributienet het openbaar domein of een gemeenteweg moet worden doorkruist, zijn de procedure en de voorwaarden, vermeld in artikel 4.1.27 en artikel 4.1.28, van overeenkomstige toepassing. De procedure kan door de beheerder van het privédistributienet pas worden aangevat als de toelating van de distributienetbeheerder, vermeld in het tweede lid, verworven is.
```

### flemish-energy-decree-2009 p-e3eaad15925407f74be605a1 (cited by lk-05d995b0-6c8c-4c1a-85bf-cb99f9e58964)

```text
De door de Vlaamse Nutsregulator toegekende groenestroom-certificaten en warmtekrachtcertificaten worden geregistreerd in een centrale databank. De Vlaamse Regering bepaalt de specificaties die per certificaat in de centrale databank moeten worden vermeld.
Voor de uitvoering van zijn taken heeft het VEKA lees- en schrijfrecht in die centrale databank.
De netbeheerders en de transmissienetbeheerder hebben lees- en schrijfrecht in die centrale databank, wat betreft de uitvoering van de taken die hen door of krachtens artikel 7.1.3 zijn opgedragen.
Jaarlijks wordt door de Vlaamse Nutsregulator uiterlijk op 31 januari het aantal groenestroomcertificaten en warmte-krachtcertificaten dat gedurende het vorige kalenderjaar aan rechtspersonen is toegekend, actief openbaar gemaakt. De voormelde openbaar- making bevat al de volgende elementen per rechtspersoon:
1° het ondernemingsnummer, vermeld in artikel III.17 van het Wetboek van economisch recht, van de certificaatgerechtigde en ook de naam, het postnummer, de gemeente en het land die aan dat ondernemingsnummer of vergelijk- baar identificatienummer gekoppeld zijn;
2° het adres van de productie-installatie waar de certificaten terechtkomen, op basis van het postnummer van het vestigingsnummer of de andere lokalisatieparameter in het dossierbehandelingssysteem;
3° per productie-installatie en per ondernemingsnummer: het vermogen en de datum van indienstname, de technologie, het aantal groenestroomcertificaten en warmte-krachtcertificaten dat per jaar gedurende de vorige tien jaar is toe- gekend, en de minimumsteunwaarde ervan, vermeld in artikel 7.1.6 en 7.1.7 van dit decreet.
De Vlaamse Nutsregulator kan voor de unieke identificatie van de gebruikers van de databank het ondernemingsnummer, het rijksregisternummer of het vreemdelingennummer opvragen en gebruiken.
De databank dient voor het verwerken en opvolgen van de aanvraag, de behandeling, de toekenning, de verhandeling, de vernietiging en de inlevering van groenestroomcertificaten en warmte-krachtcertificaten, alsook voor de handhaving van de certificatenverplichtingen, de verkoop van elektriciteit als groene stroom, en voor controle en transparantie van de certificatenmarkt, en de rapportering en controle van andere verplichtingen die door of krachtens titel V en VII van dit decreet worden ingesteld.
De Vlaamse Nutsregulator is de verwerkingsverantwoordelijke, vermeld in artikel 4, 7), van de algemene verordening gegevensbescherming.
De persoonsgegevens die in het kader van het toekennen van groenestroomcertificaten of warmte-krachtcertificaten worden verwerkt, worden bewaard tot één jaar na het verstrijken van de periode waarin de groenestroomcertificaten of warmte-krachtcertificaten geldig zijn als bedoeld in artikel 7.1.5.
```

### flemish-energy-decree-2009 p-b43722a93b1a28ac88a30bc2 (context by lk-05d995b0-6c8c-4c1a-85bf-cb99f9e58964)

```text
§ 1. Iedere persoon die in het jaar n-1 als toegangshouder geregistreerd stond in het toegangsregister van een elektriciteitsdistributienetbeheerder, een beheerder van een gesloten distributienet de beheerder van het plaatselijk vervoernet van elektriciteit of transmissienetbeheerder, op een afnamepunt in het Vlaamse Gewest, en geen netbeheerder is, is verplicht jaarlijks uiterlijk op 31 oktober van het jaar n, bij de Vlaamse Nutsregulator het aantal groenestroomcertificaten in te dienen dat bepaald wordt met toepassing van § 2 of § 4 in voorkomend geval.
```

### flemish-energy-decree-2009 p-bfcf2564e11e0d799137c268 (context by lk-1668085b-1c96-41da-97f2-4c5b919aa003)

```text
§ 1. Wat betreft installaties met startdatum voor 1 januari 2013 en gelegen in het Vlaamse Gewest, wordt een warmte-krachtcertificaat toegekend aan de eigenaar van de productie-installatie of de natuurlijke persoon of rechtspersoon die daartoe door hem werd aangewezen, voor iedere 1 000 kWh primaire energiebesparing die in de installatie wordt gerealiseerd door gebruik te maken van een kwalitatieve warmte-krachtinstallatie ten opzichte van referentie-installaties.
Een productie-installatie of een ingrijpende wijziging met startdatum voor 1 januari 2013 krijgt enkel warmte-krachtcertificaten gedurende een door de Vlaamse Regering bepaalde periode, waarbij het aantal warmte-krachtcertificaten dat gedurende deze periode wordt toegekend degressief afneemt volgens een door de Vlaamse Regering bepaalde formule.
```

### flemish-energy-decree-2009 p-a82f8b88fabae42a17aa6d8b (cited by lk-1668085b-1c96-41da-97f2-4c5b919aa003, lk-72b117ce-c25d-49b5-9417-811f978259da)

```text
§ 2. Wat betreft kwalitatieve warmte-krachtinstallaties of ingrijpende wijzigingen met startdatum vanaf 1 januari 2013 en gelegen in het Vlaamse Gewest, worden warmte-krachtcertificaten toegekend aan de eigenaar van een productie-installatie of de natuurlijke persoon of rechtspersoon die daartoe door hem werd aangewezen.
Een installatie of ingrijpende wijziging met startdatum vanaf 1 januari 2013 krijgt enkel warmte-krachtcertificaten gedurende de afschrijvingsperiode die in de berekeningsmethodiek voor de onrendabele top voor de WKK-technologie wordt gehanteerd.
Het aantal warmte-krachtcertificaten dat voor installaties of ingrijpende wijzigingen met startdatum vanaf 1 januari 2013 wordt toegekend voor elke 1 000 kWh primaire energiebesparing, gerealiseerd door gebruik te maken van een kwalitatieve warmte-krachtinstallatie ten opzichte van referentie-installaties, is gelijk aan 1, vermenigvuldigd met de van toepassing zijnde bandingfactor.
De Vlaamse Regering kan, in afwijking van het tweede lid, een alternatieve methode voor toekennen van warmte-krachtcertificaten vastleggen op basis van het aantal vollasturen gehanteerd in de berekeningsmethodiek van de onrendabele top voor die warmte-krachttechnologie.
```

### flemish-energy-decree-2009 p-69937574268f2ea3064ba575 (cited by lk-1668085b-1c96-41da-97f2-4c5b919aa003, lk-1e09bced-372f-43d6-bce1-14e1f70e2464, lk-72b117ce-c25d-49b5-9417-811f978259da)

```text
§ 3. De Vlaamse Regering kan, in afwijking van § 1 en § 2, tweede lid, bepalen dat aan installaties waaraan warmte-krachtcertificaten werden toegekend, na afloop van de periode waarin de installatie in aanmerking komt voor steun op grond van § 1 of § 2, tweede lid, extra warmte-krachtcertificaten worden toegekend.
De Vlaamse Regering legt ook de periode en de voorwaarden vast voor de toekenning van deze extra certificaten, inclusief de manier waarop de bandingfactoren voor deze extra steunperiode worden berekend.
Het aantal extra warmte-krachtcertificaten dat kan worden toegekend voor elke 1 000 kWh primaire energiebesparing die wordt gerealiseerd, is gelijk aan 1, vermenigvuldigd met de van toepassing zijnde bandingfactor.
De bandingfactor is in dit geval maximaal gelijk aan 0,75.
```

### flemish-energy-decree-2009 p-968299ef56c67e678fba09a8 (cited by lk-1e09bced-372f-43d6-bce1-14e1f70e2464, lk-72b117ce-c25d-49b5-9417-811f978259da)

```text
§ 4. De Vlaamse Regering legt de voorwaarden vast waaraan een warmte-krachtinstallatie moet voldoen om te worden beschouwd als een kwalitatieve warmte-krachtinstallatie en bepaalt de referentie-installaties.
```

### flemish-energy-decree-2009 p-b903afcce1bf96a68f3148aa (context by lk-1e09bced-372f-43d6-bce1-14e1f70e2464)

```text
§ 5. De Vlaamse Regering kan bepalen dat er geen warmte-krachtcertificaten worden toegekend voor de productie tijdens periodes met negatieve elektriciteitsprijzen. De Vlaamse Regering bepaalt hierbij de nadere modaliteiten.
```

### flemish-energy-decree-2009 p-1d66bafffb7190909ca0425c (cited by lk-5047a878-bea0-4798-b485-61fed7cef489, lk-6a1e4409-3493-43c5-ab67-1885ac60d5f8)

```text
§ 1. De tegemoetkomingen die ter uitvoering van deze titel worden toegekend aan natuurlijke personen, niet-commerciële instellingen en publiekrechtelijke rechtspersonen, kunnen maximaal 100 % van de in aanmerking komende kosten bedragen.
```

### flemish-energy-decree-2009 p-ae08539b4afa946bf68373d8 (cited by lk-5047a878-bea0-4798-b485-61fed7cef489, lk-6a1e4409-3493-43c5-ab67-1885ac60d5f8)

```text
§ 2. De tegemoetkomingen die ter uitvoering van deze titel worden toegekend aan kleine of middelgrote ondernemingen, kunnen maximaal 50 % van de in aanmerking komende kosten bedragen.
Als de onderneming een grote onderneming is, kunnen die tegemoetkomingen maximaal 40 % van de in aanmerking komende kosten bedragen.
De Vlaamse Regering past die maximumpercentages aan overeenkomstig de percentages die opgenomen zijn in de Europese kaderregeling inzake staatssteun ten behoeve van het milieu.
Alleen de extra investeringen die noodzakelijk zijn voor het verwezenlijken van de milieudoeleinden worden in aanmerking genomen, exclusief de voordelen van een eventuele capaciteitsverhoging, de kostenbesparingen gedurende de eerste vijf jaar van de gebruiksduur van de investeringen en de extra bijproducten gedurende diezelfde periode. Gestrande kosten komen niet in aanmerking.
```

### flemish-energy-decree-2009 p-2810816b518b890a08cd77e2 (context by lk-5047a878-bea0-4798-b485-61fed7cef489)

```text
Internationale organisaties en Europese instellingen die op basis van een zetelakkoord of een verdrag in België van belastingen op hun officieel gebruik zijn vrijgesteld, en die in de loop van het heffingsjaar volgens het toegangsregister titularis waren van een afnamepunt als vermeld in artikel 14.1.1, worden vrijgesteld van de heffing, vermeld in deze titel.
De organisaties en instellingen, vermeld in het eerste lid, kunnen bij de toegangshouder van het afnamepunt de terugbetaling vragen van de bij hen, conform artikel 14.2.2, § 1, door de toegangshouder van het afnamepunt geïnde bedragen. Indien die toegangshouder dat bedrag op basis van de procedure, vermeld in artikel 14.2.2, § 2, al ten gunste van het Energiefonds heeft doorgestort, dan wordt het verschil door hem in mindering gebracht van het bedrag van de heffing dat de toegangshouder op de volgende vervaldatum moet storten.
De Vlaamse Regering kan nadere regels vastleggen met betrekking tot de procedure voor de teruggave of verrekening, vermeld in het tweede lid.
```

### flemish-energy-decree-2009 p-294f421eeadaef2f1c814406 (context by lk-6a1e4409-3493-43c5-ab67-1885ac60d5f8)

```text
Behoudens de gevallen, vermeld in artikel 6.1.2, heeft iedere huishoudelijke afnemer recht op een ononderbroken toevoer van elektriciteit en aardgas.
De kosten voor de levering van elektriciteit en aardgas komen steeds ten laste van de huishoudelijke afnemer.
```

### flemish-energy-decree-2009 p-ea63dd46e505626028aa6840 (context by lk-9210d6ed-bb17-4518-9d22-9d92ed0cb588)

```text
De netbeheerder plaatst een digitale meter bij netgebruikers met een laagspanningsaansluiting < 56 kVA en in de volgende gevallen met voorrang:
1° bij nieuwbouw en ingrijpende renovatie;
2° bij verplichte metervervanging;
3° bij installatie van nieuwe decentrale productie-installaties met een maximaal AC-vermogen van 10 kVa;
4° bij vervanging van bestaande actieve budgetmeters en plaatsing van nieuwe budgetmeters;
5° ...;
6° bij vervanging van de meters die geplaatst werden in het proefproject slimme meters en in het proefproject digitale budgetmeter van de distributienetbeheerders;
7° op verzoek van de netgebruiker.
Op expliciete vraag van de netgebruiker in de situatie, vermeld in eerste lid, 3°, wordt de productiemeter vervangen door de netbeheerder en desgevallend gekoppeld aan de digitale meter. De netgebruiker staat in voor de kosten van deze productiemeter, de plaatsing en de indienststelling.
De Vlaamse Regering kan op basis van de kosten-batenanalyse bijkomende gevallen bepalen waarin de netbeheerder een digitale meter met voorrang plaatst.
De Vlaamse Regering bepaalt de timing en de modaliteiten voor het plaatsen van de meters, vermeld in het eerste en derde lid.
In afwijking van het eerste lid kan de distributienetbeheerder, in afwachting van de beschikbaarheid van een digitale meter die met de distributienetbeheerder via bekabeling communiceert, op vraag van de netgebruiker voorlopig een elektronische meter zonder communicatiemiddel plaatsen.
```

### flemish-energy-decree-2009 p-7f2ee419e93a2262a686f4fa (cited by lk-9210d6ed-bb17-4518-9d22-9d92ed0cb588)

```text
De Vlaamse Regering bepaalt de hoogte van de tegemoetkomingen en de in aanmerking komende kosten, vermeld in deze titel, en de nadere regels voor de aanvraag, de beoordeling van de aanvragen en het toekennen van de tegemoetkomingen. De Vlaamse Regering kan daarvoor aanvullende voorwaarden opleggen die losstaan van de doelstellingen van de steunregelingen, vermeld in deze titel.
De tegemoetkomingen, vermeld in het vorige lid, kunnen de vorm aannemen van een subsidie, een lening tegen een verlaagde rentevoet, een voorschot of een ander geldelijk voordeel.
```

### flemish-energy-decree-2009 p-e5fa294fb752a19c9bdc6cb0 (context by lk-9210d6ed-bb17-4518-9d22-9d92ed0cb588)

```text
De Vlaamse Regering kan op voorstel van de Vlaamse minister, bevoegd voor de energie, schulden die door een energiehuis ten aanzien van het Vlaamse Gewest in het kader van de uitvoering van artikel 8.2.2, artikel 8.3.1/1 of artikel van dit decreet werden gemaakt geheel of gedeeltelijk kwijtschelden. De Vlaamse Regering bepaalt de nadere regels met betrekking tot de modaliteiten en de voorwaarden waaronder deze kwijtschelding kan geschieden.
```

### flemish-energy-decree-2009 p-bbcce2fe3da826a901feb9bd (context by lk-abf94503-3706-4b35-b654-630332e91879)

```text
§ 3. Jaarlijks rapporteert de Vlaamse Regering aan het Vlaams Parlement over de gesloten energiebeleidsovereenkomsten.
```

### flemish-energy-decree-2009 p-3e8e8046cf6395509a3f2bf7 (cited by lk-abf94503-3706-4b35-b654-630332e91879)

```text
De Vlaamse Regering kan een steunprogramma opstellen met tegemoetkomingen ten voordele van natuurlijke personen die niet in aanmerking komen voor een tegemoetkoming als onderneming voor :
1° de toepassing van energiezuinige producten, technieken en systemen;
2° een rationeel energiebeheer;
3° de toepassing van hernieuwbare energietechnologieën.
```

### flemish-energy-decree-2009 p-61087a4225f67341177b8384 (context by lk-abf94503-3706-4b35-b654-630332e91879)

```text
De Vlaamse Regering kan een steunprogramma opstellen met tegemoetkomingen ten voordele van ondernemingen voor :
1° de toepassing van energiezuinige producten, technieken en systemen;
2° een rationeel energiebeheer;
3° de toepassing van hernieuwbare energietechnologieën;
4° het ondernemen van haalbaarheidsstudies voor de toepassing van energiezuinige producten, technieken en systemen of voor de toepassing van hernieuwbare energietechnologieën.
```

### flemish-energy-decree-2009 p-da443c5837b97a3caffcd889 (context by lk-af0e82cf-e1ea-4f20-a851-b4c01a0e321f)

```text
Als het VEKA vaststelt dat er in een residentieel of niet-residentieel gebouw in strijd met artikel 11.1/1.3 een stookolieketel of een ketellichaam is geplaatst of vervangen, legt het aan de betrokken aangifteplichtige een administratieve geldboete van 3000 euro op, vermeerderd met 2000 euro per gebouweenheid in het gebouw.
In afwijking van het eerste lid wordt de administratieve geldboete aan de eigenaar of de houder van een zakelijk recht op het gebouw opgelegd als de stookolieketel of het ketellichaam in strijd met artikel 11.1/1.3 werd geplaatst of vervangen los van werkzaamheden die vallen onder het toepassingsgebied van de energieprestatieregelgeving, vermeld in artikel 11.1.1.
De procedure, vermeld in artikel 13.4.8, is van overeenkomstige toepassing.
```

### flemish-energy-decree-2009 p-497eb5078a3e10484b4a1221 (cited by lk-af0e82cf-e1ea-4f20-a851-b4c01a0e321f)

```text
De Vlaamse Regering kan bepalen dat beschermde afnemers recht hebben op een tegemoetkoming die minstens 20 % hoger is dan de tegemoetkoming voor dezelfde aankoop of in aanmerking komende kosten, die gegeven wordt aan natuurlijke personen die geen beschermde afnemer zijn.
Onder voorbehoud van de toepassing van het eerste lid kunnen de tegemoetkomingen aan een beschermde afnemer maximaal 100 % van de in aanmerking komende kosten bedragen.
```

### flemish-energy-decree-2009 p-4841577d094613b2564379a4 (context by lk-af0e82cf-e1ea-4f20-a851-b4c01a0e321f)

```text
§ 1. Het VEKA houdt een energieprestatiedatabank bij. Het VEKA ziet erop toe dat regelmatig bijgewerkte lijsten met geregistreerde verslaggevers ter beschikking worden gesteld.
```

### flemish-energy-decree-2009 p-1d105bfb2ec6ed264d5da2a9 (context by lk-be4fc285-33d0-483d-879f-bdf3d06389b1)

```text
De Vlaamse Regering kan een veiligheidscode vaststellen die de technische maatregelen die noodzakelijk zijn voor de veiligheid met betrekking tot warmte- en koudedistributie bepaalt in het kader van het ontwerp, de aanleg, de exploitatie en de ingebruikstelling van alle installaties voor warmte- en koudedistributie in het Vlaamse Gewest en in het kader van de uitvoering van werken door derden aan of in de nabije omgeving van installaties voor koude- en warmtedistributie
```

### flemish-energy-decree-2009 p-c3f28a66a581ec0339f014da (cited by lk-be4fc285-33d0-483d-879f-bdf3d06389b1)

```text
§ 1. Groenestroomcertificaten en warmte-krachtcertificaten kunnen worden aangewend als in te dienen bewijsstuk in het kader van de certificatenverplichting, vermeld in respectievelijk artikel 7.1.10 en artikel 7.1.11.
```

### flemish-energy-decree-2009 p-706fe075820eaa65dd4b85c1 (context by lk-be4fc285-33d0-483d-879f-bdf3d06389b1)

```text
§ 2. Een groenestroomcertificaat of een warmte-krachtcertificaat kan slechts eenmaal worden ingediend in het kader van de certificatenverplichting, in de zin van § 1.
```

### flemish-energy-decree-2009 p-1e69c87bed115e03eaf5a9b3 (context by lk-c2cafba2-c0b1-42ae-8f66-41ab199025fc)

```text
§ 5. De netbeheerder kan de uitbetaling schorsen van de minimumsteun, bedoeld in § 1 en § 3, aan installaties, aangesloten op zijn net of op gesloten distributienetten, gekoppeld aan zijn net, indien deze niet voldoen aan de verplichtingen, opgelegd in of krachtens de technische reglementen, vermeld in artikel 4.2.1, tot alsnog aan deze verplichtingen wordt voldaan.
```

### flemish-energy-decree-2009 p-d00ed4922b22a0c7a23ed07e (cited by lk-c2cafba2-c0b1-42ae-8f66-41ab199025fc)

```text
De Vlaamse Regering kan besluiten om, na advies van de Vlaamse Nutsregulator, in het kader van de verplichtingen van artikelen 7.1.10 en 7.1.11, certificaten te aanvaarden die respectievelijk worden toegekend voor elektriciteitsproductie uit hernieuwbare energie en primaire energiebesparing door kwalitatieve warmtekrachtkoppeling in installaties buiten het Vlaamse Gewest.
Voor het aanvaarden van de in het eerste lid vermelde certificaten dienen een aantal randvoorwaarden vervuld te zijn. Die randvoorwaarden hebben betrekking op het bestaan van gelijke of gelijkwaardige garanties inzake de aflevering en op de goede werking van de certificatenmarkt.
De Vlaamse Regering stelt de procedure en voorwaarden vast voor de aanvaarding van dergelijke certificaten in het kader van de verplichtingen van artikelen 7.1.10 en 7.1.11. De Vlaamse Regering kan een voorwaarde tot wederkerigheid instellen.
De Vlaamse Regering sluit hierover een samenwerkingsakkoord af met de federale overheid, de andere gewesten of andere landen.
```

### flemish-energy-decree-2009 p-9394ff9534c4234b8c88a434 (context by lk-c2cafba2-c0b1-42ae-8f66-41ab199025fc)

```text
Een garantie van oorsprong kan alleen worden ingeleverd op de wijze, vermeld in artikel 7.1/1.2, voor de staving van de levering van een hoeveelheid energie uit hernieuwbare energiebronnen of kwalitatieve warmte-krachtkoppeling, als die levering plaatsvindt binnen twaalf maanden na het einde van de productieperiode van de energie waarvoor de garanties van oorsprong werden toegekend.
De Vlaamse Nutsregulatorkan een garantie van oorsprong, die nog ingeleverd kan worden, op verzoek van de eigenaar ervan vernietigen. De betrokken eigenaar kan aan de Vlaamse Nutsregulatorvragen om de vernietiging van de garanties van oorsprong in kwestie te attesteren.
```

### flemish-energy-decree-2009 p-43bdff0709c7d91fb5e4b125 (context by lk-d0784744-bf1e-4c90-a855-4d57dcb4ec7c)

```text
De warmte- of koudeleverancier of, als dat van toepassing is, de tussenpersoon bij de levering van thermische energie voert onder meer de volgende taken uit:
1° de levering van thermische energie;
2° de facturatie voor de levering van thermische energie en voor het gebruik van het warmte- of koudenet;
3° het garanderen van het evenwicht tussen de injectie van thermische energie door de warmteproducenten met wie hij een overeenkomst heeft gesloten, en de warmte- of koudeafname van zijn afnemers van thermische energie;
3°/1 informatieverlening;
4° de behandeling van de klachten van zijn klanten;
5° het nemen van maatregelen van sociale aard, zoals beschermingsmaatregelen bij wanbetaling en opzegging van het leveringscontract.
De Vlaamse Regering kan nadere regels uitvaardigen voor de taken, vermeld in het eerste lid. In die regels kunnen de taken van de warmte- of koudeleveranciers en de tussenpersonen bij de levering van thermische energie verder worden gepreciseerd en geconcretiseerd.
```

### flemish-energy-decree-2009 p-7642a14ea9868ffd34a363b7 (cited by lk-d0784744-bf1e-4c90-a855-4d57dcb4ec7c)

```text
Het op ondernemingsniveau of vestigingsniveau verschuldigde bedrag van de door financieringssteun voor hernieuwbare energie en kwalitatieve warmte-krachtkoppeling ontstane kosten wordt beperkt tot 0,5% van de bruto toegevoegde waarde van de betrokken onderneming of vestiging, wanneer deze deel uitmaakt van een sector die een aanzienlijk risico loopt op delokalisatie, en tot 1% van de bruto toegevoegde waarde van de betrokken onderneming of vestiging, wanneer deze deel uitmaakt van een sector die risico loopt op delokalisatie. Dit houdt in dat in afwijking van artikel 7.1.10, § 3, en artikel 7.1.11, § 2/1, de factor Ev, vermeld in artikel 7.1.10, § 2, en artikel 7.1.11, § 2, wordt verminderd met 100% van de hoeveelheid elektriciteit die werd afgenomen op het afnamepunt van de betrokken onderneming of vestigingseenheid naar rato van de hoeveelheid elektriciteit die werd afgenomen op het afnamepunt gedurende de periode in het jaar n-1 waarvan de certificaatplichtige, vermeld in artikel 7.1.10, § 1, en artikel 7.1.11, § 1, toegangshouder was.
De Vlaamse Regering bepaalt de te volgen procedures, alsmede de modaliteiten en voorwaarden waaraan moet worden voldaan voor het verkrijgen van deze vermindering. De Vlaamse Regering maakt de toepassing van deze paragraaf afhankelijk van het storten van een bijdrage in het Energiefonds in het jaar n-1.
De Vlaamse Regering zorgt met toepassing van het eerste en het tweede lid en alleen als er op het federale niveau een gelijkaardige regeling bestaat, in het jaar N voor een verrekening of terugbetaling van een bedrag ter grootte van het door de federale overheid vastgestelde op ondernemingsniveau of vestigingsniveau in het jaar N-1 door die onderneming of vestiging verschuldigde en betaalde bedrag van de door financieringssteun voor hernieuwbare energie en kwalitatieve warmtekrachtkoppeling op federaal niveau ontstane kosten. De Vlaamse Regering stelt in het kader van die verrekening of terugbetaling echter een plafond vast van een percentage van het in het jaar n-1 in totaal verschuldigde bedrag, vermeld in het eerste lid, dat die verrekening of terugbetaling niet mag overschrijden.
```

### flemish-energy-decree-2009 p-fec35aa385277d88b870c83e (context by lk-d0784744-bf1e-4c90-a855-4d57dcb4ec7c)

```text
De Vlaamse Regering bepaalt de voorwaarden waaraan de energiehuizen moeten voldoen om in het kader van de taken, vermeld in artikel 9.1.1, door het Vlaamse Gewest te worden aanvaard.
Onverminderd het eerste lid voldoet elk energiehuis om als kredietbemiddelaar of kredietgever als vermeld in artikel 9.1.1, 1°, op te treden minstens aan de volgende voorwaarden:
1° het beschikt over rechtspersoonlijkheid;
2° het beschikt over de nodige expertise en kritische capaciteit op technisch, juridisch, financieel en boekhoudkundig vlak;
3° het kan werken volgens het derde-investeerderprincipe en fungeren als lokale ESCO in het kader van de financiering van tussenkomsten voor de door de Vlaamse Regering vastgestelde doelgroep;
4° het kan de sociale begeleiding van de door de Vlaamse Regering vastgestelde doelgroep garanderen.
```

### flemish-energy-decree-2009 p-0004450c0e9527c825bd82c5 (context by lk-d0df42cc-b9ee-4d40-bd67-4482c95aeaec)

```text
§ 1. De netbeheerders kennen een minimumsteun toe voor de productie van elektriciteit die is opgewekt in kwalitatieve warmte-krachtinstallaties die aangesloten zijn op hun net en op gesloten distributienetten, gekoppeld aan hun net, voor zover de producent zelf daarom verzoekt. Als bewijs van zijn productie van elektriciteit uit kwalitatieve warmte-krachtkoppeling draagt de producent het overeenstemmende aantal warmte-krachtcertificaten over aan de betrokken netbeheerder.
Een warmte-krachtcertificaat kan maar eenmaal aan een netbeheerder worden overgedragen. Er kan geen steun worden verleend voor elektriciteit uit kwalitatieve warmte-krachtkoppeling waarvoor het betreffende warmtekrachtcertificaat niet kan worden aanvaard in het kader van artikel 7.1.11. Er kan geen steun meer worden verleend als het warmte-krachtcertificaat op het moment van het aanbieden aan de netbeheerder nog minder dan twaalf maanden geldig is.
De minimumsteun bedraagt 27 euro per overgedragen warmte-krachtcertificaat. Voor installaties in gebruik genomen vanaf 1 januari 2012 en met startdatum voor 1 januari 2013 bedraagt de minimumsteun 31 euro per overgedragen warmte-krachtcertificaat. Aan installaties met startdatum vanaf 1 januari 2013 wordt een minimumsteun gegeven van 31 euro per overgedragen warmte-krachtcertificaat dat werd toegekend met toepassing van artikel 7.1.2, § 2.
De verplichting, vermeld in het eerste lid, geldt voor warmte-krachtinstallaties waarvoor de certificatenaanvraag werd ingediend na 30 juni 2006 en loopt over een periode van tien jaar vanaf de datum van indienstneming van de warmte-krachtinstallatie. Voor installaties die een startdatum vanaf 1 januari 2013 hebben, loopt de verplichting tot het einde van de periode waarin warmte-krachtcertificaten worden toegekend.
```

### flemish-energy-decree-2009 p-b80aa551566400ce8ca12b07 (cited by lk-d0df42cc-b9ee-4d40-bd67-4482c95aeaec)

```text
§ 2. De netbeheerders brengen minstens één keer per jaar warmte-krachtcertificaten die aan hen werden overgedragen op de markt om de kosten die verbonden zijn aan de verplichting, vermeld in paragraaf 1, te recupereren. De Vlaamse Nutsregulator zorgt voor de transparantie en de regulariteit van de verkoop van die warmtekrachtcertificaten door de netbeheerders. De Vlaamse Regering kan nadere regels bepalen betreffende de manier waarop, de voorwaarden waaronder en het tijdsbestek waarbinnen de netbeheerder de certificaten terug op de markt brengt.
De lijsten van de overgedragen warmte-krachtcertificaten en van de warmte-krachtcertificaten die door de netbeheerders op de markt werden gebracht, worden maandelijks door de netbeheerders aan de Vlaamse Nutsregulator meegedeeld.
Vanaf het jaar 2010 verrekenen de netbeheerders, met uitzondering van de netbeheerder die overeenkomstig de federale Elektriciteitswet ook als transmissienetbeheerder is aangeduid, jaarlijks in het jaar n onderling de meerkosten van de verplichting, vermeld in paragraaf 1, in verhouding tot de hoeveelheden verdeelde elektriciteit in het jaar n-1. De te verdelen kosten worden per netbeheerder beperkt tot een percentage van het distributiebudget, dat overeenstemt met het aandeel dat de kosten van de verplichting voor alle betrokken netbeheerders samen vertegenwoordigt in het totale distributiebudget, plus 5 %.
Vanaf het jaar 2015 verrekenen de netbeheerders, met uitzondering van de netbeheerder die overeenkomstig de federale Elektriciteitswet ook als transmissienetbeheerder is aangeduid, jaarlijks in het jaar n onderling de kosten van de verplichting, vermeld in paragraaf 1, in verhouding tot de hoeveelheden verdeelde elektriciteit in het jaar n-1.
```

### flemish-energy-decree-2009 p-783d7ff74ce1d0e3fa8d37e7 (context by lk-d0df42cc-b9ee-4d40-bd67-4482c95aeaec)

```text
§ 3.De netbeheerder die overeenkomstig de federale Elektriciteitswet ook als transmissienetbeheerder is aangewezen, kent voor kwalitatieve warmte-krachtinstallaties die aangesloten zijn op het transmissienet, of voor installaties in eilandwerking, een minimumsteun, als vermeld in paragraaf 1, toe per overgedragen warmte-krachtcertificaat dat werd toegekend met toepassing van artikel 7.1.2, § 2.
De netbeheerder die overeenkomstig de federale Elektriciteitswet ook als transmissienetbeheerder is aangewezen, kent voor kwalitatieve warmte-krachtinstallaties die aangesloten zijn op het transmissienet, of voor installaties in eilandwerking en die een startdatum hebben van voor 1 januari 2013, een minimumsteun toe van 18 euro per overgedragen warmte-krachtcertificaat dat vanaf 1 juli 2013 werd toegekend met toepassing van artikel 7.1.2, § 1.
Paragraaf 1 en 2, eerste en tweede lid, zijn van overeenkomstige toepassing.
```

### flemish-energy-decree-2009 p-ff9a2e159d898716d8d29859 (context by lk-e1a3e6ba-f94b-41fd-97fa-d426c0bdf121)

```text
De netbeheerder heeft het recht op toegang tot de ruimte(s) waardoor de aansluitkabel loopt of de ruimte waarin de elektriciteits- of aardgasmeter is opgesteld en waarover hij het eigendoms- of gebruiksrecht heeft, voor werken aan de aansluiting, de plaatsing, de inschakeling, de controle of de meteropname van de elektriciteitsmeter, inclusief de budgetmeter voor elektriciteit en de stroombegrenzer, of van de aardgasmeter, inclusief de budgetmeter voor aardgas.
De netgebruiker verschaft de netbeheerder onmiddellijk toegang op eenvoudig mondeling verzoek na behoorlijke legitimatie.
```

### flemish-energy-decree-2009 p-c4629310b02790b1635bee8e (cited by lk-e1a3e6ba-f94b-41fd-97fa-d426c0bdf121)

```text
Om de drie jaar, en voor het eerst vóór 1 oktober van het jaar dat volgt op de inwerkingtreding van dit decreet, legt de Vlaamse Regering een evaluatierapport over de certificatenverplichtingen hernieuwbare energie en kwalitatieve warmtekrachtkoppeling voor aan het Vlaams Parlement. Dat rapport evalueert de effecten en de kosteneffectiviteit van de certificatenverplichtingen.
```

### flemish-energy-decree-2009 p-7d14118ddba6c764bb3b670c (context by lk-e1a3e6ba-f94b-41fd-97fa-d426c0bdf121)

```text
De tegemoetkomingen die op basis van de steunprogramma's in deze titel kunnen worden toegekend ter bevordering van het rationeel energiegebruik, het rationeel energiebeheer, het gebruik van hernieuwbare energiebronnen, worden toegekend binnen de perken van de beschikbare kredieten van het Energiefonds of de algemene uitgavenbegroting.
```

### flemish-energy-decree-2009 p-825cb6ff052f0bb67672f56b (context by lk-fc1d4919-64ab-4bd7-a32d-ce90ca5bdebc)

```text
§ 2. Wat installaties betreft die elektriciteit opwekken uit hernieuwbare energiebronnen met startdatum vanaf 1 januari 2013 en gelegen in het Vlaamse Gewest, worden groenestroomcertificaten toegekend aan de eigenaar van een productie-installatie of de natuurlijke persoon of rechtspersoon die daartoe door hem werd aangewezen.
In afwijking van het eerste lid worden, als het fotovoltaïsch zonne-energiesysteem in aanmerking komt om te voldoen aan de verplichting, vermeld in artikel 11.1.3, geen groenestroomcertificaten toegekend voor de opwekking van de hoeveelheid elektriciteit uit zonne-energie die nodig is om aan die voorwaarde te voldoen. Voor de hoeveelheid elektriciteit die door het fotovoltaïsche zonne-energiesysteem wordt geproduceerd bovenop de hoeveelheid die nodig is om aan die verplichting, vermeld in artikel 11.1.3, te voldoen, worden wel groenestroomcertificaten toegekend.
Een installatie met startdatum vanaf 1 januari 2013 krijgt enkel groenestroomcertificaten gedurende de afschrijvingsperiode die in de berekeningsmethodiek van de onrendabele top voor die hernieuwbare energietechnologie wordt gehanteerd.
Het aantal groenestroomcertificaten dat wordt toegekend voor elke 1 000 kWh elektriciteit die wordt opgewekt uit hernieuwbare energiebronnen in installaties met startdatum vanaf 1 januari 2013, is gelijk aan 1, vermenigvuldigd met de van toepassing zijnde bandingfactor.
De Vlaamse Regering kan de toekenning van groenestroomcertificaten ook beperken op basis van het aantal vollasturen die gehanteerd worden in de berekeningsmethodiek van de onrendabele top voor die hernieuwbare energietechnologie. De Vlaamse Regering kan daarnaast voor nieuwe installaties en verlengingsaanvragen met betrekking tot de periodes, vermeld in artikel 7.1.1, § 1, vierde en vijfde lid, van bestaande installaties het aantal groenestroomcertificaten begrenzen tot een bepaalde hoeveelheid groenestroomcertificaten.
Bij productie-installaties voor fotovoltaïsche zonne-energie met startdatum vanaf 1 januari 2013 komen uitbreidingen die vanaf 1 september 2019 tot en met 31 december 2022 in dienst genomen zijn en die aangesloten zijn op hetzelfde toegangspunt, waarbij het gezamenlijke maximale vermogen van de omvormers van de installatie na de uitbreiding meer bedraagt dan 5 MW, niet in aanmerking voor het toekennen van groenestroomcertificaten, voor zover niet minstens 36 maanden verstreken zijn vanaf de ingebruikname van de installatie of de ingebruikname van de laatste uitbreiding op dat toegangspunt.
```

### flemish-energy-decree-2009 p-73726890726178f5fbbe549b (cited by lk-fc1d4919-64ab-4bd7-a32d-ce90ca5bdebc)

```text
§ 3. De Vlaamse Regering kan, in afwijking van § 2, derde lid, bepalen dat aan installaties waaraan groenestroomcertificaten werden toegekend, na afloop van de periode waarin de installatie voor steun in aanmerking komt op grond van § 2, derde lid, extra groenestroomcertificaten worden toegekend. Installaties die als brandstof gebruikmaken van biomassa komen echter niet in aanmerking voor een dergelijke verlenging.
De Vlaamse Regering legt de periode en de voorwaarden vast voor de toekenning van die extra certificaten, inclusief de manier waarop de bandingfactoren voor die extra steunperiode worden berekend.
Het aantal extra groenestroomcertificaten dat kan worden toegekend voor elke 1 000 kWh elektriciteit die wordt opgewekt uit hernieuwbare energiebronnen in een dergelijke installatie, is gelijk aan 1, vermenigvuldigd met de van toepassing zijnde bandingfactor. De bandingfactor is maximaal gelijk aan Btot
```

### flemish-energy-decree-2009 p-d54157b112d0dc647eec92f4 (context by lk-fc1d4919-64ab-4bd7-a32d-ce90ca5bdebc)

```text
§ 4. De Vlaamse Regering kan bepalen dat er geen groenestroomcertificaten worden toegekend voor de productie tijdens periodes met negatieve elektriciteitsprijzen. De Vlaamse Regering bepaalt hierbij de nadere modaliteiten.
```

