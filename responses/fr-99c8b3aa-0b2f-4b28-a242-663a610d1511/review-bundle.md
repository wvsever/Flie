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
  "seconds": 7.6,
  "detail": "run by the remote factory executor at ba42364e2780b2ffd89c926cdce40ed4a8d3ce45"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 2.3,
  "detail": "run by the remote factory executor at ba42364e2780b2ffd89c926cdce40ed4a8d3ce45"
 }
]
```

## lk-42232b72-8cac-4a4b-a0f8-6d76d4e5f6a7

- inputSha256: `91086f89fe4a9b2376b060b1b1a72abd1c89fe12944f17b04312ad395037cdb9`
- dependencyDigests: `{}`
- passages: p-ff72407916100d19db0fa09e (context), p-42232b728cac8a4be0f86d76 (cited), p-02183b57d97204c6c5b205ac (context)

```json
{"schemaVersion":"1.1.0","id":"lk-42232b72-8cac-4a4b-a0f8-6d76d4e5f6a7","kind":"financial","title":"Historical tariff compensation premium one per EAN","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-42232b728cac8a4be0f86d76","versionId":"1449251","versionStart":"2022-07-01","quote":"§ 6. De premie, vermeld in paragraaf 1, wordt berekend per EAN-nummer, rekening houdende met artikel 7.13.1, eerste lid. De premie kan per EAN-nummer maar één keer worden toegekend."}],"actor":{"text":"Eligible claimant under article 6.4.2 premium","evidenceIds":["e1"]},"action":{"text":"Premium calculated and awarded only once per EAN number","evidenceIds":["e1"]},"limitations":["Archived article 6.4.2., publisher version 1449251; start metadata 2022-07-01T00:00:00, end metadata unknown. Dates are not a current applicability conclusion.","Proposed reading only. Independent review, operative dates, cross-references, implementing instruments and authentic publication must be checked before use as a rule.","Historical application window ended; calculation tables not validated."]}
```

## lk-423535d3-5efd-4618-af7b-01ccc3d4e5f6

- inputSha256: `d00af95d6bd7d641a931e5a21019517eb37d50f83af4eac208c7cea2c736190e`
- dependencyDigests: `{}`
- passages: p-53f324a0dac107b847d713ad (context), p-423535d35efda6188f7b01cc (cited), p-69297d33c7b22397b5547641 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-423535d3-5efd-4618-af7b-01ccc3d4e5f6","kind":"threshold","title":"Archived renewable energy requirement for new EPN units","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-423535d35efda6188f7b01cc","versionId":"1454275","versionStart":"2023-01-01","quote":"Nieuw op te richten EPN-eenheden halen door middel van een of meer van de systemen, vermeld in artikel 9.1.12/2, minimaal:"},{"id":"e2","sourceId":"flemish-energy-decree-2010","passageId":"p-423535d35efda6188f7b01cc","versionId":"1454275","versionStart":"2023-01-01","quote":"1° 10 kWh/jaar energie per m² bruikbare vloeroppervlakte uit hernieuwbare energiebronnen, als de melding gedaan wordt of de stedenbouwkundige vergunning of de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 maart 2017;"},{"id":"e3","sourceId":"flemish-energy-decree-2010","passageId":"p-423535d35efda6188f7b01cc","versionId":"1454275","versionStart":"2023-01-01","quote":"2° 15 kWh/jaar energie per m² bruikbare vloeroppervlakte uit hernieuwbare energiebronnen, als de melding gedaan wordt of de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2018."},{"id":"e4","sourceId":"flemish-energy-decree-2010","passageId":"p-423535d35efda6188f7b01cc","versionId":"1454275","versionStart":"2023-01-01","quote":"Systemen die geïnstalleerd zijn in dergelijke gebouwen, hoeven niet te voldoen aan de voorwaarden vermeld in 9.1.12/2, eerste lid, 1°, b en c, 2°, b, 3°, a en 4°, a."},{"id":"e5","sourceId":"flemish-energy-decree-2010","passageId":"p-423535d35efda6188f7b01cc","versionId":"1454275","versionStart":"2023-01-01","quote":"In afwijking van het tweede lid, behalen nieuw op te richten EPN-eenheden, waarvoor de melding gedaan wordt of de stedenbouwkundige vergunning of de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2018 minimaal 15 kWh/jaar energie per m2 bruikbare vloeroppervlakte van de EPN-eenheid uit hernieuwbare energiebronnen door middel van een of meerdere van de systemen, vermeld in het eerste lid of wordt de volledige bruto energiebehoefte voor ruimteverwarming gedekt door middel van een of meerdere van de systemen, vermeld in 9.1.12/2, eerste lid, 3° en 4° of vermeld in het eerste lid, 5°, waarvan de warmte minstens voor 100% uit hernieuwbare energiebronnen wordt geproduceerd."},{"id":"e6","sourceId":"flemish-energy-decree-2010","passageId":"p-423535d35efda6188f7b01cc","versionId":"1454275","versionStart":"2023-01-01","quote":"In afwijking van het tweede lid, behalen nieuw op te richten EPN-eenheden, waarvoor de melding gedaan wordt of de stedenbouwkundige vergunning of de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2019 minimaal 20 kWh/jaar energie per m2 bruikbare vloeroppervlakte van de EPN-eenheid uit hernieuwbare energiebronnen door middel van een of meerdere van de systemen, vermeld in het eerste lid of wordt de volledige bruto energiebehoefte voor ruimteverwarming gedekt door middel van een of meerdere van de systemen, vermeld in 9.1.12/2, eerste lid, 3° en 4° of vermeld in het eerste lid, 5°, waarvan de warmte voor 100 % uit hernieuwbare energiebronnen wordt geproduceerd."},{"id":"e7","sourceId":"flemish-energy-decree-2010","passageId":"p-423535d35efda6188f7b01cc","versionId":"1454275","versionStart":"2023-01-01","quote":"In afwijking van het tweede lid, behalen nieuw op te richten EPN-eenheden, waarvoor de melding gedaan wordt of waarvoor de stedenbouwkundige vergunning of de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2023 minimaal 35 kWh/jaar energie per m2 bruikbare vloeroppervlakte van de EPN-eenheid uit hernieuwbare energiebronnen door middel van een of meer van de systemen, vermeld in het eerste lid of wordt de volledige bruto energiebehoefte voor ruimteverwarming en warm tapwater voor baden en douches gedekt door middel van een of meer van de systemen, vermeld in artikel 9.1.12/2, eerste lid, 3° en 4° of een energie-efficiënte stadsverwarming, vermeld in artikel 1.1.1, § 2, 32° /1, a), b) of c)."},{"id":"e8","sourceId":"flemish-energy-decree-2010","passageId":"p-423535d35efda6188f7b01cc","versionId":"1454275","versionStart":"2023-01-01","quote":"In afwijking van het tweede lid, behalen nieuw op te richten EPN-eenheden, waarvoor de melding gedaan wordt of waarvoor de stedenbouwkundige vergunning of de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2025 minimaal 20 kWh/jaar energie per m2 bruikbare vloeroppervlakte van de EPN-eenheid uit hernieuwbare energiebronnen door middel van een of meerdere van de systemen, vermeld artikel 9.1.12/2, eerste lid, 1° en 2°."},{"id":"e9","sourceId":"flemish-energy-decree-2010","passageId":"p-423535d35efda6188f7b01cc","versionId":"1454275","versionStart":"2023-01-01","quote":"In afwijking van het vijfde en het zesde lid, voldoet een participant, vermeld in artikel 9.1.12/2, eerste lid, 6°, aan de voorwaarden als hij door middel van een of meer van de systemen, vermeld in het eerste lid:"},{"id":"e10","sourceId":"flemish-energy-decree-2010","passageId":"p-423535d35efda6188f7b01cc","versionId":"1454275","versionStart":"2023-01-01","quote":"a) minimaal 45 kWh/jaar energie per m2 bruikbare vloeroppervlakte van de EPN-eenheid uit hernieuwbare energiebronnen behaalt, en dit als de melding gedaan wordt of de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2023;"},{"id":"e11","sourceId":"flemish-energy-decree-2010","passageId":"p-423535d35efda6188f7b01cc","versionId":"1454275","versionStart":"2023-01-01","quote":"b) minimaal 30 kWh/jaar energie per m2 bruikbare vloeroppervlakte van de EPN-eenheid uit hernieuwbare energiebronnen behaalt, en dit als de melding gedaan wordt of de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2025."},{"id":"e12","sourceId":"flemish-energy-decree-2010","passageId":"p-423535d35efda6188f7b01cc","versionId":"1454275","versionStart":"2023-01-01","quote":"In afwijking van het tweede lid tot en met het zesde lid gelden voor een nieuw op te richten EPN-eenheid geen eisen op het vlak van het aandeel hernieuwbare energie als ze aan al de volgende voorwaarden voldoet :"},{"id":"e13","sourceId":"flemish-energy-decree-2010","passageId":"p-423535d35efda6188f7b01cc","versionId":"1454275","versionStart":"2023-01-01","quote":"1° de EPN-eenheid heeft een beschermd volume dat kleiner is dan 800 m3;"},{"id":"e14","sourceId":"flemish-energy-decree-2010","passageId":"p-423535d35efda6188f7b01cc","versionId":"1454275","versionStart":"2023-01-01","quote":"2° de EPN-eenheid maakt deel uit van een industrieel gebouw of een niet voor bewoning bestemd landbouwgebouw;"},{"id":"e15","sourceId":"flemish-energy-decree-2010","passageId":"p-423535d35efda6188f7b01cc","versionId":"1454275","versionStart":"2023-01-01","quote":"3° alle EPN-eenheden samen omvatten ten hoogste 40 % van het totale beschermde volume."}],"actor":{"text":"Party responsible for new EPN unit EPB compliance","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"Meet the permit-date-specific renewable-energy requirement through qualifying systems or an expressly permitted alternative route.","evidenceIds":["e1","e2","e3","e5","e6","e7","e8"]},"conditions":[{"text":"New EPN unit; select the applicable notification or permit-application cohort and eligible systems.","evidenceIds":["e1","e2","e3","e5","e6","e7","e8"]}],"exceptions":[{"text":"For the 2018 and 2019 cohorts the specified alternative is full gross space-heating demand covered by the referenced systems producing 100% renewable heat; for the 2023 cohort the alternative covers space heating and hot tap water for baths and showers through the specified systems or eligible efficient district heating.","evidenceIds":["e5","e6","e7"]},{"text":"The stated exemption from the second through sixth paragraphs requires all three conditions: EPN protected volume below 800 m³, location within an industrial or non-residential agricultural building, and combined EPN protected volume at most 40% of total protected volume.","evidenceIds":["e12","e13","e14","e15"]}],"quantities":[{"text":"Standard minimum per m² useful floor area annually: 10 kWh from 1 March 2017, 15 kWh from 1 January 2018, 20 kWh from 1 January 2019, 35 kWh from 1 January 2023, 20 kWh from 1 January 2025 (solar thermal or photovoltaic systems for the latter cohort).","evidenceIds":["e2","e3","e5","e6","e7","e8"]},{"text":"Specified participation route: 45 kWh/m²/year from 1 January 2023 and 30 kWh/m²/year from 1 January 2025.","evidenceIds":["e9","e10","e11"]}],"limitations":["Archived article 9.1.12/3., publisher version 1454275; start metadata 2023-01-01T00:00:00, end metadata unknown. Dates are not a current applicability conclusion.","Proposed reading only. Independent review, operative dates, cross-references, implementing instruments and authentic publication must be checked before use as a rule.","The archived article already includes later permit cohorts; do not infer that its publisher version start is the permit trigger. Article 9.1.12/2 system conditions and cohort-specific derogations, annex VI, participation calculation and public office/school early trigger (§2) require further contextual assessment. No executable threshold is approved."]}
```

