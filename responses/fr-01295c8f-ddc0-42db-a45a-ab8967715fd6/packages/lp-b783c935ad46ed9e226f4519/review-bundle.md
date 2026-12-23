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
  "seconds": 10.7,
  "detail": "run by the remote factory executor at b72ed3a9a15093da467170d1e1f64851c7fd3bba"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.4,
  "detail": "run by the remote factory executor at b72ed3a9a15093da467170d1e1f64851c7fd3bba"
 }
]
```

## lk-0a464e13-6212-443b-8cd3-58c3f3e4acf6

- inputSha256: `6babffc3aad9aa94e0a4567f6a8dac0ad5dafc5741220d1a5b296fb05cc5b30a`
- dependencyDigests: `{}`
- passages: flemish-permit-government-decree-2015/p-ed25387492a0db7a5762c33f (context), flemish-permit-government-decree-2015/p-2b681742a2407e5906a34ac3 (cited), flemish-permit-government-decree-2015/p-e499fb7844a1d9e1358d3ab5 (context), flemish-permit-government-decree-2015/p-14dd7f0f1d4bebac9eccb7e6 (context), flemish-permit-government-decree-2015/p-50c712c7cc8b3b606782bc73 (cited), flemish-permit-government-decree-2015/p-c9dac7b64a108cafb7d30ed5 (context), flemish-permit-government-decree-2015/p-e2b0b9764399c6c94effe22f (context), flemish-permit-government-decree-2015/p-ca4f905921452ab2c51a4dc9 (cited)

```json
{"schemaVersion":"1.1.0","id":"lk-0a464e13-6212-443b-8cd3-58c3f3e4acf6","kind":"reference","title":"Flemish Environmental Permit Government Decree 2015, art. 35, § 3 (version from 1 December 2025) and art. 37, § 14 (version from 20 September 2024): the Flemish heritage agency gives advice on permit applications concerning land in provisionally or definitively protected archaeological sites, monuments, cultural-historical landscapes or townscapes (including transition zones), on listed cases in heritage landscapes, on goods on the world heritage list and parcels in its buffer zone (within 100 m, or beyond 100 m for constructions of more than 15 m), and on classified installations in or at protected heritage; on appeal raising grounds about that advice, the Flemish Heritage Commission advises","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-permit-government-decree-2015","passageId":"p-2b681742a2407e5906a34ac3","versionId":"1533853","versionStart":"2025-12-01","quote":"§ 3. Het agentschap van het beleidsdomein Omgeving dat belast is met de uitvoering van het beleid inzake onroerend erfgoed verleent advies als het voorwerp van de vergunningsaanvraag betrekking heeft op :\n1° gronden die liggen in een voorlopig of definitief beschermde archeologische site, een voorlopig of definitief beschermd monument, een voorlopig of definitief beschermd cultuurhistorisch landschap of een voorlopig of definitief beschermd stads- of dorpsgezicht, in voorkomend geval met inbegrip van de overgangszones, vermeld in het Onroerenderfgoeddecreet van 12 juli 2013;"},{"id":"e2","sourceId":"flemish-permit-government-decree-2015","passageId":"p-2b681742a2407e5906a34ac3","versionId":"1533853","versionStart":"2025-12-01","quote":"2° percelen in erfgoedlandschappen in de volgende gevallen :\na) bij percelen in gemengd openruimtegebied met cultuurhistorische waarde;\nb) bij het optrekken of plaatsen van een constructie in agrarisch gebied in de ruime zin of in ruimtelijk kwetsbaar gebied;\nc) bij aanmerkelijke reliëfwijzigingen, het aanleggen of wijzigen van recreatieve terreinen of het gewoonlijk gebruiken, aanleggen of inrichten van een grond als vermeld in artikel 4.2.1, 5°, van de VCRO;"},{"id":"e3","sourceId":"flemish-permit-government-decree-2015","passageId":"p-2b681742a2407e5906a34ac3","versionId":"1533853","versionStart":"2025-12-01","quote":"3° goederen die erkend zijn als werelderfgoed of die in de bufferzone van het werelderfgoed liggen conform artikel 11 van de overeenkomst inzake de bescherming van het cultureel en natuurlijk erfgoed van de wereld, opgemaakt in Parijs op 16 november 1972, in de volgende gevallen :\na) als de goederen voorkomen op de lijst van het werelderfgoed;\nb) als de percelen in de bufferzone, zoals goedgekeurd door het UNESCO-werelderfgoedcomité, op minder dan honderd meter van het werelderfgoed liggen;\nc) als de percelen in de bufferzone, zoals goedgekeurd door het UNESCO-werelderfgoedcomité, op meer dan honderd meter van het werelderfgoed liggen, waarbij de constructie een hoogte van meer dan vijftien meter heeft of bereikt."},{"id":"e4","sourceId":"flemish-permit-government-decree-2015","passageId":"p-2b681742a2407e5906a34ac3","versionId":"1533853","versionStart":"2025-12-01","quote":"In afwijking van het eerste lid wordt het advies verleend door de Vlaamse Commissie Onroerend Erfgoed als een beroep middelen opwerpt over het advies van het agentschap, vermeld in het eerste lid, of over de behandeling van dat advies door de overheid, bevoegd in eerste administratieve aanleg."},{"id":"e5","sourceId":"flemish-permit-government-decree-2015","passageId":"p-50c712c7cc8b3b606782bc73","versionId":"1516687","versionStart":"2024-09-20","quote":"§ 14. Het agentschap van het beleidsdomein Omgeving dat belast is met de uitvoering van het beleid inzake onroerend erfgoed verleent advies over vergunningsaanvragen die betrekking hebben op ingedeelde inrichtingen of activiteiten in of aan een voorlopig of definitief beschermde archeologische site, een voorlopig of definitief beschermd monument, een voorlopig of definitief beschermd cultuurhistorisch landschap of een voorlopig of definitief beschermd stads- of dorpsgezicht, in voorkomend geval met inbegrip van de overgangszones, vermeld in het Onroerenderfgoeddecreet van 12 juli 2013."},{"id":"e6","sourceId":"flemish-permit-government-decree-2015","passageId":"p-ca4f905921452ab2c51a4dc9","versionId":"1533853","versionStart":"2025-12-01","quote":"§ 1. Over vergunningsaanvragen of beroepen die betrekking hebben op het uitvoeren van vergunningsplichtige stedenbouwkundige handelingen of op het verkavelen van gronden wordt advies verleend door de instanties en in de gevallen vermeld in dit artikel."}],"actor":{"text":"The Flemish agency responsible for immovable heritage policy, as advisory body in the environmental permit procedure.","evidenceIds":["e1","e5"]},"action":{"text":"Gives advice on permit applications concerning protected heritage, heritage landscapes and world heritage, for urban-planning works or parcelling of land (art. 35, §§ 1 and 3) and classified installations (art. 37, § 14).","evidenceIds":["e6","e1","e2","e3","e5"]},"conditions":[{"text":"Urban-planning works or parcelling (art. 35, § 3): land lying in a provisionally or definitively protected archaeological site, monument, cultural-historical landscape or town or village view, including transition zones under the Immovable Heritage Decree of 12 July 2013. Classified installations or activities (art. 37, § 14): in or at (in of aan) such protected heritage.","evidenceIds":["e1","e5"]},{"text":"Parcels in heritage landscapes: in mixed open-space areas with cultural-historical value; constructions in agricultural or spatially vulnerable areas; significant relief changes, recreational grounds or habitual land use under VCRO art. 4.2.1, 5°.","evidenceIds":["e2"]}],"exceptions":[{"text":"On appeal raising grounds about the agency's advice or its handling, the Flemish Heritage Commission (Vlaamse Commissie Onroerend Erfgoed) gives the advice instead.","evidenceIds":["e4"]}],"quantities":[{"text":"World heritage: advice for goods on the world heritage list; in the buffer zone, for parcels within 100 m of the world heritage, and beyond 100 m only where the construction has or reaches a height of more than 15 m.","evidenceIds":["e3"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Flemish Government decree of 27 November 2015 implementing the Environmental Permit Decree of 25 April 2014 (SHA-256 e59bf004…); art. 35 is shown in its version from 1 December 2025 and art. 37 in its version from 20 September 2024. Whether that text is still the version in force on 9 December 2026, and any later amendment, was not verified.","This is an advisory competence of an authority, not a duty of the contractor; whether a given site is protected was not checked. Separate heritage permissions (toelatingen) under the Immovable Heritage Decree were not examined.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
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

### flemish-permit-government-decree-2015 p-64ee1fc6d2c7fc15b63a0f65 (cited by lk-409a84c2-8771-48a0-abe4-1012f1839c5d)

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

### flemish-permit-government-decree-2015 p-b447d78815d982366734fd74 (context by lk-409a84c2-8771-48a0-abe4-1012f1839c5d)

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

### flemish-permit-free-acts-decree-2010-07-16 p-2c42d51a7592efffe0efb834 (cited by lk-e489ebb4-2828-40d3-a12a-55dbeb88015f, lk-fb7f3634-2929-4dc1-a733-20ca35877d34)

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

### flemish-permit-free-acts-decree-2010-07-16 p-38265b790236627d547b1344 (cited by lk-e489ebb4-2828-40d3-a12a-55dbeb88015f, lk-fb7f3634-2929-4dc1-a733-20ca35877d34)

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

