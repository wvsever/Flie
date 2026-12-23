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
  "detail": "run by the remote factory executor at 0fe81de033cae4fab7fdeaca4080ea97050c04c3"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.7,
  "detail": "run by the remote factory executor at 0fe81de033cae4fab7fdeaca4080ea97050c04c3"
 }
]
```

## lk-35c4413d-847c-464d-8778-ab117cc303c7

- inputSha256: `1f7416c3b5ae3aae477a585a9e389525a3374c2f3bb6172da324f5e2be0fc173`
- dependencyDigests: `{}`
- passages: flemish-permit-government-decree-2015/p-a06df09c68ae91f97841662a (context), flemish-permit-government-decree-2015/p-6c1210063c930ca66967d19e (cited), flemish-permit-government-decree-2015/p-d0f7bcd28a9e9c7482b62694 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-35c4413d-847c-464d-8778-ab117cc303c7","kind":"obligation","title":"Flemish Environmental Permit Government Decree 2015, art. 155 (version from 23 February 2017): when an application or notification is filed digitally and an architect's involvement is mandatory, the architect responsible for the plans logs in to the omgevingsloket as architect and co-signs it; the architect is registered with the Order of Architects; digitally co-signed applications and notifications are exempt from the Order's visa, and if the architect signs the application digitally the applicant's co-signature is not required (the text says this of an application, not of a notification)","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-permit-government-decree-2015","passageId":"p-6c1210063c930ca66967d19e","versionId":"1283771","versionStart":"2017-02-23","quote":"Als de vergunningsaanvraag of de melding digitaal wordt ingediend en de medewerking van een architect verplicht is, meldt de architect die verantwoordelijk is voor de plannen bij de aanvraag of melding, zich aan in het omgevingsloket in de hoedanigheid van architect en ondertekent hij mee de aanvraag of melding in het omgevingsloket. De architect in kwestie is ingeschreven bij de Orde van Architecten en is als zodanig opgenomen in hun databank van ingeschreven architecten."},{"id":"e2","sourceId":"flemish-permit-government-decree-2015","passageId":"p-6c1210063c930ca66967d19e","versionId":"1283771","versionStart":"2017-02-23","quote":"De aanvragen of meldingen die conform het eerste lid digitaal worden medeondertekend, zijn vrijgesteld van het visum van de Orde van Architecten."},{"id":"e3","sourceId":"flemish-permit-government-decree-2015","passageId":"p-6c1210063c930ca66967d19e","versionId":"1283771","versionStart":"2017-02-23","quote":"Als de architect de aanvraag digitaal ondertekent, is de medeondertekening door de aanvrager niet vereist."}],"actor":{"text":"The architect responsible for the plans of a digitally filed permit application or notification.","evidenceIds":["e1"]},"action":{"text":"Logs in to the omgevingsloket as architect and co-signs the application or notification there.","evidenceIds":["e1"]},"conditions":[{"text":"Applies when the application or notification is filed digitally and the involvement of an architect is mandatory; the architect is registered with the Order of Architects and listed in its database.","evidenceIds":["e1"]}],"exceptions":[{"text":"Digitally co-signed applications or notifications are exempt from the visa of the Order of Architects.","evidenceIds":["e2"]},{"text":"If the architect signs the application (aanvraag) digitally, the applicant's co-signature is not required. The sentence names only an application; it says nothing of a notification (melding), so it is not extended to notifications.","evidenceIds":["e3"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Flemish Government decree of 27 November 2015 implementing the Environmental Permit Decree of 25 April 2014 (SHA-256 e59bf004…, copy taken on 5 December 2026); in that copy art. 155 has a single version (1283771), from 23 February 2017 with no end date. Any amendment after the copy was taken was not verified.","Art. 155 does not say when an architect's involvement is mandatory. That follows from other rules, among them the Architect Act of 20 February 1939, art. 4 (lk-6d292207-ef99-486d-8fdc-0b5d02c312dc) and the exemptions in the Flemish government decree of 23 May 2003 (lk-0b854c15-4ac4-4ebc-976f-31588df5be0b, lk-c1df48ca-80fa-46c9-be58-5094d1a54bfd); this record does not restate them and does not decide when an architect is required.","LR5 improvement 2026-12-23: the title now names notifications as well as applications for the visa exemption (e2: 'De aanvragen of meldingen'), and the applicant's co-signature exemption is limited to an application, as the third paragraph of art. 155 names only 'de aanvraag' (e3); the version statement now reflects the single art. 155 version in the 5 December 2026 copy; the trigger for mandatory architect involvement is cross-referenced to the records on the Architect Act art. 4 and the Flemish exemption decree of 23 May 2003 instead of being called unchecked.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-38c37932-d611-4c88-b6bf-24869964fa10

- inputSha256: `0915d6acc98aa4fe1dd04b2742003d9ef8fdc12fa923127eae80769147ddca6e`
- dependencyDigests: `{}`
- passages: flemish-permit-government-decree-2015/p-49140de76a0eb576114d7cfe (context), flemish-permit-government-decree-2015/p-ab1456ab2f9d0acc6f1f116d (cited), flemish-permit-government-decree-2015/p-34daacbefac5f66ac4e0bfd0 (cited), flemish-permit-government-decree-2015/p-695c7afd66b9b0dd91580af5 (context), flemish-permit-government-decree-2015/p-48584a7e0ef0212b76b23898 (context), flemish-permit-government-decree-2015/p-146cd93670e5c1a5c4daf5fa (cited), flemish-permit-government-decree-2015/p-3b64babaffd37c626a46f80d (cited), flemish-permit-government-decree-2015/p-d9425d1098d7867277dd750f (cited), flemish-permit-government-decree-2015/p-54739770439e37284b25866f (context), flemish-permit-government-decree-2015/p-2e252d849a63cdda8b62a281 (cited), flemish-permit-government-decree-2015/p-5ee4640136bf77d0fc0b5724 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-38c37932-d611-4c88-b6bf-24869964fa10","kind":"obligation","title":"Flemish Environmental Permit Government Decree 2015, arts. 55, 56 and 59 (art. 59 in its version from 23 October 2020): an express or tacit decision on an environmental permit is published by, where applicable, a poster on the site, the municipal website, a newspaper where applicable, individual notice where applicable and inspection at the town hall; a poster is required when a permit is granted or refused after the ordinary procedure; the applicant posts a yellow poster of at least A2 format with black letters headed 'BEKENDMAKING BESLISSING OMGEVINGSVERGUNNING' within ten days of receiving the decision, for thirty days, where the site borders each public road, at most 2 m high, readable from the road, and informs the municipality of the start date with a declaration, the date being entered in the omgevingsloket; for projects consisting exclusively of mobile or movable installations or activities the poster, where applicable, is put up at the town hall (one municipality) or the provincial house (supra-municipal), publication on the competent authority's website counts as the posting, and the decision is inspected at that town hall or provincial house","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-permit-government-decree-2015","passageId":"p-ab1456ab2f9d0acc6f1f116d","versionId":"1283671","versionStart":"2017-02-23","quote":"Tenzij het uitdrukkelijk anders is bepaald, wordt in deze afdeling verstaan onder beslissing : een uitdrukkelijke of stilzwijgende beslissing over een vergunningsaanvraag."},{"id":"e2","sourceId":"flemish-permit-government-decree-2015","passageId":"p-34daacbefac5f66ac4e0bfd0","versionId":"1283672","versionStart":"2017-02-23","quote":"De beslissing over een omgevingsvergunning wordt bekendgemaakt door :\n1° in voorkomend geval, de aanplakking van een affiche op de plaats waar het voorwerp van de vergunningsaanvraag uitgevoerd zal worden, conform artikel 59;\n2° de publicatie op de website van de gemeente waar het voorwerp van de vergunningsaanvraag uitgevoerd zal worden, conform artikel 60;\n3° in voorkomend geval, de publicatie in een dag- of weekblad, conform artikel 61;\n4° in voorkomend geval, de individuele kennisgeving, conform artikel 62;\n5° de analoge of digitale terinzagelegging van de beslissing in het gemeentehuis van de gemeente waar het voorwerp van de vergunningsaanvraag uitgevoerd zal worden, conform artikel 63."},{"id":"e3","sourceId":"flemish-permit-government-decree-2015","passageId":"p-146cd93670e5c1a5c4daf5fa","versionId":"1406287","versionStart":"2020-10-23","quote":"§ 1. In de volgende gevallen wordt een affiche aangeplakt :\n1° als een omgevingsvergunning wordt verleend;\n2° als een omgevingsvergunning wordt geweigerd nadat de gewone vergunningsprocedure doorlopen is."},{"id":"e4","sourceId":"flemish-permit-government-decree-2015","passageId":"p-146cd93670e5c1a5c4daf5fa","versionId":"1406287","versionStart":"2020-10-23","quote":"De tekst van de aanplakking, vermeld in artikel 57 van dit besluit, wordt met zwarte letters op een gele affiche van minimaal A2-formaat afgedrukt en wordt voorafgegaan door het opschrift \"BEKENDMAKING BESLISSING OMGEVINGSVERGUNNING\"."},{"id":"e5","sourceId":"flemish-permit-government-decree-2015","passageId":"p-3b64babaffd37c626a46f80d","versionId":"1406287","versionStart":"2020-10-23","quote":"§ 2. De affiche wordt aangeplakt uiterlijk tien dagen na de ontvangst van de beslissing en blijft hangen gedurende de periode van dertig dagen, die ingaat op de dag na de eerste dag van de aanplakking. De vergunningsaanvrager brengt de gemeente op de startdatum van de aanplakking op de hoogte van die datum en verklaart hierbij dat de affiche conform artikel 20 van het Omgevingsvergunningenbesluit werd aangeplakt en aangeplakt zal blijven tot de laatste dag van de periode van dertig dagen. Die datum wordt in het omgevingsloket ingevoerd."},{"id":"e6","sourceId":"flemish-permit-government-decree-2015","passageId":"p-3b64babaffd37c626a46f80d","versionId":"1406287","versionStart":"2020-10-23","quote":"De affiche wordt aangeplakt op een plaats waar het voorwerp van de beslissing paalt aan een openbare weg, of als het aan verschillende openbare wegen paalt, aan elk van die openbare wegen. Als het voorwerp van de beslissing niet paalt aan een openbare weg, wordt de affiche aangeplakt op een plaats aan de dichtstbijzijnde openbare weg."},{"id":"e7","sourceId":"flemish-permit-government-decree-2015","passageId":"p-3b64babaffd37c626a46f80d","versionId":"1406287","versionStart":"2020-10-23","quote":"De vergunningsaanvrager plakt de affiche aan op een schutting, op een muur of op een bord dat aan een paal bevestigd is, op de grens tussen het terrein of de toegang tot het terrein en de openbare weg en evenwijdig met de openbare weg, met de tekst gericht naar de openbare weg en op een maximumhoogte van twee meter.\nDe affiche is altijd goed leesbaar vanaf de openbare weg."},{"id":"e8","sourceId":"flemish-permit-government-decree-2015","passageId":"p-3b64babaffd37c626a46f80d","versionId":"1406287","versionStart":"2020-10-23","quote":"Als de beslissing betrekking heeft op het openbaar domein, wordt de affiche aangeplakt aan elke zijde waar men van op de openbare weg de grens van het voorwerp van de beslissing bereikt."},{"id":"e9","sourceId":"flemish-permit-government-decree-2015","passageId":"p-d9425d1098d7867277dd750f","versionId":"1406287","versionStart":"2020-10-23","quote":"§ 3. In afwijking van paragraaf 2 plakt het gemeentebestuur, respectievelijk het provinciebestuur de tekst, vermeld in artikel 57, aan het gemeentehuis of provinciehuis aan in geval van beslissingen over vergunningsaanvragen voor bovengemeentelijke mobiele of verplaatsbare projecten, met toepassing van de voorwaarden, vermeld in dit artikel."},{"id":"e10","sourceId":"flemish-permit-government-decree-2015","passageId":"p-2e252d849a63cdda8b62a281","versionId":"1283674","versionStart":"2017-02-23","quote":"In geval van betwistingen over de bekendmaking stelt de gemeente of de vergunningsaanvrager de nodige verklaringen of bewijsstukken ter beschikking van het bevoegde bestuur, nadat daarom verzocht is."},{"id":"e11","sourceId":"flemish-permit-government-decree-2015","passageId":"p-34daacbefac5f66ac4e0bfd0","versionId":"1283672","versionStart":"2017-02-23","quote":"In afwijking van het eerste lid wordt een beslissing over vergunningsaanvragen voor projecten of voor veranderingen aan projecten die uitsluitend mobiele of verplaatsbare inrichtingen of activiteiten omvatten, bekendgemaakt door :\n1° in voorkomend geval, de aanplakking van een affiche aan :\na) het gemeentehuis van de gemeente waar het voorwerp van de vergunningsaanvraag uitgevoerd zal worden in geval van mobiele of verplaatsbare inrichtingen of activiteiten in één gemeente, conform artikel 59 van dit besluit;\nb) het provinciehuis van de provincie of provincies waar het voorwerp van de vergunningsaanvraag voor bovengemeentelijke mobiele of verplaatsbare projecten uitgevoerd zal worden, conform artikel 59 van dit besluit;\n2° de publicatie op de website van de bevoegde overheid, conform artikel 60 van dit besluit. Die publicatie geldt als aanplakking, als vermeld in artikel 35, eerste lid, artikel 49, eerste lid, en artikel 54, 3°, van het decreet van 25 april 2014;\n3° in voorkomend geval, de publicatie in een dag- of weekblad, conform artikel 61 van dit besluit;\n4° in voorkomend geval, de individuele kennisgeving, conform artikel 62 van dit besluit;\n5° de analoge of digitale terinzagelegging van de beslissing in :\na) het gemeentehuis van de gemeente waar het voorwerp van de vergunningsaanvraag uitgevoerd zal worden in geval van mobiele of verplaatsbare inrichtingen of activiteiten in één gemeente, conform artikel 63 van dit besluit;\nb) het provinciehuis van de provincie of provincies waar het voorwerp van de vergunningsaanvraag voor bovengemeentelijke mobiele of verplaatsbare projecten uitgevoerd zal worden, conform artikel 63 van dit besluit."}],"actor":{"text":"The permit applicant (vergunningsaanvrager), for the poster on site; the municipality and competent authority for the other forms of publication. For projects consisting exclusively of mobile or movable installations or activities, see the exceptions.","evidenceIds":["e2","e5","e7","e11"]},"action":{"text":"Posts the decision poster on the site and informs the municipality of the posting start date with a declaration that the poster was put up and will remain until the last day of the thirty days.","evidenceIds":["e3","e5","e7"]},"conditions":[{"text":"'Decision' covers both an express and a tacit decision on the permit application.","evidenceIds":["e1"]},{"text":"A poster is required when a permit is granted, and when a permit is refused after the ordinary procedure (the text lists no poster for a refusal after the simplified procedure).","evidenceIds":["e3"]},{"text":"Placement of the poster on site: where the site borders a public road, at each bordering public road (or the nearest public road); for public domain, at each side where the site boundary is reached from the road; on a fence, wall or board on a post at the boundary between the site or its access and the road, parallel to the road, text facing the road, at most 2 m high, always readable from the road.","evidenceIds":["e6","e7","e8"]},{"text":"In a dispute about the publication, the municipality or the applicant gives the competent authority the necessary declarations or evidence when asked (art. 58).","evidenceIds":["e10"]}],"exceptions":[{"text":"Art. 56, second paragraph: by way of derogation from the first paragraph, a decision on an application for a project, or a change to a project, consisting exclusively of mobile or movable installations or activities is published by: where applicable, a poster at the town hall of the municipality where it will be carried out (mobile or movable installations or activities in one municipality) or at the provincial house of the province or provinces concerned (supra-municipal mobile or movable projects), in accordance with art. 59; publication on the website of the competent authority (art. 60), which counts as the posting referred to in arts. 35, first paragraph, 49, first paragraph, and 54, 3°, of the decree of 25 April 2014; where applicable, a newspaper and individual notice; and inspection of the decision at that town hall or provincial house.","evidenceIds":["e11"]},{"text":"Art. 59, § 3: by way of derogation from § 2, for decisions on supra-municipal mobile or movable projects the municipal or provincial administration posts the art. 57 text at the town hall or provincial house. For a mobile or movable project in one municipality, the texts read do not say who puts up the town-hall poster.","evidenceIds":["e9","e11"]}],"timing":[{"text":"Posted at the latest ten days after receipt of the decision and kept for thirty days, starting on the day after the first day of posting; the applicant informs the municipality on the start date, and the date is entered in the omgevingsloket.","evidenceIds":["e5"]}],"quantities":[{"text":"Yellow poster, at least A2 format, black letters, headed 'BEKENDMAKING BESLISSING OMGEVINGSVERGUNNING'; maximum height of 2 m.","evidenceIds":["e4","e7"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Flemish Government decree of 27 November 2015 implementing the Environmental Permit Decree of 25 April 2014 (SHA-256 e59bf004…); arts. 55 and 56 are shown in their version from 23 February 2017 and art. 59 in its version from 23 October 2020. Whether that text is still the version in force on 9 December 2026, and any later amendment, was not verified.","Art. 59, §§ 1 and 2 (passages p-146cd936… and p-3b64baba…) were read as context; they belong to another research batch. Art. 57 (the municipality provides the text of the poster, which includes how to appeal) was read at review and is not quoted; art. 58 is quoted from its version of 23 February 2017. The poster declaration refers to 'artikel 20 van het Omgevingsvergunningenbesluit' as written in the archived text; art. 20 of this decree sets the same placement rules for the public-inquiry poster, and whether the reference in art. 59 is meant or a drafting remnant is not settled by the saved text.","The legal consequences of late or defective posting (for example for appeal periods under art. 54 of the decree of 25 April 2014) were not examined.","LR5 improvement 2026-12-23: added art. 56, second paragraph (passage p-34daacbe…, version from 23 February 2017), the derogating publication for projects consisting exclusively of mobile or movable installations or activities, after the INITIAL_REVIEW findings of claude-w25-rev-a, claude-w25-rev-b and chatgpt-20261220-1724-lr7c-f93b; the record previously gave only the supra-municipal case of art. 59, § 3, and so was wrong for mobile or movable projects in one municipality. Individual notice is now marked 'where applicable' (art. 56, 4°) and the poster format 'at least A2'. The record still joins the publication channels of art. 56, the applicant's poster duty of art. 59 and art. 58; it was not split.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-409a84c2-8771-48a0-abe4-1012f1839c5d

- inputSha256: `8b465086d90d9b1521d2acbeafbca528c5cda23d852bd4c313d378d09b6233ca`
- dependencyDigests: `{"lk-03196a07-9781-4d3d-aa8d-6c8b854a20e4": "053d6a7539136851901eeb7dd61c7a1d4d20f5d31a99cdb612654aff12109331", "lk-f3d8d795-30e2-4864-9cbd-37810a49e1e6": "7cb5a9976b5ea76405f127c48737f9fcc21e808accda6bae05753c9291bba51f"}`
- passages: flemish-permit-government-decree-2015/p-69895b3f44ba44374f4103b1 (cited), flemish-permit-government-decree-2015/p-f3c4c9293170448c0da47777 (cited), flemish-permit-government-decree-2015/p-64ee1fc6d2c7fc15b63a0f65 (cited), flemish-permit-government-decree-2015/p-b447d78815d982366734fd74 (context), flemish-permit-government-decree-2015/p-2a39630564231c3c48a68b3d (context), flemish-permit-decree-2014/p-ce3621ff4b2c0a36eec7c686 (context), flemish-permit-decree-2014/p-20818f5d529b7a4d6e4fe6bc (cited), flemish-permit-decree-2014/p-d404a2c2e05d2279ac855364 (cited), flemish-permit-decree-2014/p-2c38e20ce50ebd8c9651c9ae (context)

```json
{"schemaVersion":"1.2.0","id":"lk-409a84c2-8771-48a0-abe4-1012f1839c5d","kind":"threshold","title":"Flemish Environmental Permit Government Decree 2015, art. 13, first paragraph, 1°, read with art. 11, 2° (versions from 23 October 2020): for a project that exclusively concerns permit-requiring urban-planning works, parcelling or the adjustment of a parcelling permit, the simplified permit procedure applies to urban-planning works that either conform to a municipal or provincial spatial implementation plan, special zoning plan (BPA) or unexpired parcelling permit, or do not involve buildings or constructions above 20 m (or raising those above 20 m by more than 5 m), infrastructure works longer than 500 m, function changes over 500 m² gross ground area (bruto grondoppervlakte), deviations from parcelling rules or listed VCRO derogations, and, only outside industrial areas in the broad sense, buildings over 500 m² gross ground area or 3000 m³ gross volume, or deforestation, significant relief changes, land use or recreational grounds over more than 1000 m²; it does not apply where the application must include an environmental impact report, a safety report or an appropriate assessment, or where a municipal council decision on a municipal road is required (art. 17, §§ 3 and 4, of the decree of 25 April 2014)","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-permit-government-decree-2015","passageId":"p-f3c4c9293170448c0da47777","versionId":"1406271","versionStart":"2020-10-23","quote":"1° aanvragen voor projecten die stedenbouwkundige handelingen omvatten, de vergunningsaanvragen voor projecten of voor veranderingen daaraan, waarbij de aangevraagde stedenbouwkundige handelingen voldoen aan een van de volgende voorwaarden :"},{"id":"e2","sourceId":"flemish-permit-government-decree-2015","passageId":"p-f3c4c9293170448c0da47777","versionId":"1406271","versionStart":"2020-10-23","quote":"a) de handelingen worden uitgevoerd in een gebied waarvoor een gemeentelijk of provinciaal ruimtelijk uitvoeringsplan, een bijzonder plan van aanleg of een niet-vervallen verkaveling bestaat, en het aangevraagde is in overeenstemming met de bepalingen van het gemeentelijk of provinciaal ruimtelijk uitvoeringsplan, het bijzonder plan van aanleg of de niet-vervallen verkaveling;"},{"id":"e3","sourceId":"flemish-permit-government-decree-2015","passageId":"p-f3c4c9293170448c0da47777","versionId":"1406271","versionStart":"2020-10-23","quote":"1) i) het oprichten van gebouwen of constructies met een hoogte van meer dan twintig meter;\nii) het verbouwen van lagere gebouwen of constructies waardoor die een hoogte van meer dan twintig meter bereiken;\niii) het verhogen van gebouwen of constructies die hoger zijn dan twintig meter met meer dan vijf meter;\n2) het oprichten of wijzigen van infrastructuurwerken met een lengte van meer dan 500 meter;"},{"id":"e4","sourceId":"flemish-permit-government-decree-2015","passageId":"p-f3c4c9293170448c0da47777","versionId":"1406271","versionStart":"2020-10-23","quote":"i) het oprichten van gebouwen of constructies met een bruto grondoppervlakte van meer dan 500 vierkante meter;"},{"id":"e5","sourceId":"flemish-permit-government-decree-2015","passageId":"p-f3c4c9293170448c0da47777","versionId":"1406271","versionStart":"2020-10-23","quote":"i) het oprichten van gebouwen of constructies met een brutovolume van meer dan 3000 kubieke meter;"},{"id":"e6","sourceId":"flemish-permit-government-decree-2015","passageId":"p-f3c4c9293170448c0da47777","versionId":"1406271","versionStart":"2020-10-23","quote":"5) uitgevoerd buiten een industriegebied in de ruime zin en telkens met een grondoppervlakte van meer dan 1000 vierkante meter :\ni) het ontbossen;\nii) het aanmerkelijk wijzigen van het reliëf van de bodem;\niii) het gewoonlijk gebruiken, aanleggen of inrichten van een grond;"},{"id":"e7","sourceId":"flemish-permit-government-decree-2015","passageId":"p-64ee1fc6d2c7fc15b63a0f65","versionId":"1406271","versionStart":"2020-10-23","quote":"6) het geheel of gedeeltelijk wijzigen van de hoofdfunctie van een bebouwd onroerend goed met het oog op een nieuwe functie, met een bruto grondoppervlakte van meer dan 500 vierkante meter;\n7) aanvragen die afwijken van verkavelingsvoorschriften;"},{"id":"e8","sourceId":"flemish-permit-government-decree-2015","passageId":"p-64ee1fc6d2c7fc15b63a0f65","versionId":"1406271","versionStart":"2020-10-23","quote":"9) aanvragen waarvoor de toepassing is vereist van artikel 4.4.1, 4.4.3, 4.4.6, 4.4.7, 4.4.9/1, 4.4.16 tot en met 4.4.23 en 4.4.26, § 2, van de VCRO;"},{"id":"e9","sourceId":"flemish-permit-government-decree-2015","passageId":"p-64ee1fc6d2c7fc15b63a0f65","versionId":"1406271","versionStart":"2020-10-23","quote":"In het eerste lid wordt verstaan onder industriegebied in de ruime zin : elk gebied dat hoofdzakelijk bestemd is voor industrie en bedrijvigheid, zoals gebied voor vervuilende industrie, gebied voor milieubelastende industrie, gebied voor ambachtelijke bedrijven en kleine en middelgrote ondernemingen, regionaal bedrijventerrein of lokaal bedrijventerrein."},{"id":"e10","sourceId":"flemish-permit-government-decree-2015","passageId":"p-64ee1fc6d2c7fc15b63a0f65","versionId":"1406271","versionStart":"2020-10-23","quote":"iv) het aanleggen of wijzigen van recreatieve terreinen;"},{"id":"e11","sourceId":"flemish-permit-government-decree-2015","passageId":"p-f3c4c9293170448c0da47777","versionId":"1406271","versionStart":"2020-10-23","quote":"De vereenvoudigde vergunningsprocedure is van toepassing op :"},{"id":"e12","sourceId":"flemish-permit-government-decree-2015","passageId":"p-f3c4c9293170448c0da47777","versionId":"1406271","versionStart":"2020-10-23","quote":"b) de handelingen hebben geen betrekking op :"},{"id":"e13","sourceId":"flemish-permit-government-decree-2015","passageId":"p-69895b3f44ba44374f4103b1","versionId":"1406270","versionStart":"2020-10-23","quote":"Conform artikel 17, § 2, van het decreet van 25 april 2014 en met behoud van de toepassing van artikel 17, § 3 en § 4, van het decreet van 25 april 2014 is de vereenvoudigde vergunningsprocedure van toepassing op een vergunningsaanvraag voor :"},{"id":"e14","sourceId":"flemish-permit-government-decree-2015","passageId":"p-69895b3f44ba44374f4103b1","versionId":"1406270","versionStart":"2020-10-23","quote":"2° in geval van een project dat uitsluitend betrekking heeft op vergunningsplichtige stedenbouwkundige handelingen, het verkavelen van gronden of de bijstelling van een omgevingsvergunning voor het verkavelen van gronden : de projecten, vermeld in artikel 13 van dit besluit, of veranderingen daaraan;"},{"id":"e15","sourceId":"flemish-permit-government-decree-2015","passageId":"p-69895b3f44ba44374f4103b1","versionId":"1406270","versionStart":"2020-10-23","quote":"5° in geval van een project dat betrekking heeft op minstens twee van de vergunningsplichten, vermeld in artikel 5, 1°, van het decreet van 25 april 2014 : de projecten, vermeld in artikel 14 van dit besluit, of veranderingen eraan."},{"id":"e16","sourceId":"flemish-permit-decree-2014","passageId":"p-20818f5d529b7a4d6e4fe6bc","versionId":"1382418","versionStart":"2019-09-01","versionEnd":"2999-12-31","quote":"§ 3. De vereenvoudigde vergunningsprocedure is niet van toepassing voor projecten waarvoor de vergunningsaanvraag minstens een van de volgende bijlagen moet omvatten:\n1° een milieueffectrapport;\n2° een veiligheidsrapport;\n3° een passende beoordeling als vermeld in artikel 36ter, § 3, van het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu."},{"id":"e17","sourceId":"flemish-permit-decree-2014","passageId":"p-d404a2c2e05d2279ac855364","versionId":"1382418","versionStart":"2019-09-01","versionEnd":"2999-12-31","quote":"§ 4. De vereenvoudigde vergunningsprocedure is niet van toepassing voor projecten waarvoor met toepassing van artikel 31 een beslissing van de gemeenteraad vereist is over de aanleg, wijziging, verplaatsing of opheffing van een gemeenteweg."}],"actor":{"text":"Applicant for an environmental permit for urban-planning works (stedenbouwkundige handelingen) and the competent authority.","evidenceIds":["e1"]},"action":{"text":"The application follows the simplified permit procedure when the requested works meet one of the two alternative conditions a) or b), unless art. 17, § 3 or § 4, of the decree of 25 April 2014 excludes it.","evidenceIds":["e11","e1","e13","e16","e17"]},"conditions":[{"text":"Through art. 11, 2°, the art. 13 cases apply to a project that exclusively concerns permit-requiring urban-planning works, the parcelling of land or the adjustment of a parcelling permit; a project concerning at least two of the permit duties of art. 5, 1°, of the decree of 25 April 2014 falls under art. 11, 5°, and art. 14 (not read here) instead.","evidenceIds":["e13","e14","e15"]},{"text":"Condition a): the works are in an area covered by a municipal or provincial spatial implementation plan, a special zoning plan (BPA) or an unexpired parcelling permit and conform to it.","evidenceIds":["e2"]},{"text":"Condition b): the works do not involve any of the listed larger categories (height, length, area, volume, land use, function change, deviations from parcelling rules, listed VCRO derogations).","evidenceIds":["e12","e3","e4","e5","e6","e10","e7","e8"]},{"text":"The area, volume and land-use limits in b) 3) to 5) apply only outside an industrial area in the broad sense, which covers areas mainly intended for industry and business, including areas for crafts and SMEs and regional or local business parks.","evidenceIds":["e4","e5","e6","e9"]}],"exceptions":[{"text":"Art. 11 applies the simplified procedure 'met behoud van de toepassing van artikel 17, § 3 en § 4' of the decree of 25 April 2014: it does not apply to projects whose application must include at least one of an environmental impact report, a safety report or an appropriate assessment under art. 36ter, § 3, of the decree of 21 October 1997 (§ 3), nor to projects for which a decision of the municipal council on the construction, change, relocation or abolition of a municipal road is required under art. 31 (§ 4).","evidenceIds":["e13","e16","e17"]}],"quantities":[{"text":"Height: erecting buildings or constructions above 20 m, converting lower ones so they exceed 20 m, or raising those above 20 m by more than 5 m; infrastructure works longer than 500 m.","evidenceIds":["e3"]},{"text":"Outside industrial areas: erecting buildings or constructions over 500 m² gross ground area (bruto grondoppervlakte) or over 3000 m³ gross volume; converting smaller ones so that they reach that area or exceed that volume; extending them by more than 500 m² or by more than 3000 m³.","evidenceIds":["e4","e5"]},{"text":"Only outside industrial areas, each over more than 1000 m²: deforestation, significant relief changes, habitual use or laying out of land, and creating or changing recreational grounds. Wherever the works are: function changes of a built property over 500 m² gross ground area (bruto grondoppervlakte).","evidenceIds":["e6","e10","e7"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Flemish Government decree of 27 November 2015 implementing the Environmental Permit Decree of 25 April 2014 (SHA-256 e59bf004…); art. 13 is shown in its version from 23 October 2020. Whether that text is still the version in force on 9 December 2026, and any later amendment, was not verified.","The 'simplified procedure' reading for urban-planning works rests on art. 11, 2°, which refers to this article; art. 13, 1°, b), 1) ii), 3) ii)-iii) and 4) ii)-iii) are only summarised. VCRO articles referred to in point 9) and the parcelling, plan and zoning status of any site were not checked. Points 2° (parcelling) and 3° (military installations) are not covered.","The archive lists a future version of art. 17 of the decree of 25 April 2014 without a fixed start date (shown as 3000-01-01), whose text concerns the competent authorities rather than the simplified procedure; when and in what form that renumbered text enters into force is unknown, and it was not applied here.","LR5 improvement 2026-12-23: added the scope of art. 11, 2° (only projects exclusively concerning urban-planning works, parcelling or parcelling adjustments; mixed projects under art. 11, 5°, and art. 14) and the exclusions of art. 17, §§ 3 and 4, of the decree of 25 April 2014, quoted from the archived version of 1 September 2019, after the INITIAL_REVIEW findings of claude-w25-rev-a, claude-w25-rev-b and chatgpt-20261220-1724-lr7c-f93b; 'bruto grondoppervlakte' is now rendered as gross ground area with the Dutch term, and the conversion and extension limbs of points 3) and 4) are stated separately.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"DEPENDS_ON","target":"lk-03196a07-9781-4d3d-aa8d-6c8b854a20e4","evidenceIds":["e13","e16","e17"],"note":"Art. 11 applies the simplified procedure subject to art. 17, §§ 3 and 4, of the decree of 25 April 2014, recorded in the target."},{"type":"DEPENDS_ON","target":"lk-f3d8d795-30e2-4864-9cbd-37810a49e1e6","evidenceIds":["e13","e14"],"note":"Art. 11, 2°, recorded in the target, makes the art. 13 projects subject to the simplified procedure only for projects exclusively concerning urban-planning works, parcelling or parcelling adjustments."}]}
```

## lk-633ae558-f6a1-421a-8aae-fd88e967efba

- inputSha256: `fd401a991b876835451070eeefb86a2fb6f1b0ad44748adc46c84e380420bc84`
- dependencyDigests: `{}`
- passages: flemish-permit-government-decree-2015/p-64ee1fc6d2c7fc15b63a0f65 (context), flemish-permit-government-decree-2015/p-b447d78815d982366734fd74 (cited), flemish-permit-government-decree-2015/p-f131e4fc86b254a6fdbb8b5b (context), flemish-permit-government-decree-2015/p-15669fa538a338555791d202 (context), flemish-permit-government-decree-2015/p-5d6a793a0a30eb1b8fd9f09b (cited), flemish-permit-government-decree-2015/p-3969f3eee05d7e7949b87027 (context), flemish-permit-government-decree-2015/p-c51c4419d192d22f7de07ed5 (cited), flemish-permit-government-decree-2015/p-52fbbefb001f5f7a602c288b (context)

```json
{"schemaVersion":"1.1.0","id":"lk-633ae558-f6a1-421a-8aae-fd88e967efba","kind":"obligation","title":"Flemish Environmental Permit Government Decree 2015, art. 23, § 1 (version from 23 October 2020): before the public inquiry the municipality sends the notice text to the owners of parcels within 100 m of a class 1 classified installation, and to owners of adjacent parcels for class 2 installations, for urban-planning works or parcelling on parcels with a cadastral number and for retail activities (adjacent owners by secure delivery), except for line infrastructure and adjustments of parcelling permits; with combined notices the widest applies","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-permit-government-decree-2015","passageId":"p-b447d78815d982366734fd74","versionId":"1406272","versionStart":"2020-10-23","quote":"§ 1. Als de vergunningsaanvraag betrekking heeft op de exploitatie van een ingedeelde inrichting of activiteit van de eerste klasse, brengt de gemeente de eigenaars van de percelen op de hoogte als hun gebouwen of percelen in een straal van 100 meter liggen rond :"},{"id":"e2","sourceId":"flemish-permit-government-decree-2015","passageId":"p-b447d78815d982366734fd74","versionId":"1406272","versionStart":"2020-10-23","quote":"Als de vergunningsaanvraag betrekking heeft op de exploitatie van een ingedeelde inrichting of activiteit van de tweede klasse, stelt de gemeente de eigenaars van de aanpalende percelen in kennis van het openbaar onderzoek."},{"id":"e3","sourceId":"flemish-permit-government-decree-2015","passageId":"p-b447d78815d982366734fd74","versionId":"1406272","versionStart":"2020-10-23","quote":"Als de vergunningsaanvraag betrekking heeft op stedenbouwkundige handelingen op een perceel met een kadastraal nummer of het verkavelen van gronden met een kadastraal nummer of kleinhandelsactiviteiten, stelt de gemeente de eigenaars van de aanpalende percelen in kennis tenzij de vergunningsaanvraag betrekking heeft op :\n1° lijninfrastructuren en aanhorigheden;"},{"id":"e4","sourceId":"flemish-permit-government-decree-2015","passageId":"p-b447d78815d982366734fd74","versionId":"1406272","versionStart":"2020-10-23","quote":"De inkennisstelling, vermeld in het eerste, tweede en derde lid, gebeurt door de tekst, vermeld in artikel 18, voor de aanvang van het openbaar onderzoek te bezorgen op volgende wijze :\n1° bij beveiligde zending voor wat betreft de eigenaars van aanpalende percelen;\n2° bij gewone of beveiligde zending in de andere gevallen."},{"id":"e5","sourceId":"flemish-permit-government-decree-2015","passageId":"p-b447d78815d982366734fd74","versionId":"1406272","versionStart":"2020-10-23","quote":"In het tweede, derde en vierde lid wordt verstaan onder aanpalend perceel : een perceel met kadastraal nummer dat op minstens één punt grenst aan de plaats waar het voorwerp van de vergunningsaanvraag zal worden uitgevoerd of aan percelen in eigendom van de vergunningsaanvrager, die palen aan die plaats."},{"id":"e6","sourceId":"flemish-permit-government-decree-2015","passageId":"p-b447d78815d982366734fd74","versionId":"1406272","versionStart":"2020-10-23","quote":"Bij een combinatie van kennisgevingen als vermeld in het eerste, tweede of derde lid, geldt de ruimste kennisgeving."},{"id":"e7","sourceId":"flemish-permit-government-decree-2015","passageId":"p-b447d78815d982366734fd74","versionId":"1406272","versionStart":"2020-10-23","quote":"2° de bijstelling van de omgevingsvergunning voor het verkavelen van gronden. In dat geval gebeurt de individuele kennisgeving overeenkomstig artikel 85 of artikel 86 van het decreet van 25 april 2014."},{"id":"e8","sourceId":"flemish-permit-government-decree-2015","passageId":"p-5d6a793a0a30eb1b8fd9f09b","versionId":"1283631","versionStart":"2017-02-23","quote":"In afwijking van het derde lid wordt een vergunningsaanvraag voor projecten of voor veranderingen aan projecten die uitsluitend mobiele of verplaatsbare inrichtingen of activiteiten omvatten, bekendgemaakt door :\n1° de publicatie op de website van de bevoegde overheid, conform artikel 21;\n2° in voorkomend geval, de publicatie in een dag- of weekblad, conform artikel 22;\n3° de analoge of digitale terinzagelegging van de vergunningsaanvraag in :\na) het gemeentehuis in geval van uitsluitend mobiele of verplaatsbare inrichtingen of activiteiten in één gemeente, conform artikel 24;\nb) het provinciehuis van de provincie of provincies waar het voorwerp van de vergunningsaanvraag voor bovengemeentelijke mobiele of verplaatsbare projecten uitgevoerd zal worden, conform artikel 24;\n4° in voorkomend geval, een informatievergadering, conform artikel 25."},{"id":"e9","sourceId":"flemish-permit-government-decree-2015","passageId":"p-c51c4419d192d22f7de07ed5","versionId":"1406272","versionStart":"2020-10-23","quote":"§ 3. De gemeente zoekt de namen en adressen van de eigenaars en de haar gekende gebruikers op."}],"actor":{"text":"The municipality where the project will be carried out.","evidenceIds":["e1","e2","e3"]},"action":{"text":"Sends the public-inquiry notice text (art. 18) to the owners concerned before the inquiry starts: adjacent owners by secure delivery, others by ordinary or secure delivery.","evidenceIds":["e4"]},"conditions":[{"text":"Class 1 classified installation or activity: owners of buildings or parcels within a 100 m radius of the parcel boundaries (or of the outer limits where there is no cadastral number).","evidenceIds":["e1"]},{"text":"Class 2 classified installation or activity: owners of adjacent parcels (second paragraph).","evidenceIds":["e2"]},{"text":"Urban-planning works on a parcel with a cadastral number, parcelling of land with a cadastral number, or retail activities: owners of adjacent parcels (third paragraph). The text attaches 'met een kadastraal nummer' to the works and to the parcelling; retail activities are listed separately.","evidenceIds":["e3"]},{"text":"An adjacent parcel is a cadastral parcel touching at least at one point the place of the project or parcels of the applicant that border that place.","evidenceIds":["e5"]},{"text":"The municipality looks up the names and addresses of the owners and of the users known to it (§ 3).","evidenceIds":["e9"]}],"exceptions":[{"text":"No adjacent-owner notice under the third paragraph for line infrastructure and its appurtenances, nor for adjustments of parcelling permits (those follow arts. 85 or 86 of the decree of 25 April 2014).","evidenceIds":["e3","e7"]},{"text":"Art. 16, fourth paragraph: an application for a project, or a change to a project, consisting exclusively of mobile or movable installations or activities is announced by the competent authority's website, where applicable a newspaper, inspection at the town hall or provincial house and where applicable an information meeting; individual notice under art. 23 is not among those means.","evidenceIds":["e8"]}],"timing":[{"text":"The notice is sent before the start of the public inquiry.","evidenceIds":["e4"]}],"quantities":[{"text":"Radius of 100 m for class 1 installations; where several notices combine, the widest applies.","evidenceIds":["e1","e6"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Flemish Government decree of 27 November 2015 implementing the Environmental Permit Decree of 25 April 2014 (SHA-256 e59bf004…); art. 23 is shown in its version from 23 October 2020. Whether that text is still the version in force on 9 December 2026, and any later amendment, was not verified.","This is a duty of the municipality, not of the applicant or contractor; art. 18 (content of the notice text) was read. Art. 23, § 2 (notice to the beneficiaries of easements or contractual land-use obligations named in a parcelling application) is not covered.","LR5 improvement 2026-12-23: separated the class 2 and the third-paragraph cases and corrected the title and condition, which read the cadastral-number qualifier as applying to retail activities, after the INITIAL_REVIEW finding of chatgpt-20261220-1724-lr7c-f93b; added art. 16, fourth paragraph (no individual notice for exclusively mobile or movable projects) and art. 23, § 3, after the finding of claude-w25-rev-a.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-6645c996-0e5a-4644-8094-ac2d6e36945d

- inputSha256: `49d11f938c55a82d1497ff07797a9b6306c86de0f2e039aa5aa3bd77ca2097d6`
- dependencyDigests: `{}`
- passages: flemish-permit-government-decree-2015/p-15669fa538a338555791d202 (context), flemish-permit-government-decree-2015/p-5d6a793a0a30eb1b8fd9f09b (cited), flemish-permit-government-decree-2015/p-3969f3eee05d7e7949b87027 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-6645c996-0e5a-4644-8094-ac2d6e36945d","kind":"deadline","title":"Flemish Environmental Permit Government Decree 2015, art. 16 (version from 23 February 2017): where a public inquiry must be held it lasts thirty days and starts within ten days after the application is declared admissible and complete (or after a decision to hold a new inquiry); without such a declaration the ten days run from the fortieth day after filing; the application is announced by a poster on the site (art. 20), the municipal website (art. 21), where applicable a newspaper (art. 22) and individual notice (art. 23), inspection at the town hall (art. 24) and where applicable an information meeting (art. 25)","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-permit-government-decree-2015","passageId":"p-5d6a793a0a30eb1b8fd9f09b","versionId":"1283631","versionStart":"2017-02-23","quote":"Als een openbaar onderzoek moet worden gehouden, duurt dat onderzoek dertig dagen en begint het binnen de periode van tien dagen :\n1° na de datum waarop de vergunningsaanvraag ontvankelijk en volledig is verklaard in geval van een eerste openbaar onderzoek in eerste aanleg;\n2° in voorkomend geval, na de datum van de beslissing van de bevoegde overheid om een openbaar onderzoek te organiseren naar aanleiding van de toepassing van een administratieve lus of een wijziging van de vergunningsaanvraag."},{"id":"e2","sourceId":"flemish-permit-government-decree-2015","passageId":"p-5d6a793a0a30eb1b8fd9f09b","versionId":"1283631","versionStart":"2017-02-23","quote":"Bij gebrek aan een ontvankelijk- en volledigverklaring begint de termijn van tien dagen, vermeld in het eerste lid, 1°, te lopen op de veertigste dag na de indiening van de vergunningsaanvraag."},{"id":"e3","sourceId":"flemish-permit-government-decree-2015","passageId":"p-5d6a793a0a30eb1b8fd9f09b","versionId":"1283631","versionStart":"2017-02-23","quote":"De vergunningsaanvraag wordt bekendgemaakt door :\n1° de aanplakking van een affiche op de plaats waar het voorwerp van de vergunningsaanvraag uitgevoerd zal worden, conform artikel 20;\n2° de publicatie op de website van de gemeente waar het voorwerp van de vergunningsaanvraag uitgevoerd zal worden, conform artikel 21;\n3° in voorkomend geval, de publicatie in een dag- of weekblad, conform artikel 22;\n4° in voorkomend geval, de individuele kennisgeving, conform artikel 23;\n5° de analoge of digitale terinzagelegging van de vergunningsaanvraag in het gemeentehuis van de gemeente waar het voorwerp van de vergunningsaanvraag uitgevoerd zal worden, conform artikel 24;\n6° in voorkomend geval, een informatievergadering, conform artikel 25."},{"id":"e4","sourceId":"flemish-permit-government-decree-2015","passageId":"p-5d6a793a0a30eb1b8fd9f09b","versionId":"1283631","versionStart":"2017-02-23","quote":"In afwijking van het derde lid wordt een vergunningsaanvraag voor projecten of voor veranderingen aan projecten die uitsluitend mobiele of verplaatsbare inrichtingen of activiteiten omvatten, bekendgemaakt door :\n1° de publicatie op de website van de bevoegde overheid, conform artikel 21;\n2° in voorkomend geval, de publicatie in een dag- of weekblad, conform artikel 22;\n3° de analoge of digitale terinzagelegging van de vergunningsaanvraag in :\na) het gemeentehuis in geval van uitsluitend mobiele of verplaatsbare inrichtingen of activiteiten in één gemeente, conform artikel 24;\nb) het provinciehuis van de provincie of provincies waar het voorwerp van de vergunningsaanvraag voor bovengemeentelijke mobiele of verplaatsbare projecten uitgevoerd zal worden, conform artikel 24;\n4° in voorkomend geval, een informatievergadering, conform artikel 25."}],"actor":{"text":"The competent authority and the municipality handling an environmental permit application that needs a public inquiry, and the applicant on whose project site the poster hangs. Art. 16 itself names no actor; see the limitation on art. 20.","evidenceIds":["e1","e3"]},"action":{"text":"Hold a thirty-day public inquiry, announced by a poster at the place of the project, the municipal website, inspection at the town hall and, where applicable, a newspaper, individual notice and an information meeting.","evidenceIds":["e1","e3"]},"conditions":[{"text":"Applies where a public inquiry must be held (the ordinary procedure).","evidenceIds":["e1"]}],"exceptions":[{"text":"Projects or changes to projects consisting exclusively of mobile or movable installations or activities are announced, by way of derogation from the third paragraph, by the competent authority's website, where applicable a newspaper, inspection at the town hall (one municipality) or the provincial house (supra-municipal) and where applicable an information meeting; neither a poster on site nor individual notice is listed.","evidenceIds":["e4"]}],"timing":[{"text":"The inquiry lasts thirty days and starts within ten days after the admissibility and completeness declaration (first inquiry in first instance) or after the decision to hold a new inquiry after an administrative loop or a change of the application.","evidenceIds":["e1"]},{"text":"Without an admissibility and completeness declaration, the ten-day period of the first paragraph, 1° (first inquiry in first instance), starts on the fortieth day after the application was filed.","evidenceIds":["e2"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Flemish Government decree of 27 November 2015 implementing the Environmental Permit Decree of 25 April 2014 (SHA-256 e59bf004…); art. 16 is shown in its version from 23 February 2017. Whether that text is still the version in force on 9 December 2026, and any later amendment, was not verified.","Arts. 21 to 25 (website, newspaper, individual notice, inspection and information meeting) were only partly read. Art. 20 was read at review: the applicant puts up the poster at the latest on the day before the inquiry starts and tells the municipality the start date. That rule is the subject of proposition lk-094b16cf-3765-4d54-9197-718ba89652df and is not quoted here.","LR5 improvement 2026-12-23: the exception for exclusively mobile or movable projects now also states that individual notice is not listed and names the provincial house, and the fortieth-day rule is tied to the first paragraph, 1°, after the INITIAL_REVIEW finding of chatgpt-20261220-1724-lr7c-f93b.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-78d679ee-5d26-4dcc-a22a-b043401cb703

- inputSha256: `da6a0e8bff37e0183d98123852d0a27d21b2695ed07e3a8dcfbb0c78881e7877`
- dependencyDigests: `{"lk-16f9c461-c017-4f9c-95de-f48eee389a6e": "f04d858a8e4912d59e72ec51ef3722363d945b3dc4978674f29d7ab2b582ca78"}`
- passages: flemish-permit-government-decree-2015/p-b033d1d21b53676655cc739a (context), flemish-permit-government-decree-2015/p-e66cd6e0167741ef6015116b (cited), flemish-permit-government-decree-2015/p-e39d50677352962150c226ee (context), flemish-permit-government-decree-2015/p-8349a9db556a545c61a388ae (context), flemish-permit-government-decree-2015/p-5701eba84a2f7c2c8cbd1188 (cited), flemish-permit-government-decree-2015/p-432c1e8ea46fc1ea03c6928a (context), flemish-permit-government-decree-2015/p-210d1e485da16de9934cc604 (context), flemish-permit-government-decree-2015/p-c9e3c6766e6d8eddb339fbed (cited), flemish-permit-government-decree-2015/p-aaaf6ce63de61d159d3d2665 (cited), flemish-permit-government-decree-2015/p-a2f9df86f592152890c7f7ef (context), flemish-permit-government-decree-2015/p-fbd9b40a36d01bb02e624818 (context), flemish-permit-government-decree-2015/p-b3f44cc1262a6736cc25673b (cited), flemish-permit-government-decree-2015/p-bc73f0c32978fcf91bbbb400 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-78d679ee-5d26-4dcc-a22a-b043401cb703","kind":"reference","title":"Flemish Environmental Permit Government Decree 2015, art. 97, § 1 (version from 23 October 2020) and annex 4 (form OV-04-191001, version from 24 September 2021): the operator to whom an environmental permit for the operation of a classified installation or activity is transferred notifies the transfer before it takes place, by secure delivery, to the authority competent for the project before the transfer, using the annex 4 form and the addenda it designates; the form covers the transfer of an environmental licence or of such a permit, states that a mere change of the operator's name is not a transfer and need not be notified, has signature parts for the previous and the new operator, and requires the structured fields the omgevingsloket offers to be filled in","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-permit-government-decree-2015","passageId":"p-e66cd6e0167741ef6015116b","versionId":"1433962","versionStart":"2021-09-24","quote":"Melding van de overdracht van een vergunning voor de exploitatie van een ingedeelde inrichting of activiteit"},{"id":"e2","sourceId":"flemish-permit-government-decree-2015","passageId":"p-e66cd6e0167741ef6015116b","versionId":"1433962","versionStart":"2021-09-24","quote":"U kunt met dit formulier een melding indienen van:\n- de overdracht van een milieuvergunning;\n- de overdracht van een omgevingsvergunning voor de exploitatie van een ingedeelde inrichting of activiteit.\nEen loutere naamsverandering van een exploitant is geen overdracht en moet dus niet gemeld worden."},{"id":"e3","sourceId":"flemish-permit-government-decree-2015","passageId":"p-e66cd6e0167741ef6015116b","versionId":"1433962","versionStart":"2021-09-24","quote":"Als het omgevingsloket bij specifieke vragen alleen de mogelijkheid biedt om gestructureerde velden in te vullen, bent u verplicht die velden in te vullen. U mag die informatie niet elders opladen."},{"id":"e4","sourceId":"flemish-permit-government-decree-2015","passageId":"p-5701eba84a2f7c2c8cbd1188","versionId":"1433962","versionStart":"2021-09-24","quote":"Als er een dossiertaks betaald moet worden, voegt u het betalingsbewijs als bijlage F2 bij dit formulier."},{"id":"e5","sourceId":"flemish-permit-government-decree-2015","passageId":"p-e66cd6e0167741ef6015116b","versionId":"1433962","versionStart":"2021-09-24","quote":"OV-04-191001"},{"id":"e6","sourceId":"flemish-permit-government-decree-2015","passageId":"p-c9e3c6766e6d8eddb339fbed","versionId":"1433962","versionStart":"2021-09-24","quote":"7. Ondertekening door de vorige exploitant"},{"id":"e7","sourceId":"flemish-permit-government-decree-2015","passageId":"p-aaaf6ce63de61d159d3d2665","versionId":"1433962","versionStart":"2021-09-24","quote":"8. Ondertekening door de nieuwe exploitant"},{"id":"e8","sourceId":"flemish-permit-government-decree-2015","passageId":"p-b3f44cc1262a6736cc25673b","versionId":"1406298","versionStart":"2020-10-23","quote":"§ 1. De overdracht van een omgevingsvergunning wat betreft de exploitatie van een ingedeelde inrichting of activiteit, vermeld in artikel 79 van het decreet van 25 april 2014, wordt door de exploitant aan wie de omgevingsvergunning wordt overgedragen, voorafgaand aan de overdracht met een beveiligde zending gemeld aan de overheid die bevoegd is voor het project vóór de overdracht conform artikel 15 van het decreet van 25 april 2014.\nDe exploitant gebruikt hiertoe :\n1° het formulier, opgenomen in bijlage 4, die bij dit besluit is gevoegd;\n2° de in het formulier aangewezen addenda uit de addenda-bibliotheek die is opgenomen in bijlage 2, die bij dit besluit is gevoegd.\nDe melding omvat de gegevens die als verplicht in te vullen of bij te voegen voorgeschreven zijn in het formulier en de desbetreffende addenda."}],"actor":{"text":"The operator to whom the permit is transferred notifies the transfer (art. 97, § 1); the form has signature parts for the previous and for the new operator.","evidenceIds":["e8","e6","e7"]},"action":{"text":"Notifies the transfer, before it takes place, to the authority competent for the project before the transfer, using form OV-04-191001 (annex 4) and the addenda the form designates, with the data the form marks as mandatory, and fills in the structured fields the omgevingsloket offers.","evidenceIds":["e8","e1","e5","e2","e3"]},"conditions":[{"text":"If a file fee (dossiertaks) is due, proof of payment is attached as annex F2.","evidenceIds":["e4"]}],"exceptions":[{"text":"The form's explanatory text states that a mere change of the operator's name is not a transfer and need not be notified.","evidenceIds":["e2"]}],"timing":[{"text":"Before the transfer (voorafgaand aan de overdracht).","evidenceIds":["e8"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Flemish Government decree of 27 November 2015 implementing the Environmental Permit Decree of 25 April 2014 (SHA-256 e59bf004…); annex 4 (form OV-04-191001) is shown in its version from 24 September 2021. Whether that text is still the version in force on 9 December 2026, and any later amendment, was not verified.","Art. 97, § 1 was read in its version from 23 October 2020; it implements art. 79 of the decree of 25 April 2014 (lk-16f9c461-c017-4f9c-95de-f48eee389a6e). Art. 97, § 1 says secure delivery, while art. 153/1 (version from 3 November 2020) requires notifications to be filed digitally and art. 147, 7°, names the notification procedure of arts. 97 and 98 among the procedures on the exchange platform; how these provisions combine for a transfer notification is not settled here. The effect of the notification and whether a dossier fee is due were not checked.","The statement about name changes and the structured-fields instruction are the form's explanatory text; how the name-change statement applies to a change of legal form, merger or sale of a business was not examined.","LR5 improvement 2026-12-23: the actor and timing now follow art. 97, § 1 (the transferee operator notifies before the transfer, to the authority competent before it) instead of being inferred from the form's two signature parts, after the INITIAL_REVIEW findings of claude-w25-rev-a, claude-w25-rev-b and chatgpt-20261220-1724-lr7c-f93b; the name-change statement and structured-fields instruction are labelled as form text.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"DEPENDS_ON","target":"lk-16f9c461-c017-4f9c-95de-f48eee389a6e","evidenceIds":["e8"],"note":"Art. 97, § 1 governs the notification of the transfer 'vermeld in artikel 79 van het decreet van 25 april 2014', recorded in the target."}]}
```

## lk-8a055ea1-2ee8-48ae-8c96-f060c69b3ba8

- inputSha256: `8734073521e3af2c4ba9b95f01eac4a7c15eea470277bbe770aae648136c0c8c`
- dependencyDigests: `{}`
- passages: flemish-permit-government-decree-2015/p-2049b53d8cd3f5477dfc1d31 (context), flemish-permit-government-decree-2015/p-05e9afb5583136f27dcc912b (cited), flemish-permit-government-decree-2015/p-550ecbbf195299025ac43477 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-8a055ea1-2ee8-48ae-8c96-f060c69b3ba8","kind":"obligation","title":"Omgevingsvergunningsbesluit addendum B25 (rainwater and surface water, version from 1 December 2025): an application or notification states whether the project lies in a flood-prone area and how that is taken into account, and whether it concerns works in a watercourse bed without authorisation or within the five-metre easement zone along an unnavigable watercourse; detailed plans are then added to obtain the watercourse manager's authorisation or advice, and under the notification procedure no authorisation can be obtained, so a separate request to the watercourse manager is needed","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-permit-government-decree-2015","passageId":"p-05e9afb5583136f27dcc912b","versionId":"1534814","versionStart":"2025-12-01","quote":"1 Ligt het project in een overstromingsgevoelig gebied?\nU kunt dit nagaan op www.waterinfo.be/informatieplicht.\nja. Motiveer op welke wijze daarmee rekening is gehouden.\nMogelijke maatregelen zijn overstromingsveilig bouwen en het gebruiken van aangepaste machines en opslaglocaties."},{"id":"e2","sourceId":"flemish-permit-government-decree-2015","passageId":"p-05e9afb5583136f27dcc912b","versionId":"1534814","versionStart":"2025-12-01","quote":"2 Heeft de aanvraag betrekking op werken aan de bedding van de waterloop waarvoor nog geen machtiging is verkregen of op werken binnen de vijf meter erfdienstbaarheidszone langs een onbevaarbare waterloop?"},{"id":"e3","sourceId":"flemish-permit-government-decree-2015","passageId":"p-05e9afb5583136f27dcc912b","versionId":"1534814","versionStart":"2025-12-01","quote":"ja. Voeg bij dit formulier detailplannen van de werken om de noodzakelijke machtiging of het advies van de waterloopbeheerder te verkrijgen. U kan geen machtiging verkrijgen als de meldingsprocedure wordt gevolgd. In dat geval dient u bijkomend een aparte vraag tot machtiging te stellen aan de waterloopbeheerder."}],"actor":{"text":"Applicant or notifier of urban-development works or a classified activity near a watercourse or in a flood-prone area.","evidenceIds":["e1","e2"]},"action":{"text":"States the flood-prone status with the measures taken, and for works in a watercourse bed or within 5 m of an unnavigable watercourse adds detailed plans for the watercourse manager's authorisation or advice.","evidenceIds":["e1","e3"]},"conditions":[{"text":"Works in the bed of a watercourse without authorisation yet, or within the 5 m easement zone along an unnavigable watercourse.","evidenceIds":["e2"]},{"text":"The form adds that no authorisation can be obtained when the notification procedure is followed; a separate request for authorisation must then be made to the watercourse manager.","evidenceIds":["e3"]}],"quantities":[{"text":"5 m easement zone along unnavigable watercourses.","evidenceIds":["e2"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Flemish Government decree of 27 November 2015 implementing the Environmental Permit Decree (Omgevingsvergunningsbesluit, SHA-256 e59bf004…); the quoted text is form text (application or notification form and addenda) included in that consolidation, mechanically labelled by the index, in the version dated from 1 December 2025. Whether that version is still in force on 9 December 2026, and any later amendment, was not verified.","The quoted text is part of an official form and its addenda; it states what an application or notification must contain and summarises other rules. The underlying obligations sit in the Environmental Permit Decree, VLAREM, the notification and exemption decrees and other instruments that were not checked here.","The Act of 28 December 1967 on unnavigable watercourses is archived (flemish-unnavigable-watercourses-act-1967-12-28) and was read in part, not quoted: art. 12, § 1 (version from 20 July 2024) requires persons other than the competent water manager to obtain the water manager's authorisation before carrying out works on, over or under the watercourse, and a favourable advice of the water manager on an application for an environmental permit for urban-planning works or parcelling counts as authorisation if its conditions are imposed in the permit; art. 17 (version from 29 June 2019) refers to a strip of five metres from the end of the bank zone within which no compensation is due for passage and for depositing cuttings and harmless dredgings. Whether the form's 'five-metre easement zone' rests on art. 17 or on other provisions (including the Water Code) was not established.","For Flie, a site flag 'works within 5 m of a watercourse' could remind the office to check that the client holds the authorisation; Flie must not treat that flag as proof that one exists.","LR5 improvement 2026-12-23: the notification-procedure statement moved from exceptions to conditions, as it adds a separate request rather than excepting the duty (finding of claude-w25-rev-a), and the limitation on the 1967 Act now says what its arts. 12 and 17 provide (finding of claude-w25-rev-b). The record still joins two form questions with different triggers (flood-prone area; watercourse works); the split proposed by claude-w25-rev-b was not made in this improvement.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-8dbbfd3e-71cb-4330-a390-60f34ddc052d

- inputSha256: `018abe480233539cbee6340ee27e88d06d381eb5012704fd80b2984b55c3d631`
- dependencyDigests: `{}`
- passages: flemish-permit-government-decree-2015/p-05ade4ed7b0d7b82fbaef4da (context), flemish-permit-government-decree-2015/p-e4438a8473343096bd3cbd7d (cited), flemish-permit-government-decree-2015/p-4a11852eb9cc7740cdedcb95 (cited), flemish-permit-government-decree-2015/p-d5895503adb930932c41a466 (cited), flemish-permit-government-decree-2015/p-d4ae9971ef48fb225f0c9888 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-8dbbfd3e-71cb-4330-a390-60f34ddc052d","kind":"reference","title":"Flemish Environmental Permit Government Decree 2015, art. 48, §§ 1-2 (version from 1 December 2025): a decision on a permit application contains at least the application date and, where applicable, the date the appeal was filed, the location, the applicant's or operator's name and address (with installation number and, where applicable, enterprise number), references to advice and objections, where an OVR was drawn up a reference to its approval and how it was dealt with, where a project-MER was drawn up the reasoned conclusion, the mitigation measures and, where applicable, monitoring procedures, the reasoning, where applicable the permit duration, a reference to the lapse periods of arts. 99, 101, 102 and 103 of the decree of 25 April 2014, the conditions and charges (a reference sufficing for general and sectoral environmental conditions and for an authorised derogation), project phases with reference moments, how to appeal, and for changes to classified installations an updated permit situation listing permitted rubrics, maximum capacity and the special environmental conditions that still have effect","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-permit-government-decree-2015","passageId":"p-e4438a8473343096bd3cbd7d","versionId":"1533856","versionStart":"2025-12-01","quote":"§ 1. De beslissing over de vergunningsaanvraag bevat ten minste de volgende gegevens :\n1° de datum van de vergunningsaanvraag en, in voorkomend geval, de datum van de indiening van het beroep;\n2° de ligging van het voorwerp van de vergunningsaanvraag;\n3° de naam en het adres van de aanvrager of exploitant;\n3° /1 met betrekking tot de ingedeelde inrichting of activiteit, het inrichtingsnummer en in voorkomend geval het ondernemingsnummer van de exploitant;"},{"id":"e2","sourceId":"flemish-permit-government-decree-2015","passageId":"p-e4438a8473343096bd3cbd7d","versionId":"1533856","versionStart":"2025-12-01","quote":"8° in voorkomend geval, de duur van de vergunning en de reden daarvoor;\n9° in geval van vergunning, een verwijzing naar de termijnen, vermeld in artikel 99 en 101, respectievelijk 102 en 103 van het decreet van 25 april 2014;"},{"id":"e3","sourceId":"flemish-permit-government-decree-2015","passageId":"p-e4438a8473343096bd3cbd7d","versionId":"1533856","versionStart":"2025-12-01","quote":"10° in voorkomend geval, de voorwaarden en lasten die verbonden worden aan de omgevingsvergunning."},{"id":"e4","sourceId":"flemish-permit-government-decree-2015","passageId":"p-e4438a8473343096bd3cbd7d","versionId":"1533856","versionStart":"2025-12-01","quote":"11° in voorkomend geval, de verschillende fasen of onderdelen van een project met eventueel daarbij behorende referentiemomenten;\n12° de geactualiseerde vergunningssituatie op het vlak van de exploitatie van de ingedeelde inrichtingen of activiteiten als de omgevingsvergunning betrekking heeft op de verandering van de exploitatie van een ingedeelde inrichting of activiteit;"},{"id":"e5","sourceId":"flemish-permit-government-decree-2015","passageId":"p-d5895503adb930932c41a466","versionId":"1533856","versionStart":"2025-12-01","quote":"§ 2. De geactualiseerde vergunningssituatie van het project, vermeld in paragraaf 1, 12°, omvat de volgende onderdelen :\n1° alle vergunde of gemelde indelingsrubrieken van ingedeelde inrichtingen of activiteiten die deel uitmaken van het project;\n2° in voorkomend geval, de capaciteit die of het vermogen dat maximaal toegestaan is voor de indelingsrubriek waaronder de ingedeelde inrichting of activiteit valt;\n3° een opsomming van de bijzondere milieuvoorwaarden die al van toepassing zijn of dan worden opgelegd, met uitzondering van de bijzondere milieuvoorwaarden die als gevolg van hun tijdelijke karakter, van een veranderde exploitatie of van een wettelijke of reglementaire bepaling geen uitwerking meer hebben."},{"id":"e6","sourceId":"flemish-permit-government-decree-2015","passageId":"p-e4438a8473343096bd3cbd7d","versionId":"1533856","versionStart":"2025-12-01","quote":"7° een motivering van de beslissing, onder meer rekening houdend met :\na) in voorkomend geval, de beoordelingsgronden, vastgesteld bij of krachtens de decreten, vermeld in artikel 3, tweede lid, van het decreet van 25 april 2014;\nb) in voorkomend geval, het ondeelbare karakter van de beslissing omdat meerdere vergunningsplichtige aspecten onlosmakelijk met elkaar verbonden zijn;"},{"id":"e7","sourceId":"flemish-permit-government-decree-2015","passageId":"p-4a11852eb9cc7740cdedcb95","versionId":"1533856","versionStart":"2025-12-01","quote":"13° de mogelijkheid en de modaliteiten van beroep tegen de genomen beslissing."},{"id":"e8","sourceId":"flemish-permit-government-decree-2015","passageId":"p-e4438a8473343096bd3cbd7d","versionId":"1533856","versionStart":"2025-12-01","quote":"4° in voorkomend geval, een verwijzing naar de adviezen die de adviesinstanties, vermeld in artikel 35, 37, 38/1 of 38/3, het adviserend schepencollege en, in voorkomend geval, de POVC of de GOVC hebben uitgebracht in de aanleg in kwestie, en de wijze waarop daarmee is omgegaan;"},{"id":"e9","sourceId":"flemish-permit-government-decree-2015","passageId":"p-e4438a8473343096bd3cbd7d","versionId":"1533856","versionStart":"2025-12-01","quote":"6° in voorkomend geval, een verwijzing naar de aard van de standpunten, opmerkingen en bezwaren die zijn ingediend tijdens het openbaar onderzoek in de aanleg in kwestie, en de wijze waarop daarmee werd omgegaan;"},{"id":"e10","sourceId":"flemish-permit-government-decree-2015","passageId":"p-e4438a8473343096bd3cbd7d","versionId":"1533856","versionStart":"2025-12-01","quote":"5° als een OVR is opgemaakt: een verwijzing naar de beslissing over de goedkeuring van het OVR en de wijze waarop met het OVR is omgegaan;"},{"id":"e11","sourceId":"flemish-permit-government-decree-2015","passageId":"p-e4438a8473343096bd3cbd7d","versionId":"1533856","versionStart":"2025-12-01","quote":"5° /1 als een project-MER is opgemaakt:\na) de gemotiveerde conclusie van de bevoegde overheid, vermeld in artikel 15 van het decreet van 25 april 2014, over de aanzienlijke effecten van het project op het milieu. Bij het nemen van de gemotiveerde conclusie wordt rekening gehouden met de resultaten van het onderzoek van het VECM, vermeld in artikel 4.4.7, §3, van het DABM en met de adviezen, standpunten, opmerkingen en bezwaren die zijn uitgebracht in het kader van de gevolgde vergunningsprocedure;\nb) een beschrijving van alle kenmerken van het project of de geplande maatregelen om aanzienlijke nadelige effecten op het milieu te vermijden, te voorkomen of te beperken en, indien mogelijk, te compenseren en, in voorkomend geval, monitoringsmaatregelen;\nc) in voorkomend geval de vaststelling van de procedures voor de monitoring van de aanzienlijke nadelige milieueffecten die door de aanvrager uitgevoerd moeten worden, als er op basis van andere wetgeving geen andere monitoringsregeling is vastgesteld."},{"id":"e12","sourceId":"flemish-permit-government-decree-2015","passageId":"p-e4438a8473343096bd3cbd7d","versionId":"1533856","versionStart":"2025-12-01","quote":"In geval van algemene en sectorale milieuvoorwaarden kan conform artikel 33, 47 of 66, § 4, van het decreet van 25 april 2014 volstaan worden met een verwijzing daarnaar. Als een afwijking van de algemene en sectorale milieuvoorwaarden is toegestaan met toepassing van artikel 5.4.8 van het DABM, kan volstaan worden met een verwijzing naar die afwijking en de voorwaarden waaronder ze is verleend;"}],"actor":{"text":"The competent authority deciding on an environmental permit application.","evidenceIds":["e1"]},"action":{"text":"Includes at least the listed data in the decision, including references to the permit's lapse periods, the conditions and charges, how to appeal and, where applicable, phases and the updated permit situation.","evidenceIds":["e1","e2","e3","e4","e7"]},"conditions":[{"text":"The reference to the lapse periods (arts. 99 and 101, respectively 102 and 103, of the decree of 25 April 2014) is required when a permit is granted.","evidenceIds":["e2"]},{"text":"The decision is reasoned (7°), taking into account, among other things, the assessment grounds and, where applicable, the indivisible character of the decision.","evidenceIds":["e6"]},{"text":"The updated permit situation is required when the permit concerns a change of the operation of a classified installation or activity; it lists all permitted or notified rubrics, where applicable the maximum permitted capacity or power, and the special environmental conditions that apply or are imposed.","evidenceIds":["e4","e5"]},{"text":"Where applicable the decision refers to the advice given and to the nature of the views, remarks and objections from the public inquiry, and says how they were dealt with (4° and 6°).","evidenceIds":["e8","e9"]},{"text":"Where an OVR (omgevingsveiligheidsrapport) was drawn up: a reference to the decision approving it and how it was dealt with (5°). Where a project-MER was drawn up: the competent authority's reasoned conclusion on the project's significant effects on the environment, a description of the features or measures to avoid, prevent, limit and if possible offset significant adverse effects and, where applicable, monitoring measures, and where applicable the procedures for monitoring to be carried out by the applicant (5°/1).","evidenceIds":["e10","e11"]},{"text":"For general and sectoral environmental conditions a reference to them suffices, and for a derogation authorised under art. 5.4.8 DABM a reference to the derogation and its conditions suffices (10°).","evidenceIds":["e3","e12"]},{"text":"The decision states the possibility of appeal against it and how to appeal (13°).","evidenceIds":["e7"]}],"timing":[{"text":"Where applicable the decision states the permit duration and the reason, and the phases or parts of a project with their reference moments.","evidenceIds":["e2","e4"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Flemish Government decree of 27 November 2015 implementing the Environmental Permit Decree of 25 April 2014 (SHA-256 e59bf004…); art. 48 is shown in its version from 1 December 2025. Whether that text is still the version in force on 9 December 2026, and any later amendment, was not verified.","Arts. 99 to 103 of the decree of 25 April 2014 (lapse of the permit when works are not started or are interrupted) were not read; the decision refers to those periods, and no lapse period is stated here.","LR5 improvement 2026-12-23: added points 5° (OVR) and 5°/1 (project-MER), the reference rule of 10° and, in the title, the appeal filing date, the name and address and the exclusion in § 2, 3°, of special conditions that no longer have effect, after the INITIAL_REVIEW findings of chatgpt-20261220-1724-lr7c-f93b and claude-w25-rev-a.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-9a75d1f6-4fa2-49d1-b5ff-1a7ad16ab321

- inputSha256: `3d71f030d9a0323881bcc4191e5f257ae6a33713d77525cd0043953c9fcc325e`
- dependencyDigests: `{}`
- passages: flemish-permit-government-decree-2015/p-c6f958634064c866f7ee5033 (cited), flemish-permit-government-decree-2015/p-18764b6c74793145d89df5de (cited), flemish-permit-government-decree-2015/p-0c67ca6956ccf0d47ef6f4fd (context), flemish-permit-government-decree-2015/p-9866069a63e559d5b7a456a5 (context), flemish-permit-government-decree-2015/p-ad48a4af4c997e9ac0b3dca8 (cited), flemish-permit-government-decree-2015/p-f502453b0b7e5f00cb55615d (context), flemish-permit-government-decree-2015/p-56635c8b4898ed410d004b82 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-9a75d1f6-4fa2-49d1-b5ff-1a7ad16ab321","kind":"reference","title":"Omgevingsvergunningsbesluit notification form OV-07 (version from 1 December 2025) and addendum R53B (version from 3 November 2026): in a notification, dewatering of rubrics 53.1.1° (test dewatering), 53.2 (temporary dewatering) and 53.5 (permanent dewatering) and discharge of dewatering water of rubric 3.8 are described in addendum R53B and boreholes of rubric 55 in addendum R55, and only the addendum questions marked with a 3 must be answered; R53B lists which questions apply to each rubric","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-permit-government-decree-2015","passageId":"p-18764b6c74793145d89df5de","versionId":"1534556","versionStart":"2025-12-01","quote":"3.8 lozen van bemalingswater R53B"},{"id":"e2","sourceId":"flemish-permit-government-decree-2015","passageId":"p-18764b6c74793145d89df5de","versionId":"1534556","versionStart":"2025-12-01","quote":"53.1.1°, 53.2, 53.5 bemalingen R53B"},{"id":"e3","sourceId":"flemish-permit-government-decree-2015","passageId":"p-18764b6c74793145d89df5de","versionId":"1534556","versionStart":"2025-12-01","quote":"55 boringen R55"},{"id":"e4","sourceId":"flemish-permit-government-decree-2015","passageId":"p-ad48a4af4c997e9ac0b3dca8","versionId":"1552759","versionStart":"2026-11-03","quote":"bij een proefbemaling (indelingsrubriek 53.1.1°): vraag 1, 2, 4, 5, 11, 12 en 13;\nbij een tijdelijke bemaling (indelingsrubriek 53.2): vraag 1, en 4 tot en met 13;\nbij een permanente bemaling (indelingsrubriek 53.5): vraag 3 tot en met 13, en 16 tot en met 18;\nbij een lozing van bemalingswater (indelingsrubriek 3.8): vraag 14 tot en met 15."},{"id":"e5","sourceId":"flemish-permit-government-decree-2015","passageId":"p-c6f958634064c866f7ee5033","versionId":"1534556","versionStart":"2025-12-01","quote":"3.5 Als de melding betrekking heeft op een of meer van de indelingsrubrieken en omschrijvingen uit de onderstaande tabel, voegt u de gegevens die gevraagd worden in het bijbehorende addendum, als bijlage bij dit formulier. U hoeft alleen de vragen te beantwoorden die gekenmerkt zijn met een 3."},{"id":"e6","sourceId":"flemish-permit-government-decree-2015","passageId":"p-ad48a4af4c997e9ac0b3dca8","versionId":"1552759","versionStart":"2026-11-03","quote":"Voor de indelingsrubrieken 53.1.1°, 53.2 en 53.11.1° vult u een nettodebiet in, voor de indelingsrubriek 53.11.2° vult u bijkomend een brutodebiet in."}],"actor":{"text":"A person filing a notification with form OV-07 that concerns a dewatering, a discharge of dewatering water or a borehole. The rubric-to-addendum table quoted is that of the notification form; the permit-application form was not read.","evidenceIds":["e1","e2","e3","e5"]},"action":{"text":"Attaches addendum R53B (dewatering and dewatering-water discharge) or R55 (boreholes) and answers, of the questions R53B lists for the rubric concerned, those marked with a 3.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"Addendum R53B asks for a net flow for rubrics 53.1.1°, 53.2 and 53.11.1° and additionally for a gross flow for rubric 53.11.2°.","evidenceIds":["e6"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Flemish Government decree of 27 November 2015 implementing the Environmental Permit Decree (Omgevingsvergunningsbesluit, SHA-256 e59bf004…); the quoted text is form text (application or notification form and addenda) included in that consolidation, mechanically labelled by the index, in the version dated from 1 December 2025 (OV-07 table) and 3 November 2026 (addendum R53B). Whether that version is still in force on 9 December 2026, and any later amendment, was not verified.","The quoted text is part of an official form and its addenda; it states what an application or notification must contain and summarises other rules. The underlying obligations sit in the Environmental Permit Decree, VLAREM, the notification and exemption decrees and other instruments that were not checked here.","The classification list (VLAREM I annex 1, rubrics 3.8, 53 and 55) and its class thresholds were not read here; whether a given site dewatering is classified, and in which class, was not verified.","This is a form-routing rule: it does not establish whether an activity is classified, in which class, or whether a permit or a notification is required. R53B also refers to rubrics 53.11.1° and 53.11.2° for net and gross flows (e6), which the OV-07 table does not list; how those rubrics are routed was not verified.","LR5 improvement 2026-12-23: added the OV-07 point 3.5 limit (only questions marked with a 3 are answered in a notification), restricted the actor to the notifier because the quoted table is that of the notification form, and added the form-routing limitation and the 53.11 reference, after the INITIAL_REVIEW findings of claude-w25-rev-a, claude-w25-rev-b and the chatgpt-lr7c-20261220-1725-e7b3 review.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-e489ebb4-2828-40d3-a12a-55dbeb88015f

- inputSha256: `75b7d71962aaf5cc04c3b6d1b005d68ec8be1732555a5bacdfb25f27feed9043`
- dependencyDigests: `{}`
- passages: flemish-permit-free-acts-decree-2010-07-16/p-413f6dff82de3eb96e2d2524 (context), flemish-permit-free-acts-decree-2010-07-16/p-db62df27f549c3d1595f9a97 (cited), flemish-permit-free-acts-decree-2010-07-16/p-198352833445d4dccfdc8429 (cited), flemish-permit-free-acts-decree-2010-07-16/p-2c42d51a7592efffe0efb834 (cited), flemish-permit-free-acts-decree-2010-07-16/p-38265b790236627d547b1344 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e489ebb4-2828-40d3-a12a-55dbeb88015f","kind":"exception","title":"Permit-free acts decree art. 2.1, 8°/1, with art. 2.2 (Justel text updated to 26 November 2026): at mainly permitted or deemed-permitted dwellings no environmental permit for urban-development acts is needed to place above-ground parts of heat pumps and air conditioners in the garden, on a façade or on a flat roof, placed at least two metres from the plot boundary or against an existing party wall, provided no permit-bound change of function is made and the number of dwelling units stays unchanged; whether the 30 m radius of art. 2.2, 1°, and the bar in spatially vulnerable areas of art. 2.2, 5°, reach item 8°/1 is not settled by the text","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-db62df27f549c3d1595f9a97","quote":"[6 8° /1 de plaatsing van bovengrondse onderdelen van warmtepompen en airco's [7 in de tuin, op een gevel of op een plat dak]7, ingeplant tot op twee meter van de perceelsgrens of tot tegen een bestaande scheidingsmuur;]6"},{"id":"e2","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-db62df27f549c3d1595f9a97","quote":"is niet nodig voor de volgende handelingen [6 in, aan en bij hoofdzakelijk vergunde of vergund geachte woningen]6 :"},{"id":"e3","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-db62df27f549c3d1595f9a97","quote":"[7 Deze vrijstelling geldt niet voor de plaatsing van bovengrondse onderdelen van warmtepompen en airco's]7;"},{"id":"e4","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-2c42d51a7592efffe0efb834","quote":"[4 8° tot en met 9°]4, [5 11° tot en met 14°]5 en 16°, worden volledig uitgevoerd binnen een straal van 30 meter van [4 de betrokken hoofdzakelijk]4 vergunde of vergund geachte residentiële woning of bedrijfswoning;]3"},{"id":"e5","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-2c42d51a7592efffe0efb834","quote":"2° er wordt geen vergunningsplichtige functiewijziging doorgevoerd;\n3° het aantal woongelegenheden blijft ongewijzigd;"},{"id":"e6","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-2c42d51a7592efffe0efb834","quote":"5° de handelingen, vermeld in art. 2.1, 8°, 11°, 12° en 13° zijn niet gesitueerd in ruimtelijk kwetsbaar gebied [1 , met uitzondering van parkgebied]1;"},{"id":"e7","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-198352833445d4dccfdc8429","quote":"(6)<BVR 2024-06-07/26, art. 3, 021; Inwerkingtreding : 24-08-2024>\n(7)<BVR 2026-02-06/03, art. 2, 023; Inwerkingtreding : 01-03-2026>"}],"actor":{"text":"Owner of a mainly permitted or deemed-permitted dwelling and the installer placing the heat-pump or air-conditioning unit there.","evidenceIds":["e2"]},"action":{"text":"May place above-ground parts of heat pumps and air conditioners without an environmental permit for urban-development acts, within the conditions.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The parts are placed in the garden, on a façade or on a flat roof, at least two metres from the plot boundary or against an existing party wall.","evidenceIds":["e1"]},{"text":"No permit-bound change of function is made and the number of dwelling units stays unchanged (art. 2.2, 2° and 3°).","evidenceIds":["e5"]},{"text":"Art. 2.2, 1°, requires the acts of items '8° tot en met 9°' to be carried out wholly within 30 m of the mainly permitted or deemed-permitted residential dwelling or company dwelling; whether that range includes the inserted item 8°/1 is a reading of the numbering, not settled by the text.","evidenceIds":["e4"]}],"exceptions":[{"text":"Art. 2.2, 5°, bars items 8°, 11°, 12° and 13° in spatially vulnerable areas other than park areas; it names 8° but not 8°/1, so whether that bar reaches heat-pump and air-conditioning parts is not settled by the text.","evidenceIds":["e6"]},{"text":"Item 8° (non-covered constructions in side and rear garden, up to 80 m²) states that its exemption does not apply to placing above-ground parts of heat pumps and air conditioners; such parts are exempt only under item 8°/1.","evidenceIds":["e3"]}],"timing":[{"text":"Item 8°/1 was inserted with effect from 24 August 2024 and the words 'in de tuin, op een gevel of op een plat dak' were added with effect from 1 March 2026, according to the Justel amendment notes.","evidenceIds":["e1","e7"]}],"quantities":[{"text":"At least two metres from the plot boundary (unless against an existing party wall).","evidenceIds":["e1"]}],"limitations":["Archived Justel consolidation of the Flemish Government decree of 16 July 2010 on urban-development acts for which no environmental permit is needed (vrijstellingsbesluit, SHA-256 6a35a78a…); its header states text updates up to 26 November 2026. The passages carry no version dates. Whether the quoted text is the one in force on 23 December 2026 was not verified.","Noise rules for heat pumps (VLAREM, municipal rules) and refrigerant rules (F-gases) were not researched.","The general limits of arts. 1.2 to 1.6 apply to every exemption in this decree (other legislation such as heritage and archaeology, conflicting permit conditions, plans and recent subdivision permits, acts needing an EIA, appropriate assessment or mobility study, watercourse strips); see the companion proposition on those articles.","For Flie: whether a job is permit-free depends on facts Flie cannot verify (zoning, whether the building is mainly permitted or deemed permitted, heritage status, distances, plans). Flie may at most record the company's own assessment for a site as unvalidated office data; it must not decide that no permit is needed.","LR5 improvement 2026-12-23: split from the compound record lk-35b1e930-5f1d-48d5-9bd7-472391689055, which a GPT-6.2 initial review (gpt62-lr7c-20261220-1724-6f9c) and a blind Opus initial review (claude-w25-rev-b) found joined three independently amendable exemptions of art. 2.1 with different conditions; this record states item 8°/1 (above-ground parts of heat pumps and air conditioners). Quotations re-checked against the archived Justel text. The original keeps its text and history.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-35b1e930-5f1d-48d5-9bd7-472391689055","evidenceIds":["e1"],"note":"Atomic successor: art. 2.1, 8°/1 (above-ground parts of heat pumps and air conditioners)."}]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-permit-government-decree-2015 p-a06df09c68ae91f97841662a (context by lk-35c4413d-847c-464d-8778-ab117cc303c7)

```text
De Vlaamse minister, bevoegd voor de ruimtelijke ordening, en de Vlaamse minister, bevoegd voor het leefmilieu, bepalen samen :
1° de stukken en gegevens die het uitwisselingsplatform minstens bevat;
2° de personen en instanties die toegang hebben tot de stukken en de gegevens, vermeld in punt 1° ;
3° de voorwaarden van toegang tot de stukken en de gegevens, vermeld in punt 1°. Ze kunnen daarbij in differentiatie voorzien voor de stukken, vermeld in punt 1°, waartoe de personen en instanties, vermeld in punt 2°, toegang hebben, het tijdstip waarop en de duur waarbinnen ze toegang hebben.
```

### flemish-permit-government-decree-2015 p-6c1210063c930ca66967d19e (cited by lk-35c4413d-847c-464d-8778-ab117cc303c7)

```text
Als de vergunningsaanvraag of de melding digitaal wordt ingediend en de medewerking van een architect verplicht is, meldt de architect die verantwoordelijk is voor de plannen bij de aanvraag of melding, zich aan in het omgevingsloket in de hoedanigheid van architect en ondertekent hij mee de aanvraag of melding in het omgevingsloket. De architect in kwestie is ingeschreven bij de Orde van Architecten en is als zodanig opgenomen in hun databank van ingeschreven architecten.
De aanvragen of meldingen die conform het eerste lid digitaal worden medeondertekend, zijn vrijgesteld van het visum van de Orde van Architecten.
Als de architect de aanvraag digitaal ondertekent, is de medeondertekening door de aanvrager niet vereist.
```

### flemish-permit-government-decree-2015 p-d0f7bcd28a9e9c7482b62694 (context by lk-35c4413d-847c-464d-8778-ab117cc303c7)

```text
De adviezen, vermeld in dit besluit, worden via het uitwisselingsplatform aangevraagd en uitgebracht.
```

### flemish-permit-government-decree-2015 p-49140de76a0eb576114d7cfe (context by lk-38c37932-d611-4c88-b6bf-24869964fa10)

```text
De vergunningsduur neemt een aanvang op de dag dat conform artikel 35 en 49 van het decreet van 25 april 2014 mag worden gebruikgemaakt van de omgevingsvergunning. Als een schorsend administratief beroep wordt ingesteld tegen de beslissing of een onderdeel daarvan, neemt de vergunningsduur een aanvang op de dag na :
1° de dag van betekening van de definitieve beslissing;
2° het verstrijken van de termijn als er geen beslissing is genomen binnen de vastgestelde of in voorkomend geval verlengde termijn, conform artikel 66 van het decreet;
3° de dag van betekening van de onontvankelijk- of onvolledigverklaring, vermeld in artikel 58, tweede lid, van het decreet van 25 april 2014.
In het geval meerdere schorsende administratieve beroepen zijn ingesteld tegen eenzelfde beslissing in eerste administratieve aanleg, neemt de vergunningsduur een aanvang op de laatste dag waarop uitspraak gedaan wordt over de ingestelde beroepen.
```

### flemish-permit-government-decree-2015 p-ab1456ab2f9d0acc6f1f116d (cited by lk-38c37932-d611-4c88-b6bf-24869964fa10)

```text
Tenzij het uitdrukkelijk anders is bepaald, wordt in deze afdeling verstaan onder beslissing : een uitdrukkelijke of stilzwijgende beslissing over een vergunningsaanvraag.
```

### flemish-permit-government-decree-2015 p-34daacbefac5f66ac4e0bfd0 (cited by lk-38c37932-d611-4c88-b6bf-24869964fa10)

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

### flemish-permit-government-decree-2015 p-695c7afd66b9b0dd91580af5 (context by lk-38c37932-d611-4c88-b6bf-24869964fa10)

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

### flemish-permit-government-decree-2015 p-48584a7e0ef0212b76b23898 (context by lk-38c37932-d611-4c88-b6bf-24869964fa10)

```text
Als een beslissing van de gemeenteraad vereist is over de aanleg, wijziging, verplaatsing of opheffing van een gemeenteweg, neemt de gemeenteraad daarover een besluit. De gemeenteraad neemt daarbij kennis van de standpunten, opmerkingen en bezwaren die zijn ingediend tijdens het openbaar onderzoek.
Uiterlijk tien dagen na de gemeenteraadszitting stelt de gemeente de gemeenteraadsbeslissing ter beschikking hetzij van de bevoegde omgevingsvergunningscommissie als die advies moet verlenen, hetzij van het bevoegde bestuur als geen advies van een omgevingsvergunningscommissie vereist is.
```

### flemish-permit-government-decree-2015 p-146cd93670e5c1a5c4daf5fa (cited by lk-38c37932-d611-4c88-b6bf-24869964fa10)

```text
§ 1. In de volgende gevallen wordt een affiche aangeplakt :
1° als een omgevingsvergunning wordt verleend;
2° als een omgevingsvergunning wordt geweigerd nadat de gewone vergunningsprocedure doorlopen is.
De tekst van de aanplakking, vermeld in artikel 57 van dit besluit, wordt met zwarte letters op een gele affiche van minimaal A2-formaat afgedrukt en wordt voorafgegaan door het opschrift "BEKENDMAKING BESLISSING OMGEVINGSVERGUNNING".
```

### flemish-permit-government-decree-2015 p-3b64babaffd37c626a46f80d (cited by lk-38c37932-d611-4c88-b6bf-24869964fa10)

```text
§ 2. De affiche wordt aangeplakt uiterlijk tien dagen na de ontvangst van de beslissing en blijft hangen gedurende de periode van dertig dagen, die ingaat op de dag na de eerste dag van de aanplakking. De vergunningsaanvrager brengt de gemeente op de startdatum van de aanplakking op de hoogte van die datum en verklaart hierbij dat de affiche conform artikel 20 van het Omgevingsvergunningenbesluit werd aangeplakt en aangeplakt zal blijven tot de laatste dag van de periode van dertig dagen. Die datum wordt in het omgevingsloket ingevoerd.
De affiche wordt aangeplakt op een plaats waar het voorwerp van de beslissing paalt aan een openbare weg, of als het aan verschillende openbare wegen paalt, aan elk van die openbare wegen. Als het voorwerp van de beslissing niet paalt aan een openbare weg, wordt de affiche aangeplakt op een plaats aan de dichtstbijzijnde openbare weg.
Als de beslissing betrekking heeft op het openbaar domein, wordt de affiche aangeplakt aan elke zijde waar men van op de openbare weg de grens van het voorwerp van de beslissing bereikt.
De vergunningsaanvrager plakt de affiche aan op een schutting, op een muur of op een bord dat aan een paal bevestigd is, op de grens tussen het terrein of de toegang tot het terrein en de openbare weg en evenwijdig met de openbare weg, met de tekst gericht naar de openbare weg en op een maximumhoogte van twee meter.
De affiche is altijd goed leesbaar vanaf de openbare weg.
```

### flemish-permit-government-decree-2015 p-d9425d1098d7867277dd750f (cited by lk-38c37932-d611-4c88-b6bf-24869964fa10)

```text
§ 3. In afwijking van paragraaf 2 plakt het gemeentebestuur, respectievelijk het provinciebestuur de tekst, vermeld in artikel 57, aan het gemeentehuis of provinciehuis aan in geval van beslissingen over vergunningsaanvragen voor bovengemeentelijke mobiele of verplaatsbare projecten, met toepassing van de voorwaarden, vermeld in dit artikel.
```

### flemish-permit-government-decree-2015 p-54739770439e37284b25866f (context by lk-38c37932-d611-4c88-b6bf-24869964fa10)

```text
§ 1. De beslissing wordt gedurende dertig dagen analoog of digitaal ter inzage gelegd in het gemeentehuis van de gemeente waar het voorwerp van de vergunningsaanvraag uitgevoerd zal worden.
Gedurende de termijn, vermeld in het eerste lid, worden eveneens de volgende documenten ter inzage gelegd, voor zover de overheid waarbij het dossier ter inzage ligt, over deze documenten beschikt :
1° de ingediende en eventueel gewijzigde vergunningsaanvraag;
2° de adviezen die de adviesinstanties, vermeld in artikel 35, 37, 38/1 of 38/3, het adviserend schepencollege en, in voorkomend geval, de POVC of de GOVC hebben uitgebracht in de aanleg in kwestie;
3° de beslissing over de goedkeuring van het project-MER respectievelijk het OVR;
4° de gemeenteraadsbeslissing over de aanleg, wijziging, verplaatsing of opheffing van een gemeenteweg, vermeld in artikel 31 van het decreet van 25 april 2014.
De terinzagelegging, vermeld in het eerste en tweede lid, gebeurt uiterlijk tien dagen na de datum waarop het college van burgemeester en schepenen de beslissing heeft genomen, of na de datum waarop de beslissing ter beschikking van de gemeente is gesteld.
```

### flemish-permit-government-decree-2015 p-2e252d849a63cdda8b62a281 (cited by lk-38c37932-d611-4c88-b6bf-24869964fa10)

```text
In geval van betwistingen over de bekendmaking stelt de gemeente of de vergunningsaanvrager de nodige verklaringen of bewijsstukken ter beschikking van het bevoegde bestuur, nadat daarom verzocht is.
```

### flemish-permit-government-decree-2015 p-5ee4640136bf77d0fc0b5724 (context by lk-38c37932-d611-4c88-b6bf-24869964fa10)

```text
§ 1. De gemeente publiceert de tekst, vermeld in artikel 57, op haar website op een voor bekendmakingen geëigende en opvallende plaats. De gemeente kan meer gegevens op de website publiceren.
De tekst wordt gepubliceerd uiterlijk tien dagen na de datum waarop de gemeente de beslissing heeft genomen, of na de datum waarop de beslissing ter beschikking is gesteld van de gemeente. De tekst blijft minstens gedurende een periode van dertig dagen, die ingaat op de dag na de eerste dag van de publicatie, op de website staan.
```

### flemish-permit-government-decree-2015 p-69895b3f44ba44374f4103b1 (cited by lk-409a84c2-8771-48a0-abe4-1012f1839c5d)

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

### flemish-permit-government-decree-2015 p-f3c4c9293170448c0da47777 (cited by lk-409a84c2-8771-48a0-abe4-1012f1839c5d)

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

### flemish-permit-government-decree-2015 p-64ee1fc6d2c7fc15b63a0f65 (cited by lk-409a84c2-8771-48a0-abe4-1012f1839c5d, lk-633ae558-f6a1-421a-8aae-fd88e967efba)

```text
iv) het aanleggen of wijzigen van recreatieve terreinen;
6) het geheel of gedeeltelijk wijzigen van de hoofdfunctie van een bebouwd onroerend goed met het oog op een nieuwe functie, met een bruto grondoppervlakte van meer dan 500 vierkante meter;
7) aanvragen die afwijken van verkavelingsvoorschriften;
8) ...;
9) aanvragen waarvoor de toepassing is vereist van artikel 4.4.1, 4.4.3, 4.4.6, 4.4.7, 4.4.9/1, 4.4.16 tot en met 4.4.23 en 4.4.26, § 2, van de VCRO;
2° aanvragen voor een omgevingsvergunning voor het verkavelen van gronden of voor de bijstelling van een dergelijke omgevingsvergunning als aan al de volgende voorwaarden is voldaan :
a) de kavels waarop de aanvraag betrekking heeft, liggen in een gebied waarvoor een goedgekeurd provinciaal of gemeentelijk ruimtelijk uitvoeringsplan of een goedgekeurd bijzonder plan van aanleg geldt;
b) de aanvraag is in overeenstemming met het voor de kavels geldende plan, vermeld in punt a);
c) het voor de kavels geldende plan, vermeld in punt a), bevat zowel bestemmingsvoorschriften als voorschriften voor de inplanting, de grootte en het uiterlijk van de constructies;
3° aanvragen van de militaire overheid tot oprichting van militaire installaties en gebouwen in gebieden die op de plannen van aanleg of op de ruimtelijke uitvoeringsplannen aangegeven zijn als militair domein als ze voorkomen op een lijst die gevoegd is bij een protocol, gesloten tussen de minister van Landsverdediging en de Vlaamse minister, bevoegd voor de ruimtelijke ordening, dat in het Belgisch Staatsblad is bekendgemaakt.
In het eerste lid wordt verstaan onder industriegebied in de ruime zin : elk gebied dat hoofdzakelijk bestemd is voor industrie en bedrijvigheid, zoals gebied voor vervuilende industrie, gebied voor milieubelastende industrie, gebied voor ambachtelijke bedrijven en kleine en middelgrote ondernemingen, regionaal bedrijventerrein of lokaal bedrijventerrein.
```

### flemish-permit-government-decree-2015 p-b447d78815d982366734fd74 (cited by lk-409a84c2-8771-48a0-abe4-1012f1839c5d, lk-633ae558-f6a1-421a-8aae-fd88e967efba)

```text
§ 1. Als de vergunningsaanvraag betrekking heeft op de exploitatie van een ingedeelde inrichting of activiteit van de eerste klasse, brengt de gemeente de eigenaars van de percelen op de hoogte als hun gebouwen of percelen in een straal van 100 meter liggen rond :
1° de perceelsgrenzen van de ingedeelde inrichting of activiteit, als de vergunningsaanvraag betrekking heeft op een perceel met een kadastraal nummer;
2° de uiterste grenzen van de ingedeelde inrichting of activiteit, als de vergunningsaanvraag betrekking heeft op een perceel zonder kadastraal nummer.
Als de vergunningsaanvraag betrekking heeft op de exploitatie van een ingedeelde inrichting of activiteit van de tweede klasse, stelt de gemeente de eigenaars van de aanpalende percelen in kennis van het openbaar onderzoek.
Als de vergunningsaanvraag betrekking heeft op stedenbouwkundige handelingen op een perceel met een kadastraal nummer of het verkavelen van gronden met een kadastraal nummer of kleinhandelsactiviteiten, stelt de gemeente de eigenaars van de aanpalende percelen in kennis tenzij de vergunningsaanvraag betrekking heeft op :
1° lijninfrastructuren en aanhorigheden;
2° de bijstelling van de omgevingsvergunning voor het verkavelen van gronden. In dat geval gebeurt de individuele kennisgeving overeenkomstig artikel 85 of artikel 86 van het decreet van 25 april 2014.
De inkennisstelling, vermeld in het eerste, tweede en derde lid, gebeurt door de tekst, vermeld in artikel 18, voor de aanvang van het openbaar onderzoek te bezorgen op volgende wijze :
1° bij beveiligde zending voor wat betreft de eigenaars van aanpalende percelen;
2° bij gewone of beveiligde zending in de andere gevallen.
In het tweede, derde en vierde lid wordt verstaan onder aanpalend perceel : een perceel met kadastraal nummer dat op minstens één punt grenst aan de plaats waar het voorwerp van de vergunningsaanvraag zal worden uitgevoerd of aan percelen in eigendom van de vergunningsaanvrager, die palen aan die plaats.
Bij een combinatie van kennisgevingen als vermeld in het eerste, tweede of derde lid, geldt de ruimste kennisgeving.
```

### flemish-permit-government-decree-2015 p-2a39630564231c3c48a68b3d (context by lk-409a84c2-8771-48a0-abe4-1012f1839c5d)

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

### flemish-permit-decree-2014 p-ce3621ff4b2c0a36eec7c686 (context by lk-409a84c2-8771-48a0-abe4-1012f1839c5d)

```text
§ 2. De vereenvoudigde vergunningsprocedure is van toepassing voor:
1° een beperkte verandering van een vergund project;
2° een project dat uitsluitend tijdelijke inrichtingen of activiteiten omvat als vermeld in artikel 5.1.1, 11°, van het DABM;
3° de exploitatie van een ingedeelde inrichting of activiteit die vergunningsplichtig is geworden door aanvulling of wijziging van de indelingslijst, tenzij de wijziging of aanvulling van de indelingslijst tot gevolg heeft dat een milieueffectrapport of een omgevingsveiligheidsrapport moet worden opgesteld of een passende beoordeling moet worden uitgevoerd;
4° de types van projecten die door de Vlaamse Regering worden aangewezen.
De Vlaamse Regering bepaalt de criteria waaronder de vergunningverlenende overheid vaststelt dat een verandering van een vergund project beperkt is als vermeld in het eerste lid, 1°.
```

### flemish-permit-decree-2014 p-20818f5d529b7a4d6e4fe6bc (cited by lk-409a84c2-8771-48a0-abe4-1012f1839c5d)

```text
§ 3. De vereenvoudigde vergunningsprocedure is niet van toepassing voor projecten waarvoor de vergunningsaanvraag minstens een van de volgende bijlagen moet omvatten:
1° een milieueffectrapport;
2° een veiligheidsrapport;
3° een passende beoordeling als vermeld in artikel 36ter, § 3, van het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu.
```

### flemish-permit-decree-2014 p-d404a2c2e05d2279ac855364 (cited by lk-409a84c2-8771-48a0-abe4-1012f1839c5d)

```text
§ 4. De vereenvoudigde vergunningsprocedure is niet van toepassing voor projecten waarvoor met toepassing van artikel 31 een beslissing van de gemeenteraad vereist is over de aanleg, wijziging, verplaatsing of opheffing van een gemeenteweg.
```

### flemish-permit-decree-2014 p-2c38e20ce50ebd8c9651c9ae (context by lk-409a84c2-8771-48a0-abe4-1012f1839c5d)

```text
§ 1. Als de aanvraag de aanleg, wijziging, verplaatsing of opheffing van een gemeenteweg omvat, roept het college van burgemeester en schepenen, in voorkomend geval op verzoek van de bevoegde overheid, vermeld in artikel 15, de gemeenteraad samen om te beslissen over de aanleg, wijziging, verplaatsing of opheffing van de gemeenteweg.
De gemeenteraad spreekt zich uit over de ligging, de breedte en de uitrusting van de gemeenteweg, en over de eventuele opname in het openbaar domein. Hierbij wordt rekening gehouden met de doelstellingen en principes, vermeld in artikel 3 en 4 van het decreet van 3 mei 2019 houdende de gemeentewegen, en in voorkomend geval met het gemeentelijk beleidskader en afwegingskader, vermeld in artikel 6 van het decreet van 3 mei 2019 houdende de gemeentewegen. De gemeenteraad kan daarbij voorwaarden opleggen en lasten verbinden, die de bevoegde overheid in de eventuele vergunning opneemt.
```

### flemish-permit-government-decree-2015 p-f131e4fc86b254a6fdbb8b5b (context by lk-633ae558-f6a1-421a-8aae-fd88e967efba)

```text
§ 2. Als de vergunningsaanvraag voor het verkavelen van gronden vermeldt dat de inhoud ervan strijdig is met het bestaan van door de mens gevestigde erfdienstbaarheden of van bij overeenkomst vastgestelde verplichtingen met betrekking tot het grondgebruik, bezorgt de gemeente de tekst, vermeld in artikel 18, voor de aanvang van het openbaar onderzoek met een beveiligde zending aan de begunstigden van de erfdienstbaarheden of verplichtingen die met hun adres vermeld zijn in de vergunningsaanvraag.
```

### flemish-permit-government-decree-2015 p-15669fa538a338555791d202 (context by lk-633ae558-f6a1-421a-8aae-fd88e967efba, lk-6645c996-0e5a-4644-8094-ac2d6e36945d)

```text
De verandering van een vergund project die betrekking heeft op de vergunningsplichtige exploitatie van een ingedeelde inrichting of activiteit, wordt als een beperkte verandering beschouwd als de verandering geen betekenisvol bijkomend risico inhoudt voor de mens of het milieu en de hinder niet significant vergroot.
De volgende veranderingen van de exploitatie van een ingedeelde inrichting of activiteit worden in elk geval geacht een betekenisvol bijkomend risico voor de mens of het milieu in te houden of de hinder significant te vergroten :
1° de verandering door wijziging en uitbreiding, waarbij de aangevraagde verandering een nieuwe indelingsrubriek met een inrichting of activiteit van de eerste of de tweede klasse omvat;
2° de verandering door toevoeging, vermeld in artikel 5.1.1, 12°, c), van het DABM;
3° de verandering die een uitbreiding van een of meer vergunde inrichtingen of activiteiten met meer dan 50% inhoudt. De procentuele stijging van 50% wordt bepaald ten opzichte van de ingedeelde inrichting of activiteit die is vergund na het doorlopen van een procedure met een openbaar onderzoek;
4° de verandering van een GPBV-installatie die significante negatieve effecten heeft voor de mens of het milieu en de verandering van een GPBV-installatie die op zich voldoet aan de drempelwaarden van een indelingsrubriek die is aangeduid met de letter X in de vierde kolom van de indelingslijst.
```

### flemish-permit-government-decree-2015 p-5d6a793a0a30eb1b8fd9f09b (cited by lk-633ae558-f6a1-421a-8aae-fd88e967efba, lk-6645c996-0e5a-4644-8094-ac2d6e36945d)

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

### flemish-permit-government-decree-2015 p-3969f3eee05d7e7949b87027 (context by lk-633ae558-f6a1-421a-8aae-fd88e967efba, lk-6645c996-0e5a-4644-8094-ac2d6e36945d)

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

### flemish-permit-government-decree-2015 p-c51c4419d192d22f7de07ed5 (cited by lk-633ae558-f6a1-421a-8aae-fd88e967efba)

```text
§ 3. De gemeente zoekt de namen en adressen van de eigenaars en de haar gekende gebruikers op.
```

### flemish-permit-government-decree-2015 p-52fbbefb001f5f7a602c288b (context by lk-633ae558-f6a1-421a-8aae-fd88e967efba)

```text
§ 1. Tijdens de eerste twintig dagen van het openbaar onderzoek organiseert de gemeente, samen met de vergunningsaanvrager en het bevoegde bestuur, ten minste één informatievergadering over vergunningsaanvragen die betrekking hebben op de exploitatie van in de eerste klasse ingedeelde inrichtingen of activiteiten die een project-MER of een OVR omvatten.
Als het voorwerp van de vergunningsaanvraag in twee of meer gemeenten uitgevoerd zal worden, volstaat het om een gemeenschappelijke informatievergadering te organiseren.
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

