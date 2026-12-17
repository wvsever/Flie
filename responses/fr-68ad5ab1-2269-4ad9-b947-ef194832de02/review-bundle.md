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
  "seconds": 9.2,
  "detail": "run by the remote factory executor at 07e9384dad36d61cc0c775342bcea8f35af8f53b"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 3.8,
  "detail": "run by the remote factory executor at 07e9384dad36d61cc0c775342bcea8f35af8f53b"
 }
]
```

## lk-098cf0bb-c677-4d5c-90ab-c7b5d2ab5a30

- inputSha256: `ccda6208398b44fb39e44d0e70e1f72af9be7a61bb0015583967d40d6b6fc571`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-2fc1b10550c8ae872d6e48f9 (context), flemish-energy-decree-2009/p-da003c3b939323a00dcfa9a2 (cited), flemish-energy-decree-2009/p-c58e20c97c2dee36e7c9c6f7 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-098cf0bb-c677-4d5c-90ab-c7b5d2ab5a30","kind":"deadline","title":"Appeal against specified Flemish Utilities Regulator decisions","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-da003c3b939323a00dcfa9a2","versionId":"1507366","versionStart":"2025-01-01","quote":"Tegen de beslissingen die de Vlaamse Nutsregulator met toepassing van titel IV, hoofdstuk I, afdeling XII, heeft genomen, kan door iedere persoon die een belang aantoont, beroep aangetekend worden voor het Hof van Beroep te Brussel, dat zetelt zoals in kort geding."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-da003c3b939323a00dcfa9a2","versionId":"1507366","versionStart":"2025-01-01","quote":"Het beroep wordt, op straffe van onontvankelijkheid, die ambtshalve wordt uitgesproken, ingesteld bij ondertekend verzoekschrift dat wordt neergelegd ter griffie van het Hof van Beroep te Brussel binnen een termijn van dertig dagen vanaf de kennisgeving van de beslissing of, voor de belanghebbenden aan wie de beslissing niet ter kennis is gebracht, binnen een termijn van dertig dagen vanaf de publicatie van de beslissing, of, bij ontstentenis van publicatie, binnen een termijn van dertig dagen vanaf de kennisneming ervan. Het verzoekschrift wordt ter griffie neergelegd in zoveel exemplaren als er betrokken partijen zijn."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-da003c3b939323a00dcfa9a2","versionId":"1507366","versionStart":"2025-01-01","quote":"Binnen de drie werkdagen die volgen op de neerlegging van het verzoekschrift, wordt hiervan kennis gegeven via gerechtsbrief door de griffie van het Hof van Beroep aan alle partijen die door de verzoeker bij de zaak worden betrokken. De griffie van het Hof van Beroep vraagt de Vlaamse Nutsregulator het administratief dossier betreffende de aangevochten akte met het verzoekschrift bij de griffie neer te leggen. De neerlegging van het administratief dossier geschiedt ten laatste samen met de eerste conclusie van de Vlaamse Nutsregulator. Het administratief dossier kan door de partijen worden geraadpleegd bij de griffie van het Hof van Beroep vanaf de neerlegging ervan en tot de sluiting der debatten."},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-da003c3b939323a00dcfa9a2","versionId":"1507366","versionStart":"2025-01-01","quote":"Het Hof van Beroep kan op verzoek van een partij of op eigen initiatief oordelen dat de rechtsgevolgen van de geheel of gedeeltelijk vernietigde beslissing geheel of gedeeltelijk in stand blijven of voorlopig in stand blijven voor een termijn die het bepaalt. Deze maatregel kan evenwel enkel worden bevolen om uitzonderlijke redenen die een aantasting van het legaliteitsbeginsel rechtvaardigen, bij een met bijzondere redenen omklede beslissing en na een tegensprekelijk debat. Deze beslissing moet ook rekening houden met de belangen van derden."}],"actor":{"text":"Interested person challenging qualifying regulator decision","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"File signed petition with Brussels Court of Appeal registry in number of copies corresponding to parties.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"Interest demonstrated; decision under title IV chapter I section XII.","evidenceIds":["e1","e2","e3","e4"]}],"exceptions":[{"text":"Late appeal inadmissible ex officio; court may exceptionally preserve effects of annulled decision under specified conditions.","evidenceIds":["e1","e2","e3","e4"]}],"timing":[{"text":"30 days from notification, or for non-notified interested persons from publication or, absent publication, knowledge.","evidenceIds":["e1","e2","e3","e4"]}],"limitations":["Article 4.1.34. Verify jurisdiction, precise trigger and procedural counting; not every regulator decision is covered.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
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

## lk-3d057073-1418-4cb0-9969-c4b6552b126e

- inputSha256: `e9610f674b9d34c826fa1a7e00249b663f2b1a3f9f20ee7615ea22c98b693479`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-dfe2f351bd4dd0d3d8658448 (context), flemish-energy-decree-2009/p-ad8261f934ec6cc278ea44e9 (cited), flemish-energy-decree-2009/p-c6cf87c17d29888d8de1e246 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-3d057073-1418-4cb0-9969-c4b6552b126e","kind":"financial","title":"Access holder levy bad-debt allowance and reconciliation","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-ad8261f934ec6cc278ea44e9","versionId":"1492785","versionStart":"2024-01-01","quote":"§ 3. Om rekening te houden met de heffingen die hem niet volledig gestort zouden worden door afnemers, mag elke toegangshouder een forfait van 0,5 procent afhouden van de heffingen die in rekening worden gebracht op de afrekeningsfacturen en slotfacturen."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-ad8261f934ec6cc278ea44e9","versionId":"1492785","versionStart":"2024-01-01","quote":"Bij de jaarlijkse afsluiting van de rekeningen, uiterlijk zes maanden later, deelt de toegangshouder aan de Vlaamse Belastingdienst het bedrag van de boekhoudkundig geregistreerde niet-invorderbare schuldvorderingen van de heffing mee dat betrekking heeft op de leveringen onderworpen aan deze heffing."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-ad8261f934ec6cc278ea44e9","versionId":"1492785","versionStart":"2024-01-01","quote":"Als het totaal bedrag van de niet-invorderbare schuldvorderingen hoger is dan het jaarlijks bedrag van het forfait bedoeld in het eerste lid, wordt het verschil door de toegangshouder in mindering gebracht van het bedrag van de heffing dat de toegangshouder op de volgende vervaldatum moet storten."},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-ad8261f934ec6cc278ea44e9","versionId":"1492785","versionStart":"2024-01-01","quote":"Als het totaal bedrag van de niet-invorderbare schuldvorderingen lager is dan het jaarlijks bedrag van het forfait bedoeld in het eerste lid, wordt het verschil door de toegangshouder opgeteld bij het bedrag van de heffing dat de toegangshouder op de volgende vervaldatum moet storten."}],"actor":{"text":"Access holder","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"May retain flat-rate allowance for potentially unpaid levies; report accounting-recorded uncollectible receivables to Flemish Tax Service and reconcile difference against next levy remittance.","evidenceIds":["e1","e2","e3","e4"]},"timing":[{"text":"Report at annual account closing, no later than six months afterwards.","evidenceIds":["e1","e2","e3","e4"]}],"quantities":[{"text":"Flat-rate allowance 0.5% of levies billed on settlement and final invoices.","evidenceIds":["e1","e2","e3","e4"]}],"limitations":["Article 14.2.2 §3. Verify accounting treatment, applicable levy and settlement schedule.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-4ea5f702-452a-4a0b-b15a-ff5723322e09

- inputSha256: `affddc5b5909c64d69aae51091745980a6a5cdfeca8c8dc89894a46d3210e31a`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-f68f775fc1403a16980687f1 (context), flemish-energy-decree-2009/p-09acae613b1fe848935666e4 (cited), flemish-energy-decree-2009/p-a0a378f649789ea8c6e6b1e8 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-4ea5f702-452a-4a0b-b15a-ff5723322e09","kind":"deadline","title":"Historical initial 2018 levy remittance deadline","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-09acae613b1fe848935666e4","versionId":"1327752","versionStart":"2018-01-01","quote":"§ 2. In afwijking van artikel 14.2.2, dienen de eerste doorstortingen door de toegangshouders op de rekening van het Vlaamse Gewest van alle door hen conform artikel 14.2.2, § 1, voor het heffingsjaar 2018 reeds geïnde heffingen pas tegen uiterlijk 30 juli 2018 te geschieden."}],"actor":{"text":"Access holder","evidenceIds":["e1"]},"action":{"text":"Remit first collected 2018 levies to the account of the Flemish Region by the transitional deadline.","evidenceIds":["e1"]},"conditions":[{"text":"Levies already collected under article 14.2.2 §1 for levy year 2018.","evidenceIds":["e1"]}],"timing":[{"text":"By 30 July 2018.","evidenceIds":["e1"]}],"limitations":["Article 14.2.3 §2; historical transition only.","Archived wording only; verify authentic publication, operative dates, cross-references, calculation notation, units and implementing provisions. Evidence extraction preserves flattened text, not mathematical layout. Independent legal and technical review required; not an executable rule."]}
```

