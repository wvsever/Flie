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
  "seconds": 11.2,
  "detail": "run by the remote factory executor at 3fe631970ceb3694de80012ff46de9f9175202b7"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 6.9,
  "detail": "run by the remote factory executor at 3fe631970ceb3694de80012ff46de9f9175202b7"
 }
]
```

## lk-efa803b5-894b-430b-be64-15480be4d6f6

- inputSha256: `6bc25dc24c5e0c8753d564ee1f2671088ea746928ddfa7cee1e2578a58126c76`
- dependencyDigests: `{}`
- passages: flemish-permit-free-acts-decree-2010-07-16-codex/p-e07906a3f54ffa68effa23da (context), flemish-permit-free-acts-decree-2010-07-16-codex/p-8d5a02cd361ce32266e5d129 (cited), flemish-permit-free-acts-decree-2010-07-16-codex/p-548eb1b5e1b68b3381633efa (cited), flemish-permit-free-acts-decree-2010-07-16-codex/p-8b5b3156c0d179c4189c74dd (context), flemish-permit-free-acts-decree-2010-07-16-codex/p-b1ff0ae8d1443e6018721a46 (context), flemish-permit-free-acts-decree-2010-07-16-codex/p-73566ae9256c5c4618935a55 (cited), flemish-permit-free-acts-decree-2010-07-16-codex/p-774b07d9e24996c05c6ddb79 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-efa803b5-894b-430b-be64-15480be4d6f6","kind":"exception","title":"Permit-free acts decree art. 3.1, 12°, with art. 3.2 (Codex Vlaanderen version from 5 September 2026): at mainly permitted or deemed-permitted buildings that are not dwellings no environmental permit for urban-development acts is needed for the temporary storage of waste at its place of production, if this serves an organised regular removal of the waste, carried out wholly within 30 m of the building and without a permit-bound change of function","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-permit-free-acts-decree-2010-07-16-codex","passageId":"p-8d5a02cd361ce32266e5d129","versionId":"1549452","versionStart":"2026-09-05","quote":"Een omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor de volgende handelingen in, aan en bij hoofdzakelijk vergunde of vergund geachte gebouwen, die geen woningen zijn :"},{"id":"e2","sourceId":"flemish-permit-free-acts-decree-2010-07-16-codex","passageId":"p-548eb1b5e1b68b3381633efa","versionId":"1549452","versionStart":"2026-09-05","quote":"12° de voorlopige opslag van afvalstoffen op hun plaats van productie, indien dit gebeurt in functie van een georganiseerde regelmatige afvoer van de afvalstoffen;"},{"id":"e3","sourceId":"flemish-permit-free-acts-decree-2010-07-16-codex","passageId":"p-73566ae9256c5c4618935a55","versionId":"1539366","versionStart":"2026-03-01","quote":"De vrijstelling, vermeld in artikel 3.1, geldt enkel als de handelingen voldoen aan de volgende voorwaarden :\n1° de handelingen, vermeld in artikel 3.1, 1° tot en met 5° en 7°/2 tot en met 13°, worden volledig uitgevoerd binnen een straal van 30 meter van het betrokken hoofdzakelijk vergund of vergund geacht gebouw;\n2° er wordt geen vergunningsplichtige functiewijziging uitgevoerd;"}],"actor":{"text":"Owner or user of a mainly permitted or deemed-permitted building that is not a dwelling (for example an office, shop, workshop or warehouse) and the contractor working there.","evidenceIds":["e1"]},"action":{"text":"May store waste temporarily at its place of production without an environmental permit for urban-development acts, within the conditions.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Only at the place where the waste is produced and in function of an organised regular removal of the waste.","evidenceIds":["e2"]},{"text":"The acts are carried out wholly within a radius of 30 m of the mainly permitted or deemed-permitted building, and no permit-bound change of function is made (art. 3.2, 1° and 2°).","evidenceIds":["e3"]}],"limitations":["Codex Vlaanderen consolidation of the Flemish Government decree of 16 July 2010 on urban-development acts for which no environmental permit is needed (flemish-permit-free-acts-decree-2010-07-16-codex, SHA-256 ce0e2a74…): art. 3.1 in its version from 5 September 2026 and art. 3.2 in its version from 1 March 2026. The quoted item reads the same in the archived Justel consolidation (flemish-permit-free-acts-decree-2010-07-16, text updates up to 26 November 2026, SHA-256 6a35a78a…). Whether the quoted text is the one in force on 23 December 2026 was not verified.","Waste-law duties (VLAREMA, environmental permit for classified installations) are separate and were not researched here.","The general limits of arts. 1.2 to 1.6 apply to every exemption in this decree (other legislation such as heritage and archaeology, conflicting permit conditions, plans and recent subdivision permits, acts needing an EIA, appropriate assessment or mobility study, watercourse strips); see the companion proposition on those articles.","For Flie: whether a job is permit-free depends on facts Flie cannot verify (zoning, whether the building is mainly permitted or deemed permitted, heritage status, distances, plans). Flie may at most record the company's own assessment for a site as unvalidated office data; it must not decide that no permit is needed.","LR5 improvement 2026-12-23: split from the compound record lk-fb7f3634-2929-4dc1-a733-20ca35877d34, which two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b) found compressed many independently amendable exemptions of arts. 3.1 and 3.2 into one record; this record states art. 3.1, 12° (temporary storage of waste) with the art. 3.2 conditions that apply to it. Quotations re-checked against the archived texts. The original keeps its text and history.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-fb7f3634-2929-4dc1-a733-20ca35877d34","evidenceIds":["e2"],"note":"Atomic successor: art. 3.1, 12° (temporary storage of waste)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-09-05","evidenceIds":["e1","e2"],"note":"Start of the archived Codex Vlaanderen version of Art. 3.1 of the Flemish Government Decree of 16 July 2010 on permit-free acts, the latest start among the quoted passages. The quoted parts of that article may already have applied in the same words; Art. 3.2 is quoted from the version of 1 March 2026."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-049eff59-18f7-46dc-a9b6-038018acc777

- inputSha256: `827f36510982d63f9a36e836055fdcb254e15878dc34d80e3e91b9524496a691`
- dependencyDigests: `{}`
- passages: flemish-permit-government-decree-2015/p-212daf195571fd61271f5526 (context), flemish-permit-government-decree-2015/p-23bd28b35633b3b2a8129220 (cited), flemish-permit-government-decree-2015/p-58196b2bd8e7347c458c3990 (context), flemish-rainwater-decree-2023/p-b3b325da54cf5b29399eb0f7 (context), flemish-rainwater-decree-2023/p-77c0ef9e8592b31b2bf060e3 (cited), flemish-rainwater-decree-2023/p-5a7a414670d1896b5cdad735 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-049eff59-18f7-46dc-a9b6-038018acc777","kind":"obligation","title":"Omgevingsvergunningsbesluit addendum B25a (Rainwater Regulation 2023, urban-development acts, version from 1 December 2025): the applicant or notifier signs a declaration to comply with the Rainwater Regulation 2023 and that the file and plans show the infiltrating constructions and pavings and the exact location, volume, connected surfaces, overflow and tapping points of the rainwater tank, the exact location, size, depth, buffer volume, connected surfaces and overflow (and for buffers the outflow) of infiltration and buffer facilities, and the exact dimensioning and connected surfaces of any collective facilities, each where applicable","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-permit-government-decree-2015","passageId":"p-23bd28b35633b3b2a8129220","versionId":"1534814","versionStart":"2025-12-01","quote":"Ik bevestig dat ik de gewestelijke Hemelwaterverordening van 2023 zal naleven."},{"id":"e2","sourceId":"flemish-permit-government-decree-2015","passageId":"p-23bd28b35633b3b2a8129220","versionId":"1534814","versionStart":"2025-12-01","quote":"2° de exacte plaatsing van de hemelwaterput en de inhoud ervan in liter, de totale horizontale dakoppervlakte en de verharde grondoppervlakte die op de hemelwaterput aangesloten worden in vierkante meter, de locatie en het niveau van de overloop alsook de aftappunten van het hemelwater;"},{"id":"e3","sourceId":"flemish-permit-government-decree-2015","passageId":"p-23bd28b35633b3b2a8129220","versionId":"1534814","versionStart":"2025-12-01","quote":"3° de exacte plaatsing, omvang en diepte van de infiltratievoorziening, het buffervolume van de infiltratievoorziening in liter, de totale horizontale dakoppervlakte en de verharde grondoppervlakte die op de infiltratievoorziening aangesloten worden in vierkante meter en de locatie en het niveau van de overloop;"},{"id":"e4","sourceId":"flemish-permit-government-decree-2015","passageId":"p-23bd28b35633b3b2a8129220","versionId":"1534814","versionStart":"2025-12-01","quote":"4° de exacte plaatsing, omvang en diepte van de buffervoorziening, het buffervolume van de voorziening in liter, de totale horizontale dakoppervlakte en de verharde grondoppervlakte die op de voorziening aangesloten worden in vierkante meter, en de locatie en het niveau van de leegloop en overloop;"},{"id":"e5","sourceId":"flemish-permit-government-decree-2015","passageId":"p-23bd28b35633b3b2a8129220","versionId":"1534814","versionStart":"2025-12-01","quote":"De hemelwaterput, de infiltratie- of buffervoorziening of de vertraagde afvoer wordt uiterlijk bij de ingebruikname van de overdekte constructie of de verharding geplaatst en in gebruik genomen."},{"id":"e6","sourceId":"flemish-permit-government-decree-2015","passageId":"p-23bd28b35633b3b2a8129220","versionId":"1534814","versionStart":"2025-12-01","quote":"1° de overdekte constructies en verhardingen waarbij het hemelwater dat erop valt op eigen terrein infiltreert;"},{"id":"e7","sourceId":"flemish-permit-government-decree-2015","passageId":"p-23bd28b35633b3b2a8129220","versionId":"1534814","versionStart":"2025-12-01","quote":"5° de exacte dimensionering van eventuele collectieve voorzieningen waarvan wordt gebruikgemaakt, en de totale horizontale dakoppervlakte en de verharde grondoppervlakte die op de collectieve voorziening aangesloten worden."},{"id":"e8","sourceId":"flemish-permit-government-decree-2015","passageId":"p-23bd28b35633b3b2a8129220","versionId":"1534814","versionStart":"2025-12-01","quote":"Ik heb in het dossier en op de plannen, als ze van toepassing zijn, het volgende aangegeven :"},{"id":"e9","sourceId":"flemish-rainwater-decree-2023","passageId":"p-77c0ef9e8592b31b2bf060e3","quote":"De hemelwaterput, de infiltratie- of buffervoorziening of de vertraagde afvoer wordt uiterlijk bij de ingebruikname van de overdekte constructie of de verharding geplaatst en in gebruik genomen. De hemelwaterput, de infiltratie- of buffervoorziening of de vertraagde afvoer blijft vanaf dan in gebruik."}],"actor":{"text":"Applicant or notifier of urban-development acts to which the Rainwater Regulation 2023 applies.","evidenceIds":["e1"]},"action":{"text":"Signs the compliance declaration and confirms that the file and the plans show, where applicable, the constructions and pavings whose rainwater infiltrates on own land, the rainwater tank, the infiltration and buffer facilities with their dimensions and connected surfaces, and the dimensioning and connected surfaces of any collective facilities used.","evidenceIds":["e1","e8","e6","e2","e3","e4","e7"]},"timing":[{"text":"Not a deadline for the declaration: art. 5 of the Rainwater Regulation 2023 (shown from 2 October 2023, no end date) is a separate rule that times the installation, not the signing of the declaration. The rainwater tank, infiltration or buffer facility or delayed discharge is installed and taken into use at the latest when the covered construction or paving is taken into use, and stays in use from then on. The form repeats the first sentence.","evidenceIds":["e9","e5"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Flemish Government decree of 27 November 2015 implementing the Environmental Permit Decree (Omgevingsvergunningsbesluit, SHA-256 e59bf004…); the quoted text is form text (application or notification form and addenda) included in that consolidation, mechanically labelled by the index, in the version dated from 1 December 2025. Whether that version is still in force on 9 December 2026, and any later amendment, was not verified.","The quoted text is part of an official form and its addenda; it states what an application or notification must contain and summarises other rules. The underlying obligations sit in the Environmental Permit Decree, VLAREM, the notification and exemption decrees and other instruments that were not checked here.","Addendum B25a itself says it briefly summarises the main requirements and does not contain all possibilities (passage p-72cb7bcad61b21149f8575a4). The timing rests on art. 5 of the Rainwater Regulation 2023 itself (flemish-rainwater-decree-2023, p-77c0ef9e8592b31b2bf060e3); the form only repeats it.","A construction company that installs these facilities could keep as-built photos, volumes and connected surfaces per work order as its own delivery record; Flie must not present that record as the permit-holder's compliance.","LR5 improvement 2026-12-23: the timing now cites art. 5 of the archived Rainwater Regulation 2023 (version from 2 October 2023) as its source, with the form text as a repetition; the note that art. 5 was in another batch is removed (finding of review claude-w25-rev-a).","LR5 improvement 2026-12-24: the timing entry now says expressly that the art. 5 deadline of the Rainwater Regulation 2023 times the installation of the facilities and is a separate rule, not a deadline for the declaration (finding f1 of the blind Opus final review claude-w25-rev-b, package lp-8e09609e22f7115d53809a94).","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-12-01","evidenceIds":["e1","e8","e6","e2","e3","e4","e7"],"note":"Start of the archived Codex Vlaanderen version of annex 2 of the Environmental Permit Government Decree of 27 November 2015, which holds addendum B25a. The Rainwater Regulation 2023 itself started earlier. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-094b16cf-3765-4d54-9197-718ba89652df

- inputSha256: `4799ef3b974b4476cc73f28ec671daba78e1e1a0c6840b769615c88236ddc401`
- dependencyDigests: `{}`
- passages: flemish-permit-government-decree-2015/p-e313a34afdb0ca8fb67069d5 (context), flemish-permit-government-decree-2015/p-3fe5fa88679354ee7ccc497d (cited), flemish-permit-government-decree-2015/p-811dad4af07d3bea43a88ce4 (cited), flemish-permit-government-decree-2015/p-124b06157e6f0ad1d9dcaf17 (context), flemish-permit-government-decree-2015/p-11c668eb2968b13daa032291 (context), flemish-permit-government-decree-2015/p-65e10b08c4ee354c1f1947c2 (cited), flemish-permit-government-decree-2015/p-e0791e2afb41eac631eca06a (context), flemish-permit-government-decree-2015/p-15669fa538a338555791d202 (context), flemish-permit-government-decree-2015/p-5d6a793a0a30eb1b8fd9f09b (cited), flemish-permit-government-decree-2015/p-3969f3eee05d7e7949b87027 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-094b16cf-3765-4d54-9197-718ba89652df","kind":"obligation","title":"Environmental Permit Government Decree of 27 November 2015, art. 20 (version from 23 February 2017), with its explanatory report: for the public inquiry on a permit application the applicant posts the notice text (made available by the municipality under art. 18; generated by the Omgevingsloket according to the report) in black letters on a yellow poster of at least A2 format under the prescribed heading, at the latest on the day before the inquiry starts and until its last day included, where the project borders each public road (or at the nearest public road), on a fence, wall or board on a post at the boundary between the site or its access and the public road, parallel to the road, facing it and at most two metres high, always legible from the road; on the start date the applicant informs the municipality of that date and declares that the poster was and will stay posted; under art. 16, fourth subparagraph, and the report, posting is not required for projects with only mobile or transportable installations; the non-binding explanatory report adds that printing the text on A3 and fixing it on a yellow A2 poster also meets the format requirement, which the article itself does not say","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-permit-government-decree-2015","passageId":"p-3fe5fa88679354ee7ccc497d","versionId":"1283635","versionStart":"2017-02-23","quote":"§ 1. De tekst, vermeld in artikel 18, wordt met zwarte letters op een gele affiche van minimaal A2-formaat afgedrukt en wordt voorafgegaan door een van de volgende opschriften :\n1° \"BEKENDMAKING OPENBAAR ONDERZOEK OVER EEN AANVRAAG VAN OMGEVINGSVERGUNNING\";"},{"id":"e2","sourceId":"flemish-permit-government-decree-2015","passageId":"p-811dad4af07d3bea43a88ce4","versionId":"1283635","versionStart":"2017-02-23","quote":"§ 2. De affiche wordt aangeplakt uiterlijk op de dag voor de begindatum van het openbaar onderzoek en tot en met de laatste dag daarvan. Op de startdatum van de aanplakking brengt de vergunningsaanvrager de gemeente op de hoogte van die datum en verklaart hierbij dat de affiche conform artikel 20 van het Omgevingsvergunningenbesluit werd aangeplakt en aangeplakt zal blijven tot de laatste dag van het openbaar onderzoek. Die datum wordt in het omgevingsloket ingevoerd."},{"id":"e3","sourceId":"flemish-permit-government-decree-2015","passageId":"p-811dad4af07d3bea43a88ce4","versionId":"1283635","versionStart":"2017-02-23","quote":"De affiche wordt aangeplakt op een plaats waar het voorwerp van de vergunningsaanvraag paalt aan een openbare weg, of als het aan verschillende openbare wegen paalt, aan elk van die openbare wegen. Als het voorwerp van de vergunningsaanvraag niet paalt aan een openbare weg, wordt de affiche aangeplakt op een plaats aan de dichtstbijzijnde openbare weg."},{"id":"e4","sourceId":"flemish-permit-government-decree-2015","passageId":"p-811dad4af07d3bea43a88ce4","versionId":"1283635","versionStart":"2017-02-23","quote":"Als de vergunningsaanvraag betrekking heeft op het openbaar domein, wordt de affiche aangeplakt aan elke zijde waar men van op de openbare weg de grens van het voorwerp van de vergunningsaanvraag bereikt."},{"id":"e5","sourceId":"flemish-permit-government-decree-2015","passageId":"p-811dad4af07d3bea43a88ce4","versionId":"1283635","versionStart":"2017-02-23","quote":"De vergunningsaanvrager plakt de affiche op een schutting, op een muur of op een bord dat aan een paal bevestigd is, op de grens tussen het terrein of de toegang tot het terrein en de openbare weg en evenwijdig met de openbare weg, met de tekst gericht naar de openbare weg en op een maximumhoogte van twee meter.\nDe affiche is altijd goed leesbaar vanaf de openbare weg."},{"id":"e6","sourceId":"flemish-permit-government-decree-2015","passageId":"p-65e10b08c4ee354c1f1947c2","versionId":"1283612","quote":"Dit artikel is van toepassing op alle openbare onderzoeken behalve voor openbare onderzoeken voor projecten die uitsluitend mobiele of verplaatsbare inrichtingen bevatten."},{"id":"e7","sourceId":"flemish-permit-government-decree-2015","passageId":"p-65e10b08c4ee354c1f1947c2","versionId":"1283612","quote":"Aan deze vereiste wordt eveneens voldaan wanneer de aanvrager de tekst afdrukt op A3-formaat en deze tekst vervolgens aanbrengt op een gele affiche van A2-formaat."},{"id":"e8","sourceId":"flemish-permit-government-decree-2015","passageId":"p-5d6a793a0a30eb1b8fd9f09b","versionId":"1283631","versionStart":"2017-02-23","quote":"In afwijking van het derde lid wordt een vergunningsaanvraag voor projecten of voor veranderingen aan projecten die uitsluitend mobiele of verplaatsbare inrichtingen of activiteiten omvatten, bekendgemaakt door :\n1° de publicatie op de website van de bevoegde overheid, conform artikel 21;"},{"id":"e9","sourceId":"flemish-permit-government-decree-2015","passageId":"p-65e10b08c4ee354c1f1947c2","versionId":"1283612","quote":"De tekst die het omgevingsloket heeft gegenereerd, moet met zwarte letters op een gele affiche van minimaal A2-formaat afgedrukt worden."},{"id":"e10","sourceId":"flemish-permit-government-decree-2015","passageId":"p-3969f3eee05d7e7949b87027","versionId":"1283633","versionStart":"2017-02-23","quote":"De gemeente stelt de tekst ter beschikking die gebruikt wordt voor de bekendmaking, vermeld in artikel 16, derde lid, 1° tot en met 4°, of vierde lid, 1° en 2°."}],"actor":{"text":"Applicant for an environmental permit (vergunningsaanvrager) whose application is subject to a public inquiry.","evidenceIds":["e2","e5"]},"action":{"text":"Posts the yellow public-inquiry poster on the site for the whole inquiry and informs the municipality of the start date with a declaration that it was posted as required.","evidenceIds":["e1","e2","e5"]},"conditions":[{"text":"Text made available by the municipality under art. 18, printed in black letters on a yellow poster of at least A2 format, under the heading that matches the reason for the inquiry (art. 20, § 1). The explanatory report, which is not law, says that the text is generated by the Omgevingsloket and that printing it on A3 and fixing it on a yellow A2 poster also meets this requirement; art. 20, § 1 does not say so.","evidenceIds":["e1","e10","e9","e7"]},{"text":"Place: where the project borders a public road, at each bordering public road, otherwise at the nearest public road; for public-domain projects on each side where the project boundary is reached from the road.","evidenceIds":["e3","e4"]},{"text":"Mounting: on a fence, wall or board on a post at the boundary between the site or its access and the public road, parallel to the road, text facing the road, at most two metres high, always legible from the road.","evidenceIds":["e5"]}],"exceptions":[{"text":"No poster is required for projects consisting only of mobile or transportable installations or activities: art. 16, fourth subparagraph, lists their publication without a poster, and the explanatory report says so expressly.","evidenceIds":["e6","e8"]}],"timing":[{"text":"Posted at the latest on the day before the inquiry starts and kept until and including its last day; the start date is reported to the municipality on that date and entered in the Omgevingsloket.","evidenceIds":["e2"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Environmental Permit Government Decree of 27 November 2015 (omgevingsvergunningenbesluit, SHA-256 e59bf004…). Art. 20, §§ 1 and 2 (p-3fe5fa88679354ee7ccc497d, p-811dad4af07d3bea43a88ce4) are outside this batch (they belong to a later assignment) and are cited as the normative text; the batch's own passage is the explanatory report (Verslag aan de Vlaamse Regering, undated Codex item 1283612, p-65e10b08c4ee354c1f1947c2). Whether art. 20 in its version from 23 February 2017 is still the text in force on 9 December 2026 was not verified.","Arts. 16 and 18 (p-5d6a793a0a30eb1b8fd9f09b and p-3969f3eee05d7e7949b87027, versions from 23 February 2017) are cited for the mobile-installation exception and for who provides the notice text; the public-inquiry rules of art. 16 are described in lk-6645c996-0e5a-4644-8094-ac2d6e36945d.","The explanatory report describes the original 2015 text: it says the start and end dates are entered in the Omgevingsloket and does not mention the applicant's declaration to the municipality, which the current § 2 contains. The report is explanation, not law; where it differs, the article governs. The statement on proof in disputes (sworn statements, bailiff reports, dated visual findings) explains art. 19 and is not a duty.","Posting of the permit decision itself (arts. 56 and 59, poster within a set period after receipt of the decision) and of an acknowledged notification (arts. 138 and 139) are separate articles in later research batches and were not researched here.","For Flie: a site record could hold the poster start date, a dated photo taken by the company and the planned end date as the company's own evidence; Flie must not state that posting was compliant or file the declaration with the municipality.","The posting of the poster and the declaration of its start date to the municipality (art. 20, § 2, first paragraph) are kept in one record on purpose: they bind the same applicant in the same art. 20 posting regime for the same inquiry.","LR5 improvement 2026-12-23: the A3-on-A2 statement in the title and the first condition is now given only as the explanatory report's non-binding reading, and the binding requirement as the text of art. 20, § 1 (findings of reviews claude-w25-rev-a and claude-w25-rev-b).","LR5 improvement 2026-12-24: removed from the actor the statement that in practice the building owner is often assisted by a contractor or architect placing the poster; art. 20 names only the applicant (vergunningsaanvrager) and no archived text supports the practice statement (finding f1 of the blind Opus final review claude-w25-rev-b, package lp-8e09609e22f7115d53809a94).","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-02-23","evidenceIds":["e1","e2","e3","e4","e5","e8","e10"],"note":"Start of the archived Codex Vlaanderen version of Arts. 16, 18 and 20 of the Environmental Permit Government Decree of 27 November 2015. The explanatory report that the record also quotes is not law and has no date of its own."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-1605dee7-c12a-4e0d-bc1b-b7da7389de2d

- inputSha256: `7380ac897801bea8450347e18cdf2132f134be9a48864b66b115f871ea730e0a`
- dependencyDigests: `{}`
- passages: flemish-permit-government-decree-2015/p-b5bbc4e943873d6c76e9e1a4 (context), flemish-permit-government-decree-2015/p-f82b7ec03008fe1cb3602f35 (cited), flemish-permit-government-decree-2015/p-1399ee7fdb06c2a3860a0c1b (context), flemish-unnavigable-watercourses-act-1967-12-28/p-047e7d135d255598b84e83cf (context), flemish-unnavigable-watercourses-act-1967-12-28/p-de5c51e0c0605746399fec02 (cited), flemish-unnavigable-watercourses-act-1967-12-28/p-e6f5412354b98af84ee298fa (context), flemish-unnavigable-watercourses-act-1967-12-28/p-7c24e8cfd3e6689c33a18ab4 (context), flemish-unnavigable-watercourses-act-1967-12-28/p-9c8daa3ac5f3a6f4ad658112 (cited), flemish-unnavigable-watercourses-act-1967-12-28/p-da246554e884a341863f179d (context), flemish-permit-government-decree-2015/p-e2b0b9764399c6c94effe22f (context), flemish-permit-government-decree-2015/p-ca4f905921452ab2c51a4dc9 (cited), flemish-permit-government-decree-2015/p-ed25387492a0db7a5762c33f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1605dee7-c12a-4e0d-bc1b-b7da7389de2d","kind":"reference","title":"Flemish Environmental Permit Government Decree 2015, art. 35, § 9, read with § 1 (version from 1 December 2025): in permit applications or appeals concerning permit-requiring urban-development acts (stedenbouwkundige handelingen) or the subdivision of land, the water manager gives advice when an authorisation is required under arts. 12 and 14 of the law of 28 December 1967 on unnavigable watercourses for improvement or modification works on second- and third-category unnavigable watercourses, unless the applicant already holds that authorisation","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-permit-government-decree-2015","passageId":"p-f82b7ec03008fe1cb3602f35","versionId":"1533853","versionStart":"2025-12-01","quote":"§ 9. De waterbeheerder verleent advies als een machtiging vereist is voor werken van verbetering en werken van wijziging aan onbevaarbare waterlopen van tweede en derde categorie conform artikel 12 en artikel 14 van de wet van 28 december 1967 betreffende de onbevaarbare waterlopen, tenzij de vergunningsaanvrager al over een machtiging voor die werken beschikt."},{"id":"e2","sourceId":"flemish-unnavigable-watercourses-act-1967-12-28","passageId":"p-de5c51e0c0605746399fec02","versionId":"1510279","versionStart":"2024-07-20","quote":"§ 1. Andere personen dan de bevoegde waterbeheerder mogen alleen inrichtingswerken of andere werken aan, over of onder de waterloop uitvoeren nadat ze daarvoor een machtiging van de bevoegde waterbeheerder hebben gekregen."},{"id":"e3","sourceId":"flemish-unnavigable-watercourses-act-1967-12-28","passageId":"p-de5c51e0c0605746399fec02","versionId":"1510279","versionStart":"2024-07-20","quote":"Als de bevoegde waterbeheerder een gunstig advies uitbrengt in het kader van de aanvraag van een omgevingsvergunning voor stedenbouwkundige handelingen of voor het verkavelen van gronden, geldt dat als machtiging als de eventuele voorwaarden waarvan het gunstige advies afhankelijk wordt gemaakt, in de vergunning in kwestie worden opgelegd."},{"id":"e4","sourceId":"flemish-unnavigable-watercourses-act-1967-12-28","passageId":"p-9c8daa3ac5f3a6f4ad658112","versionId":"1376425","versionStart":"2019-06-29","quote":"..."},{"id":"e5","sourceId":"flemish-permit-government-decree-2015","passageId":"p-ca4f905921452ab2c51a4dc9","versionId":"1533853","versionStart":"2025-12-01","quote":"§ 1. Over vergunningsaanvragen of beroepen die betrekking hebben op het uitvoeren van vergunningsplichtige stedenbouwkundige handelingen of op het verkavelen van gronden wordt advies verleend door de instanties en in de gevallen vermeld in dit artikel."}],"actor":{"text":"The water manager (waterbeheerder) of the watercourse, as advisory body in the environmental permit procedure.","evidenceIds":["e1"]},"action":{"text":"Gives advice on the permit application or appeal.","evidenceIds":["e1","e5"]},"conditions":[{"text":"Art. 35, § 1 limits the advice cases of art. 35, including § 9, to permit applications or appeals concerning the carrying out of permit-requiring urban-development acts or the subdivision of land; § 9 does not on its own wording cover an application only for operating a classified installation or activity.","evidenceIds":["e5"]},{"text":"Applies when an authorisation under arts. 12 and 14 of the law of 28 December 1967 is required for improvement or modification works on second- or third-category unnavigable watercourses.","evidenceIds":["e1"]},{"text":"In the law of 28 December 1967 as now in force, art. 14 is repealed (shown without text since 29 June 2019) and art. 12, § 1 requires an authorisation of the competent water manager for improvement works or other works on, over or under the watercourse by anyone other than that manager; a favourable advice of the water manager on an application for an environmental permit for urban-development acts or for subdividing land counts as that authorisation if its conditions are imposed in the permit. Art. 35, § 9 still refers to arts. 12 and 14 and to \"werken van verbetering en werken van wijziging\", wording that no longer matches art. 12.","evidenceIds":["e2","e3","e4"]}],"exceptions":[{"text":"No advice under this paragraph if the applicant already holds an authorisation for those works.","evidenceIds":["e1"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Flemish Government decree of 27 November 2015 implementing the Environmental Permit Decree of 25 April 2014 (SHA-256 e59bf004…); art. 35 is shown in its version from 1 December 2025. Whether that text is still the version in force on 9 December 2026, and any later amendment, was not verified.","Arts. 1, 2, 12, 14 and 19 of the law of 28 December 1967 were read in the Codex Vlaanderen copy (flemish-unnavigable-watercourses-act-1967-12-28); art. 14 is shown as \"...\" and the Codex table of contents heads its chapter as repealed by the decree of 26 April 2019, art. 13, from 29 June 2019; the authorisation duty itself is set out in lk-76bd7e3a-4248-47d2-8ec3-4581a917598c. Whether art. 35, § 9, with its outdated reference, covers every work that needs an authorisation under art. 12, § 1 is not settled by the saved texts. The classification of a given watercourse was not checked; the other paragraphs of art. 35 (§§ 6-8, 10-14) were not read.","LR5 improvement 2026-12-23: two blind Opus initial reviews of package lp-76ebe38e3b498343bdcee9c0 (claude-w25-rev-a and claude-w25-rev-b) and the overlapping package lp-6a98f951f92a63f3366e6dcf found that the record stated the advice case for every permit application. Added art. 35, § 1 (e5): the advice cases of art. 35 concern applications or appeals for permit-requiring urban-development acts or the subdivision of land; title, action and conditions now carry that scope, appeals included, and the description of art. 12, § 1, third subparagraph, again names environmental permits for urban-development acts or subdividing land. Art. 35, § 1 was read only in the version from 1 December 2025 shown in the archive.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-12-01","evidenceIds":["e1","e5"],"note":"Start of the archived Codex Vlaanderen version of Art. 35 of the Environmental Permit Government Decree of 27 November 2015, the latest start among the quoted passages. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-2ddfadb2-0573-4b76-adda-4fe084915f44

- inputSha256: `fa4822ab864498ca957176d10f6a911e9b05de4582c4c92c247a9feae52a0d14`
- dependencyDigests: `{}`
- passages: flemish-permit-government-decree-2015/p-65f9fb143ed84aa3c02057bb (context), flemish-permit-government-decree-2015/p-9b3ae135b61a203066f323f7 (cited), flemish-permit-government-decree-2015/p-d76c3121494b946f84900ce7 (context), dangerous-mixtures-royal-decree-1993-01-11/p-24f469d5646dea0809b2b28c (context), dangerous-mixtures-royal-decree-1993-01-11/p-6c6f8dcdbdf738d15bd34070 (cited), dangerous-mixtures-royal-decree-1993-01-11/p-4b1d40b5cec457e51411550d (context), dangerous-mixtures-royal-decree-1993-01-11/p-1aad9c5ee7160478910e8521 (context), dangerous-mixtures-royal-decree-1993-01-11/p-adb8c976c0bc35340c762255 (cited), dangerous-mixtures-royal-decree-1993-01-11/p-b81458d13cd128fab4ef5a90 (context), reach-clp-implementation-royal-decree-2010-02-11/p-76e0128e0bb3827c8ff8d6dd (context), reach-clp-implementation-royal-decree-2010-02-11/p-510a78d6f7f6e0a6d35790d3 (cited), reach-clp-implementation-royal-decree-2010-02-11/p-3c9390a0ab5bf531d6b14aac (context), reach-clp-implementation-royal-decree-2010-02-11/p-efb2a35bff75b00bebf2845d (context), reach-clp-implementation-royal-decree-2010-02-11/p-2a1ce330c2735f9ef5900774 (cited), reach-clp-implementation-royal-decree-2010-02-11/p-e3241fdf01ea802bdc593ec2 (context), eu-clp-regulation-1272-2008/p-01117a3835d78b13debedc44 (context), eu-clp-regulation-1272-2008/p-84cb9aff4dccf35bf40ed49b (cited), eu-clp-regulation-1272-2008/p-a9868fb69f7516fdea69d605 (cited), eu-clp-regulation-1272-2008/p-999d4913b9797b9ff332b9ae (context), eu-clp-regulation-1272-2008/p-8e8b133d626665d0406ae3b0 (context), eu-clp-regulation-1272-2008/p-61cd2a31e9b52b3136954791 (cited), eu-clp-regulation-1272-2008/p-d96e06a8aeaa6bdf07a449d1 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2ddfadb2-0573-4b76-adda-4fe084915f44","kind":"threshold","title":"Flemish Environmental Permit Government Decree 2015, art. 35, § 17 (version from 1 December 2025): the ASTRID safety commission is asked for advice, and may give it, on permit applications for publicly accessible building and infrastructure works expecting more than 150 people, works with an underground space larger than 25 m² that is publicly accessible or stores dangerous substances or preparations, and building and infrastructure works with a ground area of more than 2,500 m²","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-permit-government-decree-2015","passageId":"p-9b3ae135b61a203066f323f7","versionId":"1533853","versionStart":"2025-12-01","quote":"§ 17. De ASTRID-veiligheidscommissie, bedoeld in het koninklijk besluit van 25 juli 2008 tot vaststelling van de nadere regels voor de samenstelling en de werking van de ASTRID-veiligheidscommissie en tot precisering van de opdrachten daarvan, wordt om advies verzocht en kan advies verlenen als het voorwerp van de vergunningsaanvraag betrekking heeft op :"},{"id":"e2","sourceId":"flemish-permit-government-decree-2015","passageId":"p-9b3ae135b61a203066f323f7","versionId":"1533853","versionStart":"2025-12-01","quote":"1° voor publiek toegankelijke bouw- en infrastructuurwerken waar, omwille van de dagelijkse activiteiten of bijzondere evenementen die er plaats vinden, een toeloop van meer dan 150 mensen te verwachten valt;"},{"id":"e3","sourceId":"flemish-permit-government-decree-2015","passageId":"p-9b3ae135b61a203066f323f7","versionId":"1533853","versionStart":"2025-12-01","quote":"2° bouw- en infrastructuurwerken die beschikken over een ondergrondse ruimte, groter dan 25 m2, die voor het publiek toegankelijk is of waarin gevaarlijke stoffen of preparaten in de zin van artikel 1, § 2, van het koninklijk besluit van 11 januari 1993 tot regeling van de indeling, de verpakking en het kenmerken van gevaarlijke mengsels met het oog op het op de markt brengen of het gebruik ervan opgeslagen zijn;"},{"id":"e4","sourceId":"flemish-permit-government-decree-2015","passageId":"p-9b3ae135b61a203066f323f7","versionId":"1533853","versionStart":"2025-12-01","quote":"3° bouw- en infrastructuurwerken die al dan niet toegankelijk zijn voor het publiek waarvan de grondoppervlakte meer dan 2.500 m2 bedraagt."},{"id":"e5","sourceId":"dangerous-mixtures-royal-decree-1993-01-11","passageId":"p-6c6f8dcdbdf738d15bd34070","quote":"(NOTA : opgeheven bij KB 2010-02-11/11, art. 27, 012; Inwerkingtreding : 01-06-2015)"},{"id":"e6","sourceId":"dangerous-mixtures-royal-decree-1993-01-11","passageId":"p-adb8c976c0bc35340c762255","quote":"2. \" Gevaarlijk \" in de zin van dit besluit zijn de volgende stoffen en [3 mengsels]3 :"},{"id":"e7","sourceId":"reach-clp-implementation-royal-decree-2010-02-11","passageId":"p-510a78d6f7f6e0a6d35790d3","quote":"Art. 27. Hetzelfde besluit wordt opgeheven op 1 juni 2015."},{"id":"e8","sourceId":"reach-clp-implementation-royal-decree-2010-02-11","passageId":"p-2a1ce330c2735f9ef5900774","quote":"Dit besluit heeft als doel de implementatie in Belgisch recht van de artikelen 31, 139 en 140 van de Verordening (EG) nr. 1907/2006"},{"id":"e9","sourceId":"reach-clp-implementation-royal-decree-2010-02-11","passageId":"p-2a1ce330c2735f9ef5900774","quote":"en van de artikelen 45, 55, 56 en 60 van de Verordening (EG) nr. 1272/2008"},{"id":"e10","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-84cb9aff4dccf35bf40ed49b","quote":"Richtlijn 67/548/EEG en Richtlijn 1999/45/EG worden met ingang van 1 juni 2015 ingetrokken."},{"id":"e11","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-a9868fb69f7516fdea69d605","quote":"Tot 1 juni 2015 worden mengsels ingedeeld, geëtiketteerd en verpakt overeenkomstig Richtlijn 1999/45/EG."},{"id":"e12","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-61cd2a31e9b52b3136954791","quote":"Een stof of mengsel waarvoor de criteria voor fysische gevaren, gezondheidsgevaren of milieugevaren van de delen 2 tot en met 5 van bijlage I vervuld zijn, is gevaarlijk"}],"actor":{"text":"The ASTRID safety commission referred to in the royal decree of 25 July 2008, as advisory body in the environmental permit procedure.","evidenceIds":["e1"]},"action":{"text":"Is asked for advice and may give advice on permit applications for the listed building and infrastructure works.","evidenceIds":["e1"]},"conditions":[{"text":"The \"dangerous substances or preparations within the meaning of art. 1, § 2\" of the royal decree of 11 January 1993 are the substances and mixtures that article lists as dangerous (explosive, oxidising, flammable, toxic, harmful, corrosive, irritant, sensitising, carcinogenic, mutagenic, toxic for reproduction and dangerous for the environment). That royal decree was repealed with effect from 1 June 2015, so § 17 refers to a repealed text.","evidenceIds":["e5","e6"]},{"text":"The repeal is art. 27 of the royal decree of 11 February 2010, which by its art. 1 implements articles of Regulations (EC) No 1907/2006 (REACH) and No 1272/2008 (CLP) and puts no Belgian classification list in place of the 1993 decree. The CLP Regulation repealed Directive 1999/45/EC from 1 June 2015, after which mixtures are no longer classified under that directive, and its art. 3 calls a substance or mixture that meets the criteria of annex I, parts 2 to 5, hazardous. No saved text says that § 17 now refers to the CLP classification.","evidenceIds":["e7","e8","e9","e10","e11","e12"]}],"quantities":[{"text":"Publicly accessible building or infrastructure works with an expected influx of more than 150 people (daily activities or special events).","evidenceIds":["e2"]},{"text":"Works with an underground space larger than 25 m² that is publicly accessible or stores dangerous substances or preparations.","evidenceIds":["e3"]},{"text":"Building or infrastructure works with a ground area of more than 2,500 m², publicly accessible or not.","evidenceIds":["e4"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Flemish Government decree of 27 November 2015 implementing the Environmental Permit Decree of 25 April 2014 (SHA-256 e59bf004…); art. 35 is shown in its version from 1 December 2025. Whether that text is still the version in force on 9 December 2026, and any later amendment, was not verified.","What the ASTRID commission may require (for example indoor radio coverage) is not stated in this paragraph and was not checked. The three criteria of § 17, with the same reference to art. 1, § 2 of the royal decree of 11 January 1993, repeat the definition of 'grote bouw- en infrastructuurwerken' for art. 22 of the Act of 8 June 1998 in art. 1, § 2 of the federal royal decree of 15 December 2013 (astrid-coverage-criteria-royal-decree-2013-12-15, archived, p-dbcef822b7fc835adab00540). The federal referral of such applications to the safety commission under the royal decree of 25 July 2008 (archived) is described in lk-5dd3dd5d-e394-43bc-8d68-1b5a85ba19c1; that decree was not re-read here.","The royal decree of 11 January 1993 was read in its last Justel consolidation (dangerous-mixtures-royal-decree-1993-01-11, updated to 3 April 2014), which notes its repeal by the royal decree of 11 February 2010, art. 27, from 1 June 2015. The repealing royal decree (reach-clp-implementation-royal-decree-2010-02-11, Justel, all 30 articles read) and the CLP Regulation (eu-clp-regulation-1272-2008, consolidated to 1 July 2026, arts. 3, 60 and 61 read) are archived. Justel names the repealing decree only; no Belgian successor to the 1993 classification was found. Reading § 17 as a reference to the CLP hazard classes would be an interpretation that no saved text states, so how § 17 reads after the repeal stays open; it binds an advisory body and changes nothing in Flie's behaviour.","LR5 improvement 2026-12-23: the note that the royal decrees referred to were not read is replaced: § 17 repeats art. 1, § 2 of the archived royal decree of 15 December 2013, and the federal referral duty is linked (finding of review claude-w25-rev-b).","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-12-01","evidenceIds":["e1","e2","e3","e4"],"note":"Start of the archived Codex Vlaanderen version of Art. 35 of the Environmental Permit Government Decree of 27 November 2015. The federal and EU texts on dangerous substances that the record explains date from before. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-3f9e418e-779b-4035-9e8a-0bb0de7d9426

- inputSha256: `45de461916a9a53fe40fa481b1e7b9f2fccae4f9ba6152f2c9b64233bf56cd87`
- dependencyDigests: `{}`
- passages: flemish-permit-government-decree-2015/p-49140de76a0eb576114d7cfe (context), flemish-permit-government-decree-2015/p-ab1456ab2f9d0acc6f1f116d (cited), flemish-permit-government-decree-2015/p-34daacbefac5f66ac4e0bfd0 (cited), flemish-permit-government-decree-2015/p-695c7afd66b9b0dd91580af5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3f9e418e-779b-4035-9e8a-0bb0de7d9426","kind":"obligation","title":"Flemish Environmental Permit Government Decree 2015, arts. 55 and 56 (versions from 23 February 2017): an express or tacit decision on an environmental permit is published by, where applicable, a poster at the place of the project (art. 59), publication on the website of the municipality where the project will be carried out (art. 60), where applicable a daily or weekly newspaper (art. 61), where applicable individual notice (art. 62) and analogue or digital inspection of the decision at that municipality's town hall (art. 63); by way of derogation, a decision on a project, or a change to a project, consisting exclusively of mobile or movable installations or activities is published by, where applicable, a poster at the town hall (one municipality) or the provincial house (supra-municipal projects), publication on the competent authority's website, which counts as the posting referred to in arts. 35, first paragraph, 49, first paragraph, and 54, 3°, of the decree of 25 April 2014, where applicable a newspaper and individual notice, and inspection at that town hall or provincial house","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-permit-government-decree-2015","passageId":"p-ab1456ab2f9d0acc6f1f116d","versionId":"1283671","versionStart":"2017-02-23","quote":"Tenzij het uitdrukkelijk anders is bepaald, wordt in deze afdeling verstaan onder beslissing : een uitdrukkelijke of stilzwijgende beslissing over een vergunningsaanvraag."},{"id":"e2","sourceId":"flemish-permit-government-decree-2015","passageId":"p-34daacbefac5f66ac4e0bfd0","versionId":"1283672","versionStart":"2017-02-23","quote":"De beslissing over een omgevingsvergunning wordt bekendgemaakt door :\n1° in voorkomend geval, de aanplakking van een affiche op de plaats waar het voorwerp van de vergunningsaanvraag uitgevoerd zal worden, conform artikel 59;\n2° de publicatie op de website van de gemeente waar het voorwerp van de vergunningsaanvraag uitgevoerd zal worden, conform artikel 60;\n3° in voorkomend geval, de publicatie in een dag- of weekblad, conform artikel 61;\n4° in voorkomend geval, de individuele kennisgeving, conform artikel 62;\n5° de analoge of digitale terinzagelegging van de beslissing in het gemeentehuis van de gemeente waar het voorwerp van de vergunningsaanvraag uitgevoerd zal worden, conform artikel 63."},{"id":"e3","sourceId":"flemish-permit-government-decree-2015","passageId":"p-34daacbefac5f66ac4e0bfd0","versionId":"1283672","versionStart":"2017-02-23","quote":"In afwijking van het eerste lid wordt een beslissing over vergunningsaanvragen voor projecten of voor veranderingen aan projecten die uitsluitend mobiele of verplaatsbare inrichtingen of activiteiten omvatten, bekendgemaakt door :\n1° in voorkomend geval, de aanplakking van een affiche aan :\na) het gemeentehuis van de gemeente waar het voorwerp van de vergunningsaanvraag uitgevoerd zal worden in geval van mobiele of verplaatsbare inrichtingen of activiteiten in één gemeente, conform artikel 59 van dit besluit;\nb) het provinciehuis van de provincie of provincies waar het voorwerp van de vergunningsaanvraag voor bovengemeentelijke mobiele of verplaatsbare projecten uitgevoerd zal worden, conform artikel 59 van dit besluit;\n2° de publicatie op de website van de bevoegde overheid, conform artikel 60 van dit besluit. Die publicatie geldt als aanplakking, als vermeld in artikel 35, eerste lid, artikel 49, eerste lid, en artikel 54, 3°, van het decreet van 25 april 2014;\n3° in voorkomend geval, de publicatie in een dag- of weekblad, conform artikel 61 van dit besluit;\n4° in voorkomend geval, de individuele kennisgeving, conform artikel 62 van dit besluit;\n5° de analoge of digitale terinzagelegging van de beslissing in :\na) het gemeentehuis van de gemeente waar het voorwerp van de vergunningsaanvraag uitgevoerd zal worden in geval van mobiele of verplaatsbare inrichtingen of activiteiten in één gemeente, conform artikel 63 van dit besluit;\nb) het provinciehuis van de provincie of provincies waar het voorwerp van de vergunningsaanvraag voor bovengemeentelijke mobiele of verplaatsbare projecten uitgevoerd zal worden, conform artikel 63 van dit besluit."}],"actor":{"text":"Art. 56 is worded passively and names no actor; the articles it refers to (arts. 59 to 63) say who carries out each form of publication.","evidenceIds":["e2","e3"]},"action":{"text":"The decision is published through the listed forms of publication; those introduced by 'in voorkomend geval' (where applicable) only where they apply.","evidenceIds":["e2","e3"]},"conditions":[{"text":"'Decision' in this section means, unless expressly provided otherwise, an express or a tacit decision on a permit application (art. 55).","evidenceIds":["e1"]}],"exceptions":[{"text":"Art. 56, second paragraph: by way of derogation from the first paragraph, a decision on an application for a project, or a change to a project, consisting exclusively of mobile or movable installations or activities is published by: where applicable, a poster at the town hall of the municipality where it will be carried out (mobile or movable installations or activities in one municipality) or at the provincial house of the province or provinces concerned (supra-municipal mobile or movable projects), in accordance with art. 59; publication on the website of the competent authority (art. 60), which counts as the posting referred to in arts. 35, first paragraph, 49, first paragraph, and 54, 3°, of the decree of 25 April 2014; where applicable, a newspaper (art. 61) and individual notice (art. 62); and inspection of the decision at that town hall or provincial house (art. 63).","evidenceIds":["e3"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Flemish Government decree of 27 November 2015 implementing the Environmental Permit Decree of 25 April 2014 (SHA-256 e59bf004…); arts. 55 and 56 are shown in a single version each, from 23 February 2017 with no end date, and the copy lists no future article version. Any amendment after the copy was taken was not verified.","Art. 57 (the municipality provides the text used for the publication of art. 56, first paragraph, 1° to 3°, and second paragraph, 1° to 3°, with its minimum content), art. 60 (website publication by the municipality or, for supra-municipal mobile or movable projects, by the competent authority) and art. 63 (inspection) were read and are not quoted; arts. 61 and 62 were not read for this record. The applicant's poster duty of art. 59 is stated in lk-795e0b5b-5484-4db8-9478-0dfd59ddb284 and the rule on disputes about the publication of art. 58 in lk-81eb4f8e-b5d3-46e1-a693-4e5b3dd2b391.","The legal consequences of late or defective publication (for example for appeal periods under the decree of 25 April 2014) were not examined.","LR5 improvement 2026-12-23: split from the compound record lk-38c37932-d611-4c88-b6bf-24869964fa10 after the FINAL_REVIEW ATOMICITY findings of claude-w25-rev-a and claude-w25-rev-b (package lp-d85915f1d03953e2e9375b71); this record states arts. 55 and 56 (how a decision is published, with the second-paragraph derogation for exclusively mobile or movable projects). Quotations taken over from the original and re-checked against the archived text. The original keeps its text and history.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-38c37932-d611-4c88-b6bf-24869964fa10","evidenceIds":["e2"],"note":"Atomic successor: arts. 55 and 56 (forms of publication of a decision, with the derogation for exclusively mobile or movable projects)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-02-23","evidenceIds":["e1","e2","e3"],"note":"Start of the archived Codex Vlaanderen version of Arts. 55 and 56 of the Environmental Permit Government Decree of 27 November 2015. The articles to which Art. 56 refers (59 to 63) are not quoted and may have later versions."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-78d679ee-5d26-4dcc-a22a-b043401cb703

- inputSha256: `a51987c4c9ce5b5d1cd5dea67cfa1b9f1d5d4e3e7c6d6de7f38471a224c05480`
- dependencyDigests: `{"lk-16f9c461-c017-4f9c-95de-f48eee389a6e": "5114024e92a94ffba1d6777861b51a91cbd184753256fc944ba6c15de67fc326"}`
- passages: flemish-permit-government-decree-2015/p-b033d1d21b53676655cc739a (context), flemish-permit-government-decree-2015/p-e66cd6e0167741ef6015116b (cited), flemish-permit-government-decree-2015/p-e39d50677352962150c226ee (context), flemish-permit-government-decree-2015/p-8349a9db556a545c61a388ae (context), flemish-permit-government-decree-2015/p-5701eba84a2f7c2c8cbd1188 (cited), flemish-permit-government-decree-2015/p-432c1e8ea46fc1ea03c6928a (context), flemish-permit-government-decree-2015/p-210d1e485da16de9934cc604 (context), flemish-permit-government-decree-2015/p-c9e3c6766e6d8eddb339fbed (cited), flemish-permit-government-decree-2015/p-aaaf6ce63de61d159d3d2665 (cited), flemish-permit-government-decree-2015/p-a2f9df86f592152890c7f7ef (context), flemish-permit-government-decree-2015/p-fbd9b40a36d01bb02e624818 (context), flemish-permit-government-decree-2015/p-b3f44cc1262a6736cc25673b (cited), flemish-permit-government-decree-2015/p-bc73f0c32978fcf91bbbb400 (context), flemish-permit-government-decree-2015/p-08a1942f94bed31313618495 (context), flemish-permit-government-decree-2015/p-825fd0b2601c75e4fd8f2f5d (cited), flemish-permit-government-decree-2015/p-b6677041dea1428e79672609 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-78d679ee-5d26-4dcc-a22a-b043401cb703","kind":"obligation","title":"Flemish Environmental Permit Government Decree 2015, art. 97, § 1 (version from 23 October 2020) and annex 4 (form OV-04-191001, version from 24 September 2021): the operator to whom an environmental permit for the operation of a classified installation or activity is transferred notifies the transfer before it takes place, by secure delivery, to the authority competent for the project before the transfer, using the annex 4 form and the addenda it designates; the form covers the transfer of an environmental licence or of such a permit, states that a mere change of the operator's name is not a transfer and need not be notified, has signature parts for the previous and the new operator, and requires the structured fields the omgevingsloket offers to be filled in","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-permit-government-decree-2015","passageId":"p-e66cd6e0167741ef6015116b","versionId":"1433962","versionStart":"2021-09-24","quote":"Melding van de overdracht van een vergunning voor de exploitatie van een ingedeelde inrichting of activiteit"},{"id":"e2","sourceId":"flemish-permit-government-decree-2015","passageId":"p-e66cd6e0167741ef6015116b","versionId":"1433962","versionStart":"2021-09-24","quote":"U kunt met dit formulier een melding indienen van:\n- de overdracht van een milieuvergunning;\n- de overdracht van een omgevingsvergunning voor de exploitatie van een ingedeelde inrichting of activiteit.\nEen loutere naamsverandering van een exploitant is geen overdracht en moet dus niet gemeld worden."},{"id":"e3","sourceId":"flemish-permit-government-decree-2015","passageId":"p-e66cd6e0167741ef6015116b","versionId":"1433962","versionStart":"2021-09-24","quote":"Als het omgevingsloket bij specifieke vragen alleen de mogelijkheid biedt om gestructureerde velden in te vullen, bent u verplicht die velden in te vullen. U mag die informatie niet elders opladen."},{"id":"e4","sourceId":"flemish-permit-government-decree-2015","passageId":"p-5701eba84a2f7c2c8cbd1188","versionId":"1433962","versionStart":"2021-09-24","quote":"Als er een dossiertaks betaald moet worden, voegt u het betalingsbewijs als bijlage F2 bij dit formulier."},{"id":"e5","sourceId":"flemish-permit-government-decree-2015","passageId":"p-e66cd6e0167741ef6015116b","versionId":"1433962","versionStart":"2021-09-24","quote":"OV-04-191001"},{"id":"e6","sourceId":"flemish-permit-government-decree-2015","passageId":"p-c9e3c6766e6d8eddb339fbed","versionId":"1433962","versionStart":"2021-09-24","quote":"7. Ondertekening door de vorige exploitant"},{"id":"e7","sourceId":"flemish-permit-government-decree-2015","passageId":"p-aaaf6ce63de61d159d3d2665","versionId":"1433962","versionStart":"2021-09-24","quote":"8. Ondertekening door de nieuwe exploitant"},{"id":"e8","sourceId":"flemish-permit-government-decree-2015","passageId":"p-b3f44cc1262a6736cc25673b","versionId":"1406298","versionStart":"2020-10-23","quote":"§ 1. De overdracht van een omgevingsvergunning wat betreft de exploitatie van een ingedeelde inrichting of activiteit, vermeld in artikel 79 van het decreet van 25 april 2014, wordt door de exploitant aan wie de omgevingsvergunning wordt overgedragen, voorafgaand aan de overdracht met een beveiligde zending gemeld aan de overheid die bevoegd is voor het project vóór de overdracht conform artikel 15 van het decreet van 25 april 2014.\nDe exploitant gebruikt hiertoe :\n1° het formulier, opgenomen in bijlage 4, die bij dit besluit is gevoegd;\n2° de in het formulier aangewezen addenda uit de addenda-bibliotheek die is opgenomen in bijlage 2, die bij dit besluit is gevoegd.\nDe melding omvat de gegevens die als verplicht in te vullen of bij te voegen voorgeschreven zijn in het formulier en de desbetreffende addenda."},{"id":"e9","sourceId":"flemish-permit-government-decree-2015","passageId":"p-825fd0b2601c75e4fd8f2f5d","versionId":"1313489","versionStart":"2017-04-01","quote":"De elektronische gegevensuitwisseling via het omgevingsloket of het uitwisselingsplatform wordt beschouwd als een beveiligde zending als vermeld in artikel 2, eerste lid, 2°, c), van het decreet van 25 april 2014, op voorwaarde dat de gegevensuitwisseling verloopt conform deze titel."}],"actor":{"text":"The operator to whom the permit is transferred notifies the transfer (art. 97, § 1); the form has signature parts for the previous and for the new operator.","evidenceIds":["e8","e6","e7"]},"action":{"text":"Notifies the transfer, before it takes place, to the authority competent for the project before the transfer, using form OV-04-191001 (annex 4) and the addenda the form designates, with the data the form marks as mandatory, and fills in the structured fields the omgevingsloket offers.","evidenceIds":["e8","e1","e5","e2","e3"]},"conditions":[{"text":"If a file fee (dossiertaks) is due, proof of payment is attached as annex F2.","evidenceIds":["e4"]},{"text":"Electronic data exchange via the omgevingsloket or the exchange platform counts as a secure delivery if the exchange follows the title of the decree that contains art. 152.","evidenceIds":["e9"]}],"exceptions":[{"text":"The form's explanatory text states that a mere change of the operator's name is not a transfer and need not be notified.","evidenceIds":["e2"]}],"timing":[{"text":"Before the transfer (voorafgaand aan de overdracht).","evidenceIds":["e8"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Flemish Government decree of 27 November 2015 implementing the Environmental Permit Decree of 25 April 2014 (SHA-256 e59bf004…); annex 4 (form OV-04-191001) is shown in its version from 24 September 2021. Whether that text is still the version in force on 9 December 2026, and any later amendment, was not verified.","Art. 97, § 1 was read in its version from 23 October 2020; it implements art. 79 of the decree of 25 April 2014 (lk-16f9c461-c017-4f9c-95de-f48eee389a6e). Art. 97, § 1 says secure delivery, while art. 153/1 (version from 3 November 2020) requires notifications to be filed digitally and art. 147, 7°, names the notification procedure of arts. 97 and 98 among the procedures on the exchange platform; art. 152 (version from 1 April 2017) deems electronic data exchange via the omgevingsloket or the exchange platform a secure delivery within art. 2, first paragraph, 2°, c), of the decree of 25 April 2014, on condition that the exchange follows the title of the decree that contains art. 152 (e9). Whether art. 153/1 applies to transfer notifications is not settled here. The effect of the notification and whether a dossier fee is due were not checked.","The statement about name changes and the structured-fields instruction are the form's explanatory text; how the name-change statement applies to a change of legal form, merger or sale of a business was not examined.","LR5 improvement 2026-12-23: the actor and timing now follow art. 97, § 1 (the transferee operator notifies before the transfer, to the authority competent before it) instead of being inferred from the form's two signature parts, after the INITIAL_REVIEW findings of claude-w25-rev-a, claude-w25-rev-b and chatgpt-20261220-1724-lr7c-f93b; the name-change statement and structured-fields instruction are labelled as form text.","LR5 improvement 2026-12-23: kind changed from reference to obligation, since the record states the transferee operator's notification duty of art. 97, § 1; art. 152 (omgevingsloket exchange counts as secure delivery) is now quoted; after the FINAL_REVIEW findings of claude-w25-rev-a and claude-w25-rev-b.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"DEPENDS_ON","target":"lk-16f9c461-c017-4f9c-95de-f48eee389a6e","evidenceIds":["e8"],"note":"Art. 97, § 1 governs the notification of the transfer 'vermeld in artikel 79 van het decreet van 25 april 2014', recorded in the target."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-09-24","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"],"note":"Start of the archived Codex Vlaanderen version of annex 4 (form OV-04-191001) of the Environmental Permit Government Decree of 27 November 2015, the latest start among the quoted passages. The duty to notify in Art. 97 § 1 is archived in a version from 23 October 2020. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-df114c37-b377-43d3-bdb6-b4d0b20cbf08

- inputSha256: `68f1d2a35574339059f4f27f1691a6436b4f125ccc4b2b4ff0c4f9f6c4010489`
- dependencyDigests: `{}`
- passages: flemish-permit-government-decree-2015/p-2049b53d8cd3f5477dfc1d31 (context), flemish-permit-government-decree-2015/p-05e9afb5583136f27dcc912b (cited), flemish-permit-government-decree-2015/p-550ecbbf195299025ac43477 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-df114c37-b377-43d3-bdb6-b4d0b20cbf08","kind":"obligation","title":"Omgevingsvergunningsbesluit annex 2, addendum B25 'Hemelwater en oppervlaktewater', question 1 (version from 1 December 2025): the applicant or notifier states whether the project lies in a flood-prone area (which can be checked on www.waterinfo.be/informatieplicht) and, if it does, gives reasons for how this has been taken into account; the form names flood-safe building and the use of adapted machines and storage locations as possible measures","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-permit-government-decree-2015","passageId":"p-05e9afb5583136f27dcc912b","versionId":"1534814","versionStart":"2025-12-01","quote":"1 Ligt het project in een overstromingsgevoelig gebied?\nU kunt dit nagaan op www.waterinfo.be/informatieplicht.\nja. Motiveer op welke wijze daarmee rekening is gehouden.\nMogelijke maatregelen zijn overstromingsveilig bouwen en het gebruiken van aangepaste machines en opslaglocaties."}],"actor":{"text":"Applicant or notifier who fills in addendum B25 of the application or notification form.","evidenceIds":["e1"]},"action":{"text":"Answers whether the project lies in a flood-prone area and, if it does, states how this has been taken into account.","evidenceIds":["e1"]},"conditions":[{"text":"The motivation is required where the answer is that the project lies in a flood-prone area ('ja').","evidenceIds":["e1"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Flemish Government decree of 27 November 2015 implementing the Environmental Permit Decree (Omgevingsvergunningsbesluit, SHA-256 e59bf004…); the quoted text is addendum B25 of annex 2 (the application or notification form and its addenda), version 1534814 from 1 December 2025, which has no end date in the archive. The archive also holds a version of annex 2 from 3 November 2026 (1552757) with other addenda (B30 to E12); its addendum E3 refers to 'addendum B25 Water'. Addendum B25 itself appears only in the version from 1 December 2025, so whether its wording or name changed from 3 November 2026 is not established from the archive.","The quoted text is part of an official form and its addenda; it states what an application or notification must contain and summarises other rules. The underlying obligations sit in the Environmental Permit Decree, VLAREM, the notification and exemption decrees and other instruments that were not checked here.","When addendum B25 must be added to an application or notification is set elsewhere in the forms and was not researched for this record.","The form names flood-safe building and adapted machines and storage locations only as possible measures; it does not set which measures are required.","The watercourse-works question of the same addendum (question 2) is in lk-e267535d-a04f-495d-ba5d-e034ea0974c0.","For Flie, a site flag 'flood-prone area' could remind the office of the measures the client stated in its application; Flie must not decide whether a site lies in a flood-prone area.","LR5 improvement 2026-12-23: split from the compound record lk-8a055ea1-2ee8-48ae-8c96-f060c69b3ba8, which blind Opus final reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-8b87a5b6375810d5dfcfca4e) found joined two form questions with different triggers; this record states question 1 (flood-prone area). The version note on annex 2 follows claude-w25-rev-b. Quotations re-checked against the archived Codex text. The original keeps its text and history.","Research proposition, not validated, not legal advice and not an executable rule; it does not establish that a company, site, installation or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-8a055ea1-2ee8-48ae-8c96-f060c69b3ba8","evidenceIds":["e1"],"note":"Atomic successor of the compound addendum B25 record: question 1 (flood-prone area)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-12-01","evidenceIds":["e1"],"note":"Start of the archived Codex Vlaanderen version of annex 2 of the Environmental Permit Government Decree of 27 November 2015, which holds addendum B25. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-e1e73c04-7d98-49ed-b19f-a2a910cde4a9

- inputSha256: `bbc5b5a631ee4e9a009649d4dfc51021a42021de1ae4a465d6469ceaab581ca4`
- dependencyDigests: `{}`
- passages: flemish-permit-government-decree-2015/p-e2b0b9764399c6c94effe22f (context), flemish-permit-government-decree-2015/p-ca4f905921452ab2c51a4dc9 (cited), flemish-permit-government-decree-2015/p-ed25387492a0db7a5762c33f (context), flemish-permit-government-decree-2015/p-2b681742a2407e5906a34ac3 (cited), flemish-permit-government-decree-2015/p-e499fb7844a1d9e1358d3ab5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e1e73c04-7d98-49ed-b19f-a2a910cde4a9","kind":"reference","title":"Flemish Environmental Permit Government Decree 2015, art. 35, § 3, with § 1 (version from 1 December 2025): on permit applications or appeals concerning permit-bound urban-development acts or the parcelling of land, the Flemish heritage agency gives advice where the application concerns land in a provisionally or definitively protected archaeological site, monument, cultural-historical landscape or town or village view (including transition zones), parcels in heritage landscapes in the listed cases, or goods on the world heritage list and parcels in its buffer zone (within 100 m, or beyond 100 m where the construction has or reaches a height of more than 15 m); where an appeal raises grounds about that advice or its handling in first instance, the Flemish Heritage Commission gives the advice instead","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-permit-government-decree-2015","passageId":"p-ca4f905921452ab2c51a4dc9","versionId":"1533853","versionStart":"2025-12-01","quote":"§ 1. Over vergunningsaanvragen of beroepen die betrekking hebben op het uitvoeren van vergunningsplichtige stedenbouwkundige handelingen of op het verkavelen van gronden wordt advies verleend door de instanties en in de gevallen vermeld in dit artikel."},{"id":"e2","sourceId":"flemish-permit-government-decree-2015","passageId":"p-2b681742a2407e5906a34ac3","versionId":"1533853","versionStart":"2025-12-01","quote":"§ 3. Het agentschap van het beleidsdomein Omgeving dat belast is met de uitvoering van het beleid inzake onroerend erfgoed verleent advies als het voorwerp van de vergunningsaanvraag betrekking heeft op :\n1° gronden die liggen in een voorlopig of definitief beschermde archeologische site, een voorlopig of definitief beschermd monument, een voorlopig of definitief beschermd cultuurhistorisch landschap of een voorlopig of definitief beschermd stads- of dorpsgezicht, in voorkomend geval met inbegrip van de overgangszones, vermeld in het Onroerenderfgoeddecreet van 12 juli 2013;"},{"id":"e3","sourceId":"flemish-permit-government-decree-2015","passageId":"p-2b681742a2407e5906a34ac3","versionId":"1533853","versionStart":"2025-12-01","quote":"2° percelen in erfgoedlandschappen in de volgende gevallen :\na) bij percelen in gemengd openruimtegebied met cultuurhistorische waarde;\nb) bij het optrekken of plaatsen van een constructie in agrarisch gebied in de ruime zin of in ruimtelijk kwetsbaar gebied;\nc) bij aanmerkelijke reliëfwijzigingen, het aanleggen of wijzigen van recreatieve terreinen of het gewoonlijk gebruiken, aanleggen of inrichten van een grond als vermeld in artikel 4.2.1, 5°, van de VCRO;"},{"id":"e4","sourceId":"flemish-permit-government-decree-2015","passageId":"p-2b681742a2407e5906a34ac3","versionId":"1533853","versionStart":"2025-12-01","quote":"3° goederen die erkend zijn als werelderfgoed of die in de bufferzone van het werelderfgoed liggen conform artikel 11 van de overeenkomst inzake de bescherming van het cultureel en natuurlijk erfgoed van de wereld, opgemaakt in Parijs op 16 november 1972, in de volgende gevallen :\na) als de goederen voorkomen op de lijst van het werelderfgoed;\nb) als de percelen in de bufferzone, zoals goedgekeurd door het UNESCO-werelderfgoedcomité, op minder dan honderd meter van het werelderfgoed liggen;\nc) als de percelen in de bufferzone, zoals goedgekeurd door het UNESCO-werelderfgoedcomité, op meer dan honderd meter van het werelderfgoed liggen, waarbij de constructie een hoogte van meer dan vijftien meter heeft of bereikt."},{"id":"e5","sourceId":"flemish-permit-government-decree-2015","passageId":"p-2b681742a2407e5906a34ac3","versionId":"1533853","versionStart":"2025-12-01","quote":"In afwijking van het eerste lid wordt het advies verleend door de Vlaamse Commissie Onroerend Erfgoed als een beroep middelen opwerpt over het advies van het agentschap, vermeld in het eerste lid, of over de behandeling van dat advies door de overheid, bevoegd in eerste administratieve aanleg."}],"actor":{"text":"The Flemish agency responsible for immovable heritage policy, as advisory body in the environmental permit procedure for urban-development acts and parcelling.","evidenceIds":["e2"]},"action":{"text":"Gives advice on permit applications or appeals concerning permit-bound urban-development acts or parcelling of land in the cases of art. 35, § 3.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"Land lying in a provisionally or definitively protected archaeological site, monument, cultural-historical landscape or town or village view, including transition zones where applicable, under the Immovable Heritage Decree of 12 July 2013.","evidenceIds":["e2"]},{"text":"Parcels in heritage landscapes: in mixed open-space areas with cultural-historical value; when erecting or placing a construction in agricultural areas in the broad sense or spatially vulnerable areas; significant relief changes, laying out or changing recreational grounds, or habitual land use under VCRO art. 4.2.1, 5°.","evidenceIds":["e3"]}],"exceptions":[{"text":"Where an appeal raises grounds about the agency's advice or about its handling by the authority competent in first instance, the Flemish Heritage Commission (Vlaamse Commissie Onroerend Erfgoed) gives the advice instead (art. 35, § 3, second paragraph).","evidenceIds":["e5"]}],"quantities":[{"text":"World heritage: advice for goods on the world heritage list; in the buffer zone, for parcels within 100 m of the world heritage, and beyond 100 m only where the construction has or reaches a height of more than 15 m.","evidenceIds":["e4"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Flemish Government decree of 27 November 2015 implementing the Environmental Permit Decree of 25 April 2014 (SHA-256 e59bf004…). Whether the version shown is still the version in force on 23 December 2026, and any later amendment, was not verified. Art. 35 is shown in its version from 1 December 2025.","This is an advisory competence of an authority, not a duty of the contractor; whether a given site is protected was not checked. Separate heritage permissions (toelatingen) under the Immovable Heritage Decree were not examined.","Advice on classified installations in or at protected heritage is a separate rule in art. 37, § 14 (lk-ee791d3b-6797-4ff4-a48c-9e2e79f74fea).","LR5 improvement 2026-12-23: split from the compound record lk-0a464e13-6212-443b-8cd3-58c3f3e4acf6, which two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b) found joined two independently amendable provisions; this record states art. 35, § 3 with its own second-paragraph derogation. Quotations re-checked against the archived text. The original keeps its text and history.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-0a464e13-6212-443b-8cd3-58c3f3e4acf6","evidenceIds":["e2"],"note":"Atomic successor: art. 35, § 3 (urban-development acts and parcelling)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-12-01","evidenceIds":["e1","e2","e3","e4","e5"],"note":"Start of the archived Codex Vlaanderen version of Art. 35 of the Environmental Permit Government Decree of 27 November 2015. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-e267535d-a04f-495d-ba5d-e034ea0974c0

- inputSha256: `872e7c137fb23a736012fcf9b369734cbc094ead8144a8550821eb8a82e8c69c`
- dependencyDigests: `{}`
- passages: flemish-permit-government-decree-2015/p-2049b53d8cd3f5477dfc1d31 (context), flemish-permit-government-decree-2015/p-05e9afb5583136f27dcc912b (cited), flemish-permit-government-decree-2015/p-550ecbbf195299025ac43477 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e267535d-a04f-495d-ba5d-e034ea0974c0","kind":"obligation","title":"Omgevingsvergunningsbesluit annex 2, addendum B25 'Hemelwater en oppervlaktewater', question 2 (version from 1 December 2025): where the application concerns works in the bed of a watercourse for which no authorisation has yet been obtained, or works within the five-metre easement zone along an unnavigable watercourse, detailed plans of the works are added to the form to obtain the watercourse manager's necessary authorisation or advice; the form states that no authorisation can be obtained when the notification procedure is followed, and that a separate request for authorisation must then also be made to the watercourse manager","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-permit-government-decree-2015","passageId":"p-05e9afb5583136f27dcc912b","versionId":"1534814","versionStart":"2025-12-01","quote":"2 Heeft de aanvraag betrekking op werken aan de bedding van de waterloop waarvoor nog geen machtiging is verkregen of op werken binnen de vijf meter erfdienstbaarheidszone langs een onbevaarbare waterloop?"},{"id":"e2","sourceId":"flemish-permit-government-decree-2015","passageId":"p-05e9afb5583136f27dcc912b","versionId":"1534814","versionStart":"2025-12-01","quote":"ja. Voeg bij dit formulier detailplannen van de werken om de noodzakelijke machtiging of het advies van de waterloopbeheerder te verkrijgen. U kan geen machtiging verkrijgen als de meldingsprocedure wordt gevolgd. In dat geval dient u bijkomend een aparte vraag tot machtiging te stellen aan de waterloopbeheerder."}],"actor":{"text":"Applicant or notifier of works in a watercourse bed or within five metres of an unnavigable watercourse who fills in addendum B25.","evidenceIds":["e1"]},"action":{"text":"Adds detailed plans of the works to the form to obtain the watercourse manager's necessary authorisation or advice.","evidenceIds":["e2"]},"conditions":[{"text":"Works in the bed of a watercourse without authorisation yet, or within the 5 m easement zone along an unnavigable watercourse.","evidenceIds":["e1"]},{"text":"The form adds that no authorisation can be obtained when the notification procedure is followed; a separate request for authorisation must then be made to the watercourse manager.","evidenceIds":["e2"]}],"quantities":[{"text":"5 m easement zone along unnavigable watercourses.","evidenceIds":["e1"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Flemish Government decree of 27 November 2015 implementing the Environmental Permit Decree (Omgevingsvergunningsbesluit, SHA-256 e59bf004…); the quoted text is addendum B25 of annex 2 (the application or notification form and its addenda), version 1534814 from 1 December 2025, which has no end date in the archive. The archive also holds a version of annex 2 from 3 November 2026 (1552757) with other addenda (B30 to E12); its addendum E3 refers to 'addendum B25 Water'. Addendum B25 itself appears only in the version from 1 December 2025, so whether its wording or name changed from 3 November 2026 is not established from the archive.","The quoted text is part of an official form and its addenda; it states what an application or notification must contain and summarises other rules. The underlying obligations sit in the Environmental Permit Decree, VLAREM, the notification and exemption decrees and other instruments that were not checked here.","The Act of 28 December 1967 on unnavigable watercourses is archived (flemish-unnavigable-watercourses-act-1967-12-28) and was read in part, not quoted: art. 12, § 1 (version from 20 July 2024) requires persons other than the competent water manager to obtain the water manager's authorisation before carrying out works on, over or under the watercourse, and a favourable advice of the water manager on an application for an environmental permit for urban-planning works or parcelling counts as authorisation if its conditions are imposed in the permit; art. 17 (version from 29 June 2019) refers to a strip of five metres from the end of the bank zone within which no compensation is due for passage and for depositing cuttings and harmless dredgings. Whether the form's 'five-metre easement zone' rests on art. 17 or on other provisions (including the Water Code) was not established.","When addendum B25 must be added to an application or notification is set elsewhere in the forms and was not researched for this record.","The flood-prone-area question of the same addendum (question 1) is in lk-df114c37-b377-43d3-bdb6-b4d0b20cbf08.","For Flie, a site flag 'works within 5 m of a watercourse' could remind the office to check that the client holds the authorisation; Flie must not treat that flag as proof that one exists.","LR5 improvement 2026-12-23: split from the compound record lk-8a055ea1-2ee8-48ae-8c96-f060c69b3ba8, which blind Opus final reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-8b87a5b6375810d5dfcfca4e) found joined two form questions with different triggers; this record states question 2 (watercourse works) with the notification-procedure statement as a condition. The version note on annex 2 follows claude-w25-rev-b. Quotations re-checked against the archived Codex text. The original keeps its text and history.","Research proposition, not validated, not legal advice and not an executable rule; it does not establish that a company, site, installation or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-8a055ea1-2ee8-48ae-8c96-f060c69b3ba8","evidenceIds":["e1"],"note":"Atomic successor of the compound addendum B25 record: question 2 (watercourse works)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-12-01","evidenceIds":["e1","e2"],"note":"Start of the archived Codex Vlaanderen version of annex 2 of the Environmental Permit Government Decree of 27 November 2015, which holds addendum B25. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-ee791d3b-6797-4ff4-a48c-9e2e79f74fea

- inputSha256: `61e19f38675e5d49661381af2c79af4c93cad5aedf989381c10f796ddbe53986`
- dependencyDigests: `{}`
- passages: flemish-permit-government-decree-2015/p-a2f9df86f592152890c7f7ef (context), flemish-permit-government-decree-2015/p-5a2b15deafd65289d09fd42a (cited), flemish-permit-government-decree-2015/p-9cf4d325e04eed53e2dfd3a5 (context), flemish-permit-government-decree-2015/p-14dd7f0f1d4bebac9eccb7e6 (context), flemish-permit-government-decree-2015/p-50c712c7cc8b3b606782bc73 (cited), flemish-permit-government-decree-2015/p-c9dac7b64a108cafb7d30ed5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ee791d3b-6797-4ff4-a48c-9e2e79f74fea","kind":"reference","title":"Flemish Environmental Permit Government Decree 2015, art. 37, § 14, with § 1 (version from 20 September 2024): on permit applications or appeals concerning the operation of a permit-bound classified installation or activity, the Flemish heritage agency gives advice on applications concerning classified installations or activities in or at a provisionally or definitively protected archaeological site, monument, cultural-historical landscape or town or village view (including transition zones); where an appeal raises grounds about that advice or its handling in first instance, the Flemish Heritage Commission gives the advice instead","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-permit-government-decree-2015","passageId":"p-5a2b15deafd65289d09fd42a","versionId":"1516687","versionStart":"2024-09-20","quote":"§ 1. Over vergunningsaanvragen of beroepen die betrekking hebben op de exploitatie van een vergunningsplichtige ingedeelde inrichting of activiteit wordt advies verleend door de instanties en in de gevallen vermeld in dit artikel."},{"id":"e2","sourceId":"flemish-permit-government-decree-2015","passageId":"p-50c712c7cc8b3b606782bc73","versionId":"1516687","versionStart":"2024-09-20","quote":"§ 14. Het agentschap van het beleidsdomein Omgeving dat belast is met de uitvoering van het beleid inzake onroerend erfgoed verleent advies over vergunningsaanvragen die betrekking hebben op ingedeelde inrichtingen of activiteiten in of aan een voorlopig of definitief beschermde archeologische site, een voorlopig of definitief beschermd monument, een voorlopig of definitief beschermd cultuurhistorisch landschap of een voorlopig of definitief beschermd stads- of dorpsgezicht, in voorkomend geval met inbegrip van de overgangszones, vermeld in het Onroerenderfgoeddecreet van 12 juli 2013."},{"id":"e3","sourceId":"flemish-permit-government-decree-2015","passageId":"p-50c712c7cc8b3b606782bc73","versionId":"1516687","versionStart":"2024-09-20","quote":"In afwijking van het eerste lid wordt het advies verleend door de Vlaamse Commissie Onroerend Erfgoed als een beroep middelen opwerpt over het advies van het agentschap, vermeld in het eerste lid, of over de behandeling van dat advies door de overheid, bevoegd in eerste administratieve aanleg."}],"actor":{"text":"The Flemish agency responsible for immovable heritage policy, as advisory body in the environmental permit procedure for classified installations or activities.","evidenceIds":["e2"]},"action":{"text":"Gives advice on permit applications or appeals concerning classified installations or activities in or at protected heritage.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The application concerns classified installations or activities in or at (in of aan) a provisionally or definitively protected archaeological site, monument, cultural-historical landscape or town or village view, including transition zones where applicable, under the Immovable Heritage Decree of 12 July 2013.","evidenceIds":["e2"]}],"exceptions":[{"text":"Where an appeal raises grounds about the agency's advice or about its handling by the authority competent in first instance, the Flemish Heritage Commission (Vlaamse Commissie Onroerend Erfgoed) gives the advice instead (art. 37, § 14, second paragraph).","evidenceIds":["e3"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Flemish Government decree of 27 November 2015 implementing the Environmental Permit Decree of 25 April 2014 (SHA-256 e59bf004…). Whether the version shown is still the version in force on 23 December 2026, and any later amendment, was not verified. Art. 37 is shown in its version from 20 September 2024.","This is an advisory competence of an authority, not a duty of the contractor; whether a given site is protected was not checked. Separate heritage permissions (toelatingen) under the Immovable Heritage Decree were not examined.","Advice on urban-development acts and parcelling concerning protected heritage, heritage landscapes and world heritage is a separate rule in art. 35, § 3 (lk-e1e73c04-7d98-49ed-b19f-a2a910cde4a9).","LR5 improvement 2026-12-23: split from the compound record lk-0a464e13-6212-443b-8cd3-58c3f3e4acf6, which two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b) found joined two independently amendable provisions; this record states art. 37, § 14 and now quotes its own second paragraph for the Heritage Commission derogation. Quotations re-checked against the archived text. The original keeps its text and history.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-0a464e13-6212-443b-8cd3-58c3f3e4acf6","evidenceIds":["e2"],"note":"Atomic successor: art. 37, § 14 (classified installations or activities)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-09-20","evidenceIds":["e1","e2","e3"],"note":"Start of the archived Codex Vlaanderen version of Art. 37 of the Environmental Permit Government Decree of 27 November 2015. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-2776d8fd-7067-4ba9-9090-f87e8a3f9644

- inputSha256: `330d5d56174cd8484da4520732d14ea23e465951bb947baf07f8bf30d6ba077b`
- dependencyDigests: `{"lk-278071f6-16fb-4e55-9016-5439013ddf0f": "28ec97d907998fc81752012f9c7d6e319d9ab18d01573c85818e0a0aa1498f51"}`
- passages: flemish-rainwater-decree-2023/p-7f7c3c0f6cd4cf1c1043fac6 (context), flemish-rainwater-decree-2023/p-ee8b8648599b4ed5b6bd6ebb (cited), flemish-rainwater-decree-2023/p-b3b325da54cf5b29399eb0f7 (context), flemish-rainwater-decree-2023/p-e94f9e2614bdee4a677462dc (context), flemish-rainwater-decree-2023/p-ec0930d70a614f2ba8a749b4 (cited), flemish-rainwater-decree-2023/p-6b7e26b6ec659c8dd57080e9 (context), flemish-rainwater-decree-2023/p-4d314f3b8558fb42708b064a (context), flemish-rainwater-decree-2023/p-79831a29e6baba146fb84b03 (cited), flemish-rainwater-decree-2023/p-d136b0b9ac76a72317a40337 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2776d8fd-7067-4ba9-9090-f87e8a3f9644","kind":"exception","title":"Rainwater Regulation 2023 art. 4, fifth paragraph (in force from 2 October 2023): acts on public domain that are fully exempt from a permit under art. 10 of the exemption decree of 16 July 2010 fall outside the regulation and are carried out in accordance with the ministerial decree of 20 August 2012 establishing a code of good practice for the design and construction of sewer systems","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-rainwater-decree-2023","passageId":"p-ee8b8648599b4ed5b6bd6ebb","quote":"Handelingen op openbaar domein die volledig van vergunning vrijgesteld zijn op basis van artikel 10 van het besluit van de Vlaamse Regering van 16 juli 2010 tot bepaling van stedenbouwkundige handelingen waarvoor geen omgevingsvergunning nodig is, vallen niet onder dit besluit. Deze handelingen worden uitgevoerd conform het ministerieel besluit van 20 augustus 2012 tot vaststelling van een code van goede praktijk voor het ontwerp en de aanleg van rioleringssystemen"},{"id":"e2","sourceId":"flemish-rainwater-decree-2023","passageId":"p-ec0930d70a614f2ba8a749b4","quote":"Zodra voor het project van de wegenwerken op openbaar domein een vergunning nodig is, geldt de verordening, met inbegrip van de uitzonderingsregeling."},{"id":"e3","sourceId":"flemish-rainwater-decree-2023","passageId":"p-79831a29e6baba146fb84b03","quote":"Dit besluit treedt in werking op 2 oktober 2023."},{"id":"e4","sourceId":"flemish-rainwater-decree-2023","passageId":"p-79831a29e6baba146fb84b03","quote":"De verplichtingen, opgenomen in dit besluit, zijn van toepassing op het openbaar domein op aanvragen voor een omgevingsvergunning, ingediend vanaf 7 januari 2025, met uitzondering van het openbaar domein dat deel uitmaakt van een aanvraag tot omgevingsvergunning voor het verkavelen van gronden."}],"actor":{"text":"Whoever carries out acts on public domain that are fully exempt from a permit under art. 10 of the exemption decree (road authorities and the contractors carrying out such works).","evidenceIds":["e1"]},"action":{"text":"These acts fall outside the regulation; they are carried out in accordance with the ministerial decree of 20 August 2012 (code of good practice for sewer systems).","evidenceIds":["e1"]},"conditions":[{"text":"Only acts fully exempt under art. 10 of the exemption decree are excluded; per the explanatory report, once the road-works project on public domain needs a permit the regulation applies, including its exception rule.","evidenceIds":["e1","e2"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Flemish Government decree of 10 February 2023 establishing a regional urban-development regulation on rainwater (Hemelwaterverordening van 2023), 'Geconsolideerde versie die geldt op 07/12/2026' (SHA-256 c9b2685c…). The articles are shown as '( 02/10/2023 - ... )'; any amendment after the archive date was not verified.","Quotations from the report to the Flemish Government and the Council of State advice reproduced in the same Codex document are explanatory legislative history, not binding text; the operative article governs where they differ.","Art. 10 of the exemption decree of 16 July 2010 is archived (flemish-permit-free-acts-decree-2010-07-16); its items 1° to 6°, 8° and 13° to 16° are recorded in lk-9214f558-c222-4ede-8c17-1455dd1f06da (1°), lk-fd967c51-b2ef-42fc-8552-d8fd70f9b79e (2°), lk-986ac01e-8dc7-4eee-9d9d-9f428497eb0a (3°), lk-27de0adf-6522-4fbf-8fc8-fd8e856ae2ae (4° and 5°), lk-37266f26-5470-481e-8120-7c63d2521295 (6°), lk-98971afd-d8af-4139-b69a-864df5b1baa1 (8°), lk-22df8b82-6cba-4e30-8224-e28cde55b19d (13°), lk-ce1a3fe0-ac98-414a-abb3-9a49f2d7da90 (14°), lk-bbe9fc67-e4dd-4dfc-a3f0-6ff528c2bb59 (15°) and lk-40d064fa-8b6c-4c87-bdad-ad49fbd2c958 (16°), the successors of the split record lk-e13cab2c-e8ed-4448-8753-ad2bcf503c93; items 7° and 9° to 12° are not recorded separately; which road or utility works are 'fully exempt' must be checked against that article, not against the report. The report's list of art. 10 exemptions paraphrases the text as it stood in 2023 and differs from the archived text (updated to 26 November 2026): for example, art. 10, 2° now withholds the exemption for changing an existing paving only where a permeable paving is replaced by a non-permeable one, and 6° now concerns covered cycle sheds. The code of good practice of 20 August 2012 is not archived and was not read.","The explanatory report (passage p-4ae7427e20598f1879a24da5) names a local trench, a speed ramp, a raised junction and long trenches made only to lay or change a utility as examples outside the regulation, and says that the code of good practice also sets infiltration and buffering requirements for exempt road works (passage p-ec0930d70a614f2ba8a749b4). These are non-binding illustrations of art. 10 as it stood in 2023; they hold only insofar as art. 10 in its version in force fully exempts the act, and the code itself was not read.","The public-domain application date (art. 22, second paragraph: permit applications filed from 7 January 2025) is recorded in lk-af24bb53-dc42-4d59-bed9-dac3b857de36; the finishing-layer rule of art. 4, fourth paragraph, in lk-2b06169a-a12f-47c0-a4b4-6f1ee865daa2.","For a road or utility contractor in Flie, a work order flag could record whether the client says the works are permit-exempt; Flie must not decide this.","LR5 improvement 2026-12-23: split from lk-79e5a18b-750e-40be-92ff-4198872fe339, which the blind Opus reviews claude-w25-rev-a and claude-w25-rev-b of packages lp-e650922b9c3e07e9c7ce253c, lp-5bfde4cae4baa1a4d9535071 and lp-6a98f951f92a63f3366e6dcf (23 December 2026) found compound, with the art. 22 date duplicated from lk-af24bb53 and the report's examples stated as exceptions; this record holds the art. 4, fifth paragraph, exclusion and keeps the examples as non-binding limitations.","LR5 improvement 2026-12-24: after the blind Opus initial reviews claude-w25-rev-a and claude-w25-rev-b of package lp-01042f86d09b28037264ede4 (23 December 2026), the pointer to the split record lk-e13cab2c was replaced by its ACTIVE successors for art. 10, and an EXCEPTION_TO edge to the art. 4 scope record lk-278071f6-16fb-4e55-9016-5439013ddf0f was added, since the fifth paragraph takes the acts it names out of the regulation ('vallen niet onder dit besluit').","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-79e5a18b-750e-40be-92ff-4198872fe339","evidenceIds":["e1"],"note":"Atomic successor (art. 4, fifth paragraph) of the compound original, from the same archived text."},{"type":"EXCEPTION_TO","target":"lk-278071f6-16fb-4e55-9016-5439013ddf0f","evidenceIds":["e1"],"note":"Art. 4, fifth paragraph: acts on public domain fully exempt under art. 10 of the exemption decree 'vallen niet onder dit besluit', so they fall outside the scope that art. 4 sets."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-07","evidenceIds":["e3","e4"],"note":"Date from which the obligations of the Flemish Rainwater Regulation of 10 February 2023 apply to public domain, for permit applications filed from that day (Art. 22, second paragraph). Art. 4, fifth paragraph, which holds the exclusion, itself entered into force on 2 October 2023, so it may be relied on earlier. The later date is used because the record also states when public-domain works fall under the regulation."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-2b06169a-a12f-47c0-a4b4-6f1ee865daa2

- inputSha256: `5a50f9362aaecb7db6205ecb874b07b68fce314a486c10de64a68d09d9609305`
- dependencyDigests: `{}`
- passages: flemish-rainwater-decree-2023/p-7f7c3c0f6cd4cf1c1043fac6 (context), flemish-rainwater-decree-2023/p-ee8b8648599b4ed5b6bd6ebb (cited), flemish-rainwater-decree-2023/p-b3b325da54cf5b29399eb0f7 (context), flemish-rainwater-decree-2023/p-c8a47cc8e4e4852933e7840c (context), flemish-rainwater-decree-2023/p-da557c0e46e3344e6ad37b43 (cited), flemish-rainwater-decree-2023/p-23e3f63568f9f8939ad78680 (context), flemish-rainwater-decree-2023/p-4d314f3b8558fb42708b064a (context), flemish-rainwater-decree-2023/p-79831a29e6baba146fb84b03 (cited), flemish-rainwater-decree-2023/p-d136b0b9ac76a72317a40337 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2b06169a-a12f-47c0-a4b4-6f1ee865daa2","kind":"definition","title":"Rainwater Regulation 2023 art. 4, fourth paragraph (in force from 2 October 2023): replacing the finishing layer of a paving is not considered relaying ('heraanleggen') a paving if a foundation layer is present and is kept; the explanatory report says relaying means that the foundation layer is also replaced","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-rainwater-decree-2023","passageId":"p-ee8b8648599b4ed5b6bd6ebb","quote":"Het vervangen van de afwerkingslaag van een verharding wordt niet beschouwd als het heraanleggen van een verharding, als een funderingslaag aanwezig is en behouden blijft."},{"id":"e2","sourceId":"flemish-rainwater-decree-2023","passageId":"p-da557c0e46e3344e6ad37b43","quote":"Met heraanleg wordt bedoeld dat ook de funderingslaag wordt vervangen."},{"id":"e3","sourceId":"flemish-rainwater-decree-2023","passageId":"p-79831a29e6baba146fb84b03","quote":"Dit besluit treedt in werking op 2 oktober 2023."},{"id":"e4","sourceId":"flemish-rainwater-decree-2023","passageId":"p-79831a29e6baba146fb84b03","quote":"De verplichtingen, opgenomen in dit besluit, zijn van toepassing op het openbaar domein op aanvragen voor een omgevingsvergunning, ingediend vanaf 7 januari 2025, met uitzondering van het openbaar domein dat deel uitmaakt van een aanvraag tot omgevingsvergunning voor het verkavelen van gronden."}],"actor":{"text":"Whoever replaces the finishing layer of a paving on private or public domain in Flanders.","evidenceIds":["e1"]},"action":{"text":"The replacement is not treated as relaying a paving under the regulation if a foundation layer is present and kept.","evidenceIds":["e1"]},"conditions":[{"text":"A foundation layer is present and is kept.","evidenceIds":["e1"]},{"text":"Per the explanatory report (not binding text), relaying means that the foundation layer is also replaced.","evidenceIds":["e2"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Flemish Government decree of 10 February 2023 establishing a regional urban-development regulation on rainwater (Hemelwaterverordening van 2023), 'Geconsolideerde versie die geldt op 07/12/2026' (SHA-256 c9b2685c…). The articles are shown as '( 02/10/2023 - ... )'; any amendment after the archive date was not verified.","Quotations from the report to the Flemish Government and the Council of State advice reproduced in the same Codex document are explanatory legislative history, not binding text; the operative article governs where they differ.","The scope of the regulation (art. 4, first to third paragraphs) is recorded in lk-278071f6-16fb-4e55-9016-5439013ddf0f; the public-domain exclusion of art. 4, fifth paragraph, in lk-2776d8fd-7067-4ba9-9090-f87e8a3f9644; arts. 21 and 22 in lk-af24bb53-dc42-4d59-bed9-dac3b857de36.","LR5 improvement 2026-12-23: split from lk-79e5a18b-750e-40be-92ff-4198872fe339, which the blind Opus reviews claude-w25-rev-a and claude-w25-rev-b of packages lp-e650922b9c3e07e9c7ce253c, lp-5bfde4cae4baa1a4d9535071 and lp-6a98f951f92a63f3366e6dcf (23 December 2026) found joined the finishing-layer rule (which applies on private and public domain) with the public-domain exclusion and the art. 22 date; this record holds the finishing-layer rule only.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-79e5a18b-750e-40be-92ff-4198872fe339","evidenceIds":["e1"],"note":"Atomic successor (art. 4, fourth paragraph) of the compound original, from the same archived text."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-07","evidenceIds":["e3","e4"],"note":"Latest start for the cases the record covers. Art. 4, fourth paragraph, of the Flemish Rainwater Regulation of 10 February 2023 entered into force on 2 October 2023 and applies from then on private land. The record also covers public domain, where the obligations apply only to permit applications filed from 7 January 2025 (Art. 22, second paragraph)."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-727cf6b8-b0e5-4268-8fee-77964b08b099

- inputSha256: `97bf8660871440a42348aec716d206eb86f3906974116f61706a5b77ce3abb6a`
- dependencyDigests: `{}`
- passages: flemish-rainwater-decree-2023/p-c00a75c77bfe7fca58bfa324 (context), flemish-rainwater-decree-2023/p-b9bb62197a1b895e2d3ed92c (cited), flemish-rainwater-decree-2023/p-18a7fac83783015e8050afec (context), flemish-rainwater-decree-2023/p-0df3d7900a5b86d2279d7853 (context), flemish-rainwater-decree-2023/p-80ac819dd79e2985fc3d1a7e (cited), flemish-rainwater-decree-2023/p-71f295c02bdfd03acc21c734 (context), flemish-rainwater-decree-2023/p-e230f7c7fa07d865dd073e3a (cited), flemish-rainwater-decree-2023/p-0b10f6680b331fa6ea4ad361 (context), flemish-rainwater-decree-2023/p-4d314f3b8558fb42708b064a (context), flemish-rainwater-decree-2023/p-79831a29e6baba146fb84b03 (cited), flemish-rainwater-decree-2023/p-d136b0b9ac76a72317a40337 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-727cf6b8-b0e5-4268-8fee-77964b08b099","kind":"obligation","title":"Flemish rainwater regulation 2023 art. 10 (version from 2 October 2023): part or all of the roofs of the building concerned, including existing roofs not yet connected, are connected to the rainwater tank, infiltration or buffer facility, and part or all of the paving, including existing paving, to the infiltration or buffer facility, at least for the counted drained surface, unless this needs additional pipes under or through existing buildings or other regulation forbids it","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-rainwater-decree-2023","passageId":"p-b9bb62197a1b895e2d3ed92c","quote":"Een deel van of alle daken van de overdekte constructie of het gebouw in kwestie, met inbegrip van de bestaande daken, voor zover deze nog niet zijn aangesloten, worden op de hemelwaterput, de infiltratievoorziening of de buffervoorziening aangesloten, behalve als daarvoor bijkomende leidingen onder of door bestaande gebouwen moeten worden aangelegd of als dat door andere regelgeving wordt verboden. Het aan te sluiten deel is minstens zo groot als de in rekening te brengen afwaterende oppervlakte van de daken, berekend overeenkomstig artikel 8, §2, 2°."},{"id":"e2","sourceId":"flemish-rainwater-decree-2023","passageId":"p-b9bb62197a1b895e2d3ed92c","quote":"Een deel van of alle verhardingen, met inbegrip van de bestaande verhardingen, voor zover deze nog niet zijn aangesloten, worden op de infiltratievoorziening of de buffervoorziening aangesloten, behalve als daarvoor bijkomende leidingen onder of door bestaande gebouwen moeten worden aangelegd of als dat door andere regelgeving wordt verboden. Het aan te sluiten deel is minstens zo groot als de in rekening te brengen afwaterende oppervlakte van de verhardingen, berekend overeenkomstig artikel 8, §2, 1°."},{"id":"e3","sourceId":"flemish-rainwater-decree-2023","passageId":"p-80ac819dd79e2985fc3d1a7e","quote":"Voor de delen van het dakoppervlak die voorzien zijn van een groendak, is de aansluiting op een hemelwaterput niet verplicht."},{"id":"e4","sourceId":"flemish-rainwater-decree-2023","passageId":"p-e230f7c7fa07d865dd073e3a","quote":"Op gemotiveerd verzoek van de vergunningsaanvrager, kan de bevoegde overheid, vermeld in artikel 15 of 52 van het decreet van 25 april 2014 betreffende de omgevingsvergunning, bij de beoordeling van een omgevingsvergunningsaanvraag uitzonderingen toestaan op de verplichtingen van dit besluit als dat om specifieke redenen met betrekking tot de mogelijkheden van gebruik, wettelijke voorschriften of plaatselijke terreinkenmerken verantwoord of noodzakelijk is."},{"id":"e5","sourceId":"flemish-rainwater-decree-2023","passageId":"p-79831a29e6baba146fb84b03","quote":"Dit besluit treedt in werking op 2 oktober 2023."}],"actor":{"text":"Whoever carries out the acts of art. 4 and installs the rainwater facilities.","evidenceIds":["e1","e2"]},"action":{"text":"Connects roofs to the rainwater tank, infiltration or buffer facility and paving to the infiltration or buffer facility, including existing roofs and paving not yet connected.","evidenceIds":["e1","e2"]},"exceptions":[{"text":"Not where additional pipes under or through existing buildings would be needed, or where other regulation forbids the connection.","evidenceIds":["e1","e2"]},{"text":"Roof parts fitted with a green roof need not be connected to a rainwater tank (art. 7 § 5); that paragraph speaks only of the tank, not of the infiltration or buffer facility.","evidenceIds":["e3"]},{"text":"On a reasoned request of the permit applicant, the authority competent under art. 15 or 52 of the environmental permit decree of 25 April 2014 may, when assessing the permit application, allow exceptions to the obligations of the regulation where specific reasons relating to the possibilities of use, legal requirements or local site characteristics justify or require it (art. 12).","evidenceIds":["e4"]}],"quantities":[{"text":"The connected part is at least as large as the counted drained surface of the roofs (art. 8 § 2, 2°) and of the paving (art. 8 § 2, 1°).","evidenceIds":["e1","e2"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Flemish government decree of 10 February 2023 (Hemelwaterverordening 2023), recorded as the consolidation applicable on 7 December 2026 (SHA-256 c9b2685c…); the article is marked '02/10/2023 - ...'. Later amendments were not checked. Art. 19 required provincial and municipal planning regulations to be brought into line within 24 months; whether a local regulation adds rules for a given site was not checked.","The obligations apply to the acts listed in art. 4 (building, rebuilding, extending or converting covered constructions with drainage works, laying or relaying paving, new drainage) unless rainwater infiltrates naturally on own land; the decree addresses the permit applicant and builder, and whether a contractor's own works trigger it was not assessed.","Art. 11 (passage p-18a7fac83783015e8050afec) allows the regulation's obligations to be met by separate or collective facilities for several covered constructions or pavings, to be shown in the permit application; it is an alternative way to comply and is not restated here.","LR5 improvement 2026-12-23: following the blind Opus reviews claude-w25-rev-a and claude-w25-rev-b of packages lp-e650922b9c3e07e9c7ce253c, lp-5bfde4cae4baa1a4d9535071 and lp-6a98f951f92a63f3366e6dcf (23 December 2026), the art. 12 permit-authority exception was added (quote e4) and the art. 11 collective-facility alternative noted.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-10-02","evidenceIds":["e5"],"note":"Start of the Flemish Rainwater Regulation of 10 February 2023 (Art. 22, first paragraph). It does not cover permit applications and notifications filed before that date (Art. 21). For public domain the obligations apply only to permit applications filed from 7 January 2025 (Art. 22, second paragraph), except in applications to subdivide land."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-827f6d2e-8ad9-45f7-b71c-033530861c5d

- inputSha256: `efc879ee86cfce0749d2e31a59e397c4f9ea9c02c6d01c075ae5b592cf629991`
- dependencyDigests: `{}`
- passages: flemish-rainwater-decree-2023/p-1d9be1dc2daecbd80806940c (context), flemish-rainwater-decree-2023/p-1e8423ac283d9964237eb30a (cited), flemish-rainwater-decree-2023/p-eadbb54f4e2b1e31f758349d (cited), flemish-rainwater-decree-2023/p-c0dde57d3fb24129a823557f (cited), flemish-rainwater-decree-2023/p-50078d8aa3150b14ad0ac494 (cited), flemish-rainwater-decree-2023/p-c00a75c77bfe7fca58bfa324 (context), flemish-rainwater-decree-2023/p-8281c20143db477b170b1bb9 (context), flemish-rainwater-decree-2023/p-d4734a86157a8be54a1371b6 (cited), flemish-rainwater-decree-2023/p-18a7fac83783015e8050afec (context), flemish-rainwater-decree-2023/p-e230f7c7fa07d865dd073e3a (cited), flemish-rainwater-decree-2023/p-0b10f6680b331fa6ea4ad361 (context), flemish-rainwater-decree-2023/p-4d314f3b8558fb42708b064a (context), flemish-rainwater-decree-2023/p-79831a29e6baba146fb84b03 (cited), flemish-rainwater-decree-2023/p-d136b0b9ac76a72317a40337 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-827f6d2e-8ad9-45f7-b71c-033530861c5d","kind":"obligation","title":"Flemish rainwater regulation 2023 art. 8 §§ 3-6 (version from 2 October 2023): infiltration facilities are built above ground unless the applicant shows with reasons that underground construction is unavoidable; the infiltration surface is at least 8% of the counted drained surface and the buffer volume at least 33 litres per m²; above 1000 m² of drained surface and a depth over 50 cm the permit application shows with a groundwater level measurement and at least three infiltration tests that the design is justified; volumes are measured between the lowest outlet and the average highest groundwater level; the emergency overflow lies less than 30 cm below ground level","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-rainwater-decree-2023","passageId":"p-1e8423ac283d9964237eb30a","quote":"Infiltratievoorzieningen worden bovengronds aangelegd, tenzij de vergunningsaanvrager gemotiveerd aantoont dat de ondergrondse aanleg onvermijdbaar is."},{"id":"e2","sourceId":"flemish-rainwater-decree-2023","passageId":"p-eadbb54f4e2b1e31f758349d","quote":"De infiltratieoppervlakte van de infiltratievoorziening bedraagt minimaal 8% van de in rekening te brengen afwaterende oppervlakte, vermeld in paragraaf 2. Het buffervolume van de infiltratievoorziening bedraagt minimaal 33 liter per vierkante meter in rekening te brengen afwaterende oppervlakte als vermeld in paragraaf 2."},{"id":"e3","sourceId":"flemish-rainwater-decree-2023","passageId":"p-eadbb54f4e2b1e31f758349d","quote":"Als de in rekening te brengen en aan te sluiten afwaterende oppervlakte vermeld in paragraaf 2, groter is dan 1.000 vierkante meter, en de infiltratievoorziening dieper dan 50 centimeter is, wordt in de vergunningsaanvraag aan de hand van een grondwaterpeilmeting en minstens drie infiltratieproeven aangetoond dat de wijze van aanleg verantwoord is."},{"id":"e4","sourceId":"flemish-rainwater-decree-2023","passageId":"p-c0dde57d3fb24129a823557f","quote":"Het infiltratievolume en de infiltratieoppervlakte van de infiltratievoorziening worden bepaald tussen de laagst gelegen afvoer en de gemiddelde hoogste grondwaterstand of de bodem van de infiltratievoorziening als die zich boven de gemiddelde hoogste grondwaterstand bevindt. Tot op een diepte van 50 centimeter wordt geacht dat de bodem boven de gemiddelde hoogste grondwaterstand gelegen is, tenzij uit de meting vermeld in paragraaf 4 dit anders blijkt te zijn."},{"id":"e5","sourceId":"flemish-rainwater-decree-2023","passageId":"p-50078d8aa3150b14ad0ac494","quote":"De noodoverlaat van infiltratievoorzieningen wordt aangelegd conform artikel 6.2.2.1.2, §4, van het besluit van de Vlaamse regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne, met uitzondering van de verplichting voor gebruik. De noodoverlaat bevindt zich op minder dan 30 centimeter onder het maaiveld."},{"id":"e6","sourceId":"flemish-rainwater-decree-2023","passageId":"p-d4734a86157a8be54a1371b6","quote":"Als handelingen, vermeld in artikel 4, verricht worden, wordt in een of meerdere infiltratievoorzieningen voorzien volgens de bepalingen van dit besluit, behalve als de kadastrale percelen in kwestie die tot een eigendom behoren, samen kleiner dan 120 vierkante meter zijn."},{"id":"e7","sourceId":"flemish-rainwater-decree-2023","passageId":"p-e230f7c7fa07d865dd073e3a","quote":"Op gemotiveerd verzoek van de vergunningsaanvrager, kan de bevoegde overheid, vermeld in artikel 15 of 52 van het decreet van 25 april 2014 betreffende de omgevingsvergunning, bij de beoordeling van een omgevingsvergunningsaanvraag uitzonderingen toestaan op de verplichtingen van dit besluit als dat om specifieke redenen met betrekking tot de mogelijkheden van gebruik, wettelijke voorschriften of plaatselijke terreinkenmerken verantwoord of noodzakelijk is."},{"id":"e8","sourceId":"flemish-rainwater-decree-2023","passageId":"p-79831a29e6baba146fb84b03","quote":"Dit besluit treedt in werking op 2 oktober 2023."}],"actor":{"text":"The permit applicant and whoever designs and builds the infiltration facility.","evidenceIds":["e1","e3"]},"action":{"text":"Builds the infiltration facility above ground with at least the minimum infiltration surface and buffer volume, and places the emergency overflow less than 30 cm below ground level.","evidenceIds":["e1","e2","e5"]},"conditions":[{"text":"An infiltration facility is required where acts listed in art. 4 are carried out (art. 8, § 1).","evidenceIds":["e6"]},{"text":"Above 1000 m² of counted and connected drained surface and a facility deeper than 50 cm, the permit application must justify the design with a groundwater level measurement and at least three infiltration tests.","evidenceIds":["e3"]},{"text":"The emergency overflow is built in accordance with VLAREM II art. 6.2.2.1.2, § 4, except the duty of use.","evidenceIds":["e5"]}],"exceptions":[{"text":"Underground construction only if the applicant shows with reasons that it is unavoidable.","evidenceIds":["e1"]},{"text":"No infiltration facility is required where the cadastral parcels concerned that belong to one property together measure less than 120 m² (art. 8, § 1).","evidenceIds":["e6"]},{"text":"On a reasoned request of the permit applicant, the authority competent under art. 15 or 52 of the environmental permit decree of 25 April 2014 may, when assessing the permit application, allow exceptions to the obligations of the regulation where specific reasons relating to the possibilities of use, legal requirements or local site characteristics justify or require it (art. 12).","evidenceIds":["e7"]}],"quantities":[{"text":"Infiltration surface at least 8% and buffer volume at least 33 l/m² of the counted drained surface.","evidenceIds":["e2"]},{"text":"Volume and surface counted between the lowest outlet and the average highest groundwater level (or the bottom of the facility if higher); up to 50 cm depth the bottom is presumed above that level unless the measurement shows otherwise.","evidenceIds":["e4"]},{"text":"Overflow less than 30 cm below ground level.","evidenceIds":["e5"]},{"text":"No infiltration facility below 120 m² of cadastral parcels of one property.","evidenceIds":["e6"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Flemish government decree of 10 February 2023 (Hemelwaterverordening 2023), recorded as the consolidation applicable on 7 December 2026 (SHA-256 c9b2685c…); the article is marked '02/10/2023 - ...'. Later amendments were not checked. Art. 19 required provincial and municipal planning regulations to be brought into line within 24 months; whether a local regulation adds rules for a given site was not checked.","The obligations apply to the acts listed in art. 4 (building, rebuilding, extending or converting covered constructions with drainage works, laying or relaying paving, new drainage) unless rainwater infiltrates naturally on own land; the decree addresses the permit applicant and builder, and whether a contractor's own works trigger it was not assessed.","VLAREM II art. 6.2.2.1.2 § 4 was not re-read for this proposition.","Where the site team builds the facility, a site checklist could hold the measured dimensions and overflow depth as the company's own record; Flie should not decide whether underground construction was justified.","LR5 improvement 2026-12-23: following the blind Opus reviews claude-w25-rev-a and claude-w25-rev-b of packages lp-e650922b9c3e07e9c7ce253c, lp-5bfde4cae4baa1a4d9535071 and lp-6a98f951f92a63f3366e6dcf (23 December 2026), the art. 8, § 1, trigger and its 120 m² exception (also recorded in lk-67c68819-9177-47c4-a7f1-f42e255d3157) and the art. 12 permit-authority exception were added (quotes e6, e7), and the VLAREM II overflow reference moved from the exceptions to the conditions.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-10-02","evidenceIds":["e8"],"note":"Start of the Flemish Rainwater Regulation of 10 February 2023 (Art. 22, first paragraph). It does not cover permit applications and notifications filed before that date (Art. 21). For public domain the obligations apply only to permit applications filed from 7 January 2025 (Art. 22, second paragraph), except in applications to subdivide land."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-ad6fc243-c570-4930-b2a9-a1bbc78b7784

- inputSha256: `67322211fb45660b6b968b1946edbc051b96768c1e148e2ffdf85f6be9faa531`
- dependencyDigests: `{}`
- passages: flemish-rainwater-decree-2023/p-641c0b256ecdd9d03acdab91 (context), flemish-rainwater-decree-2023/p-984a8ea5d8c4c9b46133884a (cited), flemish-rainwater-decree-2023/p-b09ec17a05dacada80469ba9 (context), flemish-rainwater-decree-2023/p-369c0c446e7550f408167c35 (context), flemish-rainwater-decree-2023/p-0df3d7900a5b86d2279d7853 (cited), flemish-rainwater-decree-2023/p-80ac819dd79e2985fc3d1a7e (context), flemish-rainwater-decree-2023/p-4d314f3b8558fb42708b064a (context), flemish-rainwater-decree-2023/p-79831a29e6baba146fb84b03 (cited), flemish-rainwater-decree-2023/p-d136b0b9ac76a72317a40337 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ad6fc243-c570-4930-b2a9-a1bbc78b7784","kind":"obligation","title":"Flemish rainwater regulation 2023 art. 7 § 4 (version from 2 October 2023): every rainwater tank (hemelwaterput) is fitted with a working pump and one or more tap points unless they can be fed by gravity; supply pipes run to every toilet, to the planned washing-machine location of each connected dwelling and to the garden, the collected water is used as much as possible for uses not needing drinking-water quality, the emergency overflow goes to an infiltration or buffer facility where present or required (otherwise it meets VLAREM II art. 6.2.2.1.2 § 4), and the tank volume is the whole volume below the overflow","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-rainwater-decree-2023","passageId":"p-984a8ea5d8c4c9b46133884a","quote":"Bij nieuwbouw of herbouw van een gebouw, bij verbouwing van een bestaand gebouw met werken aan de afwatering of uitbreiding van een bestaand gebouw, dat een woongelegenheid bevat, is de plaatsing van een of meer hemelwaterputten verplicht."},{"id":"e2","sourceId":"flemish-rainwater-decree-2023","passageId":"p-0df3d7900a5b86d2279d7853","quote":"Elke hemelwaterput wordt uitgerust met een operationele pompinstallatie en een of meer aftappunten die het gebruik van het opgevangen hemelwater mogelijk maken, tenzij de aftappunten gravitair gevoed kunnen worden."},{"id":"e3","sourceId":"flemish-rainwater-decree-2023","passageId":"p-0df3d7900a5b86d2279d7853","quote":"Er worden aanvoerleidingen aangelegd naar elk toilet en naar de plaats waar de wasmachine is gepland, van elke aan te sluiten woongelegenheid, en naar de tuin, indien aanwezig. Het opgevangen hemelwater wordt maximaal gebruikt voor toepassingen waar geen drinkwaterkwaliteit voor nodig is, waaronder toiletspoeling, poetswater, wasmachine en gebruik buiten."},{"id":"e4","sourceId":"flemish-rainwater-decree-2023","passageId":"p-0df3d7900a5b86d2279d7853","quote":"De noodoverlaat van de hemelwaterput wordt aangesloten op een infiltratievoorziening of een buffervoorziening als die aanwezig of verplicht is conform artikel 8 of 9 van dit besluit. Als dat niet het geval is, voldoet de noodoverlaat aan de bepalingen, vermeld in artikel 6.2.2.1.2, §4, van het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne."},{"id":"e5","sourceId":"flemish-rainwater-decree-2023","passageId":"p-0df3d7900a5b86d2279d7853","quote":"Het volume van de hemelwaterput wordt bepaald als het volledige volume water dat opgevangen kan worden onder de noodoverlaat of onder het peil waarop het water op een andere wijze de hemelwaterput kan verlaten in geval van gecombineerde voorzieningen."},{"id":"e6","sourceId":"flemish-rainwater-decree-2023","passageId":"p-79831a29e6baba146fb84b03","quote":"Dit besluit treedt in werking op 2 oktober 2023."}],"actor":{"text":"Whoever builds, rebuilds, converts with drainage works or extends a building or covered construction for which art. 7 requires a rainwater tank (in practice the builder and the installer who fits the tank).","evidenceIds":["e1","e2"]},"action":{"text":"Fits each rainwater tank with a working pump and tap points, lays supply pipes to every toilet, the planned washing-machine place of each connected dwelling and the garden, and connects the emergency overflow to an infiltration or buffer facility or, failing that, as VLAREM II art. 6.2.2.1.2 § 4 requires.","evidenceIds":["e2","e3","e4"]},"conditions":[{"text":"Art. 7 § 1 makes a tank compulsory for new building, rebuilding, conversion with drainage works or extension of a building containing a dwelling (§§ 2-3 cover several dwellings and buildings without a dwelling).","evidenceIds":["e1"]}],"exceptions":[{"text":"No pump is needed where the tap points can be fed by gravity.","evidenceIds":["e2"]},{"text":"Supply to the garden only if there is a garden.","evidenceIds":["e3"]}],"quantities":[{"text":"The tank volume counted is the whole volume of water that can be held below the emergency overflow (or below the level where water can otherwise leave a combined facility).","evidenceIds":["e5"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Flemish government decree of 10 February 2023 (Hemelwaterverordening 2023), recorded as the consolidation applicable on 7 December 2026 (SHA-256 c9b2685c…); the article is marked '02/10/2023 - ...'. Later amendments were not checked. Art. 19 required provincial and municipal planning regulations to be brought into line within 24 months; whether a local regulation adds rules for a given site was not checked.","The obligations apply to the acts listed in art. 4 (building, rebuilding, extending or converting covered constructions with drainage works, laying or relaying paving, new drainage) unless rainwater infiltrates naturally on own land; the decree addresses the permit applicant and builder, and whether a contractor's own works trigger it was not assessed.","Art. 7 §§ 1-3 set minimum tank volumes (5000 to 10,000 litres by roof area for one dwelling, 100 litres per m² of horizontal roof otherwise); they were read as context and are not claimed here. Art. 12 lets the permit authority grant exceptions on a reasoned request.","A completion checklist in Flie could remind the installer of the pump, tap points and supply pipes; it cannot judge whether the permit or an exception changes them.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-10-02","evidenceIds":["e6"],"note":"Start of the Flemish Rainwater Regulation of 10 February 2023 (Art. 22, first paragraph). It does not cover permit applications and notifications filed before that date (Art. 21). For public domain the obligations apply only to permit applications filed from 7 January 2025 (Art. 22, second paragraph), except in applications to subdivide land."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-af24bb53-dc42-4d59-bed9-dac3b857de36

- inputSha256: `c5d9f7e8c962fd8170e41a0d054f583923cef1f6deaf07ae46ce6d61f7d07fe5`
- dependencyDigests: `{}`
- passages: flemish-rainwater-decree-2023/p-4d314f3b8558fb42708b064a (cited), flemish-rainwater-decree-2023/p-79831a29e6baba146fb84b03 (cited), flemish-rainwater-decree-2023/p-d136b0b9ac76a72317a40337 (context), flemish-rainwater-decree-2023/p-e3688f1408c29b7fd82ba8d4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-af24bb53-dc42-4d59-bed9-dac3b857de36","kind":"deadline","title":"Flemish rainwater regulation 2023 arts. 21-22: the regulation entered into force on 2 October 2023 and does not apply to permit applications and notifications filed before that date, nor to permit-exempt acts started before it; its obligations apply to public domain in environmental permit applications filed from 7 January 2025, except public domain that is part of an application for subdividing land","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-rainwater-decree-2023","passageId":"p-79831a29e6baba146fb84b03","quote":"Dit besluit treedt in werking op 2 oktober 2023."},{"id":"e2","sourceId":"flemish-rainwater-decree-2023","passageId":"p-79831a29e6baba146fb84b03","quote":"De verplichtingen, opgenomen in dit besluit, zijn van toepassing op het openbaar domein op aanvragen voor een omgevingsvergunning, ingediend vanaf 7 januari 2025, met uitzondering van het openbaar domein dat deel uitmaakt van een aanvraag tot omgevingsvergunning voor het verkavelen van gronden."},{"id":"e3","sourceId":"flemish-rainwater-decree-2023","passageId":"p-4d314f3b8558fb42708b064a","quote":"Dit besluit is niet van toepassing op vergunningsaanvragen en meldingen die voor de datum van de inwerkingtreding van dit besluit worden ingediend.\nDit besluit is niet van toepassing op van vergunning vrijgestelde handelingen die voor de datum van de inwerkingtreding van dit besluit zijn aangevat."}],"actor":{"text":"Permit applicants, notifiers and those carrying out permit-exempt acts (including public road and public domain works) in Flanders.","evidenceIds":["e2","e3"]},"action":{"text":"Apply the 2023 regulation to applications and notifications filed, and exempt acts started, from 2 October 2023; for public domain, to permit applications filed from 7 January 2025.","evidenceIds":["e1","e2","e3"]},"exceptions":[{"text":"Applications and notifications filed, and exempt acts started, before 2 October 2023 are outside the regulation.","evidenceIds":["e3"]},{"text":"Public domain that is part of an application for subdividing land is not covered by the 7 January 2025 rule.","evidenceIds":["e2"]}],"timing":[{"text":"Entry into force: 2 October 2023.","evidenceIds":["e1"]},{"text":"Public domain: permit applications filed from 7 January 2025.","evidenceIds":["e2"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Flemish government decree of 10 February 2023 (Hemelwaterverordening 2023), recorded as the consolidation applicable on 7 December 2026 (SHA-256 c9b2685c…); the article is marked '02/10/2023 - ...'. Later amendments were not checked. Art. 19 required provincial and municipal planning regulations to be brought into line within 24 months; whether a local regulation adds rules for a given site was not checked.","The guidance page (flemish-rainwater-guidance, INSTRUCTION, SHA-256 a5e14834…, passage p-b5ff6c568c5d35ecafd135c4) is an archived text snapshot of a government web page, not law, and is not cited as evidence. It gives both dates but says that works on public domain must comply from 7 January 2025, whereas art. 22 ties that date to permit applications filed from that date; the binding text governs. The rest of that page (flood-safe building, accessibility) states no rule.","Art. 4, last subparagraph, excludes public-domain acts fully exempt under art. 10 of the exemption decree of 16 July 2010; that was read as context, is not claimed here and is recorded in lk-2776d8fd-7067-4ba9-9090-f87e8a3f9644. The art. 21 transitional rule is also stated in the art. 4 scope record lk-278071f6-16fb-4e55-9016-5439013ddf0f.","For a site record, the filing date of the permit application (or the start date of exempt works) decides which rainwater rules apply; Flie can store that date but should not decide applicability.","LR5 improvement 2026-12-23: following the blind Opus reviews claude-w25-rev-a and claude-w25-rev-b of packages lp-e650922b9c3e07e9c7ce253c, lp-5bfde4cae4baa1a4d9535071 and lp-6a98f951f92a63f3366e6dcf (23 December 2026), the guidance page was removed from the title and from the timing evidence (its quote e4 dropped) and kept only as a limitation; the dates rest on arts. 21 and 22 alone.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-07","evidenceIds":["e1","e2"],"note":"Latest start among the rules this record states: the obligations for public domain, for permit applications filed from that day (Art. 22, second paragraph, of the Flemish Rainwater Regulation of 10 February 2023). The regulation itself entered into force on 2 October 2023 and applies from then to other land."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-5eeea191-519c-437c-8d76-832016aeb6f5

- inputSha256: `655dcfae66a66bfc48303587b2b9eea2f2d190c1d1ace7de8753f13a45a5cab3`
- dependencyDigests: `{}`
- passages: flemish-sewage-plant-discharge-decree-2014/p-53f2b9264b03920873ed8ea5 (context), flemish-sewage-plant-discharge-decree-2014/p-eafafcd57f1d64287f5463ef (cited), flemish-sewage-plant-discharge-decree-2014/p-bd6e5be734238273df198db7 (context), flemish-sewage-plant-discharge-decree-2014/p-3ac846472c69fc12ff7d0720 (cited), flemish-sewage-plant-discharge-decree-2014/p-95666e9fc9634b467beaf73c (context), flemish-sewage-plant-discharge-decree-2014/p-29361e8d12a648e6f96c6f0a (context), flemish-sewage-plant-discharge-decree-2014/p-c19928d3461a2b074766f8d5 (cited), flemish-sewage-plant-discharge-decree-2014/p-e9b2d9d0210027c2d8f09d24 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5eeea191-519c-437c-8d76-832016aeb6f5","kind":"obligation","title":"Flemish Government decree of 21 February 2014 on discharging industrial waste water onto a public sewage treatment plant, art. 10, first paragraph, third sentence (Codex version from 19 April 2014): for a discharge resulting from dewatering ('bronbemaling') the start and end dates in the timetable may be given as indicative, in which case the operator informs nv Aquafin of the actual start and end dates at the latest 48 hours after the start and after the end of the discharge respectively","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-sewage-plant-discharge-decree-2014","passageId":"p-eafafcd57f1d64287f5463ef","versionId":"1237948","versionStart":"2014-04-19","quote":"In geval van een lozing ten gevolge van een bronbemaling kan de begin- en einddatum indicatief aangegeven worden, waarbij de exploitant uiterlijk 48 uur na respectievelijk de start ende beëindiging van de lozing de nv Aquafin op de hoogte brengt van de werkelijke begin- en einddatum."},{"id":"e2","sourceId":"flemish-sewage-plant-discharge-decree-2014","passageId":"p-3ac846472c69fc12ff7d0720","versionId":"1237950","versionStart":"2014-04-19","quote":"Het saneringscontract vermeldt de contactgegevens en de procedure voor de melding van het begin- en eindtijdstip van de lozing."},{"id":"e3","sourceId":"flemish-sewage-plant-discharge-decree-2014","passageId":"p-c19928d3461a2b074766f8d5","versionId":"1380028","versionStart":"2019-01-01","quote":"18° de bronbemaling: bemaling die technisch noodzakelijk is voor de verwezenlijking van bouwkundige werken of de aanleg van openbare nutsvoorzieningen als vermeld in subrubriek 53.2 van de indelingslijst"}],"actor":{"text":"The operator ('exploitant') of a discharge resulting from dewatering ('bronbemaling': dewatering technically necessary for building works or the construction of public utilities, sub-rubric 53.2) under a sanitation contract with nv Aquafin.","evidenceIds":["e1","e3"]},"action":{"text":"Where the timetable gives the start and end dates as indicative, informs Aquafin of the actual start date at the latest 48 hours after the start and of the actual end date at the latest 48 hours after the end of the discharge; the contract states the contact details and procedure for that report (art. 12).","evidenceIds":["e1","e2"]},"conditions":[{"text":"The discharge results from dewatering and the start and end dates in the timetable are given as indicative ('kan ... indicatief aangegeven worden, waarbij ...').","evidenceIds":["e1"]}],"timing":[{"text":"At the latest 48 hours after the actual start and at the latest 48 hours after the actual end of the discharge.","evidenceIds":["e1"]}],"quantities":[{"text":"48 hours after the actual start and after the actual end of the discharge.","evidenceIds":["e1"]}],"limitations":["Source: flemish-sewage-plant-discharge-decree-2014 (Codex Vlaanderen WetgevingDocument 1023994, the Flemish Government decree of 21 February 2014), archived from Codex on 9 December 2026; Codex shows arts. 6, 10, 23, 25 and 29 in versions from 19 April 2014 and arts. 1, 9 and 22 in versions from 1 January 2019, all without an end date. A consolidation is not the Official Gazette: the Gazette texts were not read.","Art. 10 reads 'de start ende beëindiging' (sic); the quote keeps the source spelling. The 48-hour period is counted from the actual start and the actual end; calendar or working hours are not specified. Art. 10 ties the report to indicative dates ('waarbij'); whether a report is also due where the timetable gives fixed dates is not stated there.","Art. 12 (p-3ac846472c69fc12ff7d0720) requires the sanitation contract to state the contact details and the procedure for reporting the start and end time of the discharge; the form of the report therefore follows from the contract and was not assessed.","The timetable itself and its drawing up before the discharge (art. 10, first paragraph, first and second sentences, and second paragraph) are recorded in lk-bcdef1f4-9507-45c8-9cf6-cedfb3dea4a6; the nullity without a valid timetable (art. 10, third paragraph) in lk-db736c56-3905-4760-ae71-413eda225edd.","The other rules of the original record lk-4d4b032b-5974-42d5-acf8-3308a46ce843 are held in its successors lk-24398a0f-d212-4645-adcd-7583cb2141a2, lk-61bd4112-aed0-4a5e-af71-b7db78fadd6b, lk-e5e86b49-5175-4f50-ac65-3cb3c5dac59c, lk-db736c56-3905-4760-ae71-413eda225edd, lk-da7b3cbb-2023-4bc5-88d6-5b84b8b17869 (contract scope, application, timetable and 48-hour report, nullity, 28-day signature); lk-e5e86b49-5175-4f50-ac65-3cb3c5dac59c is itself split into lk-bcdef1f4-9507-45c8-9cf6-cedfb3dea4a6 (timetable content and its drawing up before the discharge) and lk-5eeea191-519c-437c-8d76-832016aeb6f5 (48-hour report of the actual dates for dewatering). The VLAREM II art. 5.53.6.1.3, § 5, consent rule for more than 10 m³ per hour and the sub-rubric 53.2 classification are recorded in lk-a1f28b26-9ed2-44e4-aa0c-e5e4a9fad2fd and lk-5875fe4f-d972-44ae-8b6a-f33198eb3a8d (see also lk-c6609597-61d5-4679-a3d0-26f2ce7bc3ac) and are not repeated here.","Who is the 'exploitant' of site dewatering (the contractor, the developer or the client) is not settled by the passages; which dewatering discharges need a sanitation contract is for the company to confirm with Aquafin.","For Flie: a site with dewatering could carry, as office data, the contract reference and a reminder to report the actual start and end to Aquafin within 48 hours, off by default under Company choices; Flie must not send the report or claim it was made unless the company records it.","LR5 improvement 2026-12-24: split from lk-e5e86b49-5175-4f50-ac65-3cb3c5dac59c after the blind Opus INITIAL_REVIEW claude-w25-rev-b of package lp-209c899219fc96b02a949969 (finding f1, ATOMICITY) found it compound; this record holds the 48-hour report of the actual dates for dewatering (art. 10, first paragraph, third sentence), now tied to the indicative-dates option as the reviewer's finding f2 asked, with art. 12 as context.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-e5e86b49-5175-4f50-ac65-3cb3c5dac59c","evidenceIds":["e1"],"note":"Atomic successor (art. 10, first paragraph, third sentence) of the compound record, from the same archived text."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-01-01","evidenceIds":["e3"],"note":"Start of the archived Codex Vlaanderen version of Art. 1 of the Flemish Government Decree of 21 February 2014, which holds the quoted definition of dewatering. Arts. 10 and 12, which hold the duty, are archived in versions from 19 April 2014, so the duty itself may be older."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-permit-free-acts-decree-2010-07-16-codex p-e07906a3f54ffa68effa23da (context by lk-efa803b5-894b-430b-be64-15480be4d6f6)

```text
13° het plaatsen van één verplaatsbare inrichting die voor bewoning kan worden gebruikt, zoals één woonwagen, kampeerwagen of tent, niet zichtbaar vanaf de openbare weg, zonder er effectief te wonen.
14° gebruikelijke technische constructies aan of op een woning, op voorwaarde dat ze niet meer dan drie meter boven de nok van de woning uitsteken. Deze vrijstelling geldt niet voor de plaatsing van zonnepanelen en zonneboilers, bovengrondse onderdelen van warmtepompen en airco’s;
15° de plaatsing van elektrische laadpalen;
16° de plaatsing van glasbollen, kledingcontainers en andere boven- of ondergrondse houders voor de selectieve verzameling en ophaling van afval, voor zover de gezamenlijke oppervlakte kleiner is dan tien vierkante meter.
```

### flemish-permit-free-acts-decree-2010-07-16-codex p-8d5a02cd361ce32266e5d129 (cited by lk-efa803b5-894b-430b-be64-15480be4d6f6)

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

### flemish-permit-free-acts-decree-2010-07-16-codex p-548eb1b5e1b68b3381633efa (cited by lk-efa803b5-894b-430b-be64-15480be4d6f6)

```text
12° de voorlopige opslag van afvalstoffen op hun plaats van productie, indien dit gebeurt in functie van een georganiseerde regelmatige afvoer van de afvalstoffen;
13° de plaatsing van glasbollen, kledingcontainers en andere boven- of ondergrondse houders voor de selectieve verzameling en ophaling van afval, voor zover de gezamenlijke oppervlakte kleiner is dan twintig vierkante meter;
14° de plaatsing van elektrische laadpalen.
```

### flemish-permit-free-acts-decree-2010-07-16-codex p-8b5b3156c0d179c4189c74dd (context by lk-efa803b5-894b-430b-be64-15480be4d6f6)

```text
Een omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor de plaatsing van volgende infrastructuur ter inrichting van een vrije zwemzone als vermeld in hoofdstuk 5.32, subafdeling 5.32.8.5 van het besluit van de Vlaamse regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne:
1° voorzieningen die voortvloeien uit de verplichtingen of maatregelen opgelegd bij titel II van het besluit van de Vlaamse regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne, of uit een risicobeoordeling als vereist door die regelgeving;
2° installaties voor het afbakenen, beveiligen en toegankelijk maken van de zwemzone, zoals steigers, infoborden, toegangsvoorzieningen, drijvende constructies, boeien en signalisatie;
3° basisvoorzieningen inzake hygiëne en afvalbeheer.
De vrijstelling, vermeld in het eerste lid, geldt wanneer aan al de volgende voorwaarden is voldaan:
1° het gaat om een vrije zwemzone die toegankelijk is of openbaar voor iedereen om te zwemmen, al dan niet binnen bepaalde openingstijden en al dan niet tegen betaling van een toegangsprijs;
2° de vrije zwemzone beschikt over een goedgekeurde risicoanalyse van het Departement Zorg en een akte name voor een melding van een vrije zwemzone;
3° het betreft geen gebouwen.
```

### flemish-permit-free-acts-decree-2010-07-16-codex p-b1ff0ae8d1443e6018721a46 (context by lk-efa803b5-894b-430b-be64-15480be4d6f6)

```text
De vrijstelling, vermeld in artikel 2.1, geldt alleen als de handelingen voldoen aan al de volgende voorwaarden :
1° de handelingen, vermeld in artikel 2.1, 1° tot en met 5°, 8° tot en met 9°, 11° tot en met 14° en 16°, worden volledig uitgevoerd binnen een straal van 30 meter van de betrokken hoofdzakelijk vergunde of vergund geachte residentiële woning of bedrijfswoning;
2° er wordt geen vergunningsplichtige functiewijziging doorgevoerd;
3° het aantal woongelegenheden blijft ongewijzigd;
4° ...
5° de handelingen, vermeld in art. 2.1, 8°, 11°, 12° en 13° zijn niet gesitueerd in ruimtelijk kwetsbaar gebied, met uitzondering van parkgebied;
6° de handelingen, vermeld in artikel 2.1, 2°, 2/1°, 3°, c) en d), van dit besluit, worden niet uitgevoerd:
a) in gebieden die erkend zijn als werelderfgoed of die in de bufferzone van het werelderfgoed liggen conform artikel 11 van de overeenkomst inzake de bescherming van het cultureel en natuurlijk erfgoed van de wereld, opgemaakt in Parijs op 16 november 1972;
b) aan gebouwen die opgenomen zijn in de vastgestelde inventaris van bouwkundig erfgoed, vermeld in artikel 4.1.1. van het Onroerenderfgoedbesluit van 16 mei 2014, maar die niet beschermd zijn.
```

### flemish-permit-free-acts-decree-2010-07-16-codex p-73566ae9256c5c4618935a55 (cited by lk-efa803b5-894b-430b-be64-15480be4d6f6)

```text
De vrijstelling, vermeld in artikel 3.1, geldt enkel als de handelingen voldoen aan de volgende voorwaarden :
1° de handelingen, vermeld in artikel 3.1, 1° tot en met 5° en 7°/2 tot en met 13°, worden volledig uitgevoerd binnen een straal van 30 meter van het betrokken hoofdzakelijk vergund of vergund geacht gebouw;
2° er wordt geen vergunningsplichtige functiewijziging uitgevoerd;
3° ...;
4° de handelingen, vermeld in artikel 3.1, 2°, 2/1°, 3°, c) en d), van dit besluit, worden niet uitgevoerd:
a) in gebieden die erkend zijn als werelderfgoed of die in de bufferzone van het werelderfgoed liggen conform artikel 11 van de overeenkomst inzake de bescherming van het cultureel en natuurlijk erfgoed van de wereld, opgemaakt in Parijs op 16 november 1972;
b) voor gebouwen die opgenomen zijn in de vastgestelde inventaris van bouwkundig erfgoed, vermeld in artikel 4.1.1. van het Onroerenderfgoedbesluit van 16 mei 2014, maar niet beschermd zijn.
```

### flemish-permit-free-acts-decree-2010-07-16-codex p-774b07d9e24996c05c6ddb79 (context by lk-efa803b5-894b-430b-be64-15480be4d6f6)

```text
Een omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor de plaatsing van constructies als aan al de volgende voorwaarden voldaan is:
1° het betreft geen gebouwen of verhardingen;
2° de constructies staan in functie van de bestaande industrie en bedrijvigheid;
3° de constructies worden opgericht binnen een straal van:
a) vijftig meter van het betrokken hoofdzakelijk vergund of vergund geacht gebouw of de betrokken hoofdzakelijk vergund of vergund geachte verharding als ze liggen binnen een afgebakend zeehavengebied;
b) dertig meter van het betrokken hoofdzakelijk vergund of vergund geacht gebouw in overige gebieden;
4° de constructies zijn niet hoger dan:
a) twintig meter als ze liggen binnen een afgebakend zeehavengebied;
b) tien meter in overige gebieden;
5° de totale oppervlakte van de van vergunning vrijgestelde constructies is niet groter dan:
a) 300 vierkante meter per projectzone als de constructies binnen een afgebakend zeehavengebied liggen;
b) 200 vierkante meter per projectzone in andere gebieden dan de gebieden vermeld in punt a);
6° de constructies liggen op minstens:
a) dertig meter van een woongebied in de ruime zin en van een ruimtelijk kwetsbaar gebied, niet zijnde parkgebied;
b) vijf meter van alle perceelsgrenzen;
7° de bereikbaarheid voor hulpdienstvoertuigen met inbegrip van brandweerwagens mag niet verminderd worden;
8° er is voldaan aan de bepalingen van artikel 4.4.
```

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

### flemish-rainwater-decree-2023 p-b3b325da54cf5b29399eb0f7 (context by lk-049eff59-18f7-46dc-a9b6-038018acc777, lk-2776d8fd-7067-4ba9-9090-f87e8a3f9644, lk-2b06169a-a12f-47c0-a4b4-6f1ee865daa2)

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

### flemish-permit-government-decree-2015 p-b5bbc4e943873d6c76e9e1a4 (context by lk-1605dee7-c12a-4e0d-bc1b-b7da7389de2d)

```text
§ 8. De adviesinstanties, vermeld in artikel 5 van het besluit van de Vlaamse Regering van 20 juli 2006 tot vaststelling van nadere regels voor de toepassing van de watertoets, tot aanwijzing van de adviesinstanties en tot vaststelling van nadere regels voor de adviesprocedure bij de watertoets, vermeld in artikel 1.3.1.1 van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018, verlenen advies in de gevallen, vermeld in artikel 3 van het voormelde besluit.
```

### flemish-permit-government-decree-2015 p-f82b7ec03008fe1cb3602f35 (cited by lk-1605dee7-c12a-4e0d-bc1b-b7da7389de2d)

```text
§ 9. De waterbeheerder verleent advies als een machtiging vereist is voor werken van verbetering en werken van wijziging aan onbevaarbare waterlopen van tweede en derde categorie conform artikel 12 en artikel 14 van de wet van 28 december 1967 betreffende de onbevaarbare waterlopen, tenzij de vergunningsaanvrager al over een machtiging voor die werken beschikt.
```

### flemish-permit-government-decree-2015 p-1399ee7fdb06c2a3860a0c1b (context by lk-1605dee7-c12a-4e0d-bc1b-b7da7389de2d)

```text
§ 10. Het havenbedrijf verleent advies als het voorwerp van de vergunningsaanvraag binnen een havengebied ligt waarvan de grenzen zijn vastgesteld conform artikel 3, § 1, van het decreet van 2 maart 1999 houdende het beleid en het beheer van de zeehavens.
```

### flemish-unnavigable-watercourses-act-1967-12-28 p-047e7d135d255598b84e83cf (context by lk-1605dee7-c12a-4e0d-bc1b-b7da7389de2d)

```text
Titel XVI van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid is van toepassing op de handhaving van deze wet en de uitvoeringsbesluiten ervan, met inbegrip van de verplichtingen die op grond daarvan worden opgelegd.
```

### flemish-unnavigable-watercourses-act-1967-12-28 p-de5c51e0c0605746399fec02 (cited by lk-1605dee7-c12a-4e0d-bc1b-b7da7389de2d)

```text
§ 1. Andere personen dan de bevoegde waterbeheerder mogen alleen inrichtingswerken of andere werken aan, over of onder de waterloop uitvoeren nadat ze daarvoor een machtiging van de bevoegde waterbeheerder hebben gekregen. De werken mogen de verwezenlijking van de goedgekeurde stroomgebiedbeheerplannen niet verhinderen en moeten verenigbaar zijn met de doelstellingen, vermeld in artikel 1.2.2 van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018.
De machtiging kan voorwaarden opleggen om de vermelde werken in overeenstemming te brengen met de vereisten uit het eerste lid.
Als de bevoegde waterbeheerder een gunstig advies uitbrengt in het kader van de aanvraag van een omgevingsvergunning voor stedenbouwkundige handelingen of voor het verkavelen van gronden, geldt dat als machtiging als de eventuele voorwaarden waarvan het gunstige advies afhankelijk wordt gemaakt, in de vergunning in kwestie worden opgelegd.
Het derde lid doet geen afbreuk aan artikel 9, § 2, noch aan het precaire recht van gebruik op het domein van de waterbeheerder.
De waterbeheerder oefent toezicht uit op de uitvoering van de werken zodat die verlopen volgens de afgeleverde machtiging en vergunningen.
Voor de waterlopen van de tweede en derde categorie bezorgt de bevoegde waterbeheerder binnen dertig dagen nadat hij de werken heeft goedgekeurd, de volgende gegevens van de uitgevoerde werken met impact op de ligging of het dwarsprofiel van de waterloop aan de provincie om de digitale atlas van de waterlopen en de publieke grachten te actualiseren:
1° de machtiging voor de werken, vermeld in het eerste lid, of de omgevings- vergunning met het geïntegreerde advies, vermeld in het derde lid;
2° een as-builtplan als dat beschikbaar is;
3° als er geen as-builtplan beschikbaar is, het uitvoeringsplan van de werken met de bijbehorende dwarsprofielen, dat bij de machtiging of de omgevingsvergunning hoort;
4° de datum van de controle van de werken door de waterbeheerder.
De Vlaamse Regering kan nadere regels bepalen over de wijze waarop het as- builtplan, vermeld in het zesde lid, 2°, of het uitvoeringsplan, vermeld in het zesde lid, 3°, wordt opgemaakt en bezorgd.
```

### flemish-unnavigable-watercourses-act-1967-12-28 p-e6f5412354b98af84ee298fa (context by lk-1605dee7-c12a-4e0d-bc1b-b7da7389de2d)

```text
§ 2. Tegen de beslissingen, vermeld in paragraaf 1, eerste lid, kan beroep worden ingesteld conform artikel 19, tweede tot en met vierde lid.
```

### flemish-unnavigable-watercourses-act-1967-12-28 p-7c24e8cfd3e6689c33a18ab4 (context by lk-1605dee7-c12a-4e0d-bc1b-b7da7389de2d)

```text
...
```

### flemish-unnavigable-watercourses-act-1967-12-28 p-9c8daa3ac5f3a6f4ad658112 (cited by lk-1605dee7-c12a-4e0d-bc1b-b7da7389de2d)

```text
...
```

### flemish-unnavigable-watercourses-act-1967-12-28 p-da246554e884a341863f179d (context by lk-1605dee7-c12a-4e0d-bc1b-b7da7389de2d)

```text
...
```

### flemish-permit-government-decree-2015 p-e2b0b9764399c6c94effe22f (context by lk-1605dee7-c12a-4e0d-bc1b-b7da7389de2d, lk-e1e73c04-7d98-49ed-b19f-a2a910cde4a9)

```text
Als een vergunningsaanvraag of een beroep betrekking heeft op twee of meer van de vergunningsplichten, vermeld in artikel 5, 1°, van het decreet van 25 april 2014, zijn de artikels die de adviesinstanties voor de vergunningsplichten in kwestie bepalen van toepassing. Daarbij hoeft dezelfde adviesinstantie als vermeld in artikel 35, 37, 38/1 of 38/3, maar één keer om advies gevraagd te worden en hoeft ze maar één advies uit te brengen.
Als de vergunningsaanvraag of beroep onderworpen is aan een milieubeoordeling conform artikel 4.3.3. van het DABM, worden de adviesinstanties vermeld in het eerste lid maar één keer om advies gevraagd en moeten ze maar één advies uitbrengen over de vergunningsaanvraag en het bijhorende project-MER.
```

### flemish-permit-government-decree-2015 p-ca4f905921452ab2c51a4dc9 (cited by lk-1605dee7-c12a-4e0d-bc1b-b7da7389de2d, lk-e1e73c04-7d98-49ed-b19f-a2a910cde4a9)

```text
§ 1. Over vergunningsaanvragen of beroepen die betrekking hebben op het uitvoeren van vergunningsplichtige stedenbouwkundige handelingen of op het verkavelen van gronden wordt advies verleend door de instanties en in de gevallen vermeld in dit artikel.
```

### flemish-permit-government-decree-2015 p-ed25387492a0db7a5762c33f (context by lk-1605dee7-c12a-4e0d-bc1b-b7da7389de2d, lk-e1e73c04-7d98-49ed-b19f-a2a910cde4a9)

```text
§ 2. De afdeling RO, bevoegd voor de omgevingsvergunning, verleent advies als het advies van de POVC of van de GOVC moet worden gevraagd.
De afdeling RO, bevoegd voor de omgevingsvergunning, kan subadviezen inwinnen van iedere dienst, instelling of organisatie die activiteiten ontwikkelt op het vlak van energie, leefmilieu, waterbeleid, landinrichting, natuurbehoud, ruimtelijke ordening, veiligheid of mobiliteit.
Tenzij het anders is bepaald in de adviesvraag, verlenen de instanties, vermeld in het tweede lid, het subadvies binnen een vervaltermijn van twintig dagen.
De vervaltermijn, vermeld in het derde lid, gaat in op de dag na de dag van ontvangst van de subadviesvraag.
Het tweede tot het vierde lid zijn niet van toepassing als de instanties, vermeld in het tweede lid, in het kader van de vergunningsaanvraag of het beroep over een eigen adviesbevoegdheid op het vlak van ruimtelijke ordening beschikken.
```

### flemish-permit-government-decree-2015 p-65f9fb143ed84aa3c02057bb (context by lk-2ddfadb2-0573-4b76-adda-4fe084915f44)

```text
§ 16. Het Directoraat-Generaal Luchtvaart van de Federale Overheidsdienst Mobiliteit en Vervoer wordt om advies verzocht en kan advies verlenen als het voorwerp van de vergunningsaanvraag betrekking heeft op een constructie die een van de hierna vermelde hoogtes overschrijdt :
1° zestig meter boven het maaiveld;
2° een hoogte die per gemeente of per duidelijk omschreven gebied ten opzichte van het maaiveld is bepaald.
Het departement stelt een eenvoudig consulteerbare digitale kaart ter beschikking, op basis van het gezamenlijk ontwerp van het Directoraat-Generaal Luchtvaart en de Defensiestaf. De kaart bepaalt de hoogte, vermeld in het eerste lid, 2°. Die hoogte wordt bepaald zodat de burgerlijke en militaire luchtvaartterreinen, de visuele luchtvaartroutes, de militaire luchtvaartzones en de burgerlijke en militaire luchtvaartinstallaties voor communicatie, navigatie en toezicht zijn beschermd.
```

### flemish-permit-government-decree-2015 p-9b3ae135b61a203066f323f7 (cited by lk-2ddfadb2-0573-4b76-adda-4fe084915f44)

```text
§ 17. De ASTRID-veiligheidscommissie, bedoeld in het koninklijk besluit van 25 juli 2008 tot vaststelling van de nadere regels voor de samenstelling en de werking van de ASTRID-veiligheidscommissie en tot precisering van de opdrachten daarvan, wordt om advies verzocht en kan advies verlenen als het voorwerp van de vergunningsaanvraag betrekking heeft op :
1° voor publiek toegankelijke bouw- en infrastructuurwerken waar, omwille van de dagelijkse activiteiten of bijzondere evenementen die er plaats vinden, een toeloop van meer dan 150 mensen te verwachten valt;
2° bouw- en infrastructuurwerken die beschikken over een ondergrondse ruimte, groter dan 25 m2, die voor het publiek toegankelijk is of waarin gevaarlijke stoffen of preparaten in de zin van artikel 1, § 2, van het koninklijk besluit van 11 januari 1993 tot regeling van de indeling, de verpakking en het kenmerken van gevaarlijke mengsels met het oog op het op de markt brengen of het gebruik ervan opgeslagen zijn;
3° bouw- en infrastructuurwerken die al dan niet toegankelijk zijn voor het publiek waarvan de grondoppervlakte meer dan 2.500 m2 bedraagt.
```

### flemish-permit-government-decree-2015 p-d76c3121494b946f84900ce7 (context by lk-2ddfadb2-0573-4b76-adda-4fe084915f44)

```text
§ 18. De entiteit van de Vlaamse Milieumaatschappij die bevoegd is voor lucht, verleent advies als aan al de volgende voorwaarden is voldaan:
1° bij de vergunningsaanvraag moet een project-MER gevoegd worden;
2° het voorwerp van de vergunningsaanvraag betreft een van de volgende handelingen:
a) de aanleg of uitbreiding van vliegvelden;
b) de aanleg, verbreding of verlegging van wegen;
c) zeehandelshavens;
d) de bouw of uitbreiding van stadsontwikkelingsprojecten;
e) industrieterreinontwikkeling;
f) de aanleg van themaparken en permanente race- en testbanen;
g) de aanleg van faciliteiten voor de overlading tussen vervoerswijzen en van overladingsstations;
h) spoorlijnen, tramlijnen, waterwegen en andere havens;3° het voorwerp van de vergunningsaanvraag ligt in de adviescontour, zoals bepaald op een eenvoudig consulteerbare digitale kaart, ter beschikking gesteld door de Vlaamse Milieumaatschappij op https://www.vmm.be, zoals geldig op de dag waarop de vergunningsaanvraag wordt ingediend.
```

### dangerous-mixtures-royal-decree-1993-01-11 p-24f469d5646dea0809b2b28c (context by lk-2ddfadb2-0573-4b76-adda-4fe084915f44)

```text
NL
FR
DE
Andere informatie en diensten van de overheid: www.belgium.be
Menu
Belgisch Staatsblad
Bijlage van de
Rechtspersonen
Justel
databank
FAQ
Home
Justel databank
Dossiernummer : 1993011150
Naar boven
Naar boven
```

### dangerous-mixtures-royal-decree-1993-01-11 p-6c6f8dcdbdf738d15bd34070 (cited by lk-2ddfadb2-0573-4b76-adda-4fe084915f44)

```text
Titel
1993025052
11 JANUARI 1993. - Koninklijk besluit tot regeling van de indeling, de verpakking en het kenmerken van gevaarlijke [mengsels] met het oog op het op de markt brengen of het gebruik ervan. <KB 2010-02-11/11, art. 26, 012; Inwerkingtreding : 01-03-2010> (NOTA : opgeheven bij KB 2010-02-11/11, art. 27, 012; Inwerkingtreding : 01-06-2015) ;(NOTA : Raadpleging van vroegere versies vanaf 26-10-1995 en tekstbijwerking tot 03-04-2014)
Bron: Volksgezondheid en Leefmilieu
Publicatie: 17 mei 1993
Nummer: 1993025052
bladzijde: 11334
Dossiernummer: 1993-01-11/50
Inwerkingtreding : 17 mei 1993
Opheffing : 1 juni 2015
Deze tekst wijzigt de volgende tekst:
1981000433
12 gearchiveerde versies
18 uitvoeringbesluiten
```

### dangerous-mixtures-royal-decree-1993-01-11 p-4b1d40b5cec457e51411550d (context by lk-2ddfadb2-0573-4b76-adda-4fe084915f44)

```text
Inhoudstafel
Definities. <KB 2002-07-17/44, art. 1, 008; Inwerkingtreding : 29-08-2002 en 2004-07-30; zie KB 2002-07-17/44, art. 7>
```

### dangerous-mixtures-royal-decree-1993-01-11 p-1aad9c5ee7160478910e8521 (context by lk-2ddfadb2-0573-4b76-adda-4fe084915f44)

```text
Tekst
Definities. <KB 2002-07-17/44, art. 1, 008; Inwerkingtreding : 29-08-2002 en 2004-07-30; zie KB 2002-07-17/44, art. 7>
```

### dangerous-mixtures-royal-decree-1993-01-11 p-adb8c976c0bc35340c762255 (cited by lk-2ddfadb2-0573-4b76-adda-4fe084915f44)

```text
Artikel 1.<KB 2002-07-17/44, art. 1, 008; Inwerkingtreding : 29-08-2002 en 2004-07-30; zie KB 2002-07-17/44, art. 7> § 1. In dit besluit wordt verstaan onder :
a) " stoffen " : chemische elementen en hun verbindingen, zoals zij voorkomen in natuurlijke toestand of bij de productie ontstaan, met inbegrip van alle additieven die nodig zijn voor het behoud van de stabiliteit van het product en alle onzuiverheden ten gevolge van het productieprocédé, doch met uitzondering van elk oplosmiddel dat kan worden afgescheiden zonder dat de stabiliteit van de stof wordt aangetast of de samenstelling ervan wordt gewijzigd;
b) " [3 mengsels]3 " : mengsels of oplossingen die bestaan uit twee of meer stoffen;
c) " polymeer " : een stof die bestaat uit moleculen welke worden gekenmerkt door een opeenvolging van één of meer soorten monomeereenheden, en die een gewichtsmeerderheid van moleculen bevat die bestaan uit ten minste drie monomeereenheden die op covalente wijze aan ten minste een andere monomeereenheid of andere reactieve stof zijn gebonden en bestaat uit minder dan een gewichtsmeerderheid aan moleculen van hetzelfde molecuulgewicht. Die moleculen moeten over een reeks molecuulgewichten verdeeld zijn, waarbij de verschillen in molecuulgewicht op de eerste plaats het gevolg zijn van verschillen in het aantal monomeereenheden. " Monomeereenheid " in de zin van deze definitie betekent de gereageerde vorm van een monomeer in een polymeer;
d) " op de markt brengen " : het ter beschikking stellen aan derden. Invoer in het douanegebied van de Gemeenschap wordt in de zin van dit besluit beschouwd als op de markt brengen;
e) " wetenschappelijk onderzoek en wetenschappelijke ontwikkeling " : wetenschappelijke proefneming, analyse of chemisch onderzoek in gecontroleerde omstandigheden; dit omvat de bepaling van intrinsieke eigenschappen, prestatie en werkzaamheid, alsmede wetenschappelijke onderzoeksactiviteiten in verband met productontwikkeling;
f) " productiegericht onderzoek en productiegerichte ontwikkeling " : verdere ontwikkeling van een stof waarbij de toepassingsgebieden van de stof worden getest met behulp van proefinstallaties of productie-experimenten;
g) " EINECS " (European Inventory of Existing Commercial Chemical Substances); de Europese inventaris van bestaande chemische handelsstoffen : deze inventaris bevat de definitieve lijst van alle stoffen die geacht worden op 18 september 1981 op de markt van de Gemeenschap voor te komen;
h) " Minister " : de Minister die het leefmilieu onder zijn bevoegdheid heeft of de door hem aangewezen ambtenaar.
[1 i) " Verordening (EG) nr. 1907/2006 " : de Verordening (EG) nr. 1907/2006 van het Europees Parlement en de Raad van 18 december 2006 inzake de registratie en beoordeling van en de vergunningverlening en beperkingen ten aanzien van chemische stoffen (REACH), tot oprichting van een Europees Agentschap voor chemische stoffen;
j) " Verordening (EG) nr. 1272/2008 " : de Verordening (EG) nr. 1272/2008 van het Europees Parlement en de Raad van 16 december 2008 betreffende de indeling, etikettering en verpakking van stoffen en mengsels tot wijziging en intrekking van de Richtlijnen 67/548/EEG en 1999/45/EG en tot wijziging van Verordening (EG) nr. 1907/2006.]1
§ 2. " Gevaarlijk " in de zin van dit besluit zijn de volgende stoffen en [3 mengsels]3 :
a) ontplofbare : stoffen en [3 mengsels]3 in vaste, vloeibare, pasta- of gelatineachtige toestand, die ook zonder de inwerking van zuurstof in de lucht exotherm kunnen reageren, hierbij snel gassen ontwikkelen en onder bepaalde (proef)voorwaarden detoneren, snel explosief verbranden of door verhitting bij gedeeltelijke afsluiting ontploffen;
b) oxiderende : stoffen en [3 mengsels]3 die bij aanraking met andere stoffen, met name ontvlambare stoffen, sterk exotherm reageren;
c) zeer licht ontvlambare : stoffen en [3 mengsels]3 in vloeibare toestand met een uiterst laag vlampunt en een laag kookpunt, alsmede gasvormige stoffen en [3 mengsels]3 die bij normale temperatuur en druk aan de lucht blootgesteld kunnen ontbranden;
d) licht ontvlambare :
- stoffen en [3 mengsels]3 die bij normale temperatuur aan de lucht blootgesteld, zonder toevoer van energie, in temperatuur kunnen stijgen en ten slotte kunnen ontbranden, of,
- vaste stoffen en [3 mengsels]3 die na kortstondige inwerking van een ontstekingsbron gemakkelijk kunnen ontbranden en na verwijdering van de ontstekingsbron blijven branden of gloeien, of,
- vloeibare stoffen en [3 mengsels]3 met een zeer laag vlampunt, of,
- stoffen en [3 mengsels]3 die bij aanraking met water of vochtige lucht een gevaarlijke hoeveelheid van zeer licht ontvlambare gassen ontwikkelen;
```

### dangerous-mixtures-royal-decree-1993-01-11 p-b81458d13cd128fab4ef5a90 (context by lk-2ddfadb2-0573-4b76-adda-4fe084915f44)

```text
e) ontvlambare : vloeibare stoffen en [3 mengsels]3 met een laag vlampunt;
f) zeer vergiftige : stoffen en [3 mengsels]3 waarvan reeds een zeer geringe hoeveelheid bij inademing of opneming via de mond of via de huid acute of chronische aandoeningen en zelfs de dood kan veroorzaken;
g) vergiftige : stoffen en [3 mengsels]3 waarvan reeds een geringe hoeveelheid bij inademing of opneming via de mond of via de huid acute of chronische aandoeningen en zelfs de dood kan veroorzaken;
h) schadelijke : stoffen en [3 mengsels]3 die bij inademing of opneming via de mond of via de huid acute of chronische gevaren en zelfs de dood kunnen veroorzaken;
i) bijtende : stoffen en [3 mengsels]3 die bij aanraking met levende weefsels daarop een vernietigende werking kunnen uitoefenen;
j) irriterende : niet-bijtende stoffen en [3 mengsels]3 die bij directe, langdurige of herhaalde aanraking met de huid of de slijmvliezen een ontsteking kunnen veroorzaken;
k) sensibiliserende : stoffen en [3 mengsels]3 die bij inademing of bij opneming via de huid aanleiding kunnen geven tot een zodanige reactie van hypersensibilisatie dat latere blootstelling aan de stof of het [2 mengsel]2 karakteristieke nadelige effecten veroorzaakt;
l) kankerverwekkende : stoffen en [3 mengsels]3 die bij inademing of bij opneming via de mond of via de huid kanker kunnen veroorzaken of de frequentie daarvan doen toenemen;
m) mutagene : stoffen en [3 mengsels]3 die bij inademing of bij opneming via de mond of via de huid erfelijke genetische afwijkingen kunnen veroorzaken of de frequentie daarvan doen toenemen;
n) voor de voortplanting vergiftige : stoffen of [3 mengsels]3 die bij inademing of bij opneming via de mond of via de huid niet-erfelijke afwijkingen bij het nageslacht en/of aantasting van de mannelijke of vrouwelijke voortplantingsfuncties of -vermogens veroorzaken, dan wel de frequentie daarvan doen toenemen;
o) milieugevaarlijke : stoffen en [3 mengsels]3 die, wanneer zij in het milieu terechtkomen, onmiddellijk of na verloop van tijd gevaar voor een of meer milieucompartimenten opleveren of kunnen opleveren.
----------
(1)<KB 2010-02-11/11, art. 11, 012; Inwerkingtreding : 01-03-2010>
(2)<KB 2010-02-11/11, art. 26, 012; Inwerkingtreding : 01-03-2010>
(3)<KB 2010-02-11/11, art. 26, 012; Inwerkingtreding : 01-03-2010>
Doelstellingen en toepassingsgebied. <KB 2002-07-17/44, art. 1, 008; Inwerkingtreding : 29-08-2002 en 2004-07-30; zie KB 2002-07-17/44, art. 7>
```

### reach-clp-implementation-royal-decree-2010-02-11 p-76e0128e0bb3827c8ff8d6dd (context by lk-2ddfadb2-0573-4b76-adda-4fe084915f44)

```text
Art. 26. In hetzelfde besluit worden de woorden " preparaat " respectievelijk " preparaten " telkens vervangen door de woorden " mengsel " respectievelijk " mengsels ".
```

### reach-clp-implementation-royal-decree-2010-02-11 p-510a78d6f7f6e0a6d35790d3 (cited by lk-2ddfadb2-0573-4b76-adda-4fe084915f44)

```text
Art. 27. Hetzelfde besluit wordt opgeheven op 1 juni 2015.
HOOFDSTUK IV. - Opheffingsbepalingen
```

### reach-clp-implementation-royal-decree-2010-02-11 p-3c9390a0ab5bf531d6b14aac (context by lk-2ddfadb2-0573-4b76-adda-4fe084915f44)

```text
Art. 28. Opgeheven worden :
1° het koninklijk besluit van 25 februari 1996 tot beperking van het op de markt brengen en van het gebruik van bepaalde gevaarlijke stoffen en preparaten, gewijzigd bij de koninklijke besluiten van 20 maart 2001, 25 oktober 2002, 26 april 2003, 15 maart 2004, 15 juli 2004, 17 februari 2005, 6 juli 2006, 10 november 2006, 14 maart 2007 en 2 november 2007;
2° het koninklijk besluit van 5 oktober 1998 tot beperking van het op de markt brengen en van het gebruik van bepaalde gevaarlijke stoffen en preparaten, gewijzigd bij de koninklijke besluiten van 9 januari 2000, 28 september 2000, 18 juli 2002, 11 juni 2004, 14 maart 2007 en 26 april 2007;
3° het koninklijk besluit van 18 juni 2003 tot beperking van het op de markt brengen en van het gebruik van bepaalde gevaarlijke stoffen en preparaten, gewijzigd bij de koninklijke besluiten van 15 maart 2004 en 9 februari 2007;
HOOFDSTUK V. - Slotbepalingen
```

### reach-clp-implementation-royal-decree-2010-02-11 p-efb2a35bff75b00bebf2845d (context by lk-2ddfadb2-0573-4b76-adda-4fe084915f44)

```text
Tekst
HOOFDSTUK I. - Algemene bepalingen
```

### reach-clp-implementation-royal-decree-2010-02-11 p-2a1ce330c2735f9ef5900774 (cited by lk-2ddfadb2-0573-4b76-adda-4fe084915f44)

```text
Artikel 1. Dit besluit heeft als doel de implementatie in Belgisch recht van de artikelen 31, 139 en 140 van de Verordening (EG) nr. 1907/2006 van het Europees Parlement en de Raad van 18 december 2006 inzake de registratie en beoordeling van en de vergunningverlening en beperkingen ten aanzien van chemische stoffen (REACH), tot oprichting van een Europees Agentschap voor chemische stoffen, en van de artikelen 45, 55, 56 en 60 van de Verordening (EG) nr. 1272/2008 van het Europees Parlement en de Raad van 16 december 2008 betreffende de indeling, etikettering en verpakking van stoffen en mengsels tot wijziging en intrekking van de Richtlijnen 67/548/EEG en 1999/45/EG en tot wijziging van Verordening (EG) nr. 1907/2006.
HOOFDSTUK II. - Wijzigingen van het koninklijk besluit van 24 mei 1982 houdende reglementering van het in de handel brengen van stoffen die gevaarlijk kunnen zijn voor de mens of voor zijn leefmilieu
```

### reach-clp-implementation-royal-decree-2010-02-11 p-e3241fdf01ea802bdc593ec2 (context by lk-2ddfadb2-0573-4b76-adda-4fe084915f44)

```text
Art. 2. In artikel 1 van het koninklijk besluit van 24 mei 1982 houdende reglementering van het in de handel brengen van stoffen die gevaarlijk kunnen zijn voor de mens of voor zijn leefmilieu, ingevoegd bij koninklijk besluit van 13 november 1997, en gewijzigd bij koninklijk besluit van 28 mei 2008, worden volgende wijzigingen aangebracht :
1° in paragraaf 2, 1°, wordt punt b) opgeheven;
2° paragraaf 3 wordt aangevuld met een lid q), luidende :
" q) " Verordening (EG) nr. 1272/2008 " : de Verordening (EG) nr. 1272/2008 van het Europees Parlement en de Raad van 16 december 2008 betreffende de indeling, etikettering en verpakking van stoffen en mengsels tot wijziging en intrekking van de Richtlijnen 67/548/EEG en 1999/45/EG en tot wijziging van Verordening (EG) nr. 1907/2006. "
```

### eu-clp-regulation-1272-2008 p-01117a3835d78b13debedc44 (context by lk-2ddfadb2-0573-4b76-adda-4fe084915f44)

```text
b) in de kolom „Beperkingsvoorwaarden” van de tabel wordt vermelding 28 als volgt gewijzigd:
i) punt 1, tweede streepje, wordt vervangen door:
— „—
hetzij de in deel 3 van bijlage I bij Verordening (EG) nr. 1272/2008 vastgestelde desbetreffende algemene concentratiegrens.”;
ii) punt 2, onder d), wordt vervangen door:
„d)
kunstschilderverven die onder Verordening (EG) nr. 1272/2008 vallen.”.
```

### eu-clp-regulation-1272-2008 p-84cb9aff4dccf35bf40ed49b (cited by lk-2ddfadb2-0573-4b76-adda-4fe084915f44)

```text
Artikel 60
Intrekking
Richtlijn 67/548/EEG en Richtlijn 1999/45/EG worden met ingang van 1 juni 2015 ingetrokken.
```

### eu-clp-regulation-1272-2008 p-a9868fb69f7516fdea69d605 (cited by lk-2ddfadb2-0573-4b76-adda-4fe084915f44)

```text
Artikel 61
Overgangsbepalingen
1. Tot 1 december 2010 worden stoffen ingedeeld, geëtiketteerd en verpakt overeenkomstig Richtlijn 67/548/EEG.
Tot 1 juni 2015 worden mengsels ingedeeld, geëtiketteerd en verpakt overeenkomstig Richtlijn 1999/45/EG.
2. In afwijking van artikel 62, tweede alinea, van deze verordening en in aanvulling op de voorschriften van lid 1 van dit artikel, mogen stoffen en mengsels respectievelijk vóór 1 december 2010 en 1 juni 2015 overeenkomstig deze verordening worden ingedeeld, geëtiketteerd en verpakt. In dat geval zijn de etiketterings- en verpakkingsbepalingen van de Richtlijnen 67/548/EEG en 1999/45/EG niet van toepassing.
3. Van 1 december 2010 tot en met 1 juni 2015 worden stoffen zowel overeenkomstig Richtlijn 67/548/EEG als overeenkomstig deze verordening ingedeeld. Zij worden overeenkomstig deze verordening geëtiketteerd en verpakt.
4. In afwijking van artikel 62, tweede alinea, van deze verordening, behoeven stoffen die overeenkomstig Richtlijn 67/548/EEG zijn ingedeeld, verpakt en geëtiketteerd en reeds vóór 1 december 2010 op de markt zijn gebracht, tot 1 december 2012 niet overeenkomstig deze verordening opnieuw te worden geëtiketteerd of verpakt.
In afwijking van artikel 62, tweede alinea, van deze verordening hoeven mengsels die overeenkomstig Richtlijn 1999/45/EG zijn ingedeeld, verpakt en geëtiketteerd en reeds vóór 1 juni 2015 op de markt zijn gebracht, tot 1 juni 2017 niet overeenkomstig deze verordening opnieuw te worden geëtiketteerd of verpakt.
5. Indien een stof of mengsel vóór 1 december 2010 respectievelijk 1 juni 2015 al overeenkomstig Richtlijn 67/548/EEG of Richtlijn 1999/45/EG is ingedeeld, kunnen fabrikanten, importeurs en downstreamgebruikers de indeling van de stof of het mengsel wijzigen met behulp van de omzettingstabel in bijlage VII.
6. De lidstaten kunnen tot 1 december 2011 bestaande en striktere indelings- en etiketteringsstelsels voor in bijlage VI, deel 3, van deze verordening vermelde stoffen handhaven, mits van die indelingen en etiketteringselementen overeenkomstig de vrijwaringsclausule van Richtlijn 67/548/EEG vóór 20 januari 2009 aan de Commissie kennis is gegeven en de lidstaat vóór 1 juni 2009 bij het Agentschap overeenkomstig artikel 37, lid 1, van deze verordening een voorstel voor harmonisering van de betrokken indeling en etikettering indient.
Als voorwaarde geldt dat de Commissie, overeenkomstig de vrijwaringclausule van Richtlijn 67/548/EEG, vóór 20 januari 2009 over het voorstel voor indeling en etikettering nog geen besluit heeft genomen.
Indien het in de eerste alinea bedoelde voorstel voor geharmoniseerde indeling en etikettering niet, dan wel in een gewijzigde vorm, overeenkomstig artikel 37, lid 5, is vermeld in deel 3 van bijlage VI, geldt de in de eerste alinea genoemde vrijstelling niet meer.
▼M37
7. Voor stoffen en mengsels die zijn ingedeeld, geëtiketteerd en verpakt overeenkomstig artikel 5, artikel 6, leden 3 en 4, artikel 9, leden 3 en 4, artikel 10, artikel 25, lid 3, artikel 29, en punt 1.5.1.2 van bijlage I, punt 1.5.2.4.1 van bijlage I, zoals van toepassing op9 december 2024, en die in de handel zijn gebracht vóór 1 juli 2026 is niet vereist dat zij worden ingedeeld, geëtiketteerd en verpakt overeenkomstig deze verordening zoals gewijzigd door Verordening (EU) 2024/2865 van het Europees Parlement en de Raad ( 7 ) tot 1 juli 2028.
8. Voor stoffen en mengsels die zijn ingedeeld, geëtiketteerd en verpakt overeenkomstig artikel 18, lid 3, artikel 31, lid 3, en punt 1.2.1 van bijlage I zoals van toepassing op 9 december 2024 en die vóór 1 januari 2027 in de handel zijn gebracht, is niet vereist dat zij worden ingedeeld, geëtiketteerd en verpakt overeenkomstig deze verordening zoals gewijzigd door Verordening (EU) 2024/2865 (7) uiterlijk op 1 januari 2029.
▼B
```

### eu-clp-regulation-1272-2008 p-999d4913b9797b9ff332b9ae (context by lk-2ddfadb2-0573-4b76-adda-4fe084915f44)

```text
Artikel 62
Inwerkingtreding
Deze verordening treedt in werking op de twintigste dag volgende op die van haar bekendmaking in het Publicatieblad van de Europese Unie.
De titels II, III en IV zijn voor stoffen van toepassing met ingang van 1 december 2010 en voor mengsels met ingang van 1 juni 2015.
Deze verordening is verbindend in al haar onderdelen en is rechtstreeks toepasselijk in elke lidstaat.
BIJLAGE I
VOORSCHRIFTEN VOOR DE INDELING EN ETIKETTERING VAN GEVAARLIJKE STOFFEN EN MENGSELS
Deze bijlage bevat de criteria voor de indeling in gevarenklassen en in onderverdelingen daarvan, alsmede nadere bepalingen voor de toepassing van die criteria.
1. DEEL 1: ALGEMENE BEGINSELEN VOOR DE INDELING EN ETIKETTERING
1.0. Definities
Gas: een stof die
i) bij 50 oC een dampspanning heeft van meer dan 300 kPa (absoluut); of
ii) bij 20 oC volledig gasvormig is bij een standaarddruk van 101,3 kPa;
Vloeistof: een stof die of een mengsel dat
i) bij 50 oC een dampspanning heeft van maximaal 300 kPa (3 bar);
ii) bij 20 oC en een standaarddruk van 101,3 kPa niet volledig gasvormig is;
iii) en een smeltpunt of beginsmeltpunt heeft van 20 oC of minder bij een standaarddruk van 101,3 kPa;
Vaste stof: een stof die of een mengsel dat niet beantwoordt aan de definities van vloeistof of gas.
1.1. Indeling van stoffen en mengsels
1.1.0. Samenwerking om aan de voorschriften van deze verordening te voldoen
```

### eu-clp-regulation-1272-2008 p-8e8b133d626665d0406ae3b0 (context by lk-2ddfadb2-0573-4b76-adda-4fe084915f44)

```text
33. „onderverdeling”: onderscheid binnen gevarenklassen op basis van de blootstellingsroute of de aard van de effecten;
34. „M-factor”: een vermenigvuldigingsfactor. Deze is van toepassing op de concentratie van een stof die ingedeeld is als gevaarlijk voor het aquatisch milieu, acuut categorie 1 of chronisch categorie 1, en die gebruikt wordt om middels de sommatiemethode de indeling te bepalen van een mengsel waarin de stof aanwezig is;
35. „pakket”: het volledige verpakkingsproduct, bestaande uit de verpakking en de inhoud;
36. „verpakking”: een of meer houders en andere onderdelen of materialen die nodig zijn om de inhoud te bevatten en andere veiligheidsfuncties te vervullen;
37. „tussenverpakking”: verpakkingsmiddel tussen de binnenverpakkingen of de voorwerpen en de buitenverpakking;
▼M37
38. “acutetoxiciteitsschattingen”: numerieke waarden die worden gebruikt om stoffen en mengsels in te delen in een van de vier acutetoxiciteitscategorieën op basis van de orale of dermale blootstellingsroute of blootstellingsroute via inademing;
39. “gegevensdrager”: een streepjescode die, een tweedimensionaal symbool dat of een ander medium voor het automatisch identificeren en lezen van gegevens dat met een apparaat kan worden gelezen;
40. “navulling”: handeling waarbij een consument of een professionele gebruiker een verpakking vult met een gevaarlijke stof die of een gevaarlijk mengsel dat door een leverancier wordt aangeboden in het kader van een handelsactiviteit, al dan niet tegen betaling;
41. “navulpunt”: een plaats waar een leverancier gevaarlijke stoffen of mengsels aanbiedt die consumenten of professionele gebruikers door middel van navulling kunnen kopen, ofwel handmatig ofwel door middel van automatische of semi-automatische apparatuur.
▼B
```

### eu-clp-regulation-1272-2008 p-61cd2a31e9b52b3136954791 (cited by lk-2ddfadb2-0573-4b76-adda-4fe084915f44)

```text
Artikel 3
Gevaarlijke stoffen en mengsels en specificatie van de gevarenklassen
Een stof of mengsel waarvoor de criteria voor fysische gevaren, gezondheidsgevaren of milieugevaren van de delen 2 tot en met 5 van bijlage I vervuld zijn, is gevaarlijk en wordt ingedeeld in de toepasselijke gevarenklassen van die bijlage.
Indien in bijlage I de gevarenklassen onderverdeeld zijn op grond van de blootstellingsroute of de aard van de effecten, wordt de stof of het mengsel volgens die onderverdeling ingedeeld.
```

### eu-clp-regulation-1272-2008 p-d96e06a8aeaa6bdf07a449d1 (context by lk-2ddfadb2-0573-4b76-adda-4fe084915f44)

```text
Artikel 4
Algemene indelings-, etiketterings- en verpakkingsverplichtingen
1. Fabrikanten, importeurs en downstreamgebruikers delen stoffen en mengsels in overeenkomstig titel II alvorens zij ze in de handel brengen.
2. Onverminderd de in lid 1 bedoelde verplichtingen, delen fabrikanten, producenten van voorwerpen en importeurs stoffen die niet op de markt verkrijgbaar zijn in overeenkomstig titel II:
a) indien een stof op grond van artikel 6, artikel 7, lid 1 of lid 5, artikel 17 of artikel 18 van Verordening (EG) nr. 1907/2006 moet worden geregistreerd;
b) indien een stof op grond van artikel 7, lid 2, of artikel 9 van Verordening (EG) nr. 1907/2006 moet worden aangemeld.
▼M37
3. Indien voor een stof een geharmoniseerde indeling en etikettering overeenkomstig titel V geldt op grond van een vermelding in deel 3 van bijlage VI wordt de stof overeenkomstig die vermelding ingedeeld en wordt de indeling van de stof overeenkomstig titel II voor de onder die vermelding vallende gevarenklassen, onderverdelingen, of vormen of fysische toestanden niet bepaald.
De geharmoniseerde indeling van die stof is van toepassing op alle vormen of fysische toestanden ervan, tenzij een vermelding in deel 3 van bijlage VI bepaalt dat een geharmoniseerde indeling van toepassing is op een specifieke vorm of fysische toestand van die stof.
Wanneer de stof echter ook binnen een of meer gevarenklassen of onderverdelingen daarvan valt of zich in een vorm of fysische toestand bevindt die niet onder een vermelding in bijlage VI, deel 3, valt, wordt voor die gevarenklassen, onderverdelingen en vormen of fysische toestanden de indeling van die stof bepaald overeenkomstig titel II.
▼B
4. Indien een stof of mengsel als gevaarlijk is ingedeeld, zorgen de leveranciers ervoor dat die stof of dat mengsel geëtiketteerd en verpakt wordt overeenkomstig de titels III en IV voordat zij het in de handel brengen.
5. Bij het vervullen van hun verantwoordelijkheden als bedoeld in lid 4, kunnen distributeurs de indeling van een stof of mengsel gebruiken zoals die overeenkomstig titel II door een actor in de toeleveringsketen is bepaald.
6. Bij het vervullen van hun verantwoordelijkheden als bedoeld in de leden 1 en 4, kunnen downstreamgebruikers de indeling van een stof of mengsel gebruiken zoals die overeenkomstig titel II door een actor in de toeleveringsketen is bepaald, mits zij de samenstelling van de stof of het mengsel niet wijzigen.
7. Een mengsel als bedoeld in bijlage II, deel 2, dat een stof bevat die als gevaarlijk is ingedeeld, mag niet in de handel worden gebracht, tenzij het overeenkomstig titel III is geëtiketteerd.
8. Voor de toepassing van deze verordening worden de in bijlage I, punt 2.1, bedoelde voorwerpen ingedeeld, geëtiketteerd en verpakt overeenkomstig de voorschriften voor stoffen en mengsels, voordat zij in de handel worden gebracht.
9. Leveranciers in een toeleveringsketen werken samen om aan de indelings-, etiketterings- en verpakkingsverplichtingen van deze verordening te voldoen.
10. Stoffen en mengsels worden uitsluitend in de handel gebracht indien zij voldoen aan deze verordening.
▼M37
11. Een stof of mengsel wordt alleen in de handel gebracht als een in de Unie gevestigde leverancier die op het etiket wordt vermeld, tijdens een industriële of beroepsactiviteit voldoet aan de voorschriften van deze verordening met betrekking tot de desbetreffende stoffen of het desbetreffende mengsel.
```

### flemish-permit-government-decree-2015 p-49140de76a0eb576114d7cfe (context by lk-3f9e418e-779b-4035-9e8a-0bb0de7d9426)

```text
De vergunningsduur neemt een aanvang op de dag dat conform artikel 35 en 49 van het decreet van 25 april 2014 mag worden gebruikgemaakt van de omgevingsvergunning. Als een schorsend administratief beroep wordt ingesteld tegen de beslissing of een onderdeel daarvan, neemt de vergunningsduur een aanvang op de dag na :
1° de dag van betekening van de definitieve beslissing;
2° het verstrijken van de termijn als er geen beslissing is genomen binnen de vastgestelde of in voorkomend geval verlengde termijn, conform artikel 66 van het decreet;
3° de dag van betekening van de onontvankelijk- of onvolledigverklaring, vermeld in artikel 58, tweede lid, van het decreet van 25 april 2014.
In het geval meerdere schorsende administratieve beroepen zijn ingesteld tegen eenzelfde beslissing in eerste administratieve aanleg, neemt de vergunningsduur een aanvang op de laatste dag waarop uitspraak gedaan wordt over de ingestelde beroepen.
```

### flemish-permit-government-decree-2015 p-ab1456ab2f9d0acc6f1f116d (cited by lk-3f9e418e-779b-4035-9e8a-0bb0de7d9426)

```text
Tenzij het uitdrukkelijk anders is bepaald, wordt in deze afdeling verstaan onder beslissing : een uitdrukkelijke of stilzwijgende beslissing over een vergunningsaanvraag.
```

### flemish-permit-government-decree-2015 p-34daacbefac5f66ac4e0bfd0 (cited by lk-3f9e418e-779b-4035-9e8a-0bb0de7d9426)

```text
De beslissing over een omgevingsvergunning wordt bekendgemaakt door :
1° in voorkomend geval, de aanplakking van een affiche op de plaats waar het voorwerp van de vergunningsaanvraag uitgevoerd zal worden, conform artikel 59;
2° de publicatie op de website van de gemeente waar het voorwerp van de vergunningsaanvraag uitgevoerd zal worden, conform artikel 60;
3° in voorkomend geval, de publicatie in een dag- of weekblad, conform artikel 61;
4° in voorkomend geval, de individuele kennisgeving, conform artikel 62;
5° de analoge of digitale terinzagelegging van de beslissing in het gemeentehuis van de gemeente waar het voorwerp van de vergunningsaanvraag uitgevoerd zal worden, conform artikel 63.
In afwijking van het eerste lid wordt een beslissing over vergunningsaanvragen voor projecten of voor veranderingen aan projecten die uitsluitend mobiele of verplaatsbare inrichtingen of activiteiten omvatten, bekendgemaakt door :
1° in voorkomend geval, de aanplakking van een affiche aan :
a) het gemeentehuis van de gemeente waar het voorwerp van de vergunningsaanvraag uitgevoerd zal worden in geval van mobiele of verplaatsbare inrichtingen of activiteiten in één gemeente, conform artikel 59 van dit besluit;
b) het provinciehuis van de provincie of provincies waar het voorwerp van de vergunningsaanvraag voor bovengemeentelijke mobiele of verplaatsbare projecten uitgevoerd zal worden, conform artikel 59 van dit besluit;
2° de publicatie op de website van de bevoegde overheid, conform artikel 60 van dit besluit. Die publicatie geldt als aanplakking, als vermeld in artikel 35, eerste lid, artikel 49, eerste lid, en artikel 54, 3°, van het decreet van 25 april 2014;
3° in voorkomend geval, de publicatie in een dag- of weekblad, conform artikel 61 van dit besluit;
4° in voorkomend geval, de individuele kennisgeving, conform artikel 62 van dit besluit;
5° de analoge of digitale terinzagelegging van de beslissing in :
a) het gemeentehuis van de gemeente waar het voorwerp van de vergunningsaanvraag uitgevoerd zal worden in geval van mobiele of verplaatsbare inrichtingen of activiteiten in één gemeente, conform artikel 63 van dit besluit;
b) het provinciehuis van de provincie of provincies waar het voorwerp van de vergunningsaanvraag voor bovengemeentelijke mobiele of verplaatsbare projecten uitgevoerd zal worden, conform artikel 63 van dit besluit.
```

### flemish-permit-government-decree-2015 p-695c7afd66b9b0dd91580af5 (context by lk-3f9e418e-779b-4035-9e8a-0bb0de7d9426)

```text
De gemeente stelt de tekst ter beschikking die gebruikt wordt voor de bekendmaking, vermeld in artikel 56, eerste lid, 1° tot en met 3°, en tweede lid, 1° tot en met 3°.
De tekst, vermeld in het eerste lid, bevat minstens de volgende gegevens :
1° op welke vergunningsplicht of vergunningsplichten, vermeld in artikel 5 van het decreet van 25 april 2014, de aanvraag betrekking heeft;
1/1° een beknopte omschrijving van het voorwerp van de vergunningsaanvraag;
2° de ligging van het voorwerp van de vergunningsaanvraag;
3° de naam van de aanvrager of exploitant. Als de aanvraag wordt ondertekend door een natuurlijk persoon namens een rechtspersoon, wordt alleen de naam van de rechtspersoon vermeld;
4° de overheid die de beslissing heeft genomen;
5° de plaats waar de beslissing ter inzage ligt;
6° de mogelijkheid en de modaliteiten om beroep tegen de genomen beslissing in te stellen.
```

### flemish-permit-government-decree-2015 p-b033d1d21b53676655cc739a (context by lk-78d679ee-5d26-4dcc-a22a-b043401cb703)

```text
Met toepassing van artikel 14/1, vijfde lid, en in afwijking van artikel 14/1, tweede lid, van het decreet van 25 april 2014, worden meldingen digitaal ingediend.
```

### flemish-permit-government-decree-2015 p-e66cd6e0167741ef6015116b (cited by lk-78d679ee-5d26-4dcc-a22a-b043401cb703)

```text
Melding van de overdracht van een vergunning voor de exploitatie van een ingedeelde inrichting of activiteit
OV-04-191001
/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
Waarvoor dient dit formulier?
U kunt met dit formulier een melding indienen van:
- de overdracht van een milieuvergunning;
- de overdracht van een omgevingsvergunning voor de exploitatie van een ingedeelde inrichting of activiteit.
Een loutere naamsverandering van een exploitant is geen overdracht en moet dus niet gemeld worden.
Hoe vult u dit formulier in?
De aanvraag bestaat uit:
een hoofdformulier: dit aanvraagformulier;
een nevenformulier: de addenda.
Bij sommige vragen wordt u doorverwezen naar addenda waar u een vraag moet beantwoorden of waar u gedetailleerde informatie krijgt over documenten die u bij uw aanvraag moet voegen. Als het omgevingsloket bij specifieke vragen alleen de mogelijkheid biedt om gestructureerde velden in te vullen, bent u verplicht die velden in te vullen. U mag die informatie niet elders opladen.
```

### flemish-permit-government-decree-2015 p-e39d50677352962150c226ee (context by lk-78d679ee-5d26-4dcc-a22a-b043401cb703)

```text
1. Algemene gegevens
1.1
Vul de identificatiegegevens van de melding van de overdracht in.
naam van de overdracht
eigen referentie
```

### flemish-permit-government-decree-2015 p-8349a9db556a545c61a388ae (context by lk-78d679ee-5d26-4dcc-a22a-b043401cb703)

```text
2. Gegevens van de ingedeelde inrichting of activiteit
2.1
Geef een korte, niet-technische omschrijving van de ingedeelde inrichting of activiteit in een document dat u als bijlage C1 bij dit formulier voegt.
2.2
Waar ligt de ingedeelde inrichting of activiteit?
Als de ingedeelde inrichting of activiteit geen adres heeft, beschrijft u de ligging in een document dat u als bijlage C2 bij dit formulier voegt. Het inrichtingsnummer hoeft u alleen in te vullen als de ingedeelde inrichting of activiteit al over een inrichtingsnummer beschikt.
straat en nummer
postnummer en gemeente
inrichtingsnummer
2.3
Teken het situeringsplan volgens de richtlijnen, vermeld in addendum A1, en voeg het als bijlage A1 bij dit formulier.
2.4
Voeg de gegevens die gevraagd worden in addendum C14 als bijlage C14 bij dit formulier om een overzicht te geven van de voor de ingedeelde inrichting of activiteit geacteerde meldingen, de actueel geldende milieuvergunningen en de door de minister verleende afwijkingen. U hoeft bijlage C14 alleen bij dit formulier te voegen als er nog geen omgevingsvergunning voor de exploitatie of verandering van een ingedeelde inrichting of activiteit is verkregen.
```

### flemish-permit-government-decree-2015 p-5701eba84a2f7c2c8cbd1188 (cited by lk-78d679ee-5d26-4dcc-a22a-b043401cb703)

```text
3. Gegevens over de procedure
3.1
Als er een dossiertaks betaald moet worden, voegt u het betalingsbewijs als bijlage F2 bij dit formulier.
3.2
Heeft de melding van de overdracht betrekking op een Vlaams of een provinciaal project?
De lijsten waarin is opgenomen of een project Vlaams of provinciaal is, vindt u op www.omgevingsloket.be.
een Vlaams project of een onderdeel ervan. Welke rubrieken van de lijst van Vlaamse projecten zijn van toepassing?
een provinciaal project dat geen Vlaams project of een onderdeel ervan is. Welke rubrieken van de lijst van provinciale projecten zijn van toepassing?
noch een Vlaams project, noch een provinciaal project, noch een onderdeel ervan
```

### flemish-permit-government-decree-2015 p-432c1e8ea46fc1ea03c6928a (context by lk-78d679ee-5d26-4dcc-a22a-b043401cb703)

```text
4. Gegevens van de vorige exploitant
4.1
Kruis aan wat van toepassing is.
Neem de gegevens van eventuele mede-exploitanten op in addendum H1 en voeg het als bijlage H1 bij dit formulier.
De vorige exploitant is een natuurlijk persoon. Ga naar vraag 4.2.
De vorige exploitant is een rechtspersoon. Ga naar vraag 4.3.
4.2
Vul de gegevens in van de vorige exploitant van de ingedeelde inrichting of activiteit.
Als de exploitant geen rijksregisternummer heeft, hoeft u het rijksregisternummer niet in te vullen. Als u deze vraag beantwoord hebt, gaat u naar vraag 4.5.
aanspreektitel
de heer
mevrouw
voornaam
achternaam
rijksregisternummer
4.3
Vul de gegevens in van de vorige exploitant van de ingedeelde inrichting of activiteit.
Als de exploitant een buitenlandse onderneming of een onderneming in oprichting is, hoeft u het ondernemingsnummer niet in te vullen.
naam
rechtsvorm
```

### flemish-permit-government-decree-2015 p-210d1e485da16de9934cc604 (context by lk-78d679ee-5d26-4dcc-a22a-b043401cb703)

```text
6. Overzichtslijst van de bijlagen
6.1
Kruis de bijlagen aan die u bij dit formulier voegt.
bijlage A1: situeringsplan
bijlage C1: korte, niet-technische omschrijving van het voorwerp van de aanvraag
bijlage C2: ligging van de ingedeelde inrichting of activiteit
bijlage C14: overzicht van de geacteerde meldingen, de actuele milieuvergunningen en de door de minister verleende afwijkingen
bijlage F2: bewijs van betaling van dossiertaks
bijlage H1: gegevens van de mede-exploitant
```

### flemish-permit-government-decree-2015 p-c9e3c6766e6d8eddb339fbed (cited by lk-78d679ee-5d26-4dcc-a22a-b043401cb703)

```text
7. Ondertekening door de vorige exploitant
7.1
Vul de onderstaande verklaring in.
Ik verklaar dat alle gegevens in dit formulier en in de bijgevoegde bijlagen correct en volledig zijn ingevuld.
datum
dag
maand
jaar
handtekening
voor- en achternaam
```

### flemish-permit-government-decree-2015 p-aaaf6ce63de61d159d3d2665 (cited by lk-78d679ee-5d26-4dcc-a22a-b043401cb703)

```text
8. Ondertekening door de nieuwe exploitant
8.1
Vul de onderstaande verklaring in.
Ik verklaar dat alle gegevens in dit formulier en in de bijgevoegde bijlagen correct en volledig zijn ingevuld.
datum
dag
maand
jaar
handtekening
voor- en achternaam
```

### flemish-permit-government-decree-2015 p-a2f9df86f592152890c7f7ef (context by lk-78d679ee-5d26-4dcc-a22a-b043401cb703, lk-ee791d3b-6797-4ff4-a48c-9e2e79f74fea)

```text
Het bevoegde bestuur stelt zijn beslissing over de melding met een beveiligde zending ter beschikking van de persoon die de melding heeft verricht, binnen de termijn, vermeld in artikel 111, tweede en derde lid, van het decreet van 25 april 2014. Als de melding wordt geacht te zijn geakteerd, genereert het omgevingsloket na het verstrijken van de termijn, vermeld in artikel 111, tweede lid, van het decreet van 25 april 2014, een tekst die bevestigt dat er niet tijdig een beslissing genomen is of ter kennis gebracht is aan de persoon die de melding heeft verricht, met de gegevens, vermeld in artikel 138, § 2, tweede lid.
Uiterlijk tien dagen na de datum van de aktename of na het verstrijken van de termijn, vermeld in artikel 111, tweede lid, van het decreet van 25 april 2014, stelt het bevoegde bestuur de meldingsakte met een digitale zending ter beschikking van :
1° de afdeling van de VMM bevoegd voor grondwater als de melding betrekking heeft op indelingsrubriek 52 tot en met 56;
2° de nv Aquafin als de melding betrekking heeft op de indelingsrubrieken 3, 53.1 tot en met 53.5, 53.9 en 53.11;
3° de VLM als de melding betrekking heeft op de exploitatie van een inrichting of activiteit die ingedeeld is in een of meer van de indelingsrubrieken 9.3 tot en met 9.8 of 28.2;
4° de afdeling van de VMM, bevoegd voor het lozen van afvalwater en de emissie van afvalgassen in de atmosfeer, als de melding betrekking heeft op indelingsrubriek 3.
```

### flemish-permit-government-decree-2015 p-fbd9b40a36d01bb02e624818 (context by lk-78d679ee-5d26-4dcc-a22a-b043401cb703)

```text
Als de vergunningsaanvrager of de beroepsindiener gevraagd heeft om gehoord te worden, organiseert het bevoegde bestuur, conform artikel 62, eerste lid, 2°, van het decreet van 25 april 2014, een hoorzitting van de vergunningsaanvrager of de beroepsindiener met :
1° de deputatie, een bestendig afgevaardigde die de deputatie gemachtigd heeft, de provinciale omgevingsambtenaar of een ambtenaar die de provinciale omgevingsambtenaar gemachtigd heeft, als de deputatie de bevoegde overheid is;
2° de Vlaamse Regering, de Vlaamse minister, bevoegd voor de ruimtelijke ordening of de Vlaamse minister, bevoegd voor het leefmilieu, de gewestelijke omgevingsambtenaar of een door die laatste ambtenaar gemachtigde ambtenaar van niveau A als de Vlaamse Regering de bevoegde overheid is.
Als de beroepsindiener gevraagd heeft om gehoord te worden, wordt de vergunningsaanvrager altijd op die hoorzitting uitgenodigd, ook als hij niet uitdrukkelijk gevraagd heeft om gehoord te worden.
De bevoegde overheid of de provinciale of gewestelijke omgevingsambtenaar kan beslissen om de hoorzitting alleen schriftelijk, via teleconferentie of via videoconferentie te houden op voorwaarde dat alle personen die gehoord wensen te worden, hiermee akkoord gaan.
De vertegenwoordiger van het bevoegde bestuur kan afhankelijk van de agenda de spreektijd en het maximale aantal vertegenwoordigers van de vergunningsaanvrager of beroepsindiener bepalen.
```

### flemish-permit-government-decree-2015 p-b3f44cc1262a6736cc25673b (cited by lk-78d679ee-5d26-4dcc-a22a-b043401cb703)

```text
§ 1. De overdracht van een omgevingsvergunning wat betreft de exploitatie van een ingedeelde inrichting of activiteit, vermeld in artikel 79 van het decreet van 25 april 2014, wordt door de exploitant aan wie de omgevingsvergunning wordt overgedragen, voorafgaand aan de overdracht met een beveiligde zending gemeld aan de overheid die bevoegd is voor het project vóór de overdracht conform artikel 15 van het decreet van 25 april 2014.
De exploitant gebruikt hiertoe :
1° het formulier, opgenomen in bijlage 4, die bij dit besluit is gevoegd;
2° de in het formulier aangewezen addenda uit de addenda-bibliotheek die is opgenomen in bijlage 2, die bij dit besluit is gevoegd.
De melding omvat de gegevens die als verplicht in te vullen of bij te voegen voorgeschreven zijn in het formulier en de desbetreffende addenda.
De Vlaamse minister, bevoegd voor de ruimtelijke ordening, en de Vlaamse minister, bevoegd voor het leefmilieu, zijn gemachtigd gezamenlijk het formulier en de addenda-bibliotheek, vermeld in het tweede lid, en de dossiersamenstelling te wijzigen, waarbij minstens de volgende gegevens worden gevraagd :
1° het voorwerp van de overdracht, met inbegrip van de gecoördineerde toestand van de vergunde inrichting of activiteit, zoals deze na overdracht geldt;
2° de identificatiegegevens van de betrokken exploitanten.
```

### flemish-permit-government-decree-2015 p-bc73f0c32978fcf91bbbb400 (context by lk-78d679ee-5d26-4dcc-a22a-b043401cb703)

```text
§ 2. ...
```

### flemish-permit-government-decree-2015 p-08a1942f94bed31313618495 (context by lk-78d679ee-5d26-4dcc-a22a-b043401cb703)

```text
De verplichting tot opslaan, vermeld in dit hoofdstuk, gebeurt conform de technische richtlijnen die het departement ter beschikking stelt.
```

### flemish-permit-government-decree-2015 p-825fd0b2601c75e4fd8f2f5d (cited by lk-78d679ee-5d26-4dcc-a22a-b043401cb703)

```text
De elektronische gegevensuitwisseling via het omgevingsloket of het uitwisselingsplatform wordt beschouwd als een beveiligde zending als vermeld in artikel 2, eerste lid, 2°, c), van het decreet van 25 april 2014, op voorwaarde dat de gegevensuitwisseling verloopt conform deze titel.
Het departement kan de toegelaten formaten en de vereisten van de tekstdocumenten, bestanden, foto's en plannen bepalen.
```

### flemish-permit-government-decree-2015 p-b6677041dea1428e79672609 (context by lk-78d679ee-5d26-4dcc-a22a-b043401cb703)

```text
Een aanvraag, verzoek, melding of beroep in het kader van de procedures, vermeld in artikel 147, kan digitaal ingediend worden via het omgevingsloket.
Op straffe van onvolledigheid van de aanvraag, het verzoek, de melding of het beroepschrift voldoen alle bestanden die verzonden worden, aan de vormelijke en technische vereisten, bepaald door het departement.
De statusvermelding op het omgevingsloket, met vermelding van datum en uur, geldt in voorkomend geval als :
1° de datum van indiening en ontvangst van de aanvragen, verzoeken of meldingen;
2° de datum van mededeling en ontvangst van de beslissing over aanvragen of verzoeken, vermeld in punt 1° ;
3° de datum van mededeling en ontvangst van de meldingsakte;
4° de datum van indiening van het administratieve beroep tegen beslissingen, vermeld in punt 2° ;
5° de datum van mededeling en ontvangst van de beslissing over beroepen, vermeld in punt 4°.
```

### flemish-permit-government-decree-2015 p-2049b53d8cd3f5477dfc1d31 (context by lk-df114c37-b377-43d3-bdb6-b4d0b20cbf08, lk-e267535d-a04f-495d-ba5d-e034ea0974c0)

```text
21
Hoe is de vrijstaande publiciteit bevestigd?
op een nieuwe constructie
op een te wijzigen constructie
op een bestaande constructie
22
Vul de gegevens over de vrijstaande publiciteit in.
grootste hoogte ten opzichte van het maaiveld
m
aantal vlakken met publiciteit
```

### flemish-permit-government-decree-2015 p-05e9afb5583136f27dcc912b (cited by lk-df114c37-b377-43d3-bdb6-b4d0b20cbf08, lk-e267535d-a04f-495d-ba5d-e034ea0974c0)

```text
Addendum B25 Hemelwater en oppervlaktewater
1 Ligt het project in een overstromingsgevoelig gebied?
U kunt dit nagaan op www.waterinfo.be/informatieplicht.
ja. Motiveer op welke wijze daarmee rekening is gehouden.
Mogelijke maatregelen zijn overstromingsveilig bouwen en het gebruiken van aangepaste machines en opslaglocaties.
nee
2 Heeft de aanvraag betrekking op werken aan de bedding van de waterloop waarvoor nog geen machtiging is verkregen of op werken binnen de vijf meter erfdienstbaarheidszone langs een onbevaarbare waterloop?
ja. Voeg bij dit formulier detailplannen van de werken om de noodzakelijke machtiging of het advies van de waterloopbeheerder te verkrijgen. U kan geen machtiging verkrijgen als de meldingsprocedure wordt gevolgd. In dat geval dient u bijkomend een aparte vraag tot machtiging te stellen aan de waterloopbeheerder.
nee
3 Waarop heeft deze aanvraag betrekking?
stedenbouwkundige handelingen. Ga naar vraag 4.
de verkaveling van gronden. Ga naar vraag 5.
4 Waarop heeft uw dossier betrekking?
Op basis van uw antwoord op deze vraag wordt bepaald of de Hemelwaterverordening van 2023 van toepassing is. U kunt een of meer hokjes aankruisen.
overdekte constructies bouwen of herbouwen, bestaande overdekte constructies verbouwen met werken aan de afwatering, of uitbreiden. Werken aan de afwatering zijn werken aan een bestaand gebouw of bestaande overdekte constructie waarbij de afvoer van zowel afval- en hemelwater ingrijpend wordt aangepast. Vul addendum B25a in en voeg het als bijlage B25a bij dit formulier. Ga naar vraag 6.
verhardingen aanleggen, heraanleggen of uitbreiden.
Vul addendum B25a in en voeg het als bijlage B25a bij dit formulier. Ga naar vraag 6.
het aanleggen van een afwatering voor de constructies of de verhardingen, vermeld bij de twee bovenstaande aankruishokjes, waarvan het hemelwater voorheen op natuurlijke wijze in de bodem infiltreerde.
Vul addendum B25a in en voeg het als bijlage B25a bij dit formulier. Ga naar vraag 6
geen van de bovenstaande mogelijkheden. U hoeft geen verdere vragen in dit addendum in te vullen.
```

### flemish-permit-government-decree-2015 p-550ecbbf195299025ac43477 (context by lk-df114c37-b377-43d3-bdb6-b4d0b20cbf08, lk-e267535d-a04f-495d-ba5d-e034ea0974c0)

```text
5 Waarop heeft uw dossier betrekking?
Op basis van uw antwoord op deze vraag wordt bepaald of de Hemelwaterverordening van 2023 van toepassing is. U kunt een of meer hokjes aankruisen.
verhardingen aanleggen, heraanleggen of uitbreiden.
Vul addendum B25b in en voeg het als bijlage B25b bij dit formulier. Ga naar vraag 8.
het aanleggen van een afwatering voor de verhardingen, vermeld in het bovenstaande hokje, waarvan het hemelwater voorheen op natuurlijke wijze in de bodem infiltreerde.
Vul addendum B25b in en voeg het als bijlage B25b bij dit formulier Ga naar vraag 8.
geen van de bovenstaande mogelijkheden. U hoeft geen verdere vragen in dit addendum in te vullen.
6 Betreffen het deels bestaande constructies of verhardingen en bedraagt de som van de totale verharde oppervlakte van de site meer dan 1000 m²?
Onder verharde oppervlakte worden verhardingen en overdekte constructies verstaan.
ja. Ga naar vraag 7.
nee. Ga naar vraag 8.
7 Geef een omschrijving van de situatie zoals die uiteindelijk voor de volledige site zal gelden:
de bronbeperkende maatregelen (bijvoorbeeld waterdoorlatende verhardingen, vegetatiedaken);
de totale verharde oppervlakte van afstromend hemelwater dat niet verontreinigd is (m²);
het totale volume aan hemelwaterputten (l);
het aandeel hemelwater dat wordt geïnfiltreerd (m² oppervlakte afstromend hemelwater);
de aard en de beschrijving van de infiltratievoorziening;
het volume van de infiltratievoorziening (l);
de oppervlakte van de infiltratievoorziening (m²);
het aandeel hemelwater dat wordt gebufferd (m² oppervlakte afstromend hemelwater);
```

### flemish-permit-government-decree-2015 p-2b681742a2407e5906a34ac3 (cited by lk-e1e73c04-7d98-49ed-b19f-a2a910cde4a9)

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

### flemish-permit-government-decree-2015 p-e499fb7844a1d9e1358d3ab5 (context by lk-e1e73c04-7d98-49ed-b19f-a2a910cde4a9)

```text
§ 4. Het Agentschap voor Natuur en Bos verleent advies als het voorwerp van de vergunningsaanvraag :
1° in een ruimtelijk kwetsbaar gebied ligt;
2° in een Vogelrichtlijngebied ligt dat is aangewezen met toepassing van artikel 36bis van het Natuurdecreet, met uitzondering van de woongebieden in de ruime zin;
3° in een Habitatgebied ligt dat is aangewezen met toepassing van artikel 36bis van het Natuurdecreet;
4° in een waterrijk gebied ligt dat is aangewezen krachtens de overeenkomst inzake watergebieden die van internationale betekenis zijn, in het bijzonder als woongebied voor watervogels, opgemaakt in Ramsar op 2 februari 1971;
5° in een park of bos ligt, zoals gedefinieerd in het Bosdecreet van 13 juni 1990;
6° de opmaak van een passende beoordeling vereist.
```

### flemish-permit-government-decree-2015 p-5a2b15deafd65289d09fd42a (cited by lk-ee791d3b-6797-4ff4-a48c-9e2e79f74fea)

```text
§ 1. Over vergunningsaanvragen of beroepen die betrekking hebben op de exploitatie van een vergunningsplichtige ingedeelde inrichting of activiteit wordt advies verleend door de instanties en in de gevallen vermeld in dit artikel.
```

### flemish-permit-government-decree-2015 p-9cf4d325e04eed53e2dfd3a5 (context by lk-ee791d3b-6797-4ff4-a48c-9e2e79f74fea)

```text
§ 2. De afdeling Milieu, bevoegd voor de omgevingsvergunning, verleent advies in de volgende gevallen :
1° als de Vlaamse Regering de bevoegde overheid is en het gaat om een aanvraag van een vergunning of een beroep tegen de beslissing over een aanvraag van een vergunning voor de exploitatie van een ingedeelde inrichting of activiteit van de eerste klasse;
2° als de deputatie de bevoegde overheid is en het gaat om :
a) een aanvraag, vermeld in punt 1°;
b) een beroep tegen de beslissing over een aanvraag van een vergunning voor de exploitatie van een ingedeelde inrichting of activiteit van de tweede klasse.
De afdeling Milieu, bevoegd voor de omgevingsvergunning, kan subadviezen inwinnen van :
1° de nv Aquafin;
2° het Federaal Agentschap voor Nucleaire Controle;
3° iedere dienst, instelling of organisatie die activiteiten ontwikkelt op het vlak van energie, leefmilieu, waterbeleid, landinrichting, natuurbehoud, ruimtelijke ordening, veiligheid of mobiliteit.
Tenzij het anders is bepaald in de adviesvraag, verlenen de instanties, vermeld in het tweede lid, het subadvies binnen een vervaltermijn van twintig dagen.
De vervaltermijn, vermeld in het derde lid, gaat in op de dag na de dag van ontvangst van de subadviesvraag.
Het tweede tot het vierde lid zijn niet van toepassing als de instanties, vermeld in het tweede lid, in het kader van de vergunningsaanvraag of het beroep over een eigen adviesbevoegdheid op het vlak van milieu beschikken.
```

### flemish-permit-government-decree-2015 p-14dd7f0f1d4bebac9eccb7e6 (context by lk-ee791d3b-6797-4ff4-a48c-9e2e79f74fea)

```text
§ 13. De adviesinstanties, vermeld in artikel 5 van het besluit van de Vlaamse Regering van 20 juli 2006 tot vaststelling van nadere regels voor de toepassing van de watertoets, tot aanwijzing van de adviesinstanties en tot vaststelling van nadere regels voor de adviesprocedure bij de watertoets, vermeld in artikel 1.3.1.1 van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018, verlenen advies in de gevallen, vermeld in artikel 3 van het voormelde besluit.
```

### flemish-permit-government-decree-2015 p-50c712c7cc8b3b606782bc73 (cited by lk-ee791d3b-6797-4ff4-a48c-9e2e79f74fea)

```text
§ 14. Het agentschap van het beleidsdomein Omgeving dat belast is met de uitvoering van het beleid inzake onroerend erfgoed verleent advies over vergunningsaanvragen die betrekking hebben op ingedeelde inrichtingen of activiteiten in of aan een voorlopig of definitief beschermde archeologische site, een voorlopig of definitief beschermd monument, een voorlopig of definitief beschermd cultuurhistorisch landschap of een voorlopig of definitief beschermd stads- of dorpsgezicht, in voorkomend geval met inbegrip van de overgangszones, vermeld in het Onroerenderfgoeddecreet van 12 juli 2013.
In afwijking van het eerste lid wordt het advies verleend door de Vlaamse Commissie Onroerend Erfgoed als een beroep middelen opwerpt over het advies van het agentschap, vermeld in het eerste lid, of over de behandeling van dat advies door de overheid, bevoegd in eerste administratieve aanleg.
```

### flemish-permit-government-decree-2015 p-c9dac7b64a108cafb7d30ed5 (context by lk-ee791d3b-6797-4ff4-a48c-9e2e79f74fea)

```text
§ 15. Het Federaal Agentschap voor Nucleaire Controle wordt om advies verzocht en kan advies verlenen over de volgende inrichtingen :
1° de inrichtingen van klasse I, vermeld in artikel 3.1, a), van het ARBIS;
2° de inrichtingen, vermeld in artikel 3.1, b), 1, van het ARBIS;
3° de inrichtingen van klasse II, vermeld in artikel 3.1, b), van het ARBIS, waar zich een of meer deeltjesversnellers bevinden die gebruikt worden voor onderzoek of voor de productie van radionucliden, met uitzondering van elektronische microscopen, alsook de inrichtingen waar die deeltjesversnellers worden vervaardigd of getest;
4° de inrichtingen van klasse II, vermeld in artikel 3.1, b), van het ARBIS, waar zich bestralingsinstallaties bevinden met een bron waarvan de activiteit gelijk is aan of hoger ligt dan 100 TBq, met uitzondering van bestralingseenheden voor de behandeling van patiënten, met uitzondering van bronnen die in alle omstandigheden in hun afscherming blijven;
5° de inrichtingen van klasse II, vermeld in artikel 3.1, b), van het ARBIS, waar radioactieve stoffen worden verpakt voor verkoop in industriële hoeveelheden.
```

### flemish-rainwater-decree-2023 p-7f7c3c0f6cd4cf1c1043fac6 (context by lk-2776d8fd-7067-4ba9-9090-f87e8a3f9644, lk-2b06169a-a12f-47c0-a4b4-6f1ee865daa2)

```text
Artikel 3. ( 02/10/2023 - ... )
Deze verordening bevat bepalingen over:
1° het omgaan met hemelwater en de scheiding van hemelwater en afvalwater;
2° het gebruik van hemelwater;
3° de infiltratie, buffering en lozing van hemelwater afkomstig van verhardingen en overdekte constructies.
```

### flemish-rainwater-decree-2023 p-ee8b8648599b4ed5b6bd6ebb (cited by lk-2776d8fd-7067-4ba9-9090-f87e8a3f9644, lk-2b06169a-a12f-47c0-a4b4-6f1ee865daa2)

```text
Artikel 4. ( 02/10/2023 - ... )
Tenzij het hemelwater dat erop valt op eigen terrein in de onverharde zone infiltreert zonder dat hiervoor een afvoersysteem moet worden aangelegd, met uitzondering van dakgoten en standpijpen, is dit besluit van toepassing op volgende handelingen op privaat en openbaar domein:
1° overdekte constructies bouwen of herbouwen, bestaande overdekte constructies verbouwen met werken aan de afwatering of uitbreiden;
2° verhardingen aanleggen, heraanleggen of uitbreiden;
3° het aanleggen van een afwatering voor de constructies of de verhardingen vermeld in punt 1° of 2°, waarvan het hemelwater voorheen op natuurlijke wijze in de bodem infiltreerde.
De onverharde zone, vermeld in het eerste lid, heeft een minimale oppervlakte van een vierde van de afwaterende oppervlakte, vermeld in artikel 8, §2. De oppervlakte waaronder zich ondergrondse constructies bevinden, die verhinderen dat het hemelwater infiltreert, wordt niet in rekening gebracht bij de onverharde zone.
Als hemelwater door contact met delen van de verharding zo vervuild is dat het als afvalwater wordt beschouwd, vallen die delen niet onder dit besluit.
Het vervangen van de afwerkingslaag van een verharding wordt niet beschouwd als het heraanleggen van een verharding, als een funderingslaag aanwezig is en behouden blijft.
Handelingen op openbaar domein die volledig van vergunning vrijgesteld zijn op basis van artikel 10 van het besluit van de Vlaamse Regering van 16 juli 2010 tot bepaling van stedenbouwkundige handelingen waarvoor geen omgevingsvergunning nodig is, vallen niet onder dit besluit. Deze handelingen worden uitgevoerd conform het ministerieel besluit van 20 augustus 2012 tot vaststelling van een code van goede praktijk voor het ontwerp en de aanleg van rioleringssystemen in uitvoering van artikel 2.3.6.3, § 3, tweede lid, van het besluit van de Vlaamse regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne.
```

### flemish-rainwater-decree-2023 p-e94f9e2614bdee4a677462dc (context by lk-2776d8fd-7067-4ba9-9090-f87e8a3f9644)

```text
Artikel 2.3.1 van de Vlaamse Codex Ruimtelijke Ordening (de "VCRO") lijst de stedenbouwkundige voorschriften op die geregeld kunnen worden bij een verordening.
Op grond van dit artikel kan de Vlaamse Regering een verordening vaststellen met de nodige stedenbouwkundige voorschriften om te zorgen voor onder meer:
"1° de gezondheid, de instandhouding, de stevigheid, de fraaiheid en de esthetische waarde van de bouwwerken, de installaties en hun omgeving, en ook hun veiligheid, met name de beveiliging tegen brand en overstroming;
4° de aanleg van voorzieningen, met name de water-, gas- en elektriciteitsvoorziening, de verwarming, de telecommunicatie, de opvang van afvalwater en regenwater, de afvalophaling en de windmolens;
9° de maatregelen inzake het ruimtelijk begrenzen van milieuhinder en het waarborgen van een adequate waterhuishouding;"
1.2 Uitgangspunten
Vasthouden, bergen en pas in laatste instantie afvoeren van water is al lang een van de leidende principes in het integraal waterbeleid. De hemelwaterverordening die vandaag van toepassing is en ook de eerdere hemelverordeningen, hebben hieraan stelselmatig verder invulling gegeven. De impact van weersextremen laat zich echter meer en meer voelen, waardoor een grondige evaluatie van dit bronbeleid noodzakelijk was. De voorbije jaren werden immers gekenmerkt door enerzijds extreme regenval met grootschalige overstromingen in juli 2021 en anderzijds langdurige droogteperiodes in vijf van de voorbije zes jaren. De doelstelling moet dan ook zijn om water maximaal ter plaatse te houden. Op deze manier kunnen we droogteperiodes overbruggen en de impact van verharding op overstromingen terugdringen.
Elke druppel die op verhardingen valt, moet dan ook maximaal ter plaatse worden gehouden en mag niet afstromen. De uitgangspositie is dan ook dat iedereen, zowel particulier als openbaar bestuur, water opvangt en bijhoudt.
Met de voorliggende verordening, willen we hieraan concreet invulling geven, door onder meer in te zetten op volgende aspecten:
- Regenwater is een belangrijke bron van water die het gebruik van andere hoogwaardige waterbronnen kan beperken. In alle projecten zal daarom maximaal moeten ingezet worden op het gebruik van regenwater, waar dit omwille van kwaliteitsredenen mogelijk is. Door in te zetten op voldoende opvang, maximaal hergebruik en het verruimen van de toepassing bij verbouwingen, kan er versneld ingezet worden op het gebruik van regenwater en de afbouw van andere hoogwaardige waterbronnen. Door de putvolumes groter te maken, houden we rekening met de langere droogteperiodes die in de toekomst worden verwacht.
- Het onderscheid tussen verhardingen voor particulier en openbaar domein is vanuit wateroogpunt compleet nutteloos. Verharding is verharding en zal aanleiding geven voor zowel droogte als overstroming indien er geen bronbeleid wordt toegepast. Daarom wordt dit kunstmatig onderscheid opgeheven. Het is ook moeilijk te verantwoorden dat publieke actoren geen voorbeeldrol zouden opnemen.
- Optimale oplossingen kunnen groeien uit een samenwerking over de perceelsgrenzen heen of tussen publieke en private actoren. We willen daarom zeer nadrukkelijk de mogelijkheid bieden op alle vlakken voor het regenwaterbeheer om tot gezamenlijke oplossingen te komen. Op die manier kan een groot verhard plein bijvoorbeeld een waterbron worden voor een naastgelegen industrieterrein met een grote watervraag. Dit geeft bijgevolg de juridische mogelijkheid voor de actie uit de Blue Deal voor het maximaal inzetten op grootschalige opvang en hergebruik van hemelwater.
- De klimaatextremen zetten het bronbeleid onder druk . Met het voorliggende voorstel zetten we in op het optrekken van de veiligheden naar de huidige neerslagkarakteristieken. Deze aanpak biedt de mogelijkheid om op basis van de Ukkel neerslagreeksen de klimaatevolutie te volgen door cyclisch te evalueren of de normeringen nog afdoende zijn. Daarnaast wordt er met het voorgaande voorstel niet gekozen voor ofwel droogtebestrijding ofwel reduceren van piekdebieten, maar wordt ingezet op beide. De normeringen zijn dus niet alleen afgestemd op de grotere weersextremen die zich voordoen, maar kunnen zowel aan piekdebieten als aan droogte een antwoord bieden.
2. Algemene opmerkingen
Op 15 juli 2022 keurde de Vlaamse Regering principeel een ontwerp verordening goed. Deze ontwerpverordening werd onderworpen aan een openbaar onderzoek, werd voorgelegd aan de strategische adviesraden en werd besproken tijdens een overlegvergadering met de VVSG en de VVP.
Algemene opmerkingen in adviezen, de overlegvergadering of uit reacties die niet gekoppeld zijn aan een bepaald artikel worden in dit onderdeel behandeld.
Opmerkingen in adviezen of uit bezwaren die wel betrekking hebben op een specifiek artikel, worden bij dat artikel in de artikelsgewijze bespreking behandeld.
Voor de herkenbaarheid wordt telkens de betrokken instantie onderlijnd aangegeven:
- Strategische Adviesraad Ruimtelijke Ordening - Onroerend Erfgoed: SARO
- Sociaal-Economische Raad van Vlaanderen: SERV
```

### flemish-rainwater-decree-2023 p-ec0930d70a614f2ba8a749b4 (cited by lk-2776d8fd-7067-4ba9-9090-f87e8a3f9644)

```text
- Milieu- en Natuurraad van Vlaanderen: Minaraad
- Vereniging van Vlaamse Steden en Gemeenten: VVSG
- Vereniging van de Vlaamse Provincies: VVP
Gelet op redenen van privacy wordt wel de inhoud van de bezwaren behandeld, maar wordt de naam van de bezwaarindiener niet kenbaar gemaakt als het een natuurlijke persoon betreft.
2.1 Belang van een technisch achtergronddocument met heldere toelichtingen
Niet enkel de strategische adviesraden, maar ook de VVSG en VVP en meerdere bezwaarindieners vragen een technisch achtergronddocument met toelichting.
Deze vraag kan worden bijgetreden. Net zoals er bij de huidige verordening zo'n document bestaat, zal dat ook worden opgemaakt bij de nieuwe verordening. Vertrekpunt daarbij zal dit verslag zijn.
Sensibilisering en ondersteuning zullen hier ook deel van uitmaken.
2.2 Uitbreiding van het toepassingsgebied naar het openbaar domein
De Minaraad, SERV en de SARO gaan akkoord met deze uitbreiding van het toepassingsgebied en zijn van oordeel dat openbare besturen hier een voorbeeldfunctie uitoefenen.
De drie raden vragen wel een duidelijke link met de Code van goede praktijk voor rioleringssystemen.
De SERV en de Minaraad merken hierbij op dat hemelwater dat afstroomt van wegverharding soms dermate vervuild zal zijn en als afvalwater moet beschouwd worden, waardoor de verordening niet van toepassing is. Dit klopt voor zover het hemelwater dermate vervuild is dat het conform VLAREM als afvalwater wordt beschouwd. Zelden zal het hemelwater dat op wegverharding valt, als dusdanig te beschouwen zijn. Anders zou quasi alle hemelwater dat op openbare wegenis valt, naar waterzuiveringsinstallaties moeten worden afgevoerd. Reeds jaren wordt echter aanbevolen om hemelwater dat op wegenis valt, ook in de bodem te infiltreren. Wel wordt erkend dat lijninfrastructuur op het openbaar wegdomein een specifieke context heeft. Gezien de specifieke context van infrastructuurwerken op openbaar domein - veelal lijninfrastructuur waar grote behoefte is aan maatwerk / meer gedetailleerde dimensioneringsregels- vinden de adviesraden het evenwel belangrijk dat de Code van goede praktijk er maatwerk faciliteert.
De code van goede praktijk rioleringen zal geactualiseerd worden naar hetzelfde ambitieniveau als de nieuwe verordening.
De VVSG gaat akkoord dat het ambitieniveau voor vasthouden van water in het privaat en publiek domein gelijk moet zijn, maar merkt op dat het openbaar domein en privaat domein een behoorlijk verschillende context kennen. Gezien deze specifieke context vindt de VVSG dat het openbaar domein onder het toepassingsgebied van de verordening kan vallen als er een duidelijke link is met de code van goede praktijk (die niet duidelijk genoeg zou zijn) dan wel dat het openbaar domein louter onder het toepassingsgebied van de code van goede praktijk valt en niet onder het toepassingsgebied van de verordening.
Deze code van goede praktijk kan een kader vormen voor de uitzonderingen. Dit garandeert een voldoende duidelijke link tussen het feit dat de bepalingen van de hemelwaterverordening algemeen geldend zijn en als startwaarde kunnen functioneren om naar een optimalisatieproces te gaan. Het is niet nodig om de code expliciet op te nemen in de verordening.
Het openbaar domein terug weghalen uit het toepassingsgebied van de verordening in het geval dit onder de code van goede praktijk valt is niet wenselijk. Bedoeling is juist om de toepassing daar wel van toepassing te maken.
Wel is het zo dat de verordening zoals principieel goedgekeurd op 15 juli 2022 een ongewenst neveneffect had. Wanneer het ging over van vergunning vrijgestelde werken op openbaar domein (zoals heraanleg van een weg in een stads- of dorpskern binnen de bestaande verhardingsbreedte), dan moest de verordening worden nageleefd. Had men in zo'n geval een uitzondering nodig op de verordening, bijvoorbeeld omdat er onvoldoende plek was om infiltratievoorzieningen aan te leggen conform de maatvoering van de verordening, dan kon dit enkel na toestaan van een uitzondering, dus na het aanvragen van een vergunning. Talrijke wegenwerken zouden zo van vergunningsvrij vergunningsplichtig worden. Met deze toename van administratieve overlast is niemand gebaat. Daarom wordt naar aanleiding van een aantal bezwaren die hierop wezen, de verordening aangepast. De vrijgestelde handelingen, opgesomd in artikel 10 van het vrijstellingsbesluit vallen op openbaar domein niet onder de verordening. Het gaat hier over heraanleg van wegen, maar ook over de plaatsing van schuilhuisjes, de aanleg van 300 m2 verharding, de aanleg van een verhoogd kruispunt of verkeersdrempel, enzovoort.
Op deze vrijgestelde handelingen blijft wel de code van goede praktijk voor rioleringsstelsels van toepassing. Het is hier dus belangrijk om te benadrukken dat dit voor vrijgestelde handelingen zoals de heraanleg van wegen binnen het bestaande profiel, geen vrijgeleide is om niets te doen. De code legt ook voor deze vrijgestelde handelingen (zowel aan gemeentewegen als aan gewestwegen) eisen op rond infiltratie en buffering.
Zodra voor het project van de wegenwerken op openbaar domein een vergunning nodig is, geldt de verordening, met inbegrip van de uitzonderingsregeling. Een integraal infrastructuurproject dat een bestaande weg of kruispunt opbreekt en vervangt door een nieuwe weg of kruispunt, waarbij de verharding wordt uitgebreid en/of buiten de bestaande rooilijnen gegaan wordt, is in beginsel integraal vergunningsplichtig en zal dus aan de verordening moeten voldoen. Een duidelijk afsplitsbaar deel van het project, bv. een vrijliggende carpoolparking, kan - los van de rest van het project - wel of niet vergund worden en kan in kader van de verordening dan ook apart beoordeeld worden.
2.3 Evaluatie
```

### flemish-rainwater-decree-2023 p-6b7e26b6ec659c8dd57080e9 (context by lk-2776d8fd-7067-4ba9-9090-f87e8a3f9644)

```text
De SERV en de Minaraad vragen om een evaluatiebepaling in te voegen in de verordening om tijdig te kunnen bijsturen i.f.v. de klimaatverandering. Een regelmatige toetsing van de nieuwe normen aan de reële evolutie van de klimaatverandering en in samenhang met andere beleidsinstrumenten is noodzakelijk. (SERV-Minaraad p. 8)
De VVSG stelt dat de aanpassing geen rekening houdt met bijvoorbeeld een hoog - impactscenario en dat de nieuwe normen geregeld getoetst zullen moeten worden aan de reële evolutie van de klimaatverandering. Deze vraag kwam ook naar boven tijdens het openbaar onderzoek.
Hierop kan geantwoord worden dat ook al bevatte de verordening van 2013 geen evaluatiebepaling, het beleid de noodzaak aanvoelde om de verordening bij te sturen. Een verplichte evaluatie inschrijven is niet noodzakelijk. Hiermee zou de huidige Vlaamse Regering immers verplichtingen opleggen aan een toekomstige Vlaamse Regering, wat juridisch niet bepaald aangewezen is.
2.4. Specifiek voor de Vlaamse strategische adviesraden
• De strategische adviesraden zijn in globo positief over de gewestelijke hemelwaterverordening.
Zo onderschrijft de SARO de noodzaak aan een grondige aanscherping van het huidige bronbeleid en vindt ze het positief dat daarbij verder invulling wordt gegeven aan de leidende principes `vasthouden, bergen en pas in laatste instantie afvoeren van water' van het integraal waterbeleid.
Ook de SERV en de Minaraad onderschrijven de noodzaak van een inhoudelijke aanscherping in functie van de klimaatverandering. Het is positief dat hierbij expliciet wordt ingezet op wateroverlast én droogtebestrijding. De voorkeur van de strategische adviesraden gaat hierbij uit naar blauwgroene oplossingen.
• Handhaving
De SERV en de Minaraad wijzen erop dat de doelmatigheid van de hemelwaterverordening staat of valt met de handhaving ervan. Ze vragen om gekende knelpunten weg te werken via een adequate ondersteuning. Het belang van een goede en performante handhaving kan worden bijgetreden.
Het gaat hier o.a. over sensibilisering rond het onontvankelijk verklaren van vergunningsaanvragen als gegevens ontbreken, of het eventueel aanpassen van de criteria bij de verplichte keuring van de privéwaterafvoer.
Maatregelen daarrond nemen valt echter buiten de scope van het opstellen van een verordening.
• Sensibilisering
Ook pleiten de SERV en de Minaraad voor een sensibiliseringscampagne die de voordelen van hemelwater(her)gebruik, buffering en infiltratie in de verf zet. Ze vragen ook aandacht voor kwetsbare gezinnen die de investeringen om te voldoen aan de verordening niet kunnen betalen. Voor die groep moet bij prioriteit gewerkt worden aan collectieve oplossingen. Daarbij is bijzondere aandacht nodig voor kwetsbare stedelijke wijken, waar de bevolkingsdichtheid hoger dan gemiddeld is en de koopkracht lager. (SERV-Minaraad p. 11)
Ook de SARO vraagt op een aantal plaatsen in haar advies aandacht voor sensibilisering.
Ook voor de VVSG is een goede ondersteuning en sensibilisering essentieel. Tijdens de overlegvergadering werden meerdere mogelijkheden, zoals richtsnoeren, FAQ, .. overlopen.
De noodzaak aan communicatie en sensibilisering kan worden bijgetreden. De eerste afspraken hierrond zijn reeds gemaakt binnen de CIW, en tussen VMM en departement Omgeving. De opmerking rond de kwetsbare gezinnen is moeilijker te begrijpen. Wie niet bouwt, moet ook geen ingrepen doen om te voldoen aan de verordening. Enkel wanneer men bouwt of verhard moet men ingrepen doen. Die bedragen een fractie van de bouwkosten zelf.
• Legistieke kwaliteit
De SERV en Minaraad vragen om een aantal begrippen te verduidelijken, bepaalde inconsistenties weg te werken en de legistieke kwaliteit van het besluit te verbeteren. (SERV-Minaraad p. 11 e.v.)
Het gebruik van definities is conform de omzendbrief regelgevingstechniek: Definities uit hogere regelingen worden geacht geldig te zijn voor de uitvoeringsbesluiten ervan (definities in VCRO bijvoorbeeld). Om discrepanties te vermijden met definities in andere sectorale regelgeving, wordt naar die andere sectorale regelgeving verwezen (bv. VLAREM)
Er werd getracht de verschillen en inconsistenties tussen de bepalingen in het besluit en de toelichting in het verslag aan de Vlaamse Regering weg te werken. Ook nummering werd gecontroleerd.
```

