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
  "seconds": 11.4,
  "detail": "run by the remote factory executor at 3e1cdcc14b2ea566a6dc81f6a6a054b3481ae2dd"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 3.9,
  "detail": "run by the remote factory executor at 3e1cdcc14b2ea566a6dc81f6a6a054b3481ae2dd"
 }
]
```

## lk-45f735c6-af76-4a60-a176-79aa2fbbd574

- inputSha256: `a1e659dfc43b6b60cc2bcb7eb429758da611897abff75175627870ecfe80e3e1`
- dependencyDigests: `{}`
- passages: flemish-gipod-government-decree-2016/p-ffbc8ce116323716dfd7c969 (cited), flemish-gipod-government-decree-2016/p-9124e3d03ffe1aaa5b927841 (cited), flemish-gipod-government-decree-2016/p-f45ac8d16b95d36e5603d47f (context), flemish-gipod-decree-2014/p-637e88b80fe6509ef83608e6 (context), flemish-gipod-decree-2014/p-6bdefe5c205b6cb1332d6ee7 (cited), flemish-gipod-decree-2014/p-5a0088b205c73ffa4369029c (context), flemish-gipod-decree-2014/p-c07249f3d02846aeb6bb196c (context), flemish-gipod-decree-2014/p-775847e36d4e8cef08f5f9f0 (cited), flemish-gipod-decree-2014/p-53d6113cb56f9f3b074c4b48 (context), flemish-gipod-government-decree-2016/p-7d887c9cd3ff24e849571945 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-45f735c6-af76-4a60-a176-79aa2fbbd574","kind":"deadline","title":"GIPOD implementing decree of 9 December 2016, art. 3/1 (version from 13 November 2022): earthworks occupying the public road are entered in GIPOD before the start: category 1 (over 50 m², over 100 m or boring over 50 m) at least two months before, or six months if it may cause utility relocation works; category 2 (over 3 m², over 10 running metres or boring over 10 m) at least four weeks before; category 3 (neither category 1 nor 2, and at most 3 m², at most 10 running metres or a boring of at most 10 m) at the latest the working day before; the category 2 period does not apply to individual utility customer connections that must start faster, local or sector rules remain, and missing these periods cannot lead to a fine where the required permits allow an earlier start; the earthworks on the limitative exemption list of implementing art. 3 are not entered at all","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-gipod-government-decree-2016","passageId":"p-9124e3d03ffe1aaa5b927841","versionId":"1457852","versionStart":"2022-11-13","quote":"1° een grondwerk van categorie 1 dat geen aanleiding kan geven tot een verplaatsingswerk: uiterlijk twee maanden voor de start van de grondwerken;\n2° een grondwerk van categorie 1 dat aanleiding kan geven tot een verplaatsingswerk: uiterlijk zes maanden voor de start van de grondwerken;\n3° een grondwerk van categorie 2: uiterlijk vier weken voor de start van de grondwerken;\n4° een grondwerk van categorie 3: uiterlijk de werkdag voor de start van de grondwerken."},{"id":"e2","sourceId":"flemish-gipod-government-decree-2016","passageId":"p-9124e3d03ffe1aaa5b927841","versionId":"1457852","versionStart":"2022-11-13","quote":"a) een oppervlak, al dan niet een sleuf, dat groter is dan 3 m2, wordt opengebroken;\nb) meer dan tien lopende meter wordt opengebroken;\nc) een boring van meer dan tien lopende meter wordt uitgevoerd;"},{"id":"e3","sourceId":"flemish-gipod-government-decree-2016","passageId":"p-9124e3d03ffe1aaa5b927841","versionId":"1457852","versionStart":"2022-11-13","quote":"De termijn, vermeld in het eerste lid, 3°, is niet van toepassing als de werken betrekking hebben op individuele klantaansluitingen van nutsvoorzieningen die sneller moeten starten."},{"id":"e4","sourceId":"flemish-gipod-government-decree-2016","passageId":"p-9124e3d03ffe1aaa5b927841","versionId":"1457852","versionStart":"2022-11-13","quote":"De termijnen, vermeld in het eerste lid, 1° tot en met 4°, doen geen afbreuk aan de bepalingen uit de toepasselijke lokale of sectorreglementering."},{"id":"e5","sourceId":"flemish-gipod-government-decree-2016","passageId":"p-9124e3d03ffe1aaa5b927841","versionId":"1457852","versionStart":"2022-11-13","quote":"Als de vereiste vergunningen sneller starten toelaten dan kan het niet respecteren van de termijnen, vermeld in het eerste lid, 1° tot en met 4°, geen aanleiding geven tot een administratieve boete"},{"id":"e6","sourceId":"flemish-gipod-decree-2014","passageId":"p-6bdefe5c205b6cb1332d6ee7","versionId":"1546594","versionStart":"2026-07-23","quote":"een grondwerk waarbij een oppervlak van meer dan 50 m2, of een lengte van meer dan 100 lopende meter wordt opengebroken, of waarbij een boring van meer dan 50 lopende meter wordt uitgevoerd."},{"id":"e7","sourceId":"flemish-gipod-decree-2014","passageId":"p-775847e36d4e8cef08f5f9f0","versionId":"1546591","versionStart":"2026-07-23","quote":"Elk grondwerk wordt in het GIPOD ingegeven door de initiatiefnemer of door een natuurlijk persoon of rechtspersoon die de initiatiefnemer heeft aangewezen."},{"id":"e8","sourceId":"flemish-gipod-government-decree-2016","passageId":"p-ffbc8ce116323716dfd7c969","versionId":"1457851","versionStart":"2022-11-13","quote":"Ter uitvoering van artikel 8, § 1, tweede lid, van het GIPOD-decreet van 4 april 2014 wordt de volgende limitatieve lijst van uitzonderingen op de verplichting tot registratie in het GIPOD vastgesteld met behoud van de toepassing van artikel 8, § 4, vijfde lid, van het voormelde decreet:"},{"id":"e9","sourceId":"flemish-gipod-government-decree-2016","passageId":"p-ffbc8ce116323716dfd7c969","versionId":"1457851","versionStart":"2022-11-13","quote":"1° boringen in het kader van geotechnisch, infiltratie- of milieuhygiënisch onderzoek ter voorbereiding van een project;\n2° peilfilters in het kader van geotechnisch, infiltratie- of milieuhygiënisch onderzoek ter voorbereiding van een project;\n3° diepsonderingen in het kader van geotechnisch onderzoek ter voorbereiding van een project;\n4° verkenningssleuven om de ligging van nutsleidingen exact te bepalen ter voorbereiding van een project;\n5° sleuven voor de opmaak van een sloopopvolgingsplan;\n6° herbestrating na een eerder uitgevoerd en geregistreerd grondwerk;\n7° plaatsing van straatmeubilair."},{"id":"e10","sourceId":"flemish-gipod-government-decree-2016","passageId":"p-ffbc8ce116323716dfd7c969","versionId":"1457851","versionStart":"2022-11-13","quote":"De uitzonderingen, vermeld in het eerste lid, 4° en 5°, gelden alleen voor grondwerken als die geen hinder als vermeld in artikel 9/1, § 1, eerste lid, 1°, van het GIPOD-decreet van 4 april 2014, veroorzaken en er geen signalisatievergunning als vermeld in artikel 3, 8° /3, van het voormelde decreet, vereist is."},{"id":"e11","sourceId":"flemish-gipod-government-decree-2016","passageId":"p-9124e3d03ffe1aaa5b927841","versionId":"1457852","versionStart":"2022-11-13","quote":"3° grondwerk van categorie 3: een grondwerk dat geen grondwerk van categorie 1 of 2 is en dat voldoet aan een van de volgende voorwaarden:\na) een oppervlak, al dan niet een sleuf, dat kleiner is dan of dat gelijk is aan 3 m2, wordt opengebroken;\nb) tien lopende meter of minder dan tien lopende meter wordt opengebroken;\nc) een boring van tien lopende meter of minder dan tien lopende meter wordt uitgevoerd."},{"id":"e12","sourceId":"flemish-gipod-government-decree-2016","passageId":"p-9124e3d03ffe1aaa5b927841","versionId":"1457852","versionStart":"2022-11-13","quote":"2° grondwerk van categorie 2: een grondwerk dat geen grondwerk van categorie 1 is en dat voldoet aan een van de volgende voorwaarden:"}],"actor":{"text":"Initiator of earthworks on the public road, or its designee (GIPOD decree art. 8, § 1).","evidenceIds":["e1","e7"]},"action":{"text":"Enter each earthwork in GIPOD within the category deadline before work starts.","evidenceIds":["e1"]},"conditions":[{"text":"Category 1 as defined in GIPOD decree art. 11, § 1 (more than 50 m², more than 100 running metres or a boring of more than 50 m); category 2: not category 1 and more than 3 m², more than 10 running metres or a boring of more than 10 m; category 3: neither category 1 nor 2 and at most 3 m², at most 10 running metres or a boring of at most 10 m.","evidenceIds":["e6","e12","e2","e11"]}],"exceptions":[{"text":"No GIPOD entry at all (implementing art. 3, limitative list under decree art. 8, § 1, second paragraph, without prejudice to art. 8, § 4, fifth paragraph): borings, piezometers and cone penetration tests for geotechnical, infiltration or environmental research preparing a project; survey trenches to locate utility lines exactly preparing a project and trenches for a demolition follow-up plan, these two only if they cause no hindrance as meant in decree art. 9/1, § 1, first paragraph, 1° and need no signalisation permit; re-paving after an earthwork carried out and registered earlier; placing street furniture.","evidenceIds":["e8","e9","e10"]},{"text":"Category 2 period not applicable to individual utility customer connections that must start faster.","evidenceIds":["e3"]},{"text":"Local or sector regulations remain applicable.","evidenceIds":["e4"]},{"text":"No fine for missed periods where the required permits allow an earlier start; the entry itself remains required.","evidenceIds":["e5"]}],"timing":[{"text":"Two months / six months / four weeks / the working day before the start.","evidenceIds":["e1"]}],"quantities":[{"text":"3 m², 10 m, 10 m boring; 50 m², 100 m, 50 m boring.","evidenceIds":["e2","e6"]}],"limitations":["Archived Codex Vlaanderen open-data consolidation of the GIPOD implementing decree of 9 December 2016 (SHA-256 4c24587d…). Arts. 3 and 3/1 are in their only archived versions (from 13 November 2022); the archive already holds the version of art. 1 from 15 February 2026. Amendments after the archive date were not checked.","Category 1 is read with GIPOD decree art. 11, § 1 in its version from 23 July 2026; the wording that applied before that date was not checked.","Urgent earthworks (dringend grondwerk, an unplanned opening) are not 'grondwerk' as defined in decree art. 3 and follow implementing art. 3/7 (entry at the latest the first working day after the start), not this record.","A contractor executing earthworks for a utility or a municipality may be the initiator's designee; who enters the data is a contractual question.","Flie does not connect to GIPOD; a site record could remind the office of these GIPOD and permit deadlines as the company's own planning aid, never as confirmation that the entry or permit exists.","LR5 improvement 2026-12-23: added the limitative exemption list of implementing art. 3 (with the no-hindrance and no-signalisation-permit condition for items 4° and 5°) as an exception, the category 2 and 3 definitions in full, the point that the no-fine rule leaves the entry duty in place, and the version facts.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-5c91b920-3b2f-4e8e-89d9-40d31676e733

- inputSha256: `e45666dd5211285064004f128fbd8b933b8637ae4f8a9cf60d23eed961950e7e`
- dependencyDigests: `{}`
- passages: flemish-gipod-decree-2014/p-0d424b20f8ea420e5675c2cf (context), flemish-gipod-decree-2014/p-2a9564610d4a8904a9140f25 (cited), flemish-gipod-decree-2014/p-39e4dd71f316a1404c0b9fe1 (context), flemish-gipod-government-decree-2016/p-79e408298b51b6f511c1ecc7 (context), flemish-gipod-government-decree-2016/p-d21383a276a182f1536792c4 (cited), flemish-gipod-government-decree-2016/p-83dd6c56ad4adf702ec6bb70 (cited), flemish-gipod-government-decree-2016/p-e98c04c1c63addbd576945fe (context), flemish-gipod-government-decree-2016/p-3524607125b380017c78be96 (context), flemish-gipod-government-decree-2016/p-220effd103562ed007ae41cc (cited), flemish-gipod-government-decree-2016/p-9ecd975e8673189c934d48e0 (cited), flemish-gipod-government-decree-2016/p-7d887c9cd3ff24e849571945 (context), flemish-gipod-decree-2014/p-db8fec3208386eec5d2b4907 (context), flemish-gipod-decree-2014/p-03e012237f82195197df33f0 (cited), flemish-gipod-decree-2014/p-8ea53b399b54bdf998f1431d (context)

```json
{"schemaVersion":"1.1.0","id":"lk-5c91b920-3b2f-4e8e-89d9-40d31676e733","kind":"deadline","title":"GIPOD decree of 4 April 2014, art. 12 (version from 1 January 2022), with implementing decree of 9 December 2016, art. 4 (version from 13 November 2022), both in force since 1 June 2021: every detour set up for an earthwork, work or event is entered in GIPOD by the municipality or its designee, with the initial proposal at least three weeks before the detour starts (or immediately once the causing occupation becomes known later), stating at least the route, direction, period, description and the road users who must follow it","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-gipod-decree-2014","passageId":"p-2a9564610d4a8904a9140f25","versionId":"1440063","versionStart":"2022-01-01","quote":"Als een omleiding wordt ingesteld voor een grondwerk, een werk of een evenement, wordt die in het GIPOD ingegeven."},{"id":"e2","sourceId":"flemish-gipod-government-decree-2016","passageId":"p-d21383a276a182f1536792c4","versionId":"1457860","versionStart":"2022-11-13","quote":"Elke omleiding als vermeld in artikel 12 van het GIPOD-decreet van 4 april 2014 wordt ofwel door de gemeente, ofwel door de natuurlijke persoon of rechtspersoon die de gemeente heeft aangewezen, ingegeven in het GIPOD. Het initiële voorstel van omleiding wordt uiterlijk drie weken vóór de geplande aanvang van de omleiding ingegeven."},{"id":"e3","sourceId":"flemish-gipod-government-decree-2016","passageId":"p-d21383a276a182f1536792c4","versionId":"1457860","versionStart":"2022-11-13","quote":"In dat geval moet de omleiding onmiddellijk bij kennisneming van de veroorzakende geplande werkopdracht of andere inname worden ingegeven in het GIPOD."},{"id":"e4","sourceId":"flemish-gipod-government-decree-2016","passageId":"p-83dd6c56ad4adf702ec6bb70","versionId":"1457860","versionStart":"2022-11-13","quote":"1° het traject;\n2° de richting;\n3° de periode;\n4° een beschrijving;\n5° de weggebruikers die de omleiding moeten volgen."},{"id":"e5","sourceId":"flemish-gipod-government-decree-2016","passageId":"p-220effd103562ed007ae41cc","versionId":"1367566","versionStart":"2019-03-24","quote":"Artikel 8, § 1, tweede en derde lid, artikel 8, § 2, 3°, artikel 9 en artikel 12 van het GIPOD-decreet van 4 april 2014 treden in werking op 1 juni 2021."},{"id":"e6","sourceId":"flemish-gipod-government-decree-2016","passageId":"p-9ecd975e8673189c934d48e0","versionId":"1367567","versionStart":"2019-03-24","quote":"Dit besluit treedt in werking op 1 januari 2017 met uitzondering van artikel 1, 2 en 4, die in werking treden op 1 juni 2021."},{"id":"e7","sourceId":"flemish-gipod-decree-2014","passageId":"p-03e012237f82195197df33f0","versionId":"1243464","versionStart":"2016-07-01","quote":"Artikel 8, § 1, tweede en derde lid, artikel 8, § 2, 3°, en artikel 9 en 12, treden in werking op een door de Vlaamse Regering vast te stellen datum en ten vroegste op de datum, vermeld in het eerste lid."},{"id":"e8","sourceId":"flemish-gipod-government-decree-2016","passageId":"p-d21383a276a182f1536792c4","versionId":"1457860","versionStart":"2022-11-13","quote":"De termijn, vermeld in het eerste lid, is niet van toepassing als het grondwerk, het werk of het evenement die de omleiding veroorzaakt, niet bekend is binnen die termijn."}],"actor":{"text":"Municipality or the person it designates (possibly the contractor).","evidenceIds":["e2"]},"action":{"text":"Enter the detour in GIPOD with the minimum information.","evidenceIds":["e1","e2","e4"]},"exceptions":[{"text":"The three-week period does not apply if the earthwork, work or event causing the detour is not known within that period; the detour must then be entered immediately on becoming aware of the causing occupation.","evidenceIds":["e8","e3"]}],"timing":[{"text":"Initial proposal at least three weeks before the detour starts.","evidenceIds":["e2"]},{"text":"Art. 12 and implementing art. 4 in force since 1 June 2021 (decree art. 17, second paragraph; implementing arts. 8 and 9).","evidenceIds":["e7","e5","e6"]}],"limitations":["Archived Codex Vlaanderen open-data consolidations of the GIPOD decree of 4 April 2014 (SHA-256 fd37a1c0…) and of the implementing decree of 9 December 2016 (SHA-256 4c24587d…). Art. 12 is in its version from 1 January 2022 and implementing art. 4 in its version from 13 November 2022, the latest versions in archives that already contain versions from 23 July 2026 (decree) and 15 February 2026 (implementing decree) of other articles. The wording that applied from 1 June 2021 until those dates is not archived and stays unknown. Amendments after the archive dates were not checked.","Later changes to an entered detour fall under decree art. 13 (update within three working days of becoming aware), stated in lk-e2d3f586-9f82-42cc-b9fc-51af705c78ac.","A contractor only has this duty if the municipality designates it.","Flie does not connect to GIPOD; a site record could remind the office of these GIPOD and permit deadlines as the company's own planning aid, never as confirmation that the entry or permit exists.","LR5 improvement 2026-12-23: added the entry-into-force chain (decree art. 17, second paragraph; implementing arts. 8 and 9: 1 June 2021), the archived version facts, the first sentence of the late-knowledge exception and the pointer to the art. 13 update duty.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-72c24059-7615-4b25-bf23-d6aafedfb9d7

- inputSha256: `445bffd7a7bf5af14cc9ea0620823d4bb2949f662e4cf6b06afce6f5c661fa6c`
- dependencyDigests: `{}`
- passages: flemish-gipod-decree-2014/p-76e0ae58501d3e2733aef2a9 (context), flemish-gipod-decree-2014/p-1c8c431b2d38c28b946ed7bd (cited), flemish-gipod-decree-2014/p-1dcd9118e5e22edf62c2ff7a (context), flemish-gipod-decree-2014/p-6121509de0c8de09fc835661 (context), flemish-gipod-decree-2014/p-0b6a6fbde827c082f9551d25 (cited), flemish-gipod-decree-2014/p-e54a3660b3c021ee70e5cc25 (context), flemish-gipod-decree-2014/p-c07249f3d02846aeb6bb196c (context), flemish-gipod-decree-2014/p-775847e36d4e8cef08f5f9f0 (cited), flemish-gipod-decree-2014/p-53d6113cb56f9f3b074c4b48 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-72c24059-7615-4b25-bf23-d6aafedfb9d7","kind":"obligation","title":"GIPOD decree of 4 April 2014, arts. 8, § 5 and 9, § 3 (version from 23 July 2026): the initiator or its designee files every application for a signalisation permit or annual signalisation permit for earthworks or works, except signalisation on motorways, with the municipality through the municipal e-desk, or through the GIPOD e-desk if the municipality has none; as the effect of the route chosen for works (art. 9, § 3), the municipality (not the initiator) forwards the data of a municipal e-desk filing to GIPOD and a GIPOD e-desk filing registers the work automatically","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-gipod-decree-2014","passageId":"p-1c8c431b2d38c28b946ed7bd","versionId":"1546591","versionStart":"2026-07-23","quote":"De initiatiefnemer, of een natuurlijk persoon of rechtspersoon die de initiatiefnemer heeft aangewezen, dient alle aanvragen tot signalisatievergunning of jaarvergunning signalisatie, met uitzondering van de aanvragen voor signalisatie op autosnelwegen, bij de gemeente in via het e-loket van de gemeente of via het e-loket van het GIPOD als de gemeente zelf niet over een e-loket beschikt."},{"id":"e2","sourceId":"flemish-gipod-decree-2014","passageId":"p-0b6a6fbde827c082f9551d25","versionId":"1546592","versionStart":"2026-07-23","quote":"Als de aanvraag, vermeld in het eerste lid, via het e-loket van de gemeente gebeurt, stuurt de gemeente de voor het GIPOD noodzakelijke informatie door naar het GIPOD, wat resulteert in een registratie in het GIPOD."},{"id":"e3","sourceId":"flemish-gipod-decree-2014","passageId":"p-0b6a6fbde827c082f9551d25","versionId":"1546592","versionStart":"2026-07-23","quote":"Als de aanvraag, vermeld in het eerste lid, via het e-loket van het GIPOD wordt ingediend, wordt het werk automatisch geregistreerd in het GIPOD."},{"id":"e4","sourceId":"flemish-gipod-decree-2014","passageId":"p-775847e36d4e8cef08f5f9f0","versionId":"1546591","versionStart":"2026-07-23","quote":"Elk grondwerk wordt in het GIPOD ingegeven door de initiatiefnemer of door een natuurlijk persoon of rechtspersoon die de initiatiefnemer heeft aangewezen."},{"id":"e5","sourceId":"flemish-gipod-decree-2014","passageId":"p-0b6a6fbde827c082f9551d25","versionId":"1546592","versionStart":"2026-07-23","quote":"De initiatiefnemer, of een natuurlijk persoon of rechtspersoon die de initiatiefnemer heeft aangewezen, dient alle aanvragen tot signalisatievergunning of jaarvergunning signalisatie, met uitzondering van de aanvragen voor signalisatie op autosnelwegen, bij de gemeente in via het e-loket van de gemeente of via het e-loket van het GIPOD als de gemeente niet over een eigen e-loket beschikt."},{"id":"e6","sourceId":"flemish-gipod-decree-2014","passageId":"p-775847e36d4e8cef08f5f9f0","versionId":"1546591","versionStart":"2026-07-23","quote":"De Vlaamse Regering kan een limitatieve lijst van uitzonderingen op de verplichting, vermeld in het eerste lid, vastleggen."}],"actor":{"text":"Initiator of earthworks or works, or its designee.","evidenceIds":["e1","e5"]},"action":{"text":"File signalisation permit applications with the municipality through the prescribed e-desk.","evidenceIds":["e1","e5"]},"conditions":[{"text":"Effect of the route for works only (art. 9, § 3, second and third paragraphs), not a duty of the initiator: after a filing through the municipal e-desk the municipality forwards the information needed for GIPOD, which results in a registration; a filing through the GIPOD e-desk registers the work automatically. Art. 8, § 5 (earthworks) has no such sentence; earthworks are entered by the initiator under art. 8, § 1, subject to the limitative list of exceptions the government may set.","evidenceIds":["e2","e3","e4","e6"]}],"exceptions":[{"text":"Signalisation on motorways is excluded.","evidenceIds":["e1","e5"]}],"limitations":["Archived Codex Vlaanderen open-data consolidation of the GIPOD decree of 4 April 2014 (SHA-256 fd37a1c0…). Arts. 8 and 9 are in their versions from 23 July 2026, the latest in the archive; whether §§ 5 and 3 applied in the same wording before that date was not checked. Amendments after the archive date were not checked.","The forwarding and automatic-registration sentences are in art. 9, § 3 (works) only; art. 8, § 5 (earthworks) leaves the transfer of e-desk data to periods set by the government.","The minimum data (signalisation plan, site zone drawn on the GRB, period, link to the earthwork or work) and the forwarding of e-desk data within two working days are in implementing decree arts. 3/3 and 3/5; the exemption list for earthwork entries is implementing art. 3.","Filing an application is not the grant of a permit; the municipality's decision on it is outside this record.","Flie does not connect to GIPOD; a site record could remind the office of these GIPOD and permit deadlines as the company's own planning aid, never as confirmation that the entry or permit exists.","LR5 improvement 2026-12-23: the forwarding and automatic registration of art. 9, § 3 are now stated as the effect of the route and the municipality's step, not the initiator's duty; added the power to set exceptions to the art. 8, § 1 entry duty and the version facts.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-851009b9-9a36-4878-bf2f-1eefddcf8097

- inputSha256: `277e97000adb17cfe89233d7199a71ab1170adea258edc18b08a8b712bfc39cb`
- dependencyDigests: `{}`
- passages: flemish-gipod-decree-2014/p-355488767dbf9b59078e6cfc (context), flemish-gipod-decree-2014/p-76e0ae58501d3e2733aef2a9 (cited), flemish-gipod-decree-2014/p-1c8c431b2d38c28b946ed7bd (context)

```json
{"schemaVersion":"1.1.0","id":"lk-851009b9-9a36-4878-bf2f-1eefddcf8097","kind":"obligation","title":"GIPOD decree of 4 April 2014, art. 8, § 4 (version from 23 July 2026): where the initiator of earthworks must hold a permission (toelating) or an annual earthworks permit, or must notify the earthworks to the domain manager (domeinbeheerder), the initiator or its designee sends all notifications and all applications for a permission or an annual earthworks permit, with the necessary documents, to the domain manager through GIPOD; when the municipality is not the domain manager it is always informed of them through GIPOD, and the domain manager sends every answer in connection with such an application through GIPOD; the obligations of the decree are without prejudice to applicable sector regulations","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-gipod-decree-2014","passageId":"p-76e0ae58501d3e2733aef2a9","versionId":"1546591","versionStart":"2026-07-23","quote":"In deze paragraaf wordt verstaan onder jaarvergunning grondwerken: een vergunning op jaarbasis van de bevoegde overheid om bepaalde grondwerken uit te voeren."},{"id":"e2","sourceId":"flemish-gipod-decree-2014","passageId":"p-76e0ae58501d3e2733aef2a9","versionId":"1546591","versionStart":"2026-07-23","quote":"Als de initiatiefnemer over een toelating of over een jaarvergunning grondwerken moet beschikken, of die grondwerken moet melden aan de domeinbeheerder, richt de initiatiefnemer of een natuurlijk persoon of rechtspersoon die de initiatiefnemer heeft aangewezen, alle meldingen en de volgende aanvragen met de nodige documenten aan de domeinbeheerder via het GIPOD:"},{"id":"e3","sourceId":"flemish-gipod-decree-2014","passageId":"p-76e0ae58501d3e2733aef2a9","versionId":"1546591","versionStart":"2026-07-23","quote":"Als de gemeente bij een aanvraag of melding als vermeld in het tweede lid geen domeinbeheerder is, wordt de gemeente altijd op de hoogte gebracht van de voormelde aanvragen of meldingen via het GIPOD."},{"id":"e4","sourceId":"flemish-gipod-decree-2014","passageId":"p-76e0ae58501d3e2733aef2a9","versionId":"1546591","versionStart":"2026-07-23","quote":"De domeinbeheerder verstuurt elk antwoord in het kader van de aanvraag, vermeld in het tweede lid, via het GIPOD."},{"id":"e5","sourceId":"flemish-gipod-decree-2014","passageId":"p-76e0ae58501d3e2733aef2a9","versionId":"1546591","versionStart":"2026-07-23","quote":"De verplichtingen, vermeld in dit decreet, doen geen afbreuk aan de bepalingen uit toepasselijke sectorreglementering."},{"id":"e6","sourceId":"flemish-gipod-decree-2014","passageId":"p-76e0ae58501d3e2733aef2a9","versionId":"1546591","versionStart":"2026-07-23","quote":"1° alle aanvragen tot toelating;\n2° alle aanvragen voor een jaarvergunning grondwerken."}],"actor":{"text":"Initiator of earthworks or a person it designates.","evidenceIds":["e2"]},"action":{"text":"Send all notifications and all applications for a permission or an annual earthworks permit, with the necessary documents, to the domain manager through GIPOD.","evidenceIds":["e2","e6"]},"conditions":[{"text":"The initiator must hold a permission or an annual earthworks permit (a permit on an annual basis from the competent authority to carry out certain earthworks), or must notify the earthworks to the domain manager.","evidenceIds":["e1","e2"]},{"text":"Effect of the GIPOD route (third and fourth paragraphs, other actors): when the municipality is not the domain manager it is always informed of the applications or notifications through GIPOD; the domain manager sends every answer in connection with an application through GIPOD (the text says this for applications, not for notifications).","evidenceIds":["e3","e4"]}],"exceptions":[{"text":"Sector regulations remain applicable.","evidenceIds":["e5"]}],"limitations":["Archived Codex Vlaanderen open-data consolidation of the GIPOD decree of 4 April 2014 (SHA-256 fd37a1c0…). Art. 8 is archived only in its version from 23 July 2026; whether § 4 applied in the same wording before that date was not checked. Amendments after the archive date were not checked.","§ 4 sets no period. The minimum data on the application, notification or annual permit and on the answer, and the forwarding of e-desk data to GIPOD within two working days, are in implementing decree art. 3/2, outside the assigned passages.","The decree uses 'domeinbeheerder' (domain manager); the third paragraph shows that the municipality is not always the domain manager.","Flie does not connect to GIPOD; a site record could remind the office of these GIPOD and permit deadlines as the company's own planning aid, never as confirmation that the entry or permit exists.","LR5 improvement 2026-12-23: 'road manager' replaced by the statutory 'domain manager'; the answer through GIPOD is limited to applications as in the text; the municipality's information and the domain manager's answer are stated as the effect of the route for other actors; the version date was removed from timing because it is not a period of the rule.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-90cdd325-093e-4b7a-8cfa-1b8933cbe28c

- inputSha256: `d15ed66d63c9bf7ea6e93cdf5323278487a9d8334ef2aec0812860506b1414b1`
- dependencyDigests: `{}`
- passages: flemish-permit-decree-2014/p-68dc43fc54eb7879ec94127b (context), flemish-permit-decree-2014/p-6f46bbba925346795895dd90 (cited), flemish-permit-decree-2014/p-2cf5ce0b2338df0fb7bf02f0 (context), flemish-permit-decree-2014/p-b2c06420749bd1db6615ee92 (context), flemish-permit-decree-2014/p-ee5bdd5c2b1652da4e1b9e70 (cited), flemish-permit-decree-2014/p-2b4c22afa9172f5baf77c1bc (context), flemish-permit-decree-2014/p-d91ce628abcbcabaf9203a23 (cited)

```json
{"schemaVersion":"1.1.0","id":"lk-90cdd325-093e-4b7a-8cfa-1b8933cbe28c","kind":"deadline","title":"Environmental Permit Decree art. 99, § 1, first subparagraph, and § 3, first and second subparagraphs (version from 20 August 2026): an environmental permit lapses by law if the permitted urban-development works are not started within two years of the final permit, are interrupted for more than three consecutive years, or the permitted buildings are not wind-tight within five years; it also lapses if a permitted operation does not start, or imposed charges are not carried out, within five years (the charges ground applies to applications filed from 1 January 2024); where only part of a building project is concerned, only the unfinished part lapses, and where only part of the operation of a classified installation or activity is concerned, only that part lapses; the periods can be extended, counted per phase or suspended under other rules","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-permit-decree-2014","passageId":"p-6f46bbba925346795895dd90","versionId":"1548810","versionStart":"2026-08-20","quote":"§ 1. De omgevingsvergunning vervalt van rechtswege in elk van de volgende gevallen:"},{"id":"e2","sourceId":"flemish-permit-decree-2014","passageId":"p-6f46bbba925346795895dd90","versionId":"1548810","versionStart":"2026-08-20","quote":"1° als de verwezenlijking van de vergunde stedenbouwkundige handelingen niet wordt gestart binnen de twee jaar na het verlenen van de definitieve omgevingsvergunning;"},{"id":"e3","sourceId":"flemish-permit-decree-2014","passageId":"p-6f46bbba925346795895dd90","versionId":"1548810","versionStart":"2026-08-20","quote":"2° als het uitvoeren van de vergunde stedenbouwkundige handelingen meer dan drie opeenvolgende jaren wordt onderbroken;"},{"id":"e4","sourceId":"flemish-permit-decree-2014","passageId":"p-6f46bbba925346795895dd90","versionId":"1548810","versionStart":"2026-08-20","quote":"3° als de vergunde gebouwen niet winddicht zijn binnen vijf jaar na het verlenen van de definitieve omgevingsvergunning;"},{"id":"e5","sourceId":"flemish-permit-decree-2014","passageId":"p-6f46bbba925346795895dd90","versionId":"1548810","versionStart":"2026-08-20","quote":"4° als de exploitatie van de vergunde activiteit of inrichting niet binnen vijf jaar na het verlenen van de definitieve omgevingsvergunning aanvangt;"},{"id":"e6","sourceId":"flemish-permit-decree-2014","passageId":"p-6f46bbba925346795895dd90","versionId":"1548810","versionStart":"2026-08-20","quote":"6° als de lasten die in de omgevingsvergunning zijn opgelegd niet zijn uitgevoerd binnen vijf jaar na het verlenen van de definitieve omgevingsvergunning voor stedenbouwkundige handelingen."},{"id":"e7","sourceId":"flemish-permit-decree-2014","passageId":"p-ee5bdd5c2b1652da4e1b9e70","versionId":"1548812","versionStart":"2026-08-20","quote":"Artikel 99, § 1, 6°, en artikel 102, § 1, eerste lid, 3°, en § 2, eerste lid, 4°, zijn van toepassing op vergunningsaanvragen die ingediend zijn vanaf 1 januari 2024."},{"id":"e8","sourceId":"flemish-permit-decree-2014","passageId":"p-d91ce628abcbcabaf9203a23","versionId":"1548810","versionStart":"2026-08-20","quote":"§ 3. Als de gevallen, vermeld in paragraaf 1, betrekking hebben op een gedeelte van het bouwproject, vervalt de omgevingsvergunning alleen voor het niet-afgewerkte gedeelte van een bouwproject. Een gedeelte is eerst afgewerkt als het, in voorkomend geval na de sloping van de niet-afgewerkte gedeelten, kan worden beschouwd als een afzonderlijke constructie die voldoet aan de bouwfysische vereisten."},{"id":"e9","sourceId":"flemish-permit-decree-2014","passageId":"p-d91ce628abcbcabaf9203a23","versionId":"1548810","versionStart":"2026-08-20","quote":"Als de gevallen, vermeld in paragraaf 1 of 2, alleen betrekking hebben op een gedeelte van de exploitatie van de ingedeelde inrichting of activiteit, vervalt de omgevingsvergunning alleen voor dat gedeelte."}],"actor":{"text":"Holder of an environmental permit (omgevingsvergunning) for urban-development acts or for the operation of a classified installation or activity.","evidenceIds":["e1","e2","e5"]},"action":{"text":"The permit lapses by operation of law (van rechtswege) in each listed case, without a decision by the authority.","evidenceIds":["e1"]},"conditions":[{"text":"Where a lapse case concerns only part of the building project, the permit lapses only for the unfinished part; a part counts as finished only if, after demolition of unfinished parts where needed, it can be seen as a separate construction meeting the building-physics requirements.","evidenceIds":["e8"]},{"text":"Where a lapse case of § 1 or § 2 concerns only part of the operation of the classified installation or activity, the permit lapses only for that part.","evidenceIds":["e9"]}],"timing":[{"text":"Start of the permitted urban-development works: within two years of the grant of the final environmental permit.","evidenceIds":["e2"]},{"text":"Execution must not be interrupted for more than three consecutive years.","evidenceIds":["e3"]},{"text":"Permitted buildings must be wind-tight (winddicht) within five years of the final permit.","evidenceIds":["e4"]},{"text":"The operation of a permitted activity or installation must start within five years of the final permit.","evidenceIds":["e5"]},{"text":"Charges (lasten) imposed in the permit must be carried out within five years of the final permit for urban-development acts; this ground applies to permit applications filed from 1 January 2024.","evidenceIds":["e6","e7"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Environmental Permit Decree of 25 April 2014 (omgevingsvergunningsdecreet, SHA-256 1871f4e8…). Art. 99 is shown in its version from 20 August 2026 (Codex version 1548810, no end date given) and art. 393/1 in its version from 20 August 2026 (Codex version 1548812). Whether these versions are still the ones in force on 9 December 2026, and any later amendment, was not verified.","Not cited: § 1, 5° (retail activities within five years) and the matching third subparagraph of § 3, § 2 (lapse of an operating permit after more than five consecutive years of interruption, destruction by fire or explosion, voluntary manure-production stop), §§ 2/1 and 2/2 (retail, vegetation); art. 112 applies this lapse regime to notifications (meldingsakte). The extension of the two-year start period (which also extends the periods of 3° to 6°) and the counting per phase are in lk-b9f100f9-527d-4020-9add-1587b770eb6b (art. 99, § 1, second to fifth subparagraphs); the suspension of the periods is in lk-1540ffdd-bf51-4d78-8f1a-af465ebbf1c7 (art. 101). A lapse date cannot be derived from the permit date alone without those rules.","The decree does not define in this passage when works count as 'started' or a building as 'wind-tight'; case law and practice on those notions were not researched.","For Flie: a project or site may hold the date of the final permit and reminder dates the company derives from it, as the company's own unvalidated planning data; Flie must not state that a permit is valid or has lapsed.","LR5 improvement 2026-12-23: added the second subparagraph of art. 99, § 3 (lapse limited to the affected part of an operation) and named the records on extension, phases and suspension that change when lapse occurs.","Research proposition checked against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-92ef3d3d-ea53-4dc9-89df-c923224c7a00

- inputSha256: `57ed24d77fc0506fa48a5fa54f7b01ccdb1084eef29af0cdbd66258c1f542283`
- dependencyDigests: `{}`
- passages: flemish-gipod-decree-2014/p-508e044db9705bea92bc08aa (context), flemish-gipod-decree-2014/p-7d579b744db4614b87bbfe93 (cited), flemish-gipod-decree-2014/p-88e9e00094e7dfd85d4a4eb2 (context), flemish-gipod-government-decree-2016/p-45121a5109f35855d9d13502 (context), flemish-gipod-government-decree-2016/p-79e408298b51b6f511c1ecc7 (cited), flemish-gipod-government-decree-2016/p-d21383a276a182f1536792c4 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-92ef3d3d-ea53-4dc9-89df-c923224c7a00","kind":"deadline","title":"GIPOD decree of 4 April 2014, art. 11, § 4 (version from 23 July 2026), with implementing decree art. 3/8: for a category 1 earthwork without common-trench utility works the initiator files a project request in GIPOD at the latest two months before the planned start, unless at the latest six months before the start a coordination meeting organised by the initiator took place, to which it invited at least the municipality, the domain managers, the public-transport companies and the cable and pipe managers whose cooperation zone overlaps the earthwork zone; the initiator sets an answer period of at least 20 days after receipt and a linking period of at least 55 days from receipt; no answer in time counts as a negative answer, and so does a timely positive answer without a linked earthwork in the linking period; project requests are mandatory from 1 June 2023","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-gipod-decree-2014","passageId":"p-7d579b744db4614b87bbfe93","versionId":"1546594","versionStart":"2026-07-23","quote":"geeft de initiatiefnemer, of de natuurlijke persoon of rechtspersoon die de initiatiefnemer heeft aangewezen, een projectaanvraag in het GIPOD in, uiterlijk twee maanden voor de geplande aanvang van het grondwerk."},{"id":"e2","sourceId":"flemish-gipod-decree-2014","passageId":"p-7d579b744db4614b87bbfe93","versionId":"1546594","versionStart":"2026-07-23","quote":"Als uiterlijk zes maanden voor de geplande aanvang van de werkzaamheden een coördinatievergadering heeft plaatsgevonden, is de initiatiefnemer vrijgesteld van de verplichting, vermeld in het eerste lid."},{"id":"e3","sourceId":"flemish-gipod-decree-2014","passageId":"p-7d579b744db4614b87bbfe93","versionId":"1546594","versionStart":"2026-07-23","quote":"De initiatiefnemer nodigt voor de coördinatievergadering ten minste de betrokken gemeente, de domeinbeheerders, de maatschappijen voor geregeld vervoer en de beheerders van kabels en leidingen uit als de samenwerkingszone van die partijen overlapt met de grondwerkzone."},{"id":"e4","sourceId":"flemish-gipod-decree-2014","passageId":"p-7d579b744db4614b87bbfe93","versionId":"1546594","versionStart":"2026-07-23","quote":"Deze termijn bedraagt minstens twintig dagen na de ontvangst van de aanvraag."},{"id":"e5","sourceId":"flemish-gipod-decree-2014","passageId":"p-7d579b744db4614b87bbfe93","versionId":"1546594","versionStart":"2026-07-23","quote":"Deze termijn bedraagt minstens vijfenvijftig dagen vanaf ontvangst van de projectaanvraag."},{"id":"e6","sourceId":"flemish-gipod-government-decree-2016","passageId":"p-79e408298b51b6f511c1ecc7","versionId":"1457859","versionStart":"2022-11-13","quote":"De projectaanvragen zijn verplicht vanaf 1 juni 2023 ter uitvoering van artikel 11, § 4, zevende lid, van het GIPOD-decreet van 4 april 2014."},{"id":"e7","sourceId":"flemish-gipod-decree-2014","passageId":"p-7d579b744db4614b87bbfe93","versionId":"1546594","versionStart":"2026-07-23","quote":"Die coördinatievergadering wordt georganiseerd door de initiatiefnemer met als doel werkzaamheden in de grondwerkzone op elkaar af te stemmen."},{"id":"e8","sourceId":"flemish-gipod-decree-2014","passageId":"p-7d579b744db4614b87bbfe93","versionId":"1546594","versionStart":"2026-07-23","quote":"De initiatiefnemer die de projectaanvraag, vermeld in het eerste lid, ingeeft in het GIPOD, bepaalt de termijn waarin de ontvangers van de projectaanvraag op de projectaanvraag moeten antwoorden."},{"id":"e9","sourceId":"flemish-gipod-decree-2014","passageId":"p-7d579b744db4614b87bbfe93","versionId":"1546594","versionStart":"2026-07-23","quote":"Als de ontvanger van de projectaanvraag binnen die antwoordtermijn geen antwoord heeft verstrekt, geldt dat als een negatief antwoord van die ontvanger."},{"id":"e10","sourceId":"flemish-gipod-decree-2014","passageId":"p-7d579b744db4614b87bbfe93","versionId":"1546594","versionStart":"2026-07-23","quote":"De initiatiefnemer die de projectvraag, vermeld in het eerste lid, ingeeft in het GIPOD, bepaalt de termijn waarin de ontvangers van de projectaanvraag die een positief antwoord hebben verstrekt binnen de termijn, vermeld in het vierde lid, een grondwerk moeten koppelen."},{"id":"e11","sourceId":"flemish-gipod-decree-2014","passageId":"p-7d579b744db4614b87bbfe93","versionId":"1546594","versionStart":"2026-07-23","quote":"Als de ontvangers van de projectaanvraag die een positief antwoord hebben verstrekt binnen de termijn, vermeld in het vierde lid, geen grondwerk koppelen binnen de termijn, vermeld in het vijfde lid, geldt dat als een negatief antwoord."},{"id":"e12","sourceId":"flemish-gipod-decree-2014","passageId":"p-7d579b744db4614b87bbfe93","versionId":"1546594","versionStart":"2026-07-23","quote":"Voor elk grondwerk van categorie 1 waarbij de initiatiefnemer niet de intentie heeft om nutswerken in een gemeenschappelijke sleuf uit te voeren,"}],"actor":{"text":"Initiator of a category 1 earthwork without common-trench utility works, or its designee.","evidenceIds":["e1"]},"action":{"text":"File a project request in GIPOD in time or hold an early coordination meeting.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Category 1 earthwork for which the initiator does not intend to carry out utility works in a common trench.","evidenceIds":["e12"]},{"text":"Consequences set by § 4: a recipient that gives no answer within the answer period is treated as having answered negatively; a recipient that answered positively in time but links no earthwork within the linking period is also treated as having answered negatively.","evidenceIds":["e9","e11"]}],"exceptions":[{"text":"Exempt if, at the latest six months before the planned start of the works, a coordination meeting took place, organised by the initiator to coordinate works in the earthwork zone, to which it invited at least the municipality concerned, the domain managers, the public-transport companies and the cable and pipe managers whose cooperation zone overlaps the earthwork zone.","evidenceIds":["e2","e7","e3"]}],"timing":[{"text":"Project request at the latest two months before the planned start of the earthwork. The initiator sets the answer period, at least twenty days after receipt of the request, and the period within which recipients that answered positively in time must link an earthwork, at least fifty-five days from receipt. Project requests are mandatory from 1 June 2023 (implementing art. 3/8).","evidenceIds":["e1","e8","e4","e10","e5","e6"]}],"limitations":["Archived Codex Vlaanderen open-data consolidation of the GIPOD decree of 4 April 2014 (SHA-256 fd37a1c0…). Art. 11 is archived only in its version from 23 July 2026; whether § 4 applied in the same wording before that date was not checked. Amendments after the archive date were not checked.","Archived Codex Vlaanderen open-data consolidation of the GIPOD implementing decree of 9 December 2016 (SHA-256 4c24587d…). Art. 3/8 (version from 13 November 2022, the only archived version) refers to the seventh paragraph of art. 11, § 4, which in the archived 2026 version is the sentence on when project requests become mandatory. Amendments after the archive date were not checked.","Works (werk) larger than 50 m² have a separate project-request duty under art. 11/1 (from 23 July 2026); the 1 June 2023 start of implementing art. 3/8 refers to art. 11, § 4 only. Where common-trench utility works are intended, § 3 (trench-synergy requests) applies instead of § 4.","Flie does not connect to GIPOD; a site record could remind the office of these GIPOD and permit deadlines as the company's own planning aid, never as confirmation that the entry or permit exists.","LR5 improvement 2026-12-23: added the negative-answer consequences, the rule that the initiator sets both periods, the initiator's organisation of the coordination meeting and the overlap condition for invitations, 'domain managers' for 'domeinbeheerders', and the version facts.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-bdd45df2-ea08-4526-b7cf-d81c1f85b14e

- inputSha256: `a6e955eccfc1f63acd392f9ca0c0feb418be9fd9723a969c7794cf583e16ea3d`
- dependencyDigests: `{}`
- passages: flemish-gipod-decree-2014/p-4ff74b44b45e4c0915ce7a94 (context), flemish-gipod-decree-2014/p-99f3481021252dffe47169d6 (cited), flemish-gipod-decree-2014/p-6db8908ee5b05f887ebb5b51 (cited), flemish-gipod-decree-2014/p-c07249f3d02846aeb6bb196c (context)

```json
{"schemaVersion":"1.1.0","id":"lk-bdd45df2-ea08-4526-b7cf-d81c1f85b14e","kind":"definition","title":"GIPOD decree of 4 April 2014, art. 3 (version from 23 July 2026): definitions of earthwork (grondwerk, a planned occupation breaking open the public road), urgent earthwork (an unplanned opening of the public road that, regardless of size, must be carried out immediately for safety, for the continuity of the utility function or service, or to prevent further damage), work (werk, any other planned occupation except earthworks or events), occupation (inname), initiator (the person who carries out or has an occupation carried out), hindrance, detour, project, site zone (werfzone), signalisation permit (with reference to art. 78.1.1 of the Royal Decree of 1 December 1975 on road traffic), and of project request, trench synergy and trench-synergy request, relocation work (verplaatsingswerk), annual signalisation authorisation and earthwork zone","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-gipod-decree-2014","passageId":"p-99f3481021252dffe47169d6","versionId":"1546589","versionStart":"2026-07-23","quote":"2° /1/1 dringend grondwerk: een niet-geplande inname waarbij de openbare weg wordt opengebroken en die, onafhankelijk van de grootte, onmiddellijk moet worden uitgevoerd voor de veiligheid of voor de continuïteit van de nutsfunctie of dienstverlening, of om verdere schade te voorkomen;"},{"id":"e2","sourceId":"flemish-gipod-decree-2014","passageId":"p-99f3481021252dffe47169d6","versionId":"1546589","versionStart":"2026-07-23","quote":"5° /2 grondwerk: een geplande inname waarbij de openbare weg wordt opengebroken;"},{"id":"e3","sourceId":"flemish-gipod-decree-2014","passageId":"p-99f3481021252dffe47169d6","versionId":"1546589","versionStart":"2026-07-23","quote":"6° /1 hinder: gevolgen van een inname voor de normale mobiliteit van een bepaalde doelgroep;\n7° initiatiefnemer: de natuurlijke persoon of rechtspersoon die een inname uitvoert of laat uitvoeren;\n7° /0/1 inname: een activiteit waardoor voor bepaalde of onbepaalde duur een bepaalde zone van de openbare weg wordt ingenomen om grondwerken, dringende grondwerken, werken of evenementen te realiseren;"},{"id":"e4","sourceId":"flemish-gipod-decree-2014","passageId":"p-6db8908ee5b05f887ebb5b51","versionId":"1546589","versionStart":"2026-07-23","quote":"8° omleiding: een alternatieve route die de weggebruikers kunnen volgen in geval van een inname;"},{"id":"e5","sourceId":"flemish-gipod-decree-2014","passageId":"p-6db8908ee5b05f887ebb5b51","versionId":"1546589","versionStart":"2026-07-23","quote":"8° /3 signalisatievergunning: de vergunning van de bevoegde overheid om voor de uitvoering van grondwerken, werken of evenementen signalisatie te plaatsen, conform artikel 78.1.1 van het koninklijk besluit van 1 december 1975 houdende algemeen reglement op de politie van het wegverkeer en van het gebruik van de openbare weg. De signalisatievergunning kan in voorkomend geval ook de werfzone of evenementenzone aanduiden;"},{"id":"e6","sourceId":"flemish-gipod-decree-2014","passageId":"p-6db8908ee5b05f887ebb5b51","versionId":"1546589","versionStart":"2026-07-23","quote":"12° werfzone: een zone die de plaats aangeeft van de geplande inname die nodig is voor de uitvoering van de grondwerken of werken, de stockage of doorgang van materiaal, werfvoertuigen en toestellen en de veilige doorgang van voetgangers en fietsers;\n13° werk: een geplande inname, met uitzondering van een inname voor grondwerken of evenementen;"},{"id":"e7","sourceId":"flemish-gipod-decree-2014","passageId":"p-6db8908ee5b05f887ebb5b51","versionId":"1546589","versionStart":"2026-07-23","quote":"8° /1 project: een groepering van geplande innames, hinder en omleidingen die gecoördineerd worden uitgevoerd;"},{"id":"e8","sourceId":"flemish-gipod-decree-2014","passageId":"p-6db8908ee5b05f887ebb5b51","versionId":"1546589","versionStart":"2026-07-23","quote":"8° /2 projectaanvraag: een aanvraag van een initiatiefnemer tot samenwerking met andere initiatiefnemers, met als doel het creëren van een project om grondwerken, werken, of de combinatie van beide gecoördineerd uit te voeren;"},{"id":"e9","sourceId":"flemish-gipod-decree-2014","passageId":"p-6db8908ee5b05f887ebb5b51","versionId":"1546589","versionStart":"2026-07-23","quote":"8° /4 sleufsynergie: de registratie van een samenwerking tussen initiatiefnemers om nutswerken in dezelfde sleuf gecoördineerd uit te voeren;\n8° /5 sleufsynergieaanvraag: een aanvraag van een initiatiefnemer tot samenwerking met andere initiatiefnemers, met als doel het creëren van een sleufsynergie;"},{"id":"e10","sourceId":"flemish-gipod-decree-2014","passageId":"p-6db8908ee5b05f887ebb5b51","versionId":"1546589","versionStart":"2026-07-23","quote":"11° verplaatsingswerk: een grondwerk voor de verplaatsing of de heraanleg van nutsleidingen, dat veroorzaakt wordt door een ander grondwerk;"},{"id":"e11","sourceId":"flemish-gipod-decree-2014","passageId":"p-6db8908ee5b05f887ebb5b51","versionId":"1546589","versionStart":"2026-07-23","quote":"7° /0/2 jaartoelating signalisatie: een toelating op jaarbasis om signalisatie te plaatsen;"},{"id":"e12","sourceId":"flemish-gipod-decree-2014","passageId":"p-99f3481021252dffe47169d6","versionId":"1546589","versionStart":"2026-07-23","quote":"5° /3 grondwerkzone: een zone, een adres, of de x/y-coördinaten die de plaats aangeven waar de openbare weg wordt opengebroken voor de uitvoering van grondwerken;"},{"id":"e13","sourceId":"flemish-gipod-decree-2014","passageId":"p-99f3481021252dffe47169d6","versionId":"1546589","versionStart":"2026-07-23","quote":"In dit decreet wordt verstaan onder:"}],"actor":{"text":"Initiators of occupations of the public road, including construction companies carrying out or commissioning works.","evidenceIds":["e3"]},"action":{"text":"Glossary for reading the GIPOD decree: the terms have the quoted meanings throughout the decree; the definitions impose no duty by themselves but decide which GIPOD obligation (earthwork, urgent earthwork, work) applies to an occupation.","evidenceIds":["e13","e1","e2","e3","e6"]},"conditions":[{"text":"Detour, project, signalisation permit (the competent authority's permit to place signalisation for earthworks, works or events in accordance with art. 78.1.1 of the Royal Decree of 1 December 1975; it can also indicate the site zone or event zone) and site zone (a zone indicating the place of the planned occupation needed for carrying out the earthworks or works, storage or passage of material, site vehicles and equipment, and safe passage of pedestrians and cyclists) as defined.","evidenceIds":["e4","e5","e6","e7"]},{"text":"Further terms used by the neighbouring obligations: project request, trench synergy and trench-synergy request, relocation work (an earthwork to move or re-lay utility lines caused by another earthwork), annual signalisation authorisation (jaartoelating signalisatie) and earthwork zone (grondwerkzone).","evidenceIds":["e8","e9","e10","e11","e12"]}],"limitations":["Archived Codex Vlaanderen open-data consolidation of the GIPOD decree of 4 April 2014 (SHA-256 fd37a1c0…). Amendments after the archive date were not checked.","Art. 3 version 1546589 (from 23 July 2026) is the latest version in the archive; several points are shown only as '...' in the consolidation. Whether a contractor or its client is the 'initiator' depends on who carries out or has the occupation carried out; not decided here, and a designated person can act for the initiator where an obligation says so.","Flie does not connect to GIPOD; a site record could remind the office of these GIPOD and permit deadlines as the company's own planning aid, never as confirmation that the entry or permit exists.","LR5 improvement 2026-12-23: the signalisation-permit definition is now quoted in full (reference to art. 78.1.1 of the Royal Decree of 1 December 1975 and the indication of the site or event zone); added the definitions of project request, trench synergy, trench-synergy request, relocation work, annual signalisation authorisation and earthwork zone; the action is stated as a glossary that imposes no duty itself.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-e2d3f586-9f82-42cc-b9fc-51af705c78ac

- inputSha256: `4ee9f4f78e2a26cd58d6210dddecf4f24d88d48ca4419d21615107fe61a9bc14`
- dependencyDigests: `{}`
- passages: flemish-gipod-decree-2014/p-4f3c8da72c4bc8b20e8464df (context), flemish-gipod-decree-2014/p-f665f22f236c0893616f7b7c (cited), flemish-gipod-decree-2014/p-db8fec3208386eec5d2b4907 (context), flemish-gipod-decree-2014/p-03e012237f82195197df33f0 (cited), flemish-gipod-decree-2014/p-8ea53b399b54bdf998f1431d (context)

```json
{"schemaVersion":"1.1.0","id":"lk-e2d3f586-9f82-42cc-b9fc-51af705c78ac","kind":"obligation","title":"GIPOD decree of 4 April 2014, art. 13 (version from 1 July 2016, the only archived version): when information entered in GIPOD under arts. 8 to 12 changes, the responsible natural or legal persons update it in GIPOD as soon as possible and at the latest within three working days after becoming aware of the change","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-gipod-decree-2014","passageId":"p-f665f22f236c0893616f7b7c","versionId":"1243460","versionStart":"2016-07-01","quote":"Als de informatie, vermeld in artikel 8 tot en met 12, verandert na ingave in het GIPOD, passen de verantwoordelijke natuurlijke personen of rechtspersonen die informatie zo snel mogelijk en uiterlijk binnen drie werkdagen nadat ze kennis van die wijzigingen hebben gekregen, aan in het GIPOD."},{"id":"e2","sourceId":"flemish-gipod-decree-2014","passageId":"p-03e012237f82195197df33f0","versionId":"1243464","versionStart":"2016-07-01","quote":"Dit decreet treedt in werking op de eerste dag van de vierentwintigste maand die volgt op de maand waarin het in het Belgisch Staatsblad is bekendgemaakt, met uitzondering van artikel 8, § 1, tweede en derde lid, artikel 8, § 2, 3°, en artikel 9 en 12."}],"actor":{"text":"The natural or legal persons responsible for the information entered under arts. 8 to 12 (art. 13 does not name them further).","evidenceIds":["e1"]},"action":{"text":"Update the changed information in GIPOD.","evidenceIds":["e1"]},"conditions":[{"text":"Information covered by articles 8 to 12 changes after entry in GIPOD.","evidenceIds":["e1"]}],"timing":[{"text":"As soon as possible and no later than three working days after becoming aware of the changes.","evidenceIds":["e1"]},{"text":"In force since 1 July 2016: the decree enters into force on the first day of the twenty-fourth month after the month of its publication in the Belgian Official Gazette, with exceptions that do not include art. 13; the archive dates art. 13 from 1 July 2016.","evidenceIds":["e2","e1"]}],"limitations":["Archived Codex Vlaanderen open-data consolidation of the GIPOD decree of 4 April 2014 (SHA-256 fd37a1c0…). Art. 13 version 1243460 (from 1 July 2016) is the only version of that article in the archived text, which already contains versions from 23 July 2026 of other articles. Amendments after the archive date were not checked.","The information of arts. 8 to 12 follows their current wording; the range is read as also covering the inserted arts. 9/1, 9/2, 9/3 and 11/1, numbered within it.","Who is responsible: arts. 8 to 12 and implementing art. 4 assign the entries to the initiator or its designee (earthworks, urgent earthworks, works, events, cooperation zones and requests) and to the municipality or its designee (hindrance, art. 9/3; detours, implementing art. 4); art. 14 makes each person responsible for the accuracy of the information it enters or changes.","'Working days' (werkdagen) is not defined in the decree text read; how they are counted is not decided here.","A breach of art. 13 counts among the breaches of arts. 8 to 13 that can lead to the administrative fine of art. 16 (lk-37ec7331-aac5-499d-ab99-462f926bdc99).","Flie does not connect to GIPOD; a site record could remind the office of these GIPOD and permit deadlines as the company's own planning aid, never as confirmation that the entry or permit exists.","LR5 improvement 2026-12-23: title now names the instrument, article, version and three-working-day limit; added the entry into force (art. 17, first paragraph), the version facts, who the responsible persons are under arts. 8 to 12, the undefined working days and the art. 16 sanction link; the stale draft notes were replaced.","Research proposition only, not legal advice and not an executable rule; empty exceptions do not establish that none exist."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-gipod-government-decree-2016 p-ffbc8ce116323716dfd7c969 (cited by lk-45f735c6-af76-4a60-a176-79aa2fbbd574)

```text
Ter uitvoering van artikel 8, § 1, tweede lid, van het GIPOD-decreet van 4 april 2014 wordt de volgende limitatieve lijst van uitzonderingen op de verplichting tot registratie in het GIPOD vastgesteld met behoud van de toepassing van artikel 8, § 4, vijfde lid, van het voormelde decreet:
1° boringen in het kader van geotechnisch, infiltratie- of milieuhygiënisch onderzoek ter voorbereiding van een project;
2° peilfilters in het kader van geotechnisch, infiltratie- of milieuhygiënisch onderzoek ter voorbereiding van een project;
3° diepsonderingen in het kader van geotechnisch onderzoek ter voorbereiding van een project;
4° verkenningssleuven om de ligging van nutsleidingen exact te bepalen ter voorbereiding van een project;
5° sleuven voor de opmaak van een sloopopvolgingsplan;
6° herbestrating na een eerder uitgevoerd en geregistreerd grondwerk;
7° plaatsing van straatmeubilair.
De uitzonderingen, vermeld in het eerste lid, 4° en 5°, gelden alleen voor grondwerken als die geen hinder als vermeld in artikel 9/1, § 1, eerste lid, 1°, van het GIPOD-decreet van 4 april 2014, veroorzaken en er geen signalisatievergunning als vermeld in artikel 3, 8° /3, van het voormelde decreet, vereist is.
```

### flemish-gipod-government-decree-2016 p-9124e3d03ffe1aaa5b927841 (cited by lk-45f735c6-af76-4a60-a176-79aa2fbbd574)

```text
De volgende grondwerken die een inname van de openbare weg tot gevolg hebben, worden ter uitvoering van artikel 8, § 2, van het GIPOD-decreet van 4 april 2014, voor de aanvang van de werkzaamheden binnen de volgende termijnen in het GIPOD ingegeven:
1° een grondwerk van categorie 1 dat geen aanleiding kan geven tot een verplaatsingswerk: uiterlijk twee maanden voor de start van de grondwerken;
2° een grondwerk van categorie 1 dat aanleiding kan geven tot een verplaatsingswerk: uiterlijk zes maanden voor de start van de grondwerken;
3° een grondwerk van categorie 2: uiterlijk vier weken voor de start van de grondwerken;
4° een grondwerk van categorie 3: uiterlijk de werkdag voor de start van de grondwerken.
In het eerste lid wordt verstaan onder:
1° grondwerk van categorie 1: het grondwerk van categorie 1, vermeld in artikel 11, § 1, van het voormelde decreet;
2° grondwerk van categorie 2: een grondwerk dat geen grondwerk van categorie 1 is en dat voldoet aan een van de volgende voorwaarden:
a) een oppervlak, al dan niet een sleuf, dat groter is dan 3 m2, wordt opengebroken;
b) meer dan tien lopende meter wordt opengebroken;
c) een boring van meer dan tien lopende meter wordt uitgevoerd;
3° grondwerk van categorie 3: een grondwerk dat geen grondwerk van categorie 1 of 2 is en dat voldoet aan een van de volgende voorwaarden:
a) een oppervlak, al dan niet een sleuf, dat kleiner is dan of dat gelijk is aan 3 m2, wordt opengebroken;
b) tien lopende meter of minder dan tien lopende meter wordt opengebroken;
c) een boring van tien lopende meter of minder dan tien lopende meter wordt uitgevoerd.
De termijn, vermeld in het eerste lid, 3°, is niet van toepassing als de werken betrekking hebben op individuele klantaansluitingen van nutsvoorzieningen die sneller moeten starten.
De termijnen, vermeld in het eerste lid, 1° tot en met 4°, doen geen afbreuk aan de bepalingen uit de toepasselijke lokale of sectorreglementering.
Als de vereiste vergunningen sneller starten toelaten dan kan het niet respecteren van de termijnen, vermeld in het eerste lid, 1° tot en met 4°, geen aanleiding geven tot een administratieve boete, vermeld in artikel 16, § 1, eerste lid van het voormelde decreet.
```

### flemish-gipod-government-decree-2016 p-f45ac8d16b95d36e5603d47f (context by lk-45f735c6-af76-4a60-a176-79aa2fbbd574)

```text
§ 1. De volgende minimale informatie over de aanvraag of melding van grondwerken wordt in het GIPOD geregistreerd ter uitvoering van artikel 8, § 4, zesde lid, 1°, van het GIPOD-decreet van 4 april 2014:
1° de identificatie van de initiatiefnemer of van een natuurlijk persoon of rechtspersoon die de initiatiefnemer heeft aangewezen;
2° de koppeling met het grondwerk dat het onderwerp is van de aanvraag of melding, met inbegrip van de bijlagen die vereist zijn in de toepasselijke sectorreglementering;
3° de koppeling met de synergie die of het project dat het onderwerp is van de aanvraag als het een gebundelde aanvraag betreft.
Over het antwoord op de aanvraag, vermeld in het eerste lid, wordt de volgende minimale informatie in het GIPOD geregistreerd ter uitvoering van artikel 8, § 4, zesde lid, 2°, van het voormelde decreet:
1° de behandelingsstatus van de aanvraag;
2° de periode waarvoor de vergunning is verleend;
3° de domeinbeheerder die de toelating aflevert;
4° de link naar de vergunning of de vergunning zelf.
```

### flemish-gipod-decree-2014 p-637e88b80fe6509ef83608e6 (context by lk-45f735c6-af76-4a60-a176-79aa2fbbd574)

```text
§ 3. Bij het ingeven van een dringend grondwerk als vermeld in paragraaf 1 wordt in het GIPOD minstens de informatie, vermeld in artikel 6, lid 1, van de Gigabitinfrastructuurverordening, ingegeven van de aard van het dringende grondwerk, rekening houdend met de informatie die op dat moment beschikbaar is. Die informatie wordt zo nauwkeurig mogelijk ingetekend op basis van het GRB.
```

### flemish-gipod-decree-2014 p-6bdefe5c205b6cb1332d6ee7 (cited by lk-45f735c6-af76-4a60-a176-79aa2fbbd574)

```text
§ 1. In dit artikel wordt verstaan onder grondwerk van categorie 1: een grondwerk waarbij een oppervlak van meer dan 50 m2, of een lengte van meer dan 100 lopende meter wordt opengebroken, of waarbij een boring van meer dan 50 lopende meter wordt uitgevoerd.
```

### flemish-gipod-decree-2014 p-5a0088b205c73ffa4369029c (context by lk-45f735c6-af76-4a60-a176-79aa2fbbd574)

```text
§ 2. Voor elk grondwerk van categorie 1 geeft de initiatiefnemer een sleufsynergieaanvraag of een projectaanvraag in het GIPOD in conform paragraaf 3 en 4.
```

### flemish-gipod-decree-2014 p-c07249f3d02846aeb6bb196c (context by lk-45f735c6-af76-4a60-a176-79aa2fbbd574, lk-72c24059-7615-4b25-bf23-d6aafedfb9d7, lk-bdd45df2-ea08-4526-b7cf-d81c1f85b14e)

```text
Het GIPOD is het unieke uitwisselingsplatform dat de volgende doelstellingen heeft:
1° hinder door geplande innames op openbaar domein minimaliseren, in het bijzonder door de afstemming tussen grondwerken te faciliteren en conflicten tussen geplande innames te vermijden;
2° een overzicht bieden van de locatie en de initiatiefnemer van de geregistreerde innames op het openbaar domein;
3° de informatiestromen en administratieve processen die gerelateerd zijn aan innames op het openbaar domein optimaliseren en vereenvoudigen;
4° toegang geven tot informatie in het GIPOD aan de diensten die het algemeen belang behartigen zodat ze hun dienstverlening kunnen verzekeren;
5° het principe van unieke gegevensinzameling realiseren door data en systemen te linken.
Naast de doelstellingen, vermeld in het eerste lid, voert het GIPOD de doelstelling, vermeld in artikel 1, lid 1, van de Gigabitinfrastructuurverordening, uit.
```

### flemish-gipod-decree-2014 p-775847e36d4e8cef08f5f9f0 (cited by lk-45f735c6-af76-4a60-a176-79aa2fbbd574, lk-72c24059-7615-4b25-bf23-d6aafedfb9d7)

```text
§ 1. Elk grondwerk wordt in het GIPOD ingegeven door de initiatiefnemer of door een natuurlijk persoon of rechtspersoon die de initiatiefnemer heeft aangewezen.
De Vlaamse Regering kan een limitatieve lijst van uitzonderingen op de verplichting, vermeld in het eerste lid, vastleggen. De lijst bevat grondwerken die een beperkte oppervlakte en impact hebben, of grondwerken aan kritieke nationale of Vlaamse kritieke infrastructuur. De Vlaamse Regering kan een lijst van Vlaamse kritieke infrastructuur opstellen.
```

### flemish-gipod-decree-2014 p-53d6113cb56f9f3b074c4b48 (context by lk-45f735c6-af76-4a60-a176-79aa2fbbd574, lk-72c24059-7615-4b25-bf23-d6aafedfb9d7)

```text
§ 2. Binnen de termijnen die de Vlaamse Regering bepaalt, wordt een grondwerk in het GIPOD ingegeven voor de aanvang van de werkzaamheden die een inname van de openbare weg tot gevolg hebben.
```

### flemish-gipod-government-decree-2016 p-7d887c9cd3ff24e849571945 (context by lk-45f735c6-af76-4a60-a176-79aa2fbbd574, lk-5c91b920-3b2f-4e8e-89d9-40d31676e733)

```text
In dit artikel wordt verstaan onder Eigen Vermogen Digitaal Vlaanderen: het Eigen Vermogen Digitaal Vlaanderen, vermeld in artikel 7 van het decreet van 15 januari 2016 houdende de oprichting van het Eigen Vermogen Vlaanderen.
De leidend ambtenaar van het agentschap is belast, voor rekening van het Eigen Vermogen Digitaal Vlaanderen, met de vestiging en de uitvoerbaarverklaring van de bijdragen, vermeld in artikel 6, § 3, vijfde lid, van het GIPOD-decreet van 4 april 2014, en ook met de controle op de naleving van de verplichtingen voor de bijdragen.
Als de bijdrage, de verhoging, de interesten en het toebehoren niet binnen zestig dagen vanaf de datum van ontvangst zijn betaald, kan de leidend ambtenaar van het agentschap het dwangbevel dat de financieel verantwoordelijke heeft uitgevaardigd, viseren en uitvoerbaar verklaren.
De financieel verantwoordelijke is belast, voor rekening van het Eigen Vermogen Digitaal Vlaanderen, met de inning en de invordering van de bijdragen, vermeld in artikel 6, § 3, vijfde lid, van het voormelde decreet, en met de uitvaardiging van dwangbevelen, vermeld in artikel 6, § 3, achtste lid, van het voormelde decreet. De financieel verantwoordelijke kan de procedure in kortgeding inleiden als vermeld in artikel 6, § 3, elfde lid, van het voormelde decreet.
```

### flemish-gipod-decree-2014 p-0d424b20f8ea420e5675c2cf (context by lk-5c91b920-3b2f-4e8e-89d9-40d31676e733)

```text
Om samenwerkingsaanvragen van andere initiatiefnemers te kunnen ontvangen en beantwoorden, geeft elke initiatiefnemer in het GIPOD een samenwerkingszone in die minstens zijn bestaande werkingsgebied dekt. Die ingegeven zone bepaalt het gebied waarvoor de initiatiefnemer samenwerkingsaanvragen ontvangt.
De samenwerkingsaanvraag, vermeld in het eerste lid, kan bestaan uit een sleufsynergieaanvraag of een projectaanvraag.
```

### flemish-gipod-decree-2014 p-2a9564610d4a8904a9140f25 (cited by lk-5c91b920-3b2f-4e8e-89d9-40d31676e733)

```text
Als een omleiding wordt ingesteld voor een grondwerk, een werk of een evenement, wordt die in het GIPOD ingegeven.
De Vlaamse Regering bepaalt:
1° de informatie die minstens moet worden ingegeven bij de omleiding;
2° de procedure die de verschillende betrokken actoren moeten volgen bij het ingeven van een omleiding in het GIPOD;
3° de verantwoordelijkheden voor de betrokken actoren bij de ingave en het beheer van informatie over de omleiding in het GIPOD;
4° de uiterlijke termijnen waarbinnen de omleidingen in het GIPOD moeten zijn ingegeven.
```

### flemish-gipod-decree-2014 p-39e4dd71f316a1404c0b9fe1 (context by lk-5c91b920-3b2f-4e8e-89d9-40d31676e733)

```text
Tabel met de verdeling van de kosten voor het onderhoud, de exploitatie, het operationeel beheer en de verdere evolutie, als vermeld in artikel 6, § 3, derde lid
Netbeheerder van fysieke infrastructuur Eindtotaal (%) Vanaf 2022
Fluvius 39,31% 117 916,64 EUR
Proximus NV 17,8586% 53 575,70 EUR
Telenet 10,6988% 32 096,54 EUR
De Watergroep 9,4871% 28 461,35 EUR
Farys 5,4% 16 191,13 EUR
PIDPA 4,8039% 14 411,76 EUR
Aquafin 3,4161% 10 248,42 EUR
Elia Asset 2,6792% 8 037,49 EUR
Fluxys Belgium NV 1,3158% 3 947,42 EUR
Water-link 1,3046% 3 913,87 EUR
Orange Belgium MES 0,4966% 1 489,65 EUR
Eurofiber NV 0,4350% 1 304,92 EUR
Air Liquide Industries Belgium NV 0,4277% 1 283,06 EUR
Syntigo Scarlet Business 0,3604% 1 081,32 EUR
IWVA 0,3527% 1 058,01 EUR
Level 3 Communications SA 0,2621% 786,25 EUR
VIVAQUA 0,2127% 638,10 EUR
Interoute Belgium NV 0,1787% 536,16 EUR
```

### flemish-gipod-government-decree-2016 p-79e408298b51b6f511c1ecc7 (cited by lk-5c91b920-3b2f-4e8e-89d9-40d31676e733, lk-92ef3d3d-ea53-4dc9-89df-c923224c7a00)

```text
De projectaanvragen zijn verplicht vanaf 1 juni 2023 ter uitvoering van artikel 11, § 4, zevende lid, van het GIPOD-decreet van 4 april 2014.
```

### flemish-gipod-government-decree-2016 p-d21383a276a182f1536792c4 (cited by lk-5c91b920-3b2f-4e8e-89d9-40d31676e733, lk-92ef3d3d-ea53-4dc9-89df-c923224c7a00)

```text
§ 1. Elke omleiding als vermeld in artikel 12 van het GIPOD-decreet van 4 april 2014 wordt ofwel door de gemeente, ofwel door de natuurlijke persoon of rechtspersoon die de gemeente heeft aangewezen, ingegeven in het GIPOD. Het initiële voorstel van omleiding wordt uiterlijk drie weken vóór de geplande aanvang van de omleiding ingegeven.
De termijn, vermeld in het eerste lid, is niet van toepassing als het grondwerk, het werk of het evenement die de omleiding veroorzaakt, niet bekend is binnen die termijn. In dat geval moet de omleiding onmiddellijk bij kennisneming van de veroorzakende geplande werkopdracht of andere inname worden ingegeven in het GIPOD.
```

### flemish-gipod-government-decree-2016 p-83dd6c56ad4adf702ec6bb70 (cited by lk-5c91b920-3b2f-4e8e-89d9-40d31676e733)

```text
§ 2. Minstens de volgende informatie over de aangevraagde omleiding moet worden ingegeven in het GIPOD:
1° het traject;
2° de richting;
3° de periode;
4° een beschrijving;
5° de weggebruikers die de omleiding moeten volgen.
```

### flemish-gipod-government-decree-2016 p-e98c04c1c63addbd576945fe (context by lk-5c91b920-3b2f-4e8e-89d9-40d31676e733)

```text
§ 1. De leidend ambtenaar van het agentschap, wijst personeelsleden aan die bevoegd zijn om een administratieve geldboete, vermeld in artikel 10 van het decreet van 10 november 2017 inzake maatregelen ter verlaging van de kosten voor de aanleg van elektronische communicatienetwerken met hoge snelheid en tot wijziging van diverse decreten, hierna het decreet van 10 november 2017 te noemen, op te leggen en om aanmaningen te verzenden, overeenkomstig artikel 11, § 1, van het decreet van 10 november 2017.
Om het bedrag van de administratieve geldboete te bepalen wordt overeenkomstig artikel 10, tweede lid, van het decreet van 10 november 2017 rekening gehouden met verzachtende omstandigheden, en wordt rekening gehouden met:
1° de frequentie van het onterecht weigeren van de toegang, vermeld in artikel 4 en 5 van het decreet van 10 november 2017;
2° de frequentie van het plegen van inbreuken op de verplichtingen, vermeld in artikel 6 en 7 van het decreet van 10 november 2017;
3° de impact en de ernst van de hinder ingevolge de ten onrechte geweigerde toegang, vermeld in artikel 4 en 5 van het decreet van 10 november 2017;
4° de impact en de ernst van de hinder ingevolge het plegen van inbreuken op de verplichtingen, vermeld in artikel 6 en 7 van het decreet van 10 november 2017.
De administratieve geldboete wordt binnen de volgende termijnen betaald:
1° als de betrokkene niet in beroep gaat, betaalt hij de administratieve geldboete binnen dertig dagen vanaf de datum van de afgifte van de aangetekende zending of vanaf de datum van kennisgeving tegen ontvangstbewijs;
2° als de betrokkene in beroep gaat en de beroepsinstantie bevestigt de beslissing, vermeld in artikel 11, § 1, tweede lid, van het decreet van 10 november 2017, of hervormt het bedrag van de administratieve geldboete, betaalt hij de administratieve geldboete binnen dertig dagen nadat hij de beslissing van de beroepsinstantie heeft ontvangen.
```

### flemish-gipod-government-decree-2016 p-3524607125b380017c78be96 (context by lk-5c91b920-3b2f-4e8e-89d9-40d31676e733)

```text
De Vlaamse minister, bevoegd voor de uitbouw van een geografische informatie-infrastructuur, is belast met de uitvoering van dit besluit.
```

### flemish-gipod-government-decree-2016 p-220effd103562ed007ae41cc (cited by lk-5c91b920-3b2f-4e8e-89d9-40d31676e733)

```text
Artikel 8, § 1, tweede en derde lid, artikel 8, § 2, 3°, artikel 9 en artikel 12 van het GIPOD-decreet van 4 april 2014 treden in werking op 1 juni 2021.
```

### flemish-gipod-government-decree-2016 p-9ecd975e8673189c934d48e0 (cited by lk-5c91b920-3b2f-4e8e-89d9-40d31676e733)

```text
Dit besluit treedt in werking op 1 januari 2017 met uitzondering van artikel 1, 2 en 4, die in werking treden op 1 juni 2021.
```

### flemish-gipod-decree-2014 p-db8fec3208386eec5d2b4907 (context by lk-5c91b920-3b2f-4e8e-89d9-40d31676e733, lk-e2d3f586-9f82-42cc-b9fc-51af705c78ac)

```text
Elke natuurlijke of rechtspersoon is verantwoordelijk voor de juistheid van de informatie die hij invoert of aanpast in het GIPOD en voor de informatie die hij verstrekt aan het agentschap in verband met het GIPOD. De voormelde personen zijn evenwel niet verantwoordelijk voor rechtstreekse of onrechtstreekse schade die voortvloeit uit het oneigenlijk gebruik door derden van die informatie in het GIPOD.
Het agentschap is niet verantwoordelijk voor de informatie die door andere natuurlijke personen of rechtspersonen in het GIPOD wordt ingegeven, en evenmin voor rechtstreekse of onrechtstreekse schade die voortvloeit uit het gebruik door derden van die informatie in het GIPOD.
```

### flemish-gipod-decree-2014 p-03e012237f82195197df33f0 (cited by lk-5c91b920-3b2f-4e8e-89d9-40d31676e733, lk-e2d3f586-9f82-42cc-b9fc-51af705c78ac)

```text
Dit decreet treedt in werking op de eerste dag van de vierentwintigste maand die volgt op de maand waarin het in het Belgisch Staatsblad is bekendgemaakt, met uitzondering van artikel 8, § 1, tweede en derde lid, artikel 8, § 2, 3°, en artikel 9 en 12.
Artikel 8, § 1, tweede en derde lid, artikel 8, § 2, 3°, en artikel 9 en 12, treden in werking op een door de Vlaamse Regering vast te stellen datum en ten vroegste op de datum, vermeld in het eerste lid.
```

### flemish-gipod-decree-2014 p-8ea53b399b54bdf998f1431d (context by lk-5c91b920-3b2f-4e8e-89d9-40d31676e733, lk-e2d3f586-9f82-42cc-b9fc-51af705c78ac)

```text
§ 1. De verzoekende partij bezorgt het verzoek, vermeld in artikel 16/4, § 1, aan de geschillencommissie, op straffe van onontvankelijkheid op een van de volgende wijzen:
1° met een aangetekend schrijven;
2° een afgifte tegen ontvangstbewijs;
3° elke andere door de Vlaamse Regering toegestane betekeningswijze waarbij de datum van kennisgeving met zekerheid kan worden vastgesteld.
Het verzoekschrift vermeldt:
1° de benaming en maatschappelijk zetel van de verzoeker, alsook de naam, voornaam, woonplaats en hoedanigheid van de wettelijke vertegenwoordiger;
2° de naam, en voornaam of benaming van de tegenpartij;
3° het exacte voorwerp van het geschil en een toelichting van de middelen.
De geschillencommissie bevestigt binnen vijf werkdagen aan de indiener van de klacht de volledigheid van zijn verzoek of verduidelijkt welke elementen ontbreken. De verzoeker levert ontbrekende stukken ten laatste aan binnen acht werkdagen.
Een verzoek dat niet, onvolledig of laattijdig is geregulariseerd, wordt geacht niet te zijn ingediend.
```

### flemish-gipod-decree-2014 p-76e0ae58501d3e2733aef2a9 (cited by lk-72c24059-7615-4b25-bf23-d6aafedfb9d7, lk-851009b9-9a36-4878-bf2f-1eefddcf8097)

```text
§ 4. In deze paragraaf wordt verstaan onder jaarvergunning grondwerken: een vergunning op jaarbasis van de bevoegde overheid om bepaalde grondwerken uit te voeren.
Als de initiatiefnemer over een toelating of over een jaarvergunning grondwerken moet beschikken, of die grondwerken moet melden aan de domeinbeheerder, richt de initiatiefnemer of een natuurlijk persoon of rechtspersoon die de initiatiefnemer heeft aangewezen, alle meldingen en de volgende aanvragen met de nodige documenten aan de domeinbeheerder via het GIPOD:
1° alle aanvragen tot toelating;
2° alle aanvragen voor een jaarvergunning grondwerken.
Als de gemeente bij een aanvraag of melding als vermeld in het tweede lid geen domeinbeheerder is, wordt de gemeente altijd op de hoogte gebracht van de voormelde aanvragen of meldingen via het GIPOD.
De domeinbeheerder verstuurt elk antwoord in het kader van de aanvraag, vermeld in het tweede lid, via het GIPOD.
De verplichtingen, vermeld in dit decreet, doen geen afbreuk aan de bepalingen uit toepasselijke sectorreglementering.
De Vlaamse Regering bepaalt:
1° welke minimale informatie over de aanvraag, melding of jaarvergunning grondwerken moet worden geregistreerd;
2° welke minimale informatie over het antwoord in het GIPOD moet worden geregistreerd;
3° de termijnen waarin de gegevens vanuit het e-loket naar het GIPOD moeten worden doorgestuurd.
```

### flemish-gipod-decree-2014 p-1c8c431b2d38c28b946ed7bd (cited by lk-72c24059-7615-4b25-bf23-d6aafedfb9d7, lk-851009b9-9a36-4878-bf2f-1eefddcf8097)

```text
§ 5. De initiatiefnemer, of een natuurlijk persoon of rechtspersoon die de initiatiefnemer heeft aangewezen, dient alle aanvragen tot signalisatievergunning of jaarvergunning signalisatie, met uitzondering van de aanvragen voor signalisatie op autosnelwegen, bij de gemeente in via het e-loket van de gemeente of via het e-loket van het GIPOD als de gemeente zelf niet over een e-loket beschikt.
De Vlaamse Regering bepaalt de volgende elementen voor de aanvraag, vermeld in het eerste lid, die via het e-loket van de gemeente of via het e-loket van GIPOD gebeurt:
1° de minimale informatie die moet worden geregistreerd over de aanvraag en het antwoord in het GIPOD;
2° de manier waarop de informatie, vermeld in punt 1°, in het GIPOD moet worden geregistreerd;
3° de termijnen waarin de gegevens vanuit het e-loket naar het GIPOD moeten worden doorgestuurd.
```

### flemish-gipod-decree-2014 p-1dcd9118e5e22edf62c2ff7a (context by lk-72c24059-7615-4b25-bf23-d6aafedfb9d7)

```text
§ 1. De initiatiefnemer, of een natuurlijk persoon of rechtspersoon die de initiatiefnemer heeft aangewezen, geven in het GIPOD elk werk in dat voldoet aan al de volgende voorwaarden:
1° het leidt tot hinder die veroorzaakt wordt door minstens een van de volgende situaties:
a) er wordt een rijstrook ingenomen, eventueel door de verplichte gang voor fietsers of voetgangers;
b) een deel van een rijstrook wordt ingenomen, eventueel door de verplichte gang voor fietsers of voetgangers, waardoor er een beurtelingse voorrangsregeling moet worden ingesteld of tijdelijke verkeerslichten worden gebruikt;
c) er wordt eenrichtingsverkeer opgeheven of ingesteld;
d) er wordt een straat afgesloten;
e) er wordt een omleiding ingesteld;
2° het neemt meer dan een dag in beslag;
3° er is een signalisatievergunning voor nodig.
De Vlaamse Regering bepaalt de termijnen waarin de gegevens, vermeld in het eerste lid, in het GIPOD moeten worden ingegeven.
Ten vroegste twee jaar na de datum van de inwerkingtreding van dit artikel kan de Vlaamse Regering de verplichting, vermeld in het eerste lid, uitbreiden tot andere werken die hinder veroorzaken.
§1/1. De initiatiefnemer, of een natuurlijke persoon of rechtspersoon die de initiatiefnemer heeft aangewezen, geven in het GIPOD elk werk aan een fysieke infrastructuur als vermeld in artikel 2, 4), van de Gigabitinfrastructuur-verordening, dat groter is dan 50 m², in.
De Vlaamse Regering kan een limitatieve lijst van uitzonderingen op de verplichting, vermeld in het eerste lid, vastleggen. De lijst bevat werken die een beperkte oppervlakte en impact hebben of werken aan kritieke nationale of Vlaamse kritieke infrastructuur. De Vlaamse Regering kan een lijst van Vlaamse kritieke infrastructuur opstellen.
```

### flemish-gipod-decree-2014 p-6121509de0c8de09fc835661 (context by lk-72c24059-7615-4b25-bf23-d6aafedfb9d7)

```text
§ 2. Bij een werk wordt in het GIPOD minstens de informatie, vermeld in artikel 6, lid 1, van de Gigabitinfrastructuurverordening ingegeven van het werk en van de werfzone, rekening houdend met de informatie die op dat moment beschikbaar is. Die informatie wordt zo nauwkeurig mogelijk ingetekend op basis van het GRB.
```

### flemish-gipod-decree-2014 p-0b6a6fbde827c082f9551d25 (cited by lk-72c24059-7615-4b25-bf23-d6aafedfb9d7)

```text
§ 3. De initiatiefnemer, of een natuurlijk persoon of rechtspersoon die de initiatiefnemer heeft aangewezen, dient alle aanvragen tot signalisatievergunning of jaarvergunning signalisatie, met uitzondering van de aanvragen voor signalisatie op autosnelwegen, bij de gemeente in via het e-loket van de gemeente of via het e-loket van het GIPOD als de gemeente niet over een eigen e-loket beschikt.
Als de aanvraag, vermeld in het eerste lid, via het e-loket van de gemeente gebeurt, stuurt de gemeente de voor het GIPOD noodzakelijke informatie door naar het GIPOD, wat resulteert in een registratie in het GIPOD.
Als de aanvraag, vermeld in het eerste lid, via het e-loket van het GIPOD wordt ingediend, wordt het werk automatisch geregistreerd in het GIPOD.
De Vlaamse Regering bepaalt de volgende elementen voor de aanvraag, vermeld in het eerste lid, die via het e-loket van de gemeente of via het GIPOD gebeurt:
1° de minimale informatie die over de aanvraag en het antwoord in het GIPOD moet worden geregistreerd;
2° de manier waarop die informatie in het GIPOD moet worden geregistreerd;
3° de termijnen waarin de gegevens vanuit het e-loket naar het GIPOD moeten worden doorgestuurd.
```

### flemish-gipod-decree-2014 p-e54a3660b3c021ee70e5cc25 (context by lk-72c24059-7615-4b25-bf23-d6aafedfb9d7)

```text
§ 1. Elk dringend grondwerk wordt ingegeven in het GIPOD door de initiatiefnemer of door een natuurlijk persoon of rechtspersoon die de initiatiefnemer heeft aangewezen.
```

### flemish-gipod-decree-2014 p-355488767dbf9b59078e6cfc (context by lk-851009b9-9a36-4878-bf2f-1eefddcf8097)

```text
§ 3. Bij het ingeven van het grondwerk, vermeld in paragraaf 2, wordt in het GIPOD minstens de informatie, vermeld in artikel 6, lid 1, van de Gigabitinfrastructuurverordening ingegeven van het grondwerk, rekening houdend met de informatie die op dat moment beschikbaar is. Die informatie wordt zo nauwkeurig mogelijk ingetekend op basis van het GRB.
```

### flemish-permit-decree-2014 p-68dc43fc54eb7879ec94127b (context by lk-90cdd325-093e-4b7a-8cfa-1b8933cbe28c)

```text
§ 3. Het bijstellen van de omgevingsvergunning, vermeld in dit artikel, verloopt overeenkomstig de bepalingen van afdeling 4 en 5.
```

### flemish-permit-decree-2014 p-6f46bbba925346795895dd90 (cited by lk-90cdd325-093e-4b7a-8cfa-1b8933cbe28c)

```text
§ 1. De omgevingsvergunning vervalt van rechtswege in elk van de volgende gevallen:
1° als de verwezenlijking van de vergunde stedenbouwkundige handelingen niet wordt gestart binnen de twee jaar na het verlenen van de definitieve omgevingsvergunning;
2° als het uitvoeren van de vergunde stedenbouwkundige handelingen meer dan drie opeenvolgende jaren wordt onderbroken;
3° als de vergunde gebouwen niet winddicht zijn binnen vijf jaar na het verlenen van de definitieve omgevingsvergunning;
4° als de exploitatie van de vergunde activiteit of inrichting niet binnen vijf jaar na het verlenen van de definitieve omgevingsvergunning aanvangt;
5° als de kleinhandelsactiviteiten niet binnen vijf jaar na het verlenen van de definitieve omgevingsvergunning aanvangen;
6° als de lasten die in de omgevingsvergunning zijn opgelegd niet zijn uitgevoerd binnen vijf jaar na het verlenen van de definitieve omgevingsvergunning voor stedenbouwkundige handelingen.
De termijn, vermeld in het eerste lid, 1°, kan evenwel, op verzoek van de vergunninghouder, voor een periode van twee jaar verlengd worden als hij aantoont dat de niet-verwezenlijking het gevolg is van een vreemde oorzaak die hem niet kan worden toegerekend. De vergunninghouder dient de aanvraag van de verlenging, op straffe van verval, met een beveiligde zending en minstens drie maanden vóór het verstrijken van de oorspronkelijke vervaltermijn van twee jaar in bij de overheid die de vergunning heeft verleend. Die overheid weigert de aanvraag van de verlenging alleen als:
1° er geen sprake is van een vreemde oorzaak die niet aan de vergunninghouder kan worden toegerekend;
2° de aangevraagde en vergunde handelingen strijdig zijn met inmiddels gewijzigde stedenbouwkundige voorschriften of verkavelingsvoorschriften.
De overheid bezorgt haar beslissing uiterlijk de dag van het verstrijken van de oorspronkelijke vervaltermijn van twee jaar. Bij ontstentenis van een beslissing wordt de verlenging geacht te zijn goedgekeurd. Als de verlenging wordt goedgekeurd, worden de termijnen, vermeld in het eerste lid, 3°, 4°, 5° en 6°, ook met twee jaar verlengd.
Als de omgevingsvergunning uitdrukkelijk melding maakt van de verschillende fasen van het bouwproject, worden de termijnen van twee, drie of vijf jaar, vermeld in het eerste lid, gerekend per fase. Voor de tweede fase en de volgende fasen worden de termijnen van verval bijgevolg gerekend vanaf de aanvangsdatum van de fase in kwestie.
```

### flemish-permit-decree-2014 p-2cf5ce0b2338df0fb7bf02f0 (context by lk-90cdd325-093e-4b7a-8cfa-1b8933cbe28c)

```text
§ 2. De omgevingsvergunning voor de exploitatie van een ingedeelde inrichting of activiteit vervalt van rechtswege in elk van de volgende gevallen:
1° als de exploitatie van de vergunde activiteit of inrichting meer dan vijf opeenvolgende jaren wordt onderbroken;
2° als de ingedeelde inrichting vernield is wegens brand of ontploffing veroorzaakt ten gevolge van de exploitatie;
3° als de exploitatie op vrijwillige basis volledig en definitief wordt stopgezet overeenkomstig de voorwaarden en de regels, vermeld in het decreet van 9 maart 2001 tot regeling van de vrijwillige, volledige en definitieve stopzetting van de productie van alle dierlijke mest, afkomstig van een of meerdere diersoorten, en de uitvoeringsbesluiten ervan. De Vlaamse Regering kan nadere regels bepalen voor de inkennisstelling van de stopzetting.
§ 2/1. De omgevingsvergunning voor het uitvoeren van kleinhandelsactiviteiten vervalt van rechtswege als de kleinhandelsactiviteiten meer dan vijf opeenvolgende jaren worden onderbroken.
§ 2/2. De omgevingsvergunning voor het wijzigen van de vegetatie vervalt van rechtswege als het wijzigen van de vegetatie niet binnen twee jaar na het verlenen van de definitieve omgevingsvergunning aanvangt.
```

### flemish-permit-decree-2014 p-b2c06420749bd1db6615ee92 (context by lk-90cdd325-093e-4b7a-8cfa-1b8933cbe28c)

```text
De termijnen van twee, drie of vijf jaar, vermeld in artikel 99, in voorkomend geval verlengd conform artikel 99, § 1 worden geschorst zolang een beroep tot vernietiging van de omgevingsvergunning aanhangig is bij de Raad voor Vergunningsbetwistingen, overeenkomstig hoofdstuk 9 behoudens indien de vergunde handelingen in strijd zijn met een vóór de definitieve uitspraak van de Raad van kracht geworden ruimtelijk uitvoeringsplan. In dat laatste geval blijft het eventuele recht op planschadevergoeding desalniettemin behouden.
De termijnen van twee, drie of vijf jaar, vermeld in artikel 99, in voorkomend geval verlengd conform artikel 99, § 1, worden geschorst tijdens het uitvoeren van de archeologische opgraving, omschreven in de archeologienota waarvan akte is genomen overeenkomstig artikel 5.4.9 van het Onroerenderfgoeddecreet van 12 juli 2013 en in de nota waarvan akte is genomen overeenkomstig artikel 5.4.17 van het Onroerenderfgoeddecreet van 12 juli 2013, met een maximumtermijn van een jaar vanaf de aanvangsdatum van de archeologische opgraving.
De termijnen van twee, drie of vijf jaar, vermeld in artikel 99, in voorkomend geval verlengd conform artikel 99, § 1, worden geschorst tijdens het uitvoeren van de bodemsaneringswerken van een bodemsaneringsproject waarvoor de OVAM overeenkomstig artikel 50, § 1, van het Bodemdecreet van 27 oktober 2006 een conformiteitsattest heeft afgeleverd, met een maximumtermijn van drie jaar vanaf de aanvangsdatum van de bodemsaneringswerken.
De termijnen van twee, drie of vijf jaar, vermeld in artikel 99, in voorkomend geval verlengd conform artikel 99, § 1, worden geschorst zolang een bekrachtigde beveiligingsmaatregel als vermeld in artikel 63, § 2, 1°, van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, die de staking van handelingen oplegt, niet wordt opgeheven door de bevoegde toezichthouder of herstelinstantie, hetzij niet wordt opgeheven bij een in kracht van gewijsde gegane beslissing. De schorsing eindigt van rechtswege wanneer geen opheffing van de beveiligingsmaatregel wordt gevorderd of geen opheffing ervan wordt gedaan door de bevoegde toezichthouder of herstelinstantie binnen een termijn van twee jaar vanaf de bekrachtiging van de beveiligingsmaatregel.
```

### flemish-permit-decree-2014 p-ee5bdd5c2b1652da4e1b9e70 (cited by lk-90cdd325-093e-4b7a-8cfa-1b8933cbe28c)

```text
Artikel 99, § 1, 6°, en artikel 102, § 1, eerste lid, 3°, en § 2, eerste lid, 4°, zijn van toepassing op vergunningsaanvragen die ingediend zijn vanaf 1 januari 2024.
```

### flemish-permit-decree-2014 p-2b4c22afa9172f5baf77c1bc (context by lk-90cdd325-093e-4b7a-8cfa-1b8933cbe28c)

```text
In dit decreet wordt verstaan onder:
1° aanvraag: de aanvraag, het verzoek of het ambtshalve initiatief waarmee een of een combinatie van de procedures, vermeld in artikel 15, wordt opgestart;
2° aanvrager: de vergunningsaanvrager, de verzoeker of het bestuursorgaan dat het ambtshalve initiatief heeft genomen, die een van de inhoudelijke elementen, vermeld in artikel 15, of een combinatie ervan willen verkrijgen;
3° analoge beveiligde zending: een van de volgende betekeningswijzen:
a) een aangetekende brief;
b) een afgifte tegen ontvangstbewijs;
4° beroepsindiener: de persoon die conform artikel 52 beroep instelt;
5° betrokken publiek: elke natuurlijke persoon of rechtspersoon, alsook elke vereniging, organisatie of groep met rechtspersoonlijkheid die gevolgen ondervindt of waarschijnlijk ondervindt van of belanghebbende is bij de besluitvorming over de afgifte of bijstelling van een omgevingsvergunning of van vergunningsvoorwaarden waarbij niet-gouvernementele organisaties die zich voor milieubescherming inzetten, geacht worden belanghebbende te zijn;
6° beveiligde zending: een van de volgende betekeningswijzen:
a) een analoge beveiligde zending;
b) een digitale beveiligde zending;
7° DABM: het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;
8° definitieve beslissing: een beslissing waartegen geen georganiseerd administratief beroep meer kan worden ingesteld;
9° digitale beveiligde zending:
a) het opladen van een dossierstuk in het omgevingsloket;
b) elke andere betekeningswijze die de Vlaamse Regering toelaat, waarbij de datum van kennisgeving met zekerheid kan worden vastgesteld;
10° meldingsakte: het document waaruit blijkt dat de bevoegde overheid uitdrukkelijk of stilzwijgend akte heeft genomen van een melding;
11° MER: een milieueffectrapport over een project als vermeld in artikel 4.1.1, §1, 8°, van het DABM;
12° omgevingsbesluit: een beslissing over een aanvraag van een omgevingsvergunning op grond van een aanvraag tot wijziging van het vigerende plan van aanleg of ruimtelijk uitvoeringsplan voor een projectgebied als vermeld in ar- tikel 7.4.4/2 van de VCRO;
13° omgevingsloket: het digitale systeem dat Vlaanderen ter beschikking stelt om aanvragen, meldingen en beroepen in te dienen en te behandelen;
```

### flemish-permit-decree-2014 p-d91ce628abcbcabaf9203a23 (cited by lk-90cdd325-093e-4b7a-8cfa-1b8933cbe28c)

```text
§ 3. Als de gevallen, vermeld in paragraaf 1, betrekking hebben op een gedeelte van het bouwproject, vervalt de omgevingsvergunning alleen voor het niet-afgewerkte gedeelte van een bouwproject. Een gedeelte is eerst afgewerkt als het, in voorkomend geval na de sloping van de niet-afgewerkte gedeelten, kan worden beschouwd als een afzonderlijke constructie die voldoet aan de bouwfysische vereisten.
Als de gevallen, vermeld in paragraaf 1 of 2, alleen betrekking hebben op een gedeelte van de exploitatie van de ingedeelde inrichting of activiteit, vervalt de omgevingsvergunning alleen voor dat gedeelte.
Als de gevallen, vermeld in paragraaf 1 of 2/1, alleen betrekking hebben op een gedeelte van de kleinhandelsactiviteiten, vervalt de omgevingsvergunning alleen voor dat gedeelte.
```

### flemish-gipod-decree-2014 p-508e044db9705bea92bc08aa (context by lk-92ef3d3d-ea53-4dc9-89df-c923224c7a00)

```text
§ 3. Voor elk grondwerk van categorie 1 waarbij de initiatiefnemer de intentie heeft om nutswerken in een gemeenschappelijke sleuf uit te voeren, en waarvoor binnen de zone in kwestie nog geen relevante sleufsynergie of sleufsynergieaanvraag bestaat, geeft de initiatiefnemer, of de natuurlijke persoon of rechtspersoon die de initiatiefnemer heeft aangewezen, een sleufsynergieaanvraag in het GIPOD in, uiterlijk twee maanden voor de geplande aanvang van het grondwerk.
Als het grondwerk wordt ingegeven als antwoord op een sleufsynergieaanvraag die voor een ander grondwerk is aangemaakt, is de initiatiefnemer vrijgesteld van de verplichting, vermeld in het eerste lid.
De ontvangers van de sleufsynergieaanvraag geven binnen vijftien dagen na de ontvangst van de aanvraag een antwoord op de sleufsynergieaanvraag, vermeld in het eerste lid. Als de ontvanger van die sleufsynergieaanvraag binnen de voormelde antwoordtermijn geen antwoord heeft verstrekt, geldt dat als een negatief antwoord van die ontvanger.
De ontvangers van de sleufsynergieaanvraag die een positief antwoord hebben verstrekt binnen vijftien dagen na de ontvangst van de aanvraag, koppelen binnen vijfenveertig dagen na de ontvangst van de aanvraag minstens één grondwerk aan de aanvraag.
Als de ontvangers van de sleufsynergieaanvraag die een positief antwoord hebben verstrekt binnen vijftien dagen na de ontvangst van de aanvraag, geen grondwerk koppelen binnen vijfenveertig kalenderdagen na de ontvangst van de aanvraag, geldt dat als een negatief antwoord.
```

### flemish-gipod-decree-2014 p-7d579b744db4614b87bbfe93 (cited by lk-92ef3d3d-ea53-4dc9-89df-c923224c7a00)

```text
§ 4. Voor elk grondwerk van categorie 1 waarbij de initiatiefnemer niet de intentie heeft om nutswerken in een gemeenschappelijke sleuf uit te voeren, geeft de initiatiefnemer, of de natuurlijke persoon of rechtspersoon die de initiatiefnemer heeft aangewezen, een projectaanvraag in het GIPOD in, uiterlijk twee maanden voor de geplande aanvang van het grondwerk.
Als uiterlijk zes maanden voor de geplande aanvang van de werkzaamheden een coördinatievergadering heeft plaatsgevonden, is de initiatiefnemer vrijgesteld van de verplichting, vermeld in het eerste lid. Die coördinatievergadering wordt georganiseerd door de initiatiefnemer met als doel werkzaamheden in de grondwerkzone op elkaar af te stemmen. De initiatiefnemer nodigt voor de coördinatievergadering ten minste de betrokken gemeente, de domeinbeheerders, de maatschappijen voor geregeld vervoer en de beheerders van kabels en leidingen uit als de samenwerkingszone van die partijen overlapt met de grondwerkzone.
De initiatiefnemer die de projectaanvraag, vermeld in het eerste lid, ingeeft in het GIPOD, bepaalt de termijn waarin de ontvangers van de projectaanvraag op de projectaanvraag moeten antwoorden.
Deze termijn bedraagt minstens twintig dagen na de ontvangst van de aanvraag. Als de ontvanger van de projectaanvraag binnen die antwoordtermijn geen antwoord heeft verstrekt, geldt dat als een negatief antwoord van die ontvanger.
De initiatiefnemer die de projectvraag, vermeld in het eerste lid, ingeeft in het GIPOD, bepaalt de termijn waarin de ontvangers van de projectaanvraag die een positief antwoord hebben verstrekt binnen de termijn, vermeld in het vierde lid, een grondwerk moeten koppelen. Deze termijn bedraagt minstens vijfenvijftig dagen vanaf ontvangst van de projectaanvraag.
Als de ontvangers van de projectaanvraag die een positief antwoord hebben verstrekt binnen de termijn, vermeld in het vierde lid, geen grondwerk koppelen binnen de termijn, vermeld in het vijfde lid, geldt dat als een negatief antwoord.
De Vlaamse Regering bepaalt vanaf wanneer projectvragen verplicht zijn.
```

### flemish-gipod-decree-2014 p-88e9e00094e7dfd85d4a4eb2 (context by lk-92ef3d3d-ea53-4dc9-89df-c923224c7a00)

```text
§5. Er is geen verplichting om in te gaan op de sleufsynergieaanvraag, vermeld in paragraaf 3, als de zone van de sleufsynergieaanvraag kritieke nationale of Vlaamse kritieke infrastructuur omvat. De Vlaamse Regering kan een lijst van Vlaamse kritieke infrastructuur opstellen.
```

### flemish-gipod-government-decree-2016 p-45121a5109f35855d9d13502 (context by lk-92ef3d3d-ea53-4dc9-89df-c923224c7a00)

```text
Elk dringend grondwerk wordt uiterlijk de eerste werkdag na de start van het dringend grondwerk in het GIPOD ingegeven ter uitvoering van artikel 9/2, § 2, van het GIPOD-decreet van 4 april 2014.
```

### flemish-gipod-decree-2014 p-4ff74b44b45e4c0915ce7a94 (context by lk-bdd45df2-ea08-4526-b7cf-d81c1f85b14e)

```text
Dit decreet wordt aangehaald als: GIPOD-decreet van 4 april 2014.
```

### flemish-gipod-decree-2014 p-99f3481021252dffe47169d6 (cited by lk-bdd45df2-ea08-4526-b7cf-d81c1f85b14e)

```text
In dit decreet wordt verstaan onder:
1° agentschap: het privaatrechtelijk vormgegeven extern verzelfstandigd agentschap Vlaams Datanutsbedrijf, opgericht krachtens het decreet van 2 december 2022 houdende machtiging tot oprichting van het privaatrechtelijk vormgegeven extern verzelfstandigd agentschap Vlaams Datanutsbedrijf in de vorm van een naamloze vennootschap;
2° ...
2° /1 ...;
2° /1/1 dringend grondwerk: een niet-geplande inname waarbij de openbare weg wordt opengebroken en die, onafhankelijk van de grootte, onmiddellijk moet worden uitgevoerd voor de veiligheid of voor de continuïteit van de nutsfunctie of dienstverlening, of om verdere schade te voorkomen;
2° /2 ...;
2° /3 ...;
3° evenement: een geplande inname voor een gebeurtenis waarbij muziek, kunst, cultuur, sport, religie, wetenschap, een economische activiteit, of een combinatie daarvan centraal staat;
3° /0/1 evenementenzone: een zone die de plaats van de geplande inname aangeeft voor de organisatie van een evenement;
3° /1 ...;
4° Generiek Informatieplatform Openbaar Domein, hierna GIPOD te noemen: het elektronisch informatiesysteem voor de uitwisseling van informatie over innames en geplande hinder en voor de ontsluiting voor het grote publiek over innames, geplande hinder en omleidingen;
5° ...
5° /1 geschillencommissie: de geschillencommissie, vermeld in artikel 16/4;
5°/1/1 Gigabitinfrastructuurverordening: verordening (EU) 2024/1309 van het Europees Parlement en de Raad van 29 april 2024 inzake maatregelen om de kosten van de uitrol van elektronischecommunicatienetwerken met gigabitsnelheden te verlagen, tot wijziging van Verordening (EU) 2015/2120 en tot intrekking van Richtlijn 2014/61/EU (Gigabitinfrastructuurverordening);
5° /2 grondwerk: een geplande inname waarbij de openbare weg wordt opengebroken;
5° /3 grondwerkzone: een zone, een adres, of de x/y-coördinaten die de plaats aangeven waar de openbare weg wordt opengebroken voor de uitvoering van grondwerken;
6° Grootschalig Referentie Bestand, hierna GRB te noemen: het databanksysteem, vermeld in artikel 2, 3°, van het decreet van 16 april 2004 houdende het Grootschalig Referentie Bestand;
6° /1 hinder: gevolgen van een inname voor de normale mobiliteit van een bepaalde doelgroep;
7° initiatiefnemer: de natuurlijke persoon of rechtspersoon die een inname uitvoert of laat uitvoeren;
7° /0/1 inname: een activiteit waardoor voor bepaalde of onbepaalde duur een bepaalde zone van de openbare weg wordt ingenomen om grondwerken, dringende grondwerken, werken of evenementen te realiseren;
```

### flemish-gipod-decree-2014 p-6db8908ee5b05f887ebb5b51 (cited by lk-bdd45df2-ea08-4526-b7cf-d81c1f85b14e)

```text
7° /0/2 jaartoelating signalisatie: een toelating op jaarbasis om signalisatie te plaatsen;
7° /1 kritieke nationale infrastructuur: de infrastructuur die als kritiek is aangeduid ter uitvoering van de wet van 1 juli 2011 betreffende de beveiliging en de bescherming van kritieke infrastructuren;
7° /2 ...;
8° omleiding: een alternatieve route die de weggebruikers kunnen volgen in geval van een inname;
8° /1 project: een groepering van geplande innames, hinder en omleidingen die gecoördineerd worden uitgevoerd;
8° /2 projectaanvraag: een aanvraag van een initiatiefnemer tot samenwerking met andere initiatiefnemers, met als doel het creëren van een project om grondwerken, werken, of de combinatie van beide gecoördineerd uit te voeren;
8° /3 signalisatievergunning: de vergunning van de bevoegde overheid om voor de uitvoering van grondwerken, werken of evenementen signalisatie te plaatsen, conform artikel 78.1.1 van het koninklijk besluit van 1 december 1975 houdende algemeen reglement op de politie van het wegverkeer en van het gebruik van de openbare weg. De signalisatievergunning kan in voorkomend geval ook de werfzone of evenementenzone aanduiden;
8° /4 sleufsynergie: de registratie van een samenwerking tussen initiatiefnemers om nutswerken in dezelfde sleuf gecoördineerd uit te voeren;
8° /5 sleufsynergieaanvraag: een aanvraag van een initiatiefnemer tot samenwerking met andere initiatiefnemers, met als doel het creëren van een sleufsynergie;
9° synergie: de registratie van een samenwerking tussen initiatiefnemers om welbepaalde werken gecoördineerd uit te voeren;
10° synergieaanvraag: een aanvraag van een initiatiefnemer tot samenwerking met andere initiatiefnemers, met als doel het creëren van een synergie;
11° verplaatsingswerk: een grondwerk voor de verplaatsing of de heraanleg van nutsleidingen, dat veroorzaakt wordt door een ander grondwerk;
12° werfzone: een zone die de plaats aangeeft van de geplande inname die nodig is voor de uitvoering van de grondwerken of werken, de stockage of doorgang van materiaal, werfvoertuigen en toestellen en de veilige doorgang van voetgangers en fietsers;
13° werk: een geplande inname, met uitzondering van een inname voor grondwerken of evenementen;
```

### flemish-gipod-decree-2014 p-4f3c8da72c4bc8b20e8464df (context by lk-e2d3f586-9f82-42cc-b9fc-51af705c78ac)

```text
Elke natuurlijke persoon of rechtspersoon die het GIPOD gebruikt conform artikel 8 tot en met 12, registreert zich in het GIPOD ten minste vijf werkdagen vóór de uiterlijke termijn voor ingave van de informatie is verstreken. De betrokken personen kunnen daarbij ook andere personen aanwijzen, die namens hen informatie in het GIPOD kunnen ingeven en wijzigen.
```

### flemish-gipod-decree-2014 p-f665f22f236c0893616f7b7c (cited by lk-e2d3f586-9f82-42cc-b9fc-51af705c78ac)

```text
Als de informatie, vermeld in artikel 8 tot en met 12, verandert na ingave in het GIPOD, passen de verantwoordelijke natuurlijke personen of rechtspersonen die informatie zo snel mogelijk en uiterlijk binnen drie werkdagen nadat ze kennis van die wijzigingen hebben gekregen, aan in het GIPOD.
```

