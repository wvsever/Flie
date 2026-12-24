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
  "detail": "run by the remote factory executor at 451198054bfc6a2d44c4738fe9e9a695e64d15a3"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.1,
  "detail": "run by the remote factory executor at 451198054bfc6a2d44c4738fe9e9a695e64d15a3"
 }
]
```

## lk-973f8ede-2f38-43e8-ab1d-c1164f78f106

- inputSha256: `ed3dc2435a8df392117f03a0811b0adc0845b16a42d7413fdca7f09b8f1ebb31`
- dependencyDigests: `{}`
- passages: cash-wage-payment-royal-decree-2015-12-26/p-c9377d0c3df0ab2ba98e7426 (cited), cash-wage-payment-royal-decree-2015-12-26/p-b293c82364029c9befa72259 (cited), cash-wage-payment-royal-decree-2015-12-26/p-71e84d16370dda74282c0e05 (cited), cash-wage-payment-royal-decree-2015-12-26/p-e99ab5c9a81a95298db07760 (cited), cash-wage-payment-royal-decree-2015-12-26/p-034f54f9117333a529829fbf (context), cash-wage-payment-royal-decree-2015-12-26/p-8495c8a99acb297e84839ffd (cited), cash-wage-payment-royal-decree-2015-12-26/p-b68f46e658f13d2b70ebc568 (context), cash-wage-payment-royal-decree-2015-12-26/p-abe1e10fe9a8f102dd41c3a6 (context), cash-wage-payment-royal-decree-2015-12-26/p-0d7fe93b1330172fe6517217 (cited), cash-wage-payment-royal-decree-2015-12-26/p-9762e98d70dd671202b612a6 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-973f8ede-2f38-43e8-ab1d-c1164f78f106","kind":"obligation","title":"Royal decree of 26 December 2015: a sectoral implicit agreement or custom on cash payment of wages counts only if notified, not contested and published under that decree; cash payment ends two months after a published contestation or termination","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"cash-wage-payment-royal-decree-2015-12-26","passageId":"p-b293c82364029c9befa72259","quote":"Elke in het bevoegde paritair orgaan vertegenwoordigde organisatie beschikt over een termijn van twaalf maanden na de bekendmaking van de voornoemde wet van 23 augustus 2015"},{"id":"e2","sourceId":"cash-wage-payment-royal-decree-2015-12-26","passageId":"p-71e84d16370dda74282c0e05","quote":"beschikt over een termijn van zes maanden na de kennisgeving bedoeld in artikel 2 om het sectoraal impliciet akkoord te betwisten of het sectoraal gebruik te verwerpen"},{"id":"e3","sourceId":"cash-wage-payment-royal-decree-2015-12-26","passageId":"p-b293c82364029c9befa72259","quote":"De kennisgeving gebeurt aan de voorzitter van het paritair orgaan bij aangetekend schrijven."},{"id":"e4","sourceId":"cash-wage-payment-royal-decree-2015-12-26","passageId":"p-c9377d0c3df0ab2ba98e7426","quote":"Een impliciet akkoord of gebruik inzake de uitbetaling van het loon van hand tot hand in de sector dient te worden vastgesteld en bekendgemaakt overeenkomstig de procedure en de nadere regels als bepaald bij dit besluit."},{"id":"e5","sourceId":"cash-wage-payment-royal-decree-2015-12-26","passageId":"p-e99ab5c9a81a95298db07760","quote":"Bij gebrek aan een gemotiveerde negatieve reactie in de vorm en binnen de termijn als bedoeld in artikel 3"},{"id":"e6","sourceId":"cash-wage-payment-royal-decree-2015-12-26","passageId":"p-e99ab5c9a81a95298db07760","quote":"Het sectoraal impliciet akkoord of het sectoraal gebruik, evenals de beschrijving ervan, worden bekendgemaakt op de website van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg."},{"id":"e7","sourceId":"cash-wage-payment-royal-decree-2015-12-26","passageId":"p-c9377d0c3df0ab2ba98e7426","quote":"Het loon kan echter van hand tot hand worden uitbetaald, voor zover deze modaliteit is bepaald bij een in een paritair orgaan gesloten collectieve arbeidsovereenkomst, of door een impliciet akkoord of gebruik in de sector."},{"id":"e8","sourceId":"cash-wage-payment-royal-decree-2015-12-26","passageId":"p-71e84d16370dda74282c0e05","quote":"De uitbetaling van het loon van hand tot hand is niet meer toegestaan na verloop van een termijn van twee maanden te rekenen vanaf de dag van deze bekendmaking."},{"id":"e9","sourceId":"cash-wage-payment-royal-decree-2015-12-26","passageId":"p-8495c8a99acb297e84839ffd","quote":"kan een overeenkomstig artikel 4 vastgesteld en bekendgemaakt sectoraal impliciet akkoord of sectoraal gebruik opzeggen."},{"id":"e10","sourceId":"cash-wage-payment-royal-decree-2015-12-26","passageId":"p-8495c8a99acb297e84839ffd","quote":"De uitbetaling van het loon van hand tot hand is niet meer toegestaan na verloop van een termijn van twee maanden te rekenen vanaf de dag van deze bekendmaking."},{"id":"e11","sourceId":"cash-wage-payment-royal-decree-2015-12-26","passageId":"p-0d7fe93b1330172fe6517217","quote":"Inwerkingtreding : 29 januari 2016"}],"actor":{"text":"Organisations represented in the competent joint body, and its chair.","evidenceIds":["e1","e2","e3"]},"action":{"text":"An organisation represented in the joint body notifies the implicit agreement or custom, with a description, to the chair by registered letter; without a reasoned negative reaction the joint body takes note of it and it is published, with its description, on the website of the FOD WASO.","evidenceIds":["e4","e1","e5","e6","e3"]},"conditions":[{"text":"A collective agreement concluded in a joint body does not need this procedure; it applies to an implicit agreement or a custom.","evidenceIds":["e7","e4"]}],"exceptions":[{"text":"Contestation: each represented organisation may contest the implicit agreement or reject the custom by a reasoned reaction within six months of the notification. That is published, and cash payment is no longer allowed two months after the day of publication.","evidenceIds":["e2","e8"]},{"text":"Termination: a represented organisation may later terminate a published implicit agreement or custom, with reasons. That is published, and cash payment is no longer allowed two months after the day of publication.","evidenceIds":["e9","e10"]}],"timing":[{"text":"Notification was possible during twelve months after the publication of the Act of 23 August 2015. The archive does not hold that Act or its publication date.","evidenceIds":["e1"]},{"text":"In force since 29 January 2016 (Justel header).","evidenceIds":["e11"]}],"limitations":["Archived consolidated Justel text of the Act of 12 April 1965 on the protection of workers' wages (legislation; Justel text updated to 14 April 2026). The passages have no recorded versionId. The royal decrees of 5 March 1986 (arts. 1 and 3) and 26 December 2015 (arts. 1 to 5) were read and are cited; other implementing decrees, later amendments, the authentic Belgian Official Gazette wording and current applicability were not verified.","The notices on the FOD WASO website are not archived, so whether an implicit agreement or custom was published for joint committee 124 is UNKNOWN.","Split on 23 December 2026 from lk-c20d2f0c-a3dc-4076-8657-4621c6776516; this record states only the procedure for a sectoral implicit agreement or custom on cash payment.","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-c20d2f0c-a3dc-4076-8657-4621c6776516","evidenceIds":["e4"],"note":"Atomic successor: the procedure for a sectoral implicit agreement or custom on cash payment."}]}
```

## lk-a91cd289-a844-4cfb-85a8-39cdb55c2160

