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
  "seconds": 9.3,
  "detail": "run by the remote factory executor at ebc2ed23b2432338af79a2d76ac81133a543a7ee"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 3.8,
  "detail": "run by the remote factory executor at ebc2ed23b2432338af79a2d76ac81133a543a7ee"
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

### flemish-permit-free-acts-decree-2010-07-16 p-2c42d51a7592efffe0efb834 (cited by lk-db306c74-cdbd-4750-8bbd-c4eb36f7c7b2, lk-e489ebb4-2828-40d3-a12a-55dbeb88015f)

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

### flemish-permit-free-acts-decree-2010-07-16 p-38265b790236627d547b1344 (context by lk-db306c74-cdbd-4750-8bbd-c4eb36f7c7b2, lk-e489ebb4-2828-40d3-a12a-55dbeb88015f)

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

### flemish-permit-free-acts-architect-amendment-decree-2026-07-10 p-6ec7e2272857d66f9ddc5c96 (cited by lk-db306c74-cdbd-4750-8bbd-c4eb36f7c7b2)

```text
Aan artikel 2.1, 2° en 4°, van het besluit van de Vlaamse Regering van 16 juli 2010 tot bepaling van stedenbouwkundige handelingen waarvoor geen omgevingsvergunning nodig is, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 6 februari 2026, wordt telkens de zin “Als de handelingen gepaard gaan met stabiliteitswerken geldt de vrijstelling alleen als een architect wordt aangesteld voor het ontwerp en de controle van de handelingen;” toegevoegd.
```

### flemish-permit-free-acts-architect-amendment-decree-2026-07-10 p-d54638ea71939790ebb0e894 (context by lk-db306c74-cdbd-4750-8bbd-c4eb36f7c7b2)

```text
Aan artikel 3.1, 2° en 4°, van hetzelfde besluit, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 6 februari 2026, wordt telkens de zin “Als de handelingen gepaard gaan met stabiliteitswerken geldt de vrijstelling alleen als een architect wordt aangesteld voor het ontwerp en de controle van de handelingen” toegevoegd.
```

### flemish-permit-free-acts-architect-amendment-decree-2026-07-10 p-f1ceaf5104b91dd7644a623a (context by lk-db306c74-cdbd-4750-8bbd-c4eb36f7c7b2)

```text
In artikel 2.6.7.0.3, eerste en tweede lid, en artikel 2.6.7.0.4, eerste en derde lid, van hetzelfde besluit worden de woorden “aangetekende brief” vervangen door de woorden “beveiligde zending”.
```

### flemish-permit-free-acts-architect-amendment-decree-2026-07-10 p-71edb344e542537ab763445b (cited by lk-db306c74-cdbd-4750-8bbd-c4eb36f7c7b2)

```text
Artikel 2, 2°, artikel 3, 5 en 6 van het decreet van 12 december 2025 tot wijziging van het decreet van 19 april 1995 houdende maatregelen ter bestrijding en voorkoming van leegstand en verwaarlozing van bedrijfsruimten en de Vlaamse Codex Fiscaliteit van 13 december 2013, wat de opheffing van de subsidie voor de sanering van leegstaande of verwaarloosde bedrijfsruimten betreft, treden in werking op de datum van de inwerkingtreding van artikel 4 van dit besluit.
Artikel 1, 11, 12, 13 en 16, 2°, van dit besluit hebben uitwerking met ingang van 1 januari 2025.
```

### flemish-permit-free-acts-architect-amendment-decree-2026-07-10 p-da2dda6a8509d14dfed9e7f7 (context by lk-db306c74-cdbd-4750-8bbd-c4eb36f7c7b2)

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

### flemish-permit-free-acts-amendment-decree-2026-02-06 p-c31a0b43a5a54e9b870430c0 (context by lk-db306c74-cdbd-4750-8bbd-c4eb36f7c7b2)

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