## lk-457de112-1298-4c75-a50d-a413d4e5f6a7

- inputSha256: `2bb7a6752642ff9251de7a9f6dd74589e8ceed9e71dfef07b85c998161fa9517`
- dependencyDigests: `{}`
- passages: p-2ccf0f2c11504991d30384d6 (context), p-457de11212980c75a50da413 (cited), p-06f4d578e3d588ce1f8c0c03 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-457de112-1298-4c75-a50d-a413d4e5f6a7","kind":"threshold","title":"Renewable electricity guarantees of origin capacity and injection","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-457de11212980c75a50da413","versionId":"1424854","versionStart":"2021-06-07","quote":"Installaties die elektriciteit opwekken uit een hernieuwbare energiebron komen alleen in aanmerking voor toekenning van garanties van oorsprong als ze een nominaal elektrisch vermogen van meer dan 10 kW hebben."},{"id":"e2","sourceId":"flemish-energy-decree-2010","passageId":"p-457de11212980c75a50da413","versionId":"1424854","versionStart":"2021-06-07","quote":"Alleen elektriciteit die wordt geïnjecteerd in een distributienet, een plaatselijk vervoernet, een transmissienet of een gesloten distributienet met vrije leverancierskeuze, kan in aanmerking genomen worden voor de toekenning van verhandelbare garanties van oorsprong."}],"actor":{"text":"Renewable electricity installation","evidenceIds":["e1","e2"]},"action":{"text":"Meet nominal electrical capacity and injection requirements for tradable guarantees of origin","evidenceIds":["e1","e2"]},"conditions":[{"text":"Tradable guarantees require electricity injected into one of the enumerated networks, including closed distribution network with free choice of supplier.","evidenceIds":["e1","e2"]}],"quantities":[{"text":"Nominal electrical power above 10 kW.","evidenceIds":["e1","e2"]}],"limitations":["Archived article 6.2/3.10, publisher version 1424854; start metadata 2021-06-07T00:00:00, end metadata unknown. Dates are not a current applicability conclusion.","Proposed reading only. Independent review, operative dates, cross-references, implementing instruments and authentic publication must be checked before use as a rule."]}
```

## lk-465c017f-1980-4e1d-a92b-e997d4e5f6a7

- inputSha256: `a67c5408e73bc3b6e0c701ad2cc69aa534431c245a8a109575872bfa01df0e45`
- dependencyDigests: `{}`
- passages: p-d77421497db415458a5338e6 (context), p-465c017f19807e1d792be997 (cited), p-fb5b5103d5bcc98126da7a10 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-465c017f-1980-4e1d-a92b-e997d4e5f6a7","kind":"deadline","title":"Historical digital meter rollout milestone","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-465c017f19807e1d792be997","versionId":"1403952","versionStart":"2020-08-29","quote":"De distributienetbeheerder plaatst minstens 80% van het totale aantal te plaatsen digitale meters tegen 31 december 2024. De distributienetbeheerder stelt een algemene uitrolplanning voor de komende vijf jaar en een gedetailleerde projectplanning voor het komende jaar ter beschikking op zijn website."}],"actor":{"text":"Distribution network operator","evidenceIds":["e1"]},"action":{"text":"Install at least the specified share of digital meters and publish general and detailed rollout plans","evidenceIds":["e1"]},"timing":[{"text":"By 31 December 2024; five-year general plan and one-year detailed plan.","evidenceIds":["e1"]}],"quantities":[{"text":"At least 80% of total planned digital meters.","evidenceIds":["e1"]}],"limitations":["Archived article 3.1.53., publisher version 1403952; start metadata 2020-08-29T00:00:00, end metadata unknown. Dates are not a current applicability conclusion.","Proposed reading only. Independent review, operative dates, cross-references, implementing instruments and authentic publication must be checked before use as a rule.","Historical milestone, not a future deadline."]}
```

## lk-4de5c193-5ae7-4b93-8d21-1b4c7f6a0e29