- inputSha256: `b6498fca76580a0d0ff190a994847e6ae4694118865d3c4723c16af2aa7b08b5`
- dependencyDigests: `{}`
- passages: fire-safety-royal-decree-1994/p-b9dca0cac0892553208bed84 (context), fire-safety-royal-decree-1994/p-3263ada213a4e01118f846d1 (cited), fire-safety-royal-decree-1994/p-2b875e301a928e0600cc0a97 (context), fire-safety-royal-decree-1994/p-c9132d78cf8069fe6fb3f442 (context), fire-safety-royal-decree-1994/p-8ae280be87ceb59a7c68ba7c (cited), fire-safety-royal-decree-1994/p-097bcd5d7ec882c4a7d2202b (cited), fire-safety-royal-decree-1994/p-3ef6aee48e5bf3bcc7717fc2 (cited), fire-safety-royal-decree-1994/p-926f7104e483401b3cace260 (context), fire-safety-royal-decree-1994/p-cf0feb19503e93013f112731 (cited), fire-safety-royal-decree-1994/p-82402def7f88840bbc03af64 (context), fire-safety-royal-decree-1994/p-91b384087c9ead6fedf813f5 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-a91cd289-a844-4cfb-85a8-39cdb55c2160","kind":"prohibition","title":"Combustion appliances in stairs and escape routes","jurisdiction":"BE","regulatoryIds":["REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"fire-safety-royal-decree-1994","passageId":"p-3263ada213a4e01118f846d1","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op de stookafdelingen bedoeld in het punt 5.1.2.2 van de bijlagen 2/1, 3/1 en 4/1 van dit besluit."},{"id":"e2","sourceId":"fire-safety-royal-decree-1994","passageId":"p-3263ada213a4e01118f846d1","quote":"Verbrandingstoestellen mogen niet worden geïnstalleerd in trappenhuizen en evacuatiewegen."},{"id":"e3","sourceId":"fire-safety-royal-decree-1994","passageId":"p-8ae280be87ceb59a7c68ba7c","quote":"Voor de gebouwen waarvoor de aanvraag voor de bouw werd ingediend vóór 1 juli 2022, gelden de volgende afwijkende bepalingen:"},{"id":"e4","sourceId":"fire-safety-royal-decree-1994","passageId":"p-097bcd5d7ec882c4a7d2202b","quote":"- Punt 4.3: Niet van toepassing op verbrandingstoestellen die vóór 1 juli 2022 zijn geïnstalleerd;"},{"id":"e5","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de op te richten gebouwen;"},{"id":"e6","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de uitbreidingen aan bestaande gebouwen maar beperkt tot het gedeelte van de uitbreiding."},{"id":"e7","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"De basisnormen zijn niet van toepassing op bestaande gebouwen."},{"id":"e8","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de hoge en middelhoge gebouwen waarvoor de bouwaanvraag werd ingediend vóór 26 mei 1995;"},{"id":"e9","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de lage gebouwen waarvoor de bouwaanvraag werd ingediend vóór 1 januari 1998."},{"id":"e10","sourceId":"fire-safety-royal-decree-1994","passageId":"p-3ef6aee48e5bf3bcc7717fc2","quote":"(5)<KB 2022-05-20/16, art. 52, 010; Inwerkingtreding : 01-07-2022>"}],"actor":{"text":"Not named in the text.","evidenceIds":["e2"]},"action":{"text":"Combustion appliances may not be installed in stairwells and evacuation routes.","evidenceIds":["e2"]},"conditions":[{"text":"Applies only to heating departments referred to in point 5.1.2.2 of annexes 2/1, 3/1 and 4/1 (annex 7, point 4.2); that point is archived only as an image, so which installations it covers stays unknown. Point 4.2 does not refer to industrial buildings under annex 6.","evidenceIds":["e1"]},{"text":"The annexes apply only to buildings to be constructed and to extensions of existing buildings, limited to the extension (art. 1); they do not apply to existing buildings, that is high and medium-high buildings whose building application was submitted before 26 May 1995 and low buildings whose building application was submitted before 1 January 1998.","evidenceIds":["e5","e6","e7","e8","e9"]}],"exceptions":[{"text":"For buildings whose building application was submitted before 1 July 2022, point 4.3 does not apply to combustion appliances installed before that date (point 4.9).","evidenceIds":["e3","e4"]}],"timing":[{"text":"Chapter 4 of annex 7 was inserted by the royal decree of 20 May 2022 (art. 52), in force from 1 July 2022; point 4.9 sets the derogations for buildings whose building application was submitted before that date.","evidenceIds":["e10"]}],"limitations":["Chapter 4 points 4.2–4.3; verify annex classification, permit dates, derogations and original annex.","Annexes 1, 2/1, 3/1 and 4/1 are archived only as images, so the content of point 5.1.2.2 and the definitions of heating department (stookafdeling), boiler room (stooklokaal) and fuel storage room are UNKNOWN here. The royal decree of 20 May 2022 is not archived; its date of effect rests on the consolidation footnote. Regional rules may add requirements.","Archived source wording only. Verify authentic publication, later amendments, effective dates, related provisions and actual applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule.","Point 4.9 transition explicitly recorded.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from fire-safety-royal-decree-1994 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","Change on 23 December 2026: scope of chapter 4 (point 4.2, art. 1 and the start on 1 July 2022) is stated as conditions and timing, and each claim cites only the quotations that support it."]}
```

## lk-abe0e395-7735-4f33-80c0-8308ea63866e

- inputSha256: `ecfbd8eed7f0de02e132b4ede719e7e92eff007fa4a7ffaa0834c4d9f16146ed`
- dependencyDigests: `{}`
- passages: annual-holidays-royal-decree-1967/p-e7f62625578fea8ae7a1b4e5 (context), annual-holidays-royal-decree-1967/p-b563d7be23efc5f483a5a830 (cited), annual-holidays-royal-decree-1967/p-e72a9447833bca47e7aa0279 (context), annual-holidays-royal-decree-1967/p-b3b345445c098451124d5f48 (context), annual-holidays-royal-decree-1967/p-b1c7894082b53cdb63c9edbd (cited), annual-holidays-royal-decree-1967/p-1667f3c115106c9eb61dc4d0 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-abe0e395-7735-4f33-80c0-8308ea63866e","kind":"threshold","title":"Royal decree 30 March 1967 art. 19: conditions for a manual worker to obtain assimilation (contract on the day before the period; no full-quarter unpaid leave)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-b563d7be23efc5f483a5a830","quote":"Om gelijkstelling te bekomen moet de arbeider aan de volgende voorwaarden voldoen :"},{"id":"e2","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-b563d7be23efc5f483a5a830","quote":"verbonden zijn door een arbeids- of leerovereenkomst op de dag waarop geacht wordt normale werkelijke arbeid te verrichten die de eerste dag der gelijkstelbare periode voorafgaat."},{"id":"e3","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-b563d7be23efc5f483a5a830","quote":"De arbeiders worden geacht aan deze voorwaarde te voldoen, zo zij op de bij deze bepaling vastgestelde dag een vergoeding voor bestaanszekerheid"},{"id":"e4","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-b563d7be23efc5f483a5a830","quote":"niet in verlof zonder wedde geweest zijn gedurende het volledig gedeelte van het kwartaal voorafgaand aan de gelijk te stellen periode"},{"id":"e5","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-b563d7be23efc5f483a5a830","quote":"De in § 1 bepaalde voorwaarden zijn niet vereist voor de in artikel 16, 1°, bedoelde werknemer, wanneer een nieuwe volledige tijdelijke ongeschiktheid zich voordoet na een periode van gedeeltelijke tijdelijke ongeschiktheid tijdens welke de werknemer geen arbeid heeft kunnen verrichten."},{"id":"e6","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-b1c7894082b53cdb63c9edbd","quote":"1° een arbeidsongeval of beroepsziekte, aanleiding gevend tot schadeloosstelling;"}],"actor":{"text":"A manual worker seeking assimilation of interruption days.","evidenceIds":["e1"]},"action":{"text":"Must meet the listed conditions to obtain assimilation.","evidenceIds":["e1"]},"conditions":[{"text":"Bound by an employment or apprenticeship contract on the day of presumed normal work preceding the first day of the assimilable period (also met if receiving a subsistence-security allowance that day).","evidenceIds":["e2","e3"]},{"text":"Not on unpaid leave during the whole part of the quarter preceding the period to be assimilated (the whole preceding quarter if the period starts in the first month).","evidenceIds":["e4"]}],"exceptions":[{"text":"The conditions do not apply to a worker referred to in art. 16, 1° (accident at work or occupational disease giving rise to compensation) when a new full temporary incapacity follows a period of partial temporary incapacity during which the worker could not work.","evidenceIds":["e5","e6"]}],"limitations":["Justel consolidated Dutch text of the royal decree of 30 March 1967 as archived (text updated to 18 October 2023). Amendments after that date, the current consolidated version, effective dates of each insertion and the authentic Belgian Official Gazette publication were not verified.","Research proposition only, not legal advice; empty arrays do not establish absence of conditions or exceptions. No executable rule.","The subsistence-security allowance mentioned is relevant to construction (sector fund allowances), but the fund was not identified here. Military-duty variant (30-day rule) not summarised.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from annual-holidays-royal-decree-1967 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","Change on 23 December 2026: the exception now covers occupational disease as well as accidents at work, with the text of art. 16, 1°."]}
```

## lk-af0a5504-9bc5-43a8-88ae-70646327bd19

- inputSha256: `af3d48e9ba72abe0e7f9fbd0577a2488ea8cf1709ecd5ef16878d3679c143dbb`
- dependencyDigests: `{}`
- passages: fire-safety-royal-decree-1994/p-b9dca0cac0892553208bed84 (context), fire-safety-royal-decree-1994/p-3263ada213a4e01118f846d1 (cited), fire-safety-royal-decree-1994/p-2b875e301a928e0600cc0a97 (cited), fire-safety-royal-decree-1994/p-78eef66e950c559626319777 (context), fire-safety-royal-decree-1994/p-c9132d78cf8069fe6fb3f442 (context), fire-safety-royal-decree-1994/p-8ae280be87ceb59a7c68ba7c (cited), fire-safety-royal-decree-1994/p-097bcd5d7ec882c4a7d2202b (cited), fire-safety-royal-decree-1994/p-3ef6aee48e5bf3bcc7717fc2 (cited), fire-safety-royal-decree-1994/p-926f7104e483401b3cace260 (context), fire-safety-royal-decree-1994/p-cf0feb19503e93013f112731 (cited), fire-safety-royal-decree-1994/p-82402def7f88840bbc03af64 (context), fire-safety-royal-decree-1994/p-91b384087c9ead6fedf813f5 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-af0a5504-9bc5-43a8-88ae-70646327bd19","kind":"obligation","title":"Gas boiler-room automatic fuel cutoff valve location","jurisdiction":"BE","regulatoryIds":["REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"fire-safety-royal-decree-1994","passageId":"p-3263ada213a4e01118f846d1","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op de stookafdelingen bedoeld in het punt 5.1.2.2 van de bijlagen 2/1, 3/1 en 4/1 van dit besluit."},{"id":"e2","sourceId":"fire-safety-royal-decree-1994","passageId":"p-2b875e301a928e0600cc0a97","quote":"4.5 Stooklokalen met verbrandingstoestellen met een gecumuleerd verbrandingsdebiet groter dan of gelijk aan 75 kW"},{"id":"e3","sourceId":"fire-safety-royal-decree-1994","passageId":"p-2b875e301a928e0600cc0a97","quote":"4.5.2 Stooklokalen die gevoed worden met gasvormige brandstof"},{"id":"e4","sourceId":"fire-safety-royal-decree-1994","passageId":"p-2b875e301a928e0600cc0a97","quote":"4.5.2.1 De energietoevoer (elektrisch en brandstof) van het stooklokaal is uitgerust met een automatische uitschakeling."},{"id":"e5","sourceId":"fire-safety-royal-decree-1994","passageId":"p-2b875e301a928e0600cc0a97","quote":"De automatische uitschakeling van de brandstoftoevoer wordt verzekerd door een magneetafsluiter die zich bevindt:"},{"id":"e6","sourceId":"fire-safety-royal-decree-1994","passageId":"p-2b875e301a928e0600cc0a97","quote":"- hetzij in het stooklokaal waar de gastoevoerleiding binnenkomt;"},{"id":"e7","sourceId":"fire-safety-royal-decree-1994","passageId":"p-2b875e301a928e0600cc0a97","quote":"- hetzij in open lucht."},{"id":"e8","sourceId":"fire-safety-royal-decree-1994","passageId":"p-8ae280be87ceb59a7c68ba7c","quote":"Voor de gebouwen waarvoor de aanvraag voor de bouw werd ingediend vóór 1 juli 2022, gelden de volgende afwijkende bepalingen:"},{"id":"e9","sourceId":"fire-safety-royal-decree-1994","passageId":"p-097bcd5d7ec882c4a7d2202b","quote":"- Punten 4.5.2.1, 4.5.2.3 en 4.5.2.4: Enkel van toepassing op stooklokalen waarin één of meerdere verbrandingstoestellen geïnstalleerd of gemoderniseerd werden vanaf 1 juli 2022;"},{"id":"e10","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de op te richten gebouwen;"},{"id":"e11","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de uitbreidingen aan bestaande gebouwen maar beperkt tot het gedeelte van de uitbreiding."},{"id":"e12","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"De basisnormen zijn niet van toepassing op bestaande gebouwen."},{"id":"e13","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de hoge en middelhoge gebouwen waarvoor de bouwaanvraag werd ingediend vóór 26 mei 1995;"},{"id":"e14","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de lage gebouwen waarvoor de bouwaanvraag werd ingediend vóór 1 januari 1998."},{"id":"e15","sourceId":"fire-safety-royal-decree-1994","passageId":"p-3ef6aee48e5bf3bcc7717fc2","quote":"(5)<KB 2022-05-20/16, art. 52, 010; Inwerkingtreding : 01-07-2022>"}],"actor":{"text":"Not named in the text; the requirement concerns the fuel supply of a gas-fuelled boiler room.","evidenceIds":["e4","e5"]},"action":{"text":"The solenoid valve that ensures the automatic shutdown of the fuel supply is placed in the boiler room where the gas supply line enters, or in the open air.","evidenceIds":["e4","e5","e6","e7"]},"conditions":[{"text":"Applies only to heating departments referred to in point 5.1.2.2 of annexes 2/1, 3/1 and 4/1 (annex 7, point 4.2); that point is archived only as an image, so which installations it covers stays unknown. Point 4.2 does not refer to industrial buildings under annex 6.","evidenceIds":["e1"]},{"text":"The annexes apply only to buildings to be constructed and to extensions of existing buildings, limited to the extension (art. 1); they do not apply to existing buildings, that is high and medium-high buildings whose building application was submitted before 26 May 1995 and low buildings whose building application was submitted before 1 January 1998.","evidenceIds":["e10","e11","e12","e13","e14"]},{"text":"The boiler room contains combustion appliances with a cumulative combustion input of at least 75 kW (point 4.5).","evidenceIds":["e2"]},{"text":"The boiler room is supplied with gaseous fuel (point 4.5.2).","evidenceIds":["e3"]}],"exceptions":[{"text":"For buildings whose building application was submitted before 1 July 2022, point 4.5.2.1 applies only to boiler rooms in which one or more combustion appliances were installed or modernised from 1 July 2022 (point 4.9).","evidenceIds":["e8","e9"]}],"timing":[{"text":"Chapter 4 of annex 7 was inserted by the royal decree of 20 May 2022 (art. 52), in force from 1 July 2022; point 4.9 sets the derogations for buildings whose building application was submitted before that date.","evidenceIds":["e15"]}],"quantities":[{"text":"Threshold: cumulative combustion input of at least 75 kW.","evidenceIds":["e2"]}],"limitations":["Point 4.5.2.1; the duty to have the automatic shutdown is recorded in lk-77c74e56-3bb9-49bc-8cb1-6f820de55c28.","Annexes 1, 2/1, 3/1 and 4/1 are archived only as images, so the content of point 5.1.2.2 and the definitions of heating department (stookafdeling), boiler room (stooklokaal) and fuel storage room are UNKNOWN here. The royal decree of 20 May 2022 is not archived; its date of effect rests on the consolidation footnote. Regional rules may add requirements.","Archived wording only; verify authentic publication, applicable version, building and annex classification, project dates and cross-referenced standards. Not an executable rule.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from fire-safety-royal-decree-1994 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","Change on 23 December 2026: scope of chapter 4 (point 4.2, art. 1 and the start on 1 July 2022) is stated as conditions and timing, and each claim cites only the quotations that support it."]}
```

## lk-b0c17535-4ae3-4f21-a207-8af17a459cd6

- inputSha256: `2cae5b7fc7b9adaa1282516bcfae4673e87e6bd53294e605ebbd9691c4cf723c`
- dependencyDigests: `{}`
- passages: fire-safety-royal-decree-1994/p-b9dca0cac0892553208bed84 (context), fire-safety-royal-decree-1994/p-3263ada213a4e01118f846d1 (cited), fire-safety-royal-decree-1994/p-2b875e301a928e0600cc0a97 (cited), fire-safety-royal-decree-1994/p-78eef66e950c559626319777 (context), fire-safety-royal-decree-1994/p-c9132d78cf8069fe6fb3f442 (context), fire-safety-royal-decree-1994/p-8ae280be87ceb59a7c68ba7c (cited), fire-safety-royal-decree-1994/p-097bcd5d7ec882c4a7d2202b (cited), fire-safety-royal-decree-1994/p-3ef6aee48e5bf3bcc7717fc2 (cited), fire-safety-royal-decree-1994/p-926f7104e483401b3cace260 (context), fire-safety-royal-decree-1994/p-cf0feb19503e93013f112731 (cited), fire-safety-royal-decree-1994/p-82402def7f88840bbc03af64 (context), fire-safety-royal-decree-1994/p-91b384087c9ead6fedf813f5 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b0c17535-4ae3-4f21-a207-8af17a459cd6","kind":"prohibition","title":"Permitted equipment in large combustion boiler rooms","jurisdiction":"BE","regulatoryIds":["REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"fire-safety-royal-decree-1994","passageId":"p-3263ada213a4e01118f846d1","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op de stookafdelingen bedoeld in het punt 5.1.2.2 van de bijlagen 2/1, 3/1 en 4/1 van dit besluit."},{"id":"e2","sourceId":"fire-safety-royal-decree-1994","passageId":"p-2b875e301a928e0600cc0a97","quote":"4.5 Stooklokalen met verbrandingstoestellen met een gecumuleerd verbrandingsdebiet groter dan of gelijk aan 75 kW"},{"id":"e4","sourceId":"fire-safety-royal-decree-1994","passageId":"p-2b875e301a928e0600cc0a97","quote":"Alleen de volgende uitrustingen zijn toegelaten in de stooklokalen met verbrandingstoestellen met een gecumuleerd verbrandingsdebiet groter dan of gelijk aan 75 kW :"},{"id":"e5","sourceId":"fire-safety-royal-decree-1994","passageId":"p-2b875e301a928e0600cc0a97","quote":"- toestellen die rechtstreeks betrokken zijn bij de werking van de verbrandingstoestellen, zoals laders, inrichtingen voor het behandelen van de as en individuele tweedetrapsdrukregelaars bedoeld in de uitzondering opgenomen in punt 4.4;"},{"id":"e6","sourceId":"fire-safety-royal-decree-1994","passageId":"p-2b875e301a928e0600cc0a97","quote":"- elektrische toestellen bestemd voor de centrale verwarming of voor de productie van warm water, zoals elektrische warmtepompen, elektrische ketels en elektrische warmwatertoestellen;"},{"id":"e7","sourceId":"fire-safety-royal-decree-1994","passageId":"p-2b875e301a928e0600cc0a97","quote":"- toestellen die deel uitmaken van de centrale verwarmingsinstallatie of van de installatie voor het aanmaken van warm water, zoals pomp, circulatiepompen, hydrofoorgroep, warmtewisselaar, warmwateraccumulator, toestel voor de brandstofbehandeling (voorverwarmer, filter, pomp, ... ), watermeter en elektriciteitsbord dat enkel de stookafdeling bedient;"},{"id":"e8","sourceId":"fire-safety-royal-decree-1994","passageId":"p-2b875e301a928e0600cc0a97","quote":"- taakgerichte uitrustingen, zoals kunstlicht en gasmeter, en de veiligheidsuitrustingen, zoals de brandbestrijdingsmiddelen, die enkel de stookafdeling bedienen;"},{"id":"e9","sourceId":"fire-safety-royal-decree-1994","passageId":"p-2b875e301a928e0600cc0a97","quote":"- ventilatie-uitrustingen die enkel de stookafdeling bedienen;"},{"id":"e10","sourceId":"fire-safety-royal-decree-1994","passageId":"p-2b875e301a928e0600cc0a97","quote":"- uitrustingen voor de behandeling van water, zoals filter en waterverzachter."},{"id":"e11","sourceId":"fire-safety-royal-decree-1994","passageId":"p-8ae280be87ceb59a7c68ba7c","quote":"Voor de gebouwen waarvoor de aanvraag voor de bouw werd ingediend vóór 1 juli 2022, gelden de volgende afwijkende bepalingen:"},{"id":"e12","sourceId":"fire-safety-royal-decree-1994","passageId":"p-097bcd5d7ec882c4a7d2202b","quote":"- Punten 4.5.1 en 4.6.1: Niet van toepassing op uitrustingen die vóór 1 juli 2022 zijn geïnstalleerd;"},{"id":"e13","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de op te richten gebouwen;"},{"id":"e14","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de uitbreidingen aan bestaande gebouwen maar beperkt tot het gedeelte van de uitbreiding."},{"id":"e15","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"De basisnormen zijn niet van toepassing op bestaande gebouwen."},{"id":"e16","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de hoge en middelhoge gebouwen waarvoor de bouwaanvraag werd ingediend vóór 26 mei 1995;"},{"id":"e17","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de lage gebouwen waarvoor de bouwaanvraag werd ingediend vóór 1 januari 1998."},{"id":"e18","sourceId":"fire-safety-royal-decree-1994","passageId":"p-3ef6aee48e5bf3bcc7717fc2","quote":"(5)<KB 2022-05-20/16, art. 52, 010; Inwerkingtreding : 01-07-2022>"}],"actor":{"text":"Not named in the text.","evidenceIds":["e4"]},"action":{"text":"Limit equipment to enumerated combustion-related devices, electric heating or hot-water devices, components of heating/hot-water systems, dedicated functional and safety equipment, dedicated ventilation and water-treatment equipment.","evidenceIds":["e4","e5","e6","e7","e8","e9","e10"]},"conditions":[{"text":"Applies only to heating departments referred to in point 5.1.2.2 of annexes 2/1, 3/1 and 4/1 (annex 7, point 4.2); that point is archived only as an image, so which installations it covers stays unknown. Point 4.2 does not refer to industrial buildings under annex 6.","evidenceIds":["e1"]},{"text":"The annexes apply only to buildings to be constructed and to extensions of existing buildings, limited to the extension (art. 1); they do not apply to existing buildings, that is high and medium-high buildings whose building application was submitted before 26 May 1995 and low buildings whose building application was submitted before 1 January 1998.","evidenceIds":["e13","e14","e15","e16","e17"]},{"text":"The boiler room contains combustion appliances with a cumulative combustion input of at least 75 kW (point 4.5).","evidenceIds":["e2"]}],"exceptions":[{"text":"For buildings whose building application was submitted before 1 July 2022, point 4.5.1 does not apply to equipment installed before that date.","evidenceIds":["e11","e12"]}],"timing":[{"text":"Chapter 4 of annex 7 was inserted by the royal decree of 20 May 2022 (art. 52), in force from 1 July 2022; point 4.9 sets the derogations for buildings whose building application was submitted before that date.","evidenceIds":["e18"]}],"quantities":[{"text":"Aggregate combustion input at least 75 kW.","evidenceIds":["e2"]}],"limitations":["Point 4.5.1; use exact listed categories and examples, not a general permission for unrelated equipment.","Annexes 1, 2/1, 3/1 and 4/1 are archived only as images, so the content of point 5.1.2.2 and the definitions of heating department (stookafdeling), boiler room (stooklokaal) and fuel storage room are UNKNOWN here. The royal decree of 20 May 2022 is not archived; its date of effect rests on the consolidation footnote. Regional rules may add requirements.","Archived wording only; verify authentic publication, applicable version, building and annex classification, project dates and cross-referenced standards. Not an executable rule.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from fire-safety-royal-decree-1994 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","Change on 23 December 2026: scope of chapter 4 (point 4.2, art. 1 and the start on 1 July 2022) is stated as conditions and timing, and each claim cites only the quotations that support it."]}
```

## lk-c03b8859-b6b8-4bd6-ba52-5a53312477cb

- inputSha256: `9973cc61993ce1023fc1007e4f871fe7e89d4811e8fd121a4891b082cc6f4786`
- dependencyDigests: `{}`
- passages: construction-works-act-1960/p-971950b6d9bd33b7075df9f9 (context), construction-works-act-1960/p-fe1d1ca5e81626ec3fc990c0 (cited), construction-works-act-1960/p-66615fc5718399624c7d620f (context), construction-works-royal-decree-1960-05-30/p-c474b06adb60ed23f2a2ad83 (context), construction-works-royal-decree-1960-05-30/p-a53ac31fc13dec29f4f3b1f5 (cited), construction-works-royal-decree-1960-05-30/p-f35ed04b5c8416c6b4d1eb87 (context), construction-works-royal-decree-1960-05-30/p-9c57da9b23a6f8e43487692d (cited), construction-works-royal-decree-1960-05-30/p-786add300069e82447109033 (cited), construction-works-royal-decree-1960-05-30/p-df5fbebc44bc66b44d5a9b63 (context), construction-works-act-1960/p-0c102377645fc933f9e8f671 (context), construction-works-act-1960/p-986609faabbe7913c762783c (cited), labour-act-2026-05-18/p-0e2672651bd0c1030ac0dcd7 (context), labour-act-2026-05-18/p-f3bbac31fd30bbde2ace9ece (cited), labour-act-2026-05-18/p-85e756603e1922d816b60b99 (context), labour-act-2026-05-18/p-ddac4ba095c1cfb9a5c6b7ed (context), labour-act-2026-05-18/p-c7941fd8be18b89d8707f501 (cited), labour-act-2026-05-18/p-478bf5d4b733f9310fa538a1 (context), labour-act-2026-05-18/p-76ba830dd18525c1bbaad57c (cited), labour-act-2026-05-18/p-1fbc7e78e4b43d985f8c49e7 (context), construction-works-royal-decree-1960-05-30/p-7f5d2994b4b36454c4b1b754 (context), construction-works-royal-decree-1960-05-30/p-a8ec6fa2ded1b9f9630fcd8f (context), construction-works-royal-decree-1960-05-30/p-0b8d738afd672004d74faf9d (cited), construction-works-royal-decree-1960-05-30/p-00683501716cb6211dd8b5f2 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-c03b8859-b6b8-4bd6-ba52-5a53312477cb","kind":"obligation","title":"Notice of construction work on Saturdays, Sundays or public holidays under a working-time derogation (Act of 6 April 1960, art. 5; royal decree of 30 May 1960, art. 2): when a derogation from working-time and rest-day rules is used to work outside the limits of art. 4, the Minister of Labour is informed by a letter to the social inspector of the district where the works take place, at the latest the day before the derogation is used, or within 24 hours after the works start when that was not possible; no notice is needed for a regime provided in the work rules, and an employer without work rules available at the place of the works cannot rely on the derogations","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"construction-works-act-1960","passageId":"p-fe1d1ca5e81626ec3fc990c0","quote":"Wanneer bij toepassing van deze afwijkende bepalingen het werk wordt uitgevoerd buiten de in artikel 4 gestelde perken, moet de Minister tot wiens bevoegdheid de arbeid behoort, op de hoogte worden gebracht op de wijze en binnen de termijn door de Koning vastgesteld, tenzij het een in het (arbeidsreglement) voorziene arbeidsregeling betreft."},{"id":"e2","sourceId":"construction-works-act-1960","passageId":"p-fe1d1ca5e81626ec3fc990c0","quote":"De werkgever die geen arbeidsreglement ter beschikking heeft op de plaats waar de werken worden uitgevoerd waarop deze wet van toepassing is, kan de afwijkingen bedoeld in het eerste lid niet inroepen."},{"id":"e3","sourceId":"construction-works-royal-decree-1960-05-30","passageId":"p-a53ac31fc13dec29f4f3b1f5","quote":"30 MEI 1960. - Koninklijk besluit getroffen in uitvoering van de wet van 6 april 1960 betreffende de uitvoering van bouwwerken"},{"id":"e4","sourceId":"construction-works-royal-decree-1960-05-30","passageId":"p-786add300069e82447109033","quote":"moet de Minister van Arbeid op de hoogte gebracht worden bij een aan de sociale inspecteur van het distrikt, waar de werken worden uitgevoerd, gericht schrijven ten laatste de dag voor deze waarop van de afwijkende bepalingen, bedoeld in de wetten en besluiten betreffende de arbeidsduur en de rustdagen, gebruik gemaakt wordt."},{"id":"e5","sourceId":"construction-works-royal-decree-1960-05-30","passageId":"p-786add300069e82447109033","quote":"Wanneer het niet mogelijk is geweest zich te houden aan het bepaalde in vorig lid"},{"id":"e6","sourceId":"construction-works-royal-decree-1960-05-30","passageId":"p-786add300069e82447109033","quote":"moet de Minister van Arbeid verwittigd worden binnen de vierentwintig uren welke volgen op het begin van uitvoering der werken."},{"id":"e7","sourceId":"construction-works-act-1960","passageId":"p-986609faabbe7913c762783c","quote":"(1)<W 2026-05-18/10, art. 19, 005; Inwerkingtreding : 01-06-2026>"},{"id":"e8","sourceId":"labour-act-2026-05-18","passageId":"p-f3bbac31fd30bbde2ace9ece","quote":"Art. 19. In artikel 4 van de wet van 6 april 1960 betreffende de uitvoering van bouwwerken wordt de bepaling onder 1° opgeheven."},{"id":"e9","sourceId":"labour-act-2026-05-18","passageId":"p-c7941fd8be18b89d8707f501","quote":"De afdelingen 1, 2, en 4 treden in werking op 1 juni 2026."},{"id":"e10","sourceId":"labour-act-2026-05-18","passageId":"p-76ba830dd18525c1bbaad57c","quote":"Art. 21. Artikel 1bis van het koninklijk besluit van 30 mei 1960, getroffen in uitvoering van de wet van 6 april 1960 betreffende de uitvoering van bouwwerken, ingevoegd bij koninklijk besluit van 20 mei 1980, wordt opgeheven."},{"id":"e11","sourceId":"construction-works-royal-decree-1960-05-30","passageId":"p-9c57da9b23a6f8e43487692d","quote":"<Opgeheven bij W 2026-05-18/10, art. 21, 002; Inwerkingtreding : 01-06-2026>"},{"id":"e12","sourceId":"construction-works-royal-decree-1960-05-30","passageId":"p-0b8d738afd672004d74faf9d","quote":"Gewijzigd artikel :1bis"}],"actor":{"text":"An employer carrying out covered construction works outside the limits of art. 4 under a working-time or rest-day derogation.","evidenceIds":["e1","e2"]},"action":{"text":"Inform the Minister of Labour by a letter addressed to the social inspector of the district where the works are carried out.","evidenceIds":["e1","e3","e4"]},"conditions":[{"text":"Applies when, under the derogating working-time or rest-day provisions, work is carried out outside the limits of art. 4. From 1 June 2026 those limits are only Saturdays, Sundays and public holidays (art. 4, 2° to 4°), because art. 19 of the Act of 18 May 2026 repealed art. 4, 1°.","evidenceIds":["e1","e7","e8"]},{"text":"An employer without work rules available at the place of the works cannot rely on the derogations.","evidenceIds":["e2"]}],"exceptions":[{"text":"No notice is required where the working arrangement is provided for in the work rules (arbeidsreglement).","evidenceIds":["e1"]}],"timing":[{"text":"At the latest the day before the day on which the derogation is used.","evidenceIds":["e4"]},{"text":"Where that was not possible (notably in the cases of Labour Act arts. 24 § 1, 1° and 25), within 24 hours after the works start.","evidenceIds":["e5","e6"]},{"text":"The limits of art. 4 that trigger the notice are 2° to 4° only from 1 June 2026, the date on which art. 27 of the Act of 18 May 2026 brings art. 19 (section 4) into force; before that date work outside art. 4, 1° also counted. Art. 1bis of the royal decree was repealed by art. 21 of the same Act from the same date; arts. 2 to 5 of the decree, including the notice rule, were not amended by it (the decree's list of amendments names the Act of 18 May 2026 for art. 1bis only).","evidenceIds":["e7","e8","e9","e10","e11","e12"]}],"limitations":["Research packages rq-19c247afa707564800fa3d06d170cac8 (construction-works-act-1960; assigned passage p-fe1d1ca5e81626ec3fc990c0) and rq-087de8588abbbcafc57e68d4e6f68d0e (construction-works-royal-decree-1960-05-30; assigned passages p-a53ac31fc13dec29f4f3b1f5, p-786add300069e82447109033). Added on 10 December 2026 for the repeals: art. 4 of the Act (p-986609faabbe7913c762783c), art. 1bis and the list of amendments of the decree (p-9c57da9b23a6f8e43487692d, p-0b8d738afd672004d74faf9d) and arts. 19, 21 and 27 of the Act of 18 May 2026 (labour-act-2026-05-18, p-f3bbac31fd30bbde2ace9ece, p-76ba830dd18525c1bbaad57c, p-c7941fd8be18b89d8707f501); that arts. 19 and 21 sit in section 4 was read in its headings (see lk-1e0a77f8-2b09-4a89-9c29-13ef04dbfcbd).","Source: Justel consolidated Dutch text of the Act of 6 April 1960 on the execution of construction works, updated to 1 June 2026. Art. 4, 1° and art. 4bis were repealed by the Act of 18 May 2026 from 1 June 2026; their earlier wording is not in the copy. Amendments published after the copies' update date of 1 June 2026 could not be checked on 10 December 2026 (the Justel site answered this environment with a bot check); on the saved texts the quoted provisions are the version in force on 10 December 2026, so far as no later amendment exists.","Source: Justel consolidated Dutch text of the royal decree of 30 May 1960 implementing the Act of 6 April 1960, updated to 1 June 2026; its only listed amendment is the repeal of art. 1bis by the Act of 18 May 2026, whose earlier wording is not in the copy. The Act of 18 May 2026 does not amend Labour Act arts. 24 or 25, to which art. 2 refers. Which office is 'de sociale inspecteur van het distrikt' today and whether e-mail counts as a letter are not stated in the text.","The cases of Labour Act arts. 24 § 1, 1° and 25 are quoted only by reference; the decree's text in brackets was inserted by the royal decree of 20 May 1980. Which derogations exist and whether a joint-committee agreement counts as 'provided in the work rules' were not verified.","For Flie: when the office plans weekend or holiday work on a covered site, Flie could remind it of the notice deadline (day before, or 24 hours after start) and keep a dated copy of the letter. Flie sends nothing to the inspectorate and never claims the notice was received.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from labour-act-2026-05-18 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","Change on 23 December 2026: wording about the record's editing history was shortened; no legal content changed."]}
```

## lk-c4701093-8350-4bd0-9747-95b0c5d05876

- inputSha256: `15e9f04a44861f98d717d4b2eed0999621d0ff3a2d74b794f64044e3d945c353`
- dependencyDigests: `{}`
- passages: fire-safety-royal-decree-1994/p-3263ada213a4e01118f846d1 (cited), fire-safety-royal-decree-1994/p-2b875e301a928e0600cc0a97 (cited), fire-safety-royal-decree-1994/p-78eef66e950c559626319777 (context), fire-safety-royal-decree-1994/p-c9132d78cf8069fe6fb3f442 (context), fire-safety-royal-decree-1994/p-8ae280be87ceb59a7c68ba7c (cited), fire-safety-royal-decree-1994/p-097bcd5d7ec882c4a7d2202b (cited), fire-safety-royal-decree-1994/p-3ef6aee48e5bf3bcc7717fc2 (cited), fire-safety-royal-decree-1994/p-b9dca0cac0892553208bed84 (context), fire-safety-royal-decree-1994/p-926f7104e483401b3cace260 (context), fire-safety-royal-decree-1994/p-cf0feb19503e93013f112731 (cited), fire-safety-royal-decree-1994/p-82402def7f88840bbc03af64 (context), fire-safety-royal-decree-1994/p-91b384087c9ead6fedf813f5 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-c4701093-8350-4bd0-9747-95b0c5d05876","kind":"obligation","title":"Gas-fuelled boiler rooms of 75 kW or more: two ventilation openings to the open air, each at least 4 dm²","jurisdiction":"BE","regulatoryIds":["REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"fire-safety-royal-decree-1994","passageId":"p-2b875e301a928e0600cc0a97","quote":"4.5 Stooklokalen met verbrandingstoestellen met een gecumuleerd verbrandingsdebiet groter dan of gelijk aan 75 kW"},{"id":"e2","sourceId":"fire-safety-royal-decree-1994","passageId":"p-2b875e301a928e0600cc0a97","quote":"4.5.2 Stooklokalen die gevoed worden met gasvormige brandstof"},{"id":"e3","sourceId":"fire-safety-royal-decree-1994","passageId":"p-2b875e301a928e0600cc0a97","quote":"4.5.2.2 Het stooklokaal is voorzien van twee verluchtingsopeningen, één bovenaan, de andere onderaan, elk met een doorsnede van minstens 4 dm2. Deze verluchtingsopeningen verbinden het stooklokaal met de open lucht, hetzij rechtstreeks, hetzij via een kanaalstelsel."},{"id":"e4","sourceId":"fire-safety-royal-decree-1994","passageId":"p-8ae280be87ceb59a7c68ba7c","quote":"Voor de gebouwen waarvoor de aanvraag voor de bouw werd ingediend vóór 1 juli 2022, gelden de volgende afwijkende bepalingen:"},{"id":"e5","sourceId":"fire-safety-royal-decree-1994","passageId":"p-097bcd5d7ec882c4a7d2202b","quote":"- Punten 4.5.2.2, 4.6.2, 4.6.3 en 4.7: Niet van toepassing."},{"id":"e6","sourceId":"fire-safety-royal-decree-1994","passageId":"p-3263ada213a4e01118f846d1","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op de stookafdelingen bedoeld in het punt 5.1.2.2 van de bijlagen 2/1, 3/1 en 4/1 van dit besluit."},{"id":"e7","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de op te richten gebouwen;"},{"id":"e8","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de uitbreidingen aan bestaande gebouwen maar beperkt tot het gedeelte van de uitbreiding."},{"id":"e9","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"De basisnormen zijn niet van toepassing op bestaande gebouwen."},{"id":"e10","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de hoge en middelhoge gebouwen waarvoor de bouwaanvraag werd ingediend vóór 26 mei 1995;"},{"id":"e11","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de lage gebouwen waarvoor de bouwaanvraag werd ingediend vóór 1 januari 1998."},{"id":"e12","sourceId":"fire-safety-royal-decree-1994","passageId":"p-3ef6aee48e5bf3bcc7717fc2","quote":"(5)<KB 2022-05-20/16, art. 52, 010; Inwerkingtreding : 01-07-2022>"}],"actor":{"text":"Not named in the text; the requirement concerns a gas-fuelled boiler room.","evidenceIds":["e3"]},"action":{"text":"The boiler room has two ventilation openings, one at the top and one at the bottom, which connect it to the open air directly or through ducts.","evidenceIds":["e3"]},"conditions":[{"text":"Applies only to heating departments referred to in point 5.1.2.2 of annexes 2/1, 3/1 and 4/1 (annex 7, point 4.2); that point is archived only as an image, so which installations it covers stays unknown. Point 4.2 does not refer to industrial buildings under annex 6.","evidenceIds":["e6"]},{"text":"The annexes apply only to buildings to be constructed and to extensions of existing buildings, limited to the extension (art. 1); they do not apply to existing buildings, that is high and medium-high buildings whose building application was submitted before 26 May 1995 and low buildings whose building application was submitted before 1 January 1998.","evidenceIds":["e7","e8","e9","e10","e11"]},{"text":"The boiler room contains combustion appliances with a cumulative combustion input of at least 75 kW (point 4.5).","evidenceIds":["e1"]},{"text":"The boiler room is supplied with gaseous fuel (point 4.5.2).","evidenceIds":["e2"]}],"exceptions":[{"text":"Point 4.5.2.2 does not apply to buildings whose building application was submitted before 1 July 2022 (point 4.9).","evidenceIds":["e4","e5"]}],"timing":[{"text":"Chapter 4 of annex 7 was inserted by the royal decree of 20 May 2022 (art. 52), in force from 1 July 2022; point 4.9 sets the derogations for buildings whose building application was submitted before that date.","evidenceIds":["e12"]}],"quantities":[{"text":"Each opening has a cross-section of at least 4 dm².","evidenceIds":["e3"]},{"text":"Threshold: cumulative combustion input of at least 75 kW.","evidenceIds":["e1"]}],"limitations":["Chapter 4.5.2.2; gas density-specific placement and duct slope conditions require separate consideration.","Annexes 1, 2/1, 3/1 and 4/1 are archived only as images, so the content of point 5.1.2.2 and the definitions of heating department (stookafdeling), boiler room (stooklokaal) and fuel storage room are UNKNOWN here. The royal decree of 20 May 2022 is not archived; its date of effect rests on the consolidation footnote. Regional rules may add requirements.","Archived text only; verify authentic publication, permit date, applicable building and annex classification, derogations and amendments. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule.","Point 4.9 transition explicitly recorded.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from fire-safety-royal-decree-1994 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","Change on 23 December 2026: scope of chapter 4 (point 4.2, art. 1 and the start on 1 July 2022) is stated as conditions and timing, and each claim cites only the quotations that support it."]}
```

