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
  "seconds": 16.4,
  "detail": "run by the remote factory executor at 71e5f056b40392de4f93623ea5f0a3a1b2c00dbc"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 10.1,
  "detail": "run by the remote factory executor at 71e5f056b40392de4f93623ea5f0a3a1b2c00dbc"
 }
]
```

## lk-1e98d88f-b74e-497c-a2d4-5de98253f3db

- inputSha256: `e7eba8ac4c23cd3e92d9c158db24777fd2f9aa8289031fb31b965c18e30a667d`
- dependencyDigests: `{}`
- passages: ghent-lez-price-regulation-2025-12-17/p-d5ec1036420c5933f74d0e71 (context), ghent-lez-price-regulation-2025-12-17/p-242f7729396231c7282e26a4 (cited), ghent-lez-price-regulation-2025-12-17/p-cc341a0968a19f16c0cd37dd (cited), ghent-lez-price-regulation-2025-12-17/p-f8716e1bc5fade973442e0b4 (cited), ghent-lez-price-regulation-2025-12-17/p-2497b8ec86feffe2d3560de2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1e98d88f-b74e-497c-a2d4-5de98253f3db","kind":"definition","title":"Ghent LEZ fee regulation, arts. 1-3 (consolidated to 17 December 2025): since 1 January 2020 Ghent levies a fee for granting access to the Ghent low-emission zone to certain vehicles that under the Flemish Government decision on low-emission zones (besluit van de Vlaamse Regering) have no access; terms follow the Ghent LEZ regulation; there are three tariff classes: A (M1), B (M2 up to 5 t and N1 up to 3.5 t) and C (M3 above 5 t, N2, N3 and wheeled agricultural or forestry tractors T)","jurisdiction":"BE-VLG","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"ghent-lez-price-regulation-2025-12-17","passageId":"p-242f7729396231c7282e26a4","quote":"Vanaf 1 januari 2020 wordt een retributie geheven op de diensten verleend aan bepaalde\nvoertuigen die overeenkomstig het besluit van de Vlaamse Regering betreffende lage-emissiezones\nvanaf 1 januari 2020 geen toegang hebben tot de lage-emissiezone Gent"},{"id":"e2","sourceId":"ghent-lez-price-regulation-2025-12-17","passageId":"p-242f7729396231c7282e26a4","quote":"De diensten bestaan uit\nhet verlenen van de toegang tot de lage-emissiezone"},{"id":"e3","sourceId":"ghent-lez-price-regulation-2025-12-17","passageId":"p-cc341a0968a19f16c0cd37dd","quote":"De begrippen in onderhavig reglement moeten worden begrepen in de betekenis van en volgens de\ndefinities van bovenvermeld LEZ-reglement"},{"id":"e4","sourceId":"ghent-lez-price-regulation-2025-12-17","passageId":"p-f8716e1bc5fade973442e0b4","quote":"Er worden 3 tariefklassen onderscheiden die als volgt zijn ingedeeld:"},{"id":"e5","sourceId":"ghent-lez-price-regulation-2025-12-17","passageId":"p-f8716e1bc5fade973442e0b4","quote":"A M1 Motorvoertuig voor het vervoer van passagiers ontworpen en\ngebouwd met ten hoogste acht zitplaatsen"},{"id":"e6","sourceId":"ghent-lez-price-regulation-2025-12-17","passageId":"p-f8716e1bc5fade973442e0b4","quote":"B M2, N1 Motorvoertuig voor het vervoer van passagiers ontworpen en"},{"id":"e7","sourceId":"ghent-lez-price-regulation-2025-12-17","passageId":"p-f8716e1bc5fade973442e0b4","quote":"Motorvoertuig voor het vervoer van goederen ontworpen en\ngebouwd met een maximummassa van ten hoogste 3,5 ton."},{"id":"e8","sourceId":"ghent-lez-price-regulation-2025-12-17","passageId":"p-f8716e1bc5fade973442e0b4","quote":"C M3, N2, N3, T Motorvoertuig voor het vervoer van passagiers ontworpen en"},{"id":"e9","sourceId":"ghent-lez-price-regulation-2025-12-17","passageId":"p-f8716e1bc5fade973442e0b4","quote":"Land- en bosbouwtrekkers op wielen."},{"id":"e10","sourceId":"ghent-lez-price-regulation-2025-12-17","passageId":"p-f8716e1bc5fade973442e0b4","quote":"gebouwd met meer dan acht zitplaatsen, die van de bestuurder\nniet meegerekend, en met een maximale massa van ten hoogste 5\nton"},{"id":"e11","sourceId":"ghent-lez-price-regulation-2025-12-17","passageId":"p-f8716e1bc5fade973442e0b4","quote":"niet meegerekend, en met een maximale massa van meer dan 5\nton; Motorvoertuig voor het vervoer van goederen ontworpen en\ngebouwd met een maximummassa van meer dan 3,5 ton, doch niet\nmeer dan 12 ton;\nMotorvoertuig voor het vervoer van goederen ontworpen en\ngebouwd met een maximummassa van meer dan 12 ton;"}],"actor":{"text":"The City of Ghent, levying the fee on applicants for LEZ access (for example a contractor whose van or truck does not meet the LEZ access criteria).","evidenceIds":["e1"]},"action":{"text":"Charges a fee for granting access to the Ghent LEZ to certain vehicles that have no access under the Flemish Government decision on low-emission zones, by tariff class.","evidenceIds":["e1","e2","e4"]},"conditions":[{"text":"Terms are understood as defined in the Ghent LEZ regulation and its later amendments.","evidenceIds":["e3"]}],"timing":[{"text":"The fee applies from 1 January 2020.","evidenceIds":["e1"]}],"quantities":[{"text":"Class A: category M1 (passenger vehicles with at most eight seats besides the driver).","evidenceIds":["e5"]},{"text":"Class B: categories M2 (more than eight seats, at most 5 t) and N1 (goods vehicles of at most 3.5 t).","evidenceIds":["e6","e10","e7"]},{"text":"Class C: categories M3 (more than eight seats, more than 5 t), N2 (goods vehicles above 3.5 t up to 12 t), N3 (goods vehicles above 12 t) and T (wheeled agricultural and forestry tractors).","evidenceIds":["e8","e11","e9"]}],"limitations":["Source: Ghent municipal fee regulation for the low-emission zone (Retributiereglement voor een lage-emissiezone (LEZ) in Gent), consolidated PDF as amended up to the council decision of 17 December 2025 (published 18 December 2025), archived with SHA-256 c45b921a…; PDF text extracted by Poppler, table columns not visually re-checked against the PDF.","Art. 4 is marked as amended by the council in December 2025 with effect from 1 January 2026; the amounts are 2026 base tariffs. Whether this version is still in force on 9 December 2026, and any later amendment, was not verified.","Which vehicles need a paid admission at all, and the definitions (Euro norms, emergency use, ceremonial transport, ambulant trade) follow the Ghent LEZ regulation and the Flemish LEZ decree (other sources such as ghent-lez-regulation-2026), which were not re-read here; the fee regulation does not itself grant access.","Construction machinery that is not an M, N or T vehicle is not listed in the tariff classes; whether it is subject to the LEZ was not determined.","LR5 improvement 2026-12-25: split by article into lk-2e0b9209-8202-4e4a-9c5e-2cc8cfe24b57 (arts. 1-2: object and start of the fee, definitions renvoi) and lk-5687a211-47f8-4445-9c82-6834cb4b31f2 (art. 3: tariff classes); the three articles have separate headings and can be amended separately. The original text is kept for history.","Research proposition reviewed by Opus against the saved texts, not validated: not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"lifecycle":{"state":"SPLIT","reason":"Compound record joining three separately headed articles of the Ghent LEZ fee regulation: the object and start of the fee (art. 1) with the definitions renvoi (art. 2), and the classification into tariff classes A, B and C (art. 3). Split by article; original meaning and history are kept.","successorIds":["lk-2e0b9209-8202-4e4a-9c5e-2cc8cfe24b57","lk-5687a211-47f8-4445-9c82-6834cb4b31f2"]}}
```

## lk-2584fe2e-9903-42fb-af36-060dfa8471bd

- inputSha256: `7ccf8339e3be203a5ec8acb66fb6ce46c5922119e612d498bab76c1edc28e173`
- dependencyDigests: `{}`
- passages: ghent-lez-price-regulation-2025-12-17/p-e199ba0cca80be565c94a34a (context), ghent-lez-price-regulation-2025-12-17/p-cc6d8401fffea3a3e8403ecf (cited), ghent-lez-price-regulation-2025-12-17/p-d8234eed821a693d85d069db (cited), ghent-lez-price-regulation-2025-12-17/p-ad8fdc20788c08cbbaef6367 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-2584fe2e-9903-42fb-af36-060dfa8471bd","kind":"obligation","title":"Ghent LEZ fee regulation, arts. 6-8: the fee is owed by the applicant for LEZ access, with the registration-plate holder and the driver jointly and severally liable; it is paid when the admission is requested; where a reminder is needed it is sent by registered letter with EUR 20 administrative costs, and the full amount is recovered by a writ of execution under art. 177 of the Local Government Decree or through the courts","jurisdiction":"BE-VLG","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"ghent-lez-price-regulation-2025-12-17","passageId":"p-cc6d8401fffea3a3e8403ecf","quote":"De retributies bedoeld in dit reglement zijn verschuldigd door de aanvrager van de toegang tot de\nlage-emissiezone. De titularis van de nummerplaat en de bestuurder van het betrokken voertuig\nzijn hoofdelijk gehouden tot betaling van de verschuldigde retributie."},{"id":"e2","sourceId":"ghent-lez-price-regulation-2025-12-17","passageId":"p-d8234eed821a693d85d069db","quote":"De betaling van de verschuldigde retributie dient te gebeuren bij aanvraag."},{"id":"e3","sourceId":"ghent-lez-price-regulation-2025-12-17","passageId":"p-ad8fdc20788c08cbbaef6367","quote":"Wanneer een aanmaning vereist is, wordt deze aangetekend verstuurd en worden 20 euro\nadministratiekosten aangerekend. Het volledig verschuldigde bedrag zal ingevorderd worden via\ndwangbevel overeenkomstig artikel 177, tweede lid van het Decreet Lokaal Bestuur van 22\ndecember 2017, of in voorkomend geval langs gerechtelijke weg"}],"actor":{"text":"The applicant for access to the Ghent LEZ; the registration-plate holder and the driver of the vehicle are jointly and severally liable (for a company vehicle: the company as holder and the employee driving).","evidenceIds":["e1"]},"action":{"text":"Pays the fee at the time of the request.","evidenceIds":["e2"]},"conditions":[{"text":"Where a reminder is needed it is sent by registered post and EUR 20 administrative costs are charged; the full amount is then recovered by writ of execution (art. 177, second paragraph, Local Government Decree of 22 December 2017) or through the courts.","evidenceIds":["e3"]}],"timing":[{"text":"Payment is due when the admission is requested.","evidenceIds":["e2"]}],"quantities":[{"text":"EUR 20 administrative costs for a registered reminder.","evidenceIds":["e3"]}],"limitations":["Source: Ghent municipal fee regulation for the low-emission zone (Retributiereglement voor een lage-emissiezone (LEZ) in Gent), consolidated PDF as amended up to the council decision of 17 December 2025 (published 18 December 2025), archived with SHA-256 c45b921a…; PDF text extracted by Poppler, table columns not visually re-checked against the PDF.","Art. 6 (p-cc6d8401fffea3a3e8403ecf) and art. 8 (p-ad8fdc20788c08cbbaef6367, amended with effect from 1 October 2023) are context passages next to the assigned art. 7; whether they are unchanged on 9 December 2026 was not verified.","Joint and several liability of the driver concerns the LEZ fee only; fines for entering the LEZ without access are governed by the LEZ regulation and the Flemish decree, not by this fee regulation.","For Flie: a vehicle or trip record could hold the admission period and payment reference as company data; Flie must not state that a vehicle has access.","LR5 improvement 2026-12-25: split by article into lk-79d3d9b2-f5c1-45a1-8a08-88e4fa2585d4 (art. 6: debtor and joint and several liability), lk-579166cc-d483-4536-92a9-cd80a4d0be3c (art. 7: payment on application) and lk-c9b3b267-c6fa-4b9f-8c4a-f6fb544120ff (art. 8: registered reminder, EUR 20 costs and recovery by the city, amended with effect from 1 October 2023). The original text is kept for history.","Research proposition only (PROPOSED, review null): not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"lifecycle":{"state":"SPLIT","reason":"Compound record joining three separately headed articles of the Ghent LEZ fee regulation with different actors and amendment histories: the debtor and joint and several liability (art. 6), payment on application (art. 7) and the city's collection by registered reminder, EUR 20 costs and writ of execution (art. 8, amended with effect from 1 October 2023). Split by article; original meaning and history are kept.","successorIds":["lk-79d3d9b2-f5c1-45a1-8a08-88e4fa2585d4","lk-579166cc-d483-4536-92a9-cd80a4d0be3c","lk-c9b3b267-c6fa-4b9f-8c4a-f6fb544120ff"]}}
```

## lk-2e0b9209-8202-4e4a-9c5e-2cc8cfe24b57

- inputSha256: `8b475b40a1e38d63c34c5868ddba9914a7beb30c1aec292002b1903b3211a34f`
- dependencyDigests: `{}`
- passages: ghent-lez-price-regulation-2025-12-17/p-d5ec1036420c5933f74d0e71 (context), ghent-lez-price-regulation-2025-12-17/p-242f7729396231c7282e26a4 (cited), ghent-lez-price-regulation-2025-12-17/p-cc341a0968a19f16c0cd37dd (cited), ghent-lez-price-regulation-2025-12-17/p-f8716e1bc5fade973442e0b4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2e0b9209-8202-4e4a-9c5e-2cc8cfe24b57","kind":"financial","title":"Ghent LEZ fee regulation, arts. 1-2 (consolidated to 17 December 2025): from 1 January 2020 Ghent levies a fee on the service of granting access to the Ghent low-emission zone to certain vehicles that under the Flemish Government decision on low-emission zones (besluit van de Vlaamse Regering) have no access; the terms of the fee regulation are understood as defined in the Ghent LEZ regulation and its later amendments","jurisdiction":"BE-VLG","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"ghent-lez-price-regulation-2025-12-17","passageId":"p-242f7729396231c7282e26a4","quote":"Vanaf 1 januari 2020 wordt een retributie geheven op de diensten verleend aan bepaalde\nvoertuigen die overeenkomstig het besluit van de Vlaamse Regering betreffende lage-emissiezones\nvanaf 1 januari 2020 geen toegang hebben tot de lage-emissiezone Gent"},{"id":"e2","sourceId":"ghent-lez-price-regulation-2025-12-17","passageId":"p-242f7729396231c7282e26a4","quote":"De diensten bestaan uit\nhet verlenen van de toegang tot de lage-emissiezone"},{"id":"e3","sourceId":"ghent-lez-price-regulation-2025-12-17","passageId":"p-cc341a0968a19f16c0cd37dd","quote":"De begrippen in onderhavig reglement moeten worden begrepen in de betekenis van en volgens de\ndefinities van bovenvermeld LEZ-reglement"}],"actor":{"text":"The City of Ghent, levying the fee for granting access to the Ghent LEZ (for example to a contractor whose van or truck has no access under the Flemish Government decision).","evidenceIds":["e1"]},"action":{"text":"Levies a fee on the service of granting access to the Ghent LEZ to certain vehicles that have no access under the Flemish Government decision on low-emission zones.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Terms are understood in the meaning and according to the definitions of the Ghent LEZ regulation and its later amendments (art. 2).","evidenceIds":["e3"]}],"timing":[{"text":"The fee applies from 1 January 2020.","evidenceIds":["e1"]}],"limitations":["Source: Ghent municipal fee regulation for the low-emission zone (Retributiereglement voor een lage-emissiezone (LEZ) in Gent), consolidated PDF as amended up to the council decision of 17 December 2025 (published 18 December 2025), archived with SHA-256 c45b921a…; PDF text extracted by Poppler, table columns not visually re-checked against the PDF.","Art. 1 does not itself set amounts or say which vehicles qualify for paid access; the tariff classes are in art. 3 (lk-5687a211-47f8-4445-9c82-6834cb4b31f2) and the tariffs in art. 4, stated in other records. Which vehicles need a paid admission at all follows the Ghent LEZ regulation and the Flemish rules on low-emission zones, which were not re-read for this record; the fee regulation does not itself grant access.","Arts. 1 and 2 carry no amendment marker in the consolidated text; amendments after 17 December 2025 and force on the review date were not verified.","LR5 improvement 2026-12-25: split from the compound record lk-1e98d88f-b74e-497c-a2d4-5de98253f3db by article; this record states only the object and start of the fee (art. 1) and the definitions renvoi (art. 2). Quotations re-read against the archived text.","Research proposition, not validated: not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-1e98d88f-b74e-497c-a2d4-5de98253f3db","evidenceIds":["e1","e2","e3"],"note":"Atomic successor of the compound original: object and start of the fee (art. 1) with the definitions renvoi (art. 2), from the same archived text."}]}
```

## lk-5687a211-47f8-4445-9c82-6834cb4b31f2

- inputSha256: `7950e4bdb112389f7ffe785b362004b139da102f5b2b5bdce0aa2ad41fb4a2c0`
- dependencyDigests: `{}`
- passages: ghent-lez-price-regulation-2025-12-17/p-cc341a0968a19f16c0cd37dd (context), ghent-lez-price-regulation-2025-12-17/p-f8716e1bc5fade973442e0b4 (cited), ghent-lez-price-regulation-2025-12-17/p-2497b8ec86feffe2d3560de2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5687a211-47f8-4445-9c82-6834cb4b31f2","kind":"definition","title":"Ghent LEZ fee regulation, art. 3 (consolidated to 17 December 2025): the fee regulation distinguishes three tariff classes: A (category M1), B (M2 up to 5 t and N1 up to 3.5 t) and C (M3 above 5 t, N2, N3 and wheeled agricultural or forestry tractors T)","jurisdiction":"BE-VLG","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"ghent-lez-price-regulation-2025-12-17","passageId":"p-f8716e1bc5fade973442e0b4","quote":"Er worden 3 tariefklassen onderscheiden die als volgt zijn ingedeeld:"},{"id":"e2","sourceId":"ghent-lez-price-regulation-2025-12-17","passageId":"p-f8716e1bc5fade973442e0b4","quote":"A M1 Motorvoertuig voor het vervoer van passagiers ontworpen en\ngebouwd met ten hoogste acht zitplaatsen"},{"id":"e3","sourceId":"ghent-lez-price-regulation-2025-12-17","passageId":"p-f8716e1bc5fade973442e0b4","quote":"B M2, N1 Motorvoertuig voor het vervoer van passagiers ontworpen en"},{"id":"e4","sourceId":"ghent-lez-price-regulation-2025-12-17","passageId":"p-f8716e1bc5fade973442e0b4","quote":"gebouwd met meer dan acht zitplaatsen, die van de bestuurder\nniet meegerekend, en met een maximale massa van ten hoogste 5\nton"},{"id":"e5","sourceId":"ghent-lez-price-regulation-2025-12-17","passageId":"p-f8716e1bc5fade973442e0b4","quote":"Motorvoertuig voor het vervoer van goederen ontworpen en\ngebouwd met een maximummassa van ten hoogste 3,5 ton."},{"id":"e6","sourceId":"ghent-lez-price-regulation-2025-12-17","passageId":"p-f8716e1bc5fade973442e0b4","quote":"C M3, N2, N3, T Motorvoertuig voor het vervoer van passagiers ontworpen en"},{"id":"e7","sourceId":"ghent-lez-price-regulation-2025-12-17","passageId":"p-f8716e1bc5fade973442e0b4","quote":"niet meegerekend, en met een maximale massa van meer dan 5\nton; Motorvoertuig voor het vervoer van goederen ontworpen en\ngebouwd met een maximummassa van meer dan 3,5 ton, doch niet\nmeer dan 12 ton;\nMotorvoertuig voor het vervoer van goederen ontworpen en\ngebouwd met een maximummassa van meer dan 12 ton;"},{"id":"e8","sourceId":"ghent-lez-price-regulation-2025-12-17","passageId":"p-f8716e1bc5fade973442e0b4","quote":"Land- en bosbouwtrekkers op wielen."}],"actor":{"text":"The City of Ghent, classifying vehicles for the LEZ fee (for example a contractor's car, van or truck).","evidenceIds":["e1"]},"action":{"text":"Classifies vehicles into three tariff classes A, B and C by vehicle category.","evidenceIds":["e1"]},"quantities":[{"text":"Class A: category M1 (passenger vehicles with at most eight seats besides the driver).","evidenceIds":["e2"]},{"text":"Class B: categories M2 (more than eight seats besides the driver, maximum mass at most 5 t) and N1 (goods vehicles with a maximum mass of at most 3.5 t).","evidenceIds":["e3","e4","e5"]},{"text":"Class C: categories M3 (more than eight seats besides the driver, maximum mass above 5 t), N2 (goods vehicles above 3.5 t up to 12 t), N3 (goods vehicles above 12 t) and T (wheeled agricultural and forestry tractors).","evidenceIds":["e6","e7","e8"]}],"limitations":["Source: Ghent municipal fee regulation for the low-emission zone (Retributiereglement voor een lage-emissiezone (LEZ) in Gent), consolidated PDF as amended up to the council decision of 17 December 2025 (published 18 December 2025), archived with SHA-256 c45b921a…; PDF text extracted by Poppler, table columns not visually re-checked against the PDF.","Art. 3 carries no amendment marker in the consolidated text; amendments after 17 December 2025 and force on the review date were not verified. The amounts per class are in art. 4 and are stated in other records.","Under art. 2 the terms of the fee regulation follow the definitions of the Ghent LEZ regulation; that renvoi is stated in lk-2e0b9209-8202-4e4a-9c5e-2cc8cfe24b57. The LEZ regulation was not re-read for this record.","Construction machinery that is not an M, N or T vehicle is not listed in the tariff classes; whether it is subject to the LEZ was not determined.","LR5 improvement 2026-12-25: split from the compound record lk-1e98d88f-b74e-497c-a2d4-5de98253f3db by article; this record states only the tariff classes of art. 3. Quotations re-read against the archived text.","Research proposition, not validated: not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-1e98d88f-b74e-497c-a2d4-5de98253f3db","evidenceIds":["e1","e2","e3","e6"],"note":"Atomic successor of the compound original: tariff classes of art. 3, from the same archived text."}]}
```

## lk-579166cc-d483-4536-92a9-cd80a4d0be3c

- inputSha256: `6f139fb5ad7dffea74048d54f90684e4b1baa92a544ff254762a08c2e24a879b`
- dependencyDigests: `{}`
- passages: ghent-lez-price-regulation-2025-12-17/p-cc6d8401fffea3a3e8403ecf (context), ghent-lez-price-regulation-2025-12-17/p-d8234eed821a693d85d069db (cited), ghent-lez-price-regulation-2025-12-17/p-ad8fdc20788c08cbbaef6367 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-579166cc-d483-4536-92a9-cd80a4d0be3c","kind":"deadline","title":"Ghent LEZ fee regulation, art. 7 (consolidated to 17 December 2025): the LEZ fee owed must be paid when access is requested","jurisdiction":"BE-VLG","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"ghent-lez-price-regulation-2025-12-17","passageId":"p-d8234eed821a693d85d069db","quote":"De betaling van de verschuldigde retributie dient te gebeuren bij aanvraag."}],"actor":{"text":"The person who owes the fee: the applicant for access to the Ghent LEZ (art. 6, stated in lk-79d3d9b2-f5c1-45a1-8a08-88e4fa2585d4).","evidenceIds":["e1"]},"action":{"text":"Pays the fee owed at the time of the request.","evidenceIds":["e1"]},"timing":[{"text":"Payment is due on application.","evidenceIds":["e1"]}],"limitations":["Source: Ghent municipal fee regulation for the low-emission zone (Retributiereglement voor een lage-emissiezone (LEZ) in Gent), consolidated PDF as amended up to the council decision of 17 December 2025 (published 18 December 2025), archived with SHA-256 c45b921a…; PDF text extracted by Poppler, table columns not visually re-checked against the PDF.","Art. 7 carries no amendment marker in the consolidated text; amendments after 17 December 2025 and force on the review date were not verified.","For Flie: a vehicle or trip record could hold the admission period and payment reference as company data; Flie must not state that a vehicle has access.","LR5 improvement 2026-12-25: split from the compound record lk-2584fe2e-9903-42fb-af36-060dfa8471bd by article; this record states only the payment moment of art. 7. Quotation re-read against the archived text.","Research proposition, not validated: not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-2584fe2e-9903-42fb-af36-060dfa8471bd","evidenceIds":["e1"],"note":"Atomic successor of the compound original: payment on application (art. 7), from the same archived text."}]}
```

## lk-79d3d9b2-f5c1-45a1-8a08-88e4fa2585d4

- inputSha256: `33983eaed2cb7fa1bc0688f8b4e24fcc879397e84244922b58681bdefed69767`
- dependencyDigests: `{}`
- passages: ghent-lez-price-regulation-2025-12-17/p-e199ba0cca80be565c94a34a (context), ghent-lez-price-regulation-2025-12-17/p-cc6d8401fffea3a3e8403ecf (cited), ghent-lez-price-regulation-2025-12-17/p-d8234eed821a693d85d069db (context)

