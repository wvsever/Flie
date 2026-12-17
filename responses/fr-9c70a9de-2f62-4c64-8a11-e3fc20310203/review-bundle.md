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
  "seconds": 11.3,
  "detail": "run by the remote factory executor at 60c612fabdb90150ba0753dd4417eee0e5577a59"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.6,
  "detail": "run by the remote factory executor at 60c612fabdb90150ba0753dd4417eee0e5577a59"
 }
]
```

## lk-03e4ab0c-32a8-4746-8ca6-306e2e8de7a3

- inputSha256: `3b6b437470e2ca61f440017f498de5af4d731340d881153439637f0b3b9cdeb8`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-75778e0bf2c877abb9265121 (context), flemish-energy-decree-2009/p-bd86058378308cf0c4102b84 (cited), flemish-energy-decree-2009/p-1289b8e65dae0917824cd969 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-03e4ab0c-32a8-4746-8ca6-306e2e8de7a3","kind":"exception","title":"Safety-based tree removal by thermal network operators","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-bd86058378308cf0c4102b84","versionId":"1313772","versionStart":"2019-04-01","quote":"§ 2. In afwijking van paragraaf 1, 1° en 2°, kan de warmte- of koudenetbeheerder ook overgaan tot het rooien van de aanwezige bomen en beplantingen als om veiligheidsredenen het recht, vermeld in paragraaf 1, 1° en 2°, niet volstaat."}],"actor":{"text":"Heat or cooling network operator","evidenceIds":["e1"]},"action":{"text":"May remove existing trees or plantings if safety reasons make branch-cutting and root-shortening rights insufficient.","evidenceIds":["e1"]},"conditions":[{"text":"Safety-related insufficiency of the rights in article 4/1.1.7 §1 points 1 and 2.","evidenceIds":["e1"]}],"limitations":["Article 4/1.1.7 §2. Verify referenced rights and other applicable tree-removal rules; no contractor entitlement inferred.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-124ecbbd-b8ab-4133-9eb3-8cd2ce799f2c

- inputSha256: `7518c660d5b96d2974d26619b6c07076eb7f83cad54aace26665004d3ca1e811`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-872740d7eda3b54a70223c28 (context), flemish-energy-decree-2009/p-7dd6c2660428d5ab79081b82 (cited), flemish-energy-decree-2009/p-4eadb79426f70d50695aa25c (context)

```json
{"schemaVersion":"1.1.0","id":"lk-124ecbbd-b8ab-4133-9eb3-8cd2ce799f2c","kind":"financial","title":"Supplier public-service administrative fine","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-7dd6c2660428d5ab79081b82","versionId":"1507431","versionStart":"2025-01-01","quote":"De Vlaamse Nutsregulator legt de leverancier of de warmte- of koudeleverancier voor een overtreding van de openbaredienstverplichtingen, opgelegd op basis van artikel 4.3.2, 4°, of artikel 4/1.3.2, 4°, een administratieve geldboete op die niet minder bedraagt dan 1000 euro en niet meer dan 1% van de omzet die de betrokken overtreder heeft gerealiseerd op de Vlaamse energiemarkt tijdens het afgelopen jaar."}],"actor":{"text":"Flemish Utilities Regulator","evidenceIds":["e1"]},"action":{"text":"Impose administrative fine on energy or thermal supplier for breach of specified public-service obligations.","evidenceIds":["e1"]},"conditions":[{"text":"Article 4.3.2 point 4 or article 4/1.3.2 point 4.","evidenceIds":["e1"]}],"quantities":[{"text":"Minimum EUR 1,000; maximum 1% of offender turnover in Flemish energy market during preceding year.","evidenceIds":["e1"]}],"limitations":["Article 13.3.4/1. assigned blocks 1–1. Verify cross-referenced provisions, actual implementing rules, operative version and actor classification. Historical dates and monetary amounts are not verified current entitlements or sanctions. Delegated authority is not automatic permission.","Archived wording only; independent legal review required. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-5495a8b9-7ef7-4558-99d8-a83b882f7860

- inputSha256: `00ba29152d9feb6c72320dd59c8d19e47be468d9e7b7f46967119b8dcebe6b1d`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-5c1deba462bec5b43d6047f2 (context), flemish-energy-decree-2009/p-9635a8fa0ba191f566d7932c (cited), flemish-energy-decree-2009/p-497edb20c37c846feb0fc88a (context)

```json
{"schemaVersion":"1.1.0","id":"lk-5495a8b9-7ef7-4558-99d8-a83b882f7860","kind":"reference","title":"Regulator power to amend tariff methodology during regulatory period","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-9635a8fa0ba191f566d7932c","versionId":"1540841","versionStart":"2026-03-21","quote":"§ 5. De Vlaamse Nutsregulator heeft de mogelijkheid om de tariefmethodologie gedurende de reguleringsperiode op elk moment en in afwijking van de termijnen, vermeld in paragraaf 1 en 2, op eigen initiatief te wijzigen."}],"actor":{"text":"Flemish Utilities Regulator","evidenceIds":["e1"]},"action":{"text":"May amend tariff methodology on own initiative at any time during regulatory period in derogation from referenced paragraph 1 and 2 deadlines.","evidenceIds":["e1"]},"limitations":["Article 4.1.31. assigned blocks 10–10. Verify cross-referenced provisions, actual implementing rules, operative version and actor classification. Historical dates and monetary amounts are not verified current entitlements or sanctions. Delegated authority is not automatic permission.","Archived wording only; independent legal review required. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-70b63e86-41a2-4f20-a2d8-d6be8a12c47e

- inputSha256: `7adc1c9899c6dbd2213174f8237b49b4b41e251859eb1d430acf2db9247be586`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-f9cbe443d9dacc3d90df09df (context), flemish-energy-decree-2009/p-7dde096b6596b4ea2102265b (cited), flemish-energy-decree-2009/p-dfe2f351bd4dd0d3d8658448 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-70b63e86-41a2-4f20-a2d8-d6be8a12c47e","kind":"obligation","title":"Residential levy tariff domicile notification and correction","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-7dde096b6596b4ea2102265b","versionId":"1492785","versionStart":"2024-01-01","quote":"§ 1/1. Voor het toepassen van het tarief, vermeld in artikel 14.1.2, eerste lid, 1°, brengt elke elektriciteitsdistributienetbeheerder tegen uiterlijk de vijftiende dag van elke maand en dit voor het eerst uiterlijk op 15 april 2018 iedere toegangshouder op de hoogte van het feit of er op het adres van de afnamepunten waarvoor die toegangshouder als dusdanig in het toegangsregister van die elektriciteitsdistributienetbeheerder staat geregistreerd op de eerste dag van de vorige maand minstens één natuurlijke persoon was gedomicilieerd."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-7dde096b6596b4ea2102265b","versionId":"1492785","versionStart":"2024-01-01","quote":"In afwijking van eerste lid brengt elke elektriciteitsdistributienetbeheerder voor het toepassen van het tarief, vermeld in artikel 14.1.2, eerste lid, 1°, vanaf 1 januari 2019 tegen uiterlijk de eerste dag van elke maand iedere toegangshouder op de hoogte van het feit of er op het adres van de afnamepunten waarvoor die toegangshouder als dusdanig in het toegangsregister van die elektriciteitsdistributienetbeheerder staat geregistreerd op de eerste dag van de vorige maand minstens één natuurlijke persoon was gedomicilieerd."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-7dde096b6596b4ea2102265b","versionId":"1492785","versionStart":"2024-01-01","quote":"De elektriciteitsdistributienetbeheerder doet voor de taak, vermeld in het eerste lid, een beroep op de gegevens uit een authentieke gegevensbron als vermeld in artikel 2, 2°, van het decreet van 18 juli 2008 betreffende het elektronische bestuurlijke gegevensverkeer. Hieronder wordt minstens verstaan de Kruispuntdatabank van de Sociale Zekerheid en het Rijksregister. De elektriciteitsdistributienetbeheerders bekomen van het Rijksregister voor die afnamepunten de NAW-gegevens, te weten naam, adres en woonplaats, en het rijksregisternummer en kunnen die gebruiken bij de volgende periodieke koppelingen met het Rijksregister. De Vlaamse Regering kan nadere regels bepalen met betrekking tot de procedure van bovenvermelde kennisgevingen."},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-7dde096b6596b4ea2102265b","versionId":"1492785","versionStart":"2024-01-01","quote":"Als een residentiële afnemer op basis van de gegevens, vermeld in het eerste lid, onterecht het tarief, vermeld in artikel 14.1.2, eerste lid, 1°, b, werd aangerekend, dan bezorgt de betrokken residentiële afnemer aan diens toegangshouder een bewijs waarin aangegeven is dat hij of een andere natuurlijke persoon op de eerste dag van de betrokken heffingsmaand op het adres van het afnamepunt gedomicilieerd was. De toegangshouder corrigeert de aanrekening van de heffing overeenkomstig en stuurt een correctie naar het toegangsregister."}],"actor":{"text":"Electricity distribution network operator, access holder and affected residential customer","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"Notify access holders whether a natural person was domiciled at relevant address on first day of previous month; use authentic data sources; correct levy and access register upon customer proof of incorrect tariff.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"Specified residential levy tariff under article 14.1.2.","evidenceIds":["e1","e2","e3","e4"]}],"timing":[{"text":"From 1 January 2019, by first day of every month; historical initial notification 15 April 2018.","evidenceIds":["e1","e2","e3","e4"]}],"limitations":["Article 14.2.2 §1/1. Verify current tariff rules and privacy safeguards; no private registry access right.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-8f7ddfb6-31aa-40df-a60d-a242bc637ced

- inputSha256: `829ba1ba8f3383d9d31ac1426346946ac0c8e0756e883af2c896122d1d1cd60f`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-412ae09cd5ae54db29c39db6 (context), flemish-energy-decree-2009/p-b4b4a5a5c2a77d4106ee84d3 (cited), flemish-energy-decree-2009/p-541d67f0222226c1f4e6169f (context)

```json
{"schemaVersion":"1.1.0","id":"lk-8f7ddfb6-31aa-40df-a60d-a242bc637ced","kind":"reference","title":"Recognition conditions for external guarantees of origin","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-b4b4a5a5c2a77d4106ee84d3","versionId":"1195441","versionStart":"2012-07-30","quote":"De Vlaamse Regering bepaalt onder welke voorwaarden garanties van oorsprong die toegekend zijn door de daarvoor bevoegde instantie van de federale overheid, de andere gewesten of andere landen, kunnen worden ingeleverd, zoals vermeld in artikel 7.1/1.2. Die voorwaarden moeten objectief, transparant en niet-discriminerend zijn."}],"actor":{"text":"Flemish Government","evidenceIds":["e1"]},"action":{"text":"Set objective, transparent and nondiscriminatory conditions for surrender of guarantees of origin awarded by competent authorities of federal government, other regions or countries.","evidenceIds":["e1"]},"limitations":["Article 7.1/1.3. Verify article 7.1/1.2 and implementing conditions.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-aa25d240-0e61-4c64-8534-72c82f2134ac

- inputSha256: `684dd6821a4d3edeed708f8d62a33a3d26eeae2bf067501ebe0d84df363c75fa`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-65ae929f04e78370c3b46753 (context), flemish-energy-decree-2009/p-3b2c95046670002285af0e04 (cited), flemish-energy-decree-2009/p-a5f6bb7c19b6c336645e7c0b (context)

```json
{"schemaVersion":"1.1.0","id":"lk-aa25d240-0e61-4c64-8534-72c82f2134ac","kind":"exception","title":"Safety-based removal of trees near utility lines","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-3b2c95046670002285af0e04","versionId":"1445178","versionStart":"2022-04-09","quote":"§ 2. In afwijking van paragraaf 1, 3° en 4°, kan de netbeheerder ook overgaan tot het rooien van de aanwezige bomen en beplantingen, als om veiligheidsredenen het recht, vermeld in paragraaf 1, eerste lid, 3° en 4°, niet volstaat."}],"actor":{"text":"Network operator","evidenceIds":["e1"]},"action":{"text":"May remove existing trees and vegetation where safety reasons make the branch-cutting and root-shortening rights insufficient.","evidenceIds":["e1"]},"conditions":[{"text":"Safety reasons; the rights under paragraph 1 points 3 and 4 do not suffice.","evidenceIds":["e1"]}],"limitations":["Article 4.1.23 §2. Verify referenced rights, permits and safety circumstances; no independent contractor right to remove trees.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-b2a70b1a-178c-43c2-9f51-e62464129585

- inputSha256: `c3f865a6701184e1521bd44635065b6b40d6573fa75e446b092cd56da91f3f39`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-ade2381b72a9b79370c295e7 (context), flemish-energy-decree-2009/p-72b2eb98162eedd6fa3af3ca (cited), flemish-energy-decree-2009/p-3bd50d4cd71b20e17f90d157 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b2a70b1a-178c-43c2-9f51-e62464129585","kind":"obligation","title":"Relocation of obstructing heat or cooling network pipes","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-72b2eb98162eedd6fa3af3ca","versionId":"1313774","versionStart":"2019-04-01","quote":"De uitoefening door de warmte- of koudenetbeheerder van het recht, vermeld in artikel 4/1.1.7, kan de eigenaar, pachter, domeinbeheerder of de houder van een zakelijk recht op het bewuste onroerend goed niet hinderen in zijn recht van omheinen, afbreken, verbouwen, herstellen of bouwen."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-72b2eb98162eedd6fa3af3ca","versionId":"1313774","versionStart":"2019-04-01","quote":"Als de eigenaar, pachter, domeinbeheerder of houder van een zakelijk recht een dergelijk recht als vermeld in het eerste lid, wil uitoefenen, moet de warmte- of koudenetbeheerder de ondergrondse leidingen en de bovengrondse leidingen die geplaatst zijn op de onbebouwde grond, wegnemen, verplaatsen of aanpassen als ze de uitvoering van de rechten, vermeld in het eerste lid, hinderen. De eigenaar, pachter, domeinbeheerder of de houder van een zakelijk recht op het bewuste onroerend goed bezorgt de betrokken warmte- of koudenetbeheerder dat verzoek minstens zes maanden voor de geplande start van de werken."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-72b2eb98162eedd6fa3af3ca","versionId":"1313774","versionStart":"2019-04-01","quote":"De kosten voor het wegnemen, verplaatsen of aanpassen zijn ten laste van de warmte- of koudenetbeheerder in kwestie."},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-72b2eb98162eedd6fa3af3ca","versionId":"1313774","versionStart":"2019-04-01","quote":"De betrokken warmte- of koudenetbeheerder kan die kosten terugvorderen van respectievelijk de eigenaar, pachter, domeinbeheerder of van de houder van een zakelijk recht als die nog niet gestart is met de werken binnen een termijn van drie jaar na het verzoek tot wegneming, verplaatsing of aanpassing."}],"actor":{"text":"Heat or cooling network operator; owner, tenant, domain manager or real-right holder for request","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"Remove, relocate or adapt underground pipes and above-ground pipes on undeveloped land if they obstruct lawful fencing, demolition, alteration, repair or building; operator bears the costs.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"The holder of the specified right wishes to perform the relevant work and pipes obstruct it.","evidenceIds":["e1","e2","e3","e4"]}],"exceptions":[{"text":"Operator may recover costs if the requester has not started work within three years after the relocation request.","evidenceIds":["e1","e2","e3","e4"]}],"timing":[{"text":"Requester submits request at least six months before planned start; three-year period for commencement relevant to cost recovery.","evidenceIds":["e1","e2","e3","e4"]}],"limitations":["Article 4/1.1.9. Verify real-right status and the scope of article 4/1.1.7; not a general utility relocation guarantee.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-fd385f25-f964-4d70-96d9-52f7721432c0

- inputSha256: `f838db1a28855a3c5b0fe0df73356ab2a7329473ad2ff86f8e02fbd8047613eb`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-fa215434f7a22546548cb14f (context), flemish-energy-decree-2009/p-30005bc1234bcf7ec76f045a (cited), flemish-energy-decree-2009/p-88fec79c126d4067b2ab0698 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-fd385f25-f964-4d70-96d9-52f7721432c0","kind":"prohibition","title":"Strategic network management outsourcing restrictions","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-30005bc1234bcf7ec76f045a","versionId":"1507314","versionStart":"2025-01-01","quote":"De netbeheerder zorgt met eigen personeel en middelen of via een werkmaatschappij voor de voorbereiding van de beslissingen over de volgende strategische en vertrouwelijke aangelegenheden voor het netbeheer:"},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-30005bc1234bcf7ec76f045a","versionId":"1507314","versionStart":"2025-01-01","quote":"1° de exploitatie, het onderhoud en de ontwikkeling van het distributienet of het plaatselijk vervoernet van elektriciteit;"},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-30005bc1234bcf7ec76f045a","versionId":"1507314","versionStart":"2025-01-01","quote":"2° de toegang tot het distributienet of het plaatselijk vervoernet van elektriciteit, de aansluiting en aansluitingsvoorwaarden, de technische voorwaarden en de tarieven;"},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-30005bc1234bcf7ec76f045a","versionId":"1507314","versionStart":"2025-01-01","quote":"3° de boekhouding met betrekking tot het netbeheer;"},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-30005bc1234bcf7ec76f045a","versionId":"1507314","versionStart":"2025-01-01","quote":"4° de uitbesteding van de werkzaamheden voor de aansluiting, het netbeheer en meterbeheer."},{"id":"e6","sourceId":"flemish-energy-decree-2009","passageId":"p-30005bc1234bcf7ec76f045a","versionId":"1507314","versionStart":"2025-01-01","quote":"De netbeheerder en zijn werkmaatschappij kunnen geen beroep doen op producenten, invoerders van buitenlands aardgas, aggregatoren, dienstverleners van flexibiliteit, evenwichtsverantwoordelijken, leveranciers of tussenpersonen of op ondernemingen die ermee verbonden of geassocieerd zijn, voor de uitvoering van de beslissingen over de volgende strategische en vertrouwelijke aangelegenheden voor het netbeheer:"},{"id":"e7","sourceId":"flemish-energy-decree-2009","passageId":"p-30005bc1234bcf7ec76f045a","versionId":"1507314","versionStart":"2025-01-01","quote":"1° contacten met de in aanmerking komende afnemers over de toegang tot het distributienet of het plaatselijk vervoernet van elektriciteit, de aansluitingsvoorwaarden, de technische voorwaarden en de tarieven;"},{"id":"e8","sourceId":"flemish-energy-decree-2009","passageId":"p-30005bc1234bcf7ec76f045a","versionId":"1507314","versionStart":"2025-01-01","quote":"2° de boekhouding met betrekking tot het netbeheer."},{"id":"e9","sourceId":"flemish-energy-decree-2009","passageId":"p-30005bc1234bcf7ec76f045a","versionId":"1507314","versionStart":"2025-01-01","quote":"De Vlaamse Regering kan, na advies van de Vlaamse Nutsregulator, bepalen welke aanvullende aangelegenheden als strategisch en vertrouwelijk worden beschouwd in de zin van het eerste of tweede lid."},{"id":"e10","sourceId":"flemish-energy-decree-2009","passageId":"p-30005bc1234bcf7ec76f045a","versionId":"1507314","versionStart":"2025-01-01","quote":"In afwijking van het eerste lid, kan de Vlaamse Regering de nadere voorwaarden bepalen waaronder de netbeheerder voor de uitoefening van zijn taken, vermeld in het eerste lid, toch een beroep kan doen op derden, met uitzondering van producenten, invoerders van buitenlands aardgas, leveranciers of tussenpersonen, bedrijven die als kerntaak het verwerken van data hebben of op ondernemingen die met die ondernemingen verbonden of geassocieerd zijn."}],"actor":{"text":"Network operator and operating company","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10"]},"action":{"text":"Prepare strategic and confidential network decisions with own resources or operating company; do not use specified market participants or affiliated entities to execute customer access contacts or network accounting decisions.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10"]},"exceptions":[{"text":"Government may establish additional strategic matters and third-party preparation derogations subject to excluded categories.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10"]}],"limitations":["Article 4.1.6/1. assigned blocks 1–10. Verify cross-referenced provisions, actual implementing rules, operative version and actor classification. Historical dates and monetary amounts are not verified current entitlements or sanctions. Delegated authority is not automatic permission.","Archived wording only; independent legal review required. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-energy-decree-2009 p-75778e0bf2c877abb9265121 (context by lk-03e4ab0c-32a8-4746-8ca6-306e2e8de7a3)

```text
§ 1. De warmte- of koudenetbeheerders hebben als erfdienstbaarheid het recht:
1° boomtakken af te hakken die te dicht bij de bovengrondse leidingen van een warmte- of koudenet komen en die schade aan de leiding kunnen veroorzaken;
2° wortels in te korten die te dicht bij ondergrondse leidingen van een warmte- of koudenet komen en die schade aan de leiding kunnen veroorzaken.
```

### flemish-energy-decree-2009 p-bd86058378308cf0c4102b84 (cited by lk-03e4ab0c-32a8-4746-8ca6-306e2e8de7a3)

```text
§ 2. In afwijking van paragraaf 1, 1° en 2°, kan de warmte- of koudenetbeheerder ook overgaan tot het rooien van de aanwezige bomen en beplantingen als om veiligheidsredenen het recht, vermeld in paragraaf 1, 1° en 2°, niet volstaat.
```

### flemish-energy-decree-2009 p-1289b8e65dae0917824cd969 (context by lk-03e4ab0c-32a8-4746-8ca6-306e2e8de7a3)

```text
§ 3. De Vlaamse Regering kan voor elk geval afzonderlijk bepalen of het voor de warmte- of koudenetbeheerder van algemeen nut is om leidingen van een warmte- of koudenet aan te leggen boven of onder private onbebouwde gronden en welke voorwaarden daarbij gelden.
De warmte- of koudenetbeheerder heeft in dat geval het recht de leidingen van een warmte- of koudenet aan te leggen boven of onder die gronden, voor het toezicht daarop te zorgen en de noodzakelijke onderhouds- en herstellingswerken uit te voeren.
```

### flemish-energy-decree-2009 p-872740d7eda3b54a70223c28 (context by lk-124ecbbd-b8ab-4133-9eb3-8cd2ce799f2c)

```text
De Vlaamse Nutsregulator legt de netbeheerder of de warmte- of koudenetbeheerder voor een overtreding van de openbaredienstverplichtingen, opgelegd op basis van artikel 4.1.22, 2° tot en met 4°, en artikel 4/1.1.6, een administratieve geldboete op die niet minder bedraagt dan 1000 euro en niet meer dan 1% van de omzet die de betrokken overtreder heeft gerealiseerd op de Vlaamse energiemarkt tijdens het afgelopen jaar.
```

### flemish-energy-decree-2009 p-7dd6c2660428d5ab79081b82 (cited by lk-124ecbbd-b8ab-4133-9eb3-8cd2ce799f2c)

```text
De Vlaamse Nutsregulator legt de leverancier of de warmte- of koudeleverancier voor een overtreding van de openbaredienstverplichtingen, opgelegd op basis van artikel 4.3.2, 4°, of artikel 4/1.3.2, 4°, een administratieve geldboete op die niet minder bedraagt dan 1000 euro en niet meer dan 1% van de omzet die de betrokken overtreder heeft gerealiseerd op de Vlaamse energiemarkt tijdens het afgelopen jaar.
```

### flemish-energy-decree-2009 p-4eadb79426f70d50695aa25c (context by lk-124ecbbd-b8ab-4133-9eb3-8cd2ce799f2c)

```text
De Vlaamse Nutsregulator legt aan iedere natuurlijke persoon of rechtspersoon die de gegevens die de netbeheerder verzamelt conform artikel 4.1.8/2, aanwendt op een wijze die niet in overeenstemming is met de bepalingen van dit decreet en de uitvoeringsbesluiten ervan, een administratieve geldboete op die niet lager mag zijn dan 1000 euro en niet hoger mag zijn dan 20 miljoen euro of voor een onderneming 4% van de totale wereldwijde jaaromzet in het voorgaande boekjaar, als dat cijfer hoger is.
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

### flemish-energy-decree-2009 p-f9cbe443d9dacc3d90df09df (context by lk-70b63e86-41a2-4f20-a2d8-d6be8a12c47e)

```text
Abol,vaststelling de bij controle vastgestelde waarde van de equivalente boloppervlakte van de betreffende bestemming, in m².
```

### flemish-energy-decree-2009 p-7dde096b6596b4ea2102265b (cited by lk-70b63e86-41a2-4f20-a2d8-d6be8a12c47e)

```text
§ 1. De heffing, vermeld in hoofdstuk I, wordt voor rekening van het Vlaamse Gewest geïnd door de toegangshouder van het afnamepunt via diens afrekeningsfacturen en slotfacturen.
Indien er gedurende een bepaalde kalendermaand voor een afnamepunt echter meerdere achtereenvolgende toegangshouders in het toegangsregister zijn opgenomen, dan wordt de heffing voor die maand pro rata temporis door elk van die toegangshouders aangerekend en geïnd.
De factuur die naar de afnemer wordt verstuurd, vermeldt de precieze vergoeding die de afnemer verschuldigd is en geldt als verzoek tot betaling van de verschuldigde heffing. De betalingstermijn bedraagt ten minste vijftien dagen en begint te lopen op de verzendingsdatum van het verzoek tot betaling.
§ 1/1. Voor het toepassen van het tarief, vermeld in artikel 14.1.2, eerste lid, 1°, brengt elke elektriciteitsdistributienetbeheerder tegen uiterlijk de vijftiende dag van elke maand en dit voor het eerst uiterlijk op 15 april 2018 iedere toegangshouder op de hoogte van het feit of er op het adres van de afnamepunten waarvoor die toegangshouder als dusdanig in het toegangsregister van die elektriciteitsdistributienetbeheerder staat geregistreerd op de eerste dag van de vorige maand minstens één natuurlijke persoon was gedomicilieerd.
In afwijking van eerste lid brengt elke elektriciteitsdistributienetbeheerder voor het toepassen van het tarief, vermeld in artikel 14.1.2, eerste lid, 1°, vanaf 1 januari 2019 tegen uiterlijk de eerste dag van elke maand iedere toegangshouder op de hoogte van het feit of er op het adres van de afnamepunten waarvoor die toegangshouder als dusdanig in het toegangsregister van die elektriciteitsdistributienetbeheerder staat geregistreerd op de eerste dag van de vorige maand minstens één natuurlijke persoon was gedomicilieerd.
De elektriciteitsdistributienetbeheerder doet voor de taak, vermeld in het eerste lid, een beroep op de gegevens uit een authentieke gegevensbron als vermeld in artikel 2, 2°, van het decreet van 18 juli 2008 betreffende het elektronische bestuurlijke gegevensverkeer. Hieronder wordt minstens verstaan de Kruispuntdatabank van de Sociale Zekerheid en het Rijksregister. De elektriciteitsdistributienetbeheerders bekomen van het Rijksregister voor die afnamepunten de NAW-gegevens, te weten naam, adres en woonplaats, en het rijksregisternummer en kunnen die gebruiken bij de volgende periodieke koppelingen met het Rijksregister. De Vlaamse Regering kan nadere regels bepalen met betrekking tot de procedure van bovenvermelde kennisgevingen.
Als een residentiële afnemer op basis van de gegevens, vermeld in het eerste lid, onterecht het tarief, vermeld in artikel 14.1.2, eerste lid, 1°, b, werd aangerekend, dan bezorgt de betrokken residentiële afnemer aan diens toegangshouder een bewijs waarin aangegeven is dat hij of een andere natuurlijke persoon op de eerste dag van de betrokken heffingsmaand op het adres van het afnamepunt gedomicilieerd was. De toegangshouder corrigeert de aanrekening van de heffing overeenkomstig en stuurt een correctie naar het toegangsregister.
```

### flemish-energy-decree-2009 p-dfe2f351bd4dd0d3d8658448 (context by lk-70b63e86-41a2-4f20-a2d8-d6be8a12c47e)

```text
§ 2. Elke toegangshouder bezorgt uiterlijk de twintigste dag van elke maand aan de Vlaamse Belastingdienst een overzicht van de ten laste van de afnemers aangerekende heffingen die hij in de loop van de vorige maand heeft geboekt.
Het model en de wijze van indienen van dit overzicht wordt door de Vlaamse Regering vastgesteld maar bevat minstens:
1° de benaming van de toegangshouder;
2° zijn maatschappelijke zetel en exploitatiezetel;
3° de personalia van de persoon die instaat voor de inning en de storting van de heffing.
De toegangshouder stort uiterlijk de dertigste dag van elke maand de in de vorige maand geïnde heffingen ten gunste van het Energiefonds op de rekening van de Vlaamse Belastingdienst.
```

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

### flemish-energy-decree-2009 p-65ae929f04e78370c3b46753 (context by lk-aa25d240-0e61-4c64-8534-72c82f2134ac)

```text
§ 1. De netbeheerders hebben als erfdienstbaarheid het recht :
1° op blijvende wijze steunen, ankers en de bijhorende uitrustingen aan te brengen voor bovengrondse elektrische lijnen, aan de buitenzijde van de muren en gevels die uitgeven op de openbare weg;
2° elektrische lijnen boven de private eigendommen te laten doorgaan zonder vasthechting noch aanraking;
3° boomtakken af te hakken die te dicht bij de bovengrondse elektrische lijnen komen en die kortsluitingen of schade aan de lijn zouden kunnen veroorzaken;
4° wortels in te korten die te dicht bij ondergrondse elektrische lijnen of aardgasleidingen komen en die schade aan de lijn of leiding zouden kunnen veroorzaken.
```

### flemish-energy-decree-2009 p-3b2c95046670002285af0e04 (cited by lk-aa25d240-0e61-4c64-8534-72c82f2134ac)

```text
§ 2. In afwijking van paragraaf 1, 3° en 4°, kan de netbeheerder ook overgaan tot het rooien van de aanwezige bomen en beplantingen, als om veiligheidsredenen het recht, vermeld in paragraaf 1, eerste lid, 3° en 4°, niet volstaat.
```

### flemish-energy-decree-2009 p-a5f6bb7c19b6c336645e7c0b (context by lk-aa25d240-0e61-4c64-8534-72c82f2134ac)

```text
§ 3. De Vlaamse Regering kan per geval bepalen dat het voor de netbeheerder van algemeen nut is om elektrische lijnen of aardgasleidingen aan te leggen boven of onder private onbebouwde gronden en onder welke voorwaarden dat dient te gebeuren.
De netbeheerder heeft in dat geval het recht de lijnen of leidingen aan te leggen boven of onder deze gronden, voor het toezicht daarop te zorgen en de noodzakelijke onderhouds- en herstellingswerken uit te voeren.
§ 3/1. De Vlaamse Regering kan bepalen in welke gevallen het voor de netbeheerder van algemeen nut is om installaties die deel uitmaken van het elektriciteits- of aardgasdistributienet in of op private onroerende goederen te plaatsen, en onder welke voorwaarden dat moet gebeuren.
De netbeheerder heeft in het geval, vermeld in het eerste lid, de volgende rechten:
1° het recht om de installaties, vermeld in het eerste lid, in of op de onroerende goederen, vermeld in het eerste lid, te plaatsen;
2° het recht om te zorgen voor het toezicht op de installaties, vermeld in het eerste lid;
3° het recht om de noodzakelijke onderhouds- en herstellingswerken uit te voeren.
```

### flemish-energy-decree-2009 p-ade2381b72a9b79370c295e7 (context by lk-b2a70b1a-178c-43c2-9f51-e62464129585)

```text
§ 3. Als partijen niet tot een minnelijke overeenkomst komen, wordt het geschil voorgelegd aan de vrederechter.
```

### flemish-energy-decree-2009 p-72b2eb98162eedd6fa3af3ca (cited by lk-b2a70b1a-178c-43c2-9f51-e62464129585)

```text
De uitoefening door de warmte- of koudenetbeheerder van het recht, vermeld in artikel 4/1.1.7, kan de eigenaar, pachter, domeinbeheerder of de houder van een zakelijk recht op het bewuste onroerend goed niet hinderen in zijn recht van omheinen, afbreken, verbouwen, herstellen of bouwen.
Als de eigenaar, pachter, domeinbeheerder of houder van een zakelijk recht een dergelijk recht als vermeld in het eerste lid, wil uitoefenen, moet de warmte- of koudenetbeheerder de ondergrondse leidingen en de bovengrondse leidingen die geplaatst zijn op de onbebouwde grond, wegnemen, verplaatsen of aanpassen als ze de uitvoering van de rechten, vermeld in het eerste lid, hinderen. De eigenaar, pachter, domeinbeheerder of de houder van een zakelijk recht op het bewuste onroerend goed bezorgt de betrokken warmte- of koudenetbeheerder dat verzoek minstens zes maanden voor de geplande start van de werken.
De kosten voor het wegnemen, verplaatsen of aanpassen zijn ten laste van de warmte- of koudenetbeheerder in kwestie.
De betrokken warmte- of koudenetbeheerder kan die kosten terugvorderen van respectievelijk de eigenaar, pachter, domeinbeheerder of van de houder van een zakelijk recht als die nog niet gestart is met de werken binnen een termijn van drie jaar na het verzoek tot wegneming, verplaatsing of aanpassing.
```

### flemish-energy-decree-2009 p-3bd50d4cd71b20e17f90d157 (context by lk-b2a70b1a-178c-43c2-9f51-e62464129585)

```text
§ 1. Warmte- of koudenetbeheerders die daartoe gemachtigd zijn door de Vlaamse Regering, kunnen overeenkomstig de reglementering over de onteigening ten algemenen nutte in eigen naam en voor eigen rekening onroerende goederen onteigenen die voor de rechtstreekse verwezenlijking van hun doel nodig zijn, met uitzondering van het gewestelijk openbaar domein.
De onteigeningen, vermeld in het eerste lid, zullen worden gevorderd met toepassing van de gemeenrechtelijke onteigeningsprocedure of van de rechtspleging in urgente omstandigheden.
```

### flemish-energy-decree-2009 p-fa215434f7a22546548cb14f (context by lk-fd385f25-f964-4d70-96d9-52f7721432c0)

```text
Als een distributienetbeheerder voor de exploitatie van het distributienet, activiteiten inzake databeheer en de uitvoering van openbaredienstverplichtingen een beroep wil doen op een werkmaatschappij, moet voorafgaandelijk toestemming verkregen worden van de Vlaamse Nutsregulator.
De distributienetbeheerders kunnen op elk moment maar op één gezamenlijke werkmaatschappij een beroep doen gedurende een door de Vlaamse Nutsregulator aanvaarde periode. Die periode is voor iedere afzonderlijke distributienetbeheerder niet langer dan de duur van de aanwijzing van die distributienetbeheerder, maar is hernieuwbaar na afloop van die termijn.
De Vlaamse Regering bepaalt, na advies van de Vlaamse Nutsregulator, de nadere voorwaarden waaraan de distributienetbeheerder en de werkmaatschappij waarop ze een beroep wil doen, moeten voldoen. Die voorwaarden hebben in ieder geval betrekking op de voorwaarden, vermeld in artikel 4.1.4, § 2, en de (mede)zeggenschap van de distributienetbeheerder over de werkmaatschappij.
De Vlaamse Nutsregulator geeft haar toestemming, zoals vermeld in het eerste lid, als zij van mening is dat de werkmaatschappij voldoet aan de voorwaarden die opgelegd zijn ter uitvoering van het vorige lid en aan de voorwaarden, vermeld in de artikelen 4.1.7 tot en met artikel 4.1.8/1.
De Vlaamse Regering bepaalt de termijn waarbinnen de toestemming van de Vlaamse Nutsregulator moet worden gevraagd en de procedure voor het onderzoek en het verlenen van de toestemming.
De Vlaamse Nutsregulator kan haar toestemming, vermeld in het eerste lid, intrekken wanneer zij van oordeel is dat niet langer voldaan is aan de voorwaarden ter uitvoering van het derde lid of aan de voorwaarden, vermeld in artikel 4.1.7 tot en met 4.1.8/1.
```

### flemish-energy-decree-2009 p-30005bc1234bcf7ec76f045a (cited by lk-fd385f25-f964-4d70-96d9-52f7721432c0)

```text
De netbeheerder zorgt met eigen personeel en middelen of via een werkmaatschappij voor de voorbereiding van de beslissingen over de volgende strategische en vertrouwelijke aangelegenheden voor het netbeheer:
1° de exploitatie, het onderhoud en de ontwikkeling van het distributienet of het plaatselijk vervoernet van elektriciteit;
2° de toegang tot het distributienet of het plaatselijk vervoernet van elektriciteit, de aansluiting en aansluitingsvoorwaarden, de technische voorwaarden en de tarieven;
3° de boekhouding met betrekking tot het netbeheer;
4° de uitbesteding van de werkzaamheden voor de aansluiting, het netbeheer en meterbeheer.
De netbeheerder en zijn werkmaatschappij kunnen geen beroep doen op producenten, invoerders van buitenlands aardgas, aggregatoren, dienstverleners van flexibiliteit, evenwichtsverantwoordelijken, leveranciers of tussenpersonen of op ondernemingen die ermee verbonden of geassocieerd zijn, voor de uitvoering van de beslissingen over de volgende strategische en vertrouwelijke aangelegenheden voor het netbeheer:
1° contacten met de in aanmerking komende afnemers over de toegang tot het distributienet of het plaatselijk vervoernet van elektriciteit, de aansluitingsvoorwaarden, de technische voorwaarden en de tarieven;
2° de boekhouding met betrekking tot het netbeheer.
De Vlaamse Regering kan, na advies van de Vlaamse Nutsregulator, bepalen welke aanvullende aangelegenheden als strategisch en vertrouwelijk worden beschouwd in de zin van het eerste of tweede lid.
In afwijking van het eerste lid, kan de Vlaamse Regering de nadere voorwaarden bepalen waaronder de netbeheerder voor de uitoefening van zijn taken, vermeld in het eerste lid, toch een beroep kan doen op derden, met uitzondering van producenten, invoerders van buitenlands aardgas, leveranciers of tussenpersonen, bedrijven die als kerntaak het verwerken van data hebben of op ondernemingen die met die ondernemingen verbonden of geassocieerd zijn.
```

### flemish-energy-decree-2009 p-88fec79c126d4067b2ab0698 (context by lk-fd385f25-f964-4d70-96d9-52f7721432c0)

```text
§ 1. Een netbeheerder en zijn werkmaatschappij mogen geen elektriciteitsopslagfaciliteiten bezitten, ontwikkelen, beheren of exploiteren.
In afwijking van het eerste lid mogen de netbeheerders elektriciteitsopslagfaciliteiten bezitten, ontwikkelen, beheren of exploiteren als het gaat om volledig geïntegreerde netwerkcomponenten en de Vlaamse Nutsregulator zijn goedkeuring heeft verleend of als aan elk van de volgende voorwaarden is voldaan:
1° andere partijen, na een open, transparante en niet-discriminerende aanbestedingsprocedure, die de Vlaamse Nutsregulator toetst en goedkeurt, hebben geen recht verworven om dergelijke faciliteiten te bezitten, te ontwikkelen, te beheren of te exploiteren, of kunnen die diensten niet tegen redelijke kosten en binnen een redelijke termijn aanbieden;
2° dergelijke faciliteiten zijn nodig voor de netbeheerders om hun verplichtingen na te leven in het kader van een efficiënt, betrouwbaar en veilig beheer van het distributiesysteem, vermeld in titel IV van dit decreet. De faciliteiten worden niet gebruikt om elektriciteit op de elektriciteitsmarkten of op de markten voor lokaal congestiebeheer te kopen of te verkopen;
3° de Vlaamse Nutsregulator heeft de noodzaak van een dergelijke afwijking beoordeeld, heeft de aanbestedingsprocedure, waaronder de voorwaarden van die aanbestedingsprocedure, geëvalueerd en heeft zijn goedkeuring verleend.
De Vlaamse Nutsregulator kan regels of inkoopbepalingen opstellen voor de aanbestedingsprocedure om de billijkheid van de procedure te garanderen.
```