## lk-5adfac94-4fe9-4ad8-bc0d-1741d9e40cf1

- inputSha256: `a5f5f7cb89d7f3f118dce49098bd66d200a8fed20beca8be173f53eeef830237`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-ae08539b4afa946bf68373d8 (context), flemish-energy-decree-2009/p-2810816b518b890a08cd77e2 (cited), flemish-energy-decree-2009/p-504bc532561cc058cf0dbe8c (context)

```json
{"schemaVersion":"1.1.0","id":"lk-5adfac94-4fe9-4ad8-bc0d-1741d9e40cf1","kind":"financial","title":"Energy levy exemption for eligible international institutions","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-2810816b518b890a08cd77e2","versionId":"1296225","versionStart":"2016-09-01","quote":"Internationale organisaties en Europese instellingen die op basis van een zetelakkoord of een verdrag in België van belastingen op hun officieel gebruik zijn vrijgesteld, en die in de loop van het heffingsjaar volgens het toegangsregister titularis waren van een afnamepunt als vermeld in artikel 14.1.1, worden vrijgesteld van de heffing, vermeld in deze titel."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-2810816b518b890a08cd77e2","versionId":"1296225","versionStart":"2016-09-01","quote":"De organisaties en instellingen, vermeld in het eerste lid, kunnen bij de toegangshouder van het afnamepunt de terugbetaling vragen van de bij hen, conform artikel 14.2.2, § 1, door de toegangshouder van het afnamepunt geïnde bedragen. Indien die toegangshouder dat bedrag op basis van de procedure, vermeld in artikel 14.2.2, § 2, al ten gunste van het Energiefonds heeft doorgestort, dan wordt het verschil door hem in mindering gebracht van het bedrag van de heffing dat de toegangshouder op de volgende vervaldatum moet storten."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-2810816b518b890a08cd77e2","versionId":"1296225","versionStart":"2016-09-01","quote":"De Vlaamse Regering kan nadere regels vastleggen met betrekking tot de procedure voor de teruggave of verrekening, vermeld in het tweede lid."}],"actor":{"text":"Qualifying international organisation or European institution and access holder","evidenceIds":["e1","e2","e3"]},"action":{"text":"Exempt qualifying institutions from specified levy; institution may request repayment from access holder, which offsets sums already transferred to Energy Fund against next remittance.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Institution exempt from taxes on official use in Belgium under headquarters agreement or treaty and recorded as holder of consumption point during levy year.","evidenceIds":["e1","e2","e3"]}],"limitations":["Article 14.1.4. Verify treaty, official-use scope, access register and repayment procedure.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-70b63e86-41a2-4f20-a2d8-d6be8a12c47e

- inputSha256: `7adc1c9899c6dbd2213174f8237b49b4b41e251859eb1d430acf2db9247be586`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-f9cbe443d9dacc3d90df09df (context), flemish-energy-decree-2009/p-7dde096b6596b4ea2102265b (cited), flemish-energy-decree-2009/p-dfe2f351bd4dd0d3d8658448 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-70b63e86-41a2-4f20-a2d8-d6be8a12c47e","kind":"obligation","title":"Residential levy tariff domicile notification and correction","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-7dde096b6596b4ea2102265b","versionId":"1492785","versionStart":"2024-01-01","quote":"§ 1/1. Voor het toepassen van het tarief, vermeld in artikel 14.1.2, eerste lid, 1°, brengt elke elektriciteitsdistributienetbeheerder tegen uiterlijk de vijftiende dag van elke maand en dit voor het eerst uiterlijk op 15 april 2018 iedere toegangshouder op de hoogte van het feit of er op het adres van de afnamepunten waarvoor die toegangshouder als dusdanig in het toegangsregister van die elektriciteitsdistributienetbeheerder staat geregistreerd op de eerste dag van de vorige maand minstens één natuurlijke persoon was gedomicilieerd."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-7dde096b6596b4ea2102265b","versionId":"1492785","versionStart":"2024-01-01","quote":"In afwijking van eerste lid brengt elke elektriciteitsdistributienetbeheerder voor het toepassen van het tarief, vermeld in artikel 14.1.2, eerste lid, 1°, vanaf 1 januari 2019 tegen uiterlijk de eerste dag van elke maand iedere toegangshouder op de hoogte van het feit of er op het adres van de afnamepunten waarvoor die toegangshouder als dusdanig in het toegangsregister van die elektriciteitsdistributienetbeheerder staat geregistreerd op de eerste dag van de vorige maand minstens één natuurlijke persoon was gedomicilieerd."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-7dde096b6596b4ea2102265b","versionId":"1492785","versionStart":"2024-01-01","quote":"De elektriciteitsdistributienetbeheerder doet voor de taak, vermeld in het eerste lid, een beroep op de gegevens uit een authentieke gegevensbron als vermeld in artikel 2, 2°, van het decreet van 18 juli 2008 betreffende het elektronische bestuurlijke gegevensverkeer. Hieronder wordt minstens verstaan de Kruispuntdatabank van de Sociale Zekerheid en het Rijksregister. De elektriciteitsdistributienetbeheerders bekomen van het Rijksregister voor die afnamepunten de NAW-gegevens, te weten naam, adres en woonplaats, en het rijksregisternummer en kunnen die gebruiken bij de volgende periodieke koppelingen met het Rijksregister. De Vlaamse Regering kan nadere regels bepalen met betrekking tot de procedure van bovenvermelde kennisgevingen."},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-7dde096b6596b4ea2102265b","versionId":"1492785","versionStart":"2024-01-01","quote":"Als een residentiële afnemer op basis van de gegevens, vermeld in het eerste lid, onterecht het tarief, vermeld in artikel 14.1.2, eerste lid, 1°, b, werd aangerekend, dan bezorgt de betrokken residentiële afnemer aan diens toegangshouder een bewijs waarin aangegeven is dat hij of een andere natuurlijke persoon op de eerste dag van de betrokken heffingsmaand op het adres van het afnamepunt gedomicilieerd was. De toegangshouder corrigeert de aanrekening van de heffing overeenkomstig en stuurt een correctie naar het toegangsregister."}],"actor":{"text":"Electricity distribution network operator, access holder and affected residential customer","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"Notify access holders whether a natural person was domiciled at relevant address on first day of previous month; use authentic data sources; correct levy and access register upon customer proof of incorrect tariff.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"Specified residential levy tariff under article 14.1.2.","evidenceIds":["e1","e2","e3","e4"]}],"timing":[{"text":"From 1 January 2019, by first day of every month; historical initial notification 15 April 2018.","evidenceIds":["e1","e2","e3","e4"]}],"limitations":["Article 14.2.2 §1/1. Verify current tariff rules and privacy safeguards; no private registry access right.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-9aac156d-bae7-4a74-970a-bd61a285b1eb

- inputSha256: `482cfc2426b856f111bf9631379f55acff4093a9775898eee74bf8af3648ca2b`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-364617f75ab4cddb0d404bbf (context), flemish-energy-decree-2009/p-b4defe7d5b5c1b4072f362bf (cited), flemish-energy-decree-2009/p-344b351dd1802cdfd3e1980d (context)

```json
{"schemaVersion":"1.1.0","id":"lk-9aac156d-bae7-4a74-970a-bd61a285b1eb","kind":"reference","title":"Energy fraud findings and objections","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-b4defe7d5b5c1b4072f362bf","versionId":"1413953","versionStart":"2021-01-01","quote":"De Vlaamse Regering wijst binnen de grenzen en onder de voorwaarden die ze bepaalt, de personeelsleden van de netbeheerders of de werkmaatschappij aan om energiefraude te detecteren en vast te stellen door middel van zintuiglijke waarneming of door gebruik te maken van meetgegevens in een verslag van vaststelling."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-b4defe7d5b5c1b4072f362bf","versionId":"1413953","versionStart":"2021-01-01","quote":"De Vlaamse Regering kan nadere regels vastleggen met betrekking tot de vorm en de inhoud van het verslag van vaststelling en de voorwaarden waaronder dit ter kennis wordt gebracht aan de betrokkene. De Vlaamse Regering bepaalt de voorwaarden waaronder een betrokkene bezwaar kan maken tegen de in het verslag vermelde feiten."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-b4defe7d5b5c1b4072f362bf","versionId":"1413953","versionStart":"2021-01-01","quote":"Wanneer het verslag van vaststelling betrekking heeft op een van de feiten, vermeld in artikel 13.4.11, 1° tot en met 4°, dan maakt de netbeheerder dit definitieve verslag over aan het VEKA."}],"actor":{"text":"Designated network operator or operating-company personnel; network operator","evidenceIds":["e1","e2","e3"]},"action":{"text":"Detect and record energy fraud using observations or metering data in a findings report; transfer final report to VEKA for referenced offences.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Designation within Government-set limits; report concerns article 13.4.11 points 1–4 for transfer.","evidenceIds":["e1","e2","e3"]}],"limitations":["Article 13.1.7. Government may specify report form and notification; determines objection conditions. Verify offence definitions and procedure.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-e3b9289d-a1a8-4ed9-8ee8-44f62d0db4aa

- inputSha256: `faff77dc67933457b6cec00a603586e319e45a3cd48499222ff5bbce4ecc1c2a`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-d8c556b93934b465a332278d (context), flemish-energy-decree-2009/p-0752401d8da4c1c0861dd5d2 (cited), flemish-energy-decree-2009/p-8855c8981be4759d9e9996f4 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-e3b9289d-a1a8-4ed9-8ee8-44f62d0db4aa","kind":"obligation","title":"Mandatory energy levy assessment roll particulars","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-0752401d8da4c1c0861dd5d2","versionId":"1355429","versionStart":"2019-01-01","quote":"De kohieren bevatten op straffe van nietigheid:"},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-0752401d8da4c1c0861dd5d2","versionId":"1355429","versionStart":"2019-01-01","quote":"1° de naam van de heffingsplichtige;"},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-0752401d8da4c1c0861dd5d2","versionId":"1355429","versionStart":"2019-01-01","quote":"2° de verwijzing naar dit decreet;"},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-0752401d8da4c1c0861dd5d2","versionId":"1355429","versionStart":"2019-01-01","quote":"3° het heffingsjaar;"},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-0752401d8da4c1c0861dd5d2","versionId":"1355429","versionStart":"2019-01-01","quote":"4° de berekening en het bedrag van de verschuldigde heffing;"},{"id":"e6","sourceId":"flemish-energy-decree-2009","passageId":"p-0752401d8da4c1c0861dd5d2","versionId":"1355429","versionStart":"2019-01-01","quote":"5° de datum van uitvoerbaarverklaring;"},{"id":"e7","sourceId":"flemish-energy-decree-2009","passageId":"p-0752401d8da4c1c0861dd5d2","versionId":"1355429","versionStart":"2019-01-01","quote":"6° de handtekening van de ambtenaar die ermee belast is het kohier uitvoerbaar te verklaren."}],"actor":{"text":"Designated official","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"]},"action":{"text":"Include payer name, decree reference, levy year, calculation and amount, enforceability date and responsible official signature in assessment roll.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"]},"exceptions":[{"text":"Missing required particulars subject to nullity.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"]}],"limitations":["Article 14.3.5 §1. Distinguish roll particulars from notice particulars.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-e7b59cfb-1247-4cfb-a284-e466f9b9ba0b

