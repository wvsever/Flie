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
  "seconds": 11.0,
  "detail": "run by the remote factory executor at b40ed1645ffffe8c8c3891666b1b59d0bce761c5"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.5,
  "detail": "run by the remote factory executor at b40ed1645ffffe8c8c3891666b1b59d0bce761c5"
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

## lk-0a464e13-6212-443b-8cd3-58c3f3e4acf6

- inputSha256: `6babffc3aad9aa94e0a4567f6a8dac0ad5dafc5741220d1a5b296fb05cc5b30a`
- dependencyDigests: `{}`
- passages: flemish-permit-government-decree-2015/p-ed25387492a0db7a5762c33f (context), flemish-permit-government-decree-2015/p-2b681742a2407e5906a34ac3 (cited), flemish-permit-government-decree-2015/p-e499fb7844a1d9e1358d3ab5 (context), flemish-permit-government-decree-2015/p-14dd7f0f1d4bebac9eccb7e6 (context), flemish-permit-government-decree-2015/p-50c712c7cc8b3b606782bc73 (cited), flemish-permit-government-decree-2015/p-c9dac7b64a108cafb7d30ed5 (context), flemish-permit-government-decree-2015/p-e2b0b9764399c6c94effe22f (context), flemish-permit-government-decree-2015/p-ca4f905921452ab2c51a4dc9 (cited)

