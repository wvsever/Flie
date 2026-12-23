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
  "seconds": 9.5,
  "detail": "run by the remote factory executor at 27db7f5e97e0e4426c665560bf2b433a3f11fdfe"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 3.9,
  "detail": "run by the remote factory executor at 27db7f5e97e0e4426c665560bf2b433a3f11fdfe"
 }
]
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

## lk-1e16879b-8a51-4bcd-9cb8-2f1d6bc08684

- inputSha256: `5310448ba486e70597db2e7e30ceaa250088d1b6e99c2c3ace5366c2a615cadb`
- dependencyDigests: `{}`
- passages: flemish-permit-government-decree-2015/p-6f225306456045a321d9def3 (context), flemish-permit-government-decree-2015/p-15669fa538a338555791d202 (cited), flemish-permit-government-decree-2015/p-5d6a793a0a30eb1b8fd9f09b (context), flemish-permit-government-decree-2015/p-2a39630564231c3c48a68b3d (context), flemish-permit-government-decree-2015/p-69895b3f44ba44374f4103b1 (cited), flemish-permit-government-decree-2015/p-f3c4c9293170448c0da47777 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-1e16879b-8a51-4bcd-9cb8-2f1d6bc08684","kind":"definition","title":"Flemish Environmental Permit Government Decree 2015, art. 12 (version from 23 February 2017): a change to the permitted operation of a classified installation or activity counts as a limited change (beperkte verandering) when it brings no significant additional risk for people or the environment and does not significantly increase nuisance; a change adding a new class 1 or 2 classification rubric, a change by addition under DABM art. 5.1.1, 12°, c), an extension of permitted installations by more than 50% and certain changes to IPPC (GPBV) installations are always deemed significant","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-permit-government-decree-2015","passageId":"p-15669fa538a338555791d202","versionId":"1283627","versionStart":"2017-02-23","quote":"De verandering van een vergund project die betrekking heeft op de vergunningsplichtige exploitatie van een ingedeelde inrichting of activiteit, wordt als een beperkte verandering beschouwd als de verandering geen betekenisvol bijkomend risico inhoudt voor de mens of het milieu en de hinder niet significant vergroot."},{"id":"e2","sourceId":"flemish-permit-government-decree-2015","passageId":"p-15669fa538a338555791d202","versionId":"1283627","versionStart":"2017-02-23","quote":"1° de verandering door wijziging en uitbreiding, waarbij de aangevraagde verandering een nieuwe indelingsrubriek met een inrichting of activiteit van de eerste of de tweede klasse omvat;\n2° de verandering door toevoeging, vermeld in artikel 5.1.1, 12°, c), van het DABM;"},{"id":"e3","sourceId":"flemish-permit-government-decree-2015","passageId":"p-15669fa538a338555791d202","versionId":"1283627","versionStart":"2017-02-23","quote":"3° de verandering die een uitbreiding van een of meer vergunde inrichtingen of activiteiten met meer dan 50% inhoudt. De procentuele stijging van 50% wordt bepaald ten opzichte van de ingedeelde inrichting of activiteit die is vergund na het doorlopen van een procedure met een openbaar onderzoek;"},{"id":"e4","sourceId":"flemish-permit-government-decree-2015","passageId":"p-15669fa538a338555791d202","versionId":"1283627","versionStart":"2017-02-23","quote":"4° de verandering van een GPBV-installatie die significante negatieve effecten heeft voor de mens of het milieu en de verandering van een GPBV-installatie die op zich voldoet aan de drempelwaarden van een indelingsrubriek die is aangeduid met de letter X in de vierde kolom van de indelingslijst."},{"id":"e5","sourceId":"flemish-permit-government-decree-2015","passageId":"p-69895b3f44ba44374f4103b1","versionId":"1406270","versionStart":"2020-10-23","quote":"a) een beperkte verandering van een ingedeelde inrichting of activiteit als vermeld in artikel 12 van dit besluit;"}],"actor":{"text":"Operator (exploitant) of a permitted classified installation or activity that changes its operation; the competent authority judging the change.","evidenceIds":["e1"]},"action":{"text":"Treats the change as a limited change when it brings no significant additional risk to people or the environment and does not significantly increase nuisance; a limited change of a classified installation falls under the simplified permit procedure (art. 11, 1°, a)).","evidenceIds":["e1","e5"]},"conditions":[{"text":"Always deemed significant (not a limited change): a change by modification and extension that adds a new classification rubric with a class 1 or class 2 installation or activity, and a change by addition as defined in DABM art. 5.1.1, 12°, c).","evidenceIds":["e2"]},{"text":"Always deemed significant: certain changes of IPPC (GPBV) installations, namely those with significant negative effects and those that on their own meet the threshold of a rubric marked X in the fourth column of the classification list.","evidenceIds":["e4"]}],"quantities":[{"text":"An extension of one or more permitted installations or activities by more than 50% is always deemed significant; the 50% is measured against the installation or activity permitted after a procedure with a public inquiry.","evidenceIds":["e3"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Flemish Government decree of 27 November 2015 implementing the Environmental Permit Decree of 25 April 2014 (SHA-256 e59bf004…); art. 12 is shown in its version from 23 February 2017. Whether that text is still the version in force on 9 December 2026, and any later amendment, was not verified.","The classification list (indelingslijst, annex 1 to VLAREM II) and DABM art. 5.1.1 were not checked; whether a given depot, workshop or site installation is classified, and in which class, was not verified.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-21afa945-f924-4a0e-a973-7eb90b86b4f2

- inputSha256: `6211537c22c061ab8566f33aa15a8374baa7f5ffd7c831777aa194eaffc7de68`
- dependencyDigests: `{}`
- passages: flemish-permit-government-decree-2015/p-387ffbe2e5bac6820dc98615 (context), flemish-permit-government-decree-2015/p-2c20d1af119d7e54a2d30c57 (cited), flemish-permit-government-decree-2015/p-1561599049d9d0fc5405ceaf (context), flemish-permit-government-decree-2015/p-e387591e5451cc6cfed60198 (cited), flemish-permit-government-decree-2015/p-3ca90a8678e074425480184e (context)

```json
{"schemaVersion":"1.1.0","id":"lk-21afa945-f924-4a0e-a973-7eb90b86b4f2","kind":"definition","title":"Omgevingsvergunningsbesluit addenda B38 and B39 (notification of attached outbuildings and subordinate dwelling units, version from 3 November 2026): stability works (stabiliteitswerken) are works on the structural elements of a construction, such as replacing roof trusses or load-bearing roof beams (except local repairs) and wholly or partly rebuilding or replacing exterior walls or load-bearing interior walls, even when the existing bricks are reused","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-permit-government-decree-2015","passageId":"p-2c20d1af119d7e54a2d30c57","versionId":"1552757","versionStart":"2026-11-03","quote":"Stabiliteitswerken zijn werken die betrekking hebben op de constructieve elementen van een constructie, zoals:\na) het vervangen van dakgebintes of dragende balken van het dak, met uitzondering van plaatselijke herstellingen,\nb) het geheel of gedeeltelijk herbouwen of vervangen van buitenmuren of dragende binnenmuren, zelfs met recuperatie van de bestaande stenen."},{"id":"e2","sourceId":"flemish-permit-government-decree-2015","passageId":"p-2c20d1af119d7e54a2d30c57","versionId":"1552757","versionStart":"2026-11-03","quote":"Heeft de melding betrekking op stabiliteitswerken?"},{"id":"e3","sourceId":"flemish-permit-government-decree-2015","passageId":"p-e387591e5451cc6cfed60198","versionId":"1552757","versionStart":"2026-11-03","quote":"Stabiliteitswerken zijn werken die betrekking hebben op de constructieve elementen van een constructie, zoals:"}],"actor":{"text":"Person notifying an attached outbuilding (B38) or a subordinate dwelling unit (B39).","evidenceIds":["e2","e3"]},"action":{"text":"States in the notification whether it concerns stability works, as described by the form.","evidenceIds":["e1","e2"]},"exceptions":[{"text":"Local repairs of roof trusses or beams are excluded from the examples.","evidenceIds":["e1"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Flemish Government decree of 27 November 2015 implementing the Environmental Permit Decree (Omgevingsvergunningsbesluit, SHA-256 e59bf004…); the quoted text is form text (application or notification form and addenda) included in that consolidation, mechanically labelled by the index, in the version dated from 3 November 2026. Whether that version is still in force on 9 December 2026, and any later amendment, was not verified.","The quoted text is part of an official form and its addenda; it states what an application or notification must contain and summarises other rules. The underlying obligations sit in the Environmental Permit Decree, VLAREM, the notification and exemption decrees and other instruments that were not checked here.","The form gives examples ('zoals') rather than a closed definition. In the archived Justel text of the notification decree of 16 July 2010 (flemish-notification-acts-decree-2010-07-16, text updated to 26 February 2026) art. 1 keeps only the definition of 'het goed', the other definitions having been removed by the Flemish Government decree of 6 February 2026 with effect from 1 March 2026, and art. 4 (attached outbuildings, the subject of addendum B38) is marked repealed from the same date, while art. 5/1 (subordinate dwelling unit, addendum B39) remains (see lk-72979cee-72b3-41bc-a522-72c4120461fc). The saved texts therefore hold no operative definition of stability works behind this form text, and the repealing decree is not archived; the VCRO was not read. Consequences of answering 'yes' (for example the need for an architect) are not stated in these passages.","Could help a renovation company label work orders that touch structural elements, as a reminder for the office; Flie should not decide whether a notification or permit is required.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","The saved Justel copy of the notification decree of 16 July 2010 (flemish-notification-acts-decree-2010-07-16, text to 26 February 2026) shows arts. 2 to 5 repealed from 1 March 2026. Addendum B38 (attached outbuildings) rests on art. 4, so the B38 notification route may no longer exist although the form still carries it; addendum B39 rests on art. 5/1, which remains. The term 'stabiliteitswerken' is also used, without a definition, in the exemption decree of 16 July 2010 (arts. 2.1 and 3.1, version from 5 September 2026)."]}
```

## lk-2ddfadb2-0573-4b76-adda-4fe084915f44