- inputSha256: `6722c0a5e86c5877eb447713f0552d7250fe250e56432f416642976f76790a9a`
- dependencyDigests: `{}`
- passages: p-03f4a9f8c00bf95de2f8629b (context), p-e1ad48bc3d9da1195f452151 (cited), p-734132ecfb3351ceb0757896 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-4de5c193-5ae7-4b93-8d21-1b4c7f6a0e29","kind":"exception","title":"EV infrastructure obligations: pre-11 March 2021 permit exception","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-e1ad48bc3d9da1195f452151","versionId":"1417390","versionStart":"2021-01-09","quote":"De verplichtingen, vermeld in artikel 9/1.1.1 en 9/1.1.3, zijn niet van toepassing op gebouwen of parkeergebouwen waarvoor een aanvraag tot het verkrijgen van een omgevingsvergunning als vermeld in artikel 4.2.1, 1°, 5° en 6° van de Vlaamse Codex Ruimtelijke ordening van 15 mei 2009, is ingediend voor 11 maart 2021."}],"actor":{"text":"Buildings or parking buildings subject to articles 9/1.1.1 and 9/1.1.3","evidenceIds":["e1"]},"action":{"text":"Referenced obligations do not apply to qualifying earlier permit applications","evidenceIds":["e1"]},"conditions":[{"text":"Specified planning permit application submitted before 11 March 2021.","evidenceIds":["e1"]}],"limitations":["Archived article 9/1.1.4., publisher version 1417390; start metadata 2021-01-09T00:00:00, end metadata unknown. Dates are not a current applicability conclusion.","Proposed reading only. Independent review, operative dates, cross-references, implementing instruments and authentic publication must be checked before use as a rule.","Does not establish the underlying charging-infrastructure obligations or later changes."]}
```

## lk-56c43397-b365-491b-a799-eb0ed4e5f6a7

- inputSha256: `550341d175c1c18146fae61100a16f87a8e1478bb9948e0ad8d0efd64dad125d`
- dependencyDigests: `{}`
- passages: p-fcd4f28435de16d6758d8d10 (context), p-56c43397b365091b2799eb0e (cited), p-e1195e3ec1fcc2961188364a (context)

```json
{"schemaVersion":"1.1.0","id":"lk-56c43397-b365-491b-a799-eb0ed4e5f6a7","kind":"deadline","title":"Monthly premium dossier and complaint reporting","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-56c43397b365091b2799eb0e","versionId":"1448009","versionStart":"2022-07-01","quote":"§ 3. Elke elektriciteitsdistributienetbeheerder of de beheerder van het plaatselijk vervoernet van elektriciteit legt maandelijks aan het VEKA een rapport voor over het aantal aangevraagde, uitbetaalde en geweigerde dossiers per premiecategorie, vermeld in artikel 6.4.1/1 tot en met 6.4.1/5/2 en artikel 6.4.1/8 tot en met 6.4.1/9/1 en artikel 12.3.29, alsook het aantal aangevraagde, uitbetaalde en geweigerde dossiers per categorie van tegemoetkomingen, berekend volgens artikel 5.191, voor de werkzaamheden, vermeld in artikel 5.189, § 2, eerste lid, 1° tot en met 4° en 7°, van het Besluit Vlaamse Codex Wonen van 2021, van de voorgaande maand. De minister legt vast welke gegevens in dat rapport moeten worden opgenomen."},{"id":"e2","sourceId":"flemish-energy-decree-2010","passageId":"p-56c43397b365091b2799eb0e","versionId":"1448009","versionStart":"2022-07-01","quote":"Elke elektriciteitsdistributienetbeheerder maakt voor de maandrapportering over het aantal aangevraagde, uitbetaalde en geweigerde dossiers per premiecategorie, vermeld in artikel 6.4.1/1, 6.4.1/1/1, 6.4.1/5 en 6.4.1/5/1, alsook voor de rapportering over het aantal aangevraagde, uitbetaalde en geweigerde dossiers voor de tegemoetkomingen, berekend volgens artikel 5.191, voor de werkzaamheden, vermeld in artikel 5.189, § 2, eerste lid, 1° tot en met 4° en 7°, van het Besluit Vlaamse Codex Wonen van 2021, gebruik van de rapporteringsmodule van het unieke loket. De minister legt vast welke gegevens in dat rapport opgenomen worden."},{"id":"e3","sourceId":"flemish-energy-decree-2010","passageId":"p-56c43397b365091b2799eb0e","versionId":"1448009","versionStart":"2022-07-01","quote":"Elke elektriciteitsdistributienetbeheerder of elke beheerder van het plaatselijk vervoernet van elektriciteit legt ook maandelijks een rapport voor over het aantal klachten dat is ingediend tegen beslissingen over premiedossiers."}],"actor":{"text":"Electricity distribution or local electricity transport network operator","evidenceIds":["e1","e2","e3"]},"action":{"text":"Report prior-month requested, paid and refused files by referenced category and complaints against premium decisions to VEKA","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Specified distribution operator reports through single-counter reporting module.","evidenceIds":["e1","e2","e3"]}],"timing":[{"text":"Monthly.","evidenceIds":["e1","e2","e3"]}],"limitations":["Archived article 6.4.15., publisher version 1448009; start metadata 2022-07-01T00:00:00, end metadata unknown. Dates are not a current applicability conclusion.","Proposed reading only. Independent review, operative dates, cross-references, implementing instruments and authentic publication must be checked before use as a rule."]}
```

## lk-577e1d42-8386-4f6b-a1f4-876bc3d4e5f6

- inputSha256: `07c3c0fd6e58156b1ae12d9edbdceb47a764bbc95d4610bf7d557854bd009820`
- dependencyDigests: `{}`
- passages: p-609e4169c01eeba81c9fb795 (context), p-577e1d4283865f6b31f4876b (cited), p-a102b19557759d714702e491 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-577e1d42-8386-4f6b-a1f4-876bc3d4e5f6","kind":"obligation","title":"Shared heating cooling and hot water cost allocation","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-577e1d4283865f6b31f4876b","versionId":"1407443","versionStart":"2020-11-07","quote":"§ 3. Indien verwarming, koeling en/of warmwatervoorziening door dezelfde installatie worden verzorgd, moeten de energiekosten voor die installatie worden verdeeld in energiekosten voor verwarming, energiekosten voor koeling en energiekosten voor warmwatervoorziening. Afhankelijk van de beschikbare meetapparaten moet deze verdeling gebeuren op één van volgende manieren:"},{"id":"e2","sourceId":"flemish-energy-decree-2010","passageId":"p-577e1d4283865f6b31f4876b","versionId":"1407443","versionStart":"2020-11-07","quote":"1° Indien er afzonderlijke verbruiksmeters geplaatst zijn ter hoogte van deze gemeenschappelijke installatie, die toelaten de geleverde hoeveelheid thermische energie per voorziening te kennen, namelijk voor verwarming, koeling en/of warmwatervoorziening, worden de energiekosten per voorziening verdeeld in verhouding met deze geleverde hoeveelheden thermische energie."},{"id":"e3","sourceId":"flemish-energy-decree-2010","passageId":"p-577e1d4283865f6b31f4876b","versionId":"1407443","versionStart":"2020-11-07","quote":"2° Indien er geen afzonderlijke verbruiksmeters geplaatst zijn ter hoogte van de gemeenschappelijke installatie, maar er wel individuele verbruiksmeters van het integrale type voor alle geleverde voorzieningen geïnstalleerd zijn, dan worden de energiekosten per voorziening verdeeld in verhouding tot de som van de individuele energiemetingen per voorziening, namelijk verwarming, koeling en/of warm water."},{"id":"e4","sourceId":"flemish-energy-decree-2010","passageId":"p-577e1d4283865f6b31f4876b","versionId":"1407443","versionStart":"2020-11-07","quote":"3° Indien er geen afzonderlijke verbruiksmeters geplaatst zijn ter hoogte van de gemeenschappelijke installatie, en er geen individuele verbruiksmeters van het integrale type voor alle geleverde voorzieningen beschikbaar zijn, dan moet er op een andere, voor de eindgebruikers van thermische energie transparante manier een schatting gemaakt worden van de verdeling van de energiekosten over de verschillende voorzieningen, namelijk verwarming, koeling en/of warm water. Waar mogelijk wordt wel gebruik gemaakt van de som van eventuele individuele verbruiksmeters van het integrale type, of een inschatting van de benodigde thermische energie voor warmwatervoorziening op basis van het geleverde volume aan warm water en de temperatuur van het water. De minister kan bijkomende voorwaarden bepalen voor de schatting van de verdeling van de energiekosten over de verschillende voorzieningen."}],"actor":{"text":"Party responsible for allocating energy costs of a shared installation","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"Separate energy costs by service using the stated hierarchy of metering or transparent estimation","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"Shared installation serves heating, cooling and/or hot water.","evidenceIds":["e1","e2","e3","e4"]}],"limitations":["Archived article 3/1.5.1., publisher version 1407443; start metadata 2020-11-07T00:00:00, end metadata unknown. Dates are not a current applicability conclusion.","Proposed reading only. Independent review, operative dates, cross-references, implementing instruments and authentic publication must be checked before use as a rule.","This is the allocation between services, not the subsequent split between end users."]}
```

## lk-57e31edb-805d-4240-a555-3524c3d4e5f6

- inputSha256: `330de4f6a2c3e8070f80d518e73450d7dbf985cef2a965f2e40bff1b6fde79a0`
- dependencyDigests: `{}`
- passages: p-94a8f039c69a392a7051b3ca (context), p-57e31edb805d024085553524 (cited), p-8f5bfc8d8c735b36d9771ed7 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-57e31edb-805d-4240-a555-3524c3d4e5f6","kind":"deadline","title":"OCMW remission application cycle","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-57e31edb805d024085553524","versionId":"1432064","versionStart":"2021-09-02","quote":"§ 2. Het OCMW dient met ingang van 1 januari 2022 driejaarlijks een aanvraag tot kwijtschelding in bij het VEKA, uiterlijk tegen 30 juni. Daarbij worden alle dossiers van de vorige 36 maanden gegroepeerd."},{"id":"e2","sourceId":"flemish-energy-decree-2010","passageId":"p-57e31edb805d024085553524","versionId":"1432064","versionStart":"2021-09-02","quote":"De aanvraag wordt gemotiveerd en is voorzien van alle bewijsstukken die aantonen dat aan alle voorwaarden voor de kwijtschelding is voldaan."}],"actor":{"text":"OCMW","evidenceIds":["e1","e2"]},"action":{"text":"Submit reasoned remission application with supporting evidence to VEKA grouping all dossiers of the preceding 36 months","evidenceIds":["e1","e2"]},"timing":[{"text":"Every three years starting from 1 January 2022, by 30 June.","evidenceIds":["e1","e2"]}],"limitations":["Archived article 7.2.29., publisher version 1432064; start metadata 2021-09-02T00:00:00, end metadata unknown. Dates are not a current applicability conclusion.","Proposed reading only. Independent review, operative dates, cross-references, implementing instruments and authentic publication must be checked before use as a rule."]}
```

## lk-58c5a28a-9e04-4462-aa7a-cd8fd4e5f6a7

- inputSha256: `423bb62ceacfdaf9c07ebf9d74fe32648fdb852555deff2e36226dc74ebaab93`
- dependencyDigests: `{}`
- passages: p-0ddf0b9d17197e42a15662d1 (context), p-58c5a28a9e04c462da7acd8f (cited), p-5e4b11f079c961864f058007 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-58c5a28a-9e04-4462-aa7a-cd8fd4e5f6a7","kind":"financial","title":"Subsidy award ranked against budget and minimum score","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-58c5a28a9e04c462da7acd8f","versionId":"1414485","versionStart":"2021-01-01","quote":"§ 3. Tot de budgettaire enveloppe voor de oproep opgebruikt is, sluit de minister met de best gerangschikte promotoren van wie de subsidieaanvraag minstens de minimumscore behaalde een subsidieovereenkomst. Vooraleer de subsidieovereenkomsten worden ondertekend, worden ze per mededeling voorgelegd aan de Vlaamse Regering."}],"actor":{"text":"Minister and ranked project promoters","evidenceIds":["e1"]},"action":{"text":"Conclude subsidy agreements with best-ranked qualifying promoters until call budget exhausted","evidenceIds":["e1"]},"conditions":[{"text":"Application achieves at least the minimum score; agreements are communicated to Flemish Government before signature.","evidenceIds":["e1"]}],"limitations":["Archived article 7.2.19., publisher version 1414485; start metadata 2021-01-01T00:00:00, end metadata unknown. Dates are not a current applicability conclusion.","Proposed reading only. Independent review, operative dates, cross-references, implementing instruments and authentic publication must be checked before use as a rule."]}
```

## lk-5b0ecf22-0fce-4f2e-a239-0380d4e5f6a7

