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
  "seconds": 11.4,
  "detail": "run by the remote factory executor at d0b65b1d25498089b9670a1a98c29195162573c5"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.7,
  "detail": "run by the remote factory executor at d0b65b1d25498089b9670a1a98c29195162573c5"
 }
]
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

## lk-8748ce22-93c8-4aee-b9c3-362b725f28fc

- inputSha256: `c3aa5c2c54b861db48e9a71f28062c682fd8fc98519800d300629f9efd2453ed`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-794cdb4818d644fb950addef (context), flemish-energy-decree-2009/p-e3a5f79baf5c9e7e478f5bfe (cited), flemish-energy-decree-2009/p-9c18a48977803fd916414ca1 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8748ce22-93c8-4aee-b9c3-362b725f28fc","kind":"reference","title":"EPB reporter examination and recognition sanctions","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-e3a5f79baf5c9e7e478f5bfe","versionId":"1540877","versionStart":"2026-03-21","quote":"§ 1. Onverminderd artikel 13.4.7 kan het VEKA verslaggevers die herhaaldelijk fouten maken, verplichten om binnen een door het agentschap vastgestelde termijn te slagen voor een door of namens het agentschap georganiseerd examen. Verslaggevers die binnen deze termijn niet slagen voor dit examen, worden in hun activiteiten geschorst totdat zij alsnog slagen voor het examen."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-e3a5f79baf5c9e7e478f5bfe","versionId":"1540877","versionStart":"2026-03-21","quote":"Het VEKA kan tevens verslaggevers die blijk geven van kennelijke onbekwaamheid, die de erkenningsvoorwaarden niet naleven of die activiteiten uitvoeren die in strijd zijn met de bepalingen van artikel 11.1.6/1, § 1, tweede lid, schorsen in hun activiteiten, vermeld in dit decreet, voor een termijn die het VEKA zelf bepaalt, of de erkenning als verslaggever definitief intrekken. De Vlaamse Regering kan de gevallen bepalen waarbij vooraleer de schorsing van een verslaggever wordt opgeheven, hij dient te slagen voor een door of namens het VEKA georganiseerd examen."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-e3a5f79baf5c9e7e478f5bfe","versionId":"1540877","versionStart":"2026-03-21","quote":"Wanneer de verslaggever een rechtspersoon is, kan het VEKA de sanctie, vermeld in het eerste en tweede lid, opleggen aan één of meer van de natuurlijke personen, vermeld in artikel 1.1.3, 127°."},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-e3a5f79baf5c9e7e478f5bfe","versionId":"1540877","versionStart":"2026-03-21","quote":"De Vlaamse Regering kan bijkomende voorwaarden koppelen aan de opheffing van een schorsing."}],"actor":{"text":"EPB reporters and, for legal-person reporters, specified natural persons.","evidenceIds":["e1"]},"action":{"text":"Article 13.4.7/1 permits VEKA to require repeatedly erring reporters to pass an examination within a set period; failure suspends activities until passing. Manifest incompetence, recognition-condition breaches or specified prohibited activities may lead to suspension or permanent withdrawal of recognition. Additional examination or lifting conditions may apply.","evidenceIds":["e1","e2","e3","e4"]},"limitations":["P1-011 package rq-fa5b756d52c7318f0a36359912d42929. Archived Codex versions beginning 21 March 2026; verify authentic current text and commencement.","Do not apply to ordinary construction contractors; verify recognition conditions, designated individuals and implementing rules.","Independent review required. No executable rule; empty collections do not imply absence."]}
```

## lk-8b77383c-6e1d-43e2-a8db-1705ea7b8b21

- inputSha256: `9943cf2e4ebae57496e29a095c47e8a6c54ee4009edca61cd4337b18e963f364`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-9635a8fa0ba191f566d7932c (context), flemish-energy-decree-2009/p-497edb20c37c846feb0fc88a (cited), flemish-energy-decree-2009/p-fc5712f058a013e3bd118ede (context)

```json
{"schemaVersion":"1.1.0","id":"lk-8b77383c-6e1d-43e2-a8db-1705ea7b8b21","kind":"obligation","title":"Distribution operator tariff proposal submission","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-497edb20c37c846feb0fc88a","versionId":"1540842","versionStart":"2026-03-21","quote":"§ 1. De distributienetbeheerders stellen hun tariefvoorstellen op met inachtneming van de tariefmethodologie en dienen die in bij de Vlaamse Nutsregulator, met inachtneming van de indienings- en goedkeuringsprocedure voor de tariefvoorstellen."}],"actor":{"text":"Distribution network operator","evidenceIds":["e1"]},"action":{"text":"Prepare tariff proposals in accordance with tariff methodology and submit to regulator in accordance with submission and approval procedure.","evidenceIds":["e1"]},"limitations":["Article 4.1.33. assigned blocks 1–1. Verify cross-referenced provisions, actual implementing rules, operative version and actor classification. Historical dates and monetary amounts are not verified current entitlements or sanctions. Delegated authority is not automatic permission.","Archived wording only; independent legal review required. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-8b996ccc-beec-4096-bd5a-190ece17136b

- inputSha256: `dc4b889f94ff063430f8ba699d4addaa21700082e985a30e78b6be01a522d8de`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-49041fa4362dc9863743682a (context), flemish-energy-decree-2009/p-1d65ecf8b3f572f488af298b (cited), flemish-energy-decree-2009/p-19a95751910eb38ac8ff654e (context)

```json
{"schemaVersion":"1.1.0","id":"lk-8b996ccc-beec-4096-bd5a-190ece17136b","kind":"deadline","title":"Historical operating company governance transition","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-1d65ecf8b3f572f488af298b","versionId":"1507479","versionStart":"2025-01-01","versionEnd":"2999-12-31","quote":"De werkmaatschappij past tegen uiterlijk 1 april 2019 de statuten en de samenstelling van haar raad van bestuur aan de voorwaarden, vermeld in artikel 4.1.5/1, aan. Als de werkmaatschappij de statuten of de samenstelling van de raad van bestuur niet aanpast, dan kan de Vlaamse Nutsregulator de toestemming, vermeld in artikel 4.1.5, eerste lid, intrekken."}],"actor":{"text":"Operating company","evidenceIds":["e1"]},"action":{"text":"Adapt articles of association and board composition to referenced conditions; regulator may withdraw consent if not adapted.","evidenceIds":["e1"]},"timing":[{"text":"By 1 April 2019.","evidenceIds":["e1"]}],"limitations":["Article 15.3.5/17. assigned blocks 1–1. Verify cross-referenced provisions, actual implementing rules, operative version and actor classification. Historical dates and monetary amounts are not verified current entitlements or sanctions. Delegated authority is not automatic permission.","Archived wording only; independent legal review required. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-8c72efbb-8322-4a04-a1e9-92b77194d04b

- inputSha256: `efe096422064c52ac8d823530c781475963caa39ebd417dc86e9f3f4e49140f8`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-ad8261f934ec6cc278ea44e9 (context), flemish-energy-decree-2009/p-c6cf87c17d29888d8de1e246 (cited), flemish-energy-decree-2009/p-06a1aecf56c833c4b42cc6e3 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-8c72efbb-8322-4a04-a1e9-92b77194d04b","kind":"reference","title":"VEKA grant database purposes and identifiers","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-c6cf87c17d29888d8de1e246","versionId":"1499898","versionStart":"2024-04-19","quote":"§ 1. Het VEKA houdt een databank voor premies en subsidies bij. In die databank worden gegevens bewaard en verwerkt die noodzakelijk zijn voor de voorbereiding, ondersteuning, monitoring en evaluatie van het Vlaamse energie- en klimaatbeleid, voor de aanvraag, toekenning of weigering, uitbetaling en terugvordering van de door of krachtens dit decreet ingevoerde premies en subsidies, voor de correcte toepassing van de voorschriften die op die premies en subsidies van toepassing zijn, voor het voorkomen, detecteren en vaststellen van energiefraude, en om te voldoen aan de rapporteringsverplichtingen die op de diensten van de Vlaamse overheid rusten. Die gegevens omvatten persoons- en identificatiegegevens van natuurlijke personen en rechtspersonen die een dergelijke premie of subsidie aanvragen of hebben aangevraagd, en gegevens over de investeringen waarvoor een premie of subsidie werd aangevraagd en verkregen. De Vlaamse Regering bepaalt binnen die grenzen welke gegevens van welke natuurlijke personen en rechtspersonen in de databank worden bijgehouden, verwerkt, doorgestuurd en opgenomen. Voor de unieke identificatie van de betrokkene kan het ondernemingsnummer, het rijksregisternummer of het BIS-nummer opgevraagd en verwerkt worden in het kader van de behandeling van premie- of subsidieaanvragen."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-c6cf87c17d29888d8de1e246","versionId":"1499898","versionStart":"2024-04-19","quote":"De databank, vermeld in het eerste lid, heeft de volgende doelstellingen:"},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-c6cf87c17d29888d8de1e246","versionId":"1499898","versionStart":"2024-04-19","quote":"1° de voorbereiding en uitvoering van het Vlaamse energie- en klimaatbeleid ondersteunen, en dat beleid monitoren en evalueren;"},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-c6cf87c17d29888d8de1e246","versionId":"1499898","versionStart":"2024-04-19","quote":"2° voldoen aan de rapporteringsvereisten voor energie en klimaat die in de federale, gewestelijke en Europese regelgeving zijn opgenomen;"},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-c6cf87c17d29888d8de1e246","versionId":"1499898","versionStart":"2024-04-19","quote":"3° de Vlaamse en Europese doelstellingen voor energie- en klimaatbeleid monitoren;"},{"id":"e6","sourceId":"flemish-energy-decree-2009","passageId":"p-c6cf87c17d29888d8de1e246","versionId":"1499898","versionStart":"2024-04-19","quote":"4° data over energie en klimaat voor communicatie en sensibilisering ter beschikking stellen;"},{"id":"e7","sourceId":"flemish-energy-decree-2009","passageId":"p-c6cf87c17d29888d8de1e246","versionId":"1499898","versionStart":"2024-04-19","quote":"5° data aanleveren voor beleidsmatig wetenschappelijk onderzoek rond energie en klimaat;"},{"id":"e8","sourceId":"flemish-energy-decree-2009","passageId":"p-c6cf87c17d29888d8de1e246","versionId":"1499898","versionStart":"2024-04-19","quote":"6° informatie ter beschikking stellen om informatievragen rond energie, klimaat, premies en subsidies te beantwoorden;"},{"id":"e9","sourceId":"flemish-energy-decree-2009","passageId":"p-c6cf87c17d29888d8de1e246","versionId":"1499898","versionStart":"2024-04-19","quote":"7° aangevraagde en toegekende premies en subsidies controleren;"},{"id":"e10","sourceId":"flemish-energy-decree-2009","passageId":"p-c6cf87c17d29888d8de1e246","versionId":"1499898","versionStart":"2024-04-19","quote":"8° informatie ter beschikking stellen om natuurlijke personen en rechtspersonen actief te kunnen informeren over premies en subsidies;"},{"id":"e11","sourceId":"flemish-energy-decree-2009","passageId":"p-c6cf87c17d29888d8de1e246","versionId":"1499898","versionStart":"2024-04-19","quote":"9° energiefraude opsporen en detecteren."}],"actor":{"text":"VEKA and Flemish Government","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11"]},"action":{"text":"Maintain grant and subsidy database for specified policy, administration, reporting, monitoring, research and anti-fraud purposes; process necessary applicant and investment data within delegated scope.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11"]},"limitations":["Article 12.4.1 §1. Unique identification may use enterprise, national register or BIS number for grant processing; not a general right for Flie to collect those identifiers.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-8dadbdbb-cb05-4d31-8e17-d3d24bed622a

- inputSha256: `d12bf6367ce16638edaa336e965da3dec074a2a8d452c9e0af5f8d0dab4fceaa`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-c6cf87c17d29888d8de1e246 (context), flemish-energy-decree-2009/p-06a1aecf56c833c4b42cc6e3 (cited), flemish-energy-decree-2009/p-ec3a77efd7707ea570e9674e (context)

```json
{"schemaVersion":"1.1.0","id":"lk-8dadbdbb-cb05-4d31-8e17-d3d24bed622a","kind":"reference","title":"Restricted access to VEKA grant database","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-06a1aecf56c833c4b42cc6e3","versionId":"1499898","versionStart":"2024-04-19","quote":"§ 2. De gegevens in de databank voor premies en subsidies zijn alleen toegankelijk voor het VEKA, het Departement Financiën en Begroting, Wonen in Vlaanderen, de netbeheerders of hun werkmaatschappij en de transmissienetbeheerder. De Vlaamse Regering kan nadere voorwaarden bepalen waaronder de gegevens aan die instanties kunnen worden vrijgegeven, en kan de voorwaarden voor de toegang, de verkrijging en het gebruik van de verwerkte gegevens vastleggen. Ze bepaalt ook de algemene organisatorische en technische maatregelen die genomen moeten worden om de kwaliteit, de vertrouwelijkheid en de veiligheid van de gegevens te garanderen."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-06a1aecf56c833c4b42cc6e3","versionId":"1499898","versionStart":"2024-04-19","quote":"Het VEKA is de verwerkingsverantwoordelijke, vermeld in artikel 4, 7), van de algemene verordening gegevensbescherming."}],"actor":{"text":"VEKA and specified authorised institutions","evidenceIds":["e1","e2"]},"action":{"text":"Restrict access to VEKA, Department of Finance and Budget, Wonen in Vlaanderen, network operators or their operating company and transmission operator; Government may specify disclosure, access and use conditions and security measures.","evidenceIds":["e1","e2"]},"limitations":["Article 12.4.1 §2. VEKA is GDPR controller; no access right for Flie inferred.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-8e74bb9e-e70a-43a8-89cd-f44953988dba

- inputSha256: `d8ff0c4e28aaff169cb7a9a9174c4c80a0d93c5919d9529ecea815bbdaaa5a0a`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-4baca40bc815c9d976cf0f70 (context), flemish-energy-decree-2009/p-6834ae291b8589a718e20226 (cited), flemish-energy-decree-2009/p-8277957a6daaefe2d05395e3 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-8e74bb9e-e70a-43a8-89cd-f44953988dba","kind":"obligation","title":"Flemish distribution network tariff disclosure and calculation module","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-6834ae291b8589a718e20226","versionId":"1540842","versionStart":"2026-03-21","quote":"De distributienetbeheerders delen zo spoedig mogelijk aan hun toegangshouders de tarieven mee die ze moeten toepassen en stellen ze ter beschikking van alle personen die hierom verzoeken."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-6834ae291b8589a718e20226","versionId":"1540842","versionStart":"2026-03-21","quote":"Ze publiceren die tarieven ook zo spoedig mogelijk op hun website, samen met een berekeningsmodule die de praktische toepassing ervan preciseert."}],"actor":{"text":"Distribution network operators.","evidenceIds":["e1"]},"action":{"text":"Article 4.1.33(6) requires prompt communication of applicable tariffs to access holders and availability to all requesters, plus prompt online publication with a calculation module specifying practical application.","evidenceIds":["e1","e2"]},"limitations":["P1-011 package rq-f2ece3b5471b70290ab4e27ed2907510; archived Codex versions beginning 21 March 2026, as indexed. Verify authentic, current version and special implementing provisions.","No fixed publication deadline inferred from 'as soon as possible'. This is a network-operator obligation, not a requirement for every construction firm to publish energy tariffs.","Independent review required. No executable rule; empty collections do not imply absence."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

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

### flemish-energy-decree-2009 p-794cdb4818d644fb950addef (context by lk-8748ce22-93c8-4aee-b9c3-362b725f28fc)

```text
§ 5. Als een overtreding van de verplichting, vermeld in paragraaf 3, eerste lid, of in paragraaf 4, eerste en tweede lid, wordt vastgesteld, maant het VEKA de verslaggever aan om binnen een vastgestelde termijn de verplichting na te leven. Als de verslaggever bij het verstrijken van die termijn in gebreke blijft, legt het VEKA een administratieve geldboete van 500 euro op voor elke nieuwe EPB-aangifte die niet of te laat is ingediend. Het VEKA legt ook een nieuwe termijn vast waarin de betreffende verplichting moet worden nageleefd.
Als de verslaggever bij het verstrijken van de termijn, vermeld in het eerste lid, in fine, in gebreke blijft, legt het VEKA de verslaggever een administratieve geldboete op in de vorm van een dwangsom. Die bedraagt 10 euro per dag dat de termijn, vermeld in het eerste lid, wordt overschreden.
```

### flemish-energy-decree-2009 p-e3a5f79baf5c9e7e478f5bfe (cited by lk-8748ce22-93c8-4aee-b9c3-362b725f28fc)

```text
§ 1. Onverminderd artikel 13.4.7 kan het VEKA verslaggevers die herhaaldelijk fouten maken, verplichten om binnen een door het agentschap vastgestelde termijn te slagen voor een door of namens het agentschap georganiseerd examen. Verslaggevers die binnen deze termijn niet slagen voor dit examen, worden in hun activiteiten geschorst totdat zij alsnog slagen voor het examen.
Het VEKA kan tevens verslaggevers die blijk geven van kennelijke onbekwaamheid, die de erkenningsvoorwaarden niet naleven of die activiteiten uitvoeren die in strijd zijn met de bepalingen van artikel 11.1.6/1, § 1, tweede lid, schorsen in hun activiteiten, vermeld in dit decreet, voor een termijn die het VEKA zelf bepaalt, of de erkenning als verslaggever definitief intrekken. De Vlaamse Regering kan de gevallen bepalen waarbij vooraleer de schorsing van een verslaggever wordt opgeheven, hij dient te slagen voor een door of namens het VEKA georganiseerd examen.
Wanneer de verslaggever een rechtspersoon is, kan het VEKA de sanctie, vermeld in het eerste en tweede lid, opleggen aan één of meer van de natuurlijke personen, vermeld in artikel 1.1.3, 127°.
De Vlaamse Regering kan bijkomende voorwaarden koppelen aan de opheffing van een schorsing.
```

### flemish-energy-decree-2009 p-9c18a48977803fd916414ca1 (context by lk-8748ce22-93c8-4aee-b9c3-362b725f28fc)

```text
§ 2. Binnen een termijn van dertig dagen na de betekening van de beslissing van het VEKA, kan de betrokken verslaggever bij wege van aangetekend schrijven met ontvangstbewijs beroep aantekenen bij de minister. De verslaggever kan vragen om gehoord te worden.
De minister of zijn gemachtigde neemt een beslissing binnen een termijn van dertig dagen, die ingaat op de dag waarop het beroep is ontvangen.
Als de minister of zijn gemachtigde zijn beslissing niet heeft betekend binnen de in het vorige lid bepaalde termijn, wordt ervan uitgegaan dat het beroep werd ingewilligd.
```

### flemish-energy-decree-2009 p-9635a8fa0ba191f566d7932c (context by lk-8b77383c-6e1d-43e2-a8db-1705ea7b8b21)

```text
§ 5. De Vlaamse Nutsregulator heeft de mogelijkheid om de tariefmethodologie gedurende de reguleringsperiode op elk moment en in afwijking van de termijnen, vermeld in paragraaf 1 en 2, op eigen initiatief te wijzigen.
```

### flemish-energy-decree-2009 p-497edb20c37c846feb0fc88a (cited by lk-8b77383c-6e1d-43e2-a8db-1705ea7b8b21)

```text
§ 1. De distributienetbeheerders stellen hun tariefvoorstellen op met inachtneming van de tariefmethodologie en dienen die in bij de Vlaamse Nutsregulator, met inachtneming van de indienings- en goedkeuringsprocedure voor de tariefvoorstellen.
```

### flemish-energy-decree-2009 p-fc5712f058a013e3bd118ede (context by lk-8b77383c-6e1d-43e2-a8db-1705ea7b8b21)

```text
§ 2. De Vlaamse Nutsregulator onderzoekt het tariefvoorstel, beslist over de goedkeuring ervan en deelt zijn gemotiveerde beslissing mee aan de distributienetbeheerder met inachtneming van de indienings- en goedkeuringsprocedure voor de tariefvoorstellen.
```

### flemish-energy-decree-2009 p-49041fa4362dc9863743682a (context by lk-8b996ccc-beec-4096-bd5a-190ece17136b)

```text
De leveranciers die actief zijn in het Vlaamse Gewest en die op de dag van inwerkingtreding van artikel 4.3.1, § 1, eerste lid, van dit decreet, zoals gewijzigd bij het decreet van 26 april 2019 tot wijziging van het Energiedecreet van 8 mei 2009, wat betreft de uitrol van digitale meters en tot wijziging van artikel 7.1.1, 7.1.2 en 7.1.5 van hetzelfde decreet, nog geen leveringsvergunning van de Vlaamse Nutsregulator zouden hebben, krijgen bij wijze van overgangsregeling zes maanden de tijd vanaf de dag van inwerkingtreding van voormeld artikel om een leveringsvergunning van de Vlaamse Nutsregulator te verkrijgen.
```

### flemish-energy-decree-2009 p-1d65ecf8b3f572f488af298b (cited by lk-8b996ccc-beec-4096-bd5a-190ece17136b)

```text
De werkmaatschappij past tegen uiterlijk 1 april 2019 de statuten en de samenstelling van haar raad van bestuur aan de voorwaarden, vermeld in artikel 4.1.5/1, aan. Als de werkmaatschappij de statuten of de samenstelling van de raad van bestuur niet aanpast, dan kan de Vlaamse Nutsregulator de toestemming, vermeld in artikel 4.1.5, eerste lid, intrekken.
```

### flemish-energy-decree-2009 p-19a95751910eb38ac8ff654e (context by lk-8b996ccc-beec-4096-bd5a-190ece17136b)

```text
§1. In afwijking van artikel 4.1.1, eerste lid, hebben de distributienetbeheerders tot 1 september 2023 de tijd om te voldoen aan de voorwaarden, vermeld in artikel 4.1.1, eerste lid. De distributienetbeheerders bezorgen de Vlaamse Nutsregulator uiterlijk op 1 september 2023 het bewijs dat ze voldoen aan de voorwaarden, vermeld in artikel 4.1.1, eerste lid.
In afwijking van het eerste lid heeft een distributienetbeheerder tot 1 januari 2025 de tijd om te voldoen aan de voorwaarden, vermeld in artikel 4.1.1, eerste lid, op voorwaarde dat hij voor 1 september 2023 aan de Vlaamse Nutsregulator het bewijs bezorgt dat het bevoegde orgaan de onomkeerbare beslissing heeft genomen om alle nodige rechtshandelingen te stellen die resulteren in de naleving van die voor- waarden.
De Vlaamse Nutsregulator doet conform de procedure die de Vlaamse Regering volgens artikel 4.1.4 heeft vastgesteld, waar dat nodig is, een nieuwe aanwijzing als distributienetbeheerder of wijzigt de bestaande aanwijzing als distributienetbeheerder.
```

### flemish-energy-decree-2009 p-ad8261f934ec6cc278ea44e9 (context by lk-8c72efbb-8322-4a04-a1e9-92b77194d04b)

```text
§ 3. Om rekening te houden met de heffingen die hem niet volledig gestort zouden worden door afnemers, mag elke toegangshouder een forfait van 0,5 procent afhouden van de heffingen die in rekening worden gebracht op de afrekeningsfacturen en slotfacturen.
Bij de jaarlijkse afsluiting van de rekeningen, uiterlijk zes maanden later, deelt de toegangshouder aan de Vlaamse Belastingdienst het bedrag van de boekhoudkundig geregistreerde niet-invorderbare schuldvorderingen van de heffing mee dat betrekking heeft op de leveringen onderworpen aan deze heffing.
Als het totaal bedrag van de niet-invorderbare schuldvorderingen hoger is dan het jaarlijks bedrag van het forfait bedoeld in het eerste lid, wordt het verschil door de toegangshouder in mindering gebracht van het bedrag van de heffing dat de toegangshouder op de volgende vervaldatum moet storten.
Als het totaal bedrag van de niet-invorderbare schuldvorderingen lager is dan het jaarlijks bedrag van het forfait bedoeld in het eerste lid, wordt het verschil door de toegangshouder opgeteld bij het bedrag van de heffing dat de toegangshouder op de volgende vervaldatum moet storten.
```

### flemish-energy-decree-2009 p-c6cf87c17d29888d8de1e246 (cited by lk-8c72efbb-8322-4a04-a1e9-92b77194d04b, lk-8dadbdbb-cb05-4d31-8e17-d3d24bed622a)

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

### flemish-energy-decree-2009 p-06a1aecf56c833c4b42cc6e3 (cited by lk-8c72efbb-8322-4a04-a1e9-92b77194d04b, lk-8dadbdbb-cb05-4d31-8e17-d3d24bed622a)

```text
§ 2. De gegevens in de databank voor premies en subsidies zijn alleen toegankelijk voor het VEKA, het Departement Financiën en Begroting, Wonen in Vlaanderen, de netbeheerders of hun werkmaatschappij en de transmissienetbeheerder. De Vlaamse Regering kan nadere voorwaarden bepalen waaronder de gegevens aan die instanties kunnen worden vrijgegeven, en kan de voorwaarden voor de toegang, de verkrijging en het gebruik van de verwerkte gegevens vastleggen. Ze bepaalt ook de algemene organisatorische en technische maatregelen die genomen moeten worden om de kwaliteit, de vertrouwelijkheid en de veiligheid van de gegevens te garanderen.
Het VEKA is de verwerkingsverantwoordelijke, vermeld in artikel 4, 7), van de algemene verordening gegevensbescherming.
```

### flemish-energy-decree-2009 p-ec3a77efd7707ea570e9674e (context by lk-8dadbdbb-cb05-4d31-8e17-d3d24bed622a)

```text
§ 3. Het VEKA kan voor statistische en wetenschappelijke doeleinden geanonimiseerde gegevens uit de databank voor premies en subsidies ter beschikking stellen van belanghebbende instanties. Het VEKA bepaalt onder welke voorwaarden die gegevens mogen worden gebruikt.
```

### flemish-energy-decree-2009 p-4baca40bc815c9d976cf0f70 (context by lk-8e74bb9e-e70a-43a8-89cd-f44953988dba)

```text
§ 5. Met inachtneming van de vertrouwelijkheid van informatie met een persoonlijk karakter of van commercieel gevoelige informatie met betrekking tot de distributienetbeheerders, leveranciers of de netgebruikers publiceert de Vlaamse Nutsregulator op zijn website, op een transparante wijze, de stand van zaken van de goedkeuringsprocedure van de tariefvoorstellen, de ontwerpen van tarifaire beslissingen en, in voorkomend geval, de goedgekeurde tariefvoorstellen die de distributienetbeheerders hebben ingediend.
De Vlaamse Nutsregulator publiceert de tarieven en hun motivering binnen drie werkdagen na hun goedkeuring op zijn website. De Vlaamse Nutsregulator houdt rekening met een redelijke implementatietermijn voor de leveranciers.
```

### flemish-energy-decree-2009 p-6834ae291b8589a718e20226 (cited by lk-8e74bb9e-e70a-43a8-89cd-f44953988dba)

```text
§ 6. De distributienetbeheerders delen zo spoedig mogelijk aan hun toegangshouders de tarieven mee die ze moeten toepassen en stellen ze ter beschikking van alle personen die hierom verzoeken. Ze publiceren die tarieven ook zo spoedig mogelijk op hun website, samen met een berekeningsmodule die de praktische toepassing ervan preciseert.
```

### flemish-energy-decree-2009 p-8277957a6daaefe2d05395e3 (context by lk-8e74bb9e-e70a-43a8-89cd-f44953988dba)

```text
§ 1. Achterliggende netgebruikers hebben recht op toegang tot een gesloten distributienet voor de afname en injectie van elektriciteit of aardgas.
De technische reglementen bepalen wie door de toegangsgerechtigden, bedoeld in het voorgaande lid, als toegangshouder op een toegangspunt aangeduid kan worden. Op elk toegangspunt kan zowel voor de afname als voor de injectie telkens slechts één toegangshouder worden aangeduid.
```

