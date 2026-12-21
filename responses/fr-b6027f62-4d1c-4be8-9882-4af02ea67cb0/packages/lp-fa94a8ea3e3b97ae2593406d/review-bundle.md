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

## lk-adc048e3-1d0f-43ee-8da2-3b1bdb303c99

- inputSha256: `8f86e00de566c7dcae87913e3696aa96fe43bd2ce5cadc77efa73dc5edc68817`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-dfeb62cf8896024d4cdb35d9 (context), flemish-energy-decree-2009/p-e87bc297833f92af433a859a (cited), flemish-energy-decree-2009/p-b5f68aff93354ee2e9f6b619 (cited), flemish-energy-decree-2009/p-359f385f40dd028264388649 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-adc048e3-1d0f-43ee-8da2-3b1bdb303c99","kind":"reference","title":"EPB declarant K-level deviation and allocation between units","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-e87bc297833f92af433a859a","versionId":"1490045","versionStart":"2023-12-17","quote":"1.1.2 Afwijking op het vlak van de globale thermische isolatie (K-peil)"},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-e87bc297833f92af433a859a","versionId":"1490045","versionStart":"2023-12-17","quote":"Als in de EPB-aangifte wordt opgegeven dat niet voldaan is aan een of meer eisen i.v.m het K-peil, wordt voor elke overschrijding de overeenkomstige afwijking op het vlak van thermische isolatie, uitgedrukt in W/K, als volgt bepaald:"},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-e87bc297833f92af433a859a","versionId":"1490045","versionStart":"2023-12-17","quote":"0.01(Kaangifte-Keis)AT,aangifte"},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-b5f68aff93354ee2e9f6b619","versionId":"1490045","versionStart":"2023-12-17","quote":"Kaangifte de in de EPB-aangifte vermelde waarde van het K-peil;"},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-b5f68aff93354ee2e9f6b619","versionId":"1490045","versionStart":"2023-12-17","quote":"Keis de maximaal toegestane waarde van het K-peil voor de betreffende bestemming;"},{"id":"e6","sourceId":"flemish-energy-decree-2009","passageId":"p-b5f68aff93354ee2e9f6b619","versionId":"1490045","versionStart":"2023-12-17","quote":"At, aangifte de in de EPB-aangifte vermelde warmteverliesoppervlakte die hoort bij het betreffende K-peil, in m2"},{"id":"e7","sourceId":"flemish-energy-decree-2009","passageId":"p-b5f68aff93354ee2e9f6b619","versionId":"1490045","versionStart":"2023-12-17","quote":"In afwijking van het eerste lid wordt voor een gebouw dat meerdere EPB-eenheden bevat, (met uitzondering van « aangrenzende onverwarmde ruimten » en « gemeenschappelijke delen ») de boete verdeeld pro rata van het aandeel van de warmteverliesoppervlakte van elk EPB-eenheid in de warmteverliesoppervlakte van het totale K-peilvolume exclusief « gemeenschappelijke delen ». De som van alle effectieve individuele boeten is dan gelijk aan de totale boete berekend voor het geheel."},{"id":"e8","sourceId":"flemish-energy-decree-2009","passageId":"p-b5f68aff93354ee2e9f6b619","versionId":"1490045","versionStart":"2023-12-17","quote":"Voor elke overschrijding van het K-peil wordt de overeenkomstige afwijking op het vlak van thermische isolatie voor elk EPB-eenheid dat deel uitmaakt van hetzelfde K-peilvolume, uitgedrukt in W/K, als volgt bepaald :"},{"id":"e9","sourceId":"flemish-energy-decree-2009","passageId":"p-b5f68aff93354ee2e9f6b619","versionId":"1490045","versionStart":"2023-12-17","quote":"0.01(Kaangifte - Keis)AT, aangifte*AT,EPB-eenheid / (AT,aangifte - AT,GD)"},{"id":"e10","sourceId":"flemish-energy-decree-2009","passageId":"p-b5f68aff93354ee2e9f6b619","versionId":"1490045","versionStart":"2023-12-17","quote":"de in de EPB-aangifte vermelde waarde van het K-peil;"},{"id":"e11","sourceId":"flemish-energy-decree-2009","passageId":"p-b5f68aff93354ee2e9f6b619","versionId":"1490045","versionStart":"2023-12-17","quote":"de maximaal toegestane waarde van het K-peil voor het betreffende K-peilvolume;"},{"id":"e12","sourceId":"flemish-energy-decree-2009","passageId":"p-b5f68aff93354ee2e9f6b619","versionId":"1490045","versionStart":"2023-12-17","quote":"de in de EPB-aangifte vermelde warmteverliesoppervlakte van het betreffende K-peilvolume, in m2;"},{"id":"e13","sourceId":"flemish-energy-decree-2009","passageId":"p-b5f68aff93354ee2e9f6b619","versionId":"1490045","versionStart":"2023-12-17","quote":"de in de EPB-aangifte vermelde warmteverliesoppervlakte van het betreffende EPB-eenheid, in m2;"},{"id":"e14","sourceId":"flemish-energy-decree-2009","passageId":"p-b5f68aff93354ee2e9f6b619","versionId":"1490045","versionStart":"2023-12-17","quote":"de in de EPB-aangifte vermelde warmteverliesoppervlakte van de « gemeenschappelijke delen » binnen het betreffende K-peilvolume, in m2;\";"}],"actor":{"text":"Authority calculating administrative fine for EPB declarant","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11","e12","e13","e14"]},"action":{"text":"Calculate declared K-level excess in W/K using 0.01 times difference between declared and maximum K-level times declared heat-loss area; for multiple eligible units in same K-level volume allocate pro rata to heat-loss areas excluding common parts as specified.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11","e12","e13","e14"]},"conditions":[{"text":"EPB declaration indicates noncompliance with K-level requirement.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11","e12","e13","e14"]}],"exceptions":[{"text":"Multi-unit allocation excludes adjacent unheated rooms and common parts as specified; sum of effective individual fines equals total fine.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11","e12","e13","e14"]}],"limitations":["Annex part 1 section 1.1.2; check area definitions and original formula typography.","Archived wording only; verify authentic publication, operative dates, cross-references, calculation notation, units and implementing provisions. Evidence extraction preserves flattened text, not mathematical layout. Independent legal and technical review required; not an executable rule."]}
```

## lk-ae137810-3729-41b8-8ea4-fd9c99cc92df

- inputSha256: `d7addf1f3caef315704c71c4ce313a1e064310613972774f60b92e8bda8e1975`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-8c63eada461a88632e0056c2 (context), flemish-energy-decree-2009/p-dcdfad86575b93c9e208b628 (cited), flemish-energy-decree-2009/p-3a4205b9c286a75fcfcc540a (context)

```json
{"schemaVersion":"1.1.0","id":"lk-ae137810-3729-41b8-8ea4-fd9c99cc92df","kind":"obligation","title":"Conformity of non-designated electricity and gas networks","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-dcdfad86575b93c9e208b628","versionId":"1507439","versionStart":"2025-01-01","quote":"Elke beheerder van een elektriciteitslijn, aardgasleiding of net voor distributie van elektriciteit of aardgas dat niet wordt uitgebaat door een door de Vlaamse Nutsregulator aangewezen distributienetbeheerder en dat geen op 1 juli 2011 bestaande directe lijn of directe leiding is, moet zich conformeren aan de bepalingen van dit decreet door, naargelang het geval :"},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-dcdfad86575b93c9e208b628","versionId":"1507439","versionStart":"2025-01-01","quote":"1° het voldoen aan de bepalingen van artikelen 4.7.2 en 4.7.3, als het net een toegelaten privédistributienet betreft, als vermeld in artikel 4.7.1, § 2;"},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-dcdfad86575b93c9e208b628","versionId":"1507439","versionStart":"2025-01-01","quote":"2° de overdracht van het beheer van het distributienet aan de distributienetbeheerder, als het net een niet-toegelaten privédistributienet betreft, binnen redelijke termijn zodra een achterliggende netgebruiker of een leverancier op vraag van en voor rekening van een achterliggende afnemer, zijn rechten wil uitoefenen;"},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-dcdfad86575b93c9e208b628","versionId":"1507439","versionStart":"2025-01-01","quote":"3° het melden als gesloten distributienet overeenkomstig artikel 15.3.5/1 en het voldoen aan de bepalingen van artikelen 4.6.2 tot en met 4.6.9, waarbij de artikelen 4.6.3, 8° tot en met 12°, 4.6.8 en 4.6.9 slechts van toepassing zijn binnen redelijke termijn zodra een achterliggende netgebruiker of een leverancier op vraag van en voor rekening van een achterliggende afnemer zijn rechten wil uitoefenen."}],"actor":{"text":"Operator of covered electricity line, gas pipe or distribution network","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"Comply with private-network provisions if permitted, transfer unauthorised private network management to distribution operator within reasonable period upon specified exercise of rights, or notify closed distribution network and comply with referenced provisions.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"Not operated by designated distribution operator; not direct line or pipe existing on 1 July 2011.","evidenceIds":["e1","e2","e3","e4"]}],"exceptions":[{"text":"Specified closed-network provisions apply within reasonable period upon downstream user or supplier exercising rights as stated.","evidenceIds":["e1","e2","e3","e4"]}],"limitations":["Article 15.3.5/2. assigned blocks 1–4. Verify cross-referenced provisions, actual implementing rules, operative version and actor classification. Historical dates and monetary amounts are not verified current entitlements or sanctions. Delegated authority is not automatic permission.","Archived wording only; independent legal review required. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-ae3f4d18-2019-4efe-a1bd-2d930ba78f07

