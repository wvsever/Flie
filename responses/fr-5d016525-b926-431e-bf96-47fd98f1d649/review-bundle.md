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
  "seconds": 14.7,
  "detail": "run by the remote factory executor at a1e375f364ef201d015b6f6a1c66078b04528960"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 9.0,
  "detail": "run by the remote factory executor at a1e375f364ef201d015b6f6a1c66078b04528960"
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

## lk-0a8296f4-2a87-4504-8d39-fce2d8dd72e2

- inputSha256: `d763a4cd2a50924fdb21b18efedfb710c371d329f1298b59f2d76003724c2ede`
- dependencyDigests: `{}`
- passages: brussels-brudalex-2016/p-b6a1be1822388dd69201c618 (context), brussels-brudalex-2016/p-bcf65fbedcc451d840b1e4ab (cited), brussels-brudalex-2016/p-da344e4a8db687faaa2292fa (cited), brussels-brudalex-2016/p-3e7cb22a324b8c7f6f9c008c (context), brussels-brudalex-2016/p-ffa04b194e33f2685d9064d1 (context), brussels-brudalex-2016/p-988c73ae428f0b4152ed934a (cited), brussels-brudalex-2016/p-88fa75306343117f24b960be (cited), brussels-brudalex-2016/p-4af54cb81c573440ef962d58 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0a8296f4-2a87-4504-8d39-fce2d8dd72e2","kind":"definition","title":"Brudalex art. 3.6.3 (future law, inserted by art. 1.15 of the decree of 24 October 2024, in force from 13 August 2027): in accordance with art. 9 of the waste ordinance, end-of-waste status is reached by a recycled aggregate that has met the obligations of chapter 8 of title IV (except a recycled aggregate in temporary use 'as referred to in art. 4.8.1 § 4') and by a soil or recycled aggregate that has met the obligations of chapter 9 of title IV; recycled aggregates and soils not used in accordance with the aggregates or soil management report drawn up by the crusher operator for the batch concerned lose end-of-waste status","jurisdiction":"BE-BRU","regulatoryIds":["REG-c7c04735-ee42-4472-93d3-adda0b5d6c4a"],"evidence":[{"id":"e1","sourceId":"brussels-brudalex-2016","passageId":"p-bcf65fbedcc451d840b1e4ab","quote":"Art. 3_6.3.TOEKOMSTIG_RECHT.\n[1 § 1. Overeenkomstig artikel 9 van de ordonnantie betreffende afvalstoffen, heeft een einde-afvalfase bereikt:"},{"id":"e2","sourceId":"brussels-brudalex-2016","passageId":"p-da344e4a8db687faaa2292fa","quote":"1. een gerecycleerd granulaat dat aan de verplichtingen van hoofdstuk 8 van titel IV heeft voldaan, met uitzondering van een gerecycleerd granulaat in een tijdelijke toepassing zoals bedoeld in artikel 4.8.1 § 4;\n2. een grond die of een gerecycleerd granulaat dat aan de verplichtingen van hoofdstuk 9 van titel IV heeft voldaan."},{"id":"e3","sourceId":"brussels-brudalex-2016","passageId":"p-da344e4a8db687faaa2292fa","quote":"§ 2. Gerecycleerde granulaten en gronden die niet zijn gebruikt in overeenstemming met het granulaten- of grondbeheerrapport voor de betrokken partij opgesteld door de uitbater van de breker, verliezen de einde-afvalfase.]1"},{"id":"e4","sourceId":"brussels-brudalex-2016","passageId":"p-da344e4a8db687faaa2292fa","quote":"(1)<BESL 2024-10-24/16, art. 1.15, 006; Inwerkingtreding : 13-08-2027>"},{"id":"e5","sourceId":"brussels-brudalex-2016","passageId":"p-988c73ae428f0b4152ed934a","quote":"§ 5. Een tijdelijke toepassing van gerecycleerde granulaten op een werf is toegestaan op voorwaarde dat:\n1. de gerecycleerde granulaten voldoen aan de voorwaarden van afdeling 4 en 5 van dit hoofdstuk;\n2. het gebruik functioneel noodzakelijk is voor het verloop van de werf en duidelijk omschreven is in de aanvraag tot stedenbouwkundige vergunning, milieuvergunning of werftoelating;\n3. het gebruik beperkt is tot de duur van de werf en voor maximaal drie jaar. Deze termijn is niet hernieuwbaar;\n4. de gerecycleerde granulaten op het einde van de werf, en ten laatste drie jaar na hun plaatsing, volledig verwijderd worden."},{"id":"e6","sourceId":"brussels-brudalex-2016","passageId":"p-88fa75306343117f24b960be","quote":"(1)<Ingevoegd bij BESL 2024-10-24/16, art. 2, 006; Inwerkingtreding : 01-08-2025>"}],"actor":{"text":"Holders and users of recycled aggregates and soil in the Brussels-Capital Region; the article names no addressee other than the crusher operator who draws up the batch's management report.","evidenceIds":["e2","e3"]},"action":{"text":"Treats a recycled aggregate that has met chapter 8 of title IV (other than one in temporary use) and a soil or recycled aggregate that has met chapter 9 of title IV as having reached end-of-waste status, which is kept only if they are used in accordance with the batch's aggregates or soil management report.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Chapter 8 route (§ 1, 1): the recycled aggregate has met the obligations of chapter 8 of title IV. Chapter 9 route (§ 1, 2): the soil or recycled aggregate has met the obligations of chapter 9 of title IV.","evidenceIds":["e2"]}],"exceptions":[{"text":"A recycled aggregate in temporary use 'as referred to in art. 4.8.1 § 4' does not reach end-of-waste status under § 1, 1. In the archived art. 4.8.1 (in force from 1 August 2025) temporary use on a worksite is § 5: allowed only if the aggregates meet sections 4 and 5 of chapter 8, the use is functionally necessary for the worksite and clearly described in the application for the planning permit, environmental permit or worksite authorisation, the use is limited to the duration of the worksite and at most three years (not renewable), and the aggregates are fully removed at the end of the worksite and at the latest three years after placement.","evidenceIds":["e2","e5","e6"]},{"text":"Recycled aggregates and soils not used in accordance with the aggregates or soil management report drawn up by the crusher operator for the batch concerned lose end-of-waste status (§ 2).","evidenceIds":["e3"]}],"timing":[{"text":"Marked TOEKOMSTIG_RECHT (future law); inserted by art. 1.15 of the decree of 24 October 2024, in force from 13 August 2027.","evidenceIds":["e1","e4"]}],"limitations":["LR5 improvement 2026-12-25: split from lk-13053c65-d842-4bc4-9978-221868590f3e (arts. 3.6.3 and 3.6.2 § 4 as amended); this record holds art. 3.6.3 §§ 1-2 (end-of-waste status and its loss), inserted by art. 1.15 of the decree of 24 October 2024. The exemption from the rubric 178 authorisation in amended art. 3.6.2 § 4 (art. 1.16) is lk-63333a69-0608-496f-94d4-5ae0e00934e0. The art. 4.8.1 § 5 conditions for temporary worksite use are added as context. Quotations re-checked against the archived text.","Archived Justel consolidation of the Brudalex decree of 1 December 2016 (brussels-brudalex-2016, SHA-256 97fb31bc…; header note 'tekstbijwerking tot 13-02-2025'), Dutch text. Its list of amending acts names a later decree of 17 September 2026 (published 30 November 2026) that amends only arts. 3.8.7, 3.8.10, 3.8.11 and 3.8.12. Future law: art. 3.6.3 enters into force on 13 August 2027 and does not apply before that date.","Art. 3.6.3 § 1, 1 refers to temporary use in 'artikel 4.8.1 § 4', but in the archived art. 4.8.1 § 4 is the written request to Leefmilieu Brussel for an application not covered by §§ 2 and 3, and temporary worksite use is § 5 (record lk-ea1f6703-466f-4629-abd5-23a848b5a1a1). The cross-reference may follow an earlier numbering; it is not corrected here.","Art. 9 of the waste ordinance of 14 June 2012 is archived (brussels-waste-ordinance-2012) but was not re-read for this record; its end-of-waste conditions are not stated here. The aggregates and soil management reports are regulated elsewhere in title IV and are not described here.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-13053c65-d842-4bc4-9978-221868590f3e","evidenceIds":["e1","e2","e3"],"note":"Atomic successor: art. 3.6.3 §§ 1-2 (end-of-waste status of recycled aggregates and soil, and its loss)."}]}
```

## lk-13053c65-d842-4bc4-9978-221868590f3e

- inputSha256: `505740d09199e853e7c6c90529d2e8e963865d17e3432d11d879d059e4127af6`
- dependencyDigests: `{}`
- passages: brussels-brudalex-2016/p-b6a1be1822388dd69201c618 (context), brussels-brudalex-2016/p-bcf65fbedcc451d840b1e4ab (cited), brussels-brudalex-2016/p-da344e4a8db687faaa2292fa (cited), brussels-brudalex-2016/p-3e7cb22a324b8c7f6f9c008c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-13053c65-d842-4bc4-9978-221868590f3e","kind":"definition","title":"Brudalex art. 3.6.3 and art. 3.6.2 § 4 as amended (future law, inserted by the decree of 24 October 2024 with entry into force on 13 August 2027): a recycled aggregate that meets chapter 8 of title IV (except one in temporary use on a worksite) and a soil or recycled aggregate that meets chapter 9 reach end-of-waste status and need no rubric 178 authorisation for use; recycled aggregates and soils not used in accordance with the aggregates or soil management report drawn up for the batch lose end-of-waste status","jurisdiction":"BE-BRU","regulatoryIds":["REG-c7c04735-ee42-4472-93d3-adda0b5d6c4a"],"evidence":[{"id":"e1","sourceId":"brussels-brudalex-2016","passageId":"p-bcf65fbedcc451d840b1e4ab","quote":"Art. 3_6.3.TOEKOMSTIG_RECHT.\n[1 § 1. Overeenkomstig artikel 9 van de ordonnantie betreffende afvalstoffen, heeft een einde-afvalfase bereikt:"},{"id":"e2","sourceId":"brussels-brudalex-2016","passageId":"p-da344e4a8db687faaa2292fa","quote":"1. een gerecycleerd granulaat dat aan de verplichtingen van hoofdstuk 8 van titel IV heeft voldaan, met uitzondering van een gerecycleerd granulaat in een tijdelijke toepassing zoals bedoeld in artikel 4.8.1 § 4;\n2. een grond die of een gerecycleerd granulaat dat aan de verplichtingen van hoofdstuk 9 van titel IV heeft voldaan."},{"id":"e3","sourceId":"brussels-brudalex-2016","passageId":"p-da344e4a8db687faaa2292fa","quote":"§ 2. Gerecycleerde granulaten en gronden die niet zijn gebruikt in overeenstemming met het granulaten- of grondbeheerrapport voor de betrokken partij opgesteld door de uitbater van de breker, verliezen de einde-afvalfase.]1"},{"id":"e4","sourceId":"brussels-brudalex-2016","passageId":"p-da344e4a8db687faaa2292fa","quote":"(1)<BESL 2024-10-24/16, art. 1.15, 006; Inwerkingtreding : 13-08-2027>"},{"id":"e5","sourceId":"brussels-brudalex-2016","passageId":"p-bcf65fbedcc451d840b1e4ab","quote":"[1 Onverminderd het vorige lid, is de toelating zoals bepaald in paragraaf 1 niet nodig voor de volgende stromen:\n1. een gerecycleerd granulaat of een grond die voldoet aan de bepalingen van hoofdstuk 8 van titel IV;\n2. een grond die of een gerecycleerd granulaat dat voldoet aan de bepalingen van hoofdstuk 9 van titel IV]1.\n----------\n(1)<BESL 2024-10-24/16, art. 1.16, 006; Inwerkingtreding : 13-08-2027>"}],"actor":{"text":"Producers, carriers and users of recycled aggregates and excavated soil in the Brussels-Capital Region (crusher operators, earthworks and demolition contractors, clients).","evidenceIds":["e2"]},"action":{"text":"Treat recycled aggregates meeting chapter 8 and soils or aggregates meeting chapter 9 of title IV as no longer waste, without a rubric 178 authorisation for their use, as long as they are used as the batch's management report says.","evidenceIds":["e1","e2","e5"]},"exceptions":[{"text":"Recycled aggregates in temporary use on a worksite (referred to as art. 4.8.1 § 4) do not reach end-of-waste status.","evidenceIds":["e2"]},{"text":"Aggregates and soils not used in accordance with the aggregates or soil management report of the batch, drawn up by the crusher operator, lose end-of-waste status.","evidenceIds":["e3"]}],"timing":[{"text":"Both provisions are marked TOEKOMSTIG_RECHT (future law), in force from 13 August 2027.","evidenceIds":["e1","e4","e5"]}],"limitations":["Archived Justel consolidation of the Brudalex decree of 1 December 2016 (SHA-256 97fb31bc…; text updated to 13 February 2025 per its header), Dutch text. Future law: arts. 3.6.2 (amended) and 3.6.3 enter into force on 13 August 2027 and do not apply on 9 December 2026; until then the current art. 3.6.2 (rubric 178 authorisation for 'valoriseerbare materialen', same passage p-bcf65fbedcc451d840b1e4ab) applies.","Art. 3.6.3 § 1 refers to temporary use in 'artikel 4.8.1 § 4', but in the archived art. 4.8.1 temporary worksite use is § 5 and § 4 concerns other applications on request; the cross-reference may follow an earlier numbering.","Art. 9 of the waste ordinance of 14 June 2012 is archived (brussels-waste-ordinance-2012) and is not quoted here: it sets the general end-of-waste conditions (specific purpose, market or demand, technical requirements and product law, no overall adverse effect). Rubric 178 of the classification list (use of recoverable materials, class 1D, added by Brudalex art. 5.1 § 2) is in the same archived decree; the consolidated list was not read. Amended art. 3.6.2 § 4 exempts under its point 1 'a recycled aggregate or a soil' meeting chapter 8, although chapter 8 deals with recycled aggregates only.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from brussels-brudalex-2016 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","LR5 improvement 2026-12-25: split into lk-0a8296f4-2a87-4504-8d39-fce2d8dd72e2 (art. 3.6.3 §§ 1-2) and lk-63333a69-0608-496f-94d4-5ae0e00934e0 (amended art. 3.6.2 § 4); this record is kept unchanged as history."],"lifecycle":{"state":"SPLIT","reason":"Compound record: art. 3.6.3 (end-of-waste status and its loss, inserted by art. 1.15 of the decree of 24 October 2024) and the paragraph added to art. 3.6.2 § 4 (no rubric 178 authorisation, inserted by art. 1.16) are separate provisions with different legal effects. Original meaning and history are kept.","successorIds":["lk-0a8296f4-2a87-4504-8d39-fce2d8dd72e2","lk-63333a69-0608-496f-94d4-5ae0e00934e0"]}}
```

