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
  "seconds": 16.2,
  "detail": "run by the remote factory executor at 7af0f307c027db97ebf94c2d997fabf9b4083058"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 10.2,
  "detail": "run by the remote factory executor at 7af0f307c027db97ebf94c2d997fabf9b4083058"
 }
]
```

## lk-0226fd8c-ded8-43fc-ac0d-ff16faecda1c

- inputSha256: `1899599c8d1bead5049a3f9ed57986467ea71adfa5bb6722043a9de5706e102e`
- dependencyDigests: `{}`
- passages: ghent-lez-regulation-2026/p-ff75d65b2c46d4343b1809e8 (context), ghent-lez-regulation-2026/p-960dfd1afa66b9dd98d32923 (cited), ghent-lez-regulation-2026/p-c09e05cc83d7de450a0261d7 (cited), ghent-lez-regulation-2026/p-6ac1284ad4d8438556e7d510 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0226fd8c-ded8-43fc-ac0d-ff16faecda1c","kind":"deadline","title":"Ghent LEZ regulation art. 4, § 3, b 1)-2) and 5): a LEZ permit (LEZ-toelating) is applied for at the earliest 4 months before and at the latest the calendar day after entering the zone, through the city website or physical counter; a valid application requires proof that the vehicle falls under one of the categories of art. 4, § 3, a, with all necessary supporting documents, and payment of the fee of the LEZ retribution regulation on application; entering the zone before formally obtaining the permit happens at one's own risk","jurisdiction":"BE-VLG","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"ghent-lez-regulation-2026","passageId":"p-960dfd1afa66b9dd98d32923","quote":"1) De LEZ-toelating kan ten vroegste 4 maanden vóór het betreden van de lage-emissiezone\nen uiterlijk de kalenderdag na het betreden van de lage-emissiezone aangevraagd worden."},{"id":"e2","sourceId":"ghent-lez-regulation-2026","passageId":"p-960dfd1afa66b9dd98d32923","quote":"2) De aanvraag kan gebeuren via de website van Stad Gent of via het fysiek loket. Om op\ngeldige wijze een LEZ-toelating aan te vragen, moet:\n(a) de aanvrager bewijzen dat het betreffende motorvoertuig waarvoor de aanvraag gebeurt\nonder één van de categorieën van artikel 4, §3, a van dit reglement valt. De aanvrager voegt\nbij zijn aanvraag alle dan nodige, relevante bewijsstukken toe.\n(b) de vergoeding bedoeld in het ‘Retributiereglement voor een lage-emissiezone in Gent’\nbetaald zijn bij aanvraag."},{"id":"e3","sourceId":"ghent-lez-regulation-2026","passageId":"p-c09e05cc83d7de450a0261d7","quote":"5) Het betreden van de lage-emissiezone alvorens het formeel bekomen van de LEZ-toelating\ngebeurt op eigen risico."}],"actor":{"text":"The applicant for a LEZ permit.","evidenceIds":["e2"]},"action":{"text":"Applies through the city website or physical counter, proves that the vehicle falls under a category of art. 4, § 3, a, adds the necessary supporting documents and pays the fee on application.","evidenceIds":["e2"]},"conditions":[{"text":"A valid application requires (a) proof that the vehicle falls under one of the categories of art. 4, § 3, a, with all necessary relevant supporting documents, and (b) payment on application of the fee of the 'Retributiereglement voor een lage-emissiezone in Gent'.","evidenceIds":["e2"]},{"text":"Entering the zone before formally obtaining the LEZ permit happens at one's own risk ('op eigen risico'; the text names no person).","evidenceIds":["e3"]}],"timing":[{"text":"Application at the earliest 4 months before and at the latest the calendar day after entering the zone.","evidenceIds":["e1"]}],"limitations":["LR5 improvement 2026-12-25: split from lk-5e2de610-1e99-4e6b-9ce9-e69ca39ed22b (art. 4, § 3, b); this record holds the applicant's application window and validity requirements (b 1)-2)) with the own-risk statement (b 5)), now listed as a condition. The City of Ghent's processing, 14-day decision and refusal with refund (b 3)-4)) are lk-7b5ff43e-f091-440e-bd14-183269f11029. Quotations re-checked against the archived text.","Source: City of Ghent, coordinated text of the 'Reglement voor een lage-emissiezone (LEZ) in Gent' (council 23 April 2019, in force 1 January 2020; amendments listed up to the council of 17 December 2025, in force 1 January 2026), PDF archived with SHA-256 9bdd2c43…e0b32d, no version IDs. The amendment of 26 May 2025 enters into force when the Verapaz bridge is taken into use 'zoals bekendgemaakt op de website van de Stad Gent'; that date is not in the copy. Follow-up 10 December 2026: the city's LEZ page (`ghent-lez-page-verapaz`, guidance, quoted in lk-dc6594b5-4e6a-4e1f-af50-79eee058d9bc) says only that the bridge opened in July 2025, so the exact day the amendment took effect stays unknown. Whether a later amendment exists was not verified.","The extracted passage labels ('Art. 2') for the art. 4 text are mechanical PDF navigation errors: the quoted paragraphs belong to art. 4 (Regels) of the regulation, as its own cross-references (art. 4, § 2, b, 3); art. 4, § 3, a) show.","The regulation applies within the framework of the Flemish LEZ decree (LEZ-decreet) of 27 November 2015 and the Flemish Government decree on low-emission zones (LEZ-besluit) of 26 February 2016; arts. 2 and 4 of the LEZ-besluit, not of the decree, define the admitted categories and the registration duty. Those provisions were not read for this proposition.","Fee amounts are in the LEZ retribution regulation (`ghent-lez-price-regulation-2025-12-17`), not quoted here.","Research only: Flie ships no zone rule and classifies no vehicle (ADR 0035); a company records its own criteria. Not legal advice."],"relationships":[{"type":"SPLIT_FROM","target":"lk-5e2de610-1e99-4e6b-9ce9-e69ca39ed22b","evidenceIds":["e1","e2"],"note":"Atomic successor: the applicant's LEZ permit application (art. 4, § 3, b 1)-2) and 5))."}]}
```

## lk-2e0b9209-8202-4e4a-9c5e-2cc8cfe24b57