- inputSha256: `f5f77a1840707486c7b2325dfafc513c19d0fff2a41a590c9aac88bd9305bdef`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-f9cbe443d9dacc3d90df09df (context), flemish-energy-decree-2009/p-7dde096b6596b4ea2102265b (cited), flemish-energy-decree-2009/p-dfe2f351bd4dd0d3d8658448 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-e7b59cfb-1247-4cfb-a284-e466f9b9ba0b","kind":"obligation","title":"Energy levy billing by access holder","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-7dde096b6596b4ea2102265b","versionId":"1492785","versionStart":"2024-01-01","quote":"§ 1. De heffing, vermeld in hoofdstuk I, wordt voor rekening van het Vlaamse Gewest geïnd door de toegangshouder van het afnamepunt via diens afrekeningsfacturen en slotfacturen."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-7dde096b6596b4ea2102265b","versionId":"1492785","versionStart":"2024-01-01","quote":"Indien er gedurende een bepaalde kalendermaand voor een afnamepunt echter meerdere achtereenvolgende toegangshouders in het toegangsregister zijn opgenomen, dan wordt de heffing voor die maand pro rata temporis door elk van die toegangshouders aangerekend en geïnd."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-7dde096b6596b4ea2102265b","versionId":"1492785","versionStart":"2024-01-01","quote":"De factuur die naar de afnemer wordt verstuurd, vermeldt de precieze vergoeding die de afnemer verschuldigd is en geldt als verzoek tot betaling van de verschuldigde heffing. De betalingstermijn bedraagt ten minste vijftien dagen en begint te lopen op de verzendingsdatum van het verzoek tot betaling."}],"actor":{"text":"Access holder of consumption point","evidenceIds":["e1","e2","e3"]},"action":{"text":"Collect specified levy for Flemish Region through settlement and final invoices; prorate levy among successive access holders in same calendar month; invoice states precise amount and constitutes payment request.","evidenceIds":["e1","e2","e3"]},"timing":[{"text":"Payment period at least 15 days from dispatch of payment request.","evidenceIds":["e1","e2","e3"]}],"limitations":["Article 14.2.2 §1. Verify levy and billing applicability.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-fdc75573-bd07-47c7-adf6-06d790b44e8e