## lk-e31b338b-abb6-40dc-9500-8c5e75017ef4

- inputSha256: `d6bc29293ca7469b44ffcaf96777936e43f367e6eeacb47f863321a88f9b3de5`
- dependencyDigests: `{}`
- passages: brussels-road-works-implementing-decree-2019-04-04/p-8d2c1ee0dd387a23467869be (context), brussels-road-works-implementing-decree-2019-04-04/p-1977135873f09a92ec9c79a1 (cited), brussels-road-works-implementing-decree-2019-04-04/p-681c50a4a9f7b687ecc81a1b (context), brussels-roadworks-decree-2019-gazette-annexes/p-2d42965c9446107466a07bd7 (context), brussels-roadworks-decree-2019-gazette-annexes/p-6bb9998fec128aa6f4a6cb8a (cited), brussels-roadworks-decree-2019-gazette-annexes/p-88496abff0d920ab7642a225 (context), brussels-public-road-works-ordinance-2018/p-62803eb56b32de6f839c90c6 (context), brussels-public-road-works-ordinance-2018/p-94b97f2d540930087f62017f (cited), brussels-public-road-works-ordinance-2018/p-f2a90b4dc1681f077459cdb6 (context), brussels-road-works-implementing-decree-2019-04-04/p-b2ea597fe431a8a735bf41af (context), brussels-road-works-implementing-decree-2019-04-04/p-b774b981fd1356c7cd9919fe (cited), brussels-road-works-implementing-decree-2019-04-04/p-040749da36fb7d940c0050d3 (context), brussels-road-works-implementing-decree-2019-04-04/p-c44ba7ecb023e84fdf00ac30 (context), brussels-road-works-implementing-decree-2019-04-04/p-e5ddd191bd54c475d2df97c3 (cited), brussels-road-works-implementing-decree-2019-04-04/p-b7bb492d87aa2ebb3570b4a6 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-e31b338b-abb6-40dc-9500-8c5e75017ef4","kind":"threshold","title":"Brussels road-works decree of 4 April 2019, art. 35: a lane kept permanently free for fire and emergency medical vehicles between the site footprint and the opposite pavement is at least 3 m wide if the footprint is at most 20 m long, 3.5 m up to 50 m and 4 m beyond (except on roads 4 m wide or less); a turning zone of 11 m inner and 15 m outer radius is kept free where emergency vehicles may manoeuvre; the lane edge is at most 10 m from the façades; otherwise the SIAMU's opinion is attached to the authorisation application or start notice","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-1977135873f09a92ec9c79a1","quote":"Une zone de circulation est, en permanence, maintenue libre de tout obstacle entre l'emprise du chantier et le trottoir opposé, en vue de permettre la circulation des véhicules assurant des services d'incendie ou d'aide médicale urgente. Sauf dans les voiries présentant une largeur de 4 mètres ou moins, cette zone présente une largeur de :"},{"id":"e2","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-1977135873f09a92ec9c79a1","quote":"1° Minimum 3 mètres, lorsque la longueur de l'emprise du chantier n'excède pas 20 mètres;"},{"id":"e3","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-1977135873f09a92ec9c79a1","quote":"2° Minimum 3,5 mètres, lorsque la longueur de l'emprise du chantier excède 20 mètres mais n'excède pas 50 mètres;"},{"id":"e4","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-1977135873f09a92ec9c79a1","quote":"3° Minimum 4 mètres, lorsque la longueur de l'emprise du chantier excède 50 mètres."},{"id":"e5","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-1977135873f09a92ec9c79a1","quote":"Lorsque l'emprise du chantier se trouve sur ou à proximité d'un endroit où les véhicules de secours sont susceptibles de manoeuvrer, une zone de braquage de 11 mètres de rayon intérieur et de 15 mètres de rayon extérieur est, en permanence, maintenue libre de tout obstacle."},{"id":"e6","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-1977135873f09a92ec9c79a1","quote":"La limite de la zone de circulation ne peut pas être située à plus de 10 mètres du plan des façades."},{"id":"e7","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-1977135873f09a92ec9c79a1","quote":"Si ces prescriptions ne peuvent pas être respectées, l'impétrant, ou l'impétrant-pilote en cas de chantier coordonné, requiert l'avis du SIAMU et le joint à sa demande d'autorisation d'exécution de chantier, ou à son avis de démarrage de chantier si le chantier n'est pas soumis à autorisation."},{"id":"e8","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-6bb9998fec128aa6f4a6cb8a","quote":"Er wordt voortdurend een verkeerszone vrijgehouden van ieder"},{"id":"e9","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-6bb9998fec128aa6f4a6cb8a","quote":"of de leidende verzoeker het advies van de DBDMH bij een gecoördi-"},{"id":"e10","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-6bb9998fec128aa6f4a6cb8a","quote":"l’impétrant-pilote en cas de chantier coordonné, requiert l’avis du"},{"id":"e11","sourceId":"brussels-public-road-works-ordinance-2018","passageId":"p-94b97f2d540930087f62017f","quote":"Behoudens andersluidende vermelding zijn de bepalingen van dit Boek niet toepasselijk op de bouwplaatsen die zijn vrijgesteld van uitvoeringsvergunning en van bijzondere uitvoeringsvoorwaarden."},{"id":"e12","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-b774b981fd1356c7cd9919fe","quote":"sont dispensés de conditions particulières d'exécution les chantiers qui répondent aux conditions suivantes :"},{"id":"e13","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-e5ddd191bd54c475d2df97c3","quote":"Si les caractéristiques de la voirie et/ou du chantier ne permettent pas de disposer de l'espace nécessaire pour assurer, conformément aux exigences visées à l'alinéa précédent, les déplacements de tous les types d'usagers de la voirie concernée par le chantier, les administrateurs peuvent, dans l'autorisation d'exécution de chantier, accorder des dérogations aux exigences du présent arrêté, à la condition de donner la priorité, dans l'ordre suivant :"},{"id":"e14","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-e5ddd191bd54c475d2df97c3","quote":"1° aux usagers actifs ;"},{"id":"e15","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-e5ddd191bd54c475d2df97c3","quote":"2° aux véhicules de transport en commun;"},{"id":"e16","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-e5ddd191bd54c475d2df97c3","quote":"3° aux véhicules d'urgence et aux véhicules d'enlèvement des déchets ménagers;"},{"id":"e17","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-e5ddd191bd54c475d2df97c3","quote":"4° aux autres véhicules à moteur."}],"actor":{"text":"The impétrant, or the lead impétrant of a coordinated site.","evidenceIds":["e7","e10"]},"action":{"text":"A traffic zone free of any obstacle is permanently kept between the site footprint and the opposite pavement for fire and emergency medical vehicles.","evidenceIds":["e1","e8"]},"conditions":[{"text":"Where the footprint is on or near a place where emergency vehicles may manoeuvre, a turning zone with an inner radius of 11 m and outer radius of 15 m is permanently kept free.","evidenceIds":["e5"]},{"text":"The edge of the traffic zone may not be more than 10 m from the plane of the façades.","evidenceIds":["e6"]}],"exceptions":[{"text":"The minimum widths do not apply on roads 4 m wide or less.","evidenceIds":["e1"]},{"text":"If these requirements cannot be met, the impétrant asks the opinion of the SIAMU (Brussels fire and emergency medical service) and attaches it to its site-execution authorisation application, or to its start notice if the site needs no authorisation.","evidenceIds":["e7","e9","e10"]},{"text":"Unless stated otherwise, the Book of the ordinance of 3 May 2018 on carrying out a site does not apply to sites exempt from both the execution permit and the special execution conditions (ordinance, art. 53); art. 24 of the decree lists the sites exempt from special conditions.","evidenceIds":["e11","e12"]},{"text":"Where the road or the site does not leave the space needed for all types of road users, the road managers may grant derogations from the requirements of the decree in the site-execution authorisation, provided priority is given in this order: active users, public transport vehicles, emergency and household-waste vehicles, other motor vehicles (decree, art. 3).","evidenceIds":["e13","e14","e15","e16","e17"]}],"quantities":[{"text":"Minimum width 3 m (footprint up to 20 m long), 3.5 m (over 20 m up to 50 m), 4 m (over 50 m); turning zone 11 m / 15 m radius; at most 10 m from the façades.","evidenceIds":["e2","e3","e4","e5","e6"]}],"limitations":["Package rq-9650bec2d5bc4d449cb6d45b36ad368b. Passages read: arts. 31 to 38 neighbourhood and art. 35 (p-1977135873f09a92ec9c79a1).","Source: Justel French text of the Brussels government decree of 4 April 2019 executing the ordinance of 3 May 2018 on works on the public road (published 29 April 2019, in force 1 October 2019 with deferred parts, art. 49). The copy shows no consolidated amendment; whether this version is unchanged and in force on 9 December 2026 was not verified, and the annexes it refers to (road classes, fence, footbridge and bypass requirements, display panels, poster model) are images in the Gazette that were not read here.","The 'impétrant' is, under the ordinance of 3 May 2018 (art. 2, 6°, Dutch text 'verzoeker'), every person who intends to carry out, carries out or has carried out a site, or for whose account it is carried out; whether that is the contractor, its client or both on a given site is not settled here.","Art. 53 speaks of the provisions of the Book of the ordinance; that the limit also reaches the articles of the decree that implement this Book is a reading, not a sentence in the decree.","Whether the widths are measured from the fence or from the footprint edge is not stated beyond 'entre l'emprise du chantier et le trottoir opposé'.","For Flie: A site set-up checklist could show these widths for the office or site manager to confirm on site, as the company's own check. Flie connects to no regional system (Osiris), does not decide whether a site needs an authorisation and never blocks a worker on this proposition.","Compared on 10 December 2026 with the authentic bilingual text in the Belgian Official Gazette of 29 April 2019 (source brussels-roadworks-decree-2019-gazette-annexes, an excerpt of PDF pages 220 to 266 of that issue; French column left, Dutch column right on one extracted line, m² rendered as 'm_'): same wording. The duplicate reading of this article from that text, lk-821864c7-e843-4bc3-9d3b-88acdb845367 (batch P1-103), was merged into this proposition and deleted; its quotes and remarks that this file lacked are carried over here, including the Dutch wording quoted from the Gazette. SIAMU is the Brussels fire and emergency medical service, DBDMH in the Dutch column. The text says the impétrant asks for ('requiert') the SIAMU opinion; obtaining a favourable one is not required by the wording. Flie can only remind the office of these widths; it cannot measure the street and must not present a result as compliance.","Commencement, checked on 10 December 2026: art. 49, § 2, 2°, of the decree leaves art. 8, Book II, title 4 (coordination of sites, arts. 16 to 18) and art. 33 to enter into force 'à une date à déterminer ultérieurement', and art. 49, § 1, 1°, does the same for Book II, title 4 of the ordinance of 3 May 2018. Justel's list of implementing decrees of the decree of 4 April 2019 (source brussels-road-works-implementing-decree-2019-04-04-implementing-decrees-list: only the three special-powers decrees 2020/002, 2020/034 and 2020/048 on the temporary permit regime) and of the ordinance (source brussels-public-road-works-ordinance-2018-implementing-decrees-list: eleven decrees, the newest of 18 June 2025, published 1 July 2025) name no decree that brings these provisions into force. On those lists, as read on 10 December 2026, arts. 8, 16 to 18 and 33 of the decree and the ordinance's coordination title are not in force. Both lists are secondary sources; a commencement decree published but not yet linked by Justel cannot be ruled out. The lead impétrant (impétrant-pilote) of a coordinated site exists only under the coordination titles, so until they enter into force the rule applies to the impétrant of the site.","Research proposition, not validated (batch P1-101, rb-9119a19f43e18229315cc812); not legal advice and no executable rule. Empty arrays do not establish the absence of further conditions, exceptions, deadlines or quantities.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from brussels-road-works-implementing-decree-2019-04-04 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","Change on 23 December 2026: the limits of art. 53 of the ordinance and art. 3 of the decree were added."]}
```

## lk-f68b8a13-c7c5-4c7b-8bc5-20b97b19e0bd

- inputSha256: `47171f74c02fc4c8ca54c2cba19af688f1ba926ce51252a1ea6df98ed2363665`
- dependencyDigests: `{}`
- passages: bad-weather-wages-royal-decree-1981/p-f9dcd3047ed98ece95fd9a82 (context), bad-weather-wages-royal-decree-1981/p-5753c1e1abfaa2c7cc0efbff (cited), bad-weather-wages-royal-decree-1981/p-dd8beaf8bb54f8208a2d809b (context), bad-weather-wages-royal-decree-1981/p-5e7e9c625e2bc683e8b5e800 (cited), bad-weather-wages-royal-decree-1981/p-90bc8687ca550c35b7a6d66a (cited), bad-weather-wages-royal-decree-1981/p-f20c12e46c9d7c8f42ffd19e (cited), bad-weather-wages-royal-decree-1981/p-1c438d3f4110a625f0872ad3 (cited), bad-weather-wages-royal-decree-1981/p-8f2e3f52dbab2158457bad7f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f68b8a13-c7c5-4c7b-8bc5-20b97b19e0bd","kind":"obligation","title":"Bad-weather wage in construction (royal decree of 16 December 1981, art. 3): the employer or its delegate decides whether bad weather requires the work to stop, the decision that gives rise to the bad-weather wage payment, with full discretion over when work resumes and over requiring the worker to stay available for reasonable tasks under shelter or with suitable protective clothing","actor":{"text":"The employer or its delegate, in an undertaking whose employers and manual workers fall under the decree (art. 1: undertakings under the Joint Committee for construction with one of the listed normal activities).","evidenceIds":["e1","e2"]},"action":{"text":"Decides whether bad weather entails suspension of the work; that decision is what gives rise to the bad-weather wage payment of the decree (art. 3, first paragraph). With full discretion, it also decides when the work must resume and may require the worker to remain at its disposal to perform any task that can reasonably be imposed under the employment contract, either in a sheltered place or after being given suitable protective clothing (art. 3, second paragraph).","evidenceIds":["e2","e3","e4","e5"]},"conditions":[{"text":"The payment concerned is the bad-weather wage: under art. 1bis, the full wage the worker would have earned for a normal working day, for a worker who was fit for work when leaving for work, found on presenting at the site that he could start his normal task, but cannot continue the work in progress because of bad weather (except in case of strike); under art. 2, the employer may instead pay half the normal wage for the hours not worked if the Subsistence Security Fund for construction workers (Fonds voor Bestaanszekerheid van de Werklieden uit het Bouwbedrijf) pays the complement. Arts. 1bis and 2 derogate from art. 27, first paragraph, of the Act of 3 July 1978.","evidenceIds":["e6","e7"]}],"exceptions":[{"text":"The employer is released from the art. 2 payment if, during the day concerned, the worker fails to follow the instructions given to him on stopping the work, resuming the work, remaining at the employer's disposal or performing the tasks of art. 3, second paragraph (art. 4).","evidenceIds":["e8"]}],"timing":[{"text":"Arts. 1bis and 2 in their current wording were inserted or replaced by the royal decree of 3 May 1999 with effect from 1 October 1999; art. 3 carries no amendment marker in the archived consolidated text.","evidenceIds":["e9","e10"]}],"limitations":["This is an extraction limitation, not a change to the legal wording.","Research package rq-ca3b14dd28deca3687ea9f5a80444c30; reading of archived consolidated royal decree 16 December 1981, NUMAC 1982000051. Article 1 lists specific normal activities; PC 124 membership alone is not sufficient. Check complete list including continuation, applicable collective agreements, the authentic publication and later amendments.","Arts. 1, 1bis, 2, 3 and 4 were read in the archived consolidated text (NUMAC 1982000051); archived metadata gives entry into force on 16 January 1982. Art. 3 still refers to the payment 'bedoeld in artikel 1', although since 1 October 1999 art. 1 is the scope article and the payments are in arts. 1bis and 2; the cross-reference is kept as written and not silently corrected. Art. 4 names only the art. 2 payment; whether it also releases the employer from the art. 1bis wage is not stated.","Art. 3 does not govern temporary unemployment for bad weather under art. 50 of the Act of 3 July 1978 or the RVA practice in leaflet E29; those are separate records. Separate workplace safety obligations apply; this proposition does not permit unsafe continuation or autonomous suspension by software. No executable rule; empty collections do not imply absence.","LR5 improvement 2026-12-16: the record stated only who decides, without the payment effect of the decision, the second paragraph (discretion over resumption and the duty to stay available for reasonable tasks) and art. 4. Rebuilt from arts. 1, 1bis, 2, 3 and 4 of the decree: title, action, condition (statutory conditions of arts. 1bis and 2 instead of 'bad weather affects work'), exception (art. 4) and timing added; kind changed from definition to obligation (the indicative 'beslist' assigns the decision to the employer or its delegate). The former limitation on unverified applicability was replaced by what was read.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from bad-weather-wages-royal-decree-1981 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","Change on 23 December 2026: lk-0644e5e9-19fc-4cca-9af0-314d7f0a862e, which stated the same second paragraph of art. 3, was merged into this record; no legal content changed."],"jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"bad-weather-wages-royal-decree-1981","passageId":"p-5753c1e1abfaa2c7cc0efbff","quote":"onder het Paritair Comité voor het bouwbedrijf ressorteren met de volgende normale activiteit"},{"id":"e2","sourceId":"bad-weather-wages-royal-decree-1981","passageId":"p-90bc8687ca550c35b7a6d66a","quote":"De werkgever of zijn afgevaardigde beslist of het slechte weder de schorsing van de arbeid medebrengt"},{"id":"e3","sourceId":"bad-weather-wages-royal-decree-1981","passageId":"p-90bc8687ca550c35b7a6d66a","quote":"welke aldus tot de in artikel 1 bedoelde betaling aanleiding geeft"},{"id":"e4","sourceId":"bad-weather-wages-royal-decree-1981","passageId":"p-90bc8687ca550c35b7a6d66a","quote":"beschikken over alle beoordelingsvrijheid, inzonderheid wat de vaststelling betreft van het ogenblik waarop het werk dient hervat"},{"id":"e5","sourceId":"bad-weather-wages-royal-decree-1981","passageId":"p-90bc8687ca550c35b7a6d66a","quote":"zich te hunner beschikking te houden om iedere taak die hem in het raam van zijn arbeidsovereenkomst redelijkerwijze kan worden opgelegd, uit te voeren, hetzij op een beschutte plaats, hetzij na levering van een daartoe geschikte beschermingskledij"},{"id":"e6","sourceId":"bad-weather-wages-royal-decree-1981","passageId":"p-1c438d3f4110a625f0872ad3","quote":"heeft recht op het loon dat hem zou zijn toegekomen indien hij zijn dagtaak normaal had kunnen volbrengen, de werkman die, op het ogenblik dat hij zich naar het werk begeeft geschikt is om te werken en die, op het ogenblik dat hij zich op de bouwplaats aanbiedt, vaststelt dat hij zijn normale arbeidstaak kan aanvatten, maar die, buiten het geval van staking, wegens het slechte weder, de arbeid waaraan hij bezig was, niet kan verder zetten."},{"id":"e7","sourceId":"bad-weather-wages-royal-decree-1981","passageId":"p-5e7e9c625e2bc683e8b5e800","quote":"mag de werkgever, in afwijking van de bepalingen van artikel 27, eerste lid van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, het normaal loon voor de niet gepresteerde arbeidsuren voor de helft betalen, indien het complement ervan door het Fonds voor Bestaanszekerheid van de Werklieden uit het Bouwbedrijf uitgekeerd wordt."},{"id":"e8","sourceId":"bad-weather-wages-royal-decree-1981","passageId":"p-f20c12e46c9d7c8f42ffd19e","quote":"De werkgever is ontslagen van de in artikel 2 bedoelde betaling, wanneer de werkman tijdens de beschouwde dag nalaat zich te gedragen naar de onderrichtingen welke hem werden gegeven betreffende:"},{"id":"e9","sourceId":"bad-weather-wages-royal-decree-1981","passageId":"p-1c438d3f4110a625f0872ad3","quote":"(Ingevoegd bij <KB 1999-05-03/63, art. 1, Inwerkingtreding : 01-10-1999>)"},{"id":"e10","sourceId":"bad-weather-wages-royal-decree-1981","passageId":"p-5e7e9c625e2bc683e8b5e800","quote":"<KB 1999-05-03/63, art. 2, 002; Inwerkingtreding : 01-10-1999>"}],"authorityType":"LEGISLATION","relationships":[{"type":"MERGED_FROM","target":"lk-0644e5e9-19fc-4cca-9af0-314d7f0a862e","evidenceIds":["e4","e5"],"note":"lk-0644e5e9-19fc-4cca-9af0-314d7f0a862e stated art. 3, second paragraph, of the same decree from the same passage; merged into this record."}]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### cash-wage-payment-royal-decree-2015-12-26 p-c9377d0c3df0ab2ba98e7426 (cited by lk-973f8ede-2f38-43e8-ab1d-c1164f78f106)

```text
Artikel 1. Het loon wordt in giraal geld uitbetaald vanaf de inwerkingtreding van de wet van 23 augustus 2015 tot wijziging van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers wat de uitbetaling van het loon betreft.
Het loon kan echter van hand tot hand worden uitbetaald, voor zover deze modaliteit is bepaald bij een in een paritair orgaan gesloten collectieve arbeidsovereenkomst, of door een impliciet akkoord of gebruik in de sector.
Een impliciet akkoord of gebruik inzake de uitbetaling van het loon van hand tot hand in de sector dient te worden vastgesteld en bekendgemaakt overeenkomstig de procedure en de nadere regels als bepaald bij dit besluit.
```

### cash-wage-payment-royal-decree-2015-12-26 p-b293c82364029c9befa72259 (cited by lk-973f8ede-2f38-43e8-ab1d-c1164f78f106)

```text
Art. 2. Elke in het bevoegde paritair orgaan vertegenwoordigde organisatie beschikt over een termijn van twaalf maanden na de bekendmaking van de voornoemde wet van 23 augustus 2015, om het sectoraal impliciet akkoord of het sectoraal gebruik inzake de uitbetaling van het loon van hand tot hand, evenals een beschrijving ervan, ter kennis te brengen van het paritair orgaan. De beschrijving dient, desgevallend, een specifiëring omtrent het toepassingsgebied van het akkoord of gebruik binnen de sector te omvatten.
De kennisgeving gebeurt aan de voorzitter van het paritair orgaan bij aangetekend schrijven. Terzelfdertijd zendt de betrokken organisatie een afschrift van deze kennisgeving naar alle andere organisaties vertegenwoordigd in dit paritair orgaan.
Een ontvangstbewijs dat de datum van deze kennisgeving vermeldt, wordt bekendgemaakt op de website van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg.
```

### cash-wage-payment-royal-decree-2015-12-26 p-71e84d16370dda74282c0e05 (cited by lk-973f8ede-2f38-43e8-ab1d-c1164f78f106)

```text
Art. 3. Elke in het bevoegde paritair orgaan vertegenwoordigde organisatie beschikt over een termijn van zes maanden na de kennisgeving bedoeld in artikel 2 om het sectoraal impliciet akkoord te betwisten of het sectoraal gebruik te verwerpen door een gemotiveerde negatieve reactie ter kennis te brengen van het paritair orgaan. Deze negatieve reactie wordt gericht aan de voorzitter van het paritair orgaan bij aangetekend schrijven. Terzelfdertijd zendt de betrokken organisatie een afschrift van deze negatieve reactie naar alle andere organisaties vertegenwoordigd in dit paritair orgaan.
De voorzitter plaatst dit punt op de agenda van de eerstvolgende vergadering. In het proces-verbaal van deze vergadering neemt het paritair orgaan akte van de betwisting van het sectoraal impliciet akkoord of de verwerping van het sectoraal gebruik.
Het bestaan van een betwisting van het sectoraal impliciet akkoord of de verwerping van het sectoraal gebruik wordt bekendgemaakt op de website van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg. De uitbetaling van het loon van hand tot hand is niet meer toegestaan na verloop van een termijn van twee maanden te rekenen vanaf de dag van deze bekendmaking.
```

### cash-wage-payment-royal-decree-2015-12-26 p-e99ab5c9a81a95298db07760 (cited by lk-973f8ede-2f38-43e8-ab1d-c1164f78f106)

```text
Art. 4. Bij gebrek aan een gemotiveerde negatieve reactie in de vorm en binnen de termijn als bedoeld in artikel 3, plaatst de voorzitter de kennisgeving van het sectoraal impliciet akkoord of van het sectoraal gebruik op de agenda van de eerstvolgende vergadering van het paritair orgaan. In het proces-verbaal van de vergadering neemt het paritair orgaan akte van het sectoraal impliciet akkoord of het sectoraal gebruik, eventueel verduidelijkt, evenals de beschrijving ervan. Het sectoraal impliciet akkoord of het sectoraal gebruik, evenals de beschrijving ervan, worden bekendgemaakt op de website van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg.
```

### cash-wage-payment-royal-decree-2015-12-26 p-034f54f9117333a529829fbf (context by lk-973f8ede-2f38-43e8-ab1d-c1164f78f106)

```text
Tekst
```

### cash-wage-payment-royal-decree-2015-12-26 p-8495c8a99acb297e84839ffd (cited by lk-973f8ede-2f38-43e8-ab1d-c1164f78f106)

```text
Art. 5. Elke in het bevoegde paritair orgaan vertegenwoordigde organisatie kan een overeenkomstig artikel 4 vastgesteld en bekendgemaakt sectoraal impliciet akkoord of sectoraal gebruik opzeggen. Deze opzegging wordt gemotiveerd en ter kennis gebracht van de voorzitter van het paritair orgaan bij aangetekend schrijven. Terzelfdertijd zendt de betrokken organisatie een afschrift van deze opzegging naar alle andere organisaties vertegenwoordigd in dit paritair orgaan.
De opzegging wordt bekendgemaakt op de website van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg. De uitbetaling van het loon van hand tot hand is niet meer toegestaan na verloop van een termijn van twee maanden te rekenen vanaf de dag van deze bekendmaking.
```

### cash-wage-payment-royal-decree-2015-12-26 p-b68f46e658f13d2b70ebc568 (context by lk-973f8ede-2f38-43e8-ab1d-c1164f78f106)

```text
Art. 6. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
```

### cash-wage-payment-royal-decree-2015-12-26 p-abe1e10fe9a8f102dd41c3a6 (context by lk-973f8ede-2f38-43e8-ab1d-c1164f78f106)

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
Dossiernummer : 2015122634
Naar boven
Naar boven
```