### flemish-rainwater-decree-2023 p-4d314f3b8558fb42708b064a (cited by lk-2776d8fd-7067-4ba9-9090-f87e8a3f9644, lk-2b06169a-a12f-47c0-a4b4-6f1ee865daa2, lk-727cf6b8-b0e5-4268-8fee-77964b08b099, lk-827f6d2e-8ad9-45f7-b71c-033530861c5d, lk-ad6fc243-c570-4930-b2a9-a1bbc78b7784, lk-af24bb53-dc42-4d59-bed9-dac3b857de36)

```text
Artikel 21. ( 02/10/2023 - ... )
Dit besluit is niet van toepassing op vergunningsaanvragen en meldingen die voor de datum van de inwerkingtreding van dit besluit worden ingediend.
Dit besluit is niet van toepassing op van vergunning vrijgestelde handelingen die voor de datum van de inwerkingtreding van dit besluit zijn aangevat.
```

### flemish-rainwater-decree-2023 p-79831a29e6baba146fb84b03 (cited by lk-2776d8fd-7067-4ba9-9090-f87e8a3f9644, lk-2b06169a-a12f-47c0-a4b4-6f1ee865daa2, lk-727cf6b8-b0e5-4268-8fee-77964b08b099, lk-827f6d2e-8ad9-45f7-b71c-033530861c5d, lk-ad6fc243-c570-4930-b2a9-a1bbc78b7784, lk-af24bb53-dc42-4d59-bed9-dac3b857de36)