- inputSha256: `445cb815eaa7a502486576c7b4d33c5e20854a872b0394b79fed212d7c688eea`
- dependencyDigests: `{}`
- passages: p-be567ca35acf21291ef98744 (context), p-5b0ecf220fce6f2e52390380 (cited), p-6f9939da64e95115f261b736 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-5b0ecf22-0fce-4f2e-a239-0380d4e5f6a7","kind":"exception","title":"Guarantees of origin combined certificate application","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-5b0ecf220fce6f2e52390380","versionId":"1381627","versionStart":"2019-08-17","quote":"In afwijking van artikel 6.2/3.1, § 1, hoeft er geen aparte aanvraag te worden ingediend als al een aanvraag tot toekenning van groenestroomcertificaten als vermeld in artikel 6.1.2, of een aanvraag tot toekenning van warmte-krachtcertificaten als vermeld in artikel 6.2.2, is ingediend. Die aanvraag wordt dan geacht deel uit te maken van de aanvraag tot toekenning van groenestroomcertificaten, vermeld in artikel 6.1.2, of de aanvraag tot toekenning van warmte-krachtcertificaten, vermeld in artikel 6.2.2."},{"id":"e2","sourceId":"flemish-energy-decree-2010","passageId":"p-5b0ecf220fce6f2e52390380","versionId":"1381627","versionStart":"2019-08-17","quote":"In het geval, vermeld in het eerste lid, start de toekenning van garanties van oorsprong voor elektriciteit die opgewekt is uit hernieuwbare energiebronnen, op hetzelfde moment als de toekenning van groenestroomcertificaten, vermeld in artikel 6.1.7, derde lid, en start de toekenning van garanties van oorsprong voor elektriciteit die opgewekt is uit kwalitatieve warmte-krachtkoppeling op hetzelfde moment als de toekenning van warmte-krachtcertificaten, vermeld in artikel 6.2.7, derde lid."}],"actor":{"text":"Applicant for guarantees of origin","evidenceIds":["e1","e2"]},"action":{"text":"No separate application needed where a referenced green or CHP certificate application is already submitted","evidenceIds":["e1","e2"]},"timing":[{"text":"Award begins at the corresponding certificate award start under the cited provisions.","evidenceIds":["e1","e2"]}],"limitations":["Archived article 6.2/3.9., publisher version 1381627; start metadata 2019-08-17T00:00:00, end metadata unknown. Dates are not a current applicability conclusion.","Proposed reading only. Independent review, operative dates, cross-references, implementing instruments and authentic publication must be checked before use as a rule."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-energy-decree-2010 p-ff72407916100d19db0fa09e (context by lk-42232b72)

```text
§ 5. De elektriciteitsdistributienetbeheerder is de verwerkingsverantwoordelijke, vermeld in artikel 4, 7), van de algemene verordening gegevensbescherming, voor de verwerkingen van persoonsgegevens.
De verwerkte gegevens over de aanvragen van de retroactieve investeringspremie worden bewaard tot maximaal drie jaar na de beslissing om de tegemoetkoming te weigeren of uit te betalen.
```

### flemish-energy-decree-2010 p-42232b728cac8a4be0f86d76 (cited by lk-42232b72)

```text
§ 6. De premie, vermeld in paragraaf 1, wordt berekend per EAN-nummer, rekening houdende met artikel 7.13.1, eerste lid. De premie kan per EAN-nummer maar één keer worden toegekend.
Om de hoogte van de premie te bepalen, wordt rekening gehouden met:
1° de laatste dag van de leveringsperiode vervat in de laatste slot- of afrekeningsfactuur die de netgebruiker :
a) bij wie op 1 maart 2021 reeds een digitale meter of een andere meter die de injectie en afname afzonderlijk kan meten was geplaatst, voor 1 maart 2021 heeft ontvangen;
b) bij wie na 1 maart 2021 een digitale meter of een andere meter die de injectie en afname afzonderlijk kan meten werd geplaatst voorafgaand aan de plaatsing van die meter, heeft ontvangen;
2° het aantal kVA van de omvormer van de decentrale productie-installatie.
De hoogte van de premie bedraagt per kVA:
1° voor de netgebruikers bij wie op 1 maart 2021 reeds een digitale meter of een andere meter die de injectie en afname afzonderlijk kan meten is geplaatst:
Maand van de laatste dag van leveringsperiode vervat in de slot- of afrekeningsfactuur Maart 2020 April 2020 Mei 2020 Juni 2020 Juli 2020 Aug. 2020 Sep. 2020 Okt. 2020 Nov. 2020 Dec. 2020 Jan. 2021 Feb. 2021
Bedrag per kVA omvormer €0,10 €0 €1,71 €5,21 €8,76 €12,53 €15,71 €16,84 €15,70 €12,03 €7,42 €3,33
2° voor de netgebruikers bij wie in de periode na 1 maart 2021 tot 1 april 2021 een digitale meter of een andere meter die de injectie en afname afzonderlijk kan meten is geplaatst:
Maand van de laatste dag van leveringsperiode vervat in de slot- of afrekeningsfactuur Maart 2020 April 2020 Mei 2020 Juni 2020 Juli 2020 Aug. 2020 Sep. 2020 Okt. 2020 Nov. 2020 Dec. 2020 Jan. 2021 Feb. 2021
Bedrag per kVA omvormer €0,10 €0 €1,71 €5,21 €8,76 €12,53 €15,71 €16,84 €15,70 €12,03 €7,42 €3,33
3° voor de netgebruikers bij wie in de periode vanaf 1 april 2021 tot 1 mei 2021 een digitale meter of een andere meter die de injectie en afname afzonderlijk kan meten is geplaatst:
Maand van de laatste dag van leveringsperiode vervat in de slot- of afrekeningsfactuur April 2020 Mei 2020 Juni 2020 Juli 2020 Aug. 2020 Sep. 2020 Okt. 2020 Nov. 2020 Dec. 2020 Jan. 2021 Feb. 2021 Maart 2021
Bedrag per kVA omvormer €0,11 €2,14 €5,64 €9,19 €12,96 €16,14 €17,27 €16,13 €12,46 €7,86 €3,77 €0,43
4° voor de netgebruikers bij wie in de periode vanaf 1 mei 2021 tot 1 juni 2021 een digitale meter of een andere meter die de injectie en afname afzonderlijk kan meten is geplaatst:
Maand van de laatste dag van leveringsperiode vervat in de slot- of afrekeningsfactuur Mei 2020 Juni 2020 Juli 2020 Aug. 2020 Sep. 2020 Okt. 2020 Nov. 2020 Dec. 2020 Jan. 2021 Feb. 2021 Maart 2021 April 2021
Bedrag per kVA omvormer €0,08 €3,58 €7,13 €10,90 €14,08 €15,21 €14,07 €10,40 €5,79 €1,70 €0 €0
5° voor de netgebruikers bij wie in de periode vanaf 1 juni 2021 tot 1 juli 2021 een digitale meter of een andere meter die de injectie en afname afzonderlijk kan meten is geplaatst:
```

### flemish-energy-decree-2010 p-02183b57d97204c6c5b205ac (context by lk-42232b72)

```text
Maand van de laatste dag van leveringsperiode vervat in de slot- of afrekeningsfactuur Juni 2020 Juli 2020 Aug. 2020 Sep. 2020 Okt. 2020 Nov. 2020 Dec. 2020 Jan. 2021 Feb. 2021 Maart 2021 April 2021 Mei 2021
Bedrag per kVA omvormer €0,03 €3,58 €7,35 €10,53 €11,66 €10,52 €6,85 €2,24 €0 €0 €0 €0
6° voor de netgebruikers bij wie in de periode vanaf 1 juli 2021 tot 1 augustus 2021 een digitale meter of een andere meter die de injectie en afname afzonderlijk kan meten is geplaatst:
Maand van de laatste dag van leveringsperiode vervat in de slot- of afrekeningsfactuur Juli 2020 Aug. 2020 Sep. 2020 Okt. 2020 Nov. 2020 Dec. 2020 Jan. 2021 Feb. 2021 Maart 2021 April 2021 Mei 2021 Juni 2021
Bedrag per kVA omvormer €0 €3,75 €6,93 €8,06 €6,92 €3,25 €0 €0 €0 €0 €0 €0
7° voor de netgebruikers bij wie in de periode vanaf 1 augustus 2021 tot 1 september 2021 een digitale meter of een andere meter die de injectie en afname afzonderlijk kan meten is geplaatst:
Maand van de laatste dag van leveringsperiode vervat in de slot- of afrekeningsfactuur Aug. 2020 Sep. 2020 Okt. 2020 Nov. 2020 Dec. 2020 Jan. 2021 Feb. 2021 Maart 2021 April 2021 Mei 2021 Juni 2021 Juli 2021
Bedrag per kVA omvormer €0 €3,11 €4,24 €3,10 €0 €0 €0 €0 €0 €0 €0 €0
8° voor de netgebruikers bij wie in de periode vanaf 1 september 2021 tot 1 oktober 2021 een digitale meter of een andere meter die de injectie en afname afzonderlijk kan meten is geplaatst:
Maand van de laatste dag van leveringsperiode vervat in de slot- of afrekeningsfactuur Sep. 2020 Okt. 2020 Nov. 2020 Dec. 2020 Jan. 2021 Feb. 2021 Maart 2021 April 2021 Mei 2021 Juni 2021 Juli 2021 Aug. 2021
Bedrag per kVA omvormer €0 €1,01 €0 €0 €0 €0 €0 €0 €0 €0 €0 €0
9° voor de netgebruikers bij wie in de periode vanaf 1 oktober 2021 tot 1 november 2021 een digitale meter of een andere meter die de injectie en afname afzonderlijk kan meten is geplaatst:
Maand van de laatste dag van leveringsperiode vervat in de slot- of afrekeningsfactuur Okt. 2020 Nov. 2020 Dec. 2020 Jan. 2021 Feb. 2021 Maart 2021 April 2021 Mei 2021 Juni 2021 Juli 2021 Aug. 2021 Sep. 2021
Bedrag per kVA omvormer €0 €0 €0 €0 €0 €0 €0 €0 €0 €0 €0 €0
10° voor de netgebruikers bij wie in de periode vanaf 1 november 2021 tot 1 december 2021 een digitale meter of een andere meter die de injectie en afname afzonderlijk kan meten is geplaatst:
Maand van de laatste dag van leveringsperiode vervat in de slot- of afrekeningsfactuur Nov. 2020 Dec. 2020 Jan. 2021 Feb. 2021 Maart 2021 April 2021 Mei 2021 Juni 2021 Juli 2021 Aug. 2021 Sep. 2021 Okt. 2021
Bedrag per kVA omvormer €0 €0 €0 €0 €0 €0 €0 €0 €0 €0 €0,01 €1,15
11° voor de netgebruikers bij wie in de periode vanaf 1 december 2021 tot 1 januari 2022 een digitale meter of een andere meter die de injectie en afname afzonderlijk kan meten is geplaatst:
Maand van de laatste dag van leveringsperiode vervat in de slot- of afrekeningsfactuur Dec. 2020 Jan. 2021 Feb. 2021 Maart 2021 April 2021 Mei 2021 Juni 2021 Juli 2021 Aug. 2021 Sep. 2021 Okt. 2021 Nov. 2021
Bedrag per kVA omvormer €0 €0 €0 €0 €0 €0 €0 €0 €0,51 €3,73 €4,88 €3,72
```

