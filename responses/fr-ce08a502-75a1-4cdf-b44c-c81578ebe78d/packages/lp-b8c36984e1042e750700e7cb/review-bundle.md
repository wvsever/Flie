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
  "seconds": 10.3,
  "detail": "run by the remote factory executor at 60389e38bf3821feca4d237437db09fc4b72951e"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.3,
  "detail": "run by the remote factory executor at 60389e38bf3821feca4d237437db09fc4b72951e"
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

## lk-a11c191f-04ec-4264-8b54-510a1a27b711

- inputSha256: `90b5079bad555d033fe5af321c32720843ded7533200ee97de120334884effe0`
- dependencyDigests: `{}`
- passages: brussels-air-climate-energy-code-2013/p-461567b205d633be042b99a6 (context), brussels-air-climate-energy-code-2013/p-8d0cf4dedf8512d0ccad99de (cited), brussels-air-climate-energy-code-2013/p-0634cd19e3681d8de4af853d (context)

```json
{"schemaVersion":"1.1.0","id":"lk-a11c191f-04ec-4264-8b54-510a1a27b711","kind":"prohibition","title":"COBRACE art. 2.2.27: since 1 September 2021 it is prohibited to install coal-fired heat generators for space heating and/or domestic hot water production","jurisdiction":"BE-BRU","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-8d0cf4dedf8512d0ccad99de","quote":"anaf 1 september 2021 is het verboden kolengestookte warmtegeneratoren te plaatsen voor de verwarming van lokalen en/of voor de productie van sanitair warm water."},{"id":"e2","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-8d0cf4dedf8512d0ccad99de","quote":"(1)<Ingevoegd bij ORD 2021-06-17/10, art. 20, 012; Inwerkingtreding : 05-07-2021>"}],"actor":{"text":"Anyone placing a heat generator in the Brussels-Capital Region, notably heating installers.","evidenceIds":["e1"]},"action":{"text":"Must not install coal-fired heat generators for space heating or domestic hot water.","evidenceIds":["e1"]},"timing":[{"text":"From 1 September 2021 (article inserted with effect from 5 July 2021).","evidenceIds":["e1","e2"]}],"limitations":["Archived Justel consolidation of the Brussels Ordinance of 2 May 2013 holding the Brussels Code of Air, Climate and Energy Management (COBRACE / BWLKE), Dutch text updated to 28 March 2025 (SHA-256 3ecf26ae…), art. 2.2.27. Later amendments and whether the quoted wording is in force on 9 December 2026 were not verified; the French text, equally authentic, was not compared.","Extraction anomaly: the archived copy replaces accented letters, ° and § by the replacement character U+FFFD (shown as �); the quotations keep it exactly. Justel amendment markers such as '[3 … ]3' are part of the quoted text.","The extracted text reads 'anaf', an apparent truncation of '[Vanaf' in the copy; quoted as extracted.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-a2c661ce-ce3d-4db1-a43d-12c133e06830

- inputSha256: `85ce35d8b1700d3104ac982c4e95b5a002f1cc880ebb4956eaecf406775f297f`
- dependencyDigests: `{}`
- passages: brussels-air-climate-energy-code-2013/p-e0280702f5aae16dae6e8638 (context), brussels-air-climate-energy-code-2013/p-b4aeea2df51ca56fb27ee22f (cited), brussels-air-climate-energy-code-2013/p-904f02300d0dac2ec4af7a4a (context), brussels-air-climate-energy-code-2013/p-f49d2ab5f12ff3e1dbc031d2 (cited), brussels-air-climate-energy-code-2013/p-75a9a8b0d5369ea352cf3ece (cited), brussels-air-climate-energy-code-2013/p-8c2964c037eaab92d456ab7f (context), brussels-air-climate-energy-code-2013/p-d8932016a17c90f3c42477ac (cited), brussels-air-climate-energy-code-2013/p-008d2d314f2a415b4a60c865 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-a2c661ce-ce3d-4db1-a43d-12c133e06830","kind":"obligation","title":"COBRACE arts. 2.5.1 to 2.5.5: the government subjects EPB experts, EPB controllers, auditors and the technician responsible for acceptance of the installations referred to in art. 2.1.1, 39° (renewable-energy systems) to an approval, granted, suspended or withdrawn by Brussels Environment; each approval application costs a 50 euro file fee due on filing; the government may impose a quality framework on contractors of construction and renovation works; appeal against approval decisions lies to the Environment College by registered post within thirty days of receipt","jurisdiction":"BE-BRU","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-b4aeea2df51ca56fb27ee22f","quote":"De Regering onderwerpt de volgende personen aan de toekenning van een erkenning :"},{"id":"e2","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-b4aeea2df51ca56fb27ee22f","quote":"de [4 EPB-controleur]4 bedoeld in artikel 2.1.1, 18� ;"},{"id":"e3","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-b4aeea2df51ca56fb27ee22f","quote":"de technicus belast met de oplevering van de installaties bedoeld in artikel 2.1.1, 39�."},{"id":"e4","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-b4aeea2df51ca56fb27ee22f","quote":"De Regering kan in het kader van de uitvoering van de door of krachtens onderhavig boek opgelegde verplichtingen, de organisatie van een kwaliteitskader opleggen aan aannemers van bouw- en renovatiewerkzaamheden of -diensten."},{"id":"e5","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-f49d2ab5f12ff3e1dbc031d2","quote":"[1 Leefmilieu Brussel]1 verleent, schorst of trekt de erkenning van de in � 1 bedoelde personen in."},{"id":"e6","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-75a9a8b0d5369ea352cf3ece","quote":"Het dossierrecht bedoeld in het eerste lid is verschuldigd op de datum waarop de natuurlijke of rechtspersoon de erkenningsaanvraag indient."},{"id":"e7","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-75a9a8b0d5369ea352cf3ece","quote":"Het bedrag van het dossierrecht bedoeld in het eerste lid is vastgelegd op [1 50]1 euro voor een erkenningsaanvraag."},{"id":"e8","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-d8932016a17c90f3c42477ac","quote":"het beroep dient binnen dertig dagen na ontvangst van de beslissing aan het Milieucollege te worden gericht per ter post aangetekend schrijven;"},{"id":"e9","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-f49d2ab5f12ff3e1dbc031d2","quote":"De Regering kan een specifieke door [1 Leefmilieu Brussel]1 erkende opleiding opleggen aan de persoon die over een erkenning moet beschikken."},{"id":"e10","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-b4aeea2df51ca56fb27ee22f","quote":"de [5 EPB-deskundige]5 bedoeld in artikel 2.1.1, 15� ;"},{"id":"e11","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-b4aeea2df51ca56fb27ee22f","quote":"de auditor bedoeld in artikel 2.2.20 [1 en artikel 2.5.7]1;"}],"actor":{"text":"Professionals who must be approved in Brussels: EPB experts, EPB controllers (heating installers acting as controllers), auditors and the technician responsible for acceptance of the installations of art. 2.1.1, 39° (renewable-energy systems); contractors subject to a possible quality framework.","evidenceIds":["e1","e10","e2","e11","e3","e4"]},"action":{"text":"Obtain and keep an approval from Brussels Environment, pay the 50 euro file fee per application and follow any required training.","evidenceIds":["e5","e6","e7","e9"]},"conditions":[{"text":"A quality framework for construction and renovation contractors applies only if the government imposes one.","evidenceIds":["e4"]}],"timing":[{"text":"Fee due on the filing date; appeal within thirty days of receiving the decision.","evidenceIds":["e6","e8"]}],"quantities":[{"text":"50 euro per approval application.","evidenceIds":["e7"]}],"limitations":["Archived Justel consolidation of the Brussels Ordinance of 2 May 2013 holding the Brussels Code of Air, Climate and Energy Management (COBRACE / BWLKE), Dutch text updated to 28 March 2025 (SHA-256 3ecf26ae…), arts. 2.5.1 § 1 and § 3, 2.5.2 §§ 1-2, 2.5.3 and 2.5.5. Later amendments and whether the quoted wording is in force on 9 December 2026 were not verified; the French text, equally authentic, was not compared.","Extraction anomaly: the archived copy replaces accented letters, ° and § by the replacement character U+FFFD (shown as �); the quotations keep it exactly. Justel amendment markers such as '[3 … ]3' are part of the quoted text.","Justel prints second versions of arts. 2.5.1 and 2.5.2 headed 'TOEKOMSTIG RECHT' (future law, 'Inwerkingtreding : onbepaald'). They differ from the current text quoted here only in art. 2.5.1 § 1, 2° (deleted) and in the training sentence of art. 2.5.2 § 1 (training either approved by Brussels Environment or given by a body the government designates); the future text is not otherwise covered.","Art. 2.5.1 (p-b4aeea2df51ca56fb27ee22f) is a context passage outside the assigned packages.","Possible Flie function: a worker's qualification record with an approval number and expiry, entered by the office; Flie cannot verify an approval with Brussels Environment.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-ac1f7adc-23b8-4030-bc88-006026a6590b

- inputSha256: `74231ac5df2858c74e05e3dd91809ab727a54533b522a2788a59379d3c85b520`
- dependencyDigests: `{}`
- passages: brussels-air-climate-energy-code-2013/p-1dfd44d16140fb54ded6604c (context), brussels-air-climate-energy-code-2013/p-8c0ccfba0629ed69f254b5a4 (cited), brussels-air-climate-energy-code-2013/p-6b351b6cae18f3f71ec40ac3 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-ac1f7adc-23b8-4030-bc88-006026a6590b","kind":"threshold","title":"COBRACE art. 2.2.3 § 4 (current version): new EPB units meet the 'zero energy' EPB requirements from 31 December 2020 and the zero-emission EPB requirements from 31 December 2029; the government sets the EPB requirements for new, assimilated-to-new, heavily and simply renovated units by reference to the cost-optimal level, expressed for energy performance in kWh/m² per year and revised at least every five years; under § 5 Parliament may suspend these obligations for the duration of a force-majeure impossibility found by the government","jurisdiction":"BE-BRU","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-8c0ccfba0629ed69f254b5a4","quote":"De Regering bepaalt de EPB-eisen waaraan de nieuwe EPB-eenheden [2 , de met nieuw gelijkgestelde EPB-eenheden,]2 alsook de zwaar en eenvoudig gerenoveerde EPB-eenheden moeten voldoen."},{"id":"e2","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-8c0ccfba0629ed69f254b5a4","quote":"De EPB-eisen worden ten laatste om de vijf jaar herzien en, in voorkomend geval, aangepast aan de technische vooruitgang.\nDe EPB-eisen op het vlak van energieprestatie worden uitgedrukt in kWh/m2 per jaar."},{"id":"e3","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-8c0ccfba0629ed69f254b5a4","quote":"Vanaf 31 december 2020, beantwoorden de nieuwe EPB-eenheden aan de EPB-eisen \"zero energieverbruik\".\nVanaf 31 december 2029, beantwoorden de nieuwe EPB-eenheden aan de EPB-eisen zero emissie.]2"},{"id":"e4","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-8c0ccfba0629ed69f254b5a4","quote":"(2)<ORD 2024-03-07/16, art. 16, 017; Inwerkingtreding : 01-04-2024>"},{"id":"e5","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-8c0ccfba0629ed69f254b5a4","quote":"Deze vereisten [2 ...]2 het kostenoptimaal niveau, dat wordt vastgesteld op basis van de geraamde economische levensduur van de EPB-eenheid of ��n van de elementen ervan."},{"id":"e6","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-8c0ccfba0629ed69f254b5a4","quote":"Indien de Regering een geval van overmacht vaststelt dat de naleving van de EPB-eisen, bedoeld in de vorige paragrafen of bepaald door de Regering krachtens deze bepalingen, onmogelijk maakt, rekening houdend met het onvoorzienbare en onvermijdelijke karakter van de belemmering, stelt zij het Parlement hiervan op de hoogte en kan de uitvoering van deze verplichtingen door het Parlement na evaluatie worden opgeschort voor de duur van de onmogelijkheid.]2"}],"actor":{"text":"Declarants of new EPB units in Brussels and their design teams.","evidenceIds":["e3"]},"action":{"text":"New EPB units must meet the zero-energy EPB requirements now and the zero-emission requirements from 31 December 2029.","evidenceIds":["e3"]},"conditions":[{"text":"The detailed requirements are set by the government for each category of works, by reference to the cost-optimal level established on the estimated economic lifetime of the unit or one of its elements.","evidenceIds":["e1","e5"]}],"exceptions":[{"text":"§ 5: where the government finds a case of force majeure (unforeseeable and unavoidable obstacle) making compliance with these EPB requirements impossible, it informs Parliament, which may after evaluation suspend the obligations for the duration of the impossibility.","evidenceIds":["e6"]}],"timing":[{"text":"Zero energy from 31 December 2020; zero emission from 31 December 2029.","evidenceIds":["e3"]},{"text":"§§ 3-5 as replaced or inserted by the ordinance of 7 March 2024, in force 1 April 2024.","evidenceIds":["e4"]},{"text":"Requirements revised at least every five years.","evidenceIds":["e2"]}],"limitations":["Archived Justel consolidation of the Brussels Ordinance of 2 May 2013 holding the Brussels Code of Air, Climate and Energy Management (COBRACE / BWLKE), Dutch text updated to 28 March 2025 (SHA-256 3ecf26ae…), art. 2.2.3 §§ 1, 2 and 4 (current version). Later amendments and whether the quoted wording is in force on 9 December 2026 were not verified; the French text, equally authentic, was not compared.","Extraction anomaly: the archived copy replaces accented letters, ° and § by the replacement character U+FFFD (shown as �); the quotations keep it exactly. Justel amendment markers such as '[3 … ]3' are part of the quoted text.","The current version prints § 2 and a replaced § 3 with overlapping text; the copy is ambiguous about which § 2 wording applies today.","What 'zero emission' requires in numbers is defined by the government (art. 2.1.1, 8°/1), not read.","The 'TOEKOMSTIG RECHT' version of this article (same passages) is covered in a separate proposition on renovation targets.","In § 1 the archived copy reads 'Deze vereisten [2 ...]2 het kostenoptimaal niveau': the verb was removed with the 2024 amendment marker, so exactly how the requirements relate to the cost-optimal level cannot be read from this copy.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-bea1a633-0cf2-4fd2-9b86-8632dbb90247

- inputSha256: `045093b71b8dabb3f775b42a22ebf6834a3fd174fbfe87fb4551867900fe850e`
- dependencyDigests: `{}`
- passages: brussels-air-climate-energy-code-2013/p-0535a6b225d16a5b4ca866d0 (context), brussels-air-climate-energy-code-2013/p-cc8d884dd5121ab7d2c7d0e8 (cited), brussels-air-climate-energy-code-2013/p-c3eeee1ed92ccf89523e8a19 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-bea1a633-0cf2-4fd2-9b86-8632dbb90247","kind":"obligation","title":"COBRACE art. 2.2.7 §§ 1 and 4: for a permit application with one or more new, assimilated-to-new or heavily renovated EPB units, the EPB adviser carries out a feasibility study of high-efficiency alternative systems, at least those using renewable energy, examines how to optimise solar energy production on the site, and sends the study to the applicant before the application is filed; the design team pays attention to healthy indoor climate, climate change, fire safety and seismic risks","jurisdiction":"BE-BRU","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-cc8d884dd5121ab7d2c7d0e8","quote":"meerdere nieuwe, met nieuw gelijkgestelde of zwaar gerenoveerde EPB-eenheden bestaat]4, verricht de EPB-adviseur [3 een haalbaarheidsstudie naar de technische, milieugerelateerde en economische haalbaarheid van eventuele alternatieve systemen, met een hoog rendement, waarvan minstens de systemen die gebruik maken van energie uit hernieuwbare bronnen]3."},{"id":"e2","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-cc8d884dd5121ab7d2c7d0e8","quote":"De EPB-adviseur maakt de haalbaarheidsstudie over aan de aanvrager vooraleer de aanvraag wordt ingediend."},{"id":"e3","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-cc8d884dd5121ab7d2c7d0e8","quote":"onderzoekt de EPB-deskundige hoe het potentieel voor de productie van zonne-energie kan worden geoptimaliseerd op basis van de zonne-instraling op de site"},{"id":"e4","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-cc8d884dd5121ab7d2c7d0e8","quote":"besteedt het ontwerpteam bij de opstelling van het ontwerp aandacht aan de problematiek van een gezond binnenklimaat, [4 klimaatverandering,]4 brandveiligheid en risico's in verband met intense seismische activiteit.]3"},{"id":"e5","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-cc8d884dd5121ab7d2c7d0e8","quote":"In afwijking van � 1, kan [2 Leefmilieu Brussel]2 een algemene haalbaarheidsstudie verrichten waarvan het de resultaten aan de aanvrager bezorgt."}],"actor":{"text":"EPB adviser (EPB expert) and design team of a project with new, assimilated or heavily renovated units.","evidenceIds":["e1","e4"]},"action":{"text":"Carries out and sends the applicant a feasibility study of high-efficiency and renewable alternatives, including solar optimisation, before the permit application.","evidenceIds":["e1","e2","e3"]},"exceptions":[{"text":"Brussels Environment may carry out a general feasibility study instead.","evidenceIds":["e5"]}],"timing":[{"text":"Before the permit application is filed.","evidenceIds":["e2"]}],"limitations":["Archived Justel consolidation of the Brussels Ordinance of 2 May 2013 holding the Brussels Code of Air, Climate and Energy Management (COBRACE / BWLKE), Dutch text updated to 28 March 2025 (SHA-256 3ecf26ae…), art. 2.2.7 §§ 1, 3 and 4. Later amendments and whether the quoted wording is in force on 9 December 2026 were not verified; the French text, equally authentic, was not compared.","Extraction anomaly: the archived copy replaces accented letters, ° and § by the replacement character U+FFFD (shown as �); the quotations keep it exactly. Justel amendment markers such as '[3 … ]3' are part of the quoted text.","Justel prints a second version of this article headed 'TOEKOMSTIG RECHT' (future law) in which 'EPB-deskundige' replaces 'EPB-adviseur'; apart from that term the two versions are identical. The footnote for that change (ORD 2024-03-07/16, art. 10) gives 'Inwerkingtreding : 01-04-2024', not 'onbepaald', and other articles printed as current (e.g. art. 2.2.11 § 3) already say 'EPB-deskundige'. Whether the 'EPB-adviseur' or the 'EPB-deskundige' wording is the one in force could not be settled from this copy.","The future version (passages p-cc8d… second half and p-c3eeee…) has the same text with 'EPB-deskundige'.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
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

### brussels-air-climate-energy-code-2013 p-461567b205d633be042b99a6 (context by lk-a11c191f-04ec-4264-8b54-510a1a27b711)

```text
Art. 2.2.26.De Regering organiseert een begeleidingsdienst om de gezinnen te helpen op het vlak van :
- rationeel energiegebruik;
- energie-effici�ntie van de gebouwen en installaties;
- energie uit hernieuwbare bronnen;
- technische keuzes en materiaalkeuze;
- toegang tot financi�le stimuli.
Deze dienst berust op de volgende principes :
1� ) de gepersonaliseerde begeleiding van de gezinnen wordt verzekerd door lokale structuren aangewezen door de Regering;
2� ) in het kader van die begeleidingsdienst, wordt [1 Leefmilieu Brussel]1 belast met de volgende opdrachten :
- het publiek informeren over het bestaan en de modaliteiten van deze begeleidingsdienst;
- de rol van expertise- en opleidingscentrum vervullen;
- de lokale structuren bedoeld in punt 1� ) bijstaan bij het vervullen van hun opdrachten en hun acties co�rdineren;
- de samenwerking organiseren tussen de verschillende betrokkenen van de renovatiesector.
De Regering kan de principes vermeld in punten 1� ) tot 2� ) nader toelichten en aanvullen.
----------
(1)<ORD 2018-05-03/03, art. 3, 010; Inwerkingtreding : 24-05-2018>
HOOFDSTUK 6. [1 - Maatregelen voor decarbonisering ]1
----------
(1)<Ingevoegd bij ORD 2021-06-17/10, art. 19, 012; Inwerkingtreding : 05-07-2021>
```

### brussels-air-climate-energy-code-2013 p-8d0cf4dedf8512d0ccad99de (cited by lk-a11c191f-04ec-4264-8b54-510a1a27b711, lk-c1c48b9f-6b09-464d-9ef8-2d842ea17e31)

```text
Art. 2.2.27. [1 anaf 1 september 2021 is het verboden kolengestookte warmtegeneratoren te plaatsen voor de verwarming van lokalen en/of voor de productie van sanitair warm water. ]1
----------
(1)<Ingevoegd bij ORD 2021-06-17/10, art. 20, 012; Inwerkingtreding : 05-07-2021>
```

### brussels-air-climate-energy-code-2013 p-0634cd19e3681d8de4af853d (cited by lk-a11c191f-04ec-4264-8b54-510a1a27b711, lk-c1c48b9f-6b09-464d-9ef8-2d842ea17e31)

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

### brussels-air-climate-energy-code-2013 p-e0280702f5aae16dae6e8638 (context by lk-a2c661ce-ce3d-4db1-a43d-12c133e06830)

```text
Art. 2.4.12. [1 De overheden delen jaarlijks uiterlijk op 30 juni aan Leefmilieu Brussel de gegevens mee die relevant zijn voor de verslaggeving om te voldoen aan de eisen van de verordening (EU) 2018/1999 van het Europees Parlement en de Raad van 11 december 2018 inzake de governance van de energie-unie en van de klimaatactie, tot wijziging van Richtlijn 94/22/EG, Richtlijn 98/70/EG, Richtlijn 2009/31/EG, Verordening (EG) nr. 663/2009, Verordening (EG) nr. 715/2009, Richtlijn 2009/73/EG, Richtlijn 2009/119/EG van de Raad, Richtlijn 2010/31/EU, Richtlijn 2012/27/EU, Richtlijn 2013/30/EU en Richtlijn (EU) 2015/652 van de Raad, en tot intrekking van Verordening (EU) nr. 525/2013 of voor statistische, evaluatie- of studiedoeleinden die krachtens Europese of internationale regelgeving vereist zijn.
Deze nuttige gegevens zijn onder meer:
1� eindenergieverbruik per overheid en per NACE-code;
2� een lijst van uitgevoerde energiebesparende maatregelen.
De Regering kan de lijst van gegevens en de verzamelmethoden nader specificeren en aanvullen.
Voor de toepassing van dit artikel kan de Regering het toepassingsgebied nader bepalen, met name door te bepalen wat onder de definitie van overheid valt en kan ze deze verder uitbreiden dan wat in artikel 1.3.1, 4�, is bedoeld.]1
----------
(1)<Ingevoegd bij ORD 2024-03-07/16, art. 54, 017; Inwerkingtreding : 01-04-2024>
TITEL 5. - Bepalingen betreffende de professionals [1 en de ondernemingen]1
----------
(1)<ORD 2015-12-18/51, art. 8, 004; Inwerkingtreding : 23-01-2016>
HOOFDSTUK 1. - Erkenning en certificering van de professionals
```

### brussels-air-climate-energy-code-2013 p-b4aeea2df51ca56fb27ee22f (cited by lk-a2c661ce-ce3d-4db1-a43d-12c133e06830)

```text
Art. 2.5.1.� 1. De Regering onderwerpt de volgende personen aan de toekenning van een erkenning :
1� de [5 EPB-deskundige]5 bedoeld in artikel 2.1.1, 15� ;
2� de [5 EPB-deskundige]5 bedoeld in artikel 2.1.1, 16� ;
3� [2 ...]2
4� de [4 EPB-controleur]4 bedoeld in artikel 2.1.1, 18� ;
5� de auditor bedoeld in artikel 2.2.20 [1 en artikel 2.5.7]1;
6� [2 ...]2
7� de technicus belast met de oplevering van de installaties bedoeld in artikel 2.1.1, 39�.
De Regering kan nog andere professionals onderwerpen aan de toekenning van een erkenning in uitvoering van de artikelen 2.2.17 en 2.2.19.
� 2. De Regering onderwerpt de publiekrechtelijke of privaatrechtelijke natuurlijke of rechtspersonen, die voor de effectenbeoordeling bedoeld in artikel 2.3.54, � 4 aangesteld kunnen worden, aan een erkenning of registratie.
De Regering bepaalt de procedure en de voorwaarden van de erkenning of de registratie.
[3 � 3. De Regering kan in het kader van de uitvoering van de door of krachtens onderhavig boek opgelegde verplichtingen, de organisatie van een kwaliteitskader opleggen aan aannemers van bouw- en renovatiewerkzaamheden of -diensten. In dat geval bepaalt de Regering de modaliteiten van het kwaliteitskader, alsmede de procedure en de voorwaarden voor de erkenning van de organisator van dat kwaliteitskader.]3
----------
(1)<ORD 2015-12-18/51, art. 9, 004; Inwerkingtreding : 23-01-2016>
(2)<ORD 2018-07-23/10, art. 21, 007; Inwerkingtreding : 01-11-2018>
(3)<ORD 2024-03-07/16, art. 55, 017; Inwerkingtreding : 01-04-2024>
(4)<ORD 2024-03-07/16, art. 10,3�, 017; Inwerkingtreding : 01-04-2024>
(5)<ORD 2024-03-07/16, art. 10, 017; Inwerkingtreding : 01-04-2024>
Art. 2_5.1.TOEKOMSTIG_RECHT.
� 1. De Regering onderwerpt de volgende personen aan de toekenning van een erkenning :
```

### brussels-air-climate-energy-code-2013 p-904f02300d0dac2ec4af7a4a (context by lk-a2c661ce-ce3d-4db1-a43d-12c133e06830)

```text
1� de [6 EPB-deskundige]6 bedoeld in artikel 2.1.1, 15� ;
2� [5 ...]5
3� [2 ...]2
4� de [4 EPB-controleur]4 bedoeld in artikel 2.1.1, 18� ;
5� de auditor bedoeld in artikel 2.2.20 [1 en artikel 2.5.7]1;
6� [2 ...]2
7� de technicus belast met de oplevering van de installaties bedoeld in artikel 2.1.1, 39�.
De Regering kan nog andere professionals onderwerpen aan de toekenning van een erkenning in uitvoering van de artikelen 2.2.17 en 2.2.19.
� 2. De Regering onderwerpt de publiekrechtelijke of privaatrechtelijke natuurlijke of rechtspersonen, die voor de effectenbeoordeling bedoeld in artikel 2.3.54, � 4 aangesteld kunnen worden, aan een erkenning of registratie.
De Regering bepaalt de procedure en de voorwaarden van de erkenning of de registratie.
[3 � 3. De Regering kan in het kader van de uitvoering van de door of krachtens onderhavig boek opgelegde verplichtingen, de organisatie van een kwaliteitskader opleggen aan aannemers van bouw- en renovatiewerkzaamheden of -diensten. In dat geval bepaalt de Regering de modaliteiten van het kwaliteitskader, alsmede de procedure en de voorwaarden voor de erkenning van de organisator van dat kwaliteitskader.]3
----------
(1)<ORD 2015-12-18/51, art. 9, 004; Inwerkingtreding : 23-01-2016>
(2)<ORD 2018-07-23/10, art. 21, 007; Inwerkingtreding : 01-11-2018>
(3)<ORD 2024-03-07/16, art. 55, 017; Inwerkingtreding : 01-04-2024>
(4)<ORD 2024-03-07/16, art. 10,3�, 017; Inwerkingtreding : 01-04-2024>
(5)<ORD 2024-03-07/16, art. 55,1�, 017; Inwerkingtreding : onbepaald >
(6)<ORD 2024-03-07/16, art. 10, 017; Inwerkingtreding : 01-04-2024>
```

### brussels-air-climate-energy-code-2013 p-f49d2ab5f12ff3e1dbc031d2 (cited by lk-a2c661ce-ce3d-4db1-a43d-12c133e06830)

```text
Art. 2.5.2.� 1. De Regering bepaalt de verplichtingen van de personen die over een erkenning moeten beschikken. Deze verplichtingen hebben meer bepaald betrekking op de kennisgeving van bepaalde gegevens aan [1 Leefmilieu Brussel]1.
De Regering kan een specifieke door [1 Leefmilieu Brussel]1 erkende opleiding opleggen aan de persoon die over een erkenning moet beschikken.
� 2. [1 Leefmilieu Brussel]1 verleent, schorst of trekt de erkenning van de in � 1 bedoelde personen in.
De Regering legt de procedure en voorwaarden vast voor de toekenning, schorsing en intrekking van de erkenning, evenals de procedure en voorwaarden voor de toekenning, schorsing en intrekking van de erkenning van de opleiding bedoeld in het tweede lid van � 1.
[2 � 3. Wanneer de Regering het organisme aanwijst dat belast is met het verstrekken van de specifieke opleiding onder de voorwaarden die zij bepaalt, kan zij de organisatie toevertrouwen aan derden die onafhankelijk zijn van de organismen waarvan de opleiding door Leefmilieu Brussel wordt erkend, volgens transparante procedures en met inachtneming van het gelijkheidsbeginsel. De Regering bepaalt de voorwaarden en de aanwijzingsprocedure, alsmede de samenwerkingsmodaliteiten met de andere opleidingscentra.]2
----------
(1)<ORD 2018-05-03/03, art. 3, 010; Inwerkingtreding : 24-05-2018>
(2)<ORD 2024-03-07/16, art. 56, 017; Inwerkingtreding : 01-04-2024>
Art. 2_5.2.TOEKOMSTIG_RECHT.
� 1. De Regering bepaalt de verplichtingen van de personen die over een erkenning moeten beschikken. Deze verplichtingen hebben meer bepaald betrekking op de kennisgeving van bepaalde gegevens aan [1 Leefmilieu Brussel]1.
[2 De Regering kan aan de persoon, die over een erkenning moet beschikken, een specifieke opleiding opleggen die, ofwel door Leefmilieu Brussel erkend is, ofwel door een door de Regering aangewezen organisme wordt verzorgd, onder de respectievelijk in paragrafen 2 en 3 bepaalde voorwaarden]2.
� 2. [1 Leefmilieu Brussel]1 verleent, schorst of trekt de erkenning van de in � 1 bedoelde personen in.
De Regering legt de procedure en voorwaarden vast voor de toekenning, schorsing en intrekking van de erkenning, evenals de procedure en voorwaarden voor de toekenning, schorsing en intrekking van de erkenning van de opleiding bedoeld in het tweede lid van � 1.
[2 � 3. Wanneer de Regering het organisme aanwijst dat belast is met het verstrekken van de specifieke opleiding onder de voorwaarden die zij bepaalt, kan zij de organisatie toevertrouwen aan derden die onafhankelijk zijn van de organismen waarvan de opleiding door Leefmilieu Brussel wordt erkend, volgens transparante procedures en met inachtneming van het gelijkheidsbeginsel. De Regering bepaalt de voorwaarden en de aanwijzingsprocedure, alsmede de samenwerkingsmodaliteiten met de andere opleidingscentra.]2
----------
(1)<ORD 2018-05-03/03, art. 3, 010; Inwerkingtreding : 24-05-2018>
(2)<ORD 2024-03-07/16, art. 56, 017; Inwerkingtreding : onbepaald >
```

### brussels-air-climate-energy-code-2013 p-75a9a8b0d5369ea352cf3ece (cited by lk-a2c661ce-ce3d-4db1-a43d-12c133e06830)

```text
Art. 2.5.3.Elke natuurlijke of rechtspersoon die een erkenningsaanvraag bedoeld in onderhavige ordonnantie indient, moet een dossierrecht betalen waarvan de opbrengst rechtstreeks en volledig doorgestort wordt aan het Fonds inzake Energiebeleid bedoeld in artikel 2, 16� van de ordonnantie van 12 december 1991 houdende oprichting van begrotingsfondsen.
Het dossierrecht bedoeld in het eerste lid is verschuldigd op de datum waarop de natuurlijke of rechtspersoon de erkenningsaanvraag indient.
Het bedrag van het dossierrecht bedoeld in het eerste lid is vastgelegd op [1 50]1 euro voor een erkenningsaanvraag.
----------
(1)<ORD 2018-07-23/10, art. 22, 007; Inwerkingtreding : 01-11-2018>
```

### brussels-air-climate-energy-code-2013 p-8c2964c037eaab92d456ab7f (context by lk-a2c661ce-ce3d-4db1-a43d-12c133e06830)

```text
Art. 2.5.4. De Regering kan beslissen om de organen inzake kwaliteitscontrole te gelasten de kwaliteit van de activiteiten van de personen die krachtens artikel 2.5.1 aan erkenning onderworpen zijn na te gaan en de modaliteiten voor hun aanwijzing en opdrachten nader te bepalen.
Om de nodige verificaties te verrichten, hebben die organen toegang tot de werf en tot de gebouwen. Wanneer het om bewoonde lokalen gaat, geldt die toegang tussen 8 en 20 uur, middels de schriftelijke en voorafgaande instemming van de eigenaar of de gebruiker van de werf en de gebouwen. Bij weigering, kan het orgaan het bezoek enkel verrichten middels de voorafgaande toestemming van de vrederechter die bevoegd is naargelang de ligging van het pand in kwestie.
```

### brussels-air-climate-energy-code-2013 p-d8932016a17c90f3c42477ac (cited by lk-a2c661ce-ce3d-4db1-a43d-12c133e06830)

```text
Art. 2.5.5.De Regering organiseert de wijze waarop beroep kan worden ingesteld tegen de beslissingen tot toekenning, weigering, schorsing of intrekking van de erkenning of tegen de afwezigheid van beslissing binnen de voorziene termijn rekening houdend met de volgende elementen :
1) het beroep is mogelijk bij het Milieucollege;
2) het beroep dient binnen dertig dagen na ontvangst van de beslissing aan het Milieucollege te worden gericht per ter post aangetekend schrijven;
3) de beslissing van het Milieucollege wordt aan de indiener bekendgemaakt binnen zestig dagen na de postdatum van de aangetekende brief waarbij beroep werd ingesteld;
4) wanneer er binnen deze termijn geen beslissing wordt bekendgemaakt, wordt de aangevochten beslissing, zij het stilzwijgend, als bevestigd beschouwd;
5) de indiener of zijn raadsman, alsook de overheidsdienst die de beslissing heeft genomen waartegen beroep werd aangetekend, worden op hun verzoek gehoord door het Milieucollege. Wanneer de partijen gehoord worden, wordt de termijn bedoeld in punt 3) verlengd tot vijfenzeventig dagen;
[1 5)/1 de termijn voor kennisgeving van de beslissing van het Milieucollege wordt verlengd met vijfenveertig dagen wanneer het beroep wordt ingediend via de post in de periode van 15 juni tot 15 augustus;]1
6) de beslissing van het Milieucollege vervangt de beslissing die bij hem aanhangig is gemaakt.
----------
(1)<ORD 2014-05-08/54, art. 149, 002; Inwerkingtreding : 01-01-2015; zie ook ORD 2014-05-08/54, art. 159>
```

### brussels-air-climate-energy-code-2013 p-008d2d314f2a415b4a60c865 (context by lk-a2c661ce-ce3d-4db1-a43d-12c133e06830)

```text
Art. 2.5.6.� 1. De Regering voert een certificeringssysteem in voor installateurs HE voor kleine installaties.
� 2. Het certificeringssysteem is op de volgende principes gebaseerd :
1� Er bestaan verschillende categorie�n certificeringen. Die categorie�n hebben ten minste betrekking op installateurs van ketels en kachels op biomassa, fotovolta�sche zonne- of thermische systemen, [1 ondiepe geothermische systemen en warmtepompen]1.
2� De certificering is ondergeschikt aan het volgen van een opleiding en het slagen voor een examen erkend door een orgaan dat aangesteld is door de Regering.
3� De certificering wordt afgeleverd voor een bepaalde duur en kan hernieuwd worden.
� 3. In uitvoering van � 1 en in overeenstemming met � 2, treft de Regering een besluit over met name :
1� de procedure en de voorwaarden voor de toekenning, schorsing, intrekking en hernieuwing van de certificering;
2� de procedure en de voorwaarden voor de toekenning, de schorsing en de intrekking van de erkenning van de opleiding en het examen zoals bedoeld in � 2, 2�.
� 4. De Regering kan beslissen om een kwaliteitscontroleorgaan te belasten met het controleren van de kwaliteit van de activiteiten van de installateurs HE en kan de modaliteiten voor de aanstelling alsook de opdrachten bepalen.
� 5. In het kader van het certificeringssysteem bedoeld in � 1, kan de Regering deelnemen in een vereniging zonder winstoogmerk die hoofdzakelijk zal instaan voor de volgende opdrachten :
1� de toekenning, hernieuwing, schorsing en intrekking van de certificering;
2� de toekenning, schorsing en intrekking van de erkenning van de opleiding en het examen zoals bedoeld in � 2, 2� ;
3� een kwaliteitscontrole van het werk dat verricht werd door de installateurs HE.
� 6. De certificaten afgeleverd door een andere lidstaat van de Europese Unie of een ermee gelijkgestelde Staat of een ander Gewest in overeenstemming met de criteria vastgelegd in Richtlijn 2009/28/EG, zijn erkend als zijnde gelijkwaardig met de certificaten die krachtens deze bepaling worden afgeleverd.
----------
(1)<ORD 2018-07-23/10, art. 23, 007; Inwerkingtreding : 01-11-2018>
HOOFDSTUK 2. [1 - Verplichte energieaudit voor de grote ondernemingen]1
----------
(1)<Ingevoegd bij ORD 2015-12-18/51, art. 10, 004; Inwerkingtreding : 23-01-2016>
```

### brussels-air-climate-energy-code-2013 p-1dfd44d16140fb54ded6604c (context by lk-ac1f7adc-23b8-4030-bc88-006026a6590b, lk-efaf6103-79c0-4181-9210-30ee630290d2)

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

### brussels-air-climate-energy-code-2013 p-8c0ccfba0629ed69f254b5a4 (cited by lk-ac1f7adc-23b8-4030-bc88-006026a6590b, lk-efaf6103-79c0-4181-9210-30ee630290d2)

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

### brussels-air-climate-energy-code-2013 p-6b351b6cae18f3f71ec40ac3 (cited by lk-ac1f7adc-23b8-4030-bc88-006026a6590b, lk-efaf6103-79c0-4181-9210-30ee630290d2)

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

### brussels-air-climate-energy-code-2013 p-0535a6b225d16a5b4ca866d0 (context by lk-bea1a633-0cf2-4fd2-9b86-8632dbb90247)

```text
Art. 2.2.6.
<Opgeheven bij ORD 2024-03-07/16, art. 28, 017; Inwerkingtreding : 01-04-2024>
```

### brussels-air-climate-energy-code-2013 p-cc8d884dd5121ab7d2c7d0e8 (cited by lk-bea1a633-0cf2-4fd2-9b86-8632dbb90247)

```text
Art. 2.2.7.� 1. Wanneer het project waarvoor een [5 aanvraag van een stedenbouwkundige vergunning]5 is ingediend uit ��n of [4 meerdere nieuwe, met nieuw gelijkgestelde of zwaar gerenoveerde EPB-eenheden bestaat]4, verricht de EPB-adviseur [3 een haalbaarheidsstudie naar de technische, milieugerelateerde en economische haalbaarheid van eventuele alternatieve systemen, met een hoog rendement, waarvan minstens de systemen die gebruik maken van energie uit hernieuwbare bronnen]3.
[3 ...]3
De EPB-adviseur maakt de haalbaarheidsstudie over aan de aanvrager vooraleer de aanvraag wordt ingediend.
[4 In dit verband onderzoekt de EPB-deskundige hoe het potentieel voor de productie van zonne-energie kan worden geoptimaliseerd op basis van de zonne-instraling op de site, zodat vervolgens rendabele zonnetechnologie�n kunnen worden geplaatst.]4
� 2. [3 ...]3
� 3. De Regering definieert de inhoud van de haalbaarheidsstudie [3 ...]3 en kan de draagwijdte ervan beperken in functie van kosten-batencriteria en de kenmerken van de nieuwe [4 , met nieuw gelijkgestelde]4 of zwaar gerenoveerde EPB-eenheid.
In afwijking van � 1, kan [2 Leefmilieu Brussel]2 een algemene haalbaarheidsstudie verrichten waarvan het de resultaten aan de aanvrager bezorgt.
� 4. [3 Wanneer het project waarvoor een [5 aanvraag van een stedenbouwkundige vergunning]5 werd ingediend bestaat uit ��n of meerdere nieuwe [4 , met nieuw gelijkgestelde]4 of zwaar gerenoveerde EPB-eenheden, besteedt het ontwerpteam bij de opstelling van het ontwerp aandacht aan de problematiek van een gezond binnenklimaat, [4 klimaatverandering,]4 brandveiligheid en risico's in verband met intense seismische activiteit.]3
----------
(1)<ORD 2018-07-23/10, art. 8, 007; Inwerkingtreding : 01-01-2019>
(2)<ORD 2018-05-03/03, art. 3, 010; Inwerkingtreding : 24-05-2018>
(3)<ORD 2020-12-18/18, art. 9, 011; Inwerkingtreding : 21-01-2021>
(4)<ORD 2024-03-07/16, art. 29, 017; Inwerkingtreding : 01-04-2024>
(5)<ORD 2024-03-07/16, art. 10, 017; Inwerkingtreding : 01-04-2024>
Art. 2_2.7.TOEKOMSTIG_RECHT.
� 1. Wanneer het project waarvoor een [5 aanvraag van een stedenbouwkundige vergunning]5 is ingediend uit ��n of [4 meerdere nieuwe, met nieuw gelijkgestelde of zwaar gerenoveerde EPB-eenheden bestaat]4, verricht de [6 EPB-deskundige]6 [3 een haalbaarheidsstudie naar de technische, milieugerelateerde en economische haalbaarheid van eventuele alternatieve systemen, met een hoog rendement, waarvan minstens de systemen die gebruik maken van energie uit hernieuwbare bronnen]3.
[3 ...]3
De [6 EPB-deskundige]6 maakt de haalbaarheidsstudie over aan de aanvrager vooraleer de aanvraag wordt ingediend.
[4 In dit verband onderzoekt de EPB-deskundige hoe het potentieel voor de productie van zonne-energie kan worden geoptimaliseerd op basis van de zonne-instraling op de site, zodat vervolgens rendabele zonnetechnologie�n kunnen worden geplaatst.]4
� 2. [3 ...]3
```

### brussels-air-climate-energy-code-2013 p-c3eeee1ed92ccf89523e8a19 (context by lk-bea1a633-0cf2-4fd2-9b86-8632dbb90247)

```text
� 3. De Regering definieert de inhoud van de haalbaarheidsstudie [3 ...]3 en kan de draagwijdte ervan beperken in functie van kosten-batencriteria en de kenmerken van de nieuwe [4 , met nieuw gelijkgestelde]4 of zwaar gerenoveerde EPB-eenheid.
In afwijking van � 1, kan [2 Leefmilieu Brussel]2 een algemene haalbaarheidsstudie verrichten waarvan het de resultaten aan de aanvrager bezorgt.
� 4. [3 Wanneer het project waarvoor een [5 aanvraag van een stedenbouwkundige vergunning]5 werd ingediend bestaat uit ��n of meerdere nieuwe [4 , met nieuw gelijkgestelde]4 of zwaar gerenoveerde EPB-eenheden, besteedt het ontwerpteam bij de opstelling van het ontwerp aandacht aan de problematiek van een gezond binnenklimaat, [4 klimaatverandering,]4 brandveiligheid en risico's in verband met intense seismische activiteit.]3
----------
(1)<ORD 2018-07-23/10, art. 8, 007; Inwerkingtreding : 01-01-2019>
(2)<ORD 2018-05-03/03, art. 3, 010; Inwerkingtreding : 24-05-2018>
(3)<ORD 2020-12-18/18, art. 9, 011; Inwerkingtreding : 21-01-2021>
(4)<ORD 2024-03-07/16, art. 29, 017; Inwerkingtreding : 01-04-2024>
(5)<ORD 2024-03-07/16, art. 10, 017; Inwerkingtreding : 01-04-2024>
(6)<ORD 2024-03-07/16, art. 10, 017; Inwerkingtreding : 01-04-2024>
Onderafdeling 3. [1 ...]1
----------
(1)<ORD 2024-03-07/16, art. 30, 017; Inwerkingtreding : 01-04-2024>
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