```text
Artikel 22. ( 02/10/2023 - ... )
Dit besluit treedt in werking op 2 oktober 2023.
De verplichtingen, opgenomen in dit besluit, zijn van toepassing op het openbaar domein op aanvragen voor een omgevingsvergunning, ingediend vanaf 7 januari 2025, met uitzondering van het openbaar domein dat deel uitmaakt van een aanvraag tot omgevingsvergunning voor het verkavelen van gronden.
```

### flemish-rainwater-decree-2023 p-d136b0b9ac76a72317a40337 (context by lk-2776d8fd-7067-4ba9-9090-f87e8a3f9644, lk-2b06169a-a12f-47c0-a4b4-6f1ee865daa2, lk-727cf6b8-b0e5-4268-8fee-77964b08b099, lk-827f6d2e-8ad9-45f7-b71c-033530861c5d, lk-ad6fc243-c570-4930-b2a9-a1bbc78b7784, lk-af24bb53-dc42-4d59-bed9-dac3b857de36)

```text
Artikel 23. ( 02/10/2023 - ... )
De Vlaamse minister, bevoegd voor de omgeving en de natuur, is belast met de uitvoering van dit besluit.
Vlaamse Codex, officiële website van de Vlaamse Overheid - https://codex.vlaanderen.be
Geconsolideerde versie die geldt op 07/12/2026
```

