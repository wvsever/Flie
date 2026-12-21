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
  "seconds": 8.4,
  "detail": "run by the remote factory executor at 3205461780bab2bf7f80fb2e79e6c0798892f1be"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 3.3,
  "detail": "run by the remote factory executor at 3205461780bab2bf7f80fb2e79e6c0798892f1be"
 }
]
```

## lk-9210d6ed-bb17-4518-9d22-9d92ed0cb588

- inputSha256: `4b07366765447efa1aa69e8e47e352c7f2035b394852515de49991c57f122348`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-ea63dd46e505626028aa6840 (context), flemish-energy-decree-2009/p-7f2ee419e93a2262a686f4fa (cited), flemish-energy-decree-2009/p-e5fa294fb752a19c9bdc6cb0 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-9210d6ed-bb17-4518-9d22-9d92ed0cb588","kind":"financial","title":"Delegated conditions and forms of energy support","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-7f2ee419e93a2262a686f4fa","versionId":"1426134","versionStart":"2021-06-16","quote":"De Vlaamse Regering bepaalt de hoogte van de tegemoetkomingen en de in aanmerking komende kosten, vermeld in deze titel, en de nadere regels voor de aanvraag, de beoordeling van de aanvragen en het toekennen van de tegemoetkomingen. De Vlaamse Regering kan daarvoor aanvullende voorwaarden opleggen die losstaan van de doelstellingen van de steunregelingen, vermeld in deze titel."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-7f2ee419e93a2262a686f4fa","versionId":"1426134","versionStart":"2021-06-16","quote":"De tegemoetkomingen, vermeld in het vorige lid, kunnen de vorm aannemen van een subsidie, een lening tegen een verlaagde rentevoet, een voorschot of een ander geldelijk voordeel."}],"actor":{"text":"Flemish Government","evidenceIds":["e1","e2"]},"action":{"text":"Determines support amounts, eligible costs and application, assessment and award rules; may impose additional conditions.","evidenceIds":["e1","e2"]},"limitations":["Article 8.7.1: subsidy, reduced-interest loan, advance or other financial advantage are possible forms, not guaranteed eligibility.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-932f55c0-377b-4405-a05d-a218785c5124

- inputSha256: `a43036abf1750c9572e787bbce1fbe115c86a1b7462ae66dc8fd42680b6209d4`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-58a0b1cd6184426e691c7d52 (context), flemish-energy-decree-2009/p-40e24aa805d8c6d320f15826 (cited), flemish-energy-decree-2009/p-06e98f08af011158dcbcd225 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-932f55c0-377b-4405-a05d-a218785c5124","kind":"obligation","title":"Flemish closed distribution network access refusal and suspension safeguards","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-40e24aa805d8c6d320f15826","versionId":"1540845","versionStart":"2026-03-21","quote":"Een beheerder van een gesloten distributienet kan de toegang tot zijn net alleen weigeren, beëindigen of opschorten in één of meer van onderstaande gevallen :"},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-40e24aa805d8c6d320f15826","versionId":"1540845","versionStart":"2026-03-21","quote":"zijn net beschikt niet over voldoende capaciteit om het vervoer te verzekeren;"},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-40e24aa805d8c6d320f15826","versionId":"1540845","versionStart":"2026-03-21","quote":"de veilige en betrouwbare werking van zijn net komt in het gedrang;"},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-40e24aa805d8c6d320f15826","versionId":"1540845","versionStart":"2026-03-21","quote":"de aanvrager van de toegang tot het net voldoet niet of de toegangshouder voldoet niet meer aan de voorwaarden voor toegang tot zijn net"},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-40e24aa805d8c6d320f15826","versionId":"1540845","versionStart":"2026-03-21","quote":"Bij een weigering, beëindiging of opschorting van de toegang tot zijn net stuurt de beheerder van het gesloten distributienet aan de aanvrager van de toegang tot zijn net of aan de toegangshouder een schriftelijke en gemotiveerde verklaring."},{"id":"e6","sourceId":"flemish-energy-decree-2009","passageId":"p-40e24aa805d8c6d320f15826","versionId":"1540845","versionStart":"2026-03-21","quote":"De beheerder van het gesloten distributienet kan de toegang tot zijn net alleen opschorten of beëindigen na voorafgaande toestemming door de Vlaamse Nutsregulator"},{"id":"e7","sourceId":"flemish-energy-decree-2009","passageId":"p-40e24aa805d8c6d320f15826","versionId":"1540845","versionStart":"2026-03-21","quote":"bij overmacht of een noodsituatie, zoals omschreven in het van toepassing zijnde technisch reglement;"},{"id":"e8","sourceId":"flemish-energy-decree-2009","passageId":"p-40e24aa805d8c6d320f15826","versionId":"1540845","versionStart":"2026-03-21","quote":"in geval de toegangshouder geen evenwichtsverantwoordelijke of bevrachter meer heeft;"},{"id":"e9","sourceId":"flemish-energy-decree-2009","passageId":"p-40e24aa805d8c6d320f15826","versionId":"1540845","versionStart":"2026-03-21","quote":"de beheerder van het gesloten distributienet oordeelt dat er een ernstig risico bestaat voor de veiligheid van personen of materieel;"},{"id":"e10","sourceId":"flemish-energy-decree-2009","passageId":"p-40e24aa805d8c6d320f15826","versionId":"1540845","versionStart":"2026-03-21","quote":"voor een individueel toegangspunt, het aansluitingsvermogen op aanzienlijke wijze overschreden wordt."}],"actor":{"text":"Operator of a closed distribution network.","evidenceIds":["e1"]},"action":{"text":"Article 4.6.9(3) restricts refusal, termination or suspension to insufficient capacity, threatened safe and reliable operation, or failure to meet applicable access conditions. Written reasoned notice is required. Suspension or termination generally requires prior regulator consent.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10"]},"exceptions":[{"text":"Four exceptions to prior consent: force majeure/emergency, loss of balance responsible party or shipper, serious safety risk, or substantial exceedance of connection capacity at an individual access point.","evidenceIds":["e7","e8","e9","e10"]}],"limitations":["P1-011 package rq-f2ece3b5471b70290ab4e27ed2907510; archived Codex versions beginning 21 March 2026. Verify authentic current version and date conditions.","The exceptions concern prior consent, not blanket permission to disconnect. Distinguish closed and private distribution networks, applicable technical rules, and the dispute process under paragraph 4.","Independent review required. No executable rule; empty collections do not imply absence."]}
```