- inputSha256: `ce82d9db871bbcb9d0fc822f8539fc6bc8d5b3aee5a3c1cb4f70fcfadcab6de3`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-983107220d2c4954c9cd71fa (context), flemish-energy-decree-2009/p-08bcfbd3f1830073f55abce8 (cited), flemish-energy-decree-2009/p-9276d9edee8b9a338815cd19 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-ae3f4d18-2019-4efe-a1bd-2d930ba78f07","kind":"exception","title":"Thermal production project transition at 1 January 2018","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-08bcfbd3f1830073f55abce8","versionId":"1375252","versionStart":"2019-06-21","quote":"Artikel 4.1.8, § 2, is niet van toepassing op de productie van thermische energie in projecten die op datum 1 januari 2018 al in aanbouw of operationeel zijn, of waarvoor op die datum de nodige vergunningen werden verkregen."}],"actor":{"text":"Covered thermal energy production project","evidenceIds":["e1"]},"action":{"text":"Exclude application of article 4.1.8 §2 where statutory transition applies.","evidenceIds":["e1"]},"conditions":[{"text":"Project already under construction or operational on 1 January 2018, or required permits obtained on that date.","evidenceIds":["e1"]}],"limitations":["Article 15.3.5/14. Verify referenced provision and project status; historical transition, not general exemption.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-af0e82cf-e1ea-4f20-a851-b4c01a0e321f

- inputSha256: `67a42395756a5ff4dc9fa8a7aaddaaa7fd676fb975450c5b40f5af7852d268d5`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-da443c5837b97a3caffcd889 (context), flemish-energy-decree-2009/p-497eb5078a3e10484b4a1221 (cited), flemish-energy-decree-2009/p-4841577d094613b2564379a4 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-af0e82cf-e1ea-4f20-a851-b4c01a0e321f","kind":"financial","title":"Delegated higher energy support for protected consumers","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-497eb5078a3e10484b4a1221","versionId":"1439176","versionStart":"2022-07-01","quote":"De Vlaamse Regering kan bepalen dat beschermde afnemers recht hebben op een tegemoetkoming die minstens 20 % hoger is dan de tegemoetkoming voor dezelfde aankoop of in aanmerking komende kosten, die gegeven wordt aan natuurlijke personen die geen beschermde afnemer zijn."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-497eb5078a3e10484b4a1221","versionId":"1439176","versionStart":"2022-07-01","quote":"Onder voorbehoud van de toepassing van het eerste lid kunnen de tegemoetkomingen aan een beschermde afnemer maximaal 100 % van de in aanmerking komende kosten bedragen."}],"actor":{"text":"Flemish Government","evidenceIds":["e1","e2"]},"action":{"text":"May determine that protected consumers receive support at least 20% higher than that for nonprotected natural persons for the same purchase or eligible costs.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Protected consumer and relevant support measure.","evidenceIds":["e1","e2"]}],"exceptions":[{"text":"Subject to first paragraph, support for protected consumers may amount to no more than 100% of eligible costs.","evidenceIds":["e1","e2"]}],"quantities":[{"text":"At least 20% higher if the delegated measure applies; stated maximum 100% of eligible costs subject to the first paragraph.","evidenceIds":["e1","e2"]}],"limitations":["Article 8.7.3. Enabling provision, not an unconditional premium or current grant rate.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-b072a4b7-6159-450d-9693-7d29d29119a4

- inputSha256: `93beec39694039146a52b52b87728d344d6ab9c5dd3928c4915317630fc3f8e9`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-d32ff53954b9b758119f4f10 (context), flemish-energy-decree-2009/p-132f4121102cbf2aa97c9bf7 (cited), flemish-energy-decree-2009/p-b589f9b92863daad79e3ee96 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b072a4b7-6159-450d-9693-7d29d29119a4","kind":"reference","title":"Energy-house cooperation conditions for cooperative lending","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-132f4121102cbf2aa97c9bf7","versionId":"1450011","versionStart":"2022-06-14","quote":"§ 2. De Vlaamse Regering bepaalt de minimale voorwaarden waaraan de energiehuizen, vermeld in § 1, eerste lid, 1°, dienen te voldoen. Tussen het Vlaamse Gewest en elke energiehuis wordt een samenwerkingsovereenkomst gesloten. De Vlaamse Regering kan een tegemoetkoming geven in de personeels- en werkingskosten van de energiehuizen."}],"actor":{"text":"Flemish Government and Flemish Region","evidenceIds":["e1"]},"action":{"text":"Set minimum conditions for energy houses in referenced lending channel, conclude cooperation agreement with each energy house and optionally contribute personnel and operating costs.","evidenceIds":["e1"]},"limitations":["Article 8.3.1/1 §2. Verify §1 and implementing rules; not a direct lending entitlement.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-b11cb4b6-6b59-43dc-adea-20e73493e039

- inputSha256: `0bcf260adc86e8a8f2dc0ef838713636bba45509ea903701418a3813bb4cc851`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-4d75801e13e1667bd954725a (context), flemish-energy-decree-2009/p-0762a7d99d7c7b4f4bcbe22c (cited), flemish-energy-decree-2009/p-d25ffe046eaa7d3c6fa1f780 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b11cb4b6-6b59-43dc-adea-20e73493e039","kind":"obligation","title":"VEKA funding-gap and banding-factor update cycle","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-0762a7d99d7c7b4f4bcbe22c","versionId":"1413929","versionStart":"2021-01-01","versionEnd":"2999-12-31","quote":"§ 1. Het VEKA berekent en actualiseert minstens jaarlijks de onrendabele toppen volgens een procedure en methode die door de Vlaamse Regering wordt vastgelegd, als vermeld in § 3. De Vlaamse Regering bepaalt in dit kader de verschillende categorieën waarvoor een onrendabele top wordt berekend en houdt daarbij minstens rekening met de gehanteerde technologievorm, de vermogensklasse en de gebruikte brandstof."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-0762a7d99d7c7b4f4bcbe22c","versionId":"1413929","versionStart":"2021-01-01","versionEnd":"2999-12-31","quote":"De onrendabele toppen worden berekend voor representatieve projectcategorieën. De Vlaamse Regering legt deze representatieve projectcategorieën vast. De Vlaamse Regering kan ook niet-representatieve projectcategorieën vastleggen waarvoor per project een specifieke onrendabele top wordt bepaald."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-0762a7d99d7c7b4f4bcbe22c","versionId":"1413929","versionStart":"2021-01-01","versionEnd":"2999-12-31","quote":"De onrendabele toppen worden berekend voor nieuwe projecten die certificaten kunnen ontvangen op grond van artikel 7.1.1, § 2, of artikel 7.1.2, § 2, volgens een methodiek die de Vlaamse Regering vastlegt, als vermeld in § 4."},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-0762a7d99d7c7b4f4bcbe22c","versionId":"1413929","versionStart":"2021-01-01","versionEnd":"2999-12-31","quote":"De onrendabele toppen worden ook berekend voor lopende projecten voor de periode dat ze certificaten kunnen ontvangen op grond van artikel 7.1.1, § 1, vierde en vijfde lid, en § 2 of § 3 of artikel 7.1.2, § 2 of § 3, volgens een methodiek die de Vlaamse Regering vastlegt, als vermeld in § 4."},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-0762a7d99d7c7b4f4bcbe22c","versionId":"1413929","versionStart":"2021-01-01","versionEnd":"2999-12-31","quote":"Op basis van de onrendabele toppen berekent het VEKA telkens ook de overeenstemmende bandingfactoren."},{"id":"e6","sourceId":"flemish-energy-decree-2009","passageId":"p-0762a7d99d7c7b4f4bcbe22c","versionId":"1413929","versionStart":"2021-01-01","versionEnd":"2999-12-31","quote":"De bandingfactoren die van toepassing zijn worden zowel voor nieuwe als voor lopende projecten aangepast als de geactualiseerde bandingfactor meer dan 2 % afwijkt van de bandingfactor die van toepassing is."},{"id":"e7","sourceId":"flemish-energy-decree-2009","passageId":"p-0762a7d99d7c7b4f4bcbe22c","versionId":"1413929","versionStart":"2021-01-01","versionEnd":"2999-12-31","quote":"De geactualiseerde bandingsfactoren voor lopende projecten en voor nieuwe projecten met een startdatum vanaf 1 augustus tot en met 31 december van het lopende kalenderjaar zijn één maand na de actualisering van toepassing."},{"id":"e8","sourceId":"flemish-energy-decree-2009","passageId":"p-0762a7d99d7c7b4f4bcbe22c","versionId":"1413929","versionStart":"2021-01-01","versionEnd":"2999-12-31","quote":"Het VEKA deelt minstens een keer per jaar en dit in elk geval voor 30 juni het rapport met de berekening van de onrendabele toppen en overeenstemmende bandingfactoren voor de representatieve en niet-representatieve projectcategorieën, bedoeld in het tweede lid mee aan de Vlaamse Regering en aan de minister."},{"id":"e9","sourceId":"flemish-energy-decree-2009","passageId":"p-0762a7d99d7c7b4f4bcbe22c","versionId":"1413929","versionStart":"2021-01-01","versionEnd":"2999-12-31","quote":"De Vlaamse Regering legt de procedure vast voor aanpassing van de nieuwe banding factoren op basis van het rapport, meegedeeld aan de Vlaamse Regering en de minister."},{"id":"e10","sourceId":"flemish-energy-decree-2009","passageId":"p-0762a7d99d7c7b4f4bcbe22c","versionId":"1413929","versionStart":"2021-01-01","versionEnd":"2999-12-31","quote":"Voor relevante technologieën en projecten die buiten de vastgestelde representatieve projectcategorieën vallen, legt het VEKA ook een voorstel voor op basis van een berekening van de onrendabele top en de bandingfactor. Daarbij legt het VEKA op basis van het verwachte aantal toe te kennen certificaten een analyse voor van de verwachte impact op de certificatenmarkt en de certificatenverplichting."}],"actor":{"text":"VEKA and Flemish Government","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10"]},"action":{"text":"Calculate and update funding gaps and corresponding banding factors for defined project categories; adjust applicable factors when deviation exceeds statutory threshold; report calculations to Government and minister and assess relevant nonrepresentative project impacts.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10"]},"conditions":[{"text":"New and ongoing eligible certificate projects under specified articles.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10"]}],"timing":[{"text":"At least annually; report before 30 June; updated factors for ongoing projects and new projects with start dates 1 August through 31 December apply one month after update.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10"]}],"quantities":[{"text":"Adjustment when deviation exceeds 2%.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10"]}],"limitations":["Article 7.1.4/1 §1. Verify current representative categories, update rules and actual factors.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-b1ba6d21-3858-4423-a87f-ff6061994dda