### flemish-energy-decree-2010 p-53f324a0dac107b847d713ad (context by lk-423535d3)

```text
De subsidie wordt op de volgende wijze uitbetaald:
1° een eerste schijf van 40 % van de subsidie wordt uitbetaald na ondertekening van de subsidieovereenkomst en na indiening van een schuldvordering bij het VEKA;
2° een tweede schijf van 25 % wordt uitbetaald na:
a) indiening van een schuldvordering;
b) ontvangst door het VEKA van een vorderingsverslag nadat een derde van de projecttermijn verlopen is. Dat vorderingsverslag bevat een gedetailleerd overzicht van de realisatie van de resultaatsverbintenissen;
3° een derde schijf van 25 % wordt uitbetaald na:
a) indiening van een schuldvordering;
b) ontvangst door het VEKA van een vorderingsverslag nadat twee derde van de projecttermijn verlopen is. Dat vorderingsverslag bevat een gedetailleerd overzicht van de realisatie van de resultaatsverbintenissen;
4° het saldo wordt uitbetaald nadat de looptijd, vermeld in artikel 7.18.4 § 4, tweede lid, 4° is verstreken en na:
a) indiening van een schuldvordering bij het VEKA;
b) indiening van een verklaring op erewoord van de promotor dat de ingediende kosten niet gesubsidieerd zijn of zullen worden door andere subsidieverstrekkers;
c) goedkeuring door het VEKA van het eindverslag, met inbegrip van het financiële verslag.
```

### flemish-energy-decree-2010 p-423535d35efda6188f7b01cc (cited by lk-423535d3)

```text
§ 1. Nieuw op te richten kantoor- en schoolgebouwen waarvoor de melding gedaan wordt of de stedenbouwkundige vergunning of de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2014, halen minimaal 10 kWh/jaar energie per m2 bruikbare vloeroppervlakte uit hernieuwbare energiebronnen door middel van een of meerdere van de systemen, vermeld in artikel 9.1.12/2. Systemen, geïnstalleerd in dergelijke gebouwen, moeten niet voldoen aan de voorwaarden vermeld in 9.1.12/2, 1°, b en c, 2°, b, 3°, a en 4°, a.
Nieuw op te richten EPN-eenheden halen door middel van een of meer van de systemen, vermeld in artikel 9.1.12/2, minimaal:
1° 10 kWh/jaar energie per m² bruikbare vloeroppervlakte uit hernieuwbare energiebronnen, als de melding gedaan wordt of de stedenbouwkundige vergunning of de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 maart 2017;
2° 15 kWh/jaar energie per m² bruikbare vloeroppervlakte uit hernieuwbare energiebronnen, als de melding gedaan wordt of de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2018.
Systemen die geïnstalleerd zijn in dergelijke gebouwen, hoeven niet te voldoen aan de voorwaarden vermeld in 9.1.12/2, eerste lid, 1°, b en c, 2°, b, 3°, a en 4°, a.
In afwijking van het tweede lid, behalen nieuw op te richten EPN-eenheden, waarvoor de melding gedaan wordt of de stedenbouwkundige vergunning of de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2018 minimaal 15 kWh/jaar energie per m2 bruikbare vloeroppervlakte van de EPN-eenheid uit hernieuwbare energiebronnen door middel van een of meerdere van de systemen, vermeld in het eerste lid of wordt de volledige bruto energiebehoefte voor ruimteverwarming gedekt door middel van een of meerdere van de systemen, vermeld in 9.1.12/2, eerste lid, 3° en 4° of vermeld in het eerste lid, 5°, waarvan de warmte minstens voor 100% uit hernieuwbare energiebronnen wordt geproduceerd. Systemen, geïnstalleerd in dergelijke gebouwen, moeten niet voldoen aan de voorwaarden vermeld in 9.1.12/2, eerste lid, 2°, b, 3°, a en 4°, a. Wat betreft EPN-eenheden, is artikel 9.1.12/2, zevende lid, 2° bij participatie echter van overeenkomstige toepassing.
In afwijking van het tweede lid, behalen nieuw op te richten EPN-eenheden, waarvoor de melding gedaan wordt of waarvoor de stedenbouwkundige vergunning of de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2023 minimaal 35 kWh/jaar energie per m2 bruikbare vloeroppervlakte van de EPN-eenheid uit hernieuwbare energiebronnen door middel van een of meer van de systemen, vermeld in het eerste lid of wordt de volledige bruto energiebehoefte voor ruimteverwarming en warm tapwater voor baden en douches gedekt door middel van een of meer van de systemen, vermeld in artikel 9.1.12/2, eerste lid, 3° en 4° of een energie-efficiënte stadsverwarming, vermeld in artikel 1.1.1, § 2, 32° /1, a), b) of c). Systemen die in dergelijke gebouwen geïnstalleerd zijn, hoeven niet te voldoen aan de voorwaarden, vermeld in artikel 9.1.12/2, eerste lid, 1°, b), 2°, b), 3°, a) en 4°, a).
In afwijking van het tweede lid, behalen nieuw op te richten EPN-eenheden, waarvoor de melding gedaan wordt of waarvoor de stedenbouwkundige vergunning of de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2025 minimaal 20 kWh/jaar energie per m2 bruikbare vloeroppervlakte van de EPN-eenheid uit hernieuwbare energiebronnen door middel van een of meerdere van de systemen, vermeld artikel 9.1.12/2, eerste lid, 1° en 2°. Systemen die in dergelijke gebouwen, hoeven niet te voldoen aan de voorwaarden, vermeld in artikel 9.1.12/2, eerste lid, 1°, b) en 2°, b).
In afwijking van het vijfde en het zesde lid, voldoet een participant, vermeld in artikel 9.1.12/2, eerste lid, 6°, aan de voorwaarden als hij door middel van een of meer van de systemen, vermeld in het eerste lid:
a) minimaal 45 kWh/jaar energie per m2 bruikbare vloeroppervlakte van de EPN-eenheid uit hernieuwbare energiebronnen behaalt, en dit als de melding gedaan wordt of de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2023;
b) minimaal 30 kWh/jaar energie per m2 bruikbare vloeroppervlakte van de EPN-eenheid uit hernieuwbare energiebronnen behaalt, en dit als de melding gedaan wordt of de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2025.
In afwijking van het tweede lid, behalen nieuw op te richten EPN-eenheden, waarvoor de melding gedaan wordt of de stedenbouwkundige vergunning of de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2019 minimaal 20 kWh/jaar energie per m2 bruikbare vloeroppervlakte van de EPN-eenheid uit hernieuwbare energiebronnen door middel van een of meerdere van de systemen, vermeld in het eerste lid of wordt de volledige bruto energiebehoefte voor ruimteverwarming gedekt door middel van een of meerdere van de systemen, vermeld in 9.1.12/2, eerste lid, 3° en 4° of vermeld in het eerste lid, 5°, waarvan de warmte voor 100 % uit hernieuwbare energiebronnen wordt geproduceerd. Systemen, geïnstalleerd in dergelijke gebouwen, moeten niet voldoen aan de voorwaarden vermeld in 9.1.12/2, eerste lid, 2°, b, 3°, a en 4°, a. Wat betreft EPN-eenheden, is artikel 9.1.12/2, zevende lid, 2° bij participatie echter van overeenkomstige toepassing.
In afwijking van het tweede lid tot en met het zesde lid gelden voor een nieuw op te richten EPN-eenheid geen eisen op het vlak van het aandeel hernieuwbare energie als ze aan al de volgende voorwaarden voldoet :
1° de EPN-eenheid heeft een beschermd volume dat kleiner is dan 800 m3;
2° de EPN-eenheid maakt deel uit van een industrieel gebouw of een niet voor bewoning bestemd landbouwgebouw;
3° alle EPN-eenheden samen omvatten ten hoogste 40 % van het totale beschermde volume.
De hoeveelheid energie uit hernieuwbare energiebronnen wordt berekend overeenkomstig de bepalingen van bijlage VI, die bij dit besluit is gevoegd. Het aandeel van de productie uit hernieuwbare bronnen of restwarmte voor een systeem van externe warmtelevering kan in detail bepaald worden volgens door de minister bepaalde regels en is bij ontstentenis gelijk aan 0%. Het energieverbruik uit hernieuwbare energiebronnen door middel van participatie, vermeld in het eerste lid, 6° wordt berekend door het participatiebedrag te delen door de bruto vloeroppervlakte.
```