## lk-2c80ae49-f89a-4f71-99ff-42d7eda4b6ef

- inputSha256: `19ddc1570f1ea16dddb8be32bdd0d01e80e584ab35218635f4b09cdd277796d3`
- dependencyDigests: `{}`
- passages: brussels-brudalex-2016/p-7ab433abc97668e392cfe5ec (context), brussels-brudalex-2016/p-9c7ce398cca557a3ad03f919 (cited), brussels-brudalex-2016/p-38a13eac793df7410662e636 (cited), brussels-brudalex-2016/p-8d5c30a57414b56fb17ec0c0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2c80ae49-f89a-4f71-99ff-42d7eda4b6ef","kind":"definition","title":"Brudalex art. 1.1, 48°-50° (definitions): 'public road' is a road as defined in art. 2, 18° of the ordinance of 3 July 2008 on worksites on the public road; 'construction' (constructie) means a building, engineering structure, hydraulic work or road; a 'batch' (partij) is a separated and identifiable quantity of waste, substances or materials of homogeneous environmental quality of at most 5,000 tonnes","jurisdiction":"BE-BRU","regulatoryIds":["REG-c7c04735-ee42-4472-93d3-adda0b5d6c4a"],"evidence":[{"id":"e1","sourceId":"brussels-brudalex-2016","passageId":"p-9c7ce398cca557a3ad03f919","quote":"[5 48° \"openbare weg\": een weg zoals gedefinieerd in artikel 2, 18° van de ordonnantie van 3 juli 2008 betreffende bouwplaatsen op de openbare weg;"},{"id":"e2","sourceId":"brussels-brudalex-2016","passageId":"p-9c7ce398cca557a3ad03f919","quote":"49° \"constructie\": een bouwwerk, kunstwerk, waterbouwkundig werk of een weg;"},{"id":"e3","sourceId":"brussels-brudalex-2016","passageId":"p-9c7ce398cca557a3ad03f919","quote":"50° \"partij\": een afgescheiden en identificeerbare hoeveelheid afvalstoffen, stoffen of materialen van homogene milieuhygiënische kwaliteit van maximum 5.000 ton;"},{"id":"e4","sourceId":"brussels-brudalex-2016","passageId":"p-38a13eac793df7410662e636","quote":"(5)<BESL 2024-10-24/16, art. 1.1, 006; Inwerkingtreding : 01-08-2025>"}],"actor":{"text":"Anyone applying Brudalex, in particular the rules on recycled aggregates and excavated soil (title IV, chapters 8 and 9).","evidenceIds":["e3"]},"action":{"text":"Reads 'public road', 'construction' and 'batch' with these meanings.","evidenceIds":["e1","e2","e3"]},"timing":[{"text":"Points 48° to 54° were inserted by the decree of 24 October 2024, art. 1.1, in force on 1 August 2025.","evidenceIds":["e4"]}],"quantities":[{"text":"A batch is at most 5,000 tonnes of homogeneous environmental quality.","evidenceIds":["e3"]}],"limitations":["Archived Justel consolidation of the Brudalex decree of 1 December 2016 (SHA-256 97fb31bc…; text updated to 13 February 2025 per its header), Dutch text. Points 48°-54° carry marker [5, which the note under art. 1.1 dates (decree of 24 October 2024, in force 1 August 2025). Points 51° to 54° in the next passage (p-38a13eac793df7410662e636) define 'end user', 'rubble', 'recycled aggregate' and 'crusher'; they are not covered here. Whether in force on 9 December 2026 was not verified.","The ordinance of 3 July 2008 on worksites on the public road is not archived and was not read; the archive holds the later Brussels ordinance of 3 May 2018 on worksites on the public road, and whether the reference now has to be read as a reference to that ordinance was not checked.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from brussels-brudalex-2016 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","LR5 improvement 2026-12-25: split into lk-80cdabf4-f7fd-468a-80d4-d51bf520a30c (48°), lk-799edebd-327a-4146-a430-7ccc104f5993 (49°) and lk-e17396d5-a6f0-44fa-8238-f3a9174af54b (50°); this record is kept unchanged as history."],"lifecycle":{"state":"SPLIT","reason":"Compound record: art. 1.1, 48°, 49° and 50° define three unrelated terms ('openbare weg', 'constructie', 'partij') used by different provisions. Original meaning and history are kept.","successorIds":["lk-80cdabf4-f7fd-468a-80d4-d51bf520a30c","lk-799edebd-327a-4146-a430-7ccc104f5993","lk-e17396d5-a6f0-44fa-8238-f3a9174af54b"]}}
```

## lk-428bbdb2-2450-442b-aa2f-c5e4789219d9

- inputSha256: `b11829f2b3d72231d170ffcc0c29077dfc0046fa209d6214b504819b503bb175`
- dependencyDigests: `{}`
- passages: ghent-lez-regulation-2026/p-3bbfd3e14c9f560ae45554c7 (context), ghent-lez-regulation-2026/p-38f3f0581f323f662a4330c8 (cited), ghent-lez-regulation-2026/p-29d300aa4e02604a7fa5b310 (context), ghent-lez-regulation-2026/p-09474fae78369be42f8722ff (cited), ghent-lez-regulation-2026/p-3dfc1bb7ebb86b24626f77af (cited), ghent-lez-regulation-2026/p-ff75d65b2c46d4343b1809e8 (cited), ghent-lez-regulation-2026/p-960dfd1afa66b9dd98d32923 (context), ghent-lez-regulation-2026/p-a9661e9ce4d5372a45f7a01f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-428bbdb2-2450-442b-aa2f-c5e4789219d9","kind":"deadline","title":"Ghent LEZ regulation art. 4, § 2, b 3) and d 2) (version from 27 April 2024): a late registration of the necessary vehicle data (under art. 2, § 5 and art. 4, § 2 of the LEZ-besluit, after the term of 1 calendar day following entry into the zone, when the City of Ghent cannot obtain the data automatically) must be made at the latest within the applicable defence period of 30 calendar days after notice of the administrative fine of art. 6, § 3, through a dedicated e-counter or the physical counter, and is subject to a retribution whose tariff the city council sets in the LEZ retribution regulation","jurisdiction":"BE-VLG","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"ghent-lez-regulation-2026","passageId":"p-38f3f0581f323f662a4330c8","quote":"Laattijdige registratie: de registratie van de nodige voertuiggegevens overeenkomstig artikel 2, §5\nen artikel 4, §2 van het LEZ-besluit, buiten de daarvoor voorziene termijn van 1 kalenderdag na het\nbetreden van de LEZ, wanneer de Stad Gent niet automatisch over deze gegevens kan beschikken.\nDe laattijdige registratie is onderworpen aan aanvullende voorwaarden, zoals bepaald in artikel 4, §2,\nb, 3) van dit reglement."},{"id":"e2","sourceId":"ghent-lez-regulation-2026","passageId":"p-3dfc1bb7ebb86b24626f77af","quote":"3) Een laattijdige registratie, zoals voorzien in artikel 2, §5 en artikel 4, §2 van het LEZ-\nbesluit, moet ten laatste binnen de geldende verweertermijn van 30 kalenderdagen na de\nkennisgeving van de administratieve geldboete bedoeld in artikel 6, §3 van dit reglement\nuitgevoerd zijn. Een laattijdige registratie is onderworpen aan de betaling van een\nretributie overeenkomstig de bepalingen van het ‘Retributiereglement voor een lage-\nemissiezone’. De registratie kan gebeuren via een specifiek hiervoor voorzien e-loket of\nhet fysieke loket."},{"id":"e3","sourceId":"ghent-lez-regulation-2026","passageId":"p-ff75d65b2c46d4343b1809e8","quote":"2) Het retributietarief voor de laattijdige registratie bedoeld in artikel 4, §2, b, 3) van dit\nreglement wordt door de gemeenteraad vastgesteld in het ‘Retributiereglement voor een\nlage-emissiezone in Gent’."},{"id":"e4","sourceId":"ghent-lez-regulation-2026","passageId":"p-09474fae78369be42f8722ff","quote":"[gewijzigd gemeenteraad december 2023; treedt in werking 27/04/2024]"}],"actor":{"text":"Whoever registers the necessary vehicle data after the term of 1 calendar day following entry into the zone; the paragraph names no specific person.","evidenceIds":["e1","e2"]},"action":{"text":"Makes the late registration through the dedicated e-counter or the physical counter within the defence period and pays the retribution.","evidenceIds":["e2"]},"conditions":[{"text":"A late registration is a registration of the necessary vehicle data under art. 2, § 5 and art. 4, § 2 of the LEZ-besluit outside the term of 1 calendar day after entering the zone, when the City of Ghent cannot obtain the data automatically.","evidenceIds":["e1"]}],"timing":[{"text":"At the latest within the applicable defence period of 30 calendar days after notice of the administrative fine referred to in art. 6, § 3; art. 4, § 2, b is marked as amended with effect from 27 April 2024.","evidenceIds":["e2","e4"]}],"quantities":[{"text":"A late registration is subject to a retribution under the LEZ retribution regulation; the city council sets the tariff there.","evidenceIds":["e2","e3"]}],"limitations":["LR5 improvement 2026-12-25: split from lk-59242c86-0f8a-45a3-943b-0dcd0b8ea561 (art. 4, § 2); this record holds the late registration (art. 4, § 2, b 3) and d 2)) with the art. 2 definition of 'laattijdige registratie'. The timely, free registration is lk-d47c3c61-802b-43e1-b15d-64c72a44be21. Quotations re-checked against the archived text.","Source: City of Ghent, coordinated text of the 'Reglement voor een lage-emissiezone (LEZ) in Gent' (council 23 April 2019, in force 1 January 2020; amendments listed up to the council of 17 December 2025, in force 1 January 2026), PDF archived with SHA-256 9bdd2c43…e0b32d, no version IDs. The amendment of 26 May 2025 enters into force when the Verapaz bridge is taken into use 'zoals bekendgemaakt op de website van de Stad Gent'; that date is not in the copy. Follow-up 10 December 2026: the city's LEZ page (`ghent-lez-page-verapaz`, guidance, quoted in lk-dc6594b5-4e6a-4e1f-af50-79eee058d9bc) says only that the bridge opened in July 2025, so the exact day the amendment took effect stays unknown. Whether a later amendment exists was not verified.","The extracted passage labels ('Art. 2') for the art. 4 text are mechanical PDF navigation errors: the quoted paragraphs belong to art. 4 (Regels) of the regulation, as its own cross-references (art. 4, § 2, b, 3); art. 4, § 3, a) show.","The regulation applies within the framework of the Flemish LEZ decree (LEZ-decreet) of 27 November 2015 and the Flemish Government decree on low-emission zones (LEZ-besluit) of 26 February 2016; arts. 2 and 4 of the LEZ-besluit, not of the decree, define the admitted categories and the registration duty. Those provisions were not read for this proposition.","The retribution amount is in the separate price regulation (`ghent-lez-price-regulation-2025-12-17`), not read here. Art. 6, § 3 (notice of the administrative fine) was not read for this record; what a late registration means for the fine is not stated in the quoted paragraphs.","Research only: Flie ships no zone rule and classifies no vehicle (ADR 0035); a company records its own criteria. Not legal advice."],"relationships":[{"type":"SPLIT_FROM","target":"lk-59242c86-0f8a-45a3-943b-0dcd0b8ea561","evidenceIds":["e2"],"note":"Atomic successor: late LEZ registration within the defence period (art. 4, § 2, b 3) and d 2))."}]}
```

