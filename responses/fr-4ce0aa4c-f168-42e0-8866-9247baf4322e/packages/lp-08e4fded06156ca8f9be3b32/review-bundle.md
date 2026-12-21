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
  "seconds": 10.4,
  "detail": "run by the remote factory executor at 7dfa219ecce12dfb491440f6eca3a5c3e310127c"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.4,
  "detail": "run by the remote factory executor at 7dfa219ecce12dfb491440f6eca3a5c3e310127c"
 }
]
```

## lk-00e863d8-137c-470a-b65b-c4bbd76399ce

- inputSha256: `d6ae36d89e3c6b139e081888f4825fb8754c50f6ece388ba29c203a83f69f8af`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-447b7af81a86b2a8b60d5abe (context), flemish-energy-decree-2009/p-3de825b086e947dd67c7336a (cited), flemish-energy-decree-2009/p-73366566bce9764024d6cd44 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-00e863d8-137c-470a-b65b-c4bbd76399ce","kind":"obligation","title":"Flemish public-facing EPC display area thresholds","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-3de825b086e947dd67c7336a","versionId":"1540860","versionStart":"2026-03-21","quote":"§ 2. In gebouwen met een bruikbare vloeroppervlakte groter dan 1 000 m2 en waarin overheidsdiensten en instellingen gevestigd zijn die aan een groot aantal personen overheidsdiensten verstrekken, en die derhalve vaak door het publiek bezocht worden, wordt een geldig energieprestatiecertificaat aangebracht op een opvallende plaats die duidelijk zichtbaar is voor het publiek."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-3de825b086e947dd67c7336a","versionId":"1540860","versionStart":"2026-03-21","quote":"Vanaf 1 januari 2013 wordt de oppervlaktegrens, vermeld in het eerste lid, verlaagd tot 500 m2 en vanaf 1 januari 2015 tot 250 m2."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-3de825b086e947dd67c7336a","versionId":"1540860","versionStart":"2026-03-21","quote":"Met ingang van 1 januari 2013 wordt in niet-residentiële gebouwen met een totale bruikbare vloeroppervlakte van meer dan 500 m2, die frequent door het publiek worden bezocht, een geldig energieprestatiecertificaat aangebracht op een opvallende plaats die duidelijk zichtbaar is voor het publiek."},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-3de825b086e947dd67c7336a","versionId":"1540860","versionStart":"2026-03-21","quote":"De Vlaamse Regering bepaalt de nadere regels om de bruikbare vloeroppervlakte te bepalen."},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-3de825b086e947dd67c7336a","versionId":"1540860","versionStart":"2026-03-21","quote":"De Vlaamse Regering kan bepalen welke delen van het energieprestatiecertificaat aangebracht worden op een opvallende plaats die duidelijk zichtbaar is voor het publiek."}],"actor":{"text":"Buildings occupied by public-service institutions serving many people and frequently visited by the public; separately, qualifying frequently visited non-residential buildings.","evidenceIds":["e1"]},"action":{"text":"Article 11.2.1(2) requires a valid EPC visibly displayed in a prominent place. The public-service building floor-area threshold fell to 250 m² on 1 January 2015; the separate frequently visited non-residential threshold is above 500 m² from 1 January 2013.","evidenceIds":["e1","e2","e3","e4","e5"]},"limitations":["P1-011 package rq-488c35400f00d975c1a4601850509aad. Archived Codex version identifiers preserved; verify authentic current text and commencement, including 1 September 2026 for article 11.2/2.1.","Check actual usable floor area, public-visit and institutional conditions, certificate type and implementing rules on visible portions. Do not apply to every office or construction site.","Independent review required. No executable rule; empty collections do not imply absence."]}
```

## lk-019a77dd-79b3-484e-91dd-b17b8a074d06

- inputSha256: `bb83ed1273d478307f3a7ffe47f7691e3c47438ed182660c86109a4cf78012ea`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-b711e41ae1517a940d4c4f17 (context), flemish-energy-decree-2009/p-ae682ffec70ff4ff862bf4ff (cited), flemish-energy-decree-2009/p-e4ac82810b81b45132459c17 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-019a77dd-79b3-484e-91dd-b17b8a074d06","kind":"reference","title":"Delegated EPB requirements for works not requiring a planning permit or notification","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-ae682ffec70ff4ff862bf4ff","versionId":"1312295","versionStart":"2017-03-30","quote":"§ 2. De Vlaamse Regering bepaalt de EPB-eisen waaraan bestaande gebouwen moeten voldoen als werken, wijzigingen of handelingen uitgevoerd worden die de energieprestatie van het gebouw bepalen en daarvoor geen aanvraag van een omgevingsvergunning voor stedenbouwkundige handelingen, als vermeld in artikel 4.2.1, 1°, 6° en 7°, van de Vlaamse Codex Ruimtelijke Ordening, moet worden ingediend, of geen melding, als vermeld in artikel 4.2.2, § 1, van de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009, moet worden gedaan."}],"actor":{"text":"Flemish Government","evidenceIds":["e1"]},"action":{"text":"Determine EPB requirements for existing buildings when works, modifications or acts determining energy performance do not require the specified environmental planning permit application or notification.","evidenceIds":["e1"]},"conditions":[{"text":"Existing building; energy-performance-determining work; no specified permit application or notification required.","evidenceIds":["e1"]}],"limitations":["Article 11.1.1 §2. Absence of permit does not by itself establish absence of EPB requirements; verify implementing rules.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-01d3be0c-6e39-4b2d-b9a2-c4a9fb5a0339