### flemish-permit-government-decree-2015 p-a2f9df86f592152890c7f7ef (context by lk-78d679ee-5d26-4dcc-a22a-b043401cb703)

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

### flemish-permit-government-decree-2015 p-2049b53d8cd3f5477dfc1d31 (context by lk-8a055ea1-2ee8-48ae-8c96-f060c69b3ba8)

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

### flemish-permit-government-decree-2015 p-05e9afb5583136f27dcc912b (cited by lk-8a055ea1-2ee8-48ae-8c96-f060c69b3ba8)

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

### flemish-permit-government-decree-2015 p-550ecbbf195299025ac43477 (context by lk-8a055ea1-2ee8-48ae-8c96-f060c69b3ba8)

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

### flemish-permit-government-decree-2015 p-05ade4ed7b0d7b82fbaef4da (context by lk-8dbbfd3e-71cb-4330-a390-60f34ddc052d)

```text
De Vlaamse Regering, de gewestelijke omgevingsambtenaar of een persoon die gemachtigd is door de Vlaamse Regering of de gewestelijke omgevingsambtenaar, vraagt het advies van de GOVC over vergunningsaanvragen voor projecten of voor veranderingen aan projecten die de gewone vergunningsprocedure doorlopen en die beantwoorden aan een van de volgende voorwaarden :
1° de Vlaamse Regering is de in eerste administratieve aanleg bevoegde overheid en de aanvraag beantwoordt aan een van de volgende voorwaarden :
a) het gaat om een aanvraag van een vergunning voor de exploitatie van een ingedeelde inrichting of activiteit van de eerste klasse;
b) een project-MER is opgesteld;
c) de opmaak van een mobiliteitsstudie is vereist;
d) minstens vijf adviezen als vermeld in artikel 35, 37, 38/1 en 38/3, moeten worden ingewonnen, de adviezen van de afdeling RO, van de afdeling Milieu, bevoegd voor de omgevingsvergunning, en van de ASTRID-veiligheidscommissie, vermeld in artikel 35, § 17, niet inbegrepen;
2° het gaat om een beroep tegen de beslissing van de deputatie, waarbij de POVC de vergunningsaanvraag in eerste administratieve aanleg conform artikel 41, tweede lid, moest adviseren.
```