### flemish-energy-decree-2010 p-69297d33c7b22397b5547641 (context by lk-423535d3)

```text
§ 2. In afwijking van § 1 geldt de verplichting voor nieuw op te richten kantoor- en schoolgebouwen van publieke organisaties waarvoor de melding gedaan wordt, of de stedenbouwkundige vergunning of de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2013.
```

### flemish-energy-decree-2010 p-2ccf0f2c11504991d30384d6 (context by lk-457de112)

```text
§ 5. De productieregistrator beslist binnen twee maanden na de dag waarop hij het aanvraagdossier heeft ontvangen, of na de dag waarop hij de bijkomende informatie ter vervollediging van het aanvraagdossier heeft ontvangen, of de energie die opgewekt is door de productie-installatie in kwestie, voldoet aan de voorwaarden voor de toekenning van garanties van oorsprong, vermeld in artikel 6.2/3.3, en op welke wijze de geproduceerde hoeveelheid energie die recht geeft op garanties van oorsprong, wordt berekend, met inbegrip van de metingen die daarvoor nodig zijn conform artikel 6.2./3.4. De aanvrager wordt daarvan schriftelijk op de hoogte gebracht binnen tien werkdagen na de dag waarop de productieregistrator de beslissing heeft genomen.
```

### flemish-energy-decree-2010 p-457de11212980c75a50da413 (cited by lk-457de112)

```text
Installaties die elektriciteit opwekken uit een hernieuwbare energiebron komen alleen in aanmerking voor toekenning van garanties van oorsprong als ze een nominaal elektrisch vermogen van meer dan 10 kW hebben.
Alleen elektriciteit die wordt geïnjecteerd in een distributienet, een plaatselijk vervoernet, een transmissienet of een gesloten distributienet met vrije leverancierskeuze, kan in aanmerking genomen worden voor de toekenning van verhandelbare garanties van oorsprong.
```

### flemish-energy-decree-2010 p-06f4d578e3d588ce1f8c0c03 (context by lk-457de112)

```text
§ 1. Installaties die warmte of koude opwekken uit een hernieuwbare energiebron komen alleen in aanmerking voor de toekenning van garanties van oorsprong als ze een nominaal thermisch vermogen van 300 kW of meer hebben.
```

### flemish-energy-decree-2010 p-d77421497db415458a5338e6 (context by lk-465c017f)

```text
...
```

### flemish-energy-decree-2010 p-465c017f19807e1d792be997 (cited by lk-465c017f)

```text
De distributienetbeheerder plaatst minstens 80% van het totale aantal te plaatsen digitale meters tegen 31 december 2024. De distributienetbeheerder stelt een algemene uitrolplanning voor de komende vijf jaar en een gedetailleerde projectplanning voor het komende jaar ter beschikking op zijn website.
Op de website, vermeld in het eerste lid, wordt ook ten minste vermeld dat bij de plaatsing:
1° de meterlocatie moet worden vrijgemaakt in overeenstemming met de technische voorschriften, inclusief de beschrijving van de wijze waarop de meterlocatie moet worden vrijgemaakt, en de vermelding dat, indien dit niet het geval is, deze door de distributienetbeheerder zal worden vrijgemaakt, en dat in dat geval de distributienetbeheerder instaat voor de kost hiervoor, zoals bepaald in het artikel 3.1.52, § 3 van dit besluit;
2° de centrale verwarmingsketel gekeurd moet zijn in overeenstemming met artikel 8 van het besluit van de Vlaamse Regering van 8 december 2006 betreffende het onderhoud en het nazicht van centrale stooktoestellen voor de verwarming van gebouwen of voor de aanmaak van warm verbruikswater en enkel indien dit het geval is de distributienetbeheerder instaat voor de eventuele kost voor heropstart of het opnieuw afstellen van de ketel, zoals bepaald in artikel 3.1.52, § 3 van dit besluit.
```

### flemish-energy-decree-2010 p-fb5b5103d5bcc98126da7a10 (context by lk-465c017f)

```text
In geval van een nieuwe budgetmeter verloopt de plaatsing van de digitale meter zoals bepaald in artikel 3.1.52, § 1, tweede lid van dit besluit.
Met uitzondering van de gevallen vermeld in het eerste lid en artikel 3.1.55 van dit besluit, brengt de distributienetbeheerder de individuele netgebruiker minstens twee weken op voorhand schriftelijk of elektronisch op de hoogte van het specifieke moment dat deze zal langskomen voor het plaatsen van de digitale meter, desgevallend meters. Die termijn van twee weken kan worden ingekort als de netgebruiker daarmee akkoord gaat.
De communicatie, vermeld in het tweede lid, vermeldt ten minste dat:
1° de meterlocatie moet worden vrijgemaakt in overeenstemming met de technische voorschriften, inclusief de beschrijving van de wijze waarop de meterlocatie moet worden vrijgemaakt, en de vermelding dat, indien dit niet het geval is, deze door de distributienetbeheerder zal worden vrijgemaakt, en dat in dat geval de distributienetbeheerder instaat voor de kost hiervoor, zoals bepaald in artikel 3.1.52, § 3 van dit besluit;
2° de centrale verwarmingsketel gekeurd moet zijn in overeenstemming met artikel 8 van het Besluit van de Vlaamse Regering van 8 december 2006 betreffende het onderhoud en het nazicht van centrale stooktoestellen voor de verwarming van gebouwen of voor de aanmaak van warm verbruikswater en enkel indien dit het geval is de distributienetbeheerder instaat voor de eventuele kost voor heropstart of het opnieuw afstellen van de ketel, zoals bepaald in artikel 3.1.52, § 3 van dit besluit.
```

### flemish-energy-decree-2010 p-03f4a9f8c00bf95de2f8629b (context by lk-4de5c193)

```text
Nieuwe voor bewoning bestemde gebouwen met een parkeerterrein met twee of meer parkeerplaatsen worden voorzien van infrastructuur voor leidingen, of minstens goten voor elektrische kabels, om de installatie van oplaadpunten voor normaal of hoog vermogen voor elektrische voertuigen op elke parkeerplaats in een later stadium mogelijk te maken.
Bestaande, voor bewoning bestemde gebouwen die een ingrijpende renovatie ondergaan, met een parkeerterrein met meer dan tien parkeerplaatsen worden voorzien van infrastructuur voor leidingen, of minstens goten voor elektrische kabels, om de installatie van oplaadpunten voor normaal of hoog vermogen voor elektrische voertuigen op elke parkeerplaats in een later stadium mogelijk te maken.
De verplichting, vermeld in het eerste en tweede lid, geldt als het parkeerterrein zich binnen het gebouw bevindt en, in geval van ingrijpende renovaties, de renovatiemaatregelen betrekking hebben op het parkeerterrein of de elektrische infrastructuur van het gebouw.
De verplichting, vermeld in het eerste en tweede lid, geldt ook als het een naastgelegen parkeerterrein betreft en, in geval van ingrijpende renovaties, de renovatiemaatregelen betrekking hebben op het parkeerterrein of de elektrische infrastructuur van het parkeerterrein.
```

### flemish-energy-decree-2010 p-e1ad48bc3d9da1195f452151 (cited by lk-4de5c193)

```text
De verplichtingen, vermeld in artikel 9/1.1.1 en 9/1.1.3, zijn niet van toepassing op gebouwen of parkeergebouwen waarvoor een aanvraag tot het verkrijgen van een omgevingsvergunning als vermeld in artikel 4.2.1, 1°, 5° en 6° van de Vlaamse Codex Ruimtelijke ordening van 15 mei 2009, is ingediend voor 11 maart 2021.
```

### flemish-energy-decree-2010 p-734132ecfb3351ceb0757896 (context by lk-4de5c193)

```text
Bij ingrijpende renovaties gelden de verplichtingen, vermeld in artikel 9/1.1.1 en 9/1.1.3, alleen voor dat gedeelte van de werken aan en investeringen in oplaadinstallaties en leidingen waarvan de kosten niet meer bedragen dan 7% van de totale kosten van de renovatie.
```

### flemish-energy-decree-2010 p-fcd4f28435de16d6758d8d10 (context by lk-56c43397)

```text
§ 2. Het VEKA beoordeelt voor 1 april het ingediende ontwerp-REG-rapport, vermeld in paragraaf 1, en stelt vast of de verplichtingen, vermeld in artikel 6.4.1/1 tot en met 6.4.1/5/2 en artikel 6.4.1/7 tot en met 6.4.1/10 en artikel 12.3.29, alsook de verplichting tot uitbetaling van de tegemoetkomingen, berekend volgens artikel 5.191, voor de werkzaamheden, vermeld in artikel 5.189, § 2, eerste lid, 1° tot en met 4° en 7°, van het Besluit Vlaamse Codex Wonen van 2021, al dan niet zijn nageleefd door de elektriciteitsdistributienetbeheerder of de beheerder van het plaatselijk vervoernet van elektriciteit.
Als het VEKA binnen die termijn geen beslissing meedeelt, wordt het ontwerp-REG-rapport goedgekeurd.
Het goedgekeurde ontwerp-REG-rapport wordt bewaard in de databank voor premies en subsidies, vermeld in artikel 12.4.1 van het Energiedecreet van 8 mei 2009.
Als de elektriciteitsdistributienetbeheerder of de beheerder van het plaatselijk vervoernet van elektriciteit het oneens is met de beslissing van het VEKA, kan hij binnen dertig kalenderdagen na de kennisgeving de minister met een aangetekende brief op de hoogte brengen van zijn tegenargumenten. Als de elektriciteitsdistributienetbeheerder of de beheerder van het plaatselijk vervoernet van elektriciteit bij het verstrijken van die termijn geen tegenargumenten heeft geformuleerd, wordt de beslissing als definitief beschouwd.
De minister neemt binnen dertig kalenderdagen na de kennisgeving van de tegenargumenten van de elektriciteitsdistributienetbeheerder of de beheerder van het plaatselijk vervoernet van elektriciteit een definitieve beslissing over de onderwerpen waarvoor de elektriciteitsdistributienetbeheerder of de beheerder van het plaatselijk vervoernet van elektriciteit tegenargumenten heeft geformuleerd. De door de minister genomen beslissingen worden toegepast. Als de minister binnen de termijn van dertig kalenderdagen geen beslissing neemt, worden de tegenargumenten van de elektriciteitsdistributienetbeheerder of de beheerder van het plaatselijk vervoernet van elektriciteit goedgekeurd.
De minister legt jaarlijks per mededeling aan de Vlaamse Regering een samenvattend rapport voor over de uitvoering van de verplichtingen door de elektriciteitsdistributienetbeheerders en de beheerder van het plaatselijk vervoernet van elektriciteit in het voorafgaande kalenderjaar.
```