```json
{"schemaVersion":"1.2.0","id":"lk-79d3d9b2-f5c1-45a1-8a08-88e4fa2585d4","kind":"obligation","title":"Ghent LEZ fee regulation, art. 6 (consolidated to 17 December 2025): the LEZ fees are owed by the applicant for access to the Ghent low-emission zone; the registration-plate holder and the driver of the vehicle concerned are jointly and severally liable for payment of the fee owed","jurisdiction":"BE-VLG","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"ghent-lez-price-regulation-2025-12-17","passageId":"p-cc6d8401fffea3a3e8403ecf","quote":"De retributies bedoeld in dit reglement zijn verschuldigd door de aanvrager van de toegang tot de\nlage-emissiezone. De titularis van de nummerplaat en de bestuurder van het betrokken voertuig\nzijn hoofdelijk gehouden tot betaling van de verschuldigde retributie."}],"actor":{"text":"The applicant for access to the Ghent LEZ; the registration-plate holder and the driver of the vehicle concerned are jointly and severally liable (for a company vehicle registered in the company's name: the company as holder and the employee driving).","evidenceIds":["e1"]},"action":{"text":"Owes the fee; the plate holder and the driver are jointly and severally bound to pay it.","evidenceIds":["e1"]},"limitations":["Source: Ghent municipal fee regulation for the low-emission zone (Retributiereglement voor een lage-emissiezone (LEZ) in Gent), consolidated PDF as amended up to the council decision of 17 December 2025 (published 18 December 2025), archived with SHA-256 c45b921a…; PDF text extracted by Poppler, table columns not visually re-checked against the PDF.","Art. 6 carries no amendment marker in the consolidated text; amendments after 17 December 2025 and force on the review date were not verified.","This regulation concerns the fee only; it does not deal with sanctions for entering the LEZ without access, which were not read for this record.","LR5 improvement 2026-12-25: split from the compound record lk-2584fe2e-9903-42fb-af36-060dfa8471bd by article; this record states only the debtor and the joint and several liability of art. 6. Quotation re-read against the archived text.","Research proposition, not validated: not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-2584fe2e-9903-42fb-af36-060dfa8471bd","evidenceIds":["e1"],"note":"Atomic successor of the compound original: debtor and joint and several liability (art. 6), from the same archived text."}]}
```

## lk-8ef552e0-68e2-417e-982f-d0d38536c638

- inputSha256: `ad49603b39326b6ca95fdd358834714e64b7074e5f86030fbf662802e8d52443`
- dependencyDigests: `{}`
- passages: flemish-lez-amendment-decree-2023-09-22/p-d91f2a45902e61af10c23c9e (context), flemish-lez-amendment-decree-2023-09-22/p-77edff6124651ccc0d87333c (cited), flemish-lez-amendment-decree-2023-09-22/p-f0aae65fc568aab35e5e7188 (context), flemish-lez-amendment-decree-2023-09-22/p-7bbc98139f770ebf4aef1ca9 (cited), flemish-lez-amendment-decree-2023-09-22/p-8f2a730ac4abe21fe8f43196 (context), flemish-lez-amendment-decree-2023-09-22/p-6be11df4baecf4b4f56119f9 (context), flemish-lez-amendment-decree-2023-09-22/p-a054d158df4241ca25d91d1a (cited), flemish-lez-amendment-decree-2023-09-22/p-21b3c77baf83c0c2aa412be5 (context), flemish-lez-amendment-decree-2024-04-26/p-4636eb36b2602903b8cccd3a (cited), flemish-lez-amendment-decree-2024-04-26/p-ac52739bd3a3f411b4e55eb5 (context), flemish-lez-government-decree-2025-11-28/p-892dacde8be074035ca6b403 (context), flemish-lez-government-decree-2025-11-28/p-b6f2c08f8db2b3ab8b7bdbf2 (cited), flemish-lez-government-decree-2025-11-28/p-a354e8a9fef68c3e5fc882bc (context), flemish-lez-government-decree-2025-11-28/p-5eb532cb5c7e17e243841078 (context), flemish-lez-government-decree-2025-11-28/p-b310428ff76e687f962ed399 (cited), flemish-lez-government-decree-2025-11-28/p-5b76479122165e8deabba71e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8ef552e0-68e2-417e-982f-d0d38536c638","kind":"definition","title":"Flemish low-emission zones, fuel equivalence under the 2023 wording (government decree of 26 February 2016, art. 2 § 1, second paragraph, as replaced by the decree of 22 September 2023; historical, applicable from 27 April 2024 to 14 December 2025): for the decree, vehicles running on LPG, natural gas or bio-ethanol are treated as vehicles with a petrol engine, and hybrid vehicles get access on the basis of their combustion engine","jurisdiction":"BE-VLG","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"flemish-lez-amendment-decree-2023-09-22","passageId":"p-77edff6124651ccc0d87333c","versionId":"1485901","versionStart":"2024-04-27","quote":"1° paragraaf 1 wordt vervangen door wat volgt:"},{"id":"e2","sourceId":"flemish-lez-amendment-decree-2023-09-22","passageId":"p-7bbc98139f770ebf4aef1ca9","versionId":"1485901","versionStart":"2024-04-27","quote":"Voor de toepassing van dit besluit worden voertuigen die werken op lpg, aardgas of bio-ethanol, gelijkgesteld met een voertuig met een benzinemotor. Hybridevoertuigen krijgen toegang op basis van hun verbrandingsmotor.”"},{"id":"e3","sourceId":"flemish-lez-amendment-decree-2023-09-22","passageId":"p-a054d158df4241ca25d91d1a","versionId":"1485905","versionStart":"2024-04-27","quote":"Dit besluit treedt in werking 6 maanden na de bekendmaking ervan in het Belgisch Staatsblad."},{"id":"e4","sourceId":"flemish-lez-amendment-decree-2024-04-26","passageId":"p-4636eb36b2602903b8cccd3a","versionId":"1503777","quote":"omdat op 27 april 2024 de wijzigingen aan het LEZ-besluit in werking treden"},{"id":"e5","sourceId":"flemish-lez-government-decree-2025-11-28","passageId":"p-b6f2c08f8db2b3ab8b7bdbf2","versionId":"1535065","versionStart":"2025-12-15","quote":"wordt paragraaf 1 vervangen door wat volgt:"},{"id":"e6","sourceId":"flemish-lez-government-decree-2025-11-28","passageId":"p-b310428ff76e687f962ed399","versionId":"1535068","versionStart":"2025-12-15","quote":"Dit besluit treedt in werking op 15 december 2025."}],"actor":{"text":"No actor: an interpretation rule for applying the access conditions of the government decree.","evidenceIds":["e2"]},"action":{"text":"LPG, natural gas and bio-ethanol vehicles count as petrol vehicles; hybrid vehicles are judged on their combustion engine.","evidenceIds":["e1","e2"]},"timing":[{"text":"This wording applied from 27 April 2024: the decree of 22 September 2023 entered into force six months after publication, and the decree of 26 April 2024 states that the changes enter into force on 27 April 2024.","evidenceIds":["e3","e4"]},{"text":"The decree of 28 November 2025 replaced art. 2 § 1 from 15 December 2025.","evidenceIds":["e5","e6"]}],"limitations":["Successors of lk-8af354ae-d323-4ab8-ac6e-2b9b836c3036: lk-76c807dd-9df4-4d7c-98b5-a226f334174b (categories M and N, art. 2 § 1, first paragraph, 2°), lk-307e7e57-9e3d-491c-a35d-11b6410f0aef (category T, 3°), lk-81e0bab0-38ba-4889-8a90-c2e98896e33e (vehicles always admitted, 4°, points a) to l), with points m) and n) added in 2024) and lk-8ef552e0-68e2-417e-982f-d0d38536c638 (LPG, natural gas, bio-ethanol and hybrid vehicles, second paragraph), all in the 2023 wording.","Quoted from the Codex Vlaanderen copy of the Flemish government decree of 22 September 2023 (source flemish-lez-amendment-decree-2023-09-22, Codex document 1038882). The version dates the check prints are Codex's article-version dates; they are the dates the amendments took effect in the consolidated decree, not dates read from a Gazette.","Historical wording: it applied from 27 April 2024 (six months after publication; the date is stated in the preamble of the decree of 26 April 2024) until the decree of 28 November 2025 replaced art. 2 § 1 from 15 December 2025. The wording in force from 15 December 2025 is lk-b3713c2a-3d5b-47e4-9d66-5f21c75e2d1a (and lk-cd79b01a-eebc-4ca1-b72f-0ef742478cc3 for the always-admitted vehicles); the amending decree of 2023 itself is lk-5f794f4e-13c4-4abd-ba45-8a930abeb0d3.","The 2025 wording also contains a sentence on LPG, natural gas, bio-ethanol and hybrid vehicles; it is not quoted or compared here.","A pending annulment action against the decree of 28 November 2025 is recorded in Codex metadata (see lk-bafa4bb9-15fd-487e-9d5b-351d96a5b223); what an annulment would mean for the 2023 wording was not examined. Municipal regulations may have announced dates based on the 2023 wording; they were not read here. Flie ships no zone criteria (ADR 0035); this is history and context for a company that records LEZ facts per vehicle.","LR5 improvement 2026-12-25: split from the compound record lk-8af354ae-d323-4ab8-ac6e-2b9b836c3036, which joined the separately numbered points 2°, 3° and 4° and the second paragraph of art. 2 § 1 in the 2023 wording; this record states only the fuel and hybrid rule (second paragraph). Quotations re-read against the archived text.","Research proposition, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-8af354ae-d323-4ab8-ac6e-2b9b836c3036","evidenceIds":["e2"],"note":"Atomic successor of the compound original: the fuel and hybrid rule of the 2023 wording, from the same archived text."}]}
```

## lk-c7a38e2d-a37b-4ce2-9d81-b6c21f3a0009

- inputSha256: `795d09daa2b9f3fac36455684410853f4775d77a1029734c19fc12a912cf7691`
- dependencyDigests: `{}`
- passages: eu-f-gas-regulation-2024-573/p-010a59e2abf22e1aefe376c8 (cited), eu-f-gas-regulation-2024-573/p-751c2ba6c5c0a785af812f11 (cited), eu-f-gas-regulation-2024-573/p-140fd374db944886d9764c84 (context), eu-f-gas-regulation-2024-573/p-914440b6dda2ae9adfd58536 (context), eu-f-gas-regulation-2024-573/p-72af2cdf20072e9576b288ef (cited), eu-f-gas-regulation-2024-573/p-d86417ec4d5d718aa243d0c4 (cited), eu-f-gas-regulation-2024-573/p-e7c29188ad0368c69169cf2c (context), eu-f-gas-regulation-2024-573/p-5f7515f155a04f1275352373 (context), eu-f-gas-regulation-2024-573/p-2ac496983029ac0ca5674d0f (cited), eu-f-gas-regulation-2024-573/p-c435cb474bc7423307c85687 (context), eu-f-gas-regulation-2024-573/p-2f0fca0f4b54f5ff5442746b (cited), eu-f-gas-regulation-2024-573/p-56118404186f6e72f43aa26b (context), eu-f-gas-regulation-2024-573/p-4950824e32a38882a68b9c0c (context), eu-f-gas-regulation-2024-573/p-746bc4119f4312cbc71dfbb0 (cited), eu-f-gas-regulation-2024-573/p-b417e7a7994f83a2f9fc73a9 (context), eu-f-gas-regulation-2024-573/p-94a5840cd3e622a298e83846 (context), eu-f-gas-regulation-2024-573/p-bfdb7b5ee6d9eb4e26422b59 (cited), eu-f-gas-regulation-2024-573/p-148573fc74f6737e62e4608b (context), eu-f-gas-regulation-2024-573/p-e8c5f27562e6df05f06534a0 (context), eu-f-gas-regulation-2024-573/p-a78c1685ac2239c6e6427d12 (cited), eu-f-gas-regulation-2024-573/p-e518f234a01eae22fa00e0f9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c7a38e2d-a37b-4ce2-9d81-b6c21f3a0009","kind":"prohibition","title":"Placing on the market of split systems above 12 kW with F-gases of GWP 150 or more prohibited from 2033","jurisdiction":"EU","regulatoryIds":["REG-156e4988-c82a-4661-955d-4c6d0841d0a4"],"evidence":[{"id":"e1","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-751c2ba6c5c0a785af812f11","quote":"Splitsystemen met een nominaal vermogen van meer dan 12 kW die gefluoreerde broeikasgassen met een GWP van 150 of meer bevatten of nodig hebben voor hun werking, behalve indien dat nodig is om aan veiligheidseisen op het bedrijfsterrein te voldoen."},{"id":"e2","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-751c2ba6c5c0a785af812f11","quote":"1 januari 2033"},{"id":"e3","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-72af2cdf20072e9576b288ef","quote":"Het in de handel brengen van de in bijlage IV vermelde producten, met inbegrip van onderdelen daarvan, en apparatuur, met een vrijstelling voor militaire apparatuur, is met ingang van de in die bijlage vastgestelde datum verboden"},{"id":"e4","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-72af2cdf20072e9576b288ef","quote":"In afwijking van de eerste alinea is het in de handel brengen van onderdelen van producten en apparatuur die nodig zijn voor de reparatie en de service van de in bijlage IV vermelde bestaande apparatuur toegestaan, mits de reparatie of de service niet leidt tot:"},{"id":"e5","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-72af2cdf20072e9576b288ef","quote":"Producten en apparatuur, met inbegrip van onderdelen daarvan, die na de in de eerste alinea genoemde datum op onrechtmatige wijze in de handel zijn gebracht, mogen nadien niet meer worden gebruikt, geleverd of aan andere personen beschikbaar worden gesteld binnen de Unie, al dan niet tegen betaling, noch worden uitgevoerd."},{"id":"e6","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-72af2cdf20072e9576b288ef","quote":"Één jaar na de in bijlage IV genoemde individuele datums wordt de latere levering of het al dan niet tegen betaling beschikbaar stellen aan een andere persoon in de Unie van producten of apparatuur die vóór de in de eerste alinea bedoelde datum legaal in de handel zijn gebracht, alleen toegestaan indien wordt aangetoond dat het product of de apparatuur vóór die datum legaal in de handel is gebracht."},{"id":"e7","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-72af2cdf20072e9576b288ef","quote":"Het in de eerste alinea van lid 1 bedoelde verbod geldt niet voor apparatuur waarvoor op grond van uit hoofde van Richtlijn 2009/125/EG vastgestelde eisen inzake ecologisch ontwerp is vastgesteld dat de CO2-equivalente emissies tijdens de levenscyclus ervan lager zijn dan die van equivalente apparatuur die aan die desbetreffende eisen inzake ecologisch ontwerp voldoet."},{"id":"e8","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-d86417ec4d5d718aa243d0c4","quote":"Op grond van een onderbouwd verzoek van een bevoegde autoriteit van een lidstaat en rekening houdend met de doelstellingen van deze verordening kan de Commissie, bij wijze van uitzondering, door middel van uitvoeringshandelingen, een vrijstelling van maximaal vier jaar toestaan teneinde het in de handel brengen mogelijk te maken van de in de lijst van bijlage IV vermelde producten en apparatuur"},{"id":"e9","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-2ac496983029ac0ca5674d0f","quote":"De producten of apparatuur waarvoor een vrijstelling geldt zoals bedoeld in artikel 11, lid 5, evenals de producten of apparatuur die in deel 1 van bijlage I vermelde gefluoreerde broeikasgassen bevatten waarvoor een vrijstelling geldt zoals bedoeld in artikel 16, lid 4, worden dienovereenkomstig geëtiketteerd, met vermelding van de einddatum van de vrijstelling"},{"id":"e10","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-2f0fca0f4b54f5ff5442746b","quote":"In de gevallen bedoeld in punt 2, b), punt 4, punt 5, c), punt 7, b), c) en d), punt 8, b) tot en met e), punt 9, b) tot en met f), punt 11, c), punt 16, punt 17, a), b) en c), en punt 19, a) en b), van bijlage IV, moet op het etiket van het product of de apparatuur worden vermeld dat het alleen mag worden gebruikt indien dat volgens de veiligheidseisen of nationale veiligheidsnormen, naargelang het geval, vereist is."},{"id":"e11","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-746bc4119f4312cbc71dfbb0","quote":"de vrijgave door de douane voor vrij verkeer in de Unie of het voor het eerst in de Unie, al dan niet tegen betaling, leveren of beschikbaar stellen aan een andere persoon, of het gebruik van geproduceerde stoffen of van vervaardigde producten of apparatuur, voor eigen gebruik;"},{"id":"e12","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-bfdb7b5ee6d9eb4e26422b59","quote":"voorschriften inzake de veiligheid van het gebruik van gefluoreerde broeikasgassen en natuurlijke koelmiddelen of producten en apparatuur die die stoffen bevatten of nodig hebben, waarbij het gebruik van bepaalde gefluoreerde broeikasgassen of alternatieven daarvoor wordt verboden"},{"id":"e13","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-010a59e2abf22e1aefe376c8","quote":"Split-klimaatregelingsapparatuur en warmtepompen"},{"id":"e14","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-a78c1685ac2239c6e6427d12","quote":"Voor de toepassing van deze verordening worden vaste warmtepompen en klimaatregelingsapparatuur met twee luchtkanalen als “split” (categorie 9) beschouwd en aan dezelfde eisen onderworpen."},{"id":"e15","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-bfdb7b5ee6d9eb4e26422b59","quote":"een systeem dat is opgebouwd uit een aantal eenheden van koelmiddelleidingen die een afzonderlijk maar onderling verbonden eenheid vormen, waarbij onderdelen van het koelcircuit op de plaats van gebruik moeten worden geïnstalleerd en aangesloten;"},{"id":"e16","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-010a59e2abf22e1aefe376c8","quote":"Autonoom opererende klimaatregelingsapparatuur en warmtepompen, met uitzondering van chillers:"},{"id":"e17","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-010a59e2abf22e1aefe376c8","quote":"monoblokklimaatregelings- en andere autonoom opererende klimaatregelingsapparatuur en warmtepompen, met een nominale capaciteit van meer dan 12 kW maar niet meer dan 50 kW die gefluoreerde broeikasgassen met een GWP van 150 of meer bevat(ten)"},{"id":"e18","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-010a59e2abf22e1aefe376c8","quote":"andere autonoom opererende klimaatregelingsapparatuur en warmtepompen die gefluoreerde broeikasgassen met een GWP van 150 of meer bevat(ten)"},{"id":"e19","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-010a59e2abf22e1aefe376c8","quote":"1 januari 2030"},{"id":"e20","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-010a59e2abf22e1aefe376c8","quote":"Indien er op grond van veiligheidseisen op het bedrijfsterrein geen gefluoreerde broeikasgassen met een GWP van minder dan 150 kunnen worden gebruikt, bedraagt de GWP-grenswaarde 750"},{"id":"e21","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-010a59e2abf22e1aefe376c8","quote":"1 januari 2027"}],"actor":{"text":"Undertaking placing the split systems on the Union market (Article 3(6)), including an undertaking that imports them or uses manufactured equipment for its own purposes.","evidenceIds":["e3","e11"]},"action":{"text":"Do not place on the market, from 1 January 2033, split air-conditioning and heat-pump systems with a rated capacity of more than 12 kW that contain or rely for their functioning on fluorinated greenhouse gases with a GWP of 150 or more (Article 11(1) with Annex IV point 9(f)).","evidenceIds":["e1","e2","e3","e13"]},"conditions":[{"text":"A split system is a system of refrigerant-pipe units forming a separate but interconnected unit whose refrigerant-circuit parts must be installed and connected at the place of use (Article 3(39)). Point 9(f) applies to rated capacity strictly above 12 kW and GWP of 150 or more (inclusive).","evidenceIds":["e15","e1"]},{"text":"Annex IV footnote (1) treats as 'split' (category 9), and subjects to the same requirements, in the Dutch text 'vaste warmtepompen en klimaatregelingsapparatuur met twee luchtkanalen'. The words 'met twee luchtkanalen' (with two air ducts) can qualify only the air-conditioning equipment or also the heat pumps. Point 8 separately lists self-contained ('autonoom opererend') heat pumps, which speaks against reading every fixed heat pump as split. The exact reach stays unknown on the archived Dutch text alone.","evidenceIds":["e14","e13","e16"]},{"text":"A self-contained heat pump above 12 kW that is not split stays under point 8, not point 9(f): point 8(d) covers monoblock and other self-contained air conditioning and heat pumps of more than 12 kW but not more than 50 kW with GWP 150 or more from 1 January 2027, and point 8(e) other self-contained air conditioning and heat pumps with GWP 150 or more from 1 January 2030, each with its own safety exception and a GWP limit of 750 where site safety requirements exclude GWP below 150 (lk-a19c3b72-e31c-46a9-8db7-d31a6f2c000a, lk-f8b2e61c-e31c-46a9-8db7-d31a6f2c000b).","evidenceIds":["e16","e17","e21","e18","e19","e20"]},{"text":"'Placing on the market' means release for free circulation, first supply or making available in the Union, or use for own purposes of manufactured equipment (Article 3(6)); an installer that buys equipment already placed on the Union market does not itself place it on the market, but equipment unlawfully placed on the market after the date may not be used, supplied or made available in the Union (Article 11(1), third subparagraph).","evidenceIds":["e11","e5"]},{"text":"One year after the Annex IV date, further supply or making available in the Union of equipment lawfully placed on the market before that date is allowed only if it is shown that it was lawfully placed on the market before that date (Article 11(1), as corrected).","evidenceIds":["e6"]},{"text":"'Safety requirements' are rules on the safe use of F-gases or natural refrigerants that prohibit certain gases or alternatives at a specific location, laid down in Union or national law or in non-binding technical documentation or standards consistent with that law (Article 3(42)). Equipment placed on the market under the safety exception of point 9(f) must be labelled as usable only where safety requirements or national safety standards require it, naming them (Article 12(15)).","evidenceIds":["e12","e10"]}],"exceptions":[{"text":"Except where necessary to meet safety requirements at the site.","evidenceIds":["e1"]},{"text":"Military equipment is exempt from the Article 11(1) placing-on-the-market prohibition.","evidenceIds":["e3"]},{"text":"Parts needed to repair and service existing Annex IV equipment may still be placed on the market if the repair or service does not increase the capacity, the quantity of F-gas or the GWP of the gas used (Article 11(1), second subparagraph; stated in full in lk-e731b69a-e25a-4b13-8c40-8df9b31c000f).","evidenceIds":["e4"]},{"text":"The prohibition does not apply to equipment whose life-cycle CO2-equivalent emissions are established, under ecodesign requirements adopted under Directive 2009/125/EC, to be lower than those of equivalent equipment meeting those requirements (Article 11(2)).","evidenceIds":["e7"]},{"text":"The Commission may, on a substantiated request of a Member State competent authority, grant by implementing act an exemption of up to four years for Annex IV products and equipment (Article 11(5)); such an exemption exists only once an implementing act is adopted, and the exempted equipment is labelled with the end date of the exemption and the purpose for which it may be used (Article 12(2)).","evidenceIds":["e8","e9"]}],"timing":[{"text":"From 1 January 2033. Before then, point 9(e) already prohibits split systems above 12 kW with GWP 750 or more from 1 January 2029 (lk-81c9a2f7-a37b-4ce2-9d81-b6c21f3a0008).","evidenceIds":["e2","e3"]}],"quantities":[{"text":"Rated capacity more than 12 kW.","evidenceIds":["e1"]},{"text":"GWP 150 or more.","evidenceIds":["e1"]}],"limitations":["Commissioning is a separate act: Article 13(19) prohibits commissioning equipment of this Annex IV point after the prohibition date unless the operator shows that site safety requirements do not allow lower-GWP equipment or that the equipment was placed on the market before the date, with documentation kept for five years (Article 13(20), lk-a0f1ce7b-73d2-48b6-9fa1-fc7ab2e10009). That rule is not stated in this record.","Commission Implementing Regulation (EU) 2026/2486 is an unread source: it is listed in the project's acquisition list (docs/texts-to-download.md) as concerning indoor-installed monoblock heat pumps, but it is not archived. Whether it touches point 9(f) or the footnote (1) classification, and its scope, conditions and period, stay unknown. No other Article 11(5) implementing act for point 9(f) is in the saved sources; none is assumed. Servicing existing split systems is not prohibited by this point; Article 13 service restrictions are separate records.","Annex IV footnote (1) was read against the archived Dutch text only; no other language version is archived, so whether 'met twee luchtkanalen' also qualifies the heat pumps stays unknown (same open question in lk-81c9a2f7-a37b-4ce2-9d81-b6c21f3a0008 and lk-ad71b2e3-a37b-4ce2-9d81-b6c21f3a0005).","Check gas classification (Annex I, II, VI), later corrigenda and amendments, and any Article 11(5) implementing acts before use. Research proposition, not an executable compliance rule.","LR5 improvement 2026-12-16: rebuilt on Article 11(1) as a placing-on-the-market prohibition with the Article 3(6) and split-system definitions; added the footnote 1 split classification, the Article 11 exemptions and supply rules, Article 12(2) and 12(15) labelling, the Article 3(42) definition, the 9(e) predecessor step and the separate Article 13(19) commissioning rule.","LR5 improvement 2026-12-25: footnote (1) stated as an open reading instead of covering all fixed heat pumps; added the point 8 heading and points 8(d) and 8(e) for self-contained heat pumps above 12 kW that are not split, footnote (1) as unknown on the Dutch text alone and the unarchived Implementing Regulation (EU) 2026/2486 as unknown."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2033-01-01","evidenceIds":["e2","e3"],"note":"Art. 11(1) of Regulation (EU) 2024/573 bans placing on the market from the date in Annex IV; for point 9(f) that is 1 January 2033. The rule on further supply of equipment placed on the market earlier starts one year later. The archived text is a consolidation that includes the corrigenda of 2024 and 2025; a corrected wording is read as applying from the start of the rule."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-c9b3b267-c6fa-4b9f-8c4a-f6fb544120ff

- inputSha256: `95ef32eac779b678976b3f0695be201eb6e1e8321cf1cd6314b7d6da89e5b29e`
- dependencyDigests: `{}`
- passages: ghent-lez-price-regulation-2025-12-17/p-d8234eed821a693d85d069db (context), ghent-lez-price-regulation-2025-12-17/p-ad8fdc20788c08cbbaef6367 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-c9b3b267-c6fa-4b9f-8c4a-f6fb544120ff","kind":"financial","title":"Ghent LEZ fee regulation, art. 8 (as amended by the council in September 2023, in force 1 October 2023; consolidated to 17 December 2025): where a reminder is needed for an unpaid LEZ fee, it is sent by registered letter and EUR 20 administrative costs are charged; the full amount owed is recovered by a writ of execution under art. 177, second paragraph, of the Local Government Decree of 22 December 2017 or, where applicable, through the courts","jurisdiction":"BE-VLG","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"ghent-lez-price-regulation-2025-12-17","passageId":"p-ad8fdc20788c08cbbaef6367","quote":"Wanneer een aanmaning vereist is, wordt deze aangetekend verstuurd en worden 20 euro\nadministratiekosten aangerekend. Het volledig verschuldigde bedrag zal ingevorderd worden via\ndwangbevel overeenkomstig artikel 177, tweede lid van het Decreet Lokaal Bestuur van 22\ndecember 2017, of in voorkomend geval langs gerechtelijke weg"},{"id":"e2","sourceId":"ghent-lez-price-regulation-2025-12-17","passageId":"p-ad8fdc20788c08cbbaef6367","quote":"Inning [gewijzigd gemeenteraad september 2023; treedt in werking 01/10/2023]"}],"actor":{"text":"The City of Ghent as the authority levying the fee, collecting an unpaid LEZ fee; art. 8 is worded in the passive voice and does not name the sender of the reminder.","evidenceIds":["e1"]},"action":{"text":"Any required reminder is sent by registered letter with EUR 20 administrative costs charged, and the full amount owed is recovered by writ of execution (art. 177, second paragraph, Local Government Decree of 22 December 2017) or, where applicable, through the courts.","evidenceIds":["e1"]},"conditions":[{"text":"The registered reminder and its costs apply where a reminder is needed.","evidenceIds":["e1"]}],"timing":[{"text":"Art. 8 as amended by the council in September 2023 applies from 1 October 2023.","evidenceIds":["e2"]}],"quantities":[{"text":"EUR 20 administrative costs for a registered reminder.","evidenceIds":["e1"]}],"limitations":["Source: Ghent municipal fee regulation for the low-emission zone (Retributiereglement voor een lage-emissiezone (LEZ) in Gent), consolidated PDF as amended up to the council decision of 17 December 2025 (published 18 December 2025), archived with SHA-256 c45b921a…; PDF text extracted by Poppler, table columns not visually re-checked against the PDF.","Art. 177 of the Local Government Decree of 22 December 2017 was not read; the writ procedure is only referred to here. Amendments of art. 8 after 17 December 2025 and force on the review date were not verified.","LR5 improvement 2026-12-25: split from the compound record lk-2584fe2e-9903-42fb-af36-060dfa8471bd by article; this record states only the collection rule of art. 8. Quotations re-read against the archived text.","Research proposition, not validated: not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-2584fe2e-9903-42fb-af36-060dfa8471bd","evidenceIds":["e1"],"note":"Atomic successor of the compound original: reminder costs and recovery (art. 8), from the same archived text."}]}
```

