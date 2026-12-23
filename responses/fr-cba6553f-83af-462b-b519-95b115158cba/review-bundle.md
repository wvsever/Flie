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
  "seconds": 13.2,
  "detail": "run by the remote factory executor at 4a1764bd580912320fbda93404c8085bac642dc1"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.0,
  "detail": "run by the remote factory executor at 4a1764bd580912320fbda93404c8085bac642dc1"
 }
]
```

## lk-049eff59-18f7-46dc-a9b6-038018acc777

- inputSha256: `40b159cb70e21800528a48e83725a4064e4b3cc30bc72cec59b3961b75867a7b`
- dependencyDigests: `{}`
- passages: flemish-permit-government-decree-2015/p-212daf195571fd61271f5526 (context), flemish-permit-government-decree-2015/p-23bd28b35633b3b2a8129220 (cited), flemish-permit-government-decree-2015/p-58196b2bd8e7347c458c3990 (context), flemish-rainwater-decree-2023/p-b3b325da54cf5b29399eb0f7 (context), flemish-rainwater-decree-2023/p-77c0ef9e8592b31b2bf060e3 (cited), flemish-rainwater-decree-2023/p-5a7a414670d1896b5cdad735 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-049eff59-18f7-46dc-a9b6-038018acc777","kind":"obligation","title":"Omgevingsvergunningsbesluit addendum B25a (Rainwater Regulation 2023, urban-development acts, version from 1 December 2025): the applicant or notifier signs a declaration to comply with the Rainwater Regulation 2023 and that the file and plans show the infiltrating constructions and pavings and the exact location, volume, connected surfaces, overflow and tapping points of the rainwater tank, the exact location, size, depth, buffer volume, connected surfaces and overflow (and for buffers the outflow) of infiltration and buffer facilities, and the exact dimensioning and connected surfaces of any collective facilities, each where applicable","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-permit-government-decree-2015","passageId":"p-23bd28b35633b3b2a8129220","versionId":"1534814","versionStart":"2025-12-01","quote":"Ik bevestig dat ik de gewestelijke Hemelwaterverordening van 2023 zal naleven."},{"id":"e2","sourceId":"flemish-permit-government-decree-2015","passageId":"p-23bd28b35633b3b2a8129220","versionId":"1534814","versionStart":"2025-12-01","quote":"2° de exacte plaatsing van de hemelwaterput en de inhoud ervan in liter, de totale horizontale dakoppervlakte en de verharde grondoppervlakte die op de hemelwaterput aangesloten worden in vierkante meter, de locatie en het niveau van de overloop alsook de aftappunten van het hemelwater;"},{"id":"e3","sourceId":"flemish-permit-government-decree-2015","passageId":"p-23bd28b35633b3b2a8129220","versionId":"1534814","versionStart":"2025-12-01","quote":"3° de exacte plaatsing, omvang en diepte van de infiltratievoorziening, het buffervolume van de infiltratievoorziening in liter, de totale horizontale dakoppervlakte en de verharde grondoppervlakte die op de infiltratievoorziening aangesloten worden in vierkante meter en de locatie en het niveau van de overloop;"},{"id":"e4","sourceId":"flemish-permit-government-decree-2015","passageId":"p-23bd28b35633b3b2a8129220","versionId":"1534814","versionStart":"2025-12-01","quote":"4° de exacte plaatsing, omvang en diepte van de buffervoorziening, het buffervolume van de voorziening in liter, de totale horizontale dakoppervlakte en de verharde grondoppervlakte die op de voorziening aangesloten worden in vierkante meter, en de locatie en het niveau van de leegloop en overloop;"},{"id":"e5","sourceId":"flemish-permit-government-decree-2015","passageId":"p-23bd28b35633b3b2a8129220","versionId":"1534814","versionStart":"2025-12-01","quote":"De hemelwaterput, de infiltratie- of buffervoorziening of de vertraagde afvoer wordt uiterlijk bij de ingebruikname van de overdekte constructie of de verharding geplaatst en in gebruik genomen."},{"id":"e6","sourceId":"flemish-permit-government-decree-2015","passageId":"p-23bd28b35633b3b2a8129220","versionId":"1534814","versionStart":"2025-12-01","quote":"1° de overdekte constructies en verhardingen waarbij het hemelwater dat erop valt op eigen terrein infiltreert;"},{"id":"e7","sourceId":"flemish-permit-government-decree-2015","passageId":"p-23bd28b35633b3b2a8129220","versionId":"1534814","versionStart":"2025-12-01","quote":"5° de exacte dimensionering van eventuele collectieve voorzieningen waarvan wordt gebruikgemaakt, en de totale horizontale dakoppervlakte en de verharde grondoppervlakte die op de collectieve voorziening aangesloten worden."},{"id":"e8","sourceId":"flemish-permit-government-decree-2015","passageId":"p-23bd28b35633b3b2a8129220","versionId":"1534814","versionStart":"2025-12-01","quote":"Ik heb in het dossier en op de plannen, als ze van toepassing zijn, het volgende aangegeven :"},{"id":"e9","sourceId":"flemish-rainwater-decree-2023","passageId":"p-77c0ef9e8592b31b2bf060e3","quote":"De hemelwaterput, de infiltratie- of buffervoorziening of de vertraagde afvoer wordt uiterlijk bij de ingebruikname van de overdekte constructie of de verharding geplaatst en in gebruik genomen. De hemelwaterput, de infiltratie- of buffervoorziening of de vertraagde afvoer blijft vanaf dan in gebruik."}],"actor":{"text":"Applicant or notifier of urban-development acts to which the Rainwater Regulation 2023 applies.","evidenceIds":["e1"]},"action":{"text":"Signs the compliance declaration and confirms that the file and the plans show, where applicable, the constructions and pavings whose rainwater infiltrates on own land, the rainwater tank, the infiltration and buffer facilities with their dimensions and connected surfaces, and the dimensioning and connected surfaces of any collective facilities used.","evidenceIds":["e1","e8","e6","e2","e3","e4","e7"]},"timing":[{"text":"Art. 5 of the Rainwater Regulation 2023 (shown from 2 October 2023, no end date): the rainwater tank, infiltration or buffer facility or delayed discharge is installed and taken into use at the latest when the covered construction or paving is taken into use, and stays in use from then on. The form repeats the first sentence.","evidenceIds":["e9","e5"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Flemish Government decree of 27 November 2015 implementing the Environmental Permit Decree (Omgevingsvergunningsbesluit, SHA-256 e59bf004…); the quoted text is form text (application or notification form and addenda) included in that consolidation, mechanically labelled by the index, in the version dated from 1 December 2025. Whether that version is still in force on 9 December 2026, and any later amendment, was not verified.","The quoted text is part of an official form and its addenda; it states what an application or notification must contain and summarises other rules. The underlying obligations sit in the Environmental Permit Decree, VLAREM, the notification and exemption decrees and other instruments that were not checked here.","Addendum B25a itself says it briefly summarises the main requirements and does not contain all possibilities (passage p-72cb7bcad61b21149f8575a4). The timing rests on art. 5 of the Rainwater Regulation 2023 itself (flemish-rainwater-decree-2023, p-77c0ef9e8592b31b2bf060e3); the form only repeats it.","A construction company that installs these facilities could keep as-built photos, volumes and connected surfaces per work order as its own delivery record; Flie must not present that record as the permit-holder's compliance.","LR5 improvement 2026-12-23: the timing now cites art. 5 of the archived Rainwater Regulation 2023 (version from 2 October 2023) as its source, with the form text as a repetition; the note that art. 5 was in another batch is removed (finding of review claude-w25-rev-a).","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-080d82a9-833a-4715-8a10-2d88d13eda66

- inputSha256: `71efdd66fa410668811fbd90e31a761e78454ca0c175d89fa5881e293cc90035`
- dependencyDigests: `{}`
- passages: flemish-permit-government-decree-2015/p-83c67ba6d43ea239a9150349 (context), flemish-permit-government-decree-2015/p-2ea842eab46bdcc3baf1bc11 (cited), flemish-permit-government-decree-2015/p-3b8bd9b46aa3b76dba20ca20 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-080d82a9-833a-4715-8a10-2d88d13eda66","kind":"obligation","title":"Flemish Environmental Permit Government Decree 2015, art. 84, second paragraph (version from 23 February 2017): if the competent authority finds during the simplified permit procedure that the ordinary procedure applies, it stops the procedure; no administrative appeal is possible against the stop, the applicant is informed and must file an application under the ordinary procedure","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-permit-government-decree-2015","passageId":"p-2ea842eab46bdcc3baf1bc11","versionId":"1283700","versionStart":"2017-02-23","quote":"Als de bevoegde overheid tijdens de vereenvoudigde vergunningsprocedure vaststelt dat de gewone vergunningsprocedure van toepassing is, wordt de procedure stopgezet. Tegen de stopzetting van de procedure is geen administratief beroep mogelijk. De vergunningsaanvrager wordt van de stopzetting op de hoogte gebracht en is er toe gehouden een vergunningsaanvraag in te dienen conform de gewone vergunningsprocedure."}],"actor":{"text":"Competent authority handling an application in the simplified permit procedure; the permit applicant.","evidenceIds":["e1"]},"action":{"text":"The authority stops the simplified procedure when the ordinary procedure applies and informs the applicant, who must file a new application under the ordinary procedure.","evidenceIds":["e1"]},"conditions":[{"text":"Applies when the authority finds, during the simplified procedure, that the ordinary permit procedure applies.","evidenceIds":["e1"]}],"exceptions":[{"text":"No administrative appeal is possible against the stop of the procedure.","evidenceIds":["e1"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Flemish Government decree of 27 November 2015 implementing the Environmental Permit Decree of 25 April 2014 (SHA-256 e59bf004…); art. 84 is shown in its version from 23 February 2017. Whether that text is still the version in force on 9 December 2026, and any later amendment, was not verified.","Art. 46 of the decree of 25 April 2014 and the time limits of the simplified procedure were not read; possible judicial remedies against the stop were not examined.","The first paragraph of art. 84 (the minimum content of a decision on the application taken under art. 46 of the decree of 25 April 2014) is a separate rule and is not stated in this record.","LR5 improvement 2026-12-23: the timing entry and its evidence on art. 84, first paragraph (minimum content of a decision), were removed because that is a separate rule and not a time element of the stop of the simplified procedure (findings of reviews claude-w25-rev-a and claude-w25-rev-b).","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-094b16cf-3765-4d54-9197-718ba89652df

- inputSha256: `5eddcc10031ff152f33ec5e7b4a43d2cc36e0c4b756c354814240fa30b7f0271`
- dependencyDigests: `{}`
- passages: flemish-permit-government-decree-2015/p-e313a34afdb0ca8fb67069d5 (context), flemish-permit-government-decree-2015/p-3fe5fa88679354ee7ccc497d (cited), flemish-permit-government-decree-2015/p-811dad4af07d3bea43a88ce4 (cited), flemish-permit-government-decree-2015/p-124b06157e6f0ad1d9dcaf17 (context), flemish-permit-government-decree-2015/p-11c668eb2968b13daa032291 (context), flemish-permit-government-decree-2015/p-65e10b08c4ee354c1f1947c2 (cited), flemish-permit-government-decree-2015/p-e0791e2afb41eac631eca06a (context), flemish-permit-government-decree-2015/p-15669fa538a338555791d202 (context), flemish-permit-government-decree-2015/p-5d6a793a0a30eb1b8fd9f09b (cited), flemish-permit-government-decree-2015/p-3969f3eee05d7e7949b87027 (cited)

```json
{"schemaVersion":"1.1.0","id":"lk-094b16cf-3765-4d54-9197-718ba89652df","kind":"obligation","title":"Environmental Permit Government Decree of 27 November 2015, art. 20 (version from 23 February 2017), with its explanatory report: for the public inquiry on a permit application the applicant posts the notice text (made available by the municipality under art. 18; generated by the Omgevingsloket according to the report) in black letters on a yellow poster of at least A2 format under the prescribed heading, at the latest on the day before the inquiry starts and until its last day included, where the project borders each public road (or at the nearest public road), on a fence, wall or board on a post at the boundary between the site or its access and the public road, parallel to the road, facing it and at most two metres high, always legible from the road; on the start date the applicant informs the municipality of that date and declares that the poster was and will stay posted; under art. 16, fourth subparagraph, and the report, posting is not required for projects with only mobile or transportable installations; the non-binding explanatory report adds that printing the text on A3 and fixing it on a yellow A2 poster also meets the format requirement, which the article itself does not say","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-permit-government-decree-2015","passageId":"p-3fe5fa88679354ee7ccc497d","versionId":"1283635","versionStart":"2017-02-23","quote":"§ 1. De tekst, vermeld in artikel 18, wordt met zwarte letters op een gele affiche van minimaal A2-formaat afgedrukt en wordt voorafgegaan door een van de volgende opschriften :\n1° \"BEKENDMAKING OPENBAAR ONDERZOEK OVER EEN AANVRAAG VAN OMGEVINGSVERGUNNING\";"},{"id":"e2","sourceId":"flemish-permit-government-decree-2015","passageId":"p-811dad4af07d3bea43a88ce4","versionId":"1283635","versionStart":"2017-02-23","quote":"§ 2. De affiche wordt aangeplakt uiterlijk op de dag voor de begindatum van het openbaar onderzoek en tot en met de laatste dag daarvan. Op de startdatum van de aanplakking brengt de vergunningsaanvrager de gemeente op de hoogte van die datum en verklaart hierbij dat de affiche conform artikel 20 van het Omgevingsvergunningenbesluit werd aangeplakt en aangeplakt zal blijven tot de laatste dag van het openbaar onderzoek. Die datum wordt in het omgevingsloket ingevoerd."},{"id":"e3","sourceId":"flemish-permit-government-decree-2015","passageId":"p-811dad4af07d3bea43a88ce4","versionId":"1283635","versionStart":"2017-02-23","quote":"De affiche wordt aangeplakt op een plaats waar het voorwerp van de vergunningsaanvraag paalt aan een openbare weg, of als het aan verschillende openbare wegen paalt, aan elk van die openbare wegen. Als het voorwerp van de vergunningsaanvraag niet paalt aan een openbare weg, wordt de affiche aangeplakt op een plaats aan de dichtstbijzijnde openbare weg."},{"id":"e4","sourceId":"flemish-permit-government-decree-2015","passageId":"p-811dad4af07d3bea43a88ce4","versionId":"1283635","versionStart":"2017-02-23","quote":"Als de vergunningsaanvraag betrekking heeft op het openbaar domein, wordt de affiche aangeplakt aan elke zijde waar men van op de openbare weg de grens van het voorwerp van de vergunningsaanvraag bereikt."},{"id":"e5","sourceId":"flemish-permit-government-decree-2015","passageId":"p-811dad4af07d3bea43a88ce4","versionId":"1283635","versionStart":"2017-02-23","quote":"De vergunningsaanvrager plakt de affiche op een schutting, op een muur of op een bord dat aan een paal bevestigd is, op de grens tussen het terrein of de toegang tot het terrein en de openbare weg en evenwijdig met de openbare weg, met de tekst gericht naar de openbare weg en op een maximumhoogte van twee meter.\nDe affiche is altijd goed leesbaar vanaf de openbare weg."},{"id":"e6","sourceId":"flemish-permit-government-decree-2015","passageId":"p-65e10b08c4ee354c1f1947c2","versionId":"1283612","quote":"Dit artikel is van toepassing op alle openbare onderzoeken behalve voor openbare onderzoeken voor projecten die uitsluitend mobiele of verplaatsbare inrichtingen bevatten."},{"id":"e7","sourceId":"flemish-permit-government-decree-2015","passageId":"p-65e10b08c4ee354c1f1947c2","versionId":"1283612","quote":"Aan deze vereiste wordt eveneens voldaan wanneer de aanvrager de tekst afdrukt op A3-formaat en deze tekst vervolgens aanbrengt op een gele affiche van A2-formaat."},{"id":"e8","sourceId":"flemish-permit-government-decree-2015","passageId":"p-5d6a793a0a30eb1b8fd9f09b","versionId":"1283631","versionStart":"2017-02-23","quote":"In afwijking van het derde lid wordt een vergunningsaanvraag voor projecten of voor veranderingen aan projecten die uitsluitend mobiele of verplaatsbare inrichtingen of activiteiten omvatten, bekendgemaakt door :\n1° de publicatie op de website van de bevoegde overheid, conform artikel 21;"},{"id":"e9","sourceId":"flemish-permit-government-decree-2015","passageId":"p-65e10b08c4ee354c1f1947c2","versionId":"1283612","quote":"De tekst die het omgevingsloket heeft gegenereerd, moet met zwarte letters op een gele affiche van minimaal A2-formaat afgedrukt worden."},{"id":"e10","sourceId":"flemish-permit-government-decree-2015","passageId":"p-3969f3eee05d7e7949b87027","versionId":"1283633","versionStart":"2017-02-23","quote":"De gemeente stelt de tekst ter beschikking die gebruikt wordt voor de bekendmaking, vermeld in artikel 16, derde lid, 1° tot en met 4°, of vierde lid, 1° en 2°."}],"actor":{"text":"Applicant for an environmental permit (vergunningsaanvrager) whose application is subject to a public inquiry; in practice often the building owner with the contractor or architect placing the poster.","evidenceIds":["e2","e5"]},"action":{"text":"Posts the yellow public-inquiry poster on the site for the whole inquiry and informs the municipality of the start date with a declaration that it was posted as required.","evidenceIds":["e1","e2","e5"]},"conditions":[{"text":"Text made available by the municipality under art. 18, printed in black letters on a yellow poster of at least A2 format, under the heading that matches the reason for the inquiry (art. 20, § 1). The explanatory report, which is not law, says that the text is generated by the Omgevingsloket and that printing it on A3 and fixing it on a yellow A2 poster also meets this requirement; art. 20, § 1 does not say so.","evidenceIds":["e1","e10","e9","e7"]},{"text":"Place: where the project borders a public road, at each bordering public road, otherwise at the nearest public road; for public-domain projects on each side where the project boundary is reached from the road.","evidenceIds":["e3","e4"]},{"text":"Mounting: on a fence, wall or board on a post at the boundary between the site or its access and the public road, parallel to the road, text facing the road, at most two metres high, always legible from the road.","evidenceIds":["e5"]}],"exceptions":[{"text":"No poster is required for projects consisting only of mobile or transportable installations or activities: art. 16, fourth subparagraph, lists their publication without a poster, and the explanatory report says so expressly.","evidenceIds":["e6","e8"]}],"timing":[{"text":"Posted at the latest on the day before the inquiry starts and kept until and including its last day; the start date is reported to the municipality on that date and entered in the Omgevingsloket.","evidenceIds":["e2"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Environmental Permit Government Decree of 27 November 2015 (omgevingsvergunningenbesluit, SHA-256 e59bf004…). Art. 20, §§ 1 and 2 (p-3fe5fa88679354ee7ccc497d, p-811dad4af07d3bea43a88ce4) are outside this batch (they belong to a later assignment) and are cited as the normative text; the batch's own passage is the explanatory report (Verslag aan de Vlaamse Regering, undated Codex item 1283612, p-65e10b08c4ee354c1f1947c2). Whether art. 20 in its version from 23 February 2017 is still the text in force on 9 December 2026 was not verified.","Arts. 16 and 18 (p-5d6a793a0a30eb1b8fd9f09b and p-3969f3eee05d7e7949b87027, versions from 23 February 2017) are cited for the mobile-installation exception and for who provides the notice text; the public-inquiry rules of art. 16 are described in lk-6645c996-0e5a-4644-8094-ac2d6e36945d.","The explanatory report describes the original 2015 text: it says the start and end dates are entered in the Omgevingsloket and does not mention the applicant's declaration to the municipality, which the current § 2 contains. The report is explanation, not law; where it differs, the article governs. The statement on proof in disputes (sworn statements, bailiff reports, dated visual findings) explains art. 19 and is not a duty.","Posting of the permit decision itself (arts. 56 and 59, poster within a set period after receipt of the decision) and of an acknowledged notification (arts. 138 and 139) are separate articles in later research batches and were not researched here.","For Flie: a site record could hold the poster start date, a dated photo taken by the company and the planned end date as the company's own evidence; Flie must not state that posting was compliant or file the declaration with the municipality.","The posting of the poster and the declaration of its start date to the municipality (art. 20, § 2, first paragraph) are kept in one record on purpose: they bind the same applicant in the same art. 20 posting regime for the same inquiry.","LR5 improvement 2026-12-23: the A3-on-A2 statement in the title and the first condition is now given only as the explanatory report's non-binding reading, and the binding requirement as the text of art. 20, § 1 (findings of reviews claude-w25-rev-a and claude-w25-rev-b).","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-1e16879b-8a51-4bcd-9cb8-2f1d6bc08684

- inputSha256: `35243f309b4d6b020a1c9403c2071e92cc9d71573c9f407039399f1813f17483`
- dependencyDigests: `{}`
- passages: flemish-permit-government-decree-2015/p-6f225306456045a321d9def3 (context), flemish-permit-government-decree-2015/p-15669fa538a338555791d202 (cited), flemish-permit-government-decree-2015/p-5d6a793a0a30eb1b8fd9f09b (context), flemish-permit-government-decree-2015/p-2a39630564231c3c48a68b3d (context), flemish-permit-government-decree-2015/p-69895b3f44ba44374f4103b1 (cited), flemish-permit-government-decree-2015/p-f3c4c9293170448c0da47777 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-1e16879b-8a51-4bcd-9cb8-2f1d6bc08684","kind":"definition","title":"Flemish Environmental Permit Government Decree 2015, art. 12 (version from 23 February 2017): a change to the permitted operation of a classified installation or activity counts as a limited change (beperkte verandering) when it brings no significant additional risk for people or the environment and does not significantly increase nuisance; a change adding a new class 1 or 2 classification rubric, a change by addition under DABM art. 5.1.1, 12°, c), an extension of permitted installations by more than 50% and certain changes to IPPC (GPBV) installations are always deemed significant","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-permit-government-decree-2015","passageId":"p-15669fa538a338555791d202","versionId":"1283627","versionStart":"2017-02-23","quote":"De verandering van een vergund project die betrekking heeft op de vergunningsplichtige exploitatie van een ingedeelde inrichting of activiteit, wordt als een beperkte verandering beschouwd als de verandering geen betekenisvol bijkomend risico inhoudt voor de mens of het milieu en de hinder niet significant vergroot."},{"id":"e2","sourceId":"flemish-permit-government-decree-2015","passageId":"p-15669fa538a338555791d202","versionId":"1283627","versionStart":"2017-02-23","quote":"1° de verandering door wijziging en uitbreiding, waarbij de aangevraagde verandering een nieuwe indelingsrubriek met een inrichting of activiteit van de eerste of de tweede klasse omvat;\n2° de verandering door toevoeging, vermeld in artikel 5.1.1, 12°, c), van het DABM;"},{"id":"e3","sourceId":"flemish-permit-government-decree-2015","passageId":"p-15669fa538a338555791d202","versionId":"1283627","versionStart":"2017-02-23","quote":"3° de verandering die een uitbreiding van een of meer vergunde inrichtingen of activiteiten met meer dan 50% inhoudt. De procentuele stijging van 50% wordt bepaald ten opzichte van de ingedeelde inrichting of activiteit die is vergund na het doorlopen van een procedure met een openbaar onderzoek;"},{"id":"e4","sourceId":"flemish-permit-government-decree-2015","passageId":"p-15669fa538a338555791d202","versionId":"1283627","versionStart":"2017-02-23","quote":"4° de verandering van een GPBV-installatie die significante negatieve effecten heeft voor de mens of het milieu en de verandering van een GPBV-installatie die op zich voldoet aan de drempelwaarden van een indelingsrubriek die is aangeduid met de letter X in de vierde kolom van de indelingslijst."},{"id":"e5","sourceId":"flemish-permit-government-decree-2015","passageId":"p-69895b3f44ba44374f4103b1","versionId":"1406270","versionStart":"2020-10-23","quote":"a) een beperkte verandering van een ingedeelde inrichting of activiteit als vermeld in artikel 12 van dit besluit;"},{"id":"e6","sourceId":"flemish-permit-government-decree-2015","passageId":"p-69895b3f44ba44374f4103b1","versionId":"1406270","versionStart":"2020-10-23","quote":"Conform artikel 17, § 2, van het decreet van 25 april 2014 en met behoud van de toepassing van artikel 17, § 3 en § 4, van het decreet van 25 april 2014 is de vereenvoudigde vergunningsprocedure van toepassing op een vergunningsaanvraag voor :\n1° in geval van een project dat uitsluitend betrekking heeft op de vergunningsplichtige exploitatie van een ingedeelde inrichting of activiteit :"}],"actor":{"text":"Operator (exploitant) of a permitted classified installation or activity that changes its operation; the competent authority judging the change.","evidenceIds":["e1"]},"action":{"text":"Treats the change as a limited change when it brings no significant additional risk to people or the environment and does not significantly increase nuisance. Under art. 11, 1°, a), for a project that concerns exclusively the permit-bound operation of a classified installation or activity, and without prejudice to art. 17, §§ 3 and 4, of the decree of 25 April 2014, an application for such a limited change follows the simplified permit procedure (art. 11 is described in lk-f3d8d795-30e2-4864-9cbd-37810a49e1e6).","evidenceIds":["e1","e5","e6"]},"conditions":[{"text":"Always deemed significant (not a limited change): a change by modification and extension that adds a new classification rubric with a class 1 or class 2 installation or activity, and a change by addition as defined in DABM art. 5.1.1, 12°, c).","evidenceIds":["e2"]},{"text":"Always deemed significant: certain changes of IPPC (GPBV) installations, namely those with significant negative effects and those that on their own meet the threshold of a rubric marked X in the fourth column of the classification list.","evidenceIds":["e4"]}],"quantities":[{"text":"An extension of one or more permitted installations or activities by more than 50% is always deemed significant; the 50% is measured against the installation or activity permitted after a procedure with a public inquiry.","evidenceIds":["e3"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Flemish Government decree of 27 November 2015 implementing the Environmental Permit Decree of 25 April 2014 (SHA-256 e59bf004…); art. 12 is shown in its version from 23 February 2017. Whether that text is still the version in force on 9 December 2026, and any later amendment, was not verified.","The classification list (indelingslijst, annex 1 to VLAREM II) and DABM art. 5.1.1 were not checked; whether a given depot, workshop or site installation is classified, and in which class, was not verified.","Art. 17, §§ 3 and 4, of the decree of 25 April 2014, which art. 11 reserves, were not read.","LR5 improvement 2026-12-23: the consequence under art. 11, 1°, a) now states its two qualifiers from the art. 11 text: only for a project that concerns exclusively the operation of a classified installation or activity, and without prejudice to art. 17, §§ 3 and 4, of the decree of 25 April 2014 (finding of review claude-w25-rev-a).","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-37e9d586-bb62-4535-84c5-998610ba3c5e