### flemish-permit-government-decree-2015 p-e4438a8473343096bd3cbd7d (cited by lk-8dbbfd3e-71cb-4330-a390-60f34ddc052d)

```text
§ 1. De beslissing over de vergunningsaanvraag bevat ten minste de volgende gegevens :
1° de datum van de vergunningsaanvraag en, in voorkomend geval, de datum van de indiening van het beroep;
2° de ligging van het voorwerp van de vergunningsaanvraag;
3° de naam en het adres van de aanvrager of exploitant;
3° /1 met betrekking tot de ingedeelde inrichting of activiteit, het inrichtingsnummer en in voorkomend geval het ondernemingsnummer van de exploitant;
4° in voorkomend geval, een verwijzing naar de adviezen die de adviesinstanties, vermeld in artikel 35, 37, 38/1 of 38/3, het adviserend schepencollege en, in voorkomend geval, de POVC of de GOVC hebben uitgebracht in de aanleg in kwestie, en de wijze waarop daarmee is omgegaan;
5° als een OVR is opgemaakt: een verwijzing naar de beslissing over de goedkeuring van het OVR en de wijze waarop met het OVR is omgegaan;
5° /1 als een project-MER is opgemaakt:
a) de gemotiveerde conclusie van de bevoegde overheid, vermeld in artikel 15 van het decreet van 25 april 2014, over de aanzienlijke effecten van het project op het milieu. Bij het nemen van de gemotiveerde conclusie wordt rekening gehouden met de resultaten van het onderzoek van het VECM, vermeld in artikel 4.4.7, §3, van het DABM en met de adviezen, standpunten, opmerkingen en bezwaren die zijn uitgebracht in het kader van de gevolgde vergunningsprocedure;
b) een beschrijving van alle kenmerken van het project of de geplande maatregelen om aanzienlijke nadelige effecten op het milieu te vermijden, te voorkomen of te beperken en, indien mogelijk, te compenseren en, in voorkomend geval, monitoringsmaatregelen;
c) in voorkomend geval de vaststelling van de procedures voor de monitoring van de aanzienlijke nadelige milieueffecten die door de aanvrager uitgevoerd moeten worden, als er op basis van andere wetgeving geen andere monitoringsregeling is vastgesteld.
6° in voorkomend geval, een verwijzing naar de aard van de standpunten, opmerkingen en bezwaren die zijn ingediend tijdens het openbaar onderzoek in de aanleg in kwestie, en de wijze waarop daarmee werd omgegaan;
7° een motivering van de beslissing, onder meer rekening houdend met :
a) in voorkomend geval, de beoordelingsgronden, vastgesteld bij of krachtens de decreten, vermeld in artikel 3, tweede lid, van het decreet van 25 april 2014;
b) in voorkomend geval, het ondeelbare karakter van de beslissing omdat meerdere vergunningsplichtige aspecten onlosmakelijk met elkaar verbonden zijn;
8° in voorkomend geval, de duur van de vergunning en de reden daarvoor;
9° in geval van vergunning, een verwijzing naar de termijnen, vermeld in artikel 99 en 101, respectievelijk 102 en 103 van het decreet van 25 april 2014;
10° in voorkomend geval, de voorwaarden en lasten die verbonden worden aan de omgevingsvergunning. In geval van algemene en sectorale milieuvoorwaarden kan conform artikel 33, 47 of 66, § 4, van het decreet van 25 april 2014 volstaan worden met een verwijzing daarnaar. Als een afwijking van de algemene en sectorale milieuvoorwaarden is toegestaan met toepassing van artikel 5.4.8 van het DABM, kan volstaan worden met een verwijzing naar die afwijking en de voorwaarden waaronder ze is verleend;
11° in voorkomend geval, de verschillende fasen of onderdelen van een project met eventueel daarbij behorende referentiemomenten;
12° de geactualiseerde vergunningssituatie op het vlak van de exploitatie van de ingedeelde inrichtingen of activiteiten als de omgevingsvergunning betrekking heeft op de verandering van de exploitatie van een ingedeelde inrichting of activiteit;
```