- inputSha256: `8b8244955534e9222c77698cfc5d41e0b71d70e2515300b5eb4bb9c2966ef5b0`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-95fcd55aa066ad48c1b4f0ac (context), flemish-energy-decree-2009/p-cefa83e9874726dd1fde6a12 (cited), flemish-energy-decree-2009/p-9563a6571d695c349b440695 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-01d3be0c-6e39-4b2d-b9a2-c4a9fb5a0339","kind":"prohibition","title":"Household supply refusal restriction","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-cefa83e9874726dd1fde6a12","versionId":"1187889","versionStart":"2012-10-26","quote":"Behoudens in de gevallen bepaald door de Vlaamse Regering kan een leverancier niet weigeren een huishoudelijke afnemer te beleveren."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-cefa83e9874726dd1fde6a12","versionId":"1187889","versionStart":"2012-10-26","quote":"Dit artikel treedt in werking op een door de Vlaamse Regering vast te stellen datum."}],"actor":{"text":"Energy supplier","evidenceIds":["e1","e2"]},"action":{"text":"Must not refuse to supply household customer except in cases determined by Flemish Government.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Provision enters into force on a date set by Flemish Government.","evidenceIds":["e1","e2"]}],"exceptions":[{"text":"Government-defined cases.","evidenceIds":["e1","e2"]}],"limitations":["Article 4.3.2/1. Effective date and exceptions must be verified before use.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-028cb308-2d55-49ea-855d-4c5ea73d391a

- inputSha256: `6593ebf6c07618c4d0c21c61958e34f2540bccd5cc238f4e1c7ea78219601bef`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-2810816b518b890a08cd77e2 (context), flemish-energy-decree-2009/p-504bc532561cc058cf0dbe8c (cited), flemish-energy-decree-2009/p-9723766962829dff467316c9 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-028cb308-2d55-49ea-855d-4c5ea73d391a","kind":"reference","title":"Designation of general energy-decree supervisors","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-504bc532561cc058cf0dbe8c","versionId":"1311450","versionStart":"2017-04-01","quote":"§ 1. Tenzij dit decreet in een specifieke toezichthouder voorziet, worden de personeelsleden die bevoegd zijn om toezicht uit te oefenen op de naleving van de bepalingen van dit decreet en de uitvoeringsbesluiten ervan en om de niet-naleving hiervan vast te stellen in een verslag van vaststelling, aangeduid door de Vlaamse Regering."}],"actor":{"text":"Flemish Government","evidenceIds":["e1"]},"action":{"text":"Designate staff authorised to supervise compliance with the decree and implementing provisions and record noncompliance in a findings report.","evidenceIds":["e1"]},"conditions":[{"text":"No specific supervisor is provided by the decree.","evidenceIds":["e1"]}],"limitations":["Article 13.1.1 §1. Scope and inspection powers require separate verification; designation does not confer authority on Flie.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-02b5a13e-f524-4f4e-a43a-522b45d09969

- inputSha256: `d3aed9dddb62a671c4a58436436afd9137858c73baf63e35abc3244918f3718e`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-c07c8ffbde4168f0df8f04c7 (context), flemish-energy-decree-2009/p-63acf5654125526d28906da7 (cited), flemish-energy-decree-2009/p-e68f5dee88768b24f2583436 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-02b5a13e-f524-4f4e-a43a-522b45d09969","kind":"reference","title":"Flemish energy-house loan processing and construction invoice evidence","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-63acf5654125526d28906da7","versionId":"1540857","versionStart":"2026-03-21","quote":"§1. In het kader van de uitvoering van hun taak, vermeld in artikel 9.1.1, 1°, van dit decreet, kunnen de energiehuizen de volgende persoonsgegevens of categorieën van persoonsgegevens opvragen en verwerken:"},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-63acf5654125526d28906da7","versionId":"1540857","versionStart":"2026-03-21","quote":"3° de zakelijke rechten waarvan de kredietnemer houder is;"},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-63acf5654125526d28906da7","versionId":"1540857","versionStart":"2026-03-21","quote":"4° de volgende gegevens over het gebouw waarvoor de kredietnemer een lening aanvraagt:"},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-63acf5654125526d28906da7","versionId":"1540857","versionStart":"2026-03-21","quote":"a) de aard;"},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-63acf5654125526d28906da7","versionId":"1540857","versionStart":"2026-03-21","quote":"b) de ligging;"},{"id":"e6","sourceId":"flemish-energy-decree-2009","passageId":"p-63acf5654125526d28906da7","versionId":"1540857","versionStart":"2026-03-21","quote":"c) de ouderdom;"},{"id":"e7","sourceId":"flemish-energy-decree-2009","passageId":"p-63acf5654125526d28906da7","versionId":"1540857","versionStart":"2026-03-21","quote":"d) de eigendom of zakelijke rechten die erop zijn gevestigd;"},{"id":"e8","sourceId":"flemish-energy-decree-2009","passageId":"p-63acf5654125526d28906da7","versionId":"1540857","versionStart":"2026-03-21","quote":"5° de gegevens over de uitgevoerde werken waarvoor de kredietnemer een lening aanvraagt, met inbegrip van de facturen;"},{"id":"e9","sourceId":"flemish-energy-decree-2009","passageId":"p-63acf5654125526d28906da7","versionId":"1540857","versionStart":"2026-03-21","quote":"6° de gegevens over de toekenning van een rentesubsidie, vermeld in artikel 8.2.3, §1, van dit decreet;"}],"actor":{"text":"Energy houses performing the statutory task under article 9.1.1(1).","evidenceIds":["e1"]},"action":{"text":"Article 9.1.4(1) enumerates personal-data categories that energy houses may request and process for their loan task, including building characteristics, property rights and records of completed works including invoices.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9"]},"limitations":["P1-011 package rq-f2ece3b5471b70290ab4e27ed2907510; archived Codex versions beginning 21 March 2026. Verify authentic current version and date conditions.","Only an energy-house statutory permission; it does not authorise Flie or a contractor to collect sensitive household information. The assigned fragment ends before further purpose, loan-type, lawful basis, minimisation and retention qualifications; read the complete version and implementing conditions.","Independent review required. No executable rule; empty collections do not imply absence."]}
```

## lk-03c73054-b254-4a14-9f52-0586554de9b8

- inputSha256: `b61ae093890e20c2f394dc38aa6c3cc34202b65149d114b18f61b70a861cf123`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-6b93488bc81c3c62bd231477 (context), flemish-energy-decree-2009/p-fa215434f7a22546548cb14f (cited), flemish-energy-decree-2009/p-30005bc1234bcf7ec76f045a (context)

```json
{"schemaVersion":"1.1.0","id":"lk-03c73054-b254-4a14-9f52-0586554de9b8","kind":"obligation","title":"Prior regulator approval for shared network operating company","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-fa215434f7a22546548cb14f","versionId":"1507312","versionStart":"2025-01-01","quote":"Als een distributienetbeheerder voor de exploitatie van het distributienet, activiteiten inzake databeheer en de uitvoering van openbaredienstverplichtingen een beroep wil doen op een werkmaatschappij, moet voorafgaandelijk toestemming verkregen worden van de Vlaamse Nutsregulator."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-fa215434f7a22546548cb14f","versionId":"1507312","versionStart":"2025-01-01","quote":"De distributienetbeheerders kunnen op elk moment maar op één gezamenlijke werkmaatschappij een beroep doen gedurende een door de Vlaamse Nutsregulator aanvaarde periode. Die periode is voor iedere afzonderlijke distributienetbeheerder niet langer dan de duur van de aanwijzing van die distributienetbeheerder, maar is hernieuwbaar na afloop van die termijn."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-fa215434f7a22546548cb14f","versionId":"1507312","versionStart":"2025-01-01","quote":"De Vlaamse Regering bepaalt, na advies van de Vlaamse Nutsregulator, de nadere voorwaarden waaraan de distributienetbeheerder en de werkmaatschappij waarop ze een beroep wil doen, moeten voldoen. Die voorwaarden hebben in ieder geval betrekking op de voorwaarden, vermeld in artikel 4.1.4, § 2, en de (mede)zeggenschap van de distributienetbeheerder over de werkmaatschappij."},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-fa215434f7a22546548cb14f","versionId":"1507312","versionStart":"2025-01-01","quote":"De Vlaamse Nutsregulator geeft haar toestemming, zoals vermeld in het eerste lid, als zij van mening is dat de werkmaatschappij voldoet aan de voorwaarden die opgelegd zijn ter uitvoering van het vorige lid en aan de voorwaarden, vermeld in de artikelen 4.1.7 tot en met artikel 4.1.8/1."},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-fa215434f7a22546548cb14f","versionId":"1507312","versionStart":"2025-01-01","quote":"De Vlaamse Regering bepaalt de termijn waarbinnen de toestemming van de Vlaamse Nutsregulator moet worden gevraagd en de procedure voor het onderzoek en het verlenen van de toestemming."},{"id":"e6","sourceId":"flemish-energy-decree-2009","passageId":"p-fa215434f7a22546548cb14f","versionId":"1507312","versionStart":"2025-01-01","quote":"De Vlaamse Nutsregulator kan haar toestemming, vermeld in het eerste lid, intrekken wanneer zij van oordeel is dat niet langer voldaan is aan de voorwaarden ter uitvoering van het derde lid of aan de voorwaarden, vermeld in artikel 4.1.7 tot en met 4.1.8/1."}],"actor":{"text":"Distribution network operators and Flemish Utilities Regulator","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"action":{"text":"Obtain prior regulator consent before using operating company for network operation, data management and public-service obligations; use only one shared operating company at a time; consent may be withdrawn when conditions cease to be met.","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"timing":[{"text":"Approved period no longer than individual operator designation; renewable.","evidenceIds":["e1","e2","e3","e4","e5","e6"]}],"limitations":["Article 4.1.5. assigned blocks 1–6. Verify cross-referenced provisions, actual implementing rules, operative version and actor classification. Historical dates and monetary amounts are not verified current entitlements or sanctions. Delegated authority is not automatic permission.","Archived wording only; independent legal review required. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-c1c48b9f-6b09-464d-9ef8-2d842ea17e31

- inputSha256: `e1a40f9f629628033fb3ab4999dd312eaef520e63748e467729924f0deb1a6cb`
- dependencyDigests: `{}`
- passages: brussels-air-climate-energy-code-2013/p-8d0cf4dedf8512d0ccad99de (context), brussels-air-climate-energy-code-2013/p-0634cd19e3681d8de4af853d (cited), brussels-air-climate-energy-code-2013/p-7fc381cf4484761ac2c48e5c (context)

```json
{"schemaVersion":"1.1.0","id":"lk-c1c48b9f-6b09-464d-9ef8-2d842ea17e31","kind":"obligation","title":"COBRACE art. 2.2.28 § 1/1: from 1 January 2025 the heating systems of a project filed for an urban planning permit that consists only of new or assimilated-to-new EPB units must have heat generators meeting ecodesign requirements that produce heat only from electricity and/or renewable energy, and/or be connected to an efficient thermal energy network as defined by the government; from 1 January 2030 this also applies to projects that also or only contain heavily renovated EPB units; derogations follow § 2","jurisdiction":"BE-BRU","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-0634cd19e3681d8de4af853d","quote":"Vanaf 1 januari 2025 beantwoorden de verwarmingssystemen van een project waarvoor een aanvraag van een stedenbouwkundige vergunning is ingediend, dat uitsluitend uit ��n of meerdere nieuwe of met nieuw gelijkgestelde EPB-eenheden bestaat, aan de volgende voorwaarden:"},{"id":"e2","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-0634cd19e3681d8de4af853d","quote":"hun warmtegeneratoren voldoen aan de eisen inzake ecodesign en produceren warmte enkel vanaf elektriciteit en/of energie uit hernieuwbare bronnen;"},{"id":"e3","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-0634cd19e3681d8de4af853d","quote":"en/of ze zijn aangesloten op een effici�nt thermisch energienet zoals bepaald door de Regering."},{"id":"e4","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-0634cd19e3681d8de4af853d","quote":"Vanaf 1 januari 2030 beantwoorden de verwarmingssystemen van een project zoals vermeld in het eerste lid, dat ook of uitsluitend uit ��n of meerdere zwaar gerenoveerde EPB-eenheden bestaat, aan de in het eerste lid genoemde voorwaarden."},{"id":"e5","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-0634cd19e3681d8de4af853d","quote":"De Regering bepaalt de afwijkingscriteria, wanneer de naleving van de in de voorgaande paragrafen genoemde voorwaarden technisch, economisch of functioneel niet haalbaar is]2."}],"actor":{"text":"Designers, declarants and heating installers of Brussels projects under urban planning permit consisting of new or assimilated-to-new units (from 2030 also heavily renovated units).","evidenceIds":["e1","e4"]},"action":{"text":"Provide heating systems whose generators meet ecodesign and produce heat only from electricity and/or renewables, and/or connect to an efficient thermal network.","evidenceIds":["e2","e3"]},"exceptions":[{"text":"Derogation criteria set by the government where compliance is technically, economically or functionally not feasible.","evidenceIds":["e5"]}],"timing":[{"text":"Projects filed for a permit, new or assimilated units only: from 1 January 2025; projects also or only with heavily renovated units: from 1 January 2030.","evidenceIds":["e1","e4"]}],"limitations":["Archived Justel consolidation of the Brussels Ordinance of 2 May 2013 holding the Brussels Code of Air, Climate and Energy Management (COBRACE / BWLKE), Dutch text updated to 28 March 2025 (SHA-256 3ecf26ae…), art. 2.2.28 § 1/1. Later amendments and whether the quoted wording is in force on 9 December 2026 were not verified; the French text, equally authentic, was not compared.","Extraction anomaly: the archived copy replaces accented letters, ° and § by the replacement character U+FFFD (shown as �); the quotations keep it exactly. Justel amendment markers such as '[3 … ]3' are part of the quoted text.","Read literally, the 2025 date attaches to the project whose permit application has been filed; whether it means applications filed from that date was not verified.","'Efficient thermal energy network' is defined by government decree, not read.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-ebb0c557-69e7-48b0-9f0a-3d1d0345ada1

- inputSha256: `a70c45771945889353798d0453afe1ddaa55d813ecc81e11964b5ff374b865b6`
- dependencyDigests: `{}`
- passages: brussels-air-climate-energy-code-2013/p-031f6ebc06af6d04962d24bb (context), brussels-air-climate-energy-code-2013/p-831d838873db058fccb3e3ed (cited), brussels-air-climate-energy-code-2013/p-03601477bc93960a44b94021 (context), brussels-air-climate-energy-code-2013/p-aa014181145c5c13d5b24e6c (cited), brussels-air-climate-energy-code-2013/p-21b3c583b5ba9447fd37390f (context)

```json
{"schemaVersion":"1.1.0","id":"lk-ebb0c557-69e7-48b0-9f0a-3d1d0345ada1","kind":"obligation","title":"COBRACE arts. 2.2.15 and 2.2.17: the government sets EPB requirements technical installations must meet at installation, use, replacement or modernisation, and may require heating, air-conditioning and ventilation systems to have building automation and control systems from 31 December 2024 where technically and economically feasible; accessible parts of heating systems (heat generators, controls, circulation pumps) and of air-conditioning systems are checked by an EPB controller at installation, modification and regular intervals, and the controller gives users the results and cost-effective improvement recommendations","jurisdiction":"BE-BRU","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-831d838873db058fccb3e3ed","quote":"De Regering bepaalt de EPB-eisen waaraan de technische installaties moeten voldoen tijdens hun installatie, hun gebruik of hun vervanging of modernisering."},{"id":"e2","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-831d838873db058fccb3e3ed","quote":"de verwarmingssystemen, de klimaatregelingsystemen en de ruimteventilatiesystemen, vanaf 31 december 2024]2 met systemen voor gebouwautomatisering en -controle zijn uitgerust.]1"},{"id":"e3","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-aa014181145c5c13d5b24e6c","quote":"De toegankelijke delen van de verwarmingssystemen zoals de [2 warmtegenerator(en)]2, het (de) controlesyste(e)-m(en) en de circulatiepomp(en) worden bij de installatie, wijziging en met regelmatige tussenpozen gecontroleerd door een [4 EPB-controleur]4."},{"id":"e4","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-aa014181145c5c13d5b24e6c","quote":"De toegankelijke delen van de klimaatregelingssystemen zoals de koelinstallaties, de controlesystemen, de circulatiepompen worden bij de installatie, wijziging en op regelmatige tijdstippen door een EPB-controleur gecontroleerd]3."},{"id":"e5","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-aa014181145c5c13d5b24e6c","quote":"levert aan de gebruikers de resultaten van de controle en aanbevelingen voor een kosteneffici"}],"actor":{"text":"Installers and users of heating, air-conditioning and ventilation systems in Brussels; approved EPB controllers.","evidenceIds":["e1","e3"]},"action":{"text":"Installations meet government-set EPB requirements; heating and air-conditioning systems are checked by an EPB controller at installation, modification and periodically.","evidenceIds":["e1","e3","e4","e5"]},"conditions":[{"text":"Building automation and control may be required from 31 December 2024 where technically and economically feasible, as set by the government.","evidenceIds":["e2"]}],"timing":[{"text":"Checks at installation, at modification and at regular intervals set by the government.","evidenceIds":["e3","e4"]}],"limitations":["Archived Justel consolidation of the Brussels Ordinance of 2 May 2013 holding the Brussels Code of Air, Climate and Energy Management (COBRACE / BWLKE), Dutch text updated to 28 March 2025 (SHA-256 3ecf26ae…), arts. 2.2.15 and 2.2.17 §§ 1-3. Later amendments and whether the quoted wording is in force on 9 December 2026 were not verified; the French text, equally authentic, was not compared.","Extraction anomaly: the archived copy replaces accented letters, ° and § by the replacement character U+FFFD (shown as �); the quotations keep it exactly. Justel amendment markers such as '[3 … ]3' are part of the quoted text.","Art. 2.2.17 (p-aa014181145c5c13d5b24e6c) is a context passage outside the assigned packages.","The concrete requirements and check intervals are in the government decree on heating and air-conditioning systems (not read).","A heating installer's job in Flie could carry a field for the EPB controller's acceptance report reference; Flie must not state that a check was not required.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-efaf6103-79c0-4181-9210-30ee630290d2

- inputSha256: `6c8131ff77cd9a655d6df9bb8a6877476158373d9a4446d0a6ea9906322e1774`
- dependencyDigests: `{}`
- passages: brussels-air-climate-energy-code-2013/p-1dfd44d16140fb54ded6604c (context), brussels-air-climate-energy-code-2013/p-8c0ccfba0629ed69f254b5a4 (cited), brussels-air-climate-energy-code-2013/p-6b351b6cae18f3f71ec40ac3 (cited), brussels-air-climate-energy-code-2013/p-66b43cfa6486f437b0e49556 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-efaf6103-79c0-4181-9210-30ee630290d2","kind":"threshold","title":"COBRACE art. 2.2.3 § 2, future version (not yet in force): the government will set EPB requirements that EPB units must meet within ten and twenty years of the provision's entry into force; units in the building category of annex 2.1, 5, a) must reach a primary energy consumption of at most 275 kWh/m² per year within ten years 'en of' (and/or) at the latest in 2033, and 150 kWh/m² per year within twenty years","jurisdiction":"BE-BRU","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-8c0ccfba0629ed69f254b5a4","quote":"Art. 2_2.3.TOEKOMSTIG_RECHT."},{"id":"e2","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-8c0ccfba0629ed69f254b5a4","quote":"[3 De Regering legt de EPB-eisen vast waaraan de EPB-eenheden binnen tien en twintig jaar na de inwerkingtreding van deze bepaling moeten voldoen. De EPB-eenheden in de gebouwencategorie onder bijlage 2.1, 5, a), van dit Wetboek voldoen minstens aan een primair energieverbruik dat lager ligt of gelijk is aan 275 kWh/m2 per jaar binnen tien jaar en of ten laatste in 2033 en aan 150 kWh/m2 per jaar binnen twintig jaar na de inwerkingtreding van deze bepaling.]3."},{"id":"e3","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-6b351b6cae18f3f71ec40ac3","quote":"(3)<ORD 2024-03-07/16, art. 16,�2, 017; Inwerkingtreding : onbepaald >"}],"actor":{"text":"Holders of rights in existing EPB units in Brussels (category of annex 2.1, 5, a)), once the provision enters into force.","evidenceIds":["e2"]},"action":{"text":"Will have to reach at most 275 kWh/m² per year of primary energy within ten years ('en of', and/or, at the latest in 2033) and 150 kWh/m² per year within twenty years.","evidenceIds":["e2"]},"timing":[{"text":"Not yet in force: 'Inwerkingtreding : onbepaald'.","evidenceIds":["e1","e3"]},{"text":"Ten years ('en of', and/or, at the latest in 2033) and twenty years after entry into force.","evidenceIds":["e2"]}],"quantities":[{"text":"275 and 150 kWh/m² per year primary energy.","evidenceIds":["e2"]}],"limitations":["Archived Justel consolidation of the Brussels Ordinance of 2 May 2013 holding the Brussels Code of Air, Climate and Energy Management (COBRACE / BWLKE), Dutch text updated to 28 March 2025 (SHA-256 3ecf26ae…), art. 2.2.3 § 2 in the 'TOEKOMSTIG RECHT' version. Later amendments and whether the quoted wording is in force on 9 December 2026 were not verified; the French text, equally authentic, was not compared.","Extraction anomaly: the archived copy replaces accented letters, ° and § by the replacement character U+FFFD (shown as �); the quotations keep it exactly. Justel amendment markers such as '[3 … ]3' are part of the quoted text.","Justel prints a second version of this article headed 'TOEKOMSTIG RECHT' (future law) whose changes enter into force on a date not yet set ('Inwerkingtreding : onbepaald'); the proposition separates what the current version says from that future text.","Annex 2.1, 5, a) (the building category, understood as residential but not verified) was not read.","This is a likely driver of renovation demand, not a duty of contractors; Flie must not present it as in force.","The Dutch text reads 'binnen tien jaar en of ten laatste in 2033'; whether 2033 is a cumulative or an alternative limit is not clear from this wording, and the French text was not compared.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-f5745b27-5b16-4d8b-812b-a0730c118e2a

- inputSha256: `c63e02de46d803d2d075ddfeaae245647e517b7a5cf09c2f221f7f5f884c914f`
- dependencyDigests: `{}`
- passages: brussels-air-climate-energy-code-2013/p-643eb5bce24d78685895a834 (cited), brussels-air-climate-energy-code-2013/p-4a4204438725e90e66907948 (cited), brussels-air-climate-energy-code-2013/p-031f6ebc06af6d04962d24bb (context), brussels-air-climate-energy-code-2013/p-84a1d8c74795ebf43f2e33cb (context)

```json
{"schemaVersion":"1.1.0","id":"lk-f5745b27-5b16-4d8b-812b-a0730c118e2a","kind":"obligation","title":"COBRACE arts. 2.2.12 and 2.2.13: on a real-estate transaction (sale, rental, lease, transfer of real rights and similar, with listed exceptions) the person transacting for its own account or as intermediary shows the unit's energy performance information in the advertisement, gives a free copy of the EPB certificate or interim report on request and ensures the certificate information is in the deed; the holder has a valid certificate at signing, and for a new, assimilated or heavily renovated unit sold before the certificate exists an interim report under art. 2.2.12 suffices; the future holder becomes the declarant who files the EPB declaration if the deed says so, an interim report under one year old, by the EPB expert or architect, is attached and the transacting person gives the future holder the necessary information on the works","jurisdiction":"BE-BRU","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-4a4204438725e90e66907948","quote":"Elke persoon die, voor eigen rekening of als tussenpersoon, wenst over te gaan tot een vastgoedtransactie van EPB-eenheden, met inbegrip van de gedeeltelijke verkoop, de verhuring, de overdracht en de verlenging van een huurcontract"},{"id":"e2","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-4a4204438725e90e66907948","quote":"duidt in de bekendmaking hiervan ondubbelzinnig de informatie betreffende de energieprestatie van het goed aan zoals nader bepaald door de Regering;"},{"id":"e3","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-4a4204438725e90e66907948","quote":"bezorgt op elk verzoek gratis een kopie van het EPB-certificaat en/of van het tussentijdse verslag"},{"id":"e4","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-4a4204438725e90e66907948","quote":"beschikt de houder of de overdrager van de rechten op de EPB-eenheid over een geldig EPB-certificaat bij de ondertekening van de akte tussen de partijen."},{"id":"e5","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-4a4204438725e90e66907948","quote":"Indien de transactie betrekking heeft op een nieuwe, met nieuw gelijkgestelde of zwaar gerenoveerde EPB-eenheid en plaatsvindt vooraleer het in artikel 2.2.11, � 3, bedoelde EPB-certificaat beschikbaar is, wordt het tussentijdse verslag opgesteld krachtens artikel 2.2.12, voldoende geacht."},{"id":"e6","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-643eb5bce24d78685895a834","quote":"verwerft de hoedanigheid van aangever en dient de EPB-aangifte in wanneer aan de volgende drie voorwaarden is voldaan:"},{"id":"e7","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-643eb5bce24d78685895a834","quote":"wordt opgesteld door de EPB-deskundige of de architect;"},{"id":"e8","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-4a4204438725e90e66907948","quote":"verzekert er zich van dat de informatie over het EPB-certificaat of het tussentijdse verslag en in voorkomend geval het samenvattende rapport in de akte van de vastgoedtransactie wordt opgenomen."},{"id":"e9","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-643eb5bce24d78685895a834","quote":"de persoon die voor eigen rekening, of als tussenpersoon de in artikel 2.2.13, � 1, bedoelde vastgoedtransactie verricht, verstrekt aan de toekomstige houder of overnemer van het recht op de EPB-eenheid de nodige informatie over de werkzaamheden"},{"id":"e10","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-643eb5bce24d78685895a834","quote":"de akte van de vastgoedtransactie bepaalt dat de toekomstige houder of de overnemer van het recht op de EPB-eenheid die het voorwerp uitmaakt van een vastgoedtransactie, zoals bedoeld in artikel 2.2.13, � 1, de aangever is;"},{"id":"e11","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-643eb5bce24d78685895a834","quote":"een tussentijds verslag van minder dan ��n jaar:"},{"id":"e12","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-643eb5bce24d78685895a834","quote":"is gekoppeld aan de akte van de vastgoedtransactie;"},{"id":"e13","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-643eb5bce24d78685895a834","quote":"wordt ondertekend met de bijhorende bewijsstukken en het rekenbestand door de partijen bij de akte van de vastgoedtransactie;"},{"id":"e14","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-643eb5bce24d78685895a834","quote":"waarvoor een EPB-voorstel bij de aanvraag van een stedenbouwkundige vergunning werd gevoegd,"}],"actor":{"text":"Seller, landlord or intermediary of a Brussels EPB unit, including a contractor-developer selling units it built.","evidenceIds":["e1"]},"action":{"text":"Shows energy performance information in adverts, provides the certificate or interim report on request, has a valid certificate at signing and ensures it is mentioned in the deed.","evidenceIds":["e2","e3","e4","e8"]},"conditions":[{"text":"For a unit sold before its post-works certificate exists, an art. 2.2.12 interim report suffices; where an EPB proposal was attached to the urban planning permit application, the buyer then becomes declarant when three conditions are met: the deed so provides, an interim report under one year old drawn up by the EPB expert or architect is attached to the deed (signed by the parties, with the supporting documents and calculation file), and the person carrying out the transaction gives the buyer the necessary information on the works.","evidenceIds":["e5","e6","e14","e10","e11","e7","e12","e13","e9"]}],"limitations":["Archived Justel consolidation of the Brussels Ordinance of 2 May 2013 holding the Brussels Code of Air, Climate and Energy Management (COBRACE / BWLKE), Dutch text updated to 28 March 2025 (SHA-256 3ecf26ae…), arts. 2.2.12 and 2.2.13 §§ 1-2 (as replaced by the ordinance of 7 March 2024, in force 1 April 2024). Later amendments and whether the quoted wording is in force on 9 December 2026 were not verified; the French text, equally authentic, was not compared.","Extraction anomaly: the archived copy replaces accented letters, ° and § by the replacement character U+FFFD (shown as �); the quotations keep it exactly. Justel amendment markers such as '[3 … ]3' are part of the quoted text.","Excluded transactions (expropriation, partition, servitudes, mortgages, marriage contracts) are listed in § 1 and not repeated here.","Relevant to contractors only when they sell or let units (developer role).","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-energy-decree-2009 p-447b7af81a86b2a8b60d5abe (context by lk-00e863d8-137c-470a-b65b-c4bbd76399ce)

```text
§ 1. De Vlaamse Regering kan de eigenaars, de houders van een zakelijk recht of gebruikers van een gebouw opleggen dat het gebouw over een energieprestatiecertificaat moet beschikken. De Vlaamse Regering kan een lijst van type gebouwen vaststellen die geacht worden steeds energie te verbruiken om een specifieke binnentemperatuur te bereiken.
Het energieprestatiecertificaat bevat referentiewaarden op basis waarvan de energieprestaties van het gebouw kunnen worden beoordeeld en vergeleken met die van andere gebouwen. In het energieprestatiecertificaat worden ook aanbevelingen opgenomen voor de kostenefficiënte verbetering van de energieprestatie van het gebouw of tips voor goed gebruikersgedrag.
De Vlaamse Regering bepaalt de berekeningsmethode, de verdere inhoud en de vorm van het energieprestatiecertificaat.
De Vlaamse Regering kan ook nadere regels vastleggen voor de labeling van gebouwen, gebouweenheden of groepen van gebouwen en gebouweenheden. De Vlaamse Regering kan daarbij bepalen dat gebouwen, gebouweenheden of groepen van gebouwen of gebouweenheden een minimaal energieprestatielabel behalen. De Vlaamse Regering kan daarbij een onderscheid maken naar type van gebouw of gebouweenheid.
De geldigheidsduur van een energieprestatiecertificaat kan niet langer zijn dan tien jaar. De Vlaamse Regering bepaalt de gevallen waarin een energieprestatiecertificaat kan worden ingetrokken of aangepast.
```

### flemish-energy-decree-2009 p-3de825b086e947dd67c7336a (cited by lk-00e863d8-137c-470a-b65b-c4bbd76399ce)

```text
§ 2. In gebouwen met een bruikbare vloeroppervlakte groter dan 1 000 m2 en waarin overheidsdiensten en instellingen gevestigd zijn die aan een groot aantal personen overheidsdiensten verstrekken, en die derhalve vaak door het publiek bezocht worden, wordt een geldig energieprestatiecertificaat aangebracht op een opvallende plaats die duidelijk zichtbaar is voor het publiek.
Vanaf 1 januari 2013 wordt de oppervlaktegrens, vermeld in het eerste lid, verlaagd tot 500 m2 en vanaf 1 januari 2015 tot 250 m2.
Met ingang van 1 januari 2013 wordt in niet-residentiële gebouwen met een totale bruikbare vloeroppervlakte van meer dan 500 m2, die frequent door het publiek worden bezocht, een geldig energieprestatiecertificaat aangebracht op een opvallende plaats die duidelijk zichtbaar is voor het publiek.
De Vlaamse Regering bepaalt de nadere regels om de bruikbare vloeroppervlakte te bepalen.
De Vlaamse Regering kan bepalen welke delen van het energieprestatiecertificaat aangebracht worden op een opvallende plaats die duidelijk zichtbaar is voor het publiek.
```

### flemish-energy-decree-2009 p-73366566bce9764024d6cd44 (context by lk-00e863d8-137c-470a-b65b-c4bbd76399ce)

```text
§3. Elke verkoper, verhuurder, erfpachtgever, opstalgever, houder van een zakelijk recht, en ook de opdrachthouder, lasthebber of gevolmachtigde, vermeldt de volgende gegevens in alle commerciële advertenties die hij plaatst of laat plaatsen voor de verkoop of verhuur van een gebouw of de vestiging van een zakelijk recht erop, dat conform paragraaf 1 over een energieprestatiecertificaat beschikt:
1° de energiescore of het label, bepaald op basis van de energiescore, zoals vermeld op het energieprestatiecertificaat;
2° het aandeel hernieuwbare energie of het label, bepaald op basis van het aandeel hernieuwbare energie, zoals vermeld op het energieprestatiecertificaat;
3° de unieke code van het energieprestatiecertificaat of het adres van het gebouw.
```

### flemish-energy-decree-2009 p-b711e41ae1517a940d4c4f17 (context by lk-019a77dd-79b3-484e-91dd-b17b8a074d06)

```text
§ 1. De Vlaamse Regering bepaalt de EPB-eisen waaraan gebouwen moeten voldoen waarvoor een aanvraag tot het verkrijgen van een de omgevingsvergunning voor stedenbouwkundige handelingen, als vermeld in artikel 4.2.1, 1°, 6° en 7°, van de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009, wordt ingediend.
De invoering van de meldingsplicht, vermeld in artikel 4.2.2, § 1, van de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009 laat voor de gebouwen, vermeld in het eerste lid, de door de Vlaamse Regering op grond van het eerste lid vastgestelde EPB-eisen onverminderd van toepassing.
Bij het vaststellen van de eisen wordt een onderscheid gemaakt tussen nieuwe en bestaande gebouwen. Er kan ook een onderscheid gemaakt worden tussen verschillende categorieën gebouwen. De Vlaamse Regering bepaalt welke EPB-eisen overeenkomen met een bijna-energieneutraal gebouw. De Vlaamse Regering zorgt er in dat kader voor dat :
1° uiterlijk op 1 januari 2021 de EPB-eisen voor alle nieuwe gebouwen overeenkomen met de EPB-eisen voor bijna-energieneutrale gebouwen;
2° na 31 december 2018 nieuwe gebouwen waarin overheidsinstanties zijn gehuisvest die eigenaar zijn van deze gebouwen, bijna-energieneutrale gebouwen zijn.
Als op een gebouw EPB-eisen van toepassing zijn, gelden die voor de totaliteit van de werken, handelingen en wijzigingen die aan het gebouw uitgevoerd worden en dus ook voor de werken, handelingen en wijzigingen die op zich niet vergunningsplichtig zijn.
Indien een gebouw waarvoor geen energie wordt verbruikt om een specifieke binnentemperatuur te verkrijgen, binnen de twaalf maanden na de ingebruikname van de werken waarvoor conform artikel 4.2.1, 1°, 6° en 7°, en artikel 4.2.2 van de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009 een omgevingsvergunning werd aangevraagd of een melding werd gedaan, wordt aangepast om alsnog energie te verbruiken om een specifiek binnenklimaat te creëren, dan moet alsnog worden voldaan aan de EPB-eisen die van toepassing zouden zijn geweest mocht in het gebouw vanaf het begin energie zijn verbruikt om een specifiek binnenklimaat te creëren.
In afwijking van het vijfde lid kan de Vlaamse Regering een lijst van type gebouwen vaststellen die geacht worden steeds energie te verbruiken om een specifieke binnentemperatuur te bereiken.
```

### flemish-energy-decree-2009 p-ae682ffec70ff4ff862bf4ff (cited by lk-019a77dd-79b3-484e-91dd-b17b8a074d06)

```text
§ 2. De Vlaamse Regering bepaalt de EPB-eisen waaraan bestaande gebouwen moeten voldoen als werken, wijzigingen of handelingen uitgevoerd worden die de energieprestatie van het gebouw bepalen en daarvoor geen aanvraag van een omgevingsvergunning voor stedenbouwkundige handelingen, als vermeld in artikel 4.2.1, 1°, 6° en 7°, van de Vlaamse Codex Ruimtelijke Ordening, moet worden ingediend, of geen melding, als vermeld in artikel 4.2.2, § 1, van de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009, moet worden gedaan.
```

### flemish-energy-decree-2009 p-e4ac82810b81b45132459c17 (context by lk-019a77dd-79b3-484e-91dd-b17b8a074d06)

```text
De Vlaamse Regering legt de berekeningsmethode van de energieprestatie van een gebouw vast op basis van het algemene kader in de bijlage van de richtlijn 2010/31/EG.
De Vlaamse Regering kan daarbij bepalen dat gebouwen die gebruikmaken van innovatieve bouwconcepten of technologieën een alternatieve berekeningsmethode mogen toepassen. De Vlaamse Regering kan daarbij afwijkingen toestaan van de indieningstermijn, vermeld in artikel 11.1.8, § 1.
De Vlaamse Regering kan in het kader van de toepassing van de berekeningsmethode kwaliteitseisen en kwaliteitscontroles opleggen aan aannemers van werken en diensten en aan verslaggevers. De Vlaamse Regering kan nadere regels bepalen voor de manier waarop die eisen en controles worden uitgevoerd. De Vlaamse Regering kan eisen bepalen waaraan de personen of organisaties die de controles uitvoeren moeten voldoen.
De energieprestatie van een gebouw wordt op transparante wijze uitgedrukt.
```

### flemish-energy-decree-2009 p-95fcd55aa066ad48c1b4f0ac (context by lk-01d3be0c-6e39-4b2d-b9a2-c4a9fb5a0339)

```text
De Vlaamse Regering kan bij het bepalen van de EPB-eisen voor nieuwe gebouwen en bestaande gebouwen die ingrijpend worden gerenoveerd, vastleggen dat een minimumniveau van energie uit hernieuwbare energiebronnen moet worden gehaald.
```

### flemish-energy-decree-2009 p-cefa83e9874726dd1fde6a12 (cited by lk-01d3be0c-6e39-4b2d-b9a2-c4a9fb5a0339)

```text
Behoudens in de gevallen bepaald door de Vlaamse Regering kan een leverancier niet weigeren een huishoudelijke afnemer te beleveren.
Dit artikel treedt in werking op een door de Vlaamse Regering vast te stellen datum.
```

### flemish-energy-decree-2009 p-9563a6571d695c349b440695 (context by lk-01d3be0c-6e39-4b2d-b9a2-c4a9fb5a0339)

```text
De beheerder van het gesloten distributienet behandelt alle persoonlijke en commerciële gegevens die hij bij de uitoefening van zijn taken verwerft strikt vertrouwelijk.
De beheerder van het gesloten distributienet neemt de nodige maatregelen om de toegang tot die gegevens en de verwerking van die gegevens te beperken tot de leden van het orgaan dat belast is met zijn dagelijkse leiding en de personeelsleden die deze gegevens nodig hebben voor de uitoefening van hun taken.
```

### flemish-energy-decree-2009 p-2810816b518b890a08cd77e2 (context by lk-028cb308-2d55-49ea-855d-4c5ea73d391a)

```text
Internationale organisaties en Europese instellingen die op basis van een zetelakkoord of een verdrag in België van belastingen op hun officieel gebruik zijn vrijgesteld, en die in de loop van het heffingsjaar volgens het toegangsregister titularis waren van een afnamepunt als vermeld in artikel 14.1.1, worden vrijgesteld van de heffing, vermeld in deze titel.
De organisaties en instellingen, vermeld in het eerste lid, kunnen bij de toegangshouder van het afnamepunt de terugbetaling vragen van de bij hen, conform artikel 14.2.2, § 1, door de toegangshouder van het afnamepunt geïnde bedragen. Indien die toegangshouder dat bedrag op basis van de procedure, vermeld in artikel 14.2.2, § 2, al ten gunste van het Energiefonds heeft doorgestort, dan wordt het verschil door hem in mindering gebracht van het bedrag van de heffing dat de toegangshouder op de volgende vervaldatum moet storten.
De Vlaamse Regering kan nadere regels vastleggen met betrekking tot de procedure voor de teruggave of verrekening, vermeld in het tweede lid.
```

### flemish-energy-decree-2009 p-504bc532561cc058cf0dbe8c (cited by lk-028cb308-2d55-49ea-855d-4c5ea73d391a)

```text
§ 1. Tenzij dit decreet in een specifieke toezichthouder voorziet, worden de personeelsleden die bevoegd zijn om toezicht uit te oefenen op de naleving van de bepalingen van dit decreet en de uitvoeringsbesluiten ervan en om de niet-naleving hiervan vast te stellen in een verslag van vaststelling, aangeduid door de Vlaamse Regering.
```

### flemish-energy-decree-2009 p-9723766962829dff467316c9 (context by lk-028cb308-2d55-49ea-855d-4c5ea73d391a)

```text
§ 2. De Vlaamse Regering wijst de bepalingen van dit decreet aan waarvoor de personeelsleden, vermeld in paragraaf 1, bevoegd zijn.
```

### flemish-energy-decree-2009 p-c07c8ffbde4168f0df8f04c7 (context by lk-02b5a13e-f524-4f4e-a43a-522b45d09969)

```text
Een overheidsinstantie die een verwarmd of gekoeld gebouw of gebouweenheid gebruikt waarvan het zelf geen volle eigenaar is of waarvoor het niet over een erfpacht of opstalrecht beschikt, treedt in onderhandeling over het sluiten van een overeenkomst met respectievelijk de volle eigenaar, erfpachtgever of opstalgever van het gebouw of de gebouweenheid in kwestie met het oog op de renovatie van het gebouw of de gebouweenheid tot de minimale energieprestatieniveaus, vermeld in artikel 7.8.2, §1.
De onderhandeling, vermeld in het eerste lid, vindt minstens plaats in de volgende gevallen:
1° het gebruiksrecht van de overheidsinstantie op het gebouw wordt verlengd; 2° aan het gebouw worden stedenbouwkundige handelingen uitgevoerd als ver-
meld in artikel 4.2.1, 1°, 6° en 7°, van de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009;
3° er worden meldingsplichtige handelingen uitgevoerd als vermeld in artikel 2, 3, 4 en 5/1 van het besluit van de Vlaamse Regering van 16 juli 2010 betreffende de meldingsplichtige handelingen ter uitvoering van de Vlaamse Codex Ruimtelijke Ordening.
Als de partijen niet tot een minnelijke overeenkomst komen, wordt het geschil voorgelegd aan de vrederechter.
```

### flemish-energy-decree-2009 p-63acf5654125526d28906da7 (cited by lk-02b5a13e-f524-4f4e-a43a-522b45d09969)

```text
§1. In het kader van de uitvoering van hun taak, vermeld in artikel 9.1.1, 1°, van dit decreet, kunnen de energiehuizen de volgende persoonsgegevens of categorieën van persoonsgegevens opvragen en verwerken:
1° de volgende gegevens over de kredietnemer:
a) het huidige adres en de vorige adressen en de contactgegevens;
b) de gezinssamenstelling, de personen ten laste en de personen die samenwonen met de kredietnemer;
c) de handicap van de persoon van de kredietnemer, of van de personen die samenwonen met de kredietnemer;
d) de burgerlijke staat;
2° de volgende gegevens over het inkomen van de kredietnemer, of het inkomen van de personen met wie de kredietnemer samenwoont:
a) het gezamenlijk belastbaar inkomen;
b) het afzonderlijk belastbaar inkomen;
c) het leefloon;
d) de inkomensvervangende tegemoetkoming voor personen met een handicap;
e) de beroepsinkomsten die van belasting vrijgesteld zijn, uit het buitenland of verworven bij een Europese of internationale instelling;
3° de zakelijke rechten waarvan de kredietnemer houder is;
4° de volgende gegevens over het gebouw waarvoor de kredietnemer een lening aanvraagt:
a) de aard;
b) de ligging;
c) de ouderdom;
d) de eigendom of zakelijke rechten die erop zijn gevestigd;
5° de gegevens over de uitgevoerde werken waarvoor de kredietnemer een lening aanvraagt, met inbegrip van de facturen;
6° de gegevens over de toekenning van een rentesubsidie, vermeld in artikel 8.2.3, §1, van dit decreet;
```

### flemish-energy-decree-2009 p-e68f5dee88768b24f2583436 (context by lk-02b5a13e-f524-4f4e-a43a-522b45d09969)

```text
7° alle andere gegevens dan de gegevens, vermeld in punt 1° tot en met 6°, die verband houden met de leningsvoorwaarden die de Vlaamse Regering krachtens dit decreet of krachtens de Vlaamse Codex Wonen van 2021 vaststelt en die noodzakelijk zijn om de lening toe te kennen.
De Vlaamse Regering bepaalt voor welk type lening welke persoonsgegevens of categorieën van persoonsgegevens opgevraagd en verwerkt kunnen worden.
Om na te gaan of de kredietnemer recht heeft op de lening, kan het energiehuis, conform artikel 6, lid 1, c), en artikel 9, lid 2, g), van de algemene verordening gegevensbescherming, een beroep doen op de bevoegde diensten van de Federale Overheidsdienst Financiën, op het Rijksregister, op de Kruispuntbank van de Sociale Zekerheid, op het VEKA, op de lokale besturen, op het uniek loket in de zin van artikel 12.6.1 van dit decreet en artikel 5.75/1 van de Vlaamse Codex Wonen van 2021 en op het toegangsregister om digitaal toegang te krijgen tot de noodzakelijke gegevens, conform de regelgeving over de bescherming van natuurlijke personen bij de verwerking van persoonsgegevens die van toepassing is bij de mededeling van persoonsgegevens, zoals ze, in voorkomend geval, op federaal of Vlaams niveau verder is of wordt gespecificeerd.
Voor de unieke identificatie van de betrokkene kan het ondernemingsnummer, het rijksregisternummer of het vreemdelingennummer opgevraagd en verwerkt worden.
De vastgestelde handicap van de kredietnemer of zijn inwonende gezinsleden wordt opgevraagd en verwerkt conform artikel 9, lid 2, g), van de algemene verordening gegevensbescherming. De gegevens over een handicap worden opgevraagd en verwerkt om het aantal personen ten laste te bepalen. Alleen het statuut van de persoon kan worden opgevraagd en verwerkt.
Voor de verwerking van persoonsgegevens in het kader van de toekenning van een lening zijn de energiehuizen de verwerkingsverantwoordelijke, vermeld in artikel 4, 7), van de algemene verordening gegevensbescherming.
De Vlaamse Regering bepaalt voor de verwerking van persoonsgegevens een bewaartermijn. De voormelde termijn is niet langer dan noodzakelijk is voor de toepassing van de regels die bij of krachtens dit artikel en artikel 8.2.2 zijn vastgesteld, of voor de toepassing van artikel 13.4.13, en is niet langer dan dertig jaar.
```

### flemish-energy-decree-2009 p-6b93488bc81c3c62bd231477 (context by lk-03c73054-b254-4a14-9f52-0586554de9b8)

```text
§ 4. De voorwaarden en gevallen waarin kan of moet worden overgegaan tot wijziging van de aanwijzing of beëindiging van de aanwijzing van de netbeheerder, vermeld in § 1, 2°, bepalen onder meer dat de aanwijzing van de netbeheerder eindigt bij faillissement, ontbinding of fusie en dat de Vlaamse Nutsregulator de aanwijzing van een netbeheerder kan herroepen, op voorwaarde dat die werd gehoord of naar behoren werd opgeroepen, bij :
1° een significante wijziging in het aandeelhouderschap van de netbeheerder of de werkmaatschappij waarop de netbeheerder een beroep doet, die de onafhankelijkheid van het beheer van het net of de activiteiten inzake databeheer in kwestie in gevaar zou kunnen brengen;
2° een grove tekortkoming van de netbeheerder of de werkmaatschappij waarop hij een beroep doet, met betrekking tot de verplichtingen krachtens dit decreet of de uitvoeringsbepalingen ervan.
3° een grove tekortkoming met betrekking tot de naleving van de algemene verordening gegevensbescherming.
```

### flemish-energy-decree-2009 p-fa215434f7a22546548cb14f (cited by lk-03c73054-b254-4a14-9f52-0586554de9b8)

```text
Als een distributienetbeheerder voor de exploitatie van het distributienet, activiteiten inzake databeheer en de uitvoering van openbaredienstverplichtingen een beroep wil doen op een werkmaatschappij, moet voorafgaandelijk toestemming verkregen worden van de Vlaamse Nutsregulator.
De distributienetbeheerders kunnen op elk moment maar op één gezamenlijke werkmaatschappij een beroep doen gedurende een door de Vlaamse Nutsregulator aanvaarde periode. Die periode is voor iedere afzonderlijke distributienetbeheerder niet langer dan de duur van de aanwijzing van die distributienetbeheerder, maar is hernieuwbaar na afloop van die termijn.
De Vlaamse Regering bepaalt, na advies van de Vlaamse Nutsregulator, de nadere voorwaarden waaraan de distributienetbeheerder en de werkmaatschappij waarop ze een beroep wil doen, moeten voldoen. Die voorwaarden hebben in ieder geval betrekking op de voorwaarden, vermeld in artikel 4.1.4, § 2, en de (mede)zeggenschap van de distributienetbeheerder over de werkmaatschappij.
De Vlaamse Nutsregulator geeft haar toestemming, zoals vermeld in het eerste lid, als zij van mening is dat de werkmaatschappij voldoet aan de voorwaarden die opgelegd zijn ter uitvoering van het vorige lid en aan de voorwaarden, vermeld in de artikelen 4.1.7 tot en met artikel 4.1.8/1.
De Vlaamse Regering bepaalt de termijn waarbinnen de toestemming van de Vlaamse Nutsregulator moet worden gevraagd en de procedure voor het onderzoek en het verlenen van de toestemming.
De Vlaamse Nutsregulator kan haar toestemming, vermeld in het eerste lid, intrekken wanneer zij van oordeel is dat niet langer voldaan is aan de voorwaarden ter uitvoering van het derde lid of aan de voorwaarden, vermeld in artikel 4.1.7 tot en met 4.1.8/1.
```

### flemish-energy-decree-2009 p-30005bc1234bcf7ec76f045a (context by lk-03c73054-b254-4a14-9f52-0586554de9b8)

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

### brussels-air-climate-energy-code-2013 p-8d0cf4dedf8512d0ccad99de (context by lk-c1c48b9f-6b09-464d-9ef8-2d842ea17e31)

```text
Art. 2.2.27. [1 anaf 1 september 2021 is het verboden kolengestookte warmtegeneratoren te plaatsen voor de verwarming van lokalen en/of voor de productie van sanitair warm water. ]1
----------
(1)<Ingevoegd bij ORD 2021-06-17/10, art. 20, 012; Inwerkingtreding : 05-07-2021>
```

### brussels-air-climate-energy-code-2013 p-0634cd19e3681d8de4af853d (cited by lk-c1c48b9f-6b09-464d-9ef8-2d842ea17e31)

```text
Art. 2.2.28.[1 ]1� 1. [2 Elke verwarmingsketel aangedreven met vloeibare brandstof die nss 1 juni 2025 wordt ge�nstalleerd, moet aan de volgende voorwaarden voldoen:
1� hij wordt uitsluitend aangedreven door een hernieuwbare vloeibare brandstof; en
2� zijn thermisch rendement en zijn deeltjesuitstoot zijn gelijkwaardig aan die van gascondensatieketels.
Voor de toepassing van dit artikel wordt onder "hernieuwbare vloeibare brandstof" verstaan: een vloeibare brandstof voor verwarming die uitsluitend gemaakt is op basis van biomassa en die voldoet aan de duurzaamheidscriteria aangetoond in overeenstemming met de krachtens artikel 28 van de ordonnantie van 19 juli 2001 betreffende de organisatie van de elektriciteitsmarkt in het Brussels Hoofdstedelijk Gewest opgestelde bepalingen]2.
[2 � 1/1. Vanaf 1 januari 2025 beantwoorden de verwarmingssystemen van een project waarvoor een aanvraag van een stedenbouwkundige vergunning is ingediend, dat uitsluitend uit ��n of meerdere nieuwe of met nieuw gelijkgestelde EPB-eenheden bestaat, aan de volgende voorwaarden:
1� hun warmtegeneratoren voldoen aan de eisen inzake ecodesign en produceren warmte enkel vanaf elektriciteit en/of energie uit hernieuwbare bronnen;
2� en/of ze zijn aangesloten op een effici�nt thermisch energienet zoals bepaald door de Regering.
Vanaf 1 januari 2030 beantwoorden de verwarmingssystemen van een project zoals vermeld in het eerste lid, dat ook of uitsluitend uit ��n of meerdere zwaar gerenoveerde EPB-eenheden bestaat, aan de in het eerste lid genoemde voorwaarden.]2
[2 � 1/2. Onverminderd de voorgaande paragrafen, kunnen voorwaarden gericht op het beperken van de plaatsing en het gebruik van ineffici�nte warmtegeneratoren, in termen van energierendement of deeltjesuitstoot, worden vastgelegd door de Regering die ze naargelang de categorie, de ouderdom en de grootte van de uitrusting kan onderscheiden.]2
� 2. [2 De Regering bepaalt de afwijkingscriteria, wanneer de naleving van de in de voorgaande paragrafen genoemde voorwaarden technisch, economisch of functioneel niet haalbaar is]2.
De verzoeken tot afwijking worden bij Leefmilieu Brussel ingediend.
De Regering [2 ...]2 bepaalt de onderzoeksprocedure voor de verzoeken tot afwijking.
De Regering organiseert de wijze waarop beroep kan worden ingesteld tegen de afwezigheid van een beslissing binnen de voorziene termijn of tegen de beslissing van Leefmilieu Brussel tot weigering van de afwijking, rekening houdend met de volgende elementen :
1� het beroep wordt aangetekend bij het Milieucollege ;
2� het beroep dient binnen dertig werkdagen na de ontvangst van de kennisgeving van de beslissing of na het verstrijken van de termijn om een uitspraak te doen aan het Milieucollege te worden gericht per aangetekend schrijven ;
3� de beslissing van het Milieucollege wordt aan de indiener bekendgemaakt binnen zestig dagen na de instellingsdatum van het beroep ;
4� wanneer er binnen deze termijn geen beslissing wordt bekendgemaakt, wordt de aangevochten beslissing, zij het stilzwijgend, als bevestigd beschouwd ;
5� de indiener of zijn raadsman, alsook de overheidsdienst die de beslissing heeft genomen waartegen beroep werd aangetekend, worden op hun verzoek gehoord door het Milieucollege. Wanneer de partijen gehoord worden, wordt de termijn bedoeld in punt 3� verlengd tot vijfenzeventig dagen ;
6� de termijn voor de kennisgeving van de beslissing van het Milieucollege wordt verlengd met vijfenveertig dagen wanneer het beroep wordt ingediend in de periode van 15 juni tot 15 augustus ;
7� de beslissing van het Milieucollege vervangt de beslissing die bij hem aanhangig is gemaakt.
```

### brussels-air-climate-energy-code-2013 p-7fc381cf4484761ac2c48e5c (context by lk-c1c48b9f-6b09-464d-9ef8-2d842ea17e31)

```text
----------
(1)<Ingevoegd bij ORD 2021-06-17/10, art. 28, 012; Inwerkingtreding : 05-07-2021>
(2)<ORD 2024-03-07/16, art. 45, 017; Inwerkingtreding : 01-04-2024>
HOOFDSTUK 7. [1 Energiezuinig-heidsmaatregelen]1
----------
(1)<Ingevoegd bij ORD 2025-02-13/04, art. 4, 020; Inwerkingtreding : 18-02-2025>
```

### brussels-air-climate-energy-code-2013 p-031f6ebc06af6d04962d24bb (context by lk-ebb0c557-69e7-48b0-9f0a-3d1d0345ada1, lk-f5745b27-5b16-4d8b-812b-a0730c118e2a)

```text
Art. 2.2.14.
<Opgeheven bij ORD 2024-03-07/16, art. 40, 017; Inwerkingtreding : 01-04-2024>
Afdeling 5. - EPB-eisen van de technische installaties
```

### brussels-air-climate-energy-code-2013 p-831d838873db058fccb3e3ed (cited by lk-ebb0c557-69e7-48b0-9f0a-3d1d0345ada1)

```text
Art. 2.2.15.De Regering bepaalt de EPB-eisen waaraan de technische installaties moeten voldoen tijdens hun installatie, hun gebruik of hun vervanging of modernisering.
[2 Wanneer ze EPB-eisen vastlegt, legt de Regering de criteria vast die kunnen leiden tot gevaren of hinder voor het milieu en de menselijke gezondheid. De Regering kan ook een onderscheid maken volgens het type, de ouderdom, de omvang van de uitrusting, de gebruikte energiedrager en kan rekening houden met de technische, economische en functionele haalbaarheid]2.
[1 De Regering kan EPB-eisen vaststellen om ervoor te zorgen dat, voor zover dat technisch en economisch haalbaar is, [2 de verwarmingssystemen, de klimaatregelingsystemen en de ruimteventilatiesystemen, vanaf 31 december 2024]2 met systemen voor gebouwautomatisering en -controle zijn uitgerust.]1
----------
(1)<ORD 2020-12-18/18, art. 10, 011; Inwerkingtreding : 21-01-2021>
(2)<ORD 2024-03-07/16, art. 41, 017; Inwerkingtreding : 01-04-2024>
```

### brussels-air-climate-energy-code-2013 p-03601477bc93960a44b94021 (context by lk-ebb0c557-69e7-48b0-9f0a-3d1d0345ada1)

```text
Art. 2.2.16.� 1. Een volledige of gedeeltelijke afwijking van de EPB-eisen kan worden toegekend voor technische installaties wanneer de gedeeltelijke of volledige naleving van die eisen technisch, functioneel of economisch niet haalbaar is.
� 2. De verzoeken tot afwijking worden ingediend bij [2 Leefmilieu Brussel]2 v��r [1 ...]1 de controle bedoeld in artikel 2.2.17 [3 of uiterlijk binnen de door de Regering vastgelegde termijn vanaf de datum van de controle]3.
De Regering bepaalt de procedure voor het onderzoek van de aanvragen tot het bekomen van een afwijking en bepaalt de criteria en drempels voor de toekenning ervan.
De afwijkingen worden toegekend door [2 Leefmilieu Brussel]2. Ze kunnen het voorwerp uitmaken van beroep bij het Milieucollege. De modaliteiten van dat beroep worden bepaald door de Regering.
� 3. De toekenning van een afwijking van een EPB-eis ontheft de aanvrager niet van de andere verplichtingen die zijn opgelegd door onderhavige ordonnantie.
----------
(1)<ORD 2018-07-23/10, art. 14, 007; Inwerkingtreding : 01-01-2019>
(2)<ORD 2018-05-03/03, art. 3, 010; Inwerkingtreding : 24-05-2018>
(3)<ORD 2024-03-07/16, art. 42, 017; Inwerkingtreding : 01-04-2024>
```

### brussels-air-climate-energy-code-2013 p-aa014181145c5c13d5b24e6c (cited by lk-ebb0c557-69e7-48b0-9f0a-3d1d0345ada1)

```text
Art. 2.2.17.[1 � 1. De toegankelijke delen van de verwarmingssystemen zoals de [2 warmtegenerator(en)]2, het (de) controlesyste(e)-m(en) en de circulatiepomp(en) worden bij de installatie, wijziging en met regelmatige tussenpozen gecontroleerd door een [4 EPB-controleur]4.
Deze controles omvatten de controle van de inachtneming van de eisen die voor de verwarmingssystemen zijn vastgesteld krachtens artikel 2.2.15.
In voorkomend geval omvatten deze controles een evaluatie van het rendement van de [2 warmtegenerator(en)]2 en van haar (hun) afmeting ten opzichte van de eisen inzake verwarming van de EPB-eenheid.
De evaluatie van de afmeting van [2 warmtegenerator(en)]2 wordt meer bepaald niet herhaald indien er in de tussentijd geen enkele wijziging is aangebracht aan het verwarmingssysteem of aan de eisen inzake verwarming die op het systeem van toepassing zijn.
� 2. [3 De toegankelijke delen van de klimaatregelingssystemen zoals de koelinstallaties, de controlesystemen, de circulatiepompen worden bij de installatie, wijziging en op regelmatige tijdstippen door een EPB-controleur gecontroleerd]3.
Deze controles omvatten de controle van de inachtneming van de eisen die voor de klimaatregelingssystemen zijn vastgesteld krachtens artikel 2.2.15.
In voorkomend geval omvatten deze controles een evaluatie van de energieprestaties van de koudeproductie en van haar afmeting ten opzichte van de behoeften inzake koeling van de EPB-eenheid.
De evaluatie van de afmeting wordt meer bepaald niet herhaald indien er in de tussentijd geen enkele wijziging is aangebracht aan het klimaatregelingssysteem of aan de eisen inzake afkoeling die op het systeem van toepassing zijn.
� 3. De [4 EPB-controleur]4 levert aan de gebruikers de resultaten van de controle en aanbevelingen voor een kosteneffici�nte verbetering van de energieprestatie van het gecontroleerde systeem.
� 4. De Regering stelt de uitvoeringsvoorwaarden van de bovenstaande paragrafen vast en kan ook de controle van andere technische installaties opleggen.
De Regering stelt de regelmaat en de inhoud van de controle vast in functie van het type technische installatie, haar afmetingen en rekening gehouden met de kosten van de controle en de waarde van de energiebesparingen die worden geacht te kunnen voortvloeien uit de controle. De Regering kan de regelmaat van de controle verminderen of kan die controle lichter maken [3 wanneer een systeem voor gebouwautomatisering en -controle is ge�nstalleerd en eveneens de voorwaarden te specificeren waaronder de nominale vermogens worden bepaald]3.
� 5. De Regering kan de technische installaties onderwerpen aan onderhoud volgens de voorwaarden die zij vaststelt.]1
----------
(1)<ORD 2018-07-23/10, art. 15, 007; Inwerkingtreding : 01-01-2019>
(2)<ORD 2020-12-18/18, art. 11, 011; Inwerkingtreding : 21-01-2021>
(3)<ORD 2024-03-07/16, art. 43, 017; Inwerkingtreding : 01-04-2024>
(4)<ORD 2024-03-07/16, art. 10,3�, 017; Inwerkingtreding : 01-04-2024>
```

### brussels-air-climate-energy-code-2013 p-21b3c583b5ba9447fd37390f (context by lk-ebb0c557-69e7-48b0-9f0a-3d1d0345ada1)

```text
Art. 2.2.17/1. [1 Met het oog op de controle van de naleving van de verplichtingen in de voorwaarden die zijn vastgelegd door de Regering krachtens artikel 2.2.17, � 1 van onderhavig Wetboek, wordt elk actief gasleveringspunt - die door de netbeheerder beschouwd wordt als waarschijnlijk aangesloten op een verwarmingsketel op basis van de volgende gegevens betreffende het bovenvermelde gasleveringspunt : de grootte en het adres van de teller en het verbruik.
Om dit vermoeden aan te tonen, verwerkt de netbeheerder de bovenvermelde gegevens en deelt de adressen over de gasleveringspunten die als waarschijnlijk aangesloten op een verwarmingsketel beschouwd worden jaarlijks mee aan Leefmilieu Brussel, teneinde de in het eerste lid beoogde controle mogelijk te maken. Ze worden bijgehouden gedurende een jaar na de ontvangst ervan of tot de be�indiging van de eventuele strafvervolging als een in artikel 2.6.5, g) aangeklaagde overtreding vastgesteld is.
Deze gegevens komen uit het toegangsregister van de netbeheerder.
Ze worden bezorgd aan de ambtenaren die belast zijn met het toezicht.
Voor de toepassing van onderhavige paragraaf wordt verstaan onder :
1� " actief gasleveringspunt " : een open toegangspunt op het gasdistributienet waarvoor een leveringscontract actief is ;
2� " netbeheerder " : de netbeheerder gedefinieerd in artikel 3, 5�, van de ordonnantie van 1 april 2004 betreffende de organisatie van de gasmarkt in het Brussels Hoofdstedelijk Gewest, betreffende wegenisretributies inzake gas en elektriciteit en houdende wijziging van de ordonnantie van 19 juli 2001 betreffende de organisatie van de elektriciteitsmarkt in het Brussels Hoofdstedelijk Gewest ;
3� " toegangsregister : het toegangsregister van de netbeheerder bedoeld in artikel 9bis van de ordonnantie van 1 april 2004 betreffende de organisatie van de gasmarkt in het Brussels Hoofdstedelijk Gewest, betreffende wegenisretributies inzake gas en elektriciteit en houdende wijziging van de ordonnantie van 19 juli 2001 betreffende de organisatie van de elektriciteitsmarkt in het Brussels Hoofdstedelijk Gewest ;
4� " ambtenaren belast met het toezicht " : ambtenaren van Leefmilieu Brussel, aangeduid conform artikel 5, 1, van het Wetboek van inspectie, preventie, vaststelling en bestraffing van milieumisdrijven, en milieuaansprakelijkheid.]1
----------
(1)<Ingevoegd bij ORD 2020-12-18/18, art. 12, 011; Inwerkingtreding : 21-01-2021>
Afdeling 6. - Bewaring en verwerking van de gegevens
```

### brussels-air-climate-energy-code-2013 p-1dfd44d16140fb54ded6604c (context by lk-efaf6103-79c0-4181-9210-30ee630290d2)

```text
Art. 2.2.2.� 1. De Regering legt de berekeningsmethodes vast voor de energieprestatie [1 , de operationele broeikasgasemissies en de GWP]1 van de EPB-eenheden op basis van de elementen vermeld in bijlage 2.1.
� 2. De Regering kan bepalen dat EPB-eenheden die gebruik maken van concepten of bouwtechnologie�n die niet in aanmerking worden genomen door de methodes die de Regering krachtens paragraaf ��n heeft vastgelegd, een alternatieve berekeningsmethode mogen toepassen. De Regering bepaalt de principes die aan de basis liggen van de alternatieve berekeningsmethodes en de categorie�n van EPB-eenheden die ze kunnen genieten.
� 3. De Regering bepaalt alle Richtlijnen en criteria die nodig zijn voor het berekenen van de energieprestatie [1 , de operationele broeikasgasemissies en de GWP]1 van de EPB-eenheden en van de naleving van de EPB-eisen.
----------
(1)<ORD 2024-03-07/16, art. 13, 017; Inwerkingtreding : 01-04-2024>
Afdeling 3. - EPB-eisen [1 ...]1
----------
(1)<ORD 2024-03-07/16, art. 14, 017; Inwerkingtreding : 01-04-2024>
Onderafdeling 1. [1 ...]1
----------
(1)<ORD 2024-03-07/16, art. 15, 017; Inwerkingtreding : 01-04-2024>
```

### brussels-air-climate-energy-code-2013 p-8c0ccfba0629ed69f254b5a4 (cited by lk-efaf6103-79c0-4181-9210-30ee630290d2)

```text
Art. 2.2.3.� 1. De Regering bepaalt de EPB-eisen waaraan de nieuwe EPB-eenheden [2 , de met nieuw gelijkgestelde EPB-eenheden,]2 alsook de zwaar en eenvoudig gerenoveerde EPB-eenheden moeten voldoen. Deze vereisten [2 ...]2 het kostenoptimaal niveau, dat wordt vastgesteld op basis van de geraamde economische levensduur van de EPB-eenheid of ��n van de elementen ervan.
� 2. Bij het bepalen van de EPB-eisen, mag de Regering een onderscheid maken tussen verschillende categorie�n van EPB-eenheden, rekening houdend met de bestemming, de uitgevoerde werken en de omvang.
De EPB-eisen mogen voor de volledige gerenoveerde EPB-eenheid worden vastgelegd of enkel voor de gerenoveerde systemen of onderdelen.
De EPB-eisen worden ten laatste om de vijf jaar herzien en, in voorkomend geval, aangepast aan de technische vooruitgang.
De EPB-eisen op het vlak van energieprestatie worden uitgedrukt in kWh/m2 per jaar.
De EPB-eisen beoogd in � 1 mogen ook slaan op de inrichtingen die het beheer van de energiebehoefte van de EPB-eenheid verbeteren.
� 3. [2 � 3. Bij het bepalen van de EPB-eisen, mag de Regering een onderscheid maken tussen verschillende categorie�n van EPB-eenheden, rekening houdend met de bestemming, de uitgevoerde werken en de omvang.
De EPB-eisen mogen worden vastgelegd op een algemeen niveau voor de gehele EPB-eenheid of specifiek voor de elementen van de EPB-eenheid.
De EPB-eisen worden ten laatste om de vijf jaar herzien en, in voorkomend geval, aangepast aan de technische vooruitgang.]2
[2 � 4. Vanaf 31 december 2020, beantwoorden de nieuwe EPB-eenheden aan de EPB-eisen "zero energieverbruik".
Vanaf 31 december 2029, beantwoorden de nieuwe EPB-eenheden aan de EPB-eisen zero emissie.]2
[2 � 5. Indien de Regering een geval van overmacht vaststelt dat de naleving van de EPB-eisen, bedoeld in de vorige paragrafen of bepaald door de Regering krachtens deze bepalingen, onmogelijk maakt, rekening houdend met het onvoorzienbare en onvermijdelijke karakter van de belemmering, stelt zij het Parlement hiervan op de hoogte en kan de uitvoering van deze verplichtingen door het Parlement na evaluatie worden opgeschort voor de duur van de onmogelijkheid.]2
----------
(1)<ORD 2018-07-23/10, art. 6, 007; Inwerkingtreding : 01-01-2019>
(2)<ORD 2024-03-07/16, art. 16, 017; Inwerkingtreding : 01-04-2024>
Art. 2_2.3.TOEKOMSTIG_RECHT.
� 1. De Regering bepaalt de EPB-eisen waaraan de nieuwe EPB-eenheden [2 , de met nieuw gelijkgestelde EPB-eenheden,]2 alsook de zwaar en eenvoudig gerenoveerde EPB-eenheden moeten voldoen. Deze vereisten [2 ...]2 het kostenoptimaal niveau, dat wordt vastgesteld op basis van de geraamde economische levensduur van de EPB-eenheid of ��n van de elementen ervan.
� 2. [3 De Regering legt de EPB-eisen vast waaraan de EPB-eenheden binnen tien en twintig jaar na de inwerkingtreding van deze bepaling moeten voldoen. De EPB-eenheden in de gebouwencategorie onder bijlage 2.1, 5, a), van dit Wetboek voldoen minstens aan een primair energieverbruik dat lager ligt of gelijk is aan 275 kWh/m2 per jaar binnen tien jaar en of ten laatste in 2033 en aan 150 kWh/m2 per jaar binnen twintig jaar na de inwerkingtreding van deze bepaling.]3.
� 3. [2 � 3. Bij het bepalen van de EPB-eisen, mag de Regering een onderscheid maken tussen verschillende categorie�n van EPB-eenheden, rekening houdend met de bestemming, de uitgevoerde werken en de omvang.
De EPB-eisen mogen worden vastgelegd op een algemeen niveau voor de gehele EPB-eenheid of specifiek voor de elementen van de EPB-eenheid.
```

### brussels-air-climate-energy-code-2013 p-6b351b6cae18f3f71ec40ac3 (cited by lk-efaf6103-79c0-4181-9210-30ee630290d2)

```text
De EPB-eisen worden ten laatste om de vijf jaar herzien en, in voorkomend geval, aangepast aan de technische vooruitgang.]2
[2 � 4. Vanaf 31 december 2020, beantwoorden de nieuwe EPB-eenheden aan de EPB-eisen "zero energieverbruik".
Vanaf 31 december 2029, beantwoorden de nieuwe EPB-eenheden aan de EPB-eisen zero emissie.]2
[2 � 5. Indien de Regering een geval van overmacht vaststelt dat de naleving van de EPB-eisen, bedoeld in de vorige paragrafen of bepaald door de Regering krachtens deze bepalingen, onmogelijk maakt, rekening houdend met het onvoorzienbare en onvermijdelijke karakter van de belemmering, stelt zij het Parlement hiervan op de hoogte en kan de uitvoering van deze verplichtingen door het Parlement na evaluatie worden opgeschort voor de duur van de onmogelijkheid.]2
----------
(1)<ORD 2018-07-23/10, art. 6, 007; Inwerkingtreding : 01-01-2019>
(2)<ORD 2024-03-07/16, art. 16, 017; Inwerkingtreding : 01-04-2024>
(3)<ORD 2024-03-07/16, art. 16,�2, 017; Inwerkingtreding : onbepaald >
```

### brussels-air-climate-energy-code-2013 p-66b43cfa6486f437b0e49556 (context by lk-efaf6103-79c0-4181-9210-30ee630290d2)

```text
Art. 2.2.4.� 1. De [2 ...]2 EPB-eenheden kunnen vooraf een volledige of gedeeltelijke afwijking van de EPB-eisen bekomen wanneer de gedeeltelijke of volledige naleving van die eisen technisch, functioneel of economisch niet haalbaar is.
� 2. De verzoeken tot afwijking [2 aan de EPB-eisen bedoeld in artikel 2.2.3, � 1,]2 worden ingediend bij de overheid waaraan de kennisgeving van het begin van de werkzaamheden bedoeld in artikel 2.2.8 wordt bezorgd en dit v��r het indienen van de kennisgeving van het begin van de werkzaamheden.
De Regering bepaalt de procedure voor het onderzoek van de aanvragen tot het bekomen van een afwijking en bepaalt de criteria en drempels voor het toekennen van die afwijking.
De afwijkingen worden toegekend door [1 Leefmilieu Brussel]1 of de vergunningverlenende overheid. Ze kunnen het voorwerp uitmaken van hoger beroep bij het Milieucollege behalve als de uitreikende overheid de Regering is. De modaliteiten van het hoger beroep worden vastgelegd door de Regering.
� 3. De toekenning van een afwijking van een EPB-eis ontheft de aanvrager niet van de andere verplichtingen die onderhavig Wetboek oplegt.
� 4. Voor de goederen die krachtens het BWRO beschermd zijn of ingeschreven staan op de bewaarlijst en die het voorwerp uitmaken van renovatie, mag de uitreikende overheid gedeeltelijk of volledig afwijken van de eisen voorzien in artikel 2.2.3 binnen het kader van de toekenning van de vergunning, in het geval dat het volledig naleven van die eisen het behoud van het beschermde erfgoed op het spel zet. De toekenning van de afwijking wordt via elektronische weg meegedeeld aan [1 Leefmilieu Brussel]1.
----------
(1)<ORD 2018-05-03/03, art. 3, 010; Inwerkingtreding : 24-05-2018>
(2)<ORD 2024-03-07/16, art. 17, 017; Inwerkingtreding : 01-04-2024>
Art. 2_2.4.TOEKOMSTIG_RECHT.
� 1. De [2 ...]2 EPB-eenheden kunnen vooraf een volledige of gedeeltelijke afwijking van de EPB-eisen bekomen wanneer de gedeeltelijke of volledige naleving van die eisen technisch, functioneel of economisch niet haalbaar is.
� 2. De verzoeken tot afwijking [2 aan de EPB-eisen bedoeld in artikel 2.2.3, � 1,]2 worden ingediend bij de overheid waaraan de kennisgeving van het begin van de werkzaamheden bedoeld in artikel 2.2.8 wordt bezorgd en dit v��r het indienen van de kennisgeving van het begin van de werkzaamheden.
[3 De verzoeken tot afwijking aan de EPB-eisen bedoeld in artikel 2.2.3, � 2, en in artikel 2.4.2, � 1, derde lid, worden ingediend bij Leefmilieu Brussel en dit ��n jaar v��r de termijn om aan deze eisen te voldoen.]3
De Regering bepaalt de procedure voor het onderzoek van de aanvragen tot het bekomen van een afwijking en bepaalt de criteria en drempels voor het toekennen van die afwijking.
De afwijkingen worden toegekend door [1 Leefmilieu Brussel]1 of de vergunningverlenende overheid. Ze kunnen het voorwerp uitmaken van hoger beroep bij het Milieucollege behalve als de uitreikende overheid de Regering is. De modaliteiten van het hoger beroep worden vastgelegd door de Regering.
� 3. De toekenning van een afwijking van een EPB-eis ontheft de aanvrager niet van de andere verplichtingen die onderhavig Wetboek oplegt.
� 4. Voor de goederen die krachtens het BWRO beschermd zijn of ingeschreven staan op de bewaarlijst en die het voorwerp uitmaken van renovatie, mag de uitreikende overheid gedeeltelijk of volledig afwijken van de eisen voorzien in artikel 2.2.3 binnen het kader van de toekenning van de vergunning, in het geval dat het volledig naleven van die eisen het behoud van het beschermde erfgoed op het spel zet. De toekenning van de afwijking wordt via elektronische weg meegedeeld aan [1 Leefmilieu Brussel]1.
----------
(1)<ORD 2018-05-03/03, art. 3, 010; Inwerkingtreding : 24-05-2018>
(2)<ORD 2024-03-07/16, art. 17, 017; Inwerkingtreding : 01-04-2024>
```

### brussels-air-climate-energy-code-2013 p-643eb5bce24d78685895a834 (cited by lk-f5745b27-5b16-4d8b-812b-a0730c118e2a)

```text
Art. 2.2.12.[1 De toekomstige houder of overnemer van het recht op de EPB-eenheid, die het voorwerp uitmaakt van een vastgoedtransactie zoals bedoeld in artikel 2.2.13, � 1, waarvoor een EPB-voorstel bij de aanvraag van een stedenbouwkundige vergunning werd gevoegd, verwerft de hoedanigheid van aangever en dient de EPB-aangifte in wanneer aan de volgende drie voorwaarden is voldaan:
1� de akte van de vastgoedtransactie bepaalt dat de toekomstige houder of de overnemer van het recht op de EPB-eenheid die het voorwerp uitmaakt van een vastgoedtransactie, zoals bedoeld in artikel 2.2.13, � 1, de aangever is;
2� een tussentijds verslag van minder dan ��n jaar:
a) wordt opgesteld door de EPB-deskundige of de architect;
b) is gekoppeld aan de akte van de vastgoedtransactie;
c) wordt ondertekend met de bijhorende bewijsstukken en het rekenbestand door de partijen bij de akte van de vastgoedtransactie;
d) omvat alle maatregelen die zijn uitgevoerd of moeten worden uitgevoerd om aan de EPB-eisen te voldoen en de berekening van de naleving van de EPB-eisen; en
e) geeft aan wie verantwoordelijk is voor de uitvoering van de verschillende maatregelen;
3� de persoon die voor eigen rekening, of als tussenpersoon de in artikel 2.2.13, � 1, bedoelde vastgoedtransactie verricht, verstrekt aan de toekomstige houder of overnemer van het recht op de EPB-eenheid de nodige informatie over de werkzaamheden die de titularis van het recht op de EPB-eenheid heeft uitgevoerd of die voor zijn rekening werden uitgevoerd met het oog op het opstellen van de EPB-aangifte.]1
----------
(1)<ORD 2024-03-07/16, art. 37, 017; Inwerkingtreding : 01-04-2024>
Onderafdeling 2. [1 - Algemene bepalingen]1
----------
(1)<ORD 2024-03-07/16, art. 38, 017; Inwerkingtreding : 01-04-2024>
```

### brussels-air-climate-energy-code-2013 p-4a4204438725e90e66907948 (cited by lk-f5745b27-5b16-4d8b-812b-a0730c118e2a)

```text
Art. 2.2.13.[1 � 1. Elke persoon die, voor eigen rekening of als tussenpersoon, wenst over te gaan tot een vastgoedtransactie van EPB-eenheden, met inbegrip van de gedeeltelijke verkoop, de verhuring, de overdracht en de verlenging van een huurcontract, het afsluiten van een onroerend leasingovereenkomst, de overdracht van een zakelijk recht of de vestiging van een zakelijk recht onder levenden onder bezwarende titel, met uitzondering van onteigeningen, verdeling of met verdeling gelijkgestelde akte, erfdienstbaarheden, hypotheekvestiging en huwelijkscontracten en de wijzigingen ervan:
1� duidt in de bekendmaking hiervan ondubbelzinnig de informatie betreffende de energieprestatie van het goed aan zoals nader bepaald door de Regering;
2� bezorgt op elk verzoek gratis een kopie van het EPB-certificaat en/of van het tussentijdse verslag bedoeld in paragraaf 2 en in voorkomend geval het samenvattende rapport zoals bedoeld in artikel 2.2.4/3, � 2;
3� verzekert er zich van dat de informatie over het EPB-certificaat of het tussentijdse verslag en in voorkomend geval het samenvattende rapport in de akte van de vastgoedtransactie wordt opgenomen.
Indien de onroerendgoedtransactie valt onder het toepassingsgebied van artikel 3.94 van het Burgerlijk Wetboek, voegt de syndicus het samenvattend rapport toe aan de verzending van de inlichtingen en de documenten bedoeld in artikel 3.94, � 1, van het Burgerlijk Wetboek.
� 2. Om aan de in paragraaf 1 bedoelde verplichtingen te kunnen voldoen, beschikt de houder of de overdrager van de rechten op de EPB-eenheid over een geldig EPB-certificaat bij de ondertekening van de akte tussen de partijen.
Indien de transactie betrekking heeft op een nieuwe, met nieuw gelijkgestelde of zwaar gerenoveerde EPB-eenheid en plaatsvindt vooraleer het in artikel 2.2.11, � 3, bedoelde EPB-certificaat beschikbaar is, wordt het tussentijdse verslag opgesteld krachtens artikel 2.2.12, voldoende geacht.
� 3. De Regering kan de uitvoeringsmodaliteiten van de vorige paragrafen nader bepalen, meer bepaald de inhoud van de informatie betreffende het EPB-certificaat opgenomen in de akte van de vastgoedtransactie.]1
----------
(1)<ORD 2024-03-07/16, art. 39, 017; Inwerkingtreding : 01-04-2024>
Onderafdeling 3.
<Opgeheven bij ORD 2024-03-07/16, art. 40, 017; Inwerkingtreding : 01-04-2024>
```

### brussels-air-climate-energy-code-2013 p-84a1d8c74795ebf43f2e33cb (context by lk-f5745b27-5b16-4d8b-812b-a0730c118e2a)

```text
Art. 2.2.11.� 1. De EPB-aangifte wordt door de aangever [3 schriftelijk]3 , bezorgd aan [2 Leefmilieu Brussel]2 uiterlijk [1 twee]1 maanden na het einde van de werkzaamheden en, in voorkomend geval, uiterlijk twee maanden na de voorlopige oplevering van de werken wanneer het gaat om nieuwe [3 , met nieuw gelijkgestelde]3 of zwaar gerenoveerde EPB-eenheden [1 of in het in artikel 2.2.10, � 5/1 bedoelde geval,]1 of aan de vergunningverlenende overheid voor eenvoudig gerenoveerde EPB-eenheden. In voorkomend geval voegt de aangever de afwijking bedoeld in artikel 2.2.4, �� 1 en 2 bij de EPB-aangifte.
� 2. De EPB-adviseur of de architect die de EPB-aangifte overeenkomstig artikel 2.2.10 heeft opgemaakt, bezorgt, binnen dezelfde termijn, het rekenbestand in elektronische vorm respectievelijk aan [2 Leefmilieu Brussel]2 of aan de vergunningverlenende overheid.
� 3. [3 � 3. Na de werkzaamheden aan een nieuwe, met nieuw gelijkgestelde, of zwaar gerenoveerde EPB-eenheid, wordt op basis van de EPB-aangifte een EPB-certificaat opgesteld en door de EPB-deskundige aan de aangever en aan de vereniging van mede-eigenaars in het geval van EPB-eenheden in mede-eigendom toegezonden, binnen 30 dagen nadat de EPB-aangifte en het berekeningsdossier door Leefmilieu Brussel volledig zijn verklaard]3.
� 4. De Regering bepaalt de inhoud en de vorm van de EPB-aangifte.
� 5. De installaties of constructies vermeld in de EPB-aangifte mogen slechts worden gewijzigd of vervangen in de mate dat die wijzigingen of vervangingen geen nadelige gevolgen hebben voor de berekening van de naleving van de EPB-eisen, zoals vermeld in de EPB-aangifte.
----------
(1)<ORD 2018-07-23/10, art. 11, 007; Inwerkingtreding : 01-01-2019>
(2)<ORD 2018-05-03/03, art. 3, 010; Inwerkingtreding : 24-05-2018>
(3)<ORD 2024-03-07/16, art. 34, 017; Inwerkingtreding : 01-04-2024>
Afdeling 4. [1 - Verplichtingen bij transactie]1
----------
(1)<ORD 2024-03-07/16, art. 35, 017; Inwerkingtreding : 01-04-2024>
Onderafdeling 1. [1 - Bij werkzaamheden met EPB-aangifte]1
----------
(1)<ORD 2024-03-07/16, art. 36, 017; Inwerkingtreding : 01-04-2024>
```