- inputSha256: `ef2b5995c405c564bd7bc0e3d364a24e688ad514c5fd96bc572d2665b4368159`
- dependencyDigests: `{}`
- passages: flemish-permit-free-acts-decree-2010-07-16/p-5e852954790032a399c3d2f7 (context), flemish-permit-free-acts-decree-2010-07-16/p-32e33dc16e3d55ae29dc54c0 (cited), flemish-permit-free-acts-decree-2010-07-16/p-f4fca4e60d9b76ab34f1a436 (cited), flemish-permit-free-acts-decree-2010-07-16/p-7586c4a72d68980d67d91330 (cited), flemish-permit-free-acts-decree-2010-07-16/p-a1b569eaf483168d9cd65c91 (cited), flemish-permit-free-acts-decree-2010-07-16/p-413f6dff82de3eb96e2d2524 (cited), flemish-permit-free-acts-decree-2010-07-16/p-db62df27f549c3d1595f9a97 (context), flemish-permit-government-decree-2015/p-7ca809d0683194046d32f895 (context), flemish-permit-government-decree-2015/p-c0164bf024c85d4d3b0c00c9 (cited), flemish-permit-government-decree-2015/p-f9552c33c2fc2862b760b576 (context), flemish-permit-free-acts-decree-2010-07-16-codex/p-d7a4fccf269555d4f8f83cd0 (context), flemish-permit-free-acts-decree-2010-07-16-codex/p-03c47f66de1acf65fdf8a19a (cited), flemish-permit-free-acts-decree-2010-07-16-codex/p-f0429990d80e1b406a810b27 (context), flemish-permit-free-acts-amendment-decree-2016-07-15/p-e5f92665e9bd4c39ee58ae73 (context), flemish-permit-free-acts-amendment-decree-2016-07-15/p-b41d391572d3f468a95d5425 (cited), flemish-permit-free-acts-amendment-decree-2016-07-15/p-fff6dbcbbd1b6f0504f76b6b (context), flemish-permit-free-acts-amendment-decree-2016-07-15/p-f5e1dfb8ffe3504d59ace167 (context), flemish-permit-free-acts-amendment-decree-2016-07-15/p-b64ca42d38b6b67f6895f3df (cited), flemish-permit-free-acts-amendment-decree-2016-07-15/p-cc44b9d31c668224be67d042 (context), vcro-codex/p-60d43bc6973bd5f55f1a3a30 (context), vcro-codex/p-0b1ebeed58d3a71c17d879b1 (cited), vcro-codex/p-598982f71e4140d4a06dc4f5 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-37e9d586-bb62-4535-84c5-998610ba3c5e","kind":"exception","title":"Permit-free acts decree of 16 July 2010, arts. 1.2 to 1.6 (Justel text updated to 26 November 2026): the exemptions apply without prejudice to other rules, in particular on protected monuments, town- and villagescapes, cultural-historical landscapes, archaeological sites and archaeology; only insofar as the acts do not conflict with the prescriptions and express permit conditions named in art. 1.3 (regional, provincial or municipal urban-development regulations and the express conditions of environmental permits for urban-development acts, as the Codex Vlaanderen text and both amending decrees read; the Justel consolidation misplaces the 2015 replacement), nor with municipal spatial implementation plans, special plans of aanleg or subdivision permits (verkavelingsvergunningen) or environmental permits for subdividing land less than fifteen years old that are not on the municipal list drawn up under art. 4.4.1, § 3, of the Flemish Spatial Planning Code; they never apply to acts requiring an EIA, appropriate assessment or mobility study, nor to acts wholly or partly in the five-metre strip from the top of the bank of classified watercourses (and their bed), servitude zones along ditches of general interest or delineated riparian zones, unless carried out by, on behalf of or with the approval or authorisation of the manager of the watercourse or ditch or concerning demolition under chapter 13","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-32e33dc16e3d55ae29dc54c0","quote":"Art. 1.2. De bepalingen van dit besluit zijn van toepassing, onverminderd andere regelgeving, inzonderheid de regelgeving inzake beschermde monumenten, beschermde stads- en dorpsgezichten, [1 cultuurhistorische]1 landschappen en archeologische sites, waarvoor een apart systeem van toelatingen geldt [2 , en de regelgeving inzake archeologie]2."},{"id":"e2","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-f4fca4e60d9b76ab34f1a436","quote":"Art. 1.3.De bepalingen van dit besluit zijn van toepassing, voor zover deze handelingen niet strijdig zijn met de voorschriften van [1 gewestelijke, provinciale of gemeentelijke]1 [2 omgevingsvergunningen voor stedenbouwkundige handelingen]2, of met de uitdrukkelijke voorwaarden van stedenbouwkundige vergunningen."},{"id":"e3","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-7586c4a72d68980d67d91330","quote":"Art. 1.4.De bepalingen van dit besluit zijn van toepassing, voor zover deze handelingen niet strijdig zijn met de voorschriften van gemeentelijke ruimtelijke uitvoeringsplannen, [1 ...]1 bijzondere plannen van aanleg of [3 minder dan vijftien jaar oude verkavelingsvergunningen of minder dan vijftien jaar oude omgevingsvergunningen voor het verkavelen van gronden]3 die niet opgenomen zijn in de gemeentelijke lijst"},{"id":"e4","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-a1b569eaf483168d9cd65c91","quote":"zijn de bepalingen van dit besluit niet van toepassing op handelingen waarvoor een milieueffectenrapport, een passende beoordeling of een mobiliteitsstudie moet worden opgemaakt."},{"id":"e5","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-413f6dff82de3eb96e2d2524","quote":"De bepalingen van dit besluit zijn niet van toepassing op handelingen [5 die volledig of gedeeltelijk zijn]5 gelegen in:\n1� een vijf meter brede strook, te rekenen vanaf de bovenste rand van het talud van ingedeelde onbevaarbare en bevaarbare waterlopen [2 , alsook in de bedding van deze waterlopen]2;\n2� de erfdienstbaarheidszone langs grachten van algemeen belang"},{"id":"e6","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-413f6dff82de3eb96e2d2524","quote":"3� een afgebakende oeverzone"},{"id":"e7","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-413f6dff82de3eb96e2d2524","quote":"van toepassing op handelingen, uitgevoerd door [5 , in opdracht van of na goedkeuring of machtiging van]5 de beheerder van de waterloop of gracht, of op stedenbouwkundige handelingen met betrekking tot afbraak, vermeld in hoofdstuk 13]4."},{"id":"e8","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-413f6dff82de3eb96e2d2524","quote":"(5)<BVR 2024-06-07/26, art. 2, 021; Inwerkingtreding : 01-01-2025>"},{"id":"e9","sourceId":"flemish-permit-government-decree-2015","passageId":"p-c0164bf024c85d4d3b0c00c9","versionId":"1284443","versionStart":"2017-02-23","quote":"In artikel 1.3 van hetzelfde besluit worden de woorden \"stedenbouwkundige vergunningen\" vervangen door de woorden \"omgevingsvergunningen voor stedenbouwkundige handelingen\"."},{"id":"e10","sourceId":"flemish-permit-free-acts-decree-2010-07-16-codex","passageId":"p-03c47f66de1acf65fdf8a19a","versionId":"1285442","versionStart":"2017-02-23","quote":"De bepalingen van dit besluit zijn van toepassing, voor zover deze handelingen niet strijdig zijn met de voorschriften van gewestelijke, provinciale of gemeentelijke stedenbouwkundige verordeningen, of met de uitdrukkelijke voorwaarden van omgevingsvergunningen voor stedenbouwkundige handelingen."},{"id":"e11","sourceId":"flemish-permit-free-acts-amendment-decree-2016-07-15","passageId":"p-b41d391572d3f468a95d5425","versionId":"1299003","versionStart":"2016-09-29","quote":"In artikel 1.3 van hetzelfde besluit wordt tussen de woorden \"de voorschriften van\" en de woorden \"stedenbouwkundige verordeningen\" de woorden \"gewestelijke, provinciale of gemeentelijke\" ingevoegd."},{"id":"e12","sourceId":"flemish-permit-free-acts-amendment-decree-2016-07-15","passageId":"p-b64ca42d38b6b67f6895f3df","versionId":"1298999","versionStart":"2016-09-29","quote":"(zie ook de verduidelijking van het begrip verordeningen in artikel 1.3, waardoor niet enkel gemeentelijke verordeningen nageleefd moeten worden, maar ook gewestelijke en provinciale)"},{"id":"e13","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-7586c4a72d68980d67d91330","quote":"minder dan vijftien jaar oude verkavelingsvergunningen of minder dan vijftien jaar oude omgevingsvergunningen voor het verkavelen van gronden]3 die niet opgenomen zijn in de gemeentelijke lijst, opgemaakt in toepassing van artikel 4.4.1, § 3 van de Vlaamse Codex Ruimtelijke Ordening."},{"id":"e14","sourceId":"vcro-codex","passageId":"p-0b1ebeed58d3a71c17d879b1","versionId":"1510518","versionStart":"2026-03-01","quote":"Handelingen waarvoor een milieueffectenrapport, een passende beoordeling of een mobiliteitsstudie moet worden opgemaakt, worden uitgesloten van de lijst van handelingen waarvoor in afwijking van artikel 4.2.1 geen omgevingsvergunning voor stedenbouwkundige handelingen vereist is."}],"actor":{"text":"Anyone relying on an exemption of the decree (building owner, contractor) for urban-development acts in Flanders.","evidenceIds":["e1","e4"]},"action":{"text":"Can rely on an exemption only within these general limits; outside them, a permit or other authorisation may still be needed.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"Other rules still apply, in particular heritage permissions (protected monuments, townscapes, landscapes, archaeological sites) and archaeology rules.","evidenceIds":["e1"]},{"text":"The acts must not conflict with the prescriptions of regional, provincial or municipal urban-development regulations (stedenbouwkundige verordeningen), nor with the express conditions of environmental permits for urban-development acts. This is the wording of the Codex Vlaanderen text (version from 23 February 2017) and follows from the two amending articles: art. 2 of the decree of 15 July 2016 inserts \"gewestelijke, provinciale of gemeentelijke\" before \"stedenbouwkundige verordeningen\" (its explanatory report: not only municipal but also regional and provincial regulations must be respected), and art. 664 of the decree of 27 November 2015 replaces \"stedenbouwkundige vergunningen\" by \"omgevingsvergunningen voor stedenbouwkundige handelingen\". The Justel consolidation instead shows the 2015 replacement in place of \"stedenbouwkundige verordeningen\" and keeps \"stedenbouwkundige vergunningen\" at the end; it departs from both amending instruments.","evidenceIds":["e2","e9","e10","e11","e12"]},{"text":"The acts must not conflict with municipal spatial implementation plans, special plans of aanleg, or subdivision permits (verkavelingsvergunningen) or environmental permits for subdividing land (omgevingsvergunningen voor het verkavelen van gronden) less than fifteen years old that are not on the municipal list drawn up under art. 4.4.1, § 3, of the Flemish Spatial Planning Code.","evidenceIds":["e3","e13"]}],"exceptions":[{"text":"The decree does not apply to acts for which an EIA, an appropriate assessment or a mobility study must be drawn up. VCRO art. 4.2.3, second paragraph (Codex version from 1 March 2026), likewise excludes acts needing an EIA, an appropriate assessment or a mobility study from the list of permit-free acts.","evidenceIds":["e4","e14"]},{"text":"The decree does not apply to acts wholly or partly in the five-metre strip from the top of the bank of classified watercourses (and in their bed), in servitude zones along ditches of general interest or in delineated riparian zones.","evidenceIds":["e5","e6"]},{"text":"It does apply there to acts carried out by, on behalf of or with the approval or authorisation of the watercourse or ditch manager, and to demolition under chapter 13.","evidenceIds":["e7"]}],"timing":[{"text":"The current wording of art. 1.6 dates from an amendment in force on 1 January 2025.","evidenceIds":["e8"]}],"quantities":[{"text":"Five-metre strip along classified watercourses; subdivision permits less than fifteen years old.","evidenceIds":["e3","e5"]}],"limitations":["Archived Justel consolidation of the Flemish Government decree of 16 July 2010 on urban-development acts for which no environmental permit is needed (vrijstellingsbesluit, SHA-256 6a35a78a…); its header states text updates up to 26 November 2026. The passages carry no version dates and the extraction replaces the degree sign and accented letters with a replacement character. The archived Codex Vlaanderen consolidation (flemish-permit-free-acts-decree-2010-07-16-codex) lists the versions of arts. 1.2 to 1.6 with no end date and no future article version; whether the quoted text is the one in force on 23 December 2026 was not otherwise verified.","Arts. 1.2, 1.3 and 1.4 (p-32e33dc16e3d55ae29dc54c0, p-f4fca4e60d9b76ab34f1a436, p-7586c4a72d68980d67d91330) are outside this batch and cited as context; art. 1.2 shows one amendment with entry into force 'onbepaald'.","VCRO art. 4.2.3 was read (archived vcro-codex, p-0b1ebeed58d3a71c17d879b1); VCRO art. 4.4.1, § 3, and the Integrated Water Policy Decree definitions were not read.","Art. 1.3 settled on 10 December 2026: the Codex Vlaanderen consolidation (flemish-permit-free-acts-decree-2010-07-16-codex, p-03c47f66de1acf65fdf8a19a), art. 2 of the amending decree of 15 July 2016 (flemish-permit-free-acts-amendment-decree-2016-07-15, p-b41d391572d3f468a95d5425, with its report p-b64ca42d38b6b67f6895f3df) and art. 664 of the decree of 27 November 2015 agree; the Justel wording (p-f4fca4e60d9b76ab34f1a436) is an error of that consolidation and is not followed. Arts. 1.2 and 1.4 to 1.6 read the same in both consolidations.","This is the companion proposition on arts. 1.2 to 1.6 that the other propositions on this decree refer to.","For Flie: whether a job is permit-free depends on facts Flie cannot verify (zoning, whether the building is mainly permitted or deemed permitted, heritage status, distances, plans). Flie may at most record the company's own assessment for a site as unvalidated office data; it must not decide that no permit is needed.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-23: after a GPT-6.2 review (gpt62-lr7c-20261220-1723), the art. 1.4 condition now names both kinds of subdivision permit and the municipal list of art. 4.4.1, § 3, VCRO (e13), and the title names the manager of the watercourse or ditch, as art. 1.6, second paragraph, reads. The art. 1.3 conclusion is unchanged. The general limits stay in this one companion record, which the other records of this decree cite.","LR5 improvement 2026-12-23: after a blind Opus final review (claude-w25-rev-a), the art. 1.5 exclusion now also cites VCRO art. 4.2.3, second paragraph, and the currency limitation records that the Codex versions of arts. 1.2 to 1.6 have no end date and no future version."]}
```

## lk-4f6ad5e4-9c75-4e6f-99dc-657469c37cee

- inputSha256: `22b87b5d35f1b7416ca4dfbd879c93665a9f97502b66dc032c283580109f75fe`
- dependencyDigests: `{}`
- passages: flemish-permit-free-acts-decree-2010-07-16/p-ed5e1ae7866cf652e1b9ccb1 (context), flemish-permit-free-acts-decree-2010-07-16/p-d99b55289ffa103f47c16146 (cited), flemish-permit-free-acts-decree-2010-07-16/p-415c8a8feaa7de46905f3b29 (context), flemish-permit-free-acts-decree-2010-07-16/p-8875e1801c927d596c64b197 (context), flemish-permit-free-acts-decree-2010-07-16/p-cc97b77cfc8a04a3df02d513 (cited), flemish-permit-free-acts-decree-2010-07-16/p-5e852954790032a399c3d2f7 (context), vcro-codex/p-261f462533f1b4e97905c671 (context), vcro-codex/p-cbd7e860d2a5a3d63def2606 (cited), vcro-codex/p-18adde10734ce595d8e147f5 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-4f6ad5e4-9c75-4e6f-99dc-657469c37cee","kind":"exception","title":"Permit-free acts decree art. 7.2 (Justel text updated to 26 November 2026): no urban-development permit is needed for the temporary placement of constructions other than advertising devices if, on the same property (adjoining cadastral parcels of the same owner count as one property), a maximum of four periods of thirty consecutive days per calendar year is not exceeded (each period starts on the first day of placement and periods do not overlap), the placement is not in a spatially vulnerable area other than a park area, it does not jeopardise the general zoning of the area, and it involves no deforestation, change of vegetation or small landscape elements, significant relief change or change of water bodies","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-d99b55289ffa103f47c16146","quote":"is niet nodig voor de tijdelijke plaatsing van constructies, met uitzondering van publiciteitsinrichtingen, op voorwaarde dat aan de volgende voorwaarden voldaan is :"},{"id":"e2","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-d99b55289ffa103f47c16146","quote":"1� [2 op hetzelfde goed wordt een maximale duur van vier periodes van dertig aaneengesloten dagen per kalenderjaar niet overschreden. Op de eerste dag van de plaatsing van de constructie begint de periode van dertig dagen te lopen, ongeacht of de constructie de volle dertig dagen geplaatst blijft. De periodes van dertig dagen kunnen aaneengesloten zijn, maar overlappen elkaar niet;]2"},{"id":"e3","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-d99b55289ffa103f47c16146","quote":"2� de plaatsing gebeurt niet in een ruimtelijk kwetsbaar gebied, met uitzondering van parkgebied;\n3� de constructies brengen de verwezenlijking van de algemene bestemming van het gebied niet in het gedrang;\n4� de plaatsing gaat niet gepaard met een ontbossing, een wijziging van vegetatie of kleine landschapselementen, een aanmerkelijke reli�fwijziging of een wijziging van waterlichamen.]1"},{"id":"e4","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-cc97b77cfc8a04a3df02d513","quote":"4° het goed : het kadastrale perceel of de kadastrale percelen waarop de handelingen betrekking hebben, of, voor de percelen zonder kadastraal nummer, de grond of de gronden waarop de handelingen betrekking hebben;[4 Hierbij worden de aangrenzende kadastrale percelen, die dezelfde eigenaar hebben, beschouwd als deel uitmakend van het goed]4;"},{"id":"e5","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-d99b55289ffa103f47c16146","quote":"(1)<BVR 2014-01-17/15, art. 7, 004; Inwerkingtreding : 28-02-2014>\n(2)<BVR 2016-07-15/42, art. 21, 008; Inwerkingtreding : 29-09-2016>\n(3)<BVR 2015-11-27/29, art. 674, 009; Inwerkingtreding : 23-02-2017>"},{"id":"e6","sourceId":"vcro-codex","passageId":"p-cbd7e860d2a5a3d63def2606","versionId":"1548759","versionStart":"2026-08-20","quote":"10° ruimtelijk kwetsbare gebieden :\na) de volgende gebieden, aangewezen op plannen van aanleg :"},{"id":"e7","sourceId":"vcro-codex","passageId":"p-cbd7e860d2a5a3d63def2606","versionId":"1548759","versionStart":"2026-08-20","quote":"11) parkgebieden,"}],"actor":{"text":"Anyone temporarily placing constructions (for example a tent, stand or temporary unit) on a property, including a company setting up for an event or short job.","evidenceIds":["e1"]},"action":{"text":"May place temporary constructions, except advertising devices, without an environmental permit for urban-development acts, within the limits.","evidenceIds":["e1"]},"conditions":[{"text":"Not in a spatially vulnerable area (except park area); not jeopardising the general zoning of the area; no deforestation, change of vegetation or small landscape elements, significant relief change or change of water bodies. 'Spatially vulnerable area' is not defined in art. 1.1 of this decree; the Flemish Spatial Planning Code defines 'ruimtelijk kwetsbare gebieden' in art. 1.1.2, 10°, for the application of that codex, and its list of areas designated on plans of aanleg includes park areas (parkgebieden). That the decree uses this definition is a reading, not stated in the decree.","evidenceIds":["e3","e6","e7"]},{"text":"'The same property' (hetzelfde goed) is the cadastral parcel or parcels concerned (or, without cadastral number, the land concerned); adjoining cadastral parcels with the same owner count as part of the property (art. 1.1, 4°).","evidenceIds":["e2","e4"]}],"timing":[{"text":"At most four periods of thirty consecutive days per calendar year on the same property; each period starts on the first day of placement even if removed earlier; periods may follow each other but do not overlap.","evidenceIds":["e2"]},{"text":"According to the Justel footnotes, art. 7.2 was inserted by an amendment in force on 28 February 2014, the current wording of 1° (four periods of thirty consecutive days) dates from 29 September 2016 and the term 'omgevingsvergunning voor stedenbouwkundige handelingen' from 23 February 2017. The earlier wording of 1° was not reconstructed.","evidenceIds":["e5"]}],"quantities":[{"text":"Four periods of thirty days per calendar year.","evidenceIds":["e2"]}],"limitations":["Archived Justel consolidation of the Flemish Government decree of 16 July 2010 on urban-development acts for which no environmental permit is needed (vrijstellingsbesluit, SHA-256 6a35a78a…); its header states text updates up to 26 November 2026. The passages carry no version dates and the extraction replaces the degree sign and accented letters with a replacement character. Whether the quoted text is the one in force on 9 December 2026 was not verified.","Temporary acts needed to carry out permitted, notified or exempt works, and movable constructions during renovation or rebuilding, fall under art. 7.1 (companion proposition lk-ee178905-8769-4ce3-8812-a3e4156cf2e5), not under this article; art. 7.3 (temporary change of the main function of an existing building) is a separate exemption not stated here. The Council of State advice of 4 May 2010 (in this source, not normative) called the zoning condition of the draft art. 7.2, 3°, vague.","The general limits of arts. 1.2 to 1.6 apply to every exemption in this decree (other legislation such as heritage and archaeology, conflicting permit conditions, plans and recent subdivision permits, acts needing an EIA, appropriate assessment or mobility study, watercourse strips); see the companion proposition on those articles.","For Flie: whether a job is permit-free depends on facts Flie cannot verify (zoning, whether the building is mainly permitted or deemed permitted, heritage status, distances, plans). Flie may at most record the company's own assessment for a site as unvalidated office data; it must not decide that no permit is needed.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-23: after a GPT-6.2 review (gpt62-lr7c-20261220-1723), verified against arts. 1.1, 4°, 7.1, 7.2 and 7.3: added the definition of property from art. 1.1, 4° (adjoining parcels of the same owner count together), the amendment dates that the Justel footnotes give for art. 7.2, and the distinction from arts. 7.1 and 7.3. The four conditions of art. 7.2 are unchanged.","LR5 improvement 2026-12-23: after a blind Opus final review (claude-w25-rev-a), added the definition of spatially vulnerable areas in VCRO art. 1.1.2, 10° (archived vcro-codex, version from 20 August 2026, p-cbd7e860d2a5a3d63def2606), which lists park areas, as context for the first condition."]}
```

## lk-8d1905c8-ea5a-4e4a-84d3-33793b6eac6d