## lk-59242c86-0f8a-45a3-943b-0dcd0b8ea561

- inputSha256: `7e0185953a2b822bf306d1af2482fd49ebe7ea433c620f550261ef1e1840cc11`
- dependencyDigests: `{}`
- passages: ghent-lez-regulation-2026/p-f8beee6ec9ab61f9a8c635c7 (context), ghent-lez-regulation-2026/p-3bbfd3e14c9f560ae45554c7 (cited), ghent-lez-regulation-2026/p-38f3f0581f323f662a4330c8 (context), ghent-lez-regulation-2026/p-a9661e9ce4d5372a45f7a01f (context), ghent-lez-regulation-2026/p-09474fae78369be42f8722ff (cited), ghent-lez-regulation-2026/p-3dfc1bb7ebb86b24626f77af (cited), ghent-lez-regulation-2026/p-ff75d65b2c46d4343b1809e8 (cited), ghent-lez-regulation-2026/p-960dfd1afa66b9dd98d32923 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-59242c86-0f8a-45a3-943b-0dcd0b8ea561","kind":"deadline","title":"Ghent LEZ regulation art. 4, § 2 (version from 27 April 2024): a vehicle of a category admitted under art. 2 of the Flemish Government decree on low-emission zones of 26 February 2016 (LEZ-besluit) that must register under its art. 4 is registered, free of charge, through the city website or counter at the latest the calendar day after entering the zone, with proof of its category; the duty lapses when the data are available through open data or agreements; a late registration is possible within the 30-calendar-day defence period after notice of the administrative fine, against a retribution","jurisdiction":"BE-VLG","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"ghent-lez-regulation-2026","passageId":"p-3bbfd3e14c9f560ae45554c7","quote":"- de registratie van de nodige voertuiggegevens wanneer de Stad Gent niet automatisch over\ndeze gegevens kan beschikken overeenkomstig artikel 4, §1 van het LEZ-besluit;"},{"id":"e2","sourceId":"ghent-lez-regulation-2026","passageId":"p-3bbfd3e14c9f560ae45554c7","quote":"Deze registratie dient te gebeuren uiterlijk de kalenderdag nadat het voertuig de LEZ heeft betreden."},{"id":"e3","sourceId":"ghent-lez-regulation-2026","passageId":"p-09474fae78369be42f8722ff","quote":"artikel 2 van het LEZ-besluit en die zich in toepassing van artikel 4 van het LEZ-besluit verplicht\nmoeten registreren. Deze verplichting vervalt indien a.d.h.v. open data, bilaterale\novereenkomsten en/of akkoorden de correcte nodige technische voertuiggegevens en/of\npersoonsgegevens beschikbaar zijn."},{"id":"e4","sourceId":"ghent-lez-regulation-2026","passageId":"p-09474fae78369be42f8722ff","quote":"1) De registratie moet ten laatste de kalenderdag na het betreden van de lage-emissiezone\nuitgevoerd zijn."},{"id":"e5","sourceId":"ghent-lez-regulation-2026","passageId":"p-09474fae78369be42f8722ff","quote":"2) De registratie kan gebeuren via de website van Stad Gent of via het fysiek loket. Om een\nmotorvoertuig geldig te kunnen registreren, moet de aanvrager bewijzen dat het betreffende\nmotorvoertuig waarvoor de aanvraag gebeurt onder één of meer van de categorieën van"},{"id":"e6","sourceId":"ghent-lez-regulation-2026","passageId":"p-3dfc1bb7ebb86b24626f77af","quote":"artikel 2 van het LEZ-besluit valt. De aanvrager maakt bij zijn aanvraag alle relevante\n(bewijs)stukken over."},{"id":"e7","sourceId":"ghent-lez-regulation-2026","passageId":"p-3dfc1bb7ebb86b24626f77af","quote":"3) Een laattijdige registratie, zoals voorzien in artikel 2, §5 en artikel 4, §2 van het LEZ-\nbesluit, moet ten laatste binnen de geldende verweertermijn van 30 kalenderdagen na de\nkennisgeving van de administratieve geldboete bedoeld in artikel 6, §3 van dit reglement\nuitgevoerd zijn. Een laattijdige registratie is onderworpen aan de betaling van een\nretributie overeenkomstig de bepalingen van het ‘Retributiereglement voor een lage-\nemissiezone’. De registratie kan gebeuren via een specifiek hiervoor voorzien e-loket of\nhet fysieke loket."},{"id":"e8","sourceId":"ghent-lez-regulation-2026","passageId":"p-ff75d65b2c46d4343b1809e8","quote":"1) De registratie bedoeld in artikel 4, §2, b, 2) van dit reglement is kosteloos."},{"id":"e9","sourceId":"ghent-lez-regulation-2026","passageId":"p-09474fae78369be42f8722ff","quote":"[gewijzigd gemeenteraad december 2023; treedt in werking 27/04/2024]"}],"actor":{"text":"The applicant for a vehicle of a category listed in art. 2 of the Flemish Government decree on low-emission zones of 26 February 2016 (LEZ-besluit) that must register under its art. 4.","evidenceIds":["e3"]},"action":{"text":"Registers the vehicle data with the City of Ghent through its website or physical counter, proving that the vehicle falls under one of the admitted categories and handing over all relevant supporting documents.","evidenceIds":["e1","e5","e6"]},"conditions":[{"text":"The registration duty lapses when the correct technical vehicle data and/or personal data are available through open data, bilateral agreements and/or accords.","evidenceIds":["e3"]}],"timing":[{"text":"At the latest the calendar day after the vehicle entered the zone.","evidenceIds":["e2","e4"]},{"text":"Late registration (under art. 2, § 5 and art. 4, § 2 of the LEZ-besluit) at the latest within the applicable defence period of 30 calendar days after notice of the administrative fine of art. 6, § 3, through a dedicated e-counter or the physical counter; this paragraph is marked as amended with effect from 27 April 2024.","evidenceIds":["e7","e9"]}],"quantities":[{"text":"The timely registration is free of charge; a late registration is subject to a retribution under the LEZ retribution regulation.","evidenceIds":["e8","e7"]}],"limitations":["Source: City of Ghent, coordinated text of the 'Reglement voor een lage-emissiezone (LEZ) in Gent' (council 23 April 2019, in force 1 January 2020; amendments listed up to the council of 17 December 2025, in force 1 January 2026), PDF archived with SHA-256 9bdd2c43…e0b32d, no version IDs. The amendment of 26 May 2025 enters into force when the Verapaz bridge is taken into use 'zoals bekendgemaakt op de website van de Stad Gent'; that date is not in the copy. Follow-up 10 December 2026: the city's LEZ page (`ghent-lez-page-verapaz`, guidance, quoted in lk-dc6594b5-4e6a-4e1f-af50-79eee058d9bc) says only that the bridge opened in July 2025, so the exact day the amendment took effect stays unknown. Whether a later amendment exists was not verified.","The extracted passage labels ('Art. 2') for the art. 4 text are mechanical PDF navigation errors: the quoted paragraphs belong to art. 4 (Regels) of the regulation, as its own cross-references (art. 4, § 2, b, 3); art. 4, § 3, a) show.","The regulation applies within the framework of the Flemish LEZ decree (LEZ-decreet) of 27 November 2015 and the Flemish Government decree on low-emission zones (LEZ-besluit) of 26 February 2016; arts. 2 and 4 of the LEZ-besluit, not of the decree, define the admitted categories and the registration duty. Those provisions were not read for this proposition.","Which vehicles must register (for example vehicles with a foreign number plate) follows from art. 4 of the LEZ-besluit, not from this regulation; not verified here. The late-registration retribution amount is in the separate price regulation (`ghent-lez-price-regulation-2025-12-17`), not quoted here.","Research only: Flie ships no zone rule and classifies no vehicle (ADR 0035); a company records its own criteria. Not legal advice.","LR5 improvement 2026-12-25: split into lk-d47c3c61-802b-43e1-b15d-64c72a44be21 (timely registration) and lk-428bbdb2-2450-442b-aa2f-c5e4789219d9 (late registration); this record is kept unchanged as history."],"lifecycle":{"state":"SPLIT","reason":"Compound record: art. 4, § 2 holds the timely, free registration by the calendar day after entry (b 1)-2), d 1)) and the late registration within the 30-day defence period after notice of the fine, against a retribution and through a dedicated e-counter (b 3), d 2)); they have different triggers, terms and costs. Original meaning and history are kept.","successorIds":["lk-d47c3c61-802b-43e1-b15d-64c72a44be21","lk-428bbdb2-2450-442b-aa2f-c5e4789219d9"]}}
```

## lk-5e2de610-1e99-4e6b-9ce9-e69ca39ed22b

- inputSha256: `ee6afbcf28c83ac9ea1278e49f2ca019e8012100a127f1393bb60770e9384a9b`
- dependencyDigests: `{}`
- passages: ghent-lez-regulation-2026/p-ff75d65b2c46d4343b1809e8 (context), ghent-lez-regulation-2026/p-960dfd1afa66b9dd98d32923 (cited), ghent-lez-regulation-2026/p-c09e05cc83d7de450a0261d7 (cited), ghent-lez-regulation-2026/p-6ac1284ad4d8438556e7d510 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5e2de610-1e99-4e6b-9ce9-e69ca39ed22b","kind":"deadline","title":"Ghent LEZ regulation art. 4, § 3, b: a LEZ permit is applied for through the city website or counter at the earliest 4 months before and at the latest the calendar day after entering the zone, with proof of the eligible category and the fee paid on application; the city decides within 14 calendar days after receiving payment; incomplete or wrong applications are refused and the fee refunded within 30 calendar days after the bank details are received; entering before formal approval is at one's own risk","jurisdiction":"BE-VLG","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"ghent-lez-regulation-2026","passageId":"p-960dfd1afa66b9dd98d32923","quote":"1) De LEZ-toelating kan ten vroegste 4 maanden vóór het betreden van de lage-emissiezone\nen uiterlijk de kalenderdag na het betreden van de lage-emissiezone aangevraagd worden."},{"id":"e2","sourceId":"ghent-lez-regulation-2026","passageId":"p-960dfd1afa66b9dd98d32923","quote":"2) De aanvraag kan gebeuren via de website van Stad Gent of via het fysiek loket. Om op\ngeldige wijze een LEZ-toelating aan te vragen, moet:\n(a) de aanvrager bewijzen dat het betreffende motorvoertuig waarvoor de aanvraag gebeurt\nonder één van de categorieën van artikel 4, §3, a van dit reglement valt. De aanvrager voegt\nbij zijn aanvraag alle dan nodige, relevante bewijsstukken toe.\n(b) de vergoeding bedoeld in het ‘Retributiereglement voor een lage-emissiezone in Gent’\nbetaald zijn bij aanvraag."},{"id":"e3","sourceId":"ghent-lez-regulation-2026","passageId":"p-960dfd1afa66b9dd98d32923","quote":"3) De aanvraag van een LEZ-toelating zal pas in behandeling worden genomen vanaf het"},{"id":"e4","sourceId":"ghent-lez-regulation-2026","passageId":"p-c09e05cc83d7de450a0261d7","quote":"moment dat de voormelde vergoeding ontvangen werd. Na ontvangst van de betaling zal\nde Stad Gent binnen een termijn van 14 kalenderdagen aan de aanvrager meedelen of de\nLEZ-toelating goedgekeurd dan wel afgekeurd werd."},{"id":"e5","sourceId":"ghent-lez-regulation-2026","passageId":"p-c09e05cc83d7de450a0261d7","quote":"4) Onvolledige en foutieve aanvragen worden afgewezen. De reeds betaalde vergoeding\nwordt binnen de 30 kalenderdagen na ontvangst van de relevante rekeninggegevens\nterugbetaald aan de persoon die de betaling verricht heeft."},{"id":"e6","sourceId":"ghent-lez-regulation-2026","passageId":"p-c09e05cc83d7de450a0261d7","quote":"5) Het betreden van de lage-emissiezone alvorens het formeel bekomen van de LEZ-toelating\ngebeurt op eigen risico."}],"actor":{"text":"The applicant for a LEZ permit.","evidenceIds":["e2"]},"action":{"text":"Applies through the city website or physical counter, proves that the vehicle falls under a category of art. 4, § 3, a, adds the necessary supporting documents and pays the fee on application.","evidenceIds":["e2"]},"conditions":[{"text":"The application is processed only once the fee has been received; incomplete and wrong applications are refused and the paid fee is refunded.","evidenceIds":["e3","e4","e5"]}],"exceptions":[{"text":"Entering the zone before formally obtaining the permit is at one's own risk ('op eigen risico'; the text names no person).","evidenceIds":["e6"]}],"timing":[{"text":"Application at the earliest 4 months before and at the latest the calendar day after entering the zone; decision communicated within 14 calendar days after receipt of payment; refund within 30 calendar days after the relevant bank details are received.","evidenceIds":["e1","e4","e5"]}],"limitations":["Source: City of Ghent, coordinated text of the 'Reglement voor een lage-emissiezone (LEZ) in Gent' (council 23 April 2019, in force 1 January 2020; amendments listed up to the council of 17 December 2025, in force 1 January 2026), PDF archived with SHA-256 9bdd2c43…e0b32d, no version IDs. The amendment of 26 May 2025 enters into force when the Verapaz bridge is taken into use 'zoals bekendgemaakt op de website van de Stad Gent'; that date is not in the copy. Follow-up 10 December 2026: the city's LEZ page (`ghent-lez-page-verapaz`, guidance, quoted in lk-dc6594b5-4e6a-4e1f-af50-79eee058d9bc) says only that the bridge opened in July 2025, so the exact day the amendment took effect stays unknown. Whether a later amendment exists was not verified.","The extracted passage labels ('Art. 2') for the art. 4 text are mechanical PDF navigation errors: the quoted paragraphs belong to art. 4 (Regels) of the regulation, as its own cross-references (art. 4, § 2, b, 3); art. 4, § 3, a) show.","The regulation applies within the framework of the Flemish LEZ decree (LEZ-decreet) of 27 November 2015 and the Flemish Government decree on low-emission zones (LEZ-besluit) of 26 February 2016; arts. 2 and 4 of the LEZ-besluit, not of the decree, define the admitted categories and the registration duty. Those provisions were not read for this proposition.","Fee amounts are in the LEZ retribution regulation (`ghent-lez-price-regulation-2025-12-17`), not quoted here.","Research only: Flie ships no zone rule and classifies no vehicle (ADR 0035); a company records its own criteria. Not legal advice.","LR5 improvement 2026-12-25: split into lk-0226fd8c-ded8-43fc-ac0d-ff16faecda1c (application) and lk-7b5ff43e-f091-440e-bd14-183269f11029 (city processing and refund); this record is kept unchanged as history."],"lifecycle":{"state":"SPLIT","reason":"Compound record: art. 4, § 3, b holds the applicant's application window and requirements (b 1)-2), with b 5)) and the City of Ghent's processing, 14-day decision and refusal with refund (b 3)-4)), which bind different parties. Original meaning and history are kept.","successorIds":["lk-0226fd8c-ded8-43fc-ac0d-ff16faecda1c","lk-7b5ff43e-f091-440e-bd14-183269f11029"]}}
```