### flemish-rainwater-decree-2023 p-c8a47cc8e4e4852933e7840c (context by lk-2b06169a-a12f-47c0-a4b4-6f1ee865daa2)

```text
Artikel 3 en artikel 4 van de Hemelwaterverordening van 2013 worden samengenomen en sterk vereenvoudigd. Op deze manier moet het toepassingsgebied van de hemelwaterverordening duidelijk zijn, zonder dat het onderscheid tussen welke aspecten er onder toepassingsgebied van de verordening vallen en welke niet verspreid is over twee artikels.
Het toepassingsgebied wordt verder verfijnd en afgebakend.
• Hemelwater
• Overdekte constructies bouwen of herbouwen, bestaande overdekte constructies verbouwen met werken aan de afwatering of uitbreiden
• Verhardingen aanleggen, heraanleggen of uitbreiden
• Aanleggen van een afwatering voor de constructies of de verhardingen waarvan het hemelwater voorheen op natuurlijke wijze in de bodem infiltreerde
• Ook van toepassing op openbaar wegdomein
• Buiten het toepassingsgebied van de verordening
Het artikel verduidelijkt dat het om verhardingen of daken moet gaan waar het regenwater op valt. In dat opzicht vallen verhardingen waar er geen rechtstreekse regenval is, niet onder de verordening. Hier kan bijvoorbeeld gedacht worden aan verhardingen in tunnels, in ondergrondse garages, e.d.
Omdat de vrijgestelde werken binnen het openbaar domein niet onderworpen worden aan de hemelwaterverordening, wordt de link gelegd met de code van goede praktijk voor het ontwerp, de aanleg en het onderhoud van de rioleringssystemen (het ministerieel besluit van 20 augustus 2012 tot vaststelling van een code van goede praktijk voor het ontwerp en de aanleg van rioleringssystemen in uitvoering van artikel 2.3.6.3, § 3, tweede lid, van het besluit van de Vlaamse regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne).
•Hemelwater
Voorliggende verordening gaat niet over het water van douche, bad, wasmachine en condenswater van de droger, zogenaamd grijs water, dat eventueel hergebruikt zou worden.
Of infiltratie van regenwater gemengd met zogenaamd grijs water wel wenselijk is of dat dit dan eerder als droogweerafvoer moet beschouwd worden, moet verder onderzocht worden. Eens er een duidelijk kader is voor dergelijke pilootprojecten, moet bekeken worden in welke regelgeving dit best wordt geïntegreerd. Vermoedelijk zal dit niet de hemelwaterverordening zijn.
De SARO merkt op dat er best een uitzondering wordt voorzien voor vervuild hemelwater dat op het eigen terrein wordt gezuiverd (bv. middels een KWS-afscheider of coalescentiefilter) en volgens de VLAREM regelgeving vervolgens geloosd kan worden, aangezien dit ook een impact heeft op het watersysteem. (SARO randnr. 11) Dit hoort evenwel eerder tot VLAREM dan tot de hemelwaterverordening.
•Overdekte constructies bouwen of herbouwen, bestaande overdekte constructies verbouwen met werken aan de afwatering of uitbreiden
Voorliggende verordening wordt genomen in uitvoering van de VCRO, zodat de in de VCRO opgenomen definities ook gelden voor deze verordening. Dit betreft (zie art. 4.1.1 VCRO):
3° constructie : een gebouw, een bouwwerk, een vaste inrichting, een verharding, al dan niet bestaande uit duurzame materialen, in de grond ingebouwd, aan de grond bevestigd of op de grond steunend omwille van de stabiliteit, en bestemd om ter plaatse te blijven staan of liggen, ook al kan het goed uit elkaar genomen worden, verplaatst worden, of is het goed volledig ondergronds;
6° herbouwen : een constructie volledig afbreken, of méér dan veertig procent van de buitenmuren van een constructie afbreken, en binnen het bestaande bouwvolume van de geheel of gedeeltelijk afgebroken constructie een nieuwe constructie bouwen;
12° verbouwen : aanpassingswerken doorvoeren binnen het bestaande bouwvolume van een constructie waarvan de buitenmuren voor ten minste zestig procent behouden worden. Het aanbrengen van isolatie aan de buitenzijde van een woning tot een maximum van 26 centimeter wordt beschouwd als aanpassingswerken binnen het bestaande bouwvolume;
De term verbouwen wordt mee opgenomen in de verordening, op deze manier kunnen ook ingrijpende renovaties onder het toepassingsgebied van de verordening vallen. Aangezien niet elke renovatie even ingrijpend is, wordt de mogelijkheid gegeven aan de vergunningverlener om dit te beoordelen en al dan niet randvoorwaarden op te leggen. Er wordt al wel verduidelijkt dat het verbouwingen moeten zijn met werken aan de afwatering.
```