### flemish-permit-government-decree-2015 p-4a11852eb9cc7740cdedcb95 (cited by lk-8dbbfd3e-71cb-4330-a390-60f34ddc052d)

```text
13° de mogelijkheid en de modaliteiten van beroep tegen de genomen beslissing.
```

### flemish-permit-government-decree-2015 p-d5895503adb930932c41a466 (cited by lk-8dbbfd3e-71cb-4330-a390-60f34ddc052d)

```text
§ 2. De geactualiseerde vergunningssituatie van het project, vermeld in paragraaf 1, 12°, omvat de volgende onderdelen :
1° alle vergunde of gemelde indelingsrubrieken van ingedeelde inrichtingen of activiteiten die deel uitmaken van het project;
2° in voorkomend geval, de capaciteit die of het vermogen dat maximaal toegestaan is voor de indelingsrubriek waaronder de ingedeelde inrichting of activiteit valt;
3° een opsomming van de bijzondere milieuvoorwaarden die al van toepassing zijn of dan worden opgelegd, met uitzondering van de bijzondere milieuvoorwaarden die als gevolg van hun tijdelijke karakter, van een veranderde exploitatie of van een wettelijke of reglementaire bepaling geen uitwerking meer hebben.
```

### flemish-permit-government-decree-2015 p-d4ae9971ef48fb225f0c9888 (context by lk-8dbbfd3e-71cb-4330-a390-60f34ddc052d)

