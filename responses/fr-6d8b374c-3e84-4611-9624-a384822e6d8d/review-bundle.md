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
  "seconds": 11.3,
  "detail": "run by the remote factory executor at fdd6c3ab006f4c63cf09b4fa808a7b49251b9d9f"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 7.1,
  "detail": "run by the remote factory executor at fdd6c3ab006f4c63cf09b4fa808a7b49251b9d9f"
 }
]
```

## lk-13053c65-d842-4bc4-9978-221868590f3e

- inputSha256: `b6115e433fb6dcf3c0bcfab874e8266c1d8f260b2fd6b7aedc8f353bc8444a81`
- dependencyDigests: `{}`
- passages: brussels-brudalex-2016/p-b6a1be1822388dd69201c618 (context), brussels-brudalex-2016/p-bcf65fbedcc451d840b1e4ab (cited), brussels-brudalex-2016/p-da344e4a8db687faaa2292fa (cited), brussels-brudalex-2016/p-3e7cb22a324b8c7f6f9c008c (context)

```json
{"schemaVersion":"1.1.0","id":"lk-13053c65-d842-4bc4-9978-221868590f3e","kind":"definition","title":"Brudalex art. 3.6.3 and art. 3.6.2 § 4 as amended (future law, inserted by the decree of 24 October 2024 with entry into force on 13 August 2027): a recycled aggregate that meets chapter 8 of title IV (except one in temporary use on a worksite) and a soil or recycled aggregate that meets chapter 9 reach end-of-waste status and need no rubric 178 authorisation for use; recycled aggregates and soils not used in accordance with the aggregates or soil management report drawn up for the batch lose end-of-waste status","jurisdiction":"BE-BRU","regulatoryIds":["REG-c7c04735-ee42-4472-93d3-adda0b5d6c4a"],"evidence":[{"id":"e1","sourceId":"brussels-brudalex-2016","passageId":"p-bcf65fbedcc451d840b1e4ab","quote":"Art. 3_6.3.TOEKOMSTIG_RECHT.\n[1 § 1. Overeenkomstig artikel 9 van de ordonnantie betreffende afvalstoffen, heeft een einde-afvalfase bereikt:"},{"id":"e2","sourceId":"brussels-brudalex-2016","passageId":"p-da344e4a8db687faaa2292fa","quote":"1. een gerecycleerd granulaat dat aan de verplichtingen van hoofdstuk 8 van titel IV heeft voldaan, met uitzondering van een gerecycleerd granulaat in een tijdelijke toepassing zoals bedoeld in artikel 4.8.1 § 4;\n2. een grond die of een gerecycleerd granulaat dat aan de verplichtingen van hoofdstuk 9 van titel IV heeft voldaan."},{"id":"e3","sourceId":"brussels-brudalex-2016","passageId":"p-da344e4a8db687faaa2292fa","quote":"§ 2. Gerecycleerde granulaten en gronden die niet zijn gebruikt in overeenstemming met het granulaten- of grondbeheerrapport voor de betrokken partij opgesteld door de uitbater van de breker, verliezen de einde-afvalfase.]1"},{"id":"e4","sourceId":"brussels-brudalex-2016","passageId":"p-da344e4a8db687faaa2292fa","quote":"(1)<BESL 2024-10-24/16, art. 1.15, 006; Inwerkingtreding : 13-08-2027>"},{"id":"e5","sourceId":"brussels-brudalex-2016","passageId":"p-bcf65fbedcc451d840b1e4ab","quote":"[1 Onverminderd het vorige lid, is de toelating zoals bepaald in paragraaf 1 niet nodig voor de volgende stromen:\n1. een gerecycleerd granulaat of een grond die voldoet aan de bepalingen van hoofdstuk 8 van titel IV;\n2. een grond die of een gerecycleerd granulaat dat voldoet aan de bepalingen van hoofdstuk 9 van titel IV]1.\n----------\n(1)<BESL 2024-10-24/16, art. 1.16, 006; Inwerkingtreding : 13-08-2027>"}],"actor":{"text":"Producers, carriers and users of recycled aggregates and excavated soil in the Brussels-Capital Region (crusher operators, earthworks and demolition contractors, clients).","evidenceIds":["e2"]},"action":{"text":"Treat recycled aggregates meeting chapter 8 and soils or aggregates meeting chapter 9 of title IV as no longer waste, without a rubric 178 authorisation for their use, as long as they are used as the batch's management report says.","evidenceIds":["e1","e2","e5"]},"exceptions":[{"text":"Recycled aggregates in temporary use on a worksite (referred to as art. 4.8.1 § 4) do not reach end-of-waste status.","evidenceIds":["e2"]},{"text":"Aggregates and soils not used in accordance with the aggregates or soil management report of the batch, drawn up by the crusher operator, lose end-of-waste status.","evidenceIds":["e3"]}],"timing":[{"text":"Both provisions are marked TOEKOMSTIG_RECHT (future law), in force from 13 August 2027.","evidenceIds":["e1","e4","e5"]}],"limitations":["Archived Justel consolidation of the Brudalex decree of 1 December 2016 (SHA-256 97fb31bc…; text updated to 13 February 2025 per its header), Dutch text. Future law: arts. 3.6.2 (amended) and 3.6.3 enter into force on 13 August 2027 and do not apply on 9 December 2026; until then the current art. 3.6.2 (rubric 178 authorisation for 'valoriseerbare materialen', same passage p-bcf65fbedcc451d840b1e4ab) applies.","Art. 3.6.3 § 1 refers to temporary use in 'artikel 4.8.1 § 4', but in the archived art. 4.8.1 temporary worksite use is § 5 and § 4 concerns other applications on request; the cross-reference may follow an earlier numbering.","Art. 9 of the waste ordinance of 14 June 2012 is archived (brussels-waste-ordinance-2012) and is not quoted here: it sets the general end-of-waste conditions (specific purpose, market or demand, technical requirements and product law, no overall adverse effect). Rubric 178 of the classification list (use of recoverable materials, class 1D, added by Brudalex art. 5.1 § 2) is in the same archived decree; the consolidated list was not read. Amended art. 3.6.2 § 4 exempts under its point 1 'a recycled aggregate or a soil' meeting chapter 8, although chapter 8 deals with recycled aggregates only.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from brussels-brudalex-2016 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## lk-2c80ae49-f89a-4f71-99ff-42d7eda4b6ef

- inputSha256: `19672f2426c7cd422bcfeda56ecdfe1f9fa2b4e1218b3e30d07939b85f540ba3`
- dependencyDigests: `{}`
- passages: brussels-brudalex-2016/p-7ab433abc97668e392cfe5ec (context), brussels-brudalex-2016/p-9c7ce398cca557a3ad03f919 (cited), brussels-brudalex-2016/p-38a13eac793df7410662e636 (cited), brussels-brudalex-2016/p-8d5c30a57414b56fb17ec0c0 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-2c80ae49-f89a-4f71-99ff-42d7eda4b6ef","kind":"definition","title":"Brudalex art. 1.1, 48°-50° (definitions): 'public road' is a road as defined in art. 2, 18° of the ordinance of 3 July 2008 on worksites on the public road; 'construction' (constructie) means a building, engineering structure, hydraulic work or road; a 'batch' (partij) is a separated and identifiable quantity of waste, substances or materials of homogeneous environmental quality of at most 5,000 tonnes","jurisdiction":"BE-BRU","regulatoryIds":["REG-c7c04735-ee42-4472-93d3-adda0b5d6c4a"],"evidence":[{"id":"e1","sourceId":"brussels-brudalex-2016","passageId":"p-9c7ce398cca557a3ad03f919","quote":"[5 48° \"openbare weg\": een weg zoals gedefinieerd in artikel 2, 18° van de ordonnantie van 3 juli 2008 betreffende bouwplaatsen op de openbare weg;"},{"id":"e2","sourceId":"brussels-brudalex-2016","passageId":"p-9c7ce398cca557a3ad03f919","quote":"49° \"constructie\": een bouwwerk, kunstwerk, waterbouwkundig werk of een weg;"},{"id":"e3","sourceId":"brussels-brudalex-2016","passageId":"p-9c7ce398cca557a3ad03f919","quote":"50° \"partij\": een afgescheiden en identificeerbare hoeveelheid afvalstoffen, stoffen of materialen van homogene milieuhygiënische kwaliteit van maximum 5.000 ton;"},{"id":"e4","sourceId":"brussels-brudalex-2016","passageId":"p-38a13eac793df7410662e636","quote":"(5)<BESL 2024-10-24/16, art. 1.1, 006; Inwerkingtreding : 01-08-2025>"}],"actor":{"text":"Anyone applying Brudalex, in particular the rules on recycled aggregates and excavated soil (title IV, chapters 8 and 9).","evidenceIds":["e3"]},"action":{"text":"Reads 'public road', 'construction' and 'batch' with these meanings.","evidenceIds":["e1","e2","e3"]},"timing":[{"text":"Points 48° to 54° were inserted by the decree of 24 October 2024, art. 1.1, in force on 1 August 2025.","evidenceIds":["e4"]}],"quantities":[{"text":"A batch is at most 5,000 tonnes of homogeneous environmental quality.","evidenceIds":["e3"]}],"limitations":["Archived Justel consolidation of the Brudalex decree of 1 December 2016 (SHA-256 97fb31bc…; text updated to 13 February 2025 per its header), Dutch text. Points 48°-54° carry marker [5, which the note under art. 1.1 dates (decree of 24 October 2024, in force 1 August 2025). Points 51° to 54° in the next passage (p-38a13eac793df7410662e636) define 'end user', 'rubble', 'recycled aggregate' and 'crusher'; they are not covered here. Whether in force on 9 December 2026 was not verified.","The ordinance of 3 July 2008 on worksites on the public road is not archived and was not read; the archive holds the later Brussels ordinance of 3 May 2018 on worksites on the public road, and whether the reference now has to be read as a reference to that ordinance was not checked.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from brussels-brudalex-2016 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## lk-424a1d22-cd37-4249-bc75-9a5a863f8d3f

- inputSha256: `4fc28cb50f275df0bc910231b269009d1bdbb3a3f769c28b0ba0e96bf1c98c23`
- dependencyDigests: `{}`
- passages: brussels-brudalex-2016/p-9479798557988f5e681afbaa (context), brussels-brudalex-2016/p-96bfe3910bfccad5f3425b61 (cited), brussels-brudalex-2016/p-196625405a71e5e6ddee906f (context)

```json
{"schemaVersion":"1.1.0","id":"lk-424a1d22-cd37-4249-bc75-9a5a863f8d3f","kind":"prohibition","title":"Brudalex art. 4.8.8 (future law from 13 August 2027, use of recycled aggregates): using recycled aggregates in a 'special zone' as defined in annex 3 of the Brussels decree of 29 March 2018 on intervention and remediation standards is prohibited, and the thickness of the applied layer is limited to what is strictly necessary for the construction project","jurisdiction":"BE-BRU","regulatoryIds":["REG-c7c04735-ee42-4472-93d3-adda0b5d6c4a"],"evidence":[{"id":"e1","sourceId":"brussels-brudalex-2016","passageId":"p-96bfe3910bfccad5f3425b61","quote":"Art. 4.8.8.TOEKOMSTIG_RECHT.\n[1 Gebruik\n§ 1. Het gebruik van gerecycleerde granulaten in een \"Bijzondere zone\", zoals bepaald in bijlage 3 van het besluit van de Brusselse Hoofdstedelijke Regering van 29 maart 2018 tot vaststelling van de interventienormen en saneringsnormen, is verboden."},{"id":"e2","sourceId":"brussels-brudalex-2016","passageId":"p-96bfe3910bfccad5f3425b61","quote":"§ 2. De dikte van de aangebrachte laag van gerecycleerde granulaten is beperkt tot het strikt noodzakelijke in het kader van het bouwproject.]1"},{"id":"e3","sourceId":"brussels-brudalex-2016","passageId":"p-96bfe3910bfccad5f3425b61","quote":"(1)<Ingevoegd bij BESL 2024-10-24/16, art. 2, 006; Inwerkingtreding : 13-08-2027>"}],"actor":{"text":"User of recycled aggregates under chapter 8 in the Brussels-Capital Region (contractor, client, designer).","evidenceIds":["e1"]},"action":{"text":"Does not use recycled aggregates in a special zone and limits the layer thickness to what the construction project strictly needs.","evidenceIds":["e1","e2"]},"timing":[{"text":"Future law (TOEKOMSTIG_RECHT), in force from 13 August 2027.","evidenceIds":["e1","e3"]}],"limitations":["Archived Justel consolidation of the Brudalex decree of 1 December 2016 (SHA-256 97fb31bc…; text updated to 13 February 2025 per its header), Dutch text. Future law: applies from 13 August 2027, not on 9 December 2026. Annex 3 of the decree of 29 March 2018 (which parcels are a 'special zone') was not read.","For aggregates used in or on the soil, art. 4.9.5 § 2 (in force since 1 August 2025) sets a similar special-zone ban and thickness limit (separate proposition).","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from brussels-brudalex-2016 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## lk-59242c86-0f8a-45a3-943b-0dcd0b8ea561

- inputSha256: `b33747bb013a8344e91bf76bc50331b91da7b6ea9c6f9fa2e4b3f5207cc6c4d5`
- dependencyDigests: `{}`
- passages: ghent-lez-regulation-2026/p-f8beee6ec9ab61f9a8c635c7 (context), ghent-lez-regulation-2026/p-3bbfd3e14c9f560ae45554c7 (cited), ghent-lez-regulation-2026/p-38f3f0581f323f662a4330c8 (context), ghent-lez-regulation-2026/p-a9661e9ce4d5372a45f7a01f (context), ghent-lez-regulation-2026/p-09474fae78369be42f8722ff (cited), ghent-lez-regulation-2026/p-3dfc1bb7ebb86b24626f77af (cited), ghent-lez-regulation-2026/p-ff75d65b2c46d4343b1809e8 (cited), ghent-lez-regulation-2026/p-960dfd1afa66b9dd98d32923 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-59242c86-0f8a-45a3-943b-0dcd0b8ea561","kind":"deadline","title":"Ghent LEZ regulation art. 4, § 2 (version from 27 April 2024): a vehicle of a category admitted under art. 2 of the Flemish Government decree on low-emission zones of 26 February 2016 (LEZ-besluit) that must register under its art. 4 is registered, free of charge, through the city website or counter at the latest the calendar day after entering the zone, with proof of its category; the duty lapses when the data are available through open data or agreements; a late registration is possible within the 30-calendar-day defence period after notice of the administrative fine, against a retribution","jurisdiction":"BE-VLG","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"ghent-lez-regulation-2026","passageId":"p-3bbfd3e14c9f560ae45554c7","quote":"- de registratie van de nodige voertuiggegevens wanneer de Stad Gent niet automatisch over\ndeze gegevens kan beschikken overeenkomstig artikel 4, §1 van het LEZ-besluit;"},{"id":"e2","sourceId":"ghent-lez-regulation-2026","passageId":"p-3bbfd3e14c9f560ae45554c7","quote":"Deze registratie dient te gebeuren uiterlijk de kalenderdag nadat het voertuig de LEZ heeft betreden."},{"id":"e3","sourceId":"ghent-lez-regulation-2026","passageId":"p-09474fae78369be42f8722ff","quote":"artikel 2 van het LEZ-besluit en die zich in toepassing van artikel 4 van het LEZ-besluit verplicht\nmoeten registreren. Deze verplichting vervalt indien a.d.h.v. open data, bilaterale\novereenkomsten en/of akkoorden de correcte nodige technische voertuiggegevens en/of\npersoonsgegevens beschikbaar zijn."},{"id":"e4","sourceId":"ghent-lez-regulation-2026","passageId":"p-09474fae78369be42f8722ff","quote":"1) De registratie moet ten laatste de kalenderdag na het betreden van de lage-emissiezone\nuitgevoerd zijn."},{"id":"e5","sourceId":"ghent-lez-regulation-2026","passageId":"p-09474fae78369be42f8722ff","quote":"2) De registratie kan gebeuren via de website van Stad Gent of via het fysiek loket. Om een\nmotorvoertuig geldig te kunnen registreren, moet de aanvrager bewijzen dat het betreffende\nmotorvoertuig waarvoor de aanvraag gebeurt onder één of meer van de categorieën van"},{"id":"e6","sourceId":"ghent-lez-regulation-2026","passageId":"p-3dfc1bb7ebb86b24626f77af","quote":"artikel 2 van het LEZ-besluit valt. De aanvrager maakt bij zijn aanvraag alle relevante\n(bewijs)stukken over."},{"id":"e7","sourceId":"ghent-lez-regulation-2026","passageId":"p-3dfc1bb7ebb86b24626f77af","quote":"3) Een laattijdige registratie, zoals voorzien in artikel 2, §5 en artikel 4, §2 van het LEZ-\nbesluit, moet ten laatste binnen de geldende verweertermijn van 30 kalenderdagen na de\nkennisgeving van de administratieve geldboete bedoeld in artikel 6, §3 van dit reglement\nuitgevoerd zijn. Een laattijdige registratie is onderworpen aan de betaling van een\nretributie overeenkomstig de bepalingen van het ‘Retributiereglement voor een lage-\nemissiezone’. De registratie kan gebeuren via een specifiek hiervoor voorzien e-loket of\nhet fysieke loket."},{"id":"e8","sourceId":"ghent-lez-regulation-2026","passageId":"p-ff75d65b2c46d4343b1809e8","quote":"1) De registratie bedoeld in artikel 4, §2, b, 2) van dit reglement is kosteloos."},{"id":"e9","sourceId":"ghent-lez-regulation-2026","passageId":"p-09474fae78369be42f8722ff","quote":"[gewijzigd gemeenteraad december 2023; treedt in werking 27/04/2024]"}],"actor":{"text":"The applicant for a vehicle of a category listed in art. 2 of the Flemish Government decree on low-emission zones of 26 February 2016 (LEZ-besluit) that must register under its art. 4.","evidenceIds":["e3"]},"action":{"text":"Registers the vehicle data with the City of Ghent through its website or physical counter, proving that the vehicle falls under one of the admitted categories and handing over all relevant supporting documents.","evidenceIds":["e1","e5","e6"]},"conditions":[{"text":"The registration duty lapses when the correct technical vehicle data and/or personal data are available through open data, bilateral agreements and/or accords.","evidenceIds":["e3"]}],"timing":[{"text":"At the latest the calendar day after the vehicle entered the zone.","evidenceIds":["e2","e4"]},{"text":"Late registration (under art. 2, § 5 and art. 4, § 2 of the LEZ-besluit) at the latest within the applicable defence period of 30 calendar days after notice of the administrative fine of art. 6, § 3, through a dedicated e-counter or the physical counter; this paragraph is marked as amended with effect from 27 April 2024.","evidenceIds":["e7","e9"]}],"quantities":[{"text":"The timely registration is free of charge; a late registration is subject to a retribution under the LEZ retribution regulation.","evidenceIds":["e8","e7"]}],"limitations":["Source: City of Ghent, coordinated text of the 'Reglement voor een lage-emissiezone (LEZ) in Gent' (council 23 April 2019, in force 1 January 2020; amendments listed up to the council of 17 December 2025, in force 1 January 2026), PDF archived with SHA-256 9bdd2c43…e0b32d, no version IDs. The amendment of 26 May 2025 enters into force when the Verapaz bridge is taken into use 'zoals bekendgemaakt op de website van de Stad Gent'; that date is not in the copy. Follow-up 10 December 2026: the city's LEZ page (`ghent-lez-page-verapaz`, guidance, quoted in lk-dc6594b5-4e6a-4e1f-af50-79eee058d9bc) says only that the bridge opened in July 2025, so the exact day the amendment took effect stays unknown. Whether a later amendment exists was not verified.","The extracted passage labels ('Art. 2') for the art. 4 text are mechanical PDF navigation errors: the quoted paragraphs belong to art. 4 (Regels) of the regulation, as its own cross-references (art. 4, § 2, b, 3); art. 4, § 3, a) show.","The regulation applies within the framework of the Flemish LEZ decree (LEZ-decreet) of 27 November 2015 and the Flemish Government decree on low-emission zones (LEZ-besluit) of 26 February 2016; arts. 2 and 4 of the LEZ-besluit, not of the decree, define the admitted categories and the registration duty. Those provisions were not read for this proposition.","Which vehicles must register (for example vehicles with a foreign number plate) follows from art. 4 of the LEZ-besluit, not from this regulation; not verified here. The late-registration retribution amount is in the separate price regulation (`ghent-lez-price-regulation-2025-12-17`), not quoted here.","Research only: Flie ships no zone rule and classifies no vehicle (ADR 0035); a company records its own criteria. Not legal advice."]}
```

## lk-5e2de610-1e99-4e6b-9ce9-e69ca39ed22b

- inputSha256: `ea50ac0bd6bba8507f2ede0b41941633d3e31ab59a4700df8f3dc63ec08bcfa7`
- dependencyDigests: `{}`
- passages: ghent-lez-regulation-2026/p-ff75d65b2c46d4343b1809e8 (context), ghent-lez-regulation-2026/p-960dfd1afa66b9dd98d32923 (cited), ghent-lez-regulation-2026/p-c09e05cc83d7de450a0261d7 (cited), ghent-lez-regulation-2026/p-6ac1284ad4d8438556e7d510 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-5e2de610-1e99-4e6b-9ce9-e69ca39ed22b","kind":"deadline","title":"Ghent LEZ regulation art. 4, § 3, b: a LEZ permit is applied for through the city website or counter at the earliest 4 months before and at the latest the calendar day after entering the zone, with proof of the eligible category and the fee paid on application; the city decides within 14 calendar days after receiving payment; incomplete or wrong applications are refused and the fee refunded within 30 calendar days after the bank details are received; entering before formal approval is at one's own risk","jurisdiction":"BE-VLG","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"ghent-lez-regulation-2026","passageId":"p-960dfd1afa66b9dd98d32923","quote":"1) De LEZ-toelating kan ten vroegste 4 maanden vóór het betreden van de lage-emissiezone\nen uiterlijk de kalenderdag na het betreden van de lage-emissiezone aangevraagd worden."},{"id":"e2","sourceId":"ghent-lez-regulation-2026","passageId":"p-960dfd1afa66b9dd98d32923","quote":"2) De aanvraag kan gebeuren via de website van Stad Gent of via het fysiek loket. Om op\ngeldige wijze een LEZ-toelating aan te vragen, moet:\n(a) de aanvrager bewijzen dat het betreffende motorvoertuig waarvoor de aanvraag gebeurt\nonder één van de categorieën van artikel 4, §3, a van dit reglement valt. De aanvrager voegt\nbij zijn aanvraag alle dan nodige, relevante bewijsstukken toe.\n(b) de vergoeding bedoeld in het ‘Retributiereglement voor een lage-emissiezone in Gent’\nbetaald zijn bij aanvraag."},{"id":"e3","sourceId":"ghent-lez-regulation-2026","passageId":"p-960dfd1afa66b9dd98d32923","quote":"3) De aanvraag van een LEZ-toelating zal pas in behandeling worden genomen vanaf het"},{"id":"e4","sourceId":"ghent-lez-regulation-2026","passageId":"p-c09e05cc83d7de450a0261d7","quote":"moment dat de voormelde vergoeding ontvangen werd. Na ontvangst van de betaling zal\nde Stad Gent binnen een termijn van 14 kalenderdagen aan de aanvrager meedelen of de\nLEZ-toelating goedgekeurd dan wel afgekeurd werd."},{"id":"e5","sourceId":"ghent-lez-regulation-2026","passageId":"p-c09e05cc83d7de450a0261d7","quote":"4) Onvolledige en foutieve aanvragen worden afgewezen. De reeds betaalde vergoeding\nwordt binnen de 30 kalenderdagen na ontvangst van de relevante rekeninggegevens\nterugbetaald aan de persoon die de betaling verricht heeft."},{"id":"e6","sourceId":"ghent-lez-regulation-2026","passageId":"p-c09e05cc83d7de450a0261d7","quote":"5) Het betreden van de lage-emissiezone alvorens het formeel bekomen van de LEZ-toelating\ngebeurt op eigen risico."}],"actor":{"text":"The applicant for a LEZ permit.","evidenceIds":["e2"]},"action":{"text":"Applies through the city website or physical counter, proves that the vehicle falls under a category of art. 4, § 3, a, adds the necessary supporting documents and pays the fee on application.","evidenceIds":["e2"]},"conditions":[{"text":"The application is processed only once the fee has been received; incomplete and wrong applications are refused and the paid fee is refunded.","evidenceIds":["e3","e4","e5"]}],"exceptions":[{"text":"Entering the zone before formally obtaining the permit is at one's own risk ('op eigen risico'; the text names no person).","evidenceIds":["e6"]}],"timing":[{"text":"Application at the earliest 4 months before and at the latest the calendar day after entering the zone; decision communicated within 14 calendar days after receipt of payment; refund within 30 calendar days after the relevant bank details are received.","evidenceIds":["e1","e4","e5"]}],"limitations":["Source: City of Ghent, coordinated text of the 'Reglement voor een lage-emissiezone (LEZ) in Gent' (council 23 April 2019, in force 1 January 2020; amendments listed up to the council of 17 December 2025, in force 1 January 2026), PDF archived with SHA-256 9bdd2c43…e0b32d, no version IDs. The amendment of 26 May 2025 enters into force when the Verapaz bridge is taken into use 'zoals bekendgemaakt op de website van de Stad Gent'; that date is not in the copy. Follow-up 10 December 2026: the city's LEZ page (`ghent-lez-page-verapaz`, guidance, quoted in lk-dc6594b5-4e6a-4e1f-af50-79eee058d9bc) says only that the bridge opened in July 2025, so the exact day the amendment took effect stays unknown. Whether a later amendment exists was not verified.","The extracted passage labels ('Art. 2') for the art. 4 text are mechanical PDF navigation errors: the quoted paragraphs belong to art. 4 (Regels) of the regulation, as its own cross-references (art. 4, § 2, b, 3); art. 4, § 3, a) show.","The regulation applies within the framework of the Flemish LEZ decree (LEZ-decreet) of 27 November 2015 and the Flemish Government decree on low-emission zones (LEZ-besluit) of 26 February 2016; arts. 2 and 4 of the LEZ-besluit, not of the decree, define the admitted categories and the registration duty. Those provisions were not read for this proposition.","Fee amounts are in the LEZ retribution regulation (`ghent-lez-price-regulation-2025-12-17`), not quoted here.","Research only: Flie ships no zone rule and classifies no vehicle (ADR 0035); a company records its own criteria. Not legal advice."]}
```

## lk-a9e81582-7d38-498e-83f4-49d23330be89

- inputSha256: `d39e8d980dc0b561d53338b162d5763dcebab8b9fd7f122c2fdb5cfc583109f4`
- dependencyDigests: `{}`
- passages: ghent-lez-regulation-2026/p-960dfd1afa66b9dd98d32923 (context), ghent-lez-regulation-2026/p-c09e05cc83d7de450a0261d7 (cited), ghent-lez-regulation-2026/p-6ac1284ad4d8438556e7d510 (cited), ghent-lez-regulation-2026/p-19493dac4206f7a233a5b8ee (context)

```json
{"schemaVersion":"1.1.0","id":"lk-a9e81582-7d38-498e-83f4-49d23330be89","kind":"obligation","title":"Ghent LEZ regulation art. 4, § 3, c: a LEZ permit is definitive only on the city's express written approval, which states its start and end dates, never beyond the vehicle's eligibility; it is issued for a week, a month, four months or a year depending on the vehicle category; it is transferable only to a new plate of the same vehicle after plate theft or compulsory replacement, or to a co-resident on the holder's death; vehicle changes are reported in writing within 30 calendar days and the permit is withdrawn without refund if the conditions are no longer met","jurisdiction":"BE-VLG","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"ghent-lez-regulation-2026","passageId":"p-c09e05cc83d7de450a0261d7","quote":"1) De LEZ-toelating is pas definitief vanaf de uitdrukkelijke goedkeuring (schriftelijk) ervan\ndoor de Stad Gent. De ingangs- en einddatum van de LEZ-toelating worden vermeld in die\ndefinitieve goedkeuring. De geldigheidsduur van de LEZ-toelating kan echter nooit langer\nzijn dan de periode waarbinnen het motorvoertuig in aanmerking komt voor een LEZ-\ntoelating zoals vermeld in artikel 4, §3 van dit reglement."},{"id":"e2","sourceId":"ghent-lez-regulation-2026","passageId":"p-c09e05cc83d7de450a0261d7","quote":"2) Een LEZ-toelating kan in functie van de voertuigcategorie afgeleverd worden met een\ngeldigheidsduur van een week, een maand, vier maanden of een jaar."},{"id":"e3","sourceId":"ghent-lez-regulation-2026","passageId":"p-c09e05cc83d7de450a0261d7","quote":"3) De verleende LEZ-toelating is enkel in de volgende gevallen overdraagbaar:\n(a) Bij diefstal van de nummerplaat of verplichte vervanging van de nummerplaat is voor\nhetzelfde voertuig bij dezelfde kentekenhouder een overdracht van de betaalde\ntoelating mogelijk naar de nieuwe nummerplaat mits de vraag wordt gesteld aan de"},{"id":"e4","sourceId":"ghent-lez-regulation-2026","passageId":"p-6ac1284ad4d8438556e7d510","quote":"verlener van de toelating, mits staving van de verplichte vervanging van de\nnummerplaat of het attest van aangifte bij de politie van de diefstal.\n(b) Bij overlijden van de kentekenhouder is een overdracht van de betaalde toelating naar\neen persoon woonachtig op hetzelfde domicilieadres van de overleden kentekenhouder\nmogelijk, dit voor hetzelfde voertuig mits het voorleggen van de nodige\nstavingsstukken."},{"id":"e5","sourceId":"ghent-lez-regulation-2026","passageId":"p-6ac1284ad4d8438556e7d510","quote":"5) Elke mogelijke wijziging met betrekking tot het voertuig moet door de titularis van de\nnummerplaat of de aanvrager binnen de 30 kalenderdagen na het vervallen of wijzigen van\nde desbetreffende informatie aan de Stad Gent schriftelijk (bij voorkeur via e-mail) worden\ngemeld. Indien vastgesteld wordt dat niet meer aan de toelatingsvoorwaarden voldaan is,\nwordt de LEZ-toelating ingetrokken zonder terugbetaling."},{"id":"e6","sourceId":"ghent-lez-regulation-2026","passageId":"p-6ac1284ad4d8438556e7d510","quote":"4) De verleende LEZ-toelating komt enkel in aanmerking voor terugbetaling in de gevallen\nbepaald in het ‘Retributiereglement voor een lage-emissiezone in Gent’."}],"actor":{"text":"The holder of the number plate or the applicant of a LEZ permit.","evidenceIds":["e5"]},"action":{"text":"Reports every change concerning the vehicle to the City of Ghent in writing (preferably by e-mail).","evidenceIds":["e5"]},"conditions":[{"text":"The permit is definitive only from the city's express written approval, which states the start and end date; its validity can never exceed the period in which the vehicle is eligible.","evidenceIds":["e1"]}],"exceptions":[{"text":"Transfer only (a) to the new plate of the same vehicle and same registration holder after theft or compulsory replacement of the plate, on request with proof, or (b) on the registration holder's death, to a person living at the same domicile, for the same vehicle, with supporting documents.","evidenceIds":["e3","e4"]},{"text":"Refunds only in the cases set by the LEZ retribution regulation; withdrawal without refund when the conditions are no longer met.","evidenceIds":["e6","e5"]}],"timing":[{"text":"Changes reported within 30 calendar days after the information lapses or changes.","evidenceIds":["e5"]}],"quantities":[{"text":"Validity of one week, one month, four months or one year depending on the vehicle category.","evidenceIds":["e2"]}],"limitations":["Source: City of Ghent, coordinated text of the 'Reglement voor een lage-emissiezone (LEZ) in Gent' (council 23 April 2019, in force 1 January 2020; amendments listed up to the council of 17 December 2025, in force 1 January 2026), PDF archived with SHA-256 9bdd2c43…e0b32d, no version IDs. The amendment of 26 May 2025 enters into force when the Verapaz bridge is taken into use 'zoals bekendgemaakt op de website van de Stad Gent'; that date is not in the copy. Follow-up 10 December 2026: the city's LEZ page (`ghent-lez-page-verapaz`, guidance, quoted in lk-dc6594b5-4e6a-4e1f-af50-79eee058d9bc) says only that the bridge opened in July 2025, so the exact day the amendment took effect stays unknown. Whether a later amendment exists was not verified.","The extracted passage labels ('Art. 2') for the art. 4 text are mechanical PDF navigation errors: the quoted paragraphs belong to art. 4 (Regels) of the regulation, as its own cross-references (art. 4, § 2, b, 3); art. 4, § 3, a) show.","The regulation applies within the framework of the Flemish LEZ decree of 27 November 2015 and the Flemish government decree of 26 February 2016 (arts. 2 and 4 of that decree define the admitted categories and the registration duty); those provisions were not read for this proposition.","Refund cases are set in the LEZ retribution regulation, not read here. Art. 7 makes the transfer rules apply also to files submitted before they took effect.","Research only: Flie ships no zone rule and classifies no vehicle (ADR 0035); a company records its own criteria. Not legal advice."]}
```

## lk-af2562de-94e3-4296-9389-7013a199709a

- inputSha256: `840c4bff05bea3220bc19d0904c3d5d0a97a9f55e4493e05284524aef9982a3b`
- dependencyDigests: `{}`
- passages: brussels-brudalex-2016/p-e9c3a053333f978c381ad1ee (context), brussels-brudalex-2016/p-9479798557988f5e681afbaa (cited), brussels-brudalex-2016/p-96bfe3910bfccad5f3425b61 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-af2562de-94e3-4296-9389-7013a199709a","kind":"threshold","title":"Brudalex art. 4.8.7 (future law from 13 August 2027, quality of recycled aggregates): mixing a batch of recycled aggregates with waste or better-quality materials to meet the quality conditions is prohibited; each batch meets the leaching limits for heavy metals (no leaching test needed if the total concentration meets the annex 22 limit) and the other annex 22 limits, specific PAH limits for asphalt granulate, recycled bituminous granulate and asphalt screening sand (exempt from the mineral-oil total limit), residential-zone intervention values of the soil ordinance for suspected contaminants not in annex 22, and at most 5.0 cm³/kg dry matter floating, 1.0% non-floating and 2.0% glass physical contaminants; aggregates in direct contact with groundwater meet the soil ordinance's remediation standards instead","jurisdiction":"BE-BRU","regulatoryIds":["REG-c7c04735-ee42-4472-93d3-adda0b5d6c4a"],"evidence":[{"id":"e1","sourceId":"brussels-brudalex-2016","passageId":"p-9479798557988f5e681afbaa","quote":"Art. 4.8.7.TOEKOMSTIG_RECHT.\n[1 Kwaliteit\n§ 1. Het is verboden om een partij gerecycleerde granulaten te mengen met afvalstoffen of met materialen van een betere kwaliteit om aan de voorwaarden bepaald in punten 1 tot en met 5 van paragraaf 2 te voldoen."},{"id":"e2","sourceId":"brussels-brudalex-2016","passageId":"p-9479798557988f5e681afbaa","quote":"§ 2. Elke partij gerecycleerde granulaten voldoet aan de volgende cumulatieve voorwaarden:\n1. de concentraties van de zware metalen voldoen aan de uitloognormen zoals opgenomen in de tabel van bijlage 22. Echter, wanneer de totaalconcentratie de norm uit deze bijlage respecteert, is de uitloogproef niet vereist;\n2. de concentraties van de overige verontreinigingen zijn lager dan de normen van bijlage 22;\n3. de totaalconcentraties van de polycyclische aromatische koolwaterstoffen (PAK) voor de stromen asfaltgranulaat, gerecycleerde bitumineuze granulaten en zeefzand van asfalt wijken af van het hierboven vermeld punt 2. De specifieke normen voor de PAK's zijn van toepassing. Daarenboven dienen deze drie stromen niet te voldoen aan de norm betreffende de totaalconcentratie van minerale oliën zoals opgenomen in bijlage 22;\n4. de verontreinigingen waarvan de uitbater de aanwezigheid vermoedt of waarvan hij, op basis; vervangen door, van eerdere onderzoeken, zelfcontrole of inventarissen, kennis heeft, én die niet opgenomen zijn in de tabel van bijlage 22, dienen te voldoen aan de interventienormen voor woonzone van de ordonnantie bodem;\n5. bevat maximaal de volgende gehalten aan fysische verontreinigingen:\na. vlottende verontreinigingen: 5,0 cm3/kg droge stof;\nb. niet-vlottende verontreinigingen: 1,0 % (massa/massa);\nc. glas: 2,0 % (massa/massa)."},{"id":"e3","sourceId":"brussels-brudalex-2016","passageId":"p-9479798557988f5e681afbaa","quote":"§ 3. In afwijking op de voorwaarden van § 2 punten 1 tot en met 4, respecteren de gerecycleerde granulaten die gebruikt worden in direct contact met het grondwater de saneringsnormen van de ordonnantie bodem."},{"id":"e4","sourceId":"brussels-brudalex-2016","passageId":"p-9479798557988f5e681afbaa","quote":"(1)<Ingevoegd bij BESL 2024-10-24/16, art. 2, 006; Inwerkingtreding : 13-08-2027>"}],"actor":{"text":"Producer (crusher operator) of a batch of recycled aggregates for use in the Brussels-Capital Region.","evidenceIds":["e2"]},"action":{"text":"Ensures that each batch meets the cumulative quality conditions without mixing it with waste or better-quality materials to reach them.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Heavy metals meet the leaching limits of annex 22 (no leaching test if the total concentration meets the annex limit); other contaminants are below annex 22 limits; PAH-specific limits for asphalt granulate, recycled bituminous granulate and asphalt screening sand, which need not meet the mineral-oil total limit; suspected or known contaminants not in annex 22 meet the residential-zone intervention values of the soil ordinance.","evidenceIds":["e2"]}],"exceptions":[{"text":"Aggregates used in direct contact with groundwater meet the soil ordinance's remediation standards instead of § 2, points 1-4.","evidenceIds":["e3"]}],"timing":[{"text":"Future law (TOEKOMSTIG_RECHT), in force from 13 August 2027.","evidenceIds":["e1","e4"]}],"quantities":[{"text":"Physical contaminants at most: floating 5.0 cm³/kg dry matter; non-floating 1.0% (mass/mass); glass 2.0% (mass/mass).","evidenceIds":["e2"]}],"limitations":["Archived Justel consolidation of the Brudalex decree of 1 December 2016 (SHA-256 97fb31bc…; text updated to 13 February 2025 per its header), Dutch text. Future law: applies from 13 August 2027, not on 9 December 2026. Annex 22 (limit values) was not read; the minister may adapt it by ministerial decree (§ 4).","Point 4 contains an editing artefact in the archived text ('op basis; vervangen door, van eerdere onderzoeken'); the reading here follows the evident sense.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from brussels-brudalex-2016 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## lk-cadcb50e-2cd2-43a4-baee-409c6adfcd6e

- inputSha256: `33ad6f8d9bac9cfd87cfffba202eff9918bccf633fd14d75033649f418889aa6`
- dependencyDigests: `{}`
- passages: ghent-lez-regulation-2026/p-ceecd8acae1980b3ce55af06 (context), ghent-lez-regulation-2026/p-66dcca1b39b6625165058dc0 (cited), ghent-lez-regulation-2026/p-1ce130ffeb94d659eb42916d (context)

```json
{"schemaVersion":"1.1.0","id":"lk-cadcb50e-2cd2-43a4-baee-409c6adfcd6e","kind":"definition","title":"Ghent LEZ regulation art. 4, § 7 (inserted with effect from 27 April 2024): vehicles running on LPG, natural gas or bio-ethanol are treated as petrol vehicles, and hybrid vehicles are admitted on the basis of their combustion engine","jurisdiction":"BE-VLG","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"ghent-lez-regulation-2026","passageId":"p-66dcca1b39b6625165058dc0","quote":"Voor de toepassing van dit besluit worden voertuigen die werken op lpg, aardgas of bio-\nethanol, gelijkgesteld met een voertuig met een benzinemotor. Hybridevoertuigen krijgen\ntoegang op basis van hun verbrandingsmotor."},{"id":"e2","sourceId":"ghent-lez-regulation-2026","passageId":"p-66dcca1b39b6625165058dc0","quote":"[ingevoegd gemeenteraad december 2023; treedt in werking 27/04/2024]"}],"actor":{"text":"Vehicles running on LPG, natural gas or bio-ethanol, and hybrid vehicles.","evidenceIds":["e1"]},"action":{"text":"Are treated as petrol vehicles (LPG, natural gas, bio-ethanol) or admitted on the basis of their combustion engine (hybrids).","evidenceIds":["e1"]},"timing":[{"text":"Inserted by the council of December 2023, in force 27 April 2024.","evidenceIds":["e2"]}],"limitations":["Source: City of Ghent, coordinated text of the 'Reglement voor een lage-emissiezone (LEZ) in Gent' (council 23 April 2019, in force 1 January 2020; amendments listed up to the council of 17 December 2025, in force 1 January 2026), PDF archived with SHA-256 9bdd2c43…e0b32d, no version IDs. The amendment of 26 May 2025 enters into force when the Verapaz bridge is taken into use 'zoals bekendgemaakt op de website van de Stad Gent'; that date is not in the copy. Follow-up 10 December 2026: the city's LEZ page (`ghent-lez-page-verapaz`, guidance, quoted in lk-dc6594b5-4e6a-4e1f-af50-79eee058d9bc) says only that the bridge opened in July 2025, so the exact day the amendment took effect stays unknown. Whether a later amendment exists was not verified.","The extracted passage labels ('Art. 2') for the art. 4 text are mechanical PDF navigation errors: the quoted paragraphs belong to art. 4 (Regels) of the regulation, as its own cross-references (art. 4, § 2, b, 3); art. 4, § 3, a) show.","The regulation applies within the framework of the Flemish LEZ decree of 27 November 2015 and the Flemish government decree of 26 February 2016 (arts. 2 and 4 of that decree define the admitted categories and the registration duty); those provisions were not read for this proposition.","Research only: Flie ships no zone rule and classifies no vehicle (ADR 0035); a company records its own criteria. Not legal advice."]}
```

## lk-dc6594b5-4e6a-4e1f-af50-79eee058d9bc

- inputSha256: `86623b2e1c0a5711ea1463e56150191600bd9e5d8f0369f8ed71b745ddba2d3f`
- dependencyDigests: `{}`
- passages: ghent-lez-regulation-2026/p-e71109fe32c97219fea69c11 (context), ghent-lez-regulation-2026/p-899123ec4736f127739e6ec4 (cited), ghent-lez-regulation-2026/p-a9661e9ce4d5372a45f7a01f (context), ghent-lez-regulation-2026/p-38f3f0581f323f662a4330c8 (context), ghent-lez-regulation-2026/p-29d300aa4e02604a7fa5b310 (cited), ghent-lez-regulation-2026/p-add39ae0d4a652f71496b682 (context), ghent-lez-page-verapaz/p-a696bec69b476ff02baaccee (context), ghent-lez-page-verapaz/p-d327ddd4d30a6a30ab737e61 (cited), ghent-lez-page-verapaz/p-548b95fe74676b4d2f762508 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-dc6594b5-4e6a-4e1f-af50-79eee058d9bc","kind":"definition","title":"Ghent LEZ regulation art. 3: the regulation applies to motor vehicles of categories M, N and T; from 1 January 2020 the low-emission zone covers the public roads inside the R40, with the R40 itself, the N430, specified access roads to the Gent-Zuid and AZ Sint-Lucas car parks and peripheral car parks outside it; the area enclosed by the Verapaz bridge, Koopvaardijlaan, Afrikalaan, Dok-Zuid, Klipperstraat, Stapelplein and Dok-Noord is listed as outside the zone by the amendment that takes effect when the bridge is taken into use","jurisdiction":"BE-VLG","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"ghent-lez-regulation-2026","passageId":"p-899123ec4736f127739e6ec4","quote":"Dit reglement geldt voor motorvoertuigen van de categorie M, N en T."},{"id":"e2","sourceId":"ghent-lez-regulation-2026","passageId":"p-899123ec4736f127739e6ec4","quote":"Vanaf 1 januari 2020 wordt er een lage-emissiezone ingevoerd op de openbare wegen\nbinnen de R40. Hierbij wordt de contour van de lage-emissiezone bepaald door de\nvolgende wegen die buiten de lage-emissiezone vallen:"},{"id":"e3","sourceId":"ghent-lez-regulation-2026","passageId":"p-899123ec4736f127739e6ec4","quote":"- R40 stadsring, exclusief vertakkingen die hier deel van kunnen uitmaken\n- N430, exclusief vertakkingen die hier deel van kunnen uitmaken\n- De toegangsweg tot parking Gent-Zuid van R40 en E17 (B401 en Zuidparklaan)\n- Keerpunt lage-emissiezone B401 : Jules de Bruyckerdreef\n- De uitvalsweg van parking Gent-Zuid richting R40 en E17\n- Toegangsweg tot de parking AZ Sint-Lucas: Terhagen\n- Randparkings die op - en afgereden worden zonder de LEZ te moeten inrijden\n- Het gebied omsloten door de Verapazbrug, Koopvaardijlaan, Afrikalaan, Dok-Zuid,\nKlipperstraat, Stapelplein, Dok-Noord, inclusief de genoemde brug en straten zelf."},{"id":"e4","sourceId":"ghent-lez-regulation-2026","passageId":"p-899123ec4736f127739e6ec4","quote":"[gewijzigd gemeenteraad mei 2025; treedt in werking bij ingebruikname van de Verapazbrug zoals bekendgemaakt op de website\nvan de Stad Gent]"},{"id":"e5","sourceId":"ghent-lez-regulation-2026","passageId":"p-899123ec4736f127739e6ec4","quote":"Een weergave van de LEZ-zone is opgenomen in bijlage 1 van dit reglement."},{"id":"e6","sourceId":"ghent-lez-regulation-2026","passageId":"p-29d300aa4e02604a7fa5b310","quote":"Motorvoertuigen van de categorie M: de motorvoertuigen die vallen onder de categorie M, vermeld\nin artikel 1, §1, van het koninklijk besluit van 15 maart 1968"},{"id":"e7","sourceId":"ghent-lez-page-verapaz","passageId":"p-d327ddd4d30a6a30ab737e61","quote":"Sinds de Verapazburg is opengegaan (juli 2025),"}],"actor":{"text":"Users of motor vehicles of categories M, N and T (as defined by reference to art. 1, § 1 of the royal decree of 15 March 1968) on the public roads of the zone.","evidenceIds":["e1","e6"]},"action":{"text":"The zone's admission rules apply on the public roads inside the R40 from 1 January 2020; the listed boundary roads and areas are outside the zone.","evidenceIds":["e2","e3"]},"conditions":[{"text":"The zone is shown in annex 1 of the regulation.","evidenceIds":["e5"]}],"exceptions":[{"text":"Outside the zone: the R40 city ring, the N430, the access and exit roads of the Gent-Zuid car park, the B401 turning point, the access road to the AZ Sint-Lucas car park, peripheral car parks reachable without entering the zone, and the area enclosed by the Verapaz bridge, Koopvaardijlaan, Afrikalaan, Dok-Zuid, Klipperstraat, Stapelplein and Dok-Noord.","evidenceIds":["e3"]}],"timing":[{"text":"Zone in force from 1 January 2020; the Verapaz-area change takes effect when the bridge is taken into use as published on the city's website.","evidenceIds":["e2","e4"]},{"text":"The city's LEZ page (guidance, not law) says the Verapaz bridge opened in July 2025; it gives no day.","evidenceIds":["e7"]}],"limitations":["Source: City of Ghent, coordinated text of the 'Reglement voor een lage-emissiezone (LEZ) in Gent' (council 23 April 2019, in force 1 January 2020; amendments listed up to the council of 17 December 2025, in force 1 January 2026), PDF archived with SHA-256 9bdd2c43…e0b32d, no version IDs. The amendment of 26 May 2025 enters into force when the Verapaz bridge is taken into use 'zoals bekendgemaakt op de website van de Stad Gent'; that date is not in the copy. Follow-up 10 December 2026: the city's LEZ page (`ghent-lez-page-verapaz`, guidance, quoted here) says only that the bridge opened in July 2025, so the exact day the amendment took effect stays unknown. Whether a later amendment exists was not verified.","The exact zone contour is in annex 1 (`ghent-lez-annex-1-area`, a map, not read here); street-level membership of an address cannot be derived from this proposition.","Research only: Flie ships no zone rule and classifies no vehicle (ADR 0035); a company records its own criteria. Not legal advice."]}
```

## lk-e111ae95-133e-4990-b6aa-bcce9030130f

- inputSha256: `7745acedc61fb5454f2aa0833062b3b65fbb92450930e226e5e52754c3a8cf72`
- dependencyDigests: `{}`
- passages: ghent-lez-regulation-2026/p-3dfc1bb7ebb86b24626f77af (context), ghent-lez-regulation-2026/p-ff75d65b2c46d4343b1809e8 (cited), ghent-lez-regulation-2026/p-960dfd1afa66b9dd98d32923 (cited), ghent-lez-regulation-2026/p-c09e05cc83d7de450a0261d7 (context), ghent-lez-regulation-2026/p-29d300aa4e02604a7fa5b310 (context), ghent-lez-regulation-2026/p-add39ae0d4a652f71496b682 (cited), ghent-lez-regulation-2026/p-e71109fe32c97219fea69c11 (context), ghent-lez-regulation-2026/p-3bbfd3e14c9f560ae45554c7 (context), ghent-lez-regulation-2026/p-38f3f0581f323f662a4330c8 (cited)

```json
{"schemaVersion":"1.1.0","id":"lk-e111ae95-133e-4990-b6aa-bcce9030130f","kind":"exception","title":"Ghent LEZ regulation art. 4, § 3, a (version from 1 January 2026): vehicles not subject to registration may qualify for a paid LEZ permit (LEZ-toelating), among others category M or N diesel vehicles of Euro 4/IV, and Euro 3/III diesels specially equipped by construction, equipment or other permanent features for the supervision, control and maintenance of infrastructure and installations of general interest such as the road network and public utilities","jurisdiction":"BE-VLG","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"ghent-lez-regulation-2026","passageId":"p-ff75d65b2c46d4343b1809e8","quote":"1) In toepassing van artikel 4, §2 van het LEZ-decreet komen bepaalde motorvoertuigen, die\nniet vallen onder de registratieplicht in aanmerking voor een LEZ-toelating."},{"id":"e2","sourceId":"ghent-lez-regulation-2026","passageId":"p-ff75d65b2c46d4343b1809e8","quote":"(a) de motorvoertuigen die vallen onder de categorie M of N met een dieselmotor die voldoet\naan Euronorm 4 of IV;"},{"id":"e3","sourceId":"ghent-lez-regulation-2026","passageId":"p-ff75d65b2c46d4343b1809e8","quote":"(b) de motorvoertuigen die vallen onder de categorie M of N met een dieselmotor die voldoet\naan Euronorm 3 of III, én: (i) die blijkens bouw, uitrusting of andere permanente kenmerken\nspeciaal zijn uitgerust voor toezicht, controle en onderhoud van infrastructuur en installaties\nvan algemeen belang;"},{"id":"e4","sourceId":"ghent-lez-regulation-2026","passageId":"p-960dfd1afa66b9dd98d32923","quote":"wegbeheerder, de civiele bescherming of de brandweer, gebruikt worden voor noodsituaties\nof voor reddingsoperaties; (iii) die bedoeld zijn voor ambulante handel en markten of foren."},{"id":"e5","sourceId":"ghent-lez-regulation-2026","passageId":"p-960dfd1afa66b9dd98d32923","quote":"(d) de motorvoertuigen die vallen onder categorie M of N en die gebruikt worden voor\nceremonieel vervoer."},{"id":"e6","sourceId":"ghent-lez-regulation-2026","passageId":"p-add39ae0d4a652f71496b682","quote":"Motorvoertuigen van algemeen belang: voertuigen die blijkens hun bouw, uitrusting of andere\npermanente kenmerken speciaal zijn uitgerust voor het toezicht, controle, en onderhoud van\ninstallaties en structuren waarvan het gebruik en de toegang vrij is voor iedereen en waarvan de\ninstandhouding en de optimalisatie in het belang is van eenieder, zoals daar zijn het wegennet en de\nopenbare nutsvoorzieningen."},{"id":"e7","sourceId":"ghent-lez-regulation-2026","passageId":"p-38f3f0581f323f662a4330c8","quote":"LEZ-toelating: een betalende tijdelijke toelating die een specifiek motorvoertuig toegang verschaft\ntot de LEZ."},{"id":"e8","sourceId":"ghent-lez-regulation-2026","passageId":"p-ff75d65b2c46d4343b1809e8","quote":"[gewijzigd gemeenteraad december 2025; treedt in werking 01/01/2026]]"},{"id":"e9","sourceId":"ghent-lez-regulation-2026","passageId":"p-960dfd1afa66b9dd98d32923","quote":"(c) de motorvoertuigen die vallen onder de categorie M of N met een dieselmotor die voldoet\naan Euronorm 2 of II of Euronorm 1 of I of zonder gekende Euronorm (0), of met een\nbenzinemotor die voldoet aan Euronorm 1 of I of zonder gekende Euronorm (0) én die\nbedoeld zijn voor ambulante handel en markten of foren."}],"actor":{"text":"Holders of category M or N motor vehicles that are not subject to the registration duty.","evidenceIds":["e1"]},"action":{"text":"May obtain a paid temporary LEZ permit giving the specific vehicle access to the zone.","evidenceIds":["e1","e7"]},"conditions":[{"text":"Eligible: M or N diesel vehicles meeting Euro 4/IV.","evidenceIds":["e2"]},{"text":"Eligible: M or N diesel vehicles meeting Euro 3/III that (i) are specially equipped by construction, equipment or other permanent features for supervision, control and maintenance of infrastructure and installations of general interest (defined as installations and structures freely used and accessible by everyone whose upkeep is in everyone's interest, such as the road network and public utilities), (ii) are used by or for the army, police, road manager, civil protection or fire brigade in emergencies or rescue operations, or (iii) are intended for ambulant trade, markets or fairs.","evidenceIds":["e3","e4","e6"]},{"text":"Also eligible: M or N diesel vehicles of Euro 2/II, 1/I or unknown Euro norm, or petrol vehicles of Euro 1/I or unknown, intended for ambulant trade, markets or fairs; and M or N vehicles used for ceremonial transport.","evidenceIds":["e9","e5"]}],"timing":[{"text":"The permit section is marked as amended with effect from 1 January 2026.","evidenceIds":["e8"]}],"limitations":["Source: City of Ghent, coordinated text of the 'Reglement voor een lage-emissiezone (LEZ) in Gent' (council 23 April 2019, in force 1 January 2020; amendments listed up to the council of 17 December 2025, in force 1 January 2026), PDF archived with SHA-256 9bdd2c43…e0b32d, no version IDs. The amendment of 26 May 2025 enters into force when the Verapaz bridge is taken into use 'zoals bekendgemaakt op de website van de Stad Gent'; that date is not in the copy. Follow-up 10 December 2026: the city's LEZ page (`ghent-lez-page-verapaz`, guidance, quoted in lk-dc6594b5-4e6a-4e1f-af50-79eee058d9bc) says only that the bridge opened in July 2025, so the exact day the amendment took effect stays unknown. Whether a later amendment exists was not verified.","The extracted passage labels ('Art. 2') for the art. 4 text are mechanical PDF navigation errors: the quoted paragraphs belong to art. 4 (Regels) of the regulation, as its own cross-references (art. 4, § 2, b, 3); art. 4, § 3, a) show.","The regulation applies within the framework of the Flemish LEZ decree (LEZ-decreet) of 27 November 2015 and the Flemish Government decree on low-emission zones (LEZ-besluit) of 26 February 2016; arts. 2 and 4 of the LEZ-besluit, not of the decree, define the admitted categories and the registration duty. Those provisions were not read for this proposition.","Whether a particular contractor's van is 'specially equipped' for infrastructure maintenance is a factual assessment by the city; the definition does not say that ordinary vans used by a construction company qualify. Fees are in the LEZ retribution regulation, not quoted here.","Other eligible groups (emergency vehicles, ambulant trade, fairground and ceremonial transport) are recorded only as context.","The copy's header records that 'Artikel 4 § 3 a 2) (b)' was annulled by the Council of State on 1 February 2022; the regulation was amended afterwards (councils of 28 June 2022, 19 December 2023 and 17 December 2025) and the coordinated text shows a point (b) as quoted here. The copy does not say what the annulled (b) contained or whether the present (b) replaces it; the judgment and the amending decisions are not archived, so the standing of the present (b) was not verified.","Research only: Flie ships no zone rule and classifies no vehicle (ADR 0035); a company records its own criteria. Not legal advice."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### brussels-brudalex-2016 p-b6a1be1822388dd69201c618 (context by lk-13053c65-d842-4bc4-9978-221868590f3e)

```text
Art. 3.6.1. Bekomen van einde-afvalfase binnen een geklasseerde inrichting
§ 1. De uitbater van een inrichting die de einde-afvalfase heeft bekomen voor een stroom in overeenstemming met artikel 9 § 1 van de ordonnantie afvalstoffen, meldt dit aan het Instituut.
§ 2. De uitbater van een inrichting voor nuttige toepassing van afvalstoffen die de einde-afvalfase wil bekomen voor bepaalde afvalstoffen conform artikel 9. § 3.3° van de ordonnantie afvalstoffen, voldoet aan de vereisten vastgelegd door kader VI van bijlage 9.
§ 3. Het Instituut stelt een lijst ter beschikking op haar website van de inrichtingen die de einde-afvalfase hebben bekomen volgens § 1 en § 2.
```

### brussels-brudalex-2016 p-bcf65fbedcc451d840b1e4ab (cited by lk-13053c65-d842-4bc4-9978-221868590f3e)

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

### brussels-brudalex-2016 p-da344e4a8db687faaa2292fa (cited by lk-13053c65-d842-4bc4-9978-221868590f3e)

```text
1. een gerecycleerd granulaat dat aan de verplichtingen van hoofdstuk 8 van titel IV heeft voldaan, met uitzondering van een gerecycleerd granulaat in een tijdelijke toepassing zoals bedoeld in artikel 4.8.1 § 4;
2. een grond die of een gerecycleerd granulaat dat aan de verplichtingen van hoofdstuk 9 van titel IV heeft voldaan.
§ 2. Gerecycleerde granulaten en gronden die niet zijn gebruikt in overeenstemming met het granulaten- of grondbeheerrapport voor de betrokken partij opgesteld door de uitbater van de breker, verliezen de einde-afvalfase.]1
----------
(1)<BESL 2024-10-24/16, art. 1.15, 006; Inwerkingtreding : 13-08-2027>
HOOFDSTUK 7. - Gescheiden inzameling van afvalstoffen andere dan huishoudelijke
```

### brussels-brudalex-2016 p-3e7cb22a324b8c7f6f9c008c (context by lk-13053c65-d842-4bc4-9978-221868590f3e)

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

### brussels-brudalex-2016 p-7ab433abc97668e392cfe5ec (context by lk-2c80ae49-f89a-4f71-99ff-42d7eda4b6ef)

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

### brussels-brudalex-2016 p-9c7ce398cca557a3ad03f919 (cited by lk-2c80ae49-f89a-4f71-99ff-42d7eda4b6ef)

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

### brussels-brudalex-2016 p-38a13eac793df7410662e636 (cited by lk-2c80ae49-f89a-4f71-99ff-42d7eda4b6ef)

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

### brussels-brudalex-2016 p-8d5c30a57414b56fb17ec0c0 (context by lk-2c80ae49-f89a-4f71-99ff-42d7eda4b6ef)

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

### brussels-brudalex-2016 p-9479798557988f5e681afbaa (cited by lk-424a1d22-cd37-4249-bc75-9a5a863f8d3f, lk-af2562de-94e3-4296-9389-7013a199709a)

```text
Art. 4.8.7.TOEKOMSTIG_RECHT.
[1 Kwaliteit
§ 1. Het is verboden om een partij gerecycleerde granulaten te mengen met afvalstoffen of met materialen van een betere kwaliteit om aan de voorwaarden bepaald in punten 1 tot en met 5 van paragraaf 2 te voldoen.
§ 2. Elke partij gerecycleerde granulaten voldoet aan de volgende cumulatieve voorwaarden:
1. de concentraties van de zware metalen voldoen aan de uitloognormen zoals opgenomen in de tabel van bijlage 22. Echter, wanneer de totaalconcentratie de norm uit deze bijlage respecteert, is de uitloogproef niet vereist;
2. de concentraties van de overige verontreinigingen zijn lager dan de normen van bijlage 22;
3. de totaalconcentraties van de polycyclische aromatische koolwaterstoffen (PAK) voor de stromen asfaltgranulaat, gerecycleerde bitumineuze granulaten en zeefzand van asfalt wijken af van het hierboven vermeld punt 2. De specifieke normen voor de PAK's zijn van toepassing. Daarenboven dienen deze drie stromen niet te voldoen aan de norm betreffende de totaalconcentratie van minerale oliën zoals opgenomen in bijlage 22;
4. de verontreinigingen waarvan de uitbater de aanwezigheid vermoedt of waarvan hij, op basis; vervangen door, van eerdere onderzoeken, zelfcontrole of inventarissen, kennis heeft, én die niet opgenomen zijn in de tabel van bijlage 22, dienen te voldoen aan de interventienormen voor woonzone van de ordonnantie bodem;
5. bevat maximaal de volgende gehalten aan fysische verontreinigingen:
a. vlottende verontreinigingen: 5,0 cm3/kg droge stof;
b. niet-vlottende verontreinigingen: 1,0 % (massa/massa);
c. glas: 2,0 % (massa/massa).
§ 3. In afwijking op de voorwaarden van § 2 punten 1 tot en met 4, respecteren de gerecycleerde granulaten die gebruikt worden in direct contact met het grondwater de saneringsnormen van de ordonnantie bodem.
§ 4. De minister kan de tabel van bijlage 22 aanpassen aan de technische en wetenschappelijke vooruitgang of aan wijzigingen in Europese of regionale regelgevingen via een ministerieel besluit.]1
----------
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 2, 006; Inwerkingtreding : 13-08-2027>
```

### brussels-brudalex-2016 p-96bfe3910bfccad5f3425b61 (cited by lk-424a1d22-cd37-4249-bc75-9a5a863f8d3f, lk-af2562de-94e3-4296-9389-7013a199709a)

```text
Art. 4.8.8.TOEKOMSTIG_RECHT.
[1 Gebruik
§ 1. Het gebruik van gerecycleerde granulaten in een "Bijzondere zone", zoals bepaald in bijlage 3 van het besluit van de Brusselse Hoofdstedelijke Regering van 29 maart 2018 tot vaststelling van de interventienormen en saneringsnormen, is verboden.
§ 2. De dikte van de aangebrachte laag van gerecycleerde granulaten is beperkt tot het strikt noodzakelijke in het kader van het bouwproject.]1
----------
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 2, 006; Inwerkingtreding : 13-08-2027>
Onderafdeling 2.TOEKOMSTIG_RECHT.
[1 - Controle van gerecycleerde granulaten]1
----------
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 2, 006; Inwerkingtreding : 13-08-2027>
```

### brussels-brudalex-2016 p-196625405a71e5e6ddee906f (context by lk-424a1d22-cd37-4249-bc75-9a5a863f8d3f)

```text
Art. 4.8.9.TOEKOMSTIG_RECHT.
[1 Staalneming
§ 1. De staalneming en de analyse van gerecycleerde granulaten gebeurt overeenkomstig de code van de goede praktijken die Leefmilieu Brussel op zijn website ter beschikking stelt aan het publiek.
§ 2. Indien de staalnemingsstrategieën niet toelaten om voldoende representativiteit te verkrijgen van de kwaliteit van de gerecycleerde granulaten, worden bijkomende stalen genomen en geanalyseerd.
§ 3. De beheerorganisatie kan bijkomende stalen en analyses laten nemen als de staalnemingsstrategieën niet voldoende representatief worden geacht.]1
----------
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 2, 006; Inwerkingtreding : 13-08-2027>
```

### ghent-lez-regulation-2026 p-f8beee6ec9ab61f9a8c635c7 (context by lk-59242c86-0f8a-45a3-943b-0dcd0b8ea561)

```text
Artikel 1. Doel
De Stad Gent voert in toepassing van de toepasselijke regelgeving inzake lage-emissiezones, op 1
januari 2020 een lage-emissiezone in op haar grondgebied. De invoering van de lage-emissiezone, de
lokale toelatingsvoorwaarden, de overtredingen en sancties zijn vastgelegd in het gemeentelijk
reglement voor een lage-emissiezone in Gent.
Reglement voor een lage-emissiezone (LEZ) in Gent - pag 1 van 10
```

### ghent-lez-regulation-2026 p-3bbfd3e14c9f560ae45554c7 (cited by lk-59242c86-0f8a-45a3-943b-0dcd0b8ea561, lk-e111ae95-133e-4990-b6aa-bcce9030130f)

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

### ghent-lez-regulation-2026 p-38f3f0581f323f662a4330c8 (cited by lk-59242c86-0f8a-45a3-943b-0dcd0b8ea561, lk-dc6594b5-4e6a-4e1f-af50-79eee058d9bc, lk-e111ae95-133e-4990-b6aa-bcce9030130f)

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

### ghent-lez-regulation-2026 p-a9661e9ce4d5372a45f7a01f (context by lk-59242c86-0f8a-45a3-943b-0dcd0b8ea561, lk-dc6594b5-4e6a-4e1f-af50-79eee058d9bc)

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

### ghent-lez-regulation-2026 p-09474fae78369be42f8722ff (cited by lk-59242c86-0f8a-45a3-943b-0dcd0b8ea561)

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

### ghent-lez-regulation-2026 p-3dfc1bb7ebb86b24626f77af (cited by lk-59242c86-0f8a-45a3-943b-0dcd0b8ea561, lk-e111ae95-133e-4990-b6aa-bcce9030130f)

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

### ghent-lez-regulation-2026 p-ff75d65b2c46d4343b1809e8 (cited by lk-59242c86-0f8a-45a3-943b-0dcd0b8ea561, lk-5e2de610-1e99-4e6b-9ce9-e69ca39ed22b, lk-e111ae95-133e-4990-b6aa-bcce9030130f)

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

### ghent-lez-regulation-2026 p-960dfd1afa66b9dd98d32923 (cited by lk-59242c86-0f8a-45a3-943b-0dcd0b8ea561, lk-5e2de610-1e99-4e6b-9ce9-e69ca39ed22b, lk-a9e81582-7d38-498e-83f4-49d23330be89, lk-e111ae95-133e-4990-b6aa-bcce9030130f)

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

### ghent-lez-regulation-2026 p-c09e05cc83d7de450a0261d7 (cited by lk-5e2de610-1e99-4e6b-9ce9-e69ca39ed22b, lk-a9e81582-7d38-498e-83f4-49d23330be89, lk-e111ae95-133e-4990-b6aa-bcce9030130f)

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

### ghent-lez-regulation-2026 p-6ac1284ad4d8438556e7d510 (cited by lk-5e2de610-1e99-4e6b-9ce9-e69ca39ed22b, lk-a9e81582-7d38-498e-83f4-49d23330be89)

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

### ghent-lez-regulation-2026 p-19493dac4206f7a233a5b8ee (context by lk-a9e81582-7d38-498e-83f4-49d23330be89)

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

### brussels-brudalex-2016 p-e9c3a053333f978c381ad1ee (context by lk-af2562de-94e3-4296-9389-7013a199709a)

```text
Art. 4.8.6.TOEKOMSTIG_RECHT.
[1 Algemene voorwaarden
§ 1. De breker voldoet aan artikel 3.5.2.
§ 2. De uitbater van de breker is steeds aangesloten bij een geregistreerde beheerorganisatie.
§ 3. De uitbater van de breker beschikt over voldoende en gekwalificeerd personeel om:
1. asbest en andere gevaarlijke stoffen te herkennen;
2. doeltreffend in te staan voor het toezicht op en de controle van de productie van gerecycleerde granulaten.
§ 4. De uitbater van de breker beschikt over het certificaat, zoals vermeld in artikel 4.8.28, voor de productie van gerecycleerde granulaten voor gebruik in het Brussels Hoofdstedelijk Gewest.]1
----------
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 2, 006; Inwerkingtreding : 13-08-2027>
Afdeling 4.TOEKOMSTIG_RECHT.
[1 - Voorwaarden voor gebruik van gerecycleerde granulaten]1
----------
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 2, 006; Inwerkingtreding : 13-08-2027>
Onderafdeling 1.TOEKOMSTIG_RECHT.
[1 - Kwaliteits- en gebruikscriteria tot het bekomen van de einde-afvalfase van gerecycleerde granulaten]1
----------
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 2, 006; Inwerkingtreding : 13-08-2027>
```

### ghent-lez-regulation-2026 p-ceecd8acae1980b3ce55af06 (context by lk-cadcb50e-2cd2-43a4-baee-409c6adfcd6e)

```text
naam en voor eigen rekening innen.
Niet-toegelaten motorvoertuigen
[gewijzigd gemeenteraad 28/06/2022; treedt in werking 01/07/2022]
Reglement voor een lage-emissiezone (LEZ) in Gent - pag 8 van 10
De motorvoertuigen die niet onder het toepassingsgebied van artikel 4, § 1-4 vallen, zijn niet
toegelaten tot de lage-emisiezone. Ingeval van overtreding zijn deze motorvoertuigen
onderworpen aan de sancties zoals bepaald in artikel 6 van dit reglement.
Aanpassing emissienorm, categorie en/of brandstoftype in LEZ-databank
[gewijzigd gemeenteraad 28/06/2022; treedt in werking 01/07/2022]
[gewijzigd gemeenteraad december 2023; treedt in werking 27/04/2024]
Voor de voertuigen, vermeld in artikel 2, §3 van het LEZ-besluit, geldt dat, als de emissienorm
van het voertuig niet bekend is, deze emissienorm wordt bepaald aan de hand van de datum
van eerste inschrijving van het voertuig. Als, aan de hand van het EEG-certificaat van
overeenstemming of een ander in de toepasselijke regelgeving inzake lage-emissiezones
aanvaard document, een andere emissienorm, categorie of brandstoftype voor het voertuig
kan worden afgeleid (i.e. euronormverificatie) dan kan de titularis van het voertuig een
aanpassing hiervan vragen in de LEZ-databank via registratie bij de stad overeenkomstig artikel
2, §5 van het LEZ-besluit.
a. De registratieaanvraag moet ten laatste de kalenderdag na het betreden van de lage-
emissiezone uitgevoerd zijn. Bij laattijdige registratie gelden de bepalingen zoals beschreven
```

### ghent-lez-regulation-2026 p-66dcca1b39b6625165058dc0 (cited by lk-cadcb50e-2cd2-43a4-baee-409c6adfcd6e)

```text
onder artikel 4, §2, b, 3. In het geval de registratieaanvraag werd afgekeurd, zal de
emissienorm zoals opgenomen in de LEZ-databank (op basis van de datum van eerste
inschrijving) behouden blijven.
b. De aanvraag kan gebeuren via de website van Stad Gent of via het fysiek loket. Om een
motorvoertuig geldig te kunnen registreren, moet de titularis van de nummerplaat het EEG-
certificaat of andere relevante bewijsstukken bezorgen. Onvolledige aanvragen worden
afgewezen.
Hybride motorvoertuigen
[ingevoegd gemeenteraad december 2023; treedt in werking 27/04/2024]
Voor de toepassing van dit besluit worden voertuigen die werken op lpg, aardgas of bio-
ethanol, gelijkgesteld met een voertuig met een benzinemotor. Hybridevoertuigen krijgen
toegang op basis van hun verbrandingsmotor.
```

### ghent-lez-regulation-2026 p-1ce130ffeb94d659eb42916d (context by lk-cadcb50e-2cd2-43a4-baee-409c6adfcd6e)

```text
Artikel 5. Controle
[gewijzigd gemeenteraad mei 2020; treedt in werking 15/06/2020]
Het toezicht op de LEZ-reglementering, alsook de vaststelling van overtredingen van die
reglementering gebeurt conform artikel 7 en 8 in het LEZ-decreet.
```

### ghent-lez-regulation-2026 p-e71109fe32c97219fea69c11 (context by lk-dc6594b5-4e6a-4e1f-af50-79eee058d9bc, lk-e111ae95-133e-4990-b6aa-bcce9030130f)

```text
uitstalling met het oog op de verkoop van diensten aan de consument in het kader van de uitbating
van kermisattracties of van vestigingen van kermisgastronomie.
Reglement voor een lage-emissiezone (LEZ) in Gent - pag 3 van 10
Motorvoertuigen voor ceremonieel vervoer: vervoer vermeld in artikel 2, 1° van het ministerieel
besluit van 21 december 2020 over de emissienormen voor ceremonieel vervoer en het vervoer van
personen met verminderde mobiliteit én uitsluitend vergund als ceremonievoertuig volgens het
decreet van 29 maart 2019 betreffende het individueel bezoldigd personenvervoer.
Termijnen:
- Onder een kalenderdag wordt in dit reglement begrepen: een kalenderdag van 0.00 uur tot
en met 23.59 uur.
- Onder een week wordt in dit reglement begrepen: de periode van 7 opeenvolgende
kalenderdagen.
- Elke termijn die in dit reglement in maanden of in jaren uitgedrukt wordt, wordt gerekend
van de zoveelste tot en met de dag vóór de zoveelste.
```

### ghent-lez-regulation-2026 p-899123ec4736f127739e6ec4 (cited by lk-dc6594b5-4e6a-4e1f-af50-79eee058d9bc)

```text
Artikel 3. Doelgroep en toepassingsgebied
[gewijzigd gemeenteraad mei 2020; treedt in werking 15/06/2020]
[gewijzigd gemeenteraad mei 2025; treedt in werking bij ingebruikname van de Verapazbrug zoals bekendgemaakt op de website
van de Stad Gent]
Dit reglement geldt voor motorvoertuigen van de categorie M, N en T.
Vanaf 1 januari 2020 wordt er een lage-emissiezone ingevoerd op de openbare wegen
binnen de R40. Hierbij wordt de contour van de lage-emissiezone bepaald door de
volgende wegen die buiten de lage-emissiezone vallen:
- R40 stadsring, exclusief vertakkingen die hier deel van kunnen uitmaken
- N430, exclusief vertakkingen die hier deel van kunnen uitmaken
- De toegangsweg tot parking Gent-Zuid van R40 en E17 (B401 en Zuidparklaan)
- Keerpunt lage-emissiezone B401 : Jules de Bruyckerdreef
- De uitvalsweg van parking Gent-Zuid richting R40 en E17
- Toegangsweg tot de parking AZ Sint-Lucas: Terhagen
- Randparkings die op - en afgereden worden zonder de LEZ te moeten inrijden
- Het gebied omsloten door de Verapazbrug, Koopvaardijlaan, Afrikalaan, Dok-Zuid,
Klipperstraat, Stapelplein, Dok-Noord, inclusief de genoemde brug en straten zelf.
Een weergave van de LEZ-zone is opgenomen in bijlage 1 van dit reglement.
De plaatsing van de verkeersborden (F117 en F118) die het begin en het einde van de lage-
emissiezone aanduiden wordt vastgesteld in een aanvullend verkeersreglement.
```

### ghent-lez-regulation-2026 p-29d300aa4e02604a7fa5b310 (cited by lk-dc6594b5-4e6a-4e1f-af50-79eee058d9bc, lk-e111ae95-133e-4990-b6aa-bcce9030130f)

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

### ghent-lez-regulation-2026 p-add39ae0d4a652f71496b682 (cited by lk-dc6594b5-4e6a-4e1f-af50-79eee058d9bc, lk-e111ae95-133e-4990-b6aa-bcce9030130f)

```text
Motorvoertuigen van algemeen belang: voertuigen die blijkens hun bouw, uitrusting of andere
permanente kenmerken speciaal zijn uitgerust voor het toezicht, controle, en onderhoud van
installaties en structuren waarvan het gebruik en de toegang vrij is voor iedereen en waarvan de
instandhouding en de optimalisatie in het belang is van eenieder, zoals daar zijn het wegennet en de
openbare nutsvoorzieningen.
Motorvoertuigen in het kader van een noodsituatie of reddingsoperatie: voertuigen gebruikt door
of in opdracht van het leger, de politiediensten, de civiele bescherming, de brandweer of de
wegbeheerder in het kader van een onverwachte feitelijke toestand of omstandigheid, veroorzaakt
door bv. een ramp of crisis, dewelke bijzondere en/of dringende maatregelen vereist ter vrijwaring
en het herstellen van de openbare rust, veiligheid en gezondheid.
Motorvoertuigen voor ambulante handel en markten: voertuigen die bedoeld zijn voor de verkoop,
te koop aanbieding of uitstalling met het oog op de verkoop aan de consument van producten en
bijkomstig de diensten die op deze producten betrekking hebben door een handelaar buiten de
vestigingen vermeld in zijn inschrijving in de Kruispuntbank van ondernemingen of door een persoon
die niet over een dergelijke vestiging beschikt en die hiervoor permanent zijn ingericht of aangepast.
Voertuigen die, ongeacht hun bouw, voor 1 januari 2020 reeds beschikten over een vaste
(markt)standplaats gelinkt a.d.h.v. een door Stad Gent toegekend abonnement kunnen voor één
voertuig per abonnement eveneens als motorvoertuig voor ambulante handel en markten
beschouwd worden.
Motorvoertuigen voor foren: voertuigen die bedoeld zijn voor de verkoop, te koop aanbieding of
```

### ghent-lez-page-verapaz p-a696bec69b476ff02baaccee (context by lk-dc6594b5-4e6a-4e1f-af50-79eee058d9bc)

```text
Lage-emissiezone Gent
Om de luchtkwaliteit te verbeteren, is de Gentse binnenstad een lage-emissiezone (LEZ). Vervuilende voertuigen die niet aan de toelatingseisen voldoen, mogen de zone niet in.
Check of je voertuig automatisch binnen mag in de Gentse lage-emissiezone. Niet toegelaten? Beantwoord de vragen en regel meteen de geschikte toegang voor je voertuig.
Check je wagen
Registreer hier je buitenlands voertuig
```

### ghent-lez-page-verapaz p-d327ddd4d30a6a30ab737e61 (cited by lk-dc6594b5-4e6a-4e1f-af50-79eee058d9bc)

```text
Waar ligt de lage-emissiezone?
Bekijk de Gentse lage-emissiezone op kaart (ingekleurde zone). Typ je bestemmingsadres in de zoekbalk of selecteer een parking en controleer of deze (of de weg ernaartoe) in de LEZ ligt.
Sinds de Verapazburg is opengegaan (juli 2025),
is de kleine stadsring (R40) verlegd naar de Afrikalaan en de Koopvaardijlaan.
De huidige lage-emissiezone blijft behouden zoals hij is.
```

### ghent-lez-page-verapaz p-548b95fe74676b4d2f762508 (context by lk-dc6594b5-4e6a-4e1f-af50-79eee058d9bc)

```text
Waar ligt de lage-emissiezone?
Bekijk de Gentse lage-emissiezone op kaart hieronder (oranje zone). Typ je bestemmingsadres in de zoekbalk of selecteer een parking en controleer of deze (of de weg ernaar toe) in de LEZ ligt.
Sinds de Verapazburg is opengegaan (juli 2025),
is de kleine stadsring (R40) verlegd naar de Afrikalaan en de Koopvaardijlaan.
De huidige lage-emissiezone blijft behouden zoals hij is.
Parkeren buiten de LEZ? Bekijk je opties.
```