- inputSha256: `ef1b6ac16c2598b4fd8d3e31bc65cdc691ccbd36643437077ccf43533a465120`
- dependencyDigests: `{}`
- passages: flemish-permit-government-decree-2015/p-65f9fb143ed84aa3c02057bb (context), flemish-permit-government-decree-2015/p-9b3ae135b61a203066f323f7 (cited), flemish-permit-government-decree-2015/p-d76c3121494b946f84900ce7 (context), dangerous-mixtures-royal-decree-1993-01-11/p-24f469d5646dea0809b2b28c (context), dangerous-mixtures-royal-decree-1993-01-11/p-6c6f8dcdbdf738d15bd34070 (cited), dangerous-mixtures-royal-decree-1993-01-11/p-4b1d40b5cec457e51411550d (context), dangerous-mixtures-royal-decree-1993-01-11/p-1aad9c5ee7160478910e8521 (context), dangerous-mixtures-royal-decree-1993-01-11/p-adb8c976c0bc35340c762255 (cited), dangerous-mixtures-royal-decree-1993-01-11/p-b81458d13cd128fab4ef5a90 (context), reach-clp-implementation-royal-decree-2010-02-11/p-76e0128e0bb3827c8ff8d6dd (context), reach-clp-implementation-royal-decree-2010-02-11/p-510a78d6f7f6e0a6d35790d3 (cited), reach-clp-implementation-royal-decree-2010-02-11/p-3c9390a0ab5bf531d6b14aac (context), reach-clp-implementation-royal-decree-2010-02-11/p-efb2a35bff75b00bebf2845d (context), reach-clp-implementation-royal-decree-2010-02-11/p-2a1ce330c2735f9ef5900774 (cited), reach-clp-implementation-royal-decree-2010-02-11/p-e3241fdf01ea802bdc593ec2 (context), eu-clp-regulation-1272-2008/p-01117a3835d78b13debedc44 (context), eu-clp-regulation-1272-2008/p-84cb9aff4dccf35bf40ed49b (cited), eu-clp-regulation-1272-2008/p-a9868fb69f7516fdea69d605 (cited), eu-clp-regulation-1272-2008/p-999d4913b9797b9ff332b9ae (context), eu-clp-regulation-1272-2008/p-8e8b133d626665d0406ae3b0 (context), eu-clp-regulation-1272-2008/p-61cd2a31e9b52b3136954791 (cited), eu-clp-regulation-1272-2008/p-d96e06a8aeaa6bdf07a449d1 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-2ddfadb2-0573-4b76-adda-4fe084915f44","kind":"threshold","title":"Flemish Environmental Permit Government Decree 2015, art. 35, § 17 (version from 1 December 2025): the ASTRID safety commission is asked for advice, and may give it, on permit applications for publicly accessible building and infrastructure works expecting more than 150 people, works with an underground space larger than 25 m² that is publicly accessible or stores dangerous substances or preparations, and building and infrastructure works with a ground area of more than 2,500 m²","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-permit-government-decree-2015","passageId":"p-9b3ae135b61a203066f323f7","versionId":"1533853","versionStart":"2025-12-01","quote":"§ 17. De ASTRID-veiligheidscommissie, bedoeld in het koninklijk besluit van 25 juli 2008 tot vaststelling van de nadere regels voor de samenstelling en de werking van de ASTRID-veiligheidscommissie en tot precisering van de opdrachten daarvan, wordt om advies verzocht en kan advies verlenen als het voorwerp van de vergunningsaanvraag betrekking heeft op :"},{"id":"e2","sourceId":"flemish-permit-government-decree-2015","passageId":"p-9b3ae135b61a203066f323f7","versionId":"1533853","versionStart":"2025-12-01","quote":"1° voor publiek toegankelijke bouw- en infrastructuurwerken waar, omwille van de dagelijkse activiteiten of bijzondere evenementen die er plaats vinden, een toeloop van meer dan 150 mensen te verwachten valt;"},{"id":"e3","sourceId":"flemish-permit-government-decree-2015","passageId":"p-9b3ae135b61a203066f323f7","versionId":"1533853","versionStart":"2025-12-01","quote":"2° bouw- en infrastructuurwerken die beschikken over een ondergrondse ruimte, groter dan 25 m2, die voor het publiek toegankelijk is of waarin gevaarlijke stoffen of preparaten in de zin van artikel 1, § 2, van het koninklijk besluit van 11 januari 1993 tot regeling van de indeling, de verpakking en het kenmerken van gevaarlijke mengsels met het oog op het op de markt brengen of het gebruik ervan opgeslagen zijn;"},{"id":"e4","sourceId":"flemish-permit-government-decree-2015","passageId":"p-9b3ae135b61a203066f323f7","versionId":"1533853","versionStart":"2025-12-01","quote":"3° bouw- en infrastructuurwerken die al dan niet toegankelijk zijn voor het publiek waarvan de grondoppervlakte meer dan 2.500 m2 bedraagt."},{"id":"e5","sourceId":"dangerous-mixtures-royal-decree-1993-01-11","passageId":"p-6c6f8dcdbdf738d15bd34070","quote":"(NOTA : opgeheven bij KB 2010-02-11/11, art. 27, 012; Inwerkingtreding : 01-06-2015)"},{"id":"e6","sourceId":"dangerous-mixtures-royal-decree-1993-01-11","passageId":"p-adb8c976c0bc35340c762255","quote":"2. \" Gevaarlijk \" in de zin van dit besluit zijn de volgende stoffen en [3 mengsels]3 :"},{"id":"e7","sourceId":"reach-clp-implementation-royal-decree-2010-02-11","passageId":"p-510a78d6f7f6e0a6d35790d3","quote":"Art. 27. Hetzelfde besluit wordt opgeheven op 1 juni 2015."},{"id":"e8","sourceId":"reach-clp-implementation-royal-decree-2010-02-11","passageId":"p-2a1ce330c2735f9ef5900774","quote":"Dit besluit heeft als doel de implementatie in Belgisch recht van de artikelen 31, 139 en 140 van de Verordening (EG) nr. 1907/2006"},{"id":"e9","sourceId":"reach-clp-implementation-royal-decree-2010-02-11","passageId":"p-2a1ce330c2735f9ef5900774","quote":"en van de artikelen 45, 55, 56 en 60 van de Verordening (EG) nr. 1272/2008"},{"id":"e10","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-84cb9aff4dccf35bf40ed49b","quote":"Richtlijn 67/548/EEG en Richtlijn 1999/45/EG worden met ingang van 1 juni 2015 ingetrokken."},{"id":"e11","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-a9868fb69f7516fdea69d605","quote":"Tot 1 juni 2015 worden mengsels ingedeeld, geëtiketteerd en verpakt overeenkomstig Richtlijn 1999/45/EG."},{"id":"e12","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-61cd2a31e9b52b3136954791","quote":"Een stof of mengsel waarvoor de criteria voor fysische gevaren, gezondheidsgevaren of milieugevaren van de delen 2 tot en met 5 van bijlage I vervuld zijn, is gevaarlijk"}],"actor":{"text":"The ASTRID safety commission referred to in the royal decree of 25 July 2008, as advisory body in the environmental permit procedure.","evidenceIds":["e1"]},"action":{"text":"Is asked for advice and may give advice on permit applications for the listed building and infrastructure works.","evidenceIds":["e1"]},"conditions":[{"text":"The \"dangerous substances or preparations within the meaning of art. 1, § 2\" of the royal decree of 11 January 1993 are the substances and mixtures that article lists as dangerous (explosive, oxidising, flammable, toxic, harmful, corrosive, irritant, sensitising, carcinogenic, mutagenic, toxic for reproduction and dangerous for the environment). That royal decree was repealed with effect from 1 June 2015, so § 17 refers to a repealed text.","evidenceIds":["e5","e6"]},{"text":"The repeal is art. 27 of the royal decree of 11 February 2010, which by its art. 1 implements articles of Regulations (EC) No 1907/2006 (REACH) and No 1272/2008 (CLP) and puts no Belgian classification list in place of the 1993 decree. The CLP Regulation repealed Directive 1999/45/EC from 1 June 2015, after which mixtures are no longer classified under that directive, and its art. 3 calls a substance or mixture that meets the criteria of annex I, parts 2 to 5, hazardous. No saved text says that § 17 now refers to the CLP classification.","evidenceIds":["e7","e8","e9","e10","e11","e12"]}],"quantities":[{"text":"Publicly accessible building or infrastructure works with an expected influx of more than 150 people (daily activities or special events).","evidenceIds":["e2"]},{"text":"Works with an underground space larger than 25 m² that is publicly accessible or stores dangerous substances or preparations.","evidenceIds":["e3"]},{"text":"Building or infrastructure works with a ground area of more than 2,500 m², publicly accessible or not.","evidenceIds":["e4"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Flemish Government decree of 27 November 2015 implementing the Environmental Permit Decree of 25 April 2014 (SHA-256 e59bf004…); art. 35 is shown in its version from 1 December 2025. Whether that text is still the version in force on 9 December 2026, and any later amendment, was not verified.","What the ASTRID commission may require (for example indoor radio coverage) is not stated in this paragraph and was not checked; the royal decrees referred to were not read.","The royal decree of 11 January 1993 was read in its last Justel consolidation (dangerous-mixtures-royal-decree-1993-01-11, updated to 3 April 2014), which notes its repeal by the royal decree of 11 February 2010, art. 27, from 1 June 2015. The repealing royal decree (reach-clp-implementation-royal-decree-2010-02-11, Justel, all 30 articles read) and the CLP Regulation (eu-clp-regulation-1272-2008, consolidated to 1 July 2026, arts. 3, 60 and 61 read) are archived. Justel names the repealing decree only; no Belgian successor to the 1993 classification was found. Reading § 17 as a reference to the CLP hazard classes would be an interpretation that no saved text states, so how § 17 reads after the repeal stays open; it binds an advisory body and changes nothing in Flie's behaviour.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-42f2777e-5ba6-4cf9-9f10-04007ccf4769

- inputSha256: `a5452bcdd82a4955ae38eae6b497b1ab97bfa7f174053f08863137c5525b0c41`
- dependencyDigests: `{}`
- passages: flemish-single-desk-premiums-decree-2022-02-04/p-964338148644d1b38ef50ff6 (context), flemish-single-desk-premiums-decree-2022-02-04/p-6f4848c2cc4d55170fd4bb4f (cited), flemish-single-desk-premiums-decree-2022-02-04/p-37b28655a808fcbd443e7d0f (cited), flemish-single-desk-premiums-decree-2022-02-04/p-ac52bfad5e28fefa8e518381 (cited), flemish-single-desk-premiums-decree-2022-02-04/p-9d167620e95f83a986da6e62 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-42f2777e-5ba6-4cf9-9f10-04007ccf4769","kind":"obligation","title":"Flemish single-desk premiums decree of 4 February 2022, arts. 1-3: a single desk is set up for requesting, handling and paying the Flemish renovation allowance (Housing Code decision Book 5, Part 5, Title 3, ch. 1) and the energy premiums of Energy Decision art. 6.4.1/6; Wonen in Vlaanderen and VEKA handle the requests, the electricity distribution system operators pay and recover; a request is filed electronically and contains among others a detailed list of the works, copies of the invoices and a certificate from the contractor on the works carried out; on request the applicant shows the approved plans and the planning permit dated before the works started","jurisdiction":"BE-VLG","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-6f4848c2cc4d55170fd4bb4f","quote":"wordt een uniek loket opgericht om de aanvraag, de behandeling, de verwerking en de uitbetaling te faciliteren van de volgende premies of tegemoetkomingen:"},{"id":"e2","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-37b28655a808fcbd443e7d0f","quote":"De elektriciteitsdistributienetbeheerders of hun werkmaatschappij staan in voor de uitbetaling van de tegemoetkomingen en de premies, vermeld in artikel 1, in het kader van het unieke loket."},{"id":"e3","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-ac52bfad5e28fefa8e518381","quote":"De aanvragen, vermeld in artikel 1, kunnen bij het unieke loket worden ingediend vanaf [1 1 september 2025]1. Hiervoor stelt het unieke loket een elektronisch formulier ter beschikking."},{"id":"e4","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-ac52bfad5e28fefa8e518381","quote":"2� een gedetailleerde opsomming van de uitgevoerde werkzaamheden;\n3� een kopie van de facturen die betrekking hebben op de in aanmerking komende investeringskosten;\n4� een attest van de aannemer over de uitgevoerde werkzaamheden;"},{"id":"e5","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-ac52bfad5e28fefa8e518381","quote":"De aanvrager legt op eenvoudig verzoek van het unieke loket een kopie van de goedgekeurde plannen en de stedenbouwkundige vergunning, die dateren van voor de aanvang van de werkzaamheden, voor aan het unieke loket."},{"id":"e6","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-ac52bfad5e28fefa8e518381","quote":"De aanvrager legt op eenvoudig verzoek van het unieke loket aanvullende bewijsstukken voor om de uitvoering van de werkzaamheden te staven en de voorwaarden van de tegemoetkoming na te gaan."},{"id":"e7","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-37b28655a808fcbd443e7d0f","quote":"Het intern verzelfstandigd agentschap zonder rechtspersoonlijkheid [1 Wonen in Vlaanderen"}],"actor":{"text":"The applicant for a Flemish renovation allowance or energy premium (resident, landlord or investor).","evidenceIds":["e3"]},"action":{"text":"Files the request electronically through the single desk with the listed documents, including the contractor's certificate on the works carried out.","evidenceIds":["e3","e4"]},"conditions":[{"text":"Wonen in Vlaanderen (and VEKA) handle the requests; the distribution system operators pay out and recover.","evidenceIds":["e1","e2","e7"]},{"text":"On simple request the applicant shows the approved plans and planning permit dated before the works, and further evidence of the works.","evidenceIds":["e5","e6"]}],"timing":[{"text":"The archived consolidated text says requests can be filed from 1 September 2025, a date inserted by BVR 2025-05-23/10; the original start date was not read.","evidenceIds":["e3"]}],"limitations":["Source: Flemish Government decree of 4 February 2022 establishing a single desk for certain housing and energy premiums and amending the Energy Decision of 19 November 2010 and the Decision Flemish Housing Code 2021 (Belgian Official Journal 6 May 2022, no. 2022020665), archived consolidated text updated to 20 June 2025 (SHA-256 45e5fcbe…). The extraction replaces symbols such as § and ° with U+FFFD.","Most articles of this decree replace or insert articles of the Energy Decision of 19 November 2010 or the Decision Flemish Housing Code 2021 as they read in 2022; the current consolidated versions of those decisions were not read, so the amounts, dates and conditions may since have been changed, closed or replaced (for example by the later 'Mijn VerbouwPremie' rules). Treat this as the 2022 wording, not as the rule in force today.","The premium is requested by the investor or resident, not by the contractor; a construction company's role is to issue compliant invoices and certificates. Flie should not compute or claim premium eligibility for a client.","For a contractor, the practical point is that clients will ask for a certificate on the works carried out, in a form approved by the agencies (art. 3, last paragraph, not quoted); the form itself was not read.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-4d4b032b-5974-42d5-acf8-3308a46ce843

- inputSha256: `29f1a48f5ae0f1e5a80443943b1358d8b7de7c3bcffa67458bea8e0080636b14`
- dependencyDigests: `{}`
- passages: flemish-sewage-plant-discharge-decree-2014/p-29361e8d12a648e6f96c6f0a (context), flemish-sewage-plant-discharge-decree-2014/p-c19928d3461a2b074766f8d5 (cited), flemish-sewage-plant-discharge-decree-2014/p-e9b2d9d0210027c2d8f09d24 (context), flemish-sewage-plant-discharge-decree-2014/p-f156aafd38e30bb521f919cc (context), flemish-sewage-plant-discharge-decree-2014/p-022a43be5b3b959dfcef0457 (cited), flemish-sewage-plant-discharge-decree-2014/p-8c09f0add4ebabaaf3d0438d (context), flemish-sewage-plant-discharge-decree-2014/p-30714ca56bbea108fc0ca32f (context), flemish-sewage-plant-discharge-decree-2014/p-372b3947e7a60414a5d54bf8 (cited), flemish-sewage-plant-discharge-decree-2014/p-c194e50f0fa976b713d6fec6 (context), flemish-sewage-plant-discharge-decree-2014/p-53f2b9264b03920873ed8ea5 (context), flemish-sewage-plant-discharge-decree-2014/p-eafafcd57f1d64287f5463ef (cited), flemish-sewage-plant-discharge-decree-2014/p-bd6e5be734238273df198db7 (context), flemish-sewage-plant-discharge-decree-2014/p-e37d94f053dd73f3715687cc (cited), flemish-sewage-plant-discharge-decree-2014/p-8fcc48ad5361f301107abd27 (context), flemish-sewage-plant-discharge-decree-2014/p-5ee8901224f57ad2248b262d (context), flemish-sewage-plant-discharge-decree-2014/p-2329699ea5fd59e361793797 (cited), flemish-sewage-plant-discharge-decree-2014/p-3c46348ad5024d74adaee818 (context), flemish-integral-water-policy-decree-2018-codified/p-3b84570554dbd2835884b4b0 (context), flemish-integral-water-policy-decree-2018-codified/p-638b4e6340bf9254e701d353 (cited), flemish-integral-water-policy-decree-2018-codified/p-e00d013f49a9c02a4fff279b (cited), flemish-integral-water-policy-decree-2018-codified/p-1d07296aa7072abb39b834fb (cited), flemish-integral-water-policy-decree-2018-codified/p-1c113466c7756898300f6c66 (context), flemish-vlarem-ii-1995/p-d39c921b1966fad187a5c447 (context), flemish-vlarem-ii-1995/p-284b0a5087c1acc8ee9a0d63 (cited), flemish-vlarem-ii-1995/p-052c41a519fa0dac1bcb47a5 (context), flemish-vlarem-ii-1995/p-2d44f5903010f804aab1e814 (context), flemish-vlarem-ii-1995/p-3fafaac3c3276ca2d8722b8b (cited), flemish-vlarem-ii-1995/p-de0cff12491d34fb83946353 (context), flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03/p-7fc0aeceae4d5d3fa56e8cda (context), flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03/p-616080d736b9a0de54f47319 (cited), flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03/p-c71c1ef07d662b2559e980e2 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-4d4b032b-5974-42d5-acf8-3308a46ce843","kind":"obligation","title":"Site dewatering onto a public sewage treatment plant: under art. 2.6.2.1 of the integral water policy decree (codified 2018) the Vennootschap (nv Aquafin) concludes a sanitation contract with the operator at the operator's request or where the permit requires one, covering non-household waste water from dewatering ('bronbemaling') discharged into a public sewer connected to an operational treatment plant, for a period fixed in advance; under the Flemish government decree of 21 February 2014, arts. 1, 6, 9, 10, 22 and 25, a standard contract is available for dewatering, and the dewatering contract includes how the fee is calculated and contains a timetable agreed before the discharge; the start and end dates may be indicative, and the operator informs Aquafin of the actual start and end of the discharge at the latest 48 hours after each; the contract is void if the discharge starts without a valid timetable; the application must include the operator's details, the location, estimated flow, make and serial number of the flow meters, start and end dates and the acknowledgement of the dewatering notification, and the operator signs the contract proposal within 28 days on pain of nullity","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-sewage-plant-discharge-decree-2014","passageId":"p-c19928d3461a2b074766f8d5","versionId":"1380028","versionStart":"2019-01-01","quote":"18° de bronbemaling: bemaling die technisch noodzakelijk is voor de verwezenlijking van bouwkundige werken of de aanleg van openbare nutsvoorzieningen als vermeld in subrubriek 53.2 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e2","sourceId":"flemish-sewage-plant-discharge-decree-2014","passageId":"p-022a43be5b3b959dfcef0457","versionId":"1237944","versionStart":"2014-04-19","quote":"Er zijn minstens typecontracten beschikbaar voor permanente lozingen, tijdelijke lozingen en bronbemalingen."},{"id":"e3","sourceId":"flemish-sewage-plant-discharge-decree-2014","passageId":"p-372b3947e7a60414a5d54bf8","versionId":"1380030","versionStart":"2019-01-01","quote":"In geval van een bronbemaling bevat het saneringscontract de berekeningswijze van de vergoeding V, vermeld in artikel 2.6.2.1, § 3, van het decreet van 18 juli 2003."},{"id":"e4","sourceId":"flemish-sewage-plant-discharge-decree-2014","passageId":"p-eafafcd57f1d64287f5463ef","versionId":"1237948","versionStart":"2014-04-19","quote":"In geval van een lozing ten gevolge van een bronbemaling kan de begin- en einddatum indicatief aangegeven worden, waarbij de exploitant uiterlijk 48 uur na respectievelijk de start ende beëindiging van de lozing de nv Aquafin op de hoogte brengt van de werkelijke begin- en einddatum."},{"id":"e5","sourceId":"flemish-sewage-plant-discharge-decree-2014","passageId":"p-eafafcd57f1d64287f5463ef","versionId":"1237948","versionStart":"2014-04-19","quote":"Het tijdschema wordt in elk geval voorafgaand aan de lozing in overleg tussen de nv Aquafin en de exploitant opgesteld."},{"id":"e6","sourceId":"flemish-sewage-plant-discharge-decree-2014","passageId":"p-eafafcd57f1d64287f5463ef","versionId":"1237948","versionStart":"2014-04-19","quote":"Het saneringscontract is van rechtswege nietig als de lozing aangevat wordt zonder een geldig tijdschema. In elk geval blijft de verbrekingsvergoeding verschuldigd."},{"id":"e7","sourceId":"flemish-sewage-plant-discharge-decree-2014","passageId":"p-e37d94f053dd73f3715687cc","versionId":"1380032","versionStart":"2019-01-01","quote":"De exploitant richt een aanvraag om een saneringscontract te sluiten aan de nv Aquafin."},{"id":"e8","sourceId":"flemish-sewage-plant-discharge-decree-2014","passageId":"p-e37d94f053dd73f3715687cc","versionId":"1380032","versionStart":"2019-01-01","quote":"In geval van een bronbemaling worden minstens de volgende documenten of gegevens bij de aanvraag gevoegd:\n1° de naam, het adres, het telefoonnummer en, in voorkomend geval, de btw-gegevens van de (maatschappelijke zetel van de) exploitant;\n2° de locatie, het geschatte debiet, het merk- en serienummer van de debietmeters;\n3° de start- en einddatum van de bronbemaling;\n4° de aktename van de melding van de bronbemaling."},{"id":"e9","sourceId":"flemish-sewage-plant-discharge-decree-2014","passageId":"p-2329699ea5fd59e361793797","versionId":"1237963","versionStart":"2014-04-19","quote":"Uiterlijk achtentwintigdagen na de ontvangst van het contractvoorstel, vermeld in artikel 23, tweede lid, en in artikel 24, tweede en vierde lid, ondertekent de exploitant het contractvoorstel en legt het ondertekende saneringscontract voor aan de nv Aquafin via een kennisgeving, op straffe van nietigheid."},{"id":"e10","sourceId":"flemish-integral-water-policy-decree-2018-codified","passageId":"p-638b4e6340bf9254e701d353","versionStart":"2023-01-23","quote":"De Vennootschap sluit in het kader van de aan haar toevertrouwde taken, vermeld in artikel 2.6.1.1.1., §2, en onder toezicht van de Vlaamse Milieumaatschappij, een saneringscontract met de exploitant op vraag van de exploitant zelf of wanneer dit als bijzondere voorwaarde in haar lozings- of omgevingsvergunning werd opgenomen en de exploitant aldus verplicht is een saneringscontract te sluiten."},{"id":"e11","sourceId":"flemish-integral-water-policy-decree-2018-codified","passageId":"p-638b4e6340bf9254e701d353","versionStart":"2023-01-23","quote":"Het saneringscontract heeft betrekking op de sanering van het geloosde afvalwater dat afkomstig is uit de normale bedrijfsactiviteiten, vermeld in de omgevings- of lozingsvergunning of dat afkomstig is uit een bronbemaling waarvoor een schriftelijke toelating van de Vennootschap verkregen werd overeenkomstig artikel 5.53.6.1.1, §2, van titel II van het Vlarem."},{"id":"e12","sourceId":"flemish-integral-water-policy-decree-2018-codified","passageId":"p-638b4e6340bf9254e701d353","versionStart":"2023-01-23","quote":"De lozing kan permanent of tijdelijk van aard zijn, maar vindt steeds plaats gedurende een op voorhand vastgelegde periode en is niet het gevolg van een calamiteit als vermeld in artikel 2.6.2.2., §1, tweede lid."},{"id":"e13","sourceId":"flemish-integral-water-policy-decree-2018-codified","passageId":"p-e00d013f49a9c02a4fff279b","versionStart":"2023-01-23","quote":"§2. Het afvalwater dat het voorwerp uitmaakt van dit saneringscontract:\n1° is niet afkomstig uit huishoudelijke activiteiten."},{"id":"e14","sourceId":"flemish-integral-water-policy-decree-2018-codified","passageId":"p-e00d013f49a9c02a4fff279b","versionStart":"2023-01-23","quote":"2° en wordt geloosd in:\na) een openbare riolering aangesloten op een operationele openbare rioolwaterzuiveringsinstallatie;\nb) een operationele openbare rioolwaterzuiveringsinstallatie via een bestaande privaatrechtelijke of ten laste van de vergunde exploitant aan de Vennootschap voor uitvoering opgedragen toevoerleiding;"},{"id":"e15","sourceId":"flemish-integral-water-policy-decree-2018-codified","passageId":"p-e00d013f49a9c02a4fff279b","versionStart":"2023-01-23","quote":"3° en maakt het voorwerp uit van een omgevings- of lozingsvergunning of een schriftelijke toelating van de Vennootschap voor het lozen van water afkomstig van een bronbemaling overeenkomstig artikel 5.53.6.1.1, §2, van titel II van het Vlarem."},{"id":"e16","sourceId":"flemish-integral-water-policy-decree-2018-codified","passageId":"p-1d07296aa7072abb39b834fb","versionStart":"2023-01-23","quote":"2° de meldingsprocedure voor de lozing;\n3° een tijdschema van de geplande lozing en de vuilvrachten die conform de vergunning verwerkt kunnen worden;\n4° voor lozingen ten gevolge van een bronbemaling de wijze waarop de vergoeding V berekend wordt."},{"id":"e17","sourceId":"flemish-vlarem-ii-1995","passageId":"p-284b0a5087c1acc8ee9a0d63","versionStart":"2025-04-08","quote":"De bepalingen van deze onderafdeling zijn van toepassing op de activiteiten, vermeld in subrubriek 53.2 van de indelingslijst."},{"id":"e18","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3fafaac3c3276ca2d8722b8b","versionStart":"2025-04-08","quote":"Volumes groter dan 10 m³ per uur mogen alleen geloosd worden in een openbare riolering die is aangesloten op een rioolwaterzuiveringsinstallatie, na de uitdrukkelijke toelating van de exploitant van die installatie."},{"id":"e19","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-616080d736b9a0de54f47319","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"53.2. | bemaling die technisch noodzakelijk is voor de verwezenlijking van werken of de aanleg van nutsvoorzieningen, allebei met inbegrip van het weer in de ondergrond brengen van bemalingswater en het nuttige gebruik tot maximaal 5000 m³ bemalingswater per jaar:\n53.2. | 1° | | met een netto opgepompt volume per IIOA van maximaal 30.000 m3 | | | | | 3"},{"id":"e20","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-616080d736b9a0de54f47319","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"53.2. | 2° | | met een netto opgepompt volume per IIOA van meer dan 30.000 m3 en maximaal 180.000 m³, en\n53.2. | 2° | | a) | | | | de verlaging van het grondwaterpeil wordt beperkt tot maximaal vier meter onder het maaiveld, en\n53.2. | 2° | | | | | | 1° het netto opgepompt volume per dag bedraagt maximaal 1000 m³; | 3\n53.2. | 2° | | | | | | 2° het netto opgepompt volume per dag bedraagt meer dan 1000 m³; | 2 | W, T | N\n53.2. | 2° | | b) | | | | de verlaging van het grondwaterpeil bedraagt minstens voor een deel van de bemaling meer dan vier meter onder het maaiveld | 2 | W, T | N\n| 3° | | met een netto opgepompt volume per IIOA van meer dan 180.000 m³ | | | | | 1 | W, T | N"},{"id":"e21","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-616080d736b9a0de54f47319","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"De hierna vermelde inrichtingen die buiten beschermingszone type III liggen zijn niet ingedeeld:"},{"id":"e22","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-616080d736b9a0de54f47319","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"d. een bemaling die technisch noodzakelijk is voor de volledige verwezenlijking van werken of de aanleg van nutsvoorzieningen, of die uitgevoerd wordt in het kader van een archeologisch vooronderzoek als vermeld in en conform het Onroerenderfgoeddecreet van 12 juli 2013, met inbegrip van het opnieuw in de ondergrond brengen van bemalingswater, met een opgepompt debiet van minder dan 1000 m³ per dag en minder dan 10.000 m³ per jaar en een verlaging van het grondwaterpeil tot maximaal vier meter onder het maaiveld gedurende een periode van maximaal veertien dagen na de opstart van de bemaling."}],"actor":{"text":"The operator ('exploitant') of site dewatering for building or utility works whose water is discharged onto a public sewage treatment plant under a sanitation contract with nv Aquafin (the 'Vennootschap'), which concludes the contract under the supervision of the Flemish Environment Agency (VMM).","evidenceIds":["e1","e7","e10"]},"action":{"text":"Applies to Aquafin with the listed documents, agrees the timetable before the discharge, signs the contract proposal in time and reports the actual start and end of the discharge within 48 hours of each.","evidenceIds":["e7","e8","e5","e9","e4"]},"conditions":[{"text":"A sanitation contract is concluded at the operator's own request, or because the discharge or environmental permit imposes it as a special condition. It covers waste water from normal business activities named in the permit, or from dewatering for which the Vennootschap gave written consent under VLAREM II art. 5.53.6.1.1, § 2; the discharge may be permanent or temporary but always takes place during a period fixed in advance and is not the result of a calamity.","evidenceIds":["e10","e11","e12"]},{"text":"The contracted waste water is not from household activities, is discharged into a public sewer connected to an operational public treatment plant (or directly into such a plant through a supply pipe, or into a sewer whose connection is planned in the zoning plan), and is covered by a permit or by the Vennootschap's written consent for discharging dewatering water. The contract contains at least the notification procedure for the discharge, a timetable of the planned discharge and, for dewatering, how the fee V is calculated.","evidenceIds":["e13","e14","e15","e16"]},{"text":"'Bronbemaling' is dewatering technically needed to carry out building works or to lay public utilities, as in sub-rubric 53.2 of the classification list; standard contracts exist for it, and its contract includes how the fee V is calculated.","evidenceIds":["e1","e2","e3"]},{"text":"The application contains at least: name, address, telephone number and, where applicable, VAT details of the operator; location, estimated flow and make and serial number of the flow meters; start and end date; the acknowledgement of the dewatering notification.","evidenceIds":["e8"]},{"text":"In VLAREM II as it reads since 8 April 2025, subsection 5.53.6.1 applies to sub-rubric 53.2 dewatering, and dewatering water above 10 m³ per hour may be discharged into a public sewer connected to a treatment plant only with the express consent of that plant's operator.","evidenceIds":["e17","e18"]}],"exceptions":[{"text":"None stated, but the contract is void by law if the discharge starts without a valid timetable; the termination fee remains due.","evidenceIds":["e6"]}],"timing":[{"text":"The timetable is drawn up with Aquafin before the discharge; for dewatering the start and end dates may be indicative, and Aquafin is told the actual start and end at the latest 48 hours after each.","evidenceIds":["e4","e5"]},{"text":"The operator signs the contract proposal and returns it to Aquafin within 28 days of receiving it, on pain of nullity.","evidenceIds":["e9"]}],"quantities":[{"text":"Sub-rubric 53.2 (annex 1, version from 3 November 2026, Codex article version 1553171): a net pumped volume per IIOA of at most 30,000 m³ is class 3 (notification); more than 30,000 up to 180,000 m³ is class 3 where the water table is lowered to at most 4 m below ground level and at most 1,000 m³ a day is pumped, otherwise class 2; more than 180,000 m³ is class 1. Outside protection zone type III, dewatering technically needed for works or utilities of less than 1,000 m³ a day and less than 10,000 m³ a year, lowering the water table to at most 4 m below ground level during at most 14 days after the start, is not classified.","evidenceIds":["e19","e20","e21","e22"]}],"limitations":["Phase-2 follow-up of research batch P1-077 (rb-b40045c2fd9392c3225dc356), 9 December 2026, written from texts archived after the batch's first pass; see docs/legal-knowledge/research-results/p1-077.md.","Source: flemish-sewage-plant-discharge-decree-2014 (Codex Vlaanderen WetgevingDocument 1023994, numac 2014035342), archived from Codex on 9 December 2026. Codex shows arts. 6, 10 and 25 in versions from 19 April 2014 and arts. 1, 9 and 22 in versions from 1 January 2019, with no future version. A consolidation is not the Official Gazette: the Gazette texts were not read. Art. 2.6.2.1 of the integral water policy decree is quoted from flemish-integral-water-policy-decree-2018-codified (Codex Vlaanderen WetgevingDocument 1030008, the decree of 18 July 2003 as coordinated on 15 June 2018, numac 201815130), in its version from 23 January 2023 with no end date when saved on 10 December 2026; this too is a consolidation. VLAREM II arts. 5.53.6.1.1 and 5.53.6.1.3 are quoted from flemish-vlarem-ii-1995 (versions from 8 April 2025) and rubric 53 from flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03 (version from 3 November 2026 to 25 September 2027). The industrial emissions decree of 1 October 2026 (art. 41, 198° to 200°) changed in rubric 53 only sub-rubric 53.3 (a cross-reference), 53.9 (repealed) and 53.11 (column 6), not the exceptions or sub-rubric 53.2; the next version, from 26 September 2027 (flemish-vlarem-ii-annex-1-rubrics-46-56-2027-09-26), changes only sub-rubric 53.3 and leaves the rubric 53 exceptions and sub-rubric 53.2 quoted here word for word the same.","Cross-reference conflict, unsettled (documentation only). Art. 2.6.2.1 §§ 1 and 2 (version from 23 January 2023) tie the dewatering contract to a written consent of the Vennootschap given 'overeenkomstig artikel 5.53.6.1.1, §2' of VLAREM II. Since 8 April 2025 art. 5.53.6.1.1 has a single paragraph, the scope sentence, and no § 2; the consent rule now in VLAREM II is art. 5.53.6.1.3, § 5, second subparagraph, which requires the express consent of the treatment plant's operator for more than 10 m³ per hour discharged into a public sewer connected to a treatment plant. Reading A: the decree's reference is to be read as pointing to that successor rule, so a dewatering contract covers water discharged with the plant operator's consent (in practice above 10 m³ per hour). Reading B: the reference points to a paragraph that no longer exists, so for dewatering the contract rests only on the operator's request or a permit condition (§ 1, first subparagraph) and the permit route of § 2, 3°. The saved texts do not settle which applies, and the wording of no earlier version of art. 5.53.6.1.1 is archived: the saved decree of 23 December 2011 (flemish-environment-technical-update-decree-2011-12-23, art. 136, passage p-7dbbf3ce0b9ecd5981b701fa) repeals § 1 of that article from 31 March 2012, which shows that the article then had more than one paragraph but not what § 2 said; neither reading is chosen here. It is documentation only because no Flie behaviour depends on it: the contract reference and the 48-hour reminder are office data. Which dewatering discharges need a contract in practice is for the company to confirm with Aquafin. The dewatering notification itself (rubric 53.2) and the general dewatering discharge rules of VLAREM II (see lk-5875fe4f and lk-c6609597) are separate. The acknowledgement of the notification required by art. 22 exists only for class 3 dewatering; for class 2 or 1 dewatering there is a permit instead, and dewatering not classified under exception d. has neither; what such an application includes instead is not stated in the passages. Who is the 'exploitant' of site dewatering (the contractor, the developer or the client) is not settled by the passages.","Art. 10 reads 'de start ende beëindiging' (sic); the quote keeps the source spelling. The 48-hour period is counted from the actual start and the actual end; calendar or working hours are not specified.","For Flie: a site with dewatering could carry, as office data, the contract reference and a reminder to report the actual start and end to Aquafin within 48 hours, off by default under Company choices; Flie must not send the report or claim it was made unless the company records it.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-8a055ea1-2ee8-48ae-8c96-f060c69b3ba8

- inputSha256: `8734073521e3af2c4ba9b95f01eac4a7c15eea470277bbe770aae648136c0c8c`
- dependencyDigests: `{}`
- passages: flemish-permit-government-decree-2015/p-2049b53d8cd3f5477dfc1d31 (context), flemish-permit-government-decree-2015/p-05e9afb5583136f27dcc912b (cited), flemish-permit-government-decree-2015/p-550ecbbf195299025ac43477 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-8a055ea1-2ee8-48ae-8c96-f060c69b3ba8","kind":"obligation","title":"Omgevingsvergunningsbesluit addendum B25 (rainwater and surface water, version from 1 December 2025): an application or notification states whether the project lies in a flood-prone area and how that is taken into account, and whether it concerns works in a watercourse bed without authorisation or within the five-metre easement zone along an unnavigable watercourse; detailed plans are then added to obtain the watercourse manager's authorisation or advice, and under the notification procedure no authorisation can be obtained, so a separate request to the watercourse manager is needed","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-permit-government-decree-2015","passageId":"p-05e9afb5583136f27dcc912b","versionId":"1534814","versionStart":"2025-12-01","quote":"1 Ligt het project in een overstromingsgevoelig gebied?\nU kunt dit nagaan op www.waterinfo.be/informatieplicht.\nja. Motiveer op welke wijze daarmee rekening is gehouden.\nMogelijke maatregelen zijn overstromingsveilig bouwen en het gebruiken van aangepaste machines en opslaglocaties."},{"id":"e2","sourceId":"flemish-permit-government-decree-2015","passageId":"p-05e9afb5583136f27dcc912b","versionId":"1534814","versionStart":"2025-12-01","quote":"2 Heeft de aanvraag betrekking op werken aan de bedding van de waterloop waarvoor nog geen machtiging is verkregen of op werken binnen de vijf meter erfdienstbaarheidszone langs een onbevaarbare waterloop?"},{"id":"e3","sourceId":"flemish-permit-government-decree-2015","passageId":"p-05e9afb5583136f27dcc912b","versionId":"1534814","versionStart":"2025-12-01","quote":"ja. Voeg bij dit formulier detailplannen van de werken om de noodzakelijke machtiging of het advies van de waterloopbeheerder te verkrijgen. U kan geen machtiging verkrijgen als de meldingsprocedure wordt gevolgd. In dat geval dient u bijkomend een aparte vraag tot machtiging te stellen aan de waterloopbeheerder."}],"actor":{"text":"Applicant or notifier of urban-development works or a classified activity near a watercourse or in a flood-prone area.","evidenceIds":["e1","e2"]},"action":{"text":"States the flood-prone status with the measures taken, and for works in a watercourse bed or within 5 m of an unnavigable watercourse adds detailed plans for the watercourse manager's authorisation or advice.","evidenceIds":["e1","e3"]},"conditions":[{"text":"Works in the bed of a watercourse without authorisation yet, or within the 5 m easement zone along an unnavigable watercourse.","evidenceIds":["e2"]},{"text":"The form adds that no authorisation can be obtained when the notification procedure is followed; a separate request for authorisation must then be made to the watercourse manager.","evidenceIds":["e3"]}],"quantities":[{"text":"5 m easement zone along unnavigable watercourses.","evidenceIds":["e2"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Flemish Government decree of 27 November 2015 implementing the Environmental Permit Decree (Omgevingsvergunningsbesluit, SHA-256 e59bf004…); the quoted text is form text (application or notification form and addenda) included in that consolidation, mechanically labelled by the index, in the version dated from 1 December 2025. Whether that version is still in force on 9 December 2026, and any later amendment, was not verified.","The quoted text is part of an official form and its addenda; it states what an application or notification must contain and summarises other rules. The underlying obligations sit in the Environmental Permit Decree, VLAREM, the notification and exemption decrees and other instruments that were not checked here.","The Act of 28 December 1967 on unnavigable watercourses is archived (flemish-unnavigable-watercourses-act-1967-12-28) and was read in part, not quoted: art. 12, § 1 (version from 20 July 2024) requires persons other than the competent water manager to obtain the water manager's authorisation before carrying out works on, over or under the watercourse, and a favourable advice of the water manager on an application for an environmental permit for urban-planning works or parcelling counts as authorisation if its conditions are imposed in the permit; art. 17 (version from 29 June 2019) refers to a strip of five metres from the end of the bank zone within which no compensation is due for passage and for depositing cuttings and harmless dredgings. Whether the form's 'five-metre easement zone' rests on art. 17 or on other provisions (including the Water Code) was not established.","For Flie, a site flag 'works within 5 m of a watercourse' could remind the office to check that the client holds the authorisation; Flie must not treat that flag as proof that one exists.","LR5 improvement 2026-12-23: the notification-procedure statement moved from exceptions to conditions, as it adds a separate request rather than excepting the duty (finding of claude-w25-rev-a), and the limitation on the 1967 Act now says what its arts. 12 and 17 provide (finding of claude-w25-rev-b). The record still joins two form questions with different triggers (flood-prone area; watercourse works); the split proposed by claude-w25-rev-b was not made in this improvement.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-b3170017-b064-48d7-94f1-e17330faafda

- inputSha256: `9a714c2cd18520393d80a6c4a75ca251a90eda030a368b975f6330c7edf9f583`
- dependencyDigests: `{}`
- passages: flemish-rainwater-decree-2023/p-0b10f6680b331fa6ea4ad361 (context), flemish-rainwater-decree-2023/p-4dc82e955b7e7db11736821e (cited), flemish-rainwater-decree-2023/p-8faf2910091eda98ca68b45c (cited), flemish-rainwater-decree-2023/p-2b787a53633803d64dc26bf8 (context), flemish-rainwater-decree-2023/p-ed6c05103523fcca6b93f65d (cited), flemish-rainwater-decree-2023/p-857b0d04ecf6d4978f69fcaa (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b3170017-b064-48d7-94f1-e17330faafda","kind":"amendment","title":"Flemish rainwater regulation 2023 arts. 13, 14 and 16 (in force 2 October 2023): they amend the Flemish government decree of 16 July 2010 on works exempt from an environmental permit so that strictly necessary accesses and driveways to buildings (art. 2.1, 9°; art. 3.1, 8°) and to agricultural buildings (art. 5.2, 3°) are exempt only if the rainwater falling on them infiltrates naturally into the soil on the own property, and the exemption does not cover vaulting over or piping ditches; art. 2.1, 8° and 11° gain the same natural-infiltration condition","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-rainwater-decree-2023","passageId":"p-4dc82e955b7e7db11736821e","quote":"1° aan punt 8° wordt de volgende zinsnede toegevoegd:\n“en voor zover het hemelwater dat op de niet-overdekte constructies valt, op natuurlijke wijze op het eigen goed in de bodem infiltreert”;"},{"id":"e2","sourceId":"flemish-rainwater-decree-2023","passageId":"p-4dc82e955b7e7db11736821e","quote":"“9° de strikt noodzakelijke toegangen tot en opritten naar het gebouw of de gebouwen, voor zover het hemelwater dat erop valt, op natuurlijke wijze op het eigen goed in de bodem infiltreert. Deze vrijstelling van vergunningsplicht geldt niet voor het overwelven of inbuizen van grachten;”;"},{"id":"e3","sourceId":"flemish-rainwater-decree-2023","passageId":"p-4dc82e955b7e7db11736821e","quote":"“Het hemelwater dat op de bijgebouwen valt, infiltreert op natuurlijke wijze op het eigen goed in de bodem;”."},{"id":"e4","sourceId":"flemish-rainwater-decree-2023","passageId":"p-8faf2910091eda98ca68b45c","quote":"In artikel 3.1 van hetzelfde besluit, gewijzigd bij de besluiten van de Vlaamse Regering van 27 november 2014, 15 juli 2016 en 7 mei 2021, wordt het punt 8° vervangen door wat volgt:"},{"id":"e5","sourceId":"flemish-rainwater-decree-2023","passageId":"p-ed6c05103523fcca6b93f65d","quote":"“3° de strikt noodzakelijke toegangen tot en opritten naar de agrarische bedrijfsgebouwen, inclusief de bedrijfswoning, voor zover het hemelwater dat erop valt, op natuurlijke wijze op het eigen goed in de bodem infiltreert. Deze vrijstelling van vergunningsplicht geldt niet voor het overwelven of inbuizen van grachten;”."},{"id":"e6","sourceId":"flemish-rainwater-decree-2023","passageId":"p-4dc82e955b7e7db11736821e","quote":"In artikel 2.1 van het besluit van de Vlaamse Regering van 16 juli 2010 tot bepaling van stedenbouwkundige handelingen waarvoor geen omgevingsvergunning nodig is"}],"actor":{"text":"Owners and contractors laying driveways, accesses, uncovered constructions or outbuildings as permit-exempt works in Flanders.","evidenceIds":["e6"]},"action":{"text":"Rely on the permit exemption for these works only if the rainwater falling on them infiltrates naturally on the own property.","evidenceIds":["e1","e2","e3","e5"]},"conditions":[{"text":"Natural infiltration of rainwater on the own property for uncovered constructions (art. 2.1, 8°), accesses and driveways (art. 2.1, 9°; art. 3.1, 8°; art. 5.2, 3°) and outbuildings (art. 2.1, 11°).","evidenceIds":["e1","e2","e3","e4","e5"]}],"exceptions":[{"text":"Vaulting over or piping ditches is never covered by the exemption for accesses and driveways.","evidenceIds":["e2","e5"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Flemish government decree of 10 February 2023 (Hemelwaterverordening 2023), recorded as the consolidation applicable on 7 December 2026 (SHA-256 c9b2685c…); the article is marked '02/10/2023 - ...'. Later amendments were not checked. Art. 19 required provincial and municipal planning regulations to be brought into line within 24 months; whether a local regulation adds rules for a given site was not checked.","These are amending articles; the consolidated exemption decree of 16 July 2010 was not read here (the regional register notes it was read elsewhere). Art. 3.1 concerns buildings other than dwellings and art. 5.2 agricultural areas according to the regulation's headings; the replaced art. 3.1, 8° has the same wording as art. 2.1, 9°. Arts. 15, 17 and 18 make similar changes and were read as context only.","Whether a planned driveway or paving is permit-exempt is decided by the company and its client on the full exemption decree; Flie could at most show this condition as a reminder.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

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

### flemish-permit-government-decree-2015 p-387ffbe2e5bac6820dc98615 (context by lk-21afa945-f924-4a0e-a973-7eb90b86b4f2)

```text
6
Wat is de afstand van het nieuwe gebouw tot de dichtstbijzijnde perceelsgrens?
Deze afstand moet minstens 5 meter bedragen.
m
7
Wat is de afstand van het nieuwe gebouw tot het dichtstbijzijnde woongebied in de ruime zin en tot een ruimtelijk kwetsbaar gebied, niet zijnde parkgebied?
Deze afstand moet minstens 30 meter bedragen.
m
8
Tot welke klasse behoort het gebouw op basis van de brandbelasting voor industriegebouwen?
Deze informatie is belangrijk in het kader van de brandwetgeving. Voor industriegebouwen is niet de hoogte van het gebouw bepalend, maar wel de brandbelasting per m², uitgedrukt in MJ/m², zoals bepaald in het koninklijk besluit van 7 juli 1994. Enkel gebouwen van klasse A mogen gemeld worden.
klasse A. De brandbelasting bedraagt minder dan 350 MJ/m².
klasse B. De brandbelasting bedraagt tussen 350 MJ/m² en 900 MJ/m².
klasse C. De brandbelasting bedraagt meer dan 900 MJ/m².
9
Ligt het nieuw gebouw volledig binnen een straal van 50 meter van een hoofdzakelijk vergund of vergund geacht gebouw?
Nee. Het gebouw mag niet gemeld worden.
Ja
```

### flemish-permit-government-decree-2015 p-2c20d1af119d7e54a2d30c57 (cited by lk-21afa945-f924-4a0e-a973-7eb90b86b4f2)

```text
Addendum B38 Melding bijgebouwen aangebouwd aan de woning
1
Vul dit addendum in voor elk bijgebouw waarop de melding betrekking heeft.
2
Wat is het nummer van het bijgebouw op de plannen?
3
Heeft de melding betrekking op stabiliteitswerken?
Stabiliteitswerken zijn werken die betrekking hebben op de constructieve elementen van een constructie, zoals:
a) het vervangen van dakgebintes of dragende balken van het dak, met uitzondering van plaatselijke herstellingen,
b) het geheel of gedeeltelijk herbouwen of vervangen van buitenmuren of dragende binnenmuren, zelfs met recuperatie van de bestaande stenen.
Ja
Nee
4
Waar ligt het bijgebouw?
zijtuin
achtertuin
5
Vul de gegevens van het bijgebouw in.
Grondoppervlakte nieuw aangebouwd bijgebouw
m²
```

### flemish-permit-government-decree-2015 p-1561599049d9d0fc5405ceaf (context by lk-21afa945-f924-4a0e-a973-7eb90b86b4f2)

```text
grondoppervlakte bestaande aangebouwde bijgebouwen
m²
volume
m³
hoogste kroonlijsthoogte
m
hoogste nokhoogte
m
afstand tot de dichtstbijzijnde perceelsgrens
m
```

### flemish-permit-government-decree-2015 p-e387591e5451cc6cfed60198 (cited by lk-21afa945-f924-4a0e-a973-7eb90b86b4f2)

```text
Addendum B39 Melding: ondergeschikte wooneenheid
1
Heeft de melding betrekking op stabiliteitswerken?
Stabiliteitswerken zijn werken die betrekking hebben op de constructieve elementen van een constructie, zoals:
a) het vervangen van dakgebintes of dragende balken van het dak, met uitzondering van plaatselijke herstellingen,
b) het geheel of gedeeltelijk herbouwen of vervangen van buitenmuren of dragende binnenmuren, zelfs met recuperatie van de bestaande stenen.
Ja
Nee
2
Waarop heeft de melding betrekking?
zorgwoning in bestaande woning
zorgwoning in bestaand losstaand bijgebouw
zorgwoning in nieuw te plaatsen tijdelijke, verplaatsbare constructie
tijdelijk huisvesten van hetzij asielzoekers en vluchtelingen, hetzij burgers van wie de woning onbewoonbaar is geworden door onvoorziene omstandigheden
3
Wat is de brutovloeroppervlakte van de ondergeschikte wooneenheid (eventuele gemeenschappelijke delen niet meegerekend)?
m²
4
Als de ondergeschikte wooneenheid wordt voorzien in een bestaande woning, wat is dan de brutovloeroppervlakte van de totale woning ?
m²
```

### flemish-permit-government-decree-2015 p-3ca90a8678e074425480184e (context by lk-21afa945-f924-4a0e-a973-7eb90b86b4f2)

```text
Addendum B40 Units
1
Waarop heeft de aanvraag betrekking?
een te verbouwen unit in een gebouw. Kruis aan wat van toepassing is.
De bestaande unit behoudt dezelfde afmetingen.
De bestaande unit wordt vergroot.
De bestaande unit wordt verkleind.
De bestaande unit wordt gesplitst.
Verbouwen van meerdere units in een gebouw. Kruis aan wat van toepassing is.
Samenvoegen van twee of meer units.
Herverdelen van bestaande units.
Toevoegen van een of meer nieuwe units.
2
Geef de bestaande, bij de werken betrokken unitnummers en hun hoofdfunctie.
Mogelijke hoofdfuncties zijn wonen, detailhandel (winkel), dancing, restaurant en café, kantoorfunctie, dienstverlening en vrije beroepen, land- en tuinbouw in de ruime zin, industrie en bedrijvigheid, dagrecreatie, met inbegrip van sport, verblijfsrecreatie, gemeenschapsvoorzieningen en openbare nutsvoorzieningen, militaire functie.
unitnummer
bestaande hoofdfunctie
3
Geef de nieuwe, bij de werken betrokken unitnummers en hun hoofdfunctie.
unitnummer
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

### flemish-single-desk-premiums-decree-2022-02-04 p-964338148644d1b38ef50ff6 (context by lk-42f2777e-5ba6-4cf9-9f10-04007ccf4769)

```text
Tekst
Hoofdstuk 1. - Oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies
Afdeling 1. - Oprichting uniek loket
```

### flemish-single-desk-premiums-decree-2022-02-04 p-6f4848c2cc4d55170fd4bb4f (cited by lk-42f2777e-5ba6-4cf9-9f10-04007ccf4769)

```text
Artikel 1.Conform artikel 12.6.1, § 1 van het Energiedecreet van 8 mei 2009 en artikel 5.75/1, § 1 van de Vlaamse Codex Wonen van 2021 wordt een uniek loket opgericht om de aanvraag, de behandeling, de verwerking en de uitbetaling te faciliteren van de volgende premies of tegemoetkomingen:
1° de tegemoetkoming, vermeld in Boek 5, Deel 5, Titel 3, hoofdstuk 1 van het besluit Vlaamse Codex Wonen van 2021;
2°[1 de premies, vermeld in artikel 6.4.1/6, &#1031; 1, van het Energiebesluit van 19 november 2010.]1.
----------
(1)<BVR 2023-06-16/13, art. 109, 006; Inwerkingtreding : 07-09-2023>
```

### flemish-single-desk-premiums-decree-2022-02-04 p-37b28655a808fcbd443e7d0f (cited by lk-42f2777e-5ba6-4cf9-9f10-04007ccf4769)

```text
Art. 2.Het intern verzelfstandigd agentschap zonder rechtspersoonlijkheid [1 Wonen in Vlaanderen dat is opgericht bij het besluit van de Vlaamse Regering van 16 december 2005 tot oprichting van het intern verzelfstandigd agentschap zonder rechtspersoonlijkheid Wonen in Vlaanderen]1, hierna agentschap genoemd, wordt conform artikel 12.6.1, § 2, eerste lid van het Energiedecreet en artikel 5.75/1, § 2 van de Vlaamse Codex Wonen van 2021, belast met de behandeling en verwerking van de aanvragen, vermeld in artikel 1, in het kader van het unieke loket.
[2 Het intern verzelfstandigd agentschap zonder rechtspersoonlijkheid Vlaams Energie- en Klimaatagentschap, dat is opgericht bij titel II van het Energiebesluit van 19 november 2010, hierna het VEKA genoemd, wordt conform artikel 12.6.1, § 2, eerste lid van het Energiedecreet van 8 mei 2009 en artikel 5.75/1, § 2 van de Vlaamse Codex Wonen van 2021, belast met de behandeling en verwerking van de aanvragen, vermeld in artikel 1, in het kader van het unieke loket.]2
De elektriciteitsdistributienetbeheerders of hun werkmaatschappij staan mee in voor de behandeling en de verwerking van de aanvragen, vermeld in artikel 1, in het kader van het unieke loket.
De elektriciteitsdistributienetbeheerders of hun werkmaatschappij staan in voor de uitbetaling van de tegemoetkomingen en de premies, vermeld in artikel 1, in het kader van het unieke loket.
De elektriciteitsdistributienetbeheerders of hun werkmaatschappij vorderen de onterecht uitbetaalde tegemoetkomingen en premies, vermeld in artikel 1, terug.
Als uitgekeerde tegemoetkomingen of premies worden teruggevorderd, gelden de volgende specifieke regelingen:
1° de teruggevorderde tegemoetkomingen waarvoor een vergoeding is toegekend conform artikel 5.192 van het Besluit Vlaamse Codex Wonen van 2021, worden met toepassing van artikel 5.2 van de Vlaamse Codex Wonen van 2021 toegewezen aan het Fonds voor de Huisvesting;
2° de teruggevorderde premies waarvoor een vergoeding is toegekend conform artikel 6.4.1/12 van het Energiebesluit van 19 november 2010, worden met toepassing van artikel 3.2.1, § 2, 2° van het Energiedecreet van 8 mei 2009 toegewezen aan het Energiefonds;
3° de teruggevorderde premies of tegemoetkomingen waarvoor geen vergoeding is toegekend conform punt 1° of 2°, worden toegewezen aan de elektriciteitsdistributienetbeheerder die is aangewezen voor het geografisch gebied waar het gebouw waarvoor de teruggevorderde premie of tegemoetkoming is uitgekeerd, ligt.
Als er voor een premie of tegemoetkoming een samenloop is tussen meerdere vergoedingen als vermeld in artikel 5.192 van het Besluit Vlaamse Codex Wonen van 2021 en artikel 6.4.1/12 van het Energiebesluit van 19 november 2010, wordt de teruggevorderde premie of tegemoetkoming, in afwijking van het vijfde lid, naar verhouding toegewezen aan het Fonds voor de Huisvesting, het Energiefonds, en de elektriciteitsdistributienetbeheerder, overeenkomstig het aandeel in de financiering ervan.
Het intern verzelfstandigd agentschap zonder rechtspersoonlijkheid Vlaams Energie- en Klimaatagentschap, dat is opgericht bij het besluit van de Vlaamse regering van 19 november 2010, [2 ...]2 genoemd, wordt, conform artikel 13.1.1 van het Energiedecreet, belast met de controle op de taken uitgevoerd door de elektriciteitsdistributienetbeheerders of hun werkmaatschappij.
De verdeling van de taken, vermeld in dit artikel, tussen het agentschap en de elektriciteitsdistributienetbeheerders of hun werkmaatschappij en het VEKA, binnen het unieke loket, wordt verder gedetailleerd vastgelegd in een samenwerkingsovereenkomst.
----------
(1)<BVR 2023-12-08/12, art. 33, 004; Inwerkingtreding : 08-01-2024>
(2)<BVR 2024-05-03/42, art. 104, 008; Inwerkingtreding : 05-07-2024>
Afdeling 2. - Procedure voor aanvragen ingediend via het unieke loket
```

### flemish-single-desk-premiums-decree-2022-02-04 p-ac52bfad5e28fefa8e518381 (cited by lk-42f2777e-5ba6-4cf9-9f10-04007ccf4769)

```text
Art. 3.De aanvragen, vermeld in artikel 1, kunnen bij het unieke loket worden ingediend vanaf [1 1 september 2025]1. Hiervoor stelt het unieke loket een elektronisch formulier ter beschikking.
De aanvragen, vermeld in artikel 1, bevatten:
1° het digitaal ondertekende en volledig ingevulde aanvraagformulier;
2° een gedetailleerde opsomming van de uitgevoerde werkzaamheden;
3° een kopie van de facturen die betrekking hebben op de in aanmerking komende investeringskosten;
4° een attest van de aannemer over de uitgevoerde werkzaamheden;
5° het huurcontract met een woonmaatschappij, vermeld in artikel 4.36 van de Vlaamse Codex Wonen van 2021, als de verhuurder, vermeld in artikel 5.186, eerste lid, 8° van het Besluit Vlaamse Codex Wonen van 2021, de aanvraag indient;
6° in voorkomend geval, het attest, vermeld in artikel 5.189, § 2, eerste lid, 6°, a) van het Besluit Vlaamse Codex Wonen van 2021;
7° alle bewijsstukken die opgelegd zijn door de Vlaamse minister, bevoegd voor de energie, en de Vlaamse minister, bevoegd voor het woonbeleid;
8° in voorkomend geval, de meest recente attesten van de werkgever, die de noodzakelijke gegevens bevatten op basis waarvan het belastbaar inkomen en de van belasting vrijgestelde beroepsinkomsten uit het buitenland of verworven bij een Europese of internationale instelling kunnen worden vastgesteld, als de aanvrager een ambtenaar van de Europese Unie of een andere internationale organisatie is;
9° in voorkomend geval, het meest recente buitenlandse aanslagbiljet waaruit het belastbaar inkomen en de van belasting vrijgestelde beroepsinkomsten kunnen worden vastgesteld, als de aanvrager in het buitenland werkt.
De aanvrager legt op eenvoudig verzoek van het unieke loket een kopie van de goedgekeurde plannen en de stedenbouwkundige vergunning, die dateren van voor de aanvang van de werkzaamheden, voor aan het unieke loket.
De aanvrager legt op eenvoudig verzoek van het unieke loket de originelen van de documenten, vermeld in het eerste lid, punt 3° tot en met 9°, voor.
De aanvrager legt op eenvoudig verzoek van het unieke loket aanvullende bewijsstukken voor om de uitvoering van de werkzaamheden te staven en de voorwaarden van de tegemoetkoming na te gaan.
Het elektronisch formulier, vermeld in het eerste lid, alsook iedere wijziging aan het elektronisch formulier en in voorkomend geval de bijbehorende attesten die moeten worden gebruikt om de premies en de tegemoetkomingen, vermeld in artikel 1, te verkrijgen, worden ter goedkeuring voorgelegd aan het agentschap en het VEKA.
----------
(1)<BVR 2025-05-23/10, art. 34, 009; Inwerkingtreding : 01-07-2025>
```

### flemish-single-desk-premiums-decree-2022-02-04 p-9d167620e95f83a986da6e62 (context by lk-42f2777e-5ba6-4cf9-9f10-04007ccf4769)

```text
Art. 4.§ 1. Het unieke loket bezorgt de aanvrager binnen een maand na de ontvangst van de aanvraag een ontvangstmelding met een elektronisch bericht of per brief, als de aanvrager daar expliciet om verzoekt, met vermelding van het verdere verloop van de procedure.
§ 2. Binnen [1 zes]1 maanden na de aanvraagdatum wordt het overzicht van de elementen die nuttig zijn voor de berekening van de tegemoetkoming of de premie, vermeld in artikel 1, desgevallend aangevuld met het overzicht van de facturen die in aanmerking worden genomen, of de beslissing tot weigering van de tegemoetkoming of de premie, vermeld in artikel 1, bezorgd aan de aanvrager via het unieke loket met een elektronisch bericht of per brief, als de aanvrager daar expliciet om vraagt.
§ 3. Als de aanvrager het niet eens is met het overzicht, vermeld in paragraaf 2, kan die binnen een maand na de ontvangst ervan met een elektronisch formulier dat door het unieke loket ter beschikking wordt gesteld, beroep instellen. Binnen drie maanden nadat de aanvrager het beroep heeft ingediend, wordt de beslissing in beroep overgemaakt aan de aanvrager via het unieke loket met een elektronisch bericht of per brief, als de aanvrager daar expliciet om vraagt. De beslissing bevat een verwijzing naar de bevoegde instantie bij betwisting.
De aanvrager kan een beslissing tot weigering van de tegemoetkoming of de premie, vermeld in artikel 1, betwisten door binnen een maand na de ontvangst ervan beroep in te stellen bij het unieke loket, met een elektronisch formulier dat door het unieke loket ter beschikking wordt gesteld. Binnen drie maanden nadat de aanvrager het beroep heeft ingediend, wordt de weigering bevestigd, of worden de aangepaste berekeningselementen aan de aanvrager bezorgd via het unieke loket met een elektronisch bericht of per brief, als de aanvrager daar expliciet om vraagt. De beslissing bevat een verwijzing naar de bevoegde instantie bij betwisting.
Als de aanvrager binnen [1 zes]1 maanden na de aanvraagdatum noch een beslissing tot weigering, noch het overzicht, vermeld in paragraaf 2, heeft ontvangen, kan de aanvrager binnen een maand, na deze termijn van [1 zes]1 maanden beroep aantekenen bij het unieke loket tegen het stilzitten met een elektronisch formulier dat door het unieke loket ter beschikking wordt gesteld. Binnen drie maanden nadat de aanvrager het beroep heeft ingediend, wordt de aanvraag geweigerd, of worden de berekeningselementen aan de aanvrager bezorgd. De beslissing bevat een verwijzing naar de bevoegde instantie bij betwisting.
§ 4. Het unieke loket bezorgt de definitieve beslissing tot het verlenen van de tegemoetkoming aan de aanvrager met een elektronisch bericht of per brief, als de aanvrager daar expliciet om verzoekt, en betaalt de tegemoetkoming uit binnen [1 tien]1 maanden na de aanvraagdatum. De tegemoetkoming wordt uitbetaald aan de aanvrager.
De aanvrager houdt de betalingsbewijzen gedurende twee jaar na de uitbetaling van de tegemoetkomingen ter beschikking van het unieke loket en legt ze onmiddellijk voor op eenvoudig verzoek van het unieke loket.
§ 5. [1 ...]1.
----------
(1)<BVR 2025-05-23/10, art. 35, 009; Inwerkingtreding : 01-07-2025>
```

### flemish-sewage-plant-discharge-decree-2014 p-29361e8d12a648e6f96c6f0a (context by lk-4d4b032b-5974-42d5-acf8-3308a46ce843)

```text
De Vlaamse minister, bevoegd voor het leefmilieu en het waterbeleid, is belast met de uitvoering van dit besluit.
```

### flemish-sewage-plant-discharge-decree-2014 p-c19928d3461a2b074766f8d5 (cited by lk-4d4b032b-5974-42d5-acf8-3308a46ce843)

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

### flemish-sewage-plant-discharge-decree-2014 p-e9b2d9d0210027c2d8f09d24 (context by lk-4d4b032b-5974-42d5-acf8-3308a46ce843)

```text
20° RWZI restcapaciteit: de overblijvende capaciteit als de RWZI-ontwerpcapaciteit groter is dan de minimale capaciteit die noodzakelijk is voor de behandeling van het aangevoerde huishoudelijk (stedelijk) afvalwater;
21° capaciteit van de biologische straat: het debiet per dag (m3/d) waarvoor de biologische straat van de RWZI gedimensioneerd is, zonder rekening te houden met de piekfactordie de discontinue aanvoer van huishoudelijk afvalwater in rekening brengt (zijnde 1,714, namelijk Q24u/Q14u);
22° Qverg: het vergunde dagdebiet (m3/d) dat door de exploitant geloosd mag worden;
23° verdund afvalwater: afvalwater waarvan de biologische zuurstofvraag (BZV) gemiddeld lager is dan 100 mg/l.
```

### flemish-sewage-plant-discharge-decree-2014 p-f156aafd38e30bb521f919cc (context by lk-4d4b032b-5974-42d5-acf8-3308a46ce843)

```text
Als uit de beoordeling van de aansluitbaarheid van het bedrijfsafvalwater op de RWZI, vermeld in artikel 2, § 1, vierde lid, punt 6°, blijkt dat de verwerking van het bedrijfsafvalwater van de exploitant specifieke investeringsmaatregelen of specifieke exploitatiemaatregelen voor de RWZI vereist, wordt in de vergunning van de exploitant als bijzondere voorwaarde opgelegd dat een saneringscontract gesloten wordt.
```

### flemish-sewage-plant-discharge-decree-2014 p-022a43be5b3b959dfcef0457 (cited by lk-4d4b032b-5974-42d5-acf8-3308a46ce843)

```text
De economische toezichthouder stelt, in overleg met de nv Aquafin, de nadere vorm van en de richtlijnen voor de saneringscontracten vast. Er zijn minstens typecontracten beschikbaar voor permanente lozingen, tijdelijke lozingen en bronbemalingen.
De nv Aquafin bepaalt, onder toezicht van de economische toezichthouder, de berekeningswijze en de tarieven van de kosten.
```

### flemish-sewage-plant-discharge-decree-2014 p-8c09f0add4ebabaaf3d0438d (context by lk-4d4b032b-5974-42d5-acf8-3308a46ce843)

```text
Als de verwerking van het bedrijfsafvalwater van de exploitant specifieke investeringsmaatregelen vereist, worden de specifieke investeringskosten expliciet opgenomen in het saneringscontract. Het saneringscontract beschrijft daarbij minstens:
1° de motivering, de wijze van vaststelling en het bedrag van de specifieke investeringskosten;
2° de wijze van de facturatie van de specifieke investeringskosten aan de exploitant;
3° de voorwaarden voor het aanrekenen van de specifieke investeringskosten aan de exploitant;
4° de eigenaar van de investeringen;
5° de verbrekingsvergoeding ingeval van vroegtijdige stopzetting van de overeenkomst.
```

### flemish-sewage-plant-discharge-decree-2014 p-30714ca56bbea108fc0ca32f (context by lk-4d4b032b-5974-42d5-acf8-3308a46ce843)

```text
§ 2. De andere bedrijfsafvalwaters kunnen in principe, als de werking van de RWZI of het transport naar de RWZI niet wordt verstoord, geloosd worden op een RWZI.
```

### flemish-sewage-plant-discharge-decree-2014 p-372b3947e7a60414a5d54bf8 (cited by lk-4d4b032b-5974-42d5-acf8-3308a46ce843)

```text
In geval van een bronbemaling bevat het saneringscontract de berekeningswijze van de vergoeding V, vermeld in artikel 2.6.2.1, § 3, van het decreet van 18 juli 2003.
```

### flemish-sewage-plant-discharge-decree-2014 p-c194e50f0fa976b713d6fec6 (context by lk-4d4b032b-5974-42d5-acf8-3308a46ce843)

```text
Het saneringscontract beschrijft de berekeningswijze van de vergoeding voor de sanering van het geloosde bedrijfsafvalwater tijdens de noodlozing en de tarieven van de administratieve kosten en de specifieke exploitatiekosten. De vergoeding wordt berekend op basis van het geloosde bedrijfsafvalwater tijdens de noodlozing of, bij gebrek daaraan, op basis van het ongezuiverde bedrijfsafvalwater. De duur en frequentie van de noodlozing worden in rekening gebracht via een progressief tarief. De vergoeding bedraagt maximaal het bedrag van de heffing overeenkomstig artikel 4.2.2.1.10, § 1, van het decreet van 18 juli 2003. Naast de vergoeding kunnen, als dat van toepassing is, administratieve kosten of specifieke exploitatiekosten aangerekend worden.
Het saneringscontract vermeldt de wijze van de facturatie van de vergoeding voor de sanering van het geloosde bedrijfsafvalwater tijdens de noodlozing, van de administratieve kosten en van de specifieke exploitatiekosten aan de exploitant.
Als er zes maanden na het beëindigen van de noodlozing geen geldige analyseresultaten of debietgegevens beschikbaar zijn overeenkomstig de bepalingen in artikel 16, vervalt de aanrekening van de vergoeding door de nv Aquafin en worden de kosten voor de sanering van het geloosde bedrijfsafvalwater tijdens de noodlozing door de VMM aangerekend overeenkomstig artikel 4.2.2.1.10, § 1, van het decreet van 18 juli 2003.
```

### flemish-sewage-plant-discharge-decree-2014 p-53f2b9264b03920873ed8ea5 (context by lk-4d4b032b-5974-42d5-acf8-3308a46ce843)

```text
Als de verwerking van het bedrijfsafvalwater van de exploitant specifieke exploitatiemaatregelen vereist, worden de specifieke exploitatiekosten expliciet opgenomen in het saneringscontract. Het saneringscontract beschrijft daarbij minstens:
1° de motivering, de wijze van vaststelling en het tarief van de specifieke exploitatiekosten;
2° de wijze van de facturatie van de specifieke exploitatiekosten aan de exploitant;
3° de voorwaarden voor het aanrekenen van de specifieke exploitatiekosten aan de exploitant.
```

### flemish-sewage-plant-discharge-decree-2014 p-eafafcd57f1d64287f5463ef (cited by lk-4d4b032b-5974-42d5-acf8-3308a46ce843)

```text
Het saneringscontract bevat een tijdschema waarop minstens de begin- en einddatum van de lozing vermeld zijn. In geval van een tijdelijke lozing vermeldt het tijdschema ook de tijdstippen waarop het afvalwater geloosd kan worden. In geval van een lozing ten gevolge van een bronbemaling kan de begin- en einddatum indicatief aangegeven worden, waarbij de exploitant uiterlijk 48 uur na respectievelijk de start ende beëindiging van de lozing de nv Aquafin op de hoogte brengt van de werkelijke begin- en einddatum.
Het saneringscontract vermeldt de geldigheidsduur van het tijdschema en de procedure voor het vastleggen van een hernieuwd tijdschema. Het tijdschema wordt in elk geval voorafgaand aan de lozing in overleg tussen de nv Aquafin en de exploitant opgesteld.
Het saneringscontract is van rechtswege nietig als de lozing aangevat wordt zonder een geldig tijdschema. In elk geval blijft de verbrekingsvergoeding verschuldigd.
```

### flemish-sewage-plant-discharge-decree-2014 p-bd6e5be734238273df198db7 (context by lk-4d4b032b-5974-42d5-acf8-3308a46ce843)

```text
Het saneringscontract vermeldt de toegelaten vuilvrachten, alsook de samenstelling en het debiet van het afvalwater dat tijdens de lozing verwerkt kan worden. Die zijn in overeenstemming met de bepalingen van de vergunning van de exploitant en kunnen, in aanvulling op het tijdschema, vermeld in artikel 10, tijdsgebonden zijn.
```

### flemish-sewage-plant-discharge-decree-2014 p-e37d94f053dd73f3715687cc (cited by lk-4d4b032b-5974-42d5-acf8-3308a46ce843)

```text
De exploitant richt een aanvraag om een saneringscontract te sluiten aan de nv Aquafin. Als de aanvraag volledig is, is de aanvraagdatum de datum waarop de nv Aquafin de aanvraag ontvangt. De exploitant wordt daarvan schriftelijk op de hoogte gebracht door de nv Aquafin. Als de aanvraag onvolledig is, vraagt de nv Aquafin de ontbrekende gegevens op bij de exploitant. De aanvraagdatum is de datum waarop de nv Aquafin alle ontbrekende gegevens ontvangen heeft. De exploitant wordt daarvan schriftelijk op de hoogte gebracht door de nv Aquafin.
In geval van een permanente of tijdelijke lozing worden minstens de volgende documenten of gegevens bij de aanvraag gevoegd:
1° de vigerende vergunningen;
2° de motivering van de aanvraag, als het contract niet verplicht is volgens de vergunning;
3° de actuele samenstelling van het bedrijfsafvalwater in geval van een permanente lozing, de actuele samenstelling van het ongezuiverde en voorgezuiverde bedrijfsafvalwater in geval van een tijdelijke lozing;
4° de berekeningsnota van de heffing op de waterverontreiniging van de twee laatst vastgestelde heffingsjaren, als de exploitant heffingsplichtig was;
5° de geplande duur of periode van de lozing, de gevraagde vrachten en de samenstelling van het bedrijfsafvalwater, die als uitgangspunt gelden voor het contract.
In geval van een noodlozing worden minstens de volgende documenten of gegevens bij de aanvraag gevoegd:
1° de vigerende vergunningen of een schriftelijke verklaring van de exploitant als vermeld in artikel 2.6.2.2, § 2, 3°, van het decreet van 18 juli 2003;
2° de technische uitvoering van de noodaansluiting;
3° de actuele samenstelling van het ongezuiverde bedrijfsafvalwater, als die beschikbaar is op het tijdstip van de aanvraag;
4° de samenstelling van het geloosde bedrijfsafvalwater, als de noodlozing plaatsvond voorafgaand aan de aanvraag.
In geval van een bronbemaling worden minstens de volgende documenten of gegevens bij de aanvraag gevoegd:
1° de naam, het adres, het telefoonnummer en, in voorkomend geval, de btw-gegevens van de (maatschappelijke zetel van de) exploitant;
2° de locatie, het geschatte debiet, het merk- en serienummer van de debietmeters;
3° de start- en einddatum van de bronbemaling;
4° de aktename van de melding van de bronbemaling.
```

### flemish-sewage-plant-discharge-decree-2014 p-8fcc48ad5361f301107abd27 (context by lk-4d4b032b-5974-42d5-acf8-3308a46ce843)

```text
Saneringscontracten die niet voldoen aan de bepalingen van dit besluit, zijn geen saneringscontracten als vermeld in artikel 2.6.2.1 en 2.6.2.2 van het decreet van 18 juli 2003. De specifieke investeringsmaatregelen en de specifieke exploitatiemaatregelen die daardoor niet vergoed worden door de exploitant, zijn ten laste van de nv Aquafin en kunnen niet beschouwd worden als redelijke kosten als vermeld in de overeenkomst, vermeld in artikel 2.6.1.1, § 2, van het voormelde decreet.
```

### flemish-sewage-plant-discharge-decree-2014 p-5ee8901224f57ad2248b262d (context by lk-4d4b032b-5974-42d5-acf8-3308a46ce843)

```text
De VMM deelt, uiterlijk eenentwintigdagen na de ontvangst van het gemotiveerde contractvoorstel van de nv Aquafin, vermeld in artikel 23, eerste lid, haar advies over het contractvoorstel mee aan de nv Aquafin. Bij gebrek aan een advies binnen de gestelde termijn wordt de VMM geacht een gunstig advies te hebben uitgebracht.
Als het advies van de VMM gunstig is, deelt de nv Aquafin, uiterlijk veertiendagen na de ontvangst van het advies van de VMM, het door haar ondertekende contractvoorstel via een kennisgeving mee aan de exploitant.
Als het advies van de VMM niet gunstig is, legt de VMM, uiterlijk eenentwintig dagen na de ontvangst van het gemotiveerde contractvoorstel van de nv Aquafin, haar advies samen met het gemotiveerde contractvoorstel via een kennisgeving voor aan de minister.
De minister neemt, binnen eenentwintig dagen na de ontvangst van het gemotiveerde contractvoorstel en het advies van de VMM, een beslissing over het contractvoorstel en deelt die beslissing mee aan de nv Aquafin en aan de VMM. De nv Aquafin past het contractvoorstel overeenkomstig de beslissing van de minister aan. Als de minister geen beslissing neemt binnen de gestelde termijn, wordt het contractvoorstel door de nv Aquafin overeenkomstig het advies van de VMM aangepast. De nv Aquafin deelt het door haar ondertekende en aangepaste contractvoorstel, binnen veertien dagen na de ontvangst van de beslissing van de minister of na het verstrijken van de gestelde termijn, via een kennisgeving mee aan de exploitant.
```

### flemish-sewage-plant-discharge-decree-2014 p-2329699ea5fd59e361793797 (cited by lk-4d4b032b-5974-42d5-acf8-3308a46ce843)

```text
Uiterlijk achtentwintigdagen na de ontvangst van het contractvoorstel, vermeld in artikel 23, tweede lid, en in artikel 24, tweede en vierde lid, ondertekent de exploitant het contractvoorstel en legt het ondertekende saneringscontract voor aan de nv Aquafin via een kennisgeving, op straffe van nietigheid.
Als de exploitant binnen de termijn, vermeld in artikel 29, eerste lid, beroep instelt tegen het contractvoorstel van de nv Aquafin, geldt het door de exploitant niet-ondertekende contractvoorstel als saneringscontract tot de datum waarop over het beroep uitspraak wordt gedaan. In afwijking van het eerste lid, ondertekent de exploitant in voorkomend geval het in beroep bevestigde of het na de uitspraak in beroep aangepaste en door de nv Aquafin ondertekende contractvoorstel op straffe van nietigheid en stuurt het naar de nv Aquafin binnen achtentwintig dagen.
```

### flemish-sewage-plant-discharge-decree-2014 p-3c46348ad5024d74adaee818 (context by lk-4d4b032b-5974-42d5-acf8-3308a46ce843)

```text
Uiterlijk veertien dagen na de ontvangst van het door beide partijen ondertekende saneringscontract legt de nv Aquafin een afschrift van het ondertekende saneringscontract voor aan de VMM.
```

### flemish-integral-water-policy-decree-2018-codified p-3b84570554dbd2835884b4b0 (context by lk-4d4b032b-5974-42d5-acf8-3308a46ce843)

```text
ART 2.6.2.1. (vanaf 2023-01-23)
```

### flemish-integral-water-policy-decree-2018-codified p-638b4e6340bf9254e701d353 (cited by lk-4d4b032b-5974-42d5-acf8-3308a46ce843)

```text
§1. De Vennootschap sluit in het kader van de aan haar toevertrouwde taken, vermeld in artikel 2.6.1.1.1., §2, en onder toezicht van de Vlaamse Milieumaatschappij, een saneringscontract met de exploitant op vraag van de exploitant zelf of wanneer dit als bijzondere voorwaarde in haar lozings- of omgevingsvergunning werd opgenomen en de exploitant aldus verplicht is een saneringscontract te sluiten.
Het saneringscontract heeft betrekking op de sanering van het geloosde afvalwater dat afkomstig is uit de normale bedrijfsactiviteiten, vermeld in de omgevings- of lozingsvergunning of dat afkomstig is uit een bronbemaling waarvoor een schriftelijke toelating van de Vennootschap verkregen werd overeenkomstig artikel 5.53.6.1.1, §2, van titel II van het Vlarem.
De lozing kan permanent of tijdelijk van aard zijn, maar vindt steeds plaats gedurende een op voorhand vastgelegde periode en is niet het gevolg van een calamiteit als vermeld in artikel 2.6.2.2., §1, tweede lid.
Het afvalwater kan afkomstig zijn van het water geleverd door een openbare watervoorzieningsmaatschappij of van een eigen waterwinning.
```

### flemish-integral-water-policy-decree-2018-codified p-e00d013f49a9c02a4fff279b (cited by lk-4d4b032b-5974-42d5-acf8-3308a46ce843)

```text
§2. Het afvalwater dat het voorwerp uitmaakt van dit saneringscontract:
1° is niet afkomstig uit huishoudelijke activiteiten. Het omvat dus alle afvalwater afkomstig van activiteiten als vermeld in de bijlage 5, met uitzondering van de activiteit 56 « lozingen uit huishoudelijke activiteiten »;
2° en wordt geloosd in:
a) een openbare riolering aangesloten op een operationele openbare rioolwaterzuiveringsinstallatie;
b) een operationele openbare rioolwaterzuiveringsinstallatie via een bestaande privaatrechtelijke of ten laste van de vergunde exploitant aan de Vennootschap voor uitvoering opgedragen toevoerleiding;
c) een openbare riolering waarvan de aansluiting op een operationele of overeenkomstig artikel 2.6.1.1.1., §2 ter uitvoering aan de Vennootschap opgedragen openbare waterzuiveringsinstallatie is voorzien op basis van het zoneringsplan, vermeld in artikel 10.2.3, §1, 20°, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, geldig op 1 januari van het jaar in kwestie;
3° en maakt het voorwerp uit van een omgevings- of lozingsvergunning of een schriftelijke toelating van de Vennootschap voor het lozen van water afkomstig van een bronbemaling overeenkomstig artikel 5.53.6.1.1, §2, van titel II van het Vlarem.
```

### flemish-integral-water-policy-decree-2018-codified p-1d07296aa7072abb39b834fb (cited by lk-4d4b032b-5974-42d5-acf8-3308a46ce843)

```text
§3. De Vlaamse Regering legt nadere regels vast inzake:
1° de vorm van de saneringscontracten, dit op voorstel van de Vlaamse Milieumaatschappij;
2° de voorwaarden voor het sluiten van een contract indien dit niet verplicht is in de lozings- of omgevingsvergunning;
3° de te volgen procedure voor het sluiten van een saneringscontract;
4° de inhoudelijke vermeldingen van het contract;
5° de verwerkbaarheid van het afvalwater op een rioolwaterzuiveringsinstallatie.
Hierbij zullen de bepalingen van het contract inhoudelijk minstens bevatten:
1° in hoofde van de Vennootschap, een opsomming en de berekeningswijze van de specifieke investeringskosten of exploitatiekosten, noodzakelijk voor de verwerking van het afvalwater;
2° de meldingsprocedure voor de lozing;
3° een tijdschema van de geplande lozing en de vuilvrachten die conform de vergunning verwerkt kunnen worden;
4° voor lozingen ten gevolge van een bronbemaling de wijze waarop de vergoeding V berekend wordt.
```

### flemish-integral-water-policy-decree-2018-codified p-1c113466c7756898300f6c66 (context by lk-4d4b032b-5974-42d5-acf8-3308a46ce843)

```text
ART 2.6.2.2. (vanaf 2023-01-23)
```

### flemish-vlarem-ii-1995 p-d39c921b1966fad187a5c447 (context by lk-4d4b032b-5974-42d5-acf8-3308a46ce843)

```text
§2 ...
```

### flemish-vlarem-ii-1995 p-284b0a5087c1acc8ee9a0d63 (cited by lk-4d4b032b-5974-42d5-acf8-3308a46ce843)

```text
ART. 5.53.6.1.1. (vanaf 2025-04-08)
De bepalingen van deze onderafdeling zijn van toepassing op de activiteiten, vermeld in subrubriek 53.2 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-052c41a519fa0dac1bcb47a5 (context by lk-4d4b032b-5974-42d5-acf8-3308a46ce843)