- inputSha256: `2f71663f3ebcfd7c2b9096750f021218826bd39f606dd0caf3c1c9e61a5991bc`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-883643dd6a8a7fb2e7bd4929 (context), flemish-energy-decree-2009/p-1b9bf07febef307ac233e18d (cited), flemish-energy-decree-2009/p-e21e2ce9d5e5c222a032ef91 (context), flemish-energy-decree-2009/p-4203c9bf685781684bb463ff (context), flemish-energy-decree-2009/p-be19ed68e151595c3c2366ea (cited), flemish-energy-decree-2009/p-364c92f3c44f7c626007c6da (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b1ba6d21-3858-4423-a87f-ff6061994dda","kind":"threshold","title":"Flemish certificate quota review triggers","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-1b9bf07febef307ac233e18d","versionId":"1540849","versionStart":"2026-03-21","versionEnd":"2027-10-31","quote":"§ 4. Het VEKA legt hoogstens eenmaal per twaalf maanden een evaluatie van de quota- en productiedoelstellingen, vermeld in § 2, voor aan de Vlaamse Regering indien :"},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-1b9bf07febef307ac233e18d","versionId":"1540849","versionStart":"2026-03-21","versionEnd":"2027-10-31","quote":"1° het aantal beschikbare certificaten minder dan 105 % of meer dan 125 % bedraagt van het aantal voor te leggen certificaten;"},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-1b9bf07febef307ac233e18d","versionId":"1540849","versionStart":"2026-03-21","versionEnd":"2027-10-31","quote":"2° de verhouding tussen het aantal toegekende voor de certificatenverplichting aanvaardbare certificaten en de totale bruto geproduceerde groene stroom meer dan 5 % afwijkt van de verhouding bij de vorige evaluatie;"},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-1b9bf07febef307ac233e18d","versionId":"1540849","versionStart":"2026-03-21","versionEnd":"2027-10-31","quote":"3° de werkelijke productie per hernieuwbare energiebron meer dan 10 % afwijkt van de subdoelstellingen per hernieuwbare energiebron, vermeld in § 2. In dat geval wordt tevens geëvalueerd welke de oorzaken zijn van die afwijkingen en worden remediërende maatregelen of bijsturing van de subdoelstellingen voorgesteld."},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-1b9bf07febef307ac233e18d","versionId":"1540849","versionStart":"2026-03-21","versionEnd":"2027-10-31","quote":"De resultaten van de evaluatie worden door het VEKA publiek gemaakt."},{"id":"e6","sourceId":"flemish-energy-decree-2009","passageId":"p-be19ed68e151595c3c2366ea","versionId":"1540850","versionStart":"2026-03-21","versionEnd":"2027-10-31","quote":"§ 3. Het VEKA legt hoogstens eenmaal per twaalf maanden een evaluatie van de quotadoelstellingen, vermeld in § 2, voor aan de Vlaamse Regering indien :"},{"id":"e7","sourceId":"flemish-energy-decree-2009","passageId":"p-be19ed68e151595c3c2366ea","versionId":"1540850","versionStart":"2026-03-21","versionEnd":"2027-10-31","quote":"1° het aantal beschikbare certificaten minder dan 105 % of meer dan 125 % bedraagt van het aantal voor te leggen certificaten;"},{"id":"e8","sourceId":"flemish-energy-decree-2009","passageId":"p-be19ed68e151595c3c2366ea","versionId":"1540850","versionStart":"2026-03-21","versionEnd":"2027-10-31","quote":"2° de verhouding tussen het aantal toegekende voor de certificatenverplichting aanvaardbare certificaten en de gerealiseerde warmte-krachtbesparing meer dan 5 % afwijkt van de verhouding bij de vorige evaluatie."},{"id":"e9","sourceId":"flemish-energy-decree-2009","passageId":"p-be19ed68e151595c3c2366ea","versionId":"1540850","versionStart":"2026-03-21","versionEnd":"2027-10-31","quote":"De resultaten van de evaluatie worden door het VEKA publiek gemaakt."},{"id":"e10","sourceId":"flemish-energy-decree-2009","passageId":"p-be19ed68e151595c3c2366ea","versionId":"1540850","versionStart":"2026-03-21","versionEnd":"2027-10-31","quote":"De Vlaamse Regering kan onder meer op basis van die evaluatie de quotadoelstelling zoals vermeld in dit artikel aanpassen."}],"actor":{"text":"VEKA and Flemish Government.","evidenceIds":["e1"]},"action":{"text":"Articles 7.1.10(4) and 7.1.11(3) provide evaluation at most once per twelve months if available certificates are below 105% or above 125% of required certificates, or if the relevant certificate-to-production or savings ratio deviates by more than 5% from the previous evaluation. The green electricity regime also evaluates actual renewable-source production deviations above 10% from subtargets. VEKA publishes results.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10"]},"limitations":["P1-011 package rq-f2ece3b5471b70290ab4e27ed2907510; archived Codex versions beginning 21 March 2026. Verify authentic current version and date conditions.","Evaluation triggers are not automatic quota changes or company obligations. Read separate government adjustment and proposal clauses and current decisions.","Independent review required. No executable rule; empty collections do not imply absence."]}
```

## lk-b2a70b1a-178c-43c2-9f51-e62464129585

- inputSha256: `c3f865a6701184e1521bd44635065b6b40d6573fa75e446b092cd56da91f3f39`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-ade2381b72a9b79370c295e7 (context), flemish-energy-decree-2009/p-72b2eb98162eedd6fa3af3ca (cited), flemish-energy-decree-2009/p-3bd50d4cd71b20e17f90d157 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b2a70b1a-178c-43c2-9f51-e62464129585","kind":"obligation","title":"Relocation of obstructing heat or cooling network pipes","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-72b2eb98162eedd6fa3af3ca","versionId":"1313774","versionStart":"2019-04-01","quote":"De uitoefening door de warmte- of koudenetbeheerder van het recht, vermeld in artikel 4/1.1.7, kan de eigenaar, pachter, domeinbeheerder of de houder van een zakelijk recht op het bewuste onroerend goed niet hinderen in zijn recht van omheinen, afbreken, verbouwen, herstellen of bouwen."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-72b2eb98162eedd6fa3af3ca","versionId":"1313774","versionStart":"2019-04-01","quote":"Als de eigenaar, pachter, domeinbeheerder of houder van een zakelijk recht een dergelijk recht als vermeld in het eerste lid, wil uitoefenen, moet de warmte- of koudenetbeheerder de ondergrondse leidingen en de bovengrondse leidingen die geplaatst zijn op de onbebouwde grond, wegnemen, verplaatsen of aanpassen als ze de uitvoering van de rechten, vermeld in het eerste lid, hinderen. De eigenaar, pachter, domeinbeheerder of de houder van een zakelijk recht op het bewuste onroerend goed bezorgt de betrokken warmte- of koudenetbeheerder dat verzoek minstens zes maanden voor de geplande start van de werken."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-72b2eb98162eedd6fa3af3ca","versionId":"1313774","versionStart":"2019-04-01","quote":"De kosten voor het wegnemen, verplaatsen of aanpassen zijn ten laste van de warmte- of koudenetbeheerder in kwestie."},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-72b2eb98162eedd6fa3af3ca","versionId":"1313774","versionStart":"2019-04-01","quote":"De betrokken warmte- of koudenetbeheerder kan die kosten terugvorderen van respectievelijk de eigenaar, pachter, domeinbeheerder of van de houder van een zakelijk recht als die nog niet gestart is met de werken binnen een termijn van drie jaar na het verzoek tot wegneming, verplaatsing of aanpassing."}],"actor":{"text":"Heat or cooling network operator; owner, tenant, domain manager or real-right holder for request","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"Remove, relocate or adapt underground pipes and above-ground pipes on undeveloped land if they obstruct lawful fencing, demolition, alteration, repair or building; operator bears the costs.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"The holder of the specified right wishes to perform the relevant work and pipes obstruct it.","evidenceIds":["e1","e2","e3","e4"]}],"exceptions":[{"text":"Operator may recover costs if the requester has not started work within three years after the relocation request.","evidenceIds":["e1","e2","e3","e4"]}],"timing":[{"text":"Requester submits request at least six months before planned start; three-year period for commencement relevant to cost recovery.","evidenceIds":["e1","e2","e3","e4"]}],"limitations":["Article 4/1.1.9. Verify real-right status and the scope of article 4/1.1.7; not a general utility relocation guarantee.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-b2a74146-17c5-4711-908f-3c782f02af8d

- inputSha256: `8341c00c51f86ffff03dcc0aeeb32f967870344764e7b553e018b73d930101b0`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-5ab220046569b68baec21c40 (context), flemish-energy-decree-2009/p-0dd8b0c7c5e81b22011767ca (cited), flemish-energy-decree-2009/p-fe25fae5f847acfd06b32048 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b2a74146-17c5-4711-908f-3c782f02af8d","kind":"obligation","title":"EPB reporter advice when proposed measures do not comply","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-0dd8b0c7c5e81b22011767ca","versionId":"1312298","versionStart":"2017-03-30","quote":"Als de berekening aantoont dat het ontworpen gebouw niet zal voldoen aan de EPB-eisen, signaleert de verslaggever dat aan de aangifteplichtige en aan de architect. De verslaggever geeft hen één schriftelijk niet-bindend advies over hoe ze kunnen voldoen aan de EPB-eisen. Hij toont aan welke punten kunnen worden bijgestuurd en bakent de probleemzones af."}],"actor":{"text":"EPB reporter","evidenceIds":["e1"]},"action":{"text":"Notify the declarant and architect, provide one written nonbinding compliance recommendation, identify possible adjustments and delineate problem areas.","evidenceIds":["e1"]},"conditions":[{"text":"The calculation indicates the designed building will not meet EPB requirements.","evidenceIds":["e1"]}],"quantities":[{"text":"One written nonbinding recommendation.","evidenceIds":["e1"]}],"limitations":["Article 11.1.6/1 §2: the declarant makes the final decision with the architect's input; advice does not certify compliance.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-b2e1f7af-e92b-4290-9cac-ddca7e07993f

- inputSha256: `1a844401deabc136d69dd980fb6b22deceb37fcd720f86bdc1d4d73fa13989d9`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-676f6c7ad2801aa2cc389340 (context), flemish-energy-decree-2009/p-73c4159b553688da0b29791b (cited), flemish-energy-decree-2009/p-e3eaad15925407f74be605a1 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b2e1f7af-e92b-4290-9cac-ddca7e07993f","kind":"obligation","title":"Flemish private distribution network public-domain crossing consent","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-73c4159b553688da0b29791b","versionId":"1540846","versionStart":"2026-03-21","quote":"Een privédistributienet kan een openbare weg, waterloop, treinspoor of ander openbaar domein alleen kruisen als hiertoe toestemming van de distributienetbeheerder verkregen is."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-73c4159b553688da0b29791b","versionId":"1540846","versionStart":"2026-03-21","quote":"De netbeheerder beslist over de toestemming binnen een termijn van zestig dagen na ontvangst van de aanvraag."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-73c4159b553688da0b29791b","versionId":"1540846","versionStart":"2026-03-21","quote":"dan deelt de netbeheerder aan de aanvrager mee dat de termijn van zestig dagen verlengd wordt tot een termijn van negentig dagen. De verlengingsbeslissing vermeldt de reden of de redenen voor het uitstel."},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-73c4159b553688da0b29791b","versionId":"1540846","versionStart":"2026-03-21","quote":"zijn de procedure en de voorwaarden, vermeld in artikel 4.1.27 en artikel 4.1.28, van overeenkomstige toepassing."},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-73c4159b553688da0b29791b","versionId":"1540846","versionStart":"2026-03-21","quote":"De procedure kan door de beheerder van het privédistributienet pas worden aangevat als de toelating van de distributienetbeheerder, vermeld in het tweede lid, verworven is."}],"actor":{"text":"Proposed private distribution network operator and distribution network operator.","evidenceIds":["e1"]},"action":{"text":"Article 4.7.1(2) permits crossings of public roads, waterways, railway tracks or other public domain only with distribution network operator consent. Decision is due within sixty days of receipt, with reasoned extension to ninety days in the specified circumstances. Public-domain or municipal-road crossing procedures under articles 4.1.27 and 4.1.28 follow only after that consent.","evidenceIds":["e1","e2","e3","e4","e5"]},"timing":[{"text":"Decision within sixty days of receipt; specified reasoned extension to ninety days.","evidenceIds":["e2","e3"]}],"limitations":["P1-011 package rq-f2ece3b5471b70290ab4e27ed2907510; archived Codex versions beginning 21 March 2026, as indexed. Verify authentic, current version and special implementing provisions.","Network operator permission is not itself a road-opening, environmental or other public-domain permit. Verify referenced procedures and applicable network classification.","Independent review required. No executable rule; empty collections do not imply absence."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-energy-decree-2009 p-dfeb62cf8896024d4cdb35d9 (context by lk-adc048e3-1d0f-43ee-8da2-3b1bdb303c99)

```text
Aan netgebruikers die uiterlijk voor 1 januari 2025 een aansluiting bij de aardgasdistributienetbeheerder aanvragen voor een aansluitbare of niet-aansluitbare woning of wooneenheid als bedoeld in artikel 4.1.13 is de begrenzing van de aansluitingsprijs tot 250 euro, vermeld in artikel 4.1.13, enkel van toepassing als de netgebruiker die aansluiting binnen zes maanden na plaatsing van de aansluiting daadwerkelijk in gebruik neemt.
```

### flemish-energy-decree-2009 p-e87bc297833f92af433a859a (cited by lk-adc048e3-1d0f-43ee-8da2-3b1bdb303c99)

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

### flemish-energy-decree-2009 p-b5f68aff93354ee2e9f6b619 (cited by lk-adc048e3-1d0f-43ee-8da2-3b1bdb303c99)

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

### flemish-energy-decree-2009 p-359f385f40dd028264388649 (context by lk-adc048e3-1d0f-43ee-8da2-3b1bdb303c99)

```text
Ekarakteristiek jaarlijks primair energieverbruik, aangifte – Ekarakteristiek jaarlijks primair energieverbruik, eis
Waarin:
Ekarakteristiek jaarlijks primair energieverbruik, aangifte de in de EPB-aangifte vermelde waarde van het karakteristiek jaarlijks primair energieverbruik, in MJ/jaar;
Ekarakteristiek jaarlijks primair energieverbruik, eis de maximaal toegestane waarde van het karakteristiek jaarlijks primair energieverbruik voor de betreffende bestemming, in MJ/jaar.
1.3. Afwijking bij niet-conformiteit met de EPB-eisen op het vlak van het risico op oververhitting
Als in de EPB-aangifte wordt opgegeven dat niet voldaan is aan een of meer eisen i.v.m het risico op oververhitting, wordt voor elk de overeenkomstige afwijking op het vlak van het risico op oververhitting, uitgedrukt in Khm3, als volgt bepaald:
(Ioververhitting,aangifte – Ioververhitting,eis) Vvaststelling
waarin:
Ioververhitting,aangifte de in de EPB-aangifte vermelde waarde van de indicator voor oververhitting, in Kh;
Ioververhitting,eis de maximaal toegestane waarde van de indicator voor oververhitting, in Kh;
Vvaststelling het bij controle vastgestelde volume van het gebouwdeel waarvoor de evaluatie van het risico op oververhitting gebeurd is, in m3.
1.4. Afwijking bij niet-conformiteit met de EPB-eisen op het vlak van ventilatie
1.4.1. Toevoervoorzieningen
Als in de EPB-aangifte wordt opgegeven dat het totale toevoerdebiet in een ruimte kleiner is dan de minimumwaarde zoals die op basis van de EPB-eis voor die ruimte is bepaald in de EPB-aangifte, wordt de overeenkomstige afwijking voor de toevoer in die ruimte, uitgedrukt in m3/h, als volgt bepaald:
Vtoevoer, min, aangifte – Vtoevoer, aangifte
Waarin:
Vtoevoer, min, aangifte het opgelegde minimale toevoerdebiet voor die ruimte zoals dat op basis van de EPB-eis voor die ruimte is bepaald in de EPB-aangifte, in m3/h;
Vtoevoer, aangifte het in de EPB-aangifte opgegeven totale toevoerdebiet in die ruimte, bepaald zoals hieronder nader vastgelegd, in m3/h;
Bij de bepaling van het totale toevoerdebiet in een ruimte gelden de volgende regels:
° Er wordt gesommeerd over alle luchttoevoervoorzieningen in die ruimte
```

### flemish-energy-decree-2009 p-8c63eada461a88632e0056c2 (context by lk-ae137810-3729-41b8-8ea4-fd9c99cc92df)

```text
Het beheer van een op 1 juli 2011 bestaand net voor distributie van elektriciteit of aardgas dat voldoet aan de criteria van artikel 1.1.3, 56°/2, is toegestaan als gesloten distributienet mits melding aan de Vlaamse Nutsregulator, zelfs indien dit net de grenzen van de eigen site, als bedoeld in artikel 4.6.1, overschrijdt.
```

### flemish-energy-decree-2009 p-dcdfad86575b93c9e208b628 (cited by lk-ae137810-3729-41b8-8ea4-fd9c99cc92df)

```text
Elke beheerder van een elektriciteitslijn, aardgasleiding of net voor distributie van elektriciteit of aardgas dat niet wordt uitgebaat door een door de Vlaamse Nutsregulator aangewezen distributienetbeheerder en dat geen op 1 juli 2011 bestaande directe lijn of directe leiding is, moet zich conformeren aan de bepalingen van dit decreet door, naargelang het geval :
1° het voldoen aan de bepalingen van artikelen 4.7.2 en 4.7.3, als het net een toegelaten privédistributienet betreft, als vermeld in artikel 4.7.1, § 2;
2° de overdracht van het beheer van het distributienet aan de distributienetbeheerder, als het net een niet-toegelaten privédistributienet betreft, binnen redelijke termijn zodra een achterliggende netgebruiker of een leverancier op vraag van en voor rekening van een achterliggende afnemer, zijn rechten wil uitoefenen;
3° het melden als gesloten distributienet overeenkomstig artikel 15.3.5/1 en het voldoen aan de bepalingen van artikelen 4.6.2 tot en met 4.6.9, waarbij de artikelen 4.6.3, 8° tot en met 12°, 4.6.8 en 4.6.9 slechts van toepassing zijn binnen redelijke termijn zodra een achterliggende netgebruiker of een leverancier op vraag van en voor rekening van een achterliggende afnemer zijn rechten wil uitoefenen.
```

### flemish-energy-decree-2009 p-3a4205b9c286a75fcfcc540a (context by lk-ae137810-3729-41b8-8ea4-fd9c99cc92df)

```text
Afnemers waarvan de gratis hoeveelheid elektriciteit nog niet werd toegekend voor het leveringsjaar 2015 en de afnemers waarvan de gratis hoeveelheid elektriciteit niet correct is toegekend op hun afrekeningsfactuur hebben nog steeds recht op de toekenning van de gratis hoeveelheid elektriciteit. Dit recht houdt op te bestaan indien de afnemer niet binnen een termijn van twee jaar na de afrekeningsfactuur waarop de gratis hoeveelheid elektriciteit normaal gezien moest toegekend worden, aan zijn leverancier kenbaar heeft gemaakt dat de toegekende gratis hoeveelheid elektriciteit op deze afrekeningsfactuur niet correct of niet toegekend is. In afwijking van artikel 6.1.1, tweede lid, zijn de kosten voor de levering van deze gratis elektriciteit ten laste van alle afnemers.
De Vlaamse Nutsregulator ziet toe op de correcte naleving van deze overgangsbepaling.
```

### flemish-energy-decree-2009 p-983107220d2c4954c9cd71fa (context by lk-ae3f4d18-2019-4efe-a1bd-2d930ba78f07)

```text
[... (vernietigd bij arrest 5/2021 van het Grondwettelijk Hof van 14 januari 2021)]
```

### flemish-energy-decree-2009 p-08bcfbd3f1830073f55abce8 (cited by lk-ae3f4d18-2019-4efe-a1bd-2d930ba78f07)

```text
Artikel 4.1.8, § 2, is niet van toepassing op de productie van thermische energie in projecten die op datum 1 januari 2018 al in aanbouw of operationeel zijn, of waarvoor op die datum de nodige vergunningen werden verkregen.
```

### flemish-energy-decree-2009 p-9276d9edee8b9a338815cd19 (context by lk-ae3f4d18-2019-4efe-a1bd-2d930ba78f07)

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

### flemish-energy-decree-2009 p-d32ff53954b9b758119f4f10 (context by lk-b072a4b7-6159-450d-9693-7d29d29119a4)

```text
§ 1. De Vlaamse Regering kan leningen verstrekken ter ondersteuning van investeringen in het kader van de bevordering van het rationeel energieverbruik of de woningkwaliteit, door:
1° via energiehuizen leningen aan coöperatieve vennootschappen te verstrekken voor de financiering van investeringen in gebouwen;
2° het rechtstreeks verstrekken van deze leningen aan coöperatieve vennootschappen.
De Vlaamse Regering kan de modaliteiten voor de leningen bepalen evenals de procedure voor aanvraag en toekenning.
De Vlaamse Regering kan voorwaarden koppelen aan het verkrijgen van een lening, zoals de opmaak van een energieprestatiecertificaat , het behalen van een minimaal energieprestatieniveau of het voldoen aan de elementaire veiligheids-, gezondheids- en woonkwaliteitsvereisten, vastgesteld met toepassing van artikel 3.1 van de Vlaamse Codex Wonen van 2021.
De Vlaamse Regering kan bij het verstrekken van de leningen, vermeld in het eerste lid, gebruikmaken van de diensten van het PMV/z-Leningen.
```

### flemish-energy-decree-2009 p-132f4121102cbf2aa97c9bf7 (cited by lk-b072a4b7-6159-450d-9693-7d29d29119a4)

```text
§ 2. De Vlaamse Regering bepaalt de minimale voorwaarden waaraan de energiehuizen, vermeld in § 1, eerste lid, 1°, dienen te voldoen. Tussen het Vlaamse Gewest en elke energiehuis wordt een samenwerkingsovereenkomst gesloten. De Vlaamse Regering kan een tegemoetkoming geven in de personeels- en werkingskosten van de energiehuizen.
```

### flemish-energy-decree-2009 p-b589f9b92863daad79e3ee96 (context by lk-b072a4b7-6159-450d-9693-7d29d29119a4)

```text
§ 3. ...
```

### flemish-energy-decree-2009 p-4d75801e13e1667bd954725a (context by lk-b11cb4b6-6b59-43dc-adea-20e73493e039)

```text
§ 3. De retributie is hoofdelijk verschuldigd door de verslaggever of de energiedeskundige. De retributie moet binnen de door de Vlaamse Regering bepaalde termijn worden betaald aan de door de Vlaamse Regering aangewezen ontvangers.
```

### flemish-energy-decree-2009 p-0762a7d99d7c7b4f4bcbe22c (cited by lk-b11cb4b6-6b59-43dc-adea-20e73493e039)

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

### flemish-energy-decree-2009 p-d25ffe046eaa7d3c6fa1f780 (context by lk-b11cb4b6-6b59-43dc-adea-20e73493e039)

```text
§ 2. ...
```

### flemish-energy-decree-2009 p-883643dd6a8a7fb2e7bd4929 (context by lk-b1ba6d21-3858-4423-a87f-ff6061994dda)

```text
§ 3. In afwijking van paragraaf 2 wordt Ev vanaf 31 maart 2017 verminderd met de volgende hoeveelheden:
1° voor de afname tussen 1000 MWh en 20.000 MWh elektriciteit in het jaar n-1 op een bepaald afnamepunt, 47% van die afnameschijf, uitgedrukt in MWh, naar rato van de hoeveelheid elektriciteit die werd afgenomen op het afnamepunt gedurende de periode in het jaar n-1 waarin de betrokken persoon toegangshouder was. Die vermindering geldt alleen voor bedrijfsvestigingen waarvan de hoofdactiviteit behoort tot NACE-BEL 2025 RSZ-code 05 tot en met 33 (industrie en winning van delfstoffen), RSZ-code 46391, RSZ-code 52100 of RSZ-code 52241 en geldt enkel voor bedrijfsvestigingen waarvan hogervermelde RSZ-codes op 31 december van het afnamejaar door de toegangshouder in het toegangsregister zijn geregistreerd. Hiertoe dient de afnemer de betreffende RSZ-code mee te delen aan zijn toegangshouder;
2° voor de afname tussen 20.000 MWh en 100.000 MWh elektriciteit in het jaar n-1 op een bepaald afnamepunt, 80% van die afnameschijf, uitgedrukt in MWh, naar rato van de hoeveelheid elektriciteit die werd afgenomen op het afnamepunt gedurende de periode in het jaar n-1 waarin de betrokken persoon toegangshouder was;
3° voor de afname tussen 100.000 MWh en 250.000 MWh elektriciteit in het jaar n-1 op een bepaald afnamepunt, 80% van die afnameschijf, uitgedrukt in MWh, naar rato van de hoeveelheid elektriciteit die werd afgenomen op het afnamepunt gedurende de periode in het jaar n-1 waarin de betrokken persoon toegangshouder was;
4° voor de afname boven 250.000 MWh elektriciteit in het jaar n-1 op een bepaald afnamepunt, 98% van die afnameschijf, uitgedrukt in MWh, naar rato van de hoeveelheid elektriciteit die werd afgenomen op het afnamepunt gedurende de periode in het jaar n-1 waarin de betrokken persoon toegangshouder was;
5° de hoeveelheid elektriciteit waarvoor grote verbruikers of gegroepeerde verbruikers met een totaal verbruik van meer dan 5 GWh in naam van de certificaatplichtige groenestroomcertificaten hebben ingediend.
De modaliteiten en de te volgen procedure voor de indiening van de groenestroomcertificaten door grote verbruikers of gegroepeerde verbruikers zullen worden bepaald door de Vlaamse Regering.
Het geheel van afnamepunten van afnemers op een op 1 juli 2011 bestaand net dat voldoet aan de criteria van artikel 1.1.3, 56°/2, wordt als één afnamepunt beschouwd.
Het geheel van afnamepunten van afnemers van een na 1 juli 2011 aangelegd net dat voldoet aan de criteria van artikel 1.1.3, 56°/2, wordt als één afnamepunt beschouwd, voor zover het gesloten distributienet is aangesloten op het transmissienet of het plaatselijk vervoersnet van elektriciteit.
In afwijking van het derde en vierde lid wordt het geheel van afnemers die instaan voor het verzorgen van openbaar vervoer niet als één afnamepunt beschouwd.
§ 3/1. In afwijking van paragraaf 2 wordt voor de afnamepunten van stationaire elektriciteitsopslagfaciliteiten die rechtstreeks op het elektriciteitsdistributienet, het plaatselijk vervoernet van elektriciteit of het transmissienet zijn aangesloten en voor zover deze elektriciteitsopslagfaciliteit als enige aangesloten is op dit toegangspunt, de factor Ev, vermeld in paragraaf 2, verminderd met 100% van de hoeveelheid elektriciteit die in n-1 werd afgenomen op het afnamepunt van de betrokken elektriciteitsopslagfaciliteiten en die via het toegangspunt van de betrokken elektriciteitsopslagfaciliteiten gedurende de periode in het jaar n-1 waarvan de certificaatplichtige, vermeld in paragraaf 1, toegangshouder was, terug werd geïnjecteerd in het net.
```

### flemish-energy-decree-2009 p-1b9bf07febef307ac233e18d (cited by lk-b1ba6d21-3858-4423-a87f-ff6061994dda)

```text
§ 4. Het VEKA legt hoogstens eenmaal per twaalf maanden een evaluatie van de quota- en productiedoelstellingen, vermeld in § 2, voor aan de Vlaamse Regering indien :
1° het aantal beschikbare certificaten minder dan 105 % of meer dan 125 % bedraagt van het aantal voor te leggen certificaten;
2° de verhouding tussen het aantal toegekende voor de certificatenverplichting aanvaardbare certificaten en de totale bruto geproduceerde groene stroom meer dan 5 % afwijkt van de verhouding bij de vorige evaluatie;
3° de werkelijke productie per hernieuwbare energiebron meer dan 10 % afwijkt van de subdoelstellingen per hernieuwbare energiebron, vermeld in § 2. In dat geval wordt tevens geëvalueerd welke de oorzaken zijn van die afwijkingen en worden remediërende maatregelen of bijsturing van de subdoelstellingen voorgesteld.
De resultaten van de evaluatie worden door het VEKA publiek gemaakt.
Indien uit deze evaluatie blijkt dat een verwachte daling van het bruto binnenlands elektriciteitsverbruik groter zal zijn dan de verplichte stijging van de doelstelling, vermeld in § 2, doet de Vlaamse Regering een voorstel om de doelstellingen, vermeld in § 2 te verhogen.
Indien Europese verplichtingen aanleiding geven tot een met de in § 2 vermelde doelstellingen niet haalbaar aandeel groene stroom, doet de Vlaamse Regering een voorstel om de doelstellingen, vermeld in § 2, te verhogen.
Indien de Vlaamse Regering certificaten aanvaardt voor groene stroom die niet is geproduceerd in het Vlaamse Gewest, doet de Vlaamse Regering een voorstel om de doelstellingen, vermeld in § 2, te verhogen.
```

### flemish-energy-decree-2009 p-e21e2ce9d5e5c222a032ef91 (context by lk-b1ba6d21-3858-4423-a87f-ff6061994dda)

```text
§ 1. Iedere persoon die in het jaar n-1 geregistreerd stond als toegangshouder in het toegangsregister van een elektriciteitsdistributienetbeheerder, een beheerder van een gesloten distributienet, de beheerder van het plaatselijk vervoernet van elektriciteit of transmissienetbeheerder, op een afnamepunt in het Vlaamse Gewest, en geen netbeheerder is, is verplicht jaarlijks, uiterlijk op 31 oktober van het jaar n, bij de Vlaamse Nutsregulator het aantal warmtekrachtcertificaten in te dienen dat bepaald wordt met toepassing van § 2.
```

### flemish-energy-decree-2009 p-4203c9bf685781684bb463ff (context by lk-b1ba6d21-3858-4423-a87f-ff6061994dda)

```text
§ 2/1. In afwijking van paragraaf 2 wordt Ev vanaf 31 maart 2017 verminderd met de volgende hoeveelheden:
1° voor de afname tussen 1000 MWh en 5000 MWh elektriciteit in het jaar n-1 op een bepaald afnamepunt, 47% van deze afnameschijf, uitgedrukt in MWh, naar rato van de hoeveelheid elektriciteit die werd afgenomen op het afnamepunt gedurende de periode in het jaar n-1 waarin de betrokken persoon toegangshouder was. De vermindering geldt enkel voor bedrijfsvestigingen waarvan de hoofdactiviteit behoort tot NACE-BEL 2025 RSZ-code 05 tot en met 33 (industrie en winning van delfstoffen), RSZ-code 46391 of RSZ-code 52100 of code 52241;
2° voor de afname tussen 5000 MWh en 20.000 MWh elektriciteit in het jaar n-1 op een bepaald afnamepunt, 47% van deze afnameschijf, uitgedrukt in MWh, naar rato van de hoeveelheid elektriciteit die werd afgenomen op het afnamepunt gedurende de periode in het jaar n-1 waarin de betrokken persoon toegangshouder was. De vermindering geldt enkel voor bedrijfsvestigingen waarvan de hoofdactiviteit behoort tot NACE-BEL 2025 RSZ-code 05 tot en met 33 (industrie en winning van delfstoffen), RSZ-code 46391 of RSZ-code 52100 of RSZ-code 52241;
3° voor de afname tussen 20.000 MWh en 100.000 MWh elektriciteit in het jaar n-1 op een bepaald afnamepunt, 50% van deze afnameschijf, uitgedrukt in MWh, naar rato van de hoeveelheid elektriciteit die werd afgenomen op het afnamepunt gedurende de periode in het jaar n-1 waarin de betrokken persoon toegangshouder was;
4° voor de afname tussen 100.000 MWh en 250.000 MWh elektriciteit in het jaar n-1 op een bepaald afnamepunt, 80% van deze afnameschijf, uitgedrukt in MWh, naar rato van de hoeveelheid elektriciteit die werd afgenomen op het afnamepunt gedurende de periode in het jaar n-1 waarin de betrokken persoon toegangshouder was;
5° voor de afname boven 250.000 MWh elektriciteit in het jaar n-1 op een bepaald afnamepunt, 85% van deze afnameschijf, uitgedrukt in MWh, naar rato van de hoeveelheid elektriciteit die werd afgenomen op het afnamepunt gedurende de periode in het jaar n-1 waarin de betrokken persoon toegangshouder was.
Het geheel van afnamepunten van afnemers op een op 1 juli 2011 bestaand net dat voldoet aan de criteria van artikel 1.1.3, 56° /2, wordt als één afnamepunt beschouwd.
Het geheel van afnamepunten van afnemers van een na 1 juli 2011 aangelegd net dat voldoet aan de criteria van artikel 1.1.3, 56° /2, wordt als één afnamepunt beschouwd, voor zover het gesloten distributienet is aangesloten op het transmissienet of het plaatselijke vervoersnet van elektriciteit.
De vermindering zoals bepaald in punt 1° en 2° van het eerste lid geldt enkel voor bedrijfsvestigingen waarvan de hogervermelde RSZ-codes op 31 december van het afnamejaar door de toegangshouder in het toegangsregister zijn opgenomen. Hiertoe dient de afnemer de betreffende RSZ-code mee te delen aan zijn toegangshouder.
§ 2/2. In afwijking van paragraaf 2 wordt voor de afnamepunten van stationaire elektriciteitsopslagfaciliteiten die rechtstreeks aan het elektriciteitsdistributienet, het plaatselijk vervoernet van elektriciteit of het transmissienet zijn aangesloten en voor zover deze elektriciteitsopslagfaciliteit als enige aangesloten is op dit toegangspunt, de factor Ev, vermeld in paragraaf 2, verminderd met 100% van de hoeveelheid elektriciteit die in n-1 werd afgenomen op het afnamepunt van de betrokken elektriciteitsopslagfaciliteiten en die via het toegangspunt van de betrokken elektriciteitsopslagfaciliteiten gedurende de periode in het jaar n-1 waarvan de certificaatplichtige, vermeld in paragraaf 1, toegangshouder was, terug werd geïnjecteerd in het net.
```

### flemish-energy-decree-2009 p-be19ed68e151595c3c2366ea (cited by lk-b1ba6d21-3858-4423-a87f-ff6061994dda)

```text
§ 3. Het VEKA legt hoogstens eenmaal per twaalf maanden een evaluatie van de quotadoelstellingen, vermeld in § 2, voor aan de Vlaamse Regering indien :
1° het aantal beschikbare certificaten minder dan 105 % of meer dan 125 % bedraagt van het aantal voor te leggen certificaten;
2° de verhouding tussen het aantal toegekende voor de certificatenverplichting aanvaardbare certificaten en de gerealiseerde warmte-krachtbesparing meer dan 5 % afwijkt van de verhouding bij de vorige evaluatie.
De resultaten van de evaluatie worden door het VEKA publiek gemaakt.
De Vlaamse Regering kan onder meer op basis van die evaluatie de quotadoelstelling zoals vermeld in dit artikel aanpassen.
```

### flemish-energy-decree-2009 p-364c92f3c44f7c626007c6da (context by lk-b1ba6d21-3858-4423-a87f-ff6061994dda)

```text
§ 1. De Vlaamse Regering bepaalt onder welke voorwaarden de Vlaamse Nutsregulator een garantie van oorsprong toekent aan de eigenaar van een productie-installatie die in het Vlaamse Gewest ligt, of aan de natuurlijke persoon of rechtspersoon die de eigenaar daarvoor heeft aangewezen, voor:
1° elke MWh elektriciteit die in de installatie wordt opgewekt uit hernieuwbare energiebronnen of kwalitatieve warmte-krachtkoppeling;
2° elke MWh gas die in de installatie wordt opgewekt uit hernieuwbare energiebronnen;
3° elke MWh warmte of koude die in de installatie wordt opgewekt uit hernieuwbare energiebronnen.
De Vlaamse Regering kan beslissen om ook garanties van oorsprong toe te laten kennen voor elektriciteit, gas, warmte of koude die is opgewekt uit andere energiebronnen, en voor vloeibare of vaste brandstoffen.
De Vlaamse Nutsregulator kent die garanties van oorsprong toe op basis van de productiewaarden en gegevens die met dat doel worden bezorgd door de instantie die de Vlaamse Regering daarvoor heeft aangewezen.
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