### cash-wage-payment-royal-decree-2015-12-26 p-0d7fe93b1330172fe6517217 (cited by lk-973f8ede-2f38-43e8-ab1d-c1164f78f106)

```text
Titel
2015205796
26 DECEMBER 2015. - Koninklijk besluit tot vaststelling van de nadere regels voor het vaststellen en bekendmaken van een sectoraal impliciet akkoord of een sectoraal gebruik inzake de uitbetaling van het loon van hand tot hand
Bron: Werkgelegenheid, Arbeid en Sociaal Overleg
Publicatie: 19 januari 2016
Nummer: 2015205796
bladzijde: 1890
Dossiernummer: 2015-12-26/34
Inwerkingtreding : 29 januari 2016
```

### cash-wage-payment-royal-decree-2015-12-26 p-9762e98d70dd671202b612a6 (context by lk-973f8ede-2f38-43e8-ab1d-c1164f78f106)

```text
Inhoudstafel
```

### fire-safety-royal-decree-1994 p-b9dca0cac0892553208bed84 (context by lk-a91cd289-a844-4cfb-85a8-39cdb55c2160, lk-af0a5504-9bc5-43a8-88ae-70646327bd19, lk-b0c17535-4ae3-4f21-a207-8af17a459cd6, lk-c4701093-8350-4bd0-9747-95b0c5d05876)

