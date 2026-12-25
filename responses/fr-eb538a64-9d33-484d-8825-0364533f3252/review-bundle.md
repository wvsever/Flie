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
  "seconds": 13.9,
  "detail": "run by the remote factory executor at bbe91f609843cf56ecab9ebfa6c9a6d595a749e4"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 8.5,
  "detail": "run by the remote factory executor at bbe91f609843cf56ecab9ebfa6c9a6d595a749e4"
 }
]
```

## lk-0226fd8c-ded8-43fc-ac0d-ff16faecda1c

- inputSha256: `f2de4cca3466923abf6b970dc8a1f2934500dc0f2a397b74c1f5b95c3c087b22`
- dependencyDigests: `{}`
- passages: ghent-lez-regulation-2026/p-ff75d65b2c46d4343b1809e8 (cited), ghent-lez-regulation-2026/p-960dfd1afa66b9dd98d32923 (cited), ghent-lez-regulation-2026/p-c09e05cc83d7de450a0261d7 (cited), ghent-lez-regulation-2026/p-6ac1284ad4d8438556e7d510 (context), ghent-lez-regulation-2026/p-3dfc1bb7ebb86b24626f77af (context), ghent-lez-regulation-2026/p-acc6e2d6a678bd922c3fa27b (context), ghent-lez-regulation-2026/p-5bb63064e637cce3d78a92bf (cited), ghent-lez-regulation-2026/p-bcac6beacbba1065754c7ee0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0226fd8c-ded8-43fc-ac0d-ff16faecda1c","kind":"deadline","title":"Ghent LEZ regulation art. 4, § 3, b 1)-2) and 5): a LEZ permit (LEZ-toelating) is applied for at the earliest 4 months before and at the latest the calendar day after entering the zone, through the city website or physical counter; a valid application requires proof that the vehicle falls under one of the categories of art. 4, § 3, a, with all necessary supporting documents, and payment of the fee of the LEZ retribution regulation on application; entering the zone before formally obtaining the permit happens at one's own risk","jurisdiction":"BE-VLG","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"ghent-lez-regulation-2026","passageId":"p-960dfd1afa66b9dd98d32923","quote":"1) De LEZ-toelating kan ten vroegste 4 maanden vóór het betreden van de lage-emissiezone\nen uiterlijk de kalenderdag na het betreden van de lage-emissiezone aangevraagd worden."},{"id":"e2","sourceId":"ghent-lez-regulation-2026","passageId":"p-960dfd1afa66b9dd98d32923","quote":"2) De aanvraag kan gebeuren via de website van Stad Gent of via het fysiek loket. Om op\ngeldige wijze een LEZ-toelating aan te vragen, moet:\n(a) de aanvrager bewijzen dat het betreffende motorvoertuig waarvoor de aanvraag gebeurt\nonder één van de categorieën van artikel 4, §3, a van dit reglement valt. De aanvrager voegt\nbij zijn aanvraag alle dan nodige, relevante bewijsstukken toe.\n(b) de vergoeding bedoeld in het ‘Retributiereglement voor een lage-emissiezone in Gent’\nbetaald zijn bij aanvraag."},{"id":"e3","sourceId":"ghent-lez-regulation-2026","passageId":"p-c09e05cc83d7de450a0261d7","quote":"5) Het betreden van de lage-emissiezone alvorens het formeel bekomen van de LEZ-toelating\ngebeurt op eigen risico."},{"id":"e4","sourceId":"ghent-lez-regulation-2026","passageId":"p-ff75d65b2c46d4343b1809e8","quote":"[gewijzigd gemeenteraad december 2025; treedt in werking 01/01/2026]]"},{"id":"e5","sourceId":"ghent-lez-regulation-2026","passageId":"p-5bb63064e637cce3d78a92bf","quote":"Gewijzigd in de gemeenteraad van 17 december 2025\nBekendgemaakt op 18 december 2025 (treedt in werking op 1 januari 2026)"}],"actor":{"text":"The applicant for a LEZ permit.","evidenceIds":["e2"]},"action":{"text":"Applies through the city website or physical counter, proves that the vehicle falls under a category of art. 4, § 3, a, adds the necessary supporting documents and pays the fee on application.","evidenceIds":["e2"]},"conditions":[{"text":"A valid application requires (a) proof that the vehicle falls under one of the categories of art. 4, § 3, a, with all necessary relevant supporting documents, and (b) payment on application of the fee of the 'Retributiereglement voor een lage-emissiezone in Gent'.","evidenceIds":["e2"]},{"text":"Entering the zone before formally obtaining the LEZ permit happens at one's own risk ('op eigen risico'; the text names no person).","evidenceIds":["e3"]}],"timing":[{"text":"Application at the earliest 4 months before and at the latest the calendar day after entering the zone.","evidenceIds":["e1"]}],"limitations":["LR5 improvement 2026-12-25: split from lk-5e2de610-1e99-4e6b-9ce9-e69ca39ed22b (art. 4, § 3, b); this record holds the applicant's application window and validity requirements (b 1)-2)) with the own-risk statement (b 5)), now listed as a condition. The City of Ghent's processing, 14-day decision and refusal with refund (b 3)-4)) are lk-7b5ff43e-f091-440e-bd14-183269f11029. Quotations re-checked against the archived text.","Source: City of Ghent, coordinated text of the 'Reglement voor een lage-emissiezone (LEZ) in Gent' (council 23 April 2019, in force 1 January 2020; amendments listed up to the council of 17 December 2025, in force 1 January 2026), PDF archived with SHA-256 9bdd2c43…e0b32d, no version IDs. The amendment of 26 May 2025 enters into force when the Verapaz bridge is taken into use 'zoals bekendgemaakt op de website van de Stad Gent'; that date is not in the copy. Follow-up 10 December 2026: the city's LEZ page (`ghent-lez-page-verapaz`, guidance, quoted in lk-dc6594b5-4e6a-4e1f-af50-79eee058d9bc) says only that the bridge opened in July 2025, so the exact day the amendment took effect stays unknown. Whether a later amendment exists was not verified.","The extracted passage labels ('Art. 2') for the art. 4 text are mechanical PDF navigation errors: the quoted paragraphs belong to art. 4 (Regels) of the regulation, as its own cross-references (art. 4, § 2, b, 3); art. 4, § 3, a) show.","The regulation applies within the framework of the Flemish LEZ decree (LEZ-decreet) of 27 November 2015 and the Flemish Government decree on low-emission zones (LEZ-besluit) of 26 February 2016; arts. 2 and 4 of the LEZ-besluit, not of the decree, define the admitted categories and the registration duty. Those provisions were not read for this proposition.","Fee amounts are in the LEZ retribution regulation (`ghent-lez-price-regulation-2025-12-17`), not quoted here.","Research only: Flie ships no zone rule and classifies no vehicle (ADR 0035); a company records its own criteria. Not legal advice."],"relationships":[{"type":"SPLIT_FROM","target":"lk-5e2de610-1e99-4e6b-9ce9-e69ca39ed22b","evidenceIds":["e1","e2"],"note":"Atomic successor: the applicant's LEZ permit application (art. 4, § 3, b 1)-2) and 5))."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e4","e5"],"note":"Latest amendment marked at the head of Art. 4, § 3 of the Ghent LEZ regulation, which contains b, 1), 2) and 5) (council of 17 December 2025). The text does not show which part of § 3 changed then, so this rule may be older; the earlier markers there are 1 July 2022 and 27 April 2024. No earlier wording is archived."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the text amended up to the council of 17 December 2025; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-428bbdb2-2450-442b-aa2f-c5e4789219d9

- inputSha256: `9768e384357524a0246fc06197c534b3a1e6bd340d859fa4bba90bfcc66a292b`
- dependencyDigests: `{}`
- passages: ghent-lez-regulation-2026/p-3bbfd3e14c9f560ae45554c7 (cited), ghent-lez-regulation-2026/p-38f3f0581f323f662a4330c8 (cited), ghent-lez-regulation-2026/p-29d300aa4e02604a7fa5b310 (context), ghent-lez-regulation-2026/p-09474fae78369be42f8722ff (cited), ghent-lez-regulation-2026/p-3dfc1bb7ebb86b24626f77af (cited), ghent-lez-regulation-2026/p-ff75d65b2c46d4343b1809e8 (cited), ghent-lez-regulation-2026/p-960dfd1afa66b9dd98d32923 (context), ghent-lez-regulation-2026/p-a9661e9ce4d5372a45f7a01f (context), ghent-lez-regulation-2026/p-f8beee6ec9ab61f9a8c635c7 (context), ghent-lez-regulation-2026/p-acc6e2d6a678bd922c3fa27b (context), ghent-lez-regulation-2026/p-5bb63064e637cce3d78a92bf (cited), ghent-lez-regulation-2026/p-bcac6beacbba1065754c7ee0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-428bbdb2-2450-442b-aa2f-c5e4789219d9","kind":"deadline","title":"Ghent LEZ regulation art. 4, § 2, b 3) and d 2) (version from 27 April 2024): a late registration of the necessary vehicle data (under art. 2, § 5 and art. 4, § 2 of the LEZ-besluit, after the term of 1 calendar day following entry into the zone, when the City of Ghent cannot obtain the data automatically) must be made at the latest within the applicable defence period of 30 calendar days after notice of the administrative fine of art. 6, § 3, through a dedicated e-counter or the physical counter, and is subject to a retribution whose tariff the city council sets in the LEZ retribution regulation","jurisdiction":"BE-VLG","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"ghent-lez-regulation-2026","passageId":"p-38f3f0581f323f662a4330c8","quote":"Laattijdige registratie: de registratie van de nodige voertuiggegevens overeenkomstig artikel 2, §5\nen artikel 4, §2 van het LEZ-besluit, buiten de daarvoor voorziene termijn van 1 kalenderdag na het\nbetreden van de LEZ, wanneer de Stad Gent niet automatisch over deze gegevens kan beschikken.\nDe laattijdige registratie is onderworpen aan aanvullende voorwaarden, zoals bepaald in artikel 4, §2,\nb, 3) van dit reglement."},{"id":"e2","sourceId":"ghent-lez-regulation-2026","passageId":"p-3dfc1bb7ebb86b24626f77af","quote":"3) Een laattijdige registratie, zoals voorzien in artikel 2, §5 en artikel 4, §2 van het LEZ-\nbesluit, moet ten laatste binnen de geldende verweertermijn van 30 kalenderdagen na de\nkennisgeving van de administratieve geldboete bedoeld in artikel 6, §3 van dit reglement\nuitgevoerd zijn. Een laattijdige registratie is onderworpen aan de betaling van een\nretributie overeenkomstig de bepalingen van het ‘Retributiereglement voor een lage-\nemissiezone’. De registratie kan gebeuren via een specifiek hiervoor voorzien e-loket of\nhet fysieke loket."},{"id":"e3","sourceId":"ghent-lez-regulation-2026","passageId":"p-ff75d65b2c46d4343b1809e8","quote":"2) Het retributietarief voor de laattijdige registratie bedoeld in artikel 4, §2, b, 3) van dit\nreglement wordt door de gemeenteraad vastgesteld in het ‘Retributiereglement voor een\nlage-emissiezone in Gent’."},{"id":"e4","sourceId":"ghent-lez-regulation-2026","passageId":"p-09474fae78369be42f8722ff","quote":"[gewijzigd gemeenteraad december 2023; treedt in werking 27/04/2024]"},{"id":"e5","sourceId":"ghent-lez-regulation-2026","passageId":"p-3bbfd3e14c9f560ae45554c7","quote":"[gewijzigd gemeenteraad december 2023; treedt in werking 27/04/2024]"},{"id":"e6","sourceId":"ghent-lez-regulation-2026","passageId":"p-5bb63064e637cce3d78a92bf","quote":"Gewijzigd in de gemeenteraad van 19 december 2023\nBekendgemaakt op 20 december 2023 (treedt in werking 27 april 2024)"}],"actor":{"text":"Whoever registers the necessary vehicle data after the term of 1 calendar day following entry into the zone; the paragraph names no specific person.","evidenceIds":["e1","e2"]},"action":{"text":"Makes the late registration through the dedicated e-counter or the physical counter within the defence period and pays the retribution.","evidenceIds":["e2"]},"conditions":[{"text":"A late registration is a registration of the necessary vehicle data under art. 2, § 5 and art. 4, § 2 of the LEZ-besluit outside the term of 1 calendar day after entering the zone, when the City of Ghent cannot obtain the data automatically.","evidenceIds":["e1"]}],"timing":[{"text":"At the latest within the applicable defence period of 30 calendar days after notice of the administrative fine referred to in art. 6, § 3; art. 4, § 2, b is marked as amended with effect from 27 April 2024.","evidenceIds":["e2","e4"]}],"quantities":[{"text":"A late registration is subject to a retribution under the LEZ retribution regulation; the city council sets the tariff there.","evidenceIds":["e2","e3"]}],"limitations":["LR5 improvement 2026-12-25: split from lk-59242c86-0f8a-45a3-943b-0dcd0b8ea561 (art. 4, § 2); this record holds the late registration (art. 4, § 2, b 3) and d 2)) with the art. 2 definition of 'laattijdige registratie'. The timely, free registration is lk-d47c3c61-802b-43e1-b15d-64c72a44be21. Quotations re-checked against the archived text.","Source: City of Ghent, coordinated text of the 'Reglement voor een lage-emissiezone (LEZ) in Gent' (council 23 April 2019, in force 1 January 2020; amendments listed up to the council of 17 December 2025, in force 1 January 2026), PDF archived with SHA-256 9bdd2c43…e0b32d, no version IDs. The amendment of 26 May 2025 enters into force when the Verapaz bridge is taken into use 'zoals bekendgemaakt op de website van de Stad Gent'; that date is not in the copy. Follow-up 10 December 2026: the city's LEZ page (`ghent-lez-page-verapaz`, guidance, quoted in lk-dc6594b5-4e6a-4e1f-af50-79eee058d9bc) says only that the bridge opened in July 2025, so the exact day the amendment took effect stays unknown. Whether a later amendment exists was not verified.","The extracted passage labels ('Art. 2') for the art. 4 text are mechanical PDF navigation errors: the quoted paragraphs belong to art. 4 (Regels) of the regulation, as its own cross-references (art. 4, § 2, b, 3); art. 4, § 3, a) show.","The regulation applies within the framework of the Flemish LEZ decree (LEZ-decreet) of 27 November 2015 and the Flemish Government decree on low-emission zones (LEZ-besluit) of 26 February 2016; arts. 2 and 4 of the LEZ-besluit, not of the decree, define the admitted categories and the registration duty. Those provisions were not read for this proposition.","The retribution amount is in the separate price regulation (`ghent-lez-price-regulation-2025-12-17`), not read here. Art. 6, § 3 (notice of the administrative fine) was not read for this record; what a late registration means for the fine is not stated in the quoted paragraphs.","Research only: Flie ships no zone rule and classifies no vehicle (ADR 0035); a company records its own criteria. Not legal advice."],"relationships":[{"type":"SPLIT_FROM","target":"lk-59242c86-0f8a-45a3-943b-0dcd0b8ea561","evidenceIds":["e2"],"note":"Atomic successor: late LEZ registration within the defence period (art. 4, § 2, b 3) and d 2))."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-04-27","evidenceIds":["e4","e5","e6"],"note":"Latest amendment marked at Art. 4, § 2, b, of the Ghent LEZ regulation; the definition in Art. 2 has the same latest marker and the paragraph on the fee (§ 2, d) an older one (1 July 2022). An earlier wording applied before and is not archived. The fee itself is in the separate retribution regulation, and Art. 6 on the fine was changed from 1 January 2026; the record states neither amount."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the text amended up to the council of 17 December 2025; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-49b21dd1-0da1-4313-bd16-247d28ec5aa5

- inputSha256: `d75ef036b63c8a1315b8f169feab02f1a42041d58ef639eda864d121612ffd9f`
- dependencyDigests: `{}`
- passages: ghent-lez-regulation-2026/p-c09e05cc83d7de450a0261d7 (context), ghent-lez-regulation-2026/p-6ac1284ad4d8438556e7d510 (cited), ghent-lez-regulation-2026/p-19493dac4206f7a233a5b8ee (context), ghent-lez-regulation-2026/p-3dfc1bb7ebb86b24626f77af (context), ghent-lez-regulation-2026/p-ff75d65b2c46d4343b1809e8 (cited), ghent-lez-regulation-2026/p-960dfd1afa66b9dd98d32923 (context), ghent-lez-regulation-2026/p-acc6e2d6a678bd922c3fa27b (context), ghent-lez-regulation-2026/p-5bb63064e637cce3d78a92bf (cited), ghent-lez-regulation-2026/p-bcac6beacbba1065754c7ee0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-49b21dd1-0da1-4313-bd16-247d28ec5aa5","kind":"obligation","title":"Ghent LEZ regulation art. 4, § 3, c 4)-5): the holder of the number plate or the applicant reports every change concerning the vehicle to the City of Ghent in writing (preferably by e-mail) within 30 calendar days after the information concerned lapses or changes; if it is found that the permit conditions are no longer met, the LEZ permit is withdrawn without refund; a granted permit qualifies for a refund only in the cases set in the LEZ retribution regulation","jurisdiction":"BE-VLG","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"ghent-lez-regulation-2026","passageId":"p-6ac1284ad4d8438556e7d510","quote":"5) Elke mogelijke wijziging met betrekking tot het voertuig moet door de titularis van de\nnummerplaat of de aanvrager binnen de 30 kalenderdagen na het vervallen of wijzigen van\nde desbetreffende informatie aan de Stad Gent schriftelijk (bij voorkeur via e-mail) worden\ngemeld. Indien vastgesteld wordt dat niet meer aan de toelatingsvoorwaarden voldaan is,\nwordt de LEZ-toelating ingetrokken zonder terugbetaling."},{"id":"e2","sourceId":"ghent-lez-regulation-2026","passageId":"p-6ac1284ad4d8438556e7d510","quote":"4) De verleende LEZ-toelating komt enkel in aanmerking voor terugbetaling in de gevallen\nbepaald in het ‘Retributiereglement voor een lage-emissiezone in Gent’."},{"id":"e3","sourceId":"ghent-lez-regulation-2026","passageId":"p-ff75d65b2c46d4343b1809e8","quote":"[gewijzigd gemeenteraad december 2025; treedt in werking 01/01/2026]]"},{"id":"e4","sourceId":"ghent-lez-regulation-2026","passageId":"p-5bb63064e637cce3d78a92bf","quote":"Gewijzigd in de gemeenteraad van 17 december 2025\nBekendgemaakt op 18 december 2025 (treedt in werking op 1 januari 2026)"}],"actor":{"text":"The holder of the number plate or the applicant of a LEZ permit.","evidenceIds":["e1"]},"action":{"text":"Reports every change concerning the vehicle to the City of Ghent in writing (preferably by e-mail).","evidenceIds":["e1"]},"exceptions":[{"text":"Withdrawal without refund when it is found that the permit conditions are no longer met; otherwise a refund only in the cases set by the LEZ retribution regulation.","evidenceIds":["e1","e2"]}],"timing":[{"text":"Changes reported within 30 calendar days after the information concerned lapses or changes.","evidenceIds":["e1"]}],"limitations":["LR5 improvement 2026-12-25: split from lk-a9e81582-7d38-498e-83f4-49d23330be89 (art. 4, § 3, c); this record holds the change-reporting duty and withdrawal without refund (c 5)), with the refund rule of c 4) as context. Definitive approval and validity are lk-57422733-5b05-41f9-b3ab-6fbe1c113c32; transferability is lk-636f7c24-ed0a-4219-bf08-3df708b81f4a. Quotations re-checked against the archived text.","Source: City of Ghent, coordinated text of the 'Reglement voor een lage-emissiezone (LEZ) in Gent' (council 23 April 2019, in force 1 January 2020; amendments listed up to the council of 17 December 2025, in force 1 January 2026), PDF archived with SHA-256 9bdd2c43…e0b32d, no version IDs. The amendment of 26 May 2025 enters into force when the Verapaz bridge is taken into use 'zoals bekendgemaakt op de website van de Stad Gent'; that date is not in the copy. Follow-up 10 December 2026: the city's LEZ page (`ghent-lez-page-verapaz`, guidance, quoted in lk-dc6594b5-4e6a-4e1f-af50-79eee058d9bc) says only that the bridge opened in July 2025, so the exact day the amendment took effect stays unknown. Whether a later amendment exists was not verified.","The extracted passage labels ('Art. 2') for the art. 4 text are mechanical PDF navigation errors: the quoted paragraphs belong to art. 4 (Regels) of the regulation, as its own cross-references (art. 4, § 2, b, 3); art. 4, § 3, a) show.","The regulation applies within the framework of the Flemish LEZ decree (LEZ-decreet) of 27 November 2015 and the Flemish Government decree on low-emission zones (LEZ-besluit) of 26 February 2016; arts. 2 and 4 of the LEZ-besluit, not of the decree, define the admitted categories and the registration duty. Those provisions were not read for this proposition.","Refund cases are set in the LEZ retribution regulation (`ghent-lez-price-regulation-2025-12-17`), not read here.","Research only: Flie ships no zone rule and classifies no vehicle (ADR 0035); a company records its own criteria. Not legal advice."],"relationships":[{"type":"SPLIT_FROM","target":"lk-a9e81582-7d38-498e-83f4-49d23330be89","evidenceIds":["e1"],"note":"Atomic successor: 30-day change report and withdrawal without refund (art. 4, § 3, c 4)-5))."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e3","e4"],"note":"Latest amendment marked at the head of Art. 4, § 3 of the Ghent LEZ regulation, which contains c, 4) and 5) (council of 17 December 2025). The text does not show which part of § 3 changed then, so this rule may be older; the earlier markers there are 1 July 2022 and 27 April 2024. The refund cases are in the separate retribution regulation. No earlier wording is archived."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the text amended up to the council of 17 December 2025; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-57422733-5b05-41f9-b3ab-6fbe1c113c32

- inputSha256: `c6c8e14c1c737f71be7a7613cf6db2b6402a02a3ad0090902bc3304925e0d798`
- dependencyDigests: `{}`
- passages: ghent-lez-regulation-2026/p-960dfd1afa66b9dd98d32923 (context), ghent-lez-regulation-2026/p-c09e05cc83d7de450a0261d7 (cited), ghent-lez-regulation-2026/p-6ac1284ad4d8438556e7d510 (context), ghent-lez-regulation-2026/p-3dfc1bb7ebb86b24626f77af (context), ghent-lez-regulation-2026/p-ff75d65b2c46d4343b1809e8 (cited), ghent-lez-regulation-2026/p-acc6e2d6a678bd922c3fa27b (context), ghent-lez-regulation-2026/p-5bb63064e637cce3d78a92bf (cited), ghent-lez-regulation-2026/p-bcac6beacbba1065754c7ee0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-57422733-5b05-41f9-b3ab-6fbe1c113c32","kind":"obligation","title":"Ghent LEZ regulation art. 4, § 3, c 1)-2): a LEZ permit is definitive only from the City of Ghent's express written approval, which states its start and end date; its validity can never be longer than the period in which the vehicle qualifies for a LEZ permit under art. 4, § 3; depending on the vehicle category it is issued with a validity of a week, a month, four months or a year","jurisdiction":"BE-VLG","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"ghent-lez-regulation-2026","passageId":"p-c09e05cc83d7de450a0261d7","quote":"1) De LEZ-toelating is pas definitief vanaf de uitdrukkelijke goedkeuring (schriftelijk) ervan\ndoor de Stad Gent. De ingangs- en einddatum van de LEZ-toelating worden vermeld in die\ndefinitieve goedkeuring. De geldigheidsduur van de LEZ-toelating kan echter nooit langer\nzijn dan de periode waarbinnen het motorvoertuig in aanmerking komt voor een LEZ-\ntoelating zoals vermeld in artikel 4, §3 van dit reglement."},{"id":"e2","sourceId":"ghent-lez-regulation-2026","passageId":"p-c09e05cc83d7de450a0261d7","quote":"2) Een LEZ-toelating kan in functie van de voertuigcategorie afgeleverd worden met een\ngeldigheidsduur van een week, een maand, vier maanden of een jaar."},{"id":"e3","sourceId":"ghent-lez-regulation-2026","passageId":"p-ff75d65b2c46d4343b1809e8","quote":"[gewijzigd gemeenteraad december 2025; treedt in werking 01/01/2026]]"},{"id":"e4","sourceId":"ghent-lez-regulation-2026","passageId":"p-5bb63064e637cce3d78a92bf","quote":"Gewijzigd in de gemeenteraad van 17 december 2025\nBekendgemaakt op 18 december 2025 (treedt in werking op 1 januari 2026)"}],"actor":{"text":"The City of Ghent, when approving a LEZ permit; applicants and permit holders rely on the approval.","evidenceIds":["e1"]},"action":{"text":"Approves the LEZ permit expressly in writing, stating its start and end date, for a validity of a week, a month, four months or a year depending on the vehicle category.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The permit is definitive only from the city's express written approval; its validity can never exceed the period in which the vehicle qualifies for a LEZ permit under art. 4, § 3.","evidenceIds":["e1"]}],"quantities":[{"text":"Validity of one week, one month, four months or one year depending on the vehicle category.","evidenceIds":["e2"]}],"limitations":["LR5 improvement 2026-12-25: split from lk-a9e81582-7d38-498e-83f4-49d23330be89 (art. 4, § 3, c); this record holds when a permit becomes definitive and its validity (c 1)-2)). Transferability (c 3), with art. 7) is lk-636f7c24-ed0a-4219-bf08-3df708b81f4a; the change-reporting duty, withdrawal without refund and refund cases (c 4)-5)) are lk-49b21dd1-0da1-4313-bd16-247d28ec5aa5. Quotations re-checked against the archived text.","Source: City of Ghent, coordinated text of the 'Reglement voor een lage-emissiezone (LEZ) in Gent' (council 23 April 2019, in force 1 January 2020; amendments listed up to the council of 17 December 2025, in force 1 January 2026), PDF archived with SHA-256 9bdd2c43…e0b32d, no version IDs. The amendment of 26 May 2025 enters into force when the Verapaz bridge is taken into use 'zoals bekendgemaakt op de website van de Stad Gent'; that date is not in the copy. Follow-up 10 December 2026: the city's LEZ page (`ghent-lez-page-verapaz`, guidance, quoted in lk-dc6594b5-4e6a-4e1f-af50-79eee058d9bc) says only that the bridge opened in July 2025, so the exact day the amendment took effect stays unknown. Whether a later amendment exists was not verified.","The extracted passage labels ('Art. 2') for the art. 4 text are mechanical PDF navigation errors: the quoted paragraphs belong to art. 4 (Regels) of the regulation, as its own cross-references (art. 4, § 2, b, 3); art. 4, § 3, a) show.","The regulation applies within the framework of the Flemish LEZ decree (LEZ-decreet) of 27 November 2015 and the Flemish Government decree on low-emission zones (LEZ-besluit) of 26 February 2016; arts. 2 and 4 of the LEZ-besluit, not of the decree, define the admitted categories and the registration duty. Those provisions were not read for this proposition.","Which validity applies to which vehicle category is not stated in the quoted paragraphs.","Research only: Flie ships no zone rule and classifies no vehicle (ADR 0035); a company records its own criteria. Not legal advice."],"relationships":[{"type":"SPLIT_FROM","target":"lk-a9e81582-7d38-498e-83f4-49d23330be89","evidenceIds":["e1","e2"],"note":"Atomic successor: definitive approval and validity of the LEZ permit (art. 4, § 3, c 1)-2))."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e3","e4"],"note":"Latest amendment marked at the head of Art. 4, § 3 of the Ghent LEZ regulation, which contains c, 1) and 2) (council of 17 December 2025). The text does not show which part of § 3 changed then, so this rule may be older; the earlier markers there are 1 July 2022 and 27 April 2024. No earlier wording is archived."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the text amended up to the council of 17 December 2025; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-947e30eb-f4b0-482c-a93a-782ac9e62d09

- inputSha256: `1ceb48ec4d54465b0f752d9df508f5dbd89c7928de7434df31b17109023aa75f`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-6c5e2a5a45a94fd15d9c439f (context), flemish-vlarem-ii-1995/p-947e30ebf4b0082cb93a782a (cited), flemish-vlarem-ii-1995/p-ddf2acf31cd476ccdc04d058 (context), flemish-vlarem-ii-1995/p-73e99e509109228d03df1c06 (context), flemish-vlarem-ii-1995/p-3fd39da858d4c052495ee8b5 (cited), flemish-vlarem-ii-1995/p-fb07b75d63add8055124b2e7 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-947e30eb-f4b0-482c-a93a-782ac9e62d09","kind":"exception","title":"Category A extractive waste accident subdepartment scope","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-947e30ebf4b0082cb93a782a","versionStart":"2008-08-25","quote":"De bepalingen van deze subafdeling zijn enkel van toepassing op afvalvoorzieningen van categorie A, met uitzondering van de inrichtingen die vallen onder het toepassingsgebied van het samenwerkingsakkoord van 21 juni 1999, gewijzigd bij het samenwerkingsakkoord van 1 juni 2006, tussen de Federale Staat, het Vlaams Gewest, het Waals Gewest en het Brussels Hoofdstedelijk Gewest betreffende de beheersing van de gevaren van zware ongevallen waarbij gevaarlijke stoffen zijn betrokken."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-947e30ebf4b0082cb93a782a","versionStart":"2008-08-25","quote":"ART. 5.2.6.3.1. (vanaf 2008-08-25)"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3fd39da858d4c052495ee8b5","versionStart":"2008-08-25","quote":"moet uiterlijk op 1 mei 2012 aan de bepalingen van deze afdeling voldoen, behalve de afvalvoorzieningen, vermeld in artikel 5.2.6.8.1, § 1, die uiterlijk op 1 mei 2014 aan de bepalingen van deze afdeling moeten voldoen"}],"actor":{"text":"Party determining scope of the subdepartment","evidenceIds":["e1"]},"action":{"text":"Apply the subdepartment only to Category A waste facilities.","evidenceIds":["e1"]},"exceptions":[{"text":"Installations covered by the cited major accident cooperation agreement excluded.","evidenceIds":["e1"]}],"limitations":["Draft archived reading only; verify original, applicable version, sector scope, references, amendments, permits and effective dates. Actor may be implicit. Empty arrays do not establish absence. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-05-01","evidenceIds":["e2","e3","e1"],"note":"Later than strictly necessary. VLAREM II art. 5.2.6.3.1 is archived in its version from 25 August 2008 and applied to new facilities from then. Art. 5.2.6.10.1, § 1 gave facilities that were permitted or in operation on 1 May 2008 until 1 May 2012, and those of art. 5.2.6.8.1, § 1 until 1 May 2014, to comply with section 5.2.6. The last of these dates is used, so that the date is right for every facility. The section concerns only installations of rubric 2.3.11, the collection or landfilling of extractive waste (art. 5.2.6.0.1, § 1)."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex text shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-955c4ae9-f763-45cb-b948-e178b8d51c15

- inputSha256: `80869e132260495344989abff69809775dfa240711d0f3dd22a405bab1705141`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-16a809f212b3d35a4fe16c72 (cited), flemish-vlarem-ii-1995/p-955c4ae9f76315cbd948e178 (cited), flemish-vlarem-ii-1995/p-e2bda0b5ecc44a133874b14b (context), flemish-vlarem-ii-1995/p-943f3f258c6c29561a4585b4 (context), flemish-vlarem-ii-1995/p-67fbec7900d5186c672d2cd9 (cited), flemish-vlarem-ii-1995/p-73e99e509109228d03df1c06 (context), flemish-vlarem-ii-1995/p-3fd39da858d4c052495ee8b5 (cited), flemish-vlarem-ii-1995/p-fb07b75d63add8055124b2e7 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-955c4ae9-f763-45cb-b948-e178b8d51c15","kind":"exception","title":"Inert and peat waste exclusions from specified extractive waste provisions","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-955c4ae9f76315cbd948e178","versionStart":"2008-08-25","quote":"§ 2. Artikel 5.2.1.6, artikel 5.2.6.5.1, § 3, artikel 5.2.6.6.1, artikel 5.2.6.7.1, § 4, en artikel 5.2.6.8.1 zijn niet van toepassing op inert afval en afval uit de winning, de behandeling en de opslag van turf, tenzij deze worden gestort in een afvalvoorziening van categorie A."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-67fbec7900d5186c672d2cd9","versionStart":"2008-08-25","quote":"ART. 5.2.6.0.1. (vanaf 2008-08-25)"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-16a809f212b3d35a4fe16c72","versionStart":"2008-08-25","quote":"§ 1. De bepalingen van deze afdeling zijn van toepassing op de inrichtingen, vermeld in rubriek 2.3.11 van de indelingslijst."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3fd39da858d4c052495ee8b5","versionStart":"2008-08-25","quote":"moet uiterlijk op 1 mei 2012 aan de bepalingen van deze afdeling voldoen, behalve de afvalvoorzieningen, vermeld in artikel 5.2.6.8.1, § 1, die uiterlijk op 1 mei 2014 aan de bepalingen van deze afdeling moeten voldoen"}],"actor":{"text":"Party assessing extractive waste facility obligations","evidenceIds":["e1"]},"action":{"text":"Do not apply the enumerated articles to inert waste and waste from peat extraction, treatment and storage.","evidenceIds":["e1"]},"exceptions":[{"text":"Category A waste facility disposal.","evidenceIds":["e1"]}],"limitations":["Draft reading of archived VLAREM II only. Verify original, applicable version, scope, referenced provisions, amendments, permits and effective dates. Actor may be implicit. Empty arrays do not establish absence. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-05-01","evidenceIds":["e2","e3","e4","e1"],"note":"Later than strictly necessary. VLAREM II art. 5.2.6.0.1, § 2, which excludes inert waste and peat waste, is archived in its version from 25 August 2008. Art. 5.2.6.10.1, § 1 gave facilities that were permitted or in operation on 1 May 2008 until 1 May 2012, and those of art. 5.2.6.8.1, § 1 until 1 May 2014, to comply with section 5.2.6. The last of these dates is used, so that the date is right for every facility. Some articles named in the quotation have later versions (art. 5.2.6.5.1, 5.2.6.6.1 and 5.2.6.7.1 from 1 January 2019); the record does not state their content. The exclusion works only within section 5.2.6 on extractive waste, installations of rubric 2.3.11 (§ 1)."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex text shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-98d52685-15c2-439f-ae59-63b42699ae2f

- inputSha256: `209464e578964456c0f1aa29815007758e9dbacd17c54ef4136bd6d3052120ab`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-ca45f1679cce85ee627f1080 (context), flemish-vlarem-ii-1995/p-af4328cab758ed4881892285 (cited), flemish-vlarem-ii-1995/p-6f10454682d6b368ee3757b8 (cited), flemish-vlarem-ii-1995/p-8d5af81093c30c63f5356ff6 (cited), flemish-vlarem-ii-1995/p-6c0d337e1fc8ae4c4aa04e1c (context), flemish-vlarem-ii-1995/p-0293e28ca101d7915fcc3061 (cited), flemish-vlarem-ii-1995/p-15b510e355fbecf7c011b01b (context), flemish-vlarem-ii-1995/p-070110455d009df6ac93da7e (context), flemish-vlarem-ii-1995/p-a4f719620cb1b8ebb3676a11 (cited), flemish-vlarem-ii-1995/p-b98214dd7a96cf00315ddee4 (context), flemish-vlarem-ii-1995/p-650ac53b0a3540498512d5d5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-98d52685-15c2-439f-ae59-63b42699ae2f","kind":"obligation","title":"VLAREM II annex 5.53.1, chapter 4, point 6, last paragraph (geotechnical borings for ground-stability investigation, version from 1 October 2019): boring data are also delivered digitally in the format set by the Databank Ondergrond Vlaanderen, as XML files meeting the DOV guidelines; only validated data meet this requirement","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-af4328cab758ed4881892285","versionStart":"2019-10-01","quote":"Hoofdstuk 4. Geotechnische boringen voor het onderzoek naar de stabiliteit van de grond"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-af4328cab758ed4881892285","versionStart":"2019-10-01","quote":"Dit hoofdstuk handelt over geotechnische boringen voor het onderzoek naar de stabiliteit van de grond."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6f10454682d6b368ee3757b8","versionStart":"2019-10-01","quote":"Boordata worden ook digitaal in het formaat, vastgesteld door de Databank Ondergrond Vlaanderen, worden bezorgd. De XML-bestanden voldoen aan de richtlijnen die de DOV heeft vastgelegd op de website http://dov.vlaanderen.be. Alleen voor data die conform de richtlijnen werden gevalideerd, is er voldaan aan voorgaande verplichting."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0293e28ca101d7915fcc3061","versionStart":"2024-10-06","quote":"De boring wordt uitgevoerd volgens de regels van goed vakmanschap, zoals opgenomen in de code van goede praktijk voor boren, exploiteren en afsluiten van boorputten voor grondwaterwinning, vastgesteld in bijlage 5.53.1 bij dit besluit."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a4f719620cb1b8ebb3676a11","versionStart":"2024-10-06","quote":"Grondwaterwinningen en boringen worden aangelegd, gewijzigd, verbouwd en geëxploiteerd volgens de regels van goed vakmanschap, die opgenomen zijn in de code van goede praktijk voor boren, exploiteren en afsluiten van boorputten voor grondwaterwinning, vermeld in bijlage 5.53.1, die bij dit besluit is gevoegd."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0293e28ca101d7915fcc3061","versionStart":"2024-10-06","quote":"ART. 5.55.1.2. (vanaf 2024-10-06)"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a4f719620cb1b8ebb3676a11","versionStart":"2024-10-06","quote":"ART. 6.9.1.1. (vanaf 2024-10-06)"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8d5af81093c30c63f5356ff6","versionStart":"2019-10-01","quote":"(Zie BVR 16 mei 2014, B.S. 24 september 2014, art. 568, I: 4 oktober 2014)"}],"actor":{"text":"Not named: the paragraph is worded passively ('worden bezorgd'). It concerns geotechnical borings for the investigation of ground stability.","evidenceIds":["e1","e3"]},"action":{"text":"Delivers the boring data also digitally in the format set by the Databank Ondergrond Vlaanderen, as XML files meeting the guidelines published by DOV on http://dov.vlaanderen.be.","evidenceIds":["e3"]},"conditions":[{"text":"Applies to geotechnical borings for the investigation of ground stability (annex 5.53.1, chapter 4).","evidenceIds":["e1","e2"]},{"text":"The requirement is met only for data validated according to the DOV guidelines.","evidenceIds":["e3"]},{"text":"Annex 5.53.1 is a code of good practice that binds through the articles referring to it, among them art. 5.55.1.2 (borings of chapter 5.55, rubric 55) and art. 6.9.1.1 (non-classified groundwater extractions and borings, chapter 6.9), which require borings to be carried out according to it.","evidenceIds":["e4","e5"]}],"limitations":["Read in the archived Codex plain-text VLAREM II (flemish-vlarem-ii-1995): annex 5.53.1 in its consolidated version from 1 October 2019 (the passage carries amendment notes of 2014, 2017 and 2019), art. 5.55.1.2 and art. 6.9.1.1 in their versions from 6 October 2024; the dated copy flemish-vlarem-ii-1995-codex-2026-12-13 holds the quoted annex wording. The authentic Belgian Official Gazette text was not checked.","Which referring article makes chapter 4 of annex 5.53.1 binding for a given boring depends on its classification (for example rubric 55 or non-classified), which the annex does not settle and which was not determined here.","The paragraph does not say who delivers the data, to whom or by when. The DOV guidelines and website were not consulted. Other requirements of points 5 and 6 of chapter 4 are in lk-38e4f0f7-36a8-4e65-b837-f57575ef2c0f (sketch, photo and technical sheet), lk-a120f31b-fff7-4e1e-87d4-d856975f6961 (field boring log), lk-fed8c22b-f362-4d88-a6cc-41aec3abc573 (campaign report).","LR5 improvement 2026-12-25: split from the compound record lk-5a5fff11-acd7-456a-a4a3-deae62d18378; this record states the DOV data delivery of point 6 of chapter 4. Quotations re-checked against the archived text.","Research proposition, not validated; not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"relationships":[{"type":"SPLIT_FROM","target":"lk-5a5fff11-acd7-456a-a4a3-deae62d18378","evidenceIds":["e3"],"note":"Atomic successor: annex 5.53.1, chapter 4, point 6, last paragraph (DOV data delivery)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-10-06","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8"],"note":"Later than strictly necessary. The date is the start of the archived versions of arts. 5.55.1.2 and 6.9.1.1 of VLAREM II, which make annex 5.53.1 binding. Art. 568 of the Flemish government decree of 16 May 2014 added chapter 4 to the annex from 4 October 2014, with the same words on this point; the annex version from 1 October 2019, named in the title, did not change them. The rule therefore applied before 6 October 2024, but the earlier full texts of the two articles were not compared."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex text shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-9cec48f0-90ab-4de2-95bb-ee442d9d3448

- inputSha256: `e65117a88835ae9242e1a565b4f09dc8cbd97d92ce2bb0809a67021af5ed7e7e`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-af4328cab758ed4881892285 (context), flemish-vlarem-ii-1995/p-6f10454682d6b368ee3757b8 (cited), flemish-vlarem-ii-1995/p-8d5af81093c30c63f5356ff6 (cited), flemish-vlarem-ii-1995/p-650ac53b0a3540498512d5d5 (context), flemish-vlarem-ii-1995/p-6c0d337e1fc8ae4c4aa04e1c (context), flemish-vlarem-ii-1995/p-0293e28ca101d7915fcc3061 (cited), flemish-vlarem-ii-1995/p-15b510e355fbecf7c011b01b (context), flemish-vlarem-ii-1995/p-070110455d009df6ac93da7e (context), flemish-vlarem-ii-1995/p-a4f719620cb1b8ebb3676a11 (cited), flemish-vlarem-ii-1995/p-b98214dd7a96cf00315ddee4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9cec48f0-90ab-4de2-95bb-ee442d9d3448","kind":"obligation","title":"VLAREM II annex 5.53.1, chapter 5, point 2 (borings for cathodic protection of gas pipelines, version from 1 October 2019): where the poorly permeable layer between two aquifers was drilled through, a swelling-clay filling seals the upper from the lower aquifer, with fine swelling clay for a quick seal","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6f10454682d6b368ee3757b8","versionStart":"2019-10-01","quote":"Hoofdstuk 5. Boringen in het kader van kathodische bescherming van gasleidingen"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6f10454682d6b368ee3757b8","versionStart":"2019-10-01","quote":"Naast de bepalingen die opgenomen zijn in de hoofdstukken 1 en 2 van deze bijlage, zijn ook de volgende bepalingen van toepassing:"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8d5af81093c30c63f5356ff6","versionStart":"2019-10-01","quote":"2. Bij het bereiken van de gewenste diepte wordt een anodestaaf in de boorput geplaatst."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8d5af81093c30c63f5356ff6","versionStart":"2019-10-01","quote":"Op de plaats waar tussen twee watervoerende grondlagen de slecht waterdoorlatende grondlaag werd"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8d5af81093c30c63f5356ff6","versionStart":"2019-10-01","quote":"wordt in een opvulling met zwelklei voorzien om een afsluiting te verkrijgen tussen de bovenliggende en de onderliggende watervoerende laag."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8d5af81093c30c63f5356ff6","versionStart":"2019-10-01","quote":"Om in een snelle afsluiting van de slecht waterdoorlatende grondlaag te voorzien, wordt daar een fijne zwelklei toegepast."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0293e28ca101d7915fcc3061","versionStart":"2024-10-06","quote":"De boring wordt uitgevoerd volgens de regels van goed vakmanschap, zoals opgenomen in de code van goede praktijk voor boren, exploiteren en afsluiten van boorputten voor grondwaterwinning, vastgesteld in bijlage 5.53.1 bij dit besluit."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a4f719620cb1b8ebb3676a11","versionStart":"2024-10-06","quote":"Grondwaterwinningen en boringen worden aangelegd, gewijzigd, verbouwd en geëxploiteerd volgens de regels van goed vakmanschap, die opgenomen zijn in de code van goede praktijk voor boren, exploiteren en afsluiten van boorputten voor grondwaterwinning, vermeld in bijlage 5.53.1, die bij dit besluit is gevoegd."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0293e28ca101d7915fcc3061","versionStart":"2024-10-06","quote":"ART. 5.55.1.2. (vanaf 2024-10-06)"},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a4f719620cb1b8ebb3676a11","versionStart":"2024-10-06","quote":"ART. 6.9.1.1. (vanaf 2024-10-06)"},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8d5af81093c30c63f5356ff6","versionStart":"2019-10-01","quote":"(Zie BVR 16 mei 2014, B.S. 24 september 2014, art. 568, I: 4 oktober 2014)"}],"actor":{"text":"Whoever carries out a boring for the cathodic protection of gas pipelines. The point is worded passively and does not name the responsible person.","evidenceIds":["e1","e3"]},"action":{"text":"At the place where the poorly permeable layer between two aquifers was drilled through, provides a filling of swelling clay that seals the overlying from the underlying aquifer, using fine swelling clay there for a quick seal.","evidenceIds":["e4","e5","e6"]},"conditions":[{"text":"Applies to borings for the cathodic protection of gas pipelines (annex 5.53.1, chapter 5), in addition to chapters 1 and 2 of the annex.","evidenceIds":["e1","e2"]},{"text":"Applies when the boring has drilled through a poorly permeable layer between two aquifers; the anode rod is placed once the required depth is reached and the surrounding space is filled with coke.","evidenceIds":["e3","e4"]},{"text":"Annex 5.53.1 is a code of good practice that binds through the articles referring to it, among them art. 5.55.1.2 (borings of chapter 5.55, rubric 55) and art. 6.9.1.1 (non-classified groundwater extractions and borings, chapter 6.9), which require borings to be carried out according to it.","evidenceIds":["e7","e8"]}],"limitations":["Read in the archived Codex plain-text VLAREM II (flemish-vlarem-ii-1995): annex 5.53.1 in its consolidated version from 1 October 2019 (the passage carries amendment notes of 2014, 2017 and 2019), art. 5.55.1.2 and art. 6.9.1.1 in their versions from 6 October 2024; the dated copy flemish-vlarem-ii-1995-codex-2026-12-13 holds the quoted annex wording. The authentic Belgian Official Gazette text was not checked.","Which referring article makes chapter 5 of annex 5.53.1 binding for a given boring depends on its classification (for example rubric 55 or non-classified), which the annex does not settle and which was not determined here.","The point says the clay plugs may interrupt the coke column ('desgewenst'); that option is not a separate duty here. Other points of chapter 5 are in lk-28099993-16c9-42bd-9550-af6116ada8b0 (point 1, soil samples), lk-7847ef87-f2cf-4973-8d3e-e93fdcff7419 (point 5, drilling sludge), lk-f3b7f14d-8e9e-48d5-a0ea-5a977ba03e2e (point 6, drilling report); points 3 and 4 (vent pipe, coke and clay filling) are not stated.","LR5 improvement 2026-12-25: split from the compound record lk-47810989-ee41-4c76-829d-309d24507c3e; this record states the swelling-clay seal of point 2 of chapter 5. Quotations re-checked against the archived text.","Research proposition, not validated; not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"relationships":[{"type":"SPLIT_FROM","target":"lk-47810989-ee41-4c76-829d-309d24507c3e","evidenceIds":["e5"],"note":"Atomic successor: annex 5.53.1, chapter 5, point 2 (swelling-clay seal between aquifers)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-10-06","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11"],"note":"Later than strictly necessary. The date is the start of the archived versions of arts. 5.55.1.2 and 6.9.1.1 of VLAREM II, which make annex 5.53.1 binding. Art. 568 of the Flemish government decree of 16 May 2014 added chapter 5 to the annex from 4 October 2014, with the same words on this point; the annex version from 1 October 2019, named in the title, did not change them. The rule therefore applied before 6 October 2024, but the earlier full texts of the two articles were not compared."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex text shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-9f25b060-a2ff-40d0-b283-90bcb8d51c0b

- inputSha256: `e3dfc18b8dff035bcf29971db0fd81b3be8f74b40e625df0242a90d6062eb59d`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-93f6a434e3a851ccb4f8290c (context), flemish-vlarem-ii-1995/p-9f25b060a2ff10d0a28390bc (cited), flemish-vlarem-ii-1995/p-e5f6f53b998938b8706f8122 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9f25b060-a2ff-40d0-b283-90bcb8d51c0b","kind":"definition","title":"Bathing water quality classification","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9f25b060a2ff10d0a28390bc","versionStart":"2008-05-15","quote":"Op basis van de resultaten van de zwemwaterkwaliteitsbeoordeling, uitgevoerd overeenkomstig artikel 3 van deel II van bijlage 2.3.3, deelt de Vlaamse Milieumaatschappij het zwemwater, overeenkomstig de criteria, vermeld in artikel 4 van deel II van de bijlage 2.3.3., als volgt in :"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9f25b060a2ff10d0a28390bc","versionStart":"2008-05-15","quote":"1° slecht;"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9f25b060a2ff10d0a28390bc","versionStart":"2008-05-15","quote":"2° aanvaardbaar;"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9f25b060a2ff10d0a28390bc","versionStart":"2008-05-15","quote":"3° goed, of"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9f25b060a2ff10d0a28390bc","versionStart":"2008-05-15","quote":"4° uitstekend."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9f25b060a2ff10d0a28390bc","versionStart":"2008-05-15","quote":"ART. 2.3.7.3.1. (vanaf 2008-05-15)"}],"actor":{"text":"VMM","evidenceIds":["e1","e2","e3","e4","e5"]},"action":{"text":"Classify bathing water using the assessment and annex criteria into poor, sufficient, good or excellent.","evidenceIds":["e1","e2","e3","e4","e5"]},"limitations":["Draft reading of archived VLAREM II only. Verify original, applicable version, scope, referenced provisions, amendments, permits and effective dates. Actor may be implicit. Empty arrays do not establish absence. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2008-05-15","evidenceIds":["e6","e1","e2","e3","e4","e5"],"note":"Start of the archived version of VLAREM II art. 2.3.7.3.1. The first classification had to be completed only by the end of the 2015 bathing season (art. 2.3.7.3.2), so classes may not have existed for every water before then. The assessment rules and criteria are in annex 2.3.3, whose archived version starts on 1 June 2023; the record does not state them. The section covers only designated bathing waters, not swimming pools (art. 2.3.7.1.1)."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex text shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-d6747785-faa9-400f-bf81-33b3b0a427aa

- inputSha256: `7780eba581cd7ab3f928f198abf3c33042a363a6747048c2a247f94224ec76c2`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-a15af5fcf4fa4526fc3c950e (context), flemish-vlarem-ii-1995/p-d72088ade248a1e6b9a11dad (cited), flemish-vlarem-ii-1995/p-9adcde209604bcbb0c2bb8b0 (cited), flemish-vlarem-ii-1995/p-4119e9fadc417568799206d6 (context), flemish-vlarem-ii-1995/p-d1717568c5c18b976e094cc7 (cited), flemish-vlarem-ii-1995/p-78b9ad7a954c5872a2832695 (cited), flemish-vlarem-ii-1995/p-cf1c83f46003809e659f3c55 (context), flemish-vlarem-ii-water-amendment-decree-2024-06-21/p-91f7bce29f569e35bfeb1320 (context), flemish-vlarem-ii-water-amendment-decree-2024-06-21/p-4ea025712e0f2167a162de7d (cited), flemish-vlarem-ii-water-amendment-decree-2024-06-21/p-2d6ebe8c6f3604c6f4bc41d9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d6747785-faa9-400f-bf81-33b3b0a427aa","kind":"obligation","title":"VLAREM II art. 6.9.1.3 §§ 3-4 (part 6, non-classified boreholes for thermal energy storage, version from 6 October 2024): the pressure in the pipes is monitored automatically, the system shuts down automatically on pressure loss, and a loop whose leak caused the loss is taken out of service under chapter 3 of annex 5.53.1; for installations installed before 1 July 2014 this applies from 1 January 2015","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d72088ade248a1e6b9a11dad","versionStart":"2024-10-06","quote":"ART. 6.9.1.3. (vanaf 2024-10-06)\nVoor boringen in het kader van thermische energieopslag in boorgaten gelden volgende bepalingen:"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d1717568c5c18b976e094cc7","versionStart":"2024-10-06","quote":"§3. De druk in de leidingen wordt automatisch gemonitord. Bij drukverlies moet het systeem automatisch uitvallen. Als het drukverlies het gevolg is van een lek in een lus, wordt de lus in kwestie buiten dienst gesteld conform hoofdstuk 3 van bijlage 5.53.1."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-78b9ad7a954c5872a2832695","versionStart":"2024-10-06","quote":"§4. Paragraaf 2 en 3 gelden vanaf 1 januari 2015, voor inrichtingen die voor 1 juli 2014 geïnstalleerd werden."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9adcde209604bcbb0c2bb8b0","versionStart":"2024-10-06","quote":"De exploitant houdt een verslag daarvan ter inzage van de toezichthouder."},{"id":"e5","sourceId":"flemish-vlarem-ii-water-amendment-decree-2024-06-21","passageId":"p-4ea025712e0f2167a162de7d","versionStart":"2024-10-06","quote":"ART 50. (vanaf 2024-10-06)"}],"actor":{"text":"Not named in §§ 3 and 4, which are worded in the passive; § 1 of the same article addresses the operator (exploitant) of the borehole thermal energy storage system, who keeps the inspection report available to the supervisor.","evidenceIds":["e1","e4"]},"action":{"text":"Monitors pipe pressure automatically, ensures automatic shutdown on pressure loss and decommissions a leaking loop under annex 5.53.1.","evidenceIds":["e2"]},"timing":[{"text":"For installations installed before 1 July 2014, from 1 January 2015.","evidenceIds":["e3"]},{"text":"Article version from 6 October 2024.","evidenceIds":["e1"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); art. 6.9.1.3 is shown in its version 'vanaf 2024-10-06'. Whether that version is still in force on 9 December 2026, and any later amendment, was not verified.","Paragraphs 1, 2 and 5 (five-yearly expert inspection, antifreeze only after pressure tests, notice to the supervisor two days before drilling) are outside the batch and were read as context only.","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-10-06","evidenceIds":["e5","e1","e2","e3"],"note":"Start of the archived version of VLAREM II art. 6.9.1.3, as the title says. Later than strictly necessary for the quoted paragraphs: the decree of 21 June 2024 that made this version replaced only § 2 (art. 50), so §§ 3 and 4 probably read the same before. The date of 1 January 2015 for installations installed before 1 July 2014 has passed. Chapter 6.9 covers non-classified boreholes only; classified ones fall under art. 5.55.2.8."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex text shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-e0d4a4c2-9bd4-485d-b1f5-a785b8d51c22

- inputSha256: `8fca350eaa4a6d8d4ab68569ea4763590296550d8574ea97d589debcb081e0d6`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-9cae96df4ab86f46dc7c5af2 (context), flemish-vlarem-ii-1995/p-e0d4a4c29bd4285d81f5a785 (cited), flemish-vlarem-ii-1995/p-f62dbafeec4797d47ac46d90 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e0d4a4c2-9bd4-485d-b1f5-a785b8d51c22","kind":"prohibition","title":"REACH Annex XIV authorised-use restriction","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e0d4a4c29bd4285d81f5a785","versionStart":"2010-03-05","quote":"Overeenkomstig artikel 56 van de Verordening (EG) nr. 1907/2006 mag een fabrikant, importeur of downstreamgebruiker een in bijlage XIV van de Verordening (EG) nr. 1907/2006 opgenomen stof niet voor een bepaald gebruik gebruiken, tenzij voldaan is aan de bepalingen gesteld in artikel 56 van deze Verordening."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e0d4a4c29bd4285d81f5a785","versionStart":"2010-03-05","quote":"ART. 4.1.11.2. (vanaf 2010-03-05)"}],"actor":{"text":"Manufacturer, importer or downstream user","evidenceIds":["e1"]},"action":{"text":"Do not use a substance listed in Annex XIV for a specified use unless REACH article 56 provisions are satisfied.","evidenceIds":["e1"]},"limitations":["Draft reading of archived VLAREM II only. Verify original, applicable version, scope, referenced provisions, amendments, permits and effective dates. Actor may be implicit. Empty arrays do not establish absence. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2010-03-05","evidenceIds":["e2","e1"],"note":"Start of the archived version of VLAREM II art. 4.1.11.2. The article stands in part 4 of VLAREM II, the general conditions for classified installations. It repeats art. 56 of Regulation (EC) No 1907/2006 (REACH), which applies directly to every manufacturer, importer and downstream user, so the ban does not depend on classification. Which substances and dates apply follows from Annex XIV, which is not covered by this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex text shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-e0e11ee4-28aa-4599-9709-692cb578ca66

- inputSha256: `fe0ecd6429d49bb18d50410e9cbe5c5e5044479d95ecf24167e7e90e3392a395`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-17031be3c8fba332794300aa (context), flemish-vlarem-ii-1995/p-f522ea02bfad44a43dd99d94 (cited), flemish-vlarem-ii-1995/p-e50cdda28c7dbd3483c85b83 (context), flemish-vlarem-ii-1995/p-0c16efa622a21cc35d4efaa5 (context), flemish-vlarem-ii-1995/p-e81a5ebb6b77c37ef6410193 (cited), flemish-vlarem-ii-1995/p-3d162f367b04abe444413af8 (cited), flemish-vlarem-ii-1995/p-adaa23bd23f065dee35e3ce3 (context), flemish-vlarem-ii-1995/p-2adbd23d3881a754c05b052d (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-e0e11ee4-28aa-4599-9709-692cb578ca66","kind":"definition","title":"VLAREM II annex 1, rubric 54 (artificial groundwater recharge, version from 3 November 2026 to 25 September 2027): infiltration into the saturated or unsaturated zone of rainwater that has not been in contact with polluting substances, infiltration via basins for public water supply and irrigation are not covered by rubric 54; other artificial recharge below 2,500 m³ a day is class 2 when the water enters wholly in the unsaturated zone or via an above-ground infiltration facility and class 1 when it enters at least partly in the saturated zone, and from 2,500 m³ a day it is class 1","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f522ea02bfad44a43dd99d94","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"54. | kunstmatig aanvullen van grondwater (op een andere wijze dan de wijzen, vermeld in rubriek 52, 53.1, 53.2, 53.5, 53.6, 53.12 en 64)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f522ea02bfad44a43dd99d94","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"Opmerking: Onder deze rubriek valt niet: a. de infiltratie in de verzadigde en in de onverzadigde zone van hemelwater dat niet in aanraking is geweest met verontreinigende stoffen; b. de infiltratie van water via bekkens voor openbare watervoorziening; c. de irrigatie, zowel oppervlakkig als rechtstreeks in de wortelzone."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f522ea02bfad44a43dd99d94","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"| a) met een debiet van minder dan 2500 m³ per dag, en de inbrenging van het water gebeurt:\n| 1° volledig in de onverzadigde zone of via een bovengrondse infiltratievoorziening; | 2 | W | N\n| 2° minstens gedeeltelijk in de verzadigde zone van een freatische watervoerende laag, en niet via een bovengrondse infiltratievoorziening; | 1 | W | N\n| 3° minstens gedeeltelijk in de verzadigde zone, en niet volledig in een freatische watervoerende laag. | 1 | W | N"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f522ea02bfad44a43dd99d94","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"| b) met een debiet van 2500 m³ per dag of meer, en de inbrenging van het water gebeurt:\n| 1° volledig in de onverzadigde zone of via een bovengrondse infiltratievoorziening; | 1 | W | N\n| 2° minstens gedeeltelijk in de verzadigde zone van een freatische watervoerende laag, en niet via een bovengrondse infiltratievoorziening; | 1 | W | N\n| 3° minstens gedeeltelijk in de verzadigde zone, en niet volledig in een freatische watervoerende laag. | 1 | W | N"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e81a5ebb6b77c37ef6410193","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"53.1. | aanleg en exploitatie van een grondwaterwinning, met inbegrip van het weer in de ondergrond brengen van grondwater in dezelfde watervoerende laag"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e81a5ebb6b77c37ef6410193","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"53.2. | bemaling die technisch noodzakelijk is voor de verwezenlijking van werken of de aanleg van nutsvoorzieningen, allebei met inbegrip van het weer in de ondergrond brengen van bemalingswater"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3d162f367b04abe444413af8","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"In deze rubriek is inbegrepen: het nuttige gebruik van bemalingswater tot maximaal 5000 m³ per jaar en het weer in de ondergrond brengen van bemalingswater."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2adbd23d3881a754c05b052d","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"Art. Rubriek 46 tot 56.2. (vanaf 2026-11-03 tot 2027-09-25)"}],"actor":{"text":"Whoever artificially recharges groundwater otherwise than by the routes of rubrics 52, 53.1, 53.2, 53.5, 53.6, 53.12 and 64.","evidenceIds":["e1"]},"action":{"text":"Needs an environmental permit (class 2 or 1) for the recharge, except for the excluded cases, notably infiltration of unpolluted rainwater.","evidenceIds":["e1","e2","e3","e4"]},"exceptions":[{"text":"Not covered by rubric 54: infiltration of rainwater that has not been in contact with polluting substances (in the saturated or unsaturated zone), infiltration via basins for public water supply, and irrigation.","evidenceIds":["e2"]},{"text":"Recharge by the routes of rubrics 52, 53.1, 53.2, 53.5, 53.6, 53.12 and 64 is not rubric 54; in particular, returning pumped groundwater to the ground is included in subrubric 53.1 (test dewatering and test pumping, same aquifer), 53.2 (dewatering for works or utilities) and 53.5 (dewatering to use or maintain constructions or grounds).","evidenceIds":["e1","e5","e6","e7"]}],"quantities":[{"text":"Less than 2,500 m³ a day: class 2 if wholly in the unsaturated zone or via an above-ground infiltration facility; class 1 if at least partly in the saturated zone (of a phreatic aquifer not via an above-ground facility, or not wholly in a phreatic aquifer).","evidenceIds":["e3"]},{"text":"2,500 m³ a day or more: class 1 for every route.","evidenceIds":["e4"]}],"limitations":["Source: plain-text Codex Vlaanderen consolidation of VLAREM II archived with SHA-256 1acee144…dedbe744c. The classification list (annex 1, formerly VLAREM I) is embedded in this text and its rows are mechanically labelled 'Art. 5.59.1.2 §3' by the extraction; the label is wrong and the passage is annex 1 text, not art. 5.59.1.2.","Rubrics 46 to 56.2 are shown in the annex 1 version headed 'Rubriek 46 tot 56.2. (vanaf 2026-11-03 tot 2027-09-25)'. Codex lists a later version from 26 September 2027 whose text is not archived, so the thresholds may change from that date. Whether the archived version is in force on 9 December 2026 was not verified against the Belgian Official Gazette.","Only the description and the class (1, 2 or 3; class 3 is a notification, classes 1 and 2 need an environmental permit) are read from each row; the further columns (codes such as W, T, N, M, A, B, O) were not interpreted.","Whether rainwater has been in contact with polluting substances (for example run-off from a site or a parking area) is a factual question not decided here; rainwater infiltration facilities may also be governed by the regional rainwater rules and urban-planning conditions, which were not read.","Whether a given site activity is classified, in which class, and who is the operator (contractor, specialised subcontractor or client) depends on the facts and on the permit or notification; Flie must not decide classification.","Research proposition reviewed by Opus against the saved texts, not validated: not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e8","e1","e2","e3","e4","e5","e6","e7"],"note":"Start of the archived version of annex 1 of VLAREM II, rubrics 46 to 56.2. The text of rubric 54 itself is older: art. 55, 18° of the Flemish government decree of 21 June 2024 replaced it from 8 April 2025. The quoted rows of rubric 53 are only proven here from 3 November 2026. Art. 1.1.2 defines artificial recharge as active recharge that uses a pump, an installation or other equipment."},"applicationUntil":{"status":"OPEN_ENDED","note":"The quoted version ends on 25 September 2027, but the archived version from 26 September 2027 repeats rubric 54 and the quoted parts of rubric 53. Later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-e2bda0b5-ecc4-4a13-b874-b14bb8d51c16

- inputSha256: `1d4fc1ca22371542a4031dea1cc513641b090fd1950f9ca10b22c23f149c2385`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-955c4ae9f76315cbd948e178 (context), flemish-vlarem-ii-1995/p-e2bda0b5ecc44a133874b14b (cited), flemish-vlarem-ii-1995/p-6c5e2a5a45a94fd15d9c439f (context), flemish-vlarem-ii-1995/p-943f3f258c6c29561a4585b4 (context), flemish-vlarem-ii-1995/p-67fbec7900d5186c672d2cd9 (cited), flemish-vlarem-ii-1995/p-16a809f212b3d35a4fe16c72 (cited), flemish-vlarem-ii-1995/p-73e99e509109228d03df1c06 (context), flemish-vlarem-ii-1995/p-3fd39da858d4c052495ee8b5 (cited), flemish-vlarem-ii-1995/p-fb07b75d63add8055124b2e7 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e2bda0b5-ecc4-4a13-b874-b14bb8d51c16","kind":"exception","title":"Nonhazardous non-inert extractive waste exclusions","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e2bda0b5ecc44a133874b14b","versionStart":"2008-08-25","quote":"Artikel 5.2.6.5.1, § 3, artikel 5.2.6.6.1, § 3 en § 4, artikel 5.2.6.7.1, § 4 en artikel 5.2.6.8.1 zijn niet van toepassing op niet-gevaarlijk niet-inert afval, tenzij deze worden gestort in een afvalvoorziening van catergorie A."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-67fbec7900d5186c672d2cd9","versionStart":"2008-08-25","quote":"ART. 5.2.6.0.1. (vanaf 2008-08-25)"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-16a809f212b3d35a4fe16c72","versionStart":"2008-08-25","quote":"§ 1. De bepalingen van deze afdeling zijn van toepassing op de inrichtingen, vermeld in rubriek 2.3.11 van de indelingslijst."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3fd39da858d4c052495ee8b5","versionStart":"2008-08-25","quote":"moet uiterlijk op 1 mei 2012 aan de bepalingen van deze afdeling voldoen, behalve de afvalvoorzieningen, vermeld in artikel 5.2.6.8.1, § 1, die uiterlijk op 1 mei 2014 aan de bepalingen van deze afdeling moeten voldoen"}],"actor":{"text":"Party assessing extractive waste facility obligations","evidenceIds":["e1"]},"action":{"text":"Do not apply the enumerated provisions to nonhazardous non-inert waste.","evidenceIds":["e1"]},"exceptions":[{"text":"Category A waste facility disposal.","evidenceIds":["e1"]}],"limitations":["Draft reading of archived VLAREM II only. Verify original, applicable version, scope, referenced provisions, amendments, permits and effective dates. Actor may be implicit. Empty arrays do not establish absence. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-05-01","evidenceIds":["e2","e3","e4","e1"],"note":"Later than strictly necessary. VLAREM II art. 5.2.6.0.1, § 2, which excludes non-hazardous non-inert waste, is archived in its version from 25 August 2008. Art. 5.2.6.10.1, § 1 gave facilities that were permitted or in operation on 1 May 2008 until 1 May 2012, and those of art. 5.2.6.8.1, § 1 until 1 May 2014, to comply with section 5.2.6. The last of these dates is used, so that the date is right for every facility. Some articles named in the quotation have later versions (art. 5.2.6.5.1, 5.2.6.6.1 and 5.2.6.7.1 from 1 January 2019); the record does not state their content. The exclusion works only within section 5.2.6 on extractive waste, installations of rubric 2.3.11 (§ 1)."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex text shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-e3d40c90-cd82-469f-bc75-5a94b8d51c26

- inputSha256: `51e96cd480b9cc80039d275d7e06b11a5d658d2ef571ce9a850bf5b93d78588e`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-4336841d9c2ac0be4e21582e (context), flemish-vlarem-ii-1995/p-e3d40c90cd82269f0c755a94 (cited), flemish-vlarem-ii-1995/p-23094e71cba3420ea667b22b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e3d40c90-cd82-469f-bc75-5a94b8d51c26","kind":"reference","title":"Supplementary basic surface water environmental quality standards","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e3d40c90cd82269f0c755a94","versionStart":"2011-01-21","quote":"De basismilieukwaliteitsnormen, vermeld in artikel 2.3.1.1, gelden ook voor de oppervlaktewateren vermeld in afdeling 2.3.2, 2.3.3, 2.3.4 en 2.3.5, als ze de voor die wateren geldende, bijzondere milieukwaliteitsnormen aanvullen of verstrengen."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e3d40c90cd82269f0c755a94","versionStart":"2011-01-21","quote":"ART. 2.3.1.2. (vanaf 2011-01-21)"}],"actor":{"text":"Party assessing surface water quality","evidenceIds":["e1"]},"action":{"text":"Apply basic standards in article 2.3.1.1 to waters in sections 2.3.2–2.3.5 when they supplement or strengthen specific standards.","evidenceIds":["e1"]},"limitations":["Draft reading of archived VLAREM II only. Verify original, applicable version, scope, referenced provisions, amendments, permits and effective dates. Actor may be implicit. Empty arrays do not establish absence. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2011-01-21","evidenceIds":["e2","e1"],"note":"Start of the archived version of VLAREM II art. 2.3.1.2. The article still names section 2.3.4 (fish water), but that section was repealed on 11 December 2015, so the rule now works only for the waters of sections 2.3.2, 2.3.3 and 2.3.5. The basic standards of art. 2.3.1.1 have a later version (1 January 2019); the record does not state their content."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex text shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-ed7cc86b-232b-4681-b7d5-4771d0411645

- inputSha256: `6fe9af6815df9180e0cd2a6912321e841e770c9713a5e9fa0c4e7bba6d6b3588`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-e8341ff4854a270e65b9cc72 (context), flemish-vlarem-ii-1995/p-12bff5a63d0fd68cf8154a56 (cited), flemish-vlarem-ii-1995/p-06108d05439a19ec28b4557b (context), flemish-vlarem-ii-1995/p-7d0aede89e6c264a85c17d66 (context), flemish-vlarem-ii-1995/p-84d4d6cac29cc2a747f53246 (cited), flemish-vlarem-ii-1995/p-47dc5c3f1c8d1821cb3ae67d (cited), flemish-vlarem-ii-1995/p-c97e85c9c4508de9503e3803 (context), flemish-environment-eu-directives-amendment-decree-2013-06-07/p-715d80efe04dee76f8da1181 (context), flemish-environment-eu-directives-amendment-decree-2013-06-07/p-36fb21641194943b74b1ca0f (cited), flemish-environment-eu-directives-amendment-decree-2013-06-07/p-b948f1001e4974131530905b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ed7cc86b-232b-4681-b7d5-4771d0411645","kind":"deadline","title":"VLAREM II art. 2.7.1.2, second paragraph (version from 1 August 2006): OVAM sends the yearly reports on art. 5.2.4.1.6 § 2 permits to the European Commission every three years through the appropriate channels, as part of the art. 2.7.1.1 report on the implementation of Directive 1999/31/EC, which is sent within nine months after the end of the three-year period it covers","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-12bff5a63d0fd68cf8154a56","versionStart":"2006-08-01","quote":"Overeenkomstig de Beschikking van de Raad 2003/33/EG van 19 december 2002 tot vaststelling van criteria en procedures voor het aanvaarden van afvalstoffen op stortplaatsen overeenkomstig artikel 16 en bijlage II van Richtlijn 1999/31/EG betreffende het storten van afvalstoffen, en meer bepaald punt 2 van de bijlage ervan, stelt de OVAM jaarlijks een verslag op over het aantal vergunningen die krachtens de bepalingen van artikel 5.2.4.1.6, § 2, zijn afgegeven."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-12bff5a63d0fd68cf8154a56","versionStart":"2006-08-01","quote":"Die verslagen worden om de drie jaar door de OVAM via de geëigende kanalen aan de Europese Commissie toegezonden als onderdeel van de rapportage bedoeld in artikel 2.7.1.1."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-84d4d6cac29cc2a747f53246","versionStart":"2013-09-20","quote":"§ 1. Overeenkomstig artikel 15 van de EG-richtlijn 1999/31/EG van 26 april 1999 betreffende het storten van afvalstoffen zendt de OVAM om de drie jaar via de geëigende kanalen aan de Europese Commissie een verslag over de uitvoering van deze EG-richtlijn"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-47dc5c3f1c8d1821cb3ae67d","versionStart":"2013-09-20","quote":"§ 2. Het verslag wordt aan de Europese Commissie toegezonden, telkens binnen negen maanden na afloop van de periode van drie jaar waarop het betrekking heeft."},{"id":"e5","sourceId":"flemish-environment-eu-directives-amendment-decree-2013-06-07","passageId":"p-36fb21641194943b74b1ca0f","versionStart":"2013-09-20","quote":"In artikel 2.7.1.1 van hetzelfde besluit, hersteld bij het besluit van de Vlaamse Regering van 12 mei 2006, wordt paragraaf 2 vervangen door wat volgt"}],"actor":{"text":"OVAM (Openbare Vlaamse Afvalstoffenmaatschappij).","evidenceIds":["e2"]},"action":{"text":"Sends the yearly reports on permits issued under art. 5.2.4.1.6 § 2 to the European Commission through the appropriate channels, as part of the reporting under art. 2.7.1.1.","evidenceIds":["e1","e2","e3"]},"timing":[{"text":"Every three years.","evidenceIds":["e2"]},{"text":"The art. 2.7.1.1 report, of which these reports form part, is sent within nine months after the end of the three-year period it covers (art. 2.7.1.1 § 2).","evidenceIds":["e2","e4"]}],"limitations":["Source: VLAREM II (Flemish government decree of 1 June 1995), Codex Vlaanderen open data converted to plain text (flemish-vlarem-ii-1995, SHA-256 1acee144…). Currency: the Codex consolidation of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) shows art. 2.7.1.2 only in its version from 1 August 2006, art. 2.7.1.1 in its version from 20 September 2013 and art. 5.2.4.1.6 in its version from 4 October 2014, with the quoted wording. Archived Codex Vlaanderen consolidations only; the Belgian Official Gazette texts of the amending decrees were not read.","EU law: art. 2.7.1.2 implements Council Decision 2003/33/EC (annex, point 2) and art. 2.7.1.1 implements art. 15 of Directive 1999/31/EC; neither EU text, nor any later amendment of them (such as by Directive (EU) 2018/850), is archived. Whether the EU reporting duty or its cadence has changed is therefore unknown; this record states only the Flemish rule as consolidated.","An internal duty of OVAM (the Flemish waste agency); it imposes nothing on a landfill operator or a construction company.","LR5 improvement 2026-12-25: split from lk-12bff5a6-3d0f-468c-b815-4a56b8d51c03 by paragraph: the three-yearly forwarding to the European Commission (second paragraph of art. 2.7.1.2, tied to the art. 2.7.1.1 report) is a separate step from the yearly report of the first paragraph, which is lk-62bb2f9c-7d54-4153-8be5-54cd99e2df7e. Quotations re-checked against the archived Codex text.","Research proposition, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-12bff5a6-3d0f-468c-b815-4a56b8d51c03","evidenceIds":["e2"],"note":"Atomic successor: art. 2.7.1.2, second paragraph (three-yearly forwarding to the European Commission)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2013-09-20","evidenceIds":["e1","e2","e3","e4","e5"],"note":"Later than strictly necessary. VLAREM II art. 2.7.1.2 is archived in its version from 1 August 2006. The date is that of the archived version of art. 2.7.1.1, quoted for the three-year report and the nine-month period; art. 45 of the Flemish government decree of 7 June 2013 replaced its § 2 to remove a repetition. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex text shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-f3b7f14d-8e9e-48d5-a0ea-5a977ba03e2e

- inputSha256: `d29339d165dbdbb7d586c8362b78801717de7f21f35c637916d38841c4a7580e`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-af4328cab758ed4881892285 (context), flemish-vlarem-ii-1995/p-6f10454682d6b368ee3757b8 (cited), flemish-vlarem-ii-1995/p-8d5af81093c30c63f5356ff6 (cited), flemish-vlarem-ii-1995/p-650ac53b0a3540498512d5d5 (context), flemish-vlarem-ii-1995/p-6c0d337e1fc8ae4c4aa04e1c (context), flemish-vlarem-ii-1995/p-0293e28ca101d7915fcc3061 (cited), flemish-vlarem-ii-1995/p-15b510e355fbecf7c011b01b (context), flemish-vlarem-ii-1995/p-070110455d009df6ac93da7e (context), flemish-vlarem-ii-1995/p-a4f719620cb1b8ebb3676a11 (cited), flemish-vlarem-ii-1995/p-b98214dd7a96cf00315ddee4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f3b7f14d-8e9e-48d5-a0ea-5a977ba03e2e","kind":"obligation","title":"VLAREM II annex 5.53.1, chapter 5, point 6 (borings for cathodic protection of gas pipelines, version from 1 October 2019): the operator keeps a drilling report drawn up by the executing party, with the administrative data, the boring profile, the layers drilled and the materials and techniques used; the report is delivered digitally in the format of the Databank Ondergrond Vlaanderen","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6f10454682d6b368ee3757b8","versionStart":"2019-10-01","quote":"Hoofdstuk 5. Boringen in het kader van kathodische bescherming van gasleidingen"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6f10454682d6b368ee3757b8","versionStart":"2019-10-01","quote":"Naast de bepalingen die opgenomen zijn in de hoofdstukken 1 en 2 van deze bijlage, zijn ook de volgende bepalingen van toepassing:"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8d5af81093c30c63f5356ff6","versionStart":"2019-10-01","quote":"6.De exploitant zal een boorverslag, opgemaakt door dienst uitvoerder, bewaren."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8d5af81093c30c63f5356ff6","versionStart":"2019-10-01","quote":"Het boorverslag geeft een beschrijving van de administratieve gegevens van de boring (opdrachtgever, ligging, datum, enzovoort), het boorprofiel en de beschrijving van de doorboorde grondlagen, gebruikte materialen en technieken, enzovoort."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8d5af81093c30c63f5356ff6","versionStart":"2019-10-01","quote":"Het boorverslag wordt digitaal in het formaat, vastgesteld door de Databank Ondergrond Vlaanderen, worden bezorgd. De XML-bestanden voldoen aan de richtlijnen die de DOV heeft vastgelegd op de website http://dov.vlaanderen.be. Alleen voor data die conform de richtlijnen werden gevalideerd, is er voldaan aan voorgaande verplichting."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0293e28ca101d7915fcc3061","versionStart":"2024-10-06","quote":"De boring wordt uitgevoerd volgens de regels van goed vakmanschap, zoals opgenomen in de code van goede praktijk voor boren, exploiteren en afsluiten van boorputten voor grondwaterwinning, vastgesteld in bijlage 5.53.1 bij dit besluit."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a4f719620cb1b8ebb3676a11","versionStart":"2024-10-06","quote":"Grondwaterwinningen en boringen worden aangelegd, gewijzigd, verbouwd en geëxploiteerd volgens de regels van goed vakmanschap, die opgenomen zijn in de code van goede praktijk voor boren, exploiteren en afsluiten van boorputten voor grondwaterwinning, vermeld in bijlage 5.53.1, die bij dit besluit is gevoegd."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0293e28ca101d7915fcc3061","versionStart":"2024-10-06","quote":"ART. 5.55.1.2. (vanaf 2024-10-06)"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a4f719620cb1b8ebb3676a11","versionStart":"2024-10-06","quote":"ART. 6.9.1.1. (vanaf 2024-10-06)"},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8d5af81093c30c63f5356ff6","versionStart":"2019-10-01","quote":"(Zie BVR 16 mei 2014, B.S. 24 september 2014, art. 568, I: 4 oktober 2014)"}],"actor":{"text":"The operator (exploitant) of the boring for the cathodic protection of gas pipelines keeps the report; the report is drawn up by the executing party ('dienst uitvoerder').","evidenceIds":["e1","e3"]},"action":{"text":"Keeps a drilling report drawn up by the executing party, describing the administrative data of the boring (client, location, date and so on), the boring profile, the layers drilled and the materials and techniques used; the drilling report is delivered digitally in the format set by the Databank Ondergrond Vlaanderen.","evidenceIds":["e3","e4","e5"]},"conditions":[{"text":"Applies to borings for the cathodic protection of gas pipelines (annex 5.53.1, chapter 5), in addition to chapters 1 and 2 of the annex.","evidenceIds":["e1","e2"]},{"text":"The digital delivery is met only for data validated under the DOV guidelines (XML files according to the guidelines on http://dov.vlaanderen.be).","evidenceIds":["e5"]},{"text":"Annex 5.53.1 is a code of good practice that binds through the articles referring to it, among them art. 5.55.1.2 (borings of chapter 5.55, rubric 55) and art. 6.9.1.1 (non-classified groundwater extractions and borings, chapter 6.9), which require borings to be carried out according to it.","evidenceIds":["e6","e7"]}],"limitations":["Read in the archived Codex plain-text VLAREM II (flemish-vlarem-ii-1995): annex 5.53.1 in its consolidated version from 1 October 2019 (the passage carries amendment notes of 2014, 2017 and 2019), art. 5.55.1.2 and art. 6.9.1.1 in their versions from 6 October 2024; the dated copy flemish-vlarem-ii-1995-codex-2026-12-13 holds the quoted annex wording. The authentic Belgian Official Gazette text was not checked.","Which referring article makes chapter 5 of annex 5.53.1 binding for a given boring depends on its classification (for example rubric 55 or non-classified), which the annex does not settle and which was not determined here.","The annex does not say how long the report is kept, nor who delivers the digital report or to whom ('worden bezorgd' is passive). The DOV guidelines and website were not consulted. Other points of chapter 5 are in lk-28099993-16c9-42bd-9550-af6116ada8b0 (point 1, soil samples), lk-9cec48f0-90ab-4de2-95bb-ee442d9d3448 (point 2, swelling-clay seal), lk-7847ef87-f2cf-4973-8d3e-e93fdcff7419 (point 5, drilling sludge); points 3 and 4 (vent pipe, coke and clay filling) are not stated.","LR5 improvement 2026-12-25: split from the compound record lk-47810989-ee41-4c76-829d-309d24507c3e; this record states point 6 of chapter 5 (drilling report kept by the operator, with its digital DOV format). Quotations re-checked against the archived text.","Research proposition, not validated; not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"relationships":[{"type":"SPLIT_FROM","target":"lk-47810989-ee41-4c76-829d-309d24507c3e","evidenceIds":["e3"],"note":"Atomic successor: annex 5.53.1, chapter 5, point 6 (drilling report)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-10-06","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10"],"note":"Later than strictly necessary. The date is the start of the archived versions of arts. 5.55.1.2 and 6.9.1.1 of VLAREM II, which make annex 5.53.1 binding. Art. 568 of the Flemish government decree of 16 May 2014 added chapter 5 to the annex from 4 October 2014, with the same words on this point; the annex version from 1 October 2019, named in the title, did not change them. The rule therefore applied before 6 October 2024, but the earlier full texts of the two articles were not compared."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex text shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### ghent-lez-regulation-2026 p-ff75d65b2c46d4343b1809e8 (cited by lk-0226fd8c-ded8-43fc-ac0d-ff16faecda1c, lk-428bbdb2-2450-442b-aa2f-c5e4789219d9, lk-49b21dd1-0da1-4313-bd16-247d28ec5aa5, lk-57422733-5b05-41f9-b3ab-6fbe1c113c32)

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

### ghent-lez-regulation-2026 p-960dfd1afa66b9dd98d32923 (cited by lk-0226fd8c-ded8-43fc-ac0d-ff16faecda1c, lk-428bbdb2-2450-442b-aa2f-c5e4789219d9, lk-49b21dd1-0da1-4313-bd16-247d28ec5aa5, lk-57422733-5b05-41f9-b3ab-6fbe1c113c32)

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

### ghent-lez-regulation-2026 p-3dfc1bb7ebb86b24626f77af (cited by lk-0226fd8c-ded8-43fc-ac0d-ff16faecda1c, lk-428bbdb2-2450-442b-aa2f-c5e4789219d9, lk-49b21dd1-0da1-4313-bd16-247d28ec5aa5, lk-57422733-5b05-41f9-b3ab-6fbe1c113c32)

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

### ghent-lez-regulation-2026 p-acc6e2d6a678bd922c3fa27b (context by lk-0226fd8c-ded8-43fc-ac0d-ff16faecda1c, lk-428bbdb2-2450-442b-aa2f-c5e4789219d9, lk-49b21dd1-0da1-4313-bd16-247d28ec5aa5, lk-57422733-5b05-41f9-b3ab-6fbe1c113c32)

```text
Reglement voor een
lage-emissiezone (LEZ) in Gent
Goedgekeurd in de gemeenteraad van 23 april 2019
Bekendgemaakt op 25 april 2019 (treedt in werking op 1 januari 2020)
Gewijzigd in de gemeenteraad van 26 mei 2020
Bekendgemaakt op 28 mei 2020 (treedt in werking 15 juni 2020)
```

### ghent-lez-regulation-2026 p-5bb63064e637cce3d78a92bf (cited by lk-0226fd8c-ded8-43fc-ac0d-ff16faecda1c, lk-428bbdb2-2450-442b-aa2f-c5e4789219d9, lk-49b21dd1-0da1-4313-bd16-247d28ec5aa5, lk-57422733-5b05-41f9-b3ab-6fbe1c113c32)

```text
Artikel 4 § 3 a 2) (b) vernietigd door de Raad van State op 1 februari 2022
Gewijzigd in de gemeenteraad van 28 juni 2022
Bekendgemaakt op 29 juni 2022 (treedt in werking 1 juli 2022)
Gewijzigd in de gemeenteraad van 19 december 2023
Bekendgemaakt op 20 december 2023 (treedt in werking 27 april 2024)
Gewijzigd in de gemeenteraad van 26 mei 2025
Bekendgemaakt op 28 mei 2025 (treedt in werking bij ingebruikname van de Verapazbrug zoals
bekendgemaakt op de website van de Stad Gent)
Gewijzigd in de gemeenteraad van 17 december 2025
Bekendgemaakt op 18 december 2025 (treedt in werking op 1 januari 2026)
Inhoudstafel
```

### ghent-lez-regulation-2026 p-bcac6beacbba1065754c7ee0 (context by lk-0226fd8c-ded8-43fc-ac0d-ff16faecda1c, lk-428bbdb2-2450-442b-aa2f-c5e4789219d9, lk-49b21dd1-0da1-4313-bd16-247d28ec5aa5, lk-57422733-5b05-41f9-b3ab-6fbe1c113c32)

```text
Artikel 1. Doel ................................................................................................................................................................ 1
```

### ghent-lez-regulation-2026 p-3bbfd3e14c9f560ae45554c7 (cited by lk-428bbdb2-2450-442b-aa2f-c5e4789219d9)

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

### ghent-lez-regulation-2026 p-f8beee6ec9ab61f9a8c635c7 (context by lk-428bbdb2-2450-442b-aa2f-c5e4789219d9)

```text
Artikel 1. Doel
De Stad Gent voert in toepassing van de toepasselijke regelgeving inzake lage-emissiezones, op 1
januari 2020 een lage-emissiezone in op haar grondgebied. De invoering van de lage-emissiezone, de
lokale toelatingsvoorwaarden, de overtredingen en sancties zijn vastgelegd in het gemeentelijk
reglement voor een lage-emissiezone in Gent.
Reglement voor een lage-emissiezone (LEZ) in Gent - pag 1 van 10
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