## lk-cae88e0b-2d18-4523-8ba4-803b7e375bf2

- inputSha256: `cb9e707b7a36ccb88892d21dd18983da7d54ae41b11d4ce4b8295d6cd1b97eb5`
- dependencyDigests: `{}`
- passages: brussels-lez-decree-2024-03-14/p-80e4e4c9ebcd1f962c981f24 (context), brussels-lez-decree-2024-03-14/p-0299c0c237396fbf7972cccb (cited), brussels-lez-decree-2024-03-14/p-dada938609ad70edf55137ef (context), brussels-lez-decree-2024-03-14/p-c13bde9c0a7aff6b697be2ae (context), brussels-lez-decree-2024-03-14/p-1ded4343fc036942bf8fe52d (cited), brussels-lez-decree-2024-03-14/p-ae8186a4b17ef6f709f88d4b (context), brussels-lez-decree-2024-03-14/p-e51683e78c4cf5b158892870 (context), brussels-lez-decree-2024-03-14/p-e503f007db3deec9a824c91f (cited), brussels-lez-decree-2024-03-14/p-0236988158e4bc22d4716474 (context), brussels-lez-decree-2018-consolidated-2026-11/p-99d42a57000233a4893b95ad (context), brussels-lez-decree-2018-consolidated-2026-11/p-8aa4990fe358c97d792fb51a (cited), brussels-lez-decree-2018-consolidated-2026-11/p-4a2d2913cc3af35b2a46166a (context), brussels-lez-decree-2018-consolidated-2026-11/p-8fcd60803821c02055d9771a (context), brussels-lez-decree-2018-consolidated-2026-11/p-d38834dddedde8f7220c418e (cited), brussels-lez-decree-2018-consolidated-2026-11/p-44d840455479b30ef6a4024d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-cae88e0b-2d18-4523-8ba4-803b7e375bf2","kind":"deadline","title":"Brussels LEZ decree of 25 January 2018, art. 6 § 3, second paragraph, as replaced by art. 4 of the decree of 14 March 2024 (in force on publication, 26 March 2024): an LEZ day pass must be bought before the vehicle drives into the low-emission zone; if the driver could not buy it in advance, it can still be bought at the latest on the fifth day after the day the vehicle drove in the zone; if the vehicle is stopped by a mobile check, the regularisation takes place on the spot","jurisdiction":"BE-BRU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"brussels-lez-decree-2024-03-14","passageId":"p-0299c0c237396fbf7972cccb","quote":"Elke LEZ-dagpas dient te worden aangeschaft voordat het betrokken voertuig in de lage-emissiezone rijdt."},{"id":"e2","sourceId":"brussels-lez-decree-2024-03-14","passageId":"p-0299c0c237396fbf7972cccb","quote":"uiterlijk op de vijfde dag die volgt op de dag waarop het betrokken voertuig in de lage-emissiezone reed."},{"id":"e3","sourceId":"brussels-lez-decree-2024-03-14","passageId":"p-0299c0c237396fbf7972cccb","quote":"Indien de bestuurder in de onmogelijkheid was om vooraf een LEZ-dagpas te kopen"},{"id":"e4","sourceId":"brussels-lez-decree-2024-03-14","passageId":"p-0299c0c237396fbf7972cccb","quote":"Indien het voertuig tegengehouden wordt door de mobiele controle, gebeurt deze regularisatie ter plaatse."},{"id":"e5","sourceId":"brussels-lez-decree-2024-03-14","passageId":"p-1ded4343fc036942bf8fe52d","quote":"De artikelen 4 en 6, b) treedt in werking op de dag van publicatie in het Belgisch Staatsblad."},{"id":"e6","sourceId":"brussels-lez-decree-2024-03-14","passageId":"p-e503f007db3deec9a824c91f","quote":"Publicatie: 26 maart 2024"},{"id":"e7","sourceId":"brussels-lez-decree-2024-03-14","passageId":"p-0299c0c237396fbf7972cccb","quote":"Art. 4. In artikel 6, § 3 van hetzelfde besluit, wordt het tweede lid vervangen als volgt:"},{"id":"e8","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-8aa4990fe358c97d792fb51a","quote":"[3 Elke LEZ-dagpas dient te worden aangeschaft voordat het betrokken voertuig in de lage-emissiezone rijdt."},{"id":"e9","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-d38834dddedde8f7220c418e","quote":"tekstbijwerking tot 09-07-2026"}],"actor":{"text":"Driver of the vehicle for which a LEZ day pass is required.","evidenceIds":["e1","e3"]},"action":{"text":"Purchase the required day pass before driving into the zone.","evidenceIds":["e1","e8","e9"]},"conditions":[{"text":"If prior purchase was impossible, the amendment allows late purchase.","evidenceIds":["e2","e3"]}],"exceptions":[{"text":"If stopped by mobile control, regularise on the spot.","evidenceIds":["e4"]}],"timing":[{"text":"Normally before entry; conditional late purchase by the fifth day following the day of entry.","evidenceIds":["e1","e2","e3"]},{"text":"Article 4 takes effect on publication, indicated as 26 March 2024 in the archive.","evidenceIds":["e5","e6","e7"]}],"limitations":["Research package rq-0b68fdb1c90f27f68e4a88e850abf430; archived Brussels decree of 14 March 2024, NUMAC 2024002730, amending the LEZ decree of 25 January 2018. Verify authentic publication, current consolidated wording, later amendments and applicable exceptions before using this proposition.","No executable rule. Empty collections do not imply absence.","The consolidated text of the decree of 25 January 2018 (brussels-lez-decree-2018-consolidated-2026-11, consolidated to 9 July 2026) contains this wording as art. 6 § 3, second paragraph, marked [3 … ]3. The other day-pass rules of art. 6 are stated in lk-fb3fb308-4736-4574-9e61-cdf10a6faad0 (definition, eligibility, validity), lk-1450dd83-b3b5-4dbd-8182-07f893d73aa8 (yearly maximum), lk-563f7a9f-9df8-4dba-964e-b623db4183f5 (purchase, data, fee) and lk-0095941f-cbac-4598-963b-b17edfa3687c (no refund); none of them states this deadline. lk-227ee8a2-5b0f-4664-a9f5-df17107ffe8a, which also stated it, is SPLIT into those records.","LR5 improvement 2026-12-25: kept as the only ACTIVE record of the purchase deadline of art. 6 § 3, second paragraph; the title now names the article and the amending decree, and the consolidated wording is cited. Quotations re-read against the archived texts.","Check eligibility, price, yearly pass limits and current payment channels separately. Do not treat the five-day period as an unconditional grace period."]}
```

## lk-d31b7e9f-e31c-46a9-8db7-d31a6f2c0008

- inputSha256: `98d5a8e7a6c9e3c372a7f174ae49f0b7a338004d5f9540c7e824095a2d7c4066`
- dependencyDigests: `{}`
- passages: eu-f-gas-regulation-2024-573/p-e8c5f27562e6df05f06534a0 (context), eu-f-gas-regulation-2024-573/p-010a59e2abf22e1aefe376c8 (cited), eu-f-gas-regulation-2024-573/p-751c2ba6c5c0a785af812f11 (context), eu-f-gas-regulation-2024-573/p-914440b6dda2ae9adfd58536 (context), eu-f-gas-regulation-2024-573/p-72af2cdf20072e9576b288ef (cited), eu-f-gas-regulation-2024-573/p-d86417ec4d5d718aa243d0c4 (cited), eu-f-gas-regulation-2024-573/p-e7c29188ad0368c69169cf2c (context), eu-f-gas-regulation-2024-573/p-5f7515f155a04f1275352373 (context), eu-f-gas-regulation-2024-573/p-2ac496983029ac0ca5674d0f (cited), eu-f-gas-regulation-2024-573/p-c435cb474bc7423307c85687 (context), eu-f-gas-regulation-2024-573/p-2f0fca0f4b54f5ff5442746b (cited), eu-f-gas-regulation-2024-573/p-56118404186f6e72f43aa26b (context), eu-f-gas-regulation-2024-573/p-4950824e32a38882a68b9c0c (context), eu-f-gas-regulation-2024-573/p-746bc4119f4312cbc71dfbb0 (cited), eu-f-gas-regulation-2024-573/p-b417e7a7994f83a2f9fc73a9 (context), eu-f-gas-regulation-2024-573/p-94a5840cd3e622a298e83846 (context), eu-f-gas-regulation-2024-573/p-bfdb7b5ee6d9eb4e26422b59 (cited), eu-f-gas-regulation-2024-573/p-148573fc74f6737e62e4608b (context), eu-f-gas-regulation-2024-573/p-140fd374db944886d9764c84 (context), eu-f-gas-regulation-2024-573/p-a78c1685ac2239c6e6427d12 (cited), eu-f-gas-regulation-2024-573/p-e518f234a01eae22fa00e0f9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d31b7e9f-e31c-46a9-8db7-d31a6f2c0008","kind":"prohibition","title":"Placing on the market of self-contained air conditioning and heat pumps up to 12 kW with F-gases of GWP 150 or more prohibited from 2027","jurisdiction":"EU","regulatoryIds":["REG-156e4988-c82a-4661-955d-4c6d0841d0a4"],"evidence":[{"id":"e1","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-010a59e2abf22e1aefe376c8","quote":"klimaatregelingsapparatuur met stekkeraansluiting voor gebouwen, monoblokklimaatregelingsapparatuur, andere autonoom opererende klimaatregelingsapparatuur en autonoom opererende warmtepompen, met een nominale capaciteit van maximaal 12 kW die gefluoreerde broeikasgassen met een GWP van 150 of meer bevat(ten), behalve indien dat nodig is om aan veiligheidseisen te voldoen."},{"id":"e2","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-010a59e2abf22e1aefe376c8","quote":"Indien er op grond van veiligheidseisen op het bedrijfsterrein geen gefluoreerde broeikasgassen met een GWP van minder dan 150 kunnen worden gebruikt, bedraagt de GWP-grenswaarde 750;"},{"id":"e3","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-010a59e2abf22e1aefe376c8","quote":"1 januari 2027"},{"id":"e4","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-72af2cdf20072e9576b288ef","quote":"Het in de handel brengen van de in bijlage IV vermelde producten, met inbegrip van onderdelen daarvan, en apparatuur, met een vrijstelling voor militaire apparatuur, is met ingang van de in die bijlage vastgestelde datum verboden"},{"id":"e5","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-72af2cdf20072e9576b288ef","quote":"In afwijking van de eerste alinea is het in de handel brengen van onderdelen van producten en apparatuur die nodig zijn voor de reparatie en de service van de in bijlage IV vermelde bestaande apparatuur toegestaan, mits de reparatie of de service niet leidt tot:"},{"id":"e6","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-72af2cdf20072e9576b288ef","quote":"Producten en apparatuur, met inbegrip van onderdelen daarvan, die na de in de eerste alinea genoemde datum op onrechtmatige wijze in de handel zijn gebracht, mogen nadien niet meer worden gebruikt, geleverd of aan andere personen beschikbaar worden gesteld binnen de Unie, al dan niet tegen betaling, noch worden uitgevoerd."},{"id":"e7","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-72af2cdf20072e9576b288ef","quote":"Één jaar na de in bijlage IV genoemde individuele datums wordt de latere levering of het al dan niet tegen betaling beschikbaar stellen aan een andere persoon in de Unie van producten of apparatuur die vóór de in de eerste alinea bedoelde datum legaal in de handel zijn gebracht, alleen toegestaan indien wordt aangetoond dat het product of de apparatuur vóór die datum legaal in de handel is gebracht."},{"id":"e8","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-72af2cdf20072e9576b288ef","quote":"Het in de eerste alinea van lid 1 bedoelde verbod geldt niet voor apparatuur waarvoor op grond van uit hoofde van Richtlijn 2009/125/EG vastgestelde eisen inzake ecologisch ontwerp is vastgesteld dat de CO2-equivalente emissies tijdens de levenscyclus ervan lager zijn dan die van equivalente apparatuur die aan die desbetreffende eisen inzake ecologisch ontwerp voldoet."},{"id":"e9","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-d86417ec4d5d718aa243d0c4","quote":"Op grond van een onderbouwd verzoek van een bevoegde autoriteit van een lidstaat en rekening houdend met de doelstellingen van deze verordening kan de Commissie, bij wijze van uitzondering, door middel van uitvoeringshandelingen, een vrijstelling van maximaal vier jaar toestaan teneinde het in de handel brengen mogelijk te maken van de in de lijst van bijlage IV vermelde producten en apparatuur"},{"id":"e10","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-2ac496983029ac0ca5674d0f","quote":"De producten of apparatuur waarvoor een vrijstelling geldt zoals bedoeld in artikel 11, lid 5, evenals de producten of apparatuur die in deel 1 van bijlage I vermelde gefluoreerde broeikasgassen bevatten waarvoor een vrijstelling geldt zoals bedoeld in artikel 16, lid 4, worden dienovereenkomstig geëtiketteerd, met vermelding van de einddatum van de vrijstelling"},{"id":"e11","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-2f0fca0f4b54f5ff5442746b","quote":"In de gevallen bedoeld in punt 2, b), punt 4, punt 5, c), punt 7, b), c) en d), punt 8, b) tot en met e), punt 9, b) tot en met f), punt 11, c), punt 16, punt 17, a), b) en c), en punt 19, a) en b), van bijlage IV, moet op het etiket van het product of de apparatuur worden vermeld dat het alleen mag worden gebruikt indien dat volgens de veiligheidseisen of nationale veiligheidsnormen, naargelang het geval, vereist is."},{"id":"e12","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-746bc4119f4312cbc71dfbb0","quote":"de vrijgave door de douane voor vrij verkeer in de Unie of het voor het eerst in de Unie, al dan niet tegen betaling, leveren of beschikbaar stellen aan een andere persoon, of het gebruik van geproduceerde stoffen of van vervaardigde producten of apparatuur, voor eigen gebruik;"},{"id":"e13","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-bfdb7b5ee6d9eb4e26422b59","quote":"voorschriften inzake de veiligheid van het gebruik van gefluoreerde broeikasgassen en natuurlijke koelmiddelen of producten en apparatuur die die stoffen bevatten of nodig hebben, waarbij het gebruik van bepaalde gefluoreerde broeikasgassen of alternatieven daarvoor wordt verboden"},{"id":"e14","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-010a59e2abf22e1aefe376c8","quote":"Autonoom opererende klimaatregelingsapparatuur en warmtepompen, met uitzondering van chillers:"},{"id":"e15","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-a78c1685ac2239c6e6427d12","quote":"Voor de toepassing van deze verordening worden vaste warmtepompen en klimaatregelingsapparatuur met twee luchtkanalen als “split” (categorie 9) beschouwd en aan dezelfde eisen onderworpen."},{"id":"e16","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-010a59e2abf22e1aefe376c8","quote":"Split-klimaatregelingsapparatuur en warmtepompen"}],"actor":{"text":"Undertaking placing the equipment on the Union market (Article 3(6)), including an undertaking that imports it or uses manufactured equipment for its own purposes.","evidenceIds":["e4","e12"]},"action":{"text":"Do not place on the market, from 1 January 2027, plug-in room air conditioning for buildings, monoblock and other self-contained air conditioning equipment and self-contained heat pumps with a rated capacity of up to and including 12 kW that contain fluorinated greenhouse gases with a GWP of 150 or more (Article 11(1) with Annex IV point 8(b)).","evidenceIds":["e1","e3","e4"]},"conditions":[{"text":"Point 8 covers self-contained ('autonoom opererend') air conditioning and heat pumps and excludes chillers; point 8(b) applies to rated capacity up to and including 12 kW and GWP of 150 or more (inclusive).","evidenceIds":["e14","e1"]},{"text":"Annex IV footnote (1) treats as 'split' (category 9), and subjects to the same requirements, in the Dutch text 'vaste warmtepompen en klimaatregelingsapparatuur met twee luchtkanalen'. The words 'met twee luchtkanalen' (with two air ducts) can qualify only the air-conditioning equipment or also the heat pumps. Point 8 separately lists self-contained ('autonoom opererend') heat pumps, which speaks against reading every fixed heat pump as split. The exact reach stays unknown on the archived Dutch text alone. Equipment that footnote (1) does treat as split falls under point 9, not point 8(b); a self-contained heat pump up to and including 12 kW that is not split stays under point 8(b).","evidenceIds":["e15","e16","e14","e1"]},{"text":"'Placing on the market' means release for free circulation, first supply or making available in the Union, or use for own purposes of manufactured equipment (Article 3(6)); an installer that buys equipment already placed on the Union market does not itself place it on the market, but equipment unlawfully placed on the market after the date may not be used, supplied or made available in the Union (Article 11(1), third subparagraph).","evidenceIds":["e12","e6"]},{"text":"One year after the Annex IV date, further supply or making available in the Union of equipment lawfully placed on the market before that date is allowed only if it is shown that it was lawfully placed on the market before that date (Article 11(1), as corrected).","evidenceIds":["e7"]},{"text":"'Safety requirements' are rules on the safe use of F-gases or natural refrigerants that prohibit certain gases or alternatives at a specific location, laid down in Union or national law or in non-binding technical documentation or standards consistent with that law (Article 3(42)). Equipment placed on the market under the safety exception of point 8(b) must be labelled as usable only where safety requirements or national safety standards require it, naming them (Article 12(15)).","evidenceIds":["e13","e11"]}],"exceptions":[{"text":"Where safety requirements at the site do not allow F-gases with a GWP below 150, the GWP limit is 750.","evidenceIds":["e1","e2"]},{"text":"Military equipment is exempt from the Article 11(1) placing-on-the-market prohibition.","evidenceIds":["e4"]},{"text":"Parts needed to repair and service existing Annex IV equipment may still be placed on the market if the repair or service does not increase the capacity, the quantity of F-gas or the GWP of the gas used (Article 11(1), second subparagraph; stated in full in lk-e731b69a-e25a-4b13-8c40-8df9b31c000f).","evidenceIds":["e5"]},{"text":"The prohibition does not apply to equipment whose life-cycle CO2-equivalent emissions are established, under ecodesign requirements adopted under Directive 2009/125/EC, to be lower than those of equivalent equipment meeting those requirements (Article 11(2)).","evidenceIds":["e8"]},{"text":"The Commission may, on a substantiated request of a Member State competent authority, grant by implementing act an exemption of up to four years for Annex IV products and equipment (Article 11(5)); such an exemption exists only once an implementing act is adopted, and the exempted equipment is labelled with the end date of the exemption and the purpose for which it may be used (Article 12(2)).","evidenceIds":["e9","e10"]}],"timing":[{"text":"From 1 January 2027.","evidenceIds":["e3","e4"]}],"quantities":[{"text":"Rated capacity up to and including 12 kW.","evidenceIds":["e1"]},{"text":"GWP 150 or more; 750 or more where the site-safety fallback applies.","evidenceIds":["e1","e2"]}],"limitations":["Commissioning is a separate act: Article 13(19) prohibits commissioning equipment of this Annex IV point after the prohibition date unless the operator shows that site safety requirements do not allow lower-GWP equipment or that the equipment was placed on the market before the date, with documentation kept for five years (Article 13(20), lk-a0f1ce7b-73d2-48b6-9fa1-fc7ab2e10009). That rule is not stated in this record.","Implementing acts under Article 11(5) that are not archived: Commission Implementing Regulation (EU) 2026/1975 is listed in the project's acquisition list (docs/texts-to-download.md) as concerning specific compressed-air drying equipment, with points 7(b), 8(b) and 8(d) to be verified; Commission Implementing Regulation (EU) 2026/2520 is listed there as concerning certain commercial laundry equipment with heat pumps and derogations from points 8(b) and 8(d); Commission Implementing Regulation (EU) 2026/2486 is listed there as concerning indoor-installed monoblock heat pumps. Their texts are not in the saved sources, so whether and how they exempt equipment from point 8(b), and their scope, periods and labelling, stay unknown; none is assumed.","Annex IV footnote (1) was read against the archived Dutch text only; no other language version is archived, so whether 'met twee luchtkanalen' also qualifies the heat pumps stays unknown (same open question in lk-81c9a2f7-a37b-4ce2-9d81-b6c21f3a0008 and lk-ad71b2e3-a37b-4ce2-9d81-b6c21f3a0005).","Point 8(c) (all F-gases, from 1 January 2032) is a later, separate step. Check gas classification (Annex I, II, VI), later corrigenda and amendments, and any further Article 11(5) implementing acts before use. Research proposition, not an executable compliance rule.","LR5 improvement 2026-12-16: rebuilt on Article 11(1) as a placing-on-the-market prohibition with the Article 3(6) definition; added the point 8 chiller exclusion and the footnote 1 split classification of fixed heat pumps and double-duct units, the Article 11 exemptions and supply rules, Article 12(2) and 12(15) labelling, the Article 3(42) definition and the reported but unarchived Implementing Regulation (EU) 2026/1975 as unknown.","LR5 improvement 2026-12-25: footnote (1) stated as an open reading instead of moving all fixed heat pumps to point 9, with the point 9 heading; the unarchived Implementing Regulations (EU) 2026/1975, 2026/2520 and 2026/2486 stated as unknown."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e3","e4"],"note":"Art. 11(1) of Regulation (EU) 2024/573 bans placing on the market from the date in Annex IV; for point 8(b) that is 1 January 2027. The rule on further supply of equipment placed on the market earlier starts one year later. The archived text is a consolidation that includes the corrigenda of 2024 and 2025; a corrected wording is read as applying from the start of the rule."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-e2044324-950c-428f-8769-02d3923bc2be

- inputSha256: `03bbc314afc1f8f974f8eef61cd51aa315fc329985a056af5c37ff287a65f6a3`
- dependencyDigests: `{}`
- passages: brussels-brudalex-2016/p-b5301b70fd07695cfff023f8 (cited), brussels-brudalex-2016/p-a5b24b84b838b0f9c136b737 (cited), brussels-brudalex-2016/p-152c6e95ceb199406b9a64af (context), brussels-brudalex-2016/p-fa10355aaf03d15f5a1fce5f (context), brussels-brudalex-2016/p-e4ebcf4fde990015ae578473 (context), brussels-brudalex-2016/p-ab2132c9a6196180a0d2af90 (cited), brussels-brudalex-2016/p-7bac1a1bcb0ae9756961a79f (context), brussels-brudalex-2016/p-d9808de8cebaeba70cb310f4 (context), brussels-brudalex-2016/p-ad2798bb587ef753e5ab4f9b (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-e2044324-950c-428f-8769-02d3923bc2be","kind":"obligation","title":"Brudalex art. 4.9.11 (technical report; start date not established on the archived text): before soil or recycled aggregates are used in or on the soil, a technical report is drawn up at the charge of the initial waste holder and sent to a registered soil management organisation, which approves it or not, or asks for additions, within 30 days (then 15 days after receiving them) and states the conditions of use; no report is needed for soil from a parcel not in the soil-status inventory or only in category 1 with less than 250 m³ excavated on that parcel, soil from a soil treatment used under its conformity declaration or limited-duration treatment, soil reused on the spot on the public road where the works are not on a category 0 parcel, or soil from outside Brussels below 250 m³ with no sign of pollution","jurisdiction":"BE-BRU","regulatoryIds":["REG-c7c04735-ee42-4472-93d3-adda0b5d6c4a"],"evidence":[{"id":"e1","sourceId":"brussels-brudalex-2016","passageId":"p-a5b24b84b838b0f9c136b737","quote":"§ 1. Voor het gebruik van gronden of gerecycleerde granulaten in of op de bodem wordt een technisch verslag opgemaakt, behalve in de volgende gevallen:\n1. de gronden zijn afkomstig van een perceel dat niet in de inventaris van de bodemtoestand opgenomen is of dat enkel opgenomen is in categorie 1, en waarvan het volume gronden dat op dit perceel uitgegraven wordt minder dan 250 m3 bedraagt, of;\n2. de gronden zijn afkomstig van een uitgraving in het kader van een bodembehandeling en ze worden gebruikt volgens de voorwaarden van de gelijkvormigheidsverklaring van het sanerings- of risicobeheersvoorstel, of volgens de voorwaarden van een behandeling van beperkte duur, overeenkomstig de bepalingen van de ordonnantie bodem, of;\n3. de gronden op de openbare weg ter plaatse hergebruikt worden en de werken niet plaatsvinden op een perceel in categorie 0 van de inventaris van de bodemtoestand, of;\n4. de gronden zijn afkomstig van een terrein buiten het Brussels Hoofdstedelijk Gewest, het totale volume bedraagt minder dan 250 m3 en er zijn geen aanwijzingen dat ze verontreinigd zijn volgens de voor die gronden geldende criteria."},{"id":"e2","sourceId":"brussels-brudalex-2016","passageId":"p-a5b24b84b838b0f9c136b737","quote":"§ 2. Het opstellen van het technisch verslag is ten laste van de initiële afvalstoffenhouder."},{"id":"e3","sourceId":"brussels-brudalex-2016","passageId":"p-a5b24b84b838b0f9c136b737","quote":"§ 3. Het technisch verslag wordt aan de geregistreerde grondbeheerorganisatie overgemaakt, vóór het gebruik van de grond of de gerecycleerde granulaten."},{"id":"e4","sourceId":"brussels-brudalex-2016","passageId":"p-a5b24b84b838b0f9c136b737","quote":"§ 4. Na ontvangst van het technisch verslag heeft de geregistreerde grondbeheerorganisatie 30 dagen de tijd om:\n- ofwel het al dan niet goed te keuren overeenkomstig de bepalingen van dit hoofdstuk;\n- ofwel aanvullingen op te leggen, binnen een door hen gestelde redelijke termijn. Na ontvangst van de aanvullingen heeft de grondbeheerorganisatie vijftien dagen de tijd om het technisch verslag al dan niet goed te keuren overeenkomstig de bepalingen van dit hoofdstuk.\n§ 5. In het document van de goedkeuring van het technisch verslag bevestigt de geregistreerde grondbeheerorganisatie, in voorkomend geval, op basis van de conclusies van het technisch verslag, onder welke voorwaarden de gronden of de gerecycleerde granulaten gebruikt kunnen worden.\n§ 6. De goedkeuring van het technisch verslag wordt aan de volgende personen ter kennis gebracht:\n- de initiële afvalstoffenhouder die de verplichting heeft om het technisch verslag op te stellen;\n- de houder van zakelijke rechten van het perceel waarop de gronden zullen worden uitgegraven.]1"},{"id":"e5","sourceId":"brussels-brudalex-2016","passageId":"p-a5b24b84b838b0f9c136b737","quote":"(1)<Ingevoegd bij BESL 2024-10-24/16, art. 3, 006; Inwerkingtreding : 01-08-2025>"},{"id":"e6","sourceId":"brussels-brudalex-2016","passageId":"p-b5301b70fd07695cfff023f8","quote":"§ 2. Het technisch verslag wordt opgesteld door een bodemverontreinigingsdeskundige volgens de codes van goede praktijken ter beschikking gesteld door Leefmilieu Brussel."},{"id":"e7","sourceId":"brussels-brudalex-2016","passageId":"p-ab2132c9a6196180a0d2af90","quote":"Onverminderd artikel 3, 8° van de ordonnantie afvalstoffen wordt in dit hoofdstuk verstaan onder"},{"id":"e8","sourceId":"brussels-brudalex-2016","passageId":"p-ab2132c9a6196180a0d2af90","quote":"1. de opdrachtgever van de grondwerken op de plaats van uitgraving, zoals een bouwheer, een projectontwikkelaar, een houder van zakelijke rechten, of;\n2. de aannemer verantwoordelijk voor de grondwerken op de plaats van uitgraving, of;\n3. de inzamelaar, handelaar of makelaar van afvalstoffen, of;\n4. de hiervoor vergunde inzamel- of verwerkingsinrichting van afvalstoffen."},{"id":"e9","sourceId":"brussels-brudalex-2016","passageId":"p-b5301b70fd07695cfff023f8","quote":"§ 3. Een verslag met betrekking tot het gebruik van gronden, opgesteld overeenkomstig de bepalingen van een ander Belgisch gewest, kan gelijk gesteld worden met een technisch verslag, overeenkomstig de bepalingen van dit besluit, onder de volgende cumulatieve voorwaarden:\n1. het is opgesteld door een volgens de ordonnantie bodem erkend bodemverontreinigingsdeskundige;\n2. het omvat een evaluatie van de gebruiksvoorwaarden zoals bepaald in artikelen 4.9.4, 4.9.5 et 4.9.6.]1"},{"id":"e10","sourceId":"brussels-brudalex-2016","passageId":"p-ad2798bb587ef753e5ab4f9b","quote":"(1)<BESL 2024-10-24/16, art. 3, 006; Inwerkingtreding : 13-08-2027>"}],"actor":{"text":"The initial waste holder ('initiële afvalstoffenhouder'), at whose charge the report is drawn up (§ 2). The chapter does not define that term. Art. 4.9.1 § 2 defines the waste holder ('afvalstoffenhouder') for chapter 9, in this order, as the client of the earthworks at the place of excavation (such as a building owner, project developer or holder of real rights), the contractor responsible for the earthworks, the collector, dealer or broker of waste, or the permitted collection or treatment installation; reading the initial waste holder as the first of these that exists is an inference.","evidenceIds":["e2","e7","e8"]},"action":{"text":"Has a technical report drawn up, at its charge, by a soil-pollution expert under the codes of good practice of Leefmilieu Brussel before soil or recycled aggregates are used in or on the soil. The report is sent to the registered soil management organisation before use; § 3 is worded in the passive and does not say who sends it.","evidenceIds":["e1","e2","e3","e6"]},"conditions":[{"text":"The organisation approves or not within 30 days, or imposes additions within a reasonable period and then decides within 15 days; the approval states the conditions of use and is notified to the initial waste holder and the holder of real rights of the excavation parcel.","evidenceIds":["e4"]},{"text":"A report on the use of soil drawn up under the rules of another Belgian region can count as a technical report if it was drawn up by a soil-pollution expert recognised under the Brussels soil ordinance and it assesses the conditions of use of arts. 4.9.4, 4.9.5 and 4.9.6 (art. 4.9.10 § 3).","evidenceIds":["e9"]}],"exceptions":[{"text":"No technical report: (1) soil from a parcel not in the soil-status inventory or only in category 1, with less than 250 m³ excavated on that parcel; (2) soil from a soil treatment used under the conformity declaration of the remediation or risk-management proposal or a limited-duration treatment; (3) soil reused on the spot on the public road, the works not being on a category 0 parcel; (4) soil from outside the Brussels-Capital Region, less than 250 m³ in total, with no indication of pollution.","evidenceIds":["e1"]}],"timing":[{"text":"Report sent before use; 30 days for the organisation's decision, 15 days after additions.","evidenceIds":["e3","e4"]},{"text":"Start date not established: the archived consolidation marks art. 4.9.11 'Inwerkingtreding : 01-08-2025', but marks art. 4.9.8 of the same subsection, also from art. 3 of the decree of 24 October 2024, 'Inwerkingtreding : 13-08-2027'; the commencement provision of that decree is not archived.","evidenceIds":["e5","e10"]}],"quantities":[{"text":"250 m³ thresholds in exceptions (1) and (4).","evidenceIds":["e1"]}],"limitations":["LR5 improvement 2026-12-25: start date set to UNKNOWN, because the archived consolidation gives 1 August 2025 for art. 4.9.11 but 13 August 2027 for art. 4.9.8 of the same subsection, both inserted by art. 3 of the decree of 24 October 2024, whose commencement provision is not archived; the title and timing no longer state that the article is in force from 1 August 2025. The sending of the report is stated as in the passive text of § 3, the art. 4.9.10 § 3 equivalence of reports from another region is added, and the reading of 'initial waste holder' through art. 4.9.1 § 2 is marked as an inference. Quotations re-checked against the archived text.","Archived Justel consolidation of the Brudalex decree of 1 December 2016 (SHA-256 97fb31bc…; text updated to 13 February 2025 per its header), Dutch text. Chapter 9 of title IV (soils and recycled aggregates used in or on the soil) was inserted by the decree of 24 October 2024, art. 3 (listed in the consolidation as published on 13 February 2025); the archived notes give 1 August 2025 for most of its articles but 13 August 2027 for art. 4.9.8, and the decree itself, with its commencement provision, is not archived. Whether this wording is in force unchanged on 9 December 2026 was not verified.","Arts. 4.9.9, 4.9.12 and 4.9.13 (same archived source, each marked 'Inwerkingtreding : 01-08-2025', with the same doubt about their actual start) were read; they are not quoted here and have no proposition yet. Art. 4.9.12: the party ordering the transport and the carrier are registered with a registered soil management organisation; a prior transport declaration (or, for reuse on the parcel of excavation, a use declaration by the waste holder) goes to the organisation, which answers within five days with a request to complete, an objection, or a transport or use authorisation; the traceability documents follow within five days after each transport. Art. 4.9.13: the end user, or the contractor or subcontractor it engaged, sends a receipt declaration within fifteen days after receiving the material. Art. 4.9.9: the waste holder and the end user put clauses in the tender or contract documents that guarantee the chapter is applied. Art. 4.9.8 (electronic exchange) is marked with an in-force date of 13 August 2027.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from brussels-brudalex-2016 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"legalValidity":{"applicationFrom":{"status":"UNKNOWN","evidenceIds":["e5","e10"],"note":"The archived note after art. 4.9.11 gives 'Inwerkingtreding : 01-08-2025', but the note after art. 4.9.8, in the same subsection and also inserted by art. 3 of the decree of 24 October 2024, gives 'Inwerkingtreding : 13-08-2027'. The decree of 24 October 2024, with its commencement and transitional provisions, is not archived, so the start date of art. 4.9.11 is not established here."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### ghent-lez-price-regulation-2025-12-17 p-d5ec1036420c5933f74d0e71 (context by lk-1e98d88f-b74e-497c-a2d4-5de98253f3db, lk-2e0b9209-8202-4e4a-9c5e-2cc8cfe24b57)

```text
Retributiereglement voor een lage-
emissiezone (LEZ) in Gent
Goedgekeurd in de gemeenteraad van 23 april 2019 (treedt in werking op 1 januari 2020)
Gewijzigd in de gemeenteraad van 26 mei 2020, 28 juni 2022, 25 september 2023, 19 december
2023, 17 december 2025
Bekendgemaakt op 25 april 2019, 28 mei 2020, 29 juni 2022, 27 september 2023, 20 december
2023, 18 december 2025
```

### ghent-lez-price-regulation-2025-12-17 p-242f7729396231c7282e26a4 (cited by lk-1e98d88f-b74e-497c-a2d4-5de98253f3db, lk-2e0b9209-8202-4e4a-9c5e-2cc8cfe24b57)

```text
Artikel 1. Doel en Inwerkingtreding
Vanaf 1 januari 2020 wordt een retributie geheven op de diensten verleend aan bepaalde
voertuigen die overeenkomstig het besluit van de Vlaamse Regering betreffende lage-emissiezones
vanaf 1 januari 2020 geen toegang hebben tot de lage-emissiezone Gent, zoals ingevoerd bij
gemeenteraadsbesluit van 23 april 2019 (hierna genoemd ‘LEZ-reglement’). De diensten bestaan uit
het verlenen van de toegang tot de lage-emissiezone, inclusief het faciliteren en organiseren van
die toegang en het waarborgen van een efficiënte en veilige ontsluiting van de lage-emissiezone
waarin milieuhinder wordt beperkt en een verbeterde luchtkwaliteit wordt beoogd.
```

### ghent-lez-price-regulation-2025-12-17 p-cc341a0968a19f16c0cd37dd (cited by lk-1e98d88f-b74e-497c-a2d4-5de98253f3db, lk-2e0b9209-8202-4e4a-9c5e-2cc8cfe24b57, lk-5687a211-47f8-4445-9c82-6834cb4b31f2)

```text
Artikel 2. Definities
De begrippen in onderhavig reglement moeten worden begrepen in de betekenis van en volgens de
definities van bovenvermeld LEZ-reglement en eventuele latere wijzigingen ervan.
```

### ghent-lez-price-regulation-2025-12-17 p-f8716e1bc5fade973442e0b4 (cited by lk-1e98d88f-b74e-497c-a2d4-5de98253f3db, lk-2e0b9209-8202-4e4a-9c5e-2cc8cfe24b57, lk-5687a211-47f8-4445-9c82-6834cb4b31f2)

```text
Artikel 3. Tariefklassen
Er worden 3 tariefklassen onderscheiden die als volgt zijn ingedeeld:
Tariefklasse Voertuigcategorie Omschrijving
A M1 Motorvoertuig voor het vervoer van passagiers ontworpen en
gebouwd met ten hoogste acht zitplaatsen, die van de bestuurder
niet meegerekend.
B M2, N1 Motorvoertuig voor het vervoer van passagiers ontworpen en
gebouwd met meer dan acht zitplaatsen, die van de bestuurder
niet meegerekend, en met een maximale massa van ten hoogste 5
ton; Motorvoertuig voor het vervoer van goederen ontworpen en
gebouwd met een maximummassa van ten hoogste 3,5 ton.
C M3, N2, N3, T Motorvoertuig voor het vervoer van passagiers ontworpen en
gebouwd met meer dan acht zitplaatsen, die van de bestuurder
niet meegerekend, en met een maximale massa van meer dan 5
ton; Motorvoertuig voor het vervoer van goederen ontworpen en
gebouwd met een maximummassa van meer dan 3,5 ton, doch niet
meer dan 12 ton;
Motorvoertuig voor het vervoer van goederen ontworpen en
gebouwd met een maximummassa van meer dan 12 ton;
Land- en bosbouwtrekkers op wielen.
```

### ghent-lez-price-regulation-2025-12-17 p-2497b8ec86feffe2d3560de2 (context by lk-1e98d88f-b74e-497c-a2d4-5de98253f3db, lk-5687a211-47f8-4445-9c82-6834cb4b31f2)

```text
Retributiereglement voor een lage-emissiezone (LEZ) in Gent - 1/4
```

### ghent-lez-price-regulation-2025-12-17 p-e199ba0cca80be565c94a34a (context by lk-2584fe2e-9903-42fb-af36-060dfa8471bd, lk-79d3d9b2-f5c1-45a1-8a08-88e4fa2585d4)

```text
Artikel 5. Terugbetaling LEZ-toelating [gewijzigd gemeenteraad december 2023; treedt in werking
27/04/2024]
De LEZ-toelatingen met een oorspronkelijke geldigheidsduur van een jaar of 4 maanden komen
in aanmerking voor een terugbetaling van het aantal resterende maanden van de betaalde
retributie zoals bepaald in Artikel 4.a – c van dit reglement, wanneer op het moment van de
aanvraag de toelating nog minstens 1 maand geldig is, te rekenen vanaf de dag na de aanvraag.
De terugbetaling gebeurt op het bij de aanvraag opgegeven rekeningnummer.
LEZ-toelatingen met een geldigheidsduur korter dan 1 maand komen niet in aanmerking voor
terugbetaling.
```

### ghent-lez-price-regulation-2025-12-17 p-cc6d8401fffea3a3e8403ecf (cited by lk-2584fe2e-9903-42fb-af36-060dfa8471bd, lk-579166cc-d483-4536-92a9-cd80a4d0be3c, lk-79d3d9b2-f5c1-45a1-8a08-88e4fa2585d4)

```text
Artikel 6. Schuldenaar
De retributies bedoeld in dit reglement zijn verschuldigd door de aanvrager van de toegang tot de
lage-emissiezone. De titularis van de nummerplaat en de bestuurder van het betrokken voertuig
zijn hoofdelijk gehouden tot betaling van de verschuldigde retributie.
```

### ghent-lez-price-regulation-2025-12-17 p-d8234eed821a693d85d069db (cited by lk-2584fe2e-9903-42fb-af36-060dfa8471bd, lk-579166cc-d483-4536-92a9-cd80a4d0be3c, lk-79d3d9b2-f5c1-45a1-8a08-88e4fa2585d4, lk-c9b3b267-c6fa-4b9f-8c4a-f6fb544120ff)

```text
Artikel 7. Betalingswijze
De betaling van de verschuldigde retributie dient te gebeuren bij aanvraag.
```

### ghent-lez-price-regulation-2025-12-17 p-ad8fdc20788c08cbbaef6367 (cited by lk-2584fe2e-9903-42fb-af36-060dfa8471bd, lk-579166cc-d483-4536-92a9-cd80a4d0be3c, lk-c9b3b267-c6fa-4b9f-8c4a-f6fb544120ff)

```text
Artikel 8. Inning [gewijzigd gemeenteraad september 2023; treedt in werking 01/10/2023]
Wanneer een aanmaning vereist is, wordt deze aangetekend verstuurd en worden 20 euro
administratiekosten aangerekend. Het volledig verschuldigde bedrag zal ingevorderd worden via
dwangbevel overeenkomstig artikel 177, tweede lid van het Decreet Lokaal Bestuur van 22
december 2017, of in voorkomend geval langs gerechtelijke weg
Retributiereglement voor een lage-emissiezone (LEZ) in Gent - 4/4
```

### flemish-lez-amendment-decree-2023-09-22 p-d91f2a45902e61af10c23c9e (context by lk-8ef552e0-68e2-417e-982f-d0d38536c638)

```text
In artikel 1 van het besluit van de Vlaamse Regering van 26 februari 2016 betreffende lage-emissiezones, gewijzigd bij het besluit van de Vlaamse Regering van 6 september 2019, worden de volgende wijzigingen aangebracht:
1° een punt 7°/1 wordt ingevoegd, dat luidt als volgt:
“7°/1 koninklijk besluit van 15 maart 1968: het koninklijk besluit van 15 maart 1968 houdende algemeen reglement op de technische eisen waaraan de auto's, hun aanhangwagens, hun onderdelen en hun veiligheidstoebehoren moeten voldoen;”;
2° een punt 12° en 13° worden toegevoegd, die luiden als volgt:
“12° ceremonieel vervoer: vervoer vermeld in artikel 2, 1°, van het ministerieel besluit van 21 december 2020 over de emissienormen voor ceremonieel vervoer en het vervoer van personen met verminderde mobiliteit én uitsluitend vergund als ceremonievoertuig volgens het decreet van 29 maart 2019 betreffende het individueel bezoldigd personenvervoer;
13° LEZ-dagpas: een betalende toelating die een specifiek motorvoertuig toegang verschaft tot de lage emissiezone en enkel geldig is op de kalenderdag waarvoor de LEZ-dagpas werd aangekocht tot en met 6.00 uur van de kalenderdag nadien;”.
```

### flemish-lez-amendment-decree-2023-09-22 p-77edff6124651ccc0d87333c (cited by lk-8ef552e0-68e2-417e-982f-d0d38536c638)

```text
In artikel 2 van hetzelfde besluit, vervangen bij het besluit van de Vlaamse Regering van 31 maart 2017 en gewijzigd bij het besluit van de Vlaamse Regering van 6 september 2019, worden de volgende wijzigingen aangebracht:
1° paragraaf 1 wordt vervangen door wat volgt:
“§1. Ter uitvoering van artikel 4, §1, van het decreet van 27 november 2015 is de toegang tot een LEZ toegestaan voor de voertuigen die vallen onder een of meer van de volgende categorieën:
1° de motorvoertuigen die niet behoren tot de motorvoertuigen van categorie M, N of T;
2° de motorvoertuigen van de categorie M en N die voldoen aan de volgende voorwaarden:
a) vanaf 1 maart 2016 tot en met 31 december 2019: een van de volgende soorten motorvoertuigen:
1) motorvoertuigen waarvan de dieselmotor ten minste voldoet aan Euronorm IV of 4;
2) motorvoertuigen waarvan de dieselmotor voldoet aan Euronorm III of 3, op voorwaarde dat die voertuigen uitgerust zijn met een roetfilter die de bevoegde instantie heeft gecertificeerd en die minstens 30% van het roet opvangt;
3) motorvoertuigen waarvan de benzine- of aardgasmotor ten minste voldoet aan Euronorm I of 1;
b) vanaf 1 januari 2020 tot en met 31 december 2025: een van de volgende soorten motorvoertuigen:
1) motorvoertuigen waarvan de dieselmotor ten minste voldoet aan Euronorm V of 5;
2) motorvoertuigen waarvan de benzine- of aardgasmotor ten minste voldoet aan Euronorm II of 2;
c) vanaf 1 januari 2026 tot en met 31 december 2026: een van de volgende soorten motorvoertuigen:
1) motorvoertuigen van de categorie M en de categorie N waarvan de dieselmotor ten minste voldoet aan Euronorm VI of 6;
2) motorvoertuigen van de categorie M en de categorie N waarvan de benzine- of aardgasmotor ten minste voldoet aan Euronorm III of 3;
d) vanaf 1 januari 2027 tot en met 31 december 2027: een van de volgende soorten motorvoertuigen:
1) motorvoertuigen van de categorie M1, de categorie M2, klasse III of B, de categorie M3, klasse III of B en de categorie N waarvan de dieselmotor ten minste voldoet aan Euronorm VI of 6;
2) motorvoertuigen van de categorie M1, de categorie M2, klasse III of B, de categorie M3, klasse III of B en de categorie N waarvan de benzine- of aardgasmotor ten minste voldoet aan Euronorm III of 3;
e) vanaf 1 januari 2028 tot en met 31 december 2030: een van de volgende soorten motorvoertuigen:
1) motorvoertuigen van de categorie M1, de categorie M2, klasse III of B en de categorie N waarvan de dieselmotor ten minste voldoet aan Euronorm 6d;
```

### flemish-lez-amendment-decree-2023-09-22 p-f0aae65fc568aab35e5e7188 (context by lk-8ef552e0-68e2-417e-982f-d0d38536c638)

```text
2) motorvoertuigen van de categorie M2, klasse III of B, de categorie M3, klasse III of B en de categorie N waarvan de dieselmotor ten minste voldoet aan Euronorm VI;
3) motorvoertuigen van de categorie M1, de categorie M2, klasse III of B, de categorie M3, klasse III of B en de categorie N waarvan de benzine- of aardgasmotor ten minste voldoet aan Euronorm IV of 4;
f) vanaf 1 januari 2031 tot en met 31 december 2034: een van de volgende soorten motorvoertuigen:
1) motorvoertuigen van de categorie M2, klasse III of B, de categorie M3, klasse III of B, de categorie N2 en de categorie N3 waarvan de dieselmotor ten minste voldoet aan Euronorm VI;
2) motorvoertuigen van de categorie M2, klasse III of B, van de categorie N1, klasse II of III en van de categorie N2 waarvan de dieselmotor ten minste voldoet aan Euronorm 6d;
3) motorvoertuigen van de categorie M1, de categorie M2, klasse III of B, de categorie M3, klasse III of B en de categorie N waarvan de benzine- of aardgasmotor ten minste voldoet aan Euronorm VI of 6;
g) vanaf 1 januari 2035: motorvoertuigen van de categorie M2, klasse III of klasse B, de categorie M3, klasse III of klasse B, de categorie N2 en de categorie N3 waarvan de benzine-, aardgas- of dieselmotor ten minste voldoet aan Euronorm VIe;
3° de motorvoertuigen van de categorie T die voldoen aan de volgende voorwaarden:
a) vanaf 1 januari 2016 tot en met 31 december 2019: motorvoertuigen waarvan de motor ten minste voldoet aan de emissienorm van fase IIIa;
b) vanaf 1 januari 2020 tot en met 31 december 2025: motorvoertuigen waarvan de motor ten minste voldoet aan de emissienorm van fase IIIb;
c) vanaf 1 januari 2026: motorvoertuigen waarvan de motor ten minste voldoet aan de emissienorm van fase IV;
d) vanaf 1 januari 2028: motorvoertuigen waarvan de motor ten minste voldoet aan de emissienorm van fase V;
4° in afwijking van punt 1°, 2° en 3° zijn al de volgende voertuigen altijd toegelaten:
a) elektrische voertuigen of door waterstof aangedreven voertuigen;
b) de prioritaire voertuigen, vermeld in artikel 37 van de Wegcode;
c) uitzonderlijke voertuigen als vermeld in artikel 3 van het koninklijk besluit van 2 juni 2010 betreffende het wegverkeer van uitzonderlijke voertuigen, die beschikken over een geldige vergunning;
d) de voertuigen van de krijgsmacht;
e) de voertuigen waarvan de titularis van de nummerplaat of een persoon die gedomicilieerd is of in het verblijfsregister opgenomen is op hetzelfde adres als de titularis van de nummerplaat, recht heeft op een verhoogde tegemoetkoming en houder is van de speciale kaart, vermeld in artikel 27.4.3 van de Wegcode. De toegang geldt voor vijf jaar;
f) de voertuigen die aangepast zijn voor het vervoer van personen met een handicap of voor het besturen door een persoon met een handicap, waarvoor de bevoegde overheidsinstantie een goedkeuring van de aanpassing van een voertuig heeft afgeleverd, en waarbij de titularis van de nummerplaat of een persoon die gedomicilieerd is of in het verblijfsregister opgenomen is op het adres van de titularis van de nummerplaat, houder is van de speciale kaart, vermeld in artikel 27.4.3 van de Wegcode, of van een daarmee gelijkgesteld document als vermeld in artikel 27.4.1 van de Wegcode. De toegang geldt voor vijf jaar;
g) de voertuigen waarvan de titularis van de nummerplaat of een persoon die gedomicilieerd is op het adres van de titularis van de nummerplaat, geregistreerd is als mantelzorger met sociaal voordeel en waarbij de zorgvrager of de titularis van de nummerplaat gedomicilieerd is in de LEZ. De toegang geldt voor vijf jaar;
```

### flemish-lez-amendment-decree-2023-09-22 p-7bbc98139f770ebf4aef1ca9 (cited by lk-8ef552e0-68e2-417e-982f-d0d38536c638)

```text
h) de voertuigen die voorzien zijn van een automatische schakeling, waarbij de titularis van de nummerplaat of een persoon die gedomicilieerd is op het adres van de titularis van de nummerplaat, houder is van de speciale kaart, vermeld in artikel 27.4.3 van de Wegcode, of van een daarmee gelijkgesteld document als vermeld in artikel 27.4.1 van de Wegcode en bovendien beschikt over een rijgeschiktheidsattest waarop de code 10.02 vermeld wordt. De toegang geldt voor vijf jaar;
i) de voertuigen die aangepast zijn voor het vervoer van personen met een handicap en die worden ingeschakeld in het kader van het decreet van 21 december 2012 tot compensatie van de openbaredienstverplichting tot het vervoer van personen met een handicap of een ernstig beperkte mobiliteit;
j) de voertuigen die uitgerust zijn met een geïntegreerd systeem dat in of aan het voertuig gemonteerd is en dat bestemd is om te worden gebruikt om de rolstoel samen met de gebruiker in het voertuig te plaatsen, en die geen voertuigen zijn als vermeld in punt e), f), g) of i). De voormelde afwijking wordt niet toegekend aan de voertuigen van de categorie M2 en M3 voor klasse A, koetswerkcode CV, klasse I, koetswerkcode CE, CF, CG en CH en klasse II, koetswerkcode CM, CN, CO en CP als vermeld in artikel 1, §1, van het koninklijk besluit van 15 maart 1968. De toegang geldt voor vijf jaar;
k) mobiele kranen als vermeld in artikel 1, §2, 74, van het koninklijk besluit van 15 maart 1968;
l) tot en met 31 december 2030: de motorvoertuigen van de categorie T met een vermogen lager dan 130kW.
Voor de toepassing van dit besluit worden voertuigen die werken op lpg, aardgas of bio-ethanol, gelijkgesteld met een voertuig met een benzinemotor. Hybridevoertuigen krijgen toegang op basis van hun verbrandingsmotor.”
2° in paragraaf 3, 4°, wordt de tabel vervangen door wat volgt:
“
datum van de eerste inschrijving van het voertuig in het binnen- of buitenland emissienorm
vanaf 1 oktober 1993 tot en met 30 september 1996 euro I
vanaf 1 oktober 1996 tot en met 30 september 2001 euro II
vanaf 1 oktober 2001 tot en met 30 september 2006 euro III
vanaf 1 oktober 2006 tot en met 31 december 2011 euro IV
vanaf 1 januari 2012 tot en met 31 augustus 2016 euro 5
vanaf 1 september 2016 tot en met 31 december 2021 euro 6
Vanaf 1 januari 2022 euro 6d
”;
3° aan paragraaf 5 wordt de volgende zin toegevoegd:
“Bij laattijdige registratie kunnen de gemeenten aanvullende voorwaarden opleggen met het oog op regularisatie.”;
4° paragraaf 6 wordt vervangen door wat volgt:
```

### flemish-lez-amendment-decree-2023-09-22 p-8f2a730ac4abe21fe8f43196 (context by lk-8ef552e0-68e2-417e-982f-d0d38536c638)

```text
“§6. In dit artikel wordt verstaan onder:
1° emissienorm van fase I, II, IIIa, IIIb, IV en V: de norm voor motorvoertuigen die niet voor de weg bestemd zijn en die voldoen aan de emissiestandaarden, vermeld in richtlijn nr. 97/68/EG van het Europees Parlement en de Raad van 16 december 1997 betreffende de onderlinge aanpassing van de wetgevingen van de lidstaten inzake maatregelen tegen de uitstoot van verontreinigende gassen en deeltjes door inwendige verbrandingsmotoren die worden gemonteerd in niet voor de weg bestemde mobiele machines en verordening (EU) 2016/1628 van het Europees Parlement en de Raad van 14 september 2016 inzake voorschriften met betrekking tot emissiegrenswaarden voor verontreinigende gassen en deeltjes en typegoedkeuring voor in niet voor de weg bestemde mobiele machines gemonteerde interne verbrandingsmotoren, tot wijziging van Verordeningen (EU) nr. 1024/2012 en (EU) nr. 167/2013, en tot wijziging en intrekking van Richtlijn 97/68/EG;
2° Euronorm I, II, III, IV, V, EEV, VI en VIe: de norm voor zwaar vervoer dat voldoet aan de emissiestandaarden, vermeld in richtlijn 88/77/EEG van de Raad van 3 december 1987 inzake de onderlinge aanpassing van de wetgevingen van de Lid-Staten met betrekking tot de maatregelen die moeten worden genomen tegen de emissie van gasvormige verontreinigingen door dieselmotoren, bestemd voor het aandrijven van voertuigen, richtlijn 2005/55/EG van het Europees Parlement en de Raad van 28 september 2005 inzake de onderlinge aanpassing van de wetgevingen van de lidstaten met betrekking tot maatregelen tegen de emissie van verontreinigende gassen en deeltjes door voertuigmotoren met compressieontsteking en de emissie van verontreinigende gassen door op aardgas of vloeibaar petroleumgas lopende voertuigmotoren met elektrische ontsteking en verordening (EG) nr. 595/2009 van het Europees Parlement en de Raad van 18 juni 2009 betreffende de typegoedkeuring van motorvoertuigen en motoren met betrekking tot emissies van zware bedrijfsvoertuigen (Euro VI) en de toegang tot reparatie- en onderhoudsinformatie, tot wijziging van verordening (EG) nr. 715/2007 en richtlijn 2007/46/EG en tot intrekking van de richtlijnen 80/1269/EEG, 2005/55/EG en 2005/78/EG;
3° Euronorm 1, 2, 3, 4, 5, 6, 6d-temp en 6d: voor de voertuigen van categorie M en N de norm voor personenwagens en lichte vrachtauto's die voldoen aan de bijbehorende emissiestandaarden, vermeld in richtlijn 70/220/EEG van de Raad van 20 maart 1970 inzake de onderlinge aanpassing van de wetgevingen der Lid-Staten met betrekking tot de maatregelen die moeten worden genomen tegen de luchtverontreiniging door gassen afkomstig van motoren met elektrische ontsteking in motorvoertuigen, verordening (EG) nr. 715/2007 van het Europees Parlement en de Raad van 20 juni 2007 betreffende de typegoedkeuring van motorvoertuigen met betrekking tot emissies van lichte personen- en bedrijfsvoertuigen (Euro 5 en Euro 6) en de toegang tot reparatie- en onderhoudsinformatie, en verordening (EG) nr. 692/2008 wat de emissies van lichte personen- en bedrijfsvoertuigen (Euro 6) betreft;
4° gewichtsklasse I, II en III: de gewichtsklasse van een bestelwagen, vermeld in bijlage I bij de voormelde verordening (EG) nr. 715/2007;
5° referentiemassa: de referentiemassa, vermeld in artikel 3, punt 3, van de voormelde verordening (EG) nr. 715/2007;
6° verblijfsregister: de vermelding van het feit dat een minderjarige gedeeltelijk, al dan niet op gelijkmatig verdeelde wijze, verblijft bij de ouder die huisvesting verleent, als vermeld in artikel 1, eerste lid, 31° en 32°, van het koninklijk besluit van 16 juli 1992 tot vaststelling van de informatie die opgenomen wordt in de bevolkingsregisters en in het vreemdelingenregister;
7° klasse I, II, III, A en B: de klasse van de voertuigen van categorie M2 en M3, vermeld in artikel 1 van het koninklijk besluit van 15 maart 1968;
8° hybridevoertuig: een voertuig, aangedreven door een elektrische motor en een verbrandingsmotor.
De emissiestandaarden, vermeld in paragraaf 1, 1° tot en met 3°, zijn opgenomen in de bijlage die bij dit besluit is gevoegd.”.
```

### flemish-lez-amendment-decree-2023-09-22 p-6be11df4baecf4b4f56119f9 (context by lk-8ef552e0-68e2-417e-982f-d0d38536c638)

```text
De gemeenten bevestigen het ingaan van nieuwe voorwaarden vermeld in art.2, 1°, 2° en 3° zoals bepaald in art.3, §2 van het Decreet betreffende lage-emissiezones.
```

### flemish-lez-amendment-decree-2023-09-22 p-a054d158df4241ca25d91d1a (cited by lk-8ef552e0-68e2-417e-982f-d0d38536c638)

```text
Dit besluit treedt in werking 6 maanden na de bekendmaking ervan in het Belgisch Staatsblad.
```

### flemish-lez-amendment-decree-2023-09-22 p-21b3c77baf83c0c2aa412be5 (context by lk-8ef552e0-68e2-417e-982f-d0d38536c638)

```text
De Vlaamse minister, bevoegd voor omgeving, is belast met de uitvoering van dit besluit.
```

### flemish-lez-amendment-decree-2024-04-26 p-4636eb36b2602903b8cccd3a (cited by lk-8ef552e0-68e2-417e-982f-d0d38536c638)

```text
Rechtsgrond
Dit besluit is gebaseerd op:
- het decreet van 27 november 2015 betreffende lage-emissiezones, artikel 4, §1, artikel 5, gewijzigd bij de decreten van 8 juni 2018 en 7 december 2018, artikel 8, vervangen bij het decreet van 3 mei 2019, en artikel 10, gewijzigd bij het decreet van 3 mei 2019.
Vormvereisten
De volgende vormvereisten zijn vervuld:
- De Inspectie van Financiën heeft advies gegeven op 27 maart 2024.
- De Raad van State heeft spoedeisend advies gegeven op 26 april 2024 omdat op 27 april 2024 de wijzigingen aan het LEZ-besluit in werking treden. Om te vermijden dat er boetes uitgeschreven worden aan eigenaars van oldtimers die vanaf 27 april 2024 12 keer per jaar tegen betaling de lage emissiezone kunnen binnenrijden, is een aanpassing van het besluit op korte termijn nodig..
Motivering
Dit besluit is gebaseerd op het volgende motief:
- oldtimers die ouder dan dertig jaar zijn, toelaten in de lage-emissiezones in Vlaanderen.
Initiatiefnemer
Dit besluit wordt voorgesteld door de Vlaamse minister van Justitie en Handhaving, Omgeving, Energie en Toerisme.
Na beraadslaging,
DE VLAAMSE REGERING BESLUIT:
```

### flemish-lez-amendment-decree-2024-04-26 p-ac52739bd3a3f411b4e55eb5 (context by lk-8ef552e0-68e2-417e-982f-d0d38536c638)

```text
Aan artikel 2, §1, 4°, van het besluit van de Vlaamse Regering van 26 februari 2016 betreffende lage-emissiezones, vervangen bij het besluit van de Vlaamse Regering van 22 september 2023, worden een punt m) en n) toegevoegd, die luiden als volgt:
"m) de voertuigen die niet in België ingeschreven zijn die sedert meer dan dertig jaar in gebruik zijn genomen. De toegang geldt voor 5 jaar;
n) de voertuigen ingeschreven in België onder één van de kentekenplaten bedoeld in artikel 4, § 2 van het ministerieel besluit van 23 juli 2001 betreffende de inschrijving van voertuigen, indien ze sedert meer dan dertig jaar in gebruik zijn genomen.".
```

### flemish-lez-government-decree-2025-11-28 p-892dacde8be074035ca6b403 (context by lk-8ef552e0-68e2-417e-982f-d0d38536c638)

```text
Rechtsgronden
Dit besluit is gebaseerd op:
- het decreet van 27 november 2015 betreffende lage-emissiezones, artikel 4, § 1, eerste lid, en § 2, tweede lid.
Vormvereisten
De volgende vormvereisten zijn vervuld:
- De Inspectie van Financiën heeft advies (KS/2025003362) gegeven op 17 september 2025.
- De Raad van State heeft advies 78.245/1 gegeven op 22 oktober 2025.
Motivering
Dit besluit is gebaseerd op de volgende motieven:
- Op basis van de huidige luchtkwaliteitsnormen is in het regeerakkoord opgenomen dat het wettelijk kader niet verder verstrengt dan de voorwaarden die op 1 september 2023 van kracht waren.
- De lokale overheden kunnen zelf bepalen aan welke voertuigen ze een individuele toelating toekennen om af te wijken van de toelatingsvoorwaarden in de LEZ.
Initiatiefnemer
Dit besluit wordt voorgesteld door de Vlaamse minister van Omgeving en Landbouw.
Na beraadslaging,
DE VLAAMSE REGERING BESLUIT:
```

### flemish-lez-government-decree-2025-11-28 p-b6f2c08f8db2b3ab8b7bdbf2 (cited by lk-8ef552e0-68e2-417e-982f-d0d38536c638)

```text
In artikel 2 van het besluit van de Vlaamse Regering van 26 februari 2016 betreffende lage-emissiezones, vervangen bij het besluit van de Vlaamse Regering van 31 maart 2017 en gewijzigd bij de besluiten van de Vlaamse Regering van 6 september 2019, 22 september 2023 en 26 april 2024, wordt paragraaf 1 vervangen door wat volgt:
"§ 1. Ter uitvoering van artikel 4, § 1, van het decreet van 27 november 2015 is de toegang tot een LEZ toegestaan voor de voertuigen die vallen onder een of meer van de volgende categorieën:
1° de motorvoertuigen die niet behoren tot de motorvoertuigen van categorie M, N of T;
2° de motorvoertuigen van de categorie M en N die voldoen aan de volgende voorwaarden:
a) vanaf 1 maart 2016 tot en met 31 december 2019:
1) motorvoertuigen waarvan de dieselmotor ten minste voldoet aan Euronorm IV of 4;
2) motorvoertuigen waarvan de dieselmotor voldoet aan Euronorm III of 3, op voorwaarde dat die voertuigen uitgerust zijn met een roetfilter die de bevoegde instantie heeft gecertificeerd en die minstens 30% van het roet opvangt;
3) motorvoertuigen waarvan de benzine- of aardgasmotor ten minste voldoet aan Euronorm I of 1;
b) vanaf 1 januari 2020:
1) motorvoertuigen waarvan de dieselmotor ten minste voldoet aan Euronorm V of 5;
2) motorvoertuigen waarvan de benzine- of aardgasmotor ten minste voldoet aan Euronorm II of 2;
3° de motorvoertuigen van de categorie T die voldoen aan de volgende voorwaarden:
a) vanaf 1 januari 2016 tot en met 31 december 2019: de motorvoertuigen waarvan de motor ten minste voldoet aan de emissienorm van fase IIIa;
b) vanaf 1 januari 2020: de motorvoertuigen waarvan de motor ten minste voldoet aan de emissienorm van fase IIIb;
4° in afwijking van punt 1°, 2° en 3° zijn al de volgende voertuigen altijd toegelaten:
a) elektrische voertuigen of door waterstof aangedreven voertuigen;
b) de prioritaire voertuigen, vermeld in artikel 37 van de Wegcode;
c) uitzonderlijke voertuigen als vermeld in artikel 3 van het koninklijk besluit van 2 juni 2010 betreffende het wegverkeer van uitzonderlijke voertuigen, die beschikken over een geldige vergunning;
d) de voertuigen van de krijgsmacht;
e) de voertuigen waarvan de titularis van de nummerplaat of een persoon die gedomicilieerd is of in het verblijfsregister opgenomen is op hetzelfde adres als de titularis van de nummerplaat, recht heeft op een verhoogde tegemoetkoming en houder is van de speciale kaart, vermeld in artikel 27.4.3 van de Wegcode. De toegang geldt voor vijf jaar;
```

### flemish-lez-government-decree-2025-11-28 p-a354e8a9fef68c3e5fc882bc (context by lk-8ef552e0-68e2-417e-982f-d0d38536c638)

```text
f) de voertuigen die aangepast zijn voor het vervoer van personen met een handicap of voor het besturen door een persoon met een handicap, waarvoor de bevoegde overheidsinstantie een goedkeuring van de aanpassing van een voertuig heeft afgeleverd, en waarbij de titularis van de nummerplaat of een persoon die gedomicilieerd is of in het verblijfsregister opgenomen is op het adres van de titularis van de nummerplaat, houder is van de speciale kaart, vermeld in artikel 27.4.3 van de Wegcode, of van een daarmee gelijkgesteld document als vermeld in artikel 27.4.1 van de Wegcode. De toegang geldt voor vijf jaar;
g) de voertuigen waarvan de titularis van de nummerplaat of een persoon die gedomicilieerd is op het adres van de titularis van de nummerplaat, geregistreerd is als mantelzorger met sociaal voordeel en waarbij de zorgvrager of de titularis van de nummerplaat gedomicilieerd is in de LEZ. De toegang geldt voor vijf jaar;
h) de voertuigen die voorzien zijn van een automatische schakeling, waarbij de titularis van de nummerplaat of een persoon die gedomicilieerd is op het adres van de titularis van de nummerplaat, houder is van de speciale kaart, vermeld in artikel 27.4.3 van de Wegcode, of van een daarmee gelijkgesteld document als vermeld in artikel 27.4.1 van de Wegcode, en bovendien beschikt over een rijgeschiktheidsattest waarop de code 10.02 vermeld wordt. De toegang geldt voor vijf jaar;
i) de voertuigen die aangepast zijn voor het vervoer van personen met een handicap en die worden ingeschakeld in het kader van de toepassing van het decreet van 21 december 2012 tot compensatie van de openbaredienstverplichting tot het vervoer van personen met een handicap of een ernstig beperkte mobiliteit;
j) de voertuigen die uitgerust zijn met een geïntegreerd systeem dat in of aan het voertuig gemonteerd is en dat bestemd is om te worden gebruikt om de rolstoel samen met de gebruiker in het voertuig te plaatsen, en die geen voertuigen zijn als vermeld in punt e), f), g) of i). De afwijking wordt niet toegekend aan de voertuigen van de categorie M2 en M3 voor klasse A, koetswerkcode CV, klasse I, koetswerkcode CE, CF, CG en CH en klasse II, koetswerkcode CM, CN, CO en CP als vermeld in artikel 1, § 1, van het koninklijk besluit van 15 maart 1968. De toegang geldt voor vijf jaar;
k) mobiele kranen als vermeld in artikel 1, § 2, 74, van het koninklijk besluit van 15 maart 1968;
l) tot en met 31 december 2030: de motorvoertuigen van de categorie T met een vermogen lager dan 130kW;
m) de voertuigen die niet in België ingeschreven zijn die sinds meer dan dertig jaar in gebruik zijn genomen. De toegang geldt voor vijf jaar;
n) de voertuigen die in België ingeschreven zijn onder een van de kentekenplaten, vermeld in artikel 4, § 2, van het ministerieel besluit van 23 juli 2001 betreffende de inschrijving van voertuigen, als ze sinds meer dan dertig jaar in gebruik zijn genomen.
Voor de toepassing van dit besluit worden voertuigen die werken op lpg, aardgas of bio-ethanol, gelijkgesteld met een voertuig met een benzinemotor. Hybridevoertuigen krijgen toegang op basis van hun verbrandingsmotor.".
```

### flemish-lez-government-decree-2025-11-28 p-5eb532cb5c7e17e243841078 (context by lk-8ef552e0-68e2-417e-982f-d0d38536c638)

```text
In artikel 2 van hetzelfde besluit wordt een zesde paragraaf toegevoegd:
"§ 6. Op basis van het voortgangsrapport dat in het kader van het Luchtbeleidsplan wordt opgesteld, zal de Vlaamse Regering, en voor het eerst in 2027, de effecten van de LEZ evalueren. In functie hiervan zal zij een beslissing nemen over, indien nodig, het verstrengen van de toegangsvoorwaarden vermeld in § 1 of, indien mogelijk, het afschaffen van het LEZ-kader.".
```

### flemish-lez-government-decree-2025-11-28 p-b310428ff76e687f962ed399 (cited by lk-8ef552e0-68e2-417e-982f-d0d38536c638)

```text
Dit besluit treedt in werking op 15 december 2025.
```

### flemish-lez-government-decree-2025-11-28 p-5b76479122165e8deabba71e (context by lk-8ef552e0-68e2-417e-982f-d0d38536c638)

```text
De Vlaamse minister, bevoegd voor de omgeving en de natuur, is belast met de uitvoering van dit besluit.
```

### eu-f-gas-regulation-2024-573 p-010a59e2abf22e1aefe376c8 (cited by lk-c7a38e2d-a37b-4ce2-9d81-b6c21f3a0009, lk-d31b7e9f-e31c-46a9-8db7-d31a6f2c0008)

```text
c) gefluoreerde broeikasgassen voor chillers met een nominale capaciteit van maximaal 12 kW, behalve indien dat nodig is om aan veiligheidseisen op het bedrijfsterrein te voldoen;
1 januari 2032
►C3
d) gefluoreerde broeikasgassen met een GWP van 750 of meer, voor chillers met een nominale capaciteit van meer dan 12 kW, behalve indien dat nodig is om aan veiligheidseisen op het bedrijfsterrein te voldoen. ◄
1 januari 2027
STATIONAIRE KLIMAATREGELINGSAPPARATUUR EN STATIONAIRE WARMTEPOMPEN
8) Autonoom opererende klimaatregelingsapparatuur en warmtepompen, met uitzondering van chillers:
a) klimaatregelingsapparatuur met stekkeraansluiting voor gebouwen die door de eindgebruiker van de ene kamer naar de andere kan worden verplaatst en die HFK’s met een GWP van 150 of meer bevat;
1 januari 2020
b) klimaatregelingsapparatuur met stekkeraansluiting voor gebouwen, monoblokklimaatregelingsapparatuur, andere autonoom opererende klimaatregelingsapparatuur en autonoom opererende warmtepompen, met een nominale capaciteit van maximaal 12 kW die gefluoreerde broeikasgassen met een GWP van 150 of meer bevat(ten), behalve indien dat nodig is om aan veiligheidseisen te voldoen. Indien er op grond van veiligheidseisen op het bedrijfsterrein geen gefluoreerde broeikasgassen met een GWP van minder dan 150 kunnen worden gebruikt, bedraagt de GWP-grenswaarde 750;
1 januari 2027
c) klimaatregelingsapparatuur met stekkeraansluiting voor gebouwen, monoblokklimaatregelingsapparatuur, andere autonoom opererende klimaatregelingsapparatuur en autonoom opererende warmtepompen, met een nominale capaciteit van maximaal 12 kW die gefluoreerde broeikasgassen bevat(ten), behalve indien dat nodig is om aan veiligheidseisen te voldoen. Indien er op grond van veiligheidseisen op het bedrijfsterrein geen alternatieven voor gefluoreerde broeikasgassen kunnen worden gebruikt, bedraagt de GWP-grenswaarde 750;
1 januari 2032
d) monoblokklimaatregelings- en andere autonoom opererende klimaatregelingsapparatuur en warmtepompen, met een nominale capaciteit van meer dan 12 kW maar niet meer dan 50 kW die gefluoreerde broeikasgassen met een GWP van 150 of meer bevat(ten), behalve indien dat nodig is om aan veiligheidseisen te voldoen. Indien er op grond van veiligheidseisen op het bedrijfsterrein geen gefluoreerde broeikasgassen met een GWP van minder dan 150 kunnen worden gebruikt, bedraagt de GWP-grenswaarde 750;
1 januari 2027
e) andere autonoom opererende klimaatregelingsapparatuur en warmtepompen die gefluoreerde broeikasgassen met een GWP van 150 of meer bevat(ten), behalve indien dat nodig is om aan veiligheidseisen te voldoen. Indien er op grond van veiligheidseisen op het bedrijfsterrein geen gefluoreerde broeikasgassen met een GWP van minder dan 150 kunnen worden gebruikt, bedraagt de GWP-grenswaarde 750.
1 januari 2030
9) Split-klimaatregelingsapparatuur en warmtepompen (1):
a) Afzonderlijke splitsystemen die minder dan 3 kg van de in bijlage I opgenomen gefluoreerde broeikasgassen bevatten, die in bijlage I opgenomen gefluoreerde broeikasgassen met een GWP van 750 of meer bevatten of nodig hebben voor hun werking;
1 januari 2025
```

### eu-f-gas-regulation-2024-573 p-751c2ba6c5c0a785af812f11 (cited by lk-c7a38e2d-a37b-4ce2-9d81-b6c21f3a0009, lk-d31b7e9f-e31c-46a9-8db7-d31a6f2c0008)

```text
b) Lucht-water-splitsystemen met een nominaal vermogen tot en met 12 kW die gefluoreerde broeikasgassen met een GWP van 150 of meer bevatten of nodig hebben voor hun werking, behalve indien dat nodig is om aan veiligheidseisen op het bedrijfsterrein te voldoen;
1 januari 2027
c) Lucht-lucht-splitsystemen met een nominaal vermogen tot en met 12 kW die gefluoreerde broeikasgassen met een GWP van 150 of meer bevatten of nodig hebben voor hun werking, behalve indien dat nodig is om aan veiligheidseisen op het bedrijfsterrein te voldoen;
1 januari 2029
d) Splitsystemen met een nominaal vermogen tot en met 12 kW die gefluoreerde broeikasgassen bevatten of nodig hebben voor hun werking, behalve indien dat nodig is om aan veiligheidseisen op het bedrijfsterrein te voldoen;
1 januari 2035
e) Splitsystemen met een nominaal vermogen van meer dan 12 kW die gefluoreerde broeikasgassen met een GWP van 750 of meer bevatten of nodig hebben voor hun werking, behalve indien dat nodig is om aan veiligheidseisen op het bedrijfsterrein te voldoen;
1 januari 2029
f) Splitsystemen met een nominaal vermogen van meer dan 12 kW die gefluoreerde broeikasgassen met een GWP van 150 of meer bevatten of nodig hebben voor hun werking, behalve indien dat nodig is om aan veiligheidseisen op het bedrijfsterrein te voldoen.
1 januari 2033
ANDERE PRODUCTEN EN APPARATUUR
10) Niet-ingesloten systemen voor directe verdamping die HFK’s en PFK’s als koelmiddelen bevatten.
4 juli 2007
11) Brandbeveiligingsapparatuur
a) die PFK’s bevat;
4 juli 2007
b) die HFK-23 bevat;
1 januari 2016
c) die andere in bijlage I opgenomen gefluoreerde broeikasgassen bevat of nodig heeft, behalve indien dat nodig is om aan veiligheidseisen op het bedrijfsterrein te voldoen.
1 januari 2025
```

### eu-f-gas-regulation-2024-573 p-140fd374db944886d9764c84 (context by lk-c7a38e2d-a37b-4ce2-9d81-b6c21f3a0009, lk-d31b7e9f-e31c-46a9-8db7-d31a6f2c0008)

```text
12) Vensters voor particuliere woningen die in bijlage I opgenomen gefluoreerde broeikasgassen bevatten.
4 juli 2007
13) Andere vensters die in bijlage I opgenomen gefluoreerde broeikasgassen bevatten.
4 juli 2008
14) Schoeisel dat in bijlage I opgenomen gefluoreerde broeikasgassen bevat.
4 juli 2006
15) Banden die in bijlage I opgenomen gefluoreerde broeikasgassen bevatten.
4 juli 2007
16) Ééncomponentschuimen die in bijlage I opgenomen gefluoreerde broeikasgassen met een GWP van 150 of meer bevatten, behalve indien dat nodig is om aan nationale veiligheidsnormen te voldoen.
4 juli 2008
17) Schuimen:
a) Geëxtrudeerd polystyreenschuim (XPS) dat HFK’s met een GWP van 150 of meer bevatten, behalve indien dat nodig is om aan nationale veiligheidsnormen te voldoen;
1 januari 2020
b) Ander schuim dan geëxtrudeerd polystyreenschuim (XPS) dat HFK’s met een GWP van 150 of meer bevat, behalve indien dat nodig is om aan nationale veiligheidsnormen te voldoen;
1 januari 2023
c) Soorten schuim die gefluoreerde broeikasgassen bevatten, behalve indien dat nodig is om aan veiligheidseisen te voldoen.
1 januari 2033
18) Aerosolen die in de handel worden gebracht om aan het grote publiek voor amusements- of decoratiedoeleinden te worden verkocht, zoals opgenomen in punt 40 van bijlage XVII bij Verordening (EG) nr. 1907/2006, en signaalhoornen die HFK’s met een GWP van 150 of meer bevatten.
4 juli 2009
19) Technische aerosolen:
```

### eu-f-gas-regulation-2024-573 p-914440b6dda2ae9adfd58536 (context by lk-c7a38e2d-a37b-4ce2-9d81-b6c21f3a0009, lk-d31b7e9f-e31c-46a9-8db7-d31a6f2c0008)

```text
Dit artikel belet de lidstaten niet om meer certificerings- en opleidingsprogramma’s in te stellen met betrekking tot andere dan de in lid 1 bedoelde apparatuur en activiteiten.
HOOFDSTUK III
Beperkingen en regulering van het gebruik
```

### eu-f-gas-regulation-2024-573 p-72af2cdf20072e9576b288ef (cited by lk-c7a38e2d-a37b-4ce2-9d81-b6c21f3a0009, lk-d31b7e9f-e31c-46a9-8db7-d31a6f2c0008)

```text
Artikel 11
Beperkingen op het in de handel brengen en de verkoop
1.
Het in de handel brengen van de in bijlage IV vermelde producten, met inbegrip van onderdelen daarvan, en apparatuur, met een vrijstelling voor militaire apparatuur, is met ingang van de in die bijlage vastgestelde datum verboden, waarbij voor zover van toepassing wordt gedifferentieerd naargelang van het type of het aardopwarmingsvermogen van het gas.
In afwijking van de eerste alinea is het in de handel brengen van onderdelen van producten en apparatuur die nodig zijn voor de reparatie en de service van de in bijlage IV vermelde bestaande apparatuur toegestaan, mits de reparatie of de service niet leidt tot:
a)
een verhoging van de capaciteit van het product of de apparatuur;
b)
een toename van de hoeveelheid gefluoreerde broeikasgassen in het product of de apparatuur, of
c)
een verandering in het gebruikte type gefluoreerde broeikasgassen die zou leiden tot een toename van het aardopwarmingsvermogen van het gebruikte gefluoreerde broeikasgas.
Producten en apparatuur, met inbegrip van onderdelen daarvan, die na de in de eerste alinea genoemde datum op onrechtmatige wijze in de handel zijn gebracht, mogen nadien niet meer worden gebruikt, geleverd of aan andere personen beschikbaar worden gesteld binnen de Unie, al dan niet tegen betaling, noch worden uitgevoerd. Wederuitvoer van dergelijke producten en apparatuur is toegestaan wanneer de niet-naleving van deze verordening is vastgesteld vóór het in het vrije verkeer brengen van goederen met het oog op invoer, overeenkomstig de in artikel 23, lid 12, bedoelde maatregelen. Dergelijke producten en apparatuur mogen alleen worden opgeslagen of vervoerd voor latere verwijdering en voor de terugwinning van het gas voorafgaand aan de verwijdering op grond van artikel 8 of voor de wederuitvoer ervan.
De wederuitvoer van producten en apparatuur waarvoor de niet-naleving van deze verordening is vastgesteld voordat zij in het vrije verkeer worden gebracht, is toegestaan. In dergelijke gevallen is artikel 22, lid 3, niet van toepassing.
▼C2
Één jaar na de in bijlage IV genoemde individuele datums wordt de latere levering of het al dan niet tegen betaling beschikbaar stellen aan een andere persoon in de Unie van producten of apparatuur die vóór de in de eerste alinea bedoelde datum legaal in de handel zijn gebracht, alleen toegestaan indien wordt aangetoond dat het product of de apparatuur vóór die datum legaal in de handel is gebracht.
▼B
2.
Het in de eerste alinea van lid 1 bedoelde verbod geldt niet voor apparatuur waarvoor op grond van uit hoofde van Richtlijn 2009/125/EG vastgestelde eisen inzake ecologisch ontwerp is vastgesteld dat de CO2-equivalente emissies tijdens de levenscyclus ervan lager zijn dan die van equivalente apparatuur die aan die desbetreffende eisen inzake ecologisch ontwerp voldoet.
3.
Naast de in punt 1 van bijlage IV opgenomen verboden op het in de handel brengen, is het verboden om niet-navulbare houders voor de in bijlage I en in deel 1 van bijlage II vermelde gefluoreerde broeikasgassen leeg of volledig dan wel gedeeltelijk gevuld al dan niet tegen betaling in te voeren, verder te leveren of aan andere personen beschikbaar te stellen binnen de Unie, te gebruiken of uit te voeren. Dergelijke houders mogen alleen worden opgeslagen of vervoerd om vervolgens te worden verwijderd. Dit lid geldt niet voor houders van gefluoreerde broeikasgassen voor analytische of laboratoriumtoepassingen.
```

### eu-f-gas-regulation-2024-573 p-d86417ec4d5d718aa243d0c4 (cited by lk-c7a38e2d-a37b-4ce2-9d81-b6c21f3a0009, lk-d31b7e9f-e31c-46a9-8db7-d31a6f2c0008)

```text
De eerste alinea geldt voor niet-navulbare houders, namelijk:
a)
houders die niet kunnen worden bijgevuld zonder daartoe te worden aangepast (niet-navulbaar), en
b)
houders die bijgevuld zouden kunnen worden, maar die worden ingevoerd of in de handel worden gebracht zonder dat erin is voorzien dat die voor navulling worden teruggezonden.
4.
Ondernemingen die navulbare houders voor gefluoreerde broeikasgassen in de handel brengen, leggen een conformiteitsverklaring over, met inbegrip van bewijs waaruit blijkt dat er bindende regelingen zijn ingevoerd voor het terugzenden van die houders met het oog op navulling, waarbij met name de relevante actoren worden geïdentificeerd, met vermelding van hun verplichtingen en de desbetreffende logistieke regelingen. Die regelingen worden bindend gemaakt voor de distributeurs van de navulbare houders voor gefluoreerde broeikasgassen aan eindgebruikers.
De in de eerste alinea bedoelde ondernemingen bewaren de conformiteitsverklaring gedurende een periode van ten minste vijf jaar vanaf het in de handel brengen van de navulbare houders voor gefluoreerde broeikasgassen en stellen die verklaring op verzoek ter beschikking van de bevoegde autoriteit van de betrokken lidstaat of van de Commissie. De leveranciers van navulbare houders voor gefluoreerde broeikasgassen aan eindgebruikers bewaren gedurende een periode van ten minste vijf jaar vanaf levering aan de eindgebruiker bewijs van naleving van de in de eerste alinea bedoelde bindende regelingen, en stellen dat bewijs op verzoek ter beschikking van de bevoegde autoriteit van de betrokken lidstaat of van de Commissie.
De Commissie kan door middel van uitvoeringshandelingen de vereisten vaststellen voor het opnemen van de elementen die essentieel zijn voor de in de eerste alinea van dit lid bedoelde bindende regelingen in de conformiteitsverklaring. Die uitvoeringshandelingen worden vastgesteld volgens de in artikel 34, lid 2, bedoelde onderzoeksprocedure.
5.
Op grond van een onderbouwd verzoek van een bevoegde autoriteit van een lidstaat en rekening houdend met de doelstellingen van deze verordening kan de Commissie, bij wijze van uitzondering, door middel van uitvoeringshandelingen, een vrijstelling van maximaal vier jaar toestaan teneinde het in de handel brengen mogelijk te maken van de in de lijst van bijlage IV vermelde producten en apparatuur, of, in afwijking van artikel 13, lid 9, teneinde het in bedrijf stellen mogelijk te maken van nieuwe of uitgebreide elektrische schakelinrichtingen, met inbegrip van onderdelen daarvan, die gefluoreerde broeikasgassen bevatten of nodig hebben voor hun werking, indien is aangetoond dat:
a)
voor een specifiek product of een specifieke apparatuur, of voor een specifieke categorie producten of apparatuur, alternatieven niet beschikbaar zijn of om technische of veiligheidsredenen niet kunnen worden gebruikt, of
b)
indien het gebruik van technisch uitvoerbare en veilige alternatieven buitensporige kosten met zich mee zou brengen.
Die uitvoeringshandelingen worden vastgesteld volgens de in artikel 34, lid 2, bedoelde onderzoeksprocedure.
6.
Alleen natuurlijke personen die houder zijn van een uit hoofde van artikel 10, lid 1, eerste alinea, punt a), vereist certificaat, of ondernemingen die natuurlijke personen in dienst hebben die houder zijn van een uit hoofde van artikel 10, lid 1, eerste alinea, punt a), vereist certificaat of een uit hoofde van artikel 10, lid 1, tweede alinea, vereist opleidingsattest, mogen de in bijlage I of in deel 1 van bijlage II vermelde gefluoreerde broeikasgassen aankopen voor het verrichten van de installatie, het onderhoud, de service, of de reparatie van apparatuur die dergelijke gassen bevat of nodig heeft voor haar werking, zoals bedoeld in artikel 5, lid 2, punten a) tot en met f), en in artikel 5, lid 3, punten a) en b), en zoals bestreken door artikel 10, lid 1, tweede alinea. Die gassen worden door verkopers uitsluitend verkocht of voor verkoop aangeboden, direct of indirect, aan de in dit lid bedoelde ondernemingen.
Dit lid belet niet dat niet-gecertificeerde ondernemingen die de in de eerste alinea bedoelde activiteiten niet verrichten, de in bijlage I en in deel 1 van bijlage II genoemde gefluoreerde broeikasgassen inzamelen, vervoeren of afleveren.
7.
```

### eu-f-gas-regulation-2024-573 p-e7c29188ad0368c69169cf2c (context by lk-c7a38e2d-a37b-4ce2-9d81-b6c21f3a0009, lk-d31b7e9f-e31c-46a9-8db7-d31a6f2c0008)

```text
Niet-hermetisch gesloten, met in bijlage I en in deel 1 van bijlage II vermelde gefluoreerde broeikasgassen gevulde apparatuur mag uitsluitend aan een eindgebruiker worden verkocht indien wordt aangetoond dat de installatie wordt verricht door een overeenkomstig artikel 10 gecertificeerde onderneming.
8.
Alleen ondernemingen met een vestiging binnen de Unie, of die een enige vertegenwoordiger met een vestiging binnen de Unie hebben aangewezen die de volledige verantwoordelijkheid voor de naleving van deze verordening op zich neemt, mogen gefluoreerde broeikasgassen in bulk in de handel brengen en verder leveren. De enige vertegenwoordiger kan de vertegenwoordiger zijn die is aangewezen op grond van artikel 8 van Verordening (EG) nr. 1907/2006.
```

### eu-f-gas-regulation-2024-573 p-5f7515f155a04f1275352373 (context by lk-c7a38e2d-a37b-4ce2-9d81-b6c21f3a0009, lk-d31b7e9f-e31c-46a9-8db7-d31a6f2c0008)

```text
Artikel 12
Etikettering en product- en apparatuurinformatie
1.
▼C2
Producten en apparatuur die gefluoreerde broeikasgassen bevatten of nodig hebben voor hun werking, worden alleen in de handel gebracht, verder geleverd of aangeboden aan andere personen als zij voorzien zijn van een etiket. Dat geldt voor:
▼B
a)
koelingapparatuur;
b)
klimaatregelingsapparatuur;
c)
warmtepompen;
d)
brandbeveiligingsapparatuur;
e)
elektrische schakelinrichtingen;
f)
spuitbussen die gefluoreerde broeikasgassen bevatten, met inbegrip van doseerinhalatoren;
g)
alle houders van gefluoreerde broeikasgassen;
```

### eu-f-gas-regulation-2024-573 p-2ac496983029ac0ca5674d0f (cited by lk-c7a38e2d-a37b-4ce2-9d81-b6c21f3a0009, lk-d31b7e9f-e31c-46a9-8db7-d31a6f2c0008)

```text
h)
oplosmiddelen op basis van gefluoreerde broeikasgassen, of
i)
organische rankinecycli.
2.
De producten of apparatuur waarvoor een vrijstelling geldt zoals bedoeld in artikel 11, lid 5, evenals de producten of apparatuur die in deel 1 van bijlage I vermelde gefluoreerde broeikasgassen bevatten waarvoor een vrijstelling geldt zoals bedoeld in artikel 16, lid 4, worden dienovereenkomstig geëtiketteerd, met vermelding van de einddatum van de vrijstelling, en er wordt op vermeld dat die producten of apparatuur uitsluitend mogen worden gebruikt voor het doel waarvoor een vrijstelling uit hoofde van dat artikel is verleend.
3.
Op het op grond van lid 1 vereiste etiket wordt:
a)
vermeld dat het product of de apparatuur gefluoreerde broeikasgassen bevat of nodig heeft voor zijn of haar werking;
b)
de door de industrie aanvaarde benaming van de betreffende gefluoreerde broeikasgassen aangegeven of, bij gebreke van een dergelijke benaming, de chemische naam;
c)
met ingang van 1 januari 2017 aangegeven hoeveel gefluoreerde broeikasgassen het product of de apparatuur bevat, uitgedrukt in gewicht en CO2-equivalent, of voor hoeveel gefluoreerde broeikasgassen de apparatuur is ontworpen, en het aardopwarmingsvermogen van dergelijke gassen.
Op het etiket wordt, voor zover van toepassing, vermeld:
a)
dat de gefluoreerde broeikasgassen zich in hermetisch gesloten apparatuur bevinden;
b)
dat het geteste lekkagepercentage voor elektrische schakelinrichtingen minder dan 0,1 % per jaar volgens de technische specificatie van de fabrikant bedraagt.
Wanneer producten of apparatuur zijn omgebouwd en de gefluoreerde broeikasgassen zijn gewijzigd, worden die producten of apparatuur opnieuw geëtiketteerd met bijgewerkte informatie zoals bedoeld in dit lid.
```

### eu-f-gas-regulation-2024-573 p-c435cb474bc7423307c85687 (context by lk-c7a38e2d-a37b-4ce2-9d81-b6c21f3a0009, lk-d31b7e9f-e31c-46a9-8db7-d31a6f2c0008)

```text
4.
Het op grond van lid 1 vereiste etiket is duidelijk leesbaar en onuitwisbaar, en is aangebracht:
a)
nabij de service-aansluitingen voor het vullen of terugwinnen van het gefluoreerde broeikasgas, of
b)
op het gedeelte van het product of de apparatuur dat het gefluoreerde broeikasgas bevat.
Het etiket is gesteld in de officiële talen van de lidstaat waarin het product of de apparatuur in de handel wordt gebracht, wordt aangeboden of wordt geleverd.
5.
Schuimen en vooraf gemengde polyolen die in de bijlagen I en II vermelde gefluoreerde broeikasgassen bevatten, mogen niet in de handel worden gebracht, worden aangeboden of worden geleverd, tenzij de gefluoreerde broeikasgassen zijn aangegeven op een etiket waarop de door de industrie aanvaarde benaming of, bij gebreke van een dergelijke benaming, de chemische naam is vermeld. Op het etiket is duidelijk aangegeven dat het schuim of vooraf gemengde polyol gefluoreerde broeikasgassen bevat. Bij schuimpanelen en gelamineerde platen wordt die informatie duidelijk en onuitwisbaar op de panelen of platen vermeld.
6.
Indien relevant worden nagevulde houders die gefluoreerde broeikasgassen bevatten opnieuw geëtiketteerd met bijgewerkte informatie zoals bedoeld in de eerste alinea van lid 3.
7.
Houders die de in de bijlagen I en II vermelde geregenereerde of gerecyclede gefluoreerde broeikasgassen bevatten, worden voorzien van een etiket waarop is vermeld dat de stof is geregenereerd of gerecycled. In het geval van regeneratie wordt informatie over het nummer van de partij en de naam en het adres van de regeneratie-inrichting in de Unie vermeld.
8.
Houders die voor vernietiging in de handel gebrachte, aangeboden of geleverde en in bijlage I vermelde gefluoreerde broeikasgassen bevatten, worden voorzien van een etiket waarop is vermeld dat de inhoud van de houder uitsluitend bestemd is voor vernietiging.
9.
Houders die voor rechtstreekse uitvoer bedoelde en in bijlage I vermelde gefluoreerde broeikasgassen bevatten, worden voorzien van een etiket waarop is vermeld dat de inhoud van de houder uitsluitend bestemd is voor rechtstreekse uitvoer.
10.
Houders die voor gebruik in militaire apparatuur in de handel gebrachte, aangeboden of geleverde en in bijlage I vermelde gefluoreerde broeikasgassen bevatten, worden voorzien van een etiket waarop is vermeld dat de inhoud van de houder uitsluitend voor dat doel mag worden gebruikt.
11.
```

### eu-f-gas-regulation-2024-573 p-2f0fca0f4b54f5ff5442746b (cited by lk-c7a38e2d-a37b-4ce2-9d81-b6c21f3a0009, lk-d31b7e9f-e31c-46a9-8db7-d31a6f2c0008)

```text
Houders die de in de bijlagen I en II vermelde gefluoreerde broeikasgassen die in de handel worden gebracht bevatten, worden aangeboden of worden geleverd voor het etsen van halfgeleidermateriaal of het reinigen van kamers voor chemische dampafzetting in de sector fabricage van halfgeleiders moeten worden voorzien van een etiket waarop is vermeld dat de inhoud van de houder uitsluitend voor dat doel mag worden gebruikt.
12.
Houders die voor gebruik als grondstof in de handel gebrachte, aangeboden of geleverde en in bijlage I vermelde gefluoreerde broeikasgassen bevatten, worden voorzien van een etiket waarop is vermeld dat de inhoud van de houder uitsluitend als grondstof mag worden gebruikt.
13.
Houders die voor de vervaardiging van doseerinhalatoren voor de toediening van farmaceutische ingrediënten in de handel gebrachte, aangeboden of geleverde en in deel 1 van bijlage I vermelde gefluoreerde broeikasgassen bevatten, worden voorzien van een etiket waarop is vermeld dat de inhoud van de houder uitsluitend voor dat doel mag worden gebruikt.
▼C1
14.
In het geval van houders die in deel 1 van bijlage I vermelde gefluoreerde broeikasgassen bevatten, bevat het in de leden 8 tot en met 12 bedoelde etiket de vermelding “vrijgesteld van quota uit hoofde van Verordening (EU) 2024/573 van het Europees Parlement en de Raad”.
▼B
Indien de in de eerste alinea van dit lid en in de leden 8 tot en met 12 bedoelde etiketteringsvoorschriften niet van toepassing zijn, zijn de fluorkoolwaterstoffen onderworpen aan de quotumvoorschriften op grond van artikel 16, lid 1.
15.
In de gevallen bedoeld in punt 2, b), punt 4, punt 5, c), punt 7, b), c) en d), punt 8, b) tot en met e), punt 9, b) tot en met f), punt 11, c), punt 16, punt 17, a), b) en c), en punt 19, a) en b), van bijlage IV, moet op het etiket van het product of de apparatuur worden vermeld dat het alleen mag worden gebruikt indien dat volgens de veiligheidseisen of nationale veiligheidsnormen, naargelang het geval, vereist is. Die veiligheidseisen of nationale veiligheidsnormen worden op het etiket vermeld. In de in de punten 19 en 21 van bijlage IV bedoelde gevallen moet op het etiket van het product of de apparatuur worden vermeld dat het product of de apparatuur alleen mag worden gebruikt indien dat volgens de op het etiket aangegeven medische toepassing vereist is.
16.
De in de leden 3 en 5 bedoelde informatie wordt opgenomen in de handleidingen van de betrokken producten en apparatuur.
Bij producten en apparatuur die de in de bijlagen I en II opgenomen gefluoreerde broeikasgassen bevatten met een aardopwarmingsvermogen van 150 of meer, wordt die informatie ook in beschrijvingen voor reclamedoeleinden opgenomen.
17.
De Commissie kan door middel van uitvoeringshandelingen de vorm van de in lid 1 en de leden 4 tot en met 15 van dit artikel bedoelde etiketten bepalen. Die uitvoeringshandelingen worden vastgesteld volgens de in artikel 34, lid 2, bedoelde onderzoeksprocedure.
18.
De Commissie is bevoegd om overeenkomstig artikel 32 gedelegeerde handelingen vast te stellen tot wijziging van de in de leden 4 tot en met 15 van dit artikel vastgestelde etiketteringsvoorschriften, indien zulks passend is in het licht van de commerciële of technologische ontwikkeling.
```

### eu-f-gas-regulation-2024-573 p-56118404186f6e72f43aa26b (context by lk-c7a38e2d-a37b-4ce2-9d81-b6c21f3a0009, lk-d31b7e9f-e31c-46a9-8db7-d31a6f2c0008)

```text
Artikel 13
Regulering van het gebruik
1.
Het gebruik van SF6 bij het spuitgieten van magnesium en bij de recycling van spuit-gietlegeringen van magnesium is verboden.
2.
Het gebruik van SF6 voor het vullen van autobanden is verboden.
3.
Het gebruik van gefluoreerde broeikasgassen met een aardopwarmingsvermogen van 2 500 of meer voor het onderhoud of de service van koelingapparatuur met een hoeveelheid koelmiddelvulling van 40 ton CO2-equivalent of meer is verboden. Het gebruik van gefluoreerde broeikasgassen met een aardopwarmingsvermogen van 2 500 of meer voor het onderhoud of de service van koelingapparatuur is met ingang van 1 januari 2025 verboden.
De in de eerste alinea bedoelde verboden gelden niet voor militaire apparatuur of apparatuur die bedoeld is voor toepassingen die ontworpen zijn om producten te koelen tot temperaturen onder - 50 °C.
Tot 1 januari 2030 zijn de in de eerste alinea bedoelde verboden niet van toepassing op de volgende categorieën gefluoreerde broeikasgassen:
a)
in bijlage I vermelde geregenereerde gefluoreerde broeikasgassen met een aardopwarmingsvermogen van 2 500 of meer die worden gebruikt voor het onderhoud of de service van bestaande koelingapparatuur, mits houders van die gassen overeenkomstig artikel 12, lid 7, zijn geëtiketteerd;
b)
in bijlage I vermelde gerecyclede gefluoreerde broeikasgassen met een aardopwarmingsvermogen van 2 500 of meer die worden gebruikt voor het onderhoud of de service van koelingapparatuur, mits zij uit dergelijke apparatuur zijn teruggewonnen; dergelijke gerecyclede gassen mogen alleen worden gebruikt door de onderneming die de terugwinning ervan heeft uitgevoerd in het kader van het onderhoud of de service, of door de onderneming waarvoor de terugwinning is uitgevoerd in het kader van het onderhoud of de service.
De in de eerste alinea bedoelde verboden zijn niet van toepassing op koelingapparatuur waarvoor een vrijstelling is toegekend overeenkomstig artikel 11, lid 5.
4.
Het gebruik van in bijlage I vermelde gefluoreerde broeikasgassen met een aardopwarmingsvermogen van 2 500 of meer voor het onderhoud of de service van klimaatregelingsapparatuur en warmtepompen is met ingang van 1 januari 2026 verboden.
Tot 1 januari 2032 is het in de eerste alinea bedoelde verbod niet van toepassing op de volgende categorieën gefluoreerde broeikasgassen:
a)
in bijlage I vermelde geregenereerde gefluoreerde broeikasgassen met een aardopwarmingsvermogen van 2 500 of meer die worden gebruikt voor het onderhoud of de service van bestaande klimaatregelingsapparatuur en warmtepompen, mits de houders die die gassen bevatten overeenkomstig artikel 12, lid 7, zijn geëtiketteerd;
```

### eu-f-gas-regulation-2024-573 p-4950824e32a38882a68b9c0c (context by lk-c7a38e2d-a37b-4ce2-9d81-b6c21f3a0009, lk-d31b7e9f-e31c-46a9-8db7-d31a6f2c0008)

```text
Artikel 2
Toepassingsgebied
Deze verordening is van toepassing op:
a)
de in de bijlagen I, II en III vermelde gefluoreerde broeikasgassen, afzonderlijk of in een mengsel, en
b)
producten en apparatuur, en onderdelen daarvan, die gefluoreerde broeikasgassen bevatten of nodig hebben voor hun werking.
```

### eu-f-gas-regulation-2024-573 p-746bc4119f4312cbc71dfbb0 (cited by lk-c7a38e2d-a37b-4ce2-9d81-b6c21f3a0009, lk-d31b7e9f-e31c-46a9-8db7-d31a6f2c0008)

```text
Artikel 3
Definities
Voor de toepassing van deze verordening wordt verstaan onder:
1)
“aardopwarmingsvermogen” (global warming potential) of “GWP”: het klimaatopwarmingsvermogen van een broeikasgas in verhouding tot dat van koolstofdioxide (“CO2”), berekend in termen van het aardopwarmingsvermogen in een periode van 100 jaar, tenzij anders aangegeven, van één kilogram van een broeikasgas in verhouding tot één kilogram CO2, als opgenomen in de bijlagen I, II, III en VI of, voor mengsels, berekend overeenkomstig bijlage VI;
2)
“mengsel”: een stof die uit twee of meer stoffen is samengesteld, waarvan er ten minste één stof van de lijst van bijlage I, II of III is;
3)
“ton CO2-equivalent”: een hoeveelheid broeikasgassen uitgedrukt als het product van het gewicht van de broeikasgassen in metrische ton en het aardopwarmingsvermogen ervan;
4)
“fluorkoolwaterstoffen” of “HFK’s”: de in deel 1 van bijlage I opgenomen stoffen of mengsels die een dergelijke stof bevatten;
5)
“exploitant”: de onderneming die de feitelijke macht over het technisch functioneren van de onder deze verordening vallende producten, apparatuur of inrichtingen uitoefent, of de eigenaar die door een lidstaat is aangewezen als zijnde verantwoordelijk voor de verplichtingen van de exploitant in specifieke gevallen;
6)
“in de handel brengen”: de vrijgave door de douane voor vrij verkeer in de Unie of het voor het eerst in de Unie, al dan niet tegen betaling, leveren of beschikbaar stellen aan een andere persoon, of het gebruik van geproduceerde stoffen of van vervaardigde producten of apparatuur, voor eigen gebruik;
7)
“invoer”: het binnenbrengen van stoffen, producten en apparatuur in het douanegebied van de Unie, voor zover het gebied onder het geratificeerde Protocol van Montreal van 1987 betreffende stoffen die de ozonlaag afbreken (het “protocol”) valt, met inbegrip van tijdelijke opslag en de douaneprocedures zoals bedoeld in de artikelen 201 en 210 van Verordening (EU) nr. 952/2013;
8)
“uitvoer”: het uitgaan van stoffen, producten en apparatuur uit het douanegebied van de Unie, voor zover het gebied onder het geratificeerde protocol valt;
9)
```

### eu-f-gas-regulation-2024-573 p-b417e7a7994f83a2f9fc73a9 (context by lk-c7a38e2d-a37b-4ce2-9d81-b6c21f3a0009, lk-d31b7e9f-e31c-46a9-8db7-d31a6f2c0008)

```text
“hermetisch gesloten apparatuur”: apparatuur waarvan alle onderdelen die gefluoreerde broeikasgassen bevatten, zijn afgedicht tijdens het vervaardigingsproces op de bedrijfsterreinen van de fabrikant door lassen, solderen of een soortgelijke permanente verbinding, met inbegrip van afgeschermde kleppen of afgeschermde service-aansluitingen, die reparatie of verwijdering op adequate wijze mogelijk maken, en waarvan de verbindingspunten in het gesloten systeem een geteste lekkage van minder dan 3 g per jaar hebben onder een druk van minstens een vierde van de maximaal toegestane druk;
10)
“houder”: een recipiënt die in de eerste plaats is ontworpen voor het vervoer of de opslag van gefluoreerde broeikasgassen;
11)
“terugwinning”: het verzamelen en opslaan van gefluoreerde broeikasgassen uit houders, producten en apparatuur tijdens het onderhoud of de service of voorafgaand aan de verwijdering van de houders, producten of apparatuur;
12)
“recycling”: het hergebruik van een teruggewonnen gefluoreerd broeikasgas na een eenvoudig reinigingsproces, waaronder filteren en drogen;
13)
“regeneratie”: de opwerking van een teruggewonnen gefluoreerd broeikasgas zodat dat gas, gelet op het beoogde gebruik, aan een vergelijkbare prestatienorm voldoet als een nieuw geproduceerde stof, in regeneratie-installaties met een vergunning die over de passende apparatuur en procedures beschikken om de regeneratie van dergelijke stoffen mogelijk te maken en die het vereiste kwaliteitsniveau kunnen beoordelen en attesteren;
14)
“vernietiging”: het proces waarbij een gefluoreerd broeikasgas permanent en zo volledig mogelijk wordt omgezet of ontleed in één of meer stabiele stoffen die geen gefluoreerde broeikasgassen zijn;
15)
“buitengebruikstelling”: het permanent buiten werking of gebruik stellen van een product dat of apparatuur die gefluoreerde broeikasgassen bevat, met inbegrip van het definitieve stilleggen van een installatie;
16)
“reparatie”: het herstel van beschadigde of lekkende producten of apparatuur die gefluoreerde broeikasgassen bevatten of nodig hebben voor hun werking, en waarvan een onderdeel zulke gassen bevat dan wel daartoe ontworpen is;
17)
“installatie”: het proces van samenvoegen van twee of meer delen van apparatuur of circuits die gefluoreerde broeikasgassen bevatten of daartoe ontworpen zijn, teneinde een systeem te monteren op de plaats waar het zal worden geëxploiteerd, waarbij gastransporterende geleiders van een systeem worden samengevoegd om een circuit te voltooien, ongeacht of het systeem na montage moet worden gevuld of niet;
18)
“onderhoud of service”: alle activiteiten, met uitsluiting van terugwinning overeenkomstig artikel 8 en controles op lekken overeenkomstig artikel 4 en artikel 10, lid 1, punt b), eerste alinea, waarbij de circuits of andere subdelen die gefluoreerde broeikasgassen bevatten of daartoe ontworpen zijn, worden geopend, gefluoreerde broeikasgassen aan het systeem worden toegevoegd, één of meer onderdelen van het circuit of de apparatuur worden verwijderd, twee of meer onderdelen van het circuit of de apparatuur opnieuw gemonteerd worden, alsook lekkages worden gerepareerd, of waarbij gefluoreerd broeikasgas wordt toegevoegd;
19)
```

### eu-f-gas-regulation-2024-573 p-94a5840cd3e622a298e83846 (context by lk-c7a38e2d-a37b-4ce2-9d81-b6c21f3a0009, lk-d31b7e9f-e31c-46a9-8db7-d31a6f2c0008)

```text
“commercieel gebruik”: gebruik voor het opslaan, uitstallen of de distributie van producten in de detailhandel en catering die te koop zijn voor eindgebruikers;
30)
“brandbeveiligingsapparatuur”: de apparatuur en de systemen die worden gebruikt bij brandbeveiligings- en brandblustoepassingen; dat omvat brandblussers;
31)
“organische rankinecyclus”: cyclus die condenseerbare stoffen bevat, waarbij warmte van een warmtebron wordt omgezet in kracht om elektrische of mechanische energie op te wekken;
32)
“militaire apparatuur”: voor specifiek militaire doeleinden bedoelde wapens, munitie en materieel die nodig zijn voor de bescherming van de wezenlijke veiligheidsbelangen van de lidstaten;
33)
“elektrische schakelinrichtingen”: schakeltoestellen en de combinatie van dergelijke toestellen, met de bijbehorende controle-, meet-, beschermings- en reguleringsapparatuur, en samenstellingen van dergelijke toestellen en apparatuur met de bijbehorende koppelingen, accessoires, behuizingen en ondersteunende structuren, die bedoeld zijn voor gebruik in verband met het opwekken, het overbrengen, de distributie en omzetting van elektrische energie;
34)
“koelsysteem met centraal opgestelde compressoren”: systeem met twee of meer parallel werkende compressoren, die op een of meer gemeenschappelijke condensors en op een aantal koeltoestellen zoals vriestoonkasten, vrieskasten en diepvriezers, of gekoelde opslagruimten, zijn aangesloten;
35)
“primair koelmiddelcircuit van cascadesystemen”: het primair circuit van een indirect middentemperatuursysteem waarbij een combinatie van twee of meer afzonderlijke koelmiddelcircuits in serie verbonden zijn zodat het bovenste systeem de condensorwarmte van het onderste systeem absorbeert;
36)
“gebruik”: met betrekking tot gefluoreerde broeikasgassen, het gebruikmaken van die stoffen bij de productie, het onderhoud of de service, inclusief de navulling, van producten en apparatuur, of bij andere in deze verordening bedoelde activiteiten en processen;
37)
“vestiging binnen de Unie”: met betrekking tot een natuurlijke persoon, dat die persoon zijn of haar gewone verblijfplaats in de Unie heeft, en met betrekking tot een rechtspersoon, dat die in de Unie een vaste inrichting heeft zoals bedoeld in artikel 5, punt 32), van Verordening (EU) nr. 952/2013;
38)
“autonoom opererend”: een volledig in de fabriek gemaakt systeem dat in een passend geraamte of in een passende behuizing zit, in één geheel of in twee of meer delen wordt gefabriceerd en vervoerd, mogelijk afsluitkleppen bevat en waaraan ter plekke geen onderdelen die gas bevatten worden aangesloten;
39)
```

### eu-f-gas-regulation-2024-573 p-bfdb7b5ee6d9eb4e26422b59 (cited by lk-c7a38e2d-a37b-4ce2-9d81-b6c21f3a0009, lk-d31b7e9f-e31c-46a9-8db7-d31a6f2c0008)

```text
“splitsysteem”: een systeem dat is opgebouwd uit een aantal eenheden van koelmiddelleidingen die een afzonderlijk maar onderling verbonden eenheid vormen, waarbij onderdelen van het koelcircuit op de plaats van gebruik moeten worden geïnstalleerd en aangesloten;
40)
“klimaatregeling”: het proces waarbij lucht wordt behandeld om aan de eisen van een ruimte te voldoen door middel van de regeling van luchttemperatuur, -vochtigheid, -reinheid of -verdeling;
41)
“warmtepomp”: apparatuur die omgevingswarmte en/of restwarmte uit lucht-, water- of bodembronnen gebruikt om warmte of koelte te produceren, op basis van een of meerdere onderling verbonden onderdelen die een gesloten koelcircuit vormen waar een koelmiddel doorheen stroomt om warmte te onttrekken en vrij te geven;
42)
“veiligheidseisen”: voorschriften inzake de veiligheid van het gebruik van gefluoreerde broeikasgassen en natuurlijke koelmiddelen of producten en apparatuur die die stoffen bevatten of nodig hebben, waarbij het gebruik van bepaalde gefluoreerde broeikasgassen of alternatieven daarvoor wordt verboden, onder meer wanneer een product dat of apparatuur die die stoffen bevat zich op een specifieke plaats van beoogd gebruik bevindt vanwege locatie- en toepassingsspecifieke kenmerken die zijn vastgesteld in:
a)
het recht van de Unie of het nationale recht, of
b)
een niet-juridisch bindende handeling met technische documentatie of normen die moeten worden toegepast om de veiligheid op de specifieke locatie te waarborgen, op voorwaarde dat die in overeenstemming zijn met het toepasselijke Unie- of nationale recht;
43)
“koeling”: het proces waarbij de temperatuur van een product, stof, systeem of ander voorwerp wordt gehandhaafd of verlaagd;
44)
“chiller”: een afzonderlijk systeem met als voornaamste functie het koelen van een warmtegeleidende vloeistof (zoals water, glycol, pekel of CO2) voor koelings-, proces-, bewaar- of comfortdoeleinden;
45)
“schuimpaneel”: een structuur bestaande uit lagen die een schuim en een aan één of beide zijden gehecht onbuigzaam materiaal, zoals hout of metaal, bevat;
46)
“gelamineerde plaat”: een schuimplaat die is bedekt met een dunne laag van een buigzaam materiaal, zoals kunststof.
HOOFDSTUK II
```

### eu-f-gas-regulation-2024-573 p-148573fc74f6737e62e4608b (context by lk-c7a38e2d-a37b-4ce2-9d81-b6c21f3a0009, lk-d31b7e9f-e31c-46a9-8db7-d31a6f2c0008)

```text
Insluiting
```

### eu-f-gas-regulation-2024-573 p-e8c5f27562e6df05f06534a0 (context by lk-c7a38e2d-a37b-4ce2-9d81-b6c21f3a0009, lk-d31b7e9f-e31c-46a9-8db7-d31a6f2c0008)

```text
1 januari 2022
c) die andere gefluoreerde broeikasgassen met een GWP van 150 of meer bevatten.
1 januari 2025
4) Alle autonoom opererende koelingapparatuur, met uitzondering van chillers, die gefluoreerde broeikasgassen bevat met een GWP van 150 of meer, behalve indien dat nodig is om aan veiligheidseisen op het bedrijfsterrein te voldoen.
1 januari 2025
5) Koelingapparatuur, met uitzondering van chillers en apparatuur zoals bedoeld in de punten 4 en 6, die het volgende bevatten of die voor hun werking het volgende nodig hebben:
a) HFK’s met een GWP van 2 500 of meer, met uitzondering van apparatuur die bedoeld is voor toepassingen die bestemd zijn om producten te koelen tot temperaturen onder – 50 °C;
1 januari 2020
b) gefluoreerde broeikasgassen met een GWP van 2 500 of meer, met uitzondering van apparatuur die bedoeld is voor toepassingen die bestemd zijn om producten te koelen tot temperaturen onder – 50 °C;
1 januari 2025
c) gefluoreerde broeikasgassen met een GWP van 150 of meer, behalve indien dat nodig is om aan veiligheidseisen op het bedrijfsterrein te voldoen.
1 januari 2030
6) Koelingsystemen met centraal opgestelde compressoren voor commercieel gebruik met een nominale capaciteit van 40 kW of meer, die in bijlage I opgenomen gefluoreerde broeikasgassen met een GWP van 150 of meer bevatten of nodig hebben voor hun werking, met uitzondering van een primair koelmiddelcircuit van cascadesystemen waarin gefluoreerde broeikasgassen met een GWP van minder dan 1 500 mogen worden gebruikt.
1 januari 2022
STATIONAIRE CHILLERS
7) Chillers die het volgende bevatten of nodig hebben voor hun werking:
a) HFK’s met een GWP van 2 500 of meer, met uitzondering van apparatuur die bedoeld is voor toepassingen die bestemd zijn om producten te koelen tot temperaturen onder – 50 °C;
1 januari 2020
b) gefluoreerde broeikasgassen met een GWP van 150 of meer, voor chillers met een nominale capaciteit van maximaal 12 kW, behalve indien dat nodig is om aan veiligheidseisen op het bedrijfsterrein te voldoen;
1 januari 2027
```

### eu-f-gas-regulation-2024-573 p-a78c1685ac2239c6e6427d12 (cited by lk-c7a38e2d-a37b-4ce2-9d81-b6c21f3a0009, lk-d31b7e9f-e31c-46a9-8db7-d31a6f2c0008)

```text
a) die HFK’s bevatten met een GWP van 150 of meer, behalve indien dat nodig is om aan nationale veiligheidsnormen te voldoen of indien die voor medische toepassingen worden gebruikt;
1 januari 2018
b) die gefluoreerde broeikasgassen bevatten, behalve indien dat nodig is om aan veiligheidseisen te voldoen of indien die voor medische toepassingen worden gebruikt.
1 januari 2030
20) Producten voor persoonlijke verzorging (bijv. mousse, crèmes, schuim, vloeistoffen of sprays) die gefluoreerde broeikasgassen bevatten.
1 januari 2025
21) Apparatuur voor het koelen van de huid die gefluoreerde broeikasgassen met een GWP van 150 of meer bevat of nodig heeft voor haar werking, behalve indien die voor medische toepassingen wordt gebruikt.
1 januari 2025
(1)
Voor de toepassing van deze verordening worden vaste warmtepompen en klimaatregelingsapparatuur met twee luchtkanalen als “split” (categorie 9) beschouwd en aan dezelfde eisen onderworpen.
Punt 1 is van toepassing op niet-navulbare houders, namelijk:
a)
houders die niet kunnen worden bijgevuld zonder daartoe te worden aangepast, en
b)
houders die bijgevuld zouden kunnen worden, maar die worden ingevoerd of in de handel worden gebracht zonder dat erin is voorzien dat die voor navulling worden teruggezonden.
BIJLAGE V
Productierechten voor het in de handel brengen van fluorkoolwaterstoffen
De in artikel 14, lid 3, bedoelde productierechten voor fluorkoolwaterstoffen, uitgedrukt in ton CO2-equivalenten, voor elke producent worden als volgt berekend:
a)
voor de periode 1 januari 2025 tot 31 december 2028, 60 % van het jaargemiddelde van zijn productie in de periode 2011-2013;
```

### eu-f-gas-regulation-2024-573 p-e518f234a01eae22fa00e0f9 (context by lk-c7a38e2d-a37b-4ce2-9d81-b6c21f3a0009, lk-d31b7e9f-e31c-46a9-8db7-d31a6f2c0008)

```text
b)
voor de periode 1 januari 2029 tot 31 december 2033, 30 % van het jaargemiddelde van zijn productie in de periode 2011-2013;
c)
voor de periode 1 januari 2034 tot 31 december 2035, 20 % van het jaargemiddelde van zijn productie in de periode 2011-2013;
d)
voor de periode 1 januari 2036 en daarna, 15 % van het jaargemiddelde van zijn productie in de periode 2011-2013.
BIJLAGE VI
Methode voor de berekening van het in artikel 3, lid 1, bedoelde GWP van een mengsel
Het GWP van een mengsel wordt berekend als een gewogen gemiddelde, afgeleid van de som van de massafracties van de individuele stoffen vermenigvuldigd met het GWP ervan, tenzij anders is aangegeven, met inbegrip van stoffen die geen gefluoreerde broeikasgassen zijn.
Σ (stof X % × GWP) + (stof Y % × GWP) + … (stof N % × GWP), waarbij % de gewichtsbijdrage is met een tolerantie in gewicht van +/- 1 %.
Bijvoorbeeld: toepassing van de formule op een gasmengsel bestaande uit 60 % dimethylether, 10 % HKF-152a en 30 % isobutaan:
Σ (60 % × 1) + (10 % × 124) + (30 % × 0)
Totaal GWP = 13,0
Het GWP van de volgende niet-gefluoreerde stoffen wordt gebruikt om het GWP van mengsels te berekenen. Voor andere stoffen die niet in deze bijlage zijn opgenomen, is de standaardwaarde 0 van toepassing. Alleen emissieve componenten die in grote lijnen dezelfde functie vervullen, zijn relevant voor de berekening van het GWP.
Stof
GWP 100 (1)
Triviale naam
Industriële benaming
Molecuulformule
methaan
```

### brussels-lez-decree-2024-03-14 p-80e4e4c9ebcd1f962c981f24 (context by lk-cae88e0b-2d18-4523-8ba4-803b7e375bf2)

```text
Art. 3. In artikel 5, § 2 van hetzelfde besluit worden de volgende wijzigingen aangebracht:
a) de bepaling onder 2° wordt vervangen als volgt:
"de voertuigen, waarbij de nummerplaathouder geregistreerd is als huisvesting verlenende ouder in de bevolkingsregisters of het vreemdelingenregister als vermeld in artikel 1, eerste lid, 31° en 32°, van het koninklijk besluit van 16 juli 1992 tot vaststelling van de informatie die opgenomen wordt in de bevolkingsregisters en in het vreemdelingenregister of als ouder vermeld staat op de geboorteakte en waarbij het kind houder is van de speciale kaart bedoeld in artikel 27.4.3. van de Wegcode of van een gelijkgesteld document zoals bedoeld in artikel 27.4.1van de Wegcode. Indien het kind reeds meerderjarig is, is het noodzakelijk dat hij of zij gedomicilieerd is op het adres van de andere ouder. De afwijking kan per ouder slechts voor één enkel voertuig worden gevraagd;";
b) een nieuw 2/1° wordt ingevoegd, luidende:
"de voertuigen waarvan de nummerplaathouder of een persoon die op het adres van de nummerplaathouder gedomicilieerd is, erkend is als mantelzorger met sociale rechten. De afwijking kan per mantelzorger slechts voor één enkel voertuig worden gevraagd;";
c) in de bepaling onder 3° worden de woorden "recht heeft op een verhoogde tegemoetkoming en", opgeheven;
d) in de bepaling onder 6° worden de woorden "artikel 4, § 3" vervangen door de woorden "artikel 4, § 2".
```

### brussels-lez-decree-2024-03-14 p-0299c0c237396fbf7972cccb (cited by lk-cae88e0b-2d18-4523-8ba4-803b7e375bf2)

```text
Art. 4. In artikel 6, § 3 van hetzelfde besluit, wordt het tweede lid vervangen als volgt:
"Elke LEZ-dagpas dient te worden aangeschaft voordat het betrokken voertuig in de lage-emissiezone rijdt. Indien de bestuurder in de onmogelijkheid was om vooraf een LEZ-dagpas te kopen, kan deze nog aangeschaft worden, uiterlijk op de vijfde dag die volgt op de dag waarop het betrokken voertuig in de lage-emissiezone reed. Indien het voertuig tegengehouden wordt door de mobiele controle, gebeurt deze regularisatie ter plaatse."
```

### brussels-lez-decree-2024-03-14 p-dada938609ad70edf55137ef (context by lk-cae88e0b-2d18-4523-8ba4-803b7e375bf2)

```text
Art. 5. In artikel 8, eerste lid, van hetzelfde besluit wordt het woord "2° /1," ingevoegd tussen de woorden "2°, " en "3° ".
```

### brussels-lez-decree-2024-03-14 p-c13bde9c0a7aff6b697be2ae (context by lk-cae88e0b-2d18-4523-8ba4-803b7e375bf2)

```text
Art. 7. In bijlage 1 bij hetzelfde besluit, in de tabel onder punt "5. Voertuigen van categorie M3, N3 of N2 waarvan de referentiemassa meer dan 2.610 kg bedraagt", in de laatste rij, tweede kolom, worden de woorden "Euro Ve" vervangen door de woorden "Euro VIe".
```

### brussels-lez-decree-2024-03-14 p-1ded4343fc036942bf8fe52d (cited by lk-cae88e0b-2d18-4523-8ba4-803b7e375bf2)

```text
Art. 8. De artikelen 4 en 6, b) treedt in werking op de dag van publicatie in het Belgisch Staatsblad.
De artikelen 3, a), b) en c), en 6, a), treden in werking op 1 januari 2025.
```

### brussels-lez-decree-2024-03-14 p-ae8186a4b17ef6f709f88d4b (context by lk-cae88e0b-2d18-4523-8ba4-803b7e375bf2)

```text
Art. 9. De minister bevoegd voor Leefmilieu, de minister bevoegd voor Financiën en de minister bevoegd voor Mobiliteit worden, elk voor wat zijn specifieke bevoegdheden betreft, belast met de uitvoering van dit besluit.
```

### brussels-lez-decree-2024-03-14 p-e51683e78c4cf5b158892870 (context by lk-cae88e0b-2d18-4523-8ba4-803b7e375bf2)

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
Dossiernummer : 2024031405
Naar boven
Naar boven
```