- inputSha256: `8990500d4f1d10e3d5e1fff430e43583a4fa6a60866e01b9fdc34f663ce56623`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-3be37fe8d318094b3eb6b285 (context), flemish-energy-decree-2009/p-56f2839887e9011e3d142b90 (cited), flemish-energy-decree-2009/p-b86f0832fea0985b8fe38738 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-fdc75573-bd07-47c7-adf6-06d790b44e8e","kind":"financial","title":"Direct-line levy indexation for specified customers","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-56f2839887e9011e3d142b90","versionId":"1507434","versionStart":"2025-01-01","quote":"§ 2. In afwijking van paragraaf 1 wordt het tarief voor een directe lijn die de grenzen van de eigen site overschrijdt en waar de afnemer aangesloten is op hoogspanning of in eilandwerking is als vermeld in artikel 14.3.2, 3°, geïndexeerd aan de hand van het gewogen gemiddelde van het gedeelte van het elektriciteitsdistributienettarief per kilowattuur voor afname dat is toegewezen voor de financiering van de openbaredienstverplichtingen dat van toepassing is op zij die rechtstreeks aangesloten zijn op de transformatoren tussen het hoogspanningsnet en het middenspanningsnet."}],"actor":{"text":"Authority applying specified direct-line tariff","evidenceIds":["e1"]},"action":{"text":"Index tariff using weighted average of per-kWh electricity distribution withdrawal tariff component allocated to financing public-service obligations applicable to customers directly connected to high-to-medium-voltage transformers.","evidenceIds":["e1"]},"conditions":[{"text":"Direct line crosses own-site boundary; customer connected at high voltage or in island operation.","evidenceIds":["e1"]}],"limitations":["Article 14.3.3. assigned blocks 2–2. Verify cross-referenced provisions, actual implementing rules, operative version and actor classification. Historical dates and monetary amounts are not verified current entitlements or sanctions. Delegated authority is not automatic permission.","Archived wording only; independent legal review required. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-energy-decree-2009 p-2fc1b10550c8ae872d6e48f9 (context by lk-098cf0bb-c677-4d5c-90ab-c7b5d2ab5a30)