- inputSha256: `0885a92b221a81b4092b803cb553905a9a23ca51ccba36f6f7e37845c3d9969c`
- dependencyDigests: `{"lk-5123126d-fcac-4e8b-bc2e-dffc8ee28213": "23b6701a0d84f7fff32f0758afcb9208668b0ad3c77a5fa7acbcc1c11ac7a4a9"}`
- passages: flemish-vlarem-ii-1995/p-4a670db8708e3fb17d08efb8 (context), flemish-vlarem-ii-1995/p-2a81824dcea2fa57d8d5fe02 (cited), flemish-vlarem-ii-1995/p-881f420ca36d5cf9967370da (context), flemish-vlarem-ii-1995/p-e88c1571299869c1bd31f039 (context), flemish-vlarem-ii-1995/p-43a2c3799b69fe5f7930a825 (cited), flemish-vlarem-ii-1995/p-9394f3dcd2d465bc22b58fdc (context), flemish-vlarem-ii-1995/p-87fd1d1174fb9dab07442b57 (context), flemish-vlarem-ii-1995/p-63fd265cf3468851b75d0c71 (cited), flemish-vlarem-ii-1995/p-ec79adfa2d6eab029f540493 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8d1905c8-ea5a-4e4a-84d3-33793b6eac6d","kind":"obligation","title":"VLAREM II art. 4.4.7.2.4 (version from 1 October 2019), which art. 4.4.7.2.3 applies, unless the environmental permit provides otherwise, only to installations with a storage capacity for dusty substances of more than 5,000 m² of ground area or a transshipment of dusty substances of more than 70,000 tonnes a year (average of the three previous calendar years, or expected in the coming calendar year): information on the maintenance of the technical installations referred to in art. 4.4.7.1.1, § 2 (installations that can cause dust emissions and dust-reduction installations) is kept and made available for inspection by the supervising authority","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2a81824dcea2fa57d8d5fe02","versionStart":"2019-10-01","quote":"Informatie over onderhoudsbeurten voor de technische installaties, vermeld in artikel 4.4.7.1.1, § 2, wordt bijgehouden en wordt ter inzage gehouden van de toezichthouder."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-43a2c3799b69fe5f7930a825","versionStart":"2017-02-23","quote":"Artikel 4.4.7.2.4 tot en met 4.4.7.2.9 zijn, tenzij anders bepaald in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, van toepassing op inrichtingen die een van de volgende kenmerken vertonen :\n1° een opslagcapaciteit voor stuivende stoffen van meer dan 5 000 m2 grondoppervlakte;\n2° een over de drie voorgaande kalenderjaren gemiddelde overslaghoeveelheid van stuivende stoffen van meer dan 70.000 ton per jaar;\n3° een in het komende kalenderjaar verwachte overslaghoeveelheid van stuivende stoffen van meer dan 70 000 ton per jaar."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-63fd265cf3468851b75d0c71","versionStart":"2013-04-19","quote":"§ 2. De technische installaties die stofemissies kunnen veroorzaken, en de installaties voor de reductie van de stofemissies worden tijdig onderhouden en gecontroleerd om stofemissies te minimaliseren."}],"actor":{"text":"Operator of a classified installation covered by section 4.4.7 (non-ducted dust emissions) that has one of the characteristics of art. 4.4.7.2.3, unless its environmental permit provides otherwise.","evidenceIds":["e1","e2"]},"action":{"text":"Keep information on maintenance of the technical installations referred to in art. 4.4.7.1.1, § 2 (technical installations that can cause dust emissions and installations for the reduction of dust emissions) and hold it available for inspection by the supervising authority.","evidenceIds":["e1","e3"]},"conditions":[{"text":"Art. 4.4.7.2.4 applies only to installations with a storage capacity for dusty substances of more than 5,000 m² of ground area, or an average transshipment over the three previous calendar years, or an expected transshipment in the coming calendar year, of more than 70,000 tonnes a year (art. 4.4.7.2.3).","evidenceIds":["e2"]},{"text":"The installations concerned are those of art. 4.4.7.1.1, § 2: technical installations that can cause dust emissions and installations for the reduction of dust emissions, which are maintained and checked in time to minimise dust emissions.","evidenceIds":["e3"]}],"exceptions":[{"text":"The environmental permit may provide otherwise.","evidenceIds":["e2"]}],"quantities":[{"text":"More than 5,000 m² storage ground area; more than 70,000 tonnes of transshipment a year.","evidenceIds":["e2"]}],"limitations":["Archived Codex Vlaanderen plain-text VLAREM II (Flemish government decree of 1 June 1995). Force: the archived Codex copy of the versions in force on 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) shows art. 4.4.7.2.4 (from 1 October 2019), art. 4.4.7.2.3 (from 23 February 2017) and art. 4.4.7.1.1 (from 19 April 2013) with an open end and the quoted wording; the Official Gazette texts of the amending decrees were not read, and force on 23 December 2026 was not verified.","The size thresholds of art. 4.4.7.2.3 are the subject of proposition lk-5123126d-fcac-4e8b-bc2e-dffc8ee28213, which also quotes art. 4.4.7.2.4; a small contractor depot below the thresholds is not bound by this record duty.","Art. 4.4.7.1.1 § 2 (now quoted as e3) covers technical installations that can cause dust emissions and dust-reduction installations, which must be maintained and checked in time and whose dust filters are replaced in time; neither art. 4.4.7.1.1 § 2 nor art. 4.4.7.2.4 sets a retention period or format for the information.","Applicability to a contractor's depot, crusher or screening installation depends on classification and permit conditions, which were not checked.","LR5 improvement 2026-12-23: following a GPT-6.2 initial review (chatgpt-p1020-20261214-2105) and a blind Opus initial review (claude-w25-rev-b), the title now states the conditional scope of art. 4.4.7.2.3 and the permit proviso, art. 4.4.7.1.1, § 2 is quoted directly (e3), the record depends on the threshold record lk-5123126d-fcac-4e8b-bc2e-dffc8ee28213, and the force check cites the Codex copy of 13 December 2026. No retention period was added: none is in the text.","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; empty arrays do not establish the absence of conditions, exceptions or deadlines."],"relationships":[{"type":"DEPENDS_ON","target":"lk-5123126d-fcac-4e8b-bc2e-dffc8ee28213","evidenceIds":["e2"],"note":"Art. 4.4.7.2.3 makes art. 4.4.7.2.4 applicable only to installations above its thresholds, unless the permit provides otherwise; lk-5123126d states that scope rule."}]}
```

## lk-910f502f-5d67-4930-a03c-85dcdc6a481b

- inputSha256: `0b15b588a7240da3e17fa69337f1675cfe7fc5c5d3142df29474a005055b3609`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-c5f4b7eabea63239b772b123 (context), flemish-vlarem-ii-1995/p-2b6f00368beb26670be05275 (cited), flemish-vlarem-ii-1995/p-de8440efc0ed7a8a85333b39 (context), flemish-vlarem-ii-1995/p-03e73f6c3f5f174fa8148992 (context), flemish-vlarem-ii-1995/p-0f774482b41e248fe316019b (cited), flemish-vlarem-ii-1995/p-28bbdbf39532d9e4451d2714 (context), flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03/p-a9bf651e42ad60929745d4da (context), flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03/p-c91c23bcbc4e1b8c95d727cb (cited), flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03/p-f6349bf9bb4aa7fb25ab0519 (context), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-628a88590184136c92f453f6 (context), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-eebc543041c06a7aaa448dce (cited), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-979e99f35465cf5f126c90a1 (context), flemish-water-catchment-activities-decree-1985/p-cffc124eaa6637b16eef6c5a (cited), flemish-water-catchment-activities-decree-1985/p-91403191b54437be8b997a28 (cited), flemish-water-catchment-activities-decree-1985/p-d55bf7c4a66ae024c0ecbe42 (context), flemish-water-catchment-activities-decree-1985/p-d00e896e3ab464ce1ecc982d (cited), flemish-water-catchment-activities-decree-1985/p-a9209bfe4a3b843a56a674a7 (context), flemish-water-catchment-activities-decree-1985/p-5c83d20e92824fc138baf3ee (context), flemish-water-catchment-activities-decree-1985/p-6dfefa481af95077a88b2796 (context), flemish-water-catchment-activities-decree-1985/p-dc8f97b9824d5261ebc0ba88 (cited), flemish-water-catchment-activities-decree-1985/p-2c23db7b867ae67cb3117ef2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-910f502f-5d67-4930-a03c-85dcdc6a481b","kind":"obligation","title":"Flemish VLAREM II art. 6.5.2.1 (private heating-oil tanks under 5,000 kg, above-ground): without prejudice to the rules for water-catchment and protection zones, fuel may be stored above ground only in tanks of metal, reinforced thermosetting plastic or stainless steel, in prefabricated concrete cylinders containing a metal tank, in other plastic tanks that passed a pressure test of at least one hour at 30 kPa over- or underpressure after placement and before use, or in storage systems offering the same guarantees against soil and groundwater pollution as accepted by an environmental expert recognised for tanks, whose signed certificate is kept for the supervisor","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2b6f00368beb26670be05275","versionStart":"2013-09-20","quote":"Onverminderd de bepalingen van het besluit van de Vlaamse Regering van 27 maart 1985 houdende reglementering van de handelingen binnen de waterwingebieden en de beschermingszones is de opslag van brandstoffen in bovengronds geplaatste houders toegelaten in :"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2b6f00368beb26670be05275","versionStart":"2013-09-20","quote":"1° houders uit metaal;\n2° houders uit gewapend thermohardende kunststoffen;\n3° houders uit roestvrij staal;\n4° prefabconstructies bestaande uit een prefab betonnen cilindrische houder waarin een metalen houder is geplaatst;"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2b6f00368beb26670be05275","versionStart":"2013-09-20","quote":"5° houders uit kunststoffen andere dan gewapende thermohardende kunststoffen, op voorwaarde dat zij na de plaatsing en voor het in gebruik nemen ervan een drukproef hebben doorstaan gedurende ten minste één uur bij een overdruk of een onderdruk van 30 kPa."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2b6f00368beb26670be05275","versionStart":"2013-09-20","quote":"6° opslagsystemen die naar voorkoming van bodem- en/of grondwaterverontreiniging toe dezelfde waarborgen bieden als voormelde houders; deze opslagsystemen moeten worden aanvaard door een milieudeskundige erkend in de discipline houders voor gassen of gevaarlijke stoffen; een attest van deze aanvaarding wordt opgesteld en ondertekend door de voormelde milieudeskundige; dit attest wordt ter inzage gehouden van de toezichthouder."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0f774482b41e248fe316019b","versionStart":"2025-01-01","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op particuliere opslaginstallaties waarvan de stookolietank een inhoud heeft van minder dan 5.000 kg."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0f774482b41e248fe316019b","versionStart":"2025-01-01","quote":"dienstig voor de verwarming van een onroerend goed dat hoofdzakelijk als woongelegenheid wordt gebruikt."},{"id":"e9","sourceId":"flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03","passageId":"p-c91c23bcbc4e1b8c95d727cb","versionId":"1553163","versionStart":"2026-11-03","quote":"6.4. | opslagplaatsen voor brandbare vloeistoffen met een totale opslagcapaciteit van:\n| 1° | | 200 l tot en met 50.000 l uitgezonderd de gezamenlijke opslag van minder dan 5 ton gasolie, diesel, lichte stookolie en gelijkaardige brandstoffen bij de woonfunctie van een onroerend goed dat hoofdzakelijk als woongelegenheid wordt gebruikt | | | | | 3\n| 2° | | meer dan 50.000 l tot en met 5.000.000 l | | | | | 2 | | | | A*"},{"id":"e10","sourceId":"flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03","passageId":"p-eebc543041c06a7aaa448dce","versionId":"1553166","versionStart":"2026-11-03","quote":"17.3.2.1.1. | gasolie, diesel, lichte stookolie en gelijkaardige vloeistoffen met een vlampunt ≥ 55 °C met een gezamenlijke opslagcapaciteit van:\n17.3.2.1.1. | 1° | a) | | | 5 ton tot en met 20 ton als de inrichting hoort bij de woonfunctie van een onroerend goed dat hoofdzakelijk als woongelegenheid wordt gebruikt | | 3"},{"id":"e11","sourceId":"flemish-water-catchment-activities-decree-1985","passageId":"p-cffc124eaa6637b16eef6c5a","versionId":"1035713","quote":"2° het indirect lozen, deponeren, opslaan op of in de bodem, uitstrooien en het vervoeren van stoffen van lijst I of II, uitgezonderd indien:"},{"id":"e12","sourceId":"flemish-water-catchment-activities-decree-1985","passageId":"p-cffc124eaa6637b16eef6c5a","versionId":"1035713","quote":"- het de opslag van koolwaterstoffen betreft, voor zover de opslagtank voldoet aan de bepalingen van titel II van het Vlarem;"},{"id":"e13","sourceId":"flemish-water-catchment-activities-decree-1985","passageId":"p-d00e896e3ab464ce1ecc982d","versionId":"1213119","versionStart":"2015-01-01","quote":"7. Minerale oliën en koolwaterstoffen."},{"id":"e14","sourceId":"flemish-water-catchment-activities-decree-1985","passageId":"p-91403191b54437be8b997a28","versionId":"1035714","quote":"3° het indirect lozen, deponeren, opslaan op of in de bodem, uitstrooien en het vervoeren van stoffen van lijst I of II, uitgezonderd indien:"},{"id":"e15","sourceId":"flemish-water-catchment-activities-decree-1985","passageId":"p-dc8f97b9824d5261ebc0ba88","versionId":"1213117","versionStart":"2015-01-01","quote":"In de waterwingebieden en beschermingszones type I zijn uitsluitend volgende handelingen toegelaten:\n1° de handelingen die noodzakelijk zijn voor de produktie van drinkwater;\n2° de handelingen die de bescherming van het grondwater tot doel hebben;\n3° de handelingen die de kwaliteit van het grondwater niet kunnen verontreinigen op voorwaarde dat:"},{"id":"e16","sourceId":"flemish-water-catchment-activities-decree-1985","passageId":"p-dc8f97b9824d5261ebc0ba88","versionId":"1213117","versionStart":"2015-01-01","quote":"a) de betrokken drinkwatermaatschappij een gunstig advies verleent;"}],"actor":{"text":"The text of art. 6.5.2.1 names no addressee; it is a permission rule for the storage of heating fuel in private storage installations of chapter 6.5 (heating-oil tank under 5,000 kg serving a building mainly used as a dwelling), whose owner or user stores the fuel. Installers are relevant to the construction and placement rules, not named here.","evidenceIds":["e1","e5","e6"]},"action":{"text":"Heating fuel is stored above ground only in one of the permitted tank types.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"Chapter 6.5 covers private storage installations whose heating-oil tank holds less than 5,000 kg and that heat a building mainly used as a dwelling.","evidenceIds":["e5","e6"]},{"text":"Other plastic tanks need a pressure test after placement and before use; alternative systems need acceptance and a signed certificate by a recognised environmental expert, kept for the supervisor.","evidenceIds":["e3","e4"]},{"text":"The permission applies without prejudice to the decree of 27 March 1985 on activities within water-catchment areas and protection zones: in a water-catchment area or protection zone type I only acts necessary for drinking-water production, acts aimed at protecting groundwater, or acts that cannot pollute groundwater with a favourable opinion of the drinking-water company (and not treatments banned by its arts. 3 and 5) are allowed; in protection zones type II and III storing list I or II substances (list I includes mineral oils and hydrocarbons) on or in the soil is banned, except storage of hydrocarbons where the tank meets VLAREM II title II. The hydrocarbon exception is worded for zones type II and III only; whether a heating-oil tank is allowed in a type I zone depends on the type I rule and is not settled here (see lk-95a32afc-74fa-4947-bb5d-29ad08132e4c).","evidenceIds":["e1","e15","e16","e11","e12","e13","e14"]}],"timing":[{"text":"The pressure test for other plastic tanks is done after placement and before first use.","evidenceIds":["e3"]}],"quantities":[{"text":"Pressure test of at least one hour at 30 kPa over- or underpressure.","evidenceIds":["e3"]}],"limitations":["Research package rq-a56d1e1a1d9539d84ec20ed2585c767e (flemish-vlarem-ii-1995). Assigned passage p-2b6f00368beb26670be05275 (the passage also carries the start of annex 5.51.5, not relevant); context passage p-0f774482b41e248fe316019b (art. 6.5.1.1, version from 1 January 2025).","Source: VLAREM II (Flemish government decree of 1 June 1995, numac 1995035883), Codex Vlaanderen open-data copy converted to plain text; the passages carry no version ID. Force check (phase-2 follow-up of 9 December 2026): Codex Vlaanderen's consolidation of 9 December 2026 shows art. 6.5.1.1 (version from 1 January 2025) and art. 6.5.2.1 (version from 20 September 2013) as the current versions, with no later or announced future version. Annex 5.17.2 is cited in its version from 1 January 2025, also current on that date. A consolidation is not the Official Gazette: the Gazette texts of the amending decrees were not read.","Art. 6.5.2.2 (version from 1 January 2025, context passage p-4c038979db98f02370a19dbc) requires above-ground tanks to stand in or above a bund unless double-walled or prefabricated with permanent leak detection; art. 6.5.1.3 (overfill system, vent, level gauge) and section 6.5.4 (checks on construction and placement) were not claimed. Separate construction rules are not conditions of this permission rule: art. 6.5.1.1, second subparagraph, requires the installations to be built, transported, placed and connected under annex 5.17.2 and codes of good practice (passage p-0f774482b41e248fe316019b; see lk-e04c5bbd-a55b-40e6-868b-4396e89cf4ee), and art. 6.5.1.4 (version from 1 March 2009, passage p-8de5ce5db15598241ea54e7e) and annex 5.17.2 (version from 1 January 2025, passage p-da22ed0b9544e428d3702f4d) require all openings and connections above the maximum fuel level, except above-ground tanks serving heaters without suction such as stoves. Codex shows art. 6.5.2.1 unchanged since 20 September 2013 (see the force check above).","Phase-2 follow-up: the two 1985 water-catchment decrees are now archived (flemish-water-catchment-activities-decree-1985, arts. 3-4 with no start date in Codex; flemish-water-catchment-delineation-decree-1985). Codex shows no future version on 9 December 2026. Whether a dwelling lies in a protection zone depends on separate delineation decisions and maps that are not archived. The broader zone bans are proposed in lk-95a32afc-74fa-4947-bb5d-29ad08132e4c.","For Flie: heating installers (field service) place such tanks. The work order could carry the tank type, the pressure-test report or the expert's certificate as documents for handover to the client; Flie must not decide whether a tank is permitted.","Applicability context, not a condition of the rule: the classification list (annex 1, version from 3 November 2026) excepts joint storage of less than 5 tonnes of gas oil, diesel, light heating oil and similar fuels serving a building used mainly as a dwelling from rubric 6.4 class 3, and rubric 17.3.2.1.1 starts its class 3 for such storage at 5 tonnes (e9, e10, now cited under applicability).","Force (re-checked): the archived Codex copy of the versions in force on 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) shows art. 6.5.2.1 (from 20 September 2013), art. 6.5.1.1 (from 1 January 2025) and art. 6.5.1.4 (from 1 March 2009) with an open end; force on 23 December 2026 was not verified.","LR5 improvement 2026-12-23: following two blind Opus initial reviews (claude-w25-rev-a, claude-w25-rev-b, package lp-7c228a4a54846a0abb00b48e), the actor no longer names the installer and states that the article names no addressee; the openings-and-connections duty (art. 6.5.1.4 and annex 5.17.2) and the annex 5.17.2 construction rule were moved out of the conditions as separate rules and their quotations (former e7, e8) removed with them; the classification thresholds moved to a limitation as applicability context; the water-catchment reservation now states the type I rule (e16, e17) and that the hydrocarbon exception is worded only for zones type II and III.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"applicability":{"status":"UNKNOWN","jurisdiction":"BE-VLG","evidenceIds":["e5","e6","e9","e10"],"limits":"Chapter 6.5 covers private storage installations whose heating-oil tank holds less than 5,000 kg and that heat a building mainly used as a dwelling; the classification list excepts such joint storage of less than 5 tonnes from rubric 6.4 class 3 and starts rubric 17.3.2.1.1 class 3 at 5 tonnes. Whether a given installation falls under chapter 6.5 was not verified."}}
```

## lk-93589747-222b-4e1c-96c3-a6e0718c930f

- inputSha256: `78354520623461baa786c9dac1a7b8799eee97a8a742d05149497774e92d999c`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-38712ff1d1888cf6e9c0c7f4 (context), flemish-vlarem-ii-1995/p-5727c4816cc103089e9f2a2c (cited), flemish-vlarem-ii-1995/p-c1820457c7641312c85cab86 (cited), flemish-vlarem-ii-1995/p-085f82ec373050ef6fec98f5 (cited), flemish-vlarem-ii-1995/p-06ff185623b00c193c398d18 (context), flemish-vlarem-ii-1995/p-f8087dcd65b95b70472648a5 (cited), flemish-vlarem-ii-1995/p-1bbe4a3d0b85997d8d9927e2 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-93589747-222b-4e1c-96c3-a6e0718c930f","kind":"deadline","title":"VLAREM II art. 5.6.1.3.14 §§ 1, 2 and 4 (above-ground storage of flammable liquids, version from 1 January 2025): installations undergo a limited inspection at least every three years and never more than 40 months apart, and a general inspection with internal cleaning at least every twenty years (for tanks built from 1 January 2025 every twenty years or 75% of the calculated or expected service life, whichever is shorter); tanks up to 20,000 l with flash point up to 100 °C, up to 50,000 l above 100 °C and class 2 stores of liquids solid at ambient temperature need only the limited inspection; equivalent inspections without cleaning need a shorter, risk-based interval; outside water-catchment areas and protection zones a recognised control method may justify other intervals","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5727c4816cc103089e9f2a2c","versionStart":"2025-01-01","quote":"ART. 5.6.1.3.14. (vanaf 2025-01-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c1820457c7641312c85cab86","versionStart":"2025-01-01","quote":"§1. Ten minste om de drie jaar, zonder dat de periode tussen twee opeenvolgende onderzoeken 40 maanden mag overschrijden, worden de installaties aan een beperkt onderzoek onderworpen."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c1820457c7641312c85cab86","versionStart":"2025-01-01","quote":"2° de controle op de doeltreffendheid en de goede werking van het systeem tegen overvulling en het lekdetectiesysteem;"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c1820457c7641312c85cab86","versionStart":"2025-01-01","quote":"g) het onderzoek van de inkuiping voor wat betreft inhoud, dichtheid, verontreiniging, peilputten;"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-085f82ec373050ef6fec98f5","versionStart":"2025-01-01","quote":"§2. Ten minste om de twintig jaar worden de installaties aan een algemeen onderzoek onderworpen. Voorafgaand aan dit onderzoek wordt de houder inwendig gereinigd."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-085f82ec373050ef6fec98f5","versionStart":"2025-01-01","quote":"In afwijking van het eerste lid geldt voor houders die vanaf 1 januari 2025 zijn gebouwd, dat de installatie wordt onderworpen aan een algemeen onderzoek ten minste om de twintig jaar of ten minste om de periode die 75% van de berekende of verwachte levensduur van de houder betreft, vermeld in bijlage 5.17.2, die bij dit besluit is gevoegd, afhankelijk van welke periode de kortste is."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-085f82ec373050ef6fec98f5","versionStart":"2025-01-01","quote":"Voor houders, bestemd voor de opslag van brandbare vloeistoffen met een vlampunt tot 100 °C, met een individueel inhoudsvermogen tot en met 20.000 liter en voor houders, bestemd voor de opslag van brandbare vloeistoffen met een vlampunt van meer dan 100 °C, met een individueel inhoudsvermogen tot en met 50.000 liter alsook voor in klasse 2 ingedeelde opslag van brandbare vloeistoffen die bij omgevingstemperatuur vast zijn, wordt enkel het beperkt onderzoek, vermeld in paragraaf 1, uitgevoerd."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-085f82ec373050ef6fec98f5","versionStart":"2025-01-01","quote":"Evenwaardige onderzoeken kunnen worden uitgevoerd zonder de houder inwendig te reinigen. De periodieke herhaling dient in dit geval korter te zijn dan 20 jaar en deze termijn wordt vastgelegd op basis van een risicoanalyse uitgevoerd door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f8087dcd65b95b70472648a5","versionStart":"2025-01-01","quote":"§4. Voor de houders gelegen buiten de waterwingebieden en de beschermingszones kan van deze termijn, vermeld in paragraaf 1 en 2, afgeweken worden bij gebruik van een controlemethode die toelaat de kwaliteit en de levensduur in te schatten van de tank. De erkenning van laatstgenoemde controlemethode en de bijhorende criteria om de maximale termijn voor de hercontrole te bepalen, gebeurt door de afdeling Milieu, bevoegd voor de omgevingsvergunning, en bijkomend wordt aangetoond dat deze controlemethode als basis dient voor het voorkomen van de milieuschade die kan ontstaan vanaf de eerste controle met dit systeem."}],"actor":{"text":"Operator of a classified above-ground store of flammable liquids.","evidenceIds":["e2"]},"action":{"text":"Has the installations undergo a limited inspection and, where required, a general inspection preceded by internal cleaning of the tank.","evidenceIds":["e2","e5"]},"conditions":[{"text":"The limited inspection covers among other things the overfill and leak-detection systems and the bund (content, tightness, contamination, observation wells).","evidenceIds":["e3","e4"]}],"exceptions":[{"text":"Only the limited inspection is needed for tanks with flash point up to 100 °C and individual capacity up to 20,000 l, tanks with flash point above 100 °C up to 50,000 l, and class 2 stores of flammable liquids that are solid at ambient temperature.","evidenceIds":["e7"]},{"text":"Equivalent inspections without internal cleaning are allowed at a shorter interval than 20 years fixed by a risk analysis of an environmental expert for gas or dangerous-substance tanks.","evidenceIds":["e8"]},{"text":"Outside water-catchment areas and protection zones the periods may be deviated from with a control method recognised by the environmental-permit division that estimates the tank's quality and service life.","evidenceIds":["e9"]}],"timing":[{"text":"Limited inspection at least every three years, never more than 40 months between two inspections.","evidenceIds":["e2"]},{"text":"General inspection at least every twenty years; for tanks built from 1 January 2025 every twenty years or 75% of the calculated or expected service life under annex 5.17.2, whichever is shorter.","evidenceIds":["e5","e6"]},{"text":"Article version from 1 January 2025.","evidenceIds":["e1"]}],"quantities":[{"text":"20,000 l (flash point up to 100 °C) and 50,000 l (flash point above 100 °C) thresholds for the limited-inspection-only regime.","evidenceIds":["e7"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); art. 5.6.1.3.14 is shown in the version 'vanaf 2025-01-01', the only version of these provisions in the archived text. The archived Codex copy of the versions in force on 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) shows the same version with an open end; force on 23 December 2026 and later amendments were not verified.","Chapter 5.6 applies to classified storage of flammable liquids (rubric 6.4 of the classification list, which is annex 1 to VLAREM II and is in this source in the version from 3 November 2026, and in flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03; its thresholds are not restated here); subsection 5.6.1.2 covers underground tanks and 5.6.1.3 above-ground tanks. Whether a company's depot tank falls under rubric 6.4 or, as a dangerous liquid, under rubric 17 and section 5.17.4 (depending on its CLP/GHS02 labelling, see lk-0790c314-d81f-4c19-b221-5fb807f4d6c4), and in which class, was not verified; the environmental permit may set other or additional conditions.","Art. 5.6.1.3.14 § 3 (inspections by an environmental expert, a competent expert or, for heating storage, a recognised fuel-oil technician; p-06ff185623b00c193c398d18) was read as context. The certificate and green/orange/red label follow arts. 5.6.1.3.15-5.6.1.3.16 (lk-6fdadc6a-677f-4814-8051-e6d010cd6126); the parallel rule for dangerous liquids is lk-9ade937a-2bd6-4335-a24d-b09763fd62d7.","Typical depot diesel tanks of a few thousand litres fall in the limited-inspection-only regime if they are classified under rubric 6.4; that classification was not verified.","Related timing rules, not claimed: after an orange label the tank may still be filled for at most six months and a new inspection is carried out before that period ends (art. 5.6.1.3.16, second subparagraph, version from 1 January 2025); for existing tanks (art. 5.6.1.3.17, § 3) and tanks first classified on 1 June 2015 (art. 5.6.1.3.18, § 1) the first general inspection had transitional dates, all past, after which the periodic inspections follow arts. 5.6.1.3.14 and 5.6.1.3.15. They do not change the intervals of art. 5.6.1.3.14.","LR5 improvement 2026-12-23: following a blind Opus initial review (claude-w25-rev-b, package lp-7c228a4a54846a0abb00b48e), the force check cites the Codex copy of 13 December 2026 and a limitation points to arts. 5.6.1.3.16 to 5.6.1.3.18; the claims are unchanged.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-95df0a2e-0e40-435f-a276-1c1d9bb3726c

- inputSha256: `3c5ea31bb36e13a0f948ba2a3882b36529635a35f0fae8b06152cc6e7489ae28`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-f9a8256f1287253ae89bd351 (context), flemish-vlarem-ii-1995/p-31a9b1f7cc90ed2b6bcf7077 (cited), flemish-vlarem-ii-1995/p-290828fc9f7061f4ff54a415 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-f5d8e3da607c1b7aa02d0740 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-1b3baec7ac5ac4e19fad4614 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-5c1df3e74eae1355ec5fdc61 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-fd93bcee6c371474c714f946 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-dffde2ef1225cdc00b7a3de4 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-3bb15fa879f5f8c67804c15e (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-17cf42dd3bf93ad30592b222 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-74a27d9d46563458b224dda1 (context), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-4eedb8a127291e7d94c33c59 (context), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-4bf4b06b5480e65b89710d1e (cited), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-13f7484cf3f6215e8987e104 (context), flemish-vlarem-ii-1995/p-adc21ca0ac2d4ca8a4fc0c2c (context), flemish-vlarem-ii-1995/p-79763a97e0243d22d1ccc04c (cited), flemish-vlarem-ii-1995/p-c7f5aa1adbf73d8e8e7bd4da (context)

```json
{"schemaVersion":"1.1.0","id":"lk-95df0a2e-0e40-435f-a276-1c1d9bb3726c","kind":"threshold","title":"Environmental quality standards for dust deposition (VLAREM II art. 2.5.1.1, §§ 2 and 4, version from 11 December 2026, with annex 2.5.2, wording from 1 January 2024): deposited non-hazardous dust has a guide value of 350 and a limit value of 650 mg/m2/day as a monthly average; lead a guide value of 175 and a limit value of 2,100 µg/m2/day, cadmium a guide value of 18 µg/m2/day and thallium a guide value of 10 µg/m2/day, as annual averages; the guide and limit values apply in all areas other than protection zones (nature areas of scientific value, nature and forest reserves, nature parks), where art. 2.5.1.2, § 2 makes the guide values the limit values; measured with the NILU jar method of NBN T94-101:1976 (dust) or EN 15841:2009 (lead and cadmium), or an equivalent method; no specific standard method exists for thallium","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-31a9b1f7cc90ed2b6bcf7077","versionStart":"2024-01-01","quote":"Bijlage 2.5.2 Milieukwaliteitsnormen voor stofneerslag\nparameter | eenheid | richtwaarde | grenswaarde\nneergeslagen niet-gevaarlijk stof | mg/m2/dag | 350 | 650\nals maandgemiddelde\nlood | μg Pb/m2/dag | 175 | 2100\nals jaargemiddelde\ncadmium | μg Cd/m2/dag | 18 | -\nals jaargemiddelde\nthallium | μg Tl/m2/dag | 10 | -"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-31a9b1f7cc90ed2b6bcf7077","versionStart":"2024-01-01","quote":"Als staalname en analysemethode voor de bepaling van de neergeslagen niet gevaarlijke stof geldt de methode beschreven in de norm NBN T94-101:1976 (Nilu- kruik)."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-31a9b1f7cc90ed2b6bcf7077","versionStart":"2024-01-01","quote":"Elke andere meetmethode volgens een code van goede praktijk die evenwaardig is, is evenwel toegelaten. De vermelde richt- en grenswaarden worden in voorkomend geval omgerekend voor de toepassing van de aangewende meet- en analysemethode."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-31a9b1f7cc90ed2b6bcf7077","versionStart":"2024-01-01","quote":"Als staalname en analysemethode voor de bepaling van lood en cadmium geldt de methode beschreven in de norm EN15841:2009."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-1b3baec7ac5ac4e19fad4614","versionStart":"2026-12-11","quote":"§ 2. Als milieukwaliteitsnormen voor stofneerslag gelden de normen, opgenomen in bijlage 2.5.2."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-fd93bcee6c371474c714f946","versionStart":"2026-12-11","quote":"§ 4. De in bijlage 2.5.1. en 2.5.2. vermelde grens- en richtwaarden zijn van toepassing in alle gebieden, andere dan beschermingszones."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-17cf42dd3bf93ad30592b222","versionStart":"2014-10-04","quote":"§ 2. In de beschermingszones gelden als grenswaarden de richtwaarden vermeld in de bijlagen 2.5.1. en 2.5.2. Voor de parameters waarvoor in deze bijlagen geen richtwaarden zijn vastgesteld gelden als grenswaarden 80 % van de grenswaarden vermeld in deze bijlagen."},{"id":"e8","sourceId":"flemish-vlarem-ii-art-1-1-2-2026-12-12","passageId":"p-4bf4b06b5480e65b89710d1e","versionId":"1533300","versionStart":"2026-12-12","quote":"2° beschermingszone: een geografisch afgebakende zone die vanuit milieu-oogpunt bijzonder moet worden beschermd, namelijk:\na) de natuurgebieden met wetenschappelijke waarde of natuurreservaten, vermeld in artikel 13 van het koninklijk besluit van 28 december 1972 betreffende de inrichting en de toepassing van de ontwerp-gewestplannen en gewestplannen;\nb) de bosreservaten, vermeld in het Bosdecreet van 13 juni 1990;\nc) de natuurreservaten en natuurparken, vermeld in de wet van 12 juli 1973 op het natuurbehoud;"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-31a9b1f7cc90ed2b6bcf7077","versionStart":"2024-01-01","quote":"thallium | μg Tl/m2/dag | 10 | -\nals jaargemiddelde"},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-31a9b1f7cc90ed2b6bcf7077","versionStart":"2024-01-01","quote":"Voor thallium zijn er geen specifieke Europese of Vlaamse normen die de staalname en analysemethode beschrijven."},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-79763a97e0243d22d1ccc04c","versionStart":"2024-01-01","quote":"De richt- en/of grenswaarden, vermeld in bijlage 2.5.2, gelden voor het rekenkundig gemiddelde van het gewogen jaargemiddelde van alle kruiken volgens de VLAREM II-meetstrategie, vermeld in art. 1 en art. 2, binnen het beoordelingsgebied."}],"actor":{"text":"The text sets environmental quality standards; it names no addressee (the standards are used by authorities and in permit conditions).","evidenceIds":["e1","e5"]},"action":{"text":"Assess deposited dust against the guide and limit values, using NBN T94-101:1976 (NILU jar) for non-hazardous dust and EN 15841:2009 for lead and cadmium, or another equivalent method under a code of good practice with converted values; for thallium no specific European or Flemish standard describes sampling and analysis.","evidenceIds":["e1","e2","e3","e4","e10"]},"conditions":[{"text":"Art. 2.5.1.1, § 2 makes the standards of annex 2.5.2 the environmental quality standards for dust deposition; under § 4 the guide and limit values of annexes 2.5.1 and 2.5.2 apply in all areas other than protection zones.","evidenceIds":["e5","e6"]},{"text":"In protection zones (for air pollution: nature areas of scientific value or nature reserves under the 1972 regional-plan decree, forest reserves and nature reserves and parks) the guide values of annexes 2.5.1 and 2.5.2 apply as limit values, and 80 % of the limit values where an annex sets no guide value (art. 2.5.1.2, § 2).","evidenceIds":["e7","e8"]},{"text":"For a measuring network around an installation under annex 2.5.2.a, the guide and limit values apply to the arithmetic mean of the weighted annual means of all jars in the assessment area (annex 2.5.2.a, art. 3).","evidenceIds":["e11"]}],"quantities":[{"text":"Deposited non-hazardous dust: guide value 350, limit value 650 mg/m2/day (monthly average). Lead: guide 175, limit 2,100 µg Pb/m2/day (annual average). Cadmium: guide 18 µg Cd/m2/day (annual average). Thallium: guide 10 µg Tl/m2/day (annual average).","evidenceIds":["e1","e9"]}],"limitations":["These are ambient quality standards, not emission limits for a construction site; whether and how they are applied to dust from building, demolition or crushing activities (for example through permit conditions or measuring networks under annex 2.5.2.a) was not verified.","The table is flattened in the extracted text (the averaging period line follows each row); the thallium row with its annual-average line is quoted separately as e9. Read the official annex before using any value.","Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…), plain text without version IDs; the annex heading gives the start date of the archived wording. The archived Codex copy of the versions in force on 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) shows annex 2.5.2 still in the version from 1 January 2024, art. 2.5.1.1 in a new version from 11 December 2026 (after the air-quality amendment decree of 1 October 2026) whose §§ 2 and 4 keep the wording of the earlier version, and art. 2.5.1.2 from 4 October 2014. Force on 23 December 2026 and the Official Gazette texts were not verified.","LR5 improvement 2026-12-23: following two blind Opus initial reviews (claude-w25-rev-a, claude-w25-rev-b, package lp-7c228a4a54846a0abb00b48e), art. 2.5.1.1, §§ 2 and 4 (legal basis and territorial scope), art. 2.5.1.2, § 2 (protection zones) and the definition of protection zone (art. 1.1.2, version from 12 December 2026) were added, with the annex 2.5.2.a assessment rule, the thallium value in the title and the thallium sampling sentence.","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; empty arrays do not establish the absence of conditions or exceptions, and applicability to a given company, site or installation (classification in the VLAREM I list, permit conditions) was not checked."]}
```

## lk-c2687d0a-492a-4e32-97b2-782ba483e9da

- inputSha256: `8b29b2b15d7766989aaf1c385fb50fd435e1a7097904b51741ee94b1f450e984`
- dependencyDigests: `{}`
- passages: flemish-permit-free-acts-decree-2010-07-16/p-477e9be3f82bd2897ab5a1a6 (context), flemish-permit-free-acts-decree-2010-07-16/p-f52c36f1694baf6daa770830 (cited), flemish-permit-free-acts-decree-2010-07-16/p-0b1acf7eddd53505303ef8b3 (cited), flemish-permit-free-acts-decree-2010-07-16/p-aa137cd6d2f0c5231ed05703 (context), flemish-permit-free-acts-amendment-decree-2026-02-06/p-f3dd292e2fedd6f569638292 (context), flemish-permit-free-acts-amendment-decree-2026-02-06/p-c76b5aa119c5162bef01dd2b (cited), flemish-permit-free-acts-amendment-decree-2026-02-06/p-1b0e006bf276bf16a4b3df62 (context), vcro-codex/p-261f462533f1b4e97905c671 (context), vcro-codex/p-cbd7e860d2a5a3d63def2606 (cited), vcro-codex/p-18adde10734ce595d8e147f5 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-c2687d0a-492a-4e32-97b2-782ba483e9da","kind":"exception","title":"Permit-free acts decree arts. 8.1 and 8.2 (Justel text updated to 26 November 2026): no urban-development permit is needed for re-arranging, in line with their function, only the following sites, whether or not fenced: public cemeteries; public parks, public green zones and publicly accessible zoos; recreation grounds, public or not; public railway domain if the number of tracks is not increased or tracks are re-arranged within existing track bundles; public carpool and park-and-ride car parks and Hoppin points; sports grounds; water-treatment sites including their installations; sites with underground or above-ground installations for producing, transporting and distributing drinking water, electricity or natural gas; airports if the take-off or landing runway is not changed; and motorway service areas; if no covered constructions over 100 m² or buildings over 40 m² are erected; only if the existing sites, buildings and pavements are mainly permitted, the site is not extended and existing buffer and green zones are kept, there is no permit-bound change of function, no demolition of buildings except under chapter 13, no spatially vulnerable area other than parks, no deforestation, significant relief change or change of water bodies, and rainwater falling on the buildings, constructions and pavements is not drained off the site; the 100 m² and 40 m² limits apply from 1 March 2026","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-f52c36f1694baf6daa770830","quote":"is niet nodig voor de herinrichting van de volgende [1 al dan niet omheinde]1 terreinen, als er [4 geen overdekte constructies, groter dan 100 vierkante meter of gebouwen, groter dan 40 vierkante meter]4 opgericht worden en als de herinrichting eigen is aan de functie van het terrein :"},{"id":"e2","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-f52c36f1694baf6daa770830","quote":"6� terreinen voor waterzuivering, met inbegrip van de installaties;\n7� terreinen [1 ondergrondse of bovengrondse]1 met installaties voor de productie, het transport en de distributie van drinkwater, elektriciteit of aardgas;"},{"id":"e3","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-0b1acf7eddd53505303ef8b3","quote":"1� de bestaande terreinen, gebouwen, constructies en verhardingen zijn hoofdzakelijk vergund of vergund geacht;\n2� het terrein wordt niet uitgebreid en de [7 bestaande buffer- en groenzones rond het terrein blijven behouden]7;\n3� er wordt geen vergunningsplichtige functiewijziging uitgevoerd;\n4� [4 de handelingen betreffen niet het slopen of verwijderen van gebouwen, met uitzondering van het slopen of verwijderen, vermeld in hoofdstuk 13]4;\n5� de handelingen zijn niet gesitueerd in ruimtelijk kwetsbaar gebied [1 , met uitzondering van parkgebied]1;\n6� de handelingen gaan niet gepaard met een ontbossing, een aanmerkelijke reli�fwijziging of een wijziging van waterlichamen.\n7� [3 [5 het hemelwater dat op de gebouwen, constructies en verhardingen valt, [6 wordt niet afgevoerd van het eigen terrein]6 ]5]3"},{"id":"e4","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-0b1acf7eddd53505303ef8b3","quote":"(7)<BVR 2026-02-06/03, art. 17, 023; Inwerkingtreding : 01-03-2026>"},{"id":"e5","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-f52c36f1694baf6daa770830","quote":"1� openbare begraafplaatsen,\n2� openbare parken, openbare groenzones en publiek toegankelijke dierentuinen;\n3� al dan niet openbare terreinen voor recreatie;\n4� [4 openbaar spoorwegdomein, als het aantal sporen niet vermeerderd wordt of als het om de herinrichting van sporen binnen bestaande spoorbundels gaat]4;\n[3 4� /1 openbare carpoolparkings, park-and-ride parkings en Hoppinpunten;]3\n5� sportterreinen;"},{"id":"e6","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-f52c36f1694baf6daa770830","quote":"8° luchthavens als de start- of landingsbaan niet gewijzigd wordt;\n[1 9° dienstenzones langs autosnelwegen.]1"},{"id":"e7","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-f52c36f1694baf6daa770830","quote":"(4)<BVR 2026-02-06/03, art. 16, 023; Inwerkingtreding : 01-03-2026>"},{"id":"e8","sourceId":"flemish-permit-free-acts-amendment-decree-2026-02-06","passageId":"p-c76b5aa119c5162bef01dd2b","versionId":"1539342","versionStart":"2026-03-01","quote":"1° in de aanhef worden de woorden “geen gebouwen” vervangen door de woorden “geen overdekte constructies, groter dan 100 vierkante meter of gebouwen, groter dan 40 vierkante meter”;"},{"id":"e9","sourceId":"vcro-codex","passageId":"p-cbd7e860d2a5a3d63def2606","versionId":"1548759","versionStart":"2026-08-20","quote":"10° ruimtelijk kwetsbare gebieden :\na) de volgende gebieden, aangewezen op plannen van aanleg :"},{"id":"e10","sourceId":"vcro-codex","passageId":"p-cbd7e860d2a5a3d63def2606","versionId":"1548759","versionStart":"2026-08-20","quote":"11) parkgebieden,"}],"actor":{"text":"Manager or owner of the listed sites (for example a utility, water-treatment or sports site) and the contractor re-arranging it.","evidenceIds":["e1","e2"]},"action":{"text":"May re-arrange the site in line with its function without an environmental permit for urban-development acts, within the limits.","evidenceIds":["e1","e5"]},"conditions":[{"text":"No covered constructions over 100 m² and no buildings over 40 m²; the re-arrangement is proper to the site's function.","evidenceIds":["e1"]},{"text":"Existing sites, buildings, constructions and pavements mainly permitted or deemed permitted; site not extended; existing buffer and green zones kept; no permit-bound change of function; no demolition of buildings except under chapter 13; not in a spatially vulnerable area other than parks; no deforestation, significant relief change or change of water bodies; rainwater falling on the buildings, constructions and pavements not drained off the site. 'Spatially vulnerable area' is not defined in art. 1.1 of this decree; the Flemish Spatial Planning Code defines 'ruimtelijk kwetsbare gebieden' in art. 1.1.2, 10°, for the application of that codex, and its list of areas designated on plans of aanleg includes park areas (parkgebieden). That the decree uses this definition is a reading, not stated in the decree.","evidenceIds":["e3","e9","e10"]},{"text":"Site-specific qualifications of art. 8.1: public railway domain only if the number of tracks is not increased or the tracks are re-arranged within existing track bundles; airports only if the take-off or landing runway is not changed. The listed site categories, fenced or not, are exhaustive: public cemeteries; public parks, green zones and publicly accessible zoos; recreation grounds, public or not; public railway domain; public carpool and park-and-ride car parks and Hoppin points; sports grounds; water-treatment sites; sites with installations for drinking water, electricity or natural gas; airports; motorway service areas.","evidenceIds":["e5","e2","e6","e1"]}],"timing":[{"text":"The buffer-zone wording of art. 8.2, 2°, dates from an amendment in force on 1 March 2026.","evidenceIds":["e4"]},{"text":"The limits of 100 m² for covered constructions and 40 m² for buildings in the opening words of art. 8.1, and the current wording of item 4°, apply from 1 March 2026 (art. 16 of the decree of 6 February 2026); before, the opening words read 'geen gebouwen' (no buildings).","evidenceIds":["e7","e8"]}],"quantities":[{"text":"Covered constructions up to 100 m², buildings up to 40 m².","evidenceIds":["e1"]}],"limitations":["Archived Justel consolidation of the Flemish Government decree of 16 July 2010 on urban-development acts for which no environmental permit is needed (vrijstellingsbesluit, SHA-256 6a35a78a…); its header states text updates up to 26 November 2026. The passages carry no version dates and the extraction replaces the degree sign and accented letters with a replacement character. Whether the quoted text is the one in force on 9 December 2026 was not verified.","Art. 8.1 (p-f52c36f1694baf6daa770830) is outside this batch's assigned passages and is cited as context for its conditions in art. 8.2. Whether a given site falls within a listed category (for example 'sites with installations for the production, transport and distribution of drinking water, electricity or natural gas') is a question of fact; the categories are not to be extended to other utility or sports sites.","The general limits of arts. 1.2 to 1.6 apply to every exemption in this decree (other legislation such as heritage and archaeology, conflicting permit conditions, plans and recent subdivision permits, acts needing an EIA, appropriate assessment or mobility study, watercourse strips); see the companion proposition on those articles.","For Flie: whether a job is permit-free depends on facts Flie cannot verify (zoning, whether the building is mainly permitted or deemed permitted, heritage status, distances, plans). Flie may at most record the company's own assessment for a site as unvalidated office data; it must not decide that no permit is needed.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-23: after a GPT-6.2 review (gpt62-lr7c-20261220-1723) and two blind Opus reviews (claude-w25-rev-a, claude-w25-rev-b), verified against arts. 8.1 and 8.2 and art. 16 of the decree of 6 February 2026: restored the railway alternative (re-arrangement within existing track bundles), Hoppin points, the airport runway condition and motorway service areas, the rainwater wording of art. 8.2, 7°, and the 1 March 2026 date of the 100 m² / 40 m² limits and of item 4°.","LR5 improvement 2026-12-23: after two blind Opus final reviews (claude-w25-rev-a, claude-w25-rev-b), the title now states the art. 8.1 list as exhaustive, with 'whether or not fenced' (al dan niet omheinde) and recreation grounds 'public or not' (al dan niet openbare); the definition of spatially vulnerable areas in VCRO art. 1.1.2, 10° (archived vcro-codex, p-cbd7e860d2a5a3d63def2606), which lists park areas, is added as context for the second condition."]}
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