### flemish-rainwater-decree-2023 p-da557c0e46e3344e6ad37b43 (cited by lk-2b06169a-a12f-47c0-a4b4-6f1ee865daa2)

```text
Tijdens het openbaar onderzoek gaf één bezwaarindiener aan dat de koppeling het toepassingsgebied te zeer inperkt. Elke verbouwing waarbij het afvoerstelsel van afval- en hemelwater kan aangepast worden, zou moeten leiden tot het plaatsen van een hemelwaterput.
De VVSG merkt op dat het feit dat er bij verbouwingen zowel werken aan de afvalwaterafvoer als aan de regenwaterafvoer moeten zijn, vooraleer de verordening van toepassing is, er voor zorgt dat enkele evidente opportuniteiten onbenut blijven. (VVSG overlegvergadering)
Er wordt echter voor geopteerd om niet bij quasi elke verbouwing een hemelwaterput te verplichten, maar dit enkel te doen als naast de afvoer van hemelwater, ook deze van afvalwater ingrijpend wordt aangepast. Het is niet de bedoeling om verbouwers grote bijkomende kosten te laten maken voor werken aan de afwatering indien deze niet gepland waren.
Bij het uitbreiden van bestaande constructies is de link met werken aan de afwatering niet (langer) opgenomen. Alle uitbreidingen van bestaande overdekte constructies vallen voortaan onder het toepassingsgebied van de verordening, ook al wordt het hemelwater- en afvalwatersysteem van de bestaande constructie niet grondig gewijzigd.
De op 15 juli 2022 principieel goedgekeurde tekst koppelde bij het toepassingsgebied uitbreidingen en verbouwingen van overdekte constructies aan werken aan de afwatering. Dit zou een versoepeling inhouden op het vlak van het uitbreiden van overdekte constructies, alsook wat betreft de aanleg van een afwatering voor overdekte constructies of verhardingen groter dan 40m2 waarvan het hemelwater voorheen op natuurlijke wijze in de bodem infiltreerde. (SARO randnr. 8, SERV-Minaraad p.10, VVSG overlegvergadering)
Wat betreft uitbreidingen kan worden meegegeven dat alle uitbreidingen nu gevat zijn, ook deze zonder werken aan de afwatering.
Doordat bij een uitbreiding niet langer de koppeling gemaakt wordt met werken aan de afwatering, is het niet langer nodig het onderscheid tussen uitbreidingen en nieuwbouw te verduidelijken. Wel zal bij uitbreiding in een aantal gevallen rekening gehouden worden met de reeds bestaande constructie. Elke situatie waarbij een overdekte constructie tegen een andere overdekte constructie van dezelfde eigenaar wordt gebouwd, is een uitbreiding (bijvoorbeeld een carport tegen een woning).(SERV-Minaraad p. 10)
Er wordt afgestapt van de oppervlakte eenheid van 40 m2 vanaf wanneer de verordening van toepassing zou zijn. Dit om de boodschap mee te geven dat ongeacht de gebouwde of verharde oppervlakte, er steeds aandacht moet zijn voor het watersysteem. Hierdoor is de verordening van toepassing ongeacht of constructies vergunningsplichtig dan wel vrijgesteld zijn.
Verder wordt verduidelijkt vanaf wanneer er voldoende onverharde zone aanwezig is om te spreken van infiltratie op eigen terrein, namelijk een minimale onverharde zone van 25% waarin respectievelijk het gebouw of de verharding kan afwateren. Die zone kan bestaan uit planten of gewoon gazon. Daar het hemelwater moet kunnen infiltreren in deze onverharde zone zonder dat hiervoor een afvoersysteem moet worden voorzien, houdt dit in dat de onverharde zone in de buurt ligt (en op eigen terrein). Dit is een principe dat al langer werd opgelegd via het watertoetsadvies en bijgevolg ook best een juridische verankering krijgt. Het kan immers niet de bedoeling zijn om een zeer grote verharde oppervlakte op een heel kleine groenzone aan te sluiten, waardoor er vooral bovengrondse afstroming zal plaatsvinden.
De SARO ondersteunt deze keuze om de ondergrenzen voor de verplichte plaatsing van een hemelwaterput te schrappen. (SARO randnr. 12)
Voor kleine verhardingen (zoals een terras, een oprit, een tuinpad, ...) en kleine daken (zoals van een tuinhuis, een veranda, ...) is het aangewezen dat men het water gewoon in de tuin laat infiltreren. Doet men dat, dan is de verordening met zijn berekeningen niet van toepassing.
De SARO is van oordeel dat met de uitbreiding van het toepassingsgebied (geen ondergrens & verbouwen) aandacht zal gaan naar het waterbeheer van een brede range aan projecten. Door de uitbreiding wordt er bovendien verder ingezet op het `win-backprincipe'.
De SARO kan deze beslissingen dan ook ondersteunen.
•Verhardingen aanleggen, heraanleggen of uitbreiden
De verordening is verder enkel van toepassing als verhardingen worden aangelegd of heraangelegd.
Met heraanleg wordt bedoeld dat ook de funderingslaag wordt vervangen. Het vervangen van de afwerkingslaag van een verharding is geen heraanleg als een funderingslaag aanwezig is en behouden blijft. Dit wordt ook beschouwd als een louter onderhoudswerk, zoals gedefinieerd in de VCRO.
•Aanleggen van een afwatering voor de constructies of de verhardingen waarvan het hemelwater voorheen op natuurlijke wijze in de bodem infiltreerde
De op 15 juli 2022 principieel goedgekeurde tekst bevatte niet langer dit onderdeel van het toepassingsgebied. De SARO merkte terecht op dat dit een versoepeling zou inhouden op het vlak van het uitbreiden van overdekte constructies, alsook wat betreft de aanleg van een afwatering voor overdekte constructies of verhardingen groter dan 40m2 waarvan het hemelwater voorheen op natuurlijke wijze in de bodem infiltreerde. (SARO randnr. 8)
Ook de SERV en de Minaraad merkten terecht op dat dit niet langer de verordening zou vallen. (SERV-Minaraad p. 9)
Dit onderdeel van het toepassingsgebied wordt dan ook hernomen uit de hemelwaterverordening van 2013.
```

### flemish-rainwater-decree-2023 p-23e3f63568f9f8939ad78680 (context by lk-2b06169a-a12f-47c0-a4b4-6f1ee865daa2)

```text
•Ook van toepassing op openbaar wegdomein
De bepaling dat de verordening niet van toepassing is op openbaar wegdomein wordt niet langer behouden.
Op deze manier wordt niet langer de boodschap gegeven dat maatregelen voor het openbaar domein niet van toepassing of relevant zijn. Hoewel heel wat wegbeheerders en rioolbeheerders dit op een correcte en duurzame wijze integreren in projecten, blijft dit voor meerdere projecten terugkomen als argument om geen maatregelen toe te passen op openbaar domein.
Hierbij wordt wel gewezen op het feit dat heel wat projecten op openbaar wegdomein kunnen genieten van een vrijstelling van vergunning. Vallen deze handelingen onder artikel 10 van het Vrijstellingenbesluit, dan is deze verordening niet van toepassing. (zie verder)
Op openbaar domein gaat de voorkeur naar globale of collectieve oplossingen voor grote gehelen wegenis. Dat is praktisch zeer moeilijk bij kleine ingrepen, zoals de heraanleg van een kruispunt, of de plaatsing van een bushokje.
Deze ingrepen zijn vandaag de dag vrijgesteld van vergunning op openbaar domein. Voorliggende verordening sluit zich hier dan ook bij aan: in die situaties waarin er een vrijstelling van vergunning geldt op openbaar domein, geldt ook de niet-toepassing van de verordening. Op die manier vallen kleine constructies op openbaar domein, zoals bushokjes, buiten toepassing van de verordening (en dienen ze ook geen beroep te doen op de uitzonderingsregel).
De VVSG vraagt duidelijkheid wanneer een werk in bestaande infrastructuur moet voldoen aan de nieuwe normen. Meer bepaald zou het moeten gaan om ingrijpende werken (in principe een volledige herinrichting) waarbij de afwatering kan aangepast worden of wordt aangepast.
Zoals aangegeven wordt verduidelijkt dat het vervangen van de afwerkingslaag van een verharding niet beschouwd wordt als het heraanleggen van een verharding, als een funderingslaag aanwezig is en behouden blijft. Daarnaast wordt voorliggende verordening afgestemd met het Vrijstellingenbesluit, door die handelingen op openbaar domein die vrijgesteld zijn van een vergunning, ook buiten het toepassingsgebied te houden. Hierdoor zullen deze niet langer moeten voldoen aan de verordening en in voorkomend geval een uitzondering moeten aanvragen.
Zoals door de adviesraden wordt opgemerkt is het mogelijk dat de gekozen voorziening bij wegenisprojecten een eind van de wegenwerken zelf vandaan ligt. Het is mogelijk om één omgevingsvergunning te vragen voor twee locaties tegelijk (de wegenis en de voorziening). (SARO randnr. 25, SERV-Minaraad p. 9)
Op openbaar domein ligt de focus doorgaans op infiltratie, maar ook hier kunnen initiatiefnemers denken aan mogelijkheden tot gebruik.
Daarnaast is het ook niet zo dat de strenger wordende verordening een negatieve impact zal hebben op de `time to permit' en de kost voor een heel aantal wegenisprojecten op openbaar domein. Openbaar domein moet nu ook reeds voldoen aan de code van goede praktijk voor rioleringssystemen, die ook stelt dat er moet geïnfiltreerd worden.
•Buiten het toepassingsgebied van de verordening
Infiltratie op eigen terrein zonder noodzaak van een afvoersysteem
De verordening is niet van toepassing als het hemelwater op eigen terrein in de onverharde zone infiltreert zonder dat hiervoor een afvoersysteem moet worden aangelegd, dakgoten en standpijpen uitgezonderd.
De onverharde zone moet een minimale oppervlakte hebben van een vierde van de afwaterende oppervlakte die in rekening moet worden gebracht en aangesloten moet worden voor de dimensionering van een infiltratievoorziening.
Tijdens het openbaar onderzoek werd gevraagd om naast een minimale oppervlakte van de onverharde zone ook een minimaal volume te voorzien, om te vermijden dat het hemelwater bij hevige regenval onmiddellijk afvloeit naar andere percelen.
Het is echter niet de bedoeling om de dimensionering van een infiltratievoorziening aan de onverharde zone te koppelen. Er kan in principe op twee manieren voldaan worden door ofwel een voldoende grote onverharde oppervlakte te gebruiken om het water naar af te voeren ofwel door een infiltratievoorziening aan te leggen. Bij hevige neerslag zullen beide steeds afvoer van water genereren, daar zit immers geen verschil op.
Door de oppervlakte van de onverharde zone te koppelen aan de afwaterende oppervlakte, zal deze oppervlakte voor infiltratie groter worden naarmate de overdekte constructies of verhardingen groter worden.
De SARO vindt het evident dat de oppervlakte waarop het water kan insijpelen voldoende groot moet zijn om het hemelwater op te vangen. Het is in die zin positief dat het voorliggend besluit verduidelijkt dat de onverharde zone een minimale oppervlakte van een vierde van de afwaterende oppervlakte moet hebben. De raad merkt daarnaast op dat het desgevallend wenselijk kan zijn om de onverharde zone -met het oog op de creatie van extra buffervolume- uit te voeren als een verlaging van het maaiveld en dat de onverharde zone niet mag afwateren naar percelen van derden. (SARO randnr. 11) De verordening maakt dit mogelijk. Bovendien blijven de bepalingen van het Burgerlijk Wetboek van toepassing.
Zijn er in de onverharde zone ondergrondse constructies aanwezig die verhinderen dat het hemelwater infiltreert, zal de oppervlakte boven deze constructies niet in aanmerking komen. Hierbij kan bijvoorbeeld gedacht worden aan kelders, ondergrondse parkings en dergelijke.
```

