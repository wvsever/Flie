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

## lk-789e0dd9-9b48-4409-8c6b-958874cefd6c

- inputSha256: `b7977b9aeddb61b59a0c0a384f1eb8db726dca489ab45c9f0efbc15686653dbc`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-2fe9eb14015243bfad0b59f3 (context), flemish-energy-decree-2009/p-3a48d10a537099036346479e (cited), flemish-energy-decree-2009/p-4604fcb2b9680c3277e80445 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-789e0dd9-9b48-4409-8c6b-958874cefd6c","kind":"prohibition","title":"No gas distribution connection for new buildings with 2025 permit applications","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-3a48d10a537099036346479e","versionId":"1490001","versionStart":"2025-01-01","quote":"In afwijking van artikel 4.1.15, 4.1.16 en 4.1.16/1 voorzien aardgasdistributienetbeheerders voor residentiële gebouwen en niet-residentiële gebouwen waarvoor vanaf 1 januari 2025 een omgevingsvergunning voor stedenbouwkundige handelingen aangaande nieuwbouw worden aangevraagd niet meer in een aansluiting op het aardgasdistributienet."}],"actor":{"text":"Gas distribution network operators","evidenceIds":["e1"]},"action":{"text":"Do not provide a connection to the natural gas distribution network for the covered new buildings.","evidenceIds":["e1"]},"conditions":[{"text":"Residential or nonresidential building; environmental permit for urban planning acts concerning new construction applied for from 1 January 2025.","evidenceIds":["e1"]}],"limitations":["Article 4.1.16/2. Not a blanket prohibition on all existing gas connections or renovation; verify later amendments and exact permit category.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-798e173e-0188-424b-92cf-4baad670c0d3

- inputSha256: `803a89afe9cd790a372a56b9dea68f31e7abf3565b5f0d738c1285b04788f47f`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-9276d9edee8b9a338815cd19 (context), flemish-energy-decree-2009/p-7d1964f3f18952dc3ff0159f (cited), flemish-energy-decree-2009/p-b0d8a27097b5c488699aacb5 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-798e173e-0188-424b-92cf-4baad670c0d3","kind":"amendment","title":"Historical COVID-19 start-date validity suspension","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-7d1964f3f18952dc3ff0159f","versionId":"1398751","versionStart":"2020-05-29","quote":"Voor projecten die op 20 maart 2020 over een geldige startdatum beschikken en waarvan die startdatum in 2020 of 2021 vervalt, wordt de geldigheidsduur van de startdatum die van toepassing is op het project, geschorst voor de periode van 20 maart 2020 tot en met 17 juli 2020. De Vlaamse Regering kan de periode van die schorsing driemaal met een maand verlengen."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-7d1964f3f18952dc3ff0159f","versionId":"1398751","versionStart":"2020-05-29","quote":"In afwijking van het eerste lid kan de Vlaamse Regering, op aanvraag van de projectontwikkelaar, voor projecten die op 20 maart 2020 over een geldige startdatum beschikken en waarvan die startdatum vanaf 1 januari 2022 vervalt, de geldigheidsduur van de startdatum die op het project van toepassing is, schorsen voor de periode van 20 maart 2020 tot en met 17 juli 2020, op voorwaarde dat de projectontwikkelaar kan aantonen dat het project niet binnen die geldigheidsduur kan worden verwezenlijkt wegens een overmachtsituatie die te wijten is aan COVID-19."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-7d1964f3f18952dc3ff0159f","versionId":"1398751","versionStart":"2020-05-29","quote":"Als de Vlaamse Regering beslist om de schorsing van de geldigheidsduur van de startdatum, overeenkomstig het eerste lid, tweede zin, te verlengen, dan wordt de schorsing, toegekend overeenkomstig het tweede lid, met dezelfde termijn verlengd."}],"actor":{"text":"Project developer and Flemish Government","evidenceIds":["e1","e2","e3"]},"action":{"text":"Apply stated historical validity suspension to qualifying projects; Government may grant suspension on application for later-expiring start dates when COVID-19 force majeure demonstrated.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Valid start date on 20 March 2020; expiry in 2020 or 2021 for first category; expiry from 1 January 2022 and demonstrated COVID-19 force majeure for discretionary category.","evidenceIds":["e1","e2","e3"]}],"timing":[{"text":"Suspension 20 March through 17 July 2020; Government may extend three times by one month; same extension applies to granted discretionary suspensions.","evidenceIds":["e1","e2","e3"]}],"limitations":["Article 15.3.5/22. Historical provision only; verify any actual extensions and project-specific decision.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-7a1206bc-1a44-46fc-9daa-a178c423c52a

- inputSha256: `7a5d6bc1ab972ec814d8ee72a851cc935425105b9783aada0012658459bcec2a`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-d916cead1eab083d5dce658a (context), flemish-energy-decree-2009/p-2e55f9ff5c354597b7e657cc (cited), flemish-energy-decree-2009/p-1cdbd8cded5838463b086d65 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7a1206bc-1a44-46fc-9daa-a178c423c52a","kind":"reference","title":"Energy-house cooperation conditions for noncommercial lending","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-2e55f9ff5c354597b7e657cc","versionId":"1450012","versionStart":"2022-06-14","quote":"§ 2. De Vlaamse Regering bepaalt de minimale voorwaarden waaraan de energiehuizen, vermeld in § 1, eerste lid, 1°, dienen te voldoen. Tussen het Vlaamse Gewest en elke energiehuis wordt een samenwerkingsovereenkomst gesloten. De Vlaamse Regering kan een tegemoetkoming geven in de personeels- en werkingskosten van de energiehuizen."}],"actor":{"text":"Flemish Government and Flemish Region","evidenceIds":["e1"]},"action":{"text":"Set minimum conditions for energy houses in referenced lending channel, conclude cooperation agreement with each energy house and optionally contribute personnel and operating costs.","evidenceIds":["e1"]},"limitations":["Article 8.4.2 §2. Verify §1 and implementing rules; not a direct lending entitlement.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-7b53487b-bb67-4a2b-9a8b-4c82a3af4ef2

- inputSha256: `58a88f84310de03f561cc1a954c796c27a4f64ba1452a62724ec75e781ae2a54`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-1d65ecf8b3f572f488af298b (context), flemish-energy-decree-2009/p-19a95751910eb38ac8ff654e (cited), flemish-energy-decree-2009/p-5a52e8c4d6ad2b4ab8bb5a16 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7b53487b-bb67-4a2b-9a8b-4c82a3af4ef2","kind":"deadline","title":"Historical distribution network scale compliance transition","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-19a95751910eb38ac8ff654e","versionId":"1507480","versionStart":"2025-01-01","quote":"§1. In afwijking van artikel 4.1.1, eerste lid, hebben de distributienetbeheerders tot 1 september 2023 de tijd om te voldoen aan de voorwaarden, vermeld in artikel 4.1.1, eerste lid. De distributienetbeheerders bezorgen de Vlaamse Nutsregulator uiterlijk op 1 september 2023 het bewijs dat ze voldoen aan de voorwaarden, vermeld in artikel 4.1.1, eerste lid."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-19a95751910eb38ac8ff654e","versionId":"1507480","versionStart":"2025-01-01","quote":"In afwijking van het eerste lid heeft een distributienetbeheerder tot 1 januari 2025 de tijd om te voldoen aan de voorwaarden, vermeld in artikel 4.1.1, eerste lid, op voorwaarde dat hij voor 1 september 2023 aan de Vlaamse Nutsregulator het bewijs bezorgt dat het bevoegde orgaan de onomkeerbare beslissing heeft genomen om alle nodige rechtshandelingen te stellen die resulteren in de naleving van die voor- waarden."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-19a95751910eb38ac8ff654e","versionId":"1507480","versionStart":"2025-01-01","quote":"De Vlaamse Nutsregulator doet conform de procedure die de Vlaamse Regering volgens artikel 4.1.4 heeft vastgesteld, waar dat nodig is, een nieuwe aanwijzing als distributienetbeheerder of wijzigt de bestaande aanwijzing als distributienetbeheerder."}],"actor":{"text":"Distribution network operators and Flemish Utilities Regulator","evidenceIds":["e1","e2","e3"]},"action":{"text":"Meet designation conditions and provide evidence; regulator makes new or amended designation where necessary.","evidenceIds":["e1","e2","e3"]},"exceptions":[{"text":"Extended period conditional on proof before 1 September 2023 of irreversible competent-body decision to take necessary legal actions.","evidenceIds":["e1","e2","e3"]}],"timing":[{"text":"Ordinary compliance and proof by 1 September 2023; conditional extension to 1 January 2025.","evidenceIds":["e1","e2","e3"]}],"limitations":["Article 15.3.5/18. assigned blocks 1–3. Verify cross-referenced provisions, actual implementing rules, operative version and actor classification. Historical dates and monetary amounts are not verified current entitlements or sanctions. Delegated authority is not automatic permission.","Archived wording only; independent legal review required. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-7ce605bc-2747-4e2f-a5e0-8c8a32715621

- inputSha256: `2925fb81f569cc888d0bd344484d2f9cd212612d8e639fcec53fc14a0c22478d`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-2bf3138f1ca153a8649ff492 (context), flemish-energy-decree-2009/p-7de04c88b2205361fa99bde7 (cited), flemish-energy-decree-2009/p-410487424e33e7e6a818f84c (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7ce605bc-2747-4e2f-a5e0-8c8a32715621","kind":"amendment","title":"Repeal of predecessor Flemish energy and EPB legislation","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-7de04c88b2205361fa99bde7","versionId":"1136048","quote":"De volgende regelingen worden opgeheven :"},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-7de04c88b2205361fa99bde7","versionId":"1136048","quote":"1° de wet van 10 maart 1925 op de electriciteitsvoorziening, voor wat de Vlaamse energiebevoegdheden betreft;"},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-7de04c88b2205361fa99bde7","versionId":"1136048","quote":"2° het decreet van 17 juli 2000 houdende organisatie van de elektriciteitsmarkt;"},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-7de04c88b2205361fa99bde7","versionId":"1136048","quote":"3° het decreet van 6 juli 2001 houdende de organisatie van de gasmarkt;"},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-7de04c88b2205361fa99bde7","versionId":"1136048","quote":"4° het decreet van 2 april 2004 tot vermindering van de uitstoot van broeikasgassen in het Vlaamse Gewest door het bevorderen van het rationeel energiegebruik, het gebruik van hernieuwbare energiebronnen en de toepassing van de flexibiliteitsmechanismen uit het Protocol van Kyoto;"},{"id":"e6","sourceId":"flemish-energy-decree-2009","passageId":"p-7de04c88b2205361fa99bde7","versionId":"1136048","quote":"5° het decreet van 30 april 2004 tot oprichting van het publiekrechtelijk vormgegeven extern verzelfstandigd agentschap Vlaamse Reguleringsinstantie voor de Elektriciteits- en Gasmarkt;"},{"id":"e7","sourceId":"flemish-energy-decree-2009","passageId":"p-7de04c88b2205361fa99bde7","versionId":"1136048","quote":"6° het decreet van 22 december 2006 houdende eisen en handhavingsmaatregelen op het vlak van de energieprestaties en het binnenklimaat voor gebouwen en tot uitvoering van een energieprestatiecertificaat en tot wijziging van artikel 22 van het REG-decreet."}],"actor":{"text":"Flemish legislature","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"]},"action":{"text":"Repeal the listed predecessor electricity, gas, energy-efficiency, regulator and EPB enactments; the 1925 electricity law repeal is limited to Flemish energy competences.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"]},"limitations":["Article 15.2.1. Verify commencement and surviving transitional provisions before excluding a historical source.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-7d8b7182-9227-4b85-99bb-2b128d4d74f6

