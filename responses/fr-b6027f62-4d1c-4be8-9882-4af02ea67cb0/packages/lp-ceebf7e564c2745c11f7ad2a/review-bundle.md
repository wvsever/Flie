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
  "seconds": 12.4,
  "detail": "run by the remote factory executor at 4e227d1364426773ead7d021b10d462eb86d1bd1"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.1,
  "detail": "run by the remote factory executor at 4e227d1364426773ead7d021b10d462eb86d1bd1"
 }
]
```

## lk-8f7ddfb6-31aa-40df-a60d-a242bc637ced

- inputSha256: `829ba1ba8f3383d9d31ac1426346946ac0c8e0756e883af2c896122d1d1cd60f`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-412ae09cd5ae54db29c39db6 (context), flemish-energy-decree-2009/p-b4b4a5a5c2a77d4106ee84d3 (cited), flemish-energy-decree-2009/p-541d67f0222226c1f4e6169f (context)

```json
{"schemaVersion":"1.1.0","id":"lk-8f7ddfb6-31aa-40df-a60d-a242bc637ced","kind":"reference","title":"Recognition conditions for external guarantees of origin","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-b4b4a5a5c2a77d4106ee84d3","versionId":"1195441","versionStart":"2012-07-30","quote":"De Vlaamse Regering bepaalt onder welke voorwaarden garanties van oorsprong die toegekend zijn door de daarvoor bevoegde instantie van de federale overheid, de andere gewesten of andere landen, kunnen worden ingeleverd, zoals vermeld in artikel 7.1/1.2. Die voorwaarden moeten objectief, transparant en niet-discriminerend zijn."}],"actor":{"text":"Flemish Government","evidenceIds":["e1"]},"action":{"text":"Set objective, transparent and nondiscriminatory conditions for surrender of guarantees of origin awarded by competent authorities of federal government, other regions or countries.","evidenceIds":["e1"]},"limitations":["Article 7.1/1.3. Verify article 7.1/1.2 and implementing conditions.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-8f8b239e-6380-4b51-bd41-073244630f61

- inputSha256: `7274b13fbb99728962ba6656e5f769e8c45fb6777556c676e4950ffc4972ce96`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-8602650a37c0bfd62c5d6480 (context), flemish-energy-decree-2009/p-0646adc542ed9ee05ad71865 (cited), flemish-energy-decree-2009/p-a24546719eb4616f617c6803 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-8f8b239e-6380-4b51-bd41-073244630f61","kind":"reference","title":"Delegated loans for home energy efficiency and quality","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-0646adc542ed9ee05ad71865","versionId":"1463228","versionStart":"2023-01-23","quote":"§1. De Vlaamse Regering kan leningen verstrekken ter ondersteuning van investeringen in het kader van de bevordering van het rationeel energieverbruik of de woningkwaliteit, door:"},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-0646adc542ed9ee05ad71865","versionId":"1463228","versionStart":"2023-01-23","quote":"1° via energiehuizen leningen aan eigenaars of aan eindafnemers te verstrekken voor de financiering van investeringen in privéwoningen die dienen als hoofdverblijfplaats, of voor de financiering van investeringen aan de gemene delen van het gebouw waartoe een privéwoning waarvan ze eigenaar zijn, behoort;"},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-0646adc542ed9ee05ad71865","versionId":"1463228","versionStart":"2023-01-23","quote":"2° het rechtstreeks verstrekken van deze leningen aan eindafnemers."},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-0646adc542ed9ee05ad71865","versionId":"1463228","versionStart":"2023-01-23","quote":"De Vlaamse Regering kan de modaliteiten voor de leningen bepalen evenals de procedure voor aanvraag en toekenning."},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-0646adc542ed9ee05ad71865","versionId":"1463228","versionStart":"2023-01-23","quote":"De Vlaamse Regering kan voorwaarden koppelen aan het verkrijgen van een lening, zoals de opmaak van een energieprestatiecertificaat, het behalen van een minimaal energieprestatieniveau of het voldoen aan de elementaire veiligheids-, gezondheids- en woonkwaliteitsvereisten, vastgesteld met toepassing van artikel 3.1 van de Vlaamse Codex Wonen van 2021."},{"id":"e6","sourceId":"flemish-energy-decree-2009","passageId":"p-0646adc542ed9ee05ad71865","versionId":"1463228","versionStart":"2023-01-23","quote":"De Vlaamse Regering kan bij het verstrekken van de leningen, vermeld in het eerste lid, gebruikmaken van de diensten van het PMV/z-Leningen."}],"actor":{"text":"Flemish Government","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"action":{"text":"May provide loans via energy houses for eligible investments in primary private residences or common parts of buildings containing owned private dwellings, or directly to end consumers; may set loan modalities, application procedure and conditions.","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"conditions":[{"text":"Eligible investment in rational energy use or housing quality; exact applicant categories and conditions to be verified.","evidenceIds":["e1","e2","e3","e4","e5","e6"]}],"limitations":["Article 8.2.2 §1. Potential EPC, minimum energy performance and housing-quality requirements are delegated conditions, not universal eligibility guarantees.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-8fabb0f2-4c21-4c10-ae36-e91134c3b252

- inputSha256: `d47fc00ff835556ab1627339a9eeb5afc5d4c96a0f2913887e576a4ae0d6000b`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-e4ac82810b81b45132459c17 (context), flemish-energy-decree-2009/p-5ab220046569b68baec21c40 (cited), flemish-energy-decree-2009/p-0dd8b0c7c5e81b22011767ca (context)

```json
{"schemaVersion":"1.1.0","id":"lk-8fabb0f2-4c21-4c10-ae36-e91134c3b252","kind":"prohibition","title":"EPB reporter independence from contracting","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-5ab220046569b68baec21c40","versionId":"1312298","versionStart":"2017-03-30","quote":"Die verslaggever vervult zijn opdracht onafhankelijk, objectief en neutraal ten aanzien van de aangifteplichtige."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-5ab220046569b68baec21c40","versionId":"1312298","versionStart":"2017-03-30","quote":"De functie van verslaggever is onverenigbaar met het beroep van aannemer. Ieder mandaat, iedere functie of activiteit, al dan niet bezoldigd, in dienst van een aannemingsbedrijf is dan ook verboden."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-5ab220046569b68baec21c40","versionId":"1312298","versionStart":"2017-03-30","quote":"De verslaggever mag de als onverenigbaar aangemerkte handelingen niet rechtstreeks en evenmin onrechtstreeks of met een tussenpersoon verrichten."}],"actor":{"text":"EPB reporter.","evidenceIds":["e1","e2","e3"]},"action":{"text":"Perform duties independently; do not combine the reporter role with contracting or a mandate, function or activity in the service of a contracting company, directly or indirectly.","evidenceIds":["e1","e2","e3"]},"limitations":["Article 11.1.6/1 §1; no determination of particular employment or ownership relationships.","Archived source wording only. Verify authentic publication, later amendments, effective dates, related provisions and actual applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-901b0680-f62e-4e98-9479-5e774852118a

- inputSha256: `46bf99acde64f86a92de91be02a144ac607fd3e300349b6ce530d582ad49aadb`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-da126d8471f0f7e8063cfe64 (context), flemish-energy-decree-2009/p-5b2ff0d85e8ac90a0e800199 (cited), flemish-energy-decree-2009/p-ee5115caeb3a2707e85d85f3 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-901b0680-f62e-4e98-9479-5e774852118a","kind":"obligation","title":"Market-oriented procurement of non-frequency ancillary services","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-5b2ff0d85e8ac90a0e800199","versionId":"1507335","versionStart":"2025-01-01","quote":"§ 2. Bij het verrichten van de taken, vermeld in paragraaf 1, kopen de elektriciteitsdistributienetbeheerders en de beheerder van het plaatselijk vervoernet van elektriciteit de niet-frequentiegerelateerde ondersteunende diensten aan die nodig zijn voor hun net, volgens transparante, niet-discriminerende en marktgerichte procedures, tenzij de Vlaamse Nutsregulator van oordeel is dat de marktgebaseerde verlening van niet-frequentiegerelateerde ondersteunende diensten economisch niet efficiënt is en een afwijking heeft toegestaan. De Vlaamse Nutsregulator werkt de nadere regels in verband met die afwijking uit in het technisch reglement distributie elektriciteit en het technisch reglement plaatselijk vervoer van elektriciteit."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-5b2ff0d85e8ac90a0e800199","versionId":"1507335","versionStart":"2025-01-01","quote":"De verplichting om niet-frequentiegerelateerde ondersteunende diensten in te kopen, is niet van toepassing op volledig geïntegreerde netwerkcomponenten. De Vlaamse Nutsregulator bepaalt in de technische reglementen waarvoor die vrijstelling niet geldt."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-5b2ff0d85e8ac90a0e800199","versionId":"1507335","versionStart":"2025-01-01","quote":"Bij de aankoop van de diensten, vermeld in het eerste lid, wordt de effectieve deelname gewaarborgd van alle marktdeelnemers, waaronder marktdeelnemers die energie uit hernieuwbare bronnen aanbieden, marktdeelnemers die aan vraagrespons en flexibiliteit doen, exploitanten van elektriciteitsopslagfaciliteiten, dienstverleners van flexibiliteit en marktdeelnemers die aan aggregatie doen."},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-5b2ff0d85e8ac90a0e800199","versionId":"1507335","versionStart":"2025-01-01","quote":"De elektriciteitsdistributienetbeheerders en de beheerder van het plaatselijk vervoernet van elektriciteit behandelen de dienstverleners van flexibiliteit en marktdeelnemers die aan aggregatie van vraagrespons doen, met inachtneming van hun technische mogelijkheden, niet-discriminerend ten opzichte van producenten bij het verrichten van de taken, vermeld in paragraaf 1."}],"actor":{"text":"Electricity distribution and local electricity transport network operators","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"Procure needed non-frequency ancillary services through transparent nondiscriminatory market-oriented procedures and ensure effective participation of specified market participants; treat flexibility and demand-response aggregators nondiscriminatorily relative to producers considering technical abilities.","evidenceIds":["e1","e2","e3","e4"]},"exceptions":[{"text":"Regulator-approved economic inefficiency derogation; fully integrated network components exempt unless technical regulations specify otherwise.","evidenceIds":["e1","e2","e3","e4"]}],"limitations":["Article 4.1.17/6. assigned blocks 3–6. Verify cross-referenced provisions, actual implementing rules, operative version and actor classification. Historical dates and monetary amounts are not verified current entitlements or sanctions. Delegated authority is not automatic permission.","Archived wording only; independent legal review required. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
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

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-energy-decree-2009 p-412ae09cd5ae54db29c39db6 (context by lk-8f7ddfb6-31aa-40df-a60d-a242bc637ced)

```text
[noot: Dit artikel werd vernietigd bij arrest Grondwettelijk Hof nr. 154/2013 van 13 november 2013]
Elke leverancier mag maximaal de door hem daadwerkelijk gemaakte kosten om te voldoen aan de verplichting, vermeld in artikel 7.1.10 en 7.1.11, doorrekenen aan de eindgebruiker.
Als een leverancier die kosten expliciet vermeldt op de factuur, mag het vermelde bedrag niet hoger zijn dan het bedrag dat de VREG voor die leverancier gepubliceerd heeft in het rapport, vermeld in artikel 3.1.3, eerste lid, 4°, d).
```

### flemish-energy-decree-2009 p-b4b4a5a5c2a77d4106ee84d3 (cited by lk-8f7ddfb6-31aa-40df-a60d-a242bc637ced)

```text
De Vlaamse Regering bepaalt onder welke voorwaarden garanties van oorsprong die toegekend zijn door de daarvoor bevoegde instantie van de federale overheid, de andere gewesten of andere landen, kunnen worden ingeleverd, zoals vermeld in artikel 7.1/1.2. Die voorwaarden moeten objectief, transparant en niet-discriminerend zijn.
```

### flemish-energy-decree-2009 p-541d67f0222226c1f4e6169f (context by lk-8f7ddfb6-31aa-40df-a60d-a242bc637ced)

```text
Groenestroomcertificaten en warmte-krachtcertificaten, afgeleverd voor 1 januari 2013, worden op 1 januari 2013 opgesplitst in de centrale databank in enerzijds respectievelijk een groenestroomcertificaat of warmte-krachtcertificaat en anderzijds een garantie van oorsprong. De vermeldingen die op deze certificaten vermeld staan op 1 januari 2013, blijven daarbij behouden.
```

### flemish-energy-decree-2009 p-8602650a37c0bfd62c5d6480 (context by lk-8f8b239e-6380-4b51-bd41-073244630f61)

```text
§4. Als het VEKA vaststelt dat de eigenaar van een productie-installatie of de natuurlijke persoon of rechtspersoon die daarvoor door hem is aangewezen, informatie als vermeld in paragraaf 1, 2 en 3, heeft bezorgd die door het VEKA is opgevraagd en die volgens de feiten die op dat moment bekend zijn, niet consistent of niet in overeenstemming is met de realiteit, en dat een correcte toepassing van de in paragraaf 1, 2 en 3 vermelde bepalingen van dit decreet in de weg staat, zon- der dat daarvoor onterecht steun is toegekend, kan het VEKA die eigenaar, of de natuurlijke persoon of rechtspersoon die daarvoor door hem is aangewezen, een administratieve geldboete opleggen. De administratieve geldboete is niet lager dan 500 euro en niet hoger dan 500.000 euro.
```

### flemish-energy-decree-2009 p-0646adc542ed9ee05ad71865 (cited by lk-8f8b239e-6380-4b51-bd41-073244630f61)

```text
§1. De Vlaamse Regering kan leningen verstrekken ter ondersteuning van investeringen in het kader van de bevordering van het rationeel energieverbruik of de woningkwaliteit, door:
1° via energiehuizen leningen aan eigenaars of aan eindafnemers te verstrekken voor de financiering van investeringen in privéwoningen die dienen als hoofdverblijfplaats, of voor de financiering van investeringen aan de gemene delen van het gebouw waartoe een privéwoning waarvan ze eigenaar zijn, behoort;
2° het rechtstreeks verstrekken van deze leningen aan eindafnemers.
De Vlaamse Regering kan de modaliteiten voor de leningen bepalen evenals de procedure voor aanvraag en toekenning.
De Vlaamse Regering kan voorwaarden koppelen aan het verkrijgen van een lening, zoals de opmaak van een energieprestatiecertificaat, het behalen van een minimaal energieprestatieniveau of het voldoen aan de elementaire veiligheids-, gezondheids- en woonkwaliteitsvereisten, vastgesteld met toepassing van artikel 3.1 van de Vlaamse Codex Wonen van 2021.
De Vlaamse Regering kan bij het verstrekken van de leningen, vermeld in het eerste lid, gebruikmaken van de diensten van het PMV/z-Leningen.
```

### flemish-energy-decree-2009 p-a24546719eb4616f617c6803 (context by lk-8f8b239e-6380-4b51-bd41-073244630f61)

```text
§ 2. De Vlaamse Regering bepaalt de minimale voorwaarden waaraan de energiehuizen, vermeld in § 1, eerste lid, 1°, dienen te voldoen. Tussen het Vlaamse Gewest en elke energiehuis wordt een samenwerkingsovereenkomst gesloten. De Vlaamse Regering kan een tegemoetkoming geven in de personeels- en werkingskosten van de energiehuizen.
```

### flemish-energy-decree-2009 p-e4ac82810b81b45132459c17 (context by lk-8fabb0f2-4c21-4c10-ae36-e91134c3b252)

```text
De Vlaamse Regering legt de berekeningsmethode van de energieprestatie van een gebouw vast op basis van het algemene kader in de bijlage van de richtlijn 2010/31/EG.
De Vlaamse Regering kan daarbij bepalen dat gebouwen die gebruikmaken van innovatieve bouwconcepten of technologieën een alternatieve berekeningsmethode mogen toepassen. De Vlaamse Regering kan daarbij afwijkingen toestaan van de indieningstermijn, vermeld in artikel 11.1.8, § 1.
De Vlaamse Regering kan in het kader van de toepassing van de berekeningsmethode kwaliteitseisen en kwaliteitscontroles opleggen aan aannemers van werken en diensten en aan verslaggevers. De Vlaamse Regering kan nadere regels bepalen voor de manier waarop die eisen en controles worden uitgevoerd. De Vlaamse Regering kan eisen bepalen waaraan de personen of organisaties die de controles uitvoeren moeten voldoen.
De energieprestatie van een gebouw wordt op transparante wijze uitgedrukt.
```

### flemish-energy-decree-2009 p-5ab220046569b68baec21c40 (cited by lk-8fabb0f2-4c21-4c10-ae36-e91134c3b252)

```text
§ 1. Voor werken en handelingen aan gebouwen waarvoor met toepassing van artikel 11.1.1, § 1, EPB-eisen gelden, stelt de aangifteplichtige voor de aanvang van de werken en handelingen een verslaggever aan.
Die verslaggever vervult zijn opdracht onafhankelijk, objectief en neutraal ten aanzien van de aangifteplichtige. Tijdens het contact met de aangifteplichtige onthoudt hij zich ervan commerciële voorstellen te doen met betrekking tot energieleveringen aan het gebouw of met betrekking tot de te realiseren maatregelen om te voldoen aan de EPB-eisen. De functie van verslaggever is onverenigbaar met het beroep van aannemer. Ieder mandaat, iedere functie of activiteit, al dan niet bezoldigd, in dienst van een aannemingsbedrijf is dan ook verboden. De verslaggever mag de als onverenigbaar aangemerkte handelingen niet rechtstreeks en evenmin onrechtstreeks of met een tussenpersoon verrichten.
```

### flemish-energy-decree-2009 p-0dd8b0c7c5e81b22011767ca (context by lk-8fabb0f2-4c21-4c10-ae36-e91134c3b252)

```text
§ 2. Voorafgaand aan de start van de werken dient de verslaggever een berekening te maken met de maatregelen die door de architect en in voorkomend geval, de ontwerper van technische bouwsystemen zijn genomen om de EPB-eisen te halen. De verslaggever maakt de berekening op basis van de materialen en de keuzes die door de architect en de ontwerper van de technische bouwsystemen zijn gemaakt om aan de EPB-eisen te voldoen. De architect en de ontwerper van de technische bouwsystemen zijn ertoe gehouden die gegevens ter beschikking te stellen van de aangifteplichtige en de verslaggever.
Als de berekening aantoont dat het ontworpen gebouw niet zal voldoen aan de EPB-eisen, signaleert de verslaggever dat aan de aangifteplichtige en aan de architect. De verslaggever geeft hen één schriftelijk niet-bindend advies over hoe ze kunnen voldoen aan de EPB-eisen. Hij toont aan welke punten kunnen worden bijgestuurd en bakent de probleemzones af. De aangifteplichtige neemt mede op voorstel van de architect, de uiteindelijke beslissing over de maatregelen om te voldoen aan de EPB-eisen en de eventuele noodzakelijke bijsturingen.
```

### flemish-energy-decree-2009 p-da126d8471f0f7e8063cfe64 (context by lk-901b0680-f62e-4e98-9479-5e774852118a)

```text
§ 1. De elektriciteitsdistributienetbeheerders en de beheerder van het plaatselijk vervoernet van elektriciteit zijn verantwoordelijk voor de aankoop van producten en diensten, namelijk voor de aankoop van energie voor het dekken van netverliezen en niet-frequentiegerelateerde ondersteunende diensten, die nodig zijn voor een efficiënt, betrouwbaar en veilig beheer van het elektriciteitsdistributienet en plaatselijk vervoernet van elektriciteit, en stellen daarvoor de transparante, objectieve en niet-discriminerende regels op, in een transparant en participatief overleg met de transmissienetbeheerder en alle relevante marktdeelnemers. Die regels worden, na het voormelde overleg, ter goedkeuring voorgelegd aan de Vlaamse Nutsregulator.
De Vlaamse Nutsregulator stelt de voorwaarden, met inbegrip van de regels en voor de elektriciteitsdistributienetbeheerders ook de vergoedingen, voor het verstrekken van producten en diensten als vermeld in het eerste lid, aan elektriciteitsdistributie-netbeheerders en de beheerder van het plaatselijk vervoernet van elektriciteit vast op een niet-discriminerende en kostenreflectieve wijze. Voor de hoogte van de vergoeding gebeurt dat jaarlijks. Die voorwaarden worden bekendgemaakt op de website van de elektriciteitsdistributienetbeheerders en de beheerder van het plaatselijk vervoernet van elektriciteit.
```

### flemish-energy-decree-2009 p-5b2ff0d85e8ac90a0e800199 (cited by lk-901b0680-f62e-4e98-9479-5e774852118a)

```text
§ 2. Bij het verrichten van de taken, vermeld in paragraaf 1, kopen de elektriciteitsdistributienetbeheerders en de beheerder van het plaatselijk vervoernet van elektriciteit de niet-frequentiegerelateerde ondersteunende diensten aan die nodig zijn voor hun net, volgens transparante, niet-discriminerende en marktgerichte procedures, tenzij de Vlaamse Nutsregulator van oordeel is dat de marktgebaseerde verlening van niet-frequentiegerelateerde ondersteunende diensten economisch niet efficiënt is en een afwijking heeft toegestaan. De Vlaamse Nutsregulator werkt de nadere regels in verband met die afwijking uit in het technisch reglement distributie elektriciteit en het technisch reglement plaatselijk vervoer van elektriciteit.
De verplichting om niet-frequentiegerelateerde ondersteunende diensten in te kopen, is niet van toepassing op volledig geïntegreerde netwerkcomponenten. De Vlaamse Nutsregulator bepaalt in de technische reglementen waarvoor die vrijstelling niet geldt.
Bij de aankoop van de diensten, vermeld in het eerste lid, wordt de effectieve deelname gewaarborgd van alle marktdeelnemers, waaronder marktdeelnemers die energie uit hernieuwbare bronnen aanbieden, marktdeelnemers die aan vraagrespons en flexibiliteit doen, exploitanten van elektriciteitsopslagfaciliteiten, dienstverleners van flexibiliteit en marktdeelnemers die aan aggregatie doen.
De elektriciteitsdistributienetbeheerders en de beheerder van het plaatselijk vervoernet van elektriciteit behandelen de dienstverleners van flexibiliteit en marktdeelnemers die aan aggregatie van vraagrespons doen, met inachtneming van hun technische mogelijkheden, niet-discriminerend ten opzichte van producenten bij het verrichten van de taken, vermeld in paragraaf 1.
```

### flemish-energy-decree-2009 p-ee5115caeb3a2707e85d85f3 (context by lk-901b0680-f62e-4e98-9479-5e774852118a)

```text
De elektriciteitsdistributienetbeheerders en de beheerder van het plaatselijk vervoernet van elektriciteit stellen jaarlijks een rapport op over het vermogen, de opslagcapaciteit en het type van de elektriciteitsopslagfaciliteiten die aan het elektriciteitsdistributienet en aan het plaatselijk vervoernet van elektriciteit gekoppeld worden.
Het rapport wordt bekendgemaakt op de website van de elektriciteitsdistributienetbeheerders en de beheerder van het plaatselijk vervoernet van elektriciteit en ter informatie aan de Vlaamse Nutsregulator en de minister bezorgd.
De Vlaamse Regering bepaalt de timing voor de publicatie en het indienen van het rapport.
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