```text
§ 4. De tarieven die van toepassing zijn, kunnen niet met terugwerkende kracht worden aangepast, zonder echter afbreuk te doen aan de verrekening van de saldi, of de compensatiemaatregelen na voorlopige tarieven.
```

### flemish-energy-decree-2009 p-da003c3b939323a00dcfa9a2 (cited by lk-098cf0bb-c677-4d5c-90ab-c7b5d2ab5a30)

```text
Tegen de beslissingen die de Vlaamse Nutsregulator met toepassing van titel IV, hoofdstuk I, afdeling XII, heeft genomen, kan door iedere persoon die een belang aantoont, beroep aangetekend worden voor het Hof van Beroep te Brussel, dat zetelt zoals in kort geding.
Het beroep wordt, op straffe van onontvankelijkheid, die ambtshalve wordt uitgesproken, ingesteld bij ondertekend verzoekschrift dat wordt neergelegd ter griffie van het Hof van Beroep te Brussel binnen een termijn van dertig dagen vanaf de kennisgeving van de beslissing of, voor de belanghebbenden aan wie de beslissing niet ter kennis is gebracht, binnen een termijn van dertig dagen vanaf de publicatie van de beslissing, of, bij ontstentenis van publicatie, binnen een termijn van dertig dagen vanaf de kennisneming ervan. Het verzoekschrift wordt ter griffie neergelegd in zoveel exemplaren als er betrokken partijen zijn.
Binnen de drie werkdagen die volgen op de neerlegging van het verzoekschrift, wordt hiervan kennis gegeven via gerechtsbrief door de griffie van het Hof van Beroep aan alle partijen die door de verzoeker bij de zaak worden betrokken. De griffie van het Hof van Beroep vraagt de Vlaamse Nutsregulator het administratief dossier betreffende de aangevochten akte met het verzoekschrift bij de griffie neer te leggen. De neerlegging van het administratief dossier geschiedt ten laatste samen met de eerste conclusie van de Vlaamse Nutsregulator. Het administratief dossier kan door de partijen worden geraadpleegd bij de griffie van het Hof van Beroep vanaf de neerlegging ervan en tot de sluiting der debatten.
Het Hof van Beroep kan op verzoek van een partij of op eigen initiatief oordelen dat de rechtsgevolgen van de geheel of gedeeltelijk vernietigde beslissing geheel of gedeeltelijk in stand blijven of voorlopig in stand blijven voor een termijn die het bepaalt. Deze maatregel kan evenwel enkel worden bevolen om uitzonderlijke redenen die een aantasting van het legaliteitsbeginsel rechtvaardigen, bij een met bijzondere redenen omklede beslissing en na een tegensprekelijk debat. Deze beslissing moet ook rekening houden met de belangen van derden.
```

### flemish-energy-decree-2009 p-c58e20c97c2dee36e7c9c6f7 (context by lk-098cf0bb-c677-4d5c-90ab-c7b5d2ab5a30)