- inputSha256: `3359392967de515df0c948577cb01f31685ec8de30d924cb34a5e93b49e3035a`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-158fb67c86e039bc42fb7c00 (context), flemish-energy-decree-2009/p-8bc2c9b2c1a2e315278cdd43 (cited), flemish-energy-decree-2009/p-f515228711689769dde7cf2a (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7d8b7182-9227-4b85-99bb-2b128d4d74f6","kind":"reference","title":"Delegated EPB exemptions for heritage and other buildings","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-8bc2c9b2c1a2e315278cdd43","versionId":"1445195","versionStart":"2022-04-09","quote":"De Vlaamse Regering kan vrijstellingen of afwijkingen toestaan op de door haar vastgestelde EPB-eisen :"},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-8bc2c9b2c1a2e315278cdd43","versionId":"1445195","versionStart":"2022-04-09","quote":"1° voor beschermde monumenten of gebouwen die deel uitmaken van een beschermd landschap, stads- of dorpsgezicht of gebouwen die opgenomen zijn in de inventaris van het bouwkundige erfgoed voor zover de toepassing van bepaalde EPB-eisen hun karakter of aanzicht op onaanvaardbare wijze zou veranderen;"},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-8bc2c9b2c1a2e315278cdd43","versionId":"1445195","versionStart":"2022-04-09","quote":"2° voor gebouwen die worden gebruikt voor erediensten en religieuze activiteiten;"},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-8bc2c9b2c1a2e315278cdd43","versionId":"1445195","versionStart":"2022-04-09","quote":"3° als voor het verkrijgen van de omgevingsvergunning of de melding de tussenkomst van een architect niet vereist is;"},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-8bc2c9b2c1a2e315278cdd43","versionId":"1445195","versionStart":"2022-04-09","quote":"4° als het behalen van de EPB-eisen bij bestaande gebouwen en bij nieuwe gebouwen technisch, functioneel of economisch niet haalbaar is;"},{"id":"e6","sourceId":"flemish-energy-decree-2009","passageId":"p-8bc2c9b2c1a2e315278cdd43","versionId":"1445195","versionStart":"2022-04-09","quote":"5° voor industriële gebouwen of werkplaatsen;"},{"id":"e7","sourceId":"flemish-energy-decree-2009","passageId":"p-8bc2c9b2c1a2e315278cdd43","versionId":"1445195","versionStart":"2022-04-09","quote":"Als de Vlaamse Regering wat punt 3° betreft een vrijstelling toestaat, als vermeld in het eerste lid, 3°, dan gelden de EPB-eisen, vermeld in artikel 11.1.1, § 2."}],"actor":{"text":"Flemish Government","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"action":{"text":"May allow exemptions or derogations from EPB requirements for specified categories, including qualifying protected heritage, religious buildings, work not requiring architect involvement, technically/functionally/economically infeasible compliance, and industrial buildings or workshops.","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"conditions":[{"text":"Heritage category requires unacceptable alteration of character or appearance by application of particular EPB requirements.","evidenceIds":["e1","e2","e3","e4","e5","e6"]}],"exceptions":[{"text":"If the Government grants an exemption for works not requiring an architect (point 3), the EPB requirements of article 11.1.1, § 2, still apply.","evidenceIds":["e4","e7"]}],"limitations":["Article 11.1.4 points 1–5 only; other categories in the article are not addressed here. Delegated power, not automatic exemption.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-7eaa04e3-ff32-4232-9946-605172e05bd7

- inputSha256: `2bf945f84239b05b738516d82f9f95729e2c2321528d9958d3741c5361b7a1e5`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-27a644f55a03dc047ab48af8 (context), flemish-energy-decree-2009/p-53ef370658e8681c41bc845a (cited), flemish-energy-decree-2009/p-791d3810c9b2ef9d3faff237 (cited), flemish-energy-decree-2009/p-967fd5c5400304fc6fc6e85a (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7eaa04e3-ff32-4232-9946-605172e05bd7","kind":"reference","title":"EPB reporter technical-installation floor-area deviations","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-53ef370658e8681c41bc845a","versionId":"1490046","versionStart":"2023-12-17","quote":"2.8. Afwijkingen bij het bepalen van de oppervlakten van de ruimtes waarin de eisen voor technische installaties gelden"},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-53ef370658e8681c41bc845a","versionId":"1490046","versionStart":"2023-12-17","quote":"Als bij controle de vastgestelde waarde van de bruto vloeroppervlakte van de ruimten waarin de eisen voor technische installaties voor directe elektrische verwarming en elektrische doorstroomtoestellen en boilers gelden, meer dan 5% kleiner blijkt dan in de EPB-aangifte is vermeld, wordt de overeenkomstige afwijking, uitgedrukt in m2, op de volgende wijze bepaald:"},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-53ef370658e8681c41bc845a","versionId":"1490046","versionStart":"2023-12-17","quote":"Af,gross,aangifte - Af,gross,vaststelling"},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-53ef370658e8681c41bc845a","versionId":"1490046","versionStart":"2023-12-17","quote":"1° Af,gross,aangifte: de bruto-vloeroppervlakte die in de EPB-aangifte vermeld is, uitgedrukt in m2;"},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-53ef370658e8681c41bc845a","versionId":"1490046","versionStart":"2023-12-17","quote":"2° Af,gross,vaststelling: de waarde van de bruto vloeroppervlakte die bij controle vastgesteld is, uitgedrukt in m2."},{"id":"e6","sourceId":"flemish-energy-decree-2009","passageId":"p-53ef370658e8681c41bc845a","versionId":"1490046","versionStart":"2023-12-17","quote":"Als bij controle de vastgestelde waarde van de netto vloeroppervlakte van de ruimten waarin een eis voor technische installaties geldt, meer dan 5% groter blijkt dan in de EPB-aangifte is vermeld, wordt de overeenkomstige afwijking, uitgedrukt in m2, op de volgende wijze bepaald:"},{"id":"e7","sourceId":"flemish-energy-decree-2009","passageId":"p-53ef370658e8681c41bc845a","versionId":"1490046","versionStart":"2023-12-17","quote":"1° in geval van ketels op gasvormige en vloeibare brandstof, elektrische warmtepompen (bodem/water, water/water, lucht/water, lucht/lucht), systemen van externe warmtelevering en alle andere opwekkers voor ruimteverwarming en energieverbruiksmeters van warmteproductie-installaties:"},{"id":"e8","sourceId":"flemish-energy-decree-2009","passageId":"p-53ef370658e8681c41bc845a","versionId":"1490046","versionStart":"2023-12-17","quote":"Asys,heat,net,vaststelling - Asys,heat,net,aangifte"},{"id":"e9","sourceId":"flemish-energy-decree-2009","passageId":"p-53ef370658e8681c41bc845a","versionId":"1490046","versionStart":"2023-12-17","quote":"a) Asys,heat,net,vaststelling: de waarde van de netto vloeroppervlakte die bij controle vastgesteld is en die bediend wordt door de verwarmingsinstallatie, vermeld in punt 2.7.1;"},{"id":"e10","sourceId":"flemish-energy-decree-2009","passageId":"p-791d3810c9b2ef9d3faff237","versionId":"1490046","versionStart":"2023-12-17","quote":"b) Asys,heat,net,aangifte: de waarde van de netto vloeroppervlakte die in de EPB-aangifte vermeld is en die bediend wordt door de verwarmingsinstallatie, vermeld in punt 2.7.1;"},{"id":"e11","sourceId":"flemish-energy-decree-2009","passageId":"p-791d3810c9b2ef9d3faff237","versionId":"1490046","versionStart":"2023-12-17","quote":"2° in geval van ijswaterinstallaties en energieverbruiksmeters van koelinstallaties:"},{"id":"e12","sourceId":"flemish-energy-decree-2009","passageId":"p-791d3810c9b2ef9d3faff237","versionId":"1490046","versionStart":"2023-12-17","quote":"Asys,cool,net,vaststelling - Asyss,cool,net,aangifte"},{"id":"e13","sourceId":"flemish-energy-decree-2009","passageId":"p-791d3810c9b2ef9d3faff237","versionId":"1490046","versionStart":"2023-12-17","quote":"a) Asys,cool,net,vaststelling: de waarde van de netto vloeroppervlakte die bij controle vastgesteld is en die bediend wordt door de koelinstallatie, vermeld in punt 2.7.6;"},{"id":"e14","sourceId":"flemish-energy-decree-2009","passageId":"p-791d3810c9b2ef9d3faff237","versionId":"1490046","versionStart":"2023-12-17","quote":"b) Asyss,cool,net,aangifte: de waarde van de netto vloeroppervlakte die in de EPB-aangifte vermeld is en die bediend wordt door de koelinstallatie, vermeld in punt 2.7.6;"},{"id":"e15","sourceId":"flemish-energy-decree-2009","passageId":"p-791d3810c9b2ef9d3faff237","versionId":"1490046","versionStart":"2023-12-17","quote":"3° in geval van energieprestatie van ventilatiesystemen:"},{"id":"e16","sourceId":"flemish-energy-decree-2009","passageId":"p-791d3810c9b2ef9d3faff237","versionId":"1490046","versionStart":"2023-12-17","quote":"Asys,vent,net,vaststelling - Asys,vent,net,aangifte"},{"id":"e17","sourceId":"flemish-energy-decree-2009","passageId":"p-791d3810c9b2ef9d3faff237","versionId":"1490046","versionStart":"2023-12-17","quote":"a) Asys,vent,net,vaststelling: de waarde van de netto vloeroppervlakte die bij controle vastgesteld is en die bediend wordt door de ventilatie-installatie, vermeld in punt 2.7.7;"},{"id":"e18","sourceId":"flemish-energy-decree-2009","passageId":"p-791d3810c9b2ef9d3faff237","versionId":"1490046","versionStart":"2023-12-17","quote":"b) Asys,vent,net,aangifte: de waarde van de netto vloeroppervlakte die in de EPB-aangifte vermeld is en die bediend wordt door de ventilatie-installatie, vermeld in punt 2.7.7;"},{"id":"e19","sourceId":"flemish-energy-decree-2009","passageId":"p-791d3810c9b2ef9d3faff237","versionId":"1490046","versionStart":"2023-12-17","quote":"4° in geval van verlichting:"},{"id":"e20","sourceId":"flemish-energy-decree-2009","passageId":"p-791d3810c9b2ef9d3faff237","versionId":"1490046","versionStart":"2023-12-17","quote":"Alight,net,vaststelling - Alight,net,aangifte"},{"id":"e21","sourceId":"flemish-energy-decree-2009","passageId":"p-791d3810c9b2ef9d3faff237","versionId":"1490046","versionStart":"2023-12-17","quote":"a) Alight,net,vaststelling: de waarde van de netto vloeroppervlakte die bij controle vastgesteld is, uitgedrukt in m2, van de ruimte waarin het maximaal equivalente specifiek geïnstalleerd vermogen overschreden wordt;"},{"id":"e22","sourceId":"flemish-energy-decree-2009","passageId":"p-791d3810c9b2ef9d3faff237","versionId":"1490046","versionStart":"2023-12-17","quote":"b) Alight,net,aangifte: de waarde van de netto vloeroppervlakte die in de EPB-aangifte vermeld is, uitgedrukt in m2, van de ruimte waarin het maximaal equivalente specifiek geïnstalleerd vermogen overschreden wordt."}],"actor":{"text":"Authority calculating administrative fine for EPB reporter","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11","e12","e13","e14","e15","e16","e17","e18","e19","e20","e21","e22"]},"action":{"text":"Determine deviation for specified direct electric heating and water heating gross floor area as declared minus observed area where observed gross area more than 5% smaller; for specified heating, cooling, ventilation and lighting net areas where observed area more than 5% greater, calculate observed minus declared served area according to system category.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11","e12","e13","e14","e15","e16","e17","e18","e19","e20","e21","e22"]},"conditions":[{"text":"Applicable technical-installation requirements and stated direction of area discrepancy.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11","e12","e13","e14","e15","e16","e17","e18","e19","e20","e21","e22"]}],"quantities":[{"text":"Strictly greater than 5% discrepancy in relevant direction.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11","e12","e13","e14","e15","e16","e17","e18","e19","e20","e21","e22"]}],"limitations":["Annex part 2 section 2.8; use original area definitions and verify typographic variable spellings in authentic version.","Archived wording only; verify authentic publication, operative dates, cross-references, calculation notation, units and implementing provisions. Evidence extraction preserves flattened text, not mathematical layout. Independent legal and technical review required; not an executable rule."]}
```

## lk-801c2377-6d63-4efb-9f8c-f2e54f28f2f7

- inputSha256: `8c32fb65434f9cba45903f88840a35be111f40a7a235d9af48e0bf66d35d86dd`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-9fb54e94cb792bff29921f22 (context), flemish-energy-decree-2009/p-b2ed84fcd3c122ab99417df9 (cited), flemish-energy-decree-2009/p-5316a914f85d802719b99a05 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-801c2377-6d63-4efb-9f8c-f2e54f28f2f7","kind":"deadline","title":"Flemish EPB declaration submission deadlines","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-b2ed84fcd3c122ab99417df9","versionId":"1540858","versionStart":"2026-03-01","quote":"§ 1.Voor nieuwbouw gebouwen waarvoor EPB-eisen gelden als vermeld in artikel 11.1.1, § 1, dient de verslaggever namens de aangifteplichtige een EPB-aangifte in bij het VEKA binnen een termijn van twaalf maanden die ingaat van zodra een van de volgende voorwaarden is vervuld:"},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-b2ed84fcd3c122ab99417df9","versionId":"1540858","versionStart":"2026-03-01","quote":"1° de ingebruikname van het gebouw, waarbij bij een nieuwbouw dit moment ten laatste steeds de eerste domiciliering van natuurlijke personen in een gebouw of de vestiging van een maatschappelijke zetel van een rechtspersoon in een gebouw is;"},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-b2ed84fcd3c122ab99417df9","versionId":"1540858","versionStart":"2026-03-01","quote":"2° het beëindigen van de vergunnings- of meldingsplichtige werken of handelingen."},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-b2ed84fcd3c122ab99417df9","versionId":"1540858","versionStart":"2026-03-01","quote":"De EPB-aangifte wordt in elk geval ten laatste zes jaar na het verlenen van de stedenbouwkundige vergunning of omgevingsvergunning voor stedenbouwkundige handelingen of na het neerleggen van de melding ingediend."},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-b2ed84fcd3c122ab99417df9","versionId":"1540858","versionStart":"2026-03-01","quote":"In afwijking van het tweede lid dient in het geval bij de nieuwbouw van meerdere EPB-eenheden de stedenbouwkundige vergunning voor onbepaalde duur conform artikel 4.2.21 van de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009 of de omgevingsvergunning voor stedenbouwkundige handelingen conform artikel 80 van het decreet van 25 april 2014 betreffende de omgevingsvergunning uitdrukkelijk melding maakt van de verschillende fasen van het bouwproject, de termijn van zes jaar, vermeld in het tweede lid, voor elke EPB-eenheid van die vergunning te worden gerekend per fase waaronder zij valt en waaronder de werken aan die EPB-eenheid het eerst werden gestart."},{"id":"e6","sourceId":"flemish-energy-decree-2009","passageId":"p-b2ed84fcd3c122ab99417df9","versionId":"1540858","versionStart":"2026-03-01","quote":"Voor de EPB-aangifte met betrekking tot gebouwen waarvan de stedenbouwkundige vergunning in 2006 werd aangevraagd, dient de verslaggever uiterlijk twaalf maanden na de ingebruikname van het gebouw en uiterlijk zes jaar na het verlenen van de stedenbouwkundige vergunning namens de aangifteplichtige een EPB-aangifte in bij het VEKA."},{"id":"e7","sourceId":"flemish-energy-decree-2009","passageId":"p-b2ed84fcd3c122ab99417df9","versionId":"1540858","versionStart":"2026-03-01","quote":"§ 1/1. Voor andere gebouwen dan de gebouwen, vermeld in paragraaf 1, waarvoor EPB-eisen gelden als vermeld in artikel 11.1.1, § 1, dient de verslaggever namens de aangifteplichtige een EPB-aangifte in bij het VEKA binnen een termijn van zes jaar na het verlenen van de stedenbouwkundige vergunning of de omgevingsvergunning voor stedenbouwkundige handelingen of na het indienen van de melding."},{"id":"e8","sourceId":"flemish-energy-decree-2009","passageId":"p-b2ed84fcd3c122ab99417df9","versionId":"1540858","versionStart":"2026-03-01","quote":"Als de stedenbouwkundige vergunning voor onbepaalde duur, conform artikel 4.2.21 van de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009, of de omgevingsvergunning voor stedenbouwkundige handelingen, conform artikel 80 van het decreet van 25 april 2014 betreffende de omgevingsvergunning, uitdrukkelijk melding maakt van de verschillende fasen van het bouwproject, wordt de termijn van zes jaar, vermeld in het eerste lid, in afwijking van het eerste lid, voor elke EPB-eenheid van die vergunning gerekend per fase waaronder ze valt en waaronder de werken aan die EPB-eenheid het eerst zijn gestart."}],"actor":{"text":"EPB reporter acting on behalf of the declarant for a building subject to EPB requirements.","evidenceIds":["e1"]},"action":{"text":"Article 11.1.8(1) sets a twelve-month period for new construction from the first of occupation or completion of permit/notification-required works, with a six-year outer deadline after permit or notification. Occupation is at latest first domiciliation or registered-office establishment. Paragraph 1/1 sets six years for other covered buildings. Expressly phased permits have specific per-phase computation rules; the 2006 permit-application cohort has a specific rule.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8"]},"limitations":["P1-011 package rq-488c35400f00d975c1a4601850509aad. Archived Codex version identifiers preserved; verify authentic current text and commencement, including 1 September 2026 for article 11.2/2.1.","Check type of building, applicable version, actual trigger, phased permit and historic transitional rule. Do not equate every construction project with EPB scope.","Independent review required. No executable rule; empty collections do not imply absence."]}
```