### flemish-rainwater-decree-2023 p-b3b325da54cf5b29399eb0f7 (context by lk-049eff59-18f7-46dc-a9b6-038018acc777)

```text
Hoofdstuk 3. Algemene bepalingen (... - ...)
```

### flemish-rainwater-decree-2023 p-77c0ef9e8592b31b2bf060e3 (cited by lk-049eff59-18f7-46dc-a9b6-038018acc777)

```text
Artikel 5. ( 02/10/2023 - ... )
De hemelwaterput, de infiltratie- of buffervoorziening of de vertraagde afvoer wordt uiterlijk bij de ingebruikname van de overdekte constructie of de verharding geplaatst en in gebruik genomen. De hemelwaterput, de infiltratie- of buffervoorziening of de vertraagde afvoer blijft vanaf dan in gebruik. De personen die de hemelwaterput, de infiltratie- of buffervoorziening of de vertraagde afvoer gebruiken, handelen als voorzichtig en redelijk persoon waarbij waterverspilling en -verontreiniging wordt vermeden.
```

### flemish-rainwater-decree-2023 p-5a7a414670d1896b5cdad735 (context by lk-049eff59-18f7-46dc-a9b6-038018acc777)

```text
Artikel 6. ( 02/10/2023 - ... )
Het hemelwater wordt ten allen tijde gescheiden gehouden van het afvalwater. Op openbaar domein worden hemelwater en afvalwater enkel afgevoerd in een gemengd stelsel als dat op basis van het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen toegelaten is. Voor bestaande gebouwen waarin afvalwater en hemelwater niet gescheiden zijn, is een gescheiden stelsel alleen verplicht als daarvoor geen bijkomende leidingen onder of door het bestaande gebouw moeten worden aangelegd.
In het eerste lid wordt verstaan onder bestaande gebouwen: de gebouwen die gebouwd zijn voor 1 februari 2005, of de gebouwen waarop het besluit van de Vlaamse Regering van 1 oktober 2004 houdende vaststelling van een gewestelijke stedenbouwkundige verordening inzake hemelwaterputten, infiltratievoorzieningen, buffervoorzieningen en gescheiden lozing van afvalwater en hemelwater, zoals van kracht op 31 december 2013, niet van toepassing was.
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

### flemish-permit-government-decree-2015 p-15669fa538a338555791d202 (cited by lk-094b16cf-3765-4d54-9197-718ba89652df, lk-1e16879b-8a51-4bcd-9cb8-2f1d6bc08684)

```text
De verandering van een vergund project die betrekking heeft op de vergunningsplichtige exploitatie van een ingedeelde inrichting of activiteit, wordt als een beperkte verandering beschouwd als de verandering geen betekenisvol bijkomend risico inhoudt voor de mens of het milieu en de hinder niet significant vergroot.
De volgende veranderingen van de exploitatie van een ingedeelde inrichting of activiteit worden in elk geval geacht een betekenisvol bijkomend risico voor de mens of het milieu in te houden of de hinder significant te vergroten :
1° de verandering door wijziging en uitbreiding, waarbij de aangevraagde verandering een nieuwe indelingsrubriek met een inrichting of activiteit van de eerste of de tweede klasse omvat;
2° de verandering door toevoeging, vermeld in artikel 5.1.1, 12°, c), van het DABM;
3° de verandering die een uitbreiding van een of meer vergunde inrichtingen of activiteiten met meer dan 50% inhoudt. De procentuele stijging van 50% wordt bepaald ten opzichte van de ingedeelde inrichting of activiteit die is vergund na het doorlopen van een procedure met een openbaar onderzoek;
4° de verandering van een GPBV-installatie die significante negatieve effecten heeft voor de mens of het milieu en de verandering van een GPBV-installatie die op zich voldoet aan de drempelwaarden van een indelingsrubriek die is aangeduid met de letter X in de vierde kolom van de indelingslijst.
```

### flemish-permit-government-decree-2015 p-5d6a793a0a30eb1b8fd9f09b (cited by lk-094b16cf-3765-4d54-9197-718ba89652df, lk-1e16879b-8a51-4bcd-9cb8-2f1d6bc08684)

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

### flemish-permit-government-decree-2015 p-6f225306456045a321d9def3 (context by lk-1e16879b-8a51-4bcd-9cb8-2f1d6bc08684)

```text
De aanvraag wordt ingediend bij de overheid die bevoegd is conform artikel 15 van het decreet van 25 april 2014.
```

### flemish-permit-government-decree-2015 p-2a39630564231c3c48a68b3d (context by lk-1e16879b-8a51-4bcd-9cb8-2f1d6bc08684)

```text
De gewestelijke omgevingsambtenaar is in eerste administratieve aanleg bevoegd om een beslissing te nemen over de volgende vergunningsaanvragen :
1° de vergunningsaanvragen, vermeld in artikel 15 van het decreet van 25 april 2014, waarvoor de Vlaamse Regering in eerste administratieve aanleg bevoegd is, als de aanvragen worden behandeld conform de vereenvoudigde vergunningsprocedure;
2° de vergunningsaanvragen, vermeld in artikel 15 van het decreet van 25 april 2014, waarvoor de Vlaamse Regering in eerste administratieve aanleg bevoegd is, als de aanvragen worden behandeld conform de gewone procedure en het advies van de gewestelijke omgevingsvergunningscommissie in de desbetreffende aanleg niet hoeft te worden gevraagd.
De gewestelijke omgevingsambtenaar is bevoegd om een beslissing te nemen over beroepen tegen beslissingen over vergunningsaanvragen, waarvoor de deputatie in eerste administratieve aanleg bevoegd is, als de aanvragen behandeld zijn conform de vereenvoudigde vergunningsprocedure.
In procedures waarvoor de beslissingsbevoegdheid zich op gewestelijk niveau situeert, is de gewestelijke omgevingsambtenaar gemachtigd om:
1° te beslissen over de toepassing van:
a) de administratieve lus, vermeld in artikel 13 van het decreet van 25 april 2014;
b) het toestaan van wijzigingen aan de vergunningsaanvraag, vermeld in artikel 30, 45 en 64 van het decreet van 25 april 2014;
2° het vergunningsbesluit aan te passen conform artikel 79 van het decreet van 25 april 2014.
De regeling, vermeld in het eerste, tweede en derde lid, houdt niet in dat de Vlaamse Regering de mogelijkheid om beslissingen te nemen, verliest.
```

### flemish-permit-government-decree-2015 p-69895b3f44ba44374f4103b1 (cited by lk-1e16879b-8a51-4bcd-9cb8-2f1d6bc08684)

```text
Conform artikel 17, § 2, van het decreet van 25 april 2014 en met behoud van de toepassing van artikel 17, § 3 en § 4, van het decreet van 25 april 2014 is de vereenvoudigde vergunningsprocedure van toepassing op een vergunningsaanvraag voor :
1° in geval van een project dat uitsluitend betrekking heeft op de vergunningsplichtige exploitatie van een ingedeelde inrichting of activiteit :
a) een beperkte verandering van een ingedeelde inrichting of activiteit als vermeld in artikel 12 van dit besluit;
b) een ingedeelde inrichting of activiteit die uitsluitend tijdelijke inrichtingen of activiteiten omvat als vermeld in artikel 5.1.1, 11°, van het DABM, of de veranderingen daaraan;
c) een ingedeelde inrichting of activiteit die vergunningsplichtig is geworden door aanvulling of wijziging van de indelingslijst;
d) een verandering door wijziging of uitbreiding van een vergunningsplichtige ingedeelde inrichting of activiteit waarbij de aangevraagde verandering uitsluitend een indelingsrubriek van de derde klasse omvat;
e) een verandering door uitbreiding van een vergunningsplichtige ingedeelde inrichting of activiteit waarbij de aangevraagde verandering uitsluitend tijdelijke inrichtingen of activiteiten omvat als vermeld in artikel 5.1.1, 11°, van het DABM.
2° in geval van een project dat uitsluitend betrekking heeft op vergunningsplichtige stedenbouwkundige handelingen, het verkavelen van gronden of de bijstelling van een omgevingsvergunning voor het verkavelen van gronden : de projecten, vermeld in artikel 13 van dit besluit, of veranderingen daaraan;
3° in geval van een project dat uitsluitend betrekking heeft op vergunningsplichtige kleinhandelsactiviteiten met een netto handelsoppervlakte van maximaal 20.000 vierkante meter;
4° in geval van een project dat uitsluitend betrekking heeft op vergunningsplichtige wijzigingen van de vegetatie als vermeld in artikel 9bis, § 7, en artikel 13, § 4 en § 5, van het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu;
5° in geval van een project dat betrekking heeft op minstens twee van de vergunningsplichten, vermeld in artikel 5, 1°, van het decreet van 25 april 2014 : de projecten, vermeld in artikel 14 van dit besluit, of veranderingen eraan.
```

### flemish-permit-government-decree-2015 p-f3c4c9293170448c0da47777 (context by lk-1e16879b-8a51-4bcd-9cb8-2f1d6bc08684)

```text
De vereenvoudigde vergunningsprocedure is van toepassing op :
1° aanvragen voor projecten die stedenbouwkundige handelingen omvatten, de vergunningsaanvragen voor projecten of voor veranderingen daaraan, waarbij de aangevraagde stedenbouwkundige handelingen voldoen aan een van de volgende voorwaarden :
a) de handelingen worden uitgevoerd in een gebied waarvoor een gemeentelijk of provinciaal ruimtelijk uitvoeringsplan, een bijzonder plan van aanleg of een niet-vervallen verkaveling bestaat, en het aangevraagde is in overeenstemming met de bepalingen van het gemeentelijk of provinciaal ruimtelijk uitvoeringsplan, het bijzonder plan van aanleg of de niet-vervallen verkaveling;
b) de handelingen hebben geen betrekking op :
1) i) het oprichten van gebouwen of constructies met een hoogte van meer dan twintig meter;
ii) het verbouwen van lagere gebouwen of constructies waardoor die een hoogte van meer dan twintig meter bereiken;
iii) het verhogen van gebouwen of constructies die hoger zijn dan twintig meter met meer dan vijf meter;
2) het oprichten of wijzigen van infrastructuurwerken met een lengte van meer dan 500 meter;
3) uitgevoerd buiten industriegebied in de ruime zin :
i) het oprichten van gebouwen of constructies met een bruto grondoppervlakte van meer dan 500 vierkante meter;
ii) het verbouwen van kleinere gebouwen en constructies waardoor die dezelfde oppervlakte bereiken;
iii) het uitbreiden van gebouwen of constructies met meer dan 500 vierkante meter;
4) uitgevoerd buiten een industriegebied in de ruime zin :
i) het oprichten van gebouwen of constructies met een brutovolume van meer dan 3000 kubieke meter;
ii) het verbouwen van kleinere gebouwen of constructies waardoor die een brutovolume van meer dan 3000 kubieke meter bereiken;
iii) het uitbreiden van gebouwen of constructies met meer dan 3000 kubieke meter;
5) uitgevoerd buiten een industriegebied in de ruime zin en telkens met een grondoppervlakte van meer dan 1000 vierkante meter :
i) het ontbossen;
ii) het aanmerkelijk wijzigen van het reliëf van de bodem;
iii) het gewoonlijk gebruiken, aanleggen of inrichten van een grond;
```

### flemish-permit-free-acts-decree-2010-07-16 p-5e852954790032a399c3d2f7 (context by lk-37e9d586-bb62-4535-84c5-998610ba3c5e, lk-4f6ad5e4-9c75-4e6f-99dc-657469c37cee)

```text
14° woongebied in de ruime zin : elk gebied, bestemd voor de oprichting van residentiële woningen, ook als het onderworpen is aan bijzondere voorwaarden;
15° [5 zijgevel: een gevel die niet gericht is op een voorliggende weg en die zich bevindt aan de zijkant van het hoofdgebouw]5;
16° zijtuin : gedeelte van het goed dat ter hoogte van een zijgevel ligt;
[5 16° projectzone: het ruimtelijk bepaalbare gebied dat, gelet op de aard en de omvang van de stedenbouwkundige handeling onder dit besluit vrijgesteld, functioneel en objectief noodzakelijk is voor het optrekken hiervan]5.
----------
(1)<BVR 2016-07-15/42, art. 1, 008; Inwerkingtreding : 29-09-2016>
(2)<BVR 2019-04-26/48, art. 95, 014; Inwerkingtreding : 01-01-2019>
(3)<BVR 2022-11-25/07, art. 17, 018; Inwerkingtreding : 01-01-2023>
(4)<BVR 2024-06-07/26, art. 1, 021; Inwerkingtreding : 24-08-2024>
(5)<BVR 2026-02-06/03, art. 1, 023; Inwerkingtreding : 01-03-2026>
```

### flemish-permit-free-acts-decree-2010-07-16 p-32e33dc16e3d55ae29dc54c0 (cited by lk-37e9d586-bb62-4535-84c5-998610ba3c5e)

```text
Art. 1.2. De bepalingen van dit besluit zijn van toepassing, onverminderd andere regelgeving, inzonderheid de regelgeving inzake beschermde monumenten, beschermde stads- en dorpsgezichten, [1 cultuurhistorische]1 landschappen en archeologische sites, waarvoor een apart systeem van toelatingen geldt [2 , en de regelgeving inzake archeologie]2.
----------
(1)<BVR 2014-01-17/15, art. 1, 004; Inwerkingtreding : onbepaald >
(2)<BVR 2015-12-04/12, art. 62, 007; Inwerkingtreding : 01-06-2016 (AM 2016-03-25/02, art. 1, 1°)> >
```

### flemish-permit-free-acts-decree-2010-07-16 p-f4fca4e60d9b76ab34f1a436 (cited by lk-37e9d586-bb62-4535-84c5-998610ba3c5e)

```text
Art. 1.3.De bepalingen van dit besluit zijn van toepassing, voor zover deze handelingen niet strijdig zijn met de voorschriften van [1 gewestelijke, provinciale of gemeentelijke]1 [2 omgevingsvergunningen voor stedenbouwkundige handelingen]2, of met de uitdrukkelijke voorwaarden van stedenbouwkundige vergunningen.
----------
(1)<BVR 2016-07-15/42, art. 2, 008; Inwerkingtreding : 29-09-2016>
(2)<BVR 2015-11-27/29, art. 664, 009; Inwerkingtreding : 23-02-2017>
```

### flemish-permit-free-acts-decree-2010-07-16 p-7586c4a72d68980d67d91330 (cited by lk-37e9d586-bb62-4535-84c5-998610ba3c5e)

```text
Art. 1.4.De bepalingen van dit besluit zijn van toepassing, voor zover deze handelingen niet strijdig zijn met de voorschriften van gemeentelijke ruimtelijke uitvoeringsplannen, [1 ...]1 bijzondere plannen van aanleg of [3 minder dan vijftien jaar oude verkavelingsvergunningen of minder dan vijftien jaar oude omgevingsvergunningen voor het verkavelen van gronden]3 die niet opgenomen zijn in de gemeentelijke lijst, opgemaakt in toepassing van artikel 4.4.1, § 3 van de Vlaamse Codex Ruimtelijke Ordening.
----------
(1)<BVR 2016-07-15/42, art. 3, 008; Inwerkingtreding : 29-09-2016>
(2)<BVR 2015-11-27/29, art. 665, 009; Inwerkingtreding : 23-02-2017>
(3)<BVR 2018-09-28/07, art. 8, 012; Inwerkingtreding : 22-11-2018>
```

### flemish-permit-free-acts-decree-2010-07-16 p-a1b569eaf483168d9cd65c91 (cited by lk-37e9d586-bb62-4535-84c5-998610ba3c5e)

```text
Art. 1.5. [1 Overeenkomstig artikel 4.2.3. van de Vlaamse Codex Ruimtelijke Ordening zijn de bepalingen van dit besluit niet van toepassing op handelingen waarvoor een milieueffectenrapport, een passende beoordeling of een mobiliteitsstudie moet worden opgemaakt.]1
----------
(1)<Ingevoegd bij BVR 2016-07-15/42, art. 4, 008; Inwerkingtreding : 29-09-2016>
```

### flemish-permit-free-acts-decree-2010-07-16 p-413f6dff82de3eb96e2d2524 (cited by lk-37e9d586-bb62-4535-84c5-998610ba3c5e)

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

### flemish-permit-free-acts-decree-2010-07-16 p-db62df27f549c3d1595f9a97 (context by lk-37e9d586-bb62-4535-84c5-998610ba3c5e)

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

### flemish-permit-government-decree-2015 p-7ca809d0683194046d32f895 (context by lk-37e9d586-bb62-4535-84c5-998610ba3c5e)

```text
In het opschrift van het besluit van de Vlaamse Regering van 16 juli 2010 tot bepaling van handelingen waarvoor geen stedenbouwkundige vergunning nodig is worden de volgende wijzigingen aangebracht :
1° tussen de woorden "tot bepaling van" en het woord "handelingen" wordt het woord "stedenbouwkundige" ingevoegd;
2° de woorden "stedenbouwkundige vergunning" worden vervangen door het woord "omgevingsvergunning".
```

### flemish-permit-government-decree-2015 p-c0164bf024c85d4d3b0c00c9 (cited by lk-37e9d586-bb62-4535-84c5-998610ba3c5e)

```text
In artikel 1.3 van hetzelfde besluit worden de woorden "stedenbouwkundige vergunningen" vervangen door de woorden "omgevingsvergunningen voor stedenbouwkundige handelingen".
```

### flemish-permit-government-decree-2015 p-f9552c33c2fc2862b760b576 (context by lk-37e9d586-bb62-4535-84c5-998610ba3c5e)

```text
In artikel 1.4 van hetzelfde besluit worden de woorden "of verkavelingsvergunningen" vervangen door de zinsnede ", verkavelingsvergunningen of omgevingsvergunningen voor het verkavelen van gronden".
```

### flemish-permit-free-acts-decree-2010-07-16-codex p-d7a4fccf269555d4f8f83cd0 (context by lk-37e9d586-bb62-4535-84c5-998610ba3c5e)

```text
De bepalingen van dit besluit zijn van toepassing, onverminderd andere regelgeving, inzonderheid de regelgeving inzake beschermde monumenten, beschermde stads- en dorpsgezichten, cultuurhistorische landschappen en archeologische sites, waarvoor een apart systeem van toelatingen geldt, en de regelgeving inzake archeologie.
```

### flemish-permit-free-acts-decree-2010-07-16-codex p-03c47f66de1acf65fdf8a19a (cited by lk-37e9d586-bb62-4535-84c5-998610ba3c5e)

```text
De bepalingen van dit besluit zijn van toepassing, voor zover deze handelingen niet strijdig zijn met de voorschriften van gewestelijke, provinciale of gemeentelijke stedenbouwkundige verordeningen, of met de uitdrukkelijke voorwaarden van omgevingsvergunningen voor stedenbouwkundige handelingen.
```

### flemish-permit-free-acts-decree-2010-07-16-codex p-f0429990d80e1b406a810b27 (context by lk-37e9d586-bb62-4535-84c5-998610ba3c5e)

```text
Een omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor de tijdelijke plaatsing van constructies, met uitzondering van publiciteitsinrichtingen, op voorwaarde dat aan de volgende voorwaarden voldaan is :
1° op hetzelfde goed wordt een maximale duur van vier periodes van dertig aaneengesloten dagen per kalenderjaar niet overschreden. Op de eerste dag van de plaatsing van de constructie begint de periode van dertig dagen te lopen, ongeacht of de constructie de volle dertig dagen geplaatst blijft. De periodes van dertig dagen kunnen aaneengesloten zijn, maar overlappen elkaar niet;
2° de plaatsing gebeurt niet in een ruimtelijk kwetsbaar gebied, met uitzondering van parkgebied;
3° de constructies brengen de verwezenlijking van de algemene bestemming van het gebied niet in het gedrang;
4° de plaatsing gaat niet gepaard met een ontbossing, een wijziging van vegetatie of kleine landschapselementen, een aanmerkelijke reliëfwijziging of een wijziging van waterlichamen.
```

### flemish-permit-free-acts-amendment-decree-2016-07-15 p-e5f92665e9bd4c39ee58ae73 (context by lk-37e9d586-bb62-4535-84c5-998610ba3c5e)

```text
In artikel 1.1 van het besluit van de Vlaamse Regering van 16 juli 2010 tot bepaling van handelingen waarvoor geen stedenbouwkundige vergunning nodig is, worden volgende wijzigingen aangebracht:
1° een punt 2° /1 wordt ingevoegd, dat luidt als volgt:
"2° /1. afgebakend zeehavengebied: gebied binnen de grenzen van de zeehavens van Oostende, Zeebrugge, Gent en Antwerpen, zoals afgebakend in een ruimtelijk uitvoeringsplan of bij gebrek daaraan, afgebakend conform artikel 3 van het decreet van 2 maart 1999 houdende het beleid en het beheer van de zeehavens;";
2° een punt 3° /1 wordt ingevoegd, dat luidt als volgt:
"3° /1. erosiegevoelig gebied: gebied met zeer hoge of hoge erosiegevoeligheid, zoals bepaald met toepassing van artikel 59 van het besluit van de Vlaamse Regering van 24 oktober 2014 tot vaststelling van de voorschriften voor de rechtstreekse betalingen aan landbouwers in het kader van de steunregelingen van het gemeenschappelijk landbouwbeleid;";
3° in punt 7° wordt tussen de zinsnede "openbaar nut," en de woorden "met telkens" de zinsnede "de onbevaarbare waterlopen," ingevoegd;
4° een punt 8° /1 wordt ingevoegd, dat luidt als volgt:
"8° /1. overstromingsgevoelig gebied: gebied opgenomen in bijlage I van het besluit van de Vlaamse Regering van 20 juli 2006 tot vaststelling van nadere regels voor de toepassing van de watertoets, tot aanwijzing van de adviesinstantie en tot vaststelling van nadere regels voor de adviesprocedure bij de watertoets, vermeld in artikel 8 van het decreet van 18 juli 2003 betreffende het integraal waterbeleid;".
```

### flemish-permit-free-acts-amendment-decree-2016-07-15 p-b41d391572d3f468a95d5425 (cited by lk-37e9d586-bb62-4535-84c5-998610ba3c5e)

```text
In artikel 1.3 van hetzelfde besluit wordt tussen de woorden "de voorschriften van" en de woorden "stedenbouwkundige verordeningen" de woorden "gewestelijke, provinciale of gemeentelijke" ingevoegd.
```

### flemish-permit-free-acts-amendment-decree-2016-07-15 p-fff6dbcbbd1b6f0504f76b6b (context by lk-37e9d586-bb62-4535-84c5-998610ba3c5e)

```text
In artikel 1.4 van hetzelfde besluit wordt de zinsnede ", algemene plannen van aanleg" opgeheven en wordt het woord "verkavelingsvergunningen" vervangen door het woord "verkavelingen".
```

### flemish-permit-free-acts-amendment-decree-2016-07-15 p-f5e1dfb8ffe3504d59ace167 (context by lk-37e9d586-bb62-4535-84c5-998610ba3c5e)

```text
VERSLAG AAN DE LEDEN VAN DE VLAAMSE REGERING
Op 16 juli 2010 heeft de Vlaamse Regering het besluit tot bepaling van handelingen waarvoor geen stedenbouwkundige vergunning nodig is (het "Vrijstellingenbesluit), goedgekeurd.
Op dezelfde datum werd ook het Meldingenbesluit goedgekeurd (het besluit van de Vlaamse Regering van 16 juli 2010 betreffende de meldingsplichtige handelingen ter uitvoering van de Vlaamse Codex Ruimtelijke Ordening).
Drie jaar na de inwerkingtreding van het Vrijstellingenbesluit bleek dat er een paar, beperkte, bijsturingen aan dit besluit nodig waren, wat leidde tot het besluit van de Vlaamse Regering van 17 januari 2014 tot wijziging van diverse artikelen van en tot invoeging van artikel 5.2, 8.4 en 8.5 in het besluit van de Vlaamse Regering van 16 juli 2010 tot bepaling van handelingen waarvoor geen stedenbouwkundige vergunning nodig is.
Thans dringen een aantal bijsturingen zich weer op.
Deze wijzigingen hebben ook gevolgen voor het Meldingenbesluit en (in beperkte mate) de gewestelijke verordening hemelwater.
De verslagen die bekendgemaakt werden bij de besluiten van 16 juli 2010 en 17 januari 2014 zijn nog steeds actueel, buiten eventueel verder aangegeven punten.
HOOFDSTUK 1. - Wijzigingen van het besluit van de Vlaamse Regering van 16 juli 2010 tot bepaling van handelingen waarvoor geen stedenbouwkundige vergunning nodig is
o Definiëring van de begrippen "afgebakend zeehavengebied" en "overstromingsgevoelig gebied" (art. 1.1, 2° /1 en 8° /1, Vrijstellingenbesluit)
Sommige vrijstellingen gelden enkel in afgebakend zeehavengebied, of onder afwijkende voorwaarden.
Om duidelijk te maken wat moet worden verstaan onder dergelijk gebied, wordt een definitie opgenomen in het Vrijstellingenbesluit.
Dit geldt ook voor handelingen, uitgevoerd in overstromingsgevoelig gebied.
Dit zijn de gebieden die opgenomen zijn in bijlage I van het Watertoetsbesluit. Voor de meest recente gebieden dient hiervoor gekeken te worden naar de recentste bij ministerieel besluit vastgestelde kaarten.
o Uitbreiding van het begrip "openbaar domein" tot onbevaarbare waterlopen en hun aanhorigheden (art. 1.1, 7°, Vrijstellingenbesluit)
De definitie "openbaar domein" wordt uitgebreid naar de onbevaarbare waterlopen. Zodoende is bijvoorbeeld niet enkel oeverversteviging van bevaarbare waterlopen vrijgesteld van vergunning, maar ook de oeverversteviging van kleinere waterlopen.
o Verduidelijking van het begrip "stedenbouwkundige verordeningen" (art. 1.3 Vrijstellingenbesluit)
Hier wordt verduidelijkt dan niet enkel gemeentelijke verordeningen nageleefd moeten worden, maar ook gewestelijke en provinciale. Meer bepaald kan hier gedacht worden aan de gewestelijke verordening inzake hemelwaterputten en infiltratievoorzieningen.
Dit impliceert bijvoorbeeld dat als men van vergunning vrijgestelde verhardingen aanlegt, men toch een infiltratievoorziening zal moeten plaatsen als de gewestelijke verordening dit oplegt. Wil men dit niet doen, maar gebruik maken van de afwijkingsregelingen die de gewestelijke verordening voorziet, dan moet men een stedenbouwkundige vergunning (of in de toekomst een omgevingsvergunning voor stedenbouwkundige handelingen) aanvragen.
o Opheffen van algemene plannen van aanleg in art. 1.4 Vrijstellingenbesluit
Aangezien de drie enige algemene plannen van aanleg die in Vlaanderen bestaan (Roeselare, Lochristi en Hoeilaart) een detailleringsgraad hebben die vergelijkbaar is met deze van het gewestplan, is het aangewezen deze APA's op gelijke voet met het gewestplan te behandelen.
```

### flemish-permit-free-acts-amendment-decree-2016-07-15 p-b64ca42d38b6b67f6895f3df (cited by lk-37e9d586-bb62-4535-84c5-998610ba3c5e)

```text
Tegelijkertijd wordt een technische rechtzetting doorgevoerd door niet langer te spreken van verkavelingsvergunningen, maar wel van verkavelingen. Op die wijze is het besluit reeds aangepast aan de nieuwe terminologie die in het decreet van 25 april 2014 betreffende de omgevingsvergunning gebruikt wordt.
o Verwijzing naar de decretale uitzonderingsgronden (art. 1.5 Vrijstellingenbesluit)
Artikel 4.2.3 VCRO werd met het decreet van 18 december 2015 aangepast, waarbij werd bepaald dat de vrijstellingen niet gelden voor handelingen waarvoor een milieueffectenrapport, een passende beoordeling of een mobiliteitsstudie moet worden opgemaakt.
Deze verwijzing is nuttig omdat de decretale bepalingen anders vergeten dreigen te worden als een burger enkel het besluit leest.
o Generieke uitsluiting van de vrijstellingsregeling in gebieden met waterproblematiek (art. 1.6 Vrijstellingenbesluit)
Er wordt generiek bepaald dat de vrijstellingen niet gelden in:
1° een vijf meter brede strook, te rekenen vanaf de bovenste rand van het talud van ingedeelde onbevaarbare en bevaarbare waterlopen;
2° de erfdienstbaarheidszone langs grachten van algemeen belang, opgelegd in toepassing van artikel 32quaterdecies, § 2, van de wet van 26 maart 1971 op de bescherming van de oppervlaktewateren tegen verontreiniging;
3° een afgebakende oeverzone als vermeld in artikel 3, § 2, 43°, van het decreet van 18 juli 2003 betreffende het integraal waterbeleid.
Deze uitsluiting geldt natuurlijk niet als het handelingen betreft die uitgevoerd worden door of in opdracht van de beheerder van de waterloop. Dan kan de vrijstellingsregeling wel van toepassing zijn. Dat wordt in het tweede lid verduidelijkt.
o Verduidelijking van de geldende vrijstelling voor open afsluitingen bij woningen of gebouwen (art. 2.1, 6°, en art. 3.1, 6°, Vrijstellingenbesluit)
We nemen alle twijfel weg over de vraag of toegangspoorten, pijlers en dergelijke onder de bestaande vrijstelling vallen.
Dit geldt zowel voor woningen als voor gebouwen, andere dan woningen.
Ook laten we de plaatsing van open afsluitingen toe, buiten de straal van 30 meter van de woning of het gebouw.
o Verduidelijking van de geldende vrijstelling voor niet-overdekte constructies bij woningen (art. 2.1, 8°, Vrijstellingenbesluit)
Artikel 2.1, 8° van het Vrijstellingenbesluit wordt aangepast zodat het duidelijk wordt dat:
i) de vrijstelling enkel slaat op niet overdekte constructies die geplaatst worden in de zij- of achtertuin en
ii) voor de berekening van de 80m² alleen de niet-overdekte constructies (bestaande en nieuwe constructies samen) in de zijtuin en achtertuin meegerekend moeten worden.
o Verstrenging inzake waterbeheersing (art. 2.1, en art. 3.1, Vrijstellingenbesluit)
De gewestelijke verordening hemelwater legt momenteel enkel infiltratievoorzieningen op bij vergunningsplichtige of meldingsplichtige handelingen. Daardoor kunnen belangrijke van vergunning of melding vrijgestelde oppervlakten verhard worden en rechtstreeks op de riolering aangesloten worden. Meerdere gemeenten signaleren dat hierdoor hun afkoppelingsbeleid doorkruist wordt. Door de aanpassing van de gewestelijke verordening hemelwater (verderop in het besluit) geldt de vrijstelling voor verhardingen enkel als de gewestelijke verordening wordt nageleefd (zie ook de verduidelijking van het begrip verordeningen in artikel 1.3, waardoor niet enkel gemeentelijke verordeningen nageleefd moeten worden, maar ook gewestelijke en provinciale). Aangezien de gewestelijke verordening van toepassing is vanaf 40 vierkante meter, betekent dit dat verhardingen groter dan 40 vierkante meter niet zonder voorafgaande infiltratievoorziening op de riolering kunnen worden aangesloten.
```

### flemish-permit-free-acts-amendment-decree-2016-07-15 p-cc44b9d31c668224be67d042 (context by lk-37e9d586-bb62-4535-84c5-998610ba3c5e)

```text
o Vrijstelling voor constructies zoals ventilatiebuizen, airconditioningsinstallaties, schoorsteenpijpen, schoorstenen, dakgoten en hemelwaterafvoerbuizen aan of op een woning of gebouw (art. 2.1, 14° en art. 3.1, 10° )
Omwille van het eenvoudige en gangbare karakter werden een aantal handelingen en/of constructies aan zijgevels, achtergevels en daken van gebouwen (zowel woningen als andere gebouwen) reeds vrijgesteld van een vergunning. Het was de bedoeling van de Vlaamse Regering in 2010 om de vrijstelling vrij algemeen te formuleren zodat ook constructies zoals ventilatiebuizen, airco's, schoorsteenpijpen, schoorstenen, dakgoten en hemelwaterafvoerbuizen eronder zouden vallen.
Er rijst echter soms in de buitenwereld twijfel over de vraag hoe ver de bestaande vrijstelling gaat. Vandaar dat nu uitdrukkelijk aangegeven wordt dat voor het plaatsen van constructies zoals ventilatiebuizen, airco's, schoorsteenpijpen, schoorstenen, dakgoten en hemelwaterafvoerbuizen geen stedenbouwkundige vergunning nodig is, op voorwaarde dat deze niet meer dan drie meter boven de nok van het gebouw uitsteken.
Dit geldt zowel voor woningen als voor gebouwen, andere dan woningen.
o Vrijstelling voor afsluitingen en poorten in zeehavengebied (art. 3.1, 7° /1)
Een hoogte van 2 meter is in zeehavengebied, waar het over grote, weinig bewaakte terreinen kan gaan, vrij laag te noemen. Om voldoende veiligheid te verzekeren is een grotere afsluitingshoogte in deze gebieden aangewezen. Bovendien stoort dergelijke grotere hoogte er niet uit ruimtelijk oogpunt.
o Vrijstelling voor kleine tuinconstructies bij een gebouw (art. 3.2, 11° )
Kleine tuinconstructies bij woningen zijn vandaag de dag reeds vrijgesteld.
Echter, ook bij gebouwen, andere dan woningen, kunnen kleine tuinconstructies voorkomen. Zo zal een industrieel gebouw ook over een brievenbus beschikken.
De plaatsing van deze constructies wordt dan ook vrijgesteld.
o Vrijstelling voor selectieve verzameling en ophaling van afval (art. 2.1, 16°, 3.1, 12° en art. 10, 12° )
Voor de plaatsing van glasbollen, kledingcontainers en andere boven- of ondergrondse houders voor de selectieve verzameling en ophaling van afval bij gebouwen is niet langer een vergunning vereist.
Voor de plaatsing ervan op privé-gebied, bij woningen, geldt dat de gezamenlijke oppervlakte kleiner is dan tien vierkante meter.
Voor de plaatsing ervan op privé-gebied, bij gebouwen andere dan woningen, geldt dat de gezamenlijke oppervlakte kleiner is dan twintig vierkante meter.
Hierdoor wordt het mogelijk dat glasbollen of kledingcontainers geplaatst worden op bv. de parking van een grootwarenhuis.
Voor wat betreft selectieve verzameling en ophaling van afval op openbaar domein geldt dat de oppervlakte beperkt is tot maximaal 20 vierkante meter.
o Vrijstelling voor plaatsing van elektrische laadpalen (art. 2.1, 15° en art. 3.1, 14° )
De Vlaamse overheid ondersteunt en moedigt het gebruik van elektrische wagens aan. De batterij van dergelijke wagens moet echter op geregelde tijdstippen opgeladen worden.
De plaatsing van oplaadpalen bij woningen en andere gebouwen dan woningen wordt dan ook vrijgesteld.
De plaatsing van dergelijke oplaadpalen op openbaar domein is reeds vrijgesteld aangezien deze als gewone aanhorigheden van het openbaar wegdomein kunnen beschouwd worden.
```

### vcro-codex p-60d43bc6973bd5f55f1a3a30 (context by lk-37e9d586-bb62-4535-84c5-998610ba3c5e)

```text
§ 3. Regulariserende meldingen kunnen worden verricht onverminderd de strafbaarstelling van inbreuken op de meldingsplicht.
```

### vcro-codex p-0b1ebeed58d3a71c17d879b1 (cited by lk-37e9d586-bb62-4535-84c5-998610ba3c5e)

```text
De Vlaamse Regering bepaalt de lijst van de handelingen waarvoor in afwijking van artikel 4.2.1 geen omgevingsvergunning voor stedenbouwkundige handelingen vereist is. Ze houdt hierbij rekening met:
1° het occasioneel karakter van de handelingen, of;
2° de ruimtelijke impact van de handelingen omwille van hun omvang, aard of ligging.
Handelingen waarvoor een milieueffectenrapport, een passende beoordeling of een mobiliteitsstudie moet worden opgemaakt, worden uitgesloten van de lijst van handelingen waarvoor in afwijking van artikel 4.2.1 geen omgevingsvergunning voor stedenbouwkundige handelingen vereist is.
```

### vcro-codex p-598982f71e4140d4a06dc4f5 (context by lk-37e9d586-bb62-4535-84c5-998610ba3c5e)

```text
Een gemeentelijke stedenbouwkundige verordening kan voor het gehele grondgebied van de gemeente of voor een deel ervan, alleen een vergunningsplicht invoeren voor vrijgestelde of niet-vergunningsplichtige stedenbouwkundige handelingen die voorkomen op een door de Vlaamse Regering vast te stellen limitatieve lijst van mogelijke vergunningsplichtige handelingen op gemeentelijk niveau.
Een verordening kan de vergunningsplicht niet vervangen door een meldingsplicht of vrijstelling. Een verordening kan een meldingsplicht niet vervangen door een vergunningsplicht of vrijstelling.
```

### flemish-permit-free-acts-decree-2010-07-16 p-ed5e1ae7866cf652e1b9ccb1 (context by lk-4f6ad5e4-9c75-4e6f-99dc-657469c37cee)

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

### flemish-permit-free-acts-decree-2010-07-16 p-d99b55289ffa103f47c16146 (cited by lk-4f6ad5e4-9c75-4e6f-99dc-657469c37cee)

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

### flemish-permit-free-acts-decree-2010-07-16 p-415c8a8feaa7de46905f3b29 (context by lk-4f6ad5e4-9c75-4e6f-99dc-657469c37cee)

```text
Art. 7.3.[1 Een [2 omgevingsvergunning voor stedenbouwkundige handelingen]2 is niet nodig voor een tijdelijke wijziging van de hoofdfunctie van een bestaand, hoofdzakelijk vergund of vergund geacht gebouw, als de tijdelijke functiewijziging een maximale duur van vier periodes van dertig aaneengesloten dagen per kalenderjaar niet overschrijdt. Op de eerste dag van de functiewijziging begint de periode van dertig dagen te lopen, ongeacht of de functiewijziging de volle dertig dagen gebeurt. De periodes van dertig dagen kunnen aaneengesloten zijn, maar overlappen elkaar niet.
Een stedenbouwkundige vergunning is niet nodig voor een tijdelijke wijziging van de hoofdfunctie van een bestaand, hoofdzakelijk vergund of vergund geacht gebouw, waar op regelmatige basis aan jeugdwerk wordt gedaan, naar tijdelijke overnachtingsplaats voor jeugd, als aan al volgende voorwaarden is voldaan:
1° het jeugdwerk wordt georganiseerd door een lokaal jeugdwerkinitiatief als bedoeld in artikel 9, § 3, tweede lid, van het decreet van 20 januari 2012 houdende een vernieuwd jeugd- en kinderrechtenbeleid;
2° het lokaal jeugdwerkinitiatief is aangesloten bij een landelijk georganiseerde jeugdvereniging, erkend met toepassing van artikel 9, § 2, van het voormelde decreet;
3° het jeugdwerk wordt voornamelijk georganiseerd voor jongeren tot en met zestien jaar.]1
----------
(1)<BVR 2016-07-15/42, art. 22, 008; Inwerkingtreding : 29-09-2016>
(2)<BVR 2015-11-27/29, art. 675, 009; Inwerkingtreding : 23-02-2017>
```

### flemish-permit-free-acts-decree-2010-07-16 p-8875e1801c927d596c64b197 (context by lk-4f6ad5e4-9c75-4e6f-99dc-657469c37cee)

```text
Tekst
HOOFDSTUK 1. - Algemene bepalingen
```

### flemish-permit-free-acts-decree-2010-07-16 p-cc97b77cfc8a04a3df02d513 (cited by lk-4f6ad5e4-9c75-4e6f-99dc-657469c37cee)

```text
Artikel 1.1.In dit besluit wordt verstaan onder :
1° achtergevel : gevel die geen voorgevel of zijgevel is;
2° achtertuin : tuingedeelte van het goed dat geen voortuin of zijtuin is;
[1 2° /1. afgebakend zeehavengebied: gebied binnen de grenzen van de zeehavens van Oostende, Zeebrugge, Gent en Antwerpen, zoals afgebakend in een ruimtelijk uitvoeringsplan of bij gebrek daaraan, afgebakend conform artikel 3 van het decreet van 2 maart 1999 houdende het beleid en het beheer van de zeehavens;]1
3° agrarisch gebied in de ruime zin : elk gebied, hoofdzakelijk bestemd voor de landbouw, ook als het onderworpen is aan bijzondere voorwaarden;
[4 3° /0 baangracht: een gracht die parallel loopt met een weg en als prioriteit heeft het hemelwater van de weg [5 ...]5 op te vangen, te infiltreren en af te voeren en die geen ingedeelde waterloop is;]4
3° /1. [5 erosiegevoelig gebied: gebied met zeer hoge of hoge erosiegevoeligheid, zoals bepaald met toepassing van artikel 57 van het besluit van de Vlaamse Regering van 21 april 2023 tot vaststelling van de voorschriften voor de rechtstreekse betalingen aan landbouwers in het kader van het gemeenschappelijk landbouwbeleid]5;
[3 3° /2. gebied met middelgrote kans op overstromingen: het als dusdanig vastgestelde gebied, in bijlage IV en V bij het besluit van de Vlaamse Regering van 20 juli 2006 tot vaststelling van nadere regels voor de toepassing van de watertoets, tot aanwijzing van de adviesinstanties en tot vaststelling van nadere regels voor de adviesprocedure bij de watertoets, vermeld in artikel 1.3.1.1 van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018;]3
4° het goed : het kadastrale perceel of de kadastrale percelen waarop de handelingen betrekking hebben, of, voor de percelen zonder kadastraal nummer, de grond of de gronden waarop de handelingen betrekking hebben;[4 Hierbij worden de aangrenzende kadastrale percelen, die dezelfde eigenaar hebben, beschouwd als deel uitmakend van het goed]4;
5° industriegebied in de ruime zin : elk gebied, bestemd voor industrie en [5 bedrijvigheid]5, ook als het onderworpen is aan bijzondere voorwaarden;
6° niet-overdekte constructies : constructies zonder bouwvolume waarvan de hoogte beperkt is tot 1,5 meter boven het maaiveld;
7° [4 ...]4;
8° open afsluiting : afsluiting in draad of draadgaas;
[5 8° /1 peilgestuurde drainage: drainagesysteem waarbij de individuele waterdoorlatende drains uitmonden in een gesloten verzamelbuis of moerdrain, en tussen de moerdrain en het oppervlaktewater een regelput aanwezig is om het ontwateringsniveau van de drainage te beheren;]5
[3 ...]3
9° Ramsargebied : een gebied dat aangewezen is krachtens de overeenkomst inzake watergebieden die van internationale betekenis zijn, opgemaakt in Ramsar op 2 februari 1971;
10° schuilhok : een eenvoudige constructie, waarin een of meer weidedieren tijdelijk kunnen verblijven. Schuilhokken zijn geenszins uitgerust zoals stallen, die bestemd zijn om dieren permanent te huisvesten;
11° [5 voorgevel: elke gevel of alle gevels gericht op de voorliggende weg of wegen, met uitzondering van garagewegen of voetwegen, en met inbegrip van insprongen van deze gevels]5;
12° voorgevellijn : de lijn die gevormd wordt door de voorgevel of voorgevels door te trekken tot op de zijgrenzen van het goed;
13° voortuin : gedeelte van het goed dat voor de voorgevellijn [5 of voorgevellijnen]5 van het hoofdgebouw ligt;
```

### vcro-codex p-261f462533f1b4e97905c671 (context by lk-4f6ad5e4-9c75-4e6f-99dc-657469c37cee, lk-c2687d0a-492a-4e32-97b2-782ba483e9da)

```text
Voor de toepassing van deze codex wordt verstaan onder :
1° afschrift : een fotokopie of een digitale kopie;
2° ...
3° beveiligde zending : één van de hiernavolgende betekeningswijzen :
a) een aangetekend schrijven,
b) een afgifte tegen ontvangstbewijs,
c) elke andere door de Vlaamse Regering toegelaten betekeningswijze waarbij de datum van kennisgeving met zekerheid kan worden vastgesteld;
4° departement: het Departement Omgeving;
4°/0 dienst bevoegd voor veiligheidsrapportage: de administratie, vermeld in artikel 4/1.1.1, eerste lid, 2°, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid
4° /1 effectbeoordeling : de effectonderzoeken en effectrapportages die noodzakelijk zijn om een ruimtelijk uitvoeringsplan te onderbouwen, of als ondersteuning voor de te nemen beslissingen;
4° /2 erkennings-, rangschikkings- en beschermingsbesluiten inzake onroerend erfgoed : de erkennings-, rangschikkings- en beschermingsbesluiten, genomen met toepassing van de wet van 7 augustus 1931 op het behoud van monumenten en landschappen, het decreet van 3 maart 1976 tot bescherming van monumenten en stads- en dorpsgezichten, het decreet van 30 juni 1993 houdende bescherming van het archeologisch patrimonium, het decreet van 16 april 1996 betreffende de landschapszorg en het Onroerenderfgoeddecreet van 12 juli 2013;
5° functie : het feitelijk gebruik van een onroerend goed of een gedeelte daarvan;
6° grondruilplan : het grondruilplan, vermeld in artikel 2.1.65 van het decreet van 28 maart 2014 betreffende de landinrichting;
7° handelingen : werkzaamheden, wijzigingen of activiteiten met ruimtelijke implicaties;
8° herverkaveling uit kracht van wet met planologische ruil : de herverkaveling uit kracht van wet met planologische ruil, vermeld in artikel 2.1.61 van het decreet van 28 maart 2014 betreffende de landinrichting;
8°/1 kwaliteitsbeoordeling:
a) in geval van een milieueffectrapportage: de beoordeling van het milieueffectrapport door het Vlaams expertisecentrum m.e.r., waarin wordt beoordeeld of het milieueffectrapport voldoet aan de essentiële kenmerken, vermeld in artikel 4.2.1, tweede lid, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, door over de inhoudsafbakening van het milieueffect-rapport te adviseren en het milieueffectrapport daaraan te toet-sen;
b) in geval van een veiligheidsrapportage: de beoordeling van de vei-ligheidsrapportage door de dienst, bevoegd voor veiligheidsrappor-tage, waarin wordt beoordeeld of de veiligheidsrapportage voldoet aan de essentiële kenmerken, vermeld in artikel 4/1.1.3, tweede lid, van het voormelde decreet, door:
1) vast te stellen dat geen ruimtelijk veiligheidsrapport vereist is;
2) de inhoudsafbakening van het ruimtelijk veiligheidsrapport te bepalen en het ruimtelijk veiligheidsrapport daaraan te toetsen;
```

### vcro-codex p-cbd7e860d2a5a3d63def2606 (cited by lk-4f6ad5e4-9c75-4e6f-99dc-657469c37cee, lk-c2687d0a-492a-4e32-97b2-782ba483e9da)

```text
8° /2 landcommissie: een landcommissie als vermeld in artikel 2.2.1 van het decreet van 28 maart 2014 betreffende de landinrichting;
9° plan van aanleg : een gewestplan, een algemeen plan van aanleg of een bijzonder plan van aanleg;
9° /1 projectbesluit : een besluit als vermeld in artikel 2, 10°, van het decreet van 25 april 2014 betreffende complexe projecten;
9° /2 rooilijn: de scheiding tussen de openbare weg en de aangelande eigendommen, vermeld in het decreet van 8 mei 2009 houdende vaststelling en realisatie van de gewestelijke rooilijnen en het decreet van 3 mei 2019 houdende de gemeentewegen;
9° /3 rooilijnplan: een plan houdende de vaststelling van de rooilijn als vermeld in het decreet van 8 mei 2009 houdende vaststelling en realisatie van de gewestelijke rooilijnen en het decreet van 3 mei 2019 houdende de gemeentewegen;
10° ruimtelijk kwetsbare gebieden :
a) de volgende gebieden, aangewezen op plannen van aanleg :
1) agrarische gebieden met ecologisch belang,
2) agrarische gebieden met ecologische waarde,
3) bosgebieden,
4) brongebieden,
5) groengebieden,
6) natuurgebieden,
7) natuurgebieden met wetenschappelijke waarde,
8) natuurontwikkelingsgebieden,
9) natuurreservaten,
10) overstromingsgebieden,
11) parkgebieden,
12) valleigebieden,
b) de volgende gebieden, aangewezen op ruimtelijke uitvoeringsplannen:
```

### vcro-codex p-18adde10734ce595d8e147f5 (context by lk-4f6ad5e4-9c75-4e6f-99dc-657469c37cee, lk-c2687d0a-492a-4e32-97b2-782ba483e9da)

```text
1) gebieden sorterend onder de categorie van gebiedsaanduiding bos;
2) gebieden sorterend onder de subcategorie van gebiedsaanduiding parkgebied;
3) gebieden sorterend onder de categorie van gebiedsaanduiding reservaat en natuur;
4) agrarische gebieden met ecologisch belang
c) het Vlaams Ecologisch Netwerk, bestaande uit de gebiedscategorieën Grote Eenheden Natuur en Grote Eenheden Natuur in Ontwikkeling, vermeld in het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu,
d) de beschermde duingebieden en de voor het duingebied belangrijke landbouwgebieden, aangeduid krachtens artikel 52, § 1, van de wet van 12 juli 1973 op het natuurbehoud;
11° stedenbouwkundige ambtenaar : de gewestelijke, de provinciale of de gemeentelijke stedenbouwkundige ambtenaar die bevoegd is voor het geografische gebied waarop zijn taken vermeld in deze codex betrekking hebben;
12° ...;
13° stedenbouwkundig voorschrift: een reglementaire bepaling, opgenomen in:
a) een ruimtelijk uitvoeringsplan;
b) een plan van aanleg;
c) een stedenbouwkundige verordening, of een bouwverordening vastgelegd op grond van het decreet betreffende de ruimtelijke ordening, gecoördineerd op 22 oktober 1996;
d) het herkenbare onderdeel van een projectbesluit dat geldt als ruimtelijk uitvoeringsplan;
14° strategische adviesraad : de strategische adviesraad, opgericht bij het decreet van 10 maart 2006 houdende de oprichting van de strategische adviesraad Ruimtelijke Ordening - Onroerend Erfgoed;
15° (sub)categorie van gebiedsaanduiding : een generieke gebiedsbestemming, vermeld in artikel 2.2.6, § 2;
16° Vlaamse Belastingdienst : de gewestelijke administratie, bevoegd voor de inning en invordering van de Vlaamse belastingen;
16°/1 Vlaams expertisecentrum m.e.r.: het Vlaams expertisecentrum m.e.r., vermeld in artikel 4.1.1, 19°, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;
17° Vlaamse Grondenbank : afdeling van de Vlaamse Landmaatschappij, opgericht volgens het decreet van 16 juni 2006 betreffende de oprichting van de Vlaamse Grondenbank en houdende wijziging van diverse bepalingen.
18° voorkeursbesluit : een besluit als vermeld in artikel 2, 19°, van het decreet van 25 april 2014 betreffende complexe projecten;
19° woonreservegebied: een gebied dat ressorteert onder:
```

### flemish-vlarem-ii-1995 p-4a670db8708e3fb17d08efb8 (context by lk-8d1905c8-ea5a-4e4a-84d3-33793b6eac6d)

```text
ART. 4.4.7.2.1. (vanaf 2019-10-01)
Stuivende stoffen worden in bijlage 4.4.7.1 in stuifcategorieën ingedeeld op basis van de stuifgevoeligheid van de stof en de mogelijkheid om de verstuiving al dan niet door bevochtiging tegen te gaan. De verschillende stuifcategorieën zijn :
1° SC1 : stuifgevoelig, niet bevochtigbaar;
2° SC2 : stuifgevoelig, wel bevochtigbaar;
3° SC3 : nauwelijks stuifgevoelig;
De minister kan bijlage 4.4.7.1 aanvullen of wijzigen.
Vanaf 1 januari 2014 bepaalt de exploitant zelf de stuifcategorie op basis van de indeling van vergelijkbare stoffen in bijlage 4.4.7.1 wat betreft de stuifgevoeligheid of op basis van een specifiek daarvoor ontwikkelde test als :
1° een stof ingedeeld is in de tabel van bijlage 4.4.7.1, maar de fysicochemische eigenschappen gedurende haar verblijftijd op het bedrijfsterrein voortdurend van die aard zijn dat ze in een andere stuifcategorie thuishoort. De exploitant houdt de stuifcategorie en de motivatie ervan ter beschikking van de toezichthoudende overheid;
2° de stof niet in de tabel van bijlage 4.4.7.1 is ingedeeld.De exploitant legt de stuifcategorie en de motivatie ervan vast en houdt de informatie ter beschikking van de toezichthouder. Bij ontvangst van goederen moet de stuifcategorie en de motivatie ervan vastgelegd zijn voor die goederen op het terrein worden ontvangen. Als bij de ontvangst van de goederen blijkt dat ze tot een andere stuifcategorie behoren dan wat was verwacht, neemt de exploitant onmiddellijk de nodige maatregelen om de stofemissie tot een minimum te beperken.
```

### flemish-vlarem-ii-1995 p-2a81824dcea2fa57d8d5fe02 (cited by lk-8d1905c8-ea5a-4e4a-84d3-33793b6eac6d)

```text
ART. 4.4.7.2.4. (vanaf 2019-10-01)
Informatie over onderhoudsbeurten voor de technische installaties, vermeld in artikel 4.4.7.1.1, § 2, wordt bijgehouden en wordt ter inzage gehouden van de toezichthouder.
```

### flemish-vlarem-ii-1995 p-881f420ca36d5cf9967370da (context by lk-8d1905c8-ea5a-4e4a-84d3-33793b6eac6d)

```text
ART 4.6.0.5. (vanaf 2019-10-01)
```

### flemish-vlarem-ii-1995 p-e88c1571299869c1bd31f039 (context by lk-8d1905c8-ea5a-4e4a-84d3-33793b6eac6d)

```text
ART. 4.4.7.2.3. (vanaf 2017-02-23)
```

### flemish-vlarem-ii-1995 p-43a2c3799b69fe5f7930a825 (cited by lk-8d1905c8-ea5a-4e4a-84d3-33793b6eac6d)

```text
Artikel 4.4.7.2.4 tot en met 4.4.7.2.9 zijn, tenzij anders bepaald in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, van toepassing op inrichtingen die een van de volgende kenmerken vertonen :
1° een opslagcapaciteit voor stuivende stoffen van meer dan 5 000 m2 grondoppervlakte;
2° een over de drie voorgaande kalenderjaren gemiddelde overslaghoeveelheid van stuivende stoffen van meer dan 70.000 ton per jaar;
3° een in het komende kalenderjaar verwachte overslaghoeveelheid van stuivende stoffen van meer dan 70 000 ton per jaar.
```

### flemish-vlarem-ii-1995 p-9394f3dcd2d465bc22b58fdc (context by lk-8d1905c8-ea5a-4e4a-84d3-33793b6eac6d)

```text
ART. 4.5.4.1. (vanaf 2017-02-23)
```

### flemish-vlarem-ii-1995 p-87fd1d1174fb9dab07442b57 (context by lk-8d1905c8-ea5a-4e4a-84d3-33793b6eac6d)

```text
§ 1. De exploitant neemt maatregelen om de stofemissies die afkomstig zijn van de opslag van stuivende stoffen en van installaties waarbij stuivende stoffen worden getransporteerd of behandeld, zo laag mogelijk te houden.
De maatregelen houden rekening met het type en de eigenschappen van de stuivende stoffen of zijn componenten, de (ont)ladingsinstallatie en -methode, de massastroom, de meteorologische omstandigheden, storingen aan installaties en de locatie van de (ont)laadplaats. Ook veiligheidsaspecten worden in rekening gebracht.
```

### flemish-vlarem-ii-1995 p-63fd265cf3468851b75d0c71 (cited by lk-8d1905c8-ea5a-4e4a-84d3-33793b6eac6d)

```text
§ 2. De technische installaties die stofemissies kunnen veroorzaken, en de installaties voor de reductie van de stofemissies worden tijdig onderhouden en gecontroleerd om stofemissies te minimaliseren. Stoffilters worden tijdig vervangen om de goede werking te verzekeren.
```

### flemish-vlarem-ii-1995 p-ec79adfa2d6eab029f540493 (context by lk-8d1905c8-ea5a-4e4a-84d3-33793b6eac6d)

```text
§ 3. Vanaf 1 januari 2014 moet de exploitant procedures en instructies voor de beheersing van de niet-geleide stofemissies ter beschikking hebben voor het eigen personeel en voor het personeel van derden die op de inrichting activiteiten uitvoeren met een potentiële impact op de stofemissies.
```

### flemish-vlarem-ii-1995 p-c5f4b7eabea63239b772b123 (context by lk-910f502f-5d67-4930-a03c-85dcdc6a481b)

```text
§ 2. Het werkplan dient de goedkeuring van de toezichthoudende overheid te dragen. Het goedgekeurde werkplan wordt opgevolgd door de toezichthouder.
```

### flemish-vlarem-ii-1995 p-2b6f00368beb26670be05275 (cited by lk-910f502f-5d67-4930-a03c-85dcdc6a481b)

```text
ART. 6.5.2.1. (vanaf 2013-09-20)
Onverminderd de bepalingen van het besluit van de Vlaamse Regering van 27 maart 1985 houdende reglementering van de handelingen binnen de waterwingebieden en de beschermingszones is de opslag van brandstoffen in bovengronds geplaatste houders toegelaten in :
1° houders uit metaal;
2° houders uit gewapend thermohardende kunststoffen;
3° houders uit roestvrij staal;
4° prefabconstructies bestaande uit een prefab betonnen cilindrische houder waarin een metalen houder is geplaatst;
5° houders uit kunststoffen andere dan gewapende thermohardende kunststoffen, op voorwaarde dat zij na de plaatsing en voor het in gebruik nemen ervan een drukproef hebben doorstaan gedurende ten minste één uur bij een overdruk of een onderdruk van 30 kPa.
6° opslagsystemen die naar voorkoming van bodem- en/of grondwaterverontreiniging toe dezelfde waarborgen bieden als voormelde houders; deze opslagsystemen moeten worden aanvaard door een milieudeskundige erkend in de discipline houders voor gassen of gevaarlijke stoffen; een attest van deze aanvaarding wordt opgesteld en ondertekend door de voormelde milieudeskundige; dit attest wordt ter inzage gehouden van de toezichthouder.
BIJLAGE 5.51.5. (vanaf 2013-09-20)
[Deel 1
Vereiste informatie om de minister bevoegd voor de civiele bescherming, toe te laten rampenplannen op te stellen voor buiten de inrichting:
1° de bronnen van gevaar en de omstandigheden waarin ongevallen zich zouden kunnen voordoen;
2° de toegepaste voorzorgsmaatregelen, bijvoorbeeld de veiligheidsuitrustingen, de alarmsystemen, de methoden en procedures van inperking en de beschikbare middelen;
3° de naam en functie van de personen, bevoegd voor het opstarten van de urgente maatregelen, en van de personen die de toelating hebben om de maatregelen die genomen zijn voor buiten de inrichting te leiden en te coördineren;
4° de getroffen schikkingen om snel op de hoogte gebracht te worden van eventuele incidenten en van de alarmprocedures en oproepen van de hulpdiensten;
5° de getroffen schikkingen voor specifieke informatie aan het publiek aangaande het ongeval en de te volgen handelswijze.
Deel 2
Informatie die bij een ongeval verstrekt moet worden aan de bevoegde overheid, de toezichthouder en aan de technisch deskundige.
A Informatie die bij een ongeval onmiddellijk verstrekt moet worden
1 Algemene gegevens
```

### flemish-vlarem-ii-1995 p-de8440efc0ed7a8a85333b39 (context by lk-910f502f-5d67-4930-a03c-85dcdc6a481b)

```text
1° datum en uur van het ongeval
2° adres van de inrichting waar het ongeval plaatsvond
3° referentie van het gebouw of de gebouwen en lokalen die getroffen zijn door het ongeval (een plan toevoegen);
4° naam, adres, telefoon van de gebruiker
5° voornaamste activiteit van de inrichting
6° biologische risicoklasse van het (de) micro-organisme(n) of organisme(n), betrokken bij het ongeval, overeenkomstig bijlage 5.51.3.
2 Aard van het ongeval
1° brand
2° ontploffing
3° defecte uitrusting (menselijke/mechanische oorzaak: breuk, lek, enz.)
4° andere (te specificeren).
3 Micro-organismen of organismen die verspreid werden bij het ongeval
1° identiteit van de micro-organismen of organismen die verspreid werden bij het ongeval
2° hoeveelheid micro-organismen of organismen die verspreid werden bij het ongeval
3° vorm(en) en/of concentratie(s) van de micro-organismen of organismen die verspreid werden bij het ongeval
4 Beschrijving van de omstandigheden van het ongeval
5 Was er een rampenplan opgesteld?
Ja neen
Indien ja, door wie?
6 reeds genomen noodmaatregelen
```

### flemish-vlarem-ii-1995 p-03e73f6c3f5f174fa8148992 (context by lk-910f502f-5d67-4930-a03c-85dcdc6a481b)

```text
§3. Bij definitieve buitengebruikstelling van houders, al dan niet wegens lekken, wordt binnen een termijn van 36 maanden de houder geledigd, gereinigd en verwijderd met behoud van de toepassing van het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen.
Bij materiële onmogelijkheid tot verwijderen van de houder, wordt binnen dezelfde termijn, in overleg met een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen of met een bevoegd deskundige of voor de opslag van gevaarlijke vloeistoffen van groep 2 bestemd voor de verwarming van gebouwen met een erkende stookolietechnicus, de houder geledigd, gereinigd en worden de nodige maatregelen getroffen voor explosiebeveiliging en om bodem- en grondwaterverontreiniging te voorkomen..
Vanaf 1 juni 2015 stelt de deskundige of de erkende stookolietechnicus naar aanleiding van de buitengebruikstelling van de houder een attest op waaruit ondubbelzinnig moet blijken dat de buitengebruikstelling werd uitgevoerd volgens de regels van het vak. Dit attest vermeldt bovendien de naam en het erkenningsnummer van de deskundige of de erkende stookolietechnicus. De Vlaamse minister kan de verdere minimaal vereiste inhoud en de vorm van het attest vaststellen.
```

### flemish-vlarem-ii-1995 p-0f774482b41e248fe316019b (cited by lk-910f502f-5d67-4930-a03c-85dcdc6a481b)

```text
ART. 6.5.1.1. (vanaf 2025-01-01)
De bepalingen van dit hoofdstuk zijn van toepassing op particuliere opslaginstallaties waarvan de stookolietank een inhoud heeft van minder dan 5.000 kg. Met opslaginstallatie wordt bedoeld het geheel van vaste houder(s), het systeem tegen overvulling, leidingen, in voorkomend geval inkuiping en lekdetectiesysteem en alle toebehoren tot aan de verbrandingsinstallatie en dienstig voor de verwarming van een onroerend goed dat hoofdzakelijk als woongelegenheid wordt gebruikt.
De opslaginstallaties en hun onderdelen dienen gebouwd, getransporteerd, geplaatst en aangesloten volgens bijlage 5.17.2 en de toepasselijke codes van goede praktijk.
```

### flemish-vlarem-ii-1995 p-28bbdbf39532d9e4451d2714 (context by lk-910f502f-5d67-4930-a03c-85dcdc6a481b)

```text
ART. 6.5.1.3. (vanaf 2025-01-01)
De houder is uitgerust met:
1° een van de volgende systemen conform bijlage 5.17.7:
a) een overvulwaarschuwingssysteem met een akoestisch signaal dat verwittigt zodra de te vullen houder voor 95% is gevuld, en dat hoorbaar is voor de leverancier. Het voormelde systeem kan mechanisch of elektronisch zijn. Een houder die geplaatst is voor 1 januari 2025, met alleen een alarmfluit als waarschuwingssysteem is maar afdoende tot en met 31 december 2035;
b) een overvulbeveiligingssysteem waarbij de vloeistoftoevoer automatisch wordt afgesloten zodra de te vullen houder voor maximaal 98% is gevuld. Het voormelde systeem kan mechanisch of elektronisch zijn;
2° een ontluchtingssysteem dat uitmondt op een plaats waar de mogelijke hinder voor de buurt zo beperkt mogelijk is. Alle nodige maatregelen worden getroffen om waterinfiltratie via het ontluchtingssysteem te voorkomen;
3° een mogelijkheid tot peilmeting.
```

### flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03 p-a9bf651e42ad60929745d4da (context by lk-910f502f-5d67-4930-a03c-85dcdc6a481b)

```text
4.3. | c) | andere inrichtingen voor het mechanisch, pneumatisch of elektrostatisch aanbrengen van bedekkingsmiddelen dan de inrichtingen, vermeld in a) en b), met een geïnstalleerde totale drijfkracht van:
4.3. | c) | 1° | | | i) | 5 kW tot en met 25 kW, als de inrichting volledig is gelegen in een industriegebied | | 3 | | | | A
4.3. | c) | 1° | | | ii) | 5 kW tot en met 10 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan het industriegebied, vermeld in i) | | 3 | | | | A
4.3. | c) | 2° | | | i) | meer dan 25 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | | 2 | T | | | A
4.3. | c) | 2° | | | ii) | meer dan 10 kW tot en met 200 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan het industriegebied, vermeld in i) | | 2 | T | | | A
4.3. | c) | 3° | | | | meer dan 200 kW | | 2 | T,G | A | | A
4.4. | inrichtingen voor het thermisch behandelen (bij een temperatuur van 100 °C of meer) van voorwerpen, bedekt met bedekkingsmiddelen, als het inwendige volume van de ovens groter is dan 0,25 m3 | | | | | | | 2 | | | | A
4.5. | opslagplaatsen voor meer dan 10 ton bedekkingsmiddelen, met uitzondering van de opslagplaatsen, vermeld in rubriek 17 en 48 | | | | | | | 2 | T | | | A
4.6. | de oppervlaktebehandeling van stoffen, voorwerpen of producten met behulp van organische oplosmiddelen, in het bijzonder voor het appreteren, bedrukken, het aanbrengen van een laag, het ontvetten, het vochtdicht maken, lijmen, verven reinigen of impregneren, met een verbruikscapaciteit van : Er kan overlapping zijn met deelrubrieken van rubriek 29 en 41
4.6. | a) meer dan 150 kg organisch oplosmiddel per uur | | | | | | | 1 | G,M,T,X | A | M1 | B,S
4.6. | b) meer dan 200 ton per jaar | | | | | | | 1 | G,M,T,X | A | M1 | B,S
5. | Pesticiden (biociden en gewasbeschermingsmiddelen)
5.1. | inrichtingen voor het bereiden of het formuleren van pesticiden | | | | | | | 1 | G,M | A | M2 | B
5.2. | inrichtingen voor het verpakken van pesticiden | | | | | | | 2 | G | | | B
5.3. | opslagplaatsen, met uitzondering van de opslagplaatsen, vermeld in rubriek 17 en 48, voor pesticiden van:
5.3. | 1° | a) | | meer dan 0,5 ton tot en met 1 ton | | | | 3
5.3. | | b) | | meer dan 1 ton tot en met 2 ton | | | | 3 | | | | A
5.3. | 2° | meer dan 2 ton | | | | | | 2 | G,T | | | A
5.4. | [...]
5.5. | fabricage van pesticiden (Onder fabricage in de zin van deze rubriek wordt verstaan de fabricage van de stoffen of groepen stoffen, vermeld in deze rubriek, op industriële schaal door chemische of biologische omzetting.) | | | | | | | 1 | G,M,X | A | M1 | B,S
```

### flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03 p-c91c23bcbc4e1b8c95d727cb (cited by lk-910f502f-5d67-4930-a03c-85dcdc6a481b)

```text
5.6. | inrichtingen voor het schoonmaken van apparatuur, met uitzondering van hand- en rugspuitapparatuur, voor de toepassing van gewasbeschermingsmiddelen, die horen bij een inrichting voor de opslag en het behandelen van restvloeistoffen | | | | | | | 2 | G,T
6. | Brandstoffen en brandbare vloeistoffen
6.1. | inrichtingen voor het mechanisch behandelen en verwerken van vaste brandstoffen met een geïnstalleerde totale drijfkracht van:
6.1. | 1° | a) | | | 5 kW tot en met 200 kW, alsde inrichting volledig is gelegen in een industriegebied | | | 3 | | | | O
6.1. | 1° | b) | | | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | 3 | | | | O
6.1. | 2° | a) | | | meer dan 200 kW tot en met 1000 kW, als de inrichting volledig is gelegen in een industriegebied | | | 2 | T | | | A
6.1. | 2° | b) | | | meer dan 100 kW tot en met 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | 2 | T | | | A
6.1. | 3° | a) | | | meer dan 1000 kW, als de inrichting volledig is gelegen in een industriegebied | | | 1 | T | B | M2 | A
6.1. | 3° | b) | | | meer dan 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | 1 | T | B | M2 | A
6.2. | opslagplaatsen voor vaste brandstoffen, met uitzondering van de opslagplaatsen, vermeld in rubriek 19.6 en rubriek 48:
6.2. | 1° | in woon- en woonuitbreidingsgebieden, opslagplaatsen met een capaciteit van meer dan 5 ton en met een oppervlakte van:
6.2. | 1° | a) | | | maximaal 2,5 ha | | | 2 | | | | O
6.2. | 1° | b) | | | meer dan 2,5 ha | | | 1 | | B | M2 | A
6.2. | 2° | in andere gebieden, opslagplaatsen met een capaciteit van meer dan 20 ton en met een oppervlakte van:
6.2. | 2° | a) | | | maximaal 10 ha | | | 2 | | | | O
6.2. | 2° | b) | | | meer dan 10 ha | | | 1 | | B | M2 | A
6.3. | [...]
6.4. | opslagplaatsen voor brandbare vloeistoffen met een totale opslagcapaciteit van:
| 1° | | 200 l tot en met 50.000 l uitgezonderd de gezamenlijke opslag van minder dan 5 ton gasolie, diesel, lichte stookolie en gelijkaardige brandstoffen bij de woonfunctie van een onroerend goed dat hoofdzakelijk als woongelegenheid wordt gebruikt | | | | | 3
| 2° | | meer dan 50.000 l tot en met 5.000.000 l | | | | | 2 | | | | A*
```

### flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03 p-f6349bf9bb4aa7fb25ab0519 (context by lk-910f502f-5d67-4930-a03c-85dcdc6a481b)

```text
| 3° | | meer dan 5.000.000 l | | | | | 1 | | B | M2 | B*
6.5. | brandstofverdeelinstallaties voor motorvoertuigen, namelijk installaties voor het vullen van brandstoftanks van motorvoertuigen met vloeibare koolwaterstoffen, bestemd voor de voeding van de erop geïnstalleerde motor(en):
6.5. | 1° | | inrichtingen met maximaal 2 verdeelslangen | | | | | 3
6.5. | 2° | | overige inrichtingen | | | | | 2 | | B | | B
7. | Chemicaliën (zie ook rubriek 17)
7.1. | Inrichtingen of activiteiten die niet elders ingedeeld zijn voor de productie of behandeling van organische of anorganische chemicaliën, waarbij gebruikgemaakt wordt van:· · distillatie · extractie · solvatie · menging met een jaarcapaciteit:
7.1. | 1° | tot en met 1000 ton | | | | | | 3 | | | | B
7.1. | 2° | van meer dan 1000 ton tot en met 10.000 ton | | | | | | 2 | G | | | B
7.1. | 3° | van meer dan 10.000 ton | | | | | | 1 | G,M | A | M2 | B
7.2. | [...]
7.3. | [...]
7.4. | [...]
7.5. | [...]
7.6. | [...]
7.7. | [...]
7.8. | [...]
7.9. | [...]
7.10. | [...]
7.11. | De fabricage van: (Er kan een overlapping zijn met de deelrubrieken van rubriek 7, 13 en 38. Onder fabricage in de zin van deze rubriek wordt verstaan de fabricage van de stoffen of groepen van stoffen, vermeld in deze rubriek, op industriële schaal door chemische of biologische omzetting.)
7.11. | 1° | organisch-chemische producten, zoals:
```

### flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03 p-628a88590184136c92f453f6 (context by lk-910f502f-5d67-4930-a03c-85dcdc6a481b)

```text
16.9. | d) | niet voor publiek toegankelijke aardgasafleverinstallaties met een totale capaciteit tot en met 20 Nm³/uur aanzuigzijdig debiet en een maximale aardgasopslag met een waterinhoud tot en met 3000 l | | | | | 2
16.9. | e) | andere inrichtingen voor de bevoorrading van motorvoertuigen met aardgas dan de inrichtingen, vermeld in rubriek 16.9, c), en 16.9, d) | | | | | 1 | | B | M2
| f) | commerciële winning van aardgas als de gewonnen hoeveelheid meer dan 500.000 Nm³ aardgas per dag bedraagt | | | | | 1 | E,N | A | M2
| g) | winning van andere koolwaterstoffen dan de gasvormige koolwaterstoffen, vermeld in rubriek 16.9, f), zoals gedefinieerd in artikel 2, 2°, van het decreet van 8 mei 2009 betreffende de diepe ondergrond | | | | | 1 | E,N | A | M2
16.10. | ondergrondse opslag van gasvormige brandstoffen met een opslagcapaciteit :
16.10. | 1° | tot en met 1000 m3 | | | | | 3
16.10. | 2° | van meer dan 1000 m3 tot en met 10.000 m3 | | | | | 2
16.10. | 3° | van meer dan 10.000 m3 | | | | | 1 | | A | M2
16.11. | ondergrondse opslag van koolstofdioxide: opslaglocaties als vermeld in het decreet van 8 mei 2009 betreffende de diepe ondergrond | | | | | | 1 | N,W,Yk | | M1
16.12. | installaties die met het oog op de geologische opslag overeenkomstig het decreet van 8 mei 2009 betreffende de diepe ondergrond of richtlijn 2009/31/EG van het Europees Parlement en de Raad van 23 april 2009 betreffende de geologische opslag van kooldioxide en tot wijziging van Richtlijn 85/337/EEG van de Raad, de Richtlijnen 2000/60/EG, 2001/80/EG, 2004/35/EG, 2006/12/EG en 2008/1/EG en Verordening (EG) nr. 1013/2006 van het Europees Parlement en de Raad:
16.12. | 1° koolstofdioxidestromen afvangen | | | | | | 1 | N | A | M2
16.12. | 2° koolstofdioxidestromen afvangen, afkomstig van installaties die met een X zijn aangeduid in de vierde kolom van de indelingslijst | | | | | | 1 | M,N,X | A | M1
16.12. | 3° broeikasgassen afvangen, afkomstig van installaties die met een Y zijn aangeduid in de vierde kolom van de indelingslijst | | | | | | 1 | N,Yk | A | M1
17. | Gevaarlijke stoffen Voor de toepassing van deze rubriek worden als “gevaarlijke producten” beschouwd de stoffen en de mengsels, vermeld in de CLP-verordening. Als uitzondering daarop vallen alle aerosolen waarop minstens een gevarenpictogram is aangebracht, echter altijd onder deze rubriek. De aerosolen worden alleen ingedeeld in rubriek 17.1.1 en, in voorkomend geval, ook in rubriek 17.2. Met uitzondering van rubriek 17.2 vallen onder de toepassing van deze rubriek alleen de gevaarlijke producten die gekenmerkt worden door minstens een gevarenpictogram als etiketteringselement volgens de CLP-verordening. Onder “gekenmerkt zijn als gevaarlijk product door minstens één gevarenpictogram” wordt verstaan: a) het voorkomen van een of meer van de gevarenpictogrammen GHS01 tot en met GHS09, als etiketteringselement op het etiket b) het voorkomen van een of meer van de gevarenpictogrammen GHS01 tot en met GHS09, als etiketteringselement in hoofdstuk 2 van het veiligheidsinformatieblad. Voor een gevaarlijke vloeistof of vaste stof die op basis van etikettering gekenmerkt wordt door verschillende gevarenpictogrammen, geldt in subrubriek 17.3 een meervoudige subrubricering. Voor de subrubricering van vloeibare brandstoffen moet evenwel uitsluitend met het gevarenpictogram GHS02 rekening gehouden worden. Vloeibare brandstoffen die niet gekenmerkt worden door gevarenpictogram GHS02, worden ingedeeld in rubriek 6.4 in plaats van in rubriek 17.3.
17.1. | opslagplaatsen voor aerosolen waarop minstens één gevarenpictogram is aangebracht, en opslagplaatsen voor gevaarlijke gassen
17.1.1. | opslagplaatsen voor aerosolen waarop minstens één gevarenpictogram is aangebracht, met uitzondering van de opslagplaatsen, vermeld in rubriek 48, met een gezamenlijke netto-inhoud van:
| 1° | 300 liter tot en met 3000 liter | | | | | 3
| 2° | meer dan 3000 liter tot en met 30.000 liter | | | | | 2 | T
| 3° | meer dan 30.000 liter | | | | | 1 | T | B | M2
17.1.2. | opslagplaatsen voor gevaarlijke gassen, met uitzondering van de opslagplaatsen, vermeld in rubriek 17.1.1
```

### flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03 p-eebc543041c06a7aaa448dce (cited by lk-910f502f-5d67-4930-a03c-85dcdc6a481b)

```text
17.1.2.1. | opslagplaatsen voor gevaarlijke gassen in verplaatsbare recipiënten, met uitzondering van de opslagplaatsen, vermeld in rubriek 48, met een gezamenlijk waterinhoudsvermogen van: Opmerking: De gebruikte verplaatsbare recipiënten moeten worden meegeteld voor de bepaling van het gezamenlijke waterinhoudsvermogen. Verplaatsbare recipiënten aangeschakeld aan verplaatsbare verbruikstoestellen, worden niet meegeteld. Verplaatsbare recipiënten aangeschakeld aan vaste verbruikstoestellen, worden evenmin meegeteld als het waterinhoudsvermogen van de recipiënt of van de flessenbatterij minder dan 300 liter bedraagt.
17.1.2.1. | 1° | 300 liter tot en met 1000 liter | | | | | 3
17.1.2.1. | 2° | meer dan 1000 liter tot en met 10.000 liter | | | | | 2 | T
17.1.2.1. | 3° | meer dan 10.000 liter | | | | | 1 | T | B | M2
17.1.2.2. | opslagplaatsen voor gevaarlijke gassen in vaste reservoirs, uitgezonderd de opslagplaatsen van drukvaten die deel uitmaken van compressoren, en uitgezonderd buffervaten (reserve aan koelmiddel in een opslagtank waarvan de afnameleiding afgesloten is van het koelcircuit, is wel ingedeeld), met een gezamenlijk waterinhoudsvermogen:
17.1.2.2. | 1° | tot en met 3000 liter | | | | | 3
17.1.2.2. | 2° | van meer dan 3000 liter tot en met 10.000 liter | | | | | 2 | T
17.1.2.2. | 3° | van meer dan 10.000 liter | | | | | 1 | T | B | M2
17.2. | inrichtingen met risico’s voor zware ongevallen, waarbij gevaarlijke stoffen zijn betrokken (EU-richtlijn 2012/18/EU van 4 juli 2012 betreffende de beheersing van de gevaren van zware ongevallen waarbij gevaarlijke stoffen zijn betrokken)
17.2.1. | inrichting waar gevaarlijke producten in hoeveelheden die gelijk zijn aan of groter zijn dan de hoeveelheid, vermeld in bijlage 5, deel 1 en 2, kolom 2, bij dit besluit, aanwezig zijn, in voorkomend geval gebruikmakend van de sommatieregel, vermeld in noot 4 bij bijlage 5, deel 1 en deel 2 noot: lagedrempelinrichting | | | | | | 1 | G | A | M2 | B
17.2.2. | VR-plichtige inrichting waar gevaarlijke producten in hoeveelheden die gelijk zijn aan of groter zijn dan de hoeveelheid, vermeld in bijlage 5, deel 1 en 2, kolom 3, bij dit besluit, aanwezig zijn, in voorkomend geval gebruikmakend van de sommatieregel, vermeld in noot 4 bij bijlage 5, deel 1 en deel 2 noot: hogedrempelinrichting | | | | | | 1 | G | A | M2 | B
17.3. | opslagplaatsen voor gevaarlijke vloeistoffen en vaste stoffen, met uitzondering van de opslagplaatsen, vermeld in rubriek 17.1, 17.4 en rubriek 48 opmerking De omschrijving van de rubrieken wordt telkens voorafgegaan door een titel die de rubriek zo accuraat mogelijk duidt. Die titel geeft een eerste indicatie van de draagwijdte van de subrubriek, maar moet altijd nader gespecificeerd worden aan de hand van gevarenpictogram GHS01 tot en met GHS09.
17.3.1. | ontploffingsgevaarlijke vloeistoffen en vaste stoffen opslagplaatsen voor vloeistoffen en vaste stoffen op basis van etikettering, gekenmerkt door het gevarenpictogram GHS01 ( ), met een gezamenlijke opslagcapaciteit van:
17.3.1. | 1° | meer dan1 kg tot en met 100 kg | | | | | 3
17.3.1. | 2° | meer dan 100 kg tot en met 1 ton | | | | | 2 | | | | A
17.3.1. | 3° | meer dan 1 ton | | | | | 1 | G | B | M2 | B
17.3.2. | brandgevaarlijke vloeistoffen en vaste stoffen opslagplaatsen voor vloeistoffen en vaste stoffen op basis van etikettering, gekenmerkt door het gevarenpictogram GHS02 ( )
17.3.2.1. | ontvlambare vloeistoffen van gevarencategorie 3
17.3.2.1.1. | gasolie, diesel, lichte stookolie en gelijkaardige vloeistoffen met een vlampunt ≥ 55 °C met een gezamenlijke opslagcapaciteit van:
17.3.2.1.1. | 1° | a) | | | 5 ton tot en met 20 ton als de inrichting hoort bij de woonfunctie van een onroerend goed dat hoofdzakelijk als woongelegenheid wordt gebruikt | | 3
```

### flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03 p-979e99f35465cf5f126c90a1 (context by lk-910f502f-5d67-4930-a03c-85dcdc6a481b)

```text
17.3.2.1.1. | | b) | | | 100 kg tot en met 20 ton voor andere inrichtingen dan de inrichtingen, vermeld in punt a | | 3
17.3.2.1.1. | 2° | meer dan 20 ton tot en met 500 ton | | | | | 2 | | | | A*
17.3.2.1.1. | 3° | meer dan 500 ton | | | | | 1 | | B | M2 | B*
17.3.2.1.2. | overige ontvlambare vloeistoffen van gevarencategorie 3 met een gezamenlijke opslagcapaciteit van:
17.3.2.1.2. | 1° | 100 kg tot en met 10 ton | | | | | 3
17.3.2.1.2. | 2° | meer dan 10 ton tot en met 200 ton | | | | | 2 | | | | A
17.3.2.1.2. | 3° | meer dan 200 ton | | | | | 1 | | B | M2 | B
17.3.2.2. | ontvlambare vloeistoffen van gevarencategorie 1 en 2 met een gezamenlijke opslagcapaciteit van:
17.3.2.2. | 1° | | | | 50 kg tot en met 2 ton | | 3
17.3.2.2. | 2° | a) | | | meer dan 2 ton tot en met 90 ton voor opslag in uitsluitend ondergrondse houders | | 2 | | | | A
17.3.2.2. | | b) | | | meer dan 2 ton tot en met 50 ton, als de inrichting volledig is gelegen in industriegebied voor de opslag in bovengrondse houders of een combinatie van bovengrondse en ondergrondse houders | | 2 | | | | A*
17.3.2.2. | | c) | | | meer dan 2 ton tot en met 30 ton, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied voor de opslag in bovengrondse houders of een combinatie van bovengrondse en ondergrondse houders | | 2 | | | | A*
17.3.2.2. | 3° | a) | | | meer dan 90 ton voor opslag in uitsluitend ondergrondse houders | | 1 | | B | M2 | B
17.3.2.2. | | b) | | | meer dan 50 ton, als de inrichting volledig is gelegen in industriegebied voor de opslag in bovengrondse houders of een combinatie van bovengrondse en ondergrondse houders | | 1 | | B | M2 | B*
17.3.2.2. | | c) | | | meer dan 30 ton, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied voor de opslag in bovengrondse houders of een combinatie van bovengrondse en ondergrondse houders | | 1 | | B | M2 | B*
17.3.2.3. | overige brandgevaarlijke vloeistoffen en vaste stoffen, niet vermeld in rubriek 17.3.2.1 en 17.3.2.2, met een gezamenlijke opslagcapaciteit van:
17.3.2.3. | 1° | a) | | | 50 kg tot en met 1 ton, als de inrichting volledig is gelegen in industriegebied | | 3
17.3.2.3. | | b) | | | 50 kg tot en met 500 kg, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | 3
17.3.2.3. | 2° | a) | | | meer dan 1 ton tot en met 50 ton, als de inrichting volledig is gelegen in industriegebied | | 2 | | | | A*
17.3.2.3. | | b) | | | meer dan 500 kg tot en met 50 ton, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | 2 | | | | A*
```

### flemish-water-catchment-activities-decree-1985 p-cffc124eaa6637b16eef6c5a (cited by lk-910f502f-5d67-4930-a03c-85dcdc6a481b)

```text
[In de beschermingszones type II zijn de volgende handelingen verboden:
1° het direct lozen van stoffen van lijst I of II;
2° het indirect lozen, deponeren, opslaan op of in de bodem, uitstrooien en het vervoeren van stoffen van lijst I of II, uitgezonderd indien:
- bedoelde stoffen slechts in zulk een geringe hoeveelheid en concentratie de stoffen van lijst I of II bevatten, dat elk gevaar voor een verontreiniging van het ontvangende grondwater nu of in de toekomst is uitgesloten. De Vlaamse regering kan voor elke stof van lijst I of II deze hoeveelheid en concentratie vaststellen;
- bedoelde stoffen nodig zijn voor de produktie van drinkwater;
- het de opslag van koolwaterstoffen betreft, voor zover de opslagtank voldoet aan de bepalingen van titel II van het Vlarem;
- bedoelde stoffen nodig zijn voor een normale bemesting van landbouwgronden, voor zover de bemesting gebeurt overeenstemming de bepalingen van het decreet van 23 januari 1991 inzake de bescherming van het leefmilieu tegen de verontreiniging door meststoffen en zijn uitvoeringsbesluiten;
3° het besproeien en bevloeien met afvalwaters;
4° het inrichten van stortplaatsen;
5° het oprichten van begraafplaatsen;
6° het installeren van rioolwaterzuiveringsinstallaties of installaties voor verwerking van afval;
7° boringen, ontgrondingen, graafwerken van meer dan 2,50 m onder het maaiveld, uitgezonderd peilputten;
8° de opslag van drijfmest in ondergrondse of bovengrondse opslagruimten;
9° het gebruik van sleuf- en grondsilo's;
10° het aanleggen van mestvaalten;
11° het aanleggen van leidingen met een minimumlengte van 100 m voor het transport van stoffen van de lijst I of II. (verv. B.V.R. 1 juni 1995, art. 7.1.2.1, I: 31 juli 1995) ]
```

### flemish-water-catchment-activities-decree-1985 p-91403191b54437be8b997a28 (cited by lk-910f502f-5d67-4930-a03c-85dcdc6a481b)

```text
[In de beschermingszones type III zijn de volgende handelingen verboden:
1° het inrichten van stortplaatsen;
2° het direct lozen van stoffen van lijst I of II;
3° het indirect lozen, deponeren, opslaan op of in de bodem, uitstrooien en het vervoeren van stoffen van lijst I of II, uitgezonderd indien:
- bedoelde stoffen slechts in zulk een geringe hoeveelheid en concentratie de stoffen van lijst I of II bevatten, dat elk gevaar voor een verontreiniging van het ontvangende grondwater nu of in de toekomst is uitgesloten. De Vlaamse regering kan voor elk stof van lijst I of II deze hoeveelheid en concentratie vaststellen;
- bedoelde stoffen nodig zijn voor de produktie van drinkwater;
- het de opslag van koolwaterstoffen betreft, voor zover de opslagtank voldoet aan de bepalingen van titel II van het Vlarem;
- bedoelde stoffen nodig zijn voor een normale bemesting van landbouwgronden, voor zover de bemesting gebeurt overeenstemming de bepalingen van het decreet van 23 januari 1991 inzake de bescherming van het leefmilieu tegen de verontreiniging door meststoffen en zijn uitvoeringsbesluiten. (verv. B.V.R. 1 juni 1995, art. 7.1.2.1, I: 31 juli 1995) ]
```

### flemish-water-catchment-activities-decree-1985 p-d55bf7c4a66ae024c0ecbe42 (context by lk-910f502f-5d67-4930-a03c-85dcdc6a481b)

```text
§ 5. De gegevens van het pesticidengebruik, vermeld in paragraaf 3, eerste lid, 1° en 2°, worden tot vijf jaar na gebruik bijgehouden door de gebruiker. DoorhetVlaamse Gewest, de Vlaamse Gemeenschap en alle diensten en agentschappen die er van afhangen, de provinciale overheden, de gemeenten, de autonome gemeentebedrijven en de polders en wateringen wordt gerapporteerd op de wijze, vermeld in artikel 8, § 1, van het besluit.
Met het oog op de opmaak van de indicatoren, vermeld in artikel 9, eerste lid, van het decreet, kunnen de door de Vlaamse minister, bevoegd voor het leefmilieu en het waterbeleid, gemachtigde personeelsleden van de afdeling, bevoegd voor grondwater, de volgende gegevens opvragen :
1° de plaats van het gebruik;
2° de productnaam;
3° het erkenningsnummer of het toelatingsnummer;
4° de hoeveelheid die gebruikt is in dat jaar.
```

### flemish-water-catchment-activities-decree-1985 p-d00e896e3ab464ce1ecc982d (cited by lk-910f502f-5d67-4930-a03c-85dcdc6a481b)

```text
LIJST 1. - FAMILIES EN GROEPEN VAN STOFFEN
Lijst I omvat de afzonderlijke stoffen van onderstaande families of groepen van stoffen.
1. Organische halogeenverbindingen en stoffen waaruit in water dergelijke verbindingen kunnen ontstaan.
2. Organische fosforverbindingen met uitzondering van pesticiden.
3. Organische tinverbindingen met uitzondering van pesticiden.
4. Stoffen die in of via het water een kankerverwekkende, mutagene of teratogene werking hebben.
5. Kwik en kwikverbindingen.
6. Cadmium en cadmiumverbindingen.
7. Minerale oliën en koolwaterstoffen.
8. Cyaniden.
LIJST II. - FAMILIES EN GROEPEN VAN STOFFEN
Lijst II omvat de afzonderlijke stoffen en kategoriëen van stoffen van de onderstaande families die schadelijk zijn voor het grondwater.
1. De volgende metalloïden en metalen alsmede verbindingen daarvan:
1. zink
11. tin
2. koper
12. borium
3. nikkel
13. beryllium
4. chroom
```

### flemish-water-catchment-activities-decree-1985 p-a9209bfe4a3b843a56a674a7 (context by lk-910f502f-5d67-4930-a03c-85dcdc6a481b)

```text
14. barium
5. lood
15. uranium
6. selenium
16. vanadium
7. arsenicum
17. kobalt
8. antimoon
18. thallium
9. molybdeen
19. tellurium
10. titaan
20. zilver
2. ...
3. Stoffen met een schadelijke werking op de smaak en/of geur van het grondwater alsmede verbindingen waaruit dergelijke stoffen in het water kunnen ontstaan en die het water ongeschikt voor menselijke consumptie kunnen maken.
4. Organische siliciumverbindingen die toxisch of persistent zijn en stoffen waaruit dergelijke verbindingen kunnen ontstaan, met uitzondering van die welke biologisch onschadelijk zijn of die in water snel worden omgezet in onschadelijke stoffen.
5. Anorganische fosforverbindingen en elementair fosfor.
6. Fluoriden, chloriden.
7. Ammoniak, nitrieten en nitraten.
```

### flemish-water-catchment-activities-decree-1985 p-5c83d20e92824fc138baf3ee (context by lk-910f502f-5d67-4930-a03c-85dcdc6a481b)

```text
(ing. B.V.R. 20 december 1995, art. 1) ] [In bijlage II, gevoegd bij dit besluit worden de beschermingszones type III opgenoemd waar ontheffing gegeven wordt van de maximale hoeveelheid meststoffen die wordt toegelaten per ha en per jaar, bepaald in artikel 15, § 7 van het decreet tot het niveau bepaald in artikel 13bis en artikel 14 van het decreet. (verv. B.V.R. 31 maart 2000, art. 9, I: 1 januari 2000) ]
```

### flemish-water-catchment-activities-decree-1985 p-6dfefa481af95077a88b2796 (context by lk-910f502f-5d67-4930-a03c-85dcdc6a481b)

```text
Voor de toepassing van onderhavig besluit wordt verstaan onder:
1° "handelingen": alle zaken bedoeld in artikel 3, § 1, 3°, a en b van het decreet van 24 januari 1984 houdende maatregelen inzake het grondwaterbeheer;
2° "stoffen van lijst I of II": produkten of stoffen, die stoffen bevatten, behorend tot de families en groepen van stoffen, opgenomen in de lijsten I of II, gevoegd in bijlage bij dit besluit;
3° "waterwingebieden en beschermingszones type I, II of III", de respectievelijke waterwingebieden en beschermingszones afgebakend overeenkomstig het besluit van de Vlaamse regering van 27 maart 1985, houdende reglementering en vergunning voor het gebruik van grondwater en de afbakening van waterwingebieden en beschermingszones;
4° decreet : decreet van 8 februari 2013 houdende duurzaam gebruik van pesticiden in het Vlaamse Gewest.
```

### flemish-water-catchment-activities-decree-1985 p-dc8f97b9824d5261ebc0ba88 (cited by lk-910f502f-5d67-4930-a03c-85dcdc6a481b)

```text
In de waterwingebieden en beschermingszones type I zijn uitsluitend volgende handelingen toegelaten:
1° de handelingen die noodzakelijk zijn voor de produktie van drinkwater;
2° de handelingen die de bescherming van het grondwater tot doel hebben;
3° de handelingen die de kwaliteit van het grondwater niet kunnen verontreinigen op voorwaarde dat:
a) de betrokken drinkwatermaatschappij een gunstig advies verleent;
b) het geen behandeling betreft, verboden overeenkomstig artikel 3 en artikel 5.
```

### flemish-water-catchment-activities-decree-1985 p-2c23db7b867ae67cb3117ef2 (context by lk-910f502f-5d67-4930-a03c-85dcdc6a481b)

```text
§ 1. In dit artikel wordt verstaan onder :
1° afdeling, bevoegd voor grondwater: afdeling van de Vlaamse Milieumaatschappij die bevoegd is voor het operationele waterbeheer;
2° besluit : besluit van de Vlaamse Regering van 15 maart 2013 houdende nadere regels inzake duurzaam gebruik van pesticiden in het Vlaamse Gewest voor niet-land- en tuinbouwactiviteiten en de opmaak van het Vlaams Actieplan Duurzaam Pesticidengebruik.
```

### flemish-vlarem-ii-1995 p-38712ff1d1888cf6e9c0c7f4 (context by lk-93589747-222b-4e1c-96c3-a6e0718c930f)

```text
§2. Regelmatig controleert de exploitant in de peilputten het grondwater op de aanwezigheid van verontreiniging.
Voor tankenparken wordt, ten minste om de twee jaar, een grondwateronderzoek uitgevoerd conform de methode vermeld in artikel 4 van bijlage 4.2.5.2, die bij dit besluit is gevoegd, hetzij door de exploitant, met apparatuur en volgens een methode die goedgekeurd is door een erkend laboratorium in de discipline water, deeldomein grondwater als vermeld in artikel 6, 5°, a), van het VLAREL, hetzij door het voormelde laboratorium zelf. De goedkeuring is geldig voor maximaal drie jaar en wordt uitgevoerd conform een code van goede praktijk.
De exploitant meldt aan de afdeling Milieu, bevoegd voor de omgevingsvergunning, de monsternames, metingen of analyses die hij zelf uitvoert en het laboratorium dat de goedkeuring van de methode, vermeld in het tweede lid, verleend heeft. De exploitant houdt die goedkeuring en de resultaten van de uitgevoerde monsternames, metingen of analyses bij in een dossier dat voor de toezichthouder altijd ter inzage ligt.
```

### flemish-vlarem-ii-1995 p-5727c4816cc103089e9f2a2c (cited by lk-93589747-222b-4e1c-96c3-a6e0718c930f)

```text
ART. 5.6.1.3.14. (vanaf 2025-01-01)
```

### flemish-vlarem-ii-1995 p-c1820457c7641312c85cab86 (cited by lk-93589747-222b-4e1c-96c3-a6e0718c930f)

```text
§1. Ten minste om de drie jaar, zonder dat de periode tussen twee opeenvolgende onderzoeken 40 maanden mag overschrijden, worden de installaties aan een beperkt onderzoek onderworpen.
Dit onderzoek omvat indien relevant:
1° de inzage in de geldende omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit of aktename, in de verklaring van conformiteit of het verslag van de controle op de bouw, in het attest van de controle bij plaatsing, en in het vorige rapport of attest van het periodieke onderzoek. De exploitant verleent inzage van die documenten;
2° de controle op de doeltreffendheid en de goede werking van het systeem tegen overvulling en het lekdetectiesysteem;
3° een onderzoek naar zichtbare of organoleptisch waarneembare verontreiniging aan de oppervlakte buiten de houder volgens bijlage 5.17.4;
4° het onderzoek van de algemene staat van de installatie, omvattende
a) het opsporen van lekken en lekaanwijzingen;
b) het onderzoek van de staat van de platen, de verbindingen en de stompen van de houder;
c) het onderzoek van de staat van de toebehoren als: afsluiters, temperatuur-, druk-, niveaumeting en aarding;
d) het onderzoek van de drukbeveiligings- en alarmtoestellen;
e) het onderzoek van de staat van de buitenbekleding, hetzij de schildering of de isolatie;
f) het onderzoek van de funderingen of steunblokken met het oog op de stabiliteit en de afwatering;
g) het onderzoek van de inkuiping voor wat betreft inhoud, dichtheid, verontreiniging, peilputten;
h) het onderzoek van de staat van de leidingen en de toebehoren binnen de inkuiping.
Bovendien wordt voor verticale houders:
a) waar nodig, een niet-destructief onderzoek uitgevoerd op de mantel en de dakplaten van de houders om de plaatdikte en eventuele corrosie, zowel in- als uitwendig te bepalen;
b) op vraag van de milieudeskundige of de bevoegde deskundige de zetting bepaald, door de hoogte te meten van een aantal gelijkmatig over de omtrek van de bodemrand verdeelde punten.
i) het onderzoek van de staat van de eventueel aanwezige emissiebeperkende maatregelen, met uitzondering van intern vlottende daken.
j) een onderzoek naar de doeltreffendheid en de goede werking van de koolwaterstofafscheider.
```

### flemish-vlarem-ii-1995 p-085f82ec373050ef6fec98f5 (cited by lk-93589747-222b-4e1c-96c3-a6e0718c930f)

```text
§2. Ten minste om de twintig jaar worden de installaties aan een algemeen onderzoek onderworpen. Voorafgaand aan dit onderzoek wordt de houder inwendig gereinigd.
In afwijking van het eerste lid geldt voor houders die vanaf 1 januari 2025 zijn gebouwd, dat de installatie wordt onderworpen aan een algemeen onderzoek ten minste om de twintig jaar of ten minste om de periode die 75% van de berekende of verwachte levensduur van de houder betreft, vermeld in bijlage 5.17.2, die bij dit besluit is gevoegd, afhankelijk van welke periode de kortste is.
Het algemene onderzoek omvat:
1° het beperkt onderzoek, vermeld in paragraaf 1;
2° het onderzoek op de staat van de binnenwand;
3° voor verticale houders omvat het onderzoek bovendien:
a) het onderzoek van de staat van het vakwerk en de inwendige toebehoren zoals afsluiters, verwarmingsspiralen, dak- en bodemwateraflaten en afdichtingen van de vlottende daken;
b) het onderzoek van de bodemplaten voor het opsporen van in- en uitwendige corrosie;
c) het onderzoek van bodemvervorming en eventueel het opmeten van het profiel;
4° een drukproef op de eventuele verwarmingspijpen.
Voor houders, bestemd voor de opslag van brandbare vloeistoffen met een vlampunt tot 100 °C, met een individueel inhoudsvermogen tot en met 20.000 liter en voor houders, bestemd voor de opslag van brandbare vloeistoffen met een vlampunt van meer dan 100 °C, met een individueel inhoudsvermogen tot en met 50.000 liter alsook voor in klasse 2 ingedeelde opslag van brandbare vloeistoffen die bij omgevingstemperatuur vast zijn, wordt enkel het beperkt onderzoek, vermeld in paragraaf 1, uitgevoerd.
Evenwaardige onderzoeken kunnen worden uitgevoerd zonder de houder inwendig te reinigen. De periodieke herhaling dient in dit geval korter te zijn dan 20 jaar en deze termijn wordt vastgelegd op basis van een risicoanalyse uitgevoerd door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen. Elk deelonderzoek wordt uitgevoerd volgens een code van goede praktijk aanvaard door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen.
```

### flemish-vlarem-ii-1995 p-06ff185623b00c193c398d18 (context by lk-93589747-222b-4e1c-96c3-a6e0718c930f)

```text
§3. De periodieke onderzoeken worden uitgevoerd door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen of door een bevoegd deskundige of voor de opslag van brandbare vloeistoffen bestemd voor de verwarming van gebouwen door een erkende stookolietechnicus.
```

### flemish-vlarem-ii-1995 p-f8087dcd65b95b70472648a5 (cited by lk-93589747-222b-4e1c-96c3-a6e0718c930f)

```text
§4. Voor de houders gelegen buiten de waterwingebieden en de beschermingszones kan van deze termijn, vermeld in paragraaf 1 en 2, afgeweken worden bij gebruik van een controlemethode die toelaat de kwaliteit en de levensduur in te schatten van de tank. De erkenning van laatstgenoemde controlemethode en de bijhorende criteria om de maximale termijn voor de hercontrole te bepalen, gebeurt door de afdeling Milieu, bevoegd voor de omgevingsvergunning, en bijkomend wordt aangetoond dat deze controlemethode als basis dient voor het voorkomen van de milieuschade die kan ontstaan vanaf de eerste controle met dit systeem.
```

### flemish-vlarem-ii-1995 p-1bbe4a3d0b85997d8d9927e2 (context by lk-93589747-222b-4e1c-96c3-a6e0718c930f)

```text
ART. 5.6.1.3.15. (vanaf 2025-01-01)
Naar aanleiding van de controle bij de plaatsing, vermeld in artikel 5.6.1.3.4, of de periodieke onderzoeken, vermeld in artikel 5.6.1.3.14, stelt de deskundige of de erkende stookolietechnicus, een attest op waaruit ondubbelzinnig blijkt of de houder en de installatie al dan niet voldoen aan de voorschriften van dit besluit. Het voormelde attest vermeldt bovendien de naam en het erkenningsnummer van de deskundige of erkende stookolietechnicus, die het onderzoek heeft uitgevoerd. De deskundige of erkende technicus ondertekent het voormelde attest.
Behalve in het geval van een tankenpark brengen zij op of nabij de vulleiding een duidelijk zichtbare en leesbare klever of plaat aan, waarop zijn erkenningsnummer, het jaartal en de maand van hetzij de controle bij de plaatsing, hetzij de laatst uitgevoerde controle, en van de volgende uit te voeren controle vermeld zijn.
De klever of plaat heeft de volgende kleur:
1° groen: als de houder en de installatie voldoen aan dit besluit en de geldende omgevingsvergunning of aktename;
2° oranje: als de houder en de installatie niet voldoen aan dit besluit of de geldende omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit of aktename, maar de vastgestelde gebreken geen aanleiding kunnen geven tot verontreiniging buiten de houder;
3° rood: als de houder en de installatie niet voldoen aan dit besluit of de geldende omgevingsvergunning of aktename en de vastgestelde gebreken aanleiding kunnen geven of hebben gegeven tot verontreiniging buiten de houder, of als na een periode van maximaal zes maanden met oranje label of plaat bij de houder en de installatie nog altijd dezelfde gebreken worden vastgesteld.
```

### flemish-vlarem-ii-1995 p-f9a8256f1287253ae89bd351 (context by lk-95df0a2e-0e40-435f-a276-1c1d9bb3726c)

```text
afmetingen zwevende stoffen mm | 10,0
zwevende stoffen | 300,0
petroleumether extraheerbare stoffen | 500,0
totaal koper | 0,15 met een gemiddelde van 0,075 (**)
totaal nikkel | 0,09 met een gemiddelde van 0,060 (**)
totaal lood | 0,1 met een gemiddelde van 0,075 (**)
totaal zink | 1,4 met een gemiddelde van 0,8 (**)
barium | 0,210 met een gemiddelde van 0,105 (**)
boor | 3,5 met een gemiddelde van 2,1 (**)
fenantreen | 0,002 met een gemiddelde van 0,0008 (**)
fluoranteen | 0,002 met een gemiddelde van 0,0008 (**)
benzo(a)antraceen | 0,0006 met een gemiddelde van 0,0003 (**)
som benzo(b+k)fluoranteen | 0,0024 met een gemiddelde van 0,0004 (**)
benzo(a)pyreen | 0,0005 met een gemiddelde van 0,00025 (**)
som benzo(ghi)peryleen + ideno (1,2,3-c,d)pyreen | 0,0024 met een gemiddelde van 0,0003 (**)
acenafteen | 0,0006 met een gemiddelde van 0,0003 (**)
antraceen | 0,0005 met een gemiddelde van 0,0002 (**)
pyreen | 0,002 met een gemiddelde van 0,0006 (**)
(*) Op de datum van de inwerkingtreding van deze voorwaarden hebben de voorwaarden voorrang op de bijzondere voorwaarden die dezelfde problematiek regelen. In afwijking daarvan blijven de strengere bijzondere milieuvoorwaarden uit de op die datum lopende vergunning verder gelden. Dat is conform artikel 5.4.7 van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid.
(**) Het gemiddelde betreft het voortschrijdende rekenkundige jaargemiddelde per lozingspunt van minimaal een maandelijkse debietsproportionele 24 uurmonstername en analyse, uitgevoerd conform subafdeling 4.2.5.3 (twaalf keer per jaar volgens programma: 1° lozingsdag van de maand).
```

### flemish-vlarem-ii-1995 p-31a9b1f7cc90ed2b6bcf7077 (cited by lk-95df0a2e-0e40-435f-a276-1c1d9bb3726c)

```text
BIJLAGE 2.5.2. (vanaf 2024-01-01)
Bijlage 2.5.2 Milieukwaliteitsnormen voor stofneerslag
parameter | eenheid | richtwaarde | grenswaarde
neergeslagen niet-gevaarlijk stof | mg/m2/dag | 350 | 650
als maandgemiddelde
lood | μg Pb/m2/dag | 175 | 2100
als jaargemiddelde
cadmium | μg Cd/m2/dag | 18 | -
als jaargemiddelde
thallium | μg Tl/m2/dag | 10 | -
als jaargemiddelde
Als staalname en analysemethode voor de bepaling van de neergeslagen niet gevaarlijke stof geldt de methode beschreven in de norm NBN T94-101:1976 (Nilu- kruik).
Als staalname en analysemethode voor de bepaling van lood en cadmium geldt de methode beschreven in de norm EN15841:2009.
Voor thallium zijn er geen specifieke Europese of Vlaamse normen die de staalname en analysemethode beschrijven.
In bijlage 2.5.2.a. is een standaardmethode bepaald voor de uitbouw van een immissiemeetraster inzake stofuitval.
Elke andere meetmethode volgens een code van goede praktijk die evenwaardig is, is evenwel toegelaten. De vermelde richt- en grenswaarden worden in voorkomend geval omgerekend voor de toepassing van de aangewende meet- en analysemethode.
BIJLAGE 2.5.2.a) (vanaf 2024-01-01)
Bijlage 2.5.2.a. bij het besluit van de Vlaamse regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne
Bijlage 2.5.2.a. Uitbouw van een meetnet ter bepaling van stofuitval
```

### flemish-vlarem-ii-1995 p-290828fc9f7061f4ff54a415 (context by lk-95df0a2e-0e40-435f-a276-1c1d9bb3726c)

```text
Art. 1. Oriënterend onderzoek
Er worden vier kruiken geplaatst in de richting die onder invloed is van de meest voorkomende windrichtingen en in de richting van de mogelijke risicozones.
De kruiken worden geplaatst op een afstand van respectievelijk 100 m, 250 m, 500 m en 1.000 m van de grens van het bedrijf.
Als plaatselijke omstandigheden het vereisen, wordt de minimumafstand eventueel aangepast.
Voor bedrijven met een oppervlakte < 0,04 km2 (4 ha) kan geopteerd worden voor 2 kruiken, geplaatst op 250 m en 500 m van de grens van de inrichting.
De bemonsteringsduur bedraagt minimaal 1 week en maximaal 1 maand.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-f5d8e3da607c1b7aa02d0740 (context by lk-95df0a2e-0e40-435f-a276-1c1d9bb3726c)