### flemish-rainwater-decree-2023 p-c00a75c77bfe7fca58bfa324 (context by lk-727cf6b8-b0e5-4268-8fee-77964b08b099, lk-827f6d2e-8ad9-45f7-b71c-033530861c5d)

```text
Artikel 9. ( 02/10/2023 - ... )
Als er om technische redenen geen infiltratievoorziening kan worden aangelegd, wordt een buffervoorziening aangelegd als de in rekening te brengen afwaterende oppervlakte groter dan of gelijk is aan 1000 vierkante meter. Het volume van de buffervoorziening bedraagt 43 liter per vierkante meter van de in rekening te brengen afwaterende oppervlakte, die is bepaald conform artikel 8, §2, met een maximaal lozingsdebiet van 5 l/s/ha van de in rekening te brengen afwaterende oppervlakte, die is bepaald conform artikel 8, §2.
Het volume van de buffervoorziening wordt bepaald tussen de hoogte van de noodoverlaat en de vertraagde afvoer.
De noodoverlaat van de buffervoorziening wordt aangelegd conform artikel 6.2.2.1.2, §4, van het besluit van de Vlaamse regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne, met uitzondering van de verplichting voor gebruik.
```

### flemish-rainwater-decree-2023 p-b9bb62197a1b895e2d3ed92c (cited by lk-727cf6b8-b0e5-4268-8fee-77964b08b099)