## lk-81fca9fa-cd51-47f3-8701-f517d298266f

- inputSha256: `de5968eff275b1fc7d4f4c0171c65f1aa5c195115d8b28e1fa6521cbe0d9ca37`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-dfeb62cf8896024d4cdb35d9 (context), flemish-energy-decree-2009/p-e87bc297833f92af433a859a (cited), flemish-energy-decree-2009/p-b5f68aff93354ee2e9f6b619 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-81fca9fa-cd51-47f3-8701-f517d298266f","kind":"reference","title":"EPB declarant construction-element insulation deviation","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-e87bc297833f92af433a859a","versionId":"1490045","versionStart":"2023-12-17","quote":"1.1.1. Afwijking op het vlak van de thermische isolatie van de constructie-elementen"},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-e87bc297833f92af433a859a","versionId":"1490045","versionStart":"2023-12-17","quote":"Als de in de EPB-aangifte opgegeven warmtedoorgangscoëfficiënt van een constructie-element de maximaal toegestane waarde overschrijdt, rekening houdend met eventueel van toepassing zijnde uitzonderingsregels, bedraagt de overeenkomstige afwijking voor dat constructie-element, uitgedrukt in W/K:"},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-e87bc297833f92af433a859a","versionId":"1490045","versionStart":"2023-12-17","quote":"(Uaangifte – Ueis)Aaangifte"},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-e87bc297833f92af433a859a","versionId":"1490045","versionStart":"2023-12-17","quote":"Uaangifte de in de EPB-aangifte vermelde waarde van de warmtedoorgangscoëfficiënt van het betreffende constructie-element, in W/m2K;"},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-e87bc297833f92af433a859a","versionId":"1490045","versionStart":"2023-12-17","quote":"Ueis de maximaal toegestande waarde van de warmtedoorgangscoëfficiënt van het betreffende constructie-element, in W/m2K;"},{"id":"e6","sourceId":"flemish-energy-decree-2009","passageId":"p-e87bc297833f92af433a859a","versionId":"1490045","versionStart":"2023-12-17","quote":"Aaangifte de in de EPB-aangifte vermelde oppervlakte van het betreffende constructie-element, uitgedrukt in m2"},{"id":"e7","sourceId":"flemish-energy-decree-2009","passageId":"p-e87bc297833f92af433a859a","versionId":"1490045","versionStart":"2023-12-17","quote":"Als de in de EPB-aangifte opgegeven warmteweerstand van een constructie-element kleiner is dan de minimaal toegestane waarde, rekening houdend met eventueel van toepassing zijnde uitzonderingsregels, bedraagt de overeenkomstige afwijking voor dat constructie-element, uitgedrukt in W/K:"},{"id":"e8","sourceId":"flemish-energy-decree-2009","passageId":"p-e87bc297833f92af433a859a","versionId":"1490045","versionStart":"2023-12-17","quote":"(1/Raangifte – 1/Reis)Aaangifte"},{"id":"e9","sourceId":"flemish-energy-decree-2009","passageId":"p-e87bc297833f92af433a859a","versionId":"1490045","versionStart":"2023-12-17","quote":"Raangifte de in de EPB-aangifte vermelde waarde van de warmteweerstand van het betreffende constructie-element, in m2K/W;"},{"id":"e10","sourceId":"flemish-energy-decree-2009","passageId":"p-e87bc297833f92af433a859a","versionId":"1490045","versionStart":"2023-12-17","quote":"Reis de minimaal toegestane waarde van de warmteweerstand van het betreffende constructie-element, in m2K/W;"},{"id":"e11","sourceId":"flemish-energy-decree-2009","passageId":"p-e87bc297833f92af433a859a","versionId":"1490045","versionStart":"2023-12-17","quote":"Aaangifte de in de EPB-aangifte vermelde oppervlakte van het betreffende constructie-element, uitgedrukt in m2."},{"id":"e12","sourceId":"flemish-energy-decree-2009","passageId":"p-e87bc297833f92af433a859a","versionId":"1490045","versionStart":"2023-12-17","quote":"In afwijking van het eerste lid wordt voor een gebouw dat meerdere EPB-eenheden en gemeenschappelijke delen bevat, de boete van een constructie-element dat behoort tot een gemeenschappelijk deel gelijk verdeeld over de verschillende EPB-eenheden."}],"actor":{"text":"Authority calculating administrative fine for EPB declarant","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11","e12"]},"action":{"text":"Determine thermal-insulation deviation in W/K for a construction element using excess declared U-value over permitted value multiplied by declared area, or difference of reciprocal declared and required R-values multiplied by declared area when resistance below minimum.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11","e12"]},"conditions":[{"text":"Applicable EPB requirement and permitted exceptions; declared U exceeds allowed maximum or declared R below required minimum.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11","e12"]}],"exceptions":[{"text":"For buildings with multiple EPB units and common parts, fine for a common-part construction element is divided equally among EPB units.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11","e12"]}],"limitations":["Annex part 1 section 1.1.1; deviation is not the final monetary fine.","Archived wording only; verify authentic publication, operative dates, cross-references, calculation notation, units and implementing provisions. Evidence extraction preserves flattened text, not mathematical layout. Independent legal and technical review required; not an executable rule."]}
```

## lk-840eb185-de0e-4d51-97c3-16abdcfc45c6

- inputSha256: `512df94a1e291ea9fac9aa387074432e156b8be46eb82da0929edb02e8165333`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-87f743f094d7e2eb0fb40124 (context), flemish-energy-decree-2009/p-fbde52e7edbe1c05f3edf356 (cited), flemish-energy-decree-2009/p-fa9d60435a13878ec5545c46 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-840eb185-de0e-4d51-97c3-16abdcfc45c6","kind":"financial","title":"Closed distribution network tariff principles and approval","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-fbde52e7edbe1c05f3edf356","versionId":"1507380","versionStart":"2025-01-01","quote":"Iedere beheerder van een gesloten distributienet past voor de aansluiting, het gebruik en de ondersteunende diensten die van toepassing zijn op dat net, tarieven toe die in overeenstemming zijn met de volgende richtsnoeren:"},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-fbde52e7edbe1c05f3edf356","versionId":"1507380","versionStart":"2025-01-01","quote":"1° de tarieven zijn niet-discriminerend, gebaseerd op de kosten en een redelijke winstmarge;"},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-fbde52e7edbe1c05f3edf356","versionId":"1507380","versionStart":"2025-01-01","quote":"2° de tarieven zijn transparant voor de gebruiker van een gesloten distributienet;"},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-fbde52e7edbe1c05f3edf356","versionId":"1507380","versionStart":"2025-01-01","quote":"3° het tarief dat de beheerder van een gesloten distributienet op de gebruikers van dat net toepast, omvat de kosten voor aansluiting, gebruik en ondersteunende diensten, alsook in voorkomend geval, de kosten die verband houden met de extra lasten die het gesloten distributienet moet dragen om het transmissie- of distributienet of het plaatselijk vervoersnet voor elektriciteit waarop hij aangesloten is te gebruiken;"},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-fbde52e7edbe1c05f3edf356","versionId":"1507380","versionStart":"2025-01-01","quote":"4° de beheerder van het gesloten distributienet kiest de afschrijvingstermijnen en de winstmarges gekozen binnen de marges tussen de waarden die hij toepast in zijn belangrijkste bedrijfssector en de marges die in de distributienetten worden toegepast;"},{"id":"e6","sourceId":"flemish-energy-decree-2009","passageId":"p-fbde52e7edbe1c05f3edf356","versionId":"1507380","versionStart":"2025-01-01","quote":"5° de tarieven zijn, wat de aansluiting, de versterking ervan en de vernieuwing van de uitrusting van het net betreft, afhankelijk van de mate van socialisering of individualisering van de investeringen die eigen zijn aan de locatie, rekening houdend met het aantal gebruikers van het gesloten distributienet."},{"id":"e7","sourceId":"flemish-energy-decree-2009","passageId":"p-fbde52e7edbe1c05f3edf356","versionId":"1507380","versionStart":"2025-01-01","quote":"De Vlaamse Nutsregulator moet de tarieven of de methodes om de tarieven voor de toegang tot het gesloten distributienet te berekenen, goedkeuren vóór ze in werking kunnen treden, behoudens indien een ontheffing werd toegekend overeenkomstig artikel 4.6.1, § 4, 2°, in welk geval de geldende tarieven of de methoden om de tarieven voor de toegang tot het gesloten distributienet te berekenen, overeenkomstig de richtsnoeren, vermeld in het eerste lid, worden herzien en goedgekeurd op verzoek van een achterliggende afnemer van het gesloten distributienet."}],"actor":{"text":"Closed distribution network operator and Flemish Utilities Regulator","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"]},"action":{"text":"Apply nondiscriminatory, cost-based and transparent tariffs including specified network costs; choose depreciation periods and margins within stated ranges; obtain regulator approval of tariffs or methods before entry into force.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"]},"conditions":[{"text":"Connection, usage or supporting services on closed distribution network.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"]}],"exceptions":[{"text":"If exemption under article 4.6.1 §4 point 2 is granted, regulator reviews and approves existing tariffs or methods on request of downstream customer under stated guidelines.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"]}],"timing":[{"text":"Prior approval before entry into force unless specified exemption.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"]}],"limitations":["Article 4.6.10. Verify exemption and applicable approved tariff method; no specific price inferred.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-energy-decree-2009 p-2fe9eb14015243bfad0b59f3 (context by lk-789e0dd9-9b48-4409-8c6b-958874cefd6c)

```text
In afwijking van artikel 4.1.15 en artikel 4.1.16, kan elke aardgasdistributienetbeheerder bij nieuwe grote verkavelingen, grote groepswoningbouwprojecten of grote appartementsgebouwen, waarvan de omgevingsvergunning voor het verkavelen van gronden of voor stedenbouwkundige handelingen vanaf 1 januari 2021 is aangevraagd, alleen nog voorzien in een aansluiting op het aardgasdistributienet in geval van collectieve verwarming via warmte-krachtkoppeling of in combinatie met een hernieuwbare-energiesysteem als hoofdverwarming.
Het eerste lid is eveneens van toepassing op grote verkavelingen, grote groepswoningbouwprojecten of grote appartementsgebouwen, waarbij het definitief vastgestelde projectbesluit overeenkomstig artikel 39 van het decreet van 25 april 2014 betreffende complexe projecten geldt als omgevingsvergunning.
De Vlaamse Regering bepaalt de nadere regels over de grootte van de verkavelingen, de groepswoningbouwprojecten en de appartementsgebouwen die onder de verplichting, vermeld in het eerste en tweede lid, vallen, en over de hernieuwbare-energiesystemen die hiervoor in aanmerking komen.
```

### flemish-energy-decree-2009 p-3a48d10a537099036346479e (cited by lk-789e0dd9-9b48-4409-8c6b-958874cefd6c)

```text
In afwijking van artikel 4.1.15, 4.1.16 en 4.1.16/1 voorzien aardgasdistributienetbeheerders voor residentiële gebouwen en niet-residentiële gebouwen waarvoor vanaf 1 januari 2025 een omgevingsvergunning voor stedenbouwkundige handelingen aangaande nieuwbouw worden aangevraagd niet meer in een aansluiting op het aardgasdistributienet.
```

### flemish-energy-decree-2009 p-4604fcb2b9680c3277e80445 (context by lk-789e0dd9-9b48-4409-8c6b-958874cefd6c)

```text
Teneinde de veilige en betrouwbare werking van het net te garanderen, dienen installateurs van hernieuwbare energiesystemen en installateurs van elektriciteitsopslagfaciliteiten maandelijks aan elke netbeheerder in wiens gebied ze gedurende de voorgaande maand werken hebben uitgevoerd een lijst met hernieuwbare energie-installaties voor elektriciteitsproductie en elektriciteitsopslagfaciliteiten die door hen werden geïnstalleerd over te maken. De Vlaamse Regering kan nadere regels vaststellen met betrekking tot de vorm en de inhoud van deze meldingen.
```

### flemish-energy-decree-2009 p-9276d9edee8b9a338815cd19 (context by lk-798e173e-0188-424b-92cf-4baad670c0d3)

```text
Met toepassing van artikel 23, lid 1, e) en h), van de verordening (EU) 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van Richtlijn 95/46/EG (algemene verordening gegevensbescherming) kunnen de personeelsleden die bevoegd zijn om toezicht uit te oefenen, vermeld in artikel 13.1.1, § 1 en de toezichthouders, vermeld in artikel 13.1.2, § 2, eerste lid, artikel 13.1.3, eerste lid, artikel 13.1.4, § 1, eerste lid, artikel 13.1.5, § 1, eerste lid, artikel 13.1.6, eerste lid en artikel 13.1.7, eerste lid, beslissen de verplichtingen en de rechten, vermeld in artikel 12 tot en met 22 van de voormelde verordening, niet toe te passen bij de verwerkingen van persoonsgegevens in het kader van een onderzoek dat betrekking heeft op een welbepaalde natuurlijke persoon, als voldaan is aan de voorwaarden, vermeld in het tweede tot en met het tiende lid.
De afwijkingsmogelijkheid, vermeld in het eerste lid, geldt alleen gedurende de periode waarin de betrokkene het voorwerp uitmaakt van een controle, een onderzoek of de voorbereidende werkzaamheden die daarmee verband houden, in het kader van de decretale en reglementaire opdrachten van de personeelsleden die bevoegd zijn om toezicht uit te oefenen, vermeld in artikel 13.1.1, § 1 en de toezichthouders, vermeld in artikel 13.1.2, § 2, eerste lid, artikel 13.1.3, eerste lid, artikel 13.1.4, § 1, eerste lid, artikel 13.1.5, § 1, eerste lid, artikel 13.1.6, eerste lid en artikel 13.1.7, eerst lid, op voorwaarde dat het voor het goede verloop van het onderzoek noodzakelijk is of kan zijn dat de verplichtingen en de rechten, vermeld in artikel 12 tot en met 22 van de voormelde verordening, niet worden toegepast.
De duur van de voorbereidende werkzaamheden mag in voorkomend geval niet meer bedragen dan een jaar vanaf de ontvangst van een verzoek tot uitoefening van een van de rechten, vermeld in artikel 12 tot en met 22 van de voormelde verordening.
De persoonsgegevens, vermeld in het eerste lid, worden niet langer bewaard dan nodig is voor de doeleinden waarvoor ze worden verwerkt.
De afwijkingsmogelijkheid, vermeld in het eerste lid, heeft geen betrekking op de gegevens die losstaan van het voorwerp van het onderzoek dat of van de controle die de weigering of beperking van de rechten, vermeld in het eerste lid, rechtvaardigt.
Als de betrokkene in het geval, vermeld in het eerste lid, tijdens de periode, vermeld in het tweede lid, een verzoek indient op basis van artikel 12 tot en met 22 van de voormelde verordening, bevestigt de bevoegde functionaris voor gegevensbescherming de ontvangst daarvan.
De bevoegde functionaris voor gegevensbescherming brengt de betrokkene schriftelijk, zo snel mogelijk en in elk geval binnen een maand vanaf de dag die volgt op de dag waarop hij het verzoek heeft ontvangen, op de hoogte van elke weigering of beperking van de rechten, vermeld in het eerste lid. De verdere informatie over de nadere redenen voor die weigering of die beperking hoeft niet te worden verstrekt als dat de decretale en reglementaire opdrachten van de personeelsleden die bevoegd zijn om toezicht uit te oefenen, vermeld in artikel 13.1.1, § 1 en de toezichthouders, vermeld in artikel 13.1.2, § 2, eerste lid, artikel 13.1.3, eerste lid, artikel 13.1.4, § 1, eerste lid, artikel 13.1.5, § 1, eerste lid, artikel 13.1.6, eerste lid en artikel 13.1.7, eerste lid, zou ondermijnen, met behoud van de toepassing van het achtste lid. Als het nodig is, kan de voormelde termijn met twee maanden worden verlengd, rekening houdend met het aantal aanvragen en de complexiteit ervan. De verwerkingsverantwoordelijke brengt de betrokkene binnen een maand vanaf de dag die volgt op de dag waarop hij het verzoek heeft ontvangen, op de hoogte van die verlenging en van de redenen voor het uitstel.
De bevoegde functionaris voor gegevensbescherming informeert de betrokkene ook over de mogelijkheid om een verzoek in te dienen bij de Vlaamse toezichtcommissie voor de verwerking van persoonsgegevens conform artikel 10/5 van het decreet van 18 juli 2008 betreffende het elektronische bestuurlijke gegevensverkeer en om een beroep in rechte in te stellen.
De bevoegde functionaris voor gegevensbescherming noteert de feitelijke of juridische gronden waarop de beslissing is gebaseerd. Die informatie houdt hij ter beschikking van de voormelde Vlaamse toezichtcommissie.
Nadat het onderzoek afgesloten is, worden de rechten, vermeld in artikel 13 tot en met 22 van de voormelde verordening, in voorkomend geval, conform artikel 12 van de voormelde verordening opnieuw toegepast.
Als een dossier dat persoonsgegevens als vermeld in het eerste lid, bevat, naar het Openbaar Ministerie is gestuurd en kan leiden tot activiteiten onder leiding van het Openbaar Ministerie of een onderzoeksrechter, en er onduidelijkheid is over het geheim van het onderzoek onder leiding van het Openbaar Ministerie of een onderzoeksrechter, mag de bevoegde functionaris voor gegevensbescherming op verzoek van de betrokkene overeenkomstig artikel 12 tot en met 22 van de voormelde verordening pas antwoorden nadat het Openbaar Ministerie of, in voorkomend geval, de onderzoeksrechter heeft bevestigd dat een antwoord het onderzoek niet in het gedrang brengt of kan brengen.
```

### flemish-energy-decree-2009 p-7d1964f3f18952dc3ff0159f (cited by lk-798e173e-0188-424b-92cf-4baad670c0d3)

```text
Voor projecten die op 20 maart 2020 over een geldige startdatum beschikken en waarvan die startdatum in 2020 of 2021 vervalt, wordt de geldigheidsduur van de startdatum die van toepassing is op het project, geschorst voor de periode van 20 maart 2020 tot en met 17 juli 2020. De Vlaamse Regering kan de periode van die schorsing driemaal met een maand verlengen.
In afwijking van het eerste lid kan de Vlaamse Regering, op aanvraag van de projectontwikkelaar, voor projecten die op 20 maart 2020 over een geldige startdatum beschikken en waarvan die startdatum vanaf 1 januari 2022 vervalt, de geldigheidsduur van de startdatum die op het project van toepassing is, schorsen voor de periode van 20 maart 2020 tot en met 17 juli 2020, op voorwaarde dat de projectontwikkelaar kan aantonen dat het project niet binnen die geldigheidsduur kan worden verwezenlijkt wegens een overmachtsituatie die te wijten is aan COVID-19.
Als de Vlaamse Regering beslist om de schorsing van de geldigheidsduur van de startdatum, overeenkomstig het eerste lid, tweede zin, te verlengen, dan wordt de schorsing, toegekend overeenkomstig het tweede lid, met dezelfde termijn verlengd.
```

### flemish-energy-decree-2009 p-b0d8a27097b5c488699aacb5 (context by lk-798e173e-0188-424b-92cf-4baad670c0d3)

```text
§ 1. Als de verwarming, de koeling of de warmwatervoorziening van een gebouw geleverd wordt door een warmte- of koudenet of door een centrale bron die verschillende gebouwen bedient, wordt een warmtemeter of een warmwatermeter geïnstalleerd bij de warmtewisselaar of het leveringspunt. De Vlaamse Regering kan de voorwaarden en de nadere regels bepalen voor de verwarming, de koeling of de warmwatervoorziening van een gebouw door een warmte- of koudenet of door een centrale bron die verschillende gebouwen bedient.
```

### flemish-energy-decree-2009 p-d916cead1eab083d5dce658a (context by lk-7a1206bc-1a44-46fc-9daa-a178c423c52a)

```text
§ 1. De Vlaamse Regering kan leningen verstrekken ter ondersteuning van investeringen in het kader van de bevordering van het rationeel energieverbruik of de woningkwaliteit, door:
1° via energiehuizen leningen aan niet-commerciële instellingen te verstrekken voor de financiering van investeringen in gebouwen;
2° het rechtstreeks verstrekken van deze leningen aan niet-commerciële instellingen.
De Vlaamse Regering kan de modaliteiten voor de leningen bepalen evenals de procedure voor aanvraag en toekenning.
De Vlaamse Regering kan voorwaarden koppelen aan het verkrijgen van een lening, zoals de opmaak van een energieprestatiecertificaat, het behalen van een minimaal energieprestatieniveau of het voldoen aan de elementaire veiligheids-, gezondheids- en woonkwaliteitsvereisten, vastgesteld met toepassing van artikel 3.1 van de Vlaamse Codex Wonen van 2021.
De Vlaamse Regering kan bij het verstrekken van de leningen, vermeld in het eerste lid, gebruikmaken van de diensten van het PMV/z-Leningen.
```

### flemish-energy-decree-2009 p-2e55f9ff5c354597b7e657cc (cited by lk-7a1206bc-1a44-46fc-9daa-a178c423c52a)

```text
§ 2. De Vlaamse Regering bepaalt de minimale voorwaarden waaraan de energiehuizen, vermeld in § 1, eerste lid, 1°, dienen te voldoen. Tussen het Vlaamse Gewest en elke energiehuis wordt een samenwerkingsovereenkomst gesloten. De Vlaamse Regering kan een tegemoetkoming geven in de personeels- en werkingskosten van de energiehuizen.
```

### flemish-energy-decree-2009 p-1cdbd8cded5838463b086d65 (context by lk-7a1206bc-1a44-46fc-9daa-a178c423c52a)

```text
§ 3. ...
```

### flemish-energy-decree-2009 p-1d65ecf8b3f572f488af298b (context by lk-7b53487b-bb67-4a2b-9a8b-4c82a3af4ef2)

```text
De werkmaatschappij past tegen uiterlijk 1 april 2019 de statuten en de samenstelling van haar raad van bestuur aan de voorwaarden, vermeld in artikel 4.1.5/1, aan. Als de werkmaatschappij de statuten of de samenstelling van de raad van bestuur niet aanpast, dan kan de Vlaamse Nutsregulator de toestemming, vermeld in artikel 4.1.5, eerste lid, intrekken.
```

### flemish-energy-decree-2009 p-19a95751910eb38ac8ff654e (cited by lk-7b53487b-bb67-4a2b-9a8b-4c82a3af4ef2)

```text
§1. In afwijking van artikel 4.1.1, eerste lid, hebben de distributienetbeheerders tot 1 september 2023 de tijd om te voldoen aan de voorwaarden, vermeld in artikel 4.1.1, eerste lid. De distributienetbeheerders bezorgen de Vlaamse Nutsregulator uiterlijk op 1 september 2023 het bewijs dat ze voldoen aan de voorwaarden, vermeld in artikel 4.1.1, eerste lid.
In afwijking van het eerste lid heeft een distributienetbeheerder tot 1 januari 2025 de tijd om te voldoen aan de voorwaarden, vermeld in artikel 4.1.1, eerste lid, op voorwaarde dat hij voor 1 september 2023 aan de Vlaamse Nutsregulator het bewijs bezorgt dat het bevoegde orgaan de onomkeerbare beslissing heeft genomen om alle nodige rechtshandelingen te stellen die resulteren in de naleving van die voor- waarden.
De Vlaamse Nutsregulator doet conform de procedure die de Vlaamse Regering volgens artikel 4.1.4 heeft vastgesteld, waar dat nodig is, een nieuwe aanwijzing als distributienetbeheerder of wijzigt de bestaande aanwijzing als distributienetbeheerder.
```

### flemish-energy-decree-2009 p-5a52e8c4d6ad2b4ab8bb5a16 (context by lk-7b53487b-bb67-4a2b-9a8b-4c82a3af4ef2)

```text
§2. In afwijking van artikel 4.1.1, eerste lid, hebben de distributienetbeheerders tot wier werkingsgebied gemeenten behoren die worden samengevoegd tot een nieuwe gemeente als bedoeld in deel 2, titel 8, van het decreet van 22 december 2017 over het lokaal bestuur maar die voorafgaand aan de samenvoeging tot verschillende distributienetbeheerders behoorden tot 1 januari van het tweede jaar volgende op de inwerkingtreding van die samenvoeging de tijd om opnieuw te voldoen aan de voorwaarden, vermeld in artikel 4.1.1, eerste lid, waarbij onderling gebieden kunnen worden uitgewisseld.
De Vlaamse Nutsregulator doet conform de procedure die de Vlaamse Regering volgens artikel 4.1.4 heeft vastgesteld, waar dat nodig is, een nieuwe aanwijzing als distributienetbeheerder of wijzigt de bestaande aanwijzing als distributienetbeheerder.
```

### flemish-energy-decree-2009 p-2bf3138f1ca153a8649ff492 (context by lk-7ce605bc-2747-4e2f-a5e0-8c8a32715621)

```text
In artikel 7 van hetzelfde decreet worden de volgende wijzigingen aangebracht :
1° § 2 wordt vervangen door wat volgt :
« § 2. Voor wat de ononderbroken toevoer van elektriciteit en aardgas betreft, vermeld in artikel 6.1.1 van het Energiedecreet, geeft de lokale adviescommissie binnen dertig kalenderdagen na ontvangst van het verzoek en na een contradictoir onderzoek dat een antwoord geeft op de vraag of de huishoudelijke afnemer niet in een situatie verkeert waardoor afsluiting onverantwoord zou zijn, een advies over onderstaande gevallen :
a) het verzoek van de netbeheerder om de huishoudelijke afnemer af te sluiten, in de gevallen die vermeld zijn in artikel 6.1.2, § 1, eerste lid, 5°, 6°, 7° en 8°, van het Energiedecreet;
b) het verzoek tot heraansluiting van de huishoudelijke afnemer, na beëindiging van de gevallen, vermeld in artikel 6.1.2, § 1, eerste lid, van het Energiedecreet.
Bij ontstentenis van een advies binnen de voormelde termijn wordt het advies over het verzoek van de netbeheerder, vermeld in het eerste lid, a), geacht negatief te zijn.
Bij ontstentenis van een advies binnen de voormelde termijn wordt het advies over het verzoek tot heraansluiting van de huishoudelijke afnemer, vermeld in het eerste lid, b ), geacht positief te zijn. »;
2° in § 4 worden de woorden « of een huishoudelijke aardgasafnemer » geschrapt.
```

### flemish-energy-decree-2009 p-7de04c88b2205361fa99bde7 (cited by lk-7ce605bc-2747-4e2f-a5e0-8c8a32715621)

```text
De volgende regelingen worden opgeheven :
1° de wet van 10 maart 1925 op de electriciteitsvoorziening, voor wat de Vlaamse energiebevoegdheden betreft;
2° het decreet van 17 juli 2000 houdende organisatie van de elektriciteitsmarkt;
3° het decreet van 6 juli 2001 houdende de organisatie van de gasmarkt;
4° het decreet van 2 april 2004 tot vermindering van de uitstoot van broeikasgassen in het Vlaamse Gewest door het bevorderen van het rationeel energiegebruik, het gebruik van hernieuwbare energiebronnen en de toepassing van de flexibiliteitsmechanismen uit het Protocol van Kyoto;
5° het decreet van 30 april 2004 tot oprichting van het publiekrechtelijk vormgegeven extern verzelfstandigd agentschap Vlaamse Reguleringsinstantie voor de Elektriciteits- en Gasmarkt;
6° het decreet van 22 december 2006 houdende eisen en handhavingsmaatregelen op het vlak van de energieprestaties en het binnenklimaat voor gebouwen en tot uitvoering van een energieprestatiecertificaat en tot wijziging van artikel 22 van het REG-decreet.
```

### flemish-energy-decree-2009 p-410487424e33e7e6a818f84c (context by lk-7ce605bc-2747-4e2f-a5e0-8c8a32715621)

```text
Voor distributienetbeheerders die minder dan honderd huishoudelijke afnemers hebben, kan de Vlaamse Regering voorzien in uitzonderingen, voor zover daarvoor een technische of financiële noodzaak bestaat.
```

### flemish-energy-decree-2009 p-158fb67c86e039bc42fb7c00 (context by lk-7d8b7182-9227-4b85-99bb-2b128d4d74f6)

```text
§ 2. Voor de aflevering van energieprestatiecertificaten bij bouw wordt de verslaggever aangewezen als energiedeskundige.
```

### flemish-energy-decree-2009 p-8bc2c9b2c1a2e315278cdd43 (cited by lk-7d8b7182-9227-4b85-99bb-2b128d4d74f6)

```text
De Vlaamse Regering kan vrijstellingen of afwijkingen toestaan op de door haar vastgestelde EPB-eisen :
1° voor beschermde monumenten of gebouwen die deel uitmaken van een beschermd landschap, stads- of dorpsgezicht of gebouwen die opgenomen zijn in de inventaris van het bouwkundige erfgoed voor zover de toepassing van bepaalde EPB-eisen hun karakter of aanzicht op onaanvaardbare wijze zou veranderen;
2° voor gebouwen die worden gebruikt voor erediensten en religieuze activiteiten;
3° als voor het verkrijgen van de omgevingsvergunning of de melding de tussenkomst van een architect niet vereist is;
4° als het behalen van de EPB-eisen bij bestaande gebouwen en bij nieuwe gebouwen technisch, functioneel of economisch niet haalbaar is;
5° voor industriële gebouwen of werkplaatsen;
6° voor tijdelijke constructies;
7° voor alleenstaande gebouwen met een totale bruikbare vloeroppervlakte van minder dan 50 m2;
8° voor niet voor bewoning bestemde gebouwen van landbouwbedrijven met een lage energiebehoefte en niet voor bewoning bestemde gebouwen van landbouwbedrijven die in gebruik zijn bij een sector die onder een energiebeleidsovereenkomst inzake energieprestatie valt;
9° voor de niet voor bewoning bestemde gedeelten met een maximale bruikbare vloeroppervlakte van 50 m2 met een andere functie dan industrie of landbouw, gelegen in industriële gebouwen, niet voor bewoning bestemde gebouwen van landbouwbedrijven met een lage energiebehoefte en niet voor bewoning bestemde gebouwen van landbouwbedrijven die in gebruik zijn bij een sector die onder een energiebeleidsovereenkomst inzake energieprestatie valt.
Als de Vlaamse Regering wat punt 3° betreft een vrijstelling toestaat, als vermeld in het eerste lid, 3°, dan gelden de EPB-eisen, vermeld in artikel 11.1.1, § 2.
```

### flemish-energy-decree-2009 p-f515228711689769dde7cf2a (context by lk-7d8b7182-9227-4b85-99bb-2b128d4d74f6)

```text
Met behoud van de toepassing van artikel 4.1.22/4 en 4.1.22/5 is de syndicus, vermeld in artikel 3.89 van het Burgerlijk Wetboek, gemachtigd om in het kader van de door of krachtens het Burgerlijk Wetboek vastgestelde taken met betrekking tot het administratieve, technische en financiële beheer van het gebouw waarvoor hij door de vereniging van mede-eigenaars als syndicus is aangesteld, voor dat hele gebouw bij de netbeheerder of zijn werkmaatschappij alle EAN-codes op te vragen, te verwerken en te gebruiken voor de uitvoering van die beheerstaken.
De betrokkenen zijn de syndicus, en de eigenaars en gebruikers van de gebouweenheden in het gebouw.
Voor de verwerking van persoonsgegevens in het kader van de doeleinden, vermeld in het eerste lid, is de syndicus de verwerkingsverantwoordelijke, vermeld in artikel 4, 7), van de algemene verordening gegevensbescherming.
De syndicus bewaart die gegevens uiterlijk tot de einddatum van zijn mandaat.
```

### flemish-energy-decree-2009 p-27a644f55a03dc047ab48af8 (context by lk-7eaa04e3-ff32-4232-9946-605172e05bd7)

```text
3° Ainst,vent,net,vaststelling: de bij controle vastgestelde waarde van de netto vloeroppervlakte die bediend wordt door de ventilatie-installatie, uitgedrukt in m2. Dit is de som van de vloeroppervlaktes in m2 van alle ruimtes waarin minstens één mechanische toevoerof afvoeropening aangesloten is op de betreffende ventilatie-installatie;
2° Als bij controle de vastgestelde waarde van de systeemfactor voor centrale ventilatiesystemen kleiner blijkt dan in de EPB-aangifte is vermeld, wordt de overeenkomstige afwijking op het vlak van de systeemfactor, uitgedrukt in m2, als volgt bepaald:
(f sys,vent,aangifte - fsys,vent,vaststelling) . Asys,vent,net,vaststelling)
waarbij:
1° f sys,vent,aangifte: de waarde van de systeemfactor van het centrale ventilatiesysteem die in de EPB-aangifte vermeld is, (-);
2° fsys,vent,vaststelling: de waarde van de systeemfactor van het centrale ventilatiesysteem die bij controle vastgesteld is, (-);
3° Asys,vent,net,vaststelling: de waarde van de netto vloeroppervlakte die bij controle vastgesteld is en die bediend wordt door de ventilatie-installatie, uitgedrukt in m2. Dit is de som van de vloeroppervlaktes in m2 van alle ruimtes waarin minstens één mechanische toevoerof afvoeropening aangesloten is op de ventilatie-installatie in kwestie.
2.7.8. Verlichting
Als bij controle voor een ruimte de vastgestelde waarde van het equivalente specifiek geïnstalleerd vermogen voor verlichting groter blijkt dan in de EPB-aangifte is vermeld, wordt de overeenkomstige afwijking op het vlak van het equivalente specifiek geïnstalleerd vermogen voor die ruimte, uitgedrukt in W, op de volgende wijze bepaald:
wequiv,rm r,vaststelling - wequiv,rm r,aangifte) . Alight,net,vaststelling
waarbij:
1° wequiv,rm r,vaststelling: de waarde van het equivalente specifiek geïnstalleerd vermogen in de ruimte in kwestie die bij controle vastgesteld is, uitgedrukt in W;
2° wequiv,rm r,aangifte: de waarde van het equivalente specifiek geïnstalleerd vermogen in de ruimte in kwestie die in de EPB-aangifte vermeld is, uitgedrukt in W;
3° Alight,net,vaststelling: de waarde van de netto vloeroppervlakte die bij controle vastgesteld is, uitgedrukt in m2, van de ruimte waarin de waarde van het equivalente specifiek geïnstalleerd vermogen die in de EPB-aangifte vermeld is, afwijkt ten opzichte van de waarde van het equivalente specifiek geïnstalleerd vermogen die bij controle vastgesteld is.
2.7.9. Energieverbruiksmeters
Als bij controle blijkt dat niet voldaan is aan de eis betreffende de verplichte energieverbruiksmeters (er is geen meter geplaatst of de meter voldoet niet aan de minimaal vereiste karakteristieken) in tegenstelling tot wat in de EPB-aangifte is vermeld, is de overeenkomstige afwijking gelijk aan Ainst,heat,net,vaststelling, zoals bepaald in 2.7.1, in geval van warmteproductie en gelijk aan Ainst,cool,net,vaststelling, zoals bepaald in 2.7.6, in geval van koeling.
2.7.10. Systemen van externe warmtelevering en alle andere opwekkers
Als bij controle de vastgestelde waarde van de systeemfactor voor een systeem van externe warmtelevering en andere opwekkers kleiner blijkt dan in de EPB-aangifte is vermeld, wordt de overeenkomstige afwijking op het vlak van de systeemfactor, uitgedrukt in m2, op de volgende wijze bepaald:
(fsys,aangifte - fsys,vaststelling . Asys,net,vaststelling)
waarbij:
```

### flemish-energy-decree-2009 p-53ef370658e8681c41bc845a (cited by lk-7eaa04e3-ff32-4232-9946-605172e05bd7)

```text
1° fsys,aangifte: de waarde van de systeemfactor die in de EPB-aangifte vermeld is, (-);
2° fsys,vaststelling: de waarde van de systeemfactor die bij controle vastgesteld is, (-);
3° Asys,net,vaststelling: de waarde van de netto vloeroppervlakte die bij controle vastgesteld is en die bediend wordt door de verwarmingsinstallatie, uitgedrukt in m2. Dit is de som van de vloeroppervlaktes in m2 van alle ruimtes waarin minstens één mechanische toevoerof afvoeropening aangesloten is op de verwarmingsinstallatie in kwestie.
2.7.11. Opwekkers voor centrale verwarming
Als bij controle de vastgestelde waarde van het installatierendement kleiner blijkt dan in de EPB-aangifte is vermeld, wordt de overeenkomstige afwijking op het vlak van het installatierendement, uitgedrukt in m2, op de volgende wijze bepaald:
(ηinst,aangifte – ηinst,vaststelling). Af,gross waarbij:
1° ηinst,aangifte: de waarde van het installatierendement die in de EPB-aangifte vermeld is, (-);
2° ηinst,vaststelling: de waarde van het installatierendement die bij controle vastgesteld is, (-);
3° Af,gross: de in de EPB-aangifte vermelde brutovloeroppervlakte, in m2.
2.8. Afwijkingen bij het bepalen van de oppervlakten van de ruimtes waarin de eisen voor technische installaties gelden
Als bij controle de vastgestelde waarde van de bruto vloeroppervlakte van de ruimten waarin de eisen voor technische installaties voor directe elektrische verwarming en elektrische doorstroomtoestellen en boilers gelden, meer dan 5% kleiner blijkt dan in de EPB-aangifte is vermeld, wordt de overeenkomstige afwijking, uitgedrukt in m2, op de volgende wijze bepaald:
Af,gross,aangifte - Af,gross,vaststelling
waarbij:
1° Af,gross,aangifte: de bruto-vloeroppervlakte die in de EPB-aangifte vermeld is, uitgedrukt in m2;
2° Af,gross,vaststelling: de waarde van de bruto vloeroppervlakte die bij controle vastgesteld is, uitgedrukt in m2.
Als bij controle de vastgestelde waarde van de netto vloeroppervlakte van de ruimten waarin een eis voor technische installaties geldt, meer dan 5% groter blijkt dan in de EPB-aangifte is vermeld, wordt de overeenkomstige afwijking, uitgedrukt in m2, op de volgende wijze bepaald:
1° in geval van ketels op gasvormige en vloeibare brandstof, elektrische warmtepompen (bodem/water, water/water, lucht/water, lucht/lucht), systemen van externe warmtelevering en alle andere opwekkers voor ruimteverwarming en energieverbruiksmeters van warmteproductie-installaties:
Asys,heat,net,vaststelling - Asys,heat,net,aangifte
waarbij:
a) Asys,heat,net,vaststelling: de waarde van de netto vloeroppervlakte die bij controle vastgesteld is en die bediend wordt door de verwarmingsinstallatie, vermeld in punt 2.7.1;
```

### flemish-energy-decree-2009 p-791d3810c9b2ef9d3faff237 (cited by lk-7eaa04e3-ff32-4232-9946-605172e05bd7)

```text
b) Asys,heat,net,aangifte: de waarde van de netto vloeroppervlakte die in de EPB-aangifte vermeld is en die bediend wordt door de verwarmingsinstallatie, vermeld in punt 2.7.1;
2° in geval van ijswaterinstallaties en energieverbruiksmeters van koelinstallaties:
Asys,cool,net,vaststelling - Asyss,cool,net,aangifte
waarbij:
a) Asys,cool,net,vaststelling: de waarde van de netto vloeroppervlakte die bij controle vastgesteld is en die bediend wordt door de koelinstallatie, vermeld in punt 2.7.6;
b) Asyss,cool,net,aangifte: de waarde van de netto vloeroppervlakte die in de EPB-aangifte vermeld is en die bediend wordt door de koelinstallatie, vermeld in punt 2.7.6;
3° in geval van energieprestatie van ventilatiesystemen:
Asys,vent,net,vaststelling - Asys,vent,net,aangifte
waarbij:
a) Asys,vent,net,vaststelling: de waarde van de netto vloeroppervlakte die bij controle vastgesteld is en die bediend wordt door de ventilatie-installatie, vermeld in punt 2.7.7;
b) Asys,vent,net,aangifte: de waarde van de netto vloeroppervlakte die in de EPB-aangifte vermeld is en die bediend wordt door de ventilatie-installatie, vermeld in punt 2.7.7;
4° in geval van verlichting:
Alight,net,vaststelling - Alight,net,aangifte
waarbij:
a) Alight,net,vaststelling: de waarde van de netto vloeroppervlakte die bij controle vastgesteld is, uitgedrukt in m2, van de ruimte waarin het maximaal equivalente specifiek geïnstalleerd vermogen overschreden wordt;
b) Alight,net,aangifte: de waarde van de netto vloeroppervlakte die in de EPB-aangifte vermeld is, uitgedrukt in m2, van de ruimte waarin het maximaal equivalente specifiek geïnstalleerd vermogen overschreden wordt.
:
2.9. Afwijkingen bij de bepaling van de lengte van circulatieleidingen en combilussen
Als bij controle de vastgestelde waarde van de lengte van een circulatieleiding of combilus meer dan 5% groter blijkt dan in de EPB-aangifte is vermeld, wordt de overeenkomstige afwijking, uitgedrukt in meter, op de volgende wijze bepaald:
waarbij:
```

### flemish-energy-decree-2009 p-967fd5c5400304fc6fc6e85a (context by lk-7eaa04e3-ff32-4232-9946-605172e05bd7)

```text
lcirc,vaststelling - lcirc,aangifte
1° lcirc,vaststelling: de lengte die bij controle vastgesteld is, uitgedrukt in meter, van de circulatieleiding of combilus;
2° lcirc,aangifte: de waarde van de lengte die in de EPB-aangifte vermeld is, uitgedrukt in meter, van de circulatieleiding of combilus.
:
2.10. Afwijking bij de rapportering van de geldende eisen voor technische installaties
Als bij controle blijkt dat een eis voor technische installaties van toepassing is in tegenstelling tot wat in de EPB-aangifte is vermeld, is de overeenkomstige afwijking, uitgedrukt in m2, per geldende eis die niet gerapporteerd is, gelijk aan:
1° in geval van ketels op gasvormige en vloeibare brandstof, elektrische warmtepompen (bodem/water, water/water, lucht/water, lucht/lucht), systemen van externe warmtelevering en alle andere opwekkers voor ruimteverwarming en energieverbruiksmeters van warmteproductie-installaties: Asys,heat,net,vaststelling: de waarde van de netto vloeroppervlakte die bij controle vastgesteld is en die bediend wordt door de verwarmingsinstallatie, vermeld in punt 2.7.1;
2° in geval van ijswaterinstallaties en energieverbruiksmeters van koelinstallaties: Asys,cool,net,vaststelling: de waarde van de netto vloeroppervlakte die bij controle vastgesteld is en die bediend wordt door de koelinstallatie, vermeld in punt 2.7.6;
3° in geval van energieprestatie van ventilatiesystemen: Asys,vent,net,vaststelling de waarde van de netto vloeroppervlakte die bij controle vastgesteld is en die bediend wordt door de ventilatie-installatie, vermeld in punt 2.7.7;
4° in geval van verlichting: Alight,net,vaststelling: de waarde van de netto vloeroppervlakte die bij controle vastgesteld is, uitgedrukt in m2, van de ruimtes waarvoor de eis voor technische installaties voor verlichting van toepassing is;
5° in geval van directe elektrische verwarming en elektrische doorstroomtoestellen en boilers: Af,gross,vaststelling: de waarde van de bruto vloeroppervlakte die bij controle vastgesteld is, uitgedrukt in m2.
:
2.11. Afwijking bij de rapportering van circulatieleidingen en combilussen
Als bij controle blijkt dat een circulatieleiding of combilus geplaatst is in tegenstelling tot wat in de EPB-aangifte is vermeld, is de overeenkomstige afwijking gelijk aan de lengte in meter van de circulatieleiding of combilus die bij controle vastgesteld is.
2.12. Afwijking door niet correct te rapporteren op het vlak van het S-peil
Als bij controle de vastgestelde waarde van het S-peil voor een of meer bestemmingen groter blijkt dan in de EPB-aangifte is vermeld, wordt voor elke overschrijding de afwijking op het vlak van het S-peil, uitgedrukt in kWh, als volgt bepaald:
(Svaststelling - Saangifte)Abol, vaststelling
waarin:
Svaststelling de bij controle vastgestelde waarde van het S-peil, in kWh/m²;
Saangifte de in de EPB-aangifte vermelde waarde van het S-peil, in kWh/m²;
```

### flemish-energy-decree-2009 p-9fb54e94cb792bff29921f22 (context by lk-801c2377-6d63-4efb-9f8c-f2e54f28f2f7)

```text
§4. In het kader van de uitvoering van hun taak, vermeld in artikel 9.1.1, 2°, 3° en 4°, kunnen de energiehuizen van hun klanten in hun werkingsgebied de volgende persoonsgegevens of categorieën van persoonsgegevens opvragen en verwerken:
1° de gegevens over een aansluiting op het elektriciteitsdistributienet met toepassing van het uitsluitend nachttarief;
2° de gegevens over toegekende premies voor werkzaamheden aan gebouwen of voor energieopwekkingsinstallaties, namelijk de categorieën van werkzaamheden waarvoor de premie is toegekend;
3° de EAN-code en de gebouweenheids-ID van de woning;
4° de gegevens over het energieverbruik op maandbasis van hun woning gedurende de laatste vijf jaar;
5° de gegevens over het behoren tot een van de volgende doelgroepen:
a) beschermde klant;
b) budgetmeter;
c) advies van de lokale adviescommissie over afsluiting of heraansluiting van elektriciteit, aardgas of water.
Voor de verwerking van de persoonsgegevens, vermeld in het eerste lid, zijn de energiehuizen de verwerkingsverantwoordelijke, vermeld in artikel 4, 7), van de algemene verordening gegevensbescherming.
De gegevens, vermeld in het eerste lid, 1°, 2° en 5°, worden gedurende een periode van vijf jaar bewaard. De gegevens, vermeld in het eerste lid, 3° en 4°, worden gedurende een periode van vijftien jaar bewaard. Na de voormelde periode van vijftien jaar worden de persoonsgegevens geanonimiseerd.
```

### flemish-energy-decree-2009 p-b2ed84fcd3c122ab99417df9 (cited by lk-801c2377-6d63-4efb-9f8c-f2e54f28f2f7)

```text
§ 1.Voor nieuwbouw gebouwen waarvoor EPB-eisen gelden als vermeld in artikel 11.1.1, § 1, dient de verslaggever namens de aangifteplichtige een EPB-aangifte in bij het VEKA binnen een termijn van twaalf maanden die ingaat van zodra een van de volgende voorwaarden is vervuld:
1° de ingebruikname van het gebouw, waarbij bij een nieuwbouw dit moment ten laatste steeds de eerste domiciliering van natuurlijke personen in een gebouw of de vestiging van een maatschappelijke zetel van een rechtspersoon in een gebouw is;
2° het beëindigen van de vergunnings- of meldingsplichtige werken of handelingen.
De EPB-aangifte wordt in elk geval ten laatste zes jaar na het verlenen van de stedenbouwkundige vergunning of omgevingsvergunning voor stedenbouwkundige handelingen of na het neerleggen van de melding ingediend.
In afwijking van het tweede lid dient in het geval bij de nieuwbouw van meerdere EPB-eenheden de stedenbouwkundige vergunning voor onbepaalde duur conform artikel 4.2.21 van de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009 of de omgevingsvergunning voor stedenbouwkundige handelingen conform artikel 80 van het decreet van 25 april 2014 betreffende de omgevingsvergunning uitdrukkelijk melding maakt van de verschillende fasen van het bouwproject, de termijn van zes jaar, vermeld in het tweede lid, voor elke EPB-eenheid van die vergunning te worden gerekend per fase waaronder zij valt en waaronder de werken aan die EPB-eenheid het eerst werden gestart.
Voor de EPB-aangifte met betrekking tot gebouwen waarvan de stedenbouwkundige vergunning in 2006 werd aangevraagd, dient de verslaggever uiterlijk twaalf maanden na de ingebruikname van het gebouw en uiterlijk zes jaar na het verlenen van de stedenbouwkundige vergunning namens de aangifteplichtige een EPB-aangifte in bij het VEKA.
§ 1/1. Voor andere gebouwen dan de gebouwen, vermeld in paragraaf 1, waarvoor EPB-eisen gelden als vermeld in artikel 11.1.1, § 1, dient de verslaggever namens de aangifteplichtige een EPB-aangifte in bij het VEKA binnen een termijn van zes jaar na het verlenen van de stedenbouwkundige vergunning of de omgevingsvergunning voor stedenbouwkundige handelingen of na het indienen van de melding.
Als de stedenbouwkundige vergunning voor onbepaalde duur, conform artikel 4.2.21 van de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009, of de omgevingsvergunning voor stedenbouwkundige handelingen, conform artikel 80 van het decreet van 25 april 2014 betreffende de omgevingsvergunning, uitdrukkelijk melding maakt van de verschillende fasen van het bouwproject, wordt de termijn van zes jaar, vermeld in het eerste lid, in afwijking van het eerste lid, voor elke EPB-eenheid van die vergunning gerekend per fase waaronder ze valt en waaronder de werken aan die EPB-eenheid het eerst zijn gestart.
```

### flemish-energy-decree-2009 p-5316a914f85d802719b99a05 (context by lk-801c2377-6d63-4efb-9f8c-f2e54f28f2f7)

```text
§ 2. De verslaggever houdt gedurende vijf jaar van elke door hem opgestelde EPB-aangifte een exemplaar, de bijbehorende plannen en bijlagen bij zich. Die documenten zijn ondertekend door de verslaggever en de aangifteplichtige. De verslaggever stelt op eenvoudig verzoek een exemplaar van de EPB-aangifte, de plannen en de bijlagen ter beschikking van het VEKA.
De aangifteplichtige houdt gedurende tien jaar een exemplaar van de EPB-aangifte, de bijhorende plannen en de bijlagen bij zich. Die documenten zijn ondertekend door de verslaggever en de aangifteplichtige. De aangifteplichtige stelt op eenvoudig verzoek een exemplaar van de EPB-aangifte, de plannen en de bijlagen ter beschikking aan het VEKA.
```

### flemish-energy-decree-2009 p-dfeb62cf8896024d4cdb35d9 (context by lk-81fca9fa-cd51-47f3-8701-f517d298266f)

```text
Aan netgebruikers die uiterlijk voor 1 januari 2025 een aansluiting bij de aardgasdistributienetbeheerder aanvragen voor een aansluitbare of niet-aansluitbare woning of wooneenheid als bedoeld in artikel 4.1.13 is de begrenzing van de aansluitingsprijs tot 250 euro, vermeld in artikel 4.1.13, enkel van toepassing als de netgebruiker die aansluiting binnen zes maanden na plaatsing van de aansluiting daadwerkelijk in gebruik neemt.
```

### flemish-energy-decree-2009 p-e87bc297833f92af433a859a (cited by lk-81fca9fa-cd51-47f3-8701-f517d298266f)

```text
Bepaling van de administratieve geldboeten
1. Administratieve geldboeten voor de aangifteplichtige
1.1. Afwijking bij niet-conformiteit met de EPB-eisen op het vlak van de thermische isolatie
1.1.1. Afwijking op het vlak van de thermische isolatie van de constructie-elementen
Als de in de EPB-aangifte opgegeven warmtedoorgangscoëfficiënt van een constructie-element de maximaal toegestane waarde overschrijdt, rekening houdend met eventueel van toepassing zijnde uitzonderingsregels, bedraagt de overeenkomstige afwijking voor dat constructie-element, uitgedrukt in W/K:
(Uaangifte – Ueis)Aaangifte
Waarin:
Uaangifte de in de EPB-aangifte vermelde waarde van de warmtedoorgangscoëfficiënt van het betreffende constructie-element, in W/m2K;
Ueis de maximaal toegestande waarde van de warmtedoorgangscoëfficiënt van het betreffende constructie-element, in W/m2K;
Aaangifte de in de EPB-aangifte vermelde oppervlakte van het betreffende constructie-element, uitgedrukt in m2
Als de in de EPB-aangifte opgegeven warmteweerstand van een constructie-element kleiner is dan de minimaal toegestane waarde, rekening houdend met eventueel van toepassing zijnde uitzonderingsregels, bedraagt de overeenkomstige afwijking voor dat constructie-element, uitgedrukt in W/K:
(1/Raangifte – 1/Reis)Aaangifte
Waarin:
Raangifte de in de EPB-aangifte vermelde waarde van de warmteweerstand van het betreffende constructie-element, in m2K/W;
Reis de minimaal toegestane waarde van de warmteweerstand van het betreffende constructie-element, in m2K/W;
Aaangifte de in de EPB-aangifte vermelde oppervlakte van het betreffende constructie-element, uitgedrukt in m2.
In afwijking van het eerste lid wordt voor een gebouw dat meerdere EPB-eenheden en gemeenschappelijke delen bevat, de boete van een constructie-element dat behoort tot een gemeenschappelijk deel gelijk verdeeld over de verschillende EPB-eenheden.
1.1.2 Afwijking op het vlak van de globale thermische isolatie (K-peil)
Als in de EPB-aangifte wordt opgegeven dat niet voldaan is aan een of meer eisen i.v.m het K-peil, wordt voor elke overschrijding de overeenkomstige afwijking op het vlak van thermische isolatie, uitgedrukt in W/K, als volgt bepaald:
0.01(Kaangifte-Keis)AT,aangifte
```

### flemish-energy-decree-2009 p-b5f68aff93354ee2e9f6b619 (context by lk-81fca9fa-cd51-47f3-8701-f517d298266f)

```text
Waarin:
Kaangifte de in de EPB-aangifte vermelde waarde van het K-peil;
Keis de maximaal toegestane waarde van het K-peil voor de betreffende bestemming;
At, aangifte de in de EPB-aangifte vermelde warmteverliesoppervlakte die hoort bij het betreffende K-peil, in m2
In afwijking van het eerste lid wordt voor een gebouw dat meerdere EPB-eenheden bevat, (met uitzondering van « aangrenzende onverwarmde ruimten » en « gemeenschappelijke delen ») de boete verdeeld pro rata van het aandeel van de warmteverliesoppervlakte van elk EPB-eenheid in de warmteverliesoppervlakte van het totale K-peilvolume exclusief « gemeenschappelijke delen ». De som van alle effectieve individuele boeten is dan gelijk aan de totale boete berekend voor het geheel.
Voor elke overschrijding van het K-peil wordt de overeenkomstige afwijking op het vlak van thermische isolatie voor elk EPB-eenheid dat deel uitmaakt van hetzelfde K-peilvolume, uitgedrukt in W/K, als volgt bepaald :
0.01(Kaangifte - Keis)AT, aangifte*AT,EPB-eenheid / (AT,aangifte - AT,GD)
waarin :
Kaangifte
de in de EPB-aangifte vermelde waarde van het K-peil;
Keis
de maximaal toegestane waarde van het K-peil voor het betreffende K-peilvolume;
AT, aangifte
de in de EPB-aangifte vermelde warmteverliesoppervlakte van het betreffende K-peilvolume, in m2;
AT,EPB-eenheid
de in de EPB-aangifte vermelde warmteverliesoppervlakte van het betreffende EPB-eenheid, in m2;
AT,GD
de in de EPB-aangifte vermelde warmteverliesoppervlakte van de « gemeenschappelijke delen » binnen het betreffende K-peilvolume, in m2;";
1.2. Afwijking bij niet-conformiteit met de EPB-eisen op het vlak van de globale energetische prestatie
Als in de EPB-aangifte wordt opgegeven dat niet voldaan is aan één of meerdere eisen i.v.m het E-peil, dan wordt voor elk de overeenkomstige afwijking op het vlak van de globale energetische prestatie, uitgedrukt in MJ/jaar, als volgt bepaald:
```

### flemish-energy-decree-2009 p-87f743f094d7e2eb0fb40124 (context by lk-840eb185-de0e-4d51-97c3-16abdcfc45c6)

```text
Het beheer van een gesloten distributienet omvat, onder meer, de volgende taken :
1° het beheer van de elektriciteits- of aardgasstromen op zijn net, met daarbij het waarborgen van de veiligheid, de betrouwbaarheid en de efficiëntie van zijn net, en in dat verband, het instaan voor de nodige ondersteunende diensten;
2° het aanhouden van voldoende netcapaciteit om de redelijke elektriciteits- en aardgasbehoefte te dekken van de achterliggende afnemers en om het vervoer van elektriciteit en aardgas van en naar het net waarmee het gesloten distributienet gekoppeld is, mogelijk te maken;
3° de uitbreiding van zijn net in het geografisch afgebakende gebied waarvoor hij werd aangewezen of, als er nog geen net aanwezig is, de aanleg van het net in dit geografisch afgebakende gebied;
4° de herstelling, het preventieve onderhoud, de vernieuwing en de verbetering van zijn net en de bijbehorende installaties;
5° het herstellen van onderbrekingen en storingen bij de elektriciteits- of aardgastoevoer via zijn net;
6° het opstellen, het bewaren en ter beschikking houden van de plannen van zijn net aan de bevoegde regulator, de gebruikers van het gesloten distributienet en de beheerder van het net waaraan zijn net is gekoppeld;
7° het aansluiten, afsluiten en heraansluiten van installaties op zijn net en het verzwaren van de aansluitingen op zijn net;
8° het verlenen van toegang tot zijn net;
9° het beheren van het toegangsregister van zijn net, het flexibiliteitstoegangsregister en het flexibiliteitsactivatieregister;
10° het ter beschikking stellen, de plaatsing, de activering, de desactivering, het onderhoud en het herstellen van meters en tellers op de toegangspunten op zijn net;
11° het aflezen van de meters en tellers op de toegangspunten op zijn net, de bepaling van de injectie en de afname van de achterliggende netgebruikers en de verwerking en de bewaring van die gegevens;
12° het verstrekken van de nodige meetgegevens en andere gegevens aan de producenten, de evenwichtsverantwoordelijken, de bevrachters, de tussenpersonen, de leveranciers, de aanbieders van energiediensten met inbegrip van aggregatoren en dienstverleners van flexibiliteit, de afnemers en de Vlaamse NutsregulatorG;
13° het verstrekken van de nodige inlichtingen aan de beheerders van de netten waaraan zijn net in kwestie gekoppeld is, om een veilige en efficiënte uitbating, een gecoördineerde ontwikkeling en een goede wisselwerking tussen de netten te waarborgen;
14° het fungeren als neutrale marktfacilitator door de energie in te kopen die ze gebruiken om energieverliezen te dekken en het voorzien in de niet-frequentiegerelateerde ondersteunende diensten in hun net volgens transparante, niet-discriminerende en marktgebaseerde procedures;
15° de aankoop van flexibiliteitsdiensten, in het bijzonder in geval van lokale congestie binnen hun dekkingsgebied, met het oog op het efficiëntere beheer en de efficiënte ontwikkeling van het elektriciteitsdistributienet of het plaatselijk vervoernet van elektriciteit;
16° de ontwikkeling van het gesloten distributienet op basis van een transparant investeringsplan dat voldoet aan de vereisten, vermeld in artikel 4.1.19.
De beheerder van een gesloten distributienet kan de taken, vermeld in de punten 9 tot en met 12 van het vorig lid, uitbesteden aan de beheerder van het net waaraan zijn net is gekoppeld, waarbij deze laatste de uitvoering van deze taken niet kan weigeren.
```

### flemish-energy-decree-2009 p-fbde52e7edbe1c05f3edf356 (cited by lk-840eb185-de0e-4d51-97c3-16abdcfc45c6)

```text
Iedere beheerder van een gesloten distributienet past voor de aansluiting, het gebruik en de ondersteunende diensten die van toepassing zijn op dat net, tarieven toe die in overeenstemming zijn met de volgende richtsnoeren:
1° de tarieven zijn niet-discriminerend, gebaseerd op de kosten en een redelijke winstmarge;
2° de tarieven zijn transparant voor de gebruiker van een gesloten distributienet;
3° het tarief dat de beheerder van een gesloten distributienet op de gebruikers van dat net toepast, omvat de kosten voor aansluiting, gebruik en ondersteunende diensten, alsook in voorkomend geval, de kosten die verband houden met de extra lasten die het gesloten distributienet moet dragen om het transmissie- of distributienet of het plaatselijk vervoersnet voor elektriciteit waarop hij aangesloten is te gebruiken;
4° de beheerder van het gesloten distributienet kiest de afschrijvingstermijnen en de winstmarges gekozen binnen de marges tussen de waarden die hij toepast in zijn belangrijkste bedrijfssector en de marges die in de distributienetten worden toegepast;
5° de tarieven zijn, wat de aansluiting, de versterking ervan en de vernieuwing van de uitrusting van het net betreft, afhankelijk van de mate van socialisering of individualisering van de investeringen die eigen zijn aan de locatie, rekening houdend met het aantal gebruikers van het gesloten distributienet.
De Vlaamse Nutsregulator moet de tarieven of de methodes om de tarieven voor de toegang tot het gesloten distributienet te berekenen, goedkeuren vóór ze in werking kunnen treden, behoudens indien een ontheffing werd toegekend overeenkomstig artikel 4.6.1, § 4, 2°, in welk geval de geldende tarieven of de methoden om de tarieven voor de toegang tot het gesloten distributienet te berekenen, overeenkomstig de richtsnoeren, vermeld in het eerste lid, worden herzien en goedgekeurd op verzoek van een achterliggende afnemer van het gesloten distributienet.
```

### flemish-energy-decree-2009 p-fa9d60435a13878ec5545c46 (context by lk-840eb185-de0e-4d51-97c3-16abdcfc45c6)

```text
Iedere energiegemeenschap van burgers en hernieuwbare-energiegemeenschap brengt de Vlaamse Nutsregulator op de hoogte van de volgende elementen:
1° de activiteiten die ze uitoefent en elke wijziging in die activiteiten;
2° de wijze waarop ze is samengesteld en in voorkomend geval de wijze waarop ze invulling geeft aan het begrip technische of geografische nabijheid, vermeld in artikel 4.8.2, § 1, derde lid.
De Vlaamse Nutsregulator maakt deze informatie bekend op zijn website.
De Vlaamse Regering bepaalt de te volgen procedure van de meldingsplicht.
```