```text
ART. 5.53.6.1.2. (vanaf 2025-04-08)
```

### flemish-vlarem-ii-1995 p-2d44f5903010f804aab1e814 (context by lk-4d4b032b-5974-42d5-acf8-3308a46ce843)

```text
§4. Het bemalingswater dat niet opnieuw in de ondergrond gebracht wordt of nuttig hergebruikt kan worden, wordt geloosd in oppervlaktewater, in een kunstmatige afvoerweg voor hemelwater of in het gedeelte van de gescheiden riolering dat bestemd is voor de afvoer van hemelwater, tenzij die conform de beste beschikbare technieken niet bereikbaar zijn.
```

### flemish-vlarem-ii-1995 p-3fafaac3c3276ca2d8722b8b (cited by lk-4d4b032b-5974-42d5-acf8-3308a46ce843)

```text
§5. Lozing op een openbare riolering is alleen toegestaan als het conform de beste beschikbare technieken niet mogelijk is om zich op een andere manier van dat water te ontdoen. Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, mag bemalingswater niet geloosd worden in de openbare riolering als via openbaar domein een kunstmatige afvoer voor hemelwater of oppervlaktewater bereikt kan worden door een leiding van maximaal 200 meter vanaf de locatie waar de bemalingspomp staat.
Volumes groter dan 10 m³ per uur mogen alleen geloosd worden in een openbare riolering die is aangesloten op een rioolwaterzuiveringsinstallatie, na de uitdrukkelijke toelating van de exploitant van die installatie.
De lozing van het bemalingswater veroorzaakt geen wateroverlast voor derden.
```