### brussels-lez-decree-2024-03-14 p-e503f007db3deec9a824c91f (cited by lk-cae88e0b-2d18-4523-8ba4-803b7e375bf2)

```text
Titel
2024002730
14 MAART 2024. - Besluit van de Brusselse Hoofdstedelijke Regering van 14/03/2024 tot wijziging, met het oog op het instellen van meer flexibiliteit voor mantelzorgers en personen met beperkte mobiliteit, van het besluit van de Brusselse Hoofdstedelijke Regering van 25 januari 2018 betreffende het instellen van een lage-emissiezone
Bron: Brussels Hoofdstedelijk Gewest
Publicatie: 26 maart 2024
Nummer: 2024002730
bladzijde: 37271
Dossiernummer: 2024-03-14/05
Inwerkingtreding : 5 april 2024
Deze tekst wijzigt de volgende tekst:
2018030279
```

### brussels-lez-decree-2024-03-14 p-0236988158e4bc22d4716474 (context by lk-cae88e0b-2d18-4523-8ba4-803b7e375bf2)

```text
Inhoudstafel
```

### brussels-lez-decree-2018-consolidated-2026-11 p-99d42a57000233a4893b95ad (context by lk-cae88e0b-2d18-4523-8ba4-803b7e375bf2)

```text
11° uitzonderlijk vervoer met een geldige vergunning voor uitzonderlijk vervoer afgeleverd door de bevoegde autoriteit;
12° mobiele kranen, zoals bedoeld in artikel 1, § 1, 9 van het koninklijk besluit van 15 maart 1968;
13° de voertuigen van klasse M2 en M3 van klasse I, II en A met een plug-in hybride motorisatie die uitgerust zijn met geofencingtechnologie.
14° de voertuigen van categorie M1 met 8 zitplaatsen, die van de bestuurder niet meegerekend, van categorie M2, van categorie M3 en van categorie N1-I, N1-II en N1-III die exclusief worden ingezet voor het schoolvervoer en voor het collectief vervoer van personen met een handicap, in voorvallend geval, samen met hun materiaal of goederen,en die voor het eerst ingeschreven zijn voor 31 december 2025, en dit tot het voertuig in kwestie de levensduur van 11 jaar bereikt vanaf de eerste inschrijving;
15° de prioritaire voertuigen, bedoeld in artikel 37 van de Wegcode;
16° de voertuigen van de krijgsmacht;
17° de landbouwvoertuigen;
18° tot en met 31 december 2024, de motorvoertuigen die niet beantwoorden aan de categorieën M1, M2, M3 klasse I, klasse II, klasse III, klasse A, klasse B, en N1-I, N1-II en N1-III, en de motorvoertuigen van categorie N1 met carrosseriecode BC zoals opgenomen in artikel 1.2. van het Koninklijk Besluit van 15 maart 1968.
§ 3. De afwijkingen voorzien in paragraaf 2 worden toegekend door Brussel Fiscaliteit volgens de procedure voorzien in artikel 8.
§ 4. Zonder afbreuk te doen aan de afwijking bedoeld in paragraaf 5 wordt de euronorm van een voertuig wanneer deze niet gekend is overeenkomstig het volgende lid, bepaald op basis van de datum van eerste inschrijving van het voertuig, in overeenstemming met bijlage 1.
De emissienorm van een nationaal voertuig is niet gekend wanneer dit gegeven niet in de databank van de openbare dienst belast met de inschrijving van de voertuigen is opgenomen. De emissienorm van een buitenlands voertuig is niet gekend wanneer dit gegeven niet op het inschrijvingsbewijs staat.
§ 5. Indien op basis van het Europese gelijkvormigheidsattest of een ander document aanvaard door een overheidsinstantie, een andere emissienorm, een andere categorie of een ander brandstoftype van het voertuig dan vermeld in de DIV en/of LEZ-databank kan worden aangetoond, kan de houder van het voertuig de emissienorm, de categorie of het brandstoftype in de LEZ-databank laten aanpassen met behulp van deze documenten door een aanvraag tot afwijking in te dienen bij Brussel Fiscaliteit, zoals bepaald in artikel 8, leden 1 tot en met 9.
§ 6. Indien, in geval een verkeersgeleiding of wegomleiding door politie of wegbeheerder wordt opgelegd, het doorgaand verkeer van buiten de lage-emissiezone verplicht wordt omgeleid via de lage-emissiezone en dat deze situatie ervoor zorgt dat een voertuig, dat niet beantwoordt aan de toelatingscriteria, de lage-emissiezone binnen rijdt, zal er voor dit voertuig geen administratieve boete worden opgelegd ]1.
----------
(1)<BESL 2022-06-30/02, art. 3, 008; Inwerkingtreding : 11-07-2022>
(2)<BESL 2024-03-14/05, art. 3, 009; Inwerkingtreding : 05-04-2024>
(3)<BESL 2024-03-14/05, art. 3,a,b,c, 009; Inwerkingtreding : 01-01-2025>
```