```text
§ 3. De Vlaamse minister, bevoegd voor de ruimtelijke ordening en de Vlaamse minister, bevoegd voor het leefmilieu, kunnen een of meer modelbesluiten vaststellen.
```

### flemish-permit-government-decree-2015 p-c6f958634064c866f7ee5033 (cited by lk-9a75d1f6-4fa2-49d1-b5ff-1a7ad16ab321)

```text
3. Gegevens van de ingedeelde inrichting of activiteit
U vult dit onderdeel in voor de exploitatie van elke ingedeelde inrichting of activiteit waarop uw melding betrekking heeft.
3.1 Geef een korte, niet-technische omschrijving van het voorwerp van de melding in een document dat u als bijlage C1 bij dit formulier voegt.
3.2 Waar ligt de ingedeelde inrichting of activiteit, of waar is ze gepland?
Als de ingedeelde inrichting of activiteit geen adres heeft, beschrijft u de ligging in een document dat u als bijlage C2 bij dit formulier voegt. Het inrichtingsnummer hoeft u alleen in te vullen als de ingedeelde inrichting of activiteit al over een inrichtingsnummer beschikt.
straat en nummer
postnummer en gemeente
inrichtingsnummer
3.3 Kruis aan waarop de melding betrekking heeft.
de melding van een nieuwe ingedeelde inrichting of activiteit van klasse 3
de melding van een verandering van een al eerder gemelde ingedeelde inrichting of activiteit die na de verandering ingedeeld blijft als inrichting of activiteit van klasse 3
de melding van een niet-ingedeelde inrichting of activiteit die meldingsplichtig is geworden door aanvulling of wijziging van de indelingslijst
3.4 Welke indelingsrubrieken zijn van toepassing op de ingedeelde inrichting of activiteit?
Vul hiervoor de tabel, vermeld in addendum C4A, in. Voeg de tabel als bijlage C4 bij dit formulier.
3.5 Als de melding betrekking heeft op een of meer van de indelingsrubrieken en omschrijvingen uit de onderstaande tabel, voegt u de gegevens die gevraagd worden in het bijbehorende addendum, als bijlage bij dit formulier. U hoeft alleen de vragen te beantwoorden die gekenmerkt zijn met een 3.
Nummer de bijlagen zoals aangegeven in deel 8 van dit formulier.
indelingsrubriek omschrijving van de inrichting of activiteit addendum
2.2 of 2.3 of 2.4 verwerking van afvalstoffen R2A
3, behalve 3.8 lozing van afvalwater en koelwater (ander dan bemalingswater) R3
3.2 of 3.6.1 lozing van huishoudelijk afvalwater R3A
```