```text
De specifieke eisen betreffende de interventiewegen hangen af van het beveiligingstype van de parkeerbouwlaag.
3.8.1.1 Beveiligingstype "RWA"
De interventie van de brandweer moet kunnen gebeuren:
- ofwel via een helling zonder parkeerzones voor voertuigen;
- ofwel rechtstreeks vanaf de ingang van de parking bestemd voor de tussenkomst van de brandweer (cf. punt 7.2 van de bijlage 1).
Ter hoogte van het getroffen deelcompartiment moet de toegang tot dit deelcompartiment vanaf deze helling of de ingang van de parking bestemd voor de tussenkomst van de brandweer:
- ofwel rechtstreeks gebeuren;
- ofwel via ten hoogste één ander deelcompartiment.
3.8.1.2 Beveiligingstype "Sprinkler"
De interventie van de brandweer moet kunnen gebeuren:
- ofwel via een helling zonder parkeerzones voor voertuigen;
- ofwel via een uitgang van de parking (cf. punt 3.7.1);
- ofwel rechtstreeks vanaf de ingang van de parking bestemd voor de tussenkomst van de brandweer (cf. punt 7.2 van de bijlage 1).
Ter hoogte van het getroffen deelcompartiment moet de toegang tot dit deelcompartiment vanaf deze helling, de uitgang van de parking of de ingang van de parking bestemd voor de tussenkomst van de brandweer rechtstreeks zijn.
3.8.1.3 Beveiligingstype "Ventilatieopening"
De interventie van de brandweer moet kunnen gebeuren:
- ofwel via een helling zonder parkeerzones voor voertuigen;
- ofwel rechtstreeks vanaf de ingang van de parking bestemd voor de tussenkomst van de brandweer (cf. punt 7.2 van de bijlage 1).
Ter hoogte van het getroffen deelcompartiment moet de toegang tot dit deelcompartiment vanaf deze helling of de ingang van de parking bestemd voor de tussenkomst van de brandweer rechtstreeks zijn.
3.8.1.4 Beveiligingstype "RWA & Sprinkler" of "Open"
```

### fire-safety-royal-decree-1994 p-3263ada213a4e01118f846d1 (cited by lk-a91cd289-a844-4cfb-85a8-39cdb55c2160, lk-af0a5504-9bc5-43a8-88ae-70646327bd19, lk-b0c17535-4ae3-4f21-a207-8af17a459cd6, lk-c4701093-8350-4bd0-9747-95b0c5d05876)

```text
De interventie van de brandweer moet kunnen gebeuren:
- ofwel via een helling zonder parkeerzones voor voertuigen;
- ofwel via een uitgang van de parking (cf. punt 3.7.1);
- ofwel rechtstreeks vanaf de ingang van de parking bestemd voor de tussenkomst van de brandweer (cf. punt 7.2 van de bijlage 1).
De deelcompartimentering is niet van toepassing op de parkings van het beveiligingstype "RWA & Sprinkler" of "Open" (cf. punt 3.3.5).
3.8.2 Centrale controle- en bedieningspost
Bij elke ingang van de parking bestemd voor de tussenkomst van de brandweer geeft een signalisatie die duidelijk zichtbaar en herkenbaar is voor de brandweer, aan of de parking beschikt over een centrale controle- en bedieningspost en de plaats ervan in het gebouw.
3.8.3 Plannen van de parking
Een exemplaar van de plannen van de parking (inplanting, plannen, doorsnedes, ...) is ter beschikking van de brandweer in de centrale controle- en bedieningspost, of als het niet over een dergelijke post beschikt, bij elke ingang van de parking bestemd voor de tussenkomst van de brandweer.
De beschermingsmiddelen, blusmiddelen en interventiewegen zijn aangegeven op die plannen.]4
[5 4 DE STOOKAFDELINGEN
4.1 Voorwerp
Dit hoofdstuk bepaalt de voorwaarden waaraan het ontwerp, de bouw en de inrichting van de stookafdelingen moeten voldoen om:
a) het ontstaan, de ontwikkeling en de voortplanting van brand te voorkomen;
b) de veiligheid van de aanwezigen te waarborgen;
c) preventief het ingrijpen van de brandweer te vergemakkelijken.
4.2 Toepassingsgebied
De bepalingen van dit hoofdstuk zijn van toepassing op de stookafdelingen bedoeld in het punt 5.1.2.2 van de bijlagen 2/1, 3/1 en 4/1 van dit besluit.
4.3 Algemeen
Verbrandingstoestellen mogen niet worden geïnstalleerd in trappenhuizen en evacuatiewegen.
```

### fire-safety-royal-decree-1994 p-2b875e301a928e0600cc0a97 (cited by lk-a91cd289-a844-4cfb-85a8-39cdb55c2160, lk-af0a5504-9bc5-43a8-88ae-70646327bd19, lk-b0c17535-4ae3-4f21-a207-8af17a459cd6, lk-c4701093-8350-4bd0-9747-95b0c5d05876)

```text
4.4 Installaties voor opslag en drukreductie van vloeibaar petroleumgas
De installaties voor opslag en drukreductie van vloeibaar petroleumgas, gebruikt voor de verwarming van het gebouw en de productie van warm water, liggen buiten het gebouw.
Dit voorschrift is niet van toepassing op de individuele tweedetrapsdrukregelaar(s) onmiddellijk vóór het verbrandingstoestel van een installatie met dubbele ontspanning die voldoet aan de voorschriften van de norm NBN D 51-006.
4.5 Stooklokalen met verbrandingstoestellen met een gecumuleerd verbrandingsdebiet groter dan of gelijk aan 75 kW
4.5.1 Toegelaten uitrustingen
Alleen de volgende uitrustingen zijn toegelaten in de stooklokalen met verbrandingstoestellen met een gecumuleerd verbrandingsdebiet groter dan of gelijk aan 75 kW :
- toestellen die rechtstreeks betrokken zijn bij de werking van de verbrandingstoestellen, zoals laders, inrichtingen voor het behandelen van de as en individuele tweedetrapsdrukregelaars bedoeld in de uitzondering opgenomen in punt 4.4;
- elektrische toestellen bestemd voor de centrale verwarming of voor de productie van warm water, zoals elektrische warmtepompen, elektrische ketels en elektrische warmwatertoestellen;
- toestellen die deel uitmaken van de centrale verwarmingsinstallatie of van de installatie voor het aanmaken van warm water, zoals pomp, circulatiepompen, hydrofoorgroep, warmtewisselaar, warmwateraccumulator, toestel voor de brandstofbehandeling (voorverwarmer, filter, pomp, ... ), watermeter en elektriciteitsbord dat enkel de stookafdeling bedient;
- taakgerichte uitrustingen, zoals kunstlicht en gasmeter, en de veiligheidsuitrustingen, zoals de brandbestrijdingsmiddelen, die enkel de stookafdeling bedienen;
- ventilatie-uitrustingen die enkel de stookafdeling bedienen;
- uitrustingen voor de behandeling van water, zoals filter en waterverzachter.
4.5.2 Stooklokalen die gevoed worden met gasvormige brandstof
4.5.2.1 De energietoevoer (elektrisch en brandstof) van het stooklokaal is uitgerust met een automatische uitschakeling.
De automatische uitschakeling van de brandstoftoevoer wordt verzekerd door een magneetafsluiter die zich bevindt:
- hetzij in het stooklokaal waar de gastoevoerleiding binnenkomt;
- hetzij in open lucht.
4.5.2.2 Het stooklokaal is voorzien van twee verluchtingsopeningen, één bovenaan, de andere onderaan, elk met een doorsnede van minstens 4 dm2. Deze verluchtingsopeningen verbinden het stooklokaal met de open lucht, hetzij rechtstreeks, hetzij via een kanaalstelsel. Bovendien:
- als de brandstof lichter is dan lucht:
- bevindt de bovenrand van de bovenste verluchtingsopening zich op minder dan 30 cm van het hoogste punt van het stooklokaal;
```

### fire-safety-royal-decree-1994 p-c9132d78cf8069fe6fb3f442 (context by lk-a91cd289-a844-4cfb-85a8-39cdb55c2160, lk-af0a5504-9bc5-43a8-88ae-70646327bd19, lk-b0c17535-4ae3-4f21-a207-8af17a459cd6, lk-c4701093-8350-4bd0-9747-95b0c5d05876)

```text
- ventilatie-uitrustingen die enkel de stookafdeling bedienen.
4.6.2 Opslagruimtes voor vloeibare brandstof
Voor brandstofopslagruimtes gelden de voorschriften van titel 5 "Opslagplaatsen voor ontvlambare vloeistoffen" van boek III van de codex over het welzijn op het werk.
Deze voorschriften gelden ook voor brandstofopslagruimtes in gebouwen waar geen arbeidsplaatsen zijn, mits volgende wijzigingen:
- artikel III.5-8 en punt 2.1 van bijlage III.5-1, die verwijzen naar de voorschriften van artikel 52 van het Algemeen reglement op de arbeidsbescherming (ARAB), zijn niet van toepassing;
- de beheerder van het gebouw houdt de verslagen van de beproevingen en dichtheidsonderzoeken ter beschikking van de met het toezicht belaste ambtenaren.
4.6.3 Opslagruimtes voor vaste brandstof
4.6.3.1 Bescherming tegen vlamterugslag
Het transportsysteem tussen het stooklokaal en de brandstofopslagruimte is uitgerust met een geschikte uitrusting die de terugslag van vlammen vermijdt om de brandverspreiding te voorkomen.
4.6.3.2 Opslagruimte voor een grote hoeveelheid brandstof
In brandstofopslagruimtes waarvan de capaciteit zodanig is dat de totale brandlast van de brandstofopslagruimte groter is dan 187,5 GJ :
- moeten de toestellen minstens van categorie 3 zijn (toestellen die ontworpen zijn om een normaal beschermingsniveau te bieden in een omgeving die weinig waarschijnlijk explosief is en waar een dergelijk gevaar van korte duur is) overeenkomstig de ATEX-reglementering;
- moeten de elektrische toestellen minstens IP 54 zijn.
Bovendien, moeten deze brandstofopslagruimtes toegankelijk zijn om de brandweer in staat te stellen tussen te komen en de brandstof af te voeren nadat de brand is geblust.
4.6.3.3 Bijzondere bepalingen voor pelletsilo's
De pellets worden opgeslagen in silo's. In het gebouw moeten deze silo's opgesteld worden in een brandstofopslagruimte. De brandstofopslagruimte kan ook meteen als silo (silo op maat) worden gebruikt.
4.6.3.3.1 Laden van de silo's
Bij pneumatisch vullen mag er geen sprake zijn van overdruk of onderdruk in een silo. Het is noodzakelijk om de silo uit te rusten met minstens één aansluiting voor het inblazen van de pellets en één aansluiting voor het aanzuigen.
De transportleidingen en hun ophangingen moeten uit staal zijn en zijn verbonden met de hoofdaardingsklem door een hoofdequipotentiale geleider overeenkomstig het Algemeen reglement op de elektrische installaties (A.R.E.I.).
4.6.3.3.2 Bescherming tegen giftige gassen
```

### fire-safety-royal-decree-1994 p-8ae280be87ceb59a7c68ba7c (cited by lk-a91cd289-a844-4cfb-85a8-39cdb55c2160, lk-af0a5504-9bc5-43a8-88ae-70646327bd19, lk-b0c17535-4ae3-4f21-a207-8af17a459cd6, lk-c4701093-8350-4bd0-9747-95b0c5d05876)

```text
Door het ontgassen van pellets en storingen in het verbrandingstoestel kunnen giftige gassen, zoals koolstofmonoxide, in de silo vrijkomen. Eén van de volgende twee bepalingen is derhalve van toepassing:
- ofwel moet de silo luchtdicht zijn;
- ofwel moet de brandstofopslagruimte luchtdicht ten opzichte van de rest van het gebouw en naar buiten verlucht zijn, hetzij rechtstreeks, hetzij via een kanaalstelsel, om de opeenhoping van giftige gassen te voorkomen.
Bij de ingang van de brandstofopslagruimte wijst een specifieke signalisatie op de veiligheidsvoorschriften:
- de toegang tot de brandstofopslagruimte is voorbehouden voor bevoegde personen;
- alvorens de brandstofopslagruimte te betreden, moet deze zodanig worden verlucht zodat een gevaarlijke concentratie van giftige gassen wordt vermeden.
4.7 Leidingen en kanalen in de stooklokalen met verbrandingstoestellen met een gecumuleerd verbrandingsdebiet groter dan of gelijk aan 75 kW en brandstofopslagruimtes
Leidingen voor gas, fluïda, vaste stoffen, elektriciteit of elektromagnetische golven en ventilatie-, rook- en verbrandingsluchttoevoerkanalen zijn alleen toegelaten als zij slechts dienen voor de werking van de uitrustingen die in deze stookafdelingen geïnstalleerd zijn.
Water- en waterafvoerleidingen zijn toegelaten in deze stookafdelingen.
Elke andere leiding is verboden in deze stookafdelingen.
4.8 Rook- en verbrandingsluchttoevoerkanalen
De rookkanalen:
1. Hetzij dezelfde brandweerstand hebben als vereist is voor de technische kokers;
2. Hetzij worden ze in een eigen technische koker geplaatst;
3. Hetzij worden ze in een technische koker die gedeeld wordt met andere leidingen en kanalen, maar daarvan gescheiden is door een wand EI 30.
In de gevallen 2 en 3 mogen de verbrandingsluchttoevoerkanalen in dezelfde koker of deel van koker worden geplaatst als de rookkanalen.
Het ontwerp, de installatie en de uitvoering van de rook- en verbrandingsluchttoevoerkanalen voldoen aan de regels van goed vakmanschap en aan de geldende normen terzake.
De doorvoeringen van brandwerende wanden door rook- en verbrandingsluchttoevoerkanalen die ontworpen en uitgevoerd zijn volgens de regels van goed vakmanschap en aan de geldende normen terzake, worden verondersteld te voldoen aan de voorschriften van punt 3.1 van de bijlagen 2/1, 3/1 en 4/1.
4.9 Afwijkende bepalingen
Voor de gebouwen waarvoor de aanvraag voor de bouw werd ingediend vóór 1 juli 2022, gelden de volgende afwijkende bepalingen:
```

### fire-safety-royal-decree-1994 p-097bcd5d7ec882c4a7d2202b (cited by lk-a91cd289-a844-4cfb-85a8-39cdb55c2160, lk-af0a5504-9bc5-43a8-88ae-70646327bd19, lk-b0c17535-4ae3-4f21-a207-8af17a459cd6, lk-c4701093-8350-4bd0-9747-95b0c5d05876)

```text
- Punt 4.3: Niet van toepassing op verbrandingstoestellen die vóór 1 juli 2022 zijn geïnstalleerd;
- Punten 4.5.1 en 4.6.1: Niet van toepassing op uitrustingen die vóór 1 juli 2022 zijn geïnstalleerd;
- Punten 4.5.2.1, 4.5.2.3 en 4.5.2.4: Enkel van toepassing op stooklokalen waarin één of meerdere verbrandingstoestellen geïnstalleerd of gemoderniseerd werden vanaf 1 juli 2022;
- Punten 4.5.2.2, 4.6.2, 4.6.3 en 4.7: Niet van toepassing.]5
[6 5 GROENDAKEN
5.1 Voorwerp
Dit hoofdstuk bepaalt de voorwaarden waaraan het ontwerp, de bouw en de inrichting van de groendaken moeten voldoen om:
a) het ontstaan, de ontwikkeling en de voortplanting van brand te voorkomen;
b) de veiligheid van de aanwezigen te waarborgen;
c) preventief het ingrijpen van de brandweer te vergemakkelijken.
5.2 Toepassingsgebied
De bepalingen van dit hoofdstuk zijn van toepassing op de groendaken bedoeld in het punt 8.1 van de bijlage 5/1 en het punt 6.6 van de bijlage 6 van dit besluit.
(Beeld niet opgenomen om technische redenen, zie B.St. van 23-06-2022, p. 52273)
5.3 Substraatlaag.
De substraatlaag is minimum 3 cm dik.
Indien de substraatlaag een dikte heeft van minder dan of gelijk aan 10 cm, bevat het substraat maximum 20% organische stoffen (in massapercentage).
Indien de substraatlaag niet voldoet aan de in de eerste twee leden vermelde vereisten, kan deze substraatlaag toch toegepast worden mits de laag behoort tot klasse BROOF (t1) volgens een test conform de norm CEN/TS 1187 onder een hoek van 15° in droge toestand en zonder plantenbegroeiing.
In industriegebouwen mag de dikte van de substraatlaag niet meer dan 10 cm bedragen.
5.4 Compartimentering van de groendaken.
De groendaken worden opgedeeld in compartimenten met een maximale lengte van 40 m.
```

### fire-safety-royal-decree-1994 p-3ef6aee48e5bf3bcc7717fc2 (cited by lk-a91cd289-a844-4cfb-85a8-39cdb55c2160, lk-af0a5504-9bc5-43a8-88ae-70646327bd19, lk-b0c17535-4ae3-4f21-a207-8af17a459cd6, lk-c4701093-8350-4bd0-9747-95b0c5d05876)