### flemish-energy-decree-2009 p-5ab220046569b68baec21c40 (context by lk-b2a74146-17c5-4711-908f-3c782f02af8d)

```text
§ 1. Voor werken en handelingen aan gebouwen waarvoor met toepassing van artikel 11.1.1, § 1, EPB-eisen gelden, stelt de aangifteplichtige voor de aanvang van de werken en handelingen een verslaggever aan.
Die verslaggever vervult zijn opdracht onafhankelijk, objectief en neutraal ten aanzien van de aangifteplichtige. Tijdens het contact met de aangifteplichtige onthoudt hij zich ervan commerciële voorstellen te doen met betrekking tot energieleveringen aan het gebouw of met betrekking tot de te realiseren maatregelen om te voldoen aan de EPB-eisen. De functie van verslaggever is onverenigbaar met het beroep van aannemer. Ieder mandaat, iedere functie of activiteit, al dan niet bezoldigd, in dienst van een aannemingsbedrijf is dan ook verboden. De verslaggever mag de als onverenigbaar aangemerkte handelingen niet rechtstreeks en evenmin onrechtstreeks of met een tussenpersoon verrichten.
```

### flemish-energy-decree-2009 p-0dd8b0c7c5e81b22011767ca (cited by lk-b2a74146-17c5-4711-908f-3c782f02af8d)