- inputSha256: `4ee689d08463e67442a7576a523840b74f5b822255564fa90823b9ff515c18fc`
- dependencyDigests: `{}`
- passages: ghent-lez-price-regulation-2025-12-17/p-d5ec1036420c5933f74d0e71 (cited), ghent-lez-price-regulation-2025-12-17/p-242f7729396231c7282e26a4 (cited), ghent-lez-price-regulation-2025-12-17/p-cc341a0968a19f16c0cd37dd (cited), ghent-lez-price-regulation-2025-12-17/p-f8716e1bc5fade973442e0b4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2e0b9209-8202-4e4a-9c5e-2cc8cfe24b57","kind":"financial","title":"Ghent LEZ fee regulation, arts. 1-2 (consolidated to 17 December 2025): from 1 January 2020 Ghent levies a fee on the service of granting access to the Ghent low-emission zone to certain vehicles that under the Flemish Government decision on low-emission zones (besluit van de Vlaamse Regering) have no access; the terms of the fee regulation are understood as defined in the Ghent LEZ regulation and its later amendments","jurisdiction":"BE-VLG","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"ghent-lez-price-regulation-2025-12-17","passageId":"p-242f7729396231c7282e26a4","quote":"Vanaf 1 januari 2020 wordt een retributie geheven op de diensten verleend aan bepaalde\nvoertuigen die overeenkomstig het besluit van de Vlaamse Regering betreffende lage-emissiezones\nvanaf 1 januari 2020 geen toegang hebben tot de lage-emissiezone Gent"},{"id":"e2","sourceId":"ghent-lez-price-regulation-2025-12-17","passageId":"p-242f7729396231c7282e26a4","quote":"De diensten bestaan uit\nhet verlenen van de toegang tot de lage-emissiezone"},{"id":"e3","sourceId":"ghent-lez-price-regulation-2025-12-17","passageId":"p-cc341a0968a19f16c0cd37dd","quote":"De begrippen in onderhavig reglement moeten worden begrepen in de betekenis van en volgens de\ndefinities van bovenvermeld LEZ-reglement"},{"id":"e4","sourceId":"ghent-lez-price-regulation-2025-12-17","passageId":"p-d5ec1036420c5933f74d0e71","quote":"Goedgekeurd in de gemeenteraad van 23 april 2019 (treedt in werking op 1 januari 2020)"}],"actor":{"text":"The City of Ghent, levying the fee for granting access to the Ghent LEZ (for example to a contractor whose van or truck has no access under the Flemish Government decision).","evidenceIds":["e1"]},"action":{"text":"Levies a fee on the service of granting access to the Ghent LEZ to certain vehicles that have no access under the Flemish Government decision on low-emission zones.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Terms are understood in the meaning and according to the definitions of the Ghent LEZ regulation and its later amendments (art. 2).","evidenceIds":["e3"]}],"timing":[{"text":"The fee applies from 1 January 2020.","evidenceIds":["e1"]}],"limitations":["Source: Ghent municipal fee regulation for the low-emission zone (Retributiereglement voor een lage-emissiezone (LEZ) in Gent), consolidated PDF as amended up to the council decision of 17 December 2025 (published 18 December 2025), archived with SHA-256 c45b921a…; PDF text extracted by Poppler, table columns not visually re-checked against the PDF.","Art. 1 does not itself set amounts or say which vehicles qualify for paid access; the tariff classes are in art. 3 (lk-5687a211-47f8-4445-9c82-6834cb4b31f2) and the tariffs in art. 4, stated in other records. Which vehicles need a paid admission at all follows the Ghent LEZ regulation and the Flemish rules on low-emission zones, which were not re-read for this record; the fee regulation does not itself grant access.","Arts. 1 and 2 carry no amendment marker in the consolidated text; amendments after 17 December 2025 and force on the review date were not verified.","LR5 improvement 2026-12-25: split from the compound record lk-1e98d88f-b74e-497c-a2d4-5de98253f3db by article; this record states only the object and start of the fee (art. 1) and the definitions renvoi (art. 2). Quotations re-read against the archived text.","Research proposition, not validated: not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-1e98d88f-b74e-497c-a2d4-5de98253f3db","evidenceIds":["e1","e2","e3"],"note":"Atomic successor of the compound original: object and start of the fee (art. 1) with the definitions renvoi (art. 2), from the same archived text."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2020-01-01","evidenceIds":["e1","e3","e4"],"note":"Art. 1 of the Ghent LEZ fee regulation itself says that the fee is levied from 1 January 2020, the day on which the regulation started. Arts. 1 and 2 carry no amendment mark. Art. 2 refers to the definitions of the Ghent LEZ regulation with their later changes, so those definitions can be younger. The council also changed the fee regulation on 28 June 2022; the text does not show where."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the text amended up to the council of 17 December 2025; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-428bbdb2-2450-442b-aa2f-c5e4789219d9

- inputSha256: `b11829f2b3d72231d170ffcc0c29077dfc0046fa209d6214b504819b503bb175`
- dependencyDigests: `{}`
- passages: ghent-lez-regulation-2026/p-3bbfd3e14c9f560ae45554c7 (context), ghent-lez-regulation-2026/p-38f3f0581f323f662a4330c8 (cited), ghent-lez-regulation-2026/p-29d300aa4e02604a7fa5b310 (context), ghent-lez-regulation-2026/p-09474fae78369be42f8722ff (cited), ghent-lez-regulation-2026/p-3dfc1bb7ebb86b24626f77af (cited), ghent-lez-regulation-2026/p-ff75d65b2c46d4343b1809e8 (cited), ghent-lez-regulation-2026/p-960dfd1afa66b9dd98d32923 (context), ghent-lez-regulation-2026/p-a9661e9ce4d5372a45f7a01f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-428bbdb2-2450-442b-aa2f-c5e4789219d9","kind":"deadline","title":"Ghent LEZ regulation art. 4, § 2, b 3) and d 2) (version from 27 April 2024): a late registration of the necessary vehicle data (under art. 2, § 5 and art. 4, § 2 of the LEZ-besluit, after the term of 1 calendar day following entry into the zone, when the City of Ghent cannot obtain the data automatically) must be made at the latest within the applicable defence period of 30 calendar days after notice of the administrative fine of art. 6, § 3, through a dedicated e-counter or the physical counter, and is subject to a retribution whose tariff the city council sets in the LEZ retribution regulation","jurisdiction":"BE-VLG","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"ghent-lez-regulation-2026","passageId":"p-38f3f0581f323f662a4330c8","quote":"Laattijdige registratie: de registratie van de nodige voertuiggegevens overeenkomstig artikel 2, §5\nen artikel 4, §2 van het LEZ-besluit, buiten de daarvoor voorziene termijn van 1 kalenderdag na het\nbetreden van de LEZ, wanneer de Stad Gent niet automatisch over deze gegevens kan beschikken.\nDe laattijdige registratie is onderworpen aan aanvullende voorwaarden, zoals bepaald in artikel 4, §2,\nb, 3) van dit reglement."},{"id":"e2","sourceId":"ghent-lez-regulation-2026","passageId":"p-3dfc1bb7ebb86b24626f77af","quote":"3) Een laattijdige registratie, zoals voorzien in artikel 2, §5 en artikel 4, §2 van het LEZ-\nbesluit, moet ten laatste binnen de geldende verweertermijn van 30 kalenderdagen na de\nkennisgeving van de administratieve geldboete bedoeld in artikel 6, §3 van dit reglement\nuitgevoerd zijn. Een laattijdige registratie is onderworpen aan de betaling van een\nretributie overeenkomstig de bepalingen van het ‘Retributiereglement voor een lage-\nemissiezone’. De registratie kan gebeuren via een specifiek hiervoor voorzien e-loket of\nhet fysieke loket."},{"id":"e3","sourceId":"ghent-lez-regulation-2026","passageId":"p-ff75d65b2c46d4343b1809e8","quote":"2) Het retributietarief voor de laattijdige registratie bedoeld in artikel 4, §2, b, 3) van dit\nreglement wordt door de gemeenteraad vastgesteld in het ‘Retributiereglement voor een\nlage-emissiezone in Gent’."},{"id":"e4","sourceId":"ghent-lez-regulation-2026","passageId":"p-09474fae78369be42f8722ff","quote":"[gewijzigd gemeenteraad december 2023; treedt in werking 27/04/2024]"}],"actor":{"text":"Whoever registers the necessary vehicle data after the term of 1 calendar day following entry into the zone; the paragraph names no specific person.","evidenceIds":["e1","e2"]},"action":{"text":"Makes the late registration through the dedicated e-counter or the physical counter within the defence period and pays the retribution.","evidenceIds":["e2"]},"conditions":[{"text":"A late registration is a registration of the necessary vehicle data under art. 2, § 5 and art. 4, § 2 of the LEZ-besluit outside the term of 1 calendar day after entering the zone, when the City of Ghent cannot obtain the data automatically.","evidenceIds":["e1"]}],"timing":[{"text":"At the latest within the applicable defence period of 30 calendar days after notice of the administrative fine referred to in art. 6, § 3; art. 4, § 2, b is marked as amended with effect from 27 April 2024.","evidenceIds":["e2","e4"]}],"quantities":[{"text":"A late registration is subject to a retribution under the LEZ retribution regulation; the city council sets the tariff there.","evidenceIds":["e2","e3"]}],"limitations":["LR5 improvement 2026-12-25: split from lk-59242c86-0f8a-45a3-943b-0dcd0b8ea561 (art. 4, § 2); this record holds the late registration (art. 4, § 2, b 3) and d 2)) with the art. 2 definition of 'laattijdige registratie'. The timely, free registration is lk-d47c3c61-802b-43e1-b15d-64c72a44be21. Quotations re-checked against the archived text.","Source: City of Ghent, coordinated text of the 'Reglement voor een lage-emissiezone (LEZ) in Gent' (council 23 April 2019, in force 1 January 2020; amendments listed up to the council of 17 December 2025, in force 1 January 2026), PDF archived with SHA-256 9bdd2c43…e0b32d, no version IDs. The amendment of 26 May 2025 enters into force when the Verapaz bridge is taken into use 'zoals bekendgemaakt op de website van de Stad Gent'; that date is not in the copy. Follow-up 10 December 2026: the city's LEZ page (`ghent-lez-page-verapaz`, guidance, quoted in lk-dc6594b5-4e6a-4e1f-af50-79eee058d9bc) says only that the bridge opened in July 2025, so the exact day the amendment took effect stays unknown. Whether a later amendment exists was not verified.","The extracted passage labels ('Art. 2') for the art. 4 text are mechanical PDF navigation errors: the quoted paragraphs belong to art. 4 (Regels) of the regulation, as its own cross-references (art. 4, § 2, b, 3); art. 4, § 3, a) show.","The regulation applies within the framework of the Flemish LEZ decree (LEZ-decreet) of 27 November 2015 and the Flemish Government decree on low-emission zones (LEZ-besluit) of 26 February 2016; arts. 2 and 4 of the LEZ-besluit, not of the decree, define the admitted categories and the registration duty. Those provisions were not read for this proposition.","The retribution amount is in the separate price regulation (`ghent-lez-price-regulation-2025-12-17`), not read here. Art. 6, § 3 (notice of the administrative fine) was not read for this record; what a late registration means for the fine is not stated in the quoted paragraphs.","Research only: Flie ships no zone rule and classifies no vehicle (ADR 0035); a company records its own criteria. Not legal advice."],"relationships":[{"type":"SPLIT_FROM","target":"lk-59242c86-0f8a-45a3-943b-0dcd0b8ea561","evidenceIds":["e2"],"note":"Atomic successor: late LEZ registration within the defence period (art. 4, § 2, b 3) and d 2))."}]}
```

## lk-49b21dd1-0da1-4313-bd16-247d28ec5aa5

- inputSha256: `6f9c5f813830dc882a96e570b837aa7db5ec0194ef2850f6f27c96e3592428bb`
- dependencyDigests: `{}`
- passages: ghent-lez-regulation-2026/p-c09e05cc83d7de450a0261d7 (context), ghent-lez-regulation-2026/p-6ac1284ad4d8438556e7d510 (cited), ghent-lez-regulation-2026/p-19493dac4206f7a233a5b8ee (context)

```json
{"schemaVersion":"1.2.0","id":"lk-49b21dd1-0da1-4313-bd16-247d28ec5aa5","kind":"obligation","title":"Ghent LEZ regulation art. 4, § 3, c 4)-5): the holder of the number plate or the applicant reports every change concerning the vehicle to the City of Ghent in writing (preferably by e-mail) within 30 calendar days after the information concerned lapses or changes; if it is found that the permit conditions are no longer met, the LEZ permit is withdrawn without refund; a granted permit qualifies for a refund only in the cases set in the LEZ retribution regulation","jurisdiction":"BE-VLG","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"ghent-lez-regulation-2026","passageId":"p-6ac1284ad4d8438556e7d510","quote":"5) Elke mogelijke wijziging met betrekking tot het voertuig moet door de titularis van de\nnummerplaat of de aanvrager binnen de 30 kalenderdagen na het vervallen of wijzigen van\nde desbetreffende informatie aan de Stad Gent schriftelijk (bij voorkeur via e-mail) worden\ngemeld. Indien vastgesteld wordt dat niet meer aan de toelatingsvoorwaarden voldaan is,\nwordt de LEZ-toelating ingetrokken zonder terugbetaling."},{"id":"e2","sourceId":"ghent-lez-regulation-2026","passageId":"p-6ac1284ad4d8438556e7d510","quote":"4) De verleende LEZ-toelating komt enkel in aanmerking voor terugbetaling in de gevallen\nbepaald in het ‘Retributiereglement voor een lage-emissiezone in Gent’."}],"actor":{"text":"The holder of the number plate or the applicant of a LEZ permit.","evidenceIds":["e1"]},"action":{"text":"Reports every change concerning the vehicle to the City of Ghent in writing (preferably by e-mail).","evidenceIds":["e1"]},"exceptions":[{"text":"Withdrawal without refund when it is found that the permit conditions are no longer met; otherwise a refund only in the cases set by the LEZ retribution regulation.","evidenceIds":["e1","e2"]}],"timing":[{"text":"Changes reported within 30 calendar days after the information concerned lapses or changes.","evidenceIds":["e1"]}],"limitations":["LR5 improvement 2026-12-25: split from lk-a9e81582-7d38-498e-83f4-49d23330be89 (art. 4, § 3, c); this record holds the change-reporting duty and withdrawal without refund (c 5)), with the refund rule of c 4) as context. Definitive approval and validity are lk-57422733-5b05-41f9-b3ab-6fbe1c113c32; transferability is lk-636f7c24-ed0a-4219-bf08-3df708b81f4a. Quotations re-checked against the archived text.","Source: City of Ghent, coordinated text of the 'Reglement voor een lage-emissiezone (LEZ) in Gent' (council 23 April 2019, in force 1 January 2020; amendments listed up to the council of 17 December 2025, in force 1 January 2026), PDF archived with SHA-256 9bdd2c43…e0b32d, no version IDs. The amendment of 26 May 2025 enters into force when the Verapaz bridge is taken into use 'zoals bekendgemaakt op de website van de Stad Gent'; that date is not in the copy. Follow-up 10 December 2026: the city's LEZ page (`ghent-lez-page-verapaz`, guidance, quoted in lk-dc6594b5-4e6a-4e1f-af50-79eee058d9bc) says only that the bridge opened in July 2025, so the exact day the amendment took effect stays unknown. Whether a later amendment exists was not verified.","The extracted passage labels ('Art. 2') for the art. 4 text are mechanical PDF navigation errors: the quoted paragraphs belong to art. 4 (Regels) of the regulation, as its own cross-references (art. 4, § 2, b, 3); art. 4, § 3, a) show.","The regulation applies within the framework of the Flemish LEZ decree (LEZ-decreet) of 27 November 2015 and the Flemish Government decree on low-emission zones (LEZ-besluit) of 26 February 2016; arts. 2 and 4 of the LEZ-besluit, not of the decree, define the admitted categories and the registration duty. Those provisions were not read for this proposition.","Refund cases are set in the LEZ retribution regulation (`ghent-lez-price-regulation-2025-12-17`), not read here.","Research only: Flie ships no zone rule and classifies no vehicle (ADR 0035); a company records its own criteria. Not legal advice."],"relationships":[{"type":"SPLIT_FROM","target":"lk-a9e81582-7d38-498e-83f4-49d23330be89","evidenceIds":["e1"],"note":"Atomic successor: 30-day change report and withdrawal without refund (art. 4, § 3, c 4)-5))."}]}
```

## lk-5687a211-47f8-4445-9c82-6834cb4b31f2

- inputSha256: `53f87894f7e29a2ed7d1d39eeee92841cca011d229745cafbcf5c3147feb4238`
- dependencyDigests: `{}`
- passages: ghent-lez-price-regulation-2025-12-17/p-cc341a0968a19f16c0cd37dd (context), ghent-lez-price-regulation-2025-12-17/p-f8716e1bc5fade973442e0b4 (cited), ghent-lez-price-regulation-2025-12-17/p-2497b8ec86feffe2d3560de2 (context), ghent-lez-price-regulation-2025-12-17/p-d5ec1036420c5933f74d0e71 (cited), ghent-lez-price-regulation-2025-12-17/p-242f7729396231c7282e26a4 (context), ghent-lez-price-regulation-2025-12-17/p-277c3e4ec3dd551f8d059b58 (cited), ghent-lez-price-regulation-2025-12-17/p-efce293da44c093a358a71ea (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5687a211-47f8-4445-9c82-6834cb4b31f2","kind":"definition","title":"Ghent LEZ fee regulation, art. 3 (consolidated to 17 December 2025): the fee regulation distinguishes three tariff classes: A (category M1), B (M2 up to 5 t and N1 up to 3.5 t) and C (M3 above 5 t, N2, N3 and wheeled agricultural or forestry tractors T)","jurisdiction":"BE-VLG","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"ghent-lez-price-regulation-2025-12-17","passageId":"p-f8716e1bc5fade973442e0b4","quote":"Er worden 3 tariefklassen onderscheiden die als volgt zijn ingedeeld:"},{"id":"e2","sourceId":"ghent-lez-price-regulation-2025-12-17","passageId":"p-f8716e1bc5fade973442e0b4","quote":"A M1 Motorvoertuig voor het vervoer van passagiers ontworpen en\ngebouwd met ten hoogste acht zitplaatsen"},{"id":"e3","sourceId":"ghent-lez-price-regulation-2025-12-17","passageId":"p-f8716e1bc5fade973442e0b4","quote":"B M2, N1 Motorvoertuig voor het vervoer van passagiers ontworpen en"},{"id":"e4","sourceId":"ghent-lez-price-regulation-2025-12-17","passageId":"p-f8716e1bc5fade973442e0b4","quote":"gebouwd met meer dan acht zitplaatsen, die van de bestuurder\nniet meegerekend, en met een maximale massa van ten hoogste 5\nton"},{"id":"e5","sourceId":"ghent-lez-price-regulation-2025-12-17","passageId":"p-f8716e1bc5fade973442e0b4","quote":"Motorvoertuig voor het vervoer van goederen ontworpen en\ngebouwd met een maximummassa van ten hoogste 3,5 ton."},{"id":"e6","sourceId":"ghent-lez-price-regulation-2025-12-17","passageId":"p-f8716e1bc5fade973442e0b4","quote":"C M3, N2, N3, T Motorvoertuig voor het vervoer van passagiers ontworpen en"},{"id":"e7","sourceId":"ghent-lez-price-regulation-2025-12-17","passageId":"p-f8716e1bc5fade973442e0b4","quote":"niet meegerekend, en met een maximale massa van meer dan 5\nton; Motorvoertuig voor het vervoer van goederen ontworpen en\ngebouwd met een maximummassa van meer dan 3,5 ton, doch niet\nmeer dan 12 ton;\nMotorvoertuig voor het vervoer van goederen ontworpen en\ngebouwd met een maximummassa van meer dan 12 ton;"},{"id":"e8","sourceId":"ghent-lez-price-regulation-2025-12-17","passageId":"p-f8716e1bc5fade973442e0b4","quote":"Land- en bosbouwtrekkers op wielen."},{"id":"e9","sourceId":"ghent-lez-price-regulation-2025-12-17","passageId":"p-d5ec1036420c5933f74d0e71","quote":"Gewijzigd in de gemeenteraad van 26 mei 2020, 28 juni 2022, 25 september 2023, 19 december\n2023, 17 december 2025"},{"id":"e10","sourceId":"ghent-lez-price-regulation-2025-12-17","passageId":"p-277c3e4ec3dd551f8d059b58","quote":"[gewijzigd gemeenteraad december 2025; treedt in werking 01/01/2026]"}],"actor":{"text":"The City of Ghent, classifying vehicles for the LEZ fee (for example a contractor's car, van or truck).","evidenceIds":["e1"]},"action":{"text":"Classifies vehicles into three tariff classes A, B and C by vehicle category.","evidenceIds":["e1"]},"quantities":[{"text":"Class A: category M1 (passenger vehicles with at most eight seats besides the driver).","evidenceIds":["e2"]},{"text":"Class B: categories M2 (more than eight seats besides the driver, maximum mass at most 5 t) and N1 (goods vehicles with a maximum mass of at most 3.5 t).","evidenceIds":["e3","e4","e5"]},{"text":"Class C: categories M3 (more than eight seats besides the driver, maximum mass above 5 t), N2 (goods vehicles above 3.5 t up to 12 t), N3 (goods vehicles above 12 t) and T (wheeled agricultural and forestry tractors).","evidenceIds":["e6","e7","e8"]}],"limitations":["Source: Ghent municipal fee regulation for the low-emission zone (Retributiereglement voor een lage-emissiezone (LEZ) in Gent), consolidated PDF as amended up to the council decision of 17 December 2025 (published 18 December 2025), archived with SHA-256 c45b921a…; PDF text extracted by Poppler, table columns not visually re-checked against the PDF.","Art. 3 carries no amendment marker in the consolidated text; amendments after 17 December 2025 and force on the review date were not verified. The amounts per class are in art. 4 and are stated in other records.","Under art. 2 the terms of the fee regulation follow the definitions of the Ghent LEZ regulation; that renvoi is stated in lk-2e0b9209-8202-4e4a-9c5e-2cc8cfe24b57. The LEZ regulation was not re-read for this record.","Construction machinery that is not an M, N or T vehicle is not listed in the tariff classes; whether it is subject to the LEZ was not determined.","LR5 improvement 2026-12-25: split from the compound record lk-1e98d88f-b74e-497c-a2d4-5de98253f3db by article; this record states only the tariff classes of art. 3. Quotations re-read against the archived text.","Research proposition, not validated: not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-1e98d88f-b74e-497c-a2d4-5de98253f3db","evidenceIds":["e1","e2","e3","e6"],"note":"Atomic successor of the compound original: tariff classes of art. 3, from the same archived text."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e1","e9","e10"],"note":"Later than strictly necessary. Art. 3 of the Ghent LEZ fee regulation carries no amendment mark and probably applied from 1 January 2020, when the regulation started. But the council also changed the regulation on 28 June 2022 and the archived text does not show which article changed. The date is that of the last change (council of 17 December 2025, art. 4), from which the archived text applies as a whole."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the text amended up to the council of 17 December 2025; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-57422733-5b05-41f9-b3ab-6fbe1c113c32

- inputSha256: `66d88f4994b1f47050783297809be6fe39d23f325f96ac860cb9f051db8f30b3`
- dependencyDigests: `{}`
- passages: ghent-lez-regulation-2026/p-960dfd1afa66b9dd98d32923 (context), ghent-lez-regulation-2026/p-c09e05cc83d7de450a0261d7 (cited), ghent-lez-regulation-2026/p-6ac1284ad4d8438556e7d510 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-57422733-5b05-41f9-b3ab-6fbe1c113c32","kind":"obligation","title":"Ghent LEZ regulation art. 4, § 3, c 1)-2): a LEZ permit is definitive only from the City of Ghent's express written approval, which states its start and end date; its validity can never be longer than the period in which the vehicle qualifies for a LEZ permit under art. 4, § 3; depending on the vehicle category it is issued with a validity of a week, a month, four months or a year","jurisdiction":"BE-VLG","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"ghent-lez-regulation-2026","passageId":"p-c09e05cc83d7de450a0261d7","quote":"1) De LEZ-toelating is pas definitief vanaf de uitdrukkelijke goedkeuring (schriftelijk) ervan\ndoor de Stad Gent. De ingangs- en einddatum van de LEZ-toelating worden vermeld in die\ndefinitieve goedkeuring. De geldigheidsduur van de LEZ-toelating kan echter nooit langer\nzijn dan de periode waarbinnen het motorvoertuig in aanmerking komt voor een LEZ-\ntoelating zoals vermeld in artikel 4, §3 van dit reglement."},{"id":"e2","sourceId":"ghent-lez-regulation-2026","passageId":"p-c09e05cc83d7de450a0261d7","quote":"2) Een LEZ-toelating kan in functie van de voertuigcategorie afgeleverd worden met een\ngeldigheidsduur van een week, een maand, vier maanden of een jaar."}],"actor":{"text":"The City of Ghent, when approving a LEZ permit; applicants and permit holders rely on the approval.","evidenceIds":["e1"]},"action":{"text":"Approves the LEZ permit expressly in writing, stating its start and end date, for a validity of a week, a month, four months or a year depending on the vehicle category.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The permit is definitive only from the city's express written approval; its validity can never exceed the period in which the vehicle qualifies for a LEZ permit under art. 4, § 3.","evidenceIds":["e1"]}],"quantities":[{"text":"Validity of one week, one month, four months or one year depending on the vehicle category.","evidenceIds":["e2"]}],"limitations":["LR5 improvement 2026-12-25: split from lk-a9e81582-7d38-498e-83f4-49d23330be89 (art. 4, § 3, c); this record holds when a permit becomes definitive and its validity (c 1)-2)). Transferability (c 3), with art. 7) is lk-636f7c24-ed0a-4219-bf08-3df708b81f4a; the change-reporting duty, withdrawal without refund and refund cases (c 4)-5)) are lk-49b21dd1-0da1-4313-bd16-247d28ec5aa5. Quotations re-checked against the archived text.","Source: City of Ghent, coordinated text of the 'Reglement voor een lage-emissiezone (LEZ) in Gent' (council 23 April 2019, in force 1 January 2020; amendments listed up to the council of 17 December 2025, in force 1 January 2026), PDF archived with SHA-256 9bdd2c43…e0b32d, no version IDs. The amendment of 26 May 2025 enters into force when the Verapaz bridge is taken into use 'zoals bekendgemaakt op de website van de Stad Gent'; that date is not in the copy. Follow-up 10 December 2026: the city's LEZ page (`ghent-lez-page-verapaz`, guidance, quoted in lk-dc6594b5-4e6a-4e1f-af50-79eee058d9bc) says only that the bridge opened in July 2025, so the exact day the amendment took effect stays unknown. Whether a later amendment exists was not verified.","The extracted passage labels ('Art. 2') for the art. 4 text are mechanical PDF navigation errors: the quoted paragraphs belong to art. 4 (Regels) of the regulation, as its own cross-references (art. 4, § 2, b, 3); art. 4, § 3, a) show.","The regulation applies within the framework of the Flemish LEZ decree (LEZ-decreet) of 27 November 2015 and the Flemish Government decree on low-emission zones (LEZ-besluit) of 26 February 2016; arts. 2 and 4 of the LEZ-besluit, not of the decree, define the admitted categories and the registration duty. Those provisions were not read for this proposition.","Which validity applies to which vehicle category is not stated in the quoted paragraphs.","Research only: Flie ships no zone rule and classifies no vehicle (ADR 0035); a company records its own criteria. Not legal advice."],"relationships":[{"type":"SPLIT_FROM","target":"lk-a9e81582-7d38-498e-83f4-49d23330be89","evidenceIds":["e1","e2"],"note":"Atomic successor: definitive approval and validity of the LEZ permit (art. 4, § 3, c 1)-2))."}]}
```