## lk-93c0fb26-a348-4bd0-8dcb-26af2cac4681

- inputSha256: `ef14e7359ce2ad3977789729dd3b1c4d5f59ae9abb66ca47dbd7e9bd72a7c06d`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-71790c4164a455d6318b777b (context), flemish-energy-decree-2009/p-4d75801e13e1667bd954725a (cited), flemish-energy-decree-2009/p-0762a7d99d7c7b4f4bcbe22c (context)

```json
{"schemaVersion":"1.1.0","id":"lk-93c0fb26-a348-4bd0-8dcb-26af2cac4681","kind":"financial","title":"Energy specialist and reporter fees","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-4d75801e13e1667bd954725a","versionId":"1410207","versionStart":"2011-12-15","quote":"De retributie is hoofdelijk verschuldigd door de verslaggever of de energiedeskundige. De retributie moet binnen de door de Vlaamse Regering bepaalde termijn worden betaald aan de door de Vlaamse Regering aangewezen ontvangers."}],"actor":{"text":"EPB reporter or energy expert","evidenceIds":["e1"]},"action":{"text":"Pay the fee to the recipient designated by the Flemish Government.","evidenceIds":["e1"]},"timing":[{"text":"Within the period determined by the Flemish Government.","evidenceIds":["e1"]}],"limitations":["Article 11.3.1 §3: §§1–2 concern examinations or training and delegated fee rules; verify when fees actually apply.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-93e64d05-e69e-4eab-bc84-10c85051a9be

- inputSha256: `a95b80e3d7166ccdf006096ce4bf70e53fb1a0f1a982e95d405f0c55cd28a167`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-33f28e5774e123ef79c2683d (context), flemish-energy-decree-2009/p-60fe4db55083fa2bcfd7bdaf (cited), flemish-energy-decree-2009/p-98d31684e3ee09b60910b22c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-93e64d05-e69e-4eab-bc84-10c85051a9be","kind":"financial","title":"Missing valid EPC sanctions and repeated compliance deadlines","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-60fe4db55083fa2bcfd7bdaf","versionId":"1540880","versionStart":"2026-03-21","quote":"§ 2. Als zou blijken dat de eigenaar of gebruiker van een gebouw die krachtens artikel 11.2.1, § 1, eerste lid, over een energieprestatiecertificaat moet beschikken, niet over een geldig energieprestatiecertificaat beschikt, legt het VEKA hem, op voorwaarde dat de eigenaar of gebruiker werd gehoord of naar behoren werd opgeroepen, een administratieve geldboete op die niet lager is dan 500 euro, en niet hoger dan 5.000 euro."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-60fe4db55083fa2bcfd7bdaf","versionId":"1540880","versionStart":"2026-03-21","quote":"Het VEKA kan een nieuwe termijn vastleggen waarbinnen de op grond van artikel 11.2.1, §1, eerste lid, vastgestelde verplichting alsnog moet worden nageleefd."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-60fe4db55083fa2bcfd7bdaf","versionId":"1540880","versionStart":"2026-03-21","quote":"Als de eigenaar of gebruiker van het gebouw bij het verstrijken van de termijn, vermeld in het tweede lid, nog steeds in gebreke blijft, legt het VEKA hem een nieuwe administratieve geldboete op als bedoeld in het eerste lid. Het VEKA legt ook een nieuwe termijn vast waarbinnen de betreffende verplichting alsnog moet worden nageleefd. Deze procedure wordt herhaald tot aan de op grond van artikel 11.2.1, §1, eerste lid, vastgestelde verplichting is voldaan."}],"actor":{"text":"Owner or user required to possess a valid EPC.","evidenceIds":["e1"]},"action":{"text":"Article 13.4.10(2) requires a fine of EUR 500–5,000 when a required valid EPC is absent after hearing or proper summons. VEKA may set a new compliance deadline; continued default triggers renewed fines in the same range and new deadlines until compliance.","evidenceIds":["e1","e2","e3"]},"limitations":["P1-011 package rq-fa5b756d52c7318f0a36359912d42929. Archived Codex versions beginning 21 March 2026; verify authentic current text and commencement.","Establish actual underlying EPC obligation under article 11.2.1(1), applicable certificate type and notice.","Independent review required. No executable rule; empty collections do not imply absence."]}
```