```json
{"schemaVersion":"1.1.0","id":"lk-0a464e13-6212-443b-8cd3-58c3f3e4acf6","kind":"reference","title":"Flemish Environmental Permit Government Decree 2015, art. 35, § 3 (version from 1 December 2025) and art. 37, § 14 (version from 20 September 2024): the Flemish heritage agency gives advice on permit applications concerning land in provisionally or definitively protected archaeological sites, monuments, cultural-historical landscapes or townscapes (including transition zones), on listed cases in heritage landscapes, on goods on the world heritage list and parcels in its buffer zone (within 100 m, or beyond 100 m for constructions of more than 15 m), and on classified installations in or at protected heritage; on appeal raising grounds about that advice, the Flemish Heritage Commission advises","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-permit-government-decree-2015","passageId":"p-2b681742a2407e5906a34ac3","versionId":"1533853","versionStart":"2025-12-01","quote":"§ 3. Het agentschap van het beleidsdomein Omgeving dat belast is met de uitvoering van het beleid inzake onroerend erfgoed verleent advies als het voorwerp van de vergunningsaanvraag betrekking heeft op :\n1° gronden die liggen in een voorlopig of definitief beschermde archeologische site, een voorlopig of definitief beschermd monument, een voorlopig of definitief beschermd cultuurhistorisch landschap of een voorlopig of definitief beschermd stads- of dorpsgezicht, in voorkomend geval met inbegrip van de overgangszones, vermeld in het Onroerenderfgoeddecreet van 12 juli 2013;"},{"id":"e2","sourceId":"flemish-permit-government-decree-2015","passageId":"p-2b681742a2407e5906a34ac3","versionId":"1533853","versionStart":"2025-12-01","quote":"2° percelen in erfgoedlandschappen in de volgende gevallen :\na) bij percelen in gemengd openruimtegebied met cultuurhistorische waarde;\nb) bij het optrekken of plaatsen van een constructie in agrarisch gebied in de ruime zin of in ruimtelijk kwetsbaar gebied;\nc) bij aanmerkelijke reliëfwijzigingen, het aanleggen of wijzigen van recreatieve terreinen of het gewoonlijk gebruiken, aanleggen of inrichten van een grond als vermeld in artikel 4.2.1, 5°, van de VCRO;"},{"id":"e3","sourceId":"flemish-permit-government-decree-2015","passageId":"p-2b681742a2407e5906a34ac3","versionId":"1533853","versionStart":"2025-12-01","quote":"3° goederen die erkend zijn als werelderfgoed of die in de bufferzone van het werelderfgoed liggen conform artikel 11 van de overeenkomst inzake de bescherming van het cultureel en natuurlijk erfgoed van de wereld, opgemaakt in Parijs op 16 november 1972, in de volgende gevallen :\na) als de goederen voorkomen op de lijst van het werelderfgoed;\nb) als de percelen in de bufferzone, zoals goedgekeurd door het UNESCO-werelderfgoedcomité, op minder dan honderd meter van het werelderfgoed liggen;\nc) als de percelen in de bufferzone, zoals goedgekeurd door het UNESCO-werelderfgoedcomité, op meer dan honderd meter van het werelderfgoed liggen, waarbij de constructie een hoogte van meer dan vijftien meter heeft of bereikt."},{"id":"e4","sourceId":"flemish-permit-government-decree-2015","passageId":"p-2b681742a2407e5906a34ac3","versionId":"1533853","versionStart":"2025-12-01","quote":"In afwijking van het eerste lid wordt het advies verleend door de Vlaamse Commissie Onroerend Erfgoed als een beroep middelen opwerpt over het advies van het agentschap, vermeld in het eerste lid, of over de behandeling van dat advies door de overheid, bevoegd in eerste administratieve aanleg."},{"id":"e5","sourceId":"flemish-permit-government-decree-2015","passageId":"p-50c712c7cc8b3b606782bc73","versionId":"1516687","versionStart":"2024-09-20","quote":"§ 14. Het agentschap van het beleidsdomein Omgeving dat belast is met de uitvoering van het beleid inzake onroerend erfgoed verleent advies over vergunningsaanvragen die betrekking hebben op ingedeelde inrichtingen of activiteiten in of aan een voorlopig of definitief beschermde archeologische site, een voorlopig of definitief beschermd monument, een voorlopig of definitief beschermd cultuurhistorisch landschap of een voorlopig of definitief beschermd stads- of dorpsgezicht, in voorkomend geval met inbegrip van de overgangszones, vermeld in het Onroerenderfgoeddecreet van 12 juli 2013."},{"id":"e6","sourceId":"flemish-permit-government-decree-2015","passageId":"p-ca4f905921452ab2c51a4dc9","versionId":"1533853","versionStart":"2025-12-01","quote":"§ 1. Over vergunningsaanvragen of beroepen die betrekking hebben op het uitvoeren van vergunningsplichtige stedenbouwkundige handelingen of op het verkavelen van gronden wordt advies verleend door de instanties en in de gevallen vermeld in dit artikel."}],"actor":{"text":"The Flemish agency responsible for immovable heritage policy, as advisory body in the environmental permit procedure.","evidenceIds":["e1","e5"]},"action":{"text":"Gives advice on permit applications concerning protected heritage, heritage landscapes and world heritage, for urban-planning works or parcelling of land (art. 35, §§ 1 and 3) and classified installations (art. 37, § 14).","evidenceIds":["e6","e1","e2","e3","e5"]},"conditions":[{"text":"Urban-planning works or parcelling (art. 35, § 3): land lying in a provisionally or definitively protected archaeological site, monument, cultural-historical landscape or town or village view, including transition zones under the Immovable Heritage Decree of 12 July 2013. Classified installations or activities (art. 37, § 14): in or at (in of aan) such protected heritage.","evidenceIds":["e1","e5"]},{"text":"Parcels in heritage landscapes: in mixed open-space areas with cultural-historical value; constructions in agricultural or spatially vulnerable areas; significant relief changes, recreational grounds or habitual land use under VCRO art. 4.2.1, 5°.","evidenceIds":["e2"]}],"exceptions":[{"text":"On appeal raising grounds about the agency's advice or its handling, the Flemish Heritage Commission (Vlaamse Commissie Onroerend Erfgoed) gives the advice instead.","evidenceIds":["e4"]}],"quantities":[{"text":"World heritage: advice for goods on the world heritage list; in the buffer zone, for parcels within 100 m of the world heritage, and beyond 100 m only where the construction has or reaches a height of more than 15 m.","evidenceIds":["e3"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Flemish Government decree of 27 November 2015 implementing the Environmental Permit Decree of 25 April 2014 (SHA-256 e59bf004…); art. 35 is shown in its version from 1 December 2025 and art. 37 in its version from 20 September 2024. Whether that text is still the version in force on 9 December 2026, and any later amendment, was not verified.","This is an advisory competence of an authority, not a duty of the contractor; whether a given site is protected was not checked. Separate heritage permissions (toelatingen) under the Immovable Heritage Decree were not examined.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-554d663e-8b4d-455a-8365-baf03cd53cee

- inputSha256: `91795cad2cf4ad332e5d3757f34cda709841cf8647e439623db5d4871801c64a`
- dependencyDigests: `{"lk-706711d3-e828-4e53-9730-a88642876483": "faadd40d3606390895a5b8486f92368a07bbb505475f0a8a69e38734502a0499"}`
- passages: flemish-vlarebo-2007/p-1dcc6a7498e57c4cd9aaf0db (context), flemish-vlarebo-2007/p-25f01f101b82cc522e5f68f3 (cited), flemish-vlarebo-2007/p-063c3a200428a00c97dc32d5 (context), flemish-vlarebo-2007/p-48c01337e07fd6fc22e13b6d (cited), flemish-vlarebo-2007/p-8aa9def2dcd80669b66cd5f3 (cited), flemish-vlarebo-2007/p-295fd8943f03fcd11670796f (context), flemish-vlarebo-2007/p-ce9a0cd053a5a723b2a4cfb2 (context), flemish-vlarebo-2007/p-2d72bfa64d923795dc21819e (cited), flemish-vlarebo-2007/p-e3e00eb355a6fcd537cf0338 (context), flemish-vlarebo-2007/p-a37bd0d900424041353bf417 (context), flemish-vlarebo-2007/p-f80ce151c8ea2359416d4352 (cited), flemish-vlarebo-2007/p-66cf8286c6f6643e76f6267d (context), flemish-vlarebo-2007/p-6fb322968c4e242d4c43e1da (context)

```json
{"schemaVersion":"1.2.0","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"authorityType":"LEGISLATION","id":"lk-554d663e-8b4d-455a-8365-baf03cd53cee","kind":"obligation","title":"VLAREBO art. 200, second paragraph (version from 23 January 2025): for works for which no technical report is required and whose soil transport is reported under art. 173/1, § 1, second paragraph, the works contractor reports the quantity of soil materials delivered to the recognised soil management organisation after the works are carried out","evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-25f01f101b82cc522e5f68f3","versionId":"1520657","versionStart":"2025-01-23","quote":"Na de uitvoering van de werken meldt de uitvoerder van de werken de hoeveelheid geleverde bodemmaterialen aan de erkende bodembeheerorganisatie."},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-25f01f101b82cc522e5f68f3","versionId":"1520657","versionStart":"2025-01-23","quote":"Voor de start van het transport, vermeld in artikel artikel 173/1, §1, tweede lid, meldt de uitvoerder van de werken het transport van de bodemmaterialen aan de erkende bodembeheerorganisatie."},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-8aa9def2dcd80669b66cd5f3","versionId":"1356545","versionStart":"2019-04-01","quote":"Voor de werken waarvoor geen technisch verslag moet worden opgemaakt, wordt het transport van de bodemmaterialen gemeld aan de erkende bodembeheerorganisatie conform de procedure, vermeld in artikel 200."},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-2d72bfa64d923795dc21819e","versionId":"1494947","versionStart":"2024-09-01","quote":"uitvoerder van de werken : de natuurlijke persoon of rechtspersoon die de werken uitvoert in opdracht en voor rekening van de initiatiefnemer van de werken;"},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-f80ce151c8ea2359416d4352","versionId":"1356530","versionStart":"2019-04-01","quote":"De bepalingen van dit hoofdstuk regelen de traceerbaarheid en het gebruik van bodemmaterialen in de volgende toepassingen"},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-48c01337e07fd6fc22e13b6d","versionId":"1356544","versionStart":"2019-04-01","quote":"Voor het gebruik van bodemmaterialen als bodem en voor het gebruik van bodemmaterialen voor bouwkundig bodemgebruik en in een vormvast product wordt een technisch verslag opgemaakt en worden een grondverzettoelating en een bodembeheerrapport uitgereikt, behalve in de volgende gevallen"}],"actor":{"text":"Works contractor (uitvoerder van de werken: the natural or legal person carrying out the works on the instructions and for the account of the initiator of the works, art. 158, 10°).","evidenceIds":["e1","e4"]},"action":{"text":"Reports the quantity of soil materials delivered to the recognised soil management organisation.","evidenceIds":["e1"]},"conditions":[{"text":"Works for which no technical report has to be drawn up (art. 173 exemptions), whose soil transport is reported under the art. 200 procedure (art. 173/1, § 1, second paragraph, first sentence; art. 200, first paragraph).","evidenceIds":["e3","e2","e6"]},{"text":"Scope: chapter on the traceability and use of soil materials as soil, for structural soil use or in a form-stable product (art. 159).","evidenceIds":["e5"]}],"timing":[{"text":"After the works are carried out; no number of days is set.","evidenceIds":["e1"]}],"limitations":["Text read in the archived Codex Vlaanderen consolidation of VLAREBO (flemish-vlarebo-2007): art. 173/1 version 1356545 from 1 April 2019, open-ended; art. 173 version 1356544 and art. 159 version 1356530 from 1 April 2019; art. 158 version 1494947 from 1 September 2024; art. 190 version 1356563 from 1 April 2019; art. 200 version 1520657 from 23 January 2025. No later or future version of these articles is archived; the archived Flemish government decree of 16 October 2026 (Chapter 5) amends VLAREBO arts. 62, 135, 137, 140, 155 and inserts 157/1-157/2, not these articles. The Codex consolidation is a reading aid; the Belgian Official Gazette was not checked.","Not stated in the text and unknown: whether the art. 173/1, § 2 derogation, which says that transport with vehicles or vehicle combinations with a maximum authorised mass below 3.5 tonnes need not be reported ('het transport ... niet worden gemeld'), also lifts this after-works quantity report; whether the art. 173/1, § 3 mutual-agreement form for organised regular removal (utility works, grondbrij) also covers it; and whether 'delivered' (geleverde) refers to the quantity reported before transport or to each place of destination. Flie must not treat the quantity report as waived on either ground. The pre-transport report is held in lk-706711d3-e828-4e53-9730-a88642876483.","The text sets no form, channel or number of days; any OVAM or soil management organisation tool is guidance.","Codes of good practice and OVAM or soil-management-organisation procedures and forms are guidance and were not used as law. VLAREBO enforcement and sanctions (Environmental Code/DABM) are outside this record.","LR5 improvement 2026-12-16: split from lk-95e03745-0c58-414b-b8a6-e524e0963574, which blind Opus final review run-lr5-opus-w19-g3-fa (package lp-0d77897d31fc26dc446cf73b) found joined two art. 200 duties with different triggers and timing: the report before the transport starts (first paragraph) and the report of the quantity delivered after the works (second paragraph); review -fb passed the record. This record holds only the after-works report of the quantity delivered (art. 200, second paragraph). Quotations re-checked against VLAREBO arts. 173/1 (version 1356545) and 200 (version 1520657).","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice, no executable rule, eligibility determination or government submission."],"relationships":[{"type":"SPLIT_FROM","target":"lk-95e03745-0c58-414b-b8a6-e524e0963574","evidenceIds":["e1"],"note":"Atomic successor: the after-works report of the quantity of soil materials delivered (art. 200, second paragraph)."},{"type":"DEPENDS_ON","target":"lk-706711d3-e828-4e53-9730-a88642876483","evidenceIds":["e2","e3"],"note":"The quantity report closes the art. 200 procedure whose pre-transport report is held in the target record."}]}
```

## lk-706711d3-e828-4e53-9730-a88642876483

- inputSha256: `faadd40d3606390895a5b8486f92368a07bbb505475f0a8a69e38734502a0499`
- dependencyDigests: `{"lk-3b97731e-7026-40a6-a1c5-6492fec690fe": "6d0a655178e2a8690a6b57a26f2bf366e45353c93632fab4fff6de02d06a477f"}`
- passages: flemish-vlarebo-2007/p-48c01337e07fd6fc22e13b6d (cited), flemish-vlarebo-2007/p-8aa9def2dcd80669b66cd5f3 (cited), flemish-vlarebo-2007/p-295fd8943f03fcd11670796f (cited), flemish-vlarebo-2007/p-1dcc6a7498e57c4cd9aaf0db (context), flemish-vlarebo-2007/p-25f01f101b82cc522e5f68f3 (cited), flemish-vlarebo-2007/p-063c3a200428a00c97dc32d5 (context), flemish-vlarebo-2007/p-dcf381ee159f8c2e0a5c57d3 (cited), flemish-vlarebo-2007/p-b7b5d8f93331c28ffc46611f (context), flemish-vlarebo-2007/p-ce9a0cd053a5a723b2a4cfb2 (context), flemish-vlarebo-2007/p-2d72bfa64d923795dc21819e (cited), flemish-vlarebo-2007/p-e3e00eb355a6fcd537cf0338 (context), flemish-vlarebo-2007/p-a37bd0d900424041353bf417 (context), flemish-vlarebo-2007/p-f80ce151c8ea2359416d4352 (cited), flemish-vlarebo-2007/p-66cf8286c6f6643e76f6267d (context), flemish-vlarebo-2007/p-6fb322968c4e242d4c43e1da (context)

```json
{"schemaVersion":"1.2.0","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"authorityType":"LEGISLATION","id":"lk-706711d3-e828-4e53-9730-a88642876483","kind":"obligation","title":"VLAREBO art. 173/1, § 1, second paragraph, first sentence and art. 200, first paragraph (version from 23 January 2025): for works for which no technical report is required, the works contractor reports the transport of the soil materials to the recognised soil management organisation before the transport starts, with six data items; not for vehicles below 3.5 tonnes","evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-8aa9def2dcd80669b66cd5f3","versionId":"1356545","versionStart":"2019-04-01","quote":"Voor de werken waarvoor geen technisch verslag moet worden opgemaakt, wordt het transport van de bodemmaterialen gemeld aan de erkende bodembeheerorganisatie conform de procedure, vermeld in artikel 200."},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-25f01f101b82cc522e5f68f3","versionId":"1520657","versionStart":"2025-01-23","quote":"Voor de start van het transport, vermeld in artikel artikel 173/1, §1, tweede lid, meldt de uitvoerder van de werken het transport van de bodemmaterialen aan de erkende bodembeheerorganisatie."},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-25f01f101b82cc522e5f68f3","versionId":"1520657","versionStart":"2025-01-23","quote":"De melding bevat al de volgende gegevens :"},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-25f01f101b82cc522e5f68f3","versionId":"1520657","versionStart":"2025-01-23","quote":"6° de totale hoeveelheid bodemmaterialen waarop de melding betrekking heeft."},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-295fd8943f03fcd11670796f","versionId":"1356545","versionStart":"2019-04-01","quote":"§ 2. In afwijking van paragraaf 1 moet het transport met voertuigen of voertuigcombinaties met een maximaal toegelaten massa van minder dan 3,5 ton niet worden gemeld aan de erkende bodembeheerorganisatie."},{"id":"e7","sourceId":"flemish-vlarebo-2007","passageId":"p-dcf381ee159f8c2e0a5c57d3","versionId":"1356545","versionStart":"2019-04-01","quote":"§ 3. Voor de georganiseerde regelmatige afvoer naar een vaste vergunde inrichting van bodemmaterialen, afkomstig van werken aan nutsvoorzieningen, kan de melding gedaan worden in de vorm van een onderlinge overeenkomst met de erkende bodembeheerorganisatie."},{"id":"e8","sourceId":"flemish-vlarebo-2007","passageId":"p-dcf381ee159f8c2e0a5c57d3","versionId":"1356545","versionStart":"2019-04-01","quote":"Voor de georganiseerde regelmatige afvoer van grondbrij kan de melding gedaan worden in de vorm van een onderlinge overeenkomst met de erkende bodembeheerorganisatie."},{"id":"e9","sourceId":"flemish-vlarebo-2007","passageId":"p-2d72bfa64d923795dc21819e","versionId":"1494947","versionStart":"2024-09-01","quote":"uitvoerder van de werken : de natuurlijke persoon of rechtspersoon die de werken uitvoert in opdracht en voor rekening van de initiatiefnemer van de werken;"},{"id":"e10","sourceId":"flemish-vlarebo-2007","passageId":"p-f80ce151c8ea2359416d4352","versionId":"1356530","versionStart":"2019-04-01","quote":"De bepalingen van dit hoofdstuk regelen de traceerbaarheid en het gebruik van bodemmaterialen in de volgende toepassingen"},{"id":"e11","sourceId":"flemish-vlarebo-2007","passageId":"p-48c01337e07fd6fc22e13b6d","versionId":"1356544","versionStart":"2019-04-01","quote":"Voor het gebruik van bodemmaterialen als bodem en voor het gebruik van bodemmaterialen voor bouwkundig bodemgebruik en in een vormvast product wordt een technisch verslag opgemaakt en worden een grondverzettoelating en een bodembeheerrapport uitgereikt, behalve in de volgende gevallen"}],"actor":{"text":"Works contractor (uitvoerder van de werken: the natural or legal person carrying out the works on the instructions and for the account of the initiator of the works, art. 158, 10°).","evidenceIds":["e2","e9"]},"action":{"text":"Before the transport starts, reports the transport of the soil materials to the recognised soil management organisation; the report contains the identity of the works contractor and of the carrier, the transport date, the place of origin, the place of destination and the total quantity of soil materials it concerns (art. 200, first paragraph, 1° to 6°).","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"No technical report has to be drawn up for the works (art. 173 exemptions).","evidenceIds":["e1","e11"]},{"text":"Scope: Chapter on the traceability and use of soil materials as soil, for structural soil use or in a form-stable product (art. 159).","evidenceIds":["e10"]}],"exceptions":[{"text":"No report is required for transport with vehicles or vehicle combinations with a maximum authorised mass below 3.5 tonnes (art. 173/1, § 2; also stated in lk-48235cfe-0cfa-4ec2-9f3a-1ff48d43ab1a).","evidenceIds":["e6"]},{"text":"Alternative form: for organised regular removal of soil materials from utility works to a fixed permitted installation, and for organised regular removal of grondbrij, the report may take the form of a mutual agreement with the recognised soil management organisation (art. 173/1, § 3).","evidenceIds":["e7","e8"]}],"timing":[{"text":"Before the start of the transport; no number of days is set.","evidenceIds":["e2"]}],"limitations":["Text read in the archived Codex Vlaanderen consolidation of VLAREBO (flemish-vlarebo-2007): art. 173/1 version 1356545 from 1 April 2019, open-ended; art. 173 version 1356544 and art. 159 version 1356530 from 1 April 2019; art. 158 version 1494947 from 1 September 2024; art. 190 version 1356563 from 1 April 2019; art. 200 version 1520657 from 23 January 2025. No later or future version of these articles is archived; the archived Flemish government decree of 16 October 2026 (Chapter 5) amends VLAREBO arts. 62, 135, 137, 140, 155 and inserts 157/1-157/2, not these articles. The Codex consolidation is a reading aid; the Belgian Official Gazette was not checked.","Art. 200 lists six data items (1° to 6°); only the opening words and item 6° are quoted, the others are paraphrased in the action. The text sets no form or channel; any OVAM or soil management organisation tool is guidance. The after-works report of the quantity delivered (art. 200, second paragraph) is held in lk-554d663e-8b4d-455a-8365-baf03cd53cee. The duty to hold the client's (bouwheer's) declaration that no technical report is required (art. 173/1, § 1, second paragraph, second sentence) is not restated here.","Codes of good practice and OVAM or soil-management-organisation procedures and forms are guidance and were not used as law. VLAREBO enforcement and sanctions (Environmental Code/DABM) are outside this record.","History: this content was first split in LR5 from lk-b67ab916-1801-4bd7-96ef-af0e6af87eb7 into lk-95e03745-0c58-414b-b8a6-e524e0963574, which is now split again.","LR5 improvement 2026-12-16: split from lk-95e03745-0c58-414b-b8a6-e524e0963574, which blind Opus final review run-lr5-opus-w19-g3-fa (package lp-0d77897d31fc26dc446cf73b) found joined two art. 200 duties with different triggers and timing: the report before the transport starts (first paragraph) and the report of the quantity delivered after the works (second paragraph); review -fb passed the record. This record holds only the pre-transport report of art. 173/1, § 1, second paragraph, first sentence and art. 200, first paragraph, with the § 2 vehicle-mass exception and the § 3 mutual-agreement form. Quotations re-checked against VLAREBO arts. 173/1 (version 1356545) and 200 (version 1520657).","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice, no executable rule, eligibility determination or government submission."],"relationships":[{"type":"SPLIT_FROM","target":"lk-95e03745-0c58-414b-b8a6-e524e0963574","evidenceIds":["e1","e2"],"note":"Atomic successor: the pre-transport report (art. 173/1, § 1, second paragraph, first sentence, with art. 200, first paragraph)."},{"type":"DEPENDS_ON","target":"lk-3b97731e-7026-40a6-a1c5-6492fec690fe","evidenceIds":["e1","e11"],"note":"Whether a technical report is required follows from art. 173, stated in that record."}]}
```

## lk-8a600daa-36c3-4f97-9be4-e180f6b4565d

- inputSha256: `3d35efa3772ae134a27736399c18fa041a451a16c013ab83dda470e8948610b6`
- dependencyDigests: `{"lk-3b97731e-7026-40a6-a1c5-6492fec690fe": "6d0a655178e2a8690a6b57a26f2bf366e45353c93632fab4fff6de02d06a477f", "lk-7dd97d76-f1f8-4b9c-a011-489dba4a243c": "2a238cca83b64ba37c48d5b5d8b74b90835b345e4e40ffea7662b76675eded66"}`
- passages: flemish-vlarebo-2007/p-48c01337e07fd6fc22e13b6d (cited), flemish-vlarebo-2007/p-8aa9def2dcd80669b66cd5f3 (cited), flemish-vlarebo-2007/p-295fd8943f03fcd11670796f (cited), flemish-vlarebo-2007/p-c291e6e0fa839e4a512a9b43 (context), flemish-vlarebo-2007/p-fcd344d321691957008896b5 (cited), flemish-vlarebo-2007/p-e5e98eef7c06a9d9ab5010b8 (context), flemish-vlarebo-2007/p-dcf381ee159f8c2e0a5c57d3 (cited), flemish-vlarebo-2007/p-b7b5d8f93331c28ffc46611f (context), flemish-vlarebo-2007/p-a37bd0d900424041353bf417 (context), flemish-vlarebo-2007/p-f80ce151c8ea2359416d4352 (cited), flemish-vlarebo-2007/p-66cf8286c6f6643e76f6267d (context), flemish-vlarebo-2007/p-6fb322968c4e242d4c43e1da (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8a600daa-36c3-4f97-9be4-e180f6b4565d","kind":"obligation","title":"VLAREBO art. 173/1, § 1, first paragraph: transport report under art. 190, § 2 where the technical report is drawn up after the works","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-8aa9def2dcd80669b66cd5f3","versionId":"1356545","versionStart":"2019-04-01","quote":"§ 1. Voor de werken waarvoor een technisch verslag moet worden opgemaakt, maar waarbij dat technisch verslag pas na de uitvoering van de werken in een tussentijdse opslagplaats, een grondreinigingscentrum of een inrichting voor de opslag en behandeling van bagger- en ruimingsspecie wordt opgemaakt, wordt het transport van de bodemmaterialen gemeld aan de erkende bodembeheerorganisatie conform de procedure, vermeld in artikel 190, § 2, eerste lid."},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-fcd344d321691957008896b5","versionId":"1356563","versionStart":"2019-04-01","quote":"Voor de werken waarvoor een technisch verslag moet worden opgemaakt, wordt het transport naar een tussentijdse opslagplaats, een grondreinigingscentrum of een inrichting voor de opslag en behandeling van bagger- en ruimingsspecie gemeld aan de erkende bodembeheerorganisatie."},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-295fd8943f03fcd11670796f","versionId":"1356545","versionStart":"2019-04-01","quote":"§ 2. In afwijking van paragraaf 1 moet het transport met voertuigen of voertuigcombinaties met een maximaal toegelaten massa van minder dan 3,5 ton niet worden gemeld aan de erkende bodembeheerorganisatie."},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-dcf381ee159f8c2e0a5c57d3","versionId":"1356545","versionStart":"2019-04-01","quote":"§ 3. Voor de georganiseerde regelmatige afvoer naar een vaste vergunde inrichting van bodemmaterialen, afkomstig van werken aan nutsvoorzieningen, kan de melding gedaan worden in de vorm van een onderlinge overeenkomst met de erkende bodembeheerorganisatie."},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-dcf381ee159f8c2e0a5c57d3","versionId":"1356545","versionStart":"2019-04-01","quote":"Voor de georganiseerde regelmatige afvoer van grondbrij kan de melding gedaan worden in de vorm van een onderlinge overeenkomst met de erkende bodembeheerorganisatie."},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-f80ce151c8ea2359416d4352","versionId":"1356530","versionStart":"2019-04-01","quote":"De bepalingen van dit hoofdstuk regelen de traceerbaarheid en het gebruik van bodemmaterialen in de volgende toepassingen"},{"id":"e7","sourceId":"flemish-vlarebo-2007","passageId":"p-48c01337e07fd6fc22e13b6d","versionId":"1356544","versionStart":"2019-04-01","quote":"Voor het gebruik van bodemmaterialen als bodem en voor het gebruik van bodemmaterialen voor bouwkundig bodemgebruik en in een vormvast product wordt een technisch verslag opgemaakt en worden een grondverzettoelating en een bodembeheerrapport uitgereikt, behalve in de volgende gevallen"}],"actor":{"text":"Not named: art. 173/1, § 1, first paragraph and art. 190, § 2 use the passive voice ('wordt ... gemeld') and do not say who reports; the report must identify the works contractor and the carrier (art. 190, § 2).","evidenceIds":["e1","e2"]},"action":{"text":"Report the transport of the soil materials to the recognised soil management organisation following the procedure of art. 190, § 2, first paragraph.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The works require a technical report under art. 173 (none of its exemptions applies), but the technical report is drawn up only after the works, in an intermediate storage site, a soil-cleaning centre or an installation for the storage and treatment of dredging and clearance sediment.","evidenceIds":["e1","e7"]},{"text":"Scope: Chapter on the traceability and use of soil materials as soil, for structural soil use or in a form-stable product (art. 159).","evidenceIds":["e6"]}],"exceptions":[{"text":"No report is required for transport with vehicles or vehicle combinations with a maximum authorised mass below 3.5 tonnes (art. 173/1, § 2; also stated in lk-48235cfe-0cfa-4ec2-9f3a-1ff48d43ab1a).","evidenceIds":["e3"]},{"text":"Alternative form: for organised regular removal of soil materials from utility works to a fixed permitted installation, and for organised regular removal of grondbrij, the report may take the form of a mutual agreement with the recognised soil management organisation (art. 173/1, § 3).","evidenceIds":["e4","e5"]}],"limitations":["Split in LR5 from lk-b67ab916-1801-4bd7-96ef-af0e6af87eb7.","LR5 improvement 2026-12-16: split from the compound record lk-b67ab916-1801-4bd7-96ef-af0e6af87eb7, which two blind Opus initial reviews (run-lr5-opus-w19-c4c2-a and -b, package lp-c4c26a36f17ed1d901e77ee0) found to bundle the art. 173/1 transport-report routes with the separate duty to hold the client's declaration (reviewer b: MAJOR ATOMICITY; reviewer a: MINOR). This record states the art. 173/1, § 1, first-paragraph route (art. 190, § 2), with the § 2 vehicle-mass exception and the § 3 mutual-agreement form. Quotations re-checked against the archived text; the original keeps its text and history.","The data the report must contain (art. 190, § 2, first paragraph) are in lk-7dd97d76-f1f8-4b9c-a011-489dba4a243c and the receiving facility's own receipt report (art. 190, § 2, second paragraph) is in lk-dbc794ce-892f-4161-85cc-04ae8c833f57; neither is restated here. Both succeed the retired record lk-a204d28f-32f4-4e43-bb2c-32ca19b62b2d (split).","Text read in the archived Codex Vlaanderen consolidation of VLAREBO (flemish-vlarebo-2007): art. 173/1 version 1356545 from 1 April 2019, open-ended; art. 173 version 1356544 and art. 159 version 1356530 from 1 April 2019; art. 158 version 1494947 from 1 September 2024; art. 190 version 1356563 from 1 April 2019; art. 200 version 1520657 from 23 January 2025. No later or future version of these articles is archived; the archived Flemish government decree of 16 October 2026 (Chapter 5) amends VLAREBO arts. 62, 135, 137, 140, 155 and inserts 157/1-157/2, not these articles. The Codex consolidation is a reading aid; the Belgian Official Gazette was not checked.","Codes of good practice and OVAM or soil-management-organisation procedures and forms are guidance and were not used as law. VLAREBO enforcement and sanctions (Environmental Code/DABM) are outside this record.","LR5 improvement 2026-12-16: the DEPENDS_ON link and the text pointed at lk-a204d28f-32f4-4e43-bb2c-32ca19b62b2d, a retired SPLIT record (orchestrator graph finding DEPENDENCY_ON_INACTIVE); retargeted to lk-7dd97d76-f1f8-4b9c-a011-489dba4a243c, which states the art. 190, § 2, first-paragraph procedure that art. 173/1, § 1 names. Art. 173/1 and art. 190 were re-checked against the archived text; no other change.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-b67ab916-1801-4bd7-96ef-af0e6af87eb7","evidenceIds":["e1"],"note":"Atomic successor: art. 173/1, § 1, first paragraph (transport report under art. 190, § 2 where the technical report is drawn up after the works)."},{"type":"DEPENDS_ON","target":"lk-7dd97d76-f1f8-4b9c-a011-489dba4a243c","evidenceIds":["e1","e2"],"note":"Art. 173/1, § 1 refers to the reporting procedure of art. 190, § 2, first paragraph (transport report and its seven data items), stated in that record."},{"type":"DEPENDS_ON","target":"lk-3b97731e-7026-40a6-a1c5-6492fec690fe","evidenceIds":["e1","e7"],"note":"Whether a technical report must be drawn up follows from art. 173, stated in that record."}]}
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

### flemish-permit-government-decree-2015 p-ed25387492a0db7a5762c33f (context by lk-0a464e13-6212-443b-8cd3-58c3f3e4acf6)

```text
§ 2. De afdeling RO, bevoegd voor de omgevingsvergunning, verleent advies als het advies van de POVC of van de GOVC moet worden gevraagd.
De afdeling RO, bevoegd voor de omgevingsvergunning, kan subadviezen inwinnen van iedere dienst, instelling of organisatie die activiteiten ontwikkelt op het vlak van energie, leefmilieu, waterbeleid, landinrichting, natuurbehoud, ruimtelijke ordening, veiligheid of mobiliteit.
Tenzij het anders is bepaald in de adviesvraag, verlenen de instanties, vermeld in het tweede lid, het subadvies binnen een vervaltermijn van twintig dagen.
De vervaltermijn, vermeld in het derde lid, gaat in op de dag na de dag van ontvangst van de subadviesvraag.
Het tweede tot het vierde lid zijn niet van toepassing als de instanties, vermeld in het tweede lid, in het kader van de vergunningsaanvraag of het beroep over een eigen adviesbevoegdheid op het vlak van ruimtelijke ordening beschikken.
```

### flemish-permit-government-decree-2015 p-2b681742a2407e5906a34ac3 (cited by lk-0a464e13-6212-443b-8cd3-58c3f3e4acf6)

```text
§ 3. Het agentschap van het beleidsdomein Omgeving dat belast is met de uitvoering van het beleid inzake onroerend erfgoed verleent advies als het voorwerp van de vergunningsaanvraag betrekking heeft op :
1° gronden die liggen in een voorlopig of definitief beschermde archeologische site, een voorlopig of definitief beschermd monument, een voorlopig of definitief beschermd cultuurhistorisch landschap of een voorlopig of definitief beschermd stads- of dorpsgezicht, in voorkomend geval met inbegrip van de overgangszones, vermeld in het Onroerenderfgoeddecreet van 12 juli 2013;
2° percelen in erfgoedlandschappen in de volgende gevallen :
a) bij percelen in gemengd openruimtegebied met cultuurhistorische waarde;
b) bij het optrekken of plaatsen van een constructie in agrarisch gebied in de ruime zin of in ruimtelijk kwetsbaar gebied;
c) bij aanmerkelijke reliëfwijzigingen, het aanleggen of wijzigen van recreatieve terreinen of het gewoonlijk gebruiken, aanleggen of inrichten van een grond als vermeld in artikel 4.2.1, 5°, van de VCRO;
3° goederen die erkend zijn als werelderfgoed of die in de bufferzone van het werelderfgoed liggen conform artikel 11 van de overeenkomst inzake de bescherming van het cultureel en natuurlijk erfgoed van de wereld, opgemaakt in Parijs op 16 november 1972, in de volgende gevallen :
a) als de goederen voorkomen op de lijst van het werelderfgoed;
b) als de percelen in de bufferzone, zoals goedgekeurd door het UNESCO-werelderfgoedcomité, op minder dan honderd meter van het werelderfgoed liggen;
c) als de percelen in de bufferzone, zoals goedgekeurd door het UNESCO-werelderfgoedcomité, op meer dan honderd meter van het werelderfgoed liggen, waarbij de constructie een hoogte van meer dan vijftien meter heeft of bereikt.
In afwijking van het eerste lid wordt het advies verleend door de Vlaamse Commissie Onroerend Erfgoed als een beroep middelen opwerpt over het advies van het agentschap, vermeld in het eerste lid, of over de behandeling van dat advies door de overheid, bevoegd in eerste administratieve aanleg.
```

### flemish-permit-government-decree-2015 p-e499fb7844a1d9e1358d3ab5 (context by lk-0a464e13-6212-443b-8cd3-58c3f3e4acf6)

```text
§ 4. Het Agentschap voor Natuur en Bos verleent advies als het voorwerp van de vergunningsaanvraag :
1° in een ruimtelijk kwetsbaar gebied ligt;
2° in een Vogelrichtlijngebied ligt dat is aangewezen met toepassing van artikel 36bis van het Natuurdecreet, met uitzondering van de woongebieden in de ruime zin;
3° in een Habitatgebied ligt dat is aangewezen met toepassing van artikel 36bis van het Natuurdecreet;
4° in een waterrijk gebied ligt dat is aangewezen krachtens de overeenkomst inzake watergebieden die van internationale betekenis zijn, in het bijzonder als woongebied voor watervogels, opgemaakt in Ramsar op 2 februari 1971;
5° in een park of bos ligt, zoals gedefinieerd in het Bosdecreet van 13 juni 1990;
6° de opmaak van een passende beoordeling vereist.
```

### flemish-permit-government-decree-2015 p-14dd7f0f1d4bebac9eccb7e6 (context by lk-0a464e13-6212-443b-8cd3-58c3f3e4acf6)

```text
§ 13. De adviesinstanties, vermeld in artikel 5 van het besluit van de Vlaamse Regering van 20 juli 2006 tot vaststelling van nadere regels voor de toepassing van de watertoets, tot aanwijzing van de adviesinstanties en tot vaststelling van nadere regels voor de adviesprocedure bij de watertoets, vermeld in artikel 1.3.1.1 van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018, verlenen advies in de gevallen, vermeld in artikel 3 van het voormelde besluit.
```

### flemish-permit-government-decree-2015 p-50c712c7cc8b3b606782bc73 (cited by lk-0a464e13-6212-443b-8cd3-58c3f3e4acf6)

```text
§ 14. Het agentschap van het beleidsdomein Omgeving dat belast is met de uitvoering van het beleid inzake onroerend erfgoed verleent advies over vergunningsaanvragen die betrekking hebben op ingedeelde inrichtingen of activiteiten in of aan een voorlopig of definitief beschermde archeologische site, een voorlopig of definitief beschermd monument, een voorlopig of definitief beschermd cultuurhistorisch landschap of een voorlopig of definitief beschermd stads- of dorpsgezicht, in voorkomend geval met inbegrip van de overgangszones, vermeld in het Onroerenderfgoeddecreet van 12 juli 2013.
In afwijking van het eerste lid wordt het advies verleend door de Vlaamse Commissie Onroerend Erfgoed als een beroep middelen opwerpt over het advies van het agentschap, vermeld in het eerste lid, of over de behandeling van dat advies door de overheid, bevoegd in eerste administratieve aanleg.
```

### flemish-permit-government-decree-2015 p-c9dac7b64a108cafb7d30ed5 (context by lk-0a464e13-6212-443b-8cd3-58c3f3e4acf6)

```text
§ 15. Het Federaal Agentschap voor Nucleaire Controle wordt om advies verzocht en kan advies verlenen over de volgende inrichtingen :
1° de inrichtingen van klasse I, vermeld in artikel 3.1, a), van het ARBIS;
2° de inrichtingen, vermeld in artikel 3.1, b), 1, van het ARBIS;
3° de inrichtingen van klasse II, vermeld in artikel 3.1, b), van het ARBIS, waar zich een of meer deeltjesversnellers bevinden die gebruikt worden voor onderzoek of voor de productie van radionucliden, met uitzondering van elektronische microscopen, alsook de inrichtingen waar die deeltjesversnellers worden vervaardigd of getest;
4° de inrichtingen van klasse II, vermeld in artikel 3.1, b), van het ARBIS, waar zich bestralingsinstallaties bevinden met een bron waarvan de activiteit gelijk is aan of hoger ligt dan 100 TBq, met uitzondering van bestralingseenheden voor de behandeling van patiënten, met uitzondering van bronnen die in alle omstandigheden in hun afscherming blijven;
5° de inrichtingen van klasse II, vermeld in artikel 3.1, b), van het ARBIS, waar radioactieve stoffen worden verpakt voor verkoop in industriële hoeveelheden.
```

### flemish-permit-government-decree-2015 p-e2b0b9764399c6c94effe22f (context by lk-0a464e13-6212-443b-8cd3-58c3f3e4acf6)

```text
Als een vergunningsaanvraag of een beroep betrekking heeft op twee of meer van de vergunningsplichten, vermeld in artikel 5, 1°, van het decreet van 25 april 2014, zijn de artikels die de adviesinstanties voor de vergunningsplichten in kwestie bepalen van toepassing. Daarbij hoeft dezelfde adviesinstantie als vermeld in artikel 35, 37, 38/1 of 38/3, maar één keer om advies gevraagd te worden en hoeft ze maar één advies uit te brengen.
Als de vergunningsaanvraag of beroep onderworpen is aan een milieubeoordeling conform artikel 4.3.3. van het DABM, worden de adviesinstanties vermeld in het eerste lid maar één keer om advies gevraagd en moeten ze maar één advies uitbrengen over de vergunningsaanvraag en het bijhorende project-MER.
```

### flemish-permit-government-decree-2015 p-ca4f905921452ab2c51a4dc9 (cited by lk-0a464e13-6212-443b-8cd3-58c3f3e4acf6)

```text
§ 1. Over vergunningsaanvragen of beroepen die betrekking hebben op het uitvoeren van vergunningsplichtige stedenbouwkundige handelingen of op het verkavelen van gronden wordt advies verleend door de instanties en in de gevallen vermeld in dit artikel.
```

### flemish-vlarebo-2007 p-1dcc6a7498e57c4cd9aaf0db (context by lk-554d663e-8b4d-455a-8365-baf03cd53cee, lk-706711d3-e828-4e53-9730-a88642876483)

```text
Een aanvraag tot subsidiëring als vermeld in artikel 135, tweede lid, moet jaarlijks ingediend worden, uiterlijk op 31 maart van het jaar waarop de subsidie betrekking heeft.
Een aanvraag tot subsidiëring als vermeld in artikel 135, derde lid, kan ten vroegste ingediend worden samen met de erkenningsaanvraag, vermeld in artikel 127, § 1.
De minister bezorgt binnen een termijn van dertig dagen na ontvangst van een aanvraag tot subsidiëring een ontvangstbewijs aan de bodemsaneringsorganisatie, waarbij hij zich ook uitspreekt over de ontvankelijkheid en volledigheid van de aanvraag. De minister kan steeds om de nodige wijzigingen of aanvullingen verzoeken.
Als de minister om wijzigingen of aanvullingen verzoekt, wordt de aangepaste aanvraag tot subsidiëring opnieuw ingediend overeenkomstig artikel 135, tweede lid. De minister zendt binnen een termijn van dertig dagen na ontvangst van de aangepaste aanvraag een ontvangstbewijs aan de bodemsaneringsorganisatie, waarbij hij zich opnieuw uitspreekt over de ontvankelijkheid en volledigheid van de aangepaste aanvraag tot subsidiëring.
De Vlaamse Regering spreekt zich, uiterlijk op 30 november van het jaar waarop de subsidie betrekking heeft uit over de aanvraag tot subsidiëring. De Vlaamse Regering houdt bij dat besluit rekening met haar besluit over het voorstel van subsidiëringsprogramma en met de beschikbare begrotingskredieten. Ze kan op basis van de intussen verkregen informatie en verslagen, vermeld in artikel 138, verrekenen wat te veel of te weinig werd uitbetaald in de voorgaande jaren.
```

### flemish-vlarebo-2007 p-25f01f101b82cc522e5f68f3 (cited by lk-554d663e-8b4d-455a-8365-baf03cd53cee, lk-706711d3-e828-4e53-9730-a88642876483)

```text
Voor de start van het transport, vermeld in artikel artikel 173/1, §1, tweede lid, meldt de uitvoerder van de werken het transport van de bodemmaterialen aan de erkende bodembeheerorganisatie. De melding bevat al de volgende gegevens :
1° de identiteit van de uitvoerder van de werken;
2° de identiteit van de vervoerder;
3° de datum van transport van de bodemmaterialen;
4° de plaats van oorsprong van de bodemmaterialen;
5° de plaats van bestemming van de bodemmaterialen;
6° de totale hoeveelheid bodemmaterialen waarop de melding betrekking heeft.
Na de uitvoering van de werken meldt de uitvoerder van de werken de hoeveelheid geleverde bodemmaterialen aan de erkende bodembeheerorganisatie.
```

### flemish-vlarebo-2007 p-063c3a200428a00c97dc32d5 (context by lk-554d663e-8b4d-455a-8365-baf03cd53cee, lk-706711d3-e828-4e53-9730-a88642876483)

```text
Om als bodembeheerorganisatie erkend te worden en erkend te blijven, moet de organisatie aan al de volgende voorwaarden voldoen :
1° opgericht zijn als een vereniging zonder winstoogmerk conform het Wetboek van vennootschappen en verenigingen;
2° voldoende representatief zijn voor de verschillende sectoren die betrokken zijn bij het gebruik van bodemmaterialen. Een bodembeheerorganisatie is representatief als in de raad van bestuur twee of meer beroepsorganisaties die voldoende representatief zijn voor de sectoren die bij het gebruik van uitgegraven bodem betrokken zijn, een mandaat bekleden;
3° uitsluitend als statutair doel hebben om de taken die in dit besluit zijn toegewezen, uit te voeren, studiewerk over bodemmaterialen te verrichten en informatie en advies over bodemmaterialen te verstrekken. Voor de uitvoering van haar taken beschikt de bodembeheerorganisatie over een kwaliteitsborgingssysteem dat de OVAM heeft goedgekeurd;
4° een of meer natuurlijke personen in dienst hebben die samen een grondige kennis van bodemkunde of geologie, fysica en scheikunde hebben;
5° een of meer natuurlijke personen in dienst hebben die minstens drie jaar beroepservaring hebben in een milieusector die relevant is voor de uitvoering van bodemsanering of het gebruik van afvalstoffen als grondstof gedurende de zes jaar die aan de datum van de erkenningsaanvraag voorafgaan;
6° een of meer natuurlijke personen in dienst hebben die een grondige kennis van dit hoofdstuk hebben;
7° een of meer natuurlijke personen in dienst hebben met de nodige ervaring in de beoordeling van bemonsteringsprocedures en analyseresultaten en in de beoordeling van het technisch verslag op de praktische uitvoerbaarheid ervan;
8° een of meer natuurlijke personen in dienst hebben die een grondige kennis en ervaring hebben om het gebruik van bodemmaterialen overeenkomstig dit hoofdstuk te garanderen;
9° voldoen aan een kwaliteitsborgingssysteem dat de organisatie in staat stelt de taken die opgelegd zijn door of krachtens dit besluit, correct en kwaliteitsvol uit te voeren, met inbegrip van de uitvoering van steekproefsgewijze werfcontroles en van het bijhouden van de volgende registers die ter inzage van de toezichthoudende overheid liggen :
a) een klachtenregister;
b) een register van de technische verslagen, met inbegrip van de opmerkingen van de organisatie over die technische verslagen. De technische verslagen worden gedurende vijf jaar bewaard;
c) een register van de grondverzettoelatingen. De grondverzettoelatingen worden gedurende vijf jaar bewaard;
d) een register van conformverklaringen van technische verslagen. De conformverklaringen worden gedurende vijf jaar bewaard;
e) een register van bodembeheerrapporten. De bodembeheerrapporten worden gedurende vijf jaar bewaard;
f) een register waarin onregelmatigheden worden vastgesteld conform de bepalingen van het kwaliteitsborgingssysteem, vermeld in punt 3° ;
10° beschikken over een procedure die de organisatie in staat stelt bodemmaterialen te traceren, met inbegrip van het traceren via een niet-erkende tussentijdse opslagplaats, een niet-erkend grondreinigingscentrum of een niet-erkende inrichting voor de opslag en behandeling van bagger- en ruimingsspecie;
11° beschikken over een procedure die de organisatie in staat stelt om een gesloten volumebalans voor de vrijgekomen bodem- en andere materialen te kunnen opmaken;
12° beschikken over een verzekering die haar beroepsaansprakelijkheid dekt;
13° wat de bestuurders en de personen die de rechtspersoon kunnen verbinden betreft : beschikken over hun burgerlijke en politieke rechten en geen strafrechtelijke veroordeling opgelopen hebben voor overtredingen van de milieuwetgeving van een lidstaat van de Europese Unie;
```

### flemish-vlarebo-2007 p-48c01337e07fd6fc22e13b6d (cited by lk-554d663e-8b4d-455a-8365-baf03cd53cee, lk-706711d3-e828-4e53-9730-a88642876483, lk-8a600daa-36c3-4f97-9be4-e180f6b4565d)

```text
Voor het gebruik van bodemmaterialen als bodem en voor het gebruik van bodemmaterialen voor bouwkundig bodemgebruik en in een vormvast product wordt een technisch verslag opgemaakt en worden een grondverzettoelating en een bodembeheerrapport uitgereikt, behalve in de volgende gevallen :
1° de bodemmaterialen zijn afkomstig van een niet-verdachte grond en het volume bodemmaterialen dat uitgegraven, gebaggerd of geruimd wordt of afkomstig is van het triëren en wassen van een oogst uit de vollegrond, bedraagt minder dan 250 m3;
2° de bodemmaterialen zijn afkomstig van een verdachte grond, het volume bodemmaterialen dat uitgegraven, gebaggerd of geruimd wordt, bedraagt minder dan 250 m3 en de bodemmaterialen worden binnen de kadastrale werkzone gebruikt volgens de code van goede praktijk over het gebruik van bodemmaterialen binnen een kadastrale werkzone;
3° de bodemmaterialen worden binnen de zone voor het gebruik ter plaatse opnieuw gebruikt volgens de code van goede praktijk over het gebruik van bodemmaterialen binnen een zone voor het gebruik ter plaatse;
4° de bodemmaterialen worden uitgegraven, gebaggerd of geruimd in het kader van de uitvoering van een bodemsaneringsproject en worden gebruikt volgens de voorwaarden van het conformiteitsattest van het bodemsaneringsproject of het beperkt bodemsaneringsproject.
In afwijking van de gevallen, vermeld in het eerste lid, 1° en 2°, wordt toch een technisch verslag opgemaakt en worden een grondverzettoelating en een bodembeheerrapport uitgereikt als de bodemmaterialen afkomstig zijn van een partij die is samengesteld uit verschillende kleine partijen uitgegraven bodem, bagger- en ruimingsspecie of bentonietslib die van herkomst verschillen, en als het totale volume van de samengestelde partij bodemmaterialen groter is of was dan 250 m3.
```

### flemish-vlarebo-2007 p-8aa9def2dcd80669b66cd5f3 (cited by lk-554d663e-8b4d-455a-8365-baf03cd53cee, lk-706711d3-e828-4e53-9730-a88642876483, lk-8a600daa-36c3-4f97-9be4-e180f6b4565d)

```text
§ 1. Voor de werken waarvoor een technisch verslag moet worden opgemaakt, maar waarbij dat technisch verslag pas na de uitvoering van de werken in een tussentijdse opslagplaats, een grondreinigingscentrum of een inrichting voor de opslag en behandeling van bagger- en ruimingsspecie wordt opgemaakt, wordt het transport van de bodemmaterialen gemeld aan de erkende bodembeheerorganisatie conform de procedure, vermeld in artikel 190, § 2, eerste lid.
Voor de werken waarvoor geen technisch verslag moet worden opgemaakt, wordt het transport van de bodemmaterialen gemeld aan de erkende bodembeheerorganisatie conform de procedure, vermeld in artikel 200. Als de opmaak van een technisch verslag niet verplicht is, beschikt de uitvoerder over de verklaring van de bouwheer dat er geen technisch verslag opgemaakt hoeft te worden.
```

### flemish-vlarebo-2007 p-295fd8943f03fcd11670796f (cited by lk-554d663e-8b4d-455a-8365-baf03cd53cee, lk-706711d3-e828-4e53-9730-a88642876483, lk-8a600daa-36c3-4f97-9be4-e180f6b4565d)

```text
§ 2. In afwijking van paragraaf 1 moet het transport met voertuigen of voertuigcombinaties met een maximaal toegelaten massa van minder dan 3,5 ton niet worden gemeld aan de erkende bodembeheerorganisatie.
```

### flemish-vlarebo-2007 p-ce9a0cd053a5a723b2a4cfb2 (context by lk-554d663e-8b4d-455a-8365-baf03cd53cee, lk-706711d3-e828-4e53-9730-a88642876483)

```text
In dit hoofdstuk wordt verstaan onder :
1° bouwkundig bodemgebruik : het niet-vormvaste gebruik van bodemmaterialen in een waterwerk, dijklichaam, wegenbouwkundig werk, bouwwerk en elk ander niet-vormvast gebruik van bodemmaterialen waarin de functie van de bodemmaterialen duidelijk te onderscheiden is van de functie van de onderliggende of omringende bodem;
2° eindgebruiker :
a) de eigenaar, exploitant of gebruiker van de ontvangende grond die de opdracht heeft gegeven om de bodemmaterialen te gebruiken;
b) de eigenaar of exploitant van de vergunde inrichting die de bodemmaterialen aanvaardt om ze te gebruiken in een vormvast product;
c) de waterloopbeheerder voor de oeverdeponie van bagger- en ruimingsspecie langs onbevaarbare waterlopen en grachten, beheerd door polders of wateringen ter uitvoering van de wet van 28 december 1967 op de onbevaarbare waterlopen en het koninklijk besluit van 30 januari 1958 houdende algemeen politiereglement van de polders en van de wateringen die stellen dat aangelanden de voorwerpen en stoffen, opgehaald uit de bedding van de waterloop, moeten laten plaatsen op hun grond;
3° fysisch scheiden : het wegnemen van een deel of het geheel van de steenfractie en andere bodemvreemde materialen dan stenen uit de bodemmaterialen;
4° initiatiefnemer van de werken :
a) de bouwheer van de grondwerken op de plaats van de uitgraving;
b) de waterloopbeheerder op de plaats van het baggeren of ruimen of degene die opdracht heeft gegeven tot het baggeren of het ruimen;
c) de bouwheer van de grondwerken op de plaats waar het bentonietslib vrijkomt;
d) de exploitant van de inrichting waar de grondbrij vrijkomt;
5° kadastrale werkzone: een geheel van gronden, met soortgelijke kenmerken die een gelijkwaardig betekenisvol effect op het milieu hebben of een gelijkwaardig betekenisvol risico voor de volksgezondheid inhouden, dat afgebakend wordt met het oog op het gebruik van bodemmaterialen in het kader van de uitvoering van een project.
De soortgelijke kenmerken hebben betrekking op de bodem, de functies die de bodem vervult of zal vervullen en de activiteiten die op de bodem worden uitgeoefend, in het bijzonder:
a) het bestemmingstype, de voormalige en huidige functie van de gronden;
b) de toekomstige functie van de gronden;
c) de verontreinigingshypothese voor de bodem van de gronden;
d) de verontreinigingskarakteristieken van de bodem van de gronden:
1) de verontreinigingstoestand;
2) het verspreidingspatroon;
```

### flemish-vlarebo-2007 p-2d72bfa64d923795dc21819e (cited by lk-554d663e-8b4d-455a-8365-baf03cd53cee, lk-706711d3-e828-4e53-9730-a88642876483)

```text
3) de aard van de verontreiniging;
4) de ernst van de verontreiniging;
e) de specifieke toepassing van bodemmaterialen die in het verleden aangevoerd zijn.
Het project kan bestaan uit de uitvoering van natuurinrichting, landinrichting of landschapsaanleg, of de ontwikkeling van een bouwwerk, infrastructuur of een civieltechnische toepassing, of meerdere van die elementen samen, waarbij de verwezenlijking van die elementen een geografisch of operationeel samenhangend geheel vormt dat gefaseerd kan worden uitgevoerd en voorwerp kan zijn van afzonderlijke vergunningen of machtigingen;
6° ontvangende grond : de grond waarop bodemmaterialen worden gebruikt;
7° ontvanger : de natuurlijke persoon of rechtspersoon die de bodemmaterialen gebruikt voor rekening van de eindgebruiker of de eindgebruiker zelf;
8° opmetingstabel : de tabel waarop de volumes en de gebruiksmogelijkheden van de bodemmaterialen vermeld staan;
9° tussentijdse opslagplaats : de locatie voor een in de tijd beperkte opslag van bodemmaterialen in afwachting van het gebruik ervan;
10° uitvoerder van de werken : de natuurlijke persoon of rechtspersoon die de werken uitvoert in opdracht en voor rekening van de initiatiefnemer van de werken;
11° verdachte grond :
a) risicogrond;
b) grond die opgenomen is in het Grondeninformatieregister, als in een bodemonderzoek in het vaste deel van de aarde van die grond concentraties van stoffen zijn aangetroffen die hoger liggen dan de richtwaarden voor de bodemkwaliteit voor het vaste deel van de aarde;
c) openbare weg, oude wegbedding en wegberm;
d) grond waarvoor aanwijzingen bestaan van de aanwezigheid in het vaste deel van de aarde van stoffen in concentraties die hoger liggen dan de richtwaarden voor de bodemkwaliteit van het vaste deel van de aarde, en die is aangewezen door de minister;
e) waterbodem van een oppervlaktewaterlichaam waarin huishoudelijk afvalwater of bedrijfsafvalwater wordt geloosd, of die hemelwater ontvangt dat afkomstig is van een gewest-, provinciale en snelweg;
12° vormvast product : elk product waarin bodemmaterialen worden gebruikt en dat vormvast is gemaakt door bindmiddelen of thermische processen;
13° zone voor het gebruik ter plaatse : de zone waarin de bodemmaterialen op dezelfde plaats worden teruggelegd;
14° zoneringsplan : het plan van de plaats van de uitgraving, het baggeren of het ruimen waarop de verschillende gebruiksmogelijkheden van de uit te graven of van de uit te baggeren of te ruimen waterbodem grafisch worden voorgesteld, of het plan waarop de indeling van de verschillende gebruiksmogelijkheden van de deelpartijen van een partij opgeslagen bodemmaterialen grafisch worden voorgesteld.
```

### flemish-vlarebo-2007 p-e3e00eb355a6fcd537cf0338 (context by lk-554d663e-8b4d-455a-8365-baf03cd53cee, lk-706711d3-e828-4e53-9730-a88642876483)

```text
Een kadastrale werkzone wordt afgebakend conform een code van goede praktijk die op voorstel van de OVAM wordt vastgesteld door de minister. De code van goede praktijk voor de afbakening van een kadastrale werkzone wordt op voorstel van de OVAM vastgesteld door de minister.
```

### flemish-vlarebo-2007 p-a37bd0d900424041353bf417 (context by lk-554d663e-8b4d-455a-8365-baf03cd53cee, lk-706711d3-e828-4e53-9730-a88642876483, lk-8a600daa-36c3-4f97-9be4-e180f6b4565d)

```text
De exploitant betekent zijn gemotiveerde standpunt tot vrijstelling van de saneringsplicht als vermeld in artikel 122, § 5, van het Bodemdecreet met een brief aan de OVAM. Hij doet dat, op straffe van verval, binnen een termijn van negentig dagen na de ontvangst van de aanmaning om een beschrijvend bodemonderzoek uit te voeren of om over te gaan tot bodemsanering en uitvoering van de eventuele nazorg.
De OVAM onderzoekt het gemotiveerde standpunt en oordeelt of voldaan is aan de voorwaarden, vermeld in artikel 122, § 5, van het Bodemdecreet. De OVAM brengt de exploitant binnen een termijn van zestig dagen na de ontvangst van het gemotiveerde standpunt op de hoogte van haar beslissing.
```

### flemish-vlarebo-2007 p-f80ce151c8ea2359416d4352 (cited by lk-554d663e-8b4d-455a-8365-baf03cd53cee, lk-706711d3-e828-4e53-9730-a88642876483, lk-8a600daa-36c3-4f97-9be4-e180f6b4565d)

```text
De bepalingen van dit hoofdstuk regelen de traceerbaarheid en het gebruik van bodemmaterialen in de volgende toepassingen :
1° als bodem;
2° voor bouwkundig bodemgebruik;
3° in een vormvast product.
```

### flemish-vlarebo-2007 p-66cf8286c6f6643e76f6267d (context by lk-554d663e-8b4d-455a-8365-baf03cd53cee, lk-706711d3-e828-4e53-9730-a88642876483, lk-8a600daa-36c3-4f97-9be4-e180f6b4565d)

```text
Het is verboden om verscheidene partijen uitgegraven bodem met verschillende milieuhygiënische kwaliteit tijdens of na de uitgraving ervan te mengen met de bedoeling om door de lagere concentratie van één of meer stoffen die aanwezig zijn in de uitgegraven bodem, voor de aldus gemengde uitgegraven bodem een gebruiksmethode in aanmerking te laten komen die voor de niet-gemengde uitgegraven bodem niet is toegestaan.
```

### flemish-vlarebo-2007 p-6fb322968c4e242d4c43e1da (context by lk-554d663e-8b4d-455a-8365-baf03cd53cee, lk-706711d3-e828-4e53-9730-a88642876483, lk-8a600daa-36c3-4f97-9be4-e180f6b4565d)

```text
In afwijking van artikel 168 kunnen bodemmaterialen die voldoen aan de voorwaarden voor gebruik als bodem binnen de kadastrale werkzone, vermeld in artikel 164 en 165, voor bouwkundig bodemgebruik of in een vormvast product worden gebruikt binnen de kadastrale werkzone.
```

### flemish-vlarebo-2007 p-dcf381ee159f8c2e0a5c57d3 (cited by lk-706711d3-e828-4e53-9730-a88642876483, lk-8a600daa-36c3-4f97-9be4-e180f6b4565d)

```text
§ 3. Voor de georganiseerde regelmatige afvoer naar een vaste vergunde inrichting van bodemmaterialen, afkomstig van werken aan nutsvoorzieningen, kan de melding gedaan worden in de vorm van een onderlinge overeenkomst met de erkende bodembeheerorganisatie.
Voor de georganiseerde regelmatige afvoer van grondbrij kan de melding gedaan worden in de vorm van een onderlinge overeenkomst met de erkende bodembeheerorganisatie.
```

### flemish-vlarebo-2007 p-b7b5d8f93331c28ffc46611f (context by lk-706711d3-e828-4e53-9730-a88642876483, lk-8a600daa-36c3-4f97-9be4-e180f6b4565d)

```text
De initiatiefnemer van de werken neemt de nodige maatregelen opdat het technisch verslag en de conformverklaring ervan deel uitmaken van de aanbestedingsdocumenten, de prijsvraag of de contractuele documenten.
```

### flemish-vlarebo-2007 p-c291e6e0fa839e4a512a9b43 (context by lk-8a600daa-36c3-4f97-9be4-e180f6b4565d)

```text
§ 1. Voordat de bodemmaterialen worden verplaatst, vraagt de uitvoerder van de werken een grondverzettoelating aan bij de erkende bodembeheerorganisatie, waaraan de startdatum van de werken is gemeld.
De erkende bodembeheerorganisatie beoordeelt het beoogde gebruik van de bodemmaterialen volgens het kwaliteitsborgingssysteem van de erkende bodembeheerorganisaties.
Als de bodematerialen voldoen voor het beoogde gebruik, staat de erkende bodembeheerorganisatie toe dat de bodemmaterialen verplaatst worden naar de plaats van gebruik en reikt ze binnen vijf werkdagen na de ontvangst van de aanvraag een grondverzettoelating uit. In geval van beroep tegen de conformverklaring van het technisch verslag conform artikel 188, tweede lid, wordt de termijn opgeschort.
```

### flemish-vlarebo-2007 p-fcd344d321691957008896b5 (cited by lk-8a600daa-36c3-4f97-9be4-e180f6b4565d)

```text
§ 2. Voor de werken waarvoor een technisch verslag moet worden opgemaakt, wordt het transport naar een tussentijdse opslagplaats, een grondreinigingscentrum of een inrichting voor de opslag en behandeling van bagger- en ruimingsspecie gemeld aan de erkende bodembeheerorganisatie. De melding bevat al de volgende gegevens :
1° de identiteit van de uitvoerder van de werken;
2° de identiteit van de vervoerder;
3° de verwijzing naar de conformverklaring, als die aanwezig is;
4° de datum van transport van de bodemmaterialen;
5° de plaats van oorsprong van de bodemmaterialen;
6° de plaats van bestemming van de bodemmaterialen;
7° de totale hoeveelheid bodemmaterialen waarop de melding betrekking heeft.
De tussentijdse opslagplaats, het grondreinigingscentrum of de inrichting voor de opslag en behandeling van bagger- en ruimingsspecie meldt de ontvangst van de bodemmaterialen aan de erkende bodembeheerorganisatie.
```

### flemish-vlarebo-2007 p-e5e98eef7c06a9d9ab5010b8 (context by lk-8a600daa-36c3-4f97-9be4-e180f6b4565d)

```text
§ 3. Voor het transport van bodemmaterialen naar andere bestemmingen dan de bestemmingen, vermeld in paragraaf 1 en 2, meldt de uitvoerder van de werken het volume en de kwaliteit van dat transport aan een erkende bodembeheerorganisatie, om een gesloten volumebalans van de bodemmaterialen te kunnen opmaken.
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