## lk-579166cc-d483-4536-92a9-cd80a4d0be3c

- inputSha256: `9731852e1b66a48a0caa46076efe94c95bbad0a07c53162752f3bbf0148930df`
- dependencyDigests: `{}`
- passages: ghent-lez-price-regulation-2025-12-17/p-cc6d8401fffea3a3e8403ecf (context), ghent-lez-price-regulation-2025-12-17/p-d8234eed821a693d85d069db (cited), ghent-lez-price-regulation-2025-12-17/p-ad8fdc20788c08cbbaef6367 (context), ghent-lez-price-regulation-2025-12-17/p-d5ec1036420c5933f74d0e71 (cited), ghent-lez-price-regulation-2025-12-17/p-242f7729396231c7282e26a4 (context), ghent-lez-price-regulation-2025-12-17/p-2497b8ec86feffe2d3560de2 (context), ghent-lez-price-regulation-2025-12-17/p-277c3e4ec3dd551f8d059b58 (cited), ghent-lez-price-regulation-2025-12-17/p-efce293da44c093a358a71ea (context)

```json
{"schemaVersion":"1.2.0","id":"lk-579166cc-d483-4536-92a9-cd80a4d0be3c","kind":"deadline","title":"Ghent LEZ fee regulation, art. 7 (consolidated to 17 December 2025): the LEZ fee owed must be paid when access is requested","jurisdiction":"BE-VLG","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"ghent-lez-price-regulation-2025-12-17","passageId":"p-d8234eed821a693d85d069db","quote":"De betaling van de verschuldigde retributie dient te gebeuren bij aanvraag."},{"id":"e2","sourceId":"ghent-lez-price-regulation-2025-12-17","passageId":"p-d5ec1036420c5933f74d0e71","quote":"Gewijzigd in de gemeenteraad van 26 mei 2020, 28 juni 2022, 25 september 2023, 19 december\n2023, 17 december 2025"},{"id":"e3","sourceId":"ghent-lez-price-regulation-2025-12-17","passageId":"p-277c3e4ec3dd551f8d059b58","quote":"[gewijzigd gemeenteraad december 2025; treedt in werking 01/01/2026]"}],"actor":{"text":"The person who owes the fee: the applicant for access to the Ghent LEZ (art. 6, stated in lk-79d3d9b2-f5c1-45a1-8a08-88e4fa2585d4).","evidenceIds":["e1"]},"action":{"text":"Pays the fee owed at the time of the request.","evidenceIds":["e1"]},"timing":[{"text":"Payment is due on application.","evidenceIds":["e1"]}],"limitations":["Source: Ghent municipal fee regulation for the low-emission zone (Retributiereglement voor een lage-emissiezone (LEZ) in Gent), consolidated PDF as amended up to the council decision of 17 December 2025 (published 18 December 2025), archived with SHA-256 c45b921a…; PDF text extracted by Poppler, table columns not visually re-checked against the PDF.","Art. 7 carries no amendment marker in the consolidated text; amendments after 17 December 2025 and force on the review date were not verified.","For Flie: a vehicle or trip record could hold the admission period and payment reference as company data; Flie must not state that a vehicle has access.","LR5 improvement 2026-12-25: split from the compound record lk-2584fe2e-9903-42fb-af36-060dfa8471bd by article; this record states only the payment moment of art. 7. Quotation re-read against the archived text.","Research proposition, not validated: not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-2584fe2e-9903-42fb-af36-060dfa8471bd","evidenceIds":["e1"],"note":"Atomic successor of the compound original: payment on application (art. 7), from the same archived text."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e1","e2","e3"],"note":"Later than strictly necessary. Art. 7 of the Ghent LEZ fee regulation carries no amendment mark and probably applied from 1 January 2020, when the regulation started. But the council also changed the regulation on 28 June 2022 and the archived text does not show which article changed. The date is that of the last change (council of 17 December 2025, art. 4), from which the archived text applies as a whole."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the text amended up to the council of 17 December 2025; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-79d3d9b2-f5c1-45a1-8a08-88e4fa2585d4

- inputSha256: `7470660b1512c6b4262b8d5d665520ea79eb770bfb7418b239a473c700ec2d21`
- dependencyDigests: `{}`
- passages: ghent-lez-price-regulation-2025-12-17/p-e199ba0cca80be565c94a34a (context), ghent-lez-price-regulation-2025-12-17/p-cc6d8401fffea3a3e8403ecf (cited), ghent-lez-price-regulation-2025-12-17/p-d8234eed821a693d85d069db (context), ghent-lez-price-regulation-2025-12-17/p-d5ec1036420c5933f74d0e71 (cited), ghent-lez-price-regulation-2025-12-17/p-242f7729396231c7282e26a4 (context), ghent-lez-price-regulation-2025-12-17/p-2497b8ec86feffe2d3560de2 (context), ghent-lez-price-regulation-2025-12-17/p-277c3e4ec3dd551f8d059b58 (cited), ghent-lez-price-regulation-2025-12-17/p-efce293da44c093a358a71ea (context)

```json
{"schemaVersion":"1.2.0","id":"lk-79d3d9b2-f5c1-45a1-8a08-88e4fa2585d4","kind":"obligation","title":"Ghent LEZ fee regulation, art. 6 (consolidated to 17 December 2025): the LEZ fees are owed by the applicant for access to the Ghent low-emission zone; the registration-plate holder and the driver of the vehicle concerned are jointly and severally liable for payment of the fee owed","jurisdiction":"BE-VLG","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"ghent-lez-price-regulation-2025-12-17","passageId":"p-cc6d8401fffea3a3e8403ecf","quote":"De retributies bedoeld in dit reglement zijn verschuldigd door de aanvrager van de toegang tot de\nlage-emissiezone. De titularis van de nummerplaat en de bestuurder van het betrokken voertuig\nzijn hoofdelijk gehouden tot betaling van de verschuldigde retributie."},{"id":"e2","sourceId":"ghent-lez-price-regulation-2025-12-17","passageId":"p-d5ec1036420c5933f74d0e71","quote":"Gewijzigd in de gemeenteraad van 26 mei 2020, 28 juni 2022, 25 september 2023, 19 december\n2023, 17 december 2025"},{"id":"e3","sourceId":"ghent-lez-price-regulation-2025-12-17","passageId":"p-277c3e4ec3dd551f8d059b58","quote":"[gewijzigd gemeenteraad december 2025; treedt in werking 01/01/2026]"}],"actor":{"text":"The applicant for access to the Ghent LEZ; the registration-plate holder and the driver of the vehicle concerned are jointly and severally liable (for a company vehicle registered in the company's name: the company as holder and the employee driving).","evidenceIds":["e1"]},"action":{"text":"Owes the fee; the plate holder and the driver are jointly and severally bound to pay it.","evidenceIds":["e1"]},"limitations":["Source: Ghent municipal fee regulation for the low-emission zone (Retributiereglement voor een lage-emissiezone (LEZ) in Gent), consolidated PDF as amended up to the council decision of 17 December 2025 (published 18 December 2025), archived with SHA-256 c45b921a…; PDF text extracted by Poppler, table columns not visually re-checked against the PDF.","Art. 6 carries no amendment marker in the consolidated text; amendments after 17 December 2025 and force on the review date were not verified.","This regulation concerns the fee only; it does not deal with sanctions for entering the LEZ without access, which were not read for this record.","LR5 improvement 2026-12-25: split from the compound record lk-2584fe2e-9903-42fb-af36-060dfa8471bd by article; this record states only the debtor and the joint and several liability of art. 6. Quotation re-read against the archived text.","Research proposition, not validated: not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-2584fe2e-9903-42fb-af36-060dfa8471bd","evidenceIds":["e1"],"note":"Atomic successor of the compound original: debtor and joint and several liability (art. 6), from the same archived text."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e1","e2","e3"],"note":"Later than strictly necessary. Art. 6 of the Ghent LEZ fee regulation carries no amendment mark and probably applied from 1 January 2020, when the regulation started. But the council also changed the regulation on 28 June 2022 and the archived text does not show which article changed. The date is that of the last change (council of 17 December 2025, art. 4), from which the archived text applies as a whole."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the text amended up to the council of 17 December 2025; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-824b16a0-dd6f-40d7-86a0-9ea56788966c

- inputSha256: `c7a50ee4f37ca78b1a118f1649dbc2122ea43878516d6d09a08113ad8674c1f1`
- dependencyDigests: `{}`
- passages: flemish-lez-decree-2015/p-223bde785245491726227446 (context), flemish-lez-decree-2015/p-b393dce7e28eb2b98af31678 (cited), flemish-lez-decree-2015/p-d3541c15746e7eaee55773c6 (context), flemish-supplementary-traffic-regulations-decree-2008-05-16/p-0c226cbc231005e4f753bca8 (context), flemish-supplementary-traffic-regulations-decree-2008-05-16/p-5736b664188779a284f8df12 (cited), flemish-supplementary-traffic-regulations-decree-2008-05-16/p-3125e58fabc409bc9d5139c9 (cited), flemish-supplementary-traffic-regulations-decree-2008-05-16/p-39c0b730522ee33b08f67242 (context), flemish-supplementary-traffic-regulations-decree-2008-05-16/p-c4b5c293552bad510c250e43 (cited), flemish-supplementary-traffic-regulations-decree-2008-05-16/p-acdcc323c1d8e63d83885564 (context), flemish-supplementary-traffic-regulations-decree-2008-05-16/p-028d9b04174da38322faa5a4 (context), flemish-supplementary-traffic-regulations-decree-2008-05-16/p-44f7e9e233a6a0c33e63aefc (cited), flemish-supplementary-traffic-regulations-decree-2008-05-16/p-0c3ae8d803aed96d20c5818e (context), flemish-lez-government-decree-2016/p-7ec2adc337ffd1ad0a236fe7 (context), flemish-lez-government-decree-2016/p-73690381e41ae8e949c5f69c (cited), flemish-lez-government-decree-2016/p-f8a1c6741efd42183cf353ef (context)

```json
{"schemaVersion":"1.2.0","id":"lk-824b16a0-dd6f-40d7-86a0-9ea56788966c","kind":"obligation","title":"Flemish LEZ decree of 27 November 2015, art. 3 § 3 (version from 1 March 2016), with arts. 4, 7 and 10 of the decree of 16 May 2008 (versions from 5 April 2009): the LEZ traffic signs F 117 and F 118 are placed under the decree of 16 May 2008; where the signs of a municipal LEZ must be placed on a regional road, art. 4 of that decree always applies, so the municipality's supplementary regulation is submitted to the Flemish Government, which may approve, refuse, modify or replace it, and it enters into force only after approval, modification or replacement or after 60 days without decision; signs are placed by the road authority (the Government may allow the municipality to place them on regional roads) and their cost is borne by the authority that placed them","jurisdiction":"BE-VLG","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"flemish-lez-decree-2015","passageId":"p-b393dce7e28eb2b98af31678","versionId":"1278502","versionStart":"2016-03-01","quote":"Het plaatsen van de verkeersborden betreffende de LEZ, meer bepaald de verkeersborden F 117 en F 118, vermeld in artikel 71.2 van het koninklijk besluit van 1 december 1975 houdende algemeen reglement op de politie van het wegverkeer en van het gebruik van de openbare weg, gebeurt conform de bepalingen van het decreet van 16 mei 2008 betreffende de aanvullende reglementen op het wegverkeer en de plaatsing en bekostiging van de verkeerstekens."},{"id":"e2","sourceId":"flemish-lez-decree-2015","passageId":"p-b393dce7e28eb2b98af31678","versionId":"1278502","versionStart":"2016-03-01","quote":"Als de verkeersborden betreffende de LEZ die ingevoerd werd door de gemeente overeenkomstig paragraaf 2 geplaatst moeten worden op een gewestweg, is artikel 4 van het voormelde decreet altijd van toepassing."},{"id":"e3","sourceId":"flemish-supplementary-traffic-regulations-decree-2008-05-16","passageId":"p-5736b664188779a284f8df12","versionId":"1108478","versionStart":"2009-04-05","quote":"§ 1. Onverminderd artikel 3 en onder voorbehoud van artikel 6, kan de gemeente aanvullende reglementen vaststellen op de gewest- en provinciewegen die zich op haar grondgebied bevinden, met uitzondering van de autosnelwegen."},{"id":"e4","sourceId":"flemish-supplementary-traffic-regulations-decree-2008-05-16","passageId":"p-3125e58fabc409bc9d5139c9","versionId":"1108478","versionStart":"2009-04-05","quote":"§ 2. Het aanvullend reglement, vermeld in § 1, wordt ter goedkeuring voorgelegd aan de Vlaamse Regering."},{"id":"e5","sourceId":"flemish-supplementary-traffic-regulations-decree-2008-05-16","passageId":"p-3125e58fabc409bc9d5139c9","versionId":"1108478","versionStart":"2009-04-05","quote":"De gemeente vermeldt bij haar goedkeuringsaanvraag de locaties waar ze de verkeersborden ter uitvoering van het aanvullend reglement plaatst."},{"id":"e6","sourceId":"flemish-supplementary-traffic-regulations-decree-2008-05-16","passageId":"p-3125e58fabc409bc9d5139c9","versionId":"1108478","versionStart":"2009-04-05","quote":"Het aanvullend reglement kan pas in werking treden nadat de Vlaamse Regering een beslissing genomen heeft als vermeld in het derde lid, 1°, 3° of 4°."},{"id":"e7","sourceId":"flemish-supplementary-traffic-regulations-decree-2008-05-16","passageId":"p-3125e58fabc409bc9d5139c9","versionId":"1108478","versionStart":"2009-04-05","quote":"Als de Vlaamse Regering binnen een termijn van 60 dagen vanaf de kennisgeving van het aanvullend reglement niet heeft beslist, wordt het aanvullend reglement geacht te zijn goedgekeurd."},{"id":"e8","sourceId":"flemish-supplementary-traffic-regulations-decree-2008-05-16","passageId":"p-c4b5c293552bad510c250e43","versionId":"1108481","versionStart":"2009-04-05","quote":"De verkeerstekens worden geplaatst door de overheid die het beheer over de weg heeft."},{"id":"e10","sourceId":"flemish-supplementary-traffic-regulations-decree-2008-05-16","passageId":"p-c4b5c293552bad510c250e43","versionId":"1108481","versionStart":"2009-04-05","quote":"In afwijking van de vorige leden, kan de Vlaamse Regering onder de door haar gestelde voorwaarden de gemeente eveneens toelaten verkeerstekens te plaatsen op provincie- of gewestwegen"},{"id":"e11","sourceId":"flemish-supplementary-traffic-regulations-decree-2008-05-16","passageId":"p-44f7e9e233a6a0c33e63aefc","versionId":"1108484","versionStart":"2009-04-05","quote":"De kosten, verbonden aan het plaatsen, onderhouden en vernieuwen van de verkeerstekens, worden gedragen door de overheid die ze heeft geplaatst."},{"id":"e12","sourceId":"flemish-supplementary-traffic-regulations-decree-2008-05-16","passageId":"p-3125e58fabc409bc9d5139c9","versionId":"1108478","versionStart":"2009-04-05","quote":"De Vlaamse Regering kan het aanvullend reglement :"},{"id":"e9","sourceId":"flemish-lez-government-decree-2016","passageId":"p-73690381e41ae8e949c5f69c","versionId":"1286759","versionStart":"2016-03-01","quote":"De volgende regelgevende teksten treden in werking op 1 maart 2016:\n1° het decreet van 27 november 2015;"}],"actor":{"text":"The municipality that introduces a LEZ (for its supplementary regulation on a regional road), the Flemish Government (approval) and the road authority that places the signs.","evidenceIds":["e2","e4","e8"]},"action":{"text":"The LEZ traffic signs F 117 and F 118 are placed under the decree of 16 May 2008; for a municipal LEZ whose signs must be placed on a regional road, the municipality's supplementary regulation goes through the approval procedure of art. 4 of that decree.","evidenceIds":["e1","e2","e4"]},"conditions":[{"text":"Where the signs of a LEZ introduced by the municipality under art. 3 § 2 must be placed on a regional road, art. 4 of the decree of 16 May 2008 always applies.","evidenceIds":["e2"]},{"text":"Under art. 4 of the decree of 16 May 2008, the municipal supplementary regulation on a regional road is submitted to the Flemish Government for approval, with the locations of the signs; the Government may approve, refuse, modify or replace it; it can enter into force only after approval, modification or replacement, and it is deemed approved if the Government has not decided within 60 days of notification.","evidenceIds":["e3","e4","e5","e12","e6","e7"]},{"text":"Under art. 7 of the decree of 16 May 2008, traffic signs are placed by the authority managing the road; by derogation the Flemish Government may, on its conditions, allow the municipality to place signs on provincial or regional roads.","evidenceIds":["e8","e10"]},{"text":"Under art. 10, first sentence, of the decree of 16 May 2008, the authority that placed the signs bears the cost of placing, maintaining and renewing them.","evidenceIds":["e11"]}],"timing":[{"text":"Government decision within 60 days of notification of the supplementary regulation, otherwise deemed approved.","evidenceIds":["e7"]},{"text":"Art. 3 of the LEZ decree in its version from 1 March 2016; arts. 4, 7 and 10 of the decree of 16 May 2008 in their versions from 5 April 2009 (Codex version dates).","evidenceIds":["e1","e2","e3","e8","e11","e9"]}],"quantities":[{"text":"60 days for the Government's decision.","evidenceIds":["e7"]}],"limitations":["Successors of lk-2fb046b9-1a83-4e02-8d54-e3c86deda756: lk-cda69a76-110c-42b2-aea0-e9dda4edbbfa (definition of a LEZ, art. 3 § 1), lk-810739b7-e49f-420a-9bc5-a24cfed73d81 (municipal power to introduce a LEZ, art. 3 § 2), lk-489bc03b-d974-4afb-b34e-cc17de8b0584 (Flemish Government sets the vehicles admitted without more and the cases of mandatory registration, art. 4 § 1), lk-83e530f3-243f-48c3-9289-1e1422f3aa2f (municipal ban or discouraging conditions for other vehicles, art. 4 § 2) and lk-824b16a0-dd6f-40d7-86a0-9ea56788966c (placing of the LEZ traffic signs, art. 3 § 3, with arts. 4, 7 and 10 of the decree of 16 May 2008).","Archived Codex Vlaanderen consolidation of the Flemish decree of 27 November 2015 on low-emission zones (source flemish-lez-decree-2015, SHA-256 fe615328…); the article versions quoted carry no end date in the copy. Whether they are still the versions in force on 25 December 2026, and any amendment after the copy was made, was not verified.","The decree of 16 May 2008 was read in its Codex copy (article versions from 5 April 2009) only for arts. 4, 7 and 10; art. 4 § 1 is subject to arts. 3 and 6 of that decree, which are not stated here. Its art. 8, on marking works and obstructions on the public road, is in the successors of lk-141dd9e1-aef5-4ddb-ae25-59cef321576c. The Highway Code (art. 71.2) was not read; the meaning of signs F 117 and F 118 (start and end of the zone) is an assumption from the general context, not from these quotations.","LR5 improvement 2026-12-25: split from the compound record lk-2fb046b9-1a83-4e02-8d54-e3c86deda756; this record states only the placing of the LEZ traffic signs (art. 3 § 3, both paragraphs) with arts. 4, 7 and 10, first sentence, of the decree of 16 May 2008, adding the approval procedure of art. 4 that art. 3 § 3, second paragraph, makes applicable on regional roads. Quotations re-read against the archived text.","Research proposition, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-2fb046b9-1a83-4e02-8d54-e3c86deda756","evidenceIds":["e1","e2"],"note":"Atomic successor of the compound original: the placing of the LEZ traffic signs, from the same archived texts."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2016-03-01","evidenceIds":["e9","e1","e2"],"note":"Art. 9 of the Flemish Government decree of 26 February 2016 puts the LEZ decree of 27 November 2015 in force on 1 March 2016; the quoted article version dates from that day, with no later version in the archived copy. A given zone starts only with the regulation of its municipality. The quoted arts. 4, 7 and 10 of the decree of 16 May 2008 are older (5 April 2009)."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-c9b3b267-c6fa-4b9f-8c4a-f6fb544120ff

- inputSha256: `98e999a00a709fdb095af56cd9f0bcd5b61b8d1b673fc5a265b8af4f09d9db88`
- dependencyDigests: `{}`
- passages: ghent-lez-price-regulation-2025-12-17/p-d8234eed821a693d85d069db (context), ghent-lez-price-regulation-2025-12-17/p-ad8fdc20788c08cbbaef6367 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-c9b3b267-c6fa-4b9f-8c4a-f6fb544120ff","kind":"financial","title":"Ghent LEZ fee regulation, art. 8 (as amended by the council in September 2023, in force 1 October 2023; consolidated to 17 December 2025): where a reminder is needed for an unpaid LEZ fee, it is sent by registered letter and EUR 20 administrative costs are charged; the full amount owed is recovered by a writ of execution under art. 177, second paragraph, of the Local Government Decree of 22 December 2017 or, where applicable, through the courts","jurisdiction":"BE-VLG","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"ghent-lez-price-regulation-2025-12-17","passageId":"p-ad8fdc20788c08cbbaef6367","quote":"Wanneer een aanmaning vereist is, wordt deze aangetekend verstuurd en worden 20 euro\nadministratiekosten aangerekend. Het volledig verschuldigde bedrag zal ingevorderd worden via\ndwangbevel overeenkomstig artikel 177, tweede lid van het Decreet Lokaal Bestuur van 22\ndecember 2017, of in voorkomend geval langs gerechtelijke weg"},{"id":"e2","sourceId":"ghent-lez-price-regulation-2025-12-17","passageId":"p-ad8fdc20788c08cbbaef6367","quote":"Inning [gewijzigd gemeenteraad september 2023; treedt in werking 01/10/2023]"}],"actor":{"text":"The City of Ghent as the authority levying the fee, collecting an unpaid LEZ fee; art. 8 is worded in the passive voice and does not name the sender of the reminder.","evidenceIds":["e1"]},"action":{"text":"Any required reminder is sent by registered letter with EUR 20 administrative costs charged, and the full amount owed is recovered by writ of execution (art. 177, second paragraph, Local Government Decree of 22 December 2017) or, where applicable, through the courts.","evidenceIds":["e1"]},"conditions":[{"text":"The registered reminder and its costs apply where a reminder is needed.","evidenceIds":["e1"]}],"timing":[{"text":"Art. 8 as amended by the council in September 2023 applies from 1 October 2023.","evidenceIds":["e2"]}],"quantities":[{"text":"EUR 20 administrative costs for a registered reminder.","evidenceIds":["e1"]}],"limitations":["Source: Ghent municipal fee regulation for the low-emission zone (Retributiereglement voor een lage-emissiezone (LEZ) in Gent), consolidated PDF as amended up to the council decision of 17 December 2025 (published 18 December 2025), archived with SHA-256 c45b921a…; PDF text extracted by Poppler, table columns not visually re-checked against the PDF.","Art. 177 of the Local Government Decree of 22 December 2017 was not read; the writ procedure is only referred to here. Amendments of art. 8 after 17 December 2025 and force on the review date were not verified.","LR5 improvement 2026-12-25: split from the compound record lk-2584fe2e-9903-42fb-af36-060dfa8471bd by article; this record states only the collection rule of art. 8. Quotations re-read against the archived text.","Research proposition, not validated: not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-2584fe2e-9903-42fb-af36-060dfa8471bd","evidenceIds":["e1"],"note":"Atomic successor of the compound original: reminder costs and recovery (art. 8), from the same archived text."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-10-01","evidenceIds":["e2"],"note":"Art. 8 of the Ghent LEZ fee regulation, as changed by the council in September 2023, applies from this day. An earlier wording applied before and is not archived. The regulation indexes its tariffs every year from 2027; it does not say that the EUR 20 costs are such a tariff. Art. 177 of the Local Government Decree, to which art. 8 refers, was not dated."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the text amended up to the council of 17 December 2025; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### ghent-lez-regulation-2026 p-ff75d65b2c46d4343b1809e8 (cited by lk-0226fd8c-ded8-43fc-ac0d-ff16faecda1c, lk-428bbdb2-2450-442b-aa2f-c5e4789219d9)

```text
d. Vergoeding registratie
[gewijzigd gemeenteraad 28/06/2022; treedt in werking 01/07/2022]
1) De registratie bedoeld in artikel 4, §2, b, 2) van dit reglement is kosteloos.
2) Het retributietarief voor de laattijdige registratie bedoeld in artikel 4, §2, b, 3) van dit
reglement wordt door de gemeenteraad vastgesteld in het ‘Retributiereglement voor een
lage-emissiezone in Gent’.
Toegelaten motorvoertuigen mits LEZ-toelating
[gewijzigd gemeenteraad 28/06/2022; treedt in werking 01/07/2022]
[gewijzigd gemeenteraad december 2023; treedt in werking 27/04/2024]
[gewijzigd gemeenteraad december 2025; treedt in werking 01/01/2026]]
a. Motorvoertuigen die in aanmerking komen voor een LEZ-toelating
1) In toepassing van artikel 4, §2 van het LEZ-decreet komen bepaalde motorvoertuigen, die
niet vallen onder de registratieplicht in aanmerking voor een LEZ-toelating.
2) Volgende motorvoertuigen komen in aanmerking voor een LEZ-toelating:
(a) de motorvoertuigen die vallen onder de categorie M of N met een dieselmotor die voldoet
aan Euronorm 4 of IV;
(b) de motorvoertuigen die vallen onder de categorie M of N met een dieselmotor die voldoet
aan Euronorm 3 of III, én: (i) die blijkens bouw, uitrusting of andere permanente kenmerken
speciaal zijn uitgerust voor toezicht, controle en onderhoud van infrastructuur en installaties
van algemeen belang; (ii) die, door of in opdracht van het leger, de politiediensten, de
```

### ghent-lez-regulation-2026 p-960dfd1afa66b9dd98d32923 (cited by lk-0226fd8c-ded8-43fc-ac0d-ff16faecda1c, lk-428bbdb2-2450-442b-aa2f-c5e4789219d9, lk-57422733-5b05-41f9-b3ab-6fbe1c113c32)

```text
wegbeheerder, de civiele bescherming of de brandweer, gebruikt worden voor noodsituaties
of voor reddingsoperaties; (iii) die bedoeld zijn voor ambulante handel en markten of foren.
(c) de motorvoertuigen die vallen onder de categorie M of N met een dieselmotor die voldoet
aan Euronorm 2 of II of Euronorm 1 of I of zonder gekende Euronorm (0), of met een
benzinemotor die voldoet aan Euronorm 1 of I of zonder gekende Euronorm (0) én die
bedoeld zijn voor ambulante handel en markten of foren.
(d) de motorvoertuigen die vallen onder categorie M of N en die gebruikt worden voor
ceremonieel vervoer.
b. Procedure en voorwaarden
1) De LEZ-toelating kan ten vroegste 4 maanden vóór het betreden van de lage-emissiezone
en uiterlijk de kalenderdag na het betreden van de lage-emissiezone aangevraagd worden.
Reglement voor een lage-emissiezone (LEZ) in Gent - pag 6 van 10
2) De aanvraag kan gebeuren via de website van Stad Gent of via het fysiek loket. Om op
geldige wijze een LEZ-toelating aan te vragen, moet:
(a) de aanvrager bewijzen dat het betreffende motorvoertuig waarvoor de aanvraag gebeurt
onder één van de categorieën van artikel 4, §3, a van dit reglement valt. De aanvrager voegt
bij zijn aanvraag alle dan nodige, relevante bewijsstukken toe.
(b) de vergoeding bedoeld in het ‘Retributiereglement voor een lage-emissiezone in Gent’
betaald zijn bij aanvraag.
3) De aanvraag van een LEZ-toelating zal pas in behandeling worden genomen vanaf het
```

### ghent-lez-regulation-2026 p-c09e05cc83d7de450a0261d7 (cited by lk-0226fd8c-ded8-43fc-ac0d-ff16faecda1c, lk-49b21dd1-0da1-4313-bd16-247d28ec5aa5, lk-57422733-5b05-41f9-b3ab-6fbe1c113c32)

```text
moment dat de voormelde vergoeding ontvangen werd. Na ontvangst van de betaling zal
de Stad Gent binnen een termijn van 14 kalenderdagen aan de aanvrager meedelen of de
LEZ-toelating goedgekeurd dan wel afgekeurd werd.
4) Onvolledige en foutieve aanvragen worden afgewezen. De reeds betaalde vergoeding
wordt binnen de 30 kalenderdagen na ontvangst van de relevante rekeninggegevens
terugbetaald aan de persoon die de betaling verricht heeft.
5) Het betreden van de lage-emissiezone alvorens het formeel bekomen van de LEZ-toelating
gebeurt op eigen risico.
c. Geldigheidsduur van de LEZ-toelating
1) De LEZ-toelating is pas definitief vanaf de uitdrukkelijke goedkeuring (schriftelijk) ervan
door de Stad Gent. De ingangs- en einddatum van de LEZ-toelating worden vermeld in die
definitieve goedkeuring. De geldigheidsduur van de LEZ-toelating kan echter nooit langer
zijn dan de periode waarbinnen het motorvoertuig in aanmerking komt voor een LEZ-
toelating zoals vermeld in artikel 4, §3 van dit reglement.
2) Een LEZ-toelating kan in functie van de voertuigcategorie afgeleverd worden met een
geldigheidsduur van een week, een maand, vier maanden of een jaar.
3) De verleende LEZ-toelating is enkel in de volgende gevallen overdraagbaar:
(a) Bij diefstal van de nummerplaat of verplichte vervanging van de nummerplaat is voor
hetzelfde voertuig bij dezelfde kentekenhouder een overdracht van de betaalde
toelating mogelijk naar de nieuwe nummerplaat mits de vraag wordt gesteld aan de
```

### ghent-lez-regulation-2026 p-6ac1284ad4d8438556e7d510 (cited by lk-0226fd8c-ded8-43fc-ac0d-ff16faecda1c, lk-49b21dd1-0da1-4313-bd16-247d28ec5aa5, lk-57422733-5b05-41f9-b3ab-6fbe1c113c32)

```text
verlener van de toelating, mits staving van de verplichte vervanging van de
nummerplaat of het attest van aangifte bij de politie van de diefstal.
(b) Bij overlijden van de kentekenhouder is een overdracht van de betaalde toelating naar
een persoon woonachtig op hetzelfde domicilieadres van de overleden kentekenhouder
mogelijk, dit voor hetzelfde voertuig mits het voorleggen van de nodige
stavingsstukken.
Reglement voor een lage-emissiezone (LEZ) in Gent - pag 7 van 10
4) De verleende LEZ-toelating komt enkel in aanmerking voor terugbetaling in de gevallen
bepaald in het ‘Retributiereglement voor een lage-emissiezone in Gent’.
5) Elke mogelijke wijziging met betrekking tot het voertuig moet door de titularis van de
nummerplaat of de aanvrager binnen de 30 kalenderdagen na het vervallen of wijzigen van
de desbetreffende informatie aan de Stad Gent schriftelijk (bij voorkeur via e-mail) worden
gemeld. Indien vastgesteld wordt dat niet meer aan de toelatingsvoorwaarden voldaan is,
wordt de LEZ-toelating ingetrokken zonder terugbetaling.
d. Vergoeding LEZ-toelating
De retributietarieven worden door de gemeenteraad vastgesteld in het ‘Retributiereglement
voor een lage-emissiezone in Gent’. De tenuitvoerlegging, met inbegrip van de oplegging en de
inning, gebeurt door Stad Gent. Deze zal de retributies voor de LEZ-toelatingen in eigen naam en
voor eigen rekening innen.
Toegelaten motorvoertuigen mits LEZ-dagpas
```

### ghent-lez-price-regulation-2025-12-17 p-d5ec1036420c5933f74d0e71 (cited by lk-2e0b9209-8202-4e4a-9c5e-2cc8cfe24b57, lk-5687a211-47f8-4445-9c82-6834cb4b31f2, lk-579166cc-d483-4536-92a9-cd80a4d0be3c, lk-79d3d9b2-f5c1-45a1-8a08-88e4fa2585d4)

```text
Retributiereglement voor een lage-
emissiezone (LEZ) in Gent
Goedgekeurd in de gemeenteraad van 23 april 2019 (treedt in werking op 1 januari 2020)
Gewijzigd in de gemeenteraad van 26 mei 2020, 28 juni 2022, 25 september 2023, 19 december
2023, 17 december 2025
Bekendgemaakt op 25 april 2019, 28 mei 2020, 29 juni 2022, 27 september 2023, 20 december
2023, 18 december 2025
```

### ghent-lez-price-regulation-2025-12-17 p-242f7729396231c7282e26a4 (cited by lk-2e0b9209-8202-4e4a-9c5e-2cc8cfe24b57, lk-5687a211-47f8-4445-9c82-6834cb4b31f2, lk-579166cc-d483-4536-92a9-cd80a4d0be3c, lk-79d3d9b2-f5c1-45a1-8a08-88e4fa2585d4)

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

### ghent-lez-price-regulation-2025-12-17 p-cc341a0968a19f16c0cd37dd (cited by lk-2e0b9209-8202-4e4a-9c5e-2cc8cfe24b57, lk-5687a211-47f8-4445-9c82-6834cb4b31f2)

```text
Artikel 2. Definities
De begrippen in onderhavig reglement moeten worden begrepen in de betekenis van en volgens de
definities van bovenvermeld LEZ-reglement en eventuele latere wijzigingen ervan.
```

### ghent-lez-price-regulation-2025-12-17 p-f8716e1bc5fade973442e0b4 (cited by lk-2e0b9209-8202-4e4a-9c5e-2cc8cfe24b57, lk-5687a211-47f8-4445-9c82-6834cb4b31f2)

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

### ghent-lez-regulation-2026 p-3bbfd3e14c9f560ae45554c7 (context by lk-428bbdb2-2450-442b-aa2f-c5e4789219d9)

```text
Artikel 2. Definities
[gewijzigd gemeenteraad mei 2020; treedt in werking 15/06/2020]
[gewijzigd gemeenteraad 28/06/2022; treedt in werking 01/07/2022]
[gewijzigd gemeenteraad december 2023; treedt in werking 27/04/2024]
In dit reglement hebben de onderstaande termen de ernaast vermelde betekenis.
Lage-emissiezone (LEZ): een lage-emissiezone (afgekort LEZ) is een zone waarin voor de leefbaarheid,
in het bijzonder ter beperking van milieu- en gezondheidshinder door een slechte luchtkwaliteit, een
selectief toelatingsbeleid voor motorvoertuigen wordt gehanteerd in relatie tot de door die
voertuigen veroorzaakte milieuhinder.
LEZ-decreet: het “Decreet betreffende lage-emissiezones" van 27 november 2015 en latere
wijzigingen van dit decreet.
LEZ-besluit: het “Besluit van de Vlaamse regering betreffende lage-emissiezones” van 26 februari
2016 en latere wijzigingen van dit besluit.
LEZ-registratie:
- de registratie van de nodige voertuiggegevens wanneer de Stad Gent niet automatisch over
deze gegevens kan beschikken overeenkomstig artikel 4, §1 van het LEZ-besluit;
- de registratie bij de stad met het oog op het bekomen van een aanpassing van de
emissienorm, de categorie of het brandstoftype van het voertuig in de LEZ-databank
overeenkomstig artikel 2, §5 van het LEZ-besluit.
Deze registratie dient te gebeuren uiterlijk de kalenderdag nadat het voertuig de LEZ heeft betreden.
```

### ghent-lez-regulation-2026 p-38f3f0581f323f662a4330c8 (cited by lk-428bbdb2-2450-442b-aa2f-c5e4789219d9)

```text
Laattijdige registratie: de registratie van de nodige voertuiggegevens overeenkomstig artikel 2, §5
en artikel 4, §2 van het LEZ-besluit, buiten de daarvoor voorziene termijn van 1 kalenderdag na het
betreden van de LEZ, wanneer de Stad Gent niet automatisch over deze gegevens kan beschikken.
De laattijdige registratie is onderworpen aan aanvullende voorwaarden, zoals bepaald in artikel 4, §2,
b, 3) van dit reglement.
LEZ-toelating: een betalende tijdelijke toelating die een specifiek motorvoertuig toegang verschaft
tot de LEZ. De retributietarieven zijn opgenomen in het ‘Retributiereglement voor een lage-
emissiezone in Gent’.
LEZ-dagpas: een betalende toelating die een specifiek motorvoertuig toegang verschaft tot de lage-
emissiezone en enkel geldig is op de kalenderdag waarvoor de LEZ-dagpas werd aangekocht tot en
met 6.00 uur van de kalenderdag nadien. De retributietarieven zijn opgenomen in het
‘Retributiereglement voor een lage-emissiezone in Gent’.
LEZ-databank: de in artikel 5 van het LEZ-decreet bedoelde databank waarin de gegevens
noodzakelijk voor het toezicht op de LEZ-reglementering worden verzameld.
LEZ-toezichthouder: de instantie of personeelsleden ervoor bevoegd om toezicht uit te oefenen op
de naleving van de LEZ-reglementering en om de overtredingen van die reglementering in een verslag
van vaststelling op te nemen. De Vlaamse Regering kan nadere regels betreffende de vorm en de
inhoud van het verslag van vaststelling bepalen.
Beboetingsambtenaar: De persoon die belast is met het opleggen van de administratieve geldboete
en die hiertoe aangesteld is door de gemeenteraad.
```

### ghent-lez-regulation-2026 p-29d300aa4e02604a7fa5b310 (context by lk-428bbdb2-2450-442b-aa2f-c5e4789219d9)

```text
Reglement voor een lage-emissiezone (LEZ) in Gent - pag 2 van 10
Euronormverificatie: De controle van de euronorm van een voertuig op basis van de COC-code die
terug te vinden is op het conformiteitsattest van het motorvoertuig, of op basis van een testverslag
zoals door de regelgeving inzake lage-emissiezones bepaald.
Motorvoertuigen van de categorie M: de motorvoertuigen die vallen onder de categorie M, vermeld
in artikel 1, §1, van het koninklijk besluit van 15 maart 1968, houdende algemeen reglement op de
technische eisen waaraan de auto's, hun aanhangwagens, hun onderdelen en hun
veiligheidstoebehoren moeten voldoen, met inbegrip van de motorvoertuigen voor speciale
doeleinden, vermeld in artikel 1, §1,9 van voormeld koninklijk besluit, voor zover deze
motorvoertuigen onder het toepassingsgebied van de categorie M vallen.
Motorvoertuigen van de categorie N: de motorvoertuigen die vallen onder de categorie N, vermeld
in artikel 1, §1, van het koninklijk besluit van 15 maart 1968, houdende algemeen reglement op de
technische eisen waaraan de auto's, hun aanhangwagens, hun onderdelen en hun
veiligheidstoebehoren moeten voldoen met inbegrip van de motorvoertuigen voor speciale
doeleinden, vermeld in artikel 1, §1,9 van voormeld koninklijk besluit, voor zover deze
motorvoertuigen onder het toepassingsgebied van de categorie N vallen.
Motorvoertuigen van de categorie T: de motorvoertuigen die vallen onder de categorie T, vermeld
in artikel 1, §1, van het koninklijk Besluit van 15 maart 1968, houdende algemeen reglement op de
technische eisen waaraan de auto's, hun aanhangwagens, hun onderdelen en hun
veiligheidstoebehoren moeten voldoen.
```

### ghent-lez-regulation-2026 p-09474fae78369be42f8722ff (cited by lk-428bbdb2-2450-442b-aa2f-c5e4789219d9)

```text
artikel 2 van het LEZ-besluit en die zich in toepassing van artikel 4 van het LEZ-besluit verplicht
moeten registreren. Deze verplichting vervalt indien a.d.h.v. open data, bilaterale
overeenkomsten en/of akkoorden de correcte nodige technische voertuiggegevens en/of
persoonsgegevens beschikbaar zijn.
b. Procedure en voorwaarden
[gewijzigd gemeenteraad 28/06/2022; treedt in werking 01/07/2022]
[gewijzigd gemeenteraad december 2023; treedt in werking 27/04/2024]
1) De registratie moet ten laatste de kalenderdag na het betreden van de lage-emissiezone
uitgevoerd zijn.
2) De registratie kan gebeuren via de website van Stad Gent of via het fysiek loket. Om een
motorvoertuig geldig te kunnen registreren, moet de aanvrager bewijzen dat het betreffende
motorvoertuig waarvoor de aanvraag gebeurt onder één of meer van de categorieën van
```

### ghent-lez-regulation-2026 p-3dfc1bb7ebb86b24626f77af (cited by lk-428bbdb2-2450-442b-aa2f-c5e4789219d9)

```text
artikel 2 van het LEZ-besluit valt. De aanvrager maakt bij zijn aanvraag alle relevante
(bewijs)stukken over.
3) Een laattijdige registratie, zoals voorzien in artikel 2, §5 en artikel 4, §2 van het LEZ-
besluit, moet ten laatste binnen de geldende verweertermijn van 30 kalenderdagen na de
kennisgeving van de administratieve geldboete bedoeld in artikel 6, §3 van dit reglement
uitgevoerd zijn. Een laattijdige registratie is onderworpen aan de betaling van een
retributie overeenkomstig de bepalingen van het ‘Retributiereglement voor een lage-
emissiezone’. De registratie kan gebeuren via een specifiek hiervoor voorzien e-loket of
het fysieke loket.
c. Geldigheidsduur van de LEZ-registratie
1) De registratie van het motorvoertuig is definitief vanaf de uitdrukkelijke goedkeuring
(schriftelijk) ervan door de Stad Gent.
2) De registratie is geldig tot de door Stad Gent toegekende einddatum en zolang het
geregistreerde motorvoertuig met de nummerplaat waaronder het geregistreerd werd,
voldoet aan de toegangsvoorwaarden zoals vastgelegd in artikel 2 en 4 van het LEZ-besluit.
Reglement voor een lage-emissiezone (LEZ) in Gent - pag 5 van 10
3) Elke mogelijke wijziging met betrekking tot een goedgekeurde registratie moet door de
titularis van de nummerplaat of de aanvrager binnen de 30 kalenderdagen na het vervallen
of wijzigen van de desbetreffende informatie aan de Stad Gent schriftelijk (bij voorkeur via
e-mail) worden gemeld.
```

### ghent-lez-regulation-2026 p-a9661e9ce4d5372a45f7a01f (context by lk-428bbdb2-2450-442b-aa2f-c5e4789219d9)

```text
Artikel 4. Regels
[gewijzigd gemeenteraad mei 2020; treedt in werking 15/06/2020]
[gewijzigd gemeenteraad 28/06/2022; treedt in werking 01/07/2022]
[gewijzigd gemeenteraad december 2023; treedt in werking 27/04/2024]
Toegelaten motorvoertuigen zonder bijkomende formaliteiten
Reglement voor een lage-emissiezone (LEZ) in Gent - pag 4 van 10
De motorvoertuigen die vallen onder één of meer van de categorieën zoals opgesomd in artikel
2 van het LEZ-besluit zijn zonder bijkomende formaliteiten toegelaten tot de LEZ, op voorwaarde
dat zij niet onderworpen zijn aan de registratieplicht zoals bedoeld in artikel 4 van het LEZ-
besluit.
Toegelaten motorvoertuigen mits LEZ-registratie.
a. Motorvoertuigen die zich dienen te registreren
De motorvoertuigen die vallen onder één of meer van de categorieën zoals opgesomd in
```

### ghent-lez-regulation-2026 p-19493dac4206f7a233a5b8ee (context by lk-49b21dd1-0da1-4313-bd16-247d28ec5aa5)

```text
[gewijzigd gemeenteraad december 2023; treedt in werking 27/04/2024]
a. Motorvoertuigen die in aanmerking komen voor een LEZ-dagpas
Alle motorvoertuigen komen in aanmerking voor 12 LEZ-dagpassen per kalenderjaar voor de
betrokken nummerplaat, zonder bijkomende voorwaarden.
b. Procedure en voorwaarden
1) Ongebruikte dagpassen kunnen niet naar het volgende kalenderjaar overgedragen worden.
2) Bij het aankopen van een LEZ-dagpas worden de nummerplaat, de datum van eerste
inschrijving en het land van inschrijving aan Stad Gent bezorgd.
3) De LEZ-dagpas kan ten vroegste 4 maanden vóór het betreden van de lage-emissiezone en
uiterlijk de kalenderdag na het betreden van de lage-emissiezone aangevraagd worden.
4) De aankoop kan gebeuren via de website van Stad Gent of via het fysiek loket.
c. Geldigheidsduur van de LEZ-dagpas
De LEZ-dagpas is geldig na betaling van de vergoeding bedoeld in het ‘Retributiereglement
voor een lage-emissiezone in Gent’ en geeft het motorvoertuig waarvoor de LEZ-dagpas
aangeschaft werd toegang tot de lage-emissiezone op de kalenderdag waarvoor de LEZ-
dagpas werd aangekocht tot en met 6.00 uur van de kalenderdag nadien.
d. Vergoeding LEZ-dagpas
1) Het retributietarief wordt door de gemeenteraad vastgesteld in het ‘Retributiereglement
voor een lage-emissiezone in Gent’. De tenuitvoerlegging, met inbegrip van de oplegging en
de inning, gebeurt door Stad Gent. Deze zal de retributies voor de LEZ-toelatingen in eigen
```

### ghent-lez-price-regulation-2025-12-17 p-2497b8ec86feffe2d3560de2 (context by lk-5687a211-47f8-4445-9c82-6834cb4b31f2, lk-579166cc-d483-4536-92a9-cd80a4d0be3c, lk-79d3d9b2-f5c1-45a1-8a08-88e4fa2585d4)

```text
Retributiereglement voor een lage-emissiezone (LEZ) in Gent - 1/4
```

### ghent-lez-price-regulation-2025-12-17 p-277c3e4ec3dd551f8d059b58 (cited by lk-5687a211-47f8-4445-9c82-6834cb4b31f2, lk-579166cc-d483-4536-92a9-cd80a4d0be3c, lk-79d3d9b2-f5c1-45a1-8a08-88e4fa2585d4)

```text
Artikel 4. Tarieven LEZ-toelating [gewijzigd gemeenteraad december 2023; treedt in werking 27/04/2024]
[gewijzigd gemeenteraad december 2025; treedt in werking 01/01/2026]
```

### ghent-lez-price-regulation-2025-12-17 p-efce293da44c093a358a71ea (context by lk-5687a211-47f8-4445-9c82-6834cb4b31f2, lk-579166cc-d483-4536-92a9-cd80a4d0be3c, lk-79d3d9b2-f5c1-45a1-8a08-88e4fa2585d4)

```text
§1 De tarieven in dit reglement, met uitzondering van het tarief laattijdige registratie, worden
jaarlijks geïndexeerd aan de hand van deze formule:
Nieuw Tarief = Basistarief x Nieuwe index
Basisindex
Nieuw tarief: het tarief voor het komende kalenderjaar
Basistarief: het tarief in dit reglement (het tarief van 2026)
Basisindex: de gezondheidsindex van oktober 2025
Nieuwe index: de gezondheidsindex van oktober voorafgaand aan het kalenderjaar waarin het
tarief geldt
Het nieuwe tarief wordt telkens afgerond tot op 5 euro.
a. Gewoon tarief
Voor volgende voertuigen geldt er een gewoon tarief:
- de motorvoertuigen die vallen onder de categorie M of N met een dieselmotor die voldoet
aan Euronorm 4 of IV en die niet onder b. vallen;
- de motorvoertuigen die vallen onder categorie M of N met een dieselmotor die voldoet aan
Euronorm 3 of III en die ofwel:
o blijkens bouw, uitrusting of andere permanente kenmerken speciaal zijn uitgerust
voor toezicht, controle en onderhoud van infrastructuur en installaties van
algemeen belang;
o door of in opdracht van het leger, de politiediensten, de wegbeheerder, de civiele
```

### ghent-lez-price-regulation-2025-12-17 p-cc6d8401fffea3a3e8403ecf (cited by lk-579166cc-d483-4536-92a9-cd80a4d0be3c, lk-79d3d9b2-f5c1-45a1-8a08-88e4fa2585d4)

```text
Artikel 6. Schuldenaar
De retributies bedoeld in dit reglement zijn verschuldigd door de aanvrager van de toegang tot de
lage-emissiezone. De titularis van de nummerplaat en de bestuurder van het betrokken voertuig
zijn hoofdelijk gehouden tot betaling van de verschuldigde retributie.
```

### ghent-lez-price-regulation-2025-12-17 p-d8234eed821a693d85d069db (cited by lk-579166cc-d483-4536-92a9-cd80a4d0be3c, lk-79d3d9b2-f5c1-45a1-8a08-88e4fa2585d4, lk-c9b3b267-c6fa-4b9f-8c4a-f6fb544120ff)

```text
Artikel 7. Betalingswijze
De betaling van de verschuldigde retributie dient te gebeuren bij aanvraag.
```

### ghent-lez-price-regulation-2025-12-17 p-ad8fdc20788c08cbbaef6367 (cited by lk-579166cc-d483-4536-92a9-cd80a4d0be3c, lk-c9b3b267-c6fa-4b9f-8c4a-f6fb544120ff)

```text
Artikel 8. Inning [gewijzigd gemeenteraad september 2023; treedt in werking 01/10/2023]
Wanneer een aanmaning vereist is, wordt deze aangetekend verstuurd en worden 20 euro
administratiekosten aangerekend. Het volledig verschuldigde bedrag zal ingevorderd worden via
dwangbevel overeenkomstig artikel 177, tweede lid van het Decreet Lokaal Bestuur van 22
december 2017, of in voorkomend geval langs gerechtelijke weg
Retributiereglement voor een lage-emissiezone (LEZ) in Gent - 4/4
```

### ghent-lez-price-regulation-2025-12-17 p-e199ba0cca80be565c94a34a (context by lk-79d3d9b2-f5c1-45a1-8a08-88e4fa2585d4)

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

### flemish-lez-decree-2015 p-223bde785245491726227446 (context by lk-824b16a0-dd6f-40d7-86a0-9ea56788966c)

```text
§ 2. Een gemeente kan met een gemeentelijk reglement een LEZ invoeren op de gemeente- en de gewestwegen die zich op haar grondgebied bevinden, met uitzondering van de autosnelwegen.
```

### flemish-lez-decree-2015 p-b393dce7e28eb2b98af31678 (cited by lk-824b16a0-dd6f-40d7-86a0-9ea56788966c)

```text
§ 3. Het plaatsen van de verkeersborden betreffende de LEZ, meer bepaald de verkeersborden F 117 en F 118, vermeld in artikel 71.2 van het koninklijk besluit van 1 december 1975 houdende algemeen reglement op de politie van het wegverkeer en van het gebruik van de openbare weg, gebeurt conform de bepalingen van het decreet van 16 mei 2008 betreffende de aanvullende reglementen op het wegverkeer en de plaatsing en bekostiging van de verkeerstekens.
Als de verkeersborden betreffende de LEZ die ingevoerd werd door de gemeente overeenkomstig paragraaf 2 geplaatst moeten worden op een gewestweg, is artikel 4 van het voormelde decreet altijd van toepassing.
```

### flemish-lez-decree-2015 p-d3541c15746e7eaee55773c6 (context by lk-824b16a0-dd6f-40d7-86a0-9ea56788966c)

```text
§ 1. De Vlaamse Regering bepaalt de motorvoertuigen waarvoor de toegang tot een LEZ zonder meer toegelaten is, met in voorkomend geval een registratie bij een gemeente die een LEZ op haar grondgebied invoert.
De Vlaamse Regering bepaalt de gevallen waarin de registratie, vermeld in het eerste lid, verplicht is.
```

### flemish-supplementary-traffic-regulations-decree-2008-05-16 p-0c226cbc231005e4f753bca8 (context by lk-824b16a0-dd6f-40d7-86a0-9ea56788966c)

```text
De Vlaamse Regering stelt de aanvullende reglementen op de gewest- en provinciewegen vast.
De Vlaamse Regering stelt de aanvullende reglementen vast die betrekking hebben op de aanwijzing van de bebouwde kommen, wanneer die zich over meer dan één gemeente uitstrekken.
```

### flemish-supplementary-traffic-regulations-decree-2008-05-16 p-5736b664188779a284f8df12 (cited by lk-824b16a0-dd6f-40d7-86a0-9ea56788966c)

```text
§ 1. Onverminderd artikel 3 en onder voorbehoud van artikel 6, kan de gemeente aanvullende reglementen vaststellen op de gewest- en provinciewegen die zich op haar grondgebied bevinden, met uitzondering van de autosnelwegen.
In afwijking van artikel 43, § 2, 2°, van het Gemeentedecreet van 15 juli 2005 kan de gemeenteraad die bevoegdheid toevertrouwen aan het college van burgemeester en schepenen.
```

### flemish-supplementary-traffic-regulations-decree-2008-05-16 p-3125e58fabc409bc9d5139c9 (cited by lk-824b16a0-dd6f-40d7-86a0-9ea56788966c)

```text
§ 2. Het aanvullend reglement, vermeld in § 1, wordt ter goedkeuring voorgelegd aan de Vlaamse Regering.
De gemeente vermeldt bij haar goedkeuringsaanvraag de locaties waar ze de verkeersborden ter uitvoering van het aanvullend reglement plaatst.
De Vlaamse Regering kan het aanvullend reglement :
1° goedkeuren;
2° afkeuren;
3° wijzigen;
4° door haar eigen beslissing vervangen.
Het aanvullend reglement kan pas in werking treden nadat de Vlaamse Regering een beslissing genomen heeft als vermeld in het derde lid, 1°, 3° of 4°.
Als de Vlaamse Regering binnen een termijn van 60 dagen vanaf de kennisgeving van het aanvullend reglement niet heeft beslist, wordt het aanvullend reglement geacht te zijn goedgekeurd.
```

### flemish-supplementary-traffic-regulations-decree-2008-05-16 p-39c0b730522ee33b08f67242 (context by lk-824b16a0-dd6f-40d7-86a0-9ea56788966c)

```text
De Vlaamse Regering stelt de aanvullende reglementen vast die betrekking hebben op voor het openbaar verkeer openstaande wegen in de domeinbossen en de bosreservaten zoals bedoeld in het bosdecreet van 13 juni 1990, en in de natuurreservaten, het VEN of onderdelen ervan en de speciale beschermingszones of onderdelen ervan zoals bedoeld in het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu.
In afwijking van het eerste lid kan de Vlaamse Regering onder de door haar gestelde voorwaarden de gemeenten eveneens toelaten aanvullende reglementen vast te stellen op de in het eerste lid bedoelde wegen.
```

### flemish-supplementary-traffic-regulations-decree-2008-05-16 p-c4b5c293552bad510c250e43 (cited by lk-824b16a0-dd6f-40d7-86a0-9ea56788966c)

```text
De verkeerstekens worden geplaatst door de overheid die het beheer over de weg heeft.
Verkeerstekens op een kruispunt waar wegen van verschillende wegbeheerders samenkomen, worden evenwel geplaatst door de hoogste overheid die één of meer van de samenkomende wegen beheert.
Verkeerstekens die betrekking hebben op de in artikel 6 van dit decreet bedoelde wegen worden door het Vlaamse Gewest geplaatst.
In afwijking van de vorige leden, kan de Vlaamse Regering onder de door haar gestelde voorwaarden de gemeente eveneens toelaten verkeerstekens te plaatsen op provincie- of gewestwegen of de in artikel 6, eerste lid, van dit decreet bedoelde wegen.
```

### flemish-supplementary-traffic-regulations-decree-2008-05-16 p-acdcc323c1d8e63d83885564 (context by lk-824b16a0-dd6f-40d7-86a0-9ea56788966c)

```text
Verkeersbelemmeringen worden aangeduid door degene die ze heeft doen ontstaan. Ingeval hij hierin tekortschiet neemt de overheid die het beheer over de weg heeft die verplichting op zich.
Werken in uitvoering op de openbare weg worden aangeduid door degene die de werken uitvoert.
```

### flemish-supplementary-traffic-regulations-decree-2008-05-16 p-028d9b04174da38322faa5a4 (context by lk-824b16a0-dd6f-40d7-86a0-9ea56788966c)

```text
Overeenkomstig artikel 15 van de gecoördineerde wetten van 16 maart 1968 betreffende de politie over het wegverkeer worden de verkeerstekens met betrekking tot overwegen en kruisingen met spoorwegen ter hoogte van deze overwegen en kruisingen geplaatst door de exploitant van de spoorweg. Op een afstand van deze overwegen en kruisingen, worden deze verkeerstekens geplaatst door de overheid die het beheer over de weg heeft.
```

### flemish-supplementary-traffic-regulations-decree-2008-05-16 p-44f7e9e233a6a0c33e63aefc (cited by lk-824b16a0-dd6f-40d7-86a0-9ea56788966c)

```text
De kosten, verbonden aan het plaatsen, onderhouden en vernieuwen van de verkeerstekens, worden gedragen door de overheid die ze heeft geplaatst.
De kosten van de aanduiding van de verkeersbelemmering die de overheid die het beheer over de weg heeft, heeft gedaan ingeval degene die de hindernis heeft doen ontstaan dit nalaat, worden evenwel door die laatste gedragen.
```

### flemish-supplementary-traffic-regulations-decree-2008-05-16 p-0c3ae8d803aed96d20c5818e (context by lk-824b16a0-dd6f-40d7-86a0-9ea56788966c)

```text
De aanvullende reglementen en de locaties van de verkeersborden worden opgenomen in een gegevensbank die beheerd wordt door de overheidsdienst die de Vlaamse Regering heeft aangewezen.
De Vlaamse Regering bepaalt de nadere regels met betrekking tot het beheer, de werking, en de toegang tot de gegevensbank.
```

### flemish-lez-government-decree-2016 p-7ec2adc337ffd1ad0a236fe7 (context by lk-824b16a0-dd6f-40d7-86a0-9ea56788966c)

```text
Aan artikel 2.63 van de Wegcode, ingevoegd bij het koninklijk besluit van 21 juli 2014, wordt de volgende zin toegevoegd:
"Voor het Vlaamse Gewest wordt het selectieve toelatingsbeleid geregeld door het decreet van 27 november 2015 betreffende lage-emissiezones.".
```

### flemish-lez-government-decree-2016 p-73690381e41ae8e949c5f69c (cited by lk-824b16a0-dd6f-40d7-86a0-9ea56788966c)

```text
De volgende regelgevende teksten treden in werking op 1 maart 2016:
1° het decreet van 27 november 2015;
2° dit besluit.
```

### flemish-lez-government-decree-2016 p-f8a1c6741efd42183cf353ef (context by lk-824b16a0-dd6f-40d7-86a0-9ea56788966c)

```text
De Vlaamse minister, bevoegd voor het leefmilieu en het waterbeleid, is belast met de uitvoering van dit besluit.
```