## lk-99643c6c-84ef-41f0-81d1-e73e2e1571fc

- inputSha256: `76572c3ae1ed064520649e587cc455a7c9e1712b3b887b859780c0e90bb83034`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-e0270784cce543d79d90ca1d (context), flemish-energy-decree-2009/p-374ffb88b2e95241f1d431c2 (cited), flemish-energy-decree-2009/p-c8c2f0873eb562fe4022f1b9 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-99643c6c-84ef-41f0-81d1-e73e2e1571fc","kind":"reference","title":"Non-reserved technical flexibility in unforeseen operational conditions","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-374ffb88b2e95241f1d431c2","versionId":"1540836","versionStart":"2026-03-21","quote":"§ 2. In geval van onvoorziene uitzonderlijke netuitbatingsomstandigheden en als alle commerciële middelen uitgeput zijn, tenzij de aankoop ervan economisch niet efficiënt is, kan de elektriciteitsdistributienetbeheerder of de beheerder van het plaatselijk vervoernet de modulatie van productie-installaties en elektriciteitsopslagfaciliteiten verplichten. Deze situatie wordt niet-gereserveerde technische flexibiliteit genoemd."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-374ffb88b2e95241f1d431c2","versionId":"1540836","versionStart":"2026-03-21","quote":"De Vlaamse Regering bepaalt, na advies van de Vlaamse Nutsregulator, op welke productie-installaties en elektriciteitsopslagfaciliteiten het eerste lid van toepassing is."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-374ffb88b2e95241f1d431c2","versionId":"1540836","versionStart":"2026-03-21","quote":"De nadere regels over de onvoorziene uitzonderlijke netuitbatingsomstandigheden en de economische efficiëntie en de uitputting van de commerciële middelen, vermeld in het eerste lid, worden opgenomen in het technisch reglement distributie elektriciteit en het technisch reglement plaatselijk vervoer van elektriciteit."}],"actor":{"text":"Electricity distribution or local electricity transport network operator","evidenceIds":["e1","e2","e3"]},"action":{"text":"May require modulation of designated production or electricity storage installations during unforeseen exceptional operating conditions.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Commercial means exhausted unless purchase economically inefficient; Government-designated installation categories.","evidenceIds":["e1","e2","e3"]}],"limitations":["Article 4.1.17/5.. Verify operative version, precise referenced conditions, implementing rules and project-specific classification. Historical dates, rates and support periods do not establish current eligibility. Where a schedule is cited, use exact source rows, not this summary.","Archived wording only; independent legal review required. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-9972e52d-3d6c-4c75-9e44-4c104986450e

- inputSha256: `ad04bd56961a7f89391b604e250754a3c9d7fdd322cb7963850112bcfd939a97`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-11c1666eff56d1bbe1a20e1a (context), flemish-energy-decree-2009/p-ece2138c7fba1978dc5c6c4a (cited), flemish-energy-decree-2009/p-83fd66b81172fddba6f832a4 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-9972e52d-3d6c-4c75-9e44-4c104986450e","kind":"reference","title":"Delegated technical conditions for EV charging installations","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-ece2138c7fba1978dc5c6c4a","versionId":"1409363","versionStart":"2020-12-05","quote":"§ 4. De Vlaamse Regering kan de voorwaarden bepalen waaraan de onderdelen van de elektrische installatie, zoals de oplaadpunten, leidingen, goten, aansluiting en hoofdschakelen verdeelbord, moeten voldoen."}],"actor":{"text":"Flemish Government","evidenceIds":["e1"]},"action":{"text":"May determine conditions for electrical installation components, including charging points, conduits, cable trays, connection and switchboards.","evidenceIds":["e1"]},"limitations":["Article 11/1.1.1 §4. Delegation only; verify implementing regulations and electrical installation requirements.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-9aac156d-bae7-4a74-970a-bd61a285b1eb

- inputSha256: `482cfc2426b856f111bf9631379f55acff4093a9775898eee74bf8af3648ca2b`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-364617f75ab4cddb0d404bbf (context), flemish-energy-decree-2009/p-b4defe7d5b5c1b4072f362bf (cited), flemish-energy-decree-2009/p-344b351dd1802cdfd3e1980d (context)