```text
Aan weerskanten van de grens van het compartiment is de hoogte van de omliggende vegetatie lager dan of gelijk aan de grens van de omliggende vegetatie die berekend werd ten opzichte van de grens van het compartiment (zie bijlage 1 "Terminologie").
Indien er een wand E 30 is op de grens van het compartiment, dan is he gelijk aan de hoogte ervan.
5.5 Scheiding tussen de groendaken en de aangrenzende gebouwen.
Aan weerskanten van de middenas is de hoogte van de omliggende vegetatie lager dan of gelijk aan de grens van de omliggende vegetatie die berekend werd ten opzichte van de middenas (zie bijlage 1 "Terminologie").
Indien er een wand E 30 is op de middenas, dan is he gelijk aan de hoogte ervan.
5.6 Lichtkoepels, ventilators, rookafvoerbuizen of openingen in de groendaken.
De hoogte van de omliggende vegetatie is lager dan of gelijk aan de grens van de omliggende vegetatie die berekend werd ten opzichte van de rand van de opening (zie bijlage 1 "Terminologie").
Indien de opening verhoogd is door wanden E 30, dan is he gelijk aan hun hoogte.
5.7 Vensters, ventilators, rookafvoerbuizen of openingen die ingebouwd zijn in de gevels die uitgeven op de groendaken.
De hoogte van de omliggende vegetatie is lager dan of gelijk aan de grens van de omliggende vegetatie die berekend werd ten opzichte van de opening in de gevel (zie bijlage 1 "Terminologie"), zowel loodrecht als parallel met de gevel.
Indien de opening een steunmuur E 30 heeft, dan is he gelijk aan de hoogte ervan.
5.8 Niet-brandbare strook.
Indien er een strook is langs de grens van het compartiment, de middenas of de opening waarin geen vegetatie mag zijn omdat de grens van de omliggende vegetatie er negatief of te klein is, dan moet deze strook gerealiseerd worden in materialen van minimum klasse A2FL-s2.]6
----------
(1)<KB 2016-12-07/20, art. 93, 009; Inwerkingtreding : 01-04-2017>
(2)<KB 2022-05-20/16, art. 49, 010; Inwerkingtreding : 01-07-2022>
(3)<KB 2022-05-20/16, art. 50, 010; Inwerkingtreding : 01-07-2022>
(4)<KB 2022-05-20/16, art. 51, 010; Inwerkingtreding : 01-07-2022>
(5)<KB 2022-05-20/16, art. 52, 010; Inwerkingtreding : 01-07-2022>
(6)<KB 2022-05-20/16, art. 53, 010; Inwerkingtreding : 01-07-2022>
```

### fire-safety-royal-decree-1994 p-926f7104e483401b3cace260 (context by lk-a91cd289-a844-4cfb-85a8-39cdb55c2160, lk-af0a5504-9bc5-43a8-88ae-70646327bd19, lk-b0c17535-4ae3-4f21-a207-8af17a459cd6, lk-c4701093-8350-4bd0-9747-95b0c5d05876)

```text
Tekst
```

### fire-safety-royal-decree-1994 p-cf0feb19503e93013f112731 (cited by lk-a91cd289-a844-4cfb-85a8-39cdb55c2160, lk-af0a5504-9bc5-43a8-88ae-70646327bd19, lk-b0c17535-4ae3-4f21-a207-8af17a459cd6, lk-c4701093-8350-4bd0-9747-95b0c5d05876)

```text
Artikel 1. <KB 2003-04-04/58, art. 1, 005; Inwerkingtreding : 04-04-2003> De technische specificaties die opgenomen zijn in de bijlagen van dit besluit zijn van toepassing op :
- de op te richten gebouwen;
- de uitbreidingen aan bestaande gebouwen maar beperkt tot het gedeelte van de uitbreiding.
De basisnormen zijn niet van toepassing op bestaande gebouwen.
Als " bestaande gebouwen " worden beschouwd :
- de hoge en middelhoge gebouwen waarvoor de bouwaanvraag werd ingediend vóór 26 mei 1995;
- de lage gebouwen waarvoor de bouwaanvraag werd ingediend vóór 1 januari 1998.
```

### fire-safety-royal-decree-1994 p-82402def7f88840bbc03af64 (context by lk-a91cd289-a844-4cfb-85a8-39cdb55c2160, lk-af0a5504-9bc5-43a8-88ae-70646327bd19, lk-b0c17535-4ae3-4f21-a207-8af17a459cd6, lk-c4701093-8350-4bd0-9747-95b0c5d05876)

```text
Art. 2.Deze technische specificaties zijn van toepassing op alle [1 ...]1 gebouwen zoals gedefinieerd in de bijlagen bij dit besluit ongeacht hun bestemming.
[1 Ongeacht of een technische specificatie een versoepeling of een verzwaring van de eis inzake brandveiligheid inhoudt, geldt dat een gebouw wordt verondersteld eveneens aan bepaalde technische specificaties te voldoen indien dit gebouw aan de overeenstemmende technische specificaties voldoet die van toepassing zijn op een willekeurig gebouw van dezelfde categorie waarvoor de aanvraag voor de bouw later werd ingediend.]1
----------
(1)<KB 2016-12-07/20, art. 2, 009; Inwerkingtreding : 01-04-2017>
```

### fire-safety-royal-decree-1994 p-91b384087c9ead6fedf813f5 (context by lk-a91cd289-a844-4cfb-85a8-39cdb55c2160, lk-af0a5504-9bc5-43a8-88ae-70646327bd19, lk-b0c17535-4ae3-4f21-a207-8af17a459cd6, lk-c4701093-8350-4bd0-9747-95b0c5d05876)

```text
Handtekening
Gegeven te Brussel, 7 juli 1994.
ALBERT
Van Koningswege :
De Minister van Binnenlandse Zaken,
L. TOBBACK
De Minister van Wetenschapsbeleid en van Infrastructuur,
J.-M. DEHOUSSE
De Minister van Tewerkstelling en Arbeid,
Mevr. M. SMET
```

### annual-holidays-royal-decree-1967 p-e7f62625578fea8ae7a1b4e5 (context by lk-abe0e395-7735-4f33-80c0-8308ea63866e)

```text
----------
(1)<KB 2009-12-30/06, art. 3, 044; Inwerkingtreding : 01-07-2009>
(2)<KB 2010-10-15/04, art. 6, 045; Inwerkingtreding : 01-01-2009>
(3)<KB 2013-08-30/31, art. 2, 051; Inwerkingtreding : 01-01-2013>
(4)<KB 2015-10-12/04, art. 2, 053; Inwerkingtreding : 11-08-2013>
(5)<KB 2018-06-07/05, art. 2, 056; Inwerkingtreding : 01-01-2018>
(6)<KB 2019-12-20/31, art. 2, 058; Inwerkingtreding : 01-01-2020>
```

### annual-holidays-royal-decree-1967 p-b563d7be23efc5f483a5a830 (cited by lk-abe0e395-7735-4f33-80c0-8308ea63866e)

```text
Art. 19. <KB 2001-06-10/60, art. 15, 034; Inwerkingtreding : 01-01-2003> § 1.Om gelijkstelling te bekomen moet de arbeider aan de volgende voorwaarden voldoen :
a) verbonden zijn door een arbeids- of leerovereenkomst op de dag waarop geacht wordt normale werkelijke arbeid te verrichten die de eerste dag der gelijkstelbare periode voorafgaat.
De arbeiders worden geacht aan deze voorwaarde te voldoen, zo zij op de bij deze bepaling vastgestelde dag een vergoeding voor bestaanszekerheid of door de Pool der zeelieden ter koopvaardij uitgekeerde wachtgelden genieten.
In de bij artikel 16, 5° bedoelde gevallen, tewerkgesteld zijn onder de binding van een arbeidsovereenkomst of een leercontract tenminste één dag gedurende de periode van 30 dagen voorafgaand aan de gelijkstelbare periode.
b) niet in verlof zonder wedde geweest zijn gedurende het volledig gedeelte van het kwartaal voorafgaand aan de gelijk te stellen periode, en indien deze gelijk te stellen periode aanvangt in de loop van de eerste maand, niet in verlof zonder wedde geweest zijn gedurende het volledige kwartaal voorafgaand aan de gelijk te stellen periode. <KB 2001-06-10/60, art. 15, 034; Inwerkingtreding : 01-01-2003>
(NOTA : Voor de wijziging gebracht door artikel 1 van KB 2003-01-22/35, Inwerkingtreding : 01-01-2002 en deze is voor het eerst van toepassing voor het vakantiedienstjaar 2002, vakantiejaar 2003, zie versie 033 van archiefverwerking)
(Lid 2 opgeheven) <KB 2001-06-10/60, art. 15, 034; Inwerkingtreding : 01-01-2003>
§ 2. De in § 1 bepaalde voorwaarden zijn niet vereist voor de in artikel 16, 1°, bedoelde werknemer, wanneer een nieuwe volledige tijdelijke ongeschiktheid zich voordoet na een periode van gedeeltelijke tijdelijke ongeschiktheid tijdens welke de werknemer geen arbeid heeft kunnen verrichten.
```

### annual-holidays-royal-decree-1967 p-e72a9447833bca47e7aa0279 (context by lk-abe0e395-7735-4f33-80c0-8308ea63866e)

```text
Art. 20.<KB 2004-06-22/31, art. 3, 039; Inwerkingtreding : 01-01-2003; zie ook KB 2004-06-22/31, art. 25, eerste streepje> De juistheid van het aantal dagen van arbeidsonderbreking wordt bevestigd :
1° door de verzekeringsinstelling of door de werkgever al naar gelang een verzekeringscontract aangegaan werd of niet voor de in artikel 16, 1°, bedoelde arbeidsonderbrekingen;
2° door de verzekeringsinstelling of door de werkgever naargelang de arbeider een schadeloosstelling geniet of niet krachtens een bepaling van de wetgeving op de sociale zekerheid, voor de in artikel 16, 2°, 3°, 4°, 15°, 16° (, 18° [3 , 19°, [4 23° en 24°]4]3) bedoelde arbeidsonderbrekingen; <KB 2006-02-14/39, art. 3, 041; Inwerkingtreding : 25-07-2004>
3° voor de arbeidsonderbrekingen bedoeld bij artikel 16, 5°, door de bevoegde overheid, en desnoods door het gemeentebestuur;
4° door het secretariaat of de griffie van het organisme, de instelling, het rechtscollege of de betrokken vakvereniging voor de in artikel 16, 6° tot 11°, bedoelde arbeidsonderbrekingen;
5° (door de werkgever, voor de in artikel 16, 12° en 14° bedoelde arbeidsonderbrekingen.
De bevestiging wat artikel 16, 14° betreft, bedoeld in het eerste lid, geschiedt overeenkomstig het bepaalde bij artikel 21, § 3. De Rijksdienst voor jaarlijkse vakantie evenals de Bijzondere vakantiefondsen verifiëren en beoordelen op een zelfstandige manier de overeenstemming van de aangifte van deze dagen arbeidsonderbreking met de uit onderhavig besluit voortvloeiende regels;) <KB 2004-11-10/35, art. 1, 040; Inwerkingtreding : 03-12-2004>
6° door de Rijksdienst voor arbeidsvoorziening voor de arbeidsonderbrekingen bedoeld bij artikel 16, 13°.
[1 7° voor de in artikel 16, 20° bedoelde arbeidsonderbrekingen, door de werkgever (voor de periodes van tijdelijke aanpassing van de crisisarbeidsduur voorzien in artikel 353bis /3 van de programmawet van 24 december 2002);
8° voor de in artikel 16, 21°, bedoelde arbeidsonderbrekingen, door de Rijksdienst voor arbeidsvoorziening (voor de periodes van vermindering van de arbeidsprestaties met 1/5e of 1/2, bedoeld in artikel 15 van de wet van 19 juni 2009 houdende diverse bepalingen over tewerkstelling in tijden van crisis);]1
[2 9° door de Rijksdienst voor Arbeidsvoorziening of door de werkgever naar gelang de werknemer een uitkering geniet of niet, voor de in artikel 16, 22°, bedoelde arbeidsonderbrekingen.]2
----------
(1)<KB 2009-12-30/06, art. 4, 044; Inwerkingtreding : 01-07-2009>
(2)<KB 2010-10-15/04, art. 7, 045; Inwerkingtreding : 01-01-2009>
(3)<KB 2013-08-30/31, art. 3, 051; Inwerkingtreding : 01-01-2013>
(4)<KB 2019-12-20/31, art. 3, 058; Inwerkingtreding : 01-01-2020>
```

### annual-holidays-royal-decree-1967 p-b3b345445c098451124d5f48 (context by lk-abe0e395-7735-4f33-80c0-8308ea63866e)

```text
Art. 15. <KB 2001-06-13/32, art. 3, 032; Inwerkingtreding : 01-01-2001> Het bedrag van de inhouding bedoeld in artikel 19, § 1, eerste lid, 1°, van de gecoördineerde wetten is op 1 pct. vastgesteld.
```

### annual-holidays-royal-decree-1967 p-b1c7894082b53cdb63c9edbd (cited by lk-abe0e395-7735-4f33-80c0-8308ea63866e)

```text
Art. 16.<KB 2004-06-22/31, art. 1, 039; Inwerkingtreding : 01-01-2003; zie ook KB 2004-06-22/31, art. 25, eerste streepje> Voor de berekening van het bedrag van het vakantiegeld worden met dagen normale werkelijke arbeid gelijkgesteld, de dagen arbeidsonderbreking ingevolge :
1° een arbeidsongeval of beroepsziekte, aanleiding gevend tot schadeloosstelling;
2° een ongeval of ziekte niet bedoeld sub 1°;
3° de moederschapsrust;
4° het vaderschapsverlof bedoeld in de arbeidswet van 16 maart 1971;
5° het vervullen van militieverplichtingen.
Het voordeel van de gelijkstelling wordt beperkt tot de werknemer van vreemde nationaliteit, onderdaan van één der Lid-Staten van de Europese Unie, die in zijn land opgeroepen wordt in vredestijd;
6° het vervullen van burgerplichten zonder behoud van loon;
7° het vervullen van een openbaar mandaat;
8° de uitoefening van de functie van rechter in sociale zaken;
9° het vervullen van een syndicale opdracht;
10° de deelneming aan cursussen of studiedagen gewijd aan sociale promotie;
11° de deelname aan een staking die zich voordoet in de schoot van de onderneming voor de werknemers die er aan hebben deelgenomen, op voorwaarde dat deze staking de instemming of de steun van een der interprofessionele syndicale organisaties, vertegenwoordigd bij de Nationale arbeidsraad, bekomen heeft;
12° een lock-out;
13° de tijdelijke werkloosheid ingevolge staking voor de werknemers aan wie de hoedanigheid van werkloze werd toegekend ingevolge artikel 73 van het koninklijk besluit van 25 november 1991 houdende de werkloosheidsreglementering en mits toestemming van het Beheerscomité van de Rijksdienst voor Jaarlijkse Vakantie;
14° (een schorsing van de arbeidsovereenkomst of van het leercontract [5 van de leerling bedoeld in artikel 1bis van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders]5 wegens tijdelijke werkloosheid ingevolge gebrek aan werk wegens economische oorzaken.
De gelijkstelling in het eerste lid, wordt evenwel geweigerd wanneer blijkt dat de schorsing van de arbeidsovereenkomst hetzij is ingevoerd zonder dat de verplichtingen inzake notificatie of werkhervatting werden nageleefd, hetzij een deeltijds werk, een vooropzegperiode of tijdelijke werkloosheid wegens andere oorzaken maskeert, hetzij voortvloeit uit het seizoensgebonden karakter van de onderneming, hetzij het gevolg is van een gebrekkige organisatie of van slecht beheer van de onderneming, hetzij van structurele aard is.
Kan namelijk worden beschouwd als van structurele aard, het gebrek aan werk dat eigen is aan de aard van de werkzaamheid van het bedrijf of van de sector of dat ertoe strekt permanent te worden doordat het over meerdere dienstjaren quasi ononderbroken aanhoudt of een onevenwicht vertoont ten opzichte van de arbeidsprestaties van dezelfde werknemers;) <KB 2004-11-10/35, art. 1, 040; Inwerkingtreding : 03-12-2004>
15° een profylactisch verlof;
16° de volledige werkverwijdering als maatregel van moederschapsbescherming;
```

### annual-holidays-royal-decree-1967 p-1667f3c115106c9eb61dc4d0 (context by lk-abe0e395-7735-4f33-80c0-8308ea63866e)

```text
17° de feestdagen en vervangingsdagen tijdens een periode van tijdelijke werkloosheid, bedoeld in artikel 13, § 2, van het koninklijk besluit van 18 april 1974 tot bepaling van de algemene wijze van uitvoering van de wet van 4 januari 1974 betreffende de feestdagen;
18° een vaderschapsverlof bedoeld in de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten [4 ...]4 (...); <KB 2006-02-14/39, art. 1, 1°, 041; Inwerkingtreding : 25-07-2004>
(19° een adoptieverlof.) <KB 2006-02-14/39, art. 1, 2°, 041; Inwerkingtreding : 25-07-2004>
[1 20° de periodes van tijdelijke aanpassing van de arbeidsduur, voorzien bij artikel 353bis /3 van de programmawet van 24 december 2002;
21° de periodes van vermindering van de arbeidsprestaties, bedoeld in artikel 15 van de wet van 19 juni 2009 houdende diverse bepalingen over tewerkstelling in tijden van crisis.]1
[2 22° het verlof voor pleegzorg bedoeld bij artikel 30quater van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten;]2
[3 23° het gecumuleerde totaal van de borstvoedingspauzes zoals voorzien bij de collectieve arbeidsovereenkomst nr. 80 van 27 november 2001, gesloten in de Nationale Arbeidsraad en bindend verklaard bij koninklijk besluit van 21 januari 2002, die een recht op borstvoedingspauzes invoert;]3
[6 24° pleegouderverlof bedoeld in artikel 30sexies van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten;]6
----------
(1)<KB 2009-12-30/06, art. 2, 044; Inwerkingtreding : 01-07-2009>
(2)<KB 2010-10-15/04, art. 5, 045; Inwerkingtreding : 01-01-2009>
(3)<KB 2013-08-30/31, art. 1, 051; Inwerkingtreding : 01-01-2013>
(4)<KB 2015-10-12/04, art. 1, 053; Inwerkingtreding : 11-08-2013>
(5)<KB 2017-02-09/18, art. 1, 054; Inwerkingtreding : 01-07-2015>
(6)<KB 2019-12-20/31, art. 1, 058; Inwerkingtreding : 01-01-2020>
```

### fire-safety-royal-decree-1994 p-78eef66e950c559626319777 (context by lk-af0a5504-9bc5-43a8-88ae-70646327bd19, lk-b0c17535-4ae3-4f21-a207-8af17a459cd6, lk-c4701093-8350-4bd0-9747-95b0c5d05876)