```text
§ 1. Als milieukwaliteitsnormen voor de lucht gelden de normen, opgenomen in bijlage 2.5.1 en 2.5.3.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-1b3baec7ac5ac4e19fad4614 (cited by lk-95df0a2e-0e40-435f-a276-1c1d9bb3726c)

```text
§ 2. Als milieukwaliteitsnormen voor stofneerslag gelden de normen, opgenomen in bijlage 2.5.2.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-5c1df3e74eae1355ec5fdc61 (context by lk-95df0a2e-0e40-435f-a276-1c1d9bb3726c)

```text
§ 3. ...
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-fd93bcee6c371474c714f946 (cited by lk-95df0a2e-0e40-435f-a276-1c1d9bb3726c)

```text
§ 4. De in bijlage 2.5.1. en 2.5.2. vermelde grens- en richtwaarden zijn van toepassing in alle gebieden, andere dan beschermingszones.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-dffde2ef1225cdc00b7a3de4 (context by lk-95df0a2e-0e40-435f-a276-1c1d9bb3726c)

```text
§ 5. ...
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-3bb15fa879f5f8c67804c15e (context by lk-95df0a2e-0e40-435f-a276-1c1d9bb3726c)

```text
§ 1....
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-17cf42dd3bf93ad30592b222 (cited by lk-95df0a2e-0e40-435f-a276-1c1d9bb3726c)