### flemish-vlarem-ii-1995 p-de0cff12491d34fb83946353 (context by lk-4d4b032b-5974-42d5-acf8-3308a46ce843)

```text
ART 5.53.6.1.4. (vanaf 2025-04-08)
Met behoud van de toepassing van artikel 5.53.3.1 wordt in een meetinrichting voorzien zodat per watervoerende laag het volume bemalingswater dat niet opnieuw in de watervoerende laag gebracht kan worden, en het volume bemalingswater dat nuttig gebruikt wordt, bepaald kunnen worden. Tenzij anders bepaald in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, is de meetinrichting een meetinrichting als vermeld in artikel 5.53.3.2.
In afwijking van artikel 5.53.3.1 wordt een ontluchtingssysteem bij bovengrondse pompen niet beschouwd als een aftappunt, op voorwaarde dat niet-gebruikte aansluitpunten van het ontluchtingssysteem lekdicht afgesloten zijn en de eventueel open delen van het systeem minstens met een aangehecht rooster met openingen van maximaal 50 x 50 mm of met een gelijkwaardig alternatief worden afgedekt.
```

### flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03 p-7fc0aeceae4d5d3fa56e8cda (context by lk-4d4b032b-5974-42d5-acf8-3308a46ce843)

```text
49.1. | poliklinieken en woonzorgcentra die erkend zijn door de Vlaamse Gemeenschap conform artikel 38 van het Woonzorgdecreet van 15 februari 2019 | | | | | | | 3
49.2. | ziekenhuizen, erkend door de Vlaamse Gemeenschap met toepassing van het koninklijk besluit van 10 juli 2008 houdende coördinatie van de wet betreffende de ziekenhuizen en andere verzorgingsinrichtingen | | | | | | | 2 | G
49.3. | […] | | | | | | | 2 | G
50. | Zout (strooizout) opslagplaatsen van strooizout, met uitzondering van de opslagplaatsen, vermeld in rubriek 48, van meer dan 20 ton | | | | | | | 2 | | | | A
51. | INGEPERKT GEBRUIK VAN GENETISCH GEMODIFICEERDE OF PATHOGENE ORGANISMEN In deze rubriek wordt verstaan onder risiconiveau het risiconiveau dat resulteert uit de analyse van de risico’s van het gebruik van genetisch gemodificeerde organismen of pathogene organismen op de gezondheid van de mens en op het leefmilieu, volgens de voorschriften van afdeling 5.51.3 van dit besluit.
51.1. | genetisch gemodificeerde organismen (ggo’s): inrichtingen voor activiteiten, waarbij organismen genetisch worden gemodificeerd, of waar dergelijke genetisch gemodificeerde organismen worden gekweekt, opgeslagen, getransporteerd, vernietigd, verwijderd of anderszins gebruikt
51.1. | Uitzondering: Deze rubriek is niet van toepassing op inrichtingen: - waar micro-organismen ontstaan door de aanwending van technieken of methoden van genetische modificatie, die opgesomd staan in bijlage 1.5.1.1.B van dit besluit; - waar ingeperkt gebruik plaatsvindt van uitsluitend typen van genetisch gemodificeerde micro-organismen (ggm’s) die op basis van de criteria van bijlage 1.5.1.2.A van dit besluit onschadelijk zijn voor de menselijke gezondheid en het milieu, opgesomd in bijlage 1.5.1.2.B van dit besluit; - waar de opslag, de kweek, het transport, de vernietiging, de verwijdering of het gebruik plaatsvindt van genetisch gemodificeerde organismen die op de markt zijn gebracht overeenkomstig richtlijn 2001/18/EG of krachtens andere communautaire wetgeving die voorziet in een specifieke milieurisicobeoordeling die vergelijkbaar is met die van richtlijn 2001/18/EG, op voorwaarde dat het ingeperkte gebruik in overeenstemming is met de voorwaarden die eventueel aan de toestemming of vergunning tot op de markt brengen zijn verbonden.
51.1. | 1° | | | inrichtingen voor activiteiten van risiconiveau 1 | | | | 3
51.1. | 2° | | | inrichtingen voor activiteiten van maximaal risiconiveau 2 | | | | 1 | G | N
51.1. | 3° | | | inrichtingen voor activiteiten van maximaal risiconiveau 3 | | | | 1 | G | A | M2
51.1. | 4° | | | inrichtingen voor activiteiten van maximaal risiconiveau 4 | | | | 1 | G | A | M2
51.2. | Pathogene organismen
51.2. | andere inrichtingen dan de inrichtingen, vermeld in rubriek 51.1, voor activiteiten waarbij doelbewust pathogene organismen worden gekweekt, opgeslagen, getransporteerd, vernietigd, verwijderd of anderszins gebruikt :
51.2. | 1° | inrichtingen voor activiteiten van maximaal risiconiveau 2 | | | | | | 1 | G | N
51.2. | 2° | inrichtingen voor activiteiten van maximaal risiconiveau 3 | | | | | | 1 | G | A | M2
51.2. | 3° | inrichtingen voor activiteiten van maximaal risiconiveau 4 | | | | | | 1 | G | A | M2
52. | Indirecte lozingen in grondwater Uitzonderingen: 1° indirecte lozingen in grondwater waarvoor een toelating verleend is of een melding met aktename gedaan is overeenkomstig het besluit van de Vlaamse Regering van 14 juli 2023 houdende reglementering inzake de kwaliteit en de productie, de levering en het gebruik van teruggewonnen water; 2° op voorwaarde dat de wettelijke bepalingen worden toegepast: a) de uitspreiding van meststoffen en pesticiden; b) de injectie van kooldioxidestromen met het oog op opslag in geologische formaties die door hun aard blijvend ongeschikt zijn voor andere doeleinden; c) het terugvoeren van bij de winning van aardwarmte opgepompt water in hetzelfde geothermische reservoir.
52.1. | handelingen binnen de waterwingebieden en de beschermingszone type I, II of III
52.1.1. | indirecte lozing in grondwater:
52.1.1. | 1° | | | indirecte lozing van huishoudelijk afvalwater in grondwater | | | | 2 | W
```

### flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03 p-616080d736b9a0de54f47319 (cited by lk-4d4b032b-5974-42d5-acf8-3308a46ce843)

```text
52.1.1. | 2° | | | indirecte lozing van bedrijfsafvalwater in grondwater | | | | 1 | M,W | A | M2 | O
52.1.2. | binnen de beschermingszones type III: niet elders ingedeelde handelingen die krachtens artikel 3 van het besluit van de Vlaamse Regering van 27 maart 1985 houdende reglementering van de handelingen binnen de waterwingebieden en de beschermingszones verboden zijn binnen de beschermingszones type II | | | | | | | 2 | W | | | A
52.2. | handelingen buiten de waterwingebieden en de beschermingszones type I, II of III: Uitzondering: 1° indirecte lozing van huishoudelijk afvalwater in grondwater is niet ingedeeld. 2° indirecte lozing van bedrijfsafvalwater in grondwater | | | | | | | 2 | W | | | O
53. | Winning van grondwater (De hierna vermelde debieten betreffen de totale capaciteit van alle grondwaterwinningen die samen met andere inrichtingen als een geheel moet worden beschouwd overeenkomstig de definitie van milieutechnische eenheid, vermeld in artikel 1.1.2 van van dit besluit.) Uitzondering: De hierna vermelde inrichtingen die buiten beschermingszone type III liggen zijn niet ingedeeld: a. een grondwaterwinning waaruit het water uitsluitend met een hand-, voet-, of neuspomp wordt opgepompt b. een grondwaterwinning tot maximaal 150 m³ per jaar, waarvan het water uitsluitend voor huishoudelijke doeleinden wordt gebruikt; c. een bemaling met een netto opgepompt debiet van maximaal 150 m³ per jaar, noodzakelijk om een van de volgende activiteiten uit te voeren: 1) het gebruik of de exploitatie van constructies of terreinen mogelijk maken of houden; 2) onderhoudswerken uitvoeren aan die constructies die op het terrein aanwezig zijn, en voor andere toepassingen dan de toepassingen die ingedeeld zijn in rubriek 53.5, 1°, of 53.5, 2°, van de indelingslijst; d. een bemaling die technisch noodzakelijk is voor de volledige verwezenlijking van werken of de aanleg van nutsvoorzieningen, of die uitgevoerd wordt in het kader van een archeologisch vooronderzoek als vermeld in en conform het Onroerenderfgoeddecreet van 12 juli 2013, met inbegrip van het opnieuw in de ondergrond brengen van bemalingswater, met een opgepompt debiet van minder dan 1000 m³ per dag en minder dan 10.000 m³ per jaar en een verlaging van het grondwaterpeil tot maximaal vier meter onder het maaiveld gedurende een periode van maximaal veertien dagen na de opstart van de bemaling. Het nuttige gebruik tot 5000 m³ bemalingswater per jaar is inbegrepen in deze uitzondering.
| De hierna vermelde inrichtingen zijn niet ingedeeld, ongeacht de ligging in beschermingszone type III: een drainering bij particuliere wooneenheden uitvoeren of ter naleving van wettelijke verplichtingen voor de exploitatie van inrichtingen of voor de exploitatie van openbare wegen (met inbegrip van tunnels) of infrastructuur voor openbaar vervoer
53.1. | aanleg en exploitatie van een grondwaterwinning, met inbegrip van het weer in de ondergrond brengen van grondwater in dezelfde watervoerende laag en het nuttige gebruik tot maximaal 5000 m³ grondwater, voor de uitvoering van:
| 1° proefbemalingen gedurende minder dan één maand; | | | | | | | 3
| 2° proefpompingen voor andere grondwaterwinningen dan bemalingen gedurende minder dan drie maanden. | | | | | | | 3
53.2. | bemaling die technisch noodzakelijk is voor de verwezenlijking van werken of de aanleg van nutsvoorzieningen, allebei met inbegrip van het weer in de ondergrond brengen van bemalingswater en het nuttige gebruik tot maximaal 5000 m³ bemalingswater per jaar:
53.2. | 1° | | met een netto opgepompt volume per IIOA van maximaal 30.000 m3 | | | | | 3
53.2. | 2° | | met een netto opgepompt volume per IIOA van meer dan 30.000 m3 en maximaal 180.000 m³, en
53.2. | 2° | | a) | | | | de verlaging van het grondwaterpeil wordt beperkt tot maximaal vier meter onder het maaiveld, en
53.2. | 2° | | | | | | 1° het netto opgepompt volume per dag bedraagt maximaal 1000 m³; | 3
53.2. | 2° | | | | | | 2° het netto opgepompt volume per dag bedraagt meer dan 1000 m³; | 2 | W, T | N
53.2. | 2° | | b) | | | | de verlaging van het grondwaterpeil bedraagt minstens voor een deel van de bemaling meer dan vier meter onder het maaiveld | 2 | W, T | N
| 3° | | met een netto opgepompt volume per IIOA van meer dan 180.000 m³ | | | | | 1 | W, T | N
53.3. | drainering om het gebruik of de exploitatie van gronden of terreinen mogelijk te maken of te houden, met inbegrip van herinfiltratie en lozing van drainagewater. Als het gedraineerde grondwater niet gravitair wordt afgevoerd, geldt naargelang de toepassing rubriek 53.2, 53.5, 53.8, 53.10 of 53.11, en niet rubriek 53.3.
53.3. | 1° een drainering voor landbouwdoeleinden op aaneengesloten percelen met een oppervlakte van 50 ha of meer | | | | | | | 1
53.3. | 2° andere bestaande drainering dan de drainering, vermeld in punt 1° | | | | | | | 3
53.3. | 3° andere historische drainering dan de drainering, vermeld in punt 1° en punt 2° | | | | | | | 3 | | N
```

### flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03 p-c71c1ef07d662b2559e980e2 (context by lk-4d4b032b-5974-42d5-acf8-3308a46ce843)

```text
53.3. | 4° nieuwe drainering, die minstens gedeeltelijk in of op een afstand van minder dan 500 meter van speciale beschermingszones of het Vlaams Ecologisch Netwerk of "valleigebied" of "vallei- en brongebied" ligt | | | | | | | 2
53.3. | 5° andere drainering, dan de drainering, vermeld in punt 1°, punt 2°, punt 3° en punt 4° | | | | | | | 3
53.4. | ...
53.5. | bemaling noodzakelijk om: 1) het gebruik of de exploitatie van constructies of terreinen mogelijk te maken of te houden; 2) onderhoudswerken uit te voeren aan de constructies die op het terrein aanwezig zijn.
53.5. | In deze rubriek is inbegrepen: het nuttige gebruik van bemalingswater tot maximaal 5000 m³ per jaar en het weer in de ondergrond brengen van bemalingswater. De bemaling is noodzakelijk voor:
53.5. | 1° | | | de exploitatie van openbare wegen (met inbegrip van tunnels) of infrastructuur voor openbaar vervoer
53.5. | | | | a) met een netto opgepompt debiet van maximaal 30.000 m³ per jaar | | | | 3
53.5. | | | | b) met een netto opgepompt debiet van meer dan 30.000 m³ per jaar; | | | | 2 | W
53.5. | 2° | | | de waterbeheersing van mijnverzakkingsgebieden, ook als dat water wordt gebruikt voor de openbare watervoorziening, als de diepte van de waterwinning:
| | | | a) minder dan 10 m bedraagt, met een opgepompt debiet van maximaal 5000 m3 per jaar; | | | | 3
| | | | b) minder dan 10 m bedraagt, met een opgepompt debiet van meer dan 5000 m3 per jaar tot en met 30.000 m3 per jaar; | | | | 2 | W | N
| | | | c) 10 m of meer bedraagt, of met een opgepompt debiet van meer dan 30.000 m3 per jaar; | | | | 1 | W | N
| 3° | | | voor andere doeleinden dan de doeleinden, vermeld in punt 1° en 2°
| | | | a) met een netto opgepompt debiet van meer dan 150 m³ per jaar tot maximaal 5000 m³ per jaar; | | | | 3
| | | | b) met een netto opgepompt debiet van meer dan 5000 m3 per jaar tot en met 30.000 m3 per jaar; | | | | 2 | W | N
| | | | c) met een netto opgepompt debiet van meer dan 30.000 m3 per jaar | | | | 1 | W | N
53.6. | aanleg en exploitatie van een grondwaterwinning die gebruikt wordt voor thermische energieopslag in watervoerende lagen, met inbegrip van terugpompingen en het nuttige gebruik van het spuiwater:
53.6. | 1° | | | met een opgepompt debiet van maximaal 30.000 m3/jaar, en
53.6. | | | | a) alle putten hebben een diepte die kleiner is dan of gelijk is aan het locatiespecifieke dieptecriterium, zoals weergegeven op de kaart die is opgenomen in bijlage 2quater, die bij dit besluit is gevoegd; | | | | 3
53.6. | | | | b) minstens 1 put heeft een diepte die groter is dan het locatiespecifieke dieptecriterium, zoals weergegeven op de kaart die is opgenomen in bijlage 2quater, die bij dit besluit is gevoegd, en alle putten zijn minder diep dan 500 m ten opzichte van het maaiveld; | | | | 2 | W | N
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

### flemish-rainwater-decree-2023 p-0b10f6680b331fa6ea4ad361 (context by lk-b3170017-b064-48d7-94f1-e17330faafda)

```text
Hoofdstuk 5. Wijzigingsbepalingen (... - ...)
```

### flemish-rainwater-decree-2023 p-4dc82e955b7e7db11736821e (cited by lk-b3170017-b064-48d7-94f1-e17330faafda)

```text
Artikel 13. ( 02/10/2023 - ... )
Relaties naar artikelen
Type Datum Opschrift Art.
Wijzigt 16/07/2010 Besluit van de Vlaamse Regering tot bepaling van [stedenbouwkundige] handelingen waarvoor geen [omgevingsvergunning] nodig is 2.1.
Inhoud
In artikel 2.1 van het besluit van de Vlaamse Regering van 16 juli 2010 tot bepaling van stedenbouwkundige handelingen waarvoor geen omgevingsvergunning nodig is, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 17 juli 2020, worden de volgende wijzigingen doorgevoerd:
1° aan punt 8° wordt de volgende zinsnede toegevoegd:
“en voor zover het hemelwater dat op de niet-overdekte constructies valt, op natuurlijke wijze op het eigen goed in de bodem infiltreert”;
2° het punt 9° wordt vervangen door wat volgt:
“9° de strikt noodzakelijke toegangen tot en opritten naar het gebouw of de gebouwen, voor zover het hemelwater dat erop valt, op natuurlijke wijze op het eigen goed in de bodem infiltreert. Deze vrijstelling van vergunningsplicht geldt niet voor het overwelven of inbuizen van grachten;”;
3° aan punt 11° wordt de volgende zin toegevoegd:
“Het hemelwater dat op de bijgebouwen valt, infiltreert op natuurlijke wijze op het eigen goed in de bodem;”.
```

### flemish-rainwater-decree-2023 p-8faf2910091eda98ca68b45c (cited by lk-b3170017-b064-48d7-94f1-e17330faafda)

```text
Artikel 14. ( 02/10/2023 - ... )
Relaties naar artikelen
Type Datum Opschrift Art.
Wijzigt 16/07/2010 Besluit van de Vlaamse Regering tot bepaling van [stedenbouwkundige] handelingen waarvoor geen [omgevingsvergunning] nodig is 3.1.
Inhoud
In artikel 3.1 van hetzelfde besluit, gewijzigd bij de besluiten van de Vlaamse Regering van 27 november 2014, 15 juli 2016 en 7 mei 2021, wordt het punt 8° vervangen door wat volgt:
“8° de strikt noodzakelijke toegangen tot en opritten naar het gebouw of de gebouwen, voor zover het hemelwater dat erop valt, op natuurlijke wijze op het eigen goed in de bodem infiltreert. Deze vrijstelling van vergunningsplicht geldt niet voor het overwelven of inbuizen van grachten;”.
```

### flemish-rainwater-decree-2023 p-2b787a53633803d64dc26bf8 (context by lk-b3170017-b064-48d7-94f1-e17330faafda)

```text
Artikel 15. ( 02/10/2023 - ... )
Relaties naar artikelen
Type Datum Opschrift Art.
Wijzigt 16/07/2010 Besluit van de Vlaamse Regering tot bepaling van [stedenbouwkundige] handelingen waarvoor geen [omgevingsvergunning] nodig is 4.4.
Inhoud
Aan artikel 4.4 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 15 juli 2016, wordt een punt 6° toegevoegd, dat luidt als volgt:
“6° het hemelwater dat op de constructies valt, infiltreert op natuurlijke wijze op het eigen goed in de bodem.”.
```

### flemish-rainwater-decree-2023 p-ed6c05103523fcca6b93f65d (cited by lk-b3170017-b064-48d7-94f1-e17330faafda)

```text
Artikel 16. ( 02/10/2023 - ... )
Relaties naar artikelen
Type Datum Opschrift Art.
Wijzigt 16/07/2010 Besluit van de Vlaamse Regering tot bepaling van [stedenbouwkundige] handelingen waarvoor geen [omgevingsvergunning] nodig is 5.2.
Inhoud
In artikel 5.2 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 17 januari 2014 en gewijzigd bij de besluiten van de Vlaamse Regering van 27 november 2015, 15 juli 2016, 7 mei 2021 en 25 november 2022, wordt het punt 3° vervangen door wat volgt:
“3° de strikt noodzakelijke toegangen tot en opritten naar de agrarische bedrijfsgebouwen, inclusief de bedrijfswoning, voor zover het hemelwater dat erop valt, op natuurlijke wijze op het eigen goed in de bodem infiltreert. Deze vrijstelling van vergunningsplicht geldt niet voor het overwelven of inbuizen van grachten;”.
```

### flemish-rainwater-decree-2023 p-857b0d04ecf6d4978f69fcaa (context by lk-b3170017-b064-48d7-94f1-e17330faafda)

```text
Artikel 17. ( 02/10/2023 - ... )
Relaties naar artikelen
Type Datum Opschrift Art.
Wijzigt 16/07/2010 Besluit van de Vlaamse Regering tot bepaling van [stedenbouwkundige] handelingen waarvoor geen [omgevingsvergunning] nodig is 8.2.
Inhoud
In artikel 8.2 van hetzelfde besluit, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 28 september 2018, wordt punt 7° hernomen in de volgende lezing:
“7° het hemelwater dat op de gebouwen, constructies en verhardingen valt, infiltreert op natuurlijke wijze op het eigen goed in de bodem.”.
```