### flemish-vlarem-ii-1995 p-6c5e2a5a45a94fd15d9c439f (context by lk-947e30eb-f4b0-482c-a93a-782ac9e62d09, lk-e2bda0b5-ecc4-4a13-b874-b14bb8d51c16)

```text
ART. 5.2.6.1.1. (vanaf 2008-08-25)
De nodige maatregelen moeten worden getroffen opdat winningsafval wordt beheerd zonder gevaar voor de menselijke gezondheid en zonder dat procédés of methoden worden aangewend die het milieu kunnen schaden, en met name zonder risico voor water, lucht, bodem, fauna en flora, zonder geluids- of stankhinder te veroorzaken, en zonder schade te berokkenen aan het landschap of aan waardevolle gebieden. De nodige maatregelen moeten ook worden genomen om het onbeheerd achterlaten of het ongecontroleerd lozen of verwijderen van winningsafval te verbieden.
```

### flemish-vlarem-ii-1995 p-947e30ebf4b0082cb93a782a (cited by lk-947e30eb-f4b0-482c-a93a-782ac9e62d09)

```text
ART. 5.2.6.3.1. (vanaf 2008-08-25)
De bepalingen van deze subafdeling zijn enkel van toepassing op afvalvoorzieningen van categorie A, met uitzondering van de inrichtingen die vallen onder het toepassingsgebied van het samenwerkingsakkoord van 21 juni 1999, gewijzigd bij het samenwerkingsakkoord van 1 juni 2006, tussen de Federale Staat, het Vlaams Gewest, het Waals Gewest en het Brussels Hoofdstedelijk Gewest betreffende de beheersing van de gevaren van zware ongevallen waarbij gevaarlijke stoffen zijn betrokken.
```