```json
{"schemaVersion":"1.1.0","id":"lk-9aac156d-bae7-4a74-970a-bd61a285b1eb","kind":"reference","title":"Energy fraud findings and objections","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-b4defe7d5b5c1b4072f362bf","versionId":"1413953","versionStart":"2021-01-01","quote":"De Vlaamse Regering wijst binnen de grenzen en onder de voorwaarden die ze bepaalt, de personeelsleden van de netbeheerders of de werkmaatschappij aan om energiefraude te detecteren en vast te stellen door middel van zintuiglijke waarneming of door gebruik te maken van meetgegevens in een verslag van vaststelling."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-b4defe7d5b5c1b4072f362bf","versionId":"1413953","versionStart":"2021-01-01","quote":"De Vlaamse Regering kan nadere regels vastleggen met betrekking tot de vorm en de inhoud van het verslag van vaststelling en de voorwaarden waaronder dit ter kennis wordt gebracht aan de betrokkene. De Vlaamse Regering bepaalt de voorwaarden waaronder een betrokkene bezwaar kan maken tegen de in het verslag vermelde feiten."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-b4defe7d5b5c1b4072f362bf","versionId":"1413953","versionStart":"2021-01-01","quote":"Wanneer het verslag van vaststelling betrekking heeft op een van de feiten, vermeld in artikel 13.4.11, 1° tot en met 4°, dan maakt de netbeheerder dit definitieve verslag over aan het VEKA."}],"actor":{"text":"Designated network operator or operating-company personnel; network operator","evidenceIds":["e1","e2","e3"]},"action":{"text":"Detect and record energy fraud using observations or metering data in a findings report; transfer final report to VEKA for referenced offences.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Designation within Government-set limits; report concerns article 13.4.11 points 1–4 for transfer.","evidenceIds":["e1","e2","e3"]}],"limitations":["Article 13.1.7. Government may specify report form and notification; determines objection conditions. Verify offence definitions and procedure.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-9b0a3475-b25a-4a5a-8a6e-2d7905503328

- inputSha256: `456a3976b141fa14825b3d12e2866db0c19fb2edd807914d6142e20b0e83413e`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-ec32637ea7b8e688ab9f41e9 (context), flemish-energy-decree-2009/p-45adfe90f56406d98a3744d5 (cited), flemish-energy-decree-2009/p-efec793f2579735bc0db2fe3 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-9b0a3475-b25a-4a5a-8a6e-2d7905503328","kind":"threshold","title":"Network operating company executive remuneration cap","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-45adfe90f56406d98a3744d5","versionId":"1356224","versionStart":"2019-01-01","quote":"De jaarlijkse bezoldiging van de gedelegeerd bestuurder, de CEO en de leden van het managementcomité van de werkmaatschappij mag niet meer bedragen dan de jaarlijkse bezoldiging van de minister-president van de Vlaamse Regering. Hoofdstuk 5 van het decreet van 22 november 2013 betreffende deugdelijk bestuur in de Vlaamse publieke sector is op die functies van overeenkomstige toepassing."}],"actor":{"text":"Managing director, CEO and management committee members of operating company","evidenceIds":["e1"]},"action":{"text":"Limit annual remuneration to that of Flemish Minister-President; apply referenced public-sector governance provisions correspondingly.","evidenceIds":["e1"]},"limitations":["Article 4.1.5/2. Verify applicable remuneration definition and governance law.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-9b1d0536-5a8d-4fc7-a3e5-28a1c189ac9f

- inputSha256: `de33b724d7da9b5395833891cd0dc5f7d125ade2b32bccd99f3ddd77cca52f6f`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-c3f613257eaab63d48fce4fa (context), flemish-energy-decree-2009/p-7acb51fee039c93c0d61c2e7 (cited), flemish-energy-decree-2009/p-6252877070c7aa6127bc6086 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-9b1d0536-5a8d-4fc7-a3e5-28a1c189ac9f","kind":"obligation","title":"Closed distribution network across site boundaries needs authorisation","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-7acb51fee039c93c0d61c2e7","versionId":"1507377","versionStart":"2025-01-01","quote":"De aanleg van een gesloten distributienet dat de grenzen van de eigen site overschrijdt, is toegestaan na een voorafgaande toelating, verleend door de Vlaamse Nutsregulator, die hiertoe het advies van de betrokken netbeheerder inwint."}],"actor":{"text":"Developer of a closed distribution network crossing the own-site boundary.","evidenceIds":["e1"]},"action":{"text":"Obtain prior authorisation from the Flemish Utilities Regulator, which seeks advice from the relevant network operator.","evidenceIds":["e1"]},"conditions":[{"text":"Closed distribution network crosses own-site boundaries.","evidenceIds":["e1"]}],"timing":[{"text":"Prior to construction.","evidenceIds":["e1"]}],"limitations":["Article 4.6.1 §2; verify closed network criteria, tacit authorisation provisions and public domain crossing procedures.","Archived source wording only. Verify authentic publication, later amendments, effective dates, related provisions and actual applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-9bb4c712-ddd2-48c6-a69d-636bd18a58e0

- inputSha256: `8b8e0e4d6ce8c546cac648e471af46b6842c73498cefe22af83104cd4abb478f`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-12b52cf37a3dff0d80286659 (context), flemish-energy-decree-2009/p-198001c87f135bd004c5b58f (cited), flemish-energy-decree-2009/p-b21fe7f91539dd10aba46014 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-9bb4c712-ddd2-48c6-a69d-636bd18a58e0","kind":"reference","title":"EPC database access for energy expert and building owner","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-198001c87f135bd004c5b58f","versionId":"1504701","versionStart":"2024-06-13","quote":"De energiedeskundige en de eigenaar van een gebouw waarvoor een energieprestatiecertificaat is opgesteld hebben alleen toegang tot de gegevens van hun eigen dossiers."}],"actor":{"text":"Energy expert and owner of building with an EPC","evidenceIds":["e1"]},"action":{"text":"Access only their own dossiers in the EPC database.","evidenceIds":["e1"]},"conditions":[{"text":"Energy performance certificate has been drawn up for the building.","evidenceIds":["e1"]}],"limitations":["Article 11.2.3 §3: not a general authorisation for Flie to access government data; verify lawful access channels and identity.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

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

### flemish-energy-decree-2009 p-71790c4164a455d6318b777b (context by lk-93c0fb26-a348-4bd0-8dcb-26af2cac4681)

```text
§ 2. Met inachtneming van de ter zake geldende grondwettelijke regelen bepaalt de Vlaamse Regering het tarief van de retributie alsook de wijze waarop en de instantie waardoor de retributie wordt geïnd.
```

### flemish-energy-decree-2009 p-4d75801e13e1667bd954725a (cited by lk-93c0fb26-a348-4bd0-8dcb-26af2cac4681)

```text
§ 3. De retributie is hoofdelijk verschuldigd door de verslaggever of de energiedeskundige. De retributie moet binnen de door de Vlaamse Regering bepaalde termijn worden betaald aan de door de Vlaamse Regering aangewezen ontvangers.
```

### flemish-energy-decree-2009 p-0762a7d99d7c7b4f4bcbe22c (context by lk-93c0fb26-a348-4bd0-8dcb-26af2cac4681)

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

### flemish-energy-decree-2009 p-33f28e5774e123ef79c2683d (context by lk-93e64d05-e69e-4eab-bc84-10c85051a9be)

```text
§ 1. Als bij de controle blijkt dat het energieprestatiecertificaat niet met het inspectieprotocol overeenstemt of dat er inbreuken werden gepleegd tegen de regelgeving die door of krachtens dit decreet op de energiedeskundige van toepassing is en de betrokkene werd gehoord of naar behoren werd opgeroepen, kan het VEKA de energiedeskundige die het energieprestatiecertificaat heeft afgeleverd een administratieve geldboete opleggen, die niet lager mag zijn dan 500 euro, en niet hoger dan 5.000 euro.
Het VEKA kan de energiedeskundige verplichten om binnen de dertig dagen een nieuw energieprestatiecertificaat op te maken dat in overeenstemming is met de controlevaststellingen, en om dat nieuwe energieprestatiecertificaat te overhandigen aan de eigenaar of gebruiker van het gebouw. Indien het gebouw wordt verhuurd, dan bezorgt de eigenaar tevens een kopie van het nieuwe energieprestatiecertificaat aan de huurder. De kosten voor de opmaak van het energieprestatiecertificaat vallen volledig ten laste van de energiedeskundige.
In afwijking van het tweede lid kan het VEKA bepalen dat de energiedeskun-dige het nieuwe energieprestatiecertificaat bezorgt aan het VEKA. In dat geval bezorgt het VEKA dat energieprestatiecertificaat aan de eigenaar of gebruiker van het gebouw.
§1/0. Als het VEKA vaststelt dat het energieprestatiecertificaat niet in overeenstemming is met het inspectieprotocol of met de gemaakte controlevaststellingen, kan het VEKA de energiedeskundige verplichten om binnen dertig dagen een nieuw energieprestatiecertificaat op te maken dat in overeenstemming is met de controlevaststellingen, en om dat nieuwe energieprestatiecertificaat te overhandigen aan de eigenaar of gebruiker van het gebouw. Als het voormelde gebouw wordt verhuurd, bezorgt de eigenaar ook een kopie van het nieuwe energieprestatiecertificaat aan de huurder. De kosten voor de opmaak van het energieprestatiecertificaat zijn volledig ten laste van de energiedeskundige.
In afwijking van het eerste lid kan het VEKA bepalen dat de energiedeskundige het nieuwe energieprestatiecertificaat bezorgt aan het VEKA. In dat geval bezorgt het VEKA dat energieprestatiecertificaat aan de eigenaar of gebruiker van het gebouw.
§1/0/1. Als een overtreding van de verplichting, vermeld in paragraaf 1, tweede lid, of paragraaf 1/0, wordt vastgesteld, maant het VEKA de energiedeskundige aan om binnen een vastgestelde termijn de verplichtingen na te leven. Als de energiedeskundige in gebreke blijft als de voormelde termijn is verstreken, legt het VEKA een administratieve geldboete van 500 euro op. Het VEKA legt ook een nieuwe termijn vast waarin de verplichting, vermeld in paragraaf 1, tweede lid, of paragraaf 1/0, moet worden nageleefd.
Als de energiedeskundige in gebreke blijft als de termijn, vermeld in het eerste lid, in fine, is verstreken, legt het VEKA de energiedeskundige een administratieve geldboete op in de vorm van een dwangsom. De voormelde dwangsom bedraagt 10 euro per dag dat de termijn, vermeld in het eerste lid, in fine, wordt overschreden.
§ 1/1. Als het VEKA vaststelt dat een geschorste energiedeskundige in strijd met de schorsingsvoorwaarden toch actief optreedt als energiedeskundige, legt het VEKA hem een boete op van 500 euro per ingediend energieprestatiecertificaat.
```

### flemish-energy-decree-2009 p-60fe4db55083fa2bcfd7bdaf (cited by lk-93e64d05-e69e-4eab-bc84-10c85051a9be)

```text
§ 2. Als zou blijken dat de eigenaar of gebruiker van een gebouw die krachtens artikel 11.2.1, § 1, eerste lid, over een energieprestatiecertificaat moet beschikken, niet over een geldig energieprestatiecertificaat beschikt, legt het VEKA hem, op voorwaarde dat de eigenaar of gebruiker werd gehoord of naar behoren werd opgeroepen, een administratieve geldboete op die niet lager is dan 500 euro, en niet hoger dan 5.000 euro.
Het VEKA kan een nieuwe termijn vastleggen waarbinnen de op grond van artikel 11.2.1, §1, eerste lid, vastgestelde verplichting alsnog moet worden nageleefd.
Als de eigenaar of gebruiker van het gebouw bij het verstrijken van de termijn, vermeld in het tweede lid, nog steeds in gebreke blijft, legt het VEKA hem een nieuwe administratieve geldboete op als bedoeld in het eerste lid. Het VEKA legt ook een nieuwe termijn vast waarbinnen de betreffende verplichting alsnog moet worden nageleefd. Deze procedure wordt herhaald tot aan de op grond van artikel 11.2.1, §1, eerste lid, vastgestelde verplichting is voldaan.
```

### flemish-energy-decree-2009 p-98d31684e3ee09b60910b22c (context by lk-93e64d05-e69e-4eab-bc84-10c85051a9be)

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

### flemish-energy-decree-2009 p-e0270784cce543d79d90ca1d (context by lk-99643c6c-84ef-41f0-81d1-e73e2e1571fc)

```text
§ 1. In afwijking van artikel 4.1.17/4 kan de elektriciteitsdistributienetbeheerder of de beheerder van het plaatselijk vervoernet van elektriciteit onder buitengewone omstandigheden de netgebruikers en de gebruikers die aangesloten zijn op het plaatselijk vervoernet van elektriciteit verplichten om deel te nemen aan flexibiliteit. Deze situatie wordt gereserveerde technische flexibiliteit genoemd.
De Vlaamse Regering bepaalt, na advies van de Vlaamse Nutsregulator, op welke categorieën van netgebruikers en gebruikers die aangesloten zijn op het plaatselijk vervoernet van elektriciteit, het eerste lid van toepassing is.
Onder buitengewone omstandigheden als vermeld in het eerste lid, worden omstandigheden verstaan die geen onvoorziene uitzonderlijke netuitbatingsomstandigheden als vermeld in paragraaf 2 zijn en waarbij een redelijke en kosteneffectieve netinvestering niet mogelijk is in combinatie met een van de volgende situaties:
1° de aankoop van flexibiliteit is economisch niet efficiënt;
2° de aankoop van flexibiliteit leidt tot ernstige marktverstoringen;
3° de aankoop van flexibiliteit leidt tot meer lokale congestie binnen het dekkingsgebied van de netbeheerder.
De toepassing van gereserveerde technische flexibiliteit door de distributienetbeheerder en de beheerder van het plaatselijk vervoernet van elektriciteit moet blijken uit de toepassing van de transparante, niet-discriminerende en eenduidige methodologie en de regels over buitengewone omstandigheden, vermeld in het eerste lid. Die regels worden opgenomen in het technisch reglement distributie elektriciteit en het technisch reglement plaatselijk vervoer van elektriciteit.
De elektriciteitsdistributienetbeheerder of de beheerder van het plaatselijk vervoernet van elektriciteit informeert de netgebruikers en de gebruikers die aangesloten zijn op het plaatselijk vervoernet van elektriciteit als gereserveerde technische flexibiliteit wordt toegepast tijdig over de mogelijke impact op hun toegang tot het net. De Vlaamse Nutsregulator vermeldt in het technisch reglement distributie elektriciteit en het technisch reglement plaatselijk vervoer van elektriciteit de procedure om de betrokkenen te informeren.
```

### flemish-energy-decree-2009 p-374ffb88b2e95241f1d431c2 (cited by lk-99643c6c-84ef-41f0-81d1-e73e2e1571fc)

```text
§ 2. In geval van onvoorziene uitzonderlijke netuitbatingsomstandigheden en als alle commerciële middelen uitgeput zijn, tenzij de aankoop ervan economisch niet efficiënt is, kan de elektriciteitsdistributienetbeheerder of de beheerder van het plaatselijk vervoernet de modulatie van productie-installaties en elektriciteitsopslagfaciliteiten verplichten. Deze situatie wordt niet-gereserveerde technische flexibiliteit genoemd.
De Vlaamse Regering bepaalt, na advies van de Vlaamse Nutsregulator, op welke productie-installaties en elektriciteitsopslagfaciliteiten het eerste lid van toepassing is.
De nadere regels over de onvoorziene uitzonderlijke netuitbatingsomstandigheden en de economische efficiëntie en de uitputting van de commerciële middelen, vermeld in het eerste lid, worden opgenomen in het technisch reglement distributie elektriciteit en het technisch reglement plaatselijk vervoer van elektriciteit.
```

### flemish-energy-decree-2009 p-c8c2f0873eb562fe4022f1b9 (context by lk-99643c6c-84ef-41f0-81d1-e73e2e1571fc)

```text
§ 3. In geval van gereserveerde technische flexibiliteit ontvangen de netgebruiker en de gebruiker die op het plaatselijk vervoernet van elektriciteit aangesloten zijn, ten behoeve van de netbeheerder een kostenreflectieve en transparante compensatie. Deze compensatie kan enkel negatief zijn wanneer de onbalansimpact van de modulatie wordt geneutraliseerd in de perimeter van de balanceringsverantwoordelijke.
De Vlaamse Regering bepaalt, na advies van de Vlaamse Nutsregulator, de berekeningswijzen voor de compensatie, vermeld in het eerste lid.
In geval van niet-gereserveerde technische flexibiliteit kunnen de netgebruiker en de gebruiker die aangesloten zijn op het plaatselijk vervoernet van elektriciteit, ten behoeve van de elektriciteitsdistributienetbeheerders of de beheerder van het plaatselijk vervoernet van elektriciteit een kostenreflectieve en transparante compensatie ontvangen.
De Vlaamse Regering bepaalt, na advies van de Vlaamse Nutsregulator, de situaties waarin een compensatie wordt verleend en de berekeningswijzen voor de compensatie, vermeld in het derde lid.
```

### flemish-energy-decree-2009 p-11c1666eff56d1bbe1a20e1a (context by lk-9972e52d-3d6c-4c75-9e44-4c104986450e)

```text
§ 3. De Vlaamse Regering kan uitzonderingen bepalen op de verplichtingen, vermeld in paragraaf 1 en paragraaf 2.
```

### flemish-energy-decree-2009 p-ece2138c7fba1978dc5c6c4a (cited by lk-9972e52d-3d6c-4c75-9e44-4c104986450e)

```text
§ 4. De Vlaamse Regering kan de voorwaarden bepalen waaraan de onderdelen van de elektrische installatie, zoals de oplaadpunten, leidingen, goten, aansluiting en hoofdschakelen verdeelbord, moeten voldoen.
```

### flemish-energy-decree-2009 p-83fd66b81172fddba6f832a4 (context by lk-9972e52d-3d6c-4c75-9e44-4c104986450e)

```text
§ 1. De Vlaamse Regering kan de deelname aan examens of opleidingen afhankelijk stellen van de betaling van een retributie.
```

### flemish-energy-decree-2009 p-364617f75ab4cddb0d404bbf (context by lk-9aac156d-bae7-4a74-970a-bd61a285b1eb)

```text
De Vlaamse Regering kan verplichtingen opleggen aan de overheidsdiensten en instellingen, die aan een groot aantal personen overheidsdiensten verstrekken en die derhalve vaak door het grote publiek bezocht worden, om het VEKA accurate, volledige en consistente mededeling te doen betreffende de uitvoering van de verplichtingen, vermeld in artikel 11.2.1, § 2. De Vlaamse Regering bepaalt de rapporteringstermijn en -wijze van de te verstrekken gegevens.
```

### flemish-energy-decree-2009 p-b4defe7d5b5c1b4072f362bf (cited by lk-9aac156d-bae7-4a74-970a-bd61a285b1eb)

```text
De Vlaamse Regering wijst binnen de grenzen en onder de voorwaarden die ze bepaalt, de personeelsleden van de netbeheerders of de werkmaatschappij aan om energiefraude te detecteren en vast te stellen door middel van zintuiglijke waarneming of door gebruik te maken van meetgegevens in een verslag van vaststelling.
De Vlaamse Regering kan nadere regels vastleggen met betrekking tot de vorm en de inhoud van het verslag van vaststelling en de voorwaarden waaronder dit ter kennis wordt gebracht aan de betrokkene. De Vlaamse Regering bepaalt de voorwaarden waaronder een betrokkene bezwaar kan maken tegen de in het verslag vermelde feiten.
Wanneer het verslag van vaststelling betrekking heeft op een van de feiten, vermeld in artikel 13.4.11, 1° tot en met 4°, dan maakt de netbeheerder dit definitieve verslag over aan het VEKA.
Om alle nodige vaststellingen te verrichten, hebben de genoemde personeelsleden toegang tot de terreinen en de gebouwen. Tot bewoonde gebouwen hebben ze echter alleen toegang als ze aan een van de volgende voorwaarden voldoen:
1° ze hebben de voorafgaande en schriftelijke toestemming van de bewoner of een daartoe gemachtigd persoon gekregen;
2° ze werden ertoe voorafgaandelijk en schriftelijk gemachtigd door de politierechter. In dat geval hebben de genoemde personeelsleden alleen toegang tussen vijf uur 's morgens en eenentwintig uur 's avonds.
Indien de bewoner niettegenstaande een verleende toestemming of machtiging als vermeld in het vierde lid, de toegang verhindert, dan wordt de toekenning van subsidie of andere steun in het kader van dit decreet stopgezet of teruggevorderd.
```

### flemish-energy-decree-2009 p-344b351dd1802cdfd3e1980d (context by lk-9aac156d-bae7-4a74-970a-bd61a285b1eb)

```text
§ 1. Bij niet-naleving van een actieverplichting, vastgelegd in artikel 7.6.1, kan het VEKA aan de brandstofleverancier een administratieve geldboete opleggen die niet lager mag zijn dan 1000 euro en niet hoger dan 1 % van de omzet die de betrokken overtreder heeft gerealiseerd op de Vlaamse energiemarkt tijdens het laatste afgelopen boekjaar.
```

### flemish-energy-decree-2009 p-ec32637ea7b8e688ab9f41e9 (context by lk-9b0a3475-b25a-4a5a-8a6e-2d7905503328)

```text
De inkomsten die voortvloeien uit de opbrengst van de heffingen, vermeld in deze titel, worden rechtstreeks toegewezen aan het Energiefonds, vermeld in artikel 3.2.1.
```

### flemish-energy-decree-2009 p-45adfe90f56406d98a3744d5 (cited by lk-9b0a3475-b25a-4a5a-8a6e-2d7905503328)

```text
De jaarlijkse bezoldiging van de gedelegeerd bestuurder, de CEO en de leden van het managementcomité van de werkmaatschappij mag niet meer bedragen dan de jaarlijkse bezoldiging van de minister-president van de Vlaamse Regering. Hoofdstuk 5 van het decreet van 22 november 2013 betreffende deugdelijk bestuur in de Vlaamse publieke sector is op die functies van overeenkomstige toepassing.
```

### flemish-energy-decree-2009 p-efec793f2579735bc0db2fe3 (context by lk-9b0a3475-b25a-4a5a-8a6e-2d7905503328)

```text
Elke elektriciteitsdistributienetbeheerder is ertoe gehouden om elke afnemer die elektriciteit koopt voor eigen huishoudelijk gebruik en niet voor commerciële of professionele activiteiten overeenkomstig de regels van het toepasselijke technisch reglement aan te sluiten op het elektriciteitsdistributienet als de afnemer die elektriciteit koopt voor eigen huishoudelijk gebruik en niet voor commerciële of professionele activiteiten erom vraagt, op voorwaarde dat :
a) de aanvrager bij nieuwbouw een geldige omgevingsvergunning voor stedenbouwkundige handelingen kan voorleggen;
b) een bestaande woning hoofdzakelijk vergund is of geacht wordt vergund te zijn.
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