```text
Artikel 10. ( 02/10/2023 - ... )
Met betrekking tot het aansluiten van daken en verhardingen op de geplande voorzieningen zijn de volgende regels van toepassing.
Een deel van of alle daken van de overdekte constructie of het gebouw in kwestie, met inbegrip van de bestaande daken, voor zover deze nog niet zijn aangesloten, worden op de hemelwaterput, de infiltratievoorziening of de buffervoorziening aangesloten, behalve als daarvoor bijkomende leidingen onder of door bestaande gebouwen moeten worden aangelegd of als dat door andere regelgeving wordt verboden. Het aan te sluiten deel is minstens zo groot als de in rekening te brengen afwaterende oppervlakte van de daken, berekend overeenkomstig artikel 8, §2, 2°.
Een deel van of alle verhardingen, met inbegrip van de bestaande verhardingen, voor zover deze nog niet zijn aangesloten, worden op de infiltratievoorziening of de buffervoorziening aangesloten, behalve als daarvoor bijkomende leidingen onder of door bestaande gebouwen moeten worden aangelegd of als dat door andere regelgeving wordt verboden. Het aan te sluiten deel is minstens zo groot als de in rekening te brengen afwaterende oppervlakte van de verhardingen, berekend overeenkomstig artikel 8, §2, 1°.
```