### flemish-vlarem-ii-1995 p-ddf2acf31cd476ccdc04d058 (context by lk-947e30eb-f4b0-482c-a93a-782ac9e62d09)

```text
ART. 5.2.6.4.1. (vanaf 2008-08-25)
Als met het oog op rehabilitatie- en bouwdoeleinden winningsafval wordt teruggeplaatst in de door bovengrondse of ondergrondse winning ontstane uitgegraven ruimten, moeten passende maatregelen genomen te worden om :
1° de stabiliteit van het winningsafval veilig te stellen overeenkomstig, mutatis mutandis, artikel 5.2.6.5.1, § 1 en § 2;
2° de verontreiniging van bodem, oppervlaktewater en grondwater te voorkomen overeenkomstig, mutatis mutandis, artikel 5.2.6.7.1, § 1 en § 3;
3° te zorgen voor de monitoring van het winningsafval en de uitgegraven ruimte overeenkomstig, mutatis mutandis, artikel 5.2.6.6.1, § 3.
```

### flemish-vlarem-ii-1995 p-73e99e509109228d03df1c06 (context by lk-947e30eb-f4b0-482c-a93a-782ac9e62d09, lk-955c4ae9-f763-45cb-b948-e178b8d51c15, lk-e2bda0b5-ecc4-4a13-b874-b14bb8d51c16)