### brussels-lez-decree-2018-consolidated-2026-11 p-8aa4990fe358c97d792fb51a (cited by lk-cae88e0b-2d18-4523-8ba4-803b7e375bf2)

```text
Art. 6.§ 1 Alle motorvoertuigen komen in aanmerking voor een LEZ-dagpas.
§ 2 De LEZ-dagpas kan maximaal 8 keer per kalenderjaar aangekocht en gebruikt worden door de betrokken nummerplaat [2 en maximaal 24 keer per kalenderjaar vanaf 15 juli 2022]2. Een kalenderjaar loopt steeds van 1 januari en eindigt op 31 december.
Bij de aanvraag van een LEZ-dagpas moeten minstens de onderstaande gegevens worden vermeld:
1° de nummerplaat van het voertuig waarvoor de LEZ-dagpas wordt aangeschaft;
2° het type van het voertuig waarvoor de LEZ-dagpas wordt aangeschaft;
3° de euronorm van het voertuig waarvoor de LEZ-dagpas wordt aangeschaft;
4° het merk van het voertuig waarvoor de LEZ-dagpas wordt aangeschaft;
5° land van inschrijving van het voertuig waarvoor de LEZ-dagpas wordt aangeschaft;
6° datum van eerste inschrijving van het voertuig waarvoor de LEZ-dagpas wordt aangeschaft;
7° de brandstof van het voertuig waarvoor de LEZ-dagpas wordt aangeschaft;
8° identiteit van de aanvrager.
§ 3 De LEZ-dagpas is geldig na betaling van het retributietarief bedoeld in § 4 van dit artikel en geeft aan het motorvoertuig waarvoor de LEZ-dagpas werd aangeschaft het recht op toegang tot de lage-emissiezone op de kalenderdag waarvoor de LEZ-dagpas werd aangekocht tot en met 6.00 uur van de kalenderdag nadien.
[3 Elke LEZ-dagpas dient te worden aangeschaft voordat het betrokken voertuig in de lage-emissiezone rijdt. Indien de bestuurder in de onmogelijkheid was om vooraf een LEZ-dagpas te kopen, kan deze nog aangeschaft worden, uiterlijk op de vijfde dag die volgt op de dag waarop het betrokken voertuig in de lage-emissiezone reed. Indien het voertuig tegengehouden wordt door de mobiele controle, gebeurt deze regularisatie ter plaatse]3.
De LEZ-dagpas wordt geacht betaald te zijn nadat de gebruikte betalingsinstantie bevestigt dat het retributietarief zoals bepaald in § 4 van dit artikel zal uitgevoerd worden.
§ 4 [2 Het retributietarief wordt vastgesteld op 20 EUR voor motorvoertuigen die vallen onder de categorie L1, L2, L3, L4, L5, L6 en L7, op 50 EUR voor de voertuigen die vallen onder categorie N2 en N3 en op 35 EUR voor alle andere betrokken voertuigen]2. De LEZ-dagpas kan uitsluitend online worden aangekocht. De betaling van het retributietarief moet via elektronische betaalwijze.
§ 5 De aankoop van een LEZ-dagpas is onvoorwaardelijk en niet-restitueerbaar. In geen enkel geval kan er na de aankoop van een LEZ-dagpas terugbetaling worden gevraagd. De datum van de geldigheid van de LEZ-dagpas kan niet meer worden gewijzigd.
(NOTA : Inwerkingtreding van artikel 6 vastgesteld op 01-10-2018 door MB 2018-09-13/06, art. 1)
----------
(1)<BESL 2019-12-12/22, art. 2, 003; Inwerkingtreding : 01-01-2020>
(2)<BESL 2022-06-30/02, art. 4, 008; Inwerkingtreding : 11-07-2022>
```