```text
§ 2. Voorafgaand aan de start van de werken dient de verslaggever een berekening te maken met de maatregelen die door de architect en in voorkomend geval, de ontwerper van technische bouwsystemen zijn genomen om de EPB-eisen te halen. De verslaggever maakt de berekening op basis van de materialen en de keuzes die door de architect en de ontwerper van de technische bouwsystemen zijn gemaakt om aan de EPB-eisen te voldoen. De architect en de ontwerper van de technische bouwsystemen zijn ertoe gehouden die gegevens ter beschikking te stellen van de aangifteplichtige en de verslaggever.
Als de berekening aantoont dat het ontworpen gebouw niet zal voldoen aan de EPB-eisen, signaleert de verslaggever dat aan de aangifteplichtige en aan de architect. De verslaggever geeft hen één schriftelijk niet-bindend advies over hoe ze kunnen voldoen aan de EPB-eisen. Hij toont aan welke punten kunnen worden bijgestuurd en bakent de probleemzones af. De aangifteplichtige neemt mede op voorstel van de architect, de uiteindelijke beslissing over de maatregelen om te voldoen aan de EPB-eisen en de eventuele noodzakelijke bijsturingen.
```

### flemish-energy-decree-2009 p-fe25fae5f847acfd06b32048 (context by lk-b2a74146-17c5-4711-908f-3c782f02af8d)