```text
ART. 5.2.6.10.1. (vanaf 2008-08-25)
```

### flemish-vlarem-ii-1995 p-3fd39da858d4c052495ee8b5 (cited by lk-947e30eb-f4b0-482c-a93a-782ac9e62d09, lk-955c4ae9-f763-45cb-b948-e178b8d51c15, lk-e2bda0b5-ecc4-4a13-b874-b14bb8d51c16)

```text
§ 1. Een afvalvoorziening waaraan een vergunning is verleend of die al in bedrijf is op 1 mei 2008, moet uiterlijk op 1 mei 2012 aan de bepalingen van deze afdeling voldoen, behalve de afvalvoorzieningen, vermeld in artikel 5.2.6.8.1, § 1, die uiterlijk op 1 mei 2014 aan de bepalingen van deze afdeling moeten voldoen, en de voorzieningen, vermeld in artikel 5.2.6.7.1, § 4, die binnen de daar aangegeven termijnen aan de bepalingen van deze afdeling moeten voldoen.
```

### flemish-vlarem-ii-1995 p-fb07b75d63add8055124b2e7 (context by lk-947e30eb-f4b0-482c-a93a-782ac9e62d09, lk-955c4ae9-f763-45cb-b948-e178b8d51c15, lk-e2bda0b5-ecc4-4a13-b874-b14bb8d51c16)