### brussels-lez-decree-2018-consolidated-2026-11 p-4a2d2913cc3af35b2a46166a (context by lk-cae88e0b-2d18-4523-8ba4-803b7e375bf2)

```text
(3)<BESL 2024-03-14/05, art. 4, 009; Inwerkingtreding : 26-03-2024>
HOOFDSTUK 3. - Afwijkingen en registraties
Afdeling 1. - Aanduiding van de personeelsleden
```

### brussels-lez-decree-2018-consolidated-2026-11 p-8fcd60803821c02055d9771a (context by lk-cae88e0b-2d18-4523-8ba4-803b7e375bf2)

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
Dossiernummer : 2018012503
Naar boven
Naar boven
```

### brussels-lez-decree-2018-consolidated-2026-11 p-d38834dddedde8f7220c418e (cited by lk-cae88e0b-2d18-4523-8ba4-803b7e375bf2)

```text
Titel
2018030279
25 JANUARI 2018. - Besluit van de Brusselse Hoofdstedelijke Regering betreffende het instellen van een lage-emissiezone(NOTA : Raadpleging van vroegere versies vanaf 02-02-2018 en tekstbijwerking tot 09-07-2026)
Bron: Brussels Hoofdstedelijk Gewest
Publicatie: 2 februari 2018
Nummer: 2018030279
bladzijde: 8008
Dossiernummer: 2018-01-25/03
Inwerkingtreding : 2 februari 2018
9 gearchiveerde versies
10 uitvoeringbesluiten
```

### brussels-lez-decree-2018-consolidated-2026-11 p-44d840455479b30ef6a4024d (context by lk-cae88e0b-2d18-4523-8ba4-803b7e375bf2)

```text
Inhoudstafel
HOOFDSTUK 1. - Definities
```

### brussels-brudalex-2016 p-b5301b70fd07695cfff023f8 (cited by lk-e2044324-950c-428f-8769-02d3923bc2be)

```text
Art. 4.9.10. [1 Technisch verslag
§ 1. Het technisch verslag bepaalt de milieuhygiënische kwaliteit van de gronden en de gerecycleerde granulaten met een beoogd gebruik in of op de bodem.
§ 2. Het technisch verslag wordt opgesteld door een bodemverontreinigingsdeskundige volgens de codes van goede praktijken ter beschikking gesteld door Leefmilieu Brussel.
§ 3. Een verslag met betrekking tot het gebruik van gronden, opgesteld overeenkomstig de bepalingen van een ander Belgisch gewest, kan gelijk gesteld worden met een technisch verslag, overeenkomstig de bepalingen van dit besluit, onder de volgende cumulatieve voorwaarden:
1. het is opgesteld door een volgens de ordonnantie bodem erkend bodemverontreinigingsdeskundige;
2. het omvat een evaluatie van de gebruiksvoorwaarden zoals bepaald in artikelen 4.9.4, 4.9.5 et 4.9.6.]1
----------
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 3, 006; Inwerkingtreding : 01-08-2025>
```

### brussels-brudalex-2016 p-a5b24b84b838b0f9c136b737 (cited by lk-e2044324-950c-428f-8769-02d3923bc2be)

```text
Art. 4.9.11. [1 Uitvoering, kennisgeving en goedkeuring van het technisch verslag
§ 1. Voor het gebruik van gronden of gerecycleerde granulaten in of op de bodem wordt een technisch verslag opgemaakt, behalve in de volgende gevallen:
1. de gronden zijn afkomstig van een perceel dat niet in de inventaris van de bodemtoestand opgenomen is of dat enkel opgenomen is in categorie 1, en waarvan het volume gronden dat op dit perceel uitgegraven wordt minder dan 250 m3 bedraagt, of;
2. de gronden zijn afkomstig van een uitgraving in het kader van een bodembehandeling en ze worden gebruikt volgens de voorwaarden van de gelijkvormigheidsverklaring van het sanerings- of risicobeheersvoorstel, of volgens de voorwaarden van een behandeling van beperkte duur, overeenkomstig de bepalingen van de ordonnantie bodem, of;
3. de gronden op de openbare weg ter plaatse hergebruikt worden en de werken niet plaatsvinden op een perceel in categorie 0 van de inventaris van de bodemtoestand, of;
4. de gronden zijn afkomstig van een terrein buiten het Brussels Hoofdstedelijk Gewest, het totale volume bedraagt minder dan 250 m3 en er zijn geen aanwijzingen dat ze verontreinigd zijn volgens de voor die gronden geldende criteria.
§ 2. Het opstellen van het technisch verslag is ten laste van de initiële afvalstoffenhouder.
§ 3. Het technisch verslag wordt aan de geregistreerde grondbeheerorganisatie overgemaakt, vóór het gebruik van de grond of de gerecycleerde granulaten.
§ 4. Na ontvangst van het technisch verslag heeft de geregistreerde grondbeheerorganisatie 30 dagen de tijd om:
- ofwel het al dan niet goed te keuren overeenkomstig de bepalingen van dit hoofdstuk;
- ofwel aanvullingen op te leggen, binnen een door hen gestelde redelijke termijn. Na ontvangst van de aanvullingen heeft de grondbeheerorganisatie vijftien dagen de tijd om het technisch verslag al dan niet goed te keuren overeenkomstig de bepalingen van dit hoofdstuk.
§ 5. In het document van de goedkeuring van het technisch verslag bevestigt de geregistreerde grondbeheerorganisatie, in voorkomend geval, op basis van de conclusies van het technisch verslag, onder welke voorwaarden de gronden of de gerecycleerde granulaten gebruikt kunnen worden.
§ 6. De goedkeuring van het technisch verslag wordt aan de volgende personen ter kennis gebracht:
- de initiële afvalstoffenhouder die de verplichting heeft om het technisch verslag op te stellen;
- de houder van zakelijke rechten van het perceel waarop de gronden zullen worden uitgegraven.]1
----------
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 3, 006; Inwerkingtreding : 01-08-2025>
```

### brussels-brudalex-2016 p-152c6e95ceb199406b9a64af (context by lk-e2044324-950c-428f-8769-02d3923bc2be)

```text
Art. 4.9.12. [1 Vervoer en vervoerstoelating
§ 1. Voor de uitvoering van grondwerken en voor het vervoer van gronden of gerecycleerde granulaten met een beoogd gebruik in of op de bodem, is de opdrachtgever voor het vervoer, zoals bepaald in artikel 3.2.7 § 1 en de vervoerder, ingeschreven bij een geregistreerde grondbeheerorganisatie.
§ 2. Vóór het vervoer van gronden of gerecycleerde granulaten met een beoogd gebruik in of op de bodem, bezorgt de opdrachtgever voor het vervoer, een voorafgaande aangifte tot vervoer aan de grondbeheerorganisatie.
§ 3. Vóór het gebruik van gronden op hetzelfde perceel van waar ze ontgraven zijn, bezorgt de afvalstoffenhouder een aangifte tot gebruik aan de grondbeheerorganisatie.
§ 4. Na ontvangst van de voorafgaande aangifte zoals bepaald in paragrafen 2 en 3, maakt de geregistreerde grondbeheerorganisatie binnen een termijn van vijf dagen, aan de aangever het volgende over:
- ofwel een beslissing dat de aangifte onvolledig is en waarin wordt verzocht om ze te vervolledigen. Na de ontvangst van de aanvullingen herbegint de procedure overeenkomstig de huidige paragraaf;
- ofwel een beslissing die zich verzet tegen het vervoer en het gebruik van grond of de gerecycleerde granulaten, wegens niet-naleving van de voorwaarden van dit hoofdstuk;
- ofwel een vervoerstoelating of een gebruikstoelating.
§ 5. De vervoerstoelating bevestigt het beoogde gebruik en staat toe dat de gronden of de gerecycleerde granulaten verplaatst worden naar een voorziene plaats van opslag, behandeling of gebruik.
§ 6. De opdrachtgever voor het vervoer maakt binnen een termijn van vijf dagen na elk transport, de traceerbaarheidsdocumenten over aan de grondbeheerorganisatie.
§ 7. Enkel partijen gronden of gerecycleerde granulaten van dezelfde milieuhygiënische kwaliteit mogen in dezelfde container of in hetzelfde vervoersmiddel verzameld worden, voor zover deze stromen van elkaar gescheiden worden in verschillende houders teneinde fysicochemische kruisverontreinigingen te voorkomen.]1
----------
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 3, 006; Inwerkingtreding : 01-08-2025>
```

### brussels-brudalex-2016 p-fa10355aaf03d15f5a1fce5f (context by lk-e2044324-950c-428f-8769-02d3923bc2be)

```text
Art. 4.9.9. [1 De afvalstoffenhouder en de eindgebruiker nemen in de aanbestedingsdocumenten, de prijsvraag of de contractuele documenten, clausules op die waarborgen dat de regels met betrekking tot de bepalingen van dit hoofdstuk, toegepast worden.]1
----------
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 3, 006; Inwerkingtreding : 01-08-2025>
Onderafdeling 2. [1 - Administratieve procedure]1
----------
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 3, 006; Inwerkingtreding : 01-08-2025>
```

### brussels-brudalex-2016 p-e4ebcf4fde990015ae578473 (context by lk-e2044324-950c-428f-8769-02d3923bc2be)

```text
Art. 4.8.30. [1 Rapportering aan Leefmilieu Brussel
De geregistreerde beheerorganisatie bezorgt jaarlijks aan Leefmilieu Brussel, vóór 15 maart van het jaar volgend op het boekjaar, een rapport dat minstens volgende gegevens bevat:
1. de hoeveelheid geproduceerde gerecycleerde granulaten voor een gebruik niet in of op de bodem in het Brussels Hoofdstedelijk Gewest, per breker op basis van de conformiteitsverklaringen en plaats van productie;
2. de hoeveelheid gebruikte gerecycleerde granulaten niet in of op de bodem in het Brussels Hoofdstedelijk Gewest op basis van de ontvangstmeldingen en de toepassingen zoals bepaald in artikel 4.8.1;
3. het jaarverslag van de werking van de geregistreerde beheerorganisatie met inbegrip van het aantal periodieke controles per breker.
De vorm en de modaliteiten van deze rapportering worden bepaald door Leefmilieu Brussel.]1
----------
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 2, 006; Inwerkingtreding : 01-08-2025>
HOOFDSTUK 9. [1 - Gronden en gerecycleerde granulaten gebruikt in of op de bodem]1
----------
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 3, 006; Inwerkingtreding : 01-08-2025>
Afdeling 1. [1 - Algemeen]1
----------
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 3, 006; Inwerkingtreding : 01-08-2025>
```

### brussels-brudalex-2016 p-ab2132c9a6196180a0d2af90 (cited by lk-e2044324-950c-428f-8769-02d3923bc2be)

```text
Art. 4.9.1. [1 § 1. In dit hoofdstuk zijn de volgende definities van toepassing:
1° "grond": vaste bestanddelen van de bodem, die vrij komen naar aanleiding van ontgravingen of bodembehandeling en waarvan het gehalte aan steenachtige bodemvreemde stoffen niet hoger is dan vijfentwintig massaprocent en waarvan het gehalte aan andere bodemvreemde stoffen niet hoger is dan één massa- en volumeprocent.
Ditzelfde type materiaal dat afkomstig is van een vergund grondbehandelingscentrum, een tijdelijke opslagplaats of een ontginning is inbegrepen in deze definitie;
2° "gebruik in of op de bodem": een toepassing in contact met de bodem, met als doel het opvullen van ontgravingen, het nivelleren, het stabiliseren of het ophogen van terreinen en waarbij de toepassing geen deel uitmaakt van een constructie;
3° "bodemvreemde stoffen": stoffen of afvalstoffen die niet aanwezig zijn in een natuurlijke onverstoorde bodem, waaronder:
- bodemvreemde stenen zoals metselwerkpuin, betonpuin en steenslag;
- bodemvreemd steenachtig materiaal zoals asfaltpuin, freesasfalt, slakken, assen, sintels, glas, tegels, keramiek, kunstleien, cellenbeton, geëxpandeerde klei;
- bodemvreemd niet-steenachtig materiaal zoals plastic, gips, kalk, roofing, bitumen, rubber, isolatiematerialen (zoals piepschuim), metalen (zoals bouten, moeren, schroot), hout (behandeld of onbehandeld), asbestverdacht materiaal, papier, kurk, textiel;
4° "reeds bestaande ophoging": bodemlaag die vóór 20 januari 2005 door de mens werd aangebracht om de topografie aan te passen naar zijn behoeften en die wordt gekenmerkt door een heterogene samenstelling (slib, zand, klei, bakstenen, beton, puin van metselwerk) die soms verontreinigd is door zware metalen en/of polycyclische aromatische koolwaterstoffen (PAK);
5° "werkzone": de zone die vastgesteld is in het kader van eenzelfde project en die bestaat uit een geheel van aaneensluitende percelen met soortgelijke kenmerken. Het betreft kenmerken die een betekenisvol effect op het milieu hebben of een betekenisvol risico voor de volksgezondheid inhouden.
§ 2. Onverminderd artikel 3, 8° van de ordonnantie afvalstoffen wordt in dit hoofdstuk verstaan onder "afvalstoffenhouder", in de aangegeven volgorde:
1. de opdrachtgever van de grondwerken op de plaats van uitgraving, zoals een bouwheer, een projectontwikkelaar, een houder van zakelijke rechten, of;
2. de aannemer verantwoordelijk voor de grondwerken op de plaats van uitgraving, of;
3. de inzamelaar, handelaar of makelaar van afvalstoffen, of;
4. de hiervoor vergunde inzamel- of verwerkingsinrichting van afvalstoffen.
§ 3. Dit hoofdstuk is van toepassing op het gebruik van:
1. gronden;
2. gerecycleerde granulaten die in of op de bodem gebruikt worden, in tegenstelling tot gerecycleerde granulaten behandeld in hoofdstuk 8.
§ 4. Tenzij anders of specifiek bepaald, zijn titels I en III van toepassing.]1
----------
```

### brussels-brudalex-2016 p-7bac1a1bcb0ae9756961a79f (context by lk-e2044324-950c-428f-8769-02d3923bc2be)

```text
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 3, 006; Inwerkingtreding : 01-08-2025>
Afdeling 2. [1 - Voorwaarden voor gebruik]1
----------
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 3, 006; Inwerkingtreding : 01-08-2025>
Onderafdeling 1. [1 - Algemeen]1
----------
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 3, 006; Inwerkingtreding : 01-08-2025>
```

### brussels-brudalex-2016 p-d9808de8cebaeba70cb310f4 (context by lk-e2044324-950c-428f-8769-02d3923bc2be)

```text
Art. 4.9.7. [1 In afwijking van de voorwaarden van artikel 4.9.4 kunnen gronden die verwerkt worden in een ander materiaal gebruikt worden volgens de voorwaarden van artikel 4.8.7.]1
----------
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 3, 006; Inwerkingtreding : 01-08-2025>
Afdeling 3. [1 - Traceerbaarheidsprocedure]1
----------
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 3, 006; Inwerkingtreding : 01-08-2025>
Onderafdeling 1. [1 - Algemeen]1
----------
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 3, 006; Inwerkingtreding : 01-08-2025>
```

### brussels-brudalex-2016 p-ad2798bb587ef753e5ab4f9b (cited by lk-e2044324-950c-428f-8769-02d3923bc2be)

```text
Art. 4.9.8.De uitwisseling van de in deze administratieve procedure voorziene documenten gebeurt via elektronische weg.[1 De uitwisseling van de in deze administratieve procedure voorziene documenten gebeurt via elektronische weg.]1
----------
(1)<BESL 2024-10-24/16, art. 3, 006; Inwerkingtreding : 13-08-2027>
```