### flemish-energy-decree-2010 p-56c43397b365091b2799eb0e (cited by lk-56c43397)

```text
§ 3. Elke elektriciteitsdistributienetbeheerder of de beheerder van het plaatselijk vervoernet van elektriciteit legt maandelijks aan het VEKA een rapport voor over het aantal aangevraagde, uitbetaalde en geweigerde dossiers per premiecategorie, vermeld in artikel 6.4.1/1 tot en met 6.4.1/5/2 en artikel 6.4.1/8 tot en met 6.4.1/9/1 en artikel 12.3.29, alsook het aantal aangevraagde, uitbetaalde en geweigerde dossiers per categorie van tegemoetkomingen, berekend volgens artikel 5.191, voor de werkzaamheden, vermeld in artikel 5.189, § 2, eerste lid, 1° tot en met 4° en 7°, van het Besluit Vlaamse Codex Wonen van 2021, van de voorgaande maand. De minister legt vast welke gegevens in dat rapport moeten worden opgenomen.
Elke elektriciteitsdistributienetbeheerder maakt voor de maandrapportering over het aantal aangevraagde, uitbetaalde en geweigerde dossiers per premiecategorie, vermeld in artikel 6.4.1/1, 6.4.1/1/1, 6.4.1/5 en 6.4.1/5/1, alsook voor de rapportering over het aantal aangevraagde, uitbetaalde en geweigerde dossiers voor de tegemoetkomingen, berekend volgens artikel 5.191, voor de werkzaamheden, vermeld in artikel 5.189, § 2, eerste lid, 1° tot en met 4° en 7°, van het Besluit Vlaamse Codex Wonen van 2021, gebruik van de rapporteringsmodule van het unieke loket. De minister legt vast welke gegevens in dat rapport opgenomen worden.
Elke elektriciteitsdistributienetbeheerder of elke beheerder van het plaatselijk vervoernet van elektriciteit legt ook maandelijks een rapport voor over het aantal klachten dat is ingediend tegen beslissingen over premiedossiers.
De minister kan bijkomende rapporteringsverplichtingen opleggen aan de elektriciteitsdistributienetbeheerders en de beheerder van het plaatselijk vervoernet van elektriciteit naast het samenvattende rapport over de uitvoering van de verplichtingen door de elektriciteitsdistributienetbeheerders en de beheerder van het plaatselijk vervoernet van elektriciteit in het voorafgaande kalenderjaar, vermeld in paragraaf 1 en 2. De minister legt vast op welke manier aan die rapporteringsverplichtingen moet worden voldaan.
```

### flemish-energy-decree-2010 p-e1195e3ec1fcc2961188364a (context by lk-56c43397)

```text
§ 4. Elektriciteitsdistributienetbeheerders en beheerders van het plaatselijk vervoersnet van elektriciteit stellen per premiecategorie, vermeld in titel VI, hoofdstuk IV, afdeling I, alle informatie waarover ze beschikken over de interpretatie- en beslissingsregels voor het verstrekken van die premies, alsook wijzigingen ervan, ter beschikking van het VEKA, op eenvoudig verzoek van het VEKA of uit eigen beweging.
```

### flemish-energy-decree-2010 p-609e4169c01eeba81c9fb795 (context by lk-577e1d42)

```text
§ 2. De kosten voor het thermische of warmwaterverbruik bij appartementengebouwen en multifunctionele gebouwen met een centrale bron voor verwarming, koeling of warmwatervoorziening die verschillende verbruikers binnen één gebouw bedient of met levering vanuit een warmte- of koudenet of een centrale bron die verschillende gebouwen bedient, worden onderverdeeld in energiekosten, onderhoudskosten, kosten voor hulpverbruik gerelateerd aan de geleverde verwarming, koeling of warmwatervoorziening en overige vaste kosten:
1° Onder energiekosten worden de kosten voor de afname van thermische energie uit een warmte- of koudenet of een centrale bron die verschillende gebouwen bedient, de brandstofkosten voor een centrale bron voor verwarming, koeling of warmwatervoorziening die verschillende verbruikers binnen één gebouw bedient of de kosten voor elektriciteit voor een centrale bron voor verwarming, koeling of warmwatervoorziening die elektriciteit verbruikt en waarbij water of koelmiddel gebruikt wordt voor het transporteren van de thermische energie naar de individuele eenheden in appartementengebouwen en multifunctionele gebouwen, verstaan. Deze energiekosten worden onderverdeeld in een deel voor verwarming, een deel voor koeling en een deel voor warmwatervoorziening, voor zover van toepassing.
2° Onder onderhoudskosten worden de kosten voor het onderhouden en keuren van de benodigde installaties verstaan, voor zover deze enkel bedoeld zijn voor de verwarming, koeling of warm watervoorziening in het appartementengebouw of multifunctioneel gebouw waarvoor de kosten verdeeld worden.
3° Onder kosten voor hulpverbruik worden kosten verstaan voor het energieverbruik dat nodig is voor de werking van de centrale bron voor verwarming, koeling of warmwatervoorziening die verschillende verbruikers bedient, of de warmtewisselaar of het leveringspunt in geval thermische energie geleverd wordt door een warmte- of koudenet of een centrale bron die verschillende gebouwen bedient, maar dat niet in hoofdzaak bijdraagt tot de geleverde energiedienst. Het energieverbruik nodig voor het transporteren van de thermische energie van de centrale bron voor verwarming en koeling of van de warmtewisselaar of het leveringspunt naar de individuele eenheden in appartementengebouwen en multifunctionele gebouwen wordt ook beschouwd als hulpverbruik.
4° Onder overige vaste kosten worden alle andere kosten, die niet onder de energiekosten, de onderhoudskosten of de kosten voor hulpverbruik gerekend kunnen worden, verstaan, maar die wel noodzakelijk zijn voor de verwarming, koeling of warmwatervoorziening en die betrekking hebben op het gebouw waarvoor de kosten verdeeld worden.
```

### flemish-energy-decree-2010 p-577e1d4283865f6b31f4876b (cited by lk-577e1d42)

```text
§ 3. Indien verwarming, koeling en/of warmwatervoorziening door dezelfde installatie worden verzorgd, moeten de energiekosten voor die installatie worden verdeeld in energiekosten voor verwarming, energiekosten voor koeling en energiekosten voor warmwatervoorziening. Afhankelijk van de beschikbare meetapparaten moet deze verdeling gebeuren op één van volgende manieren:
1° Indien er afzonderlijke verbruiksmeters geplaatst zijn ter hoogte van deze gemeenschappelijke installatie, die toelaten de geleverde hoeveelheid thermische energie per voorziening te kennen, namelijk voor verwarming, koeling en/of warmwatervoorziening, worden de energiekosten per voorziening verdeeld in verhouding met deze geleverde hoeveelheden thermische energie.
2° Indien er geen afzonderlijke verbruiksmeters geplaatst zijn ter hoogte van de gemeenschappelijke installatie, maar er wel individuele verbruiksmeters van het integrale type voor alle geleverde voorzieningen geïnstalleerd zijn, dan worden de energiekosten per voorziening verdeeld in verhouding tot de som van de individuele energiemetingen per voorziening, namelijk verwarming, koeling en/of warm water.
3° Indien er geen afzonderlijke verbruiksmeters geplaatst zijn ter hoogte van de gemeenschappelijke installatie, en er geen individuele verbruiksmeters van het integrale type voor alle geleverde voorzieningen beschikbaar zijn, dan moet er op een andere, voor de eindgebruikers van thermische energie transparante manier een schatting gemaakt worden van de verdeling van de energiekosten over de verschillende voorzieningen, namelijk verwarming, koeling en/of warm water. Waar mogelijk wordt wel gebruik gemaakt van de som van eventuele individuele verbruiksmeters van het integrale type, of een inschatting van de benodigde thermische energie voor warmwatervoorziening op basis van het geleverde volume aan warm water en de temperatuur van het water. De minister kan bijkomende voorwaarden bepalen voor de schatting van de verdeling van de energiekosten over de verschillende voorzieningen.
```

### flemish-energy-decree-2010 p-a102b19557759d714702e491 (context by lk-577e1d42)