### flemish-energy-decree-2009 p-12b52cf37a3dff0d80286659 (context by lk-9bb4c712-ddd2-48c6-a69d-636bd18a58e0)

```text
§ 2. De personen die een energieprestatiecertificaat uitreiken, sturen de in § 1 vermelde gegevens elektronisch door naar de energieprestatiecertificatendatabank. Deze personen worden in deze databank uniek geïdentificeerd. De Vlaamse Regering bepaalt de voorwaarden voor het elektronisch indienen van die gegevens en kan nadere regels vastleggen met betrekking tot de unieke identificatie.
```

### flemish-energy-decree-2009 p-198001c87f135bd004c5b58f (cited by lk-9bb4c712-ddd2-48c6-a69d-636bd18a58e0)

```text
§ 3. De gegevens in de energieprestatiecertificatendatabank zijn enkel toegankelijk voor de diensten van de Vlaamse overheid, het betrokken energiehuis, de betrokken gemeente en de instrumenterende ambtenaar. De energiedeskundige en de eigenaar van een gebouw waarvoor een energieprestatiecertificaat is opgesteld hebben alleen toegang tot de gegevens van hun eigen dossiers. De netbeheerder of zijn werkmaatschappij heeft in het kader van de uitvoering van de hun door of krachtens dit decreet opgelegde openbaredienstverplichtingen toegang tot de energieprestatiecertificatendatabank. Teneinde hun informerende rol ten volle te kunnen spelen om bij te dragen aan de verbetering van de energiezuinigheid van de woningen hebben kredietgevers in het kader van een kredietaanvraag met onroerende bestemming of voor energiebesparende renovaties, toegang tot de gegevens uit de energieprestatiecertificatendatabank van het gebouw waarop de kredietaanvraag slaat. De Vlaamse Regering bepaalt nadere voorwaarden betreffende welke gegevens worden vrijgegeven en de wijze waarop deze worden vrijgegeven.
In afwijking van het eerste lid kan het VEKA in het kader van statistische en wetenschappelijke onderzoeksdoeleinden geanonimiseerde gegevens uit de energieprestatiecertificatendatabank, al dan niet gekoppeld aan de geanonimiseerde gegevens van andere databanken van de Vlaamse of federale overheid, de netbeheerder of zijn werkmaatschappij, ter beschikking stellen van belanghebbende instanties. Het VEKA bepaalt onder welke voorwaarden die gegevens mogen worden gebruikt.
In het kader van monitoring van de energieprestaties van gebouwen kan het VEKA de gegevens uit de energieprestatiecertificatendatabank koppelen aan de beschikbare gegevens bij andere databanken van de Vlaamse of federale overheid, bij de netbeheerder of zijn werkmaatschappij. Nadat die gegevens gekoppeld zijn worden die gegevens geanonimiseerd. Ze zijn dan in geen geval herleidbaar tot een identificeerbare natuurlijke persoon.
In afwijking van het eerste lid kan het VEKA in het kader van wetenschappelijk onderzoek geanonimiseerde gegevens uit de energieprestatiecertificatendatabank ter beschikking stellen van belanghebbende instanties. Het VEKA bepaalt onder welke voorwaarden deze gegevens mogen worden gebruikt.
Het VEKA kan, onder de voorwaarden bepaald door de Vlaamse Regering, een opgemaakt energieprestatiecertificaat aanpassen of wijzigen.
```

### flemish-energy-decree-2009 p-b21fe7f91539dd10aba46014 (context by lk-9bb4c712-ddd2-48c6-a69d-636bd18a58e0)

```text
...
```