### flemish-permit-government-decree-2015 p-18764b6c74793145d89df5de (cited by lk-9a75d1f6-4fa2-49d1-b5ff-1a7ad16ab321)

```text
3.4 of 3.6.3 of 3.6.6 of 3.6.7 lozing van bedrijfsafvalwater R3B
3.8 lozen van bemalingswater R53B
9.8 pelsdieren R9 en R9A
20.1.6 windturbines R20.1.6
31.1 stationaire motoren R43
43 stookinstallaties R43
53.1.2°, 53.3, 53.6 of 53.8 andere grondwaterwinning dan bemalingen R53A
53.1.1°, 53.2, 53.5 bemalingen R53B
55 boringen R55
3.6 Teken het uitvoeringsplan voor de ingedeelde inrichting of activiteit volgens de richtlijnen in addendum C8B. Voeg het uitvoeringsplan als bijlage C8B bij dit formulier.
3.7 Worden er stoffen vervaardigd of gebruikt die aan autorisatie of beperkingen volgens de REACH-Verordening onderworpen zijn?
ja. Vul addendum C9 in en voeg het als bijlage C9 bij dit formulier.
nee
3.8 Vraagt u een bijstelling van de bijzondere milieuvoorwaarden uit de meldingsakte?
ja. Vul addendum Q1 in en voeg het als bijlage Q1 bij dit formulier.
nee
3.9 Vraagt u een bijstelling van de milieuvoorwaarden in afwijking van de algemene of sectorale voorwaarden van titel II van het VLAREM?
U kunt de bijstelling alleen vragen als die mogelijkheid expliciet is opgenomen in het desbetreffende artikel.
ja. Vul addendum Q2 in en voeg het als bijlage Q2 bij dit formulier.
nee
```