```text
- bevindt de onderrand van de onderste verluchtingsopening zich op minder dan 30 cm van het laagste punt van het stooklokaal;
- mag het kanaal of het kanaalstelsel van de bovenste verluchtingsopening die het stooklokaal met de buitenlucht verbindt, geen neerwaartse helling hebben.
- als de brandstof zwaarder is dan lucht:
- bevindt de bovenrand van de bovenste verluchtingsopening zich op minder dan 30 cm van het hoogste punt van het stooklokaal;
- bevindt de onderrand van de onderste verluchtingsopening zich gelijk met de vloer van het stooklokaal;
- mag het kanaal of het kanaalstelsel van de onderste verluchtingsopening die het stooklokaal met de buitenlucht verbindt, geen opwaartse helling hebben;
- mogen de vloeren van de lokalen die aan het stooklokaal grenzen en daarmee in verbinding staan, zich niet op een lager peil dan dat van de vloer van het stooklokaal bevinden.
De verluchtingsopeningen mogen uitgerust worden met gemotoriseerde verluchtingskleppen.
4.5.2.3 De automatische uitschakeling van de energietoevoer en de opening van de eventuele gemotoriseerde verluchtingskleppen wordt als volgt bevolen:
- automatisch bij de detectie van een gaslek in het stooklokaal ;
- automatisch bij de detectie van een brand in het stooklokaal;
- automatisch bij een defect aan de energiebron, de voeding of de bediening (toestel met positieve veiligheid).
4.5.2.4 Bovendien, moet het mogelijk zijn om de energietoevoer (elektrisch en brandstof) manueel uit te schakelen via een bediening gelegen buiten het stooklokaal.
De manuele uitschakeling van de brandstoftoevoer wordt verzekerd door een handmatig bediende sectioneerkraan voorzien in de gastoevoer naar de stookafdeling, zodat de gastoevoer van buiten de stookafdeling, op een bereikbare plaats buiten het gebouw of een ruimte binnen het gebouw waartoe men toegang heeft zonder sleutel, op een afstand van maximum 20 van de stookafdeling, zonder hulpmiddelen kan worden bediend in geval van nood.
De kraan van de gasmeter of tussengasmeter kan de functie van deze sectioneerkraan vervullen indien aan bovenstaande voorwaarden voldaan is.
4.6 Brandstofopslagruimtes
4.6.1 Toegelaten uitrustingen
Alleen de volgende uitrustingen zijn toegelaten in de brandstofopslagruimtes:
- uitrustingen voor de opslag of het vervoer van brandstoffen;
- taakgerichte uitrustingen, zoals kunstlicht en gasmeter, en de veiligheidsuitrustingen, zoals de brandbestrijdingsmiddelen, die enkel de stookafdeling bedienen;
```

### construction-works-act-1960 p-971950b6d9bd33b7075df9f9 (context by lk-c03b8859-b6b8-4bd6-ba52-5a53312477cb)

```text
Art. 4bis.
<Opgeheven bij W 2026-05-18/10, art. 20, 005; Inwerkingtreding : 01-06-2026>
```

### construction-works-act-1960 p-fe1d1ca5e81626ec3fc990c0 (cited by lk-c03b8859-b6b8-4bd6-ba52-5a53312477cb)

```text
Art. 5. Er wordt geen afbreuk gedaan aan de afwijkende bepalingen, vervat in de wetten en besluiten betreffende de arbeidsduur en de rustdagen.
Wanneer bij toepassing van deze afwijkende bepalingen het werk wordt uitgevoerd buiten de in artikel 4 gestelde perken, moet de Minister tot wiens bevoegdheid de arbeid behoort, op de hoogte worden gebracht op de wijze en binnen de termijn door de Koning vastgesteld, tenzij het een in het (arbeidsreglement) voorziene arbeidsregeling betreft. <KBN5 23-10-1978, art. 24, § 1>
(De werkgever die geen arbeidsreglement ter beschikking heeft op de plaats waar de werken worden uitgevoerd waarop deze wet van toepassing is, kan de afwijkingen bedoeld in het eerste lid niet inroepen.) <KBN5 23-10-1978, art. 24, § 2.>
```

### construction-works-act-1960 p-66615fc5718399624c7d620f (context by lk-c03b8859-b6b8-4bd6-ba52-5a53312477cb)

```text
Art. 6.[1 De inbreuken op de bepalingen van deze wet en van de uitvoeringsbesluiten ervan worden opgespoord, vastgesteld en bestraft overeenkomstig het Sociaal Strafwetboek.
De sociaal inspecteurs beschikken over de in de artikelen 23 tot 39 van het Sociaal Strafwetboek bedoelde bevoegdheden wanneer zij, ambtshalve of op verzoek, optreden in het kader van hun opdracht tot informatie, bemiddeling en toezicht inzake de naleving van de bepalingen van deze wet en de uitvoeringsbesluiten ervan.]1
----------
(1)<W 2010-06-06/06, art. 42, 004; Inwerkingtreding : 01-07-2011>
```