```text
Partijen die een klacht hebben over de verplichtingen van een elektriciteitsdistributienetbeheerder, een aardgasdistributienetbeheerder, de beheerder van het plaatselijk vervoernet van elektriciteit of een beheerder van een gesloten distributienet op grond van titel IV, V, VI en VII, hoofdstuk I tot en met IV, van dit decreet of de uitvoeringsbepalingen ervan, kunnen het geschil schriftelijk ter bemiddeling voorleggen aan de Vlaamse Nutsregulator. De Vlaamse Nutsregulator stelt de bemiddelingsprocedure vast.
De Vlaamse Nutsregulator is niet verplicht om te bemiddelen als: 1° de indiener geen belang kan aantonen;
2° de klacht kennelijk ongegrond is; 3° de klacht kennelijk onredelijk is;
4° de klacht betrekking heeft op feiten:
a) waarover de indiener eerder een klacht heeft ingediend die conform de toepasselijke decretale regeling is behandeld;
b) waarover al een klacht in behandeling is bij de Vlaamse Ombudsdienst.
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

### flemish-energy-decree-2009 p-5c5c3d44afc3635b8db3651c (context by lk-154f787d-2b46-4c3a-a0b5-c3057dc6751b)

```text
De heffing, vermeld in dit hoofdstuk, wordt van rechtswege met ingang van heffingsjaar 2019 jaarlijks op 1 januari geïndexeerd door het tarief, vermeld in artikel 14.1.2, te vermenigvuldigen met het indexcijfer van de consumptieprijzen, vastgesteld voor de maand oktober van het vorige heffingsjaar, en te delen door het indexcijfer van de consumptieprijzen, vastgesteld voor de maand december van het jaar 2017.
```

### flemish-energy-decree-2009 p-d5c82ed5fd442602084840ce (cited by lk-154f787d-2b46-4c3a-a0b5-c3057dc6751b)

```text
Het tarief, vermeld in artikel 14.1.2, 1°, van dit decreet, wordt verminderd tot 0,00 euro als residentiële afnemer, vermeld in artikel 14.1.1, § 2, een beschermde afnemer is als vermeld in artikel 1.1.1, § 2, 7°, van het Energiebesluit van 19 november 2010.
Deze vermindering wordt toegepast pro rata temporis voor de periode dat de afnemer of het afnamepunt tot de categorieën, vermeld in het eerste lid, behoort.
```

### flemish-energy-decree-2009 p-f68f775fc1403a16980687f1 (context by lk-154f787d-2b46-4c3a-a0b5-c3057dc6751b, lk-4ea5f702-452a-4a0b-b15a-ff5723322e09)

```text
§ 1. De Vlaamse Regering kan nadere regels bepalen betreffende de procedure en de modaliteiten voor de vordering van de heffing door de toegangshouder, de betaling van de geïnde bedragen aan het Energiefonds en de invordering. Ze bepaalt welke informatie aan de Vlaamse Belastingdienst moet worden meegedeeld en de inlichtingen die nodig zijn voor de controle en de invordering van de heffing.
```

### flemish-energy-decree-2009 p-dfe2f351bd4dd0d3d8658448 (context by lk-3d057073-1418-4cb0-9969-c4b6552b126e, lk-70b63e86-41a2-4f20-a2d8-d6be8a12c47e, lk-e7b59cfb-1247-4cfb-a284-e466f9b9ba0b)

```text
§ 2. Elke toegangshouder bezorgt uiterlijk de twintigste dag van elke maand aan de Vlaamse Belastingdienst een overzicht van de ten laste van de afnemers aangerekende heffingen die hij in de loop van de vorige maand heeft geboekt.
Het model en de wijze van indienen van dit overzicht wordt door de Vlaamse Regering vastgesteld maar bevat minstens:
1° de benaming van de toegangshouder;
2° zijn maatschappelijke zetel en exploitatiezetel;
3° de personalia van de persoon die instaat voor de inning en de storting van de heffing.
De toegangshouder stort uiterlijk de dertigste dag van elke maand de in de vorige maand geïnde heffingen ten gunste van het Energiefonds op de rekening van de Vlaamse Belastingdienst.
```

### flemish-energy-decree-2009 p-ad8261f934ec6cc278ea44e9 (cited by lk-3d057073-1418-4cb0-9969-c4b6552b126e)

```text
§ 3. Om rekening te houden met de heffingen die hem niet volledig gestort zouden worden door afnemers, mag elke toegangshouder een forfait van 0,5 procent afhouden van de heffingen die in rekening worden gebracht op de afrekeningsfacturen en slotfacturen.
Bij de jaarlijkse afsluiting van de rekeningen, uiterlijk zes maanden later, deelt de toegangshouder aan de Vlaamse Belastingdienst het bedrag van de boekhoudkundig geregistreerde niet-invorderbare schuldvorderingen van de heffing mee dat betrekking heeft op de leveringen onderworpen aan deze heffing.
Als het totaal bedrag van de niet-invorderbare schuldvorderingen hoger is dan het jaarlijks bedrag van het forfait bedoeld in het eerste lid, wordt het verschil door de toegangshouder in mindering gebracht van het bedrag van de heffing dat de toegangshouder op de volgende vervaldatum moet storten.
Als het totaal bedrag van de niet-invorderbare schuldvorderingen lager is dan het jaarlijks bedrag van het forfait bedoeld in het eerste lid, wordt het verschil door de toegangshouder opgeteld bij het bedrag van de heffing dat de toegangshouder op de volgende vervaldatum moet storten.
```

### flemish-energy-decree-2009 p-c6cf87c17d29888d8de1e246 (context by lk-3d057073-1418-4cb0-9969-c4b6552b126e)

```text
§ 1. Het VEKA houdt een databank voor premies en subsidies bij. In die databank worden gegevens bewaard en verwerkt die noodzakelijk zijn voor de voorbereiding, ondersteuning, monitoring en evaluatie van het Vlaamse energie- en klimaatbeleid, voor de aanvraag, toekenning of weigering, uitbetaling en terugvordering van de door of krachtens dit decreet ingevoerde premies en subsidies, voor de correcte toepassing van de voorschriften die op die premies en subsidies van toepassing zijn, voor het voorkomen, detecteren en vaststellen van energiefraude, en om te voldoen aan de rapporteringsverplichtingen die op de diensten van de Vlaamse overheid rusten. Die gegevens omvatten persoons- en identificatiegegevens van natuurlijke personen en rechtspersonen die een dergelijke premie of subsidie aanvragen of hebben aangevraagd, en gegevens over de investeringen waarvoor een premie of subsidie werd aangevraagd en verkregen. De Vlaamse Regering bepaalt binnen die grenzen welke gegevens van welke natuurlijke personen en rechtspersonen in de databank worden bijgehouden, verwerkt, doorgestuurd en opgenomen. Voor de unieke identificatie van de betrokkene kan het ondernemingsnummer, het rijksregisternummer of het BIS-nummer opgevraagd en verwerkt worden in het kader van de behandeling van premie- of subsidieaanvragen.
De databank, vermeld in het eerste lid, heeft de volgende doelstellingen:
1° de voorbereiding en uitvoering van het Vlaamse energie- en klimaatbeleid ondersteunen, en dat beleid monitoren en evalueren;
2° voldoen aan de rapporteringsvereisten voor energie en klimaat die in de federale, gewestelijke en Europese regelgeving zijn opgenomen;
3° de Vlaamse en Europese doelstellingen voor energie- en klimaatbeleid monitoren;
4° data over energie en klimaat voor communicatie en sensibilisering ter beschikking stellen;
5° data aanleveren voor beleidsmatig wetenschappelijk onderzoek rond energie en klimaat;
6° informatie ter beschikking stellen om informatievragen rond energie, klimaat, premies en subsidies te beantwoorden;
7° aangevraagde en toegekende premies en subsidies controleren;
8° informatie ter beschikking stellen om natuurlijke personen en rechtspersonen actief te kunnen informeren over premies en subsidies;
9° energiefraude opsporen en detecteren.
```

### flemish-energy-decree-2009 p-09acae613b1fe848935666e4 (cited by lk-4ea5f702-452a-4a0b-b15a-ff5723322e09)

```text
§ 2. In afwijking van artikel 14.2.2, dienen de eerste doorstortingen door de toegangshouders op de rekening van het Vlaamse Gewest van alle door hen conform artikel 14.2.2, § 1, voor het heffingsjaar 2018 reeds geïnde heffingen pas tegen uiterlijk 30 juli 2018 te geschieden.
```

### flemish-energy-decree-2009 p-a0a378f649789ea8c6e6b1e8 (context by lk-4ea5f702-452a-4a0b-b15a-ff5723322e09)

```text
...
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

