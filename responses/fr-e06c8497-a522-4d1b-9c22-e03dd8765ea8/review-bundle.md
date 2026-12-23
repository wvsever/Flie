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
  "seconds": 11.9,
  "detail": "run by the remote factory executor at 85f8d88495a317c1e77cb2837ce205e73eaac3e0"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.0,
  "detail": "run by the remote factory executor at 85f8d88495a317c1e77cb2837ce205e73eaac3e0"
 }
]
```

## lk-0e477f84-9dd6-4184-a93d-bdb75cd820e5

- inputSha256: `d8684a7cfb70a8afa7e18f2810752fa174a5f0e207eb54d6cdecef9c0f854827`
- dependencyDigests: `{"lk-b87d920d-5f09-43a2-ad79-8b7cc37f0daa": "6b31a990cf78117c70020c98f3dbc953a134229b2e9b4abce9e7fb251ecacce1"}`
- passages: brussels-brudalex-2016/p-4af54cb81c573440ef962d58 (context), brussels-brudalex-2016/p-f0f9987fce4c41dd4bedde18 (cited), brussels-brudalex-2016/p-6c6119eeb7a4a70e2a61e28b (context), brussels-brudalex-2016/p-ffa04b194e33f2685d9064d1 (context), brussels-brudalex-2016/p-988c73ae428f0b4152ed934a (cited), brussels-brudalex-2016/p-88fa75306343117f24b960be (context), brussels-brudalex-2016/p-acebd09b5b612318ffb3d40f (context), brussels-brudalex-2016/p-b3e09bfb412663a20dd55ada (cited), brussels-brudalex-2016/p-e9c3a053333f978c381ad1ee (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0e477f84-9dd6-4184-a93d-bdb75cd820e5","kind":"obligation","title":"Brudalex art. 4.8.3 § 5 (crushers, inserted by the decree of 24 October 2024, in force from 1 August 2025): before applying for an environmental permit or a registration, the operator of a crusher joins a registered management organisation, which approves beforehand the quality management system of art. 4.8.5 (itself in force only from 13 August 2027)","jurisdiction":"BE-BRU","regulatoryIds":["REG-c7c04735-ee42-4472-93d3-adda0b5d6c4a","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brussels-brudalex-2016","passageId":"p-f0f9987fce4c41dd4bedde18","quote":"De uitbater van een breker sluit, voorafgaand aan de milieuvergunnings- of de registratieaanvraag, aan bij een geregistreerde beheerorganisatie. Het kwaliteitbeheersysteem zoals bepaald in artikel 4.8.5 wordt voorafgaand goedgekeurd door de geregistreerde beheerorganisatie."},{"id":"e2","sourceId":"brussels-brudalex-2016","passageId":"p-988c73ae428f0b4152ed934a","quote":"Art. 4.8.1. [1 § 1. Dit hoofdstuk is van toepassing op de productie en het gebruik van gerecycleerde granulaten die op duurzame wijze toegepast worden en die:\n1. verwerkt worden in een ander materiaal met behulp van een bindmiddel, of;\n2. zich niet vermengen met de bodem."},{"id":"e3","sourceId":"brussels-brudalex-2016","passageId":"p-f0f9987fce4c41dd4bedde18","quote":"(1)<Ingevoegd bij BESL 2024-10-24/16, art. 2, 006; Inwerkingtreding : 01-08-2025>"},{"id":"e4","sourceId":"brussels-brudalex-2016","passageId":"p-b3e09bfb412663a20dd55ada","quote":"Art. 4.8.5.TOEKOMSTIG_RECHT."},{"id":"e5","sourceId":"brussels-brudalex-2016","passageId":"p-b3e09bfb412663a20dd55ada","quote":"(1)<Ingevoegd bij BESL 2024-10-24/16, art. 2, 006; Inwerkingtreding : 13-08-2027>"},{"id":"e6","sourceId":"brussels-brudalex-2016","passageId":"p-988c73ae428f0b4152ed934a","quote":"§ 5. Een tijdelijke toepassing van gerecycleerde granulaten op een werf is toegestaan op voorwaarde dat:"},{"id":"e7","sourceId":"brussels-brudalex-2016","passageId":"p-988c73ae428f0b4152ed934a","quote":"§ 6. De gerecycleerde granulaten toegepast volgens de bepalingen van hoofdstuk 9 van titel IV voldoen aan huidig hoofdstuk, met uitzondering van onderafdeling 1 van afdeling 4 en artikelen 4.8.16 en 4.8.17, en aan hoofdstuk 9."},{"id":"e8","sourceId":"brussels-brudalex-2016","passageId":"p-988c73ae428f0b4152ed934a","quote":"§ 7. Tenzij anders of specifiek bepaald, zijn titels I en III van toepassing.]1"}],"actor":{"text":"Operator of a crusher applying for an environmental permit or a registration under art. 4.8.2.","evidenceIds":["e1"]},"action":{"text":"Joins a registered management organisation before the permit or registration application; the organisation approves the art. 4.8.5 quality management system beforehand.","evidenceIds":["e1"]},"conditions":[{"text":"Applies before the environmental permit or registration application for a crusher under chapter 8.","evidenceIds":["e1"]},{"text":"Scope: chapter 8 of Title IV applies under art. 4.8.1 § 1 to the production and use of recycled aggregates applied durably that are either bound in another material with a binder or do not mix with the soil; § 5 also allows their temporary use on a worksite where they meet sections 4 and 5 of the chapter; and by § 6 recycled aggregates applied under chapter 9 of Title IV (use in or on the soil) also comply with chapter 8, except subsection 1 of section 4 and arts. 4.8.16-4.8.17. Section 2 (arts. 4.8.2-4.8.3, authorisations for producing recycled aggregates with a crusher) is not among the § 6 exceptions, so it also covers crushers producing aggregates for use in or on the soil under chapter 9. By § 7, titles I and III apply unless otherwise provided.","evidenceIds":["e2","e6","e7","e8"]}],"timing":[{"text":"In force from 1 August 2025 (inserted by the decree of 24 October 2024, art. 2); affiliation precedes the permit or registration application.","evidenceIds":["e1","e3"]},{"text":"Art. 4.8.5, to which § 5 refers for the quality management system, is future law in force only from 13 August 2027.","evidenceIds":["e4","e5"]}],"limitations":["Archived Justel consolidation of the Brudalex decree of 1 December 2016 (SHA-256 97fb31bc…; text updated to 13 February 2025 per its header), Dutch text. Whether the article is unchanged on 16 December 2026 was not verified beyond that consolidation; the own transitional provisions of the amending decree of 24 October 2024 are not in the consolidation and were not read.","How the prior approval of the art. 4.8.5 quality management system works between 1 August 2025 and 13 August 2027, while art. 4.8.5 is not yet in force, is not settled by the text. The registration of management organisations (other sections of chapter 8) was not read for this record.","LR5 improvement 2026-12-16: split from lk-f457ed41-dca2-4de8-b4e2-df6169a0e7b8 after both blind Opus initial reviews of package lp-874112277439f9c54183729c (run-lr5-opus-w20-8741-a f1 and -b f2, ATOMICITY) found that it joined the fixed-crusher permit, the registration of mobile and out-of-region crushers and the application requirements of art. 4.8.3; reviewer b (f1, SCOPE) found the chapter 8 scope of art. 4.8.1 § 1 missing, added here as a condition with a DEPENDS_ON edge to the scope record lk-b87d920d-5f09-43a2-ad79-8b7cc37f0daa. This record holds only art. 4.8.3 § 5 (prior affiliation and prior approval of the quality management system).","LR5 improvement 2026-12-16: the blind Opus final reviews run-lr5-opus-w20-g4-fa (f1, MAJOR) and -g4-fb (f1, MINOR) found the scope condition too narrow because it stated chapter 8 only through art. 4.8.1 § 1; verified in the archived art. 4.8.1 (passage p-988c73ae428f0b4152ed934a) that § 5 allows temporary worksite use and § 6 brings recycled aggregates applied under chapter 9 (in or on the soil) under chapter 8 except subsection 1 of section 4 and arts. 4.8.16-4.8.17, so section 2 (arts. 4.8.2-4.8.3) is not excepted. The scope condition now states §§ 1, 5, 6 and 7 with quoted evidence and no longer leaves crushing for chapter 9 uses undecided.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from brussels-brudalex-2016 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"authorityType":"LEGISLATION","legalValidity":{"entryIntoForce":{"status":"KNOWN","value":"2025-08-01","evidenceIds":["e3"],"note":"Inserted by the Brussels Government decree of 24 October 2024, art. 2; Justel gives entry into force on 1 August 2025."},"verifiedOn":"2026-12-16"},"relationships":[{"type":"SPLIT_FROM","target":"lk-f457ed41-dca2-4de8-b4e2-df6169a0e7b8","evidenceIds":["e1"],"note":"Atomic successor: art. 4.8.3 § 5 (prior affiliation with a registered management organisation)."},{"type":"DEPENDS_ON","target":"lk-b87d920d-5f09-43a2-ad79-8b7cc37f0daa","evidenceIds":["e2","e7"],"note":"Chapter 8 scope (art. 4.8.1, target record for §§ 1-5): the crusher duties concern the production of recycled aggregates covered by the chapter; § 6 (quoted here, not covered by the target) extends the chapter, including section 2, to aggregates applied under chapter 9."}]}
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

## lk-2f748e43-537e-4f5c-afdc-b927fb98bebf

- inputSha256: `9f68d2a977e948db9cc5d714b5ee3a7d39e1e7f0c3e5855054b836f506856efb`
- dependencyDigests: `{}`
- passages: brussels-brudalex-2016/p-08cb072e3683f74841c83075 (context), brussels-brudalex-2016/p-3d1aff8e368e19fcb750dfea (cited), brussels-brudalex-2016/p-24da6e437dd31243626e0195 (cited), brussels-brudalex-2016/p-59896b1a2d4b984ec4b76cdc (context), brussels-brudalex-2016/p-399537f03865a96254ff067e (cited), brussels-brudalex-2016/p-231e5160194f169022a34734 (context), brussels-brudalex-2016/p-a24cfb18f6175e92eeb493b2 (context), brussels-brudalex-2016/p-9855cc938a84708e66073f74 (context), brussels-brudalex-2016/p-4aee311ab360c9ed2c1f83c9 (cited)

```json
{"schemaVersion":"1.1.0","id":"lk-2f748e43-537e-4f5c-afdc-b927fb98bebf","kind":"obligation","title":"Brudalex art. 1.8 (waste report): collectors, dealers and brokers of waste, and operators of permitted waste collection or treatment facilities (except accessory collection facilities of art. 3.5.15), send Bruxelles Environnement each year before 15 March a waste report with annual totals per waste stream from the waste register; a waste holder's report distinguishes only by waste-list code, collector, receiving undertaking and D/R code; the Institute may also request a report from any person keeping a register under art. 1.7 § 1, selecting them and publishing the selection, the modalities and the date of submission on its website by 31 December of the preceding year; art. 1.8 entered into force on 1 January 2018","jurisdiction":"BE-BRU","regulatoryIds":["REG-c7c04735-ee42-4472-93d3-adda0b5d6c4a"],"evidence":[{"id":"e1","sourceId":"brussels-brudalex-2016","passageId":"p-3d1aff8e368e19fcb750dfea","quote":"§ 1. Het afvalstoffenrapport bevat minstens, de jaartotalen van de hoeveelheden voor elke afvalstroom opgenomen in het afvalstoffenregister per kalenderjaar, en maakt een onderscheid:"},{"id":"e2","sourceId":"brussels-brudalex-2016","passageId":"p-3d1aff8e368e19fcb750dfea","quote":"Het afvalstoffenrapport van de afvalstoffenhouder maakt enkel een onderscheid volgens punten 1, 4, 5 en 6 van de huidige paragraaf."},{"id":"e3","sourceId":"brussels-brudalex-2016","passageId":"p-3d1aff8e368e19fcb750dfea","quote":"§ 2. Het afvalstoffenrapport wordt jaarlijks vóór 15 maart van het jaar volgend op het rapportagejaar overgemaakt aan het Instituut door:\n1. de inzamelaar, handelaar en makelaar van afvalstoffen;\n2. de uitbater van een inzamel- of verwerkingsinrichting van afvalstoffen die onderworpen is aan het bekomen van een milieuvergunning, met uitzondering van de uitbater van een inrichting zoals omschreven in artikel 3.5.15, voor de afvalstoffen die hij inzamelt en/of verwerkt en als afvalstoffenhouder voor de afvalstoffen die hij produceert of bezit."},{"id":"e4","sourceId":"brussels-brudalex-2016","passageId":"p-3d1aff8e368e19fcb750dfea","quote":"§ 4. Het Instituut kan een afvalstoffenrapport van elke persoon vermeld in artikel 1.7 paragraaf 1, opvragen onder meer om gegevens te verzamelen over de productie en het beheer van afvalstoffen.\nIn dat geval maakt het Instituut een selectie van de personen die een afvalstoffenrapport dienen over te maken.\nZij publiceert op haar website uiterlijk op 31 december van het jaar voorafgaand aan het rapportagejaar:\n- de selectie van de personen;\n- de modaliteiten van het afvalstoffenrapport;"},{"id":"e5","sourceId":"brussels-brudalex-2016","passageId":"p-399537f03865a96254ff067e","quote":"§ 2. Artikel 1.8 treedt in werking op 1 januari 2018."},{"id":"e6","sourceId":"brussels-brudalex-2016","passageId":"p-24da6e437dd31243626e0195","quote":"- de datum van indiening."},{"id":"e7","sourceId":"brussels-brudalex-2016","passageId":"p-4aee311ab360c9ed2c1f83c9","quote":"§ 1. Het afvalstoffenregister wordt bijgehouden door:\n1. de afvalstoffenhouder van ander dan huishoudelijk afval voor de afvalstoffen die hij produceert of bezit;"},{"id":"e8","sourceId":"brussels-brudalex-2016","passageId":"p-24da6e437dd31243626e0195","quote":"§ 5. Het afvalstoffenrapport wordt aan het Instituut overgemaakt [1 ...]1via elektronische weg volgens de vorm en de modaliteiten bepaald door het Instituut."}],"actor":{"text":"Collectors, dealers and brokers of waste; operators of permitted waste collection or treatment facilities; and any person keeping a waste register under art. 1.7 § 1 whom Bruxelles Environnement selects.","evidenceIds":["e3","e4","e7"]},"action":{"text":"Send a waste report with the calendar-year totals per waste stream recorded in the waste register.","evidenceIds":["e1","e3"]},"conditions":[{"text":"A selected waste holder's report distinguishes only by waste-list code, collector/dealer/broker, receiving undertaking and D or R code.","evidenceIds":["e2"]},{"text":"For persons of art. 1.7 § 1 outside § 2 the duty arises only if the Institute selects them; it publishes the selection, the modalities of the report and the date of submission on its website by 31 December of the year before the reporting year.","evidenceIds":["e4","e6"]},{"text":"The persons of art. 1.7 § 1 include the holder of non-household waste, for the waste it produces or holds.","evidenceIds":["e7"]},{"text":"The report is sent to the Institute electronically, in the form and under the modalities it sets (§ 5).","evidenceIds":["e8"]}],"exceptions":[{"text":"The operator of an accessory collection facility of art. 3.5.15 is excluded from the § 2 duty.","evidenceIds":["e3"]}],"timing":[{"text":"Persons of § 2: yearly, before 15 March of the year following the reporting year. Selected persons of § 4: on the date of submission the Institute publishes. Art. 1.8 in force from 1 January 2018.","evidenceIds":["e3","e5","e6"]}],"limitations":["Archived Justel consolidation of the Brudalex decree of 1 December 2016 (SHA-256 97fb31bc…; text updated to 13 February 2025 per its header), Dutch text. Art. 1.8 carries amendment markers of the decree of 23 June 2022 (in force 8 August 2022) in § 1, point 3 and in § 5; § 3 (report per registered office or per operating site) and § 6 (model report) are not covered. Whether this wording is in force on 9 December 2026 was not verified.","Art. 1.7 § 1 (same archived source) lists who keeps a waste register: the holder of non-household waste, the carrier, the collector, dealer and broker, the operator of a collection or treatment facility and, since 1 August 2025, the producer of recycled aggregates and the end user of recycled aggregates and soils. A construction company holding non-household waste is therefore among the persons the Institute may select under § 4; whether it has been selected in a given year is not in the text.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from brussels-brudalex-2016 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## lk-31b95933-0720-4fbb-8739-f8a083e9c7a9

- inputSha256: `9688e42e9f9622daa7fbb885934c26272a4cdffef5db7da4230eb434462678b5`
- dependencyDigests: `{}`
- passages: brussels-brudalex-2016/p-7dd31382994bb1b5a799163f (context), brussels-brudalex-2016/p-9ce88e7f7a492fa2aa7e3b95 (cited), brussels-brudalex-2016/p-4a925b773632311443dfadba (context), brussels-brudalex-2016/p-09ba135e98446bd488384955 (context), brussels-brudalex-2016/p-4dfcdd07287c93158e825a6c (cited), brussels-brudalex-2016/p-e7ba63b6da01b9ecd1bc4f86 (context), brussels-brudalex-2016/p-59896b1a2d4b984ec4b76cdc (context), brussels-brudalex-2016/p-399537f03865a96254ff067e (cited), brussels-brudalex-2016/p-231e5160194f169022a34734 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-31b95933-0720-4fbb-8739-f8a083e9c7a9","kind":"definition","title":"Brudalex art. 5.3 § 1 (2016 amendment of the Brussels risk-activity list of 17 December 2009), rubric 22 as inserted: stores of sludge with a storage area up to 100 m² (22.1, class 1C), stores of sludge and/or excavated soil above 100 m² (22.2, class 1B) and treatment installations, including collection, of sludge and/or excavated soil (22.3) are listed as risk activities, but stores of and the treatment of sludge and/or excavated soil not exceeding the intervention values are not considered risk activities","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-c7c04735-ee42-4472-93d3-adda0b5d6c4a"],"evidence":[{"id":"e1","sourceId":"brussels-brudalex-2016","passageId":"p-9ce88e7f7a492fa2aa7e3b95","quote":"Art. 5.3. Wijziging van het besluit van 17 december 2009 van de Brusselse Hoofdstedelijke Regering tot vaststelling van de lijst van de risicoactiviteiten\n§ 1. De rubrieken nr. 22, nr. 33, nr. 45, nr. 46, en nr. 103 van de bijlage bij het besluit van 17 december 2009 van de Brusselse Hoofdstedelijke Regering tot vaststelling van de lijst van de risicoactiviteiten worden respectievelijk vervangen door volgende rubrieken:"},{"id":"e2","sourceId":"brussels-brudalex-2016","passageId":"p-9ce88e7f7a492fa2aa7e3b95","quote":"22.1 Opslagplaatsen voor slib met een voor opslag bestemde totale oppervlakte tot en met 100 m Dépôts de boues dont la surface totale destinée au stockage sur le site est inférieure ou égale à 100 m 1C Boues, terres excavées (dépôt)/Slib, uitgegraven grond (opslag) Worden niet als risicoactiveiten beschouwd : de opslagplaatsen voor en de verwerking van slib en/of uitgegraven grond die de interventienormen niet overschrijden Ne sont pas considérées comme activité à risque : les dépôts de et le traitement de boues et/ou de terres excavées ne dépassant pas les normes d'intervention"},{"id":"e3","sourceId":"brussels-brudalex-2016","passageId":"p-9ce88e7f7a492fa2aa7e3b95","quote":"22.2 Opslagplaatsen voor slib en/of uitgegraven grond met een voor opslag bestemde totale oppervlakte van meer dan 100 m"},{"id":"e4","sourceId":"brussels-brudalex-2016","passageId":"p-9ce88e7f7a492fa2aa7e3b95","quote":"22.3 Verwerkingsinrichting, met inbegrip van de inzameling, van slib en/of uitgegraven grond"},{"id":"e5","sourceId":"brussels-brudalex-2016","passageId":"p-4dfcdd07287c93158e825a6c","quote":"Publicatie: 13 januari 2017\nNummer: 2016031801\nbladzijde: 1806\nDossiernummer: 2016-12-01/33\nInwerkingtreding : 23 januari 2017"},{"id":"e6","sourceId":"brussels-brudalex-2016","passageId":"p-399537f03865a96254ff067e","quote":"Art. 5.7. § 1 Huidig besluit treedt in werking 10 dagen na zijn publicatie in het Belgisch Staatsblad."}],"actor":{"text":"Operator of a store or treatment installation for sludge or excavated soil in the Brussels-Capital Region (for example a contractor's excavated-soil store), and the holder of the land where it is run.","evidenceIds":["e2","e3","e4"]},"action":{"text":"Determines whether the store or treatment installation is a risk activity under rubric 22 of the risk-activity list, as inserted by Brudalex art. 5.3.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"The activity is a store of sludge up to 100 m² (22.1), a store of sludge and/or excavated soil above 100 m² (22.2), or a treatment installation, including collection, for sludge and/or excavated soil (22.3).","evidenceIds":["e2","e3","e4"]}],"exceptions":[{"text":"Stores of and the treatment of sludge and/or excavated soil not exceeding the intervention values are not considered risk activities.","evidenceIds":["e2"]}],"timing":[{"text":"Inserted by Brudalex, in force from 23 January 2017 (ten days after publication on 13 January 2017).","evidenceIds":["e5","e6"]}],"quantities":[{"text":"Storage-area threshold of 100 m² between rows 22.1 and 22.2.","evidenceIds":["e2","e3"]}],"limitations":["Archived Justel consolidation of the Brudalex decree of 1 December 2016 (SHA-256 97fb31bc…; text updated to 13 February 2025 per its header), Dutch text. Art. 5.3 is an amending provision of the decree of 17 December 2009 listing risk activities under the Brussels soil ordinance; this record states the row as inserted in 2016. The consolidated risk-activity list is not archived; whether the row still reads so on 16 December 2026 is UNKNOWN, and the record does not present it as the current list.","Reading of the table: the limitation 'not exceeding the intervention values' stands in the row of 22.1 but names stores and treatment of sludge and/or excavated soil, so it is read as covering rubric 22 as a whole; the text does not say so in words. Row 22.1 names sludge only; an excavated-soil store of 100 m² or less is not named in rubric 22, and this record does not decide its status. The intervention values (normes d'intervention) are set under the soil ordinance, not read here.","The consequences of a risk activity under the Brussels soil ordinance of 5 March 2009 (soil investigations at start, end or transfer) and the classification consequences under the environmental-permits ordinance are not read here.","LR5 improvement 2026-12-16: split from lk-0a5376fc-9b02-4ee0-884a-451e652c02c2 after both blind Opus initial reviews of package lp-874112277439f9c54183729c (run-lr5-opus-w20-8741-a and -b, finding f1 ATOMICITY) found that it joined four independently amendable rows of the risk-activity list (rubrics 22, 45.3, 47 and 51); the MINOR CURRENCY finding is handled by keeping the list currency UNKNOWN (legalValidity.applicationUntil) and phrasing the title as the row inserted by art. 5.3. This record holds only the rubric 22 row.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from brussels-brudalex-2016 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"authorityType":"LEGISLATION","legalValidity":{"publication":{"status":"KNOWN","value":"2017-01-13","evidenceIds":["e5"],"note":"Justel header: published 13 January 2017."},"entryIntoForce":{"status":"KNOWN","value":"2017-01-23","evidenceIds":["e5","e6"],"note":"Art. 5.7 § 1: in force ten days after publication; Justel gives 23 January 2017."},"applicationUntil":{"status":"UNKNOWN","note":"Art. 5.3 only amended the Brussels Government decree of 17 December 2009 listing risk activities (consolidated list); the consolidated list is not archived, so whether this row still reads so on 16 December 2026, or was amended or replaced, is unknown."},"verifiedOn":"2026-12-16"},"relationships":[{"type":"SPLIT_FROM","target":"lk-0a5376fc-9b02-4ee0-884a-451e652c02c2","evidenceIds":["e1","e2"],"note":"Atomic successor: rubric 22 row of the risk-activity list as inserted by Brudalex art. 5.3 § 1."}]}
```

## lk-349a1333-7f41-4ac3-aee0-3d21d7aab860

- inputSha256: `06c0c40276905ecff29028e91e6526bb234cce3d418083db0ee7fb410f09a1c0`
- dependencyDigests: `{}`
- passages: brussels-brudalex-2016/p-9579f9329d1047f194dfcd99 (context), brussels-brudalex-2016/p-fa382d4d313919620bff90c8 (cited), brussels-brudalex-2016/p-895a0d6ef656bb76996426f5 (context), brussels-brudalex-2016/p-22d6367c346d1230dc2b645c (cited), brussels-brudalex-2016/p-d8133f9b5bb48f3aa4ca2009 (cited), brussels-brudalex-2016/p-9e1b1028128622acbb289bf6 (context), brussels-brudalex-2016/p-09ba135e98446bd488384955 (context), brussels-brudalex-2016/p-4dfcdd07287c93158e825a6c (cited), brussels-brudalex-2016/p-e7ba63b6da01b9ecd1bc4f86 (context), brussels-brudalex-2016/p-59896b1a2d4b984ec4b76cdc (context), brussels-brudalex-2016/p-399537f03865a96254ff067e (cited), brussels-brudalex-2016/p-231e5160194f169022a34734 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-349a1333-7f41-4ac3-aee0-3d21d7aab860","kind":"threshold","title":"Brudalex art. 5.1 § 1 (2016 replacement of rubrics of the Brussels classified-installations list of 4 March 1999), rubric 48 as inserted: installations or equipment for the mechanical treatment of non-hazardous waste (for example a crusher), except installations under rubric 44, are class 2 for a total motive power from 2 to 20 kW and class 1B above 20 kW","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-c7c04735-ee42-4472-93d3-adda0b5d6c4a"],"evidence":[{"id":"e1","sourceId":"brussels-brudalex-2016","passageId":"p-fa382d4d313919620bff90c8","quote":"Art. 5.1. Wijziging van het besluit van de Brusselse Hoofdstedelijke Regering van 4 maart 1999 tot vaststelling van de ingedeelde inrichtingen van klasse IB, IC, ID, II en III met toepassing van artikel 4 van de ordonnantie van 5 juni 1997 betreffende de milieuvergunningen\n§ 1. De rubrieken nr. 22, nr 28, nr. 33, nr. 41, nr. 44, nr. 45, nr. 46, nr. 47, nr. 48, nr. 49, nr. 50, nr. 51 en nr.103 van de bijlage van het besluit van de Brusselse Hoofdstedelijke Regering van 4 maart 1999 tot vaststelling van de ingedeelde inrichtingen van klasse IB, IC, ID, II en III met toepassing van artikel 4 van de ordonnantie van 5 juni 1997 betreffende de milieuvergunningen worden respectievelijk door volgende rubrieken vervangen:"},{"id":"e2","sourceId":"brussels-brudalex-2016","passageId":"p-22d6367c346d1230dc2b645c","quote":"48 Inrichtingen of uitrustingen voor de mechanische verwerking van niet gevaarlijke afvalstoffen, met uitzondering van inrichtingen die onder rubriek 44 vallen, met een totale drijfkracht: Installations ou équipements pour le traitement mécanique de déchets non dangereux, à l'exception des installations reprises à la rubrique 44, dont la force motrice totale est : Déchets non dangereux (traitement mécanique)"},{"id":"e3","sourceId":"brussels-brudalex-2016","passageId":"p-d8133f9b5bb48f3aa4ca2009","quote":"Niet gevaarlijke afvalstoffen (mechanische verwerking)\nA van 2 tot en met 20 kW A comprise entre 2 et 20 kW 2\nB van meer dan 20 kW B supérieure à 20 kW 1B"},{"id":"e4","sourceId":"brussels-brudalex-2016","passageId":"p-4dfcdd07287c93158e825a6c","quote":"Publicatie: 13 januari 2017\nNummer: 2016031801\nbladzijde: 1806\nDossiernummer: 2016-12-01/33\nInwerkingtreding : 23 januari 2017"},{"id":"e5","sourceId":"brussels-brudalex-2016","passageId":"p-399537f03865a96254ff067e","quote":"Art. 5.7. § 1 Huidig besluit treedt in werking 10 dagen na zijn publicatie in het Belgisch Staatsblad."}],"actor":{"text":"Operator of installations or equipment for the mechanical treatment of non-hazardous waste in the Brussels-Capital Region (for example a fixed crusher for construction and demolition rubble).","evidenceIds":["e2"]},"action":{"text":"Treats the installation as a classified installation of class 2 (2 to 20 kW) or class 1B (above 20 kW total motive power).","evidenceIds":["e2","e3"]},"conditions":[{"text":"Mechanical treatment of non-hazardous waste: sub-rubric A from 2 to 20 kW total motive power class 2; sub-rubric B above 20 kW class 1B.","evidenceIds":["e2","e3"]}],"exceptions":[{"text":"Installations under rubric 44 (sorting and preparation for reuse) are excluded.","evidenceIds":["e2"]}],"timing":[{"text":"Inserted by Brudalex, in force from 23 January 2017 (ten days after publication on 13 January 2017).","evidenceIds":["e4","e5"]}],"quantities":[{"text":"2 kW and 20 kW total motive power.","evidenceIds":["e3"]}],"limitations":["Archived Justel consolidation of the Brudalex decree of 1 December 2016 (SHA-256 97fb31bc…; text updated to 13 February 2025 per its header), Dutch text. Art. 5.1 is an amending provision: it replaced rubrics of the annex to the Brussels Government decree of 4 March 1999 listing classified installations of classes IB, IC, ID, II and III under art. 4 of the environmental-permits ordinance of 5 June 1997; this record states the row as inserted in 2016. The consolidated classification list is not archived; whether the row still reads so on 16 December 2026 is UNKNOWN, and the record does not present it as the current list. The permit or declaration consequences of each class (permits ordinance of 5 June 1997) are not read here.","Brudalex art. 4.8.2 § 1 (from 1 August 2025) subjects a fixed crusher in Brussels to an environmental permit for rubric 48 (recorded in lk-cc9dabfc-c795-4a70-9abf-4275a6f469cb); mobile crushers on building and demolition sites register instead under art. 4.8.2 § 2 (lk-70015619-4f26-4909-8d8f-ab850f25c646). Below 2 kW the row sets no class; this record does not decide the status of such equipment. Whether a temporary store or installation on a building or demolition worksite is a separate classified installation or part of the rubric 28 worksite (which includes installations of other rubrics, with listed exceptions; see lk-51093f40-687c-4f16-88f8-18d92426e728) is not resolved.","LR5 improvement 2026-12-16: split from lk-38f9f27b-e868-4e46-a059-01a3750168f8 after both blind Opus initial reviews of package lp-874112277439f9c54183729c (run-lr5-opus-w20-8741-a and -b, finding f1 ATOMICITY) found that it joined the classification rows of several independently amendable rubrics (22, 45.1, 47, 48, 51); the MINOR CURRENCY finding (reviewer b) is handled by keeping the list currency UNKNOWN and phrasing the title as the row inserted by art. 5.1. Values re-checked against the art. 5.1 table. This record holds only row 48.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from brussels-brudalex-2016 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"authorityType":"LEGISLATION","legalValidity":{"publication":{"status":"KNOWN","value":"2017-01-13","evidenceIds":["e4"],"note":"Justel header: published 13 January 2017."},"entryIntoForce":{"status":"KNOWN","value":"2017-01-23","evidenceIds":["e4","e5"],"note":"Art. 5.7 § 1: in force ten days after publication; Justel gives 23 January 2017."},"applicationUntil":{"status":"UNKNOWN","note":"Art. 5.1 only amended the Brussels Government decree of 4 March 1999 listing classified installations (consolidated list); the consolidated list is not archived, so whether this row still reads so on 16 December 2026, or was amended or replaced, is unknown."},"verifiedOn":"2026-12-16"},"relationships":[{"type":"SPLIT_FROM","target":"lk-38f9f27b-e868-4e46-a059-01a3750168f8","evidenceIds":["e1","e2"],"note":"Atomic successor: rubric 48 (mechanical treatment of non-hazardous waste) of the classification list as inserted by Brudalex art. 5.1 § 1."}]}
```

## lk-41befcf4-e1af-4d46-a39e-77d89d33971a

- inputSha256: `b578fa5f7e5b1fe07dc38d6440a2b076c5b3864314fce5e21bcad71772be19cb`
- dependencyDigests: `{}`
- passages: brussels-brudalex-2016/p-f0f9987fce4c41dd4bedde18 (context), brussels-brudalex-2016/p-6c6119eeb7a4a70e2a61e28b (cited), brussels-brudalex-2016/p-acebd09b5b612318ffb3d40f (cited), brussels-brudalex-2016/p-b3e09bfb412663a20dd55ada (context)

```json
{"schemaVersion":"1.1.0","id":"lk-41befcf4-e1af-4d46-a39e-77d89d33971a","kind":"obligation","title":"Brudalex art. 4.8.4 (future law from 13 August 2027, crushers): the crusher has a web-based information system linked to GPS that sends its position, activity status and production period to a central server followed by the registered management organisation and accessible to Bruxelles Environnement; a mobile crusher on a building or demolition site processes only rubble from that site; the crusher operator accepts only rubble that is not harmful and yields acceptable end-of-waste materials, tests asphalt rubble with the PAH spray test, and refuses rubble containing tar-containing asphalt, roofing, railway ballast, fly or bottom ash or slag, rubble visually or organoleptically contaminated with asbestos (or suspect materials), tar or other hazardous substances, rubble from fire sites or soil-remediation works, and rubble with more than 5% (mass) gypsum, glass, wood, aerated concrete and plastics","jurisdiction":"BE-BRU","regulatoryIds":["REG-c7c04735-ee42-4472-93d3-adda0b5d6c4a"],"evidence":[{"id":"e1","sourceId":"brussels-brudalex-2016","passageId":"p-6c6119eeb7a4a70e2a61e28b","quote":"Art. 4.8.4.TOEKOMSTIG_RECHT.\n[1 § 1. De breker beschikt over een webgebaseerd informatiesysteem dat gekoppeld is met een GPS-volgsysteem dat autonoom en draadloos informatie doorstuurt naar een centrale server die door de geregistreerde beheerorganisatie opgevolgd wordt. Deze informatie omvat minstens:\n1. de correcte positie van de installatie;\n2. de activiteitsstatus van de installatie;\n3. de productieperiode."},{"id":"e2","sourceId":"brussels-brudalex-2016","passageId":"p-6c6119eeb7a4a70e2a61e28b","quote":"§ 2. Leefmilieu Brussel kan te allen tijde de gegevens van deze centrale server raadplegen."},{"id":"e3","sourceId":"brussels-brudalex-2016","passageId":"p-6c6119eeb7a4a70e2a61e28b","quote":"§ 3. Een mobiele breker op een bouw- of sloopwerf verwerkt enkel puin van de desbetreffende werf."},{"id":"e4","sourceId":"brussels-brudalex-2016","passageId":"p-6c6119eeb7a4a70e2a61e28b","quote":"§ 4. Alleen puin dat niet schadelijk is voor het milieu en de gezondheid en dat na verwerking milieuhygiënische en bouwtechnische verantwoorde eindeafvalmaterialen oplevert, wordt aanvaard door de uitbater van de breker.\nAsfaltpuin wordt bij aanvaarding door de uitbater van de breker bijkomend gecontroleerd met de PAK-spraytest. Leefmilieu Brussel kan de technische details voor deze test bepalen via een code van goede praktijken.\n§ 5. Het puin bevat de volgende stoffen en materialen niet:\n1. teerhoudend asfalt;\n2. roofing;\n3. spoorwegballast;\n4. vlieg- en bodemassen, slakken.\nHet puin is niet:\n1. visueel of organoleptisch verontreinigd met asbestvezels of asbestverdachte materialen, teer, andere gevaarlijke afvalstoffen en verontreinigende stoffen zoals roet, loodhoudende verven, minerale oliën, ...;\n2. afkomstig van een site waar een brand heeft plaatsgevonden;\n3. afkomstig van bodembehandelingswerken conform de ordonnantie bodem;\n4. fysisch verontreinigd met meer dan 5 % (massa/massa) van gips, glas, hout, cellenbeton en kunststoffen.\nDe fysische verontreiniging van het puin met grond en zand mag de productie van conforme gerecycleerde granulaten in de installatie niet belemmeren. De criteria worden vastgelegd in het kwaliteitbeheersysteem."},{"id":"e5","sourceId":"brussels-brudalex-2016","passageId":"p-acebd09b5b612318ffb3d40f","quote":"§ 6. Andere stoffen in een hoeveelheid waarmee de kwaliteit van de gerecycleerde granulaten in gevaar kan komen, zoals bepaald in artikel 4.8.7, zijn verboden.]1\n----------\n(1)<BESL 2024-10-24/16, art. 2, 006; Inwerkingtreding : 13-08-2027>"}],"actor":{"text":"Operator of a crusher producing recycled aggregates for the Brussels-Capital Region, including a mobile crusher on a building or demolition site.","evidenceIds":["e1","e3"]},"action":{"text":"Equips the crusher with a GPS-linked web information system; on a site, crushes only that site's rubble; accepts only rubble meeting § 4-§ 6 and tests asphalt rubble with the PAH spray test.","evidenceIds":["e1","e3","e4","e5"]},"conditions":[{"text":"The system sends at least the installation's correct position, activity status and production period to a central server followed by the registered management organisation; Bruxelles Environnement may consult it at any time.","evidenceIds":["e1","e2"]}],"timing":[{"text":"Future law (TOEKOMSTIG_RECHT), in force from 13 August 2027.","evidenceIds":["e1","e5"]}],"quantities":[{"text":"Rubble physically contaminated with more than 5% (mass/mass) of gypsum, glass, wood, aerated concrete and plastics is refused.","evidenceIds":["e4"]}],"limitations":["Archived Justel consolidation of the Brudalex decree of 1 December 2016 (SHA-256 97fb31bc…; text updated to 13 February 2025 per its header), Dutch text. Future law: art. 4.8.4 in this wording applies from 13 August 2027, not on 9 December 2026; the archived copy holds no earlier or current version of art. 4.8.4 (the whole of section 3 of chapter 8, arts. 4.8.4 to 4.8.17, is marked future law), so until that date the acceptance rules for rubble are not in Brudalex chapter 8.","The PAH spray test details are left to a code of good practice of Bruxelles Environnement; the 'other substances' of § 6 refer to art. 4.8.7 (separate proposition).","For a demolition contractor the practical consequence is upstream: rubble offered to a crusher must be free of the listed materials, which presupposes selective demolition; that inference is not in the text.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from brussels-brudalex-2016 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## lk-424a1d22-cd37-4249-bc75-9a5a863f8d3f

- inputSha256: `4fc28cb50f275df0bc910231b269009d1bdbb3a3f769c28b0ba0e96bf1c98c23`
- dependencyDigests: `{}`
- passages: brussels-brudalex-2016/p-9479798557988f5e681afbaa (context), brussels-brudalex-2016/p-96bfe3910bfccad5f3425b61 (cited), brussels-brudalex-2016/p-196625405a71e5e6ddee906f (context)

```json
{"schemaVersion":"1.1.0","id":"lk-424a1d22-cd37-4249-bc75-9a5a863f8d3f","kind":"prohibition","title":"Brudalex art. 4.8.8 (future law from 13 August 2027, use of recycled aggregates): using recycled aggregates in a 'special zone' as defined in annex 3 of the Brussels decree of 29 March 2018 on intervention and remediation standards is prohibited, and the thickness of the applied layer is limited to what is strictly necessary for the construction project","jurisdiction":"BE-BRU","regulatoryIds":["REG-c7c04735-ee42-4472-93d3-adda0b5d6c4a"],"evidence":[{"id":"e1","sourceId":"brussels-brudalex-2016","passageId":"p-96bfe3910bfccad5f3425b61","quote":"Art. 4.8.8.TOEKOMSTIG_RECHT.\n[1 Gebruik\n§ 1. Het gebruik van gerecycleerde granulaten in een \"Bijzondere zone\", zoals bepaald in bijlage 3 van het besluit van de Brusselse Hoofdstedelijke Regering van 29 maart 2018 tot vaststelling van de interventienormen en saneringsnormen, is verboden."},{"id":"e2","sourceId":"brussels-brudalex-2016","passageId":"p-96bfe3910bfccad5f3425b61","quote":"§ 2. De dikte van de aangebrachte laag van gerecycleerde granulaten is beperkt tot het strikt noodzakelijke in het kader van het bouwproject.]1"},{"id":"e3","sourceId":"brussels-brudalex-2016","passageId":"p-96bfe3910bfccad5f3425b61","quote":"(1)<Ingevoegd bij BESL 2024-10-24/16, art. 2, 006; Inwerkingtreding : 13-08-2027>"}],"actor":{"text":"User of recycled aggregates under chapter 8 in the Brussels-Capital Region (contractor, client, designer).","evidenceIds":["e1"]},"action":{"text":"Does not use recycled aggregates in a special zone and limits the layer thickness to what the construction project strictly needs.","evidenceIds":["e1","e2"]},"timing":[{"text":"Future law (TOEKOMSTIG_RECHT), in force from 13 August 2027.","evidenceIds":["e1","e3"]}],"limitations":["Archived Justel consolidation of the Brudalex decree of 1 December 2016 (SHA-256 97fb31bc…; text updated to 13 February 2025 per its header), Dutch text. Future law: applies from 13 August 2027, not on 9 December 2026. Annex 3 of the decree of 29 March 2018 (which parcels are a 'special zone') was not read.","For aggregates used in or on the soil, art. 4.9.5 § 2 (in force since 1 August 2025) sets a similar special-zone ban and thickness limit (separate proposition).","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from brussels-brudalex-2016 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## lk-42fec2de-ed96-4293-afd9-a796190dd23a

- inputSha256: `292487711d0dd34d06220b33beae5de3a6d47a63eeb5a67c02e313dc68f54418`
- dependencyDigests: `{}`
- passages: brussels-waste-ordinance-2012/p-fd271a235cb26e82f58a86a8 (context), brussels-waste-ordinance-2012/p-aca1393f2d7c7b10b479c5bb (cited), brussels-waste-ordinance-2012/p-b44a1643924adf05c3612ada (cited), brussels-waste-ordinance-2012/p-ca040541fdc651c0d9bf9f56 (context), brussels-brudalex-2016/p-da344e4a8db687faaa2292fa (context), brussels-brudalex-2016/p-3e7cb22a324b8c7f6f9c008c (cited), brussels-brudalex-2016/p-8a8c23d6a792ded19845b76e (cited), brussels-brudalex-2016/p-8965177a059f3d222a656328 (cited), brussels-brudalex-2016/p-cba703c6d50ca7b1812ef74d (context)

```json
{"schemaVersion":"1.1.0","id":"lk-42fec2de-ed96-4293-afd9-a796190dd23a","kind":"obligation","title":"Brussels waste ordinance art. 19, §§ 2-5 and 7: every waste producer or holder must sort its waste under the applicable rules; waste is collected separately where needed and not mixed with waste of different properties; separate collection is compulsory for paper, cardboard, metal, plastic, glass and hazardous household waste, for biowaste from 31 December 2023 and for textiles from 1 January 2025","jurisdiction":"BE-BRU","regulatoryIds":["REG-c7c04735-ee42-4472-93d3-adda0b5d6c4a"],"evidence":[{"id":"e1","sourceId":"brussels-waste-ordinance-2012","passageId":"p-aca1393f2d7c7b10b479c5bb","quote":"Elke producent of houder van afvalstoffen is verplicht zijn afval te sorteren in overeenstemming met de vigerende reglementering."},{"id":"e2","sourceId":"brussels-waste-ordinance-2012","passageId":"p-aca1393f2d7c7b10b479c5bb","quote":"De afvalstoffen worden gescheiden ingezameld indien dit noodzakelijk is om het afvalbeheer conform te stellen met artikelen 6, 17, 21 of 22 en indien het de voorbereiding voor hergebruik, recycling of andere behandelingen voor nuttige toepassing vergemakkelijkt of verbetert.\nZe worden niet gemengd met andere afvalstoffen of materialen die andere eigenschappen hebben."},{"id":"e3","sourceId":"brussels-waste-ordinance-2012","passageId":"p-aca1393f2d7c7b10b479c5bb","quote":"Onder voorbehoud van paragraaf 3 is de gescheiden inzameling verplicht voor :\n1° papier ;\n2° karton ;\n3° metaal ;\n4° plastic ;\n5° glas ;\n6° gevaarlijke huishoudelijke afvalstoffen ;]2\n[3 7° bioafval ;]3\n[4 8° textiel."},{"id":"e4","sourceId":"brussels-waste-ordinance-2012","passageId":"p-aca1393f2d7c7b10b479c5bb","quote":"De Regering bepaalt de regels voor het afvalbeheer en kan de verplichting inzake gescheiden inzameling uitbreiden"},{"id":"e5","sourceId":"brussels-waste-ordinance-2012","passageId":"p-aca1393f2d7c7b10b479c5bb","quote":"De Minister tot wiens bevoegdheid het leefmilieu behoort mag afwijkingen van paragraaf 3 toestaan, mits aan ten minste een van de volgende voorwaarden wordt voldaan :"},{"id":"e6","sourceId":"brussels-waste-ordinance-2012","passageId":"p-b44a1643924adf05c3612ada","quote":"c) gescheiden inzameling is technisch niet haalbaar wanneer rekening wordt gehouden met goede praktijken op het gebied van afvalinzameling ;"},{"id":"e7","sourceId":"brussels-waste-ordinance-2012","passageId":"p-b44a1643924adf05c3612ada","quote":"(3)<ORD 2021-05-06/01, art. 11,c, 008; Inwerkingtreding : 31-12-2023>"},{"id":"e8","sourceId":"brussels-waste-ordinance-2012","passageId":"p-b44a1643924adf05c3612ada","quote":"(4)<ORD 2021-05-06/01, art. 11,c, 008; Inwerkingtreding : 01-01-2025>"},{"id":"e9","sourceId":"brussels-brudalex-2016","passageId":"p-3e7cb22a324b8c7f6f9c008c","quote":"Conform artikel 19 van de ordonnantie afvalstoffen sorteert de afvalstoffenhouder van andere dan huishoudelijke afvalstoffen de volgende stromen:"},{"id":"e10","sourceId":"brussels-brudalex-2016","passageId":"p-3e7cb22a324b8c7f6f9c008c","quote":"5. gevaarlijke afvalstoffen;"},{"id":"e11","sourceId":"brussels-brudalex-2016","passageId":"p-3e7cb22a324b8c7f6f9c008c","quote":"8. metaalafvalstoffen;\n9. houtafvalstoffen;\n10. afvalstoffen van harde kunststoffen;\n11. afvalstoffen van geëxpandeerd polystyreen;\n12. afvalstoffen van plasticfolie andere dan de afvalstoffen bedoeld in punt 1;"},{"id":"e12","sourceId":"brussels-brudalex-2016","passageId":"p-3e7cb22a324b8c7f6f9c008c","quote":"16. puin]1."},{"id":"e13","sourceId":"brussels-brudalex-2016","passageId":"p-3e7cb22a324b8c7f6f9c008c","quote":"De afvalstoffenhouder sorteert de afvalstoffen opgenomen in hoofdstuk 17 van de lijst van afvalstoffen of vervoert ze of laat ze vervoeren naar een toegelaten verwerkingsinrichting voor uitsortering."},{"id":"e14","sourceId":"brussels-brudalex-2016","passageId":"p-8a8c23d6a792ded19845b76e","quote":"De houder van afvalstoffen geproduceerd op bouw- en afbraakwerven die niet meldings- of milieuvergunningsplichtig zijn in de zin van de ordonnantie milieuvergunningen, is niet onderworpen aan de bepalingen van § 1 met uitzondering van de sortering van de gevaarlijke afvalstoffen."},{"id":"e15","sourceId":"brussels-brudalex-2016","passageId":"p-8a8c23d6a792ded19845b76e","quote":"(1)<BESL 2022-06-23/14, art. 1.29, 005; Inwerkingtreding : 08-08-2022>"},{"id":"e16","sourceId":"brussels-brudalex-2016","passageId":"p-8965177a059f3d222a656328","quote":"mogen in dezelfde container of in hetzelfde vervoersmiddel verzameld worden, voor zover deze stromen van elkaar gescheiden worden in verschillende houders.]1"},{"id":"e17","sourceId":"brussels-brudalex-2016","passageId":"p-8965177a059f3d222a656328","quote":"(1)<BESL 2024-10-24/16, art. 1.17, 006; Inwerkingtreding : 01-08-2025>"}],"actor":{"text":"Every producer or holder of waste, which on a reading of art. 3 includes a contractor producing construction and demolition waste.","evidenceIds":["e1"]},"action":{"text":"Must sort its waste in accordance with the applicable regulations; waste is collected separately where needed for proper management and is not mixed with other waste or materials with different properties.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Separate collection is compulsory for paper, cardboard, metal, plastic, glass, hazardous household waste, biowaste and textiles, subject to § 3.","evidenceIds":["e3"]},{"text":"The Government sets the waste-management rules and may extend separate collection to other categories; the detailed sorting duties for construction sites are in implementing decrees (such as Brudalex), not in this article.","evidenceIds":["e4"]},{"text":"Brudalex art. 3.7.1, § 1 (wording in force from 8 August 2022 per its footnote) lists sixteen streams that the holder of non-household waste sorts under art. 19, among them hazardous waste, metal, wood, hard plastics, expanded polystyrene, plastic film other than packaging, and rubble (puin). § 2: the holder sorts the waste of chapter 17 of the waste list or takes it, or has it taken, to a permitted treatment installation for sorting.","evidenceIds":["e9","e10","e11","e12","e13","e15"]},{"text":"Brudalex art. 3.7.2 (in force 1 August 2025 per its footnote): the streams of art. 3.7.1, § 1 collected in the Region may be gathered in the same container or vehicle if they are kept apart in separate receptacles.","evidenceIds":["e16","e17"]}],"exceptions":[{"text":"The Minister for the environment may grant derogations from separate collection under § 3 if one of the listed conditions is met, for example where separate collection is technically not feasible given good practice.","evidenceIds":["e5","e6"]},{"text":"Brudalex art. 3.7.1, § 3: the holder of waste produced on construction and demolition sites that are not subject to a declaration or an environmental permit under the environmental permits ordinance is exempt from § 1, except for sorting hazardous waste.","evidenceIds":["e14"]}],"timing":[{"text":"Biowaste was added with effect from 31 December 2023 and textiles from 1 January 2025, per the footnotes.","evidenceIds":["e7","e8"]}],"limitations":["Research package rq-928bceffd63ccb9ba072d955b83e045e (batch P1-104). Source: Brussels ordinance of 14 June 2012 on waste, Dutch consolidated text (Justel) with amendments up to 18 February 2025 as archived; whether a later amendment changed the quoted wording on 9 December 2026 was not verified.","The article does not itself list construction-specific streams (wood, inert rubble, gypsum and so on); Brudalex arts. 3.7.1 and 3.7.2 (archived Justel consolidation brussels-brudalex-2016, text updated to 13 February 2025, with amendments in force 1 August 2025) were read for the follow-up of 10 December 2026 and are recorded above; they set no quantity threshold. Which sites need a declaration or an environmental permit, and so fall outside the § 3 exemption, was not verified, and the European waste list (chapter 17) was not read. Check both before Flie shows a list. § 6 (municipal rigid bins) concerns household collection and was not turned into a claim.","Research proposition only; no executable rule and not legal advice. Empty claim collections mean nothing was recorded, not that no further conditions, exceptions or deadlines exist.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from brussels-brudalex-2016, brussels-waste-ordinance-2012 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## lk-4300f234-9b3e-4c10-9c26-86d400424d95

- inputSha256: `658129c83a6979db35e19a31c7cf37d7ac7ed019ef1f5f16fd6050511e17e33e`
- dependencyDigests: `{}`
- passages: brussels-waste-ordinance-2012/p-e80ec4e86ee9adcb7f7f60b2 (context), brussels-waste-ordinance-2012/p-e8581e6faa303a044cb509c5 (cited), brussels-waste-ordinance-2012/p-e804fc308c8c5d7b7fc2482e (context), brussels-brudalex-2016/p-a5b24b84b838b0f9c136b737 (cited), brussels-brudalex-2016/p-152c6e95ceb199406b9a64af (cited), brussels-brudalex-2016/p-d613bd655a356f87a7effdec (context), brussels-brudalex-2016/p-b5301b70fd07695cfff023f8 (context), brussels-brudalex-2016/p-894a6a635a0a14272fb854e2 (context), brussels-brudalex-2016/p-672298096b2c5ae3b0be74e2 (cited), brussels-brudalex-2016/p-d4d66be1c7c3a4a29f8f397c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4300f234-9b3e-4c10-9c26-86d400424d95","kind":"reference","title":"Brussels waste ordinance art. 9/1 (inserted with effect from 18 February 2025): the Government may entrust control and traceability of recycled aggregates and excavated soil to registered management organisations that persons seeking end-of-waste status must join; the excavated-soil organisations may decide on technical reports and on transport of excavated soil, issue soil management reports and follow traceability through an electronic platform","jurisdiction":"BE-BRU","regulatoryIds":["REG-c7c04735-ee42-4472-93d3-adda0b5d6c4a"],"evidence":[{"id":"e1","sourceId":"brussels-waste-ordinance-2012","passageId":"p-e8581e6faa303a044cb509c5","quote":"De regering kan bevoegdheden met betrekking tot de controle en traceerbaarheid van afval in de vorm van gerecycleerde granulaten en uitgegraven grond toewijzen aan rechtspersonen, beheersorganisaties genaamd, waar personen die de einde-afvalfase willen verkrijgen zich bij moeten aansluiten."},{"id":"e2","sourceId":"brussels-waste-ordinance-2012","passageId":"p-e8581e6faa303a044cb509c5","quote":"De beheersorganisaties voor gerecycleerde granulaten kunnen de volgende taken uitvoeren:\n- het kwaliteitbeheerssysteem van de uitbaters goedkeuren;\n- periodieke controles uitvoeren;\n- toelatingscertificaten voor de productie van gerecycleerde granulaten afleveren;"},{"id":"e3","sourceId":"brussels-waste-ordinance-2012","passageId":"p-e8581e6faa303a044cb509c5","quote":"De beheersorganisaties voor uitgegraven grond kunnen de volgende taken uitvoeren:\n- een beslissing nemen over technische verslagen;\n- een beslissing nemen over het vervoer van uitgegraven gronden;\n- grond- en granulatenbeheerrapporten afleveren;\n- de opvolging van de traceerbaarheid van verwerkte en uitgewisselde materialen verzekeren."},{"id":"e4","sourceId":"brussels-waste-ordinance-2012","passageId":"p-e8581e6faa303a044cb509c5","quote":"De communicatie en uitwisseling van documenten gebeurt elektronisch, via een digitaal platform dat ter beschikking wordt gesteld door de beheersorganisaties voor gerecycleerde granulaten en uitgegraven gronden."},{"id":"e5","sourceId":"brussels-waste-ordinance-2012","passageId":"p-e8581e6faa303a044cb509c5","quote":"De beheerorganisaties zijn registratieplichtig."},{"id":"e6","sourceId":"brussels-waste-ordinance-2012","passageId":"p-e8581e6faa303a044cb509c5","quote":"Ingevoegd bij ORD 2025-02-13/04, art. 42, 011; Inwerkingtreding : 18-02-2025"},{"id":"e7","sourceId":"brussels-brudalex-2016","passageId":"p-152c6e95ceb199406b9a64af","quote":"Voor de uitvoering van grondwerken en voor het vervoer van gronden of gerecycleerde granulaten met een beoogd gebruik in of op de bodem, is de opdrachtgever voor het vervoer, zoals bepaald in artikel 3.2.7 § 1 en de vervoerder, ingeschreven bij een geregistreerde grondbeheerorganisatie."},{"id":"e8","sourceId":"brussels-brudalex-2016","passageId":"p-152c6e95ceb199406b9a64af","quote":"(1)<Ingevoegd bij BESL 2024-10-24/16, art. 3, 006; Inwerkingtreding : 01-08-2025>"},{"id":"e9","sourceId":"brussels-brudalex-2016","passageId":"p-a5b24b84b838b0f9c136b737","quote":"Het technisch verslag wordt aan de geregistreerde grondbeheerorganisatie overgemaakt, vóór het gebruik van de grond of de gerecycleerde granulaten."},{"id":"e10","sourceId":"brussels-brudalex-2016","passageId":"p-672298096b2c5ae3b0be74e2","quote":"Om in aanmerking te komen voor een registratie als een geregistreerde grondbeheerorganisatie van gerecycleerde granulaten voor het Brussels Hoofdstedelijk Gewest dient de aanvrager een registratie in te dienen."}],"actor":{"text":"The Brussels Government, management organisations for recycled aggregates and for excavated soil, and persons who want waste in the form of recycled aggregates or excavated soil to reach end-of-waste status.","evidenceIds":["e1"]},"action":{"text":"The Government may assign control and traceability powers for recycled aggregates and excavated soil to management organisations, which persons seeking end-of-waste status must join.","evidenceIds":["e1"]},"conditions":[{"text":"Excavated-soil organisations may decide on technical reports and on the transport of excavated soil, issue soil and aggregate management reports and follow the traceability of processed and exchanged materials.","evidenceIds":["e3"]},{"text":"Aggregate organisations may approve operators' quality systems, carry out periodic checks and issue admission certificates for producing recycled aggregates, among other tasks.","evidenceIds":["e2"]},{"text":"Communication and document exchange go electronically through a digital platform provided by the organisations; the organisations must be registered.","evidenceIds":["e4","e5"]},{"text":"Brudalex chapter 9 of title IV (in force 1 August 2025 per its footnotes) uses this power for soils: for earthworks and for transporting soils or recycled aggregates meant for use in or on the soil, the principal for the transport and the transporter are enrolled with a registered soil management organisation (art. 4.9.12, § 1); the technical report goes to that organisation before use (art. 4.9.11, § 3); an organisation applies for registration under art. 4.9.15.","evidenceIds":["e7","e8","e9","e10"]}],"timing":[{"text":"Article inserted by the ordinance of 13 February 2025, in force 18 February 2025 per the footnote.","evidenceIds":["e6"]}],"limitations":["Research package rq-928bceffd63ccb9ba072d955b83e045e (batch P1-104). Source: Brussels ordinance of 14 June 2012 on waste, Dutch consolidated text (Justel) with amendments up to 18 February 2025 as archived; whether a later amendment changed the quoted wording on 9 December 2026 was not verified.","Enabling provision: it says the Government 'kan' (may) assign these powers. Brudalex chapter 9 of title IV (brussels-brudalex-2016, read for the follow-up of 10 December 2026) implements the soil part, see the condition above; which organisations have actually been registered and which platform they run are not in the text and were not verified. The exceptions to the technical report (art. 4.9.11, § 1, for example soil from a parcel not in the soil inventory or only in category 1 with less than 250 m³ excavated) were read but not turned into claims, so whether a given contractor's transport needs enrolment depends on facts Flie does not hold. Compare the Flemish (REG-1cc2f949-a294-424f-92f2-1da01744e317) and Walloon (REG-a72cab9c-7b96-411c-93f5-a0770ae45bca) soil-traceability systems, which are separate instruments.","Research proposition only; no executable rule and not legal advice. Empty claim collections mean nothing was recorded, not that no further conditions, exceptions or deadlines exist.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from brussels-brudalex-2016 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### brussels-brudalex-2016 p-4af54cb81c573440ef962d58 (context by lk-0e477f84-9dd6-4184-a93d-bdb75cd820e5)

```text
Art. 4.8.2. [1 § 1. De uitbating van een vaste breker binnen het Brussels Hoofdstedelijk Gewest is onderworpen aan milieuvergunning voor de rubriek 48 van het besluit van de Brusselse Hoofdstedelijke Regering van 4 maart 1999 tot vaststelling van de ingedeelde inrichtingen van klasse IB, IC, ID, II en III in uitvoering van artikel 4 van de ordonnantie van 5 juni 1997 betreffende de milieuvergunningen.
§ 2. Laat zich registreren volgens de voorwaarden van de ordonnantie betreffende de milieuvergunningen en de voorwaarden van artikel 4.8.3, de natuurlijke of rechtspersoon die:
1. een mobiele breker op een bouw- en sloopwerf uitbaat binnen het Brussels Hoofdstedelijk Gewest;
2. een mobiele of vaste breker uitbaat buiten het Brussels Hoofdstedelijk Gewest en die de einde-afvalfase wil bekomen voor gerecycleerde granulaten voor gebruik in het Brussels Hoofdstedelijk Gewest.]1
----------
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 2, 006; Inwerkingtreding : 01-08-2025>
```

### brussels-brudalex-2016 p-f0f9987fce4c41dd4bedde18 (cited by lk-0e477f84-9dd6-4184-a93d-bdb75cd820e5, lk-41befcf4-e1af-4d46-a39e-77d89d33971a)

```text
Art. 4.8.3. [1 Toelatingsaanvraag
§ 1. De aanvrager van een milieuvergunning of de verlenging ervan, zoals bepaald in artikel 4.8.2, § 1, voegt aan de aanvraag het bijkomend formulier toe dat Leefmilieu Brussel ter beschikking stelt.
§ 2. De aanvrager van een registratie, zoals bepaald in artikel 4.8.2, § 2, voegt aan de aanvraag het bijkomend formulier toe dat Leefmilieu Brussel ter beschikking stelt.
§ 3. De minimale inhoud van het formulier opgenomen in paragrafen 1 en 2 is vastgelegd in bijlage 20 van huidig besluit.
§ 4. De aanvrager van een milieuvergunning of een registratie met het oog op breekactiviteiten van gerecycleerde granulaten voldoet aan de bepalingen vermeld in artikel 3.1.3. Paragrafen 1 en 2 van artikel 3.1.4 zijn niet van toepassing.
§ 5. De uitbater van een breker sluit, voorafgaand aan de milieuvergunnings- of de registratieaanvraag, aan bij een geregistreerde beheerorganisatie. Het kwaliteitbeheersysteem zoals bepaald in artikel 4.8.5 wordt voorafgaand goedgekeurd door de geregistreerde beheerorganisatie.]1
----------
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 2, 006; Inwerkingtreding : 01-08-2025>
Afdeling 3. [1 - Productie van gerecycleerde granulaten]1
----------
(1)<BESL 2024-10-24/16, art. 2, 006; Inwerkingtreding : 01-08-2025>
```

### brussels-brudalex-2016 p-6c6119eeb7a4a70e2a61e28b (cited by lk-0e477f84-9dd6-4184-a93d-bdb75cd820e5, lk-41befcf4-e1af-4d46-a39e-77d89d33971a)

```text
Art. 4.8.4.TOEKOMSTIG_RECHT.
[1 § 1. De breker beschikt over een webgebaseerd informatiesysteem dat gekoppeld is met een GPS-volgsysteem dat autonoom en draadloos informatie doorstuurt naar een centrale server die door de geregistreerde beheerorganisatie opgevolgd wordt. Deze informatie omvat minstens:
1. de correcte positie van de installatie;
2. de activiteitsstatus van de installatie;
3. de productieperiode.
§ 2. Leefmilieu Brussel kan te allen tijde de gegevens van deze centrale server raadplegen.
§ 3. Een mobiele breker op een bouw- of sloopwerf verwerkt enkel puin van de desbetreffende werf.
§ 4. Alleen puin dat niet schadelijk is voor het milieu en de gezondheid en dat na verwerking milieuhygiënische en bouwtechnische verantwoorde eindeafvalmaterialen oplevert, wordt aanvaard door de uitbater van de breker.
Asfaltpuin wordt bij aanvaarding door de uitbater van de breker bijkomend gecontroleerd met de PAK-spraytest. Leefmilieu Brussel kan de technische details voor deze test bepalen via een code van goede praktijken.
§ 5. Het puin bevat de volgende stoffen en materialen niet:
1. teerhoudend asfalt;
2. roofing;
3. spoorwegballast;
4. vlieg- en bodemassen, slakken.
Het puin is niet:
1. visueel of organoleptisch verontreinigd met asbestvezels of asbestverdachte materialen, teer, andere gevaarlijke afvalstoffen en verontreinigende stoffen zoals roet, loodhoudende verven, minerale oliën, ...;
2. afkomstig van een site waar een brand heeft plaatsgevonden;
3. afkomstig van bodembehandelingswerken conform de ordonnantie bodem;
4. fysisch verontreinigd met meer dan 5 % (massa/massa) van gips, glas, hout, cellenbeton en kunststoffen.
De fysische verontreiniging van het puin met grond en zand mag de productie van conforme gerecycleerde granulaten in de installatie niet belemmeren. De criteria worden vastgelegd in het kwaliteitbeheersysteem.
```

### brussels-brudalex-2016 p-ffa04b194e33f2685d9064d1 (context by lk-0e477f84-9dd6-4184-a93d-bdb75cd820e5)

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

### brussels-brudalex-2016 p-988c73ae428f0b4152ed934a (cited by lk-0e477f84-9dd6-4184-a93d-bdb75cd820e5)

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

### brussels-brudalex-2016 p-88fa75306343117f24b960be (context by lk-0e477f84-9dd6-4184-a93d-bdb75cd820e5)

```text
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 2, 006; Inwerkingtreding : 01-08-2025>
Afdeling 2. [1 - Toelatingen voor de productie van gerecycleerde granulaten met behulp van een breker]1
----------
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 2, 006; Inwerkingtreding : 01-08-2025>
```

### brussels-brudalex-2016 p-acebd09b5b612318ffb3d40f (cited by lk-0e477f84-9dd6-4184-a93d-bdb75cd820e5, lk-41befcf4-e1af-4d46-a39e-77d89d33971a)

```text
§ 6. Andere stoffen in een hoeveelheid waarmee de kwaliteit van de gerecycleerde granulaten in gevaar kan komen, zoals bepaald in artikel 4.8.7, zijn verboden.]1
----------
(1)<BESL 2024-10-24/16, art. 2, 006; Inwerkingtreding : 13-08-2027>
```

### brussels-brudalex-2016 p-b3e09bfb412663a20dd55ada (cited by lk-0e477f84-9dd6-4184-a93d-bdb75cd820e5, lk-41befcf4-e1af-4d46-a39e-77d89d33971a)

```text
Art. 4.8.5.TOEKOMSTIG_RECHT.
[1 Kwaliteitbeheersysteem
§ 1. De uitbater van de breker beschikt over een kwaliteitbeheersysteem zoals bepaald in artikel 3.5.4 en dit bevat bijkomend volgende elementen:
1. acceptatiecriteria en -procedure;
2. strategie voor staalname en analyses;
3. procedure bij aanlevering van afvalstoffen die niet voldoen aan de acceptatiecriteria.
§ 2. De acceptatiecriteria zijn op elk moment beschikbaar voor de afvalstoffenhouder en worden aan iedere offerte toegevoegd.]1
----------
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 2, 006; Inwerkingtreding : 13-08-2027>
```

### brussels-brudalex-2016 p-e9c3a053333f978c381ad1ee (context by lk-0e477f84-9dd6-4184-a93d-bdb75cd820e5)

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

### brussels-brudalex-2016 p-da344e4a8db687faaa2292fa (cited by lk-13053c65-d842-4bc4-9978-221868590f3e, lk-42fec2de-ed96-4293-afd9-a796190dd23a)

```text
1. een gerecycleerd granulaat dat aan de verplichtingen van hoofdstuk 8 van titel IV heeft voldaan, met uitzondering van een gerecycleerd granulaat in een tijdelijke toepassing zoals bedoeld in artikel 4.8.1 § 4;
2. een grond die of een gerecycleerd granulaat dat aan de verplichtingen van hoofdstuk 9 van titel IV heeft voldaan.
§ 2. Gerecycleerde granulaten en gronden die niet zijn gebruikt in overeenstemming met het granulaten- of grondbeheerrapport voor de betrokken partij opgesteld door de uitbater van de breker, verliezen de einde-afvalfase.]1
----------
(1)<BESL 2024-10-24/16, art. 1.15, 006; Inwerkingtreding : 13-08-2027>
HOOFDSTUK 7. - Gescheiden inzameling van afvalstoffen andere dan huishoudelijke
```

### brussels-brudalex-2016 p-3e7cb22a324b8c7f6f9c008c (cited by lk-13053c65-d842-4bc4-9978-221868590f3e, lk-42fec2de-ed96-4293-afd9-a796190dd23a)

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

### brussels-brudalex-2016 p-08cb072e3683f74841c83075 (context by lk-2f748e43-537e-4f5c-afdc-b927fb98bebf)

```text
(1)<BESL 2022-06-23/14, art. 1.7, 005; Inwerkingtreding : 08-08-2022>
(2)<BESL 2024-10-24/16, art. 1.5, 006; Inwerkingtreding : 01-08-2025>
```

### brussels-brudalex-2016 p-3d1aff8e368e19fcb750dfea (cited by lk-2f748e43-537e-4f5c-afdc-b927fb98bebf)

```text
Art. 1.8.Afvalstoffenrapport
§ 1. Het afvalstoffenrapport bevat minstens, de jaartotalen van de hoeveelheden voor elke afvalstroom opgenomen in het afvalstoffenregister per kalenderjaar, en maakt een onderscheid:
1. volgens de codes van de afvalstoffenlijst en
2. tussen enerzijds de huishoudelijke afvalstoffen, straat- en veegvuil, afvalstoffen uit openbare vuilbakken, zwerfafval dat niet kan toegewezen worden aan de afvalstoffenhouder en anderzijds afvalstoffen andere dan huishoudelijke en
3. volgens naam, adres en ondernemingsnummer van de afvalstoffenhouder met uitzondering van de houder van [1 huishoudelijke afvalstoffen]1, en het adres van inontvangstneming van de afvalstoffen indien verschillend en
4. volgens naam, adres en registratie- of erkenningsnummer van de inzamelaar, handelaar of makelaar, indien van toepassing en
5. volgens naam, ondernemingsnummer en adres van de uitbatingszetel van de onderneming waar de afvalstoffen worden afgegeven; indien van toepassing en
6. volgens aard van de verwerking in overeenstemming met de in bijlagen 1 en 2 van de ordonnantie afvalstoffen opgenomen lijsten (D- of R-code).
Het afvalstoffenrapport van de afvalstoffenhouder maakt enkel een onderscheid volgens punten 1, 4, 5 en 6 van de huidige paragraaf.
§ 2. Het afvalstoffenrapport wordt jaarlijks vóór 15 maart van het jaar volgend op het rapportagejaar overgemaakt aan het Instituut door:
1. de inzamelaar, handelaar en makelaar van afvalstoffen;
2. de uitbater van een inzamel- of verwerkingsinrichting van afvalstoffen die onderworpen is aan het bekomen van een milieuvergunning, met uitzondering van de uitbater van een inrichting zoals omschreven in artikel 3.5.15, voor de afvalstoffen die hij inzamelt en/of verwerkt en als afvalstoffenhouder voor de afvalstoffen die hij produceert of bezit.
§ 3. Het afvalstoffenrapport wordt opgesteld per:
- maatschappelijke zetel door de inzamelaar, handelaar en makelaar;
- uitbatingszetel door de uitbater van de inzamel- of verwerkingsinrichting van afvalstoffen.
§ 4. Het Instituut kan een afvalstoffenrapport van elke persoon vermeld in artikel 1.7 paragraaf 1, opvragen onder meer om gegevens te verzamelen over de productie en het beheer van afvalstoffen.
In dat geval maakt het Instituut een selectie van de personen die een afvalstoffenrapport dienen over te maken.
Zij publiceert op haar website uiterlijk op 31 december van het jaar voorafgaand aan het rapportagejaar:
- de selectie van de personen;
- de modaliteiten van het afvalstoffenrapport;
```

### brussels-brudalex-2016 p-24da6e437dd31243626e0195 (cited by lk-2f748e43-537e-4f5c-afdc-b927fb98bebf)

```text
- de datum van indiening.
§ 5. Het afvalstoffenrapport wordt aan het Instituut overgemaakt [1 ...]1via elektronische weg volgens de vorm en de modaliteiten bepaald door het Instituut.
§ 6. Het Instituut kan een model van afvalstoffenrapport ter beschikking stellen van het publiek.
----------
(1)<BESL 2022-06-23/14, art. 1.8, 005; Inwerkingtreding : 08-08-2022>
HOOFDSTUK 3. - Afvalstoffenlijst
```

### brussels-brudalex-2016 p-59896b1a2d4b984ec4b76cdc (context by lk-2f748e43-537e-4f5c-afdc-b927fb98bebf, lk-31b95933-0720-4fbb-8739-f8a083e9c7a9, lk-349a1333-7f41-4ac3-aee0-3d21d7aab860)

```text
Art. 5.6. Het besluit van de Brusselse Hoofdstedelijke Regering van 30 januari 1997 betreffende het afvalregister wordt opgeheven op 1 januari 2018.
HOOFDSTUK 3. - Overgangs- en slotbepalingen
Afdeling 1. - Inwerkingtreding
```

### brussels-brudalex-2016 p-399537f03865a96254ff067e (cited by lk-2f748e43-537e-4f5c-afdc-b927fb98bebf, lk-31b95933-0720-4fbb-8739-f8a083e9c7a9, lk-349a1333-7f41-4ac3-aee0-3d21d7aab860)

```text
Art. 5.7. § 1 Huidig besluit treedt in werking 10 dagen na zijn publicatie in het Belgisch Staatsblad.
§ 2. Artikel 1.8 treedt in werking op 1 januari 2018.
§ 3. Met uitzondering van artikel 4.2.3 dat inwerkingtreedt 10 dagen na publicatie van huidig besluit in het Belgisch Staatsblad, treedt titel IV, hoofdstuk II in op1 januari 2019.
```

### brussels-brudalex-2016 p-231e5160194f169022a34734 (context by lk-2f748e43-537e-4f5c-afdc-b927fb98bebf, lk-31b95933-0720-4fbb-8739-f8a083e9c7a9, lk-349a1333-7f41-4ac3-aee0-3d21d7aab860)

```text
Art. 5.8. Huidige registraties en erkenningen
§ 1. De persoon die geregistreerd is als vervoerder van niet-gevaarlijke niet-huishoudelijke afvalstoffen volgens de bepalingen van het besluit van de Brusselse Hoofdstedelijke Regering van 21 juni 2012 betreffende de registratie van ophalers en vervoerders van niet-gevaarlijke niet-huishoudelijke afvalstoffen, wordt van rechtswege geregistreerd als vervoerder.
§ 2. De persoon die geregistreerd is als ophaler van niet-gevaarlijke niet-huishoudelijke afvalstoffen volgens de bepalingen van het besluit van de Brusselse Hoofdstedelijke Regering van 21 juni 2012 betreffende de registratie van ophalers en vervoerders van niet-gevaarlijke niet-huishoudelijke afvalstoffen, wordt van rechtswege geregistreerd als inzamelaar, handelaar of makelaar van niet gevaarlijke afvalstoffen.
§ 3. De houder van een erkenning die werd afgeleverd volgens de bepalingen van:
- het besluit van 19 september 1991 van de Executieve van het Brussels Hoofdstedelijk Gewest houdende regeling van de verwijdering van gevaarlijke afvalstoffen;
- het besluit van 19 september 1991 van de Executieve van het Brussels Hoofdstedelijk Gewest houdende regeling van de verwijdering van afvaloliën;
- het besluit van 19 september 1991 van de Executieve van het Brussels Hoofdstedelijk Gewest houdende regeling van de verwijdering van PCB's;
wordt van rechtswege erkend als inzamelaar, handelaar of makelaar van gevaarlijke afvalstoffen voor de duurtijd zoals bepaald in zijn huidige erkenningbesluit.
§ 4. De in paragraaf 1 en 2 bedoelde geregistreerde persoon en de houder van de erkenning bedoeld in paragraaf 3 oefenen hun activiteit uit conform aan huidig besluit, niettegenstaande tegenstrijdige bepalingen opgenomen in hun registratie of erkenning.
§ 5. De houder van de erkenning bekomen in het kader van het besluit van 3 juni 2004 van de Brusselse Hoofdstedelijke Regering betreffende de beheerders van afgedankte elektrische en elektronische apparatuur, stuurt het formulier van bijlage 9, volledig ingevuld, op aan het Instituut.
```

### brussels-brudalex-2016 p-a24cfb18f6175e92eeb493b2 (context by lk-2f748e43-537e-4f5c-afdc-b927fb98bebf)

```text
Art. 1.9. De lijst van afvalstoffen zoals bepaald in artikel 10 van de ordonnantie afvalstoffen is de lijst zoals vastgelegd door de beschikking van de commissie 2000/532/EG van 3 mei 2000 tot vaststelling van een lijst van afvalstoffen.
HOOFDSTUK 4. [1 Verwerking van persoonsgegevens ]1
----------
(1)<Ingevoegd bij BESL 2022-06-23/14, art. 1.9, 005; Inwerkingtreding : 08-08-2022>
Afdeling 1. [1 . - Gebruik van de gegevens ]1
----------
(1)<Ingevoegd bij BESL 2022-06-23/14, art. 1.9, 005; Inwerkingtreding : 08-08-2022>
```

### brussels-brudalex-2016 p-9855cc938a84708e66073f74 (context by lk-2f748e43-537e-4f5c-afdc-b927fb98bebf)

```text
Art. 1.6.Traceerbaarheid bij overdracht
§ 1. Uitgezonderd de gevallen voorzien in paragrafen 2 en 3, wordt elke afgifte van afvalstoffen aangetoond door een traceerbaarheidsdocument, ondertekend door de persoon die de afvalstoffen aanvaardt.
§ 2. [1 § 2. De afgifte van afvalstoffen aan een inrichting zoals bepaald in artikel 3.5.15, 1° door de afvalstoffenhouder kan gebeuren zonder een traceerbaarheidsdocument.]1
§ 3. [1 § 3. In volgende gevallen kan de afgifte van afvalstoffen gebeuren door, minstens jaarlijks een traceerbaarheidsdocument te bezorgen aan de afvalstoffenhouder:
1. de afgifte van niet gevaarlijke niet huishoudelijke afvalstoffen, met uitzondering van dierlijke bijproducten bedoeld door de Verordening (EG) nr. 1069/2009, ingezameld bij de eerste afvalproducent;
2. de afgifte van afvalstoffen aan een inrichting zoals bepaald in punt 3° van artikel 3.5.15;
3. in afwijking van punt 1, de afgifte van keukenafval en etensresten van categorie 3 ingezameld bij de eerste afvalproducent]1.
§ 4. De afvalstoffenproducent die afvalstoffen produceert in het kader van zijn professionele activiteit aan een installatie of op de site van een derde geeft een traceerbaarheidsdocument af aan de eigenaar en/of beheerder van de installatie of site waar de afvalstoffen worden geproduceerd, indien hij de verantwoordelijkheid neemt voor het verwijderen van de afvalstoffen.
----------
(1)<BESL 2022-06-23/14, art. 1.6, 005; Inwerkingtreding : 08-08-2022>
Afdeling 2. [1 Register en rapport van afvalstoffen en materialen]1
----------
(1)<BESL 2024-10-24/16, art. 1.5, 006; Inwerkingtreding : 01-08-2025>
```

### brussels-brudalex-2016 p-4aee311ab360c9ed2c1f83c9 (cited by lk-2f748e43-537e-4f5c-afdc-b927fb98bebf)

```text
Art. 1.7.Afvalstoffenregister
§ 1. Het afvalstoffenregister wordt bijgehouden door:
1. de afvalstoffenhouder van ander dan huishoudelijk afval voor de afvalstoffen die hij produceert of bezit;
2. de vervoerder van afvalstoffen voor de afvalstoffen die hij vervoert;
3. de inzamelaar, handelaar en makelaar voor de afvalstoffen die hij inzamelt, verhandelt of makelt;
4. de uitbater van een inzamel- of verwerkingsinrichting voor de afvalstoffen die hij inzamelt en/of verwerkt. Hij houdt eveneens een afvalstoffenregister bij als afvalstoffenhouder,
[2 5. de producent van gerecycleerde granulaten;
6. de eindgebruiker van gerecycleerde granulaten en gronden]2.
§ 2. Het afvalstoffenregister bevat, in voorkomend geval:
1. de traceerbaarheidsdocumenten, en
2. indien de afvalstoffenproducent zijn afvalstoffen zelf verwerkt, informatie over de hoeveelheid, de omschrijving en de code van de afvalstoffenlijst, en
3. het bewijs van het beheer van ander dan huishoudelijk afval zoals vermeld in artikel 23 paragraaf 4 van de ordonnantie afvalstoffen [2 , en]2
[2 4. de documenten die de productie, het beheer en het gebruik van gerecycleerde granulaten met een beoogd gebruik niet in of op de bodem aantoont, en
5. de documenten die de productie, het beheer en het gebruik van gronden en gerecycleerde granulaten met een beoogd gebruik in of op de bodem aantoont.]2
§ 3. Het [2 afvalstoffen- en materialenregister]2 ligt ter inzage op de uitbatingszetel en voor binnenschippers op het schip. Deze bepaling geldt niet voor de uitbater van de uitbatingszetel voor zijn afvalstoffen die hij overbrengt naar een inrichting zoals omschreven in punten 1° en 3° van artikel 3.5.15.
§ 4. Het [2 afvalstoffen- en materialenregister]2 wordt op eenvoudig verzoek aan de overheden die belast zijn met het toezicht voorgelegd.
§ 5. De persoon zoals omschreven [2 in punten 1 tot 3 en 5 en 6]2 van paragraaf 1 voegt op regelmatige wijze de bewijsdocumenten toe aan het [2 afvalstoffen- en materialenregister]2. De uitbater van een inzamel- of verwerkingsinrichting voegt dagelijks de bewijsstukken toe.
[1 § 6. De beheerder van de afvalstoffen controleert de gegevens op de traceerbaarheidsdocumenten.
In geval van dierlijke bijproducten bedoeld door de Verordening (EG) nr. 1069/2009 brengt de afvalstoffenhouder Leefmilieu Brussel schriftelijk op de hoogte als op de traceerbaarheidsdocumenten de vermeldingen ontbreken die de afvalstoffen beschrijven en die bewijzen dat de afvalstoffen gehanteerd, verzameld, verwerkt of gebruikt zijn.]1
----------
```

### brussels-brudalex-2016 p-7dd31382994bb1b5a799163f (context by lk-31b95933-0720-4fbb-8739-f8a083e9c7a9)

```text
N° rubrique Benaming Dénomination Klasse/Classe Sleutelwoord/
Mot-clé
41.1 Composteercentra met een capaciteit: Centres de compostage d'une capacité : Compostage/
Biométhanisation
Composteren/
Biomethaniseren
B van meer dan 1000 t/jaar B supérieure à 1000 t/an 1B
41.2 Biomethaniseercentra Centres de biométhanisation 1B
§ 3. De rubrieken n° 80 en nr. 81 in de bijlage I bij het besluit van 20 mei 1999 van de Brusselse Hoofdstedelijke Regering tot verplichting van het inwinnen van het advies van de Brusselse Hoofdstedelijke Dienst voor Brandweer en Dringende Medische Hulp voor bepaalde ingedeelde inrichtingen worden geschrapt.
```

### brussels-brudalex-2016 p-9ce88e7f7a492fa2aa7e3b95 (cited by lk-31b95933-0720-4fbb-8739-f8a083e9c7a9)

```text
Art. 5.3. Wijziging van het besluit van 17 december 2009 van de Brusselse Hoofdstedelijke Regering tot vaststelling van de lijst van de risicoactiviteiten
§ 1. De rubrieken nr. 22, nr. 33, nr. 45, nr. 46, en nr. 103 van de bijlage bij het besluit van 17 december 2009 van de Brusselse Hoofdstedelijke Regering tot vaststelling van de lijst van de risicoactiviteiten worden respectievelijk vervangen door volgende rubrieken:
Nr. Rubriek/
N° rubrique Benaming Dénomination Klasse/Classe Sleutelwoord/Mot-clé Beperking Limitations
22.1 Opslagplaatsen voor slib met een voor opslag bestemde totale oppervlakte tot en met 100 m Dépôts de boues dont la surface totale destinée au stockage sur le site est inférieure ou égale à 100 m 1C Boues, terres excavées (dépôt)/Slib, uitgegraven grond (opslag) Worden niet als risicoactiveiten beschouwd : de opslagplaatsen voor en de verwerking van slib en/of uitgegraven grond die de interventienormen niet overschrijden Ne sont pas considérées comme activité à risque : les dépôts de et le traitement de boues et/ou de terres excavées ne dépassant pas les normes d'intervention
22.2 Opslagplaatsen voor slib en/of uitgegraven grond met een voor opslag bestemde totale oppervlakte van meer dan 100 m Dépôts de boues et/ou de terres excavées dont la surface totale destinée au stockage sur le site est supérieure à 100 m 1B
22.3 Verwerkingsinrichting, met inbegrip van de inzameling, van slib en/of uitgegraven grond Installation de traitement, y compris la collecte, de boues et/ou de terres excavées Boues, terres excavées (verwerking)/Slib, uitgegraven grond (traitement)
A tot en met 1000 t/jaar A inférieure ou égale à 1000 t/an 2
B van meer dan 1000 t/jaar B supérieure à 1000 à 1000 t/an 1B
33 Inrichtingen voor het schoonmaken en herconditioneren van vaten, containers en tanken die gevaarlijke stoffen hebben bevat (stoffen gekarakteriseerd door een gevaarseigenschap " H") Installations pour le nettoyage et le reconditionnement de fûts, conteneurs et citernes ayant contenu des substances dangereuses (substances caractérisées par une mention de danger "H" ) 1B Citernes (nettoyage)/
Tanken (schoonmaak) Zijn risicoactiviteiten als de bedoelde substanties volgens de CLP-verordening geklasseerd zijn als producten die een risico of een gevaar voor de gezondheid inhouden, anders dan corrosief en irriterend, of voor het leefmilieu, anders dan voor de ozonlaag* Sont des activités à risque si les substances visées sont classées selon le règlement CLP comme présentant un risque ou un danger envers la santé autre que corrosif et irritant, ou envers l'environnement autre que pour la couche d'ozone*
41.2 Biomethaniseercentra Centres de biométhanisation 1B Compostage/
Biométhanisation
Composteren/
Biomethaniseren Worden niet als risicoactiveiten beschouwd : de biomethaniseercentra die enkel afvalstoffen of producten van plantaardige oorsprong verwerken Ne sont pas considérées comme activité à risque : les centres de biométhanisation ne traitant que des déchets ou des produits d'origine végétale
45.1 Opslagplaatsen voor gevaarlijke afvalstoffen, met uitzondering van de opslagplaatsen die onder andere rubrieken vallen, met een voor opslag bestemde totale oppervlakte: Dépôts de déchets dangereux, à l'exception des dépôts repris à d'autres rubriques, dont la surface totale destinée au stockage sur le site est : Déchets dangereux (dépôt) Gevaarlijke afvalstoffen (opslag)
B van meer dan 5 m B supérieure à 5 m 1B
45.2 Opslagplaatsen voor vloeibare gevaarlijke afvalstoffen met een vlampunt lager dan of gelijk aan 21° C met een capaciteit : Dépôts de déchets dangereux liquides dont le point d'éclair est inférieur à 21° C d'une capacité : Déchets dangereux liquides inflammables (dépôt) Ontvlambare vloeibare gevaarlijke afvalstoffen (opslag) Worden uitsluitend als risicoactiviteiten beschouwd: de opslagplaatsen van vloeibare gevaarlijke ontvlambare afvalstoffen als de bedoelde substanties volgens de CLP-verordening geklasseerd zijn als producten die een risico of een gevaar voor de gezondheid inhouden, anders dan corrosief en irriterend, of voor het leefmilieu, anders dan voor de ozonlaag* Sont exclusivement considérés comme activités à risque : les dépôts de déchets dangereux liquides inflammables si les substances visées sont classées selon le règlement CLP comme présentant un risque ou un danger envers la santé autre que corrosif et irritant, ou envers l'environnement autre que pour la couche d'ozone*
B van meer dan 500 l B supérieure à 500 l 1B
45.3 Opslagplaatsen voor vloeibare gevaarlijke afvalstoffen niet opgenomen in rubriek 45.2 met een capaciteit : Dépôts de déchets dangereux liquides à l'exception du dépôt repris à la rubrique 45.2 d'une capacité : Déchets dangereux liquides (dépôt) Vloeibare gevaarlijke afvalstoffen (opslag) Worden uitsluitend als risicoactiviteiten beschouwd: de opslagplaatsen van vloeibare gevaarlijke afvalstoffen van meer dan 2000 liter en als de bedoelde substanties volgens de CLP-verordening geklasseerd zijn als producten die een risico of een gevaar voor de gezondheid inhouden, anders dan corrosief en irriterend, of voor het leefmilieu, anders dan voor de ozonlaag* Sont exclusivement considérés comme activités à risque : les dépôts de déchets dangereux liquides de plus de 2000 litres et si les substances visées sont classées selon le règlement CLP comme présentant un risque ou un danger envers la santé autre que corrosif et irritant, ou envers l'environnement autre que pour la couche d'ozone*
```

### brussels-brudalex-2016 p-4a925b773632311443dfadba (context by lk-31b95933-0720-4fbb-8739-f8a083e9c7a9)

```text
A van 100 tot en met 5.000 l A comprise entre 100 et 5.000 l 2
B van meer dan 5.000 l B supérieure à 5.000 l 1B
46 Inrichtingen of uitrustingen voor de verwerking van gevaarlijke afvalstoffen, met uitzondering van de inrichtingen die onder andere rubrieken vallen Installations ou équipements pour le traitement de déchets dangereux à l'exception des installations reprises à d'autres rubriques 1B Déchets dangereux (traitement)
Gevaarlijke afvalstoffen (verwerking) Worden niet als risicoactiviteiten beschouwd: apparaten voor de distillatie van gebruikte solventen met een totale capaciteit lager dan 250 liter en enkel bestemd voor de behandeling van solventen afkomstig van de inrichting. Ne sont pas considérées comme des activités à risque : appareils de distillation de solvants usagés d'une capacité totale inférieure à 250 litres et destinés exclusivement au traitement des solvants provenant de l'établissement
47 Opslagplaatsen voor niet gevaarlijke afvalstoffen, met uitzondering van de opslagplaatsen die onder andere rubrieken vallen, met een voor opslag bestemde totale oppervlakte: Dépôts de déchets non dangereux, à l'exception des dépôts repris à d'autres rubriques, dont la surface totale destinée au stockage sur le site est : Déchets non dangereux (dépôt)
Niet gevaarlijke afvalstoffen (opslagplaats) Worden niet als risicoactiviteiten beschouwd : de opslagplaatsen van niet gevaarlijke inerte afvalstoffen Ne sont pas considérés comme des activités à risque : les dépôts de déchets non dangereux inertes
B van meer dan 2000 m B supérieure à 2000 m 1B
103 - Inrichtingen voor de winning van ruwe non-ferrometalen uit erts of ertsconcentraat of een ander materiaal (met uitzondering van afvalstoffen) met metallurgische of elektrolytische processen met een capaciteit van minder dan of gelijk aan 100.000 t/jaar ruwe non-ferrometalen;- Inrichtingen voor het roosten en sinteren van ertsen - Installations destinées à la production de métaux bruts non ferreux à partir de minerais ou de concentrés de minerais ou autre matériau (à l'exception de déchets) selon des procédés métallurgiques ou électrolytiques et dont la capacité est inférieure ou égale à 100.000 t/an de métaux bruts non ferreux;- Installations de calcination et de frittage de minerais métalliques 1B Minerais (traitement)
Erts (bewerking)
§ 2. De volgende rubriek wordt toegevoegd in de bijlage bij het besluit van 17 december 2009 van de Brusselse Hoofdstedelijke Regering tot vaststelling van de lijst van de risicoactiviteiten:
Nr. Rubriek/
N° rubrique Benaming Dénomination Klasse/Classe Sleutelwoord/Mot-clé Beperking Limitations
51 Inzamelinrichting van afvalstoffen, met inbegrip van de opslag van deze afvalstoffen en met uitzondering van inrichtingen die onder rubrieken 44 en 220 vallen, met een capaciteit: Installation de collecte de déchets, y compris le dépôt de ces déchets et à l'exception des installations reprises sous rubriques 44 et 220, d'une capacité : Déchets (collecte)
Afvalstoffen
(inzameling) Worden niet als risicoactiviteiten beschouwd: de inzamelinrichting uitsluitend bestemd voor niet gevaarlijke afvalstoffen, huishoudelijke afvalstoffen of afgedankte elektrische en elektronische apparatuur Ne sont pas considérées comme activité à risque : les installations de collecte destinées exclusivement aux déchets non dangereux, déchets ménagers ou déchets d'équipements électriques et électroniques
B van meer dan 1000 tot en met 100.000 t/jaar B supérieure à 1000 et jusqu' à 100.000 t/an 1B
§ 3. De rubrieken nr. 80 en nr. 81 in de bijlage bij het besluit van 17 december 2009 van de Brusselse Hoofdstedelijke Regering tot vaststelling van de lijst van de risicoactiviteiten worden geschrapt.
HOOFDSTUK 2. - Opheffingsbepalingen
Afdeling 1. - Gedeeltelijke opheffing
```

### brussels-brudalex-2016 p-09ba135e98446bd488384955 (context by lk-31b95933-0720-4fbb-8739-f8a083e9c7a9, lk-349a1333-7f41-4ac3-aee0-3d21d7aab860)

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
Dossiernummer : 2016120133
Naar boven
Naar boven
```

### brussels-brudalex-2016 p-4dfcdd07287c93158e825a6c (cited by lk-31b95933-0720-4fbb-8739-f8a083e9c7a9, lk-349a1333-7f41-4ac3-aee0-3d21d7aab860)

```text
Titel
2016031801
1 DECEMBER 2016. - Besluit van de Regering van het Brussels Hoofdstedelijk Gewest betreffende het beheer van afvalstoffen(NOTA : Raadpleging van vroegere versies vanaf 13-01-2017 en tekstbijwerking tot 13-02-2025)
Bron: Brussels Hoofdstedelijk Gewest
Publicatie: 13 januari 2017
Nummer: 2016031801
bladzijde: 1806
Dossiernummer: 2016-12-01/33
Inwerkingtreding : 23 januari 2017
Deze tekst heeft de volgende teksten gewijzigd:
1991031297 1991031298 1991031302 1994031479 1994031480 2002031210 2002031400 2005031186 2012031589 2012031590 1997031061 2003031060 1999031285 2010031002 2004031194 1999031224
5 gearchiveerde versies
13 uitvoeringbesluiten
```

### brussels-brudalex-2016 p-e7ba63b6da01b9ecd1bc4f86 (context by lk-31b95933-0720-4fbb-8739-f8a083e9c7a9, lk-349a1333-7f41-4ac3-aee0-3d21d7aab860)

```text
Inhoudstafel
TITEL I. - Algemene bepalingen
HOOFDSTUK 1. - Definities en toepassingsgebied
```

### brussels-brudalex-2016 p-9579f9329d1047f194dfcd99 (context by lk-349a1333-7f41-4ac3-aee0-3d21d7aab860)

```text
Art. 4.9.23. [1 Registratie van rechtswege
De grondbeheerorganisaties die in het bezit zijn van een registratie of een gelijkwaardige titel verstrekt in een ander Gewest worden van rechtswege geregistreerd indien ze de voorwaarden van het besluit respecteren.
De grondbeheerorganisaties die van rechtswege geregistreerd willen worden, melden dit aan Leefmilieu Brussel.]1
----------
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 3, 006; Inwerkingtreding : 01-08-2025>
TITEL V. - Wijzigings-, opheffings-, overgangs- en slotbepalingen
HOOFDSTUK 1. - Wijzigingsbepalingen
```

### brussels-brudalex-2016 p-fa382d4d313919620bff90c8 (cited by lk-349a1333-7f41-4ac3-aee0-3d21d7aab860)

```text
Art. 5.1. Wijziging van het besluit van de Brusselse Hoofdstedelijke Regering van 4 maart 1999 tot vaststelling van de ingedeelde inrichtingen van klasse IB, IC, ID, II en III met toepassing van artikel 4 van de ordonnantie van 5 juni 1997 betreffende de milieuvergunningen
§ 1. De rubrieken nr. 22, nr 28, nr. 33, nr. 41, nr. 44, nr. 45, nr. 46, nr. 47, nr. 48, nr. 49, nr. 50, nr. 51 en nr.103 van de bijlage van het besluit van de Brusselse Hoofdstedelijke Regering van 4 maart 1999 tot vaststelling van de ingedeelde inrichtingen van klasse IB, IC, ID, II en III met toepassing van artikel 4 van de ordonnantie van 5 juni 1997 betreffende de milieuvergunningen worden respectievelijk door volgende rubrieken vervangen:
Nr. Rubriek/
N° rubrique Benamingen Dénomination Klasse/Classe Sleutelwoord/Mot-clé
22.1 Opslagplaatsen voor slib met een voor opslag bestemde totale oppervlakte tot en met 100 m Dépôts de boues dont la surface totale destinée au stockage est inférieure ou égale à 100 m 1C Boues, terres excavées (dépôt)/Slib, uitgegraven grond (opslag)
22.2 Opslagplaatsen voor slib en/of uitgegraven grond met een voor opslag bestemde totale oppervlakte van meer dan 100 m Dépôts de boues et/ou de terres excavées dont la surface totale destinée au stockage est supérieure à 100 m 1B
22.3 Verwerkingsinrichting, met inbegrip van de inzameling, van slib en/of uitgegraven grond Installation de traitement, y compris la collecte, de boues et/ou de terres excavées Boues, terres excavées (verwerking)/Slib, uitgegraven grond (traitement)
A tot en met 1000 t/jaar A inférieure ou égale à 1000 t/an 2
B van meer dan 1000 t/jaar B supérieure à 1000 t/an 1B
28.1 Werf voor:
- de bouw, de verbouwing of de afbraak van gebouwen buiten het openbare wegennet of kunstwerken waarbij installaties worden gebruikt met een totale drijfkracht van meer dan 50 kW;
- de verbouwing of afbraak met een bruto oppervlakte van meer dan 500 m van een gebouw, een kunstwerk of een leiding waarvan de bouwvergunning is afgeleverd voor 1 oktober 1998;
met inbegrip van de inrichtingen begrepen in andere rubrieken met uitzondering van :
- de in-situ afvalverwijderingsinrichting,
- de opslagplaats voor springstoffen,
- saneringswerven Chantier de :
- construction, transformation ou démolition de bâtiments hors voirie ou d'ouvrages d'art mettant en oeuvre des installations ayant une force motrice totale de plus de 50 kW ;
- transformation ou démolition d'une surface brute de plus de 500 m d'un bâtiment, d'un ouvrage d'art ou d'une conduite, dont le permis d'urbanisme autorisant la construction a été délivré avant le 1er octobre 1998 ;
y compris les installations reprises à d'autres rubriques à l'exception de :
- l'élimination de déchets in-situ,
```

### brussels-brudalex-2016 p-895a0d6ef656bb76996426f5 (context by lk-349a1333-7f41-4ac3-aee0-3d21d7aab860)

```text
- dépôt d'explosifs,
- chantiers d'assainissement
- 3 Chantiers/Werven
28.2 Rioolrenovatiewerven met kousmethode waarbij gebruik gemaakt wordt van polymeer (met uitzondering van herstellen van aftakleidingen) Chantiers de chemisage ou coating des égouts, utilisant des polymères (à l'exception des chantiers relatifs à la réfection des branchements) 3
33 Inrichtingen voor het schoonmaken en herconditioneren van vaten, containers en tanken die gevaarlijke stoffen hebben bevat (stoffen gekarakteriseerd door een gevaarseigenschap " H") Installations pour le nettoyage et le reconditionnement de fûts, conteneurs et citernes ayant contenu des substances dangereuses (substances caractérisées par une mention de danger "H" ) 1B Citernes (nettoyage)/Tanken (schoonmaak)
41.1 Composteercentra met een capaciteit: Centres de compostage d'une capacité : Compostage/
Biométhanisation
Composteren/
Biomethaniseren
A van 10 tot en met 1000 t/jaar A de 10 à 1000 t/an 2
B van meer dan 1000 t/jaar B supérieure à 1000 t/an 1B
41.2 Biomethaniseercentra Centres de biométhanisation 1B
44 Inrichtingen voor het sorteren en/of voor het voorbereiden met het oog op hergebruik van afvalstoffen met een capaciteit: Installations de tri et/ou de préparation en vue du réemploi des déchets d'une capacité : Déchets
(Centre de tri/
Réemploi)
Afvalstoffen (Sorteercentrum/
Hergebruik)
A tot en met 10 t/jaar A inférieure ou égale à 10 t/an 3
B van meer dan 10 tot en met 1000 t/jaar B supérieure à 10 et jusqu'à 1000 t/an 2
C van meer dan 1000 tot en met 100.000 t/jaar C supérieure à 1000 et jusqu'à 100.000 t/an 1B
```

### brussels-brudalex-2016 p-22d6367c346d1230dc2b645c (cited by lk-349a1333-7f41-4ac3-aee0-3d21d7aab860)

```text
45.1 Opslagplaatsen voor gevaarlijke afvalstoffen, met uitzondering van opslagplaatsen die onder andere rubrieken vallen, met een voor opslag bestemde totale oppervlakte: Dépôts de déchets dangereux, à l'exception des dépôts repris à d'autres rubriques, dont la surface totale destinée au stockage est : Déchets dangereux (dépôt) Gevaarlijke afvalstoffen (opslag)
A van 1 tot en met 5 m A comprise entre 1 et 5 m 2
B van meer dan 5 m B supérieure à 5 m 1B
45.2 Opslagplaatsen voor vloeibare gevaarlijke afvalstoffen met een vlampunt lager dan of gelijk aan 21° C met een capaciteit : Dépôts de déchets dangereux liquides dont le point d'éclair est inférieur à 21° C d'une capacité : Déchets dangereux liquides inflammables (dépôt) Ontvlambare vloeibare gevaarlijke afvalstoffen (opslag)
A van 50 tot en met 500 l A comprise entre 50 et 500 l 2
B van meer dan 500 l B supérieure à 500 l 1B
45.3 Opslagplaatsen voor vloeibare gevaarlijke afvalstoffen niet opgenomen in rubriek 45.2 met een capaciteit : Dépôts de déchets dangereux liquides non repris à la rubrique 45.2 d'une capacité : Déchets dangereux liquides (dépôt) Vloeibare gevaarlijke afvalstoffen (opslag)
A van 100 tot en met 5.000 l A comprise entre 100 et 5.000 l 2
B van meer dan 5.000 l B supérieure à 5.000 l 1B
45.4 Opslagplaatsen voor afgedankte elektrische en elektronische apparatuur met een voor opslag bestemde totale oppervlakte Dépôts de déchets d'équipements électriques et électroniques d'une superficie totale destinée au stockage : DEEE (dépôt)
AEEA (opslag)
A - van 5 tot en met 25 m A - entre 5 et 25 m ; 3
B van meer dan 25 m B supérieure à 25 m 1B
46 Inrichtingen of uitrusting voor de verwerking van gevaarlijke afvalstoffen, met uitzondering van inrichtingen die onder andere rubrieken vallen Installations ou équipements pour le traitement de déchets dangereux à l'exception des installations reprises à d'autres rubriques 1B Déchets dangereux (traitement)
Gevaarlijke afvalstoffen (verwerking)
47 Opslagplaatsen voor niet gevaarlijke afvalstoffen, met uitzondering van opslagplaatsen die onder andere rubrieken vallen, met een voor opslag bestemde totale oppervlakte: Dépôts de déchets non dangereux, à l'exception des dépôts repris à d'autres rubriques, dont la surface totale destinée au stockage est : Déchets non dangereux (dépôt)
Niet gevaarlijke afvalstoffen (opslagplaats)
A van 100 tot en met 2000 m A comprise entre 100 et 2000 m 2
B van meer dan 2000 m B supérieure à 2000 m 1B
48 Inrichtingen of uitrustingen voor de mechanische verwerking van niet gevaarlijke afvalstoffen, met uitzondering van inrichtingen die onder rubriek 44 vallen, met een totale drijfkracht: Installations ou équipements pour le traitement mécanique de déchets non dangereux, à l'exception des installations reprises à la rubrique 44, dont la force motrice totale est : Déchets non dangereux (traitement mécanique)
```

### brussels-brudalex-2016 p-d8133f9b5bb48f3aa4ca2009 (cited by lk-349a1333-7f41-4ac3-aee0-3d21d7aab860)

```text
Niet gevaarlijke afvalstoffen (mechanische verwerking)
A van 2 tot en met 20 kW A comprise entre 2 et 20 kW 2
B van meer dan 20 kW B supérieure à 20 kW 1B
49 Inrichtingen of uitrustingen voor de verwerking van niet gevaarlijke afvalstoffen, met uitzondering van inrichtingen die onder andere rubrieken vallen, met een capaciteit van : Installations ou équipements pour le traitement de déchets non dangereux, à l'exception des installations reprises à d'autres rubriques, d'une capacité Déchets non dangereux (traitement)
Niet gevaarlijke afvalstoffen (verwerking)
A. 0 tot 100 t/jaar A de 0 à 100 t/an 2
B. van meer dan 100 t/jaar B supérieure à 100 t/an 1B
50 Verbrandingsinrichtingen van niet gevaarlijke afvalstoffen met een capaciteit kleiner dan of gelijk aan 12 t/dag Installations d'incinération de déchets non dangereux d'une capacité inférieure ou égale à 12 t/jour 1B Déchets non dangereux (incinération)
Niet gevaarlijke afvalstoffen (verbranding)
51 Inzamelinrichting van afvalstoffen, met inbegrip van de opslag van deze afvalstoffen en met uitzondering van de inrichtingen die onder rubrieken 44 en 220 vallen, met een capaciteit: Installations de collecte de déchets, y compris le dépôt de ces déchets et à l'exception des installations reprises aux rubriques 44 et 220, d'une capacité : Déchets (collecte)
Afvalstoffen (inzameling)
A tot en met 1000 t/jaar A inférieure ou égale à 1000 t/an 2
B van meer dan 1000 tot en met 100.000 t/jaar B supérieure à 1000 et jusqu' à 100.000 t/an 1B
103 - Inrichtingen voor de winning van ruwe non-ferrometalen uit erts of ertsconcentraat of een ander materiaal (met uitzondering van afvalstoffen) met metallurgische of elektrolytische processen met een capaciteit van minder dan of gelijk aan 100.000 t/jaar ruwe non-ferrometalen;
- Inrichtingen voor het roosten en sinteren van ertsen - Installations destinées à la production de métaux bruts non ferreux à partir de minerais ou de concentrés de minerais ou autre matériau (à l'exception des déchets) selon des procédés métallurgiques ou électrolytiques et dont la capacité est inférieure ou égale à 100.000 t/an de métaux bruts non ferreux ;
- Installations de calcination et de frittage de minerais métalliques 1B Minerais (traitement)
(bewerking)
§ 2. De volgende rubriek wordt toegevoegd in de bijlage van het besluit van de Brusselse Hoofdstedelijke Regering van 4 maart 1999 tot vaststelling van de lijst van de inrichtingen van klasse IB, 1C, 1D, II en III in uitvoering van artikel 4 van de ordonnantie van 5 juni 1997 betreffende de milieuvergunningen :
Nr. Rubriek/
N° rubrique Benamingen Dénomination Klasse/Classe Sleutelwoord/Mot-clé
```

### brussels-brudalex-2016 p-9e1b1028128622acbb289bf6 (context by lk-349a1333-7f41-4ac3-aee0-3d21d7aab860)

```text
178 Gebruik van valoriseerbare materialen Utilisation de matériaux valorisables 1D Matériaux valorisables/
valoriseerbare materialen
§ 3. De rubrieken nr. 80 en nr. 81 van de bijlage van het besluit van de Brusselse Hoofdstedelijke Regering van 4 maart 1999 tot vaststelling van de ingedeelde inrichtingen van klasse IB, IC, ID, II en III met toepassing van artikel 4 van de ordonnantie van 5 juni 1997 betreffende de milieuvergunningen worden geschrapt.
```

### brussels-brudalex-2016 p-9479798557988f5e681afbaa (context by lk-424a1d22-cd37-4249-bc75-9a5a863f8d3f)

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

### brussels-brudalex-2016 p-96bfe3910bfccad5f3425b61 (cited by lk-424a1d22-cd37-4249-bc75-9a5a863f8d3f)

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

### brussels-waste-ordinance-2012 p-fd271a235cb26e82f58a86a8 (context by lk-42fec2de-ed96-4293-afd9-a796190dd23a)

```text
Art. 18. § 1. Het is verboden om afvalstoffen achter te laten op een openbare of privéplaats buiten de plaatsen die hiertoe door de bevoegde administratieve overheid voorzien zijn of zonder de bepalingen betreffende het beheer van afvalstoffen na te leven.
§ 2. Onverminderd de toepassing van de ordonnantie van 25 maart 1999, zorgt het Agentschap ambtshalve voor het beheer van achtergelaten afvalstoffen of laat daarvoor zorgen.
```

### brussels-waste-ordinance-2012 p-aca1393f2d7c7b10b479c5bb (cited by lk-42fec2de-ed96-4293-afd9-a796190dd23a)

```text
Art. 19. § 1. [2 Overeenkomstig de artikelen 6 en 17 maken de afvalstoffen het voorwerp uit van een voorbereiding voor hergebruik, hoogwaardige recycling of andere behandelingen voor nuttige toepassing.]2
§ 2. Elke producent of houder van afvalstoffen is verplicht zijn afval te sorteren in overeenstemming met de vigerende reglementering.
§ 3. [2 De afvalstoffen worden gescheiden ingezameld indien dit noodzakelijk is om het afvalbeheer conform te stellen met artikelen 6, 17, 21 of 22 en indien het de voorbereiding voor hergebruik, recycling of andere behandelingen voor nuttige toepassing vergemakkelijkt of verbetert.
Ze worden niet gemengd met andere afvalstoffen of materialen die andere eigenschappen hebben.]2
§ 4. [2 Onder voorbehoud van paragraaf 3 is de gescheiden inzameling verplicht voor :
1° papier ;
2° karton ;
3° metaal ;
4° plastic ;
5° glas ;
6° gevaarlijke huishoudelijke afvalstoffen ;]2
[3 7° bioafval ;]3
[4 8° textiel.]4
§ 5. De Regering bepaalt de regels voor het afvalbeheer en kan de verplichting inzake gescheiden inzameling uitbreiden naar andere categorieën van afvalstoffen.
[1 § 6. [2 ...]2 onverminderd de paragrafen 3 en 4, kunnen de gemeenten, in voorkomend geval, op hun hele grondgebied of op een deel ervan, de producenten of houders van afvalstoffen verplichten om op het terrein waarvan ze eigenaar zijn, of op de weg, gebruik te maken van individuele harde vuilnisbakken waarin de vuilniszakken bestemd voor de ophaling van [2 bioafval]2 en restafval worden geplaatst rekening houdend met de stedenbouwkundige kenmerken van het grondgebied in kwestie en de mogelijkheden van de producenten of houders van afvalstoffen om die harde vuilnisbakken binnen te zetten.
Het Gewestelijk Agentschap voor Netheid bezorgt de bovenvermelde gemeenten een eensluidend advies over hun reglement ter zake. Indien het Gewestelijk Agentschap voor Netheid geen advies uitbrengt binnen dertig dagen, wordt het advies geacht positief te zijn.
Het Gewestelijk Agentschap voor Netheid stelt een standaardmodel van individuele harde vuilnisbak vast.]1
[2 § 7. De Minister tot wiens bevoegdheid het leefmilieu behoort mag afwijkingen van paragraaf 3 toestaan, mits aan ten minste een van de volgende voorwaarden wordt voldaan :
a) het inzamelen van bepaalde soorten afval is niet van invloed op het potentieel ervan om overeenkomstig artikel 6 voorbereiding voor hergebruik, recycling of andere behandelingen voor nuttige toepassing te ondergaan en levert een output van die handelingen op waarvan de kwaliteit vergelijkbaar is met die welke door middel van gescheiden inzameling wordt bereikt ;
b) gescheiden inzameling levert niet de beste milieuresultaten op als de algehele milieueffecten van het beheer van de desbetreffende afvalstromen in aanmerking worden genomen ;
```

### brussels-waste-ordinance-2012 p-b44a1643924adf05c3612ada (cited by lk-42fec2de-ed96-4293-afd9-a796190dd23a)

```text
c) gescheiden inzameling is technisch niet haalbaar wanneer rekening wordt gehouden met goede praktijken op het gebied van afvalinzameling ;
d) gescheiden inzameling zou buitensporig hoge economische kosten meebrengen, rekening houdend met de kosten van negatieve milieu- en gezondheidseffecten van gemengde afvalinzameling en -verwerking, het potentieel voor efficiëntieverbeteringen op het gebied van afvalinzameling en -verwerking, inkomsten uit de verkoop van secundaire grondstoffen alsook de toepassing van het beginsel " de vervuiler betaalt " en uitgebreide producentenverantwoordelijkheid.
Leefmilieu Brussel herbekijkt regelmatig de afwijkingen die krachtens deze paragraaf toegestaan worden, rekening houdend met goede praktijken op het gebied van de gescheiden inzameling van afval en andere ontwikkelingen op het gebied van afvalbeheer.
§ 8. De Regering neemt maatregelen om ervoor te zorgen dat afval dat overeenkomstig artikel 22 en artikel 34 gescheiden is ingezameld met het oog op voorbereiding voor hergebruik en recycling, niet wordt verbrand, met uitzondering van afval dat bij de verdere verwerking van het gescheiden ingezameld afval ontstaat en waarvoor verbranding overeenkomstig artikel 6 het beste milieuresultaat oplevert.
§ 9. Wanneer zulks nodig is voor een afvalbeheer in overeenstemming met de artikelen 6, 17, 21 of 22 en om nuttige toepassing te faciliteren of te verbeteren, neemt de Regering de nodige maatregelen om vóór of tijdens de nuttige toepassing gevaarlijke stoffen en mengsels en bestanddelen van gevaarlijke stoffen te verwijderen met het oog op de verwerking ervan overeenkomstig de artikelen 6 en 17.
§ 10. Uiterlijk 31 december 2021 dient de Regering bij de Commissie een verslag in over de tenuitvoerlegging van dit artikel wat betreft stedelijk afval en bioafval, waarin onder meer wordt aangegeven voor welke materialen en welke territoriale gebieden gescheiden inzameling heeft plaatsgevonden en welke afwijkingen krachtens paragraaf 6 zijn toegestaan.]2
----------
(1)<ORD 2019-04-04/33, art. 2, 006; Inwerkingtreding : 24-04-2019>
(2)<ORD 2021-05-06/01, art. 11, 008; Inwerkingtreding : 22-05-2021>
(3)<ORD 2021-05-06/01, art. 11,c, 008; Inwerkingtreding : 31-12-2023>
(4)<ORD 2021-05-06/01, art. 11,c, 008; Inwerkingtreding : 01-01-2025>
```

### brussels-waste-ordinance-2012 p-ca040541fdc651c0d9bf9f56 (context by lk-42fec2de-ed96-4293-afd9-a796190dd23a)

```text
Art. 20. Wanneer de afvalstoffen niet nuttig toegepast worden, maken ze het voorwerp uit van veilige verwijderingshandelingen die voldoen aan de bepalingen van artikel 17 op het gebied van de bescherming van de menselijke gezondheid en het milieu.
Onderafdeling 2. - Bijzondere bepalingen betreffende hergebruik, voorbereiding van hergebruik en recycling
```

### brussels-brudalex-2016 p-8a8c23d6a792ded19845b76e (cited by lk-42fec2de-ed96-4293-afd9-a796190dd23a)

```text
§ 3. De houder van afvalstoffen geproduceerd op bouw- en afbraakwerven die niet meldings- of milieuvergunningsplichtig zijn in de zin van de ordonnantie milieuvergunningen, is niet onderworpen aan de bepalingen van § 1 met uitzondering van de sortering van de gevaarlijke afvalstoffen.
§ 4. De houder van afvalstoffen die aan boord van voertuigen, treinen, vliegtuigen en schepen zijn ontstaan, is niet onderworpen aan de bepalingen van § 1 met uitzondering van de sortering van de gevaarlijke afvalstoffen.
----------
(1)<BESL 2022-06-23/14, art. 1.29, 005; Inwerkingtreding : 08-08-2022>
```

### brussels-brudalex-2016 p-8965177a059f3d222a656328 (cited by lk-42fec2de-ed96-4293-afd9-a796190dd23a)

```text
Art. 3.7.2.[1 De verschillende afvalstromen bedoeld in artikel 3.7.1 § 1 en ingezameld in het Brussels Hoofdstedelijk Gewest, mogen in dezelfde container of in hetzelfde vervoersmiddel verzameld worden, voor zover deze stromen van elkaar gescheiden worden in verschillende houders.]1
----------
(1)<BESL 2024-10-24/16, art. 1.17, 006; Inwerkingtreding : 01-08-2025>
HOOFDSTUK 8. - Verbranding van afvalstoffen
Afdeling 1. - Het energetisch rendement
```

### brussels-brudalex-2016 p-cba703c6d50ca7b1812ef74d (context by lk-42fec2de-ed96-4293-afd9-a796190dd23a)

```text
Art. 3.8.1. De waarde van de energie-efficiëntieformule, zoals bedoeld in voetnoot (*) van bijlage II van de ordonnantie afvalstoffen wordt vermenigvuldigd met een klimaatcorrectiefactor (CCF), zoals bepaald in bijlage 11.
Afdeling 2. [1 - Belasting op het verbranden van afvalstoffen]1
----------
(1)<Ingevoegd bij BESL 2019-04-25/24, art. 1, 002; Inwerkingtreding : 30-05-2019>
Onderafdeling 1. [1 - Definities]1
----------
(1)<Ingevoegd bij BESL 2019-04-25/24, art. 1, 002; Inwerkingtreding : 30-05-2019>
```

### brussels-waste-ordinance-2012 p-e80ec4e86ee9adcb7f7f60b2 (context by lk-4300f234-9b3e-4c10-9c26-86d400424d95)

```text
voldoet aan de desbetreffende vereisten uit hoofde van de wetgeving inzake chemische stoffen en producten. Aan de voorwaarden van paragraaf 2 moet zijn voldaan voordat de wetgeving inzake chemische stoffen en producten van toepassing is op het materiaal dat niet langer afval is.]1
----------
(1)<ORD 2021-05-06/01, art. 7, 008; Inwerkingtreding : 22-05-2021>
```

### brussels-waste-ordinance-2012 p-e8581e6faa303a044cb509c5 (cited by lk-4300f234-9b3e-4c10-9c26-86d400424d95)

```text
Art. 9/1. [1 § 1. De regering kan bevoegdheden met betrekking tot de controle en traceerbaarheid van afval in de vorm van gerecycleerde granulaten en uitgegraven grond toewijzen aan rechtspersonen, beheersorganisaties genaamd, waar personen die de einde-afvalfase willen verkrijgen zich bij moeten aansluiten.
§ 2. De beheersorganisaties voor gerecycleerde granulaten kunnen de volgende taken uitvoeren:
- het kwaliteitbeheerssysteem van de uitbaters goedkeuren;
- periodieke controles uitvoeren;
- toelatingscertificaten voor de productie van gerecycleerde granulaten afleveren;
- beheerrapporten afleveren;
- overgaan tot het analyseren van stalen van gerecycleerde granulaten of uitgegraven gronden tijdens periodieke controles;
- van uitbaters eisen dat ze stalen nemen of analyses uitvoeren om de kwaliteit van hun gerecycleerde granulaten aan te tonen;
- de opvolging van de traceerbaarheid van verwerkte en uitgewisselde materialen verzekeren.
§ 3. De beheersorganisaties voor uitgegraven grond kunnen de volgende taken uitvoeren:
- een beslissing nemen over technische verslagen;
- een beslissing nemen over het vervoer van uitgegraven gronden;
- grond- en granulatenbeheerrapporten afleveren;
- de opvolging van de traceerbaarheid van verwerkte en uitgewisselde materialen verzekeren.
§ 4. De communicatie en uitwisseling van documenten gebeurt elektronisch, via een digitaal platform dat ter beschikking wordt gesteld door de beheersorganisaties voor gerecycleerde granulaten en uitgegraven gronden.
§ 5. De beheerorganisaties zijn registratieplichtig. De regering bepaalt de voorwaarden waaronder de beheersorganisaties hun activiteiten uitvoeren en de voorwaarden voor registratie. De bepalingen van titel IVbis van de ordonnantie van 5 juni 1997 betreffende milieuvergunningen zijn van toepassing.]1
----------
(1)<Ingevoegd bij ORD 2025-02-13/04, art. 42, 011; Inwerkingtreding : 18-02-2025>
Onderafdeling 3. - Lijst van afvalstoffen
```

### brussels-waste-ordinance-2012 p-e804fc308c8c5d7b7fc2482e (context by lk-4300f234-9b3e-4c10-9c26-86d400424d95)

```text
Art. 10. § 1. Rekening houdend met de op het niveau van de Europese Unie goedgekeurde bepalingen, stelt de Regering een lijst van afvalstoffen op en wijst ze op die lijst de gevaarlijke afvalstoffen aan.
§ 2. De lijst van afvalstoffen vormt de referentienomenclatuur voor het beheer van afvalstoffen.
De opneming van een stof of een voorwerp in de lijst betekent niet dat die stof of dat voorwerp in alle omstandigheden een afvalstof is. Een stof of een voorwerp wordt alleen als afvalstof aangemerkt, indien het gaat om een afvalstof in de zin van artikel 3, 1°.
De aanwijzing van afvalstoffen als gevaarlijke afvalstoffen op die afvalstoffenlijst vormt een vermoeden dat de afvalstoffen een of meer van de gevaarlijke eigenschappen bezitten zoals opgesomd in bijlage 3.
§ 3. De Regering legt de regels vast voor de aanmerking van de niet gevaarlijke aard van de afvalstoffen die, hoewel opgenomen als gevaarlijk in de lijst van afvalstoffen, geen enkele van de in bijlage 3 opgesomde eigenschappen bezitten.
§ 4. De herindeling van gevaarlijke afvalstoffen als niet-gevaarlijke afvalstoffen mag niet plaatsvinden na verdunning of vermenging met het oogmerk de oorspronkelijke concentraties van gevaarlijke stoffen onder de drempelwaarde voor kenmerking als gevaarlijk te brengen.
HOOFDSTUK 3. - Planning van de preventie en het beheer van afvalstoffen
Afdeling 1. - Inhoud
```

### brussels-brudalex-2016 p-a5b24b84b838b0f9c136b737 (cited by lk-4300f234-9b3e-4c10-9c26-86d400424d95)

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

### brussels-brudalex-2016 p-152c6e95ceb199406b9a64af (cited by lk-4300f234-9b3e-4c10-9c26-86d400424d95)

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

### brussels-brudalex-2016 p-d613bd655a356f87a7effdec (context by lk-4300f234-9b3e-4c10-9c26-86d400424d95)

```text
Art. 4.9.13. [1 Ontvangstverklaring
Na de ontvangst van gronden of gerecycleerde granulaten met een beoogd gebruik in of op de bodem, maakt de eindgebruiker, of de door hem gelaste aannemer of onderaannemer, binnen een termijn van vijftien dagen, een ontvangstverklaring over aan de grondbeheerorganisatie.
Door middel van deze ontvangstverklaring bevestigt ofwel de eindgebruiker ofwel de aannemer of de door hem gelaste aannemer of onderaannemer, de geleverde hoeveelheden en het beoogde gebruik overeenkomstig de bepalingen van dit hoofdstuk.]1
----------
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 3, 006; Inwerkingtreding : 01-08-2025>
```

### brussels-brudalex-2016 p-b5301b70fd07695cfff023f8 (context by lk-4300f234-9b3e-4c10-9c26-86d400424d95)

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

### brussels-brudalex-2016 p-894a6a635a0a14272fb854e2 (context by lk-4300f234-9b3e-4c10-9c26-86d400424d95)

```text
Art. 4.9.14. [1 Grondbeheerrapport
§ 1. Op basis van de aangifte tot gebruik of de ontvangstverklaring levert de geregistreerde grondbeheerorganisatie een grondbeheerrapport af aan de afvalstoffenproducent en de eindgebruiker, of de door hem gelaste aannemer of onderaannemer.
Het grondbeheerrapport bevestigt het beoogde gebruik van de gronden of gerecycleerde granulaten in of op de bodem, en bevestigt dat dit gebruik voldoet aan de voorwaarden vermeld in de goedkeuring van het technisch verslag en de vervoerstoelating.
§ 2. In afwijking van paragraaf 1 wordt geen grondbeheerrapport over gemaakt indien de gronden gebruikt werden in het kader van een door Leefmilieu Brussel toegelaten bodembehandeling.
In dit geval bevestigt de slotverklaring dat dit gebruik voldoet aan de voorwaarden van dit hoofdstuk.]1
----------
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 3, 006; Inwerkingtreding : 01-08-2025>
Afdeling 4. [1 - Grondbeheerorganisatie]1
----------
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 3, 006; Inwerkingtreding : 01-08-2025>
```

### brussels-brudalex-2016 p-672298096b2c5ae3b0be74e2 (cited by lk-4300f234-9b3e-4c10-9c26-86d400424d95)

```text
Art. 4.9.15. [1 § 1. Om in aanmerking te komen voor een registratie als een geregistreerde grondbeheerorganisatie van gerecycleerde granulaten voor het Brussels Hoofdstedelijk Gewest dient de aanvrager een registratie in te dienen.
§ 2. De registratieaanvraag gebeurt met behulp van het formulier dat Leefmilieu Brussel ter beschikking stelt. De minimale inhoud van dit formulier is vastgesteld in bijlage 21 van huidig besluit.]1
----------
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 3, 006; Inwerkingtreding : 01-08-2025>
```

### brussels-brudalex-2016 p-d4d66be1c7c3a4a29f8f397c (context by lk-4300f234-9b3e-4c10-9c26-86d400424d95)

```text
Art. 4.9.16. [1 Identificatie van de aanvrager
§ 1°. De aanvrager van een registratie als grondbeheerorganisatie voldoet aan onderstaande voorwaarden:
1. de voorwaarden vermeld artikel 3.1.3;
2. opgericht zijn als een vereniging zonder winstoogmerk conform de wet van 23 maart 2019 tot invoering van het Wetboek van vennootschappen en verenigingen en houdende diverse bepalingen;
3. voldoende representatief zijn voor de verschillende sectoren die betrokken zijn bij het gebruik van gronden en gerecycleerde granulaten in of op de bodem. Een grondbeheerorganisatie is representatief als in de Raad van bestuur twee of meer beroepsorganisaties die voldoende representatief zijn voor de sectoren die bij het gebruik van grond, of gerecycleerde granulaten in of op de bodem betrokken zijn, een mandaat bekleden;
4. als statutair doel hebben om de taken die in dit hoofdstuk zijn toegewezen, uit te voeren, studiewerk over gronden, en gerecycleerde granulaten met een beoogd gebruik in of op de bodem, te verrichten en informatie en advies over bodemmaterialen te verstrekken.
§ 2. De grondbeheerorganisatie is onafhankelijk, onpartijdig en deskundig in zijn activiteitsgebied.]1
----------
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 3, 006; Inwerkingtreding : 01-08-2025>
```