### flemish-permit-free-acts-decree-2010-07-16 p-2c42d51a7592efffe0efb834 (context by lk-fb7f3634-2929-4dc1-a733-20ca35877d34)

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

### flemish-permit-free-acts-decree-2010-07-16 p-38265b790236627d547b1344 (cited by lk-fb7f3634-2929-4dc1-a733-20ca35877d34)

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

### flemish-permit-free-acts-amendment-decree-2026-02-06 p-c31a0b43a5a54e9b870430c0 (context by lk-fb7f3634-2929-4dc1-a733-20ca35877d34)

```text
In artikel 2.2 van hetzelfde besluit, gewijzigd bij de besluiten van de Vlaamse Regering van 17 januari 2014, 15 juli 2016 en 7 juni 2024, worden de volgende wijzigingen aangebracht:
1° in punt 1° wordt de zinsnede “artikel 2.1, 1° tot 5°” vervangen door de zinsnede “artikel 2.1, 1° tot en met 5°” en wordt de zinsnede “11° tot 14°” vervangen door de zinsnede “11° tot en met 14°”;
2° er wordt een punt 6° toegevoegd, dat luidt als volgt:
“6° de handelingen, vermeld in artikel 2.1, 2°, 2/1°, 3°, c) en d), van dit besluit, worden niet uitgevoerd:
a) in gebieden die erkend zijn als werelderfgoed of die in de bufferzone van het werelderfgoed liggen conform artikel 11 van de overeenkomst inzake de bescherming van het cultureel en natuurlijk erfgoed van de wereld, opgemaakt in Parijs op 16 november 1972;
b) aan gebouwen die opgenomen zijn in de vastgestelde inventaris van bouwkundig erfgoed, vermeld in artikel 4.1.1. van het Onroerenderfgoedbesluit van 16 mei 2014, maar die niet beschermd zijn.”.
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

### flemish-permit-free-acts-architect-amendment-decree-2026-07-10 p-6ec7e2272857d66f9ddc5c96 (context by lk-fb7f3634-2929-4dc1-a733-20ca35877d34)

```text
Aan artikel 2.1, 2° en 4°, van het besluit van de Vlaamse Regering van 16 juli 2010 tot bepaling van stedenbouwkundige handelingen waarvoor geen omgevingsvergunning nodig is, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 6 februari 2026, wordt telkens de zin “Als de handelingen gepaard gaan met stabiliteitswerken geldt de vrijstelling alleen als een architect wordt aangesteld voor het ontwerp en de controle van de handelingen;” toegevoegd.
```

### flemish-permit-free-acts-architect-amendment-decree-2026-07-10 p-d54638ea71939790ebb0e894 (cited by lk-fb7f3634-2929-4dc1-a733-20ca35877d34)

```text
Aan artikel 3.1, 2° en 4°, van hetzelfde besluit, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 6 februari 2026, wordt telkens de zin “Als de handelingen gepaard gaan met stabiliteitswerken geldt de vrijstelling alleen als een architect wordt aangesteld voor het ontwerp en de controle van de handelingen” toegevoegd.
```

### flemish-permit-free-acts-architect-amendment-decree-2026-07-10 p-f1ceaf5104b91dd7644a623a (context by lk-fb7f3634-2929-4dc1-a733-20ca35877d34)

```text
In artikel 2.6.7.0.3, eerste en tweede lid, en artikel 2.6.7.0.4, eerste en derde lid, van hetzelfde besluit worden de woorden “aangetekende brief” vervangen door de woorden “beveiligde zending”.
```

### flemish-permit-free-acts-architect-amendment-decree-2026-07-10 p-71edb344e542537ab763445b (cited by lk-fb7f3634-2929-4dc1-a733-20ca35877d34)

```text
Artikel 2, 2°, artikel 3, 5 en 6 van het decreet van 12 december 2025 tot wijziging van het decreet van 19 april 1995 houdende maatregelen ter bestrijding en voorkoming van leegstand en verwaarlozing van bedrijfsruimten en de Vlaamse Codex Fiscaliteit van 13 december 2013, wat de opheffing van de subsidie voor de sanering van leegstaande of verwaarloosde bedrijfsruimten betreft, treden in werking op de datum van de inwerkingtreding van artikel 4 van dit besluit.
Artikel 1, 11, 12, 13 en 16, 2°, van dit besluit hebben uitwerking met ingang van 1 januari 2025.
```

### flemish-permit-free-acts-architect-amendment-decree-2026-07-10 p-da2dda6a8509d14dfed9e7f7 (context by lk-fb7f3634-2929-4dc1-a733-20ca35877d34)

```text
De Vlaamse minister, bevoegd voor de omgeving en de natuur, is belast met de uitvoering van dit besluit.
```