### flemish-energy-decree-2009 p-f9cbe443d9dacc3d90df09df (context by lk-70b63e86-41a2-4f20-a2d8-d6be8a12c47e, lk-e7b59cfb-1247-4cfb-a284-e466f9b9ba0b)

```text
Abol,vaststelling de bij controle vastgestelde waarde van de equivalente boloppervlakte van de betreffende bestemming, in m².
```

### flemish-energy-decree-2009 p-7dde096b6596b4ea2102265b (cited by lk-70b63e86-41a2-4f20-a2d8-d6be8a12c47e, lk-e7b59cfb-1247-4cfb-a284-e466f9b9ba0b)

```text
§ 1. De heffing, vermeld in hoofdstuk I, wordt voor rekening van het Vlaamse Gewest geïnd door de toegangshouder van het afnamepunt via diens afrekeningsfacturen en slotfacturen.
Indien er gedurende een bepaalde kalendermaand voor een afnamepunt echter meerdere achtereenvolgende toegangshouders in het toegangsregister zijn opgenomen, dan wordt de heffing voor die maand pro rata temporis door elk van die toegangshouders aangerekend en geïnd.
De factuur die naar de afnemer wordt verstuurd, vermeldt de precieze vergoeding die de afnemer verschuldigd is en geldt als verzoek tot betaling van de verschuldigde heffing. De betalingstermijn bedraagt ten minste vijftien dagen en begint te lopen op de verzendingsdatum van het verzoek tot betaling.
§ 1/1. Voor het toepassen van het tarief, vermeld in artikel 14.1.2, eerste lid, 1°, brengt elke elektriciteitsdistributienetbeheerder tegen uiterlijk de vijftiende dag van elke maand en dit voor het eerst uiterlijk op 15 april 2018 iedere toegangshouder op de hoogte van het feit of er op het adres van de afnamepunten waarvoor die toegangshouder als dusdanig in het toegangsregister van die elektriciteitsdistributienetbeheerder staat geregistreerd op de eerste dag van de vorige maand minstens één natuurlijke persoon was gedomicilieerd.
In afwijking van eerste lid brengt elke elektriciteitsdistributienetbeheerder voor het toepassen van het tarief, vermeld in artikel 14.1.2, eerste lid, 1°, vanaf 1 januari 2019 tegen uiterlijk de eerste dag van elke maand iedere toegangshouder op de hoogte van het feit of er op het adres van de afnamepunten waarvoor die toegangshouder als dusdanig in het toegangsregister van die elektriciteitsdistributienetbeheerder staat geregistreerd op de eerste dag van de vorige maand minstens één natuurlijke persoon was gedomicilieerd.
De elektriciteitsdistributienetbeheerder doet voor de taak, vermeld in het eerste lid, een beroep op de gegevens uit een authentieke gegevensbron als vermeld in artikel 2, 2°, van het decreet van 18 juli 2008 betreffende het elektronische bestuurlijke gegevensverkeer. Hieronder wordt minstens verstaan de Kruispuntdatabank van de Sociale Zekerheid en het Rijksregister. De elektriciteitsdistributienetbeheerders bekomen van het Rijksregister voor die afnamepunten de NAW-gegevens, te weten naam, adres en woonplaats, en het rijksregisternummer en kunnen die gebruiken bij de volgende periodieke koppelingen met het Rijksregister. De Vlaamse Regering kan nadere regels bepalen met betrekking tot de procedure van bovenvermelde kennisgevingen.
Als een residentiële afnemer op basis van de gegevens, vermeld in het eerste lid, onterecht het tarief, vermeld in artikel 14.1.2, eerste lid, 1°, b, werd aangerekend, dan bezorgt de betrokken residentiële afnemer aan diens toegangshouder een bewijs waarin aangegeven is dat hij of een andere natuurlijke persoon op de eerste dag van de betrokken heffingsmaand op het adres van het afnamepunt gedomicilieerd was. De toegangshouder corrigeert de aanrekening van de heffing overeenkomstig en stuurt een correctie naar het toegangsregister.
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

### flemish-energy-decree-2009 p-d8c556b93934b465a332278d (context by lk-e3b9289d-a1a8-4ed9-8ee8-44f62d0db4aa)

```text
Het tarief van de heffing, vermeld in artikel 14.3.1, bedraagt:
1° voor een directe lijn die de grenzen van de eigen site overschrijdt en waar de afnemer aangesloten is op laagspanning: 53,83 euro per geïnjecteerd megawattuur;
2° voor een directe lijn die de grenzen van de eigen site overschrijdt en waar de afnemer aangesloten is op middenspanning: 5,95 euro per geïnjecteerd megawattuur;
3° voor een directe lijn die de grenzen van de eigen site overschrijdt en waar de afnemer aangesloten is op hoogspanning of in eilandwerking is: 0,36 euro per geïnjecteerd megawattuur.
Indien de afnemer, vermeld in het eerste lid, op diens eigen site echter aangesloten is op meerdere spanningsniveaus, dan wordt het tarief gehanteerd dat behoort tot het hoogste spanningsniveau waarop deze is aangesloten.
```

### flemish-energy-decree-2009 p-0752401d8da4c1c0861dd5d2 (cited by lk-e3b9289d-a1a8-4ed9-8ee8-44f62d0db4aa)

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

### flemish-energy-decree-2009 p-8855c8981be4759d9e9996f4 (context by lk-e3b9289d-a1a8-4ed9-8ee8-44f62d0db4aa)

```text
§ 2. Binnen een termijn van drie maanden nadat het aanslagbiljet is verzonden, kan de heffingsplichtige beroep aantekenen bij de Vlaamse Belastingdienst. Dat beroep vermeldt, op straffe van nietigheid, de naam van de heffingsplichtige, het kohiernummer, het heffingsjaar en de motieven van het beroep. De Vlaamse Regering bepaalt de nadere modaliteiten van dat administratief beroep.
De beslissing wordt schriftelijk meegedeeld en ze vermeldt de wijze waarop ertegen in rechte kan worden getreden. De beslissing is onherroepelijk als er geen vordering bij de rechtbank van eerste aanleg is ingesteld binnen de termijn, vermeld in artikel 1385undecies van het Gerechtelijk Wetboek.
```

### flemish-energy-decree-2009 p-3be37fe8d318094b3eb6b285 (context by lk-fdc75573-bd07-47c7-adf6-06d790b44e8e)

```text
§ 1. De heffing, vermeld in dit hoofdstuk, wordt van rechtswege met ingang van heffingsjaar 2020 jaarlijks op 1 januari geïndexeerd door het tarief, vermeld in artikel 14.3.2, te vermenigvuldigen met het gewogen gemiddelde van het elektriciteitsdistributienettarief per kilowattuur voor afname dat is toegewezen voor de financiering van de openbaredienstverplichtingen, dat per 1 januari van toepassing is, en te delen door het gewogen gemiddelde van het elektriciteitsdistributienettarief per kilowattuur voor afname dat is toegewezen voor de financiering van de openbaredienstverplichtingen dat op 31 december 2018 van toepassing was. De Vlaamse Nutsregulator stelt daarvoor de nodige gegevens ter beschikking aan de Vlaamse Belastingdienst.
```

### flemish-energy-decree-2009 p-56f2839887e9011e3d142b90 (cited by lk-fdc75573-bd07-47c7-adf6-06d790b44e8e)

```text
§ 2. In afwijking van paragraaf 1 wordt het tarief voor een directe lijn die de grenzen van de eigen site overschrijdt en waar de afnemer aangesloten is op hoogspanning of in eilandwerking is als vermeld in artikel 14.3.2, 3°, geïndexeerd aan de hand van het gewogen gemiddelde van het gedeelte van het elektriciteitsdistributienettarief per kilowattuur voor afname dat is toegewezen voor de financiering van de openbaredienstverplichtingen dat van toepassing is op zij die rechtstreeks aangesloten zijn op de transformatoren tussen het hoogspanningsnet en het middenspanningsnet.
```

### flemish-energy-decree-2009 p-b86f0832fea0985b8fe38738 (context by lk-fdc75573-bd07-47c7-adf6-06d790b44e8e)

```text
§ 3. Het gewogen gemiddelde, vermeld in paragraaf 1 en 2, wordt berekend door de optelsom van de getallen die bekomen worden door het van toepassing zijnde standaardtarief voor openbaredienstverplichtingen per netbeheerder te vermenigvuldigen met het aantal afnamepunten waarop dit tarief op de betreffende datum van toepassing is, te delen door het totale aantal afnamepunten in het Vlaamse Gewest die op de betreffende datum zijn aangesloten op het betrokken spanningsniveau.
```