## lk-63333a69-0608-496f-94d4-5ae0e00934e0

- inputSha256: `42daf2e1ddb3cbbc160ad5499688372b09a5f3b0a9f5c95d593372d65a5441a8`
- dependencyDigests: `{}`
- passages: brussels-brudalex-2016/p-b6a1be1822388dd69201c618 (context), brussels-brudalex-2016/p-bcf65fbedcc451d840b1e4ab (cited), brussels-brudalex-2016/p-da344e4a8db687faaa2292fa (context)

```json
{"schemaVersion":"1.2.0","id":"lk-63333a69-0608-496f-94d4-5ae0e00934e0","kind":"exception","title":"Brudalex art. 3.6.2 § 4 as amended (future law, paragraph added by art. 1.16 of the decree of 24 October 2024, in force from 13 August 2027): without prejudice to the minister's list of waste streams exempted from the authorisation, the rubric 178 authorisation of art. 3.6.2 § 1 for the use of recoverable materials is not needed for (1) a recycled aggregate or a soil that meets the provisions of chapter 8 of title IV and (2) a soil or recycled aggregate that meets the provisions of chapter 9 of title IV","jurisdiction":"BE-BRU","regulatoryIds":["REG-c7c04735-ee42-4472-93d3-adda0b5d6c4a"],"evidence":[{"id":"e1","sourceId":"brussels-brudalex-2016","passageId":"p-bcf65fbedcc451d840b1e4ab","quote":"Art. 3_6.2.TOEKOMSTIG_RECHT.\nGebruik van valoriseerbare materialen\n§ 1. Het gebruik van valoriseerbare materialen is onderworpen aan een toelating voor de rubriek 178, volgens het besluit van de Brusselse Hoofdstedelijke Regering van 4 maart 1999 tot vaststelling van de lijst van de inrichtingen van klasse IB, 1C, 1D, II en III in uitvoering van artikel 4 van de ordonnantie van 5 juni 1997 betreffende de milieuvergunningen."},{"id":"e2","sourceId":"brussels-brudalex-2016","passageId":"p-bcf65fbedcc451d840b1e4ab","quote":"§ 4. De minister kan een lijst opstellen met de stromen afvalstoffen waarvoor de toelating volgens artikel 3.6.2. § 1 niet noodzakelijk is en het Instituut publiceert deze op haar website\n[1 Onverminderd het vorige lid, is de toelating zoals bepaald in paragraaf 1 niet nodig voor de volgende stromen:\n1. een gerecycleerd granulaat of een grond die voldoet aan de bepalingen van hoofdstuk 8 van titel IV;\n2. een grond die of een gerecycleerd granulaat dat voldoet aan de bepalingen van hoofdstuk 9 van titel IV]1."},{"id":"e3","sourceId":"brussels-brudalex-2016","passageId":"p-bcf65fbedcc451d840b1e4ab","quote":"(1)<BESL 2024-10-24/16, art. 1.16, 006; Inwerkingtreding : 13-08-2027>"}],"actor":{"text":"Users of recycled aggregates or soil in the Brussels-Capital Region who would otherwise need the rubric 178 authorisation for the use of recoverable materials ('valoriseerbare materialen').","evidenceIds":["e1","e2"]},"action":{"text":"May use a recycled aggregate or soil that meets chapter 8, or a soil or recycled aggregate that meets chapter 9, of title IV without the rubric 178 authorisation of art. 3.6.2 § 1.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The stream meets the provisions of chapter 8 of title IV (point 1: 'een gerecycleerd granulaat of een grond') or of chapter 9 of title IV (point 2: 'een grond die of een gerecycleerd granulaat dat').","evidenceIds":["e2"]}],"timing":[{"text":"Marked TOEKOMSTIG_RECHT (future law); the new paragraph of § 4 was added by art. 1.16 of the decree of 24 October 2024, in force from 13 August 2027.","evidenceIds":["e1","e3"]}],"limitations":["LR5 improvement 2026-12-25: split from lk-13053c65-d842-4bc4-9978-221868590f3e (arts. 3.6.3 and 3.6.2 § 4 as amended); this record holds the paragraph added to art. 3.6.2 § 4 by art. 1.16 of the decree of 24 October 2024 (no rubric 178 authorisation for streams meeting chapter 8 or 9). End-of-waste status under art. 3.6.3 is lk-0a8296f4-2a87-4504-8d39-fce2d8dd72e2. Unlike art. 3.6.3 § 1, 1, this paragraph contains no exclusion for recycled aggregates in temporary use on a worksite. Quotations re-checked against the archived text.","Archived Justel consolidation of the Brudalex decree of 1 December 2016 (brussels-brudalex-2016, SHA-256 97fb31bc…; header note 'tekstbijwerking tot 13-02-2025'), Dutch text. Its list of amending acts names a later decree of 17 September 2026 (published 30 November 2026) that amends only arts. 3.8.7, 3.8.10, 3.8.11 and 3.8.12. Future law: the amended art. 3.6.2 applies from 13 August 2027. Until then the current art. 3.6.2 (same passage p-bcf65fbedcc451d840b1e4ab) applies: § 1 subjects the use of recoverable materials to a rubric 178 authorisation and § 4 lets the minister list the waste streams for which that authorisation is not necessary; it has no paragraph on chapter 8 or 9 streams.","Rubric 178 of the classification list of 4 March 1999 was not read. Point 1 names 'a recycled aggregate or a soil' meeting chapter 8, although chapter 8 (art. 4.8.1 § 1) applies to the production and use of recycled aggregates; whether a soil can meet chapter 8 is not resolved here.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-13053c65-d842-4bc4-9978-221868590f3e","evidenceIds":["e2"],"note":"Atomic successor: paragraph added to art. 3.6.2 § 4 (exemption from the rubric 178 authorisation)."}]}
```

## lk-799edebd-327a-4146-a430-7ccc104f5993