```text
§ 3. In het kader van de toewijzingsprocedure van een aannemingsopdracht bezorgt de opdrachtgever of de architect aan de gecontracteerde aannemers de beschikbare gegevens over het behalen van de EPB-eisen.
```

### flemish-energy-decree-2009 p-676f6c7ad2801aa2cc389340 (context by lk-b2e1f7af-e92b-4290-9cac-ddca7e07993f)

```text
§ 1. De aanleg en het beheer van een privédistributienet is principieel verboden.
```

### flemish-energy-decree-2009 p-73c4159b553688da0b29791b (cited by lk-b2e1f7af-e92b-4290-9cac-ddca7e07993f)

```text
§ 2. In afwijking van paragraaf 1 is de aanleg en het beheer van volgende privédistributienetten toegelaten :
1° privédistributienetten waarbij de distributie van elektriciteit of aardgas een inherent en ondergeschikt karakter heeft ten opzichte van het geheel van diensten die door de beheerder van het privédistributienet aan de achterliggende afnemer worden geleverd, zoals bij garageverhuur, bij verhuur van een studentenkamer, een verblijfplaats in een recreatie- of vakantiepark, een kamer in een rusthuis, de terbeschikkingstelling van een standplaats bij markten, evenementen en kermissen;
2° laadpunten voor voertuigen.
Een privédistributienet kan een openbare weg, waterloop, treinspoor of ander openbaar domein alleen kruisen als hiertoe toestemming van de distributienetbeheerder verkregen is. De netbeheerder beslist over de toestemming binnen een termijn van zestig dagen na ontvangst van de aanvraag. Als de netbeheerder oordeelt dat de toetsing van de aanvraag aan de voorwaarden uit dit hoofdstuk moeilijk tijdig uit te voeren is, dan deelt de netbeheerder aan de aanvrager mee dat de termijn van zestig dagen verlengd wordt tot een termijn van negentig dagen. De verlengingsbeslissing vermeldt de reden of de redenen voor het uitstel.
Als door de aanleg van een privédistributienet het openbaar domein of een gemeenteweg moet worden doorkruist, zijn de procedure en de voorwaarden, vermeld in artikel 4.1.27 en artikel 4.1.28, van overeenkomstige toepassing. De procedure kan door de beheerder van het privédistributienet pas worden aangevat als de toelating van de distributienetbeheerder, vermeld in het tweede lid, verworven is.
```

### flemish-energy-decree-2009 p-e3eaad15925407f74be605a1 (context by lk-b2e1f7af-e92b-4290-9cac-ddca7e07993f)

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

