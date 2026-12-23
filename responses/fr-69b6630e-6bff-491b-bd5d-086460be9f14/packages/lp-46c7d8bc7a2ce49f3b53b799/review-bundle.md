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
  "seconds": 12.0,
  "detail": "run by the remote factory executor at c8a385ddd4fd1fb0828614f9cce77d79866f310f"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.0,
  "detail": "run by the remote factory executor at c8a385ddd4fd1fb0828614f9cce77d79866f310f"
 }
]
```

## lk-049eff59-18f7-46dc-a9b6-038018acc777

- inputSha256: `a079c269f1783b366f907cd53a2b46960bc5015bf6ba4684fa1b72d79de35932`
- dependencyDigests: `{}`
- passages: flemish-permit-government-decree-2015/p-212daf195571fd61271f5526 (context), flemish-permit-government-decree-2015/p-23bd28b35633b3b2a8129220 (cited), flemish-permit-government-decree-2015/p-58196b2bd8e7347c458c3990 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-049eff59-18f7-46dc-a9b6-038018acc777","kind":"obligation","title":"Omgevingsvergunningsbesluit addendum B25a (Rainwater Regulation 2023, urban-development acts, version from 1 December 2025): the applicant or notifier signs a declaration to comply with the Rainwater Regulation 2023 and that the file and plans show the infiltrating constructions and pavings and the exact location, volume, connected surfaces, overflow and tapping points of the rainwater tank, the exact location, size, depth, buffer volume, connected surfaces and overflow (and for buffers the outflow) of infiltration and buffer facilities, and the exact dimensioning and connected surfaces of any collective facilities, each where applicable","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-permit-government-decree-2015","passageId":"p-23bd28b35633b3b2a8129220","versionId":"1534814","versionStart":"2025-12-01","quote":"Ik bevestig dat ik de gewestelijke Hemelwaterverordening van 2023 zal naleven."},{"id":"e2","sourceId":"flemish-permit-government-decree-2015","passageId":"p-23bd28b35633b3b2a8129220","versionId":"1534814","versionStart":"2025-12-01","quote":"2° de exacte plaatsing van de hemelwaterput en de inhoud ervan in liter, de totale horizontale dakoppervlakte en de verharde grondoppervlakte die op de hemelwaterput aangesloten worden in vierkante meter, de locatie en het niveau van de overloop alsook de aftappunten van het hemelwater;"},{"id":"e3","sourceId":"flemish-permit-government-decree-2015","passageId":"p-23bd28b35633b3b2a8129220","versionId":"1534814","versionStart":"2025-12-01","quote":"3° de exacte plaatsing, omvang en diepte van de infiltratievoorziening, het buffervolume van de infiltratievoorziening in liter, de totale horizontale dakoppervlakte en de verharde grondoppervlakte die op de infiltratievoorziening aangesloten worden in vierkante meter en de locatie en het niveau van de overloop;"},{"id":"e4","sourceId":"flemish-permit-government-decree-2015","passageId":"p-23bd28b35633b3b2a8129220","versionId":"1534814","versionStart":"2025-12-01","quote":"4° de exacte plaatsing, omvang en diepte van de buffervoorziening, het buffervolume van de voorziening in liter, de totale horizontale dakoppervlakte en de verharde grondoppervlakte die op de voorziening aangesloten worden in vierkante meter, en de locatie en het niveau van de leegloop en overloop;"},{"id":"e5","sourceId":"flemish-permit-government-decree-2015","passageId":"p-23bd28b35633b3b2a8129220","versionId":"1534814","versionStart":"2025-12-01","quote":"De hemelwaterput, de infiltratie- of buffervoorziening of de vertraagde afvoer wordt uiterlijk bij de ingebruikname van de overdekte constructie of de verharding geplaatst en in gebruik genomen."},{"id":"e6","sourceId":"flemish-permit-government-decree-2015","passageId":"p-23bd28b35633b3b2a8129220","versionId":"1534814","versionStart":"2025-12-01","quote":"1° de overdekte constructies en verhardingen waarbij het hemelwater dat erop valt op eigen terrein infiltreert;"},{"id":"e7","sourceId":"flemish-permit-government-decree-2015","passageId":"p-23bd28b35633b3b2a8129220","versionId":"1534814","versionStart":"2025-12-01","quote":"5° de exacte dimensionering van eventuele collectieve voorzieningen waarvan wordt gebruikgemaakt, en de totale horizontale dakoppervlakte en de verharde grondoppervlakte die op de collectieve voorziening aangesloten worden."},{"id":"e8","sourceId":"flemish-permit-government-decree-2015","passageId":"p-23bd28b35633b3b2a8129220","versionId":"1534814","versionStart":"2025-12-01","quote":"Ik heb in het dossier en op de plannen, als ze van toepassing zijn, het volgende aangegeven :"}],"actor":{"text":"Applicant or notifier of urban-development acts to which the Rainwater Regulation 2023 applies.","evidenceIds":["e1"]},"action":{"text":"Signs the compliance declaration and confirms that the file and the plans show, where applicable, the constructions and pavings whose rainwater infiltrates on own land, the rainwater tank, the infiltration and buffer facilities with their dimensions and connected surfaces, and the dimensioning and connected surfaces of any collective facilities used.","evidenceIds":["e1","e8","e6","e2","e3","e4","e7"]},"timing":[{"text":"The tank, infiltration or buffer facility or delayed discharge is installed and in use at the latest when the covered construction or paving is taken into use (repeating art. 5 of the regulation).","evidenceIds":["e5"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Flemish Government decree of 27 November 2015 implementing the Environmental Permit Decree (Omgevingsvergunningsbesluit, SHA-256 e59bf004…); the quoted text is form text (application or notification form and addenda) included in that consolidation, mechanically labelled by the index, in the version dated from 1 December 2025. Whether that version is still in force on 9 December 2026, and any later amendment, was not verified.","The quoted text is part of an official form and its addenda; it states what an application or notification must contain and summarises other rules. The underlying obligations sit in the Environmental Permit Decree, VLAREM, the notification and exemption decrees and other instruments that were not checked here.","Addendum B25a itself says it briefly summarises the main requirements and does not contain all possibilities (passage p-72cb7bcad61b21149f8575a4). Article 5 of the Rainwater Regulation, which the declaration repeats, is in another batch.","A construction company that installs these facilities could keep as-built photos, volumes and connected surfaces per work order as its own delivery record; Flie must not present that record as the permit-holder's compliance.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-080d82a9-833a-4715-8a10-2d88d13eda66

- inputSha256: `fcdd9212a12285ab5002c9103e37c863865d475c4c1e709681fdf3046f1dc48d`
- dependencyDigests: `{}`
- passages: flemish-permit-government-decree-2015/p-83c67ba6d43ea239a9150349 (context), flemish-permit-government-decree-2015/p-2ea842eab46bdcc3baf1bc11 (cited), flemish-permit-government-decree-2015/p-3b8bd9b46aa3b76dba20ca20 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-080d82a9-833a-4715-8a10-2d88d13eda66","kind":"obligation","title":"Flemish Environmental Permit Government Decree 2015, art. 84 (version from 23 February 2017): if the competent authority finds during the simplified permit procedure that the ordinary procedure applies, it stops the procedure; no administrative appeal is possible against the stop, the applicant is informed and must file an application under the ordinary procedure","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-permit-government-decree-2015","passageId":"p-2ea842eab46bdcc3baf1bc11","versionId":"1283700","versionStart":"2017-02-23","quote":"Als de bevoegde overheid tijdens de vereenvoudigde vergunningsprocedure vaststelt dat de gewone vergunningsprocedure van toepassing is, wordt de procedure stopgezet. Tegen de stopzetting van de procedure is geen administratief beroep mogelijk. De vergunningsaanvrager wordt van de stopzetting op de hoogte gebracht en is er toe gehouden een vergunningsaanvraag in te dienen conform de gewone vergunningsprocedure."},{"id":"e2","sourceId":"flemish-permit-government-decree-2015","passageId":"p-2ea842eab46bdcc3baf1bc11","versionId":"1283700","versionStart":"2017-02-23","quote":"De beslissing over de vergunningsaanvraag, genomen conform artikel 46 van het decreet van 25 april 2014, bevat ten minste de gegevens, vermeld in titel 3, hoofdstuk 9, afdeling 1, van dit besluit."}],"actor":{"text":"Competent authority handling an application in the simplified permit procedure; the permit applicant.","evidenceIds":["e1"]},"action":{"text":"The authority stops the simplified procedure when the ordinary procedure applies and informs the applicant, who must file a new application under the ordinary procedure.","evidenceIds":["e1"]},"conditions":[{"text":"Applies when the authority finds, during the simplified procedure, that the ordinary permit procedure applies.","evidenceIds":["e1"]}],"exceptions":[{"text":"No administrative appeal is possible against the stop of the procedure.","evidenceIds":["e1"]}],"timing":[{"text":"A decision taken in the simplified procedure under art. 46 of the decree of 25 April 2014 contains at least the data of title 3, chapter 9, section 1 (art. 48 and following).","evidenceIds":["e2"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Flemish Government decree of 27 November 2015 implementing the Environmental Permit Decree of 25 April 2014 (SHA-256 e59bf004…); art. 84 is shown in its version from 23 February 2017. Whether that text is still the version in force on 9 December 2026, and any later amendment, was not verified.","Art. 46 of the decree of 25 April 2014 and the time limits of the simplified procedure were not read; possible judicial remedies against the stop were not examined.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-094b16cf-3765-4d54-9197-718ba89652df

- inputSha256: `5f64180ea13893b73889bcd710008e78465e4efe747be55236d18461b57bdbcf`
- dependencyDigests: `{}`
- passages: flemish-permit-government-decree-2015/p-e313a34afdb0ca8fb67069d5 (context), flemish-permit-government-decree-2015/p-3fe5fa88679354ee7ccc497d (cited), flemish-permit-government-decree-2015/p-811dad4af07d3bea43a88ce4 (cited), flemish-permit-government-decree-2015/p-124b06157e6f0ad1d9dcaf17 (context), flemish-permit-government-decree-2015/p-11c668eb2968b13daa032291 (context), flemish-permit-government-decree-2015/p-65e10b08c4ee354c1f1947c2 (cited), flemish-permit-government-decree-2015/p-e0791e2afb41eac631eca06a (context), flemish-permit-government-decree-2015/p-15669fa538a338555791d202 (context), flemish-permit-government-decree-2015/p-5d6a793a0a30eb1b8fd9f09b (cited), flemish-permit-government-decree-2015/p-3969f3eee05d7e7949b87027 (cited)

```json
{"schemaVersion":"1.1.0","id":"lk-094b16cf-3765-4d54-9197-718ba89652df","kind":"obligation","title":"Environmental Permit Government Decree of 27 November 2015, art. 20 (version from 23 February 2017), with its explanatory report: for the public inquiry on a permit application the applicant posts the notice text (made available by the municipality under art. 18; generated by the Omgevingsloket according to the report) in black letters on a yellow poster of at least A2 format under the prescribed heading, at the latest on the day before the inquiry starts and until its last day included, where the project borders each public road (or at the nearest public road), on a fence, wall or board on a post at the boundary between the site or its access and the public road, parallel to the road, facing it and at most two metres high, always legible from the road; on the start date the applicant informs the municipality of that date and declares that the poster was and will stay posted; under art. 16, fourth subparagraph, and the report, posting is not required for projects with only mobile or transportable installations, and an A3 print on a yellow A2 poster also meets the format requirement","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-permit-government-decree-2015","passageId":"p-3fe5fa88679354ee7ccc497d","versionId":"1283635","versionStart":"2017-02-23","quote":"§ 1. De tekst, vermeld in artikel 18, wordt met zwarte letters op een gele affiche van minimaal A2-formaat afgedrukt en wordt voorafgegaan door een van de volgende opschriften :\n1° \"BEKENDMAKING OPENBAAR ONDERZOEK OVER EEN AANVRAAG VAN OMGEVINGSVERGUNNING\";"},{"id":"e2","sourceId":"flemish-permit-government-decree-2015","passageId":"p-811dad4af07d3bea43a88ce4","versionId":"1283635","versionStart":"2017-02-23","quote":"§ 2. De affiche wordt aangeplakt uiterlijk op de dag voor de begindatum van het openbaar onderzoek en tot en met de laatste dag daarvan. Op de startdatum van de aanplakking brengt de vergunningsaanvrager de gemeente op de hoogte van die datum en verklaart hierbij dat de affiche conform artikel 20 van het Omgevingsvergunningenbesluit werd aangeplakt en aangeplakt zal blijven tot de laatste dag van het openbaar onderzoek. Die datum wordt in het omgevingsloket ingevoerd."},{"id":"e3","sourceId":"flemish-permit-government-decree-2015","passageId":"p-811dad4af07d3bea43a88ce4","versionId":"1283635","versionStart":"2017-02-23","quote":"De affiche wordt aangeplakt op een plaats waar het voorwerp van de vergunningsaanvraag paalt aan een openbare weg, of als het aan verschillende openbare wegen paalt, aan elk van die openbare wegen. Als het voorwerp van de vergunningsaanvraag niet paalt aan een openbare weg, wordt de affiche aangeplakt op een plaats aan de dichtstbijzijnde openbare weg."},{"id":"e4","sourceId":"flemish-permit-government-decree-2015","passageId":"p-811dad4af07d3bea43a88ce4","versionId":"1283635","versionStart":"2017-02-23","quote":"Als de vergunningsaanvraag betrekking heeft op het openbaar domein, wordt de affiche aangeplakt aan elke zijde waar men van op de openbare weg de grens van het voorwerp van de vergunningsaanvraag bereikt."},{"id":"e5","sourceId":"flemish-permit-government-decree-2015","passageId":"p-811dad4af07d3bea43a88ce4","versionId":"1283635","versionStart":"2017-02-23","quote":"De vergunningsaanvrager plakt de affiche op een schutting, op een muur of op een bord dat aan een paal bevestigd is, op de grens tussen het terrein of de toegang tot het terrein en de openbare weg en evenwijdig met de openbare weg, met de tekst gericht naar de openbare weg en op een maximumhoogte van twee meter.\nDe affiche is altijd goed leesbaar vanaf de openbare weg."},{"id":"e6","sourceId":"flemish-permit-government-decree-2015","passageId":"p-65e10b08c4ee354c1f1947c2","versionId":"1283612","quote":"Dit artikel is van toepassing op alle openbare onderzoeken behalve voor openbare onderzoeken voor projecten die uitsluitend mobiele of verplaatsbare inrichtingen bevatten."},{"id":"e7","sourceId":"flemish-permit-government-decree-2015","passageId":"p-65e10b08c4ee354c1f1947c2","versionId":"1283612","quote":"Aan deze vereiste wordt eveneens voldaan wanneer de aanvrager de tekst afdrukt op A3-formaat en deze tekst vervolgens aanbrengt op een gele affiche van A2-formaat."},{"id":"e8","sourceId":"flemish-permit-government-decree-2015","passageId":"p-5d6a793a0a30eb1b8fd9f09b","versionId":"1283631","versionStart":"2017-02-23","quote":"In afwijking van het derde lid wordt een vergunningsaanvraag voor projecten of voor veranderingen aan projecten die uitsluitend mobiele of verplaatsbare inrichtingen of activiteiten omvatten, bekendgemaakt door :\n1° de publicatie op de website van de bevoegde overheid, conform artikel 21;"},{"id":"e9","sourceId":"flemish-permit-government-decree-2015","passageId":"p-65e10b08c4ee354c1f1947c2","versionId":"1283612","quote":"De tekst die het omgevingsloket heeft gegenereerd, moet met zwarte letters op een gele affiche van minimaal A2-formaat afgedrukt worden."},{"id":"e10","sourceId":"flemish-permit-government-decree-2015","passageId":"p-3969f3eee05d7e7949b87027","versionId":"1283633","versionStart":"2017-02-23","quote":"De gemeente stelt de tekst ter beschikking die gebruikt wordt voor de bekendmaking, vermeld in artikel 16, derde lid, 1° tot en met 4°, of vierde lid, 1° en 2°."}],"actor":{"text":"Applicant for an environmental permit (vergunningsaanvrager) whose application is subject to a public inquiry; in practice often the building owner with the contractor or architect placing the poster.","evidenceIds":["e2","e5"]},"action":{"text":"Posts the yellow public-inquiry poster on the site for the whole inquiry and informs the municipality of the start date with a declaration that it was posted as required.","evidenceIds":["e1","e2","e5"]},"conditions":[{"text":"Text made available by the municipality under art. 18 (generated by the Omgevingsloket according to the report), black letters on a yellow poster of at least A2 format, under the heading that matches the reason for the inquiry; per the report an A3 print fixed on a yellow A2 poster also complies.","evidenceIds":["e1","e7","e9","e10"]},{"text":"Place: where the project borders a public road, at each bordering public road, otherwise at the nearest public road; for public-domain projects on each side where the project boundary is reached from the road.","evidenceIds":["e3","e4"]},{"text":"Mounting: on a fence, wall or board on a post at the boundary between the site or its access and the public road, parallel to the road, text facing the road, at most two metres high, always legible from the road.","evidenceIds":["e5"]}],"exceptions":[{"text":"No poster is required for projects consisting only of mobile or transportable installations or activities: art. 16, fourth subparagraph, lists their publication without a poster, and the explanatory report says so expressly.","evidenceIds":["e6","e8"]}],"timing":[{"text":"Posted at the latest on the day before the inquiry starts and kept until and including its last day; the start date is reported to the municipality on that date and entered in the Omgevingsloket.","evidenceIds":["e2"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Environmental Permit Government Decree of 27 November 2015 (omgevingsvergunningenbesluit, SHA-256 e59bf004…). Art. 20, §§ 1 and 2 (p-3fe5fa88679354ee7ccc497d, p-811dad4af07d3bea43a88ce4) are outside this batch (they belong to a later assignment) and are cited as the normative text; the batch's own passage is the explanatory report (Verslag aan de Vlaamse Regering, undated Codex item 1283612, p-65e10b08c4ee354c1f1947c2). Whether art. 20 in its version from 23 February 2017 is still the text in force on 9 December 2026 was not verified.","Arts. 16 and 18 (p-5d6a793a0a30eb1b8fd9f09b and p-3969f3eee05d7e7949b87027, versions from 23 February 2017) are cited for the mobile-installation exception and for who provides the notice text; the public-inquiry rules of art. 16 are described in lk-6645c996-0e5a-4644-8094-ac2d6e36945d.","The explanatory report describes the original 2015 text: it says the start and end dates are entered in the Omgevingsloket and does not mention the applicant's declaration to the municipality, which the current § 2 contains. The report is explanation, not law; where it differs, the article governs. The statement on proof in disputes (sworn statements, bailiff reports, dated visual findings) explains art. 19 and is not a duty.","Posting of the permit decision itself (arts. 56 and 59, poster within a set period after receipt of the decision) and of an acknowledged notification (arts. 138 and 139) are separate articles in later research batches and were not researched here.","For Flie: a site record could hold the poster start date, a dated photo taken by the company and the planned end date as the company's own evidence; Flie must not state that posting was compliant or file the declaration with the municipality.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-db306c74-cdbd-4750-8bbd-c4eb36f7c7b2

- inputSha256: `02e967ef9657adaf38c583c0a583a68e2ac45d8a5cb734f4d94ff851230705d5`
- dependencyDigests: `{}`
- passages: flemish-permit-free-acts-decree-2010-07-16/p-413f6dff82de3eb96e2d2524 (context), flemish-permit-free-acts-decree-2010-07-16/p-db62df27f549c3d1595f9a97 (cited), flemish-permit-free-acts-decree-2010-07-16/p-198352833445d4dccfdc8429 (cited), flemish-permit-free-acts-decree-2010-07-16/p-2c42d51a7592efffe0efb834 (cited), flemish-permit-free-acts-decree-2010-07-16/p-38265b790236627d547b1344 (context), flemish-permit-free-acts-architect-amendment-decree-2026-07-10/p-f00e2a788c2e6ac134a12140 (context), flemish-permit-free-acts-architect-amendment-decree-2026-07-10/p-6ec7e2272857d66f9ddc5c96 (cited), flemish-permit-free-acts-architect-amendment-decree-2026-07-10/p-d54638ea71939790ebb0e894 (context), flemish-permit-free-acts-architect-amendment-decree-2026-07-10/p-f1ceaf5104b91dd7644a623a (context), flemish-permit-free-acts-architect-amendment-decree-2026-07-10/p-71edb344e542537ab763445b (cited), flemish-permit-free-acts-architect-amendment-decree-2026-07-10/p-da2dda6a8509d14dfed9e7f7 (context), flemish-permit-free-acts-amendment-decree-2026-02-06/p-c3f15c4b9fc86725c1d9fe40 (context), flemish-permit-free-acts-amendment-decree-2026-02-06/p-241d78e420519f38a6642a94 (cited), flemish-permit-free-acts-amendment-decree-2026-02-06/p-c31a0b43a5a54e9b870430c0 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-db306c74-cdbd-4750-8bbd-c4eb36f7c7b2","kind":"exception","title":"Permit-free acts decree art. 2.1, 1° to 4°, with art. 2.2 (Justel text updated to 26 November 2026): at mainly permitted or deemed-permitted dwellings no urban-development permit is needed for customary underground constructions (unless contrary to an approved building-line or expropriation plan), works on façades and roofs that do not worsen the energy performance or change the physical building volume, external insulation of façades and roofs up to 26 cm with its usual finish without crossing the building line, solar panels or solar water heaters on a flat roof (up to 1 m above the roof edge), integrated in or on a pitched roof, on a façade (up to 4 m² per façade) or on a balcony railing, and interior renovations; where façade, roof or interior works involve stability works the exemption applies only if an architect is appointed for design and supervision; the works must be within 30 m of the dwelling, without a permit-bound change of function or of the number of dwelling units, and façade works, insulation and façade or balcony solar panels are excluded in World Heritage areas and their buffer zones and on inventoried but unprotected buildings","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-db62df27f549c3d1595f9a97","quote":"is niet nodig voor de volgende handelingen [6 in, aan en bij hoofdzakelijk vergunde of vergund geachte woningen]6 :"},{"id":"e2","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-db62df27f549c3d1595f9a97","quote":"1� [6 gebruikelijke ondergrondse constructies, tenzij die strijdig zijn met een goedgekeurd rooilijnplan, een in een goedgekeurd rooilijnplan opgenomen achteruitbouwstrook of een goedgekeurd onteigeningsplan]6;"},{"id":"e3","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-db62df27f549c3d1595f9a97","quote":"2� [7 handelingen aan gevels en daken, zonder de energieprestatie van het gebouw te verslechteren en zonder het fysieke bouwvolume te wijzigen.]7 [8 Als de handelingen gepaard gaan met stabiliteitswerken geldt de vrijstelling alleen als een architect wordt aangesteld voor het ontwerp en de controle van de handelingen]8;"},{"id":"e4","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-db62df27f549c3d1595f9a97","quote":"2/1� [7 het aanbrengen van isolatie, met inbegrip van de gebruikelijke afwerking ervan, aan de buitenzijde van gevels en daken tot een maximum van 26 centimeter, voor zover de rooilijn niet overschreden wordt]7;"},{"id":"e5","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-db62df27f549c3d1595f9a97","quote":"3� [7 zonnepanelen of zonneboilers die aan een van volgende voorwaarden voldoen:\na) ze zijn geplaatst op een plat dak, tot maximaal 1 meter boven de dakrand;\nb) ze zijn ge�ntegreerd in of op het hellende dakvlak;\nc) ze zijn bevestigd op een gevel, met een totale maximale oppervlakte van vier vierkante meter per gevel;\nd) ze zijn bevestigd aan een balkonafsluiting]7;"},{"id":"e6","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-db62df27f549c3d1595f9a97","quote":"4� [7 binnenverbouwingen.]7 [8 Als de handelingen gepaard gaan met stabiliteitswerken geldt de vrijstelling alleen als een architect wordt aangesteld voor het ontwerp en de controle van de handelingen]8;"},{"id":"e7","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-198352833445d4dccfdc8429","quote":"(7)<BVR 2026-02-06/03, art. 2, 023; Inwerkingtreding : 01-03-2026>\n(8)<BVR 2026-07-10/20, art. 14, 024; Inwerkingtreding : 05-09-2026>"},{"id":"e8","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-2c42d51a7592efffe0efb834","quote":"worden volledig uitgevoerd binnen een straal van 30 meter van [4 de betrokken hoofdzakelijk]4 vergunde of vergund geachte residenti�le woning of bedrijfswoning;]3\n2� er wordt geen vergunningsplichtige functiewijziging doorgevoerd;\n3� het aantal woongelegenheden blijft ongewijzigd;"},{"id":"e9","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-2c42d51a7592efffe0efb834","quote":"6� de handelingen, vermeld in artikel 2.1, 2�, 2/1�, 3�, c) en d), van dit besluit, worden niet uitgevoerd:\na) in gebieden die erkend zijn als werelderfgoed of die in de bufferzone van het werelderfgoed liggen"},{"id":"e10","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-2c42d51a7592efffe0efb834","quote":"b) aan gebouwen die opgenomen zijn in de vastgestelde inventaris van bouwkundig erfgoed, vermeld in artikel 4.1.1. van het Onroerenderfgoedbesluit van 16 mei 2014, maar die niet beschermd zijn]5."},{"id":"e11","sourceId":"flemish-permit-free-acts-architect-amendment-decree-2026-07-10","passageId":"p-6ec7e2272857d66f9ddc5c96","versionId":"1549450","versionStart":"2026-09-05","quote":"Aan artikel 2.1, 2° en 4°, van het besluit van de Vlaamse Regering van 16 juli 2010 tot bepaling van stedenbouwkundige handelingen waarvoor geen omgevingsvergunning nodig is, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 6 februari 2026, wordt telkens de zin “Als de handelingen gepaard gaan met stabiliteitswerken geldt de vrijstelling alleen als een architect wordt aangesteld voor het ontwerp en de controle van de handelingen;” toegevoegd."},{"id":"e12","sourceId":"flemish-permit-free-acts-architect-amendment-decree-2026-07-10","passageId":"p-71edb344e542537ab763445b","versionId":"1549372","versionStart":"2026-09-05","quote":"Artikel 1, 11, 12, 13 en 16, 2°, van dit besluit hebben uitwerking met ingang van 1 januari 2025."},{"id":"e13","sourceId":"flemish-permit-free-acts-amendment-decree-2026-02-06","passageId":"p-241d78e420519f38a6642a94","versionId":"1539327","versionStart":"2026-03-01","quote":"“2° handelingen aan gevels en daken, zonder de energieprestatie van het gebouw te verslechteren en zonder het fysieke bouwvolume te wijzigen;”;"},{"id":"e14","sourceId":"flemish-permit-free-acts-amendment-decree-2026-02-06","passageId":"p-241d78e420519f38a6642a94","versionId":"1539327","versionStart":"2026-03-01","quote":"“4° binnenverbouwingen;”;"}],"actor":{"text":"Owner of a mainly permitted or deemed-permitted dwelling and the contractor carrying out renovation, insulation or solar works there.","evidenceIds":["e1"]},"action":{"text":"May carry out the listed works without an environmental permit for urban-development acts, within the conditions.","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"conditions":[{"text":"Façade and roof works must not worsen the building's energy performance or change its physical volume.","evidenceIds":["e3"]},{"text":"If façade, roof or interior works involve stability works, an architect must be appointed for design and supervision for the exemption to apply.","evidenceIds":["e3","e6"]},{"text":"External insulation may not cross the building line (rooilijn).","evidenceIds":["e4"]},{"text":"Solar panels or solar water heaters: on a flat roof up to 1 m above the roof edge, integrated in or on a pitched roof, on a façade up to 4 m² per façade, or on a balcony railing.","evidenceIds":["e5"]},{"text":"The works are carried out entirely within 30 m of the mainly permitted or deemed-permitted dwelling, without a permit-bound change of function and without changing the number of dwelling units.","evidenceIds":["e8"]}],"exceptions":[{"text":"Underground constructions contrary to an approved building-line plan, its setback zone or an approved expropriation plan are not exempt.","evidenceIds":["e2"]},{"text":"Façade and roof works, external insulation and façade or balcony solar panels are not exempt in World Heritage areas or their buffer zones, or on buildings in the established inventory of architectural heritage that are not protected.","evidenceIds":["e9","e10"]}],"timing":[{"text":"The current wording of 2°, 2/1°, 3° and 4° dates from amendments in force on 1 March 2026: art. 2 of the decree of 6 February 2026 replaced points 2° and 4° by wording without an architect condition. The architect condition for stability works was added to points 2° and 4° by art. 14 of the decree of 10 July 2026, in the version dated from 5 September 2026; art. 19 of that decree gives earlier effect only to arts. 1, 11, 12, 13 and 16, 2°, not to art. 14. From 1 March to 4 September 2026 points 2° and 4° therefore carried no architect condition of their own (see lk-4018dec9-f071-4e15-bf37-1a3b89e1edb3); whether other rules required an architect for given works in that period was not checked.","evidenceIds":["e7","e11","e12","e13","e14"]}],"quantities":[{"text":"External insulation at most 26 cm; flat-roof solar at most 1 m above the roof edge; façade solar at most 4 m² per façade; radius of 30 m from the dwelling.","evidenceIds":["e4","e5","e8"]}],"limitations":["Archived Justel consolidation of the Flemish Government decree of 16 July 2010 on urban-development acts for which no environmental permit is needed (vrijstellingsbesluit, SHA-256 6a35a78a…); its header states text updates up to 26 November 2026. The passages carry no version dates and the extraction replaces the degree sign and accented letters with a replacement character. Whether the quoted text is the one in force on 9 December 2026 was not verified.","Footnotes (7) and (8) are in the passage after the article's list (p-198352833445d4dccfdc8429); the link between footnote numbers and items follows the bracket markers in the Justel text. The decree of 10 July 2026 states no entry-into-force date for art. 14; 5 September 2026 is the date this Justel footnote and Codex Vlaanderen give (Gazette of 26 August 2026), not a quoted rule.","Whether the building is 'mainly permitted' (hoofdzakelijk vergund) or deemed permitted is a separate legal question not researched. EPB obligations and the architect-exemption decree were not checked; the architect condition here concerns only this exemption.","The general limits of arts. 1.2 to 1.6 apply to every exemption in this decree (other legislation such as heritage and archaeology, conflicting permit conditions, plans and recent subdivision permits, acts needing an EIA, appropriate assessment or mobility study, watercourse strips); see the companion proposition on those articles.","For Flie: whether a job is permit-free depends on facts Flie cannot verify (zoning, whether the building is mainly permitted or deemed permitted, heritage status, distances, plans). Flie may at most record the company's own assessment for a site as unvalidated office data; it must not decide that no permit is needed.","Codex Vlaanderen's note on the decree of 10 July 2026 (the document's commentary field in flemish-permit-free-acts-architect-amendment-decree-2026-07-10, not an indexed passage) says that several actions for annulment of arts. 14 and 15 are pending before the administrative litigation section of the Council of State (roll numbers G/A 249.568/X-19.424 and G/A 249.573/X-19.423). Their outcome and its effect on the architect condition were not researched. The pending actions are recorded only as reported there; they are not evidence that the provisions were annulled.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-23: after a GPT-6.2 review (gpt62-lr7c-20261220-1723), verified against arts. 2.1 and 2.2, art. 2 of the decree of 6 February 2026 and arts. 14 and 19 of the decree of 10 July 2026: the timing now says that the absence of an architect condition from 1 March to 4 September 2026 concerns these exemptions only, and the annulment note says that pending actions are not proof of annulment. The art. 2.2, 6° exclusion is already limited to points 2°, 2/1° and 3°, c) and d). The split into one record per point (1°, 2°, 2/1°, 3°, 4°) that the review proposed is prepared but not made in this improvement (see the improvement result)."]}
```

## lk-dc8a2a02-aa06-4e78-a633-7ba36b355ddf

- inputSha256: `37ddd9eeb9e73b58274e86b741dbc168c8f926ee42a460585ba1c36572451bd0`
- dependencyDigests: `{}`
- passages: flemish-permit-free-acts-decree-2010-07-16/p-3709dc3476f70a80f8c7b245 (context), flemish-permit-free-acts-decree-2010-07-16/p-a849d529521069655837167a (cited), flemish-permit-free-acts-decree-2010-07-16/p-b230a92c460bcded3c909a33 (cited), flemish-permit-free-acts-decree-2010-07-16/p-8a1a9646209826ab67b87e4e (context)

```json
{"schemaVersion":"1.1.0","id":"lk-dc8a2a02-aa06-4e78-a633-7ba36b355ddf","kind":"exception","title":"Permit-free acts decree art. 6.1 (Justel text updated to 26 November 2026): no urban-development permit is needed to fell tall trees (trunk circumference of one metre at one metre above ground) that are not part of a forest, lie in a residential, agricultural or industrial area in the broad sense (not a residential-park area), within 15 m of the permitted dwelling or permitted farm or business buildings and not on public domain; nor for single trees or a few trees in a row felled because of acute danger to buildings or third parties of falling over, after prior written consent of the mayor; nor for felling tall trees where the felling is included as an activity in a management plan or vision approved under environmental and nature legislation, trees in agroforestry systems on agricultural land whose registration via the combined application and planting took place after 1 June 2012, and, for trees not part of a forest, felling by or at the request of the pipeline or network operator in the protected zones of pipelines and the safety strips of high-voltage lines, felling by or at the request of the railway manager where the planting conflicts with art. 20 of the Railway Police Act of 27 April 2018, and felling on public domain with replanting nearby in the next planting season","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-a849d529521069655837167a","quote":"1� het vellen van hoogstammige bomen, op voorwaarde dat aan al de volgende vereisten voldaan is :\na) ze maken geen deel uit van een bos;\nb) ze liggen in een woongebied in de ruime zin, in een agrarisch gebied in de ruime zin of in een industriegebied in de ruime zin, en niet in een woonparkgebied;\nc) ze liggen binnen een straal van maximaal 15 meter rondom de vergunde woning, de vergunde landbouwbedrijfswoning of landbouwbedrijfsgebouwen of de vergunde bedrijfswoning of bedrijfsgebouwen;\n[3 d) ze liggen niet op openbaar domein;]3"},{"id":"e2","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-a849d529521069655837167a","quote":"2� het vellen van alleenstaande hoogstammige bomen of van enkele bomen in lijnverband omwille van acuut gevaar [5 voor gebouwen of voor derden door het risico op omvallen van de boom of bomen]5 en na voorafgaande schriftelijke instemming van [1 de burgemeester]1;"},{"id":"e3","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-a849d529521069655837167a","quote":"5� het vellen van hoogstammige bomen die geen deel uitmaken van een bos, door of op verzoek van de leidingbeheerder:\na) in de beschermde of voorbehouden zone aan weerszijden van bestaande ondergrondse vervoersinstallaties voor gas of vloeistof;\nb) in de veiligheidsstrook van 25 meter aan weerszijden van bestaande bovengrondse hoogspanningslijnen;\nc) in de veiligheidsstrook van vijf meter aan weerszijden van bestaande ondergrondse hoogspanningslijnen;"},{"id":"e4","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-a849d529521069655837167a","quote":"7� het vellen van hoogstammige bomen die geen deel uitmaken van een bos, op openbaar domein, mits in de onmiddellijke omgeving in het eerstvolgende plantseizoen een heraanplanting gebeurt.]1"},{"id":"e5","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-a849d529521069655837167a","quote":"[4 In het eerste lid wordt verstaan onder hoogstammige boom: een boom die op een hoogte van ��n meter boven het maaiveld een stamomtrek van ��n meter heeft.]4"},{"id":"e6","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-a849d529521069655837167a","quote":"3° het vellen van hoogstammige bomen, gelegen op terreinen waarvoor een door de bevoegde overheid of bevoegde administratie(s) goedgekeurd beheersplan of beheersvisie bestaat op basis van de milieu- en natuurwetgeving, als het vellen van de hoogstammige bomen als activiteit in dat beheersplan of beheersvisie is opgenomen;"},{"id":"e7","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-a849d529521069655837167a","quote":"4° het vellen van hoogstammige bomen die deel uitmaken van systemen voor grondgebruik waarbij de teelt van bomen wordt gecombineerd met landbouw op dezelfde grond, toegepast op een perceel landbouwgrond als vermeld in artikel 2, 12°, van het decreet van 22 december 2006 houdende inrichting van een gemeenschappelijke identificatie van landbouwers, exploitaties en landbouwgrond in het kader van het meststoffenbeleid en van het landbouwbeleid en waarvan de aanmelding via de verzamelaanvraag en het aanplanten van de bomen is gedaan na 1 juni 2012;"},{"id":"e8","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-a849d529521069655837167a","quote":"6° [4 het vellen van hoogstammige bomen die geen deel uitmaken van een bos, door of op verzoek van de spoorwegbeheerder, als de beplanting in strijd is met artikel 20 van de wet van 27 april 2018 op de politie van de spoorwegen]4;"},{"id":"e9","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-b230a92c460bcded3c909a33","quote":"(4)<BVR 2024-06-07/26, art. 12, 021; Inwerkingtreding : 24-08-2024>\n(5)<BVR 2026-02-06/03, art. 12, 023; Inwerkingtreding : 01-03-2026>"}],"actor":{"text":"Owner of the land and the contractor or landscaper felling trees (for pipeline and high-voltage strips: the network operator or someone at its request).","evidenceIds":["e1","e3"]},"action":{"text":"May fell the listed tall trees without an environmental permit for urban-development acts.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"General case: not part of a forest; in a residential, agricultural or industrial area in the broad sense and not in a residential-park area; within 15 m of the permitted dwelling or farm or business buildings; not on public domain.","evidenceIds":["e1"]},{"text":"Acute danger: single trees or a few trees in a row at acute risk of falling on buildings or third parties, only after prior written consent of the mayor.","evidenceIds":["e2"]},{"text":"Management plans: the trees are on land with a management plan or management vision approved by the competent authority or administration under environmental and nature legislation, and the felling is included as an activity in that plan or vision.","evidenceIds":["e6"]},{"text":"Agroforestry: the trees are part of a land-use system combining tree growing with agriculture on the same land, on a parcel of agricultural land within art. 2, 12°, of the decree of 22 December 2006, and both the registration via the combined application (verzamelaanvraag) and the planting took place after 1 June 2012.","evidenceIds":["e7"]},{"text":"Pipelines and high-voltage lines: trees not part of a forest, felled by or at the request of the pipeline or network operator, in the protected or reserved zone on either side of existing underground gas or liquid transport installations, in the 25 m safety strip on either side of existing overhead high-voltage lines or in the 5 m safety strip on either side of existing underground high-voltage lines.","evidenceIds":["e3"]},{"text":"Railway: trees not part of a forest, felled by or at the request of the railway manager, where the planting conflicts with art. 20 of the Railway Police Act of 27 April 2018.","evidenceIds":["e8"]},{"text":"Public domain: trees not part of a forest, only with replanting in the immediate surroundings in the next planting season.","evidenceIds":["e4"]}],"timing":[{"text":"According to the Justel footnotes, the definition of tall tree and the wording of item 6° date from the amendment in force on 24 August 2024, and the acute-danger wording of item 2° ('voor gebouwen of voor derden door het risico op omvallen van de boom of bomen') from art. 12 of the decree of 6 February 2026, in force on 1 March 2026.","evidenceIds":["e9","e2","e5","e8"]}],"quantities":[{"text":"Tall tree: trunk circumference of one metre at one metre above ground level; 15 m radius; safety strips of 25 m and 5 m.","evidenceIds":["e1","e3","e5"]}],"limitations":["Archived Justel consolidation of the Flemish Government decree of 16 July 2010 on urban-development acts for which no environmental permit is needed (vrijstellingsbesluit, SHA-256 6a35a78a…); its header states text updates up to 26 November 2026. The passages carry no version dates and the extraction replaces the degree sign and accented letters with a replacement character. Whether the quoted text is the one in force on 9 December 2026 was not verified.","Forest, nature and species-protection rules (Forest Decree, Nature Decree, breeding-season restrictions), the definition of forest, the Railway Police Act and municipal tree regulations were not researched and may still apply. The seven items are separate cases with their own conditions; none of them is a general felling exemption.","The general limits of arts. 1.2 to 1.6 apply to every exemption in this decree (other legislation such as heritage and archaeology, conflicting permit conditions, plans and recent subdivision permits, acts needing an EIA, appropriate assessment or mobility study, watercourse strips); see the companion proposition on those articles.","For Flie: whether a job is permit-free depends on facts Flie cannot verify (zoning, whether the building is mainly permitted or deemed permitted, heritage status, distances, plans). Flie may at most record the company's own assessment for a site as unvalidated office data; it must not decide that no permit is needed.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-23: after a GPT-6.2 review (gpt62-lr7c-20261220-1723) and a blind Opus review (claude-w25-rev-b), verified against art. 6.1 and its footnotes (p-b230a92c460bcded3c909a33): items 3°, 4° and 6° are now stated with their conditions, the not-part-of-a-forest requirement is stated for items 5° to 7°, the dates of the 2024 and 2026 wording are added, and the stale note that footnotes (4) and (5) are not archived is replaced. The cases stay in one record with a condition per case; they share the actor and the article."]}
```

## lk-e13cab2c-e8ed-4448-8753-ad2bcf503c93

- inputSha256: `2bedb5ae6bebfaf33bb51ccf9882a7d77e06315bf4e7fa543f567d01e3f1292c`
- dependencyDigests: `{}`
- passages: flemish-permit-free-acts-decree-2010-07-16/p-d9a609972057f6d38647bd17 (context), flemish-permit-free-acts-decree-2010-07-16/p-768bbeec3c015f9fc1e3feaf (cited), flemish-permit-free-acts-decree-2010-07-16/p-d8980cd901f08830c10c119d (cited), flemish-permit-free-acts-decree-2010-07-16/p-5b36c2d9b6f1ccd35642071a (context)

```json
{"schemaVersion":"1.1.0","id":"lk-e13cab2c-e8ed-4448-8753-ad2bcf503c93","kind":"exception","title":"Permit-free acts decree art. 10 (Justel text updated to 26 November 2026): on public domain, or land that will belong to it after the works, no urban-development permit is needed for pavements whose total additional area of spatially related acts is 300 m² or less with a relief change of less than 50 cm, changing an existing pavement (not replacing a permeable by an impermeable one), raised crossings and speed bumps within the existing paved width, customary underground constructions and connections such as drinking-water, rainwater, waste-water, electricity, natural-gas, heating and cooling network lines and other utilities, customary appurtenances, covered cycle sheds with a total area of at most 100 m² and at most 5 m high with on-site infiltration of rainwater, urgent water-management works, electric charging infrastructure (not buildings), weirs and other measures slowing run-off in non-navigable watercourses and ditches on behalf of or with the approval or authorisation of the watercourse manager, solar panels and their accessories on the verge or slope of motorways or railways, less than 30 m from the edge of the road surfacing or the rail, by, on behalf of or with consent of the road manager, outside spatially vulnerable areas, and replacement of bridges, tunnels and comparable constructions by manifestly the same constructions for safety reasons or to increase load capacity","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-768bbeec3c015f9fc1e3feaf","quote":"is niet nodig voor de uitvoering van de volgende handelingen op openbaar domein of op een terrein dat na de handelingen tot het openbaar domein zal behoren :"},{"id":"e2","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-768bbeec3c015f9fc1e3feaf","quote":"1� de aanleg [4 ...]4 van verhardingen waarvan [5 de totale bijkomende oppervlakte van de voorgenomen ruimtelijk samen horende handelingen]5 [4 300]4 vierkante meter of minder bedraagt, met een reli�fwijziging van minder dan 50 cm;\n2� [5 het geheel of gedeeltelijk wijzigen van een bestaande verharding. De vrijstelling geldt niet als de bestaande verharding een waterdoorlatend karakter heeft en vervangen wordt door een niet-waterdoorlatende verharding]5 ;\n3� de aanleg van verhoogde kruispunten, verkeersdrempels en andere verkeersremmende ingrepen binnen de bestaande verhardingsbreedte;\n4� gebruikelijke ondergrondse constructies en aansluitingen [2 , zoals installaties voor het transport of de distributie van drinkwater, [5 hemelwater,]5 afvalwater, elektriciteit, [4 aardgas, warmte- en koudenetleidingen en andere nutsvoorzieningen]4]2;\n5� gebruikelijke aanhorigheden;"},{"id":"e3","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-768bbeec3c015f9fc1e3feaf","quote":"6� [6 de aanleg van overdekte fietsenstallingen met een totale maximale oppervlakte van 100 vierkante meter en een maximale hoogte van 5 meter, op voorwaarde dat het hemelwater dat erop valt, ter plaatse in de bodem infiltreert]6;"},{"id":"e4","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-768bbeec3c015f9fc1e3feaf","quote":"8� waterbeheersingswerkzaamheden die niet zonder acuut gevaar of schade kunnen worden uitgesteld, zoals het doorbreken van waterkeringen bij rechtstreeks overstromingsgevaar;"},{"id":"e5","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-768bbeec3c015f9fc1e3feaf","quote":"[5 13� de plaatsing van elektrische laadinfrastructuur, met uitzondering van gebouwen;\n14� de plaatsing van stuwen en andere maatregelen die de snelheid van het afstromende water remmen in onbevaarbare waterlopen en grachten in opdracht van of na goedkeuring of machtiging van de waterloopbeheerder]5"},{"id":"e6","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-768bbeec3c015f9fc1e3feaf","quote":"[6 15� de plaatsing van zonnepanelen en aanhorigheden ervan op openbaar domein door, in opdracht van of met toestemming van de wegbeheerder in de berm of op het talud van autosnelwegen of spoorwegen, op minder dan dertig meter van de grens van de wegverharding of de spoorrail. Deze vrijstelling geldt niet in ruimtelijk kwetsbaar gebied;\n16� de vervanging van bruggen, tunnels en vergelijkbare constructies door kennelijk dezelfde constructies om veiligheidsredenen of om de draagkracht te verhogen]6."},{"id":"e7","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-d8980cd901f08830c10c119d","quote":"(5)<BVR 2024-06-07/26, art. 17, 021; Inwerkingtreding : 01-01-2025>\n(6)<BVR 2026-02-06/03, art. 20, 023; Inwerkingtreding : 01-03-2026>"}],"actor":{"text":"Road, utility and civil-engineering contractors and the public managers on whose behalf they work on public domain.","evidenceIds":["e1"]},"action":{"text":"May carry out the listed works on public domain without an environmental permit for urban-development acts.","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"conditions":[{"text":"Pavements: total additional area of the spatially related acts 300 m² or less and relief change below 50 cm.","evidenceIds":["e2"]},{"text":"Covered cycle sheds: total area at most 100 m², height at most 5 m, and the rainwater falling on them infiltrates into the soil on site.","evidenceIds":["e3"]},{"text":"Weirs and other measures slowing run-off: only in non-navigable watercourses and ditches, on behalf of or with the approval or authorisation of the watercourse manager. Solar panels and their accessories: on public domain, on the verge or slope of motorways or railways, less than 30 m from the edge of the road surfacing or the rail, by, on behalf of or with consent of the road manager.","evidenceIds":["e5","e6"]},{"text":"Replacement of bridges, tunnels and comparable constructions: only by manifestly the same constructions and for safety reasons or to increase load capacity.","evidenceIds":["e6"]}],"exceptions":[{"text":"Changing an existing pavement is not exempt where a permeable pavement is replaced by an impermeable one.","evidenceIds":["e2"]},{"text":"Charging infrastructure excludes buildings; solar panels on verges are not exempt in spatially vulnerable areas.","evidenceIds":["e5","e6"]}],"timing":[{"text":"According to the Justel footnotes, the wording marked (5) (in items 1°, 2°, 4°, 7°, 13° and 14°) dates from the amendment in force on 1 January 2025, and the wording marked (6) (in items 6°, 7°, 10°, 15° and 16°) from art. 20 of the decree of 6 February 2026, in force on 1 March 2026. Earlier wording was not reconstructed.","evidenceIds":["e7","e2","e3","e5","e6"]}],"quantities":[{"text":"300 m² of total additional pavement and a relief change of less than 50 cm; cycle sheds at most 100 m² in total and 5 m high; solar panels less than 30 m (strictly) from the edge of the road surfacing or the rail.","evidenceIds":["e2","e3","e6"]}],"limitations":["Archived Justel consolidation of the Flemish Government decree of 16 July 2010 on urban-development acts for which no environmental permit is needed (vrijstellingsbesluit, SHA-256 6a35a78a…); its header states text updates up to 26 November 2026. The passages carry no version dates and the extraction replaces the degree sign and accented letters with a replacement character. Whether the quoted text is the one in force on 9 December 2026 was not verified.","Items 7°, 9° to 12° (water bodies and banks, beach and dune works, terraces, fauna provisions, waste containers) were read but are not part of this record. The footnotes of art. 10 are in the following passage (p-d8980cd901f08830c10c119d).","Works on public domain also need the road manager's permission and coordination (for example GIPOD and municipal road-works rules), which this exemption does not replace; not researched here.","The general limits of arts. 1.2 to 1.6 apply to every exemption in this decree (other legislation such as heritage and archaeology, conflicting permit conditions, plans and recent subdivision permits, acts needing an EIA, appropriate assessment or mobility study, watercourse strips); see the companion proposition on those articles.","For Flie: whether a job is permit-free depends on facts Flie cannot verify (zoning, whether the building is mainly permitted or deemed permitted, heritage status, distances, plans). Flie may at most record the company's own assessment for a site as unvalidated office data; it must not decide that no permit is needed.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-23: after a GPT-6.2 review (gpt62-lr7c-20261220-1723), verified against art. 10 and its footnotes: the solar-panel distance is now strictly less than 30 m from the edge of the road surfacing or the rail and covers accessories on verges or slopes, the cycle-shed area is a total, the weir exemption is limited to non-navigable watercourses and ditches, and the replacement item requires manifestly the same constructions; the amendment dates are added. The public-domain items stay in one record; they share the actor, the place (public domain) and the article, and their conditions are stated per item."]}
```

## lk-e489ebb4-2828-40d3-a12a-55dbeb88015f

- inputSha256: `75b7d71962aaf5cc04c3b6d1b005d68ec8be1732555a5bacdfb25f27feed9043`
- dependencyDigests: `{}`
- passages: flemish-permit-free-acts-decree-2010-07-16/p-413f6dff82de3eb96e2d2524 (context), flemish-permit-free-acts-decree-2010-07-16/p-db62df27f549c3d1595f9a97 (cited), flemish-permit-free-acts-decree-2010-07-16/p-198352833445d4dccfdc8429 (cited), flemish-permit-free-acts-decree-2010-07-16/p-2c42d51a7592efffe0efb834 (cited), flemish-permit-free-acts-decree-2010-07-16/p-38265b790236627d547b1344 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e489ebb4-2828-40d3-a12a-55dbeb88015f","kind":"exception","title":"Permit-free acts decree art. 2.1, 8°/1, with art. 2.2 (Justel text updated to 26 November 2026): at mainly permitted or deemed-permitted dwellings no environmental permit for urban-development acts is needed to place above-ground parts of heat pumps and air conditioners in the garden, on a façade or on a flat roof, placed at least two metres from the plot boundary or against an existing party wall, provided no permit-bound change of function is made and the number of dwelling units stays unchanged; whether the 30 m radius of art. 2.2, 1°, and the bar in spatially vulnerable areas of art. 2.2, 5°, reach item 8°/1 is not settled by the text","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-db62df27f549c3d1595f9a97","quote":"[6 8° /1 de plaatsing van bovengrondse onderdelen van warmtepompen en airco's [7 in de tuin, op een gevel of op een plat dak]7, ingeplant tot op twee meter van de perceelsgrens of tot tegen een bestaande scheidingsmuur;]6"},{"id":"e2","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-db62df27f549c3d1595f9a97","quote":"is niet nodig voor de volgende handelingen [6 in, aan en bij hoofdzakelijk vergunde of vergund geachte woningen]6 :"},{"id":"e3","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-db62df27f549c3d1595f9a97","quote":"[7 Deze vrijstelling geldt niet voor de plaatsing van bovengrondse onderdelen van warmtepompen en airco's]7;"},{"id":"e4","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-2c42d51a7592efffe0efb834","quote":"[4 8° tot en met 9°]4, [5 11° tot en met 14°]5 en 16°, worden volledig uitgevoerd binnen een straal van 30 meter van [4 de betrokken hoofdzakelijk]4 vergunde of vergund geachte residentiële woning of bedrijfswoning;]3"},{"id":"e5","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-2c42d51a7592efffe0efb834","quote":"2° er wordt geen vergunningsplichtige functiewijziging doorgevoerd;\n3° het aantal woongelegenheden blijft ongewijzigd;"},{"id":"e6","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-2c42d51a7592efffe0efb834","quote":"5° de handelingen, vermeld in art. 2.1, 8°, 11°, 12° en 13° zijn niet gesitueerd in ruimtelijk kwetsbaar gebied [1 , met uitzondering van parkgebied]1;"},{"id":"e7","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-198352833445d4dccfdc8429","quote":"(6)<BVR 2024-06-07/26, art. 3, 021; Inwerkingtreding : 24-08-2024>\n(7)<BVR 2026-02-06/03, art. 2, 023; Inwerkingtreding : 01-03-2026>"}],"actor":{"text":"Owner of a mainly permitted or deemed-permitted dwelling and the installer placing the heat-pump or air-conditioning unit there.","evidenceIds":["e2"]},"action":{"text":"May place above-ground parts of heat pumps and air conditioners without an environmental permit for urban-development acts, within the conditions.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The parts are placed in the garden, on a façade or on a flat roof, at least two metres from the plot boundary or against an existing party wall.","evidenceIds":["e1"]},{"text":"No permit-bound change of function is made and the number of dwelling units stays unchanged (art. 2.2, 2° and 3°).","evidenceIds":["e5"]},{"text":"Art. 2.2, 1°, requires the acts of items '8° tot en met 9°' to be carried out wholly within 30 m of the mainly permitted or deemed-permitted residential dwelling or company dwelling; whether that range includes the inserted item 8°/1 is a reading of the numbering, not settled by the text.","evidenceIds":["e4"]}],"exceptions":[{"text":"Art. 2.2, 5°, bars items 8°, 11°, 12° and 13° in spatially vulnerable areas other than park areas; it names 8° but not 8°/1, so whether that bar reaches heat-pump and air-conditioning parts is not settled by the text.","evidenceIds":["e6"]},{"text":"Item 8° (non-covered constructions in side and rear garden, up to 80 m²) states that its exemption does not apply to placing above-ground parts of heat pumps and air conditioners; such parts are exempt only under item 8°/1.","evidenceIds":["e3"]}],"timing":[{"text":"Item 8°/1 was inserted with effect from 24 August 2024 and the words 'in de tuin, op een gevel of op een plat dak' were added with effect from 1 March 2026, according to the Justel amendment notes.","evidenceIds":["e1","e7"]}],"quantities":[{"text":"At least two metres from the plot boundary (unless against an existing party wall).","evidenceIds":["e1"]}],"limitations":["Archived Justel consolidation of the Flemish Government decree of 16 July 2010 on urban-development acts for which no environmental permit is needed (vrijstellingsbesluit, SHA-256 6a35a78a…); its header states text updates up to 26 November 2026. The passages carry no version dates. Whether the quoted text is the one in force on 23 December 2026 was not verified.","Noise rules for heat pumps (VLAREM, municipal rules) and refrigerant rules (F-gases) were not researched.","The general limits of arts. 1.2 to 1.6 apply to every exemption in this decree (other legislation such as heritage and archaeology, conflicting permit conditions, plans and recent subdivision permits, acts needing an EIA, appropriate assessment or mobility study, watercourse strips); see the companion proposition on those articles.","For Flie: whether a job is permit-free depends on facts Flie cannot verify (zoning, whether the building is mainly permitted or deemed permitted, heritage status, distances, plans). Flie may at most record the company's own assessment for a site as unvalidated office data; it must not decide that no permit is needed.","LR5 improvement 2026-12-23: split from the compound record lk-35b1e930-5f1d-48d5-9bd7-472391689055, which a GPT-6.2 initial review (gpt62-lr7c-20261220-1724-6f9c) and a blind Opus initial review (claude-w25-rev-b) found joined three independently amendable exemptions of art. 2.1 with different conditions; this record states item 8°/1 (above-ground parts of heat pumps and air conditioners). Quotations re-checked against the archived Justel text. The original keeps its text and history.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-35b1e930-5f1d-48d5-9bd7-472391689055","evidenceIds":["e1"],"note":"Atomic successor: art. 2.1, 8°/1 (above-ground parts of heat pumps and air conditioners)."}]}
```

## lk-ee178905-8769-4ce3-8812-a3e4156cf2e5

- inputSha256: `8ef035ea585d8bf87ad9790ad2e1330ae55fd2957308df3c51746879e5851fee`
- dependencyDigests: `{}`
- passages: flemish-permit-free-acts-decree-2010-07-16/p-b591c00fb6064d6904de20ae (context), flemish-permit-free-acts-decree-2010-07-16/p-ed5e1ae7866cf652e1b9ccb1 (cited), flemish-permit-free-acts-decree-2010-07-16/p-d99b55289ffa103f47c16146 (context), flemish-permit-free-acts-decree-2010-07-16-codex/p-97c99f2d51ddf382ce7f4ba4 (context), flemish-permit-free-acts-decree-2010-07-16-codex/p-18dc736d0ae7d5a619e93129 (cited), flemish-permit-free-acts-decree-2010-07-16-codex/p-b541768d2287376dc4b720b1 (context), flemish-permit-free-acts-amendment-decree-2026-02-06/p-0f2de4a9febfdadfb096ade4 (context), flemish-permit-free-acts-amendment-decree-2026-02-06/p-f3dd292e2fedd6f569638292 (cited), flemish-permit-free-acts-amendment-decree-2026-02-06/p-c76b5aa119c5162bef01dd2b (context)

```json
{"schemaVersion":"1.1.0","id":"lk-ee178905-8769-4ce3-8812-a3e4156cf2e5","kind":"exception","title":"Permit-free acts decree art. 7.1 (Justel text updated to 26 November 2026): no urban-development permit is needed for temporary acts needed to carry out permitted, acknowledged-notified, permit-free or non-permit-bound acts if they take place on public domain, on the property or within the works and site strip delineated in the permit or acknowledgement, and they must be undone within thirty days after the end of the works; nor for temporarily placing movable constructions during permitted, notified, exempt or non-permit-bound renovation or rebuilding of buildings to house functions that cannot continue in the building, for at most two years (permitted or notified works) or one year (exempt or non-permit-bound works), at most 3.5 m high, at least 2 m from side and rear boundaries on private land, and removed within thirty days after the renovated building is taken into use","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-ed5e1ae7866cf652e1b9ccb1","quote":"Art. 7.1.[1 Een omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor tijdelijke handelingen die nodig zijn om vergunde handelingen, meldingsplichtige handelingen waarvan akte is genomen of van vergunning vrijgestelde handelingen uit te voeren als die tijdelijke handelingen plaatsvinden op openbaar domein, op het goed of binnen de [2 werk- en werfstrook]2 die afgebakend is in de omgevingsvergunning voor stedenbouwkundige handelingen of in de meldingsakte. [2 De tijdelijke handelingen worden ongedaan gemaakt binnen de dertig dagen na het einde der werken]2 ."},{"id":"e2","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-ed5e1ae7866cf652e1b9ccb1","quote":"Een omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor de tijdelijke plaatsing van verplaatsbare constructies tijdens de uitvoering van vergunde verbouwingen of herbouwingen van gebouwen"},{"id":"e3","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-ed5e1ae7866cf652e1b9ccb1","quote":"1� de constructies worden gebruikt om functies in onder te brengen die door de uitvoering van de handelingen niet meer kunnen plaatsvinden in de te verbouwen of herbouwen gebouwen;\n2� de constructies worden niet langer dan twee jaar geplaatst in geval van vergunde of meldingsplichtige verbouwingen of herbouwingen en niet langer dan een jaar in geval van verbouwingen die vrijgesteld zijn van vergunning [3 of niet vergunningsplichtig zijn]3;\n3� de maximale hoogte is beperkt tot 3,5 meter;\n4� bij plaatsing op een goed dat niet tot het openbaar domein behoort, wordt de constructie op minimaal twee meter afstand van de zijdelingse en van de achterste perceelsgrens geplaatst;\n5� de constructies worden verwijderd binnen dertig dagen nadat de verbouwde of herbouwde gebouwen in gebruik zijn genomen.]1"},{"id":"e4","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-ed5e1ae7866cf652e1b9ccb1","quote":"(2)<BVR 2024-06-07/26, art. 14, 021; Inwerkingtreding : 24-08-2024>\n(3)<BVR 2026-02-06/03, art. 15, 023; Inwerkingtreding : 01-03-2026>"},{"id":"e5","sourceId":"flemish-permit-free-acts-decree-2010-07-16-codex","passageId":"p-18dc736d0ae7d5a619e93129","versionId":"1539380","versionStart":"2026-03-01","quote":"Een omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor tijdelijke handelingen die nodig zijn om vergunde handelingen, meldingsplichtige handelingen waarvan akte is genomen of van vergunning vrijgestelde of niet vergunningsplichtige handelingen uit te voeren"},{"id":"e6","sourceId":"flemish-permit-free-acts-amendment-decree-2026-02-06","passageId":"p-f3dd292e2fedd6f569638292","versionId":"1539341","versionStart":"2026-03-01","quote":"1° in het eerste lid worden tussen de woorden “van vergunning vrijgestelde” en het woord “handelingen” de woorden “of niet vergunningsplichtige“ ingevoegd;"}],"actor":{"text":"Contractor and building owner carrying out permitted, acknowledged-notified or permit-free works.","evidenceIds":["e1"]},"action":{"text":"May carry out temporary site acts (site set-up) and place temporary movable constructions for displaced functions without a separate urban-development permit, within the conditions.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Temporary acts must be needed to carry out the permitted, acknowledged-notified, permit-free or non-permit-bound acts and take place on public domain, on the property or within the works and site strip delineated in the permit or acknowledgement. The words \"or non-permit-bound\" in the first paragraph were inserted from 1 March 2026 by art. 15, 1° of the decree of 6 February 2026 and stand in the Codex Vlaanderen text; the Justel consolidation omits them.","evidenceIds":["e1","e5","e6"]},{"text":"Movable constructions house functions that cannot continue in the building during the works; at most 3.5 m high; on private land at least 2 m from side and rear boundaries.","evidenceIds":["e3"]}],"timing":[{"text":"Temporary acts are undone within thirty days after the end of the works.","evidenceIds":["e1"]},{"text":"Movable constructions: at most two years for permitted or notified renovation or rebuilding, at most one year for exempt or non-permit-bound renovation, removed within thirty days after the building is taken into use.","evidenceIds":["e3"]},{"text":"The works-and-site-strip wording and the 30-day rule date from an amendment in force on 24 August 2024; the references to non-permit-bound acts (first paragraph) and renovations (second paragraph) from 1 March 2026.","evidenceIds":["e4","e6"]}],"limitations":["Archived Justel consolidation of the Flemish Government decree of 16 July 2010 on urban-development acts for which no environmental permit is needed (vrijstellingsbesluit, SHA-256 6a35a78a…); its header states text updates up to 26 November 2026. The passages carry no version dates and the extraction replaces the degree sign and accented letters with a replacement character. Whether the quoted text is the one in force on 9 December 2026 was not verified.","Checked on 10 December 2026 against the Codex Vlaanderen consolidation (flemish-permit-free-acts-decree-2010-07-16-codex, art. 7.1 in its version from 1 March 2026, p-18dc736d0ae7d5a619e93129) and art. 15 of the amending decree of 6 February 2026 (p-f3dd292e2fedd6f569638292): the Justel consolidation applied art. 15, 2° and 3° but not 1°; the text of the instrument is followed.","Art. 7.1 (p-ed5e1ae7866cf652e1b9ccb1) is outside this batch's assigned passages and is cited as context because it governs construction-site set-up next to art. 7.2. Use of public domain (road occupation, GIPOD, municipal permits for containers and scaffolding) is governed by other rules not researched here.","The general limits of arts. 1.2 to 1.6 apply to every exemption in this decree (other legislation such as heritage and archaeology, conflicting permit conditions, plans and recent subdivision permits, acts needing an EIA, appropriate assessment or mobility study, watercourse strips); see the companion proposition on those articles.","For Flie: a site may record the end-of-works date and a company-set reminder to clear temporary site facilities within thirty days; this is the company's own planning aid, not a compliance statement.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-f2644987-b68c-4ce4-8c21-9baede56723d

- inputSha256: `111d22637e4c3d10a226547c213284e1cd3061820c949efeaf1cabc9f8651a10`
- dependencyDigests: `{}`
- passages: flemish-permit-free-acts-decree-2010-07-16/p-02e7896b6eaeed592ba5f2ea (context), flemish-permit-free-acts-decree-2010-07-16/p-6fa19445bfbc2db0c1c94161 (cited), flemish-permit-free-acts-decree-2010-07-16/p-e419a703d7502fac7bf3f467 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-f2644987-b68c-4ce4-8c21-9baede56723d","kind":"exception","title":"Permit-free acts decree art. 12.4 (Justel text updated to 26 November 2026): no urban-development permit is needed for placing communication cables, pipes and related appurtenances such as junction boxes on the outside of existing buildings in the colour of the façade or a neutral, unobtrusive colour if the installation does not rise above the building or construction, for underground technical installations and underground pipes and communication cables to telecommunication transmitting and receiving installations, and for the roll-out of fibre-optic networks, except the erection of buildings","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-6fa19445bfbc2db0c1c94161","quote":"omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor de plaatsing van communicatiekabels, leidingen en bijbehorende aanhorigheden zoals aansluitdozen aan de buitenkant van bestaande gebouwen, in de kleur van de gevel of in een neutrale, onopvallende kleur, als de installatie niet boven het gebouw of de constructie uitsteekt.]1"},{"id":"e2","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-6fa19445bfbc2db0c1c94161","quote":"[2 Een omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor de plaatsing van ondergrondse technische installaties en van ondergrondse leidingen en communicatiekabels naar zend- en ontvangstinstallaties voor telecommunicatie.]2"},{"id":"e3","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-6fa19445bfbc2db0c1c94161","quote":"[3 Een omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor de uitbouw van glasvezelnetwerken, met uitzondering van de oprichting van gebouwen.]3"},{"id":"e4","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-6fa19445bfbc2db0c1c94161","quote":"(3)<BVR 2026-02-06/03, art. 23, 023; Inwerkingtreding : 01-03-2026>"}],"actor":{"text":"Telecom and fibre contractors and network operators.","evidenceIds":["e1","e3"]},"action":{"text":"May place the listed cables, pipes and underground installations and roll out fibre networks without an environmental permit for urban-development acts.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Cables and junction boxes on the outside of existing buildings: in the façade colour or a neutral, unobtrusive colour, not rising above the building or construction.","evidenceIds":["e1"]}],"exceptions":[{"text":"The fibre-network exemption does not cover erecting buildings.","evidenceIds":["e3"]}],"timing":[{"text":"The fibre-network exemption dates from an amendment in force on 1 March 2026.","evidenceIds":["e4"]}],"limitations":["Archived Justel consolidation of the Flemish Government decree of 16 July 2010 on urban-development acts for which no environmental permit is needed (vrijstellingsbesluit, SHA-256 6a35a78a…); its header states text updates up to 26 November 2026. The passages carry no version dates and the extraction replaces the degree sign and accented letters with a replacement character. Whether the quoted text is the one in force on 9 December 2026 was not verified.","Telecom transmitting installations themselves are covered by art. 12.1 (companion proposition). Road-manager permission, GIPOD coordination and the KLIP cable-and-pipe information duty for excavation are separate rules not researched here.","The general limits of arts. 1.2 to 1.6 apply to every exemption in this decree (other legislation such as heritage and archaeology, conflicting permit conditions, plans and recent subdivision permits, acts needing an EIA, appropriate assessment or mobility study, watercourse strips); see the companion proposition on those articles.","For Flie: whether a job is permit-free depends on facts Flie cannot verify (zoning, whether the building is mainly permitted or deemed permitted, heritage status, distances, plans). Flie may at most record the company's own assessment for a site as unvalidated office data; it must not decide that no permit is needed.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-fb7f3634-2929-4dc1-a733-20ca35877d34

- inputSha256: `664917cf3446c4a8456c03a499d14122a10d80174979d99dcedec0819a3e66dc`
- dependencyDigests: `{}`
- passages: flemish-permit-free-acts-decree-2010-07-16/p-2c42d51a7592efffe0efb834 (context), flemish-permit-free-acts-decree-2010-07-16/p-38265b790236627d547b1344 (cited), flemish-permit-free-acts-decree-2010-07-16/p-965aafa027f24637f6687283 (cited), flemish-permit-free-acts-decree-2010-07-16/p-c05ab76186f3e24bedc530ce (cited), flemish-permit-free-acts-decree-2010-07-16/p-236bb62c07b42eac8ea5d508 (context), flemish-permit-free-acts-amendment-decree-2026-02-06/p-c31a0b43a5a54e9b870430c0 (context), flemish-permit-free-acts-amendment-decree-2026-02-06/p-5bdd3ceba6c2aa7471c5fa5c (cited), flemish-permit-free-acts-amendment-decree-2026-02-06/p-96fa612104af220317177dd4 (context), flemish-permit-free-acts-decree-2010-07-16-codex/p-e07906a3f54ffa68effa23da (context), flemish-permit-free-acts-decree-2010-07-16-codex/p-8d5a02cd361ce32266e5d129 (cited), flemish-permit-free-acts-decree-2010-07-16-codex/p-548eb1b5e1b68b3381633efa (context), flemish-permit-free-acts-decree-2010-07-16-codex/p-282d3c3c88d03d495aee7d84 (context), flemish-permit-free-acts-decree-2010-07-16-codex/p-87f1f7e6dcb8792edc331cd0 (cited), flemish-permit-free-acts-decree-2010-07-16-codex/p-9d3de627036248ed2e9a810b (context), flemish-permit-free-acts-architect-amendment-decree-2026-07-10/p-6ec7e2272857d66f9ddc5c96 (context), flemish-permit-free-acts-architect-amendment-decree-2026-07-10/p-d54638ea71939790ebb0e894 (cited), flemish-permit-free-acts-architect-amendment-decree-2026-07-10/p-f1ceaf5104b91dd7644a623a (context), flemish-permit-free-acts-architect-amendment-decree-2026-07-10/p-71edb344e542537ab763445b (cited), flemish-permit-free-acts-architect-amendment-decree-2026-07-10/p-da2dda6a8509d14dfed9e7f7 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-fb7f3634-2929-4dc1-a733-20ca35877d34","kind":"exception","title":"Permit-free acts decree arts. 3.1 and 3.2 (Justel text updated to 26 November 2026): at mainly permitted or deemed-permitted buildings that are not dwellings, largely the same works are permit-free as at dwellings (customary underground constructions, façade and roof works without worse energy performance or volume change, external insulation up to 26 cm, solar panels within the same limits, interior renovations, with an architect required where stability works are involved, outdoor heat-pump and air-conditioning units at least two metres from the boundary, technical constructions up to three metres above the ridge), plus open fences and gates up to three metres in port areas, temporary storage of waste where it is produced for organised regular collection, and charging points; the listed works must be within 30 m of the building, without a permit-bound change of function, and façade, insulation and façade or balcony solar works are excluded in World Heritage areas and on inventoried unprotected buildings; the road-ditch culvert that the Justel consolidation still shows as item 8°/1 was removed from art. 3.1 on 1 March 2026 and is exempted by art. 12/1.3 instead","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-38265b790236627d547b1344","quote":"is niet nodig voor de volgende handelingen [5 in, aan en bij hoofdzakelijk vergunde of vergund geachte gebouwen, die geen woningen zijn]5 :"},{"id":"e2","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-38265b790236627d547b1344","quote":"2/1� [6 het aanbrengen van isolatie, met inbegrip van de gebruikelijke afwerking ervan, aan de buitenzijde van gevels en daken tot een maximum van 26 centimeter, voor zover de rooilijn niet overschreden wordt]6;"},{"id":"e3","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-38265b790236627d547b1344","quote":"4� [6 binnenverbouwingen.]6 [7 Als de handelingen gepaard gaan met stabiliteitswerken geldt de vrijstelling alleen als een architect wordt aangesteld voor het ontwerp en de controle van de handelingen]7;"},{"id":"e4","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-38265b790236627d547b1344","quote":"[1 7� /1. open afsluitingen en toegangspoorten tot een hoogte van drie meter in een afgebakend zeehavengebied;]1\n[5 7� /2 de plaatsing van bovengrondse onderdelen van warmtepompen en airco's [6 in de tuin, op een gevel of op een plat dak]6, ingeplant tot op twee meter van de perceelsgrens of tot tegen een bestaande scheidingsmuur;]5"},{"id":"e5","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-38265b790236627d547b1344","quote":"[5 8� /1 het aanbrengen van maximaal ��n overwelving of inbuizing van een baangracht per goed. De lengte van de overwelving of inbuizing bedraagt maximaal vijf meter. De overwelving of inbuizing heeft een minimale binnendiameter van 400 millimeter;]5"},{"id":"e6","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-38265b790236627d547b1344","quote":"[1 10� [5 gebruikelijke technische constructies aan of op een gebouw, op voorwaarde dat ze niet meer dan drie meter boven de nok van het gebouw uitsteken]5."},{"id":"e7","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-965aafa027f24637f6687283","quote":"12� de voorlopige opslag van afvalstoffen op hun plaats van productie, indien dit gebeurt in functie van een georganiseerde regelmatige afvoer van de afvalstoffen;"},{"id":"e8","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-965aafa027f24637f6687283","quote":"14� de plaatsing van elektrische laadpalen.]1"},{"id":"e9","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-c05ab76186f3e24bedc530ce","quote":"1� [2 de handelingen, vermeld in [4 artikel 3.1, 1� tot en met 5�]4 en [3 7� /2 tot en met 13�]3, worden volledig uitgevoerd binnen een straal van 30 meter van [3 het betrokken hoofdzakelijk]3 vergund of vergund geacht gebouw;]2\n2� er wordt geen vergunningsplichtige functiewijziging uitgevoerd."},{"id":"e10","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-c05ab76186f3e24bedc530ce","quote":"[4 4� de handelingen, vermeld in artikel 3.1, 2�, 2/1�, 3�, c) en d), van dit besluit, worden niet uitgevoerd:\na) in gebieden die erkend zijn als werelderfgoed of die in de bufferzone van het werelderfgoed liggen"},{"id":"e11","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-c05ab76186f3e24bedc530ce","quote":"b) voor gebouwen die opgenomen zijn in de vastgestelde inventaris van bouwkundig erfgoed, vermeld in artikel 4.1.1. van het Onroerenderfgoedbesluit van 16 mei 2014, maar niet beschermd zijn]4."},{"id":"e12","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-38265b790236627d547b1344","quote":"1� [5 gebruikelijke ondergrondse constructies, tenzij die strijdig zijn met een goedgekeurd rooilijnplan, een in een goedgekeurd rooilijnplan opgenomen achteruitbouwstrook of een goedgekeurd onteigeningsplan]5;"},{"id":"e13","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-38265b790236627d547b1344","quote":"2� [6 handelingen aan gevels en daken, zonder de energieprestatie van het gebouw te verslechteren en zonder het fysiek bouwvolume te wijzigen.]6"},{"id":"e14","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-38265b790236627d547b1344","quote":"3� [6 zonnepanelen of zonneboilers die aan een van de volgende voorwaarden voldoen:\na) ze zijn geplaatst op een plat dak, tot maximaal 1 meter boven de dakrand;\nb) ze zijn ge�ntegreerd in of op het hellende dakvlak;\nc) ze zijn bevestigd op een gevel, met een totale maximale oppervlakte van vier vierkante meter per gevel;\nd) ze zijn bevestigd aan een balkonafsluiting]6;"},{"id":"e15","sourceId":"flemish-permit-free-acts-amendment-decree-2026-02-06","passageId":"p-5bdd3ceba6c2aa7471c5fa5c","versionId":"1539329","versionStart":"2026-03-01","quote":"7° punt 8°/1 wordt opgeheven;"},{"id":"e16","sourceId":"flemish-permit-free-acts-decree-2010-07-16-codex","passageId":"p-8d5a02cd361ce32266e5d129","versionId":"1549452","versionStart":"2026-09-05","quote":"8°/1 ..."},{"id":"e17","sourceId":"flemish-permit-free-acts-decree-2010-07-16-codex","passageId":"p-87f1f7e6dcb8792edc331cd0","versionId":"1539397","versionStart":"2026-03-01","quote":"Een omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor het aanbrengen van maximaal één overwelving of inbuizing van een baangracht per goed. De lengte van de overwelving of inbuizing bedraagt maximaal vijf meter. De overwelving of inbuizing heeft een minimale binnendiameter van 400 millimeter. De lengtebeperking geldt niet als de overwelving gebeurt ten behoeve van de aanleg van vrijliggende fietspaden."},{"id":"e18","sourceId":"flemish-permit-free-acts-decree-2010-07-16-codex","passageId":"p-8d5a02cd361ce32266e5d129","versionId":"1549452","versionStart":"2026-09-05","quote":"2° handelingen aan gevels en daken, zonder de energieprestatie van het gebouw te verslechteren en zonder het fysiek bouwvolume te wijzigen. Als de handelingen gepaard gaan met stabiliteitswerken geldt de vrijstelling alleen als een architect wordt aangesteld voor het ontwerp en de controle van de handelingen;"},{"id":"e19","sourceId":"flemish-permit-free-acts-architect-amendment-decree-2026-07-10","passageId":"p-d54638ea71939790ebb0e894","versionId":"1549451","versionStart":"2026-09-05","quote":"Aan artikel 3.1, 2° en 4°, van hetzelfde besluit, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 6 februari 2026, wordt telkens de zin “Als de handelingen gepaard gaan met stabiliteitswerken geldt de vrijstelling alleen als een architect wordt aangesteld voor het ontwerp en de controle van de handelingen” toegevoegd."},{"id":"e20","sourceId":"flemish-permit-free-acts-architect-amendment-decree-2026-07-10","passageId":"p-71edb344e542537ab763445b","versionId":"1549372","versionStart":"2026-09-05","quote":"Artikel 1, 11, 12, 13 en 16, 2°, van dit besluit hebben uitwerking met ingang van 1 januari 2025."},{"id":"e21","sourceId":"flemish-permit-free-acts-amendment-decree-2026-02-06","passageId":"p-5bdd3ceba6c2aa7471c5fa5c","versionId":"1539329","versionStart":"2026-03-01","quote":"“2° handelingen aan gevels en daken, zonder de energieprestatie van het gebouw te verslechteren en zonder het fysiek bouwvolume te wijzigen;”;"},{"id":"e22","sourceId":"flemish-permit-free-acts-amendment-decree-2026-02-06","passageId":"p-5bdd3ceba6c2aa7471c5fa5c","versionId":"1539329","versionStart":"2026-03-01","quote":"“4° binnenverbouwingen;”;"}],"actor":{"text":"Owner or user of a mainly permitted or deemed-permitted non-residential building (office, shop, workshop, warehouse) and the contractor working there.","evidenceIds":["e1"]},"action":{"text":"May carry out the listed works without an environmental permit for urban-development acts, within the conditions.","evidenceIds":["e1","e2","e3","e4","e6","e7","e8","e12","e13","e14"]},"conditions":[{"text":"Interior renovations (item 4°) and façade and roof works (item 2°) with stability works are exempt only if an architect is appointed for design and supervision.","evidenceIds":["e3","e18"]},{"text":"Outdoor heat-pump and air-conditioning units at least two metres from the plot boundary or against an existing party wall.","evidenceIds":["e4"]},{"text":"Temporary storage of waste only at its place of production and for an organised regular collection.","evidenceIds":["e7"]},{"text":"Items 1° to 5° and 7°/2 to 13° are carried out entirely within 30 m of the mainly permitted or deemed-permitted building, without a permit-bound change of function.","evidenceIds":["e9"]}],"exceptions":[{"text":"Façade and roof works, insulation and façade or balcony solar panels are not exempt in World Heritage areas or buffer zones, or for inventoried but unprotected buildings.","evidenceIds":["e10","e11"]},{"text":"Item 8°/1 (at most one culvert or piping of a road ditch per property, at most 5 m long, at least 400 mm inside diameter), still shown in the Justel consolidation, was repealed by art. 4, 7° of the decree of 6 February 2026 from 1 March 2026; the Codex Vlaanderen text of art. 3.1 shows it without text. The same culvert is now exempted for any property by art. 12/1.3, with the same limits, without the 30 m radius of art. 3.2, and the length limit does not apply to culverts for separate cycle paths.","evidenceIds":["e5","e15","e16","e17"]}],"timing":[{"text":"Points 2° and 4° were replaced from 1 March 2026 by art. 4 of the decree of 6 February 2026 with wording without an architect condition; art. 15 of the decree of 10 July 2026 added the architect condition for stability works to both points, in the version dated from 5 September 2026, and art. 19 of that decree gives earlier effect only to other articles. From 1 March to 4 September 2026 points 2° and 4° carried no architect condition (see lk-4018dec9-f071-4e15-bf37-1a3b89e1edb3).","evidenceIds":["e19","e20","e21","e22"]}],"quantities":[{"text":"External insulation at most 26 cm; open fences and gates in port areas up to 3 m; technical constructions at most 3 m above the ridge; 30 m radius.","evidenceIds":["e2","e4","e6","e9"]}],"limitations":["Archived Justel consolidation of the Flemish Government decree of 16 July 2010 on urban-development acts for which no environmental permit is needed (vrijstellingsbesluit, SHA-256 6a35a78a…); its header states text updates up to 26 November 2026. The passages carry no version dates and the extraction replaces the degree sign and accented letters with a replacement character. Whether the quoted text is the one in force on 9 December 2026 was not verified.","Checked on 10 December 2026 against the Codex Vlaanderen consolidation (flemish-permit-free-acts-decree-2010-07-16-codex; art. 3.1 in its version from 5 September 2026, p-8d5a02cd361ce32266e5d129) and the amending decree of 6 February 2026 (flemish-permit-free-acts-amendment-decree-2026-02-06): apart from item 8°/1 the quoted items of arts. 3.1 and 3.2 read the same in both consolidations. The Justel consolidation did not apply the repeal of item 8°/1.","Items 12° to 14° and the article's footnotes are in p-965aafa027f24637f6687283, outside this batch, cited as context; footnote (7) shows an amendment in force on 5 September 2026, which is art. 15 of the decree of 10 July 2026 (flemish-permit-free-acts-architect-amendment-decree-2026-07-10, archived on 10 December 2026); that decree states no entry-into-force date for art. 15, so 5 September 2026 is the date the Justel footnote and Codex Vlaanderen give (Gazette of 26 August 2026), not a quoted rule. Items 1°, 2° and 3° are quoted; items 5° to 7°, 8°, 9°, 11° and 13° were read but are not detailed, and their wording differs slightly from art. 2.1 (for example no playground equipment in 11°).","The general limits of arts. 1.2 to 1.6 apply to every exemption in this decree (other legislation such as heritage and archaeology, conflicting permit conditions, plans and recent subdivision permits, acts needing an EIA, appropriate assessment or mobility study, watercourse strips); see the companion proposition on those articles.","For Flie: whether a job is permit-free depends on facts Flie cannot verify (zoning, whether the building is mainly permitted or deemed permitted, heritage status, distances, plans). Flie may at most record the company's own assessment for a site as unvalidated office data; it must not decide that no permit is needed.","Codex Vlaanderen's note on the decree of 10 July 2026 (the document's commentary field in flemish-permit-free-acts-architect-amendment-decree-2026-07-10, not an indexed passage) says that several actions for annulment of arts. 14 and 15 are pending before the administrative litigation section of the Council of State (roll numbers G/A 249.568/X-19.424 and G/A 249.573/X-19.423). Their outcome and its effect on the architect condition were not researched.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-permit-government-decree-2015 p-212daf195571fd61271f5526 (context by lk-049eff59-18f7-46dc-a9b6-038018acc777)

```text
Bij te voegen bewijsstukken
31 Kruis alle bewijsstukken aan die u bij dit formulier voegt.
Als u geen bewijsstukken bij dit formulier voegt, kruist u geen enkel hokje aan.
een document waarin u aantoont dat bepaalde delen niet onder het toepassingsgebied van de Hemelwaterverordening van 2023 vallen (zie vraag 1)
een document waarin u gemotiveerd aantoont dat het een gebouw betreft dat of een constructie die geen enkele woongelegenheid bevat, en dat er geen gebruiksmogelijkheden zijn voor het hemelwater (zie vraag 8)
een document waarin u gemotiveerd aantoont dat het een gebouw betreft dat of een constructie die geen enkele woongelegenheid bevat, en dat de gebruiksmogelijkheden niet in verhouding zijn tot het vastgelegde volume (zie vraag 10)
een document waarin u aantoont dat u een grotere hemelwaterput plaatst dan vereist en een groter hemelwatergebruik zult hebben dan normaal, wat leidt tot een overeenkomstige vermindering van de te infiltreren oppervlakte (zie vraag 21)
een document met de technische redenen waarom u geen infiltratievoorziening kunt plaatsen (zie vraag 22)
een document waarin u gemotiveerd aantoont dat de oplossing die u voorstelt, een afdoende buffer- en infiltratiecapaciteit heeft (zie vraag 24 en 29)
de metingen (zie vraag 25)
een document met de redenen waarom een ondergrondse aanleg van de infiltratievoorziening onvermijdbaar is (zie vraag 26)
een nota met een verantwoording voor de gevraagde collectieve voorzieningen, zoals vermeld in artikel 11 van de Hemelwaterverordening van 2023 (zie vraag 29)
een nota met een verantwoording voor de gevraagde uitzondering (zie vraag 30)
```

### flemish-permit-government-decree-2015 p-23bd28b35633b3b2a8129220 (cited by lk-049eff59-18f7-46dc-a9b6-038018acc777)

```text
Ondertekening
32 Vul de onderstaande verklaring in.
Ik bevestig dat ik de gewestelijke Hemelwaterverordening van 2023 zal naleven.
Ik heb in het dossier en op de plannen, als ze van toepassing zijn, het volgende aangegeven :
1° de overdekte constructies en verhardingen waarbij het hemelwater dat erop valt op eigen terrein infiltreert;
2° de exacte plaatsing van de hemelwaterput en de inhoud ervan in liter, de totale horizontale dakoppervlakte en de verharde grondoppervlakte die op de hemelwaterput aangesloten worden in vierkante meter, de locatie en het niveau van de overloop alsook de aftappunten van het hemelwater;
3° de exacte plaatsing, omvang en diepte van de infiltratievoorziening, het buffervolume van de infiltratievoorziening in liter, de totale horizontale dakoppervlakte en de verharde grondoppervlakte die op de infiltratievoorziening aangesloten worden in vierkante meter en de locatie en het niveau van de overloop;
4° de exacte plaatsing, omvang en diepte van de buffervoorziening, het buffervolume van de voorziening in liter, de totale horizontale dakoppervlakte en de verharde grondoppervlakte die op de voorziening aangesloten worden in vierkante meter, en de locatie en het niveau van de leegloop en overloop;
5° de exacte dimensionering van eventuele collectieve voorzieningen waarvan wordt gebruikgemaakt, en de totale horizontale dakoppervlakte en de verharde grondoppervlakte die op de collectieve voorziening aangesloten worden.
De hemelwaterput, de infiltratie- of buffervoorziening of de vertraagde afvoer wordt uiterlijk bij de ingebruikname van de overdekte constructie of de verharding geplaatst en in gebruik genomen. De hemelwaterput, de infiltratie- of buffervoorziening of de vertraagde afvoer blijft vanaf dan in gebruik. De personen die de hemelwaterput, de infiltratie- of buffervoorziening of de vertraagde afvoer gebruiken, handelen als voorzichtig en redelijk persoon en vermijden waterverspilling en -verontreiniging.
Het hemelwater wordt op elk moment gescheiden gehouden van het afvalwater. Op openbaar domein worden hemelwater en afvalwater alleen afgevoerd in een gemengd stelsel als dat op basis van het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen toegelaten is. Voor bestaande gebouwen waarin afvalwater en hemelwater niet gescheiden zijn, is een gescheiden stelsel alleen verplicht als daarvoor geen bijkomende leidingen onder of door het bestaande gebouw moeten worden aangelegd.
datum dag maand jaar
handtekening
voor- en achternaam
```

### flemish-permit-government-decree-2015 p-58196b2bd8e7347c458c3990 (context by lk-049eff59-18f7-46dc-a9b6-038018acc777)

```text
Addendum B25b Hemelwaterverordening van 2023: verkavelingen
Met dit addendum kunt u nagaan of uw aanvraag voldoet aan de gewestelijke Hemelwaterverordening van 2023. Dit addendum vat de voornaamste eisen van de gewestelijke stedenbouwkundige verordening beknopt samen. Het bevat echter niet alle mogelijkheden. De Hemelwaterverordening van 2023 en meer informatie vindt u op www.omgeving.vlaanderen.be
1 Kruis aan welke gevallen van toepassing zijn.
U kunt een of meer hokjes aankruisen. In de onderstaande gevallen is de Hemelwaterverordening van 2023 niet van toepassing op de delen van de verharding. Duid die delen van de verharding aan op de plannen die u bij uw dossier voegt. Voor die delen hoeft u dit formulier niet verder in te vullen.
U neemt de motivering op in een document dat u bij dit formulier voegt.
```

### flemish-permit-government-decree-2015 p-83c67ba6d43ea239a9150349 (context by lk-080d82a9-833a-4715-8a10-2d88d13eda66)

```text
De beslissing over een ingesteld beroep wordt bekendgemaakt conform titel 3, hoofdstuk 9, afdeling 3.
```

### flemish-permit-government-decree-2015 p-2ea842eab46bdcc3baf1bc11 (cited by lk-080d82a9-833a-4715-8a10-2d88d13eda66)

```text
De beslissing over de vergunningsaanvraag, genomen conform artikel 46 van het decreet van 25 april 2014, bevat ten minste de gegevens, vermeld in titel 3, hoofdstuk 9, afdeling 1, van dit besluit.
Als de bevoegde overheid tijdens de vereenvoudigde vergunningsprocedure vaststelt dat de gewone vergunningsprocedure van toepassing is, wordt de procedure stopgezet. Tegen de stopzetting van de procedure is geen administratief beroep mogelijk. De vergunningsaanvrager wordt van de stopzetting op de hoogte gebracht en is er toe gehouden een vergunningsaanvraag in te dienen conform de gewone vergunningsprocedure.
```

### flemish-permit-government-decree-2015 p-3b8bd9b46aa3b76dba20ca20 (context by lk-080d82a9-833a-4715-8a10-2d88d13eda66)

```text
De beslissing over de vergunningsaanvraag wordt bekendgemaakt conform titel 3, hoofdstuk 9, afdeling 3.
```

### flemish-permit-government-decree-2015 p-e313a34afdb0ca8fb67069d5 (context by lk-094b16cf-3765-4d54-9197-718ba89652df)

```text
In geval van betwistingen over het openbaar onderzoek stelt de gemeente of de vergunningsaanvrager de nodige verklaringen of bewijsstukken ter beschikking van het bevoegde bestuur, nadat daarom verzocht is.
```

### flemish-permit-government-decree-2015 p-3fe5fa88679354ee7ccc497d (cited by lk-094b16cf-3765-4d54-9197-718ba89652df)

```text
§ 1. De tekst, vermeld in artikel 18, wordt met zwarte letters op een gele affiche van minimaal A2-formaat afgedrukt en wordt voorafgegaan door een van de volgende opschriften :
1° "BEKENDMAKING OPENBAAR ONDERZOEK OVER EEN AANVRAAG VAN OMGEVINGSVERGUNNING";
2° "BEKENDMAKING HERNEMING OPENBAAR ONDERZOEK TEN GEVOLGE VAN EEN WIJZIGING VAN DE OMGEVINGSVERGUNNINGSAANVRAAG TIJDENS DE LOPENDE PROCEDURE";
3° "BEKENDMAKING OPENBAAR ONDERZOEK TEN GEVOLGE VAN DE TOEPASSING VAN EEN ADMINISTRATIEVE LUS IN HET KADER VAN EEN OMGEVINGSVERGUNNINGSAANVRAAG".
```

### flemish-permit-government-decree-2015 p-811dad4af07d3bea43a88ce4 (cited by lk-094b16cf-3765-4d54-9197-718ba89652df)

```text
§ 2. De affiche wordt aangeplakt uiterlijk op de dag voor de begindatum van het openbaar onderzoek en tot en met de laatste dag daarvan. Op de startdatum van de aanplakking brengt de vergunningsaanvrager de gemeente op de hoogte van die datum en verklaart hierbij dat de affiche conform artikel 20 van het Omgevingsvergunningenbesluit werd aangeplakt en aangeplakt zal blijven tot de laatste dag van het openbaar onderzoek. Die datum wordt in het omgevingsloket ingevoerd.
De affiche wordt aangeplakt op een plaats waar het voorwerp van de vergunningsaanvraag paalt aan een openbare weg, of als het aan verschillende openbare wegen paalt, aan elk van die openbare wegen. Als het voorwerp van de vergunningsaanvraag niet paalt aan een openbare weg, wordt de affiche aangeplakt op een plaats aan de dichtstbijzijnde openbare weg.
Als de vergunningsaanvraag betrekking heeft op het openbaar domein, wordt de affiche aangeplakt aan elke zijde waar men van op de openbare weg de grens van het voorwerp van de vergunningsaanvraag bereikt.
De vergunningsaanvrager plakt de affiche op een schutting, op een muur of op een bord dat aan een paal bevestigd is, op de grens tussen het terrein of de toegang tot het terrein en de openbare weg en evenwijdig met de openbare weg, met de tekst gericht naar de openbare weg en op een maximumhoogte van twee meter.
De affiche is altijd goed leesbaar vanaf de openbare weg.
```

### flemish-permit-government-decree-2015 p-124b06157e6f0ad1d9dcaf17 (context by lk-094b16cf-3765-4d54-9197-718ba89652df)

```text
§ 1. De gemeente publiceert de tekst, vermeld in artikel 18, op haar website op een voor bekendmakingen geëigende en opvallende plaats. De gemeente kan meer gegevens op de website publiceren.
De tekst wordt uiterlijk op de dag voor de begindatum van het openbaar onderzoek gepubliceerd en blijft op de website staan tot en met de laatste dag van het openbaar onderzoek.
```

### flemish-permit-government-decree-2015 p-11c668eb2968b13daa032291 (context by lk-094b16cf-3765-4d54-9197-718ba89652df)

```text
- de organisatie van een informatievergadering.
Naargelang de inhoud van de aanvraag zal de bekendmaking van de vergunningsaanvraag immers uitgebreider zijn. Dit is vandaag de dag ook reeds het geval, zowel bij milieuvergunningen als bij stedenbouwkundige vergunningen.
Het vierde lid bevat een afwijkende regeling voor aanvragen voor projecten of voor veranderingen aan projecten die uitsluitend mobiele of verplaatsbare inrichtingen of activiteiten omvatten (bv. mobiele betoncentrale). Vanwege hun aard kunnen deze projecten op verschillende locaties worden ingezet. Er is dus geen 1-op-1 verhouding tussen de exploitatie van de ingedeelde inrichting of activiteit en de plaats van exploitatie. De meer plaatsgebonden wijzen van bekendmaking van de vergunningsaanvraag zijn dan ook niet van toepassing (de aanplakking van een affiche op de plaats van de exploitatie, een individuele kennisgeving). De andere wijzen van bekendmaking blijven wel onverkort van toepassing.
Voor deze projecten wordt voorzien in een meer pragmatische regeling voor de terinzagelegging en de publicatie op de website. Het is immers niet de bedoeling dat de aanvraag voor (of verandering aan) een uitsluitend mobiele of verplaatsbare inrichting of activiteit die bijvoorbeeld het volledige grondgebied van het Vlaamse Gewest bestrijkt, in elke van de 308 Vlaamse gemeenten ter inzage moet gelegd worden.
Aldus wordt bepaald dat de aanvraag voor een project dat uitsluitend mobiele of verplaatsbare inrichtingen of activiteiten omvat die zich uitstrekken over twee of meer gemeenten in een provincie ter inzage wordt gelegd in het provinciehuis van de betrokken
provincie. Strekt dergelijk project zich uit over meerdere provincies, wordt de aanvraag in het provinciehuis van de betrokken provincies ter inzage gelegd. Aanvragen voor projecten of voor veranderingen aan projecten die mobiele of verplaatsbare inrichtingen of activiteiten omvat die beperkt zijn tot het grondgebied van een gemeente moeten alleen in het gemeentehuis van de betrokken gemeente ter inzage worden gelegd. De publicatie moet op zijn beurt slechts gebeuren op de website van de bevoegde overheid en (in bepaalde gevallen) in een dagblad. Ook hier kan het zijn dat een informatievergadering georganiseerd moet worden.
De concrete modaliteiten van de verschillende wijzen van bekendmaking worden geregeld in artikel 18 en volgende van het besluit. Bij de uitwerking van deze modaliteiten werd in het bijzonder rekening gehouden met de voordelen van een doorgedreven digitalisering.
Art. 17. Het is mogelijk dat een project uitgevoerd zal worden over meerdere gemeenten. Dit is bijvoorbeeld het geval voor nutsvoorzieningen. De initiatiefnemer zal voor een dergelijk project één project-MER / OVR opmaken, waarbij de alternatieven zich over meerdere gemeenten uitstrekken. De initiatiefnemer kan echter beslissen om de vergunningen, nodig voor dit project, in delen aan te vragen.
Stel dat een watermaatschappij overweegt om een waterleiding aan te leggen over 3 gemeenten. De alternatieven, onderzocht in het project-MER / OVR, zullen zich dan over deze 3 gemeenten uitstrekken.
Vervolgens vraagt de watermaatschappij eerst de vergunning aan in gemeente 1. Ze wil pas overgaan tot het aanvragen van de vergunning in gemeente 2 als de aanleg van de leiding in gemeente 1 bijna voltooid is. Idem voor gemeente 3.
Het ontwerp van project-MER/OVR zal bij de eerste vergunningsaanvraag in openbaar onderzoek worden gelegd, zodat burgers en organisaties hierop kunnen reageren. Tijdens deze vergunningsprocedure zal de afdeling, bevoegd voor veiligheids- en milieueffectrapportage beslissen over de goedkeuring of afkeuring van het project-MER respectievelijk het OVR.
In de volgende vergunningsprocedures zal het goedgekeurde project-MER / OVR ter inzage liggen in het openbaar onderzoek.
Het is echter denkbaar dat burgers of organisaties uit gemeeente 2 en 3 opmerkingen hebben op het project-MER/OVR, waarvan de alternatieven zich immers ook op hun gemeente uitstrekken.
Om deze personen en instanties deze kans te bieden, wordt voorzien dat als een vergunningsaanvraag een nog niet goedgekeurd project-MER/OVR bevat dat alternatieven over meerdere gemeenten heeft, deze gemeenten een mededeling opnemen op hun website. Hierdoor worden deze personen en instanties op de hoogte gesteld van hun mogelijkheid om te reageren op het nog niet goedgekeurde project-MER/OVR.
Art. 18. De tekst die gebruikt moet worden voor de bekendmaking van de vergunningsaanvraag wordt digitaal gegenereerd via het omgevingsloket. Dit artikel regelt de minimale inhoud van deze tekst.
Art. 19. Het is mogelijk dat er betwistingen rijzen over het openbaar onderzoek. Dit kan gaan om een betwisting over de begin- of einddatum van het openbaar onderzoek en/of een betwisting over de naleving van bepaalde concrete modaliteiten.
Als het bevoegde bestuur zich geconfronteerd ziet met dergelijke betwistingen, kan zij de gemeente of de vergunningsaanvrager verzoeken om verklaringen of bewijsstukken ter beschikking te stellen, zodat het bevoegd bestuur na kan gaan of de betwisting terecht is.
Dergelijke verklaringen of bewijsstukken kunnen bestaan uit :
1. een beveiligde zending van de vergunningsaanvrager of de gemeente;
2. processen-verbaal van vaststelling door een gerechtsdeurwaarder;
```

### flemish-permit-government-decree-2015 p-65e10b08c4ee354c1f1947c2 (cited by lk-094b16cf-3765-4d54-9197-718ba89652df; excerpt; retrieve the complete passage with source.passages)

```text
3. e-mails of andere correspondentie over de bekendmaking in kwestie;
4. visuele vaststellingen met datumvermelding;
5. vaststellingen door de gemeentelijke omgevingsambtenaar of andere ambtenaren;
6. verklaringen op erewoord.
Verklaringen op erewoord kunnen uitgaan van zowel de gemeentelijke omgevingsambtenaar, de vergunningsaanvrager als van het publiek en worden steeds ondertekend. Verklaringen op erewoord zijn instrumenten die reeds frequent gebruikt worden in de praktijk. Het bewust afleggen van een onjuiste verklaring kan aanleiding geven tot strafrechtelijke sancties wegens valsheid in geschrifte.
Als de bevoegde overheid op basis van de verklaringen of bewijsstukken vaststelt dat een onregelmatigheid werd begaan bij het openbaar onderzoek, kan zij beslissen om ambtshalve een nieuw openbaar onderzoek te organiseren door toepassing van een administratieve lus (vermeld in artikel 13 van het Decreet).
Afdeling 2. - Aanplakking van een affiche
Art. 20. Dit artikel bevat de nadere regels die moeten worden nageleefd bij de aanplakking van een affiche. Dit artikel is van toepassing op alle openbare onderzoeken behalve voor openbare onderzoeken voor projecten die uitsluitend mobiele of verplaatsbare inrichtingen bevatten. In dat geval moet het openbaar onderzoek niet aangekondigd worden door aanplakking van een affiche, aangezien dat praktisch niet mogelijk zou zijn.
Paragraaf 1 bepaalt hoe de affiche er uit moet zien. De tekst die het omgevingsloket heeft gegenereerd, moet met zwarte letters op een gele affiche van minimaal A2-formaat afgedrukt worden. Aan deze vereiste wordt eveneens voldaan wanneer de aanvrager de tekst afdrukt op A3-formaat en deze tekst vervolgens aanbrengt op een gele affiche van A2-formaat. Wat ruimtelijke ordening betreft, werd met het besluit van 4 april 2014 houdende de digitalisering van het ruimtelijke vergunningenbeleid reeds het minimaal A2-formaat ingevoerd. Door voorliggend besluit komt deze afmeting nu ook in de plaats van de voorwaarde dat de bekendmaking ten minste 35 vierkante decimeter groot moet zijn die thans nog voorzien is in milieuregelgeving. Uit de praktijk blijkt immers dat het eenvoudiger is te werken met de gestandaardiseerde A3- en A2-formaten. Bovenaan de gele affiche moet steeds het opschrift vermeld worden dat overeenstemt met de concrete aanleiding voor de organisatie van een openbaar onderzoek.
Paragraaf 2 zet verder uiteen dat de affiche uiterlijk op de dag voor de begindatum van het openbaar onderzoek aangeplakt moet zijn en dat deze aangeplakt moet blijven tot op de laatste dag van het openbaar onderzoek. De start- en einddatum van de aanplakking moeten in het omgevingsloket ingevoerd worden.
Het tweede lid van paragraaf 2 herneemt de huidige regelgeving inzake ruimtelijke ordening waarin is voorzien dat een aanplakking dient te gebeuren op de plaats waar het onroerend goed paalt aan een openbare weg, of als dit aan verschillende openbare wegen paalt, aan elk van die openbare wegen. De huidige sectorale regelgeving inzake de milieuvergunning voorziet dit laatste niet. In het derde lid wordt vervolgens bepaald dat als de vergunningsaanvraag betrekking heeft op het openbaar domein, de aanplakking moet gebeuren aan elke zijde waar 
[... 3479 characters after]
```

### flemish-permit-government-decree-2015 p-e0791e2afb41eac631eca06a (context by lk-094b16cf-3765-4d54-9197-718ba89652df)

```text
Afdeling 4. - Publicatie in een dag- of weekblad
Art. 22. Dit artikel bevat de nadere regels over de publicatie van de tekst die gegenereerd wordt via het omgevingsloket in ten minste één dag- of weekblad met minstens regionaal karakter.
Hiermee wordt bijvoorbeeld bedoeld dat de tekst in de plaatselijke editie van de krant gepubliceerd wordt, als deze krant over verschillende regionale edities beschikt. Een publicatie in alle regionale edities is niet vereist, maar kan uiteraard altijd.
Een publicatie in een gemeentelijk infoblad dat slechts tweewekelijks of maandelijks verschijnt, beantwoordt niet aan de eisen van dit artikel : het is geen dag- of weekblad en het heeft geen regionaal, maar gemeentelijk karakter.
Deze verplichting geldt slechts als de vergunningsaanvraag een project-MER of een omgevingsveiligheidsrapport omvat, of als de vergunningsaanvraag betrekking heeft op de exploitatie van een inrichting of activiteit met een GPBV-installatie.
Er is voor gekozen om de publicatie van het openbaar onderzoek over vergunningsaanvragen voor de vermelde projecten gelijk te schakelen met de bekendmaking van beslissingen over voormelde aanvragen. Een dergelijk uniform en transparant systeem van bekendmaking van het openbaar onderzoek en van de beslissing voor deze projecten bevordert de administratieve vereenvoudiging.
Momenteel wordt, enkel wat stedenbouwkundige dossiers betreft die vergezeld zijn van project-MER, het openbaar onderzoek in drie dagbladen bekend gemaakt. Dit wordt nu dus enerzijds teruggebracht tot 1 dag- of weekblad. Wel wordt de bekendmaking uitgebreid tot dossiers die een omgevingsveiligheidsrapport omvatten en dossiers waar de vergunningsaanvraag betrekking heeft op de exploitatie van een inrichting of activiteit met een GPBV-installatie.
Er wordt dan ook volledig aangesloten bij de regeling in artikel 31, § 2, derde lid, VLAREM I die voorziet dat een bekendmaking moet gebeuren "in minstens een dag- of weekblad met regionaal karakter en op de website van de gemeente op een voor bekendmakingen geëigende en opvallende plaats", behalve voor wat vergunningsaanvragen voor bovengemeentelijke mobiele of verplaatsbare projecten betreft. Ter herinnering, de publicatie op de website van de gemeente of de bevoegde overheid (i.g.v. aanvragen uitsluitend bovengemeentelijke mobiele of verplaatsbare projecten omvatten) wordt op algemene wijze verplicht door artikel 21 van het besluit.
Het is de gemeente die instaat voor de publicatie in een dag- of weekblad, maar ze doet dit op kosten van de vergunningsaanvrager.
Zij doet dit uiterlijk op de dag voor de begindatum van het openbaar onderzoek. Een laattijdige publicatie maakt een procedurefout uit, aangezien derden mogelijks niet over de volle periode van het openbaar onderzoek beschikken om het dossier te consulteren en eventueel bezwaar in te dienen. Hieraan kan enkel tegemoet gekomen worden door het openbaar onderzoek te hernemen (administratieve lus) of te verlengen.
Tot slot voorziet deze paragraaf ook in een regeling voor het geval het voorwerp van de vergunningsaanvraag op twee of meer gemeenten uitgevoerd zal worden. In dat geval kan elke gemeente voor een publicatie zorgen, maar kan ook volstaan worden met een gecoördineerde publicatie.
Paragraaf 2 bevat de regeling voor publicatie in een dag- of weekblad voor vergunningsaanvragen voor projecten of veranderingen aan bovengemeentelijke mobiele of verplaatsbare projecten. Hier is niet de gemeente, maar de bevoegde overheid die instaat voor publicatie in een dag- of weekblad.
Wel wordt verwezen naar artikel 17 dat stelt dat als een vergunningsaanvraag gepaard gaat met een nog niet goedgekeurd project-MER of omgevingsveiligheidsrapport en dit rapport over meer gemeenten gaat dan de gemeente waar het openbaar onderzoek plaats vindt, de andere gemeenten een mededeling op hun website moeten plaatsen, zodat hun inwoners op de hoogte raken van het project-MER of omgevingsveiligheidsrapport, en het openbaar onderzoek hierover. Op deze manier kunnen ook zij inspreken en hun opmerkingen over het project-MER of omgevingsveiligheidsrapport kenbaarmaken.
Afdeling 5. - Individuele kennisgeving
Art. 23. Dit artikel bevat de nadere regels inzake de individuele kennisgeving van het openbaar onderzoek aan bepaalde personen die in de omgeving van het voorwerp van de aanvraag gevestigd zijn.
Een individuele kennisgeving is slechts vereist in de gevallen opgesomd in dit artikel.
Paragraaf 1 voorziet een individuele kennisgeving in volgende gevallen :
Voorwerp aanvraag ? Kennisgeving aan... Uitzonderingen ?
Klasse 1-inrichting ( § 1, eerste lid) 1) de gebruikers van de gebouwen, voor zover gekend door de gemeente, en Niet bij aanvragen m.b.t. projecten die uitsluitend mobiele of verplaatsbare inrichtingen of activiteiten van klasse 1 omvatten
2) de eigenaars van de percelen gelegen in een straal van 100 meter rond
```

### flemish-permit-government-decree-2015 p-15669fa538a338555791d202 (context by lk-094b16cf-3765-4d54-9197-718ba89652df)

```text
De verandering van een vergund project die betrekking heeft op de vergunningsplichtige exploitatie van een ingedeelde inrichting of activiteit, wordt als een beperkte verandering beschouwd als de verandering geen betekenisvol bijkomend risico inhoudt voor de mens of het milieu en de hinder niet significant vergroot.
De volgende veranderingen van de exploitatie van een ingedeelde inrichting of activiteit worden in elk geval geacht een betekenisvol bijkomend risico voor de mens of het milieu in te houden of de hinder significant te vergroten :
1° de verandering door wijziging en uitbreiding, waarbij de aangevraagde verandering een nieuwe indelingsrubriek met een inrichting of activiteit van de eerste of de tweede klasse omvat;
2° de verandering door toevoeging, vermeld in artikel 5.1.1, 12°, c), van het DABM;
3° de verandering die een uitbreiding van een of meer vergunde inrichtingen of activiteiten met meer dan 50% inhoudt. De procentuele stijging van 50% wordt bepaald ten opzichte van de ingedeelde inrichting of activiteit die is vergund na het doorlopen van een procedure met een openbaar onderzoek;
4° de verandering van een GPBV-installatie die significante negatieve effecten heeft voor de mens of het milieu en de verandering van een GPBV-installatie die op zich voldoet aan de drempelwaarden van een indelingsrubriek die is aangeduid met de letter X in de vierde kolom van de indelingslijst.
```

### flemish-permit-government-decree-2015 p-5d6a793a0a30eb1b8fd9f09b (cited by lk-094b16cf-3765-4d54-9197-718ba89652df)

```text
Als een openbaar onderzoek moet worden gehouden, duurt dat onderzoek dertig dagen en begint het binnen de periode van tien dagen :
1° na de datum waarop de vergunningsaanvraag ontvankelijk en volledig is verklaard in geval van een eerste openbaar onderzoek in eerste aanleg;
2° in voorkomend geval, na de datum van de beslissing van de bevoegde overheid om een openbaar onderzoek te organiseren naar aanleiding van de toepassing van een administratieve lus of een wijziging van de vergunningsaanvraag.
Bij gebrek aan een ontvankelijk- en volledigverklaring begint de termijn van tien dagen, vermeld in het eerste lid, 1°, te lopen op de veertigste dag na de indiening van de vergunningsaanvraag.
De vergunningsaanvraag wordt bekendgemaakt door :
1° de aanplakking van een affiche op de plaats waar het voorwerp van de vergunningsaanvraag uitgevoerd zal worden, conform artikel 20;
2° de publicatie op de website van de gemeente waar het voorwerp van de vergunningsaanvraag uitgevoerd zal worden, conform artikel 21;
3° in voorkomend geval, de publicatie in een dag- of weekblad, conform artikel 22;
4° in voorkomend geval, de individuele kennisgeving, conform artikel 23;
5° de analoge of digitale terinzagelegging van de vergunningsaanvraag in het gemeentehuis van de gemeente waar het voorwerp van de vergunningsaanvraag uitgevoerd zal worden, conform artikel 24;
6° in voorkomend geval, een informatievergadering, conform artikel 25.
In afwijking van het derde lid wordt een vergunningsaanvraag voor projecten of voor veranderingen aan projecten die uitsluitend mobiele of verplaatsbare inrichtingen of activiteiten omvatten, bekendgemaakt door :
1° de publicatie op de website van de bevoegde overheid, conform artikel 21;
2° in voorkomend geval, de publicatie in een dag- of weekblad, conform artikel 22;
3° de analoge of digitale terinzagelegging van de vergunningsaanvraag in :
a) het gemeentehuis in geval van uitsluitend mobiele of verplaatsbare inrichtingen of activiteiten in één gemeente, conform artikel 24;
b) het provinciehuis van de provincie of provincies waar het voorwerp van de vergunningsaanvraag voor bovengemeentelijke mobiele of verplaatsbare projecten uitgevoerd zal worden, conform artikel 24;
4° in voorkomend geval, een informatievergadering, conform artikel 25.
```

### flemish-permit-government-decree-2015 p-3969f3eee05d7e7949b87027 (cited by lk-094b16cf-3765-4d54-9197-718ba89652df)

```text
De gemeente stelt de tekst ter beschikking die gebruikt wordt voor de bekendmaking, vermeld in artikel 16, derde lid, 1° tot en met 4°, of vierde lid, 1° en 2°.
De tekst, vermeld in het eerste lid, bevat minstens de volgende gegevens :
1° op welke vergunningsplicht of vergunningsplichten, vermeld in artikel 5 van het decreet van 25 april 2014, de aanvraag betrekking heeft;
1/1° een beknopte omschrijving van het voorwerp van de vergunningsaanvraag;
2° de ligging van het voorwerp van de vergunningsaanvraag;
3° de naam van de aanvrager of exploitant. Als de aanvraag wordt ondertekend door een natuurlijk persoon namens een rechtspersoon, wordt alleen de naam van de rechtspersoon vermeld;
4° de overheid die bevoegd is voor de vergunningsaanvraag;
5° de overheid waarbij relevante informatie kan worden verkregen;
6° de begin- en einddatum van het openbaar onderzoek;
7° de plaats waar de vergunningsaanvraag tijdens het openbaar onderzoek ter inzage ligt;
8° de mogelijkheid om standpunten, opmerkingen en bezwaren in te dienen over de vergunningsaanvraag of, in voorkomend geval, het nog niet goedgekeurd project-MER of nog niet goedgekeurd OVR, alsook de voorwaarden en modaliteiten waaronder ze ingediend kunnen worden;
9° in voorkomend geval, de datum, het uur en de plaats van de informatievergadering;
10° in voorkomend geval, een verwijzing naar de eerder gehouden openbare onderzoeken.
```

### flemish-permit-free-acts-decree-2010-07-16 p-413f6dff82de3eb96e2d2524 (context by lk-db306c74-cdbd-4750-8bbd-c4eb36f7c7b2, lk-e489ebb4-2828-40d3-a12a-55dbeb88015f)

```text
Art. 1.6.[1 De bepalingen van dit besluit zijn niet van toepassing op handelingen [5 die volledig of gedeeltelijk zijn]5 gelegen in:
1° een vijf meter brede strook, te rekenen vanaf de bovenste rand van het talud van ingedeelde onbevaarbare en bevaarbare waterlopen [2 , alsook in de bedding van deze waterlopen]2;
2° de erfdienstbaarheidszone langs grachten van algemeen belang, opgelegd in toepassing van [5 artikel 23 ter van de wet van 28 december 1967 betreffende de onbevaarbare waterlopen]5;
3° een afgebakende oeverzone als vermeld in [3 artikel 1.1.3., § 2, 46°, van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018]3.
[4 [5 In afwijking van het eerste lid, is dit besluit]5 van toepassing op handelingen, uitgevoerd door [5 , in opdracht van of na goedkeuring of machtiging van]5 de beheerder van de waterloop of gracht, of op stedenbouwkundige handelingen met betrekking tot afbraak, vermeld in hoofdstuk 13]4.]1
----------
(1)<Ingevoegd bij BVR 2016-07-15/42, art. 5, 008; Inwerkingtreding : 29-09-2016>
(2)<BVR 2018-09-28/07, art. 9, 012; Inwerkingtreding : 22-11-2018>
(3)<BVR 2019-04-26/48, art. 96, 014; Inwerkingtreding : 01-01-2019>
(4)<BVR 2022-11-25/07, art. 18, 018; Inwerkingtreding : 01-01-2023>
(5)<BVR 2024-06-07/26, art. 2, 021; Inwerkingtreding : 01-01-2025>
HOOFDSTUK 2. - Handelingen in, aan en bij woningen
```

### flemish-permit-free-acts-decree-2010-07-16 p-db62df27f549c3d1595f9a97 (cited by lk-db306c74-cdbd-4750-8bbd-c4eb36f7c7b2, lk-e489ebb4-2828-40d3-a12a-55dbeb88015f)

```text
Art. 2.1.[3 Een omgevingsvergunning voor stedenbouwkundige handelingen]3 is niet nodig voor de volgende handelingen [6 in, aan en bij hoofdzakelijk vergunde of vergund geachte woningen]6 :
1° [6 gebruikelijke ondergrondse constructies, tenzij die strijdig zijn met een goedgekeurd rooilijnplan, een in een goedgekeurd rooilijnplan opgenomen achteruitbouwstrook of een goedgekeurd onteigeningsplan]6;
2° [7 handelingen aan gevels en daken, zonder de energieprestatie van het gebouw te verslechteren en zonder het fysieke bouwvolume te wijzigen.]7 [8 Als de handelingen gepaard gaan met stabiliteitswerken geldt de vrijstelling alleen als een architect wordt aangesteld voor het ontwerp en de controle van de handelingen]8;
2/1° [7 het aanbrengen van isolatie, met inbegrip van de gebruikelijke afwerking ervan, aan de buitenzijde van gevels en daken tot een maximum van 26 centimeter, voor zover de rooilijn niet overschreden wordt]7;
3° [7 zonnepanelen of zonneboilers die aan een van volgende voorwaarden voldoen:
a) ze zijn geplaatst op een plat dak, tot maximaal 1 meter boven de dakrand;
b) ze zijn geïntegreerd in of op het hellende dakvlak;
c) ze zijn bevestigd op een gevel, met een totale maximale oppervlakte van vier vierkante meter per gevel;
d) ze zijn bevestigd aan een balkonafsluiting]7;
4° [7 binnenverbouwingen.]7 [8 Als de handelingen gepaard gaan met stabiliteitswerken geldt de vrijstelling alleen als een architect wordt aangesteld voor het ontwerp en de controle van de handelingen]8;
5° afsluitingen tot een hoogte van twee meter in de zijtuin en achtertuin;
6° [2 toegangspoorten en open afsluitingen tot een hoogte van twee meter;]2
7° gesloten afsluitingen tot een hoogte van 1 meter in de voortuin;
8° [2 de plaatsing van niet-overdekte constructies in zijtuin en achtertuin, ingeplant tot op 1 meter van de perceelsgrens of tot tegen een bestaande scheidingsmuur, voor zover de gezamenlijke oppervlakte van dergelijke constructies, met inbegrip van alle bestaande niet-overdekte constructies in zijtuin en achtertuin, 80 vierkante meter niet overschrijdt [5 en voor zover het hemelwater dat op de niet-overdekte constructies valt, [6 niet wordt afgevoerd van het eigen terrein]6 ]5]2. [6 De overloop van een zwembad mag worden aangesloten op de riolering]6. [7 Deze vrijstelling geldt niet voor de plaatsing van bovengrondse onderdelen van warmtepompen en airco's]7;
[6 8° /1 de plaatsing van bovengrondse onderdelen van warmtepompen en airco's [7 in de tuin, op een gevel of op een plat dak]7, ingeplant tot op twee meter van de perceelsgrens of tot tegen een bestaande scheidingsmuur;]6
9° [6 de plaatsing in de voortuin van de strikt noodzakelijke toegang tot en oprit naar het gebouw, voor zover het hemelwater dat erop valt, niet wordt afgevoerd van het eigen terrein. Deze vrijstelling van vergunningsplicht geldt niet voor het overwelven of inbuizen van grachten en waterlopen, behalve de overwelving of inbuizing van een baangracht, [7 vermeld in artikel 12/1.3]7]6]4;
9° /1 [7 ...]7;
10° de plaatsing van allerhande kleine tuinconstructies zoals tuinornamenten, brievenbussen, barbecues en speeltoestellen;
11° van het hoofdgebouw vrijstaande niet voor verblijf bestemde bijgebouwen, met inbegrip van carports, in de zijtuin tot op 3 meter van de perceelsgrenzen of in de achtertuin tot op 1 meter van de perceelsgrenzen. De vrijstaande bijgebouwen kunnen in de achtertuin ook op of tegen de perceelsgrens geplaatst worden als ze tegen een bestaande scheidingsmuur opgericht worden en als de bestaande scheidingsmuur niet gewijzigd wordt. De totale oppervlakte blijft beperkt tot maximaal 40 vierkante meter per goed, met inbegrip van alle bestaande vrijstaande bijgebouwen. [1 De maximale hoogte is beperkt tot 3,5 meter]1 [5 .Het hemelwater dat op de bijgebouwen valt, [6 wordt niet afgevoerd van het eigen terrein]6]5;
12° het opslaan van allerhande bij de woning horende materialen en materieel met een totaal maximaal volume van 10 kubieke meter, niet Het hemelwater dat op de bijgebouwen valt, infiltreert op natuurlijke wijze op het eigen goed in de bodemzichtbaar vanaf de openbare weg;
```

### flemish-permit-free-acts-decree-2010-07-16 p-198352833445d4dccfdc8429 (cited by lk-db306c74-cdbd-4750-8bbd-c4eb36f7c7b2, lk-e489ebb4-2828-40d3-a12a-55dbeb88015f)

```text
13° het plaatsen van één verplaatsbare inrichting die voor bewoning kan worden gebruikt, zoals één woonwagen, kampeerwagen of tent, niet zichtbaar vanaf de openbare weg, zonder er effectief te wonen;
[2 14° [6 gebruikelijke technische constructies aan of op een woning, op voorwaarde dat ze niet meer dan drie meter boven de nok van de woning uitsteken]6. [7 Deze vrijstelling geldt niet voor de plaatsing van zonnepanelen en zonneboilers, bovengrondse onderdelen van warmtepompen en airco's]7;
15° de plaatsing van elektrische laadpalen;
16° de plaatsing van glasbollen, kledingcontainers en andere boven- of ondergrondse houders voor de selectieve verzameling en ophaling van afval, voor zover de gezamenlijke oppervlakte kleiner is dan tien vierkante meter.]2
----------
(1)<BVR 2014-01-17/15, art. 2, 004; Inwerkingtreding : 28-02-2014>
(2)<BVR 2016-07-15/42, art. 6, 008; Inwerkingtreding : 29-09-2016>
(3)<BVR 2015-11-27/29, art. 666, 009; Inwerkingtreding : 23-02-2017>
(4)<BVR 2021-05-07/18, art. 38, 016; Inwerkingtreding : 08-07-2021>
(5)<BVR 2023-02-10/14, art. 13, 019; Inwerkingtreding : 02-10-2023>
(6)<BVR 2024-06-07/26, art. 3, 021; Inwerkingtreding : 24-08-2024>
(7)<BVR 2026-02-06/03, art. 2, 023; Inwerkingtreding : 01-03-2026>
(8)<BVR 2026-07-10/20, art. 14, 024; Inwerkingtreding : 05-09-2026>
```

### flemish-permit-free-acts-decree-2010-07-16 p-2c42d51a7592efffe0efb834 (cited by lk-db306c74-cdbd-4750-8bbd-c4eb36f7c7b2, lk-e489ebb4-2828-40d3-a12a-55dbeb88015f, lk-fb7f3634-2929-4dc1-a733-20ca35877d34)

```text
Art. 2.2.De vrijstelling, vermeld in artikel 2.1, geldt alleen als de handelingen voldoen aan al de volgende voorwaarden :
1° [3 de handelingen, vermeld in [5 artikel 2.1, 1° tot en met 5°]5, [4 8° tot en met 9°]4, [5 11° tot en met 14°]5 en 16°, worden volledig uitgevoerd binnen een straal van 30 meter van [4 de betrokken hoofdzakelijk]4 vergunde of vergund geachte residentiële woning of bedrijfswoning;]3
2° er wordt geen vergunningsplichtige functiewijziging doorgevoerd;
3° het aantal woongelegenheden blijft ongewijzigd;
4° [3 ...]3
5° de handelingen, vermeld in art. 2.1, 8°, 11°, 12° en 13° zijn niet gesitueerd in ruimtelijk kwetsbaar gebied [1 , met uitzondering van parkgebied]1;
[5 6° de handelingen, vermeld in artikel 2.1, 2°, 2/1°, 3°, c) en d), van dit besluit, worden niet uitgevoerd:
a) in gebieden die erkend zijn als werelderfgoed of die in de bufferzone van het werelderfgoed liggen conform artikel 11 van de overeenkomst inzake de bescherming van het cultureel en natuurlijk erfgoed van de wereld, opgemaakt in Parijs op 16 november 1972;
b) aan gebouwen die opgenomen zijn in de vastgestelde inventaris van bouwkundig erfgoed, vermeld in artikel 4.1.1. van het Onroerenderfgoedbesluit van 16 mei 2014, maar die niet beschermd zijn]5.
----------
(1)<BVR 2014-01-17/15, art. 3, 004; Inwerkingtreding : 28-02-2014>
(2)<BVR 2015-02-27/14, art. 7, 006; Inwerkingtreding : 01-05-2015>
(3)<BVR 2016-07-15/42, art. 7, 008; Inwerkingtreding : 29-09-2016>
(4)<BVR 2024-06-07/26, art. 4, 021; Inwerkingtreding : 24-08-2024>
(5)<BVR 2026-02-06/03, art. 3, 023; Inwerkingtreding : 01-03-2026>
HOOFDSTUK 3. - Handelingen in, aan en bij andere gebouwen dan woningen
```

### flemish-permit-free-acts-decree-2010-07-16 p-38265b790236627d547b1344 (cited by lk-db306c74-cdbd-4750-8bbd-c4eb36f7c7b2, lk-e489ebb4-2828-40d3-a12a-55dbeb88015f, lk-fb7f3634-2929-4dc1-a733-20ca35877d34)

```text
Art. 3.1.[2 Een omgevingsvergunning voor stedenbouwkundige handelingen]2 is niet nodig voor de volgende handelingen [5 in, aan en bij hoofdzakelijk vergunde of vergund geachte gebouwen, die geen woningen zijn]5 :
1° [5 gebruikelijke ondergrondse constructies, tenzij die strijdig zijn met een goedgekeurd rooilijnplan, een in een goedgekeurd rooilijnplan opgenomen achteruitbouwstrook of een goedgekeurd onteigeningsplan]5;
2° [6 handelingen aan gevels en daken, zonder de energieprestatie van het gebouw te verslechteren en zonder het fysiek bouwvolume te wijzigen.]6 [7 Als de handelingen gepaard gaan met stabiliteitswerken geldt de vrijstelling alleen als een architect wordt aangesteld voor het ontwerp en de controle van de handelingen]7;
2/1° [6 het aanbrengen van isolatie, met inbegrip van de gebruikelijke afwerking ervan, aan de buitenzijde van gevels en daken tot een maximum van 26 centimeter, voor zover de rooilijn niet overschreden wordt]6;
3° [6 zonnepanelen of zonneboilers die aan een van de volgende voorwaarden voldoen:
a) ze zijn geplaatst op een plat dak, tot maximaal 1 meter boven de dakrand;
b) ze zijn geïntegreerd in of op het hellende dakvlak;
c) ze zijn bevestigd op een gevel, met een totale maximale oppervlakte van vier vierkante meter per gevel;
d) ze zijn bevestigd aan een balkonafsluiting]6;
4° [6 binnenverbouwingen.]6 [7 Als de handelingen gepaard gaan met stabiliteitswerken geldt de vrijstelling alleen als een architect wordt aangesteld voor het ontwerp en de controle van de handelingen]7;
5° afsluitingen tot een hoogte van twee meter in de zijtuin en achtertuin;
6° [1 toegangspoorten en open afsluitingen tot een hoogte van twee meter;]1
7° gesloten afsluitingen tot een hoogte van 1 meter in de voortuin;
[1 7° /1. open afsluitingen en toegangspoorten tot een hoogte van drie meter in een afgebakend zeehavengebied;]1
[5 7° /2 de plaatsing van bovengrondse onderdelen van warmtepompen en airco's [6 in de tuin, op een gevel of op een plat dak]6, ingeplant tot op twee meter van de perceelsgrens of tot tegen een bestaande scheidingsmuur;]5
8° [5 de plaatsing in de voortuin van de strikt noodzakelijke toegang tot en oprit naar het gebouw, voor zover het hemelwater dat erop valt, niet wordt afgevoerd van het eigen terrein. Deze vrijstelling van vergunningsplicht geldt niet voor het overwelven of inbuizen van grachten en waterlopen, behalve de overwelving of inbuizing van een baangracht, [6 vermeld in artikel 12/1.3 van dit besluit]6]5]3;
[5 8° /1 het aanbrengen van maximaal één overwelving of inbuizing van een baangracht per goed. De lengte van de overwelving of inbuizing bedraagt maximaal vijf meter. De overwelving of inbuizing heeft een minimale binnendiameter van 400 millimeter;]5
9° de plaatsing van seizoensgebonden, niet-overdekte terrassen bij horecazaken;
[1 10° [5 gebruikelijke technische constructies aan of op een gebouw, op voorwaarde dat ze niet meer dan drie meter boven de nok van het gebouw uitsteken]5. [6 Deze vrijstelling geldt niet voor de plaatsing van zonnepanelen en zonneboilers, bovengrondse onderdelen van warmtepompen en airco's]6;
11° de plaatsing van allerhande kleine tuinconstructies zoals tuinornamenten, brievenbussen en barbecues;
```

### flemish-permit-free-acts-architect-amendment-decree-2026-07-10 p-f00e2a788c2e6ac134a12140 (context by lk-db306c74-cdbd-4750-8bbd-c4eb36f7c7b2)

```text
In artikel 31 van hetzelfde besluit, gewijzigd bij de besluiten van de Vlaamse Regering van 20 december 2013, 17 januari 2014 en 24 september 2021, worden de volgende wijzigingen aangebracht:
1° in punt 1° wordt de zinsnede “of artikel 20” opgeheven;
2° in punt 2° wordt de zinsnede “de basisstudie voorzien in artikel 20” vervangen door de zinsnede “het vernieuwingsvoorstel, vermeld in artikel 2.6.7.0.1 van het besluit Vlaamse Codex Fiscaliteit van 20 december 2013”.
```

### flemish-permit-free-acts-architect-amendment-decree-2026-07-10 p-6ec7e2272857d66f9ddc5c96 (cited by lk-db306c74-cdbd-4750-8bbd-c4eb36f7c7b2, lk-fb7f3634-2929-4dc1-a733-20ca35877d34)

```text
Aan artikel 2.1, 2° en 4°, van het besluit van de Vlaamse Regering van 16 juli 2010 tot bepaling van stedenbouwkundige handelingen waarvoor geen omgevingsvergunning nodig is, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 6 februari 2026, wordt telkens de zin “Als de handelingen gepaard gaan met stabiliteitswerken geldt de vrijstelling alleen als een architect wordt aangesteld voor het ontwerp en de controle van de handelingen;” toegevoegd.
```

### flemish-permit-free-acts-architect-amendment-decree-2026-07-10 p-d54638ea71939790ebb0e894 (cited by lk-db306c74-cdbd-4750-8bbd-c4eb36f7c7b2, lk-fb7f3634-2929-4dc1-a733-20ca35877d34)

```text
Aan artikel 3.1, 2° en 4°, van hetzelfde besluit, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 6 februari 2026, wordt telkens de zin “Als de handelingen gepaard gaan met stabiliteitswerken geldt de vrijstelling alleen als een architect wordt aangesteld voor het ontwerp en de controle van de handelingen” toegevoegd.
```

### flemish-permit-free-acts-architect-amendment-decree-2026-07-10 p-f1ceaf5104b91dd7644a623a (context by lk-db306c74-cdbd-4750-8bbd-c4eb36f7c7b2, lk-fb7f3634-2929-4dc1-a733-20ca35877d34)

```text
In artikel 2.6.7.0.3, eerste en tweede lid, en artikel 2.6.7.0.4, eerste en derde lid, van hetzelfde besluit worden de woorden “aangetekende brief” vervangen door de woorden “beveiligde zending”.
```

### flemish-permit-free-acts-architect-amendment-decree-2026-07-10 p-71edb344e542537ab763445b (cited by lk-db306c74-cdbd-4750-8bbd-c4eb36f7c7b2, lk-fb7f3634-2929-4dc1-a733-20ca35877d34)

```text
Artikel 2, 2°, artikel 3, 5 en 6 van het decreet van 12 december 2025 tot wijziging van het decreet van 19 april 1995 houdende maatregelen ter bestrijding en voorkoming van leegstand en verwaarlozing van bedrijfsruimten en de Vlaamse Codex Fiscaliteit van 13 december 2013, wat de opheffing van de subsidie voor de sanering van leegstaande of verwaarloosde bedrijfsruimten betreft, treden in werking op de datum van de inwerkingtreding van artikel 4 van dit besluit.
Artikel 1, 11, 12, 13 en 16, 2°, van dit besluit hebben uitwerking met ingang van 1 januari 2025.
```

### flemish-permit-free-acts-architect-amendment-decree-2026-07-10 p-da2dda6a8509d14dfed9e7f7 (context by lk-db306c74-cdbd-4750-8bbd-c4eb36f7c7b2, lk-fb7f3634-2929-4dc1-a733-20ca35877d34)

```text
De Vlaamse minister, bevoegd voor de omgeving en de natuur, is belast met de uitvoering van dit besluit.
```

### flemish-permit-free-acts-amendment-decree-2026-02-06 p-c3f15c4b9fc86725c1d9fe40 (context by lk-db306c74-cdbd-4750-8bbd-c4eb36f7c7b2)

```text
In artikel 1.1 van het besluit van de Vlaamse Regering van 16 juli 2010 tot bepaling van stedenbouwkundige handelingen waarvoor geen omgevingsvergunning nodig is, gewijzigd bij de besluiten van de Vlaamse Regering van 15 juli 2016, 25 november 2022 en 7 juni 2024, worden de volgende wijzigingen aangebracht:
1° in punt 3°/0 worden de woorden “en de aanpalende percelen” opgeheven;
2° punt 3°/1 wordt vervangen door wat volgt:
“3°/1. erosiegevoelig gebied: gebied met zeer hoge of hoge erosiegevoeligheid, zoals bepaald met toepassing van artikel 57 van het besluit van de Vlaamse Regering van 21 april 2023 tot vaststelling van de voorschriften voor de rechtstreekse betalingen aan landbouwers in het kader van het gemeenschappelijk landbouwbeleid;”;
3° in punt 5° wordt het woord “ambacht” vervangen door het woord “bedrijvigheid”;
4° een punt 8°/1 wordt ingevoegd, dat luidt als volgt:
“8°/1 peilgestuurde drainage: drainagesysteem waarbij de individuele waterdoorlatende drains uitmonden in een gesloten verzamelbuis of moerdrain, en tussen de moerdrain en het oppervlaktewater een regelput aanwezig is om het ontwateringsniveau van de drainage te beheren;”;
5° punt 11° wordt vervangen door wat volgt:
“11° voorgevel: elke gevel of alle gevels gericht op de voorliggende weg of wegen, met uitzondering van garagewegen of voetwegen, en met inbegrip van insprongen van deze gevels;”;
6° in punt 13° worden tussen de woorden “voor de voorgevellijn” en de woorden “van het hoofdgebouw” de zinsnede “of voorgevellijnen” ingevoegd;
7° punt 15° wordt vervangen door wat volgt:
“15° zijgevel: een gevel die niet gericht is op een voorliggende weg en die zich bevindt aan de zijkant van het hoofdgebouw;
8° er wordt een punt 16 ° toegevoegd dat luidt als volgt:
“16° projectzone: het ruimtelijk bepaalbare gebied dat, gelet op de aard en de omvang van de stedenbouwkundige handeling onder dit besluit vrijgesteld, functioneel en objectief noodzakelijk is voor het optrekken hiervan.“.
```

### flemish-permit-free-acts-amendment-decree-2026-02-06 p-241d78e420519f38a6642a94 (cited by lk-db306c74-cdbd-4750-8bbd-c4eb36f7c7b2)

```text
In artikel 2.1 van hetzelfde besluit, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 7 juni 2024, worden de volgende wijzigingen aangebracht:
1° punt 2° wordt vervangen door wat volgt:
“2° handelingen aan gevels en daken, zonder de energieprestatie van het gebouw te verslechteren en zonder het fysieke bouwvolume te wijzigen;”;
2° punt 2/1° wordt vervangen door wat volgt:
“2/1° het aanbrengen van isolatie, met inbegrip van de gebruikelijke afwerking ervan, aan de buitenzijde van gevels en daken tot een maximum van 26 centimeter, voor zover de rooilijn niet overschreden wordt;”;
3° punt 3° wordt vervangen door wat volgt:
“3° zonnepanelen of zonneboilers die aan een van volgende voorwaarden voldoen:
a) ze zijn geplaatst op een plat dak, tot maximaal 1 meter boven de dakrand;
b) ze zijn geïntegreerd in of op het hellende dakvlak;
c) ze zijn bevestigd op een gevel, met een totale maximale oppervlakte van vier vierkante meter per gevel;
d) ze zijn bevestigd aan een balkonafsluiting;”;
4° punt 4° wordt vervangen door wat volgt:
“4° binnenverbouwingen;”;
5° aan punt 8° wordt de volgende zin toegevoegd: “Deze vrijstelling geldt niet voor de plaatsing van bovengrondse onderdelen van warmtepompen en airco’s;”;
6° in punt 8/1° wordt de zinsnede “in een voortuin, een zijtuin en een achtertuin of op een zij- en achtergevel” vervangen door de zinsnede “in de tuin, op een gevel of op een plat dak”;
7° in punt 9° wordt de zinsnede “vermeld in punt 9°/1” vervangen door de zinsnede “vermeld in artikel 12/1.3”;
8° punt 9°/1 wordt opgeheven;
9° aan punt 14° wordt de volgende zin toegevoegd: “Deze vrijstelling geldt niet voor de plaatsing van zonnepanelen en zonneboilers, bovengrondse onderdelen van warmtepompen en airco’s;”.
```

### flemish-permit-free-acts-amendment-decree-2026-02-06 p-c31a0b43a5a54e9b870430c0 (context by lk-db306c74-cdbd-4750-8bbd-c4eb36f7c7b2, lk-fb7f3634-2929-4dc1-a733-20ca35877d34)

```text
In artikel 2.2 van hetzelfde besluit, gewijzigd bij de besluiten van de Vlaamse Regering van 17 januari 2014, 15 juli 2016 en 7 juni 2024, worden de volgende wijzigingen aangebracht:
1° in punt 1° wordt de zinsnede “artikel 2.1, 1° tot 5°” vervangen door de zinsnede “artikel 2.1, 1° tot en met 5°” en wordt de zinsnede “11° tot 14°” vervangen door de zinsnede “11° tot en met 14°”;
2° er wordt een punt 6° toegevoegd, dat luidt als volgt:
“6° de handelingen, vermeld in artikel 2.1, 2°, 2/1°, 3°, c) en d), van dit besluit, worden niet uitgevoerd:
a) in gebieden die erkend zijn als werelderfgoed of die in de bufferzone van het werelderfgoed liggen conform artikel 11 van de overeenkomst inzake de bescherming van het cultureel en natuurlijk erfgoed van de wereld, opgemaakt in Parijs op 16 november 1972;
b) aan gebouwen die opgenomen zijn in de vastgestelde inventaris van bouwkundig erfgoed, vermeld in artikel 4.1.1. van het Onroerenderfgoedbesluit van 16 mei 2014, maar die niet beschermd zijn.”.
```

### flemish-permit-free-acts-decree-2010-07-16 p-3709dc3476f70a80f8c7b245 (context by lk-dc8a2a02-aa06-4e78-a633-7ba36b355ddf)

```text
Art. 5.3.[1 Een [2 ...]2 omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor de plaatsing van constructies, in agrarisch gebied in de ruime zin als aan al de volgende voorwaarden voldaan is:
1° de constructies staan in functie van de professionele teelt van landbouwgewassen of van de professionele veeteelt;
2° het betreft geen gebouwen [4 ...]4;
3° de constructies worden opgericht binnen een straal van dertig meter van een hoofdzakelijk vergund of vergund geacht landbouwbedrijfsgebouw;
4° de van vergunning vrijgestelde constructies zijn niet groter dan 100 vierkante meter per goed;
5° de constructies liggen op minstens vijf meter van de zijdelingse en achterste perceelsgrenzen;
6° de constructies zijn niet hoger dan tien meter;
7° de constructies liggen niet voor de rooilijn;
8° de handelingen gaan niet gepaard met een ontbossing;
9° [3 ...]3.]1
----------
(1)<Ingevoegd bij BVR 2016-07-15/42, art. 16, 008; Inwerkingtreding : 29-09-2016>
(2)<BVR 2018-09-28/07, art. 12, 012; Inwerkingtreding : 22-11-2018>
(3)<BVR 2024-06-07/26, art. 11, 021; Inwerkingtreding : 24-08-2024>
(4)<BVR 2026-02-06/03, art. 11, 023; Inwerkingtreding : 01-03-2026>
HOOFDSTUK 6. - Groen
```

### flemish-permit-free-acts-decree-2010-07-16 p-a849d529521069655837167a (cited by lk-dc8a2a02-aa06-4e78-a633-7ba36b355ddf)

```text
Art. 6.1.Een [2 omgevingsvergunning voor stedenbouwkundige handelingen]2 is niet nodig voor :
1° het vellen van hoogstammige bomen, op voorwaarde dat aan al de volgende vereisten voldaan is :
a) ze maken geen deel uit van een bos;
b) ze liggen in een woongebied in de ruime zin, in een agrarisch gebied in de ruime zin of in een industriegebied in de ruime zin, en niet in een woonparkgebied;
c) ze liggen binnen een straal van maximaal 15 meter rondom de vergunde woning, de vergunde landbouwbedrijfswoning of landbouwbedrijfsgebouwen of de vergunde bedrijfswoning of bedrijfsgebouwen;
[3 d) ze liggen niet op openbaar domein;]3
2° het vellen van alleenstaande hoogstammige bomen of van enkele bomen in lijnverband omwille van acuut gevaar [5 voor gebouwen of voor derden door het risico op omvallen van de boom of bomen]5 en na voorafgaande schriftelijke instemming van [1 de burgemeester]1;
3° het vellen van hoogstammige bomen, gelegen op terreinen waarvoor een door de bevoegde overheid of bevoegde administratie(s) goedgekeurd beheersplan of beheersvisie bestaat op basis van de milieu- en natuurwetgeving, als het vellen van de hoogstammige bomen als activiteit in dat beheersplan of beheersvisie is opgenomen;
[1 4° het vellen van hoogstammige bomen die deel uitmaken van systemen voor grondgebruik waarbij de teelt van bomen wordt gecombineerd met landbouw op dezelfde grond, toegepast op een perceel landbouwgrond als vermeld in artikel 2, 12°, van het decreet van 22 december 2006 houdende inrichting van een gemeenschappelijke identificatie van landbouwers, exploitaties en landbouwgrond in het kader van het meststoffenbeleid en van het landbouwbeleid en waarvan de aanmelding via de verzamelaanvraag en het aanplanten van de bomen is gedaan na 1 juni 2012;
5° het vellen van hoogstammige bomen die geen deel uitmaken van een bos, door of op verzoek van de leidingbeheerder:
a) in de beschermde of voorbehouden zone aan weerszijden van bestaande ondergrondse vervoersinstallaties voor gas of vloeistof;
b) in de veiligheidsstrook van 25 meter aan weerszijden van bestaande bovengrondse hoogspanningslijnen;
c) in de veiligheidsstrook van vijf meter aan weerszijden van bestaande ondergrondse hoogspanningslijnen;
6° [4 het vellen van hoogstammige bomen die geen deel uitmaken van een bos, door of op verzoek van de spoorwegbeheerder, als de beplanting in strijd is met artikel 20 van de wet van 27 april 2018 op de politie van de spoorwegen]4;
7° het vellen van hoogstammige bomen die geen deel uitmaken van een bos, op openbaar domein, mits in de onmiddellijke omgeving in het eerstvolgende plantseizoen een heraanplanting gebeurt.]1
[4 In het eerste lid wordt verstaan onder hoogstammige boom: een boom die op een hoogte van één meter boven het maaiveld een stamomtrek van één meter heeft.]4
----------
(1)<BVR 2016-07-15/42, art. 17, 008; Inwerkingtreding : 29-09-2016>
(2)<BVR 2015-11-27/29, art. 671, 009; Inwerkingtreding : 23-02-2017>
(3)<BVR 2018-09-28/07, art. 13, 012; Inwerkingtreding : 22-11-2018>
```

### flemish-permit-free-acts-decree-2010-07-16 p-b230a92c460bcded3c909a33 (cited by lk-dc8a2a02-aa06-4e78-a633-7ba36b355ddf)

```text
(4)<BVR 2024-06-07/26, art. 12, 021; Inwerkingtreding : 24-08-2024>
(5)<BVR 2026-02-06/03, art. 12, 023; Inwerkingtreding : 01-03-2026>
```

### flemish-permit-free-acts-decree-2010-07-16 p-8a1a9646209826ab67b87e4e (context by lk-dc8a2a02-aa06-4e78-a633-7ba36b355ddf)

```text
Art. 6.2.[1 Een [2 omgevingsvergunning voor stedenbouwkundige handelingen]2 is niet nodig voor volgende handelingen:
1° [7 het aanleggen, vervangen of herinrichten van perceelsopritten, met inbegrip van de eventueel daarvoor strikt noodzakelijke overwelving of inbuizing van grachten met een maximum van één overwelving of inbuizing per goed of landbouwgoed. De lengte van de overwelving of inbuizing bedraagt maximaal tien meter, als de aanliggende weg een rijbaanbreedte heeft die kleiner is dan vier meter, en maximaal 7,50 meter in de andere gevallen. De overwelving of inbuizing heeft een minimale binnendiameter van 400 millimeter]7;]5
2° [5 ...]5 [6 het aanleggen [7 ...]7, openleggen, herprofileren of geheel of gedeeltelijk dempen van grachten, als de bodem van de gracht die wordt aangelegd niet dieper is dan 1,5 meter, gemeten vanaf het maaiveld. [7 ...]7;]6
3° het uitvoeren van reliëfwijzigingen van minder dan een meter [6 hoogte]6 [4 ...]4;
4° het plaatsen of herinrichten van kleinschalige toeristisch-recreatieve infrastructuur zoals zitbanken, picknicktafels, vuilbakken, fietsenrekken, speeltoestellen, infopanelen en infokiosken;
5° het plaatsen of herinrichten van kleinschalige faunavoorzieningen;
6° het aanleggen of herinrichten van infiltratie- of buffervoorzieningen met een maximale oppervlakte van 100 vierkante meter;
7° het aanleggen of herinrichten van poelen in functie van natuur- of landschapsbeheer met een maximale oppervlakte van 100 vierkante meter [6 ;]6
[6 8° het plaatsen of wijzigen van open afsluitingen.]6
De vrijstelling, vermeld in het eerste lid, geldt alleen voor handelingen ter uitvoering van:
1° een ingesteld landinrichtingsproject als vermeld in artikel 3.1.1 van het decreet van 28 maart 2014 betreffende de landinrichting;
2° een ingesteld natuurinrichtingsproject als vermeld in artikel 47 van het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu;
3° een vastgestelde inrichtingsnota als vermeld in artikel 4.2.1 van het decreet van 28 maart 2014 betreffende de landinrichting;
4° een project als vermeld in artikel 7.2.5 van het decreet van 28 maart 2014 betreffende de landinrichting;
5° een nuttig verklaarde ruilverkaveling met toepassing van artikel 11 van de wet van 22 juli 1970 op de ruilverkaveling van landeigendommen uit kracht van de wet;
6° een ingestelde gebruiksruil of daarop volgende ruilverkaveling met toepassing van artikel 2 van de wet van 12 juli 1976 houdende bijzondere maatregelen inzake ruilverkaveling van landeigendommen uit kracht van de wet bij de uitvoering van grote infrastructuurwerken;
7° een nuttig verklaarde ruilverkaveling met toepassing van artikel 14 van de wet van 10 januari 1978 houdende bijzondere maatregelen inzake ruilverkaveling van landeigendommen in der minne;
8° een goedgekeurd beheersplan op basis van artikel 43 van het Bosdecreet van 13 juni 1990;
9° een goedgekeurd beheersplan op basis van artikel 34 van het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu;
10° een goedgekeurd beheersplan zoals bedoeld in artikel 8.1.1. of artikel 8.1.3. van het Onroerenderfgoeddecreet van 12 juli 2013;]1
```

### flemish-permit-free-acts-decree-2010-07-16 p-d9a609972057f6d38647bd17 (context by lk-e13cab2c-e8ed-4448-8753-ad2bcf503c93)

```text
(1)<BVR 2023-05-12/17, art. 16, 020; Inwerkingtreding : 01-01-2024>
HOOFDSTUK 10. - Openbaar domein
```

### flemish-permit-free-acts-decree-2010-07-16 p-768bbeec3c015f9fc1e3feaf (cited by lk-e13cab2c-e8ed-4448-8753-ad2bcf503c93)

```text
Art. 10.Een [3 omgevingsvergunning voor stedenbouwkundige handelingen]3 is niet nodig voor de uitvoering van de volgende handelingen op openbaar domein of op een terrein dat na de handelingen tot het openbaar domein zal behoren :
1° de aanleg [4 ...]4 van verhardingen waarvan [5 de totale bijkomende oppervlakte van de voorgenomen ruimtelijk samen horende handelingen]5 [4 300]4 vierkante meter of minder bedraagt, met een reliëfwijziging van minder dan 50 cm;
2° [5 het geheel of gedeeltelijk wijzigen van een bestaande verharding. De vrijstelling geldt niet als de bestaande verharding een waterdoorlatend karakter heeft en vervangen wordt door een niet-waterdoorlatende verharding]5 ;
3° de aanleg van verhoogde kruispunten, verkeersdrempels en andere verkeersremmende ingrepen binnen de bestaande verhardingsbreedte;
4° gebruikelijke ondergrondse constructies en aansluitingen [2 , zoals installaties voor het transport of de distributie van drinkwater, [5 hemelwater,]5 afvalwater, elektriciteit, [4 aardgas, warmte- en koudenetleidingen en andere nutsvoorzieningen]4]2;
5° gebruikelijke aanhorigheden;
6° [6 de aanleg van overdekte fietsenstallingen met een totale maximale oppervlakte van 100 vierkante meter en een maximale hoogte van 5 meter, op voorwaarde dat het hemelwater dat erop valt, ter plaatse in de bodem infiltreert]6;
7° de ondergrondse aanhoging of uitdieping [5 of herprofilering tot een diepte of hoogte van 50 cm]5 van waterlichamen of de versteviging [6 of herprofilering]6 van oevers, [5 ...]5;
8° waterbeheersingswerkzaamheden die niet zonder acuut gevaar of schade kunnen worden uitgesteld, zoals het doorbreken van waterkeringen bij rechtstreeks overstromingsgevaar;
9° strand- en duinophogingen, strand- en duinverbredingen, het slopen van niet meer gebruikte strandhoofden;
10° de plaatsing van [6 ...]6 niet-overdekte terrassen bij horecazaken;
11° kleinschalige faunavoorzieningen langs wegen, spoorwegen en waterlopen;
[2 12° de plaatsing van glasbollen, kledingcontainers en andere boven- of ondergrondse houders voor de selectieve verzameling en ophaling van afval, als de gezamenlijke oppervlakte kleiner is dan twintig vierkante meter.]2
[5 13° de plaatsing van elektrische laadinfrastructuur, met uitzondering van gebouwen;
14° de plaatsing van stuwen en andere maatregelen die de snelheid van het afstromende water remmen in onbevaarbare waterlopen en grachten in opdracht van of na goedkeuring of machtiging van de waterloopbeheerder]5
[6 15° de plaatsing van zonnepanelen en aanhorigheden ervan op openbaar domein door, in opdracht van of met toestemming van de wegbeheerder in de berm of op het talud van autosnelwegen of spoorwegen, op minder dan dertig meter van de grens van de wegverharding of de spoorrail. Deze vrijstelling geldt niet in ruimtelijk kwetsbaar gebied;
16° de vervanging van bruggen, tunnels en vergelijkbare constructies door kennelijk dezelfde constructies om veiligheidsredenen of om de draagkracht te verhogen]6.
----------
(1)<BVR 2010-11-26/06, art. 1, 002; Inwerkingtreding : 01-12-2010>
(2)<BVR 2016-07-15/42, art. 27, 008; Inwerkingtreding : 29-09-2016>
```

### flemish-permit-free-acts-decree-2010-07-16 p-d8980cd901f08830c10c119d (cited by lk-e13cab2c-e8ed-4448-8753-ad2bcf503c93)

```text
(3)<BVR 2015-11-27/29, art. 682, 009; Inwerkingtreding : 23-02-2017>
(4)<BVR 2018-09-28/07, art. 21, 012; Inwerkingtreding : 22-11-2018>
(5)<BVR 2024-06-07/26, art. 17, 021; Inwerkingtreding : 01-01-2025>
(6)<BVR 2026-02-06/03, art. 20, 023; Inwerkingtreding : 01-03-2026>
HOOFDSTUK 11. - Algemeen belang
```

### flemish-permit-free-acts-decree-2010-07-16 p-5b36c2d9b6f1ccd35642071a (context by lk-e13cab2c-e8ed-4448-8753-ad2bcf503c93)

```text
Art. 11.1.Een [1 omgevingsvergunning voor stedenbouwkundige handelingen]1 is niet nodig voor door de overheid of in opdracht van de overheid geplaatste kleinschalige technische infrastructuur, om gegevens over gezondheids-, milieu- of veiligheidsaspecten te verzamelen of bekend te maken.
[2 Een omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor technische constructies van algemeen belang als aan al de volgende voorwaarden voldaan is:
1° de maximale hoogte is beperkt tot vijf meter boven het maaiveld;
2° het maximale bovengrondse volume is beperkt tot:
a) dertig kubieke meter op privaat domein. De vrijstelling geldt niet in gebieden die erkend zijn als werelderfgoed of die in de bufferzone van het werelderfgoed liggen conform artikel 11 van de overeenkomst inzake de bescherming van het cultureel en natuurlijk erfgoed van de wereld, opgemaakt in Parijs op 16 november 1972 en wanneer de constructie zich op minder dan 30 meter bevindt van gebouwen die opgenomen zijn in de vastgestelde inventaris van bouwkundig erfgoed, vermeld in artikel 4.1.1. van het Onroerenderfgoedbesluit van 16 mei 2014, maar die niet beschermd zijn;
b) zestig kubieke meter op openbaar domein.]2
----------
(1)<BVR 2015-11-27/29, art. 683, 009; Inwerkingtreding : 23-02-2017>
(2)<BVR 2026-02-06/03, art. 21, 023; Inwerkingtreding : 01-03-2026>
```

### flemish-permit-free-acts-decree-2010-07-16 p-b591c00fb6064d6904de20ae (context by lk-ee178905-8769-4ce3-8812-a3e4156cf2e5)

```text
Art. 6.3.[1 Een [2 ...]2 omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor het louter door uitgraving aanleggen van een veedrinkpoel [3 of poel voor amfibieën]3 met een maximale oppervlakte van 100 vierkante meter.]1
----------
(1)<Ingevoegd bij BVR 2016-07-15/42, art. 19, 008; Inwerkingtreding : 29-09-2016>
(2)<BVR 2018-09-28/07, art. 15, 012; Inwerkingtreding : 22-11-2018>
(3)<BVR 2026-02-06/03, art. 14, 023; Inwerkingtreding : 01-03-2026>
HOOFDSTUK 7. - Tijdelijke handelingen
```

### flemish-permit-free-acts-decree-2010-07-16 p-ed5e1ae7866cf652e1b9ccb1 (cited by lk-ee178905-8769-4ce3-8812-a3e4156cf2e5)

```text
Art. 7.1.[1 Een omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor tijdelijke handelingen die nodig zijn om vergunde handelingen, meldingsplichtige handelingen waarvan akte is genomen of van vergunning vrijgestelde handelingen uit te voeren als die tijdelijke handelingen plaatsvinden op openbaar domein, op het goed of binnen de [2 werk- en werfstrook]2 die afgebakend is in de omgevingsvergunning voor stedenbouwkundige handelingen of in de meldingsakte. [2 De tijdelijke handelingen worden ongedaan gemaakt binnen de dertig dagen na het einde der werken]2 .
Een omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor de tijdelijke plaatsing van verplaatsbare constructies tijdens de uitvoering van vergunde verbouwingen of herbouwingen van gebouwen, meldingsplichtige verbouwingen of herbouwingen waarvan akte is genomen of van vergunning vrijgestelde [3 of niet vergunningsplichtige]3 verbouwingen als aan al de volgende voorwaarden is voldaan :
1° de constructies worden gebruikt om functies in onder te brengen die door de uitvoering van de handelingen niet meer kunnen plaatsvinden in de te verbouwen of herbouwen gebouwen;
2° de constructies worden niet langer dan twee jaar geplaatst in geval van vergunde of meldingsplichtige verbouwingen of herbouwingen en niet langer dan een jaar in geval van verbouwingen die vrijgesteld zijn van vergunning [3 of niet vergunningsplichtig zijn]3;
3° de maximale hoogte is beperkt tot 3,5 meter;
4° bij plaatsing op een goed dat niet tot het openbaar domein behoort, wordt de constructie op minimaal twee meter afstand van de zijdelingse en van de achterste perceelsgrens geplaatst;
5° de constructies worden verwijderd binnen dertig dagen nadat de verbouwde of herbouwde gebouwen in gebruik zijn genomen.]1
----------
(1)<BVR 2018-09-28/07, art. 16, 012; Inwerkingtreding : 22-11-2018>
(2)<BVR 2024-06-07/26, art. 14, 021; Inwerkingtreding : 24-08-2024>
(3)<BVR 2026-02-06/03, art. 15, 023; Inwerkingtreding : 01-03-2026>
```

### flemish-permit-free-acts-decree-2010-07-16 p-d99b55289ffa103f47c16146 (context by lk-ee178905-8769-4ce3-8812-a3e4156cf2e5)

```text
Art. 7.2.[1 Een [3 omgevingsvergunning voor stedenbouwkundige handelingen]3 is niet nodig voor de tijdelijke plaatsing van constructies, met uitzondering van publiciteitsinrichtingen, op voorwaarde dat aan de volgende voorwaarden voldaan is :
1° [2 op hetzelfde goed wordt een maximale duur van vier periodes van dertig aaneengesloten dagen per kalenderjaar niet overschreden. Op de eerste dag van de plaatsing van de constructie begint de periode van dertig dagen te lopen, ongeacht of de constructie de volle dertig dagen geplaatst blijft. De periodes van dertig dagen kunnen aaneengesloten zijn, maar overlappen elkaar niet;]2
2° de plaatsing gebeurt niet in een ruimtelijk kwetsbaar gebied, met uitzondering van parkgebied;
3° de constructies brengen de verwezenlijking van de algemene bestemming van het gebied niet in het gedrang;
4° de plaatsing gaat niet gepaard met een ontbossing, een wijziging van vegetatie of kleine landschapselementen, een aanmerkelijke reliëfwijziging of een wijziging van waterlichamen.]1
----------
(1)<BVR 2014-01-17/15, art. 7, 004; Inwerkingtreding : 28-02-2014>
(2)<BVR 2016-07-15/42, art. 21, 008; Inwerkingtreding : 29-09-2016>
(3)<BVR 2015-11-27/29, art. 674, 009; Inwerkingtreding : 23-02-2017>
```

### flemish-permit-free-acts-decree-2010-07-16-codex p-97c99f2d51ddf382ce7f4ba4 (context by lk-ee178905-8769-4ce3-8812-a3e4156cf2e5)

```text
Een omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor het louter door uitgraving aanleggen van een veedrinkpoel of poel voor amfibieën met een maximale oppervlakte van 100 vierkante meter.
```

### flemish-permit-free-acts-decree-2010-07-16-codex p-18dc736d0ae7d5a619e93129 (cited by lk-ee178905-8769-4ce3-8812-a3e4156cf2e5)

```text
Een omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor tijdelijke handelingen die nodig zijn om vergunde handelingen, meldingsplichtige handelingen waarvan akte is genomen of van vergunning vrijgestelde of niet vergunningsplichtige handelingen uit te voeren als die tijdelijke handelingen plaatsvinden op openbaar domein, op het goed of binnen de werk- en werfstrook die afgebakend is in de omgevingsvergunning voor stedenbouwkundige handelingen of in de meldingsakte. De tijdelijke handelingen worden ongedaan gemaakt binnen de dertig dagen na het einde der werken.
Een omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor de tijdelijke plaatsing van verplaatsbare constructies tijdens de uitvoering van vergunde verbouwingen of herbouwingen van gebouwen, meldingsplichtige verbouwingen of herbouwingen waarvan akte is genomen of van vergunning vrijgestelde of niet vergunningsplichtige verbouwingen als aan al de volgende voorwaarden is voldaan :
1° de constructies worden gebruikt om functies in onder te brengen die door de uitvoering van de handelingen niet meer kunnen plaatsvinden in de te verbouwen of herbouwen gebouwen;
2° de constructies worden niet langer dan twee jaar geplaatst in geval van vergunde of meldingsplichtige verbouwingen of herbouwingen en niet langer dan een jaar in geval van verbouwingen die vrijgesteld zijn van vergunning of niet vergunningsplichtig zijn;
3° de maximale hoogte is beperkt tot 3,5 meter;
4° bij plaatsing op een goed dat niet tot het openbaar domein behoort, wordt de constructie op minimaal twee meter afstand van de zijdelingse en van de achterste perceelsgrens geplaatst;
5° de constructies worden verwijderd binnen dertig dagen nadat de verbouwde of herbouwde gebouwen in gebruik zijn genomen.
```

### flemish-permit-free-acts-decree-2010-07-16-codex p-b541768d2287376dc4b720b1 (context by lk-ee178905-8769-4ce3-8812-a3e4156cf2e5)

```text
Een omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor de herinrichting van de volgende al dan niet omheinde terreinen, als er geen overdekte constructies, groter dan 100 vierkante meter of gebouwen, groter dan 40 vierkante meter opgericht worden en als de herinrichting eigen is aan de functie van het terrein :
1° openbare begraafplaatsen,
2° openbare parken, openbare groenzones en publiek toegankelijke dierentuinen;
3° al dan niet openbare terreinen voor recreatie;
4° openbaar spoorwegdomein, als het aantal sporen niet vermeerderd wordt of als het om de herinrichting van sporen binnen bestaande spoorbundels gaat;
4°/1 openbare carpoolparkings, park-and-ride parkings en Hoppinpunten;
5° sportterreinen;
6° terreinen voor waterzuivering, met inbegrip van de installaties;
7° terreinen met ondergrondse of bovengrondse installaties voor de productie, het transport en de distributie van drinkwater, elektriciteit of aardgas;
8° luchthavens als de start- of landingsbaan niet gewijzigd wordt.
9° dienstenzones langs autosnelwegen.
```

### flemish-permit-free-acts-amendment-decree-2026-02-06 p-0f2de4a9febfdadfb096ade4 (context by lk-ee178905-8769-4ce3-8812-a3e4156cf2e5)

```text
In artikel 6.3 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 15 juli 2016 en gewijzigd bij het besluit van de Vlaamse Regering van 28 september 2018, worden tussen het woord “veedrinkpoel” en de woorden “met een” de woorden “of poel voor amfibieën” ingevoegd.
```

### flemish-permit-free-acts-amendment-decree-2026-02-06 p-f3dd292e2fedd6f569638292 (cited by lk-ee178905-8769-4ce3-8812-a3e4156cf2e5)

```text
In artikel 7.1 van hetzelfde besluit, vervangen bij het besluit van de Vlaamse Regering van 28 september 2018 en gewijzigd bij het besluit van de Vlaamse Regering van 7 juni 2024, worden de volgende wijzigingen aangebracht:
1° in het eerste lid worden tussen de woorden “van vergunning vrijgestelde” en het woord “handelingen” de woorden “of niet vergunningsplichtige“ ingevoegd;
2° in het tweede lid worden tussen de woorden “van vergunning vrijgestelde” en het woord “verbouwingen” de woorden “of niet vergunningsplichtige“ ingevoegd;
3° in het tweede lid, 2°, worden na de woorden “vrijgesteld zijn van vergunning” de woorden “of niet vergunningsplichtig zijn“ ingevoegd.
```

### flemish-permit-free-acts-amendment-decree-2026-02-06 p-c76b5aa119c5162bef01dd2b (context by lk-ee178905-8769-4ce3-8812-a3e4156cf2e5)

```text
In artikel 8.1 van hetzelfde besluit, gewijzigd bij de besluiten van de Vlaamse Regering van 27 november 2015, 17 juli 2016 en 7 juni 2024, worden de volgende wijzigingen aangebracht:
1° in de aanhef worden de woorden “geen gebouwen” vervangen door de woorden “geen overdekte constructies, groter dan 100 vierkante meter of gebouwen, groter dan 40 vierkante meter”;
2° punt 4° wordt vervangen door wat volgt:
“4° openbaar spoorwegdomein, als het aantal sporen niet vermeerderd wordt of als het om de herinrichting van sporen binnen bestaande spoorbundels gaat;“.
```

### flemish-permit-free-acts-decree-2010-07-16 p-02e7896b6eaeed592ba5f2ea (context by lk-f2644987-b68c-4ce4-8c21-9baede56723d)

```text
Art. 12.3.[1 Een omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor de plaatsing van allerlei installaties met betrekking tot zend- en ontvangstinstallaties voor telecommunicatie als voldaan is aan al de volgende voorwaarden :
1° het betreft geen gebouwen of delen van gebouwen;
2° de plaatsing gebeurt op daken;
3° de hoogte van de installaties op elk punt boven de dakrand is kleiner dan de afstand tot de dakrand of tot minstens één van de in een bepaalde richting gelegen dakranden van het gebouw en de aangrenzende gebouwen;
4° de maximale hoogte van de installaties is beperkt tot vijf meter boven de dakrand van het dak waarop de installaties zich bevinden.]1
----------
(1)<BVR 2018-09-28/07, art. 25, 012; Inwerkingtreding : 22-11-2018>
```

### flemish-permit-free-acts-decree-2010-07-16 p-6fa19445bfbc2db0c1c94161 (cited by lk-f2644987-b68c-4ce4-8c21-9baede56723d)

```text
Art. 12.4.[1 Een [2 ...]2 omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor de plaatsing van communicatiekabels, leidingen en bijbehorende aanhorigheden zoals aansluitdozen aan de buitenkant van bestaande gebouwen, in de kleur van de gevel of in een neutrale, onopvallende kleur, als de installatie niet boven het gebouw of de constructie uitsteekt.]1
[2 Een omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor de plaatsing van ondergrondse technische installaties en van ondergrondse leidingen en communicatiekabels naar zend- en ontvangstinstallaties voor telecommunicatie.]2
[3 Een omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor de uitbouw van glasvezelnetwerken, met uitzondering van de oprichting van gebouwen.]3
----------
(1)<Ingevoegd bij BVR 2016-07-15/42, art. 31, 008; Inwerkingtreding : 29-09-2016>
(2)<BVR 2018-09-28/07, art. 26, 012; Inwerkingtreding : 22-11-2018>
(3)<BVR 2026-02-06/03, art. 23, 023; Inwerkingtreding : 01-03-2026>
HOOFDSTUK 12/1. [1 Diverse vrijstellingen]1
----------
(1)<BVR 2024-06-07/26, art. 19, 021; Inwerkingtreding : 24-08-2024>
```

### flemish-permit-free-acts-decree-2010-07-16 p-e419a703d7502fac7bf3f467 (context by lk-f2644987-b68c-4ce4-8c21-9baede56723d)

```text
Art. 12/1.1.[1 Een [2 ...]2 omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor reliëfwijzigingen als aan al de volgende voorwaarden is voldaan:
1° het terrein ligt niet in [3 een van de volgende gebieden:
a) een gebied dat ruimtelijk kwetsbaar is;
b) een gebied dat erosiegevoelig is;
c) een gebied dat aangeduid is in bijlage IV of V bij het besluit van de Vlaamse Regering van 20 juli 2006 tot vaststelling van nadere regels voor de toepassing van de watertoets, tot aanwijzing van de adviesinstanties en tot vaststelling van nadere regels voor de adviesprocedure bij de watertoets, vermeld in artikel 1.3.1.1 van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018]3;
2° [2 de aard van het terrein kan wijzigen, maar de functie van het terrein wijzigt niet;]2
3° [4 het totale volume van de reliëfwijziging is kleiner dan dertig kubieke meter per goed als het in totaliteit een uitdieping betreft en kleiner dan vijf kubieke meter per goed als het in totaliteit een ophoging betreft]4;
4° de hoogte of diepte van de reliëfwijziging is op elk punt kleiner dan een halve meter;
5° de reliëfwijziging strekt niet tot het geheel of gedeeltelijk dempen van grachten of waterlopen.]1
[4 Een omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor de aanleg van een bovengrondse infiltratievoorziening waarin het hemelwater op natuurlijke wijze infiltreert, als aan al volgende voorwaarden is voldaan:
1° de diepte van de reliëfwijziging is op elk punt kleiner dan 70 centimeter;
2° de afmetingen van de infiltratievoorziening zijn afgestemd op de afwaterende oppervlakte.]4
----------
(1)<Ingevoegd bij BVR 2016-07-15/42, art. 32, 008; Inwerkingtreding : 29-09-2016>
(2)<BVR 2018-09-28/07, art. 27, 012; Inwerkingtreding : 22-11-2018>
(3)<BVR 2022-11-25/07, art. 21, 018; Inwerkingtreding : 01-01-2023>
(4)<BVR 2026-02-06/03, art. 24, 023; Inwerkingtreding : 01-03-2026>
```

### flemish-permit-free-acts-decree-2010-07-16 p-965aafa027f24637f6687283 (cited by lk-fb7f3634-2929-4dc1-a733-20ca35877d34)

```text
12° de voorlopige opslag van afvalstoffen op hun plaats van productie, indien dit gebeurt in functie van een georganiseerde regelmatige afvoer van de afvalstoffen;
13° de plaatsing van glasbollen, kledingcontainers en andere boven- of ondergrondse houders voor de selectieve verzameling en ophaling van afval, voor zover de gezamenlijke oppervlakte kleiner is dan twintig vierkante meter;
14° de plaatsing van elektrische laadpalen.]1
----------
(1)<BVR 2016-07-15/42, art. 8, 008; Inwerkingtreding : 29-09-2016>
(2)<BVR 2015-11-27/29, art. 667, 009; Inwerkingtreding : 23-02-2017>
(3)<BVR 2021-05-07/18, art. 39, 016; Inwerkingtreding : 08-07-2021>
(4)<BVR 2023-02-10/14, art. 14, 019; Inwerkingtreding : 02-10-2023>
(5)<BVR 2024-06-07/26, art. 5, 021; Inwerkingtreding : 24-08-2024>
(6)<BVR 2026-02-06/03, art. 4, 023; Inwerkingtreding : 01-03-2026>
(7)<BVR 2026-07-10/20, art. 15, 024; Inwerkingtreding : 05-09-2026>
```

### flemish-permit-free-acts-decree-2010-07-16 p-c05ab76186f3e24bedc530ce (cited by lk-fb7f3634-2929-4dc1-a733-20ca35877d34)

```text
Art. 3.2.De vrijstelling, vermeld in artikel 3.1, geldt enkel als de handelingen voldoen aan de volgende voorwaarden :
1° [2 de handelingen, vermeld in [4 artikel 3.1, 1° tot en met 5°]4 en [3 7° /2 tot en met 13°]3, worden volledig uitgevoerd binnen een straal van 30 meter van [3 het betrokken hoofdzakelijk]3 vergund of vergund geacht gebouw;]2
2° er wordt geen vergunningsplichtige functiewijziging uitgevoerd.
3° [2 ...]2;
[4 4° de handelingen, vermeld in artikel 3.1, 2°, 2/1°, 3°, c) en d), van dit besluit, worden niet uitgevoerd:
a) in gebieden die erkend zijn als werelderfgoed of die in de bufferzone van het werelderfgoed liggen conform artikel 11 van de overeenkomst inzake de bescherming van het cultureel en natuurlijk erfgoed van de wereld, opgemaakt in Parijs op 16 november 1972;
b) voor gebouwen die opgenomen zijn in de vastgestelde inventaris van bouwkundig erfgoed, vermeld in artikel 4.1.1. van het Onroerenderfgoedbesluit van 16 mei 2014, maar niet beschermd zijn]4.
----------
(1)<BVR 2015-02-27/14, art. 7, 006; Inwerkingtreding : 01-05-2015>
(2)<BVR 2016-07-15/42, art. 9, 008; Inwerkingtreding : 29-09-2016>
(3)<BVR 2024-06-07/26, art. 6, 021; Inwerkingtreding : 24-08-2024>
(4)<BVR 2026-02-06/03, art. 5, 023; Inwerkingtreding : 01-03-2026>
HOOFDSTUK 4. - Handelingen in industriegebied
```

### flemish-permit-free-acts-decree-2010-07-16 p-236bb62c07b42eac8ea5d508 (context by lk-fb7f3634-2929-4dc1-a733-20ca35877d34)

```text
Art. 4.1.[1 [2 Een omgevingsvergunning voor stedenbouwkundige handelingen]2 is niet nodig voor de plaatsing van constructies als aan al de volgende voorwaarden voldaan is:
1° het betreft geen gebouwen of verhardingen;
2° de constructies staan in functie van de bestaande industrie en bedrijvigheid;
3° de constructies worden opgericht binnen een straal van:
a) vijftig meter van [3 het betrokken hoofdzakelijk]3 vergund of vergund geacht gebouw [3 of de betrokken hoofdzakelijk]3 vergund of vergund geachte verharding als ze liggen binnen een afgebakend zeehavengebied;
b) dertig meter van [3 de betrokken hoofdzakelijk]3 vergund of vergund geacht gebouw in overige gebieden;
4° de constructies zijn niet hoger dan:
a) twintig meter als ze liggen binnen een afgebakend zeehavengebied;
b) tien meter in overige gebieden;
5° [4 de totale oppervlakte van de van vergunning vrijgestelde constructies is niet groter dan:
a) 300 vierkante meter per projectzone als de constructies binnen een afgebakend zeehavengebied liggen;
b) 200 vierkante meter per projectzone in andere gebieden dan de gebieden vermeld in punt a)]4;
6° de constructies liggen op minstens:
a) dertig meter van een woongebied in de ruime zin en van een ruimtelijk kwetsbaar gebied, niet zijnde parkgebied;
b) vijf meter van alle perceelsgrenzen;
7° de bereikbaarheid voor hulpdienstvoertuigen met inbegrip van brandweerwagens mag niet verminderd worden;
8° er is voldaan aan de bepalingen van artikel 4.4.]1
----------
(1)<BVR 2016-07-15/42, art. 10, 008; Inwerkingtreding : 29-09-2016>
(2)<BVR 2015-11-27/29, art. 668, 009; Inwerkingtreding : 23-02-2017>
```

### flemish-permit-free-acts-amendment-decree-2026-02-06 p-5bdd3ceba6c2aa7471c5fa5c (cited by lk-fb7f3634-2929-4dc1-a733-20ca35877d34)

```text
In artikel 3.1 van hetzelfde besluit, gewijzigd bij de besluiten van de Vlaamse Regering van 15 juli 2016, 27 november 2015 en 7 juni 2023, worden de volgende wijzigingen aangebracht:
1° punt 2° wordt vervangen door wat volgt:
“2° handelingen aan gevels en daken, zonder de energieprestatie van het gebouw te verslechteren en zonder het fysiek bouwvolume te wijzigen;”;
2° punt 2/1° wordt vervangen door wat volgt:
“2/1° het aanbrengen van isolatie, met inbegrip van de gebruikelijke afwerking ervan, aan de buitenzijde van gevels en daken tot een maximum van 26 centimeter, voor zover de rooilijn niet overschreden wordt;”;
3° punt 3° wordt vervangen door wat volgt:
“3° zonnepanelen of zonneboilers die aan een van de volgende voorwaarden voldoen:
a) ze zijn geplaatst op een plat dak, tot maximaal 1 meter boven de dakrand;
b) ze zijn geïntegreerd in of op het hellende dakvlak;
c) ze zijn bevestigd op een gevel, met een totale maximale oppervlakte van vier vierkante meter per gevel;
d) ze zijn bevestigd aan een balkonafsluiting;”;
4° punt 4° wordt vervangen door wat volgt:
“4° binnenverbouwingen;”;
5° in punt 7/2° wordt de zinsnede “in een voortuin, een zijtuin en een achtertuin of op een zij- en achtergevel” vervangen door de zinsnede “in de tuin, op een gevel of op een plat dak”;
6° in punt 8° wordt de zinsnede “vermeld in punt 8°/1” vervangen door de zinsnede “vermeld in artikel 12/1.3 van dit besluit”;
7° punt 8°/1 wordt opgeheven;
8° aan punt 10° wordt de volgende zin toegevoegd: “Deze vrijstelling geldt niet voor de plaatsing van zonnepanelen en zonneboilers, bovengrondse onderdelen van warmtepompen en airco’s;”.
```

### flemish-permit-free-acts-amendment-decree-2026-02-06 p-96fa612104af220317177dd4 (context by lk-fb7f3634-2929-4dc1-a733-20ca35877d34)

```text
In artikel 3.2 van hetzelfde besluit, gewijzigd bij de besluiten van de Vlaamse Regering van 15 juli 2016 en 7 juni 2024, worden de volgende wijzigingen aangebracht:
1° in punt 1° wordt de zinsnede “artikel 3.1, 1° tot 5°” vervangen door de zinsnede “artikel 3.1, 1° tot en met 5°”;
2° er wordt een punt 4° toegevoegd, dat luidt als volgt:
“4° de handelingen, vermeld in artikel 3.1, 2°, 2/1°, 3°, c) en d), van dit besluit, worden niet uitgevoerd:
a) in gebieden die erkend zijn als werelderfgoed of die in de bufferzone van het werelderfgoed liggen conform artikel 11 van de overeenkomst inzake de bescherming van het cultureel en natuurlijk erfgoed van de wereld, opgemaakt in Parijs op 16 november 1972;
b) voor gebouwen die opgenomen zijn in de vastgestelde inventaris van bouwkundig erfgoed, vermeld in artikel 4.1.1. van het Onroerenderfgoedbesluit van 16 mei 2014, maar niet beschermd zijn.”.
```

### flemish-permit-free-acts-decree-2010-07-16-codex p-e07906a3f54ffa68effa23da (context by lk-fb7f3634-2929-4dc1-a733-20ca35877d34)

```text
13° het plaatsen van één verplaatsbare inrichting die voor bewoning kan worden gebruikt, zoals één woonwagen, kampeerwagen of tent, niet zichtbaar vanaf de openbare weg, zonder er effectief te wonen.
14° gebruikelijke technische constructies aan of op een woning, op voorwaarde dat ze niet meer dan drie meter boven de nok van de woning uitsteken. Deze vrijstelling geldt niet voor de plaatsing van zonnepanelen en zonneboilers, bovengrondse onderdelen van warmtepompen en airco’s;
15° de plaatsing van elektrische laadpalen;
16° de plaatsing van glasbollen, kledingcontainers en andere boven- of ondergrondse houders voor de selectieve verzameling en ophaling van afval, voor zover de gezamenlijke oppervlakte kleiner is dan tien vierkante meter.
```

### flemish-permit-free-acts-decree-2010-07-16-codex p-8d5a02cd361ce32266e5d129 (cited by lk-fb7f3634-2929-4dc1-a733-20ca35877d34)

```text
Een omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor de volgende handelingen in, aan en bij hoofdzakelijk vergunde of vergund geachte gebouwen, die geen woningen zijn :
1° gebruikelijke ondergrondse constructies, tenzij die strijdig zijn met een goedgekeurd rooilijnplan, een in een goedgekeurd rooilijnplan opgenomen achteruitbouwstrook of een goedgekeurd onteigeningsplan;
2° handelingen aan gevels en daken, zonder de energieprestatie van het gebouw te verslechteren en zonder het fysiek bouwvolume te wijzigen. Als de handelingen gepaard gaan met stabiliteitswerken geldt de vrijstelling alleen als een architect wordt aangesteld voor het ontwerp en de controle van de handelingen;
2/1° het aanbrengen van isolatie, met inbegrip van de gebruikelijke afwerking ervan, aan de buitenzijde van gevels en daken tot een maximum van 26 centimeter, voor zover de rooilijn niet overschreden wordt;
3° zonnepanelen of zonneboilers die aan een van de volgende voorwaarden voldoen:
a) ze zijn geplaatst op een plat dak, tot maximaal 1 meter boven de dakrand;
b) ze zijn geïntegreerd in of op het hellende dakvlak;
c) ze zijn bevestigd op een gevel, met een totale maximale oppervlakte van vier vierkante meter per gevel;
d) ze zijn bevestigd aan een balkonafsluiting;
4° binnenverbouwingen. Als de handelingen gepaard gaan met stabiliteitswerken geldt de vrijstelling alleen als een architect wordt aangesteld voor het ontwerp en de controle van de handelingen;
5° afsluitingen tot een hoogte van twee meter in de zijtuin en achtertuin;
6° toegangspoorten en open afsluitingen tot een hoogte van twee meter;
7° gesloten afsluitingen tot een hoogte van 1 meter in de voortuin;
7° /1. open afsluitingen en toegangspoorten tot een hoogte van drie meter in een afgebakend zeehavengebied;
7°/2 de plaatsing van bovengrondse onderdelen van warmtepompen en airco’s in de tuin, op een gevel of op een plat dak, ingeplant tot op twee meter van de perceelsgrens of tot tegen een bestaande scheidingsmuur;
8° de plaatsing in de voortuin van de strikt noodzakelijke toegang tot en oprit naar het gebouw, voor zover het hemelwater dat erop valt, niet wordt afgevoerd van het eigen terrein. Deze vrijstelling van vergunningsplicht geldt niet voor het overwelven of inbuizen van grachten en waterlopen, behalve de overwelving of inbuizing van een baangracht, vermeld in artikel 12/1.3 van dit besluit;
8°/1 ...;
9° de plaatsing van seizoensgebonden, niet-overdekte terrassen bij horecazaken.
10° gebruikelijke technische constructies aan of op een gebouw, op voorwaarde dat ze niet meer dan drie meter boven de nok van het gebouw uitsteken. Deze vrijstelling geldt niet voor de plaatsing van zonnepanelen en zonneboilers, bovengrondse onderdelen van warmtepompen en airco’s;
11° de plaatsing van allerhande kleine tuinconstructies zoals tuinornamenten, brievenbussen en barbecues;
```

### flemish-permit-free-acts-decree-2010-07-16-codex p-548eb1b5e1b68b3381633efa (context by lk-fb7f3634-2929-4dc1-a733-20ca35877d34)

```text
12° de voorlopige opslag van afvalstoffen op hun plaats van productie, indien dit gebeurt in functie van een georganiseerde regelmatige afvoer van de afvalstoffen;
13° de plaatsing van glasbollen, kledingcontainers en andere boven- of ondergrondse houders voor de selectieve verzameling en ophaling van afval, voor zover de gezamenlijke oppervlakte kleiner is dan twintig vierkante meter;
14° de plaatsing van elektrische laadpalen.
```

### flemish-permit-free-acts-decree-2010-07-16-codex p-282d3c3c88d03d495aee7d84 (context by lk-fb7f3634-2929-4dc1-a733-20ca35877d34)

```text
Een omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor reliëfwijzigingen als aan al de volgende voorwaarden is voldaan:
1° het terrein ligt niet in een van de volgende gebieden:
a) een gebied dat ruimtelijk kwetsbaar is;
b) een gebied dat erosiegevoelig is;
c) een gebied dat aangeduid is in bijlage IV of V bij het besluit van de Vlaamse Regering van 20 juli 2006 tot vaststelling van nadere regels voor de toepassing van de watertoets, tot aanwijzing van de adviesinstanties en tot vaststelling van nadere regels voor de adviesprocedure bij de watertoets, vermeld in artikel 1.3.1.1 van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018;
2° de aard van het terrein kan wijzigen, maar de functie van het terrein wijzigt niet;
3° het totale volume van de reliëfwijziging is kleiner dan dertig kubieke meter per goed als het in totaliteit een uitdieping betreft en kleiner dan vijf kubieke meter per goed als het in totaliteit een ophoging betreft;
4° de hoogte of diepte van de reliëfwijziging is op elk punt kleiner dan een halve meter;
5° de reliëfwijziging strekt niet tot het geheel of gedeeltelijk dempen van grachten of waterlopen.
Een omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor de aanleg van een bovengrondse infiltratievoorziening waarin het hemelwater op natuurlijke wijze infiltreert, als aan al volgende voorwaarden is voldaan:
1° de diepte van de reliëfwijziging is op elk punt kleiner dan 70 centimeter;
2° de afmetingen van de infiltratievoorziening zijn afgestemd op de afwaterende oppervlakte.
```

### flemish-permit-free-acts-decree-2010-07-16-codex p-87f1f7e6dcb8792edc331cd0 (cited by lk-fb7f3634-2929-4dc1-a733-20ca35877d34)

```text
Een omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor het aanbrengen van maximaal één overwelving of inbuizing van een baangracht per goed. De lengte van de overwelving of inbuizing bedraagt maximaal vijf meter. De overwelving of inbuizing heeft een minimale binnendiameter van 400 millimeter. De lengtebeperking geldt niet als de overwelving gebeurt ten behoeve van de aanleg van vrijliggende fietspaden.
```

### flemish-permit-free-acts-decree-2010-07-16-codex p-9d3de627036248ed2e9a810b (context by lk-fb7f3634-2929-4dc1-a733-20ca35877d34)

```text
Een omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor het plaatsen van jachtkansels voor zover aan een van volgende voorwaarden voldaan:
1° plaatsing buiten woongebied;
2° plaatsing op minstens 500 meter verwijderd van een verspreide of geclusterde bewoning buiten woongebied.
```