- inputSha256: `847cf99adce769d4741df8718da5e06a8a65f622efe1bc199a512f774bc2912a`
- dependencyDigests: `{}`
- passages: brussels-brudalex-2016/p-7ab433abc97668e392cfe5ec (context), brussels-brudalex-2016/p-9c7ce398cca557a3ad03f919 (cited), brussels-brudalex-2016/p-38a13eac793df7410662e636 (cited), brussels-brudalex-2016/p-8d5c30a57414b56fb17ec0c0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-799edebd-327a-4146-a430-7ccc104f5993","kind":"definition","title":"Brudalex art. 1.1, 49° (definition inserted by art. 1.1 of the decree of 24 October 2024, in force from 1 August 2025): 'constructie' (construction) means a building (bouwwerk), engineering structure (kunstwerk), hydraulic work (waterbouwkundig werk) or a road","jurisdiction":"BE-BRU","regulatoryIds":["REG-c7c04735-ee42-4472-93d3-adda0b5d6c4a"],"evidence":[{"id":"e1","sourceId":"brussels-brudalex-2016","passageId":"p-9c7ce398cca557a3ad03f919","quote":"49° \"constructie\": een bouwwerk, kunstwerk, waterbouwkundig werk of een weg;"},{"id":"e2","sourceId":"brussels-brudalex-2016","passageId":"p-38a13eac793df7410662e636","quote":"(5)<BESL 2024-10-24/16, art. 1.1, 006; Inwerkingtreding : 01-08-2025>"}],"actor":{"text":"Anyone applying a Brudalex provision that uses the term 'constructie', in particular the rules on rubble, recycled aggregates and soil.","evidenceIds":["e1"]},"action":{"text":"Reads 'constructie' as a building, engineering structure, hydraulic work or road.","evidenceIds":["e1"]},"timing":[{"text":"Inserted with marker [5 by art. 1.1 of the decree of 24 October 2024, in force from 1 August 2025.","evidenceIds":["e1","e2"]}],"limitations":["LR5 improvement 2026-12-25: split from lk-2c80ae49-f89a-4f71-99ff-42d7eda4b6ef (art. 1.1, 48°-50°), one defined term per record; this record holds 49° ('constructie'). 'Openbare weg' (48°) is lk-80cdabf4-f7fd-468a-80d4-d51bf520a30c and 'partij' (50°) is lk-e17396d5-a6f0-44fa-8238-f3a9174af54b. Quotations re-checked against the archived text.","Archived Justel consolidation of the Brudalex decree of 1 December 2016 (brussels-brudalex-2016, SHA-256 97fb31bc…; header note 'tekstbijwerking tot 13-02-2025'), Dutch text. Its list of amending acts names a later decree of 17 September 2026 (published 30 November 2026) that amends only arts. 3.8.7, 3.8.10, 3.8.11 and 3.8.12. Points 48° to 54° carry marker [5, which the note under art. 1.1 dates (BESL 2024-10-24/16, art. 1.1; in force 1 August 2025). The consolidated text shows no later change to this point, and the later decree of 17 September 2026 in the list does not amend art. 1.1; an amendment not listed in the archived copy would not appear in it.","Context in the archived text: the term is used, among others, in art. 1.1, 52° ('puin': fractions of construction and demolition waste from works on 'constructies'), art. 4.8.1 § 3, 4 (a stabilising or load-bearing function for the construction), art. 4.9.1 § 1, 2° (use in or on the soil that is not part of a construction) and art. 4.9.5 § 3 (soils or aggregates not used under a construction).","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions or exceptions exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-2c80ae49-f89a-4f71-99ff-42d7eda4b6ef","evidenceIds":["e1"],"note":"Atomic successor: art. 1.1, 49° (definition of 'constructie')."}]}
```

## lk-80cdabf4-f7fd-468a-80d4-d51bf520a30c

- inputSha256: `10f44cad9d2ac08f6f66b30a85e0182dec362dfe1d1bcc0e48c97f3bad6706ae`
- dependencyDigests: `{}`
- passages: brussels-brudalex-2016/p-7ab433abc97668e392cfe5ec (context), brussels-brudalex-2016/p-9c7ce398cca557a3ad03f919 (cited), brussels-brudalex-2016/p-38a13eac793df7410662e636 (cited), brussels-brudalex-2016/p-8d5c30a57414b56fb17ec0c0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-80cdabf4-f7fd-468a-80d4-d51bf520a30c","kind":"definition","title":"Brudalex art. 1.1, 48° (definition inserted by art. 1.1 of the decree of 24 October 2024, in force from 1 August 2025): 'openbare weg' (public road) is a road as defined in art. 2, 18° of the ordinance of 3 July 2008 on worksites on the public road","jurisdiction":"BE-BRU","regulatoryIds":["REG-c7c04735-ee42-4472-93d3-adda0b5d6c4a"],"evidence":[{"id":"e1","sourceId":"brussels-brudalex-2016","passageId":"p-9c7ce398cca557a3ad03f919","quote":"[5 48° \"openbare weg\": een weg zoals gedefinieerd in artikel 2, 18° van de ordonnantie van 3 juli 2008 betreffende bouwplaatsen op de openbare weg;"},{"id":"e2","sourceId":"brussels-brudalex-2016","passageId":"p-38a13eac793df7410662e636","quote":"(5)<BESL 2024-10-24/16, art. 1.1, 006; Inwerkingtreding : 01-08-2025>"}],"actor":{"text":"Anyone applying a Brudalex provision that uses the term 'openbare weg'.","evidenceIds":["e1"]},"action":{"text":"Reads 'openbare weg' as a road as defined in art. 2, 18° of the ordinance of 3 July 2008 on worksites on the public road.","evidenceIds":["e1"]},"timing":[{"text":"Inserted with marker [5 by art. 1.1 of the decree of 24 October 2024, in force from 1 August 2025.","evidenceIds":["e1","e2"]}],"limitations":["LR5 improvement 2026-12-25: split from lk-2c80ae49-f89a-4f71-99ff-42d7eda4b6ef (art. 1.1, 48°-50°), one defined term per record; this record holds 48° ('openbare weg'). 'Constructie' (49°) is lk-799edebd-327a-4146-a430-7ccc104f5993 and 'partij' (50°) is lk-e17396d5-a6f0-44fa-8238-f3a9174af54b. Quotations re-checked against the archived text.","Archived Justel consolidation of the Brudalex decree of 1 December 2016 (brussels-brudalex-2016, SHA-256 97fb31bc…; header note 'tekstbijwerking tot 13-02-2025'), Dutch text. Its list of amending acts names a later decree of 17 September 2026 (published 30 November 2026) that amends only arts. 3.8.7, 3.8.10, 3.8.11 and 3.8.12. Points 48° to 54° carry marker [5, which the note under art. 1.1 dates (BESL 2024-10-24/16, art. 1.1; in force 1 August 2025). The consolidated text shows no later change to this point, and the later decree of 17 September 2026 in the list does not amend art. 1.1; an amendment not listed in the archived copy would not appear in it.","The ordinance of 3 July 2008 on worksites on the public road is not archived and was not read, so the content of its art. 2, 18° stays unknown; the archive holds the later Brussels ordinance of 3 May 2018 on worksites on the public road, and whether the reference now has to be read as a reference to that ordinance was not checked.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions or exceptions exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-2c80ae49-f89a-4f71-99ff-42d7eda4b6ef","evidenceIds":["e1"],"note":"Atomic successor: art. 1.1, 48° (definition of 'openbare weg')."}]}
```

## lk-d47c3c61-802b-43e1-b15d-64c72a44be21