```text
§ 2. § 1 is niet van toepassing op afvalvoorzieningen die op 1 mei 2008 gesloten zijn.
```

### flemish-vlarem-ii-1995 p-16a809f212b3d35a4fe16c72 (cited by lk-955c4ae9-f763-45cb-b948-e178b8d51c15, lk-e2bda0b5-ecc4-4a13-b874-b14bb8d51c16)

```text
§ 1. De bepalingen van deze afdeling zijn van toepassing op de inrichtingen, vermeld in rubriek 2.3.11 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-955c4ae9f76315cbd948e178 (cited by lk-955c4ae9-f763-45cb-b948-e178b8d51c15, lk-e2bda0b5-ecc4-4a13-b874-b14bb8d51c16)

```text
§ 2. Artikel 5.2.1.6, artikel 5.2.6.5.1, § 3, artikel 5.2.6.6.1, artikel 5.2.6.7.1, § 4, en artikel 5.2.6.8.1 zijn niet van toepassing op inert afval en afval uit de winning, de behandeling en de opslag van turf, tenzij deze worden gestort in een afvalvoorziening van categorie A.
```

### flemish-vlarem-ii-1995 p-e2bda0b5ecc44a133874b14b (cited by lk-955c4ae9-f763-45cb-b948-e178b8d51c15, lk-e2bda0b5-ecc4-4a13-b874-b14bb8d51c16)

```text
Artikel 5.2.6.5.1, § 3, artikel 5.2.6.6.1, § 3 en § 4, artikel 5.2.6.7.1, § 4 en artikel 5.2.6.8.1 zijn niet van toepassing op niet-gevaarlijk niet-inert afval, tenzij deze worden gestort in een afvalvoorziening van catergorie A.
```

### flemish-vlarem-ii-1995 p-943f3f258c6c29561a4585b4 (context by lk-955c4ae9-f763-45cb-b948-e178b8d51c15, lk-e2bda0b5-ecc4-4a13-b874-b14bb8d51c16)

```text
§ 3. Een inventaris van de gesloten afvalvoorzieningen die een ernstige negatieve impact hebben op het milieu, of die op middellange of korte termijn een ernstige bedreiging kunnen vormen voor de gezondheid van de mens of voor het milieu, wordt opgemaakt en periodiek geactualiseerd. Die inventaris moet openbaar worden gemaakt en wordt uiterlijk op 1 mei 2012 opgemaakt, rekening houdend met de methodologieën, vermeld in artikel 21 van Richtlijn 2006/21/EG van 15 maart 2006 betreffende het beheer van afval van winningsindustrieën, als die voorhanden zijn.
```

### flemish-vlarem-ii-1995 p-67fbec7900d5186c672d2cd9 (cited by lk-955c4ae9-f763-45cb-b948-e178b8d51c15, lk-e2bda0b5-ecc4-4a13-b874-b14bb8d51c16)

```text
ART. 5.2.6.0.1. (vanaf 2008-08-25)
```

### flemish-vlarem-ii-1995 p-ca45f1679cce85ee627f1080 (context by lk-98d52685-15c2-439f-ae59-63b42699ae2f)

```text
- In hoofdstuk 1, deel III, fase 3, punt 11.2, eerste lid, worden de woorden « onder punt 12.1. » vervangen door de woorden « onder punt 11.1. »
- In hoofdstuk 1, deel III, fase 3, punt 12, eerste lid wordt het woord « erkent » vervangen door het woord « erkend ».
- In hoofdstuk 2, punt 2, eerste lid worden tussen de woorden « aan de buitendienst van de afdeling » en de woorden « bevoegd voor grondwater » de woorden « van de Vlaamse Milieumaatschappij » ingevoegd.
(Zie BVR 24 april 2009, B.S. 15 juli 2009, artikelen 34 tot 48).
* Met ingang van 4 oktober 2014 worden de volgende wijzigingen aangebracht:
- in hoofdstuk 1, deel II, 13, en in hoofdstuk 1, deel III, fase 3, 12, worden de woorden “laboratorium erkend voor grondwateranalyses conform het besluit van de Vlaamse Regering van 29 juni 1994” telkens vervangen door de woorden “erkend laboratorium in de discipline water, deeldomein grondwater als vermeld in artikel 6, 5°, a), van het VLAREL”;
- in hoofdstuk 1, deel II, wordt voor punt 1 het volgende lid ingevoegd:
“Voordat de werkzaamheden worden opgestart, worden alle bestaande kabels en leidingen, conform KLIP (Kabel en Leiding Informatie Portaal ) en KLIM (Federaal kabel en Leiding Informatie Meldpunt) getraceerd. Daarmee rekening houdend wordt de bovenste twee meter onder het maaiveld uitgegraven.”.
- in hoofdstuk 1, deel III, fase 1, wordt voor punt 1 het volgende lid ingevoegd:
“Voordat de werkzaamheden worden opgestart, worden alle bestaande kabels en leidingen, conform KLIP (Kabel en Leiding Informatie Portaal ) en KLIM (Federaal kabel en Leiding Informatie Meldpunt) getraceerd. Daarmee rekening houdend wordt de bovenste twee meter onder het maaiveld uitgegraven.”.
- er worden een hoofdstuk 3 tot en met 5 toegevoegd, die luiden als volgt:
Hoofdstuk 3. Boringen in het kader van thermische energieopslag in boorgaten
Hieronder worden verticale boringen verstaan voor het plaatsen van zogenaamde bodemlussen. Dergelijke boringen zijn ook bekend onder de namen verticale bodemlussystemen, boorgat energieopslag (BEO) -en thermische energieopslag in boorgaten (BTES).
Naast de bepalingen die opgenomen zijn in de hoofdstukken 5.55 en 6.9 van dit besluit en de hoofdstukken 1 en 2 van deze bijlage, zijn ook de volgende bepalingen van toepassing:
1. De leidingen die worden ingebouwd, bestaan uit materialen die niet reageren met de ondergrond en het grondwater waarin ze worden ingebracht en die in het geïnstalleerde milieu een voldoende levensduur hebben.
2. De leidingen worden neergelaten in het boorgat met behulp van een haspel of een geleidingswiel.
3. In toepassing van het derde lid van artikel 5.55.1.2 of artikel 6.9.1.2 worden boringen opgevuld van onder naar boven met een vulleiding en onder continue overdruk, waarbij de mond van de vulleiding zich steeds onder of op het niveau van de plaats van de opvulling bevindt om insluiting van lucht en dergelijke te voorkomen. De opvulling wordt uitgevoerd met een vorstbestendig vulmiddel met een geattesteerde doorlatendheid na uitharden van minder dan 10-8 m/s.
4. Een attest van het vulmiddel en de aangetoonde doorlatendheid na uitharden en de vorstbestendigheid ervan, wordt bijgevoegd bij het boorverslag dat wordt opgemaakt. Het boorverslag wordt ter inzage van de toezichthouder gehouden.De opvulling is voldoende uitgehard voordat de inrichting in gebruik genomen wordt.
5. Er worden tijdens de aanleg minimaal drie druktesten uitgevoerd: een voor het inbrengen van de leidingen in het boorgat, een na het opvullen van het boorgat en een na de volledige koppeling van de leidingen aan het gebouwsysteem. De druktesten worden uitgevoerd met water dat voldoet aan de milieukwaliteitsnormen voor grondwater.
6. Als een of meer leidingen van de inrichting buiten gebruik worden gesteld, wordt de vloeistof die erin aanwezig is afgepompt en vervangen door water dat voldoet aan de milieukwaliteitsnormen voor grondwater. Vervolgens wordt de leiding definitief afgesloten.
```

### flemish-vlarem-ii-1995 p-af4328cab758ed4881892285 (cited by lk-98d52685-15c2-439f-ae59-63b42699ae2f, lk-9cec48f0-90ab-4de2-95bb-ee442d9d3448, lk-f3b7f14d-8e9e-48d5-a0ea-5a977ba03e2e)

```text
Hoofdstuk 4. Geotechnische boringen voor het onderzoek naar de stabiliteit van de grond
Dit hoofdstuk handelt over geotechnische boringen voor het onderzoek naar de stabiliteit van de grond. Het beschrijft de technische bepalingen bij geotechnische monsterontnames met als doel het onderkennen van de ondergrond, en eventueel monsternamen voor verdere beproeving in een geotechnisch laboratorium en licht de uitvoering van boringen voor de plaatsing van geotechnische monitoringapparatuur toe.
Samenvattend gaat het om de uitvoering van geotechnische boringen:
• met continue en discontinue monstername;
• voor de plaatsing van peilfilters;
• voor de plaatsing van waterspanningsmeters;
• voor de plaatsing van gronddrukmeters;
• voor de plaatsing van inclinometers;
• voor de plaatsing van extensometers;
Die boringen worden verricht volgens een eigen kwaliteitssysteem, of volgens een kwaliteitssysteem conform ISO 17025. De uitvoering is in elk geval conform :
• ISO 22475-1:2006 – Deel 1
• ISO/TS 22475-2:2006 – Deel 2
• Hoofdstuk 22 van het Standaardbestek voor Kunstwerken en Waterbouw SB260 (Belgisch Staatsblad: 29 juni 2012).
1. De boringen worden vanaf 1 januari 2015 verricht door boorbedrijven, erkend volgens het VLAREL, voor de discipline vermeld in artikel 6, 7°, c).
Het bedrijf dat de boringen verricht, heeft voldoende opgeleid en gekwalificeerd personeel in dienst om de kwaliteit van de boring, de monsterbehandeling en de beschrijving van de boring en monsters te garanderen. Verder moet de opdrachtnemer minstens een deskundige met specialisatie in de geotechniek in dienst hebben, die met de supervisie van het terreinwerk belast is (zie ISO/TS 22475-2:2006).
2. Tijdens de boring worden de voerbuizen continu mee geboord waarbij de regel geldt dat het boorgereedschap zich nooit dieper dan 0,5 m onder de verbuizing mag bevinden.
3. Bij het boren in zand onder de grondwaterstand, wordt het waterpeil in het boorgat ongeveer gelijk gehouden met de grondwaterstand, ter voorkoming van grondopstijging in de voerbuizen. Bij het voorkomen van artesisch grondwater is het nodig het waterpeil in het boorgat voldoende hoger dan het grondwaterpeil in te stellen.
4. In principe worden alle boringen ten behoeve van het grondonderzoek afgedicht, tenzij anders vermeld in de opdrachtdocumenten. In deze bijzondere gevallen wordt gespecificeerd welke boringen moeten worden afgedicht en welke niet. Een boring moet onmiddellijk na het uitvoeren van de proef opgevuld worden, met name tijdens het terugtrekken van de voerbuizen, van onder naar boven. De uitvoeringstechniek moet een volledige vulling van de boring garanderen. Uit de rapportering van het terreinonderzoek moeten de aantallen en de lengtes van de boringen kunnen worden afgeleid.
5. Van al de boringen wordt onmiddellijk na uitvoering van de proeven een duidelijke schets met bruikbare referenties opgemaakt en een digitale foto genomen. De belangrijkste gegevens van de proef (en de bijbehorende onderzoekslocatie) worden samengevat in een technische fiche waarop de volgende informatie is terug te vinden:
- het label van het onderzoekspunt;
```

### flemish-vlarem-ii-1995 p-6f10454682d6b368ee3757b8 (cited by lk-98d52685-15c2-439f-ae59-63b42699ae2f, lk-9cec48f0-90ab-4de2-95bb-ee442d9d3448, lk-f3b7f14d-8e9e-48d5-a0ea-5a977ba03e2e)

```text
- specificaties van de uitgevoerde in-situ-proeven, metingen of monsterontname (datum uitvoering, diepte, vaststelling);
- een duidelijke foto van de onderzoekslocatie met enkele duidelijke en blijvende referentiepunten op de achtergrond.
6. Tijdens het uitvoeren van de boring wordt een terreinboorstaat opgemaakt die moet worden voorgelegd bij het plaatsbezoek van de opdrachtgever en toezichthouder of binnen de week na het beëindigen van elke boring moet worden overgemaakt aan de opdrachtgever. Na elke boorcampagne levert de opdrachtnemer binnen de vijftien werkdagen in tweevoud een papieren en een digitaal rapport af bij de opdrachtgever. Dat rapport bevat minstens de volgende elementen en de eventueel in de opdrachtdocumenten gevraagde gegevens:
- het referentienummer van het rapport;
- de datum waarop het rapport opgesteld werd;
- de eventueel gewijzigde inplanting van de uitvoeringslocaties;
- de coördinaten van de uitvoeringslocaties (LAMBERT 72 + TAW-peil);
- een beschrijving van de uitvoeringsmodaliteiten (bemonsteringsmethode, opstelling);
- de bij de uitvoering aangemaakte terreinboorstaten;
- alle andere relevante vaststellingen, voorvallen, opmerkingen, enzovoort, die van belang zouden kunnen zijn bij de interpretatie van de boringen;
- de opgemeten waterpeilen;
- de belangrijkste gegevens per onderzoekslocaties en bijbehorende boring(en) worden samengevat in een technische fiche waarop de volgende informatie is terug te vinden:
- het referentienummer van het onderzoekspunt;
- de specificaties van de uitgevoerde boring(en) (datum uitvoering, diepte, vaststelling, type boring, diameter van het boorgat, wijze van heropvulling van het boorgat);
- per onderzoekslocatie een duidelijke foto met enkele referentiepunten op de achtergrond.
Boordata worden ook digitaal in het formaat, vastgesteld door de Databank Ondergrond Vlaanderen, worden bezorgd. De XML-bestanden voldoen aan de richtlijnen die de DOV heeft vastgelegd op de website http://dov.vlaanderen.be. Alleen voor data die conform de richtlijnen werden gevalideerd, is er voldaan aan voorgaande verplichting.
Hoofdstuk 5. Boringen in het kader van kathodische bescherming van gasleidingen
Dit hoofdstuk handelt over boringen in het kader van kathodische bescherming van gasleidingen.
Naast de bepalingen die opgenomen zijn in de hoofdstukken 1 en 2 van deze bijlage, zijn ook de volgende bepalingen van toepassing:
1. Ter verificatie van de vermoedelijke gelaagdheid van de ondergrond, vastgesteld tijdens het vooronderzoek, wordt tijdens de uitvoering elke vier meter een grondstaal genomen en bij iedere verandering van de aangeboorde formaties. Die informatie, samen met de waarden van de drukweerstand van de conus tijdens het boren, bepaalt de aanwezigheid en exacte diepte van kwetsbare watervoerende lagen. Die informatie is noodzakelijk om de nodige kleistoppen op de juiste positie te kunnen plaatsen om zo watervoerende grondlagen niet met elkaar in contact te brengen.
```

### flemish-vlarem-ii-1995 p-8d5af81093c30c63f5356ff6 (cited by lk-98d52685-15c2-439f-ae59-63b42699ae2f, lk-9cec48f0-90ab-4de2-95bb-ee442d9d3448, lk-f3b7f14d-8e9e-48d5-a0ea-5a977ba03e2e)

```text
2. Bij het bereiken van de gewenste diepte wordt een anodestaaf in de boorput geplaatst. Die loopt tot aan de onderzijde van de boring. Met behulp van stortbuisjes wordt de ruimte rondom de anodestaaf opgevuld met cokes, die vooraf met zuiver water werden gemengd. Die cokes zijn noodzakelijk voor de optimale werking van de kathodische bescherming. Op de plaats waar tussen twee watervoerende grondlagen de slecht waterdoorlatende grondlaag werd
doorboord, wordt in een opvulling met zwelklei voorzien om een afsluiting te verkrijgen tussen de bovenliggende en de onderliggende watervoerende laag. Die kleistoppen onderbreken desgewenst de cokeskolom waarmee het boorgat wordt opgevuld. Om in een snelle afsluiting van de slecht waterdoorlatende grondlaag te voorzien, wordt daar een fijne zwelklei toegepast.
3. Tegelijkertijd met de anodestaaf wordt ook een ontluchtingsbuis geplaatst, in de vorm van een (geperforeerde) polyethyleenbuis. Die dient om eventuele ontstane gassen, tengevolge van de chemische reactie die plaatsvindt bij kathodische bescherming, via een geleid systeem tot aan de oppervlakte te brengen. Om eventuele vermenging van watervoerende lagen te voorkomen, wordt de polyethyleenbuis vanaf de onderzijde van elke kleistop tot aan het maaiveld niet geperforeerd. Elke bijkomende cokeskolom die zich boven een kleistop bevindt, bevat dus een nieuwe polyethyleenbuis. Die buis wordt geperforeerd over de volledige lengte van de cokeskolom, te beginnen vanaf de onderzijde van de cokeskolom tot de onderzijde van de volgende kleistop. Vanaf daar tot aan het maaiveld is de polyethyleenbuis opnieuw niet meer geperforeerd. In het uitzonderlijke geval dat de ontluchtingsbuis in een artesische watervoerende laag wordt geplaatst, wordt de ontluchtingsbuis afgesloten met een kraan en bijvoorbeeld eenmaal per jaar ontlucht.
4. Het boorgat wordt met cokes opgevuld tot aan de bovenzijde van de anodestaaf. Het boorgat wordt vanaf dit punt vervolgens opgevuld met zwelklei, tot ongeveer een meter onder het maaiveld.
5. Nadat de zwelklei aangebracht is, wordt de boorput voor de laatste meter afgewerkt met de eerder verwijderde teelaarde. De plaats van de boring wordt zo goed mogelijk in zijn oorspronkelijke staat hersteld. Het boorslib dat afkomstig is van de uitvoering van de spoelboring, wordt conform de wetgeving voor verwerking afgevoerd naar een erkende opslagplaats voor gronden. De ontluchtingsbuis wordt boven het maaiveld ondergebracht in een paaltje.
6.De exploitant zal een boorverslag, opgemaakt door dienst uitvoerder, bewaren. Het boorverslag geeft een beschrijving van de administratieve gegevens van de boring (opdrachtgever, ligging, datum, enzovoort), het boorprofiel en de beschrijving van de doorboorde grondlagen, gebruikte materialen en technieken, enzovoort.
Het boorverslag wordt digitaal in het formaat, vastgesteld door de Databank Ondergrond Vlaanderen, worden bezorgd. De XML-bestanden voldoen aan de richtlijnen die de DOV heeft vastgelegd op de website http://dov.vlaanderen.be. Alleen voor data die conform de richtlijnen werden gevalideerd, is er voldaan aan voorgaande verplichting.
(Zie BVR 16 mei 2014, B.S. 24 september 2014, art. 568, I: 4 oktober 2014)
* Met ingang van 23 februari 2017 worden de volgende wijzigingen aangebracht:
In hoofdstuk 1, deel II, punt 11 wordt het woord "milieuvergunning" vervangen door de woorden "omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit"
(Zie BVR 10 februari 2017, B.S. 23 februari 2017, art. 64, I: 23 februari 2017)
* Met ingang van 1 oktober 2019 worden de volgende wijzigingen aangebracht:
1° in hoofdstuk 1, deel II, 7, wordt in het tweede lid tussen de woorden "inert aanvulzand" en de woorden "dat wordt aangevoerd" de zinsnede "of fijn aanvulgrind (2-10 mm)" ingevoegd;
2° in hoofdstuk 1, deel IV, wordt in het tweede lid de zin "Het boorverslag met boorstaat en putschema dient door de exploitant te worden aangeleverd bij de aanvraag of melding van een grondwaterwinning of boring ingedeeld in VLAREM." opgeheven;
3° in hoofdstuk 2, 2.3, worden de zinnen "De wet voorziet hierin geen bepalingen. Het wordt aangeraden de opvulling te laten uitvoeren door een deskundige firma met referenties ter zake." vervangen door de zin "Verlaten grondwaterwinningen mogen vanaf 1 januari 2015 alleen worden opgevuld door een boorbedrijf, erkend volgens het VLAREL voor de desbetreffende discipline, vermeld in artikel 6, 7°, a), van het voormelde besluit, als die activiteit niet uitgesloten is van het toepassingsgebied van een boorbedrijf, vermeld in artikel 6, 7°, a), van het VLAREL." (Zie BVR 3 mei 2019, art. 209, I: 1 oktober 2019).
```

### flemish-vlarem-ii-1995 p-6c0d337e1fc8ae4c4aa04e1c (context by lk-98d52685-15c2-439f-ae59-63b42699ae2f, lk-9cec48f0-90ab-4de2-95bb-ee442d9d3448, lk-f3b7f14d-8e9e-48d5-a0ea-5a977ba03e2e)

```text
ART. 5.54.5. (vanaf 2024-10-06)
Na de start van het kunstmatig aanvullen worden bemonsteringen en analyses uitgevoerd van het water dat in de ondergrond wordt ingebracht. Voor die bemonsteringen en analyses gelden de volgende voorwaarden:
1° ze worden uitgevoerd door een erkend laboratorium in de discipline water, voor het deeldomein in kwestie, als vermeld in artikel 6, 5°, a), van het VLAREL van 19 november 2010;
2° tenzij anders bepaald in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of de activiteit, worden de bemonstering en analyses:
a) minstens jaarlijks uitgevoerd voor elk van de parameters, vermeld in artikel 5.54.4, §2, 3°, van dit besluit;
b) minstens driemaandelijks uitgevoerd voor:
i. pH, geleidbaarheid en temperatuur;
ii. de parameters, vermeld in artikel 5.54.4, §2, 3°, waarvoor in de voorafgaande jaarlijkse analyse, vermeld in punt a), meer dan 50% van de toetsingswaarde, vermeld in artikel 5.54.4, §1, van dit besluit, is aangetroffen. De parameters, vermeld in artikel 5.54.4, §2, 3°, b) en c), worden daarbij uitgezonderd;
c) de analyses kunnen aangevuld worden met de analyse van andere parameters dan de parameters, vermeld in artikel 5.54.4, §2, 3°, van dit besluit, die als relevant worden beoordeeld op basis van het vooronderzoek.
```

### flemish-vlarem-ii-1995 p-0293e28ca101d7915fcc3061 (cited by lk-98d52685-15c2-439f-ae59-63b42699ae2f, lk-9cec48f0-90ab-4de2-95bb-ee442d9d3448, lk-f3b7f14d-8e9e-48d5-a0ea-5a977ba03e2e)

```text
ART. 5.55.1.2. (vanaf 2024-10-06)
De boring wordt uitgevoerd volgens de regels van goed vakmanschap, zoals opgenomen in de code van goede praktijk voor boren, exploiteren en afsluiten van boorputten voor grondwaterwinning, vastgesteld in bijlage 5.53.1 bij dit besluit. Elke verontreiniging van het grondwater wordt vermeden, zowel tijdens de aanleg als tijdens de exploitatie. Het uitvoeren van een boring, aanleggen of wijzigen van de constructie in een boorgat en buiten dienst stellen van een boring mag vanaf 1 januari 2015 alleen gebeuren door een boorbedrijf, erkend volgens het VLAREL, voor de desbetreffende discipline, vermeld in artikel 6, 7°, a), van het voormelde besluit, als die activiteit niet uitgesloten is van het toepassingsgebied van een boorbedrijf, vermeld in artikel 6, 7°, a), van het voormelde besluit.
Het boorgat wordt bovenaan afgedicht om verontreiniging van de grondwaterlagen te voorkomen.
Het is verboden verschillende watervoerende lagen met elkaar in verbinding te brengen. Inzonderheid worden er ter hoogte van de scheidende lagen kleistoppen geplaatst of wordt de ruimte ter hoogte van scheidende lagen gecementeerd.
```

### flemish-vlarem-ii-1995 p-15b510e355fbecf7c011b01b (context by lk-98d52685-15c2-439f-ae59-63b42699ae2f, lk-9cec48f0-90ab-4de2-95bb-ee442d9d3448, lk-f3b7f14d-8e9e-48d5-a0ea-5a977ba03e2e)

```text
ART. 5.55.2.7. (vanaf 2024-10-06)
```

### flemish-vlarem-ii-1995 p-070110455d009df6ac93da7e (context by lk-98d52685-15c2-439f-ae59-63b42699ae2f, lk-9cec48f0-90ab-4de2-95bb-ee442d9d3448, lk-f3b7f14d-8e9e-48d5-a0ea-5a977ba03e2e)

```text
§5. Bemalingswater mag pas geloosd worden als dat conform de stappen van de bemalingscascade, vermeld in artikel 5.53.6.1.3, 5.53.6.1/1.3 en 5.53.6.5.2, is toegelaten.
Het te lozen bemalingswater dat voor de lozing niet ingedeeld is, voldoet aan de volgende voorwaarden:
1° de pH van het geloosde bemalingswater bedraagt niet meer dan 9 of niet minder dan 6,5. Voor de bepaling van de grenswaarden van de pH kan de natuurlijke pH van het grondwater, vermeld in artikel 2 van bijlage 2.4.1, die bij dit besluit is gevoegd, aangenomen worden als die pH meer dan 9 of minder dan 6,5 bedraagt;
2° het biochemische zuurstofverbruik in vijf dagen bij 20 °C in het geloosde bemalingswater bedraagt niet meer dan 25 milligram zuurstofverbruik per liter;
3° in het geloosde bemalingswater wordt 60 milligram per liter voor de zwevende stoffen niet overschreden.
Volumes groter dan 10 m³ per uur worden alleen geloosd in een openbare riolering die is aangesloten op een rioolwaterzuiveringsinstallatie, na de uitdrukkelijke toelating van de exploitant van die installatie.
```

### flemish-vlarem-ii-1995 p-a4f719620cb1b8ebb3676a11 (cited by lk-98d52685-15c2-439f-ae59-63b42699ae2f, lk-9cec48f0-90ab-4de2-95bb-ee442d9d3448, lk-f3b7f14d-8e9e-48d5-a0ea-5a977ba03e2e)

```text
ART. 6.9.1.1. (vanaf 2024-10-06)
Grondwaterwinningen en boringen worden aangelegd, gewijzigd, verbouwd en geëxploiteerd volgens de regels van goed vakmanschap, die opgenomen zijn in de code van goede praktijk voor boren, exploiteren en afsluiten van boorputten voor grondwaterwinning, vermeld in bijlage 5.53.1, die bij dit besluit is gevoegd. Het uitvoeren van een boring, aanleggen of wijzigen van de putconstructie van een grondwaterwinning of de constructie in een boorgat, en buiten dienst stellen van een grondwaterwinning of boring mag vanaf 1 januari 2015 alleen gebeuren door een boorbedrijf, erkend volgens het VLAREL, voor de desbetreffende discipline, vermeld in artikel 6, 7°, a) van het voormelde besluit, als die activiteit niet uitgesloten is van het toepassingsgebied van een boorbedrijf, vermeld in artikel 6, 7°, a), van het voormelde besluit.
De toezichthouder wordt minimaal twee dagen vóór de start van de werkzaamheden op de hoogte gebracht dat boringen in het kader van de aanleg van de grondwaterwinningen, vermeld in het eerste lid, worden uitgevoerd.
De bepalingen van het tweede lid zijn van toepassing vanaf 1 juli 2025 voor grondwaterwinningen voor handpompen.
```

### flemish-vlarem-ii-1995 p-b98214dd7a96cf00315ddee4 (context by lk-98d52685-15c2-439f-ae59-63b42699ae2f, lk-9cec48f0-90ab-4de2-95bb-ee442d9d3448, lk-f3b7f14d-8e9e-48d5-a0ea-5a977ba03e2e)

```text
ART 6.9.1.1quater. (vanaf 2024-10-06)
```

### flemish-vlarem-ii-1995 p-650ac53b0a3540498512d5d5 (context by lk-98d52685-15c2-439f-ae59-63b42699ae2f, lk-9cec48f0-90ab-4de2-95bb-ee442d9d3448, lk-f3b7f14d-8e9e-48d5-a0ea-5a977ba03e2e)

```text
ART 5.32.7bis.3.1. (vanaf 2019-10-01)
Het schietterrein en de inrichting van de schietstand.
Het schietterrein is volledig in eigendom van of in zijn geheel gehuurd door de exploitant van de schietstand. Het bewijs van de eventuele huurovereenkomst wordt ter inzage gehouden voor de toezichthouder.
De schietstand is uitgerust met een of meer schietbomen, elk voorzien van een kogelvanger, en een of meer aanlegpalen. Die worden oordeelkundig geschikt om de geluidsoverdracht naar de omliggende woningen te beperken en de veiligheid van de omwonenden te garanderen.
De horizontale afstand van de aanlegpaal tot de as van de overeenkomstige schietboom mag niet minder dan 8 meter en niet meer dan 10 meter bedragen.
Het hoogteverschil tussen de onderkant van de hark en het bodemoppervlak bedraagt minstens 14 meter.
De hark is uit hout vervaardigd. De hoogte en de breedte van de hark bedragen niet meer dan respectievelijk 2,5 meter en 1,5 meter.
Het hoogteverschil tussen de bovenkant van de aanlegpaal en het bodemoppervlak bedraagt minstens 2 meter.
De toeschouwers en de schutters die niet aan de beurt zijn, bevinden zich achter een materiële hindernis, die minstens 5 meter achter de schietplaats ligt.
De onveilige zone, vermeld in hoofdstuk C1. Veiligheid - reguliere activiteiten (binnen de inrichting) van de HLTS, wordt afgebakend met een materiële hindernis.
```

### flemish-vlarem-ii-1995 p-93f6a434e3a851ccb4f8290c (context by lk-9f25b060-a2ff-40d0-b283-90bcb8d51c0b)

```text
ART. 2.3.7.2.3. (vanaf 2008-05-15)
Het besluit vermeld in artikel 2.3.7.2.1 wordt bekendgemaakt in het Belgisch Staatsblad. De vaststelling als zwemwater in de zin van dit besluit wordt ook uiterlijk de dag voor de aanvang van het badseizoen ter plaatse kenbaar gemaakt overeenkomstig artikel 2.3.7.2.1. De Commissie wordt onverwijld in kennis gesteld van het besluit en, in voorkomend geval, van de redenen van een wijziging in de lijst van zwemwateren.
```

### flemish-vlarem-ii-1995 p-9f25b060a2ff10d0a28390bc (cited by lk-9f25b060-a2ff-40d0-b283-90bcb8d51c0b)

```text
ART. 2.3.7.3.1. (vanaf 2008-05-15)
Op basis van de resultaten van de zwemwaterkwaliteitsbeoordeling, uitgevoerd overeenkomstig artikel 3 van deel II van bijlage 2.3.3, deelt de Vlaamse Milieumaatschappij het zwemwater, overeenkomstig de criteria, vermeld in artikel 4 van deel II van de bijlage 2.3.3., als volgt in :
1° slecht;
2° aanvaardbaar;
3° goed, of
4° uitstekend.
```

### flemish-vlarem-ii-1995 p-e5f6f53b998938b8706f8122 (context by lk-9f25b060-a2ff-40d0-b283-90bcb8d51c0b)

```text
ART. 2.3.7.3.2. (vanaf 2008-05-15)
De eerste indeling overeenkomstig de voorschriften van deze onderafdeling wordt uiterlijk op het einde van het badseizoen van 2015 voltooid.
```

### flemish-vlarem-ii-1995 p-a15af5fcf4fa4526fc3c950e (context by lk-d6747785-faa9-400f-bf81-33b3b0a427aa)

```text
§10. Voor inrichtingen die voor 1 juli 2025 zijn geïnstalleerd, gelden de bepalingen van dit artikel vanaf 1 juli 2035.
```

### flemish-vlarem-ii-1995 p-d72088ade248a1e6b9a11dad (cited by lk-d6747785-faa9-400f-bf81-33b3b0a427aa)

```text
ART. 6.9.1.3. (vanaf 2024-10-06)
Voor boringen in het kader van thermische energieopslag in boorgaten gelden volgende bepalingen:
```

### flemish-vlarem-ii-1995 p-9adcde209604bcbb0c2bb8b0 (cited by lk-d6747785-faa9-400f-bf81-33b3b0a427aa)

```text
§1. De boringen worden gedimensioneerd, ontworpen en onderhouden volgens een code van goede praktijk.
De inrichtingen worden minimaal vijfjaarlijks nagekeken en onderhouden door een deskundige ter zake. Daarbij wordt nagekeken of het systeem en de beveiliging correct werken. Ook worden alle uitgevoerde of nog uit te voeren werkzaamheden beschreven. De exploitant houdt een verslag daarvan ter inzage van de toezichthouder.
```

### flemish-vlarem-ii-1995 p-4119e9fadc417568799206d6 (context by lk-d6747785-faa9-400f-bf81-33b3b0a427aa)

```text
§2. Alleen als alle druktesten, vermeld in hoofdstuk 3 van bijlage 5.53.1, die bij dit besluit is gevoegd, het bestaan van lekken uitsluiten, kan er aan het water antivriesmiddel worden toegevoegd. Toegelaten antivriesmiddelen zijn monopropyleenglycol of bietenderivaat. De Vlaamse Milieumaatschappij kan de toegelaten antivriesmiddelen wijzigen of aanvullen, zoals bepaald in artikel 5.55.2.7, §2, van dit besluit. De toegelaten antivriesmiddelen worden bekendgemaakt in het Belgisch Staatsblad. De samenstelling van het antivriesmiddel en de mengverhouding met het water worden ter inzage gehouden van de toezichthouder.
```

### flemish-vlarem-ii-1995 p-d1717568c5c18b976e094cc7 (cited by lk-d6747785-faa9-400f-bf81-33b3b0a427aa)

```text
§3. De druk in de leidingen wordt automatisch gemonitord. Bij drukverlies moet het systeem automatisch uitvallen. Als het drukverlies het gevolg is van een lek in een lus, wordt de lus in kwestie buiten dienst gesteld conform hoofdstuk 3 van bijlage 5.53.1.
```

### flemish-vlarem-ii-1995 p-78b9ad7a954c5872a2832695 (cited by lk-d6747785-faa9-400f-bf81-33b3b0a427aa)

```text
§4. Paragraaf 2 en 3 gelden vanaf 1 januari 2015, voor inrichtingen die voor 1 juli 2014 geïnstalleerd werden.
```

### flemish-vlarem-ii-1995 p-cf1c83f46003809e659f3c55 (context by lk-d6747785-faa9-400f-bf81-33b3b0a427aa)

```text
§ 5. De toezichthouder wordt minimaal twee dagen vóór de start van de werkzaamheden op de hoogte gebracht dat boringen in het kader van de aanleg van thermische energieopslag in boorgaten worden uitgevoerd of dat een of meer leidingen of putten bij die systemen worden gewijzigd of buiten dienst worden gesteld.
```

### flemish-vlarem-ii-water-amendment-decree-2024-06-21 p-91f7bce29f569e35bfeb1320 (context by lk-d6747785-faa9-400f-bf81-33b3b0a427aa)

```text
§10. Voor inrichtingen die voor 1 juli 2025 zijn geïnstalleerd, gelden de bepalingen van dit artikel vanaf 1 juli 2035.”.
```

### flemish-vlarem-ii-water-amendment-decree-2024-06-21 p-4ea025712e0f2167a162de7d (cited by lk-d6747785-faa9-400f-bf81-33b3b0a427aa)

```text
ART 50. (vanaf 2024-10-06)
In artikel 6.9.1.3 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 16 mei 2014 en gewijzigd bij het besluit van de Vlaamse Regering van 24 juni 2022, wordt paragraaf 2 vervangen door wat volgt:
“§2. Alleen als alle druktesten, vermeld in hoofdstuk 3 van bijlage 5.53.1, die bij dit besluit is gevoegd, het bestaan van lekken uitsluiten, kan er aan het water antivriesmiddel worden toegevoegd. Toegelaten antivriesmiddelen zijn monopropyleenglycol of bietenderivaat. De Vlaamse Milieumaatschappij kan de toegelaten antivriesmiddelen wijzigen of aanvullen, zoals bepaald in artikel 5.55.2.7, §2, van dit besluit. De toegelaten antivriesmiddelen worden bekendgemaakt in het Belgisch Staatsblad. De samenstelling van het antivriesmiddel en de mengverhouding met het water worden ter inzage gehouden van de toezichthouder.”.
```

### flemish-vlarem-ii-water-amendment-decree-2024-06-21 p-2d6ebe8c6f3604c6f4bc41d9 (context by lk-d6747785-faa9-400f-bf81-33b3b0a427aa)

```text
ART 51. (vanaf 2025-04-08)
```

### flemish-vlarem-ii-1995 p-9cae96df4ab86f46dc7c5af2 (context by lk-e0d4a4c2-9bd4-485d-b1f5-a785b8d51c22)

```text
ART. 4.1.11.1. (vanaf 2010-03-05)
Overeenkomstig artikel 67 van de Verordening (EG) nr. 1907/2006 mag een stof als zodanig of in een preparaat of voorwerp waarvoor in bijlage XVII van de Verordening (EG) nr. 1907/2006 een beperking is opgenomen, niet worden vervaardigd of worden gebruikt tenzij aan de voorwaarden van die beperking wordt voldaan. Dit geldt niet voor de vervaardiging en het gebruik van een stof bij wetenschappelijk onderzoek en wetenschappelijke ontwikkeling. In bijlage XVII wordt bepaald wanneer de beperking niet van toepassing is op onderzoek en ontwikkeling gericht op producten en procedés en wordt de vrijgestelde maximum hoeveelheid gespecificeerd.
```

### flemish-vlarem-ii-1995 p-e0d4a4c29bd4285d81f5a785 (cited by lk-e0d4a4c2-9bd4-485d-b1f5-a785b8d51c22)

```text
ART. 4.1.11.2. (vanaf 2010-03-05)
Overeenkomstig artikel 56 van de Verordening (EG) nr. 1907/2006 mag een fabrikant, importeur of downstreamgebruiker een in bijlage XIV van de Verordening (EG) nr. 1907/2006 opgenomen stof niet voor een bepaald gebruik gebruiken, tenzij voldaan is aan de bepalingen gesteld in artikel 56 van deze Verordening.
```

### flemish-vlarem-ii-1995 p-f62dbafeec4797d47ac46d90 (context by lk-e0d4a4c2-9bd4-485d-b1f5-a785b8d51c22)

```text
ART. 4.1.11.3. (vanaf 2010-03-05)
...
```

### flemish-vlarem-ii-1995 p-17031be3c8fba332794300aa (context by lk-e0e11ee4-28aa-4599-9709-692cb578ca66)

```text
1° | met een opgepompt debiet van maximaal 30.000 m3/jaar, en
| a) alle putten hebben een diepte die kleiner is dan of gelijk is aan het locatiespecifieke dieptecriterium, zoals weergegeven op de kaart die is opgenomen in bijlage 2quater, die bij dit besluit is gevoegd; | 3
| b) minstens 1 put heeft een diepte die groter is dan het locatiespecifieke dieptecriterium, zoals weergegeven op de kaart die is opgenomen in bijlage 2quater, die bij dit besluit is gevoegd, en alle putten zijn minder diep dan 500 m ten opzichte van het maaiveld; | 2 | W | N
2° | met een opgepompt debiet van meer dan 30.000 m3/jaar en maximaal 100.000 m³/jaar, en alle putten zijn minder diep dan 500 m ten opzichte van het maaiveld; | 2 | W | N
| 3° | met een opgepompt debiet van meer dan 100.000 m³/jaar, en alle putten zijn minder diep dan 500 meter ten opzichte van het maaiveld | 1 | W | N
| 4° | met een diepte van 500 m of meer ten opzichte van het maaiveld. | 1 | W, N | N
53.7. | andere boringen van grondwaterwinningsputten en grondwaterwinning voor de openbare watervoorziening dan de boringen, vermeld in subrubriek 53.1 | 1 | W | N
53.8. | andere boringen van grondwaterwinningsputten en grondwaterwinning dan de boringen, vermeld in rubriek 53.1 tot en met 53.7 en 53.12, waarvan
1° | het totaal opgepompte debiet kleiner is dan of gelijk is aan 5000 m³ per jaar en
a) alle putten een diepte hebben die kleiner is dan of gelijk is aan het locatiespecifieke dieptecriterium, zoals weergegeven op de kaart in bijlage 2ter van dit besluit en niet ingedeeld in rubriek 53.8.1° c) | 3
b) minimaal één put een diepte heeft die groter is dan het locatiespecifieke dieptecriterium, zoals weergegeven op de kaart in bijlage 2ter van dit besluit en niet ingedeeld in rubriek 53.8.1° c) | 2 | T, W | N
| c) het grondwater uitsluitend met een hand-, voet- of neuspomp wordt gewonnen, en die gelegen zijn binnen beschermingszone type III | 3
2° | het totaal opgepompte debiet groter is dan 5000 m³ per jaar en kleiner is dan of gelijk is aan 30.000 m³ per jaar | 2 | T, W | N
3° | het totaal opgepompte debiet groter is dan 30.000 m³ per jaar | 1 | T, W | N
53.9. | [...]
53.10. | ...
53.11. | werken voor het onttrekken van grondwater: Er kan overlapping zijn met een of meer subrubrieken van rubriek 53.
1° | onttrekken van grondwater, met inbegrip van het weer in de ondergrond brengen van grondwater, met een netto onttrokken debiet van 2500 m³ per dag of meer, andere dan die welke ingedeeld zijn in rubriek 53.11, 2° | 1 | W | N
2° | onttrekken van grondwater met een debiet van 1000 m3 per dag of meer als de activiteit gelegen is in of een aanzienlijke invloed kan hebben op een gebied, zoals aangeduid ter uitvoering van het decreet van 14 juli 1993 houdende maatregelen ter bescherming van de kustduinen, of als de activiteit een betekenisvolle aantasting van de natuurlijke kenmerken van een speciale beschermingszone kan veroorzaken | 1 | W | N
53.12. | boren van grondwaterwinningsputten en grondwaterwinning met inbegrip van terugpompingen van belucht grondwater in dezelfde freatische watervoerende laag voor ondergrondse beluchting, waarbij:
```

### flemish-vlarem-ii-1995 p-f522ea02bfad44a43dd99d94 (cited by lk-e0e11ee4-28aa-4599-9709-692cb578ca66)

```text
1° | het totale netto opgepompte debiet kleiner is dan of gelijk is aan 30.000 m³ per jaar | 2 | W | N
2° | het totale netto opgepompte debiet groter is dan 30.000 m³ per jaar | 1 | W | N
54. | kunstmatig aanvullen van grondwater (op een andere wijze dan de wijzen, vermeld in rubriek 52, 53.1, 53.2, 53.5, 53.6, 53.12 en 64)
het kunstmatig aanvullen van grondwater Opmerking: Onder deze rubriek valt niet: a. de infiltratie in de verzadigde en in de onverzadigde zone van hemelwater dat niet in aanraking is geweest met verontreinigende stoffen; b. de infiltratie van water via bekkens voor openbare watervoorziening; c. de irrigatie, zowel oppervlakkig als rechtstreeks in de wortelzone.
| a) met een debiet van minder dan 2500 m³ per dag, en de inbrenging van het water gebeurt:
| 1° volledig in de onverzadigde zone of via een bovengrondse infiltratievoorziening; | 2 | W | N
| 2° minstens gedeeltelijk in de verzadigde zone van een freatische watervoerende laag, en niet via een bovengrondse infiltratievoorziening; | 1 | W | N
| 3° minstens gedeeltelijk in de verzadigde zone, en niet volledig in een freatische watervoerende laag. | 1 | W | N
| b) met een debiet van 2500 m³ per dag of meer, en de inbrenging van het water gebeurt:
| 1° volledig in de onverzadigde zone of via een bovengrondse infiltratievoorziening; | 1 | W | N
| 2° minstens gedeeltelijk in de verzadigde zone van een freatische watervoerende laag, en niet via een bovengrondse infiltratievoorziening; | 1 | W | N
| 3° minstens gedeeltelijk in de verzadigde zone, en niet volledig in een freatische watervoerende laag. | 1 | W | N
55. | Boringen
55.1. | andere verticale boringen dan de boringen, vermeld in rubriek 52, 53, 54 en 55.3. De volgende boringen zijn niet ingedeeld: 1) boringen voor de aanleg van peilputten in het kader van bodem- en grondwateranalyses; 2) boringen voor de aanleg van peilputten ter naleving van de milieuvoorwaarden voor de exploitatie van inrichtingen; 3) boringen ter naleving van wettelijke verplichtingen; 4) funderingsboringen; 5) geotechnische boringen voor het onderzoek naar de stabiliteit van de grond tot 2,5 m onder het maaiveld. De volgende boringen die buiten beschermingszone type III liggen, zijn niet ingedeeld: 1) geotechnische boringen voor het onderzoek naar de stabiliteit van de grond dieper dan 2,5 m onder het maaiveld; 2) boringen in het kader van thermische energieopslag in boorgaten waarvan de diepte beperkt blijft tot maximaal het dieptecriterium, zoals weergegeven op de kaart in bijlage 2quinquies, die bij dit besluit is gevoegd.
1° | tot en met een diepte van het dieptecriterium, zoals weergegeven op de kaart in bijlage 2quinquies bij dit besluit, en die liggen buiten een beschermingszone type III; | 3
2° | dieper dan het dieptecriterium, zoals weergegeven op de kaart in bijlage 2quinquies bij dit besluit, of die liggen binnen een beschermingszone type III, met een diepte van minder dan 500 meter ten opzichte van het maaiveld. | 2 | W | N
55.2. | boringen vanaf een diepte van 500 meter ten opzichte van het maaiveld, die niet ingedeeld zijn in de rubriek 53.6.3 | 1 | W,N | N
55.3. | boringen in verband met de opslag van kernafval, vanaf een diepte van 100 meter ten opzichte van het maaiveld | 1 | W,N | N
56. | Stuwen en overbrenging van water
56.1. | andere overbrenging van water dan de overbrenging van via leidingen aangevoerd drinkwater
```

### flemish-vlarem-ii-1995 p-e50cdda28c7dbd3483c85b83 (context by lk-e0e11ee4-28aa-4599-9709-692cb578ca66)

```text
1° | projecten voor de overbrenging van water tussen de stroomgebieden als die overbrenging tot doel heeft eventuele waterschaarste te voorkomen en de hoeveelheid overgebracht water 75 miljoen m³ of meer per jaar bedraagt | 1 | W | B | M2
2° | in alle andere gevallen, projecten voor de overbrenging van water tussen stroomgebieden als het meerjarige gemiddelde jaardebiet van het bekken waaraan het water wordt onttrokken, meer bedraagt dan 2000 miljoen m3 en de hoeveelheid overgebracht water 5% van dat debiet overschrijdt | 1 | W | B | M2
56.2. | stuwdammen en andere inrichtingen voor het stuwen of permanent of voor lange termijn opslaan van water
1° | als een nieuwe of extra hoeveelheid water:
a) van 1 tot en met 10 miljoen m³ wordt gestuwd of opgeslagen | 2 | W | N
b) van meer dan 10 miljoen m³ wordt gestuwd of opgeslagen | 1 | W | B | M2
2° | met een oppervlakte van 15 ha of meer of met een nuttige inhoud van 1 miljoen m³ of meer | 1 | W | B | M2
Art. Rubriek 57 tot 63. (vanaf 2026-11-03)
57. | Vliegvelden
57.1. | terreinen voor vliegvelden met een start- en landingsbaan: Voor de toepassing van deze rubriek wordt onder vliegvelden verstaan de vliegvelden die beantwoorden aan de definitie van het verdrag van Chicago van 1944 tot oprichting van de internationale burgerluchtvaartorganisatie (bijlage 14 begrip “aerodrome”)
1° | van minder dan 800 meter | 2 | G | | | A
2° | van ten minste 800 meter | 1 | G | B | M2 | A
57.2. | terreinen voor opstijg- of landingsplaats voor uitsluitend ultralichte motorluchtvaartuigen (ULM's), zoals gedefinieerd in het koninklijk besluit van 25 mei 1999 tot vaststelling der bijzondere voorwaarden opgelegd voor de toelating tot het luchtverkeer van ULM's | 2 | G
57.3. | terreinen voor opstijg- of landingsplaats voor uitsluitend zweefluchtvaartuigen zonder motor | 3
57.4. | helihavens Voor de toepassing van deze rubriek wordt onder helihavens verstaan terreinen of plaatsen op constructies die niet alleen occasioneel gebruikt worden voor de aankomst, het vertrek en de verplaatsing van helikopters. Als afwisselend of opeenvolgend percelen die, al dan niet aan elkaar grenzend, in elkaars nabijheid zijn gelegen, worden gebruikt, worden die als één terrein beschouwd. Onder het toepassingsgebied van deze rubriek vallen in ieder geval de helihavens die beantwoorden aan de definitie van het verdrag van Chicago van 1944 tot oprichting van de internationale burgerluchtvaartorganisatie (bijlage 14 begrip “helistation”). | 2 | G
58. | Crematoria en andere lijkbezorging
1° crematoria | 1 | G | N
2° Alkalische hydrolyse | 1 | | N
59. | Activiteiten die gebruikmaken van organische oplosmiddelen De in deze rubriek vermelde activiteiten omvatten de reiniging van de procesapparatuur, maar niet de reiniging van de producten, tenzij andersluidende vermeldingen zijn opgenomen.
59.1. | drukken een activiteit waarbij tekst of afbeeldingen worden gereproduceerd door met behulp van een beelddrager inkt op ongeacht welk soort oppervlak aan te brengen. Hieronder vallen ook daarmee samenhangende lak-, coating- en lamineertechnieken.
```

### flemish-vlarem-ii-1995 p-0c16efa622a21cc35d4efaa5 (context by lk-e0e11ee4-28aa-4599-9709-692cb578ca66)

```text
48.2. | ...
48.3. | ...
49. | Verzorgingsinstellingen
49.1. | poliklinieken en woonzorgcentra die erkend zijn door de Vlaamse Gemeenschap conform artikel 38 van het Woonzorgdecreet van 15 februari 2019 | 3
49.2. | ziekenhuizen, erkend door de Vlaamse Gemeenschap met toepassing van het koninklijk besluit van 10 juli 2008 houdende coördinatie van de wet betreffende de ziekenhuizen en andere verzorgingsinrichtingen | 2 | G
49.3. | […] | 2 | G
50. | Zout (strooizout) opslagplaatsen van strooizout, met uitzondering van de opslagplaatsen, vermeld in rubriek 48, van meer dan 20 ton | 2 | | | | A
51. | INGEPERKT GEBRUIK VAN GENETISCH GEMODIFICEERDE OF PATHOGENE ORGANISMEN In deze rubriek wordt verstaan onder risiconiveau het risiconiveau dat resulteert uit de analyse van de risico’s van het gebruik van genetisch gemodificeerde organismen of pathogene organismen op de gezondheid van de mens en op het leefmilieu, volgens de voorschriften van afdeling 5.51.3 van dit besluit.
51.1. | genetisch gemodificeerde organismen (ggo’s): inrichtingen voor activiteiten, waarbij organismen genetisch worden gemodificeerd, of waar dergelijke genetisch gemodificeerde organismen worden gekweekt, opgeslagen, getransporteerd, vernietigd, verwijderd of anderszins gebruikt
Uitzondering: Deze rubriek is niet van toepassing op inrichtingen: - waar micro-organismen ontstaan door de aanwending van technieken of methoden van genetische modificatie, die opgesomd staan in bijlage 1.5.1.1.B van dit besluit; - waar ingeperkt gebruik plaatsvindt van uitsluitend typen van genetisch gemodificeerde micro-organismen (ggm’s) die op basis van de criteria van bijlage 1.5.1.2.A van dit besluit onschadelijk zijn voor de menselijke gezondheid en het milieu, opgesomd in bijlage 1.5.1.2.B van dit besluit; - waar de opslag, de kweek, het transport, de vernietiging, de verwijdering of het gebruik plaatsvindt van genetisch gemodificeerde organismen die op de markt zijn gebracht overeenkomstig richtlijn 2001/18/EG of krachtens andere communautaire wetgeving die voorziet in een specifieke milieurisicobeoordeling die vergelijkbaar is met die van richtlijn 2001/18/EG, op voorwaarde dat het ingeperkte gebruik in overeenstemming is met de voorwaarden die eventueel aan de toestemming of vergunning tot op de markt brengen zijn verbonden.
1° | inrichtingen voor activiteiten van risiconiveau 1 | 3
2° | inrichtingen voor activiteiten van maximaal risiconiveau 2 | 1 | G | N
3° | inrichtingen voor activiteiten van maximaal risiconiveau 3 | 1 | G | A | M2
4° | inrichtingen voor activiteiten van maximaal risiconiveau 4 | 1 | G | A | M2
51.2. | Pathogene organismen
andere inrichtingen dan de inrichtingen, vermeld in rubriek 51.1, voor activiteiten waarbij doelbewust pathogene organismen worden gekweekt, opgeslagen, getransporteerd, vernietigd, verwijderd of anderszins gebruikt :
1° | inrichtingen voor activiteiten van maximaal risiconiveau 2 | 1 | G | N
2° | inrichtingen voor activiteiten van maximaal risiconiveau 3 | 1 | G | A | M2
3° | inrichtingen voor activiteiten van maximaal risiconiveau 4 | 1 | G | A | M2
52. | Indirecte lozingen in grondwater Uitzonderingen: 1° indirecte lozingen in grondwater waarvoor een toelating verleend is of een melding met aktename gedaan is overeenkomstig het besluit van de Vlaamse Regering van 14 juli 2023 houdende reglementering inzake de kwaliteit en de productie, de levering en het gebruik van teruggewonnen water; 2° op voorwaarde dat de wettelijke bepalingen worden toegepast: a) de uitspreiding van meststoffen en pesticiden; b) de injectie van kooldioxidestromen met het oog op opslag in geologische formaties die door hun aard blijvend ongeschikt zijn voor andere doeleinden; c) het terugvoeren van bij de winning van aardwarmte opgepompt water in hetzelfde geothermische reservoir.
```

### flemish-vlarem-ii-1995 p-e81a5ebb6b77c37ef6410193 (cited by lk-e0e11ee4-28aa-4599-9709-692cb578ca66)

```text
52.1. | handelingen binnen de waterwingebieden en de beschermingszone type I, II of III
52.1.1. | indirecte lozing in grondwater:
1° | indirecte lozing van huishoudelijk afvalwater in grondwater | 2 | W
2° | indirecte lozing van bedrijfsafvalwater in grondwater | 1 | M,W | A | M2 | O
52.1.2. | binnen de beschermingszones type III: niet elders ingedeelde handelingen die krachtens artikel 3 van het besluit van de Vlaamse Regering van 27 maart 1985 houdende reglementering van de handelingen binnen de waterwingebieden en de beschermingszones verboden zijn binnen de beschermingszones type II | 2 | W | | | A
52.2. | handelingen buiten de waterwingebieden en de beschermingszones type I, II of III: Uitzondering: 1° indirecte lozing van huishoudelijk afvalwater in grondwater is niet ingedeeld. 2° indirecte lozing van bedrijfsafvalwater in grondwater | 2 | W | | | O
53. | Winning van grondwater (De hierna vermelde debieten betreffen de totale capaciteit van alle grondwaterwinningen die samen met andere inrichtingen als een geheel moet worden beschouwd overeenkomstig de definitie van milieutechnische eenheid, vermeld in artikel 1.1.2 van van dit besluit.) Uitzondering: De hierna vermelde inrichtingen die buiten beschermingszone type III liggen zijn niet ingedeeld: a. een grondwaterwinning waaruit het water uitsluitend met een hand-, voet-, of neuspomp wordt opgepompt b. een grondwaterwinning tot maximaal 150 m³ per jaar, waarvan het water uitsluitend voor huishoudelijke doeleinden wordt gebruikt; c. een bemaling met een netto opgepompt debiet van maximaal 150 m³ per jaar, noodzakelijk om een van de volgende activiteiten uit te voeren: 1) het gebruik of de exploitatie van constructies of terreinen mogelijk maken of houden; 2) onderhoudswerken uitvoeren aan die constructies die op het terrein aanwezig zijn, en voor andere toepassingen dan de toepassingen die ingedeeld zijn in rubriek 53.5, 1°, of 53.5, 2°, van de indelingslijst; d. een bemaling die technisch noodzakelijk is voor de volledige verwezenlijking van werken of de aanleg van nutsvoorzieningen, of die uitgevoerd wordt in het kader van een archeologisch vooronderzoek als vermeld in en conform het Onroerenderfgoeddecreet van 12 juli 2013, met inbegrip van het opnieuw in de ondergrond brengen van bemalingswater, met een opgepompt debiet van minder dan 1000 m³ per dag en minder dan 10.000 m³ per jaar en een verlaging van het grondwaterpeil tot maximaal vier meter onder het maaiveld gedurende een periode van maximaal veertien dagen na de opstart van de bemaling. Het nuttige gebruik tot 5000 m³ bemalingswater per jaar is inbegrepen in deze uitzondering.
| De hierna vermelde inrichtingen zijn niet ingedeeld, ongeacht de ligging in beschermingszone type III: een drainering bij particuliere wooneenheden uitvoeren of ter naleving van wettelijke verplichtingen voor de exploitatie van inrichtingen of voor de exploitatie van openbare wegen (met inbegrip van tunnels) of infrastructuur voor openbaar vervoer
53.1. | aanleg en exploitatie van een grondwaterwinning, met inbegrip van het weer in de ondergrond brengen van grondwater in dezelfde watervoerende laag en het nuttige gebruik tot maximaal 5000 m³ grondwater, voor de uitvoering van:
| 1° proefbemalingen gedurende minder dan één maand; | 3
| 2° proefpompingen voor andere grondwaterwinningen dan bemalingen gedurende minder dan drie maanden. | 3
53.2. | bemaling die technisch noodzakelijk is voor de verwezenlijking van werken of de aanleg van nutsvoorzieningen, allebei met inbegrip van het weer in de ondergrond brengen van bemalingswater en het nuttige gebruik tot maximaal 5000 m³ bemalingswater per jaar:
1° | met een netto opgepompt volume per IIOA van maximaal 30.000 m3 | 3
2° | met een netto opgepompt volume per IIOA van meer dan 30.000 m3 en maximaal 180.000 m³, en
a) | de verlaging van het grondwaterpeil wordt beperkt tot maximaal vier meter onder het maaiveld, en
| 1° het netto opgepompt volume per dag bedraagt maximaal 1000 m³; | 3
| 2° het netto opgepompt volume per dag bedraagt meer dan 1000 m³; | 2 | W, T | N
b) | de verlaging van het grondwaterpeil bedraagt minstens voor een deel van de bemaling meer dan vier meter onder het maaiveld | 2 | W, T | N
| 3° | met een netto opgepompt volume per IIOA van meer dan 180.000 m³ | 1 | W, T | N
53.3. | drainering om het gebruik of de exploitatie van gronden of terreinen mogelijk te maken of te houden, met inbegrip van herinfiltratie en lozing van drainagewater. Als het gedraineerde grondwater niet gravitair wordt afgevoerd, geldt naargelang de toepassing rubriek 53.2, 53.5, 53.8, 53.10 of 53.11, en niet rubriek 53.3.
```

### flemish-vlarem-ii-1995 p-3d162f367b04abe444413af8 (cited by lk-e0e11ee4-28aa-4599-9709-692cb578ca66)

```text
1° een drainering voor landbouwdoeleinden op aaneengesloten percelen met een oppervlakte van 50 ha of meer | 1
2° andere bestaande drainering dan de drainering, vermeld in punt 1° | 3
3° andere historische drainering dan de drainering, vermeld in punt 1° en punt 2° | 3 | | N
4° nieuwe drainering, die minstens gedeeltelijk in of op een afstand van minder dan 500 meter van speciale beschermingszones of het Vlaams Ecologisch Netwerk of "valleigebied" of "vallei- en brongebied" ligt | 2
5° andere drainering, dan de drainering, vermeld in punt 1°, punt 2°, punt 3° en punt 4° | 3
53.4. | ...
53.5. | bemaling noodzakelijk om: 1) het gebruik of de exploitatie van constructies of terreinen mogelijk te maken of te houden; 2) onderhoudswerken uit te voeren aan de constructies die op het terrein aanwezig zijn.
In deze rubriek is inbegrepen: het nuttige gebruik van bemalingswater tot maximaal 5000 m³ per jaar en het weer in de ondergrond brengen van bemalingswater. De bemaling is noodzakelijk voor:
1° | de exploitatie van openbare wegen (met inbegrip van tunnels) of infrastructuur voor openbaar vervoer
| a) met een netto opgepompt debiet van maximaal 30.000 m³ per jaar | 3
| b) met een netto opgepompt debiet van meer dan 30.000 m³ per jaar; | 2 | W
2° | de waterbeheersing van mijnverzakkingsgebieden, ook als dat water wordt gebruikt voor de openbare watervoorziening, als de diepte van de waterwinning:
| | a) minder dan 10 m bedraagt, met een opgepompt debiet van maximaal 5000 m3 per jaar; | 3
| | b) minder dan 10 m bedraagt, met een opgepompt debiet van meer dan 5000 m3 per jaar tot en met 30.000 m3 per jaar; | 2 | W | N
| | c) 10 m of meer bedraagt, of met een opgepompt debiet van meer dan 30.000 m3 per jaar; | 1 | W | N
| 3° | voor andere doeleinden dan de doeleinden, vermeld in punt 1° en 2°
| | a) met een netto opgepompt debiet van meer dan 150 m³ per jaar tot maximaal 5000 m³ per jaar; | 3
| | b) met een netto opgepompt debiet van meer dan 5000 m3 per jaar tot en met 30.000 m3 per jaar; | 2 | W | N
| | c) met een netto opgepompt debiet van meer dan 30.000 m3 per jaar | 1 | W | N
53.6. | aanleg en exploitatie van een grondwaterwinning die gebruikt wordt voor thermische energieopslag in watervoerende lagen, met inbegrip van terugpompingen en het nuttige gebruik van het spuiwater:
```

### flemish-vlarem-ii-1995 p-adaa23bd23f065dee35e3ce3 (context by lk-e0e11ee4-28aa-4599-9709-692cb578ca66)

```text
1° | a) | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | 3 | | | | O
b) | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 3 | | | | O
2° | a) | meer dan 200 kW tot en met 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 2 | M | | | A
b) | meer dan 100 kW tot en met 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 2 | M | | | A
3° | a) | meer dan 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 1 | M | A | M2 | B
b) | meer dan 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 1 | M | A | M2 | B
34.3. | opslagplaatsen voor reinigingsmiddelen en poetsmiddelen met een capaciteit van meer dan 10 ton, met uitzondering van de opslagplaatsen, vermeld in 17 en 48 | 2 | | | | O
35. | Rouwkamers
waar regelmatig, langer dan 24 uur, overleden personen worden geplaatst in afwachting van begraving of verassing | 2
36. | Rubber (rubber en andere elastomeren)
36.1. | inrichtingen voor het vervaardigen van synthetische rubber | 1 | M | A | M2 | B
36.2. | Bandenfabrieken | 1 | M | A | M2 | A
36.3. | inrichtingen voor het vervaardigen en behandelen van producten op basis van elastomeren:
1° | met een geïnstalleerde totale drijfkracht:
a) | 1) | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | 3
2) | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 3
b) | 1) | meer dan 200 kW, als de inrichting volledig is gelegen in een industriegebied | 2 | M | | | A
2) | meer dan 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 2 | M | | | A
2° | [...]
36.4. | opslagplaatsen voor rubber en voor rubberen voorwerpen, met uitzondering van de opslagplaatsen, vermeld in rubriek 48, met een capaciteit van:
```

### flemish-vlarem-ii-1995 p-2adbd23d3881a754c05b052d (cited by lk-e0e11ee4-28aa-4599-9709-692cb578ca66)

```text
1° meer dan 10 ton in een lokaal | 2 | T
2° meer dan 100 ton in openlucht | 2 | T
Art. Rubriek 46 tot 56.2. (vanaf 2026-11-03 tot 2027-09-25)
46. | Wasserijen Met een geïnstalleerde totale drijfkracht van:
1° | a) | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | 3
b) | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 3
2° | a) | meer dan 200 kW tot en met 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 2 | | | | O
b) | meer dan 100 kW tot en met 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 2 | | | | O
3° | a) | meer dan 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 1 | | B | M2 | O
b) | meer dan 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 1 | | B | M2 | O
47. | ...
...
48. | Zeehavengebieden en havens
48.1. | Doorvoeropslagplaatsen in zeehavengebieden, met uitsluiting van de doorvoeropslagplaatsen op de voorkaaien die uitsluitend worden benut voor kortstondige opslag in afwachting van de verscheping of van de uiteindelijke bestemming na lossing:
48.1.1. | IMDG (International Maritime Dangerous Goods Code)-goederen
1° | opslagplaatsen voor IMDG-goederen, waarbij gevaarlijke producten:
a) | in hoeveelheden gelijk aan of groter dan de hoeveelheid, vermeld in bijlage 5, deel 1 en 2, kolom 2, bij dit besluit, aanwezig zijn, in voorkomend geval gebruikmakend van de sommatieregel, vermeld in noot 4 bij bijlage 5, deel 1 en deel 2 noot: lagedrempelinrichting | 2 | | | | A
b) | in hoeveelheden gelijk aan of groter dan de hoeveelheid, vermeld in bijlage 5, deel 1 en 2, kolom 3, bij dit besluit, aanwezig zijn, in voorkomend geval gebruikmakend van de sommatieregel, vermeld in noot 4 bij bijlage 5, deel 1 en deel 2 noot: hogedrempelinrichting | 1 | | A | M2 | A
2° | overige opslagplaatsen voor IMDG-goederen | 2 | | | | A
48.1.2. | opslagplaatsen voor andere goederen dan IMDG-goederen | 3
```

### flemish-vlarem-ii-1995 p-4336841d9c2ac0be4e21582e (context by lk-e3d40c90-cd82-469f-bc75-5a94b8d51c26)

```text
Polychloorterfenylen (PCT)
BIJLAGE 5.7. (vanaf 2010-03-05)
...
```

### flemish-vlarem-ii-1995 p-e3d40c90cd82269f0c755a94 (cited by lk-e3d40c90-cd82-469f-bc75-5a94b8d51c26)

```text
ART. 2.3.1.2. (vanaf 2011-01-21)
De basismilieukwaliteitsnormen, vermeld in artikel 2.3.1.1, gelden ook voor de oppervlaktewateren vermeld in afdeling 2.3.2, 2.3.3, 2.3.4 en 2.3.5, als ze de voor die wateren geldende, bijzondere milieukwaliteitsnormen aanvullen of verstrengen.
```

### flemish-vlarem-ii-1995 p-23094e71cba3420ea667b22b (context by lk-e3d40c90-cd82-469f-bc75-5a94b8d51c26)

```text
ART. 2.3.1bis/1. (vanaf 2011-01-21)
Als basismilieukwaliteitsnormen voor waterbodems gelden de richtwaarden, vermeld in artikel 2.2.4 van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, opgenomen in bijlage 2.3.1bis.
De richtwaarden bepalen het milieukwaliteitsniveau dat zo veel mogelijk moet worden bereikt of gehandhaafd. Ze gelden niet als saneringscriterium, noch als saneringsdoel als vermeld in het decreet van 27 oktober 2006 betreffende de bodemsanering en de bodembescherming.
De Vlaamse Regering zal op gezette tijden en minstens bij de herziening van de stroomgebiedbeheerplannen de milieukwaliteitsnormen evalueren en in voorkomend geval aanpassen, zoals bepaald in artikel 2.2.3, § 4, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid.
```

### flemish-vlarem-ii-1995 p-e8341ff4854a270e65b9cc72 (context by lk-ed7cc86b-232b-4681-b7d5-4771d0411645)

```text
ART. 7.3.0.4. (vanaf )
De Vlaamse minister is belast met de uit­voe­ring van dit be­sluit.
```

### flemish-vlarem-ii-1995 p-12bff5a63d0fd68cf8154a56 (cited by lk-ed7cc86b-232b-4681-b7d5-4771d0411645)

```text
ART. 2.7.1.2. (vanaf 2006-08-01)
Overeenkomstig de Beschikking van de Raad 2003/33/EG van 19 december 2002 tot vaststelling van criteria en procedures voor het aanvaarden van afvalstoffen op stortplaatsen overeenkomstig artikel 16 en bijlage II van Richtlijn 1999/31/EG betreffende het storten van afvalstoffen, en meer bepaald punt 2 van de bijlage ervan, stelt de OVAM jaarlijks een verslag op over het aantal vergunningen die krachtens de bepalingen van artikel 5.2.4.1.6, § 2, zijn afgegeven.
Die verslagen worden om de drie jaar door de OVAM via de geëigende kanalen aan de Europese Commissie toegezonden als onderdeel van de rapportage bedoeld in artikel 2.7.1.1.
```

### flemish-vlarem-ii-1995 p-06108d05439a19ec28b4557b (context by lk-ed7cc86b-232b-4681-b7d5-4771d0411645)

```text
ART. 5.2.2.4.3. (vanaf 2006-08-01)
Het ingezamelde asbestcementafval of andere asbesthoudende afval waarin asbest in gebonden vorm aanwezig is, dient gescheiden van de rest van het bouw- en sloopafval te worden opgeslagen. Er mag geen enkele bewerking, andere dan het sorteren, op het asbesthoudend afval worden uitgevoerd. Alle nodige maatregelen moeten genomen worden om verspreiding van asbestvezels te voorkomen.
```

### flemish-vlarem-ii-1995 p-7d0aede89e6c264a85c17d66 (context by lk-ed7cc86b-232b-4681-b7d5-4771d0411645)

```text
ART. 2.7.1.1. (vanaf 2013-09-20)
```

### flemish-vlarem-ii-1995 p-84d4d6cac29cc2a747f53246 (cited by lk-ed7cc86b-232b-4681-b7d5-4771d0411645)

```text
§ 1. Overeenkomstig artikel 15 van de EG-richtlijn 1999/31/EG van 26 april 1999 betreffende het storten van afvalstoffen zendt de OVAM om de drie jaar via de geëigende kanalen aan de Europese Commissie een verslag over de uitvoering van deze EG-richtlijn, waarin speciaal aandacht wordt geschonken aan de Vlaamse strategieën die krachtens artikel 5 van dezelfde richtlijn aangaande afvalstoffen en vormen van behandeling die niet op een stortplaats mogen worden aanvaard, moeten worden ontwikkeld. Dat verslag wordt opgesteld aan de hand van een vragenlijst of schema opgesteld door de Europese Commissie volgens de procedure van artikel 6 van EG-richtlijn 91/692/EEG.
```

### flemish-vlarem-ii-1995 p-47dc5c3f1c8d1821cb3ae67d (cited by lk-ed7cc86b-232b-4681-b7d5-4771d0411645)

```text
§ 2. Het verslag wordt aan de Europese Commissie toegezonden, telkens binnen negen maanden na afloop van de periode van drie jaar waarop het betrekking heeft.
```

### flemish-vlarem-ii-1995 p-c97e85c9c4508de9503e3803 (context by lk-ed7cc86b-232b-4681-b7d5-4771d0411645)

```text
ART. 2.7.1.3. (vanaf 2013-09-20)
Overeenkomstig artikel 72 van de Richtlijn 2010/75/EU van het Europees Parlement en de Raad van 24 november 2010 inzake industriële emissies (geïntegreerde preventie en bestrijding van verontreiniging) zendt de OVAM om de drie jaar via de geëigende kanalen aan de Europese Commissie een verslag over de uitvoering van hoofdstuk IV van die EG-richtlijn.
Het verslag wordt elektronisch aan de Europese Commissie toegezonden.
Het verslag wordt door de OVAM gepubliceerd.
```

### flemish-environment-eu-directives-amendment-decree-2013-06-07 p-715d80efe04dee76f8da1181 (context by lk-ed7cc86b-232b-4681-b7d5-4771d0411645)

```text
ART. 44. (vanaf 2013-09-20)
In artikel 2.5.7.1, derde lid, van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 22 december 2006, wordt de zinsnede « industriële installaties die onder bijlage 2.8 van titel II van het VLAREM vallen, » vervangen door het woord « GPBV-installaties ».
```

### flemish-environment-eu-directives-amendment-decree-2013-06-07 p-36fb21641194943b74b1ca0f (cited by lk-ed7cc86b-232b-4681-b7d5-4771d0411645)

```text
ART. 45. (vanaf 2013-09-20)
In artikel 2.7.1.1 van hetzelfde besluit, hersteld bij het besluit van de Vlaamse Regering van 12 mei 2006, wordt paragraaf 2 vervangen door wat volgt :
« § 2. Het verslag wordt aan de Europese Commissie toegezonden, telkens binnen negen maanden na afloop van de periode van drie jaar waarop het betrekking heeft. ».
```

### flemish-environment-eu-directives-amendment-decree-2013-06-07 p-b948f1001e4974131530905b (context by lk-ed7cc86b-232b-4681-b7d5-4771d0411645)

```text
ART. 46. (vanaf 2013-09-20)
In hetzelfde besluit, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 17 februari 2012, wordt een artikel 2.7.1.3 ingevoegd, dat luidt als volgt :
« Art. 2.7.1.3. Overeenkomstig artikel 72 van de Richtlijn 2010/75/EU van het Europees Parlement en de Raad van 24 november 2010 inzake industriële emissies (geïntegreerde preventie en bestrijding van verontreiniging) zendt de OVAM om de drie jaar via de geëigende kanalen aan de Europese Commissie een verslag over de uitvoering van hoofdstuk IV van die EG-richtlijn.
Het verslag wordt elektronisch aan de Europese Commissie toegezonden.
Het verslag wordt door de OVAM gepubliceerd. ».
```