```text
§ 4. De energiekosten voor verwarming of koeling worden opgedeeld in een deel variabele kost, en een deel vaste kost. Het deel van de energiekosten dat als variabele kost beschouwd wordt, is minstens 40% van deze kosten en ten hoogste 90%. Het overige deel is de vaste kost.
Het gedeelte dat als variabele kost beschouwd wordt, wordt verdeeld over de eindgebruikers van thermische energie in verhouding tot het verbruik, dat door de individuele verbruiksmeters voor het warmte- of koelingsverbruik, zoals bedoeld in artikel 1.1.1, § 2, 48/1°, gemeten wordt.
Het gedeelte dat als vaste kost beschouwd wordt, wordt verdeeld over de eindgebruikers van thermische energie zoals bepaald in het Burgerlijk Wetboek wat betreft mede-eigendom, of indien van toepassing zoals bepaald in de basisakte van de mede-eigendom, namelijk het aandeel in de mede-eigendom.
Indien er geen individuele verbruiksmeters voor verwarming zijn geïnstalleerd, wordt het gedeelte van de energiekosten voor verwarming dat als variabele kost beschouwd wordt, verdeeld volgens de aangegeven waarden op de warmtekostenverdelers. De eindgebruiker draagt bij in het variabele deel van de energiekosten in verhouding tot de som van de afgelezen waarden van de warmtekostenverdelers in zijn eigendom, rekening houdend met het afgiftevermogen van iedere radiator, in vergelijking met de som van de metingen van alle warmtekostenverdelers in het gebouw. Het afgiftevermogen van de radiator kan in rekening gebracht worden door een aangepaste schaal per warmtekostenverdeler, of via een evenredigheidsfactor in functie van het afgiftevermogen van de radiator.
Indien er geen individuele verbruiksmeters voor koeling zijn geïnstalleerd, worden de energiekosten voor koeling volledig beschouwd als een vaste kost.
```

### flemish-energy-decree-2010 p-94a8f039c69a392a7051b3ca (context by lk-57e31edb)

```text
§ 1. Onder de voorwaarden, vermeld in dit artikel, kunnen schulden kwijtgescholden worden die het OCMW heeft ten aanzien van het Vlaamse Gewest in het kader van de toekenning van steun voor energetische renovatieprojecten van noodkoopwoningen, nadat een noodkoper in gebreke is gebleven bij de terugbetaling van een noodkooplening.
De kwijtschelding wordt beperkt tot het bedrag van de onbetaalde hoofdsom van de noodkooplening waarvoor de noodkoper in gebreke blijft, verminderd met een franchise van 750 euro per individuele lening die ten laste blijft van het OCMW.
De kwijtschelding kan alleen worden ingeroepen nadat het OCMW de lening aan de noodkoper heeft opgezegd overeenkomstig de bepalingen die zijn opgenomen in de leningsovereenkomst die is afgesloten tussen het OCMW en de noodkoper, en nadat het OCMW aanspraak heeft gemaakt op de realisatie van de gestelde zakelijke en persoonlijke zekerheden.
Als een kwijtschelding is verleend, worden alle bedragen die het OCMW ontvangt van de noodkoper die in gebreke blijft, onmiddellijk overgemaakt aan het Vlaamse Gewest. Daarbij kunnen eventuele gerechtskosten die met de verdere invordering gepaard gaan, in mindering worden gebracht.
Als de kwijtschelding volledig of gedeeltelijk wordt geweigerd door een fout of nalatigheid van het OCMW, ongeacht enig opzet daartoe, wordt de uitstaande schuld ten aanzien van het Vlaamse Gewest en voor het bedrag dat niet kwijtgescholden wordt, door het OCMW afgelost. Het VEKA kan daarvoor de modaliteiten bepalen.
```

### flemish-energy-decree-2010 p-57e31edb805d024085553524 (cited by lk-57e31edb)

```text
§ 2. Het OCMW dient met ingang van 1 januari 2022 driejaarlijks een aanvraag tot kwijtschelding in bij het VEKA, uiterlijk tegen 30 juni. Daarbij worden alle dossiers van de vorige 36 maanden gegroepeerd.
De aanvraag wordt gemotiveerd en is voorzien van alle bewijsstukken die aantonen dat aan alle voorwaarden voor de kwijtschelding is voldaan.
Het VEKA onderzoekt de aanvraag en vraagt eventueel aanvullende stukken of inlichtingen op bij het OCMW.
Het VEKA bezorgt het aanvraagdossier, samen met zijn gemotiveerd advies, aan de minister.
```

### flemish-energy-decree-2010 p-8f5bfc8d8c735b36d9771ed7 (context by lk-57e31edb)

```text
§ 3. De minister beslist uiterlijk op 30 september over de aanvragen tot kwijtschelding.
```

### flemish-energy-decree-2010 p-0ddf0b9d17197e42a15662d1 (context by lk-58c5a28a)

```text
§ 2. Het VEKA maakt een rangschikking op van alle aanvragen met per aanvraag een gemotiveerd advies.
```

### flemish-energy-decree-2010 p-58c5a28a9e04c462da7acd8f (cited by lk-58c5a28a)

```text
§ 3. Tot de budgettaire enveloppe voor de oproep opgebruikt is, sluit de minister met de best gerangschikte promotoren van wie de subsidieaanvraag minstens de minimumscore behaalde een subsidieovereenkomst. Vooraleer de subsidieovereenkomsten worden ondertekend, worden ze per mededeling voorgelegd aan de Vlaamse Regering.
De subsidieovereenkomst bevat minstens de volgende elementen :
1° begunstigde;
2° toegekend steunbedrag;
3° resultaatsverbintenis;
4° looptijd;
5° uitbetalingsvoorwaarden;
6° toezicht en controle;
7° rapporteringsvoorwaarden;
8° mogelijkheid tot het vervroegd stopzetten van het project indien uit de opvolging zou blijken dat de uitvoering ervan niet voldoet aan de bepalingen van de subsidieovereenkomst.
De minister bezorgt een gemotiveerde beslissing aan de promotoren die vanwege de rangschikking van hun aanvraag niet in aanmerking komen voor een subsidie.
```

### flemish-energy-decree-2010 p-5e4b11f079c961864f058007 (context by lk-58c5a28a)

```text
De subsidie wordt als volgt uitbetaald :
1° een eerste schijf van 40 % van de subsidie wordt uitbetaald na ondertekening van de subsidieovereenkomst en na indiening van een schuldvordering bij het VEKA;
2° een tweede schijf van 25 % wordt uitbetaald na :
a) indiening van een schuldvordering;
b) ontvangst door het VEKA van een vorderingsverslag nadat een derde van de projecttermijn verlopen is. Dat vorderingsverslag bevat een gedetailleerd overzicht van de realisatie van de resultaatsverbintenis;
3° een derde schijf van 25 % wordt uitbetaald na :
a) indiening van een schuldvordering;
b) ontvangst door het VEKA van een vorderingsverslag nadat twee derde van de projecttermijn verlopen is. Dat vorderingsverslag bevat een gedetailleerd overzicht van de realisatie van de resultaatsverbintenis;
4° het saldo wordt uitbetaald nadat de looptijd, vermeld in artikel 7.2.19, § 3, 4° is verstreken en na :
a) indiening van een schuldvordering bij het VEKA;
b) indiening van een verklaring op erewoord van eer van de promotor dat de ingediende kosten niet gesubsidieerd werden of zullen worden door andere subsidieverstrekkers;
c) goedkeuring door het VEKA van het eindverslag, met inbegrip van het financiële verslag.
```

### flemish-energy-decree-2010 p-be567ca35acf21291ef98744 (context by lk-5b0ecf22)

```text
§ 4. Als de productieregistrator vaststelt dat er meer of minder garanties van oorsprong zijn toegekend dan het aantal waarop de eigenaar van de productie-installatie recht had, kan hij, nadat hij de eigenaar van de productie-installatie gehoord heeft, zijn oorspronkelijke beslissing met terugwerkende kracht wijzigen en een rechtzetting van de toegekende garanties van oorsprong doorvoeren.
```

### flemish-energy-decree-2010 p-5b0ecf220fce6f2e52390380 (cited by lk-5b0ecf22)

```text
In afwijking van artikel 6.2/3.1, § 1, hoeft er geen aparte aanvraag te worden ingediend als al een aanvraag tot toekenning van groenestroomcertificaten als vermeld in artikel 6.1.2, of een aanvraag tot toekenning van warmte-krachtcertificaten als vermeld in artikel 6.2.2, is ingediend. Die aanvraag wordt dan geacht deel uit te maken van de aanvraag tot toekenning van groenestroomcertificaten, vermeld in artikel 6.1.2, of de aanvraag tot toekenning van warmte-krachtcertificaten, vermeld in artikel 6.2.2.
In het geval, vermeld in het eerste lid, start de toekenning van garanties van oorsprong voor elektriciteit die opgewekt is uit hernieuwbare energiebronnen, op hetzelfde moment als de toekenning van groenestroomcertificaten, vermeld in artikel 6.1.7, derde lid, en start de toekenning van garanties van oorsprong voor elektriciteit die opgewekt is uit kwalitatieve warmte-krachtkoppeling op hetzelfde moment als de toekenning van warmte-krachtcertificaten, vermeld in artikel 6.2.7, derde lid.
```

### flemish-energy-decree-2010 p-6f9939da64e95115f261b736 (context by lk-5b0ecf22)

```text
In afwijking van artikel 6.2/3.5 wordt de eerste maandelijkse berekening, vermeld in artikel 6.2./3.4, op de volgende wijze uitgevoerd:
1° voor installaties die elektriciteit produceren uit zonne-energie: op basis van de elektriciteit die is geproduceerd vanaf de plaatsing van de productiemeter door de netbeheerder;
2° voor installaties met een elektrisch nominaal vermogen uit andere hernieuwbare energiebronnen dan zonne-energie of kwalitatieve warmte-krachtkoppeling dat kleiner is dan of gelijk aan 200 kW: op basis van de energie die is geproduceerd vanaf de datum van het verslag van het gelijkvormigheidsonderzoek of de controle van de technische installaties, vermeld in het Algemeen Reglement op de Elektrische Installaties, op voorwaarde dat de aanvraag wordt ontvangen binnen een jaar na de datum van dat verslag.
```