- inputSha256: `0fc2cd0fc42acb71671c1ba6ace4a3d4d1b37b134a7588679caa0b639aed5629`
- dependencyDigests: `{}`
- passages: ghent-lez-regulation-2026/p-f8beee6ec9ab61f9a8c635c7 (context), ghent-lez-regulation-2026/p-3bbfd3e14c9f560ae45554c7 (cited), ghent-lez-regulation-2026/p-38f3f0581f323f662a4330c8 (context), ghent-lez-regulation-2026/p-a9661e9ce4d5372a45f7a01f (context), ghent-lez-regulation-2026/p-09474fae78369be42f8722ff (cited), ghent-lez-regulation-2026/p-3dfc1bb7ebb86b24626f77af (cited), ghent-lez-regulation-2026/p-ff75d65b2c46d4343b1809e8 (cited), ghent-lez-regulation-2026/p-960dfd1afa66b9dd98d32923 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d47c3c61-802b-43e1-b15d-64c72a44be21","kind":"deadline","title":"Ghent LEZ regulation art. 4, § 2, a, b 1)-2) and d 1) (version from 27 April 2024): a motor vehicle of a category listed in art. 2 of the Flemish Government decree on low-emission zones of 26 February 2016 (LEZ-besluit) that must register under art. 4 of the LEZ-besluit is registered with the City of Ghent at the latest the calendar day after entering the zone, through the city website or physical counter, with proof that it falls under one of those categories and all relevant supporting documents, free of charge; the duty lapses when the correct technical vehicle data and/or personal data are available through open data, bilateral agreements and/or accords","jurisdiction":"BE-VLG","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"ghent-lez-regulation-2026","passageId":"p-3bbfd3e14c9f560ae45554c7","quote":"LEZ-registratie:\n- de registratie van de nodige voertuiggegevens wanneer de Stad Gent niet automatisch over\ndeze gegevens kan beschikken overeenkomstig artikel 4, §1 van het LEZ-besluit;\n- de registratie bij de stad met het oog op het bekomen van een aanpassing van de\nemissienorm, de categorie of het brandstoftype van het voertuig in de LEZ-databank\novereenkomstig artikel 2, §5 van het LEZ-besluit."},{"id":"e2","sourceId":"ghent-lez-regulation-2026","passageId":"p-3bbfd3e14c9f560ae45554c7","quote":"Deze registratie dient te gebeuren uiterlijk de kalenderdag nadat het voertuig de LEZ heeft betreden."},{"id":"e3","sourceId":"ghent-lez-regulation-2026","passageId":"p-09474fae78369be42f8722ff","quote":"artikel 2 van het LEZ-besluit en die zich in toepassing van artikel 4 van het LEZ-besluit verplicht\nmoeten registreren. Deze verplichting vervalt indien a.d.h.v. open data, bilaterale\novereenkomsten en/of akkoorden de correcte nodige technische voertuiggegevens en/of\npersoonsgegevens beschikbaar zijn."},{"id":"e4","sourceId":"ghent-lez-regulation-2026","passageId":"p-09474fae78369be42f8722ff","quote":"1) De registratie moet ten laatste de kalenderdag na het betreden van de lage-emissiezone\nuitgevoerd zijn."},{"id":"e5","sourceId":"ghent-lez-regulation-2026","passageId":"p-09474fae78369be42f8722ff","quote":"2) De registratie kan gebeuren via de website van Stad Gent of via het fysiek loket. Om een\nmotorvoertuig geldig te kunnen registreren, moet de aanvrager bewijzen dat het betreffende\nmotorvoertuig waarvoor de aanvraag gebeurt onder één of meer van de categorieën van"},{"id":"e6","sourceId":"ghent-lez-regulation-2026","passageId":"p-3dfc1bb7ebb86b24626f77af","quote":"artikel 2 van het LEZ-besluit valt. De aanvrager maakt bij zijn aanvraag alle relevante\n(bewijs)stukken over."},{"id":"e7","sourceId":"ghent-lez-regulation-2026","passageId":"p-ff75d65b2c46d4343b1809e8","quote":"1) De registratie bedoeld in artikel 4, §2, b, 2) van dit reglement is kosteloos."},{"id":"e8","sourceId":"ghent-lez-regulation-2026","passageId":"p-09474fae78369be42f8722ff","quote":"[gewijzigd gemeenteraad december 2023; treedt in werking 27/04/2024]"}],"actor":{"text":"The applicant for a vehicle of a category listed in art. 2 of the LEZ-besluit that must register under its art. 4.","evidenceIds":["e3"]},"action":{"text":"Registers the vehicle data with the City of Ghent through its website or physical counter, proving that the vehicle falls under one of the admitted categories and handing over all relevant supporting documents.","evidenceIds":["e1","e5","e6"]},"conditions":[{"text":"The registration duty lapses when the correct technical vehicle data and/or personal data are available through open data, bilateral agreements and/or accords.","evidenceIds":["e3"]}],"timing":[{"text":"At the latest the calendar day after the vehicle entered the zone; art. 4, § 2, b is marked as amended with effect from 27 April 2024.","evidenceIds":["e2","e4","e8"]}],"quantities":[{"text":"The registration of art. 4, § 2, b, 2) is free of charge.","evidenceIds":["e7"]}],"limitations":["LR5 improvement 2026-12-25: split from lk-59242c86-0f8a-45a3-943b-0dcd0b8ea561 (art. 4, § 2); this record holds the timely registration (art. 4, § 2, a, b 1)-2) and d 1)). Late registration within the defence period against a retribution (art. 4, § 2, b 3) and d 2)) is lk-428bbdb2-2450-442b-aa2f-c5e4789219d9. The second kind of 'LEZ-registratie' in art. 2 is now named in a limitation. Quotations re-checked against the archived text.","Source: City of Ghent, coordinated text of the 'Reglement voor een lage-emissiezone (LEZ) in Gent' (council 23 April 2019, in force 1 January 2020; amendments listed up to the council of 17 December 2025, in force 1 January 2026), PDF archived with SHA-256 9bdd2c43…e0b32d, no version IDs. The amendment of 26 May 2025 enters into force when the Verapaz bridge is taken into use 'zoals bekendgemaakt op de website van de Stad Gent'; that date is not in the copy. Follow-up 10 December 2026: the city's LEZ page (`ghent-lez-page-verapaz`, guidance, quoted in lk-dc6594b5-4e6a-4e1f-af50-79eee058d9bc) says only that the bridge opened in July 2025, so the exact day the amendment took effect stays unknown. Whether a later amendment exists was not verified.","The extracted passage labels ('Art. 2') for the art. 4 text are mechanical PDF navigation errors: the quoted paragraphs belong to art. 4 (Regels) of the regulation, as its own cross-references (art. 4, § 2, b, 3); art. 4, § 3, a) show.","The regulation applies within the framework of the Flemish LEZ decree (LEZ-decreet) of 27 November 2015 and the Flemish Government decree on low-emission zones (LEZ-besluit) of 26 February 2016; arts. 2 and 4 of the LEZ-besluit, not of the decree, define the admitted categories and the registration duty. Those provisions were not read for this proposition.","The art. 2 definition of 'LEZ-registratie' has two indents: registration of the necessary vehicle data when the City of Ghent cannot obtain them automatically under art. 4, § 1 of the LEZ-besluit, and registration with the city to obtain an adjustment of the emission standard, category or fuel type of the vehicle in the LEZ database under art. 2, § 5 of the LEZ-besluit. This record states the registration duty of art. 4, § 2, a (vehicles that must register under art. 4 of the LEZ-besluit); the rules for the adjustment registration are not stated here.","Which vehicles must register (for example vehicles with a foreign number plate) follows from art. 4 of the LEZ-besluit, not from this regulation; not verified here. The validity of a registration (art. 4, § 2, c) is not covered here.","Research only: Flie ships no zone rule and classifies no vehicle (ADR 0035); a company records its own criteria. Not legal advice."],"relationships":[{"type":"SPLIT_FROM","target":"lk-59242c86-0f8a-45a3-943b-0dcd0b8ea561","evidenceIds":["e3","e4","e5"],"note":"Atomic successor: timely LEZ registration (art. 4, § 2, a, b 1)-2) and d 1))."}]}
```

## lk-e17396d5-a6f0-44fa-8238-f3a9174af54b

- inputSha256: `bbab003cfef995caf6c9269786da6e3e3bc3fef292e83e0b47348b4b9f71b1fc`
- dependencyDigests: `{}`
- passages: brussels-brudalex-2016/p-7ab433abc97668e392cfe5ec (context), brussels-brudalex-2016/p-9c7ce398cca557a3ad03f919 (cited), brussels-brudalex-2016/p-38a13eac793df7410662e636 (cited), brussels-brudalex-2016/p-8d5c30a57414b56fb17ec0c0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e17396d5-a6f0-44fa-8238-f3a9174af54b","kind":"definition","title":"Brudalex art. 1.1, 50° (definition inserted by art. 1.1 of the decree of 24 October 2024, in force from 1 August 2025): a 'partij' (batch) is a separated and identifiable quantity of waste, substances or materials of homogeneous environmental quality of at most 5,000 tonnes","jurisdiction":"BE-BRU","regulatoryIds":["REG-c7c04735-ee42-4472-93d3-adda0b5d6c4a"],"evidence":[{"id":"e1","sourceId":"brussels-brudalex-2016","passageId":"p-9c7ce398cca557a3ad03f919","quote":"50° \"partij\": een afgescheiden en identificeerbare hoeveelheid afvalstoffen, stoffen of materialen van homogene milieuhygiënische kwaliteit van maximum 5.000 ton;"},{"id":"e2","sourceId":"brussels-brudalex-2016","passageId":"p-38a13eac793df7410662e636","quote":"(5)<BESL 2024-10-24/16, art. 1.1, 006; Inwerkingtreding : 01-08-2025>"}],"actor":{"text":"Anyone applying a Brudalex provision that uses the term 'partij', in particular the rules on recycled aggregates and soil (title IV, chapters 8 and 9).","evidenceIds":["e1"]},"action":{"text":"Reads 'partij' as a separated and identifiable quantity of waste, substances or materials of homogeneous environmental quality of at most 5,000 tonnes.","evidenceIds":["e1"]},"timing":[{"text":"Inserted with marker [5 by art. 1.1 of the decree of 24 October 2024, in force from 1 August 2025.","evidenceIds":["e1","e2"]}],"quantities":[{"text":"A batch is at most 5,000 tonnes of homogeneous environmental quality.","evidenceIds":["e1"]}],"limitations":["LR5 improvement 2026-12-25: split from lk-2c80ae49-f89a-4f71-99ff-42d7eda4b6ef (art. 1.1, 48°-50°), one defined term per record; this record holds 50° ('partij'). 'Openbare weg' (48°) is lk-80cdabf4-f7fd-468a-80d4-d51bf520a30c and 'constructie' (49°) is lk-799edebd-327a-4146-a430-7ccc104f5993. Quotations re-checked against the archived text.","Archived Justel consolidation of the Brudalex decree of 1 December 2016 (brussels-brudalex-2016, SHA-256 97fb31bc…; header note 'tekstbijwerking tot 13-02-2025'), Dutch text. Its list of amending acts names a later decree of 17 September 2026 (published 30 November 2026) that amends only arts. 3.8.7, 3.8.10, 3.8.11 and 3.8.12. Points 48° to 54° carry marker [5, which the note under art. 1.1 dates (BESL 2024-10-24/16, art. 1.1; in force 1 August 2025). The consolidated text shows no later change to this point, and the later decree of 17 September 2026 in the list does not amend art. 1.1; an amendment not listed in the archived copy would not appear in it.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions or exceptions exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-2c80ae49-f89a-4f71-99ff-42d7eda4b6ef","evidenceIds":["e1"],"note":"Atomic successor: art. 1.1, 50° (definition of 'partij', at most 5,000 tonnes)."}]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### ghent-lez-regulation-2026 p-ff75d65b2c46d4343b1809e8 (cited by lk-0226fd8c-ded8-43fc-ac0d-ff16faecda1c, lk-428bbdb2-2450-442b-aa2f-c5e4789219d9, lk-59242c86-0f8a-45a3-943b-0dcd0b8ea561, lk-5e2de610-1e99-4e6b-9ce9-e69ca39ed22b, lk-d47c3c61-802b-43e1-b15d-64c72a44be21)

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

### ghent-lez-regulation-2026 p-960dfd1afa66b9dd98d32923 (cited by lk-0226fd8c-ded8-43fc-ac0d-ff16faecda1c, lk-428bbdb2-2450-442b-aa2f-c5e4789219d9, lk-59242c86-0f8a-45a3-943b-0dcd0b8ea561, lk-5e2de610-1e99-4e6b-9ce9-e69ca39ed22b, lk-d47c3c61-802b-43e1-b15d-64c72a44be21)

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

### ghent-lez-regulation-2026 p-c09e05cc83d7de450a0261d7 (cited by lk-0226fd8c-ded8-43fc-ac0d-ff16faecda1c, lk-5e2de610-1e99-4e6b-9ce9-e69ca39ed22b)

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

### ghent-lez-regulation-2026 p-6ac1284ad4d8438556e7d510 (context by lk-0226fd8c-ded8-43fc-ac0d-ff16faecda1c, lk-5e2de610-1e99-4e6b-9ce9-e69ca39ed22b)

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

### brussels-brudalex-2016 p-b6a1be1822388dd69201c618 (context by lk-0a8296f4-2a87-4504-8d39-fce2d8dd72e2, lk-13053c65-d842-4bc4-9978-221868590f3e, lk-63333a69-0608-496f-94d4-5ae0e00934e0)

```text
Art. 3.6.1. Bekomen van einde-afvalfase binnen een geklasseerde inrichting
§ 1. De uitbater van een inrichting die de einde-afvalfase heeft bekomen voor een stroom in overeenstemming met artikel 9 § 1 van de ordonnantie afvalstoffen, meldt dit aan het Instituut.
§ 2. De uitbater van een inrichting voor nuttige toepassing van afvalstoffen die de einde-afvalfase wil bekomen voor bepaalde afvalstoffen conform artikel 9. § 3.3° van de ordonnantie afvalstoffen, voldoet aan de vereisten vastgelegd door kader VI van bijlage 9.
§ 3. Het Instituut stelt een lijst ter beschikking op haar website van de inrichtingen die de einde-afvalfase hebben bekomen volgens § 1 en § 2.
```

### brussels-brudalex-2016 p-bcf65fbedcc451d840b1e4ab (cited by lk-0a8296f4-2a87-4504-8d39-fce2d8dd72e2, lk-13053c65-d842-4bc4-9978-221868590f3e, lk-63333a69-0608-496f-94d4-5ae0e00934e0)

```text
Art. 3.6.2. Gebruik van valoriseerbare materialen
§ 1. Het gebruik van valoriseerbare materialen is onderworpen aan een toelating voor de rubriek 178, volgens het besluit van de Brusselse Hoofdstedelijke Regering van 4 maart 1999 tot vaststelling van de lijst van de inrichtingen van klasse IB, 1C, 1D, II en III in uitvoering van artikel 4 van de ordonnantie van 5 juni 1997 betreffende de milieuvergunningen.
§ 2. De valoriseerbare materialen zijn niet langer afvalstoffen op de site waarvoor de toelating vermeld in paragraaf 1 bekomen werd en voor het vervoer naar de site.
§ 3. De aanvraag gebeurt met behulp van het formulier waarvan de inhoud is vastgelegd in bijlage 10.
Het Instituut kan dit formulier aanpassen aan de technische en wetenschappelijke vooruitgang of aan wijzigingen in de Europese regelgeving.
§ 4. De minister kan een lijst opstellen met de stromen afvalstoffen waarvoor de toelating volgens artikel 3.6.2. § 1 niet noodzakelijk is en het Instituut publiceert deze op haar website.
Art. 3_6.2.TOEKOMSTIG_RECHT.
Gebruik van valoriseerbare materialen
§ 1. Het gebruik van valoriseerbare materialen is onderworpen aan een toelating voor de rubriek 178, volgens het besluit van de Brusselse Hoofdstedelijke Regering van 4 maart 1999 tot vaststelling van de lijst van de inrichtingen van klasse IB, 1C, 1D, II en III in uitvoering van artikel 4 van de ordonnantie van 5 juni 1997 betreffende de milieuvergunningen.
§ 2. De valoriseerbare materialen zijn niet langer afvalstoffen op de site waarvoor de toelating vermeld in paragraaf 1 bekomen werd en voor het vervoer naar de site.
§ 3. De aanvraag gebeurt met behulp van het formulier waarvan de inhoud is vastgelegd in bijlage 10.
Het Instituut kan dit formulier aanpassen aan de technische en wetenschappelijke vooruitgang of aan wijzigingen in de Europese regelgeving.
§ 4. De minister kan een lijst opstellen met de stromen afvalstoffen waarvoor de toelating volgens artikel 3.6.2. § 1 niet noodzakelijk is en het Instituut publiceert deze op haar website
[1 Onverminderd het vorige lid, is de toelating zoals bepaald in paragraaf 1 niet nodig voor de volgende stromen:
1. een gerecycleerd granulaat of een grond die voldoet aan de bepalingen van hoofdstuk 8 van titel IV;
2. een grond die of een gerecycleerd granulaat dat voldoet aan de bepalingen van hoofdstuk 9 van titel IV]1.
----------
(1)<BESL 2024-10-24/16, art. 1.16, 006; Inwerkingtreding : 13-08-2027>
Art. 3_6.3.TOEKOMSTIG_RECHT.
[1 § 1. Overeenkomstig artikel 9 van de ordonnantie betreffende afvalstoffen, heeft een einde-afvalfase bereikt:
```

### brussels-brudalex-2016 p-da344e4a8db687faaa2292fa (cited by lk-0a8296f4-2a87-4504-8d39-fce2d8dd72e2, lk-13053c65-d842-4bc4-9978-221868590f3e, lk-63333a69-0608-496f-94d4-5ae0e00934e0)

```text
1. een gerecycleerd granulaat dat aan de verplichtingen van hoofdstuk 8 van titel IV heeft voldaan, met uitzondering van een gerecycleerd granulaat in een tijdelijke toepassing zoals bedoeld in artikel 4.8.1 § 4;
2. een grond die of een gerecycleerd granulaat dat aan de verplichtingen van hoofdstuk 9 van titel IV heeft voldaan.
§ 2. Gerecycleerde granulaten en gronden die niet zijn gebruikt in overeenstemming met het granulaten- of grondbeheerrapport voor de betrokken partij opgesteld door de uitbater van de breker, verliezen de einde-afvalfase.]1
----------
(1)<BESL 2024-10-24/16, art. 1.15, 006; Inwerkingtreding : 13-08-2027>
HOOFDSTUK 7. - Gescheiden inzameling van afvalstoffen andere dan huishoudelijke
```

### brussels-brudalex-2016 p-3e7cb22a324b8c7f6f9c008c (context by lk-0a8296f4-2a87-4504-8d39-fce2d8dd72e2, lk-13053c65-d842-4bc4-9978-221868590f3e)

```text
Art. 3.7.1.§ 1.[1 . Conform artikel 19 van de ordonnantie afvalstoffen sorteert de afvalstoffenhouder van andere dan huishoudelijke afvalstoffen de volgende stromen:
1. afvalstoffen van PMD-verpakkingen zonder inhoud met een maximumvolume van 8 liter: plastic verpakkingen, metalen verpakkingen en drankkartons;
2. afvalstoffen van papier en karton, droog en proper;
3. afvalstoffen van kleurloos en gekleurd verpakkingsglas;
4. bioafval bestaande uit volgende fracties:
a) biologisch afbreekbaar tuin- en parkafval;
b) levensmiddelen- en keukenafval van kantoren, restaurants, groothandel, kantines, cateringfaciliteiten en winkels en vergelijkbare afvalstoffen van de levensmiddelenindustrie;
5. gevaarlijke afvalstoffen;
6. afvalstoffen die selectief ingezameld moeten worden in het kader van de uitgebreide producentenverantwoordelijkheid conform titel II van dit besluit en de afgewerkte voedingsolie en -vetten;
7. textielafvalstoffen;
8. metaalafvalstoffen;
9. houtafvalstoffen;
10. afvalstoffen van harde kunststoffen;
11. afvalstoffen van geëxpandeerd polystyreen;
12. afvalstoffen van plasticfolie andere dan de afvalstoffen bedoeld in punt 1;
13. afvalstoffen van plastic spanbanden;
14. dierlijke bijproducten, andere dan de afvalstoffen bedoeld in punten 4 en 6, volgens de bepalingen van hoofdstuk 5 van titel IV;
15. risicohoudende afvalstoffen van de zorg, volgens de bepalingen van hoofdstuk 7 van titel IV;
16. puin]1.
§ 2. De afvalstoffenhouder sorteert de afvalstoffen opgenomen in hoofdstuk 17 van de lijst van afvalstoffen of vervoert ze of laat ze vervoeren naar een toegelaten verwerkingsinrichting voor uitsortering.
```

### brussels-brudalex-2016 p-ffa04b194e33f2685d9064d1 (context by lk-0a8296f4-2a87-4504-8d39-fce2d8dd72e2)

```text
Art. 4.7.14. [1 Inrichting voor de verwerking door desinfectie
§ 1. De inrichting voor verwerking door desinfectie voldoet minimum aan de volgende vereisten:
1. de reductie van het aantal micro-organismen, gemeten door telling van de levensvatbare aerobe bacterieflora, is gelijk aan of hoger dan 5 log10;
2. het monster omvat geen specifieke bacteriële indicatoren zoals enterobacteriën, Staphylococcus aureus, Pseudomonas aeruginosa, en andere indicator micro-organismes als daartoe aanleiding is;
3. indien de wijziging van het uitzicht van de afvalstoffen wordt veroorzaakt door vermaling, heeft minstens 80 % van het verwerkte afval een granulometrie kleiner dan 30 mm.
§ 2. De inrichting voor de verwerking door desinfectie is uitgerust met middelen voor continue controle van het goede procesverloop. Een alarmsysteem meldt alle onregelmatigheden. In het geval van een onregelmatigheid en/of wanneer het resultaat van de verwerking door desinfectie niet gegarandeerd kan worden, wordt de afvalstoffen verwerkt als risicohoudende afvalstoffen van de zorg.
§ 3. In de inrichting voor de verwerking door desinfectie mogen enkel risicohoudende afvalstoffen van de zorg worden gehanteerd die verpakt zijn conform bijlage 18.
§ 4. De verwerking door desinfectie van risicohoudende afvalstoffen van de zorg vindt plaats binnen een termijn die toelaat dat alle gevaar en hinder voor het leefmilieu en de volksgezondheid vermeden wordt.
§ 5. Er wordt een register van verwerking van risicohoudende afvalstoffen van de zorg bijgehouden. Voor elke cyclus van de verwerking door desinfectie vermeldt het:
1. de registratie van gedetailleerde gegevens betreffende de kritieke parameters voor beheersing van de behandeling;
2. het verslag van de vastgestelde technische problemen en de eventueel uitgevoerde herstellingen.
De gegevens worden geregistreerd voor elke cyclus en bijgehouden op zodanige manier dat de exploitant en de bevoegde overheid de werking van de inrichting kunnen controleren. ]1
----------
(1)<Ingevoegd bij BESL 2022-06-23/14, art. 7, 005; Inwerkingtreding : 29-07-2023>
HOOFDSTUK 8. [1 - Gerecycleerde granulaten]1
----------
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 2, 006; Inwerkingtreding : 01-08-2025>
Afdeling 1. [1 - Algemeen]1
----------
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 2, 006; Inwerkingtreding : 01-08-2025>
```

### brussels-brudalex-2016 p-988c73ae428f0b4152ed934a (cited by lk-0a8296f4-2a87-4504-8d39-fce2d8dd72e2)

```text
Art. 4.8.1. [1 § 1. Dit hoofdstuk is van toepassing op de productie en het gebruik van gerecycleerde granulaten die op duurzame wijze toegepast worden en die:
1. verwerkt worden in een ander materiaal met behulp van een bindmiddel, of;
2. zich niet vermengen met de bodem.
§ 2. De aard van het bindmiddel van de gerecycleerde granulaten die overeenkomstig paragraaf 1, punt 1, worden gebruikt, voorkomt dat de gerecycleerde granulaten zich vermengen met en uitlogen naar de bodem of het grondwater. Het bindmiddel zelf dat wordt gebruikt bij het toepassen van de gerecycleerde granulaten vermengt zich niet met, of loogt niet uit naar de bodem of het grondwater.
§ 3. De gerecycleerde granulaten die overeenkomstig paragraaf 1, punt 2, worden gebruikt, voldoen aan de volgende cumulatieve voorwaarden:
1. ze brengen geen bodem- en grondwaterverontreiniging teweeg in de zin van de ordonnantie bodem;
2. ze komen niet in contact met het afstromend water en het grondwater. De verharding of de afdekking is zo aangebracht dat het water maximaal wegstroomt van het toepassingsgebied;
3. ze zijn duidelijk te onderscheiden van de onderliggende en omringende bodem, zodanig dat ze eenvoudig en afzonderlijk te verwijderen zijn bij het wegvallen van de functie;
4. ze hebben een stabiliserende of dragende functie voor de constructie;
5. ze hebben een functionele toepassing en waarvan de dikte gemotiveerd is in de aanvraag van stedenbouwvergunning, milieuvergunning of, in voorkomend geval, in het typebestek;
6. deze voorwaarden worden vermeld in het typebestek indien aanwezig.
§ 4. Wie beroep wilt doen op een toepassing die niet is opgenomen in paragraaf 2 of 3, dient een schriftelijke aanvraag in bij Leefmilieu Brussel. De aanvraag bevat een gedetailleerde beschrijving van de geplande toepassing van gerecycleerde granulaten en een rechtvaardiging waaruit blijkt dat de toepassing geen bodem- en grondwaterverontreiniging teweegbrengt. Leefmilieu Brussel beschikt over 30 dagen om de aanvraag goed te keuren of te weigeren.
§ 5. Een tijdelijke toepassing van gerecycleerde granulaten op een werf is toegestaan op voorwaarde dat:
1. de gerecycleerde granulaten voldoen aan de voorwaarden van afdeling 4 en 5 van dit hoofdstuk;
2. het gebruik functioneel noodzakelijk is voor het verloop van de werf en duidelijk omschreven is in de aanvraag tot stedenbouwkundige vergunning, milieuvergunning of werftoelating;
3. het gebruik beperkt is tot de duur van de werf en voor maximaal drie jaar. Deze termijn is niet hernieuwbaar;
4. de gerecycleerde granulaten op het einde van de werf, en ten laatste drie jaar na hun plaatsing, volledig verwijderd worden.
§ 6. De gerecycleerde granulaten toegepast volgens de bepalingen van hoofdstuk 9 van titel IV voldoen aan huidig hoofdstuk, met uitzondering van onderafdeling 1 van afdeling 4 en artikelen 4.8.16 en 4.8.17, en aan hoofdstuk 9.
§ 7. Tenzij anders of specifiek bepaald, zijn titels I en III van toepassing.]1
----------
```

### brussels-brudalex-2016 p-88fa75306343117f24b960be (cited by lk-0a8296f4-2a87-4504-8d39-fce2d8dd72e2)

```text
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 2, 006; Inwerkingtreding : 01-08-2025>
Afdeling 2. [1 - Toelatingen voor de productie van gerecycleerde granulaten met behulp van een breker]1
----------
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 2, 006; Inwerkingtreding : 01-08-2025>
```

### brussels-brudalex-2016 p-4af54cb81c573440ef962d58 (context by lk-0a8296f4-2a87-4504-8d39-fce2d8dd72e2)

```text
Art. 4.8.2. [1 § 1. De uitbating van een vaste breker binnen het Brussels Hoofdstedelijk Gewest is onderworpen aan milieuvergunning voor de rubriek 48 van het besluit van de Brusselse Hoofdstedelijke Regering van 4 maart 1999 tot vaststelling van de ingedeelde inrichtingen van klasse IB, IC, ID, II en III in uitvoering van artikel 4 van de ordonnantie van 5 juni 1997 betreffende de milieuvergunningen.
§ 2. Laat zich registreren volgens de voorwaarden van de ordonnantie betreffende de milieuvergunningen en de voorwaarden van artikel 4.8.3, de natuurlijke of rechtspersoon die:
1. een mobiele breker op een bouw- en sloopwerf uitbaat binnen het Brussels Hoofdstedelijk Gewest;
2. een mobiele of vaste breker uitbaat buiten het Brussels Hoofdstedelijk Gewest en die de einde-afvalfase wil bekomen voor gerecycleerde granulaten voor gebruik in het Brussels Hoofdstedelijk Gewest.]1
----------
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 2, 006; Inwerkingtreding : 01-08-2025>
```

### brussels-brudalex-2016 p-7ab433abc97668e392cfe5ec (context by lk-2c80ae49-f89a-4f71-99ff-42d7eda4b6ef, lk-799edebd-327a-4146-a430-7ccc104f5993, lk-80cdabf4-f7fd-468a-80d4-d51bf520a30c, lk-e17396d5-a6f0-44fa-8238-f3a9174af54b)

```text
13° "milieu-informatie": de informatie zoals omschreven door de ordonnantie van 18 maart 2004 inzake toegang tot milieu-informatie;
14° "batterijen en accu's": bron van door rechtstreekse omzetting van chemische energie verkregen elektrische energie, bestaande uit een of meer primaire (niet-oplaadbare) batterijcellen of uit een of meer secundaire (oplaadbare) batterijcellen;
15° "afgedankte batterijen of accu's": elke batterij of accu waarvan de houder zich ontdoet, of voornemens is zich te ontdoen of zich moet ontdoen en die een afvalstof vormt in de zin van de ordonnantie afvalstoffen, ongeacht het gewicht, de vorm, het volume, de samenstelling of het gebruik;
16° "band": elke volle of met lucht gevulde rubberband, met inbegrip van bandages en met uitzondering van fietsbanden;
17° "versleten band": elke band die, zonder voorbereiding voor hergebruik, niet of niet meer kan gebruikt worden voor het doel waarvoor de band oorspronkelijk bestemd was en waarvan de houder zich ontdoet, voornemens is zich te ontdoen of zich moet ontdoen;
18° "elektrische en elektronische apparatuur (EEA)": apparaten die afhankelijk zijn van elektrische stromen of elektromagnetische velden om naar behoren te werken en apparaten voor het opwekken, overbrengen en meten van die stromen en velden en die bedoeld zijn voor gebruik met een spanning van maximaal 1 000 volt bij wisselstroom en 1 500 volt bij gelijkstroom;
19° "afgedankte elektrische en elektronische apparatuur (AEEA)": de elektrische en elektronische apparatuur, met inbegrip van alle onderdelen, sub-eenheden en verbruiksmaterialen die volledig deel uitmaken van het product op het moment dat het wordt afgedankt, waarvan de houder zich ontdoet, voornemens is zich te ontdoen of zich moet ontdoen en die een afvalstof vormt in de zin van de ordonnantie afvalstoffen;
20° "huishoudelijk AEEA": AEEA dat afkomstig is van particuliere huishoudens en AEEA dat afkomstig is van commerciële, industriële, institutionele en andere bronnen en die naar aard en hoeveelheid met die van particuliere huishoudens vergelijkbaar is. Afvalstoffen van EEA die waarschijnlijk zowel door particuliere huishoudens als door andere gebruikers dan particuliere huishoudens worden gebruikt, worden in elk geval als huishoudelijk AEEA aangemerkt; In geval van twijfel over het huishoudelijk of professionele karakter van een apparaat wordt de beslissing ter goedkeuring voorgelegd aan het Instituut;
21° "vennootschappen met sociaal oogmerk": verenigingen zonder winstoogmerk en vennootschappen met sociaal oogmerk, erkend overeenkomstig het besluit van 16 juli 2010 van de Brusselse Hoofdstedelijke Regering betreffende de erkenning en de betoelaging van verenigingen zonder winstoogmerk en van vennootschappen met sociaal oogmerk die bedrijvig zijn in de hergebruik- en recyclingsector in de zin van het besluit.
22° "valoriseerbare materialen" : afvalstoffen die het statuut van afvalstoffen kunnen verliezen in het Brussels Hoofdstedelijk Gewest :
- als ze de einde-afvalfase hebben bereikt in het Vlaams Gewest volgens artikel 36 van het decreet van 23 december 2011 betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen of
- als ze de einde-afvalfase hebben bereikt in het Waals Gewest volgens artikel 4 ter van het decreet van 27 juni 1996 betreffende afvalstoffen of als ze gevaloriseerd kunnen worden volgens de bepalingen van het besluit van de Waalse Regering van 14 juni 2001 waarbij de nuttige toepassing van sommige afvalstoffen bevorderd wordt;
23° "ordonnantie milieuvergunningen": de ordonnantie van 5 juni 1997 betreffende de milieuvergunningen;
24° "ordonnantie afvalstoffen": de ordonnantie van 14 juni 2012 betreffende afvalstoffen;
25° "ordonnantie bodem": de ordonnantie van 5 maart 2009 betreffende het beheer en de sanering van verontreinigde bodems;
26° "wetboek van inspectie": het wetboek van inspectie, preventie, vaststelling en bestraffing van milieumisdrijven, en milieuaansprakelijkheid, zoals ingesteld door de ordonnantie van 8 mei 2014 tot wijziging van de ordonnantie van 25 maart 1999 betreffende de opsporing, de vaststelling, de vervolging en de bestraffing van misdrijven inzake leefmilieu alsook andere wetgevingen inzake milieu, en tot instelling van een Wetboek van inspectie, preventie, vaststelling en bestraffing van milieumisdrijven, en milieuaansprakelijkheid;
27° "Minister": de Minister tot wiens bevoegdheid het leefmilieu behoort.
[3 28° "Verordening (EG) nr. 1013/2006": Verordening (EG) Nr. 1013/2006 van het Europees Parlement en de Raad van 14 juni 2006 betreffende de overbrenging van afvalstoffen;
29° "Verordening (EG) nr. 1069/2009": Verordening (EG) Nr. 1069/2009 van het Europees Parlement en de Raad van 21 oktober 2009 tot vaststelling van gezondheidsvoorschriften inzake niet voor menselijke consumptie bestemde dierlijke bijproducten en afgeleide producten en tot intrekking van Verordening (EG) nr. 1774/2002;
30° "Verordening (EU) nr. 142/2011": Verordening (EU) nr. 142/2011 van de Commissie van 25 februari 2011 tot uitvoering van Verordening (EG) nr. 1069/2009 van het Europees Parlement en de Raad tot vaststelling van gezondheidsvoorschriften inzake niet voor menselijke consumptie bestemde dierlijke bijproducten en afgeleide producten en tot uitvoering van Richtlijn 97/78/EG van de Raad wat betreft bepaalde monsters en producten die vrijgesteld zijn van veterinaire controles aan de grens krachtens die richtlijn;
```

### brussels-brudalex-2016 p-9c7ce398cca557a3ad03f919 (cited by lk-2c80ae49-f89a-4f71-99ff-42d7eda4b6ef, lk-799edebd-327a-4146-a430-7ccc104f5993, lk-80cdabf4-f7fd-468a-80d4-d51bf520a30c, lk-e17396d5-a6f0-44fa-8238-f3a9174af54b)

```text
31° "compostering": een aerobe gecontroleerde afbraak van biodegradeerbare materie, die door het vrijkomen van biologische warmte toelaat om geschikte temperaturen te bekomen voor het ontwikkelen van thermofiele bacteriën;
32° "bijkomend inzamelpunt": inrichting voor het inzamelen van afvalstoffen zoals bedoeld in punt 14 toegevoegd na de tabel van de bijlage van het besluit van de Brusselse Hoofdstedelijke regering van 4 maart 1999 tot vaststelling van de ingedeelde inrichtingen van klasse IB, IC, ID, II en III met toepassing van artikel 4 van de ordonnantie van 5 juni 1997 betreffende de milieuvergunningen;
33° "matras": product bestemd om op te slapen en te rusten, geschikt voor het gebruik door elk persoon voor een lange periode, bestaand uit een sterke hoes, gevuld met kernmaterialen, en dat kan worden geplaatst op een bestaande ondersteunende bedstructuur, inclusief toppers die bovenop de matras worden gelegd;
34° "afgedankte matras": elke matras die onder de definitie van "afvalstof" valt zoals beoogd in artikel 3, 1°, van de ordonnantie afvalstoffen, ongeacht het gewicht, de vorm, het volume, de samenstelling of het gebruik;
35° "kunststof": een materiaal bestaande uit een polymeer zoals bedoeld in artikel 3, punt 5, van Verordening (EG) nr. 1907/2006, waaraan mogelijk additieven of andere stoffen zijn toegevoegd, en dat als een structureel hoofdbestanddeel van eindproducten kan worden gebruikt, met uitzondering van natuurlijke polymeren die niet chemisch zijn gewijzigd;
36° "product voor eenmalig gebruik": een product dat niet werd bedacht, ontworpen of in de handel gebracht om binnen zijn levensduur meerdere cycli te maken door te worden teruggestuurd naar een producent om opnieuw gevuld te worden of opnieuw gebruikt te worden voor het doel waarvoor het gemaakt was;
37° "kunststofproduct voor eenmalig gebruik": een product dat geheel of gedeeltelijk van kunststof is gemaakt en niet werd bedacht, ontworpen of in de handel gebracht om binnen zijn levensduur meerdere cycli te maken door te worden teruggestuurd naar een producent om opnieuw gevuld te worden of opnieuw gebruikt te worden voor het doel waarvoor het gemaakt was;
38° "vistuig": elk voorwerp of onderdeel van een werktuig dat wordt gebruikt in de visserij of de aquacultuur om in zee levende organismen af te zonderen, te vangen of te kweken, of dat op het zeeoppervlak drijft en wordt uitgezet met als doel dergelijke in zee levende organismen aan te trekken, te vangen of te kweken;
39° "vistuigafval": elk vistuig dat valt onder de definitie van "afvalstoffen" in artikel 3, 1°, van de ordonnantie afvalstoffen, met inbegrip van alle afzonderlijke bestanddelen, stoffen of materialen die deel uitmaakten of bevestigd waren aan dergelijk vistuig toen het werd afgedankt, werd achtergelaten of verloren raakte;
40° "vochtige doekjes": alle vooraf bevochtigde doekjes voor persoonlijke hygiëne, en huishoudelijk gebruik;
41° "ballonnen": alle ballonnen, met uitzondering van ballonnen voor industriële of andere professionele toepassingen en die niet op particuliere basis aan consumenten worden verstrekt;
42° "tabaksproducten": producten die geconsumeerd kunnen worden en die, al is het slechts ten dele, bestaan uit tabak, ook indien genetisch gemodificeerd;
43° "peuken": alle afval van tabaksproducten met plastic filters voor eenmalig gebruik en alle afval van plastic filters voor eenmalig gebruik dat op de markt is gebracht als producten die in combinatie met tabaksproducten moeten worden gebruikt;
44° "cateringmateriaal": alles wat gebruikt wordt voor het aanbieden en het nuttigen van etenswaren en drank, met uitsluiting van voorverpakte dranken of etenswaren;
45° "cateringmateriaal voor eenmalig gebruik": cateringmateriaal dat een product voor eenmalig gebruik is;
46° "bereide voedingsmiddelen": voedingsmiddelen die ter plaatse worden klaargemaakt, samengesteld, geschikt, opgewarmd, geregenereerd of ontdooid;
47° "openbare entiteit": elke rechtspersoon die behoort tot één van de categorieën bedoeld in artikel 1.3.1, 4°, van de ordonnantie van 2 mei 2013 houdende het Brussels Wetboek van Lucht, Klimaat en Energiebeheersing, met uitzondering van federale en gemeenschapsoverheden en van Europese en internationale instellingen]3;
[5 48° "openbare weg": een weg zoals gedefinieerd in artikel 2, 18° van de ordonnantie van 3 juli 2008 betreffende bouwplaatsen op de openbare weg;
49° "constructie": een bouwwerk, kunstwerk, waterbouwkundig werk of een weg;
50° "partij": een afgescheiden en identificeerbare hoeveelheid afvalstoffen, stoffen of materialen van homogene milieuhygiënische kwaliteit van maximum 5.000 ton;
```

### brussels-brudalex-2016 p-38a13eac793df7410662e636 (cited by lk-2c80ae49-f89a-4f71-99ff-42d7eda4b6ef, lk-799edebd-327a-4146-a430-7ccc104f5993, lk-80cdabf4-f7fd-468a-80d4-d51bf520a30c, lk-e17396d5-a6f0-44fa-8238-f3a9174af54b)

```text
51° "eindgebruiker": de eigenaar, exploitant of gebruiker van het ontvangende perceel die de opdracht heeft gegeven om het gerecycleerd granulaat of de grond te gebruiken, of bij ontstentenis de aannemer belast met deze werken;
52° "puin": de granulometrische steenachtige en zandige fractie en de bitumineuze fractie van bouw- en sloopafval afkomstig van bouw-, renovatie- of sloopwerken van constructies;
53° "gerecycleerd granulaat": de granulometrische steenachtige en zandige fractie en de bitumineuze fractie afkomstig van de verwerking van puin;
54° "breker": een inrichting of een uitrusting voor de mechanische verwerking van puin tot gerecycleerd granulaat.]5
§ 2. [4 § 2. Onverminderd de definities in dit artikel zijn de definities van
- de ordonnantie milieuvergunningen,
- de ordonnantie afvalstoffen,
- de ordonnantie bodem,
- de Europese verordeningen bedoeld in paragraaf 1
van toepassing op het huidig besluit]4.
----------
(1)<BESL 2019-06-06/23, art. 1, 003; Inwerkingtreding : 15-08-2019>
(2)<ORD 2021-05-06/01, art. 40, 004; Inwerkingtreding : 22-05-2021>
(3)<BESL 2022-06-23/14, art. 1.1, 005; Inwerkingtreding : 08-08-2022>
(4)<BESL 2022-06-23/14, art. 1.2, 005; Inwerkingtreding : 08-08-2022>
(5)<BESL 2024-10-24/16, art. 1.1, 006; Inwerkingtreding : 01-08-2025>
```

### brussels-brudalex-2016 p-8d5c30a57414b56fb17ec0c0 (context by lk-2c80ae49-f89a-4f71-99ff-42d7eda4b6ef, lk-799edebd-327a-4146-a430-7ccc104f5993, lk-80cdabf4-f7fd-468a-80d4-d51bf520a30c, lk-e17396d5-a6f0-44fa-8238-f3a9174af54b)

```text
Art. 1.2.Toepassingsgebied
§ 1. Dit besluit regelt het beheer van afvalstoffen.
§ 2. Dit besluit voorziet in de omzetting van de volgende richtlijnen:
1. richtlijn 2006/66/EG van het Europees Parlement en de Raad van 6 september 2006 inzake batterijen en accu's, alsook afgedankte batterijen en accu's en tot intrekking van richtlijn 91/157/EEG;
2. richtlijn 2000/53/EG van het Europees Parlement en de Raad van 18 september 2000 betreffende afgedankte voertuigen;
3. richtlijn 2012/19/EU van het Europees Parlement en de Raad van 4 juli 2012 betreffende afgedankte elektrische en elektronische apparatuur (AEEA);
4. richtlijn 2008/98/EG van het Europees Parlement en de Raad betreffende afvalstoffen en tot intrekking van een aantal richtlijnen.
[1 5. artikelen 4 en 8 van de richtlijn (EU) 2019/904 van het Europees Parlement en de Raad van 5 juni 2019 betreffende de vermindering van de effecten van bepaalde kunststofproducten op het milieu.
6. artikel 16.2, lid 2, c) van de richtlijn (EU) 2020/2184 van het Europees Parlement en de Raad van 16 december 2020 betreffende de kwaliteit van voor menselijke consumptie bestemd water.]1
----------
(1)<BESL 2022-06-23/14, art. 1.3, 005; Inwerkingtreding : 08-08-2022>
HOOFDSTUK 2. - Traceerbaarheid, register en rapportage
Afdeling 1. [1 Bepalingen betreffende de traceerbaarheid van afvalstoffen en materialen]1
----------
(1)<BESL 2024-10-24/16, art. 1.2, 006; Inwerkingtreding : 01-08-2025>
```

### ghent-lez-regulation-2026 p-3bbfd3e14c9f560ae45554c7 (cited by lk-428bbdb2-2450-442b-aa2f-c5e4789219d9, lk-59242c86-0f8a-45a3-943b-0dcd0b8ea561, lk-d47c3c61-802b-43e1-b15d-64c72a44be21)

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

### ghent-lez-regulation-2026 p-38f3f0581f323f662a4330c8 (cited by lk-428bbdb2-2450-442b-aa2f-c5e4789219d9, lk-59242c86-0f8a-45a3-943b-0dcd0b8ea561, lk-d47c3c61-802b-43e1-b15d-64c72a44be21)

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

### ghent-lez-regulation-2026 p-09474fae78369be42f8722ff (cited by lk-428bbdb2-2450-442b-aa2f-c5e4789219d9, lk-59242c86-0f8a-45a3-943b-0dcd0b8ea561, lk-d47c3c61-802b-43e1-b15d-64c72a44be21)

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

### ghent-lez-regulation-2026 p-3dfc1bb7ebb86b24626f77af (cited by lk-428bbdb2-2450-442b-aa2f-c5e4789219d9, lk-59242c86-0f8a-45a3-943b-0dcd0b8ea561, lk-d47c3c61-802b-43e1-b15d-64c72a44be21)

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

### ghent-lez-regulation-2026 p-a9661e9ce4d5372a45f7a01f (context by lk-428bbdb2-2450-442b-aa2f-c5e4789219d9, lk-59242c86-0f8a-45a3-943b-0dcd0b8ea561, lk-d47c3c61-802b-43e1-b15d-64c72a44be21)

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

### ghent-lez-regulation-2026 p-f8beee6ec9ab61f9a8c635c7 (context by lk-59242c86-0f8a-45a3-943b-0dcd0b8ea561, lk-d47c3c61-802b-43e1-b15d-64c72a44be21)

```text
Artikel 1. Doel
De Stad Gent voert in toepassing van de toepasselijke regelgeving inzake lage-emissiezones, op 1
januari 2020 een lage-emissiezone in op haar grondgebied. De invoering van de lage-emissiezone, de
lokale toelatingsvoorwaarden, de overtredingen en sancties zijn vastgelegd in het gemeentelijk
reglement voor een lage-emissiezone in Gent.
Reglement voor een lage-emissiezone (LEZ) in Gent - pag 1 van 10
```