```text
§ 2. In de beschermingszones gelden als grenswaarden de richtwaarden vermeld in de bijlagen 2.5.1. en 2.5.2. Voor de parameters waarvoor in deze bijlagen geen richtwaarden zijn vastgesteld gelden als grenswaarden 80 % van de grenswaarden vermeld in deze bijlagen.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-74a27d9d46563458b224dda1 (context by lk-95df0a2e-0e40-435f-a276-1c1d9bb3726c)

```text
ART. 2.14.3.3. (vanaf 2014-10-04)
...
```

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-4eedb8a127291e7d94c33c59 (context by lk-95df0a2e-0e40-435f-a276-1c1d9bb3726c)

```text
-"overslaginstallatie": het geheel van leidingen, pompen, laadarmen, tellers en injectiesystemen op een terminal of in een verdeelinstallatie - met uitzondering van de ermee verbonden opslaginstallatie(s) - waardoor benzine in mobiele tanks kan worden geladen en overgeslagen; overslaginstallaties voor tankwagens omvatten één of meer laadportalen;
- "laadportaal": een constructie op een terminal waarmee te allen tijde benzine in een tankwagen kan worden geladen;
- "terminal": een geheel van voorzieningen omvattende opslaginstallaties, overslaginstallaties en alle toebehoren, die voor de opslag en het laden of overslaan van benzine in tankwagens, tankwagons of schepen wordt gebruikt;
- "bestaande opslaginstallatie, overslaginstallatie, verdeelinstallatie voor benzine": installatie waarvan de exploitatie op 1 augustus 1995 is vergund of waarvoor de aanvraag tot hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit op deze datum in behandeling was;
- "nieuwe opslaginstallatie, overslaginstallatie, verdeelinstallatie voor benzine": installatie die niet beantwoordt aan de criteria van een "bestaande opslaginstallatie, overslaginstallatie, verdeelinstallatie";
- "doorzet": de in de vermelde referentiejaren gemeten grootste totale jaarlijkse hoeveelheid benzine die vanuit of via de opslag- of overslaginstallatie van een terminal of van een verdeelinstallatie wordt overgeslagen in mobiele tanks;
- "dampterugwinningseenheid": een installatie voor de terugwinning van benzine uit damp, met inbegrip van eventuele buffertanksystemen van een terminal;
- "streefreferentiewaarde": het richtsnoer dat is vastgesteld voor de algemene beoordeling van de overeenstemming met de technische voorschriften in de bijlagen en dat niet bedoeld is als een grenswaarde waaraan de prestaties van afzonderlijke installaties, terminals en verdeelinstallaties voor benzine zullen worden afgemeten;
- "voorlopige dampopslag": de voorlopige dampopslag in een houder met vast dak op een terminal voor latere overbrenging naar en terugwinning op een andere terminal; de overbrenging van damp van de ene naar de andere opslaginstallatie op een terminal wordt niet beschouwd als voorlopige dampopslag zoals in dit besluit gedefinieerd;
-"fase II-benzinedampterugwinningssysteem" : apparatuur die bestemd is om benzinedamp die uit de brandstoftank van een motorvoertuig ontsnapt tijdens het tanken in een benzinestation, terug te winnen, en waarmee die benzinedamp naar een opslagtank bij het benzinestation wordt gevoerd of weer naar de benzinepomp om te worden verkocht;
- onafhankelijk opslagdepot : inrichting waar enkel opslagtanks gebruikt worden voor de tijdelijke opslag van gevaarlijke producten in opdracht van derden, die noch het product, noch de grondstof zijn van of voor een procesinstallatie van dezelfde exploitant;
- "benzinestation" : een installatie waar brandstoftanks van motorvoertuigen met benzine uit vaste opslagtanks worden gevuld;
- "bestaand benzinestation" : een benzinestation waarvoor de eerste omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit is verleend vóór 1 januari 2012;
- "nieuw benzinestation" : een benzinestation waarvoor de eerst omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit is verleend op of na 1 januari 2012;
- "uitgebreid gerenoveerd benzinestation" : een benzinestation waarvan de infrastructuur, namelijk de tanks en de leidingen, sterk wordt gewijzigd of vernieuwd;
- "benzinedampafvangrendement" : de hoeveelheid benzinedamp die door het fase II-benzinedampterugwinningssysteem is afgevangen, vergeleken met de hoeveelheid benzinedamp die in de atmosfeer zou zijn uitgestoten zonder een dergelijk systeem, uitgedrukt als percentage;
- "damp-benzineverhouding" : de verhouding tussen het volume bij atmosferische druk van benzinedamp die door een fase II-benzinedampterugwinningssysteem loopt en het volume van de geleverde benzine;
- "automatisch bewakingssysteem" : een bewakingssysteem dat storingen in het juiste functioneren van het fase II-benzinedampterugwinningssysteem en in het automatische bewakingssysteem zelf automatisch opspoort, dat storingen aan de benzinestationhouder meldt en dat de benzinetoevoer naar de defecte pomp automatisch stopt als de storing niet binnen de zeven kalenderdagen is verholpen;
- "debiet" : de totale jaarlijkse hoeveelheid benzine die uit mobiele tanks aan een benzinestation wordt geleverd;
DEFINITIES LICHTHINDER (Hoofdstukken 4.6. en 6.3.)
```

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-4bf4b06b5480e65b89710d1e (cited by lk-95df0a2e-0e40-435f-a276-1c1d9bb3726c)

```text
- "lichthinder": hinder tengevolge van kunstlicht;
- "klemtoonverlichting": verlichting, bedoeld om de aandacht te trekken of om het verlichte onderwerp te accentueren;
- "lichtreclame": door middel van lichtgevende boodschappen de aandacht vestigen op een produkt, een merknaam of de naam van een inrichting.
DEFINITIES LUCHTVERONTREINIGING (deel 2, 3, 4, 5 en 6)
ALGEMENE DEFINITIES LUCHTVERONTREINIGING
1° bepalingsdrempel: het/de kleinste met een bepaalde werkwijze in een monster kwantitatief bepaalbare gehalte of concentratie van een gegeven stof die nog van nul kan worden onderscheiden;
2° beschermingszone: een geografisch afgebakende zone die vanuit milieu-oogpunt bijzonder moet worden beschermd, namelijk:
a) de natuurgebieden met wetenschappelijke waarde of natuurreservaten, vermeld in artikel 13 van het koninklijk besluit van 28 december 1972 betreffende de inrichting en de toepassing van de ontwerp-gewestplannen en gewestplannen;
b) de bosreservaten, vermeld in het Bosdecreet van 13 juni 1990;
c) de natuurreservaten en natuurparken, vermeld in de wet van 12 juli 1973 op het natuurbehoud;
3° daggemiddelde: het gemiddelde over een periode van 24 uur op basis van geldige uur- of halfuurgemiddelden uit continue metingen;
4° diffuse emissie: niet-geleide emissie naar de lucht. Diffuse emissies kunnen afkomstig zijn van puntbronnen of oppervlaktebronnen en omvatten fugitieve en niet-fugitieve emissies;
5° emissie: het vrijkomen van verontreinigende stoffen in de atmosfeer uit een geleide of een diffuse bron;
6° fugitieve emissie: niet-geleide emissies naar de lucht als gevolg van verminderde dichtheid van apparatuur die is ontworpen of gemonteerd om dicht te zijn;
7° geleide emissie: een emissie afkomstig van een schoorsteen waarvoor bepaalde fysische kenmerken bestaan (ligging, afmetingen) en waarvan het debiet kan worden bepaald;
8° jaargemiddelde: het voortschrijdend gemiddelde van alle geldige uur- of halfuurgemiddelden in geval van continue meting, of het voortschrijdend gemiddelde van alle meetwaarden gedurende de referentieperiode in geval van periodieke metingen die worden verkregen gedurende een jaar;
9° maandgemiddelde: het gemiddelde van alle geldige uur- of halfuurgemiddelden in geval van continue meting, of het gemiddelde van alle meetwaarden gedurende de referentieperiode in geval van periodieke metingen die worden verkregen gedurende een maand;
10° meetwaarde: een zo nauwkeurig mogelijke benadering van de werkelijke gemiddelde concentratie of massa van een verontreinigende stof over een volledige referentieperiode;
11° niet-fugitieve emissie: andere diffuse emissie dan fugitieve emissie. Een niet-fugitieve emissie kan bijvoorbeeld voortvloeien uit atmosferische ventilatieopeningen, bulkopslag, laad- en lossystemen, vaten en tanks, open goten, bemonsteringssystemen, tankontluchting, afval, riolering en afvalwaterzuiveringsinstallaties;
12° Nm³: normaal kubieke meter, of het volume gas, dat is herleid tot de genormaliseerde temperatuur (273,15°K) en druk (101,3 kPa), na aftrek van het waterdampgehalte, tenzij anders vermeld;
```

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-13f7484cf3f6215e8987e104 (context by lk-95df0a2e-0e40-435f-a276-1c1d9bb3726c)

```text
13° normale bedrijfsomstandigheden: bedrijfsomstandigheden buiten de opstart- of stillegprocedures, tenzij anders vermeld;
14° referentiemeetmethode: de methode die voor de bepaling van een bepaalde parameter toegepast moet worden. De methode wordt beschreven in het compendium voor analyse van lucht (LUC), tenzij anders vermeld. Het compendium is een bundel met methoden om monsters te nemen en metingen en analyses uit te voeren, die Europese (EN), internationale (ISO) of andere genormeerde methoden of methoden die het referentielaboratorium van het Vlaamse Gewest gevalideerd heeft in opdracht van de Vlaamse overheid, omvatten, in voorkomend geval met inbegrip van de validatie- en kwaliteitseisen voor die methoden. Het compendium wordt goedgekeurd bij ministerieel besluit en de inhoudstabel van het LUC wordt bij uittreksel bekendgemaakt in het Belgisch Staatsblad;
15° referentieperiode: tenzij het anders is vermeld, één uur of negentig minuten, behalve voor metingen bij discontinue productieactiviteiten, ook wel batchprocedés genoemd, waarvoor als referentieperiode de tijdsduur van de batch met een maximum van vier uur geldt;
16° schoorsteen: een structuur met een of meer afgaskanalen voor de afvoer van afgassen met het oog op de uitstoot ervan in de lucht;
17° sfeerverwarmer: vrijstaande of ingebouwde installatie waarvan de brandstof vast is en die bedoeld is om buitenshuis te verwarmen;
18° speciale beschermingszone: de volgende zones waarin de te verwachten toename van de verontreiniging ten gevolge van stedelijke en industriële ontwikkelingen moet worden beperkt of voorkomen:
a) zone Antwerpen: de gemeenten Antwerpen, Edegem, Mortsel, Schoten, Wijnegem, Wommelgem en de deelgemeenten Zwijndrecht en Burcht;
b) zone Gent: de gemeenten Destelbergen, Evergem en Gent;
c) zone Brussel-rand: de gemeenten Drogenbos, Kraainem, Machelen, Vilvoorde, Wezembeek-Oppem en Zaventem;
19° vluchtige organische stof (VOS): een organische verbinding en de fractie creosoot die bij 293,15 K een dampspanning van 0,01 kPa of meer of onder de specifieke gebruiksomstandigheden een vergelijkbare vluchtigheid heeft;
20° waarnemingsdrempel: het laagste gehalte of de laagste concentratie voor de parameter in kwestie die kan worden waargenomen.
DEFINITIES LUCHTVERONTREINIGING: MILIEUKWALITEITSNORMEN EN BELEIDSTAKEN (DEEL 2)
1° agglomeratie: een verstedelijkte zone met een bevolking van meer dan 250.000 inwoners of, in geval van een bevolking van 250.000 inwoners of minder, met een door de Vlaamse Milieumaatschappij vast te stellen bevolkingsdichtheid per km²;
2° alarmdrempel: een niveau waarboven een kortstondige blootstelling risico’s inhoudt voor de gezondheid van de bevolking als geheel;
3° antropogene emissie: emissie in de atmosfeer van verontreinigende stoffen door menselijke activiteiten;
4° AOT40: het gesommeerde verschil, uitgedrukt in (μg/m³).uur, tussen de uurconcentraties boven 80 μg/m³ (= 40 deeltjes per miljard) en 80 μg/m³ over een bepaalde periode. Alleen de uurwaarden worden gebruikt die elke dag tussen 8 en 20 uur Midden-Europese tijd worden gemeten;
5° arseen, cadmium, lood, nikkel en benzo(a)pyreen: het totale gehalte aan die elementen en verbindingen in de PM10-fractie;
6° beoordeling: een methode die wordt gebruikt om een niveau te meten, te berekenen, te voorspellen of te ramen;
7° beoordelingsdrempel: het niveau dat bepaalt welk beoordelingsregime moet worden gebruikt voor de beoordeling van de luchtkwaliteit;
8° bijdragen van natuurlijke bronnen: emissies van verontreinigende stoffen die niet direct of indirect zijn veroorzaakt door menselijke activiteiten, met inbegrip van natuurverschijnselen, zoals vulkanische uitbarstingen, seismische activiteiten, geothermische activiteiten, bosbranden, stormen, zeezout als gevolg van verstuivend zeewater of de atmosferische opwerveling of verplaatsing van natuurlijke deeltjes uit droge regio’s;
```

### flemish-vlarem-ii-1995 p-adc21ca0ac2d4ca8a4fc0c2c (context by lk-95df0a2e-0e40-435f-a276-1c1d9bb3726c)

```text
Art. 2. Uitbouw van een uitgebreid meetnet
Omdat in Vlaanderen de som van de windrichtingen uit het ZZO, Z, ZZW, ZW en WZW voor 50% of meer van de tijd voorkomt, wordt het neerslagkruikenmeetnet uitgebouwd in de sector die beïnvloed wordt door die windrichtingen.
Als er voor bepaalde inrichtingen afwijkingen optreden ten opzichte van de voormelde sector of risicozone, wordt de oriëntatie van het meetnet eventueel op een gemotiveerde wijze aangepast.
Als er alleen puntbronnen zijn met een hoogte > 30 m, ligt het beoordelingsgebied binnen de sector die wordt begrensd door de hoofdwindrichtingen, de grenzen van de inrichting en de cirkels met een straal van 15 maal de hoogte van de bronnen en als middelpunt de bron zelf (met een maximumafstand van 1.000 m).
Binnen die cirkels worden roosters getekend met mazen van 100 m, 250 m, 500 m en maximum 1.000 m, evenwijdig aan en op dezelfde afstanden van de terreingrenzen van de inrichting. Op de snijpunten wordt een meetkruik geplaatst.
Als een zijde van het meetrooster voor meer dan 50% binnen de cirkels ligt, wordt die volledig als beoordelingsgebied beschouwd; anders vervalt die zijde van het rooster.
Als er alleen puntbronnen met een hoogte < 30 m of oppervlaktebronnen voorkomen, ligt het beoordelingsgebied binnen de sector die wordt begrensd door de hoofdwindrichtingen, de grenzen van de inrichting en een rooster met mazen van 100 m, 250 m, 500 m en maximum 1.000 m, evenwijdig aan en op dezelfde afstanden van de terreingrenzen van de inrichting. Op de snijpunten wordt een meetkruik geplaatst.
Als er zowel puntbronnen met een hoogte < 30 m, > 30 m en/of oppervlaktebronnen voorkomen, wordt het beoordelingsgebied bepaald volgens de beide criteria die hiervoor vermeld worden.
De begrenzing wordt gevormd door de maximale omlijning van het gecombineerde gebied dat ligt binnen de sector die wordt begrensd door de hoofdwindrichtingen en de grenzen van de inrichting. Daarbinnen wordt dan een rooster getekend met mazen van 100 m, 250 m, 500 m en maximum 1.000 m, evenwijdig aan en op dezelfde afstanden van de terreingrenzen van de inrichting. Op de snijpunten wordt een meetkruik geplaatst.
Als plaatselijke omstandigheden het vereisen, wordt eventueel de minimumafstand en het totale aantal meetkruiken aangepast op basis van een gemotiveerd voorstel van de exploitant. Dat kan onder meer het geval zijn door praktische problemen bij de plaatsing van kruiken, zoals bestaande bebouwing en privéterreinen.
Als meerdere bedrijven in elkaars buurt gelegen zijn, kunnen de onderscheiden beoordelingsgebieden deels overlappend zijn; in die zone hoeft maar één gemeenschappelijk meetnet te worden geïnstalleerd.
Bij overschrijding van de grenswaarde in de overlappingszone, wordt de bijdrage per bedrijf tot de gemeten waarde bepaald door bijkomend onderzoek, op kosten van de betrokken exploitanten en in overleg met de toezichthoudende overheid.
```

### flemish-vlarem-ii-1995 p-79763a97e0243d22d1ccc04c (cited by lk-95df0a2e-0e40-435f-a276-1c1d9bb3726c)

```text
Art. 3. Beoordeling van de meetresultaten
Elke kruik wordt minimaal op maandbasis geanalyseerd. Voor elke kruik wordt jaarlijks het jaargemiddelde berekend (dit is het gewogen gemiddelde van de laatste twaalf maanden).
Het gewogen gemiddelde wordt bepaald door van iedere bemonsteringsperiode het product te nemen van de meetwaarde (in µg/(m².dag)) en het aantal dagen van de bemonsteringsperiode. Het quotiënt van de som van die producten met het totaal aantal dagen geeft de waarde van het gewogen gemiddelde (uitgedrukt als µg/(m².dag)).
De richt- en/of grenswaarden, vermeld in bijlage 2.5.2, gelden voor het rekenkundig gemiddelde van het gewogen jaargemiddelde van alle kruiken volgens de VLAREM II-meetstrategie, vermeld in art. 1 en art. 2, binnen het beoordelingsgebied.
In zoverre het afgelopen jaar als voldoende representatief beschouwd kan worden voor de bedrijfsvoering, wordt elk jaar een evaluatie gemaakt over het al dan niet behouden van het volledige meetnet, in overeenstemming met de hieronder vermelde criteria:
rekenkundig gemiddelde van de kruiken die zijn geplaatst volgens de VLAREM II-meetstrategie ≤ richtwaarde: bij dezelfde bedrijfsvoering geen metingen meer;
rekenkundig gemiddelde van de kruiken die zijn geplaatst volgens de VLAREM II-meetstrategie > richtwaarden en ≤ grenswaarde: bij dezelfde bedrijfsvoering wordt het oriënterend meetnet behouden;
rekenkundig gemiddelde van de kruiken die zijn geplaatst volgens de VLAREM II-meetstrategie > grenswaarde: bij dezelfde bedrijfsvoering wordt een uitgebreid meetnet uitgebouwd conform de bepalingen, vermeld in artikel 2.
Als meer dan één van de voormelde evaluatiecriteria voorkomen, wordt de meest uitgebreide opvolging uitgevoerd.
```

### flemish-vlarem-ii-1995 p-c7f5aa1adbf73d8e8e7bd4da (context by lk-95df0a2e-0e40-435f-a276-1c1d9bb3726c)

```text
Art. 4. Herziening van het meetnet
Als de emissies (potentieel) gewijzigd worden door veranderingen binnen de inrichting, wordt de opbouw van het meetnet opnieuw geëvalueerd, conform de voormelde procedure.
```

### flemish-permit-free-acts-decree-2010-07-16 p-477e9be3f82bd2897ab5a1a6 (context by lk-c2687d0a-492a-4e32-97b2-782ba483e9da)

```text
Art. 7.5.[1 Een [2 ...]2 omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor het tijdelijk gebruiken van een terrein om op te kamperen in het kader van een evenement of door georganiseerde groepen kampeerders die onder toezicht van een of meer begeleiders staan als aan al de volgende voorwaarden is voldaan:
1° een maximale duur van vier periodes van dertig aaneengesloten dagen per kalenderjaar wordt niet overschreden. Op de eerste dag van het gebruik begint de periode van dertig dagen te lopen, ongeacht of het gebruik de volle dertig dagen gebeurt. De periodes van dertig dagen kunnen aaneengesloten zijn, maar overlappen elkaar niet;
2° het terrein ligt niet in een ruimtelijk kwetsbaar gebied, niet zijnde parkgebied;
3° het gebruik brengt de verwezenlijking van de algemene bestemming van het gebied niet in het gedrang;
4° het gebruik gaat niet gepaard met een ontbossing, een wijziging van vegetatie of kleine landschapselementen, een aanmerkelijke reliëfwijziging of een wijziging van waterlichamen.]1
----------
(1)<Ingevoegd bij BVR 2016-07-15/42, art. 23, 008; Inwerkingtreding : 01-04-2017>
(2)<BVR 2018-09-28/07, art. 17, 012; Inwerkingtreding : 22-11-2018>
HOOFDSTUK 8. - Wijzigingen van al ingerichte terreinen
```

### flemish-permit-free-acts-decree-2010-07-16 p-f52c36f1694baf6daa770830 (cited by lk-c2687d0a-492a-4e32-97b2-782ba483e9da)

```text
Art. 8.1.Een [2 omgevingsvergunning voor stedenbouwkundige handelingen]2 is niet nodig voor de herinrichting van de volgende [1 al dan niet omheinde]1 terreinen, als er [4 geen overdekte constructies, groter dan 100 vierkante meter of gebouwen, groter dan 40 vierkante meter]4 opgericht worden en als de herinrichting eigen is aan de functie van het terrein :
1° openbare begraafplaatsen,
2° openbare parken, openbare groenzones en publiek toegankelijke dierentuinen;
3° al dan niet openbare terreinen voor recreatie;
4° [4 openbaar spoorwegdomein, als het aantal sporen niet vermeerderd wordt of als het om de herinrichting van sporen binnen bestaande spoorbundels gaat]4;
[3 4° /1 openbare carpoolparkings, park-and-ride parkings en Hoppinpunten;]3
5° sportterreinen;
6° terreinen voor waterzuivering, met inbegrip van de installaties;
7° terreinen [1 ondergrondse of bovengrondse]1 met installaties voor de productie, het transport en de distributie van drinkwater, elektriciteit of aardgas;
8° luchthavens als de start- of landingsbaan niet gewijzigd wordt;
[1 9° dienstenzones langs autosnelwegen.]1
----------
(1)<BVR 2016-07-15/42, art. 24, 008; Inwerkingtreding : 29-09-2016>
(2)<BVR 2015-11-27/29, art. 677, 009; Inwerkingtreding : 23-02-2017>
(3)<BVR 2024-06-07/26, art. 15, 021; Inwerkingtreding : 24-08-2024>
(4)<BVR 2026-02-06/03, art. 16, 023; Inwerkingtreding : 01-03-2026>
```

### flemish-permit-free-acts-decree-2010-07-16 p-0b1acf7eddd53505303ef8b3 (cited by lk-c2687d0a-492a-4e32-97b2-782ba483e9da)

```text
Art. 8.2.De vrijstelling, vermeld in artikel 8.1, geldt alleen als de handelingen voldoen aan de volgende voorwaarden :
1° de bestaande terreinen, gebouwen, constructies en verhardingen zijn hoofdzakelijk vergund of vergund geacht;
2° het terrein wordt niet uitgebreid en de [7 bestaande buffer- en groenzones rond het terrein blijven behouden]7;
3° er wordt geen vergunningsplichtige functiewijziging uitgevoerd;
4° [4 de handelingen betreffen niet het slopen of verwijderen van gebouwen, met uitzondering van het slopen of verwijderen, vermeld in hoofdstuk 13]4;
5° de handelingen zijn niet gesitueerd in ruimtelijk kwetsbaar gebied [1 , met uitzondering van parkgebied]1;
6° de handelingen gaan niet gepaard met een ontbossing, een aanmerkelijke reliëfwijziging of een wijziging van waterlichamen.
7° [3 [5 het hemelwater dat op de gebouwen, constructies en verhardingen valt, [6 wordt niet afgevoerd van het eigen terrein]6 ]5]3
8° [3 ...]3
----------
(1)<BVR 2014-01-17/15, art. 8, 004; Inwerkingtreding : 28-02-2014>
(2)<BVR 2015-02-27/14, art. 7, 006; Inwerkingtreding : 01-05-2015>
(3)<BVR 2016-07-15/42, art. 25, 008; Inwerkingtreding : 29-09-2016>
(4)<BVR 2018-09-28/07, art. 18, 012; Inwerkingtreding : 22-11-2018>
(5)<BVR 2023-02-10/14, art. 17, 019; Inwerkingtreding : 02-10-2023>
(6)<BVR 2024-06-07/26, art. 16, 021; Inwerkingtreding : 24-08-2024>
(7)<BVR 2026-02-06/03, art. 17, 023; Inwerkingtreding : 01-03-2026>
```

### flemish-permit-free-acts-decree-2010-07-16 p-aa137cd6d2f0c5231ed05703 (context by lk-c2687d0a-492a-4e32-97b2-782ba483e9da)

```text
Art. 8.3.Een [1 omgevingsvergunning voor stedenbouwkundige handelingen]1 is niet nodig voor het optrekken van installaties en gebouwen van militair strategisch belang in gebieden die op de plannen van aanleg of op de uitvoeringsplannen aangegeven zijn als militair domein.
[2 Een omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor de aanleg van leidingen van militair strategisch belang en hun aanhorigheden.]2
[3 Een omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor het optrekken van installaties van militair strategisch belang, door of in opdracht van de militaire overheid, gericht op de verdediging van belangrijke infrastructuur.]3
----------
(1)<BVR 2015-11-27/29, art. 679, 009; Inwerkingtreding : 23-02-2017>
(2)<BVR 2018-09-28/07, art. 19, 012; Inwerkingtreding : 22-11-2018>
(3)<BVR 2026-02-06/03, art. 18, 023; Inwerkingtreding : 01-03-2026>
```

### flemish-permit-free-acts-amendment-decree-2026-02-06 p-f3dd292e2fedd6f569638292 (context by lk-c2687d0a-492a-4e32-97b2-782ba483e9da)

```text
In artikel 7.1 van hetzelfde besluit, vervangen bij het besluit van de Vlaamse Regering van 28 september 2018 en gewijzigd bij het besluit van de Vlaamse Regering van 7 juni 2024, worden de volgende wijzigingen aangebracht:
1° in het eerste lid worden tussen de woorden “van vergunning vrijgestelde” en het woord “handelingen” de woorden “of niet vergunningsplichtige“ ingevoegd;
2° in het tweede lid worden tussen de woorden “van vergunning vrijgestelde” en het woord “verbouwingen” de woorden “of niet vergunningsplichtige“ ingevoegd;
3° in het tweede lid, 2°, worden na de woorden “vrijgesteld zijn van vergunning” de woorden “of niet vergunningsplichtig zijn“ ingevoegd.
```

### flemish-permit-free-acts-amendment-decree-2026-02-06 p-c76b5aa119c5162bef01dd2b (cited by lk-c2687d0a-492a-4e32-97b2-782ba483e9da)

```text
In artikel 8.1 van hetzelfde besluit, gewijzigd bij de besluiten van de Vlaamse Regering van 27 november 2015, 17 juli 2016 en 7 juni 2024, worden de volgende wijzigingen aangebracht:
1° in de aanhef worden de woorden “geen gebouwen” vervangen door de woorden “geen overdekte constructies, groter dan 100 vierkante meter of gebouwen, groter dan 40 vierkante meter”;
2° punt 4° wordt vervangen door wat volgt:
“4° openbaar spoorwegdomein, als het aantal sporen niet vermeerderd wordt of als het om de herinrichting van sporen binnen bestaande spoorbundels gaat;“.
```

### flemish-permit-free-acts-amendment-decree-2026-02-06 p-1b0e006bf276bf16a4b3df62 (context by lk-c2687d0a-492a-4e32-97b2-782ba483e9da)

```text
In artikel 8.2, 2°, van hetzelfde besluit worden de woorden “bestaande bufferzones blijven behouden” vervangen door de woorden “bestaande buffer- en groenzones rond het terrein blijven behouden”.
```