### flemish-rainwater-decree-2023 p-18a7fac83783015e8050afec (context by lk-727cf6b8-b0e5-4268-8fee-77964b08b099, lk-827f6d2e-8ad9-45f7-b71c-033530861c5d)

```text
Artikel 11. ( 02/10/2023 - ... )
Aan de bepalingen van dit besluit kan worden voldaan door de aanleg van afzonderlijke voorzieningen of door de aanleg van collectieve voorzieningen voor verschillende overdekte constructies of verhardingen. Collectieve voorzieningen worden gedimensioneerd op basis van de som van de oppervlakten die erop aangesloten worden. Het geheel van afzonderlijke voorzieningen die onderling uitwisselbaar zijn, wordt beschouwd als collectieve voorziening.
Als de aanvrager ervoor kiest om aan de verplichtingen, opgenomen in dit besluit, gedeeltelijk of volledig collectief te voldoen, wordt dat in de omgevingsvergunningsaanvraag afdoende aangetoond. In de aanvraag wordt bijgevolg duidelijk opgenomen welke oppervlakten al zijn aangesloten op de collectieve voorziening om te garanderen dat er nog voldoende ruimte beschikbaar is. Op basis van de voormelde oplijsting wordt gegarandeerd dat de totale afstroming nog altijd in overeenstemming is met de normen, vermeld in artikel 7, 8 en 9.
Voor elk project met nieuwe of her aan te leggen wegenis is een collectieve infiltratievoorziening verplicht, gedimensioneerd conform artikel 8, §4. Als er om technische redenen geen collectieve infiltratievoorziening kan worden aangelegd, wordt een collectieve buffervoorziening, gedimensioneerd conform artikel 9, aangelegd als de in rekening te brengen afwaterende oppervlakte groter dan of gelijk is aan 1000 vierkante meter. De afwaterende oppervlakte is gelijk aan de aan te sluiten wegverharding vermeerderd met 80 vierkante meter per bebouwbaar perceel binnen het project of per bebouwbaar perceel dat grenst aan het openbaar domein. De verplichtingen op de individuele percelen, vermeld in de artikelen 7, 8 en 9 van dit besluit, blijven van toepassing.
```

### flemish-rainwater-decree-2023 p-0df3d7900a5b86d2279d7853 (cited by lk-727cf6b8-b0e5-4268-8fee-77964b08b099, lk-ad6fc243-c570-4930-b2a9-a1bbc78b7784)

```text
§4. Elke hemelwaterput wordt uitgerust met een operationele pompinstallatie en een of meer aftappunten die het gebruik van het opgevangen hemelwater mogelijk maken, tenzij de aftappunten gravitair gevoed kunnen worden. Er worden aanvoerleidingen aangelegd naar elk toilet en naar de plaats waar de wasmachine is gepland, van elke aan te sluiten woongelegenheid, en naar de tuin, indien aanwezig. Het opgevangen hemelwater wordt maximaal gebruikt voor toepassingen waar geen drinkwaterkwaliteit voor nodig is, waaronder toiletspoeling, poetswater, wasmachine en gebruik buiten.
De noodoverlaat van de hemelwaterput wordt aangesloten op een infiltratievoorziening of een buffervoorziening als die aanwezig of verplicht is conform artikel 8 of 9 van dit besluit. Als dat niet het geval is, voldoet de noodoverlaat aan de bepalingen, vermeld in artikel 6.2.2.1.2, §4, van het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne.
Het volume van de hemelwaterput wordt bepaald als het volledige volume water dat opgevangen kan worden onder de noodoverlaat of onder het peil waarop het water op een andere wijze de hemelwaterput kan verlaten in geval van gecombineerde voorzieningen.
```

### flemish-rainwater-decree-2023 p-80ac819dd79e2985fc3d1a7e (cited by lk-727cf6b8-b0e5-4268-8fee-77964b08b099, lk-ad6fc243-c570-4930-b2a9-a1bbc78b7784)

```text
§5. Voor de delen van het dakoppervlak die voorzien zijn van een groendak, is de aansluiting op een hemelwaterput niet verplicht.
```

### flemish-rainwater-decree-2023 p-71f295c02bdfd03acc21c734 (context by lk-727cf6b8-b0e5-4268-8fee-77964b08b099)

```text
§6. De in rekening te brengen afwaterende oppervlakte voor de dimensionering van een hemelwaterput is de som van de horizontale dakoppervlakten van de nieuw te bouwen of de te herbouwen of verbouwen overdekte constructies of de horizontale dakoppervlakte van de uitbreiding van de overdekte constructies.
Bij uitbreiding van bestaande dakoppervlakten wordt de oppervlakte vermeld in het eerste lid vermeerderd met minimaal twee keer de oppervlakte vermeld in het eerste lid, maar nooit meer dan de volledige horizontale dakoppervlakte van de bestaande constructie waar tegenaan gebouwd wordt.
Om de in rekening te brengen afwaterende oppervlakte, vermeld in het eerste en tweede lid, te bepalen, worden de horizontale dakoppervlakten van de delen van de daken die zijn uitgerust met een groendak met een minimale opslagcapaciteit van 50 liter per vierkante meter door twee gedeeld.
```

### flemish-rainwater-decree-2023 p-e230f7c7fa07d865dd073e3a (cited by lk-727cf6b8-b0e5-4268-8fee-77964b08b099, lk-827f6d2e-8ad9-45f7-b71c-033530861c5d)

```text
Artikel 12. ( 02/10/2023 - ... )
Op gemotiveerd verzoek van de vergunningsaanvrager, kan de bevoegde overheid, vermeld in artikel 15 of 52 van het decreet van 25 april 2014 betreffende de omgevingsvergunning, bij de beoordeling van een omgevingsvergunningsaanvraag uitzonderingen toestaan op de verplichtingen van dit besluit als dat om specifieke redenen met betrekking tot de mogelijkheden van gebruik, wettelijke voorschriften of plaatselijke terreinkenmerken verantwoord of noodzakelijk is.
De bevoegde overheid houdt daarbij rekening met de bepalingen vermeld in titel I van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018 en de uitvoeringsbesluiten ervan, in het bijzonder met de bepalingen vermeld in artikel 1.3.1.1 van het voormelde decreet wat de watertoets betreft.
```

### flemish-rainwater-decree-2023 p-0b10f6680b331fa6ea4ad361 (context by lk-727cf6b8-b0e5-4268-8fee-77964b08b099, lk-827f6d2e-8ad9-45f7-b71c-033530861c5d)

```text
Hoofdstuk 5. Wijzigingsbepalingen (... - ...)
```

### flemish-rainwater-decree-2023 p-1d9be1dc2daecbd80806940c (context by lk-827f6d2e-8ad9-45f7-b71c-033530861c5d)

```text
§2. De in rekening te brengen afwaterende oppervlakte voor de dimensionering van een infiltratievoorziening is de som van:
1° als het verhardingen betreft:
a) de oppervlakte van de verhardingen die nieuw aangelegd of heraangelegd worden of de oppervlakte van de uitbreiding van de verharding, met uitzondering van de waterdoorlatende verhardingen die een hellingspercentage van minder dan 2% hebben;
b) bij uitbreiding van bestaande verhardingen, die niet tot het openbaar domein behoren, wordt de oppervlakte vermeld in punt a) vermeerderd met minimaal twee keer de oppervlakte vermeld in punt a), maar nooit meer dan de oppervlakte van de volledige bestaande verharding;
2° als het dakoppervlakten betreft, de totale oppervlakte berekend in artikel 7, §6.
Als in een nieuwe hemelwaterput wordt voorzien die voldoet aan de bepalingen van artikel 7 of als reeds een bestaande hemelwaterput aanwezig is waarop wordt aangesloten conform artikel 7, kan de in rekening te brengen afwaterende oppervlakte, vermeld in het eerste lid, verminderd worden met 30 vierkante meter per aangesloten woongelegenheid. Als er geen woongelegenheden aanwezig zijn, mag de in rekening te brengen afwaterende oppervlakte, vermeld in het eerste lid, verminderd worden met 30 vierkante meter. Wordt een grotere hemelwaterput aangelegd dan vereist door de verordening en een groter gebruik van het hemelwater in de hemelwaterput dan normaal verzekerd, mag de afwaterende oppervlakte met een overeenkomstig aantal vierkante meter verminderd worden, mits de vergunningsaanvrager dit gemotiveerd aantoont.
```

### flemish-rainwater-decree-2023 p-1e8423ac283d9964237eb30a (cited by lk-827f6d2e-8ad9-45f7-b71c-033530861c5d)

```text
§3. Infiltratievoorzieningen worden bovengronds aangelegd, tenzij de vergunningsaanvrager gemotiveerd aantoont dat de ondergrondse aanleg onvermijdbaar is.
```

### flemish-rainwater-decree-2023 p-eadbb54f4e2b1e31f758349d (cited by lk-827f6d2e-8ad9-45f7-b71c-033530861c5d)

```text
§4. De infiltratieoppervlakte van de infiltratievoorziening bedraagt minimaal 8% van de in rekening te brengen afwaterende oppervlakte, vermeld in paragraaf 2. Het buffervolume van de infiltratievoorziening bedraagt minimaal 33 liter per vierkante meter in rekening te brengen afwaterende oppervlakte als vermeld in paragraaf 2.
Als de in rekening te brengen en aan te sluiten afwaterende oppervlakte vermeld in paragraaf 2, groter is dan 1.000 vierkante meter, en de infiltratievoorziening dieper dan 50 centimeter is, wordt in de vergunningsaanvraag aan de hand van een grondwaterpeilmeting en minstens drie infiltratieproeven aangetoond dat de wijze van aanleg verantwoord is.
```

### flemish-rainwater-decree-2023 p-c0dde57d3fb24129a823557f (cited by lk-827f6d2e-8ad9-45f7-b71c-033530861c5d)

```text
§5. Het infiltratievolume en de infiltratieoppervlakte van de infiltratievoorziening worden bepaald tussen de laagst gelegen afvoer en de gemiddelde hoogste grondwaterstand of de bodem van de infiltratievoorziening als die zich boven de gemiddelde hoogste grondwaterstand bevindt. Tot op een diepte van 50 centimeter wordt geacht dat de bodem boven de gemiddelde hoogste grondwaterstand gelegen is, tenzij uit de meting vermeld in paragraaf 4 dit anders blijkt te zijn.
```

### flemish-rainwater-decree-2023 p-50078d8aa3150b14ad0ac494 (cited by lk-827f6d2e-8ad9-45f7-b71c-033530861c5d)

```text
§6. De noodoverlaat van infiltratievoorzieningen wordt aangelegd conform artikel 6.2.2.1.2, §4, van het besluit van de Vlaamse regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne, met uitzondering van de verplichting voor gebruik. De noodoverlaat bevindt zich op minder dan 30 centimeter onder het maaiveld.
```

### flemish-rainwater-decree-2023 p-8281c20143db477b170b1bb9 (context by lk-827f6d2e-8ad9-45f7-b71c-033530861c5d)

```text
Artikel 8. ( 02/10/2023 - ... )
```

### flemish-rainwater-decree-2023 p-d4734a86157a8be54a1371b6 (cited by lk-827f6d2e-8ad9-45f7-b71c-033530861c5d)

```text
§1. Als handelingen, vermeld in artikel 4, verricht worden, wordt in een of meerdere infiltratievoorzieningen voorzien volgens de bepalingen van dit besluit, behalve als de kadastrale percelen in kwestie die tot een eigendom behoren, samen kleiner dan 120 vierkante meter zijn.
```

### flemish-rainwater-decree-2023 p-641c0b256ecdd9d03acdab91 (context by lk-ad6fc243-c570-4930-b2a9-a1bbc78b7784)

```text
Artikel 7. ( 02/10/2023 - ... )
```

### flemish-rainwater-decree-2023 p-984a8ea5d8c4c9b46133884a (cited by lk-ad6fc243-c570-4930-b2a9-a1bbc78b7784)

```text
§1. Bij nieuwbouw of herbouw van een gebouw, bij verbouwing van een bestaand gebouw met werken aan de afwatering of uitbreiding van een bestaand gebouw, dat een woongelegenheid bevat, is de plaatsing van een of meer hemelwaterputten verplicht.
Het minimale volume van de hemelwaterput of hemelwaterputten bedraagt:
1° bij een horizontale dakoppervlakte kleiner dan 80 vierkante meter: 5000 liter;
2° bij een horizontale dakoppervlakte vanaf 80 vierkante meter, maar kleiner dan 120 vierkante meter: 7500 liter;
3° bij een horizontale dakoppervlakte vanaf 120 vierkante meter, maar kleiner dan 200 vierkante meter: 10.000 liter;
4° bij een horizontale dakoppervlakte vanaf 200 vierkante meter: minimaal 100 liter per vierkante meter horizontale dakoppervlakte tenzij uit de aanvraag blijkt dat de gebruiksmogelijkheden niet in verhouding zijn tot het vastgelegde volume.
Als het een herbouw of verbouwing met werken aan de afwatering of uitbreiding betreft en er al een hemelwaterput voor het bestaande gebouw aanwezig is, dan is de plaatsing van een bijkomende hemelwaterput niet verplicht.
```

### flemish-rainwater-decree-2023 p-b09ec17a05dacada80469ba9 (context by lk-ad6fc243-c570-4930-b2a9-a1bbc78b7784)

```text
§2. Bij nieuwbouw of herbouw van een gebouw, bij verbouwing van een bestaand gebouw met werken aan de afwatering of uitbreiding van een bestaand gebouw, met meerdere woongelegenheden is de plaatsing van een of meer hemelwaterputten verplicht.
Het volume van de hemelwaterput of hemelwaterputten bedraagt minimaal 100 liter per vierkante meter horizontale dakoppervlakte. Per overschreden schijf putvolume van 5000 liter wordt minimaal een woongelegenheid op de hemelwaterput aangesloten, met een minimum van één, voor zover er voldoende woongelegenheden aanwezig zijn.
Als het een herbouw of verbouwing met werken aan de afwatering of uitbreiding betreft en er al een hemelwaterput voor het bestaande gebouw aanwezig is, dan is de plaatsing van een bijkomende hemelwaterput niet verplicht.
```

### flemish-rainwater-decree-2023 p-369c0c446e7550f408167c35 (context by lk-ad6fc243-c570-4930-b2a9-a1bbc78b7784)

```text
§3. Bij nieuwbouw of herbouw van een overdekte constructie, bij verbouwing van een bestaande overdekte constructie met werken aan de afwatering of uitbreiding van een bestaande overdekte constructie, die geen enkele woongelegenheid bevat, is de plaatsing van een of meer hemelwaterputten verplicht tenzij kan worden aangetoond dat er geen gebruiksmogelijkheden zijn voor opgevangen hemelwater. Als er geen gebruiksmogelijkheden zijn en ook in de toekomst redelijkerwijze niet beschikbaar zullen zijn voor het opgevangen hemelwater wordt het water geïnfiltreerd of gebufferd.
Het volume van de hemelwaterput of hemelwaterputten bedraagt minimaal 100 liter per vierkante meter horizontale dakoppervlakte tenzij wordt aangetoond dat de gebruiksmogelijkheden niet in verhouding zijn tot het vastgelegde volume.
Als het een herbouw of verbouwing met werken aan de afwatering of uitbreiding betreft en er al een hemelwaterput voor het bestaande gebouw aanwezig is, dan is de plaatsing van een bijkomende hemelwaterput voor het bijkomend volume pas verplicht als die bijkomende put minimaal 10.000 liter zou moeten zijn.
```

### flemish-rainwater-decree-2023 p-e3688f1408c29b7fd82ba8d4 (context by lk-af24bb53-dc42-4d59-bed9-dac3b857de36)

```text
Heft op 05/07/2013 Besluit van de Vlaamse Regering houdende vaststelling van een gewestelijke stedenbouwkundige verordening inzake hemelwaterputten, infiltratievoorzieningen, buffervoorzieningen en gescheiden lozing van afvalwater en hemelwater 16.
Heft op 05/07/2013 Besluit van de Vlaamse Regering houdende vaststelling van een gewestelijke stedenbouwkundige verordening inzake hemelwaterputten, infiltratievoorzieningen, buffervoorzieningen en gescheiden lozing van afvalwater en hemelwater 13.
Heft op 05/07/2013 Besluit van de Vlaamse Regering houdende vaststelling van een gewestelijke stedenbouwkundige verordening inzake hemelwaterputten, infiltratievoorzieningen, buffervoorzieningen en gescheiden lozing van afvalwater en hemelwater 14.
Heft op 05/07/2013 Besluit van de Vlaamse Regering houdende vaststelling van een gewestelijke stedenbouwkundige verordening inzake hemelwaterputten, infiltratievoorzieningen, buffervoorzieningen en gescheiden lozing van afvalwater en hemelwater 17.
Heft op 05/07/2013 Besluit van de Vlaamse Regering houdende vaststelling van een gewestelijke stedenbouwkundige verordening inzake hemelwaterputten, infiltratievoorzieningen, buffervoorzieningen en gescheiden lozing van afvalwater en hemelwater 18.
Inhoud
Het besluit van de Vlaamse Regering van 5 juli 2013 houdende vaststelling van een gewestelijke stedenbouwkundige verordening inzake hemelwaterputten, infiltratievoorzieningen, buffervoorzieningen en gescheiden lozing van afvalwater en hemelwater, gewijzigd bij de besluiten van de Vlaamse Regering van 15 juli 2016 en 26 april 2019, wordt opgeheven.
```

### flemish-sewage-plant-discharge-decree-2014 p-53f2b9264b03920873ed8ea5 (context by lk-5eeea191-519c-437c-8d76-832016aeb6f5)

```text
Als de verwerking van het bedrijfsafvalwater van de exploitant specifieke exploitatiemaatregelen vereist, worden de specifieke exploitatiekosten expliciet opgenomen in het saneringscontract. Het saneringscontract beschrijft daarbij minstens:
1° de motivering, de wijze van vaststelling en het tarief van de specifieke exploitatiekosten;
2° de wijze van de facturatie van de specifieke exploitatiekosten aan de exploitant;
3° de voorwaarden voor het aanrekenen van de specifieke exploitatiekosten aan de exploitant.
```

### flemish-sewage-plant-discharge-decree-2014 p-eafafcd57f1d64287f5463ef (cited by lk-5eeea191-519c-437c-8d76-832016aeb6f5)

```text
Het saneringscontract bevat een tijdschema waarop minstens de begin- en einddatum van de lozing vermeld zijn. In geval van een tijdelijke lozing vermeldt het tijdschema ook de tijdstippen waarop het afvalwater geloosd kan worden. In geval van een lozing ten gevolge van een bronbemaling kan de begin- en einddatum indicatief aangegeven worden, waarbij de exploitant uiterlijk 48 uur na respectievelijk de start ende beëindiging van de lozing de nv Aquafin op de hoogte brengt van de werkelijke begin- en einddatum.
Het saneringscontract vermeldt de geldigheidsduur van het tijdschema en de procedure voor het vastleggen van een hernieuwd tijdschema. Het tijdschema wordt in elk geval voorafgaand aan de lozing in overleg tussen de nv Aquafin en de exploitant opgesteld.
Het saneringscontract is van rechtswege nietig als de lozing aangevat wordt zonder een geldig tijdschema. In elk geval blijft de verbrekingsvergoeding verschuldigd.
```

### flemish-sewage-plant-discharge-decree-2014 p-bd6e5be734238273df198db7 (context by lk-5eeea191-519c-437c-8d76-832016aeb6f5)

```text
Het saneringscontract vermeldt de toegelaten vuilvrachten, alsook de samenstelling en het debiet van het afvalwater dat tijdens de lozing verwerkt kan worden. Die zijn in overeenstemming met de bepalingen van de vergunning van de exploitant en kunnen, in aanvulling op het tijdschema, vermeld in artikel 10, tijdsgebonden zijn.
```

### flemish-sewage-plant-discharge-decree-2014 p-3ac846472c69fc12ff7d0720 (cited by lk-5eeea191-519c-437c-8d76-832016aeb6f5)

```text
Het saneringscontract vermeldt de contactgegevens en de procedure voor de melding van het begin- en eindtijdstip van de lozing.
```

### flemish-sewage-plant-discharge-decree-2014 p-95666e9fc9634b467beaf73c (context by lk-5eeea191-519c-437c-8d76-832016aeb6f5)

```text
Als uit de beoordeling van het lozen van het bedrijfsafvalwater dat afkomstig is van een noodlozing op de RWZI, vermeld in artikel 3, blijkt dat het afvalwater potentieel verwerkbaar is op een RWZI, wordt in de vergunning van de exploitant als bijzondere voorwaarde opgelegd dat een saneringscontract gesloten wordt.
```

### flemish-sewage-plant-discharge-decree-2014 p-29361e8d12a648e6f96c6f0a (context by lk-5eeea191-519c-437c-8d76-832016aeb6f5)

```text
De Vlaamse minister, bevoegd voor het leefmilieu en het waterbeleid, is belast met de uitvoering van dit besluit.
```

### flemish-sewage-plant-discharge-decree-2014 p-c19928d3461a2b074766f8d5 (cited by lk-5eeea191-519c-437c-8d76-832016aeb6f5)

```text
In dit besluit wordt verstaan onder:
1° de minister: de Vlaamse minister, bevoegd voor het leefmilieu;
2° dag: kalenderdag;
3° kennisgeving: een schriftelijke mededeling die gedaan kan worden door middel van een aangetekende brief met ontvangstbewijs of door afgifte tegen ontvangstbewijs;
4° het decreet van 18 juli 2003: het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018;
5° VLAREM I: het besluit van de Vlaamse Regering van 6 februari 1991 houdende vaststelling van het Vlaams reglement betreffende de milieuvergunning;
6° VLAREM II: het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne;
7° het besluit van de Vlaamse Regering van 28 juni 2002: het besluit van de Vlaamse Regering van 28 juni 2002 tot uitvoering van het titel IV, hoofdstuk II en titel V, hoofdstuk IV van het decreet van 18 juli 2003;
8° de VMM: de Vlaamse Milieumaatschappij, vermeld in artikel 10.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;
9° de economische toezichthouder: de instantie die belast is met het economische toezicht, vermeld in artikel 10.2.3, § 1, 8°, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;
10° de nv Aquafin: de naamloze vennootschap, vermeld in artikel 2.6.1.1.1., § 1, van het decreet van 18 juli 2003;
11° de toezichthouder, bevoegd voor milieuhandhaving: de toezichthouder die bevoegd is voor milieuhandhaving, vermeld in artikel 12, 1°, van het besluit van de Vlaamse Regering van 12 december 2008 tot uitvoering van titel XVI van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;
12° vergunning: een lozings- of omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, respectievelijk verleend overeenkomstig het decreet van 18 juli 2003 of het decreet van 25 april 2014 betreffende de omgevingsvergunning, of het bodemsaneringsattest ter uitvoering van het decreet van 27 oktober 2006 betreffende de bodemsanering en de bodembescherming;
13° bedrijfsafvalwater: alle afvalwater dat niet afkomstig is van huishoudelijke activiteiten als vermeld als hoofdactiviteit met nummer 56 in de bijlage bij de wet van 26 maart 1971;
14° saneringscontract: het contract, vermeld in artikel 2.6.2.1. en 2.6.2.2 van het decreet van 18 juli 2003 inzake de sanering van afvalwater dat niet afkomstig is van huishoudelijke activiteiten;
15° permanente lozing: de lozing van afvalwater overeenkomstig de voorwaarden, vermeld in artikel 2.6.2.1 van het decreet van 18 juli 2003,dat afkomstig is uit normale bedrijfsactiviteiten gedurende de volledige en in principe ononderbroken looptijd van de vergunning voor exploitanten die het hele jaar door actief zijn, of tijdens de periodes van activiteit voor de exploitanten die slechts een gedeelte van het jaar activiteiten ontwikkelen;
16° tijdelijke lozing: de lozing van afvalwater overeenkomstig de voorwaarden, vermeld in artikel 2.6.2.1 van het decreet van 18 juli 2003, dat afkomstig is uit normale bedrijfsactiviteiten gedurende al dan niet periodieke korte of middellange periodes als vermeld in de vergunning van de exploitant en die verschillend is van een permanente lozing;
17° de noodlozing: de lozing overeenkomstig de voorwaarden, vermeld in artikel 2.6.2.2 van het decreet van 18 juli 2003;
18° de bronbemaling: bemaling die technisch noodzakelijk is voor de verwezenlijking van bouwkundige werken of de aanleg van openbare nutsvoorzieningen als vermeld in subrubriek 53.2 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;
19° RWZI: openbare rioolwaterzuiveringsinstallatie voor de behandeling van afvalwater dat aangevoerd wordt via openbare riolen of collectoren als vermeld in de rubriek 3.6.4 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, en overeenkomstig de beheersovereenkomst, vermeld in artikel 2.6.1.1.1, § 2, van het decreet van 18 juli 2003, die geëxploiteerd wordt door de nv Aquafin ter uitvoering van de beleidstaken, vermeld in hoofdstuk 2.3 van VLAREM II;
```

### flemish-sewage-plant-discharge-decree-2014 p-e9b2d9d0210027c2d8f09d24 (context by lk-5eeea191-519c-437c-8d76-832016aeb6f5)

```text
20° RWZI restcapaciteit: de overblijvende capaciteit als de RWZI-ontwerpcapaciteit groter is dan de minimale capaciteit die noodzakelijk is voor de behandeling van het aangevoerde huishoudelijk (stedelijk) afvalwater;
21° capaciteit van de biologische straat: het debiet per dag (m3/d) waarvoor de biologische straat van de RWZI gedimensioneerd is, zonder rekening te houden met de piekfactordie de discontinue aanvoer van huishoudelijk afvalwater in rekening brengt (zijnde 1,714, namelijk Q24u/Q14u);
22° Qverg: het vergunde dagdebiet (m3/d) dat door de exploitant geloosd mag worden;
23° verdund afvalwater: afvalwater waarvan de biologische zuurstofvraag (BZV) gemiddeld lager is dan 100 mg/l.
```