### construction-works-royal-decree-1960-05-30 p-c474b06adb60ed23f2a2ad83 (context by lk-c03b8859-b6b8-4bd6-ba52-5a53312477cb)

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
Dossiernummer : 1960053001
Naar boven
Naar boven
```

### construction-works-royal-decree-1960-05-30 p-a53ac31fc13dec29f4f3b1f5 (cited by lk-c03b8859-b6b8-4bd6-ba52-5a53312477cb)

```text
Titel
1960053001
30 MEI 1960. - Koninklijk besluit getroffen in uitvoering van de wet van 6 april 1960 betreffende de uitvoering van bouwwerken(NOTA : Raadpleging van vroegere versies vanaf 01-06-2026 en tekstbijwerking tot 01-06-2026)
Publicatie: 3 juni 1960
Nummer: 1960053001
bladzijde: 4183
Dossiernummer: 1960-05-30/01
Inwerkingtreding : 3 juni 1960
1 gearchiveerde versie
```

### construction-works-royal-decree-1960-05-30 p-f35ed04b5c8416c6b4d1eb87 (context by lk-c03b8859-b6b8-4bd6-ba52-5a53312477cb)

```text
Inhoudstafel
```

### construction-works-royal-decree-1960-05-30 p-9c57da9b23a6f8e43487692d (cited by lk-c03b8859-b6b8-4bd6-ba52-5a53312477cb)

```text
Artikel 1bis.
<Opgeheven bij W 2026-05-18/10, art. 21, 002; Inwerkingtreding : 01-06-2026>
```

### construction-works-royal-decree-1960-05-30 p-786add300069e82447109033 (cited by lk-c03b8859-b6b8-4bd6-ba52-5a53312477cb)

```text
Art. 2. In de door artikel 5, 2° lid, van de wet van 6 april 1960 betreffende de uitvoering van bouwwerken bepaalde gevallen moet de Minister van Arbeid op de hoogte gebracht worden bij een aan de sociale inspecteur van het distrikt, waar de werken worden uitgevoerd, gericht schrijven ten laatste de dag voor deze waarop van de afwijkende bepalingen, bedoeld in de wetten en besluiten betreffende de arbeidsduur en de rustdagen, gebruik gemaakt wordt.
Wanneer het niet mogelijk is geweest zich te houden aan het bepaalde in vorig lid, inzonderheid in de gevallen voorzien (in de artikelen 24, § 1, 1° en 25 van de arbeidswet van 16 maart 1971) moet de Minister van Arbeid verwittigd worden binnen de vierentwintig uren welke volgen op het begin van uitvoering der werken. <KB 20-05-1980, art. 2>
```

### construction-works-royal-decree-1960-05-30 p-df5fbebc44bc66b44d5a9b63 (context by lk-c03b8859-b6b8-4bd6-ba52-5a53312477cb)

```text
Art. 3. Onverminderd de plichten welke de ambtenaren van de gerechtelijke politie zijn opgelegd, worden er mede belast te waken over de naleving van de wet van 6 april 1960 betreffende de uitvoering van bouwwerken en de inbreuken er op vast te stellen :
a) de sociale inspekteurs en kontroleurs van het Ministerie van Arbeid;
b) het personeel van de Rijkswacht;
c) de ambtenaren en agenten van de plaatselijke politie.
```

### construction-works-act-1960 p-0c102377645fc933f9e8f671 (context by lk-c03b8859-b6b8-4bd6-ba52-5a53312477cb)

```text
Art. 3. Deze wet is niet van toepassing op :
1° De werken uitgevoerd door de meester van het werk zelf, alleen of slechts bijgestaan door zijn echtgenote of bloed- of aanverwanten tot en met de 4° graad;
2° De gelegenheidswerken die uitgevoerd worden met een medewerking welke verleend wordt om niet hetzij als onderlinge hulp bij het bouwen, het verbeteren of het onderhoud van de eigen woning, hetzij uit sociaal dienstbetoon;
3° De gelegenheidswerken van huishoudelijke aard, waarvan de waarde, duur en herhaling de door de Koning vast te stellen maxima niet overschrijden;
4° De werken die als bijkomende bedrijvigheid worden uitgevoerd in een onderneming waarvan de hoofdzakelijke bedrijvigheid niet bestaat in de onder het eerste artikel van deze wet genoemde werken, voor zover zij door het personeel van die onderneming worden uitgevoerd (en het geen werken betreft voor rekening van derden;) <KBN5 23-10-1978, art. 21.>5° de prestaties die door de zelfstandige arbeider alleen of bijgestaan door gezinsleden-helpers verricht worden, zo hij ingeschreven is in het handels- of ambachtsregister als aannemer of zich als zodanig aan het publiek voorstelt door middel van een uithangbord, van publiciteit of op een andere wijze.
```

### construction-works-act-1960 p-986609faabbe7913c762783c (cited by lk-c03b8859-b6b8-4bd6-ba52-5a53312477cb)

```text
Art. 4.De werken waarop deze wet van toepassing is mogen niet uitgevoerd worden :
1°[1 ...]1
2° 's zaterdags of gedurende het gedeelte van de zaterdag tijdens hetwelk, door of krachtens de wet of bij toepassing van een bij koninklijk besluit algemeen verbindend verklaarde (in het paritair comité gesloten collectieve arbeidsovereenkomst) aan de werknemers van de bouwnijverheid of van een tak ervan rust is toegestaan; <KB 01-03-1971, art. 11>
3° 's zondags;
4° op een feestdag of een dag ter vervanging voor de welke belanghebbende zijn loon ontvangt bij toepassing of krachtens (de wet van 4 januari 1974 betreffende de feestdagen.) <KBN5 23-10-1978, art. 22.>
----------
(1)<W 2026-05-18/10, art. 19, 005; Inwerkingtreding : 01-06-2026>
```

### labour-act-2026-05-18 p-0e2672651bd0c1030ac0dcd7 (context by lk-c03b8859-b6b8-4bd6-ba52-5a53312477cb)

```text
Art. 18. Hoofdstuk 7 van de wet van 3 oktober 2022 houdende diverse arbeidsbepalingen, dat de artikelen 27 en 28 bevat, wordt opgeheven.
Onderafdeling 4. - Wijziging van de wet van 6 april 1960 betreffende de uitvoering van bouwwerken
```

### labour-act-2026-05-18 p-f3bbac31fd30bbde2ace9ece (cited by lk-c03b8859-b6b8-4bd6-ba52-5a53312477cb)

```text
Art. 19. In artikel 4 van de wet van 6 april 1960 betreffende de uitvoering van bouwwerken wordt de bepaling onder 1° opgeheven.
```

### labour-act-2026-05-18 p-85e756603e1922d816b60b99 (context by lk-c03b8859-b6b8-4bd6-ba52-5a53312477cb)

```text
Art. 20. Artikel 4bis van dezelfde wet, ingevoegd bij koninklijk besluit van 23 oktober 1978, wordt opgeheven.
Onderafdeling 5. - Wijziging van het koninklijk besluit van 30 mei 1960 getroffen in uitvoering van de wet van 6 april 1960 betreffende de uitvoering van bouwwerken
```

### labour-act-2026-05-18 p-ddac4ba095c1cfb9a5c6b7ed (context by lk-c03b8859-b6b8-4bd6-ba52-5a53312477cb)

```text
Art. 26. In artikel 8 van de wet van 24 juli 1987 betreffende de tijdelijke arbeid, de uitzendarbeid en het ter beschikking stellen van werknemers ten behoeve van gebruikers, vervangen bij de wet van 30 augustus 2016, worden de volgende wijzigingen aangebracht:
a) in paragraaf 2 wordt het eerste lid opgeheven;
b) in paragraaf 2, derde lid, worden de woorden "de vorige twee leden" vervangen door de woorden "het eerste lid";
c) in paragraaf 3, tweede lid, wordt de bepaling onder 1° opgeheven.
Afdeling 7. - Inwerkingtreding
```

### labour-act-2026-05-18 p-c7941fd8be18b89d8707f501 (cited by lk-c03b8859-b6b8-4bd6-ba52-5a53312477cb)

```text
Art. 27. De afdelingen 1, 2, en 4 treden in werking op 1 juni 2026.
In afwijking van het vorige lid, heeft artikel 6 uitwerking met ingang van 1 maart 2026.
HOOFDSTUK 3. - Collectieve arbeidsbetrekkingen
```

### labour-act-2026-05-18 p-478bf5d4b733f9310fa538a1 (context by lk-c03b8859-b6b8-4bd6-ba52-5a53312477cb)

```text
Art. 28. In artikel 8, § 1 van de wet van 21 december 2007 betreffende de uitvoering van het interprofessioneel akkoord 2007-2008 wordt de volgende aanpassing aangebracht:
Aan het einde van de eerste paragraaf worden de volgende woorden toegevoegd: "via een digitale applicatie die de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg daartoe ter beschikking stelt op zijn website".
```

### labour-act-2026-05-18 p-76ba830dd18525c1bbaad57c (cited by lk-c03b8859-b6b8-4bd6-ba52-5a53312477cb)

```text
Art. 21. Artikel 1bis van het koninklijk besluit van 30 mei 1960, getroffen in uitvoering van de wet van 6 april 1960 betreffende de uitvoering van bouwwerken, ingevoegd bij koninklijk besluit van 20 mei 1980, wordt opgeheven.
Onderafdeling 6. - Wijziging van de wet van 17 maart 1987 betreffende de invoering van nieuwe arbeidsregelingen in de ondernemingen
```

### labour-act-2026-05-18 p-1fbc7e78e4b43d985f8c49e7 (context by lk-c03b8859-b6b8-4bd6-ba52-5a53312477cb)

```text
Art. 22. In artikel 2 van de wet van 17 maart 1987 betreffende de invoering van nieuwe arbeidsregelingen in de ondernemingen, laatstelijk gewijzigd bij de wet van 15 januari 2018, wordt de bepaling onder 2° opgeheven.
Onderafdeling 7. - Evaluatie
```

### construction-works-royal-decree-1960-05-30 p-7f5d2994b4b36454c4b1b754 (context by lk-c03b8859-b6b8-4bd6-ba52-5a53312477cb)

```text
Artikel 1. De gelegenheidswerken van huishoudelijke aard bedoeld in artikel 3, 3°, van de wet van 6 april 1960 betreffende de uitvoering van bouwwerken, mogen in hoofde van de meester van het werk, vier dagen per jaar niet overschrijden.
```

### construction-works-royal-decree-1960-05-30 p-a8ec6fa2ded1b9f9630fcd8f (context by lk-c03b8859-b6b8-4bd6-ba52-5a53312477cb)

```text
Aanhef
Gelet op de wet van 6 april 1960, betreffende de uitvoering van bouwwerken, inzonderheid op de artikelen 3, 5 en 6;
.....
Op de voordracht van Onze Minister van Arbeid,
.....
```

### construction-works-royal-decree-1960-05-30 p-0b8d738afd672004d74faf9d (cited by lk-c03b8859-b6b8-4bd6-ba52-5a53312477cb)

```text
Wijziging(en)
Wet van 18-05-2026 gepubliceerd op 01-06-2026
Gewijzigd artikel :1bis
```

### construction-works-royal-decree-1960-05-30 p-00683501716cb6211dd8b5f2 (context by lk-c03b8859-b6b8-4bd6-ba52-5a53312477cb)

```text
Links
https://www.ejustice.just.fgov.be/eli/besluit/1960/05/30/1960053001/justel Link kopiëren
Beeld van de officiële publicatie
PDF geconsolideerde versie
```

### brussels-road-works-implementing-decree-2019-04-04 p-8d2c1ee0dd387a23467869be (context by lk-e31b338b-abb6-40dc-9500-8c5e75017ef4)

```text
Art. 34. Accessibilité des propriétés riveraines
Les accès aux immeubles riverains sont rendus accessibles par une passerelle conforme aux exigences reprises en annexe 4, titre II.
```

### brussels-road-works-implementing-decree-2019-04-04 p-1977135873f09a92ec9c79a1 (cited by lk-e31b338b-abb6-40dc-9500-8c5e75017ef4)

```text
Art. 35. Circulation des véhicules d'urgence
Une zone de circulation est, en permanence, maintenue libre de tout obstacle entre l'emprise du chantier et le trottoir opposé, en vue de permettre la circulation des véhicules assurant des services d'incendie ou d'aide médicale urgente. Sauf dans les voiries présentant une largeur de 4 mètres ou moins, cette zone présente une largeur de :
1° Minimum 3 mètres, lorsque la longueur de l'emprise du chantier n'excède pas 20 mètres;
2° Minimum 3,5 mètres, lorsque la longueur de l'emprise du chantier excède 20 mètres mais n'excède pas 50 mètres;
3° Minimum 4 mètres, lorsque la longueur de l'emprise du chantier excède 50 mètres.
Lorsque l'emprise du chantier se trouve sur ou à proximité d'un endroit où les véhicules de secours sont susceptibles de manoeuvrer, une zone de braquage de 11 mètres de rayon intérieur et de 15 mètres de rayon extérieur est, en permanence, maintenue libre de tout obstacle.
La limite de la zone de circulation ne peut pas être située à plus de 10 mètres du plan des façades.
Si ces prescriptions ne peuvent pas être respectées, l'impétrant, ou l'impétrant-pilote en cas de chantier coordonné, requiert l'avis du SIAMU et le joint à sa demande d'autorisation d'exécution de chantier, ou à son avis de démarrage de chantier si le chantier n'est pas soumis à autorisation.
```

### brussels-road-works-implementing-decree-2019-04-04 p-681c50a4a9f7b687ecc81a1b (context by lk-e31b338b-abb6-40dc-9500-8c5e75017ef4)

```text
Art. 36. Circulation des véhicules de transport public et d'enlèvement des déchets ménagers
Un chantier ne peut perturber, directement ou indirectement, la circulation des véhicules de transport public et l'accessibilité à leurs arrêts et à leurs stations, ainsi que la circulation des véhicules d'enlèvement des déchets ménagers.
Si cette prescription ne peut pas être respectée, l'impétrant, ou l'impétrant-pilote en cas de chantier coordonné, requiert l'avis de la société concernée et le joint à sa demande d'autorisation d'exécution de chantier ou à son avis de démarrage de chantier si le chantier n'est pas soumis à autorisation. A défaut d'avis rendu dans les dix jours ouvrables de la demande, cette exigence est levée.
```

### brussels-roadworks-decree-2019-gazette-annexes p-2d42965c9446107466a07bd7 (context by lk-e31b338b-abb6-40dc-9500-8c5e75017ef4)

```text
Art. 34. Accessibilité des propriétés riveraines Art. 34. Toegang tot de naburige eigendommen
Les accès aux immeubles riverains sont rendus accessibles par une De naburige gebouwen zijn toegankelijk gemaakt via een loopplank
passerelle conforme aux exigences reprises en annexe 4, titre II. die voldoet aan de eisen van bijlage 4, titel II.
```

### brussels-roadworks-decree-2019-gazette-annexes p-6bb9998fec128aa6f4a6cb8a (cited by lk-e31b338b-abb6-40dc-9500-8c5e75017ef4)

```text
Art. 35. Circulation des véhicules d’urgence Art. 35. Verkeer van voertuigen van hulpdiensten
Une zone de circulation est, en permanence, maintenue libre de tout Er wordt voortdurend een verkeerszone vrijgehouden van ieder
obstacle entre l’emprise du chantier et le trottoir opposé, en vue de obstakel tussen het terrein van de bouwplaats en het voetpad aan de
permettre la circulation des véhicules assurant des services d’incendie overkant om het verkeer van brandweervoertuigen of voertuigen van
ou d’aide médicale urgente. Sauf dans les voiries présentant une medische hulpdiensten toe te staan. Behalve op openbare wegen met
largeur de 4 mètres ou moins, cette zone présente une largeur de : een breedte van 4 meter of minder, heeft deze zone een breedte van:
1° Minimum 3 mètres, lorsque la longueur de l’emprise du chantier 1° Minstens 3 meter wanneer de lengte van het terrein van de
n’excède pas 20 mètres; bouwplaats niet meer dan 20 meter bedraagt;
2° Minimum 3,5 mètres, lorsque la longueur de l’emprise du chantier 2° Minstens 3,5 meter wanneer de lengte van het terrein van de
excède 20 mètres mais n’excède pas 50 mètres; bouwplaats meer dan 20 meter bedraagt, maar niet meer dan 50 meter;
3° Minimum 4 mètres, lorsque la longueur de l’emprise du chantier 3° Minstens 4 meter wanneer de lengte van het terrein van de
excède 50 mètres. bouwplaats meer dan 50 meter bedraagt.
Lorsque l’emprise du chantier se trouve sur ou à proximité d’un Wanneer het terrein van de bouwplaats zich op of in de buurt van een
endroit où les véhicules de secours sont susceptibles de manœuvrer, plaats bevindt waar hulpverleningsvoertuigen kunnen manoeuvreren,
une zone de braquage de 11 mètres de rayon intérieur et de 15 mètres wordt een draaizone met een binnenstraal van 11 meter en een
de rayon extérieur est, en permanence, maintenue libre de tout obstacle. buitenstraal van 15 meter voortdurend vrijgehouden van obstakels.
La limite de la zone de circulation ne peut pas être située à plus De grens van de verkeerszone mag zich niet verder dan 10 meter van
de 10 mètres du plan des façades. het gevelplan bevinden.
Si ces prescriptions ne peuvent pas être respectées, l’impétrant, ou Indien niet aan deze eisen kan worden voldaan, vraagt de verzoeker
l’impétrant-pilote en cas de chantier coordonné, requiert l’avis du of de leidende verzoeker het advies van de DBDMH bij een gecoördi-
```

### brussels-roadworks-decree-2019-gazette-annexes p-88496abff0d920ab7642a225 (context by lk-e31b338b-abb6-40dc-9500-8c5e75017ef4)

```text
SIAMU et le joint à sa demande d’autorisation d’exécution de chantier, neerde bouwplaats en voegt hij dit bij zijn aanvraag tot uitvoeringsver-
ou à son avis de démarrage de chantier si le chantier n’est pas soumis gunning, of zijn bericht van opstarting van de bouwplaats indien de
à autorisation. bouwplaats niet aan een vergunning is onderworpen.
41258 MONITEUR BELGE — 29.04.2019 — BELGISCH STAATSBLAD
```

### brussels-public-road-works-ordinance-2018 p-62803eb56b32de6f839c90c6 (context by lk-e31b338b-abb6-40dc-9500-8c5e75017ef4)

```text
Art. 52. Voor de bouwplaatsen die vrijgesteld zijn van bijzondere uitvoeringsvoorwaarden, is geen enkele interventie van de betrokken bestuurder vereist.
De aangever voltooit zijn bouwplaats op dezelfde dag als de dag waarop hij die bouwplaats opstart.
BOEK III. - UITVOERING VAN EEN BOUWPLAATS
TITEL 1. - Algemene bepalingen
Toepassingsgebied
```

### brussels-public-road-works-ordinance-2018 p-94b97f2d540930087f62017f (cited by lk-e31b338b-abb6-40dc-9500-8c5e75017ef4)

```text
Art. 53. Behoudens andersluidende vermelding zijn de bepalingen van dit Boek niet toepasselijk op de bouwplaatsen die zijn vrijgesteld van uitvoeringsvergunning en van bijzondere uitvoeringsvoorwaarden.
Terminologie
```

### brussels-public-road-works-ordinance-2018 p-f2a90b4dc1681f077459cdb6 (context by lk-e31b338b-abb6-40dc-9500-8c5e75017ef4)

```text
Art. 54. Behoudens andersluidende vermelding :
- zijn de verplichtingen die dit Boek aan de verzoeker oplegt, in geval van geco�rdineerde bouwplaats, ten laste van de leidende verzoeker ;
- zijn de bepalingen van dit Boek betreffende de bouwplaats, voor de bouwplaatsen die meerdere fasen omvatten, toepasselijk op elk van die fasen.
Aansprakelijkheid van de verzoekers
```

### brussels-road-works-implementing-decree-2019-04-04 p-b2ea597fe431a8a735bf41af (context by lk-e31b338b-abb6-40dc-9500-8c5e75017ef4)

```text
Art. 23. Contenu de la déclaration d'exécution de chantier
§ 1er. Le dossier de déclaration d'exécution de chantier contient les informations suivantes :
1° La nature du chantier;
2° Les limites de l'emprise du chantier envisagée;
3° La ou les zone(s) de travail;
4° La période d'exécution envisagée;
La durée estimée du chantier.
§ 2. Le cas échéant, le dossier de déclaration d'exécution de chantier contient les informations complémentaires suivantes :
1° Si l'emprise du chantier nécessite d'empiéter sur un emplacement de stationnement réservé aux taxis ou sur un arrêt d'une ligne de transports en commun : la localisation de l'emplacement ou de l'arrêt de substitution temporaire éventuellement proposé par l'impétrant et l'avis de la Direction des Taxis de Bruxelles Mobilité à ce sujet. A défaut d'avis rendu dans les dix jours ouvrables de la demande, cette exigence est levée;
2° Si l'emprise du chantier nécessite d'empiéter sur un emplacement de stationnement ou sur un arrêt réservé une autre catégorie de véhicules que celles visées au point précédent ou sur un emplacement ou une installation (rampe, accès aux édicules des transports en commun...) destiné(e) aux PMR : la localisation de l'emplacement, de l'arrêt ou de l'installation de substitution temporaire éventuellement proposé(e) par l'impétrant.
```

### brussels-road-works-implementing-decree-2019-04-04 p-b774b981fd1356c7cd9919fe (cited by lk-e31b338b-abb6-40dc-9500-8c5e75017ef4)

```text
Art. 24. Dispense de conditions particulières d'exécution
§ 1er. Sous réserve de l'alinéa 2, sont dispensés de conditions particulières d'exécution les chantiers qui répondent aux conditions suivantes :
1° Présenter une emprise située entièrement en dehors de la chaussée et de la piste cyclable et couvrir une zone de travail de maximum 50 m2;
2° Etre exécuté en vingt-quatre heures maximum;
3° Assurer le repavage ou, plus généralement, remettre le revêtement dans son état préalable au chantier, dans les cinq jours ouvrables de la fin des travaux ayant nécessité la réalisation du chantier, à la condition que, dans l'intervalle, la zone concernée soit franchissable.
Cette dispense n'est accordée à un même impétrant, au même endroit, que pour trois déclarations par trimestre.
§ 2. Sont dispensées de conditions particulières d'exécution les interventions ponctuelles visées à l'article 10, § 2, dans les conditions prévues par cette disposition.
LIVRE III. - EXECUTION D'UN CHANTIER
TITRE 1er. . - DISPOSITIONS GENERALES
```

### brussels-road-works-implementing-decree-2019-04-04 p-040749da36fb7d940c0050d3 (context by lk-e31b338b-abb6-40dc-9500-8c5e75017ef4)

```text
Art. 25. Obligation générale de sécurité et de praticabilité
Les impétrants se conforment aux obligations que leur impose le présent Livre en assurant, en toutes circonstances, la sécurité des usagers et des riverains de la voirie.
En outre, les impétrants placent toute la signalisation et tous les panneaux d'information de manière à ne pas gêner les usagers et les riverains de la voirie ou, à tout le moins, à limiter autant que possible la gêne occasionnée.
TITRE 2. - OBLIGATIONS DE CHANTIER
CHAPITRE 1er. . - Avant le début du chantier
Section 1ère. - Information active
```

### brussels-road-works-implementing-decree-2019-04-04 p-c44ba7ecb023e84fdf00ac30 (context by lk-e31b338b-abb6-40dc-9500-8c5e75017ef4)

```text
Art. 2. Habilitation
Les missions d'administrateur qui incombent à la Région de Bruxelles-Capitale sont exercées par la Direction Coordination des Chantiers de Bruxelles Mobilité.
```

### brussels-road-works-implementing-decree-2019-04-04 p-e5ddd191bd54c475d2df97c3 (cited by lk-e31b338b-abb6-40dc-9500-8c5e75017ef4)

```text
Art. 3. Ordre de priorité et dérogation
Les impétrants et les administrateurs conçoivent, organisent, gèrent, autorisent et contrôlent les chantiers de manière à préserver autant que possible, autour du chantier, la viabilité de la voirie, dans le respect du présent arrêté et de ses annexes 3 et 4.
Si les caractéristiques de la voirie et/ou du chantier ne permettent pas de disposer de l'espace nécessaire pour assurer, conformément aux exigences visées à l'alinéa précédent, les déplacements de tous les types d'usagers de la voirie concernée par le chantier, les administrateurs peuvent, dans l'autorisation d'exécution de chantier, accorder des dérogations aux exigences du présent arrêté, à la condition de donner la priorité, dans l'ordre suivant :
1° aux usagers actifs ;
2° aux véhicules de transport en commun;
3° aux véhicules d'urgence et aux véhicules d'enlèvement des déchets ménagers;
4° aux autres véhicules à moteur.
TITRE 3. - LA COMMISSION DE COORDINATION DES CHANTIERS
```

### brussels-road-works-implementing-decree-2019-04-04 p-b7bb492d87aa2ebb3570b4a6 (context by lk-e31b338b-abb6-40dc-9500-8c5e75017ef4)

```text
Art. 4. Organisation et fonctionnement
§ 1er. La Commission adopte et soumet à l'approbation du Gouvernement un règlement d'ordre intérieur, qui règle notamment :
1° le mode de convocation aux réunions;
2° la présentation des ordres du jour et des procès-verbaux des réunions;
3° le mode de remplacement du président en l'absence de celui-ci;
4° les modalités de calcul des jetons de présence et du remboursement des frais visés au § 3;
5° les modalités de la désignation éventuelle d'experts indépendants.
§ 2. Lorsqu'un membre effectif est empêché, il se fait remplacer par son suppléant et en avise le Secrétariat permanent.
En cas de vacance du mandat d'un membre ayant voix délibérative, pour quelque cause que ce soit, le membre suppléant siège jusqu'à ce qu'un remplaçant soit nommé.
Les membres de la Commission de coordination des chantiers ayant voix délibérative peuvent être révoqués par le Gouvernement soit en cas de manquements graves dans l'exercice de leur mission soit en cas d'absence sans juste motif à plus de trois séances consécutives de la Commission.
§ 3. Les membres de la Commission ayant voix délibérative, ainsi que ceux représentant les zones de police, perçoivent des jetons de présence chaque fois qu'ils participent à une réunion d'une durée d'au moins une heure et demie. Ils ont droit, en outre, au remboursement des frais exposés pour l'exercice de leur fonction.
Le total des jetons de présence que peut percevoir chaque membre est limité à 12.000 euros bruts par an. La valeur du jeton de présence est fixée à 60 euros bruts maximum pour chaque membre, à l'exception de celui qui préside la réunion de la Commission ou de la sous-commission, pour lequel cette valeur est fixée à 300 euros bruts maximum.
Les montants mentionnés à l'alinéa précédent suivent l'évolution de l'indice santé, conformément à la loi du 1er mars 1977 organisant un régime de liaison à l'indice des prix à la consommation du Royaume de certaines dépenses dans le secteur public.
Le remboursement des frais exposés pour l'exercice de leur fonction est limité, pour chaque membre, à 25 % du montant annuel de ses jetons de présence, après présentation de la preuve.
```

### bad-weather-wages-royal-decree-1981 p-f9dcd3047ed98ece95fd9a82 (context by lk-f68b8a13-c7c5-4c7b-8bc5-20b97b19e0bd)

```text
Tekst
```

### bad-weather-wages-royal-decree-1981 p-5753c1e1abfaa2c7cc0efbff (cited by lk-f68b8a13-c7c5-4c7b-8bc5-20b97b19e0bd)

```text
Artikel 1. Dit besluit is van toepassing op de werkgevers en de werklieden van de ondernemingen, die onder het Paritair Comité voor het bouwbedrijf ressorteren met de volgende normale activiteit:
_ geregeld optrekken van gebouwen door ondernemingen en particulieren voor eigen rekening of voor de verkoop van deze gebouwen;
_ verhuren van materieel aan bouwondernemingen;
_ zee- en rivierwerken, met inbegrip van het vlot trekken van boten en schepen, alsmede het opruimen van wrakken;
_ baggerwerken;
_ grondwerken, met inbegrip van boren, diepboren, uitgraven van putten, draineren en verlagen van de grondwaterstand;
_ funderingswerken, met inbegrip van heipalen, paalplanken en grondverbeteringswerken door welk systeem ook;
_ werk aan wegen, vliegveldbanen, fietspaden, voegwerk, straatwerk en wegbebakening;
_ metsel- en betonwerk, leggen van riolen en het bouwen van fabrieksschoorstenen;
_ de fabricage en tevens het plaatsen van prefabelementen zo deze activiteiten hoofdzakelijk door de onderneming worden uitgevoerd;
_ het plaatsen van prefabelementen;
_ werken voor het restaureren, reinigen en wassen van gevels en monumenten;
_ slopings- en slechtingswerken;
_ werken van asfalteren en bitumeren;
_ werken van aanleg en onderhoud van spoorwegen;
_ werken van oprichting van steigers;
_ werken tot geschikt maken voor de aanleg van speelpleinen, sportterreinen, parken en tuinen, tenzij zulks de bijkomstige activiteit is van een onderneming, die onder het Paritair Comité voor het tuinbouwbedrijf ressorteert;
_ werken van aanlegging van allerlei ondergrondse leidingen zoals watervoorziening, electrische kabels;
_ plaatsen van afsluitingen;
_ het vervoer te water eventueel door één der hiervoren genoemde ondernemingen ter uitvoering van de gewone activiteit van deze onderneming;
```

### bad-weather-wages-royal-decree-1981 p-dd8beaf8bb54f8208a2d809b (context by lk-f68b8a13-c7c5-4c7b-8bc5-20b97b19e0bd)

```text
_ voegwerken;
_ dakbedekkingen.
```

### bad-weather-wages-royal-decree-1981 p-5e7e9c625e2bc683e8b5e800 (cited by lk-f68b8a13-c7c5-4c7b-8bc5-20b97b19e0bd)

```text
Art. 2. <KB 1999-05-03/63, art. 2, 002; Inwerkingtreding : 01-10-1999> Wanneer de werkman die, op het ogenblik dat hij zich op het werk aanbiedt, geschikt is om te werken, tengevolge van slecht weder het werk waaraan hij bezig was niet kan verder zetten, mag de werkgever, in afwijking van de bepalingen van artikel 27, eerste lid van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, het normaal loon voor de niet gepresteerde arbeidsuren voor de helft betalen, indien het complement ervan door het Fonds voor Bestaanszekerheid van de Werklieden uit het Bouwbedrijf uitgekeerd wordt.
```

### bad-weather-wages-royal-decree-1981 p-90bc8687ca550c35b7a6d66a (cited by lk-f68b8a13-c7c5-4c7b-8bc5-20b97b19e0bd)

```text
Art. 3. De werkgever of zijn afgevaardigde beslist of het slechte weder de schorsing van de arbeid medebrengt, welke aldus tot de in artikel 1 bedoelde betaling aanleiding geeft.
De in het eerste lid bedoelde personen beschikken over alle beoordelingsvrijheid, inzonderheid wat de vaststelling betreft van het ogenblik waarop het werk dient hervat en de verplichting welke de werkman kan worden opgelegd, zich te hunner beschikking te houden om iedere taak die hem in het raam van zijn arbeidsovereenkomst redelijkerwijze kan worden opgelegd, uit te voeren, hetzij op een beschutte plaats, hetzij na levering van een daartoe geschikte beschermingskledij.
```

### bad-weather-wages-royal-decree-1981 p-f20c12e46c9d7c8f42ffd19e (cited by lk-f68b8a13-c7c5-4c7b-8bc5-20b97b19e0bd)

```text
Art. 4. De werkgever is ontslagen van de in artikel 2 bedoelde betaling, wanneer de werkman tijdens de beschouwde dag nalaat zich te gedragen naar de onderrichtingen welke hem werden gegeven betreffende:
1° de stopzetting van het werk;
2° de hervatting van het werk;
3° het ter beschikking blijven van de werkgever;
4° de vervulling van de in artikel 3, tweede lid, bedoelde taken.
```

### bad-weather-wages-royal-decree-1981 p-1c438d3f4110a625f0872ad3 (cited by lk-f68b8a13-c7c5-4c7b-8bc5-20b97b19e0bd)

```text
Art. 1bis. (Ingevoegd bij <KB 1999-05-03/63, art. 1, Inwerkingtreding : 01-10-1999>) In afwijking van artikel 27, eerste lid, 2° van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, heeft recht op het loon dat hem zou zijn toegekomen indien hij zijn dagtaak normaal had kunnen volbrengen, de werkman die, op het ogenblik dat hij zich naar het werk begeeft geschikt is om te werken en die, op het ogenblik dat hij zich op de bouwplaats aanbiedt, vaststelt dat hij zijn normale arbeidstaak kan aanvatten, maar die, buiten het geval van staking, wegens het slechte weder, de arbeid waaraan hij bezig was, niet kan verder zetten.
```

### bad-weather-wages-royal-decree-1981 p-8f2e3f52dbab2158457bad7f (context by lk-f68b8a13-c7c5-4c7b-8bc5-20b97b19e0bd)

```text
Art. 5. Het koninklijk besluit van 27 december 1963 betreffende de bezoldiging van de werklieden uit het bouwbedrijf voor de ingevolge slecht weder verloren arbeidsuren, wordt opgeheven.
```