### flemish-permit-government-decree-2015 p-0c67ca6956ccf0d47ef6f4fd (context by lk-9a75d1f6-4fa2-49d1-b5ff-1a7ad16ab321)

```text
4. Relevante potentiële effecten van de melding op de omgeving (mens en milieu)
4.1 Heeft het project mogelijke effecten op biodiversiteit of kan de aanvraag een betekenisvolle aantasting van de natuurlijke kenmerken van een speciale beschermingszone veroorzaken, zodat een voortoets, impactscoreberekening of een passende beoordeling nodig is?
ja. Voeg de gegevens die gevraagd worden in addendum E6 als bijlage E6 bij dit formulier.
nee. Er zijn geen effecten denkbaar.
4.2 Als de melding betrekking heeft op de exploitatie van een ingedeelde inrichting of activiteit, beschrijf dan de relevante potentiële effecten van de melding op de omgeving in een document dat u als bijlage E bij dit formulier voegt.
Er kunnen relevante potentiële effecten zijn op gebied van onder meer mobiliteit, bodem, watersysteem, luchtkwaliteit, geluid en trillingen, biodiversiteit, zware ongevallen of rampen, onroerend erfgoed, ruimtelijke aspecten, gezondheid en klimaat. Mogelijk zijn er relevante cumulatieve effecten met andere projecten.
Geef ook aan welke milderende maatregelen genomen zullen worden om geen effecten te veroorzaken.
```

### flemish-permit-government-decree-2015 p-9866069a63e559d5b7a456a5 (context by lk-9a75d1f6-4fa2-49d1-b5ff-1a7ad16ab321)

```text
U kunt hiervoor de onderstaande tabel gebruiken.
Als er verschillende peilputten zijn, gebruikt u een kolom per peilput.
Bij naam gebruikt u dezelfde naam als in vraag 12.
Conform bijlage 5.53.1 van titel II van het VLAREM voegt u een boorverslag en putschema toe als de put al geboord is. De gegevens die hierop te vinden zijn, hoeven niet bijkomend in de tabel te worden opgenomen.
peilputten
naam: naam:
nummer op het uitvoeringsplan
(verwachte) datum aanleg
(verwachte) boorfirma
boorverslag ja nee ja nee
putschema ja nee ja nee
3 14 Voeg bij het formulier de resultaten van de debiet-, peil- en temperatuursmetingen en kwaliteitsanalyses, uitgevoerd conform de bijzondere vergunningsvoorwaarden van de bestaande vergunning, of ter uitvoering van artikel 5.53.6.2.9 en artikel 5.53.6.4.5 van titel II van het VLAREM, voor zover van toepassing. De resultaten worden toegevoegd in overzichtelijke tabellen en grafieken. U hoeft deze bijlage alleen toe te voegen als die resultaten niet gerapporteerd zijn via het IMJV.
15 Heeft de aanvraag betrekking op de winning van grondwater die behoort tot een grondwaterwinningseenheid met een totale capaciteit, inclusief de geplande grondwaterwinning, van meer dan 2500 m³ per dag of van meer dan 500.000 m³ per jaar?
De bemaling voor het verwezenlijken van werken of de aanleg van nutsvoorzieningen, of een proefbemaling, hoeft niet meegeteld te worden in de totale capaciteit. Een drainering behoort niet tot de grondwaterwinningseenheid.
ja. Voeg de volgende documenten bij het formulier:
een hydrogeologische studie. Voeg die studie toe als bijlage RH, zoals beschreven in addendum RH;
een technisch rapport waarin het effect, met inbegrip van de gevolgen op de natuur en het natuurlijk milieu, van de geplande grondwaterwinning op de openbare en private bovengrondse eigendommen is bestudeerd en omschreven.
nee
```

### flemish-permit-government-decree-2015 p-ad48a4af4c997e9ac0b3dca8 (cited by lk-9a75d1f6-4fa2-49d1-b5ff-1a7ad16ab321)

```text
Addendum R53B Bemalingen
Voeg de gegevens als bijlage R53B bij het formulier.
U moet de volgende vragen beantwoorden:
bij een proefbemaling (indelingsrubriek 53.1.1°): vraag 1, 2, 4, 5, 11, 12 en 13;
bij een tijdelijke bemaling (indelingsrubriek 53.2): vraag 1, en 4 tot en met 13;
bij een permanente bemaling (indelingsrubriek 53.5): vraag 3 tot en met 13, en 16 tot en met 18;
bij een lozing van bemalingswater (indelingsrubriek 3.8): vraag 14 tot en met 15.
OS3 1 Vul de gegevens van de proef- en tijdelijke bemaling in.
Vul een nieuwe kolom in per bemalingseenheid. Een bemalingseenheid bestaat uit bemalingsinstallaties van hetzelfde type die uit dezelfde watervoerende laag grondwater onttrekken en die in dezelfde rubriek ingedeeld zijn. Voor bemalingsinstallaties van hetzelfde type moeten dus meerdere kolommen ingevuld worden, als ze bijvoorbeeld grondwater oppompen uit een andere watervoerende laag. De contour van de bemalingseenheid moet de zone omvatten waarbinnen de bemalingsfilters, bemalingsputten of drains zich bevinden, en moet binnen de contour van de IIOA gelegen zijn.
Bij naam mag u een vrij te kiezen naam invullen.
Bij type vermeldt u spanningsbemaling of ander type bemaling.
Bij maximale diepte bemalingseenheid geeft u het diepste punt op van de bemalingseenheid ten opzichte van het maaiveld.
De maximale verlaging van het grondwaterpeil wordt gedefinieerd als de verlaging van het grondwaterpeil om de beoogde werkzaamheden te kunnen uitvoeren, vastgelegd op 0,5 meter onder het beoogde uitgravingspeil van de bouwput of -sleuf. U geeft die weer in meter onder het maaiveld.
Bij watervoerende laag (HCOV) gebruikt u de codering die is opgenomen in bijlage 2bis bij titel II van het VLAREM.
Voor de indelingsrubrieken 53.1.1°, 53.2 en 53.11.1° vult u een nettodebiet in, voor de indelingsrubriek 53.11.2° vult u bijkomend een brutodebiet in. Het nettodebiet is het volume opgepompt grond- of bemalingswater, verminderd met het volume grond- of bemalingswater dat in dezelfde watervoerende laag wordt teruggebracht als waaruit het is opgepompt, per tijdseenheid.
Geef aan of het een nieuwe bemalingseenheid betreft, een bestaande waar niets aan veranderd wordt, een verandering, of een (gedeeltelijke) stopzetting van een bemalingseenheid.
bemalingseenheden
naam: naam: naam: naam:
type
maximale diepte bemalingseenheid (m)
```

### flemish-permit-government-decree-2015 p-f502453b0b7e5f00cb55615d (context by lk-9a75d1f6-4fa2-49d1-b5ff-1a7ad16ab321)

```text
maximale verlaging van het grondwaterpeil (m)
watervoerende laag (HCOV)
maximaal netto dagdebiet (m³/dag)
maximaal bruto dagdebiet (m³/dag)
termijn (aantal dagen)
indelingsrubriek
ook ingedeeld in 53.11
3
2 Geef aan wat er met het onttrokken grondwater, afkomstig van de proefbemaling (indelingsrubriek 53.1.1°), gebeurt.
weer in de ondergrond brengen
nuttig gebruik
lozing in oppervlaktewater of kunstmatige afvoerweg voor hemelwater. Ga naar vraag 11.
lozing in openbare riolering. Ga naar vraag 11.
Motiveer de bovenstaande keuze.
Bespreek de noodzaak van de proefbemaling, en welke parameters u zult onderzoeken.
OS3 3 Vul de gegevens van de permanente bemaling in.
Vul een nieuwe kolom in per bemalingseenheid. Een bemalingseenheid bestaat uit bemalingsinstallaties van hetzelfde type die uit dezelfde watervoerende laag grondwater onttrekken en die in dezelfde rubriek ingedeeld zijn. Voor bemalingsinstallaties van hetzelfde type moeten dus meerdere kolommen ingevuld worden, als ze bijvoorbeeld grondwater oppompen uit een andere watervoerende laag. De contour van de bemalingseenheid moet de zone omvatten waarbinnen de bemalingsfilters, bemalingsputten of drains zich bevinden, en moet binnen de contour van de IIOA gelegen zijn.
Bij naam mag u een vrij te kiezen naam invullen.
Bij type vermeldt u verbuisde boorput, niet-verbuisde boorput, filterput, batterij, ringput/steenput, drainagebuis of ander type.
Bij maximale diepte bemalingseenheid geeft u het diepste punt op van de bemalingseenheid ten opzichte van het maaiveld.
```

### flemish-permit-government-decree-2015 p-56635c8b4898ed410d004b82 (context by lk-9a75d1f6-4fa2-49d1-b5ff-1a7ad16ab321)

```text
handelingen binnen in gebouwen. Vul addendum B17 in en voeg het als bijlage B17 bij dit formulier
vellen van bomen of reliëfwijzigingen. Vul addendum B20 in en voeg het als bijlage B20 bij dit formulier
2.2 Bent u al begonnen met de uitvoering van de stedenbouwkundige handelingen die u nu meldt?
Ja, er is geen proces-verbaal opgesteld.
Ja, er is een proces-verbaal opgesteld. Vul de gegevens in van het proces-verbaal.
datum dag maand jaar
opsteller
Ja, er is een rechterlijke uitspraak gedaan. Vul de gegevens in van de rechterlijke uitspraak.
datum dag maand jaar
opsteller
nee
2.3 Ga na of de voorziene stedenbouwkundige handelingen geen problemen met zich meebrengen op het vlak van waterhuishouding.
Vul hiertoe addendum B25 in en voeg het als bijlage B25 bij dit formulier.
"
2.4 Voeg de plannen en de documenten over de stedenbouwkundige handelingen bij dit formulier. Maak het dossier op volgens het van toepassing zijnde normenboek, dat de Vlaamse administratie ter beschikking stelt. Voeg de plannen en documenten als bijlage B27.X bij dit formulier, waarbij u de X invult overeenkomstig het normenboek.
```

### flemish-permit-free-acts-decree-2010-07-16 p-413f6dff82de3eb96e2d2524 (context by lk-e489ebb4-2828-40d3-a12a-55dbeb88015f)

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

### flemish-permit-free-acts-decree-2010-07-16 p-db62df27f549c3d1595f9a97 (cited by lk-e489ebb4-2828-40d3-a12a-55dbeb88015f)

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

### flemish-permit-free-acts-decree-2010-07-16 p-198352833445d4dccfdc8429 (cited by lk-e489ebb4-2828-40d3-a12a-55dbeb88015f)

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

### flemish-permit-free-acts-decree-2010-07-16 p-2c42d51a7592efffe0efb834 (cited by lk-e489ebb4-2828-40d3-a12a-55dbeb88015f)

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

### flemish-permit-free-acts-decree-2010-07-16 p-38265b790236627d547b1344 (context by lk-e489ebb4-2828-40d3-a12a-55dbeb88015f)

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

